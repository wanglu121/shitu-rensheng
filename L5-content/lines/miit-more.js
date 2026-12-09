/* ============================================================================
 * L5-content/lines/miit-more.js —— 工信线补充（薄条线加卡 6 张）
 * ----------------------------------------------------------------------------
 * 原文件 miit.js 8 张打底；本文件只 addTemplates，不再 defineLine。
 * 原库写过：技改申报虚高、物流园私架中继台、政务平台验收空转、技改
 * 奖补评分、专精特新名单、重复奖补问责、工业互联网方向、数据漏洞通报；
 * 本批写——规上培育凑数、频占协调、中小企业服务券套现、5G 进场费、
 * 停产企业产值上报、专项资金沉淀收回。
 * 6 张：C×3（C1/C4/C7）、D×2（D4/D5）、M×1（M5）。id 从 .e 起排。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：规上培育名单）--- */
    {
      id: 'miit.C1.e', affair: 'clerical', line: 'miit', phase: 1, roles: ['C'], size: 0.5,
      cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '凑几家升规上，电表比报表诚实',
      body: '年度「小升规」任务月底交卷，还差几家。你跑了两家候选，一家厂房租给了别人堆货，一家账上产值靠关联公司倒票撑起来。电费单子你拍了照，一个月还没烧烤店用得多。市里{days}内要名单，先报还是先核，条子在你手里。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟交叉核实升规资格并建培育库：按电表、税票、用工三方交叉核候选池，够条件的正常申报，凑数的剔除并建立真实培育库，一企一策送政策；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟剔除明显不符者再核待定企业：把明显不达标的剔掉，拿不准的等季度税票出来再定，缺口如实向统计口径说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报升规缺口申请资格复核：附电费与账面差异，未经核实不计达标；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补假开工照片和产值凭证凑升规：让{place}那家空厂房补张开工照片，产值不够叫财务调一调入库单" }
      ]
    },

    /* --- C4 审批执行（科员：频率审批现场核查）--- */
    {
      id: 'miit.C4.f', affair: 'service', line: 'miit', phase: 4, roles: ['C'], size: 0.5,
      cluster: 'tech',
      source: 'people', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '民宿老板装了信号放大器，邻居的电视花了',
      body: '{place}山里民宿多，老板们自装手机信号放大器，城里接到投诉说电视有杂音。有运营商递来一份审批申请，指定卖放大器那家做集成方。材料里没测干扰数据，也没有用户的意见。受理不受理，你在办件栏等勾。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟要求补干扰评估并推动正规微站：申请按规则登记补正，联动有权无线电机关核非法放大器；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟登记补正并暂缓技术评审：收件不出件，一次性书面告知补干扰测试与选址公示，缺一项不进评审；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交干扰风险与准入资格审查：附运营商指定集成方说明，审定前不核准设备；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "改写设备性质绕开审批：把集成方写成普通施工方，虚称自用免审" }
      ]
    },

    /* --- C7 结果回写（科员：服务券核销核数）--- */
    {
      id: 'miit.C7.g', affair: 'clerical', line: 'miit', phase: 7, roles: ['C'], size: 0.5,
      cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '服务券核销率漂亮，六张票是一家开的',
      body: '中小企业服务券年度核销汇总，核销率在{dept}的季度通报里排前列。你抽查合同，好几张券的服务方是同一家咨询公司，内容都是「管理咨询」，一页纸收两千。有的企业老板自己说根本没找人咨询过。汇总表{days}后报省厅，复核人是你。',
      slots: { days: { kind: 'soon' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核成果剔除虚假核销并查服务商：逐单验服务成果物，虚假核销剔除并冻结该服务商入库资格，向企业告知不得出借额度，据实重报核销率并附核查说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟挂账存疑单并报真实已核数：抽中有问题的单挂账不结算，核销率按已核实数上报，问题清单单独附报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟申请服务券核销专项复核：系统数与未验单分列，待审查后确认支付资格；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补假合同凑齐服务成果：让咨询公司补签几张日期不同的合同，一页纸扩成八页，票面齐了就能报" }
      ]
    },

    /* --- D4 协调处置（分管：5G 进场费）--- */
    {
      id: 'miit.D4.h', affair: 'service', line: 'miit', phase: 4, roles: ['D'], size: 1.0,
      cluster: 'tech',
      source: 'people', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '基站进场，物业先收两万「协调费」',
      body: '三家运营商在{place}几个小区装微基站，物业按每站收两万，说不给就断电路由。运营商拿着红头文件说公共设施应免费开放，物业说地是他家的。居民既怨信号差又怨基站近。{dept}让你牵头把规矩定下来，两拨人都在你办公室等。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法明确公共开放与产权协商：公共资源按政策开放，商业产权依法约定，不自设无法定依据限价" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "逐小区协商并集中建公共点位：组织物业和运营商逐个小区谈，给出指导上限，谈不成的先建公共资源类点位" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交进场产权与收费争议会审：核合同和政策依据，未解决前暂缓争议点施工" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "组织夜间偷装基站逼物业接受：让运营商夜里施工悄悄装完，生米煮成熟饭，物业要闹再说" }
      ]
    },

    /* --- D5 要素把关（分管：停产企业产值）--- */
    {
      id: 'miit.D5.i', affair: 'supervisory', line: 'miit', phase: 5, roles: ['D'], size: 1.0,
      cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '停产大半年的厂，报表说产值翻了一番',
      body: '{place}那家配套厂车间停了大半年，产值报表却同比翻番。厂长说订单在协作厂做、算他家，只要数据好看，明年技改和贷款都好谈。统计口径这事一旦认了这个例，全县的数都没法看。年快报{days}内报出，审核意见你签。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按统计制度核产值并帮扶真实困难：按统计制度认定属地与生产地口径，不符合的责令改报表并书面说明，向统计部门通报异常，同时把真实困难纳入帮扶清单" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "凭协作协议与发票复核口径：退回重报，要求附协作协议和发票佐证，佐证够就认、不够就不入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交协作产值归属专项审查：保留原报表和生产证据，不直接采信企业口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补虚假切分单挪协作厂产值：让厂里把协作厂产值按协议切一块过来，切分单补一份，数就顺了" }
      ]
    },

    /* --- M5 全局统筹（正职：专项资金沉淀）--- */
    {
      id: 'miit.M5.j', affair: 'executive', line: 'miit', phase: 5, roles: ['M'], size: 1.0,
      cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '账上趴着两年前的钱，三家企业等米下锅',
      body: '清理存量资金，工业奖补专户上还沉淀{money}，多数是前年项目验收未过期的。三家技改企业等着这笔钱付设备尾款，财政建议一律收回统筹。{dept}测算过：留着要背进度考核，收回了明年重新争取没把握。今天得定。',
      slots: { money: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分类核项目条件再拨付或收回：逐项目认定：符合继续实施条件的按进度拨付，已不具备条件的主动报财政收回，同时把企业缺口单独列需求重新争取额度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拨在实施项目并交回无对应余额：能对应到在实施项目的先拨出去，剩下的按财政要求交回，别自己扛进度考核" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请财政审定结转与拨付方案：未达验收条件部分待核，不按急迫程度抢拨" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "虚列前期费转出沉淀资金：把沉淀钱拆成几个「前期费」先付出去，账面有了支出进度，事照办" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
