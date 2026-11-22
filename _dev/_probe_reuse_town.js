/* 平级重用跨层级错配探针（用户 2026-11-22 截图）
 * 现象：正处级（lv5）县人大主任平级重用，候选却出现两个「下派乡镇」——
 *       随云镇人大主席、随云镇镇长（乡镇正科级岗），还有一堆低层级岗。
 * 根因假设：offers.js:1040 系统口分支 sysOffer 抽到 town 级就打「下派乡镇」标签，
 *           但该分支无 lv≤3 闸门（闸门只在 kR.toTown 分支）。
 * 跑：node _dev/_probe_reuse_town.js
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

var ST = global.ST, E = ST.rt.engine, OF = ST.svc.offers;
var bad = 0, total = 0;
[4, 5, 6, 7].forEach(function (lv) {
  var hits = [], samples = 0;
  for (var seed = 1; seed <= 80; seed++) {
    var s = E.newRun(seed * 1000 + lv);
    s.lv = lv;
    s.post = { band: 'county', title: '主任', deptName: '望江县民众代表大会常务委员会',
      clusters: ['office_affairs'], kind: 'chief', sys: 'peoplecongress' };
    var list = OF.build(s, 'reuse') || [];
    (list || []).forEach(function (c) {
      samples++;
      if (c.band === 'town' || /镇长|镇委员会书记|主席团主席/.test(c.title || '')) {
        hits.push({ seed: seed, title: c.title, band: c.band, tag: c.tag, lv: c.lv });
      }
    });
  }
  console.log('lv' + lv + '  候选 ' + samples + '，乡镇岗 ' + hits.length +
    (hits.length ? '  例：' + hits.slice(0, 3).map(function (h) { return h.title + '(' + h.tag + ')'; }).join('、') : ''));
  if (lv >= 4 && hits.length) bad += hits.length;
});
console.log('处级以上乡镇岗合计 ' + bad + ' 条');
if (bad) process.exit(1);
