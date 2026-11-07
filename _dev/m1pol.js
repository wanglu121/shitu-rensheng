/* 政绩口径校验：f₂ 在各级是否落在 0.3~0.7 */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L2-services/perf','L2-services/promote',
 'L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L5-content/lines/index','L5-content/lines/gov','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var play = require('./_play.js')(ST);

function run(mode, N) {
  var byLv = {};
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(47000 + n * 283, {});
    var g = 0;
    while (!s.over && g++ < 900) {
      play(s, mode);
      var lv = s.lv;
      var f = ST.svc.promote.norms(s);
      (byLv[lv] = byLv[lv] || []).push(f.f2);
      ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    }
  }
  var out = [];
  Object.keys(byLv).sort(function (a, b) { return a - b; }).forEach(function (lv) {
    var a = byLv[lv].sort(function (x, y) { return x - y; });
    var med = a[Math.floor(a.length / 2)], p90 = a[Math.floor(a.length * 0.9)];
    out.push('lv' + lv + ' ' + ST.cfg.ranks.byLv(+lv).name.replace('级', '') +
      ' f₂中位' + med.toFixed(2) + '/p90 ' + p90.toFixed(2));
  });
  return out.join('  ');
}

console.log('good', run('good', 60));
console.log('lazy', run('lazy', 60));
