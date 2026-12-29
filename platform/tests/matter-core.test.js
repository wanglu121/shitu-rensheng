'use strict';
/* Matter 持久状态机与后果队列验收。 */
const fs = require('fs');
const path = require('path');
const load = require('../../_dev/_loadall');

function run() {
  const out = [];
  const t = (name, ok, error) => out.push({ name, ok: !!ok, error: error || '' });
  let ST;
  try { ST = load(); } catch (e) {
    return [{ name: '加载游戏运行时', ok: false, error: String(e.message || e) }];
  }
  const MC = ST.svc.matterCore;

  const s = {}; MC.init(s); const core = s.core2; core.month = 1;
  const agenda = MC.buildAgenda(core);
  t('主官月度定额6事项+1会议全办', agenda.length === 7 && core.agenda.inboxSize === 7 &&
    core.agenda.attentionBudget === 7 && core.agenda.attentionUsed === 0 && core.agenda.attentionRemaining === 7);
  t('事项实体含座位/参与者/资源/期限/历史',
    agenda.every(m => m.id && m.seedId && m.source && m.seat && m.actors.length &&
      m.resources && m.deadlineMonth && m.history.length && Array.isArray(m.consequences)));
  t('议程事项进入active状态', agenda.every(m => m.status === 'active'));
  t('同月重复构建议程幂等', MC.buildAgenda(core).map(m => m.id).join() === agenda.map(m => m.id).join());

  const illegal = MC.transition(core, agenda[0], 'inbox', '非法回退测试');
  t('非法状态迁移被拒绝', !illegal.ok && illegal.error === 'illegal-transition' && agenda[0].status === 'active');

  const delayMatter = agenda.find(m => !MC.isMeetingMatter(m) && m.options.some(o => o.strategy === 'delay'));
  const delayOption = delayMatter.options.find(o => o.strategy === 'delay');
  const delayed = MC.resolveMatter(core, delayMatter, delayOption);
  t('延期选择使事项升级并排入后果队列',
    delayed.ok && delayMatter.status === 'escalated' &&
    core.consequences.some(c => c.originMatterId === delayMatter.id && c.status === 'pending'));

  core.agenda.handledMatterIds = agenda.map(m => m.id);
  MC.advanceMonth(core, 20261218);
  t('后果未到期时事项保持升级状态', delayMatter.status === 'escalated');
  MC.advanceMonth(core, 20261218);
  t('延期后果到期后事项重新激活',
    delayMatter.status === 'active' &&
    core.consequences.some(c => c.originMatterId === delayMatter.id && c.status === 'fired'));

  const s2 = {}; MC.init(s2); const core2 = s2.core2; core2.month = 1;
  const first = MC.buildAgenda(core2);
  t('定额全办收件箱等于办理能力',
    first.length === 7 && core2.agenda.attentionBudget === 7);

  const s3 = {}; MC.init(s3); const core3 = s3.core2; core3.month = 1;
  const seedMatter = MC.buildAgenda(core3).find(m => m.weight >= 3) || MC.buildAgenda(core3)[0];
  const robust = seedMatter.options.find(o => o.strategy === 'robust');
  MC.resolveMatter(core3, seedMatter, robust);
  t('重大事项进入授权或监测状态',
    ['awaiting_authorization', 'monitoring'].includes(seedMatter.status) &&
    seedMatter.consequences.length > 0);

  /* 第2步：会议授权不是独立卡，而是 Matter 子状态。 */
  function authMatter(result) {
    const st = {}; MC.init(st); const c = st.core2; c.month = 1;
    const m = MC.createMatter(c, { seedId: 'auth-' + result, title: '重大资金安排', body: '需要会议授权',
      source: 'test', weight: 3, status: 'active',
      options: [{ label: '提交会议审议', strategy: 'robust', effects: { perf: 88, trust: 2 } }] });
    MC.resolveMatter(c, m, m.options[0]);
    return { c, m };
  }
  const authAdopt = authMatter('adopted');
  t('重大事项生成授权议程记录route/participants/positions',
    authAdopt.m.status === 'awaiting_authorization' && authAdopt.m.authorization.route &&
    authAdopt.m.authorization.participants.length >= 5 && authAdopt.m.authorization.positions.length >= 5);
  MC.decideAuthorization(authAdopt.c, authAdopt.m, 'adopted');
  t('会议批准进入implementing', authAdopt.m.status === 'implementing' && authAdopt.m.scopeFactor === 1);
  const authModify = authMatter('modified');
  MC.decideAuthorization(authModify.c, authModify.m, 'modified');
  t('会议修改进入implementing且范围收缩', authModify.m.status === 'implementing' && authModify.m.scopeFactor === 0.6);
  const authDefer = authMatter('deferred');
  MC.decideAuthorization(authDefer.c, authDefer.m, 'deferred');
  t('会议暂缓升级并排后果', authDefer.m.status === 'escalated' &&
    authDefer.c.consequences.some(x => x.kind === 'authorization-retry' && x.status === 'pending'));
  MC.advanceMonth(authDefer.c, 1);
  t('暂缓后果到期重新进入授权', authDefer.m.status === 'awaiting_authorization' && authDefer.m.authorization.status === 'pending');
  const authReject = authMatter('rejected');
  MC.decideAuthorization(authReject.c, authReject.m, 'rejected');
  t('会议否决关闭事项', authReject.m.status === 'closed' && authReject.m.authorization.result === 'rejected');

  /* 项目是长周期 Matter，普通月份不进议程，节点/异常/验收才生成子事项。 */
  const sp = {}; MC.init(sp); const cp = sp.core2; cp.month = 1;
  const projectMatters = MC.ensureProjectMatters(cp);
  t('每个core project都有对应Matter实体',
    projectMatters.length === cp.projects.length && cp.projects.every(p => p.projectMatterId && MC.findMatter(cp, p.projectMatterId)));
  const agendaP = MC.buildAgenda(cp);
  t('普通月份项目本体只进简报不占议程', agendaP.every(m => m.kind !== 'project'));
  const proj = cp.projects[0]; proj.progress = 24; proj.risk = 65;
  MC.advanceProjects(cp, 20261218);
  const nodes = cp.matters.filter(m => m.kind === 'project-node' && m.projectId === proj.id);
  t('项目关键节点/异常生成议程子事项', nodes.length >= 1 && nodes.every(m => m.projectMatterId === proj.projectMatterId));
  proj.status = 'operating'; proj.progress = 100; MC.syncProjectMatter(cp, proj.id);
  t('项目状态与Matter状态同步', MC.findMatter(cp, proj.projectMatterId).status === 'monitoring');

  /* 突发层独立通道：不进收件箱、不挤普通事项、不占名额。 */
  const si = {}; MC.init(si); const ci = si.core2; ci.month = 1;
  const before = MC.buildAgenda(ci).map(m => m.id);
  const interrupt = MC.createInterrupt(ci, { title: '养老机构夜间失火', body: '需要立即疏散并核查值守。' });
  t('突发独立通道不挤收件箱不占名额',
    ci.agenda.matterIds.join() === before.join() &&
    (ci.agenda.incidentIds || []).includes(interrupt.id) &&
    interrupt.attentionCost === 0 && MC.attentionCostOf(interrupt) === 0 &&
    MC.disposeMatter(ci, interrupt, 'defer-observe').ok === false);

  /* 日常自动结算，只异常升级。首月适应最多2件+真实事项，异常入箱用次月验。 */
  const sr = {}; MC.init(sr); const cr = sr.core2; cr.month = 2;
  const routineOk = MC.createRoutine(cr, { title: '救助发放监测', metric: 20, threshold: 70 });
  const settled = MC.settleRoutine(cr, routineOk);
  t('日常正常自动结算进简报日志', settled.ok && !settled.escalated && routineOk.status === 'closed' &&
    cr.routineLog.some(r => r.matterId === routineOk.id && r.result === '日常运行正常，已办结'));
  const routineBad = MC.createRoutine(cr, { title: '机构值守异常', metric: 90, threshold: 70 });
  const escalated = MC.settleRoutine(cr, routineBad);
  t('日常异常升级为议程事项', escalated.ok && escalated.escalated && routineBad.status === 'active' &&
    MC.buildAgenda(cr).some(m => m.id === routineBad.id));

  /* 县民政 UI instances/resolve 仍可用，授权事项以同一 Matter 呈现。 */
  const uiState = {
    seed: 20261218, date: { y: 2027, m: 1 }, attrs: {}, monthEvents: { items: [], done: [], slotN: 4 }, cvLog: [],
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县民政局', sys: 'gov',
      org: { top: '临湖县民政局', band: 'county' }, prov: '河东省', city: '安平市', county: '临湖县' }
  };
  MC.init(uiState); uiState.core2.month = 1;
  const uiAgenda = MC.buildAgenda(uiState.core2, uiState);
  const major = uiAgenda.find(m => m.weight >= 3 && !MC.isMeetingMatter(m)) || uiAgenda.find(m => !MC.isMeetingMatter(m));
  major.weight = 3;
  const uiInstances = MC.monthlyInstances(uiState);
  const majorIns = uiInstances.find(x => x.matterId === major.id);
  const rec = MC.resolveInstance(uiState, majorIns.uid, 0);
  t('县民政instances/resolve可用且重大事项进授权',
    uiInstances.length >= 4 && rec && major.status === 'awaiting_authorization' && !!major.authorization);
  uiState.core2.agenda = null;
  const authIns = MC.monthlyInstances(uiState).find(x => x.matterId === major.id);
  const authRec = authIns && MC.resolveInstance(uiState, authIns.uid, 1);
  t('授权议程可通过UI resolve修改通过', !!authRec && major.status === 'implementing' && major.scopeFactor === 0.6);


  /* 第3步：结算单入口与旧档位发奖退役（新核心范围）。 */
  const sl = {}; MC.init(sl); const cl = sl.core2; cl.month = 1;
  const ordinary = MC.createMatter(cl, { seedId: 'ledger-ordinary', title: '普通事项', source: 'test',
    status: 'active', weight: 2,
    options: [{ label: '办妥并试图直接发政绩', strategy: 'robust',
      effects: { perf: 90, trust: 2, team: -1, rep: 3, risk: -2, achievement: 50 } }] });
  MC.resolveMatter(cl, ordinary, ordinary.options[0]);
  t('普通选项不直接发政绩', cl.ledgers.achievement === 0 && cl.achievementLedger.length === 0 &&
    cl.ledgerEntries.some(e => e.rejectedAchievement && e.rejectedAchievement.amount === 50));
  t('每笔账变都有month/matterId/source/reason/before-after',
    cl.ledgerEntries.length > 0 && cl.ledgerEntries.every(e => e.month && e.source && e.reason &&
      e.before && e.after && e.delta) &&
    cl.ledgerEntries.some(e => e.matterId === ordinary.id && e.perf && e.perf.score === 90));
  t('无来源结算被拒绝', !MC.applyLedger(cl, { effects: { trust: 5 } }).ok && cl.ledgers.trust < 55);
  MC.closePerfYear(cl);
  t('绩效年末归档且新年清零', cl.perfHistory.length === 1 && cl.perfHistory[0] === 90 &&
    cl.perfYear.weight === 0 && cl.ledgerEntries.some(e => e.source === 'perf-year-close' && e.perfArchive === 90));

  const sp2 = {}; MC.init(sp2); const cp2 = sp2.core2; cp2.month = 12;
  MC.ensureProjectMatters(cp2);
  const doneProj = cp2.projects[0];
  doneProj.progress = 99.9; doneProj.quality = 90; doneProj.support = 90; doneProj.risk = 5; doneProj.debt = 0;
  MC.advanceProjects(cp2, 20261218);
  t('政绩只在项目节点或建成核验后入账', doneProj.status === 'operating' && cp2.ledgers.achievement > 0 &&
    cp2.achievementLedger.every(a => ['project-completed','long-term-verified'].includes(a.kind) && a.source && a.reason && a.matterId) && cp2.achievementLedger.some(a => a.kind === 'project-completed'));
  const achBeforeFail = cp2.ledgers.achievement;
  const failProj = cp2.projects[1]; failProj.risk = 90;
  MC.advanceProjects(cp2, 20261218);
  t('项目烂尾扣回政绩并记风险来源', failProj.status === 'failed' && cp2.ledgers.achievement < achBeforeFail &&
    cp2.achievementLedger.some(a => a.kind === 'project-failed-clawback' && a.amount < 0) &&
    cp2.riskLedger.some(r => r.source === 'project-failed' && r.reason && r.matterId));
  cp2.month = 24; MC.advanceProjects(cp2, 20261218);
  t('运营政绩按年度核验分期入账', cp2.achievementLedger.some(a => a.kind === 'project-operating'));

  /* 同一选项不能无条件全涨：信任/班子/口碑全升且风险下降时，必须有项目成本/债务等代价。 */
  const allOptions = MC.mcaMatters.flatMap(m => m.options);
  t('同一选项不能无条件全涨', allOptions.every(o => {
    const e = o.effects || {};
    const allFavorable = e.trust > 0 && e.team > 0 && e.rep > 0 && e.risk < 0;
    const hasCost = e.project && (e.project.cost > 0 || e.project.debt > 0 || e.project.risk > 0);
    return !allFavorable || hasCost;
  }));

  /* 授权/延期/突发挤占/日常异常/项目节点/后果到期都留 sourced entry。 */
  const sources = new Set();
  [authAdopt.c, authDefer.c, ci, cr, cp].forEach(c => (c.ledgerEntries || []).forEach(e => sources.add(e.source)));
  const sc = {}; MC.init(sc); const cc = sc.core2; cc.month = 1;
  const agendaC = MC.buildAgenda(cc);
  /* 定额会议排议程首位，会议拖延不走后果链；挑普通事项拖延
   * 才验 consequence-due 入账。 */
  const delayC = agendaC.find(m => !MC.isMeetingMatter(m)) || agendaC[0];
  MC.resolveMatter(cc, delayC, delayC.options.find(o => o.strategy === 'delay'));
  MC.advanceMonth(cc, 1); MC.advanceMonth(cc, 1); MC.advanceMonth(cc, 1);
  MC.advanceMonth(cc, 1);
  cc.ledgerEntries.forEach(e => sources.add(e.source));
  /* 突发不再挤占普通事项（无 emergency-displacement），处置本身入账。 */
  MC.resolveMatter(ci, interrupt, interrupt.options[0]);
  t('授权/突发/日常/后果等路径都走sourced ledger',
    ['meeting-authorization', 'routine-anomaly', 'consequence-due']
      .every(x => sources.has(x)) &&
    ci.ledgerEntries.some(e => e.matterId === interrupt.id && e.source && e.reason));

  /* 2026-12-22 拆分后事务核心为 9 文件，源码断言读全部 matter-*.js。 */
  const matterSrc = fs.readdirSync(path.join(__dirname, '../../L2-services'))
    .filter(f => /^matter-.*\.js$/.test(f)).sort()
    .map(f => fs.readFileSync(path.join(__dirname, '../../L2-services', f), 'utf8'))
    .join('\n');
  /* 方案A：旧档位结算文件已全删，新核心不引用。 */
  t('新核心不调用旧档位结算且旧文件已删',
    !/ST\.svc\.apply|ST\.cfg\.settle/.test(matterSrc.replace(/\/\*[\s\S]*?\*\//g, '')) &&
    !fs.existsSync(path.join(__dirname, '../../L2-services/apply.js')) &&
    !fs.existsSync(path.join(__dirname, '../../L0-config/settle.js')));


  /* 第4步：座位约束与旧模板种子适配。 */
  const profileIds = ['county-mca-chief', 'county-head', 'county-party-secretary', 'city-bureau-chief',
    'discipline-deputy', 'provincial-division-chief', 'ministry-division-chief', 'street-director'];
  t('座位约束层覆盖县民政及同级对照座位', profileIds.every(id => {
    const p = MC.SEAT_PROFILES[id];
    return p && p.platform && p.system && p.seat && p.band && p.line && p.scope && p.jurisdiction &&
      p.resources.length && p.verbs.length && p.forbidden.length && p.escalationThreshold && p.attention;
  }));
  const sameSeed = { id: 'same-topic', line: 'mca', title: '资格名单与资金对不上',
    body: '救助名单、资金和基层执行口径不一致，群众投诉，需要有权座位处理。', scale: 5,
    escalationFlags: ['cross-county', 'province-rule', 'national-rule', 'county-wide', 'clue'] };
  const seatResults = profileIds.map(id => MC.adaptSeed(cl, sameSeed, id, { dryRun: true }));
  t('同级座位权力形状不同', seatResults.filter(r => r.seatProfile.id !== 'street-director')
      .every(r => r.disposition === 'agenda') &&
    seatResults.find(r => r.seatProfile.id === 'street-director').disposition === 'rejected' &&
    new Set(seatResults.map(r => r.seatProfile.verbs.join('|'))).size === profileIds.length &&
    new Set(seatResults.filter(r => r.spec).map(r => r.spec.options.map(o => o.label).join('|'))).size >= 6 &&
    MC.SEAT_PROFILES['county-head'].verbs.includes('统筹资金') &&
    MC.SEAT_PROFILES['county-party-secretary'].verbs.includes('管干部') &&
    MC.SEAT_PROFILES['discipline-deputy'].verbs.includes('筛线索') &&
    MC.SEAT_PROFILES['ministry-division-chief'].forbidden.some(x => x.includes('直接给县拨款')));

  const overreach = MC.adaptSeed(cl, { id: 'overreach', line: 'mca', title: '社区收费争议', scale: 3,
    escalationFlags: ['collective-complaint'],
    proposedOptions: [
      { label: '直接核定社区收费方案', strategy: 'aggressive' },
      { label: '任免社区书记人选', strategy: 'robust' },
      { label: '实施他线项目', strategy: 'harmonious' }
    ] }, 'county-mca-chief', { dryRun: true });
  t('越权选项被改写为座位内动词', overreach.audit.rewrites.length === 3 &&
    overreach.spec.options.every(o => o.rewritten && /请示|协调|督办/.test(o.label)) &&
    !overreach.spec.options.some(o => /核定社区收费|任免社区书记|实施他线项目/.test(o.label)));

  const smallSeed = { id: 'small-community', line: 'mca', title: '单个社区停车收费争议',
    body: '一个社区内部争议，街道可先行协调。', scale: 1 };
  const smallForChief = MC.adaptSeed(cl, smallSeed, 'county-mca-chief');
  const smallForStreet = MC.adaptSeed(cl, smallSeed, 'street-director', { dryRun: true });
  t('低于升级门槛不进主官议程而转日常下级', smallForChief.disposition === 'routine-downward' &&
    smallForChief.matter.resources.attention === 0 && smallForChief.matter.status === 'closed' &&
    !MC.buildAgenda(cl).some(m => m.id === smallForChief.matter.id) &&
    smallForStreet.disposition === 'agenda');

  const crossProject = { id: 'project.reserve.county', line: 'dev', ownerLine: 'dev', crossLine: true,
    projectType: 'reserve', title: '应急储备轮换工程', body: '本机关拟实施应急储备轮换工程，受益群众范围未定，资金来源未核，合同责任边界未清。',
    opts: [{ text: '批准实施', tier: 'great', decide: 'accomplish', startProject: { typeKey: 'reserve' } }] };
  const crossMca = MC.adaptSeed(cl, crossProject, 'county-mca-chief', { dryRun: true });
  const crossFin = MC.adaptSeed(cl, crossProject,
    { line: 'fin', band: 'county', kind: 'chief', scope: 'department' }, { dryRun: true });
  const crossJustice = MC.adaptSeed(cl, crossProject,
    { line: 'justice', band: 'county', kind: 'chief', scope: 'department' }, { dryRun: true });
  t('跨线项目只生成本座位角色', crossMca.audit.crossLineRole === '核受益人' &&
    crossFin.audit.crossLineRole === '审预算来源与拨付条件' && crossJustice.audit.crossLineRole === '审合法性与执法边界' &&
    [crossMca, crossFin, crossJustice].every(r => r.disposition === 'agenda' &&
      !/本机关拟实施/.test(r.spec.title + r.spec.body + r.spec.options.map(o => o.label).join('')) &&
      r.spec.options.every(o => !o.tier && !o.startProject)));

  const legacyA = { id: 'legacy-same', line: 'mca', title: '救助名单争议', size: 1.5, phase: 6,
    facts: { issue: '名单与资金口径不一致。' },
    opts: [{ text: '核清', tier: 'great', decide: 'accomplish', mods: {} },
      { text: '造假', tier: 'poor', decide: 'improper', mods: { overreach: 1 } }] };
  const legacyB = JSON.parse(JSON.stringify(legacyA));
  legacyB.opts = [{ text: '完全不同的旧选项', tier: 'poor', decide: 'improper', mods: { overreach: 9 },
    startProject: { typeKey: 'x' } }];
  const adaptedA = MC.adaptSeed(cl, legacyA, 'county-mca-chief', { dryRun: true });
  const adaptedB = MC.adaptSeed(cl, legacyB, 'county-mca-chief', { dryRun: true });
  t('旧模板tier/选项不决定新结算', JSON.stringify(adaptedA.spec.options) === JSON.stringify(adaptedB.spec.options) &&
    adaptedA.audit.ignoredLegacy.tiers.length === 2 && adaptedB.audit.ignoredLegacy.hasStartProject);

  const mcaAdapted = MC.mcaMatters.map(seed => MC.adaptSeed(cl, seed, 'county-mca-chief', { dryRun: true }));
  t('县民政8个种子全部经adapter进议程', mcaAdapted.length === 8 &&
    mcaAdapted.every(r => r.disposition === 'agenda' && r.spec.seatProfileId === 'county-mca-chief' &&
      r.spec.adapter && r.spec.actors.length >= 3 && r.spec.resources.seatResources.length));
  t('民政种子越权选项在adapter中被改写',
    mcaAdapted.some(r => r.audit.rewrites.some(x => x.from.includes('核定各社区收费'))));

  /* 方案A：旧模板清零，抽样改抽36条线池种子（含抢救冲突）过adapter。 */
  const seedSample = Object.keys(MC.LINE_PROFILES)
    .flatMap(line => MC.lineMatters(line).filter((_, i) => i % 47 === 0));
  const auditStats = MC.auditSeedAdapter(seedSample, 'county-mca-chief');
  t('条线种子抽样拒绝改写统计可追踪且旧模板接口已退役', ST.content.templates === undefined &&
    auditStats.total === seedSample.length &&
    auditStats.agenda + auditStats.routineDownward + auditStats.rejected === auditStats.total &&
    auditStats.agenda > 0 && auditStats.rejected > 0 && auditStats.rewrites > 0 &&
    auditStats.ignoredTierOptions === 0 && auditStats.legacyForbiddenOptions === 0);


  /* 第5步：新 Matter 议程成为月度供给主路径（多岗位、非八选四）。 */
  function postState(post) {
    const st = { seed: 20261218, date: { y: 2027, m: 3 }, attrs: {}, cvLog: [], post };
    MC.init(st); st.core2.month = 1; return st;
  }
  const samplePosts = [
    ['县民政局长', { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县民政局', sys: 'gov', org: { top: '临湖县民政局', band: 'county' } }, 8],
    ['县财政局长', { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县财政局', sys: 'gov', org: { top: '临湖县财政局', band: 'county' } }, 8],
    ['县司法副局长', { band: 'county', kind: 'deputy', title: '副局长', deptName: '临湖县司法局', sys: 'gov', org: { top: '临湖县司法局', band: 'county' } }, 8],
    ['县民政内设科长', { band: 'county', kind: 'inner', title: '科长', deptName: '临湖县民政局', sys: 'gov', org: { top: '临湖县民政局', mid: '社会救助科', band: 'county' } }, 8],
    ['乡镇科员', { band: 'town', kind: 'staff', title: '科员', deptName: '青山镇人民政府', sys: 'gov', org: { top: '青山镇人民政府', band: 'town' } }, 5],
    ['街道主任', { band: 'county', kind: 'chief', title: '主任', deptName: '望岳街道办事处', sys: 'gov', platformType: 'street', org: { top: '望岳街道办事处', band: 'county' } }, 9],
    ['市教体局长', { band: 'city', kind: 'chief', title: '局长', deptName: '安平市教体局', sys: 'gov', org: { top: '安平市教体局', band: 'city' } }, 8],
    ['省厅处长', { band: 'province', kind: 'inner', title: '处长', deptName: '河东省民政厅', sys: 'gov', org: { top: '河东省民政厅', mid: '社会救助处', band: 'province' } }, 8]
  ];
  const sampled = samplePosts.map(([name, post, expect]) => {
    const st = postState(post);
    const me = ST.svc.gen.monthly(st);
    const ins = ST.svc.gen.instances(st);
    return { name, st, me, ins, expect, profile: MC.profileForState(st) };
  });
  t('多岗位新议程覆盖主官/副职/内设/科员/属地主官',
    sampled.every(x => x.ins.length === x.expect && x.me.items.length === x.expect &&
      x.ins.every(i => i.core2 && i.uid.startsWith('core2:')) &&
      x.ins[x.ins.length - 1].briefing));
  t('月度结构为收件箱+简报且注意力单独表达',
    sampled.every(x => x.me.slotN === x.expect &&
      x.ins.filter(i => !i.briefing).length === x.profile.inboxSize &&
      x.me.inboxSize === x.profile.inboxSize &&
      x.me.attentionBudget === x.profile.attention &&
      x.me.attentionRemaining === x.profile.attention &&
      x.ins.filter(i => !i.briefing).every(i => i.inbox && i.attentionRemaining === x.profile.attention &&
        i.dispositionOpts.length === 0) &&
      x.ins[x.ins.length - 1].attentionCost === 0 &&
      ST.svc.gen.slotsLeft(x.st) === x.expect));
  const allText = sampled.flatMap(x => x.ins.map(i =>
    i.title + '|' + i.body + '|' + i.opts.map(o => o.text).join('|'))).join('\n');
  /* 场景库/状态槽成品文本里的「委托/台账/原件」是具体业务词，
   * 不是旧拼接供给的填充词；填充词扫描只针对旧供给件，
   * 占位符仍全量扫。 */
  const legacyText = sampled.flatMap(x => x.ins
    .filter(i => i.inboxSourceKind !== 'scene-lib' &&
      !/^state-slot/.test(i.inboxSourceKind || ''))
    .map(i => i.title + '|' + i.body + '|' + i.opts.map(o => o.text).join('|')))
    .join('\n');
  t('新议程无跨线实施项目', !/本机关拟实施|批准实施|实施他线项目/.test(allText) &&
    sampled.every(x => x.ins.filter(i => !i.briefing).every(i =>
      !i.adapter || !i.adapter.crossLineRole ||
      i.title.includes(i.adapter.crossLineRole))));
  t('亲自选项无旧逐卡委托且处置选项单列', !/委托|交办给|还没共过事/.test(legacyText) &&
    sampled.every(x => x.ins.filter(i => !i.briefing).every(i =>
      i.personalOpts.length === 4 &&
      i.dispositionOpts.length === 0 &&
      i.opts.length === 4 &&
      i.dispositionOpts.every(o => o.attentionCost === 0 && o.available))));
  t('新议程正文无填充词', !/原件|缺页|个工作日|份材料|销号|台账|职责：/.test(legacyText) &&
    !/\{(?:人名|地名|数字(?::\d+-\d+)?)\}/.test(allText));

  /* 冷却账本：首月适应最多2件，种子账从次月新鲜供给验；
   * 同种子下月不得复演，seed 仍在 24 月冷却内。 */
  const coolState = postState(samplePosts[1][1]);
  coolState.core2.month = 2;
  const month1Seeds = ST.svc.gen.instances(coolState).filter(i => !i.briefing).map(i => i.seedId);
  t('种子抽取写入重复账本', month1Seeds.filter(id => /^scene-/.test(id)).every(id => coolState.core2.repetition.seed[id] >= 1) &&
    Object.keys(coolState.core2.repetition.conflict).length > 0 &&
    Object.keys(coolState.core2.repetition.skeleton).length > 0);
  MC.advanceMonth(coolState.core2, coolState.seed);
  ST.svc.gen.instances(coolState);
  const month2NewSeeds = coolState.core2.supplyLog.filter(x => x.month === 3).map(x => x.seedId);
  t('seed冷却生效下月新供给不复演', month2NewSeeds.every(id => !month1Seeds.includes(id)));
  /* 县财政局长已由场景库接管，探针直接用首月真实进箱事项的
   * seed/conflict/skeleton 键验冷却判定，不再回旧条线种子池找。 */
  const probeMatter = coolState.core2.matters.find(m =>
    month1Seeds.includes(m.seedId) && m.conflictKey && m.skeletonKey);
  const coolHit = MC.cooldownHit(coolState.core2, probeMatter);
  t('conflict/skeleton冷却可判定', coolHit.seed === true && coolHit.conflict === true &&
    coolHit.skeleton === true);

  /* 旧入口封死：非 core2 uid 不结算，gen 入口全部指向新核心。 */
  const legacyState = postState(samplePosts[1][1]);
  ST.svc.gen.monthly(legacyState);
  t('旧八选四入口不再结算', ST.svc.gen.resolve(legacyState, 'legacy-uid-1', 0) === null &&
    !ST.svc.gen._legacySupply);
  const engineSrc = fs.readFileSync(path.join(__dirname, '../../L3-runtime/engine.js'), 'utf8');
  t('gen/engine月推进切新核心',
    /MC\.monthlySupply/.test(matterSrc) && /MC\.monthlyInstances/.test(matterSrc) &&
    !fs.existsSync(path.join(__dirname, '../../L2-services/generate.js')));

  /* 通用岗位 resolve 走新核心并同步账本。 */
  const finState = postState(samplePosts[1][1]);
  const finIns = ST.svc.gen.instances(finState).find(i => !i.briefing);
  const finRec = ST.svc.gen.resolve(finState, finIns.uid, 0);
  t('非民政岗位resolve走Matter结算', !!finRec && finRec.matterId === finIns.matterId &&
    finState.core2.ledgerEntries.some(e => e.matterId === finIns.matterId && e.source && e.reason));


  /* 座位对齐设定文档/岗位生成：法检监/公安/民大/委员会工作部门/班子席位。 */
  const seatPosts = [
    ['纪委书记', { band: 'county', kind: 'chief', title: '书记', deptName: '临湖县纪律检查委员会', sys: 'gov', org: { top: '临湖县纪律检查委员会', band: 'county' } }, 'discipline-chief', 'disc'],
    ['监察室主任', { band: 'province', kind: 'inner', title: '主任', deptName: '河东省纪律检查委员会', sys: 'gov', org: { top: '河东省纪律检查委员会', mid: '第一监察室', band: 'province' } }, 'discipline-inner', 'disc'],
    ['法院院长', { band: 'county', kind: 'chief', title: '院长', deptName: '临湖县人民法院', sys: 'gov', org: { top: '临湖县人民法院', band: 'county' } }, 'court-chief', 'court'],
    ['检察长', { band: 'city', kind: 'chief', title: '检察长', deptName: '安平市人民检察院', sys: 'gov', org: { top: '安平市人民检察院', band: 'city' } }, 'procuratorate-chief', 'procuratorate'],
    ['民大主任', { band: 'county', kind: 'chief', title: '主任', deptName: '临湖县民众代表大会常务委员会', sys: 'gov', org: { top: '临湖县民众代表大会常务委员会', band: 'county' } }, 'npc-chief', 'peoplecongress'],
    ['公安局长', { band: 'county', kind: 'chief', title: '副县长兼公安局局长', deptName: '临湖县公安局', sys: 'gov', org: { top: '临湖县公安局', band: 'county' } }, 'police-chief', 'police'],
    ['组织部长', { band: 'city', kind: 'chief', title: '部长', deptName: '安平市委组织部', sys: 'gov', org: { top: '安平市委组织部', band: 'city' } }, 'party-dept-chief', 'party'],
    ['专职副书记', { band: 'county', kind: 'deputy', title: '副书记', deptName: '临湖县委', sys: 'gov', org: { top: '临湖县委', band: 'county' } }, 'party-deputy', 'party'],
    ['常务副县长', { band: 'county', kind: 'exec', title: '常务副县长', deptName: '临湖县人民政府', sys: 'gov', standing: true, org: { top: '临湖县人民政府', band: 'county' } }, 'gov-exec', 'gov'],
    ['政法委书记', { band: 'county', kind: 'chief', title: '书记', deptName: '临湖县委政法委员会', sys: 'gov', org: { top: '临湖县委政法委员会', band: 'county' } }, 'party-dept-chief', 'party']
  ];
  const seatSampled = seatPosts.map(([name, post, seat, sys]) => {
    const st = postState(post);
    return { name, seat, sys, profile: MC.profileForState(st), ins: ST.svc.gen.instances(st) };
  });
  t('座位覆盖法检监/公安/民大/委员会部门/班子席位',
    seatSampled.every(x => x.profile.seat === x.seat && x.profile.sys === x.sys &&
      x.profile.verbs.length && x.profile.forbidden.length && x.ins.length >= 3 &&
      x.ins.every(i => i.core2)));
  t('入常/绑定兼任进入座位约束',
    seatSampled.find(x => x.name === '组织部长').profile.standing === true &&
    seatSampled.find(x => x.name === '组织部长').profile.requires.post === '市委常委' &&
    seatSampled.find(x => x.name === '公安局长').profile.requires.post === '副县长' &&
    seatSampled.find(x => x.name === '专职副书记').profile.verbs.includes('群团协调'));
  t('法检监座位禁区对齐建制',
    seatSampled.find(x => x.name === '法院院长').profile.forbidden.some(f => f.includes('干预个案')) &&
    seatSampled.find(x => x.name === '纪委书记').profile.forbidden.some(f => f.includes('业务项目')) &&
    seatSampled.find(x => x.name === '民大主任').profile.forbidden.some(f => f.includes('替代政府实施')));

  /* 第6步验证修复：部委内设不饿死、冲突原型键、归档压缩、账本回归。 */
  const ministryState = postState({ band: 'central', kind: 'inner', title: '处长',
    deptName: '民政部', sys: 'gov', org: { top: '民政部', mid: '社会救助司', band: 'central' } });
  const ministryIns = ST.svc.gen.instances(ministryState);
  t('部委处长内设定额6+1', ministryIns.filter(i => !i.briefing).length === 7 &&
    ministryIns[0].attentionBudget === 7 &&
    ministryIns[ministryIns.length - 1].briefing);
  const archetypeA = MC.extractSeed({ id: 'a', line: 'justice', title: '司法所建设：现在能算办完吗' });
  const archetypeB = MC.extractSeed({ id: 'b', line: 'justice', title: '法律援助：现在能算办完吗' });
  const archetypeC = MC.extractSeed({ id: 'c', line: 'justice', title: '调解分工：双方谈不拢' });
  t('冲突键按原型而非整条线', archetypeA.archetype === archetypeB.archetype &&
    archetypeA.archetype !== archetypeC.archetype);
  const archiveState = {}; MC.init(archiveState); const archiveCore = archiveState.core2;
  archiveCore.month = 60;
  const oldMatter = MC.createMatter(archiveCore, { seedId: 'old-seed', title: '旧事项',
    source: 'curated-seed-adapter', kind: 'matter', status: 'closed',
    conflictKey: 'mca|完成认定', skeletonKey: 'department-chief|doc|完成认定' });
  oldMatter.createdMonth = 1; oldMatter.updatedMonth = 2;
  MC.applyLedger(archiveCore, { source: 'test-archive', reason: '旧账本', effects: { trust: 1 } });
  archiveCore.ledgerEntries[archiveCore.ledgerEntries.length - 1].month = 1;
  const archived = MC.archiveCore(archiveCore, 24);
  t('年度归档压缩旧事项与账本', archived.matters === 1 && archived.ledgerEntries === 1 &&
    !archiveCore.matters.includes(oldMatter) && archiveCore.archive.supplyHistory.length === 1 &&
    archiveCore.archive.ledgerBySource['test-archive'].count === 1);
  /* 外部分析 R2：存档定长——堵门 implementing/resultLog/repetition/
   * careerUsed.optionGroup/后果回执副本一并归档剪枝，玩法记忆不误伤。 */
  const pruneState = {}; MC.init(pruneState); const pruneCore = pruneState.core2;
  pruneCore.month = 60;
  const stuckImpl = MC.createMatter(pruneCore, { seedId: 'stuck-impl', title: '堵门实施件',
    source: 'team-meeting', kind: 'matter', status: 'implementing' });
  stuckImpl.createdMonth = 1; stuckImpl.updatedMonth = 2;
  const pendingImpl = MC.createMatter(pruneCore, { seedId: 'pending-impl', title: '待后果实施件',
    source: 'team-meeting', kind: 'matter', status: 'implementing' });
  pendingImpl.createdMonth = 1; pendingImpl.updatedMonth = 2;
  const projectImpl = MC.createMatter(pruneCore, { seedId: 'project-impl', title: '项目镜像件',
    source: 'project', kind: 'project', status: 'implementing' });
  projectImpl.createdMonth = 1; projectImpl.updatedMonth = 2;
  MC.scheduleConsequence(pruneCore, { originMatterId: pendingImpl.id,
    kind: 'team-meeting-followup', dueMonth: 62,
    payload: { transitionMatterId: pendingImpl.id, to: 'monitoring' } });
  pruneCore.consequences.push({ id: 'consequence-blob', originMatterId: stuckImpl.id,
    kind: 'verification-close', dueMonth: 59, status: 'fired', firedMonth: 59,
    payload: {}, transitionResult: { ok: true, matter: { id: stuckImpl.id, title: '整件副本' } } });
  pruneCore.resultLog = [
    { month: 1, matterId: 'a', outcome: 'personally-decided' },
    { month: 2, matterId: 'b', outcome: 'personally-decided' },
    { month: 59, matterId: 'c', outcome: 'verified-closed' }];
  pruneCore.repetition = { seed: { 'old-seed': 1, 'fresh-seed': 59 },
    conflict: { 'old-conflict': 50, 'fresh-conflict': 59 },
    skeleton: { 'old-skeleton': 50 }, domain: { 'old-domain': 50 },
    optionGroup: { 'old-og': 40, 'fresh-og': 59 } };
  pruneCore.careerUsed = { seed: { 'seed-a': { count: 3, last: 1 } }, kind: {}, topic: {},
    optionGroup: { '整组选项原文': { count: 1, last: 59 } }, form: {} };
  const pruneResult = MC.archiveCore(pruneCore, 24);
  t('归档清堵门implementing但保待后果与项目镜像',
    !pruneCore.matters.includes(stuckImpl) && pruneCore.matters.includes(pendingImpl) &&
    pruneCore.matters.includes(projectImpl) && pruneResult.matters === 1);
  t('归档剪resultLog留计数与outcome分布',
    pruneCore.resultLog.length === 1 && pruneCore.resultLog[0].matterId === 'c' &&
    pruneCore.archive.resultLog === 2 &&
    pruneCore.archive.resultByOutcome['personally-decided'] === 2);
  t('归档按冷却窗剪repetition且窗内保留',
    pruneCore.repetition.seed['old-seed'] === undefined &&
    pruneCore.repetition.seed['fresh-seed'] === 59 &&
    pruneCore.repetition.conflict['old-conflict'] === undefined &&
    pruneCore.repetition.optionGroup['old-og'] === undefined &&
    pruneCore.repetition.optionGroup['fresh-og'] === 59);
  t('归档清careerUsed只写不读optionGroup且全生涯种子账保留',
    Object.keys(pruneCore.careerUsed.optionGroup).length === 0 &&
    pruneCore.careerUsed.seed['seed-a'].count === 3 &&
    pruneCore.archive.careerOptionGroupsCleared === 1);
  t('归档摘除后果回执整件matter副本',
    pruneCore.consequences.every(c => !c.transitionResult || !c.transitionResult.matter) &&
    pruneCore.consequences.some(c => c.id === 'consequence-blob' &&
      c.transitionResult.matterId === stuckImpl.id));
  const logState = { date: { y: 10, m: 6 }, disciplineEvidence: [],
    cvLog: [
      { uid: 'first', y: 1, m: 1, ownerPlace: '青坪县' },
      { uid: 'old', y: 5, m: 3 },
      { uid: 'prev', y: 9, m: 12 },
      { uid: 'now', y: 10, m: 5 }],
    polLedger: [
      { y: 5, m: 3, amount: 10, note: '核验一', decayExempt: true },
      { y: 5, m: 9, amount: 5, note: '核验二', decayExempt: true },
      { y: 6, m: 12, amount: 7, note: '年度治理成效' },
      { y: 9, m: 12, amount: 3, note: '上年核验', decayExempt: true }] };
  const polSumBefore = logState.polLedger.reduce((n, e) => n + e.amount, 0);
  const logPrune = MC.pruneStateLogs(logState);
  t('cvLog定长保上年当年与首岗回溯条且留计数',
    logState.cvLog.map(r => r.uid).join() === 'first,prev,now' &&
    logState.cvLogArchived === 1 && logPrune.cvLog === 1);
  t('polLedger按年汇总保总额与年度治理口径',
    logState.polLedger.reduce((n, e) => n + e.amount, 0) === polSumBefore &&
    logState.polLedger.some(e => e.y === 5 && e.amount === 15 && e.aggregated) &&
    logState.polLedger.some(e => e.y === 6 && e.note === '年度治理成效') &&
    logState.polLedger.some(e => e.y === 9 && e.note === '上年核验'));
  const legacyLogState = { date: { y: 10, m: 6 },
    cvLog: [{ uid: 'old-improper', y: 5, m: 3, decide: 'improper' }] };
  MC.pruneStateLogs(legacyLogState);
  t('证据未迁移旧档不剪cvLog', legacyLogState.cvLog.length === 1);
  const regressState = {}; MC.init(regressState); const regressCore = regressState.core2;
  regressCore.month = 1; regressCore.ledgers = { trust: 100, team: 100, rep: 100, risk: 0, achievement: 0 };
  MC.regressLedgers(regressCore);
  t('五本账向中枢回归且有来源', regressCore.ledgers.trust < 100 && regressCore.ledgers.risk > 0 &&
    regressCore.ledgerEntries.some(e => e.source === 'ledger-regression'));

  /* 第7步：收件箱与注意力取舍。 */
  const chiefProfile = MC.SEAT_PROFILES['county-mca-chief'];
  const headProfile = MC.SEAT_PROFILES['county-head'];
  const secretaryProfile = MC.SEAT_PROFILES['county-party-secretary'];
  const deputyProfile = MC.seatProfileFor({ line: 'justice', band: 'county', kind: 'deputy', scope: 'department' });
  const innerProfile = MC.seatProfileFor({ line: 'mca', band: 'county', kind: 'inner', scope: 'inner' });
  const staffProfile = MC.seatProfileFor({ line: 'gov', band: 'town', kind: 'staff', scope: 'staff' });
  t('定额规格科员4负责人6+1班子6+2',
    chiefProfile.inboxSize === 7 && chiefProfile.attention === 7 &&
    deputyProfile.inboxSize === 7 && deputyProfile.attention === 7 &&
    innerProfile.inboxSize === 7 && innerProfile.attention === 7 &&
    staffProfile.inboxSize === 4 && staffProfile.attention === 4 &&
    headProfile.inboxSize === 8 && headProfile.attention === 8 &&
    secretaryProfile.inboxSize === 8 && secretaryProfile.attention === 8);

  /* 会议选法占额：沟通/圆融占亲办1件，硬推/暂缓不占，未办自动缺席。 */
  function secretaryMonth() {
    const st = {}; MC.init(st); const c = st.core2; c.month = 1;
    const prof = MC.seatProfileFor({ line: 'party-lead', band: 'county',
      kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' });
    c.seatProfile = prof; c.seatProfileId = prof.id;
    const ag = MC.buildAgenda(c, prof);
    return { st, c, prof, meeting: ag.find(m => MC.isMeetingMatter(m)) };
  }
  const meetCostCase = secretaryMonth();
  t('会议沟通圆融占1件硬推暂缓不占',
    !!meetCostCase.meeting &&
    meetCostCase.meeting.options.every(o =>
      MC.attentionCostOf(meetCostCase.meeting, o) ===
        (o.strategy === 'robust' || o.strategy === 'harmonious' ? 1 : 0)) &&
    MC.attentionCostOf(meetCostCase.meeting) === 0 &&
    meetCostCase.c.agenda.meetingTotal >= 1);
  const meetRobust = secretaryMonth();
  MC.handleInboxMonth(meetRobust.c, 'robust', null);
  t('会议沟通亲办扣1件并记会议已办',
    meetRobust.meeting.handling && meetRobust.meeting.handling.action === 'personal' &&
    meetRobust.meeting.handling.attentionCost === 1 &&
    meetRobust.c.agenda.meetingHandledIds.includes(meetRobust.meeting.id));
  const meetFull = secretaryMonth();
  meetFull.c.agenda.attentionUsed = meetFull.c.agenda.attentionBudget;
  meetFull.c.agenda.attentionRemaining = 0;
  MC.handleInboxMonth(meetFull.c, 'robust', null);
  t('亲办满额时会议沟通不可透支转自动缺席',
    meetFull.meeting.handling && meetFull.meeting.handling.action === 'meeting-absent' &&
    meetFull.meeting.meeting.absent === true &&
    meetFull.c.health === 90);
  const meetHard = secretaryMonth();
  meetHard.c.agenda.attentionUsed = meetHard.c.agenda.attentionBudget;
  meetHard.c.agenda.attentionRemaining = 0;
  MC.handleInboxMonth(meetHard.c, 'aggressive', null);
  t('亲办满额时会议硬推不占额仍可表决',
    meetHard.meeting.handling && meetHard.meeting.handling.action === 'personal' &&
    meetHard.meeting.handling.attentionCost === 0 &&
    meetHard.c.agenda.attentionUsed === meetHard.c.agenda.attentionBudget);
  const meetIgnore = secretaryMonth();
  MC.advanceMonth(meetIgnore.c, 20261218);
  t('会议未办进下月自动缺席委托投票',
    meetIgnore.meeting.handling &&
    meetIgnore.meeting.handling.action === 'meeting-absent' &&
    meetIgnore.meeting.handling.automatic === true &&
    meetIgnore.meeting.meeting.delegated === true);
  /* 高配副职兼下级班子正职定额6+2会，下级主官主池4+上级兼职
   * 池2+上下级会议各1，配比不被6件箱截断。 */
  const gaopeiQuotaState = {}; MC.init(gaopeiQuotaState); gaopeiQuotaState.core2.month = 1;
  const gaopeiQuotaProfile = MC.seatProfileFor({ line: 'gov', band: 'city',
    kind: 'deputy', scope: 'government', sys: 'gov', title: '副市长兼临河县委书记' });
  const gaopeiQuotaAgenda = MC.buildAgenda(gaopeiQuotaState.core2, gaopeiQuotaProfile);
  t('高配副职兼县委书记定额8且配比完整',
    gaopeiQuotaAgenda.length === 8 && gaopeiQuotaState.core2.agenda.inboxSize === 8 &&
    gaopeiQuotaState.core2.agenda.attentionBudget === 8 &&
    gaopeiQuotaState.core2.agenda.composition.identity.line === 1 &&
    gaopeiQuotaState.core2.agenda.composition.identity.team === 7 &&
    gaopeiQuotaState.core2.agenda.composition.identity.cross === 0);
  /* 大事占1件、后果放大：同选项账目增量为普通事项的1.6倍。 */
  function majorDelta(major) {
    const st = {}; MC.init(st); const c = st.core2; c.month = 1;
    const m = MC.createMatter(c, { seedId: 'major-amp-' + major, title: '放大测试',
      body: 'x', source: 'test', status: 'active', weight: major ? 3 : 1,
      major, options: [{ label: '定案', strategy: 'robust',
        effects: { perf: 80, trust: 2, rep: -1 } }] });
    MC.resolveMatter(c, m, m.options[0]);
    const entry = c.ledgerEntries[c.ledgerEntries.length - 1];
    return { cost: MC.attentionCostOf(m), trust: entry.delta.trust };
  }
  const majorAmp = majorDelta(true), plainAmp = majorDelta(false);
  t('大事占亲办1件且后果放大1.6倍',
    majorAmp.cost === 1 && plainAmp.cost === 1 &&
    Math.abs(majorAmp.trust / plainAmp.trust - MC.MAJOR_EFFECT_FACTOR) < 0.01);

  const attState = postState(samplePosts[0][1]);
  /* 首月适应最多2件，大事注意力用次月议程验。 */
  attState.core2.month = 2; attState.core2.agenda = null; attState.core2.supplyKey = null;
  const attIns0 = ST.svc.gen.instances(attState).filter(i => !i.briefing && !i.isMeeting);
  const attMajorIns = attIns0.find(i => i.major) || attIns0[0];
  const majorRec = MC.resolveInstance(attState, attMajorIns.uid, 0);
  t('大事占亲办1件',
    !!majorRec && majorRec.attentionCost === 1);

  function dispositionCase(action) {
    const st = {}; MC.init(st); const c = st.core2; c.month = 1;
    const m = MC.createMatter(c, { seedId: 'disp-' + action, title: '处置测试事项', body: '需要处置',
      source: 'test', status: 'active', weight: 2, urgency: 60, impact: 60, deadlineMonth: 1,
      options: [{ label: '亲自办', strategy: 'robust', effects: { perf: 80 } }] });
    const before = { team: c.ledgers.team, risk: c.ledgers.risk, deadline: m.deadlineMonth };
    const result = MC.disposeMatter(c, m, action);
    return { c, m, before, result };
  }
  const dispCases = ['delegate-deputy','push-downward','defer-observe','return-resubmit']
    .map(dispositionCase);
  t('四种处置都有sourced ledger代价与后果队列',
    dispCases.every(x => x.result.ok &&
      x.c.ledgerEntries.some(e => e.source === 'disposition-' + x.m.handling.action &&
        e.matterId === x.m.id && e.reason) &&
      x.c.consequences.some(c => c.kind === 'disposition-return' && c.status === 'pending')) &&
    dispCases[1].c.ledgers.team < dispCases[1].before.team &&
    dispCases[2].c.ledgers.risk > dispCases[2].before.risk && dispCases[2].m.status === 'escalated' &&
    dispCases[3].c.ledgers.team < dispCases[3].before.team &&
    dispCases[3].m.deadlineMonth > dispCases[3].before.deadline);

  function returnOutcomes(action, team) {
    const outcomes = [];
    for (let i = 0; i < 80 && outcomes.length < 4; i++) {
      const st = {}; MC.init(st); const c = st.core2; c.month = 2; c.seed = 20261218 + i;
      c.ledgers.team = team;
      const m = MC.createMatter(c, { seedId: 'ret-' + action + '-' + i, title: '回报事项',
        body: '等待回报', source: 'test', status: 'monitoring', weight: 2, urgency: 50, impact: 80,
        options: [{ label: '亲自办', strategy: 'robust', effects: { perf: 80 } }] });
      const r = MC.processDispositionReturn(c, m, action);
      if (r && !outcomes.includes(r.outcome)) outcomes.push(r.outcome);
      if (action === 'push-downward' && r && r.outcome === 'downward-dragged-bigger') {
        outcomes.push('grown:' + (m.attentionCost === 1 && m.major && m.urgency > 50));
      }
    }
    return outcomes;
  }
  const delegateOutcomes = returnOutcomes('delegate-deputy', 90)
    .concat(returnOutcomes('delegate-deputy', 0));
  const pushOutcomes = returnOutcomes('push-downward', 0);
  t('交办受班子能力影响可办成可失控且压下级可拖大',
    delegateOutcomes.includes('deputy-delivered') &&
    delegateOutcomes.includes('deputy-out-of-control') &&
    pushOutcomes.includes('downward-dragged-bigger') && pushOutcomes.includes('grown:true'));

  const freshState = {}; MC.init(freshState); const freshCore = freshState.core2; freshCore.month = 1;
  let compositionOk = true, returnSeen = false;
  for (let month = 1; month <= 12; month++) {
    MC.buildAgenda(freshCore);
    const comp = freshCore.agenda.composition;
    compositionOk = compositionOk &&
      Object.entries(comp).filter(([, v]) => typeof v === 'number')
        .reduce((a, [, v]) => a + v, 0) === freshCore.agenda.inboxCount &&
      Object.values(comp.identity).reduce((a, b) => a + b, 0) === freshCore.agenda.inboxCount;
    if (comp.dispositionReturn > 0 || comp.consequence > 0 ||
        (comp.category && comp.category.return > 0)) returnSeen = true;
    /* 定额全办后 robust 策略件件亲办、不产生处置回报；隔月用
     * delay 策略才有回报回箱可验占比受控。 */
    MC.handleInboxMonth(freshCore, month % 2 ? 'delay' : 'robust');
    if (month < 12) MC.advanceMonth(freshCore, 20261218);
  }
  const freshByMonth = {};
  freshCore.supplyLog.forEach(x => { freshByMonth[x.month] = (freshByMonth[x.month] || 0) + 1; });
  t('新鲜事项填满收件箱且回报占比受控',
    compositionOk && returnSeen &&
    Object.keys(freshByMonth).filter(m => Number(m) > 1 && freshByMonth[m] >= 2)
      .length >= 9);

  const emergState = postState(samplePosts[0][1]);
  emergState.core2.month = 2; emergState.core2.agenda = null; emergState.core2.supplyKey = null;
  let emergIns = ST.svc.gen.instances(emergState).filter(i => !i.briefing);
  const emergMajor = emergIns.find(i => i.major) || emergIns[0];
  MC.resolveInstance(emergState, emergMajor.uid, 0);
  const emergDoneUids = new Set([emergMajor.uid]);
  for (let k = 0; k < 8 &&
      emergState.core2.agenda.attentionUsed < emergState.core2.agenda.attentionBudget; k++) {
    const left = ST.svc.gen.instances(emergState)
      .filter(i => !i.briefing && !i.done && !i.isMeeting && i.personalAvailable &&
        !emergDoneUids.has(i.uid));
    if (!left.length) break;
    emergDoneUids.add(left[0].uid);
    MC.resolveInstance(emergState, left[0].uid, 0);
  }
  const emergInterrupt = MC.createInterrupt(emergState.core2,
    { title: '突发测试', body: '必须立即处置。' });
  const emergInstance = ST.svc.gen.instances(emergState)
    .find(i => i.matterId === emergInterrupt.id);
  const emergRec = emergInstance ? MC.resolveInstance(emergState, emergInstance.uid, 0) : null;
  t('突发亲办满额也可办且不占名额不扣健康',
    !!emergInstance && emergInstance.incident && emergInstance.attentionCost === 0 &&
    emergInstance.personalAvailable && emergInstance.dispositionOpts.length === 0 &&
    !!emergRec && emergRec.noSlot === true &&
    emergState.core2.agenda.attentionUsed === emergState.core2.agenda.attentionBudget &&
    emergState.core2.agenda.attentionRemaining === 0 &&
    emergState.core2.health === 90);

  const ignoreState = {}; MC.init(ignoreState); const ignoreCore = ignoreState.core2;
  ignoreCore.month = 1;
  const ignoreInbox = MC.buildAgenda(ignoreCore);
  MC.advanceMonth(ignoreCore, 20261218);
  /* 月度节奏（2026-12-21）：未亲办进下月按性质自动交办/暂缓，
   * 全部入账排后果，不再一律暂缓。 */
  t('收件箱未处置跨月自动交办/暂缓并入账排回报',
    ignoreCore.handlingLog.filter(x => x.month === 1 && x.automatic).length ===
      ignoreInbox.length &&
    ignoreCore.ledgerEntries.some(e => /^disposition-/.test(e.source)) &&
    ignoreCore.consequences.filter(c => c.kind === 'disposition-return').length >=
      ignoreInbox.filter(m => !MC.isMeetingMatter(m)).length);


  /* 供给与回报修复：结案、具体选项、白名单、按线简报、跨线低频、层级对象、座位处置。 */
  function dispositionOutcomeCase(wanted) {
    for (let i = 0; i < 200; i++) {
      const st = {}; MC.init(st); const c = st.core2; c.month = 2; c.seed = 9000 + i;
      const m = MC.createMatter(c, { seedId: 'repair-return-' + i, title: '救助资金拨付争议',
        body: '原正文', source: 'test', status: 'monitoring', weight: 2, urgency: 50, impact: 60,
        topic: '救助资金拨付争议', conflict: '财政与民政对拨付条件说法不一致',
        context: { object: '救助资金拨付', sticking: '拨付条件不一致', resource: '救助专项资金',
          opponent: '财政部门', deadlineText: '本月底前', decisionObject: '保救助还是压项目' },
        options: [{ label: '亲自定案', strategy: 'robust', effects: { perf: 85 } }] });
      m.handling = { action: 'delegate-deputy', assignee: '分管副职' };
      const r = MC.processDispositionReturn(c, m, 'delegate-deputy');
      if (r.category === wanted) return { c, m, r };
    }
    return null;
  }
  const deliveredCase = dispositionOutcomeCase('delivered');
  const partialCase = dispositionOutcomeCase('partial');
  const badCase = dispositionOutcomeCase('bad');
  t('处置办成默认结案进简报不回箱',
    !!deliveredCase && deliveredCase.m.status === 'closed' && !deliveredCase.m.followUpPending &&
    deliveredCase.c.resultLog.some(x => x.matterId === deliveredCase.m.id && x.detail.includes('救助资金拨付')));
  t('处置部分办成或失控带新正文新选项只回一次',
    !!partialCase && !!badCase && partialCase.m.status === 'active' && partialCase.m.returnCount === 1 &&
    partialCase.m.title.includes('还没办结') && partialCase.m.body.includes('只办成无争议部分') &&
    partialCase.m.options.some(o => o.label.includes('救助资金拨付')) &&
    badCase.m.title.includes('争议扩大') && badCase.m.body.includes('新争议'));
  if (partialCase) {
    partialCase.c.month = 3;
    MC.disposeMatter(partialCase.c, partialCase.m, 'delegate-deputy');
    partialCase.c.month = 4;
    MC.processDispositionReturn(partialCase.c, partialCase.m, 'delegate-deputy');
  }
  t('回报事项第二次处置不再循环回箱',
    !!partialCase && partialCase.m.status === 'closed' && partialCase.m.returnCount === 1);
  const personalState = {}; MC.init(personalState); const personalCore = personalState.core2;
  personalCore.month = 1;
  const personalMatter = MC.createMatter(personalCore, { seedId: 'repair-personal', title: '普通事项',
    body: '需要定案', source: 'test', status: 'active', weight: 1,
    options: [{ label: '定案', strategy: 'robust', effects: { perf: 85, trust: 1 } }] });
  MC.resolveMatter(personalCore, personalMatter, personalMatter.options[0]);
  MC.advanceMonth(personalCore, 1); MC.advanceMonth(personalCore, 1);
  t('普通亲自决策不排核验回箱',
    personalMatter.status === 'closed' && !personalMatter.followUpPending &&
    personalCore.resultLog.some(x => x.matterId === personalMatter.id));

  const finSeed = { id: 'repair-fin', line: 'fin', title: '预算草案中的真实收支缺口',
    body: '工资、民生和工程项目同时要钱，预算单位坚持先保工程，财政发现真实缺口。', scale: 3 };
  const finAdapted = MC.adaptSeed(cl, finSeed,
    { line: 'fin', band: 'county', kind: 'chief', scope: 'department' }, { dryRun: true });
  const peopleAdapted = MC.adaptSeed(cl,
    { id: 'repair-people', line: 'mca', title: '救助名单与资格对不上',
      body: '基层经办单位名单与资格不一致，群众投诉。', scale: 3 },
    'county-mca-chief', { dryRun: true });
  t('亲自选项绑定对象对手期限且效果取舍对应',
    finAdapted.spec.options[0].label.includes('预算草案中的真实收支缺口') &&
    finAdapted.spec.options.some(o => o.label.includes('预算单位')) &&
    finAdapted.spec.options.some(o => /本月底前|下月上会前/.test(o.label)) &&
    finAdapted.spec.options[0].effects.team < peopleAdapted.spec.options[0].effects.team &&
    peopleAdapted.spec.options[0].effects.rep > finAdapted.spec.options[0].effects.rep);

  const townshipProfile = MC.seatProfileFor({ line: 'gov', band: 'town', kind: 'staff',
    scope: 'territorial', territorial: true, platformType: 'township', title: '科员' });
  const orgSeed = { id: 'repair-org', line: 'org', title: '机关职数配备检查',
    body: '机关职数配备与编制口径不一致。', scale: 2 };
  const communitySeed = { id: 'repair-community', line: 'mca', title: '社区救助初审名单争议',
    body: '社区居民对救助初审名单有争议，村干部说法不一致。', scale: 2 };
  const streetIndustrial = MC.adaptSeed(cl,
    { id: 'repair-industrial', line: 'miit', title: '工业技术改造补贴', body: '企业技术改造补贴申请。', scale: 3 },
    'street-director', { dryRun: true });
  const headRoutine = MC.adaptSeed(cl,
    { id: 'repair-doc', line: 'govOffice', title: '政策解读材料：现在能算办完吗',
      body: '政策解读材料已经印发。', scale: 3 }, 'county-head', { dryRun: true });
  const headFiscal = MC.adaptSeed(cl,
    { id: 'repair-head-fiscal', line: 'fin', title: '全县财政盘子保工资还是保项目',
      body: '全县财政资金不足，工资、民生和重大项目同时要钱。', scale: 4 },
    'county-head', { dryRun: true });
  t('属地统筹白名单与角色框过滤全模板直通',
    MC.adaptSeed(cl, orgSeed, townshipProfile, { dryRun: true }).disposition === 'rejected' &&
    MC.adaptSeed(cl, communitySeed, townshipProfile, { dryRun: true }).audit.coordinationRole === '属地初审与上报' &&
    streetIndustrial.disposition === 'rejected' && headRoutine.disposition === 'rejected' &&
    headFiscal.audit.coordinationRole === '县级统筹' && headFiscal.spec.title.includes('县级财政'));

  const finBriefing = ST.svc.gen.instances(postState(samplePosts[1][1])).find(i => i.briefing);
  const mcaBriefing = ST.svc.gen.instances(postState(samplePosts[0][1])).find(i => i.briefing);
  /* 2026-12-21 真机简报结构化：分区短句，不再墙文本拼全标题；
   * 按线汇报改查 briefingSections 的项目进度区（短名）。 */
  t('简报按线汇报且无内部词（瘦身至多3区每区2行）',
    !/养老照护体系|救助精准化|社区治理规则|auto-settled/.test(finBriefing.body) &&
    (finBriefing.briefingSections || []).length <= 3 &&
    (finBriefing.briefingSections || []).every(sec => sec.lines.length <= 2) &&
    (finBriefing.briefingSections || []).some(sec => sec.label.indexOf('项目进度') === 0) &&
    (mcaBriefing.briefingSections || []).some(sec => sec.label.indexOf('项目进度') === 0 &&
      sec.lines.some(l => l.includes('养老照护体系'))));

  const justiceIrrelevant = MC.adaptSeed(cl,
    { id: 'repair-cross-irrelevant', line: 'miit', crossLine: true, projectType: 'tech',
      title: '工业设备更新', body: '企业设备更新进度滞后。', scale: 3 },
    { line: 'justice', band: 'county', kind: 'chief', scope: 'department' }, { dryRun: true });
  const justiceRelevant = MC.adaptSeed(cl,
    { id: 'repair-cross-relevant', line: 'housing', crossLine: true, projectType: 'housing',
      title: '安置方案合同责任边界争议', body: '安置方案合同条款与执法边界不一致。', scale: 3 },
    { line: 'justice', band: 'county', kind: 'chief', scope: 'department' }, { dryRun: true });
  function crossShare(profileInput) {
    const st = {}; MC.init(st); const c = st.core2; c.month = 1;
    const profile = MC.seatProfileFor(profileInput);
    let total = 0, cross = 0;
    for (let month = 1; month <= 6; month++) {
      const agenda = MC.buildAgenda(c, profile);
      total += agenda.length;
      cross += agenda.filter(m => m.adapter && m.adapter.crossLineRole).length;
      MC.handleInboxMonth(c, 'robust', null);
      if (month < 6) MC.advanceMonth(c, 20261218);
    }
    return { total, cross, pct: total ? cross / total : 0 };
  }
  const justiceCross = crossShare({ line: 'justice', band: 'county', kind: 'chief', scope: 'department' });
  const finCross = crossShare({ line: 'fin', band: 'city', kind: 'chief', scope: 'department' });
  t('跨线角色贴合本线且六个月占比低于20%',
    justiceIrrelevant.disposition === 'rejected' &&
    justiceRelevant.audit.crossLineRole === '审合法性与执法边界' &&
    justiceCross.pct < 0.2 && finCross.pct < 0.2);

  const levelFrames = [
    { line: 'fin', band: 'county', kind: 'chief', scope: 'department' },
    { line: 'fin', band: 'city', kind: 'chief', scope: 'department' },
    { line: 'fin', band: 'province', kind: 'inner', scope: 'inner' },
    { line: 'fin', band: 'central', kind: 'inner', scope: 'inner' }
  ].map(input => MC.adaptSeed(cl, finSeed, input, { dryRun: true }));
  t('同母题跨层级换决策对象',
    levelFrames[0].spec.title.includes('保哪一项') &&
    /区县/.test(levelFrames[1].spec.title + levelFrames[1].spec.body) &&
    /市县|全省/.test(levelFrames[2].spec.title + levelFrames[2].spec.body) &&
    /转移支付|省份/.test(levelFrames[3].spec.title + levelFrames[3].spec.body) &&
    !/全国规则和试点省份/.test(levelFrames[3].spec.title + levelFrames[3].spec.body) &&
    new Set(levelFrames.map(r => r.spec.body)).size === 4 &&
    new Set(levelFrames.map(r => r.spec.context.decisionObject)).size === 4);

  const staffDispositions = MC.dispositionsForProfile(staffProfile);
  const innerDispositions = MC.dispositionsForProfile(innerProfile);
  const invalidDisposeState = {}; MC.init(invalidDisposeState); invalidDisposeState.core2.month = 1;
  const staffMatter = MC.createMatter(invalidDisposeState.core2,
    { seedId: 'repair-staff-dispose', title: '科员事项', body: '需要处置', source: 'test',
      status: 'active', seatProfileId: staffProfile.id, seatProfile: staffProfile, options: [] });
  const invalidDispose = MC.disposeMatter(invalidDisposeState.core2, staffMatter, 'delegate-deputy');
  t('处置分座位且交办不是免费最优',
    staffDispositions.every(x => !/交办副职|压给下级/.test(x.label)) &&
    innerDispositions.every(x => !/交办副职|压给下级/.test(x.label)) &&
    staffDispositions.some(x => x.label.includes('请主管')) &&
    innerDispositions.some(x => x.label.includes('承办人')) &&
    !invalidDispose.ok && invalidDispose.error === 'disposition-not-allowed-for-seat' &&
    MC.DISPOSITIONS['delegate-deputy'].effects.team < 0 &&
    MC.DISPOSITIONS['delegate-deputy'].effects.risk > 0 &&
    MC.DISPOSITIONS['delegate-deputy'].perf < finAdapted.spec.options[0].effects.perf);

  const repairSupplyState = {}; MC.init(repairSupplyState);
  const repairSupplyCore = repairSupplyState.core2; repairSupplyCore.month = 1;
  let repairReturnOk = true, repairFreshOk = true;
  for (let month = 1; month <= 6; month++) {
    MC.buildAgenda(repairSupplyCore);
    const comp = repairSupplyCore.agenda.composition;
    const returns = comp.dispositionReturn + comp.consequence;
    if (returns > 2) repairReturnOk = false;
    if (month > 1 && comp.freshSeed < 4) repairFreshOk = false;
    MC.handleInboxMonth(repairSupplyCore, 'robust');
    if (month < 6) MC.advanceMonth(repairSupplyCore, 20261218);
  }
  t('六个月回报占比受控且新鲜事项为主', repairReturnOk && repairFreshOk);


  /* 第8步：新核心政绩核验同步到晋升 polLedger，幂等且不被年度归档吞掉。 */
  const syncState = { seed: 1, date: { y: 2030, m: 6 }, attrs: {}, polLedger: [], acc: { penalty: -2 } };
  MC.init(syncState); const syncCore = syncState.core2; syncCore.month = 30;
  MC.applyLedger(syncCore, { source: 'project-completed', reason: '测试项目建成核验',
    achievement: { amount: 40, kind: 'project-completed', projectId: 'mca-care' } });
  MC.applyLedger(syncCore, { source: 'project-failed', reason: '测试项目烂尾扣回',
    achievement: { amount: -5, kind: 'project-failed-clawback', projectId: 'mca-relief' } });
  MC.archiveCore(syncCore, 1);
  MC.syncAttrs(syncState); MC.syncAttrs(syncState);
  t('政绩核验幂等同步polLedger且归档不丢账',
    syncState.polLedger.length === 2 &&
    syncState.polLedger.reduce((n, e) => n + e.amount, 0) === 35 &&
    syncState.attrs.pol === 35 && syncCore.pendingPromotionPol.length === 0 &&
    syncState.polLedger.every(e => e.coreLedgerId && e.note.includes('新核心政绩核验')));
  syncCore.ledgers.trust = 62; syncCore.ledgers.team = 71; syncCore.ledgers.rep = 60;
  syncState.attrs.circle = 13; /* 退役字段：syncAttrs 不得把 trust 镜像进 circle */
  syncCore.ledgers.risk = 38; syncCore.perfYear = { weighted: 840, weight: 10, items: [] };
  MC.syncAttrs(syncState);
  t('五本账与晋升S口径对齐',
    syncState.attrs.net === 62 && syncState.attrs.sub === 71 && syncState.attrs.rep === 60 &&
    syncState.attrs.circle === 13 &&
    syncState.attrs.risk === 38 && syncState.reviewRisk === 38 &&
    ST.svc.perf.yearScore(syncState, 2030).score === 82);
  /* R6：外加审查增量 excess 持久化、按月衰减，不被重复 syncAttrs 抹掉；
   * acc.byTier 按 perfYear.items 真算。R3：垫片别名/空钩子已删。 */
  syncState.reviewRisk += 20;
  MC.syncAttrs(syncState); MC.syncAttrs(syncState);
  const excessKept = syncState.reviewRisk === 58;
  syncCore.month += 1; MC.syncAttrs(syncState);
  t('审查excess跨同步保留且按月衰减', excessKept &&
    Math.abs(syncState.reviewRisk - 56) < 0.01);
  syncCore.perfYear = { weighted: 840, weight: 10,
    items: [{ score: 95 }, { score: 72 }, { score: 55 }, { score: 40 }] };
  MC.syncAttrs(syncState);
  t('acc.byTier按perfYear真算', syncState.acc.byTier.great === 1 &&
    syncState.acc.byTier.good === 1 && syncState.acc.byTier.pass === 1 &&
    syncState.acc.byTier.poor === 1);
  t('垫片别名与空钩子已删', !('ensureYear' in ST.svc.gen) &&
    !('purge' in ST.svc.gen) && !('reconcileOffice' in ST.svc.gen) &&
    !('deriveOdds' in ST.svc.gen) && !('onTransfer' in ST.svc.project) &&
    !('decideMove' in ST.svc.promote));
  const scoreCfg = ST.cfg.score;
  const benchRows = Object.values(scoreCfg.seniorVacancies.benchmarks).flat();
  t('Bz/政绩门槛/高层基准按新核心量级校准',
    scoreCfg.bz.map(x => x.bz).join(',') === '160,290,420,520,600,680' &&
    scoreCfg.formula.polGate[11] === 380 && scoreCfg.formula.riskGate.max === 75 &&
    benchRows.every(r => r.pol >= 260 && r.pol <= 470 && r.perf >= 70 && r.perf <= 88 &&
      r.rep <= 70 && r.risk >= 15 && r.risk <= 55));
  function qualState(pol, risk) {
    return { seed: 1, lv: 6, age: 42, date: { y: 2030, m: 6 },
      stats: { months: 240 }, lastPromoMonth: 120, lastMoveMonth: 180,
      attrs: { net: 60, sub: 70, rep: 60, risk: risk, health: 90 },
      reviewRisk: risk, perf: { year: 2029, score: 84, band: 'good' }, perfLog: [],
      punish: [], polLedger: [{ y: 2029, m: 12, amount: pol, note: '测试' }],
      post: { band: 'city', kind: 'chief', title: '局长', deptName: '测试市局' } };
  }
  t('烂尾政绩不足与风险爆表在副厅前被卡',
    !ST.svc.promote.qualification(qualState(20, 30)).ok &&
    !ST.svc.promote.qualification(qualState(300, 100)).ok &&
    ST.svc.promote.qualification(qualState(300, 38)).ok);



  /* 三条线：权力工具箱、长项目、处境池与层级/座位变换。 */
  const lineProfiles = ['mca', 'justice', 'fin'].map(line => MC.LINE_PROFILES[line]);
  t('三条线均有权力工具箱与跨线角色', lineProfiles.every(lp => lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.toolbox.crossLineRole && lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length)));
  t('三条线工具箱权力形状可分辨',
    MC.LINE_PROFILES.mca.toolbox.resources.join().includes('救助与安置名额') &&
    MC.LINE_PROFILES.justice.toolbox.resources.join().includes('行政复议决定权') &&
    MC.LINE_PROFILES.fin.toolbox.resources.join().includes('债务限额') &&
    new Set(lineProfiles.map(lp => lp.toolbox.crossLineRole)).size === 3);
  const lineProjectState = {}; MC.init(lineProjectState); lineProjectState.core2.month = 1;
  const justiceProfile = MC.seatProfileFor({ line: 'justice', band: 'county', kind: 'chief', scope: 'department' });
  const finProfile = MC.seatProfileFor({ line: 'fin', band: 'county', kind: 'chief', scope: 'department' });
  const justiceProjects = MC.ensureLineProjects(lineProjectState.core2, justiceProfile);
  const finProjects = MC.ensureLineProjects(lineProjectState.core2, finProfile);
  t('司法财政各有3个县级长项目且状态向量完整',
    justiceProjects.length === 3 && finProjects.length === 3 &&
    justiceProjects.concat(finProjects).every(p => p.line && p.band === 'county' &&
      ['progress','quality','cost','debt','legitimacy','support','political','demand','risk','responsibility']
        .every(k => typeof p[k] === 'number') && p.nodeActions.length === 4 && p.redlines.length));
  t('县级主官座位带本线工具箱动词资源红线',
    justiceProfile.verbs.includes('决定复议纠错') && justiceProfile.resources.includes('合法性审查意见') &&
    finProfile.verbs.includes('控债务') && finProfile.resources.includes('国库库款') &&
    finProfile.redlines.includes('隐性债务'));
  const justiceSeed = MC.lineMatters('justice')[0];
  const justiceFrames = [
    { line: 'justice', band: 'county', kind: 'chief', scope: 'department' },
    { line: 'justice', band: 'city', kind: 'chief', scope: 'department' },
    { line: 'justice', band: 'province', kind: 'inner', scope: 'inner' },
    { line: 'justice', band: 'central', kind: 'inner', scope: 'inner' },
    { line: 'justice', band: 'county', kind: 'deputy', scope: 'department' },
    { line: 'justice', band: 'county', kind: 'inner', scope: 'inner' },
    { line: 'justice', band: 'county', kind: 'staff', scope: 'staff' }
  ].map(input => MC.adaptSeed(cl, justiceSeed, input, { dryRun: true }));
  t('同线处境跨层级座位换决策对象与权力动词',
    new Set(justiceFrames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    /区县/.test(justiceFrames[1].spec.title + justiceFrames[1].spec.body) && /市县|全省/.test(justiceFrames[2].spec.title + justiceFrames[2].spec.body) &&
    /省份/.test(justiceFrames[3].spec.title + justiceFrames[3].spec.body) && justiceFrames[4].spec.body.includes('分管范围内') &&
    justiceFrames[5].spec.body.includes('本科室先把关') && justiceFrames[6].spec.body.includes('不能先承诺') &&
    justiceFrames.every(r => r.spec.projectId && r.spec.options.every(o => !o.effects.achievement)));
  const finSeedCurated = MC.lineMatters('fin').find(m => m.id.includes('debt-maturity'));
  const finAdaptedCurated = MC.adaptSeed(cl, finSeedCurated,
    { line: 'fin', band: 'county', kind: 'chief', scope: 'department' }, { dryRun: true });
  t('财政处境选项具体取舍并互锁债务项目',
    finAdaptedCurated.spec.options.length === 4 &&
    finAdaptedCurated.spec.options.every(o => o.effects.project && o.effects.project.id === 'fin-debt') &&
    finAdaptedCurated.spec.options[0].label.includes('置换高息债务') &&
    finAdaptedCurated.spec.options[1].effects.risk > 0 &&
    finAdaptedCurated.spec.options[3].effects.project.risk > 0);
  const returnLineState = {}; MC.init(returnLineState); const returnLineCore = returnLineState.core2;
  returnLineCore.month = 1; returnLineCore.seatProfile = finProfile; returnLineCore.seatProfileId = finProfile.id;
  MC.ensureLineProjects(returnLineCore, finProfile);
  const returnMatter = MC.adaptSeed(returnLineCore, finSeedCurated, finProfile).matter;
  MC.disposeMatter(returnLineCore, returnMatter, 'delegate-deputy');
  MC.advanceMonth(returnLineCore, 20261218);
  t('回报带财政特有新信息或结案进简报',
    returnMatter.status === 'closed' ? returnLineCore.resultLog.some(r =>
      /库款|债务|预算|工程款/.test(r.detail)) :
      /新情况：|需要核对的是/.test(returnMatter.body) && /库款|债务|预算|工程款/.test(returnMatter.body));
  const lineTerms = ['mca', 'justice', 'fin'].map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  /* 36月项目数口径：本线3个长项目恒定，政策/项目链条审批通过
   * 另建 chain-proj-* 项目（robust/harmonious 多、aggressive/
   * delay 否决少），总数随策略分叉，不再恒等于3。 */
  t('三线县主官36个月四策略项目与政绩分叉', lineTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('三线政绩只来自长期核验（项目/任命）且责任份额入账', lineTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason)) &&
    sims[0].projects.every(p => p.responsibility > 0.5 && p.responsibility < 0.8)));


  /* 委员会四线：组织、宣传、政法、纪检监察的权力形状不能互换。 */
  const partyLines = ['org', 'prop', 'polaff', 'superv'];
  const partyProfiles = partyLines.map(line => MC.LINE_PROFILES[line]);
  t('委员会四线均有工具箱、3项目、扩池处境（192/288/384）', partyProfiles.every(lp => lp && lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length) &&
    lp.matters.every(m => m.options.length === 4 && m.options.every(o => o.effects.project))));
  t('委员会四线权力形状可分辨', MC.LINE_PROFILES.org.toolbox.resources.join().includes('机构编制与领导职数') &&
    MC.LINE_PROFILES.prop.toolbox.resources.join().includes('出版版权广电监管') &&
    MC.LINE_PROFILES.polaff.toolbox.redlines.join().includes('干预个案裁判和侦查') &&
    MC.LINE_PROFILES.superv.toolbox.redlines.join().includes('打听案情和说情干预') &&
    new Set(partyProfiles.map(lp => lp.toolbox.crossLineRole)).size === 4);
  const partyChiefInputs = {
    org: { line: 'org', band: 'county', kind: 'chief', scope: 'department', sys: 'party' },
    prop: { line: 'prop', band: 'county', kind: 'chief', scope: 'department', sys: 'party' },
    polaff: { line: 'polaff', band: 'county', kind: 'chief', scope: 'department', sys: 'party' },
    superv: { line: 'superv', band: 'county', kind: 'chief', scope: 'department', sys: 'disc' }
  };
  const partyChiefProfiles = Object.fromEntries(partyLines.map(line =>
    [line, MC.seatProfileFor(partyChiefInputs[line])]));
  t('委员会四线县级主官座位带专线动词与禁区',
    partyChiefProfiles.org.seat === 'party-dept-chief' && partyChiefProfiles.org.verbs.includes('核编制职数') &&
    partyChiefProfiles.prop.verbs.includes('管出版广电阵地') &&
    partyChiefProfiles.polaff.verbs.includes('协调政法单位') &&
    partyChiefProfiles.superv.seat === 'discipline-chief' &&
    partyChiefProfiles.superv.verbs.includes('批准初核立案') &&
    partyChiefProfiles.polaff.forbidden.join().includes('干预个案裁判和侦查'));
  const partyTransforms = partyLines.map(line => {
    const seed = MC.lineMatters(line)[0];
    const sys = line === 'superv' ? 'disc' : 'party';
    return [
      { line, band: 'county', kind: 'chief', scope: 'department', sys },
      { line, band: 'city', kind: 'chief', scope: 'department', sys },
      { line, band: 'province', kind: 'inner', scope: 'inner', sys },
      { line, band: 'central', kind: 'inner', scope: 'inner', sys },
      { line, band: 'county', kind: 'deputy', scope: 'department', sys },
      { line, band: 'county', kind: 'inner', scope: 'inner', sys },
      { line, band: 'county', kind: 'staff', scope: 'staff', sys }
    ].map(input => MC.adaptSeed(cl, seed, input, { dryRun: true }));
  });
  t('委员会四线跨层级座位换决策对象且项目互锁', partyTransforms.every(frames =>
    frames.every(r => r.disposition === 'agenda' && r.spec.projectId &&
      r.spec.options.every(o => o.effects.project && !o.effects.achievement)) &&
    new Set(frames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    /区县/.test(frames[1].spec.title + frames[1].spec.body) && /市县|全省/.test(frames[2].spec.title + frames[2].spec.body) &&
    /省份/.test(frames[3].spec.title + frames[3].spec.body) && frames[6].spec.body.includes('不能先承诺')));
  const supervSeed = MC.lineMatters('superv').find(m => m.id.startsWith('superv-inquiry-pressure-'));
  const supervAdapted = MC.adaptSeed(cl, supervSeed, partyChiefInputs.superv, { dryRun: true });
  t('纪检处境体现打听案情压力并互锁案件项目',
    supervAdapted.spec.options[0].label.includes('登记打听干预') &&
    supervAdapted.spec.options.every(o => o.effects.project.id === 'superv-cases'));
  const centralOrgChief = MC.seatProfileFor({ line: 'org', band: 'central', kind: 'chief', scope: 'department', sys: 'party' });
  const provincePropInner = MC.seatProfileFor({ line: 'prop', band: 'province', kind: 'inner', scope: 'inner', sys: 'party' });
  t('委员会省部座位动词不串政府厅部口径',
    centralOrgChief.verbs.some(v => v.startsWith('定全国')) &&
    !centralOrgChief.verbs.some(v => /报部领导|协调部省/.test(v)) &&
    provincePropInner.verbs.some(v => v.startsWith('拟省级')) &&
    !provincePropInner.verbs.some(v => /报厅领导|拟拟/.test(v)));
  const domainState = {}; MC.init(domainState); const domainCore = domainState.core2;
  domainCore.month = 1;
  const domainMatter = MC.adaptSeed(domainCore, MC.lineMatters('org')[0], partyChiefInputs.org).matter;
  MC.recordRepetition(domainCore, domainMatter);
  const sameDomain = MC.lineMatters('org').find(m => m.context.domain === domainMatter.context.domain && m.id !== domainMatter.seedId);
  const sameDomainDry = MC.adaptSeed(domainCore, sameDomain, partyChiefInputs.org, { dryRun: true });
  t('专线同域3个月冷却防同月同选项复演', MC.cooldownHit(domainCore, sameDomainDry.spec).domain === true);
  const partyReturnState = {}; MC.init(partyReturnState); const partyReturnCore = partyReturnState.core2;
  partyReturnCore.month = 1; partyReturnCore.seatProfile = partyChiefProfiles.org;
  partyReturnCore.seatProfileId = partyChiefProfiles.org.id;
  MC.ensureLineProjects(partyReturnCore, partyChiefProfiles.org);
  const partyReturnMatter = MC.adaptSeed(partyReturnCore, MC.lineMatters('org')[0], partyChiefProfiles.org).matter;
  MC.disposeMatter(partyReturnCore, partyReturnMatter, 'delegate-deputy');
  MC.advanceMonth(partyReturnCore, 20261218);
  t('回报带组织部特有新信息或结案进简报',
    partyReturnMatter.status === 'closed' ? partyReturnCore.resultLog.some(r =>
      /考察|任免|编制|干部/.test(r.detail)) :
      /新情况：|需要核对的是/.test(partyReturnMatter.body) &&
      /考察|任免|编制|干部/.test(partyReturnMatter.body));
  const partyTerms = partyLines.map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  t('委员会四线县主官36个月四策略项目与政绩分叉', partyTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('委员会四线政绩只来自长期核验（项目/任命）', partyTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason))));


  /* 办公综合四线：委员会办公厅、政府综合、政府办公厅、发展改革。 */
  const officeLines = ['office', 'gov', 'govOffice', 'dev'];
  const officeProfiles = officeLines.map(line => MC.LINE_PROFILES[line]);
  t('办公综合四线均有工具箱、3项目、扩池处境（192/288/384）', officeProfiles.every(lp => lp && lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length) &&
    lp.matters.every(m => m.options.length === 4 && m.options.every(o => o.effects.project))));
  t('办公综合四线权力形状可分辨',
    MC.LINE_PROFILES.office.toolbox.resources.join().includes('保密审查') &&
    MC.LINE_PROFILES.office.toolbox.resources.join().includes('社会工作统筹') &&
    MC.LINE_PROFILES.gov.toolbox.resources.join().includes('跨部门分工调度') &&
    MC.LINE_PROFILES.govOffice.toolbox.resources.join().includes('政务公开审查') &&
    MC.LINE_PROFILES.dev.toolbox.resources.join().includes('市场监管执法') &&
    MC.LINE_PROFILES.dev.toolbox.permits.join().includes('药品流通监管') &&
    new Set(officeProfiles.map(lp => lp.toolbox.crossLineRole)).size === 4);
  const officeChiefInputs = {
    office: { line: 'office', band: 'county', kind: 'chief', scope: 'department', sys: 'party' },
    gov: { line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov' },
    govOffice: { line: 'govOffice', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' },
    dev: { line: 'dev', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' }
  };
  const officeChiefProfiles = Object.fromEntries(officeLines.map(line =>
    [line, MC.seatProfileFor(officeChiefInputs[line])]));
  t('办公综合四线县级主官座位带专线动词与禁区',
    officeChiefProfiles.office.seat === 'party-dept-chief' && officeChiefProfiles.office.verbs.includes('管保密档案') &&
    officeChiefProfiles.gov.seat === 'gov-chief' && officeChiefProfiles.gov.verbs.includes('分配跨部门任务') &&
    officeChiefProfiles.govOffice.verbs.includes('管信访公开') &&
    officeChiefProfiles.dev.verbs.includes('审批核准备案') &&
    officeChiefProfiles.office.forbidden.join().includes('直接拨付财政资金') &&
    officeChiefProfiles.gov.forbidden.join().includes('直接决定干部任免'));
  const officeTransforms = officeLines.map(line => {
    const seed = MC.lineMatters(line)[0];
    const sys = line === 'office' ? 'party' : 'gov';
    return [
      officeChiefInputs[line],
      { line, band: 'city', kind: 'chief', scope: line === 'gov' ? 'government' : 'department', sys },
      { line, band: 'province', kind: 'inner', scope: 'inner', sys },
      { line, band: 'central', kind: 'inner', scope: 'inner', sys },
      { line, band: 'county', kind: 'deputy', scope: line === 'gov' ? 'government' : 'department', sys },
      { line, band: 'county', kind: 'inner', scope: 'inner', sys },
      { line, band: 'county', kind: 'staff', scope: 'staff', sys },
      { line, band: 'central', kind: 'chief', scope: line === 'gov' ? 'government' : 'department', sys }
    ].map(input => MC.adaptSeed(cl, seed, input, { dryRun: true }));
  });
  t('办公综合四线8座位换决策对象且项目互锁', officeTransforms.every(frames =>
    frames.every(r => r.disposition === 'agenda' && r.spec.projectId &&
      r.spec.options.every(o => o.effects.project && !o.effects.achievement)) &&
    new Set(frames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    frames[6].spec.body.includes('不能先承诺')));
  const cityGovSeed = { id: 'city-gov-coord', line: 'fin', title: '重大资金统筹', topic: '重大资金统筹',
    conflict: '重大项目资金需要市级统筹，部门对牵头责任有争议。', scale: 4, weight: 3,
    escalationFlags: ['major-project', 'fiscal-risk'], context: { object: '重大资金统筹', sticking: '牵头责任争议' } };
  const cityGovAdapted = MC.adaptSeed(cl, cityGovSeed,
    { line: 'gov', band: 'city', kind: 'chief', scope: 'government', sys: 'gov' }, { dryRun: true });
  t('市长统筹事项不串县级口径', cityGovAdapted.spec.adapter.coordinationRole === '市级统筹' &&
    cityGovAdapted.spec.body.includes('市级统筹') && !cityGovAdapted.spec.body.includes('县级财政'));
  const devDrugSeed = MC.lineMatters('dev').find(m => m.id.includes('-food-drug-circulation-'));
  const devDrugAdapted = MC.adaptSeed(cl, devDrugSeed, officeChiefInputs.dev, { dryRun: true });
  t('发改处境覆盖药品流通并互锁市场项目',
    devDrugAdapted.spec.options[0].label.includes('全链条核查流通质量') &&
    devDrugAdapted.spec.options.every(o => o.effects.project.id === 'dev-market'));
  const officeReturnState = {}; MC.init(officeReturnState); const officeReturnCore = officeReturnState.core2;
  officeReturnCore.month = 1; officeReturnCore.seatProfile = officeChiefProfiles.office;
  officeReturnCore.seatProfileId = officeChiefProfiles.office.id;
  MC.ensureLineProjects(officeReturnCore, officeChiefProfiles.office);
  const officeReturnMatter = MC.adaptSeed(officeReturnCore, MC.lineMatters('office')[3], officeChiefProfiles.office).matter;
  MC.disposeMatter(officeReturnCore, officeReturnMatter, 'delegate-deputy');
  MC.advanceMonth(officeReturnCore, 20261218);
  t('回报带委员会办公厅特有新信息或结案进简报',
    officeReturnMatter.status === 'closed' ? officeReturnCore.resultLog.some(r =>
      /文稿|会议|督办|档案|保密/.test(r.detail)) :
      /新情况：|需要核对的是/.test(officeReturnMatter.body) &&
      /文稿|会议|督办|档案|保密/.test(officeReturnMatter.body));
  const officeTerms = officeLines.map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  t('办公综合四线县主官36个月四策略项目与政绩分叉', officeTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('办公综合四线政绩只来自长期核验（项目/任命）', officeTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason))));

  /* 经济四线：技术发展、金融资产监督管理、税务、烟草专卖。 */
  const economyLines = ['tech', 'fsr', 'tax', 'tobacco'];
  const economyProfiles = economyLines.map(line => MC.LINE_PROFILES[line]);
  t('经济四线均有工具箱、3项目、扩池处境（192/288/384）', economyProfiles.every(lp => lp && lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length) &&
    lp.matters.every(m => m.options.length === 4 && m.options.every(o => o.effects.project))));
  t('经济四线权力形状可分辨',
    MC.LINE_PROFILES.tech.toolbox.resources.join().includes('高新技术企业认定') &&
    MC.LINE_PROFILES.fsr.toolbox.resources.join().includes('国企资产人事考核') &&
    MC.LINE_PROFILES.tax.toolbox.redlines.join().includes('收过头税和预征摊派') &&
    MC.LINE_PROFILES.tobacco.toolbox.resources.join().includes('卷烟货源配给') &&
    new Set(economyProfiles.map(lp => lp.toolbox.crossLineRole)).size === 4);
  const economyChiefInputs = Object.fromEntries(economyLines.map(line =>
    [line, { line, band: 'county', kind: 'chief', scope: 'department', sys: 'gov' }]));
  const economyChiefProfiles = Object.fromEntries(economyLines.map(line =>
    [line, MC.seatProfileFor(economyChiefInputs[line])]));
  t('经济四线县级主官座位带专线动词与禁区',
    economyChiefProfiles.tech.verbs.includes('审高新认定推荐') &&
    economyChiefProfiles.fsr.verbs.includes('管国有资产处置') &&
    economyChiefProfiles.tax.verbs.includes('组织收入依法征收') &&
    economyChiefProfiles.tobacco.verbs.includes('管货源配给') &&
    economyChiefProfiles.tax.forbidden.join().includes('收过头税和预征摊派') &&
    economyChiefProfiles.tobacco.forbidden.join().includes('关系户优先配货'));
  const economyTransforms = economyLines.map(line => {
    const seed = MC.lineMatters(line)[0];
    return [
      economyChiefInputs[line],
      { line, band: 'city', kind: 'chief', scope: 'department', sys: 'gov' },
      { line, band: 'province', kind: 'inner', scope: 'inner', sys: 'gov' },
      { line, band: 'central', kind: 'inner', scope: 'inner', sys: 'gov' },
      { line, band: 'county', kind: 'deputy', scope: 'department', sys: 'gov' },
      { line, band: 'county', kind: 'inner', scope: 'inner', sys: 'gov' },
      { line, band: 'county', kind: 'staff', scope: 'staff', sys: 'gov' },
      { line, band: 'central', kind: 'chief', scope: 'department', sys: 'gov' }
    ].map(input => MC.adaptSeed(cl, seed, input, { dryRun: true }));
  });
  t('经济四线8座位换决策对象且项目互锁', economyTransforms.every(frames =>
    frames.every(r => r.disposition === 'agenda' && r.spec.projectId &&
      r.spec.options.every(o => o.effects.project && !o.effects.achievement)) &&
    new Set(frames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    frames[6].spec.body.includes('不能先承诺')));
  const taxSeed = MC.lineMatters('tax').find(m => m.id.includes('-revenue-pressure-'));
  const taxAdapted = MC.adaptSeed(cl, taxSeed, economyChiefInputs.tax, { dryRun: true });
  t('税务处境体现收过头税红线并互锁征管项目',
    taxAdapted.spec.options[0].label.includes('依法按期征收') &&
    taxAdapted.spec.options.every(o => o.effects.project.id === 'tax-collection'));
  const tobaccoSeed = MC.lineMatters('tobacco').find(m => m.id.includes('-supply-allocation-'));
  const tobaccoAdapted = MC.adaptSeed(cl, tobaccoSeed, economyChiefInputs.tobacco, { dryRun: true });
  t('烟草处境体现关系配货压力并互锁市场项目',
    tobaccoAdapted.spec.options[0].label.includes('公开配给') &&
    tobaccoAdapted.spec.options.every(o => o.effects.project.id === 'tobacco-market'));
  const economyReturnState = {}; MC.init(economyReturnState); const economyReturnCore = economyReturnState.core2;
  economyReturnCore.month = 1; economyReturnCore.seatProfile = economyChiefProfiles.tax;
  economyReturnCore.seatProfileId = economyChiefProfiles.tax.id;
  MC.ensureLineProjects(economyReturnCore, economyChiefProfiles.tax);
  const economyReturnMatter = MC.adaptSeed(economyReturnCore, MC.lineMatters('tax')[0], economyChiefProfiles.tax).matter;
  MC.disposeMatter(economyReturnCore, economyReturnMatter, 'delegate-deputy');
  MC.advanceMonth(economyReturnCore, 20261218);
  t('回报带税务特有新信息或结案进简报',
    economyReturnMatter.status === 'closed' ? economyReturnCore.resultLog.some(r =>
      /税款|退税|稽查|纳税人/.test(r.detail)) :
      /新情况：|需要核对的是/.test(economyReturnMatter.body) &&
      /税款|退税|稽查|纳税人/.test(economyReturnMatter.body));
  const economyTerms = economyLines.map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  t('经济四线县主官36个月四策略项目与政绩分叉', economyTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('经济四线政绩只来自长期核验（项目/任命）', economyTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason))));

  /* 民生四线：卫生健康、人力资源和社会保障、公安、文化和旅游。 */
  const livelihoodLines = ['health', 'hrss', 'pub', 'culture'];
  const livelihoodProfiles = livelihoodLines.map(line => MC.LINE_PROFILES[line]);
  t('民生四线均有工具箱、3项目、扩池处境（192/288/384）', livelihoodProfiles.every(lp => lp && lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length) &&
    lp.matters.every(m => m.options.length === 4 && m.options.every(o => o.effects.project))));
  t('民生四线权力形状可分辨',
    MC.LINE_PROFILES.health.toolbox.resources.join().includes('医保基金监管') &&
    MC.LINE_PROFILES.hrss.toolbox.resources.join().includes('劳动监察执法') &&
    MC.LINE_PROFILES.pub.toolbox.redlines.join().includes('有案不立压案不查') &&
    MC.LINE_PROFILES.culture.toolbox.resources.join().includes('文物修缮保护审批') &&
    new Set(livelihoodProfiles.map(lp => lp.toolbox.crossLineRole)).size === 4);
  const livelihoodChiefInputs = Object.fromEntries(livelihoodLines.map(line =>
    [line, { line, band: 'county', kind: 'chief', scope: 'department',
      sys: line === 'pub' ? 'police' : 'gov' }]));
  const livelihoodChiefProfiles = Object.fromEntries(livelihoodLines.map(line =>
    [line, MC.seatProfileFor(livelihoodChiefInputs[line])]));
  t('民生四线县级主官座位带专线动词与禁区',
    livelihoodChiefProfiles.health.verbs.includes('管疫情报告处置') &&
    livelihoodChiefProfiles.hrss.verbs.includes('管欠薪劳动监察') &&
    livelihoodChiefProfiles.pub.verbs.includes('指挥警务防控') &&
    livelihoodChiefProfiles.culture.verbs.includes('审文物修缮开发') &&
    livelihoodChiefProfiles.health.forbidden.join().includes('瞒报迟报疫情') &&
    livelihoodChiefProfiles.pub.forbidden.join().includes('刑讯逼供') &&
    livelihoodChiefProfiles.culture.forbidden.join().includes('文物损毁丢失'));
  const livelihoodTransforms = livelihoodLines.map(line => {
    const seed = MC.lineMatters(line)[0];
    const sys = line === 'pub' ? 'police' : 'gov';
    return [
      livelihoodChiefInputs[line],
      { line, band: 'city', kind: 'chief', scope: 'department', sys },
      { line, band: 'province', kind: 'inner', scope: 'inner', sys },
      { line, band: 'central', kind: 'inner', scope: 'inner', sys },
      { line, band: 'county', kind: 'deputy', scope: 'department', sys },
      { line, band: 'county', kind: 'inner', scope: 'inner', sys },
      { line, band: 'county', kind: 'staff', scope: 'staff', sys },
      { line, band: 'central', kind: 'chief', scope: 'department', sys }
    ].map(input => MC.adaptSeed(cl, seed, input, { dryRun: true }));
  });
  t('民生四线8座位换决策对象且项目互锁', livelihoodTransforms.every(frames =>
    frames.every(r => r.disposition === 'agenda' && r.spec.projectId &&
      r.spec.options.every(o => o.effects.project && !o.effects.achievement)) &&
    new Set(frames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    frames[6].spec.body.includes('不能先承诺')));
  const healthSeed = MC.lineMatters('health').find(m => m.id.includes('-disease-report-'));
  const healthAdapted = MC.adaptSeed(cl, healthSeed, livelihoodChiefInputs.health, { dryRun: true });
  t('卫健处境体现瞒报疫情红线并互锁疾控项目',
    healthAdapted.spec.options[0].label.includes('立即报告处置') &&
    healthAdapted.spec.options.every(o => o.effects.project.id === 'health-public'));
  const pubSeed = MC.lineMatters('pub').find(m => m.id.includes('-case-filing-'));
  const pubAdapted = MC.adaptSeed(cl, pubSeed, livelihoodChiefInputs.pub, { dryRun: true });
  t('公安处境体现有案不立红线并互锁刑侦项目',
    pubAdapted.spec.options[0].label.includes('依法立案侦查') &&
    pubAdapted.spec.options.every(o => o.effects.project.id === 'pub-crime'));
  const livelihoodReturnState = {}; MC.init(livelihoodReturnState);
  const livelihoodReturnCore = livelihoodReturnState.core2;
  livelihoodReturnCore.month = 1; livelihoodReturnCore.seatProfile = livelihoodChiefProfiles.hrss;
  livelihoodReturnCore.seatProfileId = livelihoodChiefProfiles.hrss.id;
  MC.ensureLineProjects(livelihoodReturnCore, livelihoodChiefProfiles.hrss);
  const livelihoodReturnMatter = MC.adaptSeed(livelihoodReturnCore,
    MC.lineMatters('hrss')[0], livelihoodChiefProfiles.hrss).matter;
  MC.disposeMatter(livelihoodReturnCore, livelihoodReturnMatter, 'delegate-deputy');
  MC.advanceMonth(livelihoodReturnCore, 20261218);
  t('回报带人社特有新信息或结案进简报',
    livelihoodReturnMatter.status === 'closed' ? livelihoodReturnCore.resultLog.some(r =>
      /待遇|欠薪|岗位|劳动者/.test(r.detail)) :
      /新情况：|需要核对的是/.test(livelihoodReturnMatter.body) &&
      /待遇|欠薪|岗位|劳动者/.test(livelihoodReturnMatter.body));
  const livelihoodTerms = livelihoodLines.map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  t('民生四线县主官36个月四策略项目与政绩分叉', livelihoodTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('民生四线政绩只来自长期核验（项目/任命）', livelihoodTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason))));

  /* 建设四线：应急管理、住房和城乡建设（含城管）、交通运输、农业农村。 */
  const constructionLines = ['mem', 'housing', 'transport', 'agri'];
  const constructionProfiles = constructionLines.map(line => MC.LINE_PROFILES[line]);
  t('建设四线均有工具箱、3项目、扩池处境（192/288/384）', constructionProfiles.every(lp => lp && lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length) &&
    lp.matters.every(m => m.options.length === 4 && m.options.every(o => o.effects.project))));
  t('建设四线权力形状可分辨',
    MC.LINE_PROFILES.mem.toolbox.resources.join().includes('安全生产执法检查') &&
    MC.LINE_PROFILES.housing.toolbox.resources.join().includes('城市管理综合执法') &&
    MC.LINE_PROFILES.transport.toolbox.resources.join().includes('治超执法检查') &&
    MC.LINE_PROFILES.agri.toolbox.resources.join().includes('高标准农田建设验收') &&
    MC.LINE_PROFILES.mem.toolbox.redlines.join().includes('瞒报迟报生产安全事故') &&
    MC.LINE_PROFILES.housing.toolbox.redlines.join().includes('违规预售挪用预售资金') &&
    MC.LINE_PROFILES.transport.toolbox.redlines.join().includes('超限超载放行') &&
    MC.LINE_PROFILES.agri.toolbox.redlines.join().includes('套取粮食农机补贴') &&
    new Set(constructionProfiles.map(lp => lp.toolbox.crossLineRole)).size === 4);
  const constructionChiefInputs = Object.fromEntries(constructionLines.map(line =>
    [line, { line, band: 'county', kind: 'chief', scope: 'department', sys: 'gov' }]));
  const constructionChiefProfiles = Object.fromEntries(constructionLines.map(line =>
    [line, MC.seatProfileFor(constructionChiefInputs[line])]));
  t('建设四线县级主官座位带专线动词与禁区',
    constructionChiefProfiles.mem.verbs.includes('下达停产整顿') &&
    constructionChiefProfiles.housing.verbs.includes('审预售资金拨付') &&
    constructionChiefProfiles.transport.verbs.includes('督办治超执法') &&
    constructionChiefProfiles.agri.verbs.includes('审补贴面积名额') &&
    constructionChiefProfiles.mem.forbidden.join().includes('瞒报迟报生产安全事故') &&
    constructionChiefProfiles.housing.forbidden.join().includes('烂尾楼处置失当') &&
    constructionChiefProfiles.transport.forbidden.join().includes('包庇非法营运') &&
    constructionChiefProfiles.agri.forbidden.join().includes('耕地非农化非粮化放任'));
  const constructionTransforms = constructionLines.map(line => {
    const seed = MC.lineMatters(line)[0];
    return [
      constructionChiefInputs[line],
      { line, band: 'city', kind: 'chief', scope: 'department', sys: 'gov' },
      { line, band: 'province', kind: 'inner', scope: 'inner', sys: 'gov' },
      { line, band: 'central', kind: 'inner', scope: 'inner', sys: 'gov' },
      { line, band: 'county', kind: 'deputy', scope: 'department', sys: 'gov' },
      { line, band: 'county', kind: 'inner', scope: 'inner', sys: 'gov' },
      { line, band: 'county', kind: 'staff', scope: 'staff', sys: 'gov' },
      { line, band: 'central', kind: 'chief', scope: 'department', sys: 'gov' }
    ].map(input => MC.adaptSeed(cl, seed, input, { dryRun: true }));
  });
  t('建设四线8座位换决策对象且项目互锁', constructionTransforms.every(frames =>
    frames.every(r => r.disposition === 'agenda' && r.spec.projectId &&
      r.spec.options.every(o => o.effects.project && !o.effects.achievement)) &&
    new Set(frames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    frames[6].spec.body.includes('不能先承诺')));
  const memSeed = MC.lineMatters('mem').find(m => m.id.includes('-accident-report-'));
  const memAdapted = MC.adaptSeed(cl, memSeed, constructionChiefInputs.mem, { dryRun: true });
  t('应急处境体现瞒报事故红线并互锁安全生产项目',
    memAdapted.spec.options[0].label.includes('立即报告调查') &&
    memAdapted.spec.options.every(o => o.effects.project.id === 'mem-safety'));
  const housingSeed = MC.lineMatters('housing').find(m => m.id.includes('-presale-fund-'));
  const housingAdapted = MC.adaptSeed(cl, housingSeed, constructionChiefInputs.housing, { dryRun: true });
  t('住建处境体现预售资金红线并互锁保交房项目',
    housingAdapted.spec.options[0].label.includes('按节点拨付监管资金') &&
    housingAdapted.spec.options.every(o => o.effects.project.id === 'housing-delivery'));
  const transportSeed = MC.lineMatters('transport').find(m => m.id.includes('-overload-'));
  const transportAdapted = MC.adaptSeed(cl, transportSeed, constructionChiefInputs.transport, { dryRun: true });
  t('交通处境体现超限放行红线并互锁治超项目',
    transportAdapted.spec.options[0].label.includes('卸载处罚') &&
    transportAdapted.spec.options.every(o => o.effects.project.id === 'transport-freight'));
  const agriSeed = MC.lineMatters('agri').find(m => m.id.includes('-grain-subsidy-'));
  const agriAdapted = MC.adaptSeed(cl, agriSeed, constructionChiefInputs.agri, { dryRun: true });
  t('农业处境体现套取补贴红线并互锁粮食项目',
    agriAdapted.spec.options[0].label.includes('按实发放补贴') &&
    agriAdapted.spec.options.every(o => o.effects.project.id === 'agri-grain'));
  const constructionReturnState = {}; MC.init(constructionReturnState);
  const constructionReturnCore = constructionReturnState.core2;
  constructionReturnCore.month = 1; constructionReturnCore.seatProfile = constructionChiefProfiles.housing;
  constructionReturnCore.seatProfileId = constructionChiefProfiles.housing.id;
  MC.ensureLineProjects(constructionReturnCore, constructionChiefProfiles.housing);
  const constructionReturnMatter = MC.adaptSeed(constructionReturnCore,
    MC.lineMatters('housing')[0], constructionChiefProfiles.housing).matter;
  MC.disposeMatter(constructionReturnCore, constructionReturnMatter, 'delegate-deputy');
  MC.advanceMonth(constructionReturnCore, 20261218);
  t('回报带住建特有新信息或结案进简报',
    constructionReturnMatter.status === 'closed' ? constructionReturnCore.resultLog.some(r =>
      /楼盘|业主|预售|交付/.test(r.detail)) :
      /新情况：|需要核对的是/.test(constructionReturnMatter.body) &&
      /楼盘|业主|预售|交付/.test(constructionReturnMatter.body));
  const constructionTerms = constructionLines.map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  t('建设四线县主官36个月四策略项目与政绩分叉', constructionTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('建设四线政绩只来自长期核验（项目/任命）', constructionTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason))));

  /* 司法网信教育四线：法院、检察院、网信、教育和体育（含青年）。 */
  const judicialLines = ['court', 'proc', 'cyber', 'edu'];
  const judicialSys = { court: 'court', proc: 'procuratorate', cyber: 'party', edu: 'gov' };
  const judicialProfiles = judicialLines.map(line => MC.LINE_PROFILES[line]);
  t('司法网信教育四线均有工具箱、3项目、扩池处境（192/288/384）', judicialProfiles.every(lp => lp && lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length) &&
    lp.matters.every(m => m.options.length === 4 && m.options.every(o => o.effects.project))));
  t('司法网信教育四线权力形状可分辨',
    MC.LINE_PROFILES.court.toolbox.resources.join().includes('执行查控与案款发放') &&
    MC.LINE_PROFILES.proc.toolbox.resources.join().includes('公益诉讼检察建议') &&
    MC.LINE_PROFILES.cyber.toolbox.resources.join().includes('舆情巡查研判转办') &&
    MC.LINE_PROFILES.edu.toolbox.resources.join().includes('体育赛事场馆与青年活动名额') &&
    MC.LINE_PROFILES.court.toolbox.redlines.join().includes('干预个案裁判') &&
    MC.LINE_PROFILES.court.toolbox.redlines.join().includes('执行款截留挪用') &&
    MC.LINE_PROFILES.proc.toolbox.redlines.join().includes('该诉不诉') &&
    MC.LINE_PROFILES.cyber.toolbox.redlines.join().includes('越权删帖压制正常监督') &&
    MC.LINE_PROFILES.edu.toolbox.redlines.join().includes('违规招生择校收费') &&
    MC.LINE_PROFILES.edu.toolbox.redlines.join().includes('校园安全瞒报') &&
    new Set(judicialProfiles.map(lp => lp.toolbox.crossLineRole)).size === 4);
  const judicialChiefInputs = Object.fromEntries(judicialLines.map(line =>
    [line, { line, band: 'county', kind: 'chief', scope: 'department', sys: judicialSys[line] }]));
  const judicialChiefProfiles = Object.fromEntries(judicialLines.map(line =>
    [line, MC.seatProfileFor(judicialChiefInputs[line])]));
  t('司法网信教育四线县级主官座位带专线动词与禁区',
    judicialChiefProfiles.court.verbs.includes('主持审判委员会') &&
    judicialChiefProfiles.proc.verbs.includes('主持检察委员会') &&
    judicialChiefProfiles.cyber.verbs.includes('定舆情处置口径') &&
    judicialChiefProfiles.edu.verbs.includes('定学位招生盘子') &&
    judicialChiefProfiles.court.forbidden.join().includes('枉法裁判') &&
    judicialChiefProfiles.proc.forbidden.join().includes('干预办案说情') &&
    judicialChiefProfiles.cyber.forbidden.join().includes('瞒报迟报重大舆情') &&
    judicialChiefProfiles.edu.forbidden.join().includes('拖欠教师待遇'));
  const judicialTransforms = judicialLines.map(line => {
    const seed = MC.lineMatters(line)[0];
    return [
      judicialChiefInputs[line],
      { line, band: 'city', kind: 'chief', scope: 'department', sys: judicialSys[line] },
      { line, band: 'province', kind: 'inner', scope: 'inner', sys: judicialSys[line] },
      { line, band: 'central', kind: 'inner', scope: 'inner', sys: judicialSys[line] },
      { line, band: 'county', kind: 'deputy', scope: 'department', sys: judicialSys[line] },
      { line, band: 'county', kind: 'inner', scope: 'inner', sys: judicialSys[line] },
      { line, band: 'county', kind: 'staff', scope: 'staff', sys: judicialSys[line] },
      { line, band: 'central', kind: 'chief', scope: 'department', sys: judicialSys[line] }
    ].map(input => MC.adaptSeed(cl, seed, input, { dryRun: true }));
  });
  t('司法网信教育四线8座位换决策对象且项目互锁', judicialTransforms.every(frames =>
    frames.every(r => r.disposition === 'agenda' && r.spec.projectId &&
      r.spec.options.every(o => o.effects.project && !o.effects.achievement)) &&
    new Set(frames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    frames[6].spec.body.includes('不能先承诺')));
  const courtSeed = MC.lineMatters('court').find(m => m.id.includes('-enforcement-funds-'));
  const courtAdapted = MC.adaptSeed(cl, courtSeed, judicialChiefInputs.court, { dryRun: true });
  t('法院处境体现执行款红线并互锁执行项目',
    courtAdapted.spec.options[0].label.includes('限期发放执行案款') &&
    courtAdapted.spec.options.every(o => o.effects.project.id === 'court-enforcement'));
  const procSeed = MC.lineMatters('proc').find(m => m.id.includes('-prosecution-decision-'));
  const procAdapted = MC.adaptSeed(cl, procSeed, judicialChiefInputs.proc, { dryRun: true });
  t('检察处境体现该诉不诉红线并互锁批捕起诉项目',
    procAdapted.spec.options[0].label.includes('依法提起公诉') &&
    procAdapted.spec.options.every(o => o.effects.project.id === 'proc-prosecution'));
  const cyberSeed = MC.lineMatters('cyber').find(m => m.id.includes('-delete-post-'));
  const cyberAdapted = MC.adaptSeed(cl, cyberSeed, judicialChiefInputs.cyber, { dryRun: true });
  t('网信处境体现越权删帖红线并互锁舆情项目',
    cyberAdapted.spec.options[0].label.includes('保留正常监督内容') &&
    cyberAdapted.spec.options.every(o => o.effects.project.id === 'cyber-opinion'));
  const eduSeed = MC.lineMatters('edu').find(m => m.id.includes('-campus-safety-'));
  const eduAdapted = MC.adaptSeed(cl, eduSeed, judicialChiefInputs.edu, { dryRun: true });
  t('教育处境体现校园安全瞒报红线并互锁教师安全项目',
    eduAdapted.spec.options[0].label.includes('立即核查处置') &&
    eduAdapted.spec.options.every(o => o.effects.project.id === 'edu-teachers'));
  const judicialReturnState = {}; MC.init(judicialReturnState);
  const judicialReturnCore = judicialReturnState.core2;
  judicialReturnCore.month = 1; judicialReturnCore.seatProfile = judicialChiefProfiles.edu;
  judicialReturnCore.seatProfileId = judicialChiefProfiles.edu.id;
  MC.ensureLineProjects(judicialReturnCore, judicialChiefProfiles.edu);
  const judicialReturnMatter = MC.adaptSeed(judicialReturnCore,
    MC.lineMatters('edu')[0], judicialChiefProfiles.edu).matter;
  MC.disposeMatter(judicialReturnCore, judicialReturnMatter, 'delegate-deputy');
  MC.advanceMonth(judicialReturnCore, 20261218);
  t('回报带教育体育特有新信息或结案进简报',
    judicialReturnMatter.status === 'closed' ? judicialReturnCore.resultLog.some(r =>
      /学位|招生|家长|学生/.test(r.detail)) :
      /新情况：|需要核对的是/.test(judicialReturnMatter.body) &&
      /学位|招生|家长|学生/.test(judicialReturnMatter.body));
  const judicialTerms = judicialLines.map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  t('司法网信教育四线县主官36个月四策略项目与政绩分叉', judicialTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('司法网信教育四线政绩只来自长期核验（项目/任命）', judicialTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason))));


  /* 审计水利统战政研四线：审计/水利稍完整，统战/政研最普通但同框架。 */
  const auditWaterLines = ['audit', 'water', 'united', 'policy'];
  const auditWaterSys = { audit: 'gov', water: 'gov', united: 'party', policy: 'party' };
  const auditWaterProfiles = auditWaterLines.map(line => MC.LINE_PROFILES[line]);
  t('审计水利统战政研四线均有工具箱、3项目、扩池处境（192/288/384）', auditWaterProfiles.every(lp => lp && lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length) &&
    lp.matters.every(m => m.options.length === 4 && m.options.every(o => o.effects.project))));
  t('审计水利统战政研四线权力形状可分辨',
    MC.LINE_PROFILES.audit.toolbox.resources.join().includes('问题线索移送') &&
    MC.LINE_PROFILES.water.toolbox.resources.join().includes('河道采砂许可执法') &&
    MC.LINE_PROFILES.united.toolbox.resources.join().includes('社会各界人士推荐协商') &&
    MC.LINE_PROFILES.policy.toolbox.resources.join().includes('改革方案论证评估') &&
    MC.LINE_PROFILES.audit.toolbox.redlines.join().includes('压案不报') &&
    MC.LINE_PROFILES.water.toolbox.redlines.join().includes('瞒报险情') &&
    MC.LINE_PROFILES.water.toolbox.redlines.join().includes('违规采砂') &&
    MC.LINE_PROFILES.united.toolbox.redlines.join().includes('违规安排人事') &&
    MC.LINE_PROFILES.policy.toolbox.redlines.join().includes('数据造假') &&
    MC.LINE_PROFILES.policy.toolbox.redlines.join().includes('迎合领导写结论') &&
    new Set(auditWaterProfiles.map(lp => lp.toolbox.crossLineRole)).size === 4);
  const auditWaterChiefInputs = Object.fromEntries(auditWaterLines.map(line =>
    [line, { line, band: 'county', kind: 'chief', scope: 'department', sys: auditWaterSys[line] }]));
  const auditWaterChiefProfiles = Object.fromEntries(auditWaterLines.map(line =>
    [line, MC.seatProfileFor(auditWaterChiefInputs[line])]));
  t('审计水利统战政研四线县级主官座位带专线动词与禁区',
    auditWaterChiefProfiles.audit.verbs.includes('决定线索移送') &&
    auditWaterChiefProfiles.water.verbs.includes('管河湖采砂执法') &&
    auditWaterChiefProfiles.united.verbs.includes('推荐社会各界代表人士') &&
    auditWaterChiefProfiles.policy.verbs.includes('论证改革方案') &&
    auditWaterChiefProfiles.audit.forbidden.join().includes('压案不报') &&
    auditWaterChiefProfiles.water.forbidden.join().includes('瞒报险情') &&
    auditWaterChiefProfiles.united.forbidden.join().includes('违规安排人事') &&
    auditWaterChiefProfiles.policy.forbidden.join().includes('迎合领导写结论'));
  const auditWaterTransforms = auditWaterLines.map(line => {
    const seed = MC.lineMatters(line)[0];
    return [
      auditWaterChiefInputs[line],
      { line, band: 'city', kind: 'chief', scope: 'department', sys: auditWaterSys[line] },
      { line, band: 'province', kind: 'inner', scope: 'inner', sys: auditWaterSys[line] },
      { line, band: 'central', kind: 'inner', scope: 'inner', sys: auditWaterSys[line] },
      { line, band: 'county', kind: 'deputy', scope: 'department', sys: auditWaterSys[line] },
      { line, band: 'county', kind: 'inner', scope: 'inner', sys: auditWaterSys[line] },
      { line, band: 'county', kind: 'staff', scope: 'staff', sys: auditWaterSys[line] },
      { line, band: 'central', kind: 'chief', scope: 'department', sys: auditWaterSys[line] }
    ].map(input => MC.adaptSeed(cl, seed, input, { dryRun: true }));
  });
  t('审计水利统战政研四线8座位换决策对象且项目互锁', auditWaterTransforms.every(frames =>
    frames.every(r => r.disposition === 'agenda' && r.spec.projectId &&
      r.spec.options.every(o => o.effects.project && !o.effects.achievement)) &&
    new Set(frames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    frames[6].spec.body.includes('不能先承诺')));
  const auditSeed = MC.lineMatters('audit').find(m => m.id.includes('-clue-transfer-'));
  const auditAdapted = MC.adaptSeed(cl, auditSeed, auditWaterChiefInputs.audit, { dryRun: true });
  t('审计处境体现压案不报红线并互锁经济责任项目',
    auditAdapted.spec.options[0].label.includes('依法移送纪检监察') &&
    auditAdapted.spec.options.every(o => o.effects.project.id === 'audit-responsibility'));
  const waterSeed = MC.lineMatters('water').find(m => m.id.includes('-sand-mining-'));
  const waterAdapted = MC.adaptSeed(cl, waterSeed, auditWaterChiefInputs.water, { dryRun: true });
  t('水利处境体现违规采砂红线并互锁河湖项目',
    waterAdapted.spec.options[0].label.includes('查处非法采砂') &&
    waterAdapted.spec.options.every(o => o.effects.project.id === 'water-river'));
  const unitedSeed = MC.lineMatters('united').find(m => m.id.includes('-political-arrangement-'));
  const unitedAdapted = MC.adaptSeed(cl, unitedSeed, auditWaterChiefInputs.united, { dryRun: true });
  t('统战处境体现违规安排人事红线并互锁代表人士项目',
    unitedAdapted.spec.options[0].label.includes('按条件协商推荐') &&
    unitedAdapted.spec.options.every(o => o.effects.project.id === 'united-representation'));
  const policySeed = MC.lineMatters('policy').find(m => m.id.includes('-data-verification-'));
  const policyAdapted = MC.adaptSeed(cl, policySeed, auditWaterChiefInputs.policy, { dryRun: true });
  t('政研处境体现数据造假迎合领导红线并互锁调研项目',
    policyAdapted.spec.options[0].label.includes('如实报告问题') &&
    policyAdapted.spec.options.every(o => o.effects.project.id === 'policy-research'));
  const auditWaterReturnState = {}; MC.init(auditWaterReturnState);
  const auditWaterReturnCore = auditWaterReturnState.core2;
  auditWaterReturnCore.month = 1; auditWaterReturnCore.seatProfile = auditWaterChiefProfiles.water;
  auditWaterReturnCore.seatProfileId = auditWaterChiefProfiles.water.id;
  MC.ensureLineProjects(auditWaterReturnCore, auditWaterChiefProfiles.water);
  const auditWaterReturnMatter = MC.adaptSeed(auditWaterReturnCore,
    MC.lineMatters('water')[0], auditWaterChiefProfiles.water).matter;
  MC.disposeMatter(auditWaterReturnCore, auditWaterReturnMatter, 'delegate-deputy');
  MC.advanceMonth(auditWaterReturnCore, 20261218);
  t('回报带水利特有新信息或结案进简报',
    auditWaterReturnMatter.status === 'closed' ? auditWaterReturnCore.resultLog.some(r =>
      /水位|下游|供水|险情/.test(r.detail)) :
      /新情况：|需要核对的是/.test(auditWaterReturnMatter.body) &&
      /水位|下游|供水|险情/.test(auditWaterReturnMatter.body));
  const auditWaterTerms = auditWaterLines.map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  t('审计水利统战政研四线县主官36个月四策略项目与政绩分叉', auditWaterTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('审计水利统战政研四线政绩只来自长期核验（项目/任命）', auditWaterTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason))));

  /* 最普通档最后五线：电网/数据统计/自然资源/生态环境/民众代表大会，量级下调但同框架。 */
  const ordinaryLines = ['power', 'data', 'natres', 'mee', 'npc'];
  const ordinarySys = { power: 'gov', data: 'gov', natres: 'gov', mee: 'gov', npc: 'peoplecongress' };
  const ordinaryProfiles = ordinaryLines.map(line => MC.LINE_PROFILES[line]);
  t('最普通档五线均有工具箱、3项目、扩池处境（192/288/384）且量级下调', ordinaryProfiles.every(lp => lp && lp.toolbox.money.length &&
    lp.toolbox.people.length && lp.toolbox.quotas.length && lp.toolbox.permits.length &&
    lp.toolbox.evaluation && lp.toolbox.redlines.length >= 3 && lp.toolbox.opponents.length >= 3 &&
    lp.projects.length === 3 && [192, 288, 384].includes(lp.matters.length) &&
    lp.projects.every(pr => pr.impact >= 31 && pr.impact <= 35) &&
    lp.matters.every(m => m.options.length === 4 && m.options.every(o => o.effects.project))));
  t('最普通档五线权力形状可分辨',
    MC.LINE_PROFILES.power.toolbox.resources.join().includes('业扩报装接电') &&
    MC.LINE_PROFILES.data.toolbox.resources.join().includes('数据共享授权') &&
    MC.LINE_PROFILES.natres.toolbox.resources.join().includes('不动产登记发证') &&
    MC.LINE_PROFILES.mee.toolbox.resources.join().includes('环评审批与排污许可') &&
    MC.LINE_PROFILES.npc.toolbox.resources.join().includes('代表议案建议督办') &&
    MC.LINE_PROFILES.power.toolbox.redlines.join().includes('违规停电') &&
    MC.LINE_PROFILES.power.toolbox.redlines.join().includes('关系接电') &&
    MC.LINE_PROFILES.data.toolbox.redlines.join().includes('数据造假') &&
    MC.LINE_PROFILES.data.toolbox.redlines.join().includes('干预统计') &&
    MC.LINE_PROFILES.natres.toolbox.redlines.join().includes('违规批地') &&
    MC.LINE_PROFILES.mee.toolbox.redlines.join().includes('瞒报污染数据') &&
    MC.LINE_PROFILES.npc.toolbox.redlines.join().includes('干预代表履职') &&
    new Set(ordinaryProfiles.map(lp => lp.toolbox.crossLineRole)).size === 5);
  const ordinaryChiefInputs = Object.fromEntries(ordinaryLines.map(line =>
    [line, { line, band: 'county', kind: 'chief', scope: 'department', sys: ordinarySys[line] }]));
  const ordinaryChiefProfiles = Object.fromEntries(ordinaryLines.map(line =>
    [line, MC.seatProfileFor(ordinaryChiefInputs[line])]));
  t('最普通档五线县级主官座位带专线动词与禁区',
    ordinaryChiefProfiles.power.verbs.includes('定保供电方案') &&
    ordinaryChiefProfiles.data.verbs.includes('定统计调查方案') &&
    ordinaryChiefProfiles.natres.verbs.includes('定年度供地计划') &&
    ordinaryChiefProfiles.mee.verbs.includes('定污染防治方案') &&
    ordinaryChiefProfiles.npc.verbs.includes('主持常委会会议') &&
    ordinaryChiefProfiles.power.forbidden.join().includes('关系接电') &&
    ordinaryChiefProfiles.data.forbidden.join().includes('干预统计') &&
    ordinaryChiefProfiles.natres.forbidden.join().includes('违规批地') &&
    ordinaryChiefProfiles.mee.forbidden.join().includes('瞒报污染数据') &&
    ordinaryChiefProfiles.npc.forbidden.join().includes('干预代表履职'));
  const ordinaryTransforms = ordinaryLines.map(line => {
    const seed = MC.lineMatters(line)[0];
    return [
      ordinaryChiefInputs[line],
      { line, band: 'city', kind: 'chief', scope: 'department', sys: ordinarySys[line] },
      { line, band: 'province', kind: 'inner', scope: 'inner', sys: ordinarySys[line] },
      { line, band: 'central', kind: 'inner', scope: 'inner', sys: ordinarySys[line] },
      { line, band: 'county', kind: 'deputy', scope: 'department', sys: ordinarySys[line] },
      { line, band: 'county', kind: 'inner', scope: 'inner', sys: ordinarySys[line] },
      { line, band: 'county', kind: 'staff', scope: 'staff', sys: ordinarySys[line] },
      { line, band: 'central', kind: 'chief', scope: 'department', sys: ordinarySys[line] }
    ].map(input => MC.adaptSeed(cl, seed, input, { dryRun: true }));
  });
  t('最普通档五线8座位换决策对象且项目互锁', ordinaryTransforms.every(frames =>
    frames.every(r => r.disposition === 'agenda' && r.spec.projectId &&
      r.spec.options.every(o => o.effects.project && !o.effects.achievement)) &&
    new Set(frames.map(r => r.spec.context.decisionObject)).size >= 6 &&
    frames[6].spec.body.includes('不能先承诺')));
  const ordinarySeedChecks = [
    ['power', '-relation-connection-', '按报装顺序分配接电容量', 'power-expansion'],
    ['data', '-interference-', '依法拒绝改数', 'data-quality'],
    ['natres', '-land-supply-', '公开分配用地指标', 'natres-land'],
    ['mee', '-monitoring-data-', '通报造假', 'mee-inspection'],
    ['npc', '-proposal-handling-', '清单督办议案建议', 'npc-representative']
  ];
  t('最普通档五线标志处境体现红线并互锁项目', ordinarySeedChecks.every(([line, frag, label, project]) => {
    const seed = MC.lineMatters(line).find(m => m.id.includes(frag));
    const adapted = MC.adaptSeed(cl, seed, ordinaryChiefInputs[line], { dryRun: true });
    return adapted.spec.options[0].label.includes(label) &&
      adapted.spec.options.every(o => o.effects.project.id === project);
  }));
  const ordinaryReturnState = {}; MC.init(ordinaryReturnState);
  const ordinaryReturnCore = ordinaryReturnState.core2;
  ordinaryReturnCore.month = 1; ordinaryReturnCore.seatProfile = ordinaryChiefProfiles.mee;
  ordinaryReturnCore.seatProfileId = ordinaryChiefProfiles.mee.id;
  MC.ensureLineProjects(ordinaryReturnCore, ordinaryChiefProfiles.mee);
  const ordinaryReturnMatter = MC.adaptSeed(ordinaryReturnCore,
    MC.lineMatters('mee')[0], ordinaryChiefProfiles.mee).matter;
  MC.disposeMatter(ordinaryReturnCore, ordinaryReturnMatter, 'delegate-deputy');
  MC.advanceMonth(ordinaryReturnCore, 20261218);
  t('回报带生态环境特有新信息或结案进简报',
    ordinaryReturnMatter.status === 'closed' ? ordinaryReturnCore.resultLog.some(r =>
      /排放|污染|整改|居民/.test(r.detail)) :
      /新情况：|需要核对的是/.test(ordinaryReturnMatter.body) &&
      /排放|污染|整改|居民/.test(ordinaryReturnMatter.body));
  const ordinaryTerms = ordinaryLines.map(line => ({
    line,
    sims: ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
      MC.runLineTerm(line, strategy, 20261218, 36))
  }));
  t('最普通档五线县主官36个月四策略项目与政绩分叉', ordinaryTerms.every(({ sims }) =>
    sims.every(r => r.projects.filter(pr => !/^chain-proj-/.test(pr.id)).length === 3) &&
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3));
  t('最普通档五线政绩只来自长期核验（项目/任命）', ordinaryTerms.every(({ sims }) =>
    sims.every(r => r.achievementLedger.every(a =>
      ['project-completed','project-operating','project-failed-clawback','long-term-verified'].includes(a.kind) &&
      (a.projectId || a.source === 'org-appointment-verify') && a.reason))));
  const expected36 = ['org','prop','polaff','united','superv','office','policy','cyber',
    'gov','govOffice','dev','fin','tech','fsr','tax','tobacco','power','data',
    'mca','edu','health','hrss','justice','pub','culture','audit','mem',
    'natres','housing','mee','transport','agri','water','court','proc','npc'];
  t('36条合并条线全部有专线', expected36.length === 36 &&
    expected36.every(line => MC.LINE_PROFILES[line] && MC.LINE_PROFILES[line].projects.length === 3 &&
      MC.LINE_PROFILES[line].matters.length >= 96) &&
    Object.keys(MC.LINE_PROFILES).length === 36);


  const genericState = {}; MC.init(genericState); genericState.core2.month = 1;
  const genericProfile = MC.seatProfileFor({ line: 'united', band: 'county', kind: 'chief', scope: 'department', sys: 'party' });
  const genericProjects = MC.ensureLineProjects(genericState.core2, genericProfile);
  t('非三线岗位也有长项目政绩来源', genericProjects.length === 3 &&
    genericProjects.every(p => p.line === 'united' && p.responsibility > 0 && p.nodeActions.length === 4));
  const departedState = {}; MC.init(departedState); const departedCore = departedState.core2;
  departedCore.month = 12; departedCore.seatProfile = finProfile; departedCore.seatProfileId = finProfile.id;
  const departedProject = MC.ensureLineProjects(departedCore, finProfile)[0];
  departedProject.progress = 51; departedProject.quality = 80; departedProject.legitimacy = 80;
  departedProject.support = 80; departedProject.risk = 10;
  const departedProfile = MC.seatProfileFor({ line: 'fin', band: 'city', kind: 'chief', scope: 'department' });
  departedCore.seatProfile = departedProfile; departedCore.seatProfileId = departedProfile.id;
  MC.advanceProjects(departedCore, 20261218);
  t('离任项目按折减责任份额核验政绩', departedCore.achievementLedger.some(a =>
    a.projectId === departedProject.id && a.kind === 'long-term-verified' && a.amount > 0));
  const sims = ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
    MC.runMcaTerm(strategy, 20261218, 60));
  t('同种子四策略项目/政绩真实分叉',
    new Set(sims.map(r => Math.round(r.ledgers.achievement))).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p =>
      p.status + '@' + Math.round(p.progress)).join('|'))).size >= 3);
  t('一任期事项实体与状态分布可追踪',
    sims.every(r => r.matters >= 68 && Object.keys(r.matterStatuses).length >= 2));

  /* 旧种子语义过滤 + 选项形态差异 + 文本密度（2026-12-19 wang反馈） */
  const orgChiefProfile = MC.seatProfileFor({ line: 'org', band: 'county', kind: 'chief', scope: 'department', sys: 'party' });
  t('通用工程骨架不进组织部供给', MC.seedSupplyClass(orgChiefProfile,
    { id: 'x1', line: 'org', ownerLine: 'org', topic: '施工方递交停待损失索赔函',
      conflict: '施工方主张窝工损失，要求明确复工时间', size: 2 }) === 'reject');
  t('项目状态克隆骨架不作新鲜事项', MC.seedSupplyClass(orgChiefProfile,
    { id: 'x2', line: 'org', ownerLine: 'org', projState: 'stagnant', projFamily: 'gen',
      topic: '协同单位问衔接时间表', conflict: '方案退回重核，协同单位问衔接安排', size: 2 }) === 'reject');
  t('本线相关旧种子仍可进供给', MC.seedSupplyClass(orgChiefProfile,
    { id: 'x3', line: 'org', ownerLine: 'org', topic: '干部考察材料不一致',
      conflict: '干部考察谈话与档案记载对不上，提拔程序卡住', size: 2 }) === 'own');
  const orgMatters = MC.lineMatters('org');
  const sameDomainGroups = new Set(orgMatters.filter(m => m.context.domain === orgMatters[0].context.domain)
    .map(m => m.options.map(o => o.label).join('|')));
  t('同领域8形态×组合变体选项组互不相同', sameDomainGroups.size ===
    orgMatters.filter(m => m.context.domain === orgMatters[0].context.domain).length &&
    sameDomainGroups.size >= 16);
  const optCore = { month: 5, matters: [], repetition: { seed: {}, conflict: {}, skeleton: {}, domain: {}, optionGroup: {} } };
  MC.recordRepetition(optCore, { seedId: 's1', options: [{ label: '甲' }, { label: '乙' }] });
  t('选项组6个月冷却', MC.cooldownHit(optCore,
    { seedId: 's2', options: [{ label: '甲' }, { label: '乙' }] }).optionGroup === true);
  const policyProfile = MC.seatProfileFor({ line: 'policy', band: 'county', kind: 'chief', scope: 'department', sys: 'party' });
  const adaptedLegacy = MC.adaptSeed({ month: 1, matters: [], matterSeq: 0, consequences: [],
    routineLog: [], ledgers: MC.newLedgers(), perfYear: { weighted: 0, weight: 0, items: [] },
    ledgerEntries: [], achievementLedger: [], riskLedger: [], projects: [] },
    { id: 'x4', line: 'policy', ownerLine: 'policy', topic: '智库成果转化',
      conflict: '转化把报送采纳当成成果转化，实际应用未核，业务部门建议先算完成', size: 2 },
    policyProfile, { dryRun: true });
  t('旧种子正文选项短且无框架词', adaptedLegacy.spec.body.length <= 130 &&
    adaptedLegacy.spec.options.every(o => o.label.length <= 36) &&
    !/本级主官|本线|本座位|决策门槛|可用资源是|评价看|保什么、压什么/
      .test(adaptedLegacy.spec.title + adaptedLegacy.spec.body +
        adaptedLegacy.spec.options.map(o => o.label).join('')));
  t('称谓按实际岗位', MC.chiefTitleOf(orgChiefProfile) === '部长' &&
    MC.chiefTitleOf(MC.seatProfileFor({ line: 'gov', band: 'county', kind: 'chief', scope: 'government' })) === '县长' &&
    MC.chiefTitleOf(MC.seatProfileFor({ line: 'court', band: 'county', kind: 'chief', scope: 'department' })) === '院长');

  /* 旧种子选项骨架治理（2026-12-19）：形态分结构 + 正文模板分化 + 白名单收紧 */
  const finChiefProfile = MC.seatProfileFor({ line: 'fin', band: 'county', kind: 'chief', scope: 'department' });
  const cultureChiefProfile = MC.seatProfileFor({ line: 'culture', band: 'county', kind: 'chief', scope: 'department' });
  t('通用工程骨架不进财政/文旅旧种子供给',
    MC.seedSupplyClass(finChiefProfile, { id: 'y1', line: 'fin', ownerLine: 'fin',
      topic: '资金方要时间表', conflict: '资金方要求明确拨付时间表，施工方递交索赔函', size: 2 }) === 'reject' &&
    MC.seedSupplyClass(cultureChiefProfile, { id: 'y2', line: 'culture', ownerLine: 'culture',
      topic: '施工方索赔', conflict: '施工方主张窝工损失，景区项目停待', size: 2 }) === 'reject');
  function legacySpec(profile, seed) {
    return MC.adaptSeed({ month: 1, matters: [], matterSeq: 0, consequences: [], routineLog: [],
      ledgers: MC.newLedgers(), perfYear: { weighted: 0, weight: 0, items: [] },
      ledgerEntries: [], achievementLedger: [], riskLedger: [], projects: [] },
      seed, profile, { dryRun: true }).spec;
  }
  const formSeeds = [
    { id: 'f1', line: 'fin', ownerLine: 'fin', topic: '专项资金拨付', conflict: '预算单位争抢资金，拨付缺口扩大', size: 2 },
    { id: 'f2', line: 'fin', ownerLine: 'fin', topic: '补贴名单公示', conflict: '补贴名单资格对不上，群众排队申诉', size: 2 },
    { id: 'f3', line: 'fin', ownerLine: 'fin', topic: '资金使用报告', conflict: '承办单位说事情已经办完，你却发现：资金拨付与实际使用对不上。承办单位建议先算完成、以后再补，你会怎么选？', size: 2 },
    { id: 'f4', line: 'fin', ownerLine: 'fin', topic: '采购积压', conflict: '政府采购项目积压逾期，预算单位催办', size: 2 }];
  const formGroups = formSeeds.map(seed => legacySpec(finChiefProfile, seed).options.map(o => o.label).join('|'));
  t('旧种子选项按冲突形态分结构', new Set(formGroups).size === 4 &&
    !formGroups.some(g => /定方案和责任人|先处置重点部分|等条件成熟/.test(g)));
  const completionSpec = legacySpec(finChiefProfile, formSeeds[2]);
  t('旧种子正文模板句已分化', !/说事情已经办完|先算完成、以后再补|你会怎么选/.test(completionSpec.body) &&
    completionSpec.body.length <= 130 &&
    completionSpec.options.every(o => o.label.length <= 36));

  /* 旧种子收尾（2026-12-19）：法检纪形态结构 + 形态配额账 + 专线尾巴分化 */
  const courtChiefProfile = MC.seatProfileFor({ line: 'court', band: 'county', kind: 'chief', scope: 'department' });
  const procChiefProfile = MC.seatProfileFor({ line: 'proc', band: 'county', kind: 'chief', scope: 'department' });
  const supervChiefProfile = MC.seatProfileFor({ line: 'superv', band: 'county', kind: 'chief', scope: 'department' });
  const lawSeeds = [
    [courtChiefProfile, { id: 'c1', line: 'court', ownerLine: 'court', topic: '执行积案清理', conflict: '执行案件积压逾期，申请人催办', size: 2 }],
    [courtChiefProfile, { id: 'c2', line: 'court', ownerLine: 'court', topic: '结案报告核查', conflict: '承办庭室说事情已经办完，你却发现：裁判文书未送达。承办单位建议先算完成、以后再补，你会怎么选？', size: 2 }],
    [procChiefProfile, { id: 'p1', line: 'proc', ownerLine: 'proc', topic: '批捕案件积压', conflict: '批捕案件积压逾期，羁押期限临近', size: 2 }],
    [supervChiefProfile, { id: 's1', line: 'superv', ownerLine: 'superv', topic: '问题线索核查', conflict: '线索反映干部违规，证据不一致待初核', size: 2 }]];
  const lawGroups = lawSeeds.map(([profile, seed]) => legacySpec(profile, seed).options.map(o => o.label).join('|'));
  t('法检纪旧种子按形态分结构且不干预个案', new Set(lawGroups).size === 4 &&
    !lawGroups.some(g => /批示|改判|定罪|量刑|依法审理.*把关裁判质效/.test(g)) &&
    /积案|开庭|销号|清/.test(lawGroups[0]) && /初核|立案|线索/.test(lawGroups[3]));
  const quotaCore = { month: 5, matters: [], repetition: {} };
  MC.recordRepetition(quotaCore, { seedId: 'q1', source: 'legacy-seed-supply',
    adapter: { form: 'completion' }, options: [{ label: '甲' }] });
  MC.recordRepetition(quotaCore, { seedId: 'q2', source: 'fin-seed',
    adapter: { form: 'scarcity' }, options: [{ label: '乙' }] });
  t('方案A后形态配额账已退役', quotaCore.repetition.legacyTotal === undefined &&
    quotaCore.repetition.legacyFormCount === undefined);
  const tailSet = new Set();
  ['mca','fin','org','court'].forEach(line => MC.lineMatters(line).forEach(m =>
    m.options.forEach(o => { const i = o.label.lastIndexOf('，'); if (i >= 0) tailSet.add(o.label.slice(i)); })));
  t('专线形态尾巴跨领域分化', tailSet.size >= 40);

  /* 班子层一期（2026-12-19）：成员实体、会议投票、关系账、满箱 */
  const secInput = { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' };
  const headInput = { line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov', title: '县长' };
  const teamState = {}; MC.init(teamState); const teamCore = teamState.core2;
  teamCore.seed = 20261218; teamCore.month = 1;
  const secProfile = MC.seatProfileFor(secInput);
  teamCore.seatProfileId = secProfile.id; teamCore.seatProfile = secProfile;
  const team = MC.ensureTeam(teamCore, secProfile);
  t('班子成员具名且分管口/立场/关系齐全',
    team.members.length >= 14 && new Set(team.members.map(m => m.name)).size === team.members.length &&
    team.members.every(m => m.title && m.portfolio && m.trait && typeof m.relation === 'number') &&
    team.members.filter(m => m.isPlayer).length === 1 &&
    team.members.some(m => m.role === 'head' && m.party && m.gov));
  t('县班子名册对齐F8：政府办/委员会办列席、专职副书记兼政法、常委副县长与公安副县长',
    team.members.length === 15 &&
    team.members.filter(m => m.standing).length === 9 &&
    team.members.some(m => m.role === 'govOffice' && m.title === '县政府办公室主任' &&
      m.attendee && !m.standing && !m.govMember && /文件流转/.test(m.portfolio)) &&
    team.members.some(m => m.role === 'office' && m.title === '县委办公室主任' &&
      m.attendee && !m.standing) &&
    team.members.filter(m => /政法委书记/.test(m.portfolio)).length === 1 &&
    team.members.some(m => m.role === 'deputySec' && /专职副书记兼政法委书记/.test(m.portfolio)) &&
    team.members.some(m => m.role === 'viceStanding' && m.standing && m.govMember) &&
    team.members.some(m => m.role === 'policeVice' && m.govMember && /公安局局长/.test(m.portfolio)));
  team.members.forEach(m => { m.relation = -6; });
  const expTopic = { key: 'exp-park', title: '产业园二期上马', domain: 'project',
    meeting: 'party', risk: 70, quality: -0.3, proposerRole: 'head' };
  const voteRobust = MC.teamVote(teamCore, secProfile, expTopic, 'robust');
  const voteHard = MC.teamVote(teamCore, secProfile, expTopic, 'aggressive');
  t('会前沟通改变投票结果且硬推能输',
    voteRobust.outcome !== 'rejected' && voteHard.outcome === 'rejected' &&
    voteRobust.counts.support > voteHard.counts.support &&
    voteHard.votes.every(v => v.title && v.name && v.position && v.reason));
  const meetingMatter = MC.createTeamMeetingMatter(teamCore, secProfile,
    { key: 'test-meeting', domain: 'personnel', meeting: 'party', title: '一批干部调整方案',
      risk: 55, proposerRole: 'org', body: '组织部报来干部调整，两个岗位有程序异议。' });
  MC.transition(teamCore, meetingMatter, 'active', '进入议程');
  const relBefore = MC.teamMember(teamCore, 'org').relation;
  const meetingResult = MC.resolveMatter(teamCore, meetingMatter,
    meetingMatter.options.find(o => o.strategy === 'robust'));
  t('会议投票落地为子记录并更新关系账',
    meetingResult.ok && meetingMatter.meeting.result &&
    meetingMatter.meeting.votes.length === 9 && teamCore.team.meetings.length >= 1 &&
    teamCore.ledgerEntries.some(e => e.source === 'team-meeting-vote') &&
    MC.teamMember(teamCore, 'org').relation !== relBefore);
  const secTerm = MC.runLeadershipTerm(secInput, 'robust', 20261218, 12);
  const headTerm = MC.runLeadershipTerm(headInput, 'robust', 20261218, 12);
  /* 座位池接管（2026-12-25）：班子事项出 teams-county 场景池，
   * 会议走定额会议（每月2场），旧 team-meeting 停供。
   * 构成口径（2026-12-29 分层占槽）：县/市/省班子与中央席
   * 状态槽3件/月（项目/空缺/回访+机制件），事项6件中场景
   * 约3件/月、12月约36件，不再是旧口径场景≥60；乡镇/街道
   * 班子状态槽2件/月，场景约4件/月。双池座位 identity 的
   * line 件被状态槽/会议的 team 身份稀释，约2件/月。 */
  t('书记县长收件箱满箱且班子事项入箱',
    secTerm.inboxTotal === secTerm.inboxCapacity && headTerm.inboxTotal === headTerm.inboxCapacity &&
    secTerm.sources['quota-meeting'] >= 24 && headTerm.sources['quota-meeting'] >= 24 &&
    secTerm.sources['scene-lib'] >= 30 && headTerm.sources['scene-lib'] >= 30 &&
    !secTerm.sources['team-meeting'] && !headTerm.sources['team-meeting'] &&
    secTerm.emptyMonths === 0 && headTerm.emptyMonths === 0);
  t('全局项目责任份额书记县长分担',
    secTerm.projects.filter(p => p.leadership).length === 3 &&
    secTerm.projects.filter(p => p.leadership).every(p => p.responsibility === 0.45) &&
    headTerm.projects.filter(p => p.leadership).length === 3 &&
    headTerm.projects.filter(p => p.leadership).every(p => p.responsibility === 0.55));
  const cityProfile = MC.seatProfileFor({ line: 'party-lead', band: 'city', kind: 'chief',
    scope: 'committee', sys: 'party', title: '市委书记' });
  const cityState = {}; MC.init(cityState); const cityCore = cityState.core2;
  cityCore.month = 1; cityCore.seatProfileId = cityProfile.id; cityCore.seatProfile = cityProfile;
  const cityTeam = MC.ensureTeam(cityCore, cityProfile);
  t('班子机制可放大到市级', cityTeam.band === 'city' &&
    cityTeam.members.some(m => m.title === '市长') &&
    MC.buildAgenda(cityCore, cityProfile).length === 8);

  /* 乡镇/街道班子（2026-12-19 wang 扩充）：基层权力是真权力。
   * 首月适应最多2件+真实事项，会议样本看任一月。 */
  const townSecInput = { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial',
    sys: 'party', title: '镇委书记', territorial: true, platformType: 'township' };
  const townHeadInput = { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial',
    sys: 'gov', title: '镇长', territorial: true, platformType: 'township' };
  const streetSecInput = { line: 'gov', band: 'county', kind: 'chief', scope: 'territorial',
    sys: 'party', title: '街道工委书记', territorial: true, platformType: 'street' };
  const townSecTerm = MC.runLeadershipTerm(townSecInput, 'robust', 20261218, 12);
  const townHeadTerm = MC.runLeadershipTerm(townHeadInput, 'robust', 20261218, 12);
  t('乡镇班子具名且书记镇长满箱上会',
    townSecTerm.members.some(m => m.title === '镇长') &&
    townSecTerm.members.some(m => m.title === '镇纪委书记') &&
    townSecTerm.members.some(m => m.title === '组织委员兼宣传委员') &&
    townSecTerm.members.some(m => m.title === '统战委员兼武装部长') &&
    townSecTerm.members.some(m => m.title === '派出所所长') &&
    townSecTerm.members.length === 9 &&
    townSecTerm.inboxTotal === townSecTerm.inboxCapacity &&
    townHeadTerm.inboxTotal === townHeadTerm.inboxCapacity &&
    townSecTerm.sources['quota-meeting'] >= 24 && townHeadTerm.sources['quota-meeting'] >= 24 &&
    townSecTerm.sources['scene-lib'] >= 40 && !townSecTerm.sources['grassroots-cadre'] &&
    townSecTerm.samples.some(sm => sm.matters.some(m => /镇委会会议/.test(m.title))) &&
    townHeadTerm.samples.some(sm => sm.matters.some(m => /镇长办公会/.test(m.title))));
  const streetSecTerm = MC.runLeadershipTerm(streetSecInput, 'robust', 20261218, 12);
  const streetHeadTerm = MC.runLeadershipTerm('street-director', 'robust', 20261218, 12);
  t('街道班子具名且书记主任满箱上会',
    streetSecTerm.members.some(m => m.title === '街道主任') &&
    streetSecTerm.members.some(m => m.title === '街道纪工委书记') &&
    streetSecTerm.members.some(m => /兼民大工委主任/.test(m.portfolio || '')) &&
    streetSecTerm.members.some(m => /组织委员|宣传委员/.test(m.title)) &&
    streetSecTerm.members.length === 9 &&
    streetSecTerm.inboxTotal === streetSecTerm.inboxCapacity &&
    streetHeadTerm.inboxTotal === streetHeadTerm.inboxCapacity &&
    streetSecTerm.samples.some(sm => sm.matters.some(m => /街道工委会议/.test(m.title))) &&
    streetHeadTerm.samples.some(sm => sm.matters.some(m => /街道主任办公会/.test(m.title))));
  t('乡镇街道长项目是属地项目且责任分担',
    townSecTerm.projects.filter(p => p.leadership).length === 3 &&
    townSecTerm.projects.some(p => /人居环境/.test(p.name)) &&
    streetHeadTerm.projects.filter(p => p.leadership).length === 3 &&
    streetHeadTerm.projects.some(p => /老旧小区改造/.test(p.name)) &&
    streetHeadTerm.projects.every(p => p.responsibility === 0.55));

  /* 双重身份（2026-12-19 wang）：常委兼部长等座位条线+班子+交叉
   * 按 3/2/1 装箱，两办主任列席也是双重身份；县级不设人武部席，
   * 乡镇统战委员兼武装部长按设定文档保留原名。 */
  const orgStandingInput = { line: 'org', band: 'county', kind: 'chief', scope: 'department',
    sys: 'party', title: '县委组织部部长', standing: true };
  const orgDualTerm = MC.runLeadershipTerm(orgStandingInput, 'robust', 20261218, 12);
  /* 兼职双池（2026-12-25 wang）：组织部长本线主池4+常委通用
   * 兼职池2（别口事项过滤），会议2，交叉旧供给停供。 */
  t('组织部长双池主多兼少满箱且别口过滤',
    orgDualTerm.inboxTotal === orgDualTerm.inboxCapacity &&
    orgDualTerm.identityCounts.line >= 24 &&
    orgDualTerm.identityCounts.team >= 48 &&
    orgDualTerm.identityCounts.cross === 0 &&
    orgDualTerm.sources['scene-lib'] >= 30 && orgDualTerm.sources['quota-meeting'] >= 24 &&
    !orgDualTerm.sources['team-cross'] && !orgDualTerm.sources['fresh-seed']);
  const govOfficeProfile = MC.seatProfileFor({ line: 'govOffice', band: 'county', kind: 'chief',
    scope: 'department', sys: 'gov', title: '县政府办公室主任' });
  const officeProfile = MC.seatProfileFor({ line: 'office', band: 'county', kind: 'chief',
    scope: 'department', sys: 'party', title: '县委办公室主任' });
  t('两办主任列席双重身份且不入常',
    MC.playerTeamRole(govOfficeProfile) === 'govOffice' &&
    MC.playerTeamRole(officeProfile) === 'office' &&
    MC.dualIdentityFor(govOfficeProfile).attendee && MC.dualIdentityFor(officeProfile).attendee &&
    !MC.dualIdentityFor(govOfficeProfile).standing);
  t('县级不设人武部席乡镇统战委员兼武装部长保留',
    !team.members.some(m => /人武部/.test(m.title)) &&
    townSecTerm.members.some(m => m.title === '统战委员兼武装部长'));
  const townOrgTerm = MC.runLeadershipTerm({ line: 'gov', band: 'town', kind: 'deputy',
    scope: 'territorial', sys: 'party', title: '组织委员兼宣传委员',
    territorial: true, platformType: 'township' }, 'robust', 20261218, 12);
  t('乡镇组织委员座位池接管满箱',
    townOrgTerm.role === 'org' && townOrgTerm.inboxTotal === townOrgTerm.inboxCapacity &&
    townOrgTerm.identityCounts.team >= 84 /* 96-双池主池line件(约9) */ && townOrgTerm.identityCounts.cross === 0 &&
    townOrgTerm.sources['scene-lib'] >= 40 && !townOrgTerm.sources['grassroots-cadre']);
  /* 身份切换：组织部部长未入常 -> 入常兼部长，构成随之变化。 */
  const p21State = {}; MC.init(p21State); const p21Core = p21State.core2;
  p21Core.seed = 20261218; p21Core.month = 1;
  const plainOrgProfile = MC.seatProfileFor(Object.assign({}, orgStandingInput, { standing: false }));
  const plainAgenda = MC.buildAgenda(p21Core, plainOrgProfile);
  const plainTeam = plainAgenda.filter(m => MC.identityClassOf(p21Core, m) !== 'line').length;
  MC.handleInboxMonth(p21Core, 'robust', null);
  MC.advanceMonth(p21Core, 20261218);
  const standingAgenda = MC.buildAgenda(p21Core,
    MC.seatProfileFor(orgStandingInput));
  const standingCounts = { line: 0, team: 0, cross: 0 };
  standingAgenda.forEach(m => { standingCounts[MC.identityClassOf(p21Core, m)] += 1; });
  /* 入常后状态槽/交接/会议均为 team 身份，line 只剩双池
   * 主池场景件（约2件/月），不再是旧配比 line≥3。 */
  t('条线主官升常委兼部长后收件箱构成变化',
    plainTeam <= 1 && standingAgenda.length === 8 &&
    standingCounts.line >= 2 && standingCounts.team >= 3 &&
    standingCounts.cross === 0 &&
    standingAgenda.some(m => m.inboxSourceKind === 'scene-lib') &&
    p21Core.team.playerRole === 'org');

  /* 班子层扩市省（2026-12-19 wang 先推送再扩）：名册对 F9/F10，
   * 市/省书记市长省长专属池与议题，双重身份 3/2/1，中央只留名册。 */
  const cityRoster = MC.teamRoleDefs('city'), provRoster = MC.teamRoleDefs('province');
  t('市省名册秘书长入常两办列席省政府两岗分设',
    cityRoster.filter(d => d.standing).length === 10 &&
    provRoster.filter(d => d.standing).length === 10 &&
    cityRoster.some(d => d.role === 'secGen' && d.standing) &&
    provRoster.some(d => d.role === 'secGen' && d.standing) &&
    cityRoster.some(d => d.title === '市委副秘书长兼办公室主任' && d.attendee) &&
    cityRoster.some(d => d.title === '市政府秘书长兼办公室主任' && d.attendee) &&
    provRoster.some(d => d.title === '省政府秘书长' && d.attendee) &&
    provRoster.some(d => d.title === '省政府副秘书长兼办公厅主任' && d.attendee) &&
    provRoster.some(d => /兼省公安厅厅长/.test(d.portfolio)) &&
    cityRoster.some(d => /兼市公安局局长/.test(d.portfolio)) &&
    MC.meetingTopicsFor('city').length >= 20 && MC.meetingTopicsFor('province').length >= 20);
  const citySecTerm = MC.runLeadershipTerm({ line: 'party-lead', band: 'city', kind: 'chief',
    scope: 'committee', sys: 'party', title: '市委书记' }, 'robust', 20261218, 12);
  const provHeadTerm = MC.runLeadershipTerm({ line: 'gov', band: 'province', kind: 'chief',
    scope: 'government', sys: 'gov', title: '省长' }, 'robust', 20261218, 12);
  t('市委书记省长专属池不漏县级称谓',
    citySecTerm.inboxTotal === citySecTerm.inboxCapacity &&
    provHeadTerm.inboxTotal === provHeadTerm.inboxCapacity &&
    citySecTerm.samples[1].matters.some(m => /市委常委会会议/.test(m.title)) &&
    provHeadTerm.samples[1].matters.some(m => /省政府常务会议/.test(m.title)) &&
    !citySecTerm.samples.concat(provHeadTerm.samples)
      .some(sm => sm.matters.some(m => /请县长定|乡镇书记空缺/.test(m.title + m.body))) &&
    provHeadTerm.projects.some(pr => /区域协调战略|改革试点扩面/.test(pr.name)));
  const cityOrgTerm = MC.runLeadershipTerm({ line: 'org', band: 'city', kind: 'chief',
    scope: 'department', sys: 'party', title: '市委组织部部长', standing: true },
    'robust', 20261218, 12);
  const provExecTerm = MC.runLeadershipTerm({ line: 'gov', band: 'province', kind: 'exec',
    scope: 'government', sys: 'gov', title: '常务副省长', standing: true },
    'robust', 20261218, 12);
  t('市组织部长常务副省长双池接管满箱',
    cityOrgTerm.inboxTotal === cityOrgTerm.inboxCapacity &&
    provExecTerm.inboxTotal === provExecTerm.inboxCapacity &&
    cityOrgTerm.identityCounts.line >= 24 &&
    cityOrgTerm.identityCounts.team >= 48 &&
    cityOrgTerm.identityCounts.cross === 0 &&
    provExecTerm.identityCounts.team >= 84 /* 同上,line约7-12 */ && provExecTerm.identityCounts.cross === 0 &&
    cityOrgTerm.sources['scene-lib'] >= 30 && provExecTerm.sources['scene-lib'] >= 30);
  const provGovDeputyProfile = MC.seatProfileFor({ line: 'govOffice', band: 'province',
    kind: 'chief', scope: 'department', sys: 'gov', title: '省政府副秘书长兼办公厅主任' });
  t('省政府副秘书长兼办公厅主任列席双重身份中央名册完整',
    MC.playerTeamRole(provGovDeputyProfile) === 'govDeputySec' &&
    MC.dualIdentityFor(provGovDeputyProfile).attendee &&
    MC.teamRoleDefs('central').length === 23 &&
    MC.teamRoleDefs('central').filter(d => d.standing).length === 5 &&
    MC.playerTeamRole(MC.seatProfileFor({ line: 'party-lead', band: 'central',
      kind: 'chief', scope: 'committee', sys: 'party', title: '中央委员会主席' })) === 'chairman');
  /* 市/省条线具体化（2026-12-19 残留1）：条线事项标题/正文/选项
   * 不再用层级变换后缀，决策对象落到条线盘子/口径/督查。 */
  const cityHeadTerm = MC.runLeadershipTerm({ line: 'gov', band: 'city', kind: 'chief',
    scope: 'government', sys: 'gov', title: '市长' }, 'robust', 20261218, 12);
  const suffixRe = /区县盘子怎么分|区县口径和考核怎么定|省级分配公式怎么定|省级口径和试点市县怎么定|定区县分配和考核口径|定省级口径和试点市县|分区县落实|全省统一口径|选点试点/;
  t('市省条线事项无层级变换后缀且落到条线盘子',
    !cityHeadTerm.samples.concat(provHeadTerm.samples)
      .some(sm => sm.matters.some(m => suffixRe.test(m.title + m.body + m.options.join('')))) &&
    MC.bandLineNouns({ line: 'org' })[0].indexOf('编制职数') >= 0 &&
    MC.bandLineNouns({ line: 'fin' })[0].indexOf('转移支付') >= 0 &&
    Object.keys(MC.LINE_PROFILES).every(line =>
      MC.bandLineNouns({ line }).every(n => n && n.length >= 4)));
  /* 高配纵向双重身份（F9/F10 单列职位包）：下级主官主池4+
   * 上级班子通用兼职池2，上下级会议各1，交叉旧供给停供。 */
  const gaopeiTerm = MC.runLeadershipTerm({ line: 'party-lead', band: 'city', kind: 'chief',
    scope: 'committee', sys: 'party', title: '市委常委兼临河县委书记',
    gaopei: { key: 'cityStandingCounty' } }, 'robust', 20261218, 12);
  const gaopeiViceTerm = MC.runLeadershipTerm({ line: 'gov', band: 'city', kind: 'chief',
    scope: 'government', sys: 'gov', title: '副市长兼临河县委书记',
    gaopei: { key: 'cityViceCounty' } }, 'robust', 20261218, 12);
  t('高配座位下级主池上级兼职池与双重会议',
    gaopeiTerm.role === 'gaopeiStanding' && gaopeiViceTerm.role === 'gaopeiVice' &&
    gaopeiTerm.inboxTotal === gaopeiTerm.inboxCapacity &&
    gaopeiTerm.identityCounts.team >= 70 &&
    gaopeiTerm.identityCounts.cross === 0 &&
    gaopeiTerm.samples[1].matters.some(m => /市委常委会会议/.test(m.title)) &&
    gaopeiTerm.samples[1].matters.some(m => /县委常委会会议/.test(m.title)) &&
    gaopeiTerm.members.some(m => m.isPlayer && /市委常委兼临河县委书记/.test(m.title)) &&
    gaopeiTerm.projects.some(pr => pr.account === 'leadership'));
  t('高配识别对F9F10职位包且不发明席位',
    MC.gaopeiFor(MC.seatProfileFor({ line: 'party-lead', band: 'province', kind: 'chief',
      scope: 'committee', sys: 'party', title: '省委常委兼临河市委书记' })).key === 'provStandingCity' &&
    MC.gaopeiFor(MC.seatProfileFor({ line: 'gov', band: 'province', kind: 'chief',
      scope: 'government', sys: 'gov', title: '副省长兼临河市委书记' })).key === 'provViceCity' &&
    MC.gaopeiFor(MC.seatProfileFor({ line: 'party-lead', band: 'city', kind: 'chief',
      scope: 'committee', sys: 'party', title: '市委书记' })) === null);

  /* 高配占席修正（wang 2026-12-19 两轮裁定）：常委高配是空缺席位
   * 考察竞争——分管副职与下级书记同为候选人，下级书记晋升入常，
   * 副职落选、从未入常、保持普通副职与原分工、无移交；不存在
   * 原来是常委、后来被去掉。副职高配分管收窄，让出口移交其他
   * 副职不消失，接手者双重身份含移交口。高配是晋升，lv 提升一格。 */
  const cityStandingDefs = MC.teamRoleDefs('city', { gaopeiKey: 'cityStandingCounty' });
  const cityViceDefs = MC.teamRoleDefs('city', { gaopeiKey: 'cityViceCounty' });
  const loserDef = cityStandingDefs.filter(d => d.role === 'viceStanding')[0];
  t('常委高配考察竞争落选副职分工不变副职高配移交不消失',
    cityStandingDefs.length === 17 &&
    cityStandingDefs.filter(d => d.standing).length === 10 &&
    cityStandingDefs.filter(d => d.govMember && d.role !== 'head').length === 6 &&
    cityStandingDefs.some(d => d.role === 'exec' && d.standing) &&
    cityStandingDefs.some(d => d.role === 'gaopeiStanding' && d.standing) &&
    loserDef && !loserDef.standing && loserDef.govMember &&
    loserDef.standingContestLoser &&
    loserDef.standingContest && loserDef.standingContest.neverStanding &&
    loserDef.standingContest.outcome === 'lost' &&
    loserDef.portfolioBlocks.length === 4 &&
    cityStandingDefs.portfolioTransfers.length === 0 &&
    cityViceDefs.length === 16 &&
    cityViceDefs.filter(d => d.govMember && d.role !== 'head').length === 6 &&
    cityViceDefs.portfolioTransfers.length === 3 &&
    cityViceDefs.portfolioTransfers.every(tr => tr.toRole !== 'exec' && tr.toRole !== 'policeVice') &&
    Object.keys(cityViceDefs.portfolioMap).length ===
      Object.keys(MC.teamRoleDefs('city').reduce((a, d) => {
        MC.portfolioBlocksFor('city', d.role).forEach(b => { a[b.key] = 1; }); return a;
      }, {})).length);
  const receiverDual = MC.dualIdentityFor(MC.seatProfileFor({ line: 'edu', band: 'city',
    kind: 'deputy', scope: 'government', sys: 'gov', title: '副市长',
    teamRole: 'viceSocial', teamScenario: { gaopeiKey: 'cityViceCounty' } }));
  const loserDual = MC.dualIdentityFor(MC.seatProfileFor({ line: 'housing', band: 'city',
    kind: 'deputy', scope: 'government', sys: 'gov', title: '副市长',
    teamRole: 'viceStanding', teamScenario: { gaopeiKey: 'cityStandingCounty' } }));
  t('接手副职含移交口考察落选副职身份正确',
    receiverDual.transferredBlocks.length === 2 &&
    receiverDual.lines.indexOf('dev') >= 0 && receiverDual.lines.indexOf('data') >= 0 &&
    loserDual.standingContestLoser && !loserDual.standing && loserDual.govMember &&
    loserDual.standingContest.neverStanding &&
    loserDual.lines.indexOf('housing') >= 0 &&
    MC.gaopeiFor(MC.seatProfileFor({ line: 'gov', band: 'city', kind: 'chief',
      scope: 'government', sys: 'gov', title: '副市长兼临河县委书记',
      gaopei: { key: 'cityViceCounty' } })).mix.lower === 4);

  /* 考察竞争两路径 + 高配即晋升（wang 2026-12-19 纠正语义） */
  const contestVice = MC.standingContestFor('city', 'vice');
  const contestGaopei = MC.standingContestFor('city', 'gaopei');
  const contestProv = MC.standingContestFor('province', 'gaopei');
  const countySecProfile = MC.seatProfileFor({ line: 'party-lead', band: 'county',
    kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' });
  const gaopeiProfile = MC.seatProfileFor({ line: 'party-lead', band: 'city',
    kind: 'chief', scope: 'committee', sys: 'party', title: '市委常委兼临河县委书记',
    gaopei: { key: 'cityStandingCounty' } });
  const viceGaopeiProfile = MC.seatProfileFor({ line: 'gov', band: 'province',
    kind: 'chief', scope: 'government', sys: 'gov', title: '副省长兼临河市委书记',
    gaopei: { key: 'provViceCity' } });
  t('常委席位考察竞争二选一且高配职级晋升一格',
    MC.teamRoleDefs('city', { standingContestPending: true })
      .filter(d => d.standing).length === 9 &&
    MC.teamRoleDefs('city', { standingContestPending: true })
      .some(d => d.role === 'viceStanding' && !d.standing && d.standingContestCandidate) &&
    contestVice.winner === 'vice' && contestVice.defs.length === 16 &&
    contestVice.defs.some(d => d.role === 'viceStanding' && d.standing) &&
    !contestVice.defs.some(d => d.role === 'gaopeiStanding') &&
    contestVice.promotion === null &&
    contestGaopei.winner === 'gaopei' && contestGaopei.defs.length === 17 &&
    contestGaopei.defs.filter(d => d.standing).length === 10 &&
    contestGaopei.defs.filter(d => d.govMember && d.role !== 'head').length === 6 &&
    contestGaopei.defs.some(d => d.role === 'exec' && d.standing) &&
    contestGaopei.candidates.length === 2 &&
    contestGaopei.promotion.fromLv === 6 && contestGaopei.promotion.toLv === 7 &&
    contestProv.promotion.fromLv === 8 && contestProv.promotion.toLv === 9 &&
    countySecProfile.careerLv === 6 && countySecProfile.rank === '正处级' &&
    gaopeiProfile.careerLv === 7 && gaopeiProfile.rank === '副厅级' &&
    gaopeiProfile.standing && gaopeiProfile.promotion.lvDelta === 1 &&
    viceGaopeiProfile.careerLv === 9 && viceGaopeiProfile.rank === '副省部级' &&
    viceGaopeiProfile.promotion.fromLv === 8);

  /* 中央层（F11 + 2026-12-15 政议局扩编 posts.js）：常委5 +
   * 委员10（民大副主任第一席、临江省委书记高配入局）+ 其余
   * lv11列席；主席lv13与常委lv12同正国级无晋升关系。 */
  const centralDefs = MC.teamRoleDefs('central');
  const chairmanProfile = MC.seatProfileFor({ line: 'party-lead', band: 'central',
    kind: 'chief', scope: 'committee', sys: 'party', title: '中央委员会主席' });
  const premierProfile = MC.seatProfileFor({ line: 'gov', band: 'central',
    kind: 'chief', scope: 'government', sys: 'gov', title: '政议局常委兼总理' });
  const linjiangProfile = MC.seatProfileFor({ line: 'party-lead', band: 'province',
    kind: 'chief', scope: 'committee', sys: 'party',
    title: '政议局委员兼临江省委书记', gaopei: { key: 'centralLinjiang' } });
  const cenOrgProfile = MC.seatProfileFor({ line: 'org', band: 'central',
    kind: 'chief', scope: 'department', sys: 'party',
    title: '政议局委员兼中央组织部部长', standing: true });
  t('中央名册完整副国级清单与扩编两席',
    centralDefs.length === 23 &&
    centralDefs.filter(d => d.standing).length === 5 &&
    centralDefs.filter(d => d.bureau && !d.standing).length === 10 &&
    centralDefs.filter(d => d.lv === 13).length === 1 &&
    centralDefs.filter(d => d.lv === 12).length === 4 &&
    centralDefs.filter(d => d.lv === 11).length === 18 &&
    centralDefs.some(d => d.role === 'npcVice' && d.bureau) &&
    centralDefs.some(d => d.role === 'linjiang' && d.bureau && !d.standing) &&
    centralDefs.filter(d => d.title === '全国民大常委会副主任').length === 3 &&
    centralDefs.some(d => d.role === 'supervVice' && d.attendee) &&
    /* 政务委员参考现实国务委员（wang 2026-12-19）：政务院
     * 组委会成员为主身份（副国级来源），兼任秘书长/部长
     * 本职正部级lv10，职位包就高记lv11；
     * 常务会总理+副总理+政务委员共7人表决，秘书长以政务
     * 委员身份参会不列席。临江专属高配不入普通省名池。 */
    centralDefs.some(d => d.role === 'govSecGen' && d.govMember && !d.attendee &&
      d.title === '政务委员、政务院组委会成员兼政务院秘书长' && d.baseLv === 10 && d.lv === 11 &&
      d.mainIdentity === '政务委员、政务院组委会成员' &&
      d.concurrentPost === '政务院秘书长' && d.govGroup) &&
    centralDefs.some(d => d.role === 'police' && d.govMember && !d.attendee &&
      d.title === '政务委员、政务院组委会成员兼公安部组委会书记、部长' && d.baseLv === 10 &&
      d.lv === 11 && d.mainIdentity === '政务委员、政务院组委会成员' &&
      d.concurrentPost === '公安部组委会书记、部长' && d.govGroup) &&
    centralDefs.filter(d => d.govMember).length === 7 &&
    !ST.content.names.prov.includes('临江省') &&
    centralDefs.some(d => d.role === 'linjiang' && /临江省委书记/.test(d.title)) &&
    centralDefs.some(d => d.role === 'court' && d.attendee) &&
    centralDefs.some(d => d.role === 'proc' && d.attendee) &&
    !centralDefs.some(d => /军|武装/.test(d.title)) &&
    /* 副国级及以上5年任期正式60月（wang 2026-12-19）：届满默认
     * 连任/晋升/分工调整，特例轮换非常例，不做惯例轮岗。 */
    centralDefs.every(d => d.lv >= 11 && d.termMonths === 60) &&
    MC.CENTRAL_TERM_MONTHS === 60 &&
    MC.CENTRAL_TERM_POLICY.rotation === 'exceptional-only' &&
    MC.CENTRAL_TERM_POLICY.rotationIsConvention === false &&
    MC.meetingTopicsFor('central').length >= 20);
  const chairmanTerm = MC.runLeadershipTerm({ line: 'party-lead', band: 'central',
    kind: 'chief', scope: 'committee', sys: 'party', title: '中央委员会主席' },
    'robust', 20261218, 60);
  const linjiangTerm = MC.runLeadershipTerm({ line: 'party-lead', band: 'province',
    kind: 'chief', scope: 'committee', sys: 'party',
    title: '政议局委员兼临江省委书记', gaopei: { key: 'centralLinjiang' } },
    'robust', 20261218, 60);
  const cenOrgTerm = MC.runLeadershipTerm({ line: 'org', band: 'central',
    kind: 'chief', scope: 'department', sys: 'party',
    title: '政议局委员兼中央组织部部长', standing: true }, 'robust', 20261218, 36);
  t('中央主席临江高配与双重身份供给',
    chairmanProfile.lv === 13 && chairmanProfile.rank === '正国级' &&
    premierProfile.lv === 12 && premierProfile.rank === '正国级' &&
    MC.playerTeamRole(chairmanProfile) === 'chairman' &&
    MC.playerTeamRole(premierProfile) === 'premier' &&
    linjiangProfile.lv === 11 && linjiangProfile.rank === '副国级' &&
    linjiangProfile.promotion.fromLv === 10 && linjiangProfile.promotion.toLv === 11 &&
    MC.playerTeamRole(linjiangProfile) === 'linjiang' &&
    MC.dualIdentityFor(cenOrgProfile) &&
    /* 副国4+4：事项4件双池配比 line2/team1/cross1（旧6件
     * 口径 line3 已过期）；座位池接管后 cross 旧供给停供，
     * identity 以 team 为主、project-node 记 line。 */
    MC.dualIdentityFor(cenOrgProfile).mix.line === 2 &&
    chairmanTerm.inboxTotal === 480 && chairmanTerm.emptyMonths === 0 &&
    chairmanTerm.sources['quota-meeting'] === 240 &&
    chairmanTerm.identityCounts.team >= 432 &&
    chairmanTerm.identityCounts.cross === 0 &&
    linjiangTerm.inboxTotal === 480 &&
    linjiangTerm.sources['quota-meeting'] === 240 &&
    linjiangTerm.identityCounts.team >= 300 &&
    linjiangTerm.identityCounts.cross === 0 &&
    linjiangTerm.achievementByAccount.leadership > 0 &&
    cenOrgTerm.inboxTotal === 288 &&
    cenOrgTerm.sources['quota-meeting'] === 144 &&
    cenOrgTerm.identityCounts.cross === 0 &&
    chairmanTerm.settlement && chairmanTerm.settlement.lv === 13 &&
    chairmanTerm.settlement.projects.length >= 3);

  /* 段A事件收尾：真实升级、生涯已用账、属地画像、移交口条线承载。 */
  function runMonths(input, months, coreIn) {
    const st = coreIn ? null : {}; if (!coreIn) MC.init(st);
    const c = coreIn || st.core2; c.seed = 20261218;
    const profile = MC.seatProfileFor(input);
    if (!coreIn) c.month = 1;
    c.seatProfileId = profile.id; c.seatProfile = profile; c.supplyKey = null; c.agenda = null;
    const rows = [];
    for (let i = 0; i < months; i++) {
      const ag = MC.buildAgenda(c, profile);
      ag.forEach(m => rows.push(m));
      MC.handleInboxMonth(c, 'robust', null);
      MC.advanceMonth(c, 20261218);
    }
    return { core: c, profile, rows };
  }
  /* 中央双重席位已座位池接管：cross 交叉旧供给与真实升级件
   * （旧拼接文本）一并停供，场景件积压走必办派生（见
   * buildAgenda 升级队列注释）；供给由场景/状态槽/定额会议
   * 按副国4+4 装满。 */
  const orgEsc = runMonths({ line: 'org', band: 'central', kind: 'chief',
    scope: 'department', sys: 'party', title: '政议局委员兼中央组织部部长', standing: true }, 12);
  const orgCross = orgEsc.rows.filter(m => MC.identityClassOf(orgEsc.core, m) === 'cross');
  t('中央双重席位座位池接管无交叉旧供给',
    orgEsc.rows.length === 96 && orgCross.length === 0 &&
    orgEsc.rows.filter(m => m.inboxSourceKind === 'quota-meeting').length === 48 &&
    orgEsc.rows.some(m => m.inboxSourceKind === 'scene-lib') &&
    orgEsc.rows.some(m => /^state-slot/.test(m.inboxSourceKind || '')));
  t('座位池座位升级旧供给停供',
    orgEsc.rows.filter(m => m.escalation && m.escalation.originMatterId).length === 0 &&
    !orgEsc.core.ledgerEntries.some(e => e.source === 'escalation-chain'));
  const secA = runMonths({ line: 'party-lead', band: 'county', kind: 'chief',
    scope: 'committee', sys: 'party', title: '县委书记', place: '临湖县' }, 12);
  const usedBefore = JSON.stringify(MC.careerUsed(secA.core).topic);
  const secB = runMonths({ line: 'party-lead', band: 'county', kind: 'chief',
    scope: 'committee', sys: 'party', title: '县委书记', place: '青岭县' }, 12, secA.core);
  const usedAfter = MC.careerUsed(secB.core).topic;
  t('生涯已用账跨座位平调继承不重置',
    Object.keys(usedAfter).length > 10 &&
    Object.entries(JSON.parse(usedBefore)).every(([k, v]) =>
      usedAfter[k] && usedAfter[k].count >= v.count) &&
    secB.rows.every(m => !/临湖县/.test(m.title)));
  const ppA = MC.placeProfileFor({ place: '临湖县', band: 'county' });
  const ppB = MC.placeProfileFor({ place: '青岭县', band: 'county' });
  const ppLJ = MC.placeProfileFor({ place: '临江省', band: 'province' });
  t('属地画像差异化且临江固定科创财政强',
    (ppA.archetype !== ppB.archetype || ppA.fiscalStress !== ppB.fiscalStress ||
    ppA.industry !== ppB.industry) && ppLJ.archetype === 'innovation' &&
    ppLJ.industryHeat >= 80 &&
    MC.placeProfileFor({ place: '临湖县', band: 'county' }).fiscalStress === ppA.fiscalStress);
  const receiver = runMonths({ line: 'edu', band: 'city', kind: 'deputy',
    scope: 'government', sys: 'gov', title: '副市长', teamRole: 'viceSocial',
    teamScenario: { gaopeiKey: 'cityViceCounty' } }, 12);
  const transferred = receiver.rows.filter(m => m.transferredLine);
  /* 副市长已按政府副职原型座位池接管，移交口旧条线种子停供；
   * 移交分工仍记在班子名册，事项由座位池成品件承载。 */
  t('接收移交口副市长座位池接管且移交口旧种子停供',
    receiver.rows.length === 96 && transferred.length === 0 &&
    receiver.rows.filter(m => m.inboxSourceKind === 'scene-lib').length >= 30);

  /* 段B事件收尾：村/社区干部实体、离任交接、非条线渠道五类。 */
  const townSecRun = runMonths({ line: 'gov', band: 'town', kind: 'chief',
    scope: 'territorial', sys: 'party', title: '镇委书记',
    territorial: true, platformType: 'township' }, 6);
  const cadreRows = townSecRun.core.matters.filter(m =>
    m.channel === 'grassroots-cadre' && m.grassroots);
  /* 镇书记座位池接管后村干部实体旧供给停供，具名名册保留。 */
  t('乡镇村书记具名名册保留且实体旧供给停供',
    townSecRun.core.grassrootsCadres.cadres.length === 8 &&
    new Set(townSecRun.core.grassrootsCadres.cadres.map(c => c.name)).size === 8 &&
    townSecRun.core.grassrootsCadres.cadres.every(c =>
      /村书记$/.test(c.title) && c.appeal && c.ability > 0 && c.prestige > 0) &&
    cadreRows.length === 0 &&
    townSecRun.rows.filter(m => m.inboxSourceKind === 'scene-lib').length >= 20);
  const streetRun = runMonths({ line: 'gov', band: 'county', kind: 'chief',
    scope: 'territorial', sys: 'gov', title: '街道主任',
    territorial: true, platformType: 'street' }, 6);
  const namesBefore = streetRun.core.grassrootsCadres.cadres.map(c => c.name).join(',');
  const streetMove = runMonths({ line: 'gov', band: 'county', kind: 'chief',
    scope: 'territorial', sys: 'gov', title: '街道主任', place: '望岳街道',
    territorial: true, platformType: 'street' }, 3, streetRun.core);
  t('街道社区书记名册保留且换属地换一批人',
    streetRun.core.matters.filter(m => m.channel === 'grassroots-cadre').length === 0 &&
    streetRun.core.grassrootsCadres.cadres.length === 8 &&
    streetMove.core.grassrootsHistory.length >= 1 &&
    streetMove.core.grassrootsCadres.place === '望岳街道' &&
    streetMove.core.grassrootsCadres.cadres.map(c => c.name).join(',') !== namesBefore);
  const secBefore = runMonths({ line: 'party-lead', band: 'county', kind: 'chief',
    scope: 'committee', sys: 'party', title: '县委书记', place: '临湖县' }, 12);
  const viceAfter = runMonths({ line: 'edu', band: 'city', kind: 'deputy',
    scope: 'government', sys: 'gov', title: '副市长', teamRole: 'viceSocial',
    place: '临湖市' }, 12, secBefore.core);
  const handoverRecord = viceAfter.core.handoverRecords[0];
  const handoverRows = viceAfter.core.matters.filter(m => m.channel === 'handover');
  t('离任交接记录生成且回访事项进入新座位收件箱入账',
    handoverRecord && handoverRecord.fromPlace === '临湖县' &&
    handoverRecord.projects.length >= 1 && handoverRecord.relations.length >= 1 &&
    handoverRecord.entitlement > 0 && handoverRecord.paid > 0 &&
    handoverRows.length >= 3 &&
    handoverRows.every(m => !/临湖县/.test(m.originalTitle || m.title) &&
      /临湖县/.test(m.originalBody || m.body)) &&
    viceAfter.core.ledgerEntries.some(e => e.source === 'handover-record') &&
    viceAfter.core.achievementLedger.some(e =>
      e.source === 'handover-verification' && e.kind === 'long-term-verified'));
  const headBefore = runMonths({ line: 'gov', band: 'county', kind: 'chief',
    scope: 'government', sys: 'gov', title: '县长', place: '临湖县' }, 12);
  const bureauAfter = runMonths({ line: 'fin', band: 'city', kind: 'chief',
    scope: 'department', sys: 'gov', title: '市财政局长', place: '临湖市' },
    12, headBefore.core);
  t('县长转市局长交接回访真实出现',
    bureauAfter.core.matters.filter(m => m.channel === 'handover').length >= 3 &&
    bureauAfter.core.handoverRecords[0].fromTitle === '县长');
  const staffRun = runMonths({ line: 'mca', band: 'county', kind: 'staff',
    scope: 'staff', sys: 'gov', title: '县民政局科员' }, 12);
  const chairmanRun = runMonths({ line: 'party-lead', band: 'central', kind: 'chief',
    scope: 'committee', sys: 'party', title: '中央委员会主席' }, 12);
  /* 主席与中央双重席位均已中央座位池接管、非条线旧供给
   * 停供；非条线形态只在未接管的科员座位验。 */
  const cenDualRun = runMonths({ line: 'org', band: 'central', kind: 'chief',
    scope: 'department', sys: 'party', title: '政议局委员兼中央组织部部长',
    standing: true }, 12);
  const staffNonLine = staffRun.core.nonLineLog;
  const chairmanNonLine = chairmanRun.core.nonLineLog;
  const cenDualNonLine = cenDualRun.core.nonLineLog;
  t('非条线渠道科员有形态且中央座位接管停供',
    staffNonLine.length >= 2 && staffNonLine.length / staffRun.rows.length <= 0.2 &&
    staffNonLine.every(m => m.tier === 'staff') &&
    chairmanNonLine.length === 0 &&
    cenDualNonLine.length === 0 &&
    cenDualRun.rows.length === 96);
  const temptRun = runMonths({ line: 'party-lead', band: 'county', kind: 'chief',
    scope: 'committee', sys: 'party', title: '县委书记' }, 12);
  const temptMatter = MC.createNonLineMatter(temptRun.core,
    MC.seatProfileFor({ line: 'party-lead', band: 'county', kind: 'chief',
      scope: 'committee', sys: 'party', title: '县委书记' }), 'team', 'temptation');
  temptMatter.status = 'active';
  MC.resolveMatter(temptRun.core, temptMatter,
    temptMatter.options.filter(o => o.strategy === 'aggressive')[0]);
  t('诱惑类接受有真实收益风险与红线入账',
    temptRun.core.temptationAccepted >= 1 &&
    temptRun.core.redlineLog.length >= 1 &&
    temptRun.core.ledgerEntries.some(e => e.source === 'nonline-temptation-gain') &&
    temptRun.core.consequences.some(c => c.kind === 'temptation-exposure' &&
      c.status === 'pending'));

  /* 外部测试 P2-1 回归：择岗当月旧用量超新预算须裁剪、余量不归零 */
  const extP21State = {}; MC.init(extP21State);
  const extP21Core = extP21State.core2; extP21Core.month = 1; extP21Core.seed = 20261218;
  MC.buildAgenda(extP21Core, MC.seatProfileFor({ line: 'gov', band: 'county',
    kind: 'chief', scope: 'government', sys: 'gov', title: '县长' }));
  const extOldBudget = extP21Core.agenda.attentionBudget;
  extP21Core.agenda.attentionUsed = extOldBudget; /* 旧座位当月已用满 */
  MC.buildAgenda(extP21Core, MC.seatProfileFor({ line: 'mca', band: 'county',
    kind: 'staff', scope: 'staff', sys: 'gov', title: '县民政局科员' }));
  t('择岗当月亲办用量按新预算裁剪且余量不归零',
    extOldBudget > extP21Core.agenda.attentionBudget &&
    extP21Core.agenda.attentionUsed <= extP21Core.agenda.attentionBudget &&
    extP21Core.agenda.attentionRemaining >= 1);

  /* 外部测试 P2-4/P2-5 回归：围猎收取金额入非法所得，暴露事实带金额；
   * 科员单次不达司法门槛、省主官单笔达刑事标记线、亲属请托无金额。 */
  const extP25State = { date: { y: 1, m: 1 }, money: 0, assetLog: [] };
  MC.init(extP25State);
  const extP25Core = extP25State.core2; extP25Core.month = 1; extP25Core.seed = 20261218;
  const extP25Profile = MC.seatProfileFor({ line: 'party-lead', band: 'county',
    kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' });
  MC.buildAgenda(extP25Core, extP25Profile);
  /* 围猎池含亲属请托（无金额）；跨月抽到带金额的围猎再断言收益侧 */
  let extP25Matter = null;
  for (let mth = 2; mth <= 24 && !extP25Matter; mth++) {
    extP25Core.month = mth;
    const cand = MC.createNonLineMatter(extP25Core, extP25Profile, 'team',
      'temptation', { sudden: true });
    if (cand && MC.temptationAmount(extP25Core, cand) > 0) extP25Matter = cand;
  }
  MC.resolveMatter(extP25Core, extP25Matter,
    extP25Matter.options.filter(o => o.strategy === 'aggressive')[0]);
  const extP25Queued = (extP25Core.pendingIllegalGains || []).slice();
  MC.flushIllegalGains(extP25State);
  t('围猎接受收取金额入非法所得与资产流水',
    extP25Queued.length === 1 && extP25Queued[0].amount >= 80000 &&
    extP25State.asset.illegal === extP25Queued[0].amount &&
    extP25State.assetLog.some(e => e.kind === 'illegal' &&
      e.amount === extP25Queued[0].amount) &&
    extP25Core.consequences.some(c => c.kind === 'temptation-exposure' &&
      c.payload.nonLineExposure.amount === extP25Queued[0].amount));
  const extAmtOf = (tier, kind) => MC.temptationAmount(extP25Core,
    { id: 'amt-' + tier + '-' + kind,
      nonLine: { category: 'temptation', kind, tier } });
  t('围猎金额按座位缩放且低座位单次不达司法门槛',
    extAmtOf('staff', 'gift') > 0 && extAmtOf('staff', 'gift') < 30000 &&
    extAmtOf('deputy', 'gift') < 30000 &&
    extAmtOf('prov-leader', 'fund-share') >= MC.CRIMINAL_AMOUNT &&
    extAmtOf('leader', 'relative') === 0);

  /* 存档膨胀修复（2026-12-22）：超期未结清扫 + 未结存量封顶 +
   * 36 线部门基数全命中（兜底不进正常路径）。 */
  const staleState = {}; MC.init(staleState); const staleCore = staleState.core2;
  staleCore.month = 30;
  const staleMatter = MC.createMatter(staleCore, { seedId: 'stale-seed',
    title: '长期未结回报件', body: '交办回报后长期排不进议程。',
    source: 'curated-seed-adapter', status: 'active',
    options: [{ label: '定案', strategy: 'robust', effects: {} }] });
  staleMatter.updatedMonth = 20; staleMatter.createdMonth = 18;
  const freshMatter = MC.createMatter(staleCore, { seedId: 'fresh-seed',
    title: '本月新件', body: '刚回报待处置。', source: 'curated-seed-adapter',
    status: 'active', options: [{ label: '定案', strategy: 'robust', effects: {} }] });
  freshMatter.updatedMonth = 29; freshMatter.createdMonth = 29;
  const swept = MC.sweepStaleMatters(staleCore, {});
  t('超期未结事项清扫结案入账、新件不受影响',
    swept === 1 && staleMatter.status === 'closed' &&
    freshMatter.status === 'active' &&
    staleCore.archive.staleClosed === 1 &&
    staleCore.ledgerEntries.some(e => e.source === 'stale-matter-close') &&
    staleCore.resultLog.some(r => r.outcome === 'stale-closed'));
  const capState = {}; MC.init(capState); const capCore = capState.core2;
  capCore.month = 10;
  for (let i = 0; i < MC.OPEN_MATTER_CAP + 5; i++) {
    const cm = MC.createMatter(capCore, { seedId: 'cap-' + i, title: '存量件' + i,
      body: '封顶测试。', source: 'curated-seed-adapter', status: 'active',
      options: [{ label: '定案', strategy: 'robust', effects: {} }] });
    cm.updatedMonth = 9; cm.createdMonth = 9;
  }
  MC.sweepStaleMatters(capCore, {});
  t('未结存量封顶48件、超额最旧先结',
    capCore.matters.filter(m => m.status === 'active').length === MC.OPEN_MATTER_CAP);
  const DEPT_LINES = ['mca','justice','fin','org','prop','polaff','superv',
    'office','gov','govOffice','dev','tech','fsr','tax','tobacco','health',
    'hrss','pub','culture','mem','housing','transport','agri','court',
    'proc','cyber','edu','audit','water','united','policy','power','data',
    'natres','mee','npc'];
  t('36线部门基数全命中基数表、兜底不进正常路径',
    DEPT_LINES.every(line => {
      const hit = ST.svc.salary.deptBaseOf({ post: { line, deptName: '' } });
      return hit.hit === 'line' && hit.base > 0;
    }) &&
    ST.svc.salary.deptBaseOf({ post: { line: 'no-such-line', deptName: '某局' } }).base === 35000);

  return out;
}

module.exports = { run };
if (require.main === module) {
  const results = run();
  results.forEach(r => console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.error ? ' :: ' + r.error : '')));
  process.exit(results.some(r => !r.ok) ? 1 : 0);
}
