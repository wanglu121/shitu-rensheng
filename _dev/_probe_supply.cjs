#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/_probe_supply.cjs —— 供给策略模块探针（重构第二步验收，只读不改产品代码）
 * ----------------------------------------------------------------------------
 * 用法：
 *   node _dev/_probe_supply.cjs            # 默认 60 局 × 24 月
 *   node _dev/_probe_supply.cjs 120 36     # 局数 / 月数
 *
 * 第二步把供给策略抽成 L2-services/supply.js（只做「选谁」，不碰文本）。
 * 本探针从玩家视角验证策略模块确实在回路里，且核心硬约束不被迁移破坏：
 *   0. 结构：G.monthly 抽卡确实走 supply.pickFromPool / supply.fillShortfall
 *   1. 开局首月满 8 件（非突发，硬断言）
 *   2. wasLast 隔月硬底线：日常卡不得连续两月出现同一模板（硬断言）
 *   3. 来源配额 4:1:1:2：日常卡按来源计数不超 srcCap(k, 8)（硬断言）
 *   4. 同族并排率 / 同模板并排率（报告值，与 _probe_famdups 同口径，验收不劣化）
 *   5. 月清单件数分布（报告值；<8 件月单列）
 * 加载严格按 index.html 的 <script> 顺序（_loadbrowser.js），与真机同 RNG 流。
 * 种子公式 sd*7919+13，与 _probe_famdups 一致，便于跨探针对照。
 * ========================================================================== */

var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, I = ST.svc.inst,
    P = ST.svc.pool, SUP = ST.svc.supply;

var NSEEDS = parseInt(process.argv[2], 10) || 60;
var NMONTHS = parseInt(process.argv[3], 10) || 24;

var ALL = (ST.content && (ST.content.all ? ST.content.all() : ST.content.templates)) || [];
var BYID = {}; ALL.forEach(function (t) { BYID[t.id] = t; });
function famOf(t) {
  if (!t) return null;
  if (t.factFill && ST.content.scenarioFill) return 'fam|' + ST.content.scenarioFill.core(t);
  return (P && P.sceneKey && P.sceneKey(t)) || t.id;
}
function isDaily(x) {
  return x && !x.incident && !x.derived && !x.follow && !x.link && !x.chain && x.tplId !== 'chain';
}

/* ---- 0. 结构检查：策略模块在回路里 ---- */
(function () {
  var hitDraw = false, hitFill = false;
  var d0 = SUP.pickFromPool, f0 = SUP.fillShortfall;
  SUP.pickFromPool = function () { hitDraw = true; return d0.apply(this, arguments); };
  SUP.fillShortfall = function () { hitFill = true; return f0.apply(this, arguments); };
  var s = E.newRun(7919 + 13); EN.accept(s);
  SUP.pickFromPool = d0; SUP.fillShortfall = f0;
  if (!hitDraw || !hitFill) {
    console.error('FAIL 供给策略模块未接入月度主流程：pickFromPool=' + hitDraw +
      ' fillShortfall=' + hitFill);
    process.exit(1);
  }
  console.log('结构检查：G.monthly 走 supply.pickFromPool / supply.fillShortfall ✓');
})();

var monthsTotal = 0, firstShort = 0, belowMonths = 0;
var famDupMonths = 0, tplDupMonths = 0;
var wasLastViolations = [], quotaViolations = [];
var dist = {};
var t0 = Date.now();

