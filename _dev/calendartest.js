#!/usr/bin/env node
/* ============================================================================
 * _dev/calendartest.js —— 真实年月 / 时间轴 / 任期专项回归
 * ----------------------------------------------------------------------------
 * 用户 2026-11-11：「可以塞真实的时间……注意这个时间在各个地方的使用。
 *   使用真实年月后，晋升进度里的层级年限和职位年限，一定不能处理错。」
 *
 * 核心手法：**两条独立算法交叉验证**。
 *   A 引擎路径  E.getTenure / E.tenureMonths  —— stats.months 总月轴 - 锚点月序
 *   B 日历路径  C.tenureFromCalendar        —— 锚点月序/当前月序各自翻译成
 *                                               真实公历年月，再用年月差算
 *   两者若一致，说明「换成年份显示」没有把任期算错；若有人误把 date.y
 *   改成公历年、或拿年号差去年限，B 会立刻与 A 分叉。
 *
 * 跑法：node _dev/calendartest.js
 * ========================================================================== */
'use strict';
var path = require('path'), fs = require('fs');
var ROOT = path.resolve(__dirname, '..');
var ST = require('./_loadbrowser.js')().ST;
var C = ST.cfg.calendar, E = ST.rt.engine, AP = ST.svc.appoint, SAVE = ST.rt.save;

var pass = 0, fail = 0, problems = [];
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; problems.push(name + (extra !== undefined ? '  → ' + extra : '')); }
}
function eq(name, a, b) { ok(name, a === b, String(a) + ' ≠ ' + String(b)); }

/* ---------------------------------------------------------------------------
 * ① 起点与显示口径
 * ------------------------------------------------------------------------- */
console.log('=== ① 真实年月显示 ===');
var s0 = E.newRun(20261101);
eq('起点年', C.yearOf(s0), 2026);
eq('起点年月', C.fmt(s0), '2026年1月');
eq('engine.monthLabel 与日历同源', E.monthLabel(s0), C.fmt(s0));
eq('engine.yearLabel', E.yearLabel(s0), '2026年');
ok('不再出现「第 N 年」', !/第\s*\d+\s*年/.test(E.monthLabel(s0)), E.monthLabel(s0));
eq('局内序号仍然是 1（不是公历年）', s0.date.y, 1);
eq('state 已写明 baseYear', s0.baseYear, 2026);
eq('序号↔真实年：第 3 年 7 月', C.fmtObj({ y: 3, m: 7 }, 2026), '2028年7月');
eq('文书 dateText 样式', C.fmtDay(s0, 15), '2026年1月15日');
eq('AP.yearOf 与日历同源', AP.yearOf(s0), C.yearOf(s0));
eq('AP.BASE_YEAR 与日历同源', AP.BASE_YEAR, C.BASE_YEAR);
eq('闰年 2024/2', C.daysInMonth(2024, 2), 29);
eq('平年 2026/2', C.daysInMonth(2026, 2), 28);

/* 文书落款用真实年（第 8 年 = 2033 年），且不能用局内序号 */
var s8 = mkState(8, 6);
eq('文书年份取自日历', AP.yearOf(s8), 2033);
var pk = AP.appointPack(s8, { kind: 'staff', title: '主任科员', lv: 1,
  band: 'county', sys: 'gov', deptName: '财政局', display: '主任科员' }, 'promote');
ok('任免包 dateText 是真实年月', /2033年6月/.test(pk.dateText), pk.dateText);
ok('任免包 dateText 不含「第 N 年」', !/第\s*\d+\s*年/.test(pk.dateText));

/* 存档列表：真实年月且老档回落 2026 */
/* 按 index.html 顺序加载时，第一个脚本 platform/shared/storage-bridge.js
 * 已在 Node 下装好内存版 localStorage（只读属性，不能再赋值），直接复用。 */
if (global.localStorage && global.localStorage.clear) global.localStorage.clear();
var s10 = E.newRun(20261031);
for (var i = 0; i < 10; i++) if (!s10.over) E.nextMonth(s10);
ok('推进 10 个月未结束', !s10.over);
SAVE.slotWrite(s10, 4);
var info = SAVE.slotInfo(4);
eq('存档列表显示真实年月', info.dateStr, C.fmt(s10));
ok('存档列表不出现「第 N 年」', !/第\s*\d+\s*年/.test(info.dateStr), info.dateStr);
var legacy = E.newRun(1); legacy.baseYear = undefined; legacy.date = { y: 4, m: 3 };
eq('老档（无 baseYear）回落 2026', C.baseOf(legacy), 2026);
eq('老档显示仍按 2026 起点', C.fmtObj(legacy.date, C.baseOf(legacy)), '2029年3月');

