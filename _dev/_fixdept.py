# -*- coding: utf-8 -*-
"""web-more.js 的 {dept} 语义修正。

问题：`case 'dept'` 抽的是「协作/对口部门」（pickExternal 排除本机关），
但我在 11 张里把它当成了「本机关/本系统/下级单位」用，渲染出
「办税厅市公安局报上来一户」「窗口市公安局问能不能通融」这类不通的句子。
修法：这些位置改成字面表述，并把这些块里已无用的 dept 槽删掉。
"""
import io, re

P = 'L5-content/lines/web-more.js'
s = io.open(P, encoding='utf-8').read()
orig = s

MARK = "    {\n      id: '"
parts = s.split(MARK)
assert len(parts) == 39, ('blocks', len(parts))

FIX = {
    'polaff.D2.b':  [('{dept}解释说', '该单位解释说')],
    'polaff.D4.a':  [('{dept}报上来的表里', '各单位报上来的表里')],
    'polaff.P3.a':  [('{dept}一名干部借调到上级单位', '本系统一名干部借调到上级单位')],
    'tax.C1.e':     [('{dept}说人手就这些', '分局说人手就这些')],
    'tax.C4.e':     [('办税厅{dept}报上来一户', '办税厅报上来一户')],
    'tax.C7.e':     [('{dept}建议把', '有人建议把'), ('按{dept}说的', '按他们说的')],
    'tobacco.C5.a': [('窗口{dept}问能不能通融', '窗口几个熟人问能不能通融')],
    'tobacco.D5.b': [('{dept}说可能是扫码时扫错了', '客户经理说可能是扫码时扫错了'),
                     ('让{dept}自己核一下', '让客户经理自己核一下')],
    'prop.C5.b':    [('{dept}说网点太多', '邮政管理部门说网点太多')],
    'dev.D1.e':     [('质疑函已经递到{dept}', '质疑函已经递到委里')],
    'fin.C7.f':     [('{dept}自评都是优秀', '各单位自评都是优秀'),
                     ('让{dept}把设备先搬出来摆好', '让他们把设备先搬出来摆好')],
}

out = [parts[0]]
n_text, n_slot = 0, 0

for chunk in parts[1:]:
    tid = chunk.split("'", 1)[0]
    if tid in FIX:
        for old, new in FIX[tid]:
            assert chunk.count(old) == 1, (tid, old, chunk.count(old))
            chunk = chunk.replace(old, new)
            n_text += 1
        # 该块不再引用 {dept} 时，删掉 dept 槽声明
        if '{dept}' not in chunk:
            pat = re.compile(r"slots: \{ dept: \{ kind: 'dept' \} \}")
            if pat.search(chunk):
                chunk = pat.sub('slots: {}', chunk)
                n_slot += 1
            else:
                pat2 = re.compile(r"dept: \{ kind: 'dept' \}, ")
                if pat2.search(chunk):
                    chunk = pat2.sub('', chunk)
                    n_slot += 1
    out.append(chunk)

s2 = MARK.join(out)
assert s2 != orig
io.open(P, 'w', encoding='utf-8', newline='\n').write(s2)
print('正文修正 %d 处，删除 dept 槽 %d 张' % (n_text, n_slot))
