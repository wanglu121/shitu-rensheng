'use strict';
/* 勘察探针2：按模板 id 去重统计 + body 差异性质分析（首句改写 vs 实质差异）*/
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var tpl = ST.content.templates;

var idStats = {};   // id -> {multi, same, diffBody, diffActs}
tpl.forEach(function (t) {
  if (!t.variants) return;
  Object.keys(t.variants).forEach(function (vk) {
    var v = t.variants[vk];
    if (!v.bandViews) return;
    var bands = Object.keys(v.bandViews);
    if (bands.length < 2) return;
    var st = idStats[t.id] = idStats[t.id] || { multi: 0, bothSame: 0, diffBody: 0 };
    st.multi++;
    var bodies = bands.map(function (b) { return v.bandViews[b].body; });
    var acts = bands.map(function (b) { return JSON.stringify((v.bandViews[b].opts || []).map(function (o) { return o.text; })); });
    var sameBody = bodies.every(function (x) { return x === bodies[0]; });
    var sameActs = acts.every(function (x) { return x === acts[0]; });
    if (sameBody && sameActs) st.bothSame++;
    if (!sameBody) st.diffBody++;
  });
});

var ids = Object.keys(idStats);
var bothSameIds = ids.filter(function (i) { return idStats[i].bothSame > 0; });
var allSameIds = ids.filter(function (i) { return idStats[i].bothSame === idStats[i].multi; });
console.log('unique template ids with multi-band variants:', ids.length);
console.log('  ids having >=1 both-same variant:', bothSameIds.length);
console.log('  ids all-same across all variants:', allSameIds.length);

/* body 差异性质：对 diffBody 的模板，比较各档 body 去掉首句后是否相同 */
var firstSentOnly = 0, substantive = 0, examples = [];
function firstSent(s) { var m = String(s).split(/[。！？]/); return (m[0] || '') ; }
tpl.forEach(function (t) {
  if (!t.variants) return;
  Object.keys(t.variants).forEach(function (vk) {
    var v = t.variants[vk];
    if (!v.bandViews) return;
    var bands = Object.keys(v.bandViews);
    if (bands.length < 2) return;
    var bodies = bands.map(function (b) { return v.bandViews[b].body; });
    if (bodies.every(function (x) { return x === bodies[0]; })) return;
    var rest = bodies.map(function (x) { return x.replace(/^[^。！？]*[。！？]/, ''); });
    if (rest.every(function (x) { return x === rest[0]; })) {
      firstSentOnly++;
      if (examples.length < 3) examples.push({ id: t.id, vk: vk, b0: bodies[0].slice(0, 50), b1: bodies[1].slice(0, 50) });
    } else {
      substantive++;
      if (examples.length < 6) examples.push({ id: t.id, vk: vk, SUBST: true, b0: bodies[0].slice(0, 50), b1: bodies[1].slice(0, 50) });
    }
  });
});
console.log('multi-band variants with body diff: first-sentence-only =', firstSentOnly, ', substantive =', substantive);
examples.forEach(function (e) { console.log(JSON.stringify(e)); });

/* 类型（genre/issue 来源）维度：统计 bothSame 模板的题材类型分布 */
var typeDist = {};
allSameIds.forEach(function (i) {
  var t = tpl.find(function (x) { return x.id === i; });
  var key = (t && (t.genre || (t.facts && t.facts.genre))) || 'unknown';
  typeDist[key] = (typeDist[key] || 0) + 1;
});
console.log('---- all-same ids by genre ----');
Object.keys(typeDist).sort(function (a, b) { return typeDist[b] - typeDist[a]; }).forEach(function (g) {
  console.log(g, typeDist[g]);
});
