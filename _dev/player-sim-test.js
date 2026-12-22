'use strict';
/* ============================================================================
 * _dev/player-sim-test.js —— 新架构真实玩家行为链回归（android-only-core 分支）
 * ----------------------------------------------------------------------------
 * 旧版这个测试跑的是已整体退役的供给引擎（templates/pool/八选四 slot 制），
 * android-only-core 把引擎重写成「注意力名额制 + 事项状态机」：
 *   · 每月供给 = MC.monthlySupply，写进 s.monthEvents（收件箱 + 简报）
 *   · 亲办要花亲办名额（attentionBudget），名额花完只能交办/暂缓
 *   · 突发事项不占名额，但必须当场处置，否则其余事项办不动
 *   · 必办事项不占名额，但必须亲自定案，否则 E.nextMonth 被 requiredBlocking 拦下
 * 本测试复刻 L4 视图的每月闸顺序，走真实玩家路径：
 *   ① 待择岗 pendingOffer  → E.resolvePending（不择岗不放行）
 *   ② 待审查 pendingReview  → PUN.resolveReview（审查优先于突发）
 *   ③ 突发事项            → 逐条亲自处置（不占亲办名额）
 *   ④ 日常办件            → EV.autoPlay(s,'good')（走真实结算链 gen.resolve）
 *   ⑤ 自主晋升            → PR.canApply / PR.tryPromote / E.beginPromotion
 *   ⑥ 进月                → E.nextMonth
 *   ⑦ 存档往返            → JSON.stringify→parse ＋ 真实存档槽位写读
 * 玩家一律由引擎生成：E.newRun(seed) ＋ ST.svc.entry.accept(s)，不手造状态。
 * 跑：node _dev/player-sim-test.js
 * ========================================================================== */

/* Node 下没有浏览器 localStorage；存档服务的读档全靠它，补一个内存实现。
   用 defineProperty（不能直接赋值：平台 storage-bridge 会以 writable:false 定义它）。 */
(function () {
  var mem = {};
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true, writable: true,
    value: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
      setItem: function (k, v) { mem[k] = String(v); },
      removeItem: function (k) { delete mem[k]; },
      clear: function () { mem = {}; },
      key: function (i) { return Object.keys(mem)[i] || null; },
      get length() { return Object.keys(mem).length; }
    }
  });
})();

var assert = require('node:assert/strict');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '所有脚本须按 index.html 顺序加载成功');

var E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore, EV = ST.view.events;
var PUN = ST.svc.punish, PR = ST.svc.promote, R = ST.svc.rest, SAVE = ST.rt.save;
assert.ok(EV && EV.autoPlay, 'view-events.autoPlay 须可用（真实玩家办件入口）');
assert.ok(MC && MC.attentionState && MC.requiredBlocking && MC.profileForState,
  'matter-core 注意力/必办闸/座位画像服务须可用');
assert.ok(SAVE && SAVE.slotWrite && SAVE.slotRead && SAVE.core2Problem,
  '存档服务（写读槽位 + core2 结构校验）须可用');

/* 座位画像：同一批种子跑不同玩法，验机制与玩法无关 */
var SEEDS = [78190, 20261213, 61120, 20380101];
var PROFILES = [
  { key: 'diligent-care', mode: 'good', offer: 'best', review: 'full', care: true },
  { key: 'normal-care', mode: 'mix', offer: 'rand', review: 'full', care: true },
  { key: 'lazy-neglect', mode: 'lazy', offer: 'worst', review: 'refuse', care: false }
];
var MAX_MONTHS = 36;
/* 亲办名额之外的量表：五本账（rep/sub/net/circle/risk）＋健康单账由新核心夹在 [0,100]；
   pol 是政绩累计账（求和值），不是 0-100 量表，单独按有限非负断言。 */
var GAUGE_ATTRS = ['rep', 'sub', 'net', 'circle', 'risk', 'health'];

var checks = 0;
function ok(cond, msg) { assert.ok(cond, msg); checks++; }

/* 存档快照：只取关键状态（整局含函数/缓存，深比对会被干扰） */
function snapState(s) {
  return {
    date: s.date, lv: s.lv, age: s.age, money: s.money, attrs: s.attrs,
    post: s.post, over: s.over || null,
    pendingOffer: s.pendingOffer || null, pendingReview: s.pendingReview || null,
    docs: (s.docs || []).length,
    core2: {
      schema: s.core2.schema, month: s.core2.month, attention: s.core2.attention,
      ledgers: s.core2.ledgers, matters: s.core2.matters.length,
      projects: s.core2.projects.map(function (p) {
        return { id: p.id, name: p.name, status: p.status, progress: p.progress };
      })
    }
  };
}

/* 事件实例里的亲办选项（personal=true 才是「亲自定案」，处置项不占名额） */
function personalIdx(inst) {
  for (var i = 0; i < (inst.opts || []).length; i++) if (inst.opts[i].personal) return i;
  return -1;
}

