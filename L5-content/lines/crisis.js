/* ============================================================================
 * L5-content/lines/crisis.js —— 突发事件：危机处置（3.5.2 / P0188）
 * ----------------------------------------------------------------------------
 * 口径（用户 11-03 澄清）：
 *   · 突发事件**允许**出现自然灾害/社会性事件/责任事故，但必须体现**独特性**：
 *     它不是「业务办慢了会恶化」的普通事务，而是**突然砸下来、逼你当场拍板**
 *     的压力事件——重点考验玩家的**应变能力**（特大灾害/热点/事故的响应速度
 *     与决断），与「围猎」（诱惑、底线考验）形成双轨：一个考手快不快，一个考
 *     心稳不稳。
 *   · 与日常事务的差异落在体感上：
 *     ① 独立通道（source:'incident'），不占月度 3 件名额；
 *     ② 高压档位：great 有超额政绩回报（polFull），poor 是越权/瞒报级代价
 *        （审查风险+政损失），而不是普通的「扣分了事」；
 *     ③ 场景全部是「深夜电话/现场失控/舆论爆点」式的突发画面，不写流程文。
 *   · 格子仍受 3.5.14 的 19 格白名单约束（见 L0-config/matrix.js legal）。
 *   · 职级分档：低阶考基层到场安抚（C/D），中阶考跨部门调度（D/E），
 *     高阶考最高指挥的决策与信息公开担当（M/P）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var C = ST.content;
  if (!C) return;

  C.defineLine({
    key: 'crisis',
    name: '危机处置',
    tier: '二线',
    depts: [],
    clusters: ['livelihood', 'urban', 'commerce_soe', 'office_affairs', 'transport', 'tech', 'agri_water', 'justice', 'culture', 'statistics', 'supply', 'archive'],
    note: '突发事件专用：天灾、人祸、热点、群体事件。突发压力轨，与围猎（诱惑轨）成双轨'
  });

  C.addTemplates([

    /* ================= 低阶：到场与安抚（lv 0-3，C/D 格）================= */
    {
      id: 'crisis.C1.a', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'agri_water',
      source: 'incident', urgency: 2, priority: 0, decay: 2, lvMin: 0, lvMax: 3,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '深夜：护坡塌了，村口围了一圈人',
      body: '凌晨一点多的电话：暴雨把下游那片护坡冲塌了，村里有人被困在屋后，还有十多个村民打着手电聚在路口，情绪很冲，问「干部呢」。值班的人都在看你的微信。 处置时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提出现场救援与风险户转移方案：即报带班，专业队伍救人排险，组织老人孩子避险和安置，核实进度反馈；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟由专业救援先入场并设外围安置点：普通村民退出塌方区，以增加安置搬运换取救援现场安全与力量集中；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟启动突发险情报告和救援请示：权限内预警与避险照预案组织，工程清障由专业指挥决定；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { consequence: { kind: 'accident', loss: 1600000, deaths: 0, injuries: 0, description: '等天亮再组织排险，第二处护坡滑塌，新增三户房屋受损' } }, decide: 'improper', text: "先让村干部守在路口劝人回家，天亮后再安排工程队，等现场照片齐了合并报送" }
      ]
    },
    {
      id: 'crisis.C4.a', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'livelihood',
      source: 'incident', urgency: 2, priority: 0, decay: 1, lvMin: 0, lvMax: 3,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '拆迁楼门口，横幅拉开了',
      body: '安置楼物业费谈崩，二十多个业主把横幅拉到大门口，有人开始拍视频发网上，保安拦人推搡了一下，镜头里正对着你办公室的窗。 处置时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提出停止推搡并组织物业费协商的方案：登记双方收费与合同依据，安排代表谈判，形成书面答复报负责人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分开临时秩序维护与费用协商：先核清争议收费项目，复杂账目约专题会议，以较晚全面结算换取当场停止冲突；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记业主意见提请社区依法调解：收费结论待合同与账目核定，现场保障正常出入；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { consequence: { kind: 'publicity', loss: 0, deaths: 0, injuries: 0, description: '保安按你的要求收走手机并清场，现场视频传播，收费争议演变成舆情' } }, decide: 'improper', text: "让物业先把围观的人请出门口、暂存拍摄设备，收费问题等业主代表下午来办公室再谈" }
      ]
    },

    {
      id: 'crisis.C4.b', affair: 'executive', phase: 4, roles: ['C', 'D'], size: 1.0, cluster: 'commerce_soe',
      source: 'incident', urgency: 2, priority: 1, decay: 1, lvMin: 0, lvMax: 3,
      flags: { frontline: true },
      title: '市场后仓冒烟，商户催着开门营业',
      body: '早市开门前，后仓配电箱冒出白烟，管理员说以前也跳过闸，换个保险丝就能好。消防值班电话已接通，市场经理却催你别把一整天的生意耽误了。仓里堆着纸箱和几家商户的货。',
      slots: {},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: '立即报告带班领导并联络消防，按预案疏散后仓人员、隔开危险区，请专业人员断电排查' },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: '关闭后仓和相邻摊位，请消防到场核验；临时引导商户去已确认安全的外围区域，接受客流减少' },
        { tier: 'pass', mods: {}, decide: 'procedural', text: '报送配电箱冒烟情况，请带班领导协调专业排查，等安全确认后再恢复相关区域营业' },
        { tier: 'poor', mods: { consequence: { kind: 'accident', loss: 280000, deaths: 0, injuries: 0,
          description: '让管理员自行换保险丝并恢复送电，短路引燃纸箱，新增商户货物损毁' } },
          decide: 'improper', text: '请管理员先换保险丝试送电，仓门口备好灭火器，市场按原计划开门；今天过后再请电工全面查一遍' }
      ]
    },

    /* ================= 中阶：跨部门调度（lv 3-8，D/E 格）================= */
    {
      id: 'crisis.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.5, cluster: 'transport',
      source: 'incident', urgency: 2, priority: 0, decay: 2, lvMin: 3, lvMax: 8,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '枢纽站起火，半城交通全停了',
      body: '上午十点枢纽站一层起火，浓烟封了两条进站通道，站外已经堵到三公里外，公交、地铁、校车全受影响，医院在催转运通道。你手边只有电话和一张值班表。 处置时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按预案拉通消防医疗与交通分流：救援通道优先保障，公交合法改线，态势定时报告指挥部" },
        { tier: 'good', mods: { proceduralFault: true, mitigating: true }, decide: 'tradeoff', text: "通信拥塞时先口头协调外围换乘和医疗转运：按预案保障救援，调度留痕暂不齐全，保留通话记录并在恢复后如实补报，以程序瑕疵换取抢救不中断" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "即报火情申请统一指挥：权限内疏散警戒按预案落实，扩大管制与跨部门调度待有权机构决定" },
        { tier: 'poor', mods: { consequence: { kind: 'accident', loss: 700000, deaths: 0, injuries: 0, description: '按你的安排延后封闭通道和调派消防，火势蔓延至设备间，新增设备损毁' } }, decide: 'improper', text: "先让站方自己处理一层火情，进站通道暂照常开放；等站长给出完整情况再统一调度，免得全城停摆" }
      ]
    },
    {
      id: 'crisis.D5.a', affair: 'executive', phase: 5, roles: ['D', 'E'], size: 1.5, cluster: 'commerce_soe',
      source: 'incident', urgency: 2, priority: 1, decay: 1, lvMin: 3, lvMax: 8,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '纳税大户说关门就关门，两千人在厂门口',
      body: '下午三点一家两千人的龙头企业宣布停产，说是资金链断了。半小时后厂门口聚起几百名员工，要求发工资、讨说法，银行那边说账户已经冻结。 处置时限是{days}。',
      slots: { days: { kind: 'days' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法协调工资清偿与企业重整：劳动监察核欠薪，司法程序处理冻结与重整，合法资金渠道确定后告知发薪节点" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开工资争议与经营重整处理：已核工资依法申请优先清偿，产能重启另论证，以较晚恢复生产换取员工债权先获保护" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "登记员工诉求转有权机关核处：保留银行冻结和劳动证据，解冻与支付由法定程序确定" },
        { tier: 'poor', mods: { consequence: { kind: 'publicity', loss: 0, deaths: 0, injuries: 0, description: '未登记欠薪诉求即要求员工散去，处置视频传播，引发集中投诉' } }, decide: 'improper', text: "先请企业人事把员工劝回去，银行账户的事等老板回来再谈，今天暂不另设登记点" }
      ]
    },

    /* ================= 高阶：最高指挥的决策与担当（lv 5+，M/P 格）================= */
    {
      id: 'crisis.M3.a', affair: 'executive', phase: 3, roles: ['M', 'P'], size: 2.0, cluster: 'agri_water',
      source: 'incident', urgency: 2, priority: 0, decay: 2, lvMin: 5, lvMax: 12,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '百年一遇的洪水，通讯只剩一条线路',
      body: '上游连下三天暴雨，两个乡镇进水，山塘有一处出现裂缝，转移还在进行。现在能打通的只有一条电话，市里问：要不要下令全县戒严、军队入汛、水库主动泄洪。泄洪会冲掉下游两个村的外围农田，不泄，山塘一旦垮，下游是整片县城。 处置时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法采取专家论证的避险调度：立即组织下游转移，报请有权机构决定泄洪、交通管制与救援支援，安置同步落实" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "抢险加固与预转移并行：在专家确认的安全边界内加固，达到触发条件依法申请泄洪，以更多抢险投入换取减少安全农田受淹" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "即报山塘与县城风险请求上级调度：权限内预警和转移照预案实施，军地支援及水库操作由有权主体决定" },
        { tier: 'poor', mods: { consequence: { kind: 'accident', loss: 12000000, deaths: 6, injuries: 4, description: '决定继续观望后未落实转移，山塘溃口，未撤离居民伤亡并新增大片房屋损毁' } }, decide: 'improper', text: "请乡镇再盯一轮水位，今晚先维持原来的巡查安排；等裂缝复测结果出来，再决定是否转移" }
      ]
    },
    {
      id: 'crisis.M6.a', affair: 'executive', phase: 6, roles: ['M', 'P'], size: 2.0, cluster: 'justice',
      source: 'incident', urgency: 2, priority: 0, decay: 2, lvMin: 5, lvMax: 12,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '矿难七个人没上来，网上已经炸了',
      body: '辖区内矿山塌方，七名矿工被困。第一个小时的通报把死亡数字说成了「无生命危险」，现在视频和工友的话全在网上，热搜第三。上级电话连着打进来，问你想怎么处置——是立刻纠正通报，还是等调查清楚再说。 处置时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "发布核实后的更正通报并持续救援：如实报被困人数，不把未经查明的原因当结论，向家属定时反馈并依法调查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "更正数字并分层发布救援事实：先通报已核人数与行动，事故原因另待调查，以较少当次信息换取避免再次发布未核结论" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请归口审核更正通报：即报原通报错误和救援事实，现场救助继续，责任结论待法定调查" },
        { tier: 'poor', mods: { consequence: { kind: 'publicity', loss: 0, deaths: 0, injuries: 0, description: '沿用未经核实的平安口径，并要求撤下家属发言，错误通报引发舆情' } }, decide: 'improper', text: "救援继续，通报先沿用上一版；让平台把现场零散消息撤下，等矿方名单核齐后统一回应" }
      ]
    },

    /* ================= 通用：体检亮红灯 · 请假修养（lv 0-12，按职级分三档）=================
     * 用户 2026-11-12：把「请假恢复健康」从常规恢复途径（无限次请假一周）改成一个
     * 突发事件——你被医生警告了，可以选「请假去修养」（直接回血 +18，但本月没干成多少正事），
     * 也可以选「先处理完手头上的事」（继续透支 −6，但工作没耽误）。损耗由选项定。 */
    {
      id: 'crisis.C1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      source: 'incident', urgency: 2, priority: 1, decay: 0, lvMin: 0, lvMax: 3,
      flags: { frontline: true },
      title: '体检报告出来了，医生让你至少歇一周',
      body: '单位年度体检，几个箭头飘红：心律、血压、转氨酶都超了。科长当面说「再这么熬下去要出事」。下周有两件急件压着你，但你站都站不稳。 处置时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'pass', mods: { heal: 18 }, decide: 'procedural', text: '依规交接两件急件给科长安排、自己请几天假去疗养院静养，回来再补进度' },
        { tier: 'good', mods: { heal: -6 }, decide: 'tradeoff', text: '硬撑着把两件急件亲自盯完，夜里挂水白天开会，先扛过这一阵' },
        { tier: 'poor', mods: { heal: -10, noViolation: true }, decide: 'improper', text: '假也不请、活也不放，拖着病体硬耗，两件急件都办得磕磕绊绊' }
      ]
    },
    {
      id: 'crisis.D2.b', affair: 'executive', phase: 2, roles: ['D', 'E'], size: 1.5, cluster: 'office_affairs',
      source: 'incident', urgency: 2, priority: 1, decay: 0, lvMin: 3, lvMax: 8,
      flags: { frontline: false },
      title: '体检报告出来了，医生让你至少歇一周',
      body: '单位年度体检，几个箭头飘红：心律、血压、转氨酶都超了。分管领导当面说「再这么熬下去要出事」。手头几个项目节点压着你，但你站都站不稳。 处置时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'pass', mods: { heal: 18 }, decide: 'procedural', text: '把项目节点授权给得力下属、自己依规请几天假去疗养院静养，回来再赶进度' },
        { tier: 'good', mods: { heal: -6 }, decide: 'tradeoff', text: '硬撑着把节点亲自盯完，夜里挂水白天开会，先扛过这一阵' },
        { tier: 'poor', mods: { heal: -10, noViolation: true }, decide: 'improper', text: '既不休假也不授权，项目节点一个个拖过去，身体和进度两头塌' }
      ]
    },
    {
      id: 'crisis.M3.b', affair: 'executive', phase: 3, roles: ['M', 'P'], size: 2.0, cluster: 'office_affairs',
      source: 'incident', urgency: 2, priority: 1, decay: 0, lvMin: 5, lvMax: 12,
      flags: { frontline: true },
      title: '体检报告出来了，医生让你至少歇一周',
      body: '单位年度体检，几个箭头飘红：心律、血压、转氨酶都超了。主要领导当面说「再这么熬下去要出事」。一摊子全局性工作压着你，但你站都站不稳。 处置时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'pass', mods: { heal: 18 }, decide: 'procedural', text: '把近期工作授权给班子成员、自己依规请几天假去疗养院静养，回来再抓总' },
        { tier: 'good', mods: { heal: -6 }, decide: 'tradeoff', text: '硬撑着把全局性工作亲自盯完，夜里挂水白天开会，先扛过这一阵' },
        { tier: 'poor', mods: { heal: -10, noViolation: true }, decide: 'improper', text: '会照开、文照签，人却随时可能倒下，班子里没人敢接你的活' }
      ]
    }

  ], 'crisis');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
