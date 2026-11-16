/* ============================================================================
 * L5-content/lines/commerce-more2.js —— 商务/市监线补写 3 张（people/cross 缺口）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'commerce'。
 * 缺口依据 _dev/linecensus.js：commerce 14 条 ppl2/crs0，M6/P3 格=0。
 * 本批：P3×1（预付卡监管边界之争）、M6×1（计量作弊曝光）、D5×1（油品计量投诉）。
 * 本线味道：柜台内外都是生意，秤上差一两，口碑差一丈。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- P3 审议部署（P：预付卡监管边界）--- */
    {
      id: 'commerce.P3.a', affair: 'supervisory', line: 'commerce', phase: 3, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '健身连锁一夜关店，预付卡的钱两家都说不归自己管',
      body: '{dept}的连锁健身房闭店，办卡会员群统计涉案{amount}。商务说单用途卡的备案在 conosuo 这里、跑路执法在市场监管；市监说合同纠纷归消协调解、涉嫌诈骗该去公安——三个口子各回各的函，会员代表把横幅拉到了两家门口中间。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '牵头定管辖口径：备案瑕疵归商务、无证经营与价格欺诈归市监、涉刑线索即时移公安，联合接访并公告受理渠道' },
        { tier: 'good', mods: {}, text: '先联合接访登记债权，同步向公安咨询是否达到立案标准' },
        { tier: 'pass', mods: {}, text: '按首问负责把自己口子内的备案检查做完，其余引导走司法途径' },
        { tier: 'poor', mods: {}, text: '发个消费提示提醒大家谨慎办卡，别的等上级明确' }
      ]
    },

    /* --- M6 处置问责（M：计量作弊曝光）--- */
    {
      id: 'commerce.M6.a', affair: 'supervisory', line: 'commerce', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 2, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '市场电子秤作弊被短视频曝光，摊主要求给整改期',
      body: '博主暗访{place}农贸市场，拍到三家水产摊用「八两秤」，视频点赞过了十万。市里转来交办单要{days}内核处。摊位集中请愿：马上就是年货旺季，停业整顿一个月「一家犯错全市场陪葬」。消费者那边天天有人来问处理结果。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '涉事三摊依法顶格处理并全场突击复查，结果连同复秤台设置一并向社会公布，旺季不停检' },
        { tier: 'good', mods: {}, text: '三摊从严处罚、限期换检定合格秤，市场方约谈并加设公平秤' },
        { tier: 'pass', mods: {}, text: '处罚三家涉事摊位，其余口头警示，不扩大检查' },
        { tier: 'poor', mods: {}, text: '跟市场方打招呼罚款从轻，照顾年货旺季，先把舆情糊过去' }
      ]
    },

    /* --- D5 处置（D：油品计量投诉）--- */
    {
      id: 'commerce.D5.b', affair: 'service', line: 'commerce', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '车主协会投诉加油站缺斤短两，要求公开抽检记录',
      body: '车主协会反映{place}两家加油站加满一箱跑出的里程明显偏少，要求公开近半年计量抽检记录，还问「抽检是不是提前打了招呼」。两家站都是老站，检定证书都在有效期，协会说那就解释一下为什么投诉集中在这两家。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '安排暗访随机复测两家并封样送检，抽检记录和结果全部公开，回应「打招呼」质疑' },
        { tier: 'good', mods: {}, text: '突击复查两家加油机流量计，结果书面答复协会' },
        { tier: 'pass', mods: {}, text: '把有效期内的检定证书复印给协会，说明设备合法' },
        { tier: 'poor', mods: {}, text: '口头答复说设备都有证，投诉就是想施压，不用理' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
