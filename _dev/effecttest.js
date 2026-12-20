/* 效应层机制断言：廉政风险（累积型） / 绩效处置阶梯 / 搁置代价 / 人脉概率 / 面板→政绩 / 条线区分
 * 用法：node _dev/effecttest.js
 * 只测「机制是否存在且方向正确」，不做平衡评价（平衡见 _dev/effectdiag.js）。
 *
 * 2026-11-08 口径（用户定稿）：
 *   · 风险是累积型，**数值越大越危险**（此前是反向的「廉洁度」，已废弃）
 *   · 绩效不合格：领导降级 → 至非领导；非领导培训一年 → 转岗再培训一年 → 劝退
 */
global.window = global;
var ST = require('./_loadall.js')();
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}
function near(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 0.01 : tol); }

/* ---------- 1. 风险属性存在、方向正确 ---------- */
console.log('\n[1] 廉政风险属性');
var s0 = ST.rt.engine.newRun(1, {});
ok(typeof s0.attrs.risk === 'number', '新开局有 risk 属性', 'risk=' + s0.attrs.risk);
ok(s0.core2 && s0.attrs.risk === s0.core2.ledgers.risk,
  '风险初值取自五本账 risk 账（新核心唯一真源）', s0.attrs.risk);
ok(s0.core2.ledgers.trust === 50 && s0.core2.ledgers.team === 55 &&
   s0.core2.ledgers.rep === 52 && s0.core2.ledgers.achievement === 0,
  '五本账初值 trust50/team55/rep52/政绩0');
ok(s0.attrs.clean === undefined, '旧的 clean 属性已移除');
ok(ST.model.ATTRS.some(function (a) { return a.key === 'risk' && a.name === '风险' && a.max === 100; }),
  'ATTRS 里 risk 名称为「风险」，上限 100');
ok(s0.attrs.risk < 40, '起步不是「一身干净」——干净要靠选择挣', s0.attrs.risk);

/* ---------- 2. 四档：越糊弄风险越高（累积型） ---------- */
console.log('\n[2] 四档对风险的方向');
var S = ST.cfg.settle.attrDelta;
ok(S.poor.risk > S.pass.risk && S.pass.risk > S.good.risk && S.good.risk > S.great.risk,
  'risk 按 差>合格>良好>优秀 递减（越大越危险）',
  [S.poor.risk, S.pass.risk, S.good.risk, S.great.risk].join(','));
ok(S.poor.risk > 0, '糊弄档堆高风险');
ok(S.great.risk < 0, '较真档压低风险');

/* ---------- 3. 五本账回归与风险传导（旧圈子漂移已删） ---------- */
console.log('\n[3] 五本账月度回归、风险账传导审查风险');
function ledgerAfter(init, months) {
  var s = ST.rt.engine.newRun(7, {});
  var core = s.core2;
  core.matters = []; core.projects = []; core.agenda = null; core.consequences = [];
  Object.keys(init).forEach(function (k) { core.ledgers[k] = init[k]; });
  for (var i = 0; i < months; i++) ST.svc.matterCore.advanceMonth(core, s.seed);
  ST.svc.matterCore.syncAttrs(s);
  return { ledgers: core.ledgers, risk: s.attrs.risk, review: s.reviewRisk || 0 };
}
var hiR = ledgerAfter({ risk: 85, trust: 92 }, 12);
var loR = ledgerAfter({ risk: 4, trust: 18 }, 12);
ok(hiR.ledgers.risk < 85 && hiR.ledgers.risk > 25,
  '高风险账向基线 25 回归（不靠圈子漂移）', hiR.ledgers.risk.toFixed(1));
ok(loR.ledgers.risk > 4 && loR.ledgers.risk < 25,
  '低风险账向基线 25 回归', loR.ledgers.risk.toFixed(1));
ok(hiR.ledgers.trust < 92 && loR.ledgers.trust > 18,
  '上级信任账向基线 52 双向回归',
  hiR.ledgers.trust.toFixed(1) + ' / ' + loR.ledgers.trust.toFixed(1));
ok(hiR.review > loR.review, '风险账更高 → 同步后审查风险更高',
  hiR.review.toFixed(1) + ' vs ' + loR.review.toFixed(1));
