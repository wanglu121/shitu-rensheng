#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/reqtest.js —— 必办优先与亲办名额回归（新架构）
 * ----------------------------------------------------------------------------
 * 旧口径（恶化接续、每月八件、四个办理名额）随旧供给引擎退役，本测试不再
 * 引用 s.pool / G.deriveAtOf / G.deriveOdds / G.markDone。新架构里真实存在
 * 的机制是：
 *   1. 必办事项（inst.required 且非突发）不能交办、不能暂缓——只有亲办定案
 *      一条路：处置项为空，MC.disposeMatter 直接回 'required-not-disposable'；
 *   2. 必办未亲自定案 → MC.requiredBlocking(core) 非空 → 引擎拒绝进下月
 *      （日历、新核心月份、当月供给全部原地不动），回执指名必办事项；
 *   3. 必办亲自定案后堵门解除，下月正常推进；且必办不占亲办名额
 *      （attentionUsed 不增），普通事项办理顺序也不被必办锁死；
 *   4. 亲办名额按件扣减：普通事项亲办逐件减余量，满额后该事项亲办选项
 *      available=false 并被 G.resolve 拒绝，但交办/暂缓仍可选（不占名额）；
 *   5. G.slotsLeft(s) 等于未办实例数，每办一件减 1。
 * 玩家与岗位一律由引擎生成：E.newRun + entry.accept，事项全部由新核心供给。
 *
 * 用法：node _dev/reqtest.js
 * ========================================================================== */

var assert = require('node:assert/strict');

var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); checks++; }

/* 引擎在自动游玩中会自然派生必办（恶化候选），这几个种子在 18 个月内都能遇到。 */
/* 2026-12-24 纵向组织空缺件占一格后供给构成变化，31689 不再在
 * 18 个月内派生必办（机制未坏，其余种子照常派生），换 1037。 */
/* 2026-12-24 15线场景库接线后供给构成变化，55446 不再派生必办，换 3。 */
var SEEDS = [7932, 23770, 1037, 3];
var NMONTHS = 18;

