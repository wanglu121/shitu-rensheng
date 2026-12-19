'use strict';
/* 中央层班子验收：完整副国级/正国级名册（F11 + 2026-12-15
 * 政议局扩编 posts.js）、主席/总理60月、中央双重身份36月、
 * 临江高配、座位切换、重合度、四策略、县市省高配与36线9岗位
 * 不回退。用法：node _dev/leadership-central-validation.js > /tmp/central.json */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const SEED = 20261218;
const INPUTS = {
  chairman: { line: 'party-lead', band: 'central', kind: 'chief', scope: 'committee', sys: 'party', title: '中央委员会主席' },
  premier: { line: 'gov', band: 'central', kind: 'chief', scope: 'government', sys: 'gov', title: '政议局常委兼总理' },
  cenOrg: { line: 'org', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '政议局委员兼中央组织部部长', standing: true },
  cenVp1: { line: 'gov', band: 'central', kind: 'deputy', scope: 'government', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp1' },
  cenOffice: { line: 'office', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '政议局常委兼中央办公厅主任', standing: true },
  linjiang: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '政议局委员兼临江省委书记', gaopei: { key: 'centralLinjiang' } },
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
  gaopeiCity: { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee', sys: 'party', title: '市委常委兼临河县委书记', gaopei: { key: 'cityStandingCounty' } },
  gaopeiProv: { line: 'gov', band: 'province', kind: 'chief', scope: 'government', sys: 'gov', title: '副省长兼临河市委书记', gaopei: { key: 'provViceCity' } }
};
const FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
function pct(n, d) { return d ? Math.round(n / d * 1000) / 10 : 0; }
function summarize(r, sampleMonth) {
  const core = r.core;
  const shown = core.matters.filter(m => m.inboxMonth);
  const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : 0;
  const sample = sampleMonth && r.samples[sampleMonth - 1] ?
    r.samples[sampleMonth - 1].matters.map(m => ({
      kind: m.identityClass, portfolioLine: m.portfolioLine,
      title: m.title, body: m.body, options: m.options })) : undefined;
  const pass = (r.meetingOutcomes.adopted || 0) + (r.meetingOutcomes.modified || 0);
  const out = {
    role: r.role, title: r.title, lv: r.lv, rank: r.rank, promotion: r.promotion,
    inboxTotal: r.inboxTotal, inboxCapacity: r.inboxCapacity, emptyMonths: r.emptyMonths,
    identityCounts: r.identityCounts,
    identityShare: { team: pct(r.identityCounts.team, r.inboxTotal),
      line: pct(r.identityCounts.line, r.inboxTotal), cross: pct(r.identityCounts.cross, r.inboxTotal) },
    returns: r.returns, returnShare: pct(r.returns, r.inboxTotal),
    meetings: r.meetings, meetingOutcomes: r.meetingOutcomes,
    meetingPassShare: pct(pass, r.meetings),
    achievement: Math.round(r.ledgers.achievement * 10) / 10,
    achievementByAccount: r.achievementByAccount,
    frameworkHits: shown.filter(m => FRAMEWORK.test(m.title + m.body +
      (m.options || []).map(o => o.label).join(''))).length,
    suffixHits: shown.filter(m => /全国规则和试点省份|定全国规则|先试点省份|省级口径和试点|市级口径/.test(
      m.title + m.body + (m.options || []).map(o => o.label).join(''))).length,
    bodyAvg: avg(shown.map(m => (m.body || '').length)),
    optionAvg: avg(shown.flatMap(m => (m.options || []).map(o => o.label.length))),
    sources: r.sources, members: r.members, dualIdentity: r.dualIdentity,
    projects: r.projects, settlement: r.settlement, sample,
    optionText: shown.flatMap(m => (m.options || []).map(o => o.label)).join('。')
  };
  delete r.core;
  return out;
}
function run(input, strategy, months, sampleMonth) {
  return summarize(MC.runLeadershipTerm(input, strategy, SEED, months), sampleMonth);
}
function stripNames(text) {
  return String(text)
    .replace(/陈建国|刘秀英|王志强|张丽华|李国栋|赵敏|周文斌|吴海燕|郑天明|孙晓梅|马俊杰|朱红梅|胡永强|郭子健|何雪松|罗玉兰|梁广生|宋佳怡|谢长青|韩冬梅|徐国强|林小燕|高志远|冯玉珍|董建军|萧文博|程秀兰|袁国栋/g, '')
    .replace(/中央委员会主席|主席|政议局常委|政议局委员|总理|副总理|省委书记|省长|副省长|市委书记|市长|副市长|县委书记|县长|副县长|镇委书记|镇长|街道工委书记|街道主任|书记|常委|委员|厅长|局长|部长|主任|秘书长|临江省|临湖省|临湖市|临湖县|临湖镇|临湖街道|全国|全省|全市|全县|中央|省级|市级|县级|省份|地市|区县|省直|市直|厅局|部委|部门/g, '');
}
function bigrams(text) {
  const t = stripNames(text).replace(/[\s，。；：、,.!?！？「」『』（）()]/g, '');
  const set = new Set();
  for (let i = 0; i + 1 < t.length; i++) set.add(t.slice(i, i + 2));
  return set;
}
function jaccard(a, b) {
  const A = bigrams(a), B = bigrams(b);
  let inter = 0;
  A.forEach(x => { if (B.has(x)) inter += 1; });
  return Math.round(inter / (A.size + B.size - inter) * 1000) / 10;
}
const out = { seed: SEED, roster: null, chiefs: {}, dual: {}, linjiang: null,
  strategies: {}, overlap: {}, switchScenario: null, regression: {},
  lines: null, ninePosts: null };
(function () {
  const defs = MC.teamRoleDefs('central');
  out.roster = { count: defs.length,
    standing: defs.filter(d => d.standing).map(d => d.title),
    bureauMembers: defs.filter(d => d.bureau && !d.standing).map(d => d.title),
    attendees: defs.filter(d => d.attendee).map(d => d.title),
    govMembers: defs.filter(d => d.govMember).map(d => d.title),
    byLv: { lv13: defs.filter(d => d.lv === 13).map(d => d.title),
      lv12: defs.filter(d => d.lv === 12).map(d => d.title),
      lv11: defs.filter(d => d.lv === 11).map(d => d.title) },
    members: defs.map(d => ({ role: d.role, title: d.title, lv: d.lv,
      standing: !!d.standing, bureau: !!d.bureau, govMember: !!d.govMember,
      attendee: !!d.attendee, portfolio: d.portfolio, lines: d.lines })) };
  out.topics = MC.meetingTopicsFor('central').length;
})();
out.chiefs.chairman = run(INPUTS.chairman, 'robust', 60, 1);
out.chiefs.premier = run(INPUTS.premier, 'robust', 60, 1);
out.dual.cenOrg = run(INPUTS.cenOrg, 'robust', 36, 1);
out.dual.cenVp1 = run(INPUTS.cenVp1, 'robust', 36, 1);
out.linjiang = run(INPUTS.linjiang, 'robust', 60, 1);
['robust', 'harmonious', 'aggressive', 'delay'].forEach(s => {
  const r = run(INPUTS.chairman, s, 60);
  out.strategies[s] = { achievement: r.achievement, meetingOutcomes: r.meetingOutcomes,
    meetingPassShare: r.meetingPassShare, identityCounts: r.identityCounts };
});
['countySec', 'countyHead', 'citySec', 'cityHead', 'provSec', 'provHead',
 'townSec', 'townHead', 'streetSec', 'streetHead', 'gaopeiCity', 'gaopeiProv'].forEach(k => {
  out.regression[k] = run(INPUTS[k], 'robust', 60);
});
out.overlap = {
  chairmanVsPremier: jaccard(out.chiefs.chairman.optionText, out.chiefs.premier.optionText),
  chairmanVsProvSec: jaccard(out.chiefs.chairman.optionText, out.regression.provSec.optionText),
  premierVsProvHead: jaccard(out.chiefs.premier.optionText, out.regression.provHead.optionText),
  provSecVsProvHead: jaccard(out.regression.provSec.optionText, out.regression.provHead.optionText)
};
['chairman', 'premier'].forEach(k => delete out.chiefs[k].optionText);
Object.keys(out.regression).forEach(k => delete out.regression[k].optionText);
delete out.linjiang.optionText;
Object.keys(out.dual).forEach(k => delete out.dual[k].optionText);
/* 座位切换：省委书记(lv10) -> 政议局常委兼中央办公厅主任(lv12)
 * -> 中央委员会主席(lv13，与lv12同正国级、分工不同、无晋升关系)。 */
(function () {
  const s = {}; MC.init(s); const core = s.core2; core.seed = SEED; core.month = 1;
  const phases = [['省委书记', INPUTS.provSec],
    ['政议局常委兼中央办公厅主任', INPUTS.cenOffice],
    ['中央委员会主席', INPUTS.chairman]];
  const result = {}; let month = 0;
  phases.forEach(([name, input]) => {
    const counts = { line: 0, team: 0, cross: 0, total: 0 }; const titles = [];
    for (let i = 0; i < 12; i++) {
      month += 1;
      const profile = MC.seatProfileFor(input);
      const agenda = MC.buildAgenda(core, profile);
      agenda.forEach(x => { counts[MC.identityClassOf(core, x)] += 1; counts.total += 1; });
      if (i === 0) titles.push(...agenda.map(x => x.title));
      MC.handleInboxMonth(core, 'robust', null);
      if (month < 36) MC.advanceMonth(core, SEED);
    }
    const profile = MC.seatProfileFor(input);
    result[name] = { counts, firstMonthTitles: titles,
      playerRole: core.team.playerRole, lv: profile.lv, rank: profile.rank,
      promotion: profile.promotion || null,
      teamBand: core.team.band, teamMembers: core.team.members.length,
      standingCount: core.team.members.filter(m => m.standing).length,
      bureauCount: core.team.members.filter(m => m.bureau).length };
  });
  result.settlement = MC.careerSettlement(core, MC.seatProfileFor(INPUTS.chairman));
  out.switchScenario = result;
})();
/* 36线与9岗位不回退（同市省报告口径） */
const LINE_META = require('./leadership-city-province-validation.js.meta.json');
function runPost(name, post, months) {
  const s = { seed: SEED, date: { y: 2027, m: 3 }, attrs: {}, cvLog: [], post: JSON.parse(JSON.stringify(post)) };
  MC.init(s); s.core2.month = 1;
  const rows = [];
  for (let month = 1; month <= months; month++) {
    ST.svc.gen.monthly(s);
    ST.svc.gen.instances(s).filter(i => !i.briefing).forEach(i => rows.push({
      month, seedLine: i.seedLine, inboxSourceKind: i.inboxSourceKind,
      returnCount: i.returnCount || 0,
      crossLineRole: i.adapter && i.adapter.crossLineRole || null,
      coordinationRole: i.adapter && i.adapter.coordinationRole || null }));
    for (let guard = 0; guard < 30; guard++) {
      const open = ST.svc.gen.instances(s).filter(i => !i.done);
      if (!open.length) break;
      const ins = open[0]; let idx = -1;
      if (ins.briefing) idx = 0;
      else if (ins.personalAvailable) idx = ins.opts.findIndex(o => o.personal && o.decide === 'robust');
      if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition === 'delegate-deputy');
      if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition);
      if (idx < 0) idx = ins.opts.findIndex(o => o.available !== false);
      if (!ST.svc.gen.resolve(s, ins.uid, idx)) throw new Error(name + ' resolve failed');
    }
    if (month < months) { MC.advanceMonth(s.core2, s.seed); s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; } }
  }
  return { rows, profile: MC.profileForState(s), ledgers: Object.assign({}, s.core2.ledgers) };
}
const isReturn = x => x.returnCount > 0 || ['disposition-return', 'consequence'].includes(x.inboxSourceKind);
(function () {
  const rows = Object.keys(LINE_META.lines).map(line => {
    const c = LINE_META.lines[line];
    const post = { band: 'county', kind: 'chief', title: c.chief, deptName: c.county, sys: c.sys, org: { top: c.county, band: 'county' } };
    const r = runPost('县' + c.name + c.chief, post, 36);
    const dual = MC.dualIdentityFor(r.profile);
    return { line, inbox: r.rows.length,
      emptyMonths: 36 - new Set(r.rows.map(x => x.month)).size,
      returnShare: pct(r.rows.filter(isReturn).length, r.rows.length),
      noFrame: r.rows.filter(x => x.seedLine && x.seedLine !== line &&
        !(dual && dual.lines.includes(x.seedLine)) && !x.crossLineRole && !x.coordinationRole &&
        !/^team-/.test(x.inboxSourceKind || '')).length,
      achievement: Math.round(r.ledgers.achievement * 10) / 10 };
  });
  const sorted = rows.map(r => r.returnShare).sort((a, b) => a - b);
  out.lines = { count: rows.length, emptyMonthsTotal: rows.reduce((a, r) => a + r.emptyMonths, 0),
    returnShareMedian: sorted[Math.floor(sorted.length / 2)],
    noFrameTotal: rows.reduce((a, r) => a + r.noFrame, 0), rows };
})();
(function () {
  const runs = LINE_META.nine.map(([name, post]) => runPost(name, post, 6));
  const rows = runs.flatMap(r => r.rows);
  out.ninePosts = { total: rows.length, returns: rows.filter(isReturn).length,
    returnShare: pct(rows.filter(isReturn).length, rows.length) };
})();
/* wang 2026-12-19 两点修正验收：临江专属高配、政务委员主身份 */
(function () {
  const provPool = ST.content.names.prov;
  const sampled = {};
  for (let seed = 1; seed <= 2000; seed++) {
    for (let tick = 0; tick < 4; tick++) {
      const prov = ST.svc.worldtree.chain(seed * 7919, 'province', tick).prov;
      sampled[prov] = (sampled[prov] || 0) + 1;
    }
  }
  const defs = MC.teamRoleDefs('central');
  const govDefs = defs.filter(d => d.govGroup);
  const govRuns = {};
  [['govSecGen', { line: 'govOffice', band: 'central', kind: 'chief', scope: 'department', sys: 'gov', title: '政务委员、政务院组委会成员兼政务院秘书长' }],
   ['police', { line: 'pub', band: 'central', kind: 'chief', scope: 'department', sys: 'gov', title: '政务委员、政务院组委会成员兼公安部组委会书记、部长' }]]
    .forEach(([role, input]) => {
      const r = MC.runLeadershipTerm(input, 'robust', SEED, 36);
      const crossBodies = r.samples.flatMap(sm => sm.matters)
        .filter(m => m.identityClass === 'cross').map(m => m.title + m.body);
      govRuns[role] = { role: r.role, inboxTotal: r.inboxTotal, emptyMonths: r.emptyMonths,
        identityCounts: r.identityCounts, meetings: r.meetings,
        meetingOutcomes: r.meetingOutcomes,
        achievement: Math.round(r.ledgers.achievement * 10) / 10,
        dualIdentity: r.dualIdentity,
        crossGovGroupHits: crossBodies.filter(t => /政务院组委会|政务委员/.test(t)).length,
        crossTotal: crossBodies.length,
        memberNamesUnique: new Set(r.members.map(m => m.name)).size,
        memberCount: r.members.length };
    });
  const chairmanBodies = out.chiefs.chairman.sample.map(m => m.body);
  const tailOf = b => (b.match(/[^。]*期限本月内。$/) || [''])[0];
  out.wangFixes = {
    provPool, provPoolHasLinjiang: provPool.includes('临江省'),
    sampledProvinces: sampled, sampledLinjiang: sampled['临江省'] || 0,
    linjiangSeatTitle: defs.filter(d => d.role === 'linjiang').map(d => d.title),
    govGroupDefs: govDefs.map(d => ({ role: d.role, title: d.title, lv: d.lv,
      baseLv: d.baseLv, mainIdentity: d.mainIdentity,
      concurrentPost: d.concurrentPost, govMember: !!d.govMember,
      attendee: !!d.attendee, portfolio: d.portfolio })),
    govMeetingVoters: defs.filter(d => d.govMember).map(d => d.title),
    govRuns,
    chairmanSampleTails: chairmanBodies.map(tailOf),
    chairmanSampleTailKinds: new Set(chairmanBodies.map(tailOf)).size
  };
})();
console.log(JSON.stringify(out, null, 1));
