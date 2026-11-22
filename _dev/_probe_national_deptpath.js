/* 中央部门晋升跨部路径探针（用户 2026-11-22 反馈）
 * 现象：农业农村部科员 → 发改委副科长 → 财政部科长，三级跨三部，现实不可能。
 * 本探针构造中央部委起点，逐次晋升 3 级，统计候选池的部门来源分布：
 *   - 本部门/本线（农业农村部、农林水线）算亲和
 *   - 其他部委（发改委/财政部等）算跨部
 * 跑：node _dev/_probe_national_deptpath.js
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

var ST = global.ST, E = ST.rt.engine, OF = ST.svc.offers, PP = ST.svc.postpath;
var origins = [
  { name: '农业农村部', dept: '农业农村部', cluster: 'agri_water' },
  { name: '财政部', dept: '财政部', cluster: 'fin' },
  { name: '教育部', dept: '教育部', cluster: 'edu' }
];
var bad = 0;
origins.forEach(function (o) {
  console.log('\n=== 起点：' + o.name + ' 科员（lv0）===');
  [0, 1, 2].forEach(function (lv) {
    var s = E.newRun(20261122 + lv);
    s.lv = lv;
    s.post = { band: 'national', title: ST.cfg.posts.TITLE.national[lv] || '科员',
      deptName: o.dept, clusters: [o.cluster], kind: lv === 0 ? 'clerk' : 'inner',
      sys: 'gov', core: 0.6, org: { top: o.dept, mid: '', sec: '' } };
    var list = OF.build(s, 'promote') || [];
    var cross = [], same = 0;
    list.forEach(function (c) {
      var d = c.deptName || (c.org && c.org.top) || '';
      if (!d) return;
      if (d === o.dept || OF.deptLineMatch(OF.deptRoot(d, c), OF.deptRoot(o.dept, s.post))) same++;
      else cross.push(d + '·' + (c.title || ''));
    });
    var rate = list.length ? Math.round(cross.length / list.length * 100) : 0;
    console.log('  lv' + lv + '→' + (lv + 1) + ' 晋升池 ' + list.length + ' 岗，跨部 ' + cross.length +
      '（' + rate + '%）' + (cross.length ? '：' + cross.slice(0, 6).join('、') : ''));
    if (lv <= 1 && rate > 50) bad += cross.length;   /* 科级阶段跨部 >50% 判为不合理 */
  });
});
console.log('\n科级阶段跨部过多合计 ' + bad + ' 条');
if (bad) process.exit(1);
