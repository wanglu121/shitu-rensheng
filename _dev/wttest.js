'use strict';
var path=require('path'); var ROOT=path.resolve(__dirname,'..'); global.window=global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/template.js','L5-content/lines/index.js',
 'L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L1-model/state.js',
 'L2-services/worldtree.js','L2-services/postpath.js','L2-services/offers.js','L2-services/entry.js',
 'L2-services/pool.js','L2-services/instantiate.js','L2-services/project.js','L2-services/generate.js',
 'L2-services/perf.js','L2-services/punish.js','L2-services/salary.js','L2-services/promote.js',
 'L2-services/panel.js','L2-services/apply.js','L3-runtime/engine.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST=global.ST, PP=ST.svc.postpath, E=ST.rt.engine;
function run(seed, months){
  var s=E.newRun(seed,{}); ST.svc.entry.accept(s);
  var seen=[];
  for(var i=0;i<months && !s.over;i++){
    var o=s.post.band+'|'+s.post.prov+'|'+s.post.title;
    if(seen[seen.length-1]!==o) seen.push(o);
    ST.svc.gen.monthly(s);
    ST.svc.gen.instances(s).slice(0,3).forEach(function(ev){
      var r=ST.svc.gen.markDone(s,ev.uid,0); if(r) ST.svc.apply.delta(s,r.d,{tier:r.tier});
    });
    E.nextMonth(s);
    if(s.pendingOffer) E.resolvePending(s,'best');
  }
  return {s:s, seen:seen};
}
var a=run(12345,240), b=run(12345,240);
function snap(x){ var o=JSON.parse(JSON.stringify(x)); delete o.createdAt; delete o.savedAt; return JSON.stringify(o); }
var ja=snap(a.s), jb=snap(b.s);
console.log('同种子可复现:', ja===jb ? 'OK' : 'NO');
if(ja!==jb){
  var ka=JSON.parse(ja), kb=JSON.parse(jb);
  Object.keys(ka).forEach(function(k){
    if(JSON.stringify(ka[k])!==JSON.stringify(kb[k])) console.log('  diff:',k,'|A=',JSON.stringify(ka[k]).slice(0,160),'|B=',JSON.stringify(kb[k]).slice(0,160));
  });
}
console.log('存档大小:', (JSON.stringify(a.s).length/1024).toFixed(1)+' KB');
console.log('岗位变迁:'); a.seen.forEach(function(x){console.log('   ',x);});
console.log('终局', PP.display(a.s));
