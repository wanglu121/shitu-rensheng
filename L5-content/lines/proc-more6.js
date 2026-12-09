/* ============================================================================
 * L5-content/lines/proc-more6.js —— 检察院线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'proc'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：批捕的印章悬在半空——捕与不捕之间，是两份人生。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：案件比台账）--- */
    {
      id: 'proc.C1.e', affair: 'clerical', line: 'proc', phase: 1, roles: ['C'], size: 0.5, cluster: 'statistics',
      line: 'proc', source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '案件质量台账，{place}的「捕后不诉」连续三月挂零容忍线',
      body: '案件质量核心指标台账：{place}办案组「捕后不诉」连续三月踩线——批捕时证据不足、起诉时补不了，说明批捕阶段把关粗。台账{days}内报检委会，组长的解释写了两页。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟据实分析并强化逮捕必要性审查：整改由检委会审定，涉案台账公开范围依法核定；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中复核该组再分期完善审捕规则：照报，对组长诫勉提醒，下季度指标重点盯；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交逐案质量与组长说明检委会审议：不单凭指标认定过错，依法等审查意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "美化捕后不诉数据遮掩把关问题：指标是给外人看的，台账数字美化一下" }
      ]
    },

    /* --- C4 审批执行（own：认罪认罚具结）--- */
    {
      id: 'proc.C4.e', affair: 'executive', line: 'proc', phase: 4, roles: ['C'], size: 1.0, cluster: 'justice',
      line: 'proc', source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '认罪认罚具结书，{person}的辩护人「在场」栏是空的',
      body: '{person}涉嫌{subject}案认罪认罚，具结书签署时辩护人未在场，「在场见证」栏空着——按规程该具结程序有瑕疵，量刑建议的效力可能被质疑。{days}内要起诉，补签还是重签?',
      slots: { person: { kind: 'person' }, subject: { kind: 'word', cluster: 'justice' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟通知辩护人在场重新合法具结：程序重走：通知辩护人在场重新签署具结书，办案人写程序瑕疵说明担责——效率让位于程序正义；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟转用普通程序依法审查：不追认缺席见证，告知嫌疑人程序选择与量刑依据，保护合法辩护；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定具结瑕疵补正路径：保全原书与录像，修复前不将旧具结当合规；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "按缺见证具结直接推进起诉：赶在{days}内起诉，瑕疵等法院挑出来再说" }
      ]
    },

    /* --- C5 要素与资金配置（own：司法警察装备）--- */
    {
      id: 'proc.C5.b', affair: 'executive', line: 'proc', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'proc', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '司法警察装备采购，{amount}的预算「戒具占了大头」',
      body: '司法警察大队装备采购清单{amount}：戒具和防护装备占七成，办案区安检设备老化却只列了「延用」。两年前邻院出过被告人袭击办案人员的先例。清单要你签意见。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按风险重配安检与标准戒具：调整结构：安检与办案区防护设备优先，戒具按标准配置不超配，采购论证附邻院先例风险评估，预算重新报批；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保两类标准配置并分批买安检：两块都保，安检设备先买，戒具压缩到标准下限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交法警装备论证与预算会审：附安检老化风险，审定前不照单全买；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "超标准买装备装正规：装备越全越像话，全买了才显得正规" }
      ]
    },

    /* --- C7 归档检查（own：检察建议回复逾期）--- */
    {
      id: 'proc.C7.e', affair: 'clerical', line: 'proc', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'proc', source: 'own', urgency: 0, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '检察建议回复逾期台账，{amount}件「正在研究」研究了一季度',
      body: '检察建议回复逾期台账：{amount}件被建议单位逾期未回复或以「正在研究」拖延——建议发出去没牙，等于提醒函。台账要报检委会并决定跟进方式。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟面商逾期建议并依法升级督促：逾期件逐一面商并明确整改时限，拒不回复的按规程报请上级检察院建议其上级机关督促，台账如实上报；将拟办意见报承办负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中走访一轮再分批升级：上门沟通一轮，仍不回复的启动督促程序；将拟办意见报承办负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交建议逾期清单检委会审议：依法催回复，待有权审定升级办法；将拟办意见报承办负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改沟通中状态掩盖逾期不落实：各单位都有难处，台账改成「沟通中」" }
      ]
    },

    /* --- D1 方案与部署（own：公益诉讼线索排查）--- */
    {
      id: 'proc.D1.a', affair: 'clerical', line: 'proc', phase: 1, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'proc', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '公益诉讼线索排查计划，{place}的线索都「指向同一个口子」',
      body: '公益诉讼线索年度排查计划：{place}的食药、环保线索大多指向同一个监管环节——行政机关「履职不到位」。立案前要先与行政机关磋商，磋商还是直接起诉的策略要你定。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法磋商诉前督促后起诉兜底：履行法定诉前建议与期限，不以普通磋商替代必要程序" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中办两重点机关其余持续排查：重点两家先行磋商，其余线索继续排查储备" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交公益诉讼线索立案条件审查：按实登记，未核条件不凑数量立案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照顾部门关系压公益损害线索：起诉影响部门关系，线索归档不入程序" }
      ]
    },

    /* --- D4 审批执行（own：侦查活动监督）--- */
    {
      id: 'proc.D4.a', affair: 'clerical', line: 'proc', phase: 4, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'proc', source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '侦查监督纠正材料，讯问录像「缺失的两小时」',
      body: '审查{person}案时发现关键讯问的同步录像缺失两小时，侦查机关解释「设备故障」。监督纠正材料要发——发了就是与侦查机关撕破脸，不发{person}的辩解就没了对证。{days}内要出意见。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "书面监督缺录像并依法审证据：核是否违法取证，符合排除条件的依法排除，不因缺录像自动定罪或排除" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中补强证据并依法核验自愿性：监督记录书面留痕，不用补强掩盖非法取证" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交录像缺口合法性专项审查：保全讯问资料，待依法决定排除及纠正意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推法院审证逃避侦查监督：证据能不能用法院说了算，我们别多事" }
      ]
    },

    /* --- P6 处置问责（own：无罪判决倒查）--- */
    {
      id: 'proc.P6.a', affair: 'supervisory', line: 'proc', phase: 6, roles: ['P'], size: 1.5, cluster: 'justice',
      line: 'proc', source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '无罪判决下来，倒查发现「审查起诉时的疑点被写成了结论」',
      body: '{place}一起案件判无罪，倒查：审查起诉阶段的证据疑点在报告里被写成了「足以认定」——经办人当时就有不同意见记录在卷。倒查报告要报检委会，写「认识分歧」还是「把关失守」?',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促按疑点记录分层核把关责任：按「把关失守」如实定档：经办与审核责任分层认定，不同意见记录作为减责情节写明，检委会通报全院并以案促改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中核审核责任再审经办异议：认定审核责任为主，经办人诫勉，检委会通报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交无罪案责任倒查审议：保全不同意见，依法确认司法风险与履职过错" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借法院无罪虚报已尽责：无罪判决是法院的事，倒查报告写「已尽责」" }
      ]
    },

    /* --- D5 处置（people：民事判决监督申请）--- */
    {
      id: 'proc.D5.b', affair: 'service', line: 'proc', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'proc', source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '{person}抱着{days}的申诉材料来了，「法院说我没新证据」',
      body: '{person}不服生效民事判决申请检察监督，材料攒了{days}厚。他发现的证据线索指向对方伪造签章——这在民事审判里没被审查过。受理还是不受理，窗口把材料推给你。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法受理核签章并审监督方式：受理并启动核查：伪造签章属可鉴定的实体线索，委托鉴定并听取双方意见，查实的依法抗诉或再审检察建议，全程书面告知{person}进度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "登记审查先鉴别签章线索：受理审查，先就签章线索委托初步鉴别再定监督方式" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交民事监督受理条件审查：核法定再审前置情形，符合条件受理，不机械推回法院" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借判决已生效拒核监督线索：生效判决都下来了，检察院不多管民事闲事" }
      ]
    },

    /* --- D6 处置问责（people：羁押必要性审查）--- */
    {
      id: 'proc.D6.a', affair: 'service', line: 'proc', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'proc', source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '{person}为在押父亲申请羁押必要性审查，「看守所说人没问题」',
      body: '{person}的父亲{days}前被拘留，病情加重看守所医务室看过说「没问题」。家属申请羁押必要性审查，材料转了一圈回到原办案单位——「嫌疑人情况稳定」。第三方医疗意见要不要启动，材料推给你。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核羁押健康并申请独立医疗评估：核拘留或逮捕阶段权限，符合条件建议有权机关变更措施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排外院复诊后提合法变更意见：安排看守所外的医院复诊，结论达标即启动变更程序" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交病情与强制措施必要性审查：保留家属病历和办案意见，不仅凭稳定答复下结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借在押常态拒查加重病情：在押人员都这样，家属闹归闹，程序不能松" }
      ]
    },

    /* --- M3 跨部门协调（people：附条件不起诉帮教）--- */
    {
      id: 'proc.M3.b', affair: 'service', line: 'proc', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      line: 'proc', source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '附条件不起诉考察期，{person}的企业不收「有案底的学徒」',
      body: '涉罪未成年人{person}适用附条件不起诉，考察期要有帮教单位接收技能培训——找了{amount}家企业，一听「涉罪」都摇头。考察期{days}内没有接收单位，等于把人推回老路。帮教基地的事要你牵头。',
      slots: { person: { kind: 'person' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建依法保密的帮教观护基地：牵头建帮教基地：联合人社认定两家企业为观护点并给政策清单，记录封存制度向企业书面讲透，{person}{days}内先行安置" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排公益训练过渡再建设基地：先安排公益岗位过渡考察，基地建设列入下年计划" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交未成年人考察安置方案审议：监护职责依法落实，缺观护单位如实报审" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝落实帮教任考察空转：涉罪的少沾为妙，考察期到了按程序走" }
      ]
    },

    /* --- P3 审议部署（people：公益诉讼公开听证）--- */
    {
      id: 'proc.P3.a', affair: 'service', line: 'proc', phase: 3, roles: ['P'], size: 1.5, cluster: 'justice',
      line: 'proc', source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '公益诉讼诉前磋商公开听证，行政机关带了「三份整改文件」',
      body: '{place}饮用水源保护公益诉讼诉前程序公开听证：行政机关带了三份历史整改文件自证「一直在管」，可水源地的排污口上周还在排水。听证结论是认可整改承诺还是直接起诉，检委会要你定调。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促现场核履职并依法起诉：法定诉前期限届满仍未整改才依法起诉，不用听证替代前置程序" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法给最后整改期并约复验：给最后{days}整改期并约定复核，逾期起诉，听证纪要公示" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交听证证据与整改承诺会审：原文件与排口现状并列，未查实不作结案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把监督听证改碰头会保部门面子：部门面子要留，听证会开成碰头会，谁也别下不来台" }
      ]
    },

    /* --- M5 要素与资金配置（cross：两法衔接平台）--- */
    {
      id: 'proc.M5.a', affair: 'supervisory', line: 'proc', phase: 5, roles: ['M'], size: 1.5, cluster: 'statistics',
      line: 'proc', source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '两法衔接平台「空转」，{amount}条行政处罚记录零移送',
      body: '行政执法与刑事司法衔接平台上线一年：{dept}辖区录入行政处罚{amount}条，涉刑移送为零——不是没有该移送的，是行政机关「以罚代刑」顺手。平台数据摆着，推动机制要你定。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立涉刑数据巡检与督促移送：「数据巡检+典型督办」：每月筛查涉刑要件案卷，发现以罚代刑的逐案督办并通报，衔接机制写入联席纪要与考核挂钩" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "抽重点案卷逐案纠正未移送：抽{amount}条重点核查，发现该移未移的逐案纠正" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两法衔接异常专项审查：保留零移送数据，依法核是否应移送" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用罚款入库替代刑事移送：罚款进了财政也是办了案，大家相安无事" }
      ]
    },

    /* --- E2 方案与部署（cross：检察建议与监察建议边界）--- */
    {
      id: 'proc.E2.a', affair: 'deliberative', line: 'proc', phase: 2, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      line: 'proc', source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '同一个单位收到两份建议书，检察一份、监察一份',
      body: '{place}某局因同类问题收到两份建议书：检察建议管「公益损害整改」，监察建议管「廉政风险防控」——单位领导诉苦「一个楼里的两个口，整改报表做了两套」。协作还是各管各的，{days}内两家要有口径。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "建立一单分栏协同整改机制：建「一单双栏」协作机制：同一问题一次送达、整改台账分栏归口，两家互认整改证据，机制会签下发并公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "联合办本案再会审常设机制：个案先联合送达一次，机制问题列联席议题" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交双建议法律职责衔接审议：各依法送达，避免重复材料的措施待会签" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把发建议当履职完成拒跟整改：管他单位死活，建议书发了我们就算履职了" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：巡视整改反馈）--- */
    {
      id: 'proc.E5.a', affair: 'supervisory', line: 'proc', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      line: 'proc', source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '巡视整改反馈到了，{place}的「插手过问案件记录」是空白页',
      body: '上级巡视反馈：{place}检察环节「领导干部干预插手司法活动记录」台账整本空白——不是没有过问，是没人敢记也没人查记。整改报告{days}内要交，整改方案要你出。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法补录并倒查真实过问：整改方案「记录+倒查」双轨：过问案件全面补录并设留痕系统强制项，对已办结案件抽查倒查，如实报告不遮「空白页」的成因" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补录制度先行重点案分批倒查：先建补录制度并公示，倒查范围限近两年重点案件" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交空白台账成因专项审查：如实报未记录问题，等审定完善留痕规则" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "编造过问记录应付巡视：连夜把台账「补」几条进去，报告好看要紧" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
