/* ============================================================================
 * L2-services / rest.js —— 3.1.1 健康的恢复途径（玩家主动入口）
 * ----------------------------------------------------------------------------
 * 规格（3.1.1）：健康上限 100、初始 90，四档恢复
 *   ① 免费运动   每月一次，健康 +3，不花钱
 *   ② 修养       3000 元，健康 +8
 *   ③ 疗养       15000 元，健康 +20
 *   ④ 请假一周   健康 +15，但当月事务名额减为 2 件、当年绩效 −3
 * 关键：这是**玩家自己点的动作**，不是随机事件——之前只把数值写进配置没有入口。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var R = {};

  function CFG() { return ST.cfg.econ.healthRecover; }

  R.LIST = [
    { key: 'sportFree', name: '去运动', desc: '下班跑两圈、游个泳。每月一次，不花钱。' },
    { key: 'rest', name: '修养', desc: '请几天假在家缓一缓，住得近还能带家人吃顿饭。' },
    { key: 'sanatorium', name: '疗养', desc: '去疗养院住一周，单位的体检名额也一并用了。' },
    { key: 'leaveWeek', name: '请假一周', desc: '把手头事交出去，彻底断一周。当月只能办 2 件事，当年绩效 −3。' }
  ];

  R.info = function (key) {
    var c = CFG()[key];
    return c ? { cost: c.cost, health: c.health, slots: c.slots, perfPenalty: c.perfPenalty || 0 }
             : { cost: 0, health: 0, slots: 3, perfPenalty: 0 };
  };

  function usedKey(s) { return (s.date.y || 1) + '-' + (s.date.m || 1); }

  /* 用户 m08530⑥：每种恢复方式每月只能选一次；选了「非运动」的方式后，
   * 运动还能再选一次。即各方式按 key 独立计次（运动算一种方式、各限一次）。 */
  function uid(s) {
    s.restUsed = s.restUsed || {};
    var k = usedKey(s), v = s.restUsed[k];
    if (!v || typeof v === 'string') {
      v = { sportFree: v === 'sportFree' ? 1 : 0, rest: 0, sanatorium: 0, leaveWeek: 0 };
    }
    s.restUsed[k] = v;
    return v;
  }
  function nameOf(key) {
    for (var i = 0; i < R.LIST.length; i++) if (R.LIST[i].key === key) return R.LIST[i].name;
    return '恢复';
  }

  R.can = function (s, key) {
    var c = CFG()[key];
    if (!c) return { ok: false, reason: '未知方式' };
    var info = R.info(key);
    if ((s.attrs.health || 0) >= 100) return { ok: false, reason: '身体已经是满的' };
    var u = uid(s);
    if (u[key]) {
      return { ok: false, reason: '本月已经' + nameOf(key) + '过了，每种方式每月只能选一次' };
    }
    if ((s.money || 0) < info.cost) return { ok: false, reason: '存款不够（需 ' + info.cost + ' 元）' };
    return { ok: true, info: info };
  };

  R.apply = function (s, key) {
    var chk = R.can(s, key);
    if (!chk.ok) return chk;
    var info = chk.info;
    s.money = Math.max(0, (s.money || 0) - info.cost);
    s.attrs.health = Math.min(100, (s.attrs.health || 0) + info.health);

    var u = uid(s);
    u[key] = 1;
    if (key === 'leaveWeek') {
      if (s.monthEvents) {
        /* 请假把当月名额减为 2，但不能少于当月必办件数，否则必办做不完会卡死 */
        var reqN = (s.monthEvents.items || []).filter(function (it) {
          return it.required && !(s.monthEvents.done || []).some(function (r) {
            return (r.uid || r.id) === it.uid;
          });
        }).length;
        var want = Math.min(s.monthEvents.slotN || 3, info.slots);
        s.monthEvents.slotN = Math.max(want, reqN);
      }
      s.acc = s.acc || {};
      /* 绩效 −3「按年记一次」（2026-11-09 修）：3.1.1④ 的 −3 是给「今年请了一周假」
       * 这一件事定的价。健康改成月度预算后，玩家可能连着几个月请假保命，
       * 旧写法每次 −3 → 一年 −36，绩效直接击穿合格线，接着被 4.4 连续降级：
       * 实测「运动+请假」这条免费保命路 20 局平均只到副科（3.0 级），
       * 等于把「没钱但想保重身体」的玩家直接判死。按年记一次即与原文口径一致。 */
      if (s.acc.penYear !== s.date.y) {
        s.acc.penYear = s.date.y;
        s.acc.penalty = (s.acc.penalty || 0) + info.perfPenalty;   // −3，每年最多一次
      }
    }
    return { ok: true, health: s.attrs.health, cost: info.cost, gained: info.health };
  };

  ST.svc.rest = R;
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
