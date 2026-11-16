/* ============================================================================
 * L5-content/lines/tax-more7.js —— 税务线补写 7 张（基准批 4:1:1:2，25→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'tax'。
 * 本批构成：own 3 / bureau 1 / cross 1 / people 2。
 * 本线味道：发票是纸，税是钱，征纳之间隔着一张看得见却撕不破的脸。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：留抵退税台账核对）--- */
    {
      id: 'tax.C1.f', affair: 'clerical', line: 'tax', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '留抵退税台账复核，{amount}退税的进项链条对不上',
      body: '留抵退税台账复核：一笔{amount}的退税，企业进项发票里有{amount}来自后来的走逃户，链条存疑。退税已到账，追回还是放行，台账意见{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '暂缓同类业务办理，走逃户链条发函协查，能证实的启动追缴，台账如实反映风险敞口' },
        { tier: 'good', mods: {}, text: '发函上游主管税务机关协查，回函前该企业退税逐笔审核' },
        { tier: 'pass', mods: {}, text: '系统比对是概率预警，备注「已关注」报出' },
        { tier: 'poor', mods: {}, text: '退税都退了，台账把这几笔摘出去别写' }
      ]
    },

    /* --- D5 处置（own：走逃户欠税追缴）--- */
    {
      id: 'tax.D5.c', affair: 'clerical', line: 'tax', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 2, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '欠税{amount}的老板失联了，名下还挂着三家开票企业',
      body: '欠税{amount}的企业法人失联，名下新注册的三家公司仍在对外开票。追缴走程序要{days}，继续开票窟窿还会大。强制措施、非正常户认定、新户管控，处置意见要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '认定非正常户并公告，新户开票限额即控，欠税走追缴程序同步录入重大税收违法名单' },
        { tier: 'good', mods: {}, text: '新户先限额管控，欠税按程序催缴并报强执' },
        { tier: 'pass', mods: {}, text: '按流程发催缴文书，人找不到就先挂账' },
        { tier: 'poor', mods: {}, text: '人都跑了追不回来，报表上把欠税做成「待核销」' }
      ]
    },

    /* --- D2 方案与部署（own：稽查虚开案件定性）--- */
    {
      id: 'tax.D2.c', affair: 'clerical', line: 'tax', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '稽查案子定性会，虚开{amount}是补税了事还是移送',
      body: '稽查发现某贸易公司虚开发票{amount}，账面看是「富余票」代开。企业主动补税态度好，但下游{cnt}户受票方尚未核查。定性会要你表态：补罚了结，还是移送。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '按程序先查下游再定性，涉嫌犯罪的依法移送，不因补税态度折抵移送标准' },
        { tier: 'good', mods: {}, text: '补罚到位后移送线索，附下游核查建议清单' },
        { tier: 'pass', mods: {}, text: '补税加罚款了结，下游的事下个专项再看' },
        { tier: 'poor', mods: {}, text: '税补齐了就是好企业，案卷写轻一点结了' }
      ]
    },

    /* --- E5 要素与资金配置（bureau：减税降费专项督导）--- */
    {
      id: 'tax.E5.b', affair: 'supervisory', line: 'tax', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省局减税降费督导在即，{amount}户该退未退挂在账上',
      body: '省局专项督导下周进场，自查发现{amount}户符合条件该退未退，卡在销户资料不全和系统权限两类问题。督导材料、补退方案都要在{days}内定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '督导前集中补退到位，权限问题报市局开通绿色通道，督导材料如实说明成因与追责安排' },
        { tier: 'good', mods: {}, text: '先补退资料齐全户，缺口户列清单限期办结' },
        { tier: 'pass', mods: {}, text: '材料写「正在有序推进」，督导组来了再现场解释' },
        { tier: 'poor', mods: {}, text: '该退的拖着又不生息，等督导过了再说' }
      ]
    },

    /* --- M3 跨部门协调（cross：破产重整税收债权）--- */
    {
      id: 'tax.M3.b', affair: 'executive', line: 'tax', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '破产企业的{amount}欠税，法院说申报过了债权期限',
      body: '{dept}辖区一家制造企业破产重整，欠税{amount}。法院复函：债权申报期已过，按程序只能作普通债权后位清偿，可能分文不回。申报经办换了三任人。补申报的口子开不开，要和法院坐下来谈。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '与法院专题会商：核查逾期成因，确属机关责任的申请补报，企业恶意避债的证据同步固定' },
        { tier: 'good', mods: {}, text: '向法院提交逾期情况说明争取补报，同步对担保财产行使优先权' },
        { tier: 'pass', mods: {}, text: '按法院复函口径办，欠税转待核销台账' },
        { tier: 'poor', mods: {}, text: '人都换了几任谁也说不清，别去碰法院的钉子' }
      ]
    },

    /* --- C4 审批执行（people：办税大厅系统故障）--- */
    {
      id: 'tax.C4.f', affair: 'service', line: 'tax', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '办税大厅系统瘫痪一小时，{amount}人堵在窗口',
      body: '申报期最后一天，金税系统瘫痪{days}，大厅{amount}人滞留，有人要赶末班车去外地投标。系统恢复时间没人说得准，现场开始拍视频。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '启动应急预案：当场承诺申报期顺延并留痕，发掌上渠道公告，滞留业务手工受理登记、系统恢复后补录' },
        { tier: 'good', mods: {}, text: '公开致歉并承诺顺延，引导线上办理分流' },
        { tier: 'pass', mods: {}, text: '挂「系统故障请稍候」的牌子，让大家再等等' },
        { tier: 'poor', mods: {}, text: '系统的事归上面管，让纳税人改天再来' }
      ]
    },

    /* --- D5 处置（people：个体户发票投诉）--- */
    {
      id: 'tax.D5.d', affair: 'service', line: 'tax', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '个体户投诉领发票「跑四趟、退三回」',
      body: '{person}经营小餐馆，申请发票四次被退：一次缺租赁合同、一次缺流水、一次说系统里地址不符——可他每月都在交税。投诉信写到{dept}，附了四次退件的截图。',
      slots: { person: { kind: 'person' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按守信便利化原则当日办结并登门致歉，四次退件逐笔复盘，退件口径全区统一发文纠偏' },
        { tier: 'good', mods: {}, text: '专人帮办一次办结，退件理由书面说明' },
        { tier: 'pass', mods: {}, text: '让经办再核一遍，材料齐了自然给办' },
        { tier: 'poor', mods: {}, text: '小餐馆用不了那么多发票，严一点没坏处' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
