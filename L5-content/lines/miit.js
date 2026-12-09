/* ============================================================================
 * L5-content/lines/miit.js —— 工业与信息化线（3.5.7 第 6 条 / P0295）
 * ----------------------------------------------------------------------------
 * 依据：P0295 工业行业管理、信息化与数字经济、中小企业服务、无线电管理、
 *       网络安全产业、数据与信息化（政府数据主管部门归口工业与信息化管理）。
 * 主办典型：企业技改与产业扶持、专精特新培育、频率台站管理、工业互联网应用。
 *
 * 本线的味道：一手发钱发牌子，一手管频率管数据。技改奖补的钱永远不够分，
 *   专精特新的牌子永远有人打招呼；台上一个对讲机、系统里一个字段，
 *   都能把人叫来问半天。
 *   ① 钱与牌子（技改奖补、专精特新、重复申报）
 *   ② 台站与数据（频率许可、数据安全、政务平台验收）
 *   ③ 平台与方向（工业互联网要不要自建）
 *
 * 8 张：C×3（C1/C4/C5）、D×2（D2/D5）、M×2（M3/M6）、P×1（P2）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'miit',
    name: '工业与信息化',
    tier: '重要',
    depts: ['工业和信息化局', '工信局'],
    clusters: ['tech', 'commerce_soe', 'statistics'],
    note: '钱、牌子与技术活：技改奖补的分配、专精特新的名单、频率台站的琐事、政务数据平台的空转'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：申报汇总、项目摸底）--- */
    {
      id: 'miit.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '技改项目报上来，几家的设备投资额明显虚高',
      body: '上级要汇总一批技改项目，几家企业的申报表上把厂房装修、办公家具都算进设备投资，金额一看就不对。主任让你{days}内逐家核设备清单和发票。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐项核设备并剔除非设备支出：按设备名称、型号、发票逐项核，把非设备支出剔出来，形成核减说明报分管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中核大额项目再分批核小额：小额承诺部分单列未核，核清后才认定奖补投资；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交投资额争议复核：保留原申报数，未核实部分不作设备额结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照抄虚高投资推责后续审计：企业说都这么报，就照抄上去，反正后面还有审计" }
      ]
    },

    /* --- C4 审批执行（科员：窗口与许可）--- */
    {
      id: 'miit.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'tech',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '物流园私自架了中继台，居民投诉广播串音',
      body: '一个{place}的物流园为了调度方便，自己架了中继台，功率开得大，周边居民说电视和广播里能听到他们的通话。人来窗口补办设台手续，问能不能先用着。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟停未经许可台站并受理合法申请：先责令降低功率、停用未经许可的设备，按程序受理设台申请，指配频率并现场检测；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停机补证并检测合格后启用：先让他停机整改，材料补齐后再批，检测合格才准开；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请无线电主管审定设台资格：材料登记留存，未许可前依法停用；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "允许避风头后偷偷开台：让他先关几天避避风头，手续慢慢补" }
      ]
    },

    /* --- C5 要素与资金配置（科员：项目验收与付款）--- */
    {
      id: 'miit.C5.a', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '政务数据平台验收，系统上线半年没人用',
      body: '平台建完了要验收付款，可上线半年，各部门还是照旧用表格报数，登录记录只有验收那几天。承建单位催着签字，合同上写着「验收合格后付{amount}」。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按合同核未达标项并暂缓验收付款：按合同逐条核功能和使用率，把未达标的列成整改清单，暂缓付款并要求限期整改后再验；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟支付已验收的独立合格部分：合同允许分项验收才支付，其余挂使用条件整改复验；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交平台验收争议会审：附功能与使用记录，待合同条件复核后签验收；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "忽略实际未达标直接付款：反正系统是验收过的，先把钱付了，用不用以后再说" }
      ]
    },

    /* --- D2 方案（分管副职：奖补的评分办法）--- */
    {
      id: 'miit.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '技改奖补的钱就一笔，几家大企业都来要',
      body: '上级给了一笔技改奖补资金，几家规上企业都递了申请，有的要买新产线，有的想补流动资金。钱只够一半，评分办法还没定，企业已经在打听口径。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按设备能耗增量综合评分公示：定评分办法：设备投入占比、能耗下降、产值增量各占权重，评审专家回避关联企业，结果公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按设备投资与产业方向排序：按设备投资额排序，兼顾产业方向，先定前几家" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交奖补评分规则集体审议：附各家用途，标准未定前不按先报抢分" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按关系分款并模糊规则：按关系远近和企业大小分，方案写得模糊些" }
      ]
    },

    /* --- D5 监督检查（分管副职：数据与网络安全）--- */
    {
      id: 'miit.D5.a', affair: 'supervisory', phase: 5, roles: ['D'], size: 1.0, cluster: 'tech',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一家规上企业被通报数据漏洞，现场不愿改',
      body: '上级通报一家企业系统存在数据泄露风险，检查组到{place}的厂区看，发现生产数据直接挂在公网上，负责人说改要停线、影响交付，让你先出个「已整改」的结论。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实列风险并限时隔离整改：当场列风险清单，要求限时断网隔离并出整改方案，检查记录如实写风险等级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "关闭外网访问后分期改系统：责令限期整改，先把外网访问关掉，整改后再复查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交泄露风险整改复核：保全现场记录，未复验不写已完成" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚签已整改消掉风险通报：按企业说的写「已整改」，把通报消掉" }
      ]
    },

    /* --- M3 拍板（正职：名单上会）--- */
    {
      id: 'miit.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '专精特新名单上会，几家企业的指标差着一截',
      body: '培育名单要定，报上来的几家研发投入占比、专利数都不够，其中两家是上面打过招呼的。业务科室说先报上去，明年再补材料。会上等你拍板。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按认定标准分合格与培育名单：按认定标准逐项打分，不达标的列入培育库不给牌子，名单和评分表一并公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "设培育观察期再申请认定：仅报达标企业，差项企业给一年帮扶，不提前挂牌" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交指标争议复评：名单暂缓审定，原始指标和说情记录附会审" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把关系企业先报并虚称达标：先把打过招呼的几家报上去，反正认定还在上级" }
      ]
    },

    /* --- M6 监督问责（正职：重复申报的问责）--- */
    {
      id: 'miit.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '同一家企业的奖补被两个科室各批了一次',
      body: '审计翻出一家企业同一套设备在两项政策里各申报了一次，两边都批了钱，合计{amount}。两个科室都说名单是对方给的，谁也不认，审计要局里给问责意见。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "追回重复奖补并核责补制度：先把资金追回或抵扣，再按岗位职责分清审核责任，处理意见与制度补漏一并报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "追款并按主次分档依法处理：先把钱追回，责任按主次分档，通报批评为主" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两科室审核责任复核：保留政策与审批链，依法追款后审定问责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让经办顶责保护审核领导：把责任落在经办人身上，说系统没做重复校验" }
      ]
    },

    /* --- P2 前置把关（委员会正职：平台与投入方向）--- */
    {
      id: 'miit.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2.0, cluster: 'tech',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要求建工业互联网平台，企业并不买账',
      body: '上级要求年内建成工业互联网平台，方案报上来是要自建机房、买一堆设备，可本地企业规模小，接入意愿低。钱不少，建成后没人用就是摆设，方向得先把住。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "改买云服务并以实际接入验收：改成买服务、租云资源，先选两个行业做接入试点，把企业愿不愿意用作为验收条件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建设轻量平台先接龙头企业：先建一个轻量平台，接入几家龙头，其余按需接入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审议平台建设需求：附企业意愿与运行成本，获批后再定采购" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抢报无需求机房方案争资金：先把方案报上去要钱，用不用以后再说" }
      ]
    }

  ], 'miit');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
