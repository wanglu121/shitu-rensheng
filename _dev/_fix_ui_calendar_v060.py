# -*- coding: utf-8 -*-
"""L4-view/app.js：把所有「第 N 年 / 局内序号年月」显示统一改成真实公历年月。
注意：任期年限（层级 X 年 Y 月）、距退休年数、处分剩余年数是**时长**，不改。
"""
import io

p = 'L4-view/app.js'
s = io.open(p, encoding='utf-8').read()

def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    assert n == cnt, 'expect %d got %d for %r' % (cnt, n, old[:80])
    s = s.replace(old, new)

# 0) 统一显示 helper
rep("""  /* 展示用全量日志：模块内环形缓冲，只存文本，不进规则层、不写存档。
   * toast[] 仍只留 3 条供旧逻辑；logAll 供「完整日志」弹窗按页翻看。 */""",
"""  /* ---------------- 真实年月显示（用户 2026-11-11）----------------
   * 状态里一律存**局内年序号**（date.y / *.y），给人看时才翻译成真实公历年月。
   * 内部序号是 RNG 子流键、股价月序、任期月轴的基线，绝不写回或改写。
   * 「层级 3 年 5 月」「还剩 2 年」这类是**时长**，不在这里转换。 */
  function cal() { return ST.cfg && ST.cfg.calendar; }
  function ymText(o) {
    var C = cal();
    return C ? C.fmtObj(o, C.baseOf(S))
             : (((o && o.y) || 1) + '年' + ((o && o.m) || 1) + '月');
  }
  function calYear(seqY) {
    var C = cal();
    return C ? C.yearOfSeq(seqY, C.baseOf(S)) : (seqY || 1);
  }
  function nowLabel() {
    var C = cal();
    return C ? C.yearLabel(S) : (S.date.y + ' 年');
  }

  /* 展示用全量日志：模块内环形缓冲，只存文本，不进规则层、不写存档。
   * toast[] 仍只留 3 条供旧逻辑；logAll 供「完整日志」弹窗按页翻看。 */""")

# 1) 终局卡：加入真实入职年
rep("""      '在职 ' + S.date.y + ' 年 · ' + S.age + ' 岁',""",
"""      '入职 ' + (cal() ? cal().baseOf(S) : 2026) + ' 年 · 在职 ' + S.date.y + ' 年 · ' + S.age + ' 岁',""")

# 2) 处分记录：年月 + 解除年份
rep("""        one.appendChild(h('span', null, (p.y || 1) + ' 年' + (p.m || 1) + ' 月 · ' +
          (p.released ? ('已解除（' + (p.releasedY || p.endY || '') + ' 年）') : '处分期内') +
          (p.note ? ' · ' + p.note : '')));""",
"""        one.appendChild(h('span', null, ymText(p) + ' · ' +
          (p.released ? ('已解除（' + calYear(p.releasedY || p.endY || p.y) + ' 年）') : '处分期内') +
          (p.note ? ' · ' + p.note : '')));""")

# 3) 审查记录：年月
rep("""        one.appendChild(h('span', null, (r.y || 1) + ' 年' + (r.m || 1) + ' 月 · ' +""",
"""        one.appendChild(h('span', null, ymText(r) + ' · ' +""")

# 4) 新年日志
rep("""    else if (S.date.m === 1) pushLog('第 ' + S.date.y + ' 年开始了。');""",
"""    else if (S.date.m === 1) pushLog(nowLabel() + '开始了。');""")

# 5) 交往起始
rep("""        ['认识', F.courtMonths(S) + ' 个月（' + f.courtSince.y + ' 年 ' + f.courtSince.m + ' 月起）'],""",
"""        ['认识', F.courtMonths(S) + ' 个月（' + ymText(f.courtSince) + '起）'],""")

# 6) 成婚年月
rep("""      ['成婚', f.since ? (f.since.y + ' 年 ' + f.since.m + ' 月') : '—'],""",
"""      ['成婚', f.since ? ymText(f.since) : '—'],""")

