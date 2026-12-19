'use strict';
/* 高配占席修正验收（wang 2026-12-19 两轮裁定，含语义纠正）：
 * 常委高配是空缺席位考察竞争：分管副职与下级书记同为候选人，
 * 下级书记晋升入常，副职落选、从未入常、保持普通副职与原分工、
 * 无移交；不存在原来是常委、后来被去掉。高配是晋升，lv 提升一格。
 * 副职高配分管收窄（属地4/上级2/交叉2、政绩低于常委高配），
 * 让出口移交其他副职不消失，接手者收件箱含移交口事务。
 * 用法：node _dev/leadership-gaopei-seat-fix-validation.js > /tmp/gaopei-seat-fix.json */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const SEED = 20261218;
const INPUTS = {
  cityStandingCounty: { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee', sys: 'party', title: '市委常委兼临河县委书记', gaopei: { key: 'cityStandingCounty' } },
  cityViceCounty: { line: 'gov', band: 'city', kind: 'chief', scope: 'government', sys: 'gov', title: '副市长兼临河县委书记', gaopei: { key: 'cityViceCounty' } },
  provStandingCity: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '省委常委兼临河市委书记', gaopei: { key: 'provStandingCity' } },
  provViceCity: { line: 'gov', band: 'province', kind: 'chief', scope: 'government', sys: 'gov', title: '副省长兼临河市委书记', gaopei: { key: 'provViceCity' } },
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
  /* 接手移交口的副职：市教科文卫副市长接手商务市监+数据 */
  receiverCity: { line: 'edu', band: 'city', kind: 'deputy', scope: 'government', sys: 'gov', title: '副市长', teamRole: 'viceSocial', teamScenario: { gaopeiKey: 'cityViceCounty' } },
  receiverProv: { line: 'edu', band: 'province', kind: 'deputy', scope: 'government', sys: 'gov', title: '副省长', teamRole: 'viceSocial', teamScenario: { gaopeiKey: 'provViceCity' } },
  /* 常委席位考察落选的分管副职（从未入常） */
  contestLoserCity: { line: 'housing', band: 'city', kind: 'deputy', scope: 'government', sys: 'gov', title: '副市长', teamRole: 'viceStanding', teamScenario: { gaopeiKey: 'cityStandingCounty' } },
  contestLoserProv: { line: 'transport', band: 'province', kind: 'deputy', scope: 'government', sys: 'gov', title: '副省长', teamRole: 'viceStanding', teamScenario: { gaopeiKey: 'provStandingCity' } },
  /* 考察胜出的常委副职（常态名册） */
  contestWinnerViceCity: { line: 'housing', band: 'city', kind: 'deputy', scope: 'government', sys: 'gov', title: '副市长', standing: true, teamRole: 'viceStanding' }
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
  const lineCounts = {};
  shown.forEach(m => {
    const l = m.portfolioLine || m.seedLine;
    if (l) lineCounts[l] = (lineCounts[l] || 0) + 1;
  });
  const out = {
    role: r.role, title: r.title, lv: r.lv, rank: r.rank, promotion: r.promotion,
    inboxTotal: r.inboxTotal, inboxCapacity: r.inboxCapacity,
    identityCounts: r.identityCounts,
    identityShare: { upperTeam: pct(r.identityCounts.team, r.inboxTotal),
      lowerLine: pct(r.identityCounts.line, r.inboxTotal), cross: pct(r.identityCounts.cross, r.inboxTotal) },
    returns: r.returns, returnShare: pct(r.returns, r.inboxTotal),
    meetings: r.meetings, meetingOutcomes: r.meetingOutcomes,
    achievement: Math.round(r.ledgers.achievement * 10) / 10,
    achievementByAccount: r.achievementByAccount,
    frameworkHits: shown.filter(m => FRAMEWORK.test(m.title + m.body +
      (m.options || []).map(o => o.label).join(''))).length,
    bodyAvg: avg(shown.map(m => (m.body || '').length)),
    optionAvg: avg(shown.flatMap(m => (m.options || []).map(o => o.label.length))),
    lineCounts, members: r.members,
    portfolioTransfers: r.portfolioTransfers, portfolioMap: r.portfolioMap,
    dualIdentity: r.dualIdentity, sample
  };
  delete r.core;
  return out;
}
function run(input, strategy, months, sampleMonth) {
  return summarize(MC.runLeadershipTerm(input, strategy, SEED, months), sampleMonth);
}
/* 名册与分工对照：无场景 vs 四种高配场景，每个口块归属 */
function rosterTable(band, scenario) {
  const defs = MC.teamRoleDefs(band, scenario);
  return {
    members: defs.length,
    standing: defs.filter(d => d.standing).map(d => d.role),
    govVice: defs.filter(d => d.govMember && d.role !== 'head').map(d => d.role),
    transfers: defs.portfolioTransfers || [],
    portfolioMap: defs.portfolioMap || {},
    roles: defs.map(d => ({ role: d.role, title: d.title, standing: !!d.standing,
      govMember: !!d.govMember, standingContestLoser: !!d.standingContestLoser,
      standingContest: d.standingContest || null,
      portfolio: d.portfolio,
      blocks: (d.portfolioBlocks || []).map(b => b.label),
      transferred: (d.transferredBlocks || []).map(b => b.label) }))
  };
}
const out = { seed: SEED, rosters: {}, gaopei: {}, receiver: {}, contestLoser: {},
  contest: {}, promotionTable: [],
  regression: {}, strategies: {}, switchScenario: null, lines: null, ninePosts: null };
