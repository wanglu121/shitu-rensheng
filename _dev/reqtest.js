#!/usr/bin/env node
'use strict';
/* With an overdue item in a real department, exercise the actual monthly list and decision API. */
const assert = require('node:assert/strict');
const ST = require('./_loadall')();
const G = ST.svc.gen;
const make = require('./_office-fixture')(ST);
const s = make('water', 'D', 2026, 'city');
G.monthly(s);
const old = new Set(s.monthEvents.items.map(x => x.uid));
const origin = s.pool.find(it => ST.content.templates.find(t => t.id === it.tplId)?.factFill);
assert.ok(origin, '真实岗位可生成原始待办');
origin.decay = G.deriveAtOf(ST.content.templates.find(t => t.id === origin.tplId));
s.date.m++;
s.stats.months++;
const odds = G.deriveOdds;
try {
  // This test owns the due-item path, not the probability distribution.
  G.deriveOdds = () => 1;
  G.monthly(s);
} finally { G.deriveOdds = odds; }
const events = G.instances(s);
const must = events.filter(ev => ev.derived && ev.required);
assert.equal(must.length, 1, '每月最多一件恶化必办');
assert.equal(must[0].originUid, origin.uid);
assert.equal(events.filter(ev => !ev.incident).length, 8);
const ordinary = events.find(ev => !ev.required && !ev.incident && !old.has(ev.uid));
assert.ok(ordinary);
const choose = ev => ev.opts.findIndex(o => o.decide === 'accomplish');
assert.equal(G.resolve(s, ordinary.uid, choose(ordinary)), null, '必办未完成前普通件不能办理');
const settled = G.resolve(s, must[0].uid, choose(must[0]));
assert.equal(settled.required, true);
assert.equal(G.slotsLeft(s), 3, '非突发必办照常占名额');
assert.ok(G.resolve(s, ordinary.uid, choose(ordinary)), '办理必办后恢复普通事项');
for (const ev of G.instances(s).filter(ev => !ev.done && !ev.required).slice(0, 2))
  assert.ok(G.resolve(s, ev.uid, choose(ev)));
assert.equal(G.slotsLeft(s), 0);
console.log('PASS: 恶化接续、每月八件、必办优先与四个办理名额');
