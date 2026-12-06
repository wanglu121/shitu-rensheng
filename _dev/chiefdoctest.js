'use strict';
/* 政府组成部门正职任免文书回归（2026-11-16 用户对照《地方组织法》订正）：
 *  · 县/市政府组成部门正职（局长/委员会主任）任免权限 = 本级党委研究提名（A₁p）
 *    → 政府正职提请（B₂ 文内「根据××人民政府县长提请」）→ 本级民大常委会决定任命；
 *    不得出现「经××人民政府研究决定：任××局长」的政府自任文书（地方组织法
 *    第44条第14项：人大常委会根据县长提名决定秘书长、厅长、局长、委员会主任、科长任免）。
 *  · 「委员会」建制的正职称「主任」、副职称「副主任」，不套政府阶梯的「局长/厅长」。
 *  · 候选池回归：晋升/重用池里局长档岗位 kind 必须 = chief（不得再出现
 *    「kind=deputy 却顶局长头衔」的错配候选）。
 * 跑：node _dev/chiefdoctest.js
 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js',
 'L2-services/entry.js','L2-services/postpath.js','L2-services/offers.js','L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, OF = ST.svc.offers, AP = ST.svc.appoint, P = ST.cfg.posts;
var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  ✗ ' + name + (extra ? '  ← ' + extra : '')); }
  else console.log('  ✓ ' + name);
}

function mkState(seed, lv, title, kind) {
  var s = ST.model.create(2030, {});
  s.seed = seed; s.name = '韩正'; s.lv = lv;
  s.post = { band: 'county', prov: '北原省', city: '潮阳市', county: '随云县',
    deptName: '县财政局', title: title, kind: kind, lv: lv, sys: 'gov',
    org: { band: 'county', top: '县财政局', mid: '', sec: '', sub: '' }, depth: 1,
    core: 0.7, circle: 0.5 };
  s.postYears = 2;
  return s;
}
function snap(s) {
  var p = s.post;
  return { lv: p.lv, kind: p.kind, band: p.band, sys: p.sys, title: p.title,
    deptName: p.deptName, org: { band: p.band, top: p.deptName }, display: p.title,
    prov: p.prov, city: p.city, county: p.county };
}
/* 模拟 offers.apply 时序：先设新岗，再挂 prev，再 appointPack */
function docsFor(s, c, type) {
  var s2 = mkState(s.seed, c.lv, c.title, c.kind);
  s2.post.band = c.band || s2.post.band;
  if (c.org) s2.post.org = JSON.parse(JSON.stringify(c.org));
  s2.post.deptName = c.deptName || s2.post.deptName;
  s2.post.prov = c.prov || s2.post.prov; s2.post.city = c.city || s2.post.city;
  s2.post.county = c.county || s2.post.county;
  c.prev = snap(s);
  return AP.appointPack(s2, c, type);
}

console.log('—— 一、重用池：局长平级转任要害部门 ——');
var hitCmt = null, hitBureau = null, scanned = 0;
for (var seed = 1; seed <= 80 && !(hitCmt && hitBureau); seed++) {
  var s = mkState(seed * 7919, 4, '局长', 'chief');
  var list = OF.build(s, 'reuse') || [];
  list.forEach(function (c) {
    if (c.band !== 'county' || c.lv !== 4 || c.kind !== 'chief') return;
    var d = c.deptName || (c.org && c.org.top) || '';
    if (!hitCmt && /委员会$/.test(d) && P.postSys({ deptName: d, title: c.title }) === 'gov') hitCmt = { s: s, c: c };
    if (!hitBureau && /局$/.test(d) && c.title === '局长') hitBureau = { s: s, c: c };
    scanned++;
  });
}
ok('重用池存在正职候选（扫描 ' + scanned + ' 个）', scanned > 0);
if (hitCmt) {
  var c = hitCmt.c;
  ok('委员会正职称「主任」', c.title === '主任', c.title + ' @' + (c.org && c.org.top));
  var pk = docsFor(hitCmt.s, c, 'reuse');
  var types = pk.files.map(function (f) { return f.type; }).join('+');
  ok('委员会正职文书 = A1p+B2(+GB)，无 C 类', /^A1p\+B2/.test(types), types);
  var allBody = pk.files.map(function (f) { return String(f.body || ''); }).join('\n');
  ok('A₁p 写「提名」而非政府自任', /提名/.test(allBody));
  ok('B₂ 写「县长提请+人大常委会」', /县长提请/.test(allBody) && /民大常委会/.test(allBody));
  ok('全文无「经随云县人民政府研究决定」', !/经随云县人民政府研究决定/.test(allBody));
} else ok('未抽到委员会正职样本（跳过断言）', true);

if (hitBureau) {
  var pk2 = docsFor(hitBureau.s, hitBureau.c, 'reuse');
  var types2 = pk2.files.map(function (f) { return f.type; }).join('+');
  ok('局长文书 = A1p+B2(+GB)，无 C 类', /^A1p\+B2/.test(types2), types2);
} else ok('未抽到局长样本（跳过断言）', true);

console.log('—— 二、晋升池：副局长晋升局长档 ——');
var n3 = 0, badKind = 0, badTitle = 0;
for (var sd = 1; sd <= 120; sd++) {
  var s3 = mkState(sd * 104729, 3, '副局长', 'deputy');
  var l3 = OF.build(s3, 'promote') || [];
  l3.forEach(function (cc) {
    if (cc.band !== 'county' || cc.lv !== 4) return;
    n3++;
    var t = String(cc.title || '');
    var d = cc.deptName || (cc.org && cc.org.top) || '';
    var isGovCmt = /委员会$/.test(d) && P.postSys({ deptName: d, title: t }) === 'gov';
    if (t === '局长' && cc.kind !== 'chief') badKind++;
    if (isGovCmt && cc.kind === 'chief' && t !== '主任') badTitle++;
    if (t === '副局长') badKind++;   /* 晋升到局长档不应出现低一档副职名号 */
  });
}
ok('晋升池 county lv4 候选 ' + n3 + ' 个', n3 > 0);
ok('局长档候选全部 kind=chief 且无低档副职名号', badKind === 0, badKind + ' 个错配');
ok('政府序列委员会正职全部称「主任」', badTitle === 0, badTitle + ' 个未改');

console.log('—— 三、sequence 决策表锚点 ——');
var seqC = AP.sequence(mkState(1, 4, '局长', 'chief'),
  { kind: 'chief', lv: 4, sys: 'gov', title: '主任', display: '主任', band: 'county',
    deptName: '县发展改革委员会', org: { mid: '' } }, 'reuse');
ok('chief 县发改主任 → A1p+B2', seqC.seq.join('+') === 'A1p+B2', seqC.seq.join('+'));

console.log(bad === 0 ? '\n✅ 部门正职任免文书回归全部通过（' + total + ' 项）'
  : '\n❌ 失败 ' + bad + ' / ' + total + ' 项');
process.exit(bad === 0 ? 0 : 1);
