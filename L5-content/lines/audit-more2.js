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
        { tier: 'great', mods: {}, text: '把两家的退回理由逐条列开，约检察、公安、法制三方面谈一次，按刑事标准补齐证据清单再重新移送' },
        { tier: 'good', mods: {}, text: '按检察的补正要求逐件补材料，公安那头先商请提前介入' },
        { tier: 'pass', mods: {}, text: '把补正清单转发原审计组，让他们按对面要求补，补成什么样算什么样' },
        { tier: 'poor', mods: {}, text: '复函归档，跟{dept}说线索已依法移送，后面是司法机关的事' }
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
        { tier: 'great', mods: {}, text: '抽专人对接案件室，按取证清单逐项复核签字，链条断的如实说明，不替别人补签' },
        { tier: 'good', mods: {}, text: '先把关键凭证和纪要复印移交，证言部分约原经手人分批补' },
        { tier: 'pass', mods: {}, text: '把现有档案整卷复印过去，让案件室自己挑' },
        { tier: 'poor', mods: {}, text: '回函说项目在身人手紧，让他们按已有材料办' }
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
        { tier: 'great', mods: {}, text: '如实写明整改不到位的项目、金额和卡点，附下一步挂牌督办建议，当面向人大财经委说明' },
        { tier: 'good', mods: {}, text: '写进报告但单列「持续推进整改」一节，把卡点和责任单位点出来' },
        { tier: 'pass', mods: {}, text: '报告只写总体整改率，两个项目并进「其他问题」一笔带过' },
        { tier: 'poor', mods: {}, text: '今年先把这两个剔出报告，等整改到位了下年再报' }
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
        { tier: 'great', mods: {}, text: '统一标准逐户复核，确有困难的转住房保障部门走调退程序，结果张榜公示，说情的一律登记' },
        { tier: 'good', mods: {}, text: '按收入线划宽限期补缴，特困户缓缴，处理口径报局里备案' },
        { tier: 'pass', mods: {}, text: '移交{dept}让他们按程序处理，审计只管把问题移出去' },
        { tier: 'poor', mods: {}, text: '来求情的先缓一缓，集中处理时这批放最后再说' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
