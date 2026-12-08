'use strict';
// 从网上爬取知名景点与看点，合并进对应目的地数据文件，并为景点/看点爬取图片。
// 用法:
//   node list_spots.js [目的地]                                          列出所有目的地
//   node list_spots.js [目的地] --spots "名称::简介|..." [--no-write]     合并景点（自动为其抓图）
//   node list_spots.js [目的地] --points "景点1|景点2" [--no-write]       爬取指定景点的主要看点并合并（自动为其抓图）
//   node list_spots.js [目的地] --points-all [--no-write]                爬取全部景点的主要看点并合并
//   node list_spots.js [目的地] --images "名称1::url1,url2|名称2" [--no-write]  为指定景点/看点抓图（::后为 Agent 经 WebFetch 从词条页爬到的 bkimg 直链，可多张）
//   node list_spots.js [目的地] --images-all [--no-write]                为全部景点与看点抓图（仅卡片 API 主图，单张）
//   --json JSON 输出
// 景点来源：搜狗搜索结果页；看点来源：搜狗搜索「<景点> 主要看点」；图片来源：百度百科（词条卡片 API 主图兜底 + Agent 经 WebFetch 抓词条页多图），bkimg 直链。
// 景点取多张（最多 3 张，详情页轮播）；看点只取 1 张（卡片单图，不轮播）。
// 写入数据文件末尾的自动块（spots.push + relics 注入 + spotImages 映射 + 注入代码），幂等。
// 目的地可用中文名、id 或 pinyin。

const fs = require('fs');
const vm = require('vm');
const path = require('path');
const https = require('https');
const http = require('http');

const ROOT = path.resolve(__dirname, '../../../..');

const AUTO_START = '/* === feature-spots:auto:start === */';
const AUTO_END = '/* === feature-spots:auto:end === */';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

function loadJsText(text, label) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(text, sandbox, { filename: label || 'inline' });
  return sandbox.window;
}

function loadJs(file) {
  return loadJsText(fs.readFileSync(path.join(ROOT, file), 'utf8'), file);
}

function stripAutoBlock(content) {
  const startIdx = content.indexOf(AUTO_START);
  if (startIdx === -1) return content;
  const endIdx = content.indexOf(AUTO_END, startIdx);
  if (endIdx === -1) return content;
  return content.slice(0, startIdx) + content.slice(endIdx + AUTO_END.length);
}

function decodeEntities(value) {
  return String(value)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

const EXCLUDE = /行程建议|预约提醒|门票参考|最佳时间|最佳游玩|交通方式|住宿推荐|美食推荐|注意事项|游玩路线|门票预约|开放时间|游玩季节|出行方式|^推荐$|^更多$/;

// 解析原始条目：支持「名称」「名称::简介」
function normalizeSpots(rawList) {
  const seen = new Set();
  const spots = [];
  rawList.forEach(function (raw) {
    let text = decodeEntities(String(raw || ''))
      .replace(/^[\d一二三四五六七八九十]+[.、．]\s*/, '')
      .replace(/^[-•*\s]+/, '')
      .trim();
    if (!text || EXCLUDE.test(text)) return;
    const sep = text.indexOf('::') !== -1 ? '::' : (text.indexOf('：') !== -1 && text.indexOf('：') < 20 ? '：' : null);
    let name = text;
    let intro = '';
    if (sep) {
      name = text.slice(0, text.indexOf(sep)).trim();
      intro = text.slice(text.indexOf(sep) + sep.length).trim();
    }
    if (!name || name.length < 2 || name.length > 24 || seen.has(name)) return;
    seen.add(name);
    spots.push({ name: name, intro: intro });
  });
  return spots;
}

function requestPage(url, redirectsLeft) {
  const maxRedirects = redirectsLeft === undefined ? 3 : redirectsLeft;
  return new Promise(function (resolve, reject) {
    const mod = url.indexOf('https://') === 0 ? https : http;
    const req = mod.get(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'zh-CN,zh;q=0.9' }, timeout: 20000 }, function (res) {
      if ([301, 302, 303, 307, 308].indexOf(res.statusCode) !== -1 && res.headers.location && maxRedirects > 0) {
        res.resume();
        requestPage(new URL(res.headers.location, url).toString(), maxRedirects - 1).then(resolve, reject);
        return;
      }
      if (res.statusCode !== 200) { res.resume(); reject(new Error('网页请求失败，HTTP ' + res.statusCode)); return; }
      let body = '';
      res.setEncoding('utf8');
      res.on('data', function (chunk) { body += chunk; });
      res.on('end', function () { resolve(body); });
    });
    req.on('timeout', function () { req.destroy(new Error('网页请求超时')); });
    req.on('error', reject);
  });
}

