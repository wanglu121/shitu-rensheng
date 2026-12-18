/* ============================================================================
 * L2-services / perf.js —— 年度绩效结算（4.1）
 * ----------------------------------------------------------------------------
 * 口径来源：用户在 m01617 给定（取代此前自拟的 4.1 线性公式）。现行数值取 cfg.score.perf
 * （2026-11-08 校准：合格档位分 5→6、良好 7.5→8、不合格线 55→50，缘由见 score.js 注释）：
 *
 *   每办成一件事，按所选选项的档位计分（不合格 0 / 合格 6 / 良好 8 / 优秀 10），
 *   年度绩效 = 当年所有已办事件档位分的平均值 × 10（换算到 0~100）。
 *
 *   例：10 件事，2 件合格、5 件良好、3 件优秀
 *       2×6 + 5×8 + 3×10 = 12 + 40 + 30 = 82 → 绩效 82
 *
 * 为什么是平均而不是累加：一年办 48 件事（4 件/月），累加会把分数顶到 400 分；
 * 平均值天然落在 0~100，与 4.2 的四个分档、6.9 的 f₁=绩效/100 直接对齐。
 *
 * 分档（4.2，左闭右开）：不合格 [0,50) / 合格 [50,70) / 良好 [70,90) / 优秀 [90,100]
 *
 * 注意：**事件档位 ≠ 绩效分档**。
 *   - 事件档位（tier）：poor / pass / good / great —— 决定这一件事办得怎么样；
 *   - 绩效分档（band）：fail / pass / good / excellent —— 决定这一年整体，由分数百分比切出来。
 *   两者名字相近但含义不同，切勿混用同一个映射表。
 *
 * 状态侧：本年度累加器放 s.acc，每年 1 月清零：
 *   { sum, count, byTier:{poor,pass,good,great} }
 * ========================================================================== 
 * 边界（第3步）：本文件是旧岗位的档位绩效入口；新 Matter 核心不得调用，
 * 新核心绩效只经 ST.svc.matterCore.applyLedger 进入当年 perfYear。
*/
(function (ST) {
  'use strict';

  var P = ST.svc = ST.svc || {};
  var PERF = P.perf = {};

  function cfg() { return ST.cfg.score.perf; }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function freshAcc() {
    return { sum: 0, count: 0, byTier: { poor: 0, pass: 0, good: 0, great: 0 } };
  }

  /* 年度累加器：每次进入新年时调用 */
  PERF.resetYear = function (s) {
    s.acc = freshAcc();
    return s.acc;
  };

  /* 记一件事的档位分。tier 为事件侧档位（poor/pass/good/great）。
   *
   * size 为事件规模（0.5＝科员的小事，2.0＝要事，见各模板 size 字段）。
   * 它只做**轻微**区分（0.95~1.10），不再是主因 ——
   * 绩效衡量的是「办得怎么样」，不是「办得多重要」。
   * 用户口径（2026-11-08）：「绩效是办事能力，就算做的再是杂事，
   * 能把事情办好就很不错了。」
   *
   * 旧实现直接乘 size（模板实际均值约 0.55），把「全年每件都办妥」压到
   * 27~28 分，低于 4.2 的 fail/pass 线 50 → 每年被 4.4「绩效不合格」暂缓晋升
   * → 圆融路线三十年连一级都升不上去。那是记账错，不是设计。
   *
   * 「8 件里挑哪 4 件」的差别不靠绩效承担：它落在面板（GDP/财政）、
   * 关系（来源加成）、以及「没办的那 4 件」的搁置代价上（见 effect.js）。 */
  PERF.addTier = function (s, tier, size, score) {
    var t = cfg().tierScore;
    if (typeof t[tier] !== 'number') return 0;
    if (!s.acc || typeof s.acc.sum !== 'number') s.acc = freshAcc();
    var z = (typeof size === 'number' && size > 0) ? size : 1;
    var w = 0.90 + 0.10 * Math.max(0.5, Math.min(2.5, z));
    /* 决策式结算（2026-12-08）：score 为该决定类型的绩效分（cfg.settle.decisions）；
     * 未给出时沿用档位分。 */
    var base = (typeof score === 'number' && score >= 0 && score <= 10) ? score : t[tier];
    var v = base * w;
    s.acc.sum += v;
    s.acc.count += 1;
    s.acc.byTier[tier] = (s.acc.byTier[tier] || 0) + 1;
    return v;
  };

  /* 年度绩效分：平均档位分 × 10 */
  PERF.yearScore = function (s, year) {
    var C = cfg();
    var a = (s.acc && typeof s.acc.count === 'number') ? s.acc : freshAcc();
    var avg = a.count > 0 ? (a.sum / a.count) : (C.emptyScore / C.scale);
    /* 年度修正：请假一周等会把当年绩效往下压（3.1.1 ④ 绩效 −3） */
    var pen = (s.acc && typeof s.acc.penalty === 'number') ? s.acc.penalty : 0;
    var score = clamp(Math.round(avg * C.scale) + pen, C.clamp[0], C.clamp[1]);
    var rawScore = score;
    var cap = ST.svc.punish && ST.svc.punish.perfCapScore(s, year);
    if (cap != null) score = Math.min(score, cap);
    return {
      score: score,
      rawScore: rawScore,
      band: PERF.band(score),
      parts: {
        count: a.count,
        sum: +a.sum.toFixed(2),
        avg: +avg.toFixed(2),
        byTier: a.byTier
      }
    };
  };

  /* 分档（4.2 左闭右开） */
  PERF.band = function (score) {
    var b = cfg().bands;
    if (score < b.pass[0]) return 'fail';
    if (score < b.good[0]) return 'pass';
    if (score < b.excellent[0]) return 'good';
    return 'excellent';
  };

  PERF.bandName = { fail: '不合格', pass: '合格', good: '良好', excellent: '优秀' };

  /* 单项档位名（事件侧） */
  PERF.tierName = { poor: '不合格', pass: '合格', good: '良好', great: '优秀' };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
