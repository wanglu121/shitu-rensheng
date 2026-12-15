'use strict';
/* 勘察探针：统计多层级卡（bandViews 覆盖 ≥2 档）的层级差异现状
 * 输出：有 bandViews 的模板数、覆盖档数分布、body/actions 逐档全同的数量、
 *       按 bandGate/类型抽样的差异样例 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;

var tpl = ST.content.templates;
console.log('templates total:', tpl.length);

var stats = {
  withBandViews: 0,          // 有 bandViews 的模板
  multiBand: 0,              // bandViews 覆盖 >=2 档
  bodyAllSame: 0,            // 多档 body 全同
  actionsAllSame: 0,         // 多档 actions 文本全同
  bothAllSame: 0,            // body+actions 全同（层级纯摆设）
  bandCoverage: {},          // 覆盖档数 -> 数量
  bandCombo: {},             // 档位组合 -> 数量
  byLine: {},                // 按条线统计 bothAllSame / multiBand
  samples: []                // 抽样
};
var BANDS = ['town', 'county', 'city', 'province', 'central'];

tpl.forEach(function (t) {
  if (!t.variants) return;
  Object.keys(t.variants).forEach(function (vk) {
    var v = t.variants[vk];
    if (!v.bandViews) return;
    stats.withBandViews++;
    var bands = Object.keys(v.bandViews);
    if (bands.length < 2) return;
    stats.multiBand++;
    stats.bandCoverage[bands.length] = (stats.bandCoverage[bands.length] || 0) + 1;
    var combo = bands.slice().sort(function(a,b){return BANDS.indexOf(a)-BANDS.indexOf(b);}).join('+');
    stats.bandCombo[combo] = (stats.bandCombo[combo] || 0) + 1;
    var bodies = bands.map(function(b){ return v.bandViews[b].body; });
    var acts = bands.map(function(b){ return JSON.stringify((v.bandViews[b].opts||[]).map(function(o){return o.text;})); });
    var titles = bands.map(function(b){ return v.bandViews[b].title; });
    var sameBody = bodies.every(function(x){ return x === bodies[0]; });
    var sameActs = acts.every(function(x){ return x === acts[0]; });
    var sameTitle = titles.every(function(x){ return x === titles[0]; });
    if (sameBody) stats.bodyAllSame++;
    if (sameActs) stats.actionsAllSame++;
    if (sameBody && sameActs) {
      stats.bothAllSame++;
      var line = t.line || t.source || '?';
      if (!stats.byLine[line]) stats.byLine[line] = { multi: 0, same: 0 };
      stats.byLine[line].multi++;
      stats.byLine[line].same++;
      if (stats.samples.length < 6) stats.samples.push({
        id: t.id, variant: vk, bands: bands, sameTitle: sameTitle,
        title: v.title, bodyHead: String(bodies[0] || '').slice(0, 60)
      });
    } else if (stats.samples.length < 12) {
      stats.samples.push({ id: t.id, variant: vk, bands: bands, diff: true,
        sameBody: sameBody, sameActs: sameActs, sameTitle: sameTitle,
        bodyHead: String(bodies[0] || '').slice(0, 60) });
    }
  });
});

console.log(JSON.stringify(stats, function (k, v) { return k === 'samples' && Array.isArray(v) ? v : v; }, 1).slice(0, 4000));
console.log('---- byLine (multi>=1) ----');
Object.keys(stats.byLine).sort().forEach(function (l) {
  var s = stats.byLine[l];
  console.log(l, 'multi=' + s.multi, 'same=' + s.same);
});
console.log('---- samples ----');
stats.samples.forEach(function (sm) { console.log(JSON.stringify(sm)); });
