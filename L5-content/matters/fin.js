/* ============================================================================
 * L5-content / matters / fin.js —— M4 B+C 第三条线族迁移：「财政」（含「财」具体化）
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线 / 关注方模型 / 三源生成」+ REDESIGN 5.1；
 *   DESIGN-GAMEPLAY 4.2「财：硬约束与影子成本」+ 第八节「钱成为至少一个事件的关键约束」；
 *   M4 口径 B（按主题族逐批、存量模板长期保留）/ C（新增一个主题 ≤1 文件，
 *   允许 index.html 登记一行）/ A①（文本层记忆由通用 memoryLine 自动覆盖）。
 *
 * 条线族迁移与「财」具体化：fin 条线 168 张模板中 47 张带 {amount}（kind:'money'）
 *   槽，I.money 按职级/经济档/辖区财力给出具体金额。本声明把所有切面的 ref
 *   指向这些既有含金额模板，内容零重写、旧模板保留，钱由此成为每个切面的硬约束
 *   （编报/评审/配套/化债/贴息/截留/决算差），不新增内核金额逻辑。
 *
 * 七阶段：编报需求 → 对账评审 → 定盘子 → 拨付执行 → 追加调度 → 决算报告 → 绩效问效
 * 三源：mechanism（挂既有 examine 信号、追加末尾先到先得接力，不改权重/rng/卡数）。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('fin-cycle', {
    title: '一笔财政资金的编报、评审、拨付与决算',
    domain: ['fin', 'gov', 'npc', 'party', 'office_affairs'],
    source: 'mechanism',
    initiator: 'upper',
    liability: '资金线责任',

    /* 关注方：上级盯指标与债务、群众问民生支出、平级争盘子、本职管科目、纪检看违规 */
    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.3 },
      { type: 'peer', strength: 0.3 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.2 }
    ],

    stages: ['编报需求', '对账评审', '定盘子', '拨付执行', '追加调度', '决算报告', '绩效问效'],

    cast: ['C', 'D', 'E', 'M', 'P'],

    /* 18 个切面全部 ref 既有含 {amount} 槽的 fin 模板，具体金额由 I.money 现算 */
    slices: {
      '编报需求|C':     { ref: 'fin.C1.c', flesh: { phase: '编报需求·经费报得高', watcher: 'self', fiscal: true } },
      '编报需求|D':     { ref: 'fin.D1.c', flesh: { phase: '编报需求·专项盘子两版', watcher: 'upper', fiscal: true } },
      '对账评审|D':     { ref: 'fin.D2.b', flesh: { phase: '对账评审·正文附表不符', watcher: 'self', fiscal: true } },
      '对账评审|E':     { ref: 'fin.E2.b', flesh: { phase: '对账评审·配套谁出', watcher: 'peer', fiscal: true } },
      '定盘子|M':       { ref: 'fin.M3.a', flesh: { phase: '定盘子·债务率压线', watcher: 'upper', fiscal: true } },
      '定盘子|P':       { ref: 'fin.P3.b', flesh: { phase: '定盘子·钱只够救一个', watcher: 'upper', fiscal: true } },
      '定盘子|E':       { ref: 'fin.E3.b', flesh: { phase: '定盘子·定标被质疑', watcher: 'peer', fiscal: true } },
      '拨付执行|C':     { ref: 'fin.C4.b', flesh: { phase: '拨付执行·月报对国库', watcher: 'self', fiscal: true } },
      '拨付执行|D':     { ref: 'fin.D4.c', flesh: { phase: '拨付执行·归属争议', watcher: 'peer', fiscal: true } },
      '追加调度|M':     { ref: 'fin.M5.b', flesh: { phase: '追加调度·化债资金分配', watcher: 'upper', fiscal: true } },
      '追加调度|E':     { ref: 'fin.E5.b', flesh: { phase: '追加调度·库款告急', watcher: 'upper', fiscal: true } },
      '追加调度|D':     { ref: 'fin.D5.a', flesh: { phase: '追加调度·贴息与围猎', watcher: 'disc', fiscal: true } },
      '追加调度|C':     { ref: 'fin.C5.c', flesh: { phase: '追加调度·专项资金切分', watcher: 'peer', fiscal: true } },
      '决算报告|P':     { ref: 'fin.P6.a', flesh: { phase: '决算报告·资金截留问责', watcher: 'disc', fiscal: true } },
      '决算报告|M':     { ref: 'fin.M6.b', flesh: { phase: '决算报告·绕道举债签处理', watcher: 'upper', fiscal: true } },
      '决算报告|D':     { ref: 'fin.D6.c', flesh: { phase: '决算报告·替企业跑拨款', watcher: 'disc', fiscal: true } },
      '绩效问效|E':     { ref: 'fin.E7.b', flesh: { phase: '绩效问效·化债只完六成', watcher: 'mass', fiscal: true } },
      '绩效问效|C':     { ref: 'fin.C7.d', flesh: { phase: '绩效问效·决算与账面差', watcher: 'mass', fiscal: true } }
    },

    transitions: {
      '编报需求': { any: '对账评审', poor: { stage: '对账评审', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '对账评审' },
      '对账评审': { any: '定盘子', poor: { stage: '定盘子', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '定盘子' },
      '定盘子':   { any: '拨付执行', poor: { stage: '拨付执行', watchers: [{ type: 'upper', strength: 0.7 }] }, idle: '拨付执行' },
      '拨付执行': { any: '追加调度', poor: { stage: '追加调度', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '追加调度' },
      '追加调度': { any: '决算报告', poor: { stage: '决算报告', watchers: [{ type: 'disc', strength: 0.75 }] }, idle: '决算报告' },
      '决算报告': { any: '绩效问效', poor: { stage: '绩效问效', watchers: [{ type: 'mass', strength: 0.7 }] }, idle: '绩效问效' },
      '绩效问效': { any: null }
    }
  });

  /* 机制源：挂既有 examine 信号、追加末尾先到先得——不新增阈值触发点，
   * 不动抽卡权重/rng/卡数；前序 cms/meeting/inspect/complaint 在冷却或活跃时由财政资金链接力。 */
  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'mechanism', id: 'fin-by-examine', matterId: 'fin-cycle',
      kind: 'examine', cooldown: 36, minGap: 4
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
