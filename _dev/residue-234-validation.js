'use strict';
/* 残留2/3/4验证（中央尺度/组件库/回访换决策）：同 entity-generator-validation 口径
 * （seed 20261218、robust、topic/signature/title/optionGroup 重复率、
 * 去地名重合、框架词扫描），另加状态派生占比、后果链占比、NPC 主动、
 * 简报自动结算、满箱构成、四策略分叉、30 件生成事项可读性抽样。
 * 用法：node _dev/residue-234-validation.js > /tmp/residue-after.json */
const loaded = require('./_loadall')();
const MC = loaded.svc.matterCore;
const SEED = 20261218;
const FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
function pct(n, d) { return d ? Math.round(n / d * 1000) / 10 : 0; }
function median(xs) { const s = xs.slice().sort((a, b) => a - b);
  return s.length ? s[Math.floor(s.length / 2)] : 0; }
function range(xs) { return xs.length ? [Math.min(...xs), Math.max(...xs)] : [0, 0]; }

const LINE_SYS = {
  mca:'gov', justice:'gov', fin:'gov', org:'party', prop:'party', polaff:'party',
  superv:'disc', office:'party', gov:'gov', govOffice:'gov', dev:'gov', tech:'gov',
  fsr:'gov', tax:'gov', tobacco:'gov', health:'gov', hrss:'gov', pub:'police',
  culture:'gov', mem:'gov', housing:'gov', transport:'gov', agri:'gov',
  court:'court', proc:'procuratorate', cyber:'party', edu:'gov', audit:'gov',
  water:'gov', united:'party', policy:'party', power:'gov', data:'gov',
  natres:'gov', mee:'gov', npc:'peoplecongress'
};
const CHIEFS = {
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
  premier: { line: 'gov', band: 'central', kind: 'chief', scope: 'government', sys: 'gov', title: '政议局常委兼总理' }
};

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
function signatureKey(m) { return kindKey(m) + '|' + topicKey(m) + '|' + (m.complication || ''); }

