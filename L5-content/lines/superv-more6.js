/* ============================================================================
 * L5-content/lines/superv-more6.js —— 监察院线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'superv'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 架构口径：监察院与纪委合署办公、不设党组；文书用「×纪〔年〕n号」。
 * 本线味道：谈话室的灯不亮也不暗——线索在手里，是把尺子也是把刀。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：问题线索分办台账）--- */
    {
      id: 'superv.C1.e', affair: 'service', line: 'superv', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '问题线索分办台账，{amount}件线索里三件「无实质内容」',
      body: '季度线索分办台账：{amount}件线索里三件只有一句「该干部有问题」，无时间无事项。按规程可作了结，但其中一件的措辞与三年前一起已结案件雷同——是重复举报还是有人故意试探?分办意见要你出。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按可查性逐件提出线索处置意见：核对重复举报与原案是否存在新事实，无实质内容的按规程审查了结，保留来源和比对记录；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟暂存缺内容线索并定期复核：依法登记三件为待补内容，留出补充线索窗口，不把无法核查事项计为已查实；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交无实质内容线索审核：附原信和同案比对结果，报主管按规程决定了结或暂存；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "销毁无内容举报清理台账：没内容的都烧掉，台账干净点好" }
      ]
    },

    /* --- C4 审批执行（own：谈话函询了结）--- */
    {
      id: 'superv.C4.e', affair: 'clerical', line: 'superv', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '谈话函询了结材料，{person}的说明「与组织掌握的一致」',
      body: '{person}的函询说明回得很快，结论栏拟写「与组织掌握的情况一致」——可核对台账，组织掌握的到底是哪几件，说明里没对应清楚。了结材料要你审，签了就是背书。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退回函询说明逐项补正：退回补正：说明须逐条对应组织掌握的线索事项，「一致」要有比对清单支撑，材料齐了再走了结程序；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟由经办补齐比对清单：利用已有掌握材料核对说明，能确认的一并列清，未对应事项另补问后再审核；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交函询了结材料复审：列明无法对应的事项，暂缓了结，报承办负责人核实依据；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "跳过核实签认函询情况一致：写一致就一致了，多问显得不信任干部" }
      ]
    },

    /* --- C5 要素与资金配置（own：留置场所保障）--- */
    {
      id: 'superv.C5.b', affair: 'executive', line: 'superv', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '留置场所保障经费，{amount}的安全设备「报修了一个季度」',
      body: '留置场所安全设备巡检：监控三处盲区、门禁磁力锁一组失灵，报修单挂了一个季度没修。{amount}的维修预算卡在「等集中采购」。场所安全无小事，经费单子推给你签。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟申请合法急修并补齐临时安全措施：按适用采购制度报急修，监控盲区及失灵门禁落实合规补位，不能满足安全要求的区域暂停使用；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟修复门禁和监控盲区：依法审批必需安全设备，其他非紧急采购并入集中批次，降低即时开支；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交场所安全设备急修审核：附故障、风险与报价，申请财务和主管明确采购路径，未修前落实安全控制；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借流程等待放任场所安全风险：采购流程不能破例，等等吧——反正一直没出事" }
      ]
    },

    /* --- C7 归档检查（own：案件质量评查整改）--- */
    {
      id: 'superv.C7.e', affair: 'supervisory', line: 'superv', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '案件质量评查，{amount}份卷宗的「措施使用审批」后补了',
      body: '案件质量评查：{amount}份卷宗的措施使用审批表日期与实际采取措施日期不符——审批在后补。评查通报怎么写，写重了打击办案积极性，写轻了下次还敢。意见要你出。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟如实通报审批倒置并调查责任：逐件审查措施合法性和证据效力，按事实移送违法线索，紧急审批流程按法定权限完善；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核查高风险措施再完善流程：全部问题如实通报，先审可能侵害权利和违法取证的案件，其余分批倒查，不擅自下放审批权；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交审批日期异常法制复核：保全原始审批与实施记录，报审理及监督部门依法评价和处置；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去补审批事实掩盖程序违法：都查清楚了没冤枉人，日期的事别写进通报" }
      ]
    },

    /* --- D1 方案与部署（own：线索排查会议计划）--- */
    {
      id: 'superv.D1.a', affair: 'deliberative', line: 'superv', phase: 1, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '线索排查会议计划，{place}的件「拖到了处置时限红线」',
      body: '线索排查会议计划排期：{place}集中交来的{amount}件线索按规程{days}内要有处置意见——现在离红线只剩一周，承办室还有两件没动。计划要你排：是合并开会快处理，还是分批严格走程序?',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按紧迫程度分批逐件审议：优先处理将到期线索，每件依法审核，确有逾期如实说明责任，不为台账赶工省程序" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "合并会议逐件独立审议：合并两场会快议，但每件独立表决独立留痕" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交到期线索排期申请：附缺失材料及承办进度，请主管审定加急安排和法定期限处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "倒签处置日期掩盖线索超期：到期了集体补签个日期，台账上过得去就行" }
      ]
    },

    /* --- D6 处置问责（own：主动投案处置）--- */
    {
      id: 'superv.D6.a', affair: 'executive', line: 'superv', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '{person}主动投案，交代到一半开始「挤牙膏」',
      body: '{person}主动投案交代了部分问题，但关键一笔避而不谈——投案是「自首情节」还是「避重就轻的策略」?宽严的尺子要你拿：宽了挫伤办案严肃性，严了堵了后面人的投案路。',
      slots: { days: { kind: 'days' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法分开评价投案与如实供述：核实投案、供述范围及后续配合事实，依适用规定审查从宽情节，不预先承诺自首认定和量刑幅度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排合法补充供述机会：如实告知政策和权利，给出适当补充核实时间，最终情节认定仍依事实和法定条件" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交投案情节审查：完整记录主动到案及回避事项，报审理部门依法认定从宽因素" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "滥用调查措施报复不配合：挤牙膏就查牙膏，把人往死里查，谁让他来投案" }
      ]
    },

    /* --- M6 处置问责（own：审理意见分歧）--- */
    {
      id: 'superv.M6.b', affair: 'deliberative', line: 'superv', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '案件审理意见分歧，审查室与审理室「一个要严一个要宽」',
      body: '{person}案的定性，审查室主张按情节较重处分，审理室认为证据只能支撑较轻档——两室意见都写进了报告。按规程分歧要上会，可上会前分管领导暗示「倾向性意见先统一」。分歧处理要你定。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保留两室分歧依法上会审议：分歧原样上会：两室意见并列呈现、各自陈述依据，按证据支撑度表决并记录反对意见——倾向性意见的暗示如实记录在案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "退回补证后再提交审议：先退回补充证据再上会，缺证据的档位不上会表决" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交审理分歧程序审核：并列两室证据和定性理由，请会议按权限研究，不以倾向性口头意见代替决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "迎合领导倾向篡改案情材料：领导定了调，材料往那个方向改改就行" }
      ]
    },

    /* --- D5 处置（people：举报人要反馈）--- */
    {
      id: 'superv.D5.b', affair: 'supervisory', line: 'superv', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'people', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '{person}实名举报三个月，来信问「查了吗」还是「没用我的名字查」',
      body: '{person}实名举报{place}一名干部收受红包，{days}后收到的回复只有「已按程序办理」。他第二次来信：要么告诉我查的结果，要么告诉我你们是不是用了我的名字去「核对」——实名举报人被反查的先例不是没有。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法反馈举报结果并保护身份：当面反馈+保护双落实：按规程向{person}通报办理结果（涉密部分适度告知），举报人身份信息专人专档隔离管理，泄密倒查承诺书面化" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "当面反馈并核查保密环节：在合法范围告知办理情况，身份资料隔离管理，保密制度完善另列计划" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交实名举报反馈审查：核清可告知内容和身份泄露疑点，按程序答复并移交涉嫌泄密线索" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "向被举报单位泄露实名信件：把举报信复印一份发被举报单位核实——顺便看看谁在捣乱" }
      ]
    },

    /* --- D4 审批执行（people：打击报复举报人）--- */
    {
      id: 'superv.D4.a', affair: 'deliberative', line: 'superv', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'people', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '{person}举报后被调岗降薪，「巧了」还是报复?',
      body: '{person}实名举报{days}后，被单位以「机构调整」为由调离原岗、绩效降档——时间线太巧。{person}投诉打击报复，单位拿出「集体决策」记录。是巧合还是报复，核查方案要你定。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法并行核查举报与报复线索：追查调岗降薪动议、依据及关联关系，查实报复则按权限处理并协调恢复合法权益" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核查调岗决策依据再调查关联：先固定人事和薪酬记录，视证据继续调查关联人员，原举报案件独立推进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交打击报复线索审查：保全时间线和集体决策记录，交主管依法核查，不以程序齐全直接排除报复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用机构调整借口拒查举报报复：机构调整的事谁说得清，让{person}适应新岗位" }
      ]
    },

    /* --- M3 跨部门协调（people：村干部问题对接）--- */
    {
      id: 'superv.M3.b', affair: 'service', line: 'superv', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      line: 'superv', source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '村民反映村干部吃拿卡要，镇纪委说「人手不够查不动」',
      body: '{place}多名村民联名反映村干部在低保申报中吃拿卡要，镇纪委收件两个月未动——「人手不够」。按管辖村级问题归镇纪委，{dept}直查要「提级办理」程序。村民已经{amount}人签字要去上访。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' }, dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法申请提级办理并跟踪反馈：启动提级办理：{dept}直查并指定专人，镇纪委配合取证，低保名单与收款记录一并调取，{days}内给村民阶段性反馈并公示渠道" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "督办镇纪委并派员指导：督办镇纪委限期查结，{dept}派员指导，进度每周报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审查管辖与办理进度：完整报送村民联名和拖延情况，请主管决定提级或督办，依法反馈阶段情况" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "等涉事镇表态才决定是否核查：村干部是镇里的人，先问问镇里的意见再动" }
      ]
    },

    /* --- P2 审议部署（people：小官巨贪定处置）--- */
    {
      id: 'superv.P2.a', affair: 'deliberative', line: 'superv', phase: 2, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      line: 'superv', source: 'people', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '「小官巨贪」线索上会，{amount}的涉案金额在基会引起了安静',
      body: '排查发现{place}一名股级干部涉案金额{amount}——职位小、数字大。会上两种意见：快查快办回应民愤，还是先深挖「上面有没有人」?深挖会拖时间，村民那边的舆情已经起来了。处置基调要你定。',
      /* 2026-11-25 金额修复：涉案金额是巨额语义，不能因 cluster=office_affairs 被压成零星小额（几万块）；
       * 显式 base:'govInvest' 走项目投资档（县千万级/市亿级/省十亿级），符合「小官巨贪」。 */
      slots: { place: { kind: 'place' }, amount: { kind: 'money', base: 'govInvest' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法查本案并核关联网络：依证据按权限立案和采取措施，关联线索另登记核查，依法保密及公开，不无限期调查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "查本案再分案核关联：已掌握事实依法办理，其他线索明确承办与期限，减少同步调查规模" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交重大线索处置方案审议：将涉案证据、关联风险及合法措施报集体研究，获批准后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "顾及内部面子压下巨额贪腐线索：股级干部动他等于打自己的脸，先压着缓一缓" }
      ]
    },

    /* --- M5 要素与资金配置（cross：审计线索双向反馈）--- */
    {
      id: 'superv.M5.a', affair: 'executive', line: 'superv', phase: 5, roles: ['M'], size: 1.5, cluster: 'statistics',
      line: 'superv', source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '审计移送的{amount}件线索，反馈栏全是「已收悉」',
      body: '审计机关移送问题线索{amount}件，按双向反馈机制应通报查处结果——我们的反馈栏清一色「已收悉、办理中」。审计局长在联席会上直接问：「你们查了吗?」机制空转的名声落在两家头上，要你拿修复方案。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "逐件补足合法反馈并完善时限规则：逐件补反馈并定「双向反馈时限+格式」新规：查结的报结果、在办的报阶段与预计时限，无法成案的书面说明理由，联席会上当面致歉" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批反馈查结与在办情况：先反馈已结结果和在办阶段，涉及秘密的按规则限制内容，机制会签另行推进" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交审计线索反馈口径会商：将各件状态、可告知范围及超期原因交联席审定，不以保密为由全部拒绝" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借机关地位拒绝依法反馈移送线索：反馈什么内容凭什么告诉他，纪律机关不是审计的下级" }
      ]
    },

    /* --- E2 方案与部署（cross：监察与检察建议重复督办）--- */
    {
      id: 'superv.E2.a', affair: 'executive', line: 'superv', phase: 2, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '同一案发单位，监察建议与检察建议「两张皮」',
      body: '{place}某系统窝案后，{dept}发了监察建议书、检察院发了检察建议书——整改要求交叉、时限不一，案发单位做了两套整改台账应付。案发领域「一人感冒两家开药」，用药还不一样。协作口径要你出。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "会商建议协同并依法互认证据：与检察会签「建议协同」口径：同类问题联合制发或互认整改证据，整改台账一表双栏归口，督办同步开展，避免重复折腾基层" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "合并个案整改清单分别确认：整合重叠事项和验收证据，各机关保留法定职权与结论，降低重复报送负担" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交双建议整改协作会审：列明交叉项、时限和法定职责，由监察检察协商统一衔接" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "追求数量政绩放任建议重复空转：建议书越多越显得我们都在干活，保持现状" }
      ]
    },

    /* --- E3 方案与部署（bureau：上级案件质量抽查）--- */
    {
      id: 'superv.E3.a', affair: 'supervisory', line: 'superv', phase: 3, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      line: 'superv', source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级案件质量抽查，{place}一案的安全预案「纸面演练」被抓了现行',
      body: '上级对{place}留置案件质量抽查：安全预案演练记录齐全，抽查现场提问看护人员「火警处置流程」，两人答不出——记录是补的。抽查组要求书面说明，{days}内交，写「疏忽」还是「惯常做法」?',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实报告虚假演练并落实培训追责：如实写明演练流于形式，全员重训并考核上岗，安全责任倒查到管理岗，说明附整改时限——安全问题上没有「给面子」三个字" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展真实演练先补关键能力：按安全规范重训并考核，旧记录造假另由监督部门核查，不用新演练抹去既有问题" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交演练真实性核查说明：保留原记录和现场问答，如实报上级审查整改措施与责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报已演练掩盖留置安全缺陷：抽查组都走了，说明写「演练已按计划完成」" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
