/* ==========================================================================
 * L5-content/lines/cyber.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'cyber',
    name: '网信',
    tier: '重要',
    depts: ['网络安全和信息化委员会办公室', '网信办', '网信'],
    clusters: ['tech', 'office_affairs', 'statistics'],
    note: '网上的一条视频就能惊动一层楼：舆情巡查、转办闭环、网络安全协调，快与准之间没有缓冲'
  });
  ST.content.addTemplates([
{
      id: 'cyber.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一条自来水有异物的视频在群里转',
      body: '一条说自来水有异物的视频在小区群里转，配着一段浑浊的水。供水公司说是管道维修，群里没人信，已经有人在张罗买桶装水。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实水质并协调发布说明：先向供水公司和主管部门核实情况，同步起一份简短说明交新闻发布口，报分管；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟提示维修范围再补检测结果：仅发布已核实停水与维修事实，检测结论后续公开，以分次说明换取及时回应；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报视频待主管部门核查：留存视频和传播情况，请值班负责人确定核验与回复路径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未核实就要求删视频：把居民实际水质疑问当作谣言压掉，阻断应有核查" }
      ]
    },

    /* --- C4 审批执行（科员：举报的造谣号）--- */
    {
      id: 'cyber.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人举报一个本地号天天发企业负面',
      body: '有网民举报一个本地号连着发几家企业的负面，配图都是从别处搬的。号主说是转载，删了就行。举报人非要一个处理结果。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟固证转平台并反馈结果：按举报流程登记，把搬图证据固定下来，转平台依规处置，结果书面回复举报人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟区分转载与失实内容处置：核实图片来源与具体事实，只对查实违规项依规转办，接受部分负面内容依法保留；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交举报线索审查：登记投诉与原帖，请主管负责人确定平台转办依据，结论未定不先认定违法；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下删帖冒充查处：只给号主打招呼撤文，不留证却向举报人宣称已处理" }
      ]
    },

    /* --- C7 结果回写（科员：闭环率上不去）--- */
    {
      id: 'cyber.C7.a', affair: 'service', phase: 7, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '舆情转办闭环率，我们排在后面',
      body: '上级通报舆情转办闭环率，我们排在后面。翻台账才发现，有几条转给部门的，回来只有一句「已处理」，没有时限也没有结果。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补追结果并明确反馈要件：把未闭环的逐条清出来追结果，同时把「反馈要件」写进转办单，下月起按要件统计；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟单列已办结与待反馈项目：保留真实完成件，缺结果件逐步补追，以指标暂降换取统计可靠；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核闭环标准：附只写已处理的回件，申请负责人审定反馈要件后重计；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借人手不足逃避统计核查：不追真实结果，只要求上级取消排名以掩盖积压" }
      ]
    },

    /* --- D2 前置把关（分管副职：关键信息基础设施检查进不去）--- */
    {
      id: 'cyber.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '关键信息基础设施检查，单位不配合',
      body: '关键信息基础设施检查，一家单位说系统是上级建的、数据不能给，门都进不去。上级要{days}内出结论，这家单位态度还很硬。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确检查边界并协调上级主管：先书面向其上级主管单位说明检查依据和范围，明确只查配置不取业务数据，同步报上级" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小首轮检查范围：依法先核不涉及业务数据的配置与管理制度，其他项目另行申请协调，接受结论暂不完整" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请解决检查授权争议：附拒检记录与依据，向上级申请协调，待授权范围确认再进场" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "擅断单位对外线路施压：无合法依据要求运营商掐线，以停业务逼迫配合" }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：整治投入谁先动）--- */
    {
      id: 'cyber.D5.a', affair: 'clerical', phase: 5, roles: ['D'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '个人信息保护整治，企业都在看别人',
      body: '个人信息保护整治，几家平台都说在改，一问具体改了什么就含糊。企业之间互相看着，谁先真改谁先加成本。上级要{days}内报进展。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一整改清单并抽查核验：先定一张整改清单和最低要求，抽两家现场看，按清单统一口径报进展" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期落实最低整改项：先要求平台完成必要告知与权限限制，复杂改造分期验收，接受完整整改较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送整改自报材料待复核：如实标为待核，不当成实地结论，申请负责人确定抽查安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报推进掩盖不作为：不核企业实际措施，只填正在推进拖到下一次催办" }
      ]
    },

    /* --- M3 决策拍板（正职：被攻击之后的责任）--- */
    {
      id: 'cyber.M3.a', affair: 'supervisory', phase: 3, roles: ['M'], size: 2.0, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '系统被攻击，几家单位责任争不清',
      body: '一个系统被攻击，一部分数据被拿走。运维说边界在运营商，运营商说单位自己没打补丁，单位说预算没批。会上三方互相看着。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法处置上报并据约核责：先定处置和上报，责任按合同和等保要求逐条对，涉及追责的按程序另起，不在会上定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "委托第三方技术定因：先封堵与报告，技术鉴定后分别认定责任，以鉴定成本换取避免单方归责" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交责任争议审查：保存合同、日志与预算材料，交有权部门确定责任，现场仅执行必要应急处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "预定运营商背锅：不核日志与合同就把全部责任写给运营商，替单位隐去未打补丁问题" }
      ]
    },

    /* --- M6 监督问责（正职：抢购消息要不要封号）--- */
    {
      id: 'cyber.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '不实信息引发抢购，账号要不要封',
      body: '一条不实信息说物资要断供，几家超市被抢空，转发还在涨。发的是个本地生活号，运营人说不小心转的，求别封号。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "发布核实供应信息并依规处置账号：先让主管部门发供应情况的权威信息压住，账号按平台规则转办处置，处置依据留档" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用标注更正与适度限制：由平台按查实违规程度采取措施，要求运营人更正，接受账号仍可合规运营" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交账号违法线索审核：固定原帖与抢购影响，等待有权部门按依据确定处置，不自行封号" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "越权要求永久封号：未核责任程度和法定权限就发文封死账号，只为压住消息" }
      ]
    },

    /* --- E2 前置把关（常务副职：公安来调数据）--- */
    {
      id: 'cyber.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '公安商请调取数据，手续缺一环',
      body: '公安商请调取一批账号数据，材料里缺审批手续。办案的说情况急，先给数据后补手续；网信这边给不给，都在等一句话。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核齐手续并依法走紧急通道：按调取数据的要件逐项对，缺的书面要求补齐，紧急情况走应急通道并同步备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小到已合法授权的数据范围：只协助调取手续覆盖的必要字段，其余待补齐，接受侦查获取不一次完成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回补齐调取手续：书面列明缺项报主管负责人，在授权齐备前不提供账号数据" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', advance: true, text: "跳过审批先导出数据：让平台未经合法手续提供整批账号明细，以后补手续掩盖越权" }
      ]
    }

  ], 'cyber');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
