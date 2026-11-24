/* ============================================================================
 * _dev/_probe_reuse_self2.js —— 重用池同岗漏判全量扫描（2026-11-25 #304 延续）
 * 用户反馈：重用时有时把正在担任的岗位再出一遍。
 * _probe_reuse_self.js 只覆盖镇长/镇委书记/县委办主任三场景且全绿，
 * 本探针扩展岗位形态（政府正副职/常务、部门正副职、党委部门、法检监、
 * 人大、纪委、乡镇主副职），用**比 sameAsCur 更严**的同岗判据扫描，
 * 定位漏判点（候选 exec↔deputy 常务前缀差异、办公室/委员会类空串根等）。
 * 跑：node _dev/_probe_reuse_self2.js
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

/* 探针侧同岗判据（比 sameAsCur 严，抓漏判）：
 * 同地 + lv 相同 + title 去常务前缀后相同 + 机关同线。
 * kind 方向性：现任 exec（常务）而候选 deputy（普通副职）视为同岗（假调动）；
 * 现任 deputy 而候选 exec（升常务）视为真重用，不算同岗。 */
function sameCorePost(c, post) {
  var samePlace = c.prov === post.prov && c.city === post.city && c.county === post.county;
  if (post.band === 'town' || c.band === 'town') samePlace = samePlace && c.town === post.town;
  if (!samePlace) return false;
  if ((c.lv || 0) !== (post.lv || 0)) return false;
  var tC = String(c.title || '').replace(/^常务/, '');
  var tP = String(post.title || '').replace(/^常务/, '');
  if (tC !== tP) return false;
  /* kind 方向性：现任常务（exec）而候选普通副职（deputy）= 假调动 */
  if (post.kind === 'exec' && c.kind === 'deputy') return true;
  if ((c.kind || '') !== (post.kind || '')) return false;
  var topC = (c.org && c.org.top) || c.deptName || '';
  var topP = post.deptName || (post.org && post.org.top) || '';
  if (topC === topP) return true;
  /* 乡镇主官互斥 */
  if ((c.band === 'town' || post.band === 'town') && c.kind === 'chief' && post.kind === 'chief') {
    var chiefOrg = /人民政府$|委员会$|党委$|工委$/;
    if (chiefOrg.test(topC) && chiefOrg.test(topP)) return true;
  }
  var rC = OF.deptRoot(topC, c), rP = OF.deptRoot(topP, post);
  return OF.deptLineMatch(rC, rP);
}

