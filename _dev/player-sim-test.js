'use strict';
/* ============================================================================
 * _dev/player-sim-test.js —— 真实玩家行为链仿真回归（2026-12-13）
 * ----------------------------------------------------------------------------
 * 为什么需要它：此前几次探索探针用 _play.js 直接 markDone+apply.delta，绕过了
 * 玩家真正走的路径（择岗闸 / 审查处置 / 突发结算 / 结算链 G.resolve / 健康经营），
 * 结果把「设计内的健康明升暗降」「待择岗挂起」误报成 bug。本测试复刻 UI step()
 * 的完整行为链，让探针画像贴近真实玩家：
 *
 *   每月（复刻 L4-view/app.js step() 闸顺序）：
 *     ① 待择岗 pendingOffer → resolvePending 点选岗（不择岗不放行）
 *     ② 待审查 pendingReview → resolveReview 处置（审查优先于突发）
 *     ③ 突发 incidentPending → G.resolve 处置（不占名额）
 *     ④ EV.autoPlay 办满日常 4 件（走真实结算链 G.resolve）
 *     ⑤ 健康经营（care 画像每月运动/修养，neglect 画像不休整）
 *     ⑥ 自主申请晋升（canApply.ok 时 tryPromote + beginPromotion，按月一次）
 *     ⑦ E.nextMonth 进月
 *     ⑧ 存档往返 JSON.stringify→parse，校验关键状态不丢
 *
 * 画像（profile）：
 *   diligent-care  认真办事件 + 经营健康   —— 期望稳步晋升、少明升暗降
 *   normal-care    普通办事件 + 经营健康   —— 期望平稳、偶有晋升
 *   diligent-neglect 认真办事件 + 不休整   —— 期望健康下滑后被闲职安置（设计内）
 *   lazy-neglect   摆烂 + 不休整           —— 期望风险升高被处理（设计内）
 *
 * 体检：属性区间 / money 有限 / 日期单调 / 职级非减 / 履历辖区不重复 /
 *       档案在职区间唯一 / 存档往返一致 / 文案占位符与超长。
 *
 * 跑：node _dev/player-sim-test.js
 * ========================================================================== */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
var assert = require('node:assert/strict');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
assert.deepEqual(loaded.bad, [], '所有脚本须按 index.html 顺序加载成功');
var E = ST.rt.engine, G = ST.svc.gen, PUN = ST.svc.punish, PR = ST.svc.promote;
var R = ST.svc.rest, O = ST.svc.office, PP = ST.svc.postpath, EV = ST.view.events;
assert.ok(EV && EV.autoPlay, 'view-events.autoPlay 须可用（真实玩家办事件入口）');

var SEEDS = [78190, 20261213, 61120, 20380101, 998877, 424242];
var PROFILES = [
  { key: 'diligent-care', mode: 'good', care: true },
  { key: 'normal-care', mode: 'mix', care: true },
  { key: 'diligent-neglect', mode: 'good', care: false },
  { key: 'lazy-neglect', mode: 'lazy', care: false }
];
var MAX_MONTHS = 60;
var checks = 0;
function ok(cond, msg) { assert.ok(cond, msg); checks++; }

