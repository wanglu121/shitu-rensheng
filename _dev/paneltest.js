#!/usr/bin/env node
/* _dev/paneltest.js —— 3.4.3 面板初值重标定验收
 * 断言：① 四个层级（含全国）初值落在 initByLevel 区间内
 *       ② 财政收入 ≈ GDP 6–12%，且落在本级区间
 *       ③ 债务余额 ≈ 财政收入 1–5 倍，且落在本级区间
 *       ④ 县区级实测：GDP 100–400 亿、财政收入 10–30 亿、常住人口 30–100 万
 *       ⑤ 逐级上推单调（地市 > 县区、省 > 地市、全国 > 省）
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/perf.js');
load('L2-services/punish.js');
load('L2-services/salary.js');
load('L2-services/promote.js');
load('L5-content/names.js');
load('L5-content/orgs.js');
load('L2-services/worldtree.js');
load('L2-services/template.js');
load('L2-services/instantiate.js');
load('L2-services/pool.js');
load('L2-services/generate.js');
load('L2-services/project.js');
load('L2-services/apply.js');
load('L2-services/panel.js');
load('L2-services/offers.js');
load('L2-services/postpath.js');
load('L2-services/entry.js');
load('L5-content/lines/index.js');
load('L5-content/lines/gov.js');
load('L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, P = ST.cfg.panel;
var errs = [], notes = [];

function rangeOf(key, band) {
  for (var i = 0; i < P.panels.length; i++) {
    if (P.panels[i].key === key) return P.panels[i].initByLevel[band];
  }
  return null;
}

var BANDS = ['town', 'county', 'city', 'province', 'national'];
var SAMPLE = 40;
var stat = {};

BANDS.forEach(function (band) {
  stat[band] = {};
  ['gdp', 'budget', 'pop', 'debt', 'land'].forEach(function (k) { stat[band][k] = []; });

  for (var i = 0; i < SAMPLE; i++) {
    var s = E.newRun(900001 + i * 7919);
    /* 强制层级后重算面板（等价于晋升到该层级的辖区） */
    s.post.band = band;
    E.reinitPanels(s, true);

    P.panels.forEach(function (p) {
      var v = s.panels[p.key];
      if (typeof v !== 'number' || !isFinite(v)) { errs.push(band + ' ' + p.key + ' 非数字'); return; }
      var r = p.initByLevel && p.initByLevel[band];
      if (r && r.length === 2) {
        if (v < r[0] - 1e-6 || v > r[1] + 1e-6) {
          errs.push(band + ' ' + p.key + '=' + v + ' 越出区间 [' + r[0] + ',' + r[1] + ']');
        }
      }
      if (typeof p.min === 'number' && v < p.min) errs.push(band + ' ' + p.key + ' 低于 min');
      if (typeof p.max === 'number' && v > p.max) errs.push(band + ' ' + p.key + ' 高于 max');
      stat[band][p.key] = stat[band][p.key] || [];
      stat[band][p.key].push(v);
    });

    /* 一致性 */
    var gdp = s.panels.gdp, bud = s.panels.budget, debt = s.panels.debt;
    var share = bud / gdp;
    var lo = (band === 'national') ? 0.12 : 0.05, hi = (band === 'national') ? 0.18 : 0.13;
    if (share < lo || share > hi) {
      errs.push(band + ' 财政/GDP=' + (share * 100).toFixed(1) + '% 偏离 ' + (lo * 100) + '–' + (hi * 100) + '%');
    }
    var ratio = debt / bud;
    if (ratio < 0.9 || ratio > 5.2) errs.push(band + ' 债务/财政=' + ratio.toFixed(2) + ' 偏离 1–5 倍');
  }
});

/* ④ 县区级硬指标 */
var c = stat.county;
function mm(k) { var a = c[k]; return [Math.min.apply(null, a), Math.max.apply(null, a)]; }
var g = mm('gdp'), b = mm('budget'), p2 = mm('pop');
notes.push('县区 GDP ' + g[0].toFixed(0) + '~' + g[1].toFixed(0) + ' 亿');
notes.push('县区 财政收入 ' + b[0].toFixed(1) + '~' + b[1].toFixed(1) + ' 亿');
notes.push('县区 常住人口 ' + p2[0].toFixed(1) + '~' + p2[1].toFixed(1) + ' 万');
if (g[0] < 99 || g[1] > 401) errs.push('县区 GDP 区间未落在 100~400 亿');
if (b[0] < 9.9 || b[1] > 30.1) errs.push('县区财政收入未落在 10~30 亿');
if (p2[0] < 29.9 || p2[1] > 100.1) errs.push('县区常住人口未落在 30~100 万');

/* ⑤ 逐级上推 */
['town', 'county', 'city', 'province', 'national'].forEach(function (band) {
  var k = stat[band];
  notes.push(band + ': GDP ' + Math.min.apply(null, k.gdp).toFixed(0) + '~' + Math.max.apply(null, k.gdp).toFixed(0) +
    ' / 财政 ' + Math.min.apply(null, k.budget).toFixed(1) + '~' + Math.max.apply(null, k.budget).toFixed(1) +
    ' / 人口 ' + Math.min.apply(null, k.pop).toFixed(0) + '~' + Math.max.apply(null, k.pop).toFixed(0) +
    ' / 债务 ' + Math.min.apply(null, k.debt).toFixed(0) + '~' + Math.max.apply(null, k.debt).toFixed(0));
});
for (var i = 1; i < BANDS.length; i++) {
  var lo = Math.min.apply(null, stat[BANDS[i]].gdp), prevHi = Math.max.apply(null, stat[BANDS[i - 1]].gdp);
  if (lo <= prevHi) errs.push('GDP 未逐级上推：' + BANDS[i] + ' 下沿 ' + lo + ' ≤ ' + BANDS[i - 1] + ' 上沿 ' + prevHi);
}

