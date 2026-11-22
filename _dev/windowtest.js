#!/usr/bin/env node
/* _dev/windowtest.js —— 事项① m15059 人事双窗口 + 股长 探针
 * 验证：
 *  A. 窗口只在当年实际窗口月发起（2026-11-22 起窗口改为每年两次随机月份，
 *     s._windowMonths；日志词「上级发起考核」出现的月份 ⊆ 当年 _windowMonths）
 *  B. 主任科员 lv=1 年限满 guizhang.minLvYears 未晋升 → post.guizhang 出现，且换岗后消失
 *  C. flatRules 口径：任期未满不 rotate；到任期 band>=pass → rotate；绩效 fail → 不 reuse
 *  D. 一年两个窗口都在跑（同年两个窗口月都出现窗口日志）
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'rest', 'offers', 'postpath',
 'worldtree', 'template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'
].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
load('L5-content/orgs.js');
load('L5-content/lines/index.js');
load('L5-content/lines/gov.js');
load('L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');
load('L2-services/entry.js');
load('L0-config/expense.js');
load('L2-services/expense.js');
load('L2-services/family.js');

var ST = global.ST;
var E = ST.rt.engine;
var fail = 0;

/* ---------- A + D：窗口月分布 ---------- */
console.log('=== A/D 窗口只在当年实际窗口月发起 ===');
var monthsSeen = {}, pairYears = 0, badMonths = [];
/* 窗口触发日志词：「上级发起考核」（考核/平级规则）与「人事窗口：待择岗未定」
 * （窗口被待择岗占用，仍是窗口月触发）。新年公告「本年度人事窗口：X月…」
 * 是年初提示、不是窗口触发，单独排除、不计入触发月。 */
var TRIGGER_RE = /上级发起考核|人事窗口：待择岗未定/;
var ANN_RE = /本年度人事窗口：/;
for (var seed = 2026; seed < 2046; seed++) {
  var s = E.newRun(seed);
  var guard = 0;
  var yTrigger = {};
  while (!s.over && guard++ < 1200) {
    var r = E.nextMonth(s);
    var logs = (r && r.log) || [];
    var y = s.date.y;
    /* 当年实际窗口月：已生成 s._windowMonths（每年两次随机月份）用随机值；
     * 开局年尚未生成时，引擎回退口径为固定 [1,7]。 */
    var wm = (s._windowMonths && s._windowMonths.length >= 2)
      ? s._windowMonths
      : (ST.cfg.move.windows.months || [1, 7]);
    logs.forEach(function (x) {
      if (ANN_RE.test(x)) return;
      if (TRIGGER_RE.test(x)) {
        monthsSeen[s.date.m] = (monthsSeen[s.date.m] || 0) + 1;
        yTrigger[y] = (yTrigger[y] || 0) + 1;
        if (wm.indexOf(s.date.m) < 0) {
          badMonths.push(seed + ' ' + y + '-' + s.date.m + '（当年窗口' + JSON.stringify(wm) + '）');
        }
      }
    });
  }
  /* 满两年以上的局：至少存在一年两窗 */
  Object.keys(yTrigger).forEach(function (y) { if (yTrigger[y] >= 2) pairYears++; });
}
console.log('  窗口触发月份分布:', JSON.stringify(monthsSeen), ' 双窗年份数:', pairYears);
if (badMonths.length) {
  console.log('  ❌ 非窗口月出现窗口触发日志: ' + badMonths.slice(0, 20).join(' | ')); fail++;
}
else console.log('  ✅ 窗口触发月份 ⊆ 当年实际窗口月（随机 _windowMonths，开局年回退 [1,7]）');
if (pairYears < 10) { console.log('  ❌ 双窗年份太少: ' + pairYears); fail++; }
else console.log('  ✅ 同一年两窗口都在跑（' + pairYears + ' 个年份）');

