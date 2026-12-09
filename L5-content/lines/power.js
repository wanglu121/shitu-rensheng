/* ============================================================================
 * L5-content/lines/power.js —— 电网条线
 * ----------------------------------------------------------------------------
 * 依据：P0319（第 30 条）——供电营业与供电服务质量监管、电网建设与供电设施保护、
 *   有序用电与迎峰度夏度冬保供电、供售电与电价执行监督、电力普遍服务与农村电网维护。
 *   垄断经营、资金与技术密集，围猎与腐败风险高，领导人员职级门槛高、审查权重较大。
 *   主办典型：迎峰度夏保供电与限电舆情处置、重大活动与抢险电力保障、
 *   供电设施外力破坏与安全隐患整治、业扩报装中的吃拿卡要与廉政考验、
 *   供电质量与频繁停电投诉治理。（部门核心度一般档、上手度入门降权）
 *
 * 本线的味道：电是看不见的政绩，也是看得见的舆情——一停就上热搜。
 *   ① 平时没人夸，停电五分钟全城都知道，抢修到场时间是硬指标
 *   ② 一边是安全生产与保供的政治账，一边是售电量与利润的经营账
 *   ③ 业扩报装、工程发包、器材采购处处是围猎口子，签字的都得留后手
 *
 * 8 张：C 3（C1/C4/C7）＋ D 2（D2/D5）＋ M 2（M3/M6）＋ E 1（E5），七阶段全覆盖。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'power',
    name: '电网',
    tier: '一般',
    depts: ['供电公司', '电网公司', '供电局'],
    clusters: ['supply', 'urban', 'office_affairs'],
    note: '垄断经营的保供单位：一停电就是舆情，业扩报装与工程发包处处是围猎口子'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：负荷摸底）--- */
    {
      id: 'power.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '迎峰度夏前要摸可压负荷，报上来的不实',
      body: '上级要迎峰度夏的有序用电名单，各所报上来的可压负荷看着漂亮，实地一问，好几家企业根本停不起。{days}内要核一遍，不然真限电就乱。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐户核可压负荷再排合法名单：逐户上门核可压负荷和停产代价，把真停不起的剔出去，名单附企业确认意见再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按行业分类核重点企业负荷：按行业分类粗排一遍，把明显不实的几家调下来；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交所报负荷申请复核审定：未实核部分单列，待审定后形成最终序位；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚增可压负荷装配合：把数往大了报，显得我们配合得好" }
      ]
    },

    /* --- C4 审批执行（科员：一线投诉处置）--- */
    {
      id: 'power.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '老小区三天停两回电，居民堵在营业厅',
      body: '老小区线路老化，这个月停了好几回电。居民带着孩子堵在营业厅门口，说再停就去找媒体。所长让你先去{place}看看，把情况问清楚再回话。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核线路工单并报整改时限：先去现场看线路和变压器，把停电记录和抢修工单调出来，当场承诺整改时限，同步报改造计划；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟临时调负荷先减停电再排改造：上门解释原因，先做临时负荷调整，承诺限期给方案；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审定小区改造计划：登记诉求并据实告知抢修与规划进度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意归咎居民用电：说是居民自己用电不当造成的，让他们自己查线路" }
      ]
    },

    /* --- C7 结果回写（科员：可靠性指标）--- */
    {
      id: 'power.C7.a', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'own', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '可靠率月报要报，几起停电还没定性',
      body: '月报要填供电可靠率和投诉办结率，可这个月几起停电还没定是设备故障还是外力破坏。定成外力，指标好看；定成故障，就得自己认账。 调度要求{days}内恢复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐起核证据依法分类统计：把故障工单、施工报备和现场照片逐起核，属外力的按规定认定并追责，属故障的如实统计并写整改；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依现有证据分待核与已认定：先按现有证据定性，拿不准的标「待核」，附说明；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交停电原因争议审定：按原工单保留起数，未查清不算外力；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "合并停电事件压低真实起数：把几起停电并成一起报，数字好看些" }
      ]
    },

    /* --- D2 前置把关（分管副职：保电方案）--- */
    {
      id: 'power.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'supply',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '重大活动保电方案要出，几个点位没双电源',
      body: '下个月有重大活动，保电点位里还有几个没接通双电源，临时发电车也没落实。方案要写清谁守哪个点、故障几分钟内到场，出了事是要倒查的。 调度要求{days}内恢复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补全备用电源并实战演练：逐点核双电源和发电车，落实值守人和到场时限，做一次实战演练，方案报上级备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补核心保障并简化非关键演练：先补上缺的电源和车辆，值守表排出来，演练简化处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交保电方案专项会审：缺电源和车辆如实列清，获批后落实值守" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把未落实措施写成全到位：方案里把措施写足，实际到时候临时应付" }
      ]
    },

    /* --- D5 监督检查（分管副职：外力破坏定责）--- */
    {
      id: 'power.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '施工队挖断电缆，反过来怪线路埋得浅',
      body: '一处工地施工把地下电缆挖断，停了半天电，抢修花了{amount}。施工方说图纸上没标，供电所说早就交过底。责任怎么分、赔偿谁来出，现场各说各话。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核图纸交底定责并完善保护要求：调施工报备、线路图纸和现场记录定责，该索赔的索赔，同时把保护措施补进施工许可条件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "抢修先行再依法协商赔偿：先抢修复电，责任和赔偿由双方按记录协商，形成书面意见" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交施工与供电责任专项复核：保全图纸和报备，待有权认定后索赔" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "摊损失进运维掩盖责任：自认倒霉，把损失摊进运维成本，别闹大" }
      ]
    },

    /* --- M3 决策拍板（正职：限电序位）--- */
    {
      id: 'power.M3.a', affair: 'service', phase: 3, roles: ['M'], size: 2, cluster: 'office_affairs',
      source: 'key', urgency: 0, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '真要限电了，先停谁的电，会上没人开口',
      body: '负荷缺口摆在眼前，有序用电序位表要定下来。水泥厂、钢厂停得起但产值大，居民和医院不能碰。几个副总都在看别人，等你先开口。 调度要求{days}内恢复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按民生安全重点排序并设申诉：按保民生、保重点、保安全的次序排定序位，逐户告知并留申诉渠道，序位表报政府备案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保障民生后按行业轮停：先保居民和医院，企业按行业轮停，序位表提前通知" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交有序用电序位政府审定：如实列可压负荷和影响，按获批方案执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按关系延后限电序位：谁打招呼就往后排，先停没关系的企业" }
      ]
    },

    /* --- M6 监督问责（正职：业扩报装廉政）--- */
    {
      id: 'power.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '报装单子压着，说是等材料其实在等人',
      body: '一个企业的用电报装申请压了快两个月，经办说图纸要改，企业说改了四回。中间有人递话：找某家施工队做，流程就顺了。这单子在你桌上。 调度要求{days}内恢复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, attr: { sub: -1.5 }, decide: 'accomplish', text: "核退件理由问责并禁止指定施工队：把单子调出来核流程节点和退件理由，无故拖延的问责经办，指定施工队的要求一律不认" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "督办本单限时办理再核拖延责任：先督办一遍，把该走的流程压到最短，明确办结时限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交报装流程争议专项审查：保全历次图纸及退件，不替关系施工队背书" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "逼企业用指定施工队换快办：按递话的意思办，让企业去找那家施工队" }
      ]
    },

    /* --- M3 体系设计（正职：电网建设与保供体系）--- */
    {
      id: 'power.M3.d', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '用电需求年年涨，该把电网建设与保供体系建起来了',
      body: '负荷年年涨，网架却还是老底子，迎峰度夏全靠硬扛。{subject}要正职定：网架怎么布、项目怎么排、保供责任怎么落，不形成体系，每年保供都是临时救火。',
      slots: { subject: { kind: 'word', words: ['电网建设体系', '电力保供体系', '配电网建设体系', '电网规划运行体系', '供电保障体系'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按负荷规划建设与片区保供体系：定规划与保供体系：网架按负荷增长分期排项目，保供责任分片区到人，项目资金按规划走" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中改重载线路再完善保供网：先把重过载线路的改造排进规划，保供责任分步落实" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交电网投资与保供方案审议：依现行计划依法推进，新增安排待审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "建空名体系仍靠临时硬扛：建个名义体系，规划照旧，保供照旧硬扛" }
      ]
    },

    /* --- M5 体系运转（正职：供电服务与运维机制）--- */
    {
      id: 'power.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'supply',
      source: 'people', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '报修响应时快时慢，服务与运维机制该运转起来了',
      body: '报修、抢修、投诉各走各的流程，响应时快时慢，同一类故障不同片区口径不一。{subject}的框架有了，从报修到回访怎么连起来运转，还要正职盯，否则服务总靠人盯人。',
      slots: { subject: { kind: 'word', words: ['供电服务机制', '抢修运维体系', '供电服务运转机制', '配网运维管理体系', '供电服务闭环机制'] } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统一报修抢修回访闭环：定闭环机制：报修、抢修、回访一链打通，响应时限和流程统一，运维按片区定责任" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一响应流程再落实分区运维：先统一响应时限和流程，运维责任分区落实" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交服务运维机制会审：按现行流程记录真实响应，等审定后实施新责" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "发文件却不落实响应责任：机制只写在文件里，响应快慢照旧靠人盯" }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：保供迎检）--- */
    {
      id: 'power.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'supply',
      source: 'bureau', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级来查保供电，先看记录再看到场时间',
      body: '上级检查组来查迎峰度夏保供电，翻值班记录、调抢修工单，还问上次大面积停电几分钟恢复。记录上写得漂亮，实际到场时间经不起对。 调度要求{days}内恢复。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核真实到场并报告缺口整改：把工单、值班记录和到场时间逐项核对，能补的补齐，对不上的如实说明并定整改措施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中查明显异常再分期全核：先把记录和工单理一遍，明显对不上的先自查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交工单与值班差异专项复核：实际到场待核部分注明，不用制度介绍代替" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改记录缩短抢修到场时间：临时把记录改一改，把到场时间写短点" }
      ]
    }

  ], 'power');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
