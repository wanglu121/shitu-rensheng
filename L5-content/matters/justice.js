/* ============================================================================
 * L5-content / matters / justice.js —— M4 B 条线族迁移：「justice」（justice）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M @gov（具名无 P 模板不硬凑）；
 *   def.line='justice'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：复议受理 → 复议审理 → 社区矫正 → 法律援助 → 律师公证 → 纠纷调解 → 监督问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("justice-cycle", {
    title: "一域行政复议、矫正、法援与律公监管的运转全链",
    domain: ["justice","judicial_admin","gov"],
    line: 'justice', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "行政复议公正与法律服务监管责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["复议受理","复议审理","社区矫正","法律援助","律师公证","纠纷调解","监督问效"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov'],

    slices: {
      "复议受理|C@gov": { ref: 'justice.C1.a', flesh: { phase: "复议受理·C@gov", watcher: 'self' } },
      "复议受理|D@gov": { ref: 'justice.D4.c', flesh: { phase: "复议受理·D@gov", watcher: 'self' } },
      "复议审理|D@gov": { ref: 'justice.D4.a', flesh: { phase: "复议审理·D@gov", watcher: 'upper' } },
      "复议审理|M@gov": { ref: 'justice.M3.b', flesh: { phase: "复议审理·M@gov", watcher: 'peer' } },
      "社区矫正|C@gov": { ref: 'justice.C7.a', flesh: { phase: "社区矫正·C@gov", watcher: 'self' } },
      "社区矫正|D@gov": { ref: 'justice.D2.a', flesh: { phase: "社区矫正·D@gov", watcher: 'self' } },
      "社区矫正|E@gov": { ref: 'justice.E3.a', flesh: { phase: "社区矫正·E@gov", watcher: 'peer' } },
      "社区矫正|M@gov": { ref: 'justice.M3.a', flesh: { phase: "社区矫正·M@gov", watcher: 'upper' } },
      "法律援助|C@gov": { ref: 'justice.C1.d', flesh: { phase: "法律援助·C@gov", watcher: 'mass' } },
      "法律援助|D@gov": { ref: 'justice.C5.c', flesh: { phase: "法律援助·D@gov", watcher: 'self' } },
      "律师公证|C@gov": { ref: 'justice.C4.a', flesh: { phase: "律师公证·C@gov", watcher: 'disc' } },
      "律师公证|D@gov": { ref: 'justice.D5.a', flesh: { phase: "律师公证·D@gov", watcher: 'mass' } },
      "律师公证|E@gov": { ref: 'justice.E5.a', flesh: { phase: "律师公证·E@gov", watcher: 'upper' } },
      "纠纷调解|D@gov": { ref: 'justice.D1.a', flesh: { phase: "纠纷调解·D@gov", watcher: 'mass' } },
      "纠纷调解|M@gov": { ref: 'justice.M3.c', flesh: { phase: "纠纷调解·M@gov", watcher: 'peer' } },
      "监督问效|C@gov": { ref: 'justice.C7.b', flesh: { phase: "监督问效·C@gov", watcher: 'self' } },
      "监督问效|D@gov": { ref: 'justice.D6.a', flesh: { phase: "监督问效·D@gov", watcher: 'disc' } },
      "监督问效|M@gov": { ref: 'justice.M5.a', flesh: { phase: "监督问效·M@gov", watcher: 'upper' } },
      "监督问效|E@gov": { ref: 'justice.E7.a', flesh: { phase: "监督问效·E@gov", watcher: 'upper' } }
    },

    transitions: {
      "复议受理": { any: "复议审理", poor: { stage: "复议审理", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "复议审理" },
      "复议审理": { any: "社区矫正", poor: { stage: "社区矫正", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "社区矫正" },
      "社区矫正": { any: "法律援助", poor: { stage: "法律援助", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "法律援助" },
      "法律援助": { any: "律师公证", poor: { stage: "律师公证", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "律师公证" },
      "律师公证": { any: "纠纷调解", poor: { stage: "纠纷调解", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "纠纷调解" },
      "纠纷调解": { any: "监督问效", poor: { stage: "监督问效", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "监督问效" },
      "监督问效": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'justice-by-line', matterId: 'justice-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'justice') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
