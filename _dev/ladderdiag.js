/* 阶梯可达性核查（用户 2026-11-09 提问：高职级晋升概率有没有降，
 * 省部级/国家级会不会形同虚设）。
 *
 * 统计口径：
 *   ① 到达率 —— 200 局里有多少局真正到过每一级（而不是终局级别）；
 *   ② 首次到达年龄 —— 看高职级是不是「还没爬到就退休了」；
 *   ③ 每级的考察次数/通过次数/平均 p —— 定位到底是年限、概率还是退休截断卡住；
 *   ④ 每级停留年数 —— 顺带看「十几年不动」是不是真的发生。
 *
 * 注意：这里不模拟玩家挑事件（全按同一档位选），只回答「结构上能不能到」。 */
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  return o || ev.opts[0];
}
/* 健康管理策略（2026-11-09 修订）：健康改成月度预算以后，只点免费运动是
 * 净亏损（+3 对 15~18 的耗损），必然跌破 60 被退二线 —— 那不是「结构上到不了」，
 * 而是「这个模拟玩家不肯花钱」。这里按一个认真管健康、也出得起钱的玩家来模拟：
 * 免费运动常驻，健康 <75 花 3000 修养，<50 花 15000 疗养，<35 请假一周。 */
var REC = process.env.REC || 'new';
function recover(s) {
  if (REC === 'old') {   /* 049e7cc 时的写法，用于隔离实验 */
    if (ST.svc.rest.can(s, 'sportFree').ok) ST.svc.rest.apply(s, 'sportFree');
    if (s.attrs.health < 70 && ST.svc.rest.can(s, 'rest').ok) ST.svc.rest.apply(s, 'rest');
    return;
  }
  if (REC === 'none') return;
  if (REC === 'good') {   /* 会玩的人：把健康当月度预算按月买回来 */
    if (ST.svc.rest.can(s, 'sportFree').ok) ST.svc.rest.apply(s, 'sportFree');
    if (s.attrs.health < 80 && (s.money || 0) > 30000 && ST.svc.rest.can(s, 'sanatorium').ok) {
      ST.svc.rest.apply(s, 'sanatorium');
    }
    if (s.attrs.health < 65 && (s.money || 0) > 8000 && ST.svc.rest.can(s, 'rest').ok) {
      ST.svc.rest.apply(s, 'rest');
    }
    if (s.attrs.health < 45 && ST.svc.rest.can(s, 'leaveWeek').ok) ST.svc.rest.apply(s, 'leaveWeek');
    return;
  }
  if (ST.svc.rest.can(s, 'sportFree').ok) ST.svc.rest.apply(s, 'sportFree');
  if (s.attrs.health < 75 && (s.money || 0) > 8000 && ST.svc.rest.can(s, 'rest').ok) {
    ST.svc.rest.apply(s, 'rest');
  }
  if (s.attrs.health < 50 && (s.money || 0) > 40000 && ST.svc.rest.can(s, 'sanatorium').ok) {
    ST.svc.rest.apply(s, 'sanatorium');
  }
  if (s.attrs.health < 35 && ST.svc.rest.can(s, 'leaveWeek').ok) ST.svc.rest.apply(s, 'leaveWeek');
}

var LV_NAME = [];
for (var i = 0; i <= 11; i++) LV_NAME.push(ST.cfg.ranks.byLv(i).short);

