/* ============================================================================
 * L0-config / rhythm.js —— 事件投放节奏分层（四层分类，纯数据 + 纯函数）
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-GAMEPLAY 第六章「事件投放的节奏分层（避免重复感）」——
 *   | 日常 | 多数 | 维持运转、攒小账 | 报销、值班、群众来访 |
 *   | 机遇 | 少量 | 改变轨迹的窗口 | 上级视察、试点机会、考察提名 |
 *   | 危机 | 少量 | 紧张与代价 | 突发事故、审计线索、舆情 |
 *   | 主线 | 少量 | 事项链节点，不可跳过 | 项目链、政治任务 |
 *   + 第九章：节奏分层依赖 matter 投放策略，落 M1。
 *
 * 落地口径（用户 2026-12-12 授权按目标自定，守四句准则 + 反模式 5）：
 *   ① 这是**描述性分类**，不是规范性配额——不覆盖「除衍生/关联外纯随机、不要策略
 *      填充」的已验证抽卡口径（pool.draw），不改权重、不改 rng、不改卡数；
 *   ② 四层从现有字段**派生**，不给近 3000 张卡逐张打标签（进化不另起炉灶）：
 *      主线 = matter/link/derive/危机链实例（结构性强、不可跳过）
 *      危机 = incident 突发 / crisis 线
 *      机遇 = bureau/key 上级交办、视察、考察窗口
 *      日常 = own/people/cross 维持运转、群众来访、跨部门会签
 *   ③ 月结把已发生的四层分布记入档案 s.rhythmLog（可观测、可探针验证「呼吸感」）。
 * 依赖方向：L0 纯数据，不引用任何 L2 服务；分类函数吃普通对象。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var R = ST.cfg = ST.cfg || {};

  R.rhythm = {
    layers: ['daily', 'opportunity', 'crisis', 'mainline'],
    name: { daily: '日常', opportunity: '机遇', crisis: '危机', mainline: '主线' },
    /* 定性占比（真源只给"多数/少量"，此处落为可调初值；仅用于观测参照，不强制配额）。
     * 长局校准以 _probe_rhythm 的实测分布为准，不据此改抽卡权重。 */
    target: { daily: 0.60, opportunity: 0.20, crisis: 0.12, mainline: 0.08 }
  };

  /* 从实例/模板派生节奏层。优先级：结构性标记(Matter/链/突发) > line > source。
   * 一个实例只落一层（主类），避免重复计数；联动的"机遇中的危机"由 source 次类表达。 */
  R.rhythmOf = function (x) {
    if (!x) return null;
    /* 主线：事项链 / 项目链 / 派生 / follow 环，均"不可跳过" */
    if (x.matter || x.link || x.derived || x.follow) return 'mainline';
    /* 危机：独立突发通道 / 危机线 */
    if (x.incident || x.line === 'crisis' || x.noSlot) return 'crisis';
    if (x.line === 'link' || x.line === 'derive' || x.line === 'follow' || x.line === 'trap') return 'mainline';
    /* 机遇：上级交办 / 关键窗口 / 巡视考察 */
    if (x.source === 'bureau' || x.source === 'key') return 'opportunity';
    /* 日常：本职 / 群众 / 跨部门（含 value 兜底） */
    return 'daily';
  };

  /* 汇总一组实例（monthEvents.items 或 instances）到四层计数。 */
  R.rhythmCount = function (items) {
    var out = { daily: 0, opportunity: 0, crisis: 0, mainline: 0 };
    (items || []).forEach(function (x) {
      var L = R.rhythmOf(x);
      if (L) out[L]++;
    });
    return out;
  };
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
