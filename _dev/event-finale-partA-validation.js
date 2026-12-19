'use strict';
/* 事件系统收尾段A验收：交叉/升级真实化、池轮换重复、旧种子形态压降、
 * 移交口条线承载。逐月捕获玩家实际看到的收件箱（标题/正文/选项原文），
 * 同口径可跑改前基线与改后。用法：
 * node _dev/event-finale-partA-validation.js > /tmp/partA.json */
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
  viceSocialCity: { line: 'edu', band: 'city', kind: 'deputy', scope: 'government', sys: 'gov', title: '副市长', teamRole: 'viceSocial', teamScenario: { gaopeiKey: 'cityViceCounty' } },
  viceSocialProv: { line: 'edu', band: 'province', kind: 'deputy', scope: 'government', sys: 'gov', title: '副省长', teamRole: 'viceSocial', teamScenario: { gaopeiKey: 'provViceCity' } },
  townOrg: { line: 'gov', band: 'town', kind: 'deputy', scope: 'territorial', sys: 'party', title: '组织委员兼宣传委员', territorial: true, platformType: 'township' },
  streetVice: { line: 'gov', band: 'county', kind: 'deputy', scope: 'territorial', sys: 'gov', title: '街道副主任', territorial: true, platformType: 'street', areas: ['民政救助初审', '社区与网格'] },
  gaopeiCityStanding: { line: 'party-lead', band: 'city', kind: 'chief', scope: 'committee', sys: 'party', title: '市委常委兼临河县委书记', gaopei: { key: 'cityStandingCounty' } },
  gaopeiCityVice: { line: 'gov', band: 'city', kind: 'chief', scope: 'government', sys: 'gov', title: '副市长兼临河县委书记', gaopei: { key: 'cityViceCounty' } },
  gaopeiProvStanding: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '省委常委兼临河市委书记', gaopei: { key: 'provStandingCity' } },
  gaopeiProvVice: { line: 'gov', band: 'province', kind: 'chief', scope: 'government', sys: 'gov', title: '副省长兼临河市委书记', gaopei: { key: 'provViceCity' } },
  linjiang: { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '政议局委员兼临江省委书记', gaopei: { key: 'centralLinjiang' } }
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

