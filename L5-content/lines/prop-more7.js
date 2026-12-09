/* ============================================================================
 * L5-content/lines/prop-more7.js —— 宣传部线补写 9 张（基准批 4:1:1:2，23→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'prop'。
 * 本批构成：own 4 / bureau 1 / cross 1 / people 3。
 * 本线味道：镜头对准别人的时候，也要想想自己站没站稳。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C7 归档检查（own：主题宣传物料印制核查）--- */
    {
      id: 'prop.C7.f', affair: 'executive', line: 'prop', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '主题宣传物料抽查，{amount}份展板的标语挂错了序',
      body: '主题宣传物料出厂抽查：{amount}份展板的主标语印成了上一轮主题的旧词，还有一份把{place}的排位印错了。物料后天布展，返工还是硬上，{days}内要定。',
      slots: { amount: { kind: 'count' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟返工错版并建立三审签样追偿：全部返工重印，错误逐件登记，布展前增加三审签样环节，责任印厂按合同追偿；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批复查仅重印错版：错版展板返工，其余逐块复查后布展；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交错版物料延期布展审批：未更正品暂缓使用，获批后调整排期；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "遮错字挂展板掩盖质量问题：没人细看展板，遮一遮挂上去" }
      ]
    },

    /* --- D2 方案与部署（own：重大主题宣传统筹）--- */
    {
      id: 'prop.D2.c', affair: 'executive', line: 'prop', phase: 2, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '重大主题宣传方案，三个口的稿件各说各话',
      body: '重大主题宣传方案统筹：融媒体、部门条线、乡镇三条线的稿件各写各的，同一件事出现了{amount}个口径。方案要归拢一个总基调、一套素材库，{days}内定稿。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一基调素材与分级审签：定「一个基调、一套素材、分级供稿」机制，口径表随方案下发，敏感表述逐条审签" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一数据模板保留各线选题：先统一数据口径表，各线按模板改稿" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交三线口径争议会审：先发已核部分，待审定后统一争议表述" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "各发矛盾稿后删文避责：各发各的热闹，出了事再删稿" }
      ]
    },

    /* --- D4 审批执行（own：报告会讲座阵地审批）--- */
    {
      id: 'prop.D4.c', affair: 'supervisory', line: 'prop', phase: 4, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '一场「国学讲座」申请场地，主讲人的课在{place}有争议',
      body: '社会机构申请借用报告厅办「国学公益讲座」，主讲人在{place}办过类似活动，有人反映他借讲课兜售高价课程。批、不批、还是批了盯现场，{days}内要答复。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法借场并落实内容禁售监督：按「可批必管」原则：要求全程录像、内容报备、现场派员听讲，明文禁止场内收费销售，发现越线即终止" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "约定禁售和事后投诉追责：依场地规则准入，减少全程人员但保留依法抽查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交公益讲座与营销疑点审查：核材料和投诉，未核准前暂缓借场" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "照顾人情免核疑点放行：反映都是道听途说，直接批了别得罪人" }
      ]
    },

    /* --- M5 要素与资金配置（own：融媒体中心设备升级）--- */
    {
      id: 'prop.M5.c', affair: 'executive', line: 'prop', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '融媒体中心设备升级{amount}，采购方案两个版本打架',
      body: '融媒体设备升级预算{amount}：一个版本按顶配采「一步到位」，一个版本按基础配「够用三年」。财政倾向后者，业务口说现在的设备连直播都卡。方案要你拍板。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按核心需求与三年迭代核采购：按业务需求清单定档：直播与出片为必保项逐项核价，非核心功能砍掉，方案附三年迭代预算防「一步到位」陷阱" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采购中档核心设备租辅助：取中间档，核心设备到位，辅助设备租赁过渡" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两档预算与成本会审：未获批不按基础版本直接采购" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "把专项余额用于无需求顶配：顶配走起，反正是专项资金不用白不用" }
      ]
    },

    /* --- E2 方案与部署（bureau：省委宣传部专项督导）--- */
    {
      id: 'prop.E2.b', affair: 'executive', line: 'prop', phase: 2, roles: ['E'], size: 1.0, cluster: 'culture',
      source: 'bureau', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '省委宣传部意识形态专项督导{days}后进驻，台账缺一半',
      body: '专项督导{days}后进场，自查清单里阵地管理台账、舆情处置档案、学习记录三项缺一半——乡里的记录全靠临时补。补做还是报实情，材料要你定稿。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实缺口报并列补建期限：按实情报缺口并附建立台账的时限承诺，已开展的实际工作用原始材料佐证，不造记录" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "用原始佐证补登已发生工作：把实际做过的工作补登台账并注明补登" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交台账缺项整改方案审议：未开展内容如实空列，不能按规范化造记录" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "造模板日期字迹应付督导：按模板把台账造漂亮，日期字迹都做得像那么回事" }
      ]
    },

    /* --- M3 跨部门协调（cross：涉政务舆情分流）--- */
    {
      id: 'prop.M3.c', affair: 'executive', line: 'prop', phase: 3, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '拆迁补偿的帖子在传，宣传部和网信都说「该对方先发声」',
      body: '{place}征地补偿差异的帖子热转，跟帖开始骂街。宣传部说口径没定不好发声，网信说删帖压不住热度。当事部门怕说错话干脆闭嘴。三家联席会{days}内开，首发口径要你定。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确首发审核与秩序分工并回应：定「当事部门首发、宣传部把关口径、网信管秩序」的分流规则：{days}内先发事实性回应，补偿政策同步公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "发布已核事实后补政策细节：先发事实核查通稿，补偿细则随后跟进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交首发口径专题审定：告知正在核查，争议补偿结论待核实，不先删合法投诉" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拖延回应任部门推诿：冷处理，没人记得住隔天的热搜" }
      ]
    },

    /* --- C4 审批执行（people：记者采访与群众报料）--- */
    {
      id: 'prop.C4.f', affair: 'service', line: 'prop', phase: 4, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 2, priority: 1, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '记者来采访，{person}想跟着「曝光」家门口的路',
      body: '外省媒体记者申请采访{place}的文旅项目，随行的{person}是报料人，想借机反映家门口一条烂尾路。接待安排里「只带项目线」，{person}在电话里说：不管我就发到网上。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟安排依法探访并反馈道路进度：如实告知烂尾路的处置进展并安排一并探访，采访全程陪同留痕，承诺把项目推进时间表书面反馈；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟接待项目采访并另督道路诉求：正常接待采访，烂尾路问题转交办并限期答复；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请调整采访接待方案：登记道路反映，获审定后安排合法采访与转办；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下要求记者不拍烂尾路：跟记者打好招呼，别拍那条路" }
      ]
    },

    /* --- D5 处置（people：群众投诉报道失实）--- */
    {
      id: 'prop.D5.e', affair: 'service', line: 'prop', phase: 5, roles: ['D'], size: 1.0, cluster: 'culture',
      source: 'people', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '报道说「全套免费」，{person}交了{amount}培训费',
      body: '本地公号推文写「政府公益培训全套免费」，{person}报名后被收了{amount}「材料费」——培训是政府补贴项目，机构借名收费。{person}拿着推文截图讨说法，阅读量还在涨。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money', base: 'petty' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "更正免费宣传并追违规收费：推文立即更正声明，涉事机构线索移交市监查处，{person}的费用协调退还，公益项目名录挂网防冒名" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "更正推文并移主管处理收费：推文更正并澄清，机构问题转主管部门" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交公益收费争议专项审查：保留原推文和费用，依法说明进度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删除推文掩盖误导宣传：公号文章删了，删除记录谁也查不着" }
      ]
    },

    /* --- M6 处置问责（people：失实报道当事人上门）--- */
    {
      id: 'prop.M6.d', affair: 'service', line: 'prop', phase: 6, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '电视片把{person}家当「落后典型」，一家人抬着电视机来理论',
      body: '人居环境暗访片把{person}家院子当「脏乱差典型」播出，可画面是{days}前的，他家早已整改。{person}一家到局里要「恢复名誉」，村里也作证。片子处理、责任认定，两样都要你表态。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "及时公开更正并核素材审核责任：当晚播出更正说明与整改后画面，暗访素材时效审核流程立规，经办与审核责任按程序认定并回访致歉" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "下期播更正并当面回访致歉：下期节目播出更正，当面致歉并回访" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交旧画面错用与名誉诉求审查：保全素材时间，依法决定更正与责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用慰问品代替纠错致歉：拍都拍了，公开道什么歉，给他点慰问品" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
