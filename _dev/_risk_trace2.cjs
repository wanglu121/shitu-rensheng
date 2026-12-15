'use strict';
/* 探针2：较真风格下 net 与风险基线的联动——验证「人脉推高基线」 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;
var RK = ST.cfg.effect.risk;

function rBase(net) { return RK.netBase + Math.max(0, net - RK.netFrom) * RK.netDrag; }

var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
for (var i = 0; i < 24; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
  if (i % 6 === 5) console.log('m' + (i + 1), 'risk=' + s.attrs.risk, 'net=' + s.attrs.net, '基线=' + rBase(s.attrs.net).toFixed(1));
}
console.log('待审结事实数:', PUN.pendingEvidence(s).length, '风险托底=' + PUN.riskFloor(s));
