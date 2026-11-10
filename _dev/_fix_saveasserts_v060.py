# -*- coding: utf-8 -*-
"""同步存档测试断言到「真实年月 + 事件原样回放」口径，并把 saveTest 纳入全量回归"""
import io

def rw(p, pairs):
    s = io.open(p, encoding='utf-8').read()
    for old, new, cnt in pairs:
        n = s.count(old)
        assert n == cnt, '%s: expect %d got %d for %r' % (p, cnt, n, old[:70])
        s = s.replace(old, new)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print('ok', p)

rw('_dev/saveTest.js', [
("""assert(auto.dateStr === '第 ' + s.date.y + ' 年 ' + s.date.m + ' 月',
       '1.5 dateStr ' + auto.dateStr);""",
 """/* 2026-11-11：存档列表显示真实年月，不再是「第 1 年 1 月」。
 * date.y 内部仍是局内序号，显示由 L0-config/calendar.js 统一翻译。 */
var CAL = ST.cfg.calendar;
assert(auto.dateStr === CAL.fmt(s), '1.5 dateStr ' + auto.dateStr);
assert(!/^第\\s*\\d+\\s*年/.test(auto.dateStr), '1.5b 不得再出现「第 N 年」');""", 1),
("""assert(info3.dateStr === '第 ' + s5.date.y + ' 年 ' + s5.date.m + ' 月', '2.3 slot3 dateStr');""",
 """assert(info3.dateStr === CAL.fmt(s5), '2.3 slot3 dateStr ' + info3.dateStr);
assert(!/^第\\s*\\d+\\s*年/.test(info3.dateStr), '2.3b 推进 10 个月后仍是真实年月');""", 1),
("""assert(s2.monthEvents === null, '4.3 monthEvents cleared');
assert(s2.pool === null, '4.4 pool cleared');""",
 """/* save.js 文件头 2026-11-09 修订：monthEvents / pool 一并落盘**原样回放**，
 * 「读档后清空、由 monthly 补放」是旧口径，会导致刷新一次换一次事件。
 * 旧断言要求 === null，属过时断言（干净基线同样失败）。 */
assert(JSON.stringify(s2.monthEvents) === JSON.stringify(s5.monthEvents),
       '4.3 monthEvents 原样回放');
assert(JSON.stringify(s2.pool) === JSON.stringify(s5.pool),
       '4.4 pool 原样回放');""", 1),
("""assert(oldSlot.monthEvents === null, '9.2 slot0 monthEvents cleared');""",
 """/* legacyState 由 freshRun 构造，本身就带当月事件；迁入 slot0 后同样原样保留。 */
assert(oldSlot.monthEvents && oldSlot.monthEvents.items,
       '9.2 slot0 monthEvents 迁入后原样保留');""", 1),
])

# fullregress：显式跑 saveTest，并把自动扫描改成大小写不敏感
rw('_dev/fullregress.sh', [
("""run check.js              node _dev/check.js""",
 """run saveTest.js           node _dev/saveTest.js
run check.js              node _dev/check.js""", 1),
("""echo '-- 其余 *test*.js（自动补齐，避免漏跑）--'
for f in _dev/*test*.js; do
  b=$(basename "$f")""",
 """echo '-- 其余测试（自动补齐，大小写不敏感：saveTest.js 曾被 *test*.js 漏掉）--'
for f in $(find _dev -maxdepth 1 -type f -iname '*test*.js' | sort); do
  b=$(basename "$f")""", 1),
])

# ALREADY 加 saveTest
p = '_dev/fullregress.sh'
s = io.open(p, encoding='utf-8').read()
i = s.find('ALREADY="')
assert i > 0
j = s.find('"', i + 9)
line = s[i:j+1]
assert 'saveTest.js' not in line
s = s[:j] + ' saveTest.js"' + s[j+1:]
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('ok ALREADY')
