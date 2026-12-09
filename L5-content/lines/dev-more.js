/* ============================================================================
 * L5-content/lines/dev-more.js —— 条线「发改」补充模板（24 张）
 * ----------------------------------------------------------------------------
 * C 角色位 14 张：C1×3、C4×4、C5×4、C7×3
 * D 角色位 10 张：D1×2、D2×2、D4×2、D5×2、D6×2
 * 场景口径：项目立项备案、投资计划、概算调整、指标争取、规划编制、
 *           以工代赈、节能审查、价格监测、项目调度。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ======================= C1 动议酝酿（摸底、起草、汇总）======================= */
    {
      id: 'dev.C1.c', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '明年的项目盘子要往上报，各科室凑了十七个',
      body: '中央预算内投资的申报通知下来了，各科室报上来的项目凑了十七个，真正手续齐的不到一半。主任说先按「能落地」筛一遍，可砍掉哪一个，{dept}都得来问。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按可落地条件筛选申报项目：逐个项目过手续，缺什么、多久能补逐条列出，按能落地程度排出报批顺序，报班子会定；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分期申报成熟项目：先报手续完整项，能及时补齐的列下一批，接受首报规模较小；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交成熟度清单请班子定：如实列缺件与补办时间，待审定排序再报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "全报不合格项目甩给上级：明知手续不足仍不筛选，让上级承担退件解释" }
      ]
    },
    {
      id: 'dev.C1.d', affair: 'clerical', phase: 1, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「十五五」基本思路要报，先得把「十四五」的账摸清',
      body: '市里要基本思路，篇幅不长，可每个数都得站得住。{dept}报上来的完成情况里，有三项指标差得远，电话里说「能不能按预计完成写」。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清规划完成数再提新思路：把三项差得远的指标逐项核到项目，原因和补救办法写成清单，报数前再跟{dept}当面核一遍；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟实报差距并聚焦补短板：用真实数说明未完成原因，将新规划重点放在三项不足，接受成绩表述较少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定完成口径：附实际与预计差异，请统计负责人审查，不把预测当实绩；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "删掉落后指标美化总结：挑好看的数上报，把未完成任务换词掩盖" }
      ]
    },
    {
      id: 'dev.C1.e', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '以工代赈的项目储备，乡镇报上来的都是修路修渠',
      body: '政策要求「应用尽用」当地群众务工，报来的项目总投资{amount}，可多数是机械施工，用不了几个工。乡镇说「不修路修渠还能干啥」。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按人工环节设计真实务工方案：把能用人工的环节逐项拆出来，按工时折算用工量，指导乡镇把务工组织写进方案再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调整储备项目类型：优先报人工参与多的建设事项，机械项目留其他资金渠道，接受工程覆盖缩小；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交用工条件审查：列明机械占比和实际人工量，待负责人确定是否符合以工代赈要求；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按比例虚填务工人数：不组织实际用工，靠纸面台账骗政策资金" }
      ]
    },

    /* ======================= C4 审批执行（具体办结）======================= */
    {
      id: 'dev.C4.c', affair: 'clerical', phase: 4, roles: ['C'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: true },
      title: '企业来办项目备案，建设内容和执照对不上',
      body: '{org}的人带着材料来备案，建设内容写的是「年产若干」，可营业执照的经营范围里没有这一项。对方说执照正在变更，窗口排队要一个月，项目下个月就得开工。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清备案条件并依法补正：核对建设内容、产业规则与执照，仅要求有法定依据的变更材料，依法受理或一次告知；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟并行辅导变更与备案材料：先核完整建设信息，同步协助执照变更，适用合法承诺范围时受理，接受后续跟踪成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查经营范围疑点：提交执照与项目内容，请备案负责人确定法定补正依据；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "改写建设内容骗备案：把实际生产项目伪装成执照已有范围，违规完成备案" }
      ]
    },
    {
      id: 'dev.C4.d', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'tech',
      source: 'cross', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '节能审查报告退回两次，企业的电话一天三个',
      body: '报告里的能耗测算把辅助设备漏了，第三方机构说「按惯例不算」。补上就要重算，重算就可能过不了能耗门槛；不补，{dept}那边天天催着要批件。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补全辅助能耗并依法审查：让第三方把漏的辅助设备补进测算重报，同步向{dept}说明能耗门槛，指标缺口摸清再定批不批；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟推动设备节能改造后重报：不漏计能耗，通过工艺替换降低真实需求，接受企业新增改造费用；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回测算待补正：书面列明漏算设备与依据，待完整报告再提出审查意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "按漏算报告放行：明知辅助能耗遗漏仍报通过，把超门槛风险推给第三方" }
      ]
    },
    {
      id: 'dev.C4.e', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '项目库里的进度两个月没动，系统标了红灯',
      body: '中央预算内投资的项目要在库里按月报进度，{dept}的两个项目从八月起就没更新，系统里已经是红灯。打电话过去，对方说工地停了，「报了不好看」。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实停工并调整年度计划：下工地核实，按停工写实，原因、复工条件和时间一并上报，同步申请调整年度计划；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟单列停工项目与可续建项：如实报停工，优先协调可复工环节，其他部分申请顺延，接受年度完成率下降；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报停工原因请示：登记未更新月份与现场证据，请负责人审定计划调整后录入；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按计划虚填正常推进：不核停工现状，继续报好看的完成进度" }
      ]
    },
    {
      id: 'dev.C4.f', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '可研批复下周上会，投资估算被评审说高了',
      body: '专家评审意见里有一条：{amount}的估算，征地拆迁是按最高标准算的。编制单位说「宁可估高」，砍下去万一不够，后面还得调概算。批复文号已经排好，下周就要上会。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实际拆迁量重核估算：让编制单位按实际拆迁量重算，把评审意见和调整过程写进批复说明，上会时一并讲清；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用经核实的分情景估算：以实际量为基础列合法预备费与价格风险，接受区间而非单一保守总价；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓可研批复上会：将评审异议和待补估算交负责人，重算完成再报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "忽视评审先批高估数：明知征拆量虚高仍通过批复，为项目提前占资金" }
      ]
    },

    /* ======================= C5 要素与资金配置（报账、核拨）======================= */
    {
      id: 'dev.C5.c', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '以工代赈的劳务报酬，台账算下来不到三成',
      body: '政策要求劳务报酬占中央资金的比例不低于三成，{dept}报来的台账算下来只有一成八。对方说「工资照发了，就是没单独记账」，现在要补，就得重新造表。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐笔核劳务报酬并补真实用工：把发放凭证、签收单和用工记录逐笔对上台账，差的从后续工程量里补足，补不动就调减额度；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调整后续施工方式：核清已发工资，以合法人工环节补足政策比例，接受进度与机械效率下降；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交比例不足处理请示：报真实凭证与缺口，申请上级决定调减额度或整改期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按三成改造假台账：把未实际发放的工资写成已领，虚报劳务比例" }
      ]
    },
    {
      id: 'dev.C5.d', affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '钱下来了，项目单位报的账户和批复的不一致',
      body: '{amount}的中央资金已经下了文，拨款单上的开户行和批复里写的不一样。项目单位说原来的账户销了，新账户是基本户，「钱打旧账户要退回来」。财务让发改出个确认。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核验账户变更后依法拨款：让他们出书面说明并附开户资料，按程序办变更后再拨，拨前跟财政把账户信息核一遍；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批拨付已核实资金：账户未变更部分正常办理，争议款待合法新户审核，接受到账分次完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟暂缓拨款提交变更审核：附销户与新户资料，待财政及审批部门确认后支付；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "私改拨款账号掩盖变更：跳过审核直接把资金打向未经确认的新账户" }
      ]
    },
    {
      id: 'dev.C5.e', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '涉企收费清单要更新，两家报上来的依据是内部文件',
      body: '清单每年更新一次，这次{dept}报来两项收费，依据一份是五年前的批复，一份是「内部文件」不给看。清单要挂网公示，公示出去就是要被问的。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核查收费依据并清理无依据项：把两项收费的依据原件调出来逐条核，没有公开依据的从清单里撤下，撤不掉的写清理由报上级；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批发布已核清收费：有公开有效依据的先公示，疑点项暂不列入待复核，接受清单分次更新；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查内部文件效力：提交两项原件与公开情况，请价格或法制负责人核定是否可收费；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "沿用旧清单掩盖无依据收费：不核新依据就发布，让企业继续承担不合法项目" }
      ]
    },
    {
      id: 'dev.C5.f', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '专项债的额度只下来一半，六个项目要砍',
      body: '报了六个项目，额度只够三个。财政那边让发改先拿方案，{dept}的项目前期都花了钱，谁被砍谁不服。领导只说「按成熟度排」。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按成熟度与收益条件分配额度：按手续完备、开工条件、收益覆盖逐项打分排序，方案报班子会定，砍下来的转下年度储备；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中支持续建可见收益项目：在符合专项债要求内先保障已具备实施条件的续建，其他项目延后，接受新项目减少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交六项目排序会审：附手续、开工与收益测算，待班子和财政审定后定名单；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把排序责任全推财政：不按要求核成熟度，只等别人删项目后认账" }
      ]
    },

    /* ======================= C7 结果回写（台账、数据、总结）======================= */
    {
      id: 'dev.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '重点项目月报要交，工地上两个月没动静',
      body: '{project}的形象进度这一栏，上个月填的是「正常推进」。实际情况是主体停了，施工队在等材料款。表今天下班前要汇总报市里。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按实停工报送并提出协调事项：到工地核实，按实际停工填报，原因、复工时间和要协调的事一并报市里；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列已完工程与停工待复工：只报核实完成量，先协调可支付材料款与可施工段，接受总体仍标停工；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送停工风险请示：附现场照片与欠款情况，请分管审定协调路径后更新月报；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照旧进度虚推一格：把停工写成按月增长，伪造重点项目成绩" }
      ]
    },
    {
      id: 'dev.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '中期评估要交，二十三项指标一半完不成',
      body: '规划里的指标，能按期完成的一半多点。{dept}把材料写成了「总体符合预期」，可附表里的数对不上。评估报告要报本级民大常委会。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟据实评估并提出指标调整建议：没完成的指标逐项核到数据和项目，原因和调整建议写进报告，附表明细一并送审；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留目标另列完成区间：不改历史目标，按实际数说明差距与修复顺序，接受完成率下降；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交未完指标复核：附数据与项目依据，待有权机关审查合法调整后更新报告；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改口径抬完成率：用新分母或删指标掩盖原计划未完成" }
      ]
    },
    {
      id: 'dev.C7.e', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '价格监测的采价点关门了，日报还得报',
      body: '菜市场的采价点这周装修，摊主都搬到马路对面去了。日报每天上午十点前要报，缺一天就是断档，{days}内补不齐还得书面说明原因。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟变更采价点并采集当天实价：到对面摊位重新定点采价，变更情况一并报备，当天数据不断档；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用临时替代点采价：按监测规则在对面摊位采样并单列点位变更，接受与原点价格不完全可比；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认采价点变更：说明装修停用与可选点位，待主管负责人审定后入正式序列；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "复制昨日价格假报采样：没有实地采价却继续填当天已采数据" }
      ]
    },

    /* ======================= D1 动议酝酿（分管：报什么、编什么）======================= */
    {
      id: 'dev.D1.c', affair: 'clerical', phase: 1, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '明年的项目库报上来，一半是打捆的',
      body: '科室汇总的项目库里，打捆的占了一半，{project}这种一个包里塞着七八个村的工程。真往上争，拆不开、审不过；不报，明年的盘子就这么多。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拆分单体项目核条件入库：打捆的拆到单体逐项审，手续齐的先入库，不齐的列前期推进清单，按月调度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "申报可独立实施单体：成熟村工程先入库，其余保留储备，接受首批数量与投资缩小" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交打捆项目拆分审查：附各单体手续与实施关系，待负责人审定符合申报条件的组合" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拼包凑规模骗申报：明知拆不开审不过仍虚称成熟项目，争钱后再处理条件" }
      ]
    },
    {
      id: 'dev.D1.d', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '专项规划是自己编还是委托第三方',
      body: '{amount}的编制费，委托出去省事，可内容都攥在第三方手里，改一句话要等一周。自己编，科室就两个人，手上还压着一堆报表。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "自主定框架并分项委托分析：自己搭框架定思路，数据分析和图表委托出去，成果和数据留在科室，逐章自己把关" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "整体委托并驻点共编：依法采购全案服务但要求源数据归机关、逐章会审，以采购支出换取科室人手" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交编制模式预算审议：比较自编、分包与整体委托的成本权限，待班子审定后采购" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭厚度验收外包成果：不核数据与政策内容，把粗制规划当合格付款" }
      ]
    },

    /* ======================= D2 审批执行（分管：卡口上签字）======================= */
    {
      id: 'dev.D2.c', affair: 'clerical', phase: 2, roles: ['D'], size: 0.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '备案该即办，窗口把人推到你这里',
      body: '{org}来办备案，窗口说材料不全不能受理，企业说同一个园区别人上周就办下来了。人坐在你办公室不走，说「今天不给个说法就往上反映」。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清缺件并统一依法受理：当场把缺件列清，能承诺补正的先受理并明确时限，办不了的把依据和路径讲明白" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开设集中补正辅导：暂不受理法定要件缺失部分，组织企业一次补齐，接受现场辅导成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交备案差异法制审查：附园区同类办件与材料清单，等待统一合法口径后书面答复" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "打招呼绕过缺件放行：不核是否可容缺就要求窗口出备案，违规推动开办" }
      ]
    },
    {
      id: 'dev.D2.d', affair: 'deliberative', phase: 2, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: true },
      title: '概算调整的报告压在你这里，超了{amount}',
      body: '项目超概算{amount}，原因是钢材涨价加设计变更，可变更程序当时没走。现在要调概算，等于让程序倒着补。项目单位说停工一天亏一天，等着签字的人都在门外。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核查变更责任再依法调概算：如实记录未走程序事实，依法审查可否调整，不能以补手续代替查责与必要审批" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开合法未变更施工与争议工程：符合原批复的部分正常推进，超范围部分待审，接受局部停工成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交违规变更审查：附原图、涨价依据与实施记录，待原审批部门审定调概算" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "跳过审查签调增让违规工程续建：未经变更审查就批准新投资，靠事后补手续掩盖越权" }
      ]
    },

    /* ======================= D4 审批执行（分管：分工与现场）======================= */
    {
      id: 'dev.D4.c', affair: 'clerical', phase: 4, roles: ['D'], size: 0.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '项目稽查要下工地，科里没人愿意去',
      body: '市里要来稽查{project}，要提前看现场、对台账。科里两个人，一个说在赶报表，一个说车派不出来。真去了，工地上那些事谁都清楚，看了就得写。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "到现场核账并列整改清单：自己带队下工地，对照台账拉问题清单，能当场定的当场定，定不了的报分管领导" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中核查高风险节点：先核资金和停工疑点，其余按后续稽查补查，以覆盖范围换取有限人手可完成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报稽查人手与现场安排：如实提交准备缺口，申请调车与协调人员后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用自报照片替代稽查：明知现场问题仍只收项目单位图片，逃避记录责任" }
      ]
    },
    {
      id: 'dev.D4.d', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '一份批复要过三个科室的章，谁也不肯先签',
      body: '项目批复的会签单转了一圈，规划科说「先看用地」，投资科说「先看资金」，产业科说「等前两家」。文件在你桌上放了{days}，项目单位天天来问。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确会签节点并协调实质意见：规定各科室审查范围和期限，法定必需意见不得以沉默代替，超期报分管协调" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "并行会签缩短周期：三科同时审查各自事项，冲突项集中会商，接受协调工作增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请处理会签僵局：附各科意见缺失与办理时长，待分管明确分工后续办" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "代签其他科室审批：未经授权替三科签字，制造已审查记录" }
      ]
    },

    /* ======================= D5 要素与资金（分管：钱怎么分）======================= */
    {
      id: 'dev.D5.c', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '前期费只有{amount}，三个项目都要做可研',
      body: '三个项目都想进明年的盘子，一份可研要几万，前期费加起来只够做一份半。谁先做谁就占了先手，两个乡镇已经来问过两回。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按成熟度分配前期经费：按成熟度排，先做最可能落地的可研，其余做简本，方案报班子会定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中完成一份成熟可研：其余先做合法基础论证作储备，接受两乡镇申报时间延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交前期费分配会审：列明三项目成熟度与编制成本，待班子决定先后次序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "逼乡镇违规垫资：不给合法资金安排就要求先花钱做可研，承诺以后补偿占预算" }
      ]
    },
    {
      id: 'dev.D5.d', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { corrupt: true },
      title: '以奖代补的{amount}，两个乡镇都来打过招呼',
      body: '这笔钱给项目推进快的乡镇，评分还没出来，两个乡镇的负责人都找过你。一个说「我们去年垫的钱还没报」，一个说「领导也关心这个项目」。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依评分办法核分公开报审：按评分办法逐项算分，结果报班子会定，过程留痕，打招呼一律不认" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按合法规则分期兑现奖励：先兑现证据齐的应得项目，争议项复核后支付，接受资金发放分批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评分争议审查：附原始进度与两乡镇诉求，待班子审定得分后定补助" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "调高关系户配合分：把打招呼变成评分优势，徇私分配奖补" }
      ]
    },

    /* ======================= D6 结果回写（分管：考核与总结）======================= */
    {
      id: 'dev.D6.b', affair: 'clerical', phase: 6, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '高质量发展考核掉了一位，说明材料要得急',
      body: '发改牵头的两项拖了后腿：固定资产投资增速和民间投资占比。市里的通报已经出了，县里要一份说明，{days}内报。领导说「别光解释，要有措施」。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实数据定位考核差距：把掉位原因拆到项目和数上，措施写成能考核、有责任人的动作，报领导审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中改善可控项目进度：保留统计口径，优先解在建项目卡点，民间投资结构改善分期推进，接受短期排名不变" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请复核统计与改进方案：附项目台账和官方数据，等待上级核定异常项后正式答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "换口径重算有利排名：不披露调整依据，用挑选统计范围掩盖掉位" }
      ]
    },
    {
      id: 'dev.D6.c', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '科室的年度总结，功劳都写在自己名下',
      body: '总结报上来，{project}的成绩全归了牵头的那个人，配合的两个科室一个字没提。那两家来找你，说「以后这种事别叫我们」。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按真实分工记录各方贡献：把分工和贡献写清，牵头和配合都挂上名，会上一并说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用联合成果表述：如实列关键责任与协同环节，突出组织成果，接受个人亮点淡化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交贡献争议核查：收集分工与完成记录，待负责人审定总结署名" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抹掉协作科室成果：明知两科承担实务仍把功劳全写给牵头人" }
      ]
    },

    /* ---- 补池 2026-11-14：people（原 2 张撑不起月度民生配额轮换）---- */
    {
      id: 'dev.P6.d', affair: 'service', phase: 6, roles: ['P'], size: 1, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '供水管网改造停了两个月，居民把指挥部的门堵了',
      body: '{place}老工业区供水管网改造停了两个月，{count}户吃水靠消防车送。施工方说变更签证没批，监理说计量有争议，{dept}的复函还在走文。居民代表下午要来，这已经是第二次堵门。',
      slots: { place: { kind: 'place' }, count: { kind: 'count' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保障应急供水并限期解决争议：先恢复应急供水并公告时限，把签证、计量争议拉单列表，一周内逐项销号，责任单位签字背书" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "恢复临时供水并依法调解合同：先保障居民吃水，签证计量由专业核量和合同渠道处理，接受复工需待合法结论" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交停工争议联合审议：附居民用水风险与合同资料，待有权部门定变更及付款安排，持续应急送水" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "守门拒绝解决供水：把公安布控当成整改，工程和居民缺水无人处理" }
      ]
    },
    {
      id: 'dev.M5.d', affair: 'deliberative', phase: 5, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '加装电梯的两封联名信，都递到了你桌上',
      body: '{place}老旧小区加装电梯试点，高层住户说老人下楼难等不起，低层六户联名反对，说挡光又贬值。专项补贴{money}怎么分摊到户，方案{days}内要报。',
      slots: { place: { kind: 'place' }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法协商补贴与采光保障：按当地规则审查同意条件与权益影响，听取异议并完善补偿，条件具备后公示施工" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小到同意条件齐备楼栋试点：补贴按规范较低档执行，争议楼栋暂不纳入，接受覆盖范围减少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓争议楼栋报审：提交两方意见和采光测算，等待合法协商及评审，不自行代定补偿" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按闹事压力反复改方案：不核合法权益和评审条件，只给施压者开特殊补贴" }
      ]
    }

  ], 'dev');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
