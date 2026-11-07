'use strict';
/* 重复率三指标跑批：
 * ① 同月 6 件里同模板出现次数（理想 0，MAX_PER_TPL=2 时会偶有 1）
 * ② 连续 3 个月内同一模板出现次数（目标 ≤1）
 * ③ 每模板被办次数的中位数（目标 ≤3）
 * 对 G.TARGET = 29 / 40 / 60 三档各跑一遍，供观感对比。 */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/posts',
 'L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc',
 'L0-config/econ','L0-config/ending','L2-services/rng','L5-content/names','L5-content/orgs',
 'L5-content/matters','L2-services/template','L5-content/lines/index','L5-content/lines/gov',
 'L5-content/lines/gov-inner','L5-content/lines/dev','L5-content/lines/fin','L5-content/lines/pub',
 'L5-content/lines/gov-more','L5-content/lines/dev-more','L5-content/lines/fin-more','L5-content/lines/pub-more',
 'L1-model/state','L2-services/worldtree','L2-services/postpath','L2-services/entry',
 'L2-services/apply',
 'L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project',
 'L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary',
 'L2-services/offers','L2-services/family','L3-runtime/engine'].forEach(function (f) {
  require(path.join(ROOT, f + '.js'));
});
var ST = global.ST, G = ST.svc.gen, E = ST.rt.engine;
var TIER = { poor: 0, pass: 1, good: 2, great: 3 };

function playBest(s) {
  var ins = G.instances(s);
  var required = ins.filter(function (x) { return x.required && !x.done; });
  required.forEach(function (ev) {
    var o = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; })[0];
    var rec = G.markDone(s, ev.uid, ev.opts.indexOf(o));
    if (rec && rec.d) ST.svc.apply.delta(s, rec.d, { tier: rec.tier });
  });
  var rest = G.instances(s).filter(function (x) { return !x.done && !x.required; });
  var need = G.slotsLeft(s);
  rest.sort(function (a, b) { return TIER[b.opts[best(b)] ? 0 : 0]; });
  rest.forEach(function (ev) {
    if (need <= 0) return;
    var o = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; })[0];
    var rec = G.markDone(s, ev.uid, ev.opts.indexOf(o));
    if (rec && rec.d) ST.svc.apply.delta(s, rec.d, { tier: rec.tier });
    need = G.slotsLeft(s);
  });
  /* 兜底：派生事件里没有 good/great，required 已处理，无需再动 */
  function best(ev) { return ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; })[0]; }
}

function oneGame(seed) {
  var s = E.newRun(seed);
  var sameMonthDupMonths = 0, totalMonths = 0;
  var win3 = {};            // tplId -> rolling 3-month window count
  var history = [];         // per-month tplId arrays (for window)
  var playCount = {};
  while (!s.over) {
    totalMonths++;
    var items = (s.monthEvents && s.monthEvents.items) || [];
    var tpls = items.map(function (it) { return it.tplId; }).filter(function (x) { return x && x !== 'chain'; });
    // ① 同月同模板
    var cnt = {};
    tpls.forEach(function (t) { cnt[t] = (cnt[t] || 0) + 1; });
    var dupThisMonth = 0;
    Object.keys(cnt).forEach(function (t) { if (cnt[t] > 1) dupThisMonth += cnt[t] - 1; });
    if (dupThisMonth > 0) sameMonthDupMonths++;
    // ② 连续 3 个月窗口
    history.push(tpls);
    var lo = Math.max(0, history.length - 3);
    var win = {};
    for (var i = lo; i < history.length; i++) history[i].forEach(function (t) { win[t] = (win[t] || 0) + 1; });
    Object.keys(win).forEach(function (t) { win3[t] = Math.max(win3[t] || 0, win[t]); });
    // ③ 被办次数（本局 playBest 后统计已办模板）
    playBest(s);
    (s.monthEvents.done || []).forEach(function (d) { var t = d.tplId || d.id; playCount[t] = (playCount[t] || 0) + 1; });
    E.nextMonth(s);
  }
  var med = median(Object.keys(playCount).map(function (t) { return playCount[t]; }));
  return { sameMonthDupMonths: sameMonthDupMonths, totalMonths: totalMonths,
           win3Max: maxVal(win3), medPlay: med, distinctTpls: Object.keys(playCount).length };
}
function median(a) { if (!a.length) return 0; a.sort(function (x, y) { return x - y; }); var m = Math.floor(a.length / 2); return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
function maxVal(o) { var m = 0; Object.keys(o).forEach(function (k) { if (o[k] > m) m = o[k]; }); return m; }

var TARGETS = [40];
var GAMES = 30;
TARGETS.forEach(function (target) {
  G.TARGET = target;
  var sameMonth = 0, totM = 0, winMax = 0, medSum = 0, distinct = 0;
  for (var seed = 1; seed <= GAMES; seed++) {
    var r = oneGame(seed);
    sameMonth += r.sameMonthDupMonths; totM += r.totalMonths;
    winMax = Math.max(winMax, r.win3Max); medSum += r.medPlay; distinct += r.distinctTpls;
  }
  console.log('TARGET=' + target +
    ' | 同月有重复的月份数 ' + sameMonth + '/' + totM +
    ' | 3月窗口同模板最大出现 ' + winMax +
    ' | 每模板被办中位 ' + (medSum / GAMES).toFixed(1) +
    ' | 每局平均玩到模板种类 ' + (distinct / GAMES).toFixed(1));
});
