# -*- coding: utf-8 -*-
"""修 3 处把「数量/百分比」写成 {place} 的语料（键名与语义都对不上）：
1) thin-more3.js  tax.C5.a     body  一天要重启{place}次        → 写死中文数词，删 place 槽
2) thin-more3.js  tax.C7.c     body  {place}本月税收增长{place}% → 第二处写死百分比
3) thin-more2.js  culture.C7.c poor  按增长{place}%估一个数      → 写死「两位数」
"""
import io
import re
import sys

def load(p):
    with io.open(p, 'r', encoding='utf-8') as f:
        return f.read()

def save(p, s):
    with io.open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)

def block(s, tid):
    parts = re.split(r"(?=    \{\n      id: ')", s)
    for b in parts:
        m = re.search(r"id: '([^']+)'", b)
        if m and m.group(1) == tid:
            return b
    raise SystemExit('块未找到：' + tid)

FAIL = 0

def sub(s, tid, old, new):
    global FAIL
    b = block(s, tid)
    n = b.count(old)
    if n != 1:
        print('FAIL %s：命中 %d 次 → %r' % (tid, n, old))
        FAIL += 1
        return s
    return s.replace(b, b.replace(old, new, 1), 1)

# ---- 1 & 2：thin-more3 ----
P3 = 'L5-content/lines/thin-more3.js'
s = load(P3)
s = sub(s, 'tax.C5.a', '一天要重启{place}次', '一天要重启七八次')
s = sub(s, 'tax.C5.a', "      slots: { place: { kind: 'days' } },\n", "      slots: {},\n")
s = sub(s, 'tax.C7.c', '{place}本月税收增长{place}%，其中大半来自清缴欠税。',
        '{place}本月税收增长十一点二%，其中大半来自清缴欠税。')
save(P3, s)

# ---- 3：thin-more2 ----
P2 = 'L5-content/lines/thin-more2.js'
t = load(P2)
t = sub(t, 'culture.C7.c', '直接按增长{place}%估一个数报上去', '直接按两位数增长估一个数报上去')
save(P2, t)

print('---- FAILED %d ----' % FAIL)
sys.exit(1 if FAIL else 0)
