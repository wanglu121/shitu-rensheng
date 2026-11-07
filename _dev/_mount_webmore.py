# -*- coding: utf-8 -*-
import io, re

ROOT = ''

# 1) index.html：在 spec-gap.js 之后挂载 web-more.js
p = ROOT + 'index.html'
s = io.open(p, encoding='utf-8').read()
if 'web-more.js' not in s:
    anchor = '  <script src="L5-content/lines/spec-gap.js"></script>\n'
    assert s.count(anchor) == 1, ('anchor', s.count(anchor))
    s = s.replace(anchor, anchor + '  <script src="L5-content/lines/web-more.js"></script>\n')
    io.open(p, 'w', encoding='utf-8', newline='\n').write(s)
    print('index.html: mounted')
else:
    print('index.html: already')

# 2) _dev 脚本：加载清单补 'web-more'
FILES = ['_dev/_probe_fix.js', '_dev/_dbgdup.js', '_dev/_crossline.js',
         '_dev/_dbgfit.js', '_dev/repro_open.js']
for f in FILES:
    p = ROOT + f
    s = io.open(p, encoding='utf-8').read()
    if "'web-more'" in s:
        print(f + ': already')
        continue
    n = s.count("'spec-gap'")
    assert n == 1, (f, n)
    s = s.replace("'spec-gap'", "'spec-gap','web-more'")
    io.open(p, 'w', encoding='utf-8', newline='\n').write(s)
    print(f + ': ok')
