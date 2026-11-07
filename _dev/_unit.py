# 占位符单位体检：哪些模板在 {money}/{amount} 后面又跟了「元/万元」，
# 以及全库用到哪些占位符 key。
import collections
import glob
import io
import os
import re

MONEY = re.compile(r'\{(money|amount)\}\s*(元|万元|万|块)')
KEY = re.compile(r'\{([a-zA-Z_][a-zA-Z0-9_]*)\}')

dupes = collections.Counter()
keys = collections.Counter()
for p in sorted(glob.glob('L5-content/lines/*.js')):
    s = io.open(p, encoding='utf-8').read()
    for m in MONEY.finditer(s):
        dupes[os.path.basename(p) + ' ' + m.group(0)] += 1
    for m in KEY.finditer(s):
        keys[m.group(1)] += 1

print('--- money 后缀重复 ---')
if not dupes:
    print('（无）')
for k, v in sorted(dupes.items()):
    print('%-40s %d' % (k, v))

print('--- 占位符 key 用量 ---')
for k, v in keys.most_common():
    print('%-14s %d' % (k, v))