function capture(input, months, coreIn, seed, strategy) {
  const s = coreIn ? null : {};
  if (!coreIn) MC.init(s);
  const core = coreIn || s.core2;
  core.seed = seed || SEED;
  const profile = MC.seatProfileFor(input);
  if (!coreIn) core.month = 1;
  core.seatProfileId = profile.id; core.seatProfile = profile;
  core.supplyKey = null; core.agenda = null;
  const rows = [], monthSamples = [], compositions = [];
  for (let i = 0; i < months; i++) {
    const agenda = MC.buildAgenda(core, profile);
    compositions.push(JSON.parse(JSON.stringify(core.agenda.composition)));
    const sn = agenda.map(m => ({
      month: core.month, title: m.title, body: m.body,
      options: MC.optionsForMatter(m).map(o => o.label),
      source: m.source, inboxSourceKind: m.inboxSourceKind, channel: m.channel || null,
      identityClass: MC.identityClassOf(core, m),
      topicKey: topicKey(m), signatureKey: signatureKey(m),
      placeMatter: !!(m.context && m.context.placeArchetype),
      archetype: (m.context && m.context.placeArchetype) || null,
      stateTrigger: m.stateDriven ? m.stateDriven.trigger : null,
      stateFresh: m.channel === 'state-driven' && m.createdMonth === core.month,
      consequenceChain: MC.isConsequenceChainMatter(m),
      npcAction: m.stateDriven && m.stateDriven.npc ? m.stateDriven.npc.action : null,
      centralLocalHits: MC.centralLocalFormHits(m.title + m.body +
        MC.optionsForMatter(m).map(o => o.label).join('')),
      decisionClass: (m.context && m.context.decisionClass) ||
        (m.centralScale && m.centralScale.decisionClass) || null,
      returnDecision: (m.context && m.context.returnDecision) || null,
      isReturn: MC.isReturnMatter(m),
      five: m.stateDriven ? {
        actor: (m.actors[0] && m.actors[0].name) || '',
        object: (m.context && m.context.object) || '',
        sticking: (m.context && m.context.sticking) || '',
        whyNow: m.stateDriven.whyNow || '',
        consequence: m.stateDriven.consequence || '',
        options: MC.optionsForMatter(m).length
      } : null
    }));
    rows.push(...sn); monthSamples.push(sn);
    MC.handleInboxMonth(core, strategy || 'robust', null);
    MC.advanceMonth(core, core.seed);
  }
  return { profile, core, rows, monthSamples, compositions };
}
function repetition(rows) {
  function stat(keyFn) {
    const counts = {};
    rows.forEach(r => { const k = keyFn(r); counts[k] = (counts[k] || 0) + 1; });
    const uniq = Object.keys(counts).length;
    return { unique: uniq, repeatRate: pct(rows.length - uniq, rows.length) };
  }
  return { total: rows.length, topic: stat(r => r.topicKey),
    signature: stat(r => r.signatureKey), title: stat(r => r.title),
    optionGroup: stat(r => r.options.join('|')) };
}
function frameworkCount(rows) {
  return rows.filter(r => FRAMEWORK.test(r.title + r.body + r.options.join(''))).length;
}
function stripPlace(text, places) {
  let out = String(text || '');
  (places || []).forEach(p => { if (p) out = out.split(p).join(''); });
  return out.replace(/[一-龥]{2,3}(县|市|省|镇|街道|村|社区)/g, '属地');
}
function overlap(rowsA, rowsB, places) {
  const setA = new Set(rowsA.map(r => stripPlace(r.topicKey, places)));
  const listB = rowsB.map(r => stripPlace(r.topicKey, places));
  const hit = listB.filter(k => setA.has(k)).length;
  const titleA = new Set(rowsA.map(r => stripPlace(r.title, places)));
  const titleHit = rowsB.filter(r => titleA.has(stripPlace(r.title, places))).length;
  return { topicOverlapPct: pct(hit, listB.length), topicHit: hit, topicTotal: listB.length,
    titleOverlapPct: pct(titleHit, rowsB.length) };
}
function stateStats(rows) {
  const state = rows.filter(r => r.channel === 'state-driven');
  const fresh = rows.filter(r => r.stateFresh);
  const chain = rows.filter(r => r.consequenceChain);
  const npc = rows.filter(r => r.npcAction);
  const triggers = {};
  fresh.forEach(r => { triggers[r.stateTrigger] = (triggers[r.stateTrigger] || 0) + 1; });
  return { total: rows.length, stateShare: pct(state.length, rows.length),
    stateFreshShare: pct(fresh.length, rows.length),
    consequenceChainShare: pct(chain.length, rows.length),
    npcCount: npc.length, npcShare: pct(npc.length, rows.length), triggers };
}
function compositionAvg(compositions) {
  const keys = ['freshSeed', 'carryover', 'projectNode', 'routineAnomaly',
    'dispositionReturn', 'consequence', 'authorization', 'emergency', 'team',
    'other'];
  const out = {};
  keys.forEach(k => {
    out[k] = Math.round(compositions.reduce((a, c) => a + (c[k] || 0), 0) /
      Math.max(1, compositions.length) * 100) / 100;
  });
  out.stateDriven = Math.round(compositions.reduce((a, c) => a + ((c.state || {}).driven || 0), 0) / Math.max(1, compositions.length) * 100) / 100;
  out.consequenceChain = Math.round(compositions.reduce((a, c) => a + ((c.state || {}).consequenceChain || 0), 0) / Math.max(1, compositions.length) * 100) / 100;
  out.briefingAuto = Math.round(compositions.reduce((a, c) => a + ((c.state || {}).briefingAuto || 0), 0) / Math.max(1, compositions.length) * 100) / 100;
  out.identity = { line: 0, team: 0, cross: 0 };
  compositions.forEach(c => ['line', 'team', 'cross'].forEach(k => {
    out.identity[k] += (c.identity[k] || 0) / Math.max(1, compositions.length);
  }));
  ['line', 'team', 'cross'].forEach(k => {
    out.identity[k] = Math.round(out.identity[k] * 100) / 100;
  });
  return out;
}

const out = { seed: SEED };
const allStateRows = [], allPoolRows = [];

/* A. 36线县主官 36月 */
out.lines36 = {};
Object.keys(LINE_SYS).forEach(line => {
  const cap = capture({ line, band: 'county', kind: 'chief', scope: 'department',
    sys: LINE_SYS[line], title: '县级' + MC.LINE_PROFILES[line].name + '主官' }, 36);
  const rep = repetition(cap.rows);
  out.lines36[line] = { total: rep.total,
    topicRepeat: rep.topic.repeatRate, signatureRepeat: rep.signature.repeatRate,
    titleRepeat: rep.title.repeatRate, optionRepeat: rep.optionGroup.repeatRate,
    framework: frameworkCount(cap.rows), state: stateStats(cap.rows),
    compositionAvg: compositionAvg(cap.compositions),
    generated: cap.core.stateDriven.generated,
    rejected: cap.core.stateDriven.rejected };
  cap.rows.forEach(r => (r.channel === 'state-driven' ? allStateRows : allPoolRows)
    .push(Object.assign({ seat: line }, r)));
});
const topicRates = Object.values(out.lines36).map(x => x.topicRepeat);
const sigRates = Object.values(out.lines36).map(x => x.signatureRepeat);
out.lines36Summary = { topicMedian: median(topicRates), topicRange: range(topicRates),
  signatureMedian: median(sigRates), signatureRange: range(sigRates),
  framework: Object.values(out.lines36).reduce((a, x) => a + x.framework, 0),
  stateShareMedian: median(Object.values(out.lines36).map(x => x.state.stateShare)),
  stateFreshShareMedian: median(Object.values(out.lines36).map(x => x.state.stateFreshShare)),
  chainShareMedian: median(Object.values(out.lines36).map(x => x.state.consequenceChainShare)),
  rejectedTotal: Object.values(out.lines36).reduce((a, x) => a + x.rejected, 0) };

