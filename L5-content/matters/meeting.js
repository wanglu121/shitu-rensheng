/* ============================================================================
 * L5-content / matters / meeting.js —— 示范 Matter ⑤「一次专题议事」
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线 / 关注方模型 / 三源生成」+ REDESIGN 5.1。
 * 2026-12-12 M1 #5：把 theme-chain-meeting 的「会议 × 事务 × 格位 × 地方」四维组合
 *   原型升格为 Matter。
 *
 * 绞杀式（四句准则一）：内容零重写——slices.ref 指向现成的 xsys.M3.a
 *   （theme-chain-meeting 模板），inst.build 按格位 variantOf 取变体文案；
 *   旧模板保留、仍在日常池被消费。本文件只声明编排。
 *
 * 注意力口径（用户 2026-12-12）：会议只是工具，该出现才出现——事项按阶段推进到玩家
 *   格位才投切面，不设固定会议周期、不因会议周期阻塞晋升。这与 M1-4 年度节点口径一致。
 *
 * 格位语义：一份议事，拟议题(C 备材料) → 报配套(D 分管副) → 调资源(E 常务) →
 *   出方案(M 部门主官) → 集体决策(M 主官/P 委员会集中) → 前置把关(P) → 监督回写(M 法检民大)。
 * 三源：source=mechanism（上级交办议事信号）——实际来路路由生成规则如实记录。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('meeting-cycle', {
    title: '一次专题议事',
    domain: ['office_affairs', 'gov', 'party', 'legal', 'npc'],
    source: 'mechanism',
    initiator: 'upper',
    liability: '议事线责任',

    watchers: [
      { type: 'upper', strength: 0.4 },   /* 上级：议题方向与落实 */
      { type: 'self', strength: 0.4 }    /* 本职：各格位分内的办文办会办事 */
    ],

    /* 七阶段忠于 theme-chain-meeting 的 stages */
    stages: ['拟议题', '报配套', '调资源', '出方案', '集体决策', '前置把关', '监督回写'],

    cast: ['C', 'D@gov', 'D@party', 'D@npc', 'E@gov', 'M@gov', 'M@legal', 'M@npc', 'P@party'],

    slices: {
      '拟议题|C':       { ref: 'xsys.M3.a', flesh: { phase: '拟议题·备材料', watcher: 'self' } },
      '报配套|D':       { ref: 'xsys.M3.a', flesh: { phase: '报配套·分管副附条件', watcher: 'peer' } },
      '报配套|P':       { ref: 'xsys.M3.a', flesh: { phase: '报配套·委员会协调', watcher: 'upper' } },
      '调资源|D':       { ref: 'xsys.M3.a', flesh: { phase: '调资源·常务拢账', watcher: 'upper' } },
      '调资源|E':       { ref: 'xsys.M3.a', flesh: { phase: '调资源·要素兜底', watcher: 'upper' } },
      '出方案|M':       { ref: 'xsys.M3.a', flesh: { phase: '出方案·部门主官', watcher: 'self' } },
      '集体决策|M':     { ref: 'xsys.M3.a', flesh: { phase: '决策·政府主官签纪要', watcher: 'upper' } },
      '集体决策|P':     { ref: 'xsys.M3.a', flesh: { phase: '决策·委员会集中', watcher: 'upper' } },
      '前置把关|P':     { ref: 'xsys.M3.a', flesh: { phase: '前置·把方向管大局', watcher: 'upper' } },
      '前置把关|D':     { ref: 'xsys.M3.a', flesh: { phase: '前置·统口径督办', watcher: 'peer' } },
      '监督回写|M':     { ref: 'xsys.M3.a', flesh: { phase: '监督·法检民大', watcher: 'mass' } },
      '监督回写|D':     { ref: 'xsys.M3.a', flesh: { phase: '监督·检查落实', watcher: 'mass' } }
    },

    transitions: {
      '拟议题':   { any: '报配套', poor: { stage: '报配套', watchers: [{ type: 'self', strength: 0.6 }] }, idle: '报配套' },
      '报配套':   { any: '调资源', poor: { stage: '调资源', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '调资源' },
      '调资源':   { any: '出方案', poor: { stage: '出方案', watchers: [{ type: 'upper', strength: 0.7 }] }, idle: '出方案' },
      '出方案':   { any: '集体决策', poor: { stage: '集体决策', watchers: [{ type: 'upper', strength: 0.75 }] }, idle: '集体决策' },
      '集体决策': { any: '前置把关', poor: { stage: '前置把关', watchers: [{ type: 'upper', strength: 0.85 }] }, idle: '前置把关' },
      '前置把关': { any: '监督回写', poor: { stage: '监督回写', watchers: [{ type: 'mass', strength: 0.5 }] }, idle: '监督回写' },
      '监督回写': { any: null }
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