ok(hiR.risk === hiR.ledgers.risk, 'attrs.risk 与五本账 risk 同步一致');

/* ---------- 4. 涉腐选项直接抬风险 ---------- */
console.log('\n[4] 涉腐选项');
var s4 = ST.rt.engine.newRun(3, {});
var tpl = (ST.content.templates || []).filter(function (t) { return t.source !== 'incident'; })[0];
var dHonest = ST.svc.inst.optDelta(s4, 'great', 1, {}, tpl);
var dCorrupt = ST.svc.inst.optDelta(s4, 'great', 1, { corrupt: true }, tpl);
ok(dCorrupt.risk > dHonest.risk + 8, '涉腐档的风险增量显著更高',
  dCorrupt.risk + ' vs ' + dHonest.risk);
ok(dCorrupt.review > dHonest.review, '涉腐档当场留的审查线索更多');
ok(typeof dHonest.review === 'number', '审查线索走 d.review（与属性 risk 分离）');

/* ---------- 5. 搁置代价 ---------- */
console.log('\n[5] 搁置代价（久拖某来源 → 对应属性下滑）');
function skipRun(src, months) {
  var s = ST.rt.engine.newRun(11, {});
  var pool = (ST.content.templates || []).filter(function (t) { return t.source === src; });
  var t = pool[0];
  var trace = [];
  var before = { sub: s.attrs.sub, net: s.attrs.net, rep: s.attrs.rep, risk: s.reviewRisk || 0 };
  for (var i = 0; i < months; i++) {
    s.monthEvents = {
      items: [{ uid: 'x1', tplId: t.id }, { uid: 'x2', tplId: t.id }],
      done: []
    };
    ST.svc.gen.settleSkips(s);
    trace = trace.concat(s._lastSkipTrace || []);
  }
  return {
    sub: s.attrs.sub - before.sub, net: s.attrs.net - before.net,
    rep: s.attrs.rep - before.rep, risk: (s.reviewRisk || 0) - before.risk,
    log: trace
  };
}
var skB = skipRun('own', 8);
ok(skB.sub < -0.4, '久拖本线的事：僚属下降', 'sub ' + skB.sub.toFixed(2));
var skU = skipRun('bureau', 8);
ok(skU.net < -0.4, '久拖上级交办的事：人脉下降', 'net ' + skU.net.toFixed(2));
var skK = skipRun('key', 8);
ok(skK.net < -0.4, '久拖上级的事：人脉下降', 'net ' + skK.net.toFixed(2));
ok(skK.risk > 0, '久拖上级的事：审查风险上升', 'risk ' + skK.risk.toFixed(2));
var skP = skipRun('people', 8);
ok(skP.rep < -0.4, '久拖民生：口碑下降', 'rep ' + skP.rep.toFixed(2));
ok(skK.log.length > 0, '搁置代价有内部结算痕迹（不再写玩家可见月报）', JSON.stringify(skK.log.slice(0, 1)));

/* ---------- 6. 圈子 → 过会概率（D 工程：netBoost 改读 circle） ---------- */
console.log('\n[6] 上级信任（trust 账）→ 晋升过会概率');
function probWith(trust) {
  var s = ST.rt.engine.newRun(5, {});
  s.core2.ledgers.trust = trust;
  ST.svc.matterCore.syncAttrs(s);
  var r = ST.svc.promote.prob(s);
  return r ? r : null;
}
var pLo = probWith(10), pHi = probWith(95);
ok(pLo && pHi, 'prob 可计算');
ok(pHi.netBoost > 1 && pLo.netBoost < 1, 'netBoost 随上级信任账上下浮动',
  pLo.netBoost + ' / ' + pHi.netBoost);
ok(pHi.netBoost <= ST.cfg.effect.netProb.cap[1] + 1e-9, 'netBoost 封顶生效');
ok(pHi.p >= pLo.p, '信任高者总概率不低于信任低者', pLo.p + ' vs ' + pHi.p);

