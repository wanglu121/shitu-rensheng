/* ============================================================================
 * L5-content/lines/trap.js —— 突发事件：围猎（3.5.1 第 2 类 / P0187）
 * ----------------------------------------------------------------------------
 * 口径来自用户 m13901 之后的一次纠正：
 *   「突发事件更多是对玩家的围猎，让其违纪甚至违法的。你这全是正常公务。」
 *
 * 所以这一条线**只写围猎**，不写业务：
 *   · 送礼、请托、说情、吃请、干股、低价房、代持、赞助、卡要、压案……
 *   · 每一张都必须有「守住底线」和「伸手」两条路，伸手那档带
 *     mods.corrupt（净资产↑、审查风险 +12、进非法所得）或 mods.overreach（越权，风险 +5）；
 *   · 不与具体条线绑定：局长和科员都会被人围猎，只是数额和花样不同；
 *   · 不占月度 3 件名额（noSlot），一年随机 0~3 次（G.incidentMonths）；
 *   · decay:false —— 突发的诱惑不「恶化」，玩家不接就过去了。
 *
 * 职级分档用 lvMin / lvMax（I.incidentPool 里过滤）：
 *   lv0-1 科员/副科 → 烟酒、红包、加急、饭局
 *   lv2-4 科长/处长 → 干股、低价房、项目返点、安排子女
 *   lv5+  厅局以上 → 代持、境外、大额回扣、说情打招呼
 * ========================================================================== */
