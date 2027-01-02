/* ============================================================================
 * L5-content / matters / proc.js —— M4 B 序列条线迁移：「法检·检察审查监督」
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，零 L0–L4 内核改动。
 *   序列池口 sysCls='legal'（切面键后缀 @legal，非本池口岗位取片全 null）；
 *   业务条线 line='proc'，L2 lineKeep（onTransfer + nextFor）双保险：
 *   调离本业务条线或调出 legal 池口 → 退居背景仍 tick 推进，调回自动恢复出片。
 *   起项 when 限定 lineOf==='proc' && sysClsOf==='legal' + 既有 examine/project 信号。
 * 七阶段：受案审查 → 侦查监督 → 羁押审查 → 认罪具结 → 审查裁量 → 出庭监督 → 评查申诉
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("proc-cycle", {
    title: "一批刑事案件审查起诉与诉讼监督的办理全链",
    domain: ["proc","procuratorate","legal"],
    line: 'proc', sysCls: 'legal',
    source: 'mechanism',
    initiator: 'upper',
    liability: "审查起诉质量与法律监督刚性责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["受案审查","侦查监督","羁押审查","认罪具结","审查裁量","出庭监督","评查申诉"],

    cast: ['C@legal', 'D@legal', 'E@legal', 'M@legal', 'P@legal'],

    slices: {
      "受案审查|C@legal": { ref: 'proc.C1.a', flesh: { phase: "受案审查·C", watcher: 'self' } },
      "受案审查|D@legal": { ref: 'proc.C1.b', flesh: { phase: "受案审查·D", watcher: 'self' } },
      "侦查监督|D@legal": { ref: 'proc.D4.a', flesh: { phase: "侦查监督·D", watcher: 'disc' } },
      "侦查监督|C@legal": { ref: 'proc.C5.d', flesh: { phase: "侦查监督·C", watcher: 'self' } },
      "侦查监督|M@legal": { ref: 'proc.M5.a', flesh: { phase: "侦查监督·M", watcher: 'upper' } },
      "羁押审查|C@legal": { ref: 'proc.C4.a', flesh: { phase: "羁押审查·C", watcher: 'self' } },
      "羁押审查|D@legal": { ref: 'proc.D6.a', flesh: { phase: "羁押审查·D", watcher: 'mass' } },
      "认罪具结|C@legal": { ref: 'proc.C4.e', flesh: { phase: "认罪具结·C", watcher: 'self' } },
      "认罪具结|D@legal": { ref: 'proc.C4.c', flesh: { phase: "认罪具结·D", watcher: 'mass' } },
      "审查裁量|C@legal": { ref: 'proc.C7.a', flesh: { phase: "审查裁量·C", watcher: 'self' } },
      "审查裁量|M@legal": { ref: 'proc.M6.a', flesh: { phase: "审查裁量·M", watcher: 'disc' } },
      "出庭监督|C@legal": { ref: 'proc.C4.d', flesh: { phase: "出庭监督·C", watcher: 'mass' } },
      "出庭监督|M@legal": { ref: 'proc.M3.a', flesh: { phase: "出庭监督·M", watcher: 'peer' } },
      "评查申诉|C@legal": { ref: 'proc.C1.e', flesh: { phase: "评查申诉·C", watcher: 'self' } },
      "评查申诉|D@legal": { ref: 'proc.D5.b', flesh: { phase: "评查申诉·D", watcher: 'mass' } },
      "评查申诉|E@legal": { ref: 'proc.E7.a', flesh: { phase: "评查申诉·E", watcher: 'upper' } },
      "评查申诉|P@legal": { ref: 'proc.P6.a', flesh: { phase: "评查申诉·P", watcher: 'disc' } }
    },

    transitions: {
      "受案审查": { any: "侦查监督", poor: { stage: "侦查监督", watchers: [{ type: 'disc', strength: 0.6 }] }, idle: "侦查监督" },
      "侦查监督": { any: "羁押审查", poor: { stage: "羁押审查", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "羁押审查" },
      "羁押审查": { any: "认罪具结", poor: { stage: "认罪具结", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "认罪具结" },
      "认罪具结": { any: "审查裁量", poor: { stage: "审查裁量", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "审查裁量" },
      "审查裁量": { any: "出庭监督", poor: { stage: "出庭监督", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "出庭监督" },
      "出庭监督": { any: "评查申诉", poor: { stage: "评查申诉", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "评查申诉" },
      "评查申诉": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'proc-by-line', matterId: 'proc-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'legal' || I.lineOf(s) !== 'proc') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
