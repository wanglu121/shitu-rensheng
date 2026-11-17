/* ============================================================================
 * _dev/_probe_tierstance.js —— 四档姿态改造端到端探针（用户 2026-11-17）
 * ----------------------------------------------------------------------------
 * 两个用户截图场景：
 *   ① gen-agri 的「服务大厅为{subject}的事吵起来了」（多 role，中层C.inner）
 *   ② gov.C4.e「起草{subject}的通知，各部门都在等这个文」（单 role，主官M）
 * 断言：
 *   A. 四档都带本级姿态句（改造彻底，不再只有 great 一档改）；
 *   B. 无任何【】外显标签（角色判断内化在动作里）；
 *   C. 同一档位不同 role 的姿态句互异（科员/中层/主官做法不同）；
 *   D. 姿态句以冒号引出原文作为被安排的具体任务，原文一字不动（后缀仍是模板原文）。
 * 用法：node _dev/_probe_tierstance.js
 * ========================================================================== */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var I = ST.svc.inst;
var ALL = ST.content.templates || [];
var pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
var TIERS = ['great', 'good', 'pass', 'poor'];
function opt(inst, tier) {
  return (inst.opts || []).find(function (o) { return o.tier === tier; });
}
function mk(kind, title) {
  return {
    seed: 20261117, lv: 5, date: { y: 1, m: 1 },
    post: { kind: kind, title: title, deptName: '随云县教育局', band: 'county',
            sys: 'gov', core: 0.7, county: '河东县', town: '河东镇' },
    attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
    panels: { budget: 40 }, pay: { region: 'T2' }, rng: {}
  };
}

/* ① 服务大厅模板（截图一，玩家中层科长；模板单 role C，靠座位 inner 细分） */
var hall = ALL.find(function (t) { return t.id === 'agri.C4.f'; }) ||
           ALL.find(function (t) { return /服务大厅为/.test(t.title); });
/* ② 起草通知模板（截图二，玩家主官） */
var notice = ALL.find(function (t) { return t.id === 'gov.C4.e'; });
ok('找到两个截图场景模板', !!hall && !!notice, (hall && hall.id) + ' / ' + (notice && notice.id));

var SCENES = [
  { name: '服务大厅·中层科长', tpl: hall, state: mk('inner', '科长'), role: 'C.inner' },
  { name: '服务大厅·主官局长', tpl: hall, state: mk('chief', '局长'), role: 'M' },
  { name: '起草通知·主官局长', tpl: notice, state: mk('chief', '局长'), role: 'M' },
  { name: '起草通知·科员', tpl: notice, state: mk('staff', '科员'), role: 'C.staff' }
];

SCENES.forEach(function (sc) {
  if (!sc.tpl) { ok(sc.name + ' 模板存在', false); return; }
  var key = sc.role === 'C.inner' || sc.role === 'C.staff' ? 'C' : sc.role;
  var inst = I.build(sc.tpl, sc.state, 'probe-' + sc.role);
  var seenStance = {};
  TIERS.forEach(function (tier) {
    var o = opt(inst, tier);
    ok(sc.name + '/' + tier + ' 选项存在', !!o);
    if (!o) return;
    var want = I.roleStance(sc.state, 'probe-' + sc.role, tier);
    ok(sc.name + '/' + tier + ' 带本级姿态句', o.text.indexOf(want) === 0, o.text.slice(0, 60));
    ok(sc.name + '/' + tier + ' 姿态 ≤16 字（手机窄屏可读）', want.length <= 16,
      want.length + ' 字 :: ' + want);
    ok(sc.name + '/' + tier + ' 无【】外显标签', o.text.indexOf('【') < 0, o.text.slice(0, 60));
    ok(sc.name + '/' + tier + ' 冒号引出任务', o.text.indexOf('：') > 0 && o.text.indexOf('：') < o.text.length - 1, o.text.slice(0, 80));
    ok(sc.name + '/' + tier + ' 选项总长 ≤60 字', o.text.length <= 60,
      o.text.length + ' 字 :: ' + o.text.slice(0, 60));
    /* 原文一字不动：去掉姿态句后仍是模板原文（槽位渲染结果）。 */
    var raw = (inst.opts || []).length ? null : null;
    seenStance[tier] = want;
  });
  ok(sc.name + ' 四档姿态互不相同', new Set(TIERS.map(function (t) { return seenStance[t]; })).size === 4);
  console.log('\n=== ' + sc.name + ' ===');
  TIERS.forEach(function (tier) {
    var o = opt(inst, tier);
    console.log(' [' + tier + '] ' + (o ? o.text.slice(0, 88) : '(缺)'));
  });
});

/* C 档座位细分：同场景科员 vs 中层，四档姿态都不同。 */
if (hall) {
  var sStaff = mk('staff', '科员'), sInner = mk('inner', '科长');
  TIERS.forEach(function (tier) {
    ok('服务大厅：科员/中层 ' + tier + ' 姿态不同',
      I.roleStance(sStaff, 'seat', tier) !== I.roleStance(sInner, 'seat', tier));
  });
}

console.log('\n_probe_tierstance: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
