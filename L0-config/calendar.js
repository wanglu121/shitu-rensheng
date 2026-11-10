/* ============================================================================
 * L0-config/calendar.js —— 真实日历（时间表达的唯一真源）
 * ----------------------------------------------------------------------------
 * 用户 2026-11-11：「可以塞真实的时间……写 1 年几月、2 年几月不太美观。
 *   注意这个时间在各个地方的使用；使用真实年月后，晋升进度里的层级年限和
 *   职位年限一定不能处理错。」
 *
 * 【关键设计：两条轴分离，不要合并】
 *   · 内部轴  s.date.y      局内年序号（1 = 入职第 1 年），s.date.m 为 1..12。
 *             它是 RNG 子流键（incidentMonths / people / derive-roll）、
 *             股价月序、项目 id、链路月差、存档兼容的基线。
 *             **绝不改成公历年**：一改，同 seed 的所有随机结果都漂移，
 *             黄金种子回归全崩，旧存档也会串味。
 *   · 任期轴  s.stats.months  开局以来累计月数（0-based），
 *             lastPromoMonth / lastMoveMonth 是这条轴上的锚点。
 *             层级年限、岗位年限、任期届满（5 年 / 3 年）全部只认这条轴，
 *             与年号（局内序号或公历年）**完全解耦**。
 *   · 显示轴  本模块：把内部轴翻译成真实公历年月，供 UI、存档列表、
 *             文书落款、家庭/项目/政绩台账等所有「给人看」的地方统一使用。
 *
 * 【为什么起点定 2026 年 1 月】
 *   1) 任命文书体系（appoint.js AP.BASE_YEAR）自 v0.5x 起就写 2026 年，
 *      局内第 1 年 = 2026；改起点会让同一局里已有文书与新文书年份倒退
 *      （Q19 覆盖安装要保留本端存档，旧档里已生成好的 dateText 是字符串）。
 *   2) 与当前版本所有已知回归断言、文号哈希口径一致，不引入无谓变化。
 *   3) 仍可通过 s.baseYear 为**新局**另定起点；老档读自己存的 baseYear，
 *      互不干扰（见 baseOf）。
 *
 * 【不变量（calendartest.js 逐条锁死）】
 *   I1  stats.months === monthIndexSeq(s.date.y, s.date.m)  —— 两条轴同月推进
 *   I2  任期 = (stats.months - 锚点)/12，跨年（12→1 月）连续、不跳变、不归零
 *   I3  用真实年月独立算出的任期 === engine.getTenure/tenureMonths
 *   I4  age === START_AGE + (公历年 - base)
 * ========================================================================== */
