/* ============================================================================
 * L5-content / matters / polaff.js —— M4 B 序列条线迁移：「党委·政法统筹与监督」
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，零 L0–L4 内核改动。
 *   序列池口 sysCls='party'（切面键后缀 @party，非本池口岗位取片全 null）；
 *   业务条线 line='polaff'，L2 lineKeep（onTransfer + nextFor）双保险：
 *   调离本业务条线或调出 party 池口 → 退居背景仍 tick 推进，调回自动恢复出片。
 *   起项 when 限定 lineOf==='polaff' && sysClsOf==='party' + 既有 examine/project 信号。
 * 七阶段：风险研判 → 矛盾纠纷 → 案件协调 → 执法监督 → 涉诉信访 → 队伍建设 → 平安考核
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("polaff-cycle", {
    title: "一轮政法统筹、案件协调与执法司法监督推进全链",
    domain: ["polaff","political_legal","party"],
    line: 'polaff', sysCls: 'party',
    source: 'mechanism',
    initiator: 'upper',
    liability: "政法统筹协调与执法监督责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["风险研判","矛盾纠纷","案件协调","执法监督","涉诉信访","队伍建设","平安考核"],

    cast: ['C@party', 'D@party', 'E@party', 'M@party', 'P@party'],

    slices: {
      "风险研判|D@party": { ref: 'polaff.D2.a', flesh: { phase: "风险研判·D", watcher: 'upper' } },
      "风险研判|C@party": { ref: 'polaff.C5.a', flesh: { phase: "风险研判·C", watcher: 'self' } },
      "风险研判|E@party": { ref: 'polaff.E3.a', flesh: { phase: "风险研判·E", watcher: 'upper' } },
      "矛盾纠纷|M@party": { ref: 'polaff.M3.g', flesh: { phase: "矛盾纠纷·M", watcher: 'mass' } },
      "矛盾纠纷|E@party": { ref: 'polaff.E5.a', flesh: { phase: "矛盾纠纷·E", watcher: 'self' } },
      "矛盾纠纷|C@party": { ref: 'polaff.C1.b', flesh: { phase: "矛盾纠纷·C", watcher: 'self' } },
      "案件协调|C@party": { ref: 'polaff.C1.a', flesh: { phase: "案件协调·C", watcher: 'self' } },
      "案件协调|D@party": { ref: 'polaff.D5.h', flesh: { phase: "案件协调·D", watcher: 'peer' } },
      "案件协调|M@party": { ref: 'polaff.M3.a', flesh: { phase: "案件协调·M", watcher: 'upper' } },
      "执法监督|C@party": { ref: 'polaff.C4.b', flesh: { phase: "执法监督·C", watcher: 'disc' } },
      "执法监督|D@party": { ref: 'polaff.D4.e', flesh: { phase: "执法监督·D", watcher: 'disc' } },
      "执法监督|M@party": { ref: 'polaff.M6.f', flesh: { phase: "执法监督·M", watcher: 'upper' } },
      "涉诉信访|C@party": { ref: 'polaff.C5.e', flesh: { phase: "涉诉信访·C", watcher: 'self' } },
      "涉诉信访|D@party": { ref: 'polaff.D5.a', flesh: { phase: "涉诉信访·D", watcher: 'mass' } },
      "队伍建设|C@party": { ref: 'polaff.C1.e', flesh: { phase: "队伍建设·C", watcher: 'disc' } },
      "队伍建设|D@party": { ref: 'polaff.D6.e', flesh: { phase: "队伍建设·D", watcher: 'disc' } },
      "队伍建设|M@party": { ref: 'polaff.M6.a', flesh: { phase: "队伍建设·M", watcher: 'upper' } },
      "队伍建设|P@party": { ref: 'polaff.P2.a', flesh: { phase: "队伍建设·P", watcher: 'upper' } },
      "平安考核|C@party": { ref: 'polaff.C7.a', flesh: { phase: "平安考核·C", watcher: 'self' } },
      "平安考核|E@party": { ref: 'polaff.E2.c', flesh: { phase: "平安考核·E", watcher: 'upper' } },
      "平安考核|M@party": { ref: 'polaff.M5.d', flesh: { phase: "平安考核·M", watcher: 'peer' } }
    },

    transitions: {
      "风险研判": { any: "矛盾纠纷", poor: { stage: "矛盾纠纷", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "矛盾纠纷" },
      "矛盾纠纷": { any: "案件协调", poor: { stage: "案件协调", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "案件协调" },
      "案件协调": { any: "执法监督", poor: { stage: "执法监督", watchers: [{ type: 'disc', strength: 0.6 }] }, idle: "执法监督" },
      "执法监督": { any: "涉诉信访", poor: { stage: "涉诉信访", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "涉诉信访" },
      "涉诉信访": { any: "队伍建设", poor: { stage: "队伍建设", watchers: [{ type: 'disc', strength: 0.6 }] }, idle: "队伍建设" },
      "队伍建设": { any: "平安考核", poor: { stage: "平安考核", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "平安考核" },
      "平安考核": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'polaff-by-line', matterId: 'polaff-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'party' || I.lineOf(s) !== 'polaff') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
