#!/usr/bin/env node
/* probe_startgame.js —— 开局自动游戏探针
 * 按浏览器真实 script 顺序加载（复刻浏览器 RNG 流），
 * 对多局种子跑自动游戏，日志化统计与异常检测。
 * 用法: node _dev/probe_startgame.js [局数] [起始seed]
 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen, PUN = ST.svc.punish, OF = ST.svc.offers, AP = ST.svc.apply;

var RUNS = parseInt(process.argv[2] || '30', 10);
var BASE = parseInt(process.argv[3] || '20261111', 10);

var TIER = { poor: 0, pass: 1, good: 2, great: 3 };

var anomalies = [];
var stats = {
  games: 0, overBy: {}, endings: {}, maxLvSum: 0, monthsSum: 0,
  dismissOrExpel: 0, docsTotal: 0, postChangesSum: 0, crashes: 0,
  tierDMismatch: 0, everOffer: 0, everPendingReview: 0,
  everEvidence: 0, everEvidenceWithFacts: 0, everPunish: 0,
  lastReviewAtStart: null
};

function postKey(s) {
  var p = s.post || {};
  return [s.lv, p.band, p.kind, p.title, p.deptName, p.sys].join('|');
}

function attrsInBounds(s, tag) {
  var M = ST.model;
  (M.ATTRS || []).forEach(function (a) {
    var v = s.attrs[a.key];
    if (typeof v !== 'number' || !isFinite(v)) { anomalies.push(tag + ' ' + a.key + ' 非数字/无限'); return; }
    if (v < a.min) anomalies.push(tag + ' ' + a.key + '=' + v + ' 低于下限 ' + a.min);
    else if (v > a.max) anomalies.push(tag + ' ' + a.key + '=' + v + ' 超上限 ' + a.max);
  });
}

function autoPlay(s, mode) {
  var rng = ST.svc.rng.stream(s, 'auto');
  var items = (s.monthEvents && s.monthEvents.items) || [];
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
  var baseM0 = s.date.y * 12 + s.date.m;
  var guard = 0, prevM = baseM0;
  var prevKey = postKey(s);
  var postChanges = 0, docsAtStart = (s.docs || []).length;
  var everPendingReview = false, everOffer = false, maxLv = s.lv;
  var everEvidence = false, everPunish = false, everEvidenceWithFacts = false;
  var lastRevAtStart = null;
  var result;
  var curM = baseM0;

  while (!s.over && guard++ < 2400) {
    // 跟踪证据链：审查触发时是否有事实
    if (s.pendingReview) {
      everPendingReview = true;
      if ((s.disciplineEvidence || []).some(function (e) { return e.status === 'pending' && e.proven; })) {
        everEvidenceWithFacts = true;
      }
    }
    if ((s.disciplineEvidence || []).length > 0) everEvidence = true;
    if ((s.punish || []).length > 0) everPunish = true;
    if (!lastRevAtStart && s.pendingReview) lastRevAtStart = s.date.y + '-' + s.date.m;

    try {
      E.nextMonth(s);
    } catch (e) {
      anomalies.push(tag + ' nextMonth 异常: ' + (e && e.stack || e));
      stats.crashes++;
      break;
    }

    var curM = s.date.y * 12 + s.date.m;
    if (curM - prevM !== 1) anomalies.push(tag + ' 月推进不单调 ' + prevM + '→' + curM);
    prevM = curM;
    if (s.date.y < 1 || s.date.m < 1 || s.date.m > 12) anomalies.push(tag + ' 非法日期 ' + s.date.y + '-' + s.date.m);

    if (s.pendingReview) {
      everPendingReview = true;
      try {
        PUN.resolveReview(s, ['full', 'partial', 'shift', 'refuse'][guard % 4]);
      } catch (e) {
        anomalies.push(tag + ' resolveReview 异常: ' + (e && e.stack || e));
      }
    }

    if (s.pendingOffer) {
      everOffer = true;
      try {
        E.resolvePending(s, 'best');
      } catch (e) {
        anomalies.push(tag + ' resolvePending 异常: ' + (e && e.stack || e));
      }
    }
    if (s._pendingDemote && !s.pendingOffer) {
      try {
        if (OF.makePending(s, 'demote')) E.resolvePending(s, 'best');
      } catch (e) {
        anomalies.push(tag + ' demote 异常: ' + (e && e.stack || e));
      }
    }

    try { autoPlay(s, 'good'); }
    catch (e) { anomalies.push(tag + ' autoPlay 异常: ' + (e && e.stack || e)); }

    attrsInBounds(s, tag);

    (s.punish || []).forEach(function (p) {
      if (p.periodYears != null && p.endY !== p.y + p.periodYears)
        anomalies.push(tag + ' 处分 endY 不一致 ' + JSON.stringify(p));
    });
    if (s.pay && typeof s.pay.base === 'number' && s.pay.base <= 0)
      anomalies.push(tag + ' 月薪 base<=0 @lv' + s.lv + ' band' + ((s.post || {}).band));
    if ((s.lvYears || 0) < 0 || (s.postYears || 0) < 0) anomalies.push(tag + ' 年限为负');

    var k = postKey(s);
    if (k !== prevKey) { postChanges++; prevKey = k; }
    if (s.lv > maxLv) maxLv = s.lv;

    var red = (s.docs || []).filter(function (d) {
      return d.kind === '任免' || d.kind === '免职' || d.kind === '降级' ||
             d.kind === '轮岗' || d.kind === '重用' || d.kind === '平调' || d.kind === '处分';
    }).length;
    if (red !== postChanges + 1 && s.over)
      anomalies.push(tag + ' 红头数与职务变化不匹配 docs=' + red + ' changes=' + postChanges);
  }

  if (!s.over) anomalies.push(tag + ' 跑满 ' + guard + ' 月仍未结束');

  stats.games++;
  stats.monthsSum += curM - baseM0 + 1;
  stats.maxLvSum += maxLv;
  stats.docsTotal += (s.docs || []).length - docsAtStart;
  stats.postChangesSum += postChanges;
  if (everOffer) stats.everOffer++;
  if (everPendingReview) stats.everPendingReview++;
  if (everEvidence) stats.everEvidence++;
  if (everEvidenceWithFacts) stats.everEvidenceWithFacts++;
  if (everPunish) stats.everPunish++;
  if (lastRevAtStart) stats.lastReviewAtStart = lastRevAtStart;

  var reason = s.over && s.over.reason;
  if (reason) stats.overBy[reason] = (stats.overBy[reason] || 0) + 1;

  var ending = s.over && s.over.ending;
  var endingKey = (ending && ending.key) || null;
  if (endingKey) stats.endings[endingKey] = (stats.endings[endingKey] || 0) + 1;

  if (reason === 'dismiss' || reason === 'expel') {
    stats.dismissOrExpel++;
    /* 验证 P0-1 假设：dismiss/expel 走 tierD，而 tierD 由 E.endingFor 算出 */
    var direct = E.endingFor(s);
    if (direct !== ending) stats.tierDMismatch++;
  }

  result = {
    seed: seed, months: curM - baseM0 + 1, reason: reason,
    endingKey: endingKey, maxLv: maxLv,
    docs: (s.docs || []).length - docsAtStart,
    postChanges: postChanges,
    offer: everOffer, review: everPendingReview,
    evidence: everEvidence, evidenceWithFacts: everEvidenceWithFacts,
    punish: everPunish, lastReviewAtStart: lastRevAtStart
  };

  return result;
}

