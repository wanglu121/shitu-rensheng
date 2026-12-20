'use strict';
/* 纵向收官核心修复验收（审计1-5）：
 * 1 真实落岗逐席：PP.sysCandidate 裸标题+hats/highConfig/seat/seatNo
 *   → post → office.describe 透传 → profile/playerTeamRole/dual/gaopei
 *   → gen.monthly 供给构成（中央23+高配4+临江+乡镇街道4+秘书长）。
 * 2 处分立案：诱惑暴露 integrity（点数随次数递增）/人事红线/危机
 *   强推事实入队落账，自然激进打法暴露→审查→真处分端到端。
 * 3 审查清账同步扣 core 风险账；无事实审查拉长例行间隔。
 * 4 NPC 单次记账、处置记关系、村干部五类性情可达、object 中文。
 * 5 文本：简报定性档位/标题机关名、诱惑无追责尾巴、泛称改
 *   deptName、未命名硬闸、框架词0。
 * 用法：node _dev/system-adaptation-core-validation.js */
const ST = require('./_loadall')();
const MC = ST.svc.matterCore, PP = ST.svc.postpath, C = ST.cfg.posts;
const PUN = ST.svc.punish, GEN = ST.svc.gen, OFFICE = ST.svc.office;
const SEED = 20261218;
const FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
const ENGLISH_LEAK = /:(appeal|audit|supervision|capacity|standard|oldaccount|order|account|accept|auth|people|resource|direction|rules|personnel|accountability|acceptance)\b|\b(grab|claim|complain|leak|credit|shield|dodge|procedure|shirk|alliance):/;
let failures = [];
function check(cond, label, detail) {
  if (!cond) failures.push(label + (detail ? ' :: ' + detail : ''));
  return cond;
}
function rngFor(tag) { return ST.svc.rng.at(SEED, tag); }
function candidate(entry, band, lv, tag) {
  const s0 = { seed: SEED, post: { band, prov: '临湖省', city: '临湖市', county: '临河县', town: '临河镇' } };
  return PP.sysCandidate(s0, rngFor(tag || (band + lv + entry.title + (entry.seatNo || ''))),
    { band, lv, entry });
}
function stateFor(post, lv, seed) {
  const s = { seed: seed || SEED, lv, date: { y: 2027, m: 3 }, attrs: {},
    cvLog: [], post: JSON.parse(JSON.stringify(post)), entry: { line: post.line } };
  MC.init(s); s.core2.month = 1;
  return s;
}
function resolveAll(s, strategy) {
  for (let guard = 0; guard < 40; guard++) {
    const open = GEN.instances(s).filter(i => !i.done);
    if (!open.length) break;
    const ins = open[0]; let idx = -1;
    if (ins.briefing) idx = 0;
    else if (ins.personalAvailable)
      idx = ins.opts.findIndex(o => o.personal && o.decide === strategy);
    if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition === 'delegate-deputy');
    if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition);
    if (idx < 0) idx = ins.opts.findIndex(o => o.available !== false);
    if (idx < 0 || !GEN.resolve(s, ins.uid, idx)) break;
  }
}
function advance(s) {
  MC.advanceMonth(s.core2, s.seed);
  s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; }
}
function runMonths(s, months, strategy) {
  const stats = { inbox: 0, empty: 0, identity: {}, framework: 0,
    unnamed: 0, english: 0, briefingTitles: [], briefingBodies: [] };
  for (let month = 1; month <= months; month++) {
    GEN.monthly(s);
    const inst = GEN.instances(s);
    const inbox = inst.filter(i => !i.briefing);
    stats.inbox += inbox.length;
    if (!inbox.length) stats.empty++;
    inst.filter(i => i.briefing).forEach(i => {
      stats.briefingTitles.push(i.title); stats.briefingBodies.push(i.body || '');
    });
    (s.core2.matters || []).filter(m => m.inboxMonth === s.core2.month).forEach(m => {
      stats.identity[m.identityClass] = (stats.identity[m.identityClass] || 0) + 1;
      const text = m.title + (m.body || '') + (m.options || []).map(o => o.label).join('');
      if (FRAMEWORK.test(text)) stats.framework++;
      if (/未命名事项|定定方向/.test(text)) stats.unnamed++;
      if (ENGLISH_LEAK.test(m.title)) stats.english++;
    });
    resolveAll(s, strategy || 'robust');
    if (month < months) advance(s);
  }
  return stats;
}
const report = {};

