var path=require('path');
var FILES=['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L2-services/rng','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L1-model/state','L5-content/names','L5-content/lines/index','L5-content/lines/gov','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L3-runtime/engine'];
FILES.forEach(function(f){ require(path.join(__dirname,'..',f+'.js')); });
var ST=global.ST, play=require('./_play.js')(ST);
var s=ST.rt.engine.newRun(3);
for(var i=0;i<36;i++){ play(s,'mix'); ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
var info=ST.svc.promote.prob(s);
console.log('lv',s.lv,'lvYears',s.lvYears,'age',s.age,'perf',s.perf,'S',ST.svc.promote.S(s).S.toFixed(3));
console.log('prob',JSON.stringify(info));
for(var k=0;k<3;k++){
  var r=ST.svc.promote.tryPromote(s);
  console.log('try',JSON.stringify(r));
  ST.rt.engine.yearEnd(s);
  console.log(' after yearEnd lv',s.lv,'lvYears',s.lvYears);
}
