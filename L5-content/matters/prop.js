/* ============================================================================
 * L5-content / matters / prop.js —— M4 B 序列条线迁移：「党委·宣传思想与舆情」
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，零 L0–L4 内核改动。
 *   序列池口 sysCls='party'（切面键后缀 @party，非本池口岗位取片全 null）；
 *   业务条线 line='prop'，L2 lineKeep（onTransfer + nextFor）双保险：
 *   调离本业务条线或调出 party 池口 → 退居背景仍 tick 推进，调回自动恢复出片。
 *   起项 when 限定 lineOf==='prop' && sysClsOf==='party' + 既有 examine/project 信号。
 * 七阶段：舆情监测 → 口径会商 → 新闻发布 → 主题宣传 → 阵地检查 → 文明创建 → 考核整改
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("prop-cycle", {
    title: "一轮舆情引导、新闻发布与思想文化阵地管理全链",
    domain: ["prop","publicity","party"],
    line: 'prop', sysCls: 'party',
    source: 'mechanism',
    initiator: 'upper',
    liability: "意识形态阵地管理与舆论引导责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["舆情监测","口径会商","新闻发布","主题宣传","阵地检查","文明创建","考核整改"],

    cast: ['C@party', 'D@party', 'E@party', 'M@party', 'P@party'],

    slices: {
      "舆情监测|C@party": { ref: 'prop.C1.a', flesh: { phase: "舆情监测·C", watcher: 'self' } },
      "舆情监测|D@party": { ref: 'prop.C4.c', flesh: { phase: "舆情监测·D", watcher: 'mass' } },
      "舆情监测|E@party": { ref: 'prop.E5.a', flesh: { phase: "舆情监测·E", watcher: 'self' } },
      "口径会商|C@party": { ref: 'prop.C4.a', flesh: { phase: "口径会商·C", watcher: 'self' } },
      "口径会商|D@party": { ref: 'prop.C1.b', flesh: { phase: "口径会商·D", watcher: 'peer' } },
      "口径会商|M@party": { ref: 'prop.M3.c', flesh: { phase: "口径会商·M", watcher: 'peer' } },
      "新闻发布|C@party": { ref: 'prop.C1.e', flesh: { phase: "新闻发布·C", watcher: 'self' } },
      "新闻发布|M@party": { ref: 'prop.M3.a', flesh: { phase: "新闻发布·M", watcher: 'upper' } },
      "新闻发布|P@party": { ref: 'prop.P3.z', flesh: { phase: "新闻发布·P", watcher: 'upper' } },
      "主题宣传|C@party": { ref: 'prop.C7.b', flesh: { phase: "主题宣传·C", watcher: 'self' } },
      "主题宣传|D@party": { ref: 'prop.D2.c', flesh: { phase: "主题宣传·D", watcher: 'upper' } },
      "主题宣传|M@party": { ref: 'prop.M5.c', flesh: { phase: "主题宣传·M", watcher: 'self' } },
      "阵地检查|C@party": { ref: 'prop.C5.d', flesh: { phase: "阵地检查·C", watcher: 'self' } },
      "阵地检查|D@party": { ref: 'prop.D4.c', flesh: { phase: "阵地检查·D", watcher: 'upper' } },
      "文明创建|C@party": { ref: 'prop.C7.e', flesh: { phase: "文明创建·C", watcher: 'self' } },
      "文明创建|D@party": { ref: 'prop.D5.a', flesh: { phase: "文明创建·D", watcher: 'upper' } },
      "考核整改|C@party": { ref: 'prop.C7.c', flesh: { phase: "考核整改·C", watcher: 'self' } },
      "考核整改|E@party": { ref: 'prop.E2.b', flesh: { phase: "考核整改·E", watcher: 'upper' } },
      "考核整改|M@party": { ref: 'prop.M6.d', flesh: { phase: "考核整改·M", watcher: 'mass' } }
    },

    transitions: {
      "舆情监测": { any: "口径会商", poor: { stage: "口径会商", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "口径会商" },
      "口径会商": { any: "新闻发布", poor: { stage: "新闻发布", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "新闻发布" },
      "新闻发布": { any: "主题宣传", poor: { stage: "主题宣传", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "主题宣传" },
      "主题宣传": { any: "阵地检查", poor: { stage: "阵地检查", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "阵地检查" },
      "阵地检查": { any: "文明创建", poor: { stage: "文明创建", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "文明创建" },
      "文明创建": { any: "考核整改", poor: { stage: "考核整改", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "考核整改" },
      "考核整改": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'prop-by-line', matterId: 'prop-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'party' || I.lineOf(s) !== 'prop') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
