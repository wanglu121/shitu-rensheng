/* ============================================================================
 * L5-content/lines/health.js —— 条线「卫生健康」
 * ----------------------------------------------------------------------------
 * 依据 P0302（卫健：医疗机构与人员准入监管、公共卫生与疾病预防控制、
 *        突发公共卫生事件应急处置、药品耗材与大型设备采购、基层卫生与
 *        基本公卫项目、健康信息发布与舆情应对）
 *        ＋ L0-config/deptprofiles.js 第 13 条。
 *
 * 本线的味道：一手是刀，一手是嘴。
 *   ① 医院里的事故、耗材的账、基层的空编，件件都要有人担。
 *   ② 疾控的报表和应急的预案，平时没人看，出事就是命。
 *   ③ 一句对外发布的话能压住舆情，也能把自己搭进去。
 *
 * 8 张：C1／C4／C7（科员）＋ D2／D5（分管）＋ M3／M6（正职）＋ P2（委员会正职）。
 * 口径：金额用 {amount}、时限用 {days}，正文不写具体数字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'health',
    name: '卫生健康',
    tier: '重要',
    depts: ['卫生健康委员会', '卫健委', '卫生局'],
    clusters: ['livelihood', 'supply', 'urban'],
    note: '卫健口：医院管理与耗材采购、疾控与应急、基层诊疗与公卫项目、信息发布与舆情'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：先把底摸清）--- */
    {
      id: 'health.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '基层诊疗量掉得厉害，主任让先摸个底',
      body: '上级要看基层诊疗占比，数一报上来比去年还低。主任让你去{place}几家卫生院看看：是人走了、设备坏了，还是病人直接跑城里去了。{days}内要个说法。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核基层人员药械与真实诊疗量：跑几家卫生院，把门诊量、在岗医生、常用药配备逐项记下来，找出病人外流的真实原因；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用重点实地加其他电话摸底：样本限制注明，疑点再现场核，以覆盖深度换取时限可完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确定诊疗下降核查计划：汇总初报与缺项，请主任审定样本和补证范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抄旧原因替新调查：只改数字，不查今年人药械变化" }
      ]
    },

    /* --- C4 审批执行（科员：许可窗口）--- */
    {
      id: 'health.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '小诊所来续许可证，消毒间还是老样子',
      body: '{person}来续诊所的执业许可，材料齐了，可现场一看，消毒间还堆着杂物，医疗废物桶也没盖。他说这条街就他一家能看，关了街坊没处去。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核诊所卫生条件并提出合法整改：区分可立即纠正与许可必需项，由有权机关按规则审续证，给群众说明合规替代就诊点；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟停不合条件操作分期整改：仅在规则允许经营的范围内保留合法服务，许可证续办待条件齐备，接受服务范围缩小；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓续证报现场条件复核：附消毒与医废问题，待负责人审定整改和执法措施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "明知卫生不达标仍换证：不核整改就盖章，让风险诊所继续经营" }
      ]
    },

    /* --- C7 结果回写（科员：项目台账对不上）--- */
    {
      id: 'health.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '基本公卫的台账，老人签字一半是代签',
      body: '年度考核要看随访记录，你翻{place}的台账，一半的老人签字笔迹一样。卫生院说村里老人不识字，是村医代签的。{days}内要报自查情况，签字的还是你。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核代签真实性并规范服务记录：如实说明代签情况，补电话回访记录佐证服务真实发生，同时改按指纹或家属确认；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批回访重点代签对象：高风险记录先核，真实服务保留证据，其他后续抽核，接受覆盖深度不同；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交代签记录公卫审核：附笔迹雷同与可回访名单，待负责人核定补证范围；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抽走问题台账隐瞒代签：不报异常，给上级只看齐整记录" }
      ]
    },

    /* --- D2 调研论证（分管：应急方案怎么定）--- */
    {
      id: 'health.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '学校发热的多了，应急预案要不要升档',
      body: '{place}一所学校两天里发热的多了起来，校医说是流感。{dept}报了初筛，疾控说再观察一天。要不要现在启动应急响应，谁也不敢先拍，方案摆在你这。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按预案风险申请合法响应：采样与晨检加密，停课标准由有权机构按预案确定，不自行造低一级响应" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "加强局部防护并依法同步报备：暂不扩大停课范围，依据检测滚动研判，接受学校需密切监测" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交发热初筛专业会商：按规定报现有信息，待疾控和有权机关定级，不延误必要防护" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压聚集信息等闹大：不报已知异常，阻断应有研判" }
      ]
    },

    /* --- D5 监督检查（分管：耗材账）--- */
    {
      id: 'health.D5.a', affair: 'clerical', phase: 5, roles: ['D'], size: 1.5, cluster: 'supply',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '医院耗材的进价和采购单对不上，差得不小',
      body: '审计把{org}的耗材账拉出来，几种常用耗材的入库价和采购单差了一截，供应商是{person}介绍进来的。院方说型号不同、价格有浮动。签字确认的权限在你手上。',
      slots: { org: { kind: 'org' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核型号价差与利益关系依法处理：按型号逐笔核对，差额的追来源，供应商关系一并查，属实的按程序移交并暂停该供应商" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核争议耗材并暂停争议付款：合法无争议采购继续，关联供应商责任另查，接受部分供货处理延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交采购价差正式审核：附型号入库与采购单，待审计或有权部门核定原因" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "否定审计包庇供应商：不核证据，压下由关系介绍的高价耗材账" }
      ]
    },

    /* --- M3 决策拍板（正职：新院区选址与规模）--- */
    {
      id: 'health.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新院区定在哪，两套方案吵了半年',
      body: '{place}要新建院区，投资{amount}。一套方案在老城边上，地便宜、离病人近，但扩不动；一套在新城，地大、能做增量，可十年内可能空着。两边都有人来说过。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核人口就医与债务后依法选址：按人口分布、就医半径和债务承受能力做测算，规模分期建，选址结论上会并公开理由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期按现需建规模：先解决现有服务缺口，二期依法留扩展空间，接受新城增量延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交选址成本与需求会审：附两案债务和就医半径，待有权会议审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "按请托频次定新院区：不核真实人口与可承担投资，抢立项满足关系" }
      ]
    },

    /* --- M6 监督问责（正职：事故的处理口径）--- */
    {
      id: 'health.M6.a', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '手术台上出了事，家属堵在院办门口',
      body: '{place}一家{org}的手术出了事故，家属堵在院办，要求给说法。院方说术前告知签过字，病历却有两页是事后补的。鉴定还没做，网上已经有帖子了。',
      slots: { place: { kind: 'place' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "封存病历并依法鉴定查补记：当天封存病历，组织专家鉴定，如实告知家属进度，补记病历的事单独查、按程序处理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开患者接待与医疗责任调查：先保障合法就医索赔渠道，病历与手术责任按专业程序核定，接受结论较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交病历补记疑点审查：保存原始版本与修改记录，等待有权机构鉴定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "整理篡改病历护院方：隐去事后补页，用术前告知掩盖责任" }
      ]
    },

    /* --- M5 体系运转（正职：公共卫生服务体系）--- */
    {
      id: 'health.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '公共卫生的活越来越重，服务体系该建起来了',
      body: '慢病管理、传染病监测、基层的预防保健，这些活都在涨，但机构各管一摊，经费和人没跟着走。上面要求建{subject}，框架有了，运转起来还得正职定机制。',
      slots: { subject: { kind: 'word', words: ['公共卫生服务体系', '基层医疗卫生服务体系', '疾病预防控制体系', '慢病管理服务体系', '医防融合机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法配置医防融合服务职责：定服务体系框架：明确机构分工、经费和人员按服务量配置，医防融合的机制写死" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建立基层慢病网络：经费与人员在权限内优先支持慢病管理，监测整合分期，接受体系覆盖较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交公卫机构分工会审：附服务量与资源缺口，待编制财政主管审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "建空名体系不改协作：文件称医防融合，机构仍互推经费人员责任" }
      ]
    },

    /* --- M6 机制监督（正职：医疗服务监管机制）--- */
    {
      id: 'health.M6.b', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'supply',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '医疗行为监管靠投诉，该把监管机制固定下来',
      body: '对医疗机构的监管，主要靠投诉和检查，发现问题时紧时松。{subject}还没有形成机制，各科室对同一类问题处置口径不一，正职要盯这个机制。 这件事的办理时限是{days}。',
      slots: { subject: { kind: 'word', words: ['医疗服务监管机制', '医疗行为监督体系', '医疗质量监管机制', '医疗机构巡查机制', '医疗服务评估体系'] }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一合法监管频次与处置标准：定监管机制：日常巡查、专项检查和投诉分析结合，问题分级处置、定期通报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "规范医疗质量重点监管：重点机构风险项优先查，其他保留投诉与常规巡查，接受覆盖深度不同" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交监管权限与标准审议：附同类处置差异，待法制和业务审定后发文" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发机制文件应付上级：不落实日常核查，实际仍等投诉才动" }
      ]
    },

    /* --- P2 调研论证（委员会正职：信息发布口径）--- */
    {
      id: 'health.P2.a', affair: 'supervisory', phase: 2, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '网上传医院有传染病，发布口径定不下来',
      body: '一段视频在传，说{place}一家医院「封了一层楼」。实际情况是有几例散发病例，正在流调。宣传口问今天发不发、发多少，疾控说还在核，会上一圈人看着你。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "发布已核事实并续报防护安排：当天发一条只说已核实事实的通报，讲清已采取的措施和就诊安排，后续按进度续报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分次发布事实与专业答疑：先说明已知病例和就诊指引，流调结果后补，接受完整信息分期形成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定未核信息发布：依法完成必须报告，只对待核细节等待疾控确认再公开" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让医院独自澄清逃协调：不提供已核事实和官方指引，把公众信息责任推给医院" }
      ]
    }

  ], 'health');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
