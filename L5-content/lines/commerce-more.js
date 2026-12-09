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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实预付卡债权与商家责任后提出处置意见：把会员卡、金额和商家登记信息归并成台账，向市场监管调流水，请商场留存设备与租赁合同，报分管并同步移送线索；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开退费登记与违法线索处理：建议商场组织债权核对并协调退款，涉嫌违法另移送，以增加分渠道办理换取会员有明确受理路径；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请有权部门明确预付卡管辖：附卡额、登记信息和投诉材料，实体追偿待主管单位依法决定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用自行起诉打发预付卡投诉：不登记也不移送线索，将首问办理责任推给消费者" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退回缺少规划确认的许可初审：一次列明必需材料，报分管统一审核口径，补齐后依法办理；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟提供补正预约而暂不出许可：收下可核材料并约定齐备后加急流转，以延后许可换取企业不必反复排队；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟依规不予通过初审：书面告知缺少规划确认的依据和补件路径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "用担保函替代规划确认违规签审：绕过必需前置材料，让加油站继续施工" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按新增门店标准核验后据实报数：按验收标准逐家过，符合的据实报，搬迁换牌的单独列表附说明，一起报上去；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列新增与搬迁换牌门店：合格新增计入主表，存量更新另作附表，以不抬高新增成绩换取完整反映商业网点变化；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请业务口确认存疑门店认定：附开业和登记资料，未核明前不计新增；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "重拍招牌伪造新增门店：把搬迁、换牌与未开业店混入新增数" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "确定限时经营与环境责任的试营业方案：定限时经营和噪声、垃圾的标准，运营方签承诺，街道和部门按职责分头管，先试营业两个月再评估" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小夜市区域并提前打烊：把居民侧摊位削减，运营方依法承诺治理，以少些摊位收入换取居民休息和管理可控" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请联合会审经营条件：列油烟、噪声、垃圾和用电责任缺口，未明确前暂缓许可意见" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "照抄外地方案绕过居民与安全审查：未定治理责任就准许夜市开业" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实真实核销量并依法追究平台违约：冻结未付款，委托第三方审计核真实核销量，按核实数结算，虚假部分按合同追违约责任并报备" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开真实核销款与争议款结算：已核实部分按合同支付，虚报部分冻结待审，以分次付款换取不拖住合法履约款" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂停结算并提请专项核查：附重复和异常数据，请财政及审计确认处理依据" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "违规照付虚报平台款：以事后悄悄改数据代替核减和追责" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "查实储备缺口并依法追回补贴：按协议要求补库，逾期解除或更换承储，保留库存核验记录" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "给合法限期补库机会并暂停新补贴：补足后现场复核，差额依法结算，以较晚恢复全额库存换取避免立即更换企业的调度成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主管部门审定储备违约处置：附库实、补贴流水和轮换需求，查实前暂停后续支付" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把缺货写成轮换在途欺骗检查：掩盖挪用补贴，未入库也维持储备达标台账" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
