/* ============================================================================
 * L5-content / matters / npc.js —— M4 B 序列条线迁移：「民大·议案监督」
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，零 L0–L4 内核改动。
 *   序列池口 sysCls='npc'（切面键后缀 @npc，非本池口岗位取片全 null）；
 *   业务条线 line='npc'，L2 lineKeep（onTransfer + nextFor）双保险：
 *   调离本业务条线或调出 npc 池口 → 退居背景仍 tick 推进，调回自动恢复出片。
 *   起项 when 限定 lineOf==='npc' && sysClsOf==='npc' + 既有 examine/project 信号。
 * 七阶段：建议征集 → 分类交办 → 视察调研 → 预算审查 → 审议询问 → 督办答复 → 评议问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("npc-cycle", {
    title: "一批代表建议与监督议题从交办调研到督办评议的全链",
    domain: ["npc","assembly","npc"],
    line: 'npc', sysCls: 'npc',
    source: 'mechanism',
    initiator: 'upper',
    liability: "代表建议办理监督与宪法法律实施监督责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["建议征集","分类交办","视察调研","预算审查","审议询问","督办答复","评议问效"],

    cast: ['C@npc', 'D@npc', 'E@npc', 'M@npc', 'P@npc'],

    slices: {
      "建议征集|C@npc": { ref: 'npc.C4.h', flesh: { phase: "建议征集·C", watcher: 'self' } },
      "建议征集|D@npc": { ref: 'npc.D1.a', flesh: { phase: "建议征集·D", watcher: 'upper' } },
      "建议征集|M@npc": { ref: 'npc.M3.b', flesh: { phase: "建议征集·M", watcher: 'mass' } },
      "分类交办|C@npc": { ref: 'npc.C1.b', flesh: { phase: "分类交办·C", watcher: 'self' } },
      "分类交办|D@npc": { ref: 'npc.C1.d', flesh: { phase: "分类交办·D", watcher: 'upper' } },
      "分类交办|M@npc": { ref: 'npc.M3.z', flesh: { phase: "分类交办·M", watcher: 'upper' } },
      "视察调研|C@npc": { ref: 'npc.C4.d', flesh: { phase: "视察调研·C", watcher: 'mass' } },
      "视察调研|D@npc": { ref: 'npc.C4.e', flesh: { phase: "视察调研·D", watcher: 'peer' } },
      "预算审查|C@npc": { ref: 'npc.C4.a', flesh: { phase: "预算审查·C", watcher: 'self' } },
      "预算审查|M@npc": { ref: 'npc.M5.a', flesh: { phase: "预算审查·M", watcher: 'upper' } },
      "预算审查|P@npc": { ref: 'npc.P3.b', flesh: { phase: "预算审查·P", watcher: 'mass' } },
      "审议询问|D@npc": { ref: 'npc.D2.a', flesh: { phase: "审议询问·D", watcher: 'peer' } },
      "审议询问|P@npc": { ref: 'npc.P3.a', flesh: { phase: "审议询问·P", watcher: 'upper' } },
      "督办答复|C@npc": { ref: 'npc.C7.a', flesh: { phase: "督办答复·C", watcher: 'mass' } },
      "督办答复|D@npc": { ref: 'npc.D4.a', flesh: { phase: "督办答复·D", watcher: 'upper' } },
      "督办答复|E@npc": { ref: 'npc.E3.a', flesh: { phase: "督办答复·E", watcher: 'mass' } },
      "评议问效|P@npc": { ref: 'npc.P6.a', flesh: { phase: "评议问效·P", watcher: 'disc' } },
      "评议问效|D@npc": { ref: 'npc.D5.a', flesh: { phase: "评议问效·D", watcher: 'peer' } },
      "评议问效|E@npc": { ref: 'npc.E2.a', flesh: { phase: "评议问效·E", watcher: 'upper' } }
    },

    transitions: {
      "建议征集": { any: "分类交办", poor: { stage: "分类交办", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "分类交办" },
      "分类交办": { any: "视察调研", poor: { stage: "视察调研", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "视察调研" },
      "视察调研": { any: "预算审查", poor: { stage: "预算审查", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "预算审查" },
      "预算审查": { any: "审议询问", poor: { stage: "审议询问", watchers: [{ type: 'peer', strength: 0.6 }] }, idle: "审议询问" },
      "审议询问": { any: "督办答复", poor: { stage: "督办答复", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "督办答复" },
      "督办答复": { any: "评议问效", poor: { stage: "评议问效", watchers: [{ type: 'disc', strength: 0.6 }] }, idle: "评议问效" },
      "评议问效": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'npc-by-line', matterId: 'npc-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'npc' || I.lineOf(s) !== 'npc') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
