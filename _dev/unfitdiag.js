/* 履职体检核查（2026-11-09 用户口径）：
 *   「健康 60 以下就会认为无法履职；符合晋升条件的晋升闲职等待退休，
 *    不符合晋升条件的任期届满平调闲职；不会存在健康 20 以下还在干活。」
 * 逐月采样，统计「低于履职线却仍在实职领导岗」的月数，分档 <60 / <45 / <30 / <20。
 * 判据：健康 <60 且 post 非闲职 且岗位类型为领导职务（非 staff/clerk）。
 * 允许窗口：任期届满前（最多一个任期，地方 5 年 / 部门 3 年）仍可留在原岗，
 * 以及严重失能（<30）当月——这两类单独计数，不与「长期硬扛」混在一起。 */
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  return o || ev.opts[0];
}
function isLeader(p) { return p && ['staff', 'clerk'].indexOf(p.kind) < 0; }

function recover(s, plan) {
  if (!plan) return;                                   /* plan=null：完全不管健康 */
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
  var st = {
    low60: 0, low60Idle: 0, low60Lead: 0, low45Lead: 0, low30Lead: 0, low20Lead: 0,
    idleTimes: 0, idleMonths: 0, minHealth: 100, maxRun: 0,
    idleFitMonths: 0, backTimes: 0
  };
  var prevIdle = !!(s.post && s.post.idle);
  var run = 0;   /* 连续「健康<60 且在实职领导岗」的月数，用于抓超期滞留 */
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

    var h = s.attrs.health || 0;
    if (h < st.minHealth) st.minHealth = h;
    var idle = !!(s.post && s.post.idle);
    if (idle && !prevIdle) st.idleTimes++;
    /* 复出：从闲职回到实职（晋升或平级重用/轮岗），证明闲职不是终点站。
     * 注意要在 prevIdle 更新之前判，否则两边恒等、永远数不到。 */
    if (!idle && prevIdle) st.backTimes++;
    prevIdle = idle;
    if (idle) {
      st.idleMonths++;
      /* 健康已回履职线、仍在闲职的月数：闲职是「低概率」而非「不可能」的证据窗口 */
      if (h >= 60) st.idleFitMonths++;
    }

    if (h < 60) {
      st.low60++;
      if (idle) st.low60Idle++;
      else if (isLeader(s.post)) {
        st.low60Lead++;
        run++;
        if (run > st.maxRun) st.maxRun = run;
        if (h < 45) st.low45Lead++;
        if (h < 30) st.low30Lead++;
        if (h < 20) st.low20Lead++;
      } else run = 0;
    } else run = 0;
  }
  st.lv = s.lv; st.over = s.over ? s.over.reason : null; st.age = s.age;
  st.health = Math.round(s.attrs.health || 0);
  st.months = (s.date.y - 25) * 12 + s.date.m;
  return st;
}

var MODES = [['pass', '圆融'], ['good', '务实'], ['great', '较真'], ['poor', '糊弄']];
var SEEDS = [11, 22, 33, 44, 55, 66, 77, 88, 99, 123, 7, 17, 27, 37, 47, 57, 67, 77, 87, 97];
var PLANS = [['active', '主动恢复'], [null, '完全不管']];

PLANS.forEach(function (pl) {
  console.log('\n########## 健康投入：' + pl[1] + ' ##########');
  MODES.forEach(function (m) {
    var agg = { low60: 0, low60Idle: 0, low60Lead: 0, low45Lead: 0, low30Lead: 0, low20Lead: 0, idleTimes: 0, months: 0, maxRun: 0, idleFitMonths: 0, backTimes: 0 };
    var lvs = [], overs = 0, hs = [];
    SEEDS.forEach(function (sd) {
      var r = play(m[0], 35, sd, pl[0]);
      ['low60', 'low60Idle', 'low60Lead', 'low45Lead', 'low30Lead', 'low20Lead', 'idleTimes', 'months', 'idleFitMonths', 'backTimes'].forEach(function (k) { agg[k] += r[k]; });
      if (r.maxRun > agg.maxRun) agg.maxRun = r.maxRun;
      lvs.push(r.lv); hs.push(r.health);
      if (r.over) overs++;
    });
    var avg = function (a) { return (a.reduce(function (x, y) { return x + y; }, 0) / a.length); };
    console.log('\n===== ' + m[1] + '（' + m[0] + '） 20 局 × 35 年 =====');
    console.log('  终局级别 平均 ' + avg(lvs).toFixed(2) + '  最高 ' + Math.max.apply(null, lvs) +
      '   出局 ' + overs + '/20   终局健康 ' + hs.join(','));
    console.log('  健康<60 的月数合计 ' + agg.low60 +
      '（其中在闲职 ' + agg.low60Idle + '，在实职领导岗 ' + agg.low60Lead + '）');
    console.log('  实职领导岗上：健康<45 ' + agg.low45Lead + ' 月 · <30 ' + agg.low30Lead +
      ' 月 · <20 ' + agg.low20Lead + ' 月');
    console.log('  退居二线次数合计 ' + agg.idleTimes + ' 次（平均每局 ' +
      (agg.idleTimes / SEEDS.length).toFixed(2) + ' 次）');
    console.log('  最长一次「健康<60 仍在实职领导岗」持续 ' + agg.maxRun + ' 个月（任期上限 60 个月）');
    console.log('  闲职期内健康已回 60 的月数 ' + agg.idleFitMonths +
      ' 月 · 从闲职复出到实职 ' + agg.backTimes + ' 次（平均每局 ' +
      (agg.backTimes / SEEDS.length).toFixed(2) + ' 次）');
  });
});
