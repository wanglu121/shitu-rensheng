/* ============================================================================
 * L5-content / matters / jsd.js —— Matter：一宗职务犯罪的调查、移送、判决与以案促改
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

  M.define('jsd-cycle', {
    title: '一宗职务犯罪的调查、移送、判决与以案促改',
    domain: ['justice', 'office_affairs'],
    source: 'stage',
    initiator: 'disc',
    liability: '监察线责任',

    /* 关注方随阶段由 transitions 改强度（后果从关注方算） */
    watchers: [
      { type: 'disc', strength: 0.6 },
      { type: 'upper', strength: 0.3 }
    ],

    stages: ['监察调查', '移送起诉', '法院判决', '以案促改'],

    /* 格位覆盖五角色位，合法 sysCls */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@npc'],

    /* 切片 = 职责骨架（ref lk.* 模板）× 事实血肉（本事项关注方/阶段） */
    slices: {
      '监察调查|D': { ref: 'lk.jsd1', flesh: { phase: '调查·留置审批', watcher: 'disc' } },
      '监察调查|C': { ref: 'lk.jsd1', flesh: { phase: '调查·留置审批', watcher: 'disc' } },
      '移送起诉|E': { ref: 'lk.jsd2', flesh: { phase: '移送·证据时限', watcher: 'disc' } },
      '移送起诉|D': { ref: 'lk.jsd2', flesh: { phase: '移送·证据时限', watcher: 'disc' } },
      '法院判决|M': { ref: 'lk.jsd3', flesh: { phase: '判决·舆论量刑', watcher: 'mass' } },
      '法院判决|P': { ref: 'lk.jsd3', flesh: { phase: '判决·舆论量刑', watcher: 'mass' } },
      '以案促改|D': { ref: 'lk.jsd4', flesh: { phase: '促改·建机制', watcher: 'upper' } },
      '以案促改|M': { ref: 'lk.jsd4', flesh: { phase: '促改·建机制', watcher: 'upper' } }
    },

    /* 转移表：any 正常推进；poor 触发关注方强度上升；idle 放一放仍推进 */
    transitions: {
      '监察调查': {
        any: '移送起诉',
        poor: { stage: '移送起诉', watchers: [
          { type: 'disc', strength: 0.9 }
        ] },
        idle: '移送起诉'
      },
      '移送起诉': {
        any: '法院判决',
        poor: { stage: '法院判决', watchers: [
          { type: 'mass', strength: 0.6 },
          { type: 'disc', strength: 0.8 }
        ] },
        idle: '法院判决'
      },
      '法院判决': {
        any: '以案促改',
        poor: { stage: '以案促改', watchers: [
          { type: 'upper', strength: 0.7 }
        ] },
        idle: '以案促改'
      },
      '以案促改': { any: null }
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
