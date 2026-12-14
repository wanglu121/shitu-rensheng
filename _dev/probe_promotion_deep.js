#!/usr/bin/env node
/* probe_promotion_deep.js —— 深入追踪为什么晋升停在 lv1 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '48', 10);

var s = E.newRun(seed, {});
var lastYear = s.date.y;
var prevLv = s.lv;
var windowCalls = 0;
var windowPromotions = 0;
var selfApply = 0;
var selfApplySuccess = 0;

// 追踪每次晋升尝试的详情
function tracePromotion(tag, s) {
  var PR = ST.svc.promote;
  if (!PR || !PR.canApply || !PR.tryPromote) return;
  var ca = PR.canApply(s);
  var reason = ca && !ca.ok ? ca.items.filter(function (i) { return !i.ok; }) : null;
  console.log(tag + ': lv=' + s.lv + ' qualified=' + (ca ? ca.ok : 'n/a'));
  if (reason && reason.length > 0) {
    reason.forEach(function (i) {
      console.log('    不满足: ' + i.label + ' [' + (i.cur || '-') + ' -> ' + (i.need || '-') + ']');
    });
  }
  // tryPromote
  var qa = PR.tryPromote(s);
  if (qa && qa.called) {
    console.log('    tryPromote: called=' + qa.called + ' ok=' + qa.ok + ' reason=' + (qa.reason || ''));
    if (qa.info) {
      console.log('    info: p=' + qa.info.p.toFixed(4) + ' S=' + qa.info.S.toFixed(4));
    }
  } else {
    console.log('    tryPromote: not called, reason=' + (qa && qa.reason || 'n/a'));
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

  // 检测晋升
  if (s.lv > prevLv) {
    console.log('=== 晋升! lv ' + prevLv + ' -> ' + s.lv + ' at ' + s.date.y + '-' + s.date.m + ' ===');
    prevLv = s.lv;
  }

  // 检测跨年 → 执行自请
  if (s.date.y > lastYear) {
    lastYear = s.date.y;
    selfApply++;
    var PR = ST.svc.promote;
    if (PR && PR.canApply && PR.tryPromote) {
      var ca = PR.canApply(s);
      if (ca && ca.ok) {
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
    // 追踪当前晋升资格
    tracePromotion('年初自请', s);
  }

  // 2-12 月模拟考察窗口
  if (s.date.m >= 2) {
    var mp = ST.cfg.move && ST.cfg.move.windows && ST.cfg.move.windows.monthlyChance;
    var rng = ST.svc.rng.stream(s, 'moveWin');
    if (rng.next() < mp) {
      windowCalls++;
      var pw = E.personnelWindow(s);
      if (pw.promoted) {
        windowPromotions++;
        console.log('窗口晋升: year=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv + ' -> promoted');
      }
      if (pw.pr && pw.pr.called && !pw.promoted) {
        console.log('窗口考察: year=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv + ' called=' + pw.pr.called + ' ok=' + pw.pr.ok + ' reason=' + (pw.pr.reason || ''));
        tracePromotion('窗口内', s);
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
console.log('考察窗口开启: ' + windowCalls);
console.log('窗口晋升: ' + windowPromotions);
console.log('自请申请: ' + selfApply);
console.log('自请成功: ' + selfApplySuccess);
console.log('final lv=' + s.lv + ' months=' + guard);
