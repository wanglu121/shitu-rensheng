var path=require('path');var ROOT=path.resolve(__dirname,'..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
 .forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js');
['rng','perf','punish','salary','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L5-content/names.js');load('L5-content/orgs.js');
['template','instantiate','pool','generate','project','apply','panel'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L5-content/lines/index.js');
['gov','gov-inner','dev','fin','pub','edu','dept','gov-more','dev-more','fin-more','pub-more','mca','hrss','medins','health','natres','housing','mee','mem','samr','tax','tobacco','fsr','power','transport','commerce','agri','miit','org','prop','polaff','united','cyber','office','policy','justice','culture','audit','npc','court','proc','superv']
 .forEach(function(n){load('L5-content/lines/'+n+'.js');});
['postpath','worldtree','entry'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,E=ST.rt.engine,G=ST.svc.gen,I=ST.svc.inst,EN=ST.svc.entry;
var s=E.newRun(4242);
if (s&&s.entry&&s.entry.pending){try{EN.accept(s,0);}catch(e){}}
s.post.deptName='澄江镇人民政府';
s.post.band='town'; if(s.post.org){s.post.org.band='town';s.post.org.deptName='澄江镇人民政府';}
console.log('band',s.post.band,'line',I.lineOf(s),'lv',s.lv,'role',I.roleOf(s),'gate',JSON.stringify(I.gateOf(s.lv||0)));
if(G.purge){G.purge(s);}
G.monthly(s);
var evs=(s.monthEvents&&s.monthEvents.items)||[];
evs.forEach(function(it){
  var t=ST.content.templates.filter(function(x){return x.id===it.tplId;})[0];
  if(!t){console.log('  ',it.uid,it.tplId,'(chain/derived)');return;}
  console.log('  ',it.tplId,'|',t.title);
  console.log('     ',it.text||'');
});
