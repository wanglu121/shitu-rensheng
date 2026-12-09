/* ============================================================================
 * L5-content/lines/medins.js —— 条线「医疗保障」
 * ----------------------------------------------------------------------------
 * 依据 P0311（医保：基金征缴与待遇支付、支付方式管理、定点机构协议管理与
 *        基金监管、药品耗材集中带量采购与价格招采、目录与异地就医结算）
 *        ＋ L0-config/deptprofiles.js 第 22 条。
 *
 * 本线的味道：管的是别人的钱，签的是自己的字。
 *   ① 基金是参保人的，飞检、稽核、挂床、串换药品，笔笔要能说得清。
 *   ② 定点准入、结余留用、集采回款，都是「求人的位置」，招呼最多。
 *   ③ 医院喊亏、患者要报、上级要控费，三方都在等你一句话。
 *
 * 8 张：C1／C4／C7（科员）＋ D4／D5（分管）＋ M3／M5（正职）＋ P6（委员会正职）。
 * 口径：金额用 {amount}、时限用 {days}，正文不写具体数字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'medins',
    name: '医疗保障',
    tier: '重要',
    depts: ['医疗保障局', '医保局'],
    clusters: ['livelihood', 'statistics', 'supply'],
    note: '医保口：基金监管与飞检、定点机构协议、集采与结余留用、异地结算，管的是参保人的钱'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：先把账翻一遍）--- */
    {
      id: 'medins.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '飞检组下周到，定点机构的账要先翻一遍',
      body: '上级通知飞行检查，{days}内到。主任让你先把{place}几家定点机构的结算单拉出来，看看有没有挂床、有没有串换药品的痕迹。翻不出来，检查组一来就得挨批。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟多指标筛查并提请依法核验：按住院天数、次均费用、药品进销存逐项筛，可疑件列成清单，同步让机构自查补材料；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中筛查大额和长期住院件：先拉大额和长期住院的单子看一遍，可疑的标出来；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟汇总机构自查材料报请复核：保留原始结算记录，未核实事项单列待查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "提前泄露飞检安排：暗示机构清理问题痕迹而不核查" }
      ]
    },

    /* --- C4 审批执行（科员：窗口办备案）--- */
    {
      id: 'medins.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '老人来办慢特病备案，检查报告落在家里',
      body: '来办备案的是{person}的老伴，说在{place}的医院确诊了，报告却落在家里。老太太说路远、来回一趟要一天，问能不能先办。窗口外面还排着一串号。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟调就诊记录核实后备案：先在系统里调就诊记录核，查得到就当场备案，报告后补，并告知可以线上补传；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟容缺受理再补齐检查报告：按容缺先受理，给她一张补正清单和期限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交缺报告资格复核：登记现有材料，依法告知补正要求和核定期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "一概拒办让老人反复来问：说没报告办不了，让她下周再来问问" }
      ]
    },

    /* --- C7 结果回写（科员：增幅要能解释）--- */
    {
      id: 'medins.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '基金支出增幅太高，上面要一份说明',
      body: '季度基金报表报上去，支出增幅被标了红。你翻了下，是{place}几家{org}的住院结算集中在这两个月，还有一批异地就医的费用补录进来。{days}内要书面说明。',
      slots: { place: { kind: 'place' }, org: { kind: 'org' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐笔归因并提示后续基金趋势：把集中结算和补录的明细逐笔列出，做增幅归因表随报告报，并提示下季度趋势；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按统一口径剔分一次性因素：按统一口径重算，一次性因素单列说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报异常增幅申请专题复核：真实报数，注明集中结算与补录尚待确认部分；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "调低支出增幅逃避监管：把增幅调低一点再报，免得被盯上" }
      ]
    },

    /* --- D4 审批执行（分管：定点协议准入）--- */
    {
      id: 'medins.D4.a', affair: 'clerical', phase: 4, roles: ['D'], size: 1.0, cluster: 'supply',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '一家民营医院申请定点，材料挑不出毛病',
      body: '{org}递了定点申请，材料齐、场地合规，评估打分也不低。可这家背后的人和{dept}的某位熟，评审会上有人提了一句，会后就有电话打到你这里来。',
      slots: { org: { kind: 'org' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依评估和协议条件办理定点：按评估结果和协议条件办，评审记录、打分表全部留档，打招呼的事记在案上" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法签约并强化条件复验：按程序签协议，附上服务能力和既往违规记录的条件" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请评审组复议利益冲突：记录打招呼事项，审定前暂缓争议签约" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "签定点后索取好处：顺水推舟放行后要求机构表示" }
      ]
    },

    /* --- D5 监督检查（分管：挂床疑点）--- */
    {
      id: 'medins.D5.a', affair: 'clerical', phase: 5, roles: ['D'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '稽核发现挂床住院，医院说是老人自己要住',
      body: '稽核比对发现{place}一家{org}有挂床的疑点：人不在院，费用照结。院长说老人家里没人照顾，是自己要求留在院里。病历和护理记录都补得整整齐齐。',
      slots: { place: { kind: 'place' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实挂床并追款转介护理需求：调护理记录、监控和医嘱核对，属实的按协议处理并追回基金，同时把长期护理需求转介养老" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法暂停争议结算后限期复核：先暂停这家机构的结算，限期说明，复查不过再处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交挂床疑点专项审查：索取整改与原始证据，依结论处理而不凭报告销号" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除挂床疑点保护医院：口头提醒一下，把疑点从稽核台账里删掉" }
      ]
    },

    /* --- M3 决策拍板（正职：总额预算怎么落）--- */
    {
      id: 'medins.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '总额预算压下来，医院说再压就收不了病人',
      body: '上级把总额预算砍了一块，{place}几家医院都来找，说再压就要推病人、要停一些病区。另一边是患者报销不能等。{dept}算了几套方案，都摆在你桌上。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按病种数据分预算并设风险金：按病种和人次历史数据分预算，留出风险调剂金，把转诊和异地结算的通道讲清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按上年基数与考核共担超支：先按上年实际给基数，超支部分按考核分担，方案报上级" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交预算分配方案报上级审定：列明各院需求和风险，审定前不强定额度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借控费拒认合规费用：不核超支原因便让医院挂账承担" }
      ]
    },

    /* --- M5 要素与资金配置（正职：结余留用怎么分）--- */
    {
      id: 'medins.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'supply',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '集采结余留用资金下来，几家医院都在递材料',
      body: '结余留用资金{amount}分到各家，考核指标一挂，谁都想多拿。有一家{org}的院长是{person}的老部下，材料做得漂亮，可集采完成率排在中间。',
      slots: { amount: { kind: 'money' }, org: { kind: 'org' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按完成率和综合考核结算：严格按完成率和考核得分结算，算法和结果一并公示，打招呼的一律登记在案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按完成率单项排序并公示：强调集采履约，不额外提高其他综合指标权重" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请复核结余留用分配：附申报数与考核依据，审定前暂缓确定争议份额" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "抬高老部下医院档次：借再核考核表改动真实排名" }
      ]
    },

    /* --- P6 监督问责（委员会正职：定不移送的大方向）--- */
    {
      id: 'medins.P6.a', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '骗保的案子查清了，往上捅还是内部处理',
      body: '案子牵出{dept}的两个人，还有一家{org}长期串换药品。追回的钱不多，但性质难看，有人说内部处理算了，纪检问要不要移送。会上没人先开口。',
      slots: { dept: { kind: 'dept' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促依法移送并完善行业监控：定两条：该移送的按程序移送，同时全行业自查，把串换药品规则嵌进智能监管" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "督促先移送责任线索再作协议整治：该移送的移送，其余按协议处理、全市通报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交证据及移送意见集体审议：由有权机关依法认定，会议不替代刑事或纪检程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压案假称证据不足：明知事实查清仍要求内部了结" }
      ]
    }

  ], 'medins');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