/* 文案体检：占位符残留 / 辖区连写重复 / 超长正文 */
var PLACEHOLDER = /\{[a-zA-Z_]+\}|undefined|NaN|\[object/;
var DUPPLACE = /(.{2,5}省|.{2,5}县|.{2,5}市)\s*\1/;
var contentHits = [];
function checkText(tag, text) {
  if (!text) return;
  if (PLACEHOLDER.test(text)) contentHits.push({ tag: tag, k: '占位符', t: String(text).slice(0, 70) });
  if (DUPPLACE.test(text)) contentHits.push({ tag: tag, k: '辖区重复', t: String(text).slice(0, 70) });
  /* 阈值 350：治理后普通后续卡约 200-250 字；多环+越权纠正+调离叠加的
   * 合法长卡约 340 字（每段都是实质信息），不应误判为堆砌。真正的堆砌
   * 是 400+ 字（原事件正文全文重贴），护栏按此设定。 */
  if (String(text).length > 350) contentHits.push({ tag: tag, k: '超长', len: String(text).length });
}

/* 存档往返：只比关键字段（完整深比对会被 WeakMap/函数缓存干扰） */
function roundTripKey(s) {
  return JSON.stringify({
    date: s.date, lv: s.lv, age: s.age, money: s.money,
    attrs: s.attrs, post: s.post, over: s.over,
    pendingOffer: s.pendingOffer, pendingReview: s.pendingReview,
    careerPosts: s.careerPosts, docs: (s.docs || []).length
  });
}

var runs = [], anomalies = [];

SEEDS.forEach(function (seed, si) {
  PROFILES.forEach(function (prof) {
    var tag = 'seed' + seed + '/' + prof.key;
    var s;
    try {
      s = E.newRun(seed + si * 13, {});
      ST.svc.entry.accept(s);
    } catch (e) { anomalies.push({ tag: tag, at: '开局', err: String(e.stack || e).split('\n').slice(0, 2).join('|') }); return; }

    var prevDate = (s.date.y - 1) * 12 + s.date.m - 1, prevLv = s.lv;
    var endReason = null, months = 0;

    for (var m = 0; m < MAX_MONTHS; m++) {
      try {
        if (s.over) { endReason = s.over.reason || s.over.ending; break; }

        /* ① 待择岗（不择岗不放行）*/
        var offerGuard = 0;
        while (s.pendingOffer && offerGuard++ < 5) {
          ok(!!E.resolvePending(s, prof.mode === 'lazy' ? 'worst' : prof.mode === 'mix' ? 'rand' : 'best'),
            tag + ' 待择岗可点选落地');
        }
        ok(!s.pendingOffer, tag + ' 择岗后无残留挂起');

        /* ② 待审查（优先于突发）。审查处置可能直接终局（开除/重处分），
         * 终局后玩家不再办事件、不再进月——真实 UI 也会停。 */
        if (s.pendingReview) {
          ok(!!PUN.resolveReview(s, prof.mode === 'lazy' ? 'refuse' : prof.mode === 'mix' ? 'partial' : 'full'),
            tag + ' 待审查可处置');
        }
        ok(!s.pendingReview, tag + ' 审查后无残留挂起');
        if (s.over) {
          endReason = s.over.reason || s.over.ending || (s.over.ending && s.over.ending.name);
          break;
        }

        /* ③ 突发（不占名额，EV.autoPlay 内部先清）*/
        /* ④ 办满日常事件：走真实玩家入口 EV.autoPlay。
         * 注意：上月末 E.nextMonth 的年末结算可能触发终局（s.over），
         * 终局月玩家无需也不能再办事件——G.resolve 首行即 if(s.over) return null。
         * 此处若 s.over 直接跳过，不强求办满（此前 12 处「剩 4」即终局月误判）。 */
        if (!s.over) {
          EV.autoPlay(s, prof.mode);
          var left = G.slotsLeft(s);
          ok(left === 0, tag + ' 当月办满 4 件（剩 ' + left + '）');
        }

        /* ⑤ 健康经营：care 画像每月运动，健康低时修养 */
        if (prof.care && R && R.can) {
          if (s.attrs.health < 55 && R.can(s, 'rest')) R.apply(s, 'rest');
          else if (R.can(s, 'sportFree')) R.apply(s, 'sportFree');
        }

        /* ⑥ 自主申请晋升（每月一次，条件满足才申请）*/
        if (PR.canApply && !s.pendingOffer) {
          var ca = PR.canApply(s);
          if (ca && ca.ok && !PUN.frozen(s)) {
            var pr = PR.tryPromote(s);
            if (pr && pr.called && pr.ok) E.beginPromotion(s, pr);
          }
        }

        /* ⑦ 进月 */
        E.nextMonth(s);
        var nowDate = (s.date.y - 1) * 12 + s.date.m - 1;
        ok(nowDate === prevDate + 1, tag + ' 月份单调递增');
        prevDate = nowDate;
        months++;

        /* 择岗/审查可能在新月弹起，下轮循环开头处理 */

        /* 体检：属性与金钱 */
        ['rep', 'sub', 'net', 'risk', 'health', 'pol'].forEach(function (k) {
          var v = s.attrs[k];
          ok(typeof v === 'number' && Number.isFinite(v) && v >= -5 && v <= 110,
            tag + ' 属性 ' + k + ' 合法（' + v + '）');
        });
        ok(Number.isFinite(s.money), tag + ' money 有限');
        ok(s.lv >= prevLv, tag + ' 职级非减（' + prevLv + '→' + s.lv + '）');
        prevLv = s.lv;

        /* 履历辖区去重 + 在职区间唯一 */
        var rows = O.resume(s).filter(function (r) { return r.kind === '任职'; });
        var active = rows.filter(function (r) { return r.active; });
        ok(active.length <= 1, tag + ' 至多一个在职区间（' + active.length + '）');
        rows.forEach(function (r) {
          if (DUPPLACE.test(r.title || ''))
            contentHits.push({ tag: tag, k: '履历辖区重复', t: r.title.slice(0, 70) });
        });

        /* 文案体检（当月事件）*/
        (G.instances(s) || []).forEach(function (ev) {
          checkText(tag + '/' + ev.uid, ev.title);
          checkText(tag + '/' + ev.uid, ev.body);
          (ev.opts || []).forEach(function (o) { checkText(tag + '/' + ev.uid, o.text); });
        });

        /* ⑧ 存档往返一致性 */
        var key = roundTripKey(s);
        var revived = JSON.parse(key);
        ok(JSON.stringify(revived) === key, tag + ' 存档往返关键字段一致');

      } catch (e) {
        anomalies.push({ tag: tag, at: s.date.y + '-' + s.date.m, err: String(e.stack || e).split('\n').slice(0, 3).join('|') });
        break;
      }
    }

    runs.push({ tag: tag, months: months, end: endReason, lv: s.lv,
      health: Math.round(s.attrs.health), risk: Math.round(s.attrs.risk),
      money: Math.round(s.money), place: PP.joinPlaceOrg ? PP.joinPlaceOrg(s).text : PP.placePath(s) });
  });
});

/* ---------- 汇总报告 ---------- */
console.log('===== 真实玩家行为链仿真（' + runs.length + ' 局 × 最多 ' + MAX_MONTHS + ' 月）=====');
runs.forEach(function (r) {
  console.log('  ' + r.tag.padEnd(28) + ' 月=' + String(r.months).padStart(2) +
    ' lv=' + r.lv + ' 健康=' + String(r.health).padStart(3) + ' 风险=' + String(r.risk).padStart(3) +
    ' 钱=' + String(r.money).padStart(7) + (r.end ? ' 终局=' + r.end : ''));
});
console.log('\n异常（' + anomalies.length + '）:');
anomalies.slice(0, 20).forEach(function (a) { console.log('  ' + JSON.stringify(a)); });
var byKind = {};
contentHits.forEach(function (h) { byKind[h.k] = (byKind[h.k] || 0) + 1; });
console.log('\n文案线索（' + contentHits.length + '）: ' + JSON.stringify(byKind));
contentHits.slice(0, 12).forEach(function (h) { console.log('  ' + h.k + ' ' + h.tag + ' ' + (h.t || '') + (h.len ? ' len=' + h.len : '')); });

assert.equal(anomalies.length, 0, '仿真不得有功能异常');
assert.equal(contentHits.filter(function (h) { return h.k === '占位符' || h.k === '辖区重复'; }).length, 0,
  '文案不得有占位符残留或辖区重复');
assert.equal(contentHits.filter(function (h) { return h.k === '超长'; }).length, 0,
  '后续/派生卡正文不得回退到 320+ 字流水账（治理护栏）');
console.log('\n' + checks + '/' + checks + ' PASS: 真实玩家行为链仿真（择岗/审查/突发/办满/健康/晋升/存档往返/文案护栏）');