// 兜底：直接从搜狗搜索页爬取知名景点（可能被反爬拦截）
function cleanTitle(raw) {
  let t = decodeEntities(String(raw).replace(/<[^>]+>/g, ''))
    .replace(/【[^】]*】/g, '')
    .trim();
  const dash = t.search(/[-_|–—]/);
  if (dash > 1) t = t.slice(0, dash);
  return t.replace(/(旅游攻略|旅游指南|景点介绍|门票|预订|攻略|简介|官网|点评|评价|百科|大全文|有哪些)$/g, '').trim();
}

function parseResultTitles(body, selfName) {
  const titles = body.match(/<h3[^>]*>[\s\S]*?<\/h3>/g) || [];
  return normalizeSpots(titles.map(function (t) { return cleanTitle(t.replace(/^<h3[^>]*>/, '').replace(/<\/h3>$/, '')); }))
    .filter(function (e) { return !selfName || (e.name !== selfName && e.name.indexOf(selfName) === -1); });
}

function fetchSpotsFromWeb(destinationName) {
  return requestPage('https://www.sogou.com/web?query=' + encodeURIComponent(destinationName + '旅游必去景点')).then(function (body) {
    return parseResultTitles(body, null);
  });
}

// 从搜狗搜索页爬取某景点的主要看点（小景点/文物）名称与一句话简介，两轮查询兜底
function fetchPointsFromWeb(spotName) {
  return requestPage('https://www.sogou.com/web?query=' + encodeURIComponent(spotName + ' 主要看点'))
    .then(function (body) { return parseResultTitles(body, spotName); })
    .catch(function () { return []; })
    .then(function (entries) {
      if (entries.length) return entries;
      return requestPage('https://www.sogou.com/web?query=' + encodeURIComponent(spotName + ' 必看看点')).then(function (body) { return parseResultTitles(body, spotName); });
    });
}

// 从百度百科取图片直链（唯一图片来源），并验证可加载
function checkImageUrl(url) {
  return new Promise(function (resolve) {
    try {
      const u = new URL(url);
      const mod = u.protocol === 'http:' ? http : https;
      const req = mod.request({ hostname: u.hostname, path: u.pathname + u.search, method: 'HEAD', headers: { 'User-Agent': UA }, timeout: 8000 }, function (res) {
        const type = String(res.headers['content-type'] || '');
        res.resume();
        // bkimg 对失效图片返回 302 且无 content-type，必须 2xx 且为图片类型才可信
        resolve(res.statusCode >= 200 && res.statusCode < 300 && type.indexOf('image') === 0);
      });
      req.on('timeout', function () { req.destroy(); resolve(false); });
      req.on('error', function () { resolve(false); });
      req.end();
    } catch (error) { resolve(false); }
  });
}

function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

// 归一化 bkimg 图片 URL：去掉缩放/裁剪参数，统一 https
function normalizeBkimg(url) {
  let u = decodeEntities(String(url).trim());
  const qIdx = u.indexOf('?x-bce-process');
  if (qIdx !== -1) u = u.slice(0, qIdx);
  const atIdx = u.indexOf('@');
  if (atIdx !== -1) u = u.slice(0, atIdx);
  // /smart/ 缩略图路径形如 ...-bkimg-process,v_1,...,maxl_216,...，去掉后缀取原图
  const smartIdx = u.indexOf('-bkimg-process,');
  if (smartIdx !== -1) u = u.slice(0, smartIdx);
  if (u.indexOf('//') === 0) u = 'https:' + u;
  return u;
}

