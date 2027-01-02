/* ============================================================================
 * L5-content / matters / superv.js —— M4 B 序列条线迁移：「纪委·纪检监督」
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，零 L0–L4 内核改动。
 *   序列池口 sysCls='disc'（切面键后缀 @disc，非本池口岗位取片全 null）；
 *   业务条线 line='superv'，L2 lineKeep（onTransfer + nextFor）双保险：
 *   调离本业务条线或调出 disc 池口 → 退居背景仍 tick 推进，调回自动恢复出片。
 *   起项 when 限定 lineOf==='superv' && sysClsOf==='disc' + 既有 examine/project 信号。
 * 七阶段：线索受理 → 初核方案 → 谈话核实 → 审查调查 → 审理定性 → 处分执行 → 促改评查
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("superv-cycle", {
    title: "一条问题线索从受理初核、审查调查到以案促改的全链",
    domain: ["superv","discipline","disc"],
    line: 'superv', sysCls: 'disc',
    source: 'mechanism',
    initiator: 'upper',
    liability: "执纪执法办案质量与安全责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["线索受理","初核方案","谈话核实","审查调查","审理定性","处分执行","促改评查"],

    cast: ['C@disc', 'D@disc', 'E@disc', 'M@disc', 'P@disc'],

    slices: {
      "线索受理|C@disc": { ref: 'superv.C1.a', flesh: { phase: "线索受理·C", watcher: 'self' } },
      "线索受理|D@disc": { ref: 'superv.D1.a', flesh: { phase: "线索受理·D", watcher: 'upper' } },
      "线索受理|M@disc": { ref: 'superv.M3.a', flesh: { phase: "线索受理·M", watcher: 'peer' } },
      "线索受理|P@disc": { ref: 'superv.P2.a', flesh: { phase: "线索受理·P", watcher: 'upper' } },
      "初核方案|D@disc": { ref: 'superv.D2.a', flesh: { phase: "初核方案·D", watcher: 'self' } },
      "初核方案|M@disc": { ref: 'superv.M5.a', flesh: { phase: "初核方案·M", watcher: 'upper' } },
      "谈话核实|C@disc": { ref: 'superv.C4.b', flesh: { phase: "谈话核实·C", watcher: 'self' } },
      "谈话核实|D@disc": { ref: 'superv.C4.d', flesh: { phase: "谈话核实·D", watcher: 'disc' } },
      "谈话核实|E@disc": { ref: 'superv.C4.e', flesh: { phase: "谈话核实·E", watcher: 'self' } },
      "审查调查|D@disc": { ref: 'superv.D6.a', flesh: { phase: "审查调查·D", watcher: 'disc' } },
      "审查调查|M@disc": { ref: 'superv.M6.a', flesh: { phase: "审查调查·M", watcher: 'disc' } },
      "审查调查|C@disc": { ref: 'superv.C5.b', flesh: { phase: "审查调查·C", watcher: 'self' } },
      "审理定性|M@disc": { ref: 'superv.M6.b', flesh: { phase: "审理定性·M", watcher: 'disc' } },
      "审理定性|P@disc": { ref: 'superv.P6.a', flesh: { phase: "审理定性·P", watcher: 'upper' } },
      "审理定性|C@disc": { ref: 'superv.C7.e', flesh: { phase: "审理定性·C", watcher: 'disc' } },
      "处分执行|C@disc": { ref: 'superv.C5.a', flesh: { phase: "处分执行·C", watcher: 'self' } },
      "处分执行|D@disc": { ref: 'superv.C7.c', flesh: { phase: "处分执行·D", watcher: 'self' } },
      "促改评查|C@disc": { ref: 'superv.C7.d', flesh: { phase: "促改评查·C", watcher: 'upper' } },
      "促改评查|D@disc": { ref: 'superv.D5.a', flesh: { phase: "促改评查·D", watcher: 'upper' } },
      "促改评查|E@disc": { ref: 'superv.E2.a', flesh: { phase: "促改评查·E", watcher: 'peer' } },
      "促改评查|P@disc": { ref: 'superv.P6.b', flesh: { phase: "促改评查·P", watcher: 'disc' } }
    },

    transitions: {
      "线索受理": { any: "初核方案", poor: { stage: "初核方案", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "初核方案" },
      "初核方案": { any: "谈话核实", poor: { stage: "谈话核实", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "谈话核实" },
      "谈话核实": { any: "审查调查", poor: { stage: "审查调查", watchers: [{ type: 'disc', strength: 0.6 }] }, idle: "审查调查" },
      "审查调查": { any: "审理定性", poor: { stage: "审理定性", watchers: [{ type: 'disc', strength: 0.6 }] }, idle: "审理定性" },
      "审理定性": { any: "处分执行", poor: { stage: "处分执行", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "处分执行" },
      "处分执行": { any: "促改评查", poor: { stage: "促改评查", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "促改评查" },
      "促改评查": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'superv-by-line', matterId: 'superv-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'disc' || I.lineOf(s) !== 'superv') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
