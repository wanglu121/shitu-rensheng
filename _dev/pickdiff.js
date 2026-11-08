/* 验证「6 选 3」是否真有区别：
 *   A 专挑要事（size 大）  B 专挑杂事（size 小）
 *   C 优先上级交办          D 优先民生诉求
 * 看绩效分、属性、晋升次数的差异。
 */
var path = require('path'), fs = require('fs');
['L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle', 'L0-config/score',
  'L0-config/scale', 'L0-config/slot', 'L0-config/matrix', 'L0-config/chain', 'L0-config/move',
  'L0-config/powers', 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ',
  'L0-config/ending', 'L1-model/state', 'L2-services/rng', 'L5-content/names', 'L2-services/template',
  'L2-services/instantiate', 'L2-services/pool', 'L2-services/generate', 'L2-services/project',
  'L2-services/apply', 'L2-services/panel', 'L2-services/perf', 'L2-services/promote',
  'L2-services/punish', 'L2-services/salary', 'L5-content/matters', 'L5-content/orgs',
  'L5-content/lines/index', 'L3-runtime/engine'].forEach(function (f) {
    require(path.join(__dirname, '..', f + '.js'));
  });
fs.readdirSync(path.join(__dirname, '..', 'L5-content', 'lines')).forEach(function (f) {
  if (/\.js$/.test(f) && f !== 'index.js') { try { require(path.join('..', 'L5-content', 'lines', f)); } catch (e) { } }
});
var ST = global.ST;

console.log('配置自检：', ST.cfg._check.settle().join(' / ') || 'OK');

function play(strategy, years, seed) {
  var s = ST.rt.engine.newRun(seed || 777, {});
  var promoteN = 0, lastLv = s.lv, perfSum = 0, perfN = 0;
  var sizes = [];
  for (var y = 0; y < years * 12; y++) {
    if (s.over) break;
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    /* 按策略排序，取前 3 */
    list.sort(function (a, b) {
      if (strategy === 'big') return (b.size || 1) - (a.size || 1);
      if (strategy === 'small') return (a.size || 1) - (b.size || 1);
      if (strategy === 'bureau') return (b.source === 'bureau' ? 1 : 0) - (a.source === 'bureau' ? 1 : 0);
      if (strategy === 'people') return (b.source === 'people' ? 1 : 0) - (a.source === 'people' ? 1 : 0);
      return 0;
    });
    var left = ST.svc.gen.slotsLeft(s);
    for (var i = 0; i < list.length && left > 0; i++) {
      var ev = list[i];
      sizes.push(ev.size || 1);
      var pick = null;
      ev.opts.forEach(function (o) { if (o.tier === 'good') pick = o; });
      if (!pick) pick = ev.opts[0];
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(pick));
      if (!rec) continue;
      ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
      left--;
    }
    var ys = (s.date.m === 12) ? ST.svc.perf.yearScore(s) : null;
    if (ys) { perfSum += ys.score; perfN++; }
    var r = ST.rt.engine.nextMonth(s);
    if (r.yearEnd && typeof r.yearEnd.score === 'number') { perfSum += r.yearEnd.score; perfN++; }
    if (s.lv !== lastLv) { promoteN += s.lv - lastLv; lastLv = s.lv; }
  }
  var avgSize = sizes.length ? (sizes.reduce(function (a, b) { return a + b; }, 0) / sizes.length) : 0;
  return {
    lv: s.lv, prom: promoteN,
    perf: perfN ? perfSum / perfN : 0,
    avgSize: avgSize,
    rep: Math.round(s.attrs.rep), sub: Math.round(s.attrs.sub), net: Math.round(s.attrs.net),
    health: Math.round(s.attrs.health), over: s.over ? s.over.reason : '-'
  };
}

['big', 'small', 'bureau', 'people'].forEach(function (k) {
  var name = { big: '专挑要事', small: '专挑杂事', bureau: '优先上级交办', people: '优先民生诉求' }[k];
  var rows = [111, 222, 333, 444, 555].map(function (seed) { return play(k, 15, seed); });
  var avg = function (f) { return (rows.reduce(function (a, r) { return a + r[f]; }, 0) / rows.length).toFixed(2); };
  console.log(name.padEnd(8), '绩效', avg('perf'), '｜平均分量', avg('avgSize'),
    '｜职级', avg('lv'), '｜口碑', avg('rep'), '｜僚属', avg('sub'), '｜人脉', avg('net'));
});
