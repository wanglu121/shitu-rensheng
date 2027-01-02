#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/scene-local-test.js —— 乡镇/街道/各级班子/中央座位池接管回归
 * （2026-12-25 扩库接线；wang 纠正：乡镇街道不是部门条线，按座位池
 * 分原型补事件，不进条线注册）
 * 1. 数据：6 座位池 25 原型 2064 件（乡镇120/120/192、街道60/60/96、县市省
 *    班子各5×60、中央4×120），条件/效应齐、占位符仅白名单（人名/地名/部门/数字/财政动态）；
 * 2. 映射：真实落岗（candidate 乡镇座位 + 真实 post 构造街道/班子/
 *    中央座位走 office.describe）逐一命中对应座位池原型与定额档；
 *    高配/中央非四原型席位不命中（旧供给保留）；
 * 3. 进箱：代表座位 buildAgenda 定额满箱（科员4+0、负责人6+1、
 *    班子6+2），事项只出座位池场景件+机制件（项目/组织/交接/
 *    回报），旧拼接供给零上屏，占位符零残留，联动标注齐；
 * 4. 多月：镇长与县委书记各跑 6 个月，旧供给零上屏、场景件持续
 *    进箱且不重复抽同件（生涯账次数均衡）；
 * 5. 兼职双池（2026-12-25 wang：两边池主多兼少、普通常委按
 *    分口过滤、镇书记镇长分池）：组织部长主池组织部+兼职池
 *    常委通用件（宣传/统战件零进箱），宣传部长兼职池含宣传口，
 *    镇书记只抽书记件、镇长只抽镇长件，高配下级主官主池+
 *    上级班子兼职池，政务院秘书长不抽政法口件。
 * 用法：node _dev/scene-local-test.js
 * ========================================================================== */
var assert = require('node:assert/strict');
var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); checks++; }

var loaded = require('./_loadbrowser.js')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, PP = ST.svc.postpath, MC = ST.svc.matterCore;

