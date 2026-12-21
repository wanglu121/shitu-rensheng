'use strict';
/* 事件系统收尾段C验收：第7项长周期验证补齐 + 全量回归。
 * 市/省/部委条线主官、副职/内设/科员多层级、中央双重身份全席、
 * 高配四席+临江、平调复验（段A口径）、36线/十主官/主席总理/
 * 双重/四策略回归。逐月捕获玩家实际收件箱构成。
 * 用法：node _dev/event-finale-partC-validation.js > /tmp/partC.json */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const SEED = 20261218;
const FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看/;
function pct(n, d) { return d ? Math.round(n / d * 1000) / 10 : 0; }
function r1(x) { return Math.round(x * 10) / 10; }
function median(xs) { const s = xs.slice().sort((a, b) => a - b);
  return s.length ? s[Math.floor(s.length / 2)] : 0; }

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
function signatureKey(m) { return kindKey(m) + '|' + topicKey(m) + '|' + (m.complication || ''); }

function snapRow(core, m) {
  return {
    month: core.month, id: m.id, title: m.title, body: m.body,
    options: MC.optionsForMatter(m).map(o => o.label),
    source: m.source, inboxSourceKind: m.inboxSourceKind, channel: m.channel || null,
    identityClass: MC.identityClassOf(core, m),
    portfolioLine: m.portfolioLine || null, seedLine: m.seedLine || null,
    kindKey: kindKey(m), topicKey: topicKey(m), signatureKey: signatureKey(m),
    form: (m.adapter && m.adapter.form) || null,
    nonLineCategory: m.nonLine ? m.nonLine.category : null,
    grassroots: m.grassroots || null, handover: m.handover || null,
    isReturn: MC.isReturnMatter(m),
    escalation: m.escalation ? { trigger: m.escalation.trigger,
      originMatterId: m.escalation.originMatterId } : null
  };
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
    const sn = agenda.map(m => snapRow(core, m));
    rows.push(...sn); monthSamples.push(sn);
    MC.handleInboxMonth(core, strategy, null);
    MC.advanceMonth(core, SEED);
  }
  return { profile, core, rows, monthSamples };
}
function repetition(rows) {
  function stat(keyFn) {
    const counts = {};
    rows.forEach(r => { const k = keyFn(r); counts[k] = (counts[k] || 0) + 1; });
    const uniq = Object.keys(counts).length;
    return { unique: uniq, repeatRate: pct(rows.length - uniq, rows.length) };
  }
  return { total: rows.length, kind: stat(r => r.kindKey),
    topic: stat(r => r.topicKey), optionGroup: stat(r => r.options.join('|')),
    signature: stat(r => r.signatureKey), title: stat(r => r.title) };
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
  const nonLine = rows.filter(r => /^nonline-/.test(r.inboxSourceKind || ''));
  const cadre = rows.filter(r => r.inboxSourceKind === 'grassroots-cadre');
  const handover = rows.filter(r => /^handover-/.test(r.inboxSourceKind || ''));
  const perMonth = {};
  rows.forEach(r => { perMonth[r.month] = (perMonth[r.month] || 0) + 1; });
  const monthSizes = Object.values(perMonth);
  return {
    title: cap.profile.title, months,
    inboxTotal: rows.length, inboxCapacity: months * (cap.profile.inboxSize || 6),
    inboxSize: cap.profile.inboxSize || 6,
    minMonthSize: monthSizes.length ? Math.min(...monthSizes) : 0,
    maxMonthSize: monthSizes.length ? Math.max(...monthSizes) : 0,
    emptyMonths: months - new Set(rows.map(r => r.month)).size,
    identityCounts: identity,
    identityShare: { line: pct(identity.line, rows.length),
      team: pct(identity.team, rows.length), cross: pct(identity.cross, rows.length) },
    returns: rows.filter(r => r.isReturn).length,
    returnShare: pct(rows.filter(r => r.isReturn).length, rows.length),
    frameworkHits: rows.filter(r =>
      FRAMEWORK.test(r.title + r.body + r.options.join(''))).length,
    achievement: r1(cap.core.ledgers.achievement),
    ledgers: { trust: r1(cap.core.ledgers.trust), team: r1(cap.core.ledgers.team),
      rep: r1(cap.core.ledgers.rep), risk: r1(cap.core.ledgers.risk) },
    repetition: repetition(rows),
    crossTotal: cross.length, crossReal: crossReal.length,
    crossRealShare: pct(crossReal.length, cross.length),
    escalationTotal: esc.length,
    escalationTriggers: esc.reduce((a, r) => {
      a[r.escalation.trigger] = (a[r.escalation.trigger] || 0) + 1; return a; }, {}),
    legacyTotal: legacy.length, legacyShare: pct(legacy.length, rows.length),
    legacyForms: formCounts,
    legacyFormShare: Object.fromEntries(
      Object.entries(formCounts).map(([k, v]) => [k, pct(v, legacy.length)])),
    nonLineTotal: nonLine.length, nonLineShare: pct(nonLine.length, rows.length),
    nonLineCategories: nonLine.reduce((a, r) => {
      a[r.nonLineCategory] = (a[r.nonLineCategory] || 0) + 1; return a; }, {}),
    cadreTotal: cadre.length, cadreShare: pct(cadre.length, rows.length),
    handoverTotal: handover.length,
    redlineCount: (cap.core.redlineLog || []).length,
    temptationAccepted: cap.core.temptationAccepted || 0,
    sources: rows.reduce((a, r) => { a[r.source] = (a[r.source] || 0) + 1; return a; }, {}),
    inboxSourceKinds: rows.reduce((a, r) => {
      a[r.inboxSourceKind || 'null'] = (a[r.inboxSourceKind || 'null'] || 0) + 1; return a; }, {})
  };
}
function aggregate(sums) {
  const list = Object.values(sums);
  const legacyForms = {}, nonLineCats = {};
  list.forEach(s => {
    Object.entries(s.legacyForms).forEach(([k, v]) => { legacyForms[k] = (legacyForms[k] || 0) + v; });
    Object.entries(s.nonLineCategories).forEach(([k, v]) => { nonLineCats[k] = (nonLineCats[k] || 0) + v; });
  });
  const legacyTotal = list.reduce((a, s) => a + s.legacyTotal, 0);
  return {
    seats: list.length,
    inboxTotal: list.reduce((a, s) => a + s.inboxTotal, 0),
    inboxCapacity: list.reduce((a, s) => a + s.inboxCapacity, 0),
    emptyMonths: list.reduce((a, s) => a + s.emptyMonths, 0),
    frameworkHits: list.reduce((a, s) => a + s.frameworkHits, 0),
    identityCounts: list.reduce((a, s) => {
      a.line += s.identityCounts.line; a.team += s.identityCounts.team;
      a.cross += s.identityCounts.cross; return a; }, { line: 0, team: 0, cross: 0 }),
    crossTotal: list.reduce((a, s) => a + s.crossTotal, 0),
    crossReal: list.reduce((a, s) => a + s.crossReal, 0),
    escalationTotal: list.reduce((a, s) => a + s.escalationTotal, 0),
    legacyTotal, legacyForms,
    legacyFormShare: Object.fromEntries(
      Object.entries(legacyForms).map(([k, v]) => [k, pct(v, legacyTotal)])),
    nonLineTotal: list.reduce((a, s) => a + s.nonLineTotal, 0),
    nonLineCategories: nonLineCats,
    cadreTotal: list.reduce((a, s) => a + s.cadreTotal, 0),
    returnShareMedian: median(list.map(s => s.returnShare)),
    achievementMin: Math.min(...list.map(s => s.achievement)),
    achievementMax: Math.max(...list.map(s => s.achievement)),
    achievementMedian: median(list.map(s => s.achievement)),
    repetitionMedian: {
      kind: median(list.map(s => s.repetition.kind.repeatRate)),
      topic: median(list.map(s => s.repetition.topic.repeatRate)),
      optionGroup: median(list.map(s => s.repetition.optionGroup.repeatRate)),
      signature: median(list.map(s => s.repetition.signature.repeatRate)),
      title: median(list.map(s => s.repetition.title.repeatRate)) }
  };
}

