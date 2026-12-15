'use strict';
/* 120 月整局计时（模拟一批量的单局口径） */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;
var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
var t0 = Date.now();
for (var i = 0; i < 120; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
  if (s.over) break;
}
console.log('120 月（或提前结束 ' + i + ' 月）：' + (Date.now() - t0) + 'ms  over=' + !!s.over);
