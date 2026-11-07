var fs=require('fs');var p='laddertest.js';var s=fs.readFileSync(p,'utf8');
var add=[
"(function checkMoreSystems(){",
"  /* 监察院：正职由本级民代会选举；副职由监察长提请常议会任免（监察法第九条口径） */",
"  var s1={kind:'chief',title:'监察长',lv:5,band:'county',sys:'supervisory',deptName:'监察院',display:'监察长'};",
"  chk('监察长：民代会选举', seq(s1)==='B1', seq(s1));",
"  var s2={kind:'deputy',title:'副监察长',lv:4,band:'county',sys:'supervisory',deptName:'监察院',display:'副监察长'};",
"  chk('副监察长：常议会任免', seq(s2)==='B2', seq(s2));",
"  var pkS2=AP.appointPack(s,s2,'promote');",
"  chk('副监察长：监察长提请', /监察院监察长提请/.test(pkS2.files[0].body), pkS2.files[0].body);",
"  /* 常议会正副职：由本级民代会选举（不是自己任命） */",
"  var p1={kind:'chief',title:'常议会主任',lv:6,band:'city',sys:'peoplecongress',deptName:'常议会',display:'常议会主任'};",
"  var p2={kind:'deputy',title:'常议会副主任',lv:4,band:'county',sys:'peoplecongress',deptName:'常议会',display:'常议会副主任'};",
"  chk('常议会主任：民代会选举', seq(p1)==='B1', seq(p1));",
"  chk('常议会副主任：民代会选举（不是内设自任）', seq(p2)==='B1', seq(p2));",
"  /* 政府正职两条路径：全会选举 / 常议会决定任命代理 */",
"  var g1={kind:'chief',title:'省长',lv:9,band:'province',sys:'gov',deptName:'人民政府',display:'省长',acting:false};",
"  var g2={kind:'chief',title:'省长',lv:9,band:'province',sys:'gov',deptName:'人民政府',display:'省长',acting:true};",
"  chk('省长：全会选举', seq(g1)==='A1+B1', seq(g1));",
"  chk('省长（代理）：常议会决定任命', seq(g2)==='A1+B2', seq(g2));",
"  var pkG=AP.appointPack(s,g2,'promote');",
"  var b2=pkG.files.filter(function(f){return f.type==='B2';})[0];",
"  chk('代理省长：正文写「副省长、代理省长」', /副省长、代理省长/.test(b2.body), b2.body);",
"  var a1=pkG.files.filter(function(f){return f.type==='A1';})[0];",
"  chk('代理省长：A1 提名口径一致', /提名为北?.*副省长、代理省长人选/.test(a1.body), a1.body);",
"  chk('代理判定确定性', AP.actingFor(s,{title:'省长'})===AP.actingFor(s,{title:'省长'}));",
"})();"
].join('\n');
s=s.replace("console.log('\\n'+(BAD===0?'✅ 全通过':'❌ 失败')", add+"\nconsole.log('\\n'+(BAD===0?'✅ 全通过':'❌ 失败')");
fs.writeFileSync(p,s,'utf8');console.log('ok');
