'use strict';
/* 民生四线验收：卫生健康/人力资源和社会保障/公安/文化和旅游。
 * 县主官36个月真实收件箱 + 四策略 + 每线8座位覆盖抽查(各6个月真实收件箱)。
 * 用法：node _dev/lines-batch-livelihood-validation.js [--json] [--write-samples] */
const fs = require('fs');
const path = require('path');
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;

const LINES = {
  health: { name: '卫生健康', chief: '主任', sys: 'gov', inner: '医政医管科',
    county: '临湖县卫生健康委员会', city: '安平市卫生健康委员会', province: '河东省卫生健康委员会', central: '国家卫生健康委员会' },
  hrss: { name: '人力资源和社会保障', chief: '局长', sys: 'gov', inner: '劳动关系科',
    county: '临湖县人力资源和社会保障局', city: '安平市人力资源和社会保障局', province: '河东省人力资源和社会保障厅', central: '人力资源和社会保障部' },
  pub: { name: '公安', chief: '局长', sys: 'police', inner: '治安管理大队',
    county: '临湖县公安局', city: '安平市公安局', province: '河东省公安厅', central: '公安部' },
  culture: { name: '文化和旅游', chief: '局长', sys: 'gov', inner: '文物保护科',
    county: '临湖县文化和旅游局', city: '安平市文化和旅游局', province: '河东省文化和旅游厅', central: '文化和旅游部' }
};
function postFor(line, seatKey) {
  const c = LINES[line];
  const mk = (band, kind, title, dept, mid) => ({ band, kind, title, deptName: dept, sys: c.sys,
    org: mid ? { top: dept, mid, band } : { top: dept, band } });
  return {
    'county-staff': ['县科员', mk('county', 'staff', '科员', c.county, '办公室')],
    'county-inner': ['县内设', mk('county', 'inner', '科长', c.county, c.inner)],
    'county-deputy': ['县副职', mk('county', 'deputy', '副' + c.chief, c.county)],
    'county-chief': ['县主官', mk('county', 'chief', c.chief, c.county)],
    'city-chief': ['市主官', mk('city', 'chief', c.chief, c.city)],
    'province-inner': ['省内设', mk('province', 'inner', '处长', c.province, c.inner)],
    'central-inner': ['部委内设', mk('central', 'inner', '处长', c.central, c.inner)],
    'central-chief': ['部委主官', mk('central', 'chief', c.chief, c.central)]
  }[seatKey];
}
const SEAT_KEYS = ['county-staff', 'county-inner', 'county-deputy', 'county-chief',
  'city-chief', 'province-inner', 'central-inner', 'central-chief'];

