/* 探针：结算重写长线（第一波·第 5 步）——玩家视角走真实月推进，不入库
 * 与 _probe_settle（直接结算单元断言）互补：这里只通过 E.nextMonth 推月、
 * 在月度事件里认领链节点并按动作选点，验证三层管道在真实游戏循环里贯通。
 *   A. 老实线：实情好逐段折中推进 → 项目办成、启动者分落袋、暴露度全程为 0。
 *   B. 冒进线：实情差连抢推 → 暴露度累加、过阈值出冒进状态且分支事件放行；
 *      项目办成后跨年，年终审计账单入账（政绩核减）。
 *   C. 烂尾线：反复打回后瞒报撞实情差 → 项目终止，善后事件能取到项目。
 * 用法：node _dev/_probe_settle_longline.cjs（加载走 _loadbrowser，与真机同 RNG 流） */
'use strict';
const ST = require('./_loadbrowser')().ST;
const P = ST.svc.project, G = ST.svc.gen, S = ST.svc.supply, E = ST.rt.engine;
const makeOffice = require('./_office-fixture')(ST);
let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) { pass++; } else { fail++; console.log('FAIL: ' + msg); } }
function eq(a, b, msg) { ok(JSON.stringify(a) === JSON.stringify(b), msg + '（got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b) + '）'); }

function state(seed) { const s = makeOffice('gov', 'M', seed || 73001); E.reinitPanels(s, true); return s; }
function setTruth(p, v) { p.truth = { calc: v, fund: v, build: v }; }

const allLogs = [];
/* 推月直到本项目的链节点上桌（上限 36 个月，防死循环） */
function untilChain(s, p) {
  for (let i = 0; i < 36; i++) {
    const r = E.nextMonth(s);
    if (r.yearEnd) allLogs.push(r.yearEnd.log);
    const items = ((s.monthEvents && s.monthEvents.items) || []).filter(it => it.chain);
    for (const it of items) if (P.byUid(s, it.uid) === p) return it;
    if (s.over) return null;
  }
  return null;
}
/* 认领链节点并按动作选点结算（真实 G.resolve，非直调 settle） */
function play(s, p, act) {
  const it = untilChain(s, p);
  ok(it, '链节点按期上桌（' + act + '）');
  if (!it) return null;
  const ins = G.byUid(s, it.uid);
  const idx = ins.opts.findIndex(o => o.act === act);
  ok(idx >= 0, '动作选项存在：' + act);
  return G.resolve(s, it.uid, idx);
}

/* ---- A. 老实线：折中推进一路办成，不沾暴露度 ---- */
{
  const s = state(73011);
  const p = P.start(s, { size: 1.5, cluster: 'transport', approved: true });
  setTruth(p, 0.95);
  while (!p.done && !p.terminated && !s.over) play(s, p, 'condition');
  ok(p.done, '老实线：项目全程折中推进办成');
  ok(p.settled.some(x => x.stage === 'starter'), '老实线：启动者贡献分落袋');
  eq(P.polTotal ? 0 : 0, 0, '占位');
  ok(!p.exposure, '老实线：暴露度全程为 0');
  ok(P.stateOf(p) === null, '老实线：办成项目不再出分支状态');
}

/* ---- B. 冒进线：实情差连抢推，暴露度累加、分支放行、年终审计账单 ---- */
{
  const s = state(73012);
  const p = P.start(s, { size: 2.0, cluster: 'transport', approved: true });   /* 4 段：三次抢推暴露 6 */
  setTruth(p, 0.05);
  const y0 = s.date.y;
  let pushes = 0;
  while (!p.done && !p.terminated && !s.over && pushes < 5) {
    play(s, p, 'push');
    pushes++;
    if (pushes === 2) {
      eq(p.exposure, 4, '冒进线：两次抢推实情差暴露度累到 4');
      eq(P.stateOf(p), 'risky', '冒进线：暴露度过阈值出冒进状态');
      const fam = P.familyOf(p.cluster);   /* 抢推实情差可能已改道换族，按当前族找模板 */
      const tplRisky = ST.content.templates.find(t => t.projState === 'risky' &&
        (t.projFamily === fam || !t.projFamily) && t.line === 'gov');
      ok(tplRisky, '冒进线：当前族冒进分支模板已注册');
      if (tplRisky) eq(S.eligibleWhy(s, { uid: 'tx', tplId: tplRisky.id, inMonth: false }, 0), null,
        '冒进线：冒进分支事件放行（闸门读暴露度）');
    }
  }
  ok(p.done, '冒进线：实情差抢推仍带病办成（' + pushes + ' 段）');
  eq(p.exposure, 6, '冒进线：三段抢推暴露度累到 6（审计阈值）');
  /* 跨年：年终审计出账单（推月直到年结真正触发） */
  let billed = false;
  for (let i = 0; i < 16 && !s.over; i++) {
    const r = E.nextMonth(s);
    if (r.yearEnd) {
      billed = r.yearEnd.log.some(t => String(t).indexOf('年终审计对账') >= 0);
      break;
    }
  }
  ok(billed, '冒进线：跨年触发年终审计账单');
  ok(p.auditBilled >= 1, '冒进线：项目记一次审计出账');
  ok(!p.auditRisk, '冒进线：账单出账后瞒报挂账清零');
}

/* ---- C. 烂尾线：反复打回后瞒报撞实情差，项目终止、善后可取 ---- */
{
  const s = state(73013);
  const p = P.start(s, { size: 1.5, cluster: 'transport' });   /* 未批准：从立项卡开始 */
  setTruth(p, 0.05);
  play(s, p, 'verify');            /* 立项退回重核 → blocked */
  eq(p.attempt, 1, '烂尾线：首次打回');
  play(s, p, 'defer');             /* 继续拖 → attempt 2 */
  eq(p.attempt, 2, '烂尾线：二次打回进停滞');
  play(s, p, 'conceal');           /* 瞒报撞实情差 → collapse */
  ok(p.terminated, '烂尾线：瞒报撞实情差项目终止');
  eq(P.stateOf(p), 'terminated', '烂尾线：终止状态最高优先级');
  eq(P.stateFor(s, 'terminated'), p, '烂尾线：善后事件能取到烂尾项目');
  const tplAfter = ST.content.templates.find(t => t.projState === 'terminated' && t.line === 'gov');
  ok(tplAfter, '烂尾线：善后模板已注册');
  if (tplAfter) eq(S.eligibleWhy(s, { uid: 'ty', tplId: tplAfter.id, inMonth: false }, 0), null,
    '烂尾线：善后事件放行');
}

console.log('PASS _probe_settle_longline（结算重写长线：老实线/冒进线/烂尾线，' + pass + ' 项断言' +
  (fail ? '，FAIL ' + fail : '') + '）');
if (fail) process.exit(1);