function run() {
  var loaded = require('./_loadbrowser.js')({ skipBoot: true });
  var ST = loaded.ST;
  ok(ST && ST.svc && ST.svc.gen && ST.svc.matterCore, '新核心与供给入口已就位');
  eq(loaded.bad, [], '真实脚本顺序加载无错误（skipBoot 跳过 DOM 启动器）');
  eq(typeof ST.svc.gen.markDone, 'undefined', '旧引擎的 markDone 已退役');
  eq(typeof ST.svc.gen.deriveAtOf, 'undefined', '旧引擎的 deriveAtOf 已退役');
  eq(typeof ST.svc.gen.SLOTS, 'undefined', '旧供给引擎的 SLOTS 常量已退役');

  var E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore;

  function newRun(seed) {
    var s = E.newRun(seed);
    ST.svc.entry.accept(s);
    if (!s.monthEvents || !s.monthEvents.items) G.monthly(s);
    return s;
  }
  /* 找引擎自己派生出来的必办事项：逐月推进，直到当月出现必办。 */
  function runToRequired(seed) {
    var s = newRun(seed);
    for (var m = 0; m < NMONTHS; m++) {
      if (!s.monthEvents || !s.monthEvents.items) G.monthly(s);
      if (MC.requiredBlocking(s.core2).length) return { s: s, month: m + 1 };
      ST.view.events.autoPlay(s, 'good');
      if (s.over) break;
      E.nextMonth(s);
    }
    return null;
  }

  var t0 = Date.now();
  var requiredFound = 0;

  /* ---------------- 一、必办优先：卡住进月，亲办定案后放行 ---------------- */
  SEEDS.forEach(function (seed) {
    var got = runToRequired(seed);
    ok(got, 'seed' + seed + '：18 个月内引擎派生出了必办事项');
    if (!got) return;
    requiredFound++;
    var s = got.s, at = 'seed' + seed + ' 第' + got.month + '月';
    var core = s.core2;
    var blocking = MC.requiredBlocking(core);
    var reqInst = G.instances(s).filter(function (x) { return x.required && !x.incident; })[0];
    ok(reqInst, at + '：必办事项出现在当月议程实例里');
    if (!reqInst) return;
    eq(blocking.length, 1, at + '：必办堵门只锁一件（每月至多派生一件）');
    eq(blocking[0].id, reqInst.matterId, at + '：堵门事项就是当月那件必办');
    ok(String(reqInst.title).indexOf('必办：') < 0 && String(reqInst.title).indexOf('暂缓后矛盾升级') < 0, at + '：必办标题去框架前缀只留事项名');
    ok(String(reqInst.body).indexOf('已多次催办') < 0 && String(reqInst.body).indexOf('处置失控：') < 0,
      at + '：必办正文不把违规方写成催办主体、不重复框架首句');
    ok(!reqInst.personalOpts.some(function (o) { return /验收|辟谣|窗口/.test(o.text) && /只批一半|分两期拨付/.test(o.text); }),
      at + '：非资金类资源选项不用批钱话术');

    /* 1. 必办不能交办、不能暂缓 */
    eq(reqInst.dispositionOpts.length, 0, at + '：必办事项没有交办/暂缓处置项，不能绕过亲办定案');
    eq(reqInst.opts.filter(function (o) { return o.core2Disposition; }).length, 0,
      at + '：必办事项的可选项里没有任何处置动作');
    var profile = MC.profileForState(s);
    var actions = MC.dispositionsForProfile(profile);
    ok(actions.length > 0, at + '：该座位画像本身有可选处置动作（用于验证必办被拒）');
    var matter = MC.findMatter(core, reqInst.matterId);
    var refused = MC.disposeMatter(core, matter, actions[0].action);
    eq(refused.ok, false, at + '：必办事项交办被新核心拒绝');
    eq(refused.error, 'required-not-disposable', at + '：拒绝理由是必办不可处置');

    /* 2. 必办亲办选项恒可选、且不占亲办名额 */
    ok(reqInst.personalOpts.length > 0, at + '：必办事项有亲办选项');
    ok(reqInst.personalOpts.every(function (o) { return o.available; }),
      at + '：必办亲办选项恒可选（不会被亲办名额挤掉）');
    eq(reqInst.attentionCost, 0, at + '：必办事项亲办成本为 0（不占本月亲办名额）');

    /* 3. 必办未定案 → 引擎拒绝进下月，日历与供给全部不动 */
    var y0 = s.date.y, m0 = s.date.m, cm0 = core.month, months0 = s.stats.months;
    var items0 = s.monthEvents.items.length;
    var res = E.nextMonth(s);
    eq(res.blocked, true, at + '：必办未亲自定案时引擎拒绝进下月');
    ok(res.required && res.required.length === 1 && res.required[0].id === reqInst.matterId,
      at + '：堵门回执指名是哪件必办');
    eq(s.date.y, y0, at + '：堵门时日历不前进');
    eq(s.date.m, m0, at + '：堵门时月份不前进');
    eq(core.month, cm0, at + '：堵门时新核心月份不前进');
    eq(s.stats.months, months0, at + '：堵门时已办月份计数不前进');
    eq(s.monthEvents.items.length, items0, at + '：堵门时当月供给不滚动');
    eq(MC.requiredBlocking(core).length, 1, at + '：堵门期间必办仍然挂着');

    /* 4. 必办不锁其余事项的办理顺序 */
    var ordinary = G.instances(s).filter(function (x) {
      return !x.briefing && !x.incident && !x.required && !x.done; })[0];
    ok(ordinary, at + '：当月还有普通事项可办');
    var usedBefore = MC.attentionState(core).used;
    var ordIdx = ordinary.personalOpts.findIndex(function (o) { return o.available; });
    var ordRec = G.resolve(s, ordinary.uid, ordIdx);
    ok(ordRec, at + '：必办挂账期间普通事项仍可照常亲办（不锁办理顺序）');
    eq(MC.attentionState(core).used, usedBefore + 1, at + '：普通事项亲办按件扣减亲办名额');
    eq(MC.requiredBlocking(core).length, 1, at + '：办完普通事项也不解除必办堵门');

    /* 5. 必办亲自定案 → 堵门解除，且不占亲办名额 */
    var usedBeforeReq = MC.attentionState(core).used;
    var reqIdx = reqInst.personalOpts.findIndex(function (o) { return o.available; });
    var reqRec = G.resolve(s, reqInst.uid, reqIdx);
    ok(reqRec, at + '：必办亲办定案成功');
    eq(MC.attentionState(core).used, usedBeforeReq, at + '：必办定案不占亲办名额（attentionUsed 不增）');
    eq(MC.requiredBlocking(core).length, 0, at + '：必办定案后堵门解除');
    eq(MC.findMatter(core, reqInst.matterId).required, false,
      at + '：必办亲自定案后事项的必办标记解除（不再堵门）');
    var reqDone = G.byUid(s, reqInst.uid).done;
    ok(reqDone || G.byUid(s, reqInst.uid).status === 'awaiting_authorization',
      at + '：必办定案后事项已办结（或转入授权续办步，不算未办）');
    eq(G.slotsLeft(s), G.instances(s).filter(function (x) { return !x.done; }).length,
      at + '：slotsLeft 等于未办实例数');

    /* 6. 解堵后正常进月 */
    var res2 = E.nextMonth(s);
    eq(res2.blocked, undefined, at + '：堵门解除后引擎不再挡进月');
    eq(core.month, cm0 + 1, at + '：新核心月份前进一个月');
    eq(s.stats.months, months0 + 1, at + '：已办月份计数前进一个月');
  });

  /* ---------------- 二、亲办名额：逐件扣减、满额拒绝、处置不受限 ---------------- */
  var s2 = newRun(7932);
  var profile2 = MC.profileForState(s2);
  var att0 = MC.attentionState(s2.core2);
  eq(att0.budget, profile2.pickQuota, '亲办额度等于该座位画像档位配额（几选几）');
  ok(att0.budget > 0, '亲办额度为正（科员档 3 件）');
  var insts = G.instances(s2).filter(function (x) {
    return !x.briefing && !x.incident && !x.done; });
  var normal = insts.filter(function (x) {
    return x.status !== 'awaiting_authorization' &&
      x.personalOpts.some(function (o) { return o.attentionCost > 0; }); });
  ok(normal.length >= att0.budget + 1, '当月普通事项够填满亲办额度并留一件做靶子（' +
    normal.length + ' 件可用）');

  var target = normal[0];
  var fillers = normal.slice(1);
  var spent = 0;
  fillers.forEach(function (f) {
    var att = MC.attentionState(s2.core2);
    if (att.remaining <= 0) return;
    var idx = f.personalOpts.findIndex(function (o) { return o.available && o.attentionCost > 0; });
    if (idx < 0) return;
    var rec = G.resolve(s2, f.uid, idx);
    ok(rec, '填额：亲办 ' + f.uid + ' 成功');
    spent++;
    eq(MC.attentionState(s2.core2).remaining, att0.budget - spent,
      '每亲办一件，亲办余量减 1（第 ' + spent + ' 件）');
  });
  eq(MC.attentionState(s2.core2).remaining, 0, '亲办额度被填满（余量为 0）');

  /* 满额后：靶子事项的亲办选项全部不可选，引擎直接拒绝办理 */
  var tgt = G.byUid(s2, target.uid);
  ok(tgt.personalOpts.every(function (o) { return o.available === false; }),
    '亲办名额满后，普通事项的亲办选项 available 全部为 false');
  ok(tgt.personalOpts.every(function (o) { return String(o.text).indexOf('（本月亲办件数已满）') >= 0; }),
    '亲办名额满后，亲办选项文案标注「（本月亲办件数已满）」');
  var refusedNormal = G.resolve(s2, target.uid, 0);
  eq(refusedNormal, null, '亲办名额满时引擎拒绝办理该普通事项（G.resolve 返回 null）');
  eq(G.byUid(s2, target.uid).done, null, '被拒绝的普通事项仍未办理');
  eq(MC.attentionState(s2.core2).remaining, 0, '被拒绝的办理不占名额');

  /* 满额时处置（交办/暂缓）仍可选：处置不占亲办名额 */
  var disp = tgt.dispositionOpts[0];
  ok(disp && disp.available === true, '亲办名额满时，处置选项（交办/暂缓）仍可用');
  eq(disp.attentionCost, 0, '处置动作不占亲办名额');
  var dispRec = G.resolve(s2, target.uid, tgt.personalOpts.length);
  ok(dispRec, '亲办名额满时仍可交办该普通事项（处置不占名额）');
  eq(MC.attentionState(s2.core2).remaining, 0, '交办不改变亲办余量');

  /* slotsLeft 等于未办实例数，且逐件递减 */
  var left = G.slotsLeft(s2);
  eq(left, G.instances(s2).filter(function (x) { return !x.done; }).length,
    'slotsLeft 等于未办实例数');
  var before = G.slotsLeft(s2);
  var any = G.instances(s2).filter(function (x) { return !x.done && !x.briefing; })[0];
  if (any) {
    var aidx = any.personalOpts.findIndex(function (o) { return o.available; });
    if (aidx >= 0) {
      G.resolve(s2, any.uid, aidx);
      eq(G.slotsLeft(s2), before - 1, '每办成一件，slotsLeft 减 1');
    }
  }

  var secs = ((Date.now() - t0) / 1000).toFixed(2);
  console.log('种子=' + JSON.stringify(SEEDS) + '  必办月命中=' + requiredFound +
    '  亲办额度=' + att0.budget + '（画像档位 ' + profile2.pickTier + '）  耗时 ' + secs + 's');
  console.log(checks + '/' + checks + ' PASS：必办必须亲办定案（不能交办暂缓、未定案卡月）＋ 亲办名额逐件扣减、满额拒绝普通亲办但交办仍可用 ＋ slotsLeft 等于未办实例数');
}

try {
  run();
} catch (e) {
  console.error('FAIL：' + (e && e.message ? e.message : e));
  process.exit(1);
}
process.exit(0);
