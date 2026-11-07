var path=require('path');
var FILES=['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L2-services/rng','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L1-model/state','L5-content/names','L5-content/lines/index','L5-content/lines/gov','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L3-runtime/engine'];
FILES.forEach(function(f){ require(path.join(__dirname,'..',f+'.js')); });
var ST=global.ST, play=require('./_play.js')(ST);

function run(mode,seed){
  var s=ST.rt.engine.newRun(seed);
  var plays={}, scores=[];
  for(var i=0;i<600 && !s.over;i++){
    play(s,mode);
    (s.monthEvents.done||[]).forEach(function(d){ plays[d.tplId]=(plays[d.tplId]||0)+1; });
    var ms=ST.svc.promote.moveScore(s);
    scores.push(ms.score);
    ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
  }
  return {plays:plays,scores:scores,lv:s.lv};
}
['good','avg','mix','lazy'].forEach(function(m){
  var agg={plays:{},scores:[],lv:[]};
  for(var seed=1;seed<=20;seed++){
    var r=run(m,seed);
    Object.keys(r.plays).forEach(function(k){agg.plays[k]=(agg.plays[k]||0)+r.plays[k];});
    agg.scores=agg.scores.concat(r.scores); agg.lv.push(r.lv);
  }
  var vals=agg.scores.slice().sort(function(a,b){return a-b;});
  var q=function(p){return vals.length?vals[Math.floor(vals.length*p)].toFixed(3):'-';};
  var counts=Object.keys(agg.plays).map(function(k){return agg.plays[k];}).sort(function(a,b){return a-b;});
  console.log(m,'| 综合分 q10',q(0.1),'q50',q(0.5),'q90',q(0.9),
    '| 每模板被玩 中位',counts[Math.floor(counts.length/2)],'最多',counts[counts.length-1],'模板数',counts.length,
    '| 终局lv中位', agg.lv.sort(function(a,b){return a-b;})[10]);
});
