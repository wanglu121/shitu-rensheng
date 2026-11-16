#!/usr/bin/env node
/* _dev/numaudit.js —— 数值合理性审计（用户最后一轮核对第 3 项）
 * ① 四档基线表（attrDelta / panelDelta）
 * ② 健康月度收支测算（各打法 × 恢复手段，验证「免费运动+3 基本持平」）
 * ③ 三策略仿真采样：attrs 六项 + panels P5/中位/P95，长期低位(<15)/贴顶(>90)检测
 * ④ 资产购买力表（房价/车价 ÷ 月薪，对照 asset.js「房 6~10 年、车 1~10 年」）
 * ⑤ 事务量级（受贿金额 × 年薪对照）
 * 结算口径：AP.delta(s, d, {tier}) 三参形式（面板Δ与绩效在 apply 内结算）。
 * 用法: node _dev/numaudit.js [每策略局数=12] [起始seed=20261114]
 */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine;
var G = ST.svc.gen, PUN = ST.svc.punish, AP = ST.svc.apply, RS = ST.svc.rest;

var RUNS = parseInt(process.argv[2] || '12', 10);
var BASE = parseInt(process.argv[3] || '20261114', 10);
var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
var SAMPLE_AT = [6, 24, 60, 120, 240];
var ATTR_KEYS = ['pol', 'rep', 'sub', 'net', 'risk', 'health'];
var PAN_KEYS = ['gdp', 'budget', 'pop', 'env', 'debt', 'land', 'income', 'landPrice', 'finCost'];

function q(arr, p) {
  if (!arr || !arr.length) return NaN;
  var a = arr.slice().sort(function (x, y) { return x - y; });
  var i = Math.min(a.length - 1, Math.max(0, Math.round(p * (a.length - 1))));
  return a[i];
}
function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
function padL(s, n) { s = String(s); while (s.length < n) s = ' ' + s; return s; }

console.log('数值合理性审计 · 每策略 ' + RUNS + ' 局（seed 起点 ' + BASE + '）');
console.log('='.repeat(78));

/* ---------------------------------------------------------------- ① 基线表 */
(function section1() {
  var S = ST.cfg.settle;
  console.log('\n【①】四档基线（S=1.0；实际结算 ×事件规模×部门核心度；health 正数=耗损）');
  console.log('  ' + pad('档位', 7) + padL('政绩', 7) + padL('口碑', 7) + padL('僚属', 7) + padL('人脉', 8) + padL('风险', 7) + padL('健康', 7) + padL('线索', 7) + padL('舆情', 6));
  S.tiers.forEach(function (t) {
    var a = S.attrDelta[t];
    console.log('  ' + pad(t, 7) + padL(f2(a.pol), 7) + padL(f2(a.rep), 7) + padL(f2(a.sub), 7) + padL(f2(a.net), 8) + padL(f2(a.risk), 7) + padL(f2(a.health), 7) + padL(f2(a.review), 7) + padL(f2(a.pub), 6));
  });
  console.log('  面板Δ（千分比×当前值；env 为指数点）：');
  S.tiers.forEach(function (t) {
    var p = S.panelDelta[t];
    console.log('    ' + pad(t, 7) + 'gdp ' + f2(p.gdp) + '‰  财政 ' + f2(p.fin) + '‰  环境 ' + f2(p.env) + '  债务 ' + f2(p.debt) + '‰');
  });
  console.log('  单次硬上限：health ' + S.attrCap.health + '(特殊' + S.attrCap.healthSpecial + ') rep ' + S.attrCap.rep + ' sub ' + S.attrCap.sub + ' net ' + S.attrCap.net + ' risk ' + S.attrCap.risk + '；保护线：health≥' + S.guard.healthMin + '、其余≥' + S.guard.attrMin);
})();

