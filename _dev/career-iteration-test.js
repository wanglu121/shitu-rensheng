#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/career-iteration-test.js —— 生涯年度述职与存档兼容回归（新架构）
 * ----------------------------------------------------------------------------
 * 旧文件把已退役的 linkage / followQueue / 模板目录、跨月联动根事项、首环概率
 * 对照混在一起：ST.svc.linkage、ST.svc.template.checkAll、ST.content.templates、
 * G.FOLLOW_PROFILES、followQueue/followBacklog、G.deriveOdds、PL.CROSS_MONTH_BOOST
 * 等机制随旧供给引擎整体删除。本文件整段删除对应断言，不留空壳，只保留新架构
 * 里真实存在的部分：
 *   1. C.observe / C.diagnose 只读：观察同月防重、诊断不改状态、旧档（缺
 *      family 字段）诊断不补写家庭字段、引擎进月自动留痕当月资格；
 *   2. C.beginYear / C.finishYear 年度述职与冻结：真实年结生成年度报告，
 *      述职冻结当年事实（改现金与履历不改旧年报）、重复年结不覆盖历史、
 *      beginYear 草稿与已存年报互不影响；
 *   3. save.exportText / importText 往返：年度事实、诊断账、随机流、当月清单
 *      原样保留；旧档（删字段）仍可导入且不伪造数据；非法字段导入抛错且不
 *      覆盖旧档。
 * 玩家与岗位一律由引擎生成：E.newRun + entry.accept。
 *
 * 用法：node _dev/career-iteration-test.js
 * ========================================================================== */

/* node 里没有 localStorage（save.js 走 localStorage 落盘），先装一个桩。 */
(function () {
  var LS = {};
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true, writable: true,
    value: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(LS, k) ? LS[k] : null; },
      setItem: function (k, v) { LS[k] = String(v); },
      removeItem: function (k) { delete LS[k]; },
      clear: function () { LS = {}; },
      key: function (i) { return Object.keys(LS)[i] || null; },
      get length() { return Object.keys(LS).length; }
    }
  });
})();

var assert = require('node:assert/strict');

var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); checks++; }
function clone(x) { return JSON.parse(JSON.stringify(x)); }

var SEEDS = [631201, 20260712, 424242];
var NMONTHS = 24;

