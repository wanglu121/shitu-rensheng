#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/monththeme-test.js —— 月度形势（第四步：来源配额主题化）回归测试
 * ----------------------------------------------------------------------------
 * 断言：
 *   1. themeOf 确定性：同一存档同一月重复取值稳定；12 月固定「年底收官」。
 *   2. 配额接管：有主题的月份 srcCap 读主题表（含真 0）；无 s / 无主题回落常量。
 *   3. 行为回响：整月无民生卡 → peopleNeglect 累积；有民生卡 → 归零。
 *   4. 主题按月冻结：清单定稿后 peopleNeglect 更新不得反改本月主题
 *     （themeOf 优先读 monthEvents.themeId）——月中补池/断言期与生成期同主题。
 *   5. 总开关：THEMES_ON=false 时 themeOf 恒为 null，配额与定稿版逐字一致。
 *   6. 供给硬目标不被破坏：开主题后 30 种子 × 18 月仍每月 8 件（非突发月）。
 * 加载严格按 index.html 的 <script> 顺序（_loadbrowser.js），与真机同 RNG 流。
 * 用法：node _dev/monththeme-test.js
 * ========================================================================== */

var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.supply || !ST.svc.supply.themeOf) {
  console.error('加载失败：', LOADED.bad);
  process.exit(2);
}
var E = ST.rt.engine, EN = ST.svc.entry, SUP = ST.svc.supply, PL = ST.svc.pool;

var fails = [];
function ok(cond, msg) { if (!cond) fails.push(msg); }

/* ---- 1. themeOf 确定性 ---- */
var s1 = E.newRun(2026); EN.accept(s1);
var t1 = SUP.themeOf(s1), t2 = SUP.themeOf(s1);
ok(t1 && t2 && t1.id === t2.id, 'themeOf 同月重复取值应稳定');
ok(t1 && t1.quota && t1.quota.own != null, 'themeOf 应带配额表');
ok(SUP.THEMES[t1.id], 'themeOf 返回的主题必须在 THEMES 表内');
/* 12 月固定年底收官 */
var sDec = E.newRun(97); EN.accept(sDec);
sDec.date = { y: sDec.date.y, m: 12 };
ok(SUP.themeOf(sDec).id === 'yearEnd', '12 月应固定 yearEnd');
/* 主题分布：常规月应占大头（200 个月里 normal 最多） */
var dist = {};
for (var sd = 1; sd <= 20; sd++) {
  var ss = E.newRun(sd * 7919 + 13); EN.accept(ss);
  for (var mi = 0; mi < 10; mi++) {
    var th = SUP.themeOf(ss).id;
    dist[th] = (dist[th] || 0) + 1;
    E.nextMonth(ss);
  }
}
ok((dist.normal || 0) > (dist.bureauPush || 0) && (dist.normal || 0) > (dist.peopleFocus || 0),
  '常规月应占大头：' + JSON.stringify(dist));

/* ---- 2. 配额接管 ---- */
ok(PL.srcCap('bureau', 8) === 1, '无 s 时回落常量配额 bureau=1');
var sN = E.newRun(5); EN.accept(sN);
var thN = SUP.themeOf(sN);
ok(PL.srcCap('bureau', 8, sN) === Math.round(thN.quota.bureau * 8 / 8),
  '有 s 时 srcCap 读主题配额');
/* 真 0：民生集中月 bureau=0 → cap 0，不再被抬回 1 */
var sZero = E.newRun(5); EN.accept(sZero);
sZero.date = { y: sZero.date.y, m: 12 };   /* yearEnd 无 0 配额，改用直接构造 */
sZero.peopleNeglect = 6;                    /* 民生权重拉满便于抽样（不改变本断言） */
/* 直接断言主题表语义：quota 为 0 的来源 cap 必须是 0 */
(function () {
  var th = SUP.themeOf(sZero);
  ['own', 'cross', 'bureau', 'people'].forEach(function (k) {
    var cap = PL.srcCap(k, 8, sZero);
    ok(cap === th.quota[k], 'srcCap 应等于主题配额 ' + k + '（期望 ' + th.quota[k] + ' 实得 ' + cap + '）');
  });
  ok(PL.srcCap('key', 8, sZero) === Math.max(1, Math.ceil(8 / 3)), '非四类来源仍走默认上限');
})();

