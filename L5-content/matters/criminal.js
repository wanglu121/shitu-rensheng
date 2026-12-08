/* ============================================================================
 * L5-content / matters / criminal.js —— Matter：一宗刑案的侦查、批捕、审判与执行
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

  M.define('criminal-cycle', {
    title: '一宗刑案的侦查、批捕、审判与执行',
    domain: ['justice'],
    source: 'stage',
    initiator: 'disc',
    liability: '司法线责任',

    /* 关注方随阶段由 transitions 改强度（后果从关注方算） */
    watchers: [
      { type: 'disc', strength: 0.4 },
      { type: 'peer', strength: 0.3 }
    ],

    stages: ['侦查攻坚', '批捕把关', '审判量刑', '执行兑现'],

    /* 格位覆盖五角色位，合法 sysCls */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@npc'],

    /* 切片 = 职责骨架（ref lk.* 模板）× 事实血肉（本事项关注方/阶段） */
    slices: {
      '侦查攻坚|D': { ref: 'lk.cri1', flesh: { phase: '侦查·证据与口径', watcher: 'disc' } },
      '侦查攻坚|C': { ref: 'lk.cri1', flesh: { phase: '侦查·证据与口径', watcher: 'disc' } },
      '批捕把关|E': { ref: 'lk.cri2', flesh: { phase: '批捕·卷宗把关', watcher: 'peer' } },
      '批捕把关|D': { ref: 'lk.cri2', flesh: { phase: '批捕·卷宗把关', watcher: 'peer' } },
      '审判量刑|M': { ref: 'lk.cri3', flesh: { phase: '审判·审委会表态', watcher: 'mass' } },
      '审判量刑|P': { ref: 'lk.cri3', flesh: { phase: '审判·审委会表态', watcher: 'mass' } },
      '执行兑现|D': { ref: 'lk.cri4', flesh: { phase: '执行·权益兑现', watcher: 'mass' } },
      '执行兑现|C': { ref: 'lk.cri4', flesh: { phase: '执行·权益兑现', watcher: 'mass' } }
    },

    /* 转移表：any 正常推进；poor 触发关注方强度上升；idle 放一放仍推进 */
    transitions: {
      '侦查攻坚': {
        any: '批捕把关',
        poor: { stage: '批捕把关', watchers: [
          { type: 'disc', strength: 0.8 },
          { type: 'peer', strength: 0.5 }
        ] },
        idle: '批捕把关'
      },
      '批捕把关': {
        any: '审判量刑',
        poor: { stage: '审判量刑', watchers: [
          { type: 'peer', strength: 0.7 },
          { type: 'mass', strength: 0.4 }
        ] },
        idle: '审判量刑'
      },
      '审判量刑': {
        any: '执行兑现',
        poor: { stage: '执行兑现', watchers: [
          { type: 'mass', strength: 0.7 }
        ] },
        idle: '执行兑现'
      },
      '执行兑现': { any: null }
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
