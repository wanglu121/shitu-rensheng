#!/usr/bin/env node
/* probe_promotion_direct.js —— 直接调用晋升机制验证是否工作 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '36', 10);

var s = E.newRun(seed, {});
var lastYear = s.date.y;
var windowOpened = 0;
var windowPromotions = 0;
var selfApply = 0;
var selfApplySuccess = 0;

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

  // 检测跨年
  if (s.date.y > lastYear) {
    lastYear = s.date.y;

    // 模拟玩家自主申请
    var PR = ST.svc.promote;
    if (PR && PR.canApply && PR.tryPromote) {
      var ca = PR.canApply(s);
      if (ca && ca.ok) {
        selfApply++;
        var qa = PR.tryPromote(s);
        if (qa && qa.called && qa.ok) {
          var transition = E.beginPromotion(s, qa);
          if (transition && transition.pending) {
            selfApplySuccess++;
            console.log('自请成功: year=' + s.date.y + ' lv=' + s.lv + ' -> ' + (transition.pending.targetLv || 'idle'));
          }
        }
      }
    }
  }

  // 2-12 月模拟考察窗口（monthlyChance=0.09）
  if (s.date.m >= 2) {
    var mp = (typeof (ST.cfg.move && ST.cfg.move.windows) === 'object' ?
      ST.cfg.move.windows.monthlyChance : 0.09);
    var rng = ST.svc.rng.stream(s, 'moveWin');
    if (rng.next() < mp) {
      windowOpened++;
      var pw = E.personnelWindow(s);
      if (pw.promoted) {
        windowPromotions++;
        console.log('窗口晋升: year=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv + ' -> promoted');
      }
      if (pw.pr && pw.pr.called && !pw.promoted) {
        console.log('窗口考察: year=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv + ' called=' + pw.pr.called + ' ok=' + pw.pr.ok + ' reason=' + (pw.pr.reason || ''));
      }
    }
  }

  // 待择岗处理
  if (s.pendingOffer) {
    var type = s.pendingOffer.type;
    try {
      E.resolvePending(s, 'best');
      if (type === 'promote') {
        console.log('resolved promote at ' + s.date.y + '-' + s.date.m);
      }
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
console.log('考察窗口开启: ' + windowOpened);
console.log('窗口晋升: ' + windowPromotions);
console.log('自请申请: ' + selfApply);
console.log('自请成功: ' + selfApplySuccess);
console.log('final lv=' + s.lv + ' months=' + guard);
