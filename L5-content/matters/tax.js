/* ============================================================================
 * L5-content / matters / tax.js —— M4 B 条线族迁移：「tax」（tax）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M @gov（具名无 P 模板不硬凑）；
 *   def.line='tax'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：税源摸底 → 优惠落实 → 申报清缴 → 发票风险 → 退税办理 → 稽查定性 → 收入问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("tax-cycle", {
    title: "一域税收征管、退税优惠与稽查风险处置的征管全链",
    domain: ["tax","revenue","gov"],
    line: 'tax', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "税款依法征收与退税资金安全责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["税源摸底","优惠落实","申报清缴","发票风险","退税办理","稽查定性","收入问效"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov'],

    slices: {
      "税源摸底|C@gov": { ref: 'tax.C1.b', flesh: { phase: "税源摸底·C@gov", watcher: 'self' } },
      "税源摸底|D@gov": { ref: 'tax.C1.d', flesh: { phase: "税源摸底·D@gov", watcher: 'upper' } },
      "优惠落实|C@gov": { ref: 'tax.C4.a', flesh: { phase: "优惠落实·C@gov", watcher: 'self' } },
      "优惠落实|D@gov": { ref: 'tax.D2.a', flesh: { phase: "优惠落实·D@gov", watcher: 'peer' } },
      "优惠落实|E@gov": { ref: 'tax.E5.b', flesh: { phase: "优惠落实·E@gov", watcher: 'upper' } },
      "申报清缴|C@gov": { ref: 'tax.C4.e', flesh: { phase: "申报清缴·C@gov", watcher: 'self' } },
      "申报清缴|D@gov": { ref: 'tax.C5.b', flesh: { phase: "申报清缴·D@gov", watcher: 'peer' } },
      "申报清缴|M@gov": { ref: 'tax.M3.a', flesh: { phase: "申报清缴·M@gov", watcher: 'upper' } },
      "发票风险|C@gov": { ref: 'tax.C7.e', flesh: { phase: "发票风险·C@gov", watcher: 'self' } },
      "发票风险|D@gov": { ref: 'tax.D2.b', flesh: { phase: "发票风险·D@gov", watcher: 'disc' } },
      "退税办理|C@gov": { ref: 'tax.C1.f', flesh: { phase: "退税办理·C@gov", watcher: 'self' } },
      "退税办理|D@gov": { ref: 'tax.D5.b', flesh: { phase: "退税办理·D@gov", watcher: 'disc' } },
      "退税办理|M@gov": { ref: 'tax.M3.b', flesh: { phase: "退税办理·M@gov", watcher: 'upper' } },
      "稽查定性|C@gov": { ref: 'tax.C4.b', flesh: { phase: "稽查定性·C@gov", watcher: 'self' } },
      "稽查定性|D@gov": { ref: 'tax.D2.c', flesh: { phase: "稽查定性·D@gov", watcher: 'disc' } },
      "稽查定性|M@gov": { ref: 'tax.M6.a', flesh: { phase: "稽查定性·M@gov", watcher: 'disc' } },
      "收入问效|C@gov": { ref: 'tax.C7.d', flesh: { phase: "收入问效·C@gov", watcher: 'upper' } },
      "收入问效|E@gov": { ref: 'tax.E5.a', flesh: { phase: "收入问效·E@gov", watcher: 'mass' } },
      "收入问效|M@gov": { ref: 'tax.M5.b', flesh: { phase: "收入问效·M@gov", watcher: 'mass' } }
    },

    transitions: {
      "税源摸底": { any: "优惠落实", poor: { stage: "优惠落实", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "优惠落实" },
      "优惠落实": { any: "申报清缴", poor: { stage: "申报清缴", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "申报清缴" },
      "申报清缴": { any: "发票风险", poor: { stage: "发票风险", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "发票风险" },
      "发票风险": { any: "退税办理", poor: { stage: "退税办理", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "退税办理" },
      "退税办理": { any: "稽查定性", poor: { stage: "稽查定性", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "稽查定性" },
      "稽查定性": { any: "收入问效", poor: { stage: "收入问效", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "收入问效" },
      "收入问效": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'tax-by-line', matterId: 'tax-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'tax') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