function isBkimgUrl(url) {
  return url.indexOf('https://bkimg.cdn.bcebos.com/') === 0 || url.indexOf('http://bkimg.cdn.bcebos.com/') === 0;
}

// 兜底：从百度百科词条卡片 API 取主图（词条页有反爬，脚本不可直接抓，只拿 1 张）
function fetchBaikeCardImage(name) {
  const api = 'https://baike.baidu.com/api/openapi/BaikeLemmaCardApi?scope=103&format=json&appid=379020&bk_key=' + encodeURIComponent(name) + '&bk_length=600';
  return requestPage(api).then(function (body) {
    let data;
    try { data = JSON.parse(body); } catch (error) { throw new Error('「' + name + '」词条卡片 API 解析失败'); }
    if (!data || (!data.image && data.status !== 0)) throw new Error('「' + name + '」未找到百度百科词条');
    if (!data.image) throw new Error('「' + name + '」的百度百科词条无主图');
    return [{ url: normalizeBkimg(data.image), width: Number(data.imageWidth) || 0, height: Number(data.imageHeight) || 0 }];
  });
}

// 依序验证候选图片（择优：内联传入顺序 = 词条页出现顺序，主图在前），返回前 count 张可加载直链
function verifyImageUrls(candidates, count) {
  const verified = [];
  const seen = new Set();
  let idx = 0;
  function next() {
    if (verified.length >= count || idx >= candidates.length) return Promise.resolve(verified);
    const url = candidates[idx++];
    if (seen.has(url)) return next();
    seen.add(url);
    return checkImageUrl(url).then(function (ok) {
      if (ok) verified.push(url);
      return sleep(120).then(next);
    });
  }
  return next();
}

// 已收录判断：名称/别名完全相等或互相包含（长度≥2 的子串）
function isKnown(entry, existing) {
  return existing.some(function (spot) {
    const keys = [spot.name].concat(spot.aliases || []).filter(Boolean);
    return keys.some(function (key) {
      return entry.name === key || (key.length >= 2 && entry.name.indexOf(key) !== -1) || (entry.name.length >= 2 && key.indexOf(entry.name) !== -1);
    });
  });
}

