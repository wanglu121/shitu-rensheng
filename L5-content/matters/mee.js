/* ============================================================================
 * L5-content / matters / mee.js —— M4 B 条线族迁移：「mee」（mee）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M,P @gov（五角色具名全覆盖）；
 *   def.line='mee'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：许可摸底 → 监测预警 → 污染防治 → 资金赔偿 → 督察执法 → 应急减排 → 销号问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("mee-cycle", {
    title: "一域环境质量与污染源的许可、治理与督察整改全链",
    domain: ["mee","env","gov"],
    line: 'mee', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "环境质量达标与污染防治监管责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["许可摸底","监测预警","污染防治","资金赔偿","督察执法","应急减排","销号问效"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      "许可摸底|C@gov": { ref: 'mee.C1.b', flesh: { phase: "许可摸底·C@gov", watcher: 'upper' } },
      "许可摸底|D@gov": { ref: 'mee.C1.d', flesh: { phase: "许可摸底·D@gov", watcher: 'self' } },
      "许可摸底|P@gov": { ref: 'mee.P2.a', flesh: { phase: "许可摸底·P@gov", watcher: 'upper' } },
      "监测预警|C@gov": { ref: 'mee.C7.e', flesh: { phase: "监测预警·C@gov", watcher: 'self' } },
      "监测预警|M@gov": { ref: 'mee.M3.d', flesh: { phase: "监测预警·M@gov", watcher: 'upper' } },
      "污染防治|C@gov": { ref: 'mee.C4.a', flesh: { phase: "污染防治·C@gov", watcher: 'mass' } },
      "污染防治|D@gov": { ref: 'mee.D5.a', flesh: { phase: "污染防治·D@gov", watcher: 'mass' } },
      "污染防治|E@gov": { ref: 'mee.E2.a', flesh: { phase: "污染防治·E@gov", watcher: 'peer' } },
      "污染防治|M@gov": { ref: 'mee.M3.b', flesh: { phase: "污染防治·M@gov", watcher: 'mass' } },
      "污染防治|P@gov": { ref: 'mee.P3.a', flesh: { phase: "污染防治·P@gov", watcher: 'mass' } },
      "资金赔偿|C@gov": { ref: 'mee.C5.b', flesh: { phase: "资金赔偿·C@gov", watcher: 'disc' } },
      "资金赔偿|D@gov": { ref: 'mee.D4.a', flesh: { phase: "资金赔偿·D@gov", watcher: 'upper' } },
      "资金赔偿|M@gov": { ref: 'mee.M5.a', flesh: { phase: "资金赔偿·M@gov", watcher: 'peer' } },
      "督察执法|C@gov": { ref: 'mee.C4.e', flesh: { phase: "督察执法·C@gov", watcher: 'disc' } },
      "督察执法|D@gov": { ref: 'mee.D6.a', flesh: { phase: "督察执法·D@gov", watcher: 'peer' } },
      "督察执法|E@gov": { ref: 'mee.E5.a', flesh: { phase: "督察执法·E@gov", watcher: 'upper' } },
      "应急减排|C@gov": { ref: 'mee.C1.a', flesh: { phase: "应急减排·C@gov", watcher: 'self' } },
      "应急减排|D@gov": { ref: 'mee.D2.a', flesh: { phase: "应急减排·D@gov", watcher: 'peer' } },
      "应急减排|M@gov": { ref: 'mee.M3.a', flesh: { phase: "应急减排·M@gov", watcher: 'upper' } },
      "销号问效|C@gov": { ref: 'mee.C7.d', flesh: { phase: "销号问效·C@gov", watcher: 'upper' } },
      "销号问效|M@gov": { ref: 'mee.M6.a', flesh: { phase: "销号问效·M@gov", watcher: 'disc' } },
      "销号问效|P@gov": { ref: 'mee.P6.a', flesh: { phase: "销号问效·P@gov", watcher: 'disc' } }
    },

    transitions: {
      "许可摸底": { any: "监测预警", poor: { stage: "监测预警", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "监测预警" },
      "监测预警": { any: "污染防治", poor: { stage: "污染防治", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "污染防治" },
      "污染防治": { any: "资金赔偿", poor: { stage: "资金赔偿", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "资金赔偿" },
      "资金赔偿": { any: "督察执法", poor: { stage: "督察执法", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "督察执法" },
      "督察执法": { any: "应急减排", poor: { stage: "应急减排", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "应急减排" },
      "应急减排": { any: "销号问效", poor: { stage: "销号问效", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "销号问效" },
      "销号问效": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'mee-by-line', matterId: 'mee-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'mee') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