function run(seed, prof) {
  var tag = 'seed' + seed + '/' + prof.key;
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);

  /* 开局即由引擎生成玩家：核心 schema、座位画像、当月清单都在 */
  ok(!!s.core2 && s.core2.schema === 3, tag + ' 开局由引擎生成新核心（core2 schema3）');
  ok(!!s.post && !!s.post.title, tag + ' 开局岗位由引擎生成（择岗就位）');
  ok(!!MC.profileForState(s).id, tag + ' 引擎给出当月座位画像');
  ok(!!s.monthEvents && Array.isArray(s.monthEvents.items) && s.monthEvents.items.length > 0,
    tag + ' 开局月清单由引擎投放（非空）');

  var prevDate = s.date.y * 12 + s.date.m, prevLv = s.lv;
  var months = 0, endReason = null, incidentMonths = 0, promoRounds = 0, saveChecks = 0;

  for (var m = 0; m < MAX_MONTHS; m++) {
    if (s.over) { endReason = s.over.reason || (s.over.ending && s.over.ending.name) || 'over'; break; }
    var at = s.date.y + '-' + s.date.m;

    /* ① 待择岗：不择岗不放行 */
    var og = 0;
    while (s.pendingOffer && og++ < 5) {
      E.resolvePending(s, prof.offer);
    }
    ok(!s.pendingOffer, tag + '@' + at + ' 择岗闸：待择岗已清空（不择岗不放行）');

    /* ② 待审查：审查优先于突发 */
    if (s.pendingReview) {
      var rev = PUN.resolveReview(s, prof.review);
      ok(!!rev, tag + '@' + at + ' 审查闸：待审查可处置并给出结果');
    }
    ok(!s.pendingReview, tag + '@' + at + ' 审查闸：审查后无残留挂起');
    if (s.over) { endReason = s.over.reason || 'review-over'; break; }

    /* ③ 突发事项：独立通道，必须当场亲自处置，且不占亲办名额 */
    var attBeforeInc = MC.attentionState(s.core2).used;
    var incs = G.instances(s).filter(function (i) { return i.incident && !i.done; });
    incs.forEach(function (inst) {
      var idx = personalIdx(inst);
      if (idx < 0) return;
      var rec = G.resolve(s, inst.uid, idx);
      ok(!!rec, tag + '@' + at + ' 突发闸：突发事件可当场处置（' + inst.uid + '）');
    });
    if (incs.length) {
      incidentMonths++;
      var attAfterInc = MC.attentionState(s.core2).used;
      ok(attAfterInc === attBeforeInc, tag + '@' + at + ' 突发不占亲办名额（处置前后 used 不变）');
      var leftInc = G.instances(s).filter(function (i) { return i.incident && !i.done; });
      ok(leftInc.length === 0, tag + '@' + at + ' 突发处置后无残留（不挡其余事项）');
    }

    /* ④ 日常办件：走真实玩家入口，注意力名额制 */
    EV.autoPlay(s, prof.mode);
    var att = MC.attentionState(s.core2);
    ok(att.used <= att.budget, tag + '@' + at + ' 亲办名额不超支（used ' + att.used + ' ≤ budget ' + att.budget + '）');
    var doneCost = (s.monthEvents.done || []).reduce(function (a, r) { return a + (r.attentionCost || 0); }, 0);
    ok(doneCost === att.used, tag + '@' + at + ' 亲办计费与办件记录一致（名额账 = 各件耗额之和 ' + doneCost + '）');
    ok(MC.requiredBlocking(s.core2).length === 0, tag + '@' + at + ' 必办事项已亲自定案（不堵进月）');

    /* 健康经营：care 画像每月休整一次（rest 服务每月限量），健康不白嫖 */
    if (prof.care && R && R.can) {
      var restKey = s.attrs.health < 60 ? 'rest' : 'sportFree';
      var canRest = R.can(s, restKey);
      if (canRest && canRest.ok) {
        var h0 = s.attrs.health;
        R.apply(s, restKey);
        ok(typeof s.attrs.health === 'number' && s.attrs.health >= h0,
          tag + ' 休整后健康不降（健康经营机制）：' + restKey);
      }
    }

    /* ⑤ 自主晋升：条件满足才申请，走真实考察链 */
    var ca = PR.canApply(s);
    ok(!!ca && Array.isArray(ca.items) && ca.items.length > 0, tag + '@' + at + ' 晋升闸：canApply 给出资格项清单');
    if (ca && ca.ok && !PUN.frozen(s)) {
      var pr = PR.tryPromote(s);
      ok(!!pr && typeof pr.called === 'boolean', tag + '@' + at + ' 晋升闸：tryPromote 给出是否发起考察的结论');
      if (pr && pr.called && pr.ok) {
        promoRounds++;
        var begun = E.beginPromotion(s, pr);
        if (begun && begun.pending) ok(!!s.pendingOffer, tag + '@' + at + ' 晋升闸：考察通过后挂出待择岗');
      }
    }

    /* ⑥ 进月 */
    var res = E.nextMonth(s);
    ok(!(res && res.blocked), tag + '@' + at + ' 进月不被必办堵门');
    if (s.over) { endReason = s.over.reason || 'next-month-over'; break; }
    var nowDate = s.date.y * 12 + s.date.m;
    ok(nowDate === prevDate + 1, tag + '@' + at + ' 日期单调递增（' + prevDate + '→' + nowDate + '）');
    prevDate = nowDate;
    months++;

    /* 体检：属性区间 / 金钱 / 职级 */
    GAUGE_ATTRS.forEach(function (k) {
      var v = s.attrs[k];
      ok(typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100,
        tag + '@' + at + ' 属性 ' + k + ' 恒在 [0,100]（' + v + '）');
    });
    ok(Number.isFinite(s.attrs.pol) && s.attrs.pol >= 0,
      tag + '@' + at + ' 政绩累计 pol 有限且非负（累计账非 0-100 量表）');
    ok(Number.isFinite(s.money), tag + '@' + at + ' money 有限');
    ok(s.lv >= prevLv, tag + '@' + at + ' 职级非减（' + prevLv + '→' + s.lv + '）');
    prevLv = s.lv;

    /* ⑦ 存档往返：JSON 往返 + 真实存档槽位写读 */
    var snap = snapState(s);
    var text = JSON.stringify(snap);
    var back = JSON.parse(text);
    assert.deepEqual(back, snap, tag + '@' + at + ' 存档往返关键状态一致');
    checks++;
    ok(back.lv === s.lv && back.date.y === s.date.y && back.date.m === s.date.m &&
      back.money === s.money && back.attrs.health === s.attrs.health &&
      back.core2.month === s.core2.month && back.core2.matters === s.core2.matters.length &&
      back.core2.projects.length === s.core2.projects.length,
      tag + '@' + at + ' 存档往返后关键状态不丢（职级/日期/金钱/健康/核心月份/事项数/项目数）');

    if (m === 0 || m === MAX_MONTHS - 1) {
      var wrote = SAVE.slotWrite(s, 0);
      ok(wrote === true, tag + '@' + at + ' 存档槽位写入成功');
      var loaded = SAVE.slotRead(0);
      ok(!!loaded, tag + '@' + at + ' 存档槽位读回成功');
      if (loaded) {
        ok(loaded.lv === s.lv && loaded.date && loaded.date.y === s.date.y && loaded.date.m === s.date.m &&
          loaded.core2 && loaded.core2.month === s.core2.month &&
          loaded.core2.matters.length === s.core2.matters.length,
          tag + '@' + at + ' 存档槽位往返后职级/日期/事项数不丢');
        ok(SAVE.core2Problem(loaded) === null, tag + '@' + at + ' 读回存档的 core2 结构校验通过');
      }
      saveChecks++;
    }
  }

  return { tag: tag, months: months, end: endReason, lv: s.lv,
    health: Math.round(s.attrs.health), risk: Math.round(s.attrs.risk),
    money: Math.round(s.money), incidentMonths: incidentMonths,
    promoRounds: promoRounds, saveChecks: saveChecks,
    profileId: MC.profileForState(s).id };
}

