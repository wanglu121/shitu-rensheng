/* ============================================================================
 * L5-content/lines/fsr-more7.js —— 金融监管线补写 11 张（基准批 4:1:1:2，21→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'fsr'。
 * 本批构成：own 5 / bureau 1 / cross 2 / people 3。
 * 本线味道：高息是钩子，存管是命门——等雷炸响再开会，就晚了半年。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：地方金融组织台账）--- */
    {
      id: 'fsr.C1.e', affair: 'clerical', line: 'fsr', phase: 1, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '地方金融组织台账，{amount}家小贷「只收贷不放贷」',
      body: '地方金融组织季度台账：{amount}家小贷公司近半年零放贷、只收旧账，账上资金流向说不清——有的在买理财，有的干脆借给关联企业。监管谈话名单{days}内要定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核异常资金流并提出分类监管：资金流向存疑的全列谈话名单，关联交易逐家函询并要求书面说明，台账按「正常/关注/异常」三色标注；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟重点核查关联交易两家：先核风险最高机构，其余按非现场监测跟进，接受全面谈话分期完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交资金疑点监管会审：附零放贷与流向不明记录，请主管负责人审定谈话范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "降风险级别袒护小贷：不核资金去向，把异常改成关注以避监管" }
      ]
    },

    /* --- C5 要素与资金配置（own：处非宣传与排查经费）--- */
    {
      id: 'fsr.C5.e', affair: 'supervisory', line: 'fsr', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '处非排查经费{amount}，乡镇报上来全是「打印费」',
      body: '处非排查经费{amount}分配下去，乡镇报账清一色宣传单打印费——排查实际是「打电话问一遍」。经费绩效{days}内要出评价，评价意见要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实排查成效提出绩效意见：依据既定合法指标核实际排查与线索，不临时自造评分规则，建议依制度调整经费；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补实高风险地区排查：普通地区维持宣传，重点乡镇核门店与线索，接受覆盖深度不一致；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交打印费与排查成果复核：附票据和缺少的实证，请绩效负责人审定评价；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把电话问询当全面排查：明知未实查风险仍确认绩效好并继续拨款" }
      ]
    },

    /* --- D4 审批执行（own：小贷公司年审）--- */
    {
      id: 'fsr.D4.c', affair: 'clerical', line: 'fsr', phase: 4, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '小贷公司年审，{person}的公司「报表是另一家做的」',
      body: '年审材料里{person}的小贷公司报表笔迹与{days}前上报监管部门的数据对不上——像出自同一家代账公司两个版本。年审通过还是退回，意见{days}内要出。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核银行流水并查两版报表：退回并要求提供银行流水佐证，两版数据差异书面说明，涉嫌报表造假的记入监管档案并现场核查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开报表补正与责任调查：先收完整流水重审年检，是否造假另核责任，接受结论分期" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓年审通过待补证：列两版数据差异和补正期限，完整后再审" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "跳过报表核验放年审：明知数字不一致仍通过，让异常小贷继续经营" }
      ]
    },

    /* --- D5 处置（own：担保公司违规吸储）--- */
    {
      id: 'fsr.D5.c', affair: 'executive', line: 'fsr', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '担保公司柜台挂着「理财{amount}起投」，这是非法吸存',
      body: '群众举报{place}一家融资担保公司柜台明晃晃挂着「理财{amount}起投、月息{amount}分」——担保公司没有吸储资质。初查资金流水已有{amount}进账。立即叫停还是先摸底，{days}内要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "固定吸存证据并联动依法处置：登记资金和参与者，将涉嫌非法吸存线索交公安，由有权部门依法停业或查封" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "阻止继续宣传并分线核资金：依法要求停止违规广告，收款犯罪线索同步移送，接受处罚结论需进一步调查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交担保吸存线索审查：附招牌与流水，请有权执法机关核定控制措施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "提醒熟人低调继续吸存：不报告不阻断，只让其摘招牌规避检查" }
      ]
    },

    /* --- M6 处置问责（own：非集风险属地责任）--- */
    {
      id: 'fsr.M6.c', affair: 'supervisory', line: 'fsr', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 2, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '风险提示函发了{days}，{place}还是炸了「茶友会集资」',
      body: '{place}「茶友会」集资{amount}爆雷，而风险提示函{days}前就发到属地——回执写着「已关注」。追责会上{place}摆出「人手少」。属地责任怎么落、约谈怎么谈，纪要{days}内出。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核风险函迟办责任并完善回执：按属地责任机制处理：约谈记录与回执矛盾点当面对质，处置不力按程序问责，全区风险提示函办理改为「销号回执+入户核验」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开投资人处置与属地查责：先保障受理和资产处置，未核风险责任交调查，接受处分较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交风险函与回执矛盾复核：附已关注记录与失处置事实，待有权机关认定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借基层困难免查责任：明知未落实风险函仍不调查，包庇失职" }
      ]
    },

    /* --- E2 方案与部署（bureau：省局风险排查报送）--- */
    {
      id: 'fsr.E2.b', affair: 'executive', line: 'fsr', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省局风险排查数据{days}内报送，{amount}家机构数据「拿不到」',
      body: '省局{days}内要辖区风险排查数据，可{amount}家机构的经营数据要到省层面系统才能取——本地账号权限一直没批。报空表还是先报本地掌握的，要你定。',
      slots: { days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "实报可用数据并申请合法权限：本地掌握的先报并注明数据缺口成因，权限申请同步催办留痕，绝不等权限拖着不报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批补报缺项：已核数据先报，省级权限未开部分申请延期，接受首报不完整" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请解决系统授权缺口：附权限申请记录，等待上级审定取数渠道，不越权访问" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把拿不到数据写无异常：无经营证据也填风险正常，虚报排查" }
      ]
    },

    /* --- M3 跨部门协调（cross：涉众案件稳控）--- */
    {
      id: 'fsr.M3.c', affair: 'executive', line: 'fsr', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '集资案开庭前夜，{amount}名参与人约好「一起去要钱」',
      body: '非法集资案{days}后开庭，{amount}名集资参与人在群里约好开庭当天「一起去把本金要回来」。公安说按事件等级要预案，信访说要台账，法院说开庭照常。稳控方案你牵头定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保障合法接访与开庭秩序：依法设置接待答疑和风险预案，公开可披露清退进度，不以集资参与身份限制合法维权" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用代表座谈分散接访：固定代表沟通与个人受理渠道，公安按风险预案保障现场，接受沟通周期增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交跨部门开庭保障会审：附人员诉求与现有程序，待公安法院信访审定职责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "开庭当天避开接访：不落实已知群体诉求方案，任参与人无处咨询" }
      ]
    },

    /* --- M5 要素与资金配置（cross：风险企业资产处置联审）--- */
    {
      id: 'fsr.M5.c', affair: 'executive', line: 'fsr', phase: 5, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '风险企业资产{amount}处置方案，三家买家里有一家「来头不明」',
      body: '风险企业资产{amount}拟处置，三家意向买家里一家注册不到{days}、注册资本认缴、背景查不到——像专门为接盘设立的。{dept}想快点了结。联审意见要你出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "公开尽调后依法处置资产：坚持公开处置规则：三家一并尽调，来源存疑的查实际控制人，宁可慢三天不留十年雷，联审纪要三方会签" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "引入合规增信后继续评审：对存疑买家核实控制人与资金，合法担保仅补履约能力，接受尽调成本与时间增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓意向买家资格确认：提交股权资金疑点，待联审核准后参与竞价" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "凭其他部门点头放过疑点：不核接盘来源就放行指定买家，违规完成转让" }
      ]
    },

    /* --- C4 审批执行（people：集资参与人登记窗口）--- */
    {
      id: 'fsr.C4.f', affair: 'service', line: 'fsr', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '集资登记窗口排到{place}，{person}的合同「只有一张收据」',
      body: '集资参与人登记开进{place}，{person}交不出正式合同——当年只有一张手写收据和口头承诺「年息两分」。窗口说「材料不全不予登记」，{person}当场落泪：那是养老钱。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法收存证据并提出登记意见：按清退登记规则审收据流水与陈述，不能擅定三选二门槛，证据不足的留补核路径；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟接受初步登记后分期核额：收据先录为待核线索，后补银行流水确认参与金额，接受清退资格晚确认；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核非标准合同登记：附手写收据与本人陈述，请承办负责人确定补证方式；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把无正式合同当未参与：拒收已有收据，剥夺老人进入依法核验的机会" }
      ]
    },

    /* --- D5 处置（people：养老公寓变相集资举报）--- */
    {
      id: 'fsr.D5.g', affair: 'supervisory', line: 'fsr', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '「预交床位费返息」的养老公寓，{person}投了{amount}',
      body: '{place}养老公寓搞「预交床位费年返{amount}」模式，{person}投了{amount}养老钱。项目有营业执照、场地也真在装修——像真做养老，也像借养老吸金。核查口径{days}内要定。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实返息资金性质并依法移送：查资金归集、返息来源与真实床位，涉嫌非法吸存的交有权机关依法采取账户措施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "并行核养老服务与融资行为：真实服务合规部分保留，违规集资线索单独查，以分项处理换取不一概否定养老" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交公寓经营疑点审核：附宣传、合同与资金证据，待有权机关认定性质" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用养老产业说法放任吸金：只看执照和装修，不查无真实服务的返息资金" }
      ]
    },

    /* --- M6 处置问责（people：资金盘崩塌围堵）--- */
    {
      id: 'fsr.M6.d', affair: 'deliberative', line: 'fsr', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '资金盘崩了，{amount}人把局里大门堵住「要个准话」',
      body: '「区块链养鸡」资金盘崩盘{days}，{amount}人围住局里大门，有人举着「求个准话」的纸板。单笔最大{amount}，是{person}给儿子看的婚房钱。接访、稳控、立案的顺序，现场就要你定。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法接访并公开可披露查处进度：设置固定代表和个人受理渠道，向公安移交线索，由公安依法决定立案冻结" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中代表座谈与定期公示：减少现场集中等待，个别困难另受理，接受信息反馈按期进行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交资金盘风险联合处置：收群众材料与金额，待公安等有权机关定程序，不私诺本金兑付" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "走后门躲群众诉求：不受理不移交证据，等人自行散去" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
