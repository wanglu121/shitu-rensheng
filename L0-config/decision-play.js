/* 业务决定的资源与兑现契约。按稳定模板 id 和原始选项索引声明，禁止读文案猜结果。
 * pan：GDP/财政收入千分比；debt：年度财政收入千分比对应的债务增减。
 * 财政收入是规模依据，不是可随意支出的现金余额。 */
(function (ST) {
  'use strict';
  var C = ST.cfg.decisionPlay = {
    version: 1,
    authorityDelay: 1,
    plans: {
      payAll:      { kind: 'payment', delay: 1, load: 1, rep: 1.4, health: -0.5, debt: 3, pan: { gdp: 0.8, fin: 0.2 }, note: '核定款项按合法支付计划办理' },
      payKnown:    { kind: 'payment', delay: 2, load: 0.35, rep: 0.8, health: -0.2, debt: 0.6, pan: { gdp: 0.5, fin: 0.1 }, note: '已核实部分先办理，争议部分继续核验' },
      superviseAll:{ kind: 'payment', delay: 1, load: 0.6, rep: 1.4, health: -0.5, debt: 0, pan: { gdp: 0.6 }, note: '依法督促本期支付，合法资金履行情况已核验' },
      superviseStage:{ kind: 'payment', delay: 2, load: 0.2, rep: 0.8, health: -0.2, debt: 0, pan: { gdp: 0.35 }, note: '受监管的必要支付已核验，其余债权或争议按合法渠道办理' },
      basic:       { kind: 'funding', delay: 2, load: 0.8, rep: 1.6, health: -0.7, debt: 2.2, pan: { gdp: 0.6, fin: 0.2 }, note: '工资、民生与必要任务优先保障' },
      fiscal:      { kind: 'funding', delay: 3, load: 0.25, rep: 0.5, health: -0.2, debt: -1.2, pan: { gdp: 0.25, fin: 0.1 }, note: '保住偿付与刚性保障，其他任务分期' },
      phased:      { kind: 'funding', delay: 3, load: 0.35, rep: 1, health: -0.3, debt: 0.5, pan: { gdp: 0.45, fin: 0.1 }, note: '必要任务先实施，完整任务后移' },
      projectFirst:{ kind: 'funding', delay: 2, load: 0.7, rep: 0.4, health: -0.5, debt: 1.4, pan: { gdp: 1, fin: 0.3 }, note: '依法压减可调支出，优先衔接关键项目' },
      prepare:     { kind: 'preparation', delay: 2, load: 0.5, rep: 0.8, health: -0.5, debt: 0, pan: {}, note: '合法前置核验和论证完成，实施仍须相应审批' },
      limited:     { kind: 'preparation', delay: 2, load: 0.2, rep: 0.3, health: -0.2, debt: 0, pan: {}, note: '可办前期工作完成，范围与规模保持收缩' },
      relocate:    { kind: 'preparation', delay: 2, load: 0.25, rep: 0.4, health: -0.3, debt: 0, pan: {}, note: '合法备选址形成，区位改变和报批工作继续跟进' },
      settleAll:   { kind: 'settlement', delay: 2, load: 0.9, rep: 1.8, health: -0.6, debt: 2, pan: { gdp: 0.4 }, note: '本期依法确定的补偿与安置已履行' },
      settleStage: { kind: 'settlement', delay: 3, load: 0.3, rep: 1, health: -0.2, debt: 0.5, pan: { gdp: 0.2 }, note: '优先保障对象本期安排已履行，其余依法分期' },
      data:        { kind: 'verification', delay: 1, load: 0.2, rep: 0.7, health: -0.3, debt: 0, pan: {}, note: '原始资料与核查结果已对照，责任另按权限处理' },
      dataStage:   { kind: 'verification', delay: 2, load: 0.1, rep: 0.4, health: -0.1, debt: 0, pan: {}, note: '已核实部分完成，待核差异继续单列' },
      defer:       { kind: 'deferred', delay: 2, load: 0, rep: 0, health: 0, debt: 0, pan: {}, note: '程序记录已复核，尚未授权实施' },
      supportBasic:{ kind: 'funding', delay: 2, load: 0.8, rep: 1.4, health: -0.6, debt: 1.2, pan: { gdp: 0.6, fin: 0.2 }, support: 'funds', note: '优先保障必要任务，同时申请合法资金支持' },
      supportPhase:{ kind: 'funding', delay: 3, load: 0.3, rep: 1, health: -0.3, debt: 0.3, pan: { gdp: 0.4, fin: 0.1 }, support: 'funds', note: '急需部分先办，剩余任务申请合法专项支持' },
      requestWindow:{ kind: 'deferred', delay: 2, load: 0, rep: 0, health: -0.1, debt: 0, pan: {}, support: 'window', note: '依法申请延后申报或保留补报窗口' },
      requestLand: { kind: 'deferred', delay: 2, load: 0, rep: 0, health: -0.2, debt: 0, pan: {}, support: 'land', note: '依法申请用地指标，开工时序后移' }
    },
    options: {},
    followPlans: {
      payment: ['payAll', 'payKnown'], funding: ['basic', 'phased'],
      works: ['prepare', 'limited'], settlement: ['settleAll', 'settleStage'],
      allocation: ['settleAll', 'settleStage'], consultation: ['prepare', 'limited'],
      data: ['data', 'dataStage']
    }
  };
  function set(ids, keys) {
    ids.split(' ').forEach(function (id) { C.options[id] = keys.split(' '); });
  }
  set('fin.C4.a fin.C4.c fin.D2.c agri.C5.a agri.C5.c housing.D4.a audit.C4.c agri.M6.c drv2.E4.a drv2.E6.a', 'payAll payKnown defer -');
  set('fin.C5.a gov.E2.a', 'basic fiscal defer -');
  set('fin.E3.a fin.M3.b', 'basic phased defer -');
  set('gov.E5.a', 'supportBasic projectFirst defer -');
  set('fin.E3.c', 'supportBasic supportPhase defer -');
  set('gov.E5.d', 'basic supportPhase defer -');
  set('gov.E5.b gov.M3.a natres.P2.a dev.C5.a dev.D2.d dev.E2.b dev.M3.a dev.M3.b dev.M3.c dev.P2.b health.M3.a mee.P2.a power.E2.a', 'prepare limited defer -');
  set('gov.M5.b', 'requestLand relocate defer -');
  set('dev.E2.b', 'prepare limited requestWindow -');
  set('natres.M3.a power.D1.a', 'prepare relocate defer -');
  set('drv2.D5.b mee.P3.a natres.P3.a drv2.C7.a', 'settleAll settleStage defer -');
  set('united.M3.b', 'prepare limited defer -');
  set('tax.C1.a dev.P6.a drv2.E7.b', 'data dataStage defer -');
  /* 企业粮款与预售监管资金不变成政府举债；审计意见也不代替付款机关拨款。 */
  set('agri.M6.c housing.D4.a', 'superviseAll superviseStage defer -');
  set('audit.C4.c', 'data dataStage defer -');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
