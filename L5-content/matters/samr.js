/* ============================================================================
 * L5-content / matters / samr.js —— M4 B 条线族迁移：「samr」（samr）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 *   B 存量语料 ref 复用（100% 本线业务具名模板，零 {subject} 泛化、零跨线通用骨架件）；
 *   A① 文本记忆由 M.memoryLine 自动接入。
 * 格位：C,D,E,M @gov（具名无 P 模板不硬凑）；
 *   def.line='samr'、def.sysCls='gov'，由 L2 lineKeep（onTransfer+nextFor）与 @gov 键共同守线。
 * 七阶段：底数抽查 → 食品药械 → 特种设备 → 收费裁量 → 案源稽查 → 消费维权 → 规范问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define("samr-cycle", {
    title: "一轮食药安全、特种设备与涉企执法的监管全链",
    domain: ["samr","market_reg","gov"],
    line: 'samr', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: "食品药品与特种设备安全监管责任",

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ["底数抽查","食品药械","特种设备","收费裁量","案源稽查","消费维权","规范问效"],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov'],

    slices: {
      "底数抽查|C@gov": { ref: 'samr.C1.b', flesh: { phase: "底数抽查·C@gov", watcher: 'self' } },
      "底数抽查|E@gov": { ref: 'samr.E2.b', flesh: { phase: "底数抽查·E@gov", watcher: 'upper' } },
      "食品药械|C@gov": { ref: 'samr.C4.e', flesh: { phase: "食品药械·C@gov", watcher: 'disc' } },
      "食品药械|D@gov": { ref: 'samr.D2.a', flesh: { phase: "食品药械·D@gov", watcher: 'self' } },
      "食品药械|M@gov": { ref: 'samr.M5.c', flesh: { phase: "食品药械·M@gov", watcher: 'upper' } },
      "特种设备|C@gov": { ref: 'samr.C1.e', flesh: { phase: "特种设备·C@gov", watcher: 'self' } },
      "特种设备|D@gov": { ref: 'samr.D5.a', flesh: { phase: "特种设备·D@gov", watcher: 'mass' } },
      "特种设备|M@gov": { ref: 'samr.M6.d', flesh: { phase: "特种设备·M@gov", watcher: 'disc' } },
      "收费裁量|C@gov": { ref: 'samr.C5.b', flesh: { phase: "收费裁量·C@gov", watcher: 'mass' } },
      "收费裁量|D@gov": { ref: 'samr.D5.c', flesh: { phase: "收费裁量·D@gov", watcher: 'disc' } },
      "收费裁量|M@gov": { ref: 'samr.M3.a', flesh: { phase: "收费裁量·M@gov", watcher: 'upper' } },
      "案源稽查|C@gov": { ref: 'samr.C4.c', flesh: { phase: "案源稽查·C@gov", watcher: 'self' } },
      "案源稽查|D@gov": { ref: 'samr.D4.c', flesh: { phase: "案源稽查·D@gov", watcher: 'upper' } },
      "案源稽查|M@gov": { ref: 'samr.M6.a', flesh: { phase: "案源稽查·M@gov", watcher: 'disc' } },
      "消费维权|C@gov": { ref: 'samr.C4.g', flesh: { phase: "消费维权·C@gov", watcher: 'mass' } },
      "消费维权|D@gov": { ref: 'samr.D5.f', flesh: { phase: "消费维权·D@gov", watcher: 'mass' } },
      "规范问效|C@gov": { ref: 'samr.C7.c', flesh: { phase: "规范问效·C@gov", watcher: 'self' } },
      "规范问效|E@gov": { ref: 'samr.E5.a', flesh: { phase: "规范问效·E@gov", watcher: 'upper' } },
      "规范问效|M@gov": { ref: 'samr.M5.b', flesh: { phase: "规范问效·M@gov", watcher: 'upper' } }
    },

    transitions: {
      "底数抽查": { any: "食品药械", poor: { stage: "食品药械", watchers: [{ type: 'disc', strength: 0.65 }] }, idle: "食品药械" },
      "食品药械": { any: "特种设备", poor: { stage: "特种设备", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "特种设备" },
      "特种设备": { any: "收费裁量", poor: { stage: "收费裁量", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "收费裁量" },
      "收费裁量": { any: "案源稽查", poor: { stage: "案源稽查", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "案源稽查" },
      "案源稽查": { any: "消费维权", poor: { stage: "消费维权", watchers: [{ type: 'mass', strength: 0.6 }] }, idle: "消费维权" },
      "消费维权": { any: "规范问效", poor: { stage: "规范问效", watchers: [{ type: 'self', strength: 0.6 }] }, idle: "规范问效" },
      "规范问效": { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'samr-by-line', matterId: 'samr-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'samr') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
