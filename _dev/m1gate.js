/* 顶层硬门槛试验：lv>=fromLv 时，S 不达 minS 直接没资格（竞争系数归零），达标的放开 */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L2-services/perf','L2-services/promote',
 'L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L5-content/lines/index','L5-content/lines/gov','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var play = require('./_play.js')(ST);
function run(N, mode) {
  var lv = {};
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(24000 + n * 149, {});
    var g = 0;
    while (!s.over && g++ < 900) { play(s, mode); ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
    lv[s.lv] = (lv[s.lv] || 0) + 1;
  }
  var ks = Object.keys(lv).sort(function (a, b) { return a - b; });
  return ks.map(function (l) { return ST.cfg.ranks.byLv(+l).name.replace('级', '') + ':' + String(lv[l]).padStart(3); }).join(' ');
}

var CURVE_TAIL_UP = [0.75,0.65,0.55,0.45,0.35,0.28,0.45,0.55,0.70,0.70,0.70];
var GATE = { fromLv: 7, minS: 0.75 };

install(null, null);
console.log('现状            good', run(150, 'good'));
console.log('                lazy', run(150, 'lazy'));

install(GATE, CURVE_TAIL_UP);
console.log('尾部抬高+S门槛   good', run(150, 'good'));
console.log('                lazy', run(150, 'lazy'));
