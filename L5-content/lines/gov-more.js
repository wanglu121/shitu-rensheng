/* ============================================================================
 * L5-content/lines/gov-more.js —— 条线「政府综合」· 补充 24 卡
 * ----------------------------------------------------------------------------
 * 与 gov.js / gov-inner.js 同口径、同 id 空间（gov.*），不重复占用已有变体。
 * 视角：县政府办／镇政府办的日常——收发文、会务、督查、值班、材料、后勤、
 *       接待、档案、考核报表、群众来电。
 * 只写 C（科员／经办）与 D（分管副职）两个角色位。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ======================= C 科员／经办 ======================= */

    /* --- C1 动议酝酿：先摸个底、先拟个单子 --- */
    {
      id: 'gov.C1.e', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '下月领导调研的行程，让先拟一条线',
      body: '{dept}要来{juris}看{subject}，两个小时，看两个点。书记的意思是要拿得出手，可真正做得扎实的那个点在边上，路窄，大车进不去。你把三个备选点写成一页纸，谁都没说清该定哪个。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, place: { kind: 'place' }, juris: { kind: 'juris' } },
      opts: [
        { tier: 'great', mods: {}, text: '先到{place}踩一遍，路窄就换小车、分段走，把路上时间写进方案' },
        { tier: 'good', mods: {}, text: '三个点都跑一遍，按车程和看点排成一条线，把路窄的事写在方案后面' },
        { tier: 'pass', mods: {}, text: '按去年走过的那条线报上去，只把时间和人数改一改' },
        { tier: 'poor', mods: {}, text: '挑个近的、好停车的，看点回头再说' }
      ]
    },
    {
      id: 'gov.C1.f', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '第五次来的那份材料，报不报上去',
      body: '{person}第五次来反映{subject}的事，这回的材料写了三页。按规定单件只登记不呈报，可他在门口留了一句「再没人管我就往上走」。科里没人愿意拿这个主意。',
      slots: { person: { kind: 'person' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '把这几次反映的经过理清，书面请示报上去，当面告诉{person}已受理' },
        { tier: 'good', mods: {}, text: '把五次来信来电的经过理成一页，如实上报，附上处置建议' },
        { tier: 'pass', mods: {}, text: '按常规登记，另口头跟主任提一句' },
        { tier: 'poor', mods: {}, text: '先放进待办，等真出了事再说' }
      ]
    },
    {
      id: 'gov.C1.g', affair: 'executive', phase: 1, roles: ['C'], size: 1.0, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '例会要不要把{subject}排进议程',
      body: '下周例会的议题单在你手上。{dept}报了一条{subject}，材料只有半页，说得含糊；另有两家也在等位置。排上去怕议不出结果，不排又怕他们说政府办不重视。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '先打电话问清诉求，让对方补一页要点，够格再排' },
        { tier: 'good', mods: {}, text: '让{dept}补个简要说明，按成熟度排进后面几次议题' },
        { tier: 'pass', mods: {}, text: '先排进末尾，留十分钟，议不完下次再说' },
        { tier: 'poor', mods: {}, text: '直接退回，理由写「暂不具备上会条件」' }
      ]
    },

    /* --- C4 审批执行：会签、盖章、档案、转办 --- */
    {
      id: 'gov.C4.f', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '这份{subject}的文在{dept}压了{days}，会签还没回来',
      body: '会签五家签了四家，{dept}那栏空着。打电话过去，说领导出差，回来再签。可文件上写着{days}内印发，过期就得从头再走一遍流程。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '带文到{dept}当面说明期限，请其授权代签，全程记录在案按期印发' },
        { tier: 'good', mods: {}, text: '请{dept}主持工作的副职代签并注明情况，按期印发' },
        { tier: 'pass', mods: {}, text: '会签栏空着先印，回头补签' },
        { tier: 'poor', mods: {}, text: '把文里的期限改一改，等他们领导回来' }
      ]
    },
    {
      id: 'gov.C4.g', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '{subject}的老卷宗，借还是不借',
      body: '{person}来调去年的{subject}卷宗，要复印两份带走。档案室的老同志按规定只让在室内看，人坐在接待室不走，说别的单位都给复印。',
      slots: { subject: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '先查这份卷的密级和查阅范围，该给的给，超范围的书面说明理由' },
        { tier: 'good', mods: {}, text: '让他在室内查阅，要哪页由档案室复印盖章，登记用途' },
        { tier: 'pass', mods: {}, text: '复印给他，签个借阅登记，注明不得外传' },
        { tier: 'poor', mods: {}, text: '反正不是密件，让他拿去印完还回来' }
      ]
    },
    {
      id: 'gov.C4.h', affair: 'supervisory', phase: 4, roles: ['C'], size: 1.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{place}被督查通报点了名，{dept}要核销',
      body: '市里督查通报里有一条{place}的{subject}，{dept}说通报用的照片是半年前的，情况早改了，让出一份说明把这条核掉。通报已经发到各县。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '到{place}拍现照、核整改材料，属实的认领、不属实的按程序书面申辩' },
        { tier: 'good', mods: {}, text: '实地看一遍，拍新照片、附整改材料，按程序报请更正' },
        { tier: 'pass', mods: {}, text: '让{dept}出书面说明，照转上去，写「请上级核定」' },
        { tier: 'poor', mods: {}, text: '替他们在说明里写一句「已整改到位」，反正没人下来看' }
      ]
    },
    {
      id: 'gov.C4.i', affair: 'service', phase: 4, roles: ['C'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '转给{dept}的来电，三天了没人接',
      body: '一件{subject}的来电转给{dept}，系统显示「已签收」，人却没动。来电的{person}今天又打来问，说再没人管就去网上发帖。平台那边催你回访。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '找{dept}定下经办人和答复时限，先回{person}说明进度，超期记入台账' },
        { tier: 'good', mods: {}, text: '直接找{dept}的具体经办，约好今天下班前给个说法' },
        { tier: 'pass', mods: {}, text: '在系统里再转一次，备注「请尽快办理」' },
        { tier: 'poor', mods: {}, text: '回访记录里填「已答复，群众表示理解」' }
      ]
    },

    /* --- C5 要素与资金配置：报账、维修、采购、付款 --- */
    {
      id: 'gov.C5.f', affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '接待的{amount}，发票开的是「办公用品」',
      body: '上个月{dept}来人的两顿饭，{amount}，餐馆只能开「办公用品」的票。经办的人把票递给你，说历来都这么报，财务那边也认。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '据实换票，审批单、菜单、来人名单一并附上，名目不符的一律不报' },
        { tier: 'good', mods: {}, text: '让对方补开餐饮票，附接待审批单和菜单，按实际名目报' },
        { tier: 'pass', mods: {}, text: '票先收下，另附情况说明写清事由，报上去让领导定' },
        { tier: 'poor', mods: { overreach: 1 }, text: '就按「办公用品」入账，金额不大，没人会翻' }
      ]
    },
    {
      id: 'gov.C5.g', affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '值班室的空调坏了，修一次要{amount}',
      body: '值班室空调不制冷，报修报价{amount}，走流程要三家比价、签合同，最快半个月。这半个月值班的人得在屋里坐到天亮。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '走应急维修报批当天修好，比价和合同随后补齐，经费出处说清' },
        { tier: 'good', mods: {}, text: '走应急维修单先修，同时补三家比价，手续和票一起报' },
        { tier: 'pass', mods: {}, text: '先修，票留着，等下次集中采购一起报' },
        { tier: 'poor', mods: {}, text: '让值班的自己带个风扇，等年底再说' }
      ]
    },
    {
      id: 'gov.C5.h', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{subject}的采购清单，比预算多出{amount}',
      body: '{dept}报的清单里，{subject}这一项比年初预算多出{amount}，理由是「规格提高了」。清单后天报市里，改回原规格就得重新走一遍论证。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把提标的实底摸清，能压的压回预算内，确需提标的逐项论证单独报' },
        { tier: 'good', mods: {}, text: '按预算砍回原规格，提高规格的理由单独报，请上级定' },
        { tier: 'pass', mods: {}, text: '总量压到预算内，减掉几样不急的' },
        { tier: 'poor', mods: {}, text: '照单报上去，多出来的钱年底再调' }
      ]
    },
    {
      id: 'gov.C5.i', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'culture',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '活动的{amount}，承办方要先把七成付了',
      body: '{org}承办{subject}的活动，合同写的是验收后付款。对方说垫不起，要求先付七成{amount}，不然就撤场。活动就在下周六。',
      slots: { org: { kind: 'org' }, subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按履约进度拨首期款，合同不动，验收节点和违约责任写进补充协议' },
        { tier: 'good', mods: {}, text: '按合同节点走，帮他们协调一笔周转，或把规模压下来' },
        { tier: 'pass', mods: {}, text: '先付一半，写明余款验收后结' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先付七成，验收单回头补一张' }
      ]
    },

    /* --- C7 结果回写：台账、记录、信息报送 --- */
    {
      id: 'gov.C7.f', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '{dept}的{subject}月报还没交',
      body: '月度汇总今晚十二点截止，{dept}的表还是空的。打电话过去，说统计的人请假了，明天补。可系统一过点就锁，补不进去。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '找到{dept}的报表经办要原始数，核过后赶在锁库前报，事后书面确认' },
        { tier: 'good', mods: {}, text: '让对方把原始数据发来，你先代填，注明「代报，次日确认」' },
        { tier: 'pass', mods: {}, text: '先填上月的数据占位，明天再改' },
        { tier: 'poor', mods: {}, text: '空着不报，让他们自己被通报' }
      ]
    },
    {
      id: 'gov.C7.g', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '{subject}那几次会的记录本不见了',
      body: '整理档案时发现，{subject}那几次会的记录本不在柜子里。问了一圈，有人说借去抄过，抄完不知道放哪了。检查组要看原始记录。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '查到借阅去向，实在找不到就按参会人笔记还原，如实报检查组' },
        { tier: 'good', mods: {}, text: '逐个问、翻各科室，找不到就按参会人笔记补记并写明情况' },
        { tier: 'pass', mods: {}, text: '用会议纪要复印件顶上，注明原始记录暂缺' },
        { tier: 'poor', mods: { overreach: 1 }, text: '找本空本子照纪要补抄一遍，日期往前填' }
      ]
    },
    {
      id: 'gov.C7.h', affair: 'clerical', phase: 7, roles: ['C'], size: 1.0, cluster: 'culture',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '{place}的信息报送连续两个月零采用',
      body: '每月通报信息采用数，{place}连续两个月一条没被采用，排名倒数第三。{refplace}上个月就因为同样的问题被约谈过。主任把通报拍在你桌上，让你想办法。可{dept}都说没什么可报的。',
      slots: { place: { kind: 'place' }, refplace: { kind: 'refplace' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '挑两件正在做的事跟到底，一事一报，写短写实' },
        { tier: 'good', mods: {}, text: '跟{dept}把近期在做的实事理个清单，一条一条写成短稿报上去' },
        { tier: 'pass', mods: {}, text: '找去年的稿子换新数据，挑几篇集中报上去' },
        { tier: 'poor', mods: {}, text: '给各科室摊任务，一人交三篇凑数' }
      ]
    },

    /* ======================= D 分管副职 ======================= */

    /* --- D1 动议酝酿：要不要立这个架子 --- */
    {
      id: 'gov.D1.d', affair: 'supervisory', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '督查督办要不要单设一个专班',
      body: '督查的活现在散在三个人手里，谁都是兼着。{dept}提议抽两个人单设专班，可这两个人手上都有别的摊子，抽出来就要得罪人。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把现行的活盘一遍，督办清单拆到人定时限，办不动的调人' },
        { tier: 'good', mods: {}, text: '不设专班，把督办清单定到人，每周过一遍进度' },
        { tier: 'pass', mods: {}, text: '先抽一个人专职三个月，跑通了再说' },
        { tier: 'poor', mods: {}, text: '挂个牌子，人还是原来那几个人' }
      ]
    },
    {
      id: 'gov.D1.e', affair: 'executive', phase: 1, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{place}的{subject}，要不要立专项整治',
      body: '{dept}报上来{place}的{subject}问题，说群众反映集中，建议搞三个月专项整治，要人、要钱、要发文。你看下来，问题确实有，但一多半是隔壁两个部门的事。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '不立项，把问题拆开分给该管的部门，一个月看结果' },
        { tier: 'good', mods: {}, text: '立个小项，只整治最集中的两个点' },
        { tier: 'pass', mods: {}, text: '让{dept}先按日常监管推进，季度末再评估' },
        { tier: 'poor', mods: {}, text: '立大项、发文件、开动员会，声势先做出来' }
      ]
    },

    /* --- D2 前置把关：上会前看一眼 --- */
    {
      id: 'gov.D2.d', affair: 'deliberative', phase: 2, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '上会材料里{amount}那笔没有依据',
      body: '{dept}报的{subject}方案里有一笔{amount}，写着「其他费用」，没有明细。明早要上会，经办人说先过，回头补。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '让{dept}当场调来{amount}的明细和依据，补不齐就剔除，会上说明缘由' },
        { tier: 'good', mods: {}, text: '退回补明细，来不及就把这笔从方案里拿掉，会上说明' },
        { tier: 'pass', mods: {}, text: '让{dept}写一份用途说明附上，先上会' },
        { tier: 'poor', mods: {}, text: '不吭声，主席不会一行行看' }
      ]
    },
    {
      id: 'gov.D2.e', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { corrupt: true },
      title: '{org}的评审名单由你拟',
      body: '{org}报{subject}的方案要上会评审，专家名单由你拟。前天{org}的人来汇报，走的时候在桌上留了个信封，说一点心意，请多关照。',
      slots: { org: { kind: 'org' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '信封原样退回并留书面记录，名单按回避原则随机抽取，全程留痕' },
        { tier: 'good', mods: {}, text: '信封原样退回，名单按回避原则重拟，报主任审定' },
        { tier: 'pass', mods: {}, text: '信封交纪检，名单按原规则报上去' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '收下，把名单里两个爱挑刺的换掉' }
      ]
    },

    /* --- D4 审批执行：签还是不签 --- */
    {
      id: 'gov.D4.d', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '科长的请示跳过了主任，直接放你桌上',
      body: '一份{subject}的请示，{dept}的科长说急，直接放你桌上让你签。按规矩该先经主任核，可主任今天不在，对方说等不起。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '先跟主任核准口径，签「请主任核后报」，退回补流程并当面跟{dept}说清' },
        { tier: 'good', mods: {}, text: '先电话跟主任说一声，签「请主任核后报」，把程序补上' },
        { tier: 'pass', mods: {}, text: '签「拟同意」，注明主任外出、事后补核' },
        { tier: 'poor', mods: {}, text: '直接签了，事情又不大' }
      ]
    },
    {
      id: 'gov.D4.e', affair: 'service', phase: 4, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '{place}报的验收，你只看到一摞照片',
      body: '{place}报{subject}完工验收，材料是一摞照片和一张签字表，没有监理报告。乡镇说人少事多，都这么办。这笔{amount}的尾款要你签字才能拨。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '带人到{place}逐点看现场核工程量，缺的限期补，尾款按进度分批拨' },
        { tier: 'good', mods: {}, text: '抽两个点实地看，缺的材料限期补，尾款按进度分批拨' },
        { tier: 'pass', mods: {}, text: '让乡镇补一份情况说明，先拨一半' },
        { tier: 'poor', mods: { overreach: 1 }, text: '签了拨全款，照片看着挺像' }
      ]
    },

    /* --- D5 要素与资金配置：钱怎么分 --- */
    {
      id: 'gov.D5.d', affair: 'clerical', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '加班餐补这个月超了{amount}',
      body: '这个月事多，加班餐补报上来{amount}，超了年初定的额度。{dept}的人说都是真吃的，票据齐全，就是没提前报计划。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把加班记录和票据对上据实签，超支缘由写清，下年额度一并报财政' },
        { tier: 'good', mods: {}, text: '据实签，超支部分写清原因，明年额度一并申请调' },
        { tier: 'pass', mods: {}, text: '压一部分到下月，让大家少报两顿' },
        { tier: 'poor', mods: { overreach: 1 }, text: '拆成两张单子，分两个月报' }
      ]
    },
    {
      id: 'gov.D5.e', affair: 'clerical', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '现场会要放在{place}开，会务费没着落',
      body: '市里定在{place}开{subject}现场会，来一百多人。{dept}测算下来会场、住宿、材料、用车要{amount}，这笔钱年初没编，财政说谁承办谁想办法。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把会务必需项压到最简，按标准编明细预算报专项，缺口如实说明' },
        { tier: 'good', mods: {}, text: '按标准做预算报专项，能简的简，会照开' },
        { tier: 'pass', mods: {}, text: '找承办企业赞助一部分，其余从办公经费里挤' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让各乡镇按人头分摊，一家出一点' }
      ]
    },

    /* --- D6 结果回写：结论怎么下 --- */
    {
      id: 'gov.D6.d', affair: 'clerical', phase: 6, roles: ['D'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '{unit}的自评表十项全填优秀',
      body: '各科室交上来的年终自评，{unit}十项全填「优秀」，附的材料只有两页。考核组下周来，照这么报上去，别的科室肯定有意见。',
      slots: { unit: { kind: 'word', words: ['本机关', '本科室', '本股', '内设科室'] } },
      opts: [
        { tier: 'great', mods: {}, text: '照材料逐项核，够不上的当面降档、让{unit}签字确认后再报考核组' },
        { tier: 'good', mods: {}, text: '按材料逐项核，够不上的降档，把理由当面说清' },
        { tier: 'pass', mods: {}, text: '大体照报，把两三项明显不够的调到「良好」' },
        { tier: 'poor', mods: {}, text: '全照报，反正是他们自己评的' }
      ]
    },
    {
      id: 'gov.D6.e', affair: 'clerical', phase: 6, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { corrupt: true },
      title: '{org}的验收结论等你签字',
      body: '{org}的{subject}项目要出验收结论，现场看下来有两处不达标。企业的人昨天来办公室坐了很久，说整改就得停工，损失太大，希望通融一下。',
      slots: { org: { kind: 'org' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '到{org}现场把不达标处核实，结论照实写，整改清单和复验节点一并列明' },
        { tier: 'good', mods: {}, text: '结论照实写，整改清单和期限一并给出' },
        { tier: 'pass', mods: {}, text: '结论写「基本合格」，附整改要求，三个月后复查' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '签「合格」，企业说不会忘了这份情' }
      ]
    }

  ], 'gov');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
