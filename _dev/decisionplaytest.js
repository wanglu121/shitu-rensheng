'use strict';
/* 浏览器真实脚本顺序、真实模板、真实 resolve 与存档接口。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')(), ST = loaded.ST;
const G = ST.svc.gen, D = ST.svc.decision, E = ST.rt.engine, T = ST.svc.template;
const makeOffice = require('./_office-fixture')(ST);
let checks = 0;
function ok(v, text) { assert.ok(v, text); checks++; }
function eq(a, b, text) { assert.deepStrictEqual(a, b, text); checks++; }
function clone(o) { return JSON.parse(JSON.stringify(o)); }
eq(loaded.bad.filter(e => e !== 'boot.js: document is not defined'), [], '真实服务与内容脚本全部加载成功');
function state(role = 'E', seed = 61120, line = role === 'M' ? 'gov' : 'fin') {
  const s = makeOffice(line, role === 'E' && line !== 'gov' ? 'M' : role, seed, 'county');
  if (s.post.band === 'city' && s.post.kind === 'deputy') s.lv = s.post.lv = 5;
  s.date = { y: 2, m: 5 }; s.attrs.sub = s.attrs.rep = s.attrs.net = 80;
  s.panels.gdp = 1000; s.panels.budget = 100; s.panels.debt = 20;
  s.followQueue = []; s.followBacklog = []; s.decisionCases = []; s.projects = [];
  s.cvLog = []; ST.svc.perf.resetYear(s); return s;
}
function event(s, id, dk, uid = 'original', extra = {}) {
  s.monthEvents = { items: [Object.assign({ uid, tplId: id }, extra)], done: [], incidentQueue: [] };
  const ins = G.byUid(s, uid), index = ins.opts.findIndex(o => o.decide === dk);
  ok(index >= 0, id + ' 真实决定存在');
  const rec = G.resolve(s, uid, index);
  ok(rec, id + ' 真实决定能够办理');
  return rec;
}
function tick(s, months = 1) {
  const log = [];
  for (let i = 0; i < months; i++) {
    s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; }
    D.tick(s, log);
  }
  return log;
}
// 取舍在财政、健康与覆盖上有真实优势，并保持已裁定绩效基线。
const full = state(), part = state();
const beforeHealth = full.attrs.health;
const fr = event(full, 'fin.E3.a', 'accomplish'), pr = event(part, 'fin.E3.a', 'tradeoff');
eq(fr.d.perfScore, 10, '完整合法办理基线仍为10');
eq(pr.d.perfScore, 8, '取舍基线仍为8');
ok(part.panels.debt < full.panels.debt, '分期减轻当期筹资债务');
ok(part.attrs.health > full.attrs.health && full.attrs.health < beforeHealth, '取舍降低组织耗损');
eq(full.panels.gdp, 1000, '安排资金不提前算成果');
eq(ST.model.polTotal(full), 0, '安排阶段不提前兑现政绩');
eq(full.yearGreat || 0, 0, '安排阶段不提前记录重大办结');
const count = full.acc.count; tick(full, 2); tick(part, 3);
ok(full.panels.gdp > part.panels.gdp && part.panels.gdp > 1000, '完整与首期任务的实际收益不同');
eq(full.acc.count, count, '到期反馈不重复计算办件数');
/* 2026-12-13 用户裁定：政绩随事件按决定类型结算，矩阵不再清零/折减——
 * 完整办理（核实动作）兑现后照记政绩，白核不清零；取舍（折中动作）政绩始终为正。 */
ok(ST.model.polTotal(full) > 0, '完整办理兑现后按决定类型记政绩（白核不再清零）');
ok(ST.model.polTotal(part) > 0, '推进型办理兑现后记录政绩');
/* 第五波收拢：瞒报侥幸推进（conceal×好侧）统一记差档——矩阵解析单一入口，
 * 项目链与一次性事件共用，瞒报不给好政绩；撞实情差照旧进烂尾。 */
