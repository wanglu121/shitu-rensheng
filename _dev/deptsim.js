#!/usr/bin/env node
/* _dev/deptsim.js —— 换部门后事件是否换口（用户 m05689 ②）
 * 玩法：入职后把部门改成教育局，走 3.5.12 净化 + 重生成，看当月六件事的模板归属。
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
load('L5-content/names.js');
load('L5-content/orgs.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
['gov', 'gov-inner', 'dev', 'fin', 'pub', 'edu', 'dept', 'gov-more', 'dev-more', 'fin-more', 'pub-more']
  .forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
['postpath', 'worldtree', 'entry'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst, EN = ST.svc.entry;
var errs = [];
function ok(c, m) { if (!c) errs.push(m); }

var s = E.newRun(777);
EN.accept(s);

console.log('入职：' + (s.post.deptName || '?') + ' 条线 ' + I.lineOf(s) + '，池 ' + (s.pool || []).length);

s.post.deptName = '教育局';
ok(I.lineOf(s) === 'edu', 'lineOf(教育局) 应为 edu，实为 ' + I.lineOf(s));
var cut = G.purge(s);
console.log('净化清掉 ' + cut + ' 条旧部门事务，余 ' + (s.pool || []).length);

G.monthly(s);
var items = s.monthEvents.items.map(function (x) { return x.tplId; });
console.log('当月六件：' + items.join(' '));
var foreign = items.filter(function (id) { return id !== 'chain' && id.indexOf('edu.') !== 0; });
ok(foreign.length === 0, '换到教育局后仍出了非教育口事件：' + foreign.join(' '));

/* 条线映射交叉验证（3.5.7 具名条线各归其位，冷岗落 dept 通用线） */
[['财政局', 'fin'], ['公安局', 'pub'], ['民政局', 'mca'], ['交通运输局', 'transport'],
 ['教育局', 'edu'], ['发展改革局', 'dev'], ['县人民政府办公室', 'gov'],
 ['澄江镇人民政府', 'gov'], ['统计局', 'audit'], ['档案馆', 'dept']].forEach(function (c) {
  s.post.deptName = c[0];
  var got = I.lineOf(s);
  ok(got === c[1], c[0] + ' 应映射 ' + c[1] + '，实为 ' + got);
});

if (errs.length) {
  errs.forEach(function (e) { console.log('  ✗ ' + e); });
  console.log('❌ 换部门换口自检失败'); process.exit(1);
}
console.log('✅ 换部门换口自检通过（净化后只出本部门口的事）');
