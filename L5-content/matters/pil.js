/* ============================================================================
 * L5-content / matters / pil.js —— Matter：一宗生态环境公益诉讼的立案、督促、起诉与修复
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

  M.define('pil-cycle', {
    title: '一宗生态环境公益诉讼的立案、督促、起诉与修复',
    domain: ['justice', 'agri_water'],
    source: 'stage',
    initiator: 'mass',
    liability: '公益诉讼线责任',

    /* 关注方随阶段由 transitions 改强度（后果从关注方算） */
    watchers: [
      { type: 'mass', strength: 0.5 },
      { type: 'peer', strength: 0.3 }
    ],

    stages: ['立案拟诉', '督促履职', '检委会起诉', '判项执行'],

    /* 格位覆盖五角色位，合法 sysCls */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@npc'],

    /* 切片 = 职责骨架（ref lk.* 模板）× 事实血肉（本事项关注方/阶段） */
    slices: {
      '立案拟诉|C': { ref: 'lk.pil1', flesh: { phase: '立案·线索筛选', watcher: 'mass' } },
      '立案拟诉|D': { ref: 'lk.pil1', flesh: { phase: '立案·线索筛选', watcher: 'mass' } },
      '督促履职|D': { ref: 'lk.pil2', flesh: { phase: '督促·履职到场', watcher: 'mass' } },
      '督促履职|C': { ref: 'lk.pil2', flesh: { phase: '督促·履职到场', watcher: 'mass' } },
      '检委会起诉|E': { ref: 'lk.pil3', flesh: { phase: '起诉·检委会决定', watcher: 'peer' } },
      '检委会起诉|P': { ref: 'lk.pil3', flesh: { phase: '起诉·检委会决定', watcher: 'peer' } },
      '判项执行|M': { ref: 'lk.pil4', flesh: { phase: '执行·生态修复', watcher: 'mass' } },
      '判项执行|C': { ref: 'lk.pil4', flesh: { phase: '执行·生态修复', watcher: 'mass' } }
    },

    /* 转移表：any 正常推进；poor 触发关注方强度上升；idle 放一放仍推进 */
    transitions: {
      '立案拟诉': {
        any: '督促履职',
        poor: { stage: '督促履职', watchers: [
          { type: 'mass', strength: 0.8 }
        ] },
        idle: '督促履职'
      },
      '督促履职': {
        any: '检委会起诉',
        poor: { stage: '检委会起诉', watchers: [
          { type: 'peer', strength: 0.7 },
          { type: 'mass', strength: 0.6 }
        ] },
        idle: '检委会起诉'
      },
      '检委会起诉': {
        any: '判项执行',
        poor: { stage: '判项执行', watchers: [
          { type: 'mass', strength: 0.85 }
        ] },
        idle: '判项执行'
      },
      '判项执行': { any: null }
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