function makeId(name, usedIds) {
  let base = name.replace(/[\s/\\#?=&%]/g, '-');
  let id = base;
  let n = 2;
  while (usedIds.has(id)) { id = base + '-' + n; n += 1; }
  usedIds.add(id);
  return id;
}

// 收集数据里已有的图片映射（名称 -> images），用于重建自动块时不丢失历史数据
// 景点保留多张（轮播），看点/小景点只保留 1 张（单图）
function collectImageMap(data) {
  const map = {};
  (data.spots || []).forEach(function (spot) {
    if (Array.isArray(spot.images) && spot.images.length) map[spot.name] = spot.images.slice(0, 3);
    (spot.subspots || []).concat(spot.relics || []).forEach(function (item) {
      if (Array.isArray(item.images) && item.images.length && !map[item.name]) map[item.name] = item.images.slice(0, 1);
    });
  });
  return map;
}

// 重建数据文件末尾的自动块：spots.push(历史新增+本次新增) + 看点注入 + 图片映射注入
function updateDataFile(dest, additions, imageMap, relicsBySpot) {
  const filePath = path.join(ROOT, dest.file);
  const original = fs.readFileSync(filePath, 'utf8');
  const current = loadJsText(original, dest.file);            // 旧自动块生效（含历史新增与图片）
  const stripped = stripAutoBlock(original);                  // 移除旧块后的"干净"数据
  const base = loadJsText(stripped, dest.file);
  const destRef = 'window.DESTINATION_DATA.' + dest.id;
  const baseSpots = base.DESTINATION_DATA[dest.id].spots || [];
  const baseIds = new Set(baseSpots.map(function (s) { return s.id; }));
  const currentSpots = current.DESTINATION_DATA[dest.id].spots || [];
  const historic = currentSpots.filter(function (s) { return !baseIds.has(s.id); });

  // 历史看点：旧自动块注入过、但基础数据里没有的看点，重建时保留
  const relicGroups = {};
  currentSpots.forEach(function (cs) {
    const bs = baseSpots.find(function (s) { return s.id === cs.id; });
    const baseNames = new Set();
    if (bs) (bs.relics || []).concat(bs.subspots || []).forEach(function (it) { baseNames.add(it.name); });
    const extra = (cs.relics || []).concat(cs.subspots || []).filter(function (it) { return !baseNames.has(it.name); });
    if (extra.length) relicGroups[cs.name] = extra;
  });
  Object.keys(relicsBySpot || {}).forEach(function (spotName) {
    const items = relicsBySpot[spotName];
    if (!items || !items.length) return;
    relicGroups[spotName] = (relicGroups[spotName] || []).concat(items);
  });

  const mergedImages = Object.assign(collectImageMap(current.DESTINATION_DATA[dest.id]), imageMap || {});
  const allPush = historic.concat(additions || []);

  let content = stripped;
  const blocks = [];
  if (allPush.length) {
    const items = allPush.map(function (sp) { return JSON.stringify(sp, null, 2).replace(/\n/g, '\n    '); });
    blocks.push('window.DESTINATION_DATA.' + dest.id + '.spots.push(\n    ' + items.join(',\n    ') + '\n);');
  }
  const groupNames = Object.keys(relicGroups);
  if (groupNames.length) {
    const lines = groupNames.map(function (spotName) {
      return '  pushRelics(' + JSON.stringify(spotName) + ', ' + JSON.stringify(relicGroups[spotName], null, 2).replace(/\n/g, '\n  ') + ');';
    });
    blocks.push('(function (d) {\n'
      + '  function pushRelics(spotName, items) {\n'
      + '    d.spots.forEach(function (spot) {\n'
      + '      var keys = [spot.name].concat(spot.aliases || []);\n'
      + '      var hit = keys.some(function (k) {\n'
      + '        return k === spotName || (k.length >= 2 && spotName.indexOf(k) !== -1) || (spotName.length >= 2 && k.indexOf(spotName) !== -1);\n'
      + '      });\n'
      + '      if (!hit) return;\n'
      + '      items.forEach(function (item) {\n'
      + '        if (!spot.relics) spot.relics = [];\n'
      + '        var dup = spot.relics.some(function (r) { return r.name === item.name; })\n'
      + '          || (spot.subspots || []).some(function (r) { return r.name === item.name; });\n'
      + '        if (!dup) spot.relics.push(item);\n'
      + '      });\n'
      + '    });\n'
      + '  }\n'
      + lines.join('\n')
      + '\n})(' + destRef + ');');
  }
  if (Object.keys(mergedImages).length) {
    blocks.push(destRef + '.spotImages = ' + JSON.stringify(mergedImages, null, 2) + ';');
    blocks.push('(function (map) {\n'
      + '  ' + destRef + '.spots.forEach(function (spot) {\n'
      + '    if (map[spot.name]) spot.images = map[spot.name];\n'
      + '    (spot.subspots || []).concat(spot.relics || []).forEach(function (item) {\n'
      + '      if (map[item.name]) item.images = map[item.name];\n'
      + '    });\n'
      + '  });\n'
      + '})(' + destRef + '.spotImages);');
  }
  if (blocks.length) {
    content = content.trimEnd() + '\n\n' + AUTO_START + '\n'
      + '// 由 destination-spot-list skill 自动生成：网络爬取景点、看点与图片，请勿手工编辑\n'
      + blocks.join('\n\n') + '\n' + AUTO_END + '\n';
  }
  fs.writeFileSync(filePath, content, 'utf8');
  return filePath;
}

// 为一批名称抓图（景点多张轮播、看点单图），输出映射与进度
// 优先使用 Agent 经 WebFetch 从词条页内联传入的 bkimg 直链（可多张），不足时用词条卡片 API 主图补齐
function fetchImagesFor(names, failedList, countMap, inlineImages) {
  const map = {};
  return names.reduce(function (chain, name) {
    return chain.then(function () {
      const count = (countMap && countMap[name]) || 1;
      const inline = ((inlineImages && inlineImages[name]) || [])
        .map(normalizeBkimg).filter(isBkimgUrl);
      return verifyImageUrls(inline, count).then(function (urls) {
        if (urls.length >= count) return urls;
        // 内联图片不足或全部失效时，用百度百科词条卡片主图补齐
        return fetchBaikeCardImage(name).then(function (card) {
          return verifyImageUrls(urls.concat(card.map(function (c) { return c.url; })), count);
        }).catch(function (error) {
          if (urls.length) return urls;
          throw error;
        });
      }).then(function (urls) {
        if (!urls.length) throw new Error('「' + name + '」在百度百科未找到可用图片');
        map[name] = urls;
        console.error('  [图] ' + name + ' -> ' + urls.length + ' 张');
      }).catch(function (error) {
        failedList.push(name);
        console.error('  [图] ' + name + ' -> 失败（' + error.message + '）');
      }).then(function () { return sleep(300); });
    });
  }, Promise.resolve()).then(function () { return map; });
}

// 目的地全部景点与看点名称
function allNames(data) {
  const names = [];
  (data.spots || []).forEach(function (spot) {
    names.push(spot.name);
    (spot.subspots || []).concat(spot.relics || []).forEach(function (item) { names.push(item.name); });
  });
  return names;
}

// 名称是否为某景点的看点/小景点（决定抓图张数：看点单图，其余多张）
function isRelicName(data, name) {
  return (data.spots || []).some(function (spot) {
    return (spot.subspots || []).concat(spot.relics || []).some(function (item) { return item.name === name; });
  });
}

const rawArgs = process.argv.slice(2);
const wantJson = rawArgs.includes('--json');
const noWrite = rawArgs.includes('--no-write');
const refetch = rawArgs.includes('--refetch');
const imagesAll = rawArgs.includes('--images-all');
const imagesMode = imagesAll || rawArgs.includes('--images');
const imagesIndex = rawArgs.indexOf('--images');
const imageNamesArg = !imagesAll && imagesIndex !== -1 ? rawArgs[imagesIndex + 1] : '';
const pointsAll = rawArgs.includes('--points-all');
const pointsIndex = rawArgs.indexOf('--points');
const pointsNamesArg = !pointsAll && pointsIndex !== -1 ? rawArgs[pointsIndex + 1] : '';
const spotsIndex = rawArgs.indexOf('--spots');
const inlineSpots = spotsIndex !== -1 ? rawArgs[spotsIndex + 1] : '';
const valueIndexes = [];
if (spotsIndex !== -1) valueIndexes.push(spotsIndex + 1);
if (!imagesAll && imagesIndex !== -1) valueIndexes.push(imagesIndex + 1);
if (!pointsAll && pointsIndex !== -1) valueIndexes.push(pointsIndex + 1);
const args = rawArgs.filter(function (a, i) {
  const isValue = valueIndexes.indexOf(i) !== -1;
  return !isValue && a !== '--json' && a !== '--no-write' && a !== '--refetch' && a !== '--spots' && a !== '--images' && a !== '--images-all' && a !== '--points' && a !== '--points-all';
});
const query = args[0] || null;

const win = loadJs('destinations.js');
const destinations = win.DESTINATIONS || [];

function matchDestination(q) {
  if (!q) return null;
  const lower = q.toLowerCase();
  return destinations.find(function (d) {
    return d.id === q || d.pinyin === q || d.name === q ||
      d.id.toLowerCase() === lower || d.pinyin.toLowerCase() === lower;
  }) || null;
}

if (!query) {
  const summary = destinations.map(function (d) {
    const data = loadJs(d.file);
    const spots = (data.DESTINATION_DATA && data.DESTINATION_DATA[d.id] && data.DESTINATION_DATA[d.id].spots) || [];
    return { id: d.id, name: d.name, file: d.file, count: spots.length, hints: (d.hints || []).map(function (h) { return h.label; }) };
  });
  if (wantJson) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log('寻迹 · 目的地清单（共 ' + summary.length + ' 个）');
    summary.forEach(function (s) {
      console.log('\n' + s.name + ' [' + s.id + '] · ' + s.count + ' 处景点 · 数据文件 ' + s.file);
      console.log('  热门: ' + s.hints.join('、'));
    });
  }
  process.exit(0);
}

const dest = matchDestination(query);
if (!dest) {
  console.error('未找到目的地: ' + query);
  console.error('可用目的地: ' + destinations.map(function (d) { return d.name + '(' + d.id + ')'; }).join('、'));
  process.exit(1);
}

function readStdin() {
  return new Promise(function (resolve) {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', function (chunk) { data += chunk; });
    process.stdin.on('end', function () { resolve(data); });
    if (process.stdin.isTTY) resolve('');
  });
}

// 按名称/别名在数据中查找景点
function findSpot(spots, name) {
  return (spots || []).find(function (spot) {
    const keys = [spot.name].concat(spot.aliases || []).filter(Boolean);
    return keys.some(function (key) {
      return key === name || (key.length >= 2 && name.indexOf(key) !== -1) || (name.length >= 2 && key.indexOf(name) !== -1);
    });
  }) || null;
}

// 解析 --points 参数：支持「景点名」或「景点名::看点1、看点2=简介」（Agent 用 WebFetch 爬取后传入）
function parsePointsArg(value) {
  const names = [];
  const inline = {};
  value.split('|').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (seg) {
    const sep = seg.indexOf('::') !== -1 ? '::' : (seg.indexOf('：') !== -1 && seg.indexOf('：') < 20 ? '：' : null);
    if (!sep) { names.push(seg); return; }
    const spotName = seg.slice(0, seg.indexOf(sep)).trim();
    const rest = seg.slice(seg.indexOf(sep) + sep.length).trim();
    const items = rest.split(/[、，,/]/).map(function (s) { return s.trim(); }).filter(Boolean).map(function (itemText) {
      const eq = itemText.indexOf('=');
      return eq > 0 ? { name: itemText.slice(0, eq).trim(), desc: itemText.slice(eq + 1).trim() } : { name: itemText, desc: '' };
    }).filter(function (it) { return it.name; });
    if (spotName && items.length) { inline[spotName] = items; names.push(spotName); }
  });
  return { names: names, inline: inline };
}

