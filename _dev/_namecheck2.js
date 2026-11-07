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
var tests=[
  ['委员会中央主席', {band:'national',lv:11,kind:'chief',title:'委员会中央主席',sys:'committee'}],
  ['纪律委员会书记', {band:'national',lv:10,kind:'chief',title:'纪律委员会书记',sys:'committee'}],
  ['民大常委会主任', {band:'national',lv:10,kind:'chief',title:'民大常委会主任',sys:'committee'}],
  ['政议局委员', {band:'national',lv:10,kind:'deputy',title:'政议局委员',sys:'committee'}],
];
tests.forEach(function(t){
  var rng=ST.svc.rng.stream(E.newRun(20261225),'p');
  var c=PP.candidate(E.newRun(20261225),rng,t[1]);
  c.kind=t[1].kind; c.title=t[1].title; c.band=t[1].band; c.sys=t[1].sys;
  var st={post:c,lv:t[1].lv,seed:20261225,worldAxis:{flavor:'coastal'},entry:{line:'committee'}};
  var r=PP.roles(st);
  var all=[r.committee,r.board,r.admin].filter(Boolean).join('，');
  console.log(t[0]+': '+all);
});
