/* ============================================================================
 * L5-content / matters / sup.js —— Matter：一轮监督合力的备案、审计、监察与公益诉讼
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

  M.define('sup-cycle', {
    title: '一轮监督合力的备案、审计、监察与公益诉讼',
    domain: ['office_affairs', 'justice'],
    source: 'stage',
    initiator: 'peer',
    liability: '监督线责任',

    /* 关注方随阶段由 transitions 改强度（后果从关注方算） */
    watchers: [
      { type: 'peer', strength: 0.4 },
      { type: 'disc', strength: 0.3 }
    ],

    stages: ['备案审查', '审计签批', '监察建议', '公益诉讼'],

    /* 格位覆盖五角色位，合法 sysCls */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@npc'],

    /* 切片 = 职责骨架（ref lk.* 模板）× 事实血肉（本事项关注方/阶段） */
    slices: {
      '备案审查|C': { ref: 'lk.sup1', flesh: { phase: '备案·越权审查', watcher: 'peer' } },
      '备案审查|D': { ref: 'lk.sup1', flesh: { phase: '备案·越权审查', watcher: 'peer' } },
      '审计签批|D': { ref: 'lk.sup2', flesh: { phase: '审计·瞒报查实', watcher: 'disc' } },
      '审计签批|M': { ref: 'lk.sup2', flesh: { phase: '审计·瞒报查实', watcher: 'disc' } },
      '监察建议|C': { ref: 'lk.sup3', flesh: { phase: '建议·起草跟踪', watcher: 'disc' } },
      '监察建议|E': { ref: 'lk.sup3', flesh: { phase: '建议·起草跟踪', watcher: 'disc' } },
      '公益诉讼|E': { ref: 'lk.sup4', flesh: { phase: '诉讼·合力决定', watcher: 'peer' } },
      '公益诉讼|P': { ref: 'lk.sup4', flesh: { phase: '诉讼·合力决定', watcher: 'peer' } }
    },

    /* 转移表：any 正常推进；poor 触发关注方强度上升；idle 放一放仍推进 */
    transitions: {
      '备案审查': {
        any: '审计签批',
        poor: { stage: '审计签批', watchers: [
          { type: 'disc', strength: 0.7 }
        ] },
        idle: '审计签批'
      },
      '审计签批': {
        any: '监察建议',
        poor: { stage: '监察建议', watchers: [
          { type: 'disc', strength: 0.85 }
        ] },
        idle: '监察建议'
      },
      '监察建议': {
        any: '公益诉讼',
        poor: { stage: '公益诉讼', watchers: [
          { type: 'peer', strength: 0.6 },
          { type: 'mass', strength: 0.4 }
        ] },
        idle: '公益诉讼'
      },
      '公益诉讼': { any: null }
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
