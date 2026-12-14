#!/usr/bin/env node
/* probe_month_events2.js —— 逐月列出投放的事件，确认 corrupt 事件是否投放 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '24', 10);

var s = E.newRun(seed, {});
console.log('seed=' + seed + ' start=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv + ' net=' + s.attrs.net + ' risk=' + s.attrs.risk);

function tplInfo(ins) {
  if (!ins || !ins.tplId) return null;
  var tpl = null;
  var tplCache = ST.svc.inst && ST.svc.inst._tplCache;
  if (tplCache) tpl = tplCache[ins.tplId];
  if (!tpl) {
    var inst = ST.svc.inst;
    if (inst && inst.tpls) {
      for (var id in inst.tpls) { if (id === ins.tplId) { tpl = inst.tpls[id]; break; } }
    }
  }
  return tpl;
}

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
    var tpl = tplInfo(ins);
    var extra = [];
    if (tpl) {
      extra.push('line=' + tpl.line + ' ownerLine=' + tpl.ownerLine);
      var flags = tpl.flags || {};
      if (flags.corrupt === true) extra.push('CORRUPT');
      var lvMin = tpl.lvMin, lvMax = tpl.lvMax;
      if (lvMin != null && s.lv < lvMin) extra.push('lvMin=' + lvMin + '玩家lv=' + s.lv + ' 未达标');
      if (lvMax != null && s.lv > lvMax) extra.push('lvMax=' + lvMax + '玩家lv=' + s.lv + ' 超限');
    }
    console.log('MONTH ' + s.date.y + '-' + s.date.m + ' [' + idx + '] ' + (ins ? ins.title : '?') + ' ' + extra.join(' '));
  });
}
console.log('final lv=' + s.lv);
