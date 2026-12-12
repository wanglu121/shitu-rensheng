/* ============================================================================
 * L5-content / matters / land.js —— 示范 Matter ④「一宗地的出让」
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线 / 关注方模型 / 三源生成」+ REDESIGN 5.1。
 * 2026-12-12 M1 #5：把 theme-chain-land 的「主题 × 格位变体」原型升格为 Matter。
 *
 * 绞杀式（四句准则一：继承不另起炉灶）：
 *   · 内容层零重写——slices.ref 指向现成的 xsys.L3.a（theme-chain-land 模板），
 *     实例化时 inst.build 会按玩家格位 variantOf 取到该格位的变体文案；
 *   · 旧 theme-chain 模板保留，仍在日常池按变体被消费，不删除、不改写；
 *   · 本文件只声明 Matter 编排（stages / cast / slices / transitions / watchers）。
 *
 * 格位语义单一真源：slices 键用 role 级（C/D/E/M/P），sliceFor 逐级退回命中；
 * 具体文案精度由 variantOf 按完整格位（含 sysCls/seat）从 theme 变体里取。
 * 同一宗地：经办摸底(C) → 分管副配套/常务调度(D/E) → 主官出方案拍板(M) →
 *   委员会把方向(P) → 法检民大监督回写(M)。同一件事不同格位看到不同侧面。
 * 三源：声明 source=mechanism（土地开发信号驱动）——实际来路由生成规则如实记录。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;   /* L0 注册表，架构正位后不依赖 L2 服务层 */
  if (!M) return;      /* 加载顺序保护 */

  M.define('land-cycle', {
    title: '一宗地的出让',
    domain: ['natres', 'fin', 'housing', 'court', 'gov', 'party', 'npc'],
    source: 'mechanism',
    initiator: 'upper',
    liability: '土地线责任',

    /* 关注方：上级盯指标、群众盯安置、平级部门盯配套；随阶段由 transitions 改强度 */
    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.4 },
      { type: 'peer', strength: 0.3 }
    ],

    /* 七阶段忠于 theme-chain-land 的 stages，不擅自删阶段 */
    stages: ['摸底数', '审配套', '调指标', '出方案', '上会拍板', '前置把关', '监督回写'],

    /* 覆盖五角色位；细格位表达本事项牵动的口子（sysCls 用新五口合法值） */
    cast: ['C', 'D@gov', 'E@gov', 'M@gov', 'M@legal', 'M@npc', 'P@party'],

    /* 职责骨架 = theme-chain-land 变体（ref 同一模板）；事实血肉 = 阶段 + 关注方。
     * 每个阶段给 1~2 个 role 切面，保证任一开局身份在自己阶段能撞见这件事。 */
    slices: {
      '摸底数|C':       { ref: 'xsys.L3.a', flesh: { phase: '摸底·经办核权属', watcher: 'self' } },
      '审配套|D':       { ref: 'xsys.L3.a', flesh: { phase: '配套·分管副准入', watcher: 'peer' } },
      '审配套|P':       { ref: 'xsys.L3.a', flesh: { phase: '配套·委员会方向', watcher: 'upper' } },
      '调指标|D':       { ref: 'xsys.L3.a', flesh: { phase: '指标·分管副口径', watcher: 'peer' } },
      '调指标|E':       { ref: 'xsys.L3.a', flesh: { phase: '指标·常务调度', watcher: 'upper' } },
      '出方案|M':       { ref: 'xsys.L3.a', flesh: { phase: '方案·主官出案', watcher: 'self' } },
      '出方案|E':       { ref: 'xsys.L3.a', flesh: { phase: '方案·常务拢账', watcher: 'upper' } },
      '上会拍板|M':     { ref: 'xsys.L3.a', flesh: { phase: '拍板·政府主官', watcher: 'upper' } },
      '上会拍板|P':     { ref: 'xsys.L3.a', flesh: { phase: '拍板·委员会把关', watcher: 'upper' } },
      '前置把关|P':     { ref: 'xsys.L3.a', flesh: { phase: '前置·把方向管大局', watcher: 'upper' } },
      '前置把关|D':     { ref: 'xsys.L3.a', flesh: { phase: '前置·协调统一口径', watcher: 'peer' } },
      '监督回写|M':     { ref: 'xsys.L3.a', flesh: { phase: '监督·法检民大', watcher: 'mass' } },
      '监督回写|C':     { ref: 'xsys.L3.a', flesh: { phase: '监督·经办核落实', watcher: 'mass' } }
    },

    /* 转移表：any 顺序推进；poor 抬对应关注方强度（上级/群众盯紧）；
     * idle 是「放一放」——不递切面但事项照走（世界真理：漏掉的自己变烂）。 */
    transitions: {
      '摸底数':   { any: '审配套', poor: { stage: '审配套', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '审配套' },
      '审配套':   { any: '调指标', poor: { stage: '调指标', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '调指标' },
      '调指标':   { any: '出方案', poor: { stage: '出方案', watchers: [{ type: 'upper', strength: 0.7 }] }, idle: '出方案' },
      '出方案':   { any: '上会拍板', poor: { stage: '上会拍板', watchers: [{ type: 'upper', strength: 0.75 }] }, idle: '上会拍板' },
      '上会拍板': { any: '前置把关', poor: { stage: '前置把关', watchers: [{ type: 'mass', strength: 0.7 }] }, idle: '前置把关' },
      '前置把关': { any: '监督回写', poor: { stage: '监督回写', watchers: [{ type: 'mass', strength: 0.8 }] }, idle: '监督回写' },
      '监督回写': { any: null }
    }
  });
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