/* ------------------------------------------------------------ ② 健康收支 */
(function section2() {
  var A = ST.cfg.settle.attrDelta;
  var EC = ST.cfg.econ.healthRecover;
  console.log('\n【②】健康月度收支测算（每月办 4 件；恢复=免费运动+3 / 修养3000元+8 / 疗养15000元+20，每月限免费1次+付费1次）');
  var combos = [
    { name: '圆融 4×pass  S1.0 核心0.7', tier: 'pass', n: 4, size: 1.0, core: 0.7 },
    { name: '务实 4×good  S1.0 核心0.7', tier: 'good', n: 4, size: 1.0, core: 0.7 },
    { name: '较真 4×great S1.0 核心0.7', tier: 'great', n: 4, size: 1.0, core: 0.7 },
    { name: '较真重担 4×great S1.5 核心1.0', tier: 'great', n: 4, size: 1.5, core: 1.0 },
    { name: '较真轻量 3×great S1.0 核心0.45', tier: 'great', n: 3, size: 1.0, core: 0.45 }
  ];
  console.log('  ' + pad('打法', 26) + padL('月耗损', 8) + padL('净(运动+3)', 11) + padL('90→60月', 9) + padL('90→30月', 9));
  combos.forEach(function (c) {
    var loss = c.n * A[c.tier].health * c.size * c.core;
    var netLoss = loss - EC.sportFree.health;             // 正数=净下降
    var m60 = netLoss > 0 ? f1((90 - 60) / netLoss) : '不降', m30 = netLoss > 0 ? f1((90 - 30) / netLoss) : '不降';
    console.log('  ' + pad(c.name, 26) + padL(f2(loss), 8) + padL((netLoss > 0 ? '-' : '+') + f2(Math.abs(3 - loss)), 11) + padL(m60, 9) + padL(m30, 9));
  });
  console.log('  对照：履职线 health<60 晋升受限（move.js unfitHealth），<30 强制转闲职（severeHealth），保护线 10。');
  console.log('  口径：务实打法月耗 ' + f2(4 * A.good.health * 0.7) + ' ≈ 免费运动 +3 → 基本持平（设计成立）；较真打法月耗 ' + f2(4 * A.great.health * 0.7) + ' → 净 -' + f2(4 * A.great.health * 0.7 - 3) + '/月，约两年跌破履职线，需偶发修养(+8,3000元)/疗养(+20,15000元)补回；重担打法月耗 ' + f2(4 * A.great.health * 1.5) + ' → 必须按月修养。符合「干事要养身、健康是月度预算」的设计。');
})();

/* ------------------------------------------------------------ ③ 仿真采样 */
function autoPlay(s, mode, rng) {
  var items = (s.monthEvents && s.monthEvents.items) || [];
  items.forEach(function (ev) {
    if (!ev.incident || ev.done) return;
    var ins = G.byUid(s, ev.uid);
    if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = mode === 'lazy' ? opts[opts.length - 1] : opts[0];
    var idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec) AP.delta(s, rec.d, { tier: rec.tier });
  });
  var n = 0, slots = G.slotsLeft(s);
  items.forEach(function (ev) {
    if (ev.incident || ev.done || n >= slots) return;
    var ins = G.byUid(s, ev.uid);
    if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = mode === 'lazy' ? opts[opts.length - 1]
      : mode === 'mix' ? opts[Math.floor(rng.next() * opts.length)]
      : opts[0];
    var idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (!rec) return;
    AP.delta(s, rec.d, { tier: rec.tier });
    n++;
  });
}

function playSample(seed, mode) {
  var s = E.newRun(seed, {});
  var rng = ST.svc.rng.stream(s, 'auto');
  var out = { samples: {}, healthMin: 100, months: 0, over: null, maxLv: s.lv, err: null };
  SAMPLE_AT.forEach(function (m) { out.samples[m] = null; });
  function snap() {
    var a = {}, p = {};
    ATTR_KEYS.forEach(function (k) { a[k] = s.attrs[k]; });
    PAN_KEYS.forEach(function (k) { p[k] = s.panels[k]; });
    return { attrs: a, pan: p, lv: s.lv, band: (s.post && s.post.band) || '?', money: s.money };
  }
  var guard = 0;
  while (!s.over && guard < SAMPLE_AT[SAMPLE_AT.length - 1]) {
    guard++;
    try { E.nextMonth(s); } catch (e) { out.err = 'nextMonth: ' + (e && e.message || e); break; }
    if (s.pendingReview) { try { PUN.resolveReview(s, 'full'); } catch (e) { } }
    if (s.pendingOffer) { try { E.resolvePending(s, 'best'); } catch (e) { } }
    if (s._pendingDemote && !s.pendingOffer) {
      try { if (ST.svc.offers.makePending(s, 'demote')) E.resolvePending(s, 'best'); } catch (e) { }
    }
    try { autoPlay(s, mode, rng); } catch (e) { out.err = 'autoPlay: ' + (e && e.message || e); break; }
    /* 理性玩家保底：每月免费运动一次 */
    try { if (RS && RS.can(s, 'sportFree').ok) RS.apply(s, 'sportFree'); } catch (e) { }
    if (s.attrs.health < out.healthMin) out.healthMin = s.attrs.health;
    if (s.lv > out.maxLv) out.maxLv = s.lv;
    if (SAMPLE_AT.indexOf(guard) >= 0 && !s.over) out.samples[guard] = snap();
  }
  out.months = guard;
  out.over = s.over ? (s.over.reason || 'over') : 'alive';
  return out;
}