(function (ST) {
  'use strict';

  var cfg = (ST.cfg = ST.cfg || {});
  var C = cfg.calendar = cfg.calendar || {};

  /* ---- 起点：局内第 1 年 1 月 = 2026 年 1 月；开局 22 岁 ------------------ */
  C.BASE_YEAR = 2026;
  C.START_MONTH = 1;
  C.START_AGE = 22;

  /* 存档里存起点年：老档没有这个字段 → 回落到 BASE_YEAR（2026），
   * 与 v0.5x 文书纪年完全一致，读档不迁移、不跳年。 */
  C.baseOf = function (s) {
    var b = s && s.baseYear;
    return (typeof b === 'number' && b > 1900 && b < 2200) ? b : C.BASE_YEAR;
  };

  /* ---- 局内序号 ↔ 公历年 -------------------------------------------------- */
  C.yearOfSeq = function (seqY, base) {
    var n = Number(seqY);
    if (!isFinite(n) || n < 1) n = 1;
    return (base || C.BASE_YEAR) + (n - 1);
  };
  C.seqOfYear = function (calYear, base) {
    return Number(calYear) - (base || C.BASE_YEAR) + 1;
  };
  /* state → 公历年（appoint.js / 文书 / 显示统一走这里） */
  C.yearOf = function (s) {
    var d = (s && s.date) || {};
    return C.yearOfSeq(d.y, C.baseOf(s));
  };
  C.monthOf = function (s) {
    var m = Number(s && s.date && s.date.m);
    return (isFinite(m) && m >= 1 && m <= 12) ? m : 1;
  };
  /* state → 真实年月对象（注意：只用于显示，不写回 s.date） */
  C.ym = function (s) { return { y: C.yearOf(s), m: C.monthOf(s) }; };

  /* ---- 月序：开局以来第几个月（0-based），两条轴的换算枢纽 ---------------- */
  C.monthIndexSeq = function (seqY, m, base) {
    /* 与 L1-model/state.js M.monthsInGame 同式；base 不参与（序号轴本身就是差） */
    return (Number(seqY) - 1) * 12 + ((Number(m) || 1) - 1);
  };
  C.monthIndexReal = function (calY, m, base) {
    var b = base || C.BASE_YEAR;
    return ((Number(calY) - b) * 12 + (C.START_MONTH - 1)) + ((Number(m) || 1) - C.START_MONTH);
  };
  /* 总月锚点 → 真实年月（把任期锚点翻译成日历，供显示与交叉校验） */
  C.ymFromIndex = function (idx, base) {
    var b = base || C.BASE_YEAR;
    var k = (Number(idx) || 0) + (C.START_MONTH - 1);
    return { y: b + Math.floor(k / 12), m: (k % 12) + 1 };
  };
  /* 两个局内序号年月之间相差几个月（项目阶段、家庭时长等用） */
  C.diffMonths = function (fromYM, toYM, base) {
    var b = base || C.BASE_YEAR;
    return C.monthIndexReal(toYM.y, toYM.m, b) - C.monthIndexReal(fromYM.y, fromYM.m, b);
  };

  /* ---- 格式化：所有「给人看」的年月走这里 -------------------------------- */
  C.fmtReal = function (calY, m) {
    return (Number(calY) || C.BASE_YEAR) + '年' + ((Number(m) >= 1 && Number(m) <= 12) ? Number(m) : 1) + '月';
  };
  /* 入参是 s.date.y 那种**局内序号**（存档对象、日志、台账里存的都是它） */
  C.fmtSeq = function (seqY, m, base) {
    return C.fmtReal(C.yearOfSeq(seqY, base), m);
  };
  /* 对象 { y: 局内序号, m } → '2026年1月'；空值返回 '—' */
  C.fmtObj = function (o, base, fallback) {
    if (!o || (!o.y && !o.m)) return fallback || '—';
    return C.fmtSeq(o.y, o.m, base);
  };
  C.fmt = function (s) { return C.fmtReal(C.yearOf(s), C.monthOf(s)); };
  C.yearLabel = function (s) { return C.yearOf(s) + '年'; };
  C.monthLabel = function (s) { return C.fmt(s); };
  C.fmtDay = function (s, day) {
    return C.fmt(s) + (day ? day + '日' : '');
  };

  /* ---- 真实历法细节：闰年与月天数（文书落款固定 15 日，但备查） ---------- */
  C.isLeap = function (y) {
    y = Number(y);
    return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
  };
  C.daysInMonth = function (y, m) {
    var d = [31, C.isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return d[(Number(m) || 1) - 1] || 30;
  };

  /* ---- 年龄：周岁随公历新年 +1（engine.nextMonth 在 1 月 ++） ------------- */
  C.ageAt = function (s) { return C.START_AGE + (C.yearOf(s) - C.baseOf(s)); };
  C.birthYear = function (s) { return C.baseOf(s) - C.START_AGE; };

  /* ---- 任期：用真实年月独立复算一遍，与 engine 的月轴结果交叉验证 --------
   * 这是「用真实年月后年限不能算错」的守门函数：它不从 stats.months 取数，
   * 而是先把锚点月序与当前月序各自翻译成真实年月，再用公历差算年限。
   * 两条独立路径若不一致，说明时间轴被改坏了。 */
  C.tenureFromCalendar = function (s, type, base) {
    var b = base || C.baseOf(s);
    var anchor = (type === 'rank') ? (s.lastPromoMonth || 0) : (s.lastMoveMonth || 0);
    var nowIdx = C.monthIndexSeq(s.date.y, s.date.m, b);
    var a = C.ymFromIndex(anchor, b), n = C.ymFromIndex(nowIdx, b);
    var months = C.diffMonths(a, n, b);
    return { years: Math.floor(months / 12), months: Math.max(0, months) % 12, from: a, to: n };
  };

  /* ---- 时间轴体检：给测试与 DEBUG 用，返回违规项数组 --------------------- */
  C.audit = function (s) {
    var bad = [], b = C.baseOf(s);
    var idxSeq = C.monthIndexSeq(s.date.y, s.date.m, b);
    var total = (s.stats && s.stats.months) || 0;
    if (idxSeq !== total) bad.push('I1 月轴不同步：date=' + idxSeq + ' stats.months=' + total);
    if (typeof s.age === 'number' && s.age !== C.ageAt(s)) {
      bad.push('I4 年龄与公历不同步：age=' + s.age + ' 应为 ' + C.ageAt(s));
    }
    var E = ST.rt && ST.rt.engine;
    if (E && E.getTenure) {
      ['rank', 'post'].forEach(function (t) {
        var cal = C.tenureFromCalendar(s, t, b);
        var eng = E.getTenure(s, t);
        var engM = E.tenureMonths ? E.tenureMonths(s, t) : 0;
        if (cal.years !== eng || cal.months !== engM) {
          bad.push('I3 ' + t + ' 任期不一致：日历=' + cal.years + '年' + cal.months +
            '月 / 引擎=' + eng + '年' + engM + '月');
        }
      });
    }
    return bad;
  };

  /* ---- 配置自检（注册进 MANIFEST，_dev/check.js 会跑） ------------------- */
  C.check = function () {
    var e = [], b = C.BASE_YEAR;
    if (!(b > 1900 && b < 2200)) e.push('BASE_YEAR 非法');
    if (!(C.START_MONTH >= 1 && C.START_MONTH <= 12)) e.push('START_MONTH 非法');
    if (C.yearOfSeq(1, b) !== b) e.push('第 1 年应等于起点年');
    if (C.seqOfYear(C.yearOfSeq(9, b), b) !== 9) e.push('序号↔公历年往返不一致');
    if (C.monthIndexSeq(3, 7, b) !== 30) e.push('第 3 年 7 月应为第 30 个月');
    if (C.ymFromIndex(0, b).y !== b || C.ymFromIndex(0, b).m !== 1) e.push('月序 0 应为起点年 1 月');
    var cross = C.ymFromIndex(12, b);
    if (cross.y !== b + 1 || cross.m !== 1) e.push('跨年月序应落到次年 1 月');
    if (C.diffMonths({ y: b, m: 12 }, { y: b + 1, m: 1 }, b) !== 1) e.push('12→1 月应差 1 个月');
    if (C.fmtSeq(2, 3, b) !== (b + 1) + '年3月') e.push('序号格式化错误');
    if (!C.isLeap(2024) || C.isLeap(2026) || !C.isLeap(2000) || C.isLeap(1900)) e.push('闰年判定错误');
    if (C.daysInMonth(2024, 2) !== 29 || C.daysInMonth(2026, 2) !== 28) e.push('月天数错误');
    /* 任期交叉：月锚点 15（次年 4 月）→ 当前第 40 月（第 4 年 5 月）= 2 年 1 月 */
    var probe = { date: { y: 4, m: 5 }, stats: { months: 40 }, lastPromoMonth: 15,
      lastMoveMonth: 15, age: 25 };
    var pr = C.tenureFromCalendar(probe, 'rank', b);
    if (pr.years !== 2 || pr.months !== 1) e.push('任期日历复算错误：' + pr.years + '年' + pr.months + '月');
    return e;
  };

  /* 注册进 L0 自检（index.js 先加载，_check 已就绪） */
  ST.cfg._check = ST.cfg._check || {};
  ST.cfg._check.calendar = C.check;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