// 解析 --images 参数：支持「名称」或「名称::url1,url2」（Agent 用 WebFetch 从词条页爬到 bkimg 直链后传入）
function parseImagesArg(value) {
  const names = [];
  const inline = {};
  String(value || '').split('|').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (seg) {
    const sep = seg.indexOf('::');
    if (sep === -1) { names.push(seg); return; }
    const name = seg.slice(0, sep).trim();
    const urls = seg.slice(sep + 2).split(/[\s,]+/).map(function (u) { return u.trim(); }).filter(Boolean);
    if (name && urls.length) { inline[name] = urls; names.push(name); }
  });
  return { names: names, inline: inline };
}

// 爬取/接收一批景点的主要看点，返回 { spotName: [relic 对象] }（跳过已收录看点）
function fetchPointsFor(spots, spotNames, inlinePoints, relicsBySpot, failedList) {
  return spotNames.reduce(function (chain, spotName) {
    return chain.then(function () {
      const spot = findSpot(spots, spotName);
      if (!spot) {
        failedList.push(spotName);
        console.error('  [看点] ' + spotName + ' -> 未找到该景点');
        return null;
      }
      const known = (spot.relics || []).concat(spot.subspots || []).map(function (it) { return it.name; });
      const source = (inlinePoints && inlinePoints[spotName])
        ? Promise.resolve(inlinePoints[spotName].map(function (it) { return { name: it.name, intro: it.desc }; }))
        : fetchPointsFromWeb(spotName);
      return source.then(function (entries) {
        const fresh = entries.filter(function (e) {
          return !known.some(function (k) {
            return k === e.name || (k.length >= 2 && e.name.indexOf(k) !== -1) || (e.name.length >= 2 && k.indexOf(e.name) !== -1);
          });
        });
        relicsBySpot[spotName] = fresh.map(function (e) {
          return { name: e.name, tags: [], desc: e.intro || (e.name + '是' + spotName + '的重要看点之一，详细信息待补充。') };
        });
        console.error('  [看点] ' + spotName + ' -> ' + (inlinePoints && inlinePoints[spotName] ? '传入' : '爬到') + ' ' + entries.length + ' 个，新增 ' + relicsBySpot[spotName].length + ' 个');
      }).catch(function (error) {
        failedList.push(spotName);
        console.error('  [看点] ' + spotName + ' -> 失败（' + error.message + '）');
      }).then(function () { return sleep(300); });
    });
  }, Promise.resolve());
}

