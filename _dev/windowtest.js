#!/usr/bin/env node
/* _dev/windowtest.js —— 事项① m15059 人事窗口 + 股长 探针
 * 2026-12-08 按用户口径「每年随机两次上级考察」重写 A/D：
 *  A. 每年年初随机抽出两个不同月份作为考察窗口（开局年度也随机）；考察只在当年抽出的
 *     月份发起；多年累计看，12 个月都可能出现窗口
 *  B. 主任科员 lv=1 年限满 guizhang.minLvYears 未晋升 → post.guizhang 出现，且换岗后消失
 *  C. flatRules 口径：任期未满不 rotate；到任期 band>=pass → rotate；绩效 fail → 不 reuse；
 *     绩效 good 时须综合分达重用线并按概率命中（掷骰 0 命中、掷骰 0.99 不命中）
 *  D. 年均触发约 2 次（每年两个窗口；待择岗占道的窗口不发起，故略低于 2）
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

/* ---------- A + D：考察窗口每年随机抽出两个月份 ---------- */
console.log('=== A/D 考察窗口（每年随机抽出两个月份） ===');
var monthsSeen = {}, totalRuns = 0, totalTriggers = 0, totalYears = 0;
var offWindow = 0, badWindows = 0, yearDraws = 0;
/* 窗口触发日志词：「上级发起考核」（考核/平级规则）与「人事窗口：待择岗未定」
 * （窗口被待择岗占用，仍是窗口月触发）。 */
var TRIGGER_RE = /上级发起考核|人事窗口：待择岗未定/;
var firstRun = true;
for (var seed = 2026; seed < 2046; seed++) {
  var s = E.newRun(seed);
  var guard = 0;
  totalRuns++;
  if (firstRun) { console.log('  示例：开局年度抽到的窗口 = ' + JSON.stringify(s._windowMonths) + ' 月'); firstRun = false; }
  var wmKey = (s._windowMonths || []).join(',');
  var checkWm = function () {
    yearDraws++;
    var wm = s._windowMonths;
    var okWm = Array.isArray(wm) && wm.length === 2 && wm[0] !== wm[1] &&
      wm[0] >= 1 && wm[0] <= 12 && wm[1] >= 1 && wm[1] <= 12;
    if (!okWm) badWindows++;
  };
  checkWm();
  while (!s.over && guard++ < 1200) {
    var r = E.nextMonth(s);
    var keyNow = (s._windowMonths || []).join(',');
    if (keyNow !== wmKey) { wmKey = keyNow; checkWm(); }   /* 跨入新年，重新抽了窗口 */
    var logs = (r && r.log) || [];
    logs.forEach(function (x) {
      if (TRIGGER_RE.test(x)) {
        monthsSeen[s.date.m] = (monthsSeen[s.date.m] || 0) + 1;
        totalTriggers++;
        if ((s._windowMonths || []).indexOf(s.date.m) < 0) offWindow++;
      }
    });
  }
  totalYears += Math.max(1, s.date.y);
}
console.log('  窗口触发月份分布:', JSON.stringify(monthsSeen));
var covered = Object.keys(monthsSeen).map(Number).sort(function (a, b) { return a - b; });
var avg = totalTriggers / Math.max(1, totalYears);
if (badWindows) { console.log('  ❌ 有年度抽到的窗口不是两个不同月份: ' + badWindows + ' 次'); fail++; }
else console.log('  ✅ ' + yearDraws + ' 个年度的窗口均为两个不同月份');
if (offWindow) { console.log('  ❌ 当年窗口之外的月份也发起了考察: ' + offWindow + ' 次'); fail++; }
else console.log('  ✅ 考察只在当年抽出的窗口月份发起');
if (covered.length < 10) { console.log('  ❌ 窗口月份覆盖太少，不像随机抽取: ' + covered.join('、')); fail++; }
else console.log('  ✅ 多年累计窗口覆盖 ' + covered.length + ' 个月（月份每年随机）');
if (avg < 1.4 || avg > 2.1) { console.log('  ❌ 年均考察次数异常: ' + avg.toFixed(2)); fail++; }
else console.log('  ✅ 年均考察 ' + avg.toFixed(2) + ' 次（每年两次）');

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
/* 未到任期但 reusePostYears 满、good 且综合分达重用线 → 按概率重用（2026-12-08 口径）：
 * 把「重用」随机流的掷骰固定为 0（必中）与 0.99（必不中），验证两端。
 * postYears 取 min(reusePostYears, lim-1) 保证未到任期。 */
