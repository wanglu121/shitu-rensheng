'use strict';
/* 推荐池与实际任命：使用页面的真实脚本顺序，任一加载或行为错误立即失败。 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser')({ skipBoot: true }), ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '页面脚本必须全部加载成功');
const E = ST.rt.engine, { postpath: PP, offers: OF, office: O, rng: R, salary: SAL } = ST.svc;
const clone = s => JSON.parse(JSON.stringify(s));
let checks = 1;
const eq = (a, b, message) => { assert.deepEqual(a, b, message); checks++; };
const ok = (value, message) => { assert.ok(value, message); checks++; };
const base = E.newRun(99);
ST.svc.entry.accept(base);
function state(lv, seed) {
  const s = clone(base), bands = PP.bandPool(lv);
  s.seed = seed; s.rng = {}; s.lv = lv;
  s.date = { y: 8, m: 6 }; s.age = 29; s.stats.months = 89;
  s.lastPromoMonth = s.lastMoveMonth = 0;
  const band = bands.includes('county') ? 'county' : bands.includes('city') ? 'city' : bands[0];
  s.post = PP.candidate(s, R.at(seed, 'offer-fixture'), { band, lv, sys: 'gov' });
  s.perf = { year: 7, band: 'excellent', score: 100 };
  s.attrs = { pol: 2000, health: 90, rep: 95, sub: 95, net: 90, risk: 0 };
  s.polLedger = [{ y: 7, m: 6, amount: 2000, note: '候选与任命回归' }];
  s.perfPlan = s.pendingOffer = s.pendingReview = null;
  s.punish = []; s.reviewRisk = 0;
  SAL.init(s, R.at(seed, 'offer-pay'));
  return s;
}
for (const lv of [0, 2, 4, 6]) {
  const s = state(lv, 99 + lv), before = clone(s);
  const pending = OF.makePending(s, 'promote');
  ok(pending, '真实晋升推荐池可生成：lv' + lv);
  eq(pending.list.length, lv === 0 ? 1 : ST.cfg.move.slots.promote,
    '首次职级晋升一岗，其余普通晋升八岗');
  eq(new Set(pending.list.map(c => O.describe(s, c).key)).size, pending.list.length,
    '各选项对应不同的真实岗位');
  for (const c of pending.list) {
    eq(c.lv, lv + 1, '晋升候选严格高一个职级');
    ok(O.assess(s, c, 'promote').ok, '候选符合建制及任职资格');
    ok(!OF.isIdlePost(c), '健康且非临退者推荐实权岗位');
  }
  if (lv === 0) {
    const c = pending.list[0];
    eq(c.tag, '本部门职级晋升', '科员晋升保留本部门标识');
    eq(c.deptName, before.post.deptName, '科员首次晋升不换部门');
    eq(c.org, before.post.org, '科员首次晋升不重抽机关');
    ok(/主任科员/.test(c.title), '首次晋升是主任科员职级');
  }
  eq(s.lv, before.lv, '待择岗阶段不提前改变职级');
  eq(s.pay, before.pay, '待择岗阶段不提前涨薪');
  eq([s.lastPromoMonth, s.lastMoveMonth], [before.lastPromoMonth, before.lastMoveMonth],
    '确认前不提前重置任期');
  const invalid = clone(s);
  invalid.pendingOffer.list[0].lv += 1;
  eq(OF.apply(invalid, 0), null, '篡改目标职级的候选不能任命');
  eq(invalid.lv, before.lv, '拒绝非法候选不改变职级');
  eq(invalid.pay, before.pay, '拒绝非法候选不改变工资');
  const chosen = clone(pending.list[0]);
  ok(OF.apply(s, 0), '选择真实岗位后任命成功');
  eq([s.lv, s.post.title, s.post.deptName], [lv + 1, chosen.title, chosen.deptName],
    '实际职级、职务和机关与所选候选一致');
  eq([s.lastPromoMonth, s.lastMoveMonth], [s.stats.months, s.stats.months],
    '实际晋升才重置两种任期');
  eq(s.pendingOffer, null, '任命后清除待择岗');
  const assigned = clone(s);
  eq(OF.apply(s, 0), null, '不能重复任命');
  eq(s, assigned, '重复确认不重复涨薪或写入任期');
}
const reuse = state(4, 7), rankStamp = reuse.lastPromoMonth;
const reused = OF.makePending(reuse, 'reuse');
ok(reused, '真实平级重用推荐池可生成');
eq(reused.list.length, ST.cfg.move.slots.reuse, '平级重用六岗择一');
eq(new Set(reused.list.map(c => O.describe(reuse, c).key)).size, reused.list.length,
  '重用候选彼此独立');
for (const c of reused.list) {
  eq(c.lv, reuse.lv, '重用保持职级');
  ok(O.assess(reuse, c, 'reuse').ok, '重用候选符合实际任职身份');
}
ok(OF.apply(reuse, 0), '平级重用任命成功');
eq(reuse.lv, 4, '重用落地不改变职级');
eq(reuse.lastPromoMonth, rankStamp, '重用保留职级任期');
eq(reuse.lastMoveMonth, reuse.stats.months, '重用只重置岗位任期');
/* 省直科级内部晋升原单位席可达（2026-12-23 BAND_POOL lv3/lv4 缺 province 补漏）：
   F10/INNER_TITLE 省厅处下设科 lv3 副科长、lv4 科长俱在，省直二主→副科长、
   副科长→科长都必须有本机关内部晋升席，不得被 bandOkOwn 挡掉。 */
for (const [fromLv, wantTitle] of [[2, '副科长'], [3, '科长']]) {
  for (const seed of [71001, 71002, 71003]) {
    const s = state(fromLv, seed + fromLv);
    s.post = PP.candidate(s, R.at(seed, 'province-own'), { band: 'province', lv: fromLv, sys: 'gov' });
    s.post.lv = fromLv;
    const pend = OF.makePending(s, 'promote');
    ok(pend && pend.list.length > 0, '省直 lv' + fromLv + ' 晋升池可生成');
    const own = pend.list.filter(c => c.internal);
    eq(own.length, 1, '省直 lv' + fromLv + ' 恰有一席本机关内部晋升');
    eq(own[0].band, 'province', '内部晋升席留在省直');
    eq(own[0].lv, fromLv + 1, '内部晋升席高一个职级');
    eq(own[0].title, wantTitle, '省直内部晋升职务为' + wantTitle);
    eq(own[0].deptName, s.post.deptName, '内部晋升席不换机关');
    ok(O.assess(s, own[0], 'promote').ok, '内部晋升席通过任职准入：' + wantTitle);
  }
}
console.log(checks + '/' + checks + ' PASS：页面加载、推荐池、建制、择岗与实际任命');
