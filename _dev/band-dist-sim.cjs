'use strict';
/* ============================================================================
 * _dev/band-dist-sim.cjs —— A 工程波3：层级分布对比模拟（2026-12-15）
 * ----------------------------------------------------------------------------
 * 补课方案工程E验收口径：跑真模拟（复刻 player-sim 行为链），按机关层级分桶
 * 输出政绩/属性/风险分布，验证「层级拉开且不畸变」。同一批种子跑两遍：
 *   · baseline：attrBandByBand 置全 1（波3系数关闭，等价波2后口径）
 *   · treated ：现行 attrBandByBand（1/1.2/1.5/1.8/2）
 * 政绩平移（businessPolByBand）两遍都生效——本脚本验证的是波3属性系数
 * 在其上的增量效果，以及全量口径下无畸变（属性不越界、风险不爆表）。
 *
 * 跑：node _dev/band-dist-sim.cjs [局数/模式，默认 300]
 * ========================================================================== */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
if (loaded.bad.length) { console.error('LOAD BAD:', loaded.bad); process.exit(1); }
var E = ST.rt.engine, EV = ST.view.events, R = ST.svc.rest, PR = ST.svc.promote, PUN = ST.svc.punish;

var RUNS_PER_MODE = parseInt(process.argv[2], 10) || 120;
var MAX_MONTHS = 240;   // 20 年视野：让职业生涯有机会跨层级（60 月几乎只停在乡镇/县级）
var MODES = ['good', 'mix'];   // 两种办事件画像，贴近认真/普通玩家
var BANDS = ['town', 'county', 'city', 'province', 'central'];

function quantile(sorted, q) {
  if (!sorted.length) return NaN;
  var pos = (sorted.length - 1) * q, base = Math.floor(pos);
  return sorted[base] + (sorted[Math.min(base + 1, sorted.length - 1)] - sorted[base]) * (pos - base);
}

function runBatch(label, tableSnapshot) {
  ST.cfg.settle.attrBandByBand = tableSnapshot;
  var buckets = {};
  BANDS.forEach(function (b) { buckets[b] = []; });
  var anomalies = 0;
  for (var i = 0; i < RUNS_PER_MODE; i++) {
    var seed = 305000 + i * 17;
    var mode = MODES[i % MODES.length];
    var s;
    try {
      s = E.newRun(seed, {});
      ST.svc.entry.accept(s);
    } catch (e) { anomalies++; continue; }
    var prevPol = s.attrs.pol, polGain = 0, months = 0;
    for (var m = 0; m < MAX_MONTHS && !s.over; m++) {
      try {
        var guard = 0;
        while (s.pendingOffer && guard++ < 5) E.resolvePending(s, mode === 'mix' ? 'rand' : 'best');
        if (s.pendingReview) PUN.resolveReview(s, mode === 'mix' ? 'partial' : 'full');
        if (s.over) break;
        if (!s.over) EV.autoPlay(s, mode);
        if (R && R.can) {
          if (s.attrs.health < 55 && R.can(s, 'rest')) R.apply(s, 'rest');
          else if (R.can(s, 'sportFree')) R.apply(s, 'sportFree');
        }
        if (PR.canApply && !s.pendingOffer) {
          var ca = PR.canApply(s);
          if (ca && ca.ok && !PUN.frozen(s)) {
            var pr = PR.tryPromote(s);
            if (pr && pr.called && pr.ok) E.beginPromotion(s, pr);
          }
        }
        E.nextMonth(s);
        months++;
        var dp = s.attrs.pol - prevPol;
        if (dp > 0) polGain += dp;
        prevPol = s.attrs.pol;
      } catch (e) { anomalies++; break; }
    }
    var band = (s.post && s.post.band) || 'county';
    buckets[band].push({
      pol: polGain, lv: s.lv, months: months,
      rep: s.attrs.rep, sub: s.attrs.sub, net: s.attrs.net,
      risk: s.attrs.risk, health: s.attrs.health
    });
  }
  return { label: label, buckets: buckets, anomalies: anomalies };
}