/* ---- 3. 行为回响 ---- */
var s3 = E.newRun(31); EN.accept(s3);
s3.peopleNeglect = 0;
SUP.noteMonthSources(s3, [{ tplId: 'x' }]);            /* 无民生卡（tplId 未知按非民生计） */
ok(s3.peopleNeglect === 1, '整月无民生卡应累积冷落计数');
SUP.noteMonthSources(s3, []);
ok(s3.peopleNeglect === 2, '继续无民生卡继续累积');
/* 有民生卡应归零：用真实模板找一张民生来源的 */
var peopleTpl = ST.content.templates.filter(function (t) {
  return PL.sourceOf(s3, t) === 'people';
})[0];
if (peopleTpl) {
  SUP.noteMonthSources(s3, [{ tplId: peopleTpl.id }]);
  ok(s3.peopleNeglect === 0, '办了民生卡应归零');
} else {
  ok(false, '找不到民生来源模板（内容层异常）');
}

/* ---- 4. 主题按月冻结 ----
 * 实测根因：bureauPush 月生成 3 张上级卡后，monthly 末尾 noteMonthSources
 * 把 peopleNeglect 归零，themeOf 重算翻成 normal（bureau 配额 3→1），
 * 月中补池与配额断言误报超限。冻结后 themeOf 优先读落盘的 themeId。 */
var sF = E.newRun(31001); EN.accept(sF);
sF.monthEvents = null; sF.pool = [];
for (var mf = 1; mf <= 3; mf++) {
  sF.date.m = mf;
  ST.svc.gen.monthly(sF);
  var stored = sF.monthEvents.themeId;
  /* 模拟月末行为回响把冷落计数改掉（无论归零还是累积） */
  sF.peopleNeglect = (sF.peopleNeglect || 0) === 0 ? 3 : 0;
  ok(SUP.themeOf(sF).id === stored,
    '主题按月冻结：' + mf + '月 定稿=' + stored + ' 冷落计数变更后重取=' + SUP.themeOf(sF).id);
  sF.monthEvents.done = sF.monthEvents.items.map(function (x) { return { uid: x.uid }; });
}
/* 落盘主题必须是合法主题 id */
ok(SUP.THEMES[sF.monthEvents.themeId], '落盘 themeId 必须在 THEMES 表内');

/* ---- 5. 总开关 ---- */
SUP.THEMES_ON = false;
ok(SUP.themeOf(s1) === null, '关闭后 themeOf 恒为 null');
ok(PL.srcCap('bureau', 8, s1) === 1, '关闭后 srcCap 回落常量配额');
SUP.THEMES_ON = true;
ok(SUP.themeOf(s1) !== null, '重新打开后恢复');

/* ---- 5. 供给硬目标：开主题后仍每月 8 件 ---- */
var minNonInc = 1e9, badMonths = 0;
for (var sd2 = 1; sd2 <= 30; sd2++) {
  var s5 = E.newRun(sd2 * 7919 + 13); EN.accept(s5);
  for (var m2 = 0; m2 < 18; m2++) {
    var items = (s5.monthEvents && s5.monthEvents.items) || [];
    var nonInc = items.filter(function (x) { return x && !x.incident; });
    if (items.length !== nonInc.length) { E.nextMonth(s5); continue; }  /* 突发月跳过 */
    if (nonInc.length < minNonInc) minNonInc = nonInc.length;
    if (nonInc.length !== 8) badMonths++;
    E.nextMonth(s5);
  }
}
ok(badMonths === 0, '开主题后非突发月仍须每月 8 件（最差 ' + minNonInc + '，异常月 ' + badMonths + '）');

if (fails.length) {
  console.error('FAIL monththeme-test');
  fails.forEach(function (m) { console.error('  ✗ ' + m); });
  process.exit(1);
}
console.log('PASS monththeme-test（月度形势：确定性/配额接管/行为回响/主题冻结/总开关/每月8件）');
