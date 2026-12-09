#!/usr/bin/env node
'use strict';
// 列出指定景点的 subspots / relics、名称重复、语义重叠与相关图片映射。
// 用法:
//   node inspect_spot.js <数据文件.js> <目的地id> <景点id或名称>
//   node inspect_spot.js nanjing.js nanjing fuzimiao --json

const fs = require('fs');
const vm = require('vm');
const path = require('path');

const args = process.argv.slice(2);
const file = args[0];
const destId = args[1];
const spotKey = args[2];
const asJson = args.indexOf('--json') !== -1;

if (!file || !destId || !spotKey) {
  console.error('用法: node inspect_spot.js <数据文件.js> <目的地id> <景点id或名称> [--json]');
  process.exit(1);
}

const abs = path.resolve(process.cwd(), file);
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(abs, 'utf8'), sandbox, { filename: abs });

const data = sandbox.window.DESTINATION_DATA && sandbox.window.DESTINATION_DATA[destId];
if (!data || !Array.isArray(data.spots)) {
  console.error('未找到目的地数据: ' + destId);
  process.exit(1);
}

const spot = data.spots.find(function (item) {
  return item.id === spotKey || item.name === spotKey;
});
if (!spot) {
  console.error('未找到景点: ' + spotKey);
  process.exit(1);
}

const subspots = spot.subspots || [];
const relics = spot.relics || [];
const all = subspots.concat(relics);

function normalize(name) {
  return String(name || '')
    .replace(/[（(][^)）]*[)）]/g, '')
    .replace(/[『』「」\s·・—_\-]/g, '')
    .toLowerCase();
}

const nameCounts = {};
all.forEach(function (item) {
  const key = item.name || '';
  nameCounts[key] = (nameCounts[key] || 0) + 1;
});
const exactDuplicates = Object.keys(nameCounts).filter(function (name) {
  return nameCounts[name] > 1;
});

const overlaps = [];
for (let i = 0; i < all.length; i += 1) {
  for (let j = i + 1; j < all.length; j += 1) {
    const a = normalize(all[i].name);
    const b = normalize(all[j].name);
    if (!a || !b || a === b) continue;
    if (a.indexOf(b) !== -1 || b.indexOf(a) !== -1) {
      overlaps.push([all[i].name, all[j].name]);
    }
  }
}

const map = data.spotImages || {};
const relatedKeys = Object.keys(map).filter(function (key) {
  return all.some(function (item) {
    const name = item.name || '';
    return key === name || key.indexOf(name) !== -1 || name.indexOf(key) !== -1;
  });
});

const result = {
  spotId: spot.id,
  spotName: spot.name,
  heroImage: spot.image || '',
  heroImages: (spot.images || []).length,
  subspotCount: subspots.length,
  relicCount: relics.length,
  subspotNames: subspots.map(function (item) { return item.name; }),
  relicNames: relics.map(function (item) { return item.name; }),
  exactDuplicates: exactDuplicates,
  semanticOverlaps: overlaps,
  relatedSpotImageKeys: relatedKeys
};

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

console.log('景点: ' + result.spotId + ' / ' + result.spotName);
console.log('主图: ' + (result.heroImage || '(空)'));
console.log('subspots=' + result.subspotCount + ' relics=' + result.relicCount + ' heroImages=' + result.heroImages);
console.log('--- subspot names ---');
console.log(result.subspotNames.join(' | ') || '(空)');
console.log('--- relic names ---');
console.log(result.relicNames.join(' | ') || '(空)');
console.log('--- exact duplicates ---');
console.log(result.exactDuplicates.join(' | ') || '(无)');
console.log('--- semantic overlaps ---');
console.log(result.semanticOverlaps.map(function (pair) { return pair.join(' <=> '); }).join('\n') || '(无)');
console.log('--- related spotImages keys ---');
console.log(result.relatedSpotImageKeys.join(' | ') || '(无)');
