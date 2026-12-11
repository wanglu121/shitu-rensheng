#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/_why_not_shown.cjs —— 「这张卡这个月为什么没上」调试探针（只读）
 * ----------------------------------------------------------------------------
 * 资格管道（第三步重构）落地后，每条规则的拦截原因可直接打印，
 * 不再靠读代码倒推。用法：
 *   node _dev/_why_not_shown.cjs <seed> [month]   # 默认 month=1（开局后第一个月）
 * 输出：该月池内每条实例在 0 档（严格口径）下的放行/拦截原因，
 *       以及当月实际上台面的 8 张卡。
 * ========================================================================== */

var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.supply || !ST.svc.supply.eligibleWhy) {
  console.error('加载失败：', LOADED.bad);
  process.exit(2);
}

var seed = parseInt(process.argv[2], 10) || 2026;
var NMONTH = parseInt(process.argv[3], 10) || 1;

var E = ST.rt.engine, EN = ST.svc.entry, SUP = ST.svc.supply;
var s = E.newRun(seed);
EN.accept(s);

for (var m = 0; m < NMONTH; m++) {
  if (m > 0) E.nextMonth(s);
}

console.log('seed=' + seed + '  month=' + s.date.y + '-' + s.date.m +
  '  条线=' + ST.svc.inst.lineOf(s) + '  职级=' + (s.lv || 0));
console.log('===== 当月上台面 =====');
(s.monthEvents.items || []).forEach(function (x) {
  console.log('  [' + (x.incident ? '突发' : (x.tplId || '?')) + '] ' + (x.title || ''));
});

console.log('===== 池内实例 × 0 档（严格）判定 =====');
var ctx = { COOLN: SUP.coolOf(s) };
var shown = {};
(s.monthEvents.items || []).forEach(function (x) { if (x && x.uid) shown[x.uid] = 1; });
var blocked = 0, pass = 0;
(s.pool || []).forEach(function (it) {
  var why = SUP.eligibleWhy(s, it, 0, ctx);
  var tag = it.inMonth ? (shown[it.uid] ? '在台' : '在办') : (why ? '拦:' + why : '放行');
  if (why && !it.inMonth) blocked++; else if (!why && !it.inMonth) pass++;
  console.log('  ' + it.uid + ' ' + it.tplId + ' → ' + tag);
});
console.log('===== 汇总：池内未上台 ' + (blocked + pass) + ' 条，放行 ' + pass + ' / 拦截 ' + blocked + ' =====');
console.log('规则清单：' + SUP.RULES.map(function (r) {
  return r.id + '(档位' + r.tiers.join('/') + ')';
}).join(' '));
