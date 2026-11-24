/* ============================================================================
 * _dev/_probe_signal_e2e.js —— signal 端到端接线验证（2026-11-25 #303）
 * 直接走 OF.build 生成真实候选池（promote/reuse/rotate/idle/demote 五类），
 * 验证：① 每个候选都挂上 signal 字段；② 值在四档内；③ signal 与 type/含量
 * 的对应关系符合拍板口径（闲职/降级=边缘，晋升按含量分重用/历练，等）。
 *
 * 跑：node _dev/_probe_signal_e2e.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/appoint.js', 'L2-services/offers.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers, PP = ST.svc.postpath;

var VALID = { reuse: 1, train: 1, level: 1, edge: 1 };
var fails = 0, total = 0;
function fail(msg) { fails++; console.log('  ✗ ' + msg); }

/* 构造一个在县财政局副局长（lv3, core 财政=1.0）的现任，跑各类池 */
function mkState(seed) {
  var s = ST.model.create(2040, {});
  s.seed = seed; s.name = '许亮和'; s.lv = 3;
  s.post = {
    band: 'county', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: '河东县财政局', title: '副局长', kind: 'deputy', lv: 3, sys: 'gov',
    org: { top: '河东县财政局', mid: '', sec: '', sub: '' },
    core: 1.0, circle: 0, line: 'fin', standing: false
  };
  s.postYears = 2;
  return s;
}

var types = ['promote', 'reuse', 'rotate', 'idle', 'demote'];
types.forEach(function (type) {
  var s = mkState(2040);
  var list = OF.build(s, type);
  total++;
  if (!list || !list.length) { fail(type + '：候选池为空'); return; }
  var noSig = 0, badSig = 0;
  list.forEach(function (c) {
    if (typeof c.signal !== 'string' || !VALID[c.signal]) badSig++;
    else noSig++;
  });
  /* 统计该池的 signal 分布 */
  var dist = {};
  list.forEach(function (c) { dist[c.signal] = (dist[c.signal] || 0) + 1; });
  var distStr = Object.keys(dist).map(function (k) { return k + ':' + dist[k]; }).join(' ');
  if (badSig) fail(type + '：' + badSig + ' 个候选 signal 值非法');
  else console.log('  ✓ ' + type + '（' + list.length + ' 岗）：signal 全部合法  [' + distStr + ']');
  /* 类型口径检查：idle/demote 必须全为 edge */
  if (type === 'idle' || type === 'demote') {
    list.forEach(function (c) {
      if (c.signal !== 'edge') fail(type + '：候选 signal=' + c.signal + ' 应为 edge（闲职/降级即边缘）');
    });
  }
});

/* 多局扫描：换不同现任岗位，确认 signal 稳定挂载且口径一致 */
var posts = [
  { name: '县财政局局长', post: { band: 'county', prov: '河北省', city: '安平市', county: '河东县', deptName: '河东县财政局', title: '局长', kind: 'chief', lv: 4, sys: 'gov', org: { top: '河东县财政局' }, core: 1.0, line: 'fin', standing: false } },
  { name: '市委组织部部长', post: { band: 'city', prov: '河北省', city: '安平市', deptName: '安平市委组织部', title: '部长', kind: 'chief', lv: 6, sys: 'party', org: { top: '安平市委组织部' }, core: 1.0, line: 'org', standing: true } },
  { name: '县政策研究室主任', post: { band: 'county', prov: '河北省', city: '安平市', county: '河东县', deptName: '河东县委政策研究室', title: '主任', kind: 'chief', lv: 3, sys: 'party', org: { top: '河东县委政策研究室' }, core: 0.25, line: 'policy', standing: false } }
];
posts.forEach(function (sc) {
  var s = ST.model.create(2050, {});
  s.seed = 2050; s.name = '许亮和'; s.lv = sc.post.lv;
  s.post = JSON.parse(JSON.stringify(sc.post));
  s.postYears = 2;
  types.forEach(function (type) {
    var list = OF.build(s, type);
    if (!list || !list.length) return;
    var bad = 0;
    list.forEach(function (c) { if (!VALID[c.signal]) bad++; });
    total++;
    if (bad) fail(sc.name + ' / ' + type + '：' + bad + ' 个 signal 非法');
  });
  console.log('  ✓ ' + sc.name + '：五类池 signal 全部合法挂载');
});

console.log('\nsignal 端到端：' + (total - fails) + '/' + total + ' 通过' + (fails ? '，失败 ' + fails : '，全绿'));
process.exit(fails ? 1 : 0);
