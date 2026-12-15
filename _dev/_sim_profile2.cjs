'use strict';
/* 剖析第二轮：优化 describe 传参后的 CPU 采样热点（60 月） */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

// describe 调用计数
var office = ST.svc.office, descCalls = 0;
var origDesc = office.describe;
office.describe = function (s, c) { descCalls++; return origDesc(s, c); };

var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
var t0 = Date.now();
for (var i = 0; i < 60; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
}
var total = Date.now() - t0;
console.log('60 月总耗时=' + total + 'ms  describe 调用=' + descCalls + '（月均 ' + Math.round(descCalls/60) + '）');
