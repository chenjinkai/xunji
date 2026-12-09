(function () {
  'use strict';

  const $ = function (selector) { return document.querySelector(selector); };
  const detail = $('#detail');
  const chipRow = $('#spotChips');
  const navDetail = $('#navDetail');
  const backTop = $('#backTop');
  const destinationBtn = $('#destinationBtn');
  const destinationMenu = $('#destinationMenu');
  const currentDestinationLabel = $('#currentDestination');
  const heroDestination = $('#heroDestination');
  const quickDesc = $('#quickDesc');

  const speaker = {
    state: 'idle', chunks: [], index: 0, token: 0,
    button: null, stopButton: null, status: null,
    utterance: null, watchdog: null
  };

  const destinations = Array.isArray(window.DESTINATIONS) ? window.DESTINATIONS : [];
  const defaultDestinationId = window.DEFAULT_DESTINATION || (destinations[0] && destinations[0].id);

  let currentDestination = null;
  let spots = [];
  let carouselTimers = [];
  let lastHash = window.location.hash;
  const loadingDestinations = new Set();
  const RESPONSIVE_WIDTHS = [480, 960, 1440];

  function buildResponsiveSource(src, widths) {
    if (!src) return { src: '', srcset: '' };

    let url;
    try { url = new URL(src, window.location.href); } catch (error) { return { src: src, srcset: '' }; }

    const candidates = [];
    const addCandidate = function (width, candidate) { candidates.push(candidate + ' ' + width + 'w'); };
    const host = url.hostname;

    if (/^ts\d+\.mm\.bing\.net$/.test(host) && url.searchParams.has('w')) {
      const baseWidth = Number(url.searchParams.get('w')) || 1024;
      const baseHeight = Number(url.searchParams.get('h')) || 0;
      const ratio = baseHeight && baseWidth ? baseHeight / baseWidth : 0;
      widths.forEach(function (width) {
        if (width > baseWidth) return;
        const next = new URL(url.href);
        next.searchParams.set('w', String(width));
        if (ratio) next.searchParams.set('h', String(Math.round(width * ratio)));
        addCandidate(width, next.href);
      });
    } else if (host === 'bkimg.cdn.bcebos.com') {
      const process = url.searchParams.get('x-bce-process') || '';
      widths.forEach(function (width) {
        let nextProcess;
        if (/resize/.test(process)) {
          const sizeMatch = process.match(/[wh]_(\d+)/);
          const baseWidth = sizeMatch ? Number(sizeMatch[1]) : 1440;
          if (width > baseWidth) return;
          nextProcess = process.replace(/h_\d+/g, 'w_' + width);
          nextProcess = nextProcess.replace(/w_(\d+),w_\d+/g, 'w_$1');
          if (!/w_\d+/.test(nextProcess)) return;
        } else {
          nextProcess = 'image/resize,m_lfit,w_' + width + '/format,f_auto';
        }
        const next = new URL(url.href);
        next.searchParams.set('x-bce-process', nextProcess);
        addCandidate(width, next.href);
      });
    } else if (/^(thumb|upload)\.wikimedia\.org$/.test(host) && /\/thumb\//.test(url.pathname)) {
      const thumbMatch = url.pathname.match(/\/(\d+)px-([^/]+)$/);
      if (thumbMatch) {
        const baseWidth = Number(thumbMatch[1]);
        widths.forEach(function (width) {
          if (width > baseWidth) return;
          const next = new URL(url.href);
          next.pathname = next.pathname.replace(/\/(\d+)px-([^/]+)$/, '/' + width + 'px-$2');
          addCandidate(width, next.href);
        });
      }
    } else if (url.hostname === window.location.hostname && /^\/assets\/.+-\d+\.webp$/.test(url.pathname)) {
      const localMatch = url.pathname.match(/^(.*)-(\d+)\.webp$/);
      if (localMatch) {
        const base = localMatch[1];
        const baseWidth = Number(localMatch[2]);
        widths.forEach(function (width) {
          if (width > baseWidth) return;
          const next = new URL(url.href);
          next.pathname = base + '-' + width + '.webp';
          addCandidate(width, next.href);
        });
      }
    }

    return { src: src, srcset: candidates.join(', ') };
  }

  function loadImage(img) {
    if (!img || img.dataset.loaded === '1' || !img.dataset.src) return;
    img.dataset.loaded = '1';
    if (img.dataset.srcset) img.srcset = img.dataset.srcset;
    img.src = img.dataset.src;
  }

  const lazyImageObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          loadImage(entry.target);
        });
      }, { rootMargin: '240px 0px' })
    : null;

  function observeImage(img) {
    if (!img) return;
    if (lazyImageObserver) lazyImageObserver.observe(img);
    else loadImage(img);
  }

  function schedulePrefetch(callback) {
    if (window.requestIdleCallback) window.requestIdleCallback(callback, { timeout: 1500 });
    else window.setTimeout(callback, 300);
  }

  function configureImage(img, src, alt, options) {
    const opts = options || {};
    const responsive = buildResponsiveSource(src, opts.widths || RESPONSIVE_WIDTHS);

    img.referrerPolicy = 'no-referrer';
    img.alt = alt || '';
    img.loading = opts.eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.width = opts.width || 960;
    img.height = opts.height || 720;
    img.sizes = opts.sizes || '(max-width: 640px) 92vw, 640px';
    img.classList.add('deferred-image');
    if (!opts.eager) img.classList.add('is-loading');

    img.addEventListener('load', function () { img.classList.remove('is-loading'); }, { once: true });
    img.addEventListener('error', function () { img.classList.remove('is-loading'); }, { once: true });

    if (opts.eager) {
      if (responsive.srcset) img.srcset = responsive.srcset;
      img.src = responsive.src;
      img.dataset.loaded = '1';
    } else {
      if (responsive.srcset) img.dataset.srcset = responsive.srcset;
      img.dataset.src = responsive.src;
    }
    return img;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function visibleTags(tags) {
    return (Array.isArray(tags) ? tags : []).filter(function (tag) {
      return String(tag).trim() !== '小景点';
    });
  }

  function getMeta(id) {
    return destinations.find(function (item) { return item.id === id; }) || null;
  }

  function findSpot(id) {
    return spots.find(function (spot) { return spot.id === id; }) || null;
  }

  function parseHash() {
    const raw = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (!raw) return { destinationId: null, spotId: null };
    const parts = raw.split('/').filter(Boolean);
    if (parts.length === 1) {
      if (getMeta(parts[0])) return { destinationId: parts[0], spotId: null };
      return { destinationId: null, spotId: parts[0] };
    }
    return { destinationId: parts[0], spotId: parts[1] || null };
  }

  function makeHash(destinationId, spotId) {
    return '#' + destinationId + (spotId ? '/' + spotId : '');
  }

  function setHash(destinationId, spotId, push) {
    const hash = makeHash(destinationId, spotId);
    if (window.location.hash === hash) return;
    lastHash = hash;
    const state = { destinationId: destinationId, spotId: spotId || null };
    if (push) window.history.pushState(state, '', hash);
    else window.history.replaceState(state, '', hash);
  }

  function showStatus() {}

  function resetView() {
    resetSpeech();
    stopCarousel();
    hideDestinationMenu();
    if (lazyImageObserver) lazyImageObserver.disconnect();
    detail.classList.add('is-hidden');
    detail.innerHTML = '';
    navDetail.hidden = true;
  }

  function createFold(title, count, items, renderItem) {
    const fold = el('details', 'fold');
    const summary = el('summary');
    summary.appendChild(el('span', '', title));
    summary.appendChild(el('span', 'fold-count', count + ' 条'));
    fold.appendChild(summary);

    const body = el('div', 'fold-body');
    items.forEach(function (item, index) { body.appendChild(renderItem(item, index)); });
    fold.appendChild(body);
    return fold;
  }

  function createFigureItem(figure) {
    const item = el('div', 'figure-item');
    const title = el('div', 'figure-name', figure.name || '未署名');
    if (figure.role) title.appendChild(el('span', 'figure-role', figure.role));
    item.appendChild(title);
    if (figure.note) item.appendChild(el('p', '', figure.note));
    return item;
  }

  function createStoryItem(story) {
    const item = el('div', 'story-item');
    item.appendChild(el('div', 'story-title', story.title || '故事'));
    if (story.detail) item.appendChild(el('p', '', story.detail));
    return item;
  }

  function createRelicCard(relic, index) {
    const card = el('article', 'relic-card');
    const head = el('div', 'relic-head');
    head.appendChild(el('span', 'relic-no', String(index + 1).padStart(2, '0')));

    const titleWrap = el('div');
    titleWrap.appendChild(el('h3', 'relic-title', relic.name || '未命名看点'));
    const tagList = visibleTags(relic.tags);
    if (tagList.length) {
      const tags = el('div', 'tag-row');
      tagList.forEach(function (tag) { tags.appendChild(el('span', 'tag', tag)); });
      titleWrap.appendChild(tags);
    }
    head.appendChild(titleWrap);
    card.appendChild(head);

    if (relic.desc) card.appendChild(el('p', 'relic-desc', relic.desc));

    const figures = relic.figures || [];
    const stories = relic.stories || [];
    if (figures.length || stories.length) {
      const extra = el('div', 'relic-extra');
      if (figures.length) {
        extra.appendChild(createFold('相关人物', figures.length, figures, createFigureItem));
      }
      if (stories.length) {
        extra.appendChild(createFold('背后的故事', stories.length, stories, createStoryItem));
      }
      card.appendChild(extra);
    }
    return card;
  }

  function setSpeakStatus(message) {
    if (speaker.status) speaker.status.textContent = message;
  }

  function splitForSpeech(text, maxLength) {
    const limit = Math.max(40, maxLength || 120);
    const sentences = String(text || '').match(/[^。！？!?；;\n]+[。！？!?；;\n]?/g) || [];
    const chunks = [];
    let buffer = '';
    function flush() {
      if (buffer.trim()) chunks.push(buffer.trim());
      buffer = '';
    }
    sentences.forEach(function (sentence) {
      let rest = sentence.trim();
      while (rest.length > limit) {
        if (buffer) flush();
        let cut = rest.lastIndexOf('，', limit);
        if (cut < limit * 0.4) cut = limit;
        chunks.push(rest.slice(0, cut + 1).trim());
        rest = rest.slice(cut + 1).trim();
      }
      if ((buffer + rest).length > limit) flush();
      buffer += rest;
    });
    flush();
    return chunks;
  }

  function buildSpeechText(item) {
    function end(text) {
      const value = String(text || '').trim();
      if (!value) return '';
      return /[。！？!?]$/.test(value) ? value : value + '。';
    }
    const kind = item.type ? '看点' : '景点';
    const parts = [kind + '：' + (item.name || '') + '。'];
    if (item.level) parts.push('级别：' + item.level + '。');
    if (item.location) parts.push('位置：' + item.location + '。');
    if (item.era) parts.push('年代：' + item.era + '。');
    const intro = item.desc || item.intro;
    if (intro) parts.push('简介：' + intro);
    const tags = visibleTags(item.tags);
    if (tags.length) parts.push('标签：' + tags.join('，') + '。');
    const highlights = item.highlights || [];
    if (highlights.length) parts.push('亮点：' + highlights.join('，') + '。');

    const spots = item.subspots || [];
    const relics = item.relics || [];
    if (spots.length || relics.length) {
      const names = spots.concat(relics).map(function (s) { return s.name; });
      parts.push('主要看点共 ' + names.length + ' 处，包括：' + names.join('，') + '。');
    }
    const figures = item.figures || [];
    if (figures.length) {
      const figureText = figures.map(function (f) {
        return end((f.name || '未署名') + (f.role ? '，' + f.role : '') + '。' + (f.note || ''));
      }).join('');
      parts.push('相关人物：' + figureText);
    }
    const stories = item.stories || [];
    if (stories.length) {
      const storyText = stories.map(function (s) {
        return end((s.title || '故事') + '。' + (s.detail || ''));
      }).join('');
      parts.push('背后的故事：' + storyText);
    }
    return parts.join('');
  }

  function syncSpeechButtons() {
    if (!speaker.button) return;
    speaker.button.textContent = speaker.state === 'playing' ? '暂停朗读'
      : speaker.state === 'paused' ? '继续朗读' : '朗读介绍';
    if (speaker.stopButton) speaker.stopButton.hidden = speaker.state === 'idle';
  }

  function speechSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  }

  function pickChineseVoice() {
    const voices = speechSupported() ? (window.speechSynthesis.getVoices() || []) : [];
    return voices.find(function (voice) { return /^zh/i.test(voice.lang); })
      || voices.find(function (voice) { return /Chinese|Mandarin|中文/i.test(voice.name); })
      || null;
  }

  function clearNativeSpeech() {
    if (speaker.watchdog) {
      clearTimeout(speaker.watchdog);
      speaker.watchdog = null;
    }
    if (speechSupported() && (speaker.utterance || speaker.state !== 'idle')) {
      try { window.speechSynthesis.cancel(); } catch (error) { /* 忽略清理异常 */ }
    }
    speaker.utterance = null;
  }

  function resetSpeech() {
    speaker.token += 1;
    clearNativeSpeech();
    speaker.chunks = [];
    speaker.index = 0;
    if (speaker.state !== 'idle') {
      speaker.state = 'idle';
      syncSpeechButtons();
      setSpeakStatus('语音播报 · 景点简介与看点资料');
    }
    speaker.button = null;
    speaker.stopButton = null;
  }

  function finishSpeech(message) {
    speaker.token += 1;
    clearNativeSpeech();
    speaker.chunks = [];
    speaker.index = 0;
    speaker.state = 'idle';
    syncSpeechButtons();
    setSpeakStatus(message || '朗读完毕');
    speaker.button = null;
    speaker.stopButton = null;
  }

  function playSpeechChunk() {
    if (speaker.state !== 'playing') return;
    if (speaker.index >= speaker.chunks.length) {
      finishSpeech();
      return;
    }
    if (!speechSupported()) {
      finishSpeech('当前浏览器不支持语音朗读');
      return;
    }
    const token = speaker.token;
    const text = speaker.chunks[speaker.index++];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    const voice = pickChineseVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = 0.95;
    let started = false;
    utterance.onstart = function () { started = true; };
    utterance.onend = function () {
      if (speaker.watchdog) { clearTimeout(speaker.watchdog); speaker.watchdog = null; }
      if (token === speaker.token) playSpeechChunk();
    };
    utterance.onerror = function (event) {
      if (speaker.watchdog) { clearTimeout(speaker.watchdog); speaker.watchdog = null; }
      if (token !== speaker.token || event.error === 'interrupted' || event.error === 'canceled') return;
      finishSpeech('语音播放失败，请检查系统语音设置');
    };
    speaker.utterance = utterance;
    setSpeakStatus('正在朗读（本机语音）…');
    window.speechSynthesis.speak(utterance);
    speaker.watchdog = setTimeout(function () {
      if (!started && token === speaker.token) finishSpeech('语音播放失败，请检查系统语音设置');
    }, 3000);
  }

  function startSpeech(text, button, stopButton) {
    resetSpeech();
    if (!speechSupported()) {
      setSpeakStatus('当前浏览器不支持语音朗读');
      return;
    }
    speaker.chunks = splitForSpeech(text, 80);
    if (!speaker.chunks.length) return;
    speaker.index = 0;
    speaker.state = 'playing';
    speaker.button = button;
    speaker.stopButton = stopButton;
    syncSpeechButtons();
    setSpeakStatus('正在连接语音…');
    playSpeechChunk();
  }

  function toggleSpeech(item, button, stopButton, statusNode) {
    if (statusNode) speaker.status = statusNode;
    if (speaker.state !== 'idle' && speaker.button !== button) {
      startSpeech(buildSpeechText(item), button, stopButton);
      return;
    }
    if (speaker.state === 'idle') {
      startSpeech(buildSpeechText(item), button, stopButton);
    } else if (speaker.state === 'playing') {
      if (speechSupported()) window.speechSynthesis.pause();
      speaker.state = 'paused';
      syncSpeechButtons();
    } else {
      if (speechSupported()) window.speechSynthesis.resume();
      speaker.state = 'playing';
      syncSpeechButtons();
    }
  }

  function createSpeakBar(item, compact) {
    const bar = el('div', 'speak-bar' + (compact ? ' speak-bar-compact' : ''));
    const button = el('button', 'speak-btn', compact ? '朗读' : '朗读介绍');
    button.type = 'button';
    const stopButton = el('button', 'speak-stop', '停止');
    stopButton.type = 'button';
    stopButton.hidden = true;
    const tip = el('span', 'speak-tip', '语音播报 · 简介与看点资料');

    button.addEventListener('click', function () {
      toggleSpeech(item, button, stopButton, tip);
    });
    stopButton.addEventListener('click', resetSpeech);

    bar.appendChild(button);
    bar.appendChild(stopButton);
    bar.appendChild(tip);
    return bar;
  }

  function stopCarousel(scope) {
    carouselTimers = carouselTimers.filter(function (entry) {
      if (scope && entry.scope !== scope) return true;
      entry.stop();
      return false;
    });
  }

  function startCarousel(track, dots, count, scope) {
    if (count < 2) return;

    let index = 0;
    let timer = null;
    const dotItems = Array.prototype.slice.call(dots.querySelectorAll('.carousel-dot'));
    const activateImage = function (targetIndex) {
      const slide = track.children[targetIndex];
      loadImage(slide && slide.querySelector('img'));
    };
    const render = function () {
      activateImage(index);
      schedulePrefetch(function () { activateImage((index + 1) % count); });
      track.style.transform = 'translateX(' + (-index * 100) + '%)';
      dotItems.forEach(function (dot, i) { dot.classList.toggle('is-active', i === index); });
    };
    const advance = function () {
      index = (index + 1) % count;
      render();
    };
    const stop = function () {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };
    const play = function () {
      if (!timer) timer = window.setInterval(advance, 3200);
    };

    render();
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) play();
    carouselTimers.push({ scope: scope || 'hero', stop: stop });

    const figure = track.parentElement;
    figure.addEventListener('mouseenter', stop);
    figure.addEventListener('mouseleave', function () { if (!reduced) play(); });
    dotItems.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        index = i;
        render();
      });
    });
  }

  function createSpotHero(spot, relicCount) {
    const hero = el('section', 'spot-hero');

    const images = (Array.isArray(spot.images) && spot.images.length
      ? spot.images
      : (spot.image ? [spot.image] : [])).filter(function (src) { return !!src; });

    if (images.length) {
      const figure = el('figure', 'spot-figure');
      const track = el('div', 'spot-carousel-track');

      images.forEach(function (src, index) {
        const slide = el('div', 'spot-slide');
        const image = configureImage(document.createElement('img'), src, spot.name + ' 图片 ' + (index + 1), {
          eager: index === 0,
          width: 960,
          height: 720,
          sizes: '(max-width: 640px) 92vw, 640px'
        });
        if (index === 0) image.setAttribute('fetchpriority', 'high');
        slide.appendChild(image);
        track.appendChild(slide);
      });

      figure.appendChild(track);
      figure.appendChild(el('figcaption', '', spot.name + ' · ' + (spot.location || '南京')));

      const dots = el('div', 'carousel-dots');
      images.forEach(function (_, index) {
        const dot = el('button', 'carousel-dot');
        dot.type = 'button';
        dot.setAttribute('aria-label', '查看第 ' + (index + 1) + ' 张图片');
        dots.appendChild(dot);
      });
      figure.appendChild(dots);
      hero.appendChild(figure);

      startCarousel(track, dots, images.length);
    }

    const body = el('div', 'spot-hero-body');
    const main = el('div', 'spot-hero-main');

    main.appendChild(el('span', 'spot-level', '◉ ' + (spot.level || '文化景点')));
    main.appendChild(el('h2', '', spot.name));

    const meta = el('div', 'spot-meta');
    ['📍 ' + (spot.location || '位置待考'), '◷ ' + (spot.era || '年代待考')].forEach(function (text) {
      meta.appendChild(el('span', '', text));
    });
    main.appendChild(meta);

    if (spot.intro) main.appendChild(el('p', 'spot-intro', spot.intro));

    const highlights = el('div', 'highlights');
    (spot.highlights || []).forEach(function (item) {
      highlights.appendChild(el('span', 'highlight', item));
    });
    main.appendChild(highlights);

    main.appendChild(createSpeakBar(spot, false));
    body.appendChild(main);

    const aside = el('aside', 'spot-aside');
    aside.appendChild(el('div', 'aside-count', String(relicCount)));
    aside.appendChild(el('div', 'aside-label', '项看点'));
    aside.appendChild(el('div', 'aside-divider'));
    [
      ['所在地', spot.location],
      ['始建年代', spot.era],
      ['景点级别', spot.level]
    ].forEach(function (pair) {
      if (!pair[1]) return;
      const fact = el('div', 'aside-fact');
      fact.appendChild(el('span', '', pair[0]));
      fact.appendChild(el('span', '', pair[1]));
      aside.appendChild(fact);
    });
    body.appendChild(aside);
    hero.appendChild(body);
    return hero;
  }

  function isMuseumSpot(spot) {
    if (spot.isMuseum) return true;
    return /博物馆|博物院|民俗馆|美术馆/.test((spot.name || '') + (spot.level || ''));
  }

  function buildChildren(spot) {
    const limit = 20;
    const subspots = (spot.subspots || []).map(function (item) {
      return Object.assign({ type: 'spot' }, item);
    });
    const relics = (spot.relics || []).map(function (item) {
      return Object.assign({ type: 'relic' }, item);
    });
    const seen = new Set();
    const items = subspots.concat(relics).filter(function (item) {
      const key = item.name || '';
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    return { items: items.slice(0, limit), limit: limit };
  }

  function createChildFigure(item) {
    const figure = el('figure', 'child-figure');
    const src = Array.isArray(item.images) ? item.images[0] : '';
    if (src) {
      const slide = el('div', 'child-slide');
      const image = configureImage(document.createElement('img'), src, item.name + ' 介绍图', {
        eager: false,
        width: 480,
        height: 360,
        sizes: '(max-width: 600px) 45vw, 180px'
      });
      slide.appendChild(image);
      figure.appendChild(slide);
      observeImage(image);
    }
    return figure;
  }

  function createChildCard(item, index) {
    const card = el('article', 'child-card');
    card.dataset.type = item.type;
    card.appendChild(createChildFigure(item));

    const body = el('div', 'child-body');
    const head = el('div', 'child-head');
    head.appendChild(el('span', 'child-no', String(index + 1).padStart(2, '0')));

    const titleWrap = el('div');
    titleWrap.appendChild(el('h3', 'child-title', item.name || '未命名条目'));
    const tagList = visibleTags(item.tags);
    if (tagList.length) {
      const tags = el('div', 'tag-row');
      tagList.forEach(function (tag) { tags.appendChild(el('span', 'tag', tag)); });
      titleWrap.appendChild(tags);
    }
    head.appendChild(titleWrap);
    body.appendChild(head);

    if (item.desc) body.appendChild(el('p', 'child-desc', item.desc));
    body.appendChild(createSpeakBar(item, true));

    const figures = item.figures || [];
    const stories = item.stories || [];
    if (figures.length || stories.length) {
      const extra = el('div', 'relic-extra');
      if (figures.length) extra.appendChild(createFold('相关人物', figures.length, figures, createFigureItem));
      if (stories.length) extra.appendChild(createFold('背后的故事', stories.length, stories, createStoryItem));
      body.appendChild(extra);
    }
    card.appendChild(body);
    return card;
  }

  function createCollectionHeading(count, limit) {
    const heading = el('div', 'section-heading collection-heading');
    const left = el('div');
    left.appendChild(el('h3', '', '主要看点'));
    left.appendChild(el('p', '', '景点内的建筑、文物与故事，均可查看介绍图并语音播报'));
    heading.appendChild(left);

    const controls = el('div', 'collection-controls');
    const countNode = el('span', 'heading-count', '共 ' + count + ' 项 · 上限 ' + limit + ' 项');
    controls.appendChild(countNode);
    heading.appendChild(controls);
    return { heading: heading, countNode: countNode };
  }

  function renderChildList(container, items, countNode, limit) {
    stopCarousel('child');
    container.innerHTML = '';
    countNode.textContent = '共 ' + items.length + ' 项 · 上限 ' + limit + ' 项';

    if (!items.length) {
      const note = el('div', 'empty-state');
      note.appendChild(el('h2', '', '暂无看点'));
      note.appendChild(el('p', '', '换个景点看看吧。'));
      container.appendChild(note);
      return;
    }
    items.forEach(function (item, index) { container.appendChild(createChildCard(item, index)); });
  }

  function showSpot(spot) {
    if (!spot) return;
    resetSpeech();
    stopCarousel();

    const collection = buildChildren(spot);
    detail.innerHTML = '';
    detail.appendChild(createSpotHero(spot, collection.items.length));

    const collectionView = createCollectionHeading(collection.items.length, collection.limit);
    detail.appendChild(collectionView.heading);

    const list = el('div', 'child-list');
    detail.appendChild(list);

    renderChildList(list, collection.items, collectionView.countNode, collection.limit);

    const foot = el('div', 'detail-foot');
    foot.appendChild(el('span', '', '资料来自内置' + (currentDestination ? currentDestination.name : '') + '景点知识库 · 静态页面演示'));
    const topButton = el('button', '', '返回顶部 ↑');
    topButton.type = 'button';
    topButton.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    foot.appendChild(topButton);
    detail.appendChild(foot);

    detail.classList.remove('is-hidden');
    navDetail.hidden = false;
    document.title = spot.name + (currentDestination ? ' · ' + currentDestination.name : '') + ' · 寻迹';
  }

  function chooseSpot(spot) {
    if (!spot || !currentDestination) return;
    showSpot(spot);
    setHash(currentDestination.id, spot.id, true);
    window.scrollTo({ top: detail.offsetTop, behavior: 'smooth' });
  }

  function hideDestinationMenu() {
    destinationMenu.hidden = true;
    destinationMenu.innerHTML = '';
    destinationBtn.setAttribute('aria-expanded', 'false');
  }

  function renderDestinationMenu() {
    destinationMenu.innerHTML = '';
    destinations.forEach(function (meta) {
      const isCurrent = currentDestination && currentDestination.id === meta.id;
      const button = el('button', 'destination-option' + (isCurrent ? ' is-current' : ''));
      button.type = 'button';
      button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      button.appendChild(el('span', '', meta.name));
      button.appendChild(el('span', 'dest-pinyin', meta.pinyin));
      button.addEventListener('click', function () {
        hideDestinationMenu();
        if (currentDestination && currentDestination.id === meta.id) return;
        loadDestination(meta.id, { pushHash: true });
      });
      destinationMenu.appendChild(button);
    });
  }

  function toggleDestinationMenu() {
    if (!destinationMenu.hidden) {
      hideDestinationMenu();
      return;
    }
    renderDestinationMenu();
    destinationMenu.hidden = false;
    destinationBtn.setAttribute('aria-expanded', 'true');
  }

  function renderChips() {
    chipRow.innerHTML = '';
    spots.forEach(function (spot) {
      const chip = el('button', 'chip', spot.name);
      chip.type = 'button';
      chip.addEventListener('click', function () { chooseSpot(spot); });
      chipRow.appendChild(chip);
    });

    $('#statSpots').textContent = spots.length;
    $('#statRelics').textContent = spots.reduce(function (sum, spot) {
      return sum + (spot.subspots || []).length + (spot.relics || []).length;
    }, 0);
  }

  function applyDestination(data, options) {
    if (!data || !Array.isArray(data.spots)) {
      showStatus('目的地数据格式不正确。');
      return;
    }

    currentDestination = data;
    spots = data.spots;

    const meta = getMeta(data.id);
    const root = document.documentElement;
    const background = meta && meta.background ? meta.background : 'assets/nanjing/nanjing-bg.webp';
    const mobileBackground = meta && meta.backgroundMobile
      ? meta.backgroundMobile
      : background.replace(/(\.[a-z0-9]+)$/i, '-720$1');
    root.style.setProperty('--hero-image', 'url("' + background + '")');
    root.style.setProperty('--hero-image-mobile', 'url("' + mobileBackground + '")');
    root.style.setProperty('--accent', meta && meta.accent ? meta.accent : '#ff7a9c');
    root.style.setProperty('--accent-deep', meta && meta.accentDeep ? meta.accentDeep : '#e3577d');
    root.style.setProperty('--accent-soft', meta && meta.accentSoft ? meta.accentSoft : '#ffe6ee');
    document.body.dataset.destination = data.id;

    currentDestinationLabel.textContent = data.name;
    heroDestination.textContent = data.name;
    quickDesc.textContent = data.name + '热门景点索引，点击即可进入景点介绍与主要看点。';

    renderDestinationMenu();
    renderChips();
    resetView();

    const spotId = options && options.spotId ? options.spotId : null;
    if (spotId) {
      const spot = findSpot(spotId);
      if (spot) {
        showSpot(spot);
      }
    }

    if (options && options.pushHash) setHash(data.id, spotId, true);
    else setHash(data.id, spotId, false);

    document.title = data.name + ' · 寻迹';
  }

  function loadDestination(destinationId, options) {
    const meta = getMeta(destinationId);
    if (!meta) {
      showStatus('暂未收录该目的地。');
      return;
    }

    const loaded = window.DESTINATION_DATA && window.DESTINATION_DATA[destinationId];
    if (loaded) {
      applyDestination(loaded, options);
      return;
    }

    if (loadingDestinations.has(destinationId)) return;
    loadingDestinations.add(destinationId);
    showStatus('正在加载' + meta.name + '景点数据…');

    const script = document.createElement('script');
    script.src = meta.file;
    script.onload = function () {
      loadingDestinations.delete(destinationId);
      const data = window.DESTINATION_DATA && window.DESTINATION_DATA[destinationId];
      if (data) applyDestination(data, options);
      else showStatus(meta.name + '数据未能载入，请检查 ' + meta.file + '。');
    };
    script.onerror = function () {
      loadingDestinations.delete(destinationId);
      showStatus(meta.name + '数据加载失败，请检查 ' + meta.file + '。');
    };
    document.head.appendChild(script);
  }

  function handleLocationChange() {
    if (window.location.hash === lastHash) return;
    lastHash = window.location.hash;

    const parsed = parseHash();
    const destinationId = parsed.destinationId || (currentDestination && currentDestination.id) || defaultDestinationId;

    if (!currentDestination || destinationId !== currentDestination.id) {
      loadDestination(destinationId, { spotId: parsed.spotId, replaceHash: true });
      return;
    }

    if (parsed.spotId) {
      const spot = findSpot(parsed.spotId);
      if (spot) {
        showSpot(spot);
        return;
      }
    }
    resetView();
  }

  destinationBtn.addEventListener('click', toggleDestinationMenu);

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.destination-switch')) hideDestinationMenu();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') hideDestinationMenu();
  });

  window.addEventListener('popstate', handleLocationChange);
  window.addEventListener('hashchange', handleLocationChange);
  window.addEventListener('scroll', function () {
    backTop.classList.toggle('is-visible', window.scrollY > 400);
  }, { passive: true });

  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (!destinations.length) {
    showStatus('目的地清单未加载，请确认 destinations.js 与页面在同一目录。');
    return;
  }

  renderDestinationMenu();
  const parsed = parseHash();
  loadDestination(parsed.destinationId || defaultDestinationId, {
    spotId: parsed.spotId,
    replaceHash: true
  });
})();
