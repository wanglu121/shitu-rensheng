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
        { tier: 'great', mods: {}, text: '全部返工重印，错误逐件登记，布展前增加三审签样环节，责任印厂按合同追偿' },
        { tier: 'good', mods: {}, text: '错版展板返工，其余逐块复查后布展' },
        { tier: 'pass', mods: {}, text: '主标语看不出破绽，按期布展，回头再换' },
        { tier: 'poor', mods: {}, text: '没人细看展板，遮一遮挂上去' }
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
        { tier: 'great', mods: {}, text: '定「一个基调、一套素材、分级供稿」机制，口径表随方案下发，敏感表述逐条审签' },
        { tier: 'good', mods: {}, text: '先统一数据口径表，各线按模板改稿' },
        { tier: 'pass', mods: {}, text: '发文提醒各线「注意统一」，具体让他们把握' },
        { tier: 'poor', mods: {}, text: '各发各的热闹，出了事再删稿' }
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
        { tier: 'great', mods: {}, text: '按「可批必管」原则：要求全程录像、内容报备、现场派员听讲，明文禁止场内收费销售，发现越线即终止' },
        { tier: 'good', mods: {}, text: '批准但约谈主办方，明确内容红线与禁售条款' },
        { tier: 'pass', mods: {}, text: '按常规场地审批流程批，不再加码' },
        { tier: 'poor', mods: {}, text: '反映都是道听途说，直接批了别得罪人' }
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
        { tier: 'great', mods: {}, text: '按业务需求清单定档：直播与出片为必保项逐项核价，非核心功能砍掉，方案附三年迭代预算防「一步到位」陷阱' },
        { tier: 'good', mods: {}, text: '取中间档，核心设备到位，辅助设备租赁过渡' },
        { tier: 'pass', mods: {}, text: '按基础配走，不够用明年再申请' },
        { tier: 'poor', mods: {}, text: '顶配走起，反正是专项资金不用白不用' }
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
        { tier: 'great', mods: {}, text: '按实情报缺口并附建立台账的时限承诺，已开展的实际工作用原始材料佐证，不造记录' },
        { tier: 'good', mods: {}, text: '把实际做过的工作补登台账并注明补登' },
        { tier: 'pass', mods: {}, text: '让乡里把记录「规范化」补齐，督导别露怯' },
        { tier: 'poor', mods: {}, text: '按模板把台账造漂亮，日期字迹都做得像那么回事' }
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
        { tier: 'great', mods: {}, text: '定「当事部门首发、宣传部把关口径、网信管秩序」的分流规则：{days}内先发事实性回应，补偿政策同步公开' },
        { tier: 'good', mods: {}, text: '先发事实核查通稿，补偿细则随后跟进' },
        { tier: 'pass', mods: {}, text: '让网信先把最火的帖子处理掉再说' },
        { tier: 'poor', mods: {}, text: '冷处理，没人记得住隔天的热搜' }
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
        { tier: 'great', mods: {}, text: '如实告知烂尾路的处置进展并安排一并探访，采访全程陪同留痕，承诺把项目推进时间表书面反馈' },
        { tier: 'good', mods: {}, text: '正常接待采访，烂尾路问题转交办并限期答复' },
        { tier: 'pass', mods: {}, text: '只按报批方案走项目线，其他不听' },
        { tier: 'poor', mods: {}, text: '跟记者打好招呼，别拍那条路' }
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
        { tier: 'great', mods: {}, text: '推文立即更正声明，涉事机构线索移交市监查处，{person}的费用协调退还，公益项目名录挂网防冒名' },
        { tier: 'good', mods: {}, text: '推文更正并澄清，机构问题转主管部门' },
        { tier: 'pass', mods: {}, text: '推文加个「以机构解释为准」的备注' },
        { tier: 'poor', mods: {}, text: '公号文章删了，删除记录谁也查不着' }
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
        { tier: 'great', mods: {}, text: '当晚播出更正说明与整改后画面，暗访素材时效审核流程立规，经办与审核责任按程序认定并回访致歉' },
        { tier: 'good', mods: {}, text: '下期节目播出更正，当面致歉并回访' },
        { tier: 'pass', mods: {}, text: '让村里去做工作，电视片不再提' },
        { tier: 'poor', mods: {}, text: '拍都拍了，公开道什么歉，给他点慰问品' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