/* ⑥ 换层级后重算：县级 → 市级择岗落定，面板应切到市级量级 */
(function () {
  var s = E.newRun(424242);
  var g0 = s.panels.gdp;
  var band0 = s.post.band;
  s.pendingOffer = { type: 'promote', list: [{
    band: 'city', kind: 'deputy', title: '副市长', depth: 2, core: 'major',
    circle: 0, sys: 'gov', prov: 'x', city: 'y', county: '', town: '',
    org: 'y市人民政府', deptName: 'y市人民政府', lv: s.lv + 1, pv: 0.5,
    prov2: '', place: 'x·y', type: 'promote'
  }], y: s.date.y, m: s.date.m };
  ST.svc.offers.apply(s, 0);
  var g1 = s.panels.gdp;
  notes.push('换层级：' + band0 + ' GDP ' + Math.round(g0) + ' → ' + s.post.band + ' GDP ' + Math.round(g1));
  if (band0 === 'city' || g1 < 2000) errs.push('换到市级后面板未按市级重算（GDP=' + Math.round(g1) + '）');
})();

/* ⑦ 重摇/入职分配换层级 → 面板必须跟着新层级重取（用户 2026-11-14：
 * 旧版重摇只换 s.post，市直摇成县直后面板仍是市级量级——「县 GDP 8808 亿」根因） */
(function () {
  var EN = ST.svc.entry;
  if (!EN || !EN.roll) { notes.push('（entry 未加载，跳过 ⑦）'); return; }
  for (var i = 0; i < 60; i++) {
    var s = E.newRun(770000 + i * 131);
    var band = s.post.band;
    var r = P.panels.find(function (p) { return p.key === 'gdp'; }).initByLevel[band];
    var g = s.panels.gdp, pp = s.panels.pop;
    if (g < r[0] - 1e-6 || g > r[1] + 1e-6) {
      errs.push('⑦ roll 后 GDP=' + g + ' 越出 ' + band + ' 区间 [' + r[0] + ',' + r[1] + ']');
      break;
    }
    var rp = P.panels.find(function (p) { return p.key === 'pop'; }).initByLevel[band];
    if (pp < rp[0] - 1e-6 || pp > rp[1] + 1e-6) {
      errs.push('⑦ roll 后 人口=' + pp + ' 越出 ' + band + ' 区间 [' + rp[0] + ',' + rp[1] + ']');
      break;
    }
  }
})();

/* ⑧ 错位老档修复：normalizePanels 应把「县岗挂市级面板」的老档按本级重取 */
(function () {
  if (!E.normalizePanels) { errs.push('缺少 engine.normalizePanels'); return; }
  var s = E.newRun(424242);
  s.post.band = 'city';
  E.reinitPanels(s, true);            /* 先拿到一套市级面板 */
  var cityGdp = s.panels.gdp, cityPop = s.panels.pop;
  s.post.band = 'county';             /* 模拟旧版 bug：层级改了、面板没重取 */
  if (s.panels.gdp !== cityGdp) errs.push('⑧ 前置：面板竟被别处改动');
  E.normalizePanels(s);               /* 对账 → 应整体按县级重取 */
  var rg = P.panels.find(function (p) { return p.key === 'gdp'; }).initByLevel.county;
  var rp2 = P.panels.find(function (p) { return p.key === 'pop'; }).initByLevel.county;
  if (s.panels.gdp < rg[0] - 1e-6 || s.panels.gdp > rg[1] + 1e-6) {
    errs.push('⑧ 修复后 GDP=' + s.panels.gdp + ' 仍越出县级区间 [' + rg[0] + ',' + rg[1] + ']');
  }
  if (s.panels.pop < rp2[0] - 1e-6 || s.panels.pop > rp2[1] + 1e-6) {
    errs.push('⑧ 修复后 人口=' + s.panels.pop + ' 仍越出县级区间 [' + rp2[0] + ',' + rp2[1] + ']');
  }
  /* 正常成长档不得误伤：县级 GDP 涨到上界 9 倍（设计口径「三十年 2.5~9 倍」）应保留 */
  var s2 = E.newRun(909090);
  s2.post.band = 'county';
  E.reinitPanels(s2, true);
  s2.panels.gdp = rg[1] * 9;
  E.normalizePanels(s2);
  if (s2.panels.gdp !== rg[1] * 9) errs.push('⑧ 误伤正常成长档：GDP ' + rg[1] * 9 + ' 被改写为 ' + s2.panels.gdp);
})();

console.log('=== 面板初值（3.4.3，用户 m05026 口径）===');
notes.forEach(function (n) { console.log('  ' + n); });
if (errs.length) {
  console.log('❌ ' + errs.length + ' 处不符：');
  errs.slice(0, 20).forEach(function (e) { console.log('  - ' + e); });
  process.exit(1);
}
console.log('✅ 面板初值重标定全部符合');
