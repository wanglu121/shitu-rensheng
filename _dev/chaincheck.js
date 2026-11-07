var path=require('path');
var FILES=['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L2-services/rng','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L1-model/state','L5-content/names','L5-content/lines/index','L5-content/lines/gov','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L3-runtime/engine'];
FILES.forEach(function(f){ require(path.join(__dirname,'..',f+'.js')); });
var ST=global.ST, play=require('./_play.js')(ST);
var s=ST.rt.engine.newRun(42);
var chainSeen=0, months=0;
for(var i=0;i<300 && !s.over;i++){
  play(s,'good');
  var items=(s.monthEvents&&s.monthEvents.items)||[];
  var hasChain=items.some(function(it){return it.chain;});
  if(hasChain) chainSeen++;
  ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); months++;
}
console.log('月数',months,'出现链节点的月数',chainSeen);
console.log('项目统计', JSON.stringify(ST.svc.project.stats(s)));
console.log('政绩', ST.model.polTotal(s).toFixed(1), 'lv', s.lv, '终局', s.over&&s.over.ending);
(s.projects||[]).forEach(function(p){
  console.log(' 项目',p.name,'size',p.size,'阶段',p.stageIdx+'/'+p.n,'done',p.done,'k',p.k,'starterBonus',p.starterBonus||'-');
});
