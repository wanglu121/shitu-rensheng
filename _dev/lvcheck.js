/* 级别分布核查：多路线 × 多随机种子，逐月跟踪 s.lv（含年度窗口与 offer 两条晋升通道）。
 * 目的：验证「圆融到高层该卡住、较真该走得远」是否成立，以及最高层的停滞年数。 */
var path = require('path');
global.window = global;
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  return o || ev.opts[0];
}

/* 玩家恢复策略（与 healthdiag 同一套「active」口径）：
 * 每月免费运动；健康 <70 且钱够就修养；<45 请假一周；<30 且存款够就去疗养。
 * 健康按 2026-11-09 口径是月度预算（务实 ≈15/月），不管就会被压在保护线 10，
 * 进而跌破 move.retirePlacing.unfitHealth(60) 的履职线 → 退居二线等退休。 */
function recover(s, plan) {
  if (!plan) return;
  if (ST.svc.rest.can(s, 'sportFree').ok) ST.svc.rest.apply(s, 'sportFree');
  if (s.attrs.health < 70 && ST.svc.rest.can(s, 'rest').ok) ST.svc.rest.apply(s, 'rest');
  if (plan === 'active') {
    if (s.attrs.health < 45 && ST.svc.rest.can(s, 'leaveWeek').ok) ST.svc.rest.apply(s, 'leaveWeek');
    if (s.attrs.health < 30 && (s.money || 0) > 20000 && ST.svc.rest.can(s, 'sanatorium').ok) {
      ST.svc.rest.apply(s, 'sanatorium');
    }
  }
}

function play(mode, years, seed, plan) {
  var s = ST.rt.engine.newRun(seed, {});
  var lastLv = s.lv, lastY = s.date.y, gap = 0, maxGap = 0, gapAtLv = 0;
  var trace = [];
  for (var i = 0; i < years * 12; i++) {
    if (s.over) break;
    ST.svc.gen.instances(s).filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var o = pickTier(ev, mode);
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (rec) ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
    });
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    var left = ST.svc.gen.slotsLeft(s);
    for (var k = 0; k < list.length && left > 0; k++) {
      var ev2 = list[k];
      var o2 = pickTier(ev2, mode);
      var rec2 = ST.svc.gen.markDone(s, ev2.uid, ev2.opts.indexOf(o2));
      if (!rec2) continue;
      ST.svc.apply.delta(s, rec2.d || {}, { tier: rec2.tier });
      left--;
    }
    recover(s, plan);
    ST.rt.engine.nextMonth(s);
    if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) { } }
    if (s.lv !== lastLv) {
      if (s.date.y - lastY > maxGap) { maxGap = s.date.y - lastY; gapAtLv = lastLv; }
      trace.push(s.date.y + ':' + lastLv + '>' + s.lv);
      lastLv = s.lv; lastY = s.date.y;
    }
  }
  var endGap = s.date.y - lastY;
  if (endGap > maxGap) { maxGap = endGap; gapAtLv = lastLv; }
  return {
    lv: s.lv, over: s.over ? s.over.reason : null, age: s.age, y: s.date.y,
    promos: trace.length, maxGap: maxGap, gapAtLv: gapAtLv, trace: trace,
    attrs: { rep: Math.round(s.attrs.rep), sub: Math.round(s.attrs.sub), net: Math.round(s.attrs.net), risk: Math.round(s.attrs.risk), health: Math.round(s.attrs.health) }
  };
}

var MODES = [['pass', '圆融'], ['good', '务实'], ['great', '较真'], ['poor', '糊弄']];
var SEEDS = [11, 22, 33, 44, 55, 66, 77, 88, 99, 123, 7, 17, 27, 37, 47, 57, 67, 77, 87, 97];

MODES.forEach(function (m) {
  var lvs = [], gaps = [], overs = 0, rows = [];
  SEEDS.forEach(function (sd) {
    var r = play(m[0], 35, sd, 'active');
    lvs.push(r.lv); gaps.push(r.maxGap);
    if (r.over) overs++;
    rows.push(r);
  });
  var avgLv = lvs.reduce(function (a, b) { return a + b; }, 0) / lvs.length;
  var avgGap = gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length;
  console.log('\n===== ' + m[1] + '（' + m[0] + '） 10 局 =====');
  console.log('终局级别：' + lvs.join(',') + '  平均 ' + avgLv.toFixed(2) + '  最高 ' + Math.max.apply(null, lvs));
  console.log('最长停滞：' + gaps.join(',') + ' 年  平均 ' + avgGap.toFixed(1) + ' 年');
  console.log('出局局数：' + overs + '/10');
  console.log('停滞最长的那局停在等级：' + rows.map(function (r, i) { return r.gapAtLv; }).join(','));
  console.log('样例轨迹（种子 11）：' + (rows[0].trace.slice(-12).join('  ') || '无晋升'));
  console.log('  终局年龄 ' + rows[0].age + ' 属性 ' + JSON.stringify(rows[0].attrs));
  console.log('  终局健康序列：' + rows.map(function (r) { return r.attrs.health; }).join(','));
});
