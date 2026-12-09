/* ============================================================================
 * L5-content/lines/court-more6.js —— 法院线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'court'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：判决书落笔是字，落地是款——执行不到位的正义，只算半张纸。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：执行案款到账台账）--- */
    {
      id: 'court.C1.e', affair: 'clerical', line: 'court', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'court', source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '执行案款到账台账，{amount}的「暂存款」躺了{days}',
      body: '执行案款台账核对：{amount}的案款到账后长期挂「暂存」，当事人来电催问{days}——按规程到账{days}内应发放。台账{days}内要出清理意见。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟清理并依法发放案款：逐笔核对发放条件，可发的{days}内发放到位，有争议的书面告知当事人缘由与救济途径，台账附清理清单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟拆分发放无争议款项：核清收款身份后先办无争议部分，争议部分单列报执行裁决部门审查，避免全部资金被一并拖住；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报案款清理意见：逐笔列明到账日期、争议与发放条件，申请执行负责人确定处理次序，未获审定的保持专户管理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造暂存日期掩盖拖欠：把到账日期往后改，继续扣着当事人应得的案款" }
      ]
    },

    /* --- C4 审批执行（own：上诉案件移送）--- */
    {
      id: 'court.C4.e', affair: 'executive', line: 'court', phase: 4, roles: ['C'], size: 1.0, cluster: 'justice',
      line: 'court', source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '上诉案件移送，卷宗里的{amount}页笔录缺了签名页',
      body: '{place}案件上诉移送中院，组卷时发现{amount}页庭审笔录缺当事人签名页——庭审录像在，可卷面不全就是程序瑕疵，中院可能发回。补签还是如实移送，{days}内要报出。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实移送并申请补正：把缺签事实、庭审录像和办案人说明一并入卷，依法提出补正建议，保留原始记录；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟组织补签后再移送：通知当事人在{days}内核对原笔录并补签，不能补签的附录像和说明，承受多一道联系程序；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报卷宗缺签问题：提交缺页清单和录像索引，待承办负责人确定补正及移送口径后办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造签名补齐卷宗：找人描摹当事人签名，以假签名掩盖程序缺陷" }
      ]
    },

    /* --- C5 要素与资金配置（own：司法救助资金）--- */
    {
      id: 'court.C5.b', affair: 'clerical', line: 'court', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'court', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '司法救助资金台账，{amount}的救命钱卡在「证明困难」',
      body: '司法救助申请人{person}拿到胜诉判决却执行不到钱，重病等款救命。救助要「生活困难证明」——村委会开了、民政说要再核。{amount}的救助款{days}内要报审批。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟启动并联核查救助：按司法救助规则先收村委会证明与重病材料，审批与民政核查并行，依法申请紧急救助；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补齐证明后集中申报：协助{person}催办民政核查，完整材料一次报送，减少审批争议但延后到账；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报材料缺项请示：列明急病风险和已有证明，请承办负责人审定能否先行受理，未获审定前不擅发款；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意压住救助申请：为留住本年资金指标扣着材料不报，把救命款的延误推给申请人" }
      ]
    },

    /* --- C7 归档检查（own：裁判文书上网筛查）--- */
    {
      id: 'court.C7.e', affair: 'executive', line: 'court', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      line: 'court', source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '裁判文书上网筛查，{amount}份文书藏着当事人隐私信息',
      body: '文书上网前筛查：{amount}份文书里的身份证号、家庭住址没有隐名处理，还有一份的当事人是未成年人母亲。隐私泄露与公开透明的平衡，筛查意见要你签。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按公开规则分类隐名：逐份核对身份证、住址及涉未成年人信息，符合公开条件的隐名后发布，依法不公开的留明依据；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批发布合规文书：先发布已核验无隐私泄露的文书，问题文书退回补正，牺牲统一上线进度换取及时公开；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓问题文书发布：提交隐私清单与公开条件疑点，申请审管负责人复核后再上传；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放行未隐名文书：明知含身份证和住址仍直接上传，拿公开进度压过当事人隐私" }
      ]
    },

    /* --- D1 方案与部署（own：长期未结案件清积）--- */
    {
      id: 'court.D1.b', affair: 'clerical', line: 'court', phase: 1, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'court', source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '长期未结案件清积方案，{amount}件压了{cnt}个月以上',
      body: '长期未结案件台账：{amount}件超{cnt}个月未结，其中{amount}件卡在鉴定、{amount}件卡在送达。清积要定「一案一策」，审管办要你先定总口径——快结优先还是质量优先。',
      slots: { amount: { kind: 'count' }, cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分类清理长期未结案：按鉴定、送达和实体争议分别确定合法处理路径，确需延长的依法审批，避免用结案率压裁判" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中处理简单积案：依法适用速裁的先结，复杂案件保留审查周期，接受复杂件存量暂时不降" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交清积方案会审：将卡点与审限情况逐案上报审管部门，待统一口径后组织实施" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "绕过必要鉴定抢结案：明知关键事实未查清仍催办按现有材料判决，靠违法压缩程序提高结案率" }
      ]
    },

    /* --- D2 方案与部署（own：类案裁判尺度）--- */
    {
      id: 'court.D2.a', affair: 'supervisory', line: 'court', phase: 2, roles: ['D'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '同类案件「同院不同判」，{place}两份判决差出一倍',
      body: '{place}两起同类人身损害案，赔偿额度差出一倍——两份判决都在裁量空间内，当事人拿着两份判决书来问「为什么」。类案检索与裁判尺度统一方案要过审委会，材料等你签。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提交类案裁量规则会审：梳理两案事实与裁量依据，提出偏离参照须说明的机制，审定后公开并向当事人释明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行类案检索留痕：保持法定裁量空间，要求后续案件检索并解释差异，以个案理由换取统一额度的弹性" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报裁量争议待审议：汇总两案差异与当事人质疑，提交审委会研究，暂不发布新的裁量口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸裁判释明责任：让维稳人员压住当事人诉求，法院拒绝解释两份判决的差异" }
      ]
    },

    /* --- P6 处置问责（own：执行款挪用追责）--- */
    {
      id: 'court.P6.a', affair: 'executive', line: 'court', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      line: 'court', source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '执行款被挪{amount}周转，经办法官说「临时调度、已还上」',
      body: '审计发现执行专户{amount}被经办法官挪作个人周转{days}，钱已还回、利息也补了。其辩称「临时调度未谋利」。当事人毫不知情——司法公信的账，还上钱还不清。处理意见要你出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "移送挪用案款线索：按挪用案款定性移送：违纪线索报纪检监察、涉嫌犯罪的依法移送，当事人逐案告知并致歉，专户管理制度同步重构" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开追责与岗位调整：先将本人调离执行资金岗位并报告纪检监察，由有权机关定性，内部治理与案件查处分别推进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送挪用事实请示：封存流水、归还记录和本人说明，提交纪检监察审查，院内暂不自行确定处分" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "销改台账包庇同事：把个人挪用写成正常调度，用已还款的说法掩盖违纪违法" }
      ]
    },

    /* --- D5 处置（people：申请强制执行）--- */
    {
      id: 'court.D5.b', affair: 'supervisory', line: 'court', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'court', source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '赢了官司拿不到钱，{person}申请执行被告知「查无财产」',
      body: '{person}胜诉{days}后申请强制执行，网络查控反馈「被执行人名下无财产」。可他亲眼见对方开着新车住着新房——财产在亲属名下。{person}把判决书贴在了执行局门口。',
      slots: { person: { kind: 'person' }, days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核查隐匿财产线索：启动财产线索核查：接受{person}提供的线索逐条查证，对明显规避执行的依法采取限高、失信措施并约谈被执行人，进度书面反馈" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "督促自行申报财产：先依法责令被执行人申报并核实矛盾，拒报后采取法定措施，以较小调查成本换取履行机会" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审查是否终本：把查控结果与{person}的新线索一并报执行负责人，按法定条件审查，暂不认定执行不能" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借查控结果推掉执行：明知存在新车新房线索仍拒绝核查，只要求{person}撤下门口判决书" }
      ]
    },

    /* --- D6 处置问责（people：送达难）--- */
    {
      id: 'court.D6.a', affair: 'service', line: 'court', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'court', source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '被告「躲债」失联，开庭一拖再拖原告在窗口发火',
      body: '{person}起诉的借贷案，被告拒接电话、拒收邮件，开庭两次落空，原告在立案窗口发火：「他躲着我，法院也躲着我?」电子送达地址他签过确认书——送达路径其实没走完。',
      slots: { days: { kind: 'days' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "完成合法送达并推进开庭：核对已确认电子地址并送达留痕，电子方式无法完成的依法审查其他方式，向{person}说明时限" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "并行使用电子与邮寄送达：依法核验地址与收悉情况，普通送达穷尽后再申请公告，增加办理成本换取可靠送达" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审查送达路径：列明两次失败记录和确认书，提交承办负责人决定下一步方式，未经合法送达不开庭" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "逼迫原告撤诉省事：把被告躲避送达当作拒绝继续办案的借口，让原告撤诉后自行找人" }
      ]
    },

    /* --- M3 跨部门协调（people：腾退对抗）--- */
    {
      id: 'court.M3.b', affair: 'supervisory', line: 'court', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'people', urgency: 2, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '腾退现场对峙，被执行人扬言「同归于尽」还搬来了煤气罐',
      body: '{place}腾退执行现场：被执行人一家把煤气罐搬到屋顶，扬言同归于尽；申请执行人在楼下等了两年。公安到场布控，消防待命——强制执行还是暂缓谈判，现场意见指挥权在你。媒体已经拍到视频。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "暂停危险强执并化解危机：安全优先暂停强执：公安控制危险源、就地组织调解给出分期腾退方案，设最后期限并书面告知拒不停后果，全程录像留痕" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "撤离现场改限期履行：控制煤气罐后组织约谈与自愿腾退安排，逾期再依法执行，接受申请人等待时间增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报危险执行请示：维持公安消防警戒，向执行指挥负责人报告风险，待增援与方案审定后继续" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "撤走后压住执行申请：为避免承担现场责任不设后续期限，要求申请人别再催办" }
      ]
    },

    /* --- P3 审议部署（people：小额快审上会）--- */
    {
      id: 'court.P3.b', affair: 'deliberative', line: 'court', phase: 3, roles: ['P'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '小额诉讼快审机制上会，快是快了「一口气没处说」',
      body: '涉民生小额诉讼快审机制上会：一审终审、{days}内审结。效率的数据好看，可{person}等当事人反映「一口气没处说」——简易程序连上诉机会都没了。快审的边界要你定调。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实快审告知与程序救济：核验小额诉讼适用条件，充分释明一审终审及法定异议渠道，符合转程序条件的依法转换" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限范围试行快审：只对权利义务清楚且具备法定条件的案件开展试点，增加庭前释明与回访，牺牲覆盖率换取可接受度" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交快审边界审议：汇总当事人意见与适用争议，请业务会议研究，争议案件依法等待程序审查" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "省略释明抢快审指标：隐去终审后果强推小额程序，让当事人来不及行使异议权" }
      ]
    },

    /* --- M5 要素与资金配置（cross：拒执罪移送）--- */
    {
      id: 'court.M5.a', affair: 'supervisory', line: 'court', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '拒执罪移送卡在公安「立案难」，{amount}件卷宗积压',
      body: '{amount}件拒执罪线索移送公安，立案率不足两成——公安说「证据标准不一，法院收集的笔录我们认不了」。申请执行人在法院与公安之间来回跑。两法衔接的口子要你谈。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一拒执线索取证衔接：与公安、检察开证据标准对桌会：出台拒执案取证指引（法院按指引固证），未立案的逐件书面说明理由，抄送检察监督" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "逐件推动重点线索监督：要求公安书面说明不立案理由，先对证据充分的重点件商请检察监督，接受整体统一进度较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送衔接争议请示：将积压卷宗和证据标准差异报联席会议，保留移送记录，待形成口径再补证" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放弃补证推责公安：明知笔录有补正空间仍不处理，把申请人全部推到公安窗口" }
      ]
    },

    /* --- E2 方案与部署（cross：网络查控对接）--- */
    {
      id: 'court.E2.a', affair: 'executive', line: 'court', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      line: 'court', source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '网络查控系统反馈「无财产」，银行明细却对得上车贷',
      body: '网络查控反馈被执行人「无财产」，可原告提交的流水显示其每月还车贷——贷款银行不在查控覆盖范围。{days}内要扩大查控覆盖面，方案涉及与各家金融机构逐家对接。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "扩展合法查控覆盖：分级扩面：先接入已建对接的省级农商行与公积金、保险保单查控，逐家发对接函列时间表，未覆盖渠道用传统调查补位并告知当事人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "定向突破车贷个案：依法向贷款银行核查该案财产，暂不扩大全部系统接口，以局部成果换取较低改造成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报查控覆盖缺口：附车贷线索和未覆盖机构清单，申请上级支持，系统扩面待接口审定后开展" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒认当事人财产线索：仅凭系统无财产结论不核实银行流水，把漏查风险推给原告" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：发改案件评查）--- */
    {
      id: 'court.E5.a', affair: 'supervisory', line: 'court', phase: 5, roles: ['E'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级法院发改案件评查，{place}的两案「事实认定不清」',
      body: '上级法院年度评查：{place}两起被发回重审案件，结论都是「事实认定不清」——一起是鉴定没等结果先判，一起是关键证人未出庭。评查意见{days}内要回，写「瑕疵」还是「差错」，直接影响办案人年度等次。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实评查并纠正裁判差错：按评查规则如实认定：该定差错的定差错，两案重审由新组合议，差错原因形成类案警示通报全院，不因人而异" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分别认定两案责任：按关键事实影响和适用规则逐案判断，允许不同定性但均列整改，接受与统一从严处理不同的结果" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评查定性复核：如实附鉴定与证人缺失事实，申请评查组审定瑕疵或差错，院内暂不定年度等次" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇情减轻评查结论：因办案人家境困难隐去关键缺陷，把应认定的差错写成一般不足" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
