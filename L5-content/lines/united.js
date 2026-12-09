/* ============================================================================
 * L5-content/lines/united.js —— 条线「统一战线工作部」（委员会工作部门，核心档）
 * ----------------------------------------------------------------------------
 * 依据 P0318：社会各界代表人士队伍建设与政治安排、非公有制经济人士统战工作、
 *   民族与宗教事务、海外侨民联谊与出境人士统战、新的社会阶层人士联络联谊；
 *   主办典型——社会各界人士与代表人士安排、民营企业座谈会与纾困、
 *   民族宗教问题处置、海外侨资引进与联谊、新的社会阶层人士引导。
 *
 * 本线的味道：不审批、不执法，全靠「交朋友、搭台子、递话」。
 *   ① 手上没有硬权力，只有面子和名单——请得动谁、安排得下谁
 *   ② 事都软，责任却硬：民族宗教一出就是政治问题
 *   ③ 企业家、侨商、社会各界人士都客气，客气里带着要东西
 *
 * 8 张：C 3 / D 2 / M 2 / E 1。口径：模板不写数值，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'united',
    name: '统一战线工作部',
    tier: '核心',
    depts: ['统一战线工作部', '统战部'],
    clusters: ['office_affairs', 'culture', 'commerce_soe'],
    note: '统战口：社会各界人士安排、民营经济纾困、民族宗教事务、侨务联谊、新的社会阶层；以联络协调与政治安排为主，不代替执法与审批'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：名单要重新摸一遍）--- */
    {
      id: 'united.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社会各界代表人士名单，得重新摸一遍',
      body: '上级要一份社会各界代表人士名单，要求分领域、分层次、有培养方向。现有的名单还是几年前报的，有的人调走了，有的联系不上。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按界别更新人选与培养意向：按界别逐个单位核，调走的、失联的注清楚，补上新的代表人物和培养意向；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟更新现有可联系名单：核实职务与联系方式，新增领域分批摸底，未联系者注明状态；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交名单缺项补充审核：如实报调离、失联及缺少界别，请主管审定补摸和报送安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭私交填熟人冒充代表名单：凭印象把几个熟人的名字填上" }
      ]
    },

    /* --- C4 审批执行（科员：企业找上门的第一道口）--- */
    {
      id: 'united.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '企业家找上门，说检查来得太勤',
      body: '一家民营企业的负责人找到部里，说这个月被不同部门查了几轮，每次都要停下生产线。他说不是不配合，是真扛不住，问能不能帮着说句话。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核查重复检查推动依法协调：把检查记录调出来核，属重复检查的按涉企检查规范反映给主管单位，诉求记进台账；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按程序转办并跟踪企业回访：先记录下来，报分管后按程序转有关部门，一个月内回访；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记诉求提请涉企检查审查：附检查次数和停产影响，交主管依法核查并告知办理渠道；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "私下承诺替企业免除检查：答应帮着打招呼，让企业以后有事直接找你" }
      ]
    },

    /* --- C5 要素与资金配置（科员：项目材料在手上转）--- */
    {
      id: 'united.C5.a', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '侨资项目材料，转一圈多几条意见',
      body: '一个侨资项目要落地，侨商那边催着签约，招商部门要改投资额，国土那边说选址还得再核。材料在你手上转了几圈，每圈都多几条意见。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟会商项目分歧明确合法版本：把各家意见整理成对照表，标出分歧点，报分管开一次碰头会一次说清；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分项推进已一致材料：投资额、选址未定部分单列待审，其余确认事项先整理，避免强凑签约条件；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交项目意见对照表审查：标出各部门权限和分歧，请主管审定协调与报送安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按催促大小改稿忽略项目条件：谁催得急按谁的意见改，先把材料送出去" }
      ]
    },

    /* --- D2 前置把关（分管副职：座谈会议题怎么定）--- */
    {
      id: 'united.D2.a', affair: 'service', phase: 2, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民企座谈会前摸底，问题还是那几条',
      body: '座谈会前摸底，企业提的问题集中在融资、用工和检查频次上，有几条是往年提过、一直没解决的。会上要是照本宣科，企业下次就不来了。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "答复多年未解诉求并交办：把往年提过未解决的筛出来，逐条标办理进展，会上先答这几条，其余现场交办" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分主题座谈限期反馈：由对口部门现场答复，未能解决事项列出合法办理期限及责任人，避免空承诺" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交座谈事项及职责审议：将融资、用工和检查问题送主管及有关部门会商，确定答复口径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "邀关系企业营造满意场面：只请几家关系好的企业，把会开得热闹点" }
      ]
    },

    /* --- D6 监督问责（分管副职：宗教场所那根红线）--- */
    {
      id: 'united.D6.a', affair: 'executive', phase: 6, roles: ['D'], size: 1.5, cluster: 'culture',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '宗教场所活动超范围，有人反映上来',
      body: '有人反映一处宗教场所办了超出范围的活动，还收了捐赠。场所负责人说是信众自发，街道说不知情。上级要{days}内报处置意见。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核查活动范围和捐赠事实：会同宗教事务部门现场核查，按条例定性，该纠正的限期纠正，涉违法的移送，一并报" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分线核查活动与财务：由有权部门依法审查，先纠正已明确的违法事项，争议部分另复核，不干预合法活动" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交活动定性审查：保全事实与本人说明，报宗教事务部门依法判断并按期限报告" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "指使街道未经程序驱散人员：让街道直接把人清走，别闹大，事后补个说明" }
      ]
    },

    /* --- M3 决策拍板（正职：界别之间的名额平衡）--- */
    {
      id: 'united.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社会各界人士安排名额，几个界别都不满意',
      body: '换届要安排社会各界人士进班子，名额有限，几个界别都递了人选。教育界说有代表性，医卫界说基层贡献大，工商联说企业家不能少。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按结构和人选条件提出安排方案：按结构要求和界别人数、人选条件排一遍，理由写清报上级，同时逐界别沟通" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "定结构再公开界别推荐：在政策范围内明确结构比例，各界别依条件推荐后统一考察，减少直接分配人选" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交界别人选集体审议：附代表性和任职条件比较，按干部安排程序研究并逐界别说明" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按说情人数分配政治安排名额：谁找的人多给谁，剩下的下次再说" }
      ]
    },

    /* --- M5 要素与资金配置（正职：纾困资金给谁）--- */
    {
      id: 'united.M5.a', affair: 'service', phase: 5, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '纾困资金给谁，几家商会都递名单',
      body: '一笔民营企业纾困资金要落地，几家商会都递了名单，有的还附了企业家的「情况说明」。钱不多，给谁不给谁，背后都是人情。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法核实纾困条件后分配：依据有权部门资金规则核经营和用工，交叉比对推荐名单，按批准程序公示拨付" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "支持符合条件的就业稳定企业：统一审核后在规则允许范围内提高稳岗项目排序，其余分批支持，公开取舍依据" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交纾困名单联合审核：将商会推荐及部门掌握情况交资金主管和集体审议，未核实不拨款" },
{ tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', text: "按关系轻重分企业纾困资金：按打招呼的先后和轻重给，剩下的明年再说" }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：外事接待的规格与人情）--- */
    {
      id: 'united.E5.a', affair: 'service', phase: 5, roles: ['E'], size: 1.5, cluster: 'culture',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '海外侨团来访，接待规格定不下来',
      body: '一个海外侨团要来访问，团里有几位在当地有点影响。接待规格、谁出面、看不看项目，几家单位意见不一，行程已经改了几稿。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按接待规定确定产业考察安排：按外事接待规定定规格，只安排与本地产业相关的考察，行程一次定死不再改" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "压缩行程采用对口部门接待：按对口部门接待，班子出一副职出面，行程压到半天" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交侨团接待规格外事审核：附团组身份及各方方案，审定后明确人员和费用安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "超规格层层陪同铺张接待：把行程排满、层层陪同，显得重视" }
      ]
    }

  ], 'united');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
