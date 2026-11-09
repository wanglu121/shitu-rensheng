/* ============================================================================
 * L2-services/pool.js —— 事件池与投放资格（M2-3 的上半）
 * ----------------------------------------------------------------------------
 * 3.5.5 的原意是「按需投放」，不是「一次性生成一大批」：
 *
 *   pushable = 角色位匹配 ∩ 阶段在闸门内 ∩ 还没被玩够 的模板数
 *   只在 pushable 不足时才补，且补的是**当前能推的**，不是「池子里总数」。
 *
 * 三条出池规则（3.5.12，只有这三条，不引入按龄淘汰）：
 *   ① 玩过（达到 maxPlays）
 *   ② 调部门（换条线后旧线全部出池）
 *   ③ 本局不适用（角色位/阶段不匹配）
 *
 * 另一条硬约束（用户 m10175④：「食品腐坏连出几个月」）：
 *   同一张模板出场后要隔 P.COOL 个月才允许再排（跨月冷却），
 *   池子见底时按「最久没出现」优先，而不是把整库倒回来重复。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = {};

  P.maxPlays = 2;          // 适当放宽，每张模板最多玩2次，缓解极薄条线的重复感
  /* 跨月冷却：同一模板至少间隔 3 个月才能再次投放（用户 m10175④） */
  P.COOL = 3;

  /* ---- 绝对月序：用于冷却判断 ---- */
  P.monthIndex = function (s) {
    var d = (s && s.date) || {};
    return ((d.y || 1) * 12) + (d.m || 1);
  };

  /* ---- 已玩次数表：s.evPlayed = { tplId: n }；s.evLast = { tplId: 绝对月序 } ---- */
  P.played = function (s, tplId) {
    return (s.evPlayed && s.evPlayed[tplId]) || 0;
  };

  P.lastSeen = function (s, tplId) {
    var v = s.evLast && s.evLast[tplId];
    return (v == null) ? null : v;
  };

  /* ---- 露面表：s.evShow = { tplId: 绝对月序 } ----
   * evLast 记的是「办完/放掉」的月份，但池子里反复被推上台面的那件事并没有被办，
   * 于是「食品腐坏连续几个月都出」正是这么来的（用户 m10175④）。
   * 露面即登记，冷却按「最近一次露面」算，不按「最近一次办完」算。 */
  P.shownAt = function (s, tplId) {
    var v = s.evShow && s.evShow[tplId];
    return (v == null) ? null : v;
  };

  P.markShown = function (s, tplId) {
    s.evShow = s.evShow || {};
    s.evShow[tplId] = P.monthIndex(s);
  };

  /* cool 可选：薄条线（本线 lv0 可推模板 < 14 张）把冷却降到 1 个月，
   * 只保「不连出两月」这条硬底线，否则候选被抽空、当月事件数掉到 5 件
   * （repro 种子 2026 的 m16/m18/m20）。由 generate.js 的 coolOf() 传入。 */
  P.inCool = function (s, tplId, cool) {
    var a = P.lastSeen(s, tplId), b = P.shownAt(s, tplId);
    var L = null;
    if (a != null) L = a;
    if (b != null && (L == null || b > L)) L = b;
    if (L == null) return false;
    var C = (cool == null) ? P.COOL : cool;
    return (P.monthIndex(s) - L) < C;
  };

  /* ---- 硬底线：同一模板不许连出两个月 ----
   * 薄条线（具名 28 线条各 8 张，再经角色位/阶段过滤只剩个位数）凑不满 6 件/月时，
   * 宁可只隔一个月再上，也不能让「食品腐坏」这件连出三个月（用户 m10175④）。 */
  P.wasLast = function (s, tplId) {
    var a = P.lastSeen(s, tplId), b = P.shownAt(s, tplId);
    var L = null;
    if (a != null) L = a;
    if (b != null && (L == null || b > L)) L = b;
    if (L == null) return false;
    return L >= (P.monthIndex(s) - 1);
  };

  P.markPlayed = function (s, tplId) {
    s.evPlayed = s.evPlayed || {};
    s.evPlayed[tplId] = (s.evPlayed[tplId] || 0) + 1;
    s.evLast = s.evLast || {};
    s.evLast[tplId] = P.monthIndex(s);
    P.markShown(s, tplId);
  };

  /* ---- fp 级露面表：s.fpShow = { fp: 绝对月序 }
   * 用户 m18422：模板≠具体事件。同一模板换槽位（地名/金额/期限）就是另一件事，
   * 可以再演；但同一个具体事件（fp 相同）不许短期内重现——这是「一模一样」的根。
   * fp 冷却比模板冷却更严（G.FP_COOL 个月），薄条线把模板冷却降到 1 也不许破。 */
  P.fpShownAt = function (s, fp) {
    var v = s.fpShow && s.fpShow[fp];
    return (v == null) ? null : v;
  };
  /* fp 冷却：同一个「具体事件」短期不许重现。
   * 槽位全空的模板（fp 形如 `dev.C1.d||||||`）无论换多少次都是同一段文字，
   * 3 个月后照样「一模一样」——这类按 SLOTLESS_COOL 拉长冷却（调度那条
   * 「宁滥勿缺」兜底仍会在真的没货时放行，不会把每月 6 件饿死）。 */
  var SLOTLESS_COOL = 8;
  /* fp 是 hash，看不出槽位是否为空 —— 由 generate.js 在建条目时用原始串判一次，
   * 记进 s.fpNoSlot。这里同时兼容「直接把原始串当 fp」的调用。 */
  function isSlotless(s, fp) {
    var key = String(fp || '');
    if (s && s.fpNoSlot && s.fpNoSlot[key]) return true;
    return /[|]{6}$/.test(key);
  }
  P.isSlotless = function (s, fp) { return isSlotless(s, fp); };
  /* 一局一次表：s.fpRun = { fp: 1 }
   * 用户 m18422「不应该一模一样」的收口（m22263）：槽位全空的模板，换多少次都是
   * 同一段文字，拉长冷却只是拖延。这类模板一局只演一次——注意 fpRun **不随调部门
   * 清空**（P.purge 不清它），因为「这局已经看过」是整局的记忆，不是本条线的记忆。
   * 真正的货源荒仍由名额兜底的「冷 fp 最后放行」兜住，不会把每月 6 件饿死。 */
  P.fpRunSeen = function (s, fp) { return !!(fp && s.fpRun && s.fpRun[fp]); };
  P.markFpRun = function (s, fp) {
    if (!fp) return;
    s.fpRun = s.fpRun || {};
    s.fpRun[fp] = 1;
  };
  P.fpInCool = function (s, fp, cool) {
    if (!fp) return false;
    if (isSlotless(s, fp) && P.fpRunSeen(s, fp)) return true;   /* 一局只演一次 */
    var L = P.fpShownAt(s, fp);
    if (L == null) return false;
    var c = (cool == null ? 3 : cool);
    if (isSlotless(s, fp)) c = Math.max(c, SLOTLESS_COOL);
    return (P.monthIndex(s) - L) < c;
  };
  P.markFpShown = function (s, fp) {
    if (!fp) return;
    s.fpShow = s.fpShow || {};
    s.fpShow[fp] = P.monthIndex(s);
    if (isSlotless(s, fp)) P.markFpRun(s, fp);
  };

  /* ---- 调部门即净化：整张已玩表清空（换条线了，旧线的事不该再演）---- */
  P.purge = function (s) {
    s.evPlayed = {};
    s.evSkip = {};
    s.evLast = {};
    s.evShow = {};
    s.fpShow = {};
  };

  /* ---- 可推池（未玩够 + 角色位/阶段匹配）----
   * 冷却（P.COOL）只约束「什么时候能端到台面上」，不约束「能不能补进池子」。
   * 若这里也挡冷却，池子会被补不满：可推模板只有十来张时，6 件/月 × 冷却 2 月
   * 需求 18 张，池子逐月枯竭，最后每月只剩保底 1 件反复重播（用户 m10175④ 的真问题）。
   * 补池用全部未玩够的模板，端上台面时由 generate.pickFromPool 判冷却。 */
  P.pushable = function (s, list) {
    var pool = ST.svc.inst.pickable(s, list);
    return pool.filter(function (t) { return P.played(s, t.id) < P.maxPlays; });
  };

  /* ---- 「放一放」加权出池（用户 m01260）----
   * 放一放之后结合事件类型加权，增加出池概率：
   *   p = min(0.85, 1 − (1 − base)^k)，base 按来源域取，k＝被放次数。 */
  P.dropRate = function (t, k) {
    var base = { incident: 0.40, bureau: 0.35, people: 0.25, cross: 0.30, key: 0 }[t.source || 'bureau'];
    if (base == null) base = 0.30;
    var p = 1 - Math.pow(1 - base, k);
    return Math.min(0.85, p);
  };

  /* ---- 抽 n 张：权重 = 少玩过的优先 × 来源/紧急度 × 放一放衰减 ----
   * 返回 [{tplId, uid}] 的候选（uid 由调用方按局面分配）。 */
  P.draw = function (s, n, list) {
    n = n || 6;
    var rng = ST.svc.rng.stream(s, 'draw');
    var pool = P.pushable(s, list);

    /* 若可推池不足：不再「整库倒回来重复」（用户 m10175④：食品腐坏连出几个月），
     * 而是按「最久没出现」排 - 冷却期外的优先，实在不够才续用冷却期内的。 */
    if (pool.length < n) {
      var all = ST.svc.inst.pickable(s, list);
      var now = P.monthIndex(s);
      var lastOf = function (t) {
        var v = P.lastSeen(s, t.id);
        return (v == null) ? -99999 : v;
      };
      var fresh = all.filter(function (t) { return (now - lastOf(t)) >= P.COOL; });
      var ranked = (fresh.length >= n ? fresh : all).slice();
      ranked.sort(function (a, b) { return lastOf(a) - lastOf(b); });
      if (ranked.length) pool = ranked;
    }

    /* 来源配额（用户 2026-11-10）：内容库 bureau 737 / people 139 / cross 81 / key 62，
     * 纯按条数加权会让六张卡几乎清一色「上级下发」（截图实证 6/6）。
     * 用 1/sqrt(条数) 回拉：上级下发仍是最常见来源，但不再独占。
     * 只改相对概率，不动来源语义，也不动单条的档位与结算。 */
    var srcCount = {};
    pool.forEach(function (t) {
      var k = t.source || 'bureau';
      srcCount[k] = (srcCount[k] || 0) + 1;
    });
    function srcWeight(t) {
      var c = srcCount[t.source || 'bureau'] || 1;
      return 1 / Math.sqrt(c);
    }
    /* 单来源硬上限：同一个月最多占一半（6 件 → 3 件）。
     * 上游来源池真的只剩一种时才放行，不会把名额饿空。 */
    var SRC_CAP = Math.max(1, Math.ceil(n / 2));

    var scored = pool.map(function (t) {
      var k = (s.evSkip && s.evSkip[t.id]) || 0;
      if (k > 0 && rng.next() < P.dropRate(t, k)) return null;      // 被放掉的这次不出
      var rarity = 1 / (1 + P.played(s, t.id));                     // 没玩过的更容易出
      var urg = (t.source === 'key') ? 2.2 : (t.decay ? 1.15 : 1);
      var phaseBias = 1 + 0.04 * Math.min(3, (s.lv || 0));           // 职级越高越容易碰到靠后阶段
      
      /* 针对 Bug 2：对近期露面过的事件大幅降低权重，避免「连出几个月」 */
      var lastShow = P.shownAt(s, t.id);
      var monthsAgo = lastShow ? (P.monthIndex(s) - lastShow) : 999;
      var recencyPen = monthsAgo < 3 ? 0.1 : (monthsAgo < 6 ? 0.5 : 1);

      /* A5 两轴耦合（P0180）：条线基础权重（上手度档由 pickable 侧体现）× f（风味契合）
       * × g（发展档议题修正），合计约 0.56–1.56 倍；只调概率与量级，不碰 pv。 */
      var axW = 1;
      if (ST.svc.worldaxis) axW = ST.svc.worldaxis.weight(t.line || 'gov', s);

      /* 副职分管领域（用户 m19446）：命中本岗位分管业务簇的模板加权，
       * 让每月端出来的事情和副职的分管口子强相关（1.5×——不到碾压，
       * 仍保留兜底跨线补位的空间）。 */
      var duties = (s.post && s.post.clusters) || null;
      var dW = 1;
      if (duties && duties.indexOf(t.cluster) >= 0) dW = 1.6;

      return { t: t, w: rarity * urg * phaseBias * recencyPen * axW * dW * srcWeight(t) * (0.85 + 0.3 * rng.next()) };
    }).filter(Boolean);

    if (scored.length < n) {
      /* 放一放把池子放空了，兜底补回 */
      pool.forEach(function (t) {
        if (scored.length >= n) return;
        if (scored.some(function (x) { return x.t.id === t.id; })) return;
        scored.push({ t: t, w: 0.5 });
      });
    }

    /* 加权不重复抽样（带单来源上限） */
    var picks = [];
    var srcUsed = {};
    while (picks.length < n && scored.length) {
      /* 已达上限的来源先从候选里摘出去；若摘完就空了（池子只剩这一种），
       * 退回全量候选，保证每月 6 件不饿腹。 */
      var cands = scored.filter(function (x) {
        var k = x.t.source || 'bureau';
        return (srcUsed[k] || 0) < SRC_CAP;
      });
      if (!cands.length) cands = scored;
      var tot = cands.reduce(function (a, x) { return a + x.w; }, 0);
      var r = rng.next() * tot, acc = 0, pick = cands[cands.length - 1];
      for (var i = 0; i < cands.length; i++) {
        acc += cands[i].w;
        if (r <= acc) { pick = cands[i]; break; }
      }
      picks.push(pick.t);
      srcUsed[pick.t.source || 'bureau'] = (srcUsed[pick.t.source || 'bureau'] || 0) + 1;
      var at = scored.indexOf(pick);
      if (at >= 0) scored.splice(at, 1);
    }
    return picks;
  };

  /* ---- 覆盖度诊断（跑批用）---- */
  P.diag = function (s, list) {
    var all = ST.svc.inst.pickable(s, list);
    var push = P.pushable(s, list);
    return {
      role: ST.svc.inst.roleOf(s),
      lv: s.lv,
      gate: ST.svc.inst.gateOf(s.lv || 0),
      pickable: all.length,
      pushable: push.length,
      played: Object.keys(s.evPlayed || {}).length
    };
  };

  ST.svc = ST.svc || {};
  ST.svc.pool = P;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
