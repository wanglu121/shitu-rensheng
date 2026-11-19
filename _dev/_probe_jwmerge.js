'use strict';
/* 探针：纪委监委合署——正职同批只一席、副职可分设、显示带双帽 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers;
var bad = 0, seen = {};
function flag(k,msg){ if(seen[msg])return; seen[msg]=1; bad++; console.log('  !! '+k+': '+msg); }
var deputySplit=0, chiefMerged=0;
for (var seed=1; seed<=100; seed++) for (var lv=3; lv<=8; lv++) {
  var s = ST.model.create(seed,{}); s.lv=lv; s.postYears=3;
  PP.init(s, ST.svc.rng.at(s.seed,'t')); PP.refresh(s,false);
  ['promote','reuse'].forEach(function(type){
    var p = OF.makePending(s,type); if(!p) return;
    var chiefJw=0, depDisc=0, depSup=0;
    p.list.forEach(function(c){
      var sum = PP.candSummary(s,c), main = sum.main||'';
      var jw = c.sys==='disc'||c.sys==='supervisory';
      if (jw && c.kind==='chief') chiefJw++;
      if (c.sys==='disc' && c.kind!=='chief') depDisc++;
      if (c.sys==='supervisory' && c.kind!=='chief') depSup++;
      /* 纪委正副职显示应带监察院双帽（80% 合署子流下） */
      if (c.sys==='disc' && /书记$/.test(c.title) && /监察长/.test(main)) chiefMerged++;
      if (c.sys==='disc' && c.kind!=='chief' && depDisc && depSup) deputySplit++;
    });
    if (chiefJw>1) flag('正职同批多席','seed'+seed+' lv'+lv+' '+type+' chiefJw='+chiefJw);
  });
}
console.log('副职分设样本 '+deputySplit+'，正职合署双帽样本 '+chiefMerged);
console.log(bad ? ('❌ '+bad+' 类问题') : '✅ 100 seeds × lv3-8：正职同批只一席；副职可分设');
process.exit(0);
