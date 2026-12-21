'use strict';
/* 审计残余 1/2/4/6/7/9 验收（2026-12-20 wang 定）：
 * 1 state 跨座位同题率 + 层级尺度；2 关系饱和递减/衰减；
 * 4 政绩负下限；6 首月适应供给（2026-12-21 改：适应1-2件+真实事项）；7 会议票型；9 退役回放
 * （9 的完整断言在 save-validation-test.js，此处只查 byUid）。
 * 用法：node _dev/residual-124679-validation.js */
const ST = require('./_loadall')();
const MC = ST.svc.matterCore;
const FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
let failures = [];
function check(cond, label, detail) {
  if (!cond) failures.push(label + (detail ? ' :: ' + detail : ''));
  return cond;
}
function freshCore(month) {
  const s = { seed: 20261218, date: { y: 2027, m: month || 1 }, attrs: {}, cvLog: [] };
  MC.init(s);
  s.core2.month = month || 1;
  return s.core2;
}
const out = {};

/* ---- 1 跨座位同题率：同状态（债务到期+指标触线+汛期）喂 8 座位 ---- */
(function () {
  const seats = [
    { label: '县财政局长', input: { line: 'fin', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' } },
    { label: '县民政局长', input: { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' } },
    { label: '市财政局长', input: { line: 'fin', band: 'city', kind: 'chief', scope: 'department', sys: 'gov' } },
    { label: '省财政厅长', input: { line: 'fin', band: 'province', kind: 'chief', scope: 'department', sys: 'gov' } },
    { label: '县委书记', input: { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' } },
    { label: '县长', input: { line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov', title: '县长' } },
    { label: '市财政副局长', input: { line: 'fin', band: 'city', kind: 'deputy', scope: 'department', sys: 'gov' } },
    { label: '县财政科员', input: { line: 'fin', band: 'county', kind: 'clerk', scope: 'staff', sys: 'gov' } }
  ];
  const perSeat = seats.map(function (seat) {
    const core = freshCore(6);
    core.ledgers.rep = 28; core.ledgers.trust = 30; core.ledgers.risk = 66;
    const profile = MC.seatProfileFor(seat.input);
    core.seatProfileId = profile.id; core.seatProfile = profile;
    MC.ensureLineProjects(core, profile);
    MC.stateCandidates(core, profile, null, null);
    (core.stateDriven.debts || []).forEach(function (d) { d.dueMonth = 6; });
    const cands = MC.stateCandidates(core, profile, null, null)
      .filter(function (c) { return c.trigger !== 'npc-action'; });
    return { label: seat.label, profile: profile, cands: cands,
      sigs: cands.map(function (c) {
        return c.title + '|' + c.options.map(function (o) { return o.label; }).join('|');
      }) };
  });
  let pairs = 0, dup = 0; const dupSamples = [];
  for (let i = 0; i < perSeat.length; i++)
    for (let j = i + 1; j < perSeat.length; j++)
      perSeat[i].sigs.forEach(function (sig) {
        pairs++;
        if (perSeat[j].sigs.indexOf(sig) >= 0) { dup++;
          dupSamples.push(perSeat[i].label + ' = ' + perSeat[j].label + ' :: ' + sig.slice(0, 90)); }
      });
  const framework = perSeat.reduce(function (n, x) {
    return n + x.cands.filter(function (c) {
      return FRAMEWORK.test(c.title + c.body + c.options.map(o => o.label).join(''));
    }).length;
  }, 0);
  const debtSeats = perSeat.map(function (x) {
    const d = x.cands.filter(c => c.trigger === 'debt-due')[0];
    return { seat: x.label, debt: d ? d.title + ' :: ' + d.options[0].label : null };
  });
  out.crossSeat = { seats: perSeat.map(x => x.label + ':' + x.cands.length),
    pairs: pairs, exactDuplicates: dup,
    sameTopicRate: pairs ? Math.round(dup / pairs * 1000) / 10 + '%' : 'n/a',
    framework: framework, dupSamples: dupSamples, debtSamples: debtSeats };
  check(dup === 0, 'state跨座位同题(标题+选项全同)为0', dup + '/' + pairs);
  check(framework === 0, 'state候选框架词0', String(framework));
  check(debtSeats.filter(d => d.debt).length >= 4, '债务候选多座位可达');
})();

/* ---- 2 关系饱和 ---- */
(function () {
  const core = freshCore(2);
  const profile = MC.seatProfileFor({ line: 'party-lead', band: 'county',
    kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' });
  core.seatProfileId = profile.id; core.seatProfile = profile;
  const team = MC.ensureTeam(core, profile);
  const members = team.members.filter(m => !m.isPlayer);
  members[0].relation = 10; members[1].relation = 30;
  for (let i = 0; i < 30; i++) {
    MC.adjustRelation(core, members[0].role, 3, 'test');
    MC.adjustRelation(core, members[1].role, 3, 'test');
  }
  const r0 = members[0].relation, r1 = members[1].relation;
  /* 月度衰减：顶格附近衰减更快 */
  members[2].relation = 45; members[3].relation = 20;
  core.month = 3; team.lastDecayMonth = 0;
  MC.ensureLeadershipSupply(core, profile);
  out.relation = { after30xPlus3: [r0, r1],
    decay: [members[2].relation, members[3].relation],
    deltaAt45: MC.relationDelta(45, 3), deltaAt0: MC.relationDelta(0, 3) };
  check(r0 < 50 && r1 < 50, '30次+3不顶格', r0 + '/' + r1);
  check(r1 > r0, '顶格后仍有区分(先行者领先)', r0 + '/' + r1);
  check(members[2].relation === 42, '高位衰减3/月', String(members[2].relation));
  check(members[3].relation === 19, '中位衰减1/月', String(members[3].relation));
})();

/* ---- 4 政绩负下限 ---- */
(function () {
  const core = freshCore(2);
  core.ledgers.achievement = 5;
  const r = MC.applyLedger(core, { source: 'test-clawback', reason: '烂尾清算测试',
    achievement: { amount: -40, kind: 'project-failed-clawback', projectId: 'x' } });
  out.achievementFloor = { after: core.ledgers.achievement,
    applied: r.entry.achievement.amount, requested: r.entry.achievement.requested,
    floored: r.entry.achievement.floored };
  check(core.ledgers.achievement === MC.ACHIEVEMENT_FLOOR, '政绩地板-10');
  check(r.entry.achievement.amount === -15 && r.entry.achievement.floored,
    '扣回截断且记requested');
  const r2 = MC.applyLedger(core, { source: 'test-gain', reason: '核验入账测试',
    achievement: { amount: 20, kind: 'long-term-verified', projectId: 'x' } });
  check(core.ledgers.achievement === 10, '地板后正入账正常', String(core.ledgers.achievement));
  check(core.pendingPromotionPol.every(x => x.amount >= -15),
    '晋升同步队列只记实际扣回');
})();

/* ---- 6 首月适应供给（2026-12-21 改：适应1-2件+真实事项） ---- */
(function () {
  const seats = [
    { label: '县委书记', input: { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' } },
    { label: '县民政局长', input: { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' } },
    { label: '市财政局长', input: { line: 'fin', band: 'city', kind: 'chief', scope: 'department', sys: 'gov' } },
    { label: '县财政科员', input: { line: 'fin', band: 'county', kind: 'clerk', scope: 'staff', sys: 'gov' } }
  ];
  out.firstMonth = seats.map(function (seat) {
    const core = freshCore(1);
    const profile = MC.seatProfileFor(seat.input);
    const agenda = MC.buildAgenda(core, profile);
    const adaptN = agenda.filter(m => m.channel === 'adaptation').length;
    const framework = agenda.filter(m =>
      FRAMEWORK.test(m.title + m.body)).length;
    check(adaptN >= 1 && adaptN <= 2 &&
      agenda.some(m => m.channel !== 'adaptation'),
      seat.label + '首月适应1-2件+真实事项',
      agenda.map(m => m.channel + ':' + m.title).join(';'));
    check(agenda.length === (profile.inboxSize || 6),
      seat.label + '首月收件箱装满', agenda.length + '/' + profile.inboxSize);
    check(framework === 0, seat.label + '首月框架词0');
    return { seat: seat.label, inbox: agenda.length,
      titles: agenda.map(m => m.title) };
  });
  /* 次月恢复正常供给（非适应事项进入） */
  const core = freshCore(1);
  const profile = MC.seatProfileFor(seats[1].input);
  MC.buildAgenda(core, profile);
  MC.handleInboxMonth(core, 'robust', null);
  MC.advanceMonth(core, 20261218);
  const agenda2 = MC.buildAgenda(core, profile);
  out.secondMonth = agenda2.map(m => m.channel || m.inboxSourceKind);
  check(agenda2.some(m => m.channel !== 'adaptation'), '次月恢复正常供给',
    out.secondMonth.join(','));
})();

/* ---- 7 会议票型 ---- */
(function () {
  const core = freshCore(2);
  const profile = MC.seatProfileFor({ line: 'party-lead', band: 'county',
    kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' });
  core.seatProfileId = profile.id; core.seatProfile = profile;
  let meeting = null;
  for (let month = 2; month <= 8 && !meeting; month++) {
    core.month = month; core.agenda = null;
    const agenda = MC.buildAgenda(core, profile);
    meeting = agenda.filter(m => m.meeting && m.meeting.topic)[0] || null;
    if (!meeting) { MC.handleInboxMonth(core, 'robust', null); MC.advanceMonth(core, 20261218); }
  }
  check(!!meeting, '班子会议事项可达');
  if (meeting) {
    const option = MC.optionsForMatter(meeting)
      .filter(o => o.strategy === 'robust')[0];
    MC.resolveMatter(core, meeting, option);
    const votes = meeting.meeting.votes || [];
    out.meeting = { name: meeting.meeting.name, result: meeting.meeting.result,
      votes: votes.length, text: MC.meetingVoteText(votes).slice(0, 160) };
    check(votes.length >= 5, '逐成员票向齐全', String(votes.length));
    check(votes.every(v => v.title && v.name && v.position), '票向含职务姓名方向');
    check(/赞成|反对|缓议/.test(MC.meetingVoteText(votes)), '票向文本可读');
  }
})();

/* ---- 9 退役回放 byUid ---- */
(function () {
  const s = { seed: 1, date: { y: 2027, m: 1 }, attrs: {}, cvLog: [],
    monthEvents: { items: [{ uid: 'core2:matter-1', tplId: 'core2.x', matterId: 'matter-1' }],
      done: [{ uid: 'core2:matter-1', tplId: 'gov.C4.b', title: '原报送记录',
        text: '事后核对原答复', tier: 'good', decide: 'tradeoff' }] } };
  MC.init(s);
  const ev = MC.byUid(s, 'core2:matter-1');
  out.retiredReplay = ev && { title: ev.title, opts: ev.opts.length };
  check(ev && ev.title === '原报送记录' && ev.opts.length === 0,
    '退役模板按done回放且不可重办');
})();

out.failures = failures;
out.pass = failures.length === 0;
console.log(JSON.stringify(out, null, 1));
if (failures.length) { console.error('FAILURES:\n' + failures.join('\n')); process.exit(1); }
