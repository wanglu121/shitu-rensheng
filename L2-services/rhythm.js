/* ============================================================================
 * L2-services / rhythm.js —— 投放节奏的月度统计（可观测层，零影响抽卡）
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-GAMEPLAY 第六章四层 + M1 判据「节奏分层投放」。
 * 2026-12-12 M1 #6。
 *
 * 职责边界（守反模式 5 + 用户"纯随机、不要策略填充"口径）：
 *   · 只读本月已投放的事件结构，按 L0-config/rhythm.js 的四层分类汇总；
 *   · 写入 s.rhythmLog 供 UI/探针观察"蛰伏—机遇—危机—跃迁"的呼吸感；
 *   · **不改 pool.draw 权重、不改 rng 流、不改卡数、不阻塞任何投放**——这是观测层，
 *     不是配额控制器。四层的实际配比由长局探针验证，不靠这里强行拉平。
 *
 * 挂点：engine.js 的 refreshEvents() 之后调 R.record(s) 一行。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var C = ST.cfg && ST.cfg.rhythm;
 var R = ST.svc = ST.svc || {};
  R = ST.svc.rhythm = ST.svc.rhythm || {};

  R.LOG_CAP = 360;   /* 30 年 ×12，覆盖一整局；再多无观测价值，防存档膨胀 */

  /* 记一个月：从 s.monthEvents.items 派生四层分布，落 s.rhythmLog。
   * items 为空（如游戏结束月）记全 0，不抛错。 */
  R.record = function (s) {
    if (!s || !C) return null;
    if (!Array.isArray(s.rhythmLog)) s.rhythmLog = [];
    /* 四层依据在 instances（带 source/line/matter/link/incident），
     * 不是 monthEvents.items（只有 uid/tplId）——探针实测确认。 */
    var ins = (ST.svc.gen && ST.svc.gen.instances) ? ST.svc.gen.instances(s) : null;
    var cnt = (ST.cfg.rhythmCount && ins)
      ? ST.cfg.rhythmCount(ins)
      : { daily: 0, opportunity: 0, crisis: 0, mainline: 0 };
    var entry = {
      y: (s.date && s.date.y) || 0,
      m: (s.date && s.date.m) || 0,
      daily: cnt.daily, opportunity: cnt.opportunity,
      crisis: cnt.crisis, mainline: cnt.mainline
    };
    s.rhythmLog.push(entry);
    if (s.rhythmLog.length > R.LOG_CAP) s.rhythmLog.shift();
    return entry;
  };

  /* 查询：某月记录 / 全序列 / 近 n 月汇总。供 UI 与探针取用。 */
  R.of = function (s, y, m) {
    var log = (s && s.rhythmLog) || [];
    return log.filter(function (e) { return e.y === y && (m == null || e.m === m); });
  };
  R.recent = function (s, n) {
    var log = (s && s.rhythmLog) || [];
    return log.slice(-(n || 12));
  };
  R.sum = function (s, n) {
    var arr = R.recent(s, n);
    var out = { daily: 0, opportunity: 0, crisis: 0, mainline: 0 };
    arr.forEach(function (e) {
      ['daily', 'opportunity', 'crisis', 'mainline'].forEach(function (k) { out[k] += (e[k] || 0); });
    });
    return out;
  };

  /* 老档兼容：无 rhythmLog 字段时按现有 monthEvents 补记一条当前月（不回填历史，
   * 因为历史结构已不可考；真源存档策略"旧档补默认结构"）。 */
  R.ensure = function (s) {
    if (s && !Array.isArray(s.rhythmLog)) s.rhythmLog = [];
    return s;
  };
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
