/* ============================================================================
 * L5-content/lines/tobacco-more7.js —— 烟草线补写 7 张（基准批 4:1:1:2，25→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'tobacco'。
 * 本批构成：own 3 / bureau 1 / cross 1 / people 2。
 * 本线味道：专卖的柜子是铁的，市场的水是活的——管得死，假货就活。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：卷烟物流扫码台账）--- */
    {
      id: 'tobacco.C1.f', affair: 'supervisory', line: 'tobacco', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '物流环节扫码台账，两车货的码段在系统里「重生」',
      body: '卷烟物流扫码台账月度核对：两车货的码段在三个月前已扫过一次，这回又出现在另一条配送线。要么是设备重读，要么有窜烟。核查意见{days}内要报。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟倒查重复码段和配送流向：按码段倒查两条线的分拣记录，调车载视频核实，确系窜烟的按流向管理规定立案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核设备日志后调查存疑批次：先核设备日志排除重读，存疑批次暂停配送待查；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交重复扫码异常复核：保留两线分拣记录，报内管审查重读或窜货原因和合法处理措施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删掉重复码段掩盖流向异常：货没少就行，台账把那两行删了" }
      ]
    },

    /* --- C5 要素与资金配置（own：专卖许可延续窗口积压）--- */
    {
      id: 'tobacco.C5.c', affair: 'executive', line: 'tobacco', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '专卖许可延续窗口积压{amount}件，证到期店就得关门',
      body: '延续办理积压{amount}件，最早的一件距许可证到期只剩{days}——证一过期店就断货。积压原因是新系统换库后历史证照调不出来。窗口要个说法。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟加急核合法延续材料解决系统堵点：及时受理申请，依法调档核验许可条件，按权限协调系统故障处置，期限结果依法确定，不自动放行；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟人工调档办理到期件：到期件优先人工调档先办，其余按序消化；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交延续积压及系统故障报告：列明到期时间和资料缺口，请许可主管审定合法应急办理流程；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "引导零售户找关系插队办理：让零售户自己想办法找关系插队办" }
      ]
    },

    /* --- D5 处置（own：假烟窝点案件定性）--- */
    {
      id: 'tobacco.D5.c', affair: 'executive', line: 'tobacco', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '城中村捣毁假烟窝点{amount}件，货主咬定「不知情」',
      body: '查获假烟{amount}件，案值不小。租客咬定替人代存不知情，可屋里搜出分装工具和记账本，账上记着三家零售店的代号。刑事移送还是行政处罚，定性意见{days}内要报。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核查假烟主案及零售关联：按案值、工具和主观事实审查涉嫌犯罪标准，达到移送条件及时移送公安，账本线索继续追查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "主案移送关联零售分线核查：主案移送，三家零售户先按程序核查再定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交假烟案定性法制审核：附工具、账本和本人说明，依法决定处罚与移送，不因不知情辩解漏证据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去账本以罚款替刑事移送：货收了罚点款，账本别写进卷宗，省得惹麻烦" }
      ]
    },

    /* --- E2 方案与部署（bureau：市场秩序专项部署）--- */
    {
      id: 'tobacco.E2.b', affair: 'executive', line: 'tobacco', phase: 2, roles: ['E'], size: 1.0, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省局市场秩序专项{days}后交叉互查，我们的人手还差一半',
      body: '省局部署卷烟市场秩序专项交叉互查，{days}后外市检查组进驻。辖区零售户{amount}家，稽查人手只够覆盖一半。迎检方案要你定：报实情要人，还是硬着头皮排班。',
      slots: { days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "报人手缺口并风险分级自查：如实上报人手缺口并申请增援，自查按风险分级覆盖：高档场所全查、普通户抽样，不搞纸面覆盖" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点户先自查同时申请增援：申请增援同时按风险分级先行自查，重点户先行" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交迎检覆盖方案审议：分别报已查、待查及警力缺口，获审定后执行，不把计划覆盖写成完成" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚填检查覆盖率加厚迎检台账：检查台账做厚一点，覆盖比例填好看些" }
      ]
    },

    /* --- M3 跨部门协调（cross：邮寄渠道假烟）--- */
    {
      id: 'tobacco.M3.b', affair: 'supervisory', line: 'tobacco', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '快递件里查出假烟{amount}条，寄递企业说「开箱验视难」',
      body: '情报倒查发现经寄递渠道流入假烟{amount}条。约谈{dept}，企业叫苦：逐件开箱验视成本高、客户流失。可台账显示同一寄件人三个月寄了{amount}单。数据共享和开箱查验的责任线怎么划，联席会等你拿方案。',
      slots: { amount: { kind: 'count' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法协同寄递验视与高风险核查：按合法数据共享和邮管权限明确职责，企业履行法定验视义务，高风险件重点核查，涉嫌犯罪及时移送" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "针对异常寄件人重点布控：依法建立联查流程，重点核同人高频寄件，其他寄件仍履行适用验视要求，减少额外集中检查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交寄递责任联席会审：将批次和寄件数据交邮管、公安等部门按权限审查，明确交接与反馈" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借商业行为拒查寄递假烟线索：寄件是人家商业行为，我们管好店堂就得了" }
      ]
    },

    /* --- C4 审批执行（people：零售户货源投诉）--- */
    {
      id: 'tobacco.C4.f', affair: 'service', line: 'tobacco', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '零售户投诉紧俏烟「都给了关系户」',
      body: '{person}的店在车站旁，客流量大，紧俏货源却月月低于隔壁同类店。他查了公开的货源投放政策后来局里问：同一档位，为何差别投放？窗口答不上来，他又去了信访口。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对投放规则并纠正实际偏差：调取投放规则与执行记录当面答复，确有偏差的当月纠偏，投放规则在辖区公示接受监督；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核清本户差额后分期复核同类店：按已公布规则纠正合法配货，面上投放偏差另安排核查，不凭投诉加档；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交同档投放差异内管复核：附本户与同类记录，请主管审查算法和人为调整依据；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私自加档给投诉户换取沉默：私下给他调一档平息，别声张" }
      ]
    },

    /* --- D6 处置问责（people：取缔无证经营纠缠）--- */
    {
      id: 'tobacco.D6.b', affair: 'service', line: 'tobacco', phase: 6, roles: ['D'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '取缔无证烟摊，摊主一家老小住进了店不肯走',
      body: '{place}的无证烟摊依法取缔，摊主一家搬进铺子里吃住，扬言「要饭也要在这条街要」。周边持证户联名投诉他抢生意，可他家确实困难、罚没款也交不出。处置意见{days}内要定。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法执行取缔并协调困难帮扶：依法处置不变，同步启动困难帮扶：联系民政与就业部门核情，符合条件的协助申请救助与公益岗位，处置全程留痕" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排合法缴罚救济与就业指导：符合条件时依法申请延期或分期缴罚，协助申请救助或合规经营，不允许无证续卖" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交执行困难及救助协作方案：保留违法事实和家庭资料，报主管依法审定执行安排并转民政核实" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "返还涉案货让无证摊继续卖：把货还给他先卖着，等风头过了再说" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
