'use strict';
// 从百度百科词条卡片接口批量抓取景点/看点的摘要与图片，以幂等覆盖块写回目的地数据文件。
// 默认只补全介绍不足 30 字的条目与缺图条目（不覆盖已有的详细人工介绍）；--all 强制全部覆盖。
// 用法:
//   node update_baike.js 西安                       补全短介绍 + 补齐缺图
//   node update_baike.js 西安 --all                 用百度百科摘要覆盖全部介绍
//   node update_baike.js 西安 --min-length 50       自定义介绍长度阈值
//   node update_baike.js 西安 --no-write            只预览，不写文件
//   node update_baike.js 西安 --json                JSON 输出
// 搜索词：景点优先「西安+景点名」，看点优先「西安+景点名+看点名」，未命中逐级回退到词条本名。

const fs = require('fs');
const vm = require('vm');
const path = require('path');
const https = require('https');

const ROOT = path.resolve(__dirname, '../../../..');
const START = '/* === baike-intro:auto:start === */';
const END = '/* === baike-intro:auto:end === */';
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
function unique(arr) { return arr.filter(function (x, i) { return arr.indexOf(x) === i; }); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

function normalizeKey(s) {
  return decodeEntities(s || '')
    .replace(/[（(][^)）]*[)）]/g, '')
    .replace(/[\s·・—\-_]/g, '');
}
function relevant(result, name) {
  const title = normalizeKey(result.title);
  const key = normalizeKey(result.key);
  const n = normalizeKey(name);
  if (!n) return false;
  return [title, key].some(function (k) {
    return k && (k.indexOf(n) !== -1 || n.indexOf(k) !== -1);
  });
}
function normalizeBkimg(url) {
  let u = decodeEntities(String(url || '').trim());
  const q = u.indexOf('?x-bce-process');
  if (q !== -1) u = u.slice(0, q);
  const at = u.indexOf('@');
  if (at !== -1) u = u.slice(0, at);
  const smart = u.indexOf('-bkimg-process,');
  if (smart !== -1) u = u.slice(0, smart);
  if (u.indexOf('//') === 0) u = 'https:' + u;
  return u;
}

function fetchCard(key) {
  return new Promise(function (resolve) {
    const url = 'https://baike.baidu.com/api/openapi/BaikeLemmaCardApi?scope=103&format=json&appid=379020&bk_key='
      + encodeURIComponent(key) + '&bk_length=600';
    const req = https.get(url, {
      headers: { 'User-Agent': UA, 'Accept-Language': 'zh-CN,zh;q=0.9' }, timeout: 15000
    }, function (res) {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', function (c) { body += c; });
      res.on('end', function () {
        if (res.statusCode !== 200) return resolve(null);
        try {
          const j = JSON.parse(body);
          if (!j || !j.abstract) return resolve(null);
          resolve({
            title: j.title || '', key: j.key || '', abstract: j.abstract,
            image: j.image || ''
          });
        } catch (error) { resolve(null); }
      });
    });
    req.on('timeout', function () { req.destroy(); resolve(null); });
    req.on('error', function () { resolve(null); });
  });
}

function pick(name, candidates, extraNames) {
  const names = [name].concat(extraNames || []);
  return candidates.reduce(function (chain, key) {
    return chain.then(function (found) {
      if (found) return found;
      return fetchCard(key).then(function (r) {
        if (r && names.some(function (n) { return relevant(r, n); })) { r.matchedKey = key; return r; }
        return null;
      }).then(function (result) {
        return sleep(150).then(function () { return result; });
      });
    });
  }, Promise.resolve(null));
}

// 取完整句子，控制在 maxLen 字以内，同时保证不过短
function trimAbstract(text, maxLen) {
  let t = decodeEntities(text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= maxLen) return t;
  const sentences = t.slice(0, maxLen + 40).match(/[^。！？]+[。！？]?/g) || [t.slice(0, maxLen)];
  let out = '';
  for (let i = 0; i < sentences.length; i++) {
    const s = sentences[i];
    if (out && (out + s).length > maxLen) break;
    out += s;
  }
  return (out || t.slice(0, maxLen)).trim();
}

// 数据里的名称与百度百科标准词条名不一致时的映射（只列有独立词条者）
const ALIAS = {
  '碑林博物院': ['西安碑林博物馆'],
  '秦始皇帝陵封土': ['秦始皇陵'],
  '百戏俑坑': ['秦始皇陵百戏俑坑'],
  '雁塔题名碑': ['雁塔题名'],
  '瓮城': ['壅城'],
  '八重宝函': ['唐八重宝函'],
  '法门寺文化景区': ['宝鸡市法门文化景区'],
  '乾陵博物馆': ['乾陵博物馆'],
  '盛唐密盒': ['盛唐密盒'],
  '御苑门': ['御苑门'],
  '望春阁': ['望春阁'],
  '景云钟': ['景云铜钟'],
  '仿制景云钟': ['景云铜钟'],
  '荐福寺古建筑群': ['荐福寺'],
  '关中书院': ['关中书院'],
  '含元殿遗址': ['含元殿'],
  '丹凤门': ['丹凤门'],
  '麟德殿遗址': ['麟德殿'],
  '玄武门': ['玄武门'],
  '太液池': ['太液池'],
  '化觉巷125号院落': ['高家大院'],
  '莲花汤': ['唐莲花汤'],
  '海棠汤': ['贵妃池'],
  '长生殿': ['长生殿遗址'],
  '朝元阁': ['老君殿']
};

