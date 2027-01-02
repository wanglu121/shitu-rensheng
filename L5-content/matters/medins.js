/* ============================================================================
 * L5-content / matters / medins.js —— M4 B 条线族第十一批：「医保」（medins）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 * 主线：定点准入 → 预算集采 → 结算拨付 → 待遇报销 → 稽核疑点 → 骗保查处 → 基金问效。
 *   「财」是医保主线本体：C1.f 月度对账差额、M3.j 预付结余、D5.i 药价差、M6.h 伪造病历
 *   骗保、P3.a 违约机构处理口径等多个 money 槽构成硬约束。与 health 医政服务分界清晰。
 *   五角色 C/D/E/M/P 全具名覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('medins-cycle', {
    title: '一笔医保基金从预算拨付到稽核查处的监管全链',
    domain: ['medins', 'insurance_fund', 'gov'],
    line: 'medins', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '医保基金安全运行责任',

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.3 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.3 }
    ],

    stages: ['定点准入', '预算集采', '结算拨付', '待遇报销', '稽核疑点', '骗保查处', '基金问效'],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      '定点准入|D@gov': { ref: 'medins.D4.a', flesh: { phase: '定点准入·民营医院材料无瑕', watcher: 'peer' } },
      '定点准入|C@gov': { ref: 'medins.C4.g', flesh: { phase: '定点准入·药店进销存对不上', watcher: 'self' } },

      '预算集采|M@gov': { ref: 'medins.M3.a', flesh: { phase: '预算集采·总额预算压医院叫苦', watcher: 'upper' } },
      '预算集采|C@gov': { ref: 'medins.C5.e', flesh: { phase: '预算集采·结余留用分配两派争', watcher: 'self' } },
      '预算集采|E@gov': { ref: 'medins.E5.a', flesh: { phase: '预算集采·换药批号求原研排队', watcher: 'mass' } },

      '结算拨付|C@gov': { ref: 'medins.C1.f', flesh: { phase: '结算拨付·月度对账流水找不到', watcher: 'self' } },
      '结算拨付|M@gov': { ref: 'medins.M3.j', flesh: { phase: '结算拨付·预付多出两张表', watcher: 'upper' } },
      '结算拨付|D@gov': { ref: 'medins.D5.i', flesh: { phase: '结算拨付·同一盒药贵出三倍', watcher: 'peer' } },

      '待遇报销|C@gov': { ref: 'medins.C4.h', flesh: { phase: '待遇报销·目录切换药不能报', watcher: 'mass' } },
      '待遇报销|D@gov': { ref: 'medins.D5.j', flesh: { phase: '待遇报销·慢病比例老人算不清', watcher: 'mass' } },
      '待遇报销|E@gov': { ref: 'medins.E3.b', flesh: { phase: '待遇报销·村医结算卡用不了', watcher: 'mass' } },
      '待遇报销|M@gov': { ref: 'medins.M6.i', flesh: { phase: '待遇报销·报销卡住轮椅推进厅', watcher: 'upper' } },

      '稽核疑点|C@gov': { ref: 'medins.C1.a', flesh: { phase: '稽核疑点·飞检前账先翻一遍', watcher: 'self' } },
      '稽核疑点|D@gov': { ref: 'medins.D5.a', flesh: { phase: '稽核疑点·挂床住院各执一词', watcher: 'disc' } },
      '稽核疑点|M@gov': { ref: 'medins.M3.h', flesh: { phase: '稽核疑点·住院即报销满街广告', watcher: 'upper' } },

      '骗保查处|D@gov': { ref: 'medins.D6.c', flesh: { phase: '骗保查处·诊所挂床处理两难', watcher: 'disc' } },
      '骗保查处|M@gov': { ref: 'medins.M6.h', flesh: { phase: '骗保查处·伪造病历托人说情', watcher: 'disc' } },
      '骗保查处|P@gov': { ref: 'medins.P6.a', flesh: { phase: '骗保查处·往上捅还是内部处理', watcher: 'upper' } },

      '基金问效|P@gov': { ref: 'medins.P3.a', flesh: { phase: '基金问效·违约机构口径难定', watcher: 'disc' } },
      '基金问效|C@gov': { ref: 'medins.C7.a', flesh: { phase: '基金问效·支出增幅要说明', watcher: 'upper' } },
      '基金问效|E@gov': { ref: 'medins.E5.e', flesh: { phase: '基金问效·支付改革试点医院喊难', watcher: 'peer' } }
    },

    transitions: {
      '定点准入': { any: '预算集采', poor: { stage: '预算集采', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '预算集采' },
      '预算集采': { any: '结算拨付', poor: { stage: '结算拨付', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '结算拨付' },
      '结算拨付': { any: '待遇报销', poor: { stage: '待遇报销', watchers: [{ type: 'self', strength: 0.6 }] }, idle: '待遇报销' },
      '待遇报销': { any: '稽核疑点', poor: { stage: '稽核疑点', watchers: [{ type: 'mass', strength: 0.65 }] }, idle: '稽核疑点' },
      '稽核疑点': { any: '骗保查处', poor: { stage: '骗保查处', watchers: [{ type: 'disc', strength: 0.7 }] }, idle: '骗保查处' },
      '骗保查处': { any: '基金问效', poor: { stage: '基金问效', watchers: [{ type: 'disc', strength: 0.75 }] }, idle: '基金问效' },
      '基金问效': { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'medins-by-line', matterId: 'medins-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'medins') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
