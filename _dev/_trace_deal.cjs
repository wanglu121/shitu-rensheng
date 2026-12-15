#!/usr/bin/env node
'use strict';
/* 跟踪指定局指定月的投放：各路径抽了几张、去重删了谁、兜底补了谁 */
var LB = require('./_loadbrowser.js')();
var ST = LB.ST;
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, P = ST.svc.pool;

var SEED = Number(process.argv[2] || 15851);
var TARGET = process.argv[3] || '1-2'; // 年-月
var s = E.newRun(SEED);
EN.accept(s);

// 包装 monthEvents 的生成过程：直接对比 nextMonth 前后的 items 与池
function famKey(t) {
  if (!t) return '?';
  if (t.factFill) return 'fam|' + ST.content.scenarioFill.core(t);
  return t.title || t.id;
}
for (var guard = 0; guard < 120; guard++) {
  var cur = s.date.y + '-' + s.date.m;
  var me = s.monthEvents;
  if (cur === TARGET && me && me.items) {
    console.log('=== ' + cur + ' 投放结果 ===');
    var fams = {};
    me.items.forEach(function (x, i) {
      var t = ST.content.all().filter(function (q) { return q.id === x.tplId; })[0];
      var fk = famKey(t);
      fams[fk] = (fams[fk] || 0) + 1;
      console.log('[' + (i + 1) + '] ' + (t ? t.title : x.tplId) + '  src=' + (t && t.source) + ' fam=' + fk);
    });
    console.log('族分布:', JSON.stringify(fams));
    console.log('池量:', s.pool.length, '可推:', G.pushable(s));
    break;
  }
  if (cur > TARGET) { console.log('未找到目标月'); break; }
  E.nextMonth(s);
}
