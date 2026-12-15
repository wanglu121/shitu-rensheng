/* ============================================================================
 * _dev/_probe_entry_dist.js —— 入职岗位分布探查（2026-12-09）
 * 用户反馈：试了几次，入职选择总是文旅/发改/组织/公安这几个。
 * 方法：直接对 entry.roll 跑 N 个种子，统计部门分布。
 * 跑：node _dev/_probe_entry_dist.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST;
var EN = ST.svc.entry;

var N = 2000;
var dist = {};
for (var i = 0; i < N; i++) {
  var seed = (i * 2654435761 >>> 0) ^ 0x9e3779b9; /* 伪随机种子，模拟 Date.now */
  var s = ST.model.create(seed, {});
  s.name = '测试';
  try {
    EN.roll(s, ST.svc.rng.stream(s, 'entry'));
  } catch (e) {
    console.log('roll fail seed=' + seed, e.message); break;
  }
  var k = s.entry.band + ' | ' + s.entry.dept;
  dist[k] = (dist[k] || 0) + 1;
}
var keys = Object.keys(dist).sort(function (a, b) { return dist[b] - dist[a]; });
console.log('N=' + N, 'distinct=' + keys.length);
keys.forEach(function (k) { console.log(String(dist[k]).padStart(5), k); });