eq(ST.svc.mattertype.matrixResolve('conceal', 'good').tier, 'poor', '瞒报侥幸推进记差档（矩阵解析单一入口）');
eq(ST.svc.mattertype.matrixResolve('conceal', 'bad').collapse, true, '瞒报撞实情差进烂尾管道');
eq(full.yearGreat, 1, '实际重大办结只记录一次');
const fulfilled = clone(full); D.tick(full, []);
eq(full.panels, fulfilled.panels, '同月重绘或重复tick不重复兑现');
eq(full.acc, fulfilled.acc, '绩效反馈幂等');
const pressured = state(), conservative = state();
pressured.panels.debt = conservative.panels.debt = 380;
event(pressured, 'fin.E3.a', 'accomplish'); event(conservative, 'fin.E3.a', 'tradeoff');
tick(pressured, 2); tick(conservative, 3);
eq(pressured.decisionCases[0].status, 'shortfall', '承压时完整承诺出现实际缺口');
eq(conservative.decisionCases[0].status, 'fulfilled', '同一财力下分期安排可履行');
eq(pressured.panels.gdp, 1000, '缺口不能虚增GDP');
ok(pressured.acc.penalty < 0, '未兑现影响当下绩效');
const gapFollow = G.takeFollow(pressured);
event(pressured, gapFollow.tplId, 'tradeoff', 'reschedule-gap', {follow:true,required:true,fw:gapFollow.fw});
eq(pressured.decisionCases[0].status, 'implementing', '资源缺口可以通过后续重新安排');
const gapCount = pressured.acc.count;
tick(pressured, 3);
eq(pressured.decisionCases[0].status, 'fulfilled', '缩小安排后实际履行');
eq(pressured.acc.count, gapCount, '重新安排的到期不重复办件');
// 保财政与保关键项目分别兑现不同方向，不是全局固定优劣。
const fiscal = state('E', 61120, 'gov'), priority = state('E', 61120, 'gov');
event(fiscal, 'gov.E2.a', 'tradeoff'); event(priority, 'gov.E5.a', 'tradeoff');
ok(fiscal.panels.debt < 20 && priority.panels.debt > 20, '偿付优先与项目优先债务方向不同');
tick(fiscal, 3); tick(priority, 3);
ok(priority.panels.gdp > fiscal.panels.gdp, '项目优先带来较多后续经济收益');
// 科员提案三种结果：经济效果不能发生在送审当月。
for (const [value, expected] of [[90, 'adopted'], [40, 'modified'], [10, 'returned']]) {
  const s = state('C');
  s.attrs.sub = s.attrs.rep = s.attrs.net = value;
  const rec = event(s, 'fin.C4.c', 'accomplish');
  eq(rec.authority, 'proposed', '科员形成拟办而非拍板');
  eq(s.panels.debt, 20, '拟案送审不改变债务');
  eq(s.panels.gdp, 1000, '拟案送审不改变GDP');
  eq(ST.model.polTotal(s), 0, '拟案送审不预领政绩');
  eq(G.takeFollow(s), null, '审批前不能投放已经落实的核对卡');
  const s2 = clone(s); tick(s); tick(s2);
  eq(s.decisionCases[0].status, expected, '材料与资源决定审批结果 ' + expected);
  eq(s.decisionCases[0], s2.decisionCases[0], '存档重放审批结果一致');
  if (expected === 'returned') {
    eq(s.panels.debt, 20, '退回不产生实施债务');
    const ready = G.takeFollow(s);
    eq(ready.fw.route, 'authorityReturn', '退回进入真实补证修订入口');
    const r2 = event(s, ready.tplId, 'accomplish', 'revision', { follow: true, required: true, fw: ready.fw });
    ok(r2.caseId, '修订回复连接原案');
    eq(s.decisionCases[0].status, 'proposed', '补证重新送审');
    eq(ST.model.polTotal(s), 0, '补证不提前记原案成果');
    s.attrs.sub = s.attrs.rep = s.attrs.net = 90;
    tick(s);
    eq(s.decisionCases[0].status, 'modified', '补证后的原案可以修改采纳');
  } else {
    tick(s);
    eq(s.decisionCases[0].status, 'fulfilled', '已采纳按时兑现');
    ok(s.cvLog[0].decisionHistory.length >= 3, '原案保存送审、回复、兑现过程');
  }
}
const resourceReturn = state('C'); resourceReturn.panels.debt = 500;
event(resourceReturn, 'fin.C4.c', 'accomplish'); tick(resourceReturn);
eq(resourceReturn.decisionCases[0].status, 'returned', '材料充分仍须尊重资源条件');
// 2026-12-15 用户裁定：财力承压退回是辖区条件，不扣经办人绩效；材料不足退回才扣。
eq(resourceReturn.decisionCases[0].returnReason, 'resources', '资源退回记明原因');
eq(resourceReturn.acc.penalty || 0, 0, '财力承压退回不扣经办人绩效');
ok(!resourceReturn.decisionCases[0].perfAdjust, '资源退回不在原案上记绩效修正');
const qualityReturn = state('C'); qualityReturn.attrs.sub = qualityReturn.attrs.rep = qualityReturn.attrs.net = 10;
event(qualityReturn, 'fin.C4.c', 'accomplish'); tick(qualityReturn);
eq(qualityReturn.decisionCases[0].status, 'returned', '材料不足同样退回');
eq(qualityReturn.decisionCases[0].returnReason, 'quality', '材料退回记明原因');
eq(qualityReturn.acc.penalty, -1, '材料不足退回扣经办人绩效 1 分');
const bothReturn = state('C'); bothReturn.attrs.sub = bothReturn.attrs.rep = bothReturn.attrs.net = 10;
bothReturn.panels.debt = 500;
event(bothReturn, 'fin.C4.c', 'accomplish'); tick(bothReturn);
eq(bothReturn.decisionCases[0].returnReason, 'quality', '两条同时成立按材料不足记');
eq(bothReturn.acc.penalty, -1, '材料与财力同时不足仍按材料扣 1 分');
const rejectThenForce = state('C');
rejectThenForce.attrs.sub = rejectThenForce.attrs.rep = rejectThenForce.attrs.net = 10;
event(rejectThenForce, 'fin.C4.c', 'accomplish'); tick(rejectThenForce);
const ret = G.takeFollow(rejectThenForce);
event(rejectThenForce, ret.tplId, 'improper', 'forced-revision', { follow: true, required: true, fw: ret.fw });
eq(rejectThenForce.decisionCases[0].status, 'irregular', '被退回仍实施不能变成采纳');
tick(rejectThenForce, 2);
eq(rejectThenForce.decisionCases[0].status, 'accountability', '修订入口的违规也有延期责任');
const supervise = state('M', 61120, 'agri'); event(supervise, 'agri.M6.c', 'tradeoff'); tick(supervise, 2);
eq(supervise.panels.debt, 20, '企业粮款兑付不会变成政府债务');
const audit = state('C', 61120, 'audit'); event(audit, 'audit.C4.c', 'accomplish'); tick(audit, 2);
eq(audit.panels.debt, 20, '审计整改意见不能代替付款机关举债');
// 依法退回不是获准施工；法定前期工作也不冒充项目成果。
const waiting = state(), preparation = state('M'), support = state('E', 61120, 'dev');
event(waiting, 'fin.E3.a', 'procedural'); tick(waiting, 2);
eq(waiting.decisionCases[0].status, 'meetingDeferred', '重大方案未获会议授权时保持暂缓');
eq(waiting.panels.gdp, 1000, '程序等待不增加GDP');
eq(G.takeFollow(waiting),null,'暂缓议题不额外生成已经落实的反馈卡');
const waitingCase=waiting.decisionCases[0],waitingCount=waiting.acc.count;
const revisedIndex=waitingCase.meeting.proposal.ins.opts.findIndex(o=>o.decide==='accomplish');
ok(D.reviewMeeting(waiting,waitingCase.id,revisedIndex,{approach:'coordinate',position:'support'}),
  '原议题可在补齐条件后重新审议');
