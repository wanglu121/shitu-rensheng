# -*- coding: utf-8 -*-
"""web-more.js 收尾修正：
1) 选项 4 标了 overreach/corrupt 的，flags 里必须对应置真（T.check 的硬约束）；
2) fin.C1.f 是 size 1.5，不能只挂 C 角色位，补 D。
"""
import io, re

P = 'L5-content/lines/web-more.js'
s = io.open(P, encoding='utf-8').read()

MARK = "    {\n      id: '"
parts = s.split(MARK)
assert len(parts) == 39, ('blocks', len(parts))

out = [parts[0]]
fixed_flags, fixed_roles = 0, 0

for chunk in parts[1:]:
    tid = chunk.split("'", 1)[0]

    has_over = 'overreach: 1' in chunk
    has_cor = 'corrupt: 1' in chunk
    has_front = 'frontline: true' in chunk

    # 角色位修正
    if tid == 'fin.C1.f':
        old = "roles: ['C'], size: 1.5"
        assert chunk.count(old) == 1, ('roles', chunk.count(old))
        chunk = chunk.replace(old, "roles: ['C', 'D'], size: 1.5")
        fixed_roles += 1

    if has_over or has_cor or has_front:
        m = re.search(r"      flags: \{[^}]*\},\n", chunk)
        assert m, ('no flags', tid)
        new = ('      flags: { overreach: %s, corrupt: %s, frontline: %s },\n'
               % ('true' if has_over else 'false',
                  'true' if has_cor else 'false',
                  'true' if has_front else 'false'))
        if m.group(0) != new:
            chunk = chunk[:m.start()] + new + chunk[m.end():]
            fixed_flags += 1

    out.append(chunk)

s2 = MARK.join(out)
io.open(P, 'w', encoding='utf-8', newline='\n').write(s2)
print('flags 修正 %d 张，roles 修正 %d 张' % (fixed_flags, fixed_roles))
