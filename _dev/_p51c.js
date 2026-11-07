var fs=require('fs');var p='L2-services/appoint.js';var s=fs.readFileSync(p,'utf8');var n=0;
function rep(a,b){ if(s.indexOf(a)>=0){ s=s.split(a).join(b); n++; } else console.log('MISS: '+a.slice(0,58)); }

/* 「副主任」既可能是办公室副主任（内设，E₁），也可能是常议会副主任（选举，B₁）——
 * 用系统排除，避免把常议会副主任当成内设副职（m23222 实测踩到）。 */
rep("    if (kind === 'deputy' && /副(科长|股长|主任|处长)/.test(c.title || '')) {",
    "    if (kind === 'deputy' && sys !== 'peoplecongress' && sys !== 'supervisory' &&\n        /副(科长|股长|主任|处长)/.test(c.title || '')) {");

/* A₁ 提名：代理情形要提名为「副省长、代理省长人选」，否则 A₁ 与 B₂ 口径不一致 */
rep("      case 'A1':\n        return '经' + upper + '委员会' + date + '会议研究决定：同意' + self + '组委会建议，' +\n          name + '同志任' + self + '常议会常议员' + (org.board ? '、任' + self + '组委会' + boardRole(c) : '') +\n          '，提名为' + self + legal + '人选。原任职务按有关规定办理。';",
"      case 'A1': {\n        /* 代理情形：提名为「副省长、代理省长人选」（广东省长、江苏省长的真实路径） */\n        var nom = self + legal;\n        if (c && c.acting && /省|市|县|镇/.test('')) { /* 占位，下面统一处理 */ }\n        if (c && c.acting) {\n          var P1x = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;\n          if (P1x && P1x.GOV_CHIEF && P1x.GOV_CHIEF.test(legal)) {\n            var dpt = (band === 'province') ? '副省长' : (band === 'city' ? '副市长' : (band === 'county' ? '副县长' : '副镇长'));\n            nom = self + dpt + '、代理' + legal;\n          }\n        }\n        return '经' + upper + '委员会' + date + '会议研究决定：同意' + self + '组委会建议，' +\n          name + '同志任' + self + '常议会常议员' + (org.board ? '、任' + self + '组委会' + boardRole(c) : '') +\n          '，提名为' + nom + '人选。原任职务按有关规定办理。';\n      }");
fs.writeFileSync(p,s,'utf8');console.log('patched '+n);
