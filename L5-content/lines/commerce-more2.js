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
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "按职权分办预付卡纠纷与违法线索：牵头定管辖口径：备案瑕疵归商务、无证经营与价格欺诈归市监、涉刑线索即时移公安，联合接访并公告受理渠道" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "联合登记债权并优先协调可追回款项：备案、消费争议和涉刑线索分别办理，以分轨进度换取会员获得统一接待渠道" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请上级明确交叉管辖：登记会员证据并依法转送，未定前不替其他机关定性处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "仅发消费提示掩盖处置空缺：不登记债权、不移送跑路线索，将问题推回会员" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法查处涉事摊位并联合复测全场：按违法事实和裁量标准处理，设置公平秤并公布核查结果" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中查处三家已证实摊位：其他摊位依法抽检和限期自查，以较少全量检查换取旺季监管优先锁定明确风险" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送计量违法线索提请有权核查：保存视频与摊位信息，处罚由市场监管依法决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇情为摊主遮掩违法：不按裁量依据处理，用敷衍回应压下短斤少两事实" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联合有权计量部门随机复测并依法公开结果：安排暗访随机复测两家并封样送检，抽检记录和结果全部公开，回应「打招呼」质疑" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排专项突击复测先回应两站：已有公开记录按规则提供，其他记录审查后再公布，以分次反馈换取快速核清集中投诉" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按信息公开程序受理抽检记录申请：转有权计量部门核查，记录范围和复测结论待依法确定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拿有效证书敷衍计量投诉：拒绝复测和查询，掩盖可能的实际流量偏差" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
