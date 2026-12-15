'use strict';
/* 性能复核：接链后 120 月单局耗时（对比优化基线 2.2s） */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;
var times = [];
for (var r = 0; r < 5; r++) {
  var s = E.newRun(20261214 + r, {});
  ST.svc.entry.accept(s);
  var t0 = Date.now();
  for (var i = 0; i < 120; i++) {
    EV.autoPlay(s, 'good');
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    E.nextMonth(s);
    if (s.over) break;
  }
  times.push(Date.now() - t0);
}
console.log('120月单局(ms) x5: ' + times.join(', ') + '  均值=' + Math.round(times.reduce(function(a,b){return a+b;},0)/times.length));
