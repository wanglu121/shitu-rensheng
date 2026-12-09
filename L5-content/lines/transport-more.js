/* ============================================================================
 * L5-content/lines/transport-more.js —— 交通运输线 补写 6 张（薄条线加密）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'transport'。
 * 与原 transport.js / spec-gap 的既有卡错开题材：水毁路段认定、从业资格证
 * 考场、路长制名单、执法冲突现场、公交补贴核数、保通滞后追责。
 * 本线味道不变：路在脚下，责任在纸上；台账对不上，板子打在谁身上说不清。
 * 变体字母按「格」续排（含 spec-gap 占用的 C1.b / C4.b）：
 *   C1 已有 a/b→c；C4 已有 a/b→c；C7 无→a；
 *   D4 无→a；D5 无→a；M6 无→a。
 * 6 张：C×3（C1/C4/C7）、D×2（D4/D5）、M×1（M6）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：水毁损失核定口径）--- */
    {
      id: 'transport.C1.c', affair: 'executive', line: 'transport', phase: 1, roles: ['C'], size: 0.5, cluster: 'transport',
      source: 'bureau', urgency: 2, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '一场暴雨，各乡镇报的水毁路段翻了三倍',
      body: '暴雨过境，{place}几个乡镇连夜报水毁：塌方、冲基、漫水桥，损失加起来比常年全年还多。口径不一：有的把上年旧损也报进来了。上级等汇总核拨抢通资金，{days}内要拿出核定数。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清新旧水毁分项报损：按桩号逐段初核，新损旧损分列，附影像和里程记录，先保抢通再核定损；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核定交通中断路段：冲断交通的先核先抢通，其余限期补影像资料；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报初报损失待核清单：分别注明已核与未核金额，申请抢通安排，未核数不作正式核拨依据；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "夸大水毁损失骗取抢通资金：数字往大里报，抢通资金好要多一点" }
      ]
    },

    /* --- C4 审批执行（科员：从业资格考试现场）--- */
    {
      id: 'transport.C4.c', affair: 'executive', line: 'transport', phase: 4, roles: ['C'], size: 0.5, cluster: 'transport',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '从业资格考试，一个驾校的准确率扎眼地高',
      body: '道路运输从业人员资格考试机考，{place}一个驾校送来的考生正确率场场九成五，别家连六成都到不了。巡考反映有人下场后收「通讯费」。这一期还有{days}就轮到你监考。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟调查考试异常并上报查处：调考场录像和答题记录比对，锁定线索报分管并商驾校总校核查，涉事场次成绩暂缓发布；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟强化下场考试防作弊并同步调查：随机组卷、依法安检和加强监考，历史异常场次单独核查，降低新一轮风险；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟移交异常成绩和收费线索：保全录像及答题记录，报考试主管决定成绩核查、暂停发布及调查安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾驾校放任考试作弊：睁只眼闭只眼，驾校平时没少帮忙" }
      ]
    },

    /* --- C7 结果回写（科员：路长制台账回写）--- */
    {
      id: 'transport.C7.a', affair: 'clerical', line: 'transport', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '路长公示牌上的人，一半早调走了',
      body: '「四好农村路」验收要看路长制运行：{place}的公示牌还是两年前的名单，巡河路巡路记录一次没有，台账却要报「巡查常态化」。考核组{days}后入户核对公示牌。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟更新路长名单并如实建立巡查记录：逐路更新路长名单换牌，明确巡查频次和记录方式，台账从本期如实起记；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核定责任人再分段启动巡查：公布核实后的名单，优先巡查高风险路段，其余按计划启动，历史空白如实说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送路长制未运行问题：列明调离名单及缺失记录，申请责任调整和巡查安排审核；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄造巡查记录冒充常态养护：突击抄一个月的巡查记录，把台账填满" }
      ]
    },

    /* --- D4 审批执行（分管副职：执法冲突现场）--- */
    {
      id: 'transport.D4.a', affair: 'supervisory', line: 'transport', phase: 4, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '扣车扣出个跪地哭的老头，围观的都在拍',
      body: '执法队在{place}扣了一辆非法营运的面包车，开车的老头当场跪下哭诉靠这车拉菜养家，家属拦着执法车不让走，围观的人举着手机拍，视频已经传开。队长等你{days}内定：车还扣不扣、话怎么对外说。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法审查扣车并现场告知救济：把人先劝离现场、全程录像留证，依法该扣的照扣并一次性告知依据和救济渠道，情况当晚通报掌握主动" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用合法替代措施降低现场冲突：仅在法律允许且证据已固定时选择无需扣车的处置，继续调查并说明依据，不因哭诉免罚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请法制审核扣车条件：保全现场录像，核查营运证据及强制措施必要性，依法处置并告知当事人" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "扣车后推卸释法与现场责任：不说明依据和救济，让执法队离开，把合法性疑问全推给法制科" }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：公交补贴核数）--- */
    {
      id: 'transport.D5.a', affair: 'executive', line: 'transport', phase: 5, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '客运企业报的运营里程，比北斗记录多出一截',
      body: '{place}农村客运和公交的运营补贴要兑现，涉及{money}。企业自报里程和北斗定位算出来的对不上，差得多的正是几条冷线。企业说卫星有误差，财务天天来问几时拨付。',
      slots: { place: { kind: 'place' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "复核运营里程依法核付补贴：按北斗轨迹逐线复核，冷线抽两条随车实测，差额剔除，口径和结果书面告知企业" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拨付已核实里程对应补贴：先按北斗数拨付，差额部分要求企业举证" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交补贴差额审计复核：附北斗与企业记录，暂缓存疑金额，核定后按程序拨款" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放行存疑运营补贴照顾企业：先按企业报的全拨，回头再慢慢对" }
      ]
    },

    /* --- M6 监督问责（正职：保通滞后追责）--- */
    {
      id: 'transport.M6.a', affair: 'supervisory', line: 'transport', phase: 6, roles: ['M'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '一条省道断了两天，追责名单先送到你桌上',
      body: '省道{word}路段在{place}塌方，中断交通两天，社会车辆绕行上百公里，省市都在督办。养护说预警早报了、钱没批；执法队说管制是交警定的；应急物资说还在库里。问责名单摆到你面前，几个名字都是自己人。',
      slots: { word: { kind: 'word' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "还原审批时间线依法分责整改：按时间线还原报告、审批、管制各环节责任，该谁的板子谁挨，同步把物资前置和联动机制定下来" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "纠正物资与预警流程：保持完整责任调查，先把应急物资前置和报告链补齐，个人处理按调查结论分步落实" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交事故责任独立复核：保全预警、经费、管制及物资记录，交有权部门依法审查责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "定性天灾掩盖内部失职：定性为天灾，谁也不动，先把报告报上去" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
