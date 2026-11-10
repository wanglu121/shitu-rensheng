/* ============================================================================
 * L5-content/lines/commerce-more.js —— 商务线补充（薄条线加卡 6 张）
 * ----------------------------------------------------------------------------
 * 原文件 commerce.js 8 张打底；本文件只 addTemplates，不再 defineLine。
 * 题材错开原库：原库写过直播间投诉、消费券重复核销、社零入库、外资落地
 * 投诉、商超消防、展会名单、促消费资金分配、外贸纾困；本批写——
 * 预付卡商家跑路、成品油零售许可初审、便民店考核数、夜市集聚区口径、
 * 促消费券平台注水追责、储备肉承储企业空库。
 * 6 张：C×3（C1/C4/C7）、D×2（D2/D6）、E×1（E5）。id 从 .e 起排。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：预付卡纠纷归并摸底）--- */
    {
      id: 'commerce.C1.e', affair: 'clerical', line: 'commerce', phase: 1, roles: ['C'], size: 0.5,
      cluster: 'commerce_soe',
      source: 'bureau', urgency: 2, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '理发店卡卖完人就没了，大婶堵在商场门口',
      body: '{place}那家理发店上周停了业，卖出去的卡退不了钱，十几个大婶蹲在商场门口要说法。市场监管说单用途会员卡归商务管，把件转了过来。老板电话里说去省里谈转让，{days}内要一份情况说明，落款是你的名字。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把会员卡、金额和商家登记信息归并成台账，向市场监管调流水，请商场留存设备与租赁合同，报分管并同步移送线索' },
        { tier: 'good', mods: {}, text: '先登记大婶们的诉求和金额，催老板限期回来处理退费或转卡，写一份情况说明' },
        { tier: 'pass', mods: {}, text: '回一句「已转办」，把件归档，等老板自己出现' },
        { tier: 'poor', mods: {}, text: '让大婶们去法院起诉，预付卡的案子本来就管不了' }
      ]
    },

    /* --- C4 审批执行（科员：许可初审签不签）--- */
    {
      id: 'commerce.C4.f', affair: 'clerical', line: 'commerce', phase: 4, roles: ['C'], size: 0.5,
      cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '加油站盖了一半，等你出初审章',
      body: '{person}到窗口申请成品油零售经营许可初审，规划确认还没下来，现场的基坑已经挖开。他说周边县都是先发后补，只要你先签，{days}内肯定把补齐的材料送来。材料薄薄一沓，全摊在你桌上。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '不签，把缺项逐条开列书面告知，讲清先出规划确认再动工，同时把初审口径报分管统一' },
        { tier: 'good', mods: {}, text: '收件不出件，给一份一次性补正清单，材料齐了再走流程' },
        { tier: 'pass', mods: {}, text: '让他写份承诺书，先签了，材料回头补' },
        { tier: 'poor', mods: {}, text: '让他把村里的担保函附进材料，签了，出了问题有承诺书顶着' }
      ]
    },

    /* --- C7 结果回写（科员：考核数要签字）--- */
    {
      id: 'commerce.C7.g', affair: 'executive', line: 'commerce', phase: 7, roles: ['C'], size: 0.5,
      cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '考核要报新增门店数，街道把搬迁的算成新增',
      body: '县域商业建设行动迎检，要报全年新增便民门店数。你核对{place}报的清单，「新增六家」里四家是换了地方搬迁、一家是老店换招牌，还有两家根本没开业。主任说先报大的，检查组不至于挨家看。{days}内报市里，表上签字栏是你的。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按验收标准逐家过，符合的据实报，搬迁换牌的单独列表附说明，一起报上去' },
        { tier: 'good', mods: {}, text: '符合标准的报数，拿不准的标注待核查，附上判定依据' },
        { tier: 'pass', mods: {}, text: '按主任口径报，后面附一句「以现场核查为准」' },
        { tier: 'poor', mods: {}, text: '让街道把招牌重做一遍再拍张照，搬迁的也算新增，先把数做漂亮' }
      ]
    },

    /* --- D2 前置把关（分管：夜市集聚区的口径）--- */
    {
      id: 'commerce.D2.h', affair: 'supervisory', line: 'commerce', phase: 2, roles: ['D'], size: 1.0,
      cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '夜市申请压在手里，底下的居民说睡不着',
      body: '有公司申请在{place}老厂区办夜市，规划写的是摆到凌晨两点，摊位四十多个。街道和居民的意见都到了：油烟、噪音、垃圾、用电找谁管没人说得清。{dept}让你拿个牵头方案，会前定不下来大家都难看。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '定限时经营和噪声、垃圾的标准，运营方签承诺，街道和部门按职责分头管，先试营业两个月再评估' },
        { tier: 'good', mods: {}, text: '限定区域和打烊时间，街道派人巡查，出了问题约谈运营方' },
        { tier: 'pass', mods: {}, text: '组织几家部门联合会审，多数没意见就批' },
        { tier: 'poor', mods: {}, text: '照抄外地夜市材料先批了，投诉来了再说' }
      ]
    },

    /* --- D6 监督问责（分管：平台注水怎么处理）--- */
    {
      id: 'commerce.D6.i', affair: 'executive', line: 'commerce', phase: 6, roles: ['D'], size: 1.0,
      cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '促消费券平台注水三成，承建商是同事介绍的',
      body: '比对发现上一批促消费活动的承建平台虚报领券和核销数据，涉及金额{money}。这家是{dept}一位同事牵线的，平台经理说「行规，冲量的」，问能不能先把款结了再补数据。核查报告要签处理意见，签的是你。',
      slots: { money: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '冻结未付款，委托第三方审计核真实核销量，按核实数结算，虚假部分按合同追违约责任并报备' },
        { tier: 'good', mods: {}, text: '按剔除后的真实数额结算，尾款暂停，平台整改到位前不签新合同' },
        { tier: 'pass', mods: {}, text: '让平台出一份整改说明，处理意见写「责令限期整改」' },
        { tier: 'poor', mods: {}, text: '先把本期结了别耽误考核，让平台自己把数悄悄改回来' }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：储备承储的处置）--- */
    {
      id: 'commerce.E5.j', affair: 'supervisory', line: 'commerce', phase: 5, roles: ['E'], size: 1.0,
      cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '储备肉账上有货，库里只有三扇猪',
      body: '市里要来查冻猪肉储备，{place}承储企业的台账做得整整齐齐。你先去冷库看了一眼，实际储量不到台账一半，负责人说{money}补贴已经拨过去了，钱挪去周转了。下个月还要轮换投放，账和库必须对得上。',
      slots: { place: { kind: 'place' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '追回差额并停付后续补贴，入库数量装监控留痕按日可查，限期仍补足不了的解除协议、换企业并通报' },
        { tier: 'good', mods: {}, text: '责令一周内补足到台账数，补贴暂停拨付，补足后你带人复核' },
        { tier: 'pass', mods: {}, text: '让企业写保证书，欠的从下期补贴里扣' },
        { tier: 'poor', mods: {}, text: '台账上改成「轮换在途」，先应付过检查再补库' }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
