/* ============================================================================
 * _dev/_probe_reuse_natres.js —— 测试题探针（2026-11-18 用户）
 * 「阳平县自然资源局局长重用可以去哪些岗位？（重用，不是晋升）」
 * ----------------------------------------------------------------------------
 * 用真实 OF.build(s,'reuse') 枚举 N 个 seed 的 6 席重用池，按 tag 归类统计：
 * 职务名、机关、层级、是否本县。不修改任何游戏逻辑，只读。
 * 跑：node _dev/_probe_reuse_natres.js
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

var ST = global.ST, OF = ST.svc.offers, P = ST.cfg.posts;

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

var N = 400;
var byTag = {};      /* tag -> {n, samples:{}, cross:0, same:0, bands:{} } */
var seatSeq = {};    /* 每席 tag 序列分布（第 1..6 席各出什么） */
var tagOrder = [];

for (var seed = 1; seed <= N; seed++) {
  var s = mkState(seed * 7919);
  var list = OF.build(s, 'reuse') || [];
  list.forEach(function (c, idx) {
    var tag = c.tag || '(无标)';
    var dept = c.deptName || (c.org && c.org.top) || '';
    var title = c.title || '';
    var band = c.band || '';
    var sameCounty = (c.county === '阳平县');
    if (!byTag[tag]) { byTag[tag] = { n: 0, samples: {}, cross: 0, bands: {} }; tagOrder.push(tag); }
    var rec = byTag[tag];
    rec.n++;
    var key = title + '@' + dept + ' [' + band + (sameCounty ? '/本县' : '/异地') + ']';
    rec.samples[key] = (rec.samples[key] || 0) + 1;
    if (!sameCounty) rec.cross++;
    rec.bands[band] = (rec.bands[band] || 0) + 1;
    var sk = '席' + (idx + 1) + '·' + tag;
    seatSeq[sk] = (seatSeq[sk] || 0) + 1;
  });
}

console.log('== 县自然资源局局长（lv3 正科，政府条线，未入常）重用池 ' + N + ' 局统计 ==\n');
tagOrder.forEach(function (tag) {
  var rec = byTag[tag];
  var keys = Object.keys(rec.samples).sort(function (a, b) { return rec.samples[b] - rec.samples[a]; });
  console.log('【' + tag + '】 ' + rec.n + ' 席次（异地 ' + rec.cross + '）');
  console.log('   层级分布: ' + JSON.stringify(rec.bands));
  keys.slice(0, 14).forEach(function (k) {
    console.log('   - ' + k + '  ×' + rec.samples[k]);
  });
  if (keys.length > 14) console.log('   ……另有 ' + (keys.length - 14) + ' 种不同机关/辖区组合');
  console.log('');
});

console.log('== 席位顺序 × 重用向（前 12 组）==');
Object.keys(seatSeq).sort().slice(0, 12).forEach(function (k) {
  console.log('   ' + k + '  ×' + seatSeq[k]);
});
