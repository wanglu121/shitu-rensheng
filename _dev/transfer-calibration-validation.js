'use strict';
/* 调动+校准接线轮验收（2026-12-20）：高配胜负/中央进出/浅层人事
 * 事项/窗口状态调制/框架词。量级与全生涯到达率由 probe 与
 * career-promotion-calibration 另行实测，数字写进报告。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({ skipBoot: true });
assert.deepStrictEqual(loaded.bad, []);
const ST = loaded.ST, E = ST.rt.engine;
const PR = ST.svc.promote, MC = ST.svc.matterCore;

function state(lv, title, band, pol, perf) {
  const s = E.newRun(20261218, { education: 'bachelor' });
  ST.svc.entry.accept(s);
  s.lv = lv; s.age = 38 + lv * 2;
  s.post = Object.assign({}, s.post, { title, band, kind: 'chief' });
  s.stats.months = 240 + lv * 12;
  s.lastMoveMonth = s.stats.months - 36;
  s.lastPromoMonth = s.stats.months - 48;
  s.date = { y: 2040, m: 6 };
  s.perf = { year: 2039, score: perf, band: ST.svc.perf.band(perf) };
  s.attrs.net = 62; s.attrs.sub = 70; s.attrs.rep = 64;
  s.reviewRisk = 24; s.punish = []; s.perfLog = [];
  s.polLedger = [{ y: 2039, m: 12, amount: pol, note: '履职政绩' }];
  return s;
}

// 高配竞争：县委书记强势胜出晋升入常；弱势落选保持原职
const win = PR.judgeStandingContest(state(6, '县委书记', 'county', 210, 92), 'city');
const lose = PR.judgeStandingContest(state(6, '县委书记', 'county', 60, 66), 'city');
const viceWin = PR.judgeStandingContest(state(7, '副市长', 'city', 230, 93), 'city');
console.log('高配胜', JSON.stringify(win, null, 1));
console.log('高配负', JSON.stringify(lose, null, 1));
console.log('副市长胜', viceWin.outcome, viceWin.candidates);
assert(win.candidates.every(c => c.name && !/候选人\d/.test(c.name)));
assert(win.promotion && win.promotion.toLv === 7 || lose.winner === 'vice');

// 中央进出：委员/常委/主席三档判定 + 空缺概率（副国级少轮换）
for (const [lv, title, target, pol] of [
  [10, '省委书记', 'member', 520], [11, '副总理', 'standing', 430],
  [12, '总理', 'chairman', 700]]) {
  const r = PR.judgeCentralContest(state(lv, title, 'central', pol, 90), target);
  console.log('中央', target, r.outcome,
    r.candidates.map(c => c.name + '·' + c.title + ' ' + c.score.toFixed(3)).join(' / '));
  assert(r.candidates.every(c => c.name && !/候选人\d/.test(c.name)));
}
const s11 = state(11, '副总理', 'central', 360, 90);
console.log('中央空缺概率 任期36月', PR.centralVacancyChance(s11));
s11.lastMoveMonth = s11.stats.months - 66;
console.log('中央空缺概率 任期66月', PR.centralVacancyChance(s11));

// 补缺对手有名
const s8 = state(8, '市长', 'city', 220, 88);
const rivals = PR.seniorCandidates(s8);
console.log('补缺对手', rivals.map(r => r.label));
assert(rivals.length && rivals.every(r => !/^候选人\d/.test(r.label)));

// 窗口概率状态调制：任期初期 vs 届满、政绩未达 vs 达标
const early = state(6, '县委书记', 'county', 40, 70);
early.lastMoveMonth = early.stats.months - 6;
const late = state(6, '县委书记', 'county', 190, 92);
late.lastMoveMonth = late.stats.months - 66;
console.log('窗口概率 初期未达标', PR.windowChance(early));
console.log('窗口概率 届满达标', PR.windowChance(late));
assert(PR.windowChance(late).p > PR.windowChance(early).p * 2);

const texts = [];
// 浅层人事事项：县委书记 36 月收件箱实抽
const holder = {}; MC.init(holder); const core = holder.core2;
core.seed = 20261218; core.month = 1;
const profile = MC.seatProfileFor({ line: 'party-lead', band: 'county',
  kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记' });
core.seatProfileId = profile.id; core.seatProfile = profile;
const seen = {};
for (let m = 0; m < 36; m++) {
  const agenda = MC.buildAgenda(core, profile);
  for (const item of agenda) {
    const matter = item.matter || item;
    if (matter.nonLine && matter.nonLine.category === 'personnel')
      seen[matter.title] = (seen[matter.title] || 0) + 1;
    texts.push(matter.title || '');
  }
  MC.handleInboxMonth(core, 'robust', null);
  MC.advanceMonth(core, core.seed);
}
console.log('人事政治状态', MC.personnelPoliticsState(core));
console.log('人事事项实抽', seen);

// 框架词扫描（本轮新增玩家可见文本）
const frame = /本级主官|本线|本座位|决策门槛|候选人\d/;
const all = [win.outcome, lose.outcome, viceWin.outcome].concat(texts).join('\n');
console.log('框架词命中', (all.match(frame) || []).length);
assert(!frame.test(all));

// 五本账→六项映射敏感性：同种子只改一账
function ledgerCase(mut) {
  const s = state(6, '县委书记', 'county', 190, 88);
  s.lastPromoMonth = s.stats.months - 72; mut(s);
  const info = PR.prob(s), q = PR.qualification(s);
  return { p: info.p, S: info.S, tier: info.tier,
    rival: info.rival && info.rival.name, qualOk: q.ok,
    qualReason: q.reason || '' };
}
console.log('账本基线', ledgerCase(() => {}));
console.log('信任低20', ledgerCase(s => { s.attrs.net = 20; }));
console.log('信任高85', ledgerCase(s => { s.attrs.net = 85; }));
console.log('口碑低22', ledgerCase(s => { s.attrs.rep = 22; }));
console.log('口碑高85', ledgerCase(s => { s.attrs.rep = 85; }));
console.log('风险高90', ledgerCase(s => { s.reviewRisk = 90; }));
console.log('班子低25平级', (() => { const s = state(6, '县委书记', 'county', 190, 88);
  s.attrs.sub = 25; s.lastMoveMonth = s.stats.months - 24;
  return PR.flatRules(s); })());
console.log('班子高80平级', (() => { const s = state(6, '县委书记', 'county', 190, 88);
  s.attrs.sub = 80; s.lastMoveMonth = s.stats.months - 24;
  return PR.flatRules(s); })());
// 竞争分层样本
for (const [lv, title, band, kind] of [
  [4, '民政部社会救助司副司长', 'central', 'deputy'],
  [6, '省民政厅副厅长', 'province', 'deputy'],
  [6, '县委书记', 'county', 'chief'],
  [7, '市发改委主任', 'city', 'chief'],
  [8, '副市长', 'city', 'deputy']]) {
  const s = state(lv, title, band, 190, 88); s.post.kind = kind;
  console.log('竞争层', title, PR.competitionTier(s),
    JSON.stringify(PR.prob(s).rival || null));
}

console.log('ALL OK');
