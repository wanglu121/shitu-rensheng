#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/project-rhythm-test.js —— 项目节奏弹性（第五步第一层）回归测试
 * ----------------------------------------------------------------------------
 * 断言（第 4 步换读数：间隔只读矩阵 gapDelta，push×good 提前一月，其余走基准；
 * 「优秀减一月」道德红利与「poor 延后一月」删除）：
 *   1. 动作调节：上一推进阶段抢推实情好（gapDelta -1）→ 下一节点提前一个月；
 *      核/折中/拖维持基准间隔；抢推实情差（gapDelta 0）也维持基准。
 *   2. 提前不破硬约束一：基准已贴最小间隔时不再提前。
 *   3. 打回重考：首次仍次月接续（不破 causality「待核事项次月接续」口径）；
 *      反复打回进入停滞，间隔逐次拉长（+1/+2/+3 封顶）。
 *   4. 停滞恢复：核验通过（great 补齐）后回到档位调节口径。
 * 加载严格按 index.html 的 <script> 顺序（_loadbrowser.js），与真机同 RNG 流。
 * 用法：node _dev/project-rhythm-test.js
 * ========================================================================== */

const assert = require('assert');
const ST = require('./_loadbrowser')().ST, E = ST.rt.engine;
const P = ST.svc.project, G = ST.svc.gen;
let checks = 0;
const makeOffice = require('./_office-fixture')(ST);
function eq(a, b, why) { assert.deepStrictEqual(a, b, why); checks++; }
function ok(a, why) { assert.ok(a, why); checks++; }
function state(seed = 61120, line = 'gov', role = 'M') {
  const s = makeOffice(line, role, seed);
  ST.svc.postpath.display(s); E.reinitPanels(s, true); return s;
}
function chain(s, p, pick) {
  const ins = P.makeInstance(s, p);
  s.monthEvents = { items: [{ uid: ins.uid, chain: true, required: true }], done: [] };
  const idx = ins.opts.findIndex(pick);
  assert.ok(idx >= 0, '目标选项存在');
  const rec = G.resolve(s, ins.uid, idx);
  assert.ok(rec, '真实链节点可结算');
  checks++;
  return rec;
}
const MIN_GAP = ST.cfg.chain.minGapMonths;

/* ---- 1/2：档位调节与下限（合成结算，直接验口径） ---- */
const s1 = state(61120);
const probe = P.start(s1, { size: 1.5, approved: true, cluster: 'transport' });
const base = Math.max(MIN_GAP, probe.monthsPerStage - 1);   /* 以实际配置为准 */
function projWithAct(act, gapDelta) {
  const p = P.start(s1, { size: 1.5, approved: true, cluster: 'transport' });
  p.stageIdx = 2; p.k = 2;
  p.settled.push({ stage: 'build', act: act, gapDelta: gapDelta || 0, pol: 1, y: 1, m: 1, advanced: true });
  return p;
}
eq(P.stageGap(projWithAct('push', -1)), base - 1, '抢推实情好（一路绿灯）→ 下一节点提前一个月');
eq(P.stageGap(projWithAct('condition')), base, '折中推进维持基准间隔');
eq(P.stageGap(projWithAct('verify')), base, '核验推进维持基准间隔');
eq(P.stageGap(projWithAct('defer')), base, '拖维持基准间隔');
eq(P.stageGap(projWithAct('push', 0)), base, '抢推实情差（gapDelta 0）维持基准间隔');
const tiny = projWithAct('push', -1);
tiny.monthsPerStage = MIN_GAP + 1;
eq(P.stageGap(tiny), MIN_GAP, '基准已贴下限时提前修正不再生效（硬约束一）');
/* 无推进结算记录（旧档兼容）：回落基准间隔 */
const legacy = P.start(s1, { size: 1.5, approved: true, cluster: 'transport' });
legacy.stageIdx = 2; legacy.k = 2; legacy.settled.length = 0;
eq(P.stageGap(legacy), base, '旧档无结算记录回落基准间隔');

/* ---- 3/4：打回重考、停滞拉长与恢复（真实链路） ----
 * 选点按动作（第 4 步起选项只声明动作）：常规卡 verify=退回重核（白核不推进）；
 * blocked 卡 defer=继续拖（矩阵两列都不推进）、condition=折中（实情好才推进）。 */
const sR = state(61120), rp = P.start(sR, { size: 1.5, cluster: 'transport' });
chain(sR, rp, o => o.act === 'verify');
eq(rp.attempt, 1, '首次打回计一次重考');
eq(P.stageGap(rp), MIN_GAP, '首次打回仍按最小间隔（次月接续口径不变）');
sR.date.m++;
eq(P.due(sR) && P.due(sR).id, rp.id, '首次打回次月接续');
chain(sR, rp, o => o.act === 'defer');
eq(rp.attempt, 2, '二次打回进入停滞');
eq(P.stageGap(rp), MIN_GAP + 1, '二次打回间隔 +1 月');
sR.date.m++;
ok(P.due(sR) === null || P.due(sR).id !== rp.id, '停滞期第一个月不接续');
sR.date.m++;
eq(P.due(sR) && P.due(sR).id, rp.id, '停滞 +1 月后次次月接续');
chain(sR, rp, o => o.act === 'defer');
eq(P.stageGap(rp), MIN_GAP + 2, '三次打回间隔 +2 月');
rp.attempt = 9;
eq(P.stageGap(rp), MIN_GAP + 3, '停滞拉长封顶 +3 月');
/* 停滞恢复：折中推进（实情好，矩阵 advance）后回到基准间隔——
 * 「优秀减一月」道德红利删除，恢复不再提前。 */
rp.attempt = 9;
chain(sR, rp, o => o.act === 'condition');
eq(rp.blocked, null, '折中推进解除停滞');
eq(P.stageGap(rp), base, '解除停滞后回到基准间隔（gapDelta 0）');

console.log('PASS project-rhythm-test（项目节奏弹性：档位调节/下限/打回停滞/恢复，' + checks + ' 项断言）');
