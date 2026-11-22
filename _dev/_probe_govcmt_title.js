/* 政府序列委员会职称根治探针（用户 2026-11-22 多轮反馈）
 * 口径：发改委等政府组成部门的正职＝组委会书记（党组）+ 主任（行政），
 *       两个身份都对（现实发改委党组书记+主任）；错的是「局长」行政名。
 * 根治：postTitleOf / legalTitle（文书）/ fullTitle+shortTitle（显示）
 *       三路共用 posts.js 真源 isGovCommitteeOrg + govCommitteeTitle。
 * 跑：node _dev/_probe_govcmt_title.js
 */
'use strict';
var path = require('path'), ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'move', 'posts', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset', 'expense', 'fitness', 'deptprofiles'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel', 'perf',
  'promote', 'punish', 'salary', 'rest', 'family', 'asset', 'expense', 'people', 'postpath', 'entry',
  'offers', 'appoint', 'worldtree', 'worldaxis', 'linkage'
].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js'); load('L5-content/matters.js');
load('L3-runtime/engine.js');

var ST = global.ST, PP = ST.svc.postpath, P = ST.cfg.posts;
var s = ST.rt.engine.newRun(1); s.lv = 5;
var cases = [
  { dept: '潮阳市发展改革委员会', title: '局长', want: '主任', cmt: true },
  { dept: '潮阳市卫生健康委员会', title: '厅长', want: '主任', cmt: true },
  { dept: '临水市市场监督管理局', title: '局长', want: '局长', cmt: false },  /* 管理局是普通政府部门，正职称局长 */
  { dept: '望江县公安局', title: '局长', want: '局长', cmt: false },   /* 公安不套主任 */
  { dept: '望江县教育局', title: '局长', want: '局长', cmt: false },   /* 普通局不动 */
  { dept: '望江县纪律检查委员会', title: '书记', want: '书记', cmt: false }  /* 纪委不动 */
];
var bad = 0;
cases.forEach(function (c) {
  s.post = { band: 'city', title: c.title, deptName: c.dept, kind: 'chief', sys: 'gov',
    org: { top: c.dept, mid: '', sec: '' } };
  var mapped = P.postTitleOf(s.post);
  var full = PP.fullTitle(s), short = PP.shortTitle(s);
  var isCmt = P.isGovCommitteeOrg(c.dept);
  var pass = (isCmt === c.cmt) && (!c.cmt || (mapped === c.want && full.indexOf(c.want) >= 0 && short.indexOf(c.want) >= 0)) &&
             (!c.cmt || full.indexOf('组委会书记') >= 0);
  if (c.cmt && full.indexOf('局长') >= 0) pass = false;   /* 组委会书记+主任，绝不能有局长 */
  console.log((pass ? '✓' : '✗') + ' ' + c.dept + '·' + c.title +
    ' → postTitleOf=' + mapped + ' fullTitle=' + full);
  if (!pass) bad++;
});
console.log('\n错配 ' + bad + ' 条');
if (bad) process.exit(1);