function kindKey(m) {
  if (m.meeting && m.meeting.topic) return 'meeting:' + (m.meeting.topic.domain || '') + ':' + (m.meeting.topic.meeting || '');
  if (m.escalation && m.escalation.trigger) return 'real-escalation:' + m.escalation.trigger;
  if (m.adapter && m.adapter.form && m.source === 'legacy-seed-supply') return 'legacy:' + m.adapter.form;
  if (m.context && m.context.form) return 'curated:' + m.context.form;
  if (m.team && m.team.kind) return (m.source || 'team') + ':' + m.team.kind;
  return m.inboxSourceKind || m.source || 'other';
}
function topicKey(m) {
  if (m.meeting && m.meeting.topic) return '议题:' + m.meeting.topic.title;
  const obj = (m.context && m.context.object) || m.topic || '';
  const form = (m.adapter && m.adapter.form) || (m.context && m.context.form) ||
    (m.team && m.team.kind) || '';
  return (m.seedLine || m.portfolioLine || '') + '|' + (obj || m.title) + (form ? ':' + form : '');
}
function signatureKey(m) {
  return kindKey(m) + '|' + topicKey(m) + '|' + (m.complication || '');
}
function capture(input, strategy, months) {
  const s = {}; MC.init(s); const core = s.core2; core.seed = SEED;
  const profile = MC.seatProfileFor(input);
  core.month = 1; core.seatProfileId = profile.id; core.seatProfile = profile;
  const rows = [], monthSamples = [];
  for (let month = 1; month <= months; month++) {
    const agenda = MC.buildAgenda(core, profile);
    const snap = agenda.map(m => ({
      month, id: m.id, seedId: m.seedId, title: m.title, body: m.body,
      options: MC.optionsForMatter(m).map(o => o.label),
      source: m.source, inboxSourceKind: m.inboxSourceKind,
      identityClass: MC.identityClassOf(core, m),
      portfolioLine: m.portfolioLine || null, seedLine: m.seedLine || null,
      kindKey: kindKey(m), topicKey: topicKey(m), signatureKey: signatureKey(m),
      complication: m.complication || null, place: m.place || null,
      form: (m.adapter && m.adapter.form) || null,
      isReturn: MC.isReturnMatter(m),
      escalation: m.escalation ? JSON.parse(JSON.stringify(m.escalation)) : null,
      transferredLine: !!m.transferredLine
    }));
    rows.push(...snap);
    monthSamples.push(snap);
    MC.handleInboxMonth(core, strategy, null);
    if (month < months) MC.advanceMonth(core, SEED);
    else { MC.advanceProjects(core, SEED); MC.closePerfYear(core); }
  }
  return { profile, core, rows, monthSamples };
}
function repetition(rows) {
  function stat(keyFn) {
    const counts = {};
    rows.forEach(r => { const k = keyFn(r); counts[k] = (counts[k] || 0) + 1; });
    const uniq = Object.keys(counts).length;
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0] || ['', 0];
    return { unique: uniq, repeatRate: pct(rows.length - uniq, rows.length),
      topKey: top[0], topCount: top[1], topShare: pct(top[1], rows.length) };
  }
  return {
    total: rows.length,
    kind: stat(r => r.kindKey),
    topic: stat(r => r.topicKey),
    optionGroup: stat(r => r.options.join('|')),
    signature: stat(r => r.signatureKey),
    title: stat(r => r.title)
  };
}
function summarize(cap, months) {
  const rows = cap.rows;
  const identity = { line: 0, team: 0, cross: 0 };
  rows.forEach(r => { identity[r.identityClass] += 1; });
  const cross = rows.filter(r => r.identityClass === 'cross');
  const crossReal = cross.filter(r => r.escalation && r.escalation.originMatterId);
  const esc = rows.filter(r => r.escalation && r.escalation.originMatterId);
  const legacy = rows.filter(r => r.source === 'legacy-seed-supply');
  const formCounts = {};
  legacy.forEach(r => { formCounts[r.form || 'none'] = (formCounts[r.form || 'none'] || 0) + 1; });
  return {
    title: cap.profile.title, months,
    inboxTotal: rows.length, inboxCapacity: months * (cap.profile.inboxSize || 6),
    emptyMonths: months - new Set(rows.map(r => r.month)).size,
    identityCounts: identity,
    identityShare: { line: pct(identity.line, rows.length), team: pct(identity.team, rows.length), cross: pct(identity.cross, rows.length) },
    returns: rows.filter(r => r.isReturn).length,
    returnShare: pct(rows.filter(r => r.isReturn).length, rows.length),
    frameworkHits: rows.filter(r => FRAMEWORK.test(r.title + r.body + r.options.join(''))).length,
    achievement: r1(cap.core.ledgers.achievement),
    ledgers: { trust: r1(cap.core.ledgers.trust), team: r1(cap.core.ledgers.team),
      rep: r1(cap.core.ledgers.rep), risk: r1(cap.core.ledgers.risk) },
    repetition: repetition(rows),
    crossTotal: cross.length, crossReal: crossReal.length,
    crossRealShare: pct(crossReal.length, cross.length),
    crossTriggers: crossReal.reduce((a, r) => { a[r.escalation.trigger] = (a[r.escalation.trigger] || 0) + 1; return a; }, {}),
    escalationTotal: esc.length,
    escalationTriggers: esc.reduce((a, r) => { a[r.escalation.trigger] = (a[r.escalation.trigger] || 0) + 1; return a; }, {}),
    legacyTotal: legacy.length, legacyForms: formCounts,
    legacyFormShare: Object.fromEntries(Object.entries(formCounts).map(([k, v]) => [k, pct(v, legacy.length)])),
    sources: rows.reduce((a, r) => { a[r.source] = (a[r.source] || 0) + 1; return a; }, {})
  };
}

