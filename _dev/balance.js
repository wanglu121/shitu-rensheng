/* 平衡性验证：是否存在「一条路通吃」？
 * 若某单一策略在晋升上全面优于混合策略，说明取舍仍是假的。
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

var MODES = {
  great: function () { return 'great'; },
  pass: function () { return 'pass'; },
  /* 混合：遇到民生诉求较真（攒口碑），遇到上级交办圆融（攒人脉） */
  mixed: function (ev) {
    if (ev.source === 'people' || ev.source === 'key') return 'great';
    if (ev.source === 'bureau') return 'pass';
    return 'good';
  },
  /* 混合二：按当前短板补 —— 谁低补谁 */
  balance: function (ev, s) {
    if (s.attrs.sub < 45) return 'pass';
    if (s.attrs.rep < 60) return 'great';
    return 'good';
  }
};

function play(mode, seed, years) {
  var s = ST.rt.engine.newRun(seed, {});
  var startLv = s.lv;
  for (var i = 0; i < years * 12; i++) {
    if (s.over) break;
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    list.sort(function (a, b) { return (b.size || 1) - (a.size || 1); });
    var left = ST.svc.gen.slotsLeft(s);
    for (var j = 0; j < list.length && left > 0; j++) {
      var ev = list[j];
      var want = MODES[mode](ev, s);
      var pick = null;
      ev.opts.forEach(function (o) { if (o.tier === want) pick = o; });
      if (!pick) ev.opts.forEach(function (o) { if (o.tier === 'good') pick = o; });
      if (!pick) pick = ev.opts[0];
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(pick));
      if (!rec) continue;
      ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier, source: rec.source, style: rec.style });
      left--;
    }
    ST.rt.engine.nextMonth(s);
  }
  return { lv: s.lv, gain: s.lv - startLv, rep: s.attrs.rep, sub: s.attrs.sub, net: s.attrs.net };
}

var seeds = [11, 22, 33, 44, 55, 66, 77, 88];
var head = '策略'.padEnd(8) + '平均职级  晋升级数   口碑   僚属   人脉';
console.log(head);
Object.keys(MODES).forEach(function (m) {
  var rows = seeds.map(function (sd) { return play(m, sd, 30); });
  var av = function (f) { return (rows.reduce(function (a, r) { return a + r[f]; }, 0) / rows.length).toFixed(1); };
  console.log(m.padEnd(8), String(av('lv')).padEnd(9), String(av('gain')).padEnd(10),
    String(av('rep')).padEnd(6), String(av('sub')).padEnd(6), av('net'));
});
