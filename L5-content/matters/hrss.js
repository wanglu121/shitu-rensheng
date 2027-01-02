/* ============================================================================
 * L5-content / matters / hrss.js —— M4 B 条线族第八批：「人社」（hrss）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 * 主线：参保扩面 → 就业培训 → 欠薪清欠 → 工伤仲裁 → 基金对账 → 稽核查处 → 问效整改。
 *   「财」具体化由 D5.f 欠薪金额、C5.d/M3.a 社保基金对账与补压、M6.f 基金违规出借等
 *   money 槽具名模板承载。P 仅有泛化模板不硬凑，cast 为 C/D/E/M @gov。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('hrss-cycle', {
    title: '一批就业社保事务与基金安全的运转全链',
    domain: ['hrss', 'social_security', 'gov'],
    line: 'hrss', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '社保基金安全与劳动者权益保障责任',

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ['参保扩面', '就业培训', '欠薪清欠', '工伤仲裁', '基金对账', '稽核查处', '问效整改'],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov'],

    slices: {
      '参保扩面|C@gov': { ref: 'hrss.C1.d', flesh: { phase: '参保扩面·个体户不愿参保名单', watcher: 'self' } },
      '参保扩面|M@gov': { ref: 'hrss.M5.c', flesh: { phase: '参保扩面·灵活就业衔接系统对不上', watcher: 'upper' } },

      '就业培训|C@gov': { ref: 'hrss.C1.c', flesh: { phase: '就业培训·报名与上课两批人', watcher: 'self' } },
      '就业培训|D@gov': { ref: 'hrss.D4.a', flesh: { phase: '就业培训·报裁员同时申稳岗返还', watcher: 'disc' } },
      '就业培训|E@gov': { ref: 'hrss.E5.a', flesh: { phase: '就业培训·补助资金分培训机构', watcher: 'peer' } },

      '欠薪清欠|C@gov': { ref: 'hrss.C4.d', flesh: { phase: '欠薪清欠·工人讨三个月工资', watcher: 'mass' } },
      '欠薪清欠|D@gov': { ref: 'hrss.D5.f', flesh: { phase: '欠薪清欠·下周解决已答应多次', watcher: 'mass' } },
      '欠薪清欠|M@gov': { ref: 'hrss.M3.f', flesh: { phase: '欠薪清欠·工程款与工钱环环相扣', watcher: 'upper' } },

      '工伤仲裁|C@gov': { ref: 'hrss.C4.a', flesh: { phase: '工伤仲裁·材料不全家属窗口哭', watcher: 'self' } },
      '工伤仲裁|D@gov': { ref: 'hrss.D5.g', flesh: { phase: '工伤仲裁·临时叫来帮忙工伤之争', watcher: 'mass' } },

      '基金对账|C@gov': { ref: 'hrss.C5.d', flesh: { phase: '基金对账·差一笔谁都不敢签字', watcher: 'self' } },
      '基金对账|M@gov': { ref: 'hrss.M3.a', flesh: { phase: '基金对账·账对不上补还是压', watcher: 'disc' } },

      '稽核查处|C@gov': { ref: 'hrss.C7.b', flesh: { phase: '稽核查处·缴费基数申报明显偏低', watcher: 'self' } },
      '稽核查处|M@gov': { ref: 'hrss.M6.f', flesh: { phase: '稽核查处·社保基金违规出借招呼', watcher: 'disc' } },

      '问效整改|C@gov': { ref: 'hrss.C7.a', flesh: { phase: '问效整改·就业增速与税务对不上', watcher: 'upper' } },
      '问效整改|D@gov': { ref: 'hrss.D4.c', flesh: { phase: '问效整改·招聘方案量身定做', watcher: 'disc' } },
      '问效整改|M@gov': { ref: 'hrss.M5.a', flesh: { phase: '问效整改·就业服务体系建设', watcher: 'upper' } }
    },

    transitions: {
      '参保扩面': { any: '就业培训', poor: { stage: '就业培训', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '就业培训' },
      '就业培训': { any: '欠薪清欠', poor: { stage: '欠薪清欠', watchers: [{ type: 'mass', strength: 0.6 }] }, idle: '欠薪清欠' },
      '欠薪清欠': { any: '工伤仲裁', poor: { stage: '工伤仲裁', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '工伤仲裁' },
      '工伤仲裁': { any: '基金对账', poor: { stage: '基金对账', watchers: [{ type: 'self', strength: 0.6 }] }, idle: '基金对账' },
      '基金对账': { any: '稽核查处', poor: { stage: '稽核查处', watchers: [{ type: 'disc', strength: 0.7 }] }, idle: '稽核查处' },
      '稽核查处': { any: '问效整改', poor: { stage: '问效整改', watchers: [{ type: 'upper', strength: 0.65 }] }, idle: '问效整改' },
      '问效整改': { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'hrss-by-line', matterId: 'hrss-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'hrss') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
