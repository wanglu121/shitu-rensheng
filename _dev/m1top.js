/* 顶层通道试验：竞争曲线尾部不继续下压 + 副省及以上加 S 门槛，看能不能分开「做事 / 不做事」 */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L2-services/perf','L2-services/promote',
 'L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L5-content/lines/index','L5-content/lines/gov','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var play = require('./_play.js')(ST);
var comp = ST.cfg.score.formula.competition;
var origTry = ST.svc.promote.tryPromote;

function install(curve, sGate) {
  comp.curve = curve;
  ST.svc.promote.tryPromote = function (s) {
    var info = origTry(s);
    if (sGate && s.lv >= sGate.fromLv && info && info.info && info.info.S < sGate.minS) {
      return { called: false, reason: 'S 未达 ' + sGate.minS, info: info.info };
    }
    return info;
  };
}

function run(N, mode, curve, sGate) {
  install(curve, sGate);
  var lv = {}, N2 = N;
  for (var n = 0; n < N2; n++) {
    var s = ST.rt.engine.newRun(77000 + n * 199, {});
    var g = 0;
    while (!s.over && g++ < 900) { play(s, mode); ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
    lv[s.lv] = (lv[s.lv] || 0) + 1;
  }
  var ks = Object.keys(lv).sort(function (a, b) { return a - b; });
  return ks.map(function (l) { return ST.cfg.ranks.byLv(+l).name + ':' + String(lv[l]).padStart(3); }).join(' ');
}

var FLAT = [0.75, 0.65, 0.55, 0.45, 0.35, 0.28, 0.35, 0.40, 0.40, 0.40, 0.40];
var GATE = { fromLv: 8, minS: 0.75 };

['good', 'mix', 'lazy'].forEach(function (m) {
  console.log(m.padEnd(6) + '| 原曲线        ', run(150, m, [0.75,0.65,0.55,0.45,0.35,0.28,0.22,0.16,0.12,0.09,0.06], null));
  console.log(m.padEnd(6) + '| 尾部平+S门槛   ', run(150, m, FLAT, GATE));
});
