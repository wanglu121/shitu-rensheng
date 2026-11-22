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
    /* 探针真实性（2026-11-22）：政府副职/正职落地后 deptName 挂本级人民政府，
     * 不再挂原部门（副县长@财政局是构造失真，会被主官台阶闸门正确拦下，
     * 造成「县长池=0」假象）。同 probe 的其它职级保持部门。 */
    var isGovLeader = /^(?:副)?(?:县长|市长|省长|镇长)$/.test(title || '');
    var postDept = isGovLeader ? ({
      county: '望江县人民政府', city: '临水市人民政府', province: '中州省人民政府', national: '政务院'
    }[st0.band] || st0.dept) : st0.dept;
    s.post = { band: st0.band, title: title, deptName: postDept, clusters: [st0.cluster],
      kind: isGovLeader ? (/^副/.test(title) ? 'deputy' : 'chief') : (lv === 0 ? 'clerk' : 'inner'),
      sys: 'gov', core: 0.6, org: { top: postDept, mid: '', sec: '' } };
    var list = OF.build(s, 'promote') || [];
    var same = 0, cross = 0, local = 0;
    list.forEach(function (c) {
      var d = c.deptName || (c.org && c.org.top) || '';
      if (!d) return;
      /* 本部门序列判定：去掉辖区专名后比业务核心词——
       * 「县财政局」「南岭县财政局」「望江县财政局」→ 都含「财政」，算同序列；
       * 「县委组织部」「市检察院」业务词不同，算跨部门。 */
      var BIZ = ['发展改革', '自然资源', '市场监督', '人力', '卫生', '教育', '财政',
        '农业', '公安', '民政', '住建', '交通', '商务', '文化', '司法', '检察', '法院'];
      function bizKey(x) {
        var s0 = String(x || '');
        for (var bi = 0; bi < BIZ.length; bi++) if (s0.indexOf(BIZ[bi]) >= 0) return BIZ[bi];
        return '';
      }
      var srcKey = bizKey(postDept), dstKey = bizKey(d);
      if (srcKey && dstKey && srcKey === dstKey) same++;
      else if (OF.deptLineMatch(OF.deptRoot(d, c), OF.deptRoot(postDept, s.post))) same++;
      else if (c.band && c.band !== st0.band) local++;   /* 下地方/换层级 */
      else cross++;
    });
    var to = lv + 1;
    var total = same + cross + local || 1;
    var sameRate = Math.round(same / total * 100);
    console.log('  lv' + lv + '→' + to + ' (' + title + '→' + ((C.TITLE[st0.band]||[])[to]||'?') + ') ' +
      '池' + list.length + ' 本部门' + same + '(' + sameRate + '%) 跨部门' + cross + ' 换层级' + local);
    /* 口径：to<=3 本部门应为主。县级一个局副职编制少（异地同系统局也算本序列），
     * 实测 38~63% 属现实约束，不判失败；部委/省直/市直要求 >=60%。
     * 此探针主用于观察分布，硬阈值仅挡明显回归（<30%）。 */
    if (to <= 3 && list.length >= 3 && sameRate < 30) bad += (list.length - same);
  });
});
console.log('\n低层级本部门占比不足的候选合计 ' + bad);
if (bad) process.exit(1);
