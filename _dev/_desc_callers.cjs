'use strict';
/* describe 剩余调用方分布（优化后复核） */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

var office = ST.svc.office, inst = ST.svc.inst;
var descCalls = 0, authCalls = 0;
var origDesc = office.describe, origAuth = inst.authorized;
office.describe = function (s, c) { descCalls++; return origDesc(s, c); };
inst.authorized = function (s, t, ch, pid) { authCalls++; return origAuth(s, t, ch, pid); };

var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
for (var i = 0; i < 20; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
}
console.log('20 月：describe=' + descCalls + '（月均 ' + Math.round(descCalls/20) + '）  authorized=' + authCalls + '（月均 ' + Math.round(authCalls/20) + '）');
