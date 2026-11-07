var fs=require('fs');
/* appoint：代理决定集中在一处（确定性），build 时落到 c.acting */
var p='L2-services/appoint.js'; var s=fs.readFileSync(p,'utf8');
var anchor="  AP.sequence = function (s, c, from) {";
var helper=[
"  /* 政府正职的「代理」判定（m23222）：闭会期间提拔为省/市/县长时，现实中先由常议会",
"   * 决定任命为副职并代理，待下次民代会选举转正（广东、江苏省长都是这个路径）。",
"   * 用 seed 派生，确定性可复现。 */",
"  AP.actingFor = function (s, c) {",
"    var P = ST.cfg && ST.cfg.posts;",
"    if (!P || !P.GOV_CHIEF || !P.GOV_CHIEF.test((c && c.title) || '')) return false;",
"    var h = hash32(String((s && s.seed || 1) + '|acting|' + AP.yearOf(s) + '|' + ((c && c.title) || '')));",
"    return (h % 100) < 40;",
"  };",
"",
"  AP.sequence = function (s, c, from) {"
].join('\n');
if(s.indexOf(anchor)>=0){ s=s.replace(anchor, helper); } else console.log('MISS seq anchor');
var b="  AP.build = function (s, c, from) {\n    var seq = AP.sequence(s, c, from);";
var b2="  AP.build = function (s, c, from) {\n    /* 代理标记先定下来，A₁ 与 B₂ 的口径才能一致 */\n    if (c && c.acting == null) c.acting = AP.actingFor(s, c);\n    var seq = AP.sequence(s, c, from);";
if(s.indexOf(b)>=0){ s=s.replace(b,b2); } else console.log('MISS build');
fs.writeFileSync(p,s,'utf8');console.log('appoint ok');
