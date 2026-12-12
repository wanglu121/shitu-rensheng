'use strict';
/* ============================================================================
 * _dev/_probe_record_promo.js —— M1-3 第一步：档案读点 vs 当前 attrs 量化探针
 * ----------------------------------------------------------------------------
 * 纯只读，不改 promote / 不改结算 / 不改存档。
 *
 * 目的：量化「档案读数 base+projection(18月衰减)」与「当前 s.attrs」的差异，
 *       回答 M1 #3「晋升读点切档案投影」是否可行。
 *
 * 结论（2026-12-12 实测，M1-3 已据此暂停）：不可行，差异过大。
 * 根因不是"账本漏记"（账本经真实办理路径 36 月 563 条，工作正常），
 * 而是账本记的是 apply.delta **入账瞬间的原始 delta**，attrs 是经
 * **边际递减（越高越难涨）+ 保护线裁剪后的实际生效值**；长期高值区必然发散
 * （实测 120 月：档案读数 rep65/sub59/net40/risk8.6 vs attrs76/78/78/40）。
 * projection 天然无法复现 attrs，故不作晋升读点。
 *
 * 注意：必须用真实办理路径（markDone → 显式 AP.delta，见 _dev/balance.js:54）
 * 推进；只调 E.nextMonth(s) 不办事件会让账本全空，产生"账本断链"的假象。
 *
 * 跑：node _dev/_probe_record_promo.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, R = ST.svc.record, PR = ST.svc.promote;
var KEYS = ['net', 'sub', 'rep', 'health', 'risk'];

function fresh(seed) {
  var s = E.newRun(seed, {});
  var base = {};
  KEYS.forEach(function (k) { base[k] = (s.attrs && s.attrs[k]) || 0; });
  return { s: s, base: base };
}

/* 档案读数：base + 带18月衰减投影（local 视角） */
function archive(s, base, k) {
  return Math.max(0, Math.min(100,
    Math.round((base[k] + R.projection(s, null, k)) * 100) / 100));
}
/* 终身口径：base + 不衰减累计（对照，供判断量纲） */
function lifetime(s, base, k) {
  return Math.max(0, Math.min(100,
    Math.round((base[k] + R.lifetime(s, null, k)) * 100) / 100));
}

/* 用给定 attrs 克隆算晋升 S（不改动原 state） */
function Swith(attrs) {
  var fake = { attrs: attrs, lv: 3, perf: { score: 60 },
    post: { band: 'county', kind: 'deputy', core: 0.7, circle: 0.5 },
    date: { y: 5, m: 1 }, reviewRisk: 0, postHis: [], fame: null };
  try { return PR.S(fake).S; } catch (e) { return null; }
}

console.log('=== 档案读点 vs attrs 量化（360月/30年，每12月采样）===');
var seeds = [2026, 777];
seeds.forEach(function (seed) {
  var o = fresh(seed), s = o.s, base = o.base;
  console.log('\n--- seed ' + seed + ' | base ' + JSON.stringify(base) + ' ---');
  console.log('月  ' + KEYS.map(function (k) {
    return k + '(档案/attrs/终身)';
  }).join('  ') + '  S(档案/attrs)');
  var ticks = [12, 36, 60, 120, 180, 240, 300, 360];
  var mi = 1;
  for (var i = 1; i <= 360; i++) {
    try { E.nextMonth(s); } catch (e) { console.log('  nextMonth err@' + i + ': ' + e.message); break; }
    if (mi < ticks.length && i === ticks[mi - 1]) {
      var arc = {}, att = {};
      var cells = KEYS.map(function (k) {
        arc[k] = archive(s, base, k);
        att[k] = s.attrs[k];
        return k + '(' + arc[k] + '/' + (Math.round(att[k] * 10) / 10) + '/' + lifetime(s, base, k) + ')';
      }).join('  ');
      /* 晋升 S：用档案读数构造 attrs（risk 用档案，其余用档案） */
      var sArc = {}; KEYS.forEach(function (k) { sArc[k] = arc[k]; });
      var sAtt = {}; KEYS.forEach(function (k) { sAtt[k] = att[k]; });
      var sa = Swith(sArc), st = Swith(sAtt);
      console.log(String(i).padStart(3) + ' ' + cells + '  ' +
        (sa == null ? '?' : sa.toFixed(3)) + '/' + (st == null ? '?' : st.toFixed(3)));
      mi++;
    }
  }
});

/* 汇总：多局终点档案读数的量纲与 S 偏差 */
console.log('\n=== 汇总：10局终点(120月)档案读数量纲 + S 偏差 ===');
var sum = { n: 0, sAbs: 0, sMax: 0, outRange: 0, vals: {} };
KEYS.forEach(function (k) { sum.vals[k] = []; });
for (var sd = 1; sd <= 10; sd++) {
  var oo = fresh(sd * 137), ss = oo.s, bb = oo.base;
 for (var m = 0; m < 120; m++) { try { E.nextMonth(ss); } catch (e) { break; } }
  var aa = {}, tt = {};
  KEYS.forEach(function (k) {
    aa[k] = archive(ss, bb, k); tt[k] = ss.attrs[k]; sum.vals[k].push(aa[k]);
    if (aa[k] < 0 || aa[k] > 100) sum.outRange++;
  });
  var sa2 = Swith(aa), st2 = Swith(tt);
  if (sa2 != null && st2 != null) {
    sum.sAbs += Math.abs(sa2 - st2); sum.sMax = Math.max(sum.sMax, Math.abs(sa2 - st2)); sum.n++;
  }
}
KEYS.forEach(function (k) {
  var v = sum.vals[k];
  console.log('  ' + k + ' 档案读数范围 [' + Math.min.apply(null, v).toFixed(1) + ', ' +
    Math.max.apply(null, v).toFixed(1) + ']');
});
console.log('  S 平均绝对偏差 ' + (sum.sAbs / sum.n).toFixed(4) + '，最大 ' + sum.sMax.toFixed(4));
console.log('  档案读数越界(0-100外) ' + sum.outRange + ' 次');
console.log('\n（本探针只读，不改任何代码）');
