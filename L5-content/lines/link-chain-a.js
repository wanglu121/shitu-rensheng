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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实列缺口并提出滚动平衡方案：把缺口原数写进报告，另附三年滚动平衡表，顺手把土地出让折减率、非税收入口径写成编制规程，明年照规程办；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟压减一般支出平衡预算：逐项核收入依据，把虚高的挤掉，一般性支出压 5%，差额单列一段说明原因；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定收支口径：列明缺口和收入依据，待主管负责人确认后编报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚列出让收入制造平衡：把未入库款计成收入，安排国库空转掩盖缺口" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "审议压支出方案后完整报送：召开常务会，逐项说明压减理由，给民大审议留足时间" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "调整报送时间换取修改空间：按程序审议形成草案，争取在法定期限内补充论证" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请常务会研究争议：列明缺口和分歧，未形成决定不自行报出" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "绕过常务会直接报送：用政府办文号先定预算盘子，再补程序" }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 8 },
        pass: { pol: 1 },
        good: { pol: 4, health: -1 },
        great: { pol: 8, rep: 2, health: -2, pan: { budget: 8 } }
      }
    },
    {
      id: 'lk.bud3', affair: 'deliberative', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '审议预算，你坐的是末位表态那把椅子',
      body: '民大常委会审议预算报告，会前政府方面托人递话：时间紧，争取一次过。你是主持人，按规矩末位表态。两位委员备了问题清单，问的是{word}那笔{money}的支出依据。清单发不发、举手还是票决，都在你手里。',
      slots: { word: { kind: 'word', words: ['市政道路改造', '老旧小区更新', '教育均衡发展', '医疗卫生服务', '乡村振兴示范', '生态环保工程', '产业园区配套', '防洪排涝设施'] }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "组织充分询问后依法票决：问题清单当场转部门，限{days}内书面答复，报告按一人一票票决，审议意见交政府研究并到期报告处理结果" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "延后争议项目表决：先请政府补充支出依据，再按法定程序审议" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请依法安排补充审议：登记委员问题，待书面答复后再按议程处理" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "提前替政府定调通过：把末位表态变成首位施压，压制委员意见" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "查实问题并依法整改追责：将空转及挪用写入报告，按权限报审处置并跟踪追款" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段整改资金问题：先纠正账务和用途，剩余追偿列明期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定审计认定：提交原始凭证和争议，待有权负责人确定结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改写问题掩盖违规：把空转说成时间差异，只报总体良好" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分开刑事侦查与民事纠纷：技术手段与走访两线并进，把经济纠纷从刑事案子里剥出去、书面告知对方走民事，讯问全程录音录像，每三天向家属通报一次进展" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中侦查核心命案证据：按专案规程如实报进度，经济争议另告知民事途径" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定侦查方向：汇总已查证线索和疑点，依法等待指挥意见" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', advance: true, text: "借刑事拘留逼付欠款：证据不足仍先拘欠款方，以放人为条件催款" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "排除非法证据并纠正取证问题：重组合法证据链，依法报告违法取证线索" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "退回补查可补正证据：排除非法口供后补齐其余证据，期限内依法决定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请检委会审议证据争议：列明口供和录像矛盾，未审定不带病起诉" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "沿用非法口供强行起诉：明知取证违法仍据此把案件诉出去" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按证据和法律组织审委会票决：按合议庭报告逐项过证据、审委会票决，争议焦点写成判理解释对外公开，一律不接一方当事人的单独汇报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定讨论为案件争议：不另扩展宣传安排，委员独立投票，意见完整入卷" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请补充审议材料：记录争议焦点，材料不足时依法暂缓表决" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私定裁判结果再走会：会前向承办庭递口径，干预独立审判" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法执行并追查转移财产：该封的封、该腾的腾，转移财产的线索移送拒执追诉，执行进程向申请人逐次书面公开，同类案件排一批集中攻坚" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批处置可执行资产：以不超标的额为限，优先冻结易转移财产再依法腾退" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审查执行措施：列出已发现财产及争议，待有权负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "超额冻结逼迫付款：把全部账户冻死，以经营压力强迫清偿" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟转督办查清重复投诉堵点：把七次的办理轨迹列成一张表，标出卡在哪一环，报科里转督办，同时给{person}一份书面答复口径，抄送承办单位；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留逐件登记并限期转办：照常登记，附前六次办理摘要转承办单位，注明重复原因和要求答复的时限；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟依法归并重件报审：保留七次轨迹和重复原因，按程序待承办单位答复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚标不属受理范围：过滤真实诉求，压低投诉统计" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "现场核实并推动依法解决：当场核清责任，能按政策定的当场定，定不了的出具书面承诺写明时限和依据，回访到人，办理结果一周内向群众公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "组织代表座谈分项处理：明确承办人和答复时限，先办无争议部分" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "登记诉求报请责任单位研究：说明待核事实及办理时限，按程序转办" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "安排拦访稳控人员：在车站高速口劝阻上访，事情却不办理" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回虚假办结工单并复核结果：按实际解决情况重报统计，完善回访核验" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定整改为已发现问题：逐件退回重办并再次回访，暂不扩大统计制度调整" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审核办结率和经验材料：提交回访矛盾，未核清不发布经验" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "提前串联承办单位做假回访：让单位引导群众配合表态，操纵抽查" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "组织依法包案调解听证：领导包案、诉调对接、公开听证三件事一起定，办不了的写明政策依据书面答复，会上明确一条：不得以稳控名义限制人身自由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分领域交办并引入法律援助：按领域分头包案，引入第三方调解和法律援助，逐件限期答复" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请联席会审议两套路径：核清政策和权限，待集体意见后交办" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "借稳控限制上访：要求乡镇看住重点人员，以越级反映追责" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟明确抵触条款并提出纠正意见：意见点明抵触的具体条款和纠正时限，跟踪到纠正结果，再把这类文件的制定依据做成常见问题清单发各部门，防患在前；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟建议制定机关先自行纠正：写明冲突依据和期限，逾期再报有权机关；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定备案审查结论：提交条款对照和对方意见，待审查后反馈；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "替制定机关掩盖违法条款：虚称无需纠正，回避已发现抵触" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清金额后同报监督双方：两天查到位，报告同报两边并跟踪整改结果，到期把整改情况向专委会回报一次，这类资金列为年度必审" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段反馈审计结果：先报查实问题，待补查结束后补报完整认定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请延后定性完成核查：如实提交现有证据及待核项，待审查结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删去具体金额淡化问题：明知资金疑点仍只留管理不规范一句" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提出可核验监察整改建议：三条漏洞各配整改时限和验收标准，送达后上门复核两次，整改结果报告备案；打听案情的登记备案，正在办的事一律不碰；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟限定建议为职责内问题：不替部门定人事分工，按期限复核整改；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定建议边界：列出三处漏洞和权限疑问，待负责人审核；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "越权安排部门人事并泄露案情：借建议书替部门定分工，还替别案对口径" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法完成诉前程序后推进公益诉讼：诉前检察建议再走一遍，期满仍不整改即起诉，诉请把修复目标和期限写成可执行条款，判后跟踪到位并向社会公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补查现场后再提起诉讼：先确认损害和整改状态，避免仅凭旧材料起诉" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请检委会审议起诉条件：汇总各监督结果和现场证据，待表决结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚立虚结凑办案数：只发建议就报结案，不核实整改效果" }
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
