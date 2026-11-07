/* 顶层通道：竞争系数乘一个「个人竞争力」因子，看做事的人能不能上到省部/国家 */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L2-services/perf','L2-services/promote',
 'L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L5-content/lines/index','L5-content/lines/gov','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var play = require('./_play.js')(ST);
function run(N, mode, variant) {
  ST.svc.promote.competition = function (lv) {
    var c = origComp(lv);
    if (variant === 'S') {
      var S = 0.5;
      try { S = ST.svc.promote.S(arguments[1] || null).S; } catch (e) {}
    }
    return c;
  };
  if (variant === 'S') {
    /* 需要 state，改从 prob 内部取：这里用包装 prob 的方式 */
  }

  var lv = {};
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(55000 + n * 173, {});
    var g = 0;
    while (!s.over && g++ < 900) { play(s, mode); ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best'); }
    lv[s.lv] = (lv[s.lv] || 0) + 1;
  }
  var ks = Object.keys(lv).sort(function (a, b) { return a - b; });
  return ks.map(function (l) { return ST.cfg.ranks.byLv(+l).name + ':' + String(lv[l]).padStart(3); }).join(' ');
}

console.log('good 现状  ', run(150, 'good', null));
console.log('lazy 现状  ', run(150, 'lazy', null));
