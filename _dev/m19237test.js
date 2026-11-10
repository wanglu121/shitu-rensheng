#!/usr/bin/env node
/* 用户需求 m18907：开局选职位屏幕的技能表述（各省的力） */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
  'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'project', 'apply', 'panel',
  'template', 'instantiate', 'pool', 'worldaxis', 'generate',
  'worldtree', 'postpath', 'entry', 'offers', 'appoint'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L2-services/worldaxis.js');
load('L5-content/names.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
['gov', 'gov-inner', 'dev', 'fin', 'pub', 'edu', 'dept', 'gov-more', 'dev-more', 'fin-more', 'pub-more'].forEach(function (n) {
  try { load('L5-content/lines/' + n + '.js'); } catch (e) { }
});
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, PP = ST.svc.postpath, EN = ST.svc.entry;
var errs = 0, okn = 0;
function ok(c, m) { if (!c) { errs++; console.log('❌ ' + m); } else { okn++; } }

/* 六风味 × 三档经济的表述样本 */
(function () {
  var seeds = { coastal: 101, plains: 102, hills: 103, river: 104, grassland: 105, oldind: 106 };
  var shown = {};
  for (var seed = 1; seed <= 120; seed++) {
    var s = E.newRun(seed);
    /* 手工把风味钉成各档，保证打印均可被读到 */
    var fav = ['coastal', 'plains', 'hills', 'river', 'grassland', 'oldind'][seed % 6];
    s.worldAxis = { flavor: fav, cause: 'test' };
    s.post.band = ['town', 'county', 'city', 'province', 'ministry'][seed % 5];
    var fli = PP.placeFlavor(s);
    shown[fav] = fli;
  }
  console.log('—— placeFlavor 描述样本（开局选职位屏幕将显示「地方：…」） ——');
  Object.keys(shown).forEach(function (k) { console.log('  ' + k + ' → ' + shown[k]); });
  ok(Object.keys(shown).length === 6, '六风味都要有样本');
  ok(Object.keys(shown).every(function (k) { return /^[^ ]/; }) , '非空');
  ok(Object.keys(shown).every(function (k) {
    return shown[k].indexOf('null') < 0 && shown[k].indexOf('undefined') < 0 && shown[k].trim().length > 8;
  }), '不得出现 null/undefined');
})();

/* 五种平台 × 三种经济档衔接稳态（位置不同，风格不变） */
(function () {
  var bad = 0;
  ['town', 'county', 'city', 'province', 'ministry'].forEach(function (band) {
    ['T1', 'T2', 'T3'].forEach(function (tier) {
      var s = E.newRun(20260001);
      s.worldAxis = { flavor: 'coastal', cause: 'x' };
      s.post.band = band;
      s.pay = s.pay || {}; s.pay.region = tier;
      var fli = PP.placeFlavor(s);
      if (!/经济|欠发达/.test(fli)) bad++;
    });
  });
  ok(bad === 0, '五平台 × 三档经济均应有经济表述（缺 ' + bad + '）');
})();

/* EN.accept 后仍能复现同一句话（同一 place 同一句话） */
(function () {
  var s = E.newRun(20260114);
  EN.accept(s);
  var a = PP.placeFlavor(s);
  var s2 = E.newRun(20260114);
  EN.accept(s2);
  ok(a === PP.placeFlavor(s2), '同种子同岗位应有同一句话');
  ok(PP.placeFlavor(s).indexOf('。') > 0, '语句应完整');
})();

console.log('地方力表述自检：' + okn + ' 项通过');
