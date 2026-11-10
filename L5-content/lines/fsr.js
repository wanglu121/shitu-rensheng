/* ============================================================================
 * L5-content/lines/fsr.js —— 金融监督管理局条线
 * ----------------------------------------------------------------------------
 * 依据：P0310（第 21 条）——地方层面以地方金融组织监管与处非为主：
 *   小额贷款、融资担保、典当、融资租赁、商业保理、区域性股权市场监管，
 *   防范和处置非法集资牵头，金融突发事件应急协同，并履行本级国有资产监管。
 *   主办典型：非法集资风险监测与稳化处置、地方金融组织专项检查与准入许可、
 *   涉众金融参与者接谈与维稳衔接、国企改制与产权转让评估及国有资产流失核查。
 *   （部门核心度一般档、上手度入门降权；银行保险证券期货事项不入地方面板）
 *
 * 本线的味道：一边是涉众的钱，一边是国有的资产，两头都是不能出事的地方。
 *   ① 爆雷之前没人管，爆雷之后所有人都来问：你们的监管在哪
 *   ② 投资人里多是老人，接谈就是维稳，一句重话就能变成群体事件
 *   ③ 国企改制和产权转让，程序上看不出毛病，签字的那个最清楚哪里不对
 *
 * 8 张：C 3（C1/C4/C7）＋ D 2（D2/D5）＋ M 2（M3/M6）＋ E 1（E5），七阶段全覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'fsr',
    name: '金融监督管理局',
    tier: '一般',
    depts: ['金融监督管理局', '地方金融管理局', '国资委'],
    clusters: ['commerce_soe', 'statistics', 'office_affairs'],
    note: '一手管地方金融组织与处非，一手管本级国有资产：爆雷与改制两头都不能出事'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：风险线索摸底）--- */
    {
      id: 'fsr.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '辖区几家投资理财公司，招牌换得比翻书快',
      body: '上级要摸一遍辖区投资理财类公司的底，有的注册地址是空的，有的招牌换了好几回。{days}内要报风险线索清单，漏了后面出事就说不清。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把注册信息、实际经营地、涉诉涉访和举报线索并起来查，逐户标注风险等级，异常的一并报公安和市场监管' },
        { tier: 'good', mods: {}, text: '先按注册地址跑一遍，找不到人的单列一张表' },
        { tier: 'pass', mods: {}, text: '照登记系统里的信息填表报上去' },
        { tier: 'poor', mods: {}, text: '把线索压着不报，免得日后说是我们漏管' }
      ]
    },

    /* --- C4 审批执行（科员：群众接谈）--- */
    {
      id: 'fsr.C4.a', affair: 'supervisory', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '几位老人来反映兑付不了，坐了一屋子',
      body: '几个老人拿着合同来问，说公司好几天没人接电话，本金取不出来，是{place}那家门市卖的。他们不知道这事该找谁，只知道执照是政府发的。接待室坐了一屋子人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '先收下合同和收款凭证登记，逐人做笔录，同时通报公安和属地，当天给出受理回执' },
        { tier: 'good', mods: {}, text: '登记诉求和联系方式，说明会转办并告知处置渠道' },
        { tier: 'pass', mods: {}, text: '让他们去公安报案，说这事不归我们管' },
        { tier: 'poor', mods: {}, text: '说公司还在经营，让他们再等等，把人劝回去' }
      ]
    },

    /* --- C7 结果回写（科员：处非数据归口）--- */
    {
      id: 'fsr.C7.a', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '处非月报的数对不上，两个口径都有人认',
      body: '上级要非法集资案件月报，分局报的数和公安那边差了十几件。有的案子两边都立了，有的只在一家。{days}内必须合成一份数，谁改都得留痕。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两边的案件逐件比对，重复的合并、单独立案的注明，形成一份清单双方会签' },
        { tier: 'good', mods: {}, text: '以我们的台账为底，差异附说明发公安核对' },
        { tier: 'pass', mods: {}, text: '按上级口径报一个数，差异不解释' },
        { tier: 'poor', mods: {}, text: '两家各报各的，等上级问起来再说' }
      ]
    },

    /* --- D2 前置把关（分管副职：专项检查方案）--- */
    {
      id: 'fsr.D2.a', affair: 'service', phase: 2, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '小贷公司专项检查，方案里得定抽检比例',
      body: '上级要求对辖区小贷、融资担保公司做一轮现场检查。人手有限，方案要定抽哪几家、查哪几项、发现问题怎么处理，还得防着被查对象提前准备。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按风险分类排出必查名单，明确检查表、取证要求和处置口径，抽取名单检查前不公开' },
        { tier: 'good', mods: {}, text: '先查规模大、投诉多的几家，其余靠非现场监测' },
        { tier: 'pass', mods: {}, text: '发个通知让公司自查，收报告上来汇总' },
        { tier: 'poor', mods: {}, text: '提前把名单透给几家公司，让他们准备准备' }
      ]
    },

    /* --- D5 监督检查（分管副职：国企改制评估）--- */
    {
      id: 'fsr.D5.a', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '国企改制评估价低得蹊跷，材料不敢签',
      body: '下属一家老国企要改制，资产评估价比同地段地价低出一大截，受让方还是刚成立的公司，标的涉及{amount}。程序上看不出毛病，签下去却烫手。',
      slots: { amount: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, text: '要求重新评估并更换评估机构，把评估依据和交易条件全部上会，同步报上级国资监管部门' },
        { tier: 'good', mods: {}, text: '暂缓上会，先请第三方复核评估价，把疑点写进材料' },
        { tier: 'pass', mods: {}, text: '按程序报上去，反正材料齐全，责任不在我们' },
        { tier: 'poor', mods: {}, text: '越过产权交易程序直接定受让方，一手压下评估异议，签字了事' }
      ]
    },

    /* --- M3 决策拍板（正职：风险处置次序）--- */
    {
      id: 'fsr.M3.a', affair: 'supervisory', phase: 3, roles: ['M'], size: 2, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '公司爆了雷，先保兑付还是先立案，会上定',
      body: '一家融资公司资金链断了，涉及的投资人成百上千。先立案能控住人，可资产处置更慢；先稳兑付能压住情绪，钱从哪出没人敢应。会开到半夜。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '先把资产和资金流向摸清，托管账户封存，立案与稳兑付两条线并走，方案报上级审定' },
        { tier: 'good', mods: {}, text: '先稳住投资人代表，按月通报进展，处置按司法程序推' },
        { tier: 'pass', mods: {}, text: '先把公司负责人控制住，其他的走一步看一步' },
        { tier: 'poor', mods: {}, text: '先压舆情，把投资人劝回去，钱的事以后再说' }
      ]
    },

    /* --- M6 监督问责（正职：产权转让疑点）--- */
    {
      id: 'fsr.M6.a', affair: 'deliberative', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '评估机构是领导介绍的，报告便宜得蹊跷',
      body: '一份国有资产评估报告摆在桌上，评估机构是上面有人打过招呼的，估值比预期低得多。转让方案已经排上会，签字之前你心里过不去这道坎。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '暂停该笔转让，重新组织评估并核查评估机构选取程序，情况书面报上级和纪检' },
        { tier: 'good', mods: {}, text: '要求补充评估说明，把疑点写进上会材料，让班子集体定' },
        { tier: 'pass', mods: {}, text: '先按程序上会，意见留个尾巴，出了问题再说' },
        { tier: 'poor', mods: {}, text: '按报告上的价签了，人情做足，反正账面上过得去' }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：处非迎检）--- */
    {
      id: 'fsr.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级来查处非，第一句就问陈案化解多少',
      body: '上级检查组来查防范和处置非法集资，先问陈年积案化解了几件，再问风险监测预警有没有真跑起来。台账上的数字不难看，几件老案还挂在墙上。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把陈案逐件列出化解路径和时间表，风险监测系统的预警处置记录一并整理，短板主动报' },
        { tier: 'good', mods: {}, text: '先把几件重点陈案的进展理清楚，其余如实说明' },
        { tier: 'pass', mods: {}, text: '把台账数字对齐，汇报材料写得稳一点' },
        { tier: 'poor', mods: {}, text: '把化解数往上凑，老案先不列' }
      ]
    }

  ], 'fsr');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