var sD = mk('good', 0, 0); sD.postYears = Math.min(W.reusePostYears, limOf(sD) - 1);
sD.attrs.rep = 95; sD.attrs.sub = 95; sD.attrs.net = 95;
ST.model.addPol(sD, 2000, '测试政绩');
var _rngStream = ST.svc.rng.stream;
function flatWithRoll(st, roll) {
  ST.svc.rng.stream = function (st2, name) {
    return name === 'reuse' ? { next: function () { return roll; } } : _rngStream(st2, name);
  };
  try { return ST.svc.promote.flatRules(st); } finally { ST.svc.rng.stream = _rngStream; }
}
var k2 = flatWithRoll(sD, 0);
var k2b = flatWithRoll(sD, 0.99);
/* 综合分不达重用线的良好干部：不进入重用掷骰 */
var sD2 = mk('good', 0, 0); sD2.postYears = sD.postYears;
var k2c = ST.svc.promote.flatRules(sD2);
/* fail 且未到任期 → 不 reuse */
var sE = mk('fail', 0, 0); sE.postYears = sD.postYears;
var k3 = ST.svc.promote.flatRules(sE);
/* 未到任期不 rotate */
var sF = mk('pass', 0, 0); sF.postYears = 1;
var k4 = ST.svc.promote.flatRules(sF);
console.log('  tenureLimit=' + limOf(sC) + ' reusePY=' + sD.postYears);
console.log('  到任期pass→' + k1.kind + ' | 满2年good掷骰0→' + k2.kind + '(p=' + k2.p + ', score=' + (+k2.score).toFixed(2) + ') | 掷骰0.99→' + k2b.kind +
  ' | 综合分不足→' + k2c.kind + '(p=' + k2c.p + ') | 满2年fail→' + k3.kind + ' | 未满→' + k4.kind);
if (k1.kind !== 'rotate') { console.log('  ❌ 到任期且合格应 rotate'); fail++; }
if (!(k2.score >= ST.cfg.move.outcomeRule.reuseAt)) { console.log('  ❌ 测试用例综合分应达到重用线，实为 ' + k2.score); fail++; }
if (k2.kind !== 'reuse' || k2b.kind !== 'stay') { console.log('  ❌ 综合分达线时应按概率重用（掷骰 0 命中、0.99 不命中）'); fail++; }
if (k2c.kind !== 'stay' || k2c.p !== 0) { console.log('  ❌ 综合分未到重用线不应重用'); fail++; }
if (k3.kind === 'reuse') { console.log('  ❌ 绩效不合格不应重用'); fail++; }
if (k4.kind !== 'stay') { console.log('  ❌ 未到年限不应平调'); fail++; }
/* 到任期但 fail → marginal */
var sG = mk('fail', 0, 0); sG.postYears = limOf(sG);
var k5 = ST.svc.promote.flatRules(sG);
if (k5.kind !== 'marginal') { console.log('  ❌ 到任期但绩效不合格应边缘化，实际 ' + k5.kind); fail++; }
else console.log('  到任期fail→' + k5.kind + ' ✅');

console.log('========================================');
if (fail === 0) console.log('全部通过 ✅'); else { console.log('失败 ' + fail + ' 项 ❌'); process.exit(1); }
