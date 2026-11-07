/* ============================================================================
 * L2-services / worldaxis.js —— 3.4.6 两轴派生（风味轴 + 发展档成因轴）
 * ----------------------------------------------------------------------------
 * 规格（P0175-P0176）：
 *   · 风味/成因与地名同源，由世界树同一种子派生，全自动、可复现；
 *   · 物化区域节点时按（种子, 路径, 已定经济档）加权掷骰取得成因。
 * 做法：纯函数——(seed, band) → { flavor, cause }，同种子同结果。
 * 开局挂 engine.newRun（s.worldAxis），出池加权挂 pool.js P.draw。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var WA = {};

  /* 与 worldtree.js 同一套 FNV-1a 哈希，保证跨端一致 */
  function hash32(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h >>> 0;
  }

  /* 开局派生：风味 6 选 1（均匀），成因 6 选 1（按经济档加权：
   * T1 发达偏「区位/政策/产业基础」，T3 欠发达偏「资源/历史包袱/人口外流」） */
  WA.derive = function (seed, band, tier) {
    var E = ST.cfg.econ;
    var CO = E && E.coupling ? E.coupling : null;
    var seeds = String(seed >>> 0);
    var flavor = CO ? CO.flavors[hash32(seeds + '|fl|' + band) % CO.flavors.length] : null;
    var cause = null;
    if (CO) {
      var w;
      if (tier === 'T1') w = { location: 3, policy: 3, resource: 1, industry: 3, legacy: 1, population: 2 };
      else if (tier === 'T3') w = { location: 1, policy: 1, resource: 3, industry: 1, legacy: 3, population: 3 };
      else w = { location: 2, policy: 2, resource: 2, industry: 2, legacy: 2, population: 2 };
      var total = 0, k;
      for (k in w) if (Object.prototype.hasOwnProperty.call(w, k)) total += w[k];
      var x = hash32(seeds + '|cause|' + band + '|' + tier) % total;
      var pick2 = null, acc = 0;
      for (k in w) {
        acc += w[k];
        if (x < acc) { pick2 = k; break; }
      }
      cause = pick2 || CO.causes[0];
    }
    return { flavor: flavor, cause: cause };
  };

  /* f：条线在本风味的契合度（P0180：契合 1.3 / 中性 1.0 / 弱契合 0.7）。
   * 弱契合（0.7）：本风味有明确偏向（flavorFit 非空）且条线不在其中 → 与风味弱契合 */
  WA.fOf = function (lineId, s) {
    var E = ST.cfg.econ, CO = E && E.coupling;
    if (!CO || !s || !s.worldAxis) return 1;
    var fit = CO.flavorFit && CO.flavorFit[s.worldAxis.flavor];
    if (!fit) return 1;
    var FD = CO.fDefault || { fit: 1.3, neutral: 1.0, weak: 0.7 };
    if (fit.indexOf(lineId) >= 0) return FD.fit;
    return FD.weak;
  };

  /* g：条线对本局「发展档议题 + 经济档议题」的修正（P0177/P0180：
   * 命中 1.2 / 中性 1.0 / 与禀赋冲突 0.8） */
  WA.gOf = function (lineId, s) {
    var E = ST.cfg.econ, CO = E && E.coupling;
    if (!CO || !s) return 1;
    var GD = CO.gDefault || { hit: 1.2, neutral: 1.0, conflict: 0.8 };
    var w = 1;
    /* 成因轴命中（P0176 产业后果/风险钩子） */
    var ch = CO.causeHit && CO.causeHit[(s.worldAxis && s.worldAxis.cause) || ''];
    if (ch) {
      if (ch.indexOf(lineId) >= 0) w = Math.max(w, GD.hit);
      else w *= GD.neutral; /* 中性不变 */
    }
    /* 经济档议题修正（P0177 总表） */
    var tier = s.pay && s.pay.region;
    var gT = CO.g && tier && CO.g[tier];
    if (gT) {
      if (gT.hit && gT.hit.indexOf(lineId) >= 0) w = Math.max(w, GD.hit);
      else if (gT.conflict && gT.conflict.indexOf(lineId) >= 0) w = Math.min(w, GD.conflict);
    }
    return w;
  };

  /* 出池权重乘子 f×g（P0180：合计约 0.56–1.56 倍；只调概率与量级，不碰 pv） */
  WA.weight = function (lineId, s) {
    return WA.fOf(lineId, s) * WA.gOf(lineId, s);
  };

  ST.svc = ST.svc || {};
  ST.svc.worldaxis = WA;
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
