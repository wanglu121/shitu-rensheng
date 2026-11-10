/* ============================================================================
 * L5-content/lines/justice-more.js —— 司法线（司法行政机关口）补写 6 张
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'justice'。
 * 与原 justice.js / spec-gap 的既有卡错开题材：矫正人口信息核对、法律援助
 * 受理、普法依法治理验收、矛盾纠纷联合调解、监外交付衔接、公证收费规范。
 * 本线味道不变：管的是别人手里的权，法条在手里、人情在门外。
 * 注意：是司法局（普法/矫正/法援/公证鉴定/调解），不是法院检察院。
 * 变体字母按「格」续排（含 spec-gap 占用的格）：
 *   C1 已有 a/b→c；C4 已有 a→b；C7 已有 a→b；
 *   D1 无→a；D5 无→a；E3 无→a。
 * 6 张：C×3（C1/C4/C7）、D×2（D1/D5）、E×1（E3）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：矫正底数核对）--- */
    {
      id: 'justice.C1.c', affair: 'clerical', line: 'justice', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '矫正底册要与人口信息核对，有人两年没来报到',
      body: '上级要求把在册社区矫正人员与人口信息库逐一核对。{place}的报到记录里，有个人两年没露面，档案却标着「正常」。科里让你{days}内把底数核清，漏管的事先别声张。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐人比对户籍、住宿、出行信息，联系办案机关核查交付手续，疑似脱管的按程序报批查找' },
        { tier: 'good', mods: {}, text: '先核明显对不上的几个，约见人，情况成文报科' },
        { tier: 'pass', mods: {}, text: '按在册名单出个汇总表报上去' },
        { tier: 'poor', mods: {}, text: '把两年没来的从名册里挪到「其他」，报表就齐了' }
      ]
    },

    /* --- C4 审批执行（科员：法律援助受理）--- */
    {
      id: 'justice.C4.b', affair: 'service', line: 'justice', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '工伤农民工求法律援助，证明材料凑不齐',
      body: '一个在{place}工地摔伤的老人来申请法律援助，没合同，工资是包工头微信转的，时效只剩{days}。法援中心按规矩要经济困难证明加劳动关系证据，他两样都凑不齐。他儿子说办不了就去网上问。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '依规定对农民工工伤免交经济困难证明，指导收集转账和考勤记录，当日受理并指派律师' },
        { tier: 'good', mods: {}, text: '先登记受理，一次性开补证清单，帮他把材料凑起来' },
        { tier: 'pass', mods: {}, text: '让他补齐材料再来，窗口不空着' },
        { tier: 'poor', mods: {}, text: '推荐他找媒体，说我们管不了' }
      ]
    },

    /* --- C7 结果回写（科员：普法验收台账）--- */
    {
      id: 'justice.C7.b', affair: 'executive', line: 'justice', phase: 7, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '普法考试参考率全是百分之百，卷子却没拆封',
      body: '年度普法依法治理验收前汇总，各乡镇报的参考率清一色百分之百。抽查发现{place}的试卷根本没拆封。验收{days}后要现场查台账，报表上那栏还空着。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实剔除虚假数据，附抽查记录和补考安排上报，把参考率的统计口径一并说明' },
        { tier: 'good', mods: {}, text: '要求补考后重新汇总，虚假数据备注说明' },
        { tier: 'pass', mods: {}, text: '按下面报的数汇总上报' },
        { tier: 'poor', mods: {}, text: '替他们拆封把答题卡涂满，凑齐台账' }
      ]
    },

    /* --- D1 动议酝酿（分管副职：矛盾纠纷联合调解）--- */
    {
      id: 'justice.D1.a', affair: 'service', line: 'justice', phase: 1, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '地界纠纷动了手，三家人扬言要见血',
      body: '{place}三户因排水沟地界动了手，两家住院。派出所按治安案子办，村里担心民转刑。当事人放话：处理不公就往上闹。{days}内要定由谁牵头、怎么调。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '启动矛盾纠纷联合调解，派出所与法庭同步介入，调解协议当场申请司法确认，全程留痕' },
        { tier: 'good', mods: {}, text: '组织司法所牵头调解，治安案照办，谈不拢引导诉讼' },
        { tier: 'pass', mods: {}, text: '让村里先劝，别出人命就行' },
        { tier: 'poor', mods: {}, text: '先各拘几天的压住火气，其他以后再说' }
      ]
    },

    /* --- E3 协调推进（常务副职：交付衔接）--- */
    {
      id: 'justice.E3.a', affair: 'executive', line: 'justice', phase: 3, roles: ['E'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '判了缓刑的人，交付手续半年没走到司法局',
      body: '{place}一名被判缓刑的人，判决书下来{days}了，交付执行手续没到司法局，人没人管。法院说法警送了、邮寄无回执，决定书签名那栏是空的。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '牵头开联席会逐案核交付，建立送达签收联单和定期核对台账，明确超期提醒责任，本案先落人头接管' },
        { tier: 'good', mods: {}, text: '先派人把该人接进矫正程序，手续补办，联单的事下次会再定' },
        { tier: 'pass', mods: {}, text: '各发一份函提示，案件照旧流转' },
        { tier: 'poor', mods: {}, text: '说手续不归我们卡，人不来报到就算脱管' }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：公证收费规范）--- */
    {
      id: 'justice.D5.a', affair: 'supervisory', line: 'justice', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '同一样公证，两家公证处收的钱差一倍',
      body: '专项整治前摸底：同一类公证事项，{person}所在的公证处按指导价收，另一处翻倍还加收「加急费」。投诉攒了几件，两家都说不算违规。上级要{days}内报整治情况，方案等你定口径。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '统一并公示收费目录清单，超标清退，纳入公证年度考核' },
        { tier: 'good', mods: {}, text: '责令加价的所清退退费，约谈负责人，暂不公开' },
        { tier: 'pass', mods: {}, text: '提醒两家按指导价收，不立案' },
        { tier: 'poor', mods: {}, text: '市场调节价，收多收少都别管' }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
