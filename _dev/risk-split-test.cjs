'use strict';
/* ============================================================================
 * _dev/risk-split-test.cjs —— D 工程验收探针：net(声望)/circle(圈子) 拆分
 * ----------------------------------------------------------------------------
 * ① 全 great 24 个月：低圈子（开局 10~15 < circleFrom=20）下风险基线不抬，
 *    风险只被漂移拉向 rBase=base，不得失控上行（≤ base+1.5）。
 * ② 全 pass 24 个月：圈子持续上涨（settle pass 档 circle+1.2/件）、风险上行
 *    （「按惯例办」年流量约 +3.6）。
 * ③ 突变：circle 拉满 100 → rBase = base + 80×circleDrag = 58，单月漂移量
 *    与公式一致；配置倒挡（circleDrag≤0）被自检咬住。
 * ④ 老档兼容：net=60、无 circle 的老档读入后 circle=60（原人脉语义平移）。
 * 跑：node _dev/risk-split-test.cjs
 * ========================================================================== */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
global.window = global;
/* node 无 localStorage，先装垫片（save.js 依赖） */
var LS = {};
global.localStorage = {
  getItem: function (k) { return k in LS ? LS[k] : null; },
  setItem: function (k, v) { LS[k] = String(v); },
  removeItem: function (k) { delete LS[k]; },
  clear: function () { LS = {}; },
  key: function (i) { return Object.keys(LS)[i] || null; },
  get length() { return Object.keys(LS).length; }
};
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
if (loaded.bad.length) { console.error('LOAD BAD:', loaded.bad); process.exit(1); }
var E = ST.rt.engine, EV = ST.view.events, R = ST.svc.rest, PR = ST.svc.promote, PUN = ST.svc.punish;
var S = ST.rt.save;
var RK = ST.cfg.effect.risk;

var OK = 0, FAIL = 0, ISSUE = [];
function assert(cond, tag) {
  if (cond) { OK++; console.log('  ✓ ' + tag); }
  else { FAIL++; ISSUE.push(tag); console.log('  ✗ ' + tag); }
}

/* 按指定档位办完本月事件（incidents 优先，缺档取最近档） */
var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
function stepMonth(s, tierName) {
  EV.autoPick(s, 'mix');
  if (s.pendingReview) PUN.resolveReview(s, 'partial');
  var list = ST.svc.gen.instances(s).sort(function (a, b) {
    return (b.incident ? 1 : 0) - (a.incident ? 1 : 0);
  });
  list.forEach(function (ev) {
    if (ev.done || ev.incident !== true && ST.svc.gen.slotsLeft(s) <= 0) return;
    var opts = ev.opts || [];
    if (!opts.length) return;
    var pick = null, i;
    for (i = 0; i < opts.length; i++) if (opts[i].tier === tierName) { pick = opts[i]; break; }
    if (!pick) {
      var best = null;
      opts.forEach(function (o) {
        var d = Math.abs((TIER[o.tier] != null ? TIER[o.tier] : 0) - TIER[tierName]);
        var t = TIER[o.tier] != null ? TIER[o.tier] : 0;
        /* 同距取最高档：great 缺档时取 good 而非 pass（两者同为距 1） */
        if (!best || d < best.d || (d === best.d && t > best.t)) best = { o: o, d: d, t: t };
      });
      pick = best && best.o;
    }
    if (pick) {
      var idx = opts.indexOf(pick);
      if (idx >= 0) ST.svc.gen.resolve(s, ev.uid, idx);
    }
  });
  if (R && R.can) {
    if (s.attrs.health < 55 && R.can(s, 'rest')) R.apply(s, 'rest');
    else if (R.can(s, 'sportFree')) R.apply(s, 'sportFree');
  }
  E.nextMonth(s);
}

function newRun(seed) {
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  return s;
}

console.log('===== D 工程验收探针：声望/圈子拆分 =====');
console.log('配置：base=' + RK.base + ' circleFrom=' + RK.circleFrom +
  ' circleDrag=' + RK.circleDrag + ' init=' + RK.init + ' driftPull=' + RK.driftPull);

