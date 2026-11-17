/* ============================================================================
 * _dev/_probe_sub.js —— 僚属(sub) 数值系统诊断仿真（快速数值版）
 * ----------------------------------------------------------------------------
 * 按 index.html 顺序加载真实 L0~L5 配置，直接调用真实数值函数
 *   ST.svc.inst.optDelta + ST.svc.apply.delta + engine 的月度回归公式，
 * 绕开耗时的事件文本生成，模拟 200 局 × 240 月 × 多策略，
 * 统计 s.attrs.sub 的分布、每月变化，分解「回归 delta / 事件 delta」。
 *
 * 用法：node _dev/_probe_sub.js [runs=200] [months=240] [donePerMonth=3]
 * ----------------------------------------------------------------------------
 */
'use strict';
process.env.NODE_ENV = 'test';
var fs = require('fs');
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;

/* ---- 1. 加载真实配置 ---- */
var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
var srcs = [];
html.replace(/<script[^>]*src=["']([^"']+)["']/g, function (m, s) { srcs.push(s); return m; });
srcs = srcs.filter(function (s) {
  return s.indexOf('boot.js') < 0 && s.indexOf('L4-view') < 0 && s.indexOf('platform/') < 0;
});
var loadFail = [];
srcs.forEach(function (s) {
  try { require(path.join(ROOT, s)); } catch (e) { loadFail.push(s + ' :: ' + e.message); }
});
var ST = global.ST;
if (!ST || !ST.svc || !ST.svc.inst || !ST.svc.apply) {
  console.error('加载失败，ST 服务未就绪。loadFail=', loadFail); process.exit(1);
}
if (loadFail.length) console.log('[warn] 加载异常 ' + loadFail.length + ' 个:\n  ' + loadFail.slice(0, 6).join('\n  '));

var RUNS = +(process.argv[2] || 200);
var MONTHS = +(process.argv[3] || 240);
var DONE = +(process.argv[4] || 3);
var T = ST.svc.inst, AP = ST.svc.apply;

/* ---- 2. 模板层统计 ---- */
function analyzeTemplates() {
  var cnt = { poor: 0, pass: 0, good: 0, great: 0, other: 0 };
  var chainSub = [], chainTpls = 0, optTotal = 0, tplWith4 = 0;
  (ST.content.templates || []).forEach(function (t) {
    var groups = [];
    if (t.opts && t.opts.length) groups.push(t.opts);
    if (t.variants) Object.keys(t.variants).forEach(function (k) {
      if (t.variants[k] && t.variants[k].opts && t.variants[k].opts.length) groups.push(t.variants[k].opts);
    });
    groups.forEach(function (opts) {
      if (opts.length === 4) tplWith4++;
      opts.forEach(function (o) {
        optTotal++;
        if (cnt[o.tier] !== undefined) cnt[o.tier]++; else cnt.other++;
      });
    });
    if (t.chainDelta) {
      chainTpls++;
      ['poor', 'pass', 'good', 'great'].forEach(function (tier) {
        var cd = t.chainDelta[tier];
        if (cd && typeof cd.sub === 'number') chainSub.push(t.id + '/' + tier + '=' + cd.sub);
      });
    }
  });
  var pct = function (n) { return optTotal ? (100 * n / optTotal).toFixed(1) + '%' : '-'; };
  console.log('===== 模板层统计 =====');
  console.log('模板总数=' + (ST.content.templates || []).length + '，四档齐全 opts 组=' + tplWith4 + '，选项总数=' + optTotal);
  console.log('opts tier: poor=' + cnt.poor + '(' + pct(cnt.poor) + ') pass=' + cnt.pass + '(' + pct(cnt.pass) +
              ') good=' + cnt.good + '(' + pct(cnt.good) + ') great=' + cnt.great + '(' + pct(cnt.great) + ')');
  console.log('chainDelta 模板数=' + chainTpls + '，显式写 sub 的档位数=' + chainSub.length + '：' + chainSub.join(', '));
}

