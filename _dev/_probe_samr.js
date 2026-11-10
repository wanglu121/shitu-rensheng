#!/usr/bin/env node
/* 临时探针：市场监管局（含内设股）事件归属诊断 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel',
 'perf', 'punish', 'salary', 'promote', 'rest', 'asset', 'appoint'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/names.js');
load('L5-content/orgs.js');
load('L5-content/lines/index.js');
['gov','gov-inner','dev','fin','pub','edu','dept','gov-more','dev-more','fin-more','pub-more','mca','hrss','medins','health','natres','housing','mee','mem','samr','tax','tobacco','fsr','power','transport','commerce','agri','miit','org','prop','polaff','united','cyber','office','policy','justice','culture','audit','npc','court','proc','superv']
  .forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
['postpath', 'worldtree', 'entry'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, I = ST.svc.inst, EN = ST.svc.entry;
var P = ST.cfg.panel, DP = ST.cfg.deptprofiles;

['县市场监督管理局', '县市场监督管理局财务股', '县市场监督管理局财务科',
 '市场监管局', '财务股', '县财政局', '县教育局'].forEach(function (d) {
  console.log('byDept(' + d + ') = ' + DP.byDept(d) + '   lineKeyOfDept=' + P.lineKeyOfDept(d));
});

var s = E.create({ seed: 2026 });
s.post.band = 'county';
s.post.deptName = '县市场监督管理局';
s.post.org = { top: '县市场监督管理局', mid: '', sec: '财务股', sub: '' };
console.log('\nlineOf = ' + I.lineOf(s));
var list = I.pickable(s);
console.log('pickable n=' + list.length + ' lines=' + JSON.stringify(
  list.reduce(function (a, t) { a[t.line || 'gov'] = (a[t.line || 'gov'] || 0) + 1; return a; }, {})));
list.slice(0, 8).forEach(function (t) { console.log('  ' + (t.line || 'gov') + ' | ' + (t.id || t.tplId || '') + ' | ' + (t.title || '')); });

/* 看几局生成结果 */
var bad = 0, tot = 0;
for (var k = 0; k < 30; k++) {
  var st = E.create({ seed: 4000 + k });
  st.post.band = 'county';
  st.post.deptName = '县市场监督管理局';
  st.post.org = { top: '县市场监督管理局', mid: '', sec: '财务股', sub: '' };
  st.post.line = I.lineOf(st);
  for (var m = 0; m < 12; m++) {
    ST.svc.gen.monthly(st);
    (st.monthEvents.items || []).forEach(function (it) {
      var ev = E.eventFor(st, it.uid) || {};
      var ln = ev.line || it.line || '';
      tot++;
      if (ln && ln !== 'samr' && ln !== 'dept' && ln !== 'gov' && ln !== 'incident') {
        bad++;
        if (bad <= 6) console.log('MISMATCH lv' + st.lv + ' line=' + ln + ' title=' + (ev.title || it.title || ''));
      }
    });
    E.autoMonth ? null : null;
    st.date.m++; if (st.date.m > 12) { st.date.m = 1; st.date.y++; }
  }
}
console.log('\ntotal=' + tot + ' off-line=' + bad);
