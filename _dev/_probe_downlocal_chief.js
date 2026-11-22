/* 高层级下地方主官岗探针（用户 2026-11-22 截图反馈）
 * 口径：省直/部委干部下地方应任主官——政府副职（副市长/副县长）起步、
 *       委员会常委/书记常见，不是去当「市人大副主任/检察院常务副检察长」
 *       这类名义平级实为下沉的空转岗。
 * 真源：offers.sysOffer 的 downChief 白名单过滤。
 * 跑：node _dev/_probe_downlocal_chief.js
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
/* 下地方不合理岗（用户 2026-11-22 现实口径）：
 *   - 人大系统：现实无「人大→地方」常规路径（多为地方→人大），全部剔除；
 *   - 二线部门：网信办/政策研究室等非常委部门正职；
 *   - 法检副职/纪委书记/政府副职/公安所长是合理去向（现实常见），不算异常。 */
var IDLE_DOWN = /民众代表大会|网信办主任|政策研究室/;
var bad = 0;
[{ name: '省直', band: 'province', dept: '农业农村厅' },
 { name: '部委', band: 'national', dept: '农业农村部' }].forEach(function (src) {
  [4, 5, 6].forEach(function (lv) {
    var idleDown = 0, chiefDown = 0, samples = [];
    for (var seed = 1; seed <= 100; seed++) {
      var s = E.newRun(seed * 13 + lv);
      s.lv = lv;
      s.post = { band: src.band, title: (C.TITLE[src.band] || [])[lv] || '处长',
        deptName: src.dept, clusters: ['agri_water'], kind: 'inner', sys: 'gov', core: 0.6,
        org: { top: src.dept, mid: '', sec: '' } };
      (OF.build(s, 'reuse') || []).forEach(function (c) {
        var down = (C.BAND_RANK[c.band] || 0) < (C.BAND_RANK[src.band] || 0);
        if (!down) return;
        var label = (c.title || '') + '@' + (c.deptName || '');
        if (IDLE_DOWN.test(label)) { idleDown++; if (samples.length < 3) samples.push(label); }
        else chiefDown++;
      });
    }
    console.log(src.name + ' lv' + lv + ' 重用下地方：主官岗 ' + chiefDown +
      '，空转岗 ' + idleDown + (samples.length ? '（例：' + samples.join('、') + '）' : ''));
    bad += idleDown;
  });
});
console.log('\n下地方空转岗合计 ' + bad);
if (bad) process.exit(1);
