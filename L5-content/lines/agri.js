/* ============================================================================
 * L5-content/lines/agri.js —— 农业农村线（3.5.7 第 20 条 / P0309）
 * ----------------------------------------------------------------------------
 * 依据：P0309 粮食安全责任制地方执行与粮油生产、高标准农田建设管理、乡村产业
 *       与帮扶项目资产、农村宅基地改革管理、农村人居环境整治、动植物防疫与
 *       农业防灾减灾。
 * 主办典型：「三夏」「三秋」抢收抢种与灾害应对、高标准农田建设质量核查、
 *           宅基地规范管理违纠与农民权益化解、重大动物疫情应急处置、
 *           帮扶项目资产闲置与收益分配。
 *
 * 本线的味道：农时等不了人，地界说不清理还乱。麦子熟了要抢、猪死了要封、
 *   院墙多砌半米就是两家几十年的仇。
 *   ① 农时与灾害（抢收、救灾资金的分配口径）
 *   ② 地与人（宅基地现场、边界纠纷、信访）
 *   ③ 项目与资产（高标准农田的工程量、帮扶资产的闲置）
 *
 * 8 张：C×3（C1/C4/C5）、D×2（D1/D6）、M×2（M5/M6）、E×1（E7）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'agri',
    name: '农业农村',
    tier: '重要',
    depts: ['农业农村局', '农业局'],
    clusters: ['agri_water', 'supply', 'office_affairs'],
    note: '农时、地界与项目资产：抢收抢种的应急、宅基地的界址与信访、高标准农田与帮扶资产的糊涂账'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、汇数）--- */
    {
      id: 'agri.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '麦收前连阴雨，让连夜统计待收面积和烘干点',
      body: '气象预报说后面几天还有雨，麦子已经熟透。主任让你{days}内把各乡镇待收面积、能调的收割机、烘干点日处理能力摸一遍，一个村一个村打电话。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按乡镇建一张表，待收面积、机具缺口、烘干能力分列，标出最急的几个村，连夜报指挥组' },
        { tier: 'good', mods: {}, text: '先把种粮大户和地势低的村摸清，其余乡镇报个大概' },
        { tier: 'pass', mods: {}, text: '把各乡镇报来的数汇总一下交上去' },
        { tier: 'poor', mods: {}, text: '先报个总体面积，具体缺口等雨停了再说' }
      ]
    },

    /* --- C4 审批执行（科员：现场、界址、办结）--- */
    {
      id: 'agri.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一户把院墙砌到了巷子中间，邻居告到村里',
      body: '村里来电话，说一户翻建院墙占了半条巷道，隔壁老人推车都过不去。这户说地是老辈分的，村里让局里来人看。你带着卷尺和{days}前的老照片过去。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场量尺寸、调宅基地档案和村界图，占道的部分下整改通知，把两家界址说清并签字确认' },
        { tier: 'good', mods: {}, text: '先让这户把占道的部分退回去，界线的事村里组织两家再谈' },
        { tier: 'pass', mods: {}, text: '让村里先调解，调不下来再说' },
        { tier: 'poor', mods: {}, text: '两头劝一劝，让他们自己商量，别把事情闹大' }
      ]
    },

    /* --- C5 要素与资金配置（科员：工程量与拨付）--- */
    {
      id: 'agri.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '高标准农田的工程量报上来，比图纸多出一截',
      body: '施工方报的工程量比图纸多出不少，渠道长度、土方量都对不上，监理已经签了字。付款单到你手上，{days}内要走完流程，施工方天天来催。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调图纸、监理日志和现场照片逐项核，差量部分要求重新测量，核减后再签' },
        { tier: 'good', mods: {}, text: '先付合同内已完部分，超出图纸的暂缓，组织一次现场复核' },
        { tier: 'pass', mods: {}, text: '按监理签的量签，注明「以决算审计为准」' },
        { tier: 'poor', mods: {}, text: '施工方催得紧，先按他报的数签了，后面审计再说' }
      ]
    },

    /* --- D1 动议酝酿（分管副职：疫情处置口径）--- */
    {
      id: 'agri.D1.a', affair: 'executive', phase: 1, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '养殖户报猪死了一片，先要定处置口径',
      body: '一个{place}的养殖户打电话，说猪接连死了多头，兽医站初检不像普通病。现在要定：是先封锁采样送检，还是等结果再动；扑杀补助怎么算，周边几户要不要一起封。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '立即按疑似重大动物疫情处置：封锁、采样送检、限制调运，同步报指挥机构和上级，补助标准一次讲清' },
        { tier: 'good', mods: {}, text: '先封锁本场、采样送检，周边户登记观察，等结果再定范围' },
        { tier: 'pass', mods: {}, text: '让兽医站先去看，等检测结果出来再说' },
        { tier: 'poor', mods: {}, text: '先让养殖户自己处理死猪，别惊动周边' }
      ]
    },

    /* --- D6 处置问责（分管副职：信访与旧账）--- */
    {
      id: 'agri.D6.a', affair: 'service', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '宅基地纠纷闹到信访，说当年审批有人打了招呼',
      body: '一起宅基地纠纷从村里闹到信访，反映人指名说当年审批时有人打招呼、面积批超了。事情过去几年，经办换了两茬，档案里只有一张审批表，{days}内要报核查结果。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调原始审批档案和村评议记录，找当年经办和村干部谈，事实清楚的按程序纠正，不清楚的如实说明' },
        { tier: 'good', mods: {}, text: '先把审批程序和面积依据核一遍，形成核查报告，涉违规的转有关部门' },
        { tier: 'pass', mods: {}, text: '按「程序合规、面积符合标准」写个说明报上去' },
        { tier: 'poor', mods: {}, text: '先拖着，让村里去做反映人的工作' }
      ]
    },

    /* --- M5 定标准（正职：资金的分配口径）--- */
    {
      id: 'agri.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '救灾资金要分下去，各乡镇报的受灾面积口径不一',
      body: '一批{amount}的农业救灾资金要分到乡镇，报上来的受灾面积有的按确权面积算，有的按播种面积算，还有的把绝收和减产都算成受灾。钱就这么多，谁多谁少都要吵。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '统一定口径：按实际受灾面积和减产程度分档，绝收与减产系数分开，要求附地块清单，分配结果公示' },
        { tier: 'good', mods: {}, text: '先按统一口径重算一遍，争议大的几个乡镇现场核' },
        { tier: 'pass', mods: {}, text: '按各乡镇报的数比例分下去，谁有意见再调' },
        { tier: 'poor', mods: {}, text: '谁跑得勤、说得惨就多给点，别闹到上面就行' }
      ]
    },

    /* --- M6 监督问责（正职：人与岗）--- */
    {
      id: 'agri.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农技站几个人常年借调在外，站里的活没人干',
      body: '农技站编制几个人，两个被上级借调走了一年多，一个在驻村，站里只剩一个人守着，测报和培训都停了。年底考核要扣分，站长来找你要人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把借调人员逐个核在岗情况，该回的限期回岗，确实需要的办正式借调手续并明确期限，缺人的站所内部调剂' },
        { tier: 'good', mods: {}, text: '先召回一个骨干，其余借调的定个到期时间' },
        { tier: 'pass', mods: {}, text: '让站长自己顶一顶，先过了考核' },
        { tier: 'poor', mods: {}, text: '谁的关系硬就继续借，站里的事让他自己想办法' }
      ]
    },

    /* --- M3 体系设计（正职：农业产业与服务体系）--- */
    {
      id: 'agri.M3.e', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '农户想要的和能落地的差一截，该把服务体系建起来了',
      body: '农户要技术、要市场、要保险，各站所各管一段，农技、农机、畜牧的活都压在几个人身上。{subject}要正职定：服务怎么连、队伍怎么配，不形成体系，好政策到田头就剩一半。',
      slots: { subject: { kind: 'word', words: ['农业社会化服务体系', '农技推广服务体系', '农业产业服务体系', '为农服务综合体系', '农业经营服务体系'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定服务体系框架：农技、农机、畜牧、市场信息一体调度，服务队伍按产业片区配置，到田到户有台账' },
        { tier: 'good', mods: {}, text: '先把农技推广和信息服务连起来，队伍配置分步完善' },
        { tier: 'pass', mods: {}, text: '把任务分到各站所，让他们按老办法推' },
        { tier: 'poor', mods: {}, text: '建个名义体系，各站所照旧各管一段' }
      ]
    },

    /* --- M5 体系运转（正职：农产品质量安全监管体系）--- */
    {
      id: 'agri.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'supply',
      source: 'people', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '从田头到餐桌的监管断档，体系该运转起来了',
      body: '产地准出、市场准入各管一段，抽检数据各环节各报各的，出了问题追溯不到源头。{subject}的框架有了，产地、检测、追溯怎么连起来运转，还要正职盯机制。',
      slots: { subject: { kind: 'word', words: ['农产品质量安全监管体系', '农产品追溯体系', '产地准出监管机制', '农产品抽检监测体系', '农产品质量安全监测网络'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定全流程监管机制：产地准出、检测、追溯一链打通，抽检数据统一汇总，问题产品按溯源处置' },
        { tier: 'good', mods: {}, text: '先统一抽检和准出口径，追溯机制分步覆盖主要品类' },
        { tier: 'pass', mods: {}, text: '把框架发到各环节，让他们自行衔接' },
        { tier: 'poor', mods: {}, text: '体系只写在文件里，各环节照旧各管一段' }
      ]
    },

    /* --- E7 结果回写（常务副职：资产清查与收益）--- */
    {
      id: 'agri.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'key', urgency: 0, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '帮扶项目资产清查完了，大棚和冷库闲在那儿',
      body: '早年投的帮扶项目，几个村的冷库一直闲置、大棚塌了一半，账上{amount}的资产还在计提收益。今年清查要报收益分配，村里说没收益可分，表却要求填出个数。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把闲置资产逐项登记，定盘活方案（出租、改用途、报废）并明确收益分配办法，账按实际调整' },
        { tier: 'good', mods: {}, text: '先把能用的资产租出去，塌了的按程序报废，收益按村集体和脱贫户比例分' },
        { tier: 'pass', mods: {}, text: '按往年比例填个数报上去，盘活的事明年再说' },
        { tier: 'poor', mods: {}, text: '把闲置资产从台账里隐掉，省得被追问' }
      ]
    }

  ], 'agri');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
