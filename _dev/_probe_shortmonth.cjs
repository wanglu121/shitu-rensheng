/* 聚焦探针：复现指定局指定月 <8 件，逐个列出「有配额空间来源」候选的被挡原因。 */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
var E = ST.rt.engine, G = ST.svc.gen, P = ST.svc.pool, EN = ST.svc.entry, I = ST.svc.inst;

var SEED_SD = parseInt(process.argv[2], 10) || 10;      // 局号（种子 = sd*7919+13）
var TARGET_MI = parseInt(process.argv[3], 10) || 6;      // 第几个月（1 起）
var seed = SEED_SD * 7919 + 13;

var s = E.newRun(seed);
EN.accept(s);
for (var mi = 0; mi < TARGET_MI - 1; mi++) {
  var me = s.monthEvents || { items: [] };
  (me.items || []).filter(function (x) { return x && !x.incident && x.tplId !== 'chain'; })
    .slice(0, 4).forEach(function (x) { try { G.markDone(s, x.uid, 0); } catch (e) {} });
  E.nextMonth(s);
}
/* 目标月投放已完成（nextMonth 前的 ensureMonth 在 newRun/accept 时已生成首月，
 * 之后每月 nextMonth 内投放）。当前 s.monthEvents 即第 TARGET_MI 月。 */
var items = (s.monthEvents || { items: [] }).items || [];
var daily = items.filter(function (x) { return x && !x.incident; });
console.log('seed' + seed + ' 第' + TARGET_MI + '月 [' + I.lineOf(s) + '/' + s.post.deptName + '] 日常卡=' + daily.length +
  ' (y=' + s.date.y + ' m=' + s.date.m + ')');

var ALL = (ST.content && (ST.content.all ? ST.content.all() : ST.content.templates)) || [];
var BYID = {}; ALL.forEach(function (t) { BYID[t.id] = t; });
function famOf(t) {
  if (!t) return null;
  if (t.factFill && ST.content.scenarioFill) return 'fam|' + ST.content.scenarioFill.core(t);
  return (ST.svc.pool && ST.svc.pool.sceneKey && ST.svc.pool.sceneKey(t)) || t.id;
}

var fams = {};
daily.forEach(function (x) { if (x.tplId !== 'chain' && BYID[x.tplId]) fams[famOf(BYID[x.tplId])] = 1; });
console.log('月内族键(' + Object.keys(fams).length + '):', Object.keys(fams).join(', '));

var usedTpl = {};
items.forEach(function (x) { if (x && x.tplId) usedTpl[x.tplId] = 1; });
var ledger = {};
['own', 'cross', 'bureau', 'people', 'key'].forEach(function (k) {
  ledger[k] = P._srcUsed(s, k) + '/' + P.srcCap(k, G.SLOTS);
});
console.log('来源账本:', JSON.stringify(ledger));

console.log('--- 池内候选（未上台、非本月在册）与被挡原因 ---');
var nShow = 0;
(s.pool || []).forEach(function (it) {
  if (it.inMonth || it.esc || usedTpl[it.tplId]) return;
  var t = BYID[it.tplId];
  if (!t || t.source === 'incident' || G.isFollowTpl(t)) return;
  var fam = famOf(t), src = t.source || 'bureau';
  var cap = P.srcCap(src, G.SLOTS), used = P._srcUsed(s, src);
  var reasons = [];
  if (fams[fam]) reasons.push('族内已有');
  if (P.wasLast(s, it.tplId)) reasons.push('wasLast');
  if (used >= cap) reasons.push('来源满额(' + src + ' ' + used + '/' + cap + ')');
  if (!reasons.length) reasons.push('★无硬挡');
  if (reasons[0] === '★无硬挡' || reasons.join('').indexOf('族内已有') >= 0) {
    console.log('  ' + t.id + '  fam=' + fam + '  src=' + src + '  -> ' + reasons.join(' + '));
    if (reasons[0] === '★无硬挡') nShow++;
  }
});
if (!nShow) console.log('  （无「无硬挡」候选——剩余候选全被 wasLast/来源满额挡住）');
