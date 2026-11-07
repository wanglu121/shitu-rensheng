'use strict';
var path=require('path');var ROOT=path.resolve(__dirname,'..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','panel','settle','score','scale','slot','matrix','chain','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){load('L0-config/'+n+'.js');});
['L1-model/state.js','L2-services/rng.js','L2-services/perf.js','L2-services/punish.js','L2-services/salary.js','L2-services/promote.js','L5-content/names.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L5-content/lines/index.js','L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L3-runtime/engine.js'].forEach(load);
var ST=global.ST;
var all=ST.content.all();
var starters=all.filter(function(t){return t.flags&&t.flags.chainStarter;}).map(function(t){return t.id;});
console.log('starters',starters);
['good','avg','mix'].forEach(function(mode){
  var TIER={poor:0,pass:1,good:2,great:3};
  var seen=0, drawn=0;
  for(var i=0;i<40;i++){
    var s=ST.rt.engine.newRun(77000+i*137,{});var g=0;
    while(!s.over&&g++<900){
      var list=ST.svc.gen.instances(s);
      list.forEach(function(ev){
        if(ev.done) return;
        if(starters.indexOf(ev.tplId)>=0){seen++;}
        var opts=ev.opts.slice().sort(function(a,b){return TIER[b.tier]-TIER[a.tier];});
        var r=ST.svc.rng.stream(s,'pick').next();
        var ok=opts.filter(function(o){return o.tier!=='poor';});
        var pick = mode==='good'?opts[0] : mode==='lazy'?opts[opts.length-1] : (ok.length?ok[0]:opts[0]);
        if(ST.svc.gen.slotsLeft(s)>0){ var rec=ST.svc.gen.markDone(s,ev.uid,ev.opts.indexOf(pick)); if(rec) ST.svc.apply.delta(s,rec.d,{}); }
      });
      ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    }
    drawn += (s.projects||[]).length;
  }
  console.log(mode,'starter-seen',seen,'chains',(drawn/40).toFixed(2));
});
