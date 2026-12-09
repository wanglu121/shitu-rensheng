/* ============================================================================
 * L5-content/lines/culture.js —— 条线「文化和旅游」（含广电、体育）
 * ----------------------------------------------------------------------------
 * 依据 P0313：文化旅游体育广电口承担景区客流与旅游秩序、文物保护、乡村
 * 旅游带动、演出票务与广播电视管理，属「重要」档（节假日一忙就出事）。
 *
 * 本线的味道：节前忙到脚不沾地，节后一堆投诉和通报。管的是热闹场面里的安全，
 * 求的是淡季里的流量；文物在土里，票务在网上，出了事都来找文旅局。
 * 八张覆盖：C1 乡村旅游申报摸底／C4 票务投诉／C7 文物巡查记录／
 * D2 最大承载量核定／D5 旅游市场整治／M3 修缮资金协调／
 * M6 文物事故问责／E5 节前安全检查。
 * 口径：正文不写具体数值，金额用 {amount}，时段用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'culture',
    name: '文化和旅游',
    tier: '重要',
    depts: ['文化和旅游局', '文旅局', '广播电视局', '体育局'],
    clusters: ['culture', 'urban', 'office_affairs'],
    note: '文旅体广口：景区客流安全、旅游市场整治、文物保护事故、乡村旅游、演艺票务，节假日一忙就出纰漏'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：乡村旅游申报摸底）--- */
    {
      id: 'culture.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '乡村旅游示范点报上来一片，实地没去过几个',
      body: '上级要报一批示范点，各村镇都报了名，材料写得花团锦簇。离截止只剩{days}，名单要签字上报了。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核验硬条件后据实推荐：按统一标准核停车、厕所和接待条件，现场证据不足的注明待核，不把抽样结果当全部达标；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟缩小首批推荐范围：只报{days}内能实地核验的示范点，其余留下一批，牺牲覆盖面换取可信名单；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交待核名单请示：汇总申报材料和缺少的现场证据，请负责人确定是否暂缓推荐；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按材料漂亮程度徇情推荐：不核硬条件，把熟悉单位的包装材料直接写为达标" }
      ]
    },

    /* --- C4 审批执行（科员：票务投诉）--- */
    {
      id: 'culture.C4.a', affair: 'supervisory', phase: 4, roles: ['C'], size: 1, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '演出退票投诉堆了十几件，主办方是本地的',
      body: '一场演出临时改期，观众要求退票，平台说要扣手续费。投诉打到局里，主办方是本地纳税大户，电话已经打过来。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核实并推动退费：逐件查合同、变更原因和收费依据，对不合理扣费依法协调或移送处理，书面答复投诉人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟组织统一退改调解：集中约谈主办方争取自愿全额退款，争议件保留法定渠道，以快速和解换取不先定处罚；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟转交合同争议审查：收集票据与平台规则，交有权部门依法处理，告知投诉人进度和救济渠道；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "替主办方编造不退规则：无视改期与合同依据，统一告诉观众售出不退以包庇大户" }
      ]
    },

    /* --- C7 总结评估（科员：文物巡查记录）--- */
    {
      id: 'culture.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文物巡查表上每次都「未见异常」',
      body: '季度巡查表填了几年，结论一栏全是「正常」。这次去，发现偏殿的瓦掉了半片，记录里从没写过维修。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实记录损毁并申请抢修：如实记录损毁情况并上报，申请抢修，同时把巡查表改成逐项填写带照片；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟设置隔离与日常防护：记录落瓦后安排安全防护，修缮分步申报，接受本体修复等待资金；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报损毁待抢修审批：附照片和巡查缺项，请文保负责人确定工程方案，获审定前不擅动本体；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "继续填正常掩盖失察：隐去偏殿损毁和既往漏报，等下一次检查再说" }
      ]
    },

    /* --- D2 调研论证（分管副职：最大承载量核定）--- */
    {
      id: 'culture.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'culture',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '景区最大承载量要重核，报小的怕伤客流',
      body: '按新要求重新核定承载量，测算下来比现在低一截。景区说一压就影响营收，应急疏散又确实没有把握。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法重核并分时分流：按核定规范重算并组织专家论证，同步做分时预约和单向游线，压量不等于压营收" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按安全量限流试运行：先落实核定上限，调整分时预约与游线，评估后依法申请复核，接受旺季接待量下降" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交专家论证待审定：报承载测算与疏散风险，待有权机构审定新上限后更新公告" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抬高承载量迎合营收：明知疏散能力不足仍按景区要求虚报上限" }
      ]
    },

    /* --- D5 监督检查（分管副职：旅游市场整治）--- */
    {
      id: 'culture.D5.a', affair: 'service', phase: 5, roles: ['D'], size: 1, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '联合检查抓到无证导游，旅行社当场翻脸',
      body: '旅游旺季联合检查，在景区门口查到一名带团无证讲解的人。旅行社说人是临时帮忙的，转身就说要找关系反映。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "固定证据并依法查处：固定现场证据依法处理，把该社近期团队台账一并调阅，纳入专项整治名单" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开处理导游与旅行社：对无证行为依法办理，旅行社责任另核证据，以分案取证换取准确归责" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交无证线索法制审查：登记身份与现场证据，按程序立案审核，不自行承诺免罚" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借旺季为无证带团放水：不固定证据不依法处理，让旅行社继续使用无证人员" }
      ]
    },

    /* --- E5 监督检查（常务副职：节前安全检查）--- */
    {
      id: 'culture.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '节前检查发现索道检验过期，票已经卖出去了',
      body: '离假期只剩{days}，景区索道检验合格证过期，票务平台却照常预售。景区说停运一天损失{amount}，让你通融。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "停运退票并组织替代服务：立即停运并公告退票，协调检验机构加急，督促景区改步行线路并做好分流指引" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "停运后保留其他游线：暂停索道并依法退改相关票，步行区域继续开放，接受景区收入下降和游客分流成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请联合检验处置：立即停止使用过期索道，将证件与预售情况报有权部门，待检验合格再恢复" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "默许过期索道继续运行：以假期营收为由放行未检设备，只要求景区别出新闻" }
      ]
    },

    /* --- M3 协调会商（正职：修缮资金协调）--- */
    {
      id: 'culture.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'cross', urgency: 0, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文物本体开裂要抢修，钱的口子谁也不认',
      body: '一处市级文保单位梁架开裂，专家说再拖就有险情。修缮要{amount}，财政说要项目库，街道说要你牵头，会开成了问谁出钱。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "应急支护并落实修缮责任：先做应急支护保住本体，同时按项目程序报抢修方案，把责任分工写进纪要，同步报请上级支持" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分段立项修复：依法先保危险梁架，其他修缮分批申请，接受整体复原较慢以降低当期支出" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请抢修经费会审：提交专家险情意见与{amount}预算，申请财政和属地明确承担比例" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "强推街道垫资并甩责：不落实合法资金渠道就把全部责任压给街道，垫不出钱便放任险情" }
      ]
    },

    /* --- M6 处置问责（正职：文物事故）--- */
    {
      id: 'culture.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '施工挖断了文物本体，通报稿要不要写实',
      body: '一处古建旁施工，把台基挖断了一截，施工方说图纸上没标。上级要处置报告，有人建议写成「轻微擦碰」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报告损毁并依法追责：如实报告损毁范围和责任，责令停工、组织修复，对监管失职一并追责" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开抢修与责任认定：先停工保护、核定修复方案，责任交有权部门按程序查明，接受追责通报较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送损毁证据待认定：附现场原貌与施工资料，申请专业鉴定和责任审查，不自行把损毁降格" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "将损毁写成轻微擦碰：隐去台基挖断事实，修复后拍照冒充原状" }
      ]
    }

  ], 'culture');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
