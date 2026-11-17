/* ============================================================================
 * _dev/_probe_promote_police.js —— 测试题探针（2026-11-18 用户）
 * 「西阳市公安局副局长晋升会有什么职务？给具体的 8 个位置」
 * ----------------------------------------------------------------------------
 * 西阳市公安局副局长 = 市（band city）/ 公安系统 / 副局长（deputy）。
 * GRADE_SPEC：市公安局局长=副市长兼任（lv6），常务副局长 lv5，副局长 lv4。
 * 晋升目标 lv5（正处级），晋升池 8 席按四口配额（police 来源 45/10/5/40）。
 * 跑：node _dev/_probe_promote_police.js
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
function mk(seed) {
  var s = ST.model.create(2030, {});
  s.seed = seed; s.name = '测试'; s.lv = 4;
  s.post = { band: 'city', prov: '江南省', city: '西阳市', county: '',
    deptName: '市公安局', title: '副局长', kind: 'deputy', lv: 4, sys: 'police',
    org: { band: 'city', top: '市公安局', mid: '', sec: '', sub: '' }, depth: 1,
    core: 0.7, circle: 0.5 };
  s.postYears = 2;
  return s;
}

/* 具体局：打印完整 8 席 */
[7919, 7919 * 2, 7919 * 3, 7919 * 5, 7919 * 7].forEach(function (seed) {
  var s = mk(seed);
  var list = OF.build(s, 'promote') || [];
  console.log('--- seed ' + seed + ' ---');
  list.forEach(function (c, i) {
    var d = c.deptName || (c.org && c.org.top) || '';
    var pl = [c.prov, c.city, c.county].filter(Boolean).join('·');
    console.log((i + 1) + '. [' + (c.tag || '?') + '] ' + c.title + ' | ' + d
      + '（' + pl + '，' + c.band + ' lv' + c.lv + '）');
  });
});

/* 分布统计 */
var N = 400, byTag = {}, byPost = {}, cross = 0, tot = 0;
for (var seed = 1; seed <= N; seed++) {
  var s2 = mk(seed * 7919);
  (OF.build(s2, 'promote') || []).forEach(function (c) {
    tot++;
    var tag = c.tag || '?';
    byTag[tag] = (byTag[tag] || 0) + 1;
    var d = c.deptName || (c.org && c.org.top) || '';
    var key = c.title + '@' + d.replace(/^西阳市/, '本市·') + ' [' + c.band + ']';
    byPost[key] = (byPost[key] || 0) + 1;
    if (c.city !== '西阳市') cross++;
  });
}
console.log('\n== 晋升池 ' + N + ' 局统计（' + tot + ' 席，异地 ' + cross + '）==');
Object.keys(byTag).sort(function (a, b) { return byTag[b] - byTag[a]; }).forEach(function (t) {
  console.log('【' + t + '】 ' + byTag[t]);
});
console.log('\n高频岗位 top22：');
Object.keys(byPost).sort(function (a, b) { return byPost[b] - byPost[a]; }).slice(0, 22)
  .forEach(function (k) { console.log('  - ' + k + '  ×' + byPost[k]); });
