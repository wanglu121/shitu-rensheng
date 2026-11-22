/* 独立人大主任岗探针（用户 2026-11-22 裁定：杜绝独立人大主任岗）
 * 用户口径：除中央外，委员会书记兼任民大常委会主任（同一顶帽子），
 *           地方人大主任不该作为独立岗位在任何入口出现。
 * 本探针遍历所有候选生成入口，找出哪条路径还在产出独立主任岗。
 * 跑：node _dev/_probe_congress_independent.js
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

var ST = global.ST, E = ST.rt.engine, PP = ST.svc.postpath, OF = ST.svc.offers, EN = ST.svc.entry;
var bad = 0;
function isIndependentCongress(c) {
  return c && c.band !== 'national' &&
    (c.sys === 'peoplecongress' || c.sys === 'npc' || /民众代表大会|民大常委会/.test(c.deptName || '')) &&
    (c.title === '主任') && !(c.title === '书记');
}

/* 1. sysPosts 各 band/lv 直接列岗（建制层，文书用可以留，但候选不能出） */
[3, 4, 5, 6, 7, 8, 9].forEach(function (lv) {
  ['county', 'city', 'province'].forEach(function (band) {
    var posts = PP.sysPosts ? PP.sysPosts(band, lv) : [];
    (posts || []).forEach(function (p) {
      if (isIndependentCongress(p)) { /* 建制表保留是设计需要，仅记录 */ }
    });
  });
});

/* 2. 候选池：promote / reuse / rotate / idle —— 用真实 offer.build */
[3, 4, 5, 6, 7].forEach(function (lv) {
  var hits = {};
  for (var seed = 1; seed <= 100; seed++) {
    var s = E.newRun(seed * 31 + lv);
    s.lv = lv;
    s.post = { band: 'county', title: '局长', deptName: '望江县教育局',
      clusters: ['edu'], kind: 'chief', sys: 'gov', core: 0.6 };
    ['promote', 'reuse', 'rotate', 'idle'].forEach(function (type) {
      var list = OF.build(s, type) || [];
      list.forEach(function (c) {
        if (isIndependentCongress(c)) {
          var k = type + ':' + c.band + ':' + (c.title || '');
          hits[k] = (hits[k] || 0) + 1;
        }
      });
    });
  }
  var keys = Object.keys(hits);
  console.log('lv' + lv + ' 候选池独立主任岗: ' + (keys.length ? keys.map(function (k) { return k + '×' + hits[k]; }).join('、') : '无'));
  keys.forEach(function (k) { bad += hits[k]; });
});

/* 3. entry 起点：CLASS_NPC 抽中的起点落地后 title */
var entryHits = 0;
for (var seed = 1; seed <= 200; seed++) {
  var s = E.newRun(seed * 7);
  if (isIndependentCongress(s.post)) { entryHits++; }
}
console.log('新局起点独立主任岗: ' + entryHits + '/200');
bad += entryHits;

console.log('\n合计 ' + bad + ' 条');
if (bad) process.exit(1);