/* B. 异属地 + 平调 */
function countySecAt(place) { return Object.assign({}, CHIEFS.countySec, { place }); }
const placeA = '河东县', placeB = '随云县';
out.placeArchetypes = { [placeA]: MC.placeProfileFor(placeA, 'county'),
  [placeB]: MC.placeProfileFor(placeB, 'county') };
const capA = capture(countySecAt(placeA), 36);
const capB = capture(countySecAt(placeB), 36);
out.countySecDiffPlace = {
  a: { place: placeA, archetype: out.placeArchetypes[placeA].archetype,
    rep: repetition(capA.rows), framework: frameworkCount(capA.rows),
    state: stateStats(capA.rows) },
  b: { place: placeB, archetype: out.placeArchetypes[placeB].archetype,
    rep: repetition(capB.rows), framework: frameworkCount(capB.rows),
    state: stateStats(capB.rows) },
  overlapBvsA: overlap(capA.rows, capB.rows, [placeA, placeB])
};
const lateralCore = capture(countySecAt(placeA), 36);
const lateral2 = capture(countySecAt(placeB), 36, lateralCore.core);
out.countySecLateral = { overlapSecondVsFirst: overlap(lateralCore.rows, lateral2.rows, [placeA, placeB]),
  repSecond: repetition(lateral2.rows), stateSecond: stateStats(lateral2.rows) };

/* C. 主官 + 主席/总理 60月 */
out.chiefs = {};
const chiefCaps = {};
Object.keys(CHIEFS).forEach(k => {
  const cap = capture(CHIEFS[k], 60);
  chiefCaps[k] = cap;
  const identity = { line: 0, team: 0, cross: 0 };
  cap.rows.forEach(r => { identity[r.identityClass] += 1; });
  out.chiefs[k] = { total: cap.rows.length, rep: repetition(cap.rows),
    identity, framework: frameworkCount(cap.rows), state: stateStats(cap.rows),
    compositionAvg: compositionAvg(cap.compositions),
    generated: cap.core.stateDriven.generated,
    rejected: cap.core.stateDriven.rejected,
    npcLog: cap.core.stateDriven.npcLog.length,
    emptyMonths: 60 - new Set(cap.rows.map(r => r.month)).size };
  cap.rows.forEach(r => (r.channel === 'state-driven' ? allStateRows : allPoolRows)
    .push(Object.assign({ seat: k }, r)));
});

/* D. 四策略分叉（县民政 + 县委书记 36月） */
out.strategies = {};
['robust', 'aggressive', 'harmonious', 'delay'].forEach(strategy => {
  const mca = capture({ line: 'mca', band: 'county', kind: 'chief', scope: 'department',
    sys: 'gov', title: '县民政局长' }, 36, null, SEED, strategy);
  const sec = capture(CHIEFS.countySec, 36, null, SEED, strategy);
  function snap(cap) {
    const c = cap.core;
    return { ledgers: { trust: Math.round(c.ledgers.trust * 10) / 10,
        team: Math.round(c.ledgers.team * 10) / 10,
        rep: Math.round(c.ledgers.rep * 10) / 10,
        risk: Math.round(c.ledgers.risk * 10) / 10,
        achievement: Math.round(c.ledgers.achievement * 10) / 10 },
      perfAvg: c.perfYear.weight ? Math.round(c.perfYear.weighted / c.perfYear.weight * 10) / 10 : 0,
      state: stateStats(cap.rows), framework: frameworkCount(cap.rows) };
  }
  out.strategies[strategy] = { mca: snap(mca), countySec: snap(sec) };
});

/* E. 可读性抽样：确定性随机抽 30 件生成事项 + 五要素自查；
 * 手写池样本并排 10 件。 */
let rngState = SEED;
function rnd() { rngState = (rngState * 1103515245 + 12345) % 2147483648;
  return rngState / 2147483648; }
