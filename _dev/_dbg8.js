'use strict';
var path=require('path');var ROOT=path.resolve(__dirname,'..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','panel','settle','score','scale','slot','matrix','chain','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){load('L0-config/'+n+'.js');});
['L1-model/state.js','L2-services/rng.js','L2-services/perf.js','L2-services/punish.js','L2-services/salary.js','L2-services/promote.js','L5-content/names.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L5-content/lines/index.js','L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L3-runtime/engine.js'].forEach(load);
var ST=global.ST;var play=require('./_play.js')(ST);
var starters=ST.content.all().filter(function(t){return t.flags&&t.flags.chainStarter;}).map(function(t){return t.id;});
['good','avg'].forEach(function(mode){
  var starts=0, roleCnt={};
  for(var i=0;i<40;i++){
    var s=ST.rt.engine.newRun(51000+i*97,{});var g=0;
    while(!s.over&&g++<900){
      roleCnt[s.post.kind]=(roleCnt[s.post.kind]||0)+1;
      play(s,mode);
      (s.monthEvents.done||[]).forEach(function(r){ if(starters.indexOf(r.tplId)>=0) starts++; });
      ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    }
  }
  console.log(mode,'starter-plays',starts,'roles',JSON.stringify(roleCnt));
});