function pct(n, d) { return d ? Math.round(n / d * 1000) / 10 : 0; }
function runPost(name, post, months, strategy = 'robust') {
  const s = { seed: 20261218, date: { y: 2027, m: 3 }, attrs: {}, cvLog: [],
    post: JSON.parse(JSON.stringify(post)) };
  MC.init(s); s.core2.month = 1;
  const rows = [], briefings = [], samples = [];
  for (let month = 1; month <= months; month++) {
    ST.svc.gen.monthly(s);
    const initial = ST.svc.gen.instances(s);
    initial.filter(i => !i.briefing).forEach(i => rows.push({
      post: name, month, title: i.title, body: i.body, seedId: i.seedId, seedLine: i.seedLine,
      matterId: i.matterId, projectId: i.projectId || null, inboxSourceKind: i.inboxSourceKind,
      returnCount: i.returnCount || 0,
      crossLineRole: i.adapter && i.adapter.crossLineRole || null,
      coordinationRole: i.adapter && i.adapter.coordinationRole || null,
      personalOpts: i.personalOpts.map(o => o.text),
      dispositionOpts: i.dispositionOpts.map(o => o.text) }));
    const briefing = initial.find(i => i.briefing);
    if (briefing) briefings.push({ post: name, month, title: briefing.title, body: briefing.body });
    if (month <= 3) samples.push({ month, items: initial.map(i => ({
      title: i.title, body: i.body, personalOpts: i.personalOpts.map(o => o.text),
      dispositionOpts: i.dispositionOpts.map(o => o.text),
      inboxSourceKind: i.inboxSourceKind, attentionCost: i.attentionCost, briefing: !!i.briefing })) });
    for (let guard = 0; guard < 30; guard++) {
      const open = ST.svc.gen.instances(s).filter(i => !i.done); if (!open.length) break;
      const ins = open[0]; let idx = -1;
      if (ins.briefing) idx = 0;
      else if (ins.personalAvailable) idx = ins.opts.findIndex(o => o.personal && o.decide === strategy);
      if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition ===
        (strategy === 'delay' ? 'defer-observe' : strategy === 'aggressive' ? 'push-downward' : 'delegate-deputy'));
      if (idx < 0) idx = ins.opts.findIndex(o => o.core2Disposition);
      if (idx < 0) idx = ins.opts.findIndex(o => o.available !== false);
      const rec = ST.svc.gen.resolve(s, ins.uid, idx);
      if (!rec) throw new Error(name + ' month ' + month + ' resolve failed ' + ins.title);
    }
    if (month < months) { MC.advanceMonth(s.core2, s.seed); s.date.m++;
      if (s.date.m > 12) { s.date.m = 1; s.date.y++; } }
  }
  const profile = MC.profileForState(s);
  return { name, profile: { id: profile.id, line: profile.line, band: profile.band, seat: profile.seat,
      sys: profile.sys, attention: profile.attention, verbs: profile.verbs,
      resources: profile.resources.slice(0, 5), forbidden: profile.forbidden },
    rows, briefings, samples, ledgers: { ...s.core2.ledgers },
    perfHistory: s.core2.perfHistory.slice(),
    projects: s.core2.projects.map(p => ({ id: p.id, name: p.name, line: p.line, band: p.band,
      status: p.status, progress: Math.round(p.progress), quality: Math.round(p.quality),
      debt: Math.round(p.debt), legitimacy: Math.round(p.legitimacy), support: Math.round(p.support),
      risk: Math.round(p.risk), responsibility: p.responsibility,
      achievementCredited: Math.round(p.achievementCredited * 10) / 10 })),
    achievementLedger: s.core2.achievementLedger.slice() };
}

const ALL_PROJECT_NAMES = Object.values(MC.LINE_PROFILES)
  .flatMap(lp => lp.projects.map(p => ({ line: lp.line || null, name: p.name })));
/* LINE_PROFILES 条目未必带 line 字段，用键补齐。 */
const PROJECT_OWNER = {};
Object.entries(MC.LINE_PROFILES).forEach(([line, lp]) =>
  lp.projects.forEach(p => { PROJECT_OWNER[p.name] = line; }));

const isReturn = x => x.returnCount > 0 ||
  ['disposition-return', 'consequence'].includes(x.inboxSourceKind);

function summarizeRun(r, line, months) {
  const rows = r.rows;
  const groups = {}; rows.forEach(x => { const k = x.personalOpts.join('|');
    groups[k] = (groups[k] || 0) + 1; });
  const curated = rows.filter(x => x.seedId && x.seedId.startsWith(line + '-')).length;
  const contamination = r.briefings.filter(b =>
    Object.entries(PROJECT_OWNER).some(([name, owner]) => owner !== line && b.body.includes(name))).length;
  return { post: r.name, line, profile: r.profile, inbox: rows.length,
    perMonth: Math.round(rows.length / months * 10) / 10,
    minInboxMonth: Math.min(...Array.from({ length: months },
      (_, i) => rows.filter(x => x.month === i + 1).length)),
    emptyMonths: months - new Set(rows.map(x => x.month)).size,
    fresh: rows.filter(x => x.inboxSourceKind === 'fresh-seed').length,
    returns: rows.filter(isReturn).length,
    returnPct: pct(rows.filter(isReturn).length, rows.length),
    curated, curatedPct: pct(curated, rows.length),
    ownLine: rows.filter(x => x.seedLine === line).length,
    ownLinePct: pct(rows.filter(x => x.seedLine === line).length, rows.length),
    crossLine: rows.filter(x => x.crossLineRole).length,
    crossLinePct: pct(rows.filter(x => x.crossLineRole).length, rows.length),
    otherLineNoFrame: rows.filter(x => x.seedLine && x.seedLine !== line &&
      !x.crossLineRole && !x.coordinationRole).length,
    uniqueSeeds: new Set(rows.map(x => x.seedId)).size,
    seedRepeats: rows.length - new Set(rows.map(x => x.seedId)).size,
    distinctOptionGroups: Object.keys(groups).length,
    repeatedOptionGroupPct: pct(
      Object.values(groups).filter(n => n >= 3).reduce((a, b) => a + b, 0), rows.length),
    briefingContamination: contamination,
    briefingInternalTerms: r.briefings.filter(b =>
      /auto-settled|fresh-seed|disposition-return|seedId/.test(b.body)).length,
    ledgers: Object.fromEntries(Object.entries(r.ledgers).map(([k, v]) => [k, Math.round(v * 10) / 10])),
    perfHistory: r.perfHistory,
    projects: r.projects.filter(p => p.line === line),
    otherBandProjects: r.projects.filter(p => p.line === line && p.band !== r.profile.band).length,
    achievementSources: r.achievementLedger.map(a =>
      ({ kind: a.kind, amount: Math.round(a.amount * 10) / 10, projectId: a.projectId, reason: a.reason })) };
}

