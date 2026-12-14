#!/usr/bin/env node
/* probe_month_events.js —— 逐月列出投放的事件，确认 corrupt 事件是否投放 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '12', 10);

var s = E.newRun(seed, {});
console.log('seed=' + seed + ' start=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv + ' net=' + s.attrs.net + ' risk=' + s.attrs.risk);

for (var guard = 0; guard < months && !s.over && guard < 2400; guard++) {
  try {
    var r = E.nextMonth(s);
  } catch (e) {
    console.log('CRASH: ' + (e && e.stack || e));
    break;
  }
  if (s.over) {
    console.log('OVER at ' + s.date.y + '-' + s.date.m);
    break;
  }
  var events = (s.monthEvents && s.monthEvents.items) || [];
  events.forEach(function (ev, idx) {
    var ins = G.byUid(s, ev.uid);
    var tpl = ins && ins.tpl;
    var lines = [];
    if (tpl) {
      lines.push('line=' + tpl.line + ' line=' + tpl.ownerLine + ' lvMin=' + (tpl.lvMin != null ? tpl.lvMin : '?') + ' lvMax=' + (tpl.lvMax != null ? tpl.lvMax : '?'));
    }
    console.log('MONTH ' + s.date.y + '-' + s.date.m + ' [' + idx + '] uid=' + ev.uid + ' title=' + (ins ? ins.title : '?') + ' ' + lines.join(' '));
  });
}
console.log('final lv=' + s.lv);
