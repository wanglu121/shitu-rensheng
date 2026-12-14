#!/usr/bin/env node
/* probe_promotion_trace4.js —— 完整模拟双通道晋升 */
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
var windowCalls = 0;
var promoCalls = 0;
var promoSuccesses = 0;
var promoOffered = 0;
var promoResolved = 0;

// 模拟 UI 自主申请：每个月检查 canApply，如果 ok 就调用 beginPromotion
function simulateSelfApply() {
  var PR = ST.svc.promote;
  if (!PR || !PR.canApply) return;
  var ca = PR.canApply(s);
  if (ca && ca.ok) {
    var qa = PR.tryPromote(s);
    if (qa && qa.called && qa.ok) {
      promoCalls++;
      var transition = E.beginPromotion(s, qa);
      if (transition && transition.pending) {
        promoOffered++;
        console.log('自请申请成功: year=' + s.date.y + ' lv=' + s.lv + ' type=' + transition.pending.type + ' target=' + (transition.pending.targetLv || 'n/a'));
      }
    }
  }
}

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
    // 年初重置窗口计数，执行自主申请
    simulateSelfApply();
  }

  // 待择岗处理
  if (s.pendingOffer) {
    var type = s.pendingOffer.type;
    try {
      E.resolvePending(s, 'best');
      if (type === 'promote') promoResolved++;
    } catch (e) {
      console.log('resolve CRASH: ' + (e && e.stack || e));
    }
  }

  // 降级排队
  if (s._pendingDemote && !s.pendingOffer) {
    var OF = ST.svc.offers;
    if (OF && OF.makePending(s, 'demote')) {
      E.resolvePending(s, 'best');
    }
  }
}
console.log('---');
console.log('窗口调用数: ' + windowCalls);
console.log('自请申请尝试: ' + promoCalls);
console.log('自请申请成功: ' + promoOffered);
console.log('resolved promotions: ' + promoResolved);
console.log('final lv=' + s.lv + ' months=' + guard);
