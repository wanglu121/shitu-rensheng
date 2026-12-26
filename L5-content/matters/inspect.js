/* ============================================================================
 * L5-content / matters / inspect.js —— M4 主题族迁移第一批：「一轮督查检查」
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-MATTER「事项即故事线 / 关注方模型 / 三源生成」+ REDESIGN 5.1；
 *   M4 口径 B（按主题族逐批、存量适配器长期保留）/ C（新增一个主题 ≤1 文件，
 *   允许 index.html 登记一行）/ A①（文本层记忆由通用 memoryLine 自动覆盖）。
 *
 * 绞杀式：内容零重写——slices.ref 指向现成的 xsys.G1.a
 *   （theme-daily-inspect 主题族模板，含 12 具名格位视角 + 5 通用兜底），
 *   I.variantOf 按玩家格位取变体文案；旧模板保留、仍在日常池被消费。
 *   本文件只声明编排与一条阈值生成规则，不改内核与校验闸。
 *
 * 七阶段忠于 theme-daily-inspect 的 theme.stages；阶段与角色视角一一对应：
 *   收底数(C@gov.staff) → 核台账(D@gov.inner) → 排迎检(C@gov.inner) →
 *   认问题(D@gov.dept) → 定整改(M@gov.dept) → 统筹口径(D@party/M@gov.head) →
 *   问效回访(M@npc/M@legal/D@npc)。
 * 三源：mechanism（上级交办/考察的 examine 信号）；实际来路由生成规则如实记录。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('inspect-cycle', {
    title: '一轮督查检查',
    domain: ['office_affairs', 'gov', 'party', 'legal', 'npc'],
    source: 'mechanism',
    initiator: 'upper',
    liability: '整改线责任',

    /* 关注方：上级盯整改、群众问实效、本职分内、平级口径、法检看边界 */
    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.3 },
      { type: 'self', strength: 0.3 },
      { type: 'peer', strength: 0.3 },
      { type: 'disc', strength: 0.2 }
    ],

    stages: ['收底数', '核台账', '排迎检', '认问题', '定整改', '统筹口径', '问效回访'],

    cast: [
      'C@gov.staff', 'C@gov.inner', 'C',
      'D@gov.inner', 'D@gov.dept', 'D@gov.head', 'D@party', 'D@npc', 'D',
      'E@gov', 'E',
      'M@gov.dept', 'M@gov.head', 'M@npc', 'M@legal', 'M',
      'P@party', 'P'
    ],

    slices: {
      '收底数|C@gov.staff':   { ref: 'xsys.G1.a', flesh: { phase: '收底数·台账缺材料', watcher: 'self' } },
      '收底数|C':             { ref: 'xsys.G1.a', flesh: { phase: '收底数·核清差异', watcher: 'self' } },
      '核台账|D@gov.inner':   { ref: 'xsys.G1.a', flesh: { phase: '核台账·两处对不上', watcher: 'peer' } },
      '排迎检|C@gov.inner':   { ref: 'xsys.G1.a', flesh: { phase: '排迎检·理出头绪', watcher: 'self' } },
      '认问题|D@gov.dept':    { ref: 'xsys.G1.a', flesh: { phase: '认问题·认领与整改', watcher: 'upper' } },
      '认问题|D':             { ref: 'xsys.G1.a', flesh: { phase: '认问题·只认分管范围', watcher: 'upper' } },
      '定整改|M@gov.dept':    { ref: 'xsys.G1.a', flesh: { phase: '定整改·报整改方案', watcher: 'upper' } },
      '定整改|M':             { ref: 'xsys.G1.a', flesh: { phase: '定整改·责任与时限', watcher: 'upper' } },
      '定整改|E':             { ref: 'xsys.G1.a', flesh: { phase: '定整改·拢齐进度', watcher: 'upper' } },
      '统筹口径|D@gov.head':  { ref: 'xsys.G1.a', flesh: { phase: '统筹口径·两家说法', watcher: 'peer' } },
      '统筹口径|M@gov.head':  { ref: 'xsys.G1.a', flesh: { phase: '统筹口径·签整改总账', watcher: 'upper' } },
      '统筹口径|D@party':     { ref: 'xsys.G1.a', flesh: { phase: '统筹口径·拢两头节奏', watcher: 'upper' } },
      '统筹口径|P@party':     { ref: 'xsys.G1.a', flesh: { phase: '统筹口径·先议方向', watcher: 'upper' } },
      '统筹口径|P':           { ref: 'xsys.G1.a', flesh: { phase: '统筹口径·方向性意见', watcher: 'upper' } },
      '问效回访|M@npc':       { ref: 'xsys.G1.a', flesh: { phase: '问效回访·代表问实效', watcher: 'mass' } },
      '问效回访|M@legal':     { ref: 'xsys.G1.a', flesh: { phase: '问效回访·划清边界', watcher: 'disc' } },
      '问效回访|D@npc':       { ref: 'xsys.G1.a', flesh: { phase: '问效回访·核已完成', watcher: 'mass' } }
    },

    /* 转移表：自主推进（玩家不办也走完），poor 抬对应关注方强度，idle 不递切面但事照走 */
    transitions: {
      '收底数':   { any: '核台账', poor: { stage: '核台账', watchers: [{ type: 'self', strength: 0.6 }] }, idle: '核台账' },
      '核台账':   { any: '排迎检', poor: { stage: '排迎检', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '排迎检' },
      '排迎检':   { any: '认问题', poor: { stage: '认问题', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '认问题' },
      '认问题':   { any: '定整改', poor: { stage: '定整改', watchers: [{ type: 'upper', strength: 0.7 }] }, idle: '定整改' },
      '定整改':   { any: '统筹口径', poor: { stage: '统筹口径', watchers: [{ type: 'upper', strength: 0.75 }] }, idle: '统筹口径' },
      '统筹口径': { any: '问效回访', poor: { stage: '问效回访', watchers: [{ type: 'mass', strength: 0.7 }] }, idle: '问效回访' },
      '问效回访': { any: null }
    }
  });

  /* 机制源：挂既有 examine 信号、追加在末尾先到先得——不新增阈值触发点，
   * 不动抽卡权重/rng/卡数；前序 cms/meeting 在冷却或活跃时由督查接力。
   * 在主题文件内挂规则，保证「新增一个主题 ≤1 文件」的 C 口径成立。 */
  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'mechanism', id: 'inspect-by-examine', matterId: 'inspect-cycle',
      kind: 'examine', cooldown: 24, minGap: 3
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
