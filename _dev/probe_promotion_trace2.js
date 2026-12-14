#!/usr/bin/env node
/* probe_promotion_trace2.js —— 更长周期追踪晋升 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '120', 10);

var s = E.newRun(seed, {});
var lastYear = s.date.y;
var yearEndCalls = 0;
var pendingOffers = 0;
var resolvedPromotions = 0;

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

  // 检测 yearEnd（跨年）
  if (s.date.y > lastYear) {
    lastYear = s.date.y;
    yearEndCalls++;
    var promoInfo = ST.svc.promote && ST.svc.promote.canApply ? ST.svc.promote.canApply(s) : null;
    console.log('YEARENDCALL y=' + s.date.y + ' lv=' + s.lv + ' post=' + (s.post ? s.post.title : 'null') + ' perf=' + (s.perf && s.perf.band ? s.perf.band + ':' + s.perf.score : 'n/a') + ' qualified=' + (promoInfo ? promoInfo.ok : 'n/a'));
    if (promoInfo && promoInfo.items) {
      promoInfo.items.forEach(function (i) {
        console.log('    ' + i.label + ': cur=' + i.cur + ' need=' + i.need + ' ok=' + i.ok);
      });
    }
  }

  if (s.pendingOffer) {
    pendingOffers++;
    var type = s.pendingOffer.type;
    try {
      E.resolvePending(s, 'best');
      if (type === 'promote') resolvedPromotions++;
    } catch (e) {
      console.log('resolve CRASH: ' + (e && e.stack || e));
    }
  }

  if (s._pendingDemote && !s.pendingOffer) {
    var OF = ST.svc.offers;
    if (OF && OF.makePending(s, 'demote')) {
      E.resolvePending(s, 'best');
    }
  }
}
console.log('---');
console.log('yearEnd calls: ' + yearEndCalls);
console.log('pendingOffer: ' + pendingOffers);
console.log('resolved promotions: ' + resolvedPromotions);
console.log('final lv=' + s.lv + ' months=' + guard);
