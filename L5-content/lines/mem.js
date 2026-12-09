/* ============================================================================
 * L5-content/lines/mem.js —— 应急管理条线（P0303）
 * ----------------------------------------------------------------------------
 * 依据：P0303（安全生产综合监管与事故调查处理、防汛抗旱与森林草原防灭火
 *       的组织协调、应急救援队伍与物资储备、灾害风险普查与监测预警、
 *       减灾救灾综合协调）；deptprofiles ref=14。
 * 典型事件：重特大生产安全事故调查与问责、汛期险情指挥处置、应急预案演练
 *       与物资调拨、企业安全执法与停产整顿。
 *
 * 本线的味道：值班室的电话和雨情图。平时是台账、预案、演练照片，出事就是
 *   分秒和担责；水库超了汛限，泄不泄一次会定不下来；停产整顿的四张单子，
 *   企业拿订单来换，你敢不敢按标准签。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'mem',
    name: '应急管理',
    tier: '重要',
    depts: ['应急管理局', '应急局'],
    clusters: ['agri_water', 'urban', 'office_affairs'],
    note: '值班室里的分秒与担责：汛情险情、预案演练、物资调拨、事故调查问责，平时看台账，出事看签字'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：汛前排查）--- */
    {
      id: 'mem.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '汛前排查表发下去，报上来的都是正常',
      body: '各乡镇把排查表填回来，一水儿的无隐患。可{place}那段堤去年就渗过水，表上还是正常。上级要汇总上报，责任压在签字栏。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按历史险点实地复核再报：按去年的险情台账挑几个点位实地看一遍，查出问题的让乡镇重报并写整改措施，汇总时附复核情况；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟电话核重点再分批现场复验：先电话核一遍重点点位，要求乡镇对无隐患签字负责；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定乡镇自查复核范围：附原始无隐患表及历史渗水记录，存疑点如实标注；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改旧表年份冒充新排查：把去年的表改个年份报上去，省事" }
      ]
    },

    /* --- C4 审批执行（科员：值班接险情）--- */
    {
      id: 'mem.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '村里来人报险，说堤脚在冒水',
      body: '来了两个村民，说{place}的堤脚这几天一直冒浑水，村里没人管。值班表上今天该你守电话，专业队伍在别的乡镇抢险，一时调不回来。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报险并联动水利设置警戒：记录时间地点和现象，立即报带班领导和水利部门，让村里拉警戒留人看守，等技术人员到场；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟由乡镇查险并同步报告水利：先通知乡镇派人去看，情况报到值班群，同步联系水利部门；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请带班领导启动抢险程序：登记浑水情况并即时通报，依预案等调度指令；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推称只归水利拒绝报险：说这事不归我们管，让他们去水利局" }
      ]
    },

    /* --- C5 要素与资金配置（科员：物资调拨）--- */
    {
      id: 'mem.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '几个乡镇同时来要抽水泵，库里不够分',
      body: '储备库的抽水泵就那几台，三个乡镇都说自己最急。台账上还有一批在检修，什么时候能回来没人说得准。分错了，出了事就是你的责任。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按险情优先调拨并申请跨区补缺：按险情等级和受淹面积排序，先保正在出险的点位，缺口立即报上级申请跨区调拨，去向登记造册；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按紧急程度调现货并催检修：按先急后缓分下去，检修的那批催着回来，缺口报上级；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交三镇需求申请调拨审定：保留库存去向，获批准后按预案发放；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾关系乡镇私留抽水泵：先给关系好的乡镇留着，其余的说过几天有" }
      ]
    },

    /* --- D1 动议酝酿（分管副职：演练方案）--- */
    {
      id: 'mem.D1.a', affair: 'supervisory', phase: 1, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '演练方案又要演一遍，这回要不要动真格',
      body: '去年的演练按脚本走，队伍在指定位置等指令，观摩的领导说好。今年上级要求无脚本演练，几个乡镇一听就犯难，说真拉起来要出丑。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "开展无脚本演练并整改暴露问题：不预先通知时间和科目，只给情景框架，演练后按暴露的问题逐项整改，整改清单进下一年度计划" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "抽科目开展半无脚本试演：先搞一次半无脚本的，科目临时抽，暴露的问题不追责只整改" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审定无脚本演练计划：报训练风险和保障安排，获批后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "收凑照片冒充真实演练：让各乡镇自己报个演练情况，照片凑齐就行" }
      ]
    },

    /* --- D4 审批执行（分管副职：安全执法停产）--- */
    {
      id: 'mem.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '查出重大隐患，企业说订单压着停不起',
      body: '检查发现这家企业的储罐区和明火作业区挨得太近，按标准该停。老板拿出一沓订单，说停一天赔一天，还问能不能先整改一半继续开。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法停产并明确复验条件：按重大隐患判定标准下文责令停产，写明整改内容和复查条件，告知复产申请流程，不搞变通" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "隔离停涉事工序保留合规独立区域：核实区域互不影响，必要条件不符仍全停，复验后恢复" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交重大隐患处置程序审查：先按法定措施制止危险作业，待有权机关审定整改期限" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "允许危险工序边产边改：先口头提醒，让他边生产边改，别出事就行" }
      ]
    },

    /* --- M3 决策拍板（正职：汛期泄洪）--- */
    {
      id: 'mem.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '水库超了汛限，泄不泄洪会上定不下来',
      body: '上游来水还在涨，水库水位压着汛限。泄洪就要淹下游的养殖塘，不泄坝体有风险。乡镇说塘是几十户的命根子，水利说坝体安全第一。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按调度规程泄洪并组织转移补偿：按调度方案和雨情预报算泄量，提前通知下游转移并留足时间，泄洪与补偿同步启动，决定留痕" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依规小流量预泄动态观察：小流量预泄，边泄边观察，下游同步组织转移" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请有权机关下达泄洪指令：按上级调度指令执行，下游通知到乡镇" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住泄洪调度省补偿费：明知坝体风险上升仍拖延应有调度" }
      ]
    },

    /* --- M6 监督问责（正职：事故调查定责）--- */
    {
      id: 'mem.M6.a', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一起事故调查完结，责任划到谁头上',
      body: '事故原因查清了，是违章动火加上现场没人管。企业要罚，监管科室的检查记录却显示上个月刚去过、写了已整改。报告要定责任，几家都在活动。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按调查事实核企业与监管责任：按调查结论定企业和属地、监管的责任，检查记录与实际不符的一并核查，处理意见按程序报批后公布" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法罚企业并单线报监管处理：企业依法处罚，监管环节按履职不到位提出处理建议，报上级审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交事故责任报告会审：监管记录存疑部分依法复核，不提前排除责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "归责企业掩盖监管失职：把责任都归到企业违章操作上，监管的检查记录别翻" }
      ]
    },

    /* --- E7 结果回写（常务副职：年报数据）--- */
    {
      id: 'mem.E7.a', affair: 'service', phase: 7, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '事故统计年报要报，几个数对不上',
      body: '年报里的事故起数和执法台账差了几起，有的是乡镇没报，有的是报了没录入。上级要拿这个数考核，还要和去年比，分管让你先把账对平。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "三方对事故台账并依法补录：把乡镇上报、执法记录和事故系统三方核对，差异逐条说明原因，属漏报的补录并写明补录依据，再上报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按系统如实报数并披露漏项：以系统数据为准，差异项在备注里列清楚，漏报的通知乡镇限期补录" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请核定事故统计差异：原始起数全部保留，待审定后依规补正" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跨月合并事故掩盖真实起数：把多出来的那几起并到别的月份，让全年数字看起来平稳" }
      ]
    }

  ], 'mem');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
