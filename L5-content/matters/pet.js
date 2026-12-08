/* ============================================================================
 * L5-content / matters / pet.js —— Matter：一件重复访的受理、接访、回访与定调
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线 / 关注方模型」+ REDESIGN 5.1。
 * 2026-12-08 批次3 批量迁移：旧 link 链保留作回退，本文件只声明 Matter。
 * 职责骨架复用现有 lk.* 模板（ref 引用），不重写内容；每阶段两角色切片
 * 覆盖 C/D/E/M/P，任一开局身份都能在自己阶段撞见事项。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;   /* L0 注册表，架构正位后不再依赖 L2 服务层 */
  if (!M) return;

  M.define('pet-cycle', {
    title: '一件重复访的受理、接访、回访与定调',
    domain: ['livelihood'],
    source: 'stage',
    initiator: 'mass',
    liability: '信访线责任',

    /* 关注方随阶段由 transitions 改强度（后果从关注方算） */
    watchers: [
      { type: 'mass', strength: 0.6 },
      { type: 'upper', strength: 0.2 }
    ],

    stages: ['热线受理', '接访下访', '回访索果', '政府定调'],

    /* 格位覆盖五角色位，合法 sysCls */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@npc'],

    /* 切片 = 职责骨架（ref lk.* 模板）× 事实血肉（本事项关注方/阶段） */
    slices: {
      '热线受理|C': { ref: 'lk.pet1', flesh: { phase: '受理·重复访', watcher: 'mass' } },
      '热线受理|D': { ref: 'lk.pet1', flesh: { phase: '受理·重复访', watcher: 'mass' } },
      '接访下访|D': { ref: 'lk.pet2', flesh: { phase: '接访·现场秩序', watcher: 'mass' } },
      '接访下访|C': { ref: 'lk.pet2', flesh: { phase: '接访·现场秩序', watcher: 'mass' } },
      '回访索果|D': { ref: 'lk.pet3', flesh: { phase: '回访·办结率与实情', watcher: 'mass' } },
      '回访索果|E': { ref: 'lk.pet3', flesh: { phase: '回访·办结率与实情', watcher: 'mass' } },
      '政府定调|M': { ref: 'lk.pet4', flesh: { phase: '定调·兜底还是截访', watcher: 'upper' } },
      '政府定调|P': { ref: 'lk.pet4', flesh: { phase: '定调·兜底还是截访', watcher: 'upper' } }
    },

    /* 转移表：any 正常推进；poor 触发关注方强度上升；idle 放一放仍推进 */
    transitions: {
      '热线受理': {
        any: '接访下访',
        poor: { stage: '接访下访', watchers: [
          { type: 'mass', strength: 0.85 }
        ] },
        idle: '接访下访'
      },
      '接访下访': {
        any: '回访索果',
        poor: { stage: '回访索果', watchers: [
          { type: 'mass', strength: 0.9 },
          { type: 'upper', strength: 0.4 }
        ] },
        idle: '回访索果'
      },
      '回访索果': {
        any: '政府定调',
        poor: { stage: '政府定调', watchers: [
          { type: 'upper', strength: 0.75 }
        ] },
        idle: '政府定调'
      },
      '政府定调': { any: null }
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