function run(dest, spotsSource) {
  const clean = loadJs(dest.file);
  const payload = (clean.DESTINATION_DATA && clean.DESTINATION_DATA[dest.id]) || {};
  const existing = payload.spots || [];
  const usedIds = new Set(existing.map(function (s) { return s.id; }));

  const additions = [];
  const skipped = [];

  if (spotsSource) {
    normalizeSpots(spotsSource.split('|')).forEach(function (entry) {
      if (isKnown(entry, existing)) { skipped.push(entry.name); return; }
      additions.push({
        id: makeId(entry.name, usedIds),
        name: entry.name,
        aliases: [],
        location: dest.name,
        level: '',
        era: '',
        intro: entry.intro || (entry.name + '是' + dest.name + '的知名景点之一，详细信息待补充。'),
        highlights: [],
        subspots: [],
        relics: [],
        images: []
      });
    });
  }

  // 看点爬取目标：--points 指定景点 / --points-all 全部景点（含本次新增景点）
  // --points 值支持「景点名::看点1、看点2=简介」格式（Agent 用 WebFetch 爬取后传入，优先使用）
  const relicsBySpot = {};
  const pointsFailed = [];
  let inlineImages = {};
  let pointsInline = null;
  let pointsTargets = [];
  if (pointsAll) {
    pointsTargets = existing.map(function (s) { return s.name; }).concat(additions.map(function (s) { return s.name; }));
  } else if (pointsNamesArg) {
    const parsed = parsePointsArg(pointsNamesArg);
    pointsTargets = parsed.names;
    pointsInline = parsed.inline;
  }
  pointsTargets = pointsTargets.filter(function (name, i) { return pointsTargets.indexOf(name) === i; });

  const pointsChain = pointsTargets.length
    ? fetchPointsFor(existing.concat(additions), pointsTargets, pointsInline, relicsBySpot, pointsFailed)
    : Promise.resolve();

  return pointsChain.then(function () {
    // 抓图目标：新增景点（多张轮播，最多 3 张）+ 新增看点（单图）+ --images 指定名称 + --images-all 全量（跳过已有图片的）
    let targets = [];
    const countMap = {};
    additions.forEach(function (sp) {
      if (targets.indexOf(sp.name) === -1) targets.push(sp.name);
      countMap[sp.name] = 3;
    });
    Object.keys(relicsBySpot).forEach(function (spotName) {
      relicsBySpot[spotName].forEach(function (item) {
        if (targets.indexOf(item.name) === -1) targets.push(item.name);
        countMap[item.name] = 1;
      });
    });
    if (imagesAll || imageNamesArg) {
      const current = loadJsText(fs.readFileSync(path.join(ROOT, dest.file), 'utf8'), dest.file);
      const data = current.DESTINATION_DATA[dest.id];
      const parsedImages = parseImagesArg(imageNamesArg);
      const requested = imagesAll ? allNames(data) : parsedImages.names.filter(function (name, i) { return parsedImages.names.indexOf(name) === i; });
      requested.forEach(function (name) {
        let has = false;
        if (!refetch) {
          (data.spots || []).forEach(function (spot) {
            if (spot.name === name && Array.isArray(spot.images) && spot.images.length) has = true;
            (spot.subspots || []).concat(spot.relics || []).forEach(function (item) {
              if (item.name === name && Array.isArray(item.images) && item.images.length) has = true;
            });
          });
        }
        if (has) return;
        if (targets.indexOf(name) === -1) targets.push(name);
        if (!countMap[name]) countMap[name] = isRelicName(data, name) ? 1 : 3;
      });
      inlineImages = parsedImages.inline;
    }

    const failed = [];
    return fetchImagesFor(targets, failed, countMap, inlineImages).then(function (imageMap) {
      let writtenFile = null;
      if (!noWrite) writtenFile = updateDataFile(dest, additions, imageMap, relicsBySpot);

      if (wantJson) {
        console.log(JSON.stringify({
          destination: dest.name, id: dest.id, added: additions.length,
          addedSpots: additions.map(function (s) { return { id: s.id, name: s.name }; }),
          skippedExisting: skipped,
          points: relicsBySpot, failedPoints: pointsFailed,
          images: imageMap, failedImages: failed,
          updatedFile: writtenFile ? path.basename(writtenFile) : null
        }, null, 2));
      } else {
        if (additions.length) {
          console.log(dest.name + ' · 新增景点 ' + additions.length + ' 处：');
          additions.forEach(function (sp, i) { console.log('  ' + (i + 1) + '. ' + sp.name + ' [id: ' + sp.id + ']'); });
        }
        if (skipped.length) console.log('\n已收录、跳过 ' + skipped.length + ' 处：' + skipped.join('、'));
        if (pointsTargets.length) {
          const pointsTotal = Object.keys(relicsBySpot).reduce(function (sum, k) { return sum + relicsBySpot[k].length; }, 0);
          console.log('\n看点：共新增 ' + pointsTotal + ' 个' + (pointsFailed.length ? '，' + pointsFailed.length + ' 个景点爬取失败：' + pointsFailed.join('、') : ''));
          Object.keys(relicsBySpot).forEach(function (spotName) {
            if (relicsBySpot[spotName].length) console.log('  ' + spotName + ' +' + relicsBySpot[spotName].length + '（' + relicsBySpot[spotName].map(function (r) { return r.name; }).join('、') + '）');
          });
        }
        const imgCount = Object.keys(imageMap).length;
        if (targets.length) console.log('\n图片：' + imgCount + ' 个名称抓取成功' + (failed.length ? '，' + failed.length + ' 个失败：' + failed.join('、') : ''));
        if (writtenFile) console.log('\n已更新: ' + path.basename(writtenFile) + (imgCount ? '（spots/看点 + 图片）' : (additions.length ? '（spots 数组）' : '')));
        if (!additions.length && !imgCount && !Object.keys(relicsBySpot).some(function (k) { return relicsBySpot[k].length; })) console.log('\n无改动。');
      }
    });
  });
}

readStdin().then(function (stdinData) {
  let spotsSource = inlineSpots;
  const hasImagesMode = imagesMode || imageNamesArg;
  const hasPointsMode = pointsAll || pointsNamesArg;
  if (!spotsSource && !hasImagesMode && !hasPointsMode && stdinData.trim()) spotsSource = stdinData;
  if (!spotsSource && !hasImagesMode && !hasPointsMode) {
    // 无 --spots/--points/--images/stdin：兜底从搜狗爬取知名景点
    return fetchSpotsFromWeb(dest.name).then(function (entries) {
      if (!entries.length) throw new Error('未能从网页解析出景点列表');
      return run(dest, entries.map(function (e) { return e.intro ? e.name + '::' + e.intro : e.name; }).join('|'));
    });
  }
  return run(dest, spotsSource);
}).catch(function (error) {
  console.error('失败: ' + error.message);
  console.error('提示：可先用 WebFetch 爬取网页，再执行 node list_spots.js ' + dest.id + ' --spots "名称::简介|..."');
  process.exit(1);
});
