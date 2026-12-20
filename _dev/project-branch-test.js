#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/project-branch-test.js —— 项目状态分支事件（第五步第二层）回归测试
 * 【已失效】2026-12-20 死文件批次删除 L5-content/project-branch.js（468 张种子
 * 本就被 matter-core 拒绝、不进供给），本测试断言的模板注册已不存在，已从
 * regression.js 摘除；文件保留待 wang 定去留，勿再跑。
 * ----------------------------------------------------------------------------
 * 断言（第 4 步换读数：risky 改暴露度过阈值、poorSettle 改结算结果 idle/defused/partial）：
 *   1. 状态推导：solid/risky/poorSettle/stagnant 按 settled、暴露度与 blocked/attempt
 *      正确归类；优先级 停滞 > 办砸 > 冒进 > 稳妥；无记录返回 null。
 *   2. stateFor：家族过滤、确定性（同状态取 id 最小）、跨部门项目不匹配。
 *   3. 资格闸门：projState 模板在无匹配项目时全档位拦下（eligibleWhy=projState），
 *      有匹配项目时放行；普通模板不受影响。
 *   4. 槽位：projName 落到触发项目的名字（与闸门同一项目）。
 *   5. 权重：停滞 attempt 越大权重越高（×1.5/次，封顶 ×3）；其余状态恒 1。
 *   6. 注册：每条线 12 张副本（risky/stagnant 各 4 族含 gen，其余跨家族通用；
 *      含第五步第三层烂尾善后）、affair/四决定齐全（lint 口径）。
 * 加载严格按 index.html 的 <script> 顺序（_loadbrowser.js），与真机同 RNG 流。
 * 用法：node _dev/project-branch-test.js
 * ========================================================================== */

const assert = require('assert');
const ST = require('./_loadbrowser')().ST, E = ST.rt.engine;
const P = ST.svc.project, S = ST.svc.supply, PL = ST.svc.pool;
let checks = 0;
const makeOffice = require('./_office-fixture')(ST);
function eq(a, b, why) { assert.deepStrictEqual(a, b, why); checks++; }
function ok(a, why) { assert.ok(a, why); checks++; }
function state(seed = 61120, line = 'gov', role = 'M') {
  const s = makeOffice(line, role, seed);
  ST.svc.postpath.display(s); E.reinitPanels(s, true); return s;
}

/* ---- 1：状态推导 ---- */
const MT = ST.svc.mattertype;
const s1 = state(61120);
const p1 = P.start(s1, { size: 1.5, approved: true, cluster: 'transport' });
eq(P.stateOf(p1), 'solid', '附条件立项（cond）→ 稳妥线');
/* 冒进：暴露度过阈值（hooksOf.exposureGate.risky，默认 4）触发，与分支键脱钩 */
MT.addExposure(p1, 4);
eq(P.stateOf(p1), 'risky', '暴露度过阈值 → 冒进线');
/* 办砸：上一阶段白核/排雷/部分推进都算没办成，优先于冒进 */
p1.settled[0].res = 'idle';
eq(P.stateOf(p1), 'poorSettle', '白核结算（idle）→ 办砸优先于冒进');
p1.settled.length = 0; p1.exposure = 0;   /* 清掉暴露度再验空状态 */
eq(P.stateOf(p1), null, '无推进记录且暴露度归零 → 无状态');
p1.blocked = 'conditions'; p1.attempt = 1;
eq(P.stateOf(p1), null, '首次打回（attempt=1）不算停滞');
p1.attempt = 2;
eq(P.stateOf(p1), 'stagnant', '反复打回（attempt≥2）→ 停滞');
p1.done = true;
eq(P.stateOf(p1), null, '已完成项目不再出状态');

/* ---- 2：stateFor 的家族过滤与确定性 ---- */
const s2 = state(61120);
const pEng = P.start(s2, { size: 1.5, approved: true, cluster: 'transport' });   /* eng */
MT.addExposure(pEng, 4);
const pInd = P.start(s2, { size: 1.5, approved: true, cluster: 'commerce_soe' }); /* ind */
MT.addExposure(pInd, 4);
eq(P.stateFor(s2, 'risky', 'eng'), pEng, '家族过滤：eng 状态取 eng 项目');
eq(P.stateFor(s2, 'risky', 'ind'), pInd, '家族过滤：ind 状态取 ind 项目');
eq(P.stateFor(s2, 'risky'), pEng, '不限家族时取 id 最小的匹配项目');
pEng.done = true;
eq(P.stateFor(s2, 'risky', 'eng'), null, '已完成项目不参与匹配');
/* 跨部门：项目留在原部门，新部门看不到（项目跟部门不跟人） */
const s3 = state(61120);
const pX = P.start(s3, { size: 1.5, approved: true, cluster: 'transport' });
MT.addExposure(pX, 4);
const s4 = state(61120, 'fin', 'M');
pX.ownerScope = P.scopeOf(s4.post);   /* 模拟项目归属另一辖区 */
eq(P.stateFor(s4, 'risky'), null, '不属于当前部门的项目不触发分支事件');

