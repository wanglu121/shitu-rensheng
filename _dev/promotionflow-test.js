'use strict';
/* 真评估、真候选与真薪酬：两条晋升通道、破格回退、空池和任命前后边界。 */
const assert = require('assert');
const ST = require('./_loadbrowser.js')().ST;
const E = ST.rt.engine, PR = ST.svc.promote, OF = ST.svc.offers, SAL = ST.svc.salary;
const clone = s => JSON.parse(JSON.stringify(s));
let checks = 0;
function eq(a, b, note) { assert.deepStrictEqual(a, b, note); checks++; }
function ok(value, note) { assert.ok(value, note); checks++; }
function state(seed) {
  const s = E.newRun(seed); ST.svc.entry.accept(s);
  s.lv = 1; s.stats.months = 36; s.date = { y: 4, m: 6 }; s.age = 25;
  s.lastPromoMonth = 0; s.lastMoveMonth = 0; s.lvYears = 3; s.postYears = 3;
  s.perf = { score: 100, band: 'excellent' };
  s.attrs.rep = s.attrs.sub = s.attrs.net = s.attrs.health = 100;
  s.polLedger = [{ amount: 2000, y: 4 }];
  return s;
}
const BG = ST.cfg.score.formula.special.breakGlass, originalBG = BG.prob;
BG.prob = 1; // 隔离随机破格结果，评估和落岗仍走真实服务。
try {
  let s, result;
  for (let seed = 501; seed < 600; seed++) {
    const candidate = state(seed), pay = clone(candidate.pay);
    const r = PR.tryPromote(candidate);
    eq(candidate.pay, pay, '评估不改薪酬（包括通过考察）');
    if (r.called && r.ok && r.skip) { s = candidate; result = r; break; }
  }
  ok(s, '真实掷骰产生破格通过结果');
  const pay = clone(s.pay), rank = s.lv;
  const transition = E.beginPromotion(s, result);
  ok(transition.pending, '真实破格候选存在');
  eq(s.pay, pay, '待择岗不涨薪');
  eq(s.lv, rank, '待择岗不改职级');
  ok(s.pendingOffer.list.every(c => c.lv === rank + 2), '破格候选高两级');
  OF.apply(s, 0);
  eq(s.lv, rank + 2, '真实任命落实破格职级');
  eq(s.pay.pendingPost, ST.cfg.salary.postChange.promote, '晋升加成随任命记录');
  eq(s.lastPromoMonth, s.stats.months, '任命才重置任期');
  const salary = clone(s.pay);
  eq(OF.apply(s, 0), null, '重复任命无效');
  eq(s.pay, salary, '重复任命不重复涨薪');

  // 同一状态通过自主申请/组织考察，候选与薪酬边界一致。
  const chosenSeed = s.seed;
  const own = state(chosenSeed), org = clone(own);
  const ownResult = PR.tryPromote(own);
  if (ownResult.ok) {
    E.beginPromotion(own, ownResult);
    const orgResult = E.personnelWindow(org);
    ok(orgResult.promoted, '相同状态的组织考察也通过');
    eq(org.pendingOffer, own.pendingOffer, '两条通道候选及破格结果一致');
    eq(org.pay, own.pay, '两条通道均不提前涨薪');
  } else throw new Error('固定种子应通过，需订正夹具');

  const build = OF.build;
  try {
    OF.build = function (run, type) { return run._skipLevel ? [] : build.call(this, run, type); };
    const fallback = state(chosenSeed), before = clone(fallback.pay);
    E.beginPromotion(fallback, { called: true, ok: true, skip: true });
    ok(fallback.pendingOffer.list.every(c => c.lv === 2), '两级无合法岗回退一级');
    eq(fallback.pay, before, '回退候选阶段仍不涨薪');
    OF.apply(fallback, 0);
    eq(fallback.lv, 2, '只落实一级职级');

    OF.build = function () { return []; };
    const empty = state(chosenSeed);
    empty.post.band = 'county'; empty.pay.unitBand = 'county';
    empty.pay.base = ST.cfg.salary.unitBase.county;
    const old = clone(empty.pay);
    const direct = E.beginPromotion(empty, { called: true, ok: true, skip: true });
    eq(direct.pending, null, '空池走直改');
    eq(empty.lv, 3, '空池保留破格结果');
    eq(empty.pay.base, Math.min(Math.round(old.base * 1.15), SAL.baseCap(empty)), '直改只涨薪一次');
    eq(empty.pay.pendingPost, ST.cfg.salary.postChange.promote, '直改记录晋升加成');
    ok(!empty._skipLevel && !empty._idleLvUp, '临时标记不泄漏');
    ok(empty.monthEvents.items.length > 0, '直改重新生成新岗事件');
  } finally { OF.build = build; }

  // 同层级晋升/轮岗的真实薪酬，在落定前后只发生约定变动。
  const same = state(chosenSeed), oldBase = same.pay.base;
  const c = clone(OF.build(same, 'promote').find(c => c.band === same.post.band));
  ok(c, '有同层级候选夹具');
  same.pendingOffer = { type: 'promote', list: [c], payOnAppointment: true };
  OF.apply(same, 0);
  eq(same.pay.base, Math.min(Math.round(oldBase * 1.15), SAL.baseCap(same)), '同单位层级任命涨幅准确');
  const legacy = state(chosenSeed), legacyBase = legacy.pay.base;
  legacy.pendingOffer = { type: 'promote', list: [clone(c)] };
  OF.apply(legacy, 0);
  eq(legacy.pay.base, legacyBase, '旧版待择岗存档不重复涨薪');
  const rotated = state(chosenSeed), rotateBase = rotated.pay.base;
  const rc = clone(OF.build(rotated, 'rotate').find(c => c.band === rotated.post.band));
  ok(rc, '真实轮岗候选存在');
  rotated.pendingOffer = { type: 'rotate', list: [rc], payOnAppointment: true };
  OF.apply(rotated, 0);
  eq(rotated.pay.base, rotateBase, '同级同层级轮岗不涨基数');
  eq(rotated.pay.pendingPost, 0, '轮岗不误发重用加成');

  const unfit = state(chosenSeed); unfit.lv = unfit.post.lv = 4; unfit.attrs.health = 20; /* lv4:股级及以下无安置(wang 2026-12-30),健康安置只验科级以上 */
  const idle = E.beginPromotion(unfit, { called: true, ok: true, skip: false });
  eq(idle.pending.type, 'idle', '两条通道统一健康安置');
  OF.apply(unfit, 0);
  ok(unfit.post.idle, '真实闲职任命');
  eq(unfit.pay.pendingPost, ST.cfg.salary.postChange.promote, '明升闲职实际升职级发晋升加成');
} finally { BG.prob = originalBG; }
console.log(checks + '/' + checks + ' PASS：晋升评估与任命边界');