/* 岗位场景：覆盖各 band × kind × sys 的典型岗 */
var PL = '河北省', CT = '安平市', CT2 = '河东县', TW = '青坪镇';
var scenarios = [
  /* 乡镇 */
  { name: '镇长', post: { band: 'town', prov: PL, city: CT, county: CT2, town: TW, deptName: '青坪镇人民政府', title: '镇长', kind: 'chief', lv: 3, sys: 'gov', org: { top: '青坪镇人民政府' }, standing: false } },
  { name: '镇委书记', post: { band: 'town', prov: PL, city: CT, county: CT2, town: TW, deptName: '青坪镇委员会', title: '书记', kind: 'chief', lv: 3, sys: 'party', org: { top: '青坪镇委员会' }, standing: false } },
  { name: '副镇长', post: { band: 'town', prov: PL, city: CT, county: CT2, town: TW, deptName: '青坪镇人民政府', title: '副镇长', kind: 'deputy', lv: 2, sys: 'gov', org: { top: '青坪镇人民政府' }, standing: false } },
  { name: '镇委副书记', post: { band: 'town', prov: PL, city: CT, county: CT2, town: TW, deptName: '青坪镇委员会', title: '副书记', kind: 'deputy', lv: 2, sys: 'party', org: { top: '青坪镇委员会' }, standing: false } },
  /* 县级政府正副职 */
  { name: '县长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县人民政府', title: '县长', kind: 'chief', lv: 4, sys: 'gov', org: { top: '河东县人民政府' }, standing: false } },
  { name: '副县长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县人民政府', title: '副县长', kind: 'deputy', lv: 4, sys: 'gov', org: { top: '河东县人民政府' }, standing: false } },
  { name: '常务副县长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县人民政府', title: '常务副县长', kind: 'exec', lv: 4, sys: 'gov', org: { top: '河东县人民政府' }, standing: false } },
  { name: '副市长', post: { band: 'city', prov: PL, city: CT, county: CT2, deptName: '安平市人民政府', title: '副市长', kind: 'deputy', lv: 6, sys: 'gov', org: { top: '安平市人民政府' }, standing: false } },
  { name: '常务副市长', post: { band: 'city', prov: PL, city: CT, county: CT2, deptName: '安平市人民政府', title: '常务副市长', kind: 'exec', lv: 6, sys: 'gov', org: { top: '安平市人民政府' }, standing: false } },
  /* 县级部门正副职 */
  { name: '县财政局局长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县财政局', title: '局长', kind: 'chief', lv: 3, sys: 'gov', org: { top: '河东县财政局' }, standing: false } },
  { name: '县财政局副局长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县财政局', title: '副局长', kind: 'deputy', lv: 3, sys: 'gov', org: { top: '河东县财政局' }, standing: false } },
  { name: '县发改委员会主任', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县发展改革委员会', title: '主任', kind: 'chief', lv: 3, sys: 'gov', org: { top: '河东县发展改革委员会' }, standing: false } },
  { name: '县发改委员会副主任', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县发展改革委员会', title: '副主任', kind: 'deputy', lv: 3, sys: 'gov', org: { top: '河东县发展改革委员会' }, standing: false } },
  /* 党委部门 */
  { name: '县委办公室主任', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县委办公室', title: '主任', kind: 'chief', lv: 3, sys: 'party', org: { top: '河东县委办公室' }, standing: false } },
  { name: '县委组织部部长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县委组织部', title: '部长', kind: 'chief', lv: 4, sys: 'party', org: { top: '河东县委组织部' }, standing: true } },
  { name: '县委宣传部部长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县委宣传部', title: '部长', kind: 'chief', lv: 4, sys: 'party', org: { top: '河东县委宣传部' }, standing: true } },
  /* 法检监 */
  { name: '县法院院长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县人民法院', title: '院长', kind: 'chief', lv: 4, sys: 'court', org: { top: '河东县人民法院' }, standing: false } },
  { name: '县检察院检察长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县人民检察院', title: '检察长', kind: 'chief', lv: 4, sys: 'procuratorate', org: { top: '河东县人民检察院' }, standing: false } },
  { name: '县监察长', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县监察院', title: '监察长', kind: 'chief', lv: 4, sys: 'supervisory', org: { top: '河东县监察院' }, standing: false } },
  /* 人大 */
  { name: '县人大常委会主任', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县民众代表大会常务委员会', title: '主任', kind: 'chief', lv: 4, sys: 'peoplecongress', org: { top: '河东县民众代表大会常务委员会' }, standing: false } },
  /* 纪委 */
  { name: '县纪委书记', post: { band: 'county', prov: PL, city: CT, county: CT2, town: TW, deptName: '河东县纪律检查委员会', title: '书记', kind: 'chief', lv: 4, sys: 'disc', org: { top: '河东县纪律检查委员会' }, standing: false } },
  /* 市级部门 */
  { name: '市财政局局长', post: { band: 'city', prov: PL, city: CT, county: CT2, deptName: '安平市财政局', title: '局长', kind: 'chief', lv: 5, sys: 'gov', org: { top: '安平市财政局' }, standing: false } },
  { name: '市委组织部部长', post: { band: 'city', prov: PL, city: CT, county: CT2, deptName: '安平市委组织部', title: '部长', kind: 'chief', lv: 6, sys: 'party', org: { top: '安平市委组织部' }, standing: true } },
  /* 省级 */
  { name: '省财政厅厅长', post: { band: 'province', prov: PL, city: CT, county: CT2, deptName: '河北省财政厅', title: '厅长', kind: 'chief', lv: 7, sys: 'gov', org: { top: '河北省财政厅' }, standing: false } },
  { name: '省发改委主任', post: { band: 'province', prov: PL, city: CT, county: CT2, deptName: '河北省发展改革委员会', title: '主任', kind: 'chief', lv: 7, sys: 'gov', org: { top: '河北省发展改革委员会' }, standing: false } },
  { name: '省纪委书记', post: { band: 'province', prov: PL, city: CT, county: CT2, deptName: '河北省纪律检查委员会', title: '书记', kind: 'chief', lv: 8, sys: 'disc', org: { top: '河北省纪律检查委员会' }, standing: false } }
];

var SEED_N = 200;
var FAIL = 0;
scenarios.forEach(function (sc) {
  var hits = 0, total = 0, samples = [];
  for (var seed = 1; seed <= SEED_N; seed++) {
    var s = mkState(seed * 7919, sc.post);
    var list = OF.build(s, 'reuse') || [];
    total += list.length;
    list.forEach(function (c) {
      if (sameCorePost(c, sc.post)) {
        hits++;
        if (samples.length < 5) samples.push({
          seed: seed * 7919, tag: c.tag, title: c.title, kind: c.kind, lv: c.lv,
          standing: c.standing, top: (c.org && c.org.top) || '', deptName: c.deptName || '',
          curKind: sc.post.kind, curTitle: sc.post.title
        });
      }
    });
  }
  var flag = hits ? '  !! 漏判' : '';
  console.log('【' + sc.name + '】' + SEED_N + ' 局，重用池 ' + total + ' 席，同岗命中 ' + hits + ' 次' + flag);
  samples.forEach(function (x) { console.log('    · ' + JSON.stringify(x)); });
  if (hits) FAIL += hits;
});
console.log('\n' + (FAIL ? ('FAIL: ' + FAIL + ' 次同岗漏判') : 'OK: 全部场景无当前岗位候选'));
process.exit(FAIL ? 1 : 0);
