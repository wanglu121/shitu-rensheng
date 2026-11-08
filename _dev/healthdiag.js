/* 健康账核查：逐月拆开「事件耗损 / 引擎自愈 / 玩家主动恢复」三笔。
 * 口径目标（用户 2026-11-09）：务实/较真的月耗损应落在 15~18 之间，
 * 而免费运动(+3)+付费修养(+8)/疗养(+20)/请假(+15) 合计每月可回 11~26 ——
 * 即不主动管就往下掉，每月花一次钱（或让一个名额）才打得平。 */
var path = require('path');
global.window = global;
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  return o || ev.opts[0];
}

/* 玩家恢复策略：
 *   none     完全不管（下限样本）
 *   thrifty  每月免费运动；钱够且健康 <70 就修养（3000）
 *   active   在上面基础上，健康 <45 就请假一周（+15，少一件、绩效 −3）；
 *            健康 <30 且存款 >20000 才去疗养（15000） */
function recover(s, plan) {
  if (!plan || plan === 'none') return 0;
  var got = 0;
  if (ST.svc.rest.can(s, 'sportFree').ok) { ST.svc.rest.apply(s, 'sportFree'); got += 3; }
  if (s.attrs.health < 70 && ST.svc.rest.can(s, 'rest').ok) { ST.svc.rest.apply(s, 'rest'); got += 8; }
  if (plan === 'active') {
    if (s.attrs.health < 45 && ST.svc.rest.can(s, 'leaveWeek').ok) { ST.svc.rest.apply(s, 'leaveWeek'); got += 15; }
    if (s.attrs.health < 30 && (s.money || 0) > 20000 && ST.svc.rest.can(s, 'sanatorium').ok) {
      ST.svc.rest.apply(s, 'sanatorium'); got += 20;
    }
  }
  return got;
}

function play(mode, years, seed, plan) {
  var s = ST.rt.engine.newRun(seed, {});
  var lossSum = 0, recSum = 0, months = 0, maxLoss = 0, floor = 0, gotSum = 0;
  var monthLoss = 0, lossSumDelta = 0;
  for (var i = 0; i < years * 12; i++) {
    if (s.over) break;
    monthLoss = lossSumDelta; lossSumDelta = 0;
    ST.svc.gen.instances(s).filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var o = pickTier(ev, mode);
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (rec) { lossSumDelta += -(rec.d && rec.d.health || 0); ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier }); }
    });
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    var left = ST.svc.gen.slotsLeft(s);
    for (var k = 0; k < list.length && left > 0; k++) {
      var o2 = pickTier(list[k], mode);
      var rec2 = ST.svc.gen.markDone(s, list[k].uid, list[k].opts.indexOf(o2));
      if (!rec2) continue;
      lossSumDelta += -(rec2.d && rec2.d.health || 0);
      ST.svc.apply.delta(s, rec2.d || {}, { tier: rec2.tier });
      left--;
    }
    var got = recover(s, plan);
    gotSum += got;
    var hBefore = s.attrs.health;
    ST.rt.engine.nextMonth(s);
    if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) { } }
    var hAfter = s.attrs.health;
    recSum += (hAfter - hBefore + monthLoss - got);   /* 引擎自愈 */
    lossSum += monthLoss;
    if (monthLoss > maxLoss) maxLoss = monthLoss;
    months++;
    if (s.attrs.health <= 10.2) floor++;
  }
  return {
    s: s, months: months, loss: lossSum / months, rec: recSum / months,
    maxLoss: maxLoss, floorMonths: floor, got: gotSum / months
  };
}

var MODES = [['pass', '圆融'], ['good', '务实'], ['great', '较真']];
var SEEDS = [11, 22, 33, 44, 55, 66, 77, 88, 99, 123];

MODES.forEach(function (m) {
  ['none', 'thrifty', 'active'].forEach(function (plan) {
    var L = 0, Rc = 0, Mx = 0, Fl = 0, Go = 0, n = 0, H = 0, M = 0, Y = 0;
    SEEDS.forEach(function (sd) {
      var r = play(m[0], 35, sd, plan);
      L += r.loss; Rc += r.rec; Mx += r.maxLoss; Fl += r.floorMonths;
      Go += r.got; H += r.s.attrs.health; M += r.s.money || 0; Y += r.s.date.y; n++;
    });
    console.log(m[1] + ' | ' + plan +
      ' → 月耗损 ' + (L / n).toFixed(1) +
      ' 自愈 ' + (Rc / n).toFixed(1) +
      ' 主动回 ' + (Go / n).toFixed(1) +
      ' 峰值 ' + (Mx / n).toFixed(1) +
      ' | 终局健康 ' + (H / n).toFixed(0) +
      ' 存款 ' + Math.round(M / n) +
      ' 触底月 ' + (Fl / n).toFixed(0) +
      ' 到 ' + (Y / n).toFixed(0) + ' 年');
  });
});
