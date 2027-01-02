/* ============================================================================
 * L5-content / matters / health.js —— M4 B 条线族第十批：「卫健」（health）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 * 主线：基层摸底 → 规划急救 → 公卫服务 → 医政药械 → 机构监管 → 纠纷行风 → 体系问效。
 *   与 medins 分界：本主题管医疗服务体系/公卫/医政药械与医疗纠纷行风；medins 管医保
 *   基金预算、报销结算、定点协议与骗保稽核。五角色 C/D/E/M/P 全具名覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('health-cycle', {
    title: '一轮基层医疗、公卫服务与医药监管的推进全链',
    domain: ['health', 'medical_service', 'gov'],
    line: 'health', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '公共卫生安全与医疗机构监管责任',

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ['基层摸底', '规划急救', '公卫服务', '医政药械', '机构监管', '纠纷行风', '体系问效'],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      '基层摸底|C@gov': { ref: 'health.C1.a', flesh: { phase: '基层摸底·基层诊疗量下滑', watcher: 'self' } },
      '基层摸底|E@gov': { ref: 'health.E3.e', flesh: { phase: '基层摸底·检查结果互不认诉求', watcher: 'mass' } },

      '规划急救|M@gov': { ref: 'health.M3.a', flesh: { phase: '规划急救·新院区选址两套方案争', watcher: 'upper' } },
      '规划急救|D@gov': { ref: 'health.D5.i', flesh: { phase: '规划急救·急救站布点两拨等', watcher: 'peer' } },

      '公卫服务|C@gov': { ref: 'health.C1.e', flesh: { phase: '公卫服务·疫苗冰柜断温三小时', watcher: 'disc' } },
      '公卫服务|D@gov': { ref: 'health.C7.g', flesh: { phase: '公卫服务·两癌筛查电话充数', watcher: 'self' } },
      '公卫服务|M@gov': { ref: 'health.M5.a', flesh: { phase: '公卫服务·公共卫生体系建设', watcher: 'upper' } },

      '医政药械|C@gov': { ref: 'health.C4.a', flesh: { phase: '医政药械·小诊所续证消毒间', watcher: 'self' } },
      '医政药械|D@gov': { ref: 'health.D4.f', flesh: { phase: '医政药械·大型设备两家争配置', watcher: 'peer' } },
      '医政药械|M@gov': { ref: 'health.M5.j', flesh: { phase: '医政药械·集采药到不了村室', watcher: 'mass' } },

      '机构监管|C@gov': { ref: 'health.C4.j', flesh: { phase: '机构监管·疫苗预约黄牛要价', watcher: 'mass' } },
      '机构监管|D@gov': { ref: 'health.D5.l', flesh: { phase: '机构监管·包治百病电台广告', watcher: 'disc' } },
      '机构监管|M@gov': { ref: 'health.M6.n', flesh: { phase: '机构监管·疫苗调包传闻围点', watcher: 'mass' } },

      '纠纷行风|M@gov': { ref: 'health.M5.i', flesh: { phase: '纠纷行风·灵堂设门诊大厅', watcher: 'mass' } },
      '纠纷行风|D@gov': { ref: 'health.D4.h', flesh: { phase: '纠纷行风·挨罚董事长半夜电话', watcher: 'disc' } },
      '纠纷行风|P@gov': { ref: 'health.P2.a', flesh: { phase: '纠纷行风·网传传染病口径', watcher: 'upper' } },

      '体系问效|E@gov': { ref: 'health.E5.g', flesh: { phase: '体系问效·公卫项目大楼还是能力', watcher: 'upper' } },
      '体系问效|P@gov': { ref: 'health.P3.b', flesh: { phase: '体系问效·不明肺炎上报决策', watcher: 'upper' } },
      '体系问效|C@gov': { ref: 'health.C7.a', flesh: { phase: '体系问效·公卫台账老人代签', watcher: 'self' } }
    },

    transitions: {
      '基层摸底': { any: '规划急救', poor: { stage: '规划急救', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '规划急救' },
      '规划急救': { any: '公卫服务', poor: { stage: '公卫服务', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '公卫服务' },
      '公卫服务': { any: '医政药械', poor: { stage: '医政药械', watchers: [{ type: 'disc', strength: 0.65 }] }, idle: '医政药械' },
      '医政药械': { any: '机构监管', poor: { stage: '机构监管', watchers: [{ type: 'self', strength: 0.6 }] }, idle: '机构监管' },
      '机构监管': { any: '纠纷行风', poor: { stage: '纠纷行风', watchers: [{ type: 'disc', strength: 0.65 }] }, idle: '纠纷行风' },
      '纠纷行风': { any: '体系问效', poor: { stage: '体系问效', watchers: [{ type: 'mass', strength: 0.65 }] }, idle: '体系问效' },
      '体系问效': { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'health-by-line', matterId: 'health-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'health') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
