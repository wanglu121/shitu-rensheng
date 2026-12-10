#!/usr/bin/env node
'use strict';
/* 人事窗口：真实页面加载、逐月时钟、自然晋升结果、年度计数和股长/平调边界。 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser')({ skipBoot: true }), ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '页面脚本必须全部加载成功');
const E = ST.rt.engine, { promote: PR, offers: OF, postpath: PP, rng: R, punish: PUN } = ST.svc;
const clone = s => JSON.parse(JSON.stringify(s));
let checks = 1;
const eq = (a, b, message) => { assert.deepEqual(a, b, message); checks++; };
const ok = (value, message) => { assert.ok(value, message); checks++; };
const base = E.newRun(2026);
ST.svc.entry.accept(base);
function state(seed, lv = 0) {
  const s = clone(base);
  s.seed = seed; s.rng = {}; s.lv = lv;
  s.post = PP.candidate(s, R.at(seed, 'window-fixture'), { band: 'county', lv, sys: 'gov' });
  s.attrs = { pol: 40, health: 90, rep: 40, sub: 40, net: 20, risk: 0 };
  s.polLedger = [{ y: 3, m: 6, amount: 40, note: '窗口回归' }];
  s.date = { y: 4, m: 6 }; s.age = 25; s.stats.months = 41;
  s.lastPromoMonth = s.lastMoveMonth = 0; s._pwAttempts = 0;
  s.perf = { year: 3, band: 'pass', score: 60 };
  s.perfPlan = s.pendingReview = s.pendingOffer = null;
  s.punish = []; s.reviewRisk = 0; s.money = 1000000;
  return s;
}
/* 观察器只记录调用并委托真实窗口；不替换随机数或考察结果。
 * 这些新入职干部未满晋升年限，用于区分“窗口触发”和“实际考察”。
 * 每人运行一个真实年度，避免把完整生涯、待择岗提示和年份数混成一个分母。 */
const records = new WeakMap(), originalWindow = E.personnelWindow;
E.personnelWindow = function (s) {
  const record = records.get(s), before = s._pwAttempts || 0;
  if (record) record.months.push(s.date.m);
  const result = originalWindow(s);
  if (record) record.attempts += (s._pwAttempts || 0) - before;
  return result;
};
const W = ST.cfg.move.windows, chance = W.monthlyChance;
function calendarYear(seed) {
  const s = state(seed);
  s.date = { y: 1, m: 1 }; s.age = 22; s.stats.months = 0;
  s.lastPromoMonth = s.lastMoveMonth = 0; s.polLedger = [];
  s.attrs.health = 100;
  const record = { months: [], attempts: 0 };
  records.set(s, record);
  for (let month = 0; month < 12; month++) {
    E.nextMonth(s);
    ok(!s.over, '窗口样本完整推进一个真实年度');
  }
  eq(s.date, { y: 2, m: 1 }, '每个样本准确覆盖一年');
  eq(s.stats.months, 12, '真实总月数推进十二个月');
  eq(record.attempts, 0, '未满晋升年限的窗口不冒充实际考察');
  eq(s._pwAttempts, 0, '新年清零实际考察计数');
  ok(record.months.every(m => m >= 2 && m <= 12), '一月只计年，不发起窗口');
  return record;
}
let distribution, average, multiRate;
try {
  const months = {}, sampleSize = 96;
  let triggers = 0, multiple = 0;
  for (let seed = 2026; seed < 2026 + sampleSize; seed++) {
    const record = calendarYear(seed);
    triggers += record.months.length;
    if (record.months.length >= 2) multiple++;
    for (const month of record.months) months[month] = (months[month] || 0) + 1;
  }
  average = triggers / sampleSize; multiRate = multiple / sampleSize; distribution = months;
  eq(Object.keys(months).map(Number).sort((a, b) => a - b),
    Array.from({ length: 11 }, (_, i) => i + 2), '自然随机覆盖二月至十二月');
  ok(Math.abs(average - 11 * chance) < 0.30, '逐月触发频率符合配置概率');
  const expectedMultiple = 1 - Math.pow(1 - chance, 11) - 11 * chance * Math.pow(1 - chance, 10);
  ok(Math.abs(multiRate - expectedMultiple) < 0.15, '多次窗口年份符合独立逐月触发概率');
  W.monthlyChance = 0;
  eq(calendarYear(32001).months, [], '零概率不触发窗口');
  W.monthlyChance = 1;
  eq(calendarYear(32002).months, Array.from({ length: 11 }, (_, i) => i + 2),
    '全概率恰好触发二月至十二月，仍不触发一月');
} finally {
  E.personnelWindow = originalWindow;
  W.monthlyChance = chance;
}
/* 年度上限用自然落选夹具验证；第三次必须在没有待择岗的情况下被计数闸门拦住。 */
let loser, winner;
for (let seed = 41000; seed < 41200 && (!loser || !winner); seed++) {
  const s = state(seed), trial = clone(s), first = PR.tryPromote(trial);
  if (first.called && first.ok && !winner) winner = s;
  if (!first.called || first.ok || loser) continue;
  const second = PR.tryPromote(trial);
  if (second.called && !second.ok) loser = s;
}
ok(loser && winner, '找到自然两次落选和自然晋升成功的夹具');
for (let attempt = 1; attempt <= 2; attempt++) {
  const result = E.personnelWindow(loser);
  ok(result.pr.called && !result.pr.ok, '真实窗口执行第' + attempt + '次落选考察');
  eq(loser._pwAttempts, attempt, '实际考察准确计次');
  eq(loser.pendingOffer, null, '两次落选没有待择岗占道');
}
const rejectedState = clone(loser);
eq(E.personnelWindow(loser).pr, null, '年度第三次考察被上限拦住');
eq(loser, rejectedState, '超过上限不掷骰、不写诊断、不改状态');
loser.date = { y: 4, m: 12 }; loser.stats.months = 47;
E.nextMonth(loser);
eq(loser.date, { y: 5, m: 1 }, '真实跨年推进');
eq(loser._pwAttempts, 0, '跨年解除上一年度两次上限');
ok(E.personnelWindow(loser).pr.called, '新年度重新允许真实考察');
const promoted = E.personnelWindow(winner);
ok(promoted.promoted && winner.pendingOffer, '自然考察成功进入待择岗');
eq(winner._pwAttempts, 1, '成功考察只计一次');
const waiting = clone(winner);
eq(E.personnelWindow(winner).pr, null, '待择岗期间不发起新考察');
eq(winner, waiting, '待择岗提示不消耗次数或重新生成岗位');
const junior = state(42001);
junior.lastPromoMonth = junior.lastMoveMonth = junior.stats.months;
eq(E.personnelWindow(junior).pr.called, false, '年限不足不能考察');
eq(junior._pwAttempts, 0, '不具资格的空过窗口不计次');
/* 股长在真实晋升门槛未满足时任命；不靠屏蔽晋升或伪造领导岗位。 */
const head = state(43001, 1);
head.date = { y: 6, m: 1 }; head.age = 27; head.stats.months = 60;
head.lastPromoMonth = 0; head.lastMoveMonth = head.stats.months;
const rank = head.lv, oldDocs = head.docs.length;
const appointed = E.personnelWindow(head);
eq(appointed.pr.called, false, '岗位未满一年，晋升被真实年限门槛拦住');
ok(head.post.guizhang && appointed.log.some(x => x.includes('股长')), '年限达标后实际任股长');
eq(head.lv, rank, '股长任命不改变职级');
ok(head.docs.length > oldDocs, '股长任命实际归档');
const headAgain = clone(head);
E.personnelWindow(head);
eq([head.post.core, head.post.guizhang, head.docs, head.lv],
  [headAgain.post.core, headAgain.post.guizhang, headAgain.docs, headAgain.lv],
  '已有股长不重复加含金量或归档');
