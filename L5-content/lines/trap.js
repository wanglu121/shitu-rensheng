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
        { tier: 'great', mods: {}, text: '原封不动登记上交，把情况写清报给纪检联络员，连同办理事项一并说明' },
        { tier: 'good', mods: {}, text: '当即打电话让人回来取走，全程有第三人在场，事后补一句记录' },
        { tier: 'pass', mods: {}, text: '先锁进抽屉，想过两天再找机会退回去' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下，反正没人看见，事情照办' }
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
        { tier: 'great', mods: {}, text: '明确回绝：内部信息不能查、更不能外传，把这条聊天记录留着' },
        { tier: 'good', mods: {}, text: '告诉他要走公开渠道，该申请什么手续就申请什么手续' },
        { tier: 'pass', mods: {}, text: '含糊应付过去，既没答应也没把话说死' },
        { tier: 'poor', mods: { overreach: true }, text: '帮他查了{org}的底细，反正也不是什么机密' }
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
        { tier: 'great', mods: {}, text: '把红包退回去并当场说明缺件清单，一次性告知补正要求，全程留痕' },
        { tier: 'good', mods: {}, text: '退回红包，按容缺受理的规定给他开补正通知，限期补齐' },
        { tier: 'pass', mods: {}, text: '红包不收，但材料先收下，让他补完再来拿证' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下红包，材料缺的就算了，先把{org}的证办了' }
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
        { tier: 'great', mods: {}, text: '婉拒并说明纪律要求，把检查结论按程序书面反馈给{org}' },
        { tier: 'good', mods: {}, text: '不吃饭，收下对方的名片，告诉他以后走正式渠道对接' },
        { tier: 'pass', mods: {}, text: '说自己有事，改天再说，含糊过去' },
        { tier: 'poor', mods: { corrupt: true }, text: '去了，饭桌上他塞了张卡，说以后多关照' }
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
        { tier: 'great', mods: {}, text: '把卡登记上交，同时提请在采购环节回避{org}' },
        { tier: 'good', mods: {}, text: '当场退回，并提醒他以后不要再到办公室来送东西' },
        { tier: 'pass', mods: {}, text: '推了两下没收住，先放着，打算找机会还回去' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下，反正对账的单子本来也要经他的手' }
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
        { tier: 'great', mods: {}, text: '不去，并把这个邀请记进廉政风险记录，审批环节主动申请回避' },
        { tier: 'good', mods: {}, text: '回绝，说明正在审{org}的项目，不方便私下见面' },
        { tier: 'pass', mods: {}, text: '说这周忙，没答应也没把话说死' },
        { tier: 'poor', mods: { corrupt: true }, text: '去了，回来后他塞给你一个「球费」的信封' }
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
        { tier: 'great', mods: {}, text: '东西退回去，评优按工作实绩来，把标准在会上讲清楚' },
        { tier: 'good', mods: {}, text: '东西不收，委婉说明评优看的是考核结果' },
        { tier: 'pass', mods: {}, text: '东西收下了，评优时「综合考虑」' },
        { tier: 'poor', mods: { corrupt: true }, text: '东西收下，顺手把他的名字往前排了排' }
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
        { tier: 'great', mods: {}, text: '当场退回并对着记录仪说明，把这段过程写进执法日志' },
        { tier: 'good', mods: {}, text: '退回去，告诉他依法处理，该罚多少罚多少' },
        { tier: 'pass', mods: {}, text: '推回去，但笔录里把情节写得轻了些' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下，笔录按「情节轻微」处理' }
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
        { tier: 'great', mods: {}, text: '东西请回，责任按调查结论认定，该是什么就是什么' },
        { tier: 'good', mods: {}, text: '东西不收，告诉他程序里有申辩渠道，走正规途径' },
        { tier: 'pass', mods: {}, text: '东西没收，但答应「再看看材料」' },
        { tier: 'poor', mods: { overreach: true }, text: '收下东西，把定性往轻里改了' }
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
        { tier: 'great', mods: {}, text: '当场拒绝，并把这次谈话如实报告组织，随后申请在相关事项上回避' },
        { tier: 'good', mods: {}, text: '明确回绝，说明这是利益输送，以后不要再提' },
        { tier: 'pass', mods: {}, text: '没答应也没拒绝，说「以后再说」' },
        { tier: 'poor', mods: { corrupt: true }, text: '让亲戚代持，先占着这一成' }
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
        { tier: 'great', mods: {}, text: '拒绝，并书面报告这次接触，涉及该企业的业务一律回避' },
        { tier: 'good', mods: {}, text: '回绝，说明价格明显偏离市场就是利益输送' },
        { tier: 'pass', mods: {}, text: '说不着急买，先拖一拖' },
        { tier: 'poor', mods: { corrupt: true }, text: '让家人出面买下，差价心知肚明' }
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
        { tier: 'great', mods: {}, text: '原样退回并报告，验收按规定组织，必要时申请更换验收人员' },
        { tier: 'good', mods: {}, text: '退回，验收按标准逐项核查，问题该提就提' },
        { tier: 'pass', mods: {}, text: '钱退了，验收时把几处小毛病放过去' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下，报告上签了字' }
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
        { tier: 'great', mods: {}, text: '拒绝并把中间人的身份和说辞报告纪检，指标分配一律走公开程序' },
        { tier: 'good', mods: {}, text: '回绝，明确告诉他这类事不要再来找' },
        { tier: 'pass', mods: {}, text: '说这事不归我管，把他支走' },
        { tier: 'poor', mods: { corrupt: true }, text: '答应抽点，让他先把公司资料递上来' }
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
        { tier: 'great', mods: {}, text: '拒绝并记录在案，评标全程按回避和保密规定办' },
        { tier: 'good', mods: {}, text: '回绝，说明串标打招呼是违法的事' },
        { tier: 'pass', mods: {}, text: '含糊过去，说「按程序来」' },
        { tier: 'poor', mods: { corrupt: true }, text: '答应打招呼，收了他递来的「资料费」' }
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
        { tier: 'great', mods: {}, text: '按规矩办，把这次招呼如实记录并按程序报告' },
        { tier: 'good', mods: {}, text: '口头应下，实际一律按标准评审，不给任何特殊' },
        { tier: 'pass', mods: {}, text: '应下来，回头「适当考虑」' },
        { tier: 'poor', mods: { overreach: true }, text: '照办，把评分往那家倾斜' }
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
        { tier: 'great', mods: {}, text: '按事实和规定表述，把条子的事和理由一并记入会议记录' },
        { tier: 'good', mods: {}, text: '不改结论，把表述调整得更准确，理由讲清楚' },
        { tier: 'pass', mods: {}, text: '把话说软一点，意思还在' },
        { tier: 'poor', mods: { overreach: true }, text: '照条子改了，责任表述抹掉' }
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
        { tier: 'great', mods: {}, text: '材料照实上会，把这次沟通的情况一并报告' },
        { tier: 'good', mods: {}, text: '如实保留，同时补充核查结论，让材料更完整' },
        { tier: 'pass', mods: {}, text: '把表述改得模糊一些' },
        { tier: 'poor', mods: { overreach: true }, text: '把那一段删掉，材料重新印' }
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
        { tier: 'great', mods: {}, text: '依法处理，该公示公示，把说情情况记录在案' },
        { tier: 'good', mods: {}, text: '按规定处罚并公示，同时把整改要求一次讲清' },
        { tier: 'pass', mods: {}, text: '罚款照罚，公示的事往后拖一拖' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下「补的钱」，案卷里写成「已整改」' }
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
        { tier: 'great', mods: {}, text: '东西上交登记，资金按项目成熟度和评审结果分配，全程留痕' },
        { tier: 'good', mods: {}, text: '把东西退回去，告诉他分配看申报质量' },
        { tier: 'pass', mods: {}, text: '东西退了，额度上给他「匀一点」' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下，额度往他那边多切一块' }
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
        { tier: 'great', mods: {}, text: '不参加，把邀请和行程报备组织，涉及该企业事项回避' },
        { tier: 'good', mods: {}, text: '回绝，说明这种安排不合规' },
        { tier: 'pass', mods: {}, text: '自己不去，让家属跟团' },
        { tier: 'poor', mods: { corrupt: true }, text: '一家人都去了，回来在供地上「帮了帮忙」' }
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
        { tier: 'great', mods: {}, text: '拒绝，并把指定供应商的情况报给采购管理和纪检' },
        { tier: 'good', mods: {}, text: '不参与，采购按比价程序走' },
        { tier: 'pass', mods: {}, text: '不表态，装作没听见' },
        { tier: 'poor', mods: { corrupt: true }, text: '跟着一起走{org}，返点照拿' }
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
        { tier: 'great', mods: {}, text: '如实上报，把统计口径与原始台账一并说明，拒绝改数' },
        { tier: 'good', mods: {}, text: '不改数，补充说明原因和客观因素' },
        { tier: 'pass', mods: {}, text: '按「口径调整」把数字往好里挪了一点' },
        { tier: 'poor', mods: { overreach: true }, text: '直接改数，报表做得漂亮' }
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
        { tier: 'great', mods: {}, text: '东西退回，按程序处理，把家属诉求转到正规的申诉和帮扶渠道' },
        { tier: 'good', mods: {}, text: '东西不收，说明处理有程序、有申辩机会' },
        { tier: 'pass', mods: {}, text: '东西收了，答应「帮着说说」' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下东西，把材料里的关键情节压了下来' }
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
        { tier: 'great', mods: {}, text: '断然拒绝，立即向组织报告这次接触和对方身份' },
        { tier: 'good', mods: {}, text: '回绝，并与其断绝私下往来' },
        { tier: 'pass', mods: {}, text: '说风险太大，先搁着' },
        { tier: 'poor', mods: { corrupt: true }, text: '签了代持协议，先把第一笔分红收了' }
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
        { tier: 'great', mods: {}, text: '拒绝并报告，项目招标全程录音留痕、主动回避' },
        { tier: 'good', mods: {}, text: '回绝，明确告诉他这是行贿' },
        { tier: 'pass', mods: {}, text: '不接话，把人送走' },
        { tier: 'poor', mods: { corrupt: true }, text: '谈妥点数，让咨询公司先走一笔' }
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
        { tier: 'great', mods: {}, text: '东西退回，把这次谈话原原本本报告巡视组' },
        { tier: 'good', mods: {}, text: '东西不收，告诉他材料该怎么报就怎么报' },
        { tier: 'pass', mods: {}, text: '东西收了，答应「看看能不能圆过去」' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下，让人把账目重新做了一遍' }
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
        { tier: 'great', mods: {}, text: '按程序办，把这个招呼如实记录并报告' },
        { tier: 'good', mods: {}, text: '客气回应，实际按线索该核的照核' },
        { tier: 'pass', mods: {}, text: '嘴上应着，谈话时避开了几个关键问题' },
        { tier: 'poor', mods: { overreach: true }, text: '照办，把线索压下来' }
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
        { tier: 'great', mods: {}, text: '不补签，把缺失手续作为问题主动向审计组说明' },
        { tier: 'good', mods: {}, text: '不补签，要求按实际情况写说明附在后面' },
        { tier: 'pass', mods: {}, text: '签了，日期没往前写' },
        { tier: 'poor', mods: { overreach: true }, text: '全部补签，日期倒签到位' }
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
        { tier: 'great', mods: {}, text: '拒绝并报告，孩子的学业自己承担' },
        { tier: 'good', mods: {}, text: '回绝，说明这属于变相利益输送' },
        { tier: 'pass', mods: {}, text: '说家里自己能解决，先谢过' },
        { tier: 'poor', mods: { corrupt: true }, text: '接受了「奖学金」，后面在项目上给方便' }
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
        { tier: 'great', mods: {}, text: '一律不接话，把说情情况登记报告，人选按程序酝酿' },
        { tier: 'good', mods: {}, text: '客气挡回，说明人选有程序、有标准' },
        { tier: 'pass', mods: {}, text: '听一听，不表态，心里记了个印象' },
        { tier: 'poor', mods: { overreach: true }, text: '挑了个「说得最在理」的往上推' }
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
        { tier: 'great', mods: {}, text: '按议题必要性照常上会，把不同意见如实记录' },
        { tier: 'good', mods: {}, text: '照常上会，同时把舆情应对一并列入议程' },
        { tier: 'pass', mods: {}, text: '同意先缓一缓，往后排一排' },
        { tier: 'poor', mods: { overreach: true }, text: '压下来，会上连提都不提' }
      ]
    },
    {
      id: 'trap.C5.c', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'incident', urgency: 0, priority: 0, decay: 0, lvMin: 0, lvMax: 4,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '报销单里混着私人消费，同事说「大家都这样」',
      body: '整理报销单时你发现几张明显是私人消费的发票，开票方赫然是{org}，签批栏已经有人签了字。同事凑过来看了一眼：「别较真，大家都这么报。」',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '把不合规的票据挑出来退回，并在财务例会上把标准再讲一遍' },
        { tier: 'good', mods: {}, text: '退回那几张票，要求补正说明' },
        { tier: 'pass', mods: {}, text: '照常报上去，假装没看见' },
        { tier: 'poor', mods: { corrupt: true }, text: '自己也照着夹了几张进去' }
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
        { tier: 'great', mods: {}, text: '当天上交并说明情况，把退款过程留痕' },
        { tier: 'good', mods: {}, text: '约对方当面退回，态度明确' },
        { tier: 'pass', mods: { corrupt: true, ledger: { kind: 'hidden', coef: 1.1, riskNow: 3, note: '先收后退的信封' } }, text: '先收着，打算风头过了再退' },
        { tier: 'poor', mods: { corrupt: true }, text: '收下了，下次他提要求时你不好拒绝' }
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
        { tier: 'great', mods: {}, text: '一概拒收，退回并告知单位纪检渠道' },
        { tier: 'good', mods: {}, text: '拒收两次后明确摊牌，对方不再来' },
        { tier: 'pass', mods: { corrupt: true, ledger: { kind: 'drip', coef: 1.35, riskNow: 2, note: '小额多次的节礼' } }, text: '金额小，收就收了，没往心里去' },
        { tier: 'poor', mods: { corrupt: true }, text: '来者不拒，还主动问今年标准高一点' }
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
        { tier: 'great', mods: {}, text: '严词拒绝，并要求对方按程序谈合作' },
        { tier: 'good', mods: {}, text: '拒绝，并提醒对方这种安排本身就是把柄' },
        { tier: 'pass', mods: { corrupt: true, ledger: { kind: 'proxy', coef: 0.8, riskNow: 2, note: '挂靠亲属名下的干股' } }, text: '默认了这套安排，钱进亲戚账上' },
        { tier: 'poor', mods: { corrupt: true }, text: '谈好了比例，年底按分红拿' }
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
        { tier: 'great', mods: {}, text: '婉拒，说明招生有统一政策，谁都绕不过' },
        { tier: 'good', mods: {}, text: '回绝，并建议对方按政策正常报名' },
        { tier: 'pass', mods: { ledger: { kind: 'favor', coef: 1.15, riskNow: 2, note: '替人打招呼办入学' } }, text: '给学校打了电话，事情办成了' },
        { tier: 'poor', mods: { overreach: true, ledger: { kind: 'favor', coef: 1.6, riskNow: 3, note: '违规操作学位' } }, text: '亲自协调把名额挤了出来' }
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
        { tier: 'great', mods: {}, text: '第一时间发布已知事实，开通追问渠道，边处置边更新' },
        { tier: 'good', mods: {}, text: '两小时内作出简要回应，稳住局面' },
        { tier: 'pass', mods: {}, text: '等上级口径，先压着不回应' },
        { tier: 'poor', mods: { ledger: { kind: 'favor', coef: 1.5, riskNow: 3, note: '热点事件应对失当' } }, text: '删帖控评，把最初的发布者也约谈了' }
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
        { tier: 'great', mods: {}, text: '连夜赶赴现场，靠前指挥，按程序上报并同步安抚家属' },
        { tier: 'good', mods: {}, text: '电话调度处置，天亮前完成初步上报' },
        { tier: 'pass', mods: { ledger: { kind: 'favor', coef: 1.2, riskNow: 2, note: '刑案报告迟缓' } }, text: '想着把情况核实清楚再报，晚上先压住了' },
        { tier: 'poor', mods: { overreach: true, ledger: { kind: 'favor', coef: 1.7, riskNow: 4, note: '刑案瞒报' } }, text: '担心影响考核，指示先内部处理' }
      ]
    }

  ], 'trap');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
