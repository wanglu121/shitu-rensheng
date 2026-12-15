'use strict';
/* describe 调用计数与缓存命中统计 */
var path = require('path');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
// 包一层计数
var OFF = ST.svc.office;
var calls = 0, hits = 0;
var orig = OFF.describe;
OFF.describe = function (s, candidate) {
  calls++;
  return orig(s, candidate);
};
// 再包 identities 命中：直接看 stamp 计算次数——用 orig 内部不可见，改测耗时分布
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;
var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
for (var i = 0; i < 60; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
}
console.log('describe 调用次数:', calls, '≈ 每月', (calls/60).toFixed(0), '次');
// s.post 是否稳定
console.log('s.post 引用稳定:', s.post === s.post);
