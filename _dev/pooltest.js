'use strict';
var path=require('path'); var ROOT=path.resolve(__dirname,'..'); global.window=global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/template.js','L5-content/lines/index.js',
 'L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L5-content/lines/dev.js','L5-content/lines/fin.js','L5-content/lines/pub.js',
 'L5-content/lines/gov-more.js','L5-content/lines/dev-more.js','L5-content/lines/fin-more.js','L5-content/lines/pub-more.js',
 'L1-model/state.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/entry.js','L2-services/instantiate.js',
 'L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/perf.js','L2-services/promote.js',
 'L2-services/punish.js','L2-services/salary.js','L2-services/rest.js','L2-services/family.js','L2-services/offers.js',
 'L2-services/panel.js','L3-runtime/engine.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST=global.ST;
var s=ST.rt.engine.newRun(9); if(s.entry) ST.svc.entry.accept(s);
var stats=[];
for(var m=0;m<240 && !s.over;m++){
  var before=s.pool?s.pool.length:0;
  var push=ST.svc.gen.pushable(s);
  var ctx={m:m,lv:s.lv,pool:before,push:push};
  var list=ST.svc.gen.instances(s);
  list.forEach(function(ev){ if(ST.svc.gen.slotsLeft(s)<=0) return; var rec=ST.svc.gen.markDone(s,ev.uid,0); if(rec) ST.svc.apply.delta(s,rec.d,{tier:rec.tier}); });
  ctx.after=s.pool?s.pool.length:0;
  stats.push(ctx);
  if(s.pendingOffer) ST.rt.engine.resolvePending(s,'best');
  ST.rt.engine.nextMonth(s);
}
console.log('月数',stats.length,'池大小 min/max',Math.min.apply(null,stats.map(x=>x.pool)),Math.max.apply(null,stats.map(x=>x.pool)));
console.log('pushable min',Math.min.apply(null,stats.map(x=>x.push)));
console.log('前6月：',JSON.stringify(stats.slice(0,6).map(x=>[x.m,x.pool,x.push,x.after])));
console.log('末6月：',JSON.stringify(stats.slice(-6).map(x=>[x.m,x.pool,x.push,x.after])));
console.log('存档大小', (JSON.stringify(s).length/1024).toFixed(1)+' KB');
