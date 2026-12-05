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

  const speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const speaker = {
    state: 'idle', chunks: [], index: 0, token: 0, engine: 'native',
    button: null, stopButton: null, status: null, audio: null, text: '', fallbackTimer: null
  };

  const destinations = Array.isArray(window.DESTINATIONS) ? window.DESTINATIONS : [];
  const defaultDestinationId = window.DEFAULT_DESTINATION || (destinations[0] && destinations[0].id);

  let currentDestination = null;
  let spots = [];
  let carouselTimers = [];
  let lastHash = window.location.hash;
  const loadingDestinations = new Set();

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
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
    items.forEach(function (item) { body.appendChild(renderItem(item)); });
    fold.appendChild(body);
    return fold;
  }

  function createFigureItem(figure) {
    const item = el('div', 'figure-item');
    item.appendChild(el('div', 'figure-avatar', String(figure.name || '人').charAt(0)));

    const content = el('div');
    const title = el('div', 'figure-name', figure.name || '未署名');
    if (figure.role) title.appendChild(el('span', 'figure-role', figure.role));
    content.appendChild(title);
    if (figure.note) content.appendChild(el('p', '', figure.note));
    item.appendChild(content);
    return item;
  }

  function createStoryItem(story, index) {
    const item = el('div', 'story-item');
    item.dataset.index = String(index + 1);
    item.appendChild(el('div', 'story-title', story.title || '故事'));
    if (story.detail) item.appendChild(el('p', '', story.detail));
    return item;
  }

  function createRelicCard(relic, index) {
    const card = el('article', 'relic-card');
    const head = el('div', 'relic-head');
    head.appendChild(el('span', 'relic-no', String(index + 1).padStart(2, '0')));

    const titleWrap = el('div');
    titleWrap.appendChild(el('h3', 'relic-title', relic.name || '未命名文物'));
    const tags = el('div', 'tag-row');
    (relic.tags || []).forEach(function (tag) { tags.appendChild(el('span', 'tag', tag)); });
    titleWrap.appendChild(tags);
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

  function getChineseVoices() {
    if (!speechSupported) return [];
    return (window.speechSynthesis.getVoices() || []).filter(function (voice) { return /^zh/i.test(voice.lang); });
  }

  function pickVoice() {
    if (!speechSupported) return null;
    const voices = getChineseVoices();
    return voices.find(function (voice) { return /^zh[-_]?CN/i.test(voice.lang); })
      || voices[0]
      || null;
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
    const kind = item.type === 'relic' ? '文物' : item.type === 'spot' ? '小景点' : '景点';
    const parts = [kind + '：' + (item.name || '') + '。'];
    if (item.level) parts.push('级别：' + item.level + '。');
    if (item.location) parts.push('位置：' + item.location + '。');
    if (item.era) parts.push('年代：' + item.era + '。');
    const intro = item.desc || item.intro;
    if (intro) parts.push('简介：' + intro);
    const tags = item.tags || [];
    if (tags.length) parts.push('标签：' + tags.join('，') + '。');
    const highlights = item.highlights || [];
    if (highlights.length) parts.push('亮点：' + highlights.join('，') + '。');

    const spots = item.subspots || [];
    if (spots.length) parts.push('小景点包括：' + spots.map(function (s) { return s.name; }).join('，') + '。');
    const relics = item.relics || [];
    if (relics.length) {
      parts.push('代表文物共 ' + relics.length + ' 件，包括：' + relics.map(function (r) { return r.name; }).join('，') + '。');
    }
    const figures = item.figures || [];
    if (figures.length) parts.push('相关人物：' + figures.map(function (f) { return f.name; }).join('，') + '。');
    const stories = item.stories || [];
    if (stories.length) parts.push('相关故事：' + stories.map(function (s) { return s.title; }).join('，') + '。');
    return parts.join('');
  }

  function syncSpeechButtons() {
    if (!speaker.button) return;
    speaker.button.textContent = speaker.state === 'playing' ? '暂停朗读'
      : speaker.state === 'paused' ? '继续朗读' : '朗读介绍';
    if (speaker.stopButton) speaker.stopButton.hidden = speaker.state === 'idle';
  }

  function clearCloudAudio() {
    if (!speaker.audio) return;
    const audio = speaker.audio;
    speaker.audio = null;
    try {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    } catch (error) { /* 忽略清理异常 */ }
  }

  function resetSpeech() {
    if (speechSupported) window.speechSynthesis.cancel();
    speaker.token += 1;
    if (speaker.fallbackTimer) {
      clearTimeout(speaker.fallbackTimer);
      speaker.fallbackTimer = null;
    }
    clearCloudAudio();
    speaker.chunks = [];
    speaker.index = 0;
    if (speaker.state !== 'idle') {
      speaker.state = 'idle';
      syncSpeechButtons();
      setSpeakStatus(speaker.engine === 'cloud'
        ? '云端语音播报 · 景点简介与文物资料'
        : '朗读景点简介、亮点与文物资料');
    }
    speaker.button = null;
    speaker.stopButton = null;
  }

  function finishSpeech(message) {
    speaker.token += 1;
    if (speaker.fallbackTimer) {
      clearTimeout(speaker.fallbackTimer);
      speaker.fallbackTimer = null;
    }
    clearCloudAudio();
    speaker.chunks = [];
    speaker.index = 0;
    speaker.state = 'idle';
    syncSpeechButtons();
    setSpeakStatus(message || '朗读完毕');
    speaker.button = null;
    speaker.stopButton = null;
  }

  function playCloudChunk() {
    if (speaker.engine !== 'cloud' || speaker.state !== 'playing') return;
    if (speaker.index >= speaker.chunks.length) {
      finishSpeech();
      return;
    }
    const token = speaker.token;
    const text = speaker.chunks[speaker.index++];
    const audio = new Audio('https://fanyi.baidu.com/gettts?lan=zh&text=' + encodeURIComponent(text) + '&spd=5&source=web');
    speaker.audio = audio;
    setSpeakStatus('正在朗读（云端语音）…');
    audio.onended = function () { if (token === speaker.token) playCloudChunk(); };
    audio.onerror = function () {
      if (token === speaker.token) finishSpeech('云端语音加载失败，请检查网络后重试');
    };
    const playing = audio.play();
    if (playing && typeof playing.catch === 'function') {
      playing.catch(function () {
        if (token === speaker.token) finishSpeech('音频播放被阻止，请再次点击朗读');
      });
    }
  }

  function chooseEngine() {
    if (!speechSupported || !getChineseVoices().length) return 'cloud';
    return 'native';
  }

  function speakNext() {
    if (!speechSupported || speaker.state !== 'playing') return;
    if (speaker.index >= speaker.chunks.length) {
      finishSpeech();
      return;
    }
    const token = speaker.token;
    const utterance = new window.SpeechSynthesisUtterance(speaker.chunks[speaker.index++]);
    utterance.lang = 'zh-CN';
    utterance.rate = 1;
    const voice = pickVoice();
    if (voice) utterance.voice = voice;
    utterance.onstart = function () {
      if (token !== speaker.token) return;
      if (speaker.fallbackTimer) {
        clearTimeout(speaker.fallbackTimer);
        speaker.fallbackTimer = null;
      }
      setSpeakStatus('正在朗读（本地语音）…');
    };
    utterance.onend = function () { if (token === speaker.token) speakNext(); };
    utterance.onerror = function (event) {
      if (token !== speaker.token) return;
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      startSpeech(speaker.text, speaker.button, speaker.stopButton, 'cloud');
    };
    window.speechSynthesis.speak(utterance);
  }

  function startSpeech(text, button, stopButton, engine) {
    resetSpeech();
    speaker.text = text;
    speaker.engine = engine || chooseEngine();
    speaker.chunks = splitForSpeech(text, speaker.engine === 'cloud' ? 80 : 120);
    if (!speaker.chunks.length) return;
    speaker.index = 0;
    speaker.state = 'playing';
    speaker.button = button;
    speaker.stopButton = stopButton;
    syncSpeechButtons();
    if (speaker.engine === 'cloud') {
      setSpeakStatus('正在连接云端语音…');
      playCloudChunk();
      return;
    }
    setSpeakStatus('正在启动本地语音…');
    window.speechSynthesis.speak(new window.SpeechSynthesisUtterance(''));
    speakNext();
    speaker.fallbackTimer = setTimeout(function () {
      if (speaker.state !== 'playing' || speaker.engine !== 'native') return;
      startSpeech(speaker.text, speaker.button, speaker.stopButton, 'cloud');
    }, 1200);
  }

  function toggleSpeech(item, button, stopButton, statusNode) {
    if (statusNode) speaker.status = statusNode;
    if (speaker.state !== 'idle' && speaker.button !== button) {
      startSpeech(buildSpeechText(item), button, stopButton, chooseEngine());
      return;
    }
    if (speaker.state === 'idle') {
      startSpeech(buildSpeechText(item), button, stopButton, chooseEngine());
    } else if (speaker.state === 'playing') {
      if (speaker.engine === 'cloud') {
        if (speaker.audio) speaker.audio.pause();
      } else if (speechSupported) {
        window.speechSynthesis.pause();
      }
      speaker.state = 'paused';
      syncSpeechButtons();
    } else {
      if (speaker.engine === 'cloud') {
        if (speaker.audio) {
          const playing = speaker.audio.play();
          if (playing && typeof playing.catch === 'function') playing.catch(function () {});
        } else {
          playCloudChunk();
        }
      } else if (speechSupported) {
        window.speechSynthesis.resume();
      }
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
    const tip = el('span', 'speak-tip', speechSupported && getChineseVoices().length
      ? '本地语音优先，不可用时自动切换云端语音'
      : '云端语音播报 · 简介与文物资料');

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
    const render = function () {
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

    const images = Array.isArray(spot.images) && spot.images.length
      ? spot.images
      : (spot.image ? [spot.image] : []);

    if (images.length) {
      const figure = el('figure', 'spot-figure');
      const track = el('div', 'spot-carousel-track');

      images.forEach(function (src, index) {
        const slide = el('div', 'spot-slide');
        const image = document.createElement('img');
        image.src = src;
        image.alt = spot.name + ' 图片 ' + (index + 1);
        image.loading = index === 0 ? 'eager' : 'lazy';
        image.referrerPolicy = 'no-referrer';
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
    aside.appendChild(el('div', 'aside-label', '项小景点与文物'));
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
    const limit = isMuseumSpot(spot) ? 20 : 10;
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
        const image = document.createElement('img');
        image.src = src;
        image.alt = item.name + ' 介绍图';
        image.loading = 'lazy';
        image.referrerPolicy = 'no-referrer';
        slide.appendChild(image);
        figure.appendChild(slide);


    }
    figure.appendChild(el('span', 'child-kind', item.type === 'relic' ? '文物' : '小景点'));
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
    const tags = el('div', 'tag-row');
    (item.tags || []).forEach(function (tag) { tags.appendChild(el('span', 'tag', tag)); });
    titleWrap.appendChild(tags);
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
    left.appendChild(el('h3', '', '小景点与文物'));
    left.appendChild(el('p', '', '小景点与文物同列展示，均可查看介绍图并语音播报'));
    heading.appendChild(left);

    const controls = el('div', 'collection-controls');
    const chips = el('div', 'filter-chips');
    [
      { key: 'all', label: '全部' },
      { key: 'spot', label: '小景点' },
      { key: 'relic', label: '文物' }
    ].forEach(function (filter) {
      const button = el('button', 'filter-chip' + (filter.key === 'all' ? ' is-active' : ''), filter.label);
      button.type = 'button';
      button.dataset.filter = filter.key;
      chips.appendChild(button);
    });
    controls.appendChild(chips);

    const countNode = el('span', 'heading-count', '共 ' + count + ' 项 · 上限 ' + limit + ' 项');
    controls.appendChild(countNode);
    heading.appendChild(controls);
    return { heading: heading, chips: chips, countNode: countNode };
  }

  function renderChildList(container, items, filter, countNode, limit) {
    stopCarousel('child');
    container.innerHTML = '';
    const shown = filter === 'all'
      ? items
      : items.filter(function (item) { return item.type === filter; });
    countNode.textContent = '显示 ' + shown.length + ' / ' + items.length + ' 项 · 上限 ' + limit + ' 项';

    if (!shown.length) {
      const note = el('div', 'empty-state');
      note.appendChild(el('h2', '', '暂无该分类内容'));
      note.appendChild(el('p', '', '换一个分类看看吧。'));
      container.appendChild(note);
      return;
    }
    shown.forEach(function (item, index) { container.appendChild(createChildCard(item, index)); });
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

    const applyFilter = function (filter) {
      Array.prototype.forEach.call(collectionView.chips.querySelectorAll('.filter-chip'), function (button) {
        button.classList.toggle('is-active', button.dataset.filter === filter);
      });
      renderChildList(list, collection.items, filter, collectionView.countNode, collection.limit);
    };
    Array.prototype.forEach.call(collectionView.chips.querySelectorAll('.filter-chip'), function (button) {
      button.addEventListener('click', function () { applyFilter(button.dataset.filter); });
    });
    applyFilter('all');

    const foot = el('div', 'detail-foot');
    foot.appendChild(el('span', '', '资料来自内置' + (currentDestination ? currentDestination.name : '') + '景点文物知识库 · 静态页面演示'));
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
      return sum + (spot.relics || []).length;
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
    root.style.setProperty('--hero-image', 'url("' + (meta && meta.background ? meta.background : 'assets/nanjing-bg.webp') + '")');
    root.style.setProperty('--accent', meta && meta.accent ? meta.accent : '#ff7a9c');
    root.style.setProperty('--accent-deep', meta && meta.accentDeep ? meta.accentDeep : '#e3577d');
    root.style.setProperty('--accent-soft', meta && meta.accentSoft ? meta.accentSoft : '#ffe6ee');
    document.body.dataset.destination = data.id;

    currentDestinationLabel.textContent = data.name;
    heroDestination.textContent = data.name;
    quickDesc.textContent = data.name + '热门景点索引，点击即可进入景点介绍与文物清单。';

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

  if (speechSupported) {
    window.speechSynthesis.addEventListener('voiceschanged', function () {
      if (speaker.state === 'idle') {
        setSpeakStatus(getChineseVoices().length
          ? '本地语音优先，不可用时自动切换云端语音'
          : '云端语音播报 · 景点简介与文物资料');
      }
    });
  }

  renderDestinationMenu();
  const parsed = parseHash();
  loadDestination(parsed.destinationId || defaultDestinationId, {
    spotId: parsed.spotId,
    replaceHash: true
  });
})();