const out = { seed: SEED, lineChiefs36: {}, lineChiefsAgg: {}, junior36: {},
  juniorAgg: null, central36: {}, centralAgg: {}, gaopei60: {},
  regression: {}, paths: {}, placeCompare: null, samples: {} };

/* ---- 7a 市/省/部委条线主官：12条线（党务/民生/经济/普通/稍完整）
 * × 市/省/中央三层级，36月 ---- */
const LINE_CHIEFS = [
  // [line, sys, 档位, 市标题, 省标题, 部委标题, standing]
  ['org', 'party', '党务', '市委组织部部长', '省委组织部部长', '中央组织部部长', true],
  ['prop', 'party', '党务', '市委宣传部部长', '省委宣传部部长', '中央宣传部部长', true],
  ['united', 'party', '普通档', '市委统战部部长', '省委统战部部长', '中央统战部部长', true],
  ['mca', 'gov', '民生', '市民政局长', '省民政厅长', '民政部部长', false],
  ['health', 'gov', '民生', '市卫生健康委主任', '省卫生健康委主任', '国家卫生健康委主任', false],
  ['fin', 'gov', '经济', '市财政局长', '省财政厅长', '财政部部长', false],
  ['dev', 'gov', '经济', '市发展改革委主任', '省发展改革委主任', '国家发展改革委主任', false],
  ['data', 'gov', '普通档', '市数据局长', '省数据局长', '国家数据局局长', false],
  ['mee', 'gov', '普通档', '市生态环境局长', '省生态环境厅长', '生态环境部部长', false],
  ['npc', 'peoplecongress', '普通档', '市民大常委会主任', '省民大常委会主任', '全国民大常委会主任', false],
  ['edu', 'gov', '稍完整', '市教体局长', '省教育和体育工作委员会主任', '教育和体育工作委员会主任', false],
  ['justice', 'gov', '稍完整', '市司法局长', '省司法厅长', '司法部部长', false]
];
for (const band of ['city', 'province', 'central']) {
  out.lineChiefs36[band] = {};
  for (const [line, sys, tier, cityT, provT, cenT, standing] of LINE_CHIEFS) {
    const title = band === 'city' ? cityT : band === 'province' ? provT : cenT;
    const cap = capture({ line, band, kind: 'chief', scope: 'department', sys,
      title, standing: standing || undefined }, 'robust', 36);
    const sum = summarize(cap, 36);
    sum.line = line; sum.tier = tier; sum.band = band;
    out.lineChiefs36[band][line] = sum;
  }
  out.lineChiefsAgg[band] = aggregate(out.lineChiefs36[band]);
}
out.lineChiefsAgg.all = aggregate(Object.assign({},
  ...['city', 'province', 'central'].map(b =>
    Object.fromEntries(Object.entries(out.lineChiefs36[b])
      .map(([k, v]) => [b + ':' + k, v])))));