function shuffle(xs) { const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t;
  } return a; }
const freshState = allStateRows.filter(r => r.stateFresh && r.five);
out.readabilitySample30 = shuffle(freshState).slice(0, 30).map(r => ({
  seat: r.seat, month: r.month, trigger: r.stateTrigger, title: r.title,
  body: r.body, options: r.options,
  fiveCheck: { actor: !!r.five.actor, object: !!r.five.object,
    sticking: !!r.five.sticking, whyNow: !!r.five.whyNow,
    consequence: !!r.five.consequence, options4: r.five.options === 4,
    bodyLen: r.body.length,
    framework: FRAMEWORK.test(r.title + r.body + r.options.join('')) }
}));
out.poolSample10 = shuffle(allPoolRows.filter(r => r.body)).slice(0, 10).map(r => ({
  seat: r.seat, month: r.month, source: r.source, title: r.title,
  body: r.body, options: r.options }));
out.readabilitySummary = {
  sampled: out.readabilitySample30.length,
  fiveComplete: out.readabilitySample30.filter(r =>
    r.fiveCheck.actor && r.fiveCheck.object && r.fiveCheck.sticking &&
    r.fiveCheck.whyNow && r.fiveCheck.consequence && r.fiveCheck.options4).length,
  framework: out.readabilitySample30.filter(r => r.fiveCheck.framework).length,
  avgBodyLen: Math.round(out.readabilitySample30.reduce((a, r) => a + r.fiveCheck.bodyLen, 0) /
    Math.max(1, out.readabilitySample30.length)),
  poolAvgBodyLen: Math.round(out.poolSample10.reduce((a, r) => a + r.body.length, 0) /
    Math.max(1, out.poolSample10.length))
};

/* F. 状态派生月样本 + NPC 主动月样本（原文） */
function monthSample(cap, pred) {
  const idx = cap.monthSamples.findIndex(sn => sn.some(pred));
  return idx < 0 ? null : { month: cap.monthSamples[idx][0].month,
    items: cap.monthSamples[idx].map(r => ({ title: r.title, body: r.body,
      options: r.options, channel: r.channel, source: r.source,
      stateTrigger: r.stateTrigger, npcAction: r.npcAction })) };
}
out.stateMonthSample = monthSample(chiefCaps.countySec,
  r => r.channel === 'state-driven');
out.npcMonthSample = monthSample(chiefCaps.countySec, r => !!r.npcAction);
out.centralMonthSample = monthSample(chiefCaps.chairman,
  r => r.channel === 'state-driven');


/* G. 中央形态审计：主席/总理 60月 + 副总理四席/常委委员抽样 */
function centralAudit(cap) {
  const hits = cap.rows.reduce((a, r) => a + r.centralLocalHits.length, 0);
  const hitRows = cap.rows.filter(r => r.centralLocalHits.length);
  const classes = {};
  cap.rows.forEach(r => { if (r.decisionClass) classes[r.decisionClass] = (classes[r.decisionClass] || 0) + 1; });
  return { total: cap.rows.length, localFormHits: hits,
    hitRowCount: hitRows.length,
    hitSamples: hitRows.slice(0, 5).map(r => ({ title: r.title, hits: r.centralLocalHits })),
    decisionClasses: classes, framework: frameworkCount(cap.rows),
    state: stateStats(cap.rows), rep: repetition(cap.rows) };
}
out.centralAudit = { chairman: centralAudit(chiefCaps.chairman),
  premier: centralAudit(chiefCaps.premier) };
out.centralMonthSamples = {
  chairman: monthSample(chiefCaps.chairman, () => true),
  premier: monthSample(chiefCaps.premier, () => true) };