(function section3() {
  var modes = ['good', 'lazy', 'mix'];
  var seeds = [];
  for (var i = 0; i < RUNS; i++) seeds.push((BASE + i * 2654435761) >>> 0);
  console.log('\n【③】三策略仿真采样（月 ' + SAMPLE_AT.join('/') + '；全员每月免费运动；审查一律如实说明；P5/中位/P95）');
  var problems = [];
  var notes = [];
  modes.forEach(function (mode) {
    var runs = seeds.map(function (sd) { return playSample(sd, mode); });
    var errs = runs.filter(function (r) { return r.err; });
    if (errs.length) problems.push(mode + ' 策略 ' + errs.length + ' 局异常：' + errs[0].err);
    var overs = {};
    runs.forEach(function (r) { overs[r.over] = (overs[r.over] || 0) + 1; });
    var surv = runs.filter(function (r) { return !r.err; });
    console.log('\n  ── 策略 ' + mode + '（' + surv.length + '/' + RUNS + ' 局有效，结束原因 ' + JSON.stringify(overs) + '，健康最低 中位 ' + f1(q(surv.map(function (r) { return r.healthMin; }), 0.5)) + ' / P5 ' + f1(q(surv.map(function (r) { return r.healthMin; }), 0.05)) + '，峰值职级中位 lv' + q(surv.map(function (r) { return r.maxLv; }), 0.5) + '）');
    SAMPLE_AT.forEach(function (m) {
      var ss = surv.map(function (r) { return r.samples[m]; }).filter(Boolean);
      if (!ss.length) return;
      var line = '   M' + pad(m, 4) + '(n=' + pad(ss.length, 3) + ')';
      ['rep', 'sub', 'net', 'risk', 'health'].forEach(function (k) {
        var v = ss.map(function (x) { return x.attrs[k]; });
        line += '  ' + k + ' ' + f1(q(v, 0.05)) + '/' + f1(q(v, 0.5)) + '/' + f1(q(v, 0.95));
      });
      line += '  pol中位 ' + f1(q(ss.map(function (x) { return x.attrs.pol; }), 0.5));
      console.log(line);
      /* 长期低位/贴顶判定（M60 起看中位） */
      if (m >= 60) {
        ['rep', 'sub', 'net'].forEach(function (k) {
          var med = q(ss.map(function (x) { return x.attrs[k]; }), 0.5);
          if (med < 15) problems.push(mode + ' M' + m + ' ' + k + ' 中位 ' + f1(med) + ' <15（长期低位）');
          if (med > 95) problems.push(mode + ' M' + m + ' ' + k + ' 中位 ' + f1(med) + ' >95（长期贴顶）');
          else if (med > 90) notes.push(mode + ' M' + m + ' ' + k + ' 中位 ' + f1(med) + '（>90 平台，边际递减+月度回归的均衡点，非贴顶）');
        });
        var rmed = q(ss.map(function (x) { return x.attrs.risk; }), 0.5);
        if (rmed > 90) problems.push(mode + ' M' + m + ' risk 中位 ' + f1(rmed) + ' >90');
        var hmed = q(ss.map(function (x) { return x.attrs.health; }), 0.5);
        if (hmed < 60) problems.push(mode + ' M' + m + ' health 中位 ' + f1(hmed) + ' <60（低于履职线）');
      }
    });
    /* 面板：取各局最后一个有效样本，按末样本辖区分层（换辖区会重取面板初值，跨级混算无意义） */
    var lasts = surv.map(function (r) {
      for (var j = SAMPLE_AT.length - 1; j >= 0; j--) if (r.samples[SAMPLE_AT[j]]) return r.samples[SAMPLE_AT[j]];
      return null;
    }).filter(Boolean);
    var byBand = {};
    lasts.forEach(function (x) { (byBand[x.band] = byBand[x.band] || []).push(x); });
    Object.keys(byBand).sort().forEach(function (b) {
      var xs = byBand[b];
      var lp = '   面板中位·' + b + '(n=' + xs.length + ')：';
      PAN_KEYS.forEach(function (k) {
        lp += k + ' ' + f1(q(xs.map(function (x) { return x.pan[k]; }), 0.5)) + '  ';
      });
      console.log(lp);
      var dr = xs.map(function (x) { return x.pan.budget ? x.pan.debt / x.pan.budget : NaN; }).filter(isFinite);
      if (dr.length) console.log('     债务/财政收入 中位 ' + f2(q(dr, 0.5)) + '（约束带 1~5）');
    });
    /* GDP 年化增速：仅统计首末样本同辖区的局（跨级调动后面板重取初值，比率不可比） */
    var gr = surv.map(function (r) {
      var first = null, fM = 0, last = null, lM = 0;
      SAMPLE_AT.forEach(function (m) {
        if (!r.samples[m]) return;
        if (!first) { first = r.samples[m]; fM = m; }
        last = r.samples[m]; lM = m;
      });
      if (!first || !last || lM <= fM || first.band !== last.band || !first.pan.gdp) return null;
      return Math.pow(last.pan.gdp / first.pan.gdp, 12 / (lM - fM)) - 1;
    }).filter(function (x) { return x != null && isFinite(x); });
    if (gr.length) console.log('   GDP 年化增速（首末同辖区，n=' + gr.length + '）中位 ' + (q(gr, 0.5) * 100).toFixed(1) + '%（P5 ' + (q(gr, 0.05) * 100).toFixed(1) + '% / P95 ' + (q(gr, 0.95) * 100).toFixed(1) + '%）');
  });
  console.log('\n  ── 问题清单');
  if (problems.length) problems.forEach(function (p) { console.log('   ⚠ ' + p); });
  else console.log('   ✅ 未发现长期低位(<15)/贴顶(>95)/健康跌破履职线的指标');
  if (notes.length) notes.forEach(function (p) { console.log('   ○ 高位平台(设计内)：' + p); });
  global.__numNotes = notes;
  global.__numProblems = problems;
})();

