/* ============================================================================
 * L5-content/lines/mca-more7.js —— 民政线补写 9 张（基准批 4:1:1:2，23→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'mca'。
 * 本批构成：own 4 / bureau 1 / cross 1 / people 3。
 * 本线味道：公章底下是钱，钱底下是命——台账上一行字，人间一户人。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：养老机构预收费存管台账）--- */
    {
      id: 'mca.C5.c', affair: 'supervisory', line: 'mca', phase: 5, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '养老机构预收费台账，一家的押金收了{amount}没进存管户',
      body: '养老机构预收费存管台账季度核对：{place}一家机构的床位押金收了{amount}，一直没按规定进存管账户。老板解释「转了个弯用于装修」。台账{days}内要报，报了就要动真格。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟限期归集存管并依法提示风险：责令限期归集存管并书面警示，逾期不纠的启动退出程序并向入住老人公告风险；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟约谈归集并先加强资金核验：保留服务经营，逾期再依权限启动退出处置；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报资金挪用申请专项审查：如实标注未存管，待主管审定处置程序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挪动台账栏目掩盖押金被占：装修也是为老人好，台账把这笔挪到「待说明」栏" }
      ]
    },

    /* --- D4 审批执行（own：低保档案专项清理）--- */
    {
      id: 'mca.D4.c', affair: 'supervisory', line: 'mca', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '低保档案专项清理，{amount}份在享档案缺入户核查表',
      body: '档案专项清理：{amount}份在享低保档案缺最近一次入户核查表，集中在两个乡镇——一个是经办休产假没人接，一个是嫌跑腿没下户。档案{days}内要归齐，缺口怎么补、责任怎么认，要你定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实补核并复查缺核期发放：组织入户补核并如实记录，缺核期间的发放逐笔复核，责任问题按档案管理规定通报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展入户核查再追经办责任：限期补齐真实记录，经办情况另报问责审查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定档案补核和责任范围：要求乡镇提交真实调查进度，不把自报完成数直接当验收" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倒填核查日期伪造档案：表格按老样子补上，日期填齐就行" }
      ]
    },

    /* --- D2 方案与部署（own：殡葬服务收费公示整治）--- */
    {
      id: 'mca.D2.c', affair: 'service', line: 'mca', phase: 2, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '殡葬收费「白事一条龙」，基本服务免费项暗着收钱',
      body: '群众反映殡仪馆基本服务免费项目被包装成「套餐」收费：遗体接运免费、可「消毒处理」加收{amount}。整治方案要过你的手——公示怎么落、违规收入怎么清退，{days}内要出意见。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "公示免费项目并清退违规收入：基本服务项目逐项挂墙公示价目与免费政策，违规收入按台账清退并公示清退结果，方案附监督举报电话" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆除捆绑套餐再分批清退：优先纠正正在收费项目，旧款按台账分期退还" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交收费专项审查方案：发布现行政策告知，核实台账后依法作清退决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借群众少计较纵容暗收费：只写加强管理，不查违规收费" }
      ]
    },

    /* --- E7 归档检查（own：冬春救助资金结转）--- */
    {
      id: 'mca.E7.b', affair: 'executive', line: 'mca', phase: 7, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '冬春救助资金{amount}趴账上，{days}内不出方案要被收回',
      body: '上一灾年的冬春救助资金{amount}还在账上没花完，财政函告：{days}内不出分配方案按结转资金收回。可救济对象花名册还是灾时的老名单，人员变动没更新。出方案，还是眼看着收回？',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "更新名册后加急依法分配：按最新花名册核定对象加急分配，公开公示到村到户，余量如实说明并申请结转下季" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "交叉核实名册并分批报方案：先按老名单和新增台账交叉核定，赶在收回前报出" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报未分配余额申请延期或收回：如实说明名单待核，不抢报未经审核的分配" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意放任救助资金到期：明知群众有需求仍拒绝核名册、制订方案" }
      ]
    },

    /* --- E2 方案与部署（bureau：儿童福利数据报送）--- */
    {
      id: 'mca.E2.b', affair: 'executive', line: 'mca', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅儿童福利系统切换，{amount}条在享数据要人工迁移',
      body: '省厅儿童福利信息系统{days}内切换新库，老库里{amount}条在享儿童数据要人工迁移核对，村里报的监护情况不少是两年前的旧档。报旧数省事，报新数要下户。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐户更新儿童信息再分批迁移：组织儿童督导员按户更新后再迁移，确实来不及的先迁在享基础项并附更新承诺时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中更新异常监护户再迁移：重点更新监护异常户，其余按迁移模板核校" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请迁移延期核准：保留原库，附监护信息待核清单，获指令后按标准转库" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "委托公司照旧导入并虚称已核：忽略监护变化，把技术导入冒充业务核查" }
      ]
    },

    /* --- M3 跨部门协调（cross：事实无人抚养儿童监护）--- */
    {
      id: 'mca.M3.c', affair: 'executive', line: 'mca', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '父母都进去了的孩子，公安法院民政局三家「轮流看」',
      body: '{place}一孩子父母服刑、祖辈年迈无监护能力，目前临时由社区看着。公安说户籍地管、法院说要指定监护人得有人起诉、民政说没认定就发不了补贴。孩子在谁家吃饭都定不下来。三家协调会等你牵头。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法落实临时监护与长期认定：按最有利于未成年人原则当场定责：民政先行临时监护，法院启动指定监护人特别程序，公安固定证据链，三家会签纪要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "落实临时监护再集中办理认定：民政先接临时监护，同步推进认定与诉讼" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请会审监护资格与补贴程序：儿童依法临时安置，法院程序及证据按职责提交" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任社区无限代养：为免部门冲突不落实合法监护与生活保障" }
      ]
    },

    /* --- C4 审批执行（people：婚姻登记档案缺失）--- */
    {
      id: 'mca.C4.d', affair: 'service', line: 'mca', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '老两口办不动产过户，三十年前的结婚证查不到档',
      body: '{person}老两口办房产过户，要补婚姻登记证明——三十年前在乡镇办的登记，老档案室没装订入库，系统里也没有。老人来了三趟，窗口只能让他们「再等等」。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟查原始底册并依法补录：启动历史档案专项查证：调乡镇原始登记底册，查不到的按补录程序当面办，并承诺不限次数帮办到底；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟加急函请乡镇协查档案：发函原乡镇协查底册，一周内给答复；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交历史登记缺档专项审定：收齐既有材料，依法告知补录路径和核查期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借无档案拒绝继续查证：让老人另找律师，逃避登记机关核查职责" }
      ]
    },

    /* --- D5 处置（people：临时救助卡户籍地）--- */
    {
      id: 'mca.D5.d', affair: 'service', line: 'mca', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '突发大火的租房户求助，救助说「回户籍地申请」',
      body: '{person}一家租房遭火灾，衣物口粮全毁。常住地救助说按政策急难救助应当「先行救助」，可经办怕户籍地不认账，让他回原籍申请——来回{days}，一家老小今晚就睡不上觉。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "在急难发生地先行救助：按急难发生地救助原则当日先行发放，户籍地函告备案，事后两地结算，绝不让群众在制度缝里过夜" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保障食宿再核定长期援助：本地办理急难救助，后续救助与户籍地依法协同" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交急难救助审批：登记火灾事实并按应急渠道报审，安排基本安置等待核拨" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借外地户籍拒绝急难救助：政策是政策，户籍不在我这我管不了" }
      ]
    },

    /* --- M6 处置问责（people：养老院老人走失）--- */
    {
      id: 'mca.M6.c', affair: 'supervisory', line: 'mca', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '失智老人从养老院走失{days}，家属抬着锦旗框来「讨说法」',
      body: '{place}养老院失智老人翻墙走失{days}后才找回，期间机构没报警没告知。家属带着一面「感谢全体村民」的锦旗框到局里：你们的台账写着「二十四小时值守」。机构年检当年怎么过的，要给个交代。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "倒查年检并依法追究值守责任：按协议与年检责任双线处理：机构按合同赔偿并限期整改，年检经办失实问题倒查，全局养老机构值守台账突击抽查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "处理本机构赔偿与整改：赔偿依合同依法协调，年检流程专项复核暂不全局抽查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送年检失实专项审查：保全值班和走失记录，依法受理家属诉求并告知结果期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用慰问品压下失职：以老人找回为由不查漏报和值守造假" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
