/* ============================================================================
 * L5-content/lines/audit-more2.js —— 审计线补写 4 张（people/cross 缺口 + P 格补零）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'audit'。
 * 缺口依据 _dev/linecensus.js：audit 18 条 own13/ppl1/crs3，P 格=0。
 * 本批：P3×1（人大听取报告，补 P 格零）、E3×1、M6×1（cross 移送对接）、
 *       D6×1（people 追缴求情）。
 * 本线味道：你在别人的账里找问题，别人在你的报告里找措辞；
 *   移送出去的线索像风筝，线在不在你手上，要看对面拉不拉。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- E3 跨部门协调（E：移送对接）--- */
    {
      id: 'audit.E3.b', affair: 'executive', line: 'audit', phase: 3, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '移送出去的线索被退回，两家都说证据够不上',
      body: '上年移送到检察的一批线索，退回来要求补正；同期转公安的几件，办案单位说审计取证的证据标准跟刑事立案对不上。两家的复函都到了，口径互相矛盾，都要你先拿个意见。{dept}那头催着要销号。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按接收机关标准补证后重新移送：把两家的退回理由逐条列开，约检察、公安、法制三方面谈一次，按刑事标准补齐证据清单再重新移送" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分渠道补正线索：检察线按其清单补齐，公安线商请提前介入，以分批移送换取各类证据符合对应要求" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请法制与接收机关会商证据冲突：附两份复函，口径未定前暂缓重复移送" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "甩掉退回线索的补证责任：只归档复函，谎称司法机关自行处理即可" }
      ]
    },

    /* --- M6 处置问责（M：部门协作口径）--- */
    {
      id: 'audit.M6.b', affair: 'executive', line: 'audit', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '纪检监察建议书发到，要审计组配合补证据',
      body: '纪委根据审计成果对{dept}原负责人立案，案件室发来协助函：原始凭证、经手人证言、会议纪要都要审计组配合补齐，还点了名要你签字确认取证链条。审计组人手在下一个项目上，抽不回来。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按取证清单落实专人协助与真实确认：抽专人对接案件室，按取证清单逐项复核签字，链条断的如实说明，不替别人补签" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批移交关键凭证和证言：先提供已核档案，安排原经手人预约补证，以较晚交齐材料换取不完全中断在审项目" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "回函申请协调取证期限：如实列人员在审安排和缺证项目，待案件室确认后组织补证" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸协助补证责任：不报协调方案，让案件室自行凑取证链条" }
      ]
    },

    /* --- P3 审议部署（P：人大听取报告——补 P 格零）--- */
    {
      id: 'audit.P3.a', affair: 'executive', line: 'audit', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '人大要听审计工作报告，两笔整改不到位的写不写',
      body: '年度审计工作报告要上常委会。{amount}的两个问题当年就点了名，如今整改率还停在六成：一个是专项资金趴在二级单位账上，一个是工程项目超标准建设。起草组问你：如实写，还是措辞上模糊过去？人大那边已经有人打过招呼要追问。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报告未整改事项及督办路径：如实写明整改不到位的项目、金额和卡点，附下一步挂牌督办建议，当面向人大财经委说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用分项进度报告：两项目明确列卡点与责任，其余已完成事项分别呈报，以增加解释成本换取区分整改进展和未完成责任" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请报告审议机构复核披露口径：附两项目金额、整改证据和未完成情况，待审定后报会" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "从工作报告剔除未改项目：掩盖滞留资金和超标准建设，等待以后数字好看再报" }
      ]
    },

    /* --- D6 处置问责（D：追缴与人情）--- */
    {
      id: 'audit.D6.c', affair: 'service', line: 'audit', phase: 6, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'people', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '保障房审计查出三十二户虚报，住户轮番来求情',
      body: '对{dept}的保障房专项审计比对出了三十二户收入超标仍占房的，追缴通知刚发出，就有住户带着病历、失业证明上门，说一家老小就靠这套房；也有人在门口堵着，说别人比他收入更高怎么不查。{days}内要报处理进度。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一复核资格并依法纠正保障房问题：统一标准逐户复核，确有困难的转住房保障部门走调退程序，结果张榜公示，说情的一律登记" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按法定条件安排分期退缴与调退：困难户依规定申请救助，普通户依法处理，以较慢完成退缴换取合法照顾真实困难" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送住房保障部门依法认定资格和调退：保留审计证据，实体处置待主管部门决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇情搁置超标住户处置：不按统一标准处理，纵容违规占房" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
