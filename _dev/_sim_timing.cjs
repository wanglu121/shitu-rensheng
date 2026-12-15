'use strict';
/* 计时：单局自动玩 120 月 / 456 月（38 年整局）各要多久 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

function runOne(months, seed) {
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  for (var i = 0; i < months; i++) {
    EV.autoPlay(s, 'good');
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    E.nextMonth(s);
    if (s.over) break;
  }
}
[120, 456].forEach(function (m) {
  var t0 = Date.now();
  for (var k = 0; k < 3; k++) runOne(m, 20261214 + k);
  var per = (Date.now() - t0) / 3;
  console.log(m + ' 月/局：平均 ' + per.toFixed(0) + 'ms，5000 局 ≈ ' + (per * 5000 / 3600000).toFixed(1) + ' 小时');
});
