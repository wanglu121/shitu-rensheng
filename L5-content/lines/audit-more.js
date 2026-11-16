/* ============================================================================
 * L5-content/lines/audit-more.js —— 审计线（含统计事务）补写 6 张（薄条线加密）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'audit'。
 * 与原 audit.js 既有卡错开题材：进点前分析、滞留资金、预付工程款、
 * 年度项目计划、整改不力的约谈、上缴国库的退缴链。不动既有卡。
 * 本线味道不变：你在别人的账里找问题，别人在你的报告里找措辞；
 * 定性一个词，挪一挪就是两种结局。
 * 变体字母按「格」续排：
 *   C1 已有 a→b；C4 已有 a/b→c；C5 无→a；
 *   D5 无→a；D6 已有 a→b；E5 无→a。
 * 6 张：C×3（C1/C4/C5）、D×2（D5/D6）、E×1（E5）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：进点前分析）--- */
    {
      id: 'audit.C1.b', affair: 'clerical', line: 'audit', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '进点前摸底，这个局的现金支出密得不正常',
      body: '预算执行审计进点前做数据分析，{dept}的账上公务支出压降漂亮，可每月中旬都有一笔整数提现，日期雷打不动。方案要你{days}内拿出来：进点先查哪本账、要哪些电子数据，得有个抓手。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把提现日期与发票报销单一一碰库，列出发票集中开于提现前后的疑点清单，进点直奔凭证' },
        { tier: 'good', mods: {}, text: '方案里预设现金管理专查一项，进点先看库存现金日记账' },
        { tier: 'pass', mods: {}, text: '按通用方案进点，账上有什么查什么' },
        { tier: 'poor', mods: {}, text: '疑点先压着，进点再慢慢看，免得打草惊蛇做过了头' }
      ]
    },

    /* --- C4 审批执行（科员：资金滞留认定）--- */
    {
      id: 'audit.C4.c', affair: 'executive', line: 'audit', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '补贴在二级单位账上睡了一年多',
      body: '惠农补贴链条延伸审计发现，{money}拨到{dept}下属单位账户后就没了动静，文件要求直发到户。对方解释：名单没核定、怕发错。钱在账上吃利息，农户在账外等着。',
      slots: { money: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '核到款日和拨付依据，滞留天数和应发未发户数写实，底稿附银行流水，整改时限一并明确' },
        { tier: 'good', mods: {}, text: '先固定滞留事实，督促尽快发放，问题列入报告' },
        { tier: 'pass', mods: {}, text: '记一笔「拨付未及时」，措辞留有余地' },
        { tier: 'poor', mods: {}, text: '人家说名单难定也有道理，注个「正在推进」' }
      ]
    },

    /* --- C5 要素与资金配置（科员：预付工程款复核）--- */
    {
      id: 'audit.C5.a', affair: 'executive', line: 'audit', phase: 5, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '工程没动工，预付款先付了四成',
      body: '政府投资项目跟踪审计：{place}一段道路工程，合同约定期中进度款，可开工令刚下，{dept}就把预付款按四成付了出去，超了合同约定上限。付款审批单上有领导批示「加快」。要不要写进报告，组长让你先把数核死。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '对照合同条款算出超付数，取付款凭证和批示件入底稿，超付资金限期扣回情况跟踪到位' },
        { tier: 'good', mods: {}, text: '核清超付金额写入底稿，督促从进度款里扣回' },
        { tier: 'pass', mods: {}, text: '批示写了「加快」，就算事出有因，轻描两句' },
        { tier: 'poor', mods: {}, text: '底稿里删掉合同那页，反正工程是真实施工' }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：审计项目计划）--- */
    {
      id: 'audit.D5.a', affair: 'deliberative', line: 'audit', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '明年审计项目计划，人手只够干八个',
      body: '年度项目计划征求意见，部门报上来十几个：经济责任、预算执行、专项资金都想要，审计经费总共{money}，人手只够撑八个项目。几个被选中的单位已经托人递话「别排我们」。{days}内计划要上会。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按资金量、问题风险和监督空档排优先级，资金审计与经责审计统筹拼盘，方案附入选依据上会' },
        { tier: 'good', mods: {}, text: '保重点专项资金，其余合并同类项，压缩到八个以内' },
        { tier: 'pass', mods: {}, text: '按上级必审加部门轮流排，谁也不得罪' },
        { tier: 'poor', mods: {}, text: '打招呼的单位一律不排，剩下的凑数' }
      ]
    },

    /* --- D6 监督问责（分管副职：整改不力约谈）--- */
    {
      id: 'audit.D6.b', affair: 'supervisory', line: 'audit', phase: 6, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '同一类问题，这个单位连改三年又犯了',
      body: '连续三年审计，{dept}的「往来款长期挂账」回回上报告、回回承诺整改，今年新账又挂出去{money}。约谈该单位负责人，对方说历史往来牵着几家企业，动了要背锅。{days}内要报处置意见。',
      slots: { dept: { kind: 'dept' }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '约谈如实记录，挂账逐笔定性，虚假整改情形报政府督查并抄送组织部门，整改清单向社会口径公开' },
        { tier: 'good', mods: {}, text: '下达整改督办函，限期拿出清理方案，逾期提请联合督查' },
        { tier: 'pass', mods: {}, text: '再给一年期限，报告里加粗提示' },
        { tier: 'poor', mods: {}, text: '历史问题都这样，写「持续整改中」就过去了' }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：退缴入库协调）--- */
    {
      id: 'audit.E5.a', affair: 'executive', line: 'audit', phase: 5, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '审计要收的钱退不回国库，三家互相等',
      body: '审计决定要求{dept}上缴违规资金，钱却退不回国库：该单位说企业早注销了、得走坏账程序；财政说科目没通道；主管部门说账不在自己名下。报告{days}后要向上级报整改进度，三家会上都看你。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场列明三家各自责任和办理时限，形成交办单限期办结，坏账主张的要拿出核销依据再认定' },
        { tier: 'good', mods: {}, text: '先由该单位挂账上缴，企业核销的事另行主张，别让整改停摆' },
        { tier: 'pass', mods: {}, attr: { net: -2 }, text: '各家回去写书面意见，下次协调会再定' },
        { tier: 'poor', mods: {}, text: '让该单位先垫缴把数字做平，回头再扯' }
      ]
    },

    /* ---- 补池 2026-11-14：bureau（原 2 张，上级配额月月抽易重）---- */
    {
      id: 'audit.D2.c', affair: 'executive', line: 'audit', phase: 2, roles: ['D'], size: 1, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '穿透式自查要数据到户，业务口想把活整个外包',
      body: '上级部署{project}资金穿透式自查，要求{days}内报数据到户的核查表。业务口说人手不够，想请第三方全包，一笔{money}的服务费还没着落，口径培训也没开。',
      slots: { project: { kind: 'project' }, days: { kind: 'days' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '抽业务骨干先培训后进场，第三方只做数据清洗，核查结论自己签' },
        { tier: 'good', mods: {}, text: '分片包干先报进度，第三方服务费按程序追加' },
        { tier: 'pass', mods: {}, text: '数据能采多少报多少，备注人手不足' },
        { tier: 'poor', mods: {}, text: '让第三方把表全包了，签字盖章照走流程' }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
