'use strict';
var path=require('path');var ROOT=path.resolve(__dirname,'..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','panel','settle','score','scale','slot','matrix','chain','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){load('L0-config/'+n+'.js');});
['L1-model/state.js','L2-services/rng.js','L2-services/perf.js','L2-services/punish.js','L2-services/salary.js','L2-services/promote.js','L5-content/names.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L5-content/lines/index.js','L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L3-runtime/engine.js'].forEach(load);
var ST=global.ST;var play=require('./_play.js')(ST);
['good','avg','mix'].forEach(function(mode){
  var cnt={};
  var orig=ST.svc.promote.tryPromote;
  ST.svc.promote.tryPromote=function(s){var r=orig(s);var k=r.called?(r.ok?'hit':'miss'):('block:'+(r.reason||'').slice(0,6));cnt[k]=(cnt[k]||0)+1;return r;};
  for(var i=0;i<60;i++){
    var s=ST.rt.engine.newRun(31000+i*211,{});var g=0;
    while(!s.over&&g++<900){play(s,mode);ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');}
  }
  ST.svc.promote.tryPromote=orig;
  console.log(mode,JSON.stringify(cnt));
});