/* ---------- 1a 中央23席逐席真实落岗 ---------- */
const EXPECTED_CENTRAL = ['chairman', 'premier', 'npcChair', 'superv', 'office',
  'vp1', 'vp2', 'vp3', 'vp4', 'org', 'prop', 'united', 'polaff',
  'npcVice', 'npcVice2', 'npcVice3', 'npcVice4', 'supervVice', 'govSecGen',
  'police', 'court', 'proc', 'linjiang'];
const centralEntries = [13, 12, 11].flatMap(lv =>
  C.centralSeats(lv).map(e => ({ e, lv })));
check(centralEntries.length === 23, 'central seats = 23', String(centralEntries.length));
const centralRows = centralEntries.map(({ e, lv }, i) => {
  const cand = candidate(e, e.band, lv, 'central-' + i);
  const s = stateFor(cand, lv);
  const desc = OFFICE.describe(s);
  const prof = MC.profileForState(s);
  const role = MC.playerTeamRole(prof);
  const dual = MC.dualIdentityFor(prof);
  const gaopei = MC.gaopeiFor(prof);
  const expected = EXPECTED_CENTRAL[i];
  check(role === expected, 'central role ' + i + ' ' + cand.deptName + cand.title,
    'got ' + role + ' want ' + expected);
  check(desc.seat === (cand.seat || null) && desc.seatNo === (cand.seatNo || null) &&
    JSON.stringify(desc.hats) === JSON.stringify(cand.hats || []) &&
    JSON.stringify(desc.areas) === JSON.stringify(cand.areas || []) &&
    JSON.stringify(desc.highConfig) === JSON.stringify(cand.highConfig || null),
    'describe透传 ' + expected);
  if (expected === 'chairman' || expected === 'premier')
    check(!dual && !gaopei, expected + ' 无dual/gaopei');
  else if (expected === 'linjiang')
    check(!dual && gaopei && gaopei.key === 'centralLinjiang', 'linjiang gaopei');
  else check(!!dual, expected + ' dual存在');
  const stats = runMonths(s, 3, 'robust');
  check(stats.inbox > 0 && stats.empty === 0, expected + ' 供给非空', JSON.stringify(stats));
  check(stats.framework === 0 && stats.unnamed === 0 && stats.english === 0,
    expected + ' 文本干净', JSON.stringify(stats));
  const team = s.core2.team;
  check(team && team.band === 'central' && team.members.length === 23 &&
    team.playerRole === expected &&
    team.members.filter(m => m.isPlayer).length === 1 &&
    team.members.filter(m => m.isPlayer)[0].role === expected,
    expected + ' 中央名册23/playerRole',
    team ? team.band + '/' + team.members.length + '/' + team.playerRole : 'no team');
  return { role, title: prof.title, inbox: stats.inbox, identity: stats.identity,
    briefing: stats.briefingTitles[0] };
});
report.central = { seats: centralRows.length,
  rolesOk: centralRows.filter((r, i) => r.role === EXPECTED_CENTRAL[i]).length,
  rows: centralRows };

