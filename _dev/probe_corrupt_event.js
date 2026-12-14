#!/usr/bin/env node
/* probe_corrupt_event.js —— 追踪 trap 事件 i111 的投放与 lv 约束 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen;

var seed = parseInt(process.argv[2] || '20261111', 10);

var s = E.newRun(seed, {});

function tplInfo(ins) {
  if (!ins) return null;
  return ins.tpl;
}

for (var guard = 0; guard < 12 && !s.over; guard++) {
  try {
    E.nextMonth(s);
  } catch (e) {
    console.log('CRASH: ' + (e && e.stack || e));
    break;
  }
  if (s.over) {
    console.log('OVER at ' + s.date.y + '-' + s.date.m);
    break;
  }
  var events = (s.monthEvents && s.monthEvents.items) || [];
  events.forEach(function (ev) {
    if (ev.uid.indexOf('i') !== 0) return;
    var ins = G.byUid(s, ev.uid);
    if (!ins) return;
    var tpl = tplInfo(ins);
    console.log('MONTH ' + s.date.y + '-' + s.date.m + ' trap=' + ev.uid);
    console.log('  title=' + ins.title);
    console.log('  lvMin=' + (tpl && tpl.lvMin) + ' lvMax=' + (tpl && tpl.lvMax) + ' 玩家 lv=' + s.lv);
    if (tpl && tpl.flags && tpl.flags.corrupt === true) console.log('  flags.corrupt=true');
    (ins.opts || []).forEach(function (o) {
      var mods = o.mods || {};
      var corrupt = mods.corrupt === true;
      console.log('  opt [' + o.act + '] ' + (o.text || '').slice(0, 40) + ' mods.corrupt=' + corrupt);
    });
    console.log('  ----');
  });
}
console.log('final lv=' + s.lv);
