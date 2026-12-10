#!/usr/bin/env node
/* 建局 → 实际推进 → 自动/手动存档 → 读档 → 继续推进；共享浏览器装载清单。 */
'use strict';
var assert = require('assert'), ST = require('./_loadall')();
var E = ST.rt.engine, save = ST.rt.save;
var seed = parseInt(process.argv[2] || '20261031', 10) >>> 0;
var s = E.newRun(seed);
ST.svc.entry.accept(s);
for (var i = 0; i < 12 && !s.over; i++) {
  if (s.pendingReview) ST.svc.punish.resolveReview(s, 'full');
  if (s.pendingOffer && !s.over) E.resolvePending(s, 'best');
  if (!s.over) E.nextMonth(s);
}
assert.ok(save.write(s), '自动存档写入成功');
assert.ok(save.slotWrite(s, 0), '手动存档写入成功');
var auto = save.read(), slot = save.slotRead(0), info = save.slotInfo(0);
assert.ok(auto && slot && info, '自动档、手动档和卡面都可读取');
assert.deepStrictEqual(auto.date, s.date, '读档保留当前日期');
assert.deepStrictEqual(slot.rng, s.rng, '读档不改变随机流');
assert.deepStrictEqual(slot.monthEvents, s.monthEvents, '读档保留当月事务');
if (!slot.over) {
  if (slot.pendingReview) ST.svc.punish.resolveReview(slot, 'full');
  if (slot.pendingOffer && !slot.over) E.resolvePending(slot, 'best');
  if (!slot.over) E.nextMonth(slot);
  assert.ok(save.slotWrite(slot, 1), '恢复后仍能继续存档');
}
console.log('PASS：真实脚本装载、自动/手动存档、日期/随机流/事务恢复及继续推进');