/* ---------- 1b 高配4席 + 临江构成 ---------- */
const gaopeiRows = [];
['city', 'province'].forEach(band => {
  const lv = C.GRADE_SPEC.BAND_LEAD[band] - 1;
  C.sysPosts(band, lv).filter(e => e.highConfig).forEach(e => {
    const cand = candidate(e, band, lv, 'gaopei-' + band + e.highConfig.seat);
    const s = stateFor(cand, lv);
    const desc = OFFICE.describe(s);
    const prof = MC.profileForState(s);
    const role = MC.playerTeamRole(prof);
    const gaopei = MC.gaopeiFor(prof);
    const wantRole = e.highConfig.seat === 'standing' ? 'gaopeiStanding' : 'gaopeiVice';
    const wantKey = (band === 'city' ? 'city' : 'prov') +
      (e.highConfig.seat === 'standing' ? 'Standing' : 'Vice') +
      (e.highConfig.localBand === 'county' ? 'County' : 'City');
    check(role === wantRole, 'gaopei role ' + cand.deptName, role + ' want ' + wantRole);
    check(gaopei && gaopei.key === wantKey, 'gaopei key ' + cand.deptName,
      gaopei && gaopei.key);
    check(desc.highConfig && desc.highConfig.localBand === e.highConfig.localBand,
      'describe highConfig透传 ' + cand.deptName);
    check(prof.title.includes(cand.deptName.replace(/委$/, '委书记')) ||
      prof.title.includes('兼'), 'gaopei 标题含真实下级 ' + prof.title);
    check(!MC.dualIdentityFor(prof), 'gaopei 不套条线dual ' + prof.title);
    const stats = runMonths(s, 3, 'robust');
    check(stats.inbox > 0 && stats.empty === 0, 'gaopei 供给 ' + prof.title);
    check((stats.identity.team || 0) > 0 && (stats.identity.line || 0) > 0,
      'gaopei 上下构成 ' + prof.title, JSON.stringify(stats.identity));
    check(s.core2.team && s.core2.team.band === band &&
      s.core2.team.playerRole === wantRole, 'gaopei 上级班子 ' + prof.title);
    gaopeiRows.push({ title: prof.title, role, key: gaopei && gaopei.key,
      place: prof.place, identity: stats.identity, briefing: stats.briefingTitles[0] });
  });
});
check(gaopeiRows.length === 4, 'gaopei 4席', String(gaopeiRows.length));
report.gaopei = gaopeiRows;

/* ---------- 1c 乡镇街道4席 + 秘书长 ---------- */
function findEntry(band, lv, pred) {
  return C.sysPosts(band, lv).filter(pred)[0];
}
const townStreetCases = [
  { label: '镇纪委书记', band: 'town', lv: 3, want: 'superv',
    entry: findEntry('town', 3, e => e.sys === 'disc') },
  { label: '派出所所长', band: 'town', lv: 3, want: 'police',
    entry: findEntry('town', 3, e => e.sys === 'police') },
  { label: '街道纪工委书记', band: 'county', lv: 3, want: 'superv',
    entry: findEntry('county', 3, e => /纪工委书记/.test(e.title)) },
  { label: '街道民大工委主任', band: 'county', lv: 3, want: 'npc',
    entry: findEntry('county', 3, e => /民大工委主任/.test(e.title)) }
];
report.townStreet = townStreetCases.map(c => {
  check(!!c.entry, c.label + ' entry存在');
  const cand = candidate(c.entry, c.band, c.lv, c.label);
  const s = stateFor(cand, c.lv);
  const prof = MC.profileForState(s);
  const role = MC.playerTeamRole(prof);
  check(role === c.want, c.label + ' role', role + ' want ' + c.want);
  check(prof.seat !== 'territorial-chief', c.label + ' 非属地主官seat', prof.seat);
  check(!!MC.dualIdentityFor(prof), c.label + ' dual存在');
  const stats = runMonths(s, 3, 'robust');
  check(stats.inbox > 0 && stats.empty === 0, c.label + ' 供给非空');
  return { label: c.label, title: prof.title, role, seat: prof.seat,
    inbox: stats.inbox, identity: stats.identity };
});
const secGenCases = [
  { label: '市委秘书长', band: 'city', lv: 7, want: 'secGen',
    entry: findEntry('city', 7, e => e.title === '秘书长') },
  { label: '省委秘书长', band: 'province', lv: 9, want: 'secGen',
    entry: findEntry('province', 9, e => e.title === '秘书长') },
  { label: '副秘书长兼办公室主任', band: 'city', lv: 6, want: 'office',
    entry: findEntry('city', 6, e => /副秘书长兼办公室主任/.test(e.title)) },
  { label: '副秘书长兼办公厅主任', band: 'province', lv: 8, want: 'office',
    entry: findEntry('province', 8, e => /副秘书长兼办公厅主任/.test(e.title)) }
];
report.secGen = secGenCases.map(c => {
  check(!!c.entry, c.label + ' entry存在');
  const cand = candidate(c.entry, c.band, c.lv, c.label);
  const s = stateFor(cand, c.lv);
  const prof = MC.profileForState(s);
  const role = MC.playerTeamRole(prof);
  check(role === c.want, c.label + ' role', role + ' want ' + c.want);
  const stats = runMonths(s, 2, 'robust');
  check(stats.inbox > 0, c.label + ' 供给非空');
  return { label: c.label, title: prof.title, role, inbox: stats.inbox };
});

