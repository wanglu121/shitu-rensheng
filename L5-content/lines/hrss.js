/* ============================================================================
 * L5-content/lines/hrss.js —— 条线「人力资源和社会保障」
 * ----------------------------------------------------------------------------
 * 依据 P0305（人社：就业促进与技能培训、社保基金管理与监督、工资福利与
 *        人事制度改革、劳动关系与农民工工资支付、人事考试安全）
 *        ＋ L0-config/deptprofiles.js 第 16 条。
 *
 * 本线的味道：一头连着企业的账，一头连着老百姓的活命钱。
 *   ① 欠薪、工伤、裁员、骗保——每一件都有人正等着结果过日子。
 *   ② 数是硬的：缴费基数、参保人数、留用人数，改一个数就是一笔钱。
 *   ③ 上级要报表口径，群众要当场兑现，窗口和工地两头跑。
 *
 * 8 张：C1／C4／C7（科员）＋ D4／D6（分管）＋ M3／M6（正职）＋ E5（常务）。
 * 口径：金额用 {amount}、时限用 {days}，正文不写具体数字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'hrss',
    name: '人力资源和社会保障',
    tier: '重要',
    depts: ['人力资源和社会保障局', '人社局', '人社厅'],
    clusters: ['livelihood', 'office_affairs', 'statistics'],
    note: '人社口：就业、社保基金、劳动关系与工资支付、人事考试，一头是企业账一头是活命钱'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：先摸线索）--- */
    {
      id: 'hrss.C1.a', affair: 'supervisory', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '年前欠薪线索下来了，要逐条核',
      body: '上级转来一批欠薪线索，{place}一家{org}被点名。主任让你先去摸底：还有多少人在等工资、老板还在不在、账上有没有钱。核不清楚后面就不好办，{days}内回话。',
      slots: { place: { kind: 'place' }, org: { kind: 'org' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐条核实并提请依法立案：一家一家跑，人数、欠薪月份、老板去向记成台账，同步报劳动监察立案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中核实高风险欠薪线索：先电话核一遍，情况严重的几家列出来上门；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟汇总乡镇初核材料报请复核：保留原始报送记录，注明尚未核实项目和复核需求；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报已协调解决：只问两家便把其余线索全部销号" }
      ]
    },

    /* --- C4 审批执行（科员：窗口受理）--- */
    {
      id: 'hrss.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工伤认定材料不全，家属在窗口哭',
      body: '来申请工伤的是{person}的家属，说人在{place}的工地上摔了，老板只垫了医药费就不管了。材料里缺一份劳动关系证明，可他们连合同都没签。窗口外还排着人。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟受理调查并补齐证据链：先收下材料，指导他们用工资流水、工牌、工友证言补链，同时给工地发调查函；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟容缺登记并一次告知补正事项：按容缺受理先接件，列一份补正清单，一次说清；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟引导依法确认劳动关系：对确需仲裁确认的争议说明依据，保留申请并依法衔接认定期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "一概退回无合同申请：不核实工资和工友证据，拒绝提供补正指导" }
      ]
    },

    /* --- C7 结果回写（科员：数据要能对账）--- */
    {
      id: 'hrss.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '就业数据报上去，增速和税务的差太多',
      body: '月度就业报表报上去被退回，说新增就业的增速和{dept}的参保数据对不上。你翻了下，是几家{org}的用工备案报到别的月份去了。{days}内要重报，还得附说明。',
      slots: { dept: { kind: 'dept' }, org: { kind: 'org' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟纠正跨月备案并统一统计口径：把跨月备案逐笔标出来，做一张口径对照说明随表报，同时把备案口径统一到月；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留既有月度口径并披露差异：按统一定义重算本期，跨月项列备注，下期再完善备案；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认就业统计口径：附差异表和跨月证据，申请核定后重报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推责税务拒绝对账：将已查明的跨月错误说成系统问题，让上级另找部门" }
      ]
    },

    /* --- D4 审批执行（分管：两个件都压在你这里）--- */
    {
      id: 'hrss.D4.a', affair: 'service', phase: 4, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '企业一边报裁员，一边申请稳岗返还',
      body: '一家{org}递了裁员方案，说要裁掉一条线；同时又来申请稳岗返还，说能不裁就不裁。两个件一个减人、一个保人，都压在你这里。工会已经打电话来问过两回。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "并案核定裁员程序与稳岗返还：先核裁员方案的程序和补偿，稳岗返还按实际留用人数核定，两个件并案答复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按可核实留用人数拨付稳岗返还：只拨符合现行条件部分，裁员方案补齐工会意见后再审" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓两件提请联合审查：核实留用承诺与裁员安排是否矛盾，书面告知企业补充材料" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "违规全额拨付稳岗返还：明知企业计划裁员仍按保岗承诺给钱" }
      ]
    },

    /* --- D6 监督问责（分管：现场处置）--- */
    {
      id: 'hrss.D6.a', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工地门口聚了讨薪的，包工头联系不上',
      body: '{place}的{org}停工，一批工人聚在门口，包工头电话打不通。总包说钱已经付给分包，分包说没收到。公安在维持秩序，街道问我们什么时候能到人。',
      slots: { place: { kind: 'place' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "现场核账并依法追究欠薪责任：当天到场，把总包和分包的责任、付款凭证摆出来，能垫的先垫，同时立案查欠薪" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调先垫部分工资再核清余款：现场接谈，让总包先垫付一部分，其余限期核清" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请清欠专班会商支付责任：登记工人诉求、保全凭证，依法办理案件并通报期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让总包自行压住讨薪：拒不到场也不立案，将政府受理责任推给企业" }
      ]
    },

    /* --- M3 决策拍板（正职：社保基金的账怎么过）--- */
    {
      id: 'hrss.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保基金的账对不上，补还是压拿不定',
      body: '基金当期收支差{amount}，一边是企业喊减负、一边是退休的等着发钱。财政说只能先垫一部分，{dept}说要提高缴费基数。几套方案都报上来，等你拍板。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按精算方案统筹保障基金收支：按收支精算分几年过渡，调基数、压支出、争上级补助一起上会，缺口如实报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保障当期待遇并分期调整基数：先把待遇按时发放保住，基数调整分步走，缺口报上级" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级审定基金补缺安排：先按财政垫付的意见办，其余等上级明确" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压低支出账面数字：隐瞒实际待遇义务，制造基金已平衡的假象" }
      ]
    },

    /* --- M6 监督问责（正职：处理意见谁来签）--- */
    {
      id: 'hrss.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '人走了还在领养老金，稽核查出一串',
      body: '比对发现{place}有几位老人去世后待遇还在发，钱被家属领走了。追缴的钱不多，但涉及社保所经办的人和村里开的证明。局里要一份处理意见，签字的还是你。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "追缴多领待遇并堵住信息漏洞：逐笔追缴并全局比对，把死亡信息共享和村级证明的漏洞一并堵上，涉人涉事按程序移交" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "追缴本次款项并强化村级报送：先采用每月人工核报，不立即建设全局信息共享接口" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送稽核复核发放责任：冻结争议增量发放，提交流水与证明等待责任审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒违规发放结果：以数据有误为由压下真实稽核报告" }
      ]
    },

    /* --- M5 体系运转（正职：就业服务体系）--- */
    {
      id: 'hrss.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '求职的人和企业各找各的，就业服务该建体系了',
      body: '求职的、招工的各找各的门，信息散在各窗口和各平台，培训和岗位对接不上。{subject}的框架要正职定，岗位归集、供需匹配、培训跟进怎么连起来，没有机制就转不起来。',
      slots: { subject: { kind: 'word', words: ['就业服务体系', '公共就业服务网络', '岗位归集匹配机制', '就业创业服务体系', '用工供需对接机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立岗位培训一体服务体系：定服务体系：岗位统一归集、技能培训与岗位匹配挂钩，线上线下一体，按服务量配人配经费" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中建立岗位匹配平台：先把岗位归集和匹配机制建起来，培训跟进分步完善" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交服务体系方案会审：列明岗位、培训和经费安排，由会议审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "搭建空名体系交差：文件宣称统一服务，实际不归集信息不对接岗位" }
      ]
    },

    /* --- M6 机制监督（正职：社保基金监管机制）--- */
    {
      id: 'hrss.M6.b', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '基金监管靠抽查，该把监管机制固定下来',
      body: '社保基金的监管主要靠年中抽查和举报，数据比对没有常态机制，经办各环节口径不一。{subject}要正职定，不形成机制，基金安全就靠运气。 这件事的办理时限是{days}。',
      slots: { subject: { kind: 'word', words: ['社保基金监管机制', '基金风险防控体系', '基金数据比对机制', '基金稽核监督体系', '基金安全运行机制'] }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立按月比对与分级处置机制：定常态监管机制：数据按月比对、稽核常态化，风险分级处置，问题台账按季过" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用数据比对加重点稽核：先覆盖高风险环节，低风险事项保留抽查，降低全面稽核成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议审定监管机制：提交岗位责任和经费需求，获批前依现有规程抽查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发布空转监管文件：明知缺少常态核查仍只等举报，不落实文件措施" }
      ]
    },

    /* --- E5 要素与资金配置（常务：补助资金怎么分）--- */
    {
      id: 'hrss.E5.a', affair: 'deliberative', phase: 5, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '就业补助资金分给几家培训机构，谁也不服',
      body: '今年的培训任务分到几家机构，钱按人头补。有的说自己招得到人、有的说自己设备好，还有一家是{person}打过招呼的。名单要在{days}内定下来报财政。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按培训质量与就业率分配：按上年培训合格率和就业率排名分配，方案上会、公示，打招呼的那家按分数排" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按任务量兼顾覆盖面分配：预先公布名额和合格率门槛，允许小机构参与并接受公示监督" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交补助分配方案集体审议：附各家资质和数据，回避打招呼影响，审定前不定名单" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, attr: { net: 0.5 }, decide: 'improper', text: "照顾打招呼机构：无依据提高分配档次，用办学条件掩饰关系照顾" }
      ]
    }

  ], 'hrss');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