/* ---------- B：股长（确定性场景，不靠统计） ---------- */
console.log('=== B 主任科员年限久未晋升 → 任股长；换岗随岗清除 ===');
var sB = E.newRun(3000);
sB.lv = 1; sB.lvYears = ST.cfg.move.guizhang.minLvYears; sB.postYears = 0;
sB.perf = { band: 'pass', score: 60 };
var _tp = ST.svc.promote.tryPromote;
ST.svc.promote.tryPromote = function () { return { called: false, ok: false, reason: '测试屏蔽晋升' }; };
var wB = E.personnelWindow(sB, true);
var got = !!(sB.post && sB.post.guizhang);
console.log('  股长日志:', wB.log.filter(function (x) { return /股长/.test(x); }).join(' | ') || '（无）');
if (!got) { console.log('  ❌ 年限满足未任股长'); fail++; }
else if (sB.lv !== 1) { console.log('  ❌ 股长伴随职级变化'); fail++; }
else console.log('  ✅ 股长已任（职级不变，仍主任科员）');
/* 换岗清除：转领导岗，到任期且合格 → 平级轮岗，guizhang 应随原部门消失 */
sB.lv = 4; sB.post.kind = 'deputy'; sB.postYears = ST.svc.promote.tenureLimit(sB);
E.personnelWindow(sB, false);
ST.svc.promote.tryPromote = _tp;
if (sB.post.guizhang) { console.log('  ❌ 换岗后股长未清除'); fail++; }
else console.log('  ✅ 换岗后股长随原部门清除');

/* ---------- C：flatRules 口径 ---------- */
console.log('=== C flatRules 三规则口径 ===');
function mk(band, postYears, lim) {
  var s = E.newRun(777);
  s.lv = 4; s.post.kind = 'deputy';
  s.postYears = postYears;
  s.perf = { year: s.date.y - 1, score: band === 'fail' ? 30 : band === 'pass' ? 60 : band === 'good' ? 80 : 95, band: band };
  return s;
}
var W = ST.cfg.move.windows;
function limOf(s) { return ST.svc.promote.tenureLimit(s); }
/* 到任期 → rotate（按实际算出的任期） */
var sC = mk('pass', 0, 0); sC.postYears = limOf(sC);
var k1 = ST.svc.promote.flatRules(sC);
/* 未到任期但 reusePostYears 满且 good → reuse（postYears 取 min(reusePostYears, lim-1) 保证未到任期） */
var sD = mk('good', 0, 0); sD.postYears = Math.min(W.reusePostYears, limOf(sD) - 1);
var k2 = ST.svc.promote.flatRules(sD);
/* fail 且未到任期 → 不 reuse */
var sE = mk('fail', 0, 0); sE.postYears = sD.postYears;
var k3 = ST.svc.promote.flatRules(sE);
/* 未到任期不 rotate */
var sF = mk('pass', 0, 0); sF.postYears = 1;
var k4 = ST.svc.promote.flatRules(sF);
console.log('  tenureLimit=' + limOf(sC) + ' reusePY=' + sD.postYears);
console.log('  到任期pass→' + k1.kind + ' | 满2年good→' + k2.kind + ' | 满2年fail→' + k3.kind + ' | 未满→' + k4.kind);
if (k1.kind !== 'rotate') { console.log('  ❌ 到任期且合格应 rotate'); fail++; }
if (k2.kind !== 'reuse') { console.log('  ❌ 年限满且良好应 reuse'); fail++; }
if (k3.kind === 'reuse') { console.log('  ❌ 绩效不合格不应重用'); fail++; }
if (k4.kind !== 'stay') { console.log('  ❌ 未到年限不应平调'); fail++; }
/* 到任期但 fail → marginal */
var sG = mk('fail', 0, 0); sG.postYears = limOf(sG);
var k5 = ST.svc.promote.flatRules(sG);
if (k5.kind !== 'marginal') { console.log('  ❌ 到任期但绩效不合格应边缘化，实际 ' + k5.kind); fail++; }
else console.log('  到任期fail→' + k5.kind + ' ✅');

console.log('========================================');
if (fail === 0) console.log('全部通过 ✅'); else { console.log('失败 ' + fail + ' 项 ❌'); process.exit(1); }
