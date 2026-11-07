# -*- coding: utf-8 -*-
"""第三轮：清掉剩下的「word 槽当具体名词用」的病句。"""
import io, os

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
PATH = 'L5-content/lines/thin-more.js'
s = io.open(PATH, encoding='utf-8').read()

PAIRS = [
    ('有人举报{samr}小作坊无证加工，现场只有一间民房',
     '有人举报一家小作坊无证加工，现场只有一间民房'),
    ('有人举报{samr}集市上有个摊子卖外地烟',
     '有人举报镇上集市有个摊子卖外地烟'),
]
for old, new in PAIRS:
    n = s.count(old)
    if n != 1:
        raise SystemExit('!! 命中 %d 次: %s' % (n, old))
    s = s.replace(old, new)

io.open(PATH, 'w', encoding='utf-8', newline='\n').write(s)
print('ok', PATH)