var results = [];
var baseM0 = 0;
for (var i = 0; i < RUNS; i++) {
  var seed = BASE + i;
  var r = playOne(seed);
  results.push(r);
  console.log([
    'seed=' + seed, '月数=' + r.months, '结束=' + r.reason, '结局=' + (r.endingKey || '-'),
    '最高品级=' + r.maxLv, '红头=' + r.docs, '职务变动=' + r.postChanges,
    r.offer ? '有择岗' : '', r.review ? '有审查' : '',
    r.evidence ? '有证据' : '', r.evidenceWithFacts ? '有事实证据' : '',
    r.punish ? '有处分' : '', r.lastReviewAtStart ? ('首审=' + r.lastReviewAtStart) : ''
  ].join(' | '));
}

console.log('');
console.log('===== 统计 =====');
console.log('总局数:', stats.games);
console.log('平均月数:', Math.round(stats.monthsSum / stats.games));
console.log('平均最高品级:', (stats.maxLvSum / stats.games).toFixed(2));
console.log('平均每局红头:', (stats.docsTotal / stats.games).toFixed(1));
console.log('平均每局职务变动:', (stats.postChangesSum / stats.games).toFixed(1));
console.log('有择岗经历:', stats.everOffer, '占比 ' + Math.round(stats.everOffer / stats.games * 100) + '%');
console.log('有审查经历:', stats.everPendingReview, '占比 ' + Math.round(stats.everPendingReview / stats.games * 100) + '%');
console.log('');
console.log('--- 结束原因分布 ---');
Object.keys(stats.overBy).sort().forEach(function (k) { console.log('  ' + k + ': ' + stats.overBy[k]); });
console.log('--- 结局分布 ---');
Object.keys(stats.endings).sort().forEach(function (k) { console.log('  ' + k + ': ' + stats.endings[k]); });
console.log('');
console.log('dismiss/expel 局数:', stats.dismissOrExpel);
console.log('其中 E.endingFor 直算结果与 over.ending 不一致(暗示双真源) 局数:', stats.tierDMismatch);
console.log('');
console.log('--- 异常 ' + anomalies.length + ' 条 ---');
anomalies.slice(0, 50).forEach(function (a) { console.log('  ! ' + a); });
if (anomalies.length > 50) console.log('  ... 共 ' + anomalies.length + ' 条');
