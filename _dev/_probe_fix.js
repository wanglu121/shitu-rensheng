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
s.post.deptName = '县市场监督管理局';
s.post.band = 'county';
if (s.post.org) { s.post.org.band = 'county'; s.post.org.deptName = '县市场监督管理局'; }
s.pool = [];
var drvSeen = [], lastMonth = {}, dupWithinCool = 0, dupConsec = 0, months = 0;
/* 注意：G.purge 是「调部门即净化」，整张已玩/露面表清空。它不能在每月开头调，
 * 否则冷却永远从零开始、探针自己把机制测废。只在开跑前净化一次。 */
try { G.purge(s); } catch (e) { }
/* 真实玩法：每月看当月 6 件，办满 3 件（名额），剩余自然恶化；
 * 月份推进只走 E.nextMonth（它内部会 refreshEvents 重新投放）。
 * 早先这里「先手动 G.monthly 再 E.nextMonth」等于一个月生成两次，
 * 第二次因为整池都在冷却期而只剩保底 1 件 —— 探针自己造出来的假象。 */
for (var m = 0; m < 14; m++) {
  var evs = G.instances(s);
  months++;
  if (m < 3) console.log('   [m' + (m + 1) + '] n=' + evs.length + ' '
    + evs.map(function (e) { return e.tplId + '@' + e.uid; }).join(','));
  evs.forEach(function (ev) {
    if (ev.derived) drvSeen.push(ev);
    var key = ev.tplId;
    if (lastMonth[key] != null && (months - lastMonth[key]) < (P.COOL || 2) && !ev.incident) {
      dupWithinCool++;
      if ((months - lastMonth[key]) <= 1) {
        dupConsec++;
        if (dupConsec <= 5) console.log('   连月重现：' + key + ' 第 ' + lastMonth[key] + ' 月 → 第 ' + months
          + ' 月（uid ' + ev.uid + ' / req ' + !!ev.required + ' / src ' + ev.source + '）');
      }
    }
    lastMonth[key] = months;
  });
  var played = 0;
  evs.forEach(function (ev) {
    if (played >= 3) return;
    try { if (G.markDone(s, ev.uid, 0)) played++; } catch (e2) { }
  });
  if (m < 13) E.nextMonth(s);
}
console.log('   14 个月内派生事件 ' + drvSeen.length + ' 条：');
drvSeen.slice(0, 8).forEach(function (ev) {
  console.log('     · ' + ev.tplId + ' ｜ ' + ev.title);
  console.log('       正文：' + String(ev.body || '').slice(0, 70));
});
ok(drvSeen.length > 0, '14 个月里应至少出现一条派生事件');
ok(drvSeen.every(function (ev) { return String(ev.tplId).indexOf('drv.') === 0; }),
  '派生事件应全部来自 drv 线');
ok(drvSeen.every(function (ev) { return String(ev.body || '').indexOf('久拖未办演化') >= 0; }),
  '派生事件正文应标明由哪件事演化');

/* ---------- ④ 跨月冷却 ---------- */
console.log('④ 同月/跨月重复：14 个月共 ' + (months * 6) + ' 件');
console.log('   连出两个月 ' + dupConsec + ' 次（硬底线，必须为 0）');
console.log('   隔一月再出 ' + (dupWithinCool - dupConsec) + ' 次（薄条线库存不足时的放宽）');
ok(dupConsec === 0, '同一模板不许连出两个月，实为 ' + dupConsec + ' 次');

/* ---------- 薄条线扩容 ---------- */
var s2 = E.newRun(909);
if (s2.entry && s2.entry.pending && ST.svc.entry) ST.svc.entry.accept(s2, 0);
s2.post.deptName = '县人民法院';
s2.post.band = 'county';
if (s2.post.org) { s2.post.org.band = 'county'; s2.post.org.deptName = '县人民法院'; }
var pick = I.pickable(s2);
var linesInPick = {};
pick.forEach(function (t) { linesInPick[t.line || 'gov'] = (linesInPick[t.line || 'gov'] || 0) + 1; });
console.log('   县法院可推模板 ' + pick.length + ' 张，分布 ' + JSON.stringify(linesInPick));
ok(pick.length > 10, '薄条线可推池应并入通用部门事务，实测 ' + pick.length);

console.log(bad ? '❌ 探针失败 ' + bad + ' 项' : '✅ 探针全部通过');
process.exit(bad ? 1 : 0);
