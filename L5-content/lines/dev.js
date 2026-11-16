/* ============================================================================
 * L5-content/lines/dev.js —— 条线「发展改革」（发改口）
 * ----------------------------------------------------------------------------
 * 19 格外务 × 1 张 + 8 张内务 + M2-6 补厚 21 张 = 48 张。
 * 这一线的味道是「入库、进盘子、批不批、钱从哪来」：
 *   规划立项、可研批复、中央预算内投资、专项债、重点项目调度、
 *   概算调整、能耗指标、价格与听证、以工代赈、营商环境。
 * 口头禅：「先看能不能进盘子」「钱出在哪个科目」。
 * 口径：模板不写结算数值，只写谁、卡在哪、三个选项分别是什么档。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'dev',
    name: '发展改革',
    tier: '核心',
    depts: ['县发展改革委员会', '市发展改革委员会', '省发展改革委员会'],
    clusters: ['tech', 'commerce_soe', 'urban', 'transport', 'agri_water', 'statistics', 'supply'],
    note: '发改口：规划、立项、投资计划、项目审批、专项债与中央预算内投资、能耗指标、价格监测；本线只做前期与调度，不主办具体施工与执法'
  });

  ST.content.addTemplates([

    /* ======================= C 科员／经办：手上过的活 ======================= */

    /* --- C1 动议酝酿 --- */
    {
      id: 'dev.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '申报{subject}试点，{days}内要摸底',
      body: '市里下来一个函，问县里愿不愿意申报{subject}试点，{days}内报个数。主任把函转给你：能不能干、干得起来干不起来，得有个说法。你打电话问了一圈，有两家企业说去年也报过，到现在没下文。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把报过的企业叫来问清去年卡在哪，连同摸底数写成半页纸报上去' },
        { tier: 'good', mods: {}, text: '按函里的口径一家家打电话核，愿不愿意、有没有基础，照实填' },
        { tier: 'pass', mods: {}, text: '挑几家像样的填个表，先把数凑齐报上去' },
        { tier: 'poor', mods: {}, text: '先报「有基础、有意愿」，具体数据回头再补' }
      ]
    },

    /* --- C4 审批执行 --- */
    {
      id: 'dev.C4.a', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的开工报审，少了三样材料',
      body: '{dept}送来{project}的开工报审，缺用地预审、施工图审查、资金落实证明。经办人说先开工后补——季度集中开工仪式定在{place}，市里要来拍镜头，{days}内必须有个结果。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把缺的三样列成清单当面交待，同时把「能不能先开工、风险在哪」书面报给分管领导' },
        { tier: 'good', mods: {}, text: '缺一件退一件，让他们补齐再来，仪式改到下一批' },
        { tier: 'pass', mods: {}, text: '先收下挂「办理中」，等仪式过了再退' },
        { tier: 'poor', mods: {}, text: '在系统里点了通过，材料让他们事后补' }
      ]
    },

    /* --- C5 要素与资金配置 --- */
    {
      id: 'dev.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的概算调增，报告压在你手里',
      body: '施工方报来{project}概算调增{amount}，理由是砂石料涨价。按规定超过比例要报原审批部门，但{dept}说工期等不起，让你先把材料「过一下」。你只是核数字的那个人。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '调增依据逐项复核，缺现场签证的退回，按程序报原审批部门' },
        { tier: 'good', mods: {}, text: '出一份复核意见，把风险点写清楚，交领导定' },
        { tier: 'pass', mods: {}, text: '按他们的说法把数字核一遍，能对上就签' },
        { tier: 'poor', mods: { overreach: 1 }, text: '自己拍板，让施工方按调增后的数先干起来' }
      ]
    },

    /* --- C7 结果回写 --- */
    {
      id: 'dev.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的月报和现场对不上',
      body: '重点项目月报里{project}填的是「主体完工」，你上周去现场，二层还在支模板。打电话问，{dept}说「按形象进度估的，往年也这么填」。这个月市里要拿这张表排名。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按现场实拍把进度改回来，同时把「估进度」这个填报口径写成一条建议报上去' },
        { tier: 'good', mods: {}, text: '让{dept}重新报一次，附现场照片' },
        { tier: 'pass', mods: {}, text: '按他们报的数走，备注一句「数据由项目单位提供」' },
        { tier: 'poor', mods: {}, text: '顺手把数字往上抹一点，反正没人真到现场核' }
      ]
    },

    /* ======================= D 分管副职：把口径与火候 ======================= */

    /* --- D1 动议酝酿 --- */
    {
      id: 'dev.D1.a', affair: 'deliberative', phase: 1, roles: ['D'], size: 1.0, cluster: 'tech',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '「{subject}得搞一搞」，怎么搞没人说',
      body: '会上分管领导提了一句「{subject}得搞一搞」，没说怎么搞。科室拟了个方向，让你定调子。旁边财政的人在算钱，说今年盘子已经满了，能进也就是个「前期」。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '让科室做两页纸的比较：进盘子怎么进、不进怎么保，把资金来源一并带上会' },
        { tier: 'good', mods: {}, text: '先立个前期项目，把可研和选址做起来，钱的事明年再说' },
        { tier: 'pass', mods: {}, text: '口头应下，让科室先写个思路放着' },
        { tier: 'poor', mods: {}, text: '先答应领导「没问题」，具体怎么落地以后再说' }
      ]
    },

    /* --- D2 前置把关 --- */
    {
      id: 'dev.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的可研，卡在用地这一条',
      body: '开发区报来{project}可研，总投资{amount}。翻到用地预审那页，只有一张管委会的说明，没有自然资源部门的正式意见。开发区主任打来电话，说这块地「上面已经默许了」，让你先批。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回，把用地预审写成批复的前置条件，意见抄送自然资源部门' },
        { tier: 'good', mods: {}, text: '附条件批复，明确「取得用地预审后方可开工」' },
        { tier: 'pass', mods: {}, text: '让开发区补一份承诺函，先走流程' },
        { tier: 'poor', mods: { overreach: 1 }, text: '相信「上面默许」，直接把可研批了' }
      ]
    },

    /* --- D4 审批执行 --- */
    {
      id: 'dev.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的施工许可卡了三个月',
      body: '一个保障房项目，施工许可在你这道卡了三个月。立项批的总投资和现在报的差了{amount}，住建说是我们批少了，我们说他们改图没报。工地上的塔吊都生锈了，{dept}天天来问。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把三方叫到一张桌子上，按现状出变更批复，责任各写各的，先把工开了' },
        { tier: 'good', mods: {}, text: '按程序走概算调整，先出会议纪要明确谁改、谁认' },
        { tier: 'pass', mods: {}, text: '让他们重新报一版，从头走流程' },
        { tier: 'poor', mods: {}, attr: { sub: -1, net: -1 }, text: '谁也别批，等他们自己协调好再来' }
      ]
    },

    /* --- D5 要素与资金配置 --- */
    {
      id: 'dev.D5.a', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '中央预算内投资的{amount}，给谁',
      body: '一批中央预算内投资下来，{amount}，方向是{subject}。报上来的项目有七个，盘子只装得下四个。其中一个项目单位{org}的老板上周请你吃过饭，席间说「该打点的都懂」。名单明天上会。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' }, org: { kind: 'org' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按评审得分排序，评分表和排序理由一并上会，打招呼的事记在会议记录里' },
        { tier: 'good', mods: {}, text: '按得分排前四，边缘的两个让它们合并申报' },
        { tier: 'pass', mods: {}, text: '各乡平衡一下，每家分一点，谁也不得罪' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '把{org}的项目往前挪两位，反正分数差得不多' }
      ]
    },

    /* --- D6 监督问责 --- */
    {
      id: 'dev.D6.a', affair: 'executive', phase: 6, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}审计查出的问题，总得有人认',
      body: '审计报告下来，{project}有{amount}的支出没有合同支撑，还有一笔付给了关联公司。项目单位说是「当时抢工期」。审计要求{days}内整改到位并追究责任。分管的人是你。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐笔核清，该追回的追回，该移交的移交，整改报告里把制度漏洞一并写上' },
        { tier: 'good', mods: {}, text: '让项目单位退回违规支出，出个整改方案，责任人谈话提醒' },
        { tier: 'pass', mods: {}, text: '出个整改报告，写「已完善制度」' },
        { tier: 'poor', mods: {}, text: '把责任推给已经调走的那个经办人' }
      ]
    },

    /* ======================= E 常务副职：调度、推进、兜底 ======================= */

    /* --- E2 前置把关 --- */
    {
      id: 'dev.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '能耗指标只剩一点，{org}在等一句话',
      body: '今年新上的{org}要用电，能耗指标盘子里只剩一点点。工信说这家是纳税大户不能停，统计说去年的基数还没核完、报上去对不上。两边都要你出面协调，企业天天来问。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两家叫来对一次账，先把基数核准，再按「保重点、压一般」排个序' },
        { tier: 'good', mods: {}, text: '先给{org}批一部分，剩下的等统计口径统一了再说' },
        { tier: 'pass', mods: {}, text: '让企业自己去找工信，我们只管汇总' },
        { tier: 'poor', mods: {}, text: '谁催得急就给谁，先把字签了' }
      ]
    },

    /* --- E3 决策拍板 --- */
    {
      id: 'dev.E3.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的选址，两个方案摆在桌上',
      body: '{project}的选址有两个方案：靠城区这块拆迁贵但配套好，靠园区那块便宜但通勤远。住建倾向第一个，财政倾向第二个，因为第一个多出{amount}征拆。会上要定一个方案。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '让两家各出一页成本对比，把全生命周期算进去，当场定方案并明确谁负责' },
        { tier: 'good', mods: {}, text: '按财政意见定第二个，同时要求做通勤配套' },
        { tier: 'pass', mods: {}, text: '报常委会定，我们只提供材料' },
        { tier: 'poor', mods: { overreach: 1 }, text: '绕过会，先按第一个定下来，让发改直接出方案' }
      ]
    },

    /* --- E5 要素与资金配置 --- */
    {
      id: 'dev.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{amount}的专项债，钱到了花不出去',
      body: '上个月{amount}的冷链物流专项债到账，两个月支出进度还没到一成。{dept}说征地没谈下来，施工队进不了场。省里按月通报支出进度，慢的下次要扣额度，明年这个县就别想再报了。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, text: '把项目单位、财政、自然资源叫到一起，排一张「哪天解决什么」的表，一周一调度' },
        { tier: 'good', mods: {}, text: '先干{project}里能干的标段，资金分块支出，进度报实' },
        { tier: 'pass', mods: {}, text: '让{dept}写个说明，进度报个估数先应付通报' },
        { tier: 'poor', mods: {}, text: '让{dept}把没开工的标段先「形象开工」，拍几张照片顶上去' }
      ]
    },

    /* --- E7 结果回写 --- */
    {
      id: 'dev.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '以工代赈的{project}，验收组明天到',
      body: '{project}是易地搬迁后续扶持项目，{amount}，用工主要用搬迁群众。台账上写着发了{amount}的劳务报酬，现场能拿出签领字的只有一半。施工方说「有的人不识字，代签的」。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '连夜把签领补实，能联系上的当面核，核不实的从台账里剔掉，验收时主动说明' },
        { tier: 'good', mods: {}, text: '让施工方补一份情况说明，把代签的名单列清楚' },
        { tier: 'pass', mods: {}, text: '按台账交，验收组问起就说「正在补」' },
        { tier: 'poor', mods: {}, text: '让{org}连夜找人补签字，日期往前写' }
      ]
    },

    /* ======================= M 行政正职：定方向、上会、担责 ======================= */

    /* --- M3 决策拍板 --- */
    {
      id: 'dev.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}上不上，常委会等政府一句话',
      body: '一个{amount}的{project}谈了三轮，投资方{org}要求政府出配套、给土地，还要承诺回购。财政说兜不住，发改说这是这些年最大的一笔产业投资，错过了就没了。明天常委会，政府要拿明确意见。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '让发改、财政、司法各出书面意见，把回购条款的法律风险摆明，定「谈可以，承诺不行」' },
        { tier: 'good', mods: {}, text: '原则同意，把配套和回购改成「按进度、按绩效」分期给' },
        { tier: 'pass', mods: {}, text: '报「原则同意、具体条款再谈」，把球踢回谈判桌' },
        { tier: 'poor', mods: {}, text: '先签框架协议再说，反正细节还能改' }
      ]
    },

    /* --- M5 要素与资金配置 --- */
    {
      id: 'dev.M5.a', affair: 'deliberative', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '{amount}的盘子怎么切，名单在你手上',
      body: '{place}的城市更新专项{amount}，报上来的项目排了长队。{cadre}上周专门来了一趟，说某条街的改造「是老书记盯着的」，让你照顾一下。评审排序表上，那条街排在第九。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, cadre: { kind: 'cadre' } },
      opts: [
        { tier: 'great', mods: {}, text: '把排序和评审意见原样上会，谁来打招呼记在会议记录里' },
        { tier: 'good', mods: {}, text: '按排序切，先定前四，剩下的进备选库' },
        { tier: 'pass', mods: {}, text: '每家分一点，把矛盾摊薄' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '把那条街提到第四，理由写「领导关注、群众呼声高」' }
      ]
    },

    /* --- M6 监督问责 --- */
    {
      id: 'dev.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省里督办的{project}，要问责到人',
      body: '{project}批下来两年没开工，{amount}的资金一直趴在账上。省发改委督办要求{days}内报处理结果，包括「是否追究相关责任人」。当年是上一任定的，签字的几个人两个调走了、一个快退了。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把决策过程调出来逐环复盘，该谁的写谁，同时报一个项目处置方案' },
        { tier: 'good', mods: {}, text: '先报项目处置意见，责任人按程序移交纪检，不自己定性' },
        { tier: 'pass', mods: {}, text: '报「因客观原因未开工」，说已约谈项目单位' },
        { tier: 'poor', mods: {}, text: '把责任写成「前期论证不充分」，一笔带过' }
      ]
    },

    /* ======================= P 委员会中央主席：定盘子、管方向 ======================= */

    /* --- P2 前置把关 --- */
    {
      id: 'dev.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '常委会前，{cadre}送来一份补充说明',
      body: '明天常委会要过{project}的立项。今天下午{cadre}拿着一份「补充说明」来找你，说这个项目的投资方是他老同学的，希望「会上多支持」。材料里夹着一张没走完评审的程序说明。',
      slots: { cadre: { kind: 'cadre' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, text: '把材料退回，要求补齐评审再上会，会上先议程序再议项目' },
        { tier: 'good', mods: {}, text: '会上把程序问题点出来，让政府补材料后再议' },
        { tier: 'pass', mods: {}, text: '会照开，把这个项目放到「下次再议」' },
        { tier: 'poor', mods: {}, text: '会上带一句「这个项目我看可以」，让下面去补程序' }
      ]
    },

    /* --- P3 决策拍板 --- */
    {
      id: 'dev.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的盘子，常委会上要不要动',
      body: '政府报上来的{project}方案，总投资{amount}，分三年实施。一种意见说先干一期看效果，一种说一次成型免反复。政府主要负责同志倾向一次成型。你是主持人，散会前得有个说法。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '让两种意见各写清「三年后是什么样」，定「一次规划、分期实施」，并把决策记进纪要' },
        { tier: 'good', mods: {}, text: '按政府意见定，但明确「二期开工前须再上会」' },
        { tier: 'pass', mods: {}, text: '原则通过，让政府细化后再报' },
        { tier: 'poor', mods: { overreach: 1 }, text: '当场定了总投资，散会后让发改照这个数直接出批复，不再上会' }
      ]
    },

    /* --- P6 监督问责 --- */
    {
      id: 'dev.P6.a', affair: 'executive', phase: 6, roles: ['P'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '统计数据被省里点名，板子打谁',
      body: '省统计核查发现，{place}去年{subject}的增速和用电、税收对不上，差得离谱。市里要求「严肃处理」。分管副县长说数据是统计局报的，统计局说数是县里定的。常委会上要有个态度。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '让纪委和统计组成联合核查组，先把数核准再谈责任，全程留痕' },
        { tier: 'good', mods: {}, text: '责成政府向市里作书面检查，对统计局局长诫勉谈话' },
        { tier: 'pass', mods: {}, text: '开个会强调「今后要实事求是」，不作处理' },
        { tier: 'poor', mods: {}, text: '让统计局把数改一改，重新报一版「口径说明」' }
      ]
    },

    /* ======================= 内务（scope: internal）=======================
     * 部门自己的事：文稿、盖章、报销、总结、分工、接待、值班。
     * size 一律 0.5，结算时不产生政绩。id 接在各格 .a 之后用 .b。
     * ================================================================== */

    {
      id: 'dev.C1.b', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '落实意见的三份初稿，口径各不相同',
      body: '上级文件下来，要求{days}内出本级落实意见。你把{dept}和两个兄弟单位的初稿收上来：同一条要求，一家写「原则上」，一家写「必须」，还有一家干脆没提。谁也不敢改谁的字。',
      slots: { days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把三份稿并排摊开，逐条标出分歧，约三家一起过一遍再落笔' },
        { tier: 'good', mods: {}, text: '按上级原话统一口径，分歧处留一句「按上级规定执行」' },
        { tier: 'pass', mods: {}, text: '以牵头的{dept}稿为准，其余照抄' },
        { tier: 'poor', mods: {}, text: '三段拼在一起，谁也不得罪，语句通不通不管' }
      ]
    },
    {
      id: 'dev.C4.b', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一份要盖章的函，跑了两天没出去',
      body: '一份给{dept}的商洽函，要盖委里的章。办公室说「领导没签」，领导说「办公室没送」，你在中间来回跑了三趟。对方催得紧，说{days}内不到就按我们的意见办了。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把签批单追到具体环节，找领导当面签，送章时把回执一并带回' },
        { tier: 'good', mods: {}, text: '按流程重新走一遍，附一份情况说明' },
        { tier: 'pass', mods: {}, text: '先把电子版发过去让对方用，盖章件后补' },
        { tier: 'poor', mods: {}, text: '搁着，等领导想起来再说' }
      ]
    },
    {
      id: 'dev.C5.b', affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '调研经费报不下来，科里已经垫了',
      body: '上个月出差调研，{amount}的费用是科里两个人先垫的。财务说预算科目里没有这一项，要么走「其他支出」，要么等下一年。垫钱的人已经开始问了。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '找财务一起把科目对清楚，按调研费重新归集，能报的先报' },
        { tier: 'good', mods: {}, text: '走「其他支出」，写清用途，把凭证补齐' },
        { tier: 'pass', mods: {}, text: '先报一部分，剩下的等年底统一处理' },
        { tier: 'poor', mods: {}, text: '让大家再等等，反正也不是第一次了' }
      ]
    },
    {
      id: 'dev.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年终总结要把没干成的事写成「推进中」',
      body: '写年度工作总结，主任交代：没完成的别说没完成，写「正在推进」。你手里三件事确实停了：一个规划没批、一个项目没开工、一个{dept}报上来的试点没落地。上级要拿这份总结去评优。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把三件事的真实卡点单列一节，附下一步打算，先给主任看' },
        { tier: 'good', mods: {}, text: '写成「正在推进」，但把卡点记进内部台账备查' },
        { tier: 'pass', mods: {}, text: '按主任说的写，不加不减' },
        { tier: 'poor', mods: {}, text: '顺手把进度往前挪一截，反正没人核' }
      ]
    },
    {
      id: 'dev.D1.b', affair: 'deliberative', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个科室抢{subject}，谁都不接另一半',
      body: '机构改革后，{subject}的审批和监管分在两个科室。审批的说我只管批，监管的说没批过我不管。企业来办事，两边互相推。主任让你把这条界划清楚。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两个科室叫来把流程画一遍，界线上会定，定完写进职责清单' },
        { tier: 'good', mods: {}, text: '暂定审批科室牵头、监管配合，试行半年再看' },
        { tier: 'pass', mods: {}, text: '报编办，等「三定」方案明确' },
        { tier: 'poor', mods: {}, text: '让他们自己商量，商量不通再说' }
      ]
    },
    {
      id: 'dev.D2.b', affair: 'clerical', phase: 2, roles: ['D'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '要报市里的材料，数字前后对不上',
      body: '科室报上来的材料，第三页写「增长较快」，附表里是负增长。你问，经办人说前面那句是去年的稿子带过来的。明天上午就要报市里，{dept}那边还在等这边的口径。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '让人连夜把正文和附表逐句对一遍，所有数字标明出处' },
        { tier: 'good', mods: {}, text: '把明显矛盾的那句删掉，附表照报' },
        { tier: 'pass', mods: {}, text: '让{dept}自己再核一遍，核完就签' },
        { tier: 'poor', mods: {}, text: '来不及了，先报上去，错了再说明' }
      ]
    },
    {
      id: 'dev.D4.b', affair: 'clerical', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '值班表排到第三版，群里还在吵',
      body: '节假日值班表排了三版：第一版{person}要回老家，第二版有人孩子考试，第三版两个人干脆没回话。上级要求值班双人在岗、电话随时通。明天就放假了。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「确有困难先提、剩下轮值」重排一次，把替补和带班领导一并定下来' },
        { tier: 'good', mods: {}, text: '按上一版定，谁不来自己找人替，报备即可' },
        { tier: 'pass', mods: {}, text: '先发出去，有人提再说' },
        { tier: 'poor', mods: {}, text: '把自己排成「电话值班」，人不来' }
      ]
    },
    {
      id: 'dev.D5.b', affair: 'executive', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级来调研，接待标准又抬了一档',
      body: '{dept}来调研，办公室拟的方案里中午安排在定点饭店，标准比规定高一档，还多加了两个陪同。理由是「人家上次也是这么接待的」，钱从办公经费出。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按标准压回去，陪同按对口原则减到最少，把规定附在方案后面' },
        { tier: 'good', mods: {}, text: '按标准执行，把加的菜和陪同去掉，跟对方解释一句' },
        { tier: 'pass', mods: {}, text: '照方案办，账走「会议费」' },
        { tier: 'poor', mods: {}, text: '不仅照办，还多加一道菜，说不能让上级觉得寒酸' }
      ]
    },

    /* ====================================================================
     * M2-6 变体补厚：D6 补 1 张；E2/E3/E5/E7、M3/M5/M6、P2/P3/P6 各补 2 张。
     * 这一批全是外务，主题避开已有稿：项目稽察、可研评审「原则通过」、
     * 储备粮轮换、EPC 与分开招标、储备肉投放、中央预算内分解、
     * 用地指标分配、营商环境评价整改、项目后评价、招商条件、片区开发模式、
     * 国债资金分配、应急物资扩储、投资额重复报送、围标举报、隐性债务回购、
     * 规划纲要列不列、汛期水毁与预备费、开发区合分、招商官司、晒太阳项目。
     * ==================================================================== */

    /* --- D6 监督问责 --- */
    {
      id: 'dev.D6.d', affair: 'clerical', phase: 6, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '稽察组翻出{project}的变更，签批日期在开工之后',
      body: '省里项目稽察组翻出{project}的{amount}变更，签批日期比实际开工晚了两个月——先干后批。{dept}解释说「当时抢工期，事后补的手续」。反馈意见要求{days}内书面说明并明确责任人。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把变更台账和签批流水调出来逐笔核，按「先干后批」写清，责任人照实报，变更管理办法一并改' },
        { tier: 'good', mods: {}, text: '承认程序倒置，变更按程序重新报批，责任人谈话提醒，整改方案报稽察组' },
        { tier: 'pass', mods: {}, text: '写「因工期紧张同步办理」，责任放在项目单位' },
        { tier: 'poor', mods: {}, text: '让{dept}重出一份签批单，把日期往前挪两个月' }
      ]
    },

    /* --- E2 前置把关 --- */
    {
      id: 'dev.E2.b', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的评审意见写着「原则通过，建议补充」',
      body: '评审会开了三个小时，专家组长落笔是「原则通过，建议补充」，可用地预审和环评公示都还没走完。{dept}拿着这份意见来要批复，说「后面的手续边批边办」，申报窗口{days}内就关。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按专家意见逐条建台账，把用地预审、环评公示列为批复前置，向申报部门书面说明推迟理由' },
        { tier: 'good', mods: {}, text: '出附条件批复，写明取得前置要件后方可开工，先把申报位子占住' },
        { tier: 'pass', mods: {}, text: '按「原则通过」出批复，前置手续写进备注栏' },
        { tier: 'poor', mods: {}, text: '直接批复开工，要件让{dept}边办边补' }
      ]
    },
    {
      id: 'dev.E2.c', affair: 'deliberative', phase: 2, roles: ['E'], size: 1.0, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '储备粮轮换计划{days}内要报，仓容和价差都卡着',
      body: '上级要求{days}内报今年的储备粮轮换计划。粮库说仓容只够轮一半，购销企业说轮换价差{amount}没人认账，财政说没这项预算。三个单位都在等你一句话。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把粮库、购销企业、财政叫来核仓容和价差，出「先轮多少、缺口怎么补」的方案上会' },
        { tier: 'good', mods: {}, text: '先按仓容轮一半，价差走粮食风险基金，缺口写进明年预算' },
        { tier: 'pass', mods: {}, text: '按上级口径把计划报满，缺口在备注里写「待落实」' },
        { tier: 'poor', mods: {}, text: '计划照报满，让粮库自己想别的办法腾仓' }
      ]
    },

    /* --- E3 决策拍板 --- */
    {
      id: 'dev.E3.b', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'transport',
      source: 'key', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}用EPC还是分开招标，两边都有理',
      body: '{project}总投资{amount}，工期压得紧。城投主张EPC总承包，说能省两个月；{dept}说EPC把设计和施工捆在一起，概算没法控，还容易围标。明天上会定建设模式。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '让两家各写一页风险清单和控制措施，定EPC但把概算上限、设计变更权限写进合同' },
        { tier: 'good', mods: {}, text: '按传统方式分开招标，工期顺延两个月，先把招标文件和评标办法做实' },
        { tier: 'pass', mods: {}, text: '报上级发改部门请示建设模式，等答复再定' },
        { tier: 'poor', mods: { overreach: 1 }, text: '按城投意见定EPC，招标文件让城投自己拟，我们只看结果' }
      ]
    },
    {
      id: 'dev.E3.c', affair: 'executive', phase: 3, roles: ['E'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '猪肉一天一个价，投不投储备肉等你拍板',
      body: '{place}的猪肉零售价一周涨了两成，监测点报上来说冷库还有{amount}的储备肉。商务主张投放，养殖户说一投就砸价、明年没人养，媒体已经在问。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先定点投放一小批，把生猪存栏和调运数据摆出来，一周一评估，报市里备案' },
        { tier: 'good', mods: {}, text: '按预案投放，同步向养殖户解释，价格回落到区间就停' },
        { tier: 'pass', mods: {}, text: '先观察三天，让监测点加密采价，暂不投放' },
        { tier: 'poor', mods: {}, text: '全额投放，先把舆情压下去，养殖户那边顾不了' }
      ]
    },

    /* --- E5 要素与资金配置 --- */
    {
      id: 'dev.E5.b', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '中央预算内{amount}，{days}内要分解到项目',
      body: '中央预算内投资{amount}下来了，要求{days}内分解到具体项目并报省里备案。储备库里的项目一半要件不齐，{dept}说先把钱分下去、要件后补，不然额度收回。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '要件齐的先分解，不齐的列清单限期补齐，同时向省里说明申请保留额度' },
        { tier: 'good', mods: {}, text: '按储备库排序分解，附条件：要件不齐不开工、不拨付' },
        { tier: 'pass', mods: {}, text: '先把钱按乡镇平均分下去，要件后面统一补' },
        { tier: 'poor', mods: {}, text: '按{dept}说的先把额度分完，要件让他们事后补' }
      ]
    },
    {
      id: 'dev.E5.c', affair: 'executive', phase: 5, roles: ['E'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '用地指标只剩一点，两个园区都在等',
      body: '今年新增建设用地指标只剩一点，{org}的二期和另一个园区的标准厂房都要地。{org}的负责人上周来汇报，走的时候留下一个信封，说「指标的事多费心」。分配方案下周上会。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '按投资强度、亩均税收排序，指标跟着项目走，信封原样退回并报告' },
        { tier: 'good', mods: {}, text: '按排序分，两家各给一部分，明确「谁先开工谁先用」' },
        { tier: 'pass', mods: {}, text: '让两个园区自己协商，协商不成按报来时间先后排' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '指标给{org}，信封收下，方案里写「重点项目优先」' }
      ]
    },

    /* --- E7 结果回写 --- */
    {
      id: 'dev.E7.b', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '营商环境评价掉了六位，整改清单要认领',
      body: '省里营商环境评价结果出来，{place}比去年掉了六位，{dept}牵头的「办理建筑许可」排在后面。要求{days}内报整改清单，每条都得有责任单位和时限。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按指标逐项找差距，把「哪一环多花了几天」写清，牵头单位照实认领' },
        { tier: 'good', mods: {}, text: '按评价报告列整改清单，能马上改的三条先落地，其余定时限' },
        { tier: 'pass', mods: {}, text: '照抄去年的整改清单，改个日期报上去' },
        { tier: 'poor', mods: {}, text: '写「受客观因素影响」，让{dept}去找评价机构沟通' }
      ]
    },
    {
      id: 'dev.E7.c', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'transport',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的后评价：效益没达到立项时说的',
      body: '{project}通车两年，后评价报告写得很直白：车流只有立项预测的六成，{amount}的投资回收期拉长了一倍。省里要求报送处理意见，包括「是否追究前期论证责任」。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把预测模型和实际数据摆在一起，写清偏差原因，提运营补短板措施，论证环节的问题照实写' },
        { tier: 'good', mods: {}, text: '如实上报偏差，附三条补救措施，论证责任交上级认定' },
        { tier: 'pass', mods: {}, text: '报「受外部环境影响」，补救措施写「加强运营管理」' },
        { tier: 'poor', mods: {}, text: '把预测模型重新算一版，让偏差看起来小一些' }
      ]
    },

    /* --- M3 决策拍板 --- */
    {
      id: 'dev.M3.b', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{org}要落地，条件开到了电价和土地',
      body: '{org}的{amount}项目谈到最后一轮，对方要三件事：土地按成本价、电价给优惠、政府配套建宿舍。{dept}算过账，前两项一年少收不少，第三项要新增支出。明天政府常务会要定。',
      slots: { org: { kind: 'org' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把三项条件逐条折算成财政账，依法能给的一次性给足，不能给的当场回绝，条件写进投资协议' },
        { tier: 'good', mods: {}, text: '土地按政策下限供地，电价按现有政策执行，宿舍由企业自建、政府协调' },
        { tier: 'pass', mods: {}, text: '原则同意落地，具体条款授权{dept}再谈' },
        { tier: 'poor', mods: { overreach: 1 }, text: '三件事全答应，先把协议签了把人留住，账以后再算' }
      ]
    },
    {
      id: 'dev.M3.c', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{place}的片区开发，要不要用「投资人+EPC」',
      body: '{place}片区开发要投{amount}，财政拿不出资本金。平台公司提了个方案：找投资人带资建设，政府分期回购。司法和审计都提醒过，这种模式容易变成隐性债务。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '让财政、审计、司法各出书面意见，能走专项债就走专项债，回购条款一律不签' },
        { tier: 'good', mods: {}, text: '改成「投资人+运营」，不做回购承诺，按绩效付费' },
        { tier: 'pass', mods: {}, text: '先做一期小范围试点，模式报省里请示' },
        { tier: 'poor', mods: { overreach: 1 }, text: '按平台方案签回购协议，账先挂在平台公司名下' }
      ]
    },

    /* --- M5 要素与资金配置 --- */
    {
      id: 'dev.M5.b', affair: 'deliberative', phase: 5, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '{amount}的国债资金，五个领域都在争',
      body: '超长期国债资金{amount}下来，水利、交通、管网、学校、医院五家都报了项目。{cadre}打过电话，说水利那批「是省里点名要保的」。政府常务会要定分配方案。',
      slots: { amount: { kind: 'money' }, cadre: { kind: 'cadre' } },
      opts: [
        { tier: 'great', mods: {}, text: '按项目成熟度和资金投向要求排序，评分表和排序理由一并上会，打招呼的事记进纪要' },
        { tier: 'good', mods: {}, text: '按成熟度排，前三个领域先给，剩下两个进储备库' },
        { tier: 'pass', mods: {}, text: '五家各分一部分，把矛盾摊薄' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '把水利往前挪，理由写「上级重点支持」' }
      ]
    },
    {
      id: 'dev.M5.c', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '应急物资储备要扩，钱从哪出',
      body: '省里要求按标准补足应急物资储备，{place}的库房只够一半，扩储要{amount}。财政说今年没有余量，应急说汛期就在眼前。储备清单和采购方式都要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先补最缺的三类物资，实物储备加协议储备，钱分两年列预算并报人大' },
        { tier: 'good', mods: {}, text: '今年先实物补一半，其余签协议储备，应急时优先调用' },
        { tier: 'pass', mods: {}, text: '把清单报上去，按现有库容放，缺口写进明年预算' },
        { tier: 'poor', mods: {}, text: '清单照抄省里的，库里有没有不管，先把台账做齐' }
      ]
    },

    /* --- M6 监督问责 --- */
    {
      id: 'dev.M6.b', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '固定资产投资被查出「一个项目报了两遍」',
      body: '省统计核查发现，{place}报的固定资产投资里有{amount}是同一个项目在两个乡镇各报了一遍。要求{days}内核实说明，是否追究责任由县里定。分管的人说「底下报数的不懂口径」。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐项目比对编码和合同，重复的全剔掉，报送流程改成「一项目一编码」' },
        { tier: 'good', mods: {}, text: '核减重复部分重新上报，对经办人批评教育，报省里说明' },
        { tier: 'pass', mods: {}, text: '核减重复数，写「系统原因造成重复」' },
        { tier: 'poor', mods: {}, text: '把两个乡镇的报表调一调，让数看起来对得上' }
      ]
    },
    {
      id: 'dev.M6.c', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}的招标被举报围标，纪委要材料',
      body: '有人实名举报{project}围标：三家投标单位的保证金从同一个账户转出，中标价{amount}只比概算低一点。纪委要政府提供招标全过程材料，并说明监管责任在哪一段。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '招标文件、评标记录、保证金流水全数移交，同步自查监管环节，该整改立刻整改' },
        { tier: 'good', mods: {}, text: '配合调查，暂停合同履行相关付款，等结论再定' },
        { tier: 'pass', mods: {}, text: '按要求提供材料，其余等纪委结论' },
        { tier: 'poor', mods: {}, text: '让招标代理把材料「整理」一下再交，重点标出评标专家责任' }
      ]
    },

    /* --- P2 前置把关 --- */
    {
      id: 'dev.P2.b', affair: 'executive', phase: 2, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '政府报来的{project}方案，夹了一条回购承诺',
      body: '明天常委会要过{project}，总投资{amount}。材料里有一条「政府按年化收益回购投资人股权」，财政没签意见，司法提示过这条可能构成隐性债务。政府主要负责同志说「先过会，细则再改」。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '会上先议这一条，把司法和财政意见摆出来，回购条款删掉再议项目' },
        { tier: 'good', mods: {}, text: '项目原则同意，明确「回购不得写入协议」，由政府重新报' },
        { tier: 'pass', mods: {}, text: '上会通过，回购条款记入「待进一步研究」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '当场拍板「回购可以谈」，让政府照这个意思去签约' }
      ]
    },
    {
      id: 'dev.P2.c', affair: 'executive', phase: 2, roles: ['P'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '规划纲要把{project}写不写进去',
      body: '规划纲要草案正在征求意见，{dept}要求把{project}列为「重大工程」，可项目还没立项、投资来源也没落实。写进去等于给了一个长期承诺；不写，项目单位说「后面就排不上了」。',
      slots: { dept: { kind: 'dept' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「已立项、有资金来源」筛，够格的进重大工程清单，其余进项目储备库' },
        { tier: 'good', mods: {}, text: '写进「谋划类」而不是「实施类」，注明「条件成熟后启动」' },
        { tier: 'pass', mods: {}, text: '按{dept}意见写进去，加一句「具体以批复为准」' },
        { tier: 'poor', mods: {}, text: '全写上，规划本来就是管方向的，将来再说' }
      ]
    },

    /* --- P3 决策拍板 --- */
    {
      id: 'dev.P3.b', affair: 'executive', phase: 3, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 2, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '汛期水毁修复，要不要动预备费',
      body: '一场暴雨冲了{place}三段河堤、两座桥，修复要{amount}。财政说预备费只够一半，其余要么追加预算，要么等明年。群众已经在问什么时候修，常委会上要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 0.5 }, text: '先保堤防和桥，按轻重缓急排序，缺的钱预备费加向上争取，一并报人大' },
        { tier: 'good', mods: {}, text: '预备费先动，缺口分两步走，先修最险的两段' },
        { tier: 'pass', mods: {}, text: '让水利出方案，钱的事下月再议' },
        { tier: 'poor', mods: {}, text: '先修看得见的那一段，剩下的挂在「待安排」里' }
      ]
    },
    {
      id: 'dev.P3.c', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个开发区是合还是分，常委会要定调',
      body: '{place}的两个开发区，一个背着{amount}的债，一个年年考核靠前。机构改革方案提了三种：合并、分立、托管。两边都在活动，各自找了人说话，方案报上来时三种都有。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '让编办、财政、审计出三份测算，按债务和产业布局定，定完一次到位不再反复' },
        { tier: 'good', mods: {}, text: '先合署办公、班子不并，试一年再看' },
        { tier: 'pass', mods: {}, text: '报上级编办请示，等批复再动' },
        { tier: 'poor', mods: {}, text: '先不动，哪个方案都不定，让两边自己协调' }
      ]
    },

    /* --- P6 监督问责 --- */
    {
      id: 'dev.P6.b', affair: 'service', phase: 6, roles: ['P'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '招商承诺没兑现，企业把政府告了',
      body: '{org}三年前被招商进来，政府承诺的配套和奖补{amount}一直没到位，企业起诉到法院，材料还寄到了省里。当年签协议的领导已经调走，现在得有人出来说话。',
      slots: { org: { kind: 'org' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '调出协议原件逐条对照，能兑现的列时间表，不能兑现的依法应诉并说明，失信情况报信用平台' },
        { tier: 'good', mods: {}, text: '先与企业协商分期兑现，同时启动应诉准备' },
        { tier: 'pass', mods: {}, text: '让商务局去谈，谈不成按法院判决执行' },
        { tier: 'poor', mods: {}, text: '拖着不应诉，让企业自己去告，判了再说' }
      ]
    },
    {
      id: 'dev.P6.c', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{project}晒了三年太阳，处置意见怎么定',
      body: '{project}批了{amount}，开工三个月就停了，投资方资金链断了。工地围了三年，周边群众反映强烈，省里把它列进了低效项目清单。处置有三个方向：续建、转让、收回。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把债权债务和已完工程量核清，三个方向各出测算，依法处置并按程序追责' },
        { tier: 'good', mods: {}, text: '公开招募接续投资人，转让不成再走收回程序' },
        { tier: 'pass', mods: {}, text: '先续建一部分保住形象，其余等资金到位' },
        { tier: 'poor', mods: {}, text: '先挂着，等有政策了再说，谁也不碰这个摊子' }
      ]
    }
  ], 'dev');
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
