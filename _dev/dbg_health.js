#!/usr/bin/env node
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine, G = ST.svc.gen, AP = ST.svc.apply;
var sd = 20261111;
var s = E.newRun(sd, {});
E.nextMonth(s);  // 刷新本月事件
var items = (s.monthEvents && s.monthEvents.items) || [];
console.log('事件数=' + items.length);
var found = 0;
for (var i = 0; i < items.length && found < 3; i++) {
  var ev = items[i];
  var ins = G.byUid(s, ev.uid);
  if (!ins || !ins.opts || !ins.opts.length) { console.log('  ev' + i + ' 无 opts'); continue; }
  var opt = ins.opts[0];
  console.log('  ev' + i + ' title=' + ins.title + ' opt.d=' + JSON.stringify(opt.d) + ' health字段=' + opt.d.health);
  var hb = s.attrs.health;
  var rec = G.markDone(s, ev.uid, 0);
  console.log('    markDone返回 d=' + JSON.stringify(rec && rec.d) + ' 应用前健康=' + hb);
  if (rec && rec.d) AP.delta(s, rec.d, null, rec.tier);
  console.log('    应用后健康=' + s.attrs.health + ' (Δ=' + (s.attrs.health - hb).toFixed(1) + ')');
  found++;
}
