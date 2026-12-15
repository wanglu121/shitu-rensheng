/* ============================================================================
 * _dev/subregresstest.js —— 僚属(sub)「只降」缺陷修复的确定性回归测试
 * ----------------------------------------------------------------------------
 * 起因：engine.js 月度回归目标原为 50，开局 sub≈60 被持续往 50 拽，
 *       越好好办事(pass/good) 僚属越跌，与「升职须选 good/great」冲突。
 *       修复：中性目标抬到 60（engine.js 的 E.NEUTRAL_ATTR）。
 *
 * 本测试直接读取 engine 暴露的 NEUTRAL_ATTR（验证真实配置），并复用真实
 * 数值函数（inst.optDelta + apply.delta）仿真，断言：
 *   ① 回归目标常量 === 60
 *   ② 从 sub=60 起，全 pass 打法 36 个月后 sub >= 60（不再只降）
 *   ③ 全 good 低于 pass（折中推进以僚属换政绩，取舍仍在）
 *   ④ 第四波矩阵切换后：great（核实）与 pass 的僚属差距缩小（倒挂修复），
 *     较真的代价改记审查线索累计；poor（抢推）的代价改记冒进险情事件，
 *     两者都不再靠僚属损失表达。
 * 固定种子、有限局数，10 秒内完成。
 *
 * 用法：node _dev/subregresstest.js
 * ========================================================================== */
'use strict';
process.env.NODE_ENV = 'test';
var fs = require('fs'), path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;

/* ---- 加载真实 L0~L5 配置（同 _probe_sub.js 顺序）---- */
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
  console.error('加载失败，ST 服务未就绪。loadFail=', loadFail);
  process.exit(2);
}
if (loadFail.length) console.log('[warn] 加载异常 ' + loadFail.length + ' 个:\n  ' + loadFail.slice(0, 6).join('\n  '));

var T = ST.svc.inst, AP = ST.svc.apply;
var NEUTRAL = ST.rt.engine.NEUTRAL_ATTR;
var MONTHS = 36, PER_MONTH = 3;
var SEEDS = [20261116, 20261117, 20261118, 20261119, 20261120];

/* ---- 断言器 ---- */
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name + (extra ? ' （' + extra + '）' : '')); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}

