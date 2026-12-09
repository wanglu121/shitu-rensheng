#!/usr/bin/env node
/* _dev/eventyear.js —— 事件更新机制回归（用户 2026-11-14 定稿）
 * 验证：
 *  A. 配置：P.COOL=2（同类事件实例两个月内只出现一次）、G.TARGET=96（一年名义供给）
 *  B. 开局：newRun 选定职位后生成 1 年实例（池量远超旧 TARGET=29），当月 8 件照发
 *  C. 两月冷却：连续 36 个月，任何模板不许在相邻两个月重复出现
 *  D. 调动=变化：offers.apply 落地后事件池整体重建（全部实例 born=当月），
 *     本月已摊开的月清单不动（在办凭据不换）
 *  E. 调动=不变：不调动连走 18 个月，池量始终维持在一年供给水平、无空白月
 *  F. ensureYear(s,true) 直调：清空后多遍补足，一次到位
 * 用法：node _dev/eventyear.js
 */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const E = ST.rt.engine, G = ST.svc.gen, P = ST.svc.pool,
      EN = ST.svc.entry, OF = ST.svc.offers, I = ST.svc.inst;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; console.log('  FAIL ' + name + (extra !== undefined ? ' :: ' + extra : '')); }
}

/* ---------- A. 配置 ---------- */
console.log('=== A 配置 ===');
ok('P.COOL=2', P.COOL === 2, P.COOL);
ok('G.TARGET=96（一年=8×12）', G.TARGET === 96, G.TARGET);
ok('G.ensureYear 存在', typeof G.ensureYear === 'function', typeof G.ensureYear);

/* ---------- B. 开局年度实例 ---------- */
console.log('=== B 开局生成 1 年实例 ===');
const startPools = [];
[11, 22, 33, 44, 55].forEach(function (seed) {
  const s = E.newRun(seed);
  EN.accept(s);
  startPools.push({ seed: seed, n: (s.pool || []).length, line: I.lineOf(s),
    dept: s.post.deptName, items: s.monthEvents ? s.monthEvents.items.length : 0 });
});
startPools.forEach(function (r) {
  console.log('  seed ' + r.seed + ' [' + r.dept + '/' + r.line + '] 池=' + r.n +
    ' 当月件=' + r.items);
  ok('开局池量 > 旧TARGET(29)·seed' + r.seed, r.n > 29, r.n);
  ok('当月清单非空·seed' + r.seed, r.items >= 6, r.items);
});
const maxStart = Math.max.apply(null, startPools.map(r => r.n));
ok('富条线开局池量可观（≥60）', maxStart >= 60, maxStart);

/* ---------- C. 两月冷却（36 个月连续投放） ---------- */
console.log('=== C 同类事件实例两个月内只出现一次 ===');
[11, 77].forEach(function (seed) {
  const s = E.newRun(seed);
  EN.accept(s);
  const seen = {};   // tplId -> 上一次出现的绝对月序
  let viol = null, guard = 0;
  while (!s.over && guard++ < 36) {
    E.nextMonth(s);
    const me = s.monthEvents;
    if (!me || !me.items) continue;
    const nowM = s.date.y * 12 + s.date.m;
    me.items.forEach(function (it) {
      if (!it || !it.tplId || it.chain || it.incident || it.follow || it.derived || it.link) return;
      const last = seen[it.tplId];
      if (last != null && nowM - last < 2 && !viol) {
        viol = it.tplId + ' 于间隔 ' + (nowM - last) + ' 个月重复（seed ' + seed + '）';
      }
      seen[it.tplId] = nowM;
    });
  }
  ok('36 个月无相邻月重复·seed' + seed, !viol, viol || ('覆盖 ' + guard + ' 个月'));
});

