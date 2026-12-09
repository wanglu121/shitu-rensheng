/* ============================================================================
 * L5-content/lines/mca-more3.js —— 民政线补写 8 张（基准批：每线 30+ / 来源 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'mca'。
 * 基准（用户 2026-11-11）：各线 ≥30 条；增量来源构成 own:bureau:cross:people=4:1:1:2。
 * 本批构成：own 4 / people 2 / cross 1 / bureau 1。
 * 本线味道：一个名单就是一家人的日子；公章盖下去之前，先看看人还在不在。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：养老机构年检台账）--- */
    {
      id: 'mca.C5.b', affair: 'clerical', line: 'mca', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '养老机构年检台账，三家的消防意见书过期了',
      body: '年度备案台账核到{dept}辖区，三家民办养老机构的消防验收意见过了有效期还在收住老人。台账要{days}内归口上报，问过去，说「整改手续在办」。这一栏怎么填，你来定。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实标风险并联动消防复查：台账如实标注过期并单列风险提示，函告住建消防部门现场复查，复查结论附在台账后一并上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟限期补办同时强化临时安全检查：不把承诺替代消防结论，重点房间依法限制使用；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报消防手续缺口申请专项审查：台账列未完成，等主管明确备案和整改意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造消防意见有效期：照去年的样子把有效期往后挪一年填上，台账好看就行" }
      ]
    },

    /* --- D2 方案与部署（own：殡葬督查整改）--- */
    {
      id: 'mca.D2.a', affair: 'supervisory', line: 'mca', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '殡葬领域督查通报点了名，整改方案要过你的手',
      body: '上级督查通报{place}公益性墓区超标准建墓、散埋乱葬整治滞后，整改方案由{dept}起草，你把关。乡镇那边说迁坟是「动了人家祖宗」的事，希望方案里写得笼统些，留个执行余地。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按清单明确整改责任与标准：按问题清单逐项定责任单位和时限，超标准墓区一律限期平改，方案附台账和验收标准" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期整改重点难点墓区：照清单写但把时限放宽一档，重点难点标注分步实施" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交争议迁改事项会审：附群众意见和法定依据，审定具体措施后依法执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发空泛文件掩盖未整改：只写持续管理，不落实通报问题" }
      ]
    },

    /* --- D4 审批执行（own：低保数据比对）--- */
    {
      id: 'mca.D4.b', affair: 'executive', line: 'mca', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '低保复核比对出一批疑点数据，清退还是核实先定口径',
      body: '与车管、市监的数据比对跑完，{amount}条在享对象名下有车辆或营业执照。有真困难——车是拉活的旧面包，照是个没开张的执照；也有真不符。乡镇问：先全额停保再核实，还是先核实再动？要你拿口径。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "限时核实后分类处置低保：定「先核实、限时限责、分类处置」口径：入户核查{days}内办结，不符的从查实次月停发并追缴说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中处理证据确凿的不符对象：依法核定后停发，模糊疑点继续举证，不一刀切停保" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交乡镇核查意见专项复核：把名单转发乡镇自查，让他们报处理意见上来" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借系统误差放任疑点：拒绝核实车辆和经营事实" }
      ]
    },

    /* --- E5 要素与资金配置（own：慈善募捐备案）--- */
    {
      id: 'mca.E5.b', affair: 'executive', line: 'mca', phase: 5, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '两家基金会来备案募捐，一家材料齐一家来头大',
      body: '两家组织为{subject}项目申请公开募捐备案：一家材料齐全但没本地的执行能力；一家负责人是本地知名企业家，材料缺公开募捐资格证明，却已经先开着直播在募了。备案窗口把两份材料一起摆到你桌上。',
      slots: { subject: { kind: 'word', cluster: 'livelihood' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法分类备案并查处无资格募捐：齐的依法受理，缺资格的出具不予备案通知并责令停止募捐、退还已募款项，同步公告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "受理齐件并限缺件补正：立即叫停无资格募捐，已募资金依法另案核处" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓争议件提请资格审查：材料齐全件依法受理，缺资格件登记补正并暂停募捐" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "照顾企业家违规放行募捐：企业家的项目是好事，材料后补，先放行" }
      ]
    },

    /* --- C7 归档检查（people：老年助餐停了）--- */
    {
      id: 'mca.C7.c', affair: 'supervisory', line: 'mca', phase: 7, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '老年助餐点贴出停办通知，老人结伴来问补助去哪了',
      body: '{place}的老年助餐点门口贴了张手写通知「装修暂停营业」，可老人说店都上锁半个月了。这个点每年领{amount}运营补助，几个老人结伴到局里问「钱补了、饭没了」。运营方电话打不通。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核资金并安排临时供餐：当天约谈运营方查资金去向，补助按实际服务天数核算，停餐期间向老人公布临时供餐安排；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调邻点搭伙再限期恢复：联系运营方限期恢复或说明，先协调邻点临时搭伙；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报停餐情况申请履约审查：发函索取资金及运营说明，告知老人监督渠道与答复期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推称纯属经营行为：不查运营补助履约，让老人另找市场所" }
      ]
    },

    /* --- D5 处置（people：孤儿生活费卡证明）--- */
    {
      id: 'mca.D5.b', affair: 'service', line: 'mca', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '孤儿基本生活费申请卡在外地证明上，监护人跑了三趟',
      body: '{person}代孩子申请基本生活费，孩子父母情况特殊，户籍地在外省，要一份「父母死亡或无监护能力证明」——外省那边说要先出具委托函才协查，一来一回{days}没了。孩子跟着七十岁祖母生活，家里就指着这笔钱。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法先认定并同步跨省协查：满足先行认定条件的按程序预发，不足部分走急难救助，不虚报证据齐全" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "加急协查后依法追溯发放：发函外省注明加急，本地同步做走访笔录，材料齐后追溯发放" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定特殊证明替代材料：附走访记录和外省要求，依法告知监护人核定程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把跨省取证全推给监护人：材料不齐就是不齐，让他们自己想办法去外省开" }
      ]
    },

    /* --- M3 跨部门协调（cross：流浪救助交接）--- */
    {
      id: 'mca.M3.b', affair: 'executive', line: 'mca', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '桥洞里的精神障碍流浪者，公安和医院都说该对方管',
      body: '{place}桥洞下一名疑似精神障碍的流浪人员，公安送医院，医院说没监护人没经费不收；送救助站，站里说无医疗资质管不了，天转凉了人已经三天没进食。两家单位的函同时转到你手上，都要你「明确责任主体」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协调先救治再办理救助：按「先救治后救助」当场拍板：指定医院先收治病人在册，费用走救助渠道列支，身份甄别并行启动" },
        { tier: 'good', mods: {}, attr: { net: 0.5 }, decide: 'tradeoff', text: "由医院接诊救助站先陪护垫费：协调公安护送、医院先接诊，救助站派员陪护并垫付首期费用" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请联席机制确认费用责任：立即保障急诊，身份和费用争议按程序另审" },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, decide: 'improper', text: "推给未知户籍地拒救：不核身份便称不是本地对象，放任饥寒病危" }
      ]
    },

    /* --- E2 方案与部署（bureau：社会组织信用数据上报）--- */
    {
      id: 'mca.E2.a', affair: 'executive', line: 'mca', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅要社会组织信用数据，口径和系统里对不上',
      body: '省厅{days}内要辖区社会组织信用信息，字段按新的国家标准走。现有系统导出的口径旧：活动状态、评估等级、失信记录三类字段缺失，要人工补录{amount}家。经办问：是先报缺字段的，还是补齐了再报？',
      slots: { days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分批补录并如实报缺口：抽两人按新国标补录，先报已有字段并附缺失说明和补录承诺时限，不等不拖" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中补齐字段后整表上报：集中两天突击补录三类字段，整表按时上报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请信用数据报送延期：附缺失字段和补录量，请省厅审定阶段报送口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "冒用旧口径当新标准：明知字段缺失仍称已按要求完成报送" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
