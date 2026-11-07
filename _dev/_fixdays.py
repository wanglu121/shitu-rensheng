# 修正 {days} 的重复单位病句。
#
# 背景：instantiate.js 的 fillSlot 里
#     case 'days': return I.days(s, rng, size) + '个工作日';
# 也就是说 {days} 本身已经渲染成「39个工作日」。
# 但语料里有 95 处写成「{days}天内」，渲染出来是「39个工作日天内」。
# 统一做法：删掉紧跟 {days} 的「天」字，保留 {days} 里的「个工作日」。
#     「{days}天内」→「{days}内」
#     「{days}天后」→「{days}后」
#     「存满{days}天」→「存满{days}」
import glob
import io
import re

PAT = re.compile(r'\{days\}\s*天')
total = 0
for p in sorted(glob.glob('L5-content/lines/*.js')):
    s = io.open(p, encoding='utf-8').read()
    n = len(PAT.findall(s))
    if not n:
        continue
    s2 = PAT.sub('{days}', s)
    io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
    total += n
    print('%-42s %3d' % (p.replace('L5-content/lines/', ''), n))

print('---- 共修 %d 处 ----' % total)

# 复核：不应再有 {days}天
left = 0
for p in glob.glob('L5-content/lines/*.js'):
    left += len(PAT.findall(io.open(p, encoding='utf-8').read()))
print('残留 {days}天：%d' % left)