/* ---------- 2 处分立案端到端（自然激进打法） ---------- */
function countySecState(seed) {
  return stateFor({ line: 'party-lead', band: 'county', kind: 'chief',
    scope: 'committee', sys: 'party', title: '县委书记', deptName: '临河县委',
    county: '临河县', city: '临湖市', prov: '临湖省' }, 6, seed);
}
const disciplineRuns = [SEED, 7, 42].map(seed => {
  const s = countySecState(seed);
  let reviews = 0, exposures = 0;
  for (let month = 1; month <= 60 && !s.over; month++) {
    GEN.monthly(s);
    /* 多次接受诱惑的玩家：非条线诱惑/人事事项优先亲自激进定案，
     * 其余事项再按激进打法处置。 */
    for (let guard = 0; guard < 10; guard++) {
      const inst = GEN.instances(s).filter(i => !i.done && i.personalAvailable);
      const target = inst.find(i => {
        const m = s.core2.matters.find(x => x.id === i.matterId);
        return m && m.nonLine && (m.nonLine.category === 'temptation' ||
          m.nonLine.category === 'personnel' || m.nonLine.category === 'crisis');
      });
      if (!target) break;
      const idx = target.opts.findIndex(o => o.personal && o.decide === 'aggressive');
      if (idx < 0 || !GEN.resolve(s, target.uid, idx)) break;
    }
    resolveAll(s, 'aggressive');
    advance(s);
    MC.syncAttrs(s);
    const pending = PUN.pendingEvidence(s);
    exposures = (s.disciplineEvidence || [])
      .filter(e => e.nature === 'integrity').length;
    if (pending.length && !s.pendingReview) {
      s.pendingReview = PUN.makeReview(s);
      if (s.pendingReview) { PUN.resolveReview(s, 'partial'); reviews++; }
    }
  }
  return { seed, accepted: s.core2.temptationAccepted || 0,
    integrityFacts: (s.disciplineEvidence || []).filter(e => e.nature === 'integrity')
      .map(e => e.points),
    styleFacts: (s.disciplineEvidence || []).filter(e => e.nature === 'style').length,
    dutyFacts: (s.disciplineEvidence || []).filter(e => e.nature === 'duty').length,
    reviews, punish: (s.punish || []).map(p => p.key || p.name || p),
    queuedLeft: (s.core2.pendingDisciplineFacts || []).length };
});
report.disciplineNatural = disciplineRuns;
const totalPunish = disciplineRuns.reduce((n, r) => n + r.punish.length, 0);
const totalIntegrity = disciplineRuns.reduce((n, r) => n + r.integrityFacts.length, 0);
check(totalIntegrity > 0, '诱惑暴露生成integrity事实', JSON.stringify(disciplineRuns));
check(totalPunish > 0, '自然激进打法产生真处分', JSON.stringify(disciplineRuns));
check(disciplineRuns.every(r => r.queuedLeft === 0), '事实队列全部落账');

