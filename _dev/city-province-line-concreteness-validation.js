'use strict';
/* 市/省条线具体化验收：四主官60月后缀残留量化、最高频整句、样本原文，
 * 双重座位36月、县乡镇街道与36线9岗位不回退、四策略分叉。
 * 用法：node _dev/city-province-line-concreteness-validation.js > /tmp/concrete.json */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const SEED = 20261218;
const INPUTS = {
  citySec: { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee', sys: 'party', title: '市委书记' },
  cityHead: { line: 'gov', band: 'city', kind: 'chief', scope: 'government', sys: 'gov', title: '市长' },
  provSec: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '省委书记' },
  provHead: { line: 'gov', band: 'province', kind: 'chief', scope: 'government', sys: 'gov', title: '省长' },
  cityOrg: { line: 'org', band: 'city', kind: 'chief', scope: 'department', sys: 'party', title: '市委组织部部长', standing: true },
  provSuperv: { line: 'superv', band: 'province', kind: 'chief', scope: 'department', sys: 'disc', title: '省纪委书记', standing: true },
  provExec: { line: 'gov', band: 'province', kind: 'exec', scope: 'government', sys: 'gov', title: '常务副省长', standing: true },
  countySec: { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' },
  countyHead: { line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov', title: '县长' },
  townSec: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'party', title: '镇委书记', territorial: true, platformType: 'township' },
  townHead: { line: 'gov', band: 'town', kind: 'chief', scope: 'territorial', sys: 'gov', title: '镇长', territorial: true, platformType: 'township' },
  streetSec: { line: 'gov', band: 'county', kind: 'chief', scope: 'territorial', sys: 'party', title: '街道工委书记', territorial: true, platformType: 'street' },
  streetHead: { line: 'gov', band: 'county', kind: 'chief', scope: 'territorial', sys: 'gov', title: '街道主任', territorial: true, platformType: 'street' }
};
const SUFFIX = /区县盘子怎么分|区县口径和考核怎么定|省级分配公式怎么定|省级口径和试点市县怎么定|定区县分配和考核口径|定省级口径和试点市县|分区县落实|全省统一口径|选点试点|通报排名/;
const FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
function pct(n, d) { return d ? Math.round(n / d * 1000) / 10 : 0; }
function summarize(r, sampleMonth) {
  const core = r.core;
  const shown = core.matters.filter(m => m.inboxMonth);
  const line = shown.filter(m => MC.identityClassOf(core, m) === 'line');
  const suffixHits = shown.filter(m => SUFFIX.test(m.title + m.body + (m.options || []).map(o => o.label).join('')));
  const suffixLine = line.filter(m => SUFFIX.test(m.title + m.body + (m.options || []).map(o => o.label).join('')));
  const sentences = {};
  line.forEach(m => {
    String(m.body || '').split(/[。；]/).map(s => s.trim()).filter(s => s.length >= 8)
      .forEach(s => { sentences[s] = (sentences[s] || 0) + 1; });
    (m.options || []).forEach(o => {
      const tail = String(o.label).split(/[，：]/).pop().trim();
      if (tail.length >= 4) sentences['选项尾：' + tail] = (sentences['选项尾：' + tail] || 0) + 1;
    });
  });
  const topSentences = Object.entries(sentences).sort((a, b) => b[1] - a[1]).slice(0, 8)
    .map(([s, n]) => ({ sentence: s, count: n, shareOfLine: pct(n, line.length) }));
  const titles = {};
  line.forEach(m => { const t = String(m.title).split('：').pop(); titles[t] = (titles[t] || 0) + 1; });
  const topTitleSuffix = Object.entries(titles).sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([s, n]) => ({ suffix: s, count: n, shareOfLine: pct(n, line.length) }));
  const bodyLen = shown.map(m => (m.body || '').length);
  const optLen = shown.flatMap(m => (m.options || []).map(o => o.label.length));
  const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : 0;
  const sample = sampleMonth && r.samples[sampleMonth - 1] ?
    r.samples[sampleMonth - 1].matters.map(m => ({
      kind: m.identityClass, title: m.title, body: m.body, options: m.options })) : undefined;
  const out = {
    inboxTotal: r.inboxTotal, identityCounts: r.identityCounts,
    identityShare: { line: pct(r.identityCounts.line, r.inboxTotal),
      team: pct(r.identityCounts.team, r.inboxTotal), cross: pct(r.identityCounts.cross, r.inboxTotal) },
    returns: r.returns, returnShare: pct(r.returns, r.inboxTotal),
    meetingOutcomes: r.meetingOutcomes,
    achievement: Math.round(r.ledgers.achievement * 10) / 10,
    achievementByAccount: r.achievementByAccount,
    frameworkHits: shown.filter(m => FRAMEWORK.test(m.title + m.body +
      (m.options || []).map(o => o.label).join(''))).length,
    bodyAvg: avg(bodyLen), optionAvg: avg(optLen),
    suffixHits: suffixHits.length, suffixShare: pct(suffixHits.length, shown.length),
    suffixLineHits: suffixLine.length, suffixLineShare: pct(suffixLine.length, line.length),
    lineCount: line.length, topSentences, topTitleSuffix, sample
  };
  delete r.core;
  return out;
}
function run(input, strategy, months, sampleMonth) {
  return summarize(MC.runLeadershipTerm(input, strategy, SEED, months), sampleMonth);
}
const out = { seed: SEED, chiefs: {}, dual: {}, countyRegression: {}, strategies: {}, lines: null, ninePosts: null };
['citySec', 'cityHead', 'provSec', 'provHead'].forEach(k => {
  out.chiefs[k] = run(INPUTS[k], 'robust', 60, (k === 'cityHead' || k === 'provHead') ? 1 : 0);
});
['cityOrg', 'provSuperv', 'provExec'].forEach(k => { out.dual[k] = run(INPUTS[k], 'robust', 36); });
['countySec', 'countyHead', 'townSec', 'townHead', 'streetSec', 'streetHead'].forEach(k => {
  out.countyRegression[k] = run(INPUTS[k], 'robust', 60);
});
['robust', 'harmonious', 'aggressive', 'delay'].forEach(s => {
  const r = run(INPUTS.cityHead, s, 60);
  out.strategies[s] = { achievement: r.achievement, meetingOutcomes: r.meetingOutcomes };
});
/* 36线与9岗位不回退（与市省报告同口径，复用其脚本逻辑的精简版） */
const LINES = ['mca','justice','fin','org','prop','polaff','superv','office','gov','govOffice','dev','tech','fsr','tax','tobacco','health','hrss','pub','culture','mem','housing','transport','agri','court','proc','cyber','edu','audit','water','united','policy','power','data','natres','mee','npc'];
const LINE_META = require('./leadership-city-province-validation.js.meta.json');
function runPost(name, post, months) {
  const s = { seed: SEED, date: { y: 2027, m: 3 }, attrs: {}, cvLog: [], post: JSON.parse(JSON.stringify(post)) };
  MC.init(s); s.core2.month = 1;
  const rows = [];
  for (let month = 1; month <= months; month++) {
    ST.svc.gen.monthly(s);
    ST.svc.gen.instances(s).filter(i => !i.briefing).forEach(i => rows.push({
      month, seedId: i.seedId, seedLine: i.seedLine, inboxSourceKind: i.inboxSourceKind,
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
  const rows = LINES.map(line => {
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