for (var sd = 1; sd <= NSEEDS; sd++) {
  var s = E.newRun(sd * 7919 + 13);
  EN.accept(s);
  var lastDailyTpl = {};   /* tplId → 上次出现的绝对月序 */
  for (var mi = 0; mi < NMONTHS; mi++) {
    monthsTotal++;
    var abs = P.monthIndex(s);
    var items = ((s.monthEvents || {}).items || []).filter(function (x) { return x && !x.incident; });
    dist[items.length] = (dist[items.length] || 0) + 1;
    if (mi === 0 && items.length < G.SLOTS) firstShort++;
    if (items.length < G.SLOTS) belowMonths++;

    /* 1/2/3：逐月核对日常卡 */
    var byFam = {}, byTpl = {}, bySrc = {};
    items.forEach(function (x) {
      var t = BYID[x.tplId];
      if (isDaily(x) && t) {
        /* wasLast：同一模板不许连出两个月（上月刚露面 = 间隔恰为 1 个绝对月）。
         * 同月两张同模板属「并排」观感问题，计入下方并排率，不在此判。 */
        if (lastDailyTpl[x.tplId] != null && abs - lastDailyTpl[x.tplId] === 1 &&
            wasLastViolations.length < 10) {
          wasLastViolations.push('seed' + (sd * 7919 + 13) + ' 第' + (mi + 1) + '月 [' +
            I.lineOf(s) + '] ' + x.tplId + ' ' + t.title);
        }
        lastDailyTpl[x.tplId] = abs;
        var k = P.sourceOf(s, t);
        bySrc[k] = (bySrc[k] || 0) + 1;
      }
      if (x.tplId === 'chain' || !t) return;
      var f = famOf(t);
      (byFam[f] = byFam[f] || []).push(x);
      (byTpl[x.tplId] = byTpl[x.tplId] || []).push(x);
    });
    Object.keys(byFam).forEach(function (f) { if (byFam[f].length > 1) famDupMonths++; });
    Object.keys(byTpl).forEach(function (f) { if (byTpl[f].length > 1) tplDupMonths++; });
    Object.keys(bySrc).forEach(function (k) {
      var cap = P.srcCap(k, G.SLOTS);
      if (bySrc[k] > cap && quotaViolations.length < 10) {
        quotaViolations.push('seed' + (sd * 7919 + 13) + ' 第' + (mi + 1) + '月 [' +
          I.lineOf(s) + '] ' + k + ' ' + bySrc[k] + '/' + cap);
      }
    });

    if (mi < NMONTHS - 1) E.nextMonth(s);
  }
}

var secs = (Date.now() - t0) / 1000;
console.log('\n===== 供给策略探针（' + NSEEDS + ' 局 × ' + NMONTHS +
  ' 月，种子 sd*7919+13，耗时 ' + secs.toFixed(1) + 's）=====');
console.log('首月满 ' + G.SLOTS + ' 件：' + (NSEEDS - firstShort) + '/' + NSEEDS +
  (firstShort ? '  ← FAIL' : '  ✓'));
console.log('月清单件数分布：' + Object.keys(dist).sort(function (a, b) { return a - b; })
  .map(function (k) { return k + '件:' + dist[k]; }).join('  '));
console.log('<' + G.SLOTS + ' 件月：' + belowMonths + '/' + monthsTotal);
console.log('同族并排月：' + famDupMonths + '/' + monthsTotal + '（' +
  (100 * famDupMonths / monthsTotal).toFixed(1) + '%）');
console.log('同模板并排月：' + tplDupMonths + '/' + monthsTotal + '（' +
  (100 * tplDupMonths / monthsTotal).toFixed(1) + '%）');

var fail = false;
if (wasLastViolations.length) {
  fail = true;
  console.log('\nFAIL wasLast 隔月硬底线被破 ' + wasLastViolations.length + ' 例：');
  wasLastViolations.forEach(function (l) { console.log('  ' + l); });
}
if (quotaViolations.length) {
  fail = true;
  console.log('\nFAIL 来源配额 4:1:1:2 被破 ' + quotaViolations.length + ' 例：');
  quotaViolations.forEach(function (l) { console.log('  ' + l); });
}
if (firstShort) {
  fail = true;
  console.log('\nFAIL 开局首月不足 ' + G.SLOTS + ' 件：' + firstShort + '/' + NSEEDS);
}
if (fail) process.exit(1);
console.log('\n硬约束全部通过（wasLast / 来源配额 / 开局首月满 ' + G.SLOTS + ' 件）。');
