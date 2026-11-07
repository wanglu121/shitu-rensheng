'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r){ require(path.join(ROOT, r)); }
['index','ranks','panel','settle','score','scale','slot','matrix','chain','move','powers','perf','salary','doc','econ','ending']
  .forEach(function(n){ load('L0-config/'+n+'.js'); });
['L1-model/state.js','L2-services/rng.js','L2-services/perf.js','L2-services/punish.js','L2-services/salary.js','L2-services/promote.js','L5-content/names.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L5-content/lines/index.js','L5-content/lines/gov.js',
 'L5-content/lines/gov-inner.js','L3-runtime/engine.js'].forEach(load);
var ST = global.ST;
var play = require('./_play.js')(ST);
['good','mix','lazy'].forEach(function(mode){
  var reasons = {}, kinds = {}, lvmax = 0, yrs = [];
  for (var n=0;n<20;n++){
    var s = ST.rt.engine.newRun(77000+n*137, {});
    var g=0;
    while(!s.over && g++<800){ play(s, mode); ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
    reasons[s.over && s.over.reason || 'none'] = (reasons[s.over && s.over.reason || 'none']||0)+1;
    kinds[s.post.kind] = (kinds[s.post.kind]||0)+1;
    lvmax = Math.max(lvmax, s.lv); yrs.push(Math.round(ST.model.monthsInGame(s)/12));
  }
  yrs.sort(function(a,b){return a-b;});
  console.log(mode, 'over', JSON.stringify(reasons), 'kind', JSON.stringify(kinds), 'lvmax', lvmax, 'yrs中位', yrs[10]);
});
