'use strict';
/* m12979 部门对口审计：事件讲的是哪个领域，选项/正文里出现的「外部单位」就必须是那个领域的。
 * 跑法：node _dev/_optfit.js [cluster]
 * 断言：
 *   1) 模板若有 dept/external 槽，其 cluster 必须在 CLUSTER_DEPTS 里登记了对口部门；
 *   2) 实例化后渲染出的单位名，必须命中该 cluster 的关键词（同系统），
 *      否则就是「内部资产管理摸底盘，让你去镇司法所走一趟」这类串味。
 */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'asset'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js'); load('L5-content/matters.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel', 'rest', 'family',
 'offers', 'entry', 'postpath'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) {} });
load('L5-content/lines/index.js');
var fs = require('fs');
fs.readdirSync(path.join(ROOT, 'L5-content/lines')).forEach(function (f) {
  if (!/\.js$/.test(f) || f === 'index.js') return;
  try { load('L5-content/lines/' + f); } catch (e) { console.log('LOAD-FAIL ' + f + '：' + e.message); }
});
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, I = ST.svc.inst;
var CD = ST.content.CLUSTER_DEPTS || {};
var WANT = process.argv[2] || '';

var POSTS = {
  town: { band: 'town', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' },
  county: { band: 'county', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' },
  city: { band: 'city', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' },
  province: { band: 'province', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' },
  national: { band: 'national', town: '澄江镇', county: '望江县', city: '青川市', prov: '河东省' }
};

var base = E.newRun(2026);
var all = ST.content.all();

function stateFor(band) {
  var s = Object.create(base);
  s.post = {};
  for (var k in POSTS[band]) if (Object.prototype.hasOwnProperty.call(POSTS[band], k)) s.post[k] = POSTS[band][k];
  return s;
}

function deptKeys(t) {
  var keys = [], k;
  var slots = t.slots || {};
  for (k in slots) {
    if (!Object.prototype.hasOwnProperty.call(slots, k)) continue;
    var kind = slots[k] && slots[k].kind;
    if (kind === 'dept' || kind === 'external') keys.push(k);
  }
  return keys;
}

function hit(name, kw) {
  if (!kw || !kw.length) return false;
  for (var i = 0; i < kw.length; i++) if (String(name).indexOf(kw[i]) >= 0) return true;
  return false;
}

var bad = [], noTable = [], checked = 0, builds = 0;
var byCluster = {};
var tplOf = {}, badOf = {};

all.forEach(function (t) {
  if (WANT && t.cluster !== WANT) return;
  var keys = deptKeys(t);
  if (!keys.length) return;
  checked++;
  tplOf[t.cluster] = (tplOf[t.cluster] || 0) + 1;
  var kw = CD[t.cluster];
  if (!kw || !kw.length) { noTable.push(t.id + '  cluster=' + t.cluster); return; }
  ['town', 'county', 'city'].forEach(function (band) {
    var s = stateFor(band);
    for (var i = 0; i < 6; i++) {
      var inst;
      try { inst = I.build(t, s, 'of' + band + i); } catch (e) { return; }
      builds++;
      keys.forEach(function (k) {
        var v = inst.values && inst.values[k];
        if (v == null || v === '') return;
        if (!hit(v, kw)) {
          var kk = t.cluster + '|' + band;
          byCluster[kk] = byCluster[kk] || {};
          byCluster[kk][v] = (byCluster[kk][v] || 0) + 1;
          badOf[t.cluster] = (badOf[t.cluster] || 0) + 1;
          bad.push(t.id + ' [' + band + '] ' + k + '=' + v + '  期望含：' + kw.join('/'));
        }
      });
    }
  });
});

console.log('===== 部门对口审计 =====');
console.log('含 dept/external 槽的模板：' + checked + ' 张；实例化 ' + builds + ' 次');
console.log('\n-- 未登记对口部门的领域簇（必须补 CLUSTER_DEPTS/PEERS）：' + noTable.length + ' 张');
noTable.slice(0, 40).forEach(function (x) { console.log('  ' + x); });
console.log('\n-- 串味（渲染出的单位不属于本事件领域）：' + bad.length + ' 处');
bad.slice(0, 60).forEach(function (x) { console.log('  ' + x); });
if (bad.length > 60) console.log('  …还有 ' + (bad.length - 60) + ' 处');
console.log('\n-- 按领域簇汇总（模板张数 / 串味处数）：');
Object.keys(tplOf).sort(function (a, b) { return (badOf[b] || 0) - (badOf[a] || 0) || tplOf[b] - tplOf[a]; })
  .forEach(function (c) { console.log('  ' + c + '：' + tplOf[c] + ' 张 / ' + (badOf[c] || 0) + ' 处'); });

var keys2 = Object.keys(byCluster);
if (keys2.length) {
  console.log('\n-- 按领域簇×层级统计抽错的单位名：');
  keys2.forEach(function (kk) {
    var names = Object.keys(byCluster[kk]).sort(function (a, b) { return byCluster[kk][b] - byCluster[kk][a]; });
    console.log('  ' + kk + '：' + names.slice(0, 6).join('、') + (names.length > 6 ? ' …' : ''));
  });
}
console.log('\n===== 需修 ' + (bad.length + noTable.length) + ' 项 =====');