function play(mode, seed) {
  var s = ST.rt.engine.newRun(seed, {});
  var reached = {}, firstAge = {}, enterY = {};
  var tries = {}, oks = {}, pSum = {}, stayYears = {};
  reached[s.lv] = 1; firstAge[s.lv] = s.age; enterY[s.lv] = s.date.y;

  /* prob 钩子：只记录 p 的量级，不改变流程（真正掷骰子在 tryPromote 里）。
   * 一年会调多次（窗口 + 界面预检），所以「考察次数」只作相对量看。 */
  var origProb = ST.svc.promote.prob;
  ST.svc.promote.prob = function (st) {
    var r = origProb(st);
    if (r && st === s) {
      tries[s.lv] = (tries[s.lv] || 0) + 1;
      pSum[s.lv] = (pSum[s.lv] || 0) + r.p;
    }
    return r;
  };
  try {
  for (var i = 0; i < 55 * 12; i++) {
    if (s.over) break;
    ST.svc.gen.instances(s).filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var o = pickTier(ev, mode);
      var r = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (r) ST.svc.apply.delta(s, r.d || {}, { tier: r.tier });
    });
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    var left = ST.svc.gen.slotsLeft(s);
    for (var k = 0; k < list.length && left > 0; k++) {
      var ev2 = list[k];
      var o2 = pickTier(ev2, mode);
      var r2 = ST.svc.gen.markDone(s, ev2.uid, ev2.opts.indexOf(o2));
      if (!r2) continue;
      ST.svc.apply.delta(s, r2.d || {}, { tier: r2.tier });
      left--;
    }
    recover(s);

    var lvBefore = s.lv;
    ST.rt.engine.nextMonth(s);
    if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) { } }
    if (s.lv > lvBefore) oks[lvBefore] = (oks[lvBefore] || 0) + 1;

    if (!reached[s.lv]) { reached[s.lv] = 1; firstAge[s.lv] = s.age; enterY[s.lv] = s.date.y; }
    if (s.lv !== lvBefore) {
      stayYears[lvBefore] = (stayYears[lvBefore] || 0) + (s.date.y - (enterY[lvBefore] || s.date.y));
    }
  }
  } finally { ST.svc.promote.prob = origProb; }
  return {
    maxLv: Math.max.apply(null, Object.keys(reached).map(Number)),
    endHealth: s.attrs.health, idleMonths: (s._idleMonths || 0),
    reached: reached, firstAge: firstAge, tries: tries, oks: oks, pSum: pSum,
    over: s.over ? s.over.reason : null, endLv: s.lv, endAge: s.age
  };
}

var MODES = [['pass', '圆融'], ['good', '务实'], ['great', '较真']];
var N = +(process.env.N || 50);          /* 局数，可用 N=200 提高统计稳定性 */
var SEEDS = [];
for (var sd = 1; sd <= N; sd++) SEEDS.push(sd * 13 + 7);

console.log('每路线 ' + N + ' 局 × 到退休（55 年上限）\n');
MODES.forEach(function (m) {
  var agg = { reach: {}, firstAgeSum: {}, firstAgeN: {}, tries: {}, oks: {}, pSum: {} };
  var maxLvs = [], endLvs = [], overs = {}, hsl = [];
  SEEDS.forEach(function (seed) {
    var r = play(m[0], seed);
    maxLvs.push(r.maxLv); endLvs.push(r.endLv); hsl.push(r.endHealth);
    overs[r.over || 'none'] = (overs[r.over || 'none'] || 0) + 1;
    for (var k in r.reached) {
      agg.reach[k] = (agg.reach[k] || 0) + 1;
      if (r.firstAge[k] != null) {
        agg.firstAgeSum[k] = (agg.firstAgeSum[k] || 0) + r.firstAge[k];
        agg.firstAgeN[k] = (agg.firstAgeN[k] || 0) + 1;
      }
    }
    ['tries', 'oks', 'pSum'].forEach(function (kk) {
      for (var lv in r[kk]) {
        agg[kk][lv] = (agg[kk][lv] || 0) + r[kk][lv];
        if (kk === 'tries') agg.pSum[lv] = (agg.pSum[lv] || 0);
      }
    });
  });
  var avg = function (a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; };
  console.log('\n===== ' + m[1] + '（' + m[0] + '）' + N + ' 局 =====');
  console.log('  最高到达级别分布：平均 ' + avg(maxLvs).toFixed(2) + '  最高 ' + Math.max.apply(null, maxLvs) +
    ' ｜终局级别平均 ' + avg(endLvs).toFixed(2));
  console.log('  到达率 / 首次到达平均年龄 / 该级考察次数 / 通过次数 / 平均 p：');
  for (var lv = 0; lv <= 11; lv++) {
    var rc = agg.reach[lv] || 0;
    if (!rc) continue;
    var n = agg.tries[lv] || 0, ok = agg.oks[lv] || 0;
    var pp = n ? (agg.pSum[lv] / n * 100).toFixed(1) : '—';
    var fa = agg.firstAgeN[lv] ? (agg.firstAgeSum[lv] / agg.firstAgeN[lv]).toFixed(0) : '—';
    console.log('   → ' + LV_NAME[lv] + '(lv' + lv + ')  ' + String(rc).padStart(2) + '/' + N + ' 局  ' +
      (rc / N * 100).toFixed(0).padStart(3) + '%   首次 ' + String(fa).padStart(2) + ' 岁   ' +
      String(n).padStart(4) + ' 次考察  ' + String(ok).padStart(3) + ' 次通过   平均 p ' + String(pp).padStart(5) + '%');
  }
  console.log('  结局分布：' + JSON.stringify(overs) +
    ' ｜终局健康均值 ' + (hsl.reduce(function (a, b) { return a + b; }, 0) / hsl.length).toFixed(0));
});
