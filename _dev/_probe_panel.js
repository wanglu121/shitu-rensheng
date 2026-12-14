/* ============================================================================
 * _dev/_probe_panel.js —— #面板地域化验证（2026-11-25）
 * 用户反馈：「部门和地方两个面板的数值给我生成好的啊，一个欠发达的省份
 * 年度 GDP 10 几万亿，欠发达的城市 GDP 接近万亿」。
 * 根因：initPanels 只按层级区间（T2 基准）采样，从不应用 econ.regionCoef
 * 地域系数——T3（欠发达）与 T1（发达）同区间。
 *
 * 本探针构造 band × region 组合（newRun + reinitPanels(force)），验证：
 *   A. T3 省 GDP 落在 1~8.5 万亿（不再 10 几万亿）；T3 市 GDP ≤ 5000 亿；
 *   B. T1 市 GDP 可达强市量级（≥1.5 万亿）；T1 省 ≤ 17 万亿；
 *   C. 联动关系成立：财政 ≈ GDP×6~12%（全国 13~17%）、债务 ≈ 财政×0.5~1.5（2026-12-15 起）；
 *   D. 同 seed 可复现。
 * 跑：node _dev/_probe_panel.js
 * ========================================================================== */
'use strict';
global.window = global;
/* 按 index.html 真实顺序加载（原手写清单漏了后来新增的 mattertype.js 等依赖，探针已跑不起来） */
var loaded = require('./_loadbrowser')({ skipBoot: true });
if (loaded.bad.length) throw new Error(loaded.bad.join('\n'));

var ST = global.ST, E = ST.rt.engine;
var fails = 0;
function ok(m) { console.log('  ✓ ' + m); }
function bad(m) { fails++; console.log('  ✗ ' + m); }

/* 构造指定 band×region 的面板：newRun 后改层级/地域档，force 重取初值 */
function makePanels(seed, band, region) {
  var s = E.newRun(seed, {});
  s.post.band = band;
  s.pay.region = region;
  E.reinitPanels(s, true);
  return s;
}

function sample(band, region, n) {
  var out = [];
  for (var i = 0; i < n; i++) out.push(makePanels(88000 + i * 131, band, region).panels);
  return out;
}
function stat(list, key) {
  var v = list.map(function (p) { return p[key]; }).filter(function (x) { return typeof x === 'number'; });
  v.sort(function (a, b) { return a - b; });
  return { min: v[0], max: v[v.length - 1], mid: v[Math.floor(v.length / 2)] };
}
function wanY(v) { return (v / 10000).toFixed(2) + ' 万亿'; }   /* 亿元 → 万亿 */

console.log('== A. 欠发达（T3）量级 ==');
(function () {
  var prov = sample('province', 'T3', 40), city = sample('city', 'T3', 40), county = sample('county', 'T3', 40);
  var pg = stat(prov, 'gdp'), cg = stat(city, 'gdp'), tg = stat(county, 'gdp');
  console.log('      T3 省 GDP：' + wanY(pg.min) + ' ~ ' + wanY(pg.max) + '（中位 ' + wanY(pg.mid) + '）');
  console.log('      T3 市 GDP：' + cg.min + ' ~ ' + cg.max + ' 亿（中位 ' + cg.mid + '）');
  console.log('      T3 县 GDP：' + tg.min + ' ~ ' + tg.max + ' 亿');
  if (pg.max < 85000) ok('T3 省 GDP 上限 ' + wanY(pg.max) + '，不再出现 10 几万亿');
  else bad('T3 省 GDP 上限仍达 ' + wanY(pg.max));
  if (pg.min >= 5000) ok('T3 省 GDP 下限 ' + wanY(pg.min) + '（≥5000 亿，不至于跌穿县级量级）');
  else bad('T3 省 GDP 下限过低：' + wanY(pg.min));
  if (cg.max <= 5200) ok('T3 市 GDP 上限 ' + cg.max + ' 亿，不再接近万亿');
  else bad('T3 市 GDP 上限仍达 ' + wanY(cg.max));
  if (tg.max <= 260) ok('T3 县 GDP 上限 ' + tg.max + ' 亿');
  else bad('T3 县 GDP 上限仍达 ' + tg.max + ' 亿');
})();

console.log('== B. 发达（T1）量级 ==');
(function () {
  var prov = sample('province', 'T1', 40), city = sample('city', 'T1', 40);
  var pg = stat(prov, 'gdp'), cg = stat(city, 'gdp');
  console.log('      T1 省 GDP：' + wanY(pg.min) + ' ~ ' + wanY(pg.max) + '（中位 ' + wanY(pg.mid) + '）');
  console.log('      T1 市 GDP：' + wanY(cg.min) + ' ~ ' + wanY(cg.max) + '（中位 ' + wanY(cg.mid) + '）');
  if (pg.max <= 170000) ok('T1 省 GDP 上限 ' + wanY(pg.max) + '（发达省≈全国一成，不失控）');
  else bad('T1 省 GDP 上限失控：' + wanY(pg.max));
  if (cg.max >= 15000) ok('T1 市 GDP 可达强市量级（上限 ' + wanY(cg.max) + '）');
  else bad('T1 市 GDP 上限过低：' + wanY(cg.max));
  if (cg.min > stat(sample('city', 'T3', 40), 'gdp').max) ok('T1 市下限高于 T3 市上限（地域分层有效）');
  else bad('T1/T3 市域重叠：分层失效');
})();

console.log('== C. 联动关系（财政/GDP、债务/财政） ==');
(function () {
  var badShare = 0, badDebt = 0, n = 0;
  [['province', 'T1'], ['province', 'T3'], ['city', 'T1'], ['city', 'T2'], ['city', 'T3'],
   ['county', 'T2'], ['county', 'T3'], ['town', 'T2']].forEach(function (br) {
    sample(br[0], br[1], 15).forEach(function (p) {
      n++;
      var sh = p.budget / p.gdp;
      if (!(sh > 0.04 && sh < 0.18)) badShare++;
      var dr = p.debt / p.budget;
      if (!(dr > 0.45 && dr < 1.6)) badDebt++;
    });
  });
  if (!badShare) ok(n + ' 组样本财政均落在 GDP 的 4%~18%');
  else bad(badShare + '/' + n + ' 组财政/GDP 比率越界');
  if (!badDebt) ok(n + ' 组样本债务均落在财政的 0.45~1.6 倍');
  else bad(badDebt + '/' + n + ' 组债务/财政比率越界');
})();

console.log('== D. 同 seed 可复现 ==');
(function () {
  var a = makePanels(5150, 'city', 'T3').panels, b = makePanels(5150, 'city', 'T3').panels;
  var same = ['gdp', 'budget', 'debt', 'pop', 'income', 'landPrice', 'finCost'].every(function (k) { return a[k] === b[k]; });
  if (same) ok('同 seed 两次生成面板完全一致');
  else bad('同 seed 面板不一致：' + JSON.stringify(a) + ' vs ' + JSON.stringify(b));
})();

console.log(fails ? '\n结果：' + fails + ' 项未过' : '\n结果：全部通过');
process.exit(fails ? 1 : 0);
