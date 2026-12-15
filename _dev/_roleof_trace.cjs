'use strict';
/* roleOf 剩余调用方分布 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish;

var inst = ST.svc.office;
var orig = inst.describe;
var byCaller = {};
function callerName() {
  var old = Error.prepareStackTrace;
  Error.prepareStackTrace = function (e, fr) { return fr; };
  var fr = new Error().stack;
  Error.prepareStackTrace = old;
  var path = [];
  for (var i = 2; i < fr.length && i < 8; i++) {
    var fn = fr[i].getFunctionName();
    var file = (fr[i].getFileName() || '?').split('/').slice(-1)[0];
    if (fn && fn !== 'describe') { path.push(fn + '@' + file); if (path.length >= 3) break; }
  }
  return path.join(' <- ') || '(direct)';
}
inst.describe = function (s, c) {
  var k = callerName();
  byCaller[k] = (byCaller[k] || 0) + 1;
  return orig(s, c);
};

var s = E.newRun(20261214, {});
ST.svc.entry.accept(s);
for (var i = 0; i < 20; i++) {
  EV.autoPlay(s, 'good');
  if (s.pendingReview) PUN.resolveReview(s, 'full');
  E.nextMonth(s);
}
var keys = Object.keys(byCaller).sort(function (a, b) { return byCaller[b] - byCaller[a]; });
var total = keys.reduce(function (a, k) { return a + byCaller[k]; }, 0);
console.log('20 月 describe 总数 ' + total);
keys.slice(0, 14).forEach(function (k) {
  console.log((byCaller[k] / total * 100).toFixed(1).padStart(5) + '%  ' + byCaller[k].toLocaleString().padStart(8) + '  ' + k);
});
