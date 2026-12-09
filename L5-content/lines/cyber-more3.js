/* ============================================================================
 * L5-content/lines/cyber-more3.js —— 网信线补写 8 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'cyber'。
 * 本批构成：own 4 / people 2 / cross 1 / bureau 1。
 * 本线味道：网上七秒钟，线下七天功；舆情退潮后，留在滩上的都是手续。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：政务网站巡检）--- */
    {
      id: 'cyber.C5.b', affair: 'supervisory', line: 'cyber', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '政府网站季度巡检，{dept}的页面上还挂着五年前的政策',
      body: '季度巡检扫出{dept}网站十六个死链、三篇已废止文件仍挂在「办事指南」首位，还有一篇的领导姓名没更新。整改通知发了，回话说人手紧{days}内改。巡检通报要你签发。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实通报并复核整改：通报点名到单位到栏目，限{days}整改并复核销号，死链整改情况纳入年度考核台账；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟内部督改后公开未改项：向各单位发完整清单，限期复核后通报仍未改的问题，接受公开监督稍晚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报巡检问题待签发：提交栏目、死链和废止文件清单，请负责人审定通报范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去问题保护单位面子：明知仍提供废止办事指南却只报总体正常" }
      ]
    },

    /* --- D2 方案与部署（own：政务新媒体通报整改）--- */
    {
      id: 'cyber.D2.b', affair: 'supervisory', line: 'cyber', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '政务号“僵尸化”检查通报下来，关停还是激活你来定',
      body: '上级通报{dept}辖区{amount}个政务新媒体，半年更新不到三条的有九个，还有一个账号的留言区积压了{days}的咨询没人回。处置方案要你定：是压数量关停一批，还是定人定责激活?',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法关停并转无力维护账号：“关停并转”一揽子方案：确无运营能力的注销，保留的定人定责并清空留言积压，结果报上级备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留少量账号集中轮值：依法注销确无需要的账号，把服务集中到少量账号并安排人员，以持续人力成本换取渠道保留" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交账号处置方案备案：列明活跃度与运营能力，待主管部门审定保留或注销名单后办理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "突击刷更新掩盖僵尸化：检查前临时发通知，不回复积压咨询却报账号已激活" }
      ]
    },

    /* --- D4 审批执行（own：数据出境评估材料）--- */
    {
      id: 'cyber.D4.i', affair: 'clerical', line: 'cyber', phase: 4, roles: ['D'], size: 1.0, cluster: 'tech',
      source: 'own', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '本地企业的数据出境评估报上来，字段表少了一页',
      body: '{dept}一家跨境电商申报数据出境安全评估，材料形式审查过关，可字段清单最后一页复印件缺角，恰恰是用户地址类字段那页。经办电话过去，企业法务说“不影响实质”，催着{days}内出受理意见。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实缺页并依法补正受理：退回补正并明确“缺页不受理”，同步提示地址类字段属于重点评估项，让她按清单重报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "现场核验原件完成补正：请企业携带完整字段表核对并留存合规复印件，在法定要件齐备后受理，增加现场办理成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审核材料完整性：提交缺角页与形式审查记录，请受理负责人认定补正范围，待完整材料再处理" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "拿盖章替代缺失字段放行：明知地址字段不全仍当作齐备受理，跳过实质所需清单" }
      ]
    },

    /* --- E5 要素与资金配置（own：关基等保测评）--- */
    {
      id: 'cyber.E5.a', affair: 'executive', line: 'cyber', phase: 5, roles: ['E'], size: 1.5, cluster: 'tech',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '关键信息基础设施等保测评报价差了{amount}，中标价低的那家资历浅',
      body: '政务云等保三级测评采购，两家机构投标：报价高的是老机构，测评师经验足；报价低{amount}的新机构资历浅但响应快。{dept}经办倾向低价中标，可去年邻市就有测评机构“走过场”被通报的前车之鉴。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按既定评审标准公开定标：依招标文件评价价格、资质与案例，不临时改分值，核验能力并留存完整评标记录" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "在合规中标后强化合同验收：依既定标准定标，以报告复核和整改回访控制低价履约风险，接受后续监督成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交测评能力疑点审核：将资质与案例核验资料交评审及采购部门，待依法评审后确定中标人" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "串通熟机构虚做测评：私下打招呼绕开竞争与真实检查，只要一份好看的报告" }
      ]
    },

    /* --- C1 动议酝酿（people：未成年人充值）--- */
    {
      id: 'cyber.C1.f', affair: 'supervisory', line: 'cyber', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '孩子拿老人手机充值{amount}，家长退款被平台踢皮球',
      body: '{person}家十岁的孩子用奶奶手机给手游充值{amount}，找平台客服，客服要“未成年人身份+充值时段+监护人关系”三样证明；证明凑齐了又说“无法证实是孩子操作”。家长把聊天记录发到网上，评论区已经有人教“怎么闹才退得多”。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实未成年人充值并推动合法退费：组织平台核对账户、时段与监护证据，按查明情况和未成年人保护规则处理，同步规范申诉口径；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协助补证并督办书面答复：帮助家长整理证据，要求平台{days}内按规则说明结果，接受退款需核查等待；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟转交退费争议依法审查：登记付款与身份材料，告知调解和诉讼渠道，待有权部门处理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借用户协议拒收投诉：不核未成年人操作证据，直接把平台责任推给家长" }
      ]
    },

    /* --- D5 处置（people：直播带货虚假宣传）--- */
    {
      id: 'cyber.D5.j', affair: 'supervisory', line: 'cyber', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '本地主播卖“产地直采”苹果，买家收到的箱子上是外省发货单',
      body: '{place}主播直播间喊了半个月“自家果园直采”，{amount}多个买家晒图：箱底发货单是外省的批发市场。评论区从质疑变成辱骂，有人@了网信和市监。主播辩称“合作果园直采”，拿不出协议。平台说管辖在注册地。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "固定宣传证据并联合查处：保存直播与订单，商请市监查明货源，要求停止失实宣传并依法退赔" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂停争议宣传并协商退货：先保护买家退货渠道，货源与处罚继续由市监核查，接受结论分期形成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送货源争议审查：把录屏、订单和协议缺失情况交有权部门，书面告知买家办理渠道" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "替主播编造合作果园解释：帮其圆失实宣传并删掉买家质疑，包庇虚假营销" }
      ]
    },

    /* --- M3 跨部门协调（cross：网约车数据接口）--- */
    {
      id: 'cyber.M3.b', affair: 'executive', line: 'cyber', phase: 3, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'cross', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '网约车监管数据接口，交通要数据、平台说隐私、司机怕曝光',
      body: '交通局要接{dept}辖内网约车平台的订单与轨迹数据做合规监管，平台以“用户隐私”为由只肯给聚合统计；司机群里流传“跑了单数据就进信用档案”，三天退车{amount}辆。两家的技术方案都压在你桌上，要定接口的边界。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "会签最小必要数据接口：定“最小必要”字段清单并会签，明文字段脱敏、轨迹按需调取留痕，同步发文辟谣信用档案说法" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "接入聚合监管数据：先满足总量监管，对轨迹明细依法按案调取，接受实时精细监管能力有限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交字段权限会审：列明监管依据、个人信息风险与技术方案，待主管部门审定范围后接入" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "超范围接入全量轨迹：无视必要性与告知责任，把用户明细一次性收进监管库" }
      ]
    },

    /* --- D1 动议酝酿（bureau：上级转办清单）--- */
    {
      id: 'cyber.D1.a', affair: 'clerical', line: 'cyber', phase: 1, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '上级转办网络乱象清单，{amount}条线索{days}内报处置',
      body: '上级转来本地网络乱象线索{amount}条：标题党、摆拍卖惨、涉企黑稿混在一起，每条要“核查—定性—处置—反馈”四步留痕。有几条明显是外省服务器，管辖够不着；有几条一看就是同行互黑。{days}内要报处置台账。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按管辖性质逐条处置：按管辖与性质分类建账：本地的逐条处置，外地的函告有管辖权的属地说明，台账如实标注不凑数" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中办理证据明确线索：本地明确违法件先依法处理，争议与外地件分别核查移送，接受首报不能全销号" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送线索分流待审定：列明管辖疑点与待核事实，申请上级确认移交及反馈口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意下架凑处置数：不核是否违法就挑账号删内容，台账写成已依法查处" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
