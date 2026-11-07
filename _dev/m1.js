/* M1 跑批：绩效 + 晋升判定分布 */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L2-services/perf','L2-services/promote',
 'L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L5-content/lines/index','L5-content/lines/gov','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;

var N = parseInt(process.argv[2] || '200', 10);
var lvCnt = {}, ageAt = [], perfCnt = {}, sS = {};

for (var n = 0; n < N; n++) {
  var s = ST.rt.engine.newRun(1000 + n * 37, {});
  var guard = 0;
  while (!s.over && guard++ < 800) {
    ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    if (!s.over) ST.view; // noop
  }
  lvCnt[s.lv] = (lvCnt[s.lv] || 0) + 1;
  ageAt.push(s.age);
  perfCnt[s.perf.band] = (perfCnt[s.perf.band] || 0) + 1;
  var sc = ST.svc.promote.S(s);
  sS[s.lv] = (sS[s.lv] || 0) + sc.S;
}

console.log('局数', N);
console.log('\n终局职级分布：');
Object.keys(lvCnt).sort(function (a, b) { return a - b; }).forEach(function (lv) {
  var cnt = lvCnt[lv];
  console.log('  lv' + lv + ' ' + (ST.cfg.ranks.byLv(+lv) ? ST.cfg.ranks.byLv(+lv).name : '?').padEnd(6) +
    ' ' + String(cnt).padStart(4) + ' 局 ' + (cnt / N * 100).toFixed(1) + '%');
});
console.log('\n末态绩效档：', JSON.stringify(perfCnt));
var avg = ageAt.reduce(function (a, b) { return a + b; }, 0) / ageAt.length;
console.log('终局平均年龄：' + avg.toFixed(1));
