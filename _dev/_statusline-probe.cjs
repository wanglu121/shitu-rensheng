'use strict';
/* 探针：第二环后续卡带 caseReview 状态行数据；报主管环 bossPush=true。
 * 投放与派生/到期同月互斥，可能顺延——逐月推进直到该环上桌。 */
var assert = require('assert');
var loaded = require('./_loadbrowser.js')(), ST = loaded.ST;
var G = ST.svc.gen, checks = 0;
function ok(v, m) { assert.ok(v, m); checks++; }
var makeOffice = require('./_office-fixture')(ST);
var s = makeOffice('fin', 'C', 61120, 'county');
s.date = { y: 2, m: 11 };
s.pool = []; s.followQueue = []; s.monthEvents = null;
s.projects = []; s.linkage = {}; delete s.followLastMonth;
s.monthEvents = { y: 2, m: 11, items: [{ uid: 'original', tplId: 'fin.F4.0.0' }], done: [], incidentQueue: [] };
function advance() {
  var m = ST.svc.pool.monthIndex(s) + 1;
  s.date = { y: Math.floor((m - 1) / 12), m: (m - 1) % 12 + 1 };
  s.pool = []; G.monthly(s);
  return G.instances(s).filter(function (i) { return i.follow; })[0] || null;
}
var ins = G.byUid(s, 'original');
var idx = ins.opts.findIndex(function (o) { return o.decide === 'procedural'; });
ok(idx >= 0, '原事件有报主管选项');
G.markDone(s, 'original', idx);
ok(s.followQueue.length, '办结后进入后续队列');
/* 第一环：逐月等到上桌，选报主管，喂出第二环。 */
var card1 = null;
for (var n = 0; n < 24 && !card1; n++) card1 = advance();
ok(card1 && card1.follow, '第一环卡上桌');
var rec1 = G.markDone(s, card1.uid, card1.opts.findIndex(function (o) { return o.decide === 'procedural'; }));
ok(rec1, '第一环按报主管办结');
/* 第二环：状态行数据应随卡投放。 */
var card2 = null;
for (var n2 = 0; n2 < 24 && !card2; n2++) card2 = advance();
ok(card2 && card2.follow && card2.ring >= 2, '第二环卡上桌');
ok(card2.caseReview && typeof card2.caseReview.total === 'number',
  '第二环卡带 caseReview 状态数据');
if (card2.caseReview) {
  var cr = card2.caseReview;
  ok(cr.total >= 1, '状态行有材料总数');
  ok(cr.supplied >= 0 && cr.supplied <= cr.total, '已到数在 0..total 之间');
  ok(cr.ring >= 2, '环数从 2 起');
  ok(cr.bossPush === true, '上一环报主管 → 负责人已过问');
  console.log('状态行样例：材料 %d/%d 已到 · 已催 %d 轮 · 负责人已过问=%s',
    cr.supplied, cr.total, cr.ring - 1, cr.bossPush);
}
console.log('探针通过，断言 %d 条', checks);
