/* ============================================================================
 * L2-services / panel.js —— 面板的派生量（每月末重算）
 * ----------------------------------------------------------------------------
 * 9 格里只有 4 格会被事件直接改动（gdp / budget / env / debt，见 settle.panelDelta），
 * 其余 5 格是「派生量」，不该自己乱跳，但也不能永远不动：
 *
 *   常住人口    —— 跟 GDP 弱相关（产业起来了人回来，GDP 塌了人外流），弹性 0.3
 *   居民收入    —— 跟 GDP 相关，弹性 0.5（增长的果实传导到居民，但慢于总量）
 *   工业地价    —— 跟 GDP 相关，弹性 0.4
 *   举债成本    —— 看债务率（debt/gdp）：越过 0.8 的警戒线开始抬升
 *   可用地块    —— 用掉就不再回来（只由具体事件扣减，本文件不碰）
 *
 * 基准值 base 在开局时快照一次，之后都按「相对开局倍数」算，避免连年复利漂移。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var PN = ST.svc.panel = {};

  PN.snapshot = function (s) {
    s.panelBase = {
      gdp: s.panels.gdp, income: s.panels.income,
      landPrice: s.panels.landPrice, finCost: s.panels.finCost,
      pop: s.panels.pop, debt: s.panels.debt
    };
  };

  function clampPanel(key, v) {
    var P = (ST.cfg.panel && ST.cfg.panel.panels) || [];
    for (var i = 0; i < P.length; i++) {
      if (P[i].key !== key) continue;
      var lo = typeof P[i].min === 'number' ? P[i].min : 0;
      var hi = typeof P[i].max === 'number' ? P[i].max : 1e9;
      return Math.max(lo, Math.min(hi, v));
    }
    return v;
  }

  PN.derive = function (s) {
    if (!s.panelBase) PN.snapshot(s);
    var B = s.panelBase, g = B.gdp > 0 ? s.panels.gdp / B.gdp : 1;
    if (!isFinite(g) || g <= 0) g = 0.01;
    var gp = function (e) { return Math.pow(g, e); };

    if (typeof s.panels.income === 'number') {
      s.panels.income = clampPanel('income', B.income * gp(0.5));
    }
    if (typeof s.panels.landPrice === 'number') {
      s.panels.landPrice = clampPanel('landPrice', B.landPrice * gp(0.4));
    }
    if (typeof s.panels.pop === 'number') {
      /* 人口只做小幅修正：开局值当作长期均衡，最多 ±8% */
      var k = Math.max(0.92, Math.min(1.08, gp(0.3)));
      s.panels.pop = clampPanel('pop', B.pop * k);
    }
    /* 举债成本：债务率越过 0.8 之后每 0.1 抬 1 个百分点 */
    if (typeof s.panels.debt === 'number' && s.panels.gdp > 0) {
      var ratio = s.panels.debt / s.panels.gdp;
      var warn = (ST.cfg.panel.debtRatio && ST.cfg.panel.debtRatio.warnAt) || 0.8;
      var extra = Math.max(0, ratio - warn) * 10;
      s.panels.finCost = clampPanel('finCost', B.finCost + extra);
    }
    return s.panels;
  };

  PN.debtRatio = function (s) {
    if (!s.panels.gdp) return 0;
    return s.panels.debt / s.panels.gdp;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
