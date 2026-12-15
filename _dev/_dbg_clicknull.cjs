'use strict';
/* 插桩探针：统计 G.resolve 返回 null 的各分支命中情况（点击无效 bug 定位）。
 * 复刻 player-sim-test 的真实玩家行为链，包一层 resolve 记录分支。 */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, G = ST.svc.gen, PUN = ST.svc.punish, PR = ST.svc.promote;
var R = ST.svc.rest, O = ST.svc.office, PP = ST.svc.postpath, EV = ST.view.events;

/* ---- 分支插桩 ---- */
var hits = {
  B1_over: 0, B2_noItem: 0, B3_noSlot: 0, B4_required: 0, B5_noOpt: 0,
  B6_pending: 0, B6_checkOpt: 0, B6_meeting: 0, ok: 0
};
var B4_invisible = 0;   /* B4 命中但 UI 三个锁都不亮 → 玩家看不见原因 */
var B4_samples = [];
var B6_samples = [];
var origResolve = G.resolve;
G.resolve = function (s, uid, optIdx, meetingAction) {
  if (s.over) { hits.B1_over++; return null; }
  var item = ((s.monthEvents && s.monthEvents.items) || []).filter(function (it) { return it.uid === uid; })[0];
  if (!item) { hits.B2_noItem++; return null; }
  if (!item.noSlot && G.slotsLeft(s) <= 0) { hits.B3_noSlot++; return null; }
  var reqBlock = !item.required && !item.chain && !item.follow && !item.derived &&
    G.instances(s).some(function (ins) { return ins.required && !ins.done; });
  if (reqBlock) {
    hits.B4_required++;
    /* UI 视角：这三把锁是否亮？ */
    var uiReq = EV.requiredLeft(s) > 0, uiInc = EV.incidentPending(s);
    var uiLock = uiReq || uiInc || !!s.pendingReview || !!s.pendingOffer || G.slotsLeft(s) <= 0;
    if (!uiLock) {
      B4_invisible++;
      if (B4_samples.length < 8) {
        var blockers = G.instances(s).filter(function (ins) { return ins.required && !ins.done; });
        B4_samples.push({
          seed: s.seed, at: s.date.y + '-' + s.date.m, uid: uid, tplId: item.tplId,
          uiReq: uiReq, uiInc: uiInc,
          blockers: blockers.map(function (b) {
            return { uid: b.uid, tplId: b.tplId, incident: !!b.incident, follow: !!b.follow,
              derived: !!b.derived, inQueue: !!(s.monthEvents.incidentQueue || []).some(function (q) { return q === b.uid; }) };
          })
        });
      }
    }
    return null;
  }
  var ins = G.byUid(s, uid), opt = ins && ins.opts[optIdx];
  if (!opt || !Number.isInteger(optIdx)) { hits.B5_noOpt++; return null; }
  if (ST.svc.decision) {
    var errs = ST.svc.template.checkOptionInstance(ins, opt);
    if (errs.length) {
      hits.B6_checkOpt++;
      if (B6_samples.length < 8) B6_samples.push({ seed: s.seed, at: s.date.y + '-' + s.date.m, tplId: ins.tplId, errs: errs });
      return null;
    }
    var pending = ST.svc.decision.before(s, item, ins, opt, meetingAction);
    if (!pending) { hits.B6_pending++; return null; }
    hits.ok++;
    /* 真正执行原 resolve（其内部再走一遍 before，无副作用差异） */
    return origResolve(s, uid, optIdx, meetingAction);
  }
  hits.ok++;
  return origResolve(s, uid, optIdx, meetingAction);
};

/* ---- 模拟主循环（同 player-sim-test）---- */
var SEEDS = [];
for (var i = 0; i < 12; i++) SEEDS.push(1000 + i * 7919);
var MODES = ['good', 'mix', 'lazy'];
var MAX_MONTHS = 60;
var monthsPlayed = 0;

SEEDS.forEach(function (seed, si) {
  MODES.forEach(function (mode) {
    var s;
    try { s = E.newRun(seed + si * 13, {}); ST.svc.entry.accept(s); } catch (e) { return; }
    for (var m = 0; m < MAX_MONTHS; m++) {
      try {
        if (s.over) break;
        var guard = 0;
        while (s.pendingOffer && guard++ < 5) {
          if (!E.resolvePending(s, mode === 'lazy' ? 'worst' : mode === 'mix' ? 'rand' : 'best')) break;
        }
        if (s.pendingReview) PUN.resolveReview(s, mode === 'lazy' ? 'refuse' : mode === 'mix' ? 'partial' : 'full');
        if (s.over) break;
        if (!s.over) EV.autoPlay(s, mode);
        if (prof_care(mode) && R && R.can) {
          if (s.attrs.health < 55 && R.can(s, 'rest')) R.apply(s, 'rest');
          else if (R.can(s, 'sportFree')) R.apply(s, 'sportFree');
        }
        if (PR.canApply && !s.pendingOffer) {
          var ca = PR.canApply(s);
          if (ca && ca.ok && !PUN.frozen(s)) {
            var pr = PR.tryPromote(s);
            if (pr && pr.called && pr.ok) E.beginPromotion(s, pr);
          }
        }
        E.nextMonth(s);
        monthsPlayed++;
      } catch (e) { break; }
    }
  });
});

function prof_care(mode) { return mode !== 'lazy'; }

console.log('===== resolve 分支命中统计（' + SEEDS.length * MODES.length + ' 局 × 最多 ' + MAX_MONTHS + ' 月，共 ' + monthsPlayed + ' 月）=====');
Object.keys(hits).forEach(function (k) { console.log('  ' + k.padEnd(14) + hits[k]); });
console.log('\nB4 命中但 UI 无任何锁（隐形软锁）: ' + B4_invisible);
B4_samples.forEach(function (x) { console.log('  ' + JSON.stringify(x)); });
console.log('\nB6 checkOpt 样本:');
B6_samples.forEach(function (x) { console.log('  ' + JSON.stringify(x)); });
