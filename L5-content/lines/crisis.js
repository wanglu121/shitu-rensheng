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
        { tier: 'great', mods: {}, text: '二十分钟内到村口，手电拿在手里，先说「人都在」，再分头救人、清塌方、把老人孩子先转移，天亮前把安置点搭起来' },
        { tier: 'good', mods: {}, text: '立即通知应急和救援队先动，自己随后到场盯着，逐户排查受威胁的住户' },
        { tier: 'pass', mods: {}, text: '电话里把流程讲了一遍，要求先上报等救援队统一安排' },
        { tier: 'poor', mods: { overreach: true }, text: '觉得没死人就是小事，让值班的人「盯着别出事」，自己睡到天亮' }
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
        { tier: 'great', mods: {}, text: '亲自下楼，先叫停推搡，把业主代表请进会议室当面算账，承诺 48 小时内给书面答复，全程有人记录' },
        { tier: 'good', mods: {}, text: '两分钟内到场安抚，说明会面和答复的时间表，同时把物业方叫来当面说' },
        { tier: 'pass', mods: {}, text: '让社区的人先顶上，自己等视频传出去之前再处理' },
        { tier: 'poor', mods: { overreach: true }, text: '指示保安清场、把拍视频的人叫走，「让他们没材料发」' }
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
        { tier: 'great', mods: {}, text: '十分钟内拉通消防、交警、医疗、公交四个口子：消防主攻灭火、交警把转运通道清空、医院设两级预置、公交改线，每 30 分钟向指挥部报一次态势' },
        { tier: 'good', mods: {}, text: '按应急预案启动，封路、分流、疏散，逐点确认没有伤员滞留' },
        { tier: 'pass', mods: {}, text: '等市里成立统一指挥部后按指令执行，本地先只做外围控流' },
        { tier: 'poor', mods: { overreach: true }, text: '担心担责，先压着不报火情规模，等「确认没有伤亡再说」' }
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
        { tier: 'great', mods: {}, text: '当场成立专班：人社局盯工资优先清偿、银行谈解冻保发薪、司法走破产重整程序、工会组织员工代表对等谈判，当晚就给出第一笔发薪时间表' },
        { tier: 'good', mods: {}, text: '把企业负责人、银行、员工代表三方叫到一起谈，承诺限期给方案' },
        { tier: 'pass', mods: {}, text: '要求公安维持秩序，人事和工资问题交劳动监察按程序走' },
        { tier: 'poor', mods: { overreach: true }, text: '定性为「企业纠纷、政府不介入」，只派警察看住大门' }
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
        { tier: 'great', mods: {}, text: '当机立断：主动泄洪+军队先遣入汛，同步下令下游两个村连夜转移、戒严管制交通，把「冲的是田、保的是人」这句话讲给每一个乡镇长听' },
        { tier: 'good', mods: {}, text: '组织工程队先抢险加固山塘，同步预转移下游群众，留泄洪作最后手段' },
        { tier: 'pass', mods: {}, text: '把情况原原本本报上去，请市里拍板，本地先做能做的' },
        { tier: 'poor', mods: { overreach: true }, text: '怕担误判的责任，什么大动作都不批，「再等等看水势」' }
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
        { tier: 'great', mods: {}, text: '一小时内发更正通报：被困七人、救援正在进行、初判事故原因与责任追查同步启动，向家属逐户通报，救援现场设新闻发布点，每两小时更新一次' },
        { tier: 'good', mods: {}, text: '尽快发权威通报纠正错误数字，同步公布救援进展，启动事故调查' },
        { tier: 'pass', mods: {}, text: '先删压不实视频，等调查结论出来再统一口径' },
        { tier: 'poor', mods: { overreach: true }, text: '认定是「谣言带节奏」，指示网信全网清理，对追问的媒体一律「无可奉告」' }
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
        { tier: 'pass', mods: { heal: 18 }, text: '把两件急件授权给副手、自己依规请几天假去疗养院静养，回来再补进度' },
        { tier: 'good', mods: { heal: -6 }, text: '硬撑着把两件急件亲自盯完，夜里挂水白天开会，先扛过这一阵' },
        { tier: 'poor', mods: { heal: -10 }, text: '假也不请、活也不放，拖着病体硬耗，两件急件都办得磕磕绊绊' }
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
        { tier: 'pass', mods: { heal: 18 }, text: '把项目节点授权给得力下属、自己依规请几天假去疗养院静养，回来再赶进度' },
        { tier: 'good', mods: { heal: -6 }, text: '硬撑着把节点亲自盯完，夜里挂水白天开会，先扛过这一阵' },
        { tier: 'poor', mods: { heal: -10 }, text: '既不休假也不授权，项目节点一个个拖过去，身体和进度两头塌' }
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
        { tier: 'pass', mods: { heal: 18 }, text: '把近期工作授权给班子成员、自己依规请几天假去疗养院静养，回来再抓总' },
        { tier: 'good', mods: { heal: -6 }, text: '硬撑着把全局性工作亲自盯完，夜里挂水白天开会，先扛过这一阵' },
        { tier: 'poor', mods: { heal: -10 }, text: '会照开、文照签，人却随时可能倒下，班子里没人敢接你的活' }
      ]
    }

  ], 'crisis');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
