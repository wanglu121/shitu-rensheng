/* 数值体检：实测两种极端下各属性的每月真实变动量。
 * 用法：node _dev/audit_attrs.js [seed] [months] [mode]
 *   mode=skip  → 每月啥都不办（全搁置）；mode=great → 每月全选最高档。
 * 输出每月 sub/net/rep/health/risk 的增量与月度最大跌幅。 */
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine, G = ST.svc.gen, AP = ST.svc.apply;
var TIER = { poor: 0, pass: 1, good: 2, great: 3 };

function playGreat(s) {
  var items = (s.monthEvents && s.monthEvents.items) || [];
  var slots = (G.slotsLeft ? G.slotsLeft(s) : 3), n = 0;
  items.forEach(function (ev) {
    if (ev.incident || ev.done || n >= slots) return;
    var ins = G.byUid(s, ev.uid); if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var idx = ins.opts.indexOf(opts[0]);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec) { AP.delta(s, rec.d, null, rec.tier); if (ST.svc.perf && ST.svc.perf.addTier) ST.svc.perf.addTier(s, rec.tier); n++; }
  });
  items.forEach(function (ev) {
    if (!ev.incident || ev.done) return;
    var ins = G.byUid(s, ev.uid); if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var idx = ins.opts.indexOf(opts[0]);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec) { AP.delta(s, rec.d, null, rec.tier); }
  });
}

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '24', 10);
var mode = process.argv[4] || 'skip';
var s = E.newRun(seed, {});

var keys = ['sub', 'net', 'rep', 'health', 'risk'];
var prev = {}; keys.forEach(function (k) { prev[k] = s.attrs[k] || (k === 'risk' ? (s.reviewRisk || 0) : 50); });
var maxDrop = {}; keys.forEach(function (k) { maxDrop[k] = 0; });
var cumDrop = {}; keys.forEach(function (k) { cumDrop[k] = 0; });

console.log('seed=' + seed + ' mode=' + mode + ' months=' + months);
console.log('月 | subΔ netΔ repΔ hpΔ riskΔ  (单位/月)');
for (var g = 1; g <= months && !s.over; g++) {
  // 记录月初值（nextMonth 前）
  var before = {}; keys.forEach(function (k) { before[k] = s.attrs[k] || (k === 'risk' ? (s.reviewRisk || 0) : 50); });
  E.nextMonth(s);  // 这一步内部会 settleSkips（若上月有未办），并刷新本月事件
  if (mode === 'great') playGreat(s);
  // 注意：skip 模式什么都不做 → 本月事件留到下次 settleSkips 结算
  var after = {}; keys.forEach(function (k) { after[k] = s.attrs[k] || (k === 'risk' ? (s.reviewRisk || 0) : 50); });
  var d = {}; keys.forEach(function (k) {
    d[k] = Math.round((after[k] - before[k]) * 10) / 10;
    if (d[k] < maxDrop[k]) maxDrop[k] = d[k];
    if (d[k] < 0) cumDrop[k] += -d[k];
  });
  console.log(
    String(g).padStart(2) + ' | ' +
    String(d.sub).padStart(5) + ' ' + String(d.net).padStart(5) + ' ' + String(d.rep).padStart(5) + ' ' +
    String(d.health).padStart(5) + ' ' + String(d.risk).padStart(5));
}
console.log('--- 月度最大单月跌幅 / 累计跌幅 ---');
keys.forEach(function (k) {
  console.log(k + ': 单月最大 ' + maxDrop[k] + '  累计 ' + Math.round(cumDrop[k] * 10) / 10);
});
console.log('末值 sub=' + s.attrs.sub + ' net=' + s.attrs.net + ' rep=' + s.attrs.rep +
  ' health=' + s.attrs.health + ' reviewRisk=' + (s.reviewRisk || 0).toFixed(1));
