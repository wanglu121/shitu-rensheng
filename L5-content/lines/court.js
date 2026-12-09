/* ============================================================================
 * L5-content/lines/court.js —— 条线「法院」（人民法院）
 * ----------------------------------------------------------------------------
 * 依据 P0323：审判机关承担案件审理、执行攻坚、涉诉信访化解；坚持不告不理，
 * 不代替行政机关作出决策。属「核心」档（终局性权力，错一件就是错一案）。
 *
 * 本线的味道：判的是别人的输赢，担的是自己的审限。行政的招呼、当事人的眼泪、
 * 执行不了的判决书，都得在「依法」两个字里找出一条能走的路。
 * 八张覆盖：C1 立案窗口／C4 审限与鉴定／C7 卷宗与文书上网／
 * D1 执行攻坚方案／D5 涉诉信访化解／M3 与行政机关联席／
 * M6 领导批示干预个案／P3 专业法官会议。
 * 口径：正文不写具体数值，时限用 {days}，金额用 {amount}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'court',
    name: '法院',
    tier: '核心',
    depts: ['人民法院', '法院'],
    clusters: ['justice', 'office_affairs', 'statistics'],
    note: '审判机关：案件审理、执行攻坚、涉诉信访化解；不告不理，不代替行政机关作决策，终局权力最怕一步走错'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：立案窗口）--- */
    {
      id: 'court.C1.a', affair: 'supervisory', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '窗口来了个当事人，材料不全却要当场立案',
      body: '起诉材料缺主体证明和一份关键证据，当事人说跑了三趟，情绪上来了，站在窗口不走。立案登记制下材料不全怎么处理，得当场说清。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟接收材料并一次告知补正：一次性书面告知补正事项和期限，先出具接收凭证，符合条件的一次办结；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟预约辅导补齐后立案：出具收件凭证并约定补正辅导时间，帮助当事人完整提交，接受立案时间延后；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核立案缺项：登记收到的材料与当事人诉求，请立案负责人审查补正范围，依规告知待审结果；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造管辖理由推走当事人：明知应由本窗口处理仍叫其去其他庭室反复询问" }
      ]
    },

    /* --- C4 审批执行（科员：审限临近）--- */
    {
      id: 'court.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 1, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审限只剩几天，鉴定报告卡在机构那边',
      body: '一件案子等鉴定意见，机构说还要再等一阵。审限只剩{days}，系统里的红灯已经亮了，法官问你怎么办。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法调整审限并催办鉴定：依法办理扣除审限或延长手续并告知当事人，同时书面催办鉴定机构；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟申请更换合法鉴定路径：核实替代机构或方式的适用条件，报法官审查后转换，增加交接成本换取不再单等原机构；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查审限手续：列明剩余期限与鉴定进度，提请法官决定扣除或延长，未审定前不改系统日期；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改立案日期消除红灯：用假日期遮掩超期，剥夺当事人对真实审限的知情" }
      ]
    },

    /* --- C7 总结评估（科员：文书上网）--- */
    {
      id: 'court.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '判决书要上网，当事人要求把姓名隐掉',
      body: '一份判决生效，按规定应公开。当事人来找，说孩子还小，能不能不写全名、不写单位。审管办催着{days}内完成上网。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按法定范围隐名并公开：按公开规定做隐名处理，该公开的部分照常公开，不符合条件的不上网并说明依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟发布依法可公开的部分：对敏感段落逐项核验并作必要隐名，保留裁判公开信息，增加编辑成本换取隐私保护；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请审查不公开申请：将当事人诉求及依据报审管负责人，对争议文书暂缓上传等待审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私自扣下应公开文书：不履行审查程序就将整份文书从公开清单删除，掩盖处理记录" }
      ]
    },

    /* --- D1 动议酝酿（分管副职：执行攻坚）--- */
    {
      id: 'court.D1.a', affair: 'clerical', phase: 1, roles: ['D'], size: 1, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '执行积案压了一堆，方案要报上去',
      body: '上级部署执行攻坚，局里积案多，涉企涉民的都有。有被执行人确实没钱，也有财产被藏起来的。方案里怎么分类，得先定。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分类执行积案：按有无财产、履行能力分类施策，无财产的依法终本并做好释明，有履行能力的集中查控" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中攻坚有财产案件：先处理查控线索明确的案件，无财产案依法审查并保留恢复路径，接受复杂案清理较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送积案分类方案：把财产状况与履行能力逐案列明，交执行会议确定行动次序，暂不集中处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "滥用终本冲结案率：把有财产或尚未充分调查的难案也做成终本，提前结束应继续的执行" }
      ]
    },

    /* --- D5 监督检查（分管副职：涉诉信访）--- */
    {
      id: 'court.D5.a', affair: 'service', phase: 5, roles: ['D'], size: 1.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一位当事人反复来访，说要见院长',
      body: '案子已经审结，当事人认为判得不公，几乎每周来一次，坐在大厅不走。上级转来的信访件压在手上，要求{days}内化解。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "开展判后答疑并引导救济：安排判后答疑并当面释明，告知救济途径，符合再审条件的引导依法申请，按期书面答复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织一次联合释明：集中法官与信访干部当面答复，书面列明依法申请再审途径，以集中答疑替代持续接访" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送涉诉信访审查：登记诉求与原裁判材料，按渠道提交有权部门审查，答复法定办理期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚假承诺改判劝离：明知无权改判仍许诺研究改判，只为让当事人离开大厅" }
      ]
    },

    /* --- M3 协调会商（正职：与行政机关联席）--- */
    {
      id: 'court.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '行政机关希望法院提前介入，把纠纷「指导」掉',
      body: '联席会上，行政机关提出某类纠纷多，希望法院提前给意见、帮着把案子在源头化解。听上去是诉源治理，边界却不好划。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "限定诉源治理参与边界：支持依法开展的调解与法律咨询，明确法院不代行政机关作决定、不就个案提前表态" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "提供培训与类案研讨：支持一般法律教育并拒绝个案预判，以间接指导换取较少的前端介入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交协作边界请示：把行政机关需求与独立审判风险报院内业务会议，待审定后答复参与方式" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "提前给个案裁判倾向：替行政机关看具体材料定处理方向，侵害之后案件的中立审判" }
      ]
    },

    /* --- M6 处置问责（正职：批示干预个案）--- */
    {
      id: 'court.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '一份批示转到桌上，要求某案「妥善处理」',
      body: '一件涉企案件正在审理，上级转来批示，话没说透但意思明白。承办人把卷宗抱来问你，该怎么回这个话。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "登记批示并依法独立办理：按法定程序办理，批示件登记归档，向转办方书面说明法院依法独立审理、不干预个案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定回复为程序进度：登记批示并依法告知转办方办理节点，保留沟通渠道但不评价实体结果" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报干预风险记录：把批示与口头要求按规定登记报告，待监督渠道处理，案件依法照常推进" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "暗示承办人按批示调解：用领导意图干预当事人意愿，逼迫以调解避开应有裁判" }
      ]
    },

    /* --- P3 协调会商（正职：专业法官会议）--- */
    {
      id: 'court.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 2, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '专业法官会议上，两种意见票数差不多',
      body: '一件疑难案件提交讨论，多数意见和少数意见几乎对半。承办人等着结论，合议庭又必须自己负责，会议记录怎么写成了难题。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "完整记录会议分歧：如实记录两种意见及理由，明确会议意见仅供参考、裁判结果由合议庭依法作出" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建议补证后重新讨论：保留全部意见，交合议庭依法判断是否补查关键事实，以延长讨论换取更可靠的裁判基础" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交分歧意见待合议：会议不作实体结论，将完整记录交合议庭按法定职责决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除少数意见伪造一致：把反对理由从记录中抹去，给合议庭制造虚假的统一意见" }
      ]
    }

  ], 'court');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
