#!/usr/bin/env node
/* probe_corrupt_long.js —— 每局主动选腐败选项，长周期验证处分链路 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen, PUN = ST.svc.punish;

var RUNS = parseInt(process.argv[2] || '20', 10);
var BASE = parseInt(process.argv[3] || '20261111', 10);

var stats = {
  games: 0, overBy: {}, endings: {}, dismissOrExpel: 0,
  evidenceTotal: 0, reviewTotal: 0, punishTotal: 0,
  everCorruptEvidence: 0, everEvidence: 0
};
var anomalies = [];

function isCorruptOpt(o) {
  return !!(o && o.mods && o.mods.corrupt === true);
}

for (var run = 0; run < RUNS; run++) {
  var seed = BASE + run;
  var s = E.newRun(seed, {});
  var corruptFound = 0, corruptChosen = 0, evidenceTotal = 0, punishTotal = 0, reviewTotal = 0, everEvidence = false;

  for (var guard = 0; guard < 120 && !s.over && guard < 2400; guard++) {
    try {
      E.nextMonth(s);
    } catch (e) {
      anomalies.push('seed=' + seed + ' CRASH: ' + (e && e.stack || e));
      break;
    }
    if (s.over) break;

    var events = (s.monthEvents && s.monthEvents.items) || [];
    events.forEach(function (ev) {
      var ins = G.byUid(s, ev.uid);
      if (!ins || !ins.opts) return;
      var corruptOpt = ins.opts.find(isCorruptOpt);
      if (!corruptOpt) return;
      corruptFound++;
      var rec = G.markDone(s, ev.uid, ins.opts.indexOf(corruptOpt));
      if (rec) {
        corruptChosen++;
        ST.svc.apply.delta(s, rec.d, null, rec.tier);
        evidenceTotal += (PUN.pendingEvidence(s) || []).length;
      }
    });

    if ((PUN.pendingEvidence(s) || []).length > 0) {
      everEvidence = true;
      if (s.pendingReview) {
        reviewTotal++;
        PUN.resolveReview(s, ['full', 'partial', 'shift', 'refuse'][guard % 4]);
        punishTotal += (s.punish || []).length;
      }
    }
  }

  stats.games++;
  stats.evidenceTotal += evidenceTotal;
  stats.punishTotal += punishTotal;
  stats.reviewTotal += reviewTotal;
  stats.corruptionEvidenceTotal += evidenceTotal;

  if (everEvidence) stats.everEvidence++;
  if (reviewTotal > 0) stats.everCorruptEvidence++;

  if (s.over) {
    var reason = s.over.reason;
    stats.overBy[reason] = (stats.overBy[reason] || 0) + 1;
    var ending = s.over.ending;
    var endingKey = ending && ending.key;
    if (endingKey) stats.endings[endingKey] = (stats.endings[endingKey] || 0) + 1;
    if (reason === 'dismiss' || reason === 'expel') stats.dismissOrExpel++;
    console.log([
      'seed=' + seed, '结束=' + reason, '结局=' + (endingKey || '-'),
      '投放=' + corruptFound, '选腐败=' + corruptChosen, '证据=' + evidenceTotal,
      '审查=' + reviewTotal, '处分=' + punishTotal
    ].join(' | '));
  } else {
    console.log([
      'seed=' + seed, '未结束', '投放=' + corruptFound, '选腐败=' + corruptChosen, '证据=' + evidenceTotal,
      '审查=' + reviewTotal, '处分=' + punishTotal
    ].join(' | '));
  }
}

console.log('');
console.log('=== 统计 ===');
console.log('总局数:', stats.games);
console.log('结束原因分布:');
Object.keys(stats.overBy).sort().forEach(function (k) { console.log('  ' + k + ': ' + stats.overBy[k]); });
console.log('结局分布:');
Object.keys(stats.endings).sort().forEach(function (k) { console.log('  ' + k + ': ' + stats.endings[k]); });
console.log('dismiss/expel 局数:', stats.dismissOrExpel);
console.log('有腐败证据局数:', stats.everEvidence);
console.log('有腐败证据且触发审查局数:', stats.everCorruptEvidence);
console.log('平均证据数:', (stats.evidenceTotal / stats.games).toFixed(1));
console.log('审查触发:', stats.reviewTotal);
console.log('处分:', stats.punishTotal);
console.log('异常:', anomalies.length);
anomalies.slice(0, 10).forEach(function (a) { console.log('  ! ' + a); });
