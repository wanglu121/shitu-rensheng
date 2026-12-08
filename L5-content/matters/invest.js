/* ============================================================================
 * L5-content / matters / invest.js —— 第二条 Matter：政府投资立项与预算衔接
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线 / 关注方模型 / 三源生成」+ REDESIGN 5.1。
 * 2026-12-08 批次3-4：把 link_invest 四环链迁成第二条 Matter。
 *
 * 绞杀式：旧 link 链（linkage.js 的 lk_invest + link-chain-b.js 的 lk.inv1~4）
 * 保留不动作回退；本文件只声明 Matter，与 budget-cycle 并存于 matter 注册表。
 * 职责骨架复用现有 lk.inv* 模板（ref 引用），不重写四档内容。
 *
 * 事项身份随阶段变：发改核备案(C/D) → 财政追加概算(D) → 政府常务会(E) →
 *   民大年度审查准备(C)。同一件事四个切面、不同格位看到不同侧面。
 * 关注方演化：立项期平级部门衔接(peer) → 超概算期上级关注(upper) →
 *   常务会本职责任(self) → 审查期群众/民大(mass)。
 * 三源：stage（事项推进到阶段）——本链同预算链，是事项阶段推进的典型。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;   /* L0 注册表，架构正位后不再依赖 L2 服务层 */
  if (!M) return;   /* matter.js 未加载时静默跳过（加载顺序保护） */

  M.define('invest-cycle', {
    title: '一宗政府投资的立项、追加与年度审查',
    domain: ['urban', 'fin', 'gov', 'npc'],
    source: 'stage',
    initiator: 'peer',
    liability: '投资线责任',

    /* 关注方：可多个、带强度，随阶段由 transitions 改强度（后果从关注方算） */
    watchers: [
      { type: 'peer', strength: 0.4 },   /* 发改/自然资源/环保：跨部门衔接 */
      { type: 'upper', strength: 0.3 }   /* 上级：超概算要批 */
    ],

    stages: ['立项备案', '追加概算', '常务审议', '年度审查'],

    /* 格位用合法 sysCls，覆盖五角色位，使任一开局身份都能在自己阶段撞见事项 */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@npc'],

    /* 切片 = 职责骨架（ref lk.inv* 模板）× 事实血肉（本事项关注方/阶段）。
     * 同一阶段对所有常见角色位提供切面，职责骨架同源、动作原型复用。 */
    slices: {
      '立项备案|C': { ref: 'lk.inv1', flesh: { phase: '立项·经办核备案', watcher: 'peer' } },
      '立项备案|D': { ref: 'lk.inv1', flesh: { phase: '立项·副职把关', watcher: 'peer' } },
      '追加概算|D': { ref: 'lk.inv2', flesh: { phase: '概算·财政追加', watcher: 'upper' } },
      '追加概算|M': { ref: 'lk.inv2', flesh: { phase: '概算·主官签批', watcher: 'upper' } },
      '常务审议|E': { ref: 'lk.inv3', flesh: { phase: '常务·协调把关', watcher: 'self' } },
      '常务审议|M': { ref: 'lk.inv3', flesh: { phase: '常务·主持定调', watcher: 'self' } },
      '年度审查|C': { ref: 'lk.inv4', flesh: { phase: '审查·经办拟稿', watcher: 'mass' } },
      '年度审查|P': { ref: 'lk.inv4', flesh: { phase: '审查·民大准备', watcher: 'mass' } }
    },

    /* 转移表：any 正常推进；poor 触发关注方强度上升（上级盯紧/群众介入）；
     * idle 是"放一放"——切面不递给玩家但事项继续走。 */
    transitions: {
      '立项备案': {
        any: '追加概算',
        poor: { stage: '追加概算', watchers: [{ type: 'upper', strength: 0.7 }, { type: 'peer', strength: 0.6 }] },
        idle: '追加概算'
      },
      '追加概算': {
        any: '常务审议',
        poor: { stage: '常务审议', watchers: [{ type: 'upper', strength: 0.85 }] },
        idle: '常务审议'
      },
      '常务审议': {
        any: '年度审查',
        poor: { stage: '年度审查', watchers: [{ type: 'mass', strength: 0.5 }] },
        idle: '年度审查'
      },
      '年度审查': { any: null }   /* 走完自然收束 */
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
