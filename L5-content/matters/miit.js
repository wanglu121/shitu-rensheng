/* ============================================================================
 * L5-content / matters / miit.js —— M4 B 条线族迁移：「miit」（miit）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M,P @gov（五角色具名全覆盖）；
 *   def.line='miit'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：企业摸底 → 项目申报 → 奖补评审 → 建设调度 → 无线基站 → 验收清欠 → 绩效问责
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("miit-cycle", {
    title: "一批工业技改奖补、企业培育与无线电基站治理推进链",
    domain: ["miit","industry","gov"],
    line: 'miit', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "工业技改资金绩效与行业运行监管责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["企业摸底","项目申报","奖补评审","建设调度","无线基站","验收清欠","绩效问责"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      "企业摸底|C@gov": { ref: 'miit.C1.e', flesh: { phase: "企业摸底·C@gov", watcher: 'self' } },
      "企业摸底|D@gov": { ref: 'miit.D5.i', flesh: { phase: "企业摸底·D@gov", watcher: 'upper' } },
      "项目申报|C@gov": { ref: 'miit.C1.a', flesh: { phase: "项目申报·C@gov", watcher: 'self' } },
      "项目申报|P@gov": { ref: 'miit.P2.a', flesh: { phase: "项目申报·P@gov", watcher: 'upper' } },
      "奖补评审|D@gov": { ref: 'miit.D2.a', flesh: { phase: "奖补评审·D@gov", watcher: 'upper' } },
      "奖补评审|M@gov": { ref: 'miit.M3.a', flesh: { phase: "奖补评审·M@gov", watcher: 'peer' } },
      "奖补评审|C@gov": { ref: 'miit.C5.f', flesh: { phase: "奖补评审·C@gov", watcher: 'disc' } },
      "建设调度|M@gov": { ref: 'miit.M5.j', flesh: { phase: "建设调度·M@gov", watcher: 'upper' } },
      "建设调度|E@gov": { ref: 'miit.E2.c', flesh: { phase: "建设调度·E@gov", watcher: 'self' } },
      "无线基站|C@gov": { ref: 'miit.C4.a', flesh: { phase: "无线基站·C@gov", watcher: 'self' } },
      "无线基站|D@gov": { ref: 'miit.D4.f', flesh: { phase: "无线基站·D@gov", watcher: 'upper' } },
      "无线基站|E@gov": { ref: 'miit.E5.a', flesh: { phase: "无线基站·E@gov", watcher: 'mass' } },
      "无线基站|P@gov": { ref: 'miit.P3.a', flesh: { phase: "无线基站·P@gov", watcher: 'upper' } },
      "验收清欠|C@gov": { ref: 'miit.C5.a', flesh: { phase: "验收清欠·C@gov", watcher: 'self' } },
      "验收清欠|E@gov": { ref: 'miit.E3.e', flesh: { phase: "验收清欠·E@gov", watcher: 'peer' } },
      "绩效问责|D@gov": { ref: 'miit.D6.f', flesh: { phase: "绩效问责·D@gov", watcher: 'disc' } },
      "绩效问责|M@gov": { ref: 'miit.M6.a', flesh: { phase: "绩效问责·M@gov", watcher: 'disc' } }
    },

    transitions: {
      "企业摸底": { any: "项目申报", poor: { stage: "项目申报", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "项目申报" },
      "项目申报": { any: "奖补评审", poor: { stage: "奖补评审", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "奖补评审" },
      "奖补评审": { any: "建设调度", poor: { stage: "建设调度", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "建设调度" },
      "建设调度": { any: "无线基站", poor: { stage: "无线基站", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "无线基站" },
      "无线基站": { any: "验收清欠", poor: { stage: "验收清欠", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "验收清欠" },
      "验收清欠": { any: "绩效问责", poor: { stage: "绩效问责", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "绩效问责" },
      "绩效问责": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'miit-by-line', matterId: 'miit-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'miit') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
