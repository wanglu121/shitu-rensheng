'use strict';
/* 探针5：autoPlay 120 月后的任免提议堆积情况 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;
var OF = ST.svc.offers;

var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
for (var i = 0; i < 120; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
  if (s.over) break;
}
console.log('lv=' + s.lv + ' title=' + (s.post && s.post.title));
console.log('offers 字段：', s.offers ? (Array.isArray(s.offers) ? '数组 len=' + s.offers.length : Object.keys(s.offers).join(',')) : '无');
if (s.offers && s.offers.list) {
  s.offers.list.slice(0, 8).forEach(function (o) {
    console.log('  提议：' + (o.c && o.c.title || o.title || '?') + ' type=' + o.type + ' lv=' + (o.c && o.c.lv));
  });
}
console.log('offers 服务键：', Object.keys(OF || {}).slice(0, 30).join(','));
