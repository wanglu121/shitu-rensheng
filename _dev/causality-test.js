'use strict';
const assert = require('assert');
const ST = require('./_loadbrowser')().ST, E = ST.rt.engine;
const P = ST.svc.project, G = ST.svc.gen, AP = ST.svc.apply, SAL = ST.svc.salary;
let checks = 0;
const makeOffice = require('./_office-fixture')(ST);
function eq(a, b, why) { assert.deepStrictEqual(a, b, why); checks++; }
function ok(a, why) { assert.ok(a, why); checks++; }
function state(seed = 61120, line = 'gov', role = 'M') {
  const s = makeOffice(line, role, seed);
  ST.svc.postpath.display(s); E.reinitPanels(s, true); return s;
}
function event(s, id, key, opt, extra = {}) {
  s.monthEvents = { items: [Object.assign({ uid: key, tplId: id }, extra)], done: [] };
  const ins = G.byUid(s, key), idx = ins.opts.findIndex(o => o.decide === opt);
  assert.ok(idx >= 0, id + ' 的真实选项存在');
  return G.resolve(s, key, idx);
}
function chain(s, p, pick) {
  const ins = P.makeInstance(s, p);
  s.monthEvents = { items: [{ uid: ins.uid, chain: true, required: true }], done: [] };
  const rec = G.resolve(s, ins.uid, ins.opts.findIndex(pick));
  ok(!!rec, '真实链节点可结算');
  eq(G.resolve(s, ins.uid, 0), null, '链节点不可重复结算');
  ok(!!G.byUid(s, ins.uid).done, '结算后原卡与所选决定仍可重建');
  return rec;
}
// 同名部门跨辖区移交；同辖区换部门不重抽地方基本面。
const transfer = state(61120, 'fin', 'M'), oldPost = Object.assign({}, transfer.post);
const old = P.start(transfer, { size: 2, approved: true, name: '南岭县项目' });
old.k = 2; const oldScope = old.ownerScope;
const priorPanels = Object.assign({}, transfer.panels), oldBase = transfer.pay.base;
transfer.pendingOffer = { type: 'rotate', list: [Object.assign({}, transfer.post,
  { city: '云南市', lv: transfer.lv })] };
ST.svc.offers.apply(transfer, 0);
eq(old.ownerScope, oldScope, '项目辖区不随玩家改变');
eq(P.belongs(transfer, old), false, '跨县同名财政局不接原项目');
eq(old.k, 0, '未完成贡献在移交时清零');
eq(P.monthFinance(transfer).length, 0, '旧县项目不影响新县财政');
ok(transfer.panels.gdp !== priorPanels.gdp, '同层级跨县重新取得地方基本面');
eq(transfer.panelY0, null, '新县不沿用旧县年度增长基线');
eq(transfer.pay.base, oldBase, '保留既定同层级薪资规则');
P.onTransfer(transfer, '再次调动', oldPost);
eq(old.former.length, 1, '同一次移交不会重复归档');
const freshPanels = Object.assign({}, transfer.panels);
transfer.pendingOffer = { type: 'rotate', list: [Object.assign({}, makeOffice('edu', 'M').post,
  { prov: transfer.post.prov, city: transfer.post.city, lv: transfer.lv })] };
ST.svc.offers.apply(transfer, 0);
eq(transfer.panels, freshPanels, '同县换部门保留地方基本面');
const legacy = state(61120, 'fin', 'M'), legacyPost = Object.assign({}, legacy.post);
const lp = P.start(legacy, { size: 1.5 }); delete lp.ownerScope;
legacy.post.city = '另一个市'; P.onTransfer(legacy, 'rotate', legacyPost);
eq(lp.ownerScope, P.scopeOf(legacyPost), '旧档在调动前岗位快照上补录辖区');
eq(P.belongs(legacy, lp), false, '旧档跨县也正确移交');

// 准备、续建和大金额事项不会凭空起新工程；八种真实批准入口保留选择差异。
for (const [id, role] of [['gov.M3.a', 'chief'], ['gov.E5.a', 'exec'], ['gov.D5.a', 'deputy']]) {
  const s = state(61120, 'gov', { chief: 'M', exec: 'E', deputy: 'D' }[role]);
  const rec = event(s, id, 'preparation', 'accomplish');
  ok(!rec.startProject && !s.projects.length, id + ' 不以金额或模板旗标启动项目');
}
for (const line of ['gov', 'dev', 'health', 'edu', 'housing', 'agri', 'transport', 'culture']) {
  const full = state(61120, line), part = state(61120, line), wait = state(61120, line);
  event(full, line + '.M3.z', 'full', 'accomplish');
  event(part, line + '.M3.z', 'part', 'tradeoff');
  event(wait, line + '.M3.z', 'wait', 'procedural');
  eq(full.projects[0].size, 2, line + ' 完整工程为四阶段');
  eq(part.projects[0].size, 1.5, line + ' 首期工程保留较小范围');
  eq(full.projects[0].stageIdx, 1, line + ' 已批准的工程不重复首次立项');
  eq(wait.projects.length, 0, line + ' 暂缓不会启动工程');
  eq(wait.cvLog.at(-1).effects.panels, {}, line + ' 程序等待不虚增GDP');
}
const capacity = state();
for (let i = 0; i < 3; i++) event(capacity, 'gov.M3.z', 'approved-' + i, 'accomplish');
eq(capacity.projects.filter(p => !p.scheduled).length, 2, '同时实施上限仍为两条');
eq(capacity.projects[2].scheduled, true, '超容量的已批准工程保留排期');
eq(P.finOf(capacity.projects[2]).budget, 0, '未排期开工不产生建设现金流');
capacity.projects[0].done = true; P.due(capacity);
eq(capacity.projects[2].scheduled, false, '空出实施名额后按序承接排期');

