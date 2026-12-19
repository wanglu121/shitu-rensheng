'use strict';
/* 高配纵向双重身份验收：四座位60月构成/双账、与普通书记选项重合度、
 * 座位切换、县市省与36线9岗位不回退、四策略分叉。
 * 用法：node _dev/leadership-gaopei-validation.js > /tmp/gaopei.json */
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
  streetHead: { line: 'gov', band: 'county', kind: 'chief', scope: 'territorial', sys: 'gov', title: '街道主任', territorial: true, platformType: 'street' }
};
const FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
function pct(n, d) { return d ? Math.round(n / d * 1000) / 10 : 0; }
function summarize(r, sampleMonth) {
  const core = r.core;
  const shown = core.matters.filter(m => m.inboxMonth);
  const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : 0;
  const sample = sampleMonth && r.samples[sampleMonth - 1] ?
    r.samples[sampleMonth - 1].matters.map(m => ({
      kind: m.identityClass, title: m.title, body: m.body, options: m.options })) : undefined;
  const out = {
    role: r.role, title: r.title, inboxTotal: r.inboxTotal, inboxCapacity: r.inboxCapacity,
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
    members: r.members, projects: r.projects, sample,
    _options: shown.flatMap(m => (m.options || []).map(o => o.label)).join(''),
    _bodies: shown.map(m => m.title + m.body).join('')
  };
  delete r.core;
  return out;
}
function run(input, strategy, months, sampleMonth) {
  return summarize(MC.runLeadershipTerm(input, strategy, SEED, months), sampleMonth);
}
function stripNames(text) {
  return String(text)
    .replace(/陈建国|刘秀英|王志强|张丽华|李国栋|赵敏|周文斌|吴海燕|郑天明|孙晓梅|马俊杰|朱红梅|胡永强|郭子健|何雪松|罗玉兰|梁广生|宋佳怡|谢长青|韩冬梅/g, '')
    .replace(/省委书记|省长|副省长|市委书记|市长|副市长|县委书记|县长|副县长|镇委书记|镇长|街道工委书记|街道主任|书记|常委|厅长|局长|部长|主任|秘书长|临湖省|临湖市|临湖县|临河县|临河市|临湖镇|临湖街道|全省|全市|全县|省级|市级|县级|地市|区县|省直|市直|厅局|部门/g, '');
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
const out = { seed: SEED, gaopei: {}, regression: {}, overlap: {}, strategies: {},
  switchScenario: null, lines: null, ninePosts: null };
Object.keys(INPUTS).slice(0, 4).forEach(k => {
  out.gaopei[k] = run(INPUTS[k], 'robust', 60, k === 'cityStandingCounty' ? 1 : 0);
});
['countySec', 'countyHead', 'citySec', 'cityHead', 'provSec', 'provHead',
 'townSec', 'townHead', 'streetSec', 'streetHead'].forEach(k => {
  out.regression[k] = run(INPUTS[k], 'robust', 60);
});
[['cityStandingCounty', 'countySec'], ['cityViceCounty', 'countySec'],
 ['provStandingCity', 'citySec'], ['provViceCity', 'citySec'],
 ['cityStandingCounty', 'citySec'], ['provStandingCity', 'provSec']].forEach(([a, b]) => {
  out.overlap[a + ' vs ' + b] = {
    options: jaccard(out.gaopei[a]._options, out.regression[b]._options),
    bodies: jaccard(out.gaopei[a]._bodies, out.regression[b]._bodies) };
});
Object.values(out.gaopei).concat(Object.values(out.regression))
  .forEach(r => { delete r._options; delete r._bodies; });
['robust', 'harmonious', 'aggressive', 'delay'].forEach(s => {
  const r = run(INPUTS.cityStandingCounty, s, 60);
  out.strategies[s] = { achievement: r.achievement, meetingOutcomes: r.meetingOutcomes,
    identityCounts: r.identityCounts };
});
/* 座位切换：县委书记12月 -> 市委常委兼县委书记12月 -> 市委书记12月 */
(function () {
  const s = {}; MC.init(s); const core = s.core2; core.seed = SEED; core.month = 1;
  const phases = [['县委书记', INPUTS.countySec], ['市委常委兼临河县委书记', INPUTS.cityStandingCounty],
    ['市委书记', INPUTS.citySec]];
  const result = {}; let month = 0;
  phases.forEach(([name, input]) => {
    const counts = { line: 0, team: 0, cross: 0, total: 0 }; const titles = [];
    for (let i = 0; i < 12; i++) {
      month += 1;
      const agenda = MC.buildAgenda(core, MC.seatProfileFor(input));
      agenda.forEach(x => { counts[MC.identityClassOf(core, x)] += 1; counts.total += 1; });
      if (i === 0) titles.push(...agenda.map(x => x.title));
      MC.handleInboxMonth(core, 'robust', null);
      if (month < 36) MC.advanceMonth(core, SEED);
    }
    result[name] = { counts, firstMonthTitles: titles,
      teamBand: core.team && core.team.band, playerRole: core.team && core.team.playerRole,
      gaopeiKey: core.team && core.team.gaopeiKey };
  });
  result.achievement = Math.round(core.ledgers.achievement * 10) / 10;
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
console.log(JSON.stringify(out, null, 1));