/* ---------- 7. 政绩只认项目核验（旧 panelYear 已停发） ---------- */
console.log('\n[7] 项目核验政绩 / 面板不再折政绩');
var s7 = ST.rt.engine.newRun(9, {});
var pol0 = ST.model.polTotal(s7);
var r7 = ST.rt.engine.panelYear(s7, []);
ok(r7 && r7.pol === 0 && r7.scope === 'matter-core',
  '新核心下 panelYear 停发（静态面板不折政绩）', JSON.stringify(r7));
ok(ST.model.polTotal(s7) === pol0, 'panelYear 不入政绩账');
var core7 = s7.core2;
var rej = ST.svc.matterCore.applyLedger(core7, { source: 'qa', reason: '普通处置想直接给政绩',
  achievement: { amount: 30, kind: 'option' } });
ok(rej.entry.rejectedAchievement && core7.ledgers.achievement === 0,
  '普通选项政绩被拒绝（须长期核验）');
var acc7 = ST.svc.matterCore.applyLedger(core7, { source: 'qa', reason: '项目建成核验',
  achievement: { amount: 42, kind: 'project-completed', projectId: 'qa-p1', account: 'line' } });
ok(acc7.ok && core7.ledgers.achievement === 42, '项目建成核验政绩入五本账');
ST.svc.matterCore.syncAttrs(s7);
ok(ST.model.polTotal(s7) === pol0 + 42, '核验政绩同步进晋升政绩账 polLedger',
  ST.model.polTotal(s7) + ' vs ' + (pol0 + 42));
ST.svc.matterCore.syncAttrs(s7);
ok(ST.model.polTotal(s7) === pol0 + 42, '重复同步不双记政绩');
var claw = ST.svc.matterCore.applyLedger(core7, { source: 'qa', reason: '项目烂尾追扣',
  achievement: { amount: -12, kind: 'project-failed-clawback', projectId: 'qa-p1', account: 'line' } });
ok(claw.ok && core7.ledgers.achievement === 30, '烂尾追扣政绩');

/* ---------- 8. 条线面板区分 ---------- */
console.log('\n[8] 条线区分度');
var s8 = ST.rt.engine.newRun(2, {});
function panOf(t, tier) {
  var go = null;
  (t.opts || []).forEach(function (o) { if (o.tier === tier) go = o; });
  var d = ST.svc.inst.optDelta(s8, tier, t.size || 1, (go && go.mods) || {}, t);
  var out = { gdp: 0, fin: 0, env: 0, debt: 0 };
  ['gdp', 'fin', 'env', 'debt'].forEach(function (f) {
    out[f] = ((d.panW && typeof d.panW[f] === 'number') ? d.panW[f] : 1) *
      (ST.cfg.settle.panelDelta[tier][f] || 0) * (t.size || 1);
  });
  return out;
}
function avgPan(cluster) {
  var list = (ST.content.templates || []).filter(function (t) { return t.source !== 'incident' && t.cluster === cluster; });
  var acc = { gdp: 0, fin: 0, env: 0, debt: 0, n: list.length };
  list.forEach(function (t) { var p = panOf(t, 'great'); ['gdp', 'fin', 'env', 'debt'].forEach(function (f) { acc[f] += p[f]; }); });
  if (acc.n) ['gdp', 'fin', 'env', 'debt'].forEach(function (f) { acc[f] /= acc.n; });
  return acc;
}
var cc = avgPan('commerce_soe'), ag = avgPan('agri_water'), ju = avgPan('justice');
ok(cc.gdp > ju.gdp * 3, '招商对 GDP 的推动远强于法检',
  cc.gdp.toFixed(2) + ' vs ' + ju.gdp.toFixed(2));
ok(ag.env > cc.env * 3, '农水对环境的改善远强于招商',
  ag.env.toFixed(3) + ' vs ' + cc.env.toFixed(3));
ok(cc.env < 0, '招商档会压环境（发展与环境的取舍）', cc.env.toFixed(4));
ok(cc.fin > ju.fin * 2, '招商对财政的贡献强于法检');

/* ---------- 9. 围猎压力 ---------- */
console.log('\n[9] 围猎压力随人脉/风险变化');
function expo(net, risk) {
  var s = ST.rt.engine.newRun(4, {});
  s.attrs.net = net; s.attrs.risk = risk;
  return ST.svc.gen.trapExposure(s);
}
ok(expo(90, 70) > expo(50, 12), '人脉广 + 风险高 → 围猎压力更高',
  expo(90, 70).toFixed(2) + ' vs ' + expo(50, 12).toFixed(2));
