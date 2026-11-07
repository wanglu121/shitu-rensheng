/* 对比 A（统一 k）与 B（随职级递减）的终局分布 */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L2-services/perf','L2-services/promote',
 'L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L5-content/lines/index','L5-content/lines/gov','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var origProb = ST.svc.promote.prob;

function run(N, coefOf) {
  ST.svc.promote.prob = function (s) {
    var r = origProb(s);
    if (r) r.p = Math.min(0.95, r.p * coefOf(s.lv));
    return r;
  };
  var lv = {}, ages = [];
  for (var n = 0; n < N; n++) {
    var s = ST.rt.engine.newRun(7000 + n * 131, {});
    var g = 0;
    while (!s.over && g++ < 800) ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    lv[s.lv] = (lv[s.lv] || 0) + 1; ages.push(s.age);
  }
  ST.svc.promote.prob = origProb;
  return { lv: lv, age: ages.reduce(function (a, b) { return a + b; }, 0) / ages.length };
}

function show(tag, r) {
  var ks = Object.keys(r.lv).sort(function (a, b) { return a - b; });
  console.log(tag.padEnd(26), ks.map(function (l) {
    return 'lv' + l + ':' + String(r.lv[l]).padStart(3);
  }).join(' ') + '  | 均龄 ' + r.age.toFixed(1));
}

/* A：统一 0.30 */
show('A 统一 k=0.30', run(120, function () { return 0.30; }));

/* B：随职级递减（越往上越难） */
var B = [0.75, 0.65, 0.55, 0.45, 0.35, 0.28, 0.22, 0.16, 0.12, 0.09, 0.06];
show('B 递减', run(120, function (lv) { return B[Math.min(lv, B.length - 1)]; }));

/* B2：递减但整体再压 0.8 */
show('B2 递减 ×0.8', run(120, function (lv) { return B[Math.min(lv, B.length - 1)] * 0.8; }));

/* B3：递减但整体再放 1.2 */
show('B3 递减 ×1.2', run(120, function (lv) { return B[Math.min(lv, B.length - 1)] * 1.2; }));