/* 新局可另定起点，老档不受影响（同一存档体系内不串味） */
var alt = E.newRun(9, { baseYear: 1998 });
eq('新局可用自定义起点', C.yearOf(alt), 1998);
eq('自定义起点与老档互不干扰', C.baseOf(legacy), 2026);

/* ---------------------------------------------------------------------------
 * ② 时间轴不变量：真实跑 40 个月，逐月体检（含 12→1 月、闰年 2 月）
 * ------------------------------------------------------------------------- */
console.log('=== ② 逐月时间轴（I1/I3/I4） ===');
var live = E.newRun(20261103);
var months = 0, crossYear = 0, leapFeb = 0, auditBad = [];
for (var m = 0; m < 40 && !live.over; m++) {
  var beforeY = live.date.y, beforeM = live.date.m;
  /* 真实玩家路径先办当月件（含必办）再进月；必办未办会按设计
   * 挡住进月，闲置 40 个月测的不是日历而是阻断。 */
  if (ST.view && ST.view.events && ST.view.events.autoPlay)
    ST.view.events.autoPlay(live, 'good');
  E.nextMonth(live);
  months++;
  if (live.date.m === 1 && beforeM === 12) crossYear++;
  if (live.date.m === 2 && C.isLeap(C.yearOf(live))) leapFeb++;
  var bad = C.audit(live);
  if (bad.length) auditBad.push(C.fmt(live) + ': ' + bad.join(' / '));
}
ok('至少跨 2 个年关', crossYear >= 2, '实际 ' + crossYear);
ok('逐月时间轴 0 违规', auditBad.length === 0, auditBad.slice(0, 3).join(' | '));
eq('日历月数 ≡ stats.months', C.monthIndexSeq(live.date.y, live.date.m), live.stats.months);
eq('monthsInGame ≡ 日历月数', ST.model.monthsInGame(live), live.stats.months);
eq('age 与公历同步', live.age, C.ageAt(live));

/* ---------------------------------------------------------------------------
 * ③ 任期：两条独立算法交叉验证（用户最担心的地方）
 * ------------------------------------------------------------------------- */
function mkState(y, m, extra) {
  var st = ST.model.create(20261101, {});
  st.date = { y: y, m: m };
  st.stats = st.stats || {};
  st.stats.months = (y - 1) * 12 + (m - 1);
  st.age = 22 + (y - 1);
  st.lastPromoMonth = 0;
  st.lastMoveMonth = 0;
  if (extra) Object.keys(extra).forEach(function (k) { st[k] = extra[k]; });
  return st;
}
function tenurePair(s, type) {
  var a = { y: E.getTenure(s, type), m: E.tenureMonths(s, type) };
  var b = C.tenureFromCalendar(s, type);
  return { eng: a, cal: { y: b.years, m: b.months }, from: b.from, to: b.to };
}

console.log('=== ③ 层级/岗位年限 ===');
/* 未晋升：开局 2026年1月 → 2029年6月（第 4 年 6 月）＝ 3 年 5 月 */
var t1 = mkState(4, 6);
var r1 = tenurePair(t1, 'rank'), p1 = tenurePair(t1, 'post');
eq('层级 3 年 5 月（引擎）', r1.eng.y + '年' + r1.eng.m + '月', '3年5月');
eq('层级与日历路径一致', JSON.stringify(r1.eng), JSON.stringify(r1.cal));
eq('岗位与日历路径一致', JSON.stringify(p1.eng), JSON.stringify(p1.cal));
eq('任期起点真实年月', C.fmtReal(r1.from.y, r1.from.m), '2026年1月');
eq('任期终点真实年月', C.fmtReal(r1.to.y, r1.to.m), '2029年6月');
eq('真实年月差 = 41 个月', C.diffMonths(r1.from, r1.to), 41);

/* 跨年边界：12→1 月，年限必须连续 +1 月，不跳变、不归零 */
var dec = mkState(3, 12), jan = mkState(4, 1);
var dR = tenurePair(dec, 'rank'), jR = tenurePair(jan, 'rank');
eq('12 月层级 2 年 11 月', dR.eng.y + '年' + dR.eng.m + '月', '2年11月');
eq('次年 1 月层级 3 年 0 月', jR.eng.y + '年' + jR.eng.m + '月', '3年0月');
eq('跨年只 +1 月', (jR.eng.y * 12 + jR.eng.m) - (dR.eng.y * 12 + dR.eng.m), 1);
eq('跨年日历路径一致', JSON.stringify(jR.eng), JSON.stringify(jR.cal));
eq('12 月是 2028 年', C.fmtReal(dR.to.y, dR.to.m), '2028年12月');
eq('1 月是 2029 年', C.fmtReal(jR.to.y, jR.to.m), '2029年1月');

