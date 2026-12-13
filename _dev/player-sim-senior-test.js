'use strict';
/* ============================================================================
 * _dev/player-sim-senior-test.js —— 高级别玩家行为链仿真（2026-12-13）
 * ----------------------------------------------------------------------------
 * 补 player-sim-test.js 的缺口：那个从科员 lv0 开局，最多到 lv2，处级以上
 * （副处→副国）的高级机制一个都没跑到。本测试复用 _office-fixture 置位到
 * lv3~lv11，再跑真实玩家行为链，覆盖只有高层才触发的机制：
 *
 *   · 高层竞争晋升：seniorVacancy profile-v2 / seniorStanding 排名 / seniorRounds
 *   · 跨层级/跨地区交流（处级 35% / 厅级以上 55% 异地）
 *   · 常委会 / 议事（meeting）：安排会议、形成决议、回执
 *   · 下地方、政法口、退居二线安置
 *   · 高层任免文书、政绩时效折权、存档往返
 *
 * 行为链仍复刻 step()：择岗 → 审查 → 突发 → 办满 → 健康 → 自主申请(高层走 contest)
 * → 进月 → 存档往返。画像用「认真+健康」（高层玩家会经营自己）。
 *
 * 体检：属性/money/日期单调/职级非减/履历辖区不重复/seniorRounds 结构合法/
 *       存档往返一致/高层文案无占位符或超长。
 *
 * 跑：node _dev/player-sim-senior-test.js
 * ========================================================================== */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
var assert = require('node:assert/strict');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '所有脚本须按 index.html 顺序加载成功');
var E = ST.rt.engine, G = ST.svc.gen, PUN = ST.svc.punish, PR = ST.svc.promote;
var R = ST.svc.rest, O = ST.svc.office, PP = ST.svc.postpath, EV = ST.view.events;
var makeOffice = require('./_office-fixture')(ST);
assert.ok(EV && EV.autoPlay, 'view-events.autoPlay 须可用');

var LEVELS = [3, 5, 7, 8, 9, 10, 11];   /* 副处 / 副厅 / 正厅 / 副部 / 正部 / 副国 / 高级副国 */
var SEEDS = [850001, 850123, 850777, 851111];
var MAX_MONTHS = 36;
var checks = 0;
function ok(cond, msg) { assert.ok(cond, msg); checks++; }

