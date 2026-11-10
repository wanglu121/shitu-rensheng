'use strict';
/* m12812 地名审计：邻县只能当警示参照，不能当办事对象。
 * 跑法：node _dev/_placetest.js
 * 断言：
 *   1) 所有 place 槽渲染出的地名 == 玩家本辖区（镇级可带「某村」），永不以 邻县/邻市/邻省 开头；
 *   2) 所有 refplace 槽渲染出的地名 以「邻」开头、且永不等同本辖区；
 *   3) 只有声明了 refplace 的模板，正文里才允许出现「邻X」字样（硬编码的列出来供人工看）。
 */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'asset'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel', 'rest', 'family',
 'offers', 'entry', 'postpath'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) {} });
load('L5-content/lines/index.js');
/* 必须 readdir 全量加载：手写清单漏过 gov-more/gov-inner/dev-more/fin-more/pub-more/thin-more* */
var fs = require('fs');
fs.readdirSync(path.join(ROOT, 'L5-content/lines')).forEach(function (f) {
  if (!/\.js$/.test(f) || f === 'index.js') return;
  try { load('L5-content/lines/' + f); } catch (e) { console.log('LOAD-FAIL ' + f + '：' + e.message); }
});
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, I = ST.svc.inst;
var NAMES = ST.content.names;

var POSTS = {
  town: { band: 'town', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' },
  county: { band: 'county', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' },
  city: { band: 'city', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' },
  province: { band: 'province', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' },
  national: { band: 'national', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' }
};
var OWN = {
  town: POSTS.town.town,
  county: POSTS.county.county,
  city: POSTS.city.city,
  province: POSTS.province.prov,
  national: POSTS.national.prov
};
/* 本辖区全部地名（用来判 refplace 有没有错指自己） */
var OWN_ALL = [POSTS.county.town, POSTS.county.county, POSTS.county.city, POSTS.county.prov];

var base = E.newRun(2026);
var all = ST.content.all();
var bad = 0, nPlace = 0, nRef = 0, nBuild = 0, warned = [], keyMis = [];

function stateFor(band) {
  var s = Object.create(base);
  s.post = {};
  for (var k in POSTS[band]) if (Object.prototype.hasOwnProperty.call(POSTS[band], k)) s.post[k] = POSTS[band][k];
  return s;
}

['town', 'county', 'city', 'province', 'national'].forEach(function (band) {
  var s = stateFor(band);
  var own = OWN[band];
  all.forEach(function (t) {
    var slots = t.slots || {};
    var hasPlace = slots.place && slots.place.kind === 'place';
    var hasRef = slots.refplace && slots.refplace.kind === 'refplace';
    if (!hasPlace && !hasRef) {
      /* 键名叫 place、kind 却不是 place 的，登记下来（曾经把领域词渲染进地名位置） */
      if (slots.place) keyMis.push(t.id + ' -> ' + slots.place.kind);
      return;
    }
    if (hasPlace) nPlace++;
    if (hasRef) nRef++;
    for (var i = 0; i < 20; i++) {
      var inst = I.build(t, s, 'pl' + band + i);
      nBuild++;
      if (hasPlace) {
        var v = inst.values.place;
        var okOwn = (v === own) || (band === 'town' && v === own + '某村');
        if (!okOwn) { bad++; console.log('BAD place  ' + t.id + ' [' + band + '] → ' + v + '（应为 ' + own + '）'); }
        if (/^邻/.test(v || '')) { bad++; console.log('BAD cross  ' + t.id + ' [' + band + '] → ' + v); }
      }
      if (hasRef) {
        var r = inst.values.refplace;
        if (!/^邻/.test(r || '')) { bad++; console.log('BAD ref    ' + t.id + ' [' + band + '] → ' + r); }
        if (OWN_ALL.indexOf(r) >= 0) { bad++; console.log('BAD self   ' + t.id + ' [' + band + '] → ' + r); }
        if (r === '邻县' + own || r === '邻市' + own || r === '邻省' + own) { bad++; console.log('BAD same   ' + t.id + ' [' + band + '] → ' + r); }
      }
      /* 没声明 refplace 却渲染出「邻X」= 硬编码跨域，列出来人工核 */
      if (i === 0 && !hasRef) {
        var txt = (inst.title || '') + '｜' + (inst.body || '');
        if (/邻[县市省]/.test(txt)) warned.push(t.id + ' [' + band + '] ' + txt.slice(0, 60));
      }
    }
  });
});

/* 硬编码「邻X」的全库清单（静态扫，不经渲染） */
var hard = [];
all.forEach(function (t) {
  var txt = (t.title || '') + '｜' + (t.body || '');
  if (/邻[县市省]/.test(txt)) hard.push(t.id);
});

console.log('模板 ' + all.length + ' 张；含 place 槽 ' + nPlace + ' 张、含 refplace 槽 ' + nRef + ' 张；渲染 ' + nBuild + ' 例');
if (warned.length) {
  console.log('---- 渲染后仍出现「邻X」但未声明 refplace（' + warned.length + ' 例，取前 10）----');
  warned.slice(0, 10).forEach(function (w) { console.log('  ' + w); });
}
console.log('---- 正文硬编码「邻X」的模板 ' + hard.length + ' 张：' + (hard.length ? hard.join(' ') : '无'));
if (keyMis.length) {
  console.log('---- 键名 place 但 kind 非 place（应为 word 之类）' + keyMis.length + ' 处：' + keyMis.join(' | '));
} else {
  console.log('---- 键名 place 但 kind 非 place：0 处');
}
console.log('===== 失败项：' + bad + ' =====');
process.exit(bad ? 1 : 0);