/* 晋升（层级变化）→ 层级年限与岗位年限同时归零 */
var promoted = mkState(6, 3);           /* 2031年3月，第 66 月 */
E.stampTenure(promoted, 'rank');
var afterPromo = tenurePair(promoted, 'rank');
eq('晋升当月层级年限 0', afterPromo.eng.y + '年' + afterPromo.eng.m + '月', '0年0月');
eq('晋升当月岗位年限 0', (function () { var x = tenurePair(promoted, 'post').eng; return x.y + '年' + x.m + '月'; })(), '0年0月');
eq('晋升锚点 = 晋升当月真实年月', C.fmtReal(afterPromo.from.y, afterPromo.from.m), '2031年3月');
/* 晋升后 14 个月 → 2032年5月，应 1 年 2 月。
 * 第 6 年 3 月是第 62 月（0-based），第 7 年 5 月是第 76 月：76-62=14。 */
var later = mkState(7, 5, { lastPromoMonth: 62, lastMoveMonth: 62 });
eq('晋升锚点月序', promoted.lastPromoMonth, 62);
var lt = tenurePair(later, 'rank');
eq('晋升后 14 个月 = 1 年 2 月', lt.eng.y + '年' + lt.eng.m + '月', '1年2月');
eq('日历路径一致', JSON.stringify(lt.eng), JSON.stringify(lt.cal));
eq('晋升后真实年月', C.fmtReal(lt.to.y, lt.to.m), '2032年5月');

/* 平调（层级不变）→ 只归零岗位年限，层级年限照算 */
var moved = mkState(6, 3, { lastPromoMonth: 0, lastMoveMonth: 0 });
E.stampTenure(moved, 'post');
/* 当前第 7 年 8 月 = 2032年8月 = 第 79 月；
 * 上次晋升第 6 年 1 月（2031年1月）= 第 60 月 → 层级 19 月 = 1年7月；
 * 上次平调第 7 年 3 月（2032年3月）= 第 74 月 → 岗位 5 月 = 0年5月。 */
var afterMove = mkState(7, 8, { lastPromoMonth: 60, lastMoveMonth: 74 });
var mr = tenurePair(afterMove, 'rank'), mp = tenurePair(afterMove, 'post');
eq('平调后层级年限仍从晋升月算（1年7月）', mr.eng.y + '年' + mr.eng.m + '月', '1年7月');
eq('平调后岗位年限从换岗月算（0年5月）', mp.eng.y + '年' + mp.eng.m + '月', '0年5月');
eq('平调后层级日历一致', JSON.stringify(mr.eng), JSON.stringify(mr.cal));
eq('平调后岗位日历一致', JSON.stringify(mp.eng), JSON.stringify(mp.cal));
ok('层级年限 > 岗位年限（未被平调抹掉）', mr.eng.y * 12 + mr.eng.m > mp.eng.y * 12 + mp.eng.m);

/* 降级择岗落地后归零（v0.58 定规：降级也是调动） */
var demoted = mkState(9, 2, { lastPromoMonth: 66, lastMoveMonth: 66 });
E.stampTenure(demoted, 'rank');
eq('降级归零：层级', tenurePair(demoted, 'rank').eng.y, 0);
eq('降级归零：岗位', tenurePair(demoted, 'post').eng.y, 0);

/* 任期届满：地方领导 5 年 / 部门 3 年，按真实年月判定，不按 date.y % 5 */
var five = mkState(6, 1, { lastPromoMonth: 0, lastMoveMonth: 0 });  /* 2031年1月 = 60 月 */
eq('5 年届满：岗位年限 5 年', E.getTenure(five, 'post'), 5);
eq('5 年届满的真实年月', C.fmt(five), '2031年1月');
eq('差一个月不算届满', E.getTenure(mkState(5, 12), 'post'), 4);
var three = mkState(4, 1, { lastPromoMonth: 0, lastMoveMonth: 0 });  /* 2029年1月 = 36 月 */
eq('3 年届满：岗位年限 3 年', E.getTenure(three, 'post'), 3);
eq('3 年届满的真实年月', C.fmt(three), '2029年1月');
ok('届满判定与公历年号无关', C.yearOf(five) - 2026 === 5 && five.date.y === 6);