/* 越权文本启发式：只查亲自选项，不查正文红线叙述。 */
const OVERREACH = {
  staff: /批准定点资格|决定待遇发放|决定案件定性|批准文物修缮|对外拍板|承诺处置结果/,
  inner: /决定待遇发放|决定案件定性|批准文物修缮/,
  deputy: /决定待遇发放|决定案件定性/,
};
function coverageCheck(line, seatKey, r) {
  const rows = r.rows;
  const kind = seatKey.includes('staff') ? 'staff' : seatKey.includes('inner') ? 'inner' :
    seatKey.includes('deputy') ? 'deputy' : 'chief';
  const patterns = [];
  if (OVERREACH[kind]) patterns.push(OVERREACH[kind]);
  
  const overreach = rows.filter(x => patterns.some(re =>
    x.personalOpts.some(o => re.test(o))));
  const badDispositions = (kind === 'staff' || kind === 'inner')
    ? rows.filter(x => x.dispositionOpts.some(o => /交办副职|压给下级/.test(o))) : [];
  const markers = {
    'county-staff': /不能承诺|承办核查|查清.*事实/,
    'county-inner': /本科室|报.*审定|把关/,
    'county-deputy': /分管领域|报主官|请示/,
    'county-chief': /本县|本级主官|决策门槛|红线是/,
    'city-chief': /区县|市级层面/,
    'province-inner': /省级层面|省级.*口径|试点市县/,
    'central-inner': /中央层面|全国规则|试点省份/,
    'central-chief': /中央层面|全国规则|试点省份/
  }[seatKey];
  const markerHits = rows.filter(x => markers.test(x.title + ' ' + x.body)).length;
  const summary = summarizeRun(r, line, 6);
  return { seat: seatKey, label: r.name, profileLine: r.profile.line, band: r.profile.band,
    seatId: r.profile.seat, attention: r.profile.attention, verbs: r.profile.verbs,
    inbox: summary.inbox, perMonth: summary.perMonth, minInboxMonth: summary.minInboxMonth,
    emptyMonths: summary.emptyMonths, returnPct: summary.returnPct,
    curatedPct: summary.curatedPct, ownLinePct: summary.ownLinePct,
    crossLinePct: summary.crossLinePct, otherLineNoFrame: summary.otherLineNoFrame,
    briefingContamination: summary.briefingContamination,
    briefingInternalTerms: summary.briefingInternalTerms,
    overreachCount: overreach.length,
    overreachExamples: overreach.slice(0, 3).map(x => x.title + ' :: ' + x.personalOpts.join(' / ')),
    badDispositionCount: badDispositions.length,
    decisionMarkerHits: markerHits, decisionMarkerPct: pct(markerHits, rows.length),
    sampleTitles: rows.slice(0, 4).map(x => x.title) };
}

