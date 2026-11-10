#!/usr/bin/env node
/* 临时探针：各条线模板数量 + 各线内部事务占比 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L5-content/names.js');
load('L5-content/orgs.js');
['rng', 'template'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/lines/index.js');
var fs = require('fs'), dir = path.join(ROOT, 'L5-content/lines');
fs.readdirSync(dir).forEach(function (f) {
  if (!/\.js$/.test(f) || f === 'index.js') return;
  load('L5-content/lines/' + f);
});
var all = ST.content.templates || [];
var by = {}, byPhase = {}, byRole = {};
all.forEach(function (t) {
  var l = t.line || 'gov';
  by[l] = (by[l] || 0) + 1;
  byPhase[l] = byPhase[l] || {};
  byPhase[l][t.phase] = (byPhase[l][t.phase] || 0) + 1;
  byRole[l] = byRole[l] || {};
  (t.roles || []).forEach(function (r) { byRole[l][r] = (byRole[l][r] || 0) + 1; });
});
console.log('总模板数 ' + all.length);
Object.keys(by).sort(function (a, b) { return by[a] - by[b]; }).forEach(function (l) {
  console.log(('  ' + l).padEnd(12) + by[l] + '   阶段 ' + JSON.stringify(byPhase[l]) + '  角色 ' + JSON.stringify(byRole[l]));
});
