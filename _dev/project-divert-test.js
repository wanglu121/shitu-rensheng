#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/project-divert-test.js —— 项目路径分叉（第五步第三层）回归测试
 * ----------------------------------------------------------------------------
 * 从玩家视角验证三种改道（独立探针，不依赖仓库内部实现细节）。
 * 第 4 步换触发：选项不再带 divert 标记，烂尾/改道一律由动作×实情查矩阵得出——
 *   1. 缩水：反复打回（attempt≥2）项目自动砍掉最后一段，n 递减有界
 *      （保底当前 + 一段），重考卡面给出缩水提示。
 *   2. 烂尾：重考时瞒报（conceal）撞实情差（矩阵 collapse）→ 项目终止清算：
 *      terminated、不再进 due/在建计数/财政联动、记 poor 档负政绩、
 *      无启动者贡献分；stateOf 返回 terminated（最高优先级），
 *      善后模板（清算追责）按线注册且闸门能取到项目。
 *   3. 改道：建设期强推撞实情差（矩阵 push×bad）→ 项目变更方案：
 *      cluster 按家族轮换（ind→liv→eng→gen→ind）、typeKey 作废、
 *      后续阶段卡面走新家族（coreKey 为 family 口径）；办完不受影响。
 *   4. 专项场景：选项只声明动作不带改道标；建设期第 4 档计虚作报撞实情差
 *      同样进烂尾管道，专项场景不作废（不走改道）。
 * 加载严格按 index.html 的 <script> 顺序（_loadbrowser.js），与真机同 RNG 流。
 * 用法：node _dev/project-divert-test.js
 * ========================================================================== */

