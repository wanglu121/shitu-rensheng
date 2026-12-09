/* ============================================================================
 * L5-content/lines/link-chain-b.js —— 跨机构联动链内容 B
 * ----------------------------------------------------------------------------
 * 三条链 12 环（与 L2-services/linkage.js 的节点 tplId 一一对应，id 不得改动）：
 *   · 政府投资立项与预算衔接链（lk.inv1~4）：发改核备案 → 财政配套拨付 →
 *     政府常务会 → 民大年度预算审查准备
 *   · 生态环境公益诉讼链（lk.pil1~4）：检察院立案/诉前建议 → 生态主管被督促
 *     履职到场处置 → 检委会决定起诉 → 法院跟踪环境判项执行
 *   · 职务犯罪「后半篇文章」链（lk.jsd1~4）：监察留置审批 → 检察院把关移送
 *     起诉 → 法院院长签发判决 → 被查单位以案促改
 * chainDelta 为 3.5.17 表数值：pol政绩 rep口碑 risk审查风险 health健康耗损
 * （poor/pass 不写 health），pan 为面板千分比（负数＝降）。
 * 「舆情↑」按口碑回落记（rep 负值）；「XR↑↑」按单档翻倍记（risk:24）。
 * 四档是**做法不同**：poor 写出「差」的具体做法，pass 形式合规，
 * good 扎实，great 建机制。越权红线在正文点明，poor 档踩线处标 mods.overreach。
 * ----------------------------------------------------------------------------
 * ⚠ lint 预期内报错（校验器口径，非本文件可修，需 template.js 侧放行）：
 *   · 12 条「id 应形如 线.格.变体」——lk.* 命名是 linkage.js.check() 强制的
 *     （"联动节点必须用 lk.* 专属卡"），与 template.js 旧 id 正则冲突；
 *   · lk.inv4「S≥1.5 不应只挂科员」——roles 定稿 ['C']（改 ['C','D'] 会触发
 *     D7 越出 3.5.14 白名单，更糟）；T.check 已有 opt.allowBigForClerk 钩子，
 *     checkAll 对 line==='link' 传入即可放行。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'link', name: '跨机构联动', tier: '核心',
    depts: [], clusters: ['office_affairs', 'justice', 'agri_water', 'urban'],
    note: '联动链专属模板：只由 L2-services/linkage.js 按链投放，不进日常池'
  });

  ST.content.addTemplates([

    /* ================= 政府投资立项与预算衔接链（B 包 4 环） ================= */
    {
      id: 'lk.inv1', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '地基都挖开了，备案才报到你手上',
      body: '{place}片区的{word}项目，概算{money}，开工已经{days}，备案材料今天才递到你窗口。施工方说等不起批复，{dept}的领导口头点过头。地勘、桩基的钱已经砸下去，备案核不核，字在你手上。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' }, dept: { kind: 'dept' }, place: { kind: 'place' }, word: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核查补办并推动审批衔接：记录实际开工时间，符合备案条件才按实受理，违法线索抄送监管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟退回缺项同时提供补办清单：并行核实现场，材料补齐后依法受理；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定补办条件：保留实际开工记录，待有权部门审查后办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倒签备案日期掩盖先开工：把补办写成开工前办理，替施工方遮掩违法" }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 12 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, health: -2, pan: { gdp: 12 } }
      }
    },
    {
      id: 'lk.inv2', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '概算超了{money}，追加的条子送到案头',
      body: '{word}项目决算超出概算{money}，{dept}打报告请求追加配套，话撂在路上：款不到位就停工，工期已经误了{days}。库里能动的只有{place}那笔专项资金，用途写得明明白白。今天办公会要定个说法。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' }, dept: { kind: 'dept' }, place: { kind: 'place' }, word: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "评审超支并依法安排追加：审计核因，按预算调整权限报审，获批后分月拨付" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩减后续建设规模：核实必要支出，提出减项方案以降低追加资金需求" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回补全评审材料：书面告知缺项，预算调整获批后再办" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', advance: true, text: "挪用专项资金救急：明知用途限定仍直接划款，事后再补手续" }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 12 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, health: -2, pan: { budget: 8 } }
      }
    },
    {
      id: 'lk.inv3', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '过了{days}，桩子就下不去了',
      body: '{word}项目今天要上常务会定盘子。{days}后是{place}那段工程的窗口期，误过去要再等一年。会上{dept}说前置在自然资源，自然资源说要等环评，环评在生态环境手上，两个文都在转圈。会还开不开、怎么定，主持的是你。',
      slots: { days: { kind: 'days' }, dept: { kind: 'dept' }, place: { kind: 'place' }, word: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法组织并联办理前置条件：把前置条件编成并联审批流程图，挂图作战、每周调度，延误责任落到科室和个人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调整工程时序保留施工窗口：先完成不依赖争议审批的准备工作，获批后施工" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓定盘等待前置条件：列明审批清单，各部门按权限认领报审" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "跳过前置审批直接开工：为赶窗口期拍板先干，绕开用地和环评" }
      ],
      chainDelta: {
        poor: { pol: -2 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, health: -2, pan: { gdp: 6, budget: 6 } }
      }
    },
    {
      /* roles 按定稿保持 ['C']：改 ['C','D'] 会触发「D 在阶段 7 不合法」
       * （matrix.legal.D＝1,2,4,5,6），两害相权保留 ['C']。
       * S≥1.5 只挂科员 与 lk.* id 格式两处报错属校验器口径问题，
       * 需 template.js 侧对 link 线放行（check 已有 opt.allowBigForClerk 钩子），
       * 已报 lead 处理。 */
      id: 'lk.inv4', affair: 'executive', phase: 7, roles: ['C'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '审查意见初稿，先别替你开口',
      body: '民大常委会下周初审{word}专项预算，涉及{money}。你替{dept}准备说明材料，差三块：支出依据、绩效目标、上年整改情况。主任交代了一句：材料给代表看可以，话不要替代表说。',
      slots: { money: { kind: 'money' }, dept: { kind: 'dept' }, word: { kind: 'word', words: ['市政道路改造', '老旧小区更新', '教育均衡发展', '医疗卫生服务', '乡村振兴示范', '生态环保工程', '产业园区配套', '防洪排涝设施'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补齐依据并提供独立审查材料：三块短板补齐，再按代表关注点整理问询清单，附数据出处，让审查自己对得上账；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批补交预算说明：先送已核实数据，余项列明补齐时限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定说明材料：如实列出缺项，待主管负责人审核后送审；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "代替代表写批准结论：把建议批准塞进初稿，引导代表照念" }
      ],
      chainDelta: {
        poor: { pol: -1 },
        pass: { pol: 1 },
        good: { pol: 4, health: -1 },
        great: { pol: 8, rep: 2, health: -2 }
      }
    },

    /* ================= 生态环境公益诉讼链（B 包 4 环） ================= */
    {
      id: 'lk.pil1', affair: 'executive', phase: 1, roles: ['C'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '立案数还差一件，线索正好有一条',
      body: '{place}河边有{word}的线索，{dept}三天前转来，照片上水色发黑。月底案-结率考核还差一件凑整。立，实地查要跑几天；不立，这条线索也可能一直躺在那。',
      slots: { place: { kind: 'place' }, word: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实污染证据并提出督促履职意见：检测、走访、台账三样证据做齐，建议点到具体排口和时段，发出后第十五天上门回头看；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟固定排口证据再调查损害范围：先检测留证，受损范围继续调查后补充意见；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请依法审查立案条件：提交现场线索和现有证据，待承办负责人决定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "复制旧建议虚报结案：不核实具体排污事实，靠最短期限凑办案数" }
      ],
      chainDelta: {
        poor: { pol: -1 },
        pass: { pol: 2 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 3, health: -2 }
      }
    },
    {
      id: 'lk.pil2', affair: 'executive', phase: 4, roles: ['D'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '督促履职文书到期，垃圾还在田埂上',
      body: '{place}的固废倾倒点，检察院的督促履职建议书送到已经{days}。现场几十车建筑垃圾压着田埂，防渗膜破了两个口子，下面就是耕地。罚款额度有上限，修复没人提，采访车停在路口。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法组织清运修复并追偿：当场定清运、修复、追偿三步，每步有人签字验收，修复费用一分向倾倒方追到底，顺带把偷倒举报渠道建起来" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "阻断污染再分阶段修复：实施临时防渗，检测耕地后依法验收" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定履职整改方案：列明损害、责任和资金条件，待有权机关决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "罚款代替治理虚报销号：放任修复义务落空，以罚款代替治理" }
      ],
      chainDelta: {
        poor: { pol: -2, rep: -3, pan: { env: -15 } },
        pass: { pol: 1 },
        good: { pol: 4, health: -1, pan: { gdp: -5, env: 6 } },
        great: { pol: 8, health: -2, pan: { env: 12 } }
      }
    },
    {
      id: 'lk.pil3', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '督促半年无果，今天上检委会',
      body: '{word}案督促了半年没有结果，今天上检委会。{dept}说整治有台账，办案组上门复查，台账上两个点位仍是荒地。有的委员主张起诉，有的怕赢了官司执行不了。两本账都摆在桌上。',
      slots: { word: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提出可执行诉请依法推进诉讼：把半年来的文书、检测、回访装订成册随案移送，诉请把修复目标和期限写成可量化、可执行的条款" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补查修复可行性后报审：核实现场和履行条件，再依法提出诉讼建议" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请检委会审议起诉：如实提交督促过程与复查证据，按表决结论办理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "会前私下约定判决结果：向法院递话替合议庭定调，干预审判" }
      ],
      chainDelta: {
        poor: { pol: -2 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, health: -2, pan: { env: 10 } }
      }
    },
    {
      id: 'lk.pil4', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '判是判了，草还没补种',
      body: '{word}案判决生效{days}，复绿工地只进过一次场，修复资金还趴在被告账上。执行归执行局管，判后修复没人跟踪。台账要报，你手里是签发权和一次次回访电话。',
      slots: { days: { kind: 'days' }, word: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "跟踪生效判项并依法公开进展：台账、回访、公开三件事一起办，判项落实情况每半年向民大报一次，全程不碰未审案件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中追查修复资金：会同执行部门依法核对划转，先解决资金堵点" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请执行部门审查措施：提交未履行判项和回访记录，等待依法处理" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "干预下一案件裁判：借协调会提前约定未审案件判多少" }
      ],
      chainDelta: {
        poor: { pol: -2 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, health: -2, pan: { env: 8 } }
      }
    },

    /* ============ 职务犯罪「后半篇文章」链（B 包 4 环） ============ */
    {
      id: 'lk.jsd1', affair: 'executive', phase: 2, roles: ['D'], size: 2.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '留置批不批，两句话都在耳边',
      body: '线索牵出{dept}的{person}，初步核实涉案{money}。有人递话：此人路子野，动了没有退路；也有人放风：案情没透，再研究。隔壁组一个普通刑案也在等你签字，手续都齐了。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依权限报审留置并落实安全措施：报批、安全预案、谈供方案逐人过一遍，四个环节专人管控，打探案情的一律登记备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "继续核实证据后申请措施：先查清关键事实，必要时依法报审留置" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请有权机关审查条件：提交初核材料和风险评估，待正式决定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "借再研究压住线索：受说情影响扣住案件，连无关普通案也拖住" }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 24 },
        pass: { pol: 2 },
        good: { pol: 6, risk: -3, health: -1 },
        great: { pol: 11, rep: 5, health: -2 }
      }
    },
    {
      id: 'lk.jsd2', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '第三笔凭证对不上，起诉的工期在倒数',
      body: '{person}案调查终结移送审查起诉。你复核卷宗，第三笔{money}的凭证对不上，鉴定意见还缺一页签字。退回补证要压{days}，起诉时效越来越近。',
      slots: { person: { kind: 'person' }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "列清全部缺口补证后依法处理：证据链缺口一次列全再退回，列跟踪台账，补不上去就不进入起诉程序" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批核实争议款项：先核清已有部分，待证据足够再依法决定起诉范围" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回补充调查：列明矛盾和签字缺页，按法定期限等待补证" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "隐去证据疑点强行起诉：只记在私本里，未补正就把案件诉出去" }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 12 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 4, health: -2 }
      }
    },
    {
      id: 'lk.jsd3', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '高赞评论说：必须重判',
      body: '{person}涉{word}案判决书稿在你案头，量刑区间上下限差着三年。网上议论正热，高赞的说法是要重；判轻了不好交代，判重了法律那一关过不去。签发之前，宣传部门先来问口径。',
      slots: { person: { kind: 'person' }, word: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法量刑并公开释法说理：依法定档，判决理由全部公开，释法说理提前备好，再给{dept}发司法建议堵制度口子" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定回应为判决理由：依法逐项比对量刑情节，避免扩展案外安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请有权审判组织复核争议：列明量刑依据，待依法审议后签发" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "迎合舆论从重裁判：撇开法定情节取上限，故意简化理由" }
      ],
      chainDelta: {
        poor: { pol: -2, rep: -3 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 4, health: -2 }
      }
    },
    {
      id: 'lk.jsd4', affair: 'executive', phase: 6, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '监察建议转发完，就算整改了？',
      body: '监察建议书送来一个月，全文转发{dept}的红头文件已经发完。建议书点的三个风险口子，两个在{word}审批上，一个在资金复核上。回头看的通知发不发、怎么看，今天定。',
      slots: { dept: { kind: 'dept' }, word: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "整改风险并建立定期复验：建整改台账、定期复验、向内公开，半年内请监察机关复核一次，把同类岗位风险清单重新过一遍" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中纠正三个具体漏洞：先落实岗位措施，到期验效果，其他制度随后修订" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请办公会审定整改清单：写明责任科室和报送要求，待审定后落实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把转文开会冒充整改：只做台账，风险口子实际不改" }
      ],
      chainDelta: {
        poor: { pol: -1 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 3, health: -2 }
      }
    }

  ], 'link');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
