/* ============================================================================
 * _dev/_probe_career_mainline.js —— 晋升/重用主线可达性审查（2026-12-09）
 * 用户：结合现实晋升顺序、惯例，看链路哪里不合理。
 * 方法：对每个典型现任岗位跑 promote+reuse 池（60 局），统计「现实常规的
 * 下一步去向」在池中的出现率。现实主线（副职→常委→副书记→正职→上级副职）：
 *   副县长→县委常委/县委副书记；县委副书记→县长；县长→县委书记；
 *   县委书记→市委常委/副市长；市委常委→市委副书记；市委副书记→市长；
 *   市长→市委员会书记；市委员会书记→副省长；市局长→副县长；镇委员会书记→副县长。
 * 跑：node _dev/_probe_career_mainline.js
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
  s.postYears = 3;
  return s;
}

/* 候选描述：辖区·机关——头衔 */
function candText(c) {
  var place = c.band === 'national' ? '中央'
    : c.band === 'province' ? (c.prov || '某省')
    : c.band === 'city' ? (c.city || '某市')
    : c.band === 'county' ? (c.county || '某县') : (c.town || '某镇');
  return place + '·' + ((c.org && c.org.top) || c.deptName || '') + '——' + c.title +
    (c.standing ? '（常委）' : '') + ' [lv' + c.lv + ' ' + c.kind + ']';
}

/* 检查一个现任：跑 60 局 promote+reuse，输出全部候选按头衔聚合的出现率 */
function audit(name, post, expect) {
  var runs = 60, tally = {}, tot = 0;
  for (var seed = 11000; seed < 11000 + runs; seed++) {
    var s = mkS(seed, post);
    ['promote', 'reuse'].forEach(function (t) {
      (OF.build(s, t) || []).forEach(function (c) {
        tot++;
        var place = c.band === 'national' ? '中央'
          : c.band === 'province' ? (c.prov || '?')
          : c.band === 'city' ? (c.city || '?')
          : c.band === 'county' ? (c.county || '?') : (c.town || '?');
        var samePlace = place === (post[post.band] || '');
        var k = c.title + (c.standing ? '（常委）' : '') + ' | lv' + c.lv + ' ' + c.kind +
          ' | ' + (samePlace ? '本地' : '异地');
        tally[k] = (tally[k] || 0) + 1;
      });
    });
  }
  console.log('\n== ' + name + '（候选 ' + tot + '）==');
  Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; }).forEach(function (k) {
    console.log('  ' + (tally[k] * 100 / tot).toFixed(1) + '%  ' + k);
  });
  if (expect) {
    var miss = expect.filter(function (e) {
      return !Object.keys(tally).some(function (k) { return k.indexOf(e) >= 0; });
    });
    if (miss.length) console.log('  ✗ 现实常规去向未出现：' + miss.join('；'));
    else console.log('  ✓ 现实常规去向均可达');
  }
}

/* —— 县级主线 —— */
audit('副县长(lv4,本地,入常)', {
  band: 'county', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.county + '人民政府', title: '副县长', kind: 'deputy', lv: 4, sys: 'gov',
  standing: true, line: 'gov'
}, ['县委常委', '副书记', '县长']);

audit('县委常委兼组织部长(lv4,本地)', {
  band: 'county', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.county + '委员会组织部', title: '部长', kind: 'chief', lv: 4, sys: 'party',
  standing: true, line: 'org'
}, ['副书记', '县长', '常务副县长']);

audit('县委副书记(lv5,本地)', {
  band: 'county', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.county + '委员会', title: '副书记', kind: 'chief', lv: 5, sys: 'party',
  standing: true, line: 'org'
}, ['县长', '县委书记']);

audit('县长(lv5,本地)', {
  band: 'county', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.county + '人民政府', title: '县长', kind: 'chief', lv: 5, sys: 'gov',
  standing: true, line: 'gov'
}, ['县委书记']);

audit('县委书记(lv5,本地)', {
  band: 'county', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.county + '委员会', title: '书记', kind: 'chief', lv: 5, sys: 'party',
  standing: true, line: 'org'
}, ['副市长', '市委常委', '副书记']);

/* —— 市级主线 —— */
audit('市委常委兼组织部长(lv6,本地)', {
  band: 'city', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.city + '委员会组织部', title: '部长', kind: 'chief', lv: 6, sys: 'party',
  standing: true, line: 'org'
}, ['市委副书记', '常务副市长', '市长']);

audit('市委副书记(lv7,本地)', {
  band: 'city', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.city + '委员会', title: '副书记', kind: 'chief', lv: 7, sys: 'party',
  standing: true, line: 'org'
}, ['市长']);

audit('市长(lv7,本地)', {
  band: 'city', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.city + '人民政府', title: '市长', kind: 'chief', lv: 7, sys: 'gov',
  standing: true, line: 'gov'
}, ['市委员会书记']);

audit('市住建局长(lv5,本地)', {
  band: 'city', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.city + '住房和城乡建设局', title: '局长', kind: 'chief', lv: 5, sys: 'gov',
  line: 'gov'
}, ['副市长']);

/* —— 省级与乡镇 —— */
audit('省厅副厅长(lv6,本地)', {
  band: 'province', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.prov + '住房和城乡建设厅', title: '副厅长', kind: 'deputy', lv: 6, sys: 'gov',
  line: 'gov'
}, ['厅长']);

audit('镇委员会书记(lv3,本地)', {
  band: 'town', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
  deptName: PLACE.town + '委员会', title: '书记', kind: 'chief', lv: 3, sys: 'party',
  standing: true, line: 'org'
}, ['副县长']);
