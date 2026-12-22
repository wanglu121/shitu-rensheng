/* 效应层机制断言：廉政风险（累积型） / 绩效处置阶梯 / 搁置代价 / 人脉概率 / 面板→政绩 / 条线区分
 * 用法：node _dev/effecttest.js
 * 只测「机制是否存在且方向正确」，不做平衡评价（平衡与画像分离度见 _dev/player-sim-test.js）。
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
/* 旧 cfg.settle.attrDelta 已随旧种子系统全删（方案A）；现行真源是
 * 条线池选项 effects，按策略聚合 36 线全部种子验方向。 */
console.log('\n[2] 四档对风险的方向（条线池选项聚合）');
var MC = ST.svc.matterCore;
var stratAgg = {};
Object.keys(MC.LINE_PROFILES).forEach(function (line) {
  MC.lineMatters(line).forEach(function (m) {
    (m.options || []).forEach(function (o) {
      var a = stratAgg[o.strategy] || (stratAgg[o.strategy] = { n: 0, risk: 0, perf: 0 });
      a.n++; a.risk += (o.effects && o.effects.risk) || 0;
      a.perf += (o.effects && o.effects.perf) || 0;
    });
  });
});
function stratAvg(k, f) { return stratAgg[k][f] / stratAgg[k].n; }
ok(stratAgg.robust.n > 1000 && stratAgg.delay.n > 1000,
  '条线池四策略样本充足', JSON.stringify(Object.keys(stratAgg).map(function (k) {
    return k + ':' + stratAgg[k].n; })));
ok(stratAvg('delay', 'risk') > stratAvg('aggressive', 'risk') &&
   stratAvg('aggressive', 'risk') > stratAvg('harmonious', 'risk') &&
   stratAvg('harmonious', 'risk') > stratAvg('robust', 'risk'),
  'risk 按 拖延>强推>圆融>较真 递减（越大越危险）',
  ['delay', 'aggressive', 'harmonious', 'robust'].map(function (k) {
    return k + '=' + stratAvg(k, 'risk').toFixed(2); }).join(','));
ok(stratAvg('delay', 'risk') > 0, '拖延档堆高风险');
ok(stratAvg('robust', 'risk') < 0, '较真档压低风险');
ok(stratAvg('robust', 'perf') > stratAvg('delay', 'perf'),
  '较真档绩效高于拖延档');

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
/* 旧模板 optDelta 已删；现行涉腐路径是突发围猎：aggressive=接受
 * 好处（红线+处分事实+暴露后果），robust=拒绝留痕。 */
console.log('\n[4] 围猎接受 vs 拒绝');
function temptationRun(strategy) {
  var s = ST.rt.engine.newRun(3, {});
  var core = s.core2;
  var profile = MC.profileForState(s);
  var m = MC.createNonLineMatter(core, profile, 'line', 'temptation',
    { sudden: true });
  var riskBefore = core.ledgers.risk;
  MC.transition(core, m, 'active', '突发弹窗处置');
  var opt = m.options.filter(function (o) { return o.strategy === strategy; })[0];
  var r = MC.resolveMatter(core, m, opt);
  return { s: s, core: core, m: m, opt: opt, r: r,
    riskDelta: core.ledgers.risk - riskBefore };
}
var tAccept = temptationRun('aggressive');
var tRefuse = temptationRun('robust');
ok(tAccept.r.ok && tRefuse.r.ok, '围猎两档均可处置');
ok(tAccept.opt.redline === true && !tRefuse.opt.redline,
  '接受档标红线、拒绝档不标');
ok(tAccept.riskDelta > tRefuse.riskDelta + 4,
  '接受围猎的风险增量显著高于拒绝',
  tAccept.riskDelta.toFixed(1) + ' vs ' + tRefuse.riskDelta.toFixed(1));
ok(tAccept.core.temptationAccepted === 1 && !tRefuse.core.temptationAccepted,
  '接受次数只在接受档记账');
ok((tAccept.core.consequences || []).some(function (c) {
    return c.kind === 'temptation-exposure' && c.status === 'pending'; }) &&
   !(tRefuse.core.consequences || []).some(function (c) {
    return c.kind === 'temptation-exposure'; }),
  '接受档排暴露核查后果、拒绝档不排');
ok((tAccept.core.redlineLog || []).length > (tRefuse.core.redlineLog || []).length ||
   (tAccept.core.pendingDisciplineFacts || []).length >
     (tRefuse.core.pendingDisciplineFacts || []).length,
  '接受档留红线/处分事实痕迹');

/* ---------- 5. 搁置代价 ---------- */
/* 旧 settleSkips 已删；现行口径：未亲办进下月自动交办/暂缓，
 * 暂缓代价最重（信任/口碑跌、风险涨、绩效低），且排回报后果，
 * 不是免费消失。 */
console.log('\n[5] 暂缓/交办代价（处置梯度 + 真实入账）');
var D = MC.DISPOSITIONS;
ok(D['defer-observe'].effects.risk > D['push-downward'].effects.risk &&
   D['push-downward'].effects.risk > D['delegate-deputy'].effects.risk,
  '风险代价 暂缓>压下级>交副职');
ok(D['defer-observe'].perf < D['push-downward'].perf &&
   D['push-downward'].perf < D['delegate-deputy'].perf,
  '处置绩效 暂缓<压下级<交副职');
