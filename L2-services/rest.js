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
    { key: 'sanatorium', name: '疗养', desc: '去疗养院住一周，单位的体检名额也一并用了。' }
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
      v = { sportFree: v === 'sportFree' ? 1 : 0, rest: 0, sanatorium: 0 };
    }
    s.restUsed[k] = v;
    return v;
  }
  function nameOf(key) {
    for (var i = 0; i < R.LIST.length; i++) if (R.LIST[i].key === key) return R.LIST[i].name;
    return '恢复';
  }

  R.can = function (s, key) {
    if (s.over) return { ok: false, reason: '本局已结束' };
    var c = CFG()[key];
    if (!c) return { ok: false, reason: '未知方式' };
    var info = R.info(key);
    if ((s.attrs.health || 0) >= 100) return { ok: false, reason: '身体已经是满的' };
    var u = uid(s);
    /* 每月限量（2026-11-12）：免费运动一次 + 付费（修养/疗养）一次 + 至多两次。
     * 旧档「请假一周」不限次 → 干事的人被迫月月请假保命；现改为有限次恢复，
     * 干事的人靠免费运动 +3 基本持平，不必月月花钱。 */
    var total = (u.sportFree || 0) + (u.rest || 0) + (u.sanatorium || 0);
    if (total >= 2) {
      return { ok: false, reason: '每月最多休整两次（免费运动一次、付费一次）' };
    }
    if (key === 'sportFree') {
      if (u.sportFree) {
        return { ok: false, reason: '本月已经运动过了，免费恢复每月一次' };
      }
    } else {
      /* rest / sanatorium 同属「付费恢复」，每月合计一次（二选一） */
      if (u.rest || u.sanatorium) {
        return { ok: false, reason: '付费休整每月只能一次（修养或疗养二选一）' };
      }
    }
    /* 与面板总现金同口径（干净+非法所得可支用）。 */
    var haveCash = ST.svc.asset && ST.svc.asset.totalCash
      ? ST.svc.asset.totalCash(s) : Math.max(0, s.money || 0);
    if (haveCash < info.cost) return { ok: false, reason: '存款不够（需 ' + info.cost + ' 元）' };
    return { ok: true, info: info };
  };

  R.apply = function (s, key) {
    var chk = R.can(s, key);
    if (!chk.ok) return chk;
    var info = chk.info;
    if (info.cost > 0 && ST.svc.asset && ST.svc.asset.payCash)
      ST.svc.asset.payCash(s, info.cost);
    else s.money = Math.max(0, (s.money || 0) - info.cost);
    if (info.cost > 0 && ST.svc.asset && ST.svc.asset.spend) ST.svc.asset.spend(s, info.cost);
    if (info.cost > 0 && ST.svc.asset && ST.svc.asset.log)
      ST.svc.asset.log(s, 'rest', -info.cost, '休整·' + nameOf(key));
    /* 休整回健康走 core.health 单账（数据策略：健康单账）：
     * 先对账外部 attrs 改动，再按实际回升量（封顶 100）入账，
     * applyHealthDelta 双写 attrs.health 并落 healthLog 一条。 */
    var gained = info.health;
    if (s.core2 && ST.svc.matterCore && ST.svc.matterCore.applyHealthDelta) {
      var mc = ST.svc.matterCore;
      var before = mc.healthOf(s.core2, s);
      gained = Math.min(100, before + info.health) - before;
      mc.applyHealthDelta(s.core2, gained, s, '休整：' + nameOf(key));
    } else {
      var beforeAttrs = s.attrs.health || 0;
      s.attrs.health = Math.min(100, beforeAttrs + info.health);
      gained = s.attrs.health - beforeAttrs;
    }

    var u = uid(s);
    u[key] = 1;
    return { ok: true, health: s.attrs.health, cost: info.cost, gained: gained };
  };

  ST.svc.rest = R;
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
