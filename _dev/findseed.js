'use strict';
var path=require('path'); var ROOT=path.resolve(__dirname,'..'); global.window=global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/template.js','L5-content/lines/index.js',
 'L5-content/lines/gov.js','L5-content/lines/gov-inner.js','L5-content/lines/dev.js','L5-content/lines/fin.js','L5-content/lines/pub.js','L5-content/lines/gov-more.js','L5-content/lines/dev-more.js','L5-content/lines/fin-more.js','L5-content/lines/pub-more.js',
 'L1-model/state.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/entry.js','L2-services/pool.js',
 'L2-services/instantiate.js','L2-services/project.js','L2-services/generate.js','L2-services/perf.js','L2-services/punish.js',
 'L2-services/salary.js','L2-services/promote.js','L2-services/panel.js','L2-services/apply.js','L2-services/offers.js','L3-runtime/engine.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST=global.ST, PP=ST.svc.postpath;
var out={dev:null,fin:null,pub:null,gov:null};
for(var seed=1;seed<600;seed++){
  var s=ST.rt.engine.newRun(seed,{});
  var L=s.post.line||'gov';
  if(!out[L]) out[L]={seed:seed, disp:PP.display(s), n:ST.svc.inst.pickable(s).length};
}
console.log(JSON.stringify(out,null,1));