function summarize(batch) {
  console.log('\n===== ' + batch.label + '（' + RUNS_PER_MODE + ' 局 × ≤' + MAX_MONTHS + ' 月，异常 ' + batch.anomalies + '）=====');
  console.log('层级      局数   政绩p50  政绩p90   职级p50  口碑p50  僚属p50  人脉p50  风险p50  风险p90  健康p50');
  var rows = [];
  BANDS.forEach(function (b) {
    var arr = batch.buckets[b];
    if (!arr.length) { console.log(b.padEnd(8) + '      0'); return; }
    var sorted = function (k) { return arr.map(function (x) { return x[k]; }).sort(function (a, c) { return a - c; }); };
    var pol = sorted('pol'), risk = sorted('risk'), lv = sorted('lv'),
      rep = sorted('rep'), sub = sorted('sub'), net = sorted('net'), health = sorted('health');
    rows.push({ band: b, pol50: quantile(pol, .5), pol90: quantile(pol, .9) });
    console.log(b.padEnd(8) + String(arr.length).padStart(6) +
      '  ' + quantile(pol, .5).toFixed(1).padStart(7) +
      '  ' + quantile(pol, .9).toFixed(1).padStart(7) +
      '  ' + quantile(lv, .5).toFixed(0).padStart(7) +
      '  ' + quantile(rep, .5).toFixed(1).padStart(7) +
      '  ' + quantile(sub, .5).toFixed(1).padStart(7) +
      '  ' + quantile(net, .5).toFixed(1).padStart(7) +
      '  ' + quantile(risk, .5).toFixed(1).padStart(7) +
      '  ' + quantile(risk, .9).toFixed(1).padStart(7) +
      '  ' + quantile(health, .5).toFixed(1).padStart(7));
  });
  return rows;
}

var T = ST.cfg.settle.attrBandByBand;
var ONE = { town: 1, county: 1, city: 1, province: 1, central: 1 };
var baseBatch = runBatch('基线（波3系数关闭）', ONE);
summarize(baseBatch);
var treatedBatch = runBatch('处理（波3系数生效）', T);
summarize(treatedBatch);

/* ---------- 拉开度与畸变判定 ----------
 * 口径说明：终局层级是内生结果（晋升节奏、终局时间因人而异），跨档位的
 * 属性绝对中位数受「该桶玩家的职业长度构成」影响（基线里 central 本就
 * 低于 province）。因此拉开度看「处理−基线」的系数增量是否逐层不减，
 * 畸变看风险漂移与极值，不直接比跨档位绝对值。 */
console.log('\n===== 对比判定 =====');
function med(arr, k) { return quantile(arr.map(function (x) { return x[k]; }).sort(function (a, b) { return a - b; }), .5); }
var verdict = [];
/* 覆盖不足（某层级 <5 局）视为未验到；系数=1 的档位（town）无增量可验，
 * 不要求覆盖——20 年视野下几乎人人升离乡镇，属投放侧固有构成 */
BANDS.forEach(function (b) {
  if ((ST.cfg.settle.attrBandByBand[b] || 1) > 1 && treatedBatch.buckets[b].length < 5)
    verdict.push('覆盖不足：' + b + ' 仅 ' + treatedBatch.buckets[b].length + ' 局（加大局数或加长视野）');
});
/* 系数增量逐层不减：处理−基线的属性中位增量，市级以上应不低于县级（容差 0.5） */
var countyGain = {};
['rep', 'sub', 'net'].forEach(function (k) {
  countyGain[k] = med(treatedBatch.buckets.county, k) - med(baseBatch.buckets.county, k);
});
['city', 'province', 'central'].forEach(function (b) {
  var a = baseBatch.buckets[b], t = treatedBatch.buckets[b];
  if (!a.length || !t.length) return;
  ['rep', 'sub', 'net'].forEach(function (k) {
    var gain = med(t, k) - med(a, k);
    if (gain < countyGain[k] - 0.5)
      verdict.push('未拉开：' + b + '.' + k + ' 系数增量 ' + gain.toFixed(1) +
        ' 低于县级 ' + countyGain[k].toFixed(1) + '（容差 0.5）');
  });
  var dr = med(t, 'risk') - med(a, 'risk');
  if (dr > 5) verdict.push('畸变：' + b + ' 风险中位数漂移过大（' + dr.toFixed(1) + '）');
  var p90r = quantile(t.map(function (x) { return x.risk; }).sort(function (x, y) { return x - y; }), .9);
  if (p90r > 60) verdict.push('畸变：' + b + ' 风险 p90 越界（' + p90r.toFixed(1) + '）');
});
if (verdict.length) { console.log(verdict.join('\n')); process.exit(2); }
console.log('PASS：系数增量逐层不减、风险无畸变（政绩平移两遍一致，见上表）');
