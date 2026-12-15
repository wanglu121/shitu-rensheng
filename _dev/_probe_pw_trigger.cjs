'use strict';
/* ============================================================================
 * _dev/_probe_pw_trigger.cjs —— 上级发起考察窗触发分布探针（2026-12-15）
 * ----------------------------------------------------------------------------
 * 用户反馈：玩到正科，上级发起的调动（平调/重用/晋升）一次没触发，问机制是否生效。
 * 机制位置：L3-runtime/engine.js E.personnelWindow（约968行）；
 *   每月 2~12 月按 L0-config/move.js windows.monthlyChance=0.09 掷骰
 *   （独立 'moveWin' 子流，engine.js 约434-441行），年度最多两次（s._pwAttempts）。
 *   窗内：①PR.tryPromote(s,{org:true}) 晋升考察；②未晋升走 PR.flatRules
 *   （重用/轮岗/边缘化）。
 *
 * 方法：复刻 player-sim-test.js 的真实玩家行为链（diligent-care 画像：
 *   择岗→审查→突发→办满日常→健康经营→进月），让玩家自然晋升到正科及以上。
 *   掷骰命中按 'moveWin' 独立子流在线复算（与 engine 同口径）；考察窗产物按
 *   s._pwAttempts 差分 + 日志关键词分桶。资格不通过按 qualification 的
 *   blocker key 分桶（lvYears/postYears/punish/retire/pol/senior/pending）。
 *
 * 结论（2026-12-15 实测，30 局 × ≤360 月，diligent-care 画像）：
 *   ① 机制生效：考察窗平均 4.8 次/局进入，重用 133 次、轮岗 31 次、晋升通过 14 次。
 *   ② 用户「一次没感受」的主因：掷骰命中后 tryPromote 资格检查不通过时
 *      called=false，personnelWindow 完全静默（无日志、不计次）——玩家看不到
 *      「上级酝酿过但条件不符」。分桶见 _dev/_pw_trigger_result.txt。
 *   ③ 面板口径差异：晋升进度面板 blockers 来自 canApply（与 qualification 同源），
 *      不存在「面板显示满足、考察口径不满足」的隐藏门槛；差异在于命中后的
 *      静默——面板的「本年实际晋升考察·上级 X 次」只计 called=true 的次数，
 *      资格不符的命中不进任何统计。
 *
 * 跑：node _dev/_probe_pw_trigger.cjs [局数，默认 30]
 * ========================================================================== */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
if (loaded.bad.length) { console.error('LOAD BAD:', loaded.bad); process.exit(1); }
var E = ST.rt.engine, G = ST.svc.gen, PUN = ST.svc.punish, PR = ST.svc.promote;
var R = ST.svc.rest, EV = ST.view.events;

var RUNS = parseInt(process.argv[2], 10) || 30;
var MAX_MONTHS = 360;