/* ---------- ① 全 great 24 个月：较真不涨圈子、风险不堆积 ---------- */
console.log('\n[①] 全 great 24 个月（great 档 circle 授予为 0，风险只随基线漂移）');
(function () {
  var s = newRun(910001);
  var r0 = s.attrs.risk, c0 = s.attrs.circle;
  for (var m = 0; m < 24 && !s.over; m++) stepMonth(s, 'great');
  var rEnd = s.attrs.risk, cEnd = s.attrs.circle;
  /* 纯回归上限：c0 + (60−c0)×(1−0.98^24)，great 无授予时 circle 不得越过 */
  var regCeil = c0 + (E.NEUTRAL_ATTR - c0) * (1 - Math.pow(0.98, 24)) + 0.5;
  var rBaseEnd = RK.base + Math.max(0, cEnd - RK.circleFrom) * RK.circleDrag;
  console.log('  circle ' + c0 + '→' + cEnd + '（回归上限 ' + regCeil.toFixed(1) +
    '），risk ' + r0 + '→' + rEnd + '（基线 ' + rBaseEnd.toFixed(1) + '）');
  assert(cEnd <= regCeil, '①a great 无圈子授予（≤ 回归上限 ' + regCeil.toFixed(1) + '），实际 ' + cEnd);
  assert(rEnd <= rBaseEnd + 1.5, '①b 风险不越过基线+1.5（≤ ' + (rBaseEnd + 1.5).toFixed(1) +
    '），实际 ' + rEnd);
})();

/* ---------- ② 全 pass 24 个月：圈子上涨、风险上行 ---------- */
console.log('\n[②] 全 pass 24 个月（按惯例办：圈子涨、风险堆）');
(function () {
  var s = newRun(910002);
  var r0 = s.attrs.risk, c0 = s.attrs.circle;
  for (var m = 0; m < 24 && !s.over; m++) stepMonth(s, 'pass');
  var rEnd = s.attrs.risk, cEnd = s.attrs.circle;
  console.log('  circle ' + c0 + '→' + cEnd + '，risk ' + r0 + '→' + rEnd);
  assert(cEnd > c0 + 10, '②a 圈子显著上涨（+' + (cEnd - c0).toFixed(1) + '）');
  assert(rEnd > r0 + 1, '②b 风险上行（' + r0 + '→' + rEnd + '）');
})();

/* ---------- ③ 突变：圈子满格基线 + 配置倒挡自检 ---------- */
console.log('\n[③] 圈子拉满 → rBase = base + 80×drag；倒挡配置被自检咬住');
(function () {
  var s = newRun(910003);
  s.attrs.circle = 100;
  s.attrs.risk = RK.base;                 /* 从基线起步观察漂移方向 */
  var rBase = RK.base + Math.max(0, 100 - RK.circleFrom) * RK.circleDrag;
  var expected = RK.base + (rBase - RK.base) * RK.driftPull;
  E.nextMonth(s);
  console.log('  rBase(期望)=' + rBase.toFixed(1) + '，单月漂移期望 ' + expected.toFixed(2) +
    '，实际 risk=' + s.attrs.risk);
  assert(Math.abs(s.attrs.risk - expected) < 0.05, '③a 满圈子单月漂移符合公式（期望 ' +
    expected.toFixed(2) + '，实际 ' + s.attrs.risk + '）');
  assert(rBase >= 45 && rBase <= 75, '③b 满圈子基线在 45~75（实际 ' + rBase.toFixed(1) + '）');
  /* 倒挡自检：circleDrag 非正必须被咬住 */
  var keep = ST.cfg.effect.risk.circleDrag;
  ST.cfg.effect.risk.circleDrag = -0.5;
  var errs = ST.cfg._check.effect();
  ST.cfg.effect.risk.circleDrag = keep;
  assert(errs && errs.some(function (x) { return x.indexOf('circleDrag') >= 0; }),
    '③c circleDrag 倒挡被自检咬住（' + (errs.length ? errs[0].slice(0, 30) + '…' : '未咬住') + '）');
  assert(ST.cfg._check.effect().length === 0, '③d 还原后自检全绿');
})();

/* ---------- ④ 老档：net=60 无 circle → 读入 circle=60 ---------- */
console.log('\n[④] 老档兼容：net=60、无 circle，读档后 circle=60');
(function () {
  var s = newRun(910004);
  delete s.attrs.circle;
  s.attrs.net = 60;
  S.slotWrite(s, 5);
  var back = S.slotRead(5);
  assert(!!back, '④a 老档可读入（校验未拦）');
  if (back) {
    assert(back.attrs.circle === 60, '④b circle 继承 net 原值 60（实际 ' + back.attrs.circle + '）');
    assert(back.attrs.net === 60, '④c net 保留为声望 60（实际 ' + back.attrs.net + '）');
  }
  S.slotRemove(5);
})();

console.log('\n===== 结果：' + OK + ' 通过 / ' + FAIL + ' 失败 =====');
if (FAIL) { ISSUE.forEach(function (t) { console.log('  失败项：' + t); }); process.exit(1); }
console.log('D 工程探针全绿。');
