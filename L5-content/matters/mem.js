/* ============================================================================
 * L5-content / matters / mem.js —— M4 B 条线族迁移：「mem」（mem）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M,P @gov（五角色具名全覆盖）；
 *   def.line='mem'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：隐患排查 → 预案物资 → 预警会商 → 抢险处置 → 转移安置 → 灾损救助 → 调查问责
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("mem-cycle", {
    title: "一轮防汛与安全生产的风险排查、抢险安置到调查问责",
    domain: ["mem","safety","gov"],
    line: 'mem', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "安全生产监管与防汛应急指挥责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["隐患排查","预案物资","预警会商","抢险处置","转移安置","灾损救助","调查问责"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      "隐患排查|C@gov": { ref: 'mem.C1.f', flesh: { phase: "隐患排查·C@gov", watcher: 'self' } },
      "隐患排查|D@gov": { ref: 'mem.D2.h', flesh: { phase: "隐患排查·D@gov", watcher: 'upper' } },
      "预案物资|C@gov": { ref: 'mem.C5.g', flesh: { phase: "预案物资·C@gov", watcher: 'self' } },
      "预案物资|D@gov": { ref: 'mem.D5.i', flesh: { phase: "预案物资·D@gov", watcher: 'disc' } },
      "预警会商|P@gov": { ref: 'mem.P3.a', flesh: { phase: "预警会商·P@gov", watcher: 'mass' } },
      "预警会商|E@gov": { ref: 'mem.E5.e', flesh: { phase: "预警会商·E@gov", watcher: 'upper' } },
      "预警会商|M@gov": { ref: 'mem.M3.g', flesh: { phase: "预警会商·M@gov", watcher: 'peer' } },
      "抢险处置|C@gov": { ref: 'mem.C4.a', flesh: { phase: "抢险处置·C@gov", watcher: 'upper' } },
      "抢险处置|E@gov": { ref: 'mem.E2.j', flesh: { phase: "抢险处置·E@gov", watcher: 'mass' } },
      "抢险处置|M@gov": { ref: 'mem.M3.a', flesh: { phase: "抢险处置·M@gov", watcher: 'upper' } },
      "转移安置|C@gov": { ref: 'mem.C5.a', flesh: { phase: "转移安置·C@gov", watcher: 'self' } },
      "转移安置|E@gov": { ref: 'mem.E5.a', flesh: { phase: "转移安置·E@gov", watcher: 'mass' } },
      "转移安置|M@gov": { ref: 'mem.M6.i', flesh: { phase: "转移安置·M@gov", watcher: 'mass' } },
      "灾损救助|C@gov": { ref: 'mem.C1.e', flesh: { phase: "灾损救助·C@gov", watcher: 'disc' } },
      "灾损救助|D@gov": { ref: 'mem.D5.j', flesh: { phase: "灾损救助·D@gov", watcher: 'mass' } },
      "灾损救助|E@gov": { ref: 'mem.E3.c', flesh: { phase: "灾损救助·E@gov", watcher: 'mass' } },
      "调查问责|D@gov": { ref: 'mem.D5.k', flesh: { phase: "调查问责·D@gov", watcher: 'disc' } },
      "调查问责|M@gov": { ref: 'mem.M6.h', flesh: { phase: "调查问责·M@gov", watcher: 'disc' } },
      "调查问责|E@gov": { ref: 'mem.E7.a', flesh: { phase: "调查问责·E@gov", watcher: 'upper' } }
    },

    transitions: {
      "隐患排查": { any: "预案物资", poor: { stage: "预案物资", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "预案物资" },
      "预案物资": { any: "预警会商", poor: { stage: "预警会商", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "预警会商" },
      "预警会商": { any: "抢险处置", poor: { stage: "抢险处置", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "抢险处置" },
      "抢险处置": { any: "转移安置", poor: { stage: "转移安置", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "转移安置" },
      "转移安置": { any: "灾损救助", poor: { stage: "灾损救助", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "灾损救助" },
      "灾损救助": { any: "调查问责", poor: { stage: "调查问责", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "调查问责" },
      "调查问责": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'mem-by-line', matterId: 'mem-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'mem') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