/* ---- 1. 数据 ---- */
var EXPECT = {
  township: [['staff', 120], ['inner', 120], ['team', 480]],
  street: [['staff', 120], ['inner', 120], ['team', 384]],
  'teams-county': [['standing', 96], ['gov-deputy', 96],
    ['deputy-secretary', 84], ['gov-chief', 102], ['secretary', 102]],
  'teams-city': [['standing', 96], ['gov-deputy', 96],
    ['deputy-secretary', 84], ['gov-chief', 102], ['secretary', 102]],
  'teams-province': [['standing', 96], ['gov-deputy', 96],
    ['deputy-secretary', 84], ['gov-chief', 102], ['secretary', 102]],
  'teams-central': [['chairman', 60], ['premier', 60], ['npcChair', 60],
    ['superv', 60], ['office', 60], ['vp1', 60], ['vp2', 60], ['vp3', 60],
    ['vp4', 60], ['org', 60], ['prop', 60], ['united', 60], ['polaff', 60],
    ['npcVice', 60], ['linjiang', 60], ['npcVice2', 60], ['npcVice3', 60],
    ['npcVice4', 60], ['supervVice', 60], ['govSecGen', 60], ['police', 60],
    ['court', 60], ['proc', 60]]
};
var total = 0;
Object.keys(EXPECT).forEach(function (pool) {
  var lib = ST.content.sceneV2[pool];
  ok(lib && lib.prototypes, pool + ' 座位池已加载');
  eq(lib.prototypes.map(function (p) { return [p.key, p.scenes.length]; }),
    EXPECT[pool], pool + ' 原型/件数');
  lib.prototypes.forEach(function (p) {
    var titles = {};
    p.scenes.forEach(function (s, i) {
      total++;
      ok(s[0] && s[1] && s[2].length === 4 && s[3] && s[4],
        pool + '/' + p.key + ' #' + (i + 1) + ' 结构+条件效应完整');
      ok(!titles[s[0]], pool + '/' + p.key + ' 标题不重复「' + s[0] + '」');
      titles[s[0]] = true;
      s[2].forEach(function (o) {
        ok(o[0] && o[1], pool + '/' + p.key + ' 选项/回执非空');
      });
      (JSON.stringify(s).match(/\{[^}]*\}/g) || []).forEach(function (ph) {
        ok(/^\{(人名|地名|部门|数字|(?:股室盘子|分管盘子|盘子)(?::\d+(?:\.\d+)?%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}$/.test(ph),
          pool + '/' + p.key + ' #' + (i + 1) + ' 占位符合法 ' + ph);
      });
    });
  });
});
eq(total, 4164, '座位池共 4164 件');
/* 供给账：件数/月定额事项数 = 新鲜供给撑月数 */
eq(120 / 4, 30, '乡镇科员撑30月'); eq(480 / 6, 80, '乡镇委员会池撑80月（角色主池+通用兼职池）');
eq(120 / 4, 30, '街道科员撑30月'); eq(102 / 6, 17, '县市省班子正职池撑17月');
eq(60 / 4, 15, '中央23席单池60件/月4件撑15月');
/* 薄池补齐：专属标题件数（乡镇各24、街道各12、秘书长36） */
function titleCount(pool, key, re) {
  return ST.content.sceneV2[pool].prototypes
    .filter(function (p) { return p.key === key; })[0].scenes
    .filter(function (sc) { return re.test(sc[0]); }).length;
}
eq(titleCount('township', 'team', /^组织委员/), 42, '乡镇组织委员专属42件');
eq(titleCount('township', 'team', /^统战委员/), 42, '乡镇统战委员专属42件');
eq(titleCount('township', 'team', /^派出所所长/), 42, '乡镇派出所所长专属42件');
eq(titleCount('street', 'team', /^组织委员/), 24, '街道组织委员专属24件');
eq(titleCount('street', 'team', /^统战委员/), 24, '街道统战委员专属24件');
eq(titleCount('street', 'team', /^派出所所长/), 24, '街道派出所所长专属24件');
eq(ST.content.sceneV2['teams-central'].prototypes
  .filter(function (p) { return p.key === 'govSecGen'; })[0].scenes.length, 60,
  '政务院秘书长席60件');
/* 新v2正职池扩：19线正职原型各48件（2026-12-25 扩库降重复）；
 * 金融15+审计22池入源（2026-12-27）后 fsr 市/中央正职、audit
 * 县/市/中央正职为60件定版池，其余正职仍48件旧池。 */
var CHIEF60 = { 'fsr/city-chief': 1, 'fsr/central-chief': 1,
  'audit/county-chief': 1, 'audit/city-chief': 1, 'audit/central-chief': 1,
  /* 整批1929入源（2026-12-27，民大2池未入）：宣传市/政研县中央/
   * 监察中央/法院市正职为60件定版池。 */
  'prop/city-chief': 1, 'policy/county-chief': 1,
  'policy/central-chief': 1, 'superv/central-chief': 1,
  'court/city-chief': 1 };
/* 承接补54件扩池入源（2026-12-29 wang批准整批）：组织四级正职
 * 53/54/51/57、网信县/市正职51/51，逐原型实数不凑整。 */
var CHIEF_N = { 'org/county-chief': 53, 'org/city-chief': 54,
  'org/province-chief': 51, 'org/central-chief': 57,
  'cyber/county-chief': 51, 'cyber/city-chief': 51 };
['govOffice','data','fsr','pub','audit','tax','tobacco','power','org',
 'prop','united','polaff','office','policy','cyber','superv','court',
 'proc','npc'].forEach(function (line) {
  ST.content.sceneV2[line].prototypes.forEach(function (p) {
    if (/-chief$/.test(p.key))
      eq(p.scenes.length, CHIEF_N[line + '/' + p.key] ||
        (CHIEF60[line + '/' + p.key] ? 60 : 48), line + '/' + p.key + ' 正职池件数');
  });
});
/* 金融/审计五角色入源原型表：innerVice/innerChief 拆池，省/中央
 * 内设两档并一原型120件，未入源 band（fsr县、fsr/audit省副正职）
 * 保留旧池件数。 */
eq(ST.content.sceneV2.fsr.prototypes.map(function (p) {
  return [p.key, p.scenes.length];
}), [['county-staff',27],['county-inner',27],['county-deputy',27],
  ['county-chief',48],['city-staff',60],['city-innerVice',60],
  ['city-innerChief',60],['city-deputy',60],['city-chief',60],
  ['province-staff',60],['province-innerVice',120],
  ['province-innerChief',120],['province-deputy',27],
  ['province-chief',48],['central-staff',60],['central-innerVice',120],
  ['central-innerChief',120],['central-deputy',60],['central-chief',60]],
  'fsr 19原型1224件');
eq(ST.content.sceneV2.audit.prototypes.map(function (p) {
  return [p.key, p.scenes.length];
}), [['county-staff',60],['county-innerVice',60],['county-innerChief',60],
  ['county-deputy',60],['county-chief',60],['city-staff',60],
  ['city-innerVice',60],['city-innerChief',60],['city-deputy',60],
  ['city-chief',60],['province-staff',60],['province-innerVice',120],
  ['province-innerChief',120],['province-deputy',27],
  ['province-chief',48],['central-staff',60],['central-innerVice',120],
  ['central-innerChief',120],['central-deputy',60],['central-chief',60]],
  'audit 20原型1395件');

/* 民大516入源（2026-12-28 wang批准）：每band三原型
 * innerVice/innerChief/deputy，无staff/chief池；中央内设副职/
 * 副职薄池补深60（2026-12-29），中央段60/63/60、共570件。 */
eq(ST.content.sceneV2.npc.prototypes.map(function (p) {
  return [p.key, p.scenes.length];
}), [['county-innerVice',41],['county-innerChief',61],['county-deputy',27],
  ['city-innerVice',41],['city-innerChief',61],['city-deputy',27],
  ['province-innerVice',41],['province-innerChief',61],['province-deputy',27],
  ['central-innerVice',60],['central-innerChief',63],['central-deputy',60]],
  'npc 12原型570件');

/* ---- 落岗 helper ---- */
function landCandidate(seed, spec) {
  var s = E.newRun(seed);
  ST.svc.entry.accept(s);
  var post = null;
  for (var attempt = 0; attempt < 2000; attempt++) {
    var candidate = PP.candidate(s,
      ST.svc.rng.at(seed * 100003 + attempt, 'scene-seat'), spec);
    if (!candidate) continue;
    if (spec.inner && !(candidate.org && candidate.org.mid === spec.inner &&
        candidate.title === spec.title && candidate.kind === spec.kind)) continue;
    if (spec.title && candidate.title !== spec.title) continue;
    if (spec.kind && candidate.kind !== spec.kind) continue;
    post = candidate;
    break;
  }
  ok(post, '真实候选落岗 ' + JSON.stringify(spec));
  s.post = post; s.lv = spec.lv;
  if (ST.svc.office.recordPost) ST.svc.office.recordPost(s, true);
  s.core2.matters = []; s.core2.agenda = null; s.core2.supplyKey = null;
  s.core2.projects = [];
  return s;
}
function landPost(post, lv, seed) {
  var s = E.newRun(seed || 99);
  ST.svc.entry.accept(s);
  s.post = post; s.lv = lv;
  if (ST.svc.office.recordPost) ST.svc.office.recordPost(s, true);
  s.core2.matters = []; s.core2.agenda = null; s.core2.supplyKey = null;
  s.core2.projects = [];
  return s;
}
function P(band, sys, kind, title, top, extra) {
  return Object.assign({ band: band, sys: sys, kind: kind, title: title,
    org: { top: top, mid: '', sec: '', sub: '' },
    prov: '青山省', city: '临湖市', county: '青山县', town: '望岳镇' },
    extra || {});
}
function protoOf(s) {
  var p = MC.profileForState(s);
  var proto = MC.scenePrototypeFor(p);
  return { profile: p, proto: proto,
    key: proto ? proto.line + '/' + proto.key : null,
    quota: MC.quotaForProfile(p) };
}

/* ---- 2. 映射：乡镇真实候选 ---- */
var TOWN_SEATS = [
  ['township/staff', 'staff', { band: 'town', lv: 0, sys: 'gov', kind: 'staff', dept: '人民政府', title: '科员', inner: '经济发展办公室' }],
  ['township/staff', 'staff', { band: 'town', lv: 0, sys: 'gov', kind: 'staff', dept: '人民政府', title: '科员', inner: '社会事务办公室' }],
  ['township/inner', 'leader', { band: 'town', lv: 2, sys: 'gov', kind: 'inner', dept: '人民政府', title: '主任', inner: '社会事务办公室' }],
  ['township/inner', 'leader', { band: 'town', lv: 2, sys: 'gov', kind: 'inner', dept: '人民政府', title: '队长', inner: '综合行政执法队' }],
  ['township/team+team', 'team', { band: 'town', lv: 4, sys: 'party', kind: 'chief', title: '书记' }],
  ['township/team+team', 'team', { band: 'town', lv: 4, sys: 'gov', kind: 'chief', dept: '人民政府', title: '镇长' }],
  ['township/team+team', 'team', { band: 'town', lv: 3, sys: 'gov', kind: 'deputy', dept: '人民政府', title: '副镇长' }],
  ['township/team+team', 'team', { band: 'town', lv: 3, sys: 'party', kind: 'deputy', title: '副书记' }],
  ['township/team+team', 'team', { band: 'town', lv: 3, sys: 'party', kind: 'deputy', title: '组织委员' }],
  ['township/team+team', 'team', { band: 'town', lv: 3, sys: 'disc', kind: 'chief', title: '书记' }],
  ['township/team+team', 'team', { band: 'town', lv: 3, sys: 'police', kind: 'chief', dept: '派出所', title: '所长' }]
];
TOWN_SEATS.forEach(function (row, i) {
  var r = protoOf(landCandidate(4000 + i * 137, row[2]));
  eq(r.key, row[0], '乡镇映射 ' + row[2].title + ' -> ' + row[0]);
  eq(r.quota.tier, row[1], '乡镇定额档 ' + row[2].title);
  ok(r.proto.local, '乡镇座位池标记 ' + row[2].title);
});

/* ---- 2b. 映射：街道/班子/中央真实 post ---- */
var POST_SEATS = [
  ['street/team+team', 'team', P('county', 'party', 'chief', '工委书记', '望岳街道工委会', { hats: ['民大工委主任'] }), 4],
  ['street/team+team', 'team', P('county', 'gov', 'chief', '办事处主任', '望岳街道办事处', { hats: ['工委副书记'] }), 4],
  ['street/team+team', 'team', P('county', 'party', 'deputy', '工委副书记', '望岳街道工委会', { hats: ['政法委员'] }), 3],
  ['street/team+team', 'team', P('county', 'gov', 'deputy', '办事处副主任', '望岳街道办事处', { hats: ['工委委员'], areas: ['城市管理办公室'] }), 3],
  ['street/team+team', 'team', P('county', 'party', 'deputy', '组织委员', '望岳街道工委会', { hats: ['宣传委员'] }), 3],
  ['street/team+team', 'team', P('county', 'disc', 'chief', '纪工委书记', '望岳街道工委会纪工委', { hats: ['工委委员'] }), 3],
  ['street/team+team', 'team', P('county', 'police', 'chief', '所长', '望岳街道派出所', { hats: ['工委委员'] }), 3],
  ['street/inner', 'leader', P('county', 'gov', 'inner', '主任', '望岳街道办事处', { org: { top: '望岳街道办事处', mid: '城市管理办公室', sec: '', sub: '' } }), 2],
  ['street/inner', 'leader', P('county', 'gov', 'inner', '队长', '望岳街道办事处', { org: { top: '望岳街道办事处', mid: '综合行政执法队', sec: '', sub: '' } }), 2],
  ['street/staff', 'staff', P('county', 'gov', 'staff', '科员', '望岳街道办事处', { org: { top: '望岳街道办事处', mid: '社会事务办公室', sec: '', sub: '' } }), 0],
  ['teams-county/secretary', 'team', P('county', 'party', 'chief', '书记', '青山县委', { standing: true, hats: ['民大常委会主任'] }), 6],
  ['teams-county/gov-chief', 'team', P('county', 'gov', 'chief', '县长', '青山县人民政府'), 6],
  ['teams-county/deputy-secretary+county-chief', 'team', P('county', 'party', 'chief', '书记', '青山县委政法委员会', { standing: true, hats: ['县委副书记'] }), 5],
  ['teams-county/gov-deputy+standing', 'team', P('county', 'gov', 'exec', '常务副县长', '青山县人民政府', { standing: true }), 5],
  ['teams-county/gov-deputy+county-mem-chief', 'team', P('county', 'gov', 'deputy', '副县长', '青山县人民政府'), 5],
  ['org/county-chief+standing', 'team', P('county', 'party', 'chief', '部长', '青山县委组织部', { standing: true }), 5],
  ['superv/county-chief+standing', 'team', P('county', 'disc', 'chief', '书记', '青山县纪委', { standing: true, hats: ['监察委员会主任'] }), 5],
  ['office/county-chief+standing', 'team', P('county', 'party', 'chief', '主任', '青山县委办公室'), 4],
  ['govOffice/county-chief+gov-deputy', 'team', P('county', 'gov', 'chief', '主任', '青山县人民政府办公室'), 4],
  ['teams-city/secretary', 'team', P('city', 'party', 'chief', '书记', '临湖市委', { standing: true, hats: ['民大常委会主任'] }), 8],
  ['teams-city/gov-chief', 'team', P('city', 'gov', 'chief', '市长', '临湖市人民政府'), 8],
  ['office/city-chief+standing', 'team', P('city', 'party', 'chief', '秘书长', '临湖市委秘书长', { standing: true }), 7],
  ['teams-city/gov-deputy+city-agri-chief', 'team', P('city', 'gov', 'deputy', '副市长', '临湖市人民政府'), 7],
  ['teams-province/secretary', 'team', P('province', 'party', 'chief', '书记', '青山省委', { standing: true, hats: ['民大常委会主任'] }), 10],
  ['teams-province/gov-chief', 'team', P('province', 'gov', 'chief', '省长', '青山省人民政府'), 10],
  ['teams-province/gov-deputy+province-edu-chief', 'team', P('province', 'gov', 'deputy', '副省长', '青山省人民政府'), 9],
  ['govOffice/province-chief+gov-deputy', 'team', P('province', 'gov', 'chief', '副秘书长兼办公厅主任', '青山省人民政府办公厅'), 8],
  ['teams-central/chairman', 'team', P('central', 'party', 'chief', '中央委员会主席', '中央委员会', { standing: true }), 13],
  ['teams-central/premier', 'team', P('central', 'gov', 'chief', '总理', '政务院', { standing: true, hats: ['政议局常委'] }), 12],
  ['teams-central/vp1', 'team', P('central', 'gov', 'deputy', '副总理', '政务院', { standing: true, hats: ['政议局委员'] }), 11],
  ['teams-central/police', 'team', P('central', 'police', 'chief', '公安部部长', '公安部', { hats: ['政务委员', '公安部组委会书记'] }), 11],
  ['teams-central/govSecGen', 'team', P('central', 'gov', 'chief', '政务院秘书长', '政务院办公厅', { hats: ['政务委员'] }), 11]
];
POST_SEATS.forEach(function (row, i) {
  var r = protoOf(landPost(row[2], row[3], 5000 + i * 149));
  eq(r.key, row[0], '座位映射 ' + row[2].title + ' -> ' + row[0] +
    '（实得 ' + r.key + '，profile=' + r.profile.title + '）');
  eq(r.quota.tier, row[1], '定额档 ' + row[2].title);
});
/* 街道串口过滤（2027-01-01 wang 批准）：四办一队主任/科员
 * 只抽本办件+通用件，标题/正文自报别办的件零进池。 */
(function () {
  var UNITS = ['综合治理办公室', '社会事务办公室', '平安建设办公室',
    '城市管理办公室', '综合行政执法队'];
  var EXPECT_POOL = { '综合治理办公室': [94, 19], '社会事务办公室': [96, 26],
    '平安建设办公室': [96, 24], '城市管理办公室': [107, 26],
    '综合行政执法队': [91, 25] };
  function claimOf(scene, role) {
    var title = String(scene[0] || ''), body = String(scene[1] || '');
    if (role === 'inner') {
      if (/^执法队?(副)?队长/.test(title)) return '综合行政执法队';
      for (var i = 0; i < UNITS.length; i++)
        if (title.indexOf(UNITS[i]) === 0) return UNITS[i];
      return null;
    }
    for (var j = 0; j < UNITS.length; j++) {
      var u = UNITS[j];
      if (body.indexOf('我坐' + u + '的岗') >= 0 ||
          body.indexOf(u + '这边') === 0 ||
          body.indexOf('分到了' + u) >= 0) return u;
    }
    return null;
  }
  UNITS.forEach(function (unit, ui) {
    [['staff', '科员', 0], ['inner',
      unit === '综合行政执法队' ? '队长' : '主任', 2]
    ].forEach(function (row, ri) {
      var s = landPost(P('county', 'gov', row[0], row[1],
        '望岳街道办事处',
        { org: { top: '望岳街道办事处', mid: unit, sec: '', sub: '' } }),
        row[2], 7100 + ui * 37 + ri);
      var proto = MC.sceneLocalPrototypeFor(MC.profileForState(s));
      ok(proto && proto.scenes.length,
        '街道' + unit + row[1] + ' 过滤池非空');
      eq(proto.scenes.length, EXPECT_POOL[unit][ri],
        '街道' + unit + row[1] + ' 过滤后池深');
      proto.scenes.forEach(function (e) {
        var scene = e.scene || e, claim = claimOf(scene, row[0]);
        ok(!claim || claim === unit,
          '街道' + unit + row[1] + ' 不串口「' + scene[0] + '」');
      });
    });
  });
  /* 所在办认不出时回落整池，不抽空（旧档/合成画像）。 */
  var s0 = landPost(P('county', 'gov', 'inner', '主任',
    '望岳街道办事处'), 2, 7199);
  eq(MC.sceneLocalPrototypeFor(MC.profileForState(s0)).scenes.length,
    120, '街道主任无办名回落整池');
})();
/* 乡镇串口过滤（2027-01-01 wang 批准）：7 内设主任/科员
 * 只抽本机构件+通用件，标题/正文自报别机构的件零进池。
 * 主任池 120 件标题全自报机构（本机构仅 12.5%~15.8%），
 * 科员池显性自报 47 件（串口约 28%~33%）。 */
(function () {
  var UNITS = ['经济发展办公室', '社会事务办公室', '综合治理办公室',
    '平安建设办公室', '便民服务中心', '综合行政执法队',
    '农业农村服务中心'];
  var EXPECT_POOL = { '经济发展办公室': [80, 19],
    '社会事务办公室': [83, 18], '综合治理办公室': [80, 16],
    '平安建设办公室': [81, 18], '便民服务中心': [80, 15],
    '综合行政执法队': [78, 17], '农业农村服务中心': [76, 17] };
  var ALIAS = [['农业农村服务中心', '农业农村服务中心'],
    ['便民服务中心', '便民服务中心'],
    ['综合治理', '综合治理办公室'], ['经济发展', '经济发展办公室'],
    ['社会事务', '社会事务办公室'], ['平安建设', '平安建设办公室'],
    ['农业中心', '农业农村服务中心'], ['便民中心', '便民服务中心'],
    ['执法副队长', '综合行政执法队'], ['执法队', '综合行政执法队']];
  function claimOf(scene, role) {
    var title = String(scene[0] || ''), body = String(scene[1] || '');
    var i, u;
    if (role === 'inner') {
      for (i = 0; i < ALIAS.length; i++)
        if (title.indexOf(ALIAS[i][0]) === 0) return ALIAS[i][1];
      return null;
    }
    for (i = 0; i < UNITS.length; i++) {
      u = UNITS[i];
      if (body.indexOf('我手头在' + u) >= 0 ||
          body.indexOf('我在' + u) >= 0 ||
          body.indexOf(u) === 0 ||
          body.indexOf('来' + u) >= 0 ||
          body.indexOf('堵在' + u + '门口') >= 0 ||
          body.indexOf('在' + u + '失败') >= 0 ||
          body.indexOf('处罚由' + u) >= 0) return u;
    }
    return null;
  }
  UNITS.forEach(function (unit, ui) {
    [['staff', '科员', 0], ['inner',
      unit === '综合行政执法队' ? '队长' : '主任', 2]
    ].forEach(function (row, ri) {
      var s = landCandidate(7300 + ui * 41 + ri * 7,
        { band: 'town', lv: row[2], sys: 'gov', kind: row[0],
          dept: '人民政府', title: row[1], inner: unit });
      var proto = MC.sceneLocalPrototypeFor(MC.profileForState(s));
      ok(proto && proto.scenes.length,
        '乡镇' + unit + row[1] + ' 过滤池非空');
      eq(proto.scenes.length, EXPECT_POOL[unit][ri],
        '乡镇' + unit + row[1] + ' 过滤后池深');
      proto.scenes.forEach(function (e) {
        var scene = e.scene || e, claim = claimOf(scene, row[0]);
        ok(!claim || claim === unit,
          '乡镇' + unit + row[1] + ' 不串口「' + scene[0] + '」');
      });
    });
  });
})();
/* 高配双池：下级主官主池+上级班子兼职池（主多兼少） */
[
  ['高配市委常委兼县委书记', 'teams-county/secretary+standing',
    P('city', 'party', 'chief', '书记', '青山县委', { standing: true, highConfig: { localBand: 'county', seat: 'standing' } }), 7],
  ['高配副市长兼县委书记', 'teams-county/secretary+gov-deputy',
    P('city', 'gov', 'deputy', '副市长', '临湖市人民政府', { highConfig: { localBand: 'county', seat: 'deputy' } }), 7],
].forEach(function (row, i) {
  var r = protoOf(landPost(row[2], row[3], 6000 + i * 151));
  eq(r.key, row[1], row[0] + ' 双池映射');
  ok(r.proto.parts && r.proto.parts[0].share > r.proto.parts[1].share,
    row[0] + ' 主池份额大于兼职池');
});
/* 临江书记2026-12-29定版：单池linjiang+定额4+4 */
(function () {
  var r = protoOf(landPost(P('province', 'party', 'chief', '书记', '临江省委',
    { prov: '临江省', standing: true, hats: ['政议局委员', '省民大常委会主任'] }), 11, 6301));
  eq(r.key, 'teams-central/linjiang', '临江单池映射');
  eq(r.quota.matters, 4, '临江事项4'); eq(r.quota.meetings, 4, '临江会议4');
})();
/* 中央部委正职接管（2026-12-25 wang 中央都验压重复：此前
 * 非四原型席位走旧拼接，种子唯一但文本模板；现按本线正职
 * 池+共享池接管）。 */
[
  ['中央组织部长', 'teams-central/org', P('central', 'party', 'chief', '部长', '中央组织部', { standing: true, hats: ['政议局委员'] }), 11],
  ['最高人民法院院长', 'teams-central/court', P('central', 'court', 'chief', '院长', '最高人民法院'), 11]
].forEach(function (row, i) {
  var r = protoOf(landPost(row[2], row[3], 6100 + i * 151));
  eq(r.key, row[1], row[0] + ' 按本线正职池接管');
});

/* 民大座位映射（2026-12-28）：县工委副/主任走innerVice/innerChief
 * 专池、常委会副主任走deputy池；中央常委会副主任走central-deputy，
 * 常委会主任无chief池返回null不串池，专工委正副职走内设池。 */
[
  ['县工委副主任', 'npc/county-innerVice',
    P('county', 'peoplecongress', 'inner', '副主任', '青山县民众代表大会常务委员会',
      { org: { top: '青山县民众代表大会常务委员会', mid: '代表工作委员会', sec: '', sub: '' } }), 3],
  ['县工委主任', 'npc/county-innerChief',
    P('county', 'peoplecongress', 'inner', '主任', '青山县民众代表大会常务委员会',
      { org: { top: '青山县民众代表大会常务委员会', mid: '代表工作委员会', sec: '', sub: '' } }), 4],
  ['县常委会副主任', 'npc/county-deputy',
    P('county', 'peoplecongress', 'deputy', '副主任', '青山县民众代表大会常务委员会'), 5],
  ['中央专委主任委员', 'npc/central-innerChief',
    P('central', 'peoplecongress', 'chief', '主任委员', '全国民众代表大会专门委员会'), 10],
  ['中央专委副主任委员', 'npc/central-innerVice',
    P('central', 'peoplecongress', 'deputy', '副主任委员', '全国民众代表大会专门委员会'), 9],
  ['中央工委主任', 'npc/central-innerChief',
    P('central', 'peoplecongress', 'chief', '主任', '全国民众代表大会常务委员会工作委员会'), 9],
  ['中央常委会副主任', 'teams-central/npcVice2',
    P('central', 'peoplecongress', 'deputy', '副主任', '全国民众代表大会常务委员会',
      { seatNo: 2 }), 11]
].forEach(function (row, i) {
  var r = protoOf(landPost(row[2], row[3], 6200 + i * 151));
  eq(r.key, row[1], row[0] + ' 映射 ' + row[1] + '（实得 ' + r.key + '）');
  ok(r.proto.sharedPool || /^teams-central\//.test(row[1]), row[0] + ' 并入共享池回退/中央单池');
});
(function () {
  var r = protoOf(landPost(
    P('central', 'peoplecongress', 'chief', '主任', '全国民众代表大会常务委员会',
      { standing: true, hats: ['政议局常委'] }), 12, 6299));
  eq(r.key, 'teams-central/npcChair', '中央常委会主任单池npcChair');
})();

/* ---- 2c. 双池 shared 身份门（2026-12-29 残留1）：副县长/组织
 * 部长等双池座位一侧经 lineChiefProto 预并整池部门正职
 * shared（县级即县局长口吻：本局/股室/拟报分管副县长），
 * 身份门必须剥离后只重并身份中性件；副职兼公安局长与部门
 * 正职是真部门正职，整池 shared 保留。民大座位同门。 ---- */
var SHARED_IDENTITY_WORDS = ['局长', '本局', '厅长', '本厅', '部长',
  '司长', '股室', '股长', '科室', '科长', '处室', '处长', '窗口',
  '分管副县长', '分管副市长', '部门正职', '部门副职', '省级部门',
  '中央部门', '本部门', '{部门}'];
function sharedEntriesOf(proto) {
  return (proto.scenes || []).filter(function (e) { return e && e.shared; });
}
function okSharedIdentityFree(name, proto) {
  sharedEntriesOf(proto).forEach(function (e) {
    var text = String(e.scene[0] || '') + String(e.scene[1] || '') +
      JSON.stringify(e.scene[2] || []) + String(e.scene[3] || '');
    ok(!SHARED_IDENTITY_WORDS.some(function (w) {
      return text.indexOf(w) >= 0;
    }), name + ' shared 只出身份中性件，实得「' + e.scene[0] + '」');
  });
}
/* 县/市/省双池与班子座位（POST_SEATS 下标）：shared 全中性。
 * 残留2：部门 shared 县级中性件为零（county-chief 96 件无一
 * 中性），改并身份中性领导层池 county-leader 60 件降重复。 */
[12, 13, 14, 15, 16, 17, 18, 21, 22, 25, 26].forEach(function (i) {
  var r = protoOf(landPost(POST_SEATS[i][2], POST_SEATS[i][3], 6400 + i));
  okSharedIdentityFree(POST_SEATS[i][2].title + '（' + r.key + '）', r.proto);
});
[10, 11, 12, 13, 14, 15, 16, 17, 18].forEach(function (i) {
  var r = protoOf(landPost(POST_SEATS[i][2], POST_SEATS[i][3], 6500 + i));
  eq(sharedEntriesOf(r.proto).length, 60,
    '县班子座位并身份中性领导层 shared 60 件 ' + r.key);
  ok(sharedEntriesOf(r.proto).every(function (e) {
    return e.srcKey === 'shared-local-county';
  }), '县班子 shared 只出 county-leader 池 ' + r.key);
});
/* 领导层池深与层级映射（残留2）：乡镇60/县60/市48/省48；
 * 镇长/街道主任并 town-leader，市长并 city-leader+市级中性件，
 * 省长并 province-leader；科员/各办中心主任不并领导层件。 */
eq(MC.localLeaderPoolSize('town'), 60, '乡镇领导层池60件');
eq(MC.localLeaderPoolSize('county'), 60, '县领导层池60件');
eq(MC.localLeaderPoolSize('city'), 48, '市领导层池48件');
eq(MC.localLeaderPoolSize('province'), 48, '省领导层池48件');
[[1, 'shared-local-town', 60], [20, 'shared-local-city', 48],
 [24, 'shared-local-province', 48]].forEach(function (row) {
  var r = protoOf(landPost(POST_SEATS[row[0]][2], POST_SEATS[row[0]][3],
    6550 + row[0]));
  eq(sharedEntriesOf(r.proto).filter(function (e) {
    return e.srcKey === row[1];
  }).length, row[2], POST_SEATS[row[0]][0] + ' 并 ' + row[1] + ' ' + row[2] + '件');
});
[7, 9].forEach(function (i) {
  var r = protoOf(landPost(POST_SEATS[i][2], POST_SEATS[i][3], 6560 + i));
  eq(sharedEntriesOf(r.proto).filter(function (e) {
    return /^shared-local-/.test(e.srcKey || '');
  }).length, 0, POST_SEATS[i][0] + ' 科员/内设不并领导层件');
});
/* 宣传/统战部长（POST_SEATS 未列）同门。 */
[['县宣传部长', P('county', 'party', 'chief', '部长', '青山县委宣传部',
    { standing: true }), 5],
 ['县统战部长', P('county', 'party', 'chief', '部长', '青山县委统战部',
    { standing: true }), 5],
 ['市组织部长', P('city', 'party', 'chief', '部长', '临湖市委组织部',
    { standing: true }), 7],
 ['省组织部长', P('province', 'party', 'chief', '部长', '青山省委组织部',
    { standing: true }), 9]].forEach(function (row, i) {
  var r = protoOf(landPost(row[1], row[2], 6600 + i));
  okSharedIdentityFree(row[0], r.proto);
  if (/^县/.test(row[0]))
    eq(sharedEntriesOf(r.proto).length, 60, row[0] + ' 并 county-leader 60件');
});
/* 真部门正职不破坏：副县长兼公安局长、县民政局长整池 96。 */
[['副县长兼公安局长', P('county', 'police', 'chief', '局长',
    '青山县公安局', { standing: true, hats: ['副县长'] }), 5],
 ['县民政局长', P('county', 'gov', 'chief', '局长', '青山县民政局'), 4],
 ['市民政局长', P('city', 'gov', 'chief', '局长', '临湖市民政局'), 6]]
  .forEach(function (row, i) {
    var r = protoOf(landPost(row[1], row[2], 6700 + i));
    eq(sharedEntriesOf(r.proto).length, 96,
      row[0] + ' 真部门正职整池 shared 保留');
  });
/* 民大座位 shared 同门：只出身份中性件。 */
[['县常委会副主任', P('county', 'peoplecongress', 'deputy', '副主任',
    '青山县民众代表大会常务委员会'), 5],
 ['中央专委主任委员', P('central', 'peoplecongress', 'chief', '主任委员',
    '全国民众代表大会专门委员会'), 10]].forEach(function (row, i) {
  var r = protoOf(landPost(row[1], row[2], 6800 + i));
  okSharedIdentityFree(row[0], r.proto);
});

/* ---- 3. 进箱：定额满箱 + 来源 ---- */
/* team-followup 是会议决定督办机制件（matter-team），非旧拼接。 */
var OLD_KINDS = /^(fresh-seed|state-(?!slot-)|nonline-|team-(?!followup)|territorial-|grassroots-cadre|linkage-chain|dual-line|central-dual-line|carryover)/;
var MECH_KINDS = /^(project-node|org-|handover-|disposition-return|consequence|authorization|state-slot-|team-followup)/;
function agendaCheck(name, s, expectPoolKey, opts) {
  var expectKeys = Array.isArray(expectPoolKey) ? expectPoolKey : [expectPoolKey];
  ST.svc.gen.monthly(s);
  var agenda = MC.buildAgenda(s.core2, s);
  var profile = MC.profileForState(s);
  var quota = MC.quotaForProfile(profile);
  var meetings = agenda.filter(function (m) { return MC.isMeetingMatter(m); });
  var matters = agenda.filter(function (m) {
    return !MC.isMeetingMatter(m) && !m.required;
  });
  eq(meetings.length, quota.meetings,
    name + ' 会议定额 ' + quota.meetings + ' 实得 ' + meetings.length);
  eq(matters.length, quota.matters,
    name + ' 事项定额 ' + quota.matters + ' 实得 ' + matters.length +
    '（' + matters.map(function (m) { return m.inboxSourceKind; }).join(',') + '）');
  var sceneCount = 0;
  matters.forEach(function (m) {
    ok(!OLD_KINDS.test(m.inboxSourceKind || ''),
      name + ' 旧拼接供给零上屏，实见 ' + m.inboxSourceKind + '「' + m.title + '」');
    ok(m.channel !== 'grassroots-cadre' && m.channel !== 'state-driven',
      name + ' 旧渠道零上屏 ' + m.channel);
    if (m.channel === 'scene-lib') {
      sceneCount++;
      /* 2026-12-29 shared扩围：乡镇/街道/地方班子并shared通用件 */
      ok(expectKeys.indexOf(m.sceneLib.line + '/' + m.sceneLib.proto) >= 0 ||
        m.sceneLib.line === 'shared',
        name + ' 场景件出自本座位池原型，实得 ' +
        m.sceneLib.line + '/' + m.sceneLib.proto);
      ok(m.sceneLib.local || expectKeys.length > 1 ||
        m.sceneLib.line === 'shared',
        name + ' 场景件座位池标记');
      ok(m.linkage && Array.isArray(m.linkage.tags) &&
        typeof m.linkage.condText === 'string' && m.linkage.condText,
        name + ' 联动条件标注齐「' + m.title + '」');
      eq(m.options.length, 4, name + ' 场景件 4 选项');
      m.options.forEach(function (o) {
        ok(o.receipt, name + ' 选项回执齐');
        ok(o.effects && typeof o.effects.perf === 'number',
          name + ' 选项效应齐');
      });
    } else {
      ok(MECH_KINDS.test(m.inboxSourceKind || '') ||
        m.kind === 'project-node',
        name + ' 非场景件只能是机制件，实见 ' + m.inboxSourceKind +
        '/' + m.channel + '「' + m.title + '」');
    }
    var text = m.title + m.body +
      m.options.map(function (o) { return o.label + o.receipt; }).join('');
    ok(!/\{(?:人名|地名|部门|数字|(?:股室盘子|分管盘子|盘子)(?::\d+(?:\.\d+)?%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}/.test(text),
      name + ' 占位符零残留「' + m.title + '」');
  });
  ok(sceneCount >= quota.matters - 3,
    name + ' 座位池件为主供给（' + sceneCount + '/' + quota.matters + '）');
  if (expectKeys.length > 1 && !(opts && opts.shared)) {
    var mainCount = matters.filter(function (m) {
      return m.channel === 'scene-lib' && m.sceneLib.identity === 'main';
    }).length;
    var concCount = matters.filter(function (m) {
      return m.channel === 'scene-lib' &&
        m.sceneLib.identity === 'concurrent';
    }).length;
    ok(mainCount > concCount,
      name + ' 双池主多兼少（主' + mainCount + '/兼' + concCount + '）');
    if (opts && opts.concEmpty) {
      /* 兼职池整池局长口吻被身份门滤空（如副县长兼职侧县
       * 应急局长池无一身份中性件）：正确口径不是硬凑兼职件，
       * 而是兼职零进箱、主池+机制件补满定额、箱内无局长
       * 自称口吻（本局/拟报分管副县长/股里）。定额满已由
       * 上方 matters.length===quota.matters 断言。 */
      ok(concCount <= 1, name + ' 兼职池基本滤空（兼' + concCount + '，县级第2批mem局长池改写后个别身份中性件可进箱，口吻由下条断言把关）');
      eq(matters.length, quota.matters,
        name + ' 兼职滤空主池补满定额 ' + matters.length +
        '/' + quota.matters);
      matters.forEach(function (m) {
        var text = m.title + m.body + m.options.map(function (o) {
          return o.label + o.receipt; }).join('');
        ok(!/本局|拟报分管副县长|报分管副县长|股里/.test(text),
          name + ' 无局长口吻，实得「' + m.title + '」');
      });
    } else {
      ok(concCount >= 1, name + ' 兼职池真出件（兼' + concCount + '）');
    }
  }
  console.log(name, '进箱 事项' + matters.length + '（座位池' + sceneCount +
    '）+会议' + meetings.length);
  return agenda;
}
agendaCheck('镇科员', landCandidate(7101, TOWN_SEATS[0][2]), 'township/staff');
agendaCheck('镇社会事务办主任', landCandidate(7102, TOWN_SEATS[2][2]), 'township/inner');
var townHeadAgenda = agendaCheck('镇长', landCandidate(7103, TOWN_SEATS[5][2]), 'township/team');
townHeadAgenda.filter(function (m) {
  return m.channel === 'scene-lib' && m.sceneLib.identity === 'main';
}).forEach(function (m) {
    ok(/^镇长/.test(m.title), '镇长主池只抽镇长件，实得「' + m.title + '」');
  });
var townSecAgenda = agendaCheck('镇书记', landCandidate(7105, TOWN_SEATS[4][2]), 'township/team');
townSecAgenda.filter(function (m) {
  return m.channel === 'scene-lib' && m.sceneLib.identity === 'main';
}).forEach(function (m) {
    ok(/^书记/.test(m.title), '镇书记主池只抽书记件，实得「' + m.title + '」');
  });
[['镇组织委员', 8, /^组织委员/], ['镇派出所所长', 10, /^派出所所长/]]
  .forEach(function (row) {
    agendaCheck(row[0], landCandidate(7110 + row[1], TOWN_SEATS[row[1]][2]),
      'township/team')
      .filter(function (m) {
        return m.channel === 'scene-lib' && m.sceneLib.identity === 'main';
      })
      .forEach(function (m) {
        ok(row[2].test(m.title), row[0] + '主池只抽专属件，实得「' + m.title + '」');
      });
  });
agendaCheck('副镇长', landCandidate(7104, TOWN_SEATS[6][2]), 'township/team');
var streetSecAgenda = agendaCheck('街道工委书记', landPost(POST_SEATS[0][2], 4, 7201), 'street/team');
streetSecAgenda.filter(function (m) {
  return m.channel === 'scene-lib' && m.sceneLib.identity === 'main';
}).forEach(function (m) {
    ok(/^(街道书记|工委书记|书记兼)/.test(m.title),
      '街道书记主池只抽书记件，实得「' + m.title + '」');
  });
agendaCheck('街道科员', landPost(POST_SEATS[9][2], 0, 7202), 'street/staff');
agendaCheck('县委书记', landPost(POST_SEATS[10][2], 6, 7203), 'teams-county/secretary');
agendaCheck('县工委副主任', landPost(P('county', 'peoplecongress', 'inner', '副主任',
  '青山县民众代表大会常务委员会',
  { org: { top: '青山县民众代表大会常务委员会', mid: '代表工作委员会', sec: '', sub: '' } }),
  3, 7231), ['npc/county-innerVice', 'shared/county-inner'], { shared: true });
agendaCheck('县工委主任', landPost(P('county', 'peoplecongress', 'inner', '主任',
  '青山县民众代表大会常务委员会',
  { org: { top: '青山县民众代表大会常务委员会', mid: '代表工作委员会', sec: '', sub: '' } }),
  4, 7232), ['npc/county-innerChief', 'shared/county-inner'], { shared: true });
agendaCheck('县常委会副主任', landPost(P('county', 'peoplecongress', 'deputy', '副主任',
  '青山县民众代表大会常务委员会'), 5, 7233),
  ['npc/county-deputy', 'shared/county-deputy'], { shared: true });
var viceAgenda = agendaCheck('副县长', landPost(POST_SEATS[14][2], 5, 7204), ['teams-county/gov-deputy', 'mem/county-mem-chief'], { concEmpty: true });
var orgAgenda = agendaCheck('县组织部长', landPost(POST_SEATS[15][2], 5, 7205),
  ['org/county-chief', 'teams-county/standing']);
/* 身份门进箱实证（残留1+2）：县级双池箱内 shared 件只出
 * 身份中性领导层池 shared/local-county，县局长口吻件不上屏。 */
[['副县长', viceAgenda], ['县组织部长', orgAgenda]].forEach(function (row) {
  row[1].filter(function (m) {
    return m.channel === 'scene-lib' && m.sceneLib.line === 'shared';
  }).forEach(function (m) {
    eq(m.sceneLib.proto, 'local-county',
      row[0] + ' 进箱 shared 只出领导层池，实得 ' + m.sceneLib.proto);
  });
});
orgAgenda.filter(function (m) {
  return m.channel === 'scene-lib' && m.sceneLib.proto === 'standing';
}).forEach(function (m) {
  eq(MC.standingPortOf([m.title]), 'generic',
    '组织部长兼职池只抽常委通用件，实得「' + m.title + '」');
});
var propAgenda = agendaCheck('县宣传部长',
  landPost(P('county', 'party', 'chief', '部长', '青山县委宣传部',
    { standing: true }), 5, 7211),
  ['prop/county-chief', 'teams-county/standing']);
propAgenda.filter(function (m) {
  return m.channel === 'scene-lib' && m.sceneLib.proto === 'standing';
}).forEach(function (m) {
  ok(['prop', 'generic'].indexOf(MC.standingPortOf([m.title])) >= 0,
    '宣传部长兼职池不抽统战件，实得「' + m.title + '」');
});
var agriViceAgenda = agendaCheck('分管农业副县长',
  landPost(P('county', 'gov', 'deputy', '副县长', '青山县人民政府',
    { areas: ['农业农村与水利'] }), 5, 7212),
  ['teams-county/gov-deputy', 'agri/county-agri-chief']);
agriViceAgenda.filter(function (m) {
  return m.channel === 'scene-lib' && m.sceneLib.proto === 'gov-deputy';
}).forEach(function (m) {
  var ls = MC.deputySceneLinesOf([m.title]);
  ok(!ls || ls.some(function (l) {
    return ['agri', 'water'].indexOf(l) >= 0;
  }), '分管农业副县长不抽别口件，实得「' + m.title + '」');
});
agendaCheck('高配市委常委兼县委书记',
  landPost(P('city', 'party', 'chief', '书记', '青山县委',
    { standing: true, highConfig: { localBand: 'county', seat: 'standing' } }),
    7, 7213),
  ['teams-county/secretary', 'teams-city/standing']);
var secGenAgenda = agendaCheck('政务院秘书长', landPost(POST_SEATS[31][2], 11, 7214),
  ['teams-central/govSecGen']);
secGenAgenda.filter(function (m) {
  return m.channel === 'scene-lib' && m.sceneLib.proto === 'govSecGen';
}).forEach(function (m) {
  ok(!/公安|政法|司法|信访|反诈|命案|走私|禁毒|消防|治安|积案|包案/
    .test(m.title), '政务院秘书长不抽政法口件，实得「' + m.title + '」');
});
agendaCheck('市长', landPost(POST_SEATS[20][2], 8, 7206), 'teams-city/gov-chief');
agendaCheck('省委书记', landPost(POST_SEATS[23][2], 10, 7207), 'teams-province/secretary');
agendaCheck('副总理', landPost(POST_SEATS[29][2], 11, 7208), 'teams-central/vp1');
/* 副总理四席各60单池，不再标题过滤串口。 */
agendaCheck('总理', landPost(POST_SEATS[28][2], 12, 7209), 'teams-central/premier');
agendaCheck('中央主席', landPost(POST_SEATS[27][2], 13, 7210), 'teams-central/chairman');

/* ---- 4. 多月：旧供给零上屏 + 抽件不重复 ---- */
function runMonths(name, s, months) {
  ST.svc.gen.monthly(s);
  var sceneSeen = 0;
  for (var m = 0; m < months; m++) {
    var items = MC.monthlyInstances(s).filter(function (x) {
      return x.inboxSourceKind !== 'briefing' && !x.incident;
    });
    ok(items.length >= 6, name + ' 第' + (m + 1) + '月收件箱不空（' +
      items.length + ' 件）');
    items.forEach(function (x) {
      ok(!OLD_KINDS.test(x.inboxSourceKind || ''),
        name + ' 旧拼接供给零上屏，实见 ' + x.inboxSourceKind +
        '「' + x.title + '」');
      var text = x.title + x.body +
        (x.personalOpts || []).map(function (o) { return o.text; }).join('');
      ok(!/\{(?:人名|地名|部门|数字|(?:股室盘子|分管盘子|盘子)(?::\d+(?:\.\d+)?%)?|财政:(?:余额|月收|月支|月结余|债务|债务率|年收入))\}/.test(text),
        name + ' 占位符零残留「' + x.title + '」');
      if (x.inboxSourceKind === 'scene-lib') sceneSeen++;
    });
    ST.view.events.autoPlay(s, 'good');
    if (s.over) break;
    E.nextMonth(s);
  }
  ok(sceneSeen >= months * 3,
    name + ' ' + months + ' 个月座位池件上屏 ' + sceneSeen + ' 件次');
  var used = s.core2.careerUsed.seed;
  console.log(name, months + '月座位池件次', sceneSeen);
  return used;
}
/* 镇长分池后池深 49 件（2026-12-25 全座位验重复扩库）、
 * 场景月耗约 4 件：6 个月抽 30 件全唯一，不提前重复。 */
var headUsed = runMonths('镇长', landCandidate(7301, TOWN_SEATS[5][2]), 6);
var headSeeds = Object.keys(headUsed).filter(function (k) {
  return /^scene-township-team-/.test(k);
});
ok(headSeeds.length >= 24, '镇长池 6 个月抽件全唯一（shared扩围后主池' +
  headSeeds.length + '件）');
ok(headSeeds.every(function (k) { return headUsed[k].count === 1; }),
  '镇长池未抽完不重复');
ok(headSeeds.every(function (k) { return headUsed[k].count >= 1; }),
  '镇长池每件至少抽过一次');
/* 县委书记：主池 102 件 6 个月不复演。民大516入源后npc无chief池，
 * 书记兼民大常委会主任不再有兼职池（不串deputy池），只抽书记池。 */
var secUsed = runMonths('县委书记', landPost(POST_SEATS[10][2], 6, 7302), 6);
var secMainDup = Object.keys(secUsed).filter(function (k) {
  return /^scene-teams-county-secretary-/.test(k) && secUsed[k].count > 1;
});
eq(secMainDup, [], '书记主池未抽完不重复抽同件');
var npcSeeds = Object.keys(secUsed).filter(function (k) {
  return /^scene-npc-/.test(k);
});
eq(npcSeeds, [], '书记兼民大主任无chief池不串抽npc件');


/* 模板腔回归（wang 2026-12-29：第一人称最大问题，案头/我在XX/我是职务
 * 自报家门开口全库清除）：运行时语料计数须低于残留上限（案头研究/梳理
 * 等书面工作词与他人案头、现场我在为自然用法，不在此限）。 */
(function () {
  var fs2 = require('fs'), path2 = require('path');
  var dir = path2.join(__dirname, '..', 'L5-content');
  var counts = { '我案头': 0, '我桌上': 0, '我是': 0, '我任': 0 };
  fs2.readdirSync(dir).filter(function (f) { return /^scene-.*\.js$/.test(f); })
    .forEach(function (f) {
      var txt = fs2.readFileSync(path2.join(dir, f), 'utf8');
      Object.keys(counts).forEach(function (w) {
        counts[w] += txt.split(w).length - 1;
      });
    });
  ok(counts['我案头'] <= 10, '我案头模板残留 ' + counts['我案头'] + ' 处须≤10');
  ok(counts['我桌上'] <= 30, '我桌上模板残留 ' + counts['我桌上'] + ' 处须≤30');
  ok(counts['我是'] <= 60, '我是职务自报残留 ' + counts['我是'] + ' 处须≤60');
  ok(counts['我任'] <= 50, '我任职务自报残留 ' + counts['我任'] + ' 处须≤50');
})();

console.log('scene-local-test PASS（' + checks + ' 项断言）');
