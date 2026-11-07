var path=require('path');
var FILES=['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L2-services/rng','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L1-model/state','L5-content/names','L5-content/lines/index','L5-content/lines/gov','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L3-runtime/engine'];
FILES.forEach(function(f){ require(path.join(__dirname,'..',f+'.js')); });
var ST=global.ST, play=require('./_play.js')(ST);
var s=ST.rt.engine.newRun(5);
for(var y=0;y<8;y++){
  for(var m=0;m<12;m++){ play(s,'avg'); var r=ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
  var info=ST.svc.promote.prob(s);
  console.log('年',s.date.y,'lv',s.lv,'lvYears',s.lvYears,'perf',s.perf.score,s.perf.band,
    'p',info&&info.p,'frozen',ST.svc.punish.frozen(s),'risk',s.reviewRisk,
    'punish',(s.punish||[]).map(function(p){return p.key+':'+p.endY;}).join(','));
}
