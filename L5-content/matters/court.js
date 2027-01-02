/* ============================================================================
 * L5-content / matters / court.js —— M4 B 序列条线迁移：「法检·法院审判执行」
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，零 L0–L4 内核改动。
 *   序列池口 sysCls='legal'（切面键后缀 @legal，非本池口岗位取片全 null）；
 *   业务条线 line='court'，L2 lineKeep（onTransfer + nextFor）双保险：
 *   调离本业务条线或调出 legal 池口 → 退居背景仍 tick 推进，调回自动恢复出片。
 *   起项 when 限定 lineOf==='court' && sysClsOf==='legal' + 既有 examine/project 信号。
 * 七阶段：立案分流 → 送达保全 → 庭审调查 → 合议裁判 → 执行查控 → 案款发放 → 评查信访
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("court-cycle", {
    title: "一件案件从立案分流、庭审查明到裁判执行的全链",
    domain: ["court","judiciary","legal"],
    line: 'court', sysCls: 'legal',
    source: 'mechanism',
    initiator: 'upper',
    liability: "公正审判与生效裁判执行责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["立案分流","送达保全","庭审调查","合议裁判","执行查控","案款发放","评查信访"],

    cast: ['C@legal', 'D@legal', 'E@legal', 'M@legal', 'P@legal'],

    slices: {
      "立案分流|C@legal": { ref: 'court.C1.a', flesh: { phase: "立案分流·C", watcher: 'self' } },
      "立案分流|D@legal": { ref: 'court.C1.b', flesh: { phase: "立案分流·D", watcher: 'peer' } },
      "送达保全|C@legal": { ref: 'court.C4.b', flesh: { phase: "送达保全·C", watcher: 'self' } },
      "送达保全|D@legal": { ref: 'court.D6.a', flesh: { phase: "送达保全·D", watcher: 'mass' } },
      "庭审调查|C@legal": { ref: 'court.C4.a', flesh: { phase: "庭审调查·C", watcher: 'self' } },
      "庭审调查|D@legal": { ref: 'court.C4.d', flesh: { phase: "庭审调查·D", watcher: 'mass' } },
      "合议裁判|M@legal": { ref: 'court.M3.a', flesh: { phase: "合议裁判·M", watcher: 'disc' } },
      "合议裁判|P@legal": { ref: 'court.P3.a', flesh: { phase: "合议裁判·P", watcher: 'upper' } },
      "合议裁判|D@legal": { ref: 'court.D2.a', flesh: { phase: "合议裁判·D", watcher: 'peer' } },
      "执行查控|D@legal": { ref: 'court.D5.b', flesh: { phase: "执行查控·D", watcher: 'mass' } },
      "执行查控|E@legal": { ref: 'court.E2.a', flesh: { phase: "执行查控·E", watcher: 'self' } },
      "执行查控|M@legal": { ref: 'court.M3.b', flesh: { phase: "执行查控·M", watcher: 'disc' } },
      "案款发放|C@legal": { ref: 'court.C1.e', flesh: { phase: "案款发放·C", watcher: 'self' } },
      "案款发放|P@legal": { ref: 'court.P6.a', flesh: { phase: "案款发放·P", watcher: 'disc' } },
      "评查信访|C@legal": { ref: 'court.C5.b', flesh: { phase: "评查信访·C", watcher: 'mass' } },
      "评查信访|D@legal": { ref: 'court.D5.a', flesh: { phase: "评查信访·D", watcher: 'mass' } },
      "评查信访|E@legal": { ref: 'court.E5.a', flesh: { phase: "评查信访·E", watcher: 'upper' } },
      "评查信访|M@legal": { ref: 'court.M6.a', flesh: { phase: "评查信访·M", watcher: 'disc' } }
    },

    transitions: {
      "立案分流": { any: "送达保全", poor: { stage: "送达保全", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "送达保全" },
      "送达保全": { any: "庭审调查", poor: { stage: "庭审调查", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "庭审调查" },
      "庭审调查": { any: "合议裁判", poor: { stage: "合议裁判", watchers: [{ type: 'disc', strength: 0.6 }] }, idle: "合议裁判" },
      "合议裁判": { any: "执行查控", poor: { stage: "执行查控", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "执行查控" },
      "执行查控": { any: "案款发放", poor: { stage: "案款发放", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "案款发放" },
      "案款发放": { any: "评查信访", poor: { stage: "评查信访", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "评查信访" },
      "评查信访": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'court-by-line', matterId: 'court-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'legal' || I.lineOf(s) !== 'court') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
