# -*- coding: utf-8 -*-
"""第二轮：把余下的会议名称语序统一（含 dismissBodyOf 免职通知）"""
import io, re
P = 'L2-services/appoint.js'
s = io.open(P, encoding='utf-8').read()
n = 0

# 形如：'经' + <机关表达式> + date + '会议研究决定：...'
#  →   '经' + date + <机关表达式> + '会议研究决定：...'
# 机关表达式里可能含「常委会」，统一保留；「常委会会议」连写即规范简称。
pat = re.compile(r"'经' \+ ([^;\n]+?) \+ date \+ '(会议研究决定[^']*)'")
def sub(m):
    global n
    n += 1
    expr = m.group(1)
    # 把「+ '常委会'」并入机关表达式，避免出现「常委会」在前、date 在中
    expr = expr.replace(" + '常委会'", " + '常委会'")
    return "'经' + date + " + expr + " + '" + m.group(2) + "'"
s2 = pat.sub(sub, s)

# 「经中央委员会（…）」+ date + 会议 的特例
old = "'经中央委员会（政议局主持日常工作）' + date + '会议研究决定："
if old in s2:
    s2 = s2.replace(old, "'经' + date + '中央委员会（政议局主持日常工作）会议研究决定：")
    n += 1

# 「A0 组委会」已处理，A0 免职侧同样口径
s2 = s2.replace("+ '组委会' + date + '会议研究决定'", "+ date + '组委会会议研究决定'")

io.open(P, 'w', encoding='utf-8', newline='').write(s2)
print('replacements:', n)
print('remaining date-before-meeting:', s2.count("+ date + '会议"))
