/* ============================================================================
 * L5-content / matters / mca.js —— M4 B 条线族第七批：「民政」（mca）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫已通用就位。
 * 主线：民政救助与社会服务全链——对象摸排、复核认定、救助发放、机构养老、
 *   款物资金分配（多 money 槽）、婚登殡葬与社会组织治理、督查问效。
 * 格位：mca 具名集中在 C/D/E/M，P 仅有泛化模板，不硬凑；cast 声明 C/D/E/M @gov。
 * 条线守卫：def.line='mca'、def.sysCls='gov'，由 L2 M.onTransfer/nextFor 的 lineKeep
 *   与切面 `@gov` 后缀共同兜底；起项 when 限定本线政府岗位 + 既有信号阈值。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('mca-cycle', {
    title: '一项民生救助与民政服务从认定到资金落地的全链',
    domain: ['mca', 'civil_affairs', 'gov'],
    line: 'mca', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '社会救助精准发放与民政资金监管责任',

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.4 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ['对象摸排', '复核认定', '救助发放', '机构养老', '款物资金', '婚登组织', '督查问效'],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov'],

    slices: {
      '对象摸排|C@gov': { ref: 'mca.C1.a', flesh: { phase: '对象摸排·低保复核入户记录', watcher: 'self' } },
      '对象摸排|D@gov': { ref: 'mca.D4.b', flesh: { phase: '对象摸排·疑点数据清退口径', watcher: 'upper' } },

      '复核认定|C@gov': { ref: 'mca.C4.b', flesh: { phase: '复核认定·过世一年低保仍打卡', watcher: 'disc' } },
      '复核认定|D@gov': { ref: 'mca.D6.a', flesh: { phase: '复核认定·举报低保户买车', watcher: 'mass' } },

      '救助发放|C@gov': { ref: 'mca.C1.b', flesh: { phase: '救助发放·先救命证明事后补', watcher: 'mass' } },
      '救助发放|D@gov': { ref: 'mca.D5.d', flesh: { phase: '救助发放·火灾租户户籍地推诿', watcher: 'mass' } },
      '救助发放|E@gov': { ref: 'mca.E5.a', flesh: { phase: '救助发放·救助站腾地方部门推诿', watcher: 'peer' } },

      '机构养老|C@gov': { ref: 'mca.C5.b', flesh: { phase: '机构养老·年检消防意见书过期', watcher: 'self' } },
      '机构养老|D@gov': { ref: 'mca.D4.a', flesh: { phase: '机构养老·备案压着床位已满', watcher: 'peer' } },
      '机构养老|M@gov': { ref: 'mca.M6.c', flesh: { phase: '机构养老·失智老人走失讨说法', watcher: 'mass' } },

      '款物资金|C@gov': { ref: 'mca.C7.c', flesh: { phase: '款物资金·助餐点停办补助去哪', watcher: 'mass' } },
      '款物资金|D@gov': { ref: 'mca.D1.a', flesh: { phase: '款物资金·老年食堂停火补贴口径', watcher: 'mass' } },
      '款物资金|E@gov': { ref: 'mca.E7.b', flesh: { phase: '款物资金·冬春救助资金趴账', watcher: 'upper' } },
      '款物资金|M@gov': { ref: 'mca.M5.a', flesh: { phase: '款物资金·捐赠款物分配招呼', watcher: 'disc' } },

      '婚登组织|C@gov': { ref: 'mca.C4.a', flesh: { phase: '婚登组织·补办结婚证缺材料', watcher: 'self' } },
      '婚登组织|D@gov': { ref: 'mca.D2.c', flesh: { phase: '婚登组织·白事一条龙暗收费', watcher: 'mass' } },
      '婚登组织|E@gov': { ref: 'mca.E5.b', flesh: { phase: '婚登组织·基金会募捐备案博弈', watcher: 'upper' } },
      '婚登组织|M@gov': { ref: 'mca.M3.a', flesh: { phase: '婚登组织·社区换届名单不一', watcher: 'upper' } },

      '督查问效|C@gov': { ref: 'mca.C7.a', flesh: { phase: '督查问效·边缘户救助件数报表对不上', watcher: 'upper' } },
      '督查问效|D@gov': { ref: 'mca.D4.d', flesh: { phase: '督查问效·低保档案缺入户核查表', watcher: 'upper' } },
      '督查问效|M@gov': { ref: 'mca.M6.a', flesh: { phase: '督查问效·养老建设补贴买车追责', watcher: 'disc' } }
    },

    transitions: {
      '对象摸排': { any: '复核认定', poor: { stage: '复核认定', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '复核认定' },
      '复核认定': { any: '救助发放', poor: { stage: '救助发放', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '救助发放' },
      '救助发放': { any: '机构养老', poor: { stage: '机构养老', watchers: [{ type: 'mass', strength: 0.6 }] }, idle: '机构养老' },
      '机构养老': { any: '款物资金', poor: { stage: '款物资金', watchers: [{ type: 'disc', strength: 0.65 }] }, idle: '款物资金' },
      '款物资金': { any: '婚登组织', poor: { stage: '婚登组织', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '婚登组织' },
      '婚登组织': { any: '督查问效', poor: { stage: '督查问效', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '督查问效' },
      '督查问效': { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'mca-by-line', matterId: 'mca-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'mca') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
