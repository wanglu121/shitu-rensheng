/* ==========================================================================
 * L5-content/lines/org.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'org',
    name: '组织部',
    tier: '核心',
    depts: ['组织部'],
    clusters: ['office_affairs'],
    note: '管人的部门：考察、任免、编制、个人事项报告，一句话能定一个人的去向'
  });
  ST.content.addTemplates([
{
      id: 'org.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '换届前考察谈话，记录本上全是好话',
      body: '换届前要逐个谈话考察，谈完记录本上写的多半是「政治素质好、团结同志」，缺点一栏几乎空着。考察组明天碰头，部长要看真情况。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按考察要求补谈并真实写缺点：按考察要求重新谈一遍，缺点那栏硬着头皮写实，把群众反映集中的几条单列附上；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分层归类评价与重大问题：主文写适岗结论，重大问题另附供完整审议，不隐去；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交原谈话记录审查：缺点缺证部分标待补核，不统一填空泛评价；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄优点留缺点空白应付考察：把几个人的优点抄成一页，缺点栏留白，先把材料交上去" }
      ]
    },

    /* --- C4 审批执行（科员：具体办结、核验）--- */
    {
      id: 'org.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '招考资格复审，考生材料有疑点',
      body: '招考资格复审，一个考生报名表填的专业和毕业证上差两个字，本人说是学校改过名。复审窗口今天就关，后面还排着长长一串人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核学校更名与学信记录后审资格：当场核学校改名文件和学信网信息，一致就通过，把核验过程记进复审表；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟容缺受理待补学校真实证明：让考生补一份学校证明，先受理，注明补件期限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交专业名称争议复核：原表与毕业证差异一并报审，不替上级作未核通过；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未经核实直接判考生不合格：直接判不合格，理由写「专业不符」，让他明年再报" }
      ]
    },

    /* --- C5 要素与资金配置（科员：编制这个「要素」从手上过）--- */
    {
      id: 'org.C5.a', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '编制核查报实数，台账和系统对不上',
      body: '编制核查要报实数，可实名制系统里几个空编还挂着人，借调的在编不在岗。核实下来对不上，报错了要追责，还牵扯几个单位的面子。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟分类核编制岗位并解释差异：把空编、借调、在编不在岗分三类核实，逐单位对账，差异逐条说明后报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按系统数阶段报并列待核差异：先按系统数上报，另附一份差异说明，注明待核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交单位与系统差异专项认定：原始实报保留，不把自报数直接作为最终实数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抹平挂人空编造编制总数：把几个明显挂人的空编先抹平，让总数看着好看" }
      ]
    },

    /* --- D2 前置把关（分管副职：定方案、平各方）--- */
    {
      id: 'org.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一个业务骨干要动，三家单位都来要人',
      body: '一个业务骨干要往外调，几个单位都递了申请，理由都很硬；原单位不放人，说走了这一摊没人接。分管要你拿一个谁都挑不出毛病的方案。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按人岗匹配调配并定原岗接续：把几家的岗位需求摆到一起比，按人岗相适定去向，同时给原单位定接续办法" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中保障最紧缺业务单位：优先满足业务最吃紧的那家，其余说明理由，报部务会" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交多方岗位需求部务会审议：让几家自己商量，商量不成再定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按关系强弱决定干部去向：谁找的关系硬就给谁，先把人情还了" }
      ]
    },

    /* --- D6 监督问责（分管副职：抽查与处理）--- */
    {
      id: 'org.D6.a', affair: 'clerical', phase: 6, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '个人有关事项抽查，漏报的怎么定性',
      body: '抽查发现几个人漏报房产，家属经商办企业那栏也空着。有人说是忘了，有人说是理解偏差。上级要{days}内拿出处理意见，按情节分档。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核情节分类补报与依法处理：按报告规定逐项核对，属漏报的限期补报并说明原因，情节重的按规定处理报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限期补报并分批核情节：补报不替代严重瞒报处理，先提醒但保留正式处分审查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交漏报情节专项审查：保留本人解释和客观财产，不统一认作理解偏差" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "收窄样本隐去有问题干部：把抽查范围收窄，只报没问题的几个人" }
      ]
    },

    /* --- M3 决策拍板（正职：干部人事定人）--- */
    {
      id: 'org.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '部务会定干部，两个科室顶住了',
      body: '一个岗位两个人选，一个资历深、稳当，一个年轻、能干但有过一次失误。干部科倾向稳妥的，考察组倾向年轻的，会上一半对一半，等你定。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按适岗实绩与失误整改集体择人：让两人各摆近几年的实绩和失误整改情况，按岗位要求逐条打分，会上定人并说明理由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法设年轻干部试用考察安排：符合任用规则的才试岗，期限与评价条件写明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两人选重新酝酿审议：补充履职和整改材料，审定前依法维持现岗" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾两边人情无限空岗：安排临时兼任回避应有选任" }
      ]
    },

    /* --- M5 要素与资金配置（正职：编制总量这个大盘子）--- */
    {
      id: 'org.M5.a', affair: 'deliberative', phase: 5, roles: ['M'], size: 2.0, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '各单位都报增编，总量就这么大',
      body: '编委会要定今年的编制盘子，几个单位都报增编，理由都是任务加重。总量就这么多，砍谁都要有人找上门。分管把方案摆到你桌上，等你点头。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按基数任务测算编制并留机动：按各单位编制基数、实有人数和近三年任务量测算，留少量机动，方案连同依据上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "在总量内小调并保最急单位：按现有比例微调，最急的几家先保，其余说明下年考虑" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交增编需求与压减方案编委会审定：不足部分列缺口，不自行按折扣确定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "按打招呼先后多划编制：谁打招呼早给谁多划，剩下的按比例平摊" }
      ]
    },

    /* --- P2 前置把关（委员会正职：换届盘子先报上级）--- */
    {
      id: 'org.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '换届班子配备盘子，上级要先把关',
      body: '换届前要把班子配备的总体盘子报上级把关，谁进谁退牵扯到方方面面。有老同志托人带话，也有上面打过招呼的。上级要{days}内报初稿。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促按结构条件编多套配备方案：按结构要求排出几套方案，把每个位置的条件写清，报前先与几位老同志逐个谈" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按上级框架报一套实证方案：按上级口径先报一版，人选条件写实，留出调整余地" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交班子配备条件专项审查：附任用资格与争议，获把关意见后再定人选" },
{ tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "把关系人全部塞入换届班子：把打招呼的都安排进去，先稳住人心，剩下的以后再说" }
      ]
    }

  ], 'org');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
