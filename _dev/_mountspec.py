# -*- coding: utf-8 -*-
import io, os, sys
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

def read(p):
    with io.open(p, encoding='utf-8') as f:
        return f.read()

def write(p, s):
    with io.open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)

# 1) index.html 挂载（thin-more5.js 之后）
p = os.path.join(BASE, 'index.html')
s = read(p)
old = '  <script src="L5-content/lines/thin-more5.js"></script>\n'
assert s.count(old) == 1, ('index anchor', s.count(old))
new = old + '  <script src="L5-content/lines/spec-gap.js"></script>\n'
write(p, s.replace(old, new))
print('index ok')

# 2) _dev 脚本加载清单
targets = ['_dev/_crossline.js', '_dev/_dbgdup.js', '_dev/_dbgfit.js', '_dev/_probe_fix.js', '_dev/repro_open.js']
for rel in targets:
    p = os.path.join(BASE, rel)
    s = read(p)
    n = s.count("'thin-more5'")
    assert n == 1, (rel, n)
    write(p, s.replace("'thin-more5'", "'thin-more5','spec-gap'"))
    print(rel, 'ok')
