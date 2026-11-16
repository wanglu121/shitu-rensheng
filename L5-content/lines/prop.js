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
        { tier: 'great', mods: {}, text: '按画面里的招牌和口音找到市场，向属地核实当天有没有报警，结果一并报值班室' },
        { tier: 'good', mods: {}, text: '先联系属地街道问情况，同时把视频存证，核实了再说' },
        { tier: 'pass', mods: {}, text: '先按「疑似」报上去，注明正在核实' },
        { tier: 'poor', mods: {}, text: '先不管，等闹大了自然有人来问' }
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
        { tier: 'great', mods: {}, text: '把两个数追到源头，确认哪个是终数，改稿时同步更正上报数据并说明原因' },
        { tier: 'good', mods: {}, text: '按业务科室最新口径改，稿子里不写具体数，用「明显下降」这类表述' },
        { tier: 'pass', mods: {}, text: '照上周报的数写，反正差得不多' },
        { tier: 'poor', mods: {}, text: '两个数都写上，让记者自己判断' }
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
        { tier: 'great', mods: {}, text: '按实际开展的场次补记记录，缺照片的附情况说明，不虚构，补不上的如实列出' },
        { tier: 'good', mods: {}, text: '能补的补上，补不了的统一写一份说明，随台账一起报' },
        { tier: 'pass', mods: {}, text: '照去年的台账改改日期和题目' },
        { tier: 'poor', mods: {}, text: '把别家单位的台账借来复印，换个封面' }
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
        { tier: 'great', mods: {}, text: '按各部门职责拆任务，只留能落地、可核查的几项，考核看实效不看篇数，报上级审定' },
        { tier: 'good', mods: {}, text: '按上级框架排任务，重点写清宣传口自己承担的部分' },
        { tier: 'pass', mods: {}, text: '把任务平均分下去，各单位自己报计划' },
        { tier: 'poor', mods: {}, text: '任务全揽在宣传口，让各部门配合出人就行' }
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
        { tier: 'great', mods: {}, text: '按检查清单逐项补：牌子换新、记录按实际补齐、遮挡的当场协调商户整改，一并报进度' },
        { tier: 'good', mods: {}, text: '先把硬伤处理掉，记录能补的补，补不了的写说明' },
        { tier: 'pass', mods: {}, text: '让属地自己去收拾，到时候陪着走一圈' },
        { tier: 'poor', mods: {}, text: '临时把检查点位换到条件好的那几个' }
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
        { tier: 'great', mods: {}, text: '先定「已关注、正在核」的第一回应，同步把事实核清，第二次发布给结论，谁发布谁签字' },
        { tier: 'good', mods: {}, text: '先发一个简短回应，说明已成立调查组，后续按节点发' },
        { tier: 'pass', mods: {}, text: '先不回应，让业务部门自己去解释' },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '找个说法把责任推给下面，先把声势压下去' }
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
        { tier: 'great', mods: {}, text: '当天撤下横幅，查清拟稿、审核、悬挂三个环节，按责任分档处理，整改措施一并报' },
        { tier: 'good', mods: {}, text: '先撤下换掉，把审核环节的责任说清，处理意见报上级' },
        { tier: 'pass', mods: {}, text: '把横幅换了，内部口头批评一下' },
        { tier: 'poor', mods: {}, text: '说是广告公司印错的，把责任推出去' }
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
        { tier: 'great', mods: {}, attr: { sub: 1 }, text: '按舆情等级定值守档次，核心时段双人值守，其余时段电话待命，值班表报班子并公布' },
        { tier: 'good', mods: {}, text: '宣传口自己先顶上，其余科室轮值，明确发现即报的流程' },
        { tier: 'pass', mods: {}, text: '照去年的排班表抄一遍，谁有事自己换班' },
        { tier: 'poor', mods: {}, text: '排个名单挂在墙上，实际没人值守，出事再说' }
      ]
    }

  ], 'prop');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
