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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟实地踩线保障真实调研看点：先到{place}踩一遍，路窄就换小车、分段走，把路上时间写进方案；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟组合近点与书面展示偏远点：现场选真实成熟且可达点，偏远成果提供可核材料或视频，减少车程但降低现场直观性；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交备选点与交通条件请示：列明车程、安全和成果依据，报负责人审定路线；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挑好停车点伪装调研实绩：挑个近的、好停车的，看点回头再说" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟梳理重复诉求提出升级办理意见：把这几次反映的经过理清，书面请示报上去，当面告诉{person}已受理；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟并案核查五次诉求：先由原承办核实堵点并反馈，无法解决再按程序报协调，减少直接升级范围；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交重复反映处置请示：按规定登记材料和风险，报主管审定呈报与转办路径，告知实际受理状态；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "搁置重复诉求等出事再办：先放进待办，等真出了事再说" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟补清议题要点后按成熟度排会：先打电话问清诉求，让对方补一页要点，够格再排；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟将成熟内容与争议部分分开：已明确事项安排简短议题，缺依据部分补充后另议，避免全案占用会时；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回议题补充必需材料：列明诉求、依据和决策问题，请{dept}完善后按规则重新提交；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借不具备条件拒收不说明补件：不核诉求、不告知缺什么，直接退件维护部门面子" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实合法代签授权按期完成会签：带文到{dept}当面说明期限，请其授权代签，全程记录在案按期印发；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟并行完成其余审稿待合法会签：确认获授权副职能否办理，争议单位尚未签回前不印发，减少后续排版等待；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交会签超期协调请示：附四家意见及{dept}未签原因，报主管依法确定延限或授权会签；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改文件期限掩盖会签延误：把文里的期限改一改，等他们领导回来" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按密级和查阅权限依法提供档案：先查这份卷的密级和查阅范围，该给的给，超范围的书面说明理由；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟提供室内查阅与获准页复印：依法核准可复制范围后由档案室复印登记，减少整卷外借风险；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交复制与借阅申请审查：登记用途及身份，由档案主管审定授权范围，获准前仅提供合法查阅；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "未经核准让申请人带原卷复印：反正不是密件，让他拿去印完还回来" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟实核整改状态依法申请更正：到{place}拍现照、核整改材料，属实的认领、不属实的按程序书面申辩；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟核材料再抽重点现场：确认真实整改依据，对照片争议点实查，其他已证实项目先报，明确核查范围；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交督查核销复核：附{dept}说明和原通报，请有权督查单位核定，未确认不填已销号；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "替部门虚写已整改：替他们在说明里写一句「已整改到位」，反正没人下来看" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟明确经办时限并如实回访：找{dept}定下经办人和答复时限，先回{person}说明进度，超期记入台账；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟协调当日阶段答复再办实质问题：先解决来电人信息不通，实质事项按合法期限处理，避免承诺当天全部办结；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟按热线程序催办并上报超期：保留已签收状态和三次来电，提请主管督办，向{person}告知实际进度；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚写群众理解和已答复回访：回访记录里填「已答复，群众表示理解」" }
      ]
    },

    /* --- C5 要素与资金配置：报账、维修、采购、付款 --- */
    {
      id: 'gov.C5.f', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '接待的{amount}，发票开的是「办公用品」',
      body: '上个月{dept}来人的两顿饭，{amount}，餐馆只能开「办公用品」的票。经办的人把票递给你，说历来都这么报，财务那边也认。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实接待凭证按真实科目报销：据实换票，审批单、菜单、来人名单一并附上，名目不符的一律不报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟单独申报合规接待部分：核实标准和名单，真实餐饮票可补开则补，超标或无据支出暂不报；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回名目不符凭证审核：附接待事实与原票，报财务审查合法更正办法，不能据不实票入账；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "把餐费伪报办公用品：就按「办公用品」入账，金额不大，没人会翻" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法申请应急维修并落实值班过渡：核实紧急采购适用条件，按合法授权和必要程序维修，不能应急则协调可用房间，不事后补造比价；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟借用临时设备待常规维修：协调风扇或可用值班室，按三家比价和合同程序修空调，接受等待成本；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交急修与经费申请：附故障、值班影响和报价，获审定后按适用采购规则办理；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让值班员自担设备保障拖到年底：让值班的自己带个风扇，等年底再说" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实提标必要性控制合法预算：把提标的实底摸清，能压的压回预算内，确需提标的逐项论证单独报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟缩减非急项目保必要规格：在批准预算内减少数量或延后部分配置，保留确有需要的功能，方案经审核后采购；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交提标差额预算审查：列明原规格、必要性及追加需求，获批前不超额采购；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "超预算报采购后补资金：照单报上去，多出来的钱年底再调" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法审查合同调整与付款条件：核实履约和资金困难，确需变更时依采购合同规则报审有效补充协议，具备合法付款依据再支付；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保原付款条件协调缩减活动：依法协商减少可调整范围或合规周转，不由机关擅自提前支付，承担规模减少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交预付款诉求合同审核：附原合同、履约进度和撤场风险，报法务财务审查，未获批准不改节点；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "提前付七成并补造验收：先付七成，验收单回头补一张" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实原始数据争取按期报送：找到{dept}的报表经办要原始数，核过后赶在锁库前报，事后书面确认；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分列已核数据与缺报项：其他部门先完成真实汇总，{dept}缺报如实说明并申请补报渠道，不填旧数占位；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报缺报情况申请合法补录：留存请假及催报记录，报主管审定代报授权或续报安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝协调让部门故意超期：明知可联系原始数据仍不催办，等对方被通报" }
      ]
    },
    {
      id: 'gov.C7.g', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '{subject}那几次会的记录本不见了',
      body: '整理档案时发现，{subject}那几次会的记录本不在柜子里。问了一圈，有人说借去抄过，抄完不知道放哪了。检查组要看原始记录。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟查借阅去向并如实说明缺失：查到借阅去向，实在找不到就按参会人笔记还原，如实报检查组；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟用纪要及参会笔记佐证事实：原始本缺失明确标注，真实补记注明形成日期，减少等待找回后才交材料；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报告原始记录遗失申请核查：封存借阅资料，报档案主管审定补记与责任调查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "倒抄记录伪装当年原本：找本空本子照纪要补抄一遍，日期往前填" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟跟踪真实在办事项形成短稿：挑两件正在做的事跟到底，一事一报，写短写实；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中整理已完成小事分批报送：以现有可证实内容成稿，减少长期跟线取材成本，不虚构新成果；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交信息素材不足及选题计划：列明可核材料和拟跟踪项目，请主任审定报送方向；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "摊派稿数逼科室编成果：给各科室摊任务，一人交三篇凑数" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核工作量定督办责任并依法调配人手：先把现行的活盘一遍，督办清单拆到人定时限，办不动的调人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留兼岗建立每周督办清单：不设专班，把督办清单定到人，每周过一遍进度" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交专班与兼岗两方案审议：附工作量、可用人员及替代安排，按权限审定后调整" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挂督办专班牌却不落实责任：挂个牌子，人还是原来那几个人" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按职责分解问题限时治理：核清原因后明确各部门主办和反馈，利用日常机制推动整改，不重复设无必要专项" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "立小范围试点专项整治：立个小项，只整治最集中的两个点" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交跨部门问题归口会商：列明本口与邻部门职责、问题清单，获审定后按合法分工督办" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "立大专项造声势掩盖职责悬空：立大项、发文件、开动员会，声势先做出来" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清其他费用依据再上会：让{dept}当场调来{amount}的明细和依据，补不齐就剔除，会上说明缘由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "剔除未核费用先审其余方案：有依据部分正常上会，存疑{amount}补齐后另审，减少整体延误" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回无明细费用补证审核：未有有效依据前不提交该款审议，向会议说明原因" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐去无依据费用让方案蒙混过会：不吭声，主席不会一行行看" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拒收财物并依法随机抽取回避专家：信封原样退回并留书面记录，名单按回避原则随机抽取，全程留痕" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用合规专业小组评审：按既定专家规则选择匹配领域人选并严格回避，信封退还报备，接受评审视角较集中" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报告信封及专家抽取规则审查：将接触记录交纪检，名单按合法程序报审，不受赠影响" },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', text: "收信封替申请人撤换严审专家：收下，把名单里两个爱挑刺的换掉" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "补核主任意见后按流程报送：先跟主任核准口径，签「请主任核后报」，退回补流程并当面跟{dept}说清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法申请替代授权审核：符合制度时由获授权主持工作的负责人先核，避免等待主任返岗，保留真实签批记录" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回请示补齐主任审核：登记急件及缺核事实，请主管协调，未获有效审核不签同意" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "越过主任审核直接签同意：直接签了，事情又不大" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实现场工程与监理资料再验收：按合同及验收规则核量，缺证补真实报告，符合付款条件才依法拨尾款" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项目核验支付合格部分：合同和规则允许时，已独立验收且资料齐全部分结算，存疑点暂缓，减少整批压款" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交缺监理验收材料审核：列明照片和签字表无法证明之处，报主管及工程部门补核，未合格不付款" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', advance: true, text: "凭照片签验收拨全款：签了拨全款，照片看着挺像" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清加班事实依法审超支：对照标准、审批和票据，合规应付款依法申报，超预算按权限调整，不因票齐直接放行" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分笔办理预算内合规餐补：确认可报部分先付，超额及缺计划部分另审，不挪动实际消费月份" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交餐补超支说明预算审核：附加班记录和票据，获审定后按真实期间入账" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "拆单跨月掩盖餐补超支：拆成两张单子，分两个月报" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "压减会务成本依法申报资金：先把会务必需项压到最简，按标准编明细预算报专项，缺口如实说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改线上线下结合缩减接待规模：依法调整会议安排，保留必要现场考察，减少住宿用车费用，仍按预算审批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交会务预算缺口审批：按标准列明费用和合法来源，获批后组织，不能向企业乡镇摊派" },
        { tier: 'poor', mods: { overreach: 1 }, decide: 'improper', text: "按人头向乡镇强摊会务费：让各乡镇按人头分摊，一家出一点" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按证据逐项复核自评分档：照材料逐项核，够不上的当面降档、让{unit}签字确认后再报考核组" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点核高档指标再分批查其余：先纠正明显无依据优秀，其他项目照统一标准核验，说明进度不先报全优秀" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交自评材料补充审核：退回缺证项目，请考核组按统一标准审定档次" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照报全优秀隐瞒依据不足：全照报，反正是他们自己评的" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实判定不达标并设复验节点：到{org}现场把不达标处核实，结论照实写，整改清单和复验节点一并列明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项验收独立合格部分：仅在规则允许且不影响整体安全时分别验收，缺陷部分整改后复验，不把全项目写合格" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请验收争议技术复核：附两处缺陷及企业意见，交有权验收人员审查，结论未定不签合格" },
        { tier: 'poor', mods: { corrupt: 1, noBenefit: true }, decide: 'improper', advance: true, text: "照顾企业人情虚签项目合格：签「合格」，企业说不会忘了这份情" }
      ]
    }

  ], 'gov');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