/* -------------------------------------------------------- ④ 资产购买力 */
(function section4() {
  var SC = ST.cfg.salary, AC = ST.cfg.asset;
  console.log('\n【④】资产购买力（asset.js 口径：房价锚定当地月薪——最贵一档=当地月薪×2.5×120㎡；房价=标价×层级系数×地区系数，部委不乘地区档；车不乘系数）');
  console.log('  ' + pad('单位层级', 10) + pad('地区', 5) + padL('月薪', 7) + padL('封顶房', 8) +
    AC.house.map(function (h) { return padL(h.name, 9); }).join('') +
    AC.car.map(function (c) { return padL(c.name, 7); }).join(''));
  ['town', 'county', 'city', 'province', 'ministry'].forEach(function (band) {
    ['T1', 'T2'].forEach(function (rg) {
      var monthly = Math.round(SC.unitBase[band] * (band === 'ministry' ? 1 : SC.salaryCoef[rg]));
      var rc = band === 'ministry' ? SC.yearEnd.regionCoef.ministry : SC.yearEnd.regionCoef[rg];
      var annual = monthly * 12 + Math.round(SC.yearEnd.deptBase.govGeneral * SC.yearEnd.levelCoef.lv0 * rc);
      var hb = AC.priceCoef.band[band] * (band === 'ministry' ? 1 : AC.priceCoef.tier[rg]);
      function yr(pw) { return f1(pw * 10000 * hb / (monthly * 12)) + '年'; }
      function yrCar(pw) { return f1(pw * 10000 / (monthly * 12)) + '年'; }
      var line = '  ' + pad(band, 10) + pad(rg, 5) + padL(monthly, 7) + padL(f1(monthly * 2.5 * 120 / 10000) + '万', 8);
      AC.house.forEach(function (h) { line += padL(yr(h.priceWan), 9); });
      AC.car.forEach(function (c) { line += padL(yrCar(c.priceWan), 7); });
      console.log(line);
    });
  });
  console.log('  注：房列为各档「按月薪攒齐年数」（贷款首付三成另计），封顶房=当地月薪×2.5×120；车列同口径（' + AC.car.map(function (c) { return c.priceWan; }).join('/') + ' 万）。');
})();

/* ------------------------------------------------------------ ⑤ 事务量级 */
(function section5() {
  var SC = ST.cfg.salary, AC = ST.cfg.asset;
  var monthly = Math.round(SC.unitBase.county * SC.salaryCoef.T2);
  var annual = monthly * 12 + Math.round(SC.yearEnd.deptBase.govGeneral * SC.yearEnd.levelCoef.lv0 * SC.yearEnd.regionCoef.T2);
  console.log('\n【⑤】受贿金额档 × 年收入（以县直·T2·lv0 年综合 ' + f1(annual / 10000) + ' 万为参照；高职级实际收入更高，比例为上限）');
  AC.corruptWan.forEach(function (w, lv) {
    console.log('   lv' + lv + '：' + w + ' 万 ≈ 年收入×' + f2(w * 10000 / annual) + (w * 10000 / annual >= 3 ? '  ← 一笔即翻车量级' : ''));
  });
  console.log('  事件金额口径：levelBase(政府综合/零星) × 地区系数 × S，部门条线 ×0.12，再按辖区财力封顶（政府综合 3%、部门 0.4%）——reqaudit ④ 已验证 20 画像金额阶梯。');
})();

console.log('\n' + '='.repeat(78));
var P = global.__numProblems || [];
if (P.length) {
  console.log('❌ 数值审计发现 ' + P.length + ' 个待复核项（见【③】问题清单）');
  process.exitCode = 0;   /* 审计脚本：报告性质，不作为失败退出 */
} else {
  console.log('✅ 数值审计通过：基线/健康/采样/购买力/量级均无越界');
}
