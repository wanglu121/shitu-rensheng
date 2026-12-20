'use strict';
/* 使用完整运行时验证导入失败不覆盖旧档、合法新旧档可续玩。 */
const assert = require('assert');
const ST = require('./_loadbrowser')().ST;
const make = require('./_office-fixture')(ST);
const save = ST.rt.save;
const s = make('fin', 'C');
ST.svc.gen.monthly(s);
ST.svc.office.recordPost(s, true);
s.name = '原有效存档';
s.money = 10000;
const copy = value => JSON.parse(JSON.stringify(value));
let checks = 0;
function check(actual, expected, message) {
  assert.deepStrictEqual(actual, expected, message);
  checks++;
}

save.slotWrite(s, 0);
save.write(s);
const original = save.exportText(save.slotRead(0));
const originalAuto = save.exportText(save.loadSlot('auto'));
const badInputs = [
  ['项目集合', bad => { bad.projects = {}; }],
  ['项目空条目', bad => { bad.projects = [null]; }],
  ['项目缺阶段', bad => { bad.projects = [{}]; }],
  ['后续集合', bad => { bad.followQueue = {}; }],
  ['后续空条目', bad => { bad.followQueue = [null]; }],
  ['后续待核记录', bad => { bad.followQueue = [{ parent:{ choice:{factResult:{ pending:1 }} } }]; }],
  ['后续案例节点', bad => { bad.followQueue = [{ businessFlow:{key:'heat',step:99} }]; }],
  ['案例集合', bad => { bad.businessFlows = [{key:'heat',step:0,residual:1}]; }],
  ['当月事实条件', bad => { bad.monthEvents.items[0].caseFacts = []; }],
  ['条件冷却记录', bad => { bad.caseFactShown = {sample:'invalid time'}; }],
  ['已办集合', bad => { bad.monthEvents.done = {}; }],
  ['缺少已办集合', bad => { delete bad.monthEvents.done; }],
  ['事务空条目', bad => { bad.monthEvents.items = [null]; }],
  ['机关路径', bad => { bad.post.org = []; }],
  ['待选岗位', bad => { bad.pendingOffer = { type: 'promote', list: null }; }],
  ['资产贷款', bad => { bad.asset.loans = {}; }],
  ['政绩条目', bad => { bad.polLedger = [null]; }],
  ['原型键', bad => {
    Object.defineProperty(bad, '__proto__', { value: { polluted: true }, enumerable: true });
  }]
];
for (const [label, mutate] of badInputs) {
  const bad = copy(s);
  mutate(bad);
  const code = save.exportText(bad);
  for (const slot of [0, 'auto']) {
    assert.throws(() => save.importText(code, slot), /存档/, label);
    checks++;
    check(save.exportText(save.slotRead(0)), original, label + ' 保留手动档');
    check(save.exportText(save.loadSlot('auto')), originalAuto, label + ' 保留自动档');
  }
}
const overflow = JSON.stringify(s).replace('"money":10000', '"money":1e309');
assert.throws(() => save.importText(Buffer.from(overflow).toString('base64'), 0), /存档/);
checks++;
check(save.exportText(save.slotRead(0)), original, '溢出数值不覆盖旧档');
check(Object.prototype.polluted, undefined, '导入不改变对象原型');

const live = copy(s);
ST.svc.project.start(live, { name: '回归项目', size: 1.5, line: 'fin', cluster: 'projects' });
const event = ST.svc.gen.instances(live)[0];
assert(ST.svc.gen.resolve(live, event.uid, 0));
check(save.importText(save.exportText(live), 1), true, '含项目、已办记录和案件的真实档可导入');
const restored = save.slotRead(1);
check(restored.monthEvents, copy(live.monthEvents), '当月事务及选择完整保留（按 JSON 可持久化数据比较）');
/* JSON 存档会省略 undefined 字段，比较实际可持久化的数据。 */
check(restored.projects, copy(live.projects), '项目阶段完整保留');
assert.doesNotThrow(() => ST.rt.engine.nextMonth(restored));
checks++;

const legacy = copy(s);
delete legacy.attrs.risk;
legacy.attrs.clean = 75;
delete legacy.careerPosts;
delete legacy.decisionCases;
check(save.importText(save.exportText(legacy), 2), true, '旧版字段缺省仍可导入');
const old = save.slotRead(2);
check(old.attrs.risk, old.core2.ledgers.risk, '风险以五本账为真源（旧廉洁属性不再覆盖）');
check(old.monthEvents, legacy.monthEvents, '旧版当月事务原样恢复');
assert.doesNotThrow(() => ST.rt.engine.nextMonth(old));
checks++;
const retired = copy(s);
retired.monthEvents.items[0].tplId = 'gov.C4.b';
const retiredItem = retired.monthEvents.items[0];
retired.monthEvents.done.push({uid:retiredItem.uid,tplId:retiredItem.tplId,
  title:'原报送记录',text:'事后核对原答复',tier:'good',decide:'tradeoff'});
check(save.importText(save.exportText(retired), 3), true, '退役模板已办记录可导入');
const oldEvent = ST.svc.gen.byUid(save.slotRead(3), retiredItem.uid);
check(oldEvent.title, '原报送记录', '退役模板已办内容仍随旧档回放');
check(oldEvent.opts.length, 0, '旧决定只能查阅，不能重办');
console.log(checks + '/' + checks + ' PASS: actual runtime save validation');