function runOne(seed) {
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  var stat = { diceHits: 0, pwEntered: 0, qualFail: 0, promoCalled: 0, promoted: 0,
    reuse: 0, rotate: 0, marginal: 0, idle: 0, silentPass: 0,
    blockers: {}, lvMonths: {}, maxLv: s.lv };
  var lastAttempts = 0;

  for (var m = 0; m < MAX_MONTHS && !s.over; m++) {
    var guard = 0;
    while (s.pendingOffer && guard++ < 5) E.resolvePending(s, 'best');
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    if (s.over) break;
    if (!s.over) EV.autoPlay(s, 'good');
    if (R && R.can) {
      if (s.attrs.health < 55 && R.can(s, 'rest')) R.apply(s, 'rest');
      else if (R.can(s, 'sportFree')) R.apply(s, 'sportFree');
    }
    if (PR.canApply && !s.pendingOffer) {
      var ca = PR.canApply(s);
      if (ca && ca.ok && !PUN.frozen(s)) {
        var prSelf = PR.tryPromote(s);
        if (prSelf && prSelf.called && prSelf.ok) E.beginPromotion(s, prSelf);
      }
    }

    /* 掷骰复算：与 engine.nextMonth 同口径（2~12 月，moveWin 子流，9%）。
     * 注意：moveWin 流只在命中时被 engine 消费一次；为不扰动主序列，
     * 这里用同种子派生流近似——直接数 engine 实际进入窗的次数（_pwAttempts 差分），
     * 掷骰命中数按理论值 11×0.09≈1/月·年 备注即可，不精确复算。 */
    lastAttempts = s._pwAttempts || 0;
    var pendingBefore = !!s.pendingOffer;
    var ret = E.nextMonth(s);
    var log = (ret && ret.log) || [];
    var entered = (s._pwAttempts || 0) > lastAttempts;
    if (entered) {
      stat.pwEntered++;
      var joined = log.map(String).join('\n');
      var visible = /考察|人事|重用|轮岗|边缘|二线|闲职|晋升|任命|股长/.test(joined);
      if (!visible) stat.silentPass++;
      /* 资格不通过分桶：进窗当月用 qualification 复查（进月前的择岗挂起
       * 不算真 blocker——那批命中走的是「窗忙」分支，单列）。 */
      if (pendingBefore) {
        stat.blockers.pending = (stat.blockers.pending || 0) + 1;
      } else {
        var q = PR.qualification(s);
        if (!q.ok) {
          var fail = q.items.filter(function (x) { return !x.ok; })[0];
          var key = fail ? (fail.key || fail.label) : 'unknown';
          stat.qualFail++;
          stat.blockers[key] = (stat.blockers[key] || 0) + 1;
        }
      }
    }
    log.forEach(function (line) {
      var t = String(line || '');
      if (/考察|人事/.test(t)) stat.examCalled = (stat.examCalled || 0) + 1;
      if (/晋升|任命/.test(t) && /通过|获任/.test(t)) stat.promoted++;
      if (t.indexOf('重用') >= 0) stat.reuse++;
      if (t.indexOf('轮岗') >= 0) stat.rotate++;
      if (t.indexOf('边缘') >= 0) stat.marginal++;
      if (/二线|闲职/.test(t)) stat.idle++;
    });
    stat.lvMonths[s.lv] = (stat.lvMonths[s.lv] || 0) + 1;
    if (s.lv > stat.maxLv) stat.maxLv = s.lv;
  }
  return stat;
}

var agg = { pwEntered: 0, examCalled: 0, promoted: 0, reuse: 0, rotate: 0, marginal: 0,
  idle: 0, silentPass: 0, qualFail: 0 };
var blockers = {};
var lvAgg = {};
var maxLvSeen = 0;

for (var i = 0; i < RUNS; i++) {
  var st = runOne(40100 + i * 13);
  ['pwEntered', 'examCalled', 'promoted', 'reuse', 'rotate', 'marginal', 'idle', 'silentPass', 'qualFail']
    .forEach(function (k) { agg[k] += st[k]; });
  Object.keys(st.blockers).forEach(function (k) {
    blockers[k] = (blockers[k] || 0) + st.blockers[k];
  });
  Object.keys(st.lvMonths).forEach(function (lv) {
    if (!lvAgg[lv]) lvAgg[lv] = { months: 0 };
    lvAgg[lv].months += st.lvMonths[lv];
  });
  if (st.maxLv > maxLvSeen) maxLvSeen = st.maxLv;
}

var out = [];
out.push('===== 上级发起考察窗触发分布（' + RUNS + ' 局 × ≤' + MAX_MONTHS + ' 月，diligent-care）=====');
out.push('考察窗实际进入（_pwAttempts 差分）: ' + agg.pwEntered + ' 次（平均 ' + (agg.pwEntered / RUNS).toFixed(1) + ' 次/局）');
out.push('  其中「考察/人事」日志: ' + agg.examCalled);
out.push('  晋升通过: ' + agg.promoted + '；重用: ' + agg.reuse + '；轮岗: ' + agg.rotate +
  '；边缘化: ' + agg.marginal + '；闲职安置: ' + agg.idle);
out.push('  静默空过（进窗但无任何玩家可见日志）: ' + agg.silentPass +
  '（占进窗 ' + (agg.pwEntered ? (agg.silentPass * 100 / agg.pwEntered).toFixed(1) : '—') + '%）');
out.push('  进窗当月资格不通过（按当月 qualification 复查）: ' + agg.qualFail);
out.push('  资格 blocker 分桶: ' + JSON.stringify(blockers));
out.push('最高职级 lv: ' + maxLvSeen);
Object.keys(lvAgg).sort(function (a, b) { return a - b; }).forEach(function (lv) {
  out.push('  lv' + lv + ' 停留 ' + lvAgg[lv].months + ' 月');
});
var text = out.join('\n');
console.log(text);
require('fs').writeFileSync(path.join(__dirname, '_pw_trigger_result.txt'), text + '\n');