/* 确定性单元：人事红线/危机强推/诱惑点数递增 */
(function () {
  const s = countySecState(SEED);
  const prof = MC.profileForState(s);
  GEN.monthly(s);
  const core = s.core2;
  function forceNonLine(category, kindWanted) {
    for (let i = 0; i < 40; i++) {
      core.nonLineLastMonth = 0;
      core.matters = core.matters.filter(m => !m.nonLine);
      const m = MC.createNonLineMatter(core, prof, 'team', category);
      if (m && (!kindWanted || m.nonLine.kind === kindWanted)) return m;
      core.month++;
    }
    return null;
  }
  const pers = forceNonLine('personnel', 'candidate');
  check(!!pers, '人事candidate事项可构造');
  if (pers) {
    const opt = pers.options.find(o => o.strategy === 'aggressive');
    MC.afterChannelResolve(core, pers, opt);
  }
  const crisis = forceNonLine('crisis', null);
  check(!!crisis, '危机事项可构造');
  if (crisis) {
    const opt = crisis.options.find(o => o.strategy === 'aggressive');
    MC.afterChannelResolve(core, crisis, opt);
  }
  check(core.pendingDisciplineFacts.some(f => f.nature === 'style' && f.points === 10),
    '人事红线style事实入队', JSON.stringify(core.pendingDisciplineFacts));
  check(core.pendingDisciplineFacts.some(f => f.nature === 'duty' && f.points === 6),
    '危机强推duty事实入队', JSON.stringify(core.pendingDisciplineFacts));
  const flushed = MC.flushDisciplineFacts(s);
  check(flushed >= 2 && PUN.pendingEvidence(s).length >= 2,
    'flush落账pendingEvidence', flushed + '/' + PUN.pendingEvidence(s).length);
  check(MC.flushDisciplineFacts(s) === 0, 'flush幂等');
  /* 诱惑暴露点数随次数递增：直接排后果并推进 */
  for (let i = 0; i < 20; i++) {
    [1, 2, 4].forEach(n => {
      if (!(s.disciplineEvidence || []).some(e => e.uid.includes('unit-tempt-' + n + '-')))
        MC.scheduleConsequence(core, { originMatterId: 'unit-tempt-' + n + '-try' + i,
          kind: 'temptation-exposure', dueMonth: core.month,
          payload: { nonLineExposure: { matterId: 'unit-tempt-' + n + '-try' + i,
            title: '围猎测试' + n, acceptedCount: n } } });
    });
    MC.processConsequences(core, prof);
    MC.flushDisciplineFacts(s);
    if ((s.disciplineEvidence || []).filter(e => /unit-tempt/.test(e.uid)).length >= 3) break;
    core.month++;
  }
  const pts = [1, 2, 4].map(n => {
    const f = (s.disciplineEvidence || []).find(e => e.uid.includes('unit-tempt-' + n + '-'));
    return f && f.points;
  });
  check(pts[0] === 10 && pts[1] === 13 && pts[2] === 19,
    '诱惑点数随次数递增10/13/19', JSON.stringify(pts));
  report.disciplineUnit = { flushed, temptationPoints: pts };
})();

