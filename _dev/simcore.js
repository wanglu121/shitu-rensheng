#!/usr/bin/env node
/* _dev/simcore.js —— 无头整局仿真：忠实复现「玩家选择 → 联动」全链
 * 覆盖：事件选择(markDone→apply.delta)、审查弹窗(resolveReview)、
 *      择岗落地(resolvePending→offers.apply)、降级排队(demote→apply)、
 *      年终晋升/绩效(yearEnd)。全程断言跨模块一致性。
 * 用法: node _dev/simcore.js [局数] [起始seed]
 */
'use strict';
var path = require('path');
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine;
var G = ST.svc.gen, PUN = ST.svc.punish, OF = ST.svc.offers, AP = ST.svc.apply;

var errs = [];
var RUNS = parseInt(process.argv[2] || '60', 10);
var BASE = parseInt(process.argv[3] || '20261111', 10);

var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
var ATTS = ['full', 'partial', 'shift', 'refuse'];

function postKey(s) {
  var p = s.post || {};
  return [s.lv, p.band, p.kind, p.title, p.deptName, p.sys].join('|');
}

function attrsInBounds(s, tag) {
  var M = ST.model;
  (M.ATTRS || []).forEach(function (a) {
    var v = s.attrs[a.key];
    if (typeof v !== 'number' || !isFinite(v)) errs.push(tag + ' ' + a.key + ' 非数字/无限');
    else if (v < a.min) errs.push(tag + ' ' + a.key + '=' + v + ' 低于下限 ' + a.min);
    else if (v > a.max) errs.push(tag + ' ' + a.key + '=' + v + ' 超上限 ' + a.max);
  });
}

function autoPlay(s, mode) {
  var rng = ST.svc.rng.stream(s, 'auto');
  var items = (s.monthEvents && s.monthEvents.items) || [];
  /* 忠实复现 EV.autoPlay：先清突发事件（不占名额），再按 slotsLeft 限额办日常事务 */
  items.forEach(function (ev) {
    if (!ev.incident || ev.done) return;
    var ins = G.byUid(s, ev.uid);
    if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = mode === 'lazy' ? opts[opts.length - 1] : opts[0];
    var idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (!rec) return;
    AP.delta(s, rec.d, null, rec.tier);
    if (ST.svc.perf && ST.svc.perf.addTier) ST.svc.perf.addTier(s, rec.tier);
  });
  var n = 0, slots = (G.slotsLeft ? G.slotsLeft(s) : 3);
  items.forEach(function (ev) {
    if (ev.incident || ev.done || n >= slots) return;
    var ins = G.byUid(s, ev.uid);
    if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = mode === 'lazy' ? opts[opts.length - 1]
      : mode === 'mix' ? opts[Math.floor(rng.next() * opts.length)]
      : opts[0];
    var idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (!rec) return;
    AP.delta(s, rec.d, null, rec.tier);
    if (ST.svc.perf && ST.svc.perf.addTier) ST.svc.perf.addTier(s, rec.tier);
    n++;
  });
}

