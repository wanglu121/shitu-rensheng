'use strict';
/* 纵向组织玩法回归（2026-12-24 wang 定：任命走会议议题，
 * 不另开事件外壳）：组织权八档分层；有表决权座位（班子正职/
 * 部门主官）空缺入议程队列挂进当月会议表决、无独立组织事件
 * 卡，部门主官无会议供给则低频召开局长办公会；无表决权座位
 * 保留推荐/建议/方案/意见事项；同一空缺只走一条路；任命写回
 * 一方、半年核验进政绩不刷绩效、缓议保留空缺再考察。 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore;
let checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.strictEqual(a, b, msg); checks++; }

/* 组织权分层 */
const tierCases = [
  ['staff', { line: 'mca', band: 'county', kind: 'staff', scope: 'department', sys: 'gov', title: '科员' }],
  ['inner', { line: 'mca', band: 'city', kind: 'inner', scope: 'department', sys: 'gov', title: '科长' }],
  ['dept-deputy', { line: 'mca', band: 'county', kind: 'deputy', scope: 'department', sys: 'gov', title: '副局长' }],
  ['dept-chief', { line: 'fin', band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title: '局长' }],
  ['org-minister', { line: 'org', band: 'county', kind: 'chief', scope: 'department', sys: 'party', title: '组织部部长', standing: true }],
  ['discipline', { line: 'superv', band: 'county', kind: 'chief', scope: 'department', sys: 'disc', title: '纪委书记', standing: true }],
  ['local-deputy', { line: 'gov', band: 'county', kind: 'deputy', scope: 'government', sys: 'gov', title: '副县长' }],
  ['chief', { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' }]
];
tierCases.forEach(function ([tier, input]) {
  eq(MC.orgPowerFor(MC.seatProfileFor(input)).tier, tier, '组织权分层 ' + tier);
});

function runSeat(profile, months, strategy) {
  const core = MC.init({}); core.seed = 42; core.playerName = '测试玩家';
  let orgSeen = 0, maxInbox = 0, orgEventCards = 0, orgAgenda = 0;
  for (let m = 1; m <= months; m++) {
    core.month = m; core.agenda = null;
    const agenda = MC.buildAgenda(core, profile);
    maxInbox = Math.max(maxInbox, agenda.length);
    orgSeen += agenda.filter(x => x.org).length;
    orgAgenda += agenda.filter(x => x.org && MC.isMeetingMatter(x)).length;
    orgEventCards += agenda.filter(x => x.org && !MC.isMeetingMatter(x)).length;
    MC.handleInboxMonth(core, strategy || 'robust');
    MC.advanceMonth(core, 42);
  }
  return { core, orgSeen, maxInbox, orgEventCards, orgAgenda };
}

/* 主官闭环：空缺低频、占会议格不超箱、表决任命、半年核验 */
{
  const prof = MC.seatProfileFor('county-party-secretary');
  const { core, orgSeen, maxInbox, orgEventCards, orgAgenda } =
    runSeat(prof, 36, 'robust');
  ok(orgSeen >= 2 && orgSeen <= 6, '主官36月人事议题低频触发，实际 ' + orgSeen);
  eq(orgEventCards, 0, '主官无独立组织事件卡，人事只走会议议题');
  eq(orgAgenda, orgSeen, '主官人事议题全部挂在会议事项里');
  eq(maxInbox, prof.inboxSize, '组织件占格不超箱');
  ok(core.org.appointments.length >= 1, '常委会表决产生任命');
  const appt = core.org.appointments[0];
  ok(appt.lineId && appt.name && appt.via, '任命带 lineId/姓名/来源');
  ok(appt.verified, '任命半年后已核验');
  ok(core.achievementLedger.some(e => e.kind === 'long-term-verified'),
    '任命质量进政绩长期账');
  ok(!core.perfYear.items.some(i => /人选提名/.test(i.label || '')),
    '任命议题不刷当年绩效');
  ok(core.org.log.some(l => /落选/.test(l.outcome)), '落选去向写账');
}

/* 缓议保留空缺：delay 后 pending 保留、再考察触发 */
{
  const prof = MC.seatProfileFor('county-party-secretary');
  const core = MC.init({}); core.seed = 9; core.playerName = '测试玩家';
  core.org.nextDueMonth = 1;
  /* 人事链门控（链条会议机制批）：空缺先酝酿、再考察，考察完成才
   * 入队上会，当月不出议题属设计内。逐月推进直到议题出现（上限 6
   * 个月安全阀），再断言挂接形态。 */
  let orgMatter = null;
  for (let m = 1; m <= 6 && !orgMatter; m++) {
    core.month = m;
    orgMatter = MC.buildAgenda(core, prof).filter(x => x.org)[0] || null;
  }
  ok(orgMatter && MC.isMeetingMatter(orgMatter), '主官人事议题酝酿考察后挂在会议事项里');
  eq(MC.categoryOf(orgMatter), 'meeting', '人事议题分类是会议不是组织事件');
  eq(orgMatter.org.attachedTo, 'existing-meeting',
    '人事议题挂进当月既有会议，不新增卡');
  ok(/人选一/.test(orgMatter.body) && /人选三/.test(orgMatter.body),
    '三名候选人材料在会议议题内呈现');
  ok(!/中国|中共|党委|党组/.test(orgMatter.title + orgMatter.body +
    orgMatter.options.map(o => o.label).join('')),
    '人事议题玩家文本无红线词');
  eq(MC.attentionCostOf(orgMatter, orgMatter.options[0]), 1,
    '会前沟通占1亲办件数');
  eq(MC.attentionCostOf(orgMatter, orgMatter.options[1]), 0,
    '直接上会不占亲办件数');
  const delay = orgMatter.options.filter(o => o.strategy === 'delay')[0];
  const r = MC.resolveMatter(core, orgMatter, delay);
  ok(r.ok, '缓议可结算');
  ok(core.org.pending && core.org.pending.post === orgMatter.org.vacancy.post,
    '缓议后空缺保留待再考察');
  eq(core.org.appointments.length, 0, '缓议不产生任命');
}

/* 部门主官：无会议供给，空缺到点召开局长办公会表决；
 * 县/市局长 36 月人事议题不断供、无独立组织事件卡。 */
{
  [['县局长', 'county'], ['市局长', 'city']].forEach(function ([name, band]) {
    const prof = MC.seatProfileFor({ line: 'fin', band: band, kind: 'chief',
      scope: 'department', sys: 'gov', title: '局长' });
    const r = runSeat(prof, 36, 'robust');
    ok(r.orgAgenda >= 2 && r.orgAgenda <= 6,
      name + '36月局长办公会人事议题低频触发，实际 ' + r.orgAgenda);
    eq(r.orgEventCards, 0, name + '无独立组织事件卡');
    eq(r.maxInbox, prof.inboxSize, name + '人事议题占会议格不超箱');
    ok(r.core.org.appointments.length >= 1, name + '表决产生任命');
    ok(/局长办公会(表决通过|附条件通过)/.test(r.core.org.appointments[0].via),
      name + '任命来源是局长办公会表决');
  });
  const prof = MC.seatProfileFor({ line: 'fin', band: 'county', kind: 'chief',
    scope: 'department', sys: 'gov', title: '局长' });
  const core = MC.init({}); core.seed = 5; core.playerName = '测试玩家';
  core.org.nextDueMonth = 1;
  /* 同主官闭环：人事链门控下议题在酝酿考察完成后才入会议，逐月推进等它出现。 */
  let orgMatter = null;
  for (let m = 1; m <= 6 && !orgMatter; m++) {
    core.month = m;
    const agenda = MC.buildAgenda(core, prof);
    ok(agenda.length <= prof.inboxSize, '第' + m + '月收件箱不超格');
    orgMatter = agenda.filter(x => x.org)[0] || null;
  }
  ok(orgMatter && MC.isMeetingMatter(orgMatter),
    '部门主官空缺酝酿考察后走局长办公会，不是事件卡');
  eq(orgMatter.meeting.name, '局长办公会', '部门主官会议是局长办公会');
  eq(MC.categoryOf(orgMatter), 'meeting', '局长办公会分类是会议');
  eq(MC.attentionCostOf(orgMatter, orgMatter.options[0]), 1,
    '会前通气占1亲办件数');
  eq(MC.attentionCostOf(orgMatter, orgMatter.options[1]), 0,
    '直接上会表决不占亲办件数');
  const disp = MC.disposeMatter(core, orgMatter, 'delegate-deputy',
    { automatic: true });
  ok(!disp.ok && disp.error === 'meeting-not-disposable',
    '人事议题不走交办处置');
  const absent = MC.disposeMeetingAbsent(core, orgMatter,
    { automatic: true });
  ok(absent.ok, '缺席委托投票可结算');
  ok(core.org.appointments.length === 1 ||
    (core.org.pending && core.org.pending.post === orgMatter.org.vacancy.post),
    '缺席表决后或任命落定或空缺保留，不消失');
}

/* 县长口径：提名政府部门负责人，先与书记通气、常委会审议，
 * 人事议题不在政府常务会上定，也不写书记定调。 */
{
  const prof = MC.seatProfileFor('county-head');
  const r = runSeat(prof, 36, 'robust');
  ok(r.orgAgenda >= 2 && r.orgAgenda <= 6,
    '县长36月人事议题低频触发，实际 ' + r.orgAgenda);
  eq(r.orgEventCards, 0, '县长无独立组织事件卡');
  ok(r.core.org.appointments.length >= 1, '县长提名经常委会表决产生任命');
  ok(/常委会.*表决通过|常委会.*附条件通过/
    .test(r.core.org.appointments[0].via), '县长提名人选经常委会表决到任');
  const core = MC.init({}); core.seed = 11; core.playerName = '测试玩家';
  core.org.nextDueMonth = 1;
  /* 人事链门控：酝酿考察完成后议题才入会议，逐月推进等它出现。 */
  let m = null;
  for (let mo = 1; mo <= 6 && !m; mo++) {
    core.month = mo;
    m = MC.buildAgenda(core, prof).filter(x => x.org)[0] || null;
  }
  ok(m && /常委会/.test(m.meeting.name), '县长人事议题酝酿考察后上常委会');
  ok(/由你提名、先与书记通气、常委会审议/.test(m.body),
    '县长口径：提名先通气再审议');
  ok(!/书记定调/.test(m.title + m.body +
    m.options.map(o => o.label).join('')), '县长人事议题不写书记定调');
}

/* 排队：主官当月无会议时空缺排队不生成卡，满 1 个月召开
 * 人事专题会，不永远等不到会议。人事链门控下先酝酿考察
 * （约 2 个月），走完后空缺入队。 */
{
  const prof = MC.seatProfileFor('county-party-secretary');
  const core = MC.init({}); core.seed = 3; core.playerName = '测试玩家';
  core.month = 1; core.org.nextDueMonth = 1;
  for (let m = 1; m <= 3; m++) {
    core.month = m;
    eq(MC.ensureOrgSupply(core, prof).length, 0,
      '第' + m + '月表决档空缺只入队不生成事件卡');
  }
  ok(core.org.agendaQueue, '酝酿考察完成后空缺进入会议议程队列');
  core.month = 4;
  const convened = MC.attachOrgMeetingAgenda(core, prof);
  ok(convened && MC.isMeetingMatter(convened) && convened.org,
    '排队次月召开人事专题会');
  eq(convened.org.attachedTo, 'personnel-meeting',
    '无既有会议时召开人事专题会，不新增事件卡');
  eq(core.org.agendaQueue, null, '挂会后队列清空，同一空缺只走一条路');
}

/* 无表决权档保留事项形态：组织部长方案、纪委廉政意见。 */
{
  [['组织部长', { line: 'org', band: 'county', kind: 'chief',
      scope: 'department', sys: 'party', title: '组织部部长', standing: true }],
   ['纪委书记', { line: 'superv', band: 'county', kind: 'chief',
      scope: 'department', sys: 'disc', title: '纪委书记', standing: true }]
  ].forEach(function ([name, input]) {
    const r = runSeat(MC.seatProfileFor(input), 36, 'robust');
    ok(r.orgEventCards >= 2 && r.orgEventCards <= 6,
      name + '36月保留低频事项形态，实际 ' + r.orgEventCards);
    eq(r.orgAgenda, 0, name + '不走表决议题（方案/意见不是表决）');
    ok(r.core.org.appointments.length >= 1, name + '轮次任命落账');
  });
}

/* 科员被选：争取/推荐选项存在，结算产生任命账 */
{
  const prof = MC.seatProfileFor({ line: 'fin', band: 'county', kind: 'staff',
    scope: 'department', sys: 'gov', title: '科员' });
  const { core, orgSeen } = runSeat(prof, 24, 'robust');
  ok(orgSeen >= 1, '科员座位也有组织空缺件（被选的人）');
  ok(core.org.appointments.length >= 1, '科员轮次任命落账');
}

/* 一方地区段 overlay：任命换人+来源标注，空缺显空缺 */
{
  const s = ST.rt.engine.newRun(7);
  if (ST.svc.entry && ST.svc.entry.accept) ST.svc.entry.accept(s);
  MC.ensure(s);
  const roster0 = ST.svc.panel.systemRoster(s);
  const finRow = roster0.systems[1].depts.filter(d => d.lineId === 'fin')[0];
  ok(finRow && finRow.chief.src === 'gen', '任命前财政局长是生成人名');
  s.core2.org = { seq: 1, nextDueMonth: null, pending: null,
    appointments: [{ id: 'appt-x', post: '财政局局长', dept: finRow.dept,
      title: '局长', lineId: 'fin', band: 'county', place: roster0.place,
      name: '任命测试人', origin: '乡镇历练', month: 3,
      via: '常委会表决通过', fit: 80, integrityRisk: 5, verified: false }],
    log: [], originCounts: {}, deptTendency: {} };
  const roster1 = ST.svc.panel.systemRoster(s);
  const finRow1 = roster1.systems[1].depts.filter(d => d.lineId === 'fin')[0];
  eq(finRow1.chief.name, '任命测试人', '一方地区段显示任命现任');
  eq(finRow1.chief.src, 'org', '任命行 src=org 不被轮换');
  ok(/常委会表决通过到任/.test(finRow1.chief.note || ''),
    '任命来源标注上屏');
  s.core2.org.appointments = [];
  s.core2.org.pending = { post: '财政局局长', lineId: 'fin' };
  const roster2 = ST.svc.panel.systemRoster(s);
  const finRow2 = roster2.systems[1].depts.filter(d => d.lineId === 'fin')[0];
  eq(finRow2.chief.name, '空缺', '空缺岗位在一方显空缺待任命');
}

console.log(checks + '/' + checks + ' PASS：组织玩法会议议题版（分层/挂会/表决/写回/核验）');
