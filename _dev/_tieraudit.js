#!/usr/bin/env node
/* 模板选项档位覆盖审计：哪些模板只有 3 个选项、缺哪一档 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle',
 'L0-config/score', 'L0-config/scale', 'L0-config/slot', 'L0-config/matrix',
 'L0-config/chain', 'L0-config/posts', 'L0-config/move', 'L0-config/powers',
 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ',
 'L0-config/ending', 'L1-model/state', 'L2-services/rng', 'L2-services/template',
 'L2-services/instantiate', 'L5-content/lines/index', 'L5-content/lines/gov',
 'L5-content/lines/dev', 'L5-content/lines/fin', 'L5-content/lines/pub',
 'L5-content/lines/edu','L5-content/lines/dept', 'L5-content/lines/mca', 'L5-content/lines/hrss', 'L5-content/lines/medins', 'L5-content/lines/health', 'L5-content/lines/natres', 'L5-content/lines/housing', 'L5-content/lines/mee', 'L5-content/lines/mem', 'L5-content/lines/samr', 'L5-content/lines/tax', 'L5-content/lines/tobacco', 'L5-content/lines/fsr', 'L5-content/lines/power', 'L5-content/lines/transport', 'L5-content/lines/commerce', 'L5-content/lines/agri', 'L5-content/lines/miit', 'L5-content/lines/org', 'L5-content/lines/prop', 'L5-content/lines/polaff', 'L5-content/lines/united', 'L5-content/lines/cyber', 'L5-content/lines/office', 'L5-content/lines/policy', 'L5-content/lines/justice', 'L5-content/lines/culture', 'L5-content/lines/audit', 'L5-content/lines/npc', 'L5-content/lines/court', 'L5-content/lines/proc', 'L5-content/lines/superv','L5-content/lines/gov-more', 'L5-content/lines/dev-more', 'L5-content/lines/fin-more',
 'L5-content/lines/pub-more', 'L5-content/lines/gov-inner'].forEach(load);

var all = ST.content.templates.slice();

var combos = {};
var missing = [];
all.forEach(function (t) {
  var tiers = (t.opts || []).map(function (o) { return o.tier; }).filter(Boolean);
  var set = {};
  tiers.forEach(function (x) { set[x] = 1; });
  var key = ['poor', 'pass', 'good', 'great'].filter(function (x) { return set[x]; }).join(',');
  combos[key] = (combos[key] || 0) + 1;
  if (tiers.length < 4) {
    missing.push({
      id: t.id, line: t.__line, n: tiers.length, key: key,
      lack: ['poor', 'pass', 'good', 'great'].filter(function (x) { return !set[x]; })
    });
  }
});

console.log('模板总数 ' + all.length);
console.log('档位组合分布：');
Object.keys(combos).sort(function (a, b) { return combos[b] - combos[a]; }).forEach(function (k) {
  console.log('  ' + (k || '(无档位)') + '  × ' + combos[k]);
});
console.log('缺档模板数 ' + missing.length);
var byLine = {};
missing.forEach(function (m) { var k = String(m.id).split('.')[0]; byLine[k] = (byLine[k] || 0) + 1; });
console.log('按线：' + JSON.stringify(byLine));
var lackCount = {};
missing.forEach(function (m) { m.lack.forEach(function (x) { lackCount[x] = (lackCount[x] || 0) + 1; }); });
console.log('缺档分布：' + JSON.stringify(lackCount));
console.log('样例（前 15）：');
missing.slice(0, 15).forEach(function (m) {
  console.log('  ' + m.id + ' [' + m.line + '] ' + m.n + ' 项 缺 ' + m.lack.join('/'));
});