// 退回重核留在原阶段；部分投用保留待验收；补齐后才能记阶段成果。
const retry = state(), rp = P.start(retry, { size: 1.5, cluster: 'transport' });
const beforePol = ST.model.polTotal(retry), beforePan = Object.assign({}, retry.panels);
chain(retry, rp, o => o.next === 'recheck');
eq(rp.stageIdx, 0, '退回重核不进入建设');
eq(rp.k, 0, '待核不算已推进阶段');
eq(ST.model.polTotal(retry), beforePol, '待核不记阶段成果');
eq(retry.panels, beforePan, '待核也不按优秀档改变地方GDP');
eq(P.monthFinance(retry).length, 0, '未立项尚不产生建设资金支出');
retry.date.m++;
eq(P.due(retry).id, rp.id, '待核事项次月接续');
chain(retry, rp, o => o.tier === 'great');
eq(rp.stageIdx, 1, '补齐并核验后进入建设');
eq(rp.k, 1, '完成阶段只计一次贡献');
rp.stageIdx = 2; rp.k = 2; retry.date.m++;
chain(retry, rp, o => o.tier === 'good');
eq(rp.done, false, '分段投用不等于整个工程完成');
eq(rp.acceptedFraction, 0.5, '已验收部分可产生部分收益');
ok(P.finOf(rp).debt > 0 && P.finOf(rp).gdp > 0, '剩余建设与已投用收益并存');
retry.date.m++;
chain(retry, rp, o => o.tier === 'great');
eq(rp.done, true, '剩余部分验收后才能完成工程');
eq(P.stageOf(rp).id, 'done', '完成后显示最后阶段，不回落首次立项');
eq(P.finOf(rp).debt, 0, '已完成工程不继续产生建设举债');
const reload = JSON.parse(JSON.stringify(retry));
eq(reload.projects[0].settled, rp.settled, '阶段决定与待核过程随存档保留');

// 接续调度窗口有界，但原事项不丢；单位业务与个人责任在调动后区分。
const queue = state(61120, 'fin', 'C');
for (let i = 0; i < 7; i++) event(queue, 'fin.C4.c', 'pay-' + i, 'tradeoff');
eq(queue.followQueue.length, 4, '当前调度窗口有界');
eq(queue.followBacklog.length, 3, '其余待核事项持久保存');
queue.date.m++;
ST.svc.decision.tick(queue, []);
queue.date.m += 2;
const roots = [];
for (let i = 0; i < 7; i++) {
  ST.svc.decision.tick(queue, []);
  const fw = G.takeFollow(queue); roots.push(fw.fw.originUid); queue.date.m++;
}
eq(roots, Array.from({ length: 7 }, (_, i) => 'pay-' + i), '接续按顺序消费，七个原决定都不丢');
const depart = state(61120, 'fin', 'C');
event(depart, 'fin.C4.c', 'unit-payment', 'tradeoff');
depart.post = makeOffice('fin', 'D').post; depart.lv = 4;
event(depart, 'fin.D2.c', 'personal-violation', 'improper');
depart.post.city = '另一个市'; G.onTransfer(depart);
eq(depart.followQueue.length, 1, '业务履约随原单位移交');
eq(depart.followQueue[0].originUid, 'personal-violation', '个人违规纠正不因调动消失');
ok(/移交/.test(depart.cvLog[0].outcome), '移交去向写入真实决定记录');
const backlogTransfer = state(61120, 'fin', 'C');
for (let i = 0; i < 4; i++) event(backlogTransfer, 'fin.C4.c', 'handover-' + i, 'tradeoff');
backlogTransfer.post = makeOffice('fin', 'D').post; backlogTransfer.lv = 4;
event(backlogTransfer, 'fin.D2.c', 'personal-backlog', 'improper');
backlogTransfer.post.city = '另一个市'; G.onTransfer(backlogTransfer);
eq(backlogTransfer.followQueue.length, 0, '原单位窗口清空');
eq(backlogTransfer.followBacklog.length, 1, '待接续清单保留个人责任事项');
backlogTransfer.date.m += 2; backlogTransfer.monthEvents = null;
ST.svc.decision.tick(backlogTransfer, []);
const nextLink = ST.svc.linkage.nextFor;
ST.svc.linkage.nextFor = function () { return null; };
G.monthly(backlogTransfer);
ST.svc.linkage.nextFor = nextLink;
ok(G.instances(backlogTransfer).some(ins => ins.follow && /你已调离/.test(ins.body)),
  '仅待接续清单有责任事项时仍能投放，调离后按本人责任说明');

