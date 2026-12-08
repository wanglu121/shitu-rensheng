#!/usr/bin/env node
/* _dev/tenuretest.js —— 用户 m02945 / m02947 三项修复探针
 *  A. 晋升真正落地后：层级年限与岗位年限同时归零（不再是总月数）
 *  B. 同级重用落地后：层级年限照算，只归零岗位年限
 *  C. 上级发起的轮岗/边缘化平调 → 先出 pendingOffer（择岗浮层），落地才归零岗位年限
 *  D. 有 pendingOffer 时「自行申请晋升」条件清单必须报「待择岗」，不得自相矛盾
 *  E. 处分降级（记大过）→ 层级年限与岗位年限同时归零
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
var OF = ST.svc.offers;
var PR = ST.svc.promote;
var fail = 0;
function ck(cond, msg) { if (cond) console.log('  ✅ ' + msg); else { console.log('  ❌ ' + msg); fail++; } }

/* ---------- A：晋升落地 → 两级年限双归零 ---------- */
console.log('=== A 晋升（层级变化）：层级年限 + 岗位年限归零 ===');
var sA = E.newRun(9101);
sA.lv = 3; sA.stats.months = 66; sA.lastPromoMonth = 0; sA.lastMoveMonth = 6;
console.log('  晋升前 rank=' + E.getTenure(sA, 'rank') + 'y' + E.tenureMonths(sA, 'rank') + 'm post=' +
  E.getTenure(sA, 'post') + 'y' + E.tenureMonths(sA, 'post') + 'm');
var pA = OF.makePending(sA, 'promote');
ck(!!pA, '晋升生成待择岗池');
var rA = OF.apply(sA, 0);
ck(!!rA && sA.lv === 4, '落地后职级升一级（lv ' + sA.lv + '）');
ck(E.getTenure(sA, 'rank') === 0 && E.tenureMonths(sA, 'rank') === 0, '层级年限归零');
ck(E.getTenure(sA, 'post') === 0 && E.tenureMonths(sA, 'post') === 0, '岗位年限归零');
ck(sA.lastPromoMonth === 66 && sA.lastMoveMonth === 66, '锚点写当前总月数（66）');

/* ---------- B：同级重用 → 只岗位年限归零 ---------- */
console.log('=== B 同级重用（层级不变）：层级年限照算，只归零岗位年限 ===');
var sB = E.newRun(9102);
sB.lv = 4; sB.stats.months = 50; sB.lastPromoMonth = 0; sB.lastMoveMonth = 2;
var pB = OF.makePending(sB, 'reuse');
ck(!!pB, '重用生成待择岗池');
var rB = OF.apply(sB, 0);
ck(!!rB && sB.lv === 4, '重用不改职级');
ck(E.getTenure(sB, 'rank') === 4, '层级年限仍是 4 年（50/12 取整）');
ck(E.getTenure(sB, 'post') === 0 && E.tenureMonths(sB, 'post') === 0, '岗位年限归零');

/* ---------- C：轮岗 / 边缘化 → 先 pendingOffer，落地才归零 ---------- */
console.log('=== C 上级发起轮岗/平调：先择岗，落地才归零岗位年限 ===');
var _tp = PR.tryPromote;
PR.tryPromote = function () { return { called: false, ok: false, reason: '测试屏蔽晋升' }; };

function mkC(seed, lv, band) {
  var s = E.newRun(seed);
  s.lv = lv; s.post.kind = 'deputy';
  s.stats.months = 48; s.lastPromoMonth = 0; s.lastMoveMonth = 0;
  s.postYears = PR.tenureLimit(s);         /* 到任期 → rotate */
  s.perf = { year: s.date.y - 1, score: 60, band: band };
  return s;
}
var sC = mkC(9103, 4, 'pass');
var prePost = E.getTenure(sC, 'post');
E.personnelWindow(sC, false);
ck(!!sC.pendingOffer, '轮岗生成 pendingOffer（不再静默换部门）');
ck(sC.pendingOffer && sC.pendingOffer.type === 'rotate', 'pendingOffer 类型=rotate（' + (sC.pendingOffer && sC.pendingOffer.type) + '）');
ck(E.getTenure(sC, 'post') === prePost, '择岗前岗位年限未提前归零');
var preRank = E.getTenure(sC, 'rank');
OF.apply(sC, 0);
ck(E.getTenure(sC, 'post') === 0, '择岗落地后岗位年限归零');
ck(E.getTenure(sC, 'rank') === preRank, '层级年限不受轮岗影响（仍 ' + preRank + ' 年）');
ck(sC.lv === 4, '轮岗不改职级');

