/* m20348 四项验收：部门全称不叠「市」/ 内设负责人不进组委会 /
 * 中央不写风土且地方风土以辖区名起头 / 晋升候选必含「内部晋升」（大体系不变） */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending',
  'asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'template', 'instantiate', 'pool', 'worldaxis', 'generate', 'project', 'apply', 'panel', 'perf', 'punish', 'salary', 'worldtree', 'postpath', 'entry', 'offers', 'appoint', 'family', 'asset', 'expense'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
['gov', 'gov-inner', 'dev', 'fin', 'pub', 'edu', 'dept', 'gov-more', 'dev-more', 'fin-more', 'pub-more', 'derive', 'thin-more', 'thin-more2', 'thin-more3', 'thin-more4', 'thin-more5', 'web-more', 'spec-gap', 'derive-more', 'link-chain-a', 'link-chain-b', 'link-chain-c', 'dept-more', 'crisis', 'trap'].forEach(function (n) { try { load('L5-content/lines/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');

var ST = global.ST, PP = ST.svc.postpath, E = ST.rt.engine, OF = ST.svc.offers, AP = ST.svc.appoint;
var OK = 0, BAD = 0;
function check(name, cond, extra) { if (cond) OK++; else { BAD++; console.log('FAIL ' + name + (extra ? ('  : ' + extra) : '')); } }

var base = { post: { band: 'city', prov: '岳湾省', city: '随云市', county: '随云县', town: '' }, seed: 7 };

/* ---- A. 部门全称（m20348：市市监督管理局 → 随云市市场监督管理局） ---- */
(function testDeptFull() {
  var cityFull = PP.deptFull(base, '市市场监督管理局', 'city');
  var countyFull = PP.deptFull(base, '县市场监督管理局', 'county');
  var national = PP.deptFull(base, '国家发展改革委', 'national');
  var idem = PP.deptFull(base, '随云市市场监督管理局', 'city');
  var provFull = PP.deptFull(base, '省发展和改革委员会', 'province');
  console.log('  市级: ' + cityFull + ' | 县级: ' + countyFull + ' | 省级: ' + provFull + ' | 中央: ' + national);
  check('A1 市级全称无叠市', cityFull === '随云市市场监督管理局', cityFull);
  check('A2 县级全称', countyFull === '随云县市场监督管理局', countyFull);
  check('A3 省级全称', /岳湾省发展和改革委员会/.test(provFull), provFull);
  check('A4 中央原样', national === '国家发展改革委', national);
  check('A5 幂等', idem === '随云市市场监督管理局', idem);

  /* 任命文书（m20348 图2）：E1 措辞里的部门名同样不能叠市 */
  var s2 = E.newRun(20261101);
  s2.lv = 2;
  s2.post = { band: 'city', kind: 'inner', title: '科长', deptName: '市市场监督管理局', sys: 'gov',
    prov: '岳湾省', city: '随云市', county: '随云县', town: '', org: { top: '市市场监督管理局', mid: '食品经营科', sec: '', sub: '' } };
  var pack = null;
  try { pack = AP.build(s2, { fromRank: 2, toRank: 2, oldTitle: '副科长', newTitle: '科长', type: 'E1' }); } catch (e) { pack = null; }
  var packTxt = pack ? JSON.stringify(pack) : '';
  check('A6 任命文书无叠「市」', packTxt.indexOf('市市市场') < 0 && packTxt.indexOf('县县市场') < 0, packTxt.substring(0, 200));
})();

/* ---- B. 内设负责人（科长/处长/股长）不进本级组委会（m20331） ---- */
(function testBoardRank() {
  function rolesOf(kind, title, band, lv) {
    var st = JSON.parse(JSON.stringify({ seed: 424242, post: {}, lv: lv || 2, date: { y: 2027, m: 3 } }));
    st.post = { band: band, kind: kind, title: title, sys: 'gov', prov: '岳湾省', city: '随云市', county: '随云县', town: '',
      org: { top: '随云市民政局', mid: '办公室', sec: '', sub: '' }, deptName: '随云市民政局', line: 'fin', core: 0.5, circle: 0.5, depth: 2 };
    return PP.roles(st);
  }
  var rInner = rolesOf('inner', '科长', 'city', 2);
  var rChief = rolesOf('chief', '局长', 'city', 5);
  var rExec = rolesOf('exec', '副局长', 'city', 5);
  var rDep = rolesOf('deputy', '副局长', 'city', 5);
  console.log('  科长 board: ' + rInner.board + ' | 局长 board: ' + rChief.board + ' | 常务副: ' + rExec.board + ' | 副职: ' + rDep.board);
  check('B1 科长不进组委会', !rInner.board, String(rInner.board));
  /* v0.55（m23458）：组委会职务统一「书记/副书记/成员」，旧「主任/副主任/委员」写法废除 */
  check('B2 正职任组委会书记', /组委会书记$/.test(rChief.board || ''), String(rChief.board));
  check('B3 常务副职任副书记', /组委会副书记$/.test(rExec.board || ''), String(rExec.board));
  check('B4 副职任成员', /组委会成员$/.test(rDep.board || ''), String(rDep.board));
})();

/* ---- C. 风土：中央不写；地方以辖区名起头（m20325） ---- */
(function testFlavor() {
  var s = E.newRun(20261031);
  var national = { post: { band: 'national', kind: 'inner', title: '处长', deptName: '国家发展改革委固定资产投资司' }, seed: s.seed, worldAxis: s.worldAxis, date: { y: 2027, m: 1 } };
  var county = { post: { band: 'county', kind: 'inner', title: '科员', deptName: '随云县民政局', county: '随云县', city: '随云市', prov: '岳湾省', town: '' }, seed: s.seed, worldAxis: s.worldAxis, date: { y: 2027, m: 1 } };
  var province = { post: { band: 'province', kind: 'inner', title: '处长', deptName: '岳湾省发展和改革委员会', prov: '岳湾省', city: '随云市', county: '', town: '' }, seed: s.seed, worldAxis: s.worldAxis, date: { y: 2027, m: 1 } };
  var fn = PP.placeFlavor(national), fc = PP.placeFlavor(county), fp = PP.placeFlavor(province);
  console.log('  中央: 「' + fn + '」');
  console.log('  县级: ' + fc);
  console.log('  省级: ' + fp);
  check('C1 中央无风土', fn === '', fn);
  check('C2 县级以县名起头', /^随云县/.test(fc), fc);
  check('C3 县级含地处', /地处/.test(fc), fc);
  check('C4 省级以省名起头', /^岳湾省/.test(fp), fp);
  var sCity = { post: { band: 'city', kind: 'inner', title: '科长', deptName: '随云市市场监督管理局', city: '随云市', prov: '岳湾省', county: '随云县', town: '' }, seed: s.seed, worldAxis: s.worldAxis, date: { y: 2027, m: 1 } };
  var fcity = PP.placeFlavor(sCity);
  console.log('  市级: ' + fcity);
  check('C5 市级含市名', /随云市/.test(fcity), fcity);
})();

/* ---- D. 晋升候选必含「内部晋升」：同层级/同辖区/同机关（m20348） ---- */
(function testInternalPromote() {
  var bad = 0, noInternal = 0, deptMismatch = 0, bandMismatch = 0, total = 0;
  for (var i = 0; i < 40; i++) {
    var s = E.newRun(20261031 + i * 977);
    s.lv = 3; s.postYears = 4; s.age = 33; s.perf = s.perf || {}; s.perf.band = 'good';
    s.post = { band: 'county', kind: 'inner', title: '副局长', sys: 'gov', prov: '岳湾省', city: '随云市',
      county: '随云县', town: '', deptName: '随云县民政局', line: 'fin', core: 0.62, circle: 0.55, depth: 2,
      org: { top: '随云县民政局', mid: '办公室', sec: '', sub: '' } };
    var list = null;
    try { list = OF.build(s, 'promote'); } catch (e) { bad++; continue; }
    if (!list || !list.length) { bad++; continue; }
    total++;
    var own = null;
    for (var k = 0; k < list.length; k++) if (list[k] && list[k].internal) { own = list[k]; break; }
    if (!own) { noInternal++; continue; }
    if (own.band !== 'county') bandMismatch++;
    /* 2026-11-20 口径修正：目标是政府正副职（副县长）时，机关挂本级人民政府，
     * 不挂原业务局——用户实测「副县长@住建局」为硬伤。旧口径「同机关=民政局」
     * 已作废；同机关规则只对部门内部职务（局长→副局长等）成立。 */
    var wantDept = /^(?:常务)?(?:副县长|县长)$/.test(own.title || '')
      ? (own.county + '人民政府') : '随云县民政局';
    if ((own.deptName || '') !== wantDept) deptMismatch++;
  }
  console.log('  晋升样本 ' + total + ' 局：无内部晋升 ' + noInternal + '，层级不符 ' + bandMismatch + '，机关不符 ' + deptMismatch);
  check('D1 每局都有内部晋升候选', noInternal === 0, 'noInternal=' + noInternal);
  check('D2 内部晋升同层级', bandMismatch === 0, 'bandMismatch=' + bandMismatch);
  check('D3 内部晋升同机关（政府正副职挂本级政府）', deptMismatch === 0, 'deptMismatch=' + deptMismatch);
  check('D4 构建无异常', bad === 0, 'bad=' + bad);
})();

/* ---- E. 入职一致：岗位 ↔ 薪资锚 ↔ 引导语（用户 m20265） ---- */
(function testEntryConsistency() {
  var map = { town: 'town', county: 'county', city: 'city', province: 'province', national: 'ministry' };
  var badUnit = 0, badNarr = 0, badDept = 0, badRegion = 0, n = 0;
  for (var i = 0; i < 30; i++) {
    var s = E.newRun(20261201 + i * 131);
    n++;
    var band = (s.post && s.post.band) || 'county';
    if (!s.pay || s.pay.unitBand !== map[band]) badUnit++;
    if (!s.pay || ['T1', 'T2', 'T3'].indexOf(s.pay.region) < 0) badRegion++;
    var dn = (s.post && s.post.deptName) || '';
    if (/市市市场|县县市场|省省/.test(dn)) badDept++;
    /* 引导语（气泡）必须和卡片上的机关一致——重摇后也不能留旧岗 */
    var narr = s.narration || '';
    if (dn && narr.indexOf(dn) < 0) badNarr++;
  }
  console.log('  入职一致 ' + n + ' 局：薪资锚不符 ' + badUnit + '，引导语不符 ' + badNarr + '，部门叠字 ' + badDept);
  check('E1 薪资锚与单位层级一致', badUnit === 0, 'badUnit=' + badUnit);
  check('E2 引导语与岗位一致', badNarr === 0, 'badNarr=' + badNarr);
  check('E3 部门名无叠层级字', badDept === 0, 'badDept=' + badDept);
  check('E4 地区档合法', badRegion === 0, 'badRegion=' + badRegion);
})();

console.log('----------------------------');
console.log((BAD === 0 ? '全通过' : '失败项：' + BAD) + '（' + (OK + BAD) + ' 项）');
process.exit(BAD === 0 ? 0 : 1);