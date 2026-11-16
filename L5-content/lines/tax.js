/* ============================================================================
 * L5-content/lines/tax.js —— 税务条线
 * ----------------------------------------------------------------------------
 * 依据：P0296（第 7 条）——税收与社会保险费征收、纳税服务、税务稽查。
 *   垂直管理，不随地方块块任免，岗位数量少、口径专业，部门核心度一般档。
 *   社保费由税务征收，基金收支管理归口人社。
 *   主办典型：重点税源与减税降费落实、偷逃税稽查、社保费划转征收。
 *
 * 本线的味道：条条管理、垂直人事，地方上说得上话却管不着人。
 *   ① 数字就是立场：重点税源、减免台账、社保费对账，一笔一笔都要能对上
 *   ② 减税降费是政治任务，落实不到位比收不上税更麻烦
 *   ③ 稽查权在手，说情的多半是企业背后的地方关系，最难驳
 *
 * 8 张：C 3（C1/C4/C7）＋ D 2（D2/D5）＋ M 2（M3/M6）＋ E 1（E5），七阶段全覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'tax',
    name: '税务',
    tier: '一般',
    depts: ['税务局', '税务分局'],
    clusters: ['commerce_soe', 'statistics', 'office_affairs'],
    note: '垂直管理的条条部门：重点税源、减免落地、稽查与社保费划转，数字和口径就是全部政治'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、汇数）--- */
    {
      id: 'tax.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要重点税源名单，几户大户数据对不上',
      body: '省局要重点税源监控名单，一户纳税大户的账面数和申报数差着一截。分局让你{days}内把差异查清，写个说明一起报，含糊过去日后要对账。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调申报表、财务报表和发票数据逐项比对，差异逐笔写明原因，附说明一并报省局' },
        { tier: 'good', mods: {}, text: '先按申报数报，差异单独列一张表注明待核' },
        { tier: 'pass', mods: {}, text: '照往年的名单改改数据报上去' },
        { tier: 'poor', mods: {}, text: '把差异抹平，按申报数直接报，别多事' }
      ]
    },

    /* --- C4 审批执行（科员：纳税服务窗口）--- */
    {
      id: 'tax.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '小店来问能减哪几项，窗口答得前后不一',
      body: '一家小店来问今年能享哪几项减免，前台说的和公告上写的不一样。老板拿着一沓材料，问到底按哪条办，后面还排着几个人，都在听。 领导要求{days}内报到。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把适用条款逐条对着公告讲清楚，能当场办的办，办不了的给一张清单写明材料和对口人' },
        { tier: 'good', mods: {}, text: '留下电话，回去核一遍政策再答复，先把材料收下' },
        { tier: 'pass', mods: {}, text: '按前台的说法答复，让他回去等通知' },
        { tier: 'poor', mods: {}, text: '说不清楚，让他自己上网查或者去问别的窗口' }
      ]
    },

    /* --- C7 结果回写（科员：数据回写与对账）--- */
    {
      id: 'tax.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保费划转后头一个月，两边的数对不平',
      body: '社保费改由税务征收的头一个月，{days}内要出对账单。人社那边报的参保人数比系统里多出一截，两边都说自己的数没错，谁先改都得有人担着。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '把人社的参保明细和税务征收明细逐条比对，差异列出清单，两家会签确认后出对账单' },
        { tier: 'good', mods: {}, text: '按税务系统数出账，差异附说明发人社核对' },
        { tier: 'pass', mods: {}, text: '按人社报的数为准，先把单子出了' },
        { tier: 'poor', mods: {}, text: '两个数都不动，先拖着，等上级来问再说' }
      ]
    },

    /* --- D2 前置把关（分管副职：政策落实方案）--- */
    {
      id: 'tax.D2.a', affair: 'supervisory', phase: 2, roles: ['D'], size: 1, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '政策说是都落地了，还有企业没享到',
      body: '上级要减税降费落实情况报告，系统筛出一批应享未享的企业，有的不知道政策，有的怕招来查账不敢申请。分管让你拿个方案，把该退的退到位。 领导要求{days}内报到。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把应享未享名单分解到各分局，逐户上门辅导，退税走绿色通道，进度按周通报' },
        { tier: 'good', mods: {}, text: '给名单上的企业群发提醒，重点户电话通知，月底前办完大部分' },
        { tier: 'pass', mods: {}, text: '转发上级文件，让各分局自己落实' },
        { tier: 'poor', mods: {}, text: '把报告写得漂亮，说政策已全面落实，名单的事不提' }
      ]
    },

    /* --- D5 监督检查（分管副职：稽查定案）--- */
    {
      id: 'tax.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '稽查查出一户虚列成本，老板托人递了话',
      body: '一户商贸企业把成本和费用做虚了，票流、货流对不上，涉及税款{amount}。案子还在审理，老板已经托人递话，说愿意补税，只求别移送公安。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '按证据链定案，该补税罚款的依法处理，涉嫌犯罪的坚决移送，说情的登记在案一并报纪检' },
        { tier: 'good', mods: {}, text: '补税加滞纳金，罚款按低档，整改情况跟踪，暂不移送' },
        { tier: 'pass', mods: {}, text: '让他补税了事，罚款免了，案子结了' },
        { tier: 'poor', mods: {}, text: '接了他的话，越过审理程序自己拍板压卷，等风头过去做结案处理' }
      ]
    },

    /* --- M3 决策拍板（正职：欠税处置）--- */
    {
      id: 'tax.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2, cluster: 'office_affairs',
      source: 'key', urgency: 0, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '欠税大户要不要查封账户，会上争得厉害',
      body: '一户欠税企业账上没钱，厂房还在。查封能保住税款，可一停产就是上百号人没活干，地方上也会来问。班子成员分成两派，等你拍这一下。 领导要求{days}内报到。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '先核实企业资产和欠税成因，能分期的不查封，该保的税款办抵押担保，处置方案报上级备案' },
        { tier: 'good', mods: {}, text: '暂不查封，签分期缴纳协议，逾期再启动强制' },
        { tier: 'pass', mods: {}, text: '先封了再说，企业来闹再解封' },
        { tier: 'poor', mods: {}, text: '谁来说情就放一放，税款的事以后再说' }
      ]
    },

    /* --- M6 监督问责（正职：内部违纪核查）--- */
    {
      id: 'tax.M6.a', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'key', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '举报说有人给被查企业漏了口风',
      body: '举报说辖区一户企业被查前收到风声，把账重做了。线索指向一名老税管员，跟那家企业打了多年交道。上级要{days}内报初核结果，不能拖。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调取检查安排和通话记录，找相关人员逐一谈话，属实的移交纪检，不属实的书面澄清' },
        { tier: 'good', mods: {}, text: '先把那户企业的案子重查一遍，看账目有没有被动过' },
        { tier: 'pass', mods: {}, text: '找当事人谈一次话，让他写个说明报上去' },
        { tier: 'poor', mods: {}, text: '跟老同志通个气，让他自己想办法把事抹平' }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：测评与整改）--- */
    {
      id: 'tax.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '满意度测评回访，抽到的企业不接电话',
      body: '上级委托第三方做纳税人满意度测评，抽中的企业一半不接电话，接了的几家直说手续太繁。{days}内要出情况说明，分数太低会影响全局考核。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把抽中企业逐户再联系，能上门的上门，讲清流程和时限，测评结果如实上报并附整改措施' },
        { tier: 'good', mods: {}, text: '组织一次回访，把意见集中的几项先改' },
        { tier: 'pass', mods: {}, text: '让分局挨个打电话，请企业配合测评' },
        { tier: 'poor', mods: {}, text: '找几家关系好的企业替抽中的户答问卷' }
      ]
    }

  ], 'tax');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
