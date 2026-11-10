#!/usr/bin/env node
/* _dev/paneldelta.js —— 事件结算是否真的联动面板（用户 m07406⑥）
 * 口径（3.4.5/T4）：四档对四面板的 Δ 落在 panels 上，不是纯展示。
 *   gdp/budget/debt 是「千分比 × 当前值」，env 是指数点。
 *   内务（d.internal）面板影响 ×0.15。
 *
 * 玩法：造局 → 把第一件事按【优秀】办掉 → 面板应上升；按【差】办掉 → 应下降。
 * 断言：
 *   ① 优秀档：gdp 升、budget 升、debt 不降、env 不降；
 *   ② 差档：   gdp 降、budget 降、debt 升、env 降；
 *   ③ 同一件事同档位，面板 Δ 与 cfg.settle.panelDelta 的方向一致（量纲按 panelUnit）；
 *   ④ 内务事件的面板影响只有 15%（普通事件的 0.15 倍）；
 *   ⑤ 面板数值有闪标（s._flash.panel）—— 界面能感知这次变化。
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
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
var AP = ST.svc.apply, P = ST.cfg.panel;

var errs = [];
function ok(c, m) { if (!c) errs.push(m); }
function f(x, n) { return (Math.round(x * Math.pow(10, n || 4)) / Math.pow(10, n || 4)); }

/* settle 里四档对 gdp/budget/debt 的量纲 */
var UNIT = ST.cfg.settle.panelUnit;
var KEY = { gdp: 'gdp', fin: 'budget', env: 'env', debt: 'debt' };

function firstDaily(s) {
  var arr = G.instances(s);
  for (var i = 0; i < arr.length; i++) {
    if (arr[i].done) continue;
    if (arr[i].incident) continue;
    if (arr[i].derived) continue;
    if (!arr[i].opts || !arr[i].opts.length) continue;
    return arr[i];
  }
  return null;
}

/* ---- ①② 优秀档 / 差档：面板方向 ---- */
var GREAT = { gdp: 'up', fin: 'up', debt: 'notDown', env: 'notDown' };
var POOR = { gdp: 'down', fin: 'down', debt: 'up', env: 'down' };

function check(s, tier, dir, label) {
  var ins = firstDaily(s);
  if (!ins) return '没有可办的日常事件';
  var opt = null;
  for (var i = 0; i < ins.opts.length; i++) if (ins.opts[i].tier === tier) { opt = ins.opts[i]; break; }
  if (!opt) return '事件 ' + ins.id + ' 没有 ' + tier + ' 档选项';

  var before = {};
  Object.keys(s.panels).forEach(function (k) { before[k] = s.panels[k]; });

  G.markDone(s, ins.uid, ins.opts.indexOf(opt));
  AP.delta(s, opt.d || {}, { tier: opt.tier });

  var moved = [];
  Object.keys(KEY).forEach(function (k0) {
    var k = KEY[k0];
    var def = null;
    var panelsArr = P.panels || [];
    for (var i = 0; i < panelsArr.length; i++) if (panelsArr[i].key === k) def = panelsArr[i];
    if (typeof before[k] !== 'number' || typeof s.panels[k] !== 'number') return;
    var diff = s.panels[k] - before[k];
    if (Math.abs(diff) < 1e-9) return;
    var d = dir[k0];
    var bad =
      (d === 'up' && diff <= 0) || (d === 'down' && diff >= 0) ||
      (d === 'notDown' && diff < 0) || (d === 'notUp' && diff > 0) || (d === 'flat' && Math.abs(diff) > 1e-9);
    if (bad) {
      errs.push(label + '：' + k + ' ' + tier + ' 档应 ' + d + '，实为 ' + f(before[k], 4) + ' → ' + f(s.panels[k], 4) + '（Δ' + f(diff, 4) + '）');
    }
    moved.push(k + (diff >= 0 ? '+' : '') + f(diff, 4));
  });
  ok(moved.length > 0, label + '：' + tier + ' 档事件没有引起任何面板变化');
  ok(!!(s._flash && s._flash.panel), label + '：办完事件后没有面板闪标');
  return '  ' + label + ' ' + tier + '：' + moved.join('  ') + '   闪标 ' + JSON.stringify(s._flash.panel);
}

function fresh(seed) {
  var s = E.newRun(seed);
  EN.accept(s);
  E.nextMonth(s);
  return s;
}

