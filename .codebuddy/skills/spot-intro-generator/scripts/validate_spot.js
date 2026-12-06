'use strict';
// 校验知识库 JS 文件或单个景点条目片段的结构完整性。
// 用法: node validate_spot.js <file.js> [destinationId] [spotId]

const fs = require('fs');
const vm = require('vm');

const file = process.argv[2];
const destId = process.argv[3];
const spotId = process.argv[4];

if (!file) {
  console.error('用法: node validate_spot.js <file.js> [destinationId] [spotId]');
  process.exit(1);
}

const raw = fs.readFileSync(file, 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);

// 裸对象字面量需先包装为赋值语句，否则会被解析为代码块导致语法错误
const isBareObject = /^\s*\{/.test(raw);
const code = isBareObject
  ? 'window.DESTINATION_DATA = { _temp: { spots: [' + raw + '] } };'
  : raw;

try {
  vm.runInContext(code, sandbox, { filename: file });
} catch (err) {
  console.error('JS 执行/语法错误: ' + err.message);
  process.exit(1);
}

const data = sandbox.window.DESTINATION_DATA;
if (!data) {
  console.error('未找到 window.DESTINATION_DATA');
  process.exit(1);
}

const destinations = destId
  ? (data[destId] ? [data[destId]] : [])
  : Object.values(data);

const errors = [];
let checked = 0;

function requireString(obj, key, label, minLength) {
  if (typeof obj[key] !== 'string' || !obj[key].trim()) {
    errors.push(label + ': 缺少或为空的字符串字段 ' + key);
  } else if (minLength && obj[key].length < minLength) {
    errors.push(label + ': ' + key + ' 过短（' + obj[key].length + ' 字），建议 ≥' + minLength + ' 字');
  }
}

function requireArray(obj, key, label, minLength) {
  if (!Array.isArray(obj[key]) || (minLength && obj[key].length < minLength)) {
    errors.push(label + ': 缺少或元素不足的数组字段 ' + key);
  }
}

for (const dest of destinations) {
  for (const spot of dest.spots || []) {
    if (spotId && spot.id !== spotId) continue;
    checked++;
    const label = dest.id + '/' + (spot.id || spot.name);

    requireString(spot, 'id', label);
    requireString(spot, 'name', label);
    requireString(spot, 'location', label);
    requireString(spot, 'level', label);
    requireString(spot, 'era', label);
    requireString(spot, 'intro', label, 80);
    requireArray(spot, 'aliases', label, 1);
    requireArray(spot, 'images', label, 1);
    requireArray(spot, 'highlights', label, 1);
    requireArray(spot, 'subspots', label);
    requireArray(spot, 'relics', label, 1);

    (spot.relics || []).forEach(function (relic, i) {
      const rlabel = label + '/relics[' + i + ']';
      requireString(relic, 'name', rlabel);
      requireString(relic, 'desc', rlabel, 60);
      requireArray(relic, 'tags', rlabel, 1);
      requireArray(relic, 'figures', rlabel);
      requireArray(relic, 'stories', rlabel);
      (relic.figures || []).forEach(function (f, j) {
        if (!f.name || !f.role || !f.note) {
          errors.push(rlabel + '/figures[' + j + ']: 缺少 name/role/note');
        }
      });
      (relic.stories || []).forEach(function (s, j) {
        if (!s.title || !s.detail) {
          errors.push(rlabel + '/stories[' + j + ']: 缺少 title 或 detail');
        }
      });
    });

    (spot.subspots || []).forEach(function (sub, i) {
      const slabel = label + '/subspots[' + i + ']';
      if (!sub.name || !sub.desc) errors.push(slabel + ': 缺少 name 或 desc');
      if (sub.type !== 'spot') errors.push(slabel + ': type 应为 "spot"');
      requireArray(sub, 'tags', slabel, 1);
    });
  }
}

if (checked === 0) {
  console.error('未找到匹配的景点条目');
  process.exit(1);
}

if (errors.length) {
  console.error('校验失败（检查 ' + checked + ' 个景点，' + errors.length + ' 个问题）:');
  errors.forEach(function (e) { console.error(' - ' + e); });
  process.exit(1);
}

console.log('校验通过：' + checked + ' 个景点条目结构完整。');
