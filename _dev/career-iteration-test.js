'use strict';
/* 真实模板与服务：跨月机会对照、权限和名额、年度事实与存档兼容。 */
const assert = require('assert'), fs = require('fs');
const loaded = require('./_loadbrowser')({ skipBoot: true }), ST = loaded.ST;
const { gen: G, inst: I, pool: PL, linkage: L, career: C, promote: PR, office: O } = ST.svc;
const E = ST.rt.engine, save = ST.rt.save, make = require('./_office-fixture')(ST);
const clone = x => JSON.parse(JSON.stringify(x));
let checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); checks++; }
eq(loaded.bad, [], '真实脚本顺序无加载错误');
eq(ST.svc.template.checkAll(ST.content.all()).errors, [], '全库模板和决定定义有效');
const roots = ST.content.templates.filter(t =>
  ['fin.C4.y','housing.C4.y','transport.C4.y','gov.C4.y'].includes(t.id) && t.crossMonthRoot);
eq(roots.length, 4, '经审定的四个资金、验收与回访入口仍在现行目录');
const snapshot = ST.content.templates, odds = L.START_ODDS, boost = PL.CROSS_MONTH_BOOST, projectBoost = PL.PROJECT_ENTRY_BOOST;

/* 同一适岗节点、同一种子、同月，仅改变首环概率。 */
const eligible = make('fin', 'C');
let low = 0, high = 0;
for (let seed = 1; seed <= 500; seed++) {
  const s = clone(eligible); s.seed = seed;
  L.START_ODDS = 0.45; const before = L.nextFor(s);
  L.START_ODDS = odds; const after = L.nextFor(s);
  if (before) low++; if (after) high++;
  ok(!before || !!after, '提高概率不丢失原先命中的适岗首环');
}
ok(high > low + 50, '真实联动投放函数的首环机会实质增加');
L.START_ODDS = odds;

/* 普通月度清单对照：旧内容/旧权重/旧概率 vs 新内容/新权重/新概率。
 * 没有事后塞卡，没有改岗位或自动批准项目。 */
function sample(next) {
  ST.content.templates = next ? snapshot : snapshot.filter(t => !t.crossMonthRoot);
  L.START_ODDS = next ? odds : 0.45; PL.CROSS_MONTH_BOOST = next ? boost : 1;
  PL.PROJECT_ENTRY_BOOST = next ? projectBoost : 1;
  let rootOffers = 0, projectOffers = 0, linkOffers = 0;
  for (const [line, role] of [['fin', 'C'], ['housing', 'M'], ['transport', 'D'], ['gov', 'C']]) {
    for (let seed = 1; seed <= 24; seed++) {
      const s = make(line, role, 310000 + seed);
      /* fixture复制了初始局的子流；对照样本按各自seed初始化真实抽牌流。 */
      s.rng = {};
      G.monthly(s);
      const items = s.monthEvents.items.filter(it => !it.incident);
      eq(items.length, 8, '对照每月日常八件');
      eq(items.filter(it => it.follow || it.chain || it.link || it.derived).length <= 1, true, '额外事项每月至多一件');
      const sources = {};
      items.filter(it => !it.link && !it.chain && !it.follow && !it.derived).forEach(it => {
        const t = ST.content.templates.find(t => t.id === it.tplId);
        const src = PL.sourceOf(s, t); sources[src] = (sources[src] || 0) + 1;
        if (t.crossMonthRoot || G.FOLLOW_PROFILES[t.id] || G.isFollowTpl(t)) rootOffers++;
        if (t.opts.some(o => o.startProject && o.startProject.approved)) projectOffers++;
      });
      Object.keys(sources).forEach(src => {
        /* 月度形势（第四步）：配额按当月主题取；0 配额来源保留最后防线 1 张豁免。 */
        const cap = PL.srcCap(src, 8, s);
        ok(sources[src] <= (cap === 0 ? 1 : cap), '来源配额保持（含最后防线豁免）');
      });
      linkOffers += items.filter(it => it.link).length;
      eq(s.projects.length, 0, '出现入口不会自动批准或创建项目');
    }
  }
  return { months: 96, rootOffers, projectOffers, linkOffers };
}
let before, after;
try { before = sample(false); after = sample(true); }
finally { ST.content.templates = snapshot; L.START_ODDS = odds; PL.CROSS_MONTH_BOOST = boost; PL.PROJECT_ENTRY_BOOST = projectBoost; }
ok(after.rootOffers > before.rootOffers, '实际月清单中的跨月根事项增加');
console.log('monthly comparison ' + JSON.stringify({ before, after }));
ok(after.projectOffers > before.projectOffers, '实际月清单中的合法立项入口增加');

