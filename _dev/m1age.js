/* 诊断：好玩家每一级是几岁到的？看「概率受限」还是「时间受限」 */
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
  var firstAge = {}, Ssum = {}, cnt = {};
  var minChain = [1,2,3,4,4,6,4,3,3,3,5];
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(31000 + n * 313, {});
    var seen = {};
    var g = 0;
    while (!s.over && g++ < 900) {
      play(s, mode);
      var before = s.lv;
      ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
      if (s.lv !== before) {
        var lv = s.lv;
        if (seen[lv] == null) { seen[lv] = 1; firstAge[lv] = (firstAge[lv] || 0) + s.age; cnt[lv] = (cnt[lv] || 0) + 1; }
      }
    }
  }
  var minAge = 22, out = [];
  for (var lv = 1; lv <= 11; lv++) {
    minAge += minChain[lv - 1];
    if (!cnt[lv]) { out.push('lv' + lv + ' 无'); continue; }
    out.push('lv' + lv + ' ' + ST.cfg.ranks.byLv(lv).name.replace('级','') +
      ' 实测' + (firstAge[lv] / cnt[lv]).toFixed(1) + '岁/最快' + minAge + '岁(' + cnt[lv] + '人)');
  }
  return out.join('  ');
}

console.log('good', run('good', 80));
console.log('lazy', run('lazy', 80));
