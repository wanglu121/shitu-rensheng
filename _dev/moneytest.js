#!/usr/bin/env node
/* _dev/moneytest.js —— 事件金额量级自检（用户 m05689 ⑥）
 * 断言：部门口事件的金额落在「部门能支配」的量级，不再出现市级单位动辄几十亿。
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
['gov', 'gov-inner', 'dev', 'fin', 'pub', 'edu', 'dept', 'gov-more', 'dev-more', 'fin-more', 'pub-more']
  .forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
['postpath', 'worldtree', 'entry'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, I = ST.svc.inst, G = ST.svc.gen, EN = ST.svc.entry;
var errs = [];
function ok(c, m) { if (!c) errs.push(m); }

function sample(dept, band, n) {
  var s = E.newRun(4242);
  EN.accept(s);
  s.post.band = band;
  s.post.deptName = dept;
  G.purge(s);
  ST.rt.engine.reinitPanels(s, true);
  var rng = ST.svc.rng.stream(s, 'moneytest');
  var vals = [];
  for (var i = 0; i < n; i++) {
    vals.push(I.money(s, rng, 1.5, null).wan);       // 非零星支出档
    vals.push(I.money(s, rng, 0.5, 'petty').wan);    // 零星支出档
  }
  return vals;
}

function stat(v) {
  v = v.slice().sort(function (a, b) { return a - b; });
  return { min: v[0], p50: v[Math.floor(v.length / 2)], max: v[v.length - 1] };
}

var eduCity = sample('教育局', 'city', 60);
var govCity = sample('市人民政府办公室', 'city', 60);
console.log('教育局·市级  非零星+零星 量级(万元)  ' + JSON.stringify(stat(eduCity)));
console.log('政府办·市级  量级(万元)  ' + JSON.stringify(stat(govCity)));

/* 部门口：单个事件不该超过 5 亿（5 万万＝50000 万） */
ok(stat(eduCity).max <= 50000, '教育局单件事金额过大：' + stat(eduCity).max + ' 万元');
/* 政府综合线保持原量级（不受 0.18 系数影响） */
ok(stat(govCity).max > stat(eduCity).max, '政府综合线金额应高于部门口');

var county = sample('教育局', 'county', 40);
console.log('教育局·县级  量级(万元)  ' + JSON.stringify(stat(county)));
ok(stat(county).max <= 20000, '县级教育局单件事金额过大：' + stat(county).max + ' 万元');

if (errs.length) {
  errs.forEach(function (e) { console.log('  ✗ ' + e); });
  console.log('❌ 金额量级自检失败'); process.exit(1);
}
console.log('✅ 金额量级自检通过（部门口按部门盘子走，政府线保持辖区量级）');