eq(waiting.acc.count,waitingCount,'原议题重议不另记办件');
eq(waiting.decisionCases[0].status, 'implementing', '条件补齐后的合法后续可以开始办理');
eq(waiting.panels.gdp, 1000, '重新开始办理仍不提前算成果');
tick(waiting, 2);
eq(waiting.decisionCases[0].status, 'fulfilled', '会议重议后可按新节点兑现');
const finalRevision = state('C');
event(finalRevision, 'fin.C4.c', 'procedural'); tick(finalRevision, 3);
let re = G.takeFollow(finalRevision);
event(finalRevision, re.tplId, 'accomplish', 'first-approval',
  {follow:true,required:true,fw:re.fw});
finalRevision.panels.debt = 500; tick(finalRevision);
eq(finalRevision.decisionCases[0].status, 'returned', '新条件仍不足时退回重新拟办');
re = G.takeFollow(finalRevision);
eq(re.fw.ring, 2, '退回继续使用原第二环');
event(finalRevision, re.tplId, 'accomplish', 'last-approval',
  {follow:true,required:true,fw:re.fw});
tick(finalRevision);
eq(finalRevision.followQueue.length + finalRevision.followBacklog.length, 0,
  '第二环后仍有待核记录，但不重新生成第三环必办');
event(preparation, 'gov.M3.a', 'accomplish'); tick(preparation, 2);
eq(preparation.panels.gdp, 1000, '前期合法论证不当作工程竣工');
eq(preparation.projects.length, 0, '前期不凭空立项');
event(support, 'dev.E2.b', 'procedural'); tick(support, 2);
eq(support.decisionCases[0].support, 'granted', '明确申请延期窗口才收到支持回复');
eq(support.panels.gdp, 1000, '保留申报窗口不等于获准实施');
ok(/窗口/.test(support.cvLog[0].outcome), '实际回复回写档案');
const funds = state('E', 61120, 'gov'); event(funds, 'gov.E5.a', 'accomplish'); tick(funds, 2);
eq(funds.decisionCases[0].support, 'granted', '明确上级资金申请能够落实');
ok(/补助已落实/.test(funds.cvLog[0].outcome), '资金支持的兑现有明确来源');
// 违规短期收益与延期审计、资金问题分开发生；非资金业务不凭空造债。
const bad = state('M'); const br = event(bad, 'gov.M5.b', 'improper');
ok(ST.model.polTotal(bad) > 0 && br.advance, '违规抢进度保留短期政绩');
const risk = bad.reviewRisk, debt = bad.panels.debt; tick(bad);
eq(bad.reviewRisk, risk, '资金核查不提前兑现');
tick(bad);
ok(bad.reviewRisk > risk && bad.panels.debt > debt, '到期产生审计线索与资金缺口');
eq(bad.decisionCases[0].status, 'accountability', '违规实际反馈明确');
const b2 = clone(bad); D.tick(bad, []);
eq(bad.acc.penalty, b2.acc.penalty, '责任绩效调整只一次');
const legal = state('C', 61120, 'culture'); event(legal, 'culturenew.C4.licence', 'improper'); tick(legal, 2);
eq(legal.panels.debt, 20, '文旅执法违规不凭空生成财政债务');
ok(!/资金安排留下缺口/.test(legal.cvLog[0].outcome), '文旅执法复核不串成工程资金事故');
// 调动后旧单位业务收益不进入新单位，个人责任跟随本人。
const transfer = state('M'); event(transfer, 'gov.M5.b', 'improper');
transfer.post.county = '新县'; G.onTransfer(transfer);
const newPanels = clone(transfer.panels); tick(transfer, 2);
eq(transfer.panels, newPanels, '原单位债务与业务影响不带入新县');
ok(transfer.reviewRisk > 0 && /本人责任/.test(transfer.cvLog[0].outcome), '调动仍须说明个人责任');
const proposal = state('C'); event(proposal, 'fin.C4.c', 'accomplish');
proposal.post = makeOffice('edu', 'C').post; tick(proposal);
eq(proposal.decisionCases[0].status, 'handedOver', '新领导不审批原单位提案');
eq(proposal.panels.gdp, 1000, '跨部门旧提案无新单位收益');
// 跨年：旧年度薪资绩效结完，延期影响属于新年度；原办件不重记。
const crossing = state('M'); crossing.date = { y: 2, m: 12 };
event(crossing, 'gov.M5.b', 'improper');
const yr = E.nextMonth(crossing);
eq(crossing.perf.year, 2, '完整结算原年度');
eq(crossing.acc.count, 0, '新年度没有重复原办件');
E.nextMonth(crossing);
eq(crossing.acc.count, 0, '后续兑现仍不重复办件');
eq(crossing.acc.penalty, -2, '实际责任反馈记入新年度');
ok(yr.yearEnd, '真实engine完成跨年');
// 存档和加载：到期不漂移；旧版本没有新字段仍可办理。
const saving = state(); event(saving, 'fin.E3.a', 'tradeoff');
ok(ST.rt.save.slotWrite(saving, 0), '真实存档接口写入案件');
const restored = ST.rt.save.slotRead(0);
eq(restored.decisionCases, saving.decisionCases, '存档保留资源依据和到期时间');
tick(restored, 3); tick(saving, 3);
eq(restored.panels, saving.panels, '存档后经济兑现一致');
const old = state(); delete old.decisionCases;
D.tick(old, []); event(old, 'fin.E3.a', 'tradeoff');
eq(old.decisionCases.length, 1, '旧档无新字段可兼容');
// 专用lint真拒绝，而不是静默改正；模板与variant都走契约。
const source = ST.content.all().find(t => t.id === 'fin.C4.c');
eq(T.checkOptions(source), [], '真实模板通过专用校验');
for (const change of [
  o => { delete o.decide; },
  o => { o.decide = 'unknown'; },
  o => { o.advance = 'yes'; },
  o => { o.advance = true; },
  o => { o.startProject = { approved: true, size: 2 }; },
  o => { o.policy = { plan: 'typo' }; },
  o => { o.decide = 'procedural'; o.policy = { plan: 'payAll' }; },
  o => { o.text = '自行批准新投资，决定开工'; }
]) {
  const broken = clone(source);
  Object.values(broken.variants).forEach(v=>change(v.opts[0]));
  ok(T.checkOptions(broken).length, '错误选项必须被拒绝');
}
const bland = clone(source);
Object.values(bland.variants).forEach(v=>{v.opts[0].text='认真办理';v.opts[1].text='简单办理';});
ok(T.checkOptions(bland).length, '认真程度四档不能冒充决定');
const variant = { id: 'test.C4.a', variants: { 'C@gov.staff': { opts: clone(source.opts) } } };
delete variant.variants['C@gov.staff'].opts[1].decide;
ok(T.checkOptions(variant).length, 'variant也校验决定');
const invalid = state(); invalid.monthEvents = { items: [{ uid: 'invalid', tplId: source.id }], done: [] };
eq(G.resolve(invalid, 'invalid', 99), null, '无效选项不回落到第一项');
eq(invalid.monthEvents.done.length, 0, '错误选择不消耗名额');
const saved = source.opts[0];
const savedViews=Object.values(source.variants).map(v=>[v,v.opts[0]]);
try {
  source.opts[0] = Object.assign({}, saved, { decide: 'unknown' });
  savedViews.forEach(([v,o])=>{v.opts[0]=Object.assign({},o,{decide:'unknown'});});
  const brokenState = state('C');
  brokenState.monthEvents = { items: [{ uid: 'bad-source', tplId: source.id }], done: [] };
  const brokenIns = G.byUid(brokenState, 'bad-source');
  eq(G.resolve(brokenState, 'bad-source', brokenIns.opts.findIndex(o => o.decide === 'unknown')), null,
    '运行时也拒绝源选项的非法决定，不能静默降级');
} finally { source.opts[0] = saved; savedViews.forEach(([v,o])=>{v.opts[0]=o;}); }
eq(T.checkAll(ST.content.all()).errors, [], '全库结构与决定契约通过');
console.log(checks + '/' + checks + ' PASS：资源取舍、权限审定、延期兑现与专用校验');
