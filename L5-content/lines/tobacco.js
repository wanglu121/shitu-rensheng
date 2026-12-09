/* ============================================================================
 * L5-content/lines/tobacco.js —— 烟草专卖条线
 * ----------------------------------------------------------------------------
 * 依据：P0297（第 8 条）——烟草专卖监管、卷烟经营与营销、烟叶生产。
 *   业务范围窄而专营门槛高，部门核心度一般档、上手度入门降权。
 *   主办典型：假私烟治理、专卖许可证管理、卷烟市场整顿。
 *
 * 本线的味道：政企合一、钱多事窄，案值小但每一件都牵着关系和面子。
 *   ① 一半是执法（打击假私烟、查窜货），一半是生意（货源分配、紧俏烟投放）
 *   ② 许可证和供货量都是稀缺资源，求人的、递话的从街口排到办公室
 *   ③ 检查次次扑空的时候，问题往往不在市场，在自己队伍里
 *
 * 8 张：C 3（C1/C4/C7）＋ D 2（D2/D5）＋ M 2（M3/M6）＋ E 1（E5），七阶段全覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'tobacco',
    name: '烟草专卖',
    tier: '一般',
    depts: ['烟草专卖局', '烟草公司'],
    clusters: ['commerce_soe', 'supply', 'office_affairs'],
    note: '政企合一的专营条线：打假打私、许可证与货源分配，案值不大但件件牵着人情'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、到期清理）--- */
    {
      id: 'tobacco.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '许可证快到期的一批零售户，得挨家摸一遍',
      body: '辖区一批卷烟零售许可证要到期，有的店早换了老板，有的地址搬了。所长让你{days}内摸清哪些还能续、哪些该注销，别留下无证经营的口子。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按到期名单核验经营并依法续办：按有效期排出名单，逐户上门核实经营地址和负责人，该续的告知材料、该注销的依法公告；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟电话核查加重点实查提出办理意见：先电话核一遍，重点户上门，把名单和处理意见报所长；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交续办与注销条件审查：如实列地址、负责人变更及缺证事项，报所长核验后分别告知；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "整批未经核验自动延续许可：整批先续上，等有人举报再回头查" }
      ]
    },

    /* --- C4 审批执行（科员：一线核查）--- */
    {
      id: 'tobacco.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人举报小店卖假烟，让先去转转',
      body: '有人举报街口小店卖便宜得离谱的烟，包装一看就不对。老板是本地人，见了穿制服的未必认。所长让你先去{place}转一圈，别打草惊蛇。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法购买留样并联合核查库存：先以消费者身份买两包留证，再联系稽查队一起进场，查进货渠道和库存；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟便装核查公开陈列后申请检查：便装去看一圈，把货架和价签拍照，回来报所长定下一步；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送假烟举报申请执法检查：登记举报和可见包装线索，请所长依法审定取证安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "提前通知店主转移疑似假烟：先给店主打个电话，让他把东西收一收" }
      ]
    },

    /* --- C7 结果回写（科员：战果与台账）--- */
    {
      id: 'tobacco.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '打假打私月报要报，这月没像样的案子',
      body: '上级要月度打假打私战果，这个月只查了几条零包烟，案值小得写不进总结。数字报低了要挨批，报高了日后核查对不上台账，两头都难。 局里要求{days}内出结果。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实报告打假战果并追线索：按实际查处情况报，把案件数、案值和线索来源列清，附一句下月重点和线索走向；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟实数上报单列在办进度：实数上报，把正在办的几件单列出来说明进度；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交月报战果口径审核：附立案、查获和未核线索清单，报主管核对，不把线索数算案数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚记未立案线索充当战果：凑几件充数，把没立案的也写进去" }
      ]
    },

    /* --- D2 前置把关（分管副职：专项行动方案）--- */
    {
      id: 'tobacco.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '卷烟市场整顿要出方案，重点在寄递环节',
      body: '上级部署卷烟市场专项整顿，重点是物流寄递环节的假私烟。辖区快递网点几十个，专卖人员就那么几个，方案得写清查哪几家、怎么联合邮政部门。 局里要求{days}内出结果。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "编排重点寄递网点联合检查方案：排出重点快递网点和集散点，明确联合执法方式、查验流程和线索移交口径，报分管审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试点大网点联合查验再推广：先选几个大网点试点联合查验，跑顺了再铺开" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交寄递整顿方案会审：明确各部门权限、检查流程和线索移交，获审定后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚写全覆盖方案被动等举报：方案写足，实际等举报上门再说" }
      ]
    },

    /* --- D5 监督检查（分管副职：窜货与囤货）--- */
    {
      id: 'tobacco.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '批发户进销对不上，明显在往外地窜货',
      body: '系统里一户批发户的进货量比销量大出一截，{place}的仓库却报空。业内人说他在往外地窜货赚差价。检查要拿证据，可人家仓库钥匙不好进。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核对进销库存并依法联合取证：调进货、销售和库存数据做比对，联合公安、市场监管一起进场，按证据定案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "外围取证后依法申请进场：先外围取证，把物流单据和资金流水调出来，再谈进场" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交批发流向异常核查方案：附订单、库存和可核物流线索，报主管依法审定检查，不强入无权场所" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "通风报信帮助批发户转货：提前打个招呼，让他把货挪走再查" }
      ]
    },

    /* --- M3 决策拍板（正职：许可证布局）--- */
    {
      id: 'tobacco.M3.a', affair: 'service', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一条街零售点已排满，还有人递材料办证',
      body: '一条不长的街上已经排了好几家卷烟零售点，又有人递材料要办证，说是残疾人创业。按布局规划不该批，可不批人情和舆论都不好看。 局里要求{days}内出结果。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按布局与法定例外审查办证：核实间距、残疾创业适用政策和规划条件，不符合则书面告知与救济，提供合法选址建议" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核实适用条件后指导替代选址：不降低规划要求，协助申请人找可符合条件门面，承担另选址成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交办证规划适用复核：附布局、实际密度及本人条件，期限内依法答复，不无期限压件" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "徇情越过布局发证：看谁打招呼就批给谁，规划以后再说" }
      ]
    },

    /* --- M6 监督问责（正职：内部通风报信）--- */
    {
      id: 'tobacco.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '突击检查次次扑空，有人给店里通了风',
      body: '连着几次突击检查都扑了空，店里像提前知道一样。有人反映某稽查员跟几条街的店主走得近，逢年过节有来往。上级要{days}内查清。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核查检查跑风并依法处理人员：调检查计划和行动时间，逐人核对谁知道行程，属实的按程序处理并调整稽查分工" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "更换检查组重查并独立核泄密：先换一组人重查那几条街，同时找当事人谈话" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交泄密举报监督核查：封存检查计划和知情范围，报纪检及主管审查，不向涉事人提前泄露" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把调查风声透给涉嫌泄密者：把风声透给他，让他自己注意点" }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：内管迎检）--- */
    {
      id: 'tobacco.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '内管检查要来，重点看紧俏烟怎么分',
      body: '上级内管部门要来查货源分配和紧俏烟投放，看有没有优亲厚友。台账是按月做的，可几个大户的供货记录经不起细看，得先自己过一遍。 局里要求{days}内出结果。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "对照投放规则自纠并如实报告：把大户供货记录和投放规则逐条对照，不合规的先自查自纠，形成说明一并报检查组" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点复核大户供货再分批审其余：先自查一遍，把明显说不通的几笔调出来备查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交供货偏差内管审查：保留原记录及规则，交监督部门核查优亲厚友线索" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改供货记录掩盖关系投放：临时把几笔供货记录改一改，别让检查组看见" }
      ]
    }

  ], 'tobacco');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
