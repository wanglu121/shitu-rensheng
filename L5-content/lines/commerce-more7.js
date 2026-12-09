/* ============================================================================
 * L5-content/lines/commerce-more7.js —— 商务线补写 15 张（基准批 4:1:1:2，17→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'commerce'。
 * 本批构成：own 7 / bureau 2 / cross 2 / people 4。
 * 本线味道：商引人来，市因信聚——把客商吓跑一句话，请回来要跑一年。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：促消费资金台账）--- */
    {
      id: 'commerce.C1.f', affair: 'clerical', line: 'commerce', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '促消费资金台账，{amount}的补贴「发完了效果没影」',
      body: '促消费资金台账：{amount}补贴发放完毕，可核销率、拉动率两项评估指标一片空白——券是发出去了，商家说「没见着客人」。评估报告{days}内要出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按真实核销与交易数据提出绩效评估：按「核销率+带动交易额」实评并公示，效果差的品类不再续发，评估方法与商家反馈原样上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用合规抽样评估并披露误差：以商家回访和交易凭证估测效果，不足数据单列，以较低统计精度换取期限内获得可核验判断；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请明确缺失评估数据的补查安排：如实列核销和拉动指标空白，待方法审定后出结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "要求商户配合虚填评估：用发券量冒充消费效果，造出成效显著的报告" }
      ]
    },

    /* --- C5 要素与资金配置（own：外贸补贴拨付台账）--- */
    {
      id: 'commerce.C5.f', affair: 'executive', line: 'commerce', phase: 5, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '外贸补贴{amount}压着，{cnt}家企业的报关单「对不上货」',
      body: '外贸补贴拨付台账：{cnt}家企业申报材料的报关单与物流单对不上——有拼柜混报的，有同一票货两家重复申报的。{days}内要出拨付名单。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清疑点报关与物流后拟定补贴名单：逐票拆分拼柜，重复申报依法核减，涉嫌骗补另报处理；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开合规企业与疑点企业拨付：已核实部分先付，疑点逐票核查，以分批到账换取不拖住清楚申请；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回报关物流差异材料补证：附拼柜与重复清单，补齐核验前暂不提出拨付意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇情放行重复补贴：照申报数支付，不核报关货物是否重复" }
      ]
    },

    /* --- D2 方案与部署（own：消费促进月部署）--- */
    {
      id: 'commerce.D2.e', affair: 'service', line: 'commerce', phase: 2, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '消费促进月方案，「满减大集」还是「真金白银」',
      body: '消费促进月方案两版：一版满减促销搭台唱戏热闹，一版直接发消费券但财政只想出{amount}。商圈嫌券「力度不够不来人」。方案{days}内要定稿。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "采用预算内消费券与真实让利场景：「券+场景」组合：{amount}聚焦餐饮与民生品类定向发，配套以旧换新等真让利场景，效果评估与发放绑定，不搞纯剪彩式大集" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择商户共担的满减活动：政府只承担合规公共服务支出，优惠由商户出资，以较弱普惠刺激换取减少财政券款投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议裁定两版投入方式：列财政额度、效果依据和商圈意见，暂不确定发券或办集方向" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "套用去年方案虚构本年测算：不核商圈需求和预算变化，照旧材料报批" }
      ]
    },

    /* --- D4 审批执行（own：外资项目落地服务）--- */
    {
      id: 'commerce.D4.e', affair: 'executive', line: 'commerce', phase: 4, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '外资项目落地卡在「用地指标」，{person}问「承诺还算不算」',
      body: '外资项目{amount}落地卡在用地指标，招商时承诺的「两个月供地」过了{days}。{person}拿着签约仪式的照片来问：承诺还算不算？部门之间函来函往{days}了。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "确定合法供地或调整选址的协调时间表：与自然资源部门联合会诊：能调剂指标{days}内落地的给明确时间表，确有困难的主动协商调整选址方案，绝不拖着不答复" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协商使用合规标准厂房过渡：原供地手续继续办，以增加搬迁和衔接成本换取项目先具备合法生产场地" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请政府协调用地指标：附招商承诺、办理记录与缺口，指标未定前不自行保证供地" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把违约协调责任推给国土部门：只让投资方自己找人，不回应本级招商承诺" }
      ]
    },

    /* --- D5 处置（own：外商投诉处置）--- */
    {
      id: 'commerce.D5.g', affair: 'service', line: 'commerce', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '外商投诉「检查太频繁」，{person}说「一个月被查{cnt}次」',
      body: '外商{person}投诉：所属{place}的工厂一个月被{amount}个部门上门检查{cnt}次，正常生产被打断，扬言把扩产项目挪到邻市。检查台账一翻，各家的检查都「合规」。怎么办，{days}内要答复。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' }, amount: { kind: 'count' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法统筹多部门检查计划并合并进场：牵头「综合查一次」改革：多部门检查合并计划一次进场，检查频次公示，既不放松监管也不重复打扰，处理结果书面答复{person}" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行分风险预约检查：低风险事项共享已查结果，高风险依法保留独立检查，以增加分类安排换取减少常规打扰" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请有权监管部门会商检查频次：附检查台账和企业诉求，计划由各法定机关确认" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用企业必须守规矩堵住投诉：不核重复检查，也不协调生产受扰问题" }
      ]
    },

    /* --- D6 处置问责（own：展会安全责任）--- */
    {
      id: 'commerce.D6.e', affair: 'supervisory', line: 'commerce', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '展台坍塌{amount}人受伤，主办方说「搭台的是外包」',
      body: '促消费展会展台坍塌{amount}人受伤，主办方甩锅搭建外包，外包公司注册{days}不足、连资质都存疑。责任链条与后续展会门槛，{days}内要给各方交代。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清展台事故责任并依法完善安全条件：组织救治，移送主办审查与搭建资质问题，依据法定要求审查后续活动" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开先行救治赔付与责任调查：伤者依法救助先落实，责任由调查确定，以较晚定责换取及时医疗保障" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "启动事故报告并提请联合调查：封存证据，资质和责任由有权机构认定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下压住展会伤情：不报告事故，拿安抚替代救治和责任调查" }
      ]
    },

    /* --- M6 处置问责（own：专项资金绩效问责）--- */
    {
      id: 'commerce.M6.j', affair: 'executive', line: 'commerce', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '专项资金绩效评价{amount}打「低分」，科室不服要「解释空间」',
      body: '专项资金绩效评价{amount}得低分：资金趴账{days}、拉动为零。经办科室申请「考虑客观因素调档」。评价报告{days}内要报政府，调不调，要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保持真实绩效结论并报请调整资金：评价结论不调档：低分原因据实上报，资金收回或调整使用方向报政府决定，经办科室问题在内部会上说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留低分而单列外部制约说明：不改变评分，后续政策另作论证，以承受当期低评价换取说明可改与不可控因素" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请绩效复核机构审查争议：附趴账和拉动证据，复核前不调评价档次" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "擅自抬高绩效档次：将真实低分改为中档，掩盖无效投入" }
      ]
    },

    /* --- E2 方案与部署（bureau：省厅外贸数据报送）--- */
    {
      id: 'commerce.E2.c', affair: 'executive', line: 'commerce', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅外贸月度调度，{amount}降幅「怎么写」成了难题',
      body: '省厅外贸调度会{days}后开，本地出口降幅{amount}排在全区末位。报实数要在会上作说明，改口径又怕被复核打回。数据与说明材料{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实报告外贸降幅与应对措施：实数上报并备好分析：降幅主因、企业订单变化、下一步稳外贸措施三段式说明，把「末位」变成「有底数的困难」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分列总降幅和重点订单变化：数据保留真实，政策建议聚焦能恢复的企业，以多做专项分析换取有限扶持用于有依据的需求" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请业务口复核报关统计口径：附订单与出口凭证，核明前不挪动报送月份" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "指使企业匀报关日期美化降幅：改变真实统计时点，掩盖当期出口下滑" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：经开区考核迎检）--- */
    {
      id: 'commerce.E5.f', affair: 'executive', line: 'commerce', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '经开区考核迎检，{amount}的「空置厂房」要讲个故事',
      body: '上级交办经开区综合考核迎检：{amount}的空置厂房是硬伤，检查组要看「去化方案」。现编一套还是如实报现状与盘活计划，{days}内要定材料口径。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实报空置状态并提出可执行盘活计划：如实报空置率并附真实盘活路径：已谈意向企业逐家列明、租金调整政策一并说明，宁可分数难看不编「已入驻」" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择先盘活已谈妥意向厂房：未有企业的保留储备并如实列空置，以较慢全面去化换取不虚构招商成果" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审定厂房去化方案：附空置清单和意向证据，政策未批前不承诺租金优惠" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "安排车辆人员假装企业入驻：以检查日摆场景掩盖长期空置" }
      ]
    },

    /* --- M3 跨部门协调（cross：直播电商治理）--- */
    {
      id: 'commerce.M3.h', affair: 'executive', line: 'commerce', phase: 3, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '直播基地要挂牌，{dept}说「先立规矩再挂牌」',
      body: '本地直播电商基地拟挂牌，{dept}提醒：{amount}个入驻主播里刷单、虚假宣传的高发，出了事基地就是放大器。扶持政策与治理规则谁先走，联席会{days}内定。',
      slots: { amount: { kind: 'count' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "同步落实挂牌资格与主播治理规则：「挂牌+承诺+黑白名单」同步落地：基地运营方承担首查责任，违规主播退出机制写进入驻协议，扶持资金与合规记录挂钩" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂缓财政扶持而先建立合规运营试点：资质和退出规则先经审定，符合条件者试运营，以较慢全面挂牌换取治理效果可验证" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请联合会审挂牌与扶持条件：核清刷单风险和运营责任，规则未定前暂缓挂牌" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "跳过合规审查挂牌：不设入驻审查和退出责任就开放基地" }
      ]
    },

    /* --- M5 要素与资金配置（cross：口岸物流衔接）--- */
    {
      id: 'commerce.M5.g', affair: 'executive', line: 'commerce', phase: 5, roles: ['M'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '出口企业「压港」{days}，{dept}说「运力调度不归我们」',
      body: '出口旺季集装箱压港{days}，{dept}说场站运力调度不归自己管，交通说场站是企业行为。{amount}的货压在港口，违约金一天天涨。联席协调{days}内要出机制。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "建立按职权协调的外贸物流保畅机制：建立「外贸物流保畅专班」机制：压港信息直报、场站企业与交通运力联动调度，本次压港企业损失个案协调减免" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调本次合法运力和仓储分流：企业与场站协商改走可用渠道，常态机制另议，以增加转运成本换取货物不再全堵本港" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请交通与场站书面明确协调权限：附压港货量和损失，具体运力安排由有权主体确定" },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, decide: 'improper', text: "推卸压港协调责任：不报告压港风险，让企业自行承担部门推诿后果" }
      ]
    },

    /* --- C4 审批执行（people：企业咨询窗口）--- */
    {
      id: 'commerce.C4.h', affair: 'service', line: 'commerce', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}办进出口资质，「跑{days}趟、听{amount}种说法」',
      body: '{person}的小厂想接外贸订单，办进出口资质跑了{days}趟：窗口说要备案、科室说要许可、热线说「网上就能办」——网上入口他找了{days}没找到。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清资质要求提出一次办结帮办方案：帮办代办一次办结：材料清单一次性书面告知，网上入口当面演示，{days}内办结并把同类事项办事指南挂网修订；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟提供预约辅导与企业自主申办：统一清单并演示入口，由企业自行提交，以减少代办人力换取申请人掌握后续办理路径；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请统一备案与许可口径：附窗口、科室和热线冲突，确认后按法定程序告知；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝给小厂提供办事服务：劝申请人放弃外贸，掩盖部门口径混乱" }
      ]
    },

    /* --- D5 处置（people：菜市场改造投诉）--- */
    {
      id: 'commerce.D5.h', affair: 'supervisory', line: 'commerce', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '菜市场「智慧化改造」后，{amount}户老摊主要被清退',
      body: '{place}菜市场智慧化改造后租金翻倍，{amount}户经营几十年的老摊主要被清退——改造补贴{amount}是政府出的，可补贴成了涨租理由。老人在办公室哭了：摊子就是饭碗。{days}内要答复。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按补贴和租赁依据保障合规回迁：核查补贴条件与合同，依法协调租金抵扣和老摊主安置，不自行创造禁涨租条款" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法将可调整补贴改为直接支持摊主：协商过渡租金与暂缓清退，以改变资金支持对象换取老摊主继续经营" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请财政与法制审查补贴租赁约束：附租金变化和清退名单，合法安置方案未定前不认定改造结项" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用智慧化淘汰为借口放任补贴变清退：不核财政条件和合法租赁权益，让老摊主自负损失" }
      ]
    },

    /* --- M6 处置问责（people：消费券套现追责）--- */
    {
      id: 'commerce.M6.k', affair: 'service', line: 'commerce', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '消费券被「虚列交易」套走{amount}，实名举报到了纪委',
      body: '消费券被商家与内部人员合谋虚列交易套走{amount}，{person}实名举报并附交易流水截图——同一家店{days}内核销{amount}笔「整数交易」。追责与资金追回{days}内要动。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐笔追查套券资金并依法移送涉人线索：数据比对+逐笔追缴+线索移送三步走：涉公职人员的报纪委，商家取消资格追回资金，风控规则（整数、同设备、同IP）当场加固" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "冻结疑点批次并分批核实追缴：普通真实交易正常办理，内部人员线索另送调查，以分期处置换取风险止住而不拖住合规消费" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "启动专项核查并报请纪检处理：保存交易截图和举报材料，定责由有权机关认定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下消化内部套券线索：不移送也不追回，掩盖公职人员与商家合谋" }
      ]
    },

    /* --- E3 跨部门协调（people：老字号街区诉求）--- */
    {
      id: 'commerce.E3.d', affair: 'service', line: 'commerce', phase: 3, roles: ['E'], size: 1.0, cluster: 'culture',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '老字号街区改造调研，{amount}户商户「要活路不要展馆」',
      body: '老字号街区改造调研会：方案里{amount}户商户的铺面要改成「文化展陈」，商户联名说「要活路不要展馆」——手艺传了几代，改完没地方经营。意见{days}内要报政府。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "采用保留经营铺面的街区改造方案：「前店后坊」保留经营业态报方案：展陈只占公共区域不占经营铺面，过渡期租金与回迁优先权书面承诺，商户代表参与方案评审" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中保留代表性作坊并协商其他铺面过渡：依法补偿、安排回迁，经商户参与评审，以较少原址铺面换取公共展陈空间" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请政府审议商户安置与展陈取舍：附联名意见和经营清单，未定前暂缓改变铺面用途" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "强推无安置的街区改造：忽略合法经营权益，把后续生计问题留给商户" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
