/* 验证：放一放 → 出池加权；8 条名额始终填满（2026-11-12 起每月 8 张） */
var path = require('path');
['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L5-content/lines/index','L5-content/lines/gov',
 'L3-runtime/engine'].forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;
var play = require('./_play.js')(ST);

var s = ST.rt.engine.newRun(12345, {});
var bad = 0, gone = {};
for (var m = 0; m < 36 && !s.over; m++) {
  var items = s.monthEvents.items;
  /* 2026-11-12 起每月 8 张（八选四）；本测试只挂 gov 一条线，池窄允许 3–8 条
   * （年度供给 TARGET=96 后窄池也能常填满，上限即 SLOTS=8） */
  if (items.length > 8 || items.length < 3) { console.log('✗ 月', m + 1, '只有', items.length, '条'); bad++; }
  items.forEach(function (id) { gone[id] = (gone[id] || 0) + 1; });
  ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');   /* 一件都不办，全部放一放 */
}
var skips = s.evSkip || {};
console.log('36 个月全放一放后的出池/保留情况：');
var all = (ST.content.sampleEvents || []).map(function (e) { return e.id; });
all.forEach(function (id) {
  console.log('  ', id, '被放', String(skips[id] || 0).padStart(2), '次 ｜ 出镜', String(gone[id] || 0).padStart(2), '个月');
});
var vanished = all.filter(function (id) { return gone[id] === 0; });
console.log('从未再出镜的：', vanished.length ? vanished.join(',') : '（无）');
console.log(bad === 0 ? '✅ 每月件数都在 3–8 之间（gov 单线窄池；全库应为满 8）' : '❌ 有月份件数越界');
