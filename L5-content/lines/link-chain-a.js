/* ============================================================================
 * L5-content/lines/link-chain-a.js —— 跨机构联动链内容 A
 * ----------------------------------------------------------------------------
 * 四条链 16 环（与 L2-services/linkage.js 的节点 tplId 一一对应，id 不得改动）：
 *   · 预算决算审批链（lk.bud1~4）：财政经办编草案 → 政府正职报民大 →
 *     议长主持审议表决 → 审计副职决算执行再报告
 *   · 普通刑事司法链（lk.cri1~4）：公安分管副职指挥侦查 → 检委会批捕公诉把关
 *     → 院长主持审委会 → 执行攻坚兑现胜诉权益
 *   · 信访闭环链（lk.pet1~4）：热线受理 → 属地下访现场 → 回访索果 → 政府正职定调
 *   · 监督合力链（lk.sup1~4）：民大备案审查 → 审计签批 → 监察建议 → 公益诉讼
 *     （四种监督各管一段，互不代替）
 * chainDelta 为 3.5.17 表数值：pol政绩 rep口碑 sub僚属 risk审查风险 health健康耗损，
 * pan 为面板千分比（debt负债 budget财政收入 gdp env环境 land地块 pop稳定 income，
 * 负数＝降）。poor/pass 不写 health。
 * 四档是**做法不同**：poor 写出「差」的具体做法（虚列收入、刑事手段插手经济
 * 纠纷、截访、以监督干预办案…），pass 形式合规，good 扎实，great 建长效机制。
 * 越权红线在正文点明，poor 档踩线处标 mods.overreach 并同步 flags.overreach。
 * 只由 L2-services/linkage.js 按链投放，不进日常池。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ================= 预算决算审批链（A 包 4 环） ================= */
    {
      id: 'lk.bud1', affair: 'executive', phase: 1, roles: ['C'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '盘子还差{money}，先补哪一头',
      body: '明年预算草案在你手上：刚性支出比可用财力多出{money}，缺口必须在报表上摆平。{dept}报来的收入里，土地出让按满排算，一分折减没有。离报送还有{days}。是虚列收入，是压一般性支出，还是把缺口原样端上去，起稿的人是你。',
      slots: { money: { kind: 'money' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把缺口原数写进报告，另附三年滚动平衡表，顺手把土地出让折减率、非税收入口径写成编制规程，明年照规程办' },
        { tier: 'good', mods: {}, text: '逐项核收入依据，把虚高的挤掉，一般性支出压 5%，差额单列一段说明原因' },
        { tier: 'pass', mods: {}, text: '照上年的数加个百分点填进去，收支两头各自平衡，报表做平交上去' },
        { tier: 'poor', mods: {}, text: '把{dept}那笔待缴的出让金计成当年收入，国库空转一圈，数字当场就平' }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 12, pan: { debt: 15 } },
        pass: { pol: 1 },
        good: { pol: 4, health: -1 },
        great: { pol: 8, rep: 3, health: -2, pan: { budget: 10, debt: -10 } }
      }
    },
    {
      id: 'lk.bud2', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '预算报告要上会，你先定调',
      body: '预算草案财政已过，{days}后报民大。常务会还没开，差口{money}要靠压{word}那几项支出抹平。管财的副职说时间来不及，建议先报上去、会后再调，几个部门都在催。会开不开、按什么口径报，主持会议的是你。',
      slots: { days: { kind: 'soon' }, money: { kind: 'money' }, word: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '常务会先议透，压下来的支出逐条列进报告，报民大的同时把调整理由附清单送各专委会，往后立下规矩：未经常务会研究的预算不得外报' },
        { tier: 'good', mods: {}, text: '按程序开常务会研究，形成草案后依法报民大初审，给审议留出修改时间' },
        { tier: 'pass', mods: {}, text: '会照开、材料照报，分歧留在会议记录里，怎么调等审议时再说' },
        { tier: 'poor', mods: {}, text: '不等常务会，用政府办文号把草案直接送民大，先定盘子再补程序' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 4, health: -1 },
        great: { pol: 8, rep: 2, health: -2, pan: { budget: 8 } }
      }
    },
    {
      id: 'lk.bud3', affair: 'executive', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '审议预算，你坐的是末位表态那把椅子',
      body: '民大常委会审议预算报告，会前政府方面托人递话：时间紧，争取一次过。你是主持人，按规矩末位表态。两位委员备了问题清单，问的是{word}那笔{money}的支出依据。清单发不发、举手还是票决，都在你手里。',
      slots: { word: { kind: 'word', words: ['市政道路改造', '老旧小区更新', '教育均衡发展', '医疗卫生服务', '乡村振兴示范', '生态环保工程', '产业园区配套', '防洪排涝设施'] }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '问题清单当场转部门，限{days}内书面答复，报告按一人一票票决，审议意见交政府研究并到期报告处理结果' },
        { tier: 'good', mods: {}, text: '组织分组审议，意见逐条记录汇总，交政府限期书面答复，程序一步不少' },
        { tier: 'pass', mods: {}, text: '照议程念完，清单收起来，举手通过，散会' },
        { tier: 'poor', mods: { overreach: true }, text: '开口先替政府定调「原则同意」，把末位表态变成首位定调，后面几位就不好说了' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 12 },
        pass: { pol: 1 },
        good: { pol: 4, health: -1 },
        great: { pol: 8, rep: 3, health: -2 }
      }
    },
    {
      id: 'lk.bud4', affair: 'executive', phase: 6, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '决算报表上那笔{money}，来路不明',
      body: '预算执行审计报告初稿在你案头：{dept}有一笔{money}年底进账、年初退回，科目挂非税；另有{word}专项资金被挪去发了工资。经办请示：这两条写不写进报告，写多实。报送还有{days}。',
      slots: { dept: { kind: 'dept' }, money: { kind: 'money' }, word: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '两条写实、凭证附卷，出审计决定限期整改，再把年底空转和专项资金流向列为每年必审的固定事项' },
        { tier: 'good', mods: {}, text: '如实写进报告，下达整改通知，跟踪到对方交回整改报告为止' },
        { tier: 'pass', mods: {}, text: '放进「其他需要关注的事项」，措辞含糊带过，不单独定性' },
        { tier: 'poor', mods: {}, text: '把年底那笔改成「收支时间性差异」，报告只写执行总体良好' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 2, health: -2, pan: { budget: 8 } }
      }
    },

    /* ================= 普通刑事司法链（A 包 4 环） ================= */
    {
      id: 'lk.cri1', affair: 'executive', phase: 4, roles: ['D'], size: 2.0, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '命案第九天，专案组要一个说法',
      body: '{place}命案第九天，省厅挂了牌；同期那起涉黑线索，牵出{dept}在{word}上的一笔账款纠纷。有人建议把欠钱的老板先拘进来，说人进去话就好说。专案组{days}不破就要被约谈。指挥棒在你手上，刑事手段插手经济纠纷是红线。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, word: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '技术手段与走访两线并进，把经济纠纷从刑事案子里剥出去、书面告知对方走民事，讯问全程录音录像，每三天向家属通报一次进展' },
        { tier: 'good', mods: {}, text: '按专案规程分工包干，每日汇总证据进展，破不了如实报进度，不扩线不凑案' },
        { tier: 'pass', mods: {}, text: '开会布置、按日报进度，材料按程序往上报，方向等上面定' },
        { tier: 'poor', mods: { overreach: true }, text: '以涉嫌{word}名义把欠款方带走，先拘留再补证据，钱一到位就改成「情节显著轻微」放人' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 12, rep: -3 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1, pan: { pop: 6 } },
        great: { pol: 10, rep: 4, health: -2, pan: { pop: 12 } }
      }
    },
    {
      id: 'lk.cri2', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '卷里那份口供，时间对不上',
      body: '{person}涉{word}一案移送审查起诉。卷里三份口供的讯问起止时间与同步录音录像对不上，律师已申请排除非法证据。{days}后是捕诉期限。退回补查要重排工期，带病诉出去可能翻。上检委会的案由由你写。',
      slots: { person: { kind: 'person' }, word: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '那份口供依法排除，其余证据重新组链，讯问违法线索移送调查，另发一份取证规范检察建议给公安，类案一并纠' },
        { tier: 'good', mods: {}, text: '排除非法口供，瑕疵部分退回补充侦查，在期限内依法决定是否起诉' },
        { tier: 'pass', mods: {}, text: '把瑕疵写进审查报告，认为不影响定罪量刑就带过去，程序上不出错' },
        { tier: 'poor', mods: {}, text: '口供照用，先把人诉出去再说，庭上出问题再想办法' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 4, health: -2 }
      }
    },
    {
      id: 'lk.cri3', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审委会上两边都在等你的话',
      body: '审委会讨论{word}案。原告是{place}排前列的纳税企业，被告那边托人递话，说判重了来年的招商不好谈。合议庭报告写了{cnt}页，倾向依法判。你是主持人，也只有一票。今天定不定调，一句话的事。',
      slots: { cnt: { kind: 'count' }, word: { kind: 'word' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按合议庭报告逐项过证据、审委会票决，争议焦点写成判理解释对外公开，一律不接一方当事人的单独汇报' },
        { tier: 'good', mods: {}, text: '按程序讨论票决，主持人的票与其他委员同权，各种意见全部写入记录' },
        { tier: 'pass', mods: {}, text: '不表态，让委员先议，自己随大流投票，记录上不留痕' },
        { tier: 'poor', mods: {}, text: '会前先给承办庭递个「口径」把结果定了，会上只走一遍程序' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8, rep: -3 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 5, health: -2 }
      }
    },
    {
      id: 'lk.cri4', affair: 'executive', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '赢了官司拿不到钱，人堵在院里',
      body: '{person}拿着{money}的胜诉判决，执行到位还是零。被执行人名下三处房产、一辆车，{days}前刚把{word}款转到亲属账上。腾房要出人，超标的额冻结要挨投诉，不冻就是执行不力。',
      slots: { person: { kind: 'person' }, money: { kind: 'money' }, days: { kind: 'days' }, word: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '该封的封、该腾的腾，转移财产的线索移送拒执追诉，执行进程向申请人逐次书面公开，同类案件排一批集中攻坚' },
        { tier: 'good', mods: {}, text: '查封房产、冻结账户，限期腾退，转移部分依法追回，不超标的额' },
        { tier: 'pass', mods: {}, text: '走一轮网络查控，账面没钱就终本，等申请人提供线索再恢复' },
        { tier: 'poor', mods: {}, text: '把企业全部账户一口冻死，先逼他掏钱了事，超标的的事回头再说' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 5, rep: 1, health: -1 },
        great: { pol: 9, rep: 4, health: -2, pan: { pop: 6 } }
      }
    },

    /* ================= 信访闭环链（A 包 4 环） ================= */
    {
      id: 'lk.pet1', affair: 'executive', phase: 1, roles: ['C'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '同一件事，他这个月打了七次',
      body: '{person}为{word}的事这个月打到第七次，前六次都登记转办了，回单一律写「已告知政策」。规定允许重件归并，归并就不进当月统计。科里有台账，录音都在。{place}那几户也在等这一条。这一件记不记、怎么记。',
      slots: { person: { kind: 'person' }, word: { kind: 'word' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '把七次的办理轨迹列成一张表，标出卡在哪一环，报科里转督办，同时给{person}一份书面答复口径，抄送承办单位' },
        { tier: 'good', mods: {}, text: '照常登记，附前六次办理摘要转承办单位，注明重复原因和要求答复的时限' },
        { tier: 'pass', mods: {}, text: '按重件归并登记，转办单照发，不再单独跟进' },
        { tier: 'poor', mods: {}, text: '标成「不属本级受理范围」过滤掉，当月件数好看，录音归了档' }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 4, health: -1 },
        great: { pol: 8, rep: 4, health: -2 }
      }
    },
    {
      id: 'lk.pet2', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '围挡前面站着三十几个人',
      body: '{place}的{word}问题，几十个人围在项目部门口，有人说要往上走。{dept}的同志建议先把人劝回去，别影响明天的检查。你是接访下访到现场的负责人，随行三个人，手里没带方案。',
      slots: { place: { kind: 'place' }, word: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场核清责任，能按政策定的当场定，定不了的出具书面承诺写明时限和依据，回访到人，办理结果一周内向群众公开' },
        { tier: 'good', mods: {}, text: '进现场看实情，约群众代表座谈，把政策讲透，明确承办人和答复时限' },
        { tier: 'pass', mods: {}, text: '听完汇报、留下联系电话，按程序转{dept}办理，先回去等答复' },
        { tier: 'poor', mods: {}, text: '安排人在车站和高速口劝返，重点人名单交给派出所盯着，事照旧不办' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8, rep: -4 },
        pass: { pol: 1 },
        good: { pol: 5, rep: 3, health: -1 },
        great: { pol: 9, rep: 4, health: -2, pan: { pop: 8 } }
      }
    },
    {
      id: 'lk.pet3', affair: 'executive', phase: 6, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '办结率 98%，回访电话没人接',
      body: '本月热线办结率 98%，会上要你介绍经验。抽了{cnt}件回访：{word}那件{person}说「没人联系过我」，另有两件只接到一个电话问「满意吗」。经验材料和抽查结果，中间只隔一层纸。追不追，你签字。',
      slots: { cnt: { kind: 'count' }, days: { kind: 'days' }, word: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '抽中的{cnt}件全部退回重办，报表加一栏「群众确认」，办没办由本人答复说了算，确认率纳入承办单位年度考核' },
        { tier: 'good', mods: {}, text: '回访发现问题逐件退回承办单位限期重办，重办结果再核一次' },
        { tier: 'pass', mods: {}, text: '把回访情况记录在案，会上不展开，经验材料照讲' },
        { tier: 'poor', mods: {}, text: '回访前先给承办单位打招呼，让他们提前跟本人通个气，抽查变成双簧' }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 4, health: -1 },
        great: { pol: 8, rep: 4, health: -2 }
      }
    },
    {
      id: 'lk.pet4', affair: 'executive', phase: 3, roles: ['M'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 2, decay: 2,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '联席会要定调，两套说法在桌上',
      body: '信访联席会汇报：{word}类事项今年{cnt}件，同比多了四成。{dept}建议重点时期把人看住，别往上走；另一家拿出诉调对接加公开听证的方案，说慢一些但兜得住。会议主持人是你，调子得你定。',
      slots: { cnt: { kind: 'count' }, word: { kind: 'word' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '领导包案、诉调对接、公开听证三件事一起定，办不了的写明政策依据书面答复，会上明确一条：不得以稳控名义限制人身自由' },
        { tier: 'good', mods: {}, text: '按领域分头包案，引入第三方调解和法律援助，逐件限期答复' },
        { tier: 'pass', mods: {}, text: '按部门职责逐件交办，要求按时办结，怎么办不多问' },
        { tier: 'poor', mods: { overreach: true }, text: '定一条「谁访谁负责、出了区就问责」，让乡镇把重点人接回去看住' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8, pan: { pop: -8 } },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 3, health: -2, pan: { pop: 10 } }
      }
    },

    /* ============ 监督合力链（A 包 4 环：各管一段，互不代替） ============ */
    {
      id: 'lk.sup1', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '这份文件越了哪一条，得你说清',
      body: '{dept}发的{word}办法被公民建议审查，其中一条与上位法不一致。你要写备案审查意见，还要准备专题询问的材料。{dept}办公室来电话：文件是为工作方便，希望高抬贵手，别写「抵触」两个字。写多重，笔在你手上。',
      slots: { dept: { kind: 'dept' }, word: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '意见点明抵触的具体条款和纠正时限，跟踪到纠正结果，再把这类文件的制定依据做成常见问题清单发各部门，防患在前' },
        { tier: 'good', mods: {}, text: '指出与上位法抵触之处，函告制定机关限期自行纠正，逾期报常委会处理' },
        { tier: 'pass', mods: {}, text: '登记、发函询问，措辞含糊不写抵触，等对方回函归档' },
        { tier: 'poor', mods: { overreach: true }, text: '把审查意见改成「已沟通、无需纠正」，顺手替{dept}把话圆回去' }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 2, health: -2, risk: -2 }
      }
    },
    {
      id: 'lk.sup2', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '同一笔钱，两份材料在一条线上',
      body: '民大转来的问题清单落到审计这条线：{dept}的{word}资金，涉及{money}。核账的同志说再查两天能定死，也可以按现有材料先出报告。报告两边都要报——政府和民大专委会，签批的是你。',
      slots: { dept: { kind: 'dept' }, word: { kind: 'word' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '两天查到位，报告同报两边并跟踪整改结果，到期把整改情况向专委会回报一次，这类资金列为年度必审' },
        { tier: 'good', mods: {}, text: '查实后如实写进报告，按程序报政府并抄送民大相关专委会' },
        { tier: 'pass', mods: {}, text: '按现有材料出报告，问题写成「需进一步规范」，不定性、不追责任' },
        { tier: 'poor', mods: {}, text: '报告只留「管理不够规范」那句，具体金额从初稿里撤下来' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 2, health: -2 }
      }
    },
    {
      id: 'lk.sup3', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '建议书写得太细，就像在下命令',
      body: '{word}案查结，你起草对{place}{dept}的监察建议书并跟踪落实。案子牵出三处漏洞：写成「建议完善制度」太虚，写细了又像你在替部门定分工。另有承办人打听隔壁案子的进度，问到你这里。',
      slots: { word: { kind: 'word' }, place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '三条漏洞各配整改时限和验收标准，送达后上门复核两次，整改结果报告备案；打听案情的登记备案，正在办的事一律不碰' },
        { tier: 'good', mods: {}, text: '按查明的问题逐项写建议，明确整改期限，到期书面回复后跟踪复核' },
        { tier: 'pass', mods: {}, text: '照格式发建议书，对方回了函就归档，不再复核' },
        { tier: 'poor', mods: { overreach: true }, text: '顺手把{dept}的分工和人事安排一并写进建议，还替他们跟另一个案子对了口径' }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 8 },
        pass: { pol: 2 },
        good: { pol: 5, health: -1 },
        great: { pol: 9, rep: 2, health: -2, risk: -2 }
      }
    },
    {
      id: 'lk.sup4', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '三家都在管，这官司立不立',
      body: '{word}问题：民大转了审议意见，审计出了报告，监察发了建议，{dept}回函「已完善制度」。现场还是{days}前的样子。今天检委会决定要不要提公益诉讼，有委员说别人都在管，我们再诉是不是重复。',
      slots: { word: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '诉前检察建议再走一遍，期满仍不整改即起诉，诉请把修复目标和期限写成可执行条款，判后跟踪到位并向社会公开' },
        { tier: 'good', mods: {}, text: '提交检委会表决；决定起诉就把检测、勘验、回访三样证据做齐，不代替其他监督各自那一段' },
        { tier: 'pass', mods: {}, text: '既然其他监督都在办，先记入台账观察，不立不撤' },
        { tier: 'poor', mods: {}, text: '为凑办案数立一件，建议一发就报结案，整改有没有下文没人回访' }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 8 },
        pass: { pol: 2 },
        good: { pol: 5, health: -1, pan: { env: 8 } },
        great: { pol: 9, rep: 3, health: -2, pan: { env: 15 } }
      }
    }

  ], 'link');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
