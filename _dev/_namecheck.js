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

/* 关键岗位的头衔串接 */
var tests=[
  ['县长（县级）', {band:'county',lv:4,kind:'chief',title:'县长'}],
  ['常务副县长', {band:'county',lv:4,kind:'exec',title:'常务副县长'}],
  ['副县长', {band:'county',lv:4,kind:'deputy',title:'副县长'}],
  ['县长+常议员', {band:'county',lv:4,kind:'chief',title:'县长',circle:1.0}],
  ['市委组织部长', {band:'city',lv:6,kind:'chief',title:'组织部部长'}],
  ['省长', {band:'province',lv:8,kind:'chief',title:'省长'}],
  ['副省长', {band:'province',lv:8,kind:'deputy',title:'副省长'}],
  ['部长', {band:'national',lv:9,kind:'chief',title:'部长'}],
  ['副部长', {band:'national',lv:9,kind:'deputy',title:'副部长'}],
  ['副总理', {band:'national',lv:10,kind:'deputy',title:'副总理'}],
  ['总理', {band:'national',lv:11,kind:'chief',title:'总理'}],
  ['委员会中央主席', {band:'national',lv:11,kind:'chief',title:'委员会中央主席'}],
  ['纪律委员会书记', {band:'national',lv:10,kind:'chief',title:'纪律委员会书记'}],
  ['民大常委会主任', {band:'national',lv:10,kind:'chief',title:'民大常委会主任'}],
];
tests.forEach(function(t){
  var c=PP.candidate(E.newRun(20261225),ST.svc.rng.stream(E.newRun(20261225),'p'),{band:t[1].band,lv:t[1].lv,kind:t[1].kind,title:t[1].title,circle:t[1].circle||0.5});
  c.kind=t[1].kind; c.title=t[1].title; c.band=t[1].band; c.circle=t[1].circle||0.5;
  var st={post:c,lv:t[1].lv,seed:20261225,worldAxis:{flavor:'coastal'},entry:{line:'gov'}};
  var r=PP.roles(st);
  var all=[r.committee,r.board,r.admin].filter(Boolean).join('，');
  console.log(t[0]+': '+all);
});
