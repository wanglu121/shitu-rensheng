/* ============================================================================
 * L5-content/lines/fsr.js —— 金融监督管理局条线
 * ----------------------------------------------------------------------------
 * 依据：P0310（第 21 条）——地方层面以地方金融组织监管与处非为主：
 *   小额贷款、融资担保、典当、融资租赁、商业保理、区域性股权市场监管，
 *   防范和处置非法集资牵头，金融突发事件应急协同，并履行本级国有资产监管。
 *   主办典型：非法集资风险监测与稳化处置、地方金融组织专项检查与准入许可、
 *   涉众金融参与者接谈与维稳衔接、国企改制与产权转让评估及国有资产流失核查。
 *   （部门核心度一般档、上手度入门降权；银行保险证券期货事项不入地方面板）
 *
 * 本线的味道：一边是涉众的钱，一边是国有的资产，两头都是不能出事的地方。
 *   ① 爆雷之前没人管，爆雷之后所有人都来问：你们的监管在哪
 *   ② 投资人里多是老人，接谈就是维稳，一句重话就能变成群体事件
 *   ③ 国企改制和产权转让，程序上看不出毛病，签字的那个最清楚哪里不对
 *
 * 8 张：C 3（C1/C4/C7）＋ D 2（D2/D5）＋ M 2（M3/M6）＋ E 1（E5），七阶段全覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'fsr',
    name: '金融监督管理局',
    tier: '一般',
    depts: ['金融监督管理局', '地方金融管理局', '国资委'],
    clusters: ['commerce_soe', 'statistics', 'office_affairs'],
    note: '一手管地方金融组织与处非，一手管本级国有资产：爆雷与改制两头都不能出事'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：风险线索摸底）--- */
    {
      id: 'fsr.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '辖区几家投资理财公司，招牌换得比翻书快',
      body: '上级要摸一遍辖区投资理财类公司的底，有的注册地址是空的，有的招牌换了好几回。{days}内要报风险线索清单，漏了后面出事就说不清。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核注册经营与风险线索并移送：把注册信息、实际经营地、涉诉涉访和举报线索并起来查，逐户标注风险等级，异常的一并报公安和市场监管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重点核失联与涉诉机构：普通公司用登记信息监测，异常现场查，以覆盖深度换取有限人手；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交机构疑点清单会审：列地址空置与换招牌记录，待负责人审定风险等级；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住风险线索避免担责：明知异常也不报，让可能吸金机构逃监管" }
      ]
    },

    /* --- C4 审批执行（科员：群众接谈）--- */
    {
      id: 'fsr.C4.a', affair: 'supervisory', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '几位老人来反映兑付不了，坐了一屋子',
      body: '几个老人拿着合同来问，说公司好几天没人接电话，本金取不出来，是{place}那家门市卖的。他们不知道这事该找谁，只知道执照是政府发的。接待室坐了一屋子人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟收证登记并联动受理兑付诉求：先收下合同和收款凭证登记，逐人做笔录，同时通报公安和属地，当天给出受理回执；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用集中登记代表接谈：逐人保留合同与联系方式，定期说明合法处置渠道，接受个别反馈分次完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟移送兑付风险有权核查：出具收件凭证，将材料转公安属地，等待调查结果；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "谎称仍正常经营劝离：没有核实也让老人继续等，掩盖可能跑路" }
      ]
    },

    /* --- C7 结果回写（科员：处非数据归口）--- */
    {
      id: 'fsr.C7.a', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '处非月报的数对不上，两个口径都有人认',
      body: '上级要非法集资案件月报，分局报的数和公安那边差了十几件。有的案子两边都立了，有的只在一家。{days}内必须合成一份数，谁改都得留痕。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按案件明细去重并统一月报：把两边的案件逐件比对，重复的合并、单独立案的注明，形成一份清单双方会签；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留两类案件分类统计：按本部门与公安立案状态分栏，真实去重后合并，接受报表结构较复杂；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交案件口径差异会审：附重复与单方立案清单，待两部门审定后报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "各报矛盾数据甩上级：不解释十几件差异，让上级自行猜口径" }
      ]
    },

    /* --- D2 前置把关（分管副职：专项检查方案）--- */
    {
      id: 'fsr.D2.a', affair: 'service', phase: 2, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '小贷公司专项检查，方案里得定抽检比例',
      body: '上级要求对辖区小贷、融资担保公司做一轮现场检查。人手有限，方案要定抽哪几家、查哪几项、发现问题怎么处理，还得防着被查对象提前准备。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按风险设计保密检查与处置：按风险分类排出必查名单，明确检查表、取证要求和处置口径，抽取名单检查前不公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "现场查重点非现场监测其他：优先规模大投诉多机构，其他维持依法报数复核，接受覆盖深度不同" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交抽检名单有权审核：附风险依据与人手缺口，待检查负责人审定比例" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "泄露抽检名单照顾企业：提前给关系公司通风，让其遮掩问题" }
      ]
    },

    /* --- D5 监督检查（分管副职：国企改制评估）--- */
    {
      id: 'fsr.D5.a', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '国企改制评估价低得蹊跷，材料不敢签',
      body: '下属一家老国企要改制，资产评估价比同地段地价低出一大截，受让方还是刚成立的公司，标的涉及{amount}。程序上看不出毛病，签下去却烫手。',
      slots: { amount: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "复核资产低估并依法公开交易：要求重新评估并更换评估机构，把评估依据和交易条件全部上会，同步报上级国资监管部门" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "委托独立复核后保留原交易流程：核实地价与资产性质差异，合法估值确认后再竞价，接受进度延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓转让上会：提交估价与买家疑点，待国资审核再定交易条件" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "越过产权程序指定买家：压下评估异议直接签低价转让" }
      ]
    },

    /* --- M3 决策拍板（正职：风险处置次序）--- */
    {
      id: 'fsr.M3.a', affair: 'supervisory', phase: 3, roles: ['M'], size: 2, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '公司爆了雷，先保兑付还是先立案，会上定',
      body: '一家融资公司资金链断了，涉及的投资人成百上千。先立案能控住人，可资产处置更慢；先稳兑付能压住情绪，钱从哪出没人敢应。会开到半夜。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法协调调查与清退双线处置：核资产流向，账户控制由有权机关决定，接访与依法立案并行，不承诺政府兜本金" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中代表沟通逐期公示清退：按司法程序处置资产，提供固定反馈渠道，接受兑付进度取决于真实资产" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交爆雷处置方案会审：附资金和参与人情况，待公安司法及上级审定措施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压舆情掩盖兑付风险：只劝投资人回去，不查资产不交立案线索" }
      ]
    },

    /* --- M6 监督问责（正职：产权转让疑点）--- */
    {
      id: 'fsr.M6.a', affair: 'deliberative', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '评估机构是领导介绍的，报告便宜得蹊跷',
      body: '一份国有资产评估报告摆在桌上，评估机构是上面有人打过招呼的，估值比预期低得多。转让方案已经排上会，签字之前你心里过不去这道坎。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "暂停转让并复核评估与选聘：暂停该笔转让，重新组织评估并核查评估机构选取程序，情况书面报上级和纪检" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补充独立估价后保留合规机构：核原机构资质与证据，能够说明低值的依法继续，接受复核时间成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评估疑点国资审查：附估值差距与机构关系，待有权机关核定再上会" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "按关系机构低价签售：不核疑点直接让渡国有资产，换人情" }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：处非迎检）--- */
    {
      id: 'fsr.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级来查处非，第一句就问陈案化解多少',
      body: '上级检查组来查防范和处置非法集资，先问陈年积案化解了几件，再问风险监测预警有没有真跑起来。台账上的数字不难看，几件老案还挂在墙上。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实列陈案路径与预警实绩：把陈案逐件列出化解路径和时间表，风险监测系统的预警处置记录一并整理，短板主动报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "整理重点陈案进展：其他老案按真实状态单列，预警记录分批核验，接受汇报覆盖分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认陈案统计口径：附未化解原案与台账差异，待负责人复核后报" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凑化解数删除挂案：把仍未处置老案从清单排除，虚报成绩" }
      ]
    }

  ], 'fsr');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
