/* ============================================================================
 * _dev/_probe_reuse_chief.js —— #295 重用判定排查探针（2026-11-25）
 * 用户口径：不设副省级城市；核心红线——不得出现「市委书记重用去当市长」
 * 这类烂活。书记（党委主官）与市长（政府主官）同 band 同 lv 同为 chief，
 * 但机关不同（委员会 vs 人民政府），sameAsCur 不拦，重用池 gov 席照出「市长」。
 *
 * 本探针构造多层级「书记」现任（市/县/省），跑重用/轮岗池，扫描是否出现
 * 「同 band 同 lv 的政府主官（市长/县长/省长/镇长）」候选，量化复现。
 *
 * 跑：node _dev/_probe_reuse_chief.js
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

var ST = global.ST, OF = ST.svc.offers, PP = ST.svc.postpath, C = ST.cfg.posts;

var fails = 0, total = 0;
function fail(msg) { fails++; console.log('  ✗ ' + msg); }
function ok(msg) { console.log('  ✓ ' + msg); }

/* 政府主官头衔（GOV_CHIEF）：县长/市长/省长/总理/镇长 */
function isGovChief(t) { return C.GOV_CHIEF.test(String(t || '')); }

/* 构造「书记」现任：band/lv 按层级给，org.top 用委员会机关名 */
function mkSec(seed, band, lv, place) {
  var s = ST.model.create(seed, {});
  s.seed = seed; s.name = '许亮和'; s.lv = lv;
  var topMap = {
    province: place.prov + '委员会',
    city: place.city + '委员会',
    county: place.county + '委员会',
    town: place.town + '委员会'
  };
  s.post = {
    band: band, prov: place.prov, city: place.city, county: place.county, town: place.town,
    deptName: topMap[band], title: '书记', kind: 'chief', lv: lv, sys: 'party',
    org: { top: topMap[band], mid: '', sec: '', sub: '' },
    core: 1.0, circle: 1.0, line: 'org', standing: true
  };
  s.postYears = 2;
  return s;
}

var PLACE = { prov: '北原省', city: '临州市', county: '河东县', town: '青坪镇' };

/* 三级书记 × 重用/轮岗，多 seed 扫描「书记→同级政府主官」 */
var cases = [
  { name: '市委书记(lv6)', band: 'city', lv: 6 },
  { name: '县委书记(lv5)', band: 'county', lv: 5 },
  { name: '省委书记(lv8)', band: 'province', lv: 8 },
  { name: '镇委书记(lv4)', band: 'town', lv: 4 }
];

console.log('== #295 重用池「书记→同级政府主官」扫描 ==');
cases.forEach(function (cs) {
  var hitReuse = 0, hitRotate = 0, runs = 40;
  for (var seed = 1000; seed < 1000 + runs; seed++) {
    var s = mkSec(seed, cs.band, cs.lv, PLACE);
    ['reuse', 'rotate'].forEach(function (type) {
      var list = OF.build(s, type) || [];
      list.forEach(function (c) {
        /* 同 band 同 lv 的政府主官候选 = 书记平调去当市长/县长/省长/镇长 */
        if (c.band === cs.band && c.lv === cs.lv && isGovChief(c.title)) {
          if (type === 'reuse') hitReuse++;
          else hitRotate++;
        }
      });
    });
  }
  total++;
  var bad = (hitReuse + hitRotate) > 0;
  if (bad) fail(cs.name + '：重用 ' + hitReuse + ' 次 / 轮岗 ' + hitRotate + ' 次 出现「书记→同级政府主官」候选（' + runs + ' 局扫描）');
  else ok(cs.name + '：' + runs + ' 局重用/轮岗池均无「书记→同级政府主官」候选');
});

/* 反向对照：书记→上级政府主官（如市委书记→副省长）是否也被误拦——
 * 上级主官是晋升性质，本探针只查同 lv，不应误伤跨 lv 晋升路径。 */
console.log('== 反向对照：书记重用池其他 chief 岗是否仍正常出现 ==');
var s = mkSec(2040, 'city', 6, PLACE);
var list = OF.build(s, 'reuse') || [];
var chiefOther = list.filter(function (c) { return c.kind === 'chief' && !isGovChief(c.title); });
total++;
if (chiefOther.length) ok('市委书记重用池仍有非政府主官 chief 岗（' + chiefOther.length + ' 个，如 ' + chiefOther[0].title + '@' + chiefOther[0].org.top + '），未误伤其他重用路径');
else fail('市委书记重用池没有任何 chief 岗，修复可能过度拦截');

/* 顺带确认：政府口市长重用为书记（反向）不应被拦——书记是更核心的
 * 党委主官，市长→书记是正常重用路径，本次修复只拦「书记→政府主官」。
 * 多 seed 扫描，确认书记候选仍能稳定出现（非被误伤）。 */
console.log('== 反向对照：市长→书记（政府主官→党委主官）应放行 ==');
var s2hit = 0, s2runs = 40;
for (var sd = 3000; sd < 3000 + s2runs; sd++) {
  var s2 = ST.model.create(sd, {});
  s2.seed = sd; s2.name = '许亮和'; s2.lv = 6;
  s2.post = {
    band: 'city', prov: PLACE.prov, city: PLACE.city, county: PLACE.county, town: PLACE.town,
    deptName: PLACE.city + '人民政府', title: '市长', kind: 'chief', lv: 6, sys: 'gov',
    org: { top: PLACE.city + '人民政府', mid: '', sec: '', sub: '' },
    core: 1.0, circle: 1.0, line: 'gov', standing: true
  };
  s2.postYears = 2;
  var list2 = OF.build(s2, 'reuse') || [];
  list2.forEach(function (c) {
    if (c.kind === 'chief' && /^书记$/.test(String(c.title || ''))) s2hit++;
  });
}
total++;
if (s2hit > 0) ok('市长重用池 ' + s2runs + ' 局共出 ' + s2hit + ' 个书记候选，政府主官→党委主官路径未被误伤');
else fail('市长重用池 ' + s2runs + ' 局无书记候选，反向路径可能被误伤');

console.log('\n结果：' + (fails ? fails + ' 项失败' : '全部通过') + '（' + total + ' 组）');
process.exit(fails ? 1 : 0);
