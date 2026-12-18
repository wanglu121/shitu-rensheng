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
  t('月度收件箱6件且注意力预算3点未预扣', agenda.length === 6 && core.agenda.inboxSize === 6 &&
    core.agenda.attentionBudget === 3 && core.agenda.attentionUsed === 0 && core.agenda.attentionRemaining === 3);
  t('事项实体含座位/参与者/资源/期限/历史',
    agenda.every(m => m.id && m.seedId && m.source && m.seat && m.actors.length &&
      m.resources && m.deadlineMonth && m.history.length && Array.isArray(m.consequences)));
  t('议程事项进入active状态', agenda.every(m => m.status === 'active'));
  t('同月重复构建议程幂等', MC.buildAgenda(core).map(m => m.id).join() === agenda.map(m => m.id).join());

  const illegal = MC.transition(core, agenda[0], 'inbox', '非法回退测试');
  t('非法状态迁移被拒绝', !illegal.ok && illegal.error === 'illegal-transition' && agenda[0].status === 'active');

  const delayMatter = agenda[0];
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
  t('收件箱大于亲自办理能力形成取舍',
    first.length === 6 && core2.agenda.attentionBudget === 3 &&
    first.reduce((n, m) => n + MC.attentionCostOf(m), 0) > 3);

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

  /* 突发抢占但不删除被挤事项。 */
  const si = {}; MC.init(si); const ci = si.core2; ci.month = 1;
  const before = MC.buildAgenda(ci).map(m => m.id);
  const displacedId = before[before.length - 1];
  const riskBefore = ci.ledgers.risk;
  const interrupt = MC.createInterrupt(ci, { title: '养老机构夜间失火', body: '需要立即疏散并核查值守。' });
  const displaced = MC.findMatter(ci, displacedId);
  t('突发抢占议程且被挤事项延期升风险',
    ci.agenda.matterIds[0] === interrupt.id && !ci.agenda.matterIds.includes(displacedId) &&
    displaced && displaced.deferrals >= 1 && displaced.status === 'escalated' && ci.ledgers.risk > riskBefore);

  /* 日常自动结算，只异常升级。 */
  const sr = {}; MC.init(sr); const cr = sr.core2; cr.month = 1;
  const routineOk = MC.createRoutine(cr, { title: '救助发放监测', metric: 20, threshold: 70 });
  const settled = MC.settleRoutine(cr, routineOk);
  t('日常正常自动结算进简报日志', settled.ok && !settled.escalated && routineOk.status === 'closed' &&
    cr.routineLog.some(r => r.matterId === routineOk.id && r.result === 'auto-settled'));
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
  const uiAgenda = MC.buildAgenda(uiState.core2);
  const major = uiAgenda.find(m => m.weight >= 3) || uiAgenda[0];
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
  t('政绩只在项目建成核验后入账', doneProj.status === 'operating' && cp2.ledgers.achievement > 0 &&
    cp2.achievementLedger.every(a => a.kind === 'project-completed' && a.source && a.reason && a.matterId));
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
  const delayC = agendaC[0];
  MC.resolveMatter(cc, delayC, delayC.options.find(o => o.strategy === 'delay'));
  MC.advanceMonth(cc, 1); MC.advanceMonth(cc, 1); MC.advanceMonth(cc, 1);
  cc.ledgerEntries.forEach(e => sources.add(e.source));
  t('授权/突发/日常/后果等路径都走sourced ledger',
    ['meeting-authorization', 'emergency-displacement', 'routine-anomaly', 'consequence-due']
      .every(x => sources.has(x)));

  const matterSrc = fs.readFileSync(path.join(__dirname, '../../L2-services/matter-core.js'), 'utf8');
  const oldSrc = ['L2-services/apply.js', 'L2-services/perf.js', 'L0-config/settle.js']
    .map(f => fs.readFileSync(path.join(__dirname, '../..', f), 'utf8')).join('\n');
  t('新核心不调用旧档位结算且旧入口标明边界',
    !/ST\.svc\.apply|ST\.svc\.perf|ST\.cfg\.settle/.test(matterSrc.replace(/\/\*[\s\S]*?\*\//g, '')) &&
    (oldSrc.match(/边界（第3步）/g) || []).length >= 3);


  /* 第4步：座位约束与旧模板种子适配。 */
  const profileIds = ['county-mca-chief', 'county-head', 'county-party-secretary', 'city-bureau-chief',
    'discipline-deputy', 'provincial-division-chief', 'ministry-division-chief', 'street-director'];
  t('座位约束层覆盖县民政及同级对照座位', profileIds.every(id => {
    const p = MC.SEAT_PROFILES[id];
    return p && p.platform && p.system && p.seat && p.band && p.line && p.scope && p.jurisdiction &&
      p.resources.length && p.verbs.length && p.forbidden.length && p.escalationThreshold && p.attention;
  }));
  const sameSeed = { id: 'same-topic', line: 'mca', title: '资格名单与资金对不上',
    body: '名单、资金和基层执行口径不一致，需要有权座位处理。', scale: 5,
    escalationFlags: ['cross-county', 'province-rule', 'national-rule', 'county-wide', 'clue'] };
  const seatResults = profileIds.map(id => MC.adaptSeed(cl, sameSeed, id, { dryRun: true }));
  t('同级座位权力形状不同', seatResults.every(r => r.disposition === 'agenda') &&
    new Set(seatResults.map(r => r.seatProfile.verbs.join('|'))).size === profileIds.length &&
    new Set(seatResults.map(r => r.spec.options.map(o => o.label).join('|'))).size >= 6 &&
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
    projectType: 'reserve', title: '应急储备轮换工程', body: '本机关拟实施应急储备轮换工程。',
    opts: [{ text: '批准实施', tier: 'great', decide: 'accomplish', startProject: { typeKey: 'reserve' } }] };
  const crossMca = MC.adaptSeed(cl, crossProject, 'county-mca-chief', { dryRun: true });
  const crossFin = MC.adaptSeed(cl, crossProject,
    { line: 'fin', band: 'county', kind: 'chief', scope: 'department' }, { dryRun: true });
  const crossJustice = MC.adaptSeed(cl, crossProject,
    { line: 'justice', band: 'county', kind: 'chief', scope: 'department' }, { dryRun: true });
  t('跨线项目只生成本座位角色', crossMca.audit.crossLineRole === '核受益人' &&
    crossFin.audit.crossLineRole === '审钱' && crossJustice.audit.crossLineRole === '审合法性' &&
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

  const legacySample = ST.content.templates.filter((_, i) => i % 47 === 0);
  const auditStats = MC.auditSeedAdapter(legacySample, 'county-mca-chief');
  t('旧模板抽样拒绝改写统计可追踪', auditStats.total === legacySample.length &&
    auditStats.agenda + auditStats.routineDownward + auditStats.rejected === auditStats.total &&
    auditStats.rejected > 0 && auditStats.crossLineRole > 0 && auditStats.ignoredTierOptions > 0 &&
    auditStats.legacyForbiddenOptions >= 0);


  /* 第5步：新 Matter 议程成为月度供给主路径（多岗位、非八选四）。 */
  function postState(post) {
    const st = { seed: 20261218, date: { y: 2027, m: 3 }, attrs: {}, cvLog: [], post };
    MC.init(st); st.core2.month = 1; return st;
  }
  const samplePosts = [
    ['县民政局长', { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县民政局', sys: 'gov', org: { top: '临湖县民政局', band: 'county' } }, 7],
    ['县财政局长', { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县财政局', sys: 'gov', org: { top: '临湖县财政局', band: 'county' } }, 7],
    ['县司法副局长', { band: 'county', kind: 'deputy', title: '副局长', deptName: '临湖县司法局', sys: 'gov', org: { top: '临湖县司法局', band: 'county' } }, 7],
    ['县民政内设科长', { band: 'county', kind: 'inner', title: '科长', deptName: '临湖县民政局', sys: 'gov', org: { top: '临湖县民政局', mid: '社会救助科', band: 'county' } }, 5],
    ['乡镇科员', { band: 'town', kind: 'staff', title: '科员', deptName: '青山镇人民政府', sys: 'gov', org: { top: '青山镇人民政府', band: 'town' } }, 5],
    ['街道主任', { band: 'county', kind: 'chief', title: '主任', deptName: '望岳街道办事处', sys: 'gov', platformType: 'street', org: { top: '望岳街道办事处', band: 'county' } }, 7],
    ['市教育局长', { band: 'city', kind: 'chief', title: '局长', deptName: '安平市教育局', sys: 'gov', org: { top: '安平市教育局', band: 'city' } }, 7],
    ['省厅处长', { band: 'province', kind: 'inner', title: '处长', deptName: '河东省民政厅', sys: 'gov', org: { top: '河东省民政厅', mid: '社会救助处', band: 'province' } }, 5]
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
        i.dispositionOpts.length === 4) &&
      x.ins[x.ins.length - 1].attentionCost === 0 &&
      ST.svc.gen.slotsLeft(x.st) === x.expect));
  const allText = sampled.flatMap(x => x.ins.map(i =>
    i.title + '|' + i.body + '|' + i.opts.map(o => o.text).join('|'))).join('\n');
  t('新议程无跨线实施项目', !/本机关拟实施|批准实施|实施他线项目/.test(allText) &&
    sampled.every(x => x.ins.filter(i => !i.briefing).every(i =>
      !i.adapter || !i.adapter.crossLineRole ||
      /本座位职责|不替代实施/.test(i.title + i.body))));
  t('亲自选项无旧逐卡委托且处置选项单列', !/委托|交办给|还没共过事/.test(allText) &&
    sampled.every(x => x.ins.filter(i => !i.briefing).every(i =>
      i.personalOpts.length === 4 && i.dispositionOpts.length === 4 && i.opts.length === 8 &&
      i.dispositionOpts.every(o => o.attentionCost === 0 && o.available))));
  t('新议程正文无填充词', !/原件|缺页|个工作日|份材料|销号|台账|职责：|\{[^}]+\}/.test(allText));

  /* 冷却账本：同种子下月不得复演，下下月 seed 仍在 24 月冷却内。 */
  const coolState = postState(samplePosts[1][1]);
  const month1Seeds = ST.svc.gen.instances(coolState).filter(i => !i.briefing).map(i => i.seedId);
  t('种子抽取写入重复账本', month1Seeds.every(id => coolState.core2.repetition.seed[id] === 1) &&
    Object.keys(coolState.core2.repetition.conflict).length > 0 &&
    Object.keys(coolState.core2.repetition.skeleton).length > 0);
  MC.advanceMonth(coolState.core2, coolState.seed);
  ST.svc.gen.instances(coolState);
  const month2NewSeeds = coolState.core2.supplyLog.filter(x => x.month === 2).map(x => x.seedId);
  t('seed冷却生效下月新供给不复演', month2NewSeeds.every(id => !month1Seeds.includes(id)));
  const probe = MC.adaptSeed(coolState.core2,
    ST.content.templates.find(x => x.id === month1Seeds[0]),
    MC.profileForState(coolState), { dryRun: true });
  t('conflict/skeleton冷却可判定', MC.cooldownHit(coolState.core2, probe.spec).seed === true);

  /* 旧入口封死：非 core2 uid 不结算，gen 入口全部指向新核心。 */
  const legacyState = postState(samplePosts[1][1]);
  ST.svc.gen.monthly(legacyState);
  t('旧八选四入口不再结算', ST.svc.gen.resolve(legacyState, 'legacy-uid-1', 0) === null &&
    !!ST.svc.gen._legacySupply && ST.svc.gen._core2Hooked === true);
  const genSrc = fs.readFileSync(path.join(__dirname, '../../L2-services/generate.js'), 'utf8');
  const engineSrc = fs.readFileSync(path.join(__dirname, '../../L3-runtime/engine.js'), 'utf8');
  t('generate/engine月推进切新核心',
    /matterCore\.monthlySupply/.test(genSrc) && /matterCore\.monthlyInstances/.test(genSrc) &&
    /matterCore\.monthlySupply\(s\)/.test(engineSrc) &&
    !/ST\.svc\.gen\.monthly\(s\)/.test(engineSrc));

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
  t('部委处长收件箱4件注意力2点', ministryIns.filter(i => !i.briefing).length === 4 &&
    ministryIns[0].attentionBudget === 2 &&
    ministryIns[ministryIns.length - 1].briefing);
  const archetypeA = MC.extractSeed({ id: 'a', line: 'justice', title: '司法所建设：现在能算办完吗' });
  const archetypeB = MC.extractSeed({ id: 'b', line: 'justice', title: '法律援助：现在能算办完吗' });
  const archetypeC = MC.extractSeed({ id: 'c', line: 'justice', title: '调解分工：双方谈不拢' });
  t('冲突键按原型而非整条线', archetypeA.archetype === archetypeB.archetype &&
    archetypeA.archetype !== archetypeC.archetype);
  const archiveState = {}; MC.init(archiveState); const archiveCore = archiveState.core2;
  archiveCore.month = 60;
  const oldMatter = MC.createMatter(archiveCore, { seedId: 'old-seed', title: '旧事项',
    source: 'legacy-seed-supply', kind: 'matter', status: 'closed',
    conflictKey: 'mca|完成认定', skeletonKey: 'department-chief|doc|完成认定' });
  oldMatter.createdMonth = 1; oldMatter.updatedMonth = 2;
  MC.applyLedger(archiveCore, { source: 'test-archive', reason: '旧账本', effects: { trust: 1 } });
  archiveCore.ledgerEntries[archiveCore.ledgerEntries.length - 1].month = 1;
  const archived = MC.archiveCore(archiveCore, 24);
  t('年度归档压缩旧事项与账本', archived.matters === 1 && archived.ledgerEntries === 1 &&
    !archiveCore.matters.includes(oldMatter) && archiveCore.archive.supplyHistory.length === 1 &&
    archiveCore.archive.ledgerBySource['test-archive'].count === 1);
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
  t('座位收件箱/注意力规格主官6/3副职6/3内设科员4/2县长书记8/4',
    chiefProfile.inboxSize === 6 && chiefProfile.attention === 3 &&
    deputyProfile.inboxSize === 6 && deputyProfile.attention === 3 &&
    innerProfile.inboxSize === 4 && innerProfile.attention === 2 &&
    staffProfile.inboxSize === 4 && staffProfile.attention === 2 &&
    headProfile.inboxSize >= 7 && headProfile.inboxSize <= 8 && headProfile.attention === 4 &&
    secretaryProfile.inboxSize >= 7 && secretaryProfile.inboxSize <= 8 && secretaryProfile.attention === 4);

  const attState = postState(samplePosts[0][1]);
  const attIns0 = ST.svc.gen.instances(attState).filter(i => !i.briefing);
  const attMajorIns = attIns0.find(i => i.attentionCost === 2);
  const majorRec = MC.resolveInstance(attState, attMajorIns.uid, 0);
  const attIns1 = ST.svc.gen.instances(attState).filter(i => !i.briefing && !i.done);
  const secondMajor = attIns1.find(i => i.attentionCost === 2);
  const blockedPersonal = secondMajor ? MC.resolveInstance(attState, secondMajor.uid, 0) : null;
  const dispIdx = secondMajor ? secondMajor.opts.findIndex(o => o.core2Disposition === 'delegate-deputy') : -1;
  const dispRec = secondMajor ? MC.resolveInstance(attState, secondMajor.uid, dispIdx) : null;
  t('大事亲自办耗2且注意力不足时只能处置',
    !!majorRec && majorRec.attentionCost === 2 && majorRec.attentionRemaining === 1 &&
    !!secondMajor && secondMajor.personalAvailable === false && blockedPersonal === null &&
    !!dispRec && dispRec.disposition === 'delegate-deputy' && dispRec.attentionRemaining === 1 &&
    attState.core2.ledgerEntries.some(e => e.source === 'disposition-delegate-deputy') &&
    attState.core2.consequences.some(c => c.kind === 'disposition-return' && c.status === 'pending'));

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
    for (let i = 0; i < 40 && outcomes.length < 2; i++) {
      const st = {}; MC.init(st); const c = st.core2; c.month = 2; c.seed = 20261218 + i;
      c.ledgers.team = team;
      const m = MC.createMatter(c, { seedId: 'ret-' + action + '-' + i, title: '回报事项',
        body: '等待回报', source: 'test', status: 'monitoring', weight: 2, urgency: 50, impact: 80,
        options: [{ label: '亲自办', strategy: 'robust', effects: { perf: 80 } }] });
      const r = MC.processDispositionReturn(c, m, action);
      if (r && !outcomes.includes(r.outcome)) outcomes.push(r.outcome);
      if (action === 'push-downward' && r && r.outcome === 'downward-dragged-bigger') {
        outcomes.push('grown:' + (m.attentionCost === 2 && m.urgency > 50));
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
      Object.values(comp).reduce((a, b) => a + b, 0) === freshCore.agenda.inboxCount;
    if (comp.dispositionReturn > 0) returnSeen = true;
    MC.handleInboxMonth(freshCore, 'robust');
    if (month < 12) MC.advanceMonth(freshCore, 20261218);
  }
  const freshByMonth = {};
  freshCore.supplyLog.forEach(x => { freshByMonth[x.month] = (freshByMonth[x.month] || 0) + 1; });
  t('新鲜seed每月增量受控且收件箱含处置回报复用',
    compositionOk && returnSeen &&
    Object.keys(freshByMonth).filter(m => Number(m) > 1)
      .every(m => freshByMonth[m] <= chiefProfile.freshSeedCap));

  const emergState = postState(samplePosts[0][1]);
  let emergIns = ST.svc.gen.instances(emergState).filter(i => !i.briefing);
  const emergMajor = emergIns.find(i => i.attentionCost === 2);
  MC.resolveInstance(emergState, emergMajor.uid, 0);
  emergIns = ST.svc.gen.instances(emergState).filter(i => !i.briefing && !i.done);
  const emergOrdinary = emergIns.find(i => i.attentionCost === 1);
  if (emergOrdinary) MC.resolveInstance(emergState, emergOrdinary.uid, 0);
  const emergInterrupt = MC.createInterrupt(emergState.core2,
    { title: '突发测试', body: '必须立即处置。' });
  const emergInstance = ST.svc.gen.instances(emergState)
    .find(i => i.matterId === emergInterrupt.id);
  const emergRec = emergInstance ? MC.resolveInstance(emergState, emergInstance.uid, 0) : null;
  t('突发抢注意力可透支亲自处置',
    !!emergInstance && emergInstance.incident && emergInstance.attentionCost === 2 &&
    emergInstance.personalAvailable && !!emergRec &&
    emergState.core2.agenda.attentionUsed > emergState.core2.agenda.attentionBudget &&
    emergState.core2.agenda.attentionRemaining === 0);

  const ignoreState = {}; MC.init(ignoreState); const ignoreCore = ignoreState.core2;
  ignoreCore.month = 1;
  const ignoreInbox = MC.buildAgenda(ignoreCore);
  MC.advanceMonth(ignoreCore, 20261218);
  t('收件箱未处置跨月自动暂缓并入账排回报',
    ignoreCore.handlingLog.filter(x => x.month === 1 && x.action === 'defer-observe').length ===
      ignoreInbox.length &&
    ignoreCore.ledgerEntries.some(e => e.source === 'disposition-defer-observe') &&
    ignoreCore.consequences.some(c => c.kind === 'disposition-return'));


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
  syncCore.ledgers.risk = 38; syncCore.perfYear = { weighted: 840, weight: 10, items: [] };
  MC.syncAttrs(syncState);
  t('五本账与晋升S口径对齐',
    syncState.attrs.net === 62 && syncState.attrs.sub === 71 && syncState.attrs.rep === 60 &&
    syncState.attrs.risk === 38 && syncState.reviewRisk === 38 &&
    ST.svc.perf.yearScore(syncState, 2030).score === 82);
  const scoreCfg = ST.cfg.score;
  const benchRows = Object.values(scoreCfg.seniorVacancies.benchmarks).flat();
  t('Bz/政绩门槛/高层基准按新核心量级校准',
    scoreCfg.bz.map(x => x.bz).join(',') === '30,55,80,95,110,125' &&
    scoreCfg.formula.polGate[11] === 84 && scoreCfg.formula.riskGate.max === 75 &&
    benchRows.every(r => r.pol >= 60 && r.pol <= 105 && r.perf >= 70 && r.perf <= 88 &&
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
    !ST.svc.promote.qualification(qualState(90, 100)).ok &&
    ST.svc.promote.qualification(qualState(90, 38)).ok);


  const sims = ['robust', 'aggressive', 'harmonious', 'delay'].map(strategy =>
    MC.runMcaTerm(strategy, 20261218, 60));
  t('同种子四策略项目/政绩真实分叉',
    new Set(sims.map(r => r.ledgers.achievement)).size >= 3 &&
    new Set(sims.map(r => r.projects.map(p => p.status + '@' + p.completedMonth).join('|'))).size >= 3);
  t('一任期事项实体与状态分布可追踪',
    sims.every(r => r.matters >= 68 && Object.keys(r.matterStatuses).length >= 2));

  return out;
}

module.exports = { run };
if (require.main === module) {
  const results = run();
  results.forEach(r => console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.error ? ' :: ' + r.error : '')));
  process.exit(results.some(r => !r.ok) ? 1 : 0);
}
