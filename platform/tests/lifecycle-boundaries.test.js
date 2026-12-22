'use strict';
/* R1 回归进默认套件（2026-12-22）——两条原崩溃/脱节路径必须在平台验收里跑得到。
 *
 *  ① 副国级（lv11）任期届满 + 绩效不合格 → 边缘化平调（marginal）：
 *     applyOutcome 曾引用未定义 pr 抛 ReferenceError，且抛在日期已推进、core 未推进之间；
 *     现走完整人事窗，不抛错、落平级轮岗待择岗、月报留痕。
 *  ② 人事窗抛错时 nextMonth 同成功兜底：日历与 core 月份仍同月推进，
 *     月报留痕、新月供给照常投放。
 *
 * 原用例在 _dev/lifecycle-boundaries-test.js 里保留不动；本文件只把这两条搬进
 * platform/scripts/run-tests.js 的 RUN_LIST，夹具与断言同源（_dev/_loadbrowser +
 * _dev/_office-fixture），断言未削弱、nextMonth 仍只调用一次。
 *
 * 用法：由 platform/scripts/run-tests.js 调用 run()，返回 [{name, ok, error}]。
 */
const path = require('path');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '../..');

function run() {
  const out = [];
  const t = (name, fn) => {
    try { fn(); out.push({ name: name, ok: true, error: '' }); }
    catch (e) { out.push({ name: name, ok: false, error: String((e && e.message) || e) }); }
  };

  /* 按 index.html 的真实 <script> 顺序加载（与 _dev 原用例同一加载器）；
   * boot.js 需要 DOM，Node 下加载失败属预期，不影响本套件用到的引擎与晋升服务。 */
  const loaded = require(path.join(ROOT, '_dev', '_loadbrowser.js'))();
  const ST = loaded.ST;
  const make = require(path.join(ROOT, '_dev', '_office-fixture.js'))(ST);
  const E = ST.rt.engine, PR = ST.svc.promote;

  function time(s, y, m) {
    s.date = { y, m }; s.stats.months = (y - 1) * 12 + m - 1;
    s.age = 22 + y - 1;
    return s;
  }
  function qualified() {
    const s = time(make('fin', 'C'), 11, 6);
    s.lastPromoMonth = s.lastMoveMonth = 0;
    s.lvYears = s.postYears = E.getTenure(s, 'rank');
    s.polLedger = [{ y: 1, amount: 100000, decayExempt: true }];
    s.perf = { year: 10, score: 100, band: 'excellent' };
    s.attrs.health = 90;
    return s;
  }

  t('R1 前置：引擎人事窗与晋升服务按浏览器顺序加载就位', () => {
    assert.ok(ST && ST.rt && E && typeof E.personnelWindow === 'function', '引擎人事窗未就位');
    assert.ok(PR && typeof PR.flatRules === 'function' && typeof PR.windowChance === 'function',
      '晋升服务 flatRules/windowChance 未就位');
  });

  /* ① 外部分析 R1 回归：副国级（lv11）任期届满 + 绩效不合格 → marginal，
   * 真实落岗状态改到副国级座位走完整人事窗。 */
  const seniorMarginal = qualified();
  seniorMarginal.lv = 11;
  seniorMarginal.post.band = 'central'; seniorMarginal.post.kind = 'deputy';
  seniorMarginal.post.title = '副总理'; seniorMarginal.post.sys = 'gov';
  seniorMarginal.post.idle = false;
  seniorMarginal.age = 52; seniorMarginal.attrs.health = 90; seniorMarginal.attrs.sub = 70;
  seniorMarginal.lastMoveMonth = seniorMarginal.stats.months - 72;
  seniorMarginal.lastPromoMonth = seniorMarginal.stats.months;
  seniorMarginal.perf = { year: 10, score: 30, band: 'fail' };
  seniorMarginal.pendingOffer = null; seniorMarginal._pwAttempts = 0;
  let seniorWindow = null;

  t('R1-① lv11 任期届满绩效不合格判边缘化平调', () => {
    assert.deepStrictEqual(PR.flatRules(seniorMarginal).kind, 'marginal',
      'lv11 任期届满绩效不合格判边缘化平调');
  });
  t('R1-① lv11 marginal 人事窗不抛错且未晋升', () => {
    seniorWindow = E.personnelWindow(seniorMarginal);
    assert.deepStrictEqual(seniorWindow.promoted, false, 'lv11 marginal 人事窗不抛错且未晋升');
  });
  t('R1-① lv11 marginal 落平级轮岗待择岗', () => {
    assert.ok(seniorMarginal.pendingOffer && seniorMarginal.pendingOffer.type === 'rotate' &&
      seniorMarginal.pendingOffer.list.length > 0, 'lv11 marginal 落平级轮岗待择岗');
  });
  t('R1-① lv11 marginal 月报留同级分工调整日志', () => {
    assert.ok(seniorWindow && Array.isArray(seniorWindow.log) &&
      seniorWindow.log.some(line => line.includes('同级分工调整')),
      'lv11 marginal 月报留同级分工调整日志');
  });

  /* ② nextMonth 同成功兜底：人事窗抛错时日期与 core 仍同月推进（只跑一次进月）。 */
  const guardState = qualified();
  guardState.date = { y: 11, m: 5 };
  guardState.pendingOffer = null; guardState._pwAttempts = 0;
  const coreMonthBefore = guardState.core2.month;
  const realWindow = E.personnelWindow, realChance = PR.windowChance;
  let guardRes = null;

  t('R1-② 人事窗抛错时 nextMonth 仍走同成功兜底并返回月报', () => {
    try {
      PR.windowChance = () => ({ p: 1 });
      E.personnelWindow = () => { throw new Error('模拟人事窗异常'); };
      guardRes = E.nextMonth(guardState);
    } finally { E.personnelWindow = realWindow; PR.windowChance = realChance; }
    assert.ok(guardRes && Array.isArray(guardRes.log), 'nextMonth 仍返回月报');
  });
  t('R1-② 人事窗异常时日期照常推进', () => {
    assert.deepStrictEqual(guardState.date.m, 6, '人事窗异常时日期照常推进');
  });
  t('R1-② 人事窗异常时 core 同步推进不脱节', () => {
    assert.deepStrictEqual(guardState.core2.month, coreMonthBefore + 1,
      '人事窗异常时 core 同步推进不脱节');
  });
  t('R1-② 人事窗异常进月报留痕', () => {
    assert.ok(guardRes.log.some(line => line.includes('人事调整本月未完成')),
      '人事窗异常进月报留痕');
  });
  t('R1-② 人事窗异常时新月供给照常投放', () => {
    assert.ok(guardState.monthEvents && guardState.monthEvents.coreMonth === guardState.core2.month,
      '人事窗异常时新月供给照常投放');
  });

  return out;
}

module.exports = { run };
