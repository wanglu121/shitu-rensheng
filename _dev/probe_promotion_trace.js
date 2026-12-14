#!/usr/bin/env node
/* probe_promotion_trace.js —— 逐月记录晋升机制实际触发情况 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen, PUN = ST.svc.punish;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '60', 10);

var s = E.newRun(seed, {});
var yearEndCalls = 0;

// 包装 yearEnd 来追踪
var originalYearEnd = E.yearEnd;
E.yearEnd = function (s, opt) {
  var result = originalYearEnd.call(this, s, opt);
  yearEndCalls++;
  if (result && result.promote) {
    var q = ST.svc.promote && ST.svc.promote.qualification ? ST.svc.promote.qualification(s) : null;
    console.log('YEARENDCALL year=' + s.date.y + ' lv=' + s.lv + ' post=' + (s.post ? s.post.title : 'null') + ' promoteOk=' + result.promote + ' perf=' + (s.perf ? JSON.stringify(s.perf) : 'null') + ' qualified=' + (q ? q.ok : 'n/a') + ' reason=' + (q ? q.reason : 'n/a'));
  }
  return result;
};

for (var guard = 0; guard < months && !s.over && guard < 2400; guard++) {
  try {
    E.nextMonth(s);
  } catch (e) {
    console.log('CRASH: ' + (e && e.stack || e));
    break;
  }
  if (s.over) {
    console.log('OVER at ' + s.date.y + '-' + s.date.m + ' lv=' + s.lv);
    break;
  }

  // 检测待择岗（晋升/重用/轮岗/降级）
  if (s.pendingOffer) {
    console.log('PENDING_OFFER type=' + s.pendingOffer.type + ' targetLv=' + s.pendingOffer.targetLv + ' at ' + s.date.y + '-' + s.date.m);
    try {
      E.resolvePending(s, 'best');
      console.log('  -> resolved');
    } catch (e) {
      console.log('  -> resolve CRASH: ' + (e && e.stack || e));
    }
  }

  // 检测降级排队
  if (s._pendingDemote && !s.pendingOffer) {
    var OF = ST.svc.offers;
    if (OF && OF.makePending(s, 'demote')) {
      console.log('  -> demote queued, resolving...');
      E.resolvePending(s, 'best');
    }
  }
}
console.log('---');
console.log('yearEnd calls: ' + yearEndCalls);
console.log('final lv=' + s.lv + ' months=' + guard);