ok(expo(0, 0) === 0, '无人脉、零风险 → 围猎压力为 0');
ok(expo(100, 100) <= 1, '围猎压力上限为 1');

/* ---------- 10. 绩效记账：办杂事也是能力 ---------- */
console.log('\n[10] 绩效记账口径');
var PF = ST.cfg.score.perf;
ok(PF.tierScore.pass * PF.scale >= 60,
  '「每件都办妥」的年度绩效不低于 60（合格），不会被误判成不合格',
  PF.tierScore.pass * PF.scale);
function perfOf(tier, size) {
  var s = ST.rt.engine.newRun(21, {});
  ST.svc.perf.resetYear(s);
  for (var i = 0; i < 10; i++) ST.svc.perf.addTier(s, tier, size);
  return ST.svc.perf.yearScore(s).score;
}
var bigPass = perfOf('pass', 2.0), smallPass = perfOf('pass', 0.5);
ok(bigPass - smallPass <= 12 && bigPass > smallPass,
  '事件规模对绩效只有小幅影响（' + smallPass + ' vs ' + bigPass +
  '，同在合格档）—— 绩效衡量办得怎么样，不是办得多重要');
ok(perfOf('great', 1) >= 95, '全优秀 → 绩效接近满分', perfOf('great', 1));
ok(perfOf('poor', 1) === 0, '全糊弄 → 绩效为 0');

/* ---------- 11. 绩效不合格的处置阶梯（4.4） ---------- */
console.log('\n[11] 绩效不合格：领导降级 / 非领导培训→转岗→劝退');
/* 直接把当年绩效做成不合格（全 poor 累加器），避免依赖随机事件 */
function makeFailYear(s) {
  s.date = { y: s.date.y + 1, m: 1 };
  s.stats.months += 12;
  s.age++;
  s.acc = { sum: 0, count: 6, byTier: { poor: 6, pass: 0, good: 0, great: 0 } };
  s.perf = null;
  return ST.rt.engine.yearEnd(s);
}
var sL = ST.rt.engine.newRun(41, {});
sL.lv = 3;
sL.post.kind = 'chief';
if (ST.cfg.ranks.byLv) sL.post.title = ST.cfg.ranks.byLv(3).name;
var lvBefore = sL.lv;
makeFailYear(sL);
/* 2026-11-09 定规：降级也是调动，玩家择 1 岗——yearEnd 只弹「降级 1 选 1」，
 * 职级下降在择岗（offers.apply）落定后生效。 */
ok(sL.pendingOffer && sL.pendingOffer.type === 'demote' && sL.pendingOffer.list.length === 1,
  '领导职务绩效不合格 → 弹出「降级 1 选 1」待择岗');
