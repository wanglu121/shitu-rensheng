#!/usr/bin/env node
/* _dev/_trapshow.js —— 打印若干张围猎卡（标题/正文/四档），人工看文案是否贴「围猎」。
 * 用法：node _dev/_trapshow.js [职级下限] [打印张数]
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
require('fs').readdirSync(path.join(ROOT, 'L5-content/lines'))
  .filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f.replace(/\.js$/, '')); } catch (e) { } });
load('L5-content/orgs.js');
['worldtree', 'postpath', 'entry'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen;
var lvFrom = parseInt(process.argv[2] || '0', 10);
var want = parseInt(process.argv[3] || '6', 10);
var shown = 0;
for (var lv = lvFrom; lv <= 8 && shown < want; lv++) {
  var s = E.newRun(2026);
  if (ST.svc.entry) ST.svc.entry.accept(s);
  s.lv = lv;
  for (var y = 1; y <= 10 && shown < want; y++) {
    s.date.y = y;
    var ms = G.incidentMonths(s);
    for (var i = 0; i < ms.length && shown < want; i++) {
      s.date.m = ms[i];
      var t = G.dueIncident(s);
      if (!t) continue;
      console.log('--- lv' + lv + ' 第' + y + '年' + ms[i] + '月  ' + t.id + '  size=' + t.size + ' cluster=' + t.cluster);
      console.log('标题：' + t.title);
      console.log('正文：' + t.body);
      (t.opts || []).forEach(function (o, j) {
        var tag = o.tier + (o.mods && o.mods.corrupt ? '·涉腐' : '') + (o.mods && o.mods.overreach ? '·越权' : '');
        console.log('  ' + String.fromCharCode(65 + j) + ' [' + tag + '] ' + o.text);
      });
      shown++;
    }
  }
}
console.log('\n共打印 ' + shown + ' 张');
