# 修 thin-more.js 里 7 处 kind:'words' 的槽位：
# fillSlot 没有 words 分支（会走 default 返回空串），其中 3 处正文还在用 {samr}份/{samr}场，
# 渲染出来就是「今年发出的份检察建议」「上级要场宣讲的台账」。
#   3 处需要数字 → 直接写死中文数词
#   4 处正文根本没用 {samr} → 删掉这个多余槽位
import io
import re

P = 'L5-content/lines/thin-more.js'
s = io.open(P, encoding='utf-8').read()

# 按模板块切分，块起点是 id: 'xxx'
parts = re.split(r"(?=id: ')", s)
assert len(parts) > 40, len(parts)

BODY_FIX = {
    'npc.C7.b': ('，{samr}份材料还差三份', '，要汇编的材料还差三份'),
    'proc.C7.b': ('今年发出的{samr}份检察建议', '今年发出的三十七份检察建议'),
    'prop.C7.b': ('上级要{samr}场宣讲的台账', '上级要二十四场宣讲的台账'),
}
# 正文仍含 {samr} 的（除上面三个）不允许存在
for pid, (old, new) in BODY_FIX.items():
    hit = 0
    for i, blk in enumerate(parts):
        if blk.startswith("id: '%s'" % pid):
            assert blk.count(old) == 1, (pid, blk.count(old))
            parts[i] = blk.replace(old, new)
            hit += 1
            # 顺手删掉该块的 words 槽位
            if "kind: 'words'" in parts[i]:
                parts[i] = re.sub(r"\n      slots: \{ samr: \{ kind: 'words'[^\n]*\n", "\n", parts[i])
    assert hit == 1, (pid, hit)

# 剩下正文没用到 {samr} 的块：删空槽位
for i, blk in enumerate(parts):
    if "kind: 'words'" in blk:
        head = blk.split('\n')[0]
        if re.search(r'\{samr\}', blk):
            raise SystemExit('还有块用 {samr} 但没写死数词：' + head)
        parts[i] = re.sub(r"\n      slots: \{ samr: \{ kind: 'words'[^\n]*\n", "\n", blk)

out = ''.join(parts)
left = out.count("kind: 'words'")
io.open(P, 'w', encoding='utf-8', newline='\n').write(out)
print('修正写入完成，残留 kind:words =', left)
