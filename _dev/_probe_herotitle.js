/* ============================================================================
 * _dev/_probe_herotitle.js —— 主页职务行显示诊断（2026-11-18 用户截图）
 * 只读探针：跑真实 roles()/fullTitle()，观察各段地名结构，
 * 并验证拟新增的 heroTitle()（显示层去地名）结果。
 * 跑：node _dev/_probe_herotitle.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js'].forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath;
if (!PP.heroTitle) { console.error('PP.heroTitle 未定义'); process.exit(1); }

/* 截图同款反推：许亮和 正科级 青坪镇委员会副书记 + 青坪镇人民政府… 岗位 河南省·安平市·河县·青坪镇 */
var CASES = [
  { name: '镇长（截图同款·正科）', lv: 3, post: {
    band: 'town', prov: '河南省', city: '安平市', county: '河县', town: '青坪镇',
    deptName: '青坪镇人民政府', title: '镇长', kind: 'chief', sys: 'gov',
    org: { top: '青坪镇人民政府', mid: '', sec: '', sub: '' }, depth: 1 } },
  { name: '镇委书记（含高配常委）', lv: 3, post: {
    band: 'town', prov: '河南省', city: '安平市', county: '河县', town: '青坪镇',
    deptName: '青坪镇委员会', title: '书记', kind: 'chief', sys: 'party',
    org: { top: '青坪镇委员会', mid: '', sec: '', sub: '' }, depth: 1 } },
  { name: '常务副县长（exec 全串）', lv: 4, post: {
    band: 'county', prov: '河南省', city: '安平市', county: '河县', town: '青坪镇',
    deptName: '河县人民政府', title: '副县长', kind: 'exec', sys: 'gov', standing: true,
    org: { top: '河县人民政府', mid: '', sec: '', sub: '' }, depth: 1 } },
  { name: '县财政局局长（部门 chief）', lv: 3, post: {
    band: 'county', prov: '河南省', city: '安平市', county: '河县', town: '青坪镇',
    deptName: '河县财政局', title: '局长', kind: 'chief', sys: 'gov',
    org: { top: '县财政局', mid: '', sec: '', sub: '' }, depth: 1 } },
  { name: '市公安局副局长（deputy 带分管）', lv: 4, post: {
    band: 'city', prov: '河南省', city: '安平市', county: '河县', town: '青坪镇',
    deptName: '安平市公安局', title: '副局长', kind: 'deputy', sys: 'police',
    org: { top: '市公安局', mid: '', sec: '', sub: '' }, depth: 1 } },
  { name: '部委处长（national inner）', lv: 6, post: {
    band: 'national', prov: '', city: '', county: '', town: '',
    deptName: '财政部预算司', title: '处长', kind: 'inner', sys: 'gov',
    org: { top: '财政部', mid: '预算司', sec: '', sub: '' }, depth: 2 } }
];

var FAIL = 0;
console.log('== 主页职务行显示诊断（真实 roles/fullTitle/heroTitle）==\n');
CASES.forEach(function (c) {
  var s = ST.model.create(2035, {});
  s.seed = 7919; s.name = '许亮和'; s.lv = c.lv; s.post = c.post;
  var r = PP.roles(s);
  var full = PP.fullTitle(s);
  var brief = PP.heroTitle(s);
  console.log('【' + c.name + '】');
  console.log('  ①党委 : ' + (r.committee || '(无)'));
  console.log('  ②组委 : ' + (r.board || '(无)'));
  console.log('  ③行政 : ' + (r.admin || '(无)'));
  console.log('  fullTitle : ' + full);
  console.log('  heroTitle : ' + brief + '   <== 去地名后');
  console.log('  字符数 ' + full.length + ' -> ' + brief.length);
  /* 校验：去地名串不得残留任何地名专名；层级词必须凸显 */
  ['青坪', '河县', '安平', '河南'].forEach(function (bad) {
    if (brief.indexOf(bad) >= 0) { console.log('  !! 残留地名专名：' + bad); FAIL++; }
  });
  console.log('');
});
console.log(FAIL ? ('FAIL: ' + FAIL + ' 处地名残留') : 'OK: 全部样例无地名专名残留');
process.exit(FAIL ? 1 : 0);
