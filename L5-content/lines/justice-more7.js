/* ============================================================================
 * L5-content/lines/justice-more7.js —— 司法线补写 9 张（基准批 4:1:1:2，23→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'justice'。
 * 本批构成：own 4 / bureau 1 / cross 1 / people 3。
 * 本线味道：法条是冷的，窗口前的人是热的——程序走到哪一步，人都还在等。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：法援案件补贴台账）--- */
    {
      id: 'justice.C5.c', affair: 'clerical', line: 'justice', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '法援案件补贴台账，{amount}的补贴压了{days}没发',
      body: '法律援助案件补贴{amount}压了{days}，经办律师开始问「是不是不打算发了」。去年就有两位律师悄悄少接法援案子。补贴审核差一步复核签字，台账{days}内要出意见。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟完成复核后依法报付补贴：公示发放明细，补贴盘子调整另报会审；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批报付已复核案件：先发放已复核部分，其余限时补签；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请财务明确排付期限：提交待签清单和延误原因，按流程完成复核后申报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借公益名义拒发补贴：以律师不差钱为由压住应付待遇" }
      ]
    },

    /* --- D4 审批执行（own：行政复议超期清理）--- */
    {
      id: 'justice.D4.c', affair: 'clerical', line: 'justice', phase: 4, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 2, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '行政复议案件超期{amount}件，最长的拖了{days}',
      body: '复议案件台账：{amount}件临近或已超审限，最长一件{days}——当事人是个较真的会计，隔周来电问进度。超期要向上一级备案说明。清理方案要你定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法清理积案并如实备案：倒排期限逐案清零：复杂案件依规办理延期并向当事人书面说明，久拖不决的调人集中办，超期原因如实备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中办临期案件并分批处理超期：不倒签延期，超期事实如实备案并调人补办" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报超期原因申请审限整改审议：逐案依法办理，书面告知当事人当前程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "继续拖延投诉人案件：让较真当事人等待，拒绝核定责任和进度" }
      ]
    },

    /* --- D5 处置（own：矫正对象脱管查找）--- */
    {
      id: 'justice.D5.c', affair: 'supervisory', line: 'justice', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 2, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '社区矫正对象失联{days}，定位手表停在了{place}',
      body: '社区矫正对象失联{days}，定位最后出现在{place}，走访家里无人。按规程{days}内要报脱管并组织查找——报了要追责任，不报藏着更大雷。查找方案要你定。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报脱管并联动查找：按规程如实报告脱管并立即协查：联系公安布控、走访亲属用工点，同步倒查监管漏洞，找到前不隐瞒不拖延" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "报告协查并集中走访亲属单位：报脱管启动协查，家属与单位同步走访" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报失联事实请求协查指令：保全定位记录并按规程查找，等待主管确认处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造打卡记录隐瞒失联：台账把他的打卡记录「补」上，别报上去" }
      ]
    },

    /* --- E7 归档检查（own：普法责任制考核汇总）--- */
    {
      id: 'justice.E7.b', affair: 'supervisory', line: 'justice', phase: 7, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '普法责任制年度考核汇总，{amount}个部门交来{amount}份「模板答卷」',
      body: '年度普法考核材料汇总：{amount}个部门的总结里{amount}份高度雷同，连普法活动日期都是同一天。考核结果要报政府，全打「优秀」还是动真格，要你拿口径。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回雷同件并按实绩考核：雷同件一律退回重报并通报，考核按实际普法台账打分，结果与“谁执法谁普法”评议挂钩" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点补正雷同材料后评议：雷同的退回补正，其余按材料评分" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交考核争议专项复核：暂缓评定雷同单位，附活动台账和材料比对" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改日期替部门造考核材料：把雷同的几份改改日期，凑个齐" }
      ]
    },

    /* --- E2 方案与部署（bureau：执法监督平台数据报送）--- */
    {
      id: 'justice.E2.b', affair: 'executive', line: 'justice', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅执法监督平台对接，{amount}条执法数据格式不合',
      body: '省厅执法监督平台{days}内对接，本地报的{amount}条执法数据字段不合标准，处罚依据引用的还是废止条文。重新清洗要{days}，直接报要被退回通报。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "清洗字段并修正依据库：组织执法部门按新标准清洗并同步修正处罚依据库，首批报基础字段，存量数据附清洗进度承诺" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中清洗本批数据再报：依法复核废止依据涉及的案件，暂不全面改造依据库" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请平台对接延期核验：附字段缺口和旧依据问题，按指导清洗后再传" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放任运维篡改数据过关：不复核执法依据，只要求公司把格式凑到能上传" }
      ]
    },

    /* --- M3 跨部门协调（cross：群体纠纷诉调对接）--- */
    {
      id: 'justice.M3.c', affair: 'supervisory', line: 'justice', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '{place}工地欠薪群体纠纷，法院说「先调解再来立案」',
      body: '{place}一工地{amount}名工人欠薪聚集，乡镇调解三轮卡在「企业说没钱」。法院复函：群体性纠纷建议先行调解，立案排到{days}后。工人开始联系外地媒体。诉调怎么接，联席会等你拿方案。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "协商建立欠薪调诉快速衔接：请法院依法驻点指导确认，调解不成及时立案，人社同步查欠薪" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "由法院指导调解再办司法确认：请法院提前介入指导调解，协议做司法确认" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请联席会审议诉调管辖：保留工人立案请求并依法告知渠道，不强迫继续调解" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借企业缺钱拖延诉调：让工人认命，不协调受理和执行线索" }
      ]
    },

    /* --- C4 审批执行（people：农民工讨薪法援窗口）--- */
    {
      id: 'justice.C4.e', affair: 'service', line: 'justice', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '{person}讨薪申请法援，工头打的欠条没按手印',
      body: '{person}带着一张没按手印的欠条申请法援，窗口说「证据不足」让他补工友证言——工友都在工地，谁敢签？他在窗口坐了半天：{days}要回家收麦子了。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法简化法援受理并指派：欠条不足由律师依法补取考勤和工资证据，不要求本人先凑齐；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟容缺受理并由律师补证：容缺受理，律师先介入再补证；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查法援资格：保留欠条和申请时间，说明证据不足不等于不能申请；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借欠条无手印拒援：不核实债务证据便称案件不能接" }
      ]
    },

    /* --- D5 处置（people：公证办证慢投诉）--- */
    {
      id: 'justice.D5.f', affair: 'service', line: 'justice', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '遗嘱公证排到{days}后，{person}病情等不了',
      body: '{person}病重想办遗嘱公证，公证处排号到{days}后，还要求本人到现场——可他下不了楼。家属上门求上门服务，公证处说「人手不够」。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "安排紧急上门公证并依规减费：启动特殊群体上门服务：当日安排两名公证员携设备上门，全程录像留痕，费用按困难减免程序同步办理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排上门公证保留正常收费：核实紧急病情后安排近期时段，不一并启动费用减免" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交紧急上门服务排班审定：附病情和材料，按审定时段办理并告知家属" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝特殊群体服务：明知本人病重无法到场仍以插队为由拒绝安排" }
      ]
    },

    /* --- M6 处置问责（people：矫正对象再犯罪追责）--- */
    {
      id: 'justice.M6.d', affair: 'supervisory', line: 'justice', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'people', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '矫正对象再犯案，{place}社区矫正被点「纸面矫正」',
      body: '矫正对象在{place}再犯案，倒查发现{days}来打卡记录全是补的、走访表签字一人代签。上级通报在途，「纸面矫正」四个字已经挂在文件里。整改与问责方案{days}内要报。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实倒查并重构核验机制：据实报告与倒查：直接责任人按程序处理，全员卷宗复核，矫正打卡与定位核查机制重构，通报整改不留情面" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "整顿记录并单线移交问责：先完成整改，责任人问题另报专项审查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报造假证据提请责任审查：依法保全卷宗，等待主管确定处分和整改范围" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "限制倒查保护同事：把假打卡和代签线索压住" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
