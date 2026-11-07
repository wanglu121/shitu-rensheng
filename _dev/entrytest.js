'use strict';
var path=require('path'); var ROOT=path.resolve(__dirname,'..'); global.window=global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/postpath.js','L2-services/entry.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST=global.ST, PP=ST.svc.postpath, EN=ST.svc.entry;
var band={}, tier={}, bad=0, samples=[];
for (var i=0;i<400;i++){
  var s=ST.model.create(1000+i,{});
  PP.init(s, ST.svc.rng.at(s.seed,'w'));
  EN.roll(s, ST.svc.rng.at(s.seed,'e'));
  band[s.entry.band]=(band[s.entry.band]||0)+1;
  tier[s.entry.tier]=(tier[s.entry.tier]||0)+1;
  if (!s.post.title) bad++;
  if (i<8) samples.push(PP.display(s));
}
console.log('层级分布', band);
console.log('上手度档', tier);
console.log('样例'); samples.forEach(function(x){console.log('  ',x);});
/* 重摇：5 次后锁定 */
var s2=ST.model.create(9,{}); PP.init(s2, ST.svc.rng.at(s2.seed,'w')); EN.roll(s2, ST.svc.rng.at(s2.seed,'e'));
var n=0; for (var k=0;k<9;k++){ var r=EN.reroll(s2, ST.svc.rng.stream(s2,'entry')); if(r.ok) n++; else { console.log('第 '+(k+1)+' 次重摇被拒：'+r.reason); break; } }
console.log('可重摇次数', n, '| locked', s2.entry.locked, '| left', EN.left(s2));
if (n!==5) bad++;
console.log(bad?('❌ '+bad):'✅ 入职分配符合 2.2');
process.exit(bad?1:0);
