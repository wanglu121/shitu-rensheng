'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/entry.js','L2-services/postpath.js','L2-services/offers.js','L2-services/appoint.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST=global.ST,OF=ST.svc.offers;
function mkState(seed){var s=ST.model.create(2030,{});s.seed=seed;s.name='测试';s.lv=3;s.post={band:'county',prov:'北原省',city:'潮阳市',county:'阳平县',deptName:'县自然资源局',title:'局长',kind:'chief',lv:3,sys:'gov',org:{band:'county',top:'县自然资源局',mid:'',sec:'',sub:''},depth:1,core:0.7,circle:0.5};s.postYears=2;return s;}
var sysHist={}, byType={};
for(var b=0;b<60;b++){
  var type=['promote','reuse','rotate'][b%3];
  var s=mkState(20251122+b);
  (OF.build(s,type)||[]).forEach(function(c){
    var sy=c.sys||'(none)';
    sysHist[sy]=(sysHist[sy]||0)+1;
    byType[type]=byType[type]||{};
    byType[type][sy]=(byType[type][sy]||0)+1;
  });
}
console.log('=== 候选 sys 原始分布（60 批混合）===');
Object.keys(sysHist).sort(function(a,b){return sysHist[b]-sysHist[a];}).forEach(function(k){console.log('  '+k.padEnd(16)+sysHist[k]);});
Object.keys(byType).forEach(function(t){
  console.log('--- '+t+' ---');
  Object.keys(byType[t]).sort(function(a,b){return byType[t][b]-byType[t][a];}).forEach(function(k){console.log('    '+k.padEnd(16)+byType[t][k]);});
});
