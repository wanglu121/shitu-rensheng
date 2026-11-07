# -*- coding: utf-8 -*-
"""静态检查：word 槽后面直接跟计数词/具体名词（会渲染成「立案普查专项经费件」这类病句）。"""
import io, re, glob, os

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

BAD_AFTER = r'(?:件|起|家|个|条|处|名|人|小作坊|公司|街道|小区|台区|图斑|零售户|活动场所|隐患|项目|企业|学校|医院|场所)'
PAT = re.compile(r'\{([a-zA-Z_]+)\}(?=' + BAD_AFTER + ')')
ID_RE = re.compile(r"id:\s*'([^']+)'")
BODY_RE = re.compile(r"body:\s*'((?:[^'\\]|\\.)*)'")
SLOT_RE = re.compile(r'slots:\s*\{([^}]*)\}')
WKEY_RE = re.compile(r"(\w+):\s*\{\s*kind:\s*'(?:word|words)'")

total = 0
for f in sorted(glob.glob('L5-content/lines/*.js')):
    s = io.open(f, encoding='utf-8').read()
    for m in ID_RE.finditer(s):
        tid = m.group(1)
        seg = s[m.end():m.end() + 1600]
        bm = BODY_RE.search(seg)
        sm = SLOT_RE.search(seg)
        if not bm or not sm:
            continue
        body = bm.group(1)
        wkeys = set(WKEY_RE.findall(sm.group(1)))
        if not wkeys:
            continue
        hits = [k for k in PAT.findall(body) if k in wkeys]
        if hits:
            total += 1
            print('%-14s %-12s %s' % (os.path.basename(f), tid, ','.join(hits)))

print('flagged', total)
