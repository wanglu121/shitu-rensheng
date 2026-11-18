/* ============================================================================
 * _dev/_probe_congress_concurrent.js —— 党委主官兼任民大常委会主任诊断
 * 用户 2026-11-19：地方委员会主官（省委/市委/县委/镇委书记）一般兼任本级
 * 民大常委会主任（现实：省委书记兼省人大常委会主任），检查实现链路。
 * 跑：node _dev/_probe_congress_concurrent.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });
var ST = global.ST, PP = ST.svc.postpath, AP = ST.svc.appoint;

var cases = [
  { band: 'town', title: '书记', dept: '青坪镇委员会', lv: 3, place: { town: '青坪镇', county: '河东县', city: '安平市', prov: '河北省' } },
  { band: 'county', title: '书记', dept: '河东县委员会', lv: 4, place: { town: '青坪镇', county: '河东县', city: '安平市', prov: '河北省' } },
  { band: 'city', title: '书记', dept: '安平市委员会', lv: 6, place: { town: '青坪镇', county: '河东县', city: '安平市', prov: '河北省' } },
  { band: 'province', title: '书记', dept: '河北省委员会', lv: 8, place: { town: '青坪镇', county: '河东县', city: '安平市', prov: '河北省' } },
  { band: 'national', title: '委员会中央主席', dept: '委员会中央', lv: 11, place: {} }
];
var FAIL = 0;
cases.forEach(function (c) {
  var s = ST.model.create(2040, {});
  s.seed = 7919; s.lv = c.lv;
  s.post = { band: c.band, title: c.title, deptName: c.dept, kind: 'chief', lv: c.lv, sys: 'party',
    org: { top: c.dept, mid: '', sec: '', sub: '' }, depth: 1 };
  for (var k in c.place) s.post[k] = c.place[k];
  var r = PP.roles(s);
  var full = PP.fullTitle(s);
  var ident = PP.identities(s);
  var brief = PP.heroTitle(s);
  var hasCongress = !!r.congress;
  var fullHas = /民大常委会主任/.test(full);
  var identHas = !!(ident.congress && /民大常委会主任/.test(ident.congress));
  var briefHas = /民大常委会主任/.test(brief);
  console.log('\n【' + c.band + '·' + c.title + '】');
  console.log('  roles.congress  : ' + (r.congress || '(无)'));
  console.log('  fullTitle       : ' + full);
  console.log('  heroTitle       : ' + brief);
  console.log('  identities      : ' + JSON.stringify(ident));
  console.log('  → congress算到=' + hasCongress + ' full含=' + fullHas + ' identities含=' + identHas + ' hero含=' + briefHas);
  if (c.band !== 'national') {
    if (!hasCongress) { console.log('  !! 未算出兼任'); FAIL++; }
    if (!fullHas) { console.log('  !! fullTitle 漏掉兼任（用户看不到的根因）'); FAIL++; }
    if (!identHas) { console.log('  !! identities 漏掉兼任'); FAIL++; }
    if (!briefHas) { console.log('  !! heroTitle 漏掉人大职务'); FAIL++; }
  }
  /* 用户 2026-11-19 口径：平级职务（书记/人大主任、中央主席/国家元首）
   * 并列表述即可，不写「兼任」「兼」字样——上兼下才显示。 */
  if (/兼任|兼/.test(full) || /兼任|兼/.test(brief)) {
    console.log('  !! 平级职务误写「兼」：' + full); FAIL++;
  }
});
console.log('\n' + (FAIL ? ('FAIL ' + FAIL) : 'OK: 全链路已实现'));
process.exit(FAIL ? 1 : 0);
