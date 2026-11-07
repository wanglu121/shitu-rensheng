'use strict';
var path=require('path');var ROOT=path.resolve(__dirname,'..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','panel','settle','score','scale','slot','matrix','chain','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){load('L0-config/'+n+'.js');});
['L1-model/state.js','L2-services/rng.js','L2-services/perf.js','L2-services/punish.js','L2-services/salary.js','L2-services/promote.js','L5-content/names.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L5-content/lines/index.js','L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L3-runtime/engine.js'].forEach(load);
var ST=global.ST;var play=require('./_play.js')(ST);
var s=ST.rt.engine.newRun(4321,{});
var last=null,starts=0,plays=0;
for(var i=0;i<240&&!s.over;i++){
  play(s,'good');
  var list=ST.svc.gen.instances(s);
  list.forEach(function(ev){
    if(ev.done){plays++;
      if(ev.scope!=='internal'&&ev.size>=1.5) last=ev;
    }
  });
  starts=(s.projects||[]).length;
  ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
}
console.log('plays',plays,'chains',starts,'sample big',last&&[last.tplId,last.size,last.scope].join('/'));
