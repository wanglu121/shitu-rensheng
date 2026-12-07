/* ============================================================================
 * L5-content / matters / budget.js —— 示范 Matter：预算与决算审批链
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线 / 关注方模型 / 三源生成」+ REDESIGN 5.1。
 * 2026-12-07 批次3-2：把现有 lk_budget 四环链迁成第一条 Matter 示范。
 *
 * 绞杀式：旧 link 链（linkage.js 的 lk_budget + link-chain-a.js 的 lk.bud1~4）
 * 保留不动作回退；本文件只声明 Matter，generate 挂新通道并存（下一刀接投放）。
 * 职责骨架复用现有 lk.bud* 模板（ref 引用），不重写四档内容。
 *
 * 事项身份随阶段变：财政经办编草案(C) → 政府正职定调报民大(M) →
 *   议长末位表态主持审议(P) → 审计副职决算再报告(D)。同一件事四个切面。
 * 关注方随阶段演化：编制期上级的强度低 → 上会期上级/民大盯得紧 → 决算期纪检介入。
 * 三源：stage（事项推进到阶段）——本链是事项阶段推进的典型。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.svc && ST.svc.matter;
  if (!M) return;   /* matter.js 未加载时静默跳过（加载顺序保护） */

  M.define('budget-cycle', {
    title: '一宗年度预算的编制、审议与决算',
    domain: ['fin', 'gov', 'npc'],
    source: 'stage',
    initiator: 'upper',
    liability: '本线责任',

    /* 关注方：可多个、带强度，随阶段由 transitions 改强度（后果从关注方算） */
    watchers: [
      { type: 'upper', strength: 0.3 },   /* 上级：预算要过关 */
      { type: 'self', strength: 0.4 }     /* 本职：经办/主官各自的分内责任 */
    ],

    stages: ['编制草案', '政府定调', '民大审议', '决算审计'],

    /* 格位用合法 sysCls（gov/party/legal/disc/npc），部门身份由 ref 模板自带 */
    cast: ['C@gov', 'M@gov', 'P@npc', 'D@gov'],

    /* 切片 = 职责骨架（ref 现有 lk.bud* 模板）× 事实血肉（本事项关注方/阶段） */
    slices: {
      '编制草案|C@gov': { ref: 'lk.bud1', flesh: { phase: '编制', watcher: 'upper' } },
      '政府定调|M@gov': { ref: 'lk.bud2', flesh: { phase: '定调', watcher: 'upper' } },
      '民大审议|P@npc': { ref: 'lk.bud3', flesh: { phase: '审议', watcher: 'mass' } },
      '决算审计|D@gov': { ref: 'lk.bud4', flesh: { phase: '决算', watcher: 'disc' } }
    },

    /* 转移表：any 正常推进；poor 档触发关注方强度上升（上级盯紧/纪检介入）；
     * idle 是"放一放"——切面不递给玩家但事项继续走（世界真理：漏掉的自己变烂）。 */
    transitions: {
      '编制草案': {
        any: '政府定调',
        poor: { stage: '政府定调', watchers: [{ type: 'upper', strength: 0.7 }] },
        idle: '政府定调'
      },
      '政府定调': {
        any: '民大审议',
        poor: { stage: '民大审议', watchers: [{ type: 'upper', strength: 0.85 }, { type: 'mass', strength: 0.4 }] },
        idle: '民大审议'
      },
      '民大审议': {
        any: '决算审计',
        poor: { stage: '决算审计', watchers: [{ type: 'disc', strength: 0.6 }] },
        idle: '决算审计'
      },
      '决算审计': { any: null }   /* 走完自然收束 */
    }
  });
})(window.ST);
