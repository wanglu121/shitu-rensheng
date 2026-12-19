'use strict';
/* 事件系统收尾段B验收：村/社区干部实体、离任交接完整化、
 * 非条线渠道五类。逐月捕获玩家实际收件箱原文与构成。
 * 用法：node _dev/event-finale-partB-validation.js > /tmp/partB.json */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const SEED = 20261218;
const FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
function pct(n, d) { return d ? Math.round(n / d * 1000) / 10 : 0; }
function r1(x) { return Math.round(x * 10) / 10; }

const INPUTS = {
  countySec: { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' },
  countyHead: { line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov', title: '县长' },
  citySec: { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee', sys: 'party', title: '市委书记' },
  cityHead: { line: 'gov', band: 'city', kind: 'chief', scope: 'government', sys: 'gov', title: '市长' },
  provSec: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '省委书记' },
  provHead: { line: 'gov', band: 'province', kind: 'chief', scope: 'government', sys: 'gov', title: '省长' },
  townSec: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'party', title: '镇委书记', territorial: true, platformType: 'township' },
  townHead: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'gov', title: '镇长', territorial: true, platformType: 'township' },
  streetSec: { line: 'gov', band: 'county', kind: 'chief', scope: 'territorial', sys: 'party', title: '街道工委书记', territorial: true, platformType: 'street' },
  streetHead: { line: 'gov', band: 'county', kind: 'chief', scope: 'territorial', sys: 'gov', title: '街道主任', territorial: true, platformType: 'street' },
  chairman: { line: 'party-lead', band: 'central', kind: 'chief', scope: 'committee', sys: 'party', title: '中央委员会主席' },
  premier: { line: 'gov', band: 'central', kind: 'chief', scope: 'government', sys: 'gov', title: '政议局常委兼总理' },
  org: { line: 'org', band: 'county', kind: 'chief', scope: 'department', sys: 'party', title: '县委组织部部长', standing: true },
  exec: { line: 'gov', band: 'county', kind: 'exec', scope: 'government', sys: 'gov', title: '常务副县长', standing: true },
  townOrg: { line: 'gov', band: 'town', kind: 'deputy', scope: 'territorial', sys: 'party', title: '组织委员兼宣传委员', territorial: true, platformType: 'township' },
  streetVice: { line: 'gov', band: 'county', kind: 'deputy', scope: 'territorial', sys: 'gov', title: '街道副主任', territorial: true, platformType: 'street', areas: ['民政救助初审', '社区与网格'] },
  gaopeiCityStanding: { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee', sys: 'party', title: '市委常委兼临河县委书记', gaopei: { key: 'cityStandingCounty' } },
  gaopeiCityVice: { line: 'gov', band: 'city', kind: 'chief', scope: 'government', sys: 'gov', title: '副市长兼临河县委书记', gaopei: { key: 'cityViceCounty' } },
  gaopeiProvStanding: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '省委常委兼临河市委书记', gaopei: { key: 'provStandingCity' } },
  gaopeiProvVice: { line: 'gov', band: 'province', kind: 'chief', scope: 'government', sys: 'gov', title: '副省长兼临河市委书记', gaopei: { key: 'provViceCity' } },
  linjiang: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '政议局委员兼临江省委书记', gaopei: { key: 'centralLinjiang' } },
  staff: { line: 'mca', band: 'county', kind: 'staff', scope: 'staff', sys: 'gov', title: '县民政局科员' },
  inner: { line: 'mca', band: 'province', kind: 'inner', scope: 'inner', sys: 'gov', title: '省民政厅处长' },
  deptDeputy: { line: 'mca', band: 'county', kind: 'deputy', scope: 'department', sys: 'gov', title: '县民政局副局长' },
  deptChief: { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title: '县民政局长' },
  townStaff: { line: 'gov', band: 'town', kind: 'staff', scope: 'territorial', sys: 'gov', title: '镇政府科员', territorial: true, platformType: 'township' }
};
const LINES = {
  mca:'gov', justice:'gov', fin:'gov', org:'party', prop:'party', polaff:'party',
  superv:'disc', office:'party', gov:'gov', govOffice:'gov', dev:'gov', tech:'gov',
  fsr:'gov', tax:'gov', tobacco:'gov', health:'gov', hrss:'gov', pub:'police',
  culture:'gov', mem:'gov', housing:'gov', transport:'gov', agri:'gov',
  court:'court', proc:'procuratorate', cyber:'party', edu:'gov', audit:'gov',
  water:'gov', united:'party', policy:'party', power:'gov', data:'gov',
  natres:'gov', mee:'gov', npc:'peoplecongress'
};
const DUAL_LINES = ['org','prop','polaff','superv','office','govOffice','pub','united'];

