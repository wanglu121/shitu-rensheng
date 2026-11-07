var path=require('path'),fs=require('fs');
var ROOT=path.join(__dirname,'..');
function load(rel){ require(path.join(ROOT,rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js'); load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(function(f){return /\.js$/.test(f)&&f!=='index.js';}).sort().forEach(function(f){try{load('L5-content/lines/'+f);}catch(e){}});
['template','instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,PP=ST.svc.postpath,E=ST.rt.engine;

/* 全量检查：部长/副部长/局长 等是否挂了错的委员会身份 */
var tests=[
  ['部长', {band:'national',lv:9,kind:'chief',title:'部长',sys:'gov'}],
  ['副部长', {band:'national',lv:9,kind:'deputy',title:'副部长',sys:'gov'}],
  ['省长', {band:'province',lv:8,kind:'chief',title:'省长',sys:'gov'}],
  ['副省长', {band:'province',lv:8,kind:'deputy',title:'副省长',sys:'gov'}],
  ['市长', {band:'city',lv:6,kind:'chief',title:'市长',sys:'gov'}],
  ['副市长', {band:'city',lv:6,kind:'deputy',title:'副市长',sys:'gov'}],
  ['县长', {band:'county',lv:4,kind:'chief',title:'县长',sys:'gov'}],
  ['副县长', {band:'county',lv:4,kind:'deputy',title:'副县长',sys:'gov'}],
  ['县委书记', {band:'county',lv:4,kind:'chief',title:'县委书记',sys:'committee'}],
  ['县委副书记', {band:'county',lv:3,kind:'exec',title:'县委副书记',sys:'committee'}],
  ['县委常委', {band:'county',lv:3,kind:'deputy',title:'县委常委',sys:'committee'}],
];
tests.forEach(function(t){
  var s=E.newRun(20261225);
  var rng=ST.svc.rng.stream(s,'p');
  var c=PP.candidate(s,rng,t[1]);
  c.kind=t[1].kind; c.title=t[1].title; c.band=t[1].band; c.sys=t[1].sys;
  var st={post:c,lv:t[1].lv,seed:20261225,worldAxis:{flavor:'coastal'},entry:{line:t[1].sys==='committee'?'committee':'gov'}};
  var r=PP.roles(st);
  var all=[r.committee,r.board,r.admin].filter(Boolean).join('，');
  console.log(t[0]+': '+all);
});
