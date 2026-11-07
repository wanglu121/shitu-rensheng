/* 试调：给晋升概率乘一个全局竞争系数，看终局分布怎么变 */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L2-services/perf','L2-services/promote',
 'L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L5-content/lines/index','L5-content/lines/gov','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var origProb = ST.svc.promote.prob;

function run(N, k) {
  ST.svc.promote.prob = function (s) {
    var r = origProb(s);
    if (r) r.p = Math.min(0.95, r.p * k);
    return r;
  };
  var lv = {};
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(500 + n * 91, {});
    var g = 0;
    while (!s.over && g++ < 800) ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    lv[s.lv] = (lv[s.lv] || 0) + 1;
  }
  ST.svc.promote.prob = origProb;
  return lv;
}

[1.0, 0.5, 0.3, 0.2, 0.12].forEach(function (k) {
  var lv = run(120, k);
  var parts = Object.keys(lv).sort(function (a, b) { return a - b; })
    .map(function (l) { return 'lv' + l + ':' + lv[l]; }).join(' ');
  var top = Math.max.apply(null, Object.keys(lv).map(Number));
  console.log('k=' + String(k).padEnd(5), '最高 lv' + top, '|', parts);
});