/* ---------- 3 审查清账 + 无事间隔 ---------- */
(function () {
  const s = countySecState(SEED);
  GEN.monthly(s); resolveAll(s, 'robust');
  const core = s.core2;
  core.ledgers.risk = 80; s.attrs.risk = 80; s.reviewRisk = 80;
  core.lastSyncedReviewRisk = 80;
  PUN.recordEvidence(s, { nature: 'style', points: 10, proven: true,
    mitigable: false }, 'fact:unit-clear', '违规用人测试事实');
  s.pendingReview = PUN.makeReview(s);
  const before = core.ledgers.risk;
  const res = PUN.resolveReview(s, 'partial');
  check(res && res.outcome !== 'none', '审查出真处分', JSON.stringify(res));
  check(core.ledgers.risk < before, '清账扣core风险账',
    before + '->' + core.ledgers.risk);
  const cleared = core.ledgers.risk;
  MC.syncAttrs(s);
  check(Math.abs(s.attrs.risk - Math.max(cleared, PUN.riskFloor(s))) < 0.11 &&
    s.attrs.risk < before, 'syncAttrs不清账回弹', s.attrs.risk + ' vs ' + cleared);
  /* 无事实审查：拉长例行间隔，新事实仍可触发 */
  const s2 = countySecState(7);
  GEN.monthly(s2); resolveAll(s2, 'robust');
  s2.core2.ledgers.risk = 85; s2.attrs.risk = 85; s2.reviewRisk = 85;
  s2.pendingReview = PUN.makeReview(s2);
  const res2 = PUN.resolveReview(s2, 'partial');
  check(res2 && res2.outcome === 'none', '无事实审查通过');
  const gap = (s2._lastReviewAt.y - s2.date.y) * 12 + (s2._lastReviewAt.m - s2.date.m);
  check(gap === 12, '无事审查保底计时推后12月', 'gap=' + gap);
  check(s2.core2.ledgers.risk < 85, '无事审查清账扣core', String(s2.core2.ledgers.risk));
  PUN.recordEvidence(s2, { nature: 'integrity', points: 13, proven: true,
    mitigable: false }, 'fact:unit-new', '新廉政事实');
  check(PUN.pendingEvidence(s2).length === 1 && !!PUN.makeReview(s2),
    '新事实不受冷却影响可审查');
  report.reviewClear = { before, cleared, attrsAfterSync: s.attrs.risk,
    noFactGapMonths: gap };
})();

/* ---------- 4 NPC单次记账/处置/村干部性情/object中文 ---------- */
(function () {
  const s = stateFor({ line: 'gov', band: 'town', kind: 'chief',
    scope: 'territorial', sys: 'party', title: '镇委书记', deptName: '临河镇委员会',
    territorial: true, platformType: 'township', town: '临河镇', county: '临河县' }, 4);
  const prof = MC.profileForState(s);
  const roster = MC.grassrootsCadresFor(s.core2, prof);
  const natures = [...new Set(roster.cadres.map(c => MC.cadreNatureOf(c)))];
  const allNatures = ['能人治村、说话管用','老书记威望高、宗族影响大','年轻书记干劲足、经验浅',
    '群众基础好、账目经得起查','账目不清、群众有反映','派系对立、两边都不服',
    '项目配合积极、要政策要资金','守摊子、怕担责','调解能力强、信访压得住',
    '考核年年靠后、班子不齐'].map(t => MC.cadreNatureOf({ trait: t }));
  check(JSON.stringify([...new Set(allNatures)].sort()) ===
    JSON.stringify(['守程序','抢政绩','护下属','争资金','避责任'].sort()),
    '村干部trait映射五类性情', JSON.stringify(allNatures));
  check(roster.cadres.every(c => c.nature), '新干部带nature字段');
  /* NPC事项单次记账：找 stateDriven.npc 事项亲自robust/处置各验一次 */
  let npcChecked = 0, disposeChecked = 0;
  for (let month = 1; month <= 24 && (npcChecked < 1 || disposeChecked < 1); month++) {
    GEN.monthly(s);
    const inst = GEN.instances(s);
    const npcInst = inst.find(i => {
      const m = s.core2.matters.find(x => x.id === i.matterId);
      return m && m.stateDriven && m.stateDriven.npc && m.stateDriven.npc.role;
    });
    if (npcInst && s.core2.team) {
      const m = s.core2.matters.find(x => x.id === npcInst.matterId);
      const member = s.core2.team.members.find(x => x.role === m.stateDriven.npc.role);
      const beforeRel = member.relation;
      const personal = npcInst.opts.findIndex(o => o.personal && o.decide === 'robust');
      /* 处置用压给下级（-2）：交办+1在关系>=18时按边际递减规则
       * 本就不动，压办的负向记账可观测。 */
      let disp = npcInst.opts.findIndex(o => o.core2Disposition === 'push-downward');
      if (disp < 0) disp = npcInst.opts.findIndex(o => o.core2Disposition);
      if (npcChecked < 1 && npcInst.personalAvailable && personal >= 0) {
        GEN.resolve(s, npcInst.uid, personal);
        /* 残余2边际递减后：单次记账量 = relationDelta(before, +2)。 */
        check(Math.abs(member.relation - beforeRel -
          MC.relationDelta(beforeRel, 2)) < 0.01, 'NPC亲自robust单次记账(递减)',
          beforeRel + '->' + member.relation);
        npcChecked++;
      } else if (disposeChecked < 1 && disp >= 0) {
        const rr = GEN.resolve(s, npcInst.uid, disp);
        if (!rr) { resolveAll(s, 'robust'); advance(s); continue; }
        const memberAfter = s.core2.team.members
          .find(x => x.role === m.stateDriven.npc.role);
        const d = memberAfter.relation - beforeRel;
        check(d !== 0 && Math.abs(d) <= 2, 'NPC处置也记关系(交办幅度)',
          beforeRel + '->' + memberAfter.relation);
        disposeChecked++;
      }
    }
    resolveAll(s, 'robust');
    advance(s);
  }
  check(npcChecked === 1, 'NPC单次记账样本命中');
  check(disposeChecked === 1, 'NPC处置记关系样本命中');
  check(MC.cleanObjectText('grab:account') === '抢盘子' &&
    MC.cleanObjectText('claim:appeal') === '揽活' &&
    MC.cleanObjectText('leak') === '放风', 'object英文action/form改中文');
  const unnamed = MC.createMatter(s.core2, { title: '未命名事项',
    context: { object: 'grab:account' }, options: [] });
  check(unnamed.title !== '未命名事项' && !ENGLISH_LEAK.test(unnamed.title),
    '未命名事项硬闸', unnamed.title);
  report.npc = { naturesInRoster: natures, npcChecked, disposeChecked,
    unnamedTitle: unnamed.title };
})();

