'use strict';
/* 搁置记录与月度供给：按 index.html 全库加载，不能在允许调动时只挂 gov 一条线。
 * 原测试还用已废弃的 sampleEvents、把事件对象当字符串键，实际没有统计有效 id。
 */
const assert = require('assert');
const ST = require('./_loadbrowser.js')().ST;
const E = ST.rt.engine, G = ST.svc.gen, s = E.newRun(12345);
ST.svc.entry.accept(s);
let checks = 0, months = 0;
const shown = {};
for (let m = 0; m < 36 && !s.over; m++) {
  const items = s.monthEvents.items;
  assert.strictEqual(items.filter(it => !it.incident).length, 8, '月 ' + (m + 1) + ' 日常事务应满 8 件');
  assert.strictEqual(new Set(items.map(it => it.uid)).size, items.length, '每个 uid 只出现一次');
  checks += 2; months++;
  items.forEach(it => { shown[it.tplId] = (shown[it.tplId] || 0) + 1; });
  E.nextMonth(s);
  if (s.pendingOffer) E.resolvePending(s, 'best');
}
assert.strictEqual(months, 36, '测试完整推进 36 个月');
assert.ok(Object.keys(shown).length > 8, '有实际模板轮换');
checks += 2;

// 同一真实月清单，已办项不增加搁置权重，未办项按模板出现次数增加。
const copy = JSON.parse(JSON.stringify(s));
const first = copy.monthEvents.items[0];
copy.monthEvents.done = [{ tplId: first.tplId }];
const before = Object.assign({}, copy.evSkip), counts = {};
copy.monthEvents.items.forEach(it => {
  if (it.tplId !== first.tplId) counts[it.tplId] = (counts[it.tplId] || 0) + 1;
});
const skipped = G.settleSkips(copy);
assert.strictEqual(skipped, Object.values(counts).reduce((a, b) => a + b, 0));
assert.strictEqual(copy.evSkip[first.tplId] || 0, before[first.tplId] || 0);
checks += 2;
Object.keys(counts).forEach(id => {
  assert.strictEqual(copy.evSkip[id], (before[id] || 0) + counts[id], id + ' 搁置权重');
  checks++;
});
console.log(checks + '/' + checks + ' PASS：36 个月八件供给、uid 唯一及真实搁置记录');
