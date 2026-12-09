/* ============================================================================
 * L5-content/lines/mee-more4.js —— 生态环境线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'mee'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：监测仪上的数字没有情面，督察整改的销号表里全是签字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：排污许可执行报告）--- */
    {
      id: 'mee.C1.e', affair: 'executive', line: 'mee', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '排污许可证执行报告季审，多家自行监测数据缺项',
      body: '季度执行报告核下来，{dept}辖区十几家排污单位自行监测频次不足或缺失指标。按规程可认定「未按证排污」，但有小企业喊冤——第三方运维跟不上。报告{days}内要出审核意见。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按缺测事实与情节分类依法处理：按缺项程度分级：主观故意缺测的按证处罚，确因运维滞后的责令限期补测并书面承诺，审核意见注明区分；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中补测并依法给予整改期：符合从轻条件的先整改，不以补测免除已成立的违法责任；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺测报告专项审查：列明单位和缺项，请主管核定处理尺度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任缺测不审报告：以小企业困难为由免去许可证要求" }
      ]
    },

    /* --- C4 审批执行（own：竣工环保自主验收）--- */
    {
      id: 'mee.C4.e', affair: 'supervisory', line: 'mee', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '自主验收公示材料，验收组的签字像一个人写的',
      body: '{place}一家企业提交竣工环保自主验收材料，验收组五名成员的签字笔迹相似，公示期{days}。按新规自主验收是企业主体责任，我们只管事后监管——但材料这么明显，管不管?',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实签字并依法查处验收造假：约谈验收人员，查实后责令企业重新依法验收，处罚意见报审；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟督促企业主动撤回重办验收：先纠正问题材料，再核原验收违法责任；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核查自主验收真实性：保全公示和签字页，待主管确定执法程序；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借自主验收放弃监管：明知签字可疑仍不查，等事故再处置" }
      ]
    },

    /* --- C5 要素与资金配置（own：损害赔偿磋商台账）--- */
    {
      id: 'mee.C5.b', affair: 'executive', line: 'mee', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '生态损害赔偿磋商，{amount}的修复款谈成了「分期无息」',
      body: '污染地块生态损害赔偿磋商台账：涉事企业应赔{amount}，律师提出分期十年、无息、以「后续公益投入」抵扣。评估机构说修复窗口期不等人。磋商纪要要你审。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝无关公益抵扣并按修复节点支付：拒绝以公益投入抵扣现金义务：首期不低于四成、余款按修复节点支付并司法确认，逾期全额加速到期；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟接受担保分期并先行垫修复费：接受三年分期但设担保条款，修复工程企业先行垫资；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交赔偿条件专项会审：附修复窗口和企业偿付能力，审定前不确认十年分期；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用公益公园抵销修复债务：照顾就业大户免除污染地块实际修复" }
      ]
    },

    /* --- C7 归档检查（own：监测数据有效性审核）--- */
    {
      id: 'mee.C7.e', affair: 'executive', line: 'mee', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '空气站月度数据「太干净」，值班工程师说了实话',
      body: '{place}空气自动站连续三月优良率百分之百，运维台账里仪器校准记录却跳了两个月。值班工程师私下说：采样口边上新装了喷淋，谁装的没人认账。数据有效性审核意见要你出。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟标注存疑并查人为干扰：该三月数据标记存疑不纳入统计，现场查清喷淋来源，人为干扰监测设施依法处理并报省备案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停用存疑数据并恢复监测条件：数据标注存疑，责令拆除干扰源并重新校准仪器后恢复统计；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报异常数据申请有效性复核：保全喷淋和校准证据，待审定后决定统计口径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒异常替排名签监测正常：隐瞒喷淋干扰和缺校准事实" }
      ]
    },

    /* --- D1 方案与部署（own：大气达标规划）--- */
    {
      id: 'mee.D1.b', affair: 'clerical', line: 'mee', phase: 1, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '大气达标规划编制，PM2.5 的差值算到了{place}的建材群',
      body: '规划模型显示要完成{days}后的达标目标，贡献最大的排放源是{place}建材产业集群——改窑炉要{amount}，企业自筹一半都难。规划的减排量、资金盘子、时间表要你定调。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按奖补与企业自筹分批改窑炉：「以奖代补」改造路线：财政奖补三成、企业自筹七成，分两年两批改，不改的纳入秋冬季错峰生产清单并提前公布" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中改造头部企业并错峰补减排：先对头部六家企业改造，尾部靠错峰生产补减排量" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交达标路径与资金方案会审：列明目标差距和改造需求，申请上级资金指导" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "违规挪点位制造达标数据：把监测点位往风向好的地方挪一挪，数字先达标" }
      ]
    },

    /* --- D2 方案与部署（own：重污染应急预案修订）--- */
    {
      id: 'mee.D2.a', affair: 'clerical', line: 'mee', phase: 2, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '重污染应急预案修订，应急减排清单里有一家「保供企业」',
      body: '预案修订要更新应急减排清单。{dept}一家龙头企业以「民生保供」申请豁免橙色预警下的停限产——可它的实际产品七成外销。清单怎么列，{days}后要报市里备案。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按绩效与真实保供属性定减排：按绩效分级定豁免：A 级绩效企业自主减排，该企业按实际产品性质定级不豁免，依据与复核程序写进清单并公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法保留最低保供负荷：核实真实民生订单，仅按批准量豁免，其余产能照清单减排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交保供豁免专项复核：沿用合法既定清单，争议企业未经批准不得例外" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "替龙头豁免转压其他企业：无依据提高同行停产比例凑减排量" }
      ]
    },

    /* --- P6 处置问责（own：督察整改销号）--- */
    {
      id: 'mee.P6.a', affair: 'executive', line: 'mee', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '督察整改要销号，{place}污水管网的「完成率」是按图算的',
      body: '上级督察反馈的{place}污水管网整改任务，台账写完成率九成。实地核查：建成的管网有三段是「图上建成」，接户率不足四成，雨天污水直排照旧。销号报告要你签字上报，乡镇托话说「下半年资金到位就真修」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回销号并督促查实造假：如实报告接户率和图上建成，整改限期并移送责任线索" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂缓销号督促分期验收：缓期销号并附整改承诺，接户工程限期验收后重报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请督察整改复核：将台账与现场差异一并上报，待核验后决定是否销号" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照台账九成虚报完成：寄望督察不去现场，隐去接户和直排问题" }
      ]
    },

    /* --- D5 处置（people：养殖臭气扰民）--- */
    {
      id: 'mee.D5.a', affair: 'service', line: 'mee', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '养猪场臭气熏了半个村，场主拿「手续齐全」挡在门口',
      body: '{place}村边一家万头猪场，{person}带十几户村民投诉臭气与粪水横流，风向一变整个村窗都不敢开。场主证件齐全，说「达标排放，你们闻不惯是你们的事」。监测要等下月排期。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "加急监测并核实粪污整改：加急监测并现场查粪污去向：台账与实际不符的按超标处理，限期完成防渗防漏改造，改造情况向村民公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中清运粪污后限期监测：先责令三日清运粪污、一周内出监测结果，同步告知双方权利义务" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请协调应急监测排期：受理投诉并保全现场材料，书面告知监测和处理程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用慰问品压下污染投诉：借养殖困难要求村民忍受臭气" }
      ]
    },

    /* --- D6 处置问责（people：交界河段污染归属）--- */
    {
      id: 'mee.D6.a', affair: 'service', line: 'mee', phase: 6, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '河面漂了一周的油花，上游说「漂下来不等于我排的」',
      body: '{place}与邻县交界的河段连日漂油花，我县监测说上游入境断面超标，邻县回函说「过境不代表来源在我」。{person}带渔民要说法：网箱鱼死了{amount}斤，谁赔?两地各执一词，渔民开始商量去县里拉横幅。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联合溯源并登记生态赔偿证据：启动跨界联防：商请市级断面加密监测溯源，两县联合执法排查沿河企业，渔民损失先登记固定证据走生态赔偿渠道" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "请求市级牵头溯源再核损失：函请市级生态环境部门牵头溯源，同步安抚渔民登记损失" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请跨界污染会商：将断面和损失材料移交主管机关，等待联合核查指令" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把污染损失当成天灾：未经溯源便让渔民自认损失" }
      ]
    },

    /* --- M3 跨部门协调（people：降噪改造不认可）--- */
    {
      id: 'mee.M3.b', affair: 'service', line: 'mee', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '高速沿线装了声屏障，居民测出「卧室还是 65 分贝」',
      body: '{place}高速沿线的声屏障工程按期完工，交通部门验收合格。可{person}等居民自己买了分贝仪，半夜卧室实测 65 分贝——声屏障高度只照顾了低层，高层没挡住。投诉转到{dept}，交通部门认为「工程合格无责」。',
      slots: { dept: { kind: 'dept' }, place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "夜间实测并督促工程降噪整改：组织第三方夜间实测，超标即认定防护不足，函告交通部门加高延长屏障，费用列入既有工程整改，给居民明确时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法补助隔声窗并分期改屏障：先给受影响高层住户临隔窗补贴，屏障加高列入下年计划" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "转交交通与噪声主管联合复核：保留居民申请和测量线索，依法明确处理期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借只管企业排污推掉噪声投诉：高速是修路的事，我们只管企业排污，这投诉接错了" }
      ]
    },

    /* --- P3 审议部署（people：水源保护区听证）--- */
    {
      id: 'mee.P3.a', affair: 'service', line: 'mee', phase: 3, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '水源地保护区划定听证，{amount}户要迁走、{amount}家农家乐要关',
      body: '{place}饮用水水源保护区调整方案：一级区{amount}户要搬迁、二级区{amount}家农家乐要关停退出。补偿标准听证会上村民问「搬去哪、补偿几年」；供水公司催「划得越快水质越稳」。方案要上会定调。',
      slots: { amount: { kind: 'count' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹合法划区与搬迁安置：依法听证确定保护区，同步落实补偿、安置与转型安排，期限符合水源保护要求" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分区推进搬迁和退出：一级区依法优先安置，二级区在法律允许范围设转型期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交划区与补偿争议会审：按听证程序收集意见，审定后依法公告并告知救济渠道" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "强推搬迁而拖补偿安置：借饮水大事先清退住户，补偿迟迟不落实" }
      ]
    },

    /* --- M5 要素与资金配置（cross：流域生态补偿协议）--- */
    {
      id: 'mee.M5.a', affair: 'supervisory', line: 'mee', phase: 5, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '跨界流域补偿协议，水质「达标就给钱」邻县不签',
      body: '市里推跨界流域横向生态补偿：我县出境断面达标，下游县付补偿金；不达标我县赔付。对方要求加一条「上游新上项目须其同意」——这踩了审批权红线。{amount}的协议卡了三个月，断面上月刚出现一次超标。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保留法定审批权并设风险会商：坚持审批法定：删「项目同意权」，改为「重大风险项目通报与会商」条款，水质数据以双方共认的自动站为准，限期签或报市级裁定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "扩大信息通报换取补偿签约：重点项目增加联合风险评估，最终审批仍由法定机关作出" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请市级调解协议争议：保留水质监测和超标报告，待指导后确定条款" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下让渡项目否决权：把审批绑定邻县同意，用走本地程序掩饰越权" }
      ]
    },

    /* --- E2 方案与部署（cross：环评与备案边界）--- */
    {
      id: 'mee.E2.a', affair: 'executive', line: 'mee', phase: 2, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「技改拆分」绕环评，发改备了案、我们没审过',
      body: '{place}一家企业把一条年产{amount}吨的生产线拆成三个「技改项目」在发改备案，每个都低于环评门槛，合计产能却翻倍。等到现场排污许可才发现。处置口径要和发改对齐，{days}内两家都要给市里交代。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一整体产能认定并依法查处：依现有环评规则核整体项目，不自造门槛，处罚和补办意见公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "个案会商查处再请上级统一细则：本案个案会商定性，同步建议上级出拆分认定的指导细则" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交拆分项目法律适用复核：附备案及产线数据，未核准不得按拆分规避环评" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "照顾招商项目只补手续免查违法：企业是招商引资来的，补个手续就算了，别开处罚先例" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：交叉执法检查）--- */
    {
      id: 'mee.E5.a', affair: 'executive', line: 'mee', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '异地交叉执法盯上了{place}的老问题，台账「解释不通」',
      body: '省厅组织的异地交叉执法抽到{place}三家涉重企业。检查组比对在线监控与分表计电数据：两台设备「停产」期间用电量照旧。这三家是我们挂了两年「整改中」的老大难，{days}内要向省厅反馈处理结果。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实查处生产与监管失职：核清具体违法依据，依法停产整改，反馈挂账未闭环责任" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "处理企业并分线移交监管责任：停产复验依法推进，监管线索另报主管审查而不混入企业处罚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交交叉执法证据专项会审：据实报告现场与台账差异，等待依法定性" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "假报停产实许夜间生产：台账继续标整改中，掩盖违法运行" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