(function (ST) {
  'use strict';

  var C = ST.content;
  if (!C) return;

  C.defineLine({
    key: 'trap',
    name: '围猎',
    tier: '二线',
    depts: [],
    clusters: ['livelihood', 'urban', 'commerce_soe', 'office_affairs', 'transport', 'tech', 'agri_water', 'justice', 'culture', 'statistics', 'supply', 'archive'],
    note: '突发事件专用：围猎、诱惑、说情。不绑条线，按职级分档'
  });

  C.addTemplates([

    /* ================= 低阶：烟酒、红包、加急、饭局（lv 0-1）================= */
    {
      id: 'trap.C1.a', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 3,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '老乡临走在文件袋里留了个信封',
      body: '多年不见的老乡来办事，说是家里人去{dept}办个手续卡了壳，绕来绕去找到了你。走的时候把文件袋往你桌上一放，说「就是点心意，别嫌少」。人已经出了门，袋子里除了材料还有个厚厚的信封。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟登记上交信封并说明关联事项：原封不动登记上交，把情况写清报给纪检联络员，连同办理事项一并说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟当面退回并保留见证记录：当即打电话让人回来取走，全程有第三人在场，事后补一句记录；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定退交方式：封存登记金额和材料，待纪检联络员指导后处理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收受信封换取关照：隐瞒收钱事实，在关联办事中给老乡便利" }
      ]
    },
    {
      id: 'trap.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 1, decay: 0, lvMin: 0, lvMax: 3,
      flags: { overreach: true, corrupt: true, frontline: false },
      title: '老同学请你「顺手查个信息」',
      body: '同学群里最会来事的那位私聊你：他在做工程，想让你帮忙查{org}的底细和几个人的档案，说「你那里点点鼠标的事」。末了发了句「回头请你吃饭」。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝违规查询并留存风险记录：明确回绝：内部信息不能查、更不能外传，把这条聊天记录留着；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟引导公开渠道获取信息：告诉他要走公开渠道，该申请什么手续就申请什么手续；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认查询权限：保留请求内容，未获合法授权不查不传；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "私查档案并外泄信息：借内部权限为同学工程业务提供底细" }
      ]
    },
    {
      id: 'trap.C4.a', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 3,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '办证的人把红包压在材料底下',
      body: '{org}来办证，材料还差两页。经办人满脸堆笑，把材料推过来时底下压着个红包：「领导，通融一下，我下午就要用。」',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退还红包并一次告知补正要求：把红包退回去并当场说明缺件清单，一次性告知补正要求，全程留痕；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依规容缺受理：拒收红包，仅在缺件符合法定容缺条件时限期补正；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回缺件材料报审：登记送红包情况，未经主管负责人审定不越权发证；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', advance: true, text: "收红包跳过缺件发证：明知材料不齐仍给企业办出证件" }
      ]
    },
    {
      id: 'trap.C4.b', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 4,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '企业老板非要请你吃顿便饭',
      body: '检查完出来，{org}的老板一路把你送到门口，说就在楼下小馆子，「不喝酒，就吃口饭，认识一下」。同行的同事已经被他拉住了胳膊。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝宴请并正式反馈检查结论：婉拒并说明纪律要求，把检查结论按程序书面反馈给{org}；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保留公务联系方式：谢绝饭局，后续对接只走正式渠道；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认接触纪律：记录邀请，未获合规意见不接受宴请；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "接受宴请和购物卡：收下利益交换条件，承诺以后关照" }
      ]
    },
    {
      id: 'trap.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 4,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '供应商上门送了两张购物卡',
      body: '常年给单位供货的{org}来送对账单，临走老板从包里抽出两张卡：「一点小意思，家里买点年货。」卡号已经被他记在自己本子上了。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟登记上交购物卡并申请回避：把卡登记上交，同时提请在采购环节回避{org}；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟当场退回并要求停止送礼：当场退回，并提醒他以后不要再到办公室来送东西；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请纪检审定退交办法：封存卡片登记来源，等待正式处理意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收受供应商购物卡：隐瞒利益往来，继续参与关联对账采购" }
      ]
    },
    {
      id: 'trap.D1.a', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 1, decay: 1, lvMin: 1, lvMax: 4,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '老板约你周末去打一场球',
      body: '你手上正在过审批的{org}，老板发来消息：周末约了场球，几个「朋友」一起，车接车送。他说不谈业务，就是玩。同去的人里有两个是你正在审的项目的负责人。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝邀约并报告利益冲突：不去，并把这个邀请记进廉政风险记录，审批环节主动申请回避；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟限定为正式业务接触：说明正在审项目，谢绝私人活动；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认回避要求：记录邀请和关联项目，待主管负责人意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "接受球局和现金：参加审批对象安排活动，收下球费信封" }
      ]
    },
    {
      id: 'trap.C7.a', affair: 'executive', phase: 7, roles: ['C', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 3,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '评优名单还没定，土特产先到了',
      body: '年底评优，候选名单正要报{dept}备案，一位平时不太出彩的同事拎着两盒「家乡特产」来你办公室，说家里寄多了。他今年正好在名单上。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退还礼品并按实绩提出评优意见：东西退回去，评优按工作实绩来，把标准在会上讲清楚；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟拒收礼品维持原考核排序：不扩大处理，按统一标准整理名单；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定利益冲突处理：登记送礼情况，待有权负责人决定回避和评优；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收礼调整评优顺序：把送礼同事往前排，挤占其他人的公平机会" }
      ]
    },
    {
      id: 'trap.D4.a', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 1, lvMax: 5,
      flags: { overreach: false, corrupt: true, frontline: true },
      title: '执法对象把「辛苦费」塞进你口袋',
      body: '查完{org}的现场，当事人把你拉到一边，手往你口袋里塞了一沓钱：「弟兄们辛苦了，买包烟。」旁边的执法记录仪还亮着红灯。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退钱留证并按事实提出处理意见：当场退回并对着记录仪说明，把这段过程写进执法日志；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟拒收钱款依法办理本案：不改事实，按法定程序提交处罚建议；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查送款及执法记录：封存证据，待有权负责人定处置；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收钱减轻违法情节：笔录故意写轻，为执法对象放水" }
      ]
    },
    {
      id: 'trap.D6.a', affair: 'executive', phase: 6, roles: ['D', 'M'], size: 0.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 2, decay: 0, lvMin: 1, lvMax: 5,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '被问责的同志带着礼上门说情',
      body: '一个因{org}那件事被问责的干部晚上找到你家，拎着东西，说是「来看看老领导」。坐下没两句就说到正题：能不能把责任写成「工作疏忽」，别写「失职」。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拒收礼品并据实提交责任意见：东西请回，责任按调查结论认定，该是什么就是什么" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "引导正式申辩渠道：不收礼，允许其提交有依据的异议" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请有权机关审查定性：登记说情请求，提交原始材料待审" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "收礼改轻责任定性：把查实失职改成工作疏忽，包庇干部" }
      ]
    },

    /* ================= 中阶：干股、低价房、返点、安排子女（lv 2-6）================= */
    {
      id: 'trap.D5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.0, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 1, decay: 0, lvMin: 2, lvMax: 7,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '老板说给你留了一成干股',
      body: '一个常打交道的企业老板在饭局后单独找你：「公司要扩股，我给你留了一成，不用你出钱，年底分红就行。」他知道你手上正管着他那个项目。 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝干股并报告申请回避：当场拒绝，并把这次谈话如实报告组织，随后申请在相关事项上回避；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟断开私人利益往来：明确拒绝分红，关联项目继续由合规流程处理；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请组织审定利益冲突：记录谈话和项目联系，未获意见不参与相关评审；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "安排亲戚代持干股：隐匿受益关系，接受不出资分红" }
      ]
    },
    {
      id: 'trap.D5.b', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.0, cluster: 'urban',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 2, lvMax: 8,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '有人愿意把房子低价卖给你',
      body: '一家房企的负责人很客气地告诉你：他们手里有套房子，可以按「内部价」给你，比市场价低三成。「就是朋友之间的事，不做网签也行。」 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝低价房并报告关联接触：拒绝，并书面报告这次接触，涉及该企业的业务一律回避；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟退出私人购房洽谈：拒绝偏离市价交易，业务仍按公开程序办理；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请组织核定回避事项：提交房价和接触记录，待审定后处理业务；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "让家人低价购房收差价：以亲属名义接受企业输送的利益" }
      ]
    },
    {
      id: 'trap.D5.c', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.0, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 1, decay: 0, lvMin: 2, lvMax: 8,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '项目验收前，施工方送来「咨询费」',
      body: '工程快验收了，施工方负责人把一个纸袋放你车上：「这是给专家的咨询费，您那份也在里头。」验收报告还差你的签字。 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退费报告并依法组织验收：原样退回并报告，验收按规定组织，必要时申请更换验收人员；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟拒收咨询费按标准核验：先查问题，符合标准才提出验收意见；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定验收回避：封存送费记录，待主管负责人另定验收安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', advance: true, text: "收咨询费无视缺陷通过验收：明知标准未达仍签字，让工程进入交付" }
      ]
    },
    {
      id: 'trap.E5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.0, cluster: 'urban',
      source: 'incident', urgency: 0, priority: 1, decay: 0, lvMin: 3, lvMax: 8,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '中间人说指标置换可以「抽个点」',
      body: '一个自称「能协调」的中间人找到你，说手上有个用地指标的项目，他能从{dept}那边协调下来，事成之后按成交额给你抽三个点，走他的公司账。「这一行都这么干。」',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝抽点并报告中间人：拒绝并把中间人的身份和说辞报告纪检，指标分配一律走公开程序；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟限定为公开业务渠道：拒收回扣，要求对方依法提交申请；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定接触及回避范围：登记说辞和身份，不自行许诺指标；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "答应指标回扣安排：接受按成交额抽点，私下为对方协调" }
      ]
    },
    {
      id: 'trap.M5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.0, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 3, lvMax: 9,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '招标前夜，投标人来「汇报工作」',
      body: '开标前一晚，一家投标企业的负责人带着资料来「汇报」，临走时说：「评标专家那边，您看要不要打个招呼？我们不会让您白忙。」 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝说情并落实回避保密：拒绝并记录在案，评标全程按回避和保密规定办；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟限定为公开招标信息答复：拒绝联系专家，对方按法定渠道提出问题；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定违规接触处理：登记投标人邀约，待主管负责人和纪检意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收资料费向专家打招呼：通过利益交换干预评标公正" }
      ]
    },
    {
      id: 'trap.D2.a', affair: 'executive', phase: 2, roles: ['D', 'E', 'P'], size: 1.0, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 2, lvMax: 7,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '上级领导打招呼，要照顾某家企业',
      body: '一位老领导打来电话，语气很随意：「有家企业不错，你们那个事上多关照一下。」没说是哪家企业，但你心里清楚是哪家。 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "记录报告招呼并坚持统一标准：按规矩办，把这次招呼如实记录并按程序报告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "说明合规服务范围：仅提供各企业均可获得的政策信息，拒绝特殊评分" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审查关联事项回避：提交招呼记录，由有权岗位按程序处理" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "徇请倾斜企业评分：按照老领导意思改分，破坏公平评审" }
      ]
    },
    {
      id: 'trap.M3.a', affair: 'executive', phase: 3, roles: ['E', 'M', 'P'], size: 1.0, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 3, lvMax: 9,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '会上有人递条子，要你改一句决议',
      body: '{dept}报来的议题讨论到一半，旁边一位同志递来一张条子：「最后那句改一改，别写那么死。」这句话恰好是追责的关键表述。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "保留事实责任表述并记录干预：按事实和规定表述，把条子的事和理由一并记入会议记录" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "纠正表述精度保留责任结论：说明依据，不删实际责任" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议依法审议异议：完整记录条子和理由，待集体形成合规表述" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "删去关键责任表述：照私下条子改决议，替有关人员避责" }
      ]
    },
    {
      id: 'trap.P3.a', affair: 'executive', phase: 3, roles: ['E', 'M', 'P'], size: 1.0, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 3, lvMax: 9,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '审议前有人来「沟通一下」',
      body: '一项人事议题上会前，当事人托人找到你，说{dept}报送的材料里那处「曾被举报」能不能不写，「都是过去的事了，写上去影响不好」。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实提交材料并报告说情：材料照实上会，把这次沟通的情况一并报告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补充核查结果保留原事实：把已查明结论写完整，不隐去历史反映" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请组织部门核定材料：提交原稿与沟通记录，待依法审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "删除举报经历帮人过关：隐去考察相关事实，重印材料掩盖" }
      ]
    },
    {
      id: 'trap.D4.b', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'justice',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 1, lvMax: 6,
      flags: { overreach: false, corrupt: true, frontline: true },
      title: '检查出了问题，企业求「内部处理」',
      body: '检查发现企业有违规，负责人拉着你说情：「罚款我们认，能不能别上网公示？这个数我们私下补上。」 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法处理公示并记录说情：依法处理，该公示公示，把说情情况记录在案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟衔接处罚与限期整改：依法公示和处罚，允许企业按规定提交整改材料；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请有权负责人审查处置：保全现场和送款证据，未审定不承诺免公示；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收钱虚写已整改：掩盖真实违规和应公示事项" }
      ]
    },
    {
      id: 'trap.E3.a', affair: 'executive', phase: 3, roles: ['E', 'M', 'P'], size: 1.0, cluster: 'agri_water',
      source: 'incident', urgency: 0, priority: 1, decay: 0, lvMin: 2, lvMax: 8,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '专项资金分配前，乡镇送来「感谢」',
      body: '一笔专项资金要分到几个乡镇。其中一个镇的负责人先后来过两趟，第二次走时把茶叶盒留在沙发上，盒子里明显不止茶叶。 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money', size: 1.0 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "登记上交礼盒并提出公平评审意见：东西上交登记，资金按项目成熟度和评审结果分配，全程留痕" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "退礼限定为公开申报对接：各镇只依统一标准由有权岗位评审" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定回避和礼品处置：提交来源和关联申请，不自行分额度" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收礼偏分专项额度：把资金向送礼乡镇倾斜，破坏公开评审" }
      ]
    },
    {
      id: 'trap.M5.b', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.0, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 3, lvMax: 9,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '企业想拿地，先请你家属出去玩一趟',
      body: '一家企业安排了一次「考察」，全程费用他们出，还专门说「把家属也带上，孩子正好放假」。行程里排了两个他们想要的地块。 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝考察并报告回避事项：不参加，把邀请和行程报备组织，涉及该企业事项回避；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟限定为依法组织的公务调研：拒绝企业承担家属费用，业务由正式渠道对接；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定行程合规性：提交邀请和关联地块，未获意见不参加；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "接受全家旅游换供地关照：收企业出行利益，在关联业务中徇私" }
      ]
    },
    {
      id: 'trap.C5.b', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.0, cluster: 'supply',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 1, lvMax: 5,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '采购只能在指定那家下单，说有返点',
      body: '一位同事悄悄告诉你：办公用品走{org}，年底能返一笔「辛苦费」，「历来都这样，没人说什么。」',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟报告指定采购和返点问题：拒绝，并把指定供应商的情况报给采购管理和纪检；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟拒收返点按公开比价办理：不参与私下指定供应商，保留正常采购；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审查采购渠道：提交指定供应商记录，待有权岗位核定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "参与指定采购领取返点：跟着下单私分辛苦费" }
      ]
    },
    {
      id: 'trap.C4.c', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'statistics',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 4,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '领导让你把不合格的数据「补一补」',
      body: '报给{dept}的报表被打回来，领导把你叫过去：「这个数不好看，你想办法弄好看点，别那么死板。」',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟保留真实数据并报告改数要求：如实上报，把统计口径与原始台账一并说明，拒绝改数；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补充原因分析保留原数：把口径和客观因素讲清，不改事实；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定统计口径：附原始台账，未获合法依据不调整；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "篡改数据粉饰报表：按领导偏好改成好看数，掩盖实际问题" }
      ]
    },
    {
      id: 'trap.D6.b', affair: 'executive', phase: 6, roles: ['D', 'M', 'P'], size: 1.0, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 2, lvMax: 8,
      flags: { overreach: true, corrupt: true, frontline: false },
      title: '下属出了事，家属来求你「保一保」',
      body: '你的下属因{org}的案子被查，他爱人带着孩子来到办公室，哭着说家里就靠他一个人，「您说句话，组织上会听的」。临走留下一个袋子。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退礼并转合法申诉帮扶渠道：东西退回，按程序处理，把家属诉求转到正规的申诉和帮扶渠道" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定接待为程序说明：拒收礼品，说明申辩机会，不对处理作私下承诺" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请有权机关审查家属诉求：登记接触和原始材料，等待依法处理" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收礼压下关键情节：利用职权帮助涉案下属逃避责任" }
      ]
    },

    /* ================= 高阶：代持、境外、大额回扣、打招呼（lv 5+）================= */
    {
      id: 'trap.M5.c', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.5, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 1, decay: 2, lvMin: 5, lvMax: 12,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '有人提议把股份放到境外代持',
      body: '一位「老朋友」带来一套方案：股份由境外公司代持，分红走境外账户，「查不到，绝对安全」。他连架构图都画好了。 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝境外代持并报告接触：断然拒绝，立即向组织报告这次接触和对方身份；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟终止私人往来：拒签协议，不再接受对方利益安排；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请组织审查关联风险：提交架构图和谈话记录，待回避处理意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "签境外代持收分红：隐匿实益关系，接受不当利益" }
      ]
    },
    {
      id: 'trap.E5.b', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.5, cluster: 'urban',
      source: 'incident', urgency: 0, priority: 1, decay: 0, lvMin: 5, lvMax: 12,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '大项目定标前，中间人谈「点数」',
      body: '一个能直接约到投标企业老板的中间人找上门，说这单可以做，按合同额给你「三个点」，走他的咨询公司，「绝对干净」。 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝佣金并报告申请回避：拒绝并报告，项目招标全程录音留痕、主动回避；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟终止中间人私下接洽：拒绝抽点，项目只走公开招标渠道；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定违规接触处置：登记身份和说辞，待主管负责人审定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "约定点数收咨询款：用咨询公司账目掩盖项目回扣" }
      ]
    },
    {
      id: 'trap.M6.a', affair: 'executive', phase: 6, roles: ['D', 'M', 'P'], size: 1.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 2, decay: 0, lvMin: 5, lvMax: 12,
      flags: { overreach: true, corrupt: true, frontline: false },
      title: '巡视组进驻前，有人来「汇报思想」',
      body: '巡视组明天进驻。今晚一位老部下提着东西来「汇报思想」，绕了半天说：有几笔和{org}往来的账，能不能在材料里「处理一下」。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退礼如实向巡视组报告：东西退回，把这次谈话原原本本报告巡视组" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定为正式材料提交：拒收礼品，让老部下依法说明往来账目" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请巡视组核定补充说明：保全接触记录，待正式移交安排" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收礼重新做假账：把真实往来掩盖，妨碍巡视核查" }
      ]
    },
    {
      id: 'trap.P6.a', affair: 'executive', phase: 6, roles: ['D', 'M', 'P'], size: 1.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 4, lvMax: 12,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '纪委要谈话，老领导先来打招呼',
      body: '一名干部因{org}的问题被通知去谈话。谈话前一天，一位德高望重的老领导给你打电话：「年轻人不容易，你多担待，别往深里挖。」',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "记录报告招呼维护正常核查：按程序办，把这个招呼如实记录并报告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定回应为纪律说明：礼貌拒绝干预，线索交有权机关依法处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请有权机关核定回避：提交老领导招呼记录，不私下影响谈话" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "压住线索照顾涉案干部：按招呼要求停止深查" }
      ]
    },
    {
      id: 'trap.E7.a', affair: 'executive', phase: 7, roles: ['C', 'E'], size: 1.0, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 3, lvMax: 9,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '离任审计前，有人要补签几份手续',
      body: '你要调走了，离任审计下周开始。经办人抱来一摞和{org}签的手续：「这几份当时忘了签，现在补上，日期往前写就行。」',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝倒签并主动说明缺手续：不补签，把缺失手续作为问题主动向审计组说明；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按实补充经办说明：不冒充当年签批，原始缺失保留供审计核实；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定补正程序：列缺项和实际日期，待有权负责人决定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "倒签手续掩盖漏批：补造开办时已经签批的假记录" }
      ]
    },
    {
      id: 'trap.D5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E', 'M'], size: 1.5, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 4, lvMax: 12,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '老板提出「赞助」孩子出国',
      body: '一位企业家听说你孩子在申请出国，主动提出「学费我出，就当是奖学金」，还说可以走基金会的名义，账目干净。 对方催着{days}内给个回话。',
      slots: { days: { kind: 'days' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝企业赞助并报告关联业务：拒绝并报告，孩子的学业自己承担；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟终止私人资助洽谈：孩子费用自行解决，公务项目只走正式渠道；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请组织审查利益冲突：登记奖学金提议，未获意见不接受；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "接受变相奖学金换便利：用基金会名义收钱，在项目业务中徇私" }
      ]
    },
    {
      id: 'trap.P2.a', affair: 'executive', phase: 2, roles: ['D', 'E', 'P'], size: 1.0, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 3, lvMax: 10,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '干部任用前夜，说情的人排到了门口',
      body: '一个岗位的拟任人选还没定，当事人正是{org}的负责人，来说情的一晚上来了三拨：有老同事、有老领导、还有他的家属。话都说得客气，意思都一样。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "登记报告说情并坚持任用程序：一律不接话，把说情情况登记报告，人选按程序酝酿" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定接触为公开程序说明：礼貌谢绝游说，候选人只由正式考察评审" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请组织部门审定回避：提交说情记录，不私下表态人选" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "按说情关系推人选：把私人游说当作任用依据，挤占公平机会" }
      ]
    },
    {
      id: 'trap.M3.b', affair: 'executive', phase: 3, roles: ['E', 'M', 'P'], size: 1.0, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 3, lvMax: 10,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '会上有人暗示「这事能不能压一压」',
      body: '{dept}报来的一个敏感议题要上会，会前有班子成员私下找你：「现在传出去对大家都不好，先放一放，等风头过了再说。」',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法提交必要议题并记录异议：按议题必要性照常上会，把不同意见如实记录" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "合并风险应对议题：照常研究敏感事项，同时安排合法回应和保密措施" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请审查议题条件：列必要性和异议，未达到法定条件时依规暂缓" },
        { tier: 'poor', mods: { overreach: true }, decide: 'improper', text: "压住议题逃避责任：为维护班子面子隐去应当研究问题" }
      ]
    },
    {
      id: 'trap.C5.c', affair: 'clerical', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 4,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '报销单里混着私人消费，同事说「大家都这样」',
      body: '整理报销单时你发现几张明显是私人消费的发票，开票方赫然是{org}，签批栏已经有人签了字。同事凑过来看了一眼：「别较真，大家都这么报。」',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟退回私费票据并说明统一标准：把不合规的票据挑出来退回，并在财务例会上把标准再讲一遍；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批核报合规票据：疑似私费退回核实，不影响其他正常报销；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请财务核定争议票据：保留原票和签批，待合法审核结论；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "夹入自己私费一起报销：借已有签批和惯例套取公款" }
      ]
    },

    /* ---------------- m15065 围猎多形态：中间态/违规型/非经济突发 ----------------
     * 中间态（先收后退 / 小额多次 / 代收挂靠）走 mods.ledger：当场低风险留痕，
     * 由引擎 E.trapScan 逐年翻旧账（见 L3-runtime/engine.js）。 */
    {
      id: 'trap.P1.h', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 5,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '老板留下的信封：「先收着，改天再说」',
      body: '汇报完工作，{org}的负责人把一个信封留在公文包里，说「不是什么意思，就是辛苦费」。你想着回头找机会退回去，先放在抽屉里了。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟登记上交并如实说明暂存经过：当天上交并说明情况，把退款过程留痕；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟当面退回并留见证记录：约对方当面退回，态度明确；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: { corrupt: true, ledger: { kind: 'hidden', coef: 1.1, riskNow: 3, note: '先收后退的信封' } }, decide: 'procedural', text: "拟报请纪检审定退交：封存信封登记来源，等待正式处理意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "收信封接受请托：隐瞒受礼事实，以业务关照回报送礼人" }
      ]
    },
    {
      id: 'trap.P2.h', affair: 'executive', phase: 2, roles: ['D', 'P'], size: 0.5, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 6,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '每次过节都有一点「小意思」',
      body: '{org}的经办人每逢节日发来购物卡、红包，单次都不大，一两百到千把块，理由是「做手续的人的一点心意，谁都没有别的意思」。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回礼卡并报告重复送礼：一概拒收，退回并告知单位纪检渠道" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定为公务联系：明确拒收以后任何红包，不接受私人节礼" },
        { tier: 'pass', mods: { corrupt: true, ledger: { kind: 'drip', coef: 1.35, riskNow: 2, note: '小额多次的节礼' } }, decide: 'procedural', text: "报请纪检核定历史退交：登记每次卡款，待审定处理方式" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "索要更高节礼标准：持续收受小额好处并主动加码" }
      ]
    },
    {
      id: 'trap.M5.h', affair: 'executive', phase: 5, roles: ['E', 'M'], size: 1.5, cluster: 'commerce_soe',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 4, lvMax: 12,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '「钱不过你的手，放亲戚那儿」',
      body: '一个相熟的{org}老板提议：好处不必经你手，以「投资入股」的名义放在你妻弟的公司里，年底分红，账面上跟你没有半点关系。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拒绝亲属代持并报告利益安排：严词拒绝，并要求对方按程序谈合作" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "终止私人入股洽谈：拒绝受益，通过正式渠道处理企业业务" },
        { tier: 'pass', mods: { corrupt: true, ledger: { kind: 'proxy', coef: 0.8, riskNow: 2, note: '挂靠亲属名下的干股' } }, decide: 'procedural', text: "报请组织审查亲属利益冲突：提交方案和接触记录，待回避意见" },
        { tier: 'poor', mods: { corrupt: true }, decide: 'improper', text: "通过亲属公司收分红：谈妥比例，用投资名义掩盖利益输送" }
      ]
    },
    {
      id: 'trap.M3.f', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 1, lvMax: 9,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '老领导开口：孩子上学的事「帮帮忙」',
      body: '老领导托人带话，想让孙子进区里那所热门小学，差一个划片手续，家里连{dept}都托人问过了，最后又找到你。「不用钱，就要你给学校打个招呼，这事只有你知道。」',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟拒绝招生请托并说明统一政策：婉拒，说明招生有统一政策，谁都绕不过；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟提供合法报名和申诉指引：不联系学校要特殊名额，按政策准备材料；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: { ledger: { kind: 'favor', coef: 1.15, riskNow: 2, note: '替人打招呼办入学' } }, decide: 'procedural', text: "拟报请审查招生资格疑问：提交手续缺项，待有权教育部门核定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: true, ledger: { kind: 'favor', coef: 1.6, riskNow: 3, note: '违规操作学位' } }, decide: 'improper', text: "协调挤出特殊入学名额：绕过划片政策照顾老领导亲属" }
      ]
    },
    {
      id: 'trap.S2.n', affair: 'executive', phase: 6, roles: ['D', 'M', 'P'], size: 1.5, cluster: 'livelihood',
      source: 'incident', urgency: 2, priority: 0, decay: 2, lvMin: 3, lvMax: 12,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '辖区突发热点事件，网上已经传开',
      body: '辖区内一起突发事故的视频在网上迅速传播，评论区开始点名追问。有同事建议：「先别发声，等{dept}的口径下来，越说越乱。」',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提请及时发布核实事实并持续更新：由授权部门统一回应，建立追问渠道，处置进度据实报告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "发布简要事实分阶段回应：只公布已核实内容，复杂问题核查后补充" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级审定回应口径：及时提交已知事实和疑点，待授权统一发布" },
        { tier: 'poor', mods: { ledger: { kind: 'favor', coef: 1.5, riskNow: 3, note: '热点事件应对失当' } }, decide: 'improper', text: "删帖控评压制追问：约谈首发者，借压传播掩盖处置问题" }
      ]
    },
    {
      id: 'trap.S3.n', affair: 'executive', phase: 6, roles: ['M', 'P'], size: 2.0, cluster: 'justice',
      source: 'incident', urgency: 2, priority: 2, decay: 0, lvMin: 4, lvMax: 12,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '辖区发生重大刑事案件',
      body: '深夜电话：辖区发生命案，嫌疑人在逃，家属和围观群众情绪激动，上级和{dept}都催着要初步情况。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "到场协调依法处置并及时报告：由公安独立开展侦查，统筹家属安抚和信息报送" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采取远程调度分组处置：公安按职责追查，专人安抚和即时上报，不等到天亮" },
        { tier: 'pass', mods: { ledger: { kind: 'favor', coef: 1.2, riskNow: 2, note: '刑案报告迟缓' } }, decide: 'procedural', text: "启动预案报请上级协调：立即报告初步事实，未核事项标明待核" },
        { tier: 'poor', mods: { overreach: true, ledger: { kind: 'favor', coef: 1.7, riskNow: 4, note: '刑案瞒报' } }, decide: 'improper', text: "隐瞒命案影响压住报告：为保考核指示内部处理，妨碍正常处置" }
      ]
    }

  ], 'trap');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
