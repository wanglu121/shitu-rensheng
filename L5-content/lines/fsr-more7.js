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
        { tier: 'great', mods: {}, text: '资金流向存疑的全列谈话名单，关联交易逐家函询并要求书面说明，台账按「正常/关注/异常」三色标注' },
        { tier: 'good', mods: {}, text: '异常的两家先谈话，其余发风险提示' },
        { tier: 'pass', mods: {}, text: '只收不放也是经营自主，台账照常报' },
        { tier: 'poor', mods: {}, text: '小贷行业不景气，台账把「异常」改「关注」' }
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
        { tier: 'great', mods: {}, text: '按实际排查成效评价：入户率、台账更新率、可疑线索上报数三指标打分，经费下季度按分拨付并公示' },
        { tier: 'good', mods: {}, text: '约谈报账不实的乡镇，重新补排查台账' },
        { tier: 'pass', mods: {}, text: '报账合规就行，效果下轮再看' },
        { tier: 'poor', mods: {}, text: '电话排查也算排查，经费照发别折腾' }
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
        { tier: 'great', mods: {}, text: '退回并要求提供银行流水佐证，两版数据差异书面说明，涉嫌报表造假的记入监管档案并现场核查' },
        { tier: 'good', mods: {}, text: '暂缓通过，限{days}内提交流水核对' },
        { tier: 'pass', mods: {}, text: '代账公司是普遍现象，年审通过' },
        { tier: 'poor', mods: {}, text: '报表好不好看都给它过了，别耽误放贷' }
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
        { tier: 'great', mods: {}, text: '立即责令停止并封存账册，资金流水与集资参与人同步登记，涉嫌非法吸收公众存款的当日报公安' },
        { tier: 'good', mods: {}, text: '责令停业整顿，账册封存待查' },
        { tier: 'pass', mods: {}, text: '约谈负责人「把招牌摘了」，先观察' },
        { tier: 'poor', mods: {}, text: '熟人企业，提醒一句让他们低调点' }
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
        { tier: 'great', mods: {}, text: '按属地责任机制处理：约谈记录与回执矛盾点当面对质，处置不力按程序问责，全区风险提示函办理改为「销号回执+入户核验」' },
        { tier: 'good', mods: {}, text: '约谈属地负责人，限期处置报告' },
        { tier: 'pass', mods: {}, text: '事已至此，先把处置抓起来再说' },
        { tier: 'poor', mods: {}, text: '基层都不容易，追责就免了吧' }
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
        { tier: 'great', mods: {}, text: '本地掌握的先报并注明数据缺口成因，权限申请同步催办留痕，绝不等权限拖着不报' },
        { tier: 'good', mods: {}, text: '先报可用数据，缺项列清单申请延期' },
        { tier: 'pass', mods: {}, text: '按机构自报数填表上报' },
        { tier: 'poor', mods: {}, text: '拿不到就写「无异常」，省局不会细查' }
      ]
    },

    /* --- M3 跨部门协调（cross：涉众案件稳控）--- */
    {
      id: 'fsr.M3.c', affair: 'executive', line: 'fsr', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '集资案开庭前夜，{amount}名参与人约好「一起去要钱」',
      body: '非法集资案{days}后开庭，{amount}名集资参与人在群里约好开庭当天「一起去把本金要回来」。公安说按事件等级要预案，信访说要台账，法院说开庭照常。稳控方案你牵头定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按预案分级管控：重点人头逐一见面，开庭设专门接待与释法答疑点，资产清退进展同步公开——把「要钱」引导到「看进度」' },
        { tier: 'good', mods: {}, text: '公安定预案，信访建台账，法院走程序' },
        { tier: 'pass', mods: {}, text: '发个公告提醒依法维权，别的看当天' },
        { tier: 'poor', mods: {}, text: '群体的事别碰，开庭那天我们不出面' }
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
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '坚持公开处置规则：三家一并尽调，来源存疑的查实际控制人，宁可慢三天不留十年雷，联审纪要三方会签' },
        { tier: 'good', mods: {}, text: '存疑买家要求增信担保后再谈' },
        { tier: 'pass', mods: {}, text: '谁出价高给谁，程序合规就行' },
        { tier: 'poor', mods: {}, text: '{dept}都点头了，我们别多事' }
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
        { tier: 'great', mods: {}, text: '容缺受理：收据+资金流水+陈述笔录三选二即登记，登记规则当场公示，特殊困难群众上门收件' },
        { tier: 'good', mods: {}, text: '收据配合流水可先行登记，补承诺函' },
        { tier: 'pass', mods: {}, text: '按公示材料清单执行，缺就不收' },
        { tier: 'poor', mods: {}, text: '没合同就是没参与，登记不了' }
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
        { tier: 'great', mods: {}, text: '按「实质重于形式」核查：资金归集方式、返息来源、床位是否真实可住三项取证，触及非吸特征的当即控制资金账户' },
        { tier: 'good', mods: {}, text: '约谈企业要求说明资金用途，账册封存' },
        { tier: 'pass', mods: {}, text: '有执照有场地，先算合规经营' },
        { tier: 'poor', mods: {}, text: '养老是好产业，别吓跑投资者' }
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
        { tier: 'great', mods: {}, text: '开门接访当场定调：立案进展每周公开，代表座谈固定渠道，公安同步立案冻结账户——把「堵门」变成「对表」' },
        { tier: 'good', mods: {}, text: '派代表进会议室，公布立案与冻结进展' },
        { tier: 'pass', mods: {}, text: '让保安维持秩序，发个书面告知' },
        { tier: 'poor', mods: {}, text: '走后门进出，等他们自己散了' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