function playOne(seed) {
  var tag = 'seed=' + seed;
  var s = E.newRun(seed, {});
  var guard = 0, prevM = s.date.y * 12 + s.date.m;
  var prevKey = postKey(s);
  var postChanges = 0, docsAtStart = (s.docs || []).length;
  var everPendingReview = false, everOffer = false, maxLv = s.lv, dismissGameOver = false;

  while (!s.over && guard++ < 1300) {
    try { E.nextMonth(s); }
    catch (e) { errs.push(tag + ' nextMonth 异常: ' + (e && e.stack || e)); break; }

    var curM = s.date.y * 12 + s.date.m;
    if (curM - prevM !== 1) errs.push(tag + ' 月推进不单调 ' + prevM + '→' + curM);
    prevM = curM;
    if (s.date.y < 1 || s.date.m < 1 || s.date.m > 12) errs.push(tag + ' 非法日期 ' + s.date.y + '-' + s.date.m);

    /* 审查弹窗：覆盖四种态度以触发各种结果（含撤职/开除→本局结束） */
    if (s.pendingReview) {
      everPendingReview = true;
      var att = ATTS[guard % 4];
      try { PUN.resolveReview(s, att); }
      catch (e) { errs.push(tag + ' resolveReview 异常: ' + (e && e.stack || e)); }
    }

    /* 择岗落地（含降级择岗 1 选 1）：选 pv 最高 */
    if (s.pendingOffer) {
      everOffer = true;
      try { E.resolvePending(s, 'best'); }
      catch (e) { errs.push(tag + ' resolvePending 异常: ' + (e && e.stack || e)); }
    }
    /* 降级排队兜底（无择岗服务或占道时已排队） */
    if (s._pendingDemote && !s.pendingOffer) {
      try {
        if (OF.makePending(s, 'demote')) E.resolvePending(s, 'best');
      } catch (e) { errs.push(tag + ' demote 异常: ' + (e && e.stack || e)); }
    }

    /* 事件选择：忠实复现 EV.autoPlay（good=总选最优档） */
    try { autoPlay(s, 'good'); }
    catch (e) { errs.push(tag + ' autoPlay 异常: ' + (e && e.stack || e)); }

    attrsInBounds(s, tag);

    /* 处分记录一致性 */
    (s.punish || []).forEach(function (p) {
      if (p.periodYears != null && p.endY !== p.y + p.periodYears)
        errs.push(tag + ' 处分 endY 不一致 ' + JSON.stringify(p));
    });
    /* 薪酬锚点随岗走（base>0 且为数字） */
    if (s.pay && typeof s.pay.base === 'number' && s.pay.base <= 0)
      errs.push(tag + ' 月薪 base<=0 @lv' + s.lv + ' band' + ((s.post || {}).band));
    /* 年限非负 */
    if ((s.lvYears || 0) < 0 || (s.postYears || 0) < 0) errs.push(tag + ' 年限为负');

    var k = postKey(s);
    if (k !== prevKey) { postChanges++; prevKey = k; }
    if (s.lv > maxLv) maxLv = s.lv;
    if ((s.over && (s.over.reason === 'dismiss' || s.over.reason === 'expel'))) dismissGameOver = true;
  }

  if (!s.over) errs.push(tag + ' 跑满 ' + guard + ' 月仍未结束');

  /* 职务变化数应 ≈ 任命/免职红头数（职务一变必出红头） */
  var red = (s.docs || []).filter(function (d) {
    return d.kind === '任免' || d.kind === '免职' || d.kind === '降级' || d.kind === '轮岗' || d.kind === '重用' || d.kind === '平调' || d.kind === '处分';
  }).length;
  /* 存档/读档往返（JSON 是 save.js 序列化基础） */
  try {
    var json = JSON.stringify(s);
    var s2 = JSON.parse(json);
    if (s2.lv !== s.lv || s2.date.y !== s.date.y || s2.date.m !== s.date.m)
      errs.push(tag + ' 存档往返标量不一致');
    if (((s2.punish || []).length) !== ((s.punish || []).length))
      errs.push(tag + ' 存档往返处分数不一致');
  } catch (e) {
    errs.push(tag + ' 存档往返异常: ' + (e && e.message || e));
  }

  return {
    seed: seed, age: s.age, lv: s.lv, maxLv: maxLv, months: guard,
    over: s.over && s.over.reason, ending: s.over && s.over.ending && s.over.ending.name,
    postChanges: postChanges, redHeaders: red, docs: (s.docs || []).length,
    punish: (s.punish || []).length, reviewLog: (s.reviewLog || []).length,
    everPendingReview: everPendingReview, everOffer: everOffer, dismissGameOver: dismissGameOver
  };
}

var stats = { over: {}, endings: {}, maxLvDist: {}, reviewFired: 0, offerFired: 0, dismiss: 0, postChangesTotal: 0, redTotal: 0 };
console.log('整局仿真 · ' + RUNS + ' 局  (起点 seed=' + BASE + ')');
console.log('='.repeat(64));
var t0 = Date.now();
for (var i = 0; i < RUNS; i++) {
  var sd = (BASE + i * 2654435761) >>> 0;
  var r;
  try { r = playOne(sd); }
  catch (e) { errs.push('seed=' + sd + ' 顶层异常: ' + (e && e.stack || e)); continue; }
  var ok = (r.over || '?');
  stats.over[ok] = (stats.over[ok] || 0) + 1;
  stats.endings[r.ending || '未结束'] = (stats.endings[r.ending || '未结束'] || 0) + 1;
  stats.maxLvDist[r.maxLv] = (stats.maxLvDist[r.maxLv] || 0) + 1;
  if (r.everPendingReview) stats.reviewFired++;
  if (r.everOffer) stats.offerFired++;
  if (r.dismissGameOver) stats.dismiss++;
  stats.postChangesTotal += r.postChanges;
  stats.redTotal += r.redHeaders;
}
var dt = ((Date.now() - t0) / 1000).toFixed(1);
console.log('  结束原因   ' + JSON.stringify(stats.over));
console.log('  结局分布   ' + JSON.stringify(stats.endings));
console.log('  峰值职级   ' + JSON.stringify(stats.maxLvDist));
console.log('  触发审查局数   ' + stats.reviewFired + '/' + RUNS);
console.log('  触发择岗局数   ' + stats.offerFired + '/' + RUNS);
console.log('  撤职/开除终局   ' + stats.dismiss + ' 局');
console.log('  职务变动总次数  ' + stats.postChangesTotal + ' 次 / 红头文档 ' + stats.redTotal + ' 份');
console.log('  耗时 ' + dt + 's');
console.log('='.repeat(64));
if (errs.length) {
  console.log('  ❌ ' + errs.length + ' 个一致性问题：');
  errs.slice(0, 30).forEach(function (e) { console.log('     ' + e); });
  process.exit(1);
} else {
  console.log('  ✅ 跨模块一致性无异常');
}