const lineRuns = {}, lineSummary = {}, coverage = {}, strategies = {};
for (const line of Object.keys(LINES)) {
  const [name, post] = postFor(line, 'county-chief');
  lineRuns[line] = runPost(LINES[line].name + name, post, 36);
  lineSummary[line] = summarizeRun(lineRuns[line], line, 36);
  coverage[line] = SEAT_KEYS.map(seatKey => {
    if (seatKey === 'county-chief') {
      const r36 = lineRuns[line];
      const r6 = { ...r36, rows: r36.rows.filter(x => x.month <= 6),
        briefings: r36.briefings.filter(b => b.month <= 6) };
      return coverageCheck(line, seatKey, r6);
    }
    const [n, p] = postFor(line, seatKey);
    return coverageCheck(line, seatKey, runPost(LINES[line].name + n, p, 6));
  });
  strategies[line] = {};
  for (const strategy of ['robust', 'aggressive', 'harmonious', 'delay']) {
    const r = MC.runLineTerm(line, strategy, 20261218, 36);
    strategies[line][strategy] = {
      ledgers: Object.fromEntries(Object.entries(r.ledgers).map(([k, v]) => [k, Math.round(v * 10) / 10])),
      perfHistory: r.perfHistory,
      projects: r.projects.map(p => ({ id: p.id, status: p.status,
        progress: Math.round(p.progress), quality: Math.round(p.quality),
        debt: Math.round(p.debt), legitimacy: Math.round(p.legitimacy),
        support: Math.round(p.support), risk: Math.round(p.risk),
        achievementCredited: Math.round(p.achievementCredited * 10) / 10 })),
      achievementSources: r.achievementLedger.map(a => a.kind + ':' + Math.round(a.amount * 10) / 10) };
  }
}

/* 盲测代理：遮部门名/项目名后按权力资源词分类；非真人盲测。 */
const blindRules = {
  health: /医院|医保|床位|医护|疫情|疾控|疫苗|患者|定点机构/g,
  hrss: /社保|就业|欠薪|劳动|工伤|失业|职称|培训补贴|劳动者/g,
  pub: /公安|警力|案件|治安|刑侦|反诈|户籍|交管|出入境|立案/g,
  culture: /文物|非遗|景区|游客|旅游|演出|文化馆|图书馆/g
};
function mask(text) {
  return String(text).replace(/卫生健康委员会|人力资源和社会保障局|公安局|文化和旅游局/g, '[部门]');
}
const blindRows = [];
for (const [line, r] of Object.entries(lineRuns)) {
  r.rows.filter(x => x.month <= 6 && x.inboxSourceKind === 'fresh-seed').forEach(x => {
    const text = mask(x.title + ' ' + x.body + ' ' + x.personalOpts.join(' '));
    const scores = Object.fromEntries(Object.entries(blindRules)
      .map(([k, re]) => [k, (text.match(re) || []).length]));
    const predicted = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    blindRows.push({ line, predicted, correct: predicted === line, scores, title: mask(x.title) });
  });
}
const blind = { total: blindRows.length, correct: blindRows.filter(x => x.correct).length,
  accuracy: pct(blindRows.filter(x => x.correct).length, blindRows.length),
  byLine: Object.fromEntries(Object.keys(LINES).map(line => {
    const xs = blindRows.filter(x => x.line === line);
    return [line, { total: xs.length, correct: xs.filter(x => x.correct).length,
      accuracy: pct(xs.filter(x => x.correct).length, xs.length) }]; })),
  misses: blindRows.filter(x => !x.correct).slice(0, 12) };

const result = { lineSummary, coverage, strategies, blind,
  toolboxes: Object.fromEntries(Object.keys(LINES).map(line => [line, {
    toolbox: MC.LINE_PROFILES[line].toolbox,
    projects: MC.LINE_PROFILES[line].projects.map(p => p.name),
    matterCount: MC.LINE_PROFILES[line].matters.length }])) };

if (process.argv.includes('--write-samples')) {
  const dir = path.join(__dirname, '..', '..', '..', 'your_files');
  for (const [line, r] of Object.entries(lineRuns)) {
    const lines = [`# ${r.name}前3个月真实收件箱样本`, '',
      '真实运行时经 gen.monthly/gen.instances/gen.resolve 展示与办理；能亲自办选稳健项，注意力不足交办副职。', ''];
    r.samples.forEach(m => { lines.push(`## 第${m.month}月`, '');
      m.items.forEach((i, idx) => { lines.push(`### ${idx + 1}. ${i.title}`, '', i.body, '',
        `- 来源：${i.inboxSourceKind}；注意力：${i.attentionCost}`, '- 亲自选项：');
        i.personalOpts.forEach((o, j) => lines.push(`  ${j + 1}. ${o}`));
        if (i.dispositionOpts.length) { lines.push('- 处置选项：');
          i.dispositionOpts.forEach((o, j) => lines.push(`  ${j + 1}. ${o}`)); }
        lines.push(''); }); });
    fs.writeFileSync(path.join(dir, `lines-batch-livelihood-${line}-sample.md`), lines.join('\n'));
  }
}
if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
else console.log(JSON.stringify({ lineSummary, coverage, strategies, blind }, null, 2));
