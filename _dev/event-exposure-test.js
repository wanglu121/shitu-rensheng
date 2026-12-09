'use strict';
const assert = require('node:assert/strict');
const { createTracker, coreOf, scenarioOf, signatureOf, summary } = require('./_event-exposure');
const base = { uid: 'e1', tplId: 'water.F4.2.0', title: '案例', body: '事实',
  opts: [{ decide: 'accomplish', text: '核清' }, { decide: 'procedural', text: '待核' }] };
assert.equal(signatureOf(base), signatureOf({ ...base, opts: [...base.opts].reverse() }));
assert.notEqual(signatureOf(base), signatureOf({ ...base, body: '新增事实' }));
assert.equal(coreOf(base), coreOf({ ...base, tplId: 'water.F4.2.5' }));
assert.equal(coreOf({ ...base, caseKey: 'ecoflow' }), 'case.ecoflow.0');
assert.equal(coreOf({ ...base, follow: true }, { fw: { businessFlow: { key: 'ecoflow', step: 2 } } }),
  'case.ecoflow.2');
assert.equal(coreOf({ ...base, chain: true, tplId: 'chain.p1.done', coreKey: 'project.flood.done' }),
  coreOf({ ...base, chain: true, tplId: 'chain.p9.done', coreKey: 'project.flood.done' }));
assert.equal(coreOf({ ...base, projectType: 'flood' }), 'project.flood.init');
const t = createTracker(), s = { date: { y: 1, m: 1 }, stats: { months: 0 },
  post: { band: 'city' }, monthEvents: { items: [{ uid: 'e1' }] } };
t.observe(s, [base]); t.observe(s, [base]);
assert.equal(t.report().all.exposures, 1, '同月重绘不增加曝光');
s.date.m++; s.stats.months++; t.observe(s, [base]);
assert.equal(t.report().all.exposures, 2, '跨月重见要计重复');
assert.equal(t.report().all.fullTextRepeatRate, 0.5);
assert.equal(t.report().all.coreRepeatRate, 0.5);
assert.equal(summary([]).fullTextRepeatRate, 0);
const facts={evidence:'complete',scope:'independent',resource:'available',method:'originals'};
const filled={...base,values:{caseFacts:facts}};
assert.equal(scenarioOf(filled),scenarioOf({...filled,tplId:'water.F4.2.5'}),
  '来源及状态变化不单算新情境');
assert.notEqual(scenarioOf(filled),scenarioOf({...filled,values:{caseFacts:{...facts,evidence:'originalMissing'}}}));
assert.equal(scenarioOf({...base,values:{person:'某人',amount:350}}),scenarioOf(base));
assert.equal(summary([{core:'same',scenario:'a'},{core:'same',scenario:'b'}]).scenarioRepeatRate,0);
console.log('16/16 PASS：实质条件、保守题材口径、选项洗牌、项目 id 归并及月度去重');
