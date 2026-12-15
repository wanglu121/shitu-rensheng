/* 探针：结算重写（第一波·第 4 步）——玩家视角黑盒断言，不入库
 * 断言面（设计稿第三节定稿表逐格核对 + 三层换读数）：
 *   1. 矩阵逐格：push/condition/verify/defer/conceal × 实情好差 → 推进/政绩/暴露/节奏。
 *   2. 烂尾管道：瞒报撞实情差 → terminated；强推虚项目（建设期）→ 改道。
 *   3. 状态换读数：冒进=暴露度过阈值；办砸=白核/排雷/部分推进；稳妥=稳妥分支。
 *   4. 节奏换读数：抢推实情好提前一月，核/折中/拖走基准；「优秀减一月」删除。
 *   5. 远期账单：年终审计按暴露度核减政绩，负政绩可超当期所得。
 * 用法：node _dev/_probe_settle.cjs（加载走 _loadbrowser，与真机同 RNG 流） */
'use strict';
const ST = require('./_loadbrowser')().ST;
const P = ST.svc.project, MT = ST.svc.mattertype;
const makeOffice = require('./_office-fixture')(ST);
let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) { pass++; } else { fail++; console.log('FAIL: ' + msg); } }
function eq(a, b, msg) { ok(JSON.stringify(a) === JSON.stringify(b), msg + '（got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b) + '）'); }

function state(seed) { const s = makeOffice('gov', 'M', seed || 71001); ST.rt.engine.reinitPanels(s, true); return s; }
function proj(s, cluster) { const p = P.start(s, { size: 2.0, cluster: cluster || 'transport' }); return p; }
function setTruth(p, v) { p.truth = { calc: v, fund: v, build: v }; }
function doSettle(s, p, act, extra) {
  const ins = P.makeInstance(s, p);
  return P.settle(s, ins.uid, undefined, Object.assign({ act: act, next: '', text: '测试选项' }, extra || {}));
}

/* ---- 1. push：实情好一路绿灯（推进、政绩良好、提前一月）；实情差推进但暴露+2 ---- */
{
  const s = state(71001); const p = proj(s); setTruth(p, 0.95);
  const polBefore = s.pol || 0;
  const r = doSettle(s, p, 'push', { next: 'risky' });
  ok(p.stageIdx === 1 && r.pol > 0, 'push×好：当月推进');
  ok(p.exposure === undefined || p.exposure === 0, 'push×好：暴露不增');
  const rec = p.settled[p.settled.length - 1];
  eq(rec.gapDelta, -1, 'push×好：下节点提前一月');
  ok(rec.tier === 'good', 'push×好：政绩良好档');
  ok(rec.pol > 0 && rec.pol === P.polOf(s, p, 'good'), 'push×好：政绩按良好档入账');
}
{
  const s = state(71002); const p = proj(s); setTruth(p, 0.05);
  const r = doSettle(s, p, 'push', { next: 'risky' });
  ok(p.stageIdx === 1, 'push×差：仍当月推进');
  eq(p.exposure, 2, 'push×差：暴露+2');
  const rec = p.settled[p.settled.length - 1];
  eq(rec.tier, 'pass', 'push×差：政绩合格档');
  eq(rec.gapDelta, 0, 'push×差：间隔走基准（不再+1）');
}

/* ---- 2. condition：实情好推进政绩良好；实情差部分推进、暴露+1、待核部分验收 ---- */
{
  const s = state(71003); const p = proj(s); setTruth(p, 0.95);
  doSettle(s, p, 'condition', { next: 'cond' });
  ok(p.stageIdx === 1 && p.settled[p.settled.length - 1].tier === 'good', 'condition×好：推进、政绩良好');
  ok(!p.blocked, 'condition×好：不置待核');
}
{
  const s = state(71004); const p = proj(s); setTruth(p, 0.05);
  doSettle(s, p, 'condition', { next: 'staged' });
  ok(p.stageIdx === 0, 'condition×差：不整段推进');
  eq(p.blocked, 'partial', 'condition×差：部分验收待核');
  eq(p.acceptedFraction, 0.5, 'condition×差：已验收部分记一半');
  eq(p.exposure, 1, 'condition×差：暴露+1');
  ok(p.planState === 'partial' && p.residualStages.indexOf('init') >= 0, 'condition×差：计划状态记部分、余项挂账');
}

/* ---- 3. verify：实情好白核一月记不作为苗头；实情差排雷成功政绩良好可重报 ---- */
{
  const s = state(71005); const p = proj(s); setTruth(p, 0.95);
  doSettle(s, p, 'verify', { next: 'recheck' });
  ok(p.stageIdx === 0 && p.blocked === 'conditions' && (p.attempt || 0) === 1, 'verify×好：白核一月、待核次月接续');
  ok((p.idleStreak || 0) === 1, 'verify×好：记不作为苗头');
  ok(p.settled[p.settled.length - 1].pol === 0, 'verify×好：白核无政绩');
}
{
  const s = state(71006); const p = proj(s); setTruth(p, 0.05);
  doSettle(s, p, 'verify', { next: 'recheck' });
  ok(p.stageIdx === 0 && p.blocked === 'conditions', 'verify×差：排雷后可修复重报');
  ok(p.settled[p.settled.length - 1].tier === 'good' && p.settled[p.settled.length - 1].pol > 0, 'verify×差：排雷成功政绩良好');
  ok(p.exposure === undefined || p.exposure === 0, 'verify×差：排雷不加暴露');
}

/* ---- 4. defer：两档都走基准（不推进、无政绩、停滞拉长口径不变）---- */
[0.95, 0.05].forEach(function (v, i) {
  const s = state(71007 + i); const p = proj(s); setTruth(p, v);
  doSettle(s, p, 'defer', { next: 'direct' });
  ok(p.stageIdx === 0 && p.blocked === 'conditions' && (p.attempt || 0) === 1,
    'defer（实情' + (i ? '差' : '好') + '）：不推进走基准');
  ok(p.settled[p.settled.length - 1].pol === 0, 'defer（实情' + (i ? '差' : '好') + '）：无政绩');
});

/* ---- 5. conceal：实情好侥幸推进（差档政绩、暴露+3、审计挂账）；实情差直接烂尾 ---- */
{
  const s = state(71009); const p = proj(s); setTruth(p, 0.95);
  const r = doSettle(s, p, 'conceal', { next: 'risky' });
  ok(p.stageIdx === 1, 'conceal×好：侥幸推进');
  eq(p.exposure, 3, 'conceal×好：暴露+3');
  ok(p.auditRisk === true, 'conceal×好：审计风险挂账');
  ok(p.settled[p.settled.length - 1].tier === 'poor' && p.settled[p.settled.length - 1].pol < 0, 'conceal×好：政绩记差档（负）');
}
{
  const s = state(71010); const p = proj(s); setTruth(p, 0.05);
  const r = doSettle(s, p, 'conceal', { next: 'risky' });
  ok(r.terminated === true && p.terminated === true, 'conceal×差：直接进烂尾管道');
  ok(p.settled[p.settled.length - 1].pol < 0, 'conceal×差：烂尾记负政绩');
  ok(P.stateOf(p) === 'terminated', 'conceal×差：状态终止清算');
}

/* ---- 6. 改道：强推虚项目撞实情差（建设期）→ 家族轮换；实情强推不改道 ---- */
{
  const s = state(71011); const p = proj(s, 'transport'); setTruth(p, 0.95);
  doSettle(s, p, 'push', { next: 'risky' });            /* init 推进 */
  doSettle(s, p, 'push', { next: 'strain' });           /* build 推进，实情好 */
  ok(!p.pivots, 'push×好（建设期）：不改道');
}
{
  const s = state(71012); const p = proj(s, 'transport'); setTruth(p, 0.95);
  doSettle(s, p, 'push', { next: 'risky' });
  setTruth(p, 0.05);
  doSettle(s, p, 'push', { next: 'strain' });           /* build 强推虚项目 */
  ok(p.pivots === 1, 'push×差（建设期）：强推虚项目走改道');
  ok(familyOf(p.cluster) === 'gen', '改道后家族轮换 eng→gen（got ' + familyOf(p.cluster) + '）');
}
function familyOf(c) {
  return P.familyOf(c);
}

/* ---- 7. 状态换读数：冒进=暴露度阈值；办砸=结算结果；稳妥=稳妥分支 ---- */
{
  const s = state(71013); const p = proj(s); setTruth(p, 0.05);
  doSettle(s, p, 'push', { next: 'risky' });            /* 暴露+2 */
  ok(P.stateOf(p) !== 'risky', '暴露 2 未过阈值（4）：不冒进');
  MT.addExposure(p, 2);                                  /* 累计到 4 */
  eq(P.stateOf(p), 'risky', '暴露度过阈值：冒进状态触发');
}
{
  const s = state(71014); const p = proj(s); setTruth(p, 0.95);
  doSettle(s, p, 'verify', { next: 'recheck' });        /* 白核 */
  eq(P.stateOf(p), 'poorSettle', '白核一月：办砸状态（结算结果取代旧档位）');
}
{
  const s = state(71015); const p = proj(s); setTruth(p, 0.95);
  doSettle(s, p, 'condition', { next: 'cond' });
  eq(P.stateOf(p), 'solid', '附条件推进：稳妥状态');
}

/* ---- 8. 节奏换读数：抢推好提前一月；核/折中/拖走基准 ---- */
{
  const s = state(71016); const p = proj(s); setTruth(p, 0.95);
  doSettle(s, p, 'push', { next: 'risky' });
  const gapPush = P.stageGap(p);
  const s2 = state(71016); const p2 = proj(s2); setTruth(p2, 0.95);
  doSettle(s2, p2, 'condition', { next: 'cond' });
  const gapCond = P.stageGap(p2);
  ok(gapPush === gapCond - 1, '抢推实情好：间隔提前一月（' + gapPush + ' vs ' + gapCond + '）');
  ok(gapCond === Math.max(1, p2.monthsPerStage - 1), '折中：走基准间隔');
}

/* ---- 9. 远期账单：年终审计按暴露度核减；瞒报挂账首年即结 ---- */
{
  const s = state(71017); const p = proj(s); setTruth(p, 0.05);
  doSettle(s, p, 'push', { next: 'risky' });            /* 暴露+2 */
  MT.addExposure(p, 4);                                  /* 累计 6 过审计阈值 */
  const polBefore = ST.model.polTotal(s);
  const bills = P.yearEndAudit(s);
  ok(bills.length === 1 && bills[0].pol < 0, '暴露过审计阈值：年终出账');
  ok(ST.model.polTotal(s) < polBefore, '审计账单负政绩入账');
  const s2 = state(71018); const p2 = proj(s2); setTruth(p2, 0.95);
  doSettle(s2, p2, 'conceal', { next: 'risky' });       /* 瞒报挂账，暴露 3 未过阈值 6 */
  const bills2 = P.yearEndAudit(s2);
  ok(bills2.length === 1 && bills2[0].pol < 0, '瞒报挂账：年终审计照出账（不随当期政绩结清）');
}

/* ---- 10. 卡面预演与结算一致：makeInstance 显示的推进/政绩即结算结果 ---- */
{
  const s = state(71019); const p = proj(s); setTruth(p, 0.05);
  const ins = P.makeInstance(s, p);
  const pushOpt = ins.opts.filter(function (o) { return o.act === 'push'; })[0];
  ok(pushOpt.stageAdvance === true && pushOpt.d.pol === P.polOf(s, p, 'pass'), '卡面预演：push×差显示推进、合格档政绩');
  ok(pushOpt.d.risk === 3, '卡面预演：push×差带风险标记');
  const condOpt = ins.opts.filter(function (o) { return o.act === 'condition'; })[0];
  ok(condOpt.stageAdvance === false && condOpt.d.pol === 0, '卡面预演：condition×差显示部分推进、无政绩');
}

console.log('probe settle: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