// 防止同名异义词条（如药膳「莲花汤」、戏曲「长生殿」）被误用为景点看点介绍
function isAboutSpot(abstract, spot) {
  const text = decodeEntities(abstract || '').slice(0, 300);
  const keys = [spot.name].concat(spot.aliases || []).filter(Boolean);
  keys.push('西安', '陕西', '长安');
  return keys.some(function (k) { return k && text.indexOf(k) !== -1; });
}

function candidatesForSpot(spot) {
  const list = [];
  const name = spot.name;
  if (name.indexOf('西安') !== 0) list.push('西安' + name);
  list.push(name);
  (spot.aliases || []).forEach(function (a) {
    if (!a || a.length < 2) return;
    if (a.indexOf('西安') !== 0) list.push('西安' + a);
    list.push(a);
  });
  (ALIAS[name] || []).forEach(function (a) { list.push(a); });
  return unique(list).slice(0, 8);
}

function candidatesForRelic(spot, item) {
  const s = spot.name;
  const n = item.name;
  const list = ['西安' + s + n, '西安' + n, s + n, n, '西安' + s + ' ' + n];
  (ALIAS[n] || []).forEach(function (a) { list.push(a); });
  return unique(list).slice(0, 8);
}

// 无独立词条时，借助父景点词条摘要为看点生成介绍：优先取包含看点关键词的句子
function buildRelicDescFromParent(itemName, spotName, abstract) {
  const text = decodeEntities(abstract || '').replace(/\s+/g, ' ').trim();
  const sents = text.match(/[^。！？]+[。！？]/g) || [];
  const core = itemName.replace(/^(西安|唐代|仿制|遗址)/, '').slice(0, 3);
  let hit = '';
  for (let i = 0; i < sents.length; i++) {
    if (sents[i].indexOf(core) !== -1 || sents[i].indexOf(itemName) !== -1) { hit = sents[i]; break; }
  }
  const prefix = itemName + '是' + spotName + '的重要看点之一。';
  if (hit && hit.length >= 15) return (prefix + hit).trim();
  return (prefix + trimAbstract(text, 110)).trim();
}

function stripBlock(content) {
  const start = content.indexOf(START);
  if (start === -1) return content;
  const end = content.indexOf(END, start);
  if (end === -1) return content;
  return content.slice(0, start) + content.slice(end + END.length);
}

function buildBlock(destId, spotUpdates, relicUpdates) {
  const lines = [
    START,
    '// 由 update_baike.js 自动生成：百度百科词条摘要与图片，请勿手工编辑',
    '(function (d) {',
    '  var spotUpdates = ' + JSON.stringify(spotUpdates, null, 2).replace(/\n/g, '\n  ') + ';',
    '  var relicUpdates = ' + JSON.stringify(relicUpdates, null, 2).replace(/\n/g, '\n  ') + ';',
    '  d.spots.forEach(function (spot) {',
    '    var u = spotUpdates[spot.name];',
    '    if (u) {',
    '      if (u.intro) spot.intro = u.intro;',
    '      if (u.images && u.images.length) {',
    '        var merged = (spot.images || []).slice();',
    '        u.images.forEach(function (url) { if (merged.indexOf(url) === -1) merged.push(url); });',
    '        spot.images = merged.slice(0, 3);',
    '      }',
    '    }',
    '    (spot.relics || []).concat(spot.subspots || []).forEach(function (item) {',
    '      var r = relicUpdates[spot.name + "/" + item.name];',
    '      if (!r) return;',
    '      if (r.desc) item.desc = r.desc;',
    '      if (r.images && r.images.length && !(item.images || []).length) item.images = r.images.slice(0, 1);',
    '    });',
    '  });',
    '})(window.DESTINATION_DATA.' + destId + ');',
    END
  ];
  return lines.join('\n');
}

const raw = process.argv.slice(2);
const wantJson = raw.indexOf('--json') !== -1;
const noWrite = raw.indexOf('--no-write') !== -1;
const all = raw.indexOf('--all') !== -1;
const minIdx = raw.indexOf('--min-length');
const minLength = minIdx !== -1 ? (Number(raw[minIdx + 1]) || 30) : 30;
const args = raw.filter(function (a, i) {
  if (minIdx !== -1 && i === minIdx + 1) return false;
  return a.indexOf('--') !== 0;
});
const destArg = args[0] || null;