/* 副总理四席 + 常委/委员代表：双重身份座位 36月 */
const CENTRAL_SEATS = {
  vp1: { line: 'dev', band: 'central', kind: 'chief', scope: 'department', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp1', portfolio: '分管发展改革、财政金融、税务与国资' },
  vp2: { line: 'tech', band: 'central', kind: 'chief', scope: 'department', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp2', portfolio: '分管工业信息、科技、能源与数据' },
  vp3: { line: 'agri', band: 'central', kind: 'chief', scope: 'department', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp3', portfolio: '分管农业农村、水利、自然资源与生态环境' },
  vp4: { line: 'edu', band: 'central', kind: 'chief', scope: 'department', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp4', portfolio: '分管教育、文化旅游、卫生健康、人力资源与民政' },
  npcChair: { line: 'npc', band: 'central', kind: 'chief', scope: 'department', sys: 'peoplecongress', title: '政议局常委兼全国民大常委会主任', teamRole: 'npcChair' },
  superv: { line: 'superv', band: 'central', kind: 'chief', scope: 'department', sys: 'disc', title: '政议局常委兼中央纪委书记', teamRole: 'superv' },
  office: { line: 'office', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '政议局常委兼中央办公厅主任', teamRole: 'office' },
  org: { line: 'org', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '政议局委员兼中央组织部部长', teamRole: 'org' }
};
out.centralSeats = {};
Object.keys(CENTRAL_SEATS).forEach(k => {
  const cap = capture(CENTRAL_SEATS[k], 36);
  out.centralSeats[k] = Object.assign(centralAudit(cap), {
    identity: cap.rows.reduce((a, r) => { a[r.identityClass] = (a[r.identityClass] || 0) + 1; return a; }, {}),
    sampleTitles: cap.rows.slice(0, 8).map(r => r.title) });
});
/* H. 回访决策对象分布（36线+主官全部行） */
const allRows = [];
Object.values(chiefCaps).forEach(c => allRows.push(...c.rows));
const returnRows = allRows.filter(r => r.isReturn || r.returnDecision);
const decisionDist = {};
returnRows.forEach(r => { const k = r.returnDecision || 'none';
  decisionDist[k] = (decisionDist[k] || 0) + 1; });
out.returnDecisionStats = { returnRows: returnRows.length,
  withDecision: returnRows.filter(r => r.returnDecision).length,
  distribution: decisionDist,
  kinshipCited: returnRows.filter(r => /处置回报|《/.test(r.body)).length };

/* I. 样本四处毛病专项审计（2026-12-20 预审修复） */
const TAILS = ['分步推开并公开节点', '规则清单同步下发省份',
  '问责到部长与省委书记', '等常委会定调再下发'];
function tailFreq(rows) {
  const counts = {};
  rows.forEach(r => r.options.forEach(o => {
    const tail = o.includes('，') ? o.slice(o.lastIndexOf('，') + 1) : o;
    counts[tail] = (counts[tail] || 0) + 1;
  }));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const oldTailHits = {};
  TAILS.forEach(t => {
    oldTailHits[t] = rows.reduce((a, r) =>
      a + r.options.filter(o => o.includes(t)).length, 0);
  });
  return { topTails: top, oldTailHits };
}
const chairM1 = chiefCaps.chairman.monthSamples[0];
const premM1 = chiefCaps.premier.monthSamples[0];
function identicalItems(a, b) {
  const key = r => r.title + '|' + r.body + '|' + r.options.join('|');
  const setB = new Set(b.map(key));
  return a.filter(r => setB.has(key(r))).map(r => r.title);
}
out.sampleFixAudit = {
  centralTailChairmanMonth1: tailFreq(chairM1),
  centralTailPremierMonth1: tailFreq(premM1),
  centralTailChairman60: tailFreq(chiefCaps.chairman.rows),
  centralTailPremier60: tailFreq(chiefCaps.premier.rows),
  chairmanPremierIdenticalMonth1: identicalItems(chairM1, premM1),
  chairmanPremierIdenticalTitlesMonth1: chairM1.map(r => r.title)
    .filter(t => premM1.some(r => r.title === t)),
  sample30: (() => {
    const rows = out.readabilitySample30;
    const seen = {}, collisions = [];
    rows.forEach((r, i) => {
      const k = r.title + '|' + r.body + '|' + r.options.join('|');
      if (seen[k] != null) collisions.push([seen[k] + 1, i + 1, r.title]);
      else seen[k] = i;
    });
    const optionSeen = {}, optionCollisions = [];
    rows.forEach((r, i) => {
      const k = r.options.join('|');
      if (optionSeen[k] != null) optionCollisions.push([optionSeen[k] + 1, i + 1]);
      else optionSeen[k] = i;
    });
    const weaknessHits = rows.reduce((a, r) =>
      a + ((r.body.match(/的短板|短板在|老大难|欠账上/g) || []).length), 0);
    const repeatedSentence = rows.filter(r => {
      const parts = r.body.split(/[，。]/).filter(x => x.length >= 8);
      return parts.some((x, i) => parts.indexOf(x) !== i);
    }).map(r => r.title);
    const progressDup = rows.filter(r =>
      /进度(\d+)%，进度已到\1%/.test(r.body)).map(r => r.title);
    const truncation = rows.filter(r =>
      /人力资的|财政金的|发展改革的难活/.test(r.body + r.options.join('')))
      .map(r => r.title);
    return { collisions, optionCollisions, weaknessHits,
      repeatedSentence, progressDup, truncation };
  })()
};

console.log(JSON.stringify(out, null, 1));