// 年结早于新月收支，退休不发在岗月薪但结完旧年度。
const year = state(61120, 'fin', 'C'); year.age = 30;
year.date = { y: 5, m: 12 }; year.monthEvents = null; year.money = 0; year.pay.pendingPost = 0.3;
ST.svc.perf.resetYear(year);
for (let i = 0; i < 4; i++) ST.svc.perf.addTier(year, 'great', 1);
const subsidy = SAL.yearEndSubsidy(year), income0 = ST.svc.asset.init(year).income;
const result = E.nextMonth(year);
ok(!!result.yearEnd, '跨年完成年度绩效');
eq(year.perf.year, 5, '考核属于刚结束的年度');
ok(SAL.monthly(year) > 0 && year.pay.postBonus === 0.3, '一月已使用生效加成');
const gained = ST.svc.asset.init(year).income - income0;
const monthly = SAL.monthly(year);
eq(gained, subsidy + monthly + Math.round(monthly * 0.12) + Math.round(monthly * 0.04),
  '年终补贴、一月实际新工资及专项福利正确入账');
ok(!result.log.some(t => /生活.*不足|生活.*紧/.test(t)), '先到账补贴不制造假短缺');
const retire = state(61120, 'fin', 'C');
retire.age = E.retireAge(retire) - 1; retire.date = { y: 20, m: 12 }; retire.monthEvents = null;
const paid = retire.pay.daysPaid, ri0 = ST.svc.asset.init(retire).income, rs = SAL.yearEndSubsidy(retire);
const ending = E.nextMonth(retire);
eq(ending.over.reason, 'retire', '沿用原退休年龄');
ok(ending.yearEnd && retire.perf.year === 20, '退休前完整年度仍有考核');
eq(retire.pay.daysPaid, paid, '退休月不额外发在岗月薪');
eq(ST.svc.asset.init(retire).income - ri0, rs, '退休仍到账上一年补贴');
const quit = state(61120, 'fin', 'C'); quit.age = 30;
quit.date = { y: 6, m: 12 }; quit.monthEvents = null; quit.perfPlan = { stage: 2, y: 6 };
ST.svc.perf.resetYear(quit);
for (let i = 0; i < 4; i++) ST.svc.perf.addTier(quit, 'poor', 1);
const quitIncome = ST.svc.asset.init(quit).income, quitSubsidy = SAL.yearEndSubsidy(quit), quitPaid = quit.pay.daysPaid;
const quitResult = E.nextMonth(quit);
eq(quitResult.over.reason, 'dismiss', '连续培训不合格仍按既定规则劝退');
eq(quit.pay.daysPaid, quitPaid, '劝退月不额外发在岗月薪');
eq(quit.asset.income - quitIncome, quitSubsidy, '劝退也完成刚结束年度的固定补贴结算');
const review = state(); review.pendingReview = ST.svc.punish.makeReview(review);
ok(!!ST.svc.punish.resolveReview(review, 'full'), '实际待审可以处置');
const afterReview = JSON.stringify(review);
eq(ST.svc.punish.resolveReview(review, 'full'), null, '无待审不得重复结算');
eq(JSON.stringify(review), afterReview, '重复审查不改变风险、档案或随机流');
const units = state(); units.panels.env = 50;
AP.delta(units, { pan: { env: 1 } });
eq(units.panels.env, 51, '环境专属变化按指数点，不误当千分比');
for (const [id, role] of [['gov.D4.a', 'D'], ['gov.M5.c', 'M'],
  ['housing.M6.a', 'M'], ['pub.E5.a', 'E'], ['tax.C5.b', 'C']]) {
  const s = state(61120, id.split('.')[0], role);
  const illicit0 = ST.svc.asset.init(s).illegal;
  event(s, id, 'misconduct', 'improper');
  eq(s.asset.illegal, illicit0, id + ' 徇私或隐瞒不凭空生成贿款');
  ok(s.reviewRisk > 0, id + ' 行为仍留下责任风险');
}
const realBribe = state(61120, 'fin', 'C');
event(realBribe, 'trap.C1.a', 'receipt', 'improper');
ok(realBribe.asset.illegal > 0, '明确收受信封仍产生真实非法所得');
const required = state();
P.start(required, { size: 1.5 });
G.monthly(required);
const mandatory = G.instances(required).filter(ins => ins.required && !ins.incident);
eq(mandatory.length, 1, '项目链与其他必办每月只投一个');
ok(mandatory[0].chain, '到期项目为必办，不能搁置');
const ordinary = G.instances(required).find(ins => !ins.required);
eq(G.resolve(required, ordinary.uid, 0), null, '实际结算入口也要求先办必办');
console.log(checks + '/' + checks + ' PASS：辖区归属、项目语义、选择接续与年度边界');
