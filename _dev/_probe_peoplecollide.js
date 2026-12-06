/* ============================================================================
 * _dev/_probe_peoplecollide.js —— 人脉同位重复复现（2026-11-18 用户截图）
 * ----------------------------------------------------------------------------
 * 用户反馈：①任镇委员会书记时人脉里还有「镇委员会书记」标领导；
 *          ②任县委办主任时人脉里也出县委办主任；
 *          ③治理页部门条显示「部门 · 青坪镇委员会」。
 * 机制：people.describe 按玩家当前 state 现算职务，人脉是 init 时建的，
 * 玩家升职后旧关系人职务可能撞上现岗位。本探针构造 init/describe 两阶段复现。
 * 跑：node _dev/_probe_peoplecollide.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/entry.js', 'L2-services/postpath.js', 'L2-services/people.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PE = ST.svc.people, PP = ST.svc.postpath;

/* 场景：开局岗位 vs 当前岗位（升职后）
 * A 镇委员会书记：开局镇长(chief gov) → 现任镇委员会书记(chief party)
 * B 县委办主任  ：开局县局副局长(deputy) → 现任县委办主任(chief, 党委部门)
 * C 镇委书记直开：开局即镇委员会书记（用户截图更像这种/或升上去的）
 */
var CASES = [
  { name: 'A 镇长→镇委员会书记(升)', seed: 7001,
    initPost: { band: 'town', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇', deptName: '青坪镇人民政府', title: '镇长', kind: 'chief', lv: 3, sys: 'gov', org: { top: '青坪镇人民政府' }, depth: 1 }, initLv: 3,
    nowPost: { band: 'town', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇', deptName: '青坪镇委员会', title: '书记', kind: 'chief', lv: 3, sys: 'party', org: { top: '青坪镇委员会' }, depth: 1 }, nowLv: 3 },
  { name: 'B 副局长→县委办主任(升)', seed: 7002,
    initPost: { band: 'county', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇', deptName: '河东县教育局', title: '副局长', kind: 'deputy', lv: 2, sys: 'gov', org: { top: '县教育局' }, depth: 1 }, initLv: 2,
    nowPost: { band: 'county', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇', deptName: '河东县委办公室', title: '主任', kind: 'chief', lv: 3, sys: 'party', org: { top: '县委办公室' }, depth: 1 }, nowLv: 3 },
  { name: 'C 开局即镇委员会书记', seed: 7003,
    initPost: { band: 'town', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇', deptName: '青坪镇委员会', title: '书记', kind: 'chief', lv: 3, sys: 'party', org: { top: '青坪镇委员会' }, depth: 1 }, initLv: 3,
    nowPost: { band: 'town', prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇', deptName: '青坪镇委员会', title: '书记', kind: 'chief', lv: 3, sys: 'party', org: { top: '青坪镇委员会' }, depth: 1 }, nowLv: 3 }
];

CASES.forEach(function (c) {
  var s = ST.model.create(2038, {});
  s.seed = c.seed; s.name = '许亮和'; s.lv = c.initLv; s.post = JSON.parse(JSON.stringify(c.initPost));
  PE.init(s);
  /* 升职：换到现岗位 */
  s.lv = c.nowLv; s.post = JSON.parse(JSON.stringify(c.nowPost));
  var list = PE.describe(s);
  console.log('\n【' + c.name + '】现岗位: ' + c.nowPost.deptName + ' · ' + c.nowPost.title);
  var collide = 0;
  list.forEach(function (p) {
    var same = (p.rel === '领导') && (p.post === (c.nowPost.deptName + c.nowPost.title) ||
      p.post === (c.nowPost.title) || (c.nowPost.deptName && p.post && p.post === c.nowPost.deptName + c.nowPost.title));
    var flag = '';
    if (/书记/.test(p.post) && /书记/.test(c.nowPost.title) && c.nowPost.sys === 'party') {
      /* 党委正职：同辖区书记即撞车 */
      if (p.post === (s.post.town + '委员会书记') || p.post === (c.nowPost.deptName.replace('委员会','') + '委员会书记')) { flag = '  <== 同位书记撞车'; collide++; }
    }
    if (/县委办公室?主任/.test(p.post) && /主任/.test(c.nowPost.title) && /办公室/.test(c.nowPost.deptName)) {
      flag = '  <== 同位办公室主任撞车'; collide++;
    }
    console.log('  ' + p.name + ' | ' + p.post + ' | ' + p.rel + flag);
  });
  console.log('  撞车数: ' + collide);
});

/* 部门条判定（复刻 app.js hideDeptRow + isPartyOrganPost） */
console.log('\n== 部门条 hideDeptRow 判定 ==');
var P = ST.cfg.posts;
function isPartyOrganPost(post) {
  var dept = String(post.deptName || (post.org && post.org.top) || '');
  var title = String(post.title || '');
  var sys = P && P.sysOf ? P.postSys({ title: title, deptName: dept, sys: post.sys }) : (post.sys || '');
  var organ = /委员会$|工委$|纪委$|纪律检查/.test(dept);
  var leader = /^(?:书记|副书记|常委)$/.test(title);
  return sys === 'party' && (organ || leader);
}
var fail2 = 0;
CASES.forEach(function (c) {
  var bareT = c.nowPost.title;
  var hide = isPartyOrganPost(c.nowPost) ||
    /^(?:县长|市长|省长|总理|镇长|政务委员)$/.test(bareT) ||
    !!(P && P.GOV_DEPUTY && P.GOV_DEPUTY.test(bareT));
  console.log('  ' + c.name + ' title=' + bareT + ' dept=' + c.nowPost.deptName +
    ' -> hideDeptRow=' + hide);
  /* A/C 是党的领导机关本身（镇委员会）→ 应隐藏；B 是党委工作部门（县委办）→ 应保留 */
  var expectHide = (c.name.indexOf('镇委员会') >= 0 || c.name.indexOf('镇委书记') >= 0);
  if (hide !== expectHide) { console.log('  !! 期望 hide=' + expectHide); fail2++; }
});
/* 反向对照：政府组成部门仍应显示部门条 */
var gov = { title: '局长', deptName: '河东县财政局', sys: 'gov' };
var govHide = isPartyOrganPost(gov) || /^(?:县长|市长|省长|总理|镇长|政务委员)$/.test(gov.title) ||
  !!(P && P.GOV_DEPUTY && P.GOV_DEPUTY.test(gov.title));
console.log('  反向对照 财政局局长 -> hideDeptRow=' + govHide + '（应为 false）');
if (govHide) { console.log('  !! 政府部门被误隐藏'); fail2++; }
console.log(fail2 ? ('FAIL: ' + fail2) : 'OK: 党委机关隐藏、政府部门保留');
process.exit(fail2 ? 1 : 0);