function captureSegments(segments, strategy) {
  const s = {}; MC.init(s); const core = s.core2; core.seed = SEED; core.month = 1;
  const segRows = [];
  segments.forEach(seg => {
    const profile = MC.seatProfileFor(seg.input);
    core.seatProfileId = profile.id; core.seatProfile = profile;
    const rows = [];
    for (let i = 0; i < seg.months; i++) {
      const agenda = MC.buildAgenda(core, profile);
      agenda.forEach(m => rows.push({
        month: core.month, title: m.title, body: m.body,
        options: MC.optionsForMatter(m).map(o => o.label),
        source: m.source, identityClass: MC.identityClassOf(core, m),
        portfolioLine: m.portfolioLine || null, seedLine: m.seedLine || null,
        kindKey: kindKey(m), topicKey: topicKey(m), signatureKey: signatureKey(m),
        form: (m.adapter && m.adapter.form) || null, isReturn: MC.isReturnMatter(m),
        escalation: m.escalation ? JSON.parse(JSON.stringify(m.escalation)) : null,
        complication: m.complication || null, place: m.place || null
      }));
      MC.handleInboxMonth(core, strategy || 'robust', null);
      MC.advanceMonth(core, SEED);
    }
    segRows.push({ label: seg.label, profileTitle: profile.title, place: profile.place || null,
      placeProfile: MC.placeProfileFor ? MC.placeProfileFor(profile) : null,
      rows, repetition: repetition(rows),
      frameworkHits: rows.filter(r => FRAMEWORK.test(r.title + r.body + r.options.join(''))).length,
      identityCounts: rows.reduce((a, r) => { a[r.identityClass] += 1; return a; }, { line: 0, team: 0, cross: 0 }),
      crossReal: rows.filter(r => r.identityClass === 'cross' && r.escalation && r.escalation.originMatterId).length,
      crossTotal: rows.filter(r => r.identityClass === 'cross').length,
      sample: rows.slice(0, 8) });
  });
  return { core, segments: segRows,
    achievement: r1(core.ledgers.achievement),
    careerUsed: core.careerUsed ? JSON.parse(JSON.stringify(core.careerUsed)) : null };
}
const PLACE_NAMES = ['临湖县','青岭县','临湖市','安平市','临湖省','河东省','临湖镇','青山镇','临湖街道','望岳街道','临江省','临河县','临河市'];
function deplaced(text) {
  let out = String(text || '');
  PLACE_NAMES.forEach(n => { out = out.split(n).join('〈地〉'); });
  return out.replace(/[0-9]+/g, '#');
}
function overlap(aRows, bRows) {
  function share(keyFn) {
    const aSet = new Set(aRows.map(keyFn));
    return pct(bRows.filter(r => aSet.has(keyFn(r))).length, bRows.length);
  }
  return {
    titleExact: share(r => r.title),
    titleDeplaced: share(r => deplaced(r.title)),
    bodyDeplacedExact: share(r => deplaced(r.body)),
    topic: share(r => r.topicKey),
    kind: share(r => r.kindKey),
    signature: share(r => r.signatureKey),
    optionGroup: share(r => r.options.join('|'))
  };
}
const out = { seed: SEED, chiefs60: {}, dual36: {}, lines36: {}, linesAgg: null,
  gaopei60: {}, central60: {}, receiver36: {}, strategies: {}, sample: null,
  legacySupplyFloor: null, paths: {}, placeCompare: null };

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
['gaopeiCityStanding','gaopeiCityVice','gaopeiProvStanding','gaopeiProvVice','linjiang'].forEach(k => {
  out.gaopei60[k] = summarize(capture(INPUTS[k], 'robust', 60), 60);
});
/* 接收移交口副职：构成按 identity × 是否移交线 × 来源拆 */
['viceSocialCity','viceSocialProv'].forEach(k => {
  const cap = capture(INPUTS[k], 'robust', 36);
  const sum = summarize(cap, 36);
  const dual = MC.dualIdentityFor(cap.profile);
  const tLines = dual && dual.transferredBlocks
    ? [...new Set(dual.transferredBlocks.flatMap(b => b.lines))] : [];
  const transferred = cap.rows.filter(r => tLines.includes(r.portfolioLine || r.seedLine));
  sum.transferredLines = tLines;
  sum.transferredTotal = transferred.length;
  sum.transferredByIdentity = transferred.reduce((a, r) => { a[r.identityClass] = (a[r.identityClass] || 0) + 1; return a; }, {});
  sum.transferredBySource = transferred.reduce((a, r) => { a[r.source] = (a[r.source] || 0) + 1; return a; }, {});
  sum.transferredLineSeed = transferred.filter(r => r.identityClass === 'line' &&
    (r.source === 'legacy-seed-supply' || /-seed$/.test(r.source || ''))).length;
  out.receiver36[k] = sum;
});
/* 36线县主官36月 */
const allLineRows = [];
Object.keys(LINES).forEach(line => {
  const input = { line, band: 'county', kind: 'chief',
    scope: line === 'gov' ? 'government' : 'department', sys: LINES[line],
    standing: DUAL_LINES.includes(line) || undefined };
  const cap = capture(input, 'robust', 36);
  const sum = summarize(cap, 36);
  sum.dualSeat = DUAL_LINES.includes(line) || line === 'gov';
  out.lines36[line] = sum;
  cap.rows.forEach(r => allLineRows.push(Object.assign({ line }, r)));
});
(function () {
  const legacy = allLineRows.filter(r => r.source === 'legacy-seed-supply');
  const formCounts = {};
  legacy.forEach(r => { formCounts[r.form || 'none'] = (formCounts[r.form || 'none'] || 0) + 1; });
  const perLineRep = Object.values(out.lines36).map(x => x.repetition);
  const median = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  out.linesAgg = {
    inboxTotal: allLineRows.length,
    emptyMonths: Object.values(out.lines36).reduce((a, x) => a + x.emptyMonths, 0),
    frameworkHits: Object.values(out.lines36).reduce((a, x) => a + x.frameworkHits, 0),
    returnShareMedian: median(Object.values(out.lines36).map(x => x.returnShare)),
    legacyTotal: legacy.length, legacyForms: formCounts,
    legacyFormShare: Object.fromEntries(Object.entries(formCounts).map(([k, v]) => [k, pct(v, legacy.length)])),
    legacyShareOfInbox: pct(legacy.length, allLineRows.length),
    repetitionMedian: {
      kind: median(perLineRep.map(r => r.kind.repeatRate)),
      topic: median(perLineRep.map(r => r.topic.repeatRate)),
      optionGroup: median(perLineRep.map(r => r.optionGroup.repeatRate)),
      signature: median(perLineRep.map(r => r.signature.repeatRate)),
      title: median(perLineRep.map(r => r.title.repeatRate))
    },
    crossTotal: allLineRows.filter(r => r.identityClass === 'cross').length,
    crossReal: allLineRows.filter(r => r.identityClass === 'cross' && r.escalation && r.escalation.originMatterId).length
  };
})();
/* 旧种子供给下限：每线可用形态（语义关后 own/coordination 池的形态构成） */
(function () {
  const templates = ST.content.templates || [];
  const perLine = {};
  Object.keys(LINES).forEach(line => {
    const profile = MC.seatProfileFor({ line, band: 'county', kind: 'chief',
      scope: line === 'gov' ? 'government' : 'department', sys: LINES[line],
      standing: DUAL_LINES.includes(line) || undefined });
    const adj = MC.applyDualIdentityProfile ? MC.applyDualIdentityProfile(profile) : profile;
    const forms = {}; let total = 0;
    templates.forEach(t => {
      const seed = MC.extractSeed(t);
      const cls = MC.seedSupplyClass(adj, seed);
      if (cls === 'reject' || cls === 'cross') return;
      if (!MC.legacySemanticOk(adj, seed)) return;
      const f = MC.legacyForm({ topic: seed.topic || '',
        conflict: seed.conflict || '' });
      forms[f] = (forms[f] || 0) + 1; total += 1;
    });
    perLine[line] = { total, forms,
      formShare: Object.fromEntries(Object.entries(forms).map(([k, v]) => [k, pct(v, total)])),
      curatedMatters: MC.lineMatters(line).length };
  });
  out.legacySupplyFloor = perLine;
})();
/* 四策略分叉抽查：县书记60月 + 组织部长36月 */
['robust','harmonious','aggressive','delay'].forEach(st => {
  const a = summarize(capture(INPUTS.countySec, st, 60), 60);
  const b = summarize(capture(INPUTS.org, st, 36), 36);
  out.strategies[st] = {
    countySec60: { achievement: a.achievement, ledgers: a.ledgers, inboxTotal: a.inboxTotal, crossReal: a.crossReal, escalationTotal: a.escalationTotal },
    org36: { achievement: b.achievement, ledgers: b.ledgers, inboxTotal: b.inboxTotal, crossReal: b.crossReal, crossTotal: b.crossTotal }
  };
});
/* 真实交叉升级样本月：组织部长找第一个含真实交叉的月份原文 */
(function () {
  const cap = capture(INPUTS.org, 'robust', 36);
  const idx = cap.monthSamples.findIndex(ms => ms.some(r => r.identityClass === 'cross' && r.escalation && r.escalation.originMatterId));
  out.sample = idx >= 0 ? { seat: '县委组织部部长', month: idx + 1, matters: cap.monthSamples[idx] }
    : { seat: '县委组织部部长', month: null, matters: cap.monthSamples[1] || [] };
  const cap2 = capture(INPUTS.countyHead, 'robust', 60);
  const idx2 = cap2.monthSamples.findIndex(ms => ms.some(r => r.escalation && r.escalation.originMatterId));
  out.sampleChief = idx2 >= 0 ? { seat: '县长', month: idx2 + 1, matters: cap2.monthSamples[idx2] }
    : { seat: '县长', month: null, matters: [] };
})();

