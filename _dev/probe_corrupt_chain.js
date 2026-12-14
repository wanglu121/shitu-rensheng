#!/usr/bin/env node
/* probe_corrupt_chain.js —— 主动选择腐败选项，追踪 证据→审查→处分→结局 链路 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen, PUN = ST.svc.punish;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '36', 10);

var s = E.newRun(seed, {});
console.log('seed=' + seed + ' start=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv);

var corruptFound = 0;
var corruptChosen = 0;
var evidenceAfterCorrupt = 0;
var reviewTriggered = 0;
var reviewChosen = 0;
var punishAfterReview = 0;
var evidenceForced = 0;

function isCorruptOpt(o) {
  return !!(o && o.mods && o.mods.corrupt === true);
}

for (var guard = 0; guard < months && !s.over && guard < 2400; guard++) {
  try {
    E.nextMonth(s);
  } catch (e) {
    console.log('CRASH: ' + (e && e.stack || e));
    break;
  }
  if (s.over) {
    console.log('OVER at ' + s.date.y + '-' + s.date.m + ' reason=' + s.over.reason + ' ending=' + JSON.stringify(s.over.ending));
    break;
  }

  var events = (s.monthEvents && s.monthEvents.items) || [];
  events.forEach(function (ev) {
    var ins = G.byUid(s, ev.uid);
    if (!ins || !ins.opts) return;
    var corruptOpt = ins.opts.find(isCorruptOpt);
    if (!corruptOpt) return;
    corruptFound++;
    var idx = ins.opts.indexOf(corruptOpt);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec) {
      corruptChosen++;
      ST.svc.apply.delta(s, rec.d, null, rec.tier);
      var evi = (PUN.pendingEvidence(s) || []).filter(function (e) { return e.proven; });
      if (evi.length > 0) {
        evidenceAfterCorrupt++;
        console.log('  -> 腐败选项触发证据！ proven=' + evi.length + ' tier=' + rec.tier);
      }
    }
  });

  // 有未审结证据 → 触发审查弹窗（autoPlay 会调用 PUN.resolveReview）
  if ((PUN.pendingEvidence(s) || []).length > 0) {
    if (s.pendingReview) {
      reviewTriggered++;
      var att = ['full', 'partial', 'shift', 'refuse'][guard % 4];
      PUN.resolveReview(s, att);
      reviewChosen++;
      if ((s.punish || []).length > 0) punishAfterReview++;
    }
  }
}
console.log('---');
console.log('腐败事件投放: ' + corruptFound);
console.log('主动选腐败: ' + corruptChosen);
console.log('腐败后产生证据: ' + evidenceAfterCorrupt);
console.log('审查弹窗触发: ' + reviewTriggered);
console.log('主动审查: ' + reviewChosen);
console.log('处分下达: ' + punishAfterReview);
console.log('final lv=' + s.lv);
