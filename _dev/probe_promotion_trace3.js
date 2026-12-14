#!/usr/bin/env node
/* probe_promotion_trace3.js —— 直接追踪 yearEnd 内的晋升逻辑 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '60', 10);

var s = E.newRun(seed, {});
var lastYear = s.date.y;
var yearEndCalls = 0;
var promotionOffered = 0;
var promotionsResolved = 0;

// 包装 yearEnd 来追踪晋升决策
var originalYearEnd = E.yearEnd;
E.yearEnd = function (s, opt) {
  var result = originalYearEnd.call(this, s, opt);
  yearEndCalls++;
  // 检测是否有晋升 Offer 产生
  if (result && result.promote) {
    // 检查 pendingOffer 是否被设置
    var pendingType = s.pendingOffer && s.pendingOffer.type;
    if (pendingType === 'promote' || pendingType === 'idle') {
      promotionOffered++;
      console.log('PROMO_OFFER year=' + s.date.y + ' lv=' + s.lv + ' type=' + pendingType + ' target=' + (s.pendingOffer.targetLv || 'n/a'));
    }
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

  if (s.pendingOffer) {
    var type = s.pendingOffer.type;
    try {
      E.resolvePending(s, 'best');
      if (type === 'promote') promotionsResolved++;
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
console.log('promotion offered: ' + promotionOffered);
console.log('promotions resolved: ' + promotionsResolved);
console.log('final lv=' + s.lv + ' months=' + guard);