# 7) 项目启动（卡片）
rep("""        '｜启动于 ' + p.startY + ' 年 ' + p.startM + ' 月';""",
"""        '｜启动于 ' + ymText({ y: p.startY, m: p.startM });""")

# 8) 存档副标题（原来拼成「第 第 3 年 5 月」）
rep("""    sub.textContent = '第 ' + info.dateStr + ' · ' +""",
"""    sub.textContent = info.dateStr + ' · ' +""")

# 9) 档案时间线（年度视图）
rep("""        when.textContent = e.y + '年' + e.m + '月';""",
"""        when.textContent = ymText(e);""")

# 10) 文书摘要：dateText 已是真实年月，别再重复拼一个序号年月（两处）
rep("""          sub.textContent = (d.org || '') + (d.dateText ? ' · ' + d.dateText : '') +
            ' · ' + (d.y || 1) + '年' + (d.m || 1) + '月';""",
"""          sub.textContent = (d.org || '') + ' · ' + (d.dateText || ymText(d));""")
rep("""    sub.textContent = (d.org || '') + (d.dateText ? ' · ' + d.dateText : '') +
      ' · ' + (d.y || 1) + '年' + (d.m || 1) + '月';""",
"""    sub.textContent = (d.org || '') + ' · ' + (d.dateText || ymText(d));""")

# 11) 文书落款（红头 / 普通各一处）
rep("""      foot.appendChild(h('div', null, d.dateText || ((d.y || 1) + ' 年 ' + (d.m || 1) + ' 月')));""",
"""      foot.appendChild(h('div', null, d.dateText || ymText(d)));""")
rep("""      foot2.appendChild(h('div', null, d.dateText || ((d.y || 1) + ' 年 ' + (d.m || 1) + ' 月')));""",
"""      foot2.appendChild(h('div', null, d.dateText || ymText(d)));""")

# 12) 履历行 / 最新一条
rep("""    row.appendChild(h('span', 'arch-when', e.y + '年' + e.m + '月'));""",
"""    row.appendChild(h('span', 'arch-when', ymText(e)));""")
rep("""        btn.appendChild(h('span', 'arch-when', last.y + '年' + last.m + '月'));""",
"""        btn.appendChild(h('span', 'arch-when', ymText(last)));""")

# 13) 历年考核：当年标签 + 进行中 + 历史年份（perfLog.year 是局内序号）
rep("""    row.appendChild(h('span', 'perf-y', S.date.y + ' 年'));""",
"""    row.appendChild(h('span', 'perf-y', nowLabel()));""")
rep("""    sh.body.appendChild(perfRowEl(S.date.y + ' 年（进行中）', y.score, bandTxt(y.band)));""",
"""    sh.body.appendChild(perfRowEl(calYear(S.date.y) + ' 年（进行中）', y.score, bandTxt(y.band)));""")
rep("""      sh.body.appendChild(perfRowEl(x.year + ' 年', x.score, bandTxt(x.band)));""",
"""      sh.body.appendChild(perfRowEl(calYear(x.year) + ' 年', x.score, bandTxt(x.band)));""")

# 14) 项目时间线：启动 + 每阶段结算（settled[].y/m 是局内序号）
rep("""            tl.appendChild(h('div', 'pj-tl-hd', '启动于 ' + p.startY + ' 年 ' + p.startM + ' 月'));""",
"""            tl.appendChild(h('div', 'pj-tl-hd', '启动于 ' + ymText({ y: p.startY, m: p.startM })));""")
rep("""              var lineTxt = x.y + '年' + x.m + '月 · 结算 ' + (x.pol > 0 ? '+' : '') +""",
"""              var lineTxt = ymText(x) + ' · 结算 ' + (x.pol > 0 ? '+' : '') +""")

# 15) 调试探针
rep("""          txt += ' || date=' + (SD.date ? (SD.date.y + '年' + SD.date.m + '月') : '?') +""",
"""          txt += ' || date=' + (SD.date ? (cal() ? cal().fmt(SD) : ymText(SD.date)) : '?') +""")

io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('ok', p, 'replacements done')
