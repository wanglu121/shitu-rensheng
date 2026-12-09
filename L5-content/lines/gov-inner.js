/* ============================================================================
 * L5-content/lines/gov-inner.js —— 政府综合·部门内务（scope: 'internal'）
 * ----------------------------------------------------------------------------
 * 与 gov.js 的区别：
 *   gov.js        跨部门的大事（土地指标、几亿元的项目、问责名单）—— 一个科员
 *                 一年也碰不上几回，那是 C 角色位在「大链条」上的切片。
 *   gov-inner.js  **部门自己的事**：文件、会、报表、公章、接待、值班、档案、
 *                 分工、作风。这才是科员/乡镇干部 80% 的工作量。
 *
 * 口径：
 *   · scope:'internal' → 结算时面板 Δ 只按 15% 计、政绩恒为 0（内务不产生政绩）
 *   · size 一律 0.5（内务没有大事件）
 *   · 主要影响：绩效档位（办得好不好）、口碑、僚属、健康
 *   · 涉腐/越权在内务里也存在（盖章收好处、把亲属安排进值班表），但概率低
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ======================= C 科员／经办：手上过的活 ======================= */

    /* --- C4 审批执行 --- */
    {
      id: 'gov.C4.c', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '会议纪要改到第三稿，明天就要发',
      /* 施事视角（用户 2026-11-18）：主官是「定盘子、审签」，不是亲笔拟稿的人。
       * 正文让办公室拟稿、主任副主任改，选项统一是「你定盘子让人…」——
       * 主官拍板、经办落笔，各角色都能自洽。 */
      body: '上午的会开到十二点半，{subject}的几条意见领导当场拍了。办公室把纪要拟了出来，主任改了一遍，副主任又添了两处，现在两个版本的措辞对不上，明天一早要发到各单位，等你定盘子。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清会议原意定稿送签：两版并排逐条对，拿不准的问主持会议的领导定，定稿送主任核签；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分项定稿保留争议条款待核：已一致事项先形成纪要，分歧内容请主持人核实后另发补充，避免整份延误；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交两版差异请主持人审定：不擅自择一，将改动与会议记录对照上报，核签后印发；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭签改先后擅自选版：不核会议真实结论，用主任先改为由删去另一版内容" }
      ]
    },
    {
      id: 'gov.C4.d', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '报表里的数对不上，催报的电话已经打了两遍',
      body: '{dept}报上来的{subject}数据，和你手上另一份差了不少。对方说就是这个数，让你照报；上头要的截止时间是今天下班前。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对统计口径如实报差额：把两边的口径都调出来核对，差异写清楚一并报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟报已确认数据另列待核差额：两套来源分别说明，确认部分先报，未核数不混成定稿；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交原始表与差异复核：向{dept}索要口径说明，报统计主管审查后出正式报表；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编填合理数应付催报：挑个看着合理的数填上，先把表交了" }
      ]
    },
    {
      id: 'gov.C4.e', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '起草{subject}的通知，各部门都在等这个文',
      body: '这份通知要在{dept}之间流转，谁先办、谁配合、什么时候交，都得写死。主任只说「把责任写清楚」，剩下你自己拿。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟对清职责边界明确主配合与反馈：先跟{dept}对过职责边界，主办、配合、时限逐条写死，附联系人和反馈口；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分阶段下达明确任务：可确定的主办与时限先列通知，争议职责单独会商核定，避免全部任务等待；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交通知责任划分会签：附各部门意见和职责清单，获主管审定后发文；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用笼统职责掩盖无人负责：只写各相关单位抓落实，不定主办、时限和反馈" }
      ]
    },

    /* --- C5 要素与资金配置（内务里的钱和物）--- */
    {
      id: 'gov.C5.c', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '{subunit}来人要盖章，材料还缺一页',
      body: '{subunit}的一名同志拿着{subject}的材料来盖公章，说领导已经口头同意，就是签字页还在补。人在门口等着，说车在外面，下午就要送到市里。',
      slots: { subject: { kind: 'word' }, subunit: { kind: 'subunit' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实审批补齐签字后用印：先电话跟领导核清范围，让对方当场把签字页送来，补齐再盖、登记用印；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟完成合规电子审批再用印：核实授权和事项，按制度留存有效电子签批，减少等待纸质页时间；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记急件待用印审核：列明缺签页和口头说明，交公章主管核验，获有效审批前暂缓；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "跳过签字审批擅自盖章：反正领导同意了，先盖上，签不签字后面再说" }
      ]
    },
    {
      id: 'gov.C5.d', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '办公用品和打印纸见底了，报销单压了一摞',
      body: '科室的纸墨、值班被褥、档案盒都要补，{amount}的报销单在财务那边压了三周。大家都来找你，说再不管就自己买了。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟集中采购并核清报销堵点：按科室列清单合并集中采购，到财务把压着的单据逐笔对账，问清卡在哪；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调剂库存保障急需：在单位内共享纸墨被褥，必需新购按批准预算办，其余采购分批安排；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交用品缺口及报销清单审核：列明急需、预算和欠款，报财务及主管审定采购与付款；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把机关用品保障推给各科自费：让各科室自己想办法，反正不是我这一个屋的事" }
      ]
    },
    {
      id: 'gov.C5.e', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { corrupt: true },
      title: '上级来检查，接待标准和用车怎么安排',
      body: '{dept}来检查{subject}，四个人，两天。接待标准、住宿、用车、陪同人员，主任让你先拟个方案。有人说「不能太寒酸」，也有人说「现在查得紧」。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按标准安排接待和工作保障：严格按标准拟，把工作安排做实，不搞额外接待；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟压缩陪同与车辆共用：住宿按标准就近，陪同只留业务联系人，车辆合并调度，减少便利性换节支；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交接待规格与用车方案审批：附来访人数和工作行程，审定后安排住宿及公务车；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "提高接待标准改名报销：悄悄提高一档，账走别的名目" }
      ]
    },

    /* --- C7 结果回写（台账、档案、信息报送）--- */
    {
      id: 'gov.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '去年的文件还没归档，检查要看台账',
      body: '{subject}这一年的文件、会议记录、批示件散在各个抽屉里。督查组下周要看归档情况，要求「一件一号、有据可查」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按文号整理归档并登记真实缺项：按文号一件一号重排编目录，缺失的逐件找经办人签字补记；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟建立临时检索目录后分批规范：先逐件登记位置保障调阅，缺件标明，后按文号归档，不称全部已齐；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺失文件追查与归档计划：报主管确定经办补充真实依据及移交期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "锁藏未归档文件逃避督查：把几份要紧的找出来，其他先锁柜子里" }
      ]
    },
    {
      id: 'gov.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '市里要一篇{subject}的经验做法，署名是单位',
      body: '市里要报一篇可复制推广的做法，篇幅要求一千五，月底截稿。手上的材料只有两份报表和一次座谈记录，写实了没亮点，写虚了没人信。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟围绕真实成果写可复制经验：挑一个真做成的点写深，数据、办法、效果都摆出来；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟写具体小改进并说明适用边界：从现有记录选一项已完成做法，减少夸大推广范围，保留真实数据；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交经验素材审查：附报表、座谈及证据不足清单，请主管确认可公开事实再定稿；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改旧稿标题数字冒充本年经验：把去年的稿子换个标题和数字交上去" }
      ]
    },
    {
      id: 'gov.C7.e', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '群众来电转到你这儿，要求三天内答复',
      body: '热线转来一件{subject}的投诉，署名电话都有，要求三天内答复。事情本身不大，但对方情绪不小，说已经打过三次了。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清诉求协调办结并跟踪反馈：当天回电问清诉求，能办的约人办，办不了的把承办人和时限说给来电人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟解决本次急件再核重复来电：安排承办和回访，历史转办堵点另复盘，减少全面同时调查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟按热线程序转办并告知时限：登记三次来电及本次诉求，交{dept}核实，按期反馈办理状态；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用模板空回复掩盖未办理：按模板回一句「已转有关部门处理」" }
      ]
    },

    /* --- C1 动议酝酿（内务：往上报什么）--- */
    {
      id: 'gov.C1.c', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '值班表排不下去，几个人都说不方便',
      body: '下个月的{subject}值班表在你手上。两个老同志要带孙子，一个年轻人说要考试，节假日那几天谁都不想顶。主任只说「排出来我签」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实困难公平轮值形成排班：逐个问清难处，节假日按人次摊开，自己顶最紧的班，排完当面念一遍；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, attr: { sub: 1 }, decide: 'tradeoff', text: "拟按固定轮次允许自愿调班：保障每班岗位，人员可相互调换并登记，减少逐人统筹成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交值班争议与轮值表审核：列明请假理由和缺班时段，报主任审定后公布；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把假日值班全压给新人：把节假日全排给新来的，反正他们不好说什么" }
      ]
    },
    {
      id: 'gov.C1.d', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '领导两个会撞在一起，让你想办法',
      body: '周三上午{subject}的会和市里的视频会撞了，两个都要主要领导出席。领导的秘书只丢下一句「你安排」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清议程依法请假或委托：先问清两个会的实质议程，能请假的请假、能委托的委托；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分派合规代表并衔接领导重点议程：符合会议要求时由副职代一场，承担沟通成本，人员安排报领导确认；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交会议冲突请示：附两会出席要求和议程，请领导确认代表或改期，未定前不双报本人到场；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报领导两会都出席：两边都报「领导出席」，到时候再说" }
      ]
    },

    /* ======================= D 分管副职：科室内部 ======================= */
    {
      id: 'gov.D4.c', affair: 'clerical', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '科里两个人互相推，{subject}的活没人接',
      body: '一份{subject}的材料在两个科室之间转了三趟，谁都说「不归我们」。你分管这块，两边都把情况汇报到你这里，语气都不太好。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依职责明确牵头配合并留痕：照职责清单当场划界、定主办和配合人，散会前把分工写进纪要发两家" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排联合小组限期完成：两科各出业务人员共同起草，按职责确定最终主办，日常分工争议另复核" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请职责争议会审：将转文轨迹和两科依据报主管研究，审定主办后交办" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把两科职责争议甩给无权科员：让写材料的科员先拼一稿，谁也别吵" }
      ]
    },
    {
      id: 'gov.D5.c', affair: 'executive', line: 'gov', phase: 5, roles: ['C', 'D', 'E', 'M', 'P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      /* 变体族（升官差异）：同一件经费差额，科员编明细、分管砍排场定口径、主官定口径并担责。 */
      variants: {
        'C': { affair: 'executive', phase: 5, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清预算压减排场提出保核心方案：把原计划明细与现有经费逐项对照，排场项与核心项分开列，差额与测算依据做成附表报上去；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟缩减活动覆盖保基本任务：按已批准经费选择最急对象和场次，其他分期安排，拟办方案报主管审定；将拟办意见报主管负责人审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交原计划与资金缺口审议：列明核心、排场和特批依据，获审定前不扩大支出；将拟办意见报主管负责人审定" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "虚诺全规模活动拖欠经费：先答应下面，钱的事拖到明年再说" }
          ]
        },
        'D': { affair: 'executive', phase: 5, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "压减排场保核心并依法报差额：排场项全砍掉，只留核心动作，按现有经费编明细，差额如实报特批" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期办理重点任务：现有批准经费先覆盖最急内容，其余依法申请后续资金，减少本期服务范围" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提请经费与方案特批审议：附缺口和取舍测算，获批准后实施，不先欠款" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "承诺全办掩盖无经费拖到明年：先答应下面，钱的事拖到明年再说" }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "协调合法资金路径保核心任务：把经费缺口与特批路径算清，先砍排场保核心，需要协调的口子列出来报主官定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用分期小规模执行方案：在批准经费内先办基本任务，其他内容列入后续计划，接受本期覆盖减少" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交经费缺口及特批请示：列明可协调渠道与方案，报主官审定后落实" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "作无资金保障承诺拖延兑现：先答应下面，钱的事拖到明年再说" }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按保核心砍排场原则审定预算方案：定口径并担责：按「保核心、砍排场、差额报批」的原则定方案，经费和责任写进纪要" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期执行并减少单次规模：依法按现有经费安排急需任务，其余申请后续预算，公开说明未能全部执行" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交预算缺口集体研究：将两套规模及特批依据列清，获批准后安排支出" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "空诺原规模活动后拖欠款项：先答应下面，钱的事拖到明年再说" }
          ]
        },
        'P': { affair: 'executive', phase: 3, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "提出节支保核心方向并督促部门编预算：把财政资金使用效益作为方向性意见提出，要求压减排场、保障既定承诺，不直接批钱" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "提议分期办理集中保障急需：要求业务和财政部门依法测算阶段范围，交集体研究，承担本期服务面缩小的取舍" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交资金效益与履约问题集体讨论：明确方向意见，具体预算由有权部门审查，不越权拨款" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "虚诺全办维护机关形象：先答应下面，钱的事拖到明年再说" }
          ]
        }
      }
    },
    {
      id: 'gov.D6.c', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '科里有人迟到早退，别人开始有意见',
      body: '{subject}这段时间老不在位，说是家里有事，也没请假。其他人开始议论，有人直接问你「是不是有的人可以不来」。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清考勤事实依法处理并重申规则：私下问清缘由，该补假的按程序补，科务会重申考勤并记进考核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法安排弹性请假保障工作：确认家庭困难，符合制度的调班请假按程序办理，既有缺岗事实仍记录处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交考勤异常人事审核：附实际出勤和本人说明，请主管区分请假与违纪处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任熟识人员无假缺岗：不管，反正不影响交活" }
      ]
    },
    {
      id: 'gov.D1.c', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '分管这块明年的计划怎么报，{subject}要不要列进去',
      body: '办公室收明年的工作计划，要求「有目标、有举措、有量化」。{subject}这事今年没做成，列进去怕又交不了账，不列又显得没想法。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拆分可落地任务定人定时限：只列能落地的，把{subject}拆成分步推进的实事，每步定人定时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小明年目标改为阶段试点：只承诺可控成果，原完整任务分年度推进，接受当年目标减少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交未完成任务及计划审议：说明卡点和资源需求，请主管审定是否继续列入及阶段目标" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚列好看任务隐瞒实施条件：多列几条好看的，明年再说明年的话" }
      ]
    },
    {
      id: 'gov.D2.c', affair: 'executive', phase: 2, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true },
      title: '内部审批卡在{subject}这一环，下面催着要说法',
      body: '一叠材料在你这里等签。按流程该先过法制那边，但那边说「这次不用」，你签了就等于认了。下面的人一天来问三趟。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清法制审核要求再签批：问清法制为何不审，要书面意见；拿不到就退回补审，程序不补不签" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "并行补审核与业务准备：经办完善非争议资料，法制书面确认需审事项，合法审核完成后再签，减少串行等待" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回缺审材料提请法制核验：未取得依法有效无需审核依据前暂停签批" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "跳过法制审核先签后补：先签了，程序上的事以后补" }
      ]
    },

    /* ======================= E 常务副职：单位内部运转 ======================= */
    {
      id: 'gov.E2.c', affair: 'deliberative', phase: 2, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '单位内部流程要改，{subject}这一步到底谁审',
      body: '现在的流程是多头审、层层签，一个{subject}的件要走七个环节。科室提意见要求简化，但每个环节背后都有一位领导。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法重排审批责任与流程：把各环节的依据和责任人列清，按谁负责谁签重排，上会定后就发新流程" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "合并重复审核保留法定节点：核清依据后先减少可合法合并的环节，其余分期改革，承担简化程度较小的取舍" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交七环节依据集体审核：列明责任、授权及可合并项，获审定后发布新流程" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "维护领导权限拒改重复审批：照旧，别动别人的权" }
      ]
    },
    {
      id: 'gov.E3.c', affair: 'executive', phase: 3, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '内部协调会开成僵局，{subject}两个科室都不让',
      body: '会开了两个小时，一个科室说人手不够，一个说职责不在自己。{subject}的事今天不定，下周就交不了账。你主持这场会。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确主办配合时限并发纪要：当场定牵头与配合、定时限，会议纪要当天发" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "确定牵头后分阶段协调人手：职责按依据核定，紧迫任务先调配现有人员，人力缺口另报，避免全部事项等待" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交协调分歧请主管审定：列明两科职责、承载及截止时间，形成待审意见，不口头悬空" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "反复收意见推卸定责协调：让两家各自写个意见报上来，下次再议" }
      ]
    },
    {
      id: 'gov.E5.c', affair: 'executive', phase: 5, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '单位内部要添{subject}，预算内还是走专项',
      body: '机关要添置{subject}，{amount}左右。走预算内要等下一年，走专项要报项目，还可能被审计问「为什么不是日常经费」。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按配置底数分年预算采购：算清{subject}的配置底数，走预算内分年度添置，必要性写成材料备审计" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "共享或租借合规设备过渡：满足核心工作需要后减少一次采购，按批准经费和采购规则安排使用" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交预算内与专项适用审查：附配置、费用和用途，请财务核实合法渠道后采购" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "拆小采购规避审批门槛：拆成几笔小额，避开审批门槛" }
      ]
    },
    {
      id: 'gov.E7.c', affair: 'executive', phase: 7, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '年度总结要报，{subject}这块写不出亮点',
      body: '办公室催年度总结，{subject}这块今年按部就班，没有能写的成绩。主任说「总得有三条亮点」，让你先把这块拟出来。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核台账如实总结全年成果：翻出{subject}的台账，挑真做成的写实、数据照台账，写不出的不硬凑" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "聚焦一项小成果说明效果：减少凑三亮点的篇幅，写清已完成措施及局限，数据据实" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交总结素材核验：将台账和无法证实亮点交主管审核，审定后报送" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "换旧总结数字伪造年度成果：把去年的总结改改标题和数字" }
      ]
    },

    /* ======================= M 政府正职：机关内部 ======================= */
    {
      id: 'gov.M3.c', affair: 'deliberative', phase: 3, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '组委会会议题排不下，{subject}要不要上会',
      body: '这次组委会会已经排了五项，{subject}是临时提出来的。有人说「不着急，下个月」，也有人说「拖不得」。议题表今天要定。',
      slots: { subject: { kind: 'word', words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案'] , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']} },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按紧急风险调整会议议题：按紧急和风险排一遍，{subject}该上就上、其余顺延并通知提报单位" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "增加议题压缩非关键汇报：保证必要审议时间，已成熟紧迫事项本次研究，普通汇报改书面，减少口头交流" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交临时议题成熟度审核：列明紧迫性和缺件，请会议主持按程序决定是否排入" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借准备不足压下成熟紧急议题：不核风险，单为少开会让提报单位下次再来" }
      ]
    },
    {
      id: 'gov.M5.c', affair: 'executive', phase: 5, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { corrupt: true },
      title: '机关内部人事调整，{subject}这个位置空着',
      body: '一个科室负责人的位置空了三个月，三个人选各有各的说法：一个资历够但年龄偏大，一个能干但争议多，一个是外面调进来的。',
      slots: { subject: { kind: 'word', words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按岗位条件组织依法考察比选：先定岗位职责和条件，交组织部门按程序考察比选，全程留痕" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法安排临时主持再开展考察：选符合条件人员按程序暂主持，不作为正式任命替代，观察工作衔接后依规比选" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交空岗与候选条件组织审核：按干部管理权限走程序，核实争议事项后再研究" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "安排熟人任职后补程序：先安排自己熟的人顶上，程序后面补" }
      ]
    },
    {
      id: 'gov.M6.c', affair: 'supervisory', phase: 6, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '机关作风督查通报下来了，{subject}被点了名',
      body: '上级作风督查通报里，{subject}被点了两处：一是值班不在位，二是文件流转慢。通报要各单位对照整改，要求一周内报结果。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核查到人到环节并落实整改：查实到人、到环节，该批评的批评到位，整改清单定人定时限按期报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "纠正值班与流转堵点：先调整交接和催办流程，责任依法分步核查处理，按期如实反馈" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交督查整改方案审核：将缺岗、流转慢事实和措施报主管，获审定后执行并报告进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "淡化通报问题推卸整改责任：解释成「个别现象」，报个说明" }
      ]
    },
    {
      id: 'gov.M3.d', affair: 'executive', phase: 3, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '{subunit}的考核结果排在末位',
      body: '年度考核里{subunit}排在末位，该单位负责人来找你，说指标定得不合理，还提到「有人打了招呼」。考核结果下周要公示。',
      slots: { subunit: { kind: 'subunit' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实扣分并如实公示报说情：扣分项逐条摆出来跟该单位负责人当面核，对得上照公示，说情的报纪检" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "复核争议指标再公示：考核组对有具体依据的异议重新审核，成立则按规则更正，不成立维持结果，承担复核时间" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "受理排名异议提请审核：将负责人意见及说情记录交考核监督部门，按审定结果公示" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "私调排名照顾末位负责人：把排名调一调，别让人太难堪" }
      ]
    },

    /* ======================= P 委员会中央主席：班子内部 ======================= */
    {
      id: 'gov.P2.c', affair: 'deliberative', phase: 2, roles: ['P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '常委会议题把关：{subject}的材料还不成熟',
      body: '{subject}要上常委会，材料昨天才送来，只有两页，关键数据没有，风险也没提。提报单位说「先上会定个方向」。',
      slots: { subject: { kind: 'word', words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案'] , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补齐关键数据风险后安排议题：退回补齐数据、风险和备选方案，要害问题先跟{dept}过一遍再上" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开方向讨论与执行审批：仅在有必要基本事实支撑时集体讨论原则，具体项目方案补齐再审，不授权立即实施" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回不成熟议题补充材料：列明数据、风险及备选方案要求，按会议规则完成审核再排会" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未核关键数据强行安排实施议题：照上，会上再说" }
      ]
    },
    {
      id: 'gov.P3.c', affair: 'deliberative', phase: 3, roles: ['P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '班子会上两种意见相持，{subject}要你拍板',
      body: '一种意见是快办，先干起来再说；一种意见是先算清账，别留后患。两边都有道理，会议记录上都要写「主持会议并讲话」。',
      slots: { subject: { kind: 'word', words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确合法底线与时限交专班落实：定下原则、时限和不超过的底线，具体交给专班" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段决策先明确论证方向：本次只形成集体原则意见，资金和风险测算齐备后再审执行方案，承担启动延迟" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两方方案集体比较：完整记录异议及依据，按权限研究，未获合法审定不启动" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "滥用论证程序推卸紧迫定责：明知基本条件已核清仍拒绝形成意见，让下级相互推诿" }
      ]
    },
    {
      id: 'gov.P6.c', affair: 'executive', phase: 6, roles: ['P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '班子成员{subject}的事被反映上来，要不要谈',
      body: '有反映说班子成员{subject}在分管领域有些做法不太妥当，没有实据，但不止一个人提。按规矩，这类反映要有个处置。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "移交纪检并依规谈话跟踪：反映按程序移交纪检，自己先谈一次把话讲透，谈话记录在案并跟踪" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "由纪检独立核查后开展提醒：保留多次反映材料，暂不自行评价个案，按核查反馈组织教育，减少先谈引起跑风" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按干部管理程序转交反映：记录线索及来源，交纪检决定核查或谈话安排，跟踪办理状态" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住班子成员问题逃避监督：压下来，班子内部的事不上纲上线" }
      ]
    }

  ], 'gov');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