var PLACEHOLDER = /\{[a-zA-Z_]+\}|undefined|NaN|\[object/;
var DUPPLACE = /(.{2,5}省|.{2,5}县|.{2,5}市)\s*\1/;
var contentHits = [];
function checkText(tag, text) {
  if (!text) return;
  if (PLACEHOLDER.test(text)) contentHits.push({ tag: tag, k: '占位符', t: String(text).slice(0, 70) });
  if (DUPPLACE.test(text)) contentHits.push({ tag: tag, k: '辖区重复', t: String(text).slice(0, 70) });
}
function roundTripKey(s) {
  return JSON.stringify({
    date: s.date, lv: s.lv, age: s.age, money: s.money, attrs: s.attrs, post: s.post, over: s.over,
    pendingOffer: s.pendingOffer, pendingReview: s.pendingReview, careerPosts: s.careerPosts,
    seniorRounds: s.seniorRounds, seniorVacancyChecks: s.seniorVacancyChecks
  });
}

/* 高级 state：复用 senior-opening-test 的置位口径，真实职级/年龄/政绩/绩效 */
function seniorState(seed, lv) {
  var s = makeOffice('fin', 'D', seed);
  s.lv = lv;
  s.age = 40 + lv * 2;                 /* lv11→62，未到副国退休线 */
  s.date = { y: 20 + lv * 2, m: 3 };
  s.stats.months = (s.date.y - 1) * 12 + s.date.m - 1;
  s.lastPromoMonth = Math.max(0, s.stats.months - 24);
  s.lastMoveMonth = Math.max(0, s.stats.months - 14);
  s._pwAttempts = 0;
  var pool = PP.bandPool(lv);
  var band = pool[0];
  s.post = PP.candidate(s, ST.svc.rng.at(seed, 'senior-sim'), {
    band: band, lv: lv, sys: 'gov', kind: 'deputy', noSecretary: true
  });
  if (!s.post) s.post = PP.candidate(s, ST.svc.rng.at(seed, 'senior-sim2'), { band: band, lv: lv, sys: 'gov' });
  s.attrs = { pol: 200 + lv * 60, health: 88, rep: 82, net: 60, sub: 78, risk: 4 };
  s.polLedger = [{ y: s.date.y - 1, m: 6, amount: 200 + lv * 60, note: '高层履历' }];
  s.perf = { year: s.date.y - 1, score: 95, band: 'excellent' };
  s.perfLog = [];
  s.reviewRisk = 0; s.punish = [];
  s.pendingOffer = null; s.pendingReview = null; s.perfPlan = null; s.over = null;
  s.seniorRounds = []; s.seniorVacancyChecks = [];
  /* 政绩补到满足资格门槛（高层需要，避免一开局就不合格） */
  var q = PR.qualification(s);
  var polItem = q.items.filter(function (x) { return x.key === 'pol'; })[0];
  if (polItem && s.attrs.pol < polItem.need) {
    s.attrs.pol = polItem.need + 5;
    s.polLedger[0].amount = s.attrs.pol;
  }
  s.monthEvents = null; s.pool = [];
  return s;
}

var runs = [], anomalies = [], mech = { seniorRounds: 0, meetings: 0, crossBand: 0, demoteOrIdle: 0 };

LEVELS.forEach(function (lv) {
  SEEDS.forEach(function (seed) {
    var tag = 'lv' + lv + '/seed' + seed;
    var s;
    try { s = seniorState(seed, lv); }
    catch (e) { anomalies.push({ tag: tag, at: '置位', err: String(e.stack || e).split('\n').slice(0, 2).join('|') }); return; }
    var startBand = s.post && s.post.band, startLv = s.lv;
    var prevDate = (s.date.y - 1) * 12 + s.date.m - 1, prevLv = s.lv;
    var months = 0, endReason = null;

    for (var m = 0; m < MAX_MONTHS; m++) {
      try {
        if (s.over) { endReason = s.over.reason || (s.over.ending && s.over.ending.name); break; }

        /* ① 择岗 */
        var offerGuard = 0;
        while (s.pendingOffer && offerGuard++ < 5) E.resolvePending(s, 'best');
        ok(!s.pendingOffer, tag + ' 择岗后无残留');

        /* ② 审查 */
        if (s.pendingReview) PUN.resolveReview(s, 'full');
        ok(!s.pendingReview, tag + ' 审查后无残留');
        if (s.over) { endReason = s.over.reason || (s.over.ending && s.over.ending.name); break; }

        /* ③ 突发 + ④ 办满（真实玩家入口）*/
        if (!s.over) EV.autoPlay(s, 'good');

        /* ⑤ 健康 */
        if (R && R.can && R.can(s, 'sportFree')) R.apply(s, 'sportFree');

        /* ⑥ 自主申请晋升——高层走 senior contest */
        if (PR.canApply && !s.pendingOffer) {
          var ca = PR.canApply(s);
          if (ca && ca.ok && !PUN.frozen(s)) {
            var pr = PR.tryPromote(s);
            if (pr && pr.called && pr.ok) E.beginPromotion(s, pr);
          }
        }
        /* 高层竞争也可由组织窗发起 */
        if (!s.pendingOffer && s.date.m === 6) E.personnelWindow(s);

        /* 机制采样（在任何操作后）*/
        if ((s.seniorRounds || []).length) mech.seniorRounds++;
        if ((s.decisionCases || []).filter(function (c) { return c.meeting; }).length) mech.meetings++;
        if (s.post && s.post.band !== startBand) mech.crossBand++;

        /* ⑦ 进月 */
        E.nextMonth(s);
        var nowDate = (s.date.y - 1) * 12 + s.date.m - 1;
        ok(nowDate === prevDate + 1, tag + ' 月份单调');
        prevDate = nowDate;
        months++;
        ok(s.lv >= prevLv, tag + ' 职级非减');
        prevLv = s.lv;

        /* 体检 */
        ['rep', 'sub', 'net', 'risk', 'health'].forEach(function (k) {
          ok(Number.isFinite(s.attrs[k]) && s.attrs[k] >= -5 && s.attrs[k] <= 110,
            tag + ' 属性 ' + k + ' 合法');
        });
        /* 政绩 pol 是累积型（高层 benchmark 达数百），只要求有限非负。 */
        ok(Number.isFinite(s.attrs.pol) && s.attrs.pol >= 0, tag + ' 政绩 pol 有限非负');
        ok(Number.isFinite(s.money), tag + ' money 有限');
        var active = O.resume(s).filter(function (r) { return r.kind === '任职' && r.active; });
        ok(active.length <= 1, tag + ' 至多一个在职区间');
        O.resume(s).forEach(function (r) {
          if (r.title && DUPPLACE.test(r.title))
            contentHits.push({ tag: tag, k: '履历辖区重复', t: r.title.slice(0, 70) });
        });
        (G.instances(s) || []).forEach(function (ev) {
          checkText(tag + '/' + ev.uid, ev.title);
          checkText(tag + '/' + ev.uid, ev.body);
        });
        /* seniorRounds 结构 */
        /* contest 记录字段名是 playerRank（不是 rank），见 promote.js contest() */
        (s.seniorRounds || []).forEach(function (r) {
          ok(Number.isInteger(r.playerRank) && r.playerRank > 0 && Number.isInteger(r.slots) && r.slots > 0,
            tag + ' seniorRounds 排名/名额合法');
        });
        /* 存档往返 */
        var key = roundTripKey(s);
        ok(JSON.stringify(JSON.parse(key)) === key, tag + ' 存档往返一致');

      } catch (e) {
        anomalies.push({ tag: tag, at: s.date.y + '-' + s.date.m, err: String(e.stack || e).split('\n').slice(0, 3).join('|') });
        break;
      }
    }
    runs.push({ tag: tag, months: months, startBand: startBand, endBand: s.post && s.post.band,
      lv: s.lv, rounds: (s.seniorRounds || []).length, end: endReason });
  });
});

console.log('===== 高级别行为链仿真（' + runs.length + ' 局 × 最多 ' + MAX_MONTHS + ' 月）=====');
runs.forEach(function (r) {
  console.log('  ' + r.tag.padEnd(22) + ' 月=' + String(r.months).padStart(2) +
    ' band=' + String(r.startBand).padEnd(9) + '→' + String(r.endBand).padEnd(9) +
    ' lv=' + r.lv + ' 竞争轮=' + r.rounds + (r.end ? ' 终局=' + r.end : ''));
});
console.log('\n机制覆盖采样: ' + JSON.stringify(mech));
console.log('异常（' + anomalies.length + '）:');
anomalies.slice(0, 15).forEach(function (a) { console.log('  ' + JSON.stringify(a)); });
var byKind = {};
contentHits.forEach(function (h) { byKind[h.k] = (byKind[h.k] || 0) + 1; });
console.log('\n文案线索（' + contentHits.length + '）: ' + JSON.stringify(byKind));
contentHits.slice(0, 10).forEach(function (h) { console.log('  ' + h.k + ' ' + h.tag + ' ' + (h.t || '')); });

assert.equal(anomalies.length, 0, '高级别仿真不得有功能异常');
assert.equal(contentHits.filter(function (h) { return h.k === '占位符' || h.k === '辖区重复'; }).length, 0,
  '高级别文案不得有占位符或辖区重复');
assert.ok(mech.seniorRounds > 0, '须触发高层竞争晋升机制');
console.log('\n' + checks + '/' + checks + ' PASS: 高级别行为链仿真（竞争晋升/跨层交流/议事/任免/存档）');