var sD = mkC(9104, 4, 'fail');             /* 到任期 + 不合格 → marginal */
E.personnelWindow(sD, false);
ck(!!sD.pendingOffer && sD.pendingOffer.type === 'idle', '边缘化平调生成转任闲职 pendingOffer（' + (sD.pendingOffer && sD.pendingOffer.type) + '）');
var preRankD = E.getTenure(sD, 'rank');
OF.apply(sD, 0);
ck(E.getTenure(sD, 'post') === 0 && E.getTenure(sD, 'rank') === preRankD, '闲职落地：岗位归零、层级照算');

/* ---------- D：待择岗期间不得自相矛盾 ---------- */
console.log('=== D 有 pendingOffer 时自行申请条件清单 ===');
var caP = PR.canApply(sD === null ? sC : (function () { var t = mkC(9105, 3, 'pass'); OF.makePending(t, 'promote'); return t; })());
ck(caP.ok === false && caP.pending === true, '报「待择岗」，ok=false');
ck(caP.items.length === 1 && /待择岗/.test(caP.items[0].label), '清单只列「待择岗」一行');

/* ---------- E：处分降级 → 双归零 ---------- */
/* 2026-11-09 定规：降级也是调动，玩家择 1 岗。处分事实立即入档，
 * 职级下降与年限归零在 offers.apply 择岗落地后生效（punish.js L.demote 分支）。
 * 旧断言直接查 add() 之后的 lv，漏了择岗这一步，属测试过时。 */
console.log('=== E 记大过降级：择岗落地后层级年限 + 岗位年限归零 ===');
var sE = E.newRun(9106);
sE.lv = 5; sE.stats.months = 72; sE.lastPromoMonth = 0; sE.lastMoveMonth = 0;
ST.svc.punish.add(sE, 'major', { note: '测试降级' });
var recE = sE.punish && sE.punish[sE.punish.length - 1];
ck(recE && recE.demoted && recE.demoteTo === 4, '处分入档即登记降级目标（lv 4）');
ck(!!sE.pendingOffer, '降级应生成 1 选 1 待择岗');
ck(sE.pendingOffer && sE.pendingOffer.list && sE.pendingOffer.list.length === 1,
   '降级择岗只有 1 个选项');
ck(sE.lv === 5, '择岗未落地前不提前改职级（lv ' + sE.lv + '）');
if (sE.pendingOffer) OF.apply(sE, 0);
ck(sE.lv === 4, '择岗落地后降一级（lv ' + sE.lv + '）');
ck(E.getTenure(sE, 'rank') === 0 && E.tenureMonths(sE, 'rank') === 0, '层级年限归零');
ck(E.getTenure(sE, 'post') === 0, '岗位年限归零');

PR.tryPromote = _tp;

/* ---------- F：任期届满按「地方领导班子 / 部门」判断（2026-12-08 订正） ---------- */
console.log('=== F 任期：地方领导班子 5 年、部门（条条）3 年 ===');
function mkPost(title, deptName, band, kind, extra) {
  var p = { title: title, deptName: deptName, band: band, kind: kind || 'chief', org: { top: deptName } };
  if (extra) Object.keys(extra).forEach(function (k) { p[k] = extra[k]; });
  return p;
}
var T = ST.cfg.move.tenure;
var sT = E.newRun(9107);
sT.post.kind = 'deputy';
[/* 岗位, 部门, 层级, kind, 额外字段, 期望任期 */
  ['县长', '随云县人民政府', 'county', 'chief', null, T.localYears],
  ['副县长', '随云县人民政府', 'county', 'deputy', null, T.localYears],
  ['常务副市长', '潮阳市人民政府', 'city', 'exec', null, T.localYears],
  ['市长', '潮阳市人民政府', 'city', 'chief', null, T.localYears],
  ['省长', '江南省人民政府', 'province', 'chief', null, T.localYears],
  ['局长', '随云县财政局', 'county', 'chief', null, T.deptYears],
  ['副局长', '随云县财政局', 'county', 'deputy', null, T.deptYears],
  ['局长', '潮阳市教育局', 'city', 'chief', null, T.deptYears],
  ['厅长', '江南省财政厅', 'province', 'chief', null, T.deptYears],
  ['部长', '财政部', 'national', 'chief', null, T.deptYears],
  ['副部长', '财政部', 'national', 'deputy', null, T.deptYears],
  ['县长兼公安局局长', '随云县人民政府', 'county', 'chief', null, T.localYears]
].forEach(function (c) {
  sT.post = mkPost(c[0], c[1], c[2], c[3], c[4]);
  var got = PR.tenureLimit(sT);
  ck(got === c[5], c[2] + ' ' + c[0] + ' → 任期 ' + got + ' 年（应为 ' + c[5] + '）');
});
/* 非领导职务不参与届满轮换 */
sT.post = mkPost('科员', '随云县财政局', 'county', 'staff');
ck(PR.tenureLimit(sT) === 0, '非领导职务不参与届满轮换（任期为 0）');
PR.tryPromote = _tp;
console.log('========================================');
if (fail === 0) console.log('全部通过 ✅'); else { console.log('失败 ' + fail + ' 项 ❌'); process.exit(1); }