function snap(core, agenda) {
  return agenda.map(m => ({
    month: core.month, id: m.id, title: m.title, body: m.body,
    options: MC.optionsForMatter(m).map(o => o.label),
    source: m.source, inboxSourceKind: m.inboxSourceKind, channel: m.channel || null,
    identityClass: MC.identityClassOf(core, m),
    nonLineCategory: m.nonLine ? m.nonLine.category : null,
    nonLineTier: m.nonLine ? m.nonLine.tier : null,
    grassroots: m.grassroots || null, handover: m.handover || null,
    isReturn: MC.isReturnMatter(m),
    escalation: m.escalation ? { trigger: m.escalation.trigger,
      originMatterId: m.escalation.originMatterId } : null
  }));
}
function capture(input, strategy, months, coreIn) {
  const s = coreIn ? null : {}; if (!coreIn) MC.init(s);
  const core = coreIn || s.core2; core.seed = SEED;
  const profile = MC.seatProfileFor(input);
  if (!coreIn) core.month = 1;
  core.seatProfileId = profile.id; core.seatProfile = profile;
  core.supplyKey = null; core.agenda = null;
  const rows = [], monthSamples = [];
  for (let i = 0; i < months; i++) {
    const agenda = MC.buildAgenda(core, profile);
    const sn = snap(core, agenda);
    rows.push(...sn); monthSamples.push(sn);
    MC.handleInboxMonth(core, strategy, null);
    MC.advanceMonth(core, SEED);
  }
  return { profile, core, rows, monthSamples };
}
function summarize(cap, months) {
  const rows = cap.rows;
  const identity = { line: 0, team: 0, cross: 0 };
  rows.forEach(r => { identity[r.identityClass] += 1; });
  const nonLine = rows.filter(r => /^nonline-/.test(r.inboxSourceKind || ''));
  const cadre = rows.filter(r => r.inboxSourceKind === 'grassroots-cadre');
  const handover = rows.filter(r => /^handover-/.test(r.inboxSourceKind || ''));
  const cross = rows.filter(r => r.identityClass === 'cross');
  return {
    title: cap.profile.title, months,
    inboxTotal: rows.length, inboxCapacity: months * (cap.profile.inboxSize || 6),
    emptyMonths: months - new Set(rows.map(r => r.month)).size,
    identityCounts: identity,
    frameworkHits: rows.filter(r => FRAMEWORK.test(r.title + r.body + r.options.join(''))).length,
    nonLineTotal: nonLine.length, nonLineShare: pct(nonLine.length, rows.length),
    nonLineCategories: nonLine.reduce((a, r) => {
      a[r.nonLineCategory] = (a[r.nonLineCategory] || 0) + 1; return a; }, {}),
    cadreTotal: cadre.length, cadreShare: pct(cadre.length, rows.length),
    cadreForms: cadre.reduce((a, r) => {
      const f = r.grassroots && r.grassroots.form;
      a[f] = (a[f] || 0) + 1; return a; }, {}),
    cadreNames: [...new Set(cadre.map(r => r.grassroots && r.grassroots.cadreName))],
    handoverTotal: handover.length,
    returns: rows.filter(r => r.isReturn).length,
    returnShare: pct(rows.filter(r => r.isReturn).length, rows.length),
    crossTotal: cross.length,
    crossReal: cross.filter(r => r.escalation && r.escalation.originMatterId).length,
    achievement: r1(cap.core.ledgers.achievement),
    ledgers: { trust: r1(cap.core.ledgers.trust), team: r1(cap.core.ledgers.team),
      rep: r1(cap.core.ledgers.rep), risk: r1(cap.core.ledgers.risk) },
    redlineCount: (cap.core.redlineLog || []).length,
    temptationAccepted: cap.core.temptationAccepted || 0
  };
}

const out = { seed: SEED, chiefs60: {}, central60: {}, dual36: {}, gaopei60: {},
  lines36: {}, linesAgg: null, grassroots: {}, handoverPaths: {},
  nonLineTiers: {}, temptation: {}, strategies: {}, samples: {} };

