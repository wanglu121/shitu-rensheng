#!/usr/bin/env node
/* probe_debug_month.js —— 单局逐月调试：事件、选择、红头、证据 */
'use strict';
var path = require('path');
global.window = global;
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) { console.error('加载失败: ' + loaded.bad.join('\n')); process.exit(1); }
var ST = loaded.ST;
var E = ST.rt.engine;
var G = ST.svc.gen, PUN = ST.svc.punish, OF = ST.svc.offers, AP = ST.svc.apply;

var seed = parseInt(process.argv[2] || '20261111', 10);
var months = parseInt(process.argv[3] || '36', 10);
var forceBad = process.argv[4] === 'bad';

var s = E.newRun(seed, {});
console.log('seed=' + seed + ' start=' + s.date.y + '-' + s.date.m + ' lv=' + s.lv + ' post=' + (s.post ? s.post.title : 'null'));

var docCount0 = (s.docs || []).length;

for (var guard = 0; guard < months && !s.over && guard < 2400; guard++) {
  try {
    var r = E.nextMonth(s);
  } catch (e) {
    console.log('MONTH ' + s.date.y + '-' + s.date.m + ' CRASH ' + (e && e.stack || e));
    break;
  }

  if (s.over) {
    console.log('MONTH ' + s.date.y + '-' + s.date.m + ' OVER reason=' + s.over.reason + ' ending=' + JSON.stringify(s.over.ending));
    break;
  }

  // 事件
  var events = (s.monthEvents && s.monthEvents.items) || [];
  if (events.length > 0) {
    events.forEach(function (ev, idx) {
      var ins = G.byUid(s, ev.uid);
      var tier = ins ? (ins.tier || 'unknown') : 'unknown';
      var opts = ins && ins.opts ? ins.opts.map(function (o) {
        return o.tier + ':' + o.text.slice(0, 30);
      }).join(', ') : '';
      console.log('  ev[' + idx + '] uid=' + ev.uid + ' tier=' + tier + ' opts=[' + opts + ']');
    });
  }

  // 已选事件
  (s.monthEvents && s.monthEvents.done || []).forEach(function (ev) {
    var ins = G.byUid(s, ev.uid);
    var tier = ins ? ins.tier : 'unknown';
    console.log('  done ev=' + ev.uid + ' tier=' + tier);
  });

  // 证据
  var evi = (s.disciplineEvidence || []).filter(function (e) { return e.status === 'pending'; });
  if (evi.length > 0) {
    evi.forEach(function (e) {
      console.log('  EVIDENCE uid=' + e.uid + ' proven=' + e.proven + ' points=' + e.points + ' nature=' + e.nature + ' status=' + e.status);
    });
  }

  // 处分
  if ((s.punish || []).length > 0) {
    s.punish.forEach(function (p) {
      console.log('  PUNISH key=' + p.key + ' y=' + p.y + '-' + p.m + ' released=' + p.released);
    });
  }

  // 审查
  if (s.pendingReview) {
    console.log('  PENDING_REVIEW kind=' + s.pendingReview.kind);
  }

  // 文档增量
  var docsNow = (s.docs || []).length;
  var newDocs = docsNow - docCount0;
  if (newDocs > 0) {
    s.docs.slice(docCount0).forEach(function (d) {
      console.log('  DOC kind=' + d.kind + ' title=' + d.title + ' summary=' + d.summary.slice(0, 60));
    });
    docCount0 = docsNow;
  }

  console.log('---');
}
console.log('final lv=' + s.lv + ' months=' + guard);
