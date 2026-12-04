'use strict';
/* 地名经济档与异地择向测试（用户 2026-11-16：异地重用择向更发达地方）
 *   一、PP.placeTier：确定性 + 分布对齐 econ.sampleWeight（T1 0.2/T2 0.5/T3 0.3）
 *   二、PP.pickDeveloped：高档加权 + 严格更发达再加权
 *   三、端到端：PP.candidate rePlaces+developed 的辖区档位显著上移
 * 跑：node _dev/placetest.js
 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
 'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/offers.js', 'L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers;
var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  ✗ ' + name + (extra !== undefined ? '  ← ' + extra : '')); }
  else console.log('  ✓ ' + name + (extra !== undefined ? '  (' + extra + ')' : ''));
}
var RANK = { T3: 1, T2: 2, T1: 3 };

/* —— 一、placeTier —— */
var names = ST.content.names;
var all = names.prov.concat(names.city, names.county);
var det = true, cnt = { T1: 0, T2: 0, T3: 0 };
all.forEach(function (n) {
  var a = PP.placeTier(n), b = PP.placeTier(n);
  if (a !== b) det = false;
  cnt[a] = (cnt[a] || 0) + 1;
});
ok('placeTier 同名同档（确定性）', det);
ok('placeTier 档位合法', all.every(function (n) { return ['T1', 'T2', 'T3'].indexOf(PP.placeTier(n)) >= 0; }));
ok('经济档分布对齐 sampleWeight（±18pt）',
  Math.abs(cnt.T1 / all.length - 0.2) < 0.18 &&
  Math.abs(cnt.T2 / all.length - 0.5) < 0.18 &&
  Math.abs(cnt.T3 / all.length - 0.3) < 0.18,
  'T1=' + cnt.T1 + ' T2=' + cnt.T2 + ' T3=' + cnt.T3 + ' / ' + all.length);
ok('空名回退 T2', PP.placeTier('') === 'T2' && PP.placeTier(null) === 'T2');

/* —— 二、pickDeveloped —— */
var rng = ST.svc.rng.at(20261117, 'placetest');
function dist(draws) {
  var c = { T1: 0, T2: 0, T3: 0 };
  draws.forEach(function (n) { c[PP.placeTier(n)]++; });
  return c;
}
function meanRank(draws) {
  var s = 0;
  draws.forEach(function (n) { s += RANK[PP.placeTier(n)] || 0; });
  return s / draws.length;
}
var flat = [];
for (var f = 0; f < 6000; f++) flat.push(rng.pick(names.county));
var flatMean = meanRank(flat);
var countyT1 = names.county.filter(function (n) { return PP.placeTier(n) === 'T1'; }).length;
var countyT3 = names.county.filter(function (n) { return PP.placeTier(n) === 'T3'; }).length;

var d3 = [];
for (var i = 0; i < 6000; i++) d3.push(PP.pickDeveloped(rng, names.county, 'T3'));
var m3 = meanRank(d3);
if (countyT1 === 0 && countyT3 === names.county.length) {
  /* 退化：全 T3 无更发达可去——只验不崩、不优于平抽即可 */
  ok('T3 现任（全 T3 退化）：档位均值不低于平抽', m3 >= flatMean - 1e-9, m3.toFixed(3) + ' vs ' + flatMean.toFixed(3));
} else {
  ok('T3 现任地：择向档位均值显著高于平抽', m3 > flatMean + 0.15,
    m3.toFixed(3) + ' vs 平抽 ' + flatMean.toFixed(3));
}
var d1 = [];
for (var j = 0; j < 6000; j++) d1.push(PP.pickDeveloped(rng, names.county, 'T1'));
ok('T1 现任地（无更发达）：仍按高档加权（均值 ≥ 平抽）',
  meanRank(d1) >= flatMean - 1e-9, meanRank(d1).toFixed(3) + ' vs ' + flatMean.toFixed(3));
ok('返回值都在名单内',
  d3.every(function (n) { return names.county.indexOf(n) >= 0; }) &&
  d1.every(function (n) { return names.county.indexOf(n) >= 0; }));
ok('空名单不崩溃', PP.pickDeveloped(rng, [], 'T3') === undefined);

/* —— 三、端到端：rePlaces+developed 的辖区档位上移 —— */
var s = ST.model.create(2030, {});
s.seed = 4242; s.name = '韩正'; s.lv = 3;
s.post = { band: 'county', prov: '北原省', city: '潮阳市', county: '随云县',
  deptName: '随云县发展改革委员会', title: '主任', kind: 'chief', lv: 3, sys: 'gov',
  org: { band: 'county', top: '随云县发展改革委员会', mid: '', sec: '', sub: '' },
  depth: 1, core: 0.7, circle: 0.5 };
s.postYears = 2; s.postHis = [];
PP.init(s, ST.svc.rng.at(s.seed, 'placetest')); PP.refresh(s, false);

var up = [], plain = [];
for (var k = 0; k < 400; k++) {
  var c1 = PP.candidate(s, rng, { band: 'county', lv: 3, kind: 'chief', rePlaces: true, developed: true, vary: 'd' + k });
  var c2 = PP.candidate(s, rng, { band: 'county', lv: 3, kind: 'chief', rePlaces: true, vary: 'p' + k });
  if (c1 && c1.county) up.push(c1.county);
  if (c2 && c2.county) plain.push(c2.county);
}
var mUp = meanRank(up), mPlain = meanRank(plain);
ok('developed 候选辖区档位均值高于未加权候选', mUp > mPlain, mUp.toFixed(3) + ' vs ' + mPlain.toFixed(3));
ok('developed 候选辖区合法', up.every(function (n) { return names.county.indexOf(n) >= 0; }));

/* —— 四、重用池冒烟：不崩、满员、候选有辖区 —— */
var s2 = ST.model.create(2030, {});
s2.seed = 31337; s2.name = '韩正'; s2.lv = 3;
s2.post = { band: 'county', prov: '北原省', city: '潮阳市', county: '随云县',
  deptName: '随云县发展改革委员会', title: '主任', kind: 'chief', lv: 3, sys: 'gov',
  org: { band: 'county', top: '随云县发展改革委员会', mid: '', sec: '', sub: '' },
  depth: 1, core: 0.7, circle: 0.5 };
s2.postYears = 2; s2.postHis = [];
PP.init(s2, ST.svc.rng.at(s2.seed, 'placetest2')); PP.refresh(s2, false);
var okPool = true, minN = 99;
for (var m = 0; m < 60; m++) {
  var pool = OF.build(s2, 'reuse');
  if (pool.length < 5) okPool = false;
  pool.forEach(function (c) { if (!c.county && c.band === 'county') okPool = false; });
  if (pool.length < minN) minN = pool.length;
}
ok('重用池 60 批冒烟：满员且辖区齐全', okPool, '最少 ' + minN + ' 岗');

console.log('\n' + (bad ? '✗ ' + bad + ' 项失败' : '✅ 全部通过') + '（' + (total - bad) + '/' + total + '）');
process.exit(bad ? 1 : 0);
