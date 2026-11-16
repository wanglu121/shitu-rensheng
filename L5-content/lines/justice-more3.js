/* ============================================================================
 * L5-content/lines/justice-more3.js —— 司法行政线补写 8 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'justice'。
 * 本批构成：own 4 / people 2 / cross 1 / bureau 1。
 * 本线味道：卷宗是写给十年后看的；今天图省事少装一页，十年后就是一页窟窿。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：法援补贴台账）--- */
    {
      id: 'justice.C5.a', affair: 'clerical', line: 'justice', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '法援办案补贴发放台账，{amount}件案卷缺庭审笔录',
      body: '季度法援案件补贴核算，{amount}件案卷里九件没有庭审笔录或结案文书，按规矩这九件的补贴要暂扣。承办律师说笔录在{dept}的档案柜里，调卷要等。发放名单{days}后要报财务。',
      slots: { amount: { kind: 'count' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先行调卷核对，确属材料齐全的按期发放，缺文书的书面说明原因并限期补卷后再补发' },
        { tier: 'good', mods: {}, text: '九件暂扣补贴并书面告知，其余按期发放' },
        { tier: 'pass', mods: {}, text: '照老规矩全部上报，缺不缺让财务审去' },
        { tier: 'poor', mods: {}, text: '都是法援案件不挣钱，笔录的事睁只眼闭只眼，补贴照发' }
      ]
    },

    /* --- D2 方案与部署（own：矫正定位设备异常）--- */
    {
      id: 'justice.D2.a', affair: 'supervisory', line: 'justice', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 2, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '矫正人员电子定位频发离线报警，是设备坏了还是人跑了',
      body: '{place}社区矫正的电子定位腕表一个月内报警{amount}次，运维说是信号基站切换误报，司法所说不敢不核，每次都要人到现场。核查人力快撑不住了，可真有一起脱管就是大事故。处置口径要你定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '与运维约谈定“误报识别+分级核查”口径：基站切换类远程核验，跨区断联类两小时到场，全部留痕' },
        { tier: 'good', mods: {}, text: '先更换问题批次设备，核查改为电话+定位双确认' },
        { tier: 'pass', mods: {}, text: '维持现行逢警必查，人手问题写报告向上反映' },
        { tier: 'poor', mods: {}, text: '报警太多就调低灵敏度，眼不见心不烦' }
      ]
    },

    /* --- D4 审批执行（own：调解卷宗评审）--- */
    {
      id: 'justice.D4.b', affair: 'supervisory', line: 'justice', phase: 4, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '人民调解卷宗评查，{amount}件“完美卷宗”全是同一天笔迹',
      body: '年度调解卷宗评查，{place}调委会上报的卷宗程序完美，可评查发现{amount}件补签字日期集中在同一天，当事人签名笔迹雷同。调委会主任说“当时忙，后补的”。补签的协议还有法律效力吗，评查结论怎么写?',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '评查结论如实写“程序补签”，责令调委会逐件回访当事人确认真实合意，确认有效的补充说明归档，无效的重新调解' },
        { tier: 'good', mods: {}, text: '通报批评调委会，抽三成卷宗电话回访，问题卷宗重做' },
        { tier: 'pass', mods: {}, text: '私下提醒下不为例，评查结果写“基本规范”' },
        { tier: 'poor', mods: {}, text: '调解嘛结果对了就行，笔迹的事别写进通报' }
      ]
    },

    /* --- E5 要素与资金配置（own：公证处年检）--- */
    {
      id: 'justice.E5.a', affair: 'service', line: 'justice', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '公证处年检，一家执业零投诉一家被{amount}条投诉缠着',
      body: '年度执业检查，{dept}两家公证处：一家卷宗规范零投诉；另一家被{amount}条“办证慢、重复要材料”投诉，抽查卷宗发现三件继承公证的亲属关系核验只有当事人自述。年检结论一好一坏好写，坏的那家负责人托人带话“手下留情，别断了全处人的饭碗”。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '年检“暂缓通过”并责令限期整改，三件瑕疵卷宗复查纠正，整改验收前暂停受理继承类公证' },
        { tier: 'good', mods: {}, text: '年检通过但出具整改建议书，投诉集中的流程限期再造' },
        { tier: 'pass', mods: {}, text: '年检通过，口头提醒注意服务态度' },
        { tier: 'poor', mods: {}, text: '同行相护要不得也不必，写个“基本合格”，投诉的事让他自己消化' }
      ]
    },

    /* --- C1 动议酝酿（people：法援申请跑材料）--- */
    {
      id: 'justice.C1.d', affair: 'service', line: 'justice', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '工伤的法援申请，{person}第三次来还是缺“劳动关系证明”',
      body: '{person}工地坠落致伤，申请法援打确认劳动关系的官司，{days}内来了三次：第一次缺收入证明、第二次表格版本旧、这次说单位不肯开劳动关系证明——可没有劳动关系证明，恰恰就是他要打的官司。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按“先受理后补证”办：经济困难审查通过即受理指派，劳动关系举证难写进案件难点，指派律师一并处理' },
        { tier: 'good', mods: {}, text: '受理申请，仲裁阶段由法援律师协助调取考勤工资记录取证' },
        { tier: 'pass', mods: {}, text: '解释清楚单位不开证明可以投诉到劳动监察，材料齐了再来' },
        { tier: 'poor', mods: {}, text: '规矩就是规矩，第三次来也不行，让他开齐了再来' }
      ]
    },

    /* --- D5 处置（people：律师执业投诉）--- */
    {
      id: 'justice.D5.b', affair: 'supervisory', line: 'justice', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '当事人投诉律师“收钱不办事”，律师拿出了{amount}页工作记录',
      body: '{person}投诉代理律师收了{amount}元代理费半年没动静，律师隔天提交了{amount}页工作记录：会见、阅卷、检索一应俱全，就是从没主动向当事人反馈过进度。当事人一句“我又看不懂你干没干活”，把投诉信抄送了律协和司法局。',
      slots: { person: { kind: 'person' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '查实属告知义务缺位，责令律师向当事人书面说明并退还部分费用，行业通报“勤勉告知”警示' },
        { tier: 'good', mods: {}, text: '组织双方面谈化解，让律师出具后续工作计划，当事人撤诉结案' },
        { tier: 'pass', mods: {}, text: '工作有记录就谈不上违规，答复当事人投诉不成立' },
        { tier: 'poor', mods: {}, text: '律师是本地骨干，投诉压一压，别影响他接案' }
      ]
    },

    /* --- M3 跨部门协调（cross：行政复议与法院衔接）--- */
    {
      id: 'justice.M3.b', affair: 'executive', line: 'justice', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '行政复议前置于诉讼了，法院和复议办都要对方先接',
      body: '行政复议法新法实施后{place}出现空档：当事人先申请复议，复议办认为属于“明显不属于复议范围”想退；当事人转身起诉，法院按“复议前置”裁定不予立案——一头退一头不收，当事人在两家大厅之间跑了{days}。两家都发函要你协调口径。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '牵头会商定“先行接收、内部流转”口径：任一方先收件即登记并移送主管方，杜绝两头推，口径联席发文' },
        { tier: 'good', mods: {}, text: '个案先协调办结，同步推动两家建立移送清单' },
        { tier: 'pass', mods: {}, text: '把两家的函各自批复“按法律规定办”' },
        { tier: 'poor', mods: {}, text: '法条怎么写就怎么办，当事人爱告谁告谁去' }
      ]
    },

    /* --- E2 方案与部署（bureau：上级案卷评查反馈）--- */
    {
      id: 'justice.E2.a', affair: 'executive', line: 'justice', phase: 2, roles: ['E'], size: 1.0, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '上级案卷评查反馈下来，{amount}处问题要{days}内整改上报',
      body: '上级抽查{dept}执法司法案卷，反馈{amount}处问题：讯问笔录缺页码、送达回证代签、一案一档不彻底。整改要逐条对账销号并附佐证。有两大处涉及历史案卷，翻出来工作量不小；不翻，明年抽查还是这些。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐条对账建整改台账，能改的立行立改，历史卷宗按“新案从严、旧案补证”分类处理，佐证齐全后统一上报' },
        { tier: 'good', mods: {}, text: '新案立行立改，旧案列入下季度专项，先报阶段整改情况' },
        { tier: 'pass', mods: {}, text: '把问题清单转发承办单位，让他们按期报整改结果' },
        { tier: 'poor', mods: {}, text: '反馈都是“建议”性质，整改报告写漂亮点就行，案卷别真翻' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
