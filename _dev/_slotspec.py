# 槽位静态体检（防「静默渲染成空串」这类病）：
#   1) slot.kind 必须是 fillSlot 认识的（否则走 default 返回空串）
#   2) 正文/选项里出现的 {key} 必须有对应 slot（否则原样留 {key}）
#   3) 声明了但正文没用到的 slot 只提示（不判失败）
# 用法：node 无关，python _dev/_slotspec.py
import collections
import glob
import io
import os
import re

SUPPORTED = set(['word', 'external', 'dept', 'unit', 'subunit', 'org', 'person', 'cadre', 'place', 'refplace', 'money', 'days', 'project'])
# 允许出现在正文里、但由别处统一填的键（留空名单，实测有再加）
GLOBAL_OK = set([])

KIND = re.compile(r"\{\s*kind\s*:\s*'([a-z_]+)'")
SLOTKEY = re.compile(r"([a-zA-Z_][a-zA-Z0-9_]*)\s*:\s*\{")
PH = re.compile(r'\{([a-zA-Z_][a-zA-Z0-9_]*)\}')
BODY = re.compile(r"body:\s*'((?:[^'\\]|\\.)*)'")
TEXT = re.compile(r"text:\s*'((?:[^'\\]|\\.)*)'")

bad_kind = []
missing = []
unused = collections.Counter()


def brace_slice(s, start):
    """从 s[start] 开始（应为 '{'）做括号配对，返回内部文本。"""
    depth = 0
    for i in range(start, len(s)):
        if s[i] == '{':
            depth += 1
        elif s[i] == '}':
            depth -= 1
            if depth == 0:
                return s[start + 1:i]
    return s[start + 1:]


for p in sorted(glob.glob('L5-content/lines/*.js')):
    s = io.open(p, encoding='utf-8').read()
    blocks = re.split(r"(?=id: ')", s)
    for blk in blocks:
        m = re.match(r"id: '([^']+)'", blk)
        if not m:
            continue
        tid = m.group(1)
        # slots 段落
        keys, kinds = set(), []
        si = blk.find('slots:')
        if si >= 0:
            bi = blk.find('{', si)
            inner = brace_slice(blk, bi)
            for km in SLOTKEY.finditer(inner):
                keys.add(km.group(1))
            kinds = KIND.findall(inner)
        for k in kinds:
            if k not in SUPPORTED:
                bad_kind.append('%s  kind=%s  (%s)' % (tid, k, os.path.basename(p)))
        # 正文与选项里的占位符
        texts = [m.group(1) for m in BODY.finditer(blk)] + \
                [m.group(1) for m in TEXT.finditer(blk)]
        used = set()
        for t in texts:
            for pm in PH.finditer(t):
                used.add(pm.group(1))
        for k in sorted(used - keys - GLOBAL_OK):
            missing.append('%s  正文用 {%s} 但没有该 slot  (%s)' %
                           (tid, k, os.path.basename(p)))
        for k in sorted(keys - used):
            unused[k] += 1

print('--- 不支持的 kind ---')
print('\n'.join(bad_kind) if bad_kind else '（无）')
print('--- 正文占位符缺 slot ---')
print('\n'.join(missing) if missing else '（无）')
print('--- 声明未使用 slot（提示） ---')
print(dict(unused) if unused else '（无）')
print('===== 失败项：%d =====' % (len(bad_kind) + len(missing)))
