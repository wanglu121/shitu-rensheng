/* ============================================================================
 * L5-content/lines/mca-more.js —— 民政线 补写 6 张（薄条线加密）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'mca'。
 * 与原 mca.js / spec-gap 的既有卡错开题材：临时救助垫付挂账、死亡人员仍领补贴、
 * 高龄津贴年龄口径、老年食堂运营补贴、救灾款物压仓、养老建设补贴挪用。
 * 本线味道不变：事碎、人弱、钱不多但不能错，名单一错全村都知道。
 * 变体字母按「格」续排（含 spec-gap 占用的 mca.C5.a，本文件不动它）：
 *   C1 已有 a→b；C4 已有 a→b；C7 已有 a→b；
 *   D1 无→a；D5 无→a；M6 无→a。
 * 6 张：C×3（C1/C4/C7）、D×2（D1/D5）、M×1（M6）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：医疗垫付件核查）--- */
    {
      id: 'mca.C1.b', affair: 'service', line: 'mca', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '医院说先救命，证明却要事后补',
      body: '{place}一位村民住进ICU，家属申请临时医疗救助，医院按先救治通道在治。{days}后家属不再交材料，村里反映这家有辆货车、儿子在镇上开分店。救助件挂在你名下，医院那边天天在催结算。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实资产后依法分类救助：入户核家产和医疗总费，符合条件的办救助，不符的和医院协商分期，结论书面留痕；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核欠费再协调预救助：符合急难条件部分先按程序办理，其余待资产核定后结算；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟发出补正通知报请资格审查：保留救治和申请记录，依法核定待补材料及办理期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "违规全额核销医院欠费：不核资产和救助条件便按救助报付" }
      ]
    },

    /* --- C4 审批执行（科员：数据比对出的追缴件）--- */
    {
      id: 'mca.C4.b', affair: 'supervisory', line: 'mca', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '人过世一年多，低保钱还在按月打卡',
      body: '数据比对筛出{place}一名低保对象死亡一年多，补贴卡还月月进钱，卡在儿子手里。村里说不知情，经办说报过停发、系统里没记录。这件分给你办，{days}内要追缴并回告结果。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核流水追缴并倒查报停漏洞：核发放流水和停发报送记录，联系银行追回多领部分，各村报送情况倒查一遍，通报一例警醒一片；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停发追缴后专项核经办责任：先停发再追缴，顺带核村里报送责任；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定多领款追缴方案：保全流水和停发记录，争议责任移交复核；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下退款不记账：借免牵连隐瞒违规发放和经办责任" }
      ]
    },

    /* --- C7 结果回写（科员：名册口径回写）--- */
    {
      id: 'mca.C7.b', affair: 'clerical', line: 'mca', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '高龄津贴名册上的出生年月，跟户口本对不上',
      body: '高龄津贴按年龄发钱，{place}报来的名册里几位老人户口本和银行系统对不上，有人实际比户口大一岁半。财政说钱不能按名册发，津贴下月要拨付，{days}内要把名册口径回写清楚。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实户籍底册并依法更正：逐人调户籍底册，属登记错误的先由公安更正，台账按认定年龄回写并附依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批发放无争议人员津贴：无争议的照常发，对不上的暂缓待核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认年龄争议口径：列出户籍与银行差异，争议人员按法定程序待核；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚增老人年龄申领津贴：把显小的那几个改大报上去，先到手再说" }
      ]
    },

    /* --- D1 动议酝酿（分管副职：老年食堂补贴口径）--- */
    {
      id: 'mca.D1.a', affair: 'executive', line: 'mca', phase: 1, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '几家老年食堂停了火，补贴怎么分要定口径',
      body: '去年补贴建起的老年食堂，{place}有几家因运营费不够停了火。上级说补贴继续但总量就{money}：按就餐老人头数补，还是按阵地补，几个村都来争取。{days}内要定方案。',
      slots: { place: { kind: 'place' }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实就餐量重新分配补贴：实地核就餐人数和成本，按实际就餐量补并公示，长期空转的阵地核减资金转给运转好的" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中保障仍运营的食堂：先保运转好就餐多的，停火的整改达标后再纳入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两种补贴方案会审：附成本和就餐数据，审定前不定各村金额" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾关系分配补贴：按人情和催促力度分，不核就餐量" }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：救灾款物压仓）--- */
    {
      id: 'mca.D5.a', affair: 'service', line: 'mca', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '救灾物资到了乡镇仓库，没人敢往下发',
      body: '一批折{money}的冬春救助物资拉到{place}乡仓库，压了{days}没发到户。乡里说要「统一管理、按需发放」，有村民打县热线问东西到哪了。发放台账要报县里，这事归你分管。',
      slots: { money: { kind: 'money' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按核实名册限期发放并抽验：责令限期按花名册发放并公示，留置原因书面说明，入户抽查几户核对签收" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中盯本批发放再完善常态监管：催乡里一周内发到户，这一批重点盯" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请乡镇报告分配方案审定：如实列库存和未到户情况，依法履行发放期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "纵容物资长期压库：以统一管理为借口免除到户发放责任" }
      ]
    },

    /* --- M6 监督问责（正职：养老补贴被挪用）--- */
    {
      id: 'mca.M6.a', affair: 'supervisory', line: 'mca', phase: 6, roles: ['M'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '养老机构的建设补贴，先买了车',
      body: '一家民办养老机构拿到{money}扩建补贴，现场核查发现改造只动了一小块，先买了辆货车和一台轿车。负责人{person}说是进菜和跑业务用。要不要追回、要不要通报，几方都在等你拍板。',
      slots: { money: { kind: 'money' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核查资金流向并依法追补贴：对照补贴协议逐笔核资金流向，不符约定的按协议追回并重新核查补贴资格，处理结果在行业内通报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "追回购车款再验收扩建部分：责令退回购车部分，扩建进度限期复核" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交补贴用途争议会审：附协议和车辆凭证，审定前暂缓违规支出核销" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任补贴违规购车：以办养老困难为由不查不追" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
