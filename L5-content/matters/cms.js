/* ============================================================================
 * L5-content / matters / cms.js —— Matter：一轮委员会决策的考察、表决、协调与报告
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

  M.define('cms-cycle', {
    title: '一轮委员会决策的考察、表决、协调与报告',
    domain: ['office_affairs', 'justice'],
    source: 'stage',
    initiator: 'upper',
    liability: '委员会程序责任',

    /* 关注方随阶段由 transitions 改强度（后果从关注方算） */
    watchers: [
      { type: 'upper', strength: 0.5 },
      { type: 'peer', strength: 0.3 }
    ],

    stages: ['干部考察', '酝酿表决', '政法协调', '重大报告'],

    /* 格位覆盖五角色位，合法 sysCls */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@npc'],

    /* 切片 = 职责骨架（ref lk.* 模板）× 事实血肉（本事项关注方/阶段） */
    slices: {
      '干部考察|C': { ref: 'lk.cmn1', flesh: { phase: '考察·材料写实', watcher: 'upper' } },
      '干部考察|D': { ref: 'lk.cmn1', flesh: { phase: '考察·材料写实', watcher: 'upper' } },
      '酝酿表决|P': { ref: 'lk.cmn2', flesh: { phase: '表决·一人一票', watcher: 'peer' } },
      '酝酿表决|M': { ref: 'lk.cmn2', flesh: { phase: '表决·一人一票', watcher: 'peer' } },
      '政法协调|D': { ref: 'lk.cmn3', flesh: { phase: '协调·定程序不定案', watcher: 'disc' } },
      '政法协调|E': { ref: 'lk.cmn3', flesh: { phase: '协调·定程序不定案', watcher: 'disc' } },
      '重大报告|M': { ref: 'lk.cmn4', flesh: { phase: '报告·先报后开工', watcher: 'mass' } },
      '重大报告|P': { ref: 'lk.cmn4', flesh: { phase: '报告·先报后开工', watcher: 'mass' } }
    },

    /* 转移表：any 正常推进；poor 触发关注方强度上升；idle 放一放仍推进 */
    transitions: {
      '干部考察': {
        any: '酝酿表决',
        poor: { stage: '酝酿表决', watchers: [
          { type: 'upper', strength: 0.8 }
        ] },
        idle: '酝酿表决'
      },
      '酝酿表决': {
        any: '政法协调',
        poor: { stage: '政法协调', watchers: [
          { type: 'peer', strength: 0.7 },
          { type: 'disc', strength: 0.5 }
        ] },
        idle: '政法协调'
      },
      '政法协调': {
        any: '重大报告',
        poor: { stage: '重大报告', watchers: [
          { type: 'mass', strength: 0.7 }
        ] },
        idle: '重大报告'
      },
      '重大报告': { any: null }
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
