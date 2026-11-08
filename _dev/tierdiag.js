/* 诊断：选项数值是否真的分叉？
 * 核心问题：同 tier 的不同选项，d 向量是否完全相同（＝文本只是装饰，数值只由档位决定）。
 * 若成立，则「选哪个选项」等于「选哪一档」，而档位是单调优劣的 → 没有取舍。
 */
var path = require('path');
var fs = require('fs');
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
  if (/\.js$/.test(f) && f !== 'index.js') {
    try { require(path.join('..', 'L5-content', 'lines', f)); } catch (e) { }
  }
});

var ST = global.ST;
var all = ST.content.templates || ST.svc.template.all();

console.log('模板总数', all.length);

/* ---- 1. 选项数与 tier 组合 ---- */
var optCnt = {}, tierSet = {}, combos = {};
all.forEach(function (t) {
  var n = (t.opts || []).length;
  optCnt[n] = (optCnt[n] || 0) + 1;
  var ts = (t.opts || []).map(function (o) { return o.tier; }).join(',');
  combos[ts] = (combos[ts] || 0) + 1;
  (t.opts || []).forEach(function (o) { tierSet[o.tier] = (tierSet[o.tier] || 0) + 1; });
});
console.log('\n每个模板的选项数分布：', JSON.stringify(optCnt));
console.log('档位出现次数：', JSON.stringify(tierSet));
console.log('\n前 8 种档位组合：');
Object.keys(combos).sort(function (a, b) { return combos[b] - combos[a]; }).slice(0, 8)
  .forEach(function (k) { console.log('  ', k, '×', combos[k]); });

/* ---- 2. 同 tier 内 d 向量是否一致 ---- */
var sig = {};
all.forEach(function (t) {
  (t.opts || []).forEach(function (o) {
    var d = o.d || {};
    var s = ['rep', 'sub', 'net', 'pol', 'health', 'risk'].map(function (k) {
      return (typeof d[k] === 'number' ? d[k] : 0).toFixed(2);
    }).join('|');
    sig[o.tier] = sig[o.tier] || {};
    sig[o.tier][s] = (sig[o.tier][s] || 0) + 1;
  });
});
console.log('\n同档位内的 d 向量种类数（1＝完全由档位决定，与文本无关）：');
Object.keys(sig).forEach(function (k) {
  var kinds = Object.keys(sig[k]);
  console.log('  ', k, '→', kinds.length, '种');
  kinds.sort(function (a, b) { return sig[k][b] - sig[k][a]; }).slice(0, 3)
    .forEach(function (x) { console.log('      ', x, '×', sig[k][x]); });
});

/* ---- 3. great 档是否有任何负项 ---- */
var negGreat = 0, totGreat = 0;
all.forEach(function (t) {
  (t.opts || []).forEach(function (o) {
    if (o.tier !== 'great') return;
    totGreat++;
    var d = o.d || {};
    if (['rep', 'sub', 'net', 'pol'].some(function (k) { return typeof d[k] === 'number' && d[k] < 0; })) negGreat++;
  });
});
console.log('\ngreat 档中「至少一项为负」的比例：', negGreat + ' / ' + totGreat,
  '＝', (negGreat / Math.max(1, totGreat) * 100).toFixed(1) + '%');

/* ---- 4. 模拟：总选 great 与总选 pass，10 年属性走势 ---- */
function run(mode, years) {
  var s = ST.rt.engine.newRun(4242, {});
  for (var y = 0; y < years; y++) {
    for (var m = 0; m < 12; m++) {
      var list = ST.svc.gen.instances(s);
      var left = ST.svc.gen.slotsLeft(s);
      for (var i = 0; i < list.length && left > 0; i++) {
        var ev = list[i];
        if (ev.done || ev.incident) continue;
        var pick = null;
        ev.opts.forEach(function (o) { if (o.tier === mode) pick = o; });
        if (!pick) pick = ev.opts[ev.opts.length - 1];
        var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(pick));
        if (!rec) continue;
        ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
        left--;
      }
      if (ST.rt.engine.nextMonth) ST.rt.engine.nextMonth(s);
      else if (s.date) { s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; } }
    }
  }
  return s;
}
[['great', '总选优秀'], ['good', '总选良好'], ['pass', '总选合格'], ['poor', '总选差']].forEach(function (p) {
  var s = run(p[0], 10);
  console.log('\n' + p[1] + ' 10 年后：口碑', Math.round(s.attrs.rep), '僚属', Math.round(s.attrs.sub),
    '人脉', Math.round(s.attrs.net), '健康', Math.round(s.attrs.health),
    '审查风险', Math.round(s.reviewRisk || 0));
});