const win = loadJs('destinations.js');
const dest = (win.DESTINATIONS || []).find(function (d) {
  return d.id === destArg || d.pinyin === destArg || d.name === destArg;
});
if (!dest) {
  console.error('未找到目的地: ' + destArg);
  console.error('可用: ' + (win.DESTINATIONS || []).map(function (d) { return d.name + '(' + d.id + ')'; }).join('、'));
  process.exit(1);
}

const data = loadJs(dest.file).DESTINATION_DATA[dest.id];
const spots = data.spots || [];
const spotUpdates = {};
const relicUpdates = {};
const failed = [];
const log = [];

spots.reduce(function (chain, spot) {
  return chain.then(function () {
    const needIntro = all || (spot.intro || '').length < minLength;
    const needImage = (spot.images || []).length < 3;
    if (!needIntro && !needImage) return null;
    return pick(spot.name, candidatesForSpot(spot), ALIAS[spot.name]).then(function (r) {
      if (!r) { failed.push('景点:' + spot.name); return null; }
      const up = {};
      if (needIntro) {
        const intro = trimAbstract(r.abstract, 160);
        if (intro.length >= minLength) up.intro = intro;
      }
      if (needImage && r.image) {
        const url = normalizeBkimg(r.image);
        if ((spot.images || []).indexOf(url) === -1) up.images = [url];
      }
      if (up.intro || up.images) {
        spotUpdates[spot.name] = up;
        log.push('景点 ' + spot.name + ' [' + r.matchedKey + '] ' + (up.intro ? '介绍' + up.intro.length + '字 ' : '') + (up.images ? '+图' : ''));
      }
      return null;
    });
  });
}, Promise.resolve()).then(function () {
  return spots.reduce(function (outer, spot) {
    return outer.then(function () {
      return (spot.relics || []).concat(spot.subspots || []).reduce(function (inner, item) {
        return inner.then(function () {
          const needIntro = all || (item.desc || '').length < minLength;
          const needImage = !(item.images || []).length;
          if (!needIntro && !needImage) return null;
          return pick(item.name, candidatesForRelic(spot, item), ALIAS[item.name]).then(function (r) {
            if (r && isAboutSpot(r.abstract, spot)) return { r: r, parent: false };
            if (!needIntro) return null;
            return pick(spot.name, candidatesForSpot(spot), ALIAS[spot.name]).then(function (pr) {
              return pr ? { r: pr, parent: true } : null;
            });
          }).then(function (res) {
            if (!res) { failed.push('看点:' + spot.name + '/' + item.name); return null; }
            const up = {};
            if (needIntro) {
              const desc = res.parent
                ? buildRelicDescFromParent(item.name, spot.name, res.r.abstract)
                : trimAbstract(res.r.abstract, 160);
              if (desc.length >= minLength) up.desc = desc;
            }
            if (needImage && res.r.image) up.images = [normalizeBkimg(res.r.image)];
            if (up.desc || up.images) {
              relicUpdates[spot.name + '/' + item.name] = up;
              log.push('看点 ' + spot.name + '/' + item.name + ' [' + res.r.matchedKey + (res.parent ? '·父景点' : '') + '] ' + (up.desc ? '介绍' + up.desc.length + '字 ' : '') + (up.images ? '+图' : ''));
            }
            return null;
          });
        });
      }, Promise.resolve());
    });
  }, Promise.resolve());
}).then(function () {
  let writtenFile = null;
  if (!noWrite && (Object.keys(spotUpdates).length || Object.keys(relicUpdates).length)) {
    const file = path.join(ROOT, dest.file);
    const original = fs.readFileSync(file, 'utf8');
    const stripped = stripBlock(original).trimEnd();
    const block = buildBlock(dest.id, spotUpdates, relicUpdates);
    fs.writeFileSync(file, stripped + '\n\n' + block + '\n', 'utf8');
    writtenFile = dest.file;
  }
  const result = {
    destination: dest.name, id: dest.id, threshold: minLength, all: all,
    spotUpdates: Object.keys(spotUpdates).length,
    relicUpdates: Object.keys(relicUpdates).length,
    failed: failed, updatedFile: writtenFile, log: log
  };
  if (wantJson) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(dest.name + ' · 百度百科摘要更新：景点 ' + result.spotUpdates + ' 处，看点 ' + result.relicUpdates + ' 处');
    log.forEach(function (line) { console.log('  ' + line); });
    if (failed.length) console.log('\n未找到词条 ' + failed.length + ' 个：' + failed.join('、'));
    if (writtenFile) console.log('\n已更新: ' + writtenFile);
  }
}).catch(function (error) {
  console.error('失败: ' + error.message);
  process.exit(1);
});