head.date = { y: 7, m: 1 }; head.age = 28; head.stats.months = 72;
ok(OF.makePending(head, 'promote'), '股长后续可生成合法晋升岗位');
ok(OF.apply(head, 0), '实际择岗任命成功');
eq(head.post.guizhang, undefined, '换岗后清除原部门股长身份');
/* 平级三规则：真实部门领导，任期取真实建制；只控制重用骰验证两端。 */
function leader(band, years) {
  const s = state(44001, 4);
  s.perf = { year: 3, score: { fail: 30, pass: 60, good: 80 }[band], band };
  s.lastMoveMonth = s.stats.months - years * 12;
  s.postYears = 99; // 旧计数不能覆盖真实月数。
  return s;
}
const lim = PR.tenureLimit(leader('pass', 1));
ok(lim > W.reusePostYears, '真实部门任期允许届满前的重用考察');
eq(PR.flatRules(leader('pass', lim)).kind, 'rotate', '任期届满且合格安排轮岗');
eq(PR.flatRules(leader('fail', lim)).kind, 'marginal', '任期届满且不合格安排边缘化平调');
eq(PR.flatRules(leader('fail', W.reusePostYears)).kind, 'stay', '任期未满且不合格不重用');
eq(PR.flatRules(leader('pass', 1)).kind, 'stay', '未达调动门槛不被旧年数提前轮岗');
const strong = leader('good', W.reusePostYears);
strong.attrs.rep = strong.attrs.sub = strong.attrs.net = 95;
strong.polLedger[0].amount = 2000;
const stream = R.stream;
function flatWithRoll(s, roll) {
  R.stream = (st, name) => name === 'reuse' ? { next: () => roll } : stream(st, name);
  try { return PR.flatRules(s); } finally { R.stream = stream; }
}
const hit = flatWithRoll(strong, 0), missed = flatWithRoll(strong, 0.99);
ok(hit.score >= ST.cfg.move.outcomeRule.reuseAt && hit.p > 0 && hit.p < 1,
  '真实综合分达线后仍按概率重用');
eq(hit.kind, 'reuse', '重用骰命中时安排重用');
eq(missed.kind, 'stay', '同等条件未命中时留任');
const weak = leader('good', W.reusePostYears), noReuse = PR.flatRules(weak);
eq([noReuse.kind, noReuse.p], ['stay', 0], '良好绩效但综合分不足不进入重用掷骰');
const frozen = clone(strong);
PUN.add(frozen, 'warn');
eq(PR.flatRules(frozen).kind, 'stay', '处分期内不平级重用');
console.log('窗口分布 ' + JSON.stringify({ months: distribution, average, multiRate }));
console.log(checks + '/' + checks + ' PASS：真实时钟、窗口概率、年度上限、待择岗、股长及平级规则');
