'use strict';
/* 高配/中央判定 UI 呈现端到端验收（2026-12-20 残留清理子任务A）：
 * 构造高配/中央 pendingOffer，断言 offers.attachContest 挂出的呈现
 * 数据含对手名+职务、双方评分、胜负结论、落选安抚文案，框架词 0，
 * 且不改择岗池构成、落选不阻断择岗、重复挂载幂等。
 * 浮层渲染本身（L4-view/app.js openOffer）做静态接线断言。 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const loaded = require('./_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, E = ST.rt.engine;
const OF = ST.svc.offers;
console.log('load bad:', JSON.stringify(loaded.bad));
assert(OF && OF.attachContest && OF.makePending, 'offers.attachContest 未暴露');

function state(lv, title, band, pol, perf, deptName) {
  const s = E.newRun(20261220, { education: 'bachelor' });
  ST.svc.entry.accept(s);
  s.lv = lv; s.age = 38 + lv * 2;
  s.post = Object.assign({}, s.post, { title, band, kind: 'chief', deptName: deptName || title });
  s.stats.months = 240 + lv * 12;
  s.lastMoveMonth = s.stats.months - 36;
  s.lastPromoMonth = s.stats.months - 48;
  s.date = { y: 2040, m: 6 };
  s.perf = { year: 2039, score: perf, band: ST.svc.perf.band(perf) };
  s.attrs.net = 62; s.attrs.sub = 70; s.attrs.rep = 64;
  s.reviewRisk = 24; s.punish = []; s.perfLog = [];
  s.polLedger = [{ y: 2039, m: 12, amount: pol, note: '履职政绩' }];
  s.pendingOffer = null;
  return s;
}
const allLines = [];
function checkContest(pend, label) {
  assert(pend.contest, label + ': contest 未挂载');
  const text = pend.contest.lines.join('\n');
  allLines.push(text);
  console.log('--- ' + label + ' ---\n' + text);
  return text;
}

/* 1) 高配胜：县委书记强势，候选含市委常委兼县委书记高配席 */
{
  const s = state(6, '书记', 'county', 600, 95, '松丘县委');
  const pend = { type: 'promote', y: 2040, m: 6, list: [
    { band: 'city', lv: 7, title: '书记', deptName: '松丘县委',
      highConfig: { localBand: 'county', seat: 'standing' } },
    { band: 'city', lv: 7, title: '副市长', deptName: '竹丘市人民政府' }] };
  const listBefore = JSON.stringify(pend.list);
  const contest = OF.attachContest(s, pend);
  const text = checkContest(pend, '高配胜');
  assert.strictEqual(JSON.stringify(pend.list), listBefore, '择岗池构成被改动');
  const item = contest.items[0];
  assert.strictEqual(item.kind, 'standing');
  assert.deepStrictEqual(item.candidateIdx, [0]);
  assert.strictEqual(item.playerWon, true, '强势县委书记应胜出: ' + text);
  const rival = item.candidates.filter(c => !c.player)[0];
  assert(rival.name && rival.name !== '你' && rival.title === '副市长', '对手名+职务缺失');
  assert(text.includes(rival.name + '（副市长）评分 '), '对手评分未呈现');
  assert(/你（县委书记）评分 \d\.\d{3}/.test(text), '玩家评分未呈现');
  assert(text.includes('考察胜出') && text.includes('直接入常'), '胜负结论未呈现');
  assert.strictEqual(item.comfort, null);
  /* 幂等：重复打开浮层不重复判定/记账 */
  const logLen = (s.standingContestLog || []).length;
  assert.strictEqual(OF.attachContest(s, pend), contest);
  assert.strictEqual((s.standingContestLog || []).length, logLen, '重复判定记账');
}

/* 2) 高配负：县委书记弱势落选，安抚文案 + 不阻断择岗 */
{
  const s = state(6, '书记', 'county', 10, 60, '松丘县委');
  const pend = { type: 'promote', y: 2040, m: 6, list: [
    { band: 'city', lv: 7, title: '书记', deptName: '松丘县委',
      highConfig: { localBand: 'county', seat: 'standing' } }] };
  OF.attachContest(s, pend);
  const text = checkContest(pend, '高配负');
  const item = pend.contest.items[0];
  assert.strictEqual(item.playerWon, false, '弱势县委书记应落选: ' + text);
  assert(text.includes('组织谈话安抚'), '落选安抚文案缺失');
  assert(text.includes('本次择岗去向不受影响'), '不阻断择岗文案缺失');
  assert.strictEqual(pend.list.length, 1, '落选后候选被移除（阻断择岗）');
}

/* 3) 中央负：省委书记弱势，候选含副总理 + 临江省书记高配入局席 */
{
  const s = state(10, '书记', 'province', 10, 60, '随门省委');
  const pend = { type: 'promote', y: 2040, m: 6, seniorYear: 2040, list: [
    { band: 'central', lv: 11, title: '副总理', deptName: '政务院' },
    { band: 'province', lv: 11, title: '书记', deptName: '临江省委', prov: '临江省' }] };
  OF.attachContest(s, pend);
  const text = checkContest(pend, '中央负（含临江席）');
  const item = pend.contest.items[0];
  assert.strictEqual(item.kind, 'central');
  assert.deepStrictEqual(item.candidateIdx, [0, 1], '临江 lv11 席未纳入中央判定呈现');
  assert.strictEqual(item.playerWon, false, '弱势省委书记应落选: ' + text);
  const rivals = item.candidates.filter(c => !c.player);
  assert.strictEqual(rivals.length, 3);
  rivals.forEach(r => assert(text.includes(r.name + '（' + r.title + '）评分 '),
    '中央对手呈现缺失: ' + r.name));
  assert(/你（随门省委书记）评分 \d\.\d{3}/.test(text), '玩家具体职务+评分未呈现');
  assert(text.includes('排序在前补缺中央副国级席位'), '中央胜负结论未呈现');
  assert(text.includes('组织谈话安抚') && text.includes('不受影响'), '中央安抚文案缺失');
  assert.strictEqual(pend.list.length, 2, '落选后候选被移除（阻断择岗）');
}

