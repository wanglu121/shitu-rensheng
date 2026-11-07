# -*- coding: utf-8 -*-
"""批量改写 thin-more/2/3 里「word 槽 + 计数词」病句（用户 m10955③）。

每处都把槽换成实指数量，或改成不带槽的完整句子；改完不再出现
「立案普查专项经费件」「七个社有资产保值增值项目」这类不通的搭配。
"""
import io, os

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

PAIRS = [
    ('L5-content/lines/thin-more.js', [
        ('本庭有{samr}件超六个月未结', '本庭有三件超六个月未结'),
        ('评级底表要报{samr}家小贷公司', '评级底表要报十七家小贷公司'),
        ('{samr}个街道这个月全报', '七个街道这个月全报'),
        ('{samr}个小区报上来要改', '十一个小区报上来要改'),
        ('{samr}项目红线内还剩一户', '征收项目红线内还剩一户'),
        ('{samr}个图斑下发', '四十三个图斑下发'),
        ('本次会议收到{samr}件建议', '本次会议收到一百三十七件建议'),
        ('入夏以来{samr}个台区报低电压', '入夏以来九个台区报低电压'),
        ('{samr}件移送来的案子', '五件移送来的案子'),
        ('系统里{samr}个零售户', '系统里两百多个零售户'),
        ('上级要{samr}名新的社会阶层代表人士', '上级要三十名新的社会阶层代表人士'),
        ('按计划对{samr}处活动场所做安全检查', '按计划对十一处活动场所做安全检查'),
        ('这个月收到{samr}条问题线索', '这个月收到四十六条问题线索'),
        ('去年处理的{samr}人', '去年处理的十四人'),
    ]),
    ('L5-content/lines/thin-more2.js', [
        ('你手上的台账立案{place}件、结案数比立案数还多两件',
         '你手上的台账立案数和{place}报上来的对不上，结案数比立案数还多两件'),
        ('处里自查发现风险线索台账{place}条里', '处里自查发现风险线索台账一百三十七条里'),
        ('窗口积压的竣工验收备案有{place}件', '窗口积压的竣工验收备案有六十多件'),
        ('登记中心积压{place}件', '登记中心积压三百多件'),
    ]),
    ('L5-content/lines/thin-more3.js', [
        ('{place}人代会收到代表建议{place}件要交办', '这次人代会收到代表建议一百二十件要交办'),
        ('{place}线索台账{place}条，你发现', '线索台账两百多条，你发现'),
    ]),
]

for path, pairs in PAIRS:
    s = io.open(path, encoding='utf-8').read()
    for old, new in pairs:
        n = s.count(old)
        if n != 1:
            raise SystemExit('!! %s 命中 %d 次: %s' % (path, n, old))
        s = s.replace(old, new)
    # samr.C7.c 的 place 槽改成真地名槽（剩下唯一一处 body 带 {place} 的统计口径句）
    if path.endswith('thin-more2.js'):
        s = s.replace("{ place: { kind: 'word', cluster: 'statistics' } }",
                      "{ place: { kind: 'place' } }")
    io.open(path, 'w', encoding='utf-8', newline='\n').write(s)
    print('ok', path)
