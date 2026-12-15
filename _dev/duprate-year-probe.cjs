'use strict';
/* 年度重复率探针（仓库外，只读运行）：
 * 定义：第 Y 年办理的事件里，模板 tplId 在本局更早时刻（含同年早些时候）已出现过的占比。
 * 基线（2026-12-12 备忘）：第 2 年 58.9%，第 3–5 年 90–96% 饱和。
 * 用法：node duprate-year-probe.cjs [seeds] */
var path = require('path');
var ROOT = '/root/workspace/dd1524b6-6a4f-415f-a275-b58561fdfd28/repo';
var loaded = require(path.join(ROOT, '_dev/_loadbrowser'))({ skipBoot: true });
var ST = loaded.ST;
if (!ST) { console.error('加载失败', loaded.bad); process.exit(1); }

function oneGame(seed) {
  var s = ST.rt.engine.newRun(seed);
  if (s.entry) ST.svc.entry.accept(s);
  var seen = Object.create(null);
  var yearStat = {}; // year -> {total, rep}
  for (var m = 0; m < 480 && !s.over; m++) {
    var year = Math.floor(m / 12) + 1;
    var list = ST.svc.gen.instances(s);
    list.forEach(function (ev) {
      if (ST.svc.gen.slotsLeft(s) <= 0) return;
      var rec = ST.svc.gen.markDone(s, ev.uid, 0);
      if (!rec) return;
      ST.svc.apply.delta(s, rec.d, { tier: rec.tier });
      var t = ev.tplId;
      if (!t || t === 'chain') return;
      var st = yearStat[year] || (yearStat[year] = { total: 0, rep: 0 });
      st.total++;
      if (seen[t]) st.rep++;
      seen[t] = true;
    });
    if (s.pendingOffer) ST.rt.engine.resolvePending(s, 'best');
    ST.rt.engine.nextMonth(s);
  }
  return yearStat;
}

var SEEDS = parseInt(process.argv[2] || '20', 10);
var agg = {};
for (var seed = 1; seed <= SEEDS; seed++) {
  var ys = oneGame(seed);
  Object.keys(ys).forEach(function (y) {
    var a = agg[y] || (agg[y] = { total: 0, rep: 0 });
    a.total += ys[y].total; a.rep += ys[y].rep;
  });
}
console.log('seeds=' + SEEDS);
Object.keys(agg).map(Number).sort(function (a, b) { return a - b; }).forEach(function (y) {
  var a = agg[y];
  console.log('第' + y + '年: 办理 ' + (a.total / SEEDS).toFixed(1) + ' 件/局, 重复率 ' + (100 * a.rep / a.total).toFixed(1) + '%');
});
