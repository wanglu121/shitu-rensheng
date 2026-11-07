# 槽位体检：统计全库用到的 slot.kind，找出 fillSlot 不认识、会静默渲染成空串的 kind；
# 顺带检查 {占位符} 是否都有对应 slot 定义（缺 slot 会原样留 {xxx}）。
import collections
import glob
import io
import os
import re

SLOT = re.compile(r"([a-zA-Z_][a-zA-Z0-9_]*)\s*:\s*\{\s*kind\s*:\s*'([a-z_]+)'")
KEY = re.compile(r'\{([a-zA-Z_][a-zA-Z0-9_]*)\}')

kinds = collections.Counter()
where = {}
for p in sorted(glob.glob('L5-content/lines/*.js')):
    s = io.open(p, encoding='utf-8').read()
    for m in SLOT.finditer(s):
        kinds[m.group(2)] += 1
        where.setdefault(m.group(2), os.path.basename(p))

print('--- slot.kind 用量 ---')
for k, v in kinds.most_common():
    print('%-14s %5d   (e.g. %s)' % (k, v, where[k]))