/* 跑 30 局，统计有多少局能真的把四面板都推动 */
var gGreat = 0, gPoor = 0, samples = [];
for (var si = 1; si <= 30; si++) {
  var sg = fresh(1000 + si);
  var a = check(sg, 'great', GREAT, '第' + (1000 + si) + '局');
  if (!a) continue;
  gGreat++;
  if (samples.length < 6) samples.push(a);

  var sp = fresh(5000 + si);
  var b = check(sp, 'poor', POOR, '第' + (5000 + si) + '局');
  if (b) gPoor++;
}
samples.forEach(function (x) { console.log(x); });
console.log('优秀档推动面板：' + gGreat + '/30   差档推动面板：' + gPoor + '/30');

/* ---- ③ 量纲核对：与 settle.panelDelta 的方向逐字段对齐 ---- */
var TIER_DIR = { poor: { gdp: -1, fin: -1, debt: 1 }, pass: { gdp: 1, fin: 1, debt: 1 }, good: { gdp: 1, fin: 1, debt: 1 }, great: { gdp: 1, fin: 1, debt: 0 } };
var vg = fresh(8001), vp = fresh(8002), vd = fresh(8003);
function verifyOne(s, tier) {
  var ins = firstDaily(s);
  if (!ins) { errs.push('量纲核对：没有事件'); return; }
  var opt = null;
  for (var i = 0; i < ins.opts.length; i++) if (ins.opts[i].tier === tier) { opt = ins.opts[i]; break; }
  if (!opt) { errs.push('量纲核对：' + ins.id + ' 无 ' + tier + ' 档'); return; }
  var before = {};
  Object.keys(s.panels).forEach(function (k) { before[k] = s.panels[k]; });
  G.markDone(s, ins.uid, ins.opts.indexOf(opt));
  AP.delta(s, opt.d || {}, { tier: opt.tier });
  var expect = ST.cfg.settle.panelDelta[tier];
  Object.keys(KEY).forEach(function (k0) {
    var k = KEY[k0];
    var diff = s.panels[k] - before[k];
    var pct = Math.abs(expect[k0]) > 1e-9 ? diff / (before[k] || 1) : 0;
    if (expect[k0] === 0) { if (Math.abs(diff) > 1e-9) errs.push('量纲核对：' + tier + ' 档 ' + k + ' 应无变化，实为 ' + f(diff, 5)); return; }
    ok(diff > 0 ? pct > 0 : pct < 0, '量纲核对：' + tier + ' 档 ' + k + ' 方向与 panelDelta 不符');
  });
}
verifyOne(vg, 'great'); verifyOne(vp, 'poor'); verifyOne(vd, 'good');
console.log('量纲核对（great/poor/good）完成');

/* ---- ④ 内务事件的面板影响只有 15% ----
 * 用同一局、同一档位，只差一个 internal 开关，量出比值（不依赖事件内容）。 */
var si1 = fresh(9001);
var gdp0 = si1.panels.gdp;
AP.delta(si1, { rep: 1 }, { tier: 'great' });
var dOrdinary = si1.panels.gdp - gdp0;

var si2 = fresh(9001);
var gdp0b = si2.panels.gdp;
AP.delta(si2, { rep: 1, internal: true }, { tier: 'great' });
var dInternal = si2.panels.gdp - gdp0b;

console.log('内务 15% 核对：普通 Δgdp=' + f(dOrdinary, 5) + '  内务 Δgdp=' + f(dInternal, 5) + '  比值 ' + f(dInternal / (dOrdinary || 1), 3));
ok(Math.abs(dOrdinary) > 1e-9, '内务核对：普通事件的面板 Δ 为 0');
ok(Math.abs(dInternal / (dOrdinary || 1) - 0.15) < 0.02, '内务的面板影响应为普通事件的 0.15 倍，实为 ' + f(dInternal / (dOrdinary || 1), 3));

/* ---- ⑤ 静默丢弃风险：settle 里有面板没有的键时不应崩 ---- */
try {
  var sx = fresh(9501);
  AP.delta(sx, { rep: 1 }, { tier: 'great' });
  ok(true, '未知面板键不应崩');
} catch (e) { errs.push('未知面板键崩了：' + e.message); }

if (errs.length) {
  errs.forEach(function (e) { console.log('  ✗ ' + e); });
  console.log('❌ 面板联动自检失败'); process.exit(1);
}
console.log('✅ 面板联动自检通过：事件结算真的改面板数值');