/* 每张新业务卡都走合法岗位、所选决定与真实后续队列。 */
for (const t of roots) {
  for (const decide of ['accomplish', 'tradeoff', 'procedural', 'improper']) {
    const s = make(t.ownerLine, 'C', 61120, 'county');
    ok(I.authorized(s, t, 'pool'), t.id + ' 对应真实岗位可参与');
    s.monthEvents = { y: s.date.y, m: s.date.m, items: [{ uid: 'root', tplId: t.id }], done: [] };
    const ins = G.byUid(s, 'root');
    const index = ins.opts.findIndex(o => o.decide === decide);
    const rec = G.resolve(s, 'root', index);
    ok(rec && rec.followRoute, t.id + ' 实际选择产生跨月后续');
    const fw = s.followQueue[0] || s.followBacklog[0];
    eq(fw.root.choice.decide, decide, '后续保存真实决定');
    eq(fw.ring, 1, '第一环不越过两环边界');
    if (decide === 'procedural') eq(fw.route, 'approval', '报审不能冒充验收或兑现');
    if (t.line === 'fin' && decide === 'tradeoff') eq(fw.route, 'phased', '财政分期接阶段对账');
    if (t.line === 'govOffice' && decide === 'tradeoff') eq(fw.route, 'petitionStage', '分步协调接群众回访');
    if (['housing', 'transport'].includes(t.line) && decide === 'tradeoff')
      eq(fw.route, 'acceptanceStage', '工程分段接验收复核');
    eq(s.projects.length, 0, '既有工程验收与资金保障不重新立项');
    eq(G.followRouteFor(t, { decide }, { ring: 2, route: fw.route }), null, '两环后不再续接');
  }
  ok(!I.authorized(make('org', 'C', 61120, 'county'), t, 'pool'), '组织机关不能取得行政业务入口');
}
const financeStaff = make('fin', 'C'); financeStaff.post.org.mid = '人事科';
ok(!I.authorized(financeStaff, roots.find(t=>t.id==='fin.C4.y'), 'pool'), '人事科不能取财政保障业务');

/* 月度诊断由游玩写入，阅读和重复观察不推进随机流、不重复计数。 */
const s = make('fin', 'C');
G.monthly(s); O.recordPost(s, true);
C.observe(s);
const record = JSON.stringify(s);
for (let n = 0; n < 10; n++) C.diagnose(s);
eq(JSON.stringify(s), record, '读取诊断纯只读');
C.observe(s); eq(JSON.stringify(s), record, '同月观察防重');
const missingFamily = clone(s); delete missingFamily.family;
const oldFields = JSON.stringify(missingFamily);
C.diagnose(missingFamily);
eq(JSON.stringify(missingFamily), oldFields, '读取旧档诊断不补写家庭字段');
const r = PR.tryPromote(s);
eq(s.careerDiag.attempts.length, 1, '真实尝试留档');
eq(C.diagnose(s).orgAttempts + C.diagnose(s).ownAttempts, r.called ? 1 : 0, '不满足条件的调用不冒充考察');

/* 跑完两个真实年度，再改未来事实，过去述职应完全不变。 */
let live = E.newRun(631201); ST.svc.entry.accept(live);
for (let n = 0; n < 24 && !live.over; n++) {
  if (live.pendingReview) ST.svc.punish.resolveReview(live, 'full');
  if (live.pendingOffer) ST.svc.offers.apply(live, 0);
  ST.view.events.autoPlay(live, 'good');
  const oldYear = live.date.y, yearEnding = live.date.m === 12, cashAtYearEnd = live.money;
  E.nextMonth(live);
  if (yearEnding) {
    const report = live.annualReports.find(r => r.year === oldYear);
    eq(report.cash, cashAtYearEnd, '年度现金冻结在次年薪酬和支出之前');
    ok(report.posts.every(p => p.y <= oldYear && p.end.y <= oldYear), '年结任命不混入旧年述职');
  }
}
eq(live.annualReports.length, 2, '每个完整年度保存一份述职');
eq(live.annualReports[0].diagnosis.months, 12, '首年记录十二个实际月份');
ok(live.annualReports[0].keyItems.length > 0, '年度述职包含真实办理记录');
eq(live.annualReports[0].perf.score, live.perfLog[0].score, '述职考核与实际年结一致');
const history = clone(live.annualReports), originalCash = history[0].cash;
live.money += 12345;
if (live.cvLog[0]) live.cvLog[0].outcome = '未来变化';
eq(live.annualReports, history, '现金和后续结果变化不改旧年事实');
eq(history[0].cash, originalCash, '旧年现金不含未来收入');
const governanceView = clone(live);
governanceView.polLedger = [{ y: 2, m: 1, amount: 12, note: '年度治理成效' },
  { y: 2, m: 6, amount: 3, note: '事件结算' }];
eq(C.beginYear(governanceView, 2).pol, 3, '旧年度治理不冒充次年事件成果');
save.slotWrite(live, 0);
ok(save.importText(save.exportText(live), 1), '新述职和诊断可真实导出导入');
const restored = save.slotRead(1);
eq(restored.annualReports, live.annualReports, '读档保留年度事实');
eq(restored.careerDiag, live.careerDiag, '读档保留诊断账');
eq(restored.rng, live.rng, '读档不重抽');
eq(restored.monthEvents, clone(live.monthEvents), '读档保持当月清单');
const legacy = clone(live); delete legacy.careerDiag; delete legacy.annualReports;
ok(save.importText(save.exportText(legacy), 2), '旧档可继续');
eq(save.slotRead(2).annualReports, undefined, '不伪造旧年度述职');
for (const mutate of [
  x => { x.careerDiag.months[0].blockers = {}; },
  x => { x.careerDiag.attempts = {}; },
  x => { x.annualReports[0].perf = null; },
  x => { x.annualReports[0].projects = {}; },
  x => { x.annualReports[0].diagnosis.months = '12'; }
]) {
  const bad = clone(live); mutate(bad);
  assert.throws(() => save.importText(save.exportText(bad), 1), /存档/); checks++;
  eq(save.slotRead(1).annualReports, live.annualReports, '非法新字段不覆盖原存档');
}
const result = { checks, linkage: { seeds: 500, before: low, after: high }, monthly: { before, after } };
if (process.env.SHITU_ITERATION_REPORT) fs.writeFileSync(process.env.SHITU_ITERATION_REPORT, JSON.stringify(result, null, 2));
console.log(checks + '/' + checks + ' PASS: career iteration ' + JSON.stringify(result));
