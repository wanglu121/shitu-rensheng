/* ============================================================================
 * L5-content/lines/united-more5.js —— 统战线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'united'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：统战是把朋友搞得多多的——但政策一条是一条，感情归感情。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：党外代表人士政治安排台账）--- */
    {
      id: 'united.C1.e', affair: 'clerical', line: 'united', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '党外代表人士安排台账，{amount}个名额「定向」了三个',
      body: '换届前夕的政治安排台账，名单里{amount}个名额有三个被单位「定向推荐」，其中一人的政治面貌是「群众」——按规程党外人士安排应有身份依据。台账{days}内报部务会。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实推荐条件并依法形成名单：核对政治面貌、代表性及具体安排政策，退回缺依据的定向推荐，不把群众身份一概排除或改写；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留合格人选其余补充核验：优先完成证据齐全名单，疑点人选标待核并申请补报，不降低条件；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交定向推荐资格审查：附三份推荐及身份疑点，请主管按政策核验后上部务会；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改政治面貌照顾说情人选：都是领导打过招呼的，把面貌一栏改成党外" }
      ]
    },

    /* --- C4 审批执行（own：宗教场所财务监督）--- */
    {
      id: 'united.C4.e', affair: 'executive', line: 'united', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '宗教场所财务监督，{place}功德箱收入没有账',
      body: '场所财务监督检查：{place}一处场所香火功德箱收入未入账，支出全凭负责人一支笔。教职人员内部已有怨言，有人放话「要往上反映」。检查记录怎么写，要你拿口径。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实督促场所财务建账公开：如实记录并下达整改通知：建立财务账目与公开制度，设民主管理小组监督，限期建立后复查；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟帮助补建账目再完善民主监督：核实收入支出，先建立真实账簿和必要公开，管理制度分步完善；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交未入账问题监督审查：保留检查记录，交有权宗教事务部门审核整改和复查安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借捐款性质放任财务不入账：钱是信众捐的又不进国库，别去碰这根线" }
      ]
    },

    /* --- C5 要素与资金配置（own：民族团结创建经费）--- */
    {
      id: 'united.C5.e', affair: 'service', line: 'united', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '创建经费分配，{amount}的示范点「升级改造」买的是LED屏',
      body: '民族团结进步示范点创建经费{amount}，某乡镇的支出明细里七成是LED显示屏和展板——群众文化活动没开展一场。票据齐全，验收材料要你签。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核验创建实绩依法处理不合格验收：对照批准用途和绩效核查LED设备及活动，未达到条件不通过，违规支出按程序纠正；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调整后续活动再申请复验：保留现有合法资产，按批准方案用于群众文化服务，补做真实活动后重新评价，不掩盖既有支出问题；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交设备支出与绩效争议审核：暂缓签验收，报主管和财务核查批准用途及实际成效；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇迎检需要虚签创建验收：迎接检查就是要展示，屏买都买了，签了" }
      ]
    },

    /* --- C7 归档检查（own：侨情普查归档）--- */
    {
      id: 'united.C7.b', affair: 'clerical', line: 'united', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '侨情普查数据归档，{amount}条联系方式是「村委会座机」',
      body: '侨情普查收尾，抽查发现{amount}条海外侨胞联系方式填的是村委会座机或空号——基层图省事应付填报。归档后这套数据要用十年。{days}内要定处理口径。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实侨情联系方式后归档：退回重采：明确填报责任与抽查比例，归档前完成二次核实，数据质量纳入乡镇考核；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分级归档已核信息：可信且合法采集的数据先归档，空号及村委会代号明确标为待核，逐条补采后更新；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回失实条目申请重核：列明抽查问题和合法采集要求，报主管确定复核及归档期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "明知失实仍归档充完成率：归档归档，反正十年内没人真去打电话" }
      ]
    },

    /* --- D2 方案与部署（own：宗教场所安全检查方案）--- */
    {
      id: 'united.D2.b', affair: 'clerical', line: 'united', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '宗教场所安全检查方案，消防「一家查一家躲」',
      body: '宗教活动场所消防检查方案要过会：{dept}辖区{amount}处场所，多为老建筑木质结构。以往检查是「提前打招呼」，整改都是「纸面完成」。这次方案怎么定，宗教界代表人士盯着呢。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "开展实查与技术帮扶并行：依法明确检查职责及清单，现场核查消防隐患，按权限安排技术指导和合法补助申请，不能承诺未批资金" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "随机抽查并分级整改：重大隐患依法立即控制，一般问题给合法整改期限和技术指导，减少全面集中检查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交场所检查方案会审：附老建筑风险、检查权限和整改支持需求，审定后执行并公开必要程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借宗教敏感名义放弃消防核查：宗教问题敏感，安全检查点 到为止，别惹麻烦" }
      ]
    },

    /* --- D6 处置问责（own：民族资金违规追责）--- */
    {
      id: 'united.D6.b', affair: 'executive', line: 'united', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '少数民族发展资金{amount}被挪去修政府院子，乡里求「下不为例」',
      body: '审计移交：{place}把少数民族发展任务资金{amount}挪用于政府院落修缮，项目台账写的「文化广场」，实地是院内绿化。乡里解释「资金在账上转了一圈，广场明年真修」。处理意见要你出。',
      /* 2026-11-25 金额修复：挪用资金为巨额语义，显式走 govInvest 档（见 superv.P2.a 同口径） */
      slots: { place: { kind: 'place' }, amount: { kind: 'money', base: 'govInvest' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报告挪用虚报并移送责任线索：核清资金和项目实际，依法追回或纠正违规支出，报审计及纪检监察核查责任，不预定案件定性" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "追回资金并分阶段整改项目：先依法恢复专项用途，原项目按批准条件重新组织，责任调查另由有权部门办理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交资金挪用处理复核：附审计材料、台账和实地证据，报主管及监督部门依法审查，不改名掩盖" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托关系压下挪用专项资金问题：乡里也不容易，审计那头打个招呼，内部消化" }
      ]
    },

    /* --- P6 处置问责（own：创建考核造假）--- */
    {
      id: 'united.P6.a', affair: 'service', line: 'united', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '创建迎检材料「注水」，{place}的群众访谈是被安排的',
      body: '示范创建迎检核查：{place}的材料里「群众满意度问卷」回收率百分百，实地走访却找不到问卷上的人；访谈对象是提前安排好的村干部亲戚。创建若通过，全市挂示例牌；若据实上报，{place}主要领导要担组织责任。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实上报创建造假并重核实绩：据实上报核查情况：材料作废、重新创建，弄虚作假责任如实认定——牌子可以不要，诚信不能不要" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂停申报后重新开展真实创建：报告发现的失实问卷，给出整改期限再申请复评，放弃当期挂牌机会" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交创建材料真实性复核：保全问卷和访谈名单，交评审及监督部门调查，未核实不推进挂牌" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压下虚假问卷保住示范牌：全市的牌子不能丢，问卷的事到此为止" }
      ]
    },

    /* --- D1 动议酝酿（people：用工歧视投诉）--- */
    {
      id: 'united.D1.a', affair: 'supervisory', line: 'united', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '{person}投诉开发区企业「某某族不要」，企业说是口误',
      body: '{person}到{dept}反映：开发区一企业招聘公告写明限制某民族应聘，企业解释是「经办人口误，已改」。{person}问：改了公告，那已经错过的人怎么办?截图已经在他手机里存着，也在网络论坛发了。',
      slots: { person: { kind: 'person' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟协调核查招聘歧视并推动补救：保全招聘截图，联系有权人社部门核查，推动公开更正和重新公平报名，依法反馈投诉；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟帮助受影响人员公平报名：协调恢复报名机会，更正公告，面上歧视线索另由人社调查，不代替行政执法；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟转交人社核查并跟踪答复：完整移送截图及错失机会事实，告知投诉人承办渠道和进度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推给人社后拒绝跟踪平等就业诉求：让{person}去找人社的劳动监察，这不是统战的事" }
      ]
    },

    /* --- D5 处置（people：教职人员社保难）--- */
    {
      id: 'united.D5.b', affair: 'service', line: 'united', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '宗教教职人员社保参保卡在「无用人单位」，{person}跑了半年',
      body: '{person}是备案教职人员，年过五十想参保养老——人社说要有用人单位或灵活就业身份，场所不是法人、没有工资流水。同类情况全{dept}辖区有{amount}人。文件有政策，落地没接口。',
      slots: { person: { kind: 'person' }, dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "会商明确合法参保路径：由人社核实身份、参保政策和缴费渠道，形成合法可行操作指引，跟踪{person}首办" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调个案依法按灵活就业参保：符合适用条件时先办当前申请，其他教职人员分类核查，减少等待面上制度的时间" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交参保政策适用请示：附身份、场所和缴费证明疑点，请人社及上级明确，依法书面答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借身份特殊一概拒绝协调参保：宗教人员参保本来就特殊，不办最稳妥" }
      ]
    },

    /* --- M3 跨部门协调（people：侨胞祖坟迁移纠纷）--- */
    {
      id: 'united.M3.b', affair: 'service', line: 'united', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '项目施工挖到侨胞祖坟，海外来信加了@每一个人',
      body: '{place}市政项目施工波及一户海外侨胞三代祖坟，侨胞从海外来信并在乡友群@了多位领导，措辞激烈。民政说按殡葬法规迁葬，住建说工期不等人，{person}代表家族提出「原址保留」。三方会开了两次没结果。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "论证保护与合法迁葬方案协调家属：定「尊重为先、程序到位」：与侨胞家族视频沟通道歉，提供原址保护论证或高规格迁葬安放两案选一，全程留痕并请侨联见证" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂停受影响点位协调家族意见：先停工该点位，委托侨联出面协调家族代表再定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交祖坟处置争议依法会审：保全施工情况与家族诉求，请民政、住建及侨联审查程序和方案，未审定不擅迁" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "抢迁祖坟后用赔款压下异议：施工进度要紧，坟迁了赔点钱，海外的人回不来" }
      ]
    },

    /* --- P3 审议部署（people：民族乡项目安排）--- */
    {
      id: 'united.P3.a', affair: 'deliberative', line: 'united', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '民族乡发展资金上会，两个乡为一条路「吵到了饭桌」',
      body: '民族乡发展资金{amount}，两个民族乡各报各的：甲乡报产业路（带动{amount}户增收），乙乡报村道硬化（受益面广但不带产业）。乙乡说「凭什么产业路优先」，甲乡说「输血不如造血」。方案要定调上会。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按绩效与基本民生统筹分年方案：资金切块双轨：产业路按绩效给大头，村道硬化给基本盘，两个项目都进年度计划分年实施，评审标准当场公布" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保障村道硬化再储备产业路：按需求和评审依据安排本年度资金，产业路列入后续计划并申请资金，不承诺未批预算" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两乡项目公开评审：列明受益、产业效果和成本，交集体按专项规则研究分配" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按施压大小分配民族乡资金：谁跟得紧给谁，平衡的艺术就是会哭的孩子有奶吃" }
      ]
    },

    /* --- M5 要素与资金配置（cross：商会招商联动）--- */
    {
      id: 'united.M5.b', affair: 'executive', line: 'united', phase: 5, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '商会牵线{amount}的返乡项目，招商政策「谁的口子谁说了算」',
      body: '工商联商会牵线一返乡投资项目{amount}，企业提的条件涉及税收分成、用地价格——招商部门说按通用政策，商会说「承诺书都给企业家看过草稿了」。政策口径统一前，项目在观望。联席会要你先定调。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "统一合法招商承诺出口：联席会定「政策一口出」：优惠条件由招商部门按现行政策出具书面承诺，商会协助对接不代作承诺，项目落地按纪要执行" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项兑现政策内条件：明确政策依据和有权承诺主体，合规事项先办，超权限诉求另报批，不作落地前空承诺" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交招商优惠合法性会审：将商会草稿、用地和税收诉求交有权部门核查，审定前不承诺超政策优惠" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "虚诺超权限优惠诱导企业落地：先把企业哄落地，政策承诺的事先答应下来再说" }
      ]
    },

    /* --- E2 方案与部署（cross：境外渗透排查边界）--- */
    {
      id: 'united.E2.a', affair: 'executive', line: 'united', phase: 2, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '境外渗透线索排查，公安要「连坐了解」统战部门要「讲政策」',
      body: '上级转来境外宗教渗透线索：{place}一场所近半年多次接收境外「捐赠」。公安提议对捐赠人、受赠人全面摸排并谈话；统战口径提醒宗教内部事务不宜扩大化，防止伤害信众感情。联合排查方案两稿互不相让，{days}内要报。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核查资金线索并保障正常活动：两稿合一：资金流向依法核查由公安主导，场所正常宗教活动不打扰；统战部门同步做教职人员工作、争取主动报告，方案按职责分章会签" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核实捐赠资金账目：仅对有事实依据的事项开展必要调查，谈话须有合法权限和需要，减少对无关信众影响" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交联合核查方案审定：附线索事实和双方职责意见，明确权限、范围和权利保障后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压下需核查线索逃避协作责任：信众的事闹大了更难办，线索先压一压再说" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：民族宗教工作督查）--- */
    {
      id: 'united.E5.b', affair: 'supervisory', line: 'united', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级民族宗教工作督查进驻，抽查{place}场所台账「三本对不上」',
      body: '上级督查组进驻{place}，抽查场所管理台账：{dept}的工作台账、场所自查表、现场实际三本对不上——台账里「每月巡查」的记录，现场问教职人员「没见过人来」。{days}内要提交书面说明。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实说明纸面巡查并重建实查制度：如实说明并同步整改：巡查制度重签责任到人，台账改为现场留痕拍照上传，「纸面巡查」责任如实认定不遮掩" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "启动真实巡查并分期追查旧记录：说明中承认巡查流于形式，附立即启动的实地巡查记录" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交三套记录差异复核：保全原台账和现场证言，报督查及主管核实责任和整改要求" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "补造巡查签名应付上级督查：让经办连夜把签名补上，督查组不会挨家去问" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