const assert = require('assert');
const ST = require('./_loadbrowser')().ST, E = ST.rt.engine;
const P = ST.svc.project, G = ST.svc.gen;
let checks = 0;
const makeOffice = require('./_office-fixture')(ST);
function eq(a, b, why) { assert.deepStrictEqual(a, b, why); checks++; }
function ok(a, why) { assert.ok(a, why); checks++; }
function state(seed = 71001, line = 'gov', role = 'M') {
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

/* ---- 1：缩水——反复打回，项目自己缩水（n 递减有界） ----
 * 选点按动作（第 4 步起选项只声明动作）：常规卡 verify=退回重核（白核不推进）；
 * blocked 卡 defer=继续拖（矩阵两列都不推进，condition 实情好会推进不能用来拖）。 */
{
  const s = state(71011);
  const p = P.start(s, { size: 2.0, cluster: 'transport' });   /* eng 族，4 段 */
  const n0 = p.n;
  ok(n0 >= 4, '常规规模项目至少 4 段（实得 ' + n0 + '）');
  chain(s, p, o => o.act === 'verify');
  eq(p.attempt, 1, '首次打回不缩水');
  eq(p.n, n0, '首次打回规模不变');
  chain(s, p, o => o.act === 'defer');
  eq(p.attempt, 2, '二次打回进入停滞');
  eq(p.n, n0 - 1, '二次打回砍掉最后一段');
  eq(p.shrinks, 1, '缩水计数一次');
  /* 继续拖着不办：缩到保底（当前 + 一段）为止 */
  chain(s, p, o => o.act === 'defer');
  eq(p.n, n0 - 2, '继续打回继续缩');
  eq(p.shrinks, 2, '缩水计数两次');
  chain(s, p, o => o.act === 'defer');
  eq(p.n, p.stageIdx + 2, '缩水有界：保底当前阶段 + 一段（不再缩）');
  eq(p.shrinks, 2, '保底后缩水计数不变');
  /* 重考卡面给出缩水提示 */
  const ins = P.makeInstance(s, p);
  ok(ins.body.indexOf('缩水') >= 0, '重考卡面提示项目已缩水');
  ok(ins.body.indexOf(String(n0)) >= 0, '提示写明原定段数');
}

/* ---- 2：烂尾——重考瞒报撞实情差，项目终止清算 ---- */
{
  const s = state(71012);
  const p = P.start(s, { size: 1.5, cluster: 'transport' });
  chain(s, p, o => o.act === 'verify');   /* 退回重核 → blocked */
  p.truth = { calc: 0, fund: 0, build: 0 };   /* 实情全差：瞒报必撞矩阵 collapse */
  const polBefore = P.stats(s).pol;
  const rec = chain(s, p, o => o.act === 'conceal');   /* 重考瞒报：隐去未核条件报完成 */
  ok(p.terminated, '项目标记烂尾终止');
  eq(p.stageIdx, 0, '烂尾不推进阶段');
  const last = p.settled[p.settled.length - 1];
  eq(last.res, 'collapse', '结算记录落烂尾结果');
  eq(last.advanced, false, '烂尾结算不推进');
  ok(last.pol < 0, '烂尾记 poor 档负政绩（' + last.pol + '）');
  ok(!p.settled.some(x => x.stage === 'starter'), '烂尾无启动者贡献分');
  eq(P.stats(s).pol, polBefore + last.pol, '政绩只动烂尾这一笔');
  /* 烂尾项目退出调度与计数 */
  ok(!P.due(s) || P.due(s).id !== p.id, '烂尾项目不再到期待推');
  eq(P.stats(s).active, 0, '烂尾不计入在建数');
  ok(P.canStart(s) !== undefined, 'canStart 正常（烂尾不占上限）');
  eq(P.stateOf(p), 'terminated', 'stateOf 返回 terminated（最高优先级）');
  eq(P.stateFor(s, 'terminated'), p, '善后闸门能取到烂尾项目');
  eq(P.stateFor(s, 'stagnant'), null, '烂尾优先于停滞状态');
  /* 财政联动停止：烂尾项目不再产生现金流 */
  const fin = P.monthFinance(s);
  eq(fin.length, 0, '烂尾项目停止财政联动');
  ok(String(P.finOf(p).label).indexOf('烂尾') >= 0, '财务口径标注烂尾');
  /* 进度定格 */
  ok(String(P.progress(s, p).label).indexOf('烂尾') >= 0, '进度面板标注烂尾');
  /* 善后模板：原 project-branch 每条玩家线 1 张，2026-12-20 死文件批次已删
   * （种子本不进供给），现应为 0；下方逐张断言随之为 no-op，保留作回归哨。 */
  const abortTpls = ST.content.templates.filter(t => t.projState === 'terminated');
  eq(abortTpls.length, 0, 'project-branch 已删除，无烂尾善后模板');
  abortTpls.forEach(t => {
    eq(t.affair, 'executive', t.id + ' 善后为主办事项');
    eq(t.opts.length, 4, t.id + ' 四档选项');
    eq(t.slots.name.state, 'terminated', t.id + ' 槽位落烂尾项目');
  });
}

/* ---- 3：改道——建设期强推撞实情差，项目变更方案换线 ---- */
{
  const cases = [
    /* [原 cluster, 改道后 cluster, 改道后家族] */
    ['commerce_soe', 'livelihood', 'liv'],
    ['urban', 'office_affairs', 'gen'],
    ['livelihood', 'urban', 'eng'],
    ['office_affairs', 'commerce_soe', 'ind']
  ];
  cases.forEach(([from, to, fam], ci) => {
    const s = state(71020 + ci);
    const p = P.start(s, { size: 1.5, cluster: from });
    p.stageIdx = 1; p.k = 1;    /* 直达建设期 */
    p.truth = { calc: 0, fund: 0, build: 0 };   /* 实情全差：强推必撞差列 */
    chain(s, p, o => o.act === 'push');
    eq(p.cluster, to, from + ' 强推撞实情差 → 变更方案转 ' + to);
    eq(P.familyOf(p.cluster), fam, '改道后家族为 ' + fam);
    eq(p.pivots, 1, '改道计数一次');
    eq(p.typeKey, '', '专项场景随旧类型作废');
    eq(p.stageIdx, 2, '强推本身推进阶段');
    const last = p.settled[p.settled.length - 1];
    eq(last.act, 'push', '结算记录落抢推动作');
    eq(last.res, 'advanced', '强推实情差仍带病推进');
    /* 后续阶段卡面走新家族 */
    const ins = P.makeInstance(s, p);
    eq(ins.coreKey, 'project.family.' + fam + '.done', '改道后卡面走新家族模板');
    /* 改道不破坏办完：收官阶段照常落成 */
    chain(s, p, o => o.act === 'push');            /* done 阶段强推推进办结 */
    ok(p.done, '改道后项目照常办成');
    ok(p.settled.some(x => x.stage === 'starter'), '改道不吞启动者贡献分');
  });
}

/* ---- 4：专项场景——选项只声明动作不带改道标；瞒报撞实情差进烂尾管道 ---- */
{
  const s = state(71030);
  const p = P.start(s, { size: 1.5, cluster: 'commerce_soe', typeKey: 'library' });
  const insInit = P.makeInstance(s, p);
  ok(insInit.opts.every(o => !o.divert), '专项选项不再带改道标（触发改由结算结果）');
  p.stageIdx = 1; p.k = 1;
  const insBuild = P.makeInstance(s, p);
  eq(insBuild.opts.map(o => o.act).join(','),
    'verify,condition,defer,conceal', '建设期专项四动作：计虚作报在第 4 档');
  p.truth = { calc: 0, fund: 0, build: 0 };   /* 实情全差：瞒报必撞 collapse */
  chain(s, p, o => o.act === 'conceal');
  ok(p.terminated, '专项项目瞒报撞实情差同样烂尾');
  eq(p.typeKey, 'library', '烂尾不走改道，专项场景不作废');
}

console.log('PASS project-divert-test（项目路径分叉：缩水/烂尾/改道/专项，' + checks + ' 项断言）');
