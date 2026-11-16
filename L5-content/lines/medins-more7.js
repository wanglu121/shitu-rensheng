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
        { tier: 'great', mods: {}, text: '逐笔倒查定位差额并区分性质：重复支付的启动追回，串户的调账说明，对账说明附银行回单复印件' },
        { tier: 'good', mods: {}, text: '先锁定差额批次，{days}内倒查出来再定' },
        { tier: 'pass', mods: {}, text: '差额挂「待查」科目，下月接着对' },
        { tier: 'poor', mods: {}, text: '改改台账让它平掉，谁会一笔笔对流水' }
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
        { tier: 'great', mods: {}, text: '对不上的暂缓续签并限期整改：违规结算金额追回，整改验收合格再签，名单公示接受群众监督' },
        { tier: 'good', mods: {}, text: '先签合规的，违规的整改后再议' },
        { tier: 'pass', mods: {}, text: '都签了，备注「下年加强检查」' },
        { tier: 'poor', mods: {}, text: '药店也难，台账让他们「调匀」了再交' }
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
        { tier: 'great', mods: {}, text: '按「集采完成率+合理用药指标」核算留用：不与创收挂钩，向执行好的科室倾斜并公示算法，防止「多开药反多得」' },
        { tier: 'good', mods: {}, text: '完成率定主权重，科室分配院内公示' },
        { tier: 'pass', mods: {}, text: '按人头均摊，谁也不得罪' },
        { tier: 'poor', mods: {}, text: '按创收贡献分，医院挣钱要紧' }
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
        { tier: 'great', mods: {}, text: '推行承诺制容缺办理：影像件先行备案、原件事后核验，积压件{days}内清零，垫资压力大的开通「先备案后补证」' },
        { tier: 'good', mods: {}, text: '影像件先行受理，积压按序消化' },
        { tier: 'pass', mods: {}, text: '加派人手审核，快不了多少' },
        { tier: 'poor', mods: {}, text: '原件就是原件，差一个章也不能备' }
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
        { tier: 'great', mods: {}, text: '「疑点不等于违规定性」：组织临床专家逐条评审，属诊疗规范的单据剔除，属违规的按协议处理并追回，评审全程留痕' },
        { tier: 'good', mods: {}, text: '专家评审后再处理，重点科室先核' },
        { tier: 'pass', mods: {}, text: '按系统疑点直接下发整改' },
        { tier: 'poor', mods: {}, text: '医院是重点单位，疑点「合并同类项」变少' }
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
        { tier: 'great', mods: {}, text: '按协议顶格处理：追回违规基金+暂停住院结算{days}，解除与否看整改验收，同步公布周边替代就诊点，老人有处去、违规有代价' },
        { tier: 'good', mods: {}, text: '追回+暂停结算三个月，整改验收后恢复' },
        { tier: 'pass', mods: {}, text: '追回基金+通报批评，协议保留' },
        { tier: 'poor', mods: {}, text: '老人看病要紧，追回就算处理了' }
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
        { tier: 'great', mods: {}, text: '达刑事标准的坚决移送：解除协议+移送公安+基金追缴三同步，业务骨干就业问题函告人社纳入帮扶，法与情不混淆' },
        { tier: 'good', mods: {}, text: '解除协议并移送线索，退缴从快' },
        { tier: 'pass', mods: {}, text: '解除协议+行政罚款，移送「再研究」' },
        { tier: 'poor', mods: {}, text: '退了罚了就行，医院垮了没人接盘' }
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
        { tier: 'great', mods: {}, text: '先查明细再报：按医院拆解增幅来源，自然增长附说明，异常集中点立项核查，月报如实反映并附自查结论' },
        { tier: 'good', mods: {}, text: '月报照报并附增幅成因初判，异常点下月核查' },
        { tier: 'pass', mods: {}, text: '按系统数直接报，增幅不解释' },
        { tier: 'poor', mods: {}, text: '把增幅摊到前几个月「平滑」一下' }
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
        { tier: 'great', mods: {}, text: '「包干+例外清单+推诿监测」三件套同步上：重危病例例外申报通道，转院率与推诿投诉纳入月监测，试点方案报上级并公示' },
        { tier: 'good', mods: {}, text: '先试三家综合医院，例外机制同步建' },
        { tier: 'pass', mods: {}, text: '按上级方案原文执行，出问题再调' },
        { tier: 'poor', mods: {}, text: '跟医院商量好「报表做平」，试点照过' }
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
        { tier: 'great', mods: {}, text: '「医保先行核查+公安同步介入」：调取该院{days}内结算数据比对真实性，账实不符即移送，广告印制线索一并追查' },
        { tier: 'good', mods: {}, text: '医保先查结算真实性，疑点移交公安' },
        { tier: 'pass', mods: {}, text: '先函告卫健和市监，各管一段' },
        { tier: 'poor', mods: {}, text: '贴广告不犯法，等真出了案子再管' }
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
        { tier: 'great', mods: {}, text: '医保市监联动：比价信息按月公示到店，异常溢价药店约谈并公布进货来源，接续集采品种纳入社会药店供应协议' },
        { tier: 'good', mods: {}, text: '先公示比价，约谈溢价最高的几家' },
        { tier: 'pass', mods: {}, text: '回复群众「市场定价」的口径' },
        { tier: 'poor', mods: {}, text: '药店贵就贵吧，别管闲事' }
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
        { tier: 'great', mods: {}, text: '设专窗专答：调整品种替代方案一览表当场可查，特殊药品按「老客老办法」过渡申报，{person}的个案{days}内书面答复' },
        { tier: 'good', mods: {}, text: '发放调整对照表，特殊个案登记上报' },
        { tier: 'pass', mods: {}, text: '按新目录口径答复，没有例外' },
        { tier: 'poor', mods: {}, text: '政策就这样，爱谁谁' }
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
        { tier: 'great', mods: {}, text: '当日复核档案当场办结并登门致歉，四趟四说法逐环倒查，「差一样」式刁难列为窗口作风问题通报' },
        { tier: 'good', mods: {}, text: '专人帮办一次办结，投诉书面回复' },
        { tier: 'pass', mods: {}, text: '让他把材料带齐第五趟来办' },
        { tier: 'poor', mods: {}, text: '窗口照章办事，跑几趟是他自己没弄清' }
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
        { tier: 'great', mods: {}, text: '「先付后核」应急启动：系统卡单按垫付程序先行兑付，老人安置到接待室逐人登记时限承诺，系统问题追根并公开进度表' },
        { tier: 'good', mods: {}, text: '专班清单制推进，最先困难的先付' },
        { tier: 'pass', mods: {}, text: '发公告「系统故障、尽快恢复」' },
        { tier: 'poor', mods: {}, text: '系统是外包公司的锅，让群众找公司去' }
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
        { tier: 'great', mods: {}, text: '列「村室通医保」专项：设备统一配发+村医集中培训+运维外包打包，分批{days}内全通，进度向村民公示' },
        { tier: 'good', mods: {}, text: '先通老人集中反映的村，其余列计划' },
        { tier: 'pass', mods: {}, text: '发通知要求村医「自行整改」' },
        { tier: 'poor', mods: {}, text: '村室结算本来就少，不值得投入' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