function main() {
  var runs = [];
  SEEDS.forEach(function (seed) {
    PROFILES.forEach(function (prof) { runs.push(run(seed, prof)); });
  });

  console.log('===== 新架构真实玩家行为链（' + runs.length + ' 局 × 最多 ' + MAX_MONTHS + ' 月）=====');
  runs.forEach(function (r) {
    console.log('  ' + r.tag.padEnd(26) + ' 月=' + String(r.months).padStart(2) +
      ' lv=' + r.lv + ' 画像=' + r.profileId +
      ' 健康=' + String(r.health).padStart(3) + ' 风险=' + String(r.risk).padStart(3) +
      ' 钱=' + String(r.money).padStart(7) +
      ' 突发月=' + r.incidentMonths + ' 晋升轮=' + r.promoRounds +
      (r.end ? ' 终局=' + r.end : ''));
  });

  /* 汇总层面的可证伪断言 */
  ok(runs.length >= 9, '行为链覆盖：至少 9 局（≥3 种子 × 3 玩法）');
  ok(runs.every(function (r) { return r.months >= 12; }),
    '每局至少推进 12 个月（新引擎能连续跑满一轮年）');
  ok(runs.some(function (r) { return r.incidentMonths > 0; }),
    '至少有一局遇到突发事件（突发通道确实会触发）');
  ok(runs.some(function (r) { return r.promoRounds > 0; }),
    '至少有一局发起过晋升考察（自主晋升闸确实会走到）');
  ok(runs.every(function (r) { return r.saveChecks > 0; }),
    '每局都做过存档槽位写读往返');
}

try { main(); }
catch (err) {
  console.error('FAIL：' + ((err && err.message) || err));
  if (err && err.stack) console.error(err.stack.split('\n').slice(0, 6).join('\n'));
  process.exit(1);
}
console.log(checks + '/' + checks + ' PASS：新架构玩家行为链（择岗/审查/突发不占名额/注意力名额制办件/必办堵门/自主晋升/进月/存档往返）');
process.exit(0);
