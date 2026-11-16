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
 *   ③ 全 great 打法 36 个月后 sub 明显低于 pass（保留「较真得罪人」取舍）
 *   ④ 全 poor 打法仍显著低于 pass（保留「糊弄没人跟」取舍）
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

/* 单一策略跑 MONTHS 月，返回末月 sub */
function sim(tier, seed) {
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
      AP.delta(s, d, { tier: tier });
    }
  }
  return s.attrs.sub;
}
function avg(tier) {
  var sum = 0;
  SEEDS.forEach(function (sd) { sum += sim(tier, sd); });
  return sum / SEEDS.length;
}

/* ================= 测试 ================= */
console.log('===== 僚属回归修复确定性测试 (sub 从 60 起, ' + MONTHS + ' 月) =====');
console.log('engine 暴露的中性目标 NEUTRAL_ATTR = ' + NEUTRAL);

ok(NEUTRAL === 60, '回归目标常量为 60', String(NEUTRAL));
ok(POOL.length > 0, '事件模板池非空', String(POOL.length));

var passEnd = avg('pass'), goodEnd = avg('good'), greatEnd = avg('great'), poorEnd = avg('poor');
console.log('36 月末 sub 均值: pass=' + passEnd.toFixed(2) + ' good=' + goodEnd.toFixed(2) +
            ' great=' + greatEnd.toFixed(2) + ' poor=' + poorEnd.toFixed(2));

ok(passEnd >= 60, '全 pass 36 月 sub >= 60（不再只降）', passEnd.toFixed(2));
ok(goodEnd >= 60, '全 good 36 月 sub >= 60（升职打法不再跌）', goodEnd.toFixed(2));
ok(greatEnd < passEnd - 10, '全 great 明显低于 pass（保留较真取舍，差 >= 10）',
   greatEnd.toFixed(2) + ' < ' + (passEnd - 10).toFixed(2));
ok(poorEnd < passEnd - 10, '全 poor 明显低于 pass（保留糊弄取舍，差 >= 10）',
   poorEnd.toFixed(2) + ' < ' + (passEnd - 10).toFixed(2));

console.log('\nsubregresstest: ' + pass + ' PASS / ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
