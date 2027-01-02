/* ============================================================================
 * L5-content / matters / culture.js —— M4 B 条线族迁移：「culture」（culture）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M,P @gov（五角色具名全覆盖）；
 *   def.line='culture'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：资源摸底 → 规划惠民 → 文保修缮 → 资金补助 → 市场执法 → 景区安全 → 考评问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("culture-cycle", {
    title: "一批文旅项目、文化遗产保护与文娱市场监管全链",
    domain: ["culture","tourism","gov"],
    line: 'culture', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "文物保护安全与文旅市场秩序责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["资源摸底","规划惠民","文保修缮","资金补助","市场执法","景区安全","考评问效"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      "资源摸底|C@gov": { ref: 'culture.C1.a', flesh: { phase: "资源摸底·C@gov", watcher: 'self' } },
      "资源摸底|D@gov": { ref: 'culture.C1.b', flesh: { phase: "资源摸底·D@gov", watcher: 'upper' } },
      "规划惠民|C@gov": { ref: 'culture.C1.c', flesh: { phase: "规划惠民·C@gov", watcher: 'mass' } },
      "规划惠民|D@gov": { ref: 'culture.D1.a', flesh: { phase: "规划惠民·D@gov", watcher: 'upper' } },
      "规划惠民|P@gov": { ref: 'culture.P3.a', flesh: { phase: "规划惠民·P@gov", watcher: 'mass' } },
      "文保修缮|C@gov": { ref: 'culture.C1.e', flesh: { phase: "文保修缮·C@gov", watcher: 'self' } },
      "文保修缮|D@gov": { ref: 'culture.C7.b', flesh: { phase: "文保修缮·D@gov", watcher: 'upper' } },
      "文保修缮|M@gov": { ref: 'culture.M3.a', flesh: { phase: "文保修缮·M@gov", watcher: 'upper' } },
      "资金补助|C@gov": { ref: 'culture.C5.a', flesh: { phase: "资金补助·C@gov", watcher: 'disc' } },
      "资金补助|D@gov": { ref: 'culture.C5.d', flesh: { phase: "资金补助·D@gov", watcher: 'upper' } },
      "市场执法|C@gov": { ref: 'culture.C4.d', flesh: { phase: "市场执法·C@gov", watcher: 'self' } },
      "市场执法|D@gov": { ref: 'culture.D5.a', flesh: { phase: "市场执法·D@gov", watcher: 'peer' } },
      "市场执法|E@gov": { ref: 'culture.E2.a', flesh: { phase: "市场执法·E@gov", watcher: 'mass' } },
      "市场执法|M@gov": { ref: 'culture.M3.b', flesh: { phase: "市场执法·M@gov", watcher: 'disc' } },
      "景区安全|C@gov": { ref: 'culture.C7.a', flesh: { phase: "景区安全·C@gov", watcher: 'self' } },
      "景区安全|D@gov": { ref: 'culture.D2.a', flesh: { phase: "景区安全·D@gov", watcher: 'upper' } },
      "景区安全|E@gov": { ref: 'culture.E5.a', flesh: { phase: "景区安全·E@gov", watcher: 'disc' } },
      "考评问效|M@gov": { ref: 'culture.M6.a', flesh: { phase: "考评问效·M@gov", watcher: 'upper' } },
      "考评问效|P@gov": { ref: 'culture.P6.a', flesh: { phase: "考评问效·P@gov", watcher: 'disc' } },
      "考评问效|E@gov": { ref: 'culture.E7.a', flesh: { phase: "考评问效·E@gov", watcher: 'upper' } },
      "考评问效|C@gov": { ref: 'culture.C7.c', flesh: { phase: "考评问效·C@gov", watcher: 'upper' } }
    },

    transitions: {
      "资源摸底": { any: "规划惠民", poor: { stage: "规划惠民", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "规划惠民" },
      "规划惠民": { any: "文保修缮", poor: { stage: "文保修缮", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "文保修缮" },
      "文保修缮": { any: "资金补助", poor: { stage: "资金补助", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "资金补助" },
      "资金补助": { any: "市场执法", poor: { stage: "市场执法", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "市场执法" },
      "市场执法": { any: "景区安全", poor: { stage: "景区安全", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "景区安全" },
      "景区安全": { any: "考评问效", poor: { stage: "考评问效", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "考评问效" },
      "考评问效": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'culture-by-line', matterId: 'culture-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'culture') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
