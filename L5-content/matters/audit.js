/* ============================================================================
 * L5-content / matters / audit.js —— M4 B 条线族迁移：「audit」（audit）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M,P @gov（五角色具名全覆盖）；
 *   def.line='audit'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：计划摸底 → 进点取证 → 资金核查 → 定性裁量 → 线索移送 → 整改销号 → 结果报告
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("audit-cycle", {
    title: "一项审计从计划进点、取证定性、移送到整改报告全链",
    domain: ["audit","supervision_audit","gov"],
    line: 'audit', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "审计监督独立公正与问题整改责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["计划摸底","进点取证","资金核查","定性裁量","线索移送","整改销号","结果报告"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      "计划摸底|C@gov": { ref: 'audit.C1.b', flesh: { phase: "计划摸底·C@gov", watcher: 'self' } },
      "计划摸底|D@gov": { ref: 'audit.D5.a', flesh: { phase: "计划摸底·D@gov", watcher: 'upper' } },
      "计划摸底|E@gov": { ref: 'audit.E2.b', flesh: { phase: "计划摸底·E@gov", watcher: 'upper' } },
      "进点取证|C@gov": { ref: 'audit.C1.a', flesh: { phase: "进点取证·C@gov", watcher: 'self' } },
      "进点取证|D@gov": { ref: 'audit.D4.c', flesh: { phase: "进点取证·D@gov", watcher: 'peer' } },
      "资金核查|C@gov": { ref: 'audit.C4.c', flesh: { phase: "资金核查·C@gov", watcher: 'upper' } },
      "资金核查|D@gov": { ref: 'audit.D5.c', flesh: { phase: "资金核查·D@gov", watcher: 'disc' } },
      "资金核查|E@gov": { ref: 'audit.C4.a', flesh: { phase: "资金核查·E@gov", watcher: 'self' } },
      "定性裁量|C@gov": { ref: 'audit.C4.b', flesh: { phase: "定性裁量·C@gov", watcher: 'self' } },
      "定性裁量|D@gov": { ref: 'audit.D2.a', flesh: { phase: "定性裁量·D@gov", watcher: 'peer' } },
      "定性裁量|M@gov": { ref: 'audit.M5.a', flesh: { phase: "定性裁量·M@gov", watcher: 'disc' } },
      "线索移送|C@gov": { ref: 'audit.C4.f', flesh: { phase: "线索移送·C@gov", watcher: 'mass' } },
      "线索移送|E@gov": { ref: 'audit.E3.b', flesh: { phase: "线索移送·E@gov", watcher: 'upper' } },
      "线索移送|M@gov": { ref: 'audit.M6.b', flesh: { phase: "线索移送·M@gov", watcher: 'disc' } },
      "整改销号|C@gov": { ref: 'audit.C7.a', flesh: { phase: "整改销号·C@gov", watcher: 'self' } },
      "整改销号|D@gov": { ref: 'audit.D6.b', flesh: { phase: "整改销号·D@gov", watcher: 'disc' } },
      "整改销号|M@gov": { ref: 'audit.M6.c', flesh: { phase: "整改销号·M@gov", watcher: 'upper' } },
      "结果报告|D@gov": { ref: 'audit.D6.c', flesh: { phase: "结果报告·D@gov", watcher: 'mass' } },
      "结果报告|E@gov": { ref: 'audit.E7.a', flesh: { phase: "结果报告·E@gov", watcher: 'upper' } },
      "结果报告|P@gov": { ref: 'audit.P3.a', flesh: { phase: "结果报告·P@gov", watcher: 'mass' } }
    },

    transitions: {
      "计划摸底": { any: "进点取证", poor: { stage: "进点取证", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "进点取证" },
      "进点取证": { any: "资金核查", poor: { stage: "资金核查", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "资金核查" },
      "资金核查": { any: "定性裁量", poor: { stage: "定性裁量", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "定性裁量" },
      "定性裁量": { any: "线索移送", poor: { stage: "线索移送", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "线索移送" },
      "线索移送": { any: "整改销号", poor: { stage: "整改销号", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "整改销号" },
      "整改销号": { any: "结果报告", poor: { stage: "结果报告", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "结果报告" },
      "结果报告": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'audit-by-line', matterId: 'audit-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'audit') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
