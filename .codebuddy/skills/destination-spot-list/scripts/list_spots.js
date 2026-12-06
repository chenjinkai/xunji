'use strict';
// 按目的地列出主要景点。用法: node list_spots.js [目的地] [--brief] [--json]
// 目的地可用中文名、id 或 pinyin；省略时列出所有目的地。

const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.resolve(__dirname, '../../../..');

function loadJs(file) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), sandbox, { filename: file });
  return sandbox.window;
}

const rawArgs = process.argv.slice(2);
const wantJson = rawArgs.includes('--json');
const brief = rawArgs.includes('--brief');
const args = rawArgs.filter(function (a) { return a !== '--json' && a !== '--brief'; });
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

const data = loadJs(dest.file);
const payload = (data.DESTINATION_DATA && data.DESTINATION_DATA[dest.id]) || {};
const spots = payload.spots || [];
const hintIds = (dest.hints || []).map(function (h) { return h.spotId; });

const result = spots.map(function (sp) {
  return {
    id: sp.id,
    name: sp.name,
    aliases: sp.aliases || [],
    location: sp.location || '',
    level: sp.level || '',
    era: sp.era || '',
    highlights: sp.highlights || [],
    subspots: (sp.subspots || []).map(function (s) { return s.name; }),
    relics: (sp.relics || []).map(function (r) { return r.name; }),
    featured: hintIds.indexOf(sp.id) !== -1
  };
});

if (wantJson) {
  console.log(JSON.stringify({ destination: dest.name, id: dest.id, count: result.length, spots: result }, null, 2));
} else {
  console.log(dest.name + ' · 主要景点列表（共 ' + result.length + ' 处）');
  result.forEach(function (sp, i) {
    const star = sp.featured ? ' ★热门' : '';
    console.log('\n' + (i + 1) + '. ' + sp.name + ' [' + sp.id + ']' + star);
    console.log('   级别: ' + (sp.level || '未标注'));
    console.log('   年代: ' + (sp.era || '未标注'));
    if (!brief) {
      console.log('   别名: ' + (sp.aliases.join('、') || '无'));
      console.log('   亮点: ' + (sp.highlights.join(' / ') || '无'));
      console.log('   小景点与文物: ' + (sp.subspots.concat(sp.relics).join('、') || '无'));
    }
  });
}
