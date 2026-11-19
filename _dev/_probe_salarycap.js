/* 薪资调控探针（用户 2026-11-25：50 多岁副厅月薪 5w+ 不合理）
 * 验证：① 年度调薪/晋升累加后基数封顶在 unitBase×2.5；
 *       ② 支出端物价因子随年份上涨、职级体面系数随 lv 上涨。
 * 跑：node _dev/_probe_salarycap.js
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'move',
  'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset', 'expense'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'family', 'asset', 'expense'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/names.js');
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, SAL = ST.svc.salary, X = ST.svc.expense;
var errs = [];
function ok(c, m) { if (!c) errs.push(m); }

/* ---- 一、基数封顶：构造 30 年优秀路线 ---- */
var s = E.newRun(20261125);
s.perf = { band: 'excellent', score: 95 };    // 年度绩效档词表：fail/pass/good/excellent
for (var y = 0; y < 30; y++) SAL.newYear(s);  // 30 年连涨
var cap = SAL.baseCap(s);
console.log('封顶后基数', s.pay.base, '/ cap', cap, '/ 入职基数', ST.cfg.salary.unitBase[s.pay.unitBand],
  '/ 绩效加成', s.pay.perfBonus);
ok(s.pay.base <= cap, '30 年优秀基数应封顶在 ' + cap + '，实为 ' + s.pay.base);
ok(s.pay.perfBonus === 0.30, '优秀档绩效加成应为 0.30（excellent→great 映射），实为 ' + s.pay.perfBonus);

/* 晋升累加也封顶 */
s.pay.base = cap - 100;
SAL.updateBaseOnPromo(s, 5);
ok(s.pay.base <= cap, '晋升累加后基数应 ≤ cap，实为 ' + s.pay.base);

/* 满配月薪量级：副厅 lv6，优秀 + 晋升加成同置 */
s.lv = 6;
s.pay.perfBonus = 0.30; s.pay.postBonus = 0.30;
var m = SAL.monthly(s);
console.log('副厅满配月薪（T' + (s.pay.region === 'T1' ? '1' : s.pay.region === 'T2' ? '2' : '3') + '）:', m, '元');
ok(m < 25000, '副厅满配月薪应 < 2.5 万（用户口径：5w+ 不合理），实为 ' + m);

/* ---- 二、支出通胀与职级体面 ---- */
var s2 = E.newRun(20261125);
var p0 = X.parts(s2).reduce(function (n, p) { return n + p.amount; }, 0);
s2.date.y = 21;                               // 入职第 21 年
var p20 = X.parts(s2).reduce(function (n, p) { return n + p.amount; }, 0);
console.log('首年月支出', p0, '→ 第 21 年', p20, '（物价因子', X.inflationOf(s2).toFixed(2) + '）');
ok(p20 > p0 * 1.3, '20 年后常规支出应上涨 30%+，实为 ' + Math.round((p20 / p0 - 1) * 100) + '%');

var s3 = E.newRun(20261125);
s3.date.y = 21;                                // 与 s2 同年份，只比职级体面系数
s3.lv = 6;                                     // 副厅
var lv6living = X.parts(s3).filter(function (p) { return p.key === 'living'; })[0].amount;
var lv0living = X.parts(s2).filter(function (p) { return p.key === 'living'; })[0].amount;
console.log('吃用（第 21 年）：lv0', lv0living, '→ lv6 副厅', lv6living);
ok(lv6living > lv0living, '副厅吃用应高于科员（职级体面）');

if (errs.length) { errs.forEach(function (e) { console.log('  ✗ ' + e); }); console.log('❌ 薪资调控探针失败'); process.exit(1); }
console.log('✅ 薪资调控探针通过');