/* ---------- 5 文本：简报/诱惑尾巴/泛称 ---------- */
(function () {
  const s = countySecState(SEED);
  const stats = runMonths(s, 6, 'robust');
  check(stats.briefingTitles.every(t => /运行简报$/.test(t) && t.length > 6),
    '简报标题带机关名', JSON.stringify(stats.briefingTitles));
  check(stats.briefingBodies.every(b => !/上级信任\d|班子\d|口碑\d|风险账\d/.test(b)),
    '简报无裸账本数值', stats.briefingBodies[0]);
  check(stats.framework === 0, '框架词0');
  /* 诱惑多轮无追责尾巴 + dept-chief泛称 */
  const s2 = stateFor({ line: 'civil', band: 'county', kind: 'chief',
    scope: 'department', sys: 'gov', title: '局长', deptName: '临河县民政局',
    county: '临河县' }, 5);
  const prof2 = MC.profileForState(s2);
  GEN.monthly(s2);
  let temptationLabels = [], genericHits = 0;
  for (let i = 0; i < 6; i++) {
    s2.core2.nonLineLastMonth = 0;
    s2.core2.matters = s2.core2.matters.filter(m => !m.nonLine);
    const m = MC.createNonLineMatter(s2.core2, prof2, 'line', 'temptation');
    if (m) {
      temptationLabels.push(...m.options.map(o => o.label));
      if (/局机关|中央机关/.test(m.title + m.body)) genericHits++;
    }
    s2.core2.month++;
    const p = MC.createNonLineMatter(s2.core2, prof2, 'line', 'personnel');
    if (p && /局机关|中央机关/.test(p.title + p.body)) genericHits++;
    s2.core2.month++;
  }
  check(temptationLabels.length > 0 &&
    !temptationLabels.some(l => /通报追责|追究失职责任/.test(l)),
    '诱惑选项无追责尾巴', JSON.stringify(temptationLabels.slice(0, 4)));
  check(genericHits === 0, 'dept-chief用真实deptName无泛称', 'hits=' + genericHits);
  report.text = { briefingTitles: stats.briefingTitles.slice(0, 2),
    briefingBodySample: stats.briefingBodies[0],
    temptationSample: temptationLabels.slice(0, 2), genericHits };
})();

report.failures = failures;
report.pass = failures.length === 0;
console.log(JSON.stringify(report, null, 1));
if (failures.length) { console.error('FAILURES:\n' + failures.join('\n')); process.exit(1); }