/* 平调路径抽样（生涯级重复控制 + 属地画像） */
(function () {
  const sec = place => ({ line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记', place });
  const head = place => ({ line: 'gov', band: 'county', kind: 'chief', scope: 'government', sys: 'gov', title: '县长', place });
  const provSec = place => ({ line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '省委书记', place });
  const dept = (line, title) => ({ line, band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title });
  const paths = {
    countySecAB: [{ label: '县委书记·临湖县', input: sec('临湖县'), months: 12 },
      { label: '县委书记·青岭县（平调）', input: sec('青岭县'), months: 12 }],
    headCityChiefCountySec: [{ label: '县长·临湖县', input: head('临湖县'), months: 12 },
      { label: '市财政局长·临湖市', input: { line: 'fin', band: 'city', kind: 'chief', scope: 'department', sys: 'gov', title: '市财政局长', place: '临湖市' }, months: 12 },
      { label: '县委书记·青岭县', input: sec('青岭县'), months: 12 }],
    deptRotation: [{ label: '县民政局长', input: dept('mca', '县民政局长'), months: 12 },
      { label: '县财政局长', input: dept('fin', '县财政局长'), months: 12 },
      { label: '县教育局长', input: dept('edu', '县教育局长'), months: 12 },
      { label: '县民政局长（转回）', input: dept('mca', '县民政局长'), months: 12 }],
    provSecAB: [{ label: '省委书记·临湖省', input: provSec('临湖省'), months: 12 },
      { label: '省委书记·河东省（平调）', input: provSec('河东省'), months: 12 }]
  };
  Object.entries(paths).forEach(([k, segs]) => {
    const r = captureSegments(segs, 'robust');
    out.paths[k] = { achievement: r.achievement,
      segments: r.segments.map(sg => ({ label: sg.label, place: sg.place,
        placeProfile: sg.placeProfile, total: sg.rows.length,
        repetition: sg.repetition, frameworkHits: sg.frameworkHits,
        identityCounts: sg.identityCounts, crossReal: sg.crossReal, crossTotal: sg.crossTotal,
        sample: sg.sample })),
      overlaps: r.segments.slice(1).map((sg, i) => ({
        from: r.segments[i].label, to: sg.label,
        vsPrev: overlap(r.segments[i].rows, sg.rows),
        vsFirst: overlap(r.segments[0].rows, sg.rows) })) };
  });
  /* 同座位不同属地（各自新生涯）vs 同属地重跑：去地名重合度 */
  const a = captureSegments([{ label: '县委书记·临湖县', input: sec('临湖县'), months: 12 }], 'robust');
  const b = captureSegments([{ label: '县委书记·青岭县', input: sec('青岭县'), months: 12 }], 'robust');
  const a2 = captureSegments([{ label: '县委书记·临湖县（重跑）', input: sec('临湖县'), months: 12 }], 'robust');
  out.placeCompare = {
    placeA: a.segments[0].placeProfile, placeB: b.segments[0].placeProfile,
    diffPlaceOverlap: overlap(a.segments[0].rows, b.segments[0].rows),
    samePlaceOverlap: overlap(a.segments[0].rows, a2.segments[0].rows),
    sampleA: a.segments[0].sample, sampleB: b.segments[0].sample
  };
})();

console.log(JSON.stringify(out, null, 1));
