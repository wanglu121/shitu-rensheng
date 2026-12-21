'use strict';
/* 月度节奏 + 首月供给验证（2026-12-21 wang 批准，后同日删适应事项）：
 * 1 首月适应 0 件、全真实事项；
 * 2 未亲办进下月自动交办/暂缓（按性质），入账+后果队列；
 * 3 供给满箱、后果回箱、策略分叉不回退；
 * 4 科员座位前3个月随机原文（不精选，种子固定可复现）打印供报告引用。
 * 用法：node _dev/monthly-rhythm-validation.js */
const ST = require('./_loadall')();
const MC = ST.svc.matterCore;
let failures = [];
function check(cond, label, detail) {
  if (!cond) failures.push(label + (detail ? ' :: ' + detail : ''));
  return cond;
}
function fresh(month) {
  const s = { seed: 20261218, date: { y: 2027, m: month || 1 }, attrs: {}, cvLog: [] };
  MC.init(s); s.core2.month = month || 1; return s;
}

/* 1 首月构成：四座位 */
const seats = [
  ['县委书记', { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' }],
  ['县民政局长', { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' }],
  ['市人社科员', { line: 'hrss', band: 'city', kind: 'clerk', scope: 'staff', sys: 'gov' }],
  ['镇委书记', { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'party', title: '镇委书记', territorial: true, platformType: 'township' }]
];
const firstMonth = seats.map(([label, input]) => {
  const s = fresh(1); const profile = MC.seatProfileFor(input);
  const agenda = MC.buildAgenda(s.core2, profile);
  const adapt = agenda.filter(m => m.channel === 'adaptation');
  check(adapt.length === 0, label + '首月适应0件', String(adapt.length));
  check(agenda.length === (profile.inboxSize || 6), label + '首月满箱', agenda.length + '/' + profile.inboxSize);
  check(agenda.every(m => m.channel !== 'adaptation'), label + '首月全真实事项');
  const optSets = agenda.map(m => MC.optionsForMatter(m).map(o => o.label).join('|'));
  check(new Set(optSets).size === optSets.length, label + '首月选项组互不相同');
  return { seat: label, inbox: agenda.length, adaptation: adapt.length,
    titles: agenda.map(m => (m.channel === 'adaptation' ? '[适应] ' : '') + m.title) };
});

/* 2 自动处置：什么都不办直接进下月 */
const s2 = fresh(1);
const p2 = MC.seatProfileFor(seats[1][1]);
const ag2 = MC.buildAgenda(s2.core2, p2);
const ledBefore = s2.core2.ledgerEntries.length;
const adv = MC.advanceMonth(s2.core2, 20261218);
check(adv.autoDisposed.length === ag2.length, '未亲办全部自动处置',
  adv.autoDisposed.length + '/' + ag2.length);
check(adv.autoDisposed.every(x => x.action), '自动处置有动作');
check(s2.core2.handlingLog.filter(x => x.automatic).length === ag2.length,
  '自动处置进 handlingLog 并标记');
check(s2.core2.ledgerEntries.length > ledBefore, '自动处置入账');
check(s2.core2.consequences.filter(c => c.kind === 'disposition-return').length >= ag2.length,
  '自动处置排后果队列');
const autoMix = {};
adv.autoDisposed.forEach(x => { autoMix[x.action] = (autoMix[x.action] || 0) + 1; });

/* 3 供给/后果/分叉：36线县主官 12 月满箱率 + 四策略政绩分叉 */
let fullMonths = 0, totalMonths = 0, returns = 0;
Object.keys(MC.LINE_PROFILES).forEach(line => {
  const s = fresh(1);
  const profile = MC.seatProfileFor({ line, band: 'county', kind: 'chief', scope: 'department', sys: 'gov' });
  if (!profile) return;
  for (let m = 0; m < 12; m++) {
    const agenda = MC.buildAgenda(s.core2, profile);
    totalMonths++;
    if (agenda.length === (profile.inboxSize || 6)) fullMonths++;
    returns += agenda.filter(x => MC.isReturnMatter(x)).length;
    MC.handleInboxMonth(s.core2, 'robust', null);
    MC.advanceMonth(s.core2, 20261218);
  }
});
check(fullMonths === totalMonths, '36线12月满箱', fullMonths + '/' + totalMonths);
check(returns > 0, '后果回箱存在', String(returns));
const sims = ['robust', 'aggressive', 'harmonious', 'delay'].map(st =>
  MC.runMcaTerm(st, 20261218, 60));
const ach = sims.map(r => Math.round(r.ledgers.achievement * 10) / 10);
check(ach[0] > ach[3] && ach[0] > ach[1], '四策略政绩分叉 robust>delay/aggressive', ach.join('/'));
check(sims.every(r => r.matters > 0), '四策略供给非空', sims.map(r=>r.matters).join('/'));

/* 4 科员前3个月随机原文（市人社科员，种子 20261218，robust 亲办+余下自动） */
const clerk = fresh(1);
const clerkProfile = MC.seatProfileFor(seats[2][1]);
clerk.core2.seatProfileId = clerkProfile.id; clerk.core2.seatProfile = clerkProfile;
const sample = [];
for (let m = 1; m <= 3; m++) {
  const agenda = MC.buildAgenda(clerk.core2, clerkProfile);
  sample.push({ month: m, matters: agenda.map(x => ({
    channel: x.channel || x.inboxSourceKind || x.source,
    title: x.title, body: x.body,
    options: MC.optionsForMatter(x).map(o => o.label)
  })) });
  MC.handleInboxMonth(clerk.core2, 'robust', null);
  MC.advanceMonth(clerk.core2, 20261218);
}

/* 5 几选几配额核 + 会议选法占额（2026-12-21 裁定） */
const quotaCases = [
  ['科员5选3', { line: 'hrss', band: 'city', kind: 'clerk', scope: 'staff', sys: 'gov' }, 5, 3],
  ['内设6选3', { line: 'mca', band: 'province', kind: 'inner', scope: 'inner', sys: 'gov' }, 6, 3],
  ['副职6选3', { line: 'mca', band: 'county', kind: 'deputy', scope: 'department', sys: 'gov' }, 6, 3],
  ['主官6选4', { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' }, 6, 4],
  ['班子正职8选4', { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' }, 8, 4]
];
quotaCases.forEach(([label, input, inbox, quota]) => {
  const prof = MC.seatProfileFor(input);
  check(prof.inboxSize === inbox && prof.attention === quota, label,
    prof.inboxSize + '选' + prof.attention);
});
const secState = fresh(1);
const secProfile = MC.seatProfileFor(quotaCases[4][1]);
secState.core2.seatProfile = secProfile; secState.core2.seatProfileId = secProfile.id;
const secAgenda = MC.buildAgenda(secState.core2, secProfile);
const secMeeting = secAgenda.find(m => MC.isMeetingMatter(m));
check(!!secMeeting, '书记首月有会议事项');
if (secMeeting) {
  check(secMeeting.options.every(o =>
    MC.attentionCostOf(secMeeting, o) ===
      (o.strategy === 'robust' || o.strategy === 'harmonious' ? 1 : 0)),
    '会议沟通圆融占1件硬推暂缓不占');
  MC.advanceMonth(secState.core2, 20261218);
  check(secMeeting.handling && secMeeting.handling.action === 'meeting-absent',
    '会议未办自动缺席委托投票');
}
const gaopeiState = fresh(1);
const gaopeiProfile = MC.seatProfileFor({ line: 'gov', band: 'city', kind: 'deputy',
  scope: 'government', sys: 'gov', title: '副市长兼临河县委书记' });
const gaopeiAgenda = MC.buildAgenda(gaopeiState.core2, gaopeiProfile);
check(gaopeiAgenda.length === 8 && gaopeiState.core2.agenda.attentionBudget === 4,
  '高配副职兼县委书记8选4', gaopeiAgenda.length + '/' + gaopeiState.core2.agenda.inboxSize);

console.log(JSON.stringify({ firstMonth, autoMix,
  supply: { fullMonths, totalMonths, returns }, achievement: ach,
  clerkSample: sample, failures }, null, 1));
if (failures.length) { console.log('FAILURES:\n' + failures.join('\n')); process.exit(1); }
console.log('ALL OK');
