'use strict';
/* 定位 34 万次/月的调用分布：按包装栈采样调用方 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var OFF = ST.svc.office;
var orig = OFF.describe;
var byCaller = {};
var stack = [];
['pool','supply','instantiate','generate','mattertype','project','leader','decision','apply'].forEach(function (m) {
  var mod = ST.svc[m]; if (!mod) return;
  Object.keys(mod).forEach(function (k) {
    if (typeof mod[k] !== 'function') return;
    var f = mod[k];
    mod[k] = function () {
      stack.push(m + '.' + k);
      try { return f.apply(this, arguments); }
      finally { stack.pop(); }
    };
  });
});
OFF.describe = function (s, c) {
  var key = stack[stack.length - 1] || '(direct)';
  byCaller[key] = (byCaller[key] || 0) + 1;
  return orig(s, c);
};
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;
var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
for (var i = 0; i < 20; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
}
var tot = 0; for (var k in byCaller) tot += byCaller[k];
console.log('20 月合计 describe 调用:', tot);
Object.keys(byCaller).map(function (k) { return [k, byCaller[k]]; })
  .sort(function (a, b) { return b[1] - a[1]; }).slice(0, 10)
  .forEach(function (e) { console.log(e[1].toString().padStart(9), e[0]); });
