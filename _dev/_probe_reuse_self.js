/* ============================================================================
 * _dev/_probe_reuse_self.js —— 重用池出现当前岗诊断（2026-11-18 截图）
 * 玩家：青坪镇委员会副书记 + 青坪镇人民政府组委会书记、镇长（镇长 chief）
 * 复用真实 OF.build(s,'reuse')，逐 seed 检查候选中是否有与现任完全同岗者，
 * 打印漏判候选的关键字段，定位 sameAsCur/isFakeR 漏判点。
 * 跑：node _dev/_probe_reuse_self.js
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

var ST = global.ST, OF = ST.svc.offers, PP = ST.svc.postpath;

function mkState(seed, post) {
  var s = ST.model.create(2038, {});
  s.seed = seed; s.name = '许亮和'; s.lv = post.lv;
  s.post = JSON.parse(JSON.stringify(post));
  s.postYears = 1;
  return s;
}

/* 截图同款：镇长（政府 chief，带委员会副书记身份） */
var TOWN_CHIEF = {
  band: 'town', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇',
  deptName: '青坪镇人民政府', title: '镇长', kind: 'chief', lv: 3, sys: 'gov',
  org: { top: '青坪镇人民政府', mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5
};
/* 对照：县委办主任（党委工作部门 chief） */
var COUNTY_OFFICE = {
  band: 'county', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇',
  deptName: '河东县委办公室', title: '主任', kind: 'chief', lv: 3, sys: 'party',
  org: { top: '县委办公室', mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5
};

/* 同岗判据用原始字段（PP.fullTitle 对候选裸对象现算失真） */
function sameCorePost(c, post) {
  if ((c.band || '') !== post.band) return false;
  if ((c.title || '') !== post.title) return false;
  if ((c.kind || '') !== post.kind) return false;
  if ((c.lv || 0) !== (post.lv || 0)) return false;
  var topC = (c.org && c.org.top) || c.deptName || '';
  var topP = post.deptName || (post.org && post.org.top) || '';
  if (topC !== topP) return false;
  var samePlace = c.prov === post.prov && c.city === post.city && c.county === post.county;
  if (post.band === 'town' || c.band === 'town') samePlace = samePlace && c.town === post.town;
  return samePlace;
}

/* 乡镇主官互斥判据（用户 2026-11-18）：镇委书记↔镇长同辖区同为 chief 视为同岗 */
function sameTownChief(c, post) {
  if (c.band !== 'town' && post.band !== 'town') return false;
  if ((c.kind || '') !== 'chief' || (post.kind || '') !== 'chief') return false;
  if ((c.lv || 0) !== (post.lv || 0)) return false;
  if (c.prov !== post.prov || c.city !== post.city || c.county !== post.county || c.town !== post.town) return false;
  var chiefOrg = /人民政府$|委员会$|党委$|工委$/;
  var topC = (c.org && c.org.top) || c.deptName || '';
  var topP = post.deptName || (post.org && post.org.top) || '';
  return chiefOrg.test(topC) && chiefOrg.test(topP);
}

var TOWN_PARTY = {
  band: 'town', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇',
  deptName: '青坪镇委员会', title: '书记', kind: 'chief', lv: 3, sys: 'party',
  org: { top: '青坪镇委员会', mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5
};
var scenarios = [
  { name: '镇长（截图同款）', post: TOWN_CHIEF },
  { name: '镇委书记（同班子互斥）', post: TOWN_PARTY },
  { name: '县委办主任', post: COUNTY_OFFICE }
];

var FAIL = 0;
scenarios.forEach(function (sc) {
  var hits = 0, total = 0, samples = [];
  for (var seed = 1; seed <= 300; seed++) {
    var s = mkState(seed * 7919, sc.post);
    var list = OF.build(s, 'reuse') || [];
    total += list.length;
    list.forEach(function (c) {
      if (sameCorePost(c, sc.post) || sameTownChief(c, sc.post)) {
        hits++;
        if (samples.length < 6) samples.push({
          seed: seed * 7919, tag: c.tag, title: c.title,
          band: c.band, kind: c.kind, lv: c.lv, standing: c.standing,
          top: (c.org && c.org.top) || '', deptName: c.deptName || ''
        });
      }
    });
  }
  console.log('\n【' + sc.name + '】300 局，重用池共 ' + total + ' 席，同岗命中 ' + hits + ' 次');
  samples.forEach(function (x) { console.log('  · ' + JSON.stringify(x)); });
  if (hits) { console.log('  !! 仍有同岗候选'); FAIL += hits; }
});
console.log('\n' + (FAIL ? ('FAIL: ' + FAIL + ' 次同岗') : 'OK: 全部场景无当前岗位候选'));
process.exit(FAIL ? 1 : 0);
