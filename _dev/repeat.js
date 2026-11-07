'use strict';
var path=require('path'); var ROOT=path.resolve(__dirname,'..'); global.window=global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/template.js','L5-content/lines/index.js',
 'L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L5-content/lines/dev.js','L5-content/lines/fin.js','L5-content/lines/pub.js','L5-content/lines/gov-more.js','L5-content/lines/dev-more.js','L5-content/lines/fin-more.js','L5-content/lines/pub-more.js',
 'L1-model/state.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/entry.js','L2-services/instantiate.js',
 'L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/perf.js','L2-services/promote.js',
 'L2-services/punish.js','L2-services/salary.js','L2-services/rest.js','L2-services/family.js','L2-services/offers.js',
 'L2-services/panel.js','L3-runtime/engine.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST=global.ST;
function run(seed){
  var s=ST.rt.engine.newRun(seed);
  if(s.entry) ST.svc.entry.accept(s);
  var plays={}, total=0, uniq=0;
  for(var m=0;m<420 && !s.over;m++){
    var list=ST.svc.gen.instances(s);
    list.forEach(function(ev){
      if(ST.svc.gen.slotsLeft(s)<=0) return;
      var rec=ST.svc.gen.markDone(s,ev.uid,0);
      if(!rec) return;
      ST.svc.apply.delta(s,rec.d,{tier:rec.tier});
      plays[ev.tplId]=(plays[ev.tplId]||0)+1; total++;
    });
    if(s.pendingOffer) ST.rt.engine.resolvePending(s,'best');
    ST.rt.engine.nextMonth(s);
  }
  var top=Object.keys(plays).map(function(k){return [k,plays[k]];}).sort(function(a,b){return b[1]-a[1];});
  uniq=top.length;
  return {total:total, uniq:uniq, top:top.slice(0,5), avg:(total/uniq).toFixed(1)};
}
var s0=ST.rt.engine.newRun(9); if(s0.entry) ST.svc.entry.accept(s0);
var all=ST.content.all();
var byLine={}; all.forEach(function(t){byLine[t.line+'/'+(t.scope||'external')]=(byLine[t.line+'/'+(t.scope||'external')]||0)+1;});
console.log('模板总数',all.length,JSON.stringify(byLine));
console.log('玩家线',s0.post.line,'角色位',ST.svc.inst.roleOf(s0));
console.log('开局可见',ST.svc.inst.pickable(s0).length);
var r=run(9);
console.log('总办理件数',r.total,'用到不同模板',r.uniq,'平均每张',r.avg,'次');
console.log('最常出现的5张：',JSON.stringify(r.top));