/* 4) 中央胜 + 政务委员主身份：公安部部长候选不写成政议局委员补缺 */
{
  const s = state(10, '省长', 'province', 900, 96, '随门省人民政府');
  const pend = { type: 'promote', y: 2040, m: 6, seniorYear: 2040, list: [
    { band: 'central', lv: 11, title: '公安部部长', deptName: '公安部',
      hats: ['政务委员'] }] };
  OF.attachContest(s, pend);
  const text = checkContest(pend, '中央胜（政务委员席）');
  assert.strictEqual(pend.contest.items[0].playerWon, true, '强势省长应胜出: ' + text);
  assert(text.includes('考察排序第一'), '中央胜结论未呈现');
  assert(!text.includes('补缺政议局委员'), '政务委员席被误写为政议局委员补缺');
}

/* 5) 副职高配：兼副市长不是常委席，但同样呈现对手+双方评分 */
{
  const s = state(6, '书记', 'county', 300, 90, '松丘县委');
  const pend = { type: 'promote', y: 2040, m: 6, list: [
    { band: 'city', lv: 7, title: '书记', deptName: '松丘县委',
      highConfig: { localBand: 'county', seat: 'deputy' } }] };
  OF.attachContest(s, pend);
  const text = checkContest(pend, '副职高配');
  const item = pend.contest.items[0];
  assert.strictEqual(item.kind, 'highConfig-deputy');
  assert(text.includes('副市长兼县委书记'), '副职高配说明缺失');
  assert(!text.includes('常委席位考察'), '副职高配被误写为常委考察');
  const rival = item.candidates.filter(c => !c.player)[0];
  assert(rival && rival.name && rival.title === '县委书记', '副职高配对手缺失');
  assert(text.includes(rival.name + '（县委书记）评分 '), '副职高配对手评分未呈现');
  assert(/你（县委书记）评分 \d\.\d{3}/.test(text), '副职高配玩家评分未呈现');
  assert(typeof item.playerWon === 'boolean' && item.winnerName, '副职高配胜负未呈现');
}

/* 5b) 副市长胜出入常：玩家为副市长，常委席考察对手为县委书记 */
{
  const s = state(7, '副市长', 'city', 600, 95, '竹丘市人民政府');
  const pend = { type: 'reuse', y: 2040, m: 6, list: [
    { band: 'city', lv: 7, title: '副市长', deptName: '竹丘市人民政府',
      standing: true,
      highConfig: { localBand: 'county', seat: 'standing' } }] };
  OF.attachContest(s, pend);
  const text = checkContest(pend, '副市长胜出入常');
  const item = pend.contest.items[0];
  assert.strictEqual(item.playerWon, true, '强势副市长应胜出入常: ' + text);
  const rival = item.candidates.filter(c => !c.player)[0];
  assert(rival.title === '县委书记', '副市长入常对手应为县委书记');
  assert(text.includes(rival.name + '（县委书记）评分 '), '对手评分未呈现');
  assert(/你（副市长）评分 \d\.\d{3}/.test(text), '玩家评分未呈现');
  assert(text.includes('考察胜出入常'), '入常结论未呈现');
}

/* 6) 普通候选不挂 contest */
{
  const s = state(6, '县长', 'county', 300, 90, '松丘县人民政府');
  const pend = { type: 'promote', y: 2040, m: 6, list: [
    { band: 'city', lv: 7, title: '副市长', deptName: '竹丘市人民政府' }] };
  assert.strictEqual(OF.attachContest(s, pend), null);
  assert.strictEqual(pend.contest, undefined);
}

/* 7) makePending 真实路径：lv12 平级重用生成中央候选时自动挂判定 */
{
  const s = state(12, '总理', 'central', 700, 92, '政务院');
  const pend = OF.makePending(s, 'reuse');
  assert(pend && pend.list.length, 'lv12 reuse 未生成候选');
  console.log('makePending lv12 reuse 候选:',
    pend.list.map(c => c.band + '/' + c.lv + '/' + c.deptName + c.title).join(' | '));
  const text = checkContest(pend, 'makePending 中央');
  assert(pend.contest.items.some(it => it.kind === 'central'), 'makePending 未挂中央判定');
  assert(/评分 \d\.\d{3}/.test(text), 'makePending 判定评分未呈现');
}

/* 8) 框架词 0（全部呈现行） */
const frame = /本级主官|本线|本座位|决策门槛|候选人\d/;
const frameHits = (allLines.join('\n').match(new RegExp(frame, 'g')) || []).length;
console.log('框架词命中:', frameHits);
assert.strictEqual(frameHits, 0);

/* 9) 浮层接线静态断言：openOffer 补挂 + 顶部块 + 日志 + 候选行标注 */
const app = fs.readFileSync(path.join(__dirname, '..', 'L4-view', 'app.js'), 'utf8');
['attachContest(S, pend)', '组织考察结果', 'pushLog(it.lines.join',
 'offer-contest-line', '本次择岗不受影响'].forEach(snippet =>
  assert(app.includes(snippet), 'app.js 缺少接线: ' + snippet));
assert(!frame.test(app.slice(app.indexOf('组织考察结果') - 2000,
  app.indexOf('组织考察结果') + 2000)), 'app.js 判定呈现段含框架词');

console.log('ALL OK');
