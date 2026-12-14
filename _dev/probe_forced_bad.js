#!/usr/bin/env node
/* probe_forced_bad.js —— 强制选腐败选项，验证证据→审查→处分→结局链路 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen, PUN = ST.svc.punish;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '24', 10);

var s = E.newRun(seed, {});
console.log('seed=' + seed + ' lv=' + s.lv);

function isCorrupt(opt) {
  return opt && opt.mods && opt.mods.corrupt === true;
}

for (var guard = 0; guard < months && !s.over && guard < 2400; guard++) {
  try {
    E.nextMonth(s);
  } catch (e) {
    console.log('CRASH: ' + (e && e.stack || e));
    break;
  }
  if (s.over) {
    console.log('OVER reason=' + s.over.reason + ' ending=' + JSON.stringify(s.over.ending));
    break;
  }

  var events = (s.monthEvents && s.monthEvents.items) || [];
  events.forEach(function (ev) {
    var ins = G.byUid(s, ev.uid);
    if (!ins || !ins.opts) return;
    var corruptOpt = ins.opts.find(isCorrupt);
    if (!corruptOpt) return;
    console.log('MONTH ' + s.date.y + '-' + s.date.m + ' found corrupt ev=' + ev.uid);
    console.log('  opts: ' + ins.opts.map(function (o) { return o.act + ':' + o.text.slice(0, 25); }).join(' | '));
    var rec = G.markDone(s, ev.uid, ins.opts.indexOf(corruptOpt));
    console.log('  markDone result=' + (rec ? 'ok' : 'null'));
    if (rec) ST.svc.apply.delta(s, rec.d, null, rec.tier);
    console.log('  evidence now=' + (PUN.pendingEvidence(s) || []).length);
    if ((s.disciplineEvidence || []).length > 0) {
      console.log('  disciplineEvidence proven=' + (s.disciplineEvidence || []).filter(function (e) { return e.proven; }).length);
      console.log('  reviewRisk=' + s.attrs.risk);
    }
    console.log('  ----');
  });
}
console.log('final lv=' + s.lv);
