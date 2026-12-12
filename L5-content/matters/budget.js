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
  var M = ST.matter;   /* L0 注册表，架构正位后不再依赖 L2 服务层 */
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

    /* 格位用合法 sysCls（gov/party/legal/disc/npc），部门身份由 ref 模板自带；
     * 覆盖五角色位，使任一开局身份都能在自己阶段撞见事项 */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@npc'],

    /* 切片 = 职责骨架（ref 现有 lk.bud* 模板）× 事实血肉（本事项关注方/阶段）。
     * 同一阶段对所有五个角色位都提供切面——真源"同一件事在不同格位看到不同侧面"：
     * 经办摸底(C)、副职协调(D/E)、主官拍板(M)、主官议事(P) 各取各的片，
     * 只是职责骨架同源于该阶段的 lk.bud* 模板（affair×seat 动作原型复用）。
     * 这样任一开局身份都能在自己角色对应的阶段撞见这条事项，不会因角色固定而错过全程。 */
    slices: {
      '编制草案|C': { ref: 'lk.bud1', flesh: { phase: '编制·经办摸底', watcher: 'upper' } },
      '编制草案|D': { ref: 'lk.bud1', flesh: { phase: '编制·副职协调', watcher: 'upper' } },
      '政府定调|E': { ref: 'lk.bud2', flesh: { phase: '定调·常务把关', watcher: 'upper' } },
      '政府定调|M': { ref: 'lk.bud2', flesh: { phase: '定调·主官拍板', watcher: 'upper' } },
      '民大审议|P': { ref: 'lk.bud3', flesh: { phase: '审议·末位表态', watcher: 'mass' } },
      '民大审议|M': { ref: 'lk.bud3', flesh: { phase: '审议·政府报告', watcher: 'mass' } },
      '决算审计|D': { ref: 'lk.bud4', flesh: { phase: '决算·审计副职', watcher: 'disc' } },
      '决算审计|C': { ref: 'lk.bud4', flesh: { phase: '决算·经办核账', watcher: 'disc' } },
      /* M1 #5：theme-chain-budget 的「同一份预算×格位分化」并入本链——
       * 用 sysCls 细化的合法键增补，不覆盖已验证的 lk.bud* 切面（回归探针断言其 ref）。
       * inst.build 对带 variants 的 xsys.B3.a 按格位取变体，呈现科员/副科长/科长/局长之别。 */
      '编制草案|C@gov.staff': { ref: 'xsys.B3.a', flesh: { phase: '编底表·科员', watcher: 'self' } },
      '编制草案|D@gov.inner': { ref: 'xsys.B3.a', flesh: { phase: '核口径·副科长', watcher: 'self' } },
      '编制草案|C@gov.inner': { ref: 'xsys.B3.a', flesh: { phase: '定科室盘子·科长', watcher: 'self' } },
      '政府定调|D@gov.dept':  { ref: 'xsys.B3.a', flesh: { phase: '审配套·分管副局长', watcher: 'peer' } },
      '政府定调|M@gov.dept':  { ref: 'xsys.B3.a', flesh: { phase: '定机关方案·局长', watcher: 'self' } },
      '民大审议|D@party':     { ref: 'xsys.B3.a', flesh: { phase: '协调·委员会专职副', watcher: 'upper' } },
      '决算审计|M@legal':     { ref: 'xsys.B3.a', flesh: { phase: '程序与廉洁风险·法检监', watcher: 'disc' } },
      '决算审计|D@npc':      { ref: 'xsys.B3.a', flesh: { phase: '跟踪检查·民大副职', watcher: 'mass' } }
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
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
