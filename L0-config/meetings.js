/* 只声明决策议事程序；普通办理、落实核验和选举不进入此配置。 */
(function (ST) {
  'use strict';
  ST.cfg.meetings = {
    version: 1,
    /* 路由表 = 逐模板覆盖（第三波起）：低置信归类的议事内容（approval/emergency/
     * handling-fund 等 10 张）与政府单会例外（dev.D2.d、natres.P3.a）在此声明；
     * deliberation 类型模板由类型 session:'both' 默认路由，不再逐张列出。 */
    routes: {
      'gov.E2.a': 'gov', 'gov.E5.a': 'gov', 'gov.E5.b': 'gov',
      'gov.E5.d': 'gov', 'gov.M3.a': 'both', 'gov.M3.z': 'both',
      'gov.M5.b': 'gov', 'fin.E3.a': 'gov', 'fin.E3.c': 'gov',
      'fin.M3.b': 'gov', 'dev.D2.d': 'gov', 'natres.P3.a': 'gov'
    },
    approaches: {
      original: '按原方案审议',
      phased: '缩小本期范围，其余另作安排',
      coordinate: '会前核对分工和反馈期限'
    },
    positions: { support: '赞成', modify: '要求修改', defer: '建议暂缓', reject: '反对' },
    results: { adopted: '通过', modified: '修改后通过', deferred: '暂缓', rejected: '否决' },
    responsibilities: {
      'party-chief': { direction: 0.35, coordination: 0.25, supervision: 0.4 },
      'gov-chief': { decision: 0.4, resources: 0.25, execution: 0.35 },
      member: { proposal: 0.35, coordination: 0.25, execution: 0.4 },
      observer: { proposal: 0.5, execution: 0.5 }
    }
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