/* ---- 3：资格闸门 ---- */
const s5 = state(61120);
const pS = P.start(s5, { size: 1.5, approved: true, cluster: 'transport' });
pS.settled[0].next = 'recheck';   /* solid */
const tplSolid = ST.content.templates.find(t => t.projState === 'solid' && t.line === 'gov');
const tplStag = ST.content.templates.find(t => t.projState === 'stagnant' && t.projFamily === 'eng' && t.line === 'gov');
const tplPlain = ST.content.templates.find(t => !t.projState && t.line === 'gov');
ok(tplSolid && tplStag && tplPlain, '分支模板与普通模板均已注册');
const it = { uid: 'tx', tplId: tplSolid.id, inMonth: false };
eq(S.eligibleWhy(s5, it, 0), null, '有稳妥线项目 → 稳妥线事件放行');
eq(S.eligibleWhy(s5, { uid: 'ty', tplId: tplStag.id, inMonth: false }, 0), 'projState',
  '无停滞项目 → 停滞事件被闸门拦下');
eq(S.eligibleWhy(s5, { uid: 'tz', tplId: tplPlain.id, inMonth: false }, 0), null,
  '普通模板不受状态闸门影响');
eq(S.eligibleWhy(s5, { uid: 'tw', tplId: tplStag.id, inMonth: false }, 2), 'projState',
  '兜底档同样拦下（分支事件不因兜底硬推）');
pS.blocked = 'conditions'; pS.attempt = 2;
eq(S.eligibleWhy(s5, { uid: 'tv', tplId: tplStag.id, inMonth: false }, 0), null,
  '项目进入停滞 → 停滞事件放行');

/* ---- 4：槽位落到触发项目 ---- */
const ins = ST.svc.inst.build(tplStag, s5, 'tb1');
ok(ins.title.indexOf(pS.name) >= 0, '标题落到触发项目的名字');
ok(ins.body.indexOf(pS.name) >= 0, '正文落到触发项目的名字');

/* ---- 5：权重 ---- */
const w0 = PL.projStateWeight(tplStag, s5);
pS.attempt = 2;
eq(PL.projStateWeight(tplStag, s5), 1, '停滞 attempt=2 → 权重 1');
pS.attempt = 3;
eq(PL.projStateWeight(tplStag, s5), 1.5, '停滞 attempt=3 → 权重 ×1.5');
pS.attempt = 9;
eq(PL.projStateWeight(tplStag, s5), 3, '停滞拉长封顶 ×3');
pS.attempt = 2; pS.blocked = null;
eq(PL.projStateWeight(tplStag, s5), 1, '非停滞状态权重恒 1');
eq(PL.projStateWeight(tplPlain, s5), 1, '普通模板权重不受影响');

/* ---- 6：注册完整性（lint 口径） ---- */
const decisions = ['accomplish', 'tradeoff', 'procedural', 'improper'];
let branchCount = 0;
ST.content.templates.forEach(t => {
  if (!t.projState) return;
  branchCount++;
  ok(ST.content.lines[t.line], t.id + ' 条线已登记');
  eq(t.opts.length, 4, t.id + ' 四档选项');
  eq(t.opts.map(o => o.decide).sort().join(','), decisions.slice().sort().join(','), t.id + ' 四种决定齐全');
  ok(t.slots && t.slots.name && t.slots.name.kind === 'projName', t.id + ' 项目名槽位');
});
ok(branchCount === (ST.content.lineOrder.length - 5) * 12,
  '每条玩家线 12 张分支模板（实得 ' + branchCount + '，事件种类线不注册；'
  + 'risky/stagnant 各 4 族含 gen，solid/poorSettle/terminated 跨家族通用）');

console.log('PASS project-branch-test（项目状态分支事件：状态推导/闸门/槽位/权重/注册，' + checks + ' 项断言）');
