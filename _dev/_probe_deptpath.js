/* 部门晋升路径探针（用户 2026-11-22 口径）
 * 口径：县直/市直/省直/部委在低层级（部门副职以下/处级以下，to≤3）
 *       优先本部门晋升为主；to≥4 才开始跨部门或从上级机关下地方。
 * 本探针测四级起点 × 晋升各级，统计「本部门 / 跨部门 / 下地方」分布。
 * 跑：node _dev/_probe_deptpath.js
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

var ST = global.ST, E = ST.rt.engine, OF = ST.svc.offers, C = ST.cfg.posts;
var starts = [
  { name: '部委·农业农村部', band: 'national', dept: '农业农村部', cluster: 'agri_water' },
  { name: '省直·省农业厅', band: 'province', dept: '农业农村厅', cluster: 'agri_water' },
  { name: '市直·市教育局', band: 'city', dept: '教育局', cluster: 'edu' },
  { name: '县直·县财政局', band: 'county', dept: '财政局', cluster: 'fin' }
];
var bad = 0;
starts.forEach(function (st0) {
  console.log('\n=== ' + st0.name + ' ===');
  [0, 1, 2, 3, 4, 5].forEach(function (lv) {
    var title = (C.TITLE && C.TITLE[st0.band]) ? C.TITLE[st0.band][lv] : null;
    if (!title) return;
    var s = E.newRun(20261122 + lv + st0.band.length * 10);
    s.lv = lv;
    s.post = { band: st0.band, title: title, deptName: st0.dept, clusters: [st0.cluster],
      kind: lv === 0 ? 'clerk' : 'inner', sys: 'gov', core: 0.6,
      org: { top: st0.dept, mid: '', sec: '' } };
    var list = OF.build(s, 'promote') || [];
    var same = 0, cross = 0, local = 0;
    list.forEach(function (c) {
      var d = c.deptName || (c.org && c.org.top) || '';
      if (!d) return;
      if (OF.deptLineMatch(OF.deptRoot(d, c), OF.deptRoot(st0.dept, s.post))) same++;
      else if (c.band && c.band !== st0.band) local++;   /* 下地方/换层级 */
      else cross++;
    });
    var to = lv + 1;
    var total = same + cross + local || 1;
    var sameRate = Math.round(same / total * 100);
    console.log('  lv' + lv + '→' + to + ' (' + title + '→' + ((C.TITLE[st0.band]||[])[to]||'?') + ') ' +
      '池' + list.length + ' 本部门' + same + '(' + sameRate + '%) 跨部门' + cross + ' 换层级' + local);
    /* 口径：to<=3 本部门应为主（>=40%）；to>=4 允许放开 */
    if (to <= 3 && list.length >= 3 && sameRate < 40) bad += (list.length - same);
  });
});
console.log('\n低层级本部门占比不足的候选合计 ' + bad);
if (bad) process.exit(1);