function run() {
  var loaded = require('./_loadbrowser.js')({ skipBoot: true });
  var ST = loaded.ST;
  ok(ST && ST.svc && ST.svc.career && ST.rt.save, '生涯服务与存档服务已就位');
  eq(loaded.bad, [], '真实脚本顺序加载无错误（skipBoot 跳过 DOM 启动器）');
  eq(typeof ST.content.all, 'undefined', '旧模板目录接口已退役（content.templates 空壳已删）');
  eq(typeof ST.svc.template.checkAll, 'undefined', '旧模板校验接口 checkAll 已退役');
  eq(typeof ST.svc.inst.authorized, 'undefined', '旧岗位授权接口 authorized 已退役');
  eq(typeof ST.svc.linkage, 'undefined', '旧联动服务 linkage 已退役');

  var E = ST.rt.engine, C = ST.svc.career, G = ST.svc.gen, PR = ST.svc.promote;
  var save = ST.rt.save;

  /* ---------------- 一、诊断只读：观察防重、诊断不改状态 ---------------- */
  var s = E.newRun(20260712);
  ST.svc.entry.accept(s);
  G.monthly(s);
  ST.svc.office.recordPost(s, true);
  eq(s.careerDiag, undefined, '开局还没有诊断账（未观察过）');
  C.observe(s);
  eq(s.careerDiag.months.length, 1, '观察一次记一行当月资格');
  eq(s.careerDiag.months[0].observed, true, '观察行标记为已观察');
  eq(s.careerDiag.months[0].y, s.date.y, '观察行记的是当年');
  eq(s.careerDiag.months[0].m, s.date.m, '观察行记的是当月');
  ok(Array.isArray(s.careerDiag.months[0].blockers), '观察行记录资格缺口清单');

  var snapshot = JSON.stringify(s);
  for (var n = 0; n < 10; n++) C.diagnose(s);
  eq(JSON.stringify(s), snapshot, '重复读诊断纯只读：不推进随机流、不改任何状态');
  C.observe(s);
  eq(JSON.stringify(s), snapshot, '同月重复观察防重：不重复计数、不改状态');

  /* 引擎进月自动留痕：刚结束那个月补一行，当月还没过完不新增。 */
  E.nextMonth(s);
  eq(s.careerDiag.months.length, 1, '进月后仍是原来那一行（刚结束的月份已观察过）');
  eq(s.careerDiag.months[0].m, 1, '已观察的行仍指向原来那个月');
  E.nextMonth(s);
  eq(s.careerDiag.months.length, 2, '再进一月，引擎为新结束的月份补一行观察');
  eq(s.careerDiag.months[1].m, 2, '新增观察行记的是刚结束的那个月');

  var observed = s.careerDiag.months.filter(function (x) { return x.observed && x.y === s.date.y; });
  var diag = C.diagnose(s);
  eq(diag.months, observed.length, '诊断统计的观察月数与实际观察行一致');
  eq(typeof diag.current, 'string', '诊断给出当前资格口径说明');
  ok(diag.blockers && typeof diag.blockers === 'object', '诊断统计资格缺口分布');

  /* 旧档缺家庭字段：诊断只读，不补写。 */
  var legacy = clone(s);
  delete legacy.family;
  var legacyText = JSON.stringify(legacy);
  C.diagnose(legacy);
  eq(JSON.stringify(legacy), legacyText, '读旧档诊断不补写家庭字段（旧档保持原样）');

  /* 真实尝试留档：资格不符时留痕但不冒充考察。 */
  var attempt = PR.tryPromote(s);
  eq(s.careerDiag.attempts.length, 1, '真实尝试在诊断账里留档');
  eq(C.diagnose(s).orgAttempts + C.diagnose(s).ownAttempts, attempt.called ? 1 : 0,
    '不满足条件的调用不冒充考察次数');
  eq(s.careerDiag.attempts[0].called, attempt.called, '留档记录如实写明是否发起考察');

  /* ---------------- 二、年度述职：真实年结、冻结、幂等 ---------------- */
  var lives = SEEDS.map(function (seed) {
    var live = E.newRun(seed);
    ST.svc.entry.accept(live);
    for (var n2 = 0; n2 < NMONTHS && !live.over; n2++) {
      if (live.pendingReview) ST.svc.punish.resolveReview(live, 'full');
      if (live.pendingOffer) ST.svc.offers.apply(live, 0);
      ST.view.events.autoPlay(live, 'good');
      E.nextMonth(live);
    }
    return live;
  });

  lives.forEach(function (live, idx) {
    var at = 'seed' + SEEDS[idx];
    var reports = live.annualReports || [];
    eq(reports.length, Math.floor(live.stats.months / 12),
      at + '：每个走完的年度存一份述职');
    ok(reports.length >= 1, at + '：至少跑完一个完整年度');
    reports.forEach(function (rep) {
      var yr = at + ' 第' + rep.year + '年度述职';
      eq(rep.diagnosis.months, 12, yr + '：诊断记满十二个实际月份');
      ok(rep.keyItems.length > 0, yr + '：含真实办理记录');
      ok(rep.duties.count > 0, yr + '：办理件数来自真实办理日志');
      ok(rep.posts.length > 0, yr + '：含当年任职记录');
      eq(rep.perf.score, live.perfLog[rep.year - 1].score, yr + '：述职考核与实际年结一致');
      eq(rep.cash, rep.cashAfterSubsidy, yr + '：年末现金口径为年终补贴入账后余额');
      eq(rep.cashBasis, 'after-subsidy', yr + '：现金口径标记正确');
    });

    /* 冻结：改未来的现金与履历，旧年报一字不动。 */
    var history = clone(reports);
    var firstCash = reports[0].cash;
    live.money += 12345;
    if (live.cvLog[0]) live.cvLog[0].outcome = '未来变化';
    eq(live.annualReports, history, at + '：现金和后续结果变化不改旧年度事实');
    eq(history[0].cash, firstCash, at + '：旧年现金不含未来收入');

    /* beginYear 草稿是副本，改草稿不改已存年报；finishYear 同年不重复入账。 */
    var draft = C.beginYear(live, reports[0].year);
    ok(draft && draft.year === reports[0].year, at + '：beginYear 能重建当年述职草稿');
    draft.cash = -1;
    draft.year = 999;
    eq(live.annualReports[0].cash, firstCash, at + '：beginYear 草稿是副本，改草稿不改已存年报');
    var before = live.annualReports.length;
    C.finishYear(live, C.beginYear(live, reports[0].year), live.perfLog[0], null, 0);
    eq(live.annualReports.length, before, at + '：重复年结不覆盖历史年报');
    eq(live.annualReports[0].year, reports[0].year, at + '：重复年结后旧年报仍在');
  });

  /* ---------------- 三、存档往返：年度事实/诊断账/随机流/当月清单不丢 ---------------- */
  var live = lives[0];
  ok(save.slotWrite(live, 0), '真实状态能写进手动槽位');
  ok(save.importText(save.exportText(live), 1), '导出文本能导回槽位');
  var restored = save.slotRead(1);
  ok(restored, '槽位能读回来');
  eq(restored.annualReports, live.annualReports, '读档保留年度事实');
  eq(restored.careerDiag, live.careerDiag, '读档保留诊断账');
  eq(restored.rng, live.rng, '读档不重抽（随机流原样保留）');
  eq(restored.monthEvents, clone(live.monthEvents), '读档保持当月清单');

  /* 旧档（删字段）仍可导入，且不伪造不存在的数据。 */
  var old = clone(live);
  delete old.careerDiag;
  delete old.annualReports;
  ok(save.importText(save.exportText(old), 2), '缺诊断账与年度述职的旧档仍可导入');
  var oldRestored = save.slotRead(2);
  eq(oldRestored.annualReports, undefined, '旧档不伪造年度述职');
  eq(oldRestored.careerDiag, undefined, '旧档不伪造诊断账');

  /* 非法字段导入抛错，且不覆盖已存的合法档。 */
  var badInputs = [
    ['诊断月行资格缺口字段类型错', function (x) { x.careerDiag.months[0].blockers = {}; }],
    ['诊断尝试集合类型错', function (x) { x.careerDiag.attempts = {}; }],
    ['年度述职考核字段缺失', function (x) { x.annualReports[0].perf = null; }],
    ['年度述职项目集合类型错', function (x) { x.annualReports[0].projects = {}; }],
    ['年度述职诊断月数字段类型错', function (x) { x.annualReports[0].diagnosis.months = '12'; }]
  ];
  badInputs.forEach(function (pair) {
    var bad = clone(live);
    pair[1](bad);
    assert.throws(function () { save.importText(save.exportText(bad), 1); }, /存档/);
    checks++;
    eq(save.slotRead(1).annualReports, live.annualReports,
      '非法字段（' + pair[0] + '）导入被拒且不覆盖旧档');
  });

  console.log('种子=' + JSON.stringify(SEEDS) + '  结局=' +
    JSON.stringify(lives.map(function (x) { return (x.annualReports || []).length; })) +
    '  非法档用例=' + badInputs.length);
  console.log(checks + '/' + checks + ' PASS：诊断只读（观察防重、旧档不补写）＋ 年度述职冻结与年结幂等 ＋ 存档往返不丢年度事实/诊断账/随机流/当月清单、坏档抛错不覆盖');
}

try {
  run();
} catch (e) {
  console.error('FAIL：' + (e && e.message ? e.message : e));
  process.exit(1);
}
process.exit(0);
