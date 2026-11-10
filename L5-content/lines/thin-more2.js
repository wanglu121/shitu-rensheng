/* 仕途人生 · L5 内容层 · 薄条线补库（第二批 / 8 条线 ×4 张）
 * 用户 m10955③：市场监管局开局六件里五件是「通用部门事务」，看不出是本部门的活。
 * 根因是薄条线 lv0（C 角色，阶段闸门 1/4/5/7）只有 3~6 张可推模板，
 * 每月 6 件 × 跨月冷却 2 个月根本转不开。这一批按 phase 1/4/5/7 各补一张：
 *   <line>.C1.c 计划/清单类   <line>.C4.c 现场/突发类（decay + frontline）
 *   <line>.C5.a 内务/钱/档案   <line>.C7.c 报表/汇报类
 * 覆核：repro_open 应看到本线专业事务 ≥4、dept 通用事务 ≤2。
 */
(function (ST) {
  'use strict';
  var MORE2 = [
    /* ==================== samr 市场监管 ==================== */
    {
      id: 'samr.C1.c', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '节前检查方案要报，去年的检查表今年还得再用一遍',
      body: '局里要报{place}节日市场检查方案，分管领导只说了「重点突出、措施具体」。你翻了去年的方案，检查表和责任人一个没改，所长说照这个改个日期就行。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按今年抽检和投诉的热点重排检查重点，检查表增补冷链、散装食品两项，责任人按片区重新落' },
        { tier: 'good', mods: {}, text: '重点调整成今年的两个专项整治，检查表加一行备注' },
        { tier: 'pass', mods: {}, text: '去年的方案改日期、改地名，其余不动' },
        { tier: 'poor', mods: {}, text: '让内勤从网上找一份别的县的方案套上' }
      ]
    },
    {
      id: 'samr.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '集市上有人卖来路不明的散装油，摊主说只卖自家亲戚',
      body: '群众打电话到来所里，说早市西头有个摊子卖散装油，桶上没标签。你和同事赶过去，{days}后就是大集，摊主正往三轮车上搬桶，说都是自家亲戚要的。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场查扣无标签散装油、做现场笔录和称重记录，追查购进渠道并抽样送检，同步告知举报人处理结果' },
        { tier: 'good', mods: {}, text: '责令停止销售，全部下架封存，让摊主三日内提供进货票据' },
        { tier: 'pass', mods: {}, text: '口头告诫，让他把桶收起来别摆外面' },
        { tier: 'poor', mods: {}, text: '看了一眼，摊主说自家吃的，就走了' }
      ]
    },
    {
      id: 'samr.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '执法装备的维修单报上去两个月了，执法记录仪一半是坏的',
      body: '所里六台执法记录仪，三台开不了机，两台存满删不掉。维修单{money}报上去两个月没回音，内勤说再等就得自己贴钱先修。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '把坏机数量、影响哪些执法环节、法条依据写成一份说明，附维修报价重新报，同时申请两台备用机' },
        { tier: 'good', mods: {}, text: '先报维修，说明里加一句「影响现场取证」' },
        { tier: 'pass', mods: {}, text: '再催一次，让内勤每周去问' },
        { tier: 'poor', mods: {}, text: '先凑合用，坏了的那三台就不带了' }
      ]
    },
    {
      id: 'samr.C7.c', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '月度执法数据要报，立案数和结案数怎么也对不上',
      body: '上级要报本月执法统计，你手上的台账立案数和{place}报上来的对不上，结案数比立案数还多两件。内勤说是上月补录的，具体哪件说不清。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐案核对立案、结案、撤案三种状态，找出跨月补录的两件并在报表附注说明' },
        { tier: 'good', mods: {}, text: '把台账和系统对一遍，对不上的先按系统数报' },
        { tier: 'pass', mods: {}, text: '按台账报，附注写「数据以系统为准」' },
        { tier: 'poor', mods: {}, text: '把结案数改成和立案数一样，先报上去' }
      ]
    },

    /* ==================== court 法院 ==================== */
    {
      id: 'court.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '下个月的排期表要出来，三件案子抢同一个开庭日',
      body: '庭里下月排期由你先拟。三件{samr}案子都要排在{place}那周的周三，其中一件的代理人是从外地来的，另一件要等鉴定人。',
      slots: { samr: { kind: 'word', cluster: 'justice' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按审限紧迫程度和参与人档期排序，把外地代理人那件排在周初，鉴定人那件顺延并当日通知各方' },
        { tier: 'good', mods: {}, text: '先排审限最紧的一件，其余两件分到隔天并电话告知' },
        { tier: 'pass', mods: {}, text: '按收案先后排，撞了的往后顺延一周' },
        { tier: 'poor', mods: {}, text: '三件都排上，让书记员到时候再看谁来' }
      ]
    },
    {
      id: 'court.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '庭审开到一半，旁听席上有人举手机录像',
      body: '一件{samr}案子正在开庭，你发现旁听席上有人举着手机对着审判区。法警过去，对方说是家属、要留个证据，还说「网上都这么发」。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, text: '当庭告知法庭规则并要求删除，记录在案；拒不配合的暂扣设备、带离法庭，庭后按规定处理' },
        { tier: 'good', mods: {}, text: '当庭制止并要求收起手机，书记员记入笔录' },
        { tier: 'pass', mods: {}, text: '让法警提醒一句，庭继续开' },
        { tier: 'poor', mods: {}, text: '当作没看见，先把庭开完' }
      ]
    },
    {
      id: 'court.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '归档期限到了，卷宗里缺一份送达回证',
      body: '这件{samr}案子要归档，卷宗里送达回证少一份，当事人签收的那页找不到。书记员说可能夹在别的卷里，翻了两天没找到。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, text: '查送达登记簿和邮寄回执补一份情况说明入卷，缺页如实注明，同时把归档前逐项核对做成清单' },
        { tier: 'good', mods: {}, text: '写情况说明附卷，注明回证缺失并已核实送达' },
        { tier: 'pass', mods: {}, text: '先归档，缺的那页等找到再补' },
        { tier: 'poor', mods: {}, text: '照别的案子的回证抄一份放进去' }
      ]
    },
    {
      id: 'court.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '结案率考核排到末位，要写一份情况说明',
      body: '全院通报里本庭结案率排末位，要求书面说明。你知道其中两件是等鉴定、三件是新收的复杂案，但通报只看数字。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把未结案件按原因分类写清，附每件下一步节点和预计结案月，同时提鉴定环节的协调建议' },
        { tier: 'good', mods: {}, text: '逐案说明原因，附预计结案时间' },
        { tier: 'pass', mods: {}, text: '统一写「案情复杂、正在加紧审理」' },
        { tier: 'poor', mods: {}, text: '把能结的简易案子先结掉凑数，复杂的往后压' }
      ]
    },

    /* ==================== culture 文化广电旅游 ==================== */
    {
      id: 'culture.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '送戏下乡的场次要报，村里说去年的戏还没来',
      body: '今年{place}送戏下乡要报场次和剧目，你翻台账发现去年报的十二场里，有四个村签收单是同一笔迹。今年村里已经在问「今年到底来不来」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按村逐一核实去年实际演出情况，今年排期按需求排到自然村，签收改为现场照片+村干部签字' },
        { tier: 'good', mods: {}, text: '今年排期覆盖那四个村，签收单要求附现场照片' },
        { tier: 'pass', mods: {}, text: '照去年的名单报，签收单还按老办法' },
        { tier: 'poor', mods: {}, text: '场次报满就行，具体哪个村让剧团自己看着办' }
      ]
    },
    {
      id: 'culture.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '景区里有商户强买强卖，游客当场打了投诉电话',
      body: '{place}景区一家卖工艺品的店，游客说试戴之后被要求买下。你和同事到现场，店主说「戴了就得买」，游客的手机还在录像，围观的有二十多人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场调取监控、做双方笔录，责令退还并当场告知投诉渠道；同步报市场监管联合处理，当天在景区公示处理结果' },
        { tier: 'good', mods: {}, text: '责令店主当场退款，做一份现场记录，告知游客可继续投诉' },
        { tier: 'pass', mods: {}, text: '劝双方各让一步，退一半了事' },
        { tier: 'poor', mods: {}, text: '让景区自己处理，你们先走' }
      ]
    },
    {
      id: 'culture.C5.a', affair: 'service', phase: 5, roles: ['C', 'D', 'E'], size: 1, cluster: 'culture',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '非遗传承人补助要发，名单上有一位已经过世',
      body: '非遗传承人年度补助{money}要发，名单里一位老艺人去年冬天过世了，家属来问能不能领；另一位常年在外地，电话打不通。',
      slots: { money: { kind: 'money', size: 1 }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按规定核实继承人身份办理一次性补助，在外那位按公示+邮寄方式通知，全流程留痕并报上级备案' },
        { tier: 'good', mods: {}, text: '过世那位按规定办，另一位先公示{days}，逾期视为放弃' },
        { tier: 'pass', mods: {}, text: '过世那位先不发，其余照名单发' },
        { tier: 'poor', mods: {}, text: '名单照原样报，钱按名单打过去' }
      ]
    },
    {
      id: 'culture.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文化产业营收要报，几家规上企业电话都打不通',
      body: '上级要报本季度文化产业营收，{place}几家规上企业的报表没交。打电话没人接，微信不回，分管领导问「数从哪来」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐家上门核实，交不了的书面说明原因，报表按已核实企业汇总并注明缺口和核查方式' },
        { tier: 'good', mods: {}, text: '上门跑一遍，能要到的要，要不到的按上季度数估并注明' },
        { tier: 'pass', mods: {}, text: '按上季度数填，注明「预计」' },
        { tier: 'poor', mods: {}, text: '直接按两位数增长估一个数报上去' }
      ]
    },

    /* ==================== fsr 金融监管 ==================== */
    {
      id: 'fsr.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '小贷公司分类评级要评，材料交上来的都是复印件',
      body: '{place}十几家小贷公司要做分类评级，交上来的报表全是复印件，有几家连公章都没盖。领导说评级结果要报省里，评错了要担责。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '要求补交盖章原件并对关键数据交叉核对，现场抽查两家账簿，评级依据逐项留档' },
        { tier: 'good', mods: {}, text: '要求一周内补交盖章件，先按现有数据评' },
        { tier: 'pass', mods: {}, text: '按复印件评，注明「材料以企业报送为准」' },
        { tier: 'poor', mods: {}, text: '参照去年评级结果，微调一下报上去' }
      ]
    },
    {
      id: 'fsr.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '社区里有人在推「养老理财」，听课的都是老人',
      body: '接到举报说{place}一个社区活动室每天上午讲课，推销养老理财，说年化八个点。你和同事过去，门口有人登记，里面坐了三十多位老人，讲课的人在收拾电脑。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场固定宣传材料和登记表，劝离老人并按线索上报处置，涉嫌非法集资的当日移送' },
        { tier: 'good', mods: {}, text: '现场取证、登记组织者身份，劝老人回去，把材料带回来报上级' },
        { tier: 'pass', mods: {}, text: '口头警告组织者，让他们别在这里搞' },
        { tier: 'poor', mods: {}, text: '看没有实际收钱，登记个情况就走了' }
      ]
    },
    {
      id: 'fsr.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '风险线索台账要清，一半线索只写了「已关注」',
      body: '处里自查发现风险线索台账一百三十七条里，有二十多条处置意见是「已关注、持续跟踪」，没有下一步动作，也没有跟进日期。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐条补写核查结论、责任人和下次核查时点，能销号的销号，不能销号的定人定责定期限' },
        { tier: 'good', mods: {}, text: '先给每条填一个跟进日期和责任人，再逐条处理' },
        { tier: 'pass', mods: {}, text: '统一改成「正在核实中」' },
        { tier: 'poor', mods: {}, text: '把没动作的线索直接销号，台账就干净了' }
      ]
    },
    {
      id: 'fsr.C7.c', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '非法集资月报要报，街道报上来的全是「无」',
      body: '{place}非法集资风险月报，辖区街道全报「未发现」。但上个月刚有一家门店被投诉，就在其中一个街道。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '把投诉案件和街道报表对照，写清差异并要求街道重新核实，报表附差异说明' },
        { tier: 'good', mods: {}, text: '让涉及的那个街道重新报，其余照原样汇总' },
        { tier: 'pass', mods: {}, text: '按街道报的汇总，附注「数据来源为街道报送」' },
        { tier: 'poor', mods: {}, text: '照抄上月，改个日期报上去' }
      ]
    },

    /* ==================== housing 住建 ==================== */
    {
      id: 'housing.C1.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '老旧小区改造的清单要定，六个小区只能报三个',
      body: '{place}老旧小区改造指标下来，六个小区报上来都要改。局里让你先拿出排序意见，其中一个小区去年已经列入过，另一个只有两栋楼。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按楼龄、管网状况、居民同意率打分排序，去年列入的说明进展，两个小区并成一个片区报' },
        { tier: 'good', mods: {}, text: '按居民同意率和楼龄排，去年列入的顺延到下一批' },
        { tier: 'pass', mods: {}, text: '按街道上报顺序取前三个' },
        { tier: 'poor', mods: {}, text: '按谁来找得多就报谁' }
      ]
    },
    {
      id: 'housing.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工地围挡倒了一段，旁边就是小区出入口',
      body: '巡查时发现{place}一个在建项目的围挡倒了十来米，正好在小区的出入口，居民绕着走。施工方说材料明天才到，先拿彩条布挡一下。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场下达整改通知，要求今日恢复围挡并设警示、清出人行通道，拍照留证并约定复查时间' },
        { tier: 'good', mods: {}, text: '要求今晚前恢复，做现场记录，明天来复查' },
        { tier: 'pass', mods: {}, text: '提醒施工方注意安全，让他们尽快修' },
        { tier: 'poor', mods: {}, text: '记一下就算了，反正明天就好' }
      ]
    },
    {
      id: 'housing.C5.b', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '竣工验收备案压了十几件，缺的都是同一份材料',
      body: '窗口积压的竣工验收备案有六十多件，卡在同一份「消防验收意见」上。企业来回跑，有人已经在问能不能先备案后补。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '梳理缺件清单一次性告知，与消防部门建立并联核查，符合容缺条件的按规定先行受理并留档' },
        { tier: 'good', mods: {}, text: '逐件电话告知缺件，符合容缺的先行受理' },
        { tier: 'pass', mods: {}, text: '在窗口贴一张缺件说明，让企业自己看' },
        { tier: 'poor', mods: {}, text: '没有消防意见就不收，让企业自己去找消防' }
      ]
    },
    {
      id: 'housing.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '保障房分配进度要报，还有几十套空着',
      body: '上级要报保障房分配进度，{place}还有几十套空置。台账上写着「轮候家庭资格复核中」，但复核的电话记录只有三条。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '把轮候家庭逐户联系并记录结果，失联的按程序公示，逾期未选的依规处理，空置原因实事求是上报' },
        { tier: 'good', mods: {}, text: '先把轮候家庭电话打一遍，再按实际数报进度' },
        { tier: 'pass', mods: {}, text: '照台账报，注明「复核中」' },
        { tier: 'poor', mods: {}, text: '把空置数抹掉，按满额报' }
      ]
    },

    /* ==================== hrss 人社 ==================== */
    {
      id: 'hrss.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '技能培训的班次要排，报名的和来上课的不是一批人',
      body: '{place}今年技能培训任务要分解到班次，去年开班{place}期，结业率不到六成。有培训机构报上来的名单，一半是同一个手机号。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按实际结业率和就业去向重新核定培训机构名额，报名名单交叉核验，把结业率写进协议' },
        { tier: 'good', mods: {}, text: '今年名额按去年结业率折算，名单要求提供身份证号' },
        { tier: 'pass', mods: {}, text: '照去年的分配办法排班' },
        { tier: 'poor', mods: {}, text: '谁报得快就给谁，先把任务数凑够' }
      ]
    },
    {
      id: 'hrss.C4.c', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '十几个人堵在办事大厅门口，说工地欠了三个月工资',
      body: '早上刚开门，{place}一个项目的十几名工人到大厅要工资，说包工头上个月就联系不上了。有人情绪激动，把安全帽扔在地上。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '先分开登记诉求和欠薪金额，当场联系总包和建设单位核实用工关系，能立案的当日立案并出具受理回执' },
        { tier: 'good', mods: {}, text: '登记诉求，联系总包来人，约定三日内答复' },
        { tier: 'pass', mods: {}, text: '让他们填表，回去等通知' },
        { tier: 'poor', mods: {}, text: '说这不归人社管，让他们去找住建' }
      ]
    },
    {
      id: 'hrss.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保窗口的自助机又坏了，排队排到门外',
      body: '大厅两台自助查询机坏了一台，维修要走采购流程，报上去{money}还没批。窗口前排到门外，有人开始骂「办个事要半天」。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '先启用手工查询和预约分流，把维修单按急件重报，同时在门口贴出办理指引和预计时长' },
        { tier: 'good', mods: {}, text: '加开一个窗口，维修单再催一次' },
        { tier: 'pass', mods: {}, text: '让大家排队，坏了也没办法' },
        { tier: 'poor', mods: {}, text: '把坏机器先搬走，装作没有这台' }
      ]
    },
    {
      id: 'hrss.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '城镇新增就业要报，几个乡镇的数一模一样',
      body: '月度就业报表汇总上来，{place}三个乡镇的新增就业数一模一样，都是整数。分管领导看了问「这是数还是估的」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回三个乡镇重新核实，说明数据来源和统计口径，报表附核查记录' },
        { tier: 'good', mods: {}, text: '给三个乡镇打电话，按实际数改过来再报' },
        { tier: 'pass', mods: {}, text: '按原数报，附注「乡镇报送」' },
        { tier: 'poor', mods: {}, text: '把三个数稍微改得不一样，看起来正常' }
      ]
    },

    /* ==================== mee 生态环境 ==================== */
    {
      id: 'mee.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'tech',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '排污许可年度执行报告要催，一半企业没交',
      body: '{place}应提交排污许可执行报告的企业有一半没交，名单里还有两家已经停产。局里要求月底前完成，逾期要处罚。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按在产、停产、注销分类处置，在产的逐户上门催报并告知后果，停产的按规定办理变更' },
        { tier: 'good', mods: {}, text: '先打电话催一遍，逾期的下整改通知' },
        { tier: 'pass', mods: {}, text: '在工作群里发个通知，到期没交的记一下' },
        { tier: 'poor', mods: {}, text: '按系统里有的数据汇总，没交的先空着' }
      ]
    },
    {
      id: 'mee.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'tech',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '夜里有人反映异味，白天到现场什么也闻不到',
      body: '群众连续{place}天反映夜里十点后有刺鼻气味。你白天去{place}那家厂，车间正常生产，闻不到异常；厂长说「设备都是好的，你们随便查」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '安排夜间突击检查并带便携检测设备，同步核查治污设施运行记录和用电数据，固定证据' },
        { tier: 'good', mods: {}, text: '今晚安排一次夜查，先看治污设施开没开' },
        { tier: 'pass', mods: {}, text: '做一份现场检查记录，写「未发现异常」' },
        { tier: 'poor', mods: {}, text: '让企业自己写个说明交上来' }
      ]
    },
    {
      id: 'mee.C5.a', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '监测站的设备要校准，报告下个月就要用',
      body: '空气自动监测站有两台设备超期未校准，第三方说校准要排到下下月。下个月正好赶上上级检查，数据要用来出报告。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '书面催第三方按合同时限校准，同时申请备用设备，报告里如实标注数据来源和校准状态' },
        { tier: 'good', mods: {}, text: '催第三方加急，报告里注明设备校准情况' },
        { tier: 'pass', mods: {}, text: '先用现有数据出报告，校准的事后补' },
        { tier: 'poor', mods: {}, text: '把超期校准的记录改一下日期' }
      ]
    },
    {
      id: 'mee.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '环境质量月报要出，这个月的数据突然好转三成',
      body: '月报数据出来，{place}空气优良率比上月高了三成，但同期工地和车流都没减。分管领导让你先查明原因再定稿。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '核对监测点位、设备状态和气象条件，查明是否有站点故障或降雨影响，结论写进月报说明' },
        { tier: 'good', mods: {}, text: '先查设备有没有异常，没问题就照数报' },
        { tier: 'pass', mods: {}, text: '照数报，不加说明' },
        { tier: 'poor', mods: {}, text: '数据太好反而显眼，往下调一点再报' }
      ]
    },

    /* ==================== natres 自然资源 ==================== */
    {
      id: 'natres.C1.c', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '耕地保护图斑要核查，一半图斑落在老宅基地上',
      body: '{place}下发一批耕地非农化图斑要逐块核查，你打开影像发现不少图斑压在十几年前的老宅基地上，村里说「这房子我爷爷就在住」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐块现场核实并留存影像，属历史宅基地的按程序举证上报调整，新生违法占用的单独立案' },
        { tier: 'good', mods: {}, text: '先跑一遍现场，把历史形成和新增的分开登记' },
        { tier: 'pass', mods: {}, text: '按影像判读填报，说明写「待核实」' },
        { tier: 'poor', mods: {}, text: '把图斑位置往空地挪一挪，先核销' }
      ]
    },
    {
      id: 'natres.C4.c', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '地里已经在打地基了，村里说「我们同意过的」',
      body: '巡查发现{place}一块耕地被推平打地基，占地有两三亩。村干部说这是村里开会同意的，用来建仓储，「反正是荒地」。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场制止并下达停工通知，固定占地测绘和影像证据，同时告知村集体依法申请用地手续的路径，涉嫌违法的移送' },
        { tier: 'good', mods: {}, text: '先下停工通知，测量面积，让村里来谈' },
        { tier: 'pass', mods: {}, text: '口头制止，让他们先停一停' },
        { tier: 'poor', mods: {}, text: '村里都同意了，登记个情况就走' }
      ]
    },
    {
      id: 'natres.C5.c', affair: 'service', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'archive',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '不动产登记压件多，缺的多是一份继承证明',
      body: '登记中心积压三百多件，卡在继承材料上。窗口说很多老人来办，子女在外地，公证一趟要跑几百公里，有人已经来了三趟。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '梳理可容缺受理的情形，推行告知承诺并明确核查方式，一次性告知材料清单，特殊群体上门办' },
        { tier: 'good', mods: {}, text: '对符合告知承诺条件的先受理，其余逐件电话告知' },
        { tier: 'pass', mods: {}, text: '在窗口贴一张材料清单，让群众自己看' },
        { tier: 'poor', mods: {}, text: '材料不齐一律不收，让他们去公证' }
      ]
    },
    {
      id: 'natres.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '土地供应率要报，供出去的地有一半还没动工',
      body: '{place}年度土地供应率要报，台账显示已供地{place}宗，实际开工的不到一半。有的企业拿地两年，围挡一立就没了下文。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐宗核实开竣工状态，按闲置原因分类并提出处置意见，报表如实反映并附处置计划' },
        { tier: 'good', mods: {}, text: '逐宗打电话核一下，按实际开工数报' },
        { tier: 'pass', mods: {}, text: '按供地数报，附注「开工情况待核」' },
        { tier: 'poor', mods: {}, text: '只报供地数，不提开工率' }
      ]
    }
  ];

  /* 条线归属：id 前缀即条线名（samr.* → samr），addTemplates 需要 line 字段 */
  MORE2.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });
  ST.content.addTemplates(MORE2);
})(window.ST);
