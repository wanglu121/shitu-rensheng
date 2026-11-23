/* 全链路任命程序验收（m23038）：科员 → 主任科员 → 副科长 → … → 政议局主席
 * 每一级、每一体系都对照现实程序（架空名词映射：
 *   委员会=党委、政议局=政治局、常议会=人大常委会、民代会=人民代表大会、
 *   民大常委会=人大常委会、政务院=国务院、组委会=党组、元首=国家主席） */
var path=require('path'),fs=require('fs');
var ROOT=path.join(__dirname,'..');
function load(rel){ require(path.join(ROOT,rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(function(f){return /\.js$/.test(f)&&f!=='index.js';}).sort().forEach(function(f){try{load('L5-content/lines/'+f);}catch(e){}});
['template','instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,AP=ST.svc.appoint,E=ST.rt.engine;
var OK=0,BAD=0;
function chk(n,c,x){ if(c) OK++; else { BAD++; console.log('FAIL '+n+(x?('  : '+x):'')); } }
var s=E.newRun(20261225);

function seq(c){ return AP.sequence(s,c,'promote').seq.join('+'); }
var R=[
 ['科员（录用定级）','E1',{kind:'staff',title:'科员',lv:0,band:'county',sys:'gov',deptName:'财政局',display:'科员'}],
 ['主任科员（职级晋升）','E1',{kind:'clerk',title:'主任科员',lv:1,band:'county',sys:'gov',deptName:'财政局',display:'主任科员'}],
 ['副科长（内设副职）','E1',{kind:'inner',title:'副科长',lv:2,band:'city',sys:'gov',deptName:'财政局',display:'副科长',org:{mid:'预算'}}],
 ['科长（内设正职）','E1',{kind:'inner',title:'科长',lv:3,band:'city',sys:'police',deptName:'公安局',display:'科长',org:{mid:'治安管理'}}],
 ['处长（省直内设）','E1',{kind:'inner',title:'处长',lv:5,band:'province',sys:'committee',deptName:'组织部',display:'处长',org:{mid:'干部一处'}}],
 ['县直局长（组成部门正职）','A1p+B2',{kind:'chief',title:'局长',lv:3,band:'county',sys:'gov-dept',deptName:'财政局',display:'局长'}],
 ['县直副局长（政府任命）','C',{kind:'deputy',title:'副局长',lv:2,band:'county',sys:'gov-dept',deptName:'财政局',display:'副局长'}],
 ['副县长（上级提名+常代会）','A1+B2',{kind:'deputy',title:'副县长',lv:4,band:'county',sys:'gov',deptName:'人民政府',display:'副县长'}],
 ['县长（民代会选举）','A1+B1',{kind:'chief',title:'县长',lv:5,band:'county',sys:'gov',deptName:'人民政府',display:'县长'}],
 ['市长（民代会选举）','A1+B1',{kind:'chief',title:'市长',lv:7,band:'city',sys:'gov',deptName:'人民政府',display:'市长'}],
 ['省长（民代会选举）','A1+B1',{kind:'chief',title:'省长',lv:9,band:'province',sys:'gov',deptName:'人民政府',display:'省长'}],
 ['副市长（常代会）','A1+B2',{kind:'deputy',title:'副市长',lv:6,band:'city',sys:'gov',deptName:'人民政府',display:'副市长'}],
 ['副省长（常代会）','A1+B2',{kind:'deputy',title:'副省长',lv:8,band:'province',sys:'gov',deptName:'人民政府',display:'副省长'}],
 ['法院院长（上级党委提名+民代会选举）','A1+B1',{kind:'chief',title:'院长',lv:5,band:'county',sys:'court',deptName:'人民法院',display:'院长'}],
 ['检察长（上级党委提名+选举+上级批准）','A1+B1+D',{kind:'chief',title:'检察长',lv:5,band:'county',sys:'procuratorate',deptName:'人民检察院',display:'检察长'}],
 ['法院庭长（常代会任免）','B2',{kind:'inner',title:'庭长',lv:3,band:'county',sys:'court',deptName:'人民法院',display:'庭长',org:{mid:'民事审判'}}],
 ['检察员（常代会任免）','B2',{kind:'inner',title:'检察员',lv:3,band:'county',sys:'procuratorate',deptName:'人民检察院',display:'检察员'}],
 ['部长（总理提名+民代会决定）','P2+P2d',{kind:'chief',title:'部长',lv:9,band:'national',sys:'gov',deptName:'财政部',display:'部长'}],
 ['副总理（政议局委员确认+民代会决定）','P1+P2+P2d',{kind:'deputy',title:'副总理',lv:10,band:'national',sys:'gov',deptName:'政务院',display:'副总理'}],
 ['总理（元首提名+民代会决定）','P2+P2d',{kind:'chief',title:'总理',lv:11,band:'national',sys:'gov',deptName:'政务院',display:'总理'}],
 ['政议局副主席（委员会选举）','P1+P2',{kind:'exec',title:'政议局副主席',lv:11,band:'national',sys:'committee',deptName:'政议局',display:'政议局副主席'}],
 ['副检察长（县级，检察长提请常代会）','B2',{kind:'deputy',title:'副检察长',lv:3,band:'county',sys:'procuratorate',deptName:'人民检察院',display:'副检察长'}],
 ['副检察长（省级）','B2',{kind:'deputy',title:'副检察长',lv:7,band:'province',sys:'procuratorate',deptName:'人民检察院',display:'副检察长'}],
 ['副检察长（最高检）','B2',{kind:'deputy',title:'副检察长',lv:9,band:'national',sys:'procuratorate',deptName:'人民检察院',display:'副检察长'}],
 ['法院副院长（院长提请）','B2',{kind:'deputy',title:'副院长',lv:4,band:'county',sys:'court',deptName:'人民法院',display:'副院长'}],
 ['政议局主席（委员会+国家两段）','P1+P2',{kind:'chief',title:'政议局主席',lv:11,band:'national',sys:'committee',deptName:'政议局',display:'政议局主席'}]
];
R.forEach(function(r){ var got=seq(r[2]); chk('链路 '+r[0]+' → '+r[1], got===r[1], '实得 '+got); });

/* 每一级的文书都要有发文机关/文号/主送（公告体除外） */
(function checkDocs(){
  R.forEach(function(r){
    var pk=AP.appointPack(s,r[2],'promote');
    pk.files.forEach(function(f){
      chk('文书 '+r[0]+' '+f.type+' 有发文机关', !!f.org, f.org);
      chk('文书 '+r[0]+' '+f.type+' 有文号', !!f.docNo, f.docNo);
    });
  });
})();

(function checkLegalPost(){
  var c1={kind:'deputy',title:'副检察长',lv:3,band:'county',sys:'procuratorate',deptName:'人民检察院',display:'副检察长'};
  var pk=AP.appointPack(s,c1,'promote');
  var b=pk.files[0];
  chk('副检察长文书：检察长提请', /根据.+人民检察院检察长提请/.test(b.body), b.body);
  chk('副检察长文书：机关全称', /人民检察院副检察长/.test(b.body), b.body);
  chk('副检察长文书：不写组委会提请', !/组委会提请/.test(b.body), b.body);
  chk('副检察长文书：标题为「任免」', /关于任免/.test(b.docTitle), b.docTitle);
  var c2={kind:'deputy',title:'副检察长',lv:9,band:'national',sys:'procuratorate',deptName:'人民检察院',display:'副检察长'};
  var pk2=AP.appointPack(s,c2,'promote');
  chk('最高检副检察长：最高人民检察院', /最高人民检察院副检察长/.test(pk2.files[0].body), pk2.files[0].body);
  chk('最高检副检察长：文号为全国民大常', /^全国民大常〔/.test(pk2.files[0].docNo), pk2.files[0].docNo);
  chk('最高检副检察长：不出现「中央」', !/中央/.test(pk2.files[0].docNo), pk2.files[0].docNo);
})();
(function namingCheck(){
  var c3={kind:'deputy',title:'副检察长',lv:3,band:'county',sys:'procuratorate',deptName:'人民检察院',display:'副检察长'};
  var f=AP.appointPack(s,c3,'promote').files;
  var all=f.map(function(x){return x.org+x.body+x.docTitle+x.docNo;}).join('|');
  chk('名称统一：人大常设机关写作「民大常委会」', /民大常委会/.test(all), all.slice(0,60));
  chk('名称统一：人大机构不写作「常议会」', !/常议会/.test(all), all.slice(0,80));
  chk('名称统一：不出现「民众代表大会常务委员会」', !/民众代表大会常务委员会/.test(all));
  var c4={kind:'chief',title:'县长',lv:5,band:'county',sys:'gov',deptName:'人民政府',display:'县长'};
  var g=AP.appointPack(s,c4,'promote').files.filter(function(x){return x.type==='B1';})[0];
  chk('名称统一：全会写作「民众代表大会」', /民众代表大会/.test(g.org+g.body), g.org);
})();
(function checkBoardAppoint(){
  /* m23184：组委会（党组）职务是**另一套任命**，与行政职务分开，由批准设立的委员会发文 */
  var c={kind:'chief',title:'局长',lv:3,band:'county',sys:'gov-dept',deptName:'财政局',display:'局长'};
  var bd=AP.boardDoc(s,c);
  chk('组委会文书：由本级党委发文', /(省委|市委|县委|镇党委|委员会中央)$/.test(bd.org), bd.org);
  chk('组委会文书：文号为××委任〔年〕n号', /委任〔\d{4}〕\d+号$/.test(bd.docNo), bd.docNo);
  chk('组委会文书：主任标注书记', /书记/.test(bd.body), bd.body);
  chk('组委会文书：写明批准设立', /批准设立/.test(bd.body), bd.body);
  chk('组委会文书：标题含书记身份', /书记/.test(bd.docTitle), bd.docTitle);
  /* 副书记（副主任）只给分管日常工作的常务副职；普通副职是委员（条例第十四条「必要时设副书记」） */
  var c2={kind:'exec',title:'常务副局长',lv:2,band:'county',sys:'gov-dept',deptName:'财政局',display:'常务副局长'};
  var bd2=AP.boardDoc(s,c2);
  chk('组委会文书：常务副职标注副书记', /副书记/.test(bd2.body), bd2.body);
  var c2b={kind:'deputy',title:'副局长',lv:2,band:'county',sys:'gov-dept',deptName:'财政局',display:'副局长'};
  chk('组委会文书：普通副职是委员', /组委会成员/.test(AP.boardDoc(s,c2b).body));
  var c3={kind:'inner',title:'科长',lv:2,band:'county',sys:'gov',deptName:'财政局',display:'科长'};
  chk('组委会文书：内设科长无席位无文书', AP.boardDoc(s,c3)===null);
  /* 派驻纪检监察组组长：由同级纪律检查委员会任命并派驻，不是本单位组委会任命 */
  var jw=AP.disciplineDoc(s,c);
  chk('纪检组长：发文机关是纪律检查委员会', /纪律检查委员会$/.test(jw.org), jw.org);
  chk('纪检组长：文号为××纪任〔年〕n号', /纪任〔\d{4}〕\d+号$/.test(jw.docNo), jw.docNo);
  chk('纪检组长：写明派驻与参加组委会', /派驻/.test(jw.body) && /参加组委会/.test(jw.body), jw.body);
  chk('纪检组长：不由组委会发文', !/组委会研究决定/.test(jw.body), jw.body);
})();
(function checkMoreSystems(){
  /* 监察院：正职由本级民代会选举；副职由监察长提请常议会任免（监察法第九条口径） */
  var s1={kind:'chief',title:'监察长',lv:5,band:'county',sys:'supervisory',deptName:'监察院',display:'监察长'};
  chk('监察长：党委提名+民代会选举', seq(s1)==='A1+B1', seq(s1));
  var s2={kind:'deputy',title:'副监察长',lv:4,band:'county',sys:'supervisory',deptName:'监察院',display:'副监察长'};
  chk('副监察长：常议会任免', seq(s2)==='B2', seq(s2));
  var pkS2=AP.appointPack(s,s2,'promote');
  chk('副监察长：监察长提请', /监察院监察长提请/.test(pkS2.files[0].body), pkS2.files[0].body);
  /* 常议会正副职：由本级民代会选举（不是自己任命） */
  var p1={kind:'chief',title:'常议会主任',lv:6,band:'city',sys:'peoplecongress',deptName:'常议会',display:'常议会主任'};
  var p2={kind:'deputy',title:'常议会副主任',lv:4,band:'county',sys:'peoplecongress',deptName:'常议会',display:'常议会副主任'};
  chk('常议会主任：民代会选举', seq(p1)==='B1', seq(p1));
  chk('常议会副主任：民代会选举（不是内设自任）', seq(p2)==='B1', seq(p2));
  /* 政府正职两条路径：全会选举 / 常议会决定任命代理 */
  var g1={kind:'chief',title:'省长',lv:9,band:'province',sys:'gov',deptName:'人民政府',display:'省长',acting:false};
  var g2={kind:'chief',title:'省长',lv:9,band:'province',sys:'gov',deptName:'人民政府',display:'省长',acting:true};
  chk('省长：全会选举', seq(g1)==='A1+B1', seq(g1));
  /* m23404：用户核实——政府正职一律由本级民代会**全会选举**，不再有代理路径。 */
  chk('省长代理已取消：一律全会选举', seq(g2)==='A1+B1', seq(g2));
  var pkG=AP.appointPack(s,g2,'promote');
  var b2=pkG.files.filter(function(f){return f.type==='B2';})[0];
  var a1=pkG.files.filter(function(f){return f.type==='A1';})[0];
})();
(function checkPoliceDeputy(){
  /* m23350：公安局是政府组成部门——正职由人大常委会决定任命；副职由市政府任免（不进人大）；
   * 党委副书记（组委会副书记）由市委任命，两份文书分开。 */
  var pc={kind:'exec',title:'常务副局长',lv:3,band:'city',sys:'police',deptName:'公安局',display:'常务副局长'};
  chk('公安常务副局长：行政走政府任免', seq(pc)==='C', seq(pc));
  var pkP=AP.appointPack(s,pc,'promote');
  chk('公安常务副局长：政府文书由市政府发', /人民政府$/.test(pkP.files[0].org), pkP.files[0].org);
  chk('公安常务副局长：文书写全机关名', /市公安局副局长/.test(pkP.files[0].body), pkP.files[0].body);
  chk('公安常务副局长：常务只出现在明确分工', /明确.+为常务副职/.test(pkP.files[0].body), pkP.files[0].body);
  var gbP=pkP.board;
  chk('公安常务副局长：另发市委组委会文书', !!gbP && /(省委|市委|县委|镇党委|委员会中央)$/.test(gbP.org), gbP && gbP.org);
  chk('公安常务副局长：党内身份是副书记', /副书记/.test(gbP.docTitle + gbP.body), gbP.docTitle);
  var pd={kind:'deputy',title:'副局长',lv:2,band:'city',sys:'police',deptName:'公安局',display:'副局长'};
  chk('公安副局长：行政走政府任免', seq(pd)==='C', seq(pd));
  var pkD=AP.appointPack(s,pd,'promote');
  chk('公安副局长：党内身份是委员', /组委会成员/.test(pkD.board.docTitle), pkD.board.docTitle);
  var st3={post:{band:'city',kind:'deputy',title:'副局长',sys:'police',org:{top:'公安局'},depth:2,core:0.6,circle:0.5},lv:2,seed:s.seed,entry:{line:'pub'},worldAxis:s.worldAxis};
  var PPz = ST.svc.postpath;
  var duty=PPz.dutyText(st3);
  chk('公安副局长：分管是治安/刑侦/交通/法制', /治安管理|刑事侦查|交通管理|法制监督/.test(duty), duty);
  chk('公安副局长：不得出现商务流通', !/商务|流通|文化|教育/.test(duty), duty);
  var chiefP={kind:'chief',title:'局长',lv:4,band:'city',sys:'police',deptName:'公安局',display:'局长'};
  chk('公安局长：上级党委提名 + 人大选举政府副职 + 常委会决定任命局长 + 政府分工', seq(chiefP)==='A1+B1+B2+C', seq(chiefP));
  var pkC=AP.appointPack(s,chiefP,'promote');
  var b2c=pkC.files.filter(function(f){return f.type==='B2';})[0];
  chk('公安局长：常代会文书含机关全称', /市公安局局长/.test(b2c.body), b2c.body);
})();
console.log('\n'+(BAD===0?'✅ 全通过':'❌ 失败')+'（'+(OK+BAD)+' 项，失败 '+BAD+'）');
process.exit(BAD===0?0:1);