['countySec','countyHead','citySec','cityHead','provSec','provHead',
 'townSec','townHead','streetSec','streetHead'].forEach(k => {
  out.chiefs60[k] = summarize(capture(INPUTS[k], 'robust', 60), 60);
});
['chairman','premier'].forEach(k => {
  out.central60[k] = summarize(capture(INPUTS[k], 'robust', 60), 60);
});
['org','exec','townOrg','streetVice'].forEach(k => {
  out.dual36[k] = summarize(capture(INPUTS[k], 'robust', 36), 36);
});
['gaopeiCityStanding','gaopeiCityVice','gaopeiProvStanding','gaopeiProvVice','linjiang']
  .forEach(k => { out.gaopei60[k] = summarize(capture(INPUTS[k], 'robust', 60), 60); });

const allLineRows = [];
Object.keys(LINES).forEach(line => {
  const input = { line, band: 'county', kind: 'chief',
    scope: line === 'gov' ? 'government' : 'department', sys: LINES[line],
    standing: DUAL_LINES.includes(line) || undefined };
  const cap = capture(input, 'robust', 36);
  out.lines36[line] = summarize(cap, 36);
  cap.rows.forEach(r => allLineRows.push(Object.assign({ line }, r)));
});
out.linesAgg = {
  inboxTotal: allLineRows.length,
  emptyMonths: Object.values(out.lines36).reduce((a, x) => a + x.emptyMonths, 0),
  frameworkHits: Object.values(out.lines36).reduce((a, x) => a + x.frameworkHits, 0),
  nonLineTotal: allLineRows.filter(r => /^nonline-/.test(r.inboxSourceKind || '')).length,
  nonLineShare: pct(allLineRows.filter(r =>
    /^nonline-/.test(r.inboxSourceKind || '')).length, allLineRows.length),
  nonLineCategories: allLineRows.filter(r => /^nonline-/.test(r.inboxSourceKind || ''))
    .reduce((a, r) => { a[r.nonLineCategory] = (a[r.nonLineCategory] || 0) + 1; return a; }, {}),
  crossTotal: allLineRows.filter(r => r.identityClass === 'cross').length,
  crossReal: allLineRows.filter(r => r.identityClass === 'cross' &&
    r.escalation && r.escalation.originMatterId).length
};

/* 村/社区实体：四座位12月构成 + 名册 + 关系账 + 换属地换人 */
['townSec','townHead','streetSec','streetHead'].forEach(k => {
  const cap = capture(INPUTS[k], 'robust', 12);
  const sum = summarize(cap, 12);
  sum.roster = cap.core.grassrootsCadres.cadres.map(c => ({
    title: c.title, name: c.name, appeal: c.appeal, trait: c.trait,
    ability: c.ability, prestige: c.prestige, relation: c.relation,
    assessment: c.assessment, cooperation: c.cooperation, termLeft: c.termLeft,
    logCount: c.log.length }));
  sum.placeProfile = MC.placeProfileFor(cap.profile);
  out.grassroots[k] = sum;
});
(function () {
  const cap = capture(INPUTS.townSec, 'robust', 12);
  const idx = cap.monthSamples.findIndex(ms =>
    ms.some(r => r.inboxSourceKind === 'grassroots-cadre'));
  out.samples.townSecMonth = { month: idx + 1, matters: cap.monthSamples[idx] };
  const cap2 = capture(INPUTS.streetHead, 'robust', 12);
  const idx2 = cap2.monthSamples.findIndex(ms =>
    ms.some(r => r.inboxSourceKind === 'grassroots-cadre'));
  out.samples.streetHeadMonth = { month: idx2 + 1, matters: cap2.monthSamples[idx2] };
  /* 换属地换一批人 */
  const a = capture(Object.assign({}, INPUTS.townSec, { place: '临湖镇' }), 'robust', 6);
  const namesA = a.core.grassrootsCadres.cadres.map(c => c.name);
  const b = capture(Object.assign({}, INPUTS.townSec, { place: '青山镇' }), 'robust', 6, a.core);
  out.grassroots.placeChange = {
    namesA, namesB: b.core.grassrootsCadres.cadres.map(c => c.name),
    historyArchived: (b.core.grassrootsHistory || []).length,
    rosterPlace: b.core.grassrootsCadres.place };
})();

