/* ============================================================================
 * L5-content/lines/polaff-more7.js —— 政法委线补写 14 张（基准批 4:1:1:2，18→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'polaff'。
 * 本批构成：own 7 / bureau 1 / cross 2 / people 4。
 * 本线味道：只协调、不代替办案——但协调不到位，出了事第一个找的就是政法委。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：政法干警违纪线索台账）--- */
    {
      id: 'polaff.C1.e', affair: 'clerical', line: 'polaff', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '干警违纪线索台账，{amount}条「待分流」压了{days}',
      body: '政法干警违纪违法线索台账：{amount}条待分流，其中一条涉及{place}办案人员与当事人私下会面。分流口径不清就会烂在台账里，{days}内要出分流意见。',
      slots: { amount: { kind: 'count' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按线索性质分流：涉纪线索转纪检监察，涉执法问题转所在单位督察并跟踪督办，实名件优先且限期反馈' },
        { tier: 'good', mods: {}, text: '涉纪转纪检，其余按单位分流督办' },
        { tier: 'pass', mods: {}, text: '整体转给各单位自查自报' },
        { tier: 'poor', mods: {}, text: '线索真假难辨，台账归档不再动' }
      ]
    },

    /* --- C5 要素与资金配置（own：司法救助资金台账）--- */
    {
      id: 'polaff.C5.e', affair: 'clerical', line: 'polaff', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '司法救助资金{amount}，{cnt}个符合条件的案子卡在「内部流程」',
      body: '司法救助资金台账：{amount}够救{cnt}户刑事被害人家庭，可三家办案单位的申报都卡在「内部流程走一半」。被害人{person}家孩子等着开学。协调函{days}内要发。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '政法委牵头并联审批：三家材料同步预审、缺项限期补齐，救命钱{days}内先行发放到最困难的一户' },
        { tier: 'good', mods: {}, text: '催办三家限期报齐，优先审最困难户' },
        { tier: 'pass', mods: {}, text: '按各自流程走，走到哪算哪' },
        { tier: 'poor', mods: {}, text: '资金年底结转，明年再办也来得及' }
      ]
    },

    /* --- D2 方案与部署（own：涉法涉诉信访改革）--- */
    {
      id: 'polaff.D2.e', affair: 'executive', line: 'polaff', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '涉法涉诉信访改革方案，「导流入库」还是「捂住不放」',
      body: '涉法涉诉信访改革方案起草：按改革要求信访件导入司法程序「诉访分离」，可基层怕「管不住的人进了程序反而闹更大」。{amount}件积案怎么导、导出去谁接，方案{days}内要定稿。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「依法导入+程序告知+个案包案」三条：符合条件的逐件书面告知救济途径，责任到办案单位，政法委按月督办销号' },
        { tier: 'good', mods: {}, text: '先导简单件，难案挂包案领导' },
        { tier: 'pass', mods: {}, text: '发文提要求，具体各单位把握' },
        { tier: 'poor', mods: {}, text: '稳字当头，信访件继续在信访口捂着' }
      ]
    },

    /* --- D4 审批执行（own：案件评查安排）--- */
    {
      id: 'polaff.D4.e', affair: 'clerical', line: 'polaff', phase: 4, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 2, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '案件评查抽样，{amount}件「三类案件」各口都想换掉',
      body: '年度案件评查抽样：按规则抽中{amount}件涉访、涉舆情、涉退查案件，各口都以「敏感」为由申请更换样本。评查公信力就在抽签上，换还是不换，{days}内要定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '抽样结果一律不换：评查全程留痕、律师第三方参与，敏感件恰是评查重点，评查报告直报政法委' },
        { tier: 'good', mods: {}, text: '按原样本评，涉密材料封卷调阅' },
        { tier: 'pass', mods: {}, text: '换掉舆情件，其余保留' },
        { tier: 'poor', mods: {}, text: '评查就是走形式，样本各单位自己定' }
      ]
    },

    /* --- D5 处置（own：疑难案件协调督办）--- */
    {
      id: 'polaff.D5.h', affair: 'executive', line: 'polaff', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「顶包肇事」案三家各执一词，{days}了还没进入起诉',
      body: '{place}肇事顶包案：公安说证据链完整，检察说关键笔录存疑退查两次，法院催开庭。当事人家属在政法各单位之间跑成了「钉子户」。协调会{days}内开，会议纪要你出。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按司法规律协调不拍板个案：列出三家分歧点逐一交办补证时限，逾期未决启动专题听取汇报，只督程序不代定罪' },
        { tier: 'good', mods: {}, text: '召集三家对证据分歧逐项过，限时补证' },
        { tier: 'pass', mods: {}, text: '发个督办函，让他们抓紧办' },
        { tier: 'poor', mods: {}, text: '证据的事司法机关定，我们别沾' }
      ]
    },

    /* --- D6 处置问责（own：干警违纪处置）--- */
    {
      id: 'polaff.D6.e', affair: 'executive', line: 'polaff', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '干警酒驾被查，{dept}请示「内部消化行不行」',
      body: '{dept}一名干警酒驾被交警查获，单位请示政法委：能不能「批评教育、内部消化」，别走纪律程序。当事人是业务骨干，手里{amount}个案子正在办。答复{days}内要给。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '依法依纪处理不留口子：行政处罚照办，纪律程序启动，案件办理交接不受影响——「内部消化」四个字本身就是问题' },
        { tier: 'good', mods: {}, text: '按纪律程序走，工作妥善交接' },
        { tier: 'pass', mods: {}, text: '先按酒驾处理，纪律问题「研究后再定」' },
        { tier: 'poor', mods: {}, text: '骨干难得，打个招呼让交警那边「依法从轻」' }
      ]
    },

    /* --- M6 处置问责（own：干预司法记录追责）--- */
    {
      id: 'polaff.M6.f', affair: 'supervisory', line: 'polaff', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '干预司法记录{amount}条「记而不报」，现在要动真格了',
      body: '记录报告制度倒查：{amount}条干预司法活动记录「记了没报」，最久压了{days}——都是打招呼说情的，报告上去得罪人。补报与追责的口径{days}内要定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '全部补报并逐条核查：属说情干预的按规定处理并通报，属正常工作过问的说明排除，制度执行纳入年度考核' },
        { tier: 'good', mods: {}, text: '先补报，涉事领导约谈提醒' },
        { tier: 'pass', mods: {}, text: '记录留着不报也不报上级，内部掌握' },
        { tier: 'poor', mods: {}, text: '那些记录「补录」成正常工作联系' }
      ]
    },

    /* --- E2 方案与部署（bureau：平安建设考核迎检）--- */
    {
      id: 'polaff.E2.c', affair: 'service', line: 'polaff', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '平安建设考核{days}后测评，「群众安全感」指标垫底',
      body: '平安建设考核{days}后实地测评，前期数据里群众安全感指标全区靠后——主要是{place}两起案件处置慢被挂了差评。迎检方案与整改重点{days}内要报。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '把整改做在测评前：两案处置进展上门回访当事群众，安全感短板（夜间巡逻、纠纷调解）排期补强，迎检材料如实报差评处置' },
        { tier: 'good', mods: {}, text: '差评案件限期回访销号，巡逻排班加密' },
        { tier: 'pass', mods: {}, text: '测评时候多安排「熟人」回答问卷' },
        { tier: 'poor', mods: {}, text: '安全感问卷的事各单位自己想办法' }
      ]
    },

    /* --- M3 跨部门协调（cross：群体性事件政法口统筹）--- */
    {
      id: 'polaff.M3.g', affair: 'deliberative', line: 'polaff', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 2, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '欠薪工人围了{place}政府，公安要「清场」民政要「先接访」',
      body: '{place}建筑工人{amount}人围住政府大院讨薪，公安到位请示「依法清场」，民政建议「先接访算账」，属地乡镇两头受气。现场随时升级。政法口处置方案{days}分钟内要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「接访为主、秩序为底线」统一定调：设接访点登记造册清欠责任当场明确，公安只控外围防极端，禁止硬清场激化' },
        { tier: 'good', mods: {}, text: '代表进院接谈，欠薪专班当场亮方案' },
        { tier: 'pass', mods: {}, text: '让公安先把人群与机关隔开再说' },
        { tier: 'poor', mods: {}, text: '依法处理带头的人，杀一儆百' }
      ]
    },

    /* --- M5 要素与资金配置（cross：反诈禁毒联合行动）--- */
    {
      id: 'polaff.M5.d', affair: 'executive', line: 'polaff', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '反诈宣传经费{amount}，{dept}和公安都要「主抓」',
      body: '反诈专项行动经费{amount}：{dept}要做「全域覆盖」宣传，公安要建「预警劝阻」平台——都想主抓。经费切分与考核口径{days}内要定，定不好两家各干各的。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「劝阻保底、宣传增效」定盘子：公安预警平台必保，宣传经费与劝阻成功率挂钩考核，政法委按月调度一张表' },
        { tier: 'good', mods: {}, text: '经费按四六切，考核并轨' },
        { tier: 'pass', mods: {}, text: '对半分，各干各的别吵架' },
        { tier: 'poor', mods: {}, text: '把钱给会来事的那个，出了事再说' }
      ]
    },

    /* --- C4 审批执行（people：涉法涉诉来访）--- */
    {
      id: 'polaff.C4.f', affair: 'service', line: 'polaff', phase: 4, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}的案件「三家各退半步」，来访时已跑了{days}',
      body: '{person}的赔偿纠纷案：法院说执行难、公安说属民事、司法所说法援不覆盖——三家各退半步。他今天第五次来政法委登记，登记台账上他的名字已经有{amount}条。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '按首接责任交办定责：明确主办单位{days}内出办理意见，三家衔接环节当面理清，回访{person}当面告知' },
        { tier: 'good', mods: {}, text: '约三家会商一次，确定主办单位' },
        { tier: 'pass', mods: {}, text: '登记后再转一轮，流程上说得过去' },
        { tier: 'poor', mods: {}, text: '告诉他这事不归政法委管，去法院' }
      ]
    },

    /* --- D5 处置（people：案件久拖申诉）--- */
    {
      id: 'polaff.D5.i', affair: 'supervisory', line: 'polaff', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'people', urgency: 0, priority: 2, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '故意伤害案拖了{days}，「伤情鉴定」还没出',
      body: '{person}被伤害案拖了{days}：伤情鉴定机构换了三次，每次都说「排队」。打人者照常开店营业，{person}的医药费账单攒了{amount}。申诉信已经寄到省里。督办{days}内要出。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '挂督办盯到案结：鉴定机构协调加急并书面说明延误责任，办案单位超期问题按程序倒查，{person}的损害救助同步启动' },
        { tier: 'good', mods: {}, text: '督办函明确各环节时限，鉴定加急' },
        { tier: 'pass', mods: {}, text: '转办案单位「依法加快办理」' },
        { tier: 'poor', mods: {}, text: '鉴定排队是全省现象，让他们等' }
      ]
    },

    /* --- M6 处置问责（people：执法不公引发聚集）--- */
    {
      id: 'polaff.M6.g', affair: 'service', line: 'polaff', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '「同案不同罚」传开，{amount}名车主围了执法站',
      body: '同类超载「有的罚{amount}、有的罚放行」的截图传开，{amount}名车主围住{place}执法站讨说法。涉事站所嘴硬「都合规」。政法委牵头核查的口径{days}内要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, text: '调卷核查不过夜：同类案件处罚逐单比对公开结果，确有放水即停职调查，涉事单位负责人当面答复车主代表' },
        { tier: 'good', mods: {}, text: '先调卷比对，结论{days}内公布' },
        { tier: 'pass', mods: {}, text: '让执法站自己出个说明' },
        { tier: 'poor', mods: {}, text: '执法裁量本来就有机动，别助长闹的' }
      ]
    },

    /* --- E3 跨部门协调（people：涉稳风险源头研判）--- */
    {
      id: 'polaff.E3.a', affair: 'service', line: 'polaff', phase: 3, roles: ['E'], size: 1.0, cluster: 'urban',
      source: 'people', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '涉稳风险研判会，{amount}条线索「家家都有火苗」',
      body: '月度涉稳风险研判：{amount}条线索——拆迁补偿攀比、物业集体拒缴、传销返乡人员聚集。三家单位都说「稳得住」。研判会要分出「先灭哪一处」，意见{days}内报政府。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「人数×烈度×缓释窗口」三维排序交办：风险最高的列政府督办件，逐条明确牵头单位与化解时限，研判纪要直报主要领导' },
        { tier: 'good', mods: {}, text: '前两条列重点督办，其余属地消化' },
        { tier: 'pass', mods: {}, text: '按老规矩属地包干，会纪要发文了事' },
        { tier: 'poor', mods: {}, text: '没出事就别自己吓自己，线索归档' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
