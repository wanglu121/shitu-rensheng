/* 「正常做事」的玩家能走到哪：每月办满 3 件，每件选最高档选项。
 * 三档策略：good（总选最优）/ mix（随机）/ lazy（总选最差） */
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
  var lv = {}, pol = [], ages = 0;
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(91000 + n * 233, {});
    var g = 0;
    while (!s.over && g++ < 900) { play(s, mode); ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
    lv[s.lv] = (lv[s.lv] || 0) + 1;
    pol.push(ST.model.polTotal(s) || 0);
    ages += s.age;
  }
  pol.sort(function (a, b) { return a - b; });
  return { lv: lv, pol: pol, age: ages / N };
}

function show(tag, r) {
  var ks = Object.keys(r.lv).sort(function (a, b) { return a - b; });
  var line = ks.map(function (l) {
    return ST.cfg.ranks.byLv(+l).name + ':' + String(r.lv[l]).padStart(3);
  }).join(' ');
  console.log(tag.padEnd(12), line);
  console.log(''.padEnd(12), '政绩中位 ' + r.pol[Math.floor(r.pol.length / 2)] + ' | 均龄 ' + r.age.toFixed(1));
}

var N = parseInt(process.argv[2] || '200', 10);
['good', 'mix', 'lazy'].forEach(function (m) { show(m, run(N, m)); });
