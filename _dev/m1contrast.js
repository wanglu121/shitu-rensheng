/* 扫描 contrast（个人竞争力区分度）：能不能让「做事的人上省部、不做事的人停处级」 */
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
  var lv = {};
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(61000 + n * 257, {});
    var g = 0;
    while (!s.over && g++ < 900) { play(s, mode); ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
    lv[s.lv] = (lv[s.lv] || 0) + 1;
  }
  var ks = Object.keys(lv).sort(function (a, b) { return a - b; });
  return ks.map(function (l) { return ST.cfg.ranks.byLv(+l).name.replace('级', '') + ':' + String(lv[l]).padStart(3); }).join(' ');
}

[[1, 0.33], [2, 0.33], [2, 0.42], [3, 0.5]].forEach(function (v) {
  cp.contrast = v[0]; cp.k0 = v[1];
  console.log('contrast=' + v[0] + ' k0=' + v[1]);
  console.log('   good', run('good', 150));
  console.log('   lazy', run('lazy', 150));
});
