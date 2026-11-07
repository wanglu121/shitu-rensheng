#!/usr/bin/env node
/* _dev/_deriveaudit.js —— 必办/派生事件口径审计（用户 m13510）
 *
 * 「必做的事件出现频率很高，而且还都是同样的事情在重复」
 * 3.5.12：未处理事务累积恶化值 → 超阈值生成衍生事件，**可能**强制占用
 *          **一次**处理名额；属于在办事件的状态升级，原事件仍留池。
 *
 * 断言：
 *  A 每月派生（必办）事件 ≤ G.DERIVE_PER_MONTH（=1）
 *  B 同一件事（originUid）全生涯最多演化一次
 *  C 同屏不重复：派生卡在台面上时，它的原事件不得同时出现（标题也不得撞车）
 *  D 任何月份台面上不出现两张同名卡
 * 统计（不设硬门槛，供判断「重复感」）：
 *  E 有多少个月出现必办、平均每生涯多少张必办卡
 *  F 派生模板覆盖数 / 总张数、复用最多的前 5 张
 */
'use strict';
var fs = require('fs');
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
  'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel',
  'postpath', 'entry', 'worldtree'].forEach(function (n) {
    try { load('L2-services/' + n + '.js'); } catch (e) { }
  });
try { load('L5-content/orgs.js'); } catch (e) { }
/* 线文件全量加载：新增 derive-more.js 之类不必再改脚本 */
load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT, 'L5-content/lines')).forEach(function (f) {
  if (!/\.js$/.test(f) || f === 'index.js') return;
  try { load('L5-content/lines/' + f); } catch (e) { }
});
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen;
var play = require('./_play.js')(ST);

var errs = [];
function ok(c, m) { if (!c) errs.push(m); }

/* 派生模板总量（分母） */
var DERIVE_ALL = 0;
((ST.content && ST.content.templates) || []).forEach(function (t) {
  if ((t.line || 'gov') === 'derive') DERIVE_ALL++;
});

var STAT = {
  games: 0, months: 0, monthsReq: 0, reqCards: 0, gamesWithReq: 0,
  maxPerMonth: 0, useCount: {}, escTwice: 0, clash: 0, dupTitle: 0,
  reusePerGame: 0, reusePeak: 0, reusePeakId: ''
};

var GAMES = parseInt(process.argv[2], 10) || 200;
for (var g = 0; g < GAMES; g++) {
  var s = E.newRun(7000 + g);
  if (ST.svc.entry) ST.svc.entry.accept(s);
  G.monthly(s);
  STAT.games++;
  var escSeen = {};      /* originUid → 次数 */
  var gameUse = {};      /* 本局每个派生模板用了几次 */
  var hadReq = false;
  var guard = 0;
  while (!s.over && s.age < 70 && guard++ < 800) {
    var list = G.instances(s) || [];
    var req = list.filter(function (e) { return e.required; });
    var der = list.filter(function (e) { return e.derived; });
    STAT.months++;
    STAT.maxPerMonth = Math.max(STAT.maxPerMonth, der.length);
    ok(der.length <= 1, 'A 每月派生 ≤1 被破：seed ' + (7000 + g) + ' 年' + s.date.y + '月' + s.date.m + ' 有 ' + der.length + ' 张');
    if (req.length) { STAT.monthsReq++; hadReq = true; STAT.reqCards += req.length; }

    /* C 派生卡 vs 原事件同屏（按 uid 判定：标题偶然相同是另一回事，见 D） */
    der.forEach(function (e) {
      if (!e.originUid) return;
      list.forEach(function (o) {
        if (o.uid === e.uid) return;
        if (o.uid === e.originUid) {
          STAT.clash++;
          ok(false, 'C 原事件与派生卡同屏：seed ' + (7000 + g) + ' uid ' + e.originUid +
            ' 「' + (e.origin || '') + '」');
        }
      });
    });
    /* D 同屏同名 */
    var seen = {};
    list.forEach(function (e) {
      if (seen[e.title]) {
        STAT.dupTitle++;
        ok(false, 'D 同屏两张同名卡：seed ' + (7000 + g) + ' 「' + e.title + '」');
      }
      seen[e.title] = 1;
    });
    /* B 同一件事只演化一次：靠 instances 的 originUid 记数 */
    der.forEach(function (e) {
      if (!e.originUid) return;
      escSeen[e.originUid] = (escSeen[e.originUid] || 0) + 1;
      if (escSeen[e.originUid] > 1) {
        STAT.escTwice++;
        ok(false, 'B 同一件事二次演化：seed ' + (7000 + g) + ' originUid ' + e.originUid);
      }
    });
    der.forEach(function (e) {
      STAT.useCount[e.tplId] = (STAT.useCount[e.tplId] || 0) + 1;
      gameUse[e.tplId] = (gameUse[e.tplId] || 0) + 1;
    });
    play(s, 'mix');
    E.nextMonth(s);
    if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best');
  }
  var gMax = 0, gMaxId = '';
  Object.keys(gameUse).forEach(function (k) {
    if (gameUse[k] > gMax) { gMax = gameUse[k]; gMaxId = k; }
  });
  STAT.reusePerGame += gMax;
  if (gMax > STAT.reusePeak) { STAT.reusePeak = gMax; STAT.reusePeakId = gMaxId; }
  if (hadReq) STAT.gamesWithReq++;
}

var used = Object.keys(STAT.useCount).length;
var top = Object.keys(STAT.useCount).sort(function (a, b) { return STAT.useCount[b] - STAT.useCount[a]; }).slice(0, 5)
  .map(function (k) { return k + '×' + STAT.useCount[k]; });

console.log('派生模板总数(derive 线)  : ' + DERIVE_ALL);
console.log('局数 / 总月数            : ' + STAT.games + ' / ' + STAT.months);
console.log('出现必办的月数 / 占比    : ' + STAT.monthsReq + ' / ' +
  (STAT.months ? (100 * STAT.monthsReq / STAT.months).toFixed(1) : 0) + '%');
console.log('出生必办的游戏 / 占比    : ' + STAT.gamesWithReq + ' / ' +
  (STAT.games ? (100 * STAT.gamesWithReq / STAT.games).toFixed(1) : 0) + '%');
console.log('平均每生涯必办卡数       : ' + (STAT.games ? (STAT.reqCards / STAT.games).toFixed(2) : 0));
console.log('单月派生峰值             : ' + STAT.maxPerMonth + '（上限 1）');
console.log('派生模板覆盖             : ' + used + ' / ' + DERIVE_ALL +
  '（复用最多：' + (top.join(' ') || '—') + '）');
console.log('同屏撞车 / 同名 / 二次演化: ' + STAT.clash + ' / ' + STAT.dupTitle + ' / ' + STAT.escTwice);
console.log('单局同一张派生卡最多次数 : 平均 ' +
  (STAT.games ? (STAT.reusePerGame / STAT.games).toFixed(2) : 0) + '，峰值 ' +
  STAT.reusePeak + (STAT.reusePeakId ? '（' + STAT.reusePeakId + '）' : ''));
console.log('失败项：' + errs.length);
errs.slice(0, 12).forEach(function (e) { console.log('  - ' + e); });
process.exit(errs.length ? 1 : 0);
