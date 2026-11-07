# -*- coding: utf-8 -*-
"""thin-more3.js 有 8 处 slots 把键名叫 place、kind 却写成 word（cluster statistics）。
- 正文用到 {place} 的 6 张：真 bug，渲染成「普查专项经费」之类领域词 → 改成 kind: 'place'。
- 正文没用的 2 张：死槽 → 删掉。
"""
import io
import re
import sys

P = 'L5-content/lines/thin-more3.js'
with io.open(P, 'r', encoding='utf-8') as f:
    s = f.read()

DEAD = "      slots: { place: { kind: 'word', cluster: 'statistics' } },\n"
FIX = "      slots: { place: { kind: 'place' } },\n"
parts = re.split(r"(?=    \{\n      id: ')", s)
print('块数：%d' % len(parts))
assert len(parts) >= 30, '切块异常'

nFix = nDel = 0
for i, blk in enumerate(parts):
    if DEAD not in blk:
        continue
    m = re.search(r"id: '([^']+)'", blk)
    tid = m.group(1) if m else '?'
    rest = blk.replace(DEAD, '')
    if '{place}' in rest:
        parts[i] = blk.replace(DEAD, FIX, 1)
        nFix += 1
        print('fix %s：{place} 由 word 改正 place（原来渲染成领域词）' % tid)
    else:
        parts[i] = blk.replace(DEAD, "      slots: {},\n", 1)
        nDel += 1
        print('del %s：死槽，删掉' % tid)

out = ''.join(parts)
assert DEAD not in out, '仍有残留'
with io.open(P, 'w', encoding='utf-8', newline='\n') as f:
    f.write(out)
print('---- 改正 %d 处、删死槽 %d 处 ----' % (nFix, nDel))
sys.exit(0)
