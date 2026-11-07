var path=require('path');
var ROOT=path.resolve(__dirname,'..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(n=>load('L0-config/'+n+'.js'));
load('L1-model/state.js');load('L2-services/rng.js');load('L2-services/perf.js');load('L2-services/punish.js');load('L2-services/salary.js');load('L2-services/promote.js');
load('L5-content/names.js');load('L2-services/template.js');load('L2-services/instantiate.js');load('L2-services/pool.js');load('L2-services/generate.js');load('L2-services/project.js');load('L2-services/apply.js');load('L2-services/panel.js');load('L5-content/lines/index.js');load('L5-content/lines/gov.js');load('L5-content/lines/gov-inner.js');load('L3-runtime/engine.js');
var ST=global.ST,E=ST.rt.engine;
var s=E.newRun(parseInt(process.argv[2]||'20261031',10)>>>0);
var t0=Date.now(), worst=0, worstM=0, guard=0;
while(!s.over && guard++<1200){
  var a=Date.now(); E.nextMonth(s); var d=Date.now()-a;
  if(d>worst){worst=d;worstM=guard;}
}
console.log('月数',guard,'总耗时',Date.now()-t0,'ms 最慢单月',worst,'ms @',worstM,'pool',(s.pool||[]).length);
