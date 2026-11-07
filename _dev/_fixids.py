# -*- coding: utf-8 -*-
"""修 id：spec-gap.js 的 .x1 变体改成合法变体字母；thin-more*/web-more 里与主文件撞车的 id 改字母。
用法：python _dev/_fixids.py [--dry]
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LINE_DIR = os.path.join(ROOT, 'L5-content', 'lines')
dry = '--dry' in sys.argv

ID_RE = re.compile(r"id: '([A-Za-z0-9]+)\.([CDEMP])(\d)\.([A-Za-z0-9]+)'")

# 1) 收集所有 id → 首次出现的文件
first = {}
seen_dup = []
files = [f for f in sorted(os.listdir(LINE_DIR)) if f.endswith('.js') and f != 'index.js']
srcs = {}
for f in files:
    srcs[f] = open(os.path.join(LINE_DIR, f), encoding='utf-8').read()
    for m in ID_RE.finditer(srcs[f]):
        tid = m.group(1) + '.' + m.group(2) + m.group(3) + '.' + m.group(4)
        if tid in first:
            seen_dup.append((f, tid))
        else:
            first[tid] = f

changes = []


def used_variants(prefix):
    """prefix 形如 housing.C5，返回已用变体字母集合"""
    s = set()
    for f in files:
        for m in ID_RE.finditer(srcs[f]):
            if m.group(1) + '.' + m.group(2) + m.group(3) == prefix:
                s.add(m.group(4))
    return s


def next_variant(prefix):
    for ch in 'abcdefghijk':
        if ch not in used_variants(prefix):
            return ch
    for i in range(2, 20):
        if 'x%d' % i not in used_variants(prefix):
            return 'x%d' % i
    raise RuntimeError('no variant left for ' + prefix)


def rename_in(fname, old_id, new_id):
    src = srcs[fname]
    old = "id: '%s'" % old_id
    new = "id: '%s'" % new_id
    if src.count(old) < 1:
        print('!! 未找到 %s in %s' % (old_id, fname))
        return
    srcs[fname] = src.replace(old, new, 1)
    changes.append((fname, old_id, new_id))


# 2) spec-gap.js 的 x1 → 下一个空位
gap = 'spec-gap.js'
for m in list(ID_RE.finditer(srcs[gap])):
    if m.group(4) != 'x1':
        continue
    prefix = m.group(1) + '.' + m.group(2) + m.group(3)
    old_id = prefix + '.x1'
    new_id = prefix + '.' + next_variant(prefix)
    rename_in(gap, old_id, new_id)

# 3) 撞车 id：后来的那个改字母（保留主文件里的）
for fname, tid in seen_dup:
    prefix, variant = tid.rsplit('.', 1)
    line = tid.split('.')[0]
    # 主文件（如 united.js）里的那个必须保住 id，改掉另一份
    if fname == line + '.js':
        fname = first[tid]
    new_id = prefix + '.' + next_variant(prefix)
    rename_in(fname, tid, new_id)

for c in changes:
    print('· %-20s %-18s → %s' % c)
for f, s in srcs.items():
    if not dry and s != open(os.path.join(LINE_DIR, f), encoding='utf-8').read():
        open(os.path.join(LINE_DIR, f), 'w', encoding='utf-8').write(s)
print('改动 %d 处%s' % (len(changes), '（dry run）' if dry else ''))
