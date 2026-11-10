# -*- coding: utf-8 -*-
"""真实日历改造：统一各层年份口径到 L0-config/calendar.js
内部 date.y 仍为局内序号；只把「给人看」的年份改走 calendar。
"""
import io

def rw(p, pairs):
    s = io.open(p, encoding='utf-8').read()
    for old, new, cnt in pairs:
        n = s.count(old)
        assert n == cnt, '%s: expect %d got %d for %r' % (p, cnt, n, old[:60])
        s = s.replace(old, new)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print('ok', p)

# ---------- 1) state.js：写 baseYear + monthsInGame 委托 ----------
rw('L1-model/state.js', [
("""      /* 时间：游戏内第几年第几月；age 为周岁 */
      date: { y: 1, m: 1 },
      age: opt.age || 22,""",
 """      /* 时间：s.date.y 是**局内年序号**（1 = 入职第 1 年），不是公历年。
       * 真实年月由 L0-config/calendar.js 翻译显示；RNG 子流键、股价月序、
       * 项目 id、链路月差全靠这条序号轴，改成公历年会让同 seed 结果漂移。
       * baseYear 落进存档：老档没有该字段 → calendar.baseOf 回落 2026。 */
      date: { y: 1, m: 1 },
      baseYear: opt.baseYear ||
        ((ST.cfg && ST.cfg.calendar && ST.cfg.calendar.BASE_YEAR) || 2026),
      age: opt.age || 22,""", 1),
("""  /* 游戏内「已过月数」——用于任期/阶段计算 */
  M.monthsInGame = function (s) {
    return (s.date.y - 1) * 12 + (s.date.m - 1);
  };""",
 """  /* 游戏内「已过月数」——用于任期/阶段计算。
   * 与 calendar.monthIndexSeq 同源；也是 calendar.audit 的 I1 不变量
   * （s.stats.months 必须与它逐月相等），任期的锚点是这条轴上的月序。 */
  M.monthsInGame = function (s) {
    var C = ST.cfg && ST.cfg.calendar;
    if (C && C.monthIndexSeq) return C.monthIndexSeq(s.date.y, s.date.m, C.baseOf(s));
    return (s.date.y - 1) * 12 + (s.date.m - 1);
  };""", 1),
])

# ---------- 2) engine.js：显示标签委托 calendar ----------
rw('L3-runtime/engine.js', [
("""  /* ---------------- 时间标签 ---------------- */
  E.monthLabel = function (s) { return '第 ' + s.date.y + ' 年 ' + s.date.m + ' 月'; };
  E.yearLabel = function (s) { return '第 ' + s.date.y + ' 年'; };""",
 """  /* ---------------- 时间标签（真实年月，用户 2026-11-11）----------------
   * 只改显示口径；任期仍走下面的 stats.months 月轴，与年号完全解耦。 */
  E.monthLabel = function (s) {
    var C = cfg().calendar;
    return C ? C.monthLabel(s) : (s.date.y + '年' + s.date.m + '月');
  };
  E.yearLabel = function (s) {
    var C = cfg().calendar;
    return C ? C.yearLabel(s) : (s.date.y + '年');
  };""", 1),
])

# ---------- 3) appoint.js：BASE_YEAR / yearOf 委托 calendar ----------
rw('L2-services/appoint.js', [
("""  /* 架空纪年基数：入职第 1 年 = 2026 年 */
  AP.BASE_YEAR = 2026;

  AP.yearOf = function (s) {
    return AP.BASE_YEAR + ((s.date && s.date.y ? s.date.y : 1) - 1);
  };""",
 """  /* 真实纪年（用户 2026-11-11）：唯一真源在 L0-config/calendar.js。
   * 入职第 1 年 = 2026 年 1 月；文书年份、届次、文号哈希全从这里取，
   * 不再各写一份 2026。老档无 baseYear → 回落 2026，读档年份不跳。 */
  var CAL = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.calendar) || null;
  AP.BASE_YEAR = CAL ? CAL.BASE_YEAR : 2026;
  AP.baseOf = function (s) { return CAL && CAL.baseOf ? CAL.baseOf(s) : AP.BASE_YEAR; };
  AP.yearOf = function (s) {
    if (CAL && CAL.yearOf) return CAL.yearOf(s);
    return AP.BASE_YEAR + ((s.date && s.date.y ? s.date.y : 1) - 1);
  };""", 1),
("""    var jie = (AP.yearOf(s) - AP.BASE_YEAR) % 5 + 1;""",
 """    var jie = (AP.yearOf(s) - AP.baseOf(s)) % 5 + 1;""", 1),
("""    var jie = (y - AP.BASE_YEAR) % 5 + 1;""",
 """    var jie = (y - AP.baseOf(s)) % 5 + 1;""", 2),
])
# dismiss 分支用的是 st（candState），改成 st
p = 'L2-services/appoint.js'
s = io.open(p, encoding='utf-8').read()
# 第三处（约 1398 行）在 dismiss 正文里，变量名为 st
old = """  AP.dismissPack = function (s, c, opts) {"""
idx = s.find(old)
assert idx > 0
seg = s[idx:]
assert '(y - AP.baseOf(s)) % 5 + 1' in seg, 'dismiss jie not found'
seg = seg.replace('(y - AP.baseOf(s)) % 5 + 1', '(y - AP.baseOf(st)) % 5 + 1', 1)
s = s[:idx] + seg
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('ok appoint dismiss jie')

# ---------- 4) save.js：存档列表日期改真实年月 ----------
rw('L3-runtime/save.js', [
("""      info.dateStr = (info.date.y || info.date.m) ? '第 ' + info.date.y + ' 年 ' + info.date.m + ' 月' : '—';""",
 """      /* 存档里 date.y 是局内序号，列表显示真实年月（用户 2026-11-11）。
       * baseOf(s) 让老档（无 baseYear）与当前起点各自正确，不串味。 */
      var CAL = ST.cfg && ST.cfg.calendar;
      info.dateStr = (info.date && (info.date.y || info.date.m))
        ? (CAL ? CAL.fmtObj(info.date, CAL.baseOf(s))
               : (info.date.y + '年' + info.date.m + '月'))
        : '—';""", 1),
])
