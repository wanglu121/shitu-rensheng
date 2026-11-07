# -*- coding: utf-8 -*-
"""打印指定模板的 title/body/slots，方便人工改写。用法：python _dev/_dump_tpl.py thin-more.js samr.C7.c ..."""
import io, re, sys, os

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
files = {}
want = sys.argv[1:]
cur_file = None
tpls = []
for f in sorted(os.listdir('L5-content/lines')):
    if not f.endswith('.js'):
        continue
    s = io.open(os.path.join('L5-content/lines', f), encoding='utf-8').read()
    for m in re.finditer(r"id:\s*'([^']+)'", s):
        tid = m.group(1)
        seg = s[m.end():m.end() + 1600]
        t = {}
        for key in ('phase', 'roles', 'size', 'cluster', 'source', 'decay', 'flags', 'title', 'body'):
            km = re.search(key + r":\s*('([^'\\]|\\.)*'|\[[^\]]*\]|\{[^}]*\}|\w+)", seg)
            if km:
                t[key] = km.group(1)
        sm = re.search(r'slots:\s*\{([^}]*)\}', seg)
        t['slots'] = sm.group(1) if sm else ''
        t['id'] = tid
        t['file'] = f
        tpls.append(t)

for w in want:
    for t in tpls:
        if t['id'] == w:
            print('==== %s  [%s]' % (t['id'], t['file']))
            for k in ('phase', 'roles', 'size', 'cluster', 'source', 'decay', 'flags', 'title', 'body', 'slots'):
                if k in t:
                    print('  %-8s %s' % (k, t[k]))
