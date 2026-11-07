/* 验证出池加权：给一半事件堆高「放一放」次数，看它们出现的频率是否显著下降
 * 注意：必须在「全库」下测——单挂 gov 一条线时池 ≤12，draw 的兜底补满（pool.js:155）
 * 会把 skip 加权完全抹平，出现率反而 skip 组更高，测不出机制。 */
var path = require('path');
var fs = require('fs');
['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move',
 'L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ',
 'L0-config/ending','L1-model/state','L2-services/rng','L5-content/names','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L5-content/matters','L5-content/orgs','L5-content/lines/index',
 'L3-runtime/engine'].forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
fs.readdirSync(path.join(__dirname, '..', 'L5-content', 'lines')).forEach(function (f) {
  if (/\.js$/.test(f) && f !== 'index.js') { try { require(path.join('..', 'L5-content', 'lines', f)); } catch (e) {} }
});
var ST = global.ST, P = ST.svc.pool;
var s = ST.rt.engine.newRun(999, {});
/* 旧 S01–S06 样例已不存在：从当前可抽模板里取前 12 张，6 张堆 skip、6 张对照 */
var ids = ST.svc.inst.pickable(s).slice(0, 12).map(function (t) { return t.id; });
s.evSkip = {};
ids.slice(0, 6).forEach(function (id) { s.evSkip[id] = 4; });

var cnt = {}, N = 400;
for (var i = 0; i < N; i++) {
  P.draw(s, 6).forEach(function (e) { cnt[e.id] = (cnt[e.id] || 0) + 1; });
}
var hi = 0, lo = 0;
Object.keys(cnt).sort().forEach(function (id) {
  var skip = s.evSkip[id] || 0;
  console.log('  ', id, '放', String(skip).padStart(2), '次 ｜ 出现率', (cnt[id] / N * 100).toFixed(1) + '%');
  if (skip) hi += cnt[id]; else lo += cnt[id];
});
console.log('\n被放 4 次的 6 条合计出现率', (hi / (N * 6) * 100).toFixed(1) + '%');
console.log('从未被放的 6 条合计出现率', (lo / (N * 6) * 100).toFixed(1) + '%');
console.log(hi < lo * 0.5 ? '✅ 放一放显著降低再出现概率' : '❌ 加权未生效');
