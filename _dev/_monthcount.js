var path=require('path'),fs=require('fs');
var ROOT=path.join(__dirname,'..');
function load(rel){ require(path.join(ROOT,rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js'); load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(function(f){return /\.js$/.test(f)&&f!=='index.js';}).sort().forEach(function(f){try{load('L5-content/lines/'+f);}catch(e){}});
['template','instantiate','pool','linkage','generate','project','apply','panel','perf','punish','salary','rest','family','asset','expense','worldtree','worldaxis','people','postpath','entry','offers','appoint','promote'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L3-runtime/engine.js');
var ST=global.ST,E=ST.rt.engine,G=ST.svc.gen;
var s=E.newRun(20261225);
var counts=[];
for(var i=0;i<12;i++){
  E.nextMonth(s);
  var evs=s.monthEvents && s.monthEvents.items ? s.monthEvents.items : (s.monthEvents||[]);
  counts.push(evs.filter(function(x){return x&&!x.incident;}).length);
}
console.log('每月非突发件数: '+counts.join(','));
var min=Math.min.apply(null,counts);
console.log('最少: '+min+' 件');
/* 检查池里实际有多少可推卡 */
console.log('池大小: '+(s.pool||[]).length);
console.log('池内推able: '+(s.pool||[]).filter(function(x){return ST.svc.pool.pushable(s,x);}).length);
