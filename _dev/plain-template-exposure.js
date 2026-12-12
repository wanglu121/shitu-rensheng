'use strict';
/* ============================================================================
 * _dev/plain-template-exposure.js —— 固定文案模板的可达性诊断
 * ----------------------------------------------------------------------------
 * 语料层重构后模板分两类：带 factFill 的（走语料渲染，正文随岗位/层级/地方变）
 * 与不带 factFill 的（正文直出，文案固定）。本脚本回答三个问题：
 *   1. 这类模板玩家实际抽到多少（曝光）
 *   2. 没抽到的是「在池里没轮到」（正常轮转）还是「压根进不了池」（结构性不可达 = 死内容）
 *   3. 结构性不可达的原因：条线玩家到不了 / 档位闸门 / 阶段 / 池容量
 *
 * 用法：node _dev/plain-template-exposure.js [局数] [每局月数]   默认 12 局 × 48 月
 * ========================================================================== */
const load = require('./_loadbrowser.js');
const NL = String.fromCharCode(10);

const GAMES = parseInt(process.argv[2] || '12', 10);
const MONTHS = parseInt(process.argv[3] || '48', 10);

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST;

const all = ST.content.templates || [];
const plainIds = new Set(all.filter(t => !t.factFill).map(t => t.id));
const meta = {};
all.forEach(t => { meta[t.id] = t; });

const drawn = new Map();      // 抽到过（玩家看到的卡）
const pooled = new Set();     // 进过池（有机会被抽）
const playerLines = new Map();// 玩家实际待过的条线 → 局数
const playerBands = new Map();
let totalSlots = 0, plainSlots = 0, monthCount = 0, blocked = 0;

for (let g = 0; g < GAMES; g++) {
  const s = ST.rt.engine.newRun(20260712 + g * 7919);
  if (ST.svc.entry && ST.svc.entry.accept && !(s.entry && s.entry.accepted)) ST.svc.entry.accept(s);
  for (let m = 0; m < MONTHS && !s.over; m++) {
    const ln = (s.post && s.post.line) || '?';
    const bd = (s.post && s.post.band) || '?';
    playerLines.set(ln, (playerLines.get(ln) || 0) + 1);
    playerBands.set(bd, (playerBands.get(bd) || 0) + 1);
    /* 池里出现过即「有机会被抽」 */
    if (s.pool && s.pool.length) {
      for (const inst of s.pool) if (inst && inst.tplId) pooled.add(inst.tplId);
    }
    const me = s.monthEvents;
    if (me && me.items) {
      monthCount++;
      me.items.forEach(it => {
        if (it.incident || it.chain || it.link) return;
        totalSlots++;
        if (plainIds.has(it.tplId)) {
          plainSlots++;
          drawn.set(it.tplId, (drawn.get(it.tplId) || 0) + 1);
        }
      });
    }
    const before = s.date.y * 100 + s.date.m;
    ST.rt.engine.nextMonth(s);
    if (s.date.y * 100 + s.date.m === before) { blocked++; break; }
  }
}

const plainList = all.filter(t => !t.factFill);
const neverPooled = plainList.filter(t => !pooled.has(t.id));
const pooledNotDrawn = plainList.filter(t => pooled.has(t.id) && !drawn.has(t.id));

console.log('局数 ' + GAMES + '，有效月份 ' + monthCount + '（阻塞 ' + blocked + '），总槽位 ' + totalSlots);
console.log('玩家覆盖条线 ' + playerLines.size + ' 条：' + Array.from(playerLines.keys()).join(' '));
console.log('玩家档位分布：' + Array.from(playerBands.entries()).map(function (e) { return e[0] + ':' + e[1]; }).join(' '));
console.log('');
console.log('固定文案模板 ' + plainList.length + ' 张，三分：');
console.log('  A 被抽到（玩家见过）      ' + drawn.size + ' 张');
console.log('  B 进过池但没轮到（正常轮转）' + pooledNotDrawn.length + ' 张');
console.log('  C 从未进池（结构性不可达） ' + neverPooled.length + ' 张');
console.log('');
console.log('槽位占比：固定文案 ' + plainSlots + ' / ' + totalSlots + '（' + (plainSlots / Math.max(1,totalSlots) * 100).toFixed(1) + '%）');

/* C 类按条线归因：玩家到过的条线 vs 玩家根本到不了的条线 */
const cByLine = {};
neverPooled.forEach(t => {
  const ln = t.line || '?';
  cByLine[ln] = cByLine[ln] || { n: 0, reachableLine: false, ids: [] };
  cByLine[ln].n++;
  if (playerLines.has(ln)) cByLine[ln].reachableLine = true;
  if (cByLine[ln].ids.length < 3) cByLine[ln].ids.push(t.id + '(' + (t.phase || '?') + ')');
});
console.log('--- C 类（从未进池）按条线 ---');
Object.keys(cByLine).sort(function (a, b) { return cByLine[b].n - cByLine[a].n; }).forEach(function (ln) {
  const v = cByLine[ln];
  console.log('  ' + ln + '：' + v.n + ' 张  ' + (v.reachableLine ? '【玩家到过这条线】' : '（玩家到不了这条线）') + '  例：' + v.ids.join(' '));
});

/* A 类按事件种类拆开：哪些是设计使然（案件类），哪些该补 */
function kindOf(id) {
  if (/^case\./.test(id)) return '案件类 case.*';
  if (/\.C4\./.test(id)) return '日常承办类 *new.C4.*';
  if (/\.F4\./.test(id)) return '条线题材 F4.*';
  return '其他';
}
const aByKind = {};
drawn.forEach(function (n, id) {
  const k = kindOf(id);
  aByKind[k] = aByKind[k] || { tpl: 0, times: 0 };
  aByKind[k].tpl++; aByKind[k].times += n;
});
console.log('--- A 类（被抽到）按事件种类 ---');
Object.keys(aByKind).forEach(function (k) {
  console.log('  ' + k + '：' + aByKind[k].tpl + ' 张，' + aByKind[k].times + ' 次');
});
const topIds = Array.from(drawn.entries()).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 15);
console.log('--- A 类最高频 ---');
topIds.forEach(function (e) {
  const t = meta[e[0]] || {};
  console.log('  ' + e[1] + ' 次  ' + e[0] + '  [' + (t.line || '?') + ']  ' + String(t.title || '').slice(0, 30));
});
