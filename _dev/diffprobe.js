/* 难度探针：同一套规则、不同「玩家投入程度」的健康管理策略，看结局分布。
 * 目的：确认 2026-11-09 的健康月度预算没有把普通玩家逼死。
 *   none    完全不管健康（新玩家最容易的状态）
 *   free    只点免费运动
 *   leave   运动 + 健康<45 就请假一周（不花钱的保命法）
 *   thrifty 运动 + 健康<70 就修养（3000 元）
 *   active  再加请假与疗养
 * 关注：出局率、4.4 处置次数、被明升暗降到闲职的次数、终局级别与存款。 */
var path = require('path');
global.window = global;
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  return o || ev.opts[0];
}

function recover(s, plan) {
  if (plan === 'none') return;
  if (ST.svc.rest.can(s, 'sportFree').ok) ST.svc.rest.apply(s, 'sportFree');
  if (plan === 'free') return;
  if ((plan === 'thrifty' || plan === 'active') && s.attrs.health < 70 && ST.svc.rest.can(s, 'rest').ok) {
    ST.svc.rest.apply(s, 'rest');
  }
  if ((plan === 'leave' || plan === 'active') && s.attrs.health < 45 && ST.svc.rest.can(s, 'leaveWeek').ok) {
    ST.svc.rest.apply(s, 'leaveWeek');
  }
  if (plan === 'active' && s.attrs.health < 30 && (s.money || 0) > 20000 && ST.svc.rest.can(s, 'sanatorium').ok) {
    ST.svc.rest.apply(s, 'sanatorium');
  }
}

function play(mode, years, seed, plan) {
  var s = ST.rt.engine.newRun(seed, {});
  var stat = { train: 0, transfer: 0, demote: 0, dismiss: 0, idle: 0, healLow: 0, perfFail: 0, lagMonths: 0, moneyMin: 1e12 };
  var logAll = [];
  /* 抓 4.4 处置与明升暗降的痕迹（走日志文本，不改业务代码） */
  var origNext = ST.rt.engine.nextMonth;
  for (var i = 0; i < years * 12; i++) {
    if (s.over) break;
    if (s.pendingOffer || (s.offers && s.offers.length)) stat.lagMonths++;
    ST.svc.gen.instances(s).filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var o = pickTier(ev, mode);
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (rec) ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
    });
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    var left = ST.svc.gen.slotsLeft(s);
    for (var k = 0; k < list.length && left > 0; k++) {
      var o2 = pickTier(list[k], mode);
      var rec2 = ST.svc.gen.markDone(s, list[k].uid, list[k].opts.indexOf(o2));
      if (!rec2) continue;
      ST.svc.apply.delta(s, rec2.d || {}, { tier: rec2.tier });
      left--;
    }
    recover(s, plan);
    var r = origNext(s);
    if (r && r.log) logAll = logAll.concat(r.log);
    if (r && r.yearEnd && r.yearEnd.log) logAll = logAll.concat(r.yearEnd.log);
    if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) { } }
    if ((s.money || 0) < stat.moneyMin) stat.moneyMin = s.money || 0;
    if (s.attrs.health < 20) stat.healLow++;
    if (s.perf && s.perf.band === 'fail') stat.perfFail++;
  }
  logAll.forEach(function (t) {
    if (/培训期|进入为期一年的培训/.test(t)) stat.train++;
    if (/转岗/.test(t)) stat.transfer++;
    if (/降级/.test(t)) stat.demote++;
    if (/劝退/.test(t)) stat.dismiss++;
    if (/明升暗降|闲职/.test(t)) stat.idle++;
  });
  return { s: s, stat: stat, log: logAll };
}

var PLANS = [['none', '完全不管'], ['free', '只点免费运动'], ['leave', '运动+请假'], ['thrifty', '运动+修养'], ['active', '全用']];
var SEEDS = [11, 22, 33, 44, 55, 66, 77, 88, 99, 123, 7, 17, 27, 37, 47, 57, 67, 77, 87, 97];

[['good', '务实'], ['great', '较真']].forEach(function (m) {
  console.log('\n========== ' + m[1] + ' ==========');
  PLANS.forEach(function (p) {
    var lv = 0, over = 0, tr = 0, tf = 0, dm = 0, ds = 0, idle = 0, low = 0, pf = 0, money = 0, h = 0, n = 0, minMoney = 1e12;
    SEEDS.forEach(function (sd) {
      var r = play(m[0], 35, sd, p[0]);
      lv += r.s.lv; h += r.s.attrs.health; money += (r.s.money || 0);
      if (r.s.over) over++;
      tr += r.stat.train; tf += r.stat.transfer; dm += r.stat.demote; ds += r.stat.dismiss;
      idle += r.stat.idle; low += r.stat.healLow; pf += r.stat.perfFail;
      if (r.stat.moneyMin < minMoney) minMoney = r.stat.moneyMin;
      n++;
    });
    console.log(p[1].padEnd(8) +
      ' 平均级别 ' + (lv / n).toFixed(2) +
      ' | 出局 ' + over + '/' + n +
      ' | 培训 ' + tr + ' 转岗 ' + tf + ' 降级 ' + dm + ' 劝退 ' + ds + ' 闲职 ' + idle +
      ' | 健康<20 月数 ' + low +
      ' | 年度不合格 ' + pf +
      ' | 终局健康 ' + (h / n).toFixed(0) +
      ' 存款 ' + Math.round(money / n) + '（最低 ' + Math.round(minMoney) + '）');
  });
});
