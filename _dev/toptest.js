/* 3.3.1 顶层职务验收（用户 m22775：职级就十二级，主席/副主席是职务）
 * 1) 职级表仍是 12 档，不因 k主席/副主席 开新级
 * 2) 政议局席位按职务判：主席 / 副主席（总理由副主席兼任）/ 政议员（副总理兼任）
 * 3) 主席兼国家元首（一人二职）；副主席三席：常代会主任 / 总理 / 纪律委主席
 * 4) 委员会系统正职在 lv11 落「政议局主席」，政务院正职仍是「总理」 */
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
var ST=global.ST,PP=ST.svc.postpath,E=ST.rt.engine,C=ST.cfg.posts,R=ST.cfg.ranks;
var OK=0,BAD=0;
function chk(n,c,x){ if(c) OK++; else { BAD++; console.log('FAIL '+n+(x?('  : '+x):'')); } }

var s=E.newRun(20261205);

/* M0 1c：职级扩为 14 档（lv0–lv13），lv12 正国 / lv13 主席同为正国、无晋升关系。 */
chk('A1 职级 14 档', R.count===14, String(R.count));
chk('A2 lv12/lv13 封顶无上一级', R.list[12].minYears===null && R.list[13].minYears===null, String(R.list[12].minYears));
chk('A3 年限链 14 段', R.minYearsChain.length===14, String(R.minYearsChain.length));
chk('A4 lv13 主席存在', !!R.byLv(13) && R.byLv(13).short==='主席', 'byLv(13)='+JSON.stringify(R.byLv(13)));
Object.keys(C.TITLE).forEach(function(b){
  chk('A5 TITLE['+b+'] 14 档', C.TITLE[b].length===14, String(C.TITLE[b].length));
});
chk('A6 无政议局职级名', !/政议局/.test(String(C.TITLE.central[11])) && !/政议局/.test(String(C.TITLE.central[10])), String(C.TITLE.central[11]));

/* B 席位按职务判（M0 1c：主席 lv13 / 正国 lv12 / 副国 lv11 起） */
function seat(title,lv){ return C.politburoSeat({band:'central',lv:lv,title:title}); }
chk('B1 委员会中央主席→常委', seat('委员会中央主席',13)==='常委', String(seat('委员会中央主席',13)));
chk('B2 政务院总理→常委', seat('政务院总理',12)==='常委', String(seat('政务院总理',12)));
chk('B3 总理→常委', seat('总理',12)==='常委', String(seat('总理',12)));
chk('B4 政务院总理→常委', seat('政务院总理',12)==='常委', String(seat('政务院总理',12)));
chk('B5 民大常委会主任→常委', seat('民大常委会主任',12)==='常委', String(seat('民大常委会主任',12)));
chk('B6 纪律委员会书记→常委', seat('纪律委员会书记',11)==='常委', String(seat('纪律委员会书记',11)));
chk('B7 副总理→政议局委员', seat('副总理',11)==='委员', String(seat('副总理',11)));
chk('B8 正部级不进政议局', seat('部长',10)===null, String(seat('部长',10)));

/* C 头衔串接：政议局四名常委分别兼国家元首 / 政务院总理 / 民大常委会主任 / 纪律委员会主任 */
function roles(lv,title,kind,sys){
  return PP.roles({post:{band:'central',kind:kind,title:title,sys:sys||'gov',org:{top:''},depth:1,core:0.9,circle:0.6},
    lv:lv,seed:s.seed,entry:s.entry,worldAxis:s.worldAxis});
}
var chair=roles(13,'委员会中央主席','chief','committee');
chk('C1 委员会中央主席①段=政议局常委', /^政议局常委$/.test(chair.committee||''), String(chair.committee));
chk('C2 中央主席③段=兼国家元首', /委员会中央主席/.test(chair.admin||'') && /国家元首/.test(chair.admin||''), String(chair.admin));
chk('C3 政议局不设组委会（委员会机构）', !chair.board, String(chair.board));
var prem=roles(12,'总理','chief','gov');
chk('C4 总理①段=政议局常委', /^政议局常委$/.test(prem.committee||''), String(prem.committee));
chk('C5 总理③段=总理', prem.admin==='总理', String(prem.admin));
chk('C6 总理②段=政务院组委会书记', /政务院组委会书记$/.test(prem.board||''), String(prem.board));
var vprem=roles(11,'副总理','deputy','gov');
chk('C7 副总理①段=政议局委员', /^政议局委员$/.test(vprem.committee||''), String(vprem.committee));
var cch=roles(12,'民大常委会主任','exec','committee');
chk('C8 民大常委会主任①段=政议局常委、无组委会', /^政议局常委$/.test(cch.committee||'') && !cch.board, String(cch.committee)+' / '+String(cch.board));
chk('C9 委员无组委会', !roles(11,'政议局委员','deputy','committee').board, String(roles(11,'政议局委员','deputy','committee').board));

/* D 候选：同一个 lv11，委员会口给国家元首、政府口给总理 */
var rng=ST.svc.rng.stream(s,'t43');
var c1=PP.candidate(s,rng,{band:'central',lv:13,kind:'chief',sys:'committee'});
chk('D1 委员会口 lv13 → 委员会中央主席', c1.title==='委员会中央主席', c1.title);
var c2=PP.candidate(s,rng,{band:'central',lv:12,kind:'chief',sys:'gov'});
chk('D2 政府口 lv12 → 总理', c2.title==='总理', c2.title);
chk('D3 主席无组委会席位（委员会机构）', C.boardSeat({kind:c1.kind,title:c1.title,band:'central',sys:'committee'})===null,
  c1.kind+'/'+C.boardSeat({kind:c1.kind,title:c1.title,band:'central',sys:'committee'}));

console.log('\n'+(BAD===0?'✅ 全通过':'❌ 失败')+'（'+(OK+BAD)+' 项，失败 '+BAD+'）');
process.exit(BAD===0?0:1);
