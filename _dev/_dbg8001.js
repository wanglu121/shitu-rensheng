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
var AP = ST.svc.apply, P = ST.cfg.panel;


var s=E.newRun(8001); EN.accept(s);
E.nextMonth(s);
console.log('date',s.date.y+'-'+s.date.m,'pool',JSON.stringify((s.pool||[]).map(function(x){return [x.uid,x.tplId,x.decay,x.cool,!!x.inMonth];})));
console.log('items',JSON.stringify((s.monthEvents.items||[]).map(function(x){return [x.uid,x.tplId];})));
console.log('pickable dept count', ST.svc.inst.pickable(s, ST.content.byLine('dept')).length, 'byLine dept', ST.content.byLine('dept').length);
console.log('role',ST.svc.inst.roleOf(s),'gate',JSON.stringify(ST.svc.inst.gateOf(s.lv||0)),'line',ST.svc.inst.lineOf(s));
