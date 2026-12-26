/* ============================================================================
 * L5-content / matters / complaint.js —— M4 B+C 第二批：「一件群众投诉」
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线 / 关注方模型 / 三源生成」+ REDESIGN 5.1；
 *   M4 口径 B（按主题族逐批、存量模板长期保留）/ C（新增一个主题 ≤1 文件，
 *   允许 index.html 登记一行）/ A①（文本层记忆由通用 memoryLine 自动覆盖）。
 *
 * 绞杀式：内容零重写——slices.ref 指向现成的 xsys.R1.a
 *   （theme-daily-complaint 主题族模板，含 12 具名格位视角 + 5 通用兜底），
 *   I.variantOf 按玩家格位取变体文案；旧模板保留、仍在日常池被消费。
 *   本文件只声明编排与一条既有信号接力规则，不改内核与校验闸。
 *
 * 与 pet-cycle「一件重复访」分界：投诉是初次受理→答复→回访问效，
 *   重复访是积案接访→回访→定调；两者同属民生线但生命周期与关注方不同。
 *
 * 七阶段忠于 theme-daily-complaint 的 theme.stages：
 *   接件核实(C@gov.staff) → 核答复稿(D@gov.inner) → 排办理(C@gov.inner) →
 *   断推诿(D@gov.dept) → 定答复(M@gov.dept) → 签重点件(D@party/M@gov.head) →
 *   回访问效(M@npc/M@legal/D@npc)。
 * 三源：mechanism（挂既有 examine 信号，追加末尾先到先得接力）。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('complaint-cycle', {
    title: '一件群众投诉',
    domain: ['livelihood', 'office_affairs', 'gov', 'party', 'legal', 'npc'],
    source: 'mechanism',
    initiator: 'mass',
    liability: '办理线责任',

    /* 关注方：群众问效、本职办理、平级推诿、上级督办、法检看线索 */
    watchers: [
      { type: 'mass', strength: 0.5 },
      { type: 'self', strength: 0.3 },
      { type: 'peer', strength: 0.3 },
      { type: 'upper', strength: 0.2 },
      { type: 'disc', strength: 0.15 }
    ],

    stages: ['接件核实', '核答复稿', '排办理', '断推诿', '定答复', '签重点件', '回访问效'],

    cast: [
      'C@gov.staff', 'C@gov.inner', 'C',
      'D@gov.inner', 'D@gov.dept', 'D@gov.head', 'D@party', 'D@npc', 'D',
      'E@gov', 'E',
      'M@gov.dept', 'M@gov.head', 'M@npc', 'M@legal', 'M',
      'P@party', 'P'
    ],

    slices: {
      '接件核实|C@gov.staff':  { ref: 'xsys.R1.a', flesh: { phase: '接件核实·联系投诉人', watcher: 'self' } },
      '接件核实|C':            { ref: 'xsys.R1.a', flesh: { phase: '接件核实·登记要素', watcher: 'self' } },
      '核答复稿|D@gov.inner':  { ref: 'xsys.R1.a', flesh: { phase: '核答复稿·两处站不住', watcher: 'peer' } },
      '排办理|C@gov.inner':    { ref: 'xsys.R1.a', flesh: { phase: '排办理·急件给说法', watcher: 'self' } },
      '断推诿|D@gov.dept':     { ref: 'xsys.R1.a', flesh: { phase: '断推诿·两个科室都不接', watcher: 'peer' } },
      '断推诿|D':              { ref: 'xsys.R1.a', flesh: { phase: '断推诿·会签口径', watcher: 'peer' } },
      '定答复|M@gov.dept':     { ref: 'xsys.R1.a', flesh: { phase: '定答复·把关定稿', watcher: 'upper' } },
      '定答复|M':              { ref: 'xsys.R1.a', flesh: { phase: '定答复·重点件口径', watcher: 'upper' } },
      '定答复|E':              { ref: 'xsys.R1.a', flesh: { phase: '定答复·拢齐进度', watcher: 'upper' } },
      '签重点件|D@gov.head':   { ref: 'xsys.R1.a', flesh: { phase: '签重点件·说管不了', watcher: 'upper' } },
      '签重点件|M@gov.head':   { ref: 'xsys.R1.a', flesh: { phase: '签重点件·挂了号的件', watcher: 'upper' } },
      '签重点件|D@party':      { ref: 'xsys.R1.a', flesh: { phase: '签重点件·三个口子拢一拢', watcher: 'upper' } },
      '签重点件|P@party':      { ref: 'xsys.R1.a', flesh: { phase: '签重点件·议方向', watcher: 'upper' } },
      '签重点件|P':            { ref: 'xsys.R1.a', flesh: { phase: '签重点件·方向性意见', watcher: 'upper' } },
      '回访问效|M@npc':        { ref: 'xsys.R1.a', flesh: { phase: '回访问效·代表建议并办', watcher: 'mass' } },
      '回访问效|M@legal':      { ref: 'xsys.R1.a', flesh: { phase: '回访问效·划清线索边界', watcher: 'disc' } },
      '回访问效|D@npc':        { ref: 'xsys.R1.a', flesh: { phase: '回访问效·核已办结', watcher: 'mass' } }
    },

    /* 转移表：自主推进，poor 抬对应关注方强度，idle 不递切面但事照走 */
    transitions: {
      '接件核实': { any: '核答复稿', poor: { stage: '核答复稿', watchers: [{ type: 'mass', strength: 0.7 }] }, idle: '核答复稿' },
      '核答复稿': { any: '排办理', poor: { stage: '排办理', watchers: [{ type: 'mass', strength: 0.7 }] }, idle: '排办理' },
      '排办理':   { any: '断推诿', poor: { stage: '断推诿', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '断推诿' },
      '断推诿':   { any: '定答复', poor: { stage: '定答复', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '定答复' },
      '定答复':   { any: '签重点件', poor: { stage: '签重点件', watchers: [{ type: 'mass', strength: 0.75 }] }, idle: '签重点件' },
      '签重点件': { any: '回访问效', poor: { stage: '回访问效', watchers: [{ type: 'mass', strength: 0.8 }] }, idle: '回访问效' },
      '回访问效': { any: null }
    }
  });

  /* 机制源：挂既有 examine 信号、追加末尾先到先得——不新增阈值触发点，
   * 不动抽卡权重/rng/卡数；前序 cms/meeting/inspect 在冷却或活跃时由投诉接力。 */
  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'mechanism', id: 'complaint-by-examine', matterId: 'complaint-cycle',
      kind: 'examine', cooldown: 24, minGap: 3
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
