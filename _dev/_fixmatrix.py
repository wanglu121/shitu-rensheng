# -*- coding: utf-8 -*-
"""修 3.5.14 合法格：phase × roles 必须落在 T19 白名单内。
用法：python _dev/_fixmatrix.py [--dry]
"""
import os, re, sys, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LINE_DIR = os.path.join(ROOT, 'L5-content', 'lines')

LEGAL = {'C': [1, 4, 5, 7], 'D': [1, 2, 4, 5, 6], 'E': [2, 3, 5, 7],
         'M': [3, 5, 6], 'P': [2, 3, 6]}
CLUSTER_MAP = {'mee': 'urban', 'finance': 'commerce_soe'}

ENTRY = re.compile(
    r"id: '([A-Za-z0-9]+)\.([CDEMP])(\d)\.([A-Za-z0-9]+)',[^\n]*?phase: (\d), roles: \[([^\]]*)\]")
CLUSTER = re.compile(r"id: '(drv2\.[^']+)'(?:[^\n]*?)cluster: '([a-z_]+)'")

dry = '--dry' in sys.argv
changes = []


def parse_roles(s):
    return [x.strip().strip("'") for x in s.split(',') if x.strip()]


def pick(roles, target):
    """返回 (phase, roles) 使全部角色在该 phase 合法，phase 尽量接近 target。"""
    legal_sets = [set(LEGAL[r]) for r in roles if r in LEGAL]
    if not legal_sets:
        return target, roles
    inter = set.intersection(*legal_sets)
    if not inter:
        # 交集为空：保留主角色（id 里的那位），把冲突角色剔掉
        primary = roles[0]
        cand = [p for p in LEGAL.get(primary, [])]
        if not cand:
            return target, roles
        best = min(cand, key=lambda p: (abs(p - target), p))
        keep = [r for r in roles if best in LEGAL.get(r, [])]
        return best, keep
    best = min(inter, key=lambda p: (abs(p - target), p))
    return best, roles


def fix_file(path):
    src = open(path, encoding='utf-8').read()
    out = src

    for m in ENTRY.finditer(src):
        tid, role, pdigit, variant, phase, roles_s = m.groups()
        roles = parse_roles(roles_s)
        phase = int(phase)
        bad = [r for r in roles if phase not in LEGAL.get(r, [])]
        if not bad:
            continue
        new_phase, new_roles = pick(roles, phase)
        old = m.group(0)
        # 只替换 phase 与 roles 两处，保留 id 与 line/size/cluster 等中间字段
        new = re.sub(r"phase: \d+", "phase: %d" % new_phase, old, count=1)
        new = re.sub(r"roles: \[[^\]]*\]",
                     "roles: [%s]" % ', '.join("'%s'" % r for r in new_roles), new, count=1)
        out = out.replace(old, new, 1)
        changes.append((os.path.basename(path), tid + '.' + role + pdigit + '.' + variant,
                        'phase %d roles %s → phase %d roles %s' %
                        (phase, roles, new_phase, new_roles)))

    for m in CLUSTER.finditer(src):
        tid, cl = m.groups()
        if cl in CLUSTER_MAP:
            old = m.group(0)
            new = old.replace("cluster: '%s'" % cl, "cluster: '%s'" % CLUSTER_MAP[cl])
            out = out.replace(old, new, 1)
            changes.append((os.path.basename(path), tid, 'cluster %s → %s' % (cl, CLUSTER_MAP[cl])))

    if out != src and not dry:
        open(path, 'w', encoding='utf-8').write(out)


for name in sorted(os.listdir(LINE_DIR)):
    if name.endswith('.js') and name != 'index.js':
        fix_file(os.path.join(LINE_DIR, name))

for c in changes:
    print('· %-22s %-16s %s' % c)
print('改动 %d 处%s' % (len(changes), '（dry run）' if dry else ''))
