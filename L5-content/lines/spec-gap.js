/* ============================================================================
 * L5-content/lines/spec-gap.js —— 文档 3.5.7 已列事务的缺口补丁
 * ----------------------------------------------------------------------------
 * 来源：`仕途人生游戏_dump.txt` 3.5.7「部门职责与事件归属」逐条列出的典型事件。
 * 审计脚本 `_dev/_matter.js` 逐条比对后，以下 13 项事务在库里没有任何模板承载
 * （关键词反查确认不是措辞差异），故在此按文档原意补足：
 *
 *   条2 发改·产能过剩预警与产业调整          dev.C5.x1
 *   条4 公安·重大活动安保                    pub.C1.x1
 *   条5 民政·社会组织违规整治                mca.C5.x1
 *   条15 市场监管·群体性食品药品安全事件      samr.C4.x1
 *   条15 市场监管·虚假宣传与传销整治          samr.C5.x1
 *   条16 人社·招录与人事考试事故              hrss.C4.x1
 *   条18 交通·道路客运安全责任事故整改与追责  transport.C4.x1
 *   条18 交通·「四好农村路」建设与配套资金    transport.C1.x1
 *   条20 农业农村·「三夏」「三秋」抢收抢种    agri.C1.x1
 *   条21 金融监管·上市公司股票质押流动性风险  fsr.D3.x1
 *   条21 金融监管·涉众金融参与者接谈与维稳    fsr.C4.x1
 *   条23 司法·公共法律服务体系建设            justice.C1.x1
 *   条25 组织部·干部任用与调配                org.C3.x1
 *
 * 写法：每条自带 `line` 字段（`addTemplates` 只在 `t.line` 缺失时才用首张推断，
 *       显式写不会有推断错误）；roles 含 'C' 的项 lv0 科员即可推，
 *       需分管/正职的项写 'D'/'M'，与相邻模板保持同一格位密度。
 * 口径：金额用 {money}、时限用 {days}、地点用 {place}，正文不写死具体数字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ---- 条2 发改：产能过剩预警与产业调整 ---- */
    {
      id: 'dev.C5.g', affair: 'executive', line: 'dev', phase: 5, roles: ['C', 'D'], size: 1.0, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两家水泥厂产能利用率不到一半，压减名单要报',
      body: '上级要报产能过剩行业的压减名单。{place}两家水泥厂产能利用率都不到一半：一家是纳税大户，刚上了新生产线；另一家停了半年，设备还在厂里锈着。{days}内报，名单上写谁、写多少，都要有个说得过去的依据。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按产能利用率、能耗、环保绩效逐项排队，停产的先列入压减，纳税大户做等量置换方案一并报' },
        { tier: 'good', mods: {}, text: '把停产的先报上去，另一家列观察名单，写明置换思路' },
        { tier: 'pass', mods: {}, text: '照两家企业自己报的数填，能凑够数就行' },
        { tier: 'poor', mods: {}, text: '让两家自己商量谁上名单，谁上谁不上报上来就是' }
      ]
    },

    /* ---- 条4 公安：重大活动安保 ---- */
    {
      id: 'pub.C1.f', affair: 'clerical', line: 'pub', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '大型活动安保方案要定，警力只有一半',
      body: '{place}下月有一场大型活动，安保方案要你起草。测算下来核心区要两百多人，全局能抽的只有一半，剩下靠增援和志愿者。{days}内报方案，还要给现场指挥一个能看懂的岗表。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '分圈层定岗定责、按人流测算排警力，写清增援来源与安检设备清单，留一支应急机动队' },
        { tier: 'good', mods: {}, text: '按核心区、外围两圈排岗，增援写成需求报上级' },
        { tier: 'pass', mods: {}, text: '照去年的方案改个日期和人数' },
        { tier: 'poor', mods: {}, text: '先按「全员上岗」写，人数回头再说' }
      ]
    },

    /* ---- 条5 民政：社会组织违规整治 ---- */
    {
      id: 'mca.C5.a', affair: 'supervisory', line: 'mca', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一家社会组织三年没年检，还在收会费',
      body: '{place}一家社会组织（行业协会）连续三年没参加年检，会员企业还在交会费，账上还有一笔说不清的活动支出。负责人是退休的老同志，在当地说话很有分量。{days}内要给处理意见。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调年检档案和账目，先责令限期整改、暂停活动，涉嫌违法的线索移交' },
        { tier: 'good', mods: {}, text: '约谈负责人，责令补办年检、清退违规收取的会费' },
        { tier: 'pass', mods: {}, text: '发一份整改通知，让他们自己报情况' },
        { tier: 'poor', mods: {}, text: '打个电话提醒一下，年检补上就算了' }
      ]
    },

    /* ---- 条15 市场监管：群体性食品药品安全事件 ---- */
    {
      id: 'samr.C4.e', affair: 'service', line: 'samr', phase: 4, roles: ['C', 'D'], size: 1.5, cluster: 'supply',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '十几个人在卫生院输液，说是吃了同一家的卤味',
      body: '{place}卫生院一下来了十几个人，上吐下泻，医生初步判断是食物中毒，都吃过同一家熟食店的卤味。店还开着门，门口已经有人围着要说法，网上也开始传。主任说这已经算一起群体性食品药品安全事件，{cnt}小时内要报初查情况。',
      slots: { cnt: { kind: 'count' }, place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '立即封存同批次、抽样送检、追来源查流向，同步报食安办启动应急响应，对外统一发布进展' },
        { tier: 'good', mods: {}, text: '先责令停业、抽样送检，把已售出去的同批次尽量追回' },
        { tier: 'pass', mods: {}, text: '去店里看看，让他们先停两天' },
        { tier: 'poor', mods: {}, text: '等检测结果出来再说，先不惊动店家' }
      ]
    },

    /* ---- 条15 市场监管：虚假宣传与传销整治 ---- */
    {
      id: 'samr.C5.b', affair: 'supervisory', line: 'samr', phase: 5, roles: ['C', 'D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一家店天天给老人讲课，说保健品能治病',
      body: '{place}一家门店连着几个月早上给老人讲课，卖「包治三高」的保健品，还让老人拉人来买、按人头返钱。家属投诉到平台，线索转下来了。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, text: '便衣取证录像，查进货台账和宣传材料，核对拉人头返利记录，涉嫌传销的移交公安并公开警示' },
        { tier: 'good', mods: {}, text: '现场检查、责令停业，按虚假宣传立案查处' },
        { tier: 'pass', mods: {}, text: '去现场劝散老人，让他们把宣传牌撤了' },
        { tier: 'poor', mods: {}, text: '让门店自己写个保证书，别再讲了' }
      ]
    },

    /* ---- 条16 人社：招录与人事考试事故 ---- */
    {
      id: 'hrss.C4.e', affair: 'executive', line: 'hrss', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '考试开考了，一个考场少了一份试卷袋',
      body: '{place}事业单位招录考试开考，一个考场发现试卷袋少了一份，考生已经进场坐下。外面家长在等，有人举着手机在拍。{cnt}小时内要处置完并给个说明。',
      slots: { cnt: { kind: 'count' }, place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '启用备用卷、封场延时、全程记录并报上级考试机构，该考场单独补时' },
        { tier: 'good', mods: {}, text: '调备用卷先考，考后统一对外说明情况' },
        { tier: 'pass', mods: {}, text: '让该考场先考别的科目，卷子后补' },
        { tier: 'poor', mods: {}, text: '让考生在考场里等着，派人回局里取' }
      ]
    },

    /* ---- 条18 交通：道路客运安全责任事故整改与追责 ---- */
    {
      id: 'transport.C4.b', affair: 'supervisory', line: 'transport', phase: 4, roles: ['C', 'D'], size: 1.5, cluster: 'transport',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '客车翻下路基，两人重伤',
      body: '{place}一辆农村班线客车雨天翻下路基，两人重伤。查下来车辆逾期未检、司机连续驾驶超时，班线所属的是本地老企业。{days}内要报整改与追责意见。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '停运该班线，全面排查同类车辆与驾驶时长，对企业与监管环节一并依规追责，公开整改清单' },
        { tier: 'good', mods: {}, text: '停运整改、处罚企业，排查同类隐患' },
        { tier: 'pass', mods: {}, text: '让企业写整改报告，罚一笔了事' },
        { tier: 'poor', mods: {}, text: '先把事故压下来，等伤者出院再说' }
      ]
    },

    /* ---- 条18 交通：「四好农村路」建设与配套资金 ---- */
    {
      id: 'transport.C1.b', affair: 'clerical', line: 'transport', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'transport',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农村路修到一半停了，配套资金没到位',
      body: '{place}的农村路改造修到一半停了工，施工队说配套资金没到位，村里天天来问什么时候能通。上级验收看的是建好、管好、护好、运营好，缺一样都不算。{days}内要报资金方案和进度。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐段核工程量，按轻重缓急排续建，把养护和运营一并写进方案，向上一并争取配套' },
        { tier: 'good', mods: {}, text: '先把最急的两段续上，其余分批排期' },
        { tier: 'pass', mods: {}, text: '让施工队先垫着，钱到位再算' },
        { tier: 'poor', mods: {}, text: '先报个完成率上去，等资金下来再说' }
      ]
    },

    /* ---- 条20 农业农村：「三夏」「三秋」抢收抢种 ---- */
    {
      id: 'agri.C1.b', affair: 'executive', line: 'agri', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '麦子熟了，预报说三天后有连阴雨',
      body: '{place}的麦子已经熟了，气象预报三天后有连阴雨。收割机大多在外地跨区作业，本地只有几台；烘干设备不够，晒场也紧。{days}内要把抢收方案定下来。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '跨区调机、公布机手对接名单、开放烘干点和晒场，按地块熟度排抢收顺序' },
        { tier: 'good', mods: {}, text: '先调机抢熟得最早的片区，烘干联系粮站' },
        { tier: 'pass', mods: {}, text: '通知各村自己想办法' },
        { tier: 'poor', mods: {}, text: '等雨停了再说，麦子还能挺两天' }
      ]
    },

    /* ---- 条21 金融监管：上市公司股票质押流动性风险协调 ---- */
    {
      id: 'fsr.D3.a', affair: 'supervisory', line: 'fsr', phase: 5, roles: ['D', 'M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '本地一家上市公司大股东质押快平仓了',
      body: '{place}一家上市公司大股东质押比例超过八成，股价再跌就要平仓，背后连着本地几家银行的贷款和上千名员工。券商、银行、企业都在等一个口径。{days}内要拿出协调方案。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '摸清质押与融资底数，按市场化法治化原则协调纾困，同步做风险隔离与信息披露' },
        { tier: 'good', mods: {}, text: '约谈各方、稳住不抽贷，报上级备案' },
        { tier: 'pass', mods: {}, text: '让企业自己找钱，政府只出面协调' },
        { tier: 'poor', mods: {}, text: '让银行「讲政治」不许平仓' }
      ]
    },

    /* ---- 条21 金融监管：涉众金融参与者接谈与维稳衔接 ---- */
    {
      id: 'fsr.C4.e', affair: 'service', line: 'fsr', phase: 4, roles: ['C', 'D'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '几十个投资人来要钱，说公司跑路了',
      body: '{place}一家财富公司门店关了，几十个投资人聚在楼下，多是退休老人，情绪激动，有人举着合同要见负责人。公安和信访都在等你的口径。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, text: '登记诉求和金额、选出代表定期接谈，线索同步移交，与公安信访建立联动并公开进展' },
        { tier: 'good', mods: {}, text: '先登记造册，约代表下周谈，报公安备案' },
        { tier: 'pass', mods: {}, text: '让信访先接，我们配合' },
        { tier: 'poor', mods: {}, text: '让保安拦在外面，说负责人不在' }
      ]
    },

    /* ---- 条23 司法：公共法律服务体系建设 ---- */
    {
      id: 'justice.C1.b', affair: 'service', line: 'justice', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '乡镇公共法律服务站建了，没人进门',
      body: '{place}的公共法律服务站点建起来了，牌子挂着，一年没几个人进门。群众说不知道有这个地方，村里有纠纷还是先找熟人。{days}内要报一个能落地的方案。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '摸清站点使用和群众需求，把法律顾问排班、上门服务、与调解对接写进方案' },
        { tier: 'good', mods: {}, text: '先挑两个乡镇试点，公布顾问值班时间表' },
        { tier: 'pass', mods: {}, text: '让站点多做宣传，印点传单发发' },
        { tier: 'poor', mods: {}, text: '把台账补齐，验收能过就行' }
      ]
    },

    /* ---- 条25 组织部：干部任用与调配 ---- */
    {
      id: 'org.C3.a', affair: 'executive', line: 'org', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '三个岗位要配人，两份推荐名单对不上',
      body: '{place}有三个岗位要配人，分管给了两份推荐名单，各有一处对不上：一个刚满最低任职年限，一个在原岗位不到两年。{days}内要报任用与调配方案。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐人核任职年限、年度考核和个人有关事项报告，按程序提方案并把理由写清' },
        { tier: 'good', mods: {}, text: '按年限和考核排序，先配两个、留一个再议' },
        { tier: 'pass', mods: {}, text: '照分管的名单报上去，把情况在备注里注明' },
        { tier: 'poor', mods: {}, text: '谁打招呼多就先报谁' }
      ]
    },

    /* ---- 条25 组织部：换届前干部考察（科员可跑腿的一格） ---- */
    {
      id: 'org.C5.b', affair: 'clerical', line: 'org', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '换届前要一份考察材料，只够跑三个乡镇',
      body: '{place}换届前要报一批干部的考察材料，时间只够跑三个乡镇。名单里有人反映「平时见不着」，也有人的分管领导评价写得比往年都漂亮。{days}内要把材料拿出来。',
      slots: { place: { kind: 'place', local: true }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按考察方案逐个听班子、访同事、看实绩，谈话记录留痕，材料照实写' },
        { tier: 'good', mods: {}, text: '重点谈班子和分管领导，其余看年度考核与分工实绩' },
        { tier: 'pass', mods: {}, text: '照单位提供的评价材料整理，补两句谈话情况' },
        { tier: 'poor', mods: {}, text: '把去年材料改个时间和名字交上去' }
      ]
    },

    /* ---- 条31 网信：网上舆情巡查与转办闭环 ---- */
    {
      id: 'cyber.C5.a', affair: 'executive', line: 'cyber', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '值班到半夜，一条帖子转发数在往上跳',
      body: '{place}网上冒出一条帖子，说本地一个安置项目「分房不公」，配了几张模糊照片，转发数在往上跳，评论里有人开始报自己的情况。今晚是你值班巡查。',
      slots: { place: { kind: 'place', local: true } },
      opts: [
        { tier: 'great', mods: {}, text: '留存证据、核实基本信息，按口径转办到责任单位并明确回复时限，跟踪到闭环' },
        { tier: 'good', mods: {}, text: '先转办给责任单位，同时报值班领导知悉' },
        { tier: 'pass', mods: {}, text: '记进巡查台账，第二天上班再说' },
        { tier: 'poor', mods: {}, text: '先联系平台看能不能删掉' }
      ]
    }

  ]);

})(window.ST);
