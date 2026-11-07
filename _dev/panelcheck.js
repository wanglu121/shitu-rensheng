var path=require('path');
var FILES=['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L2-services/rng','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L1-model/state','L5-content/names','L5-content/lines/index','L5-content/lines/gov','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L3-runtime/engine'];
FILES.forEach(function(f){ require(path.join(__dirname,'..',f+'.js')); });
var ST=global.ST, play=require('./_play.js')(ST);
function run(mode,seed){
  var s=ST.rt.engine.newRun(seed);
  var p0=JSON.parse(JSON.stringify(s.panels));
  for(var i=0;i<600 && !s.over;i++){ play(s,mode); ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
  return {p0:p0,p1:s.panels,years:Math.round(ST.model.monthsInGame(s)/12),lv:s.lv};
}
['good','mix','lazy'].forEach(function(m){
  var r=run(m,42);
  console.log(m,'| 年数',r.years,'lv',r.lv);
  Object.keys(r.p0).forEach(function(k){
    var a=r.p0[k],b=r.p1[k];
    console.log('  ',k.padEnd(10), a.toFixed(1).padStart(10), '→', b.toFixed(1).padStart(10), '×'+(b/a).toFixed(2));
  });
});
