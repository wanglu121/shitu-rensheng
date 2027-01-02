/* ============================================================================
 * L5-content / matters / commerce.js —— M4 B 条线族迁移：「commerce」（commerce）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M,P @gov（五角色具名全覆盖）；
 *   def.line='commerce'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：企业摸排 → 促销方案 → 外资外贸 → 补贴核销 → 流通监管 → 市场秩序 → 绩效问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("commerce-cycle", {
    title: "一轮促消费、外资外贸服务与商贸流通监管推进全链",
    domain: ["commerce","trade","gov"],
    line: 'commerce', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "促消费资金绩效与商贸流通秩序责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["企业摸排","促销方案","外资外贸","补贴核销","流通监管","市场秩序","绩效问效"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      "企业摸排|C@gov": { ref: 'commerce.C7.a', flesh: { phase: "企业摸排·C@gov", watcher: 'self' } },
      "企业摸排|E@gov": { ref: 'commerce.E3.d', flesh: { phase: "企业摸排·E@gov", watcher: 'mass' } },
      "促销方案|D@gov": { ref: 'commerce.D2.e', flesh: { phase: "促销方案·D@gov", watcher: 'upper' } },
      "促销方案|M@gov": { ref: 'commerce.M5.a', flesh: { phase: "促销方案·M@gov", watcher: 'peer' } },
      "外资外贸|C@gov": { ref: 'commerce.C4.h', flesh: { phase: "外资外贸·C@gov", watcher: 'self' } },
      "外资外贸|D@gov": { ref: 'commerce.D4.e', flesh: { phase: "外资外贸·D@gov", watcher: 'upper' } },
      "外资外贸|M@gov": { ref: 'commerce.M5.g', flesh: { phase: "外资外贸·M@gov", watcher: 'peer' } },
      "外资外贸|P@gov": { ref: 'commerce.P2.a', flesh: { phase: "外资外贸·P@gov", watcher: 'upper' } },
      "补贴核销|C@gov": { ref: 'commerce.C4.a', flesh: { phase: "补贴核销·C@gov", watcher: 'disc' } },
      "补贴核销|D@gov": { ref: 'commerce.D6.i', flesh: { phase: "补贴核销·D@gov", watcher: 'disc' } },
      "补贴核销|M@gov": { ref: 'commerce.M3.a', flesh: { phase: "补贴核销·M@gov", watcher: 'upper' } },
      "流通监管|C@gov": { ref: 'commerce.C4.f', flesh: { phase: "流通监管·C@gov", watcher: 'self' } },
      "流通监管|E@gov": { ref: 'commerce.E5.j', flesh: { phase: "流通监管·E@gov", watcher: 'disc' } },
      "流通监管|M@gov": { ref: 'commerce.M3.c', flesh: { phase: "流通监管·M@gov", watcher: 'upper' } },
      "市场秩序|C@gov": { ref: 'commerce.C1.a', flesh: { phase: "市场秩序·C@gov", watcher: 'mass' } },
      "市场秩序|D@gov": { ref: 'commerce.D5.h', flesh: { phase: "市场秩序·D@gov", watcher: 'mass' } },
      "市场秩序|M@gov": { ref: 'commerce.M6.a', flesh: { phase: "市场秩序·M@gov", watcher: 'mass' } },
      "绩效问效|P@gov": { ref: 'commerce.P3.a', flesh: { phase: "绩效问效·P@gov", watcher: 'mass' } },
      "绩效问效|M@gov": { ref: 'commerce.M6.k', flesh: { phase: "绩效问效·M@gov", watcher: 'disc' } }
    },

    transitions: {
      "企业摸排": { any: "促销方案", poor: { stage: "促销方案", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "促销方案" },
      "促销方案": { any: "外资外贸", poor: { stage: "外资外贸", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "外资外贸" },
      "外资外贸": { any: "补贴核销", poor: { stage: "补贴核销", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "补贴核销" },
      "补贴核销": { any: "流通监管", poor: { stage: "流通监管", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "流通监管" },
      "流通监管": { any: "市场秩序", poor: { stage: "市场秩序", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "市场秩序" },
      "市场秩序": { any: "绩效问效", poor: { stage: "绩效问效", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "绩效问效" },
      "绩效问效": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'commerce-by-line', matterId: 'commerce-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'commerce') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
