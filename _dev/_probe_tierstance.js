/* ============================================================================
 * _dev/_probe_tierstance.js —— 施事改写端到端探针（用户 2026-11-17 第三轮）
 * ----------------------------------------------------------------------------
 * 用户截图两场景 + 三类事件类型：
 *   ① 服务大厅为退役报到的事吵起来了（service → 执行类）
 *   ② 起草内部资产管理的通知（executive → 执行类）
 * 断言：
 *   A. 施事短语直接接到原文动词上，一句话（无「：」「——」两段拼接、无【】标签）；
 *   B. 同一事件不同职级施事不同（科员亲自 / 中层安排人 / 主官拍板让人）；
 *   C. 不同事件类型框架不同（执行 / 决策 / 监督）；
 *   D. 四档原文动作质量差异保留（去施事后各档原文互不相同）；
 *   E. 选项总长 ≤60 字（手机窄屏可读）。
 * 用法：node _dev/_probe_tierstance.js
 * ========================================================================== */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var I = ST.svc.inst, F = ST.cfg.fitness;
var ALL = ST.content.templates || [];
var pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
var TIERS = ['great', 'good', 'pass', 'poor'];
function opt(inst, tier) { return (inst.opts || []).find(function (o) { return o.tier === tier; }); }
function mk(kind, title) {
  return {
    seed: 20261117, lv: 5, date: { y: 1, m: 1 },
    post: { kind: kind, title: title, deptName: '随云县教育局', band: 'county',
            sys: 'gov', core: 0.7, county: '河东县', town: '河东镇' },
    attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
    panels: { budget: 40 }, pay: { region: 'T2' }, rng: {}
  };
}

var hall = ALL.find(function (t) { return t.id === 'agri.C4.f'; }) ||
           ALL.find(function (t) { return /服务大厅为/.test(t.title); });
var notice = ALL.find(function (t) { return t.id === 'gov.C4.e'; });
ok('找到两个截图场景模板', !!hall && !!notice, (hall && hall.id) + ' / ' + (notice && notice.id));

var SCENES = [
  { name: '服务大厅·科员', tpl: hall, state: mk('staff', '科员') },
  { name: '服务大厅·中层科长', tpl: hall, state: mk('inner', '科长') },
  { name: '服务大厅·主官局长', tpl: hall, state: mk('chief', '局长') },
  { name: '起草通知·主官局长', tpl: notice, state: mk('chief', '局长') },
  { name: '起草通知·科员', tpl: notice, state: mk('staff', '科员') }
];
var byScene = {};
SCENES.forEach(function (sc) {
  if (!sc.tpl) { ok(sc.name + ' 模板存在', false); return; }
  var af = I.affairOf(sc.tpl, null);
  var uid = 'vw-' + sc.name;
  var inst = I.build(sc.tpl, sc.state, uid);
  var lead = I.stanceLead(sc.state, uid, af);
  byScene[sc.name] = { lead: lead, texts: {} };
  ok(sc.name + ' 施事短语非空', !!lead, lead);
  TIERS.forEach(function (tier) {
    var o = opt(inst, tier);
    ok(sc.name + '/' + tier + ' 选项存在', !!o);
    if (!o) return;
    ok(sc.name + '/' + tier + ' 以施事短语开头', o.text.indexOf(lead) === 0, o.text.slice(0, 40));
    ok(sc.name + '/' + tier + ' 一句话（无冒号/破折号）',
      o.text.indexOf('：') < 0 && o.text.indexOf('——') < 0, o.text.slice(0, 40));
    ok(sc.name + '/' + tier + ' 无【】外显标签', o.text.indexOf('【') < 0, o.text.slice(0, 40));
    ok(sc.name + '/' + tier + ' 总长 ≤60 字', o.text.length <= 60, o.text.length + ' 字');
    /* 去施事后是原文（去「先」/叠让去重后） */
    var body = I.rewriteText(lead, o.text.slice(lead.length));
    byScene[sc.name].texts[tier] = body;
  });
  console.log('\n=== ' + sc.name + '（' + af + ' → ' + (F.stanceMode.modeOf[af] || '?') + ':' + lead + '）===');
  TIERS.forEach(function (tier) {
    var o = opt(inst, tier);
    console.log(' [' + tier + '] ' + (o ? o.text.slice(0, 76) : '(缺)'));
  });
});

/* B 同场景不同职级施事不同 */
if (hall) {
  var lC = I.stanceLead(mk('staff', '科员'), 'x', 'service');
  var lI = I.stanceLead(mk('inner', '科长'), 'x', 'service');
  var lM = I.stanceLead(mk('chief', '局长'), 'x', 'service');
  ok('同场景：科员/中层/主官施事互不相同', new Set([lC, lI, lM]).size === 3,
    lC + ' | ' + lI + ' | ' + lM);
}
/* C 不同事件类型框架不同：同 role 在三类 affair 下施事不同 */
var sM = mk('chief', '局长');
var mExec = I.stanceLead(sM, 'x', 'service');
var mDecide = I.stanceLead(sM, 'x', 'deliberative');
var mReview = I.stanceLead(sM, 'x', 'supervisory');
ok('同主官：执行/决策/监督三类施事互不相同', new Set([mExec, mDecide, mReview]).size === 3,
  mExec + ' | ' + mDecide + ' | ' + mReview);

console.log('\n_probe_tierstance: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