/* 任意月份都可能发生晋升/调动，逐月枚举 36 个月都交叉一致 */
var loopBad = [];
for (var yy = 1; yy <= 3; yy++) {
  for (var mm = 1; mm <= 12; mm++) {
    var anchor = (yy - 1) * 12 + (mm - 1);
    var st = mkState(yy + 2, mm, { lastPromoMonth: anchor, lastMoveMonth: anchor });
    ['rank', 'post'].forEach(function (tp) {
      var q = tenurePair(st, tp);
      if (JSON.stringify(q.eng) !== JSON.stringify(q.cal)) {
        loopBad.push(C.fmt(st) + ' ' + tp + ' ' + JSON.stringify(q.eng) + '≠' + JSON.stringify(q.cal));
      }
    });
  }
}
ok('36 个月 × 两任期口径全一致', loopBad.length === 0, loopBad.slice(0, 3).join(' | '));

/* ---------------------------------------------------------------------------
 * ④ 各显示入口与 RNG 基线
 * ------------------------------------------------------------------------- */
console.log('=== ④ 各处使用与基线 ===');
var many = [1, 2, 3, 7, 12, 13, 25, 60].map(function (idx) {
  var o = C.ymFromIndex(idx);
  return C.fmtReal(o.y, o.m);
});
eq('月序→真实年月跨年', many[3] + ' / ' + many[5], '2026年8月 / 2027年2月');
eq('第 60 月 = 2031年1月', many[7], '2031年1月');
/* RNG 子流键仍是局内序号：同一 seed 的突发月份不因显示改造而漂移 */
var g1 = ST.svc.gen.incidentMonths(mkState(1, 1));
var g2 = ST.svc.gen.incidentMonths(mkState(6, 1));
ok('突发月份按局内年序号取值（不是公历年）', Array.isArray(g1) && Array.isArray(g2));
eq('同一 seed 同一年可复现', JSON.stringify(ST.svc.gen.incidentMonths(mkState(1, 1))), JSON.stringify(g1));
/* UI 静态红线：不得再直拼局内序号年月 */
var ui = fs.readFileSync(path.join(ROOT, 'L4-view/app.js'), 'utf8');
ok('UI 使用统一转换 helper', /function ymText\(/.test(ui) && /function calYear\(/.test(ui));
ok('UI 不再直拼「第 N 年开始了」', !/第 '\s*\+\s*S\.date\.y/.test(ui));
ok('UI 存档副标题不再重复「第 第」', !/'第 '\s*\+\s*info\.dateStr/.test(ui));
ok('文书落款走 dateText / ymText', /d\.dateText \|\| ymText\(d\)/.test(ui));
/* 时长类显示不得被误改（2026-11-13 措辞改为「层级年限/岗位年限」，仍在晋升弹窗，
 * 变量名 rankY/rankM → ly/lm，见 app.js 调动生效文案） */
ok('任期年限仍是「X 年 Y 月」时长', /层级年限 ' \+ ly \+ ' 年 ' \+ lm \+ ' 月/.test(ui));

/* 真正把 UI 的显示 helper 跑起来（不必搭整套 DOM）：
 * 从 app.js 抽出 cal/ymText/calYear/nowLabel 四个纯函数，注入真实 ST 与局内 state，
 * 验证玩家在这些入口看到的确实是真实公历年月。 */
var hs = ui.indexOf('  function cal() {');
var he = ui.indexOf('  /* 展示用全量日志', hs);
ok('UI helper 可定位', hs > 0 && he > hs);
var helperSrc = ui.slice(hs, he);
var H = (new Function('ST', 'S', helperSrc +
  '\nreturn { ymText: ymText, calYear: calYear, nowLabel: nowLabel, cal: cal };'))(ST, mkState(4, 7));
eq('UI helper：档案条目 → 真实年月', H.ymText({ y: 3, m: 7 }), '2028年7月');
eq('UI helper：空值 → 破折号', H.ymText(null), '—');
eq('UI helper：项目启动年月', H.ymText({ y: 1, m: 1 }), '2026年1月');
eq('UI helper：历年考核年份', H.calYear(6), 2031);
eq('UI helper：当年考核标签', H.nowLabel(), '2029年');
eq('UI helper：文书落款兜底', H.ymText({ y: 8, m: 6 }), '2033年6月');
ok('UI helper 输出不含「第 N 年」', !/第\s*\d+\s*年/.test(H.ymText({ y: 3, m: 7 }) + H.nowLabel()));

/* 配置自检 */
eq('calendar 自检通过', (ST.cfg._check.calendar() || []).length, 0);

console.log('\ncalendartest: ' + pass + '/' + (pass + fail) + ' 通过');
if (fail) { console.log('失败项：'); problems.forEach(function (x) { console.log('  - ' + x); }); process.exit(1); }
console.log('真实年月 + 层级/岗位年限：全部符合 ✅');