/* ---------- D. 调动=变化：清池重建、当月清单整体刷新（2026-11-17 用户口径） ---------- */
console.log('=== D 调动落地重建事件池 ===');
(function () {
  const s = E.newRun(77);
  EN.accept(s);
  /* 先走几个月，让池里出现「更早月份出生」的实例 */
  for (let i = 0; i < 4; i++) E.nextMonth(s);
  const absM0 = s.date.y * 12 + s.date.m;
  const oldBorn = (s.pool || []).filter(it => (it.born.y * 12 + it.born.m) < absM0).length;
  ok('前置：池中存在早期实例', oldBorn > 0, oldBorn);
  const meBefore = s.monthEvents;
  const uidBefore = meBefore ? meBefore.items.map(x => x.uid).join(',') : '';
  const oldLine = I.lineOf(s), oldDept = s.post.deptName;

  /* 走真实调动链路：上级发起轮岗 → 玩家择岗落地 */
  s.pendingOffer = null;
  const pend = OF.makePending(s, 'rotate') || OF.makePending(s, 'reuse') ||
               OF.makePending(s, 'promote') || OF.makePending(s, 'idle');
  ok('前置：能造出待择岗', !!pend, pend && pend.type);
  if (pend) {
    const r = OF.apply(s, 0);
    ok('apply 落地成功', !!r, r && r.type);
    const absM1 = s.date.y * 12 + s.date.m;
    const stale = (s.pool || []).filter(it => (it.born.y * 12 + it.born.m) < absM1).length;
    ok('调动后池全部为当月新建实例', stale === 0, stale + ' 条旧实例残留');
    ok('调动后池量维持一年供给', (s.pool || []).length > 29, (s.pool || []).length);
    ok('调动后当月清单整组刷新（新地区/新职务/新部门/新级别的事立刻上台）',
      s.monthEvents && s.monthEvents !== meBefore &&
      s.monthEvents.items.map(x => x.uid).join(',') !== uidBefore);
    ok('刷新后当月清单仍是当月年月', s.monthEvents &&
      s.monthEvents.y === s.date.y && s.monthEvents.m === s.date.m);
    console.log('  调动：' + oldDept + '(' + oldLine + ') → ' + s.post.deptName +
      '(' + I.lineOf(s) + ')，池=' + s.pool.length);
  }
})();

/* ---------- E. 调动=不变：持续续生成、无空白月 ---------- */
console.log('=== E 不调动持续生成 ===');
(function () {
  const s = E.newRun(33);
  EN.accept(s);
  let guard = 0, minPool = 1e9, minItems = 1e9, emptyMonth = null;
  while (!s.over && guard++ < 18) {
    E.nextMonth(s);
    if (s.pendingOffer) { /* 待择岗挂着也算「未变化」，不清池 */ }
    minPool = Math.min(minPool, (s.pool || []).length);
    const n = (s.monthEvents && s.monthEvents.items || []).length;
    minItems = Math.min(minItems, n);
    if (n < 6 && !emptyMonth) emptyMonth = s.date.y + '-' + s.date.m + ' 仅 ' + n + ' 件';
  }
  ok('18 个月池量不低于 θ', minPool >= G.THETA, 'minPool=' + minPool);
  ok('18 个月无空白月（≥6 件）', !emptyMonth, emptyMonth || ('minItems=' + minItems));
  console.log('  18 个月：最小池=' + minPool + '，最少当月件=' + minItems);
})();

/* ---------- F. ensureYear(force) 直调 ---------- */
console.log('=== F ensureYear 清空重建 ===');
(function () {
  const s = E.newRun(99);
  EN.accept(s);
  for (let i = 0; i < 3; i++) E.nextMonth(s);
  const n0 = s.pool.length;
  s.pool = s.pool.slice(0, 3);          // 人为砸穿池子
  const n = G.ensureYear(s, true);
  ok('ensureYear(true) 返回池量', n === s.pool.length, n + ' vs ' + s.pool.length);
  ok('砸穿后一次补足（≥60）', s.pool.length >= 60, s.pool.length + '（前 ' + n0 + '）');
  const absM = s.date.y * 12 + s.date.m;
  const stale = s.pool.filter(it => (it.born.y * 12 + it.born.m) < absM).length;
  ok('重建后全部为当月实例', stale === 0, stale);
  /* 非强制：只补不足，不清空 */
  const keep = s.pool.length;
  G.ensureYear(s, false);
  ok('ensureYear(false) 不清池', s.pool.length >= keep, s.pool.length + ' vs ' + keep);
})();

console.log('\n' + pass + '/' + (pass + fail) + ' checks passed');
process.exit(fail ? 1 : 0);
