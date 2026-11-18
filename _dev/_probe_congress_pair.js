/* ============================================================================
 * _dev/_probe_congress_pair.js —— 党委书记/人大主任不得同批双岗（2026-11-19）
 * 用户：经常单独生成「民大常委会主任」和「××委员会书记」两个独立候选，
 * 现实里地方党委书记兼任同级人大常委会主任，应是同一岗。
 * 跑：node _dev/_probe_congress_pair.js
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
var ST = global.ST, OF = ST.svc.offers, P = ST.cfg.posts;

var FAIL = 0;
/* 直接查 sysPosts 原始枚举：县/市/省lv 书记与人大主任是否同批 */
[['county', 5], ['city', 7], ['province', 9]].forEach(function (pair) {
  var b = pair[0], lv = pair[1];
  var ps = P.sysPosts(b, lv) || [];
  var sec = ps.filter(function (e) { return e.sys === 'party' && e.title === '书记'; });
  var npc = ps.filter(function (e) { return e.sys === 'peoplecongress' && e.title === '主任'; });
  console.log('【' + b + ' lv' + lv + '】书记 ' + sec.length + ' 席 / 人大主任 ' + npc.length + ' 席');
});

/* 查 sysPool 实际产出（模拟已入常来源，让书记能进池） */
function mk(seed) {
  var s = ST.model.create(2040, {});
  s.seed = seed; s.lv = 5;
  s.post = { band: 'county', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: '河东县委员会', title: '副书记', kind: 'deputy', lv: 5, sys: 'party', standing: true,
    org: { top: '河东县委员会', mid: '', sec: '', sub: '' }, depth: 1 };
  return s;
}
var s = mk(7919);
var pool = OF.sysPool(s, 5);
var inPool = pool.filter(function (p) {
  return p.band === 'county' &&
    ((p.sys === 'party' && p.title === '书记') || (p.sys === 'peoplecongress' && p.title === '主任'));
});
console.log('\n== sysPool county lv5 实际产出 ==');
inPool.forEach(function (p) { console.log('  ' + p.sys + ' | ' + p.dept + ' | ' + p.title); });
var hasSec = inPool.some(function (p) { return p.sys === 'party' && p.title === '书记'; });
var hasNpc = inPool.some(function (p) { return p.sys === 'peoplecongress' && p.title === '主任'; });
console.log('  同批双岗: ' + (hasSec && hasNpc ? '是（问题）' : '否（OK）'));
if (hasSec && hasNpc) FAIL++;

/* 全种子扫描：sysPool 里 county 书记与人大主任并存次数 */
var coexist = 0, N = 100;
for (var k = 1; k <= N; k++) {
  var sk = mk(k * 7919);
  var pl = OF.sysPool(sk, 5);
  var sec2 = pl.some(function (p) { return p.band === 'county' && p.sys === 'party' && p.title === '书记'; });
  var npc2 = pl.some(function (p) { return p.band === 'county' && p.sys === 'peoplecongress' && p.title === '主任'; });
  if (sec2 && npc2) coexist++;
}
console.log('\n100 局 sysPool 同批双岗（书记+人大主任）: ' + coexist + ' 次');
if (coexist) FAIL++;
console.log('\n' + (FAIL ? ('FAIL ' + FAIL) : 'OK: 书记岗自带兼任，不再单独出人大主任'));
process.exit(FAIL ? 1 : 0);
