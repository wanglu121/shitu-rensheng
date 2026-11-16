/* ============================================================================
 * L5-content/lines/hrss-more7.js —— 人社线补写 12 张（基准批 4:1:1:2，20→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'hrss'。
 * 本批构成：own 6 / bureau 1 / cross 2 / people 3。
 * 本线味道：饭碗是天大的事，工钱是命根子的事——仲裁庭的钟，走慢一天都烫手。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：工伤认定台账）--- */
    {
      id: 'hrss.C1.e', affair: 'clerical', line: 'hrss', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '工伤认定台账，{amount}件卡在「下班顺路买菜算不算」',
      body: '工伤认定台账：{amount}件疑似工伤卡在上下班途中要件认定——顺路接送孩子、绕道买药、给同事捎饭。同类情形不同结论，台账{days}内要出统一口径建议。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「合理路线+合理事由」逐案说理认定并成文汇编，同类情形同尺度，台账附案例口径供后续引用' },
        { tier: 'good', mods: {}, text: '存疑件集体讨论定口径，台账同步更新' },
        { tier: 'pass', mods: {}, text: '按各案各判，谁的说理站得住算谁的' },
        { tier: 'poor', mods: {}, text: '拿不准的都不认定，少一件是一件' }
      ]
    },

    /* --- C5 要素与资金配置（own：技能培训补贴台账）--- */
    {
      id: 'hrss.C5.e', affair: 'clerical', line: 'hrss', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '培训补贴台账，{amount}人「结业即失业」没就业记录',
      body: '技能培训补贴台账：{amount}人拿了证，可就业跟踪全是空白——机构只管拿补贴不管就业率。下季度补贴{days}内要核拨，按人头还是按就业率拨，意见要你出。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '改「按就业结果分段拨付」：结业拨小头、就业满月拨大头，机构就业跟踪纳入协议义务，台账挂网公示' },
        { tier: 'good', mods: {}, text: '本期按人头拨，下期起协议加就业条款' },
        { tier: 'pass', mods: {}, text: '培训结束就达标，按人头照拨' },
        { tier: 'poor', mods: {}, text: '机构也要活，台账把就业栏填「灵活就业」' }
      ]
    },

    /* --- D4 审批执行（own：事业单位招聘方案）--- */
    {
      id: 'hrss.D4.c', affair: 'executive', line: 'hrss', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '事业单位招聘方案，{dept}把条件写成「量身定做」',
      body: '{dept}报来的招聘岗位条件：专业冷僻、年龄卡线、还要求「有相关单位工作经历」——圈内人都看得出是给特定人选铺路。方案{days}内要批，放行还是打回，要你定。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '打回重报：岗位条件按履职必需逐项论证，公开公告接受社会监督，疑似量身条款书面说明理由' },
        { tier: 'good', mods: {}, text: '删掉明显量身条款后再批' },
        { tier: 'pass', mods: {}, text: '按程序批了，有人举报再处理' },
        { tier: 'poor', mods: {}, text: '部门想要谁是有原因的，睁只眼闭只眼批了' }
      ]
    },

    /* --- D5 处置（own：欠薪联合约谈）--- */
    {
      id: 'hrss.D5.f', affair: 'supervisory', line: 'hrss', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '欠薪{amount}的企业答应「下周解决」，已经答应{cnt}次',
      body: '欠薪{amount}的建材企业第{cnt}次约谈，每次都签「下周解决」的承诺书——签了{cnt}份。工人代表手里攥着全部承诺书复印件。还要不要信第{cnt}次？处置升级方案要你定。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '停止约谈循环：列入欠薪黑名单并公示，资产线索移交强执，恶意欠薪达到标准的按拒不支付劳动报酬移送公安' },
        { tier: 'good', mods: {}, text: '最后一次限期，逾期直接列入黑名单' },
        { tier: 'pass', mods: {}, text: '再签一份承诺书，时限写短一点' },
        { tier: 'poor', mods: {}, text: '企业周转难，工人再等等会好的' }
      ]
    },

    /* --- D6 处置问责（own：仲裁超期问责）--- */
    {
      id: 'hrss.D6.b', affair: 'service', line: 'hrss', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 2, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '仲裁案件超期{amount}件，「年底结案冲刺」成了潜规则',
      body: '仲裁案件超期{amount}件，内部口径是「年底统一突击结案」——程序合规的帽子扣在拖延的头上。当事人{person}已经写了第二封投诉信。纠偏方案与责任认定{days}内要出。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '废掉「年底冲刺」潜规则：超期件限期依法办结并书面致歉，办案量与质效纳入考核，投诉{person}的案件当面回复进展' },
        { tier: 'good', mods: {}, text: '超期件分流办结，考核细则修订' },
        { tier: 'pass', mods: {}, text: '年底统一清一批，投诉回复「已关注」' },
        { tier: 'poor', mods: {}, text: '仲裁案子多是人手问题，不怪个人' }
      ]
    },

    /* --- M6 处置问责（own：社保基金违规追责）--- */
    {
      id: 'hrss.M6.f', affair: 'supervisory', line: 'hrss', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '社保基金{amount}被违规出借，经办说「领导打过招呼」',
      body: '社保基金{amount}被借给一家企业周转两年，账上挂着「往来款」。经办翻出当时的工作签批单——签字的是已调走的领导。追缴、追责、堵漏，三件事{days}内要给上级交代。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '三线并进：本金利息限期追缴，签批链条逐级追责不论调走与否，基金拨付双人复核与预警系统堵漏，全部书面上报' },
        { tier: 'good', mods: {}, text: '先追缴基金，追责线索移交纪检' },
        { tier: 'pass', mods: {}, text: '钱还回来了就行，内部通报批评' },
        { tier: 'poor', mods: {}, text: '人都调走了，账冲平别再翻旧账' }
      ]
    },

    /* --- E2 方案与部署（bureau：省厅就业数据报送）--- */
    {
      id: 'hrss.E2.b', affair: 'executive', line: 'hrss', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅就业数据月报，{amount}家企业的用工数据「回不来」',
      body: '省厅就业月报{days}内报，{amount}家样本企业的用工数据催了三轮回不来——有的嫌烦、有的确实没人管报表。报估算数还是硬催，要你定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '样本企业轮换机制+社保缴费数据反推就业：不再单纯依赖企业自报，缺口如实注明，估算方法书面说明' },
        { tier: 'good', mods: {}, text: '先报已回收样本并标注回收率，缺的继续催' },
        { tier: 'pass', mods: {}, text: '按社保系统大数估一版报上去' },
        { tier: 'poor', mods: {}, text: '照上月的数微调一下，月报嘛' }
      ]
    },

    /* --- M3 跨部门协调（cross：农民工欠薪联合清欠）--- */
    {
      id: 'hrss.M3.f', affair: 'executive', line: 'hrss', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '年底清欠专班，{dept}的工程款和{amount}工钱「一环扣一环」',
      body: '年底清欠专班：政府项目层层转包，{dept}工程款没结清，{amount}的工钱就发不动。住建说按合同追，财政说按进度拨，施工方说先给钱再干活。专班方案你牵头，{days}内要破题。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「工资与工程款分离」破题：先行启用农民工工资专用账户与保证金兜底发放，工程款纠纷另行结算，欠薪线索逐项目销号' },
        { tier: 'good', mods: {}, text: '先动用工资保证金垫发，各方债权债务另算' },
        { tier: 'pass', mods: {}, text: '函告三方限期各报方案上来' },
        { tier: 'poor', mods: {}, text: '年底的事年底自然解决，专班开个会应付' }
      ]
    },

    /* --- M5 要素与资金配置（cross：灵活就业参保衔接）--- */
    {
      id: 'hrss.M5.c', affair: 'executive', line: 'hrss', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '灵活就业参保衔接方案，{dept}说「系统对不上是常态」',
      body: '灵活就业人员参保衔接方案会审：社保、税务两套系统数据不同步，断缴补缴要跑两个窗口。{dept}表态「系统对不上是常态，人工登记顶一顶」。方案{days}内要定稿。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '方案写死「一窗受理、后台流转」：数据接口限期打通并列为督办事项，过渡期人工代办但全程留痕，断缴争议由受理方首问负责' },
        { tier: 'good', mods: {}, text: '先推一窗受理，接口问题列整改清单' },
        { tier: 'pass', mods: {}, text: '按{dept}意见人工登记顶一顶' },
        { tier: 'poor', mods: {}, text: '系统是省里的事，我们等升级' }
      ]
    },

    /* --- C4 审批执行（people：社保断保咨询）--- */
    {
      id: 'hrss.C4.f', affair: 'service', line: 'hrss', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的养老金断缴{days}，「能不能补」三个窗口三个说法',
      body: '{person}临近退休发现断缴{days}，跑三个窗口问了三种答案：能补、不能补、「去问税务」。他坐在大厅椅子上不走了：哪个说法是真的？',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '首问负责到底：当场调档案按政策逐条判，能补的现场受理，不能补的书面说明依据，口径同步挂网统一' },
        { tier: 'good', mods: {}, text: '按政策当场答复并出具书面意见' },
        { tier: 'pass', mods: {}, text: '给他一张办事指南，让他自己看' },
        { tier: 'poor', mods: {}, text: '三个窗口都没说错，让他自己再跑跑' }
      ]
    },

    /* --- D5 处置（people：工伤认定家属奔走）--- */
    {
      id: 'hrss.D5.g', affair: 'service', line: 'hrss', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的丈夫工地坠落，公司说「他是临时叫来帮忙的」',
      body: '{person}的丈夫从工地脚手架坠落致残，公司翻脸说「临时帮工、无劳动关系」，工牌工资记录都说没有——工资是微信转的、工牌工友都见过。认定材料{days}内要齐。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '劳动关系实质认定：微信工资流水+工友证言+现场监控三路取证，按用工事实认定劳动关系，认定前医疗费协调先行垫付' },
        { tier: 'good', mods: {}, text: '受理并指导补证，{days}内出认定' },
        { tier: 'pass', mods: {}, text: '材料不全让他们补齐了再来' },
        { tier: 'poor', mods: {}, text: '没有劳动合同就没法认定，让他告公司去' }
      ]
    },

    /* --- M6 处置问责（people：讨薪堵门升级）--- */
    {
      id: 'hrss.M6.g', affair: 'supervisory', line: 'hrss', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '讨薪{days}堵了{dept}大门，{person}爬上了楼顶围挡',
      body: '欠薪{amount}讨了{days}没结果，{person}带着{cnt}名工友把{dept}大门堵了，本人爬上三楼围挡喊「不解决不下来」。楼下有人拍视频，消防已到。现场处置与欠薪根子，两件事都要你抓。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' }, amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '安全为先快速降温：派负责人到场承诺{days}内拿出清欠时间表，同步启动欠薪应急周转金，工地实控人约谈到场当面算账' },
        { tier: 'good', mods: {}, text: '先劝下人来接访，欠薪问题限时处置' },
        { tier: 'pass', mods: {}, text: '等他情绪缓和了再说，别激化' },
        { tier: 'poor', mods: {}, text: '让人把他弄下来，按扰乱秩序处理' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