ok(sL.lv === lvBefore, '择岗落定前职级不动（' + lvBefore + '→' + sL.lv + '）');
if (ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(sL, 'best');
ok(sL.lv === lvBefore - 1, '择岗落定后降一级（3→' + sL.lv + '）');
ok(!sL.perfPlan, '领导走降级通道，不进入培训计划');

var sN = ST.rt.engine.newRun(42, {});
sN.lv = 0;
sN.post.kind = 'staff';
makeFailYear(sN);
ok(sN.perfPlan && sN.perfPlan.stage === 1, '非领导第一次不合格 → 进入为期一年的培训期');
ok(!sN.over, '培训期不结束本局，还留着机会');

makeFailYear(sN);
ok(sN.perfPlan && sN.perfPlan.stage === 2, '培训期仍不合格 → 转岗并重新培训（阶段 2）');
ok(!sN.over, '转岗后仍有最后一次机会');
ok(sN.pendingOffer && sN.pendingOffer.type === 'rotate', '培训转岗待玩家选定岗位');
ST.rt.engine.resolvePending(sN, 'best');

makeFailYear(sN);
ok(!!sN.over && sN.over.reason === 'dismiss', '第二次培训仍不合格 → 劝退，本局结束');
ok(!!(sN.over && sN.over.ending && sN.over.ending.key === 'dismissed'),
  '结局归「黯然去职」档', sN.over && sN.over.ending && sN.over.ending.name);

var sN2 = ST.rt.engine.newRun(43, {});
sN2.lv = 0; sN2.post.kind = 'staff';
makeFailYear(sN2);                       /* 进入培训期 */
sN2.acc = { sum: 60, count: 6, byTier: { poor: 0, pass: 6, good: 0, great: 0 } };
sN2.date = { y: sN2.date.y + 1, m: 1 }; sN2.stats.months += 12; sN2.age++;
var okY = ST.rt.engine.yearEnd(sN2);
ok(!sN2.perfPlan, '培训期内考核合格 → 留任，状态清零');
ok(!sN2.over, '留任后本局继续');

/* ---------- 12. 退居二线：健康是当期状态，闲职不是终点站 ----------
 * 用户 2026-11-09 二次澄清原文：「健康低于 60 只是一个当时的状态……但如果后续
 * 健康回升了，也确实符合晋升条件同样要允许，不能一入闲职部门就未来一眼看到头。
 * 闲职部门只是晋升概率低，不是没有。调动考察的时候，本身闲职概率就低、健康也不行，
 * 概率只会更低。」 */
console.log('\n[12] 闲职：健康是当期状态，不是终点站');
function idleState(h) {
  var s = ST.rt.engine.newRun(51, {});
  s.lv = 4; s.post.kind = 'inner'; s.post.core = 0.2; s.post.band = 'county';
  s.post.idle = true;
  s.attrs.health = h;
  /* 年限拨长，隔离出「健康 / 闲职」这两个变量，避免被最低任职年限挡住 */
  s.stats.months = 180; s.lastPromoMonth = 0; s.lastMoveMonth = 60;
  s.lvYears = 15; s.postYears = 10; s.stayFix = 1.0;
  return s;
}
var sI0 = idleState(40);
var prI0 = ST.svc.promote.tryPromote(sI0, { org: true });
ok(prI0.called,
  '闲职 + 健康 40 → 仍列晋升考察，去向另判', prI0.reason);

var sI1 = idleState(80);
var prI1 = ST.svc.promote.tryPromote(sI1, { org: true });
ok(prI1.called, '闲职 + 健康 80（已回升）→ 重新列入考察，不是一眼看到头',
  JSON.stringify({ called: prI1.called, p: prI1.info && prI1.info.p, reason: prI1.reason }));
ok(prI0.info.p === prI1.info.p && prI0.ok === prI1.ok,
  '同种子只改健康，晋升概率与结果一致');

var sIdleA = idleState(80), sIdleB = idleState(80);
sIdleB.post.idle = false;
ok(ST.svc.promote.moveScore(sIdleA).score < ST.svc.promote.moveScore(sIdleB).score,
  '闲职的调动综合分折减（「本身闲职概率就低」）',
  ST.svc.promote.moveScore(sIdleA).score + ' < ' + ST.svc.promote.moveScore(sIdleB).score);

var fI0 = ST.svc.promote.flatRules(idleState(40));
ok(fI0.kind === 'stay', '闲职 + 健康 40 → 原地休养，不参与重用/轮岗', fI0.reason);
var fI1 = ST.svc.promote.flatRules(idleState(80));
ok(fI1.kind !== 'stay', '闲职 + 健康 80 且任期届满 → 重新参与重用/轮岗', fI1.kind + ' / ' + fI1.reason);

/* 晋升落地：健康回升的闲职必须能落到实职，不能被引擎再钉回闲职池
 * 2026-11-22 口径修正：地方人大主任/乡镇人大主席由委员会书记兼任，不单独出候选。
 * 旧断言依赖「主任@县人大」这个违规岗作为该场景唯一晋升去向——剔除后此处
 * promote 候选为空是正确行为。留守「重新列入考察」（上方 prI1.called），
 * 本处改为验证「有 offer 则落地实职、无 offer 也不被钉回闲职池」。 */
var sL2 = idleState(80);
var origTP = ST.svc.promote.tryPromote;
ST.svc.promote.tryPromote = function (ss) {
  var inf = origTP.call(ST.svc.promote, ss, { org: true });
  return { called: true, ok: true, info: inf.info || { p: 1, S: 1 } };
};
ST.rt.engine.personnelWindow(sL2, true);
ST.svc.promote.tryPromote = origTP;
ok(!sL2.pendingOffer || sL2.pendingOffer.type !== 'promote' ||
   (sL2.pendingOffer.list || []).every(function (c) {
     return !(c.sys === 'peoplecongress' && c.band !== 'national' &&
              (c.title === '主任' || c.title === '主席'));
   }),
  '闲职回升的晋升候选不再含独立人大主任/主席岗',
  sL2.pendingOffer && (sL2.pendingOffer.list || []).map(function (c) { return c.title; }).join('/'));
if (sL2.pendingOffer) {
  ST.svc.offers.apply(sL2, 0);
  ok(!sL2.post || !sL2.post.idle, '落地实职后闲职标记随换岗清除', sL2.post && sL2.post.idle);
} else {
  /* 该极端 state（内设闲职、其他口全不合格）剔除违规人大主任岗后无晋升去向——
   * 正确行为：不强行造岗，保持原状；「重新列入考察」已由 prI1.called 守护。 */
  ok(true, '无合法晋升去向时不强造岗位（独立人大主任岗已按兼任口径剔除）');
}

/* ---------- 13. 风评清廉：低风险的回报（用户 2026-11-09「按你说的该」） ---------- */
console.log('\n[13] 风评清廉：风险停在安全区才有的一点回报');
var FAMEX = ST.cfg.effect.fame;
ok(!!FAMEX && FAMEX.riskAt === 20, '安全区上沿为 20（风险 0~20 是安全区）');
function fameRate(risk, seeds) {
  var hit = 0, n = 0;
  for (var i = 0; i < (seeds || 120); i++) {
    var st = ST.rt.engine.newRun(2000 + i, {});
    st.attrs.risk = risk;
    for (var y = 0; y < 8; y++) {
      st.date.y = 25 + y;
      if (ST.rt.engine.rollFame(st, []).hit) hit++;
      n++;
    }
  }
  return hit / n;
}
var rLow = fameRate(3), rEdge = fameRate(20), rHigh = fameRate(45);
ok(rHigh === 0, '风险 45（出了安全区）→ 一次都不触发', (rHigh * 100).toFixed(1) + '%');
ok(rLow > rEdge, '风险越低触发概率越高（3 → ' + (rLow * 100).toFixed(1) +
  '%，20 → ' + (rEdge * 100).toFixed(1) + '%）');
ok(rLow > 0.05 && rLow < 0.30, '触发率是「小概率」而非「必得」', (rLow * 100).toFixed(1) + '%');
var sF = ST.rt.engine.newRun(77, {});
sF.attrs.risk = 5;
sF.fame = { y: sF.date.y, hit: true };
var sN = ST.rt.engine.newRun(77, {});
sN.attrs.risk = 5;
sN.fame = { y: sN.date.y, hit: false };
ok(ST.svc.promote.S(sF).S > ST.svc.promote.S(sN).S + 0.03,
  '命中当年 S 上调', ST.svc.promote.S(sF).S.toFixed(3) + ' vs ' + ST.svc.promote.S(sN).S.toFixed(3));
ok(ST.svc.promote.prob(sF).p > ST.svc.promote.prob(sN).p,
  '命中当年过会概率更高', ST.svc.promote.prob(sF).p + ' vs ' + ST.svc.promote.prob(sN).p);
sF.fame = { y: sF.date.y - 1, hit: true };
ok(!ST.svc.promote.fameOn(sF), '跨年自动作废，不带到下一年');

/* ---------- 14. 配置自检 ---------- */
console.log('\n[14] 配置自检');
var errs = ST.cfg.check().filter(function (x) { return !x.ok; });
ok(errs.length === 0, '全部配置自检通过', errs.map(function (x) { return x.key + ':' + x.msg; }).join('; '));

/* 事件来源配平的断言见 platform/tests/source-balance.test.js：
 * 它必须在**独立进程**里跑 —— 本文件前面的用例会推进引擎状态，
 * 实测同一段抽样在本进程内会多出固定的 21 次「六月同源」，污染结果。 */

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
