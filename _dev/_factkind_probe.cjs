#!/usr/bin/env node
'use strict';
/* 只读探针：逐月打印月度清单张数与标题后缀 kind 分布，看「复核/销号」句式是否占满一个月 */
var LB = require('./_loadbrowser.js')();
var ST = LB.ST;
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry;
var corpus = ST.content.corpus;

var KINDS = corpus.factTitles.map(function (p) { return p.slice(); });
function kindOfSuffix(suf) {
  for (var k = 0; k < KINDS.length; k++) if (KINDS[k].indexOf(suf) >= 0) return k;
  return -1;
}

var SEED = Number(process.argv[2] || 20261225);
var NM = Number(process.argv[3] || 10);
var s = E.newRun(SEED);
EN.accept(s);

for (var mi = 0; mi < NM; mi++) {
  if (mi > 0) E.nextMonth(s);
  var me = s.monthEvents || { items: [] };
  var titles = [], kindCount = {};
  var all = [];
  try { all = G.instances(s) || []; } catch (e) { all = []; }
  (me.items || []).forEach(function (x) {
    if (!x || x.incident) return;
    var inst = all.filter(function (q) { return q.uid === x.uid; })[0] || null;
    var t = (inst && inst.title) || x.tplId;
    titles.push(t);
    var cut = String(t).lastIndexOf('：');
    if (cut >= 0) {
      var k = kindOfSuffix(String(t).slice(cut + 1));
      if (k >= 0) kindCount[k] = (kindCount[k] || 0) + 1;
    }
  });
  console.log('== ' + s.date.y + '-' + s.date.m + ' 共' + titles.length + '件 kind5(复核销号)×' + (kindCount[5] || 0) + ' kind2(未办结)×' + (kindCount[2] || 0));
  titles.forEach(function (t) { console.log('   · ' + t); });
}