/* 离任交接三条座位切换路径 */
function handoverPath(label, seg1, seg2) {
  const a = capture(seg1.input, 'robust', seg1.months);
  const achBefore = a.core.ledgers.achievement;
  const b = capture(seg2.input, 'robust', seg2.months, a.core);
  const record = (b.core.handoverRecords || [])[0] || null;
  const handoverRows = b.rows.filter(r => /^handover-/.test(r.inboxSourceKind || ''));
  return {
    label, seg1: seg1.label, seg2: seg2.label,
    achievementBeforeSwitch: r1(achBefore),
    achievementAfter: r1(b.core.ledgers.achievement),
    record: record ? { fromPlace: record.fromPlace, fromTitle: record.fromTitle,
      toPlace: record.toPlace, toTitle: record.toTitle, month: record.month,
      projects: record.projects, backlog: record.backlog,
      relations: record.relations, riskLevel: record.riskLevel,
      entitlement: record.entitlement, paid: record.paid,
      highRisk: record.highRisk,
      followups: record.followups.map(f => ({ dueMonth: f.dueMonth, kind: f.kind, done: f.done })) } : null,
    handoverMattersSeen: handoverRows.length,
    handoverSamples: handoverRows,
    seg2Summary: summarize(b, seg2.months),
    handoverLedger: b.core.ledgerEntries
      .filter(e => /^handover-/.test(e.source))
      .map(e => ({ month: e.month, source: e.source, reason: e.reason,
        achievement: e.achievement ? e.achievement.amount : null })),
    achievementInstallments: b.core.achievementLedger
      .filter(e => e.source === 'handover-verification')
      .map(e => ({ month: e.month, amount: e.amount, kind: e.kind, reason: e.reason }))
  };
}
out.handoverPaths.countySecToCityVice = handoverPath('县书记→市副职',
  { label: '县委书记·临湖县12月', months: 12,
    input: Object.assign({}, INPUTS.countySec, { place: '临湖县' }) },
  { label: '副市长·临湖市12月', months: 12,
    input: { line: 'edu', band: 'city', kind: 'deputy', scope: 'government',
      sys: 'gov', title: '副市长', teamRole: 'viceSocial', place: '临湖市' } });
out.handoverPaths.countyHeadToCityBureau = handoverPath('县长→市局长',
  { label: '县长·临湖县12月', months: 12,
    input: Object.assign({}, INPUTS.countyHead, { place: '临湖县' }) },
  { label: '市财政局长·临湖市12月', months: 12,
    input: { line: 'fin', band: 'city', kind: 'chief', scope: 'department',
      sys: 'gov', title: '市财政局长', place: '临湖市' } });
out.handoverPaths.countySecPlaceChange = handoverPath('平调换县',
  { label: '县委书记·临湖县12月', months: 12,
    input: Object.assign({}, INPUTS.countySec, { place: '临湖县' }) },
  { label: '县委书记·青岭县12月', months: 12,
    input: Object.assign({}, INPUTS.countySec, { place: '青岭县' }) });

/* 非条线各层级形态抽样 */
[['staff', 12], ['inner', 12], ['deptDeputy', 12], ['deptChief', 12],
 ['townStaff', 12], ['townSec', 12], ['countySec', 12], ['citySec', 12],
 ['provSec', 12], ['chairman', 12], ['premier', 12], ['org', 12]].forEach(([k, months]) => {
  const cap = capture(INPUTS[k], 'robust', months);
  const sum = summarize(cap, months);
  sum.tier = MC.nonLineTier(cap.profile);
  sum.sampleNonLine = cap.rows.filter(r =>
    /^nonline-/.test(r.inboxSourceKind || '')).slice(0, 3);
  out.nonLineTiers[k] = sum;
});

/* 诱惑取舍：强推（接受）vs 稳健（拒绝）县书记36月 */
['robust','aggressive','harmonious','delay'].forEach(st => {
  const cap = capture(INPUTS.countySec, st, 36);
  const sum = summarize(cap, 36);
  sum.exposureOutcomes = cap.core.resultLog
    .filter(r => /^temptation-/.test(r.outcome || ''))
    .map(r => r.outcome);
  sum.temptationLedger = cap.core.ledgerEntries
    .filter(e => /temptation|redline/.test(e.source))
    .map(e => ({ month: e.month, source: e.source, reason: e.reason }));
  out.temptation[st] = sum;
});

/* 四策略分叉抽查 */
['robust','harmonious','aggressive','delay'].forEach(st => {
  const a = summarize(capture(INPUTS.countySec, st, 60), 60);
  const b = summarize(capture(INPUTS.org, st, 36), 36);
  out.strategies[st] = {
    countySec60: { achievement: a.achievement, ledgers: a.ledgers,
      inboxTotal: a.inboxTotal, nonLineTotal: a.nonLineTotal,
      redlineCount: a.redlineCount, temptationAccepted: a.temptationAccepted },
    org36: { achievement: b.achievement, ledgers: b.ledgers,
      inboxTotal: b.inboxTotal, crossReal: b.crossReal, crossTotal: b.crossTotal,
      nonLineTotal: b.nonLineTotal } };
});

console.log(JSON.stringify(out, null, 1));
