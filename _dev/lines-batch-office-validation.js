'use strict';
/* 办公综合四线验收：委员会办公厅/政府综合/政府办公厅/发展改革。
 * 县主官36个月真实收件箱 + 四策略 + 每线8座位覆盖抽查(各6个月真实收件箱)。
 * 用法：node _dev/lines-batch-office-validation.js [--json] [--write-samples] */
const fs = require('fs');
const path = require('path');
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;

const LINES = {
  office: { name: '委员会办公厅（室）', chief: '主任', sys: 'party', inner: '督查室',
    county: '临湖县委员会办公室', city: '安平市委员会办公室', province: '河东省委员会办公厅', central: '中央委员会办公厅' },
  gov: { name: '政府综合', chief: '县长', sys: 'gov', inner: '综合科',
    county: '临湖县人民政府', city: '安平市人民政府', province: '河东省人民政府', central: '政务院' },
  govOffice: { name: '政府办公厅（室）', chief: '主任', sys: 'gov', inner: '督查室',
    county: '临湖县人民政府办公室', city: '安平市人民政府办公室', province: '河东省人民政府办公厅', central: '政务院办公厅' },
  dev: { name: '发展改革', chief: '主任', sys: 'gov', inner: '固定资产投资科',
    county: '临湖县发展改革委员会', city: '安平市发展改革委员会', province: '河东省发展改革委员会', central: '国家发展改革委员会' }
};
function postFor(line, seatKey) {
  const c = LINES[line];
  const mk = (band, kind, title, dept, mid) => ({ band, kind, title, deptName: dept, sys: c.sys,
    org: mid ? { top: dept, mid, band } : { top: dept, band } });
  if (line === 'gov') return {
    'county-staff': ['县科员', mk('county', 'staff', '科员', c.county, '综合科')],
    'county-inner': ['县内设', mk('county', 'inner', '综合科科长', c.county, c.inner)],
    'county-deputy': ['县副职', mk('county', 'exec', '常务副县长', c.county)],
    'county-chief': ['县主官', mk('county', 'chief', '县长', c.county)],
    'city-chief': ['市主官', mk('city', 'chief', '市长', c.city)],
    'province-inner': ['省内设', mk('province', 'inner', '综合处处长', c.province, '综合处')],
    'central-inner': ['部委内设', mk('central', 'inner', '综合司司长', c.central, '综合司')],
    'central-chief': ['部委主官', mk('central', 'chief', '总理', c.central)]
  }[seatKey];
  const chiefTitle = line === 'office' && seatKey === 'central-chief' ? '主任' : c.chief;
  return {
    'county-staff': ['县科员', mk('county', 'staff', '科员', c.county, '办公室')],
    'county-inner': ['县内设', mk('county', 'inner', '科长', c.county, c.inner)],
    'county-deputy': ['县副职', mk('county', 'deputy', '副' + c.chief, c.county)],
    'county-chief': ['县主官', mk('county', 'chief', c.chief, c.county)],
    'city-chief': ['市主官', mk('city', 'chief', c.chief, c.city)],
    'province-inner': ['省内设', mk('province', 'inner', '处长', c.province, c.inner)],
    'central-inner': ['部委内设', mk('central', 'inner', '处长', c.central, c.inner)],
    'central-chief': ['部委主官', mk('central', 'chief', chiefTitle, c.central)]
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
  const projectSegment = b => {
    const m = b.body.match(/本线项目：([^。]*)/); return m ? m[1] : '';
  };
  const contamination = r.briefings.filter(b =>
    Object.entries(PROJECT_OWNER).some(([name, owner]) => owner !== line && projectSegment(b).includes(name))).length;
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
    briefingContaminationExamples: r.briefings.filter(b =>
      Object.entries(PROJECT_OWNER).some(([name, owner]) => owner !== line && projectSegment(b).includes(name)))
      .slice(0, 3).map(b => ({ month: b.month, title: b.title,
        owners: Object.entries(PROJECT_OWNER).filter(([name, owner]) => owner !== line && projectSegment(b).includes(name))
          .map(([name, owner]) => owner + ':' + name), body: b.body.slice(0, 500) })),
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
  staff: /批准项目|决定立项|定规划项目盘子|定政府统筹方案|定文稿会议安排|定政务运转安排|承诺补贴|承诺指标|对外拍板|决定公开范围/,
  inner: /批准项目立项|决定政府投资计划|定政府统筹方案|替代主官|决定信访责任|决定保密范围/,
  deputy: /替代主官全局拍板|决定政府投资计划|批准重大项目立项/,
  officeAny: /直接拨付财政资金|替代政府实施项目|决定干部任免|办纪律案件/,
  govAny: /直接决定干部任免|办纪律案件|替代委员会定方向|绕过预算程序拨款/,
  govOfficeAny: /决定干部任免|办纪律案件|替代政府决定重大项目|直接拨付财政资金/,
  devAny: /决定干部任免|办纪律案件|替代财政拨款|干预法院裁判/
};
function coverageCheck(line, seatKey, r) {
  const rows = r.rows;
  const kind = seatKey.includes('staff') ? 'staff' : seatKey.includes('inner') ? 'inner' :
    seatKey.includes('deputy') ? 'deputy' : 'chief';
  const patterns = [];
  if (OVERREACH[kind]) patterns.push(OVERREACH[kind]);
  if (OVERREACH[line + 'Any']) patterns.push(OVERREACH[line + 'Any']);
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
  office: /委员会|文稿|会议纪要|领导日程|督查督办|保密|档案|社会工作|志愿|批示件/g,
  gov: /政府统筹|跨部门|重大项目|民生|刚性|土地|能耗|招商|职责争议|上级.*交办|改革试点|应急统筹|闲置资源/g,
  govOffice: /政务|政府会议|政府公文|信访|公开|热线|机关|用房|车辆|窗口/g,
  dev: /规划|立项|核准|备案|政府投资|产能|商务|外贸|消费|市场|经营主体|药品|能源|价格|储备/g
};
function mask(text) {
  return String(text).replace(/委员会办公厅|县委员会办公室|政府综合|政府办公厅|人民政府办公室|发展改革委员会|发改委/g, '[部门]');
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
    fs.writeFileSync(path.join(dir, `lines-batch-office-${line}-sample.md`), lines.join('\n'));
  }
}
if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
else console.log(JSON.stringify({ lineSummary, coverage, strategies, blind }, null, 2));
