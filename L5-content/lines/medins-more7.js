/* ============================================================================
 * L5-content/lines/medins-more7.js —— 医保线补写 15 张（基准批 4:1:1:2，17→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'medins'。
 * 本批构成：own 7 / bureau 2 / cross 2 / people 4。
 * 本线味道：基金的每一分钱都是救命钱——盯得住账，才配得上这枚章。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：基金月度对账）--- */
    {
      id: 'medins.C1.f', affair: 'supervisory', line: 'medins', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '基金月度对账，{amount}的差额「银行流水里找不到」',
      body: '基金月度对账：支出合计与银行流水差{amount}，凭证齐全、账实不符。可能是重复支付，也可能是串户。对账说明{days}内要出，出晚了下月又叠一笔。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐笔查清差额并依法追回调账：逐笔倒查定位差额并区分性质：重复支付的启动追回，串户的调账说明，对账说明附银行回单复印件；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟锁定问题批次集中倒查：先锁定差额批次，{days}内倒查出来再定；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定差额挂账复核：注明待查原因和期限，不将账实未符认作已对清；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改台账掩盖基金差额：改改台账让它平掉，谁会一笔笔对流水" }
      ]
    },

    /* --- C4 审批执行（own：定点药店协议续签）--- */
    {
      id: 'medins.C4.g', affair: 'service', line: 'medins', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '定点药店续签，{amount}家的「进销存」对不上'
      ,body: '定点药店协议续签审核：{amount}家的进销存台账对不上——保健品当药品刷、生活用品混进医保结算。续签还是整改后签，{days}内要答复，不签他们就要上访。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟整改验收后再续签问题药店：对不上的暂缓续签并限期整改：违规结算金额追回，整改验收合格再签，名单公示接受群众监督；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批续签合规机构：先签合规的，违规的整改后再议；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交问题药店协议资格复审：保全进销存资料，依法暂缓争议件并告知期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "指导调整虚假台账过审核：把违规结算抹平后申报续签" }
      ]
    },

    /* --- C5 要素与资金配置（own：集采结余留用核算）--- */
    {
      id: 'medins.C5.e', affair: 'executive', line: 'medins', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '集采结余留用核算{amount}，医院的「分配方案」两派吵翻',
      body: '集采结余留用资金{amount}的分配核算：医院管理层想按科室「创收贡献」分，临床说「省出来的都是我们少用药省的」。核算口径{days}内要定，定错方向激励就反了。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按完成率与合理用药核算留用：按「集采完成率+合理用药指标」核算留用：不与创收挂钩，向执行好的科室倾斜并公示算法，防止「多开药反多得」；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按完成率主权重分配并院内公示：完成率定主权重，科室分配院内公示；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交留用分配口径会审：附两派意见和政策依据，审定前暂不确定科室份额；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按创收贡献分留用：无视合理用药指标，奖励多收费科室" }
      ]
    },

    /* --- D4 审批执行（own：异地就医备案积压）--- */
    {
      id: 'medins.D4.e', affair: 'executive', line: 'medins', phase: 4, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '异地就医备案积压{amount}件，{person}在省城医院等着结算',
      body: '异地就医备案积压{amount}件，转外就医的{person}在省城医院自费垫着{amount}，等备案下来才能报销。积压原因是「材料必须原件」的老口径。{days}内要出清理办法。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法实行影像核验与容缺备案：推行承诺制容缺办理：影像件先行备案、原件事后核验，积压件{days}内清零，垫资压力大的开通「先备案后补证」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按序受理影像件再补原件：影像件先行受理，积压按序消化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交原件要求专项审查：保留群众申请日期，依法告知审核结果及补正方式" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借原件要求一概拒备：对可核实的影像也拒绝核验，拖住垫资群众" }
      ]
    },

    /* --- D5 处置（own：智能监控疑点核查）--- */
    {
      id: 'medins.D5.h', affair: 'executive', line: 'medins', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '智能监控筛出{amount}条疑点，医院说「系统不懂临床」',
      body: '智能监控筛出{amount}条结算疑点：超量开药、分解住院集中在同一家医院。院方反弹激烈：「系统不懂临床，按这个干医院没法开门」。核查口径{days}内要定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐条临床评审核实后处理：「疑点不等于违规定性」：组织临床专家逐条评审，属诊疗规范的单据剔除，属违规的按协议处理并追回，评审全程留痕" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中评审核重点科室：专家评审后再处理，重点科室先核" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交疑点清单请求专业复核：不把疑点直接当违规，依据结论依法处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "合并疑点替重点医院遮掩：医院是重点单位，疑点「合并同类项」变少" }
      ]
    },

    /* --- D6 处置问责（own：定点机构违规处理）--- */
    {
      id: 'medins.D6.c', affair: 'executive', line: 'medins', phase: 6, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '诊所「挂床住院」查实{amount}人次，处理意见两难',
      body: '民营诊所「挂床住院」查实{amount}人次，违规基金{amount}。按协议可暂停结算直至解除协议——可解除协议它就关门，几十名常来看病的老人要重新找地方。处理{days}内要出。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "追回违规款并依法暂停风险业务：按协议顶格处理：追回违规基金+暂停住院结算{days}，解除与否看整改验收，同步公布周边替代就诊点，老人有处去、违规有代价" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法分期暂停结算后复验：按协议和违法情节确定期限，整改合格后恢复而保留定点资格" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交协议处置集体审议：附挂床证据与替代就诊安排，审定后书面答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "追回款便放弃应有处理：借老人就医免除已查实挂床的协议责任" }
      ]
    },

    /* --- M6 处置问责（own：骗保案件移送）--- */
    {
      id: 'medins.M6.h', affair: 'executive', line: 'medins', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '医院伪造病历骗保{amount}，院长托人问「能不能罚钱了事」',
      body: '{place}一医院伪造病历虚记费用骗保{amount}，手段系统性、时间跨{days}。院长托人传话「退钱罚款、别移送，医院垮了几百号人失业」。移送标准摆在那里。定性意见{days}内要报。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法移送骗保并追缴处理协议：达刑事标准的坚决移送：解除协议+移送公安+基金追缴三同步，业务骨干就业问题函告人社纳入帮扶，法与情不混淆" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中追缴并移送犯罪线索：解除协议并移送线索，退缴从快" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交刑事移送标准审查：保全病历和费用证据，符合标准立即移送，不以研究拖期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用退钱罚款替代刑事移送：照顾院长诉求，压住达到标准的犯罪线索" }
      ]
    },

    /* --- E2 方案与部署（bureau：基金运行数据报送）--- */
    {
      id: 'medins.E2.c', affair: 'executive', line: 'medins', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省局基金运行月报，{amount}的支出增幅「解释不了」',
      body: '省局基金运行月报{days}内报：支出环比增幅{amount}，远超参保增长——可能是费用自然增长，也可能有套保苗头。数据照报还是先查再报，要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拆解增幅并同步核异常支出：先查明细再报：按医院拆解增幅来源，自然增长附说明，异常集中点立项核查，月报如实反映并附自查结论" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "如实报增幅并附阶段初判：月报照报并附增幅成因初判，异常点下月核查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请增幅成因专项核查：按期报真实数据，注明尚待核实原因" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跨月摊账降低支出增幅：把增幅摊到前几个月「平滑」一下" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：支付方式改革试点）--- */
    {
      id: 'medins.E5.e', affair: 'service', line: 'medins', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '支付方式改革试点落地，{amount}家医院「集体喊难」',
      body: '上级交办支付方式改革试点：总额包干覆盖{amount}家医院，院长联席会集体喊难——「包干就要推诿重病人」。推诿监测与例外申报机制{days}内要设计好。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "同步设计包干例外与推诿监测：「包干+例外清单+推诿监测」三件套同步上：重危病例例外申报通道，转院率与推诿投诉纳入月监测，试点方案报上级并公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择三家医院试点再推广：先试三家综合医院，例外机制同步建" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定试点例外机制：附医院风险意见，获指导后依法落地" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "协商做平报表掩盖试点问题：跟医院商量好「报表做平」，试点照过" }
      ]
    },

    /* --- M3 跨部门协调（cross：欺诈骗保联合核查）--- */
    {
      id: 'medins.M3.h', affair: 'executive', line: 'medins', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「住院即报销」广告满街贴，{dept}说「先看看再说」',
      body: '{place}大街小巷贴着「住院不花钱、出院领补贴」广告，指向一家民营医院。{dept}说等线索核实再动，公安问医保先立不立案。等下去又有{amount}人次可能被骗。联合核查方案{days}内定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "医保核账并联动公安查线索：「医保先行核查+公安同步介入」：调取该院{days}内结算数据比对真实性，账实不符即移送，广告印制线索一并追查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核实结算后移送犯罪疑点：医保先查结算真实性，疑点移交公安" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请联席会审定联合核查安排：移交广告和费用线索，各部门依法保全证据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借广告形式拒查骗保：明知虚假住院诱导风险仍等待出案才管" }
      ]
    },

    /* --- M5 要素与资金配置（cross：药价投诉联动）--- */
    {
      id: 'medins.M5.d', affair: 'supervisory', line: 'medins', phase: 5, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '同一款药「医院{amount}、药店翻倍」，投诉函转到两家头上',
      body: '同一款常用药，医院集采后{amount}，社会药店卖到翻倍，群众投诉函同时转到医保与市监。药店说「市场定价」，市监说「医保的事」。价格监测与比价公示机制{days}内要建。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联动比价公示与供应协议：依法披露差价，查明异常进货和标价，不把正常市场溢价直接当违法" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "公示比价并重点约谈异常店：先公示比价，约谈溢价最高的几家" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "转交价格与结算争议专项审查：向群众说明市场定价边界及投诉途径，待审查结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推称闲事拒绝查结算异常：药店贵就贵吧，别管闲事" }
      ]
    },

    /* --- C4 审批执行（people：报销窗口咨询积压）--- */
    {
      id: 'medins.C4.h', affair: 'service', line: 'medins', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '新目录切换后窗口炸了，{person}的药「昨天还能报」',
      body: '药品目录切换{days}，窗口每天{amount}人问同一件事：「昨天还能报的药今天怎么不行了」。{person}的抗癌药正好撞上新目录调整。窗口只能一句「政策规定」。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟设专窗核定替代与过渡待遇：公布目录调整表，符合现行过渡政策的依法申报，个案书面答复；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟发放目录对照表并单列个案审查：发放调整对照表，特殊个案登记上报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认特殊药品过渡适用：保留病历和用药记录，审定后告知报销结果；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝核实个案只推政策：不解释合法替代和过渡渠道，任由患者断药" }
      ]
    },

    /* --- D5 处置（people：慢病待遇认定奔走）--- */
    {
      id: 'medins.D5.k', affair: 'supervisory', line: 'medins', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}办慢病待遇「跑了四趟」，每趟都「差一样」',
      body: '{person}给瘫痪老伴办慢病待遇，四趟四说法：缺诊断证明、缺近期病历、要本人到场、系统里查无此人——最后一条最冤，档案明明在。投诉{days}后转到你手上。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核档办结并倒查反复补件责任：当日复核档案当场办结并登门致歉，四趟四说法逐环倒查，「差一样」式刁难列为窗口作风问题通报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "指定专人帮办后书面回复投诉：专人帮办一次办结，投诉书面回复" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交窗口补件争议复核：收齐现有档案，依法确定必要材料，不要求再跑无依据一趟" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把四趟误办全归群众：不查档案与窗口口径矛盾，称群众没弄清" }
      ]
    },

    /* --- M6 处置问责（people：报销受阻聚集）--- */
    {
      id: 'medins.M6.i', affair: 'service', line: 'medins', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{amount}人的报销卡了{days}，群众把轮椅推进了大厅',
      body: '系统切换导致{amount}笔报销卡{days}未结，{person}带着几位坐轮椅的老人把轮椅推进办事大厅「住下等钱」。每人背后都是一笔{amount}上下的救命钱。处置方案{days}内要出。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依应急垫付程序兑付并追系统卡点：「先付后核」应急启动：系统卡单按垫付程序先行兑付，老人安置到接待室逐人登记时限承诺，系统问题追根并公开进度表" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按困难程度分批核付卡单：专班清单制推进，最先困难的先付" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报卡单申请应急核拨：逐人登记并告知进度，按审批结果安排兑付" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把报销责任推给外包公司：系统是外包公司的锅，让群众找公司去" }
      ]
    },

    /* --- E3 跨部门协调（people：村卫生室报销难研判）--- */
    {
      id: 'medins.E3.b', affair: 'service', line: 'medins', phase: 3, roles: ['E'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '村医「医保卡用不了」，{amount}个村的老人跑县里买药',
      body: '研判会材料：{amount}个村卫生室医保结算常年不通——设备老旧、村医不会操作、维护没人管，老人坐车{days}到县里开药。谁牵头改造、经费怎么出，研判意见{days}内要报。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "整合设备培训与运维专项改造：列「村室通医保」专项：设备统一配发+村医集中培训+运维外包打包，分批{days}内全通，进度向村民公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中改造老人需求大的村室：先通老人集中反映的村，其余列计划" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交村室改造方案会审：列明经费和职责，获批前依法提供替代结算渠道" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借结算量少拒绝排除故障：村室结算本来就少，不值得投入" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
