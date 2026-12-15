'use strict';
/* 探针2：立项入口卡为什么进不了月度清单——从池与抽取两端追踪 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish, GEN = ST.svc.gen, P = ST.svc.pool, S = ST.svc.supply;
var PJ = ST.svc.project;

var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);

var all = ST.content.all();
var entryTpls = all.filter(function (t) { return P.isEntryTpl(t); });
console.log('全库入口模板数：' + entryTpls.length + '  玩家条线=' + ST.svc.inst.lineOf(s) + '  lv=' + s.lv);

for (var i = 0; i < 24; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
  if (s.over) break;
  if (i % 6 === 5) {
    var poolEntry = (s.pool || []).filter(function (it) { return entryTpls.some(function (t) { return t.id === it.tplId; }); });
    var pickable = ST.svc.inst.pickable(s, entryTpls);
    var opp = PJ.opportunity(s);
    console.log('m' + (i + 1) + '：池内入口实例=' + poolEntry.length +
      ' 可推入口模板=' + pickable.length + '/' + entryTpls.length +
      ' opportunity=' + JSON.stringify(opp).slice(0, 140));
    if (i === 5) pickable.forEach(function (t) { console.log('   可推：' + t.id); });
  }
}
