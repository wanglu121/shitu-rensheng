'use strict';
/* 统一实体生成器 + 专线池扩深 + 属地专属事项 验证。
 * 用法：node _dev/entity-generator-validation.js > /tmp/entity.json
 * 同口径可跑改前基线与改后：实体段在生成器不存在时走固定池模拟。 */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const E = ST.svc.entity || null;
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

function capture(input, months, coreIn, seed) {
  const s = coreIn ? null : {};
  if (!coreIn) MC.init(s);
  const core = coreIn || s.core2;
  core.seed = seed || SEED;
  const profile = MC.seatProfileFor(input);
  if (!coreIn) core.month = 1;
  core.seatProfileId = profile.id; core.seatProfile = profile;
  core.supplyKey = null; core.agenda = null;
  const rows = [], monthSamples = [];
  for (let i = 0; i < months; i++) {
    const agenda = MC.buildAgenda(core, profile);
    const sn = agenda.map(m => ({
      month: core.month, title: m.title, body: m.body,
      options: MC.optionsForMatter(m).map(o => o.label),
      source: m.source, inboxSourceKind: m.inboxSourceKind, channel: m.channel || null,
      identityClass: MC.identityClassOf(core, m),
      topicKey: topicKey(m), signatureKey: signatureKey(m),
      placeMatter: !!(m.context && m.context.placeArchetype),
      archetype: (m.context && m.context.placeArchetype) || null
    }));
    rows.push(...sn); monthSamples.push(sn);
    MC.handleInboxMonth(core, 'robust', null);
    MC.advanceMonth(core, core.seed);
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

const out = { seed: SEED, hasEntityGen: !!E };

/* A. 36线县主官 36月重复率 */
out.lines36 = {};
Object.keys(LINE_SYS).forEach(line => {
  const cap = capture({ line, band: 'county', kind: 'chief', scope: 'department',
    sys: LINE_SYS[line], title: '县级' + MC.LINE_PROFILES[line].name + '主官' }, 36);
  const rep = repetition(cap.rows);
  out.lines36[line] = { pool: MC.lineMatters(line).length, total: rep.total,
    topicRepeat: rep.topic.repeatRate, signatureRepeat: rep.signature.repeatRate,
    titleRepeat: rep.title.repeatRate, optionRepeat: rep.optionGroup.repeatRate,
    framework: frameworkCount(cap.rows),
    placeMatters: cap.rows.filter(r => r.placeMatter).length };
});
const topicRates = Object.values(out.lines36).map(x => x.topicRepeat);
const sigRates = Object.values(out.lines36).map(x => x.signatureRepeat);
out.lines36Summary = { topicMedian: median(topicRates), topicRange: range(topicRates),
  signatureMedian: median(sigRates), signatureRange: range(sigRates),
  framework: Object.values(out.lines36).reduce((a, x) => a + x.framework, 0),
  poolSizes: Object.values(out.lines36).map(x => x.pool) };

/* B. 不同画像县书记（新生涯）去地名重合 + 同生涯平调 */
function countySecAt(place) {
  return Object.assign({}, CHIEFS.countySec, { place });
}
const placeA = '河东县', placeB = '随云县';
out.placeArchetypes = { [placeA]: MC.placeProfileFor(placeA, 'county'),
  [placeB]: MC.placeProfileFor(placeB, 'county') };
const capA = capture(countySecAt(placeA), 36);
const capB = capture(countySecAt(placeB), 36);
out.countySecDiffPlace = {
  a: { place: placeA, archetype: out.placeArchetypes[placeA].archetype,
    rep: repetition(capA.rows), placeMatters: capA.rows.filter(r => r.placeMatter).length,
    framework: frameworkCount(capA.rows) },
  b: { place: placeB, archetype: out.placeArchetypes[placeB].archetype,
    rep: repetition(capB.rows), placeMatters: capB.rows.filter(r => r.placeMatter).length,
    framework: frameworkCount(capB.rows) },
  overlapBvsA: overlap(capA.rows, capB.rows, [placeA, placeB]),
  sampleA: capA.monthSamples[5].map(r => ({ title: r.title, body: r.body, options: r.options })),
  sampleB: capB.monthSamples[5].map(r => ({ title: r.title, body: r.body, options: r.options }))
};
/* 平调：同 core 先 A 县 36 月，再 B 县 36 月 */
const lateralCore = capture(countySecAt(placeA), 36);
const lateral2 = capture(countySecAt(placeB), 36, lateralCore.core);
out.countySecLateral = { overlapSecondVsFirst: overlap(lateralCore.rows, lateral2.rows, [placeA, placeB]),
  repSecond: repetition(lateral2.rows) };

/* C. 十主官 + 主席/总理 60月不回退 */
out.chiefs = {};
Object.keys(CHIEFS).forEach(k => {
  const cap = capture(CHIEFS[k], 60);
  const identity = { line: 0, team: 0, cross: 0 };
  cap.rows.forEach(r => { identity[r.identityClass] += 1; });
  out.chiefs[k] = { total: cap.rows.length, rep: repetition(cap.rows),
    identity, framework: frameworkCount(cap.rows),
    placeMatters: cap.rows.filter(r => r.placeMatter).length,
    emptyMonths: 60 - new Set(cap.rows.map(r => r.month)).size };
});

/* D. 636月多座位生涯：地方→部门→地方→中央，实体名账 */
const PATH = [
  { input: Object.assign({}, CHIEFS.townSec, { place: '青坪镇' }), months: 60 },
  { input: { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title: '县民政局局长', place: '青坪县' }, months: 60 },
  { input: Object.assign({}, CHIEFS.countySec, { place: '河东县' }), months: 60 },
  { input: { line: 'fin', band: 'city', kind: 'chief', scope: 'department', sys: 'gov', title: '市财政局局长', place: '潮阳市' }, months: 60 },
  { input: Object.assign({}, CHIEFS.citySec, { place: '潮阳市' }), months: 60 },
  { input: Object.assign({}, CHIEFS.countySec, { place: '随云县' }), months: 36 },
  { input: { line: 'dev', band: 'province', kind: 'chief', scope: 'department', sys: 'gov', title: '省发展改革委员会主任', place: '岳湾省' }, months: 60 },
  { input: Object.assign({}, CHIEFS.provSec, { place: '岳湾省' }), months: 60 },
  { input: Object.assign({}, CHIEFS.provHead, { place: '望海省' }), months: 60 },
  { input: { line: 'org', band: 'central', kind: 'chief', scope: 'department', sys: 'party', title: '中央组织部部长' }, months: 60 },
  { input: CHIEFS.premier, months: 60 }
];
function runCareer(seed) {
  let core = null, totalMonths = 0;
  const teamNames = [], cadreNames = [], places = [], rowsAll = [];
  const seenTeamSig = new Set(), seenCadreSig = new Set();
  PATH.forEach(step => {
    const cap = capture(step.input, step.months, core, seed);
    core = cap.core; totalMonths += step.months;
    rowsAll.push(...cap.rows);
    /* 同一班子/干部名册跨座位步不重复计数（部门座位步 core.team
     * 仍是上一属地班子），按名册签名去重后才是真实席位数。 */
    if (core.team) {
      const sig = core.team.band + '|' + (core.team.place || '') + '|' +
        core.team.members.map(m => m.role + ':' + m.name).join(',');
      if (!seenTeamSig.has(sig)) {
        seenTeamSig.add(sig);
        core.team.members.forEach(m => teamNames.push(
          { band: core.team.band, role: m.role, name: m.name, title: m.title }));
      }
    }
    if (core.grassrootsCadres) {
      const sig = core.grassrootsCadres.cadres.map(c => c.unit + ':' + c.name).join(',');
      if (!seenCadreSig.has(sig)) {
        seenCadreSig.add(sig);
        core.grassrootsCadres.cadres.forEach(c =>
          cadreNames.push({ unit: c.unit, name: c.name }));
      }
    }
    if (step.input.place) places.push(step.input.place);
  });
  const allNames = teamNames.map(x => x.name).concat(cadreNames.map(x => x.name));
  const counts = {};
  allNames.forEach(n => { counts[n] = (counts[n] || 0) + 1; });
  const dupNames = Object.keys(counts).filter(n => counts[n] > 1);
  return { totalMonths, teamSeats: teamNames.length, cadreSeats: cadreNames.length,
    uniqueNames: Object.keys(counts).length, totalNames: allNames.length,
    dupNameKinds: dupNames.length,
    dupNameOccurrences: dupNames.reduce((a, n) => a + counts[n] - 1, 0),
    dupSamples: dupNames.slice(0, 12).map(n => n + '×' + counts[n]),
    places, framework: frameworkCount(rowsAll), inboxTotal: rowsAll.length,
    entityLedger: core.entityUsed ? {
      person: Object.keys(core.entityUsed.person || {}).length,
      place: Object.keys(core.entityUsed.place || {}).length,
      org: Object.keys(core.entityUsed.org || {}).length,
      project: Object.keys(core.entityUsed.project || {}).length } : null,
    teamNames, cadreNames };
}
out.career636 = runCareer(SEED);
out.career636SameSeed = runCareer(SEED);
out.career636DiffSeed = runCareer(SEED + 777);
out.careerRepro = {
  sameSeedNamesIdentical: JSON.stringify(out.career636.teamNames) ===
    JSON.stringify(out.career636SameSeed.teamNames) &&
    JSON.stringify(out.career636.cadreNames) ===
    JSON.stringify(out.career636SameSeed.cadreNames),
  diffSeedNameOverlap: (() => {
    const a = new Set(out.career636.teamNames.map(x => x.name));
    const b = out.career636DiffSeed.teamNames.map(x => x.name);
    return pct(b.filter(n => a.has(n)).length, b.length);
  })()
};
delete out.career636SameSeed.teamNames; delete out.career636SameSeed.cadreNames;

/* E. 生成器空间与账本（改后）/ 固定池现状（改前） */
if (E) {
  out.entitySpace = E.spaceReport();
  const s2 = {}; MC.init(s2); const core2 = s2.core2; core2.seed = SEED;
  const persons = [], places = [];
  for (let i = 0; i < 2000; i++) persons.push(E.claimPerson(core2, 'probe|person|' + i));
  ['prov', 'city', 'county', 'town', 'street', 'village', 'community'].forEach(level => {
    for (let i = 0; i < 200; i++) places.push(E.claimPlace(core2, level, 'probe|' + level + '|' + i));
  });
  out.entityProbe = {
    persons: persons.length, personUnique: new Set(persons).size,
    places: places.length, placeUnique: new Set(places).size,
    linjiangInPlaces: places.filter(p => p.indexOf('临江') >= 0).length,
    personSamples: persons.slice(0, 12), placeSamples: places.slice(0, 14),
    idempotent: E.claimPerson(core2, 'probe|person|0') === persons[0] &&
      E.claimPlace(core2, 'county', 'probe|county|0') ===
        places[400]
  };
} else {
  out.fixedPools = {
    teamNames: 28, cadreNames: 24,
    prov: ST.content.names.prov, city: ST.content.names.city,
    county: ST.content.names.county, town: ST.content.names.town,
    village: ST.content.names.village,
    surnames: ST.content.names.surnames.length,
    given1: ST.content.names.given1.length, given2: ST.content.names.given2.length
  };
}

console.log(JSON.stringify(out, null, 1));
