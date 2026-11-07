var path=require('path'),fs=require('fs');
var ROOT=path.join(__dirname,'..');
function load(rel){ require(path.join(ROOT,rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js'); load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(function(f){return /\.js$/.test(f)&&f!=='index.js';}).sort().forEach(function(f){try{load('L5-content/lines/'+f);}catch(e){}});
['template','instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,E=ST.rt.engine,G=ST.svc.gen,PL=ST.svc.pool;
var s=E.newRun(20261225);
var stats={poolDrawn:0,onFly:0,months:[]};
for(var i=0;i<12;i++){
  var beforePool=(s.pool||[]).length;
  var beforePushable=(s.pool||[]).filter(function(x){return PL.pushable(s,x);}).length;
  E.nextMonth(s);
  var evs=s.monthEvents && s.monthEvents.items ? s.monthEvents.items : (s.monthEvents||[]);
  var nPool=evs.filter(function(x){return x&&!x.incident&&x.uid&&/^t/.test(x.uid);}).length;
  var nFly=evs.filter(function(x){return x&&!x.incident&&!(x.uid&&/^t/.test(x.uid));}).length;
  stats.poolDrawn+=nPool; stats.onFly+=nFly;
  stats.months.push({m:i+1,poolBefore:beforePool,pushableBefore:beforePushable,poolDrawn:nPool,onFly:nFly,poolAfter:(s.pool||[]).length});
}
stats.months.forEach(function(x){
  console.log('月'+x.m+': 池前'+x.poolBefore+' 可推'+x.pushableBefore+' → 池出'+x.poolDrawn+' 现生成'+x.onFly+' 池后'+x.poolAfter);
});
console.log('总计: 池出'+stats.poolDrawn+' 现生成'+stats.onFly);