/* ---- 7b 副职/内设/科员多层级 36月 ---- */
const JUNIOR = {
  deputyCountyMca: { label: '副职·县', input: { line: 'mca', band: 'county', kind: 'deputy', scope: 'department', sys: 'gov', title: '县民政局副局长' } },
  deputyCityFin: { label: '副职·市', input: { line: 'fin', band: 'city', kind: 'deputy', scope: 'department', sys: 'gov', title: '市财政局副局长' } },
  deputyProvHealth: { label: '副职·省', input: { line: 'health', band: 'province', kind: 'deputy', scope: 'department', sys: 'gov', title: '省卫生健康委副主任' } },
  deputyCentralDev: { label: '副职·部委', input: { line: 'dev', band: 'central', kind: 'deputy', scope: 'department', sys: 'gov', title: '国家发展改革委副主任' } },
  deputyTown: { label: '副职·镇', input: { line: 'gov', band: 'town', kind: 'deputy', scope: 'territorial', sys: 'gov', title: '副镇长', territorial: true, platformType: 'township', teamRole: 'exec' } },
  deputyStreet: { label: '副职·街道', input: INPUTS.streetVice },
  innerCountyMca: { label: '内设·县', input: { line: 'mca', band: 'county', kind: 'inner', scope: 'inner', sys: 'gov', title: '县民政局救助科科长' } },
  innerCityOrg: { label: '内设·市', input: { line: 'org', band: 'city', kind: 'inner', scope: 'inner', sys: 'party', title: '市委组织部干部处处长' } },
  innerProvMca: { label: '内设·省', input: { line: 'mca', band: 'province', kind: 'inner', scope: 'inner', sys: 'gov', title: '省民政厅救助处处长' } },
  innerCentralFin: { label: '内设·部委', input: { line: 'fin', band: 'central', kind: 'inner', scope: 'inner', sys: 'gov', title: '财政部预算司司长' } },
  staffCountyMca: { label: '科员·县', input: { line: 'mca', band: 'county', kind: 'staff', scope: 'staff', sys: 'gov', title: '县民政局科员' } },
  staffCityHealth: { label: '科员·市', input: { line: 'health', band: 'city', kind: 'staff', scope: 'staff', sys: 'gov', title: '市卫生健康委科员' } },
  staffProvEdu: { label: '科员·省', input: { line: 'edu', band: 'province', kind: 'staff', scope: 'staff', sys: 'gov', title: '省教育和体育工作委员会科员' } },
  staffCentralJustice: { label: '科员·部委', input: { line: 'justice', band: 'central', kind: 'staff', scope: 'staff', sys: 'gov', title: '司法部科员' } },
  staffTown: { label: '科员·镇', input: { line: 'gov', band: 'town', kind: 'staff', scope: 'territorial', sys: 'gov', title: '镇政府科员', territorial: true, platformType: 'township' } },
  staffStreet: { label: '科员·街道', input: { line: 'gov', band: 'county', kind: 'staff', scope: 'territorial', sys: 'gov', title: '街道办事处科员', territorial: true, platformType: 'street' } }
};
Object.entries(JUNIOR).forEach(([k, v]) => {
  const sum = summarize(capture(v.input, 'robust', 36), 36);
  sum.label = v.label;
  out.junior36[k] = sum;
});
out.juniorAgg = aggregate(out.junior36);

