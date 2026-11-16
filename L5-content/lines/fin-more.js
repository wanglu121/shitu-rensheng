/* ============================================================================
 * L5-content/lines/fin-more.js —— 条线「财政」补充模板（财政局日常）
 * ----------------------------------------------------------------------------
 * 与 fin.js 的分工：fin.js 是每格一张的骨架，这一批补的是财政局里真正
 * 天天在办的事：预算编制与调整、国库集中支付、专项资金、绩效自评、
 * 政府采购、债务、国有资产、票据与报账。
 *
 * 口径：
 *   · scope:'internal' → 结算时面板 Δ 按 15% 计、政绩恒为 0
 *   · size 一律 0.5 / 1.0（科员与分管副职能碰到的量级）
 *   · 涉腐只挂在有资源处置权的格上，科员格只写越权
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ======================= C1 科员：动议酝酿（报什么上去了）======================= */
    {
      id: 'fin.C1.c', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '科室报的{subject}经费，一个比一个报得高',
      body: '编制明年的部门预算，几个科室报上来的{subject}经费比去年多了{amount}，理由全都写着「业务量增加」。分管领导只在会上说了一句「你们先把关」，就把表退回来了。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按编制和支出定额逐项核定基数，超出定额的让科室补依据，核定口径发给各科室照着报' },
        { tier: 'good', mods: {}, text: '逐项要依据，说不清增长理由的都压回去，压完再报' },
        { tier: 'pass', mods: {}, text: '按去年数加个统一涨幅，剩下的让科室自己去争' },
        { tier: 'poor', mods: {}, text: '照他们的报，反正最后是领导拍板，我不当这个恶人' }
      ]
    },
    {
      id: 'fin.C1.d', affair: 'executive', phase: 1, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级让报{subject}的储备项目，月底要入库',
      body: '{dept}报来七个{subject}项目，总投资加起来{amount}，说要抢在月底前入项目库，不然明年一分钱没有。材料大多只有两页纸，投资构成、用地、配套都没说清，其中两个连立项批复都还没下来。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按入库条件逐项审，够格的先报，不够的列清缺项退回补' },
        { tier: 'good', mods: {}, text: '有立项批复的先报，其余把缺件列清楚让{dept}补，补齐一批报一批' },
        { tier: 'pass', mods: {}, text: '先都报上去占位，在备注里写「材料待完善」' },
        { tier: 'poor', mods: {}, text: '按单位报的顺序全报，反正入库不等于给钱' }
      ]
    },
    {
      id: 'fin.C1.e', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '绩效目标表今天要报，指标怎么填没人说得清',
      body: '{subject}这个项目的绩效目标表要报，产出指标、效益指标、满意度一项不能空。业务科室给的话是「你就按常规填」，可常规填出来的指标，年底自评时又对不上。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '照着实施方案把{subject}指标逐条拆开，每项写明口径、数据来源和测算过程，和科室签认后再报' },
        { tier: 'good', mods: {}, text: '把业务科室叫来对着实施方案拆指标，能量化的量化，不能的写测算依据' },
        { tier: 'pass', mods: {}, text: '参照去年的表填，把数往上调一点' },
        { tier: 'poor', mods: {}, text: '指标就写「明显提升」「持续改善」，谁也挑不出错' }
      ]
    },

    /* ======================= C4 科员：审批执行（一笔一笔过手）======================= */
    {
      id: 'fin.C4.c', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '一笔{amount}的支付申请退回去了，预算单位堵在门口',
      body: '{dept}的支付申请到了国库集中支付这一环，收款账户名和合同上的对不上。对方会计说开户行改了，新的开户许可证明天才能拿到，可今天不付，这笔工程款就跨月了。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把这笔冻结，让{dept}补齐账户变更证明和银行回单，核过新账户再整笔付，不拆笔不留尾' },
        { tier: 'good', mods: {}, text: '把不一致的地方指出来，让他们出账户变更说明、附银行回单，当天补齐' },
        { tier: 'pass', mods: {}, text: '先按原账户付一部分，剩下的等新账户证明' },
        { tier: 'poor', mods: {}, text: '先付了，账户名回头让他们自己改合同' }
      ]
    },
    {
      id: 'fin.C4.d', affair: 'clerical', phase: 4, roles: ['C'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '{amount}的采购要改方式，{dept}说时间来不及',
      body: '一个{amount}的{subject}采购，公开招标的公告都发了，{dept}来函要求改成竞争性磋商，理由是「工期紧、潜在供应商少」。可这个金额按规定就是要公开招标的。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '让{dept}把变更理由、工期依据和供应商资格一次报全，够条件的按程序报批，不够的仍按原方式采购' },
        { tier: 'good', mods: {}, text: '让他们把工期和供应商情况写成书面材料，够条件才报变更' },
        { tier: 'pass', mods: {}, text: '让他们撤公告重新报，变更理由写足，走审批' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先把方式改了，审批手续后补，反正没人细看' }
      ]
    },
    {
      id: 'fin.C4.e', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '跨年的发票拿来报账，日期是去年十二月的',
      body: '{dept}拿来一叠{amount}的报账单，一半发票开在去年十二月，今年才来报。经办人说年底忙忘了，钱是个人垫的，还等着。财务那边说跨年发票一律不收。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把跨年单子单列出来，查清当时没报的原因并落到人，按规定补办特殊事项审批后再入账' },
        { tier: 'good', mods: {}, text: '把跨年的单子挑出来，让他们写情况说明、找原经办签字，走特殊事项报批' },
        { tier: 'pass', mods: {}, text: '当年的先报，跨年的让他们明年再想办法' },
        { tier: 'poor', mods: {}, text: '一起塞进去报了，金额不大，没人核日期' }
      ]
    },
    {
      id: 'fin.C4.f', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '专项资金检查发现挪了用途，整改报告要你会签',
      body: '检查发现{dept}把{subject}的{amount}挪去修了办公用房。他们的整改报告写的是「已调整账务、资金归位」，实际只是账面调了一下，房子还在修。报告要你会签后上报。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '不签，把资金被挪的金额、去向和整改要求写进核查意见，退回{dept}限期归位重报' },
        { tier: 'good', mods: {}, text: '不签，把资金实际去向写进核查意见，退回重报' },
        { tier: 'pass', mods: {}, text: '签，但附一条「资金归位情况待核实」' },
        { tier: 'poor', mods: {}, text: '签了上报，反正账面是平的' }
      ]
    },

    /* ======================= C5 科员：资金与资产的具体配置 ======================= */
    {
      id: 'fin.C5.c', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '{amount}的专项资金怎么切，几家都来打招呼',
      body: '今年的{subject}专项资金{amount}，要分到几个县市区。方案初稿刚出来，就有两家托人问「能不能多给一点」，其中一家去年这笔钱花得最慢。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '先定{subject}资金分配办法并公开征求意见，按因素法算完上会，会议纪要和分配表一并留档' },
        { tier: 'good', mods: {}, text: '按因素法算，人口、面积、上年支出进度都摆进表里，谁来说都一样' },
        { tier: 'pass', mods: {}, text: '按初稿分，给说得急的那家调一点，其余不动' },
        { tier: 'poor', mods: { overreach: 1 }, text: '谁打招呼就给谁加，总额不变，挪一挪看不出来' }
      ]
    },
    {
      id: 'fin.C5.d', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '一批旧车要处置，评估价低得离谱',
      body: '{dept}报来一批公务用车的处置申请，八辆车评估作价{amount}，评估机构是他们自己找的。有人提醒你，这批车里有两辆才跑了六万公里。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '重新评估后公开挂网拍卖，价高者得，处置收入全额上缴，评估和成交结果一并公示' },
        { tier: 'good', mods: {}, text: '重新组织评估或走公开拍卖，价高者得' },
        { tier: 'pass', mods: {}, text: '按评估价挂网公开处置，把评估报告一并公示' },
        { tier: 'poor', mods: { overreach: 1 }, text: '按他们报的价批了，反正是旧车' }
      ]
    },
    {
      id: 'fin.C5.e', affair: 'supervisory', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '一本票据找不到了，核销单还差一张',
      body: '票据年检要对{subject}的领用核销，{dept}说有一本空白票据在搬家时丢了，编号还是连着的。按规定要登报声明作废、还要追责，他们说「能不能内部处理一下」。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按规定登报声明作废、报上级备案，再倒查领用登记把责任厘清，把{subject}票据管理流程补上' },
        { tier: 'good', mods: {}, text: '按规定登报作废、报上级备案，同时把领用登记补齐' },
        { tier: 'pass', mods: {}, text: '先让他们写遗失说明，作废手续下个月补' },
        { tier: 'poor', mods: {}, text: '让他们内部写个说明，别往上报，免得影响年检' }
      ]
    },
    {
      id: 'fin.C5.f', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{org}的{amount}到期还不上，来谈展期',
      body: '{org}是{dept}下面的平台公司，下个月有{amount}的债到期，账上只够一半。他们提的方案是「借新还旧」，还想让财政出一份差额补足函。',
      slots: { org: { kind: 'org' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '让{org}出资产和现金流清单，先盘活资产、置换高息，再按程序研究展期，财政不出违规担保' },
        { tier: 'good', mods: {}, text: '让他们先出资产和现金流清单，逐笔谈，财政不轻易出函' },
        { tier: 'pass', mods: {}, text: '先同意展期，差额补足的事让他们报政府定' },
        { tier: 'poor', mods: {}, text: '函先出了，把眼前的到期对付过去再说' }
      ]
    },

    /* ======================= C7 科员：结果回写（表、账、台账）======================= */
    {
      id: 'fin.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{subject}的绩效自评要打分，项目其实没做完',
      body: '年度绩效自评，{subject}这个项目的产出只完成了六成，钱却花了八成。业务科室说「分打低了明年要不到钱」，让你在自评表上「按完成情况酌情打」。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按完成度和佐证材料逐项打分，未完成的写清原因和补救安排，自评结果如实上报' },
        { tier: 'good', mods: {}, text: '按实际完成度打分，未完成的原因和后续安排写进自评报告' },
        { tier: 'pass', mods: {}, text: '打个中等分，附一句「受客观因素影响」' },
        { tier: 'poor', mods: {}, text: '按他们的意思打九十分，反正自评没人细看' }
      ]
    },
    {
      id: 'fin.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '决算报表和账面差{amount}，明天就要报',
      body: '编决算时发现{subject}这一项，报表数比账面多出{amount}。查了半天是去年一笔调整分录没同步，改起来要动好几个科目，上报时间就在明天。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把差异逐笔核到凭证，该调的做调整分录，差异说明和调整依据一并附上再报' },
        { tier: 'good', mods: {}, text: '把分录找出来改平，改动写进说明，报表和账一致了再报' },
        { tier: 'pass', mods: {}, text: '在报表附注里说明差异，先报上去' },
        { tier: 'poor', mods: {}, text: '把差额并进「其他支出」，凑平了交' }
      ]
    },
    {
      id: 'fin.C7.e', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '审计整改台账要销号，问题其实只写了个说明',
      body: '上半年审计提的三条问题，两条已经改实，剩一条「{subject}制度不健全」，科室交来一份新写的制度稿，还没上会、没发文。整改台账要求本月全部销号。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '先验整改要件，制度发文、问题纠正都到位才销号，没到位的如实报「整改中」并定期限' },
        { tier: 'good', mods: {}, text: '等制度上会发文再销号，销不了就如实报「整改中」' },
        { tier: 'pass', mods: {}, text: '先把制度稿附上，销号并注明「待印发」' },
        { tier: 'poor', mods: {}, text: '直接销号，制度以后慢慢补' }
      ]
    },

    /* ======================= D1 分管副职：动议（明年的盘子）======================= */
    {
      id: 'fin.D1.c', affair: 'deliberative', phase: 1, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '明年的{subject}专项资金盘子怎么定，两个版本都上了桌',
      body: '{amount}的{subject}专项资金，一个版本按因素法直接分到县市区，一个版本留出大半做项目竞争性分配。两个版本背后都有领导的意思，下周就要上会。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '两个版本都附测算依据和受益清单，先做合规和财力审核，再一并上会定{subject}盘子' },
        { tier: 'good', mods: {}, text: '两个版本都上会，钱怎么分、谁受益讲清楚，由会议定' },
        { tier: 'pass', mods: {}, text: '按因素法为主，留两成做竞争性分配，两头都照顾' },
        { tier: 'poor', mods: {}, text: '先按去年的办法分，别得罪人' }
      ]
    },
    {
      id: 'fin.D1.d', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '科室提出来要新建{subject}一体化系统，让你定',
      body: '信息科报了个方案，说要建{subject}一体化系统，预算{amount}，工期一年。可去年刚上的那套还没用顺，业务科室私下说「再上一个只会更乱」。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先做需求评估和存量系统比对，能接进现有系统的不新建，确需建设的按程序立项并明确验收标准' },
        { tier: 'good', mods: {}, text: '先让业务科室把需求列清，能接进现有系统的就不新建' },
        { tier: 'pass', mods: {}, text: '先做一期，把最急的两个模块建起来' },
        { tier: 'poor', mods: {}, text: '方案照批，先立项再说，做不做得成明年看' }
      ]
    },

    /* ======================= D2 分管副职：审批（签字这道关）======================= */
    {
      id: 'fin.D2.c', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '一笔{amount}的支出超了预算，单子压在你这里',
      body: '{dept}的一笔{amount}支出超了年初预算，调整预算的指标还没下来。他们说活已经干完，供应商天天上门要钱，让你「先签了，指标下来就补」。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '不签，让{dept}把超支原因和指标来源写清，按程序报预算调整，指标落地再付' },
        { tier: 'good', mods: {}, text: '不签，先让他们走预算调整，指标下来再付' },
        { tier: 'pass', mods: {}, text: '签一半，剩下的等指标' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先签，把支付日期往后写，等指标下来对冲' }
      ]
    },
    {
      id: 'fin.D2.d', affair: 'clerical', phase: 2, roles: ['D'], size: 1.0, cluster: 'supply',
      source: 'key', urgency: 0, priority: 2, decay: 1, scope: 'external',
      flags: { corrupt: true },
      title: '采购方式变更的审批，{cadre}打过招呼',
      body: '一个{amount}的项目，{dept}申请把公开招标改成邀请招标，理由是「专业性强」。材料里列的三家供应商，有两家是同一个法人。{cadre}昨天在走廊里提了一句「这个项目你多支持」。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, cadre: { kind: 'cadre' } },
      opts: [
        { tier: 'great', mods: {}, text: '按材料逐项审，先查供应商关联关系，理由不成立的不批，打招呼的情况一并向分管领导报告' },
        { tier: 'good', mods: {}, text: '按材料审，关联关系查出来就退回，理由不成立的不批' },
        { tier: 'pass', mods: {}, text: '退回补材料，把供应商关联情况写进审查意见' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '批了，形式上有三家，程序走完就行' }
      ]
    },

    /* ======================= D4 分管副职：执行（科室之间）======================= */
    {
      id: 'fin.D4.c', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '预算科和国库科为一笔钱的归属吵起来了',
      body: '一笔{amount}的{subject}资金，预算科说指标已经下达、该国库科付，国库科说系统里查不到、付不了。两家的电话都打到你这里，谁也不肯先去查。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两个科长叫来当场对系统指标，定下谁办、几时办结，当天把这一笔在系统里走完' },
        { tier: 'good', mods: {}, text: '把两个科长叫来，当场登系统看指标状态，谁的环节谁办' },
        { tier: 'pass', mods: {}, text: '让预算科先补录指标，国库科盯一天，别拖过月末' },
        { tier: 'poor', mods: {}, text: '让他们自己对接，实在不行下个月再说' }
      ]
    },
    {
      id: 'fin.D4.d', affair: 'clerical', phase: 4, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '支出进度落后序时，上级要月底前追上来',
      body: '{subject}的支出进度只有四成，上级通报里点了名。科室建议「把还没实施的项目先拨一部分下去」，说这样进度好看，钱反正在单位账上不动。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按实际进度报，逐项写清滞后原因、责任单位和赶工安排，确实花不出去的项目调出盘子' },
        { tier: 'good', mods: {}, text: '按实际进度报，把滞后原因和项目清单一起报上去' },
        { tier: 'pass', mods: {}, text: '能付的快付，实在付不了的写清楚' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先把钱拨到单位账上，进度冲上去，项目慢慢做' }
      ]
    },

    /* ======================= D5 分管副职：资金配置（挪不挪）======================= */
    {
      id: 'fin.D5.c', affair: 'executive', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: { corrupt: true },
      title: '局里的工作经费见底了，有人提议从专项里列支',
      body: '年底一算，局里办公、差旅、印刷的经费花了{amount}，超了不少。有人提议从{subject}专项资金里列一笔「工作经费」，说往年也这么干过。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '不碰专项，先把今年的支出逐项压下来，确需追加的按程序报政府，缺口和压支明细一起报' },
        { tier: 'good', mods: {}, text: '不走专项，向政府写报告申请追加，同时把今年的支出压下来' },
        { tier: 'pass', mods: {}, text: '先把支出压下去，缺口如实报上去由政府定' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '从专项里列一点，账上做个分摊，看不出来' }
      ]
    },
    {
      id: 'fin.D5.d', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{amount}的专项资金花不出去，年底要被收回',
      body: '一笔{amount}的{subject}资金，因为前期没做通，到十一月还趴着。按规定结余要收回，{dept}提出来「先拨到项目单位账上，明年再实施」。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '让{dept}把执行不了的项目逐项说明，能调的按程序调用途，调不了的按规定收回，一并如实报' },
        { tier: 'good', mods: {}, text: '按实际需要调整用途或按规定收回，把情况如实报上去' },
        { tier: 'pass', mods: {}, text: '能实施的部分先拨，剩下的申请结转' },
        { tier: 'poor', mods: {}, text: '先全拨下去，把钱留住，明年再想办法' }
      ]
    },

    /* ======================= D6 分管副职：监督与作风 ======================= */
    {
      id: 'fin.D6.c', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: { corrupt: true },
      title: '科里有人替企业跑拨款，被反映上来了',
      body: '有反映说科里的小{person}帮一家{org}催过{amount}的拨款，还跟着去吃过两次饭。他自己说是「正常工作对接」，你查了一下，那笔款的排序确实被往前提了。',
      slots: { person: { kind: 'person' }, org: { kind: 'org' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把情况报纪检，同时封存拨款排序和审批记录，按原顺序重排，向{org}说明办理时限' },
        { tier: 'good', mods: {}, text: '把这件事报纪检，同时把拨款排序的依据调出来核' },
        { tier: 'pass', mods: {}, text: '先找他谈一次，让他写说明，款项按原顺序重排' },
        { tier: 'poor', mods: { corrupt: 1 }, attr: { sub: -1 }, text: '压下去，科里提一句就算了，别把脸丢出去' }
      ]
    },
    {
      id: 'fin.D6.d', affair: 'clerical', phase: 6, roles: ['D'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '审计要来查{subject}的账，台账还没理齐',
      body: '审计组下周一进驻，要看{subject}这三年的拨付台账。科里现在的台账是按年装订的，跨年调阅得翻半天，还有两年的电子档只剩纸质。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '这{days}内按项目把{subject}台账重排到位，缺的凭证补齐、电子档同步，理完再自查一遍' },
        { tier: 'good', mods: {}, text: '这{days}内把人凑起来，按项目重排台账、补扫电子档' },
        { tier: 'pass', mods: {}, text: '把审计要的重点项目先理出来，其余的边查边找' },
        { tier: 'poor', mods: {}, text: '等他们来了再说，问到哪份找哪份' }
      ]
    },

    /* ---- 补池 2026-11-14：people（原 4 张，民生配额月月抽易重）---- */
    {
      id: 'fin.P6.d', affair: 'executive', phase: 6, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{count}个村的补贴没到账，村民代表坐在财政局不走',
      body: '耕地地力补贴发放卡了{days}，{count}个村的村民代表到政府要说法。政策一分不差，指标文件却还压在科室里没走完签批，谁签的字、卡在哪一环，一时说不清。',
      slots: { count: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '签批流程倒查到每一环，当日走完，滞后原因与补发时限一并公告到村' },
        { tier: 'good', mods: {}, text: '先特事特办把补贴发了，流程规范事后补课' },
        { tier: 'pass', mods: {}, text: '让科室加急办理，口头答复村民代表「快了」' },
        { tier: 'poor', mods: {}, text: '对外统一口径说是上级指标没下达，先把人劝回去' }
      ]
    },
    {
      id: 'fin.E5.d', affair: 'service', phase: 5, roles: ['E'], size: 1, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '补贴改了线上申领，窗口前的队比原来还长',
      body: '惠民补贴改成手机端申领，年轻人十分钟办完，不会用智能手机的老人在窗口排到{count}号。有人替邻居代办，系统提示「身份存疑」退了件。{days}内要向上级报一份窗口运行情况报告。',
      slots: { count: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '保留线下窗口并设帮办岗，代办规则当日明确，运行数据如实上报' },
        { tier: 'good', mods: {}, text: '加派引导员，老人走人工通道，报告如实写问题' },
        { tier: 'pass', mods: {}, text: '报告写「总体平稳」，问题列入下轮整改' },
        { tier: 'poor', mods: {}, text: '建议上级暂停线上端，一切改回老办法' }
      ]
    }

  ], 'fin');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