out.rosters.cityBase = rosterTable('city', null);
out.rosters.cityStanding = rosterTable('city', { gaopeiKey: 'cityStandingCounty' });
out.rosters.cityVice = rosterTable('city', { gaopeiKey: 'cityViceCounty' });
out.rosters.provBase = rosterTable('province', null);
out.rosters.provStanding = rosterTable('province', { gaopeiKey: 'provStandingCity' });
out.rosters.provVice = rosterTable('province', { gaopeiKey: 'provViceCity' });
Object.keys(INPUTS).slice(0, 4).forEach(k => {
  out.gaopei[k] = run(INPUTS[k], 'robust', 60, k === 'cityViceCounty' ? 1 : 0);
});
out.receiver.city = run(INPUTS.receiverCity, 'robust', 36, 2);
out.receiver.province = run(INPUTS.receiverProv, 'robust', 36, 2);
out.contestLoser.city = run(INPUTS.contestLoserCity, 'robust', 36, 1);
out.contestLoser.province = run(INPUTS.contestLoserProv, 'robust', 36, 1);
out.contestWinnerViceCity = run(INPUTS.contestWinnerViceCity, 'robust', 36, 1);
['countySec', 'countyHead', 'citySec', 'cityHead', 'provSec', 'provHead',
 'townSec', 'townHead', 'streetSec', 'streetHead'].forEach(k => {
  out.regression[k] = run(INPUTS[k], 'robust', 60);
});
['robust', 'harmonious', 'aggressive', 'delay'].forEach(s => {
  const r = run(INPUTS.cityViceCounty, s, 60);
  out.strategies[s] = { achievement: r.achievement, meetingOutcomes: r.meetingOutcomes,
    identityCounts: r.identityCounts };
});
/* 考察竞争两路径 + 职级晋升核对：
 * 路径A 副市长胜出入常（常委副市长，lv7 不变，班子16人）；
 * 路径B 县委书记胜出晋升入常（lv6→lv7，班子17人，落选副市长
 * 从未入常、保持普通副职）。玩家分别站在两个候选人位置抽样。 */
(function () {
  function contestSummary(band, winner) {
    const c = MC.standingContestFor(band, winner);
    return { winner: c.winner, outcome: c.outcome, candidates: c.candidates,
      members: c.defs.length,
      standing: c.defs.filter(d => d.standing).map(d => d.role),
      govVice: c.defs.filter(d => d.govMember && d.role !== 'head').length,
      execStanding: c.defs.some(d => d.role === 'exec' && d.standing),
      promotion: c.promotion };
  }
  out.contest = {
    cityViceWins: contestSummary('city', 'vice'),
    cityGaopeiWins: contestSummary('city', 'gaopei'),
    provViceWins: contestSummary('province', 'vice'),
    provGaopeiWins: contestSummary('province', 'gaopei')
  };
  const lvInputs = {
    countySec: INPUTS.countySec, cityStandingCounty: INPUTS.cityStandingCounty,
    cityViceCounty: INPUTS.cityViceCounty,
    viceMayorPlain: INPUTS.contestLoserCity, viceMayorStanding: INPUTS.contestWinnerViceCity,
    citySec: INPUTS.citySec, provStandingCity: INPUTS.provStandingCity,
    provViceCity: INPUTS.provViceCity
  };
  out.promotionTable = Object.keys(lvInputs).map(k => {
    const p = MC.seatProfileFor(lvInputs[k]);
    return { seat: k, title: p.title, lv: p.lv, careerLv: p.careerLv,
      baseLv: p.baseLv, rank: p.rank, standing: !!p.standing,
      promotion: p.promotion || null };
  });
  /* 玩家是候选人：考察前副市长（未入常）-> 落选后仍副市长；
   * 县委书记 -> 晋升入常。两条身份线各跑12+12月。 */
  function switchRun(phases) {
    const s = {}; MC.init(s); const core = s.core2; core.seed = SEED; core.month = 1;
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
        if (month < 24) MC.advanceMonth(core, SEED);
      }
      const me = core.team.members.find(m => m.isPlayer);
      const profile = MC.seatProfileFor(input);
      result[name] = { counts, firstMonthTitles: titles,
        playerRole: core.team.playerRole, gaopeiKey: core.team.gaopeiKey,
        lv: profile.lv, rank: profile.rank, promotion: profile.promotion || null,
        myStanding: me && me.standing, myGovMember: me && me.govMember,
        standingContestLoser: me && me.standingContestLoser,
        teamMembers: core.team.members.length,
        standingCount: core.team.members.filter(m => m.standing).length };
    });
    result.achievement = Math.round(core.ledgers.achievement * 10) / 10;
    return result;
  }
  out.switchScenario = {
    loserVice: switchRun([
      ['考察前副市长（未入常）', { line: 'housing', band: 'city', kind: 'deputy',
        scope: 'government', sys: 'gov', title: '副市长', teamRole: 'viceStanding',
        teamScenario: { standingContestPending: true } }],
      ['考察落选后副市长（仍未入常）', INPUTS.contestLoserCity]]),
    winnerSecretary: switchRun([
      ['考察前县委书记', INPUTS.countySec],
      ['晋升入常市委常委兼县委书记', INPUTS.cityStandingCounty]]),
    winnerVice: switchRun([
      ['考察前副市长（未入常）', { line: 'housing', band: 'city', kind: 'deputy',
        scope: 'government', sys: 'gov', title: '副市长', teamRole: 'viceStanding',
        teamScenario: { standingContestPending: true } }],
      ['考察胜出常委副市长', INPUTS.contestWinnerViceCity]])
  };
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
console.log(JSON.stringify(out, null, 1));
