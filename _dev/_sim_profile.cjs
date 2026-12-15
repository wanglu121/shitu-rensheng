'use strict';
/* 剖析：单局 60 月，分段计时——autoPlay 内部 vs nextMonth vs 渲染 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

var t = { auto: 0, next: 0, review: 0 };
var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
for (var i = 0; i < 60; i++) {
  var t0 = Date.now();
  EV.autoPlay(s, 'good');
  var t1 = Date.now();
  t.auto += t1 - t0;
  if (s.pendingReview) { var t2 = Date.now(); PUN.resolveReview(s, 'full'); t.review += Date.now() - t2; }
  var t3 = Date.now();
  E.nextMonth(s);
  t.next += Date.now() - t3;
}
console.log('60 月合计：autoPlay=' + t.auto + 'ms  nextMonth=' + t.next + 'ms  review=' + t.review + 'ms');
console.log('月均：autoPlay=' + (t.auto/60).toFixed(0) + 'ms  nextMonth=' + (t.next/60).toFixed(0) + 'ms');
