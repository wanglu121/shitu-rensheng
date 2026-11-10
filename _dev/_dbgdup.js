#!/usr/bin/env node
/* _dev/_probe_fix.js —— m10175 四项修复的实证探针
 * ① 免费运动健康 +3
 * ③ 派生事件来自 derive 线（drv.*），正文带「由『原事件』久拖未办演化」
 * ④ 同一模板至少隔 P.COOL=2 个月才重现
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
  'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'asset'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
load('L5-content/orgs.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel', 'rest', 'family', 'offers', 'entry', 'postpath']
  .forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) { } });
load('L5-content/lines/index.js');
['gov', 'gov-inner', 'dev', 'fin', 'pub', 'edu', 'dept', 'mca', 'hrss', 'medins', 'health',
  'natres', 'housing', 'mee', 'mem', 'samr', 'tax', 'tobacco', 'fsr', 'power', 'transport',
  'commerce', 'agri', 'miit', 'org', 'prop', 'polaff', 'united', 'cyber', 'office', 'policy',
  'justice', 'culture', 'audit', 'npc', 'court', 'proc', 'superv',
  'gov-more', 'dev-more', 'fin-more', 'pub-more', 'derive', 'dept-more','thin-more','thin-more2','thin-more3','thin-more4','thin-more5','spec-gap','web-more'
].forEach(function (n) { try { load('L5-content/lines/' + n + '.js'); } catch (e) { } });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst, P = ST.svc.pool, R = ST.svc.rest;
var bad = 0;
function ok(c, m) { if (!c) { bad++; console.log('  ✗ ' + m); } }

/* ---------- ① 健康恢复 ---------- */
console.log('① 免费运动健康恢复：配置 ' + ST.cfg.econ.healthRecover.sportFree.health
  + ' / 文案 ' + (R.LIST.filter(function (x) { return x.key === 'sportFree'; })[0] || {}).desc);
var s0 = E.newRun(11);
s0.attrs.health = 50;
var before = s0.attrs.health;
R.apply(s0, 'sportFree');
console.log('   实测 50 → ' + s0.attrs.health + '（+ ' + (s0.attrs.health - before) + '）');
ok(s0.attrs.health - before === 3, '免费运动应 +3，实为 +' + (s0.attrs.health - before));

/* ---------- ③ 派生事件来自 derive 线 ---------- */
console.log('③ 派生事件：derive 线模板 ' + ST.content.byLine('derive').length + ' 张');
var s = E.newRun(4242);
if (s.entry && s.entry.pending && ST.svc.entry) ST.svc.entry.accept(s, 0);
var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst, P = ST.svc.pool;
var s = E.newRun(4242);
if (s.entry && s.entry.pending && ST.svc.entry) ST.svc.entry.accept(s, 0);
s.post.deptName = '县市场监督管理局';
s.post.band = 'county';
if (s.post.org) { s.post.org.band = 'county'; s.post.org.deptName = '县市场监督管理局'; }
s.pool = [];
try { G.purge(s); } catch (e) { }
console.log('line=', I.lineOf(s), 'role=', I.roleOf(s), 'lv=', s.lv, 'gate=', JSON.stringify(I.gateOf(s.lv||0)));
console.log('pickable dept=', I.pickable(s, ST.content.byLine('dept')).length, 'derive=', I.pickable(s, ST.content.byLine('derive')).length);
var prev = {};
for (var m = 0; m < 14; m++) {
  if (m > 0) { s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; } }
  if (s.monthEvents) s.monthEvents = { y: s.date.y, m: s.date.m, items: [], done: [] };
  G.monthly(s);
  var evs = G.instances(s);
  var ids = evs.map(function (e) { return (e.tplId || e.id) + (e.derived ? '[D]' : '') + (e.required ? '!' : '') + '@' + e.uid; });
  if (m >= 2 && m <= 4) {
    var P2 = ST.svc.pool;
    console.log('  [pool]', (s.pool||[]).map(function (x) {
      return x.uid + ':' + x.tplId + ' cool=' + x.cool + ' inM=' + !!x.inMonth + ' dec=' + (x.decay||0);
    }).join(' | '));
    console.log('  [push]', G.pushable(s), 'target', G.TARGET, 'monthIdx', P2.monthIndex(s));
    ['dept.C5.c','dept.C7.a','dept.C1.a','dept.C1.b','dept.C5.a','dept.C7.a'].forEach(function (id) {
      console.log('   ', id, 'inCool=' + P2.inCool(s, id), 'wasLast=' + P2.wasLast(s, id), 'last=' + P2.lastSeen(s, id), 'shown=' + P2.shownAt(s, id));
    });
  }
  console.log('m' + (m+1), 'date', s.date.y + '-' + s.date.m, 'n=' + evs.length, ids.join(','));
  var played = 0;
  evs.forEach(function (e) {
    if (played < 3) { try { if (G.markDone(s, e.uid, 0)) played++; } catch (err) { } }
  });
  evs.forEach(function (e) {
    var id = e.tplId || e.id;
    if (prev[id]) console.log('   DUP', id, 'months', prev[id], '->', m+1, e.derived ? 'derived' : 'daily');
    prev[id] = m + 1;
  });
}
