/* ============================================================================
 * L5-content / matters / org.js —— M4 B 序列条线迁移：「党委·组织干部」
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，零 L0–L4 内核改动。
 *   序列池口 sysCls='party'（切面键后缀 @party，非本池口岗位取片全 null）；
 *   业务条线 line='org'，L2 lineKeep（onTransfer + nextFor）双保险：
 *   调离本业务条线或调出 party 池口 → 退居背景仍 tick 推进，调回自动恢复出片。
 *   起项 when 限定 lineOf==='org' && sysClsOf==='party' + 既有 examine/project 信号。
 * 七阶段：动议酝酿 → 推荐考察 → 档案审查 → 职数人才 → 部务讨论 → 公示任命 → 监督倒查
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("org-cycle", {
    title: "一批干部选拔任用从动议酝酿到监督倒查的全链",
    domain: ["org","cadre","party"],
    line: 'org', sysCls: 'party',
    source: 'mechanism',
    initiator: 'upper',
    liability: "选人用人程序公正与干部监督责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["动议酝酿","推荐考察","档案审查","职数人才","部务讨论","公示任命","监督倒查"],

    cast: ['C@party', 'D@party', 'E@party', 'M@party', 'P@party'],

    slices: {
      "动议酝酿|D@party": { ref: 'org.D2.a', flesh: { phase: "动议酝酿·D", watcher: 'peer' } },
      "动议酝酿|P@party": { ref: 'org.P2.a', flesh: { phase: "动议酝酿·P", watcher: 'upper' } },
      "动议酝酿|M@party": { ref: 'org.M3.f', flesh: { phase: "动议酝酿·M", watcher: 'peer' } },
      "推荐考察|C@party": { ref: 'org.C1.a', flesh: { phase: "推荐考察·C", watcher: 'self' } },
      "推荐考察|D@party": { ref: 'org.C3.a', flesh: { phase: "推荐考察·D", watcher: 'self' } },
      "推荐考察|M@party": { ref: 'org.M3.g', flesh: { phase: "推荐考察·M", watcher: 'upper' } },
      "档案审查|C@party": { ref: 'org.C1.b', flesh: { phase: "档案审查·C", watcher: 'self' } },
      "档案审查|D@party": { ref: 'org.D6.a', flesh: { phase: "档案审查·D", watcher: 'disc' } },
      "职数人才|D@party": { ref: 'org.D4.a', flesh: { phase: "职数人才·D", watcher: 'upper' } },
      "职数人才|E@party": { ref: 'org.E5.d', flesh: { phase: "职数人才·E", watcher: 'upper' } },
      "职数人才|M@party": { ref: 'org.M5.e', flesh: { phase: "职数人才·M", watcher: 'peer' } },
      "部务讨论|M@party": { ref: 'org.M3.a', flesh: { phase: "部务讨论·M", watcher: 'upper' } },
      "部务讨论|D@party": { ref: 'org.D4.d', flesh: { phase: "部务讨论·D", watcher: 'self' } },
      "部务讨论|P@party": { ref: 'org.P3.z', flesh: { phase: "部务讨论·P", watcher: 'upper' } },
      "公示任命|E@party": { ref: 'org.E3.a', flesh: { phase: "公示任命·E", watcher: 'disc' } },
      "公示任命|M@party": { ref: 'org.M6.a', flesh: { phase: "公示任命·M", watcher: 'upper' } },
      "监督倒查|C@party": { ref: 'org.C1.e', flesh: { phase: "监督倒查·C", watcher: 'self' } },
      "监督倒查|D@party": { ref: 'org.D5.f', flesh: { phase: "监督倒查·D", watcher: 'disc' } },
      "监督倒查|M@party": { ref: 'org.M6.e', flesh: { phase: "监督倒查·M", watcher: 'disc' } },
      "监督倒查|E@party": { ref: 'org.E2.c', flesh: { phase: "监督倒查·E", watcher: 'upper' } }
    },

    transitions: {
      "动议酝酿": { any: "推荐考察", poor: { stage: "推荐考察", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "推荐考察" },
      "推荐考察": { any: "档案审查", poor: { stage: "档案审查", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "档案审查" },
      "档案审查": { any: "职数人才", poor: { stage: "职数人才", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "职数人才" },
      "职数人才": { any: "部务讨论", poor: { stage: "部务讨论", watchers: [{ type: 'upper', strength: 0.6 }] }, idle: "部务讨论" },
      "部务讨论": { any: "公示任命", poor: { stage: "公示任命", watchers: [{ type: 'disc', strength: 0.6 }] }, idle: "公示任命" },
      "公示任命": { any: "监督倒查", poor: { stage: "监督倒查", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "监督倒查" },
      "监督倒查": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'org-by-line', matterId: 'org-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'party' || I.lineOf(s) !== 'org') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
