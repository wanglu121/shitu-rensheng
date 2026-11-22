/* 僚属跨系统错配探针（用户 2026-11-22 截图）
 * 现象：玩家在县人大机关（正处级），僚属却是「望江县民众代表大会常务委员会县长/副县长」
 *      ——政府职务挂到人大机关上。同理法检监/纪委机关也会中招。
 * 跑：node _dev/_probe_peer_org.js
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

var ST = global.ST, E = ST.rt.engine, PE = ST.svc.people;
var cases = [
  { name: '县人大主任（正处 lv5）', band: 'county', lv: 5, title: '主任', deptName: '望江县民众代表大会常务委员会', clusters: ['office_affairs'] },
  { name: '县人大副主任（副处 lv4）', band: 'county', lv: 4, title: '副主任', deptName: '望江县民众代表大会常务委员会', clusters: ['office_affairs'] },
  { name: '县法院院长（副处 lv4）', band: 'county', lv: 4, title: '院长', deptName: '望江县人民法院', clusters: ['justice'] },
  { name: '县检察院检察长（副处 lv4）', band: 'county', lv: 4, title: '检察长', deptName: '望江县人民检察院', clusters: ['justice'] },
  { name: '县监察长（正处 lv5）', band: 'county', lv: 5, title: '监察长', deptName: '望江县监察院', clusters: ['justice'] },
  { name: '县政府办主任（正科 lv3）', band: 'county', lv: 3, title: '主任', deptName: '望江县人民政府办公室', clusters: ['office_affairs'] }
];

/* 政府职务名：凡末尾是这些字的都是「政府阶梯职务」，不该挂在人大/法检监机关名上 */
var GOV_TAIL = /(?:县长|副县长|市长|副市长|区长|副区长|镇长|副镇长|局长|副局长|厅长|副厅长|科长|副科长|处长|副处长)$/;
var bad = 0;
cases.forEach(function (c) {
  var s = E.newRun(20261122);
  s.lv = c.lv;
  s.post = { band: c.band, title: c.title, deptName: c.deptName, clusters: c.clusters };
  var peers = PE.peers(s);
  var hits = peers.filter(function (p) { return GOV_TAIL.test(p.post) && p.post.indexOf(c.deptName) === 0; });
  console.log('\n' + c.name + '  僚属 ' + peers.length + ' 人：');
  peers.forEach(function (p) { console.log('   ' + p.name + '｜' + p.post); });
  if (hits.length) {
    bad += hits.length;
    console.log('   ✗ 跨系统错配 ' + hits.length + ' 条：' + hits.map(function (p) { return p.post; }).join('、'));
  } else {
    console.log('   ✓ 无跨系统错配');
  }
});
console.log('\n合计错配 ' + bad + ' 条');
if (bad) process.exit(1);