/* ---- 3. 公式常量 ---- */
function analytic() {
  var ATTR = ST.cfg.settle.attrDelta;
  console.log('\n===== 公式常量（真实配置） =====');
  console.log('ATTR.sub: poor=' + ATTR.poor.sub + ' pass=' + ATTR.pass.sub + ' good=' + ATTR.good.sub + ' great=' + ATTR.great.sub);
  console.log('coreCoef(engine.pickCore): 1.00×25% 0.70×35% 0.45×28% 0.20×12% → 期望 0.645；下限 0.20');
  console.log('cap.sub=±' + ST.cfg.settle.attrCap.sub + '，保护线 min=' + ST.cfg.settle.guard.attrMin);
  console.log('apply 边际递减: 正×(1-cur/100)，负×max(0.15,cur/100)；engine 月回归: +0.02×(50-cur)');
  console.log('绩效档位分(score.perf.tierScore): ' + JSON.stringify(ST.cfg.score.perf.tierScore) + '，全 pass 年度绩效=60（合格档，不被劝退）');
  // 稳态解析：x = 稳态sub；每月 3 件 pass 增量 ≈ DONE*A*E[size*core]*(1-x/100)，回归 = 0.02*(50-x)
  var E = 1.0 * 0.645;
  ['pass', 'good', 'great'].forEach(function (tier) {
    var A = ATTR[tier].sub;
    // 解 DONE*A*E*(1-x/100) + 0.02*(50-x) = 0  →  x = (DONE*A*E + 1) / (DONE*A*E/100 + 0.02)
    var k = DONE * A * E;
    var x = (k + 1) / (k / 100 + 0.02);
    console.log('  稳态解析 全' + tier + ': 事件/月≈' + k.toFixed(2) + '× (1-x/100)，解得稳态 sub≈' + x.toFixed(1));
  });
}

