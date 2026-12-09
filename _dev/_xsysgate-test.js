'use strict';
/* 跨机关协作必须同时符合系统口、岗位角色和实际接收职责。 */
const assert = require('assert');
const ST = require('./_loadbrowser')().ST, I = ST.svc.inst;
const make = require('./_office-fixture')(ST);
let checks = 0;
function ok(v, m) { assert.ok(v, m); checks++; }
const offices = [['fin', 'C'], ['pub', 'D'], ['org', 'M'], ['superv', 'C'],
  ['npc', 'M'], ['court', 'M'], ['proc', 'E'], ['gov', 'M']];
for (const [line, role] of offices) {
  const s = make(line, role), cls = I.sysClsOf(s);
  for (const t of ST.content.all().filter(t => t.line === 'xsys' && t.sysGate)) {
    if (!t.sysGate.includes(cls)) {
      ok(!I.fitGate(t, I.variantOf(t, s), s), '非接收系统口不能通过准入');
      ok(!I.authorized(s, t, 'daily'), '真实投放也不得绕过系统口');
    }
  }
  const pool = I.pickable(s);
  ok(pool.length >= 16, '职责筛选后各口仍有自己的业务供给');
  for (const t of pool.filter(t => t.line === 'xsys')) {
    ok(!!I.variantOf(t, s), '跨机关事项必须有本岗位真实处置版本');
    ok(!t.sysGate || t.sysGate.includes(cls), '跨机关版本还要符合接收系统口');
  }
}
const clerk = make('culture', 'C');
for (const t of ST.content.all().filter(t => t.line === 'xsys' && t.crossAll && !t.variants))
  ok(!I.authorized(clerk, t, 'daily'), 'crossAll 标记不能让文旅科员主办其他部门业务');
const finance = make('fin', 'C');
const sample = {
  id: 'receiver.C4.a', line: 'xsys', responsibility: { line: 'fin' }, sysGate: ['gov'],
  variants: { 'C@gov.staff': { phase: 4, affair: 'executive', size: 0.5,
    opts: [{ tier: 'great', decide: 'accomplish', text: '核对本机关资金依据并报主管审定' }] } }
};
ok(I.authorized(finance, sample, 'daily'), '有明确接收职责的真实跨机关版本可以投放');
ok(!I.authorized(clerk, sample, 'daily'), '同角色同系统的其他部门不能借用财政接收版本');
console.log(checks + '/' + checks + ' checks passed');
