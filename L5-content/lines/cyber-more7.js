/* ============================================================================
 * L5-content/lines/cyber-more7.js —— 网信线补写 9 张（基准批 4:1:1:2，23→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'cyber'。
 * 本批构成：own 4 / bureau 1 / cross 1 / people 3。
 * 本线味道：网上没有小事，拖一夜就是一层楼。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：网络举报台账分类转办）--- */
    {
      id: 'cyber.C1.g', affair: 'service', line: 'cyber', phase: 1, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '网络举报台账，{amount}件积压件里混着实名举报',
      body: '举报台账月度清理：{amount}件未办结，其中混着两件实名举报、一件指向本地自媒体的长期「黑稿」。转办口径不清，部门之间踢了三回皮。{days}内要出清理意见。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟明确积压件责任与反馈期限：实名件与黑稿件优先交办并跟踪反馈，普通件按领域重新分流，台账逐件定责任部门与时限；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中办理实名急件：优先核实实名举报，其余按风险和领域分批转办，接受普通件等待较久；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交积压分流请示：逐件登记已转办经过与职责争议，报负责人确定牵头单位后交办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意销号甩掉举报：将未核实名件写成垃圾线索，不办也不反馈" }
      ]
    },

    /* --- D4 审批执行（own：政务网站等保测评整改）--- */
    {
      id: 'cyber.D4.c', affair: 'executive', line: 'cyber', phase: 4, roles: ['D'], size: 1.0, cluster: 'tech',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '等保测评出了{amount}项不符合，{days}内要复测',
      body: '政务系统等保测评：{amount}项不符合，两项高危——弱口令和日志留存不满半年。整改要花钱换设备、要培训停机窗口。测评方{days}后复测，复测不过要通报。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "整改高危项并据实复测：高危项{days}内清零并留存整改影像，设备走应急采购，复测前组织一次全量自查，报告如实报送" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期整改并保留风险清单：先消除弱口令和日志高风险，低危项按计划报备，以整改周期换取可承受投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请调整复测计划：如实提交未完成项、预算和停机影响，请有权部门审定期限与临时防护" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "修改测评数据冒充合格：不补真实漏洞，靠伪造整改结果通过复测" }
      ]
    },

    /* --- D5 处置（own：自媒体违规内容约谈）--- */
    {
      id: 'cyber.D5.c', affair: 'supervisory', line: 'cyber', phase: 5, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 2, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '本地号「爆料」攒了些粉丝，约谈还是先取证',
      body: '本地自媒体靠「爆料」攒了些粉丝，近一月发布{cnt}条未经核实信息，两条已引发线下聚集围观。粉丝还在涨，删帖会「坐实打压」。约谈策略要你定。',
      slots: { cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "固证后依法约谈更正：逐条核定事实，依权限要求更正和平台处理，对后续违法依法处置，不以承诺书代替法定依据" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "更正重点失实内容：依法督促两条引发围观的信息更正，其他内容逐条核查，接受全面处置较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审核自媒体违法线索：附原帖与核实记录，等待有权部门确定约谈或移送方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放任未经核实爆料：因其有监督影响就免于核查，纵容已造成聚集的不实传播" }
      ]
    },

    /* --- E5 要素与资金配置（own：攻防演练经费）--- */
    {
      id: 'cyber.E5.c', affair: 'executive', line: 'cyber', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '攻防演练经费{amount}，財政问「花钱挨打图什么」',
      body: '网络安全攻防演练经费{amount}报财政，预算科问：花钱请人来打自己系统，图什么？真实漏洞清单和去年一次未授权访问记录在你手上。申请材料要你定写法。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实说明演练风险与整改计划：用已核实漏洞和未授权访问说明必要性，成本测算附依据，不编造损失倍数" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小演练到核心系统：先对关键业务开展授权攻防，其余分期安排，以覆盖范围换取当期经费可承受" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交演练预算会审：附风险清单、授权范围和采购方案，待财政审定后组织" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "撤掉安全申请推卸责任：明知存在未授权访问仍不报告风险，把未出大事故当作不整改理由" }
      ]
    },

    /* --- E2 方案与部署（bureau：上级专项行动部署）--- */
    {
      id: 'cyber.E2.b', affair: 'service', line: 'cyber', phase: 2, roles: ['E'], size: 1.0, cluster: 'culture',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级部署清朗专项行动，{days}内要报自查台账',
      body: '上级专项行动部署下达，{days}内报自查台账与首批处置清单。辖区账号{amount}个，自查人手只有两人。台账怎么报、处置怎么排序，要你定。',
      slots: { days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按风险核查并申请技术支持：按风险分级自查：投诉集中与转发异常账号优先，处置清单据实首报，人手缺口同步向上报告申请技术支持" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批报送重点核查：先报投诉集中账号的真实结论，普通账号后续补报，以覆盖进度换取证据质量" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请调整自查安排：如实提交两人工作量和辖区规模，申请上级审定延期或技术支援" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "复制旧台账虚报自查：只改日期，把旧处置结果冒充本次专项成果" }
      ]
    },

    /* --- M3 跨部门协调（cross：电诈引流信息治理）--- */
    {
      id: 'cyber.M3.c', affair: 'supervisory', line: 'cyber', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '「兼职刷单」群在本地传开，{amount}人已有人报案',
      body: '「兼职刷单」群借本地宝妈群扩散，{amount}人涉入、已{amount}人报案受损。公安在查资金流，网信要删群封号，可群主在境外、群名天天换。联席会要定「截流」还是「放长线」。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "联动封控诈骗渠道与追查资金：「截流+反诈宣传」双线：已知群立即封控，公安循资金流深挖，反诈提示进入本地全部社群与校园家长群" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分工阻断与留证追查：对持续拉人的群依平台规则处置，公安依法保留必要线索追资金，接受渠道处置需协同时序" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交联动方案待审定：固定群号与受害线索，报反诈联席会确定平台处置和侦查配合" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把诈骗损失推给受害人：只发提醒不交线索、不配合截流，用贪心说法拒绝履职" }
      ]
    },

    /* --- C4 审批执行（people：个人信息泄露举报）--- */
    {
      id: 'cyber.C4.e', affair: 'service', line: 'cyber', phase: 4, roles: ['C'], size: 0.5, cluster: 'tech',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}举报房产中介倒卖业主信息，附了聊天记录',
      body: '{person}举报小区房产中介倒卖业主信息，聊天记录里明码标价一户{amount}。窗口收件后转办两次退回：一说归市监、一说归公安。{person}第三次上门，电话已被骚扰{days}。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟牵头收证并协调信息倒卖调查：按个人信息保护职责牵头受理：固定举报证据，函请公安同步侦办，{days}内书面告知处理进展；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟固定证据再分办：接收{person}材料并联系公安核查犯罪线索，行政问题按职责移送，以分线办理换取及时进入程序；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确定投诉承办部门：登记两次退件与持续骚扰，提交负责人协调管辖，书面告知待审节点；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "再次推走举报人：不收证也不协调，声称不归本部门让其另找电话" }
      ]
    },

    /* --- D5 处置（people：未成年人打赏投诉）--- */
    {
      id: 'cyber.D5.f', affair: 'service', line: 'cyber', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的孩子打赏主播{amount}，平台说「证据不足」',
      body: '{person}上初中的孩子一个月打赏{amount}，是家里攒的学费。平台要求「证明是未成年人操作」——要人脸、要录像，家长拿不出。平台注册地在外地，本地投诉无门。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "受理并推动属地核实退费：受理并函告平台属地网信部门：按未成年人保护规则推动核实退费，同步要求平台落实青少年模式与限额" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中协助家长申诉：整理账户、时段与监护材料，先走平台复核并由属地督办，接受退费须核验的等待" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交属地部门审查：登记受损证据与平台答复，函告有管辖权的部门依法处理并反馈" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借家长管教失责拒办：不核平台未成年人保护义务，把损失全推给家长" }
      ]
    },

    /* --- M6 处置问责（people：谣言致企业受损）--- */
    {
      id: 'cyber.M6.e', affair: 'supervisory', line: 'cyber', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '「食品出事了」的谣言传了{days}，{place}企业订单被退光',
      body: '「{place}某食品厂出事」的视频传了{days}，溯源发现首发是同业竞争者雇人剪辑拼接。企业{amount}订单被退，工人开始放假。辟谣跑了、谣言还在。追责与澄清的顺序，要你拍板。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "同步权威澄清与依法追责：权威澄清与依法追责同步：检测报告+车间直播自证，首发者与雇主线索移交公安立案，平台配合置顶辟谣" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "澄清止损再集中追责：发布核实检测结果并推动平台标注，保存雇佣与剪辑证据交公安，接受追责结果较晚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送源头违法线索审查：提交原视频、检测与订单损失材料，请有权部门决定立案与澄清口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删本地转载甩掉源头追查：明知雇主线索明确仍不移交，把未处理谣言写成已控制" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
