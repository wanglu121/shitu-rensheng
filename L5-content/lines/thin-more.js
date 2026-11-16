/* ==========================================================================
 * L5-content/lines/thin-more.js —— 薄条线补充库（第二批）
 *
 * 为什么要有这个文件（用户 m10955③「事件模板、语料、事件实例你处理得还不是很好」）：
 *   654 张模板里，samr/court/culture/fsr/housing/hrss/mee/natres/npc/power/
 *   proc/prop/tax/tobacco/united/superv 这 17 条线，一个县级科员（C 角色，
 *   阶段闸门 [1,4,5,7]）能推的只有 3~5 张，一个月要 6 件、模板冷却 2 个月，
 *   于是只能靠 dept 通用事务凑数 —— 玩家看到的全是「收文、归档、报销、月报」，
 *   观感就是「跟我这个部门没关系」。
 *
 * 口径：
 *   · 只补 C 角色可推的阶段（1 动议 / 4 审批执行 / 7 总结上报），
 *     每线 3 张，id 用 .b 后缀，与既有 .a 不冲突；
 *   · 内容是**本部门业务**，不写跨条线的工程/审判/预算事；
 *   · 能同时给副科（D）办的写 roles:['C','D']，D 的阶段闸门含 1/4，
 *     但不含 7，所以 C7 只有 C；
 *   · 语料只留最少的槽位（{place}/{days}/{amount}/{dept}），
 *     实例层再由 instantiate 代入具体地名、金额、期限。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* 模块内先落到局部数组，末尾统一补 line 字段再入库 —— id 前缀就是条线名
   * （samr.C1.b → samr、npc.C4.b → npc）。缺 line 会被一律当成 gov 通用线，
   * 等于这 48 张专业事务永远抽不到（用户 m10955③）。 */
  var MORE = [

    /* ==================== samr 市场监督管理 ==================== */
    {
      id: 'samr.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '「双随机」抽查名单要报，底库里一半是僵尸户',
      body: '上级要本月{samr}抽查名单，系统自动生成的名单里，有的企业三年前就注销了，有的同一地址挂了五个执照。真要照着名单去查，一半人找不到。',
      slots: { samr: { kind: 'word', cluster: 'supply' } },
      opts: [
        { tier: 'great', mods: {}, text: '把底库和登记系统对一遍，剔掉注销与重复主体，把「名单不准」写成一条问题报上去' },
        { tier: 'good', mods: {}, text: '手工筛一遍明显异常的，其余照名单报，附一句说明' },
        { tier: 'pass', mods: {}, text: '照系统名单直接报，注明「以系统生成为准」' },
        { tier: 'poor', mods: {}, text: '从去年的名单里改几个名字交上去' }
      ]
    },
    {
      id: 'samr.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人举报一家小作坊无证加工，现场只有一间民房',
      body: '举报人说里面做腌菜往外批发外面的餐馆。你和同事过去，门开着，屋里摆着塑料桶和封口机，主人说是自家吃的，一年做不了几缸。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'supply' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场拍照取证、做询问笔录，查清有没有对外销售，该责令停产的依法下达，同时告知办证路径' },
        { tier: 'good', mods: {}, text: '当场责令停止加工，留一份检查记录，让他限期来办证' },
        { tier: 'pass', mods: {}, text: '口头警告，让他把东西收了，回去写个情况汇报' },
        { tier: 'poor', mods: {}, text: '看是自家吃的，登记一下就走了' }
      ]
    },
    {
      id: 'samr.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '抽检不合格的线索要移送，检验报告的口径对不上',
      body: '这批{samr}抽检有三份不合格，承办人说报告上的判定依据和国标版本不一致，直接移送怕被退回，不移送又要超期。',
      slots: { samr: { kind: 'word', cluster: 'supply' } },
      opts: [
        { tier: 'great', mods: {}, text: '让承检机构出具判定依据说明，核清适用标准版本，附在移送材料里一并报' },
        { tier: 'good', mods: {}, text: '先移送，材料里注明「判定依据待承检机构补充」' },
        { tier: 'pass', mods: {}, text: '等承检机构自己改好报告再移送' },
        { tier: 'poor', mods: {}, text: '把不合格的三份先压着，报「未发现不合格」' }
      ]
    },

    /* ==================== court 法院 ==================== */
    {
      id: 'court.C1.b', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '诉前调解的案件要分流，卷宗堆了半人高',
      body: '立案庭转来一批{samr}纠纷，要求先做诉前调解。卷宗里有的连被告地址都没写全，有的当事人已经来过三趟。庭长让你先分个类，说别把能调的拖成诉讼。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, text: '按纠纷类型和当事人意愿分类，地址不全的先补，可调的排期，不可调的当天回转立案' },
        { tier: 'good', mods: {}, text: '按案由分成几摞，能联系上的先打电话问意愿' },
        { tier: 'pass', mods: {}, text: '照收案顺序编号，一摞摞往下转' },
        { tier: 'poor', mods: {}, text: '先放着，等当事人自己来问' }
      ]
    },
    {
      id: 'court.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '传票送不出去，被告的地址是两年前的',
      body: '一件{samr}案子的传票退回两次，电话停机，社区说人早搬走了。审限在走，公告送达要登报缴费，办案人问你怎么办。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, text: '把送达经过逐次记录在卷，走访社区和户籍地取证，穷尽常规方式后再报请公告送达' },
        { tier: 'good', mods: {}, text: '再跑一趟户籍地，找邻居做个笔录，然后报公告' },
        { tier: 'pass', mods: {}, text: '直接报公告送达，费用让原告先垫' },
        { tier: 'poor', mods: {}, text: '把案子先搁着，等审限快到了再说' }
      ]
    },
    {
      id: 'court.C7.b', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '长期未结案被通报，要写清每一件的原因',
      body: '审管办通报里，本庭有三件超六个月未结，要求逐案说明。有的在等鉴定，有的在等另案结果，还有一件是办案人自己忘了排期。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'judge' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐案写明未结原因和下一步节点，自己庭里那件漏排期的如实写，并提排期提醒机制' },
        { tier: 'good', mods: {}, text: '按实际情况逐案写清，漏排期那件写成「承办人疏忽」' },
        { tier: 'pass', mods: {}, text: '统一写「案情复杂、正在审理」' },
        { tier: 'poor', mods: {}, text: '把漏排期那件临时结掉，凑够数字' }
      ]
    },

    /* ==================== culture 文化广电旅游 ==================== */
    {
      id: 'culture.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '非遗项目申报要摸底，传承人已经七十多',
      body: '上级要报一批{samr}非遗代表性项目。你下去看，两个项目的老艺人都在七十以上，徒弟只有一个，还是自家侄子，一年演不了几场。',
      slots: { samr: { kind: 'word', cluster: 'culture' } },
      opts: [
        { tier: 'great', mods: {}, text: '把传承谱系、活动记录、徒弟情况都摸清，一并报上去并申请传承人补助与传习场地' },
        { tier: 'good', mods: {}, text: '按申报要求把材料做齐，注明传承人年龄与后继乏人' },
        { tier: 'pass', mods: {}, text: '照往年模板填表，把人数和场次估一个数' },
        { tier: 'poor', mods: {}, text: '挑两个看着热闹的项目报，省得麻烦' }
      ]
    },
    {
      id: 'culture.C4.b', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '游客投诉景区强制消费，执法要当场取证',
      body: '游客说在{samr}景区被导游带进店，不买不让上车。你到现场，店里的监控只存七天，导游说游客自愿，游客已经跟团走了。',
      slots: { samr: { kind: 'word', cluster: 'culture' } },
      opts: [
        { tier: 'great', mods: {}, text: '先固定监控和购物小票，电话回访游客做笔录，同步查旅行社行程单，该立案的立案' },
        { tier: 'good', mods: {}, text: '调监控、问店员，让店里出书面说明，回去报立案' },
        { tier: 'pass', mods: {}, text: '现场口头警告，让店里写个保证书' },
        { tier: 'poor', mods: {}, text: '游客都走了，登记一下结案' }
      ]
    },
    {
      id: 'culture.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文保单位巡查台账要交，三处修缮一直没动',
      body: '年度巡查台账要报，{samr}三处文保单位的修缮从去年立项到现在没开工，理由是资金没下来。台账上总不能写「未开工」三个字交上去。',
      slots: { samr: { kind: 'word', cluster: 'culture' } },
      opts: [
        { tier: 'great', mods: {}, text: '把三处的立项、资金、卡点逐项写清，附现状照片，同时报请列入下年度计划' },
        { tier: 'good', mods: {}, text: '如实写进展与原因，把资金问题点出来' },
        { tier: 'pass', mods: {}, text: '写「正在推进前期工作」' },
        { tier: 'poor', mods: {}, text: '抄去年的台账，改个日期' }
      ]
    },

    /* ==================== fsr 金融监督管理 ==================== */
    {
      id: 'fsr.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '小贷公司分类监管评级要填底表，数据对不上',
      body: '评级底表要报十七家小贷公司的资本、不良、涉诉情况。有两家报上来的不良率是零，但你从法院那边听说他们今年有十几起借款纠纷。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, text: '调他们的放贷台账与涉诉清单核对，数据不符的书面要求说明，按实际填报并注明差异' },
        { tier: 'good', mods: {}, text: '打电话让他们重报，把涉诉情况写进备注' },
        { tier: 'pass', mods: {}, text: '先照他们报的填，备注「以企业报送为准」' },
        { tier: 'poor', mods: {}, text: '两家都填零，省得核' }
      ]
    },
    {
      id: 'fsr.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人举报以「养老理财」名义吸收资金',
      body: '举报的是{samr}一家没在名单里的公司，门店挂着「健康管理」，里面摆着宣传单，说年化八个点、保本。来听的都是小区里的老人。',
      slots: { samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场取证宣传材料与收款账户，登记参与老人信息，同步报处非办与公安，先控住继续吸存' },
        { tier: 'good', mods: {}, text: '把宣传单和台账带走，让负责人来谈话，回去报线索' },
        { tier: 'pass', mods: {}, text: '提醒现场老人别投钱，让公司自己整改' },
        { tier: 'poor', mods: {}, text: '不属于持牌机构，转给市场监管局就算了' }
      ]
    },
    {
      id: 'fsr.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '非法集资风险排查月报，街道报上来的都是「无」',
      body: '七个街道这个月全报「未发现风险」。上个月刚在其中一个街道冒出一起案子，你手上还有三条12345的线索没落地。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, text: '把三条线索逐条落地写进月报，附街道零报告与实情的对比，提出网格排查要求' },
        { tier: 'good', mods: {}, text: '把三条线索的核查结果写进去，月报里点一句「街道报送质量待提高」' },
        { tier: 'pass', mods: {}, text: '照街道报的汇总，把三条线索留到下月' },
        { tier: 'poor', mods: {}, text: '月报写「辖区金融秩序总体平稳」' }
      ]
    },

    /* ==================== housing 住房和城乡建设 ==================== */
    {
      id: 'housing.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '老旧小区改造项目库要摸底，居民意见两派',
      body: '十一个小区报上来要改，有的想加电梯，有的一楼坚决不同意；有的要停车位，有的嫌占了绿化。让你先摸清底数再排序。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐小区开议事会记录诉求，按管线老化程度与居民同意率排序，把分歧项单列' },
        { tier: 'good', mods: {}, text: '发问卷摸底，按同意率排个序，分歧大的先放后面' },
        { tier: 'pass', mods: {}, text: '按街道报的顺序报上去' },
        { tier: 'poor', mods: {}, text: '挑两个条件好的小区报，容易出成绩' }
      ]
    },
    {
      id: 'housing.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '征收补偿协议签不下来，一户老人死活不签',
      body: '征收项目红线内还剩一户，老人八十多，说住了四十年，补偿款买不起同地段的房。项目等这一户，工期已经压了两个月。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, text: '上门把补偿方式、安置房源、过渡费一项项算给老人听，联系其子女一起谈，形成书面协商记录' },
        { tier: 'good', mods: {}, text: '再谈一次，把可选的安置房源带去看，谈成什么样都记录' },
        { tier: 'pass', mods: {}, text: '按程序下达补偿决定，走下一步' },
        { tier: 'poor', mods: {}, text: '让施工队先把周围围起来，逼一逼' }
      ]
    },
    {
      id: 'housing.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '保障房分配公示被质疑，名单里有个熟人',
      body: '{samr}批次保障房分配名单公示后，网上有人贴出其中一户的车辆信息。你查了一下，那户的申请材料是齐全的，但车确实不便宜。',
      slots: { samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, text: '立即启动复核，调车辆登记与家庭收入材料，不符合条件的按规定取消并公示，同时公开复核流程' },
        { tier: 'good', mods: {}, text: '把这户先移出名单复核，向公众回复「已启动核查」' },
        { tier: 'pass', mods: {}, text: '回复说「申请材料符合规定」，不作处理' },
        { tier: 'poor', mods: {}, text: '删帖、压热度，公示期一过就定' }
      ]
    },

    /* ==================== hrss 人力资源和社会保障 ==================== */
    {
      id: 'hrss.C1.b', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农民工工资保证金台账要核，三个项目没缴',
      body: '{samr}在建项目里，有三个的工资保证金一直没到位，理由是资金紧张。台账要报，劳动监察那边说这三个项目去年就有过欠薪投诉。',
      slots: { samr: { kind: 'word', cluster: 'livelihood' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐个下达限期缴纳通知，把欠薪投诉记录一并附上，同步通报住建部门限制其投标' },
        { tier: 'good', mods: {}, text: '电话催缴并记录，台账里如实注明未缴' },
        { tier: 'pass', mods: {}, text: '台账先填「正在办理」' },
        { tier: 'poor', mods: {}, text: '按项目单位口头承诺填「已缴」' }
      ]
    },
    {
      id: 'hrss.C4.b', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '十几个人来投诉欠薪，包工头电话已经停机',
      body: '他们在{samr}一个工地干了四个月，说总共欠了二十多万。总包说钱已经付给包工头，包工头人找不到，工人手上只有一张手写的工时单。',
      slots: { samr: { kind: 'word', cluster: 'livelihood' } },
      opts: [
        { tier: 'great', mods: {}, text: '先给工人做笔录固定证据，调总包的付款凭证与分包合同，按总包先行垫付的规定立案处理' },
        { tier: 'good', mods: {}, text: '登记投诉、收工时单，联系总包来对账，能垫的先垫一部分' },
        { tier: 'pass', mods: {}, text: '让工人去法院起诉包工头，登记结案' },
        { tier: 'poor', mods: {}, text: '说人找不到没法办，让工人下个月再来' }
      ]
    },
    {
      id: 'hrss.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保缴费基数申报月报，有几家报得明显偏低',
      body: '月报里{samr}几家企业，人均申报基数按最低档报，但他们的招聘广告上写的工资比这高不少。稽核说要抽几家，让你先出名单。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, text: '把招聘信息、个税申报与实际缴费比对，列出差异最大的几家作为稽核对象，附证据' },
        { tier: 'good', mods: {}, text: '按申报基数与行业平均的偏离排序，抽前几家' },
        { tier: 'pass', mods: {}, text: '随机抽几家报上去' },
        { tier: 'poor', mods: {}, text: '月报写「申报情况总体正常」' }
      ]
    },

    /* ==================== mee 生态环境 ==================== */
    {
      id: 'mee.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '排污许可登记底数要核，名单里有一批小厂没登记',
      body: '上级要{samr}排污单位底数。系统里登记的是一批规模企业，你下去转，河边还有十几家小加工点，连名字都没有。',
      slots: { samr: { kind: 'word', cluster: 'agri_water' } },
      opts: [
        { tier: 'great', mods: {}, text: '按片区逐个走访建台账，能登记的指导登记，属「散乱污」的列入整治清单' },
        { tier: 'good', mods: {}, text: '把走访到的都记下来，先报底数，登记的事分批发' },
        { tier: 'pass', mods: {}, text: '照系统数据报，备注「以登记为准」' },
        { tier: 'poor', mods: {}, text: '少报几家，免得以后被追着整改' }
      ]
    },
    {
      id: 'mee.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '夜里有人投诉异味，白天去看什么都没有',
      body: '投诉说{samr}附近半夜有味，像烧塑料。你白天去，厂里在正常生产，闻不出什么；问周边住户，都说凌晨两三点最重。',
      slots: { samr: { kind: 'word', cluster: 'agri_water' } },
      opts: [
        { tier: 'great', mods: {}, text: '安排夜间突击检查并带便携检测设备，查其废气处理设施运行记录与夜间用电量' },
        { tier: 'good', mods: {}, text: '约一次夜间检查，叫上所里一起，现场取样' },
        { tier: 'pass', mods: {}, text: '白天检查一遍，回复投诉人「未发现异常」' },
        { tier: 'poor', mods: {}, text: '让企业自己写个情况说明存档' }
      ]
    },
    {
      id: 'mee.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '环境质量月报数据比上月好看太多，监测站说仪器校准过',
      body: '月报里{samr}的指标这个月突然降了三成，监测站解释是月初校准了设备。上个月同一台设备刚校准过。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, text: '调校准记录与原始数据比对，要求监测站书面说明，数据存疑的按月报如实标注' },
        { tier: 'good', mods: {}, text: '让监测站补一份说明，月报里加注' },
        { tier: 'pass', mods: {}, text: '照监测站数据报，不做说明' },
        { tier: 'poor', mods: {}, text: '把好看的那版先报上去，等问起来再说' }
      ]
    },

    /* ==================== natres 自然资源 ==================== */
    {
      id: 'natres.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '耕地「非农化」图斑要核，有一片是十年前的厂房',
      body: '四十三个图斑下发，其中一片是十几年前的旧厂房，占地不小，现在的经营者是租的。图上要求核实并整改。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'agri_water' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场核实并调历史用地手续，属历史遗留的单独立卷，提出分类处置意见' },
        { tier: 'good', mods: {}, text: '拍照核实、查土地档案，把情况写清报上去' },
        { tier: 'pass', mods: {}, text: '按图斑填报「已核实」' },
        { tier: 'poor', mods: {}, text: '先报「不存在」，等复查再说' }
      ]
    },
    {
      id: 'natres.C4.b', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人在地里打地基，说是村里同意的',
      body: '{samr}一块耕地上已经在浇混凝土，说是要建仓库。村里说这是集体研究同意的，用地手续「正在办」。',
      slots: { samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场下达责令停止违法行为通知书，勘测面积固定证据，同步告知补办手续的法定路径' },
        { tier: 'good', mods: {}, text: '叫停施工，拍照丈量，回去报立案' },
        { tier: 'pass', mods: {}, text: '让村里先出个书面说明，等手续办好再说' },
        { tier: 'poor', mods: {}, text: '村里都同意了，登记一下就走' }
      ]
    },
    {
      id: 'natres.C5.b', affair: 'clerical', phase: 5, roles: ['C', 'D'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '补充耕地指标要交易，指标从哪来还没说清',
      body: '有个项目要占补平衡，需要{samr}万亩补充耕地指标。手上有几家说能提供，来源有的是复垦，有的是「荒地开发」，价格差得远。',
      slots: { samr: { kind: 'count', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, text: '逐块现场核实地类与复垦验收材料，指标入库后再走交易，来源不清的一律不碰' },
        { tier: 'good', mods: {}, text: '要求提供方补齐验收文件，核过再报' },
        { tier: 'pass', mods: {}, text: '按报价低的先用，手续后补' },
        { tier: 'poor', mods: {}, text: '谁给的回扣多就用谁的指标' }
      ]
    },

    /* ==================== npc 民众代表大会民大常委会 ==================== */
    {
      id: 'npc.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '代表建议要分类交办，有几件没人愿意接',
      body: '本次会议收到一百三十七件建议，涉及道路、医保、学校三类。交办会上，两个部门都说其中几件不归自己管，会开完还有一件没落下去。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐件对照部门职责清单确定主办、协办，争议件提请主任会议协调，形成交办清单' },
        { tier: 'good', mods: {}, text: '按往年归口先分下去，争议的两件写进交办说明' },
        { tier: 'pass', mods: {}, text: '谁先表态就给谁，剩下的挂「待定」' },
        { tier: 'poor', mods: {}, text: '平均分一分，让各部门自己去扯' }
      ]
    },
    {
      id: 'npc.C4.b', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '视察发现的问题要转办，承办单位回复「已整改」',
      body: '上个月视察{samr}发现的三处隐患，承办单位回复都是「已整改完毕」，但代表说现场没变化。要求你核实后再归档。',
      slots: { samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, text: '组织代表回头看现场核实，未整改的退回重办并在常委会上报告' },
        { tier: 'good', mods: {}, text: '自己去现场看一遍，把实情写成核实意见' },
        { tier: 'pass', mods: {}, text: '按承办单位回复归档' },
        { tier: 'poor', mods: {}, text: '回复代表「已督促整改」，就此结案' }
      ]
    },
    {
      id: 'npc.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '常委会会议材料要汇编，有几份还没报上来',
      body: '会期定在下周，要汇编的材料还差三份。催了几次，两个部门说领导没签，一个说要等上级批复。印刷厂那边已经在催。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐个对接卡在哪一环，缺签的当天送到领导桌上，确实来不了的报主任会议调整议题' },
        { tier: 'good', mods: {}, text: '分头催，先把能印的印了，缺的先留页' },
        { tier: 'pass', mods: {}, text: '等齐了一起印，会前一天加急' },
        { tier: 'poor', mods: {}, text: '把去年的材料改改先用着' }
      ]
    },

    /* ==================== power 电网 ==================== */
    {
      id: 'power.C1.b', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '台区低电压排查，投诉集中在两个村',
      body: '入夏以来九个台区报低电压，主要集中在两个村。运维说变压器容量够，可能是线路末端太远。改造要排到下个季度。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, text: '实测末端电压与负荷曲线，先调相平衡、加装无功补偿应急，同步把改造需求报进项目库' },
        { tier: 'good', mods: {}, text: '现场测一遍，把两个村先报进改造计划' },
        { tier: 'pass', mods: {}, text: '回复投诉「已列入改造计划」' },
        { tier: 'poor', mods: {}, text: '让村里自己错峰用电' }
      ]
    },
    {
      id: 'power.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '计划停电通知没送到，一家冷库损失不小',
      body: '{samr}计划检修停电，公告发在公众号上。一家冷库说没看到，一库货坏了一半，找上门要赔偿。',
      slots: { samr: { kind: 'word', cluster: 'urban' } },
      opts: [
        { tier: 'great', mods: {}, text: '核查通知送达记录，按供用电合同与规定处理赔偿，同时把重要用户改为点对点通知' },
        { tier: 'good', mods: {}, text: '调出通知记录，向用户说明并协商部分补偿' },
        { tier: 'pass', mods: {}, text: '强调已公告，责任不在供电方' },
        { tier: 'poor', mods: {}, text: '拖着不答复，让对方自己去投诉' }
      ]
    },
    {
      id: 'power.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '供电可靠性月报，停电时长比上月少了一半',
      body: '月报里{samr}的户均停电时长比上月少了一半，但运维记录里这个月有两次大范围抢修。统计口径里把「计划停电」剔掉了。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, text: '按国标口径把计划与故障停电分开列示，月报附口径说明，避免误导' },
        { tier: 'good', mods: {}, text: '加一行「其中计划停电 X 小时」' },
        { tier: 'pass', mods: {}, text: '照系统数据报' },
        { tier: 'poor', mods: {}, text: '把两次抢修也算成计划停电' }
      ]
    },

    /* ==================== proc 检察院 ==================== */
    {
      id: 'proc.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '案件受理审查，卷宗里少了一份关键笔录',
      body: '五件移送来的案子，其中一件的讯问笔录只有一次，关键情节没问到。公安说人已经批捕，补充侦查要报延期。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, text: '列明补侦提纲退回补充侦查，把缺失情节逐条写清，同步告知期限' },
        { tier: 'good', mods: {}, text: '退补一次，提纲里写主要的三点' },
        { tier: 'pass', mods: {}, text: '先收下，让承办检察官自己看着办' },
        { tier: 'poor', mods: {}, text: '照现有材料往下走，缺的庭审再说' }
      ]
    },
    {
      id: 'proc.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '认罪认罚具结，被害人不同意量刑',
      body: '{samr}案子嫌疑人认罪认罚，量刑建议是缓刑。被害人来院里说，钱没赔够，坚决不同意，还带着一沓医药费单子。',
      slots: { samr: { kind: 'word', cluster: 'justice' } },
      opts: [
        { tier: 'great', mods: {}, text: '组织双方就赔偿调解，把被害人意见记入具结材料，调解不成的调整量刑建议' },
        { tier: 'good', mods: {}, text: '再谈一次赔偿，把被害人意见附卷' },
        { tier: 'pass', mods: {}, text: '按认罪认罚程序走，被害人意见另附' },
        { tier: 'poor', mods: {}, text: '告诉被害人这是检察院的决定，让他去法院说' }
      ]
    },
    {
      id: 'proc.C7.b', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '检察建议的落实情况要汇总，回复多是「已加强」',
      body: '今年发出的三十七份检察建议，回复率是百分之百，但内容大多是「已加强管理」「已组织学习」。有一份涉及安全监管的，被建议单位这个月又出了同类事故。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按回复实质内容分类，空洞回复的实地回访，同类事故的启动跟进监督并报上级院' },
        { tier: 'good', mods: {}, text: '把空洞回复的挑出来回访几家，汇总时点明' },
        { tier: 'pass', mods: {}, text: '按回复率汇总上报' },
        { tier: 'poor', mods: {}, text: '只写份数和回复率，内容不展开' }
      ]
    },

    /* ==================== prop 宣传部 ==================== */
    {
      id: 'prop.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新闻发布会的口径要准备，几个部门说法不一',
      body: '下周{samr}要开新闻发布会，涉及的三个部门各给了一份口径，对同一件事的表述不一样，有的说「个别现象」，有的说「正在整改」。',
      slots: { samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, text: '把三方口径逐条比对，事实部分统一由主管部门确认，统一表述后报审' },
        { tier: 'good', mods: {}, text: '开会碰一次，取一个折中说法' },
        { tier: 'pass', mods: {}, text: '按主要部门的说法定稿' },
        { tier: 'poor', mods: {}, text: '把三份拼在一起，谁的部分用谁的话' }
      ]
    },
    {
      id: 'prop.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一条短视频在网上传开，说的是本地一所学校',
      body: '{samr}的一条视频半天转了上万次，内容是家长和校方争执，画面只截了中间一段。教育局说情况另有起因，但还没核实完。',
      slots: { samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, text: '核实事实后统一回应，把完整经过与处理结果一次说清，同时联系平台标注信息' },
        { tier: 'good', mods: {}, text: '等教育局核实后发一则简短回应' },
        { tier: 'pass', mods: {}, text: '先不回应，等热度过去' },
        { tier: 'poor', mods: {}, text: '联系平台把视频删掉' }
      ]
    },
    {
      id: 'prop.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '理论宣讲的台账要报，场次凑得有点勉强',
      body: '上级要二十四场宣讲的台账，实际只办了三分之二，剩下的有的是在别的会上顺带讲了十分钟，有的是一场分两次报。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实报实际场次，把「顺带讲」的单独说明，同时补排下季度计划' },
        { tier: 'good', mods: {}, text: '按实际情况报，把合并场次注明' },
        { tier: 'pass', mods: {}, text: '凑够数报上去，反正没人核' },
        { tier: 'poor', mods: {}, text: '把没办的写成「已开展」' }
      ]
    },

    /* ==================== tax 税务 ==================== */
    {
      id: 'tax.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新办企业税源摸底，一半地址是虚拟的',
      body: '本月{samr}户新办企业，按地址去核，一半是孵化器的集中登记地址，还有几户根本找不到人。上级要的是「税源清楚」。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, text: '实地核查找得到人的，集中登记的联系托管方核实，失联的列入风险名单' },
        { tier: 'good', mods: {}, text: '电话核一遍，把联系不上的标出来' },
        { tier: 'pass', mods: {}, text: '照登记信息填台账' },
        { tier: 'poor', mods: {}, text: '把新办户数多报几户，显得税源好' }
      ]
    },
    {
      id: 'tax.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一笔退税申请，进项发票看着不对',
      body: '{samr}一家企业申请退税款，金额不小。你比对了一下，上游那几户供应商都是今年新办的，注册地址在同一栋楼。',
      slots: { samr: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, text: '暂缓退税并启动核查，向上游发票链条延伸，同时报风险部门' },
        { tier: 'good', mods: {}, text: '先压着，要求企业补充交易凭证与物流单据' },
        { tier: 'pass', mods: {}, text: '按流程走下去，退税后再看' },
        { tier: 'poor', mods: {}, text: '同事说这家打过招呼，直接办' }
      ]
    },
    {
      id: 'tax.C7.b', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '税收分析月报，收入增长靠的是清欠',
      body: '月报里{samr}收入同比增长不错，但你查下来，大部分是一次性清缴的欠税，正常申报的部分其实是降的。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, text: '把清欠与正常申报拆开列示，指出结构性下降的原因，月报附说明' },
        { tier: 'good', mods: {}, text: '加一段「其中清欠占比」' },
        { tier: 'pass', mods: {}, text: '只报总额，不拆分' },
        { tier: 'poor', mods: {}, text: '把清欠算进正常增长，显得形势好' }
      ]
    },

    /* ==================== tobacco 烟草专卖 ==================== */
    {
      id: 'tobacco.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '卷烟市场走访，两个乡镇的零售户数量对不上',
      body: '系统里两百多个零售户，下去走了一圈，有的店关了半年，有的一个门脸挂两个证。上级要的是「市场净化率」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐户核实营业状态，暂停歇业的按规定处理，一址两证的清退一个' },
        { tier: 'good', mods: {}, text: '把关店的先标记，一址两证的报上去' },
        { tier: 'pass', mods: {}, text: '按系统数据填走访记录' },
        { tier: 'poor', mods: {}, text: '直接填「走访无异常」' }
      ]
    },
    {
      id: 'tobacco.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '集市上有摊子在卖外地烟',
      body: '有人举报镇上集市有个摊子卖外地烟，价格比本地便宜。你过去看，摊主说是在邻县批的，手续「都有」，但拿不出来。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'commerce_soe' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场检查并登记,查清货源渠道，无准运证的按规定处理，追溯上游' },
        { tier: 'good', mods: {}, text: '先把烟登记暂扣，让摊主限期提供手续' },
        { tier: 'pass', mods: {}, text: '口头警告，让他收摊' },
        { tier: 'poor', mods: {}, text: '摊主说是邻县的，不归我们管' }
      ]
    },
    {
      id: 'tobacco.C7.b', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '专卖内管报表，辖区有一批烟「去向不明」',
      body: '内管系统提示{samr}批次的烟，从仓库出去后没有对应零售户的销售记录。仓库说发了，物流签收单也有，就是最后一段对不上。',
      slots: { samr: { kind: 'word', cluster: 'statistics' } },
      opts: [
        { tier: 'great', mods: {}, text: '按批次倒查物流签收与零售户扫码记录，锁定断点并报内管部门立案' },
        { tier: 'good', mods: {}, text: '把有疑问的批次列出来，让仓库和物流各出一份说明' },
        { tier: 'pass', mods: {}, text: '报表里注一句「数据待核」' },
        { tier: 'poor', mods: {}, text: '把这批数据从报表里剔掉' }
      ]
    },

    /* ==================== united 统一战线工作部 ==================== */
    {
      id: 'united.C1.b', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新的社会阶层人士要摸底，名单上只有几个人',
      body: '上级要三十名新的社会阶层代表人士。你手上只有几个商会报上来的名字，剩下的让街道报，街道说「不知道哪些算」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先给街道发一份界定口径与例子，按行业分类摸底，逐个核实职业与影响力' },
        { tier: 'good', mods: {}, text: '把口径发下去，让街道按行业报一批，自己再筛' },
        { tier: 'pass', mods: {}, text: '把现有的名字报上去' },
        { tier: 'poor', mods: {}, text: '从企业名单里随便挑够人数' }
      ]
    },
    {
      id: 'united.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '活动场所安全检查，负责人说「我们自己查过了」',
      body: '按计划对十一处活动场所做安全检查，走到第三处，负责人说他们自己每月都查，消防器材刚换过，让你不用看了。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' }, samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, text: '照清单逐项看，重点查疏散通道、用电与应急照明，发现的问题现场记录并限期整改' },
        { tier: 'good', mods: {}, text: '把重点几项看了，问题记下来让整改' },
        { tier: 'pass', mods: {}, text: '看一圈没大问题就签字' },
        { tier: 'poor', mods: {}, text: '负责人说查过了，直接签' }
      ]
    },
    {
      id: 'united.C5.b', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民族工作专项经费要分下去，几个项目都超预算',
      body: '今年{samr}万元专项经费，报上来的项目预算加起来超了三成。有的项目报的设备清单明显跟活动无关。',
      slots: { samr: { kind: 'money', size: 1 } },
      opts: [
        { tier: 'great', mods: {}, text: '按项目内容核减无关支出，明确资金用途与绩效目标，按轻重缓急排序' },
        { tier: 'good', mods: {}, text: '把明显不相关的砍掉，其余按比例压缩' },
        { tier: 'pass', mods: {}, text: '平均压一压，凑够总额' },
        { tier: 'poor', mods: {}, text: '谁关系好先给谁' }
      ]
    },

    /* ==================== superv 监察院 ==================== */
    {
      id: 'superv.C1.b', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '问题线索台账要登记，有一批线索重复报送',
      body: '这个月收到四十六条问题线索，其中几条是同一件事，被不同渠道分别报上来；还有两条只有一句话，没有具体人和事。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按人和事合并去重，内容不清的退回补充，台账标注来源与处置去向' },
        { tier: 'good', mods: {}, text: '把重复的合并，模糊的先放着' },
        { tier: 'pass', mods: {}, text: '照收件顺序逐条登记' },
        { tier: 'poor', mods: {}, text: '只登记能看懂的几条' }
      ]
    },
    {
      id: 'superv.C4.b', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '第一次谈话核实，被谈话人一直在绕',
      body: '按程序对{samr}一名干部谈话核实。问到他名下的一笔转账，他说是亲戚借的，再问细节就说不记得了，还反复问「是谁反映的」。',
      slots: { samr: { kind: 'word', cluster: 'office_affairs' } },
      opts: [
        { tier: 'great', mods: {}, text: '按程序告知权利义务，把转账时间、金额、对方身份逐项固定，回避的问题记入笔录' },
        { tier: 'good', mods: {}, text: '把能问清的问清，绕开的如实记录' },
        { tier: 'pass', mods: {}, text: '他说是借款，就按借款记' },
        { tier: 'poor', mods: {}, text: '告诉他是谁反映的，让他自己去找对方' }
      ]
    },
    {
      id: 'superv.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '处分执行情况要核查，有的工资没调',
      body: '去年处理的十四人，按规定处分要影响工资与晋升。你调了人事数据，有两个人受处分后工资照发、还参加了职级晋升。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐人核对处分决定与执行记录，未执行的发督办函并报常委会，涉违规晋升的建议纠正' },
        { tier: 'good', mods: {}, text: '把两个人列出来发函给人社部门要求纠正' },
        { tier: 'pass', mods: {}, text: '写成「个别执行不到位」，提醒一下' },
        { tier: 'poor', mods: {}, text: '数据可能不准，先不报' }
      ]
    }

  ];

  MORE.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });
  ST.content.addTemplates(MORE);
})(ST);