/* ---- 4. 快速仿真核心（真实数值函数） ---- */
function makeRng(seed) { var x = seed >>> 0; return function () { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
function pickTier(mode, rnd) {
  if (mode === 'poor' || mode === 'pass' || mode === 'good' || mode === 'great') return mode;
  if (mode === 'uniform') return ['poor', 'pass', 'good', 'great'][Math.floor(rnd() * 4)];
  if (mode === 'mix') return ['pass', 'good', 'great'][Math.floor(rnd() * 3)]; // 普通玩家：不主动选 poor
  return 'pass';
}
function makeState(seed, core) {
  var s = ST.model.create(seed);
  s.seed = seed;
  s.attrs = { pol: 0, rep: 55, sub: 50, net: 30, health: 90, risk: 12 };
  s.post = s.post || {}; s.post.core = core; s.post.band = 'county'; s.post.kind = 'staff';
  s.pay = s.pay || {}; s.pay.region = 'T2';
  s.panels = s.panels || {};
  ['gdp', 'budget', 'env', 'debt', 'pop', 'land', 'income'].forEach(function (k) { if (typeof s.panels[k] !== 'number') s.panels[k] = 60; });
  s.date = s.date || { y: 2026, m: 1 };
  s._flash = { attr: {}, panel: {} };
  s.reviewRisk = 0;
  if (ST.svc.perf && ST.svc.perf.resetYear) ST.svc.perf.resetYear(s);
  return s;
}
function coreSample(rnd) { var r = rnd(); return r < 0.25 ? 1.00 : (r < 0.60 ? 0.70 : (r < 0.88 ? 0.45 : 0.20)); }

var POOL = (ST.content.templates || []).filter(function (t) { return t.opts && t.opts.length >= 4; });
function newStats() { return { runs: 0, months: 0, subSum: 0, subSq: 0, subMin: 1e9, subMax: -1e9,
  regSum: 0, evtSum: 0, down: 0, up: 0, flat: 0, final: [], sub30: 0, sub40: 0 }; }
function addSample(st, sub, reg, evt) {
  st.months++; st.subSum += sub; st.subSq += sub * sub;
  if (sub < st.subMin) st.subMin = sub; if (sub > st.subMax) st.subMax = sub;
  st.regSum += reg; st.evtSum += evt;
  var d = reg + evt;
  if (d < -1e-9) st.down++; else if (d > 1e-9) st.up++; else st.flat++;
  if (sub < 30) st.sub30++; if (sub < 40) st.sub40++;
}
function report(name, st) {
  var n = st.months || 1, mean = st.subSum / n;
  var sd = Math.sqrt(Math.max(0, st.subSq / n - mean * mean));
  var fin = st.final.slice().sort(function (a, b) { return a - b; });
  var q = function (p) { return fin.length ? fin[Math.min(fin.length - 1, Math.floor(fin.length * p))] : NaN; };
  console.log('\n--- 策略 ' + name + ' ---');
  console.log('  局=' + st.runs + ' 月=' + st.months + ' 全期sub均值=' + mean.toFixed(2) + ' sd=' + sd.toFixed(2) + ' 范围=[' + st.subMin.toFixed(1) + ',' + st.subMax.toFixed(1) + ']');
  console.log('  每月: 回归=' + (st.regSum / n).toFixed(4) + ' 事件=' + (st.evtSum / n).toFixed(4) + ' 净=' + ((st.regSum + st.evtSum) / n).toFixed(4));
  console.log('  月份方向: 降=' + (100 * st.down / n).toFixed(1) + '% 升=' + (100 * st.up / n).toFixed(1) + '% 平=' + (100 * st.flat / n).toFixed(1) + '%');
  console.log('  末月sub: min=' + q(0).toFixed(1) + ' p10=' + q(.1).toFixed(1) + ' 中位=' + q(.5).toFixed(1) + ' p90=' + q(.9).toFixed(1) + ' max=' + q(.999).toFixed(1) + ' | <40占比=' + (100 * st.sub40 / n).toFixed(1) + '%');
}

function run() {
  analyzeTemplates();
  analytic();
  console.log('\n===== 快速仿真 ' + RUNS + ' 局 × ' + MONTHS + ' 月 × 每月 ' + DONE + ' 件（初始sub=50）=====');
  var modes = ['poor', 'pass', 'good', 'great', 'mix', 'uniform'], stats = {};
  modes.forEach(function (m) { stats[m] = newStats(); });

  modes.forEach(function (mode) {
    for (var r = 0; r < RUNS; r++) {
      var seed = (20260001 + r * 7919) >>> 0, rnd = makeRng(seed ^ 0x9e3779b9);
      var s = makeState(seed, coreSample(rnd));
      stats[mode].runs++;
      for (var mo = 0; mo < MONTHS; mo++) {
        // 月度回归（engine.nextMonth 真实公式）
        var beforeReg = s.attrs.sub;
        ['rep', 'sub', 'net'].forEach(function (k) {
          var v = s.attrs[k]; if (typeof v === 'number') s.attrs[k] = Math.round((v + (50 - v) * 0.02) * 10) / 10;
        });
        var afterReg = s.attrs.sub, reg = afterReg - beforeReg;
        // 办 DONE 件：随机真实模板 + 真实 optDelta/apply.delta
        // 2026-11-18 修正：按档位选到具体选项，带上选项级 attr（oattr）——
        // 旧版漏传第 6 参，82 处得罪人/体恤标注没进仿真，结论失真。
        for (var j = 0; j < DONE; j++) {
          var tpl = POOL[Math.floor(rnd() * POOL.length)];
          var size = 0.5 + rnd() * 1.0;
          var tier = pickTier(mode, rnd);
          var cands = (tpl.opts || []).filter(function (o) { return o.tier === tier; });
          var o = cands.length ? cands[Math.floor(rnd() * cands.length)] : null;
          var d = T.optDelta(s, tier, size, (o && o.mods) || {}, tpl, o && o.attr);
          AP.delta(s, d, { tier: tier });
        }
        addSample(stats[mode], s.attrs.sub, reg, s.attrs.sub - afterReg);
      }
      stats[mode].final.push(s.attrs.sub);
    }
    report(mode, stats[mode]);
  });

  console.log('\n===== 结论表（每月净变化 = 回归 + 事件）=====');
  modes.forEach(function (m) {
    var st = stats[m], n = st.months || 1;
    console.log(m.padEnd(8) + ' 净=' + ((st.regSum + st.evtSum) / n).toFixed(4) +
                '  (回归 ' + (st.regSum / n).toFixed(4) + ' + 事件 ' + (st.evtSum / n).toFixed(4) + ')' +
                '  降月占比=' + (100 * st.down / n).toFixed(1) + '%');
  });
}
run();
