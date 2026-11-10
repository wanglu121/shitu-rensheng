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
        { tier: 'great', mods: {}, text: '按缺项程度分级：主观故意缺测的按证处罚，确因运维滞后的责令限期补测并书面承诺，审核意见注明区分' },
        { tier: 'good', mods: {}, text: '统一责令限期补测并预警一次，再犯按未按证排污处理' },
        { tier: 'pass', mods: {}, text: '报告里写「已督促整改」，不落到具体单位' },
        { tier: 'poor', mods: {}, text: '数据缺就缺了，系统又不联网，别为难小企业' }
      ]
    },

    /* --- C4 审批执行（own：竣工环保自主验收）--- */
    {
      id: 'mee.C4.e', affair: 'supervisory', line: 'mee', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '自主验收公示材料，验收组的签字像一个人写的',
      body: '{place}一家企业提交竣工环保自主验收材料，验收组五名成员的签字笔迹相似，公示期{days}天。按新规自主验收是企业主体责任，我们只管事后监管——但材料这么明显，管不管?',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '公示期提出质疑并立案核查：约谈验收组核实签字，查实代签的按弄虚作假撤销验收意见并处罚' },
        { tier: 'good', mods: {}, text: '要求企业重新组织验收，原验收意见作废，留档备查' },
        { tier: 'pass', mods: {}, text: '自主验收我们管不了真伪，材料收下归档' },
        { tier: 'poor', mods: {}, text: '企业自己的验收自己负责，出事再说' }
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
        { tier: 'great', mods: {}, text: '拒绝以公益投入抵扣现金义务：首期不低于四成、余款按修复节点支付并司法确认，逾期全额加速到期' },
        { tier: 'good', mods: {}, text: '接受三年分期但设担保条款，修复工程企业先行垫资' },
        { tier: 'pass', mods: {}, text: '企业能赔就是好事，条件让他们慢慢谈' },
        { tier: 'poor', mods: {}, text: '企业是本地就业大户，赔偿改成「公益捐建公园」一笔勾销' }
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
        { tier: 'great', mods: {}, text: '该三月数据标记存疑不纳入统计，现场查清喷淋来源，人为干扰监测设施依法处理并报省备案' },
        { tier: 'good', mods: {}, text: '数据标注存疑，责令拆除干扰源并重新校准仪器后恢复统计' },
        { tier: 'pass', mods: {}, text: '优良率高是治理有成效，跳过的校准记录补上就行' },
        { tier: 'poor', mods: {}, text: '排名要紧，喷淋的事心照不宣，审核意见写「正常」' }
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
        { tier: 'great', mods: {}, text: '「以奖代补」改造路线：财政奖补三成、企业自筹七成，分两年两批改，不改的纳入秋冬季错峰生产清单并提前公布' },
        { tier: 'good', mods: {}, text: '先对头部六家企业改造，尾部靠错峰生产补减排量' },
        { tier: 'pass', mods: {}, text: '规划写目标不写路径，资金问题请示上级' },
        { tier: 'poor', mods: {}, text: '把监测点位往风向好的地方挪一挪，数字先达标' }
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
        { tier: 'great', mods: {}, text: '按绩效分级定豁免：A 级绩效企业自主减排，该企业按实际产品性质定级不豁免，依据与复核程序写进清单并公示' },
        { tier: 'good', mods: {}, text: '准橙色预警豁免、红色预警必须停，产能数据现场核验' },
        { tier: 'pass', mods: {}, text: '沿用去年清单，改动越少越不出错' },
        { tier: 'poor', mods: {}, text: '龙头企业不能动，把其它企业停产比例调高凑减排量' }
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
        { tier: 'great', mods: {}, text: '不予销号：按实写明「图上建成」问题与接户率，责任单位限期重整，同步向纪检移送弄虚作假线索' },
        { tier: 'good', mods: {}, text: '缓期销号并附整改承诺，接户工程限期验收后重报' },
        { tier: 'pass', mods: {}, text: '按台账数据销号，备注「接户工程持续完善」' },
        { tier: 'poor', mods: {}, text: '报告按九成写，实地的事督察组不一定真去看' }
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
        { tier: 'great', mods: {}, text: '加急监测并现场查粪污去向：台账与实际不符的按超标处理，限期完成防渗防漏改造，改造情况向村民公开' },
        { tier: 'good', mods: {}, text: '先责令三日清运粪污、一周内出监测结果，同步告知双方权利义务' },
        { tier: 'pass', mods: {}, text: '证件齐全就是合法经营，让村民等下月监测' },
        { tier: 'poor', mods: {}, text: '猪场养着不容易，让村里忍一忍，补偿两桶油' }
      ]
    },

    /* --- D6 处置问责（people：交界河段污染归属）--- */
    {
      id: 'mee.D6.a', affair: 'service', line: 'mee', phase: 6, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '河面漂了一周的油花，上游说「漂下来不等于我排的」',
      body: '{place}与邻县交界的河段连日漂油花，我县监测说上游入境断面超标，邻县回函说「过境不代表来源在我」。{person}带渔民要说法：网箱鱼死了{amount}斤，谁赔?两地各执一词，渔民开始商量去县里拉横幅。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '启动跨界联防：商请市级断面加密监测溯源，两县联合执法排查沿河企业，渔民损失先登记固定证据走生态赔偿渠道' },
        { tier: 'good', mods: {}, text: '函请市级生态环境部门牵头溯源，同步安抚渔民登记损失' },
        { tier: 'pass', mods: {}, text: '回函把监测数据发给邻县，让他们自己查' },
        { tier: 'poor', mods: {}, text: '河是流动的，鱼死了算天灾，让渔民认了吧' }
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
        { tier: 'great', mods: {}, text: '组织第三方夜间实测，超标即认定防护不足，函告交通部门加高延长屏障，费用列入既有工程整改，给居民明确时限' },
        { tier: 'good', mods: {}, text: '先给受影响高层住户临隔窗补贴，屏障加高列入下年计划' },
        { tier: 'pass', mods: {}, text: '工程验收合格就是合格，让居民自己找交通部门' },
        { tier: 'poor', mods: {}, text: '高速是修路的事，我们只管企业排污，这投诉接错了' }
      ]
    },

    /* --- P3 审议部署（people：水源保护区听证）--- */
    {
      id: 'mee.P3.a', affair: 'service', line: 'mee', phase: 3, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '水源地保护区划定听证，{amount}户要迁走、{amount}家农家乐要关',
      body: '{place}饮用水水源保护区调整方案：一级区{amount}户要搬迁、二级区{amount}家农家乐要关停退出。补偿标准听证会上村民问「搬去哪、补偿几年」；供水公司催「划得越快水质越稳」。方案要上会定调。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '「先安置后划定」：搬迁安置房与补偿方案先落地公示，农家乐按评估分档补偿并给转型引导期，划定时间表与安置进度绑定' },
        { tier: 'good', mods: {}, text: '一级区先迁，二级区农家乐设两年过渡期分期退出' },
        { tier: 'pass', mods: {}, text: '按法定程序公告划定，补偿按现行标准，不满意的走信访' },
        { tier: 'poor', mods: {}, text: '水是大事，先划了再说，补偿的事慢慢谈' }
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
        { tier: 'great', mods: {}, text: '坚持审批法定：删「项目同意权」，改为「重大风险项目通报与会商」条款，水质数据以双方共认的自动站为准，限期签或报市级裁定' },
        { tier: 'good', mods: {}, text: '个别项目上让渡会商权换取签约，红线条款书面保留' },
        { tier: 'pass', mods: {}, text: '协议继续拖着，断面超标的事按各自职责各管各的' },
        { tier: 'poor', mods: {}, text: '把会商权给他们，反正审批还是我们走程序' }
      ]
    },

    /* --- E2 方案与部署（cross：环评与备案边界）--- */
    {
      id: 'mee.E2.a', affair: 'executive', line: 'mee', phase: 2, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「技改拆分」绕环评，发改备了案、我们没审过',
      body: '{place}一家企业把一条年产{amount}吨的生产线拆成三个「技改项目」在发改备案，每个都低于环评门槛，合计产能却翻倍。等到现场排污许可才发现。处置口径要和发改对齐，{days}内两家都要给市里交代。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '与发改联发「拆分认定」口径：同一厂区同类产线十二个月内累计算产能，本案依法补环评并处罚，口径对外公示' },
        { tier: 'good', mods: {}, text: '本案个案会商定性，同步建议上级出拆分认定的指导细则' },
        { tier: 'pass', mods: {}, text: '备案是发改的事，我们只管有证没证，本案按排污许可处理' },
        { tier: 'poor', mods: {}, text: '企业是招商引资来的，补个手续就算了，别开处罚先例' }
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
        { tier: 'great', mods: {}, text: '如实反馈并即刻按未批先产查处，停产整治到验收合格，「挂账两年」的监管失职在反馈中一并自查' },
        { tier: 'good', mods: {}, text: '三家企业立即停产、限期补办，监管问题内部检讨不写进反馈' },
        { tier: 'pass', mods: {}, text: '回复省厅「已责令停产」，实际生产让他们排到夜里' },
        { tier: 'poor', mods: {}, text: '交叉检查一走就恢复原样，台账改成「停产整改中」' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