/* ---- 7c 中央双重身份全席：委员10 + 非委员副国8，逐席36月 ---- */
const CENTRAL_SEATS = [
  // 委员10
  ['vp1', '委员', '分管发展改革、财政金融、税务与国资', { line: 'gov', band: 'central', kind: 'deputy', scope: 'government', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp1' }],
  ['vp2', '委员', '分管教育科技、文化旅游、卫生健康与民政', { line: 'gov', band: 'central', kind: 'deputy', scope: 'government', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp2' }],
  ['vp3', '委员', '分管农业农村、水利、人力资源与退役军人安置', { line: 'gov', band: 'central', kind: 'deputy', scope: 'government', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp3' }],
  ['vp4', '委员', '分管工业交通、住建、生态环境、自然资源与应急', { line: 'gov', band: 'central', kind: 'deputy', scope: 'government', sys: 'gov', title: '政议局委员兼副总理', teamRole: 'vp4' }],
  ['org', '委员', '干部、编制与考核', { line: 'org', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '政议局委员兼中央组织部部长', teamRole: 'org', standing: true }],
  ['prop', '委员', '宣传、舆情与意识形态', { line: 'prop', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '政议局委员兼中央宣传部部长', teamRole: 'prop', standing: true }],
  ['united', '委员', '统战、民族宗教与民营经济', { line: 'united', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '政议局委员兼中央统战部部长', teamRole: 'united', standing: true }],
  ['polaff', '委员', '政法、平安与信访稳定', { line: 'polaff', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '政议局委员兼中央政法委书记', teamRole: 'polaff', standing: true }],
  ['npcVice', '委员', '民大常委会组委会副书记：立法计划与代表工作', { line: 'npc', band: 'central', kind: 'deputy', scope: 'department', sys: 'peoplecongress', title: '政议局委员兼全国民大常委会副主任', teamRole: 'npcVice', standing: true }],
  ['linjiang', '委员', '经济大省高配入局：临江省全面工作', INPUTS.linjiang],
  // 非委员副国8
  ['supervVice', '非委员副国', '监察调查与纪委日常（列席）', { line: 'superv', band: 'central', kind: 'deputy', scope: 'department', sys: 'disc', title: '中央纪委第一副书记兼国家监察院院长', teamRole: 'supervVice' }],
  ['govSecGen', '非委员副国', '政务委员兼政务院秘书长', { line: 'govOffice', band: 'central', kind: 'chief', scope: 'department', sys: 'gov', title: '政务委员、政务院组委会成员兼政务院秘书长', teamRole: 'govSecGen' }],
  ['police', '非委员副国', '政务委员兼公安部组委会书记、部长', { line: 'pub', band: 'central', kind: 'chief', scope: 'department', sys: 'gov', title: '政务委员、政务院组委会成员兼公安部组委会书记、部长', teamRole: 'police' }],
  ['court', '非委员副国', '最高人民法院审判工作（列席）', { line: 'court', band: 'central', kind: 'chief', scope: 'department', sys: 'court', title: '最高人民法院院长', teamRole: 'court' }],
  ['proc', '非委员副国', '最高人民检察院检察工作（列席）', { line: 'proc', band: 'central', kind: 'chief', scope: 'department', sys: 'procuratorate', title: '最高人民检察院检察长', teamRole: 'proc' }],
  ['npcVice2', '非委员副国', '民大常委会分管工作（列席）', { line: 'npc', band: 'central', kind: 'deputy', scope: 'department', sys: 'peoplecongress', title: '全国民大常委会副主任', teamRole: 'npcVice2' }],
  ['npcVice3', '非委员副国', '民大常委会分管工作（列席）', { line: 'npc', band: 'central', kind: 'deputy', scope: 'department', sys: 'peoplecongress', title: '全国民大常委会副主任', teamRole: 'npcVice3' }],
  ['npcVice4', '非委员副国', '民大常委会分管工作（列席）', { line: 'npc', band: 'central', kind: 'deputy', scope: 'department', sys: 'peoplecongress', title: '全国民大常委会副主任', teamRole: 'npcVice4' }]
];
for (const [role, group, portfolio, input] of CENTRAL_SEATS) {
  const cap = capture(input, 'robust', 36);
  const sum = summarize(cap, 36);
  sum.role = role; sum.group = group; sum.portfolio = portfolio;
  sum.titleFingerprint = cap.rows.map(r => r.title).join('|').length + ':' +
    new Set(cap.rows.map(r => r.title)).size;
  out.central36[role] = sum;
}
out.centralAgg.members = aggregate(Object.fromEntries(
  Object.entries(out.central36).filter(([, v]) => v.group === '委员')));
out.centralAgg.nonMembers = aggregate(Object.fromEntries(
  Object.entries(out.central36).filter(([, v]) => v.group === '非委员副国')));
out.centralAgg.all = aggregate(out.central36);

/* ---- 7d 高配四席 + 临江 60月 ---- */
['gaopeiCityStanding', 'gaopeiCityVice', 'gaopeiProvStanding',
 'gaopeiProvVice', 'linjiang'].forEach(k => {
  out.gaopei60[k] = summarize(capture(INPUTS[k], 'robust', 60), 60);
});

/* ---- 全量回归 ---- */
// 36线县主官36月
out.regression.lines36 = {};
Object.keys(LINES).forEach(line => {
  const input = { line, band: 'county', kind: 'chief',
    scope: line === 'gov' ? 'government' : 'department', sys: LINES[line],
    standing: DUAL_LINES.includes(line) || undefined };
  const sum = summarize(capture(input, 'robust', 36), 36);
  sum.line = line; sum.dualSeat = DUAL_LINES.includes(line) || line === 'gov';
  out.regression.lines36[line] = sum;
});
out.regression.linesAgg = aggregate(out.regression.lines36);
// 十主官60月
out.regression.chiefs60 = {};
['countySec','countyHead','citySec','cityHead','provSec','provHead',
 'townSec','townHead','streetSec','streetHead'].forEach(k => {
  out.regression.chiefs60[k] = summarize(capture(INPUTS[k], 'robust', 60), 60);
});
out.regression.chiefsAgg = aggregate(out.regression.chiefs60);
// 主席总理60月
out.regression.central60 = {};
['chairman', 'premier'].forEach(k => {
  out.regression.central60[k] = summarize(capture(INPUTS[k], 'robust', 60), 60);
});
// 双重抽样36月（含移交口接收副职）
out.regression.dual36 = {};
['org', 'exec', 'townOrg', 'streetVice', 'viceSocialCity', 'viceSocialProv']
  .forEach(k => {
    out.regression.dual36[k] = summarize(capture(INPUTS[k], 'robust', 36), 36);
  });
out.regression.dualAgg = aggregate(out.regression.dual36);
// 四策略分叉：县书记60月 + 组织部长36月
out.regression.strategies = {};
['robust', 'harmonious', 'aggressive', 'delay'].forEach(st => {
  const a = summarize(capture(INPUTS.countySec, st, 60), 60);
  const b = summarize(capture(INPUTS.org, st, 36), 36);
  out.regression.strategies[st] = {
    countySec60: { achievement: a.achievement, ledgers: a.ledgers,
      inboxTotal: a.inboxTotal, inboxCapacity: a.inboxCapacity,
      frameworkHits: a.frameworkHits, escalationTotal: a.escalationTotal,
      nonLineTotal: a.nonLineTotal, redlineCount: a.redlineCount,
      temptationAccepted: a.temptationAccepted, returnShare: a.returnShare },
    org36: { achievement: b.achievement, ledgers: b.ledgers,
      inboxTotal: b.inboxTotal, crossReal: b.crossReal, crossTotal: b.crossTotal,
      frameworkHits: b.frameworkHits, nonLineTotal: b.nonLineTotal } };
});

/* ---- 7e 平调路径复验（段A口径：每段12月同一生涯连续推进） ---- */
function captureSegments(segments, strategy) {
  const s = {}; MC.init(s); const core = s.core2; core.seed = SEED; core.month = 1;
  const segRows = [];
  segments.forEach(seg => {
    const cap = capture(seg.input, strategy || 'robust', seg.months, core);
    segRows.push({ label: seg.label, profileTitle: cap.profile.title,
      place: cap.profile.place || null,
      placeProfile: MC.placeProfileFor ? MC.placeProfileFor(cap.profile) : null,
      rows: cap.rows, repetition: repetition(cap.rows),
      frameworkHits: cap.rows.filter(r =>
        FRAMEWORK.test(r.title + r.body + r.options.join(''))).length,
      identityCounts: cap.rows.reduce((a, r) => { a[r.identityClass] += 1; return a; },
        { line: 0, team: 0, cross: 0 }),
      handoverTotal: cap.rows.filter(r => /^handover-/.test(r.inboxSourceKind || '')).length,
      crossReal: cap.rows.filter(r => r.identityClass === 'cross' &&
        r.escalation && r.escalation.originMatterId).length,
      crossTotal: cap.rows.filter(r => r.identityClass === 'cross').length,
      sample: cap.rows.slice(0, 8) });
  });
  return { core, segments: segRows,
    achievement: r1(core.ledgers.achievement) };
}
const PLACE_NAMES = ['临湖县','青岭县','临湖市','安平市','临湖省','河东省','临湖镇','青山镇','临湖街道','望岳街道','临江省','临河县','临河市'];
function deplaced(text) {
  let o = String(text || '');
  PLACE_NAMES.forEach(n => { o = o.split(n).join('〈地〉'); });
  return o.replace(/[0-9]+/g, '#');
}
function overlap(aRows, bRows) {
  function share(keyFn) {
    const aSet = new Set(aRows.map(keyFn));
    return pct(bRows.filter(r => aSet.has(keyFn(r))).length, bRows.length);
  }
  return { titleExact: share(r => r.title),
    titleDeplaced: share(r => deplaced(r.title)),
    bodyDeplacedExact: share(r => deplaced(r.body)),
    topic: share(r => r.topicKey), kind: share(r => r.kindKey),
    signature: share(r => r.signatureKey),
    optionGroup: share(r => r.options.join('|')) };
}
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
        identityCounts: sg.identityCounts, handoverTotal: sg.handoverTotal,
        crossReal: sg.crossReal, crossTotal: sg.crossTotal })),
      overlaps: r.segments.slice(1).map((sg, i) => ({
        from: r.segments[i].label, to: sg.label,
        vsPrev: overlap(r.segments[i].rows, sg.rows),
        vsFirst: overlap(r.segments[0].rows, sg.rows) })) };
  });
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

/* 样本：中央一席 + 部委一席首月（供总报告抽查原文） */
(function () {
  const cap = capture(CENTRAL_SEATS[4][3], 'robust', 3);
  out.samples.centralOrgMonth1 = cap.monthSamples[0];
  const cap2 = capture({ line: 'fin', band: 'central', kind: 'chief',
    scope: 'department', sys: 'gov', title: '财政部部长' }, 'robust', 3);
  out.samples.ministryFinMonth1 = cap2.monthSamples[0];
  const cap3 = capture(JUNIOR.staffCentralJustice.input, 'robust', 3);
  out.samples.centralStaffMonth1 = cap3.monthSamples[0];
})();

console.log(JSON.stringify(out, null, 1));