function disposeRun(action) {
  var s = ST.rt.engine.newRun(11, {});
  var core = s.core2;
  var m = core.matters.filter(function (x) {
    return ['inbox','active'].indexOf(x.status) >= 0 && !x.required &&
      !x.interrupt && !MC.isMeetingMatter(x) && x.source !== 'routine-briefing';
  })[0];
  var before = { trust: core.ledgers.trust, rep: core.ledgers.rep,
    risk: core.ledgers.risk };
  var r = MC.disposeMatter(core, m, action, { automatic: true });
  return { core: core, m: m, r: r,
    trust: core.ledgers.trust - before.trust,
    rep: core.ledgers.rep - before.rep,
    risk: core.ledgers.risk - before.risk };
}
var dDefer = disposeRun('defer-observe');
var dDelegate = disposeRun('escalate-supervisor');
ok(dDefer.r.ok && dDelegate.r.ok, '暂缓与交办均可处置');
ok(dDefer.risk > dDelegate.risk && dDefer.trust < dDelegate.trust &&
   dDefer.rep < dDelegate.rep,
  '暂缓入账代价重于交办（风险/信任/口碑）',
  'risk ' + dDefer.risk.toFixed(2) + '>' + dDelegate.risk.toFixed(2));
ok(dDefer.m.deferrals === 1 && dDefer.m.status === 'escalated',
  '暂缓记 deferrals 且事项升级不消失');
ok((dDefer.core.consequences || []).some(function (c) {
    return c.kind === 'disposition-return' && c.status === 'pending'; }),
  '暂缓排回报后果进队列');
ok((dDefer.core.handlingLog || []).some(function (x) {
    return x.action === 'defer-observe' && x.automatic; }),
  '自动暂缓有内部处置痕迹');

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

/* ---------- 8. 条线区分 ---------- */
/* 旧 panelDelta/模板 cluster 已删；现行区分真源是 36 线
 * LINE_PROFILES（工具箱/长项目/领域对象）与条线种子池。 */
console.log('\n[8] 条线区分度（36 线项目与对象）');
var lineIds = Object.keys(MC.LINE_PROFILES);
ok(lineIds.length === 36, '合并条线 36 条', lineIds.length);
var projIds = {}, projDup = 0, projTotal = 0, emptyLines = [];
lineIds.forEach(function (line) {
  var prof = MC.LINE_PROFILES[line];
  (prof.projects || []).forEach(function (pr) {
    projTotal++;
    if (projIds[pr.id]) projDup++;
    projIds[pr.id] = line;
  });
  if (!MC.lineMatters(line).length) emptyLines.push(line);
});
ok(projTotal >= 36 * 3 && projDup === 0,
  '每线长项目齐备且项目 id 跨线不重复', projTotal + ' 个项目');
ok(emptyLines.length === 0, '36 线种子池均非空', emptyLines.join(','));
function lineObjects(line) {
  var seen = {};
  MC.lineMatters(line).forEach(function (m) {
    if (m.context && m.context.object) seen[m.context.object] = true;
  });
  return Object.keys(seen);
}
var devObj = lineObjects('dev'), courtObj = lineObjects('court'),
  agriObj = lineObjects('agri');
function overlap(a, b) {
  return a.filter(function (x) { return b.indexOf(x) >= 0; }).length;
}
ok(devObj.length >= 8 && courtObj.length >= 8 && agriObj.length >= 8,
  '发改/法院/农业领域对象各自成池',
  devObj.length + '/' + courtObj.length + '/' + agriObj.length);
ok(overlap(devObj, courtObj) === 0 && overlap(devObj, agriObj) === 0 &&
   overlap(courtObj, agriObj) === 0,
  '三线决策对象互不重叠（不是换名同题）');
ok(/投资|产业|能源|市场/.test(JSON.stringify(MC.LINE_PROFILES.dev.toolbox)) &&
   /审判|执行|立案|庭/.test(JSON.stringify(MC.LINE_PROFILES.court.toolbox)),
  '工具箱按线职能分化（发改管投资市场、法院管审判执行）');

/* ---------- 9. 围猎/突发调度 ---------- */
/* 旧 trapExposure 已删；现行突发层独立调度：约 0.87 次/年、
 * 同年间隔≥2 月、首月不出、确定性排期读档不重抽。 */
console.log('\n[9] 突发层调度频率与间隔');
var schedTotal = 0, schedYears = 0, schedBad = 0;
for (var sd = 0; sd < 200; sd++) {
  for (var yr = 1; yr <= 10; yr++) {
    var ms = MC.suddenScheduleMonths({ seed: 9000 + sd }, yr);
    schedTotal += ms.length; schedYears++;
    ms.forEach(function (mm, i) {
      if (mm < 2 || mm > 12) schedBad++;
      if (i && mm - ms[i - 1] < 2) schedBad++;
    });
  }
}
var schedAvg = schedTotal / schedYears;
ok(schedAvg > 0.6 && schedAvg < 1.2,
  '突发年均约 0.87 次（不泛滥不消失）', schedAvg.toFixed(2) + ' 次/年');
ok(schedBad === 0, '排期首月不出、同年间隔至少 2 个月');
var schedA = MC.suddenScheduleMonths({ seed: 424242 }, 3).join(',');
var schedB = MC.suddenScheduleMonths({ seed: 424242 }, 3).join(',');
ok(schedA === schedB, '同种子排期确定性复现（读档不重抽）');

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
