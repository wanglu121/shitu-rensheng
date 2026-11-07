# -*- coding: utf-8 -*-
"""按用户 m12812 收紧 place 槽：邻县只能当警示参照，不能给邻县办事。
1) instantiate.js：case 'place' 去掉 25% 随机跨域；新增 case 'refplace'（永不等本辖区）。
2) gov-more.js 的 gov.C7.h：把「邻县某某零采用」改成「本县零采用 + 邻县被约谈」。
"""
import io
import re
import sys

BAD = 0


def read(p):
    with io.open(p, 'r', encoding='utf-8') as f:
        return f.read()


def write(p, s):
    with io.open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)


def must(cond, msg):
    global BAD
    if not cond:
        BAD += 1
        print('FAIL ' + msg)


# ---------- 1. instantiate.js ----------
P = 'L2-services/instantiate.js'
s = read(P)
start = s.find("      case 'place': {")
end = s.find("      case 'money': {")
must(start > 0 and end > start, 'instantiate: 找不到 place/money 分支')
if start > 0 and end > start:
    old = s[start:end]
    must(old.count("case 'place': {") == 1, 'instantiate: place 分支不唯一')
    new = """      case 'place': {
        /* 地名一律是玩家自己的辖区（用户 m12812：「邻县的作用是警示自己自查自纠的，
         * 不是用来给邻县办事的」）。玩家手上的活只能落在自己管的地方。
         * 事件里出现别的地名只有一种合法情形：当警示参照 —— 用 refplace 槽。 */
        var pb2 = (s.post && s.post.band) || 'county';
        var p = s.post || {};
        var own = pb2 === 'town' ? (p.town || '澄江镇')
          : pb2 === 'city' ? (p.city || '临水市')
          : (pb2 === 'province' || pb2 === 'national') ? (p.prov || '岳湾省')
          : (p.county || '随云县');
        if (pb2 === 'town' && rng.chance(0.45)) return own + '某村';
        return own;
      }
      case 'refplace': {
        /* 只作参照：邻县××被通报了、邻市××出了事，我们据此自查自纠。
         * 永不等于本辖区，也永远不该出现在「你去把这个事办了」的位置上。 */
        var pb3 = (s.post && s.post.band) || 'county';
        var p3 = s.post || {};
        var ownNames = [p3.town, p3.county, p3.city, p3.prov].filter(function (x) { return !!x; });
        var pool3, prefix3;
        if (pb3 === 'town' || pb3 === 'county') {
          pool3 = (ST.content.names.county || []).slice();
          prefix3 = '邻县';
        } else if (pb3 === 'city') {
          pool3 = (ST.content.names.city || []).slice();
          prefix3 = '邻市';
        } else {
          pool3 = (ST.content.names.prov || []).slice();
          prefix3 = '邻省';
        }
        pool3 = pool3.filter(function (n) { return ownNames.indexOf(n) < 0; });
        return prefix3 + (pool3.length ? rng.pick(pool3) : '河东');
      }
"""
    s = s[:start] + new + s[end:]
    write(P, s)
    print('ok  instantiate.js：place 去掉随机跨域，新增 refplace')

# ---------- 2. template.js 允许 refplace ----------
P = 'L2-services/template.js'
s = read(P)
must(s.count("'project'];") >= 1, 'template: SLOT_KINDS 锚点缺失')
s2 = s.replace("'place', 'money', 'days', 'project'];",
               "'place', 'refplace', 'money', 'days', 'project'];", 1)
must(s2 != s, 'template: SLOT_KINDS 未改到')
write(P, s2)
print('ok  template.js：SLOT_KINDS 加 refplace')

# ---------- 3. gov-more.js 的 gov.C7.h ----------
P = 'L5-content/lines/gov-more.js'
s = read(P)
old_title = "      title: '{place}的信息报送连续两个月零采用',"
new_title = "      title: '{place}的信息报送连续两个月零采用',"
old_body = ("      body: '市里每月通报信息采用数，{place}连续两个月一条没被采用，排名倒数第三。"
            "主任把通报拍在你桌上，让你想办法。可{dept}都说没什么可报的。',")
new_body = ("      body: '每月通报信息采用数，{place}连续两个月一条没被采用，排名倒数第三。"
            "{refplace}上个月就因为同样的问题被约谈过。"
            "主任把通报拍在你桌上，让你想办法。可{dept}都说没什么可报的。',")
old_slots = "      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },"
new_slots = "      slots: { place: { kind: 'place' }, refplace: { kind: 'refplace' }, dept: { kind: 'dept' } },"
must(s.count(old_body) == 1, 'gov-more: body 锚点不唯一')
must(s.count(old_slots) == 1, 'gov-more: slots 锚点不唯一')
s = s.replace(old_body, new_body, 1).replace(old_slots, new_slots, 1)
write(P, s)
print('ok  gov-more.js gov.C7.h：本县零采用 + 邻县被约谈作参照')

print('---- FAILED %d ----' % BAD)
sys.exit(1 if BAD else 0)
