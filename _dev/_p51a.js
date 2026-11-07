var fs=require('fs');var p='L2-services/appoint.js';var s=fs.readFileSync(p,'utf8');var n=0;
function rep(a,b){ if(s.indexOf(a)>=0){ s=s.split(a).join(b); n++; } else console.log('MISS: '+a.slice(0,58)); }

/* 1) 常议会（人大常委会）主任/副主任/委员：由本级民代会**选举**产生（不是常议会自己任命） */
rep("    /* 民代会系统（常代会正副职）：当地民大常代会表决 */\n    if (sys === 'peoplecongress') {\n      return { seq: ['B2'], note: '当地民大常代会表决任命' };\n    }",
"    /* 常议会（人大常委会）主任/副主任/委员：由**本级民代会选举**产生（地方组织法），\n     * 实践中多由同级委员会书记或副书记兼任（用户 m23222「参考地方书记」）。 */\n    if (sys === 'peoplecongress') {\n      return { seq: ['B1'], note: '常议会正副职：本级民众代表大会选举（多由同级委员会书记/副书记兼任）' };\n    }");
rep("      if (sys === 'peoplecongress') return { seq: ['B2'], note: '全国民大常代会正副职：常代会任命' };",
    "      if (sys === 'peoplecongress') return { seq: ['B1'], note: '全国常议会正副职：全国民众代表大会选举' };");

/* 2) 政府正职的「代理」路径：闭会期间由常议会决定任命为副职并代理（广东省长/江苏省长的真实路径） */
rep("    if (kind === 'chief' && isGovChief) return { seq: ['A1', 'B1'], note: '政府正职：上级委员会提名为候选人 → 本级民众代表大会选举' };",
"    if (kind === 'chief' && isGovChief) {\n      if (c.acting) {\n        return { seq: ['A1', 'B2'], note: '政府正职（代理）：上级委员会提名 → 常议会决定任命为副职并代理，待下次民代会选举转正' };\n      }\n      return { seq: ['A1', 'B1'], note: '政府正职：上级委员会提名为候选人 → 本级民众代表大会选举' };\n    }");
fs.writeFileSync(p,s,'utf8');console.log('patched '+n);
