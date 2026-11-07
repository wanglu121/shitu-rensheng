/* k0 扫描：竞争系数只压 base，停留修正不受它缩放（实现口径见 promote.js） */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L2-services/perf','L2-services/promote',
 'L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L5-content/lines/index','L5-content/lines/gov','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var comp = ST.cfg.score.formula.competition;

[0.8, 0.6, 0.5, 0.4, 0.3].forEach(function (k0) {
  comp.k0 = k0;
  var lv = {}, ages = 0, N = 150;
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(31000 + n * 167, {});
    var g = 0;
    while (!s.over && g++ < 900) ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    lv[s.lv] = (lv[s.lv] || 0) + 1; ages += s.age;
  }
  var ks = Object.keys(lv).sort(function (a, b) { return a - b; });
  console.log('k0=' + k0.toFixed(2), ks.map(function (l) {
    return ST.cfg.ranks.byLv(+l).name + ':' + String(lv[l]).padStart(3);
  }).join(' '), '| 均龄 ' + (ages / N).toFixed(1));
});
