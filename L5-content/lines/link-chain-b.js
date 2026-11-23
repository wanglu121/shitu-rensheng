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
        { tier: 'great', mods: {}, text: '备案照补、抄送监管和审计，再把批复要{days}的堵点写成材料，推动项目审批并联办理' },
        { tier: 'good', mods: {}, text: '现场核对形象进度，出书面核查记录，责令限期补办，受理情况抄送监管' },
        { tier: 'pass', mods: {}, text: '退回材料，书面告知先补手续，补齐再核备案' },
        { tier: 'poor', mods: {}, text: '生米已成熟饭，顺手把备案日子倒签到开工前，皆大欢喜' }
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
        { tier: 'great', mods: {}, text: '当场定分月拨付计划，超支原因交审计跟踪，再立一条规矩：凡超概算追加，先过评审再上会' },
        { tier: 'good', mods: {}, text: '先核超支原因，请评审机构出结论，按程序报预算调整方案，批下来再拨' },
        { tier: 'pass', mods: {}, text: '材料不全，退回补报；等预算调整批下来再办' },
        { tier: 'poor', mods: { overreach: true }, text: '先把{place}那笔专项划过去救急，用途回头再补手续' }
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
        { tier: 'great', mods: {}, text: '把前置条件编成并联审批流程图，挂图作战、每周调度，延误责任落到科室和个人' },
        { tier: 'good', mods: {}, text: '当场把各家的前置条件一项项摆出来，限时办结，签责任状' },
        { tier: 'pass', mods: {}, text: '宣布休会，前置条件列成清单，各部门书面认领、限期销号' },
        { tier: 'poor', mods: {}, text: '怕议而不决伤和气，拍板「先干起来再说」，散会' }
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
        { tier: 'great', mods: {}, text: '三块短板补齐，再按代表关注点整理问询清单，附数据出处，让审查自己对得上账' },
        { tier: 'good', mods: {}, text: '组织部门过一遍材料，疑点先挑出来，补齐后再送' },
        { tier: 'pass', mods: {}, text: '逐笔核对，缺什么如实注明，承诺补齐时间' },
        { tier: 'poor', mods: { overreach: true }, text: '把「建议批准」写进审查意见初稿，让代表照着念' }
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
        { tier: 'great', mods: {}, text: '检测、走访、台账三样证据做齐，建议点到具体排口和时段，发出后第十五天上门回头看' },
        { tier: 'good', mods: {}, text: '委托检测固定证据，对照法规写清违法事实和整改期限，发出建议并抄送生态部门' },
        { tier: 'pass', mods: {}, text: '实地走访两天，记下排污口位置时段，依程序发诉前检察建议' },
        { tier: 'poor', mods: {}, text: '建议照抄去年的模板，期限填最短，先轻松结案凑数' }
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
        { tier: 'great', mods: {}, text: '当场定清运、修复、追偿三步，每步有人签字验收，修复费用一分向倾倒方追到底，顺带把偷倒举报渠道建起来' },
        { tier: 'good', mods: {}, text: '责令倾倒方限期出修复方案，对耕地取样验收，修复不到位接着追' },
        { tier: 'pass', mods: {}, text: '组织把垃圾清运走，现场恢复原貌，先销号' },
        { tier: 'poor', mods: {}, text: '顶格罚款把案子销掉，防渗的事回头再说' }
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
        { tier: 'great', mods: {}, text: '把半年来的文书、检测、回访装订成册随案移送，诉请把修复目标和期限写成可量化、可执行的条款' },
        { tier: 'good', mods: {}, text: '把督促过程和复查证据如实通报，按检委会结论决定起诉，庭前备好证据链' },
        { tier: 'pass', mods: {}, text: '按程序表决，文书规范送出，起诉与否照结论办' },
        { tier: 'poor', mods: {}, text: '会前先给法院递话对表，把人家怎么判替他们定了' }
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
        { tier: 'great', mods: {}, text: '台账、回访、公开三件事一起办，判项落实情况每半年向民大报一次，全程不碰未审案件' },
        { tier: 'good', mods: {}, text: '依法裁判之外再进一步：会同执行局逐笔核对修复资金划转，督促限期进场复绿' },
        { tier: 'pass', mods: {}, text: '把判项逐项建台账，定期跟踪执行进展' },
        { tier: 'poor', mods: { overreach: true }, text: '主动拉一个协调会，把下一案大概判多少先定了调' }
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
        { tier: 'great', mods: {}, text: '报批、安全预案、谈供方案逐人过一遍，四个环节专人管控，打探案情的一律登记备案' },
        { tier: 'good', mods: {}, text: '报批同时作出安全预案，谈话全程录音录像，关键环节双人到场' },
        { tier: 'pass', mods: {}, text: '按程序报批留置，手续齐备后移交审理部门' },
        { tier: 'poor', mods: { overreach: true }, text: '以「再研究」把线索压进抽屉，顺手把普通刑案也一起扣着不办' }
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
        { tier: 'great', mods: {}, text: '证据链缺口一次列全再退回，列跟踪台账，补不上去就不进入起诉程序' },
        { tier: 'good', mods: {}, text: '逐份笔录对着卷宗核，矛盾点标出来，随卷附补证提纲' },
        { tier: 'pass', mods: {}, text: '列出问题清单，退回补充侦查，限期回移' },
        { tier: 'poor', mods: {}, text: '疑点记在个人笔记里，先按期起诉，庭上再说' }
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
        { tier: 'great', mods: {}, text: '依法定档，判决理由全部公开，释法说理提前备好，再给{dept}发司法建议堵制度口子' },
        { tier: 'good', mods: {}, text: '把量刑情节逐条比对同类判例，理由写满再签发' },
        { tier: 'pass', mods: {}, text: '在区间内依法定档，文书齐备，按期签发' },
        { tier: 'poor', mods: {}, text: '顺着网上最高的声音判，区间取上限，理由从简' }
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
        { tier: 'great', mods: {}, text: '建整改台账、定期复验、向内公开，半年内请监察机关复核一次，把同类岗位风险清单重新过一遍' },
        { tier: 'good', mods: {}, text: '三条建议逐条定措施、定责任人，回访复验整改效果，不到位的返工' },
        { tier: 'pass', mods: {}, text: '对照建议列整改清单，责任到科室，按时报送情况' },
        { tier: 'poor', mods: {}, text: '文件一转、会议一开就算交差，台账做得挺齐' }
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
