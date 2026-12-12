'use strict';
/* ============================================================================
 * _dev/plain-template-exposure.js —— 固定文案模板的玩家曝光台账
 * ----------------------------------------------------------------------------
 * 背景：语料层重构后，2527 张模板里有一批（无 factFill 的那 973 张）走的是
 * 「正文直出」路径——它们的文案是写死的纯文本，不会随玩家的岗位/层级/地方变化。
 * 问题是：玩家实际能碰到多少？本脚本量化三件事：
 *   1. 曝光率：这 973 张里，有多少张在一段真实生涯里出现过
 *   2. 槽位占比：它们占了每月八件事的多少
 *   3. 分布：集中在哪些条线与阶段，沉默的有多沉默
 *
 * 用法：node _dev/plain-template-exposure.js [局数] [每局月数]   默认 8 局 × 60 月
 * ========================================================================== */
const load = require('./_loadbrowser.js');
const NL = String.fromCharCode(10);

const GAMES = parseInt(process.argv[2] || '8', 10);
const MONTHS = parseInt(process.argv[3] || '60', 10);

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST;

const all = ST.content.templates || [];
const plainIds = new Set(all.filter(t => !t.factFill).map(t => t.id));
const meta = {};
all.forEach(t => { meta[t.id] = t; });

const hit = new Map();
let totalSlots = 0, plainSlots = 0, monthCount = 0, blocked = 0;

for (let g = 0; g < GAMES; g++) {
  const s = ST.rt.engine.newRun(20260712 + g * 101);
  if (ST.svc.entry && ST.svc.entry.accept && !(s.entry && s.entry.accepted)) ST.svc.entry.accept(s);
  for (let m = 0; m < MONTHS && !s.over; m++) {
    const me = s.monthEvents;
    if (me && me.items) {
      monthCount++;
      me.items.forEach(it => {
        if (it.incident || it.chain || it.link) return;
        totalSlots++;
        if (plainIds.has(it.tplId)) {
          plainSlots++;
          hit.set(it.tplId, (hit.get(it.tplId) || 0) + 1);
        }
      });
    }
    const before = s.date.y * 100 + s.date.m;
    ST.rt.engine.nextMonth(s);
    if (s.date.y * 100 + s.date.m === before) { blocked++; break; }
  }
}

const seen = hit.size;
const ratio = totalSlots ? (plainSlots / totalSlots * 100) : 0;
console.log('局数 ' + GAMES + '，有效月份 ' + monthCount + '（阻塞 ' + blocked + '）');
console.log('总槽位 ' + totalSlots + '，其中固定文案 ' + plainSlots + '（占 ' + ratio.toFixed(1) + '%）');
console.log('固定文案模板曝光：' + seen + ' / ' + plainIds.size + ' 张（曝光率 ' + (seen / plainIds.size * 100).toFixed(1) + '%）');
console.log('每局每月平均遇到固定文案：' + (plainSlots / Math.max(1, monthCount)).toFixed(2) + ' 件');

const byLine = {}, byPhase = {};
hit.forEach((n, id) => {
  const t = meta[id] || {};
  byLine[t.line || '?'] = (byLine[t.line || '?'] || 0) + n;
  byPhase[t.phase === undefined ? '?' : t.phase] = (byPhase[t.phase === undefined ? '?' : t.phase] || 0) + n;
});
function top(o, k) {
  return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }).slice(0, k)
    .map(function (x) { return x + ':' + o[x]; }).join('  ');
}
console.log('按条线（出现次数）：' + top(byLine, 12));
console.log('按阶段（出现次数）：' + top(byPhase, 10));

const topIds = Array.from(hit.entries()).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 12);
console.log('最高频的固定文案模板：');
topIds.forEach(function (e) {
  const t = meta[e[0]] || {};
  console.log('  ' + e[1] + ' 次  ' + e[0] + '  [' + (t.line || '?') + ']  ' + String(t.title || '').slice(0, 24));
});