/* ---- 与探针一致的确定性仿真核心 ---- */
function makeRng(seed) { var x = seed >>> 0; return function () { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
function makeState(seed) {
  var s = ST.model.create(seed);
  s.seed = seed;
  /* 关键：从 sub=60 起（开局水平），验证不再被拽向旧中性值 50 */
  s.attrs = { pol: 0, rep: 55, sub: 60, net: 30, health: 90, risk: 12 };
  s.post = s.post || {}; s.post.core = 0.645; s.post.band = 'county'; s.post.kind = 'staff';
  s.pay = s.pay || {}; s.pay.region = 'T2';
  s.panels = s.panels || {};
  ['gdp', 'budget', 'env', 'debt', 'pop', 'land', 'income'].forEach(function (k) { if (typeof s.panels[k] !== 'number') s.panels[k] = 60; });
  s.date = s.date || { y: 2026, m: 1 };
  s._flash = { attr: {}, panel: {} };
  s.reviewRisk = 0;
  if (ST.svc.perf && ST.svc.perf.resetYear) ST.svc.perf.resetYear(s);
  return s;
}
var POOL = (ST.content.templates || []).filter(function (t) { return t.opts && t.opts.length >= 4; });

/* 单一策略跑 MONTHS 月，返回末月 sub；stat 传入时累计审查线索与冒进事件 */
function sim(tier, seed, stat) {
  var rnd = makeRng(seed ^ 0x9e3779b9);
  var s = makeState(seed);
  for (var mo = 0; mo < MONTHS; mo++) {
    /* 月度回归：直接读取 engine 暴露的 NEUTRAL_ATTR（真实配置） */
    ['rep', 'sub', 'net'].forEach(function (k) {
      var v = s.attrs[k];
      if (typeof v === 'number') s.attrs[k] = Math.round((v + (NEUTRAL - v) * 0.02) * 10) / 10;
    });
    /* 每月办 PER_MONTH 件真实模板事件 */
    for (var j = 0; j < PER_MONTH; j++) {
      var tpl = POOL[Math.floor(rnd() * POOL.length)];
      var size = 0.5 + rnd() * 1.0;
      var d = T.optDelta(s, tier, size, {}, tpl);
      if (stat) {
        stat.n++;
        stat.review += d.review || 0;
        if (d.riskyEvent) stat.risky++;
      }
      AP.delta(s, d, { tier: tier });
    }
  }
  return s.attrs.sub;
}
/* 单档位跑全部种子：返回末月 sub 均值与审查线索/冒进事件累计 */
function runTier(tier) {
  var stat = { review: 0, risky: 0, n: 0 };
  var sum = 0;
  SEEDS.forEach(function (sd) { sum += sim(tier, sd, stat); });
  stat.sub = sum / SEEDS.length;
  return stat;
}

/* ================= 测试 ================= */
console.log('===== 僚属回归修复确定性测试 (sub 从 60 起, ' + MONTHS + ' 月) =====');
console.log('engine 暴露的中性目标 NEUTRAL_ATTR = ' + NEUTRAL);

ok(NEUTRAL === 60, '回归目标常量为 60', String(NEUTRAL));
ok(POOL.length > 0, '事件模板池非空', String(POOL.length));

var passR = runTier('pass'), goodR = runTier('good'), greatR = runTier('great'), poorR = runTier('poor');
var passEnd = passR.sub, goodEnd = goodR.sub, greatEnd = greatR.sub, poorEnd = poorR.sub;
console.log('36 月末 sub 均值: pass=' + passEnd.toFixed(2) + ' good=' + goodEnd.toFixed(2) +
            ' great=' + greatEnd.toFixed(2) + ' poor=' + poorEnd.toFixed(2));
console.log('审查线索累计: pass=' + passR.review.toFixed(0) + ' great=' + greatR.review.toFixed(0) +
            ' poor=' + poorR.review.toFixed(0) + '；冒进事件: poor ' + poorR.risky + '/' + poorR.n);

ok(passEnd >= 60, '全 pass 36 月 sub >= 60（不再只降）', passEnd.toFixed(2));
ok(goodEnd >= 60, '全 good 36 月 sub >= 60（升职打法不再跌）', goodEnd.toFixed(2));
ok(goodEnd < passEnd, '全 good 低于 pass（折中推进以僚属换政绩，取舍仍在）',
   goodEnd.toFixed(2) + ' < ' + passEnd.toFixed(2));
/* 第四波口径：great（核实）不再压僚属——倒挂修复，较真的代价改记「白核一月」；
 * poor（抢推）的代价改记暴露与险情事件，不再靠僚属损失表达。 */
ok(Math.abs(greatEnd - passEnd) < 10, '全 great 与 pass 的僚属差距缩小（倒挂修复，取舍移出僚属）',
   '|' + greatEnd.toFixed(2) + ' - ' + passEnd.toFixed(2) + '| < 10');
/* 2026-12-13 用户裁定：白核（核实没问题）不是不作为，不记审查苗头——
 * great 的审查线索不再高于 pass；政绩随决定类型照常入账。 */
ok(greatR.review <= passR.review, '全 great 的审查线索不高于 pass（白核不记苗头）',
   greatR.review.toFixed(0) + ' <= ' + passR.review.toFixed(0));
ok(Math.abs(poorEnd - passEnd) < 10, '全 poor 与 pass 的僚属差距缩小（糊弄代价移出僚属）',
   '|' + poorEnd.toFixed(2) + ' - ' + passEnd.toFixed(2) + '| < 10');
ok(poorR.risky / poorR.n > 0.3, '全 poor 的冒进险情事件比例可观（糊弄代价改记暴露/险情）',
   (poorR.risky / poorR.n * 100).toFixed(1) + '%');
ok(poorR.review > passR.review, '全 poor 的审查线索累计高于 pass', 
   poorR.review.toFixed(0) + ' > ' + passR.review.toFixed(0));

console.log('\nsubregresstest: ' + pass + ' PASS / ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
