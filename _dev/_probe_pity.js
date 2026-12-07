/* ============================================================================
 * _dev/_probe_pity.js —— 久缺保底探针（2026-11-22 用户口径）
 * 「本质上是希望各个系统都有机会从事，不是强制」
 * ----------------------------------------------------------------------------
 * 验证：把**同一个**玩家的 state 连续推进 N 批（不重置 _sysPity），
 * 观测各系统口（gov/party/legal/disc/npc，F2.1 五口）的进池频率。
 * 期望：
 *   ① 不再「每批强制保底」——npc（8%）多数批次**没有**，按自然分布；
 *   ② 也不会整局消失——连续多批缺席后被抬权拉回（久缺保底）；
 *   ③ gov 仍占大头，party 次之，符合 45/30/12/10/3 五口方向（F2.1）。
 * 只读模拟，不改游戏逻辑。跑：node _dev/_probe_pity.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/offers.js',
  'L2-services/appoint.js'].forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers;

function mkState(seed) {
  var s = ST.model.create(2030, {});
  s.seed = seed; s.name = '测试'; s.lv = 3;
  s.post = { band: 'county', prov: '北原省', city: '潮阳市', county: '阳平县',
    deptName: '县自然资源局', title: '局长', kind: 'chief', lv: 3, sys: 'gov',
    org: { band: 'county', top: '县自然资源局', mid: '', sec: '', sub: '' }, depth: 1,
    core: 0.7, circle: 0.5 };
  s.postYears = 2;
  return s;
}

var BATCHES = 60;
var s = mkState(20251122);
var poolKeys = ['gov', 'party', 'npc', 'legal'];
var appear = {}; poolKeys.forEach(function (k) { appear[k] = 0; });
var missRuns = {}; poolKeys.forEach(function (k) { missRuns[k] = []; });
var curMiss = { gov: 0, party: 0, npc: 0, legal: 0 };
var maxMiss = { gov: 0, party: 0, npc: 0, legal: 0 };
var allAbsentBatches = 0;

for (var b = 0; b < BATCHES; b++) {
  /* 每批轮流用晋升/重用/轮岗三种配额池 */
  var type = ['promote', 'reuse', 'rotate'][b % 3];
  var list = OF.build(s, type) || [];
  var seen = {};
  list.forEach(function (c) { var k = OF.poolKeyOf(c.sys); if (k) seen[k] = 1; });
  var any = false;
  poolKeys.forEach(function (k) {
    if (seen[k]) { appear[k]++; curMiss[k] = 0; any = true; }
    else curMiss[k]++;
    if (curMiss[k] > maxMiss[k]) maxMiss[k] = curMiss[k];
  });
  if (!any) allAbsentBatches++;
}

console.log('=== 久缺保底探针（同一 state 连续 ' + BATCHES + ' 批，promote/reuse/rotate 轮换）===');
poolKeys.forEach(function (k) {
  var pct = (appear[k] / BATCHES * 100).toFixed(1);
  console.log('  ' + k.padEnd(6) + ' 进池 ' + appear[k] + '/' + BATCHES +
    ' 批（' + pct + '%）  最长连续缺席 ' + maxMiss[k] + ' 批');
});
console.log('  四口全缺席的批数: ' + allAbsentBatches);
console.log('');
console.log('判定：npc 若「每批进池」=旧硬保底未除；若最长连续缺席≥6=久缺保底生效；');
console.log('      gov 占比应明显高于其余三口（50/30/8/12 方向）。');
