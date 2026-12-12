'use strict';
/* ============================================================================
 * _dev/plain-template-exposure.js —— 固定文案模板的玩家曝光台账
 * ----------------------------------------------------------------------------
 * 语料层重构后，模板分两类：带 factFill 的（走语料渲染，正文随岗位/层级/地方变）
 * 与不带 factFill 的（正文直出，文案固定）。本脚本量化后者对玩家的实际影响：
 *   1. 曝光率：这类模板有多少张在一段真实生涯里出现过
 *   2. 槽位占比：占每月八件事的多少
 *   3. 分类拆解：按事件种类分——案件类（case.*）是具体事件的复述，固定文案是
 *      设计使然；日常承办类（*new.C4.*）本该随岗位变说法，才是真债。
 *
 * 用法：node _dev/plain-template-exposure.js [局数] [每局月数]   默认 4 局 × 36 月
 * ========================================================================== */
const load = require('./_loadbrowser.js');
const NL = String.fromCharCode(10);

const GAMES = parseInt(process.argv[2] || '4', 10);
const MONTHS = parseInt(process.argv[3] || '36', 10);

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST;
const C = ST.content;

const all = C.templates || [];
const plainIds = new Set(all.filter(t => !t.factFill).map(t => t.id));
const meta = {};
all.forEach(t => { meta[t.id] = t; });

/* 事件种类：案件类（具体事件复述） / 日常承办类（应随岗位变） / 其他 */
function kindOf(id) {
  if (/^case\./.test(id)) return '案件类 case.*';
  if (/\.C4\./.test(id)) return '日常承办类 *new.C4.*';
  if (/\.F4\./.test(id)) return '条线题材 F4.*';
  return '其他';
}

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
console.log('局数 ' + GAMES + '，有效月份 ' + monthCount + '（阻塞 ' + blocked + '）');
console.log('总槽位 ' + totalSlots + '，其中固定文案 ' + plainSlots + '（占 ' + (plainSlots / Math.max(1,totalSlots) * 100).toFixed(1) + '%）');
console.log('固定文案曝光：' + seen + ' / ' + plainIds.size + ' 张（曝光率 ' + (seen / plainIds.size * 100).toFixed(1) + '%）');
console.log('每局每月平均遇到固定文案：' + (plainSlots / Math.max(1, monthCount)).toFixed(2) + ' 件');

/* 按事件种类拆开：哪些是设计使然，哪些是真债 */
const byKind = {};
hit.forEach((n, id) => {
  const k = kindOf(id);
  byKind[k] = byKind[k] || { templates: 0, times: 0, ids: [] };
  byKind[k].templates++;
  byKind[k].times += n;
  byKind[k].ids.push([id, n]);
});
console.log('--- 按事件种类 ---');
Object.keys(byKind).forEach(function (k) {
  console.log('  ' + k + '：' + byKind[k].templates + ' 张，' + byKind[k].times + ' 次');
});

/* 日常承办类里高频的：给出该条线可用的题材档案候选（语料层的 sectorScenarios） */
console.log('--- 日常承办类高频模板与可用题材档案 ---');
const daily = (byKind['日常承办类 *new.C4.*'] || { ids: [] }).ids.sort(function (a, b) { return b[1] - a[1]; });
daily.slice(0, 14).forEach(function (e) {
  const t = meta[e[0]] || {};
  const line = t.line || '?';
  const profs = (C.sectorScenarios && C.sectorScenarios[line]) || [];
  const topics = profs.map(function (p, i) {
    return i + ':' + ((p.topics || []).join('/'));
  }).join('  |  ');
  console.log('  ' + e[1] + ' 次  ' + e[0] + '  [' + line + ']  ' + String(t.title || '').slice(0, 26));
  console.log('        可用题材：' + (topics || '（该条线没有题材档案）'));
});
