#!/usr/bin/env node
/* _dev/decisiontest.js —— 决定类型 → 绩效分与政绩（2026-12-08 用户裁定，cfg.settle.decisions）
 *  A. 未声明 decide 的选项按档位对应默认决定类型
 *  B. 绩效分：办成 10 / 取舍 8 / 程序 6 / 不当 2；重点事项上的程序性决定记 4
 *  C. 政绩：只给推进了事项的决定，违规推进（advance）高于合规办成，取舍低于办成
 *  D. 项目链节点不受本表影响（政绩仍按链上阶段表）
 */
'use strict';
var path = require('path');
global.window = global;
require(path.join(__dirname, '_loadall.js'))();

var ST = global.ST;
var E = ST.rt.engine;
var I = ST.svc.inst;
var fail = 0;
function ck(cond, msg) { if (cond) console.log('  ✅ ' + msg); else { console.log('  ❌ ' + msg); fail++; } }
function close(a, b) { return Math.abs(a - b) < 1e-9; }

var s = E.newRun(20261208, {});
s.post.band = 'county';
s.post.deptName = '随云县自然资源和规划局';
s.post.kind = 'deputy';
s.lv = 4;
s.post.title = '副局长';
function tplOf(id) { return ST.content.templates.filter(function (t) { return t.id === id; })[0]; }
function optsOf(id) { return I.build(tplOf(id), s, 'd' + id).opts; }
/* 只重算绩效与政绩，不动其它属性 */
function settle(o) {
  s.acc = { sum: 0, count: 0, byTier: { poor: 0, pass: 0, good: 0, great: 0 } };
  s.polLedger = [];
  ST.svc.apply.delta(s, o.d, { tier: o.tier });
  return { perf: +s.acc.sum.toFixed(2), pol: s.polLedger.length ? s.polLedger[s.polLedger.length - 1].amount : 0 };
}

console.log('=== A 默认决定类型按档位对应 ===');
['great', 'good', 'pass', 'poor'].forEach(function (t, i) {
  var want = ['accomplish', 'tradeoff', 'procedural', 'improper'][i];
  ck(I.decisionKey(t, null) === want, t + ' → ' + want);
});
ck(I.decisionKey('pass', { decide: 'accomplish' }) === 'accomplish', '显式声明优先于档位');

console.log('=== B 绩效分 ===');
/* 一般事务（natres.C4.a：重要度 1、规模 0.5）与重点事项（natres.D4.a：重要度 2、规模 1.5） */
var general = optsOf('natres.C4.a'), key = optsOf('natres.D4.a');
function byTier(list, t) { return list.filter(function (o) { return o.tier === t; })[0]; }
ck(close(settle(byTier(general, 'great')).perf, 10 * 0.95), '办成：绩效 10 分（× 规模权重 0.95）');
ck(close(settle(byTier(general, 'good')).perf, 8 * 0.95), '取舍：绩效 8 分');
ck(close(settle(byTier(general, 'pass')).perf, 6 * 0.95), '一般事务上的程序性决定：绩效 6 分');
ck(close(settle(byTier(general, 'poor')).perf, 2 * 0.95), '不当：绩效 2 分');
ck(close(settle(byTier(key, 'pass')).perf, 4 * 1.05), '重点事项上的程序性决定：绩效 4 分（不担当）');

console.log('=== C 政绩 ===');
var DC = ST.cfg.settle.decisions;
var rAcc = settle(byTier(key, 'great')), rTrade = settle(byTier(key, 'good')), rProc = settle(byTier(key, 'pass')), rImp = settle(byTier(general, 'poor'));
var adv = byTier(key, 'poor');
var advTpl = tplOf('natres.D4.a').opts.filter(function (o) { return o.tier === 'poor'; })[0];
ck(advTpl.advance === true && advTpl.decide === 'improper', '「量身设置条件」标为违规推进');
var rAdv = settle(adv);
var wantAcc = Math.round(DC.accomplish.polCoef * 1.5 * 1.5 * (1 + DC.priBonus * 2) * 100) / 100;
ck(close(rAcc.pol, wantAcc), '办成的政绩 = 系数 × 规模² ×（1 + 重要度加成）= ' + wantAcc);
ck(rTrade.pol > 0 && rTrade.pol < rAcc.pol, '取舍的政绩低于办成（' + rTrade.pol + '）');
ck(rProc.pol === 0, '程序性决定不产生政绩');
ck(rImp.pol === 0, '未推进事项的不当决定不产生政绩');
ck(rAdv.pol > rAcc.pol, '违规推进的短期政绩高于合规办成（' + rAdv.pol + ' > ' + rAcc.pol + '）');
ck(rAdv.perf < rProc.perf && rAdv.perf < rAcc.perf, '违规推进的绩效分低于程序性决定与办成');
ck(adv.d.risk >= 12, '违规推进的廉政风险照常结算（+' + adv.d.risk + '）');

console.log('=== D 项目链节点不受影响 ===');
var chainTpl = ST.content.templates.filter(function (t) { return t.chainDelta; })[0];
if (!chainTpl) console.log('  （库内没有带 chainDelta 的模板，跳过）');
else {
  var o = I.optDelta(s, 'great', 1, {}, chainTpl, null, { decide: 'improper', advance: true });
  ck(o.perfScore === undefined && !(o.pol > 0 && o.pol < 1), '链节点不走决定类型表（政绩按阶段表 ' + o.pol + '）');
}

console.log('========================================');
if (fail === 0) console.log('全部通过 ✅'); else { console.log('失败 ' + fail + ' 项 ❌'); process.exit(1); }
