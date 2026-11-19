'use strict';
/* 探针：委员会称谓 + 人大主任绑定 + 晋升/重用无闲职 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers;
var bad = 0, seen = {};
function flag(k,msg){ if(seen[msg])return; seen[msg]=1; bad++; console.log('  !! '+k+': '+msg); }
for (var seed=1; seed<=100; seed++) for (var lv=3; lv<=8; lv++) {
  var s = ST.model.create(seed,{}); s.lv=lv; s.postYears=3;
  PP.init(s, ST.svc.rng.at(s.seed,'t')); PP.refresh(s,false);
  ['promote','reuse'].forEach(function(type){
    var p = OF.makePending(s,type); if(!p) return;
    p.list.forEach(function(c){
      var sum = PP.candSummary(s,c), main = sum.main||'';
      if (/委员会(组委会成员、)?(副)?局长|发改委局长/.test(main)) flag('称谓','seed'+seed+' lv'+lv+' '+main);
      if (/民大常委会主任/.test(main) && !/书记/.test(main)) flag('人大主任单独出','seed'+seed+' lv'+lv+' '+main);
      if (/政策研究室|法制工作委员会|主席团办公室/.test(main)) flag('闲职进'+type,'seed'+seed+' lv'+lv+' '+main);
    });
  });
}
console.log(bad ? ('❌ '+bad+' 类问题') : '✅ 100 seeds × lv3-8 晋升/重用池：称谓/人大绑定/闲职三项全部干净');
process.exit(0);
