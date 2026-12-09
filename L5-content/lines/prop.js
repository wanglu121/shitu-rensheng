/* ============================================================================
 * L5-content/lines/prop.js —— 条线「宣传部」（委员会工作部门，核心档）
 * ----------------------------------------------------------------------------
 * 依据 P0315：理论武装、新闻舆论与发布、网络内容治理、内外宣传、
 *   意识形态与精神文明；主办典型——重大舆情应对、重大主题宣传、
 *   新闻发布、涉意识形态与精神文明创建事件。
 *
 * 本线的味道：「说什么、什么时候说、谁来说」——三句话决定一切。
 *   ① 手上一份稿子、一个口径，就能定一件事的走向
 *   ② 怕的不是出事，是出事时没人先说那一句
 *   ③ 活都是软的：牌子、横幅、活动、台账，检查一来全成了硬指标
 *
 * 8 张：C 3 / D 2 / M 2 / E 1。口径：模板不写数值，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'prop',
    name: '宣传部',
    tier: '核心',
    depts: ['宣传部'],
    clusters: ['culture', 'office_affairs', 'statistics'],
    note: '宣传口：舆情应对、主题宣传、新闻发布、意识形态与精神文明创建；本线定口径、出稿子、抓阵地，不代替业务部门定事实'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：先摸清是不是本地的事）--- */
    {
      id: 'prop.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '网上一段短视频传开，得先弄清是不是本地',
      body: '群里传开一段短视频，说农贸市场有人动手，配文写着「没人管」。视频只有十几秒，看不出前因后果。值班室让你先摸清这是不是本地的事。 租户那边说{days}内必须修好。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核市场与报警记录确认事实：按画面里的招牌和口音找到市场，向属地核实当天有没有报警，结果一并报值班室；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟联系街道并保存视频再核：先联系属地街道问情况，同时把视频存证，核实了再说；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报疑似事件请求属地核查：先按「疑似」报上去，注明正在核实；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住视频线索等闹大才管：先不管，等闹大了自然有人来问" }
      ]
    },

    /* --- C4 审批执行（科员：稿子定稿这最后一关）--- */
    {
      id: 'prop.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '发布会稿子要定稿，两个数对不上',
      body: '明天上午开发布会，发布稿还差最后一版。业务科室给的数和上周报上去的不一致，主持人问到底按哪个口径说，稿子还压在印刷那边。 租户那边说{days}内必须修好。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟追数源并更正稿与上报口径：把两个数追到源头，确认哪个是终数，改稿时同步更正上报数据并说明原因；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核定趋势后暂缓发布争议数：仅用有证据支持的定性描述，不用明显下降遮差异；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交发布数据争议复核：已核信息照发，未核数字待审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "并列矛盾数推记者自行判断：两个数都写上，让记者自己判断" }
      ]
    },

    /* --- C7 结果回写（科员：台账与痕迹）--- */
    {
      id: 'prop.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 2, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '意识形态考核台账，缺的痕迹补不齐',
      body: '年底考核要交台账，理论学习、阵地管理、舆情处置各要一套痕迹。翻下来，有几次学习只有签到表没有记录，照片也找不着了。 租户那边说{days}内必须修好。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补真实记录并说明缺证：按实际开展的场次补记记录，缺照片的附情况说明，不虚构，补不上的如实列出；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟据现有原件分批补登说明：能补的补上，补不了的统一写一份说明，随台账一起报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交台账缺项整改审议：如实列缺场次和照片，不改旧台账凑数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "复印他单位台账冒充本单位：把别家单位的台账借来复印，换个封面" }
      ]
    },

    /* --- D2 前置把关（分管副职：把任务派下去）--- */
    {
      id: 'prop.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'culture',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '重大主题宣传，各部门任务怎么派',
      body: '上级部署一轮重大主题宣传，要求有声势、有亮点、可量化。宣传口要出总方案，把各部门的任务排进去，还得定考核办法，几家已经在推。 租户那边说{days}内必须修好。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按职责拆实效任务并报审：按各部门职责拆任务，只留能落地、可核查的几项，考核看实效不看篇数，报上级审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按上级框架保宣传口重点任务：按上级框架排任务，重点写清宣传口自己承担的部分" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交部门任务分工会审：附各家资源和职责，按审定下达计划" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把任务全部揽来再逼部门出人：无视职责分工和能力，只求方案声势" }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：迎检前的资源摆布）--- */
    {
      id: 'prop.D5.a', affair: 'clerical', phase: 5, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '精神文明检查要来，点位短板一堆',
      body: '检查组下周到，要看文明村镇、志愿服务站和公益广告。踩点下来，几处点位牌子旧了，活动记录断档，还有公益广告被商铺遮住。 租户那边说{days}内必须修好。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按实补硬件记录并清遮挡：按检查清单逐项补：牌子换新、记录按实际补齐、遮挡的当场协调商户整改，一并报进度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中改硬伤其余如实说明：先把硬伤处理掉，记录能补的补，补不了的写说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交点位整改责任审议：清单依法转属地，待核后报完成" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "临时换点掩盖已知短板：临时把检查点位换到条件好的那几个" }
      ]
    },

    /* --- M3 决策拍板（正职：舆情当前定口径）--- */
    {
      id: 'prop.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'culture',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '舆情在发酵，班子会上口径定不下来',
      body: '一件事在网上被反复转发，几家媒体已经来问。有人主张马上回应，有人主张等调查清楚再说。会上争得厉害，对外口径一直没定。 租户那边说{days}内必须修好。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "定事实性首回应并跟进核查结论：先定「已关注、正在核」的第一回应，同步把事实核清，第二次发布给结论，谁发布谁签字" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "简短发调查进度按节点更新：先发一个简短回应，说明已成立调查组，后续按节点发" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交回应口径会审：确认发布责任和事实边界，已核信息依审批公开" },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "编说法把责任推给基层：找个说法把责任推给下面，先把声势压下去" }
      ]
    },

    /* --- M6 监督问责（正职：宣传事故倒查）--- */
    {
      id: 'prop.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '横幅表述出了错，照片已经上网',
      body: '一条横幅上的表述出了错，被人拍了照传上网。事情不大，但性质敏感。上级要问：谁拟的、谁审的、谁挂的，打算怎么处理。 租户那边说{days}内必须修好。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "撤错横幅并分环节核责整改：当天撤下横幅，查清拟稿、审核、悬挂三个环节，按责任分档处理，整改措施一并报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "更换横幅后专项核审核责任：先撤下换掉，把审核环节的责任说清，处理意见报上级" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交错误形成链条专项审查：已撤除据实报告，处理意见待审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未经核查归责广告公司：说是广告公司印错的，把责任推出去" }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：值守这个人力的盘子）--- */
    {
      id: 'prop.E5.a', affair: 'service', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '节假日舆情值守，排班排不下去',
      body: '节假日舆情要全天候值守，值班表排下来，几个科室都说人手不够。真出了事，第一时间没人发现，板子还是打在宣传口身上。 租户那边说{days}内必须修好。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, decide: 'accomplish', text: "按风险分级值守并落实双人关键班：按舆情等级定值守档次，核心时段双人值守，其余时段电话待命，值班表报班子并公布" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "宣传口轮值并设他口联络员：宣传口自己先顶上，其余科室轮值，明确发现即报的流程" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交节假日值守方案班子审议：依现有安排保障接报，增援资源待审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂值班名单实际无人守：排个名单挂在墙上，实际没人值守，出事再说" }
      ]
    }

  ], 'prop');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
