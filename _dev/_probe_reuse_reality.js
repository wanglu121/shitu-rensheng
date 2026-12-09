/* ============================================================================
 * _dev/_probe_reuse_reality.js —— 用户 2026-12-09 两问题量化探针
 * ① 异地比例过高：promote/reuse/rotate 池候选辖区 ≠ 现任辖区的比例
 * ② 市委常委重用池出现「没入常的副县长」等下派烂活
 * 跑：node _dev/_probe_reuse_reality.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/appoint.js', 'L2-services/offers.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers, C = ST.cfg.posts;
var PLACE = { prov: '北原省', city: '临州市', county: '河东县', town: '青坪镇' };

function mkS(seed, post) {
  var s = ST.model.create(seed, {});
  s.seed = seed; s.name = '许亮和'; s.lv = post.lv;
  s.post = Object.assign({
    org: { top: post.deptName || '', mid: '', sec: '', sub: '' },
    core: 1.0, circle: 1.0
  }, post);
  s.postYears = 2;
  return s;
}
function samePlace(c, p) {
  return c.prov === p.prov && c.city === p.city && c.county === p.county;
}
function scan(name, post, types) {
  var runs = 60, tot = 0, away = 0, byType = {};
  var depHits = {};
  for (var seed = 5000; seed < 5000 + runs; seed++) {
    var s = mkS(seed, post);
    types.forEach(function (t) {
      var list = OF.build(s, t) || [];
      list.forEach(function (c) {
        tot++; byType[t] = (byType[t] || 0) + 1;
        if (!samePlace(c, post)) away++;
        var title = String(c.title || '');
        if (C.GOV_DEPUTY.test(title) && c.band === 'county') {
          var k = t + '|' + title + '|' + (c.standing ? '入常' : '未入常') + '|' + (c.band);
          depHits[k] = (depHits[k] || 0) + 1;
        }
      });
    });
  }
  console.log('== ' + name + ' ==');
  console.log('  候选总数 ' + tot + '，异地 ' + away + '（' + (tot ? (away * 100 / tot).toFixed(1) : 0) + '%）');
  Object.keys(depHits).sort().forEach(function (k) {
    console.log('  副职候选：' + k + ' × ' + depHits[k]);
  });
}

/* ① 市委常委兼组织部长（lv6, city, party, standing） */
scan('市委常委兼组织部长(lv6,city,party,standing)', {
  band: 'city', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.city + '委员会组织部', title: '部长', kind: 'chief', lv: 6, sys: 'party',
  standing: true, line: 'org'
}, ['promote', 'reuse', 'rotate']);

/* ② 市委副书记（lv7? 现实市委副书记副厅→正厅，游戏 lv7=正厅） */
scan('市委副书记(lv7,city,party,standing)', {
  band: 'city', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.city + '委员会', title: '副书记', kind: 'chief', lv: 7, sys: 'party',
  standing: true, line: 'org'
}, ['promote', 'reuse', 'rotate']);

/* ③ 县委常委兼副县长（lv4→lv5? 用 lv5 县长对照） */
scan('县委书记(lv5,county,party,standing)', {
  band: 'county', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.county + '委员会', title: '书记', kind: 'chief', lv: 5, sys: 'party',
  standing: true, line: 'org'
}, ['promote', 'reuse', 'rotate']);

/* ④ 县住建局长（lv3, county, gov）——基层口径对照 */
scan('县住建局长(lv3,county,gov)', {
  band: 'county', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.county + '住房和城乡建设局', title: '局长', kind: 'chief', lv: 3, sys: 'gov',
  line: 'gov'
}, ['promote', 'reuse', 'rotate']);
