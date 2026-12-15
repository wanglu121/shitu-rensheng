/* 调试：复现 seed15851 第 8 月，打印 items 与族键。 */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry;

var sd = parseInt(process.argv[2], 10) || 2;
var TARGET = parseInt(process.argv[3], 10) || 8;
var seed = sd * 7919 + 13;

var ALL = (ST.content && (ST.content.all ? ST.content.all() : ST.content.templates)) || [];
var BYID = {}; ALL.forEach(function (t) { BYID[t.id] = t; });
function famOf(t) {
  if (!t) return null;
  if (t.factFill && ST.content.scenarioFill) return 'fam|' + ST.content.scenarioFill.core(t);
  return (ST.svc.pool && ST.svc.pool.sceneKey && ST.svc.pool.sceneKey(t)) || t.id;
}

var s = E.newRun(seed);
EN.accept(s);
for (var mi = 0; mi < TARGET - 1; mi++) {
  var items = ((s.monthEvents || {}).items || []).filter(function (x) { return x && !x.incident && x.tplId !== 'chain'; });
  items.slice(0, 4).forEach(function (x) { try { G.markDone(s, x.uid, 0); } catch (e) {} });
  if (s.over) { console.log('局提前结束'); break; }
  E.nextMonth(s);
}
var items = ((s.monthEvents || {}).items || []);
console.log('第' + TARGET + '月 items=' + items.length);
var seen = {};
items.forEach(function (x) {
  var t = BYID[x.tplId];
  var f = t ? famOf(t) : '??';
  var dup = seen[f] ? ' ←同族重复' : '';
  seen[f] = 1;
  console.log('  ' + x.tplId + '  fam=' + f + ' factFill=' + (t && t.factFill) + dup);
});
