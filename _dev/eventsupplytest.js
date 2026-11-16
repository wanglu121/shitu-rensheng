#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/eventsupplytest.js —— 事件供给回归测试（出不满 bug）
 * ----------------------------------------------------------------------------
 * 30 个种子 × 18 个月，每月只办 4 件（do4）的确定性仿真：
 *   断言每个「非突发月」的 items.length === G.SLOTS(8)。
 * 突发月走独立通道、不占日常名额（items 会多一张 i* 卡），故跳过不校。
 *
 * 加载严格按 index.html 的 <script> 顺序（_loadbrowser.js），与真机同 RNG 流；
 * 修复前此测试会稳定报出若干 6~7 件的月份（来源账本 dedupe 吞卡未回滚）。
 * 用法：node _dev/eventsupplytest.js
 * ========================================================================== */

var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) {
  console.error('加载失败：', LOADED.bad);
  process.exit(2);
}
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, I = ST.svc.inst;

var NSEEDS = 30, NMONTHS = 18;
var pass = 0, fail = 0, skippedIncident = 0;
var failRows = [], minNonInc = 1e9, lineCount = {};

var t0 = Date.now();
for (var sd = 1; sd <= NSEEDS; sd++) {
  var seed = sd * 7919 + 13;                 // 与 _probe_eventsupply.js 同种子公式
  var s = E.newRun(seed);
  EN.accept(s);                              // 真实玩家「选岗就位」后的开局状态
  lineCount[I.lineOf(s)] = (lineCount[I.lineOf(s)] || 0) + 1;

  for (var mi = 0; mi < NMONTHS; mi++) {
    var me = s.monthEvents || { items: [] };
    var items = me.items || [];
    var nonInc = items.filter(function (x) { return x && !x.incident; });
    if (nonInc.length < minNonInc) minNonInc = nonInc.length;
    var hasIncident = items.length !== nonInc.length;

    if (hasIncident) {
      skippedIncident++;
    } else {
      if (items.length === G.SLOTS) {
        pass++;
      } else {
        fail++;
        failRows.push('seed' + seed + ' [' + I.lineOf(s) + '/' + s.post.deptName + '] ' +
          s.date.y + '-' + s.date.m + ' 非突发月仅 ' + items.length + '/' + G.SLOTS + ' 件');
      }
    }

    /* 玩家操作：八选四（只办前 4 件非链日常卡），与探针 do4 口径一致 */
    var todo = nonInc.filter(function (x) { return x.tplId !== 'chain'; }).slice(0, 4);
    todo.forEach(function (x) { try { G.markDone(s, x.uid, 0); } catch (e) {} });

    if (s.over) break;
    E.nextMonth(s);
  }
}
var secs = ((Date.now() - t0) / 1000).toFixed(2);

console.log('加载脚本数=' + LOADED.count + ' 失败=' + LOADED.bad.length +
  '  SLOTS=' + G.SLOTS + '  条线=' + JSON.stringify(lineCount));
console.log('仿真 ' + NSEEDS + ' 种子 × ' + NMONTHS + ' 月（do4），耗时 ' + secs + 's');
console.log('非突发月 items.length===8：' + pass + ' 通过 / ' + fail + ' 失败' +
  '（突发月跳过 ' + skippedIncident + '，最小非突发件数=' + minNonInc + '）');
if (failRows.length) {
  console.log('失败样本（最多 20 条）：');
  failRows.slice(0, 20).forEach(function (r) { console.log('  ' + r); });
}
if (secs > 10) console.log('警告：耗时超过 10 秒');
console.log(fail ? '事件供给回归：FAIL' : '事件供给回归：PASS');
process.exit(fail ? 1 : 0);
