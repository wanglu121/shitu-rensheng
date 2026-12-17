/* 民政线试点（2026-12-17）：先改条线，后改班子层。
 * 原则：概括母题只定义冲突结构；平台、系统、座位、管辖、资源、禁区决定填充。
 * 本文件只登记民政线处境，不走 factFill 填充，不生成交办选项。
 * 项目入口在本线登记后，instantiate 的 crossLine 兜底自动对民政线关闭。
 */
(function (ST) {
  'use strict';
  var C = ST.content;
  C.linePilots = C.linePilots || {};
  C.linePilots.mca = {
    line: 'mca',
    name: '民政',
    functions: ['社会救助', '养老服务', '儿童福利', '残疾人权益与无障碍', '退役军人优抚安置',
      '慈善与社会组织', '基层治理', '区划地名', '婚姻收养', '殡葬服务', '福利彩票公益金', '妇女儿童权益'],
    seats: {
      'C@gov.staff': { platform: '县级平台', system: '政府条线', seat: '经办', scope: '一户一事',
        verbs: ['查清', '汇报', '留痕'], resources: ['核查记录'], forbidden: ['决定待遇', '调资金', '承诺名额'] },
      'C@gov.inner': { platform: '县级平台', system: '政府条线', seat: '内设负责人', scope: '一个股室',
        verbs: ['分活', '把关', '拟方案'], resources: ['股室人力', '审核意见'], forbidden: ['最终拍板', '跨部门调钱'] },
      'D@gov.dept': { platform: '县级平台', system: '政府条线', seat: '部门副职', scope: '分管领域',
        verbs: ['协调', '督办', '提方案'], resources: ['分管预算建议', '部门协调'], forbidden: ['代替局长定全局', '管干部任免'] },
      'M@gov.dept@county': { platform: '县级平台', system: '政府条线', seat: '部门主官', scope: '全县民政线',
        verbs: ['定名单', '调资金', '管机构', '担责任'], resources: ['救助资金', '机构许可与监管', '公益金项目'],
        escalation: '只处理跨乡镇街道、成规模投诉、需县级定规则或分资金、机构重大风险；单个社区和个案由社区、街道、乡镇先行解决',
        forbidden: ['替县委管干部', '替纪委办案', '实施其他部门工程', '替社区和街道处理日常个案'] },
      'M@gov.dept@city': { platform: '市级平台', system: '政府条线', seat: '部门主官', scope: '全市民政线',
        verbs: ['分资金', '定口径', '压区县', '督查'], resources: ['市级专项资金', '考核指标'],
        forbidden: ['直接决定某一户待遇', '调动全市财政'] },
      'M@gov.dept@province': { platform: '省级平台', system: '政府条线', seat: '部门主官', scope: '全省民政线',
        verbs: ['定政策', '分盘子', '督查', '选试点'], resources: ['省级政策口径', '转移支付建议'],
        forbidden: ['直接指挥县里个案', '代替财政厅批预算'] },
      'P@gov.dept@central': { platform: '中央平台', system: '政府条线', seat: '部门主官', scope: '全国民政制度',
        verbs: ['定制度', '选试点', '定标准'], resources: ['全国政策', '中央补助测算'],
        forbidden: ['直接给某县拨钱', '命令地方人事'] }
    }
  };

  function opt(decide, tier, text, extra) {
    return Object.assign({ act: decide === 'accomplish' ? 'verify' : decide === 'tradeoff' ? 'condition' :
      decide === 'procedural' ? 'defer' : 'push', text: text, mods: decide === 'improper' ? { overreach: 1, noBenefit: true } : {},
      tier: tier, decide: decide, advance: false }, extra || {});
  }
  function choices(a, b, c, d) {
    return [opt('accomplish', 'great', a), opt('tradeoff', 'good', b),
      opt('procedural', 'pass', c), opt('improper', 'poor', d)];
  }
  function tpl(id, band, variantKey, source, affair, title, body, opts, extra) {
    var role = variantKey.charAt(0);
    var phase = role === 'C' ? 4 : 5;
    var size = role === 'C' ? 0.5 : role === 'D' ? 1 : band === 'county' ? 1.5 : 2;
    var variant = { title: title, body: body, source: source, slots: {}, phase: phase,
      affair: affair, size: size, flags: { overreach: true }, opts: opts };
    var variants = {}; variants[variantKey] = variant;
    return Object.assign({
      id: id, line: 'mca', ownerLine: 'mca', source: source, cluster: 'livelihood',
      title: title, body: body, opts: opts, slots: {}, affair: affair, scope: 'external',
      urgency: 2, priority: 2, decay: 1, flags: { overreach: true }, bandGate: [band], portfolio: false,
      foundationDaily: false, achievement: 'business', version: 4, roles: [role],
      phase: phase, size: size, variants: variants, situationPilot: true, noDelegate: true,
      coreKey: id
    }, extra || {});
  }
  function chief(id, band, source, affair, title, body, opts, extra) {
    return tpl(id, band, 'M@gov.dept', source, affair, title, body, opts, extra);
  }

  var list = [
    /* 同一母题在县民政线不同座位的三种填充：经办、内设、分管副职。 */
    tpl('mca.C4.pilotlist', 'county', 'C@gov.staff', 'people', 'executive',
      '老人去世三个月，低保还在儿子卡里',
      '青坪村王奶奶去世三个月，低保仍打进儿子账户。村支书私下找你：儿子刚失业，先别上报；村里新申请的李家也等着这个名额。股长只问你一句：名单核实到哪一步了？',
      choices('如实上报核查记录，名额转给等待户', '先劝儿子主动退回并申请临时救助，月底前办结',
        '把争议情况报股长，请股长定上报时点', '暂缓上报，等新名单一起调整')),
    tpl('mca.C4.pilotreview', 'county', 'C@gov.inner', 'own', 'supervisory',
      '股里三个人，要核完两千户名单',
      '低保动态核查只剩十天，股里三个人要核两千户。乡镇报上来的变动名单互相矛盾，局长要求不能再出现死人领钱。你的审核意见将决定哪些户先停、哪些户保留。',
      choices('按死亡、就业、财产变动分级核查，先处理证据确凿户', '抽查高风险乡镇，其余要求乡镇负责人签字担保',
        '报局长申请延期并增派乡镇人员', '按乡镇名单直接通过，抽查时再解释')),
    tpl('mca.D5.pilotcoord', 'county', 'D@gov.dept', 'cross', 'supervisory',
      '财政卡住救助资金，乡镇等着发钱',
      '你分管救助。财政局以名单不准为由压下860万救助资金，乡镇已经通知群众下周领钱。局长让你先协调，协调不成再上会。',
      choices('带审计抽查结果去财政局，逐项对清争议名单', '先争取发放无争议部分，争议户单独复核',
        '把分歧报局长，请局长与财政局长当面定', '让乡镇先垫付，资金到位后再补手续')),

    /* 县民政局长：定名单、调资金、管机构、担责任。 */
    chief('mca.M5.pilotelder', 'county', 'key', 'supervisory', '养老院夜里只有一个人',
      '凌晨两点，福寿养老院86位老人只有一名护工值班，消防通道堆着纸箱。院长说工资三个月没发，人都跑了；去年拨的运营补贴被他先还了装修贷款。明天省检查组到县，县长在群里点名：今晚必须稳住。',
      choices('派局干部轮班守夜，明天如实汇报并停业整顿', '借调乡镇卫生院护工顶三天，检查后再查补贴挪用',
        '只下整改通知，要求院长自筹工资把人叫回来', '让院长连夜补齐值班表，检查时按表汇报')),
    chief('mca.M5.pilotlist', 'county', 'key', 'supervisory', '死人还在领补贴，活人排不上队',
      '审计抽查发现214名已注销残疾证人员仍在领补贴，37名新办证残疾人排队三个月。财政说盘子只剩41万，残疾人服务中心主任求你别一刀切停发，里面有几户只是证件过期、确实困难。',
      choices('立即停发追回，先把新排队的人补进去', '逐户复核，困难续发、冒领追回',
        '用局里机动经费先垫新名单，旧账慢慢追', '把审计名单压到整改期后再处理')),
    chief('mca.M5.pilotcommunity', 'county', 'cross', 'deliberative', '十七个社区议事规则各行其是',
      '全县17个社区推进停车收费和公共收益议事，三个街道已经引发集体投诉：有的只通知业主，有的租户能表决，有的物业代签。街道处理口径互相矛盾，县信访局转来联名件，要求民政局统一居民议事规则。',
      choices('出台县级议事示范规则，租住居民参与和表决边界写清', '先选三个争议社区试点，成熟后再全县推广',
        '只发指导意见，具体争议仍由街道逐个处理', '由县民政局统一核定各社区收费方案，居民只负责执行')),
    chief('mca.M5.pilotfuneral', 'county', 'people', 'supervisory', '惠民殡葬减免，票据里还收着钱',
      '殡仪馆合同写明减免项目，实际票据仍把减免项塞进套餐收费。馆长说这是行业惯例，去年还给局里解决了两个家属就业。',
      choices('退费整改，公开收费目录', '先退投诉户，其他收费慢慢规范',
        '内部提醒馆长，不公开处理', '让馆长补签自愿选择套餐的确认单')),
    chief('mca.M5.pilotcharity', 'county', 'own', 'supervisory', '慈善捐款指定给了关系户',
      '企业捐赠200万指定用于困难学生，名单里却有捐赠方亲属和两名干部子女。慈善会会长说企业点名要这几个人，不答应明年就不捐了。',
      choices('剔除不符合条件者，公开受助名单', '接受指定捐赠，另找资金补真正困难学生',
        '退回捐款，重新募集', '把关系户包装成困难学生入选')),
    chief('mca.M5.pilotflood', 'county', 'key', 'executive', '暴雨夜，救助站只剩23张床',
      '暴雨导致低洼片区进水，救助站涌入90多人，只剩23张床。附近学校体育馆能用，但校长怕担责；酒店老板愿意提供房间，价格是平时的三倍。',
      choices('协调学校开放体育馆，局里派人值守', '按高价包酒店房间，先把人安顿下来',
        '只接收老人儿童，其他人自行投亲', '把人数压到床位以内上报，剩余群众自行疏散')),
    chief('mca.M5.pilotvet', 'county', 'people', 'deliberative', '退役军人安置，岗位只剩一个',
      '今年符合安置条件的退役军人有9人，事业单位岗位只剩1个。最有竞争力的是立功人员，最困难的是伤残老兵，组织部还塞来一个关系户。',
      choices('按量化评分安置立功人员', '优先伤残老兵，其他人货币补偿',
        '把评分和困难情况一并报县委定', '给关系户，其他人明年再说')),
    chief('mca.M5.pilotadopt', 'county', 'people', 'executive', '三十七户收养登记积压',
      '全县37户收养登记积压，最长拖了三年。卡点集中在亲生父母确认、弃婴公告和户口衔接，多个孩子下个月要上幼儿园。乡镇和街道都说程序不在自己手里，家长联名到县里要求给说法。',
      choices('逐户分类推进，公告、司法和户口衔接同步办', '先解决入园在即的孩子，其余分批清理',
        '把积压清单报县政府联席会议，明确各部门时限', '让养父母私下协商确认，登记材料按已确认办理')),
    chief('mca.M5.pilotshelter', 'county', 'key', 'executive', '庇护所地址被泄露了',
      '家暴受害者庇护所地址被施暴者找到，妇联要求连夜转移6名妇女儿童。可用场所只有养老院空房和一家宾馆，转移车辆也只有一辆。',
      choices('连夜转移到宾馆，协调公安警戒', '转移到养老院空房，加强门禁',
        '先报警处理施暴者，暂不转移', '让受害者各自投亲，庇护所暂停接收')),
    chief('mca.M5.pilotlottery', 'county', 'own', 'deliberative', '福彩公益金，三个项目抢一笔钱',
      '福彩公益金还剩300万：养老院消防改造要180万，社区食堂要150万，残疾人康复中心要160万。三个项目都有领导打招呼，年底前必须花完。',
      choices('优先消防改造，剩余给康复中心', '三个项目各砍一部分，同步开工',
        '全给社区食堂，先做见效最快的民生项目', '把公益金拆成小额项目，照顾各方关系')),
    chief('mca.M5.pilotaudit', 'county', 'key', 'supervisory', '审计回头看，旧账一起翻出来',
      '年终审计进驻，重点看补贴、公益金和机构补贴。你今年的几次决定都被调出档案，县长问你：有没有需要提前说明的？',
      choices('主动说明问题和整改计划', '只提供材料，不主动解释',
        '请县长出面协调审计口径', '让经办人员补齐缺失签字和说明')),
    chief('mca.M5.pilotcareer', 'county', 'bureau', 'deliberative', '组织部谈话：副县长还是继续当局长',
      '组织部征求意见：副县长分管民政、教育、卫健，位置更高但要替全县兜底；继续当局长，明年有机会争市局副局长。你今年留下的账本，将决定别人怎么评价你。',
      choices('争取副县长，进入县域治理', '继续当局长，争市局副局长',
        '先不表态，看换届风向', '请县长和组织部长为你运作更稳妥的位置')),

    /* 市民政局长：分资金、定口径、压区县。 */
    chief('mca.M5.pilotcityfund', 'city', 'key', 'deliberative', '六个区县都说自己最困难',
      '市级救助资金比去年少18%，六个区县报上来的困难人数却涨了31%。随云县数据最扎实，临江区数字最夸张，但临江区书记刚在常委会上支持过你的养老项目。资金分配表今晚要报分管副市长。',
      choices('按核实人数和财政困难度分配', '保基数、压增量，各区县平均分担',
        '照顾临江区，其他区县再想办法', '按上报人数分配，谁报得多谁拿得多')),
    chief('mca.M5.pilotcityelder', 'city', 'cross', 'supervisory', '养老机构跨县收老人，补贴谁出',
      '临江区养老机构接收了300名随云县老人，市级补贴按户籍发放，随云县不愿出钱，机构开始拖欠护工资。两个区县局长都等你定口径。',
      choices('按实际居住地结算，市级资金直达机构', '户籍地与居住地各承担一半',
        '暂停新增跨县接收，先清旧账', '让机构自行向老人家属补收差额')),
    chief('mca.M5.pilotcityorg', 'city', 'own', 'supervisory', '社会组织年报好看，项目没落地',
      '全市社会组织年报合格率98%，抽查却发现三家机构的公益项目只停留在照片和签到表。民政局刚被评为社会组织监管先进单位。',
      choices('公开抽查结果，限期整改并暂停评优', '内部约谈三家机构，项目补做后再报',
        '把问题写入年报核查口径，明年从严', '维持先进单位材料，抽查结果不公开')),
    chief('mca.M5.pilotcitydata', 'city', 'bureau', 'deliberative', '区县数据互相打架，市长要一个数',
      '救助人数、养老床位、残疾人补贴三套数据对不上。市长明天汇报要用一个准确数字，统计局说民政口径太宽，财政局只认实际发放数。',
      choices('按实际发放和在册服务双口径汇报', '采用财政发放数，先保证账目一致',
        '采用区县上报数，保住覆盖率指标', '把三套数据平均后上报')),

    /* 省民政厅长：定政策、分盘子、督查、选试点。 */
    chief('mca.M5.pilotprovpolicy', 'province', 'key', 'deliberative', '政策一放宽，全省多出九万人',
      '拟把救助认定从收入单指标改为支出核减，基层普遍叫好。财政厅测算：全省新增9.2万人，三年多支出14亿。两个市已经先行试点，一个效果很好，一个把口子开得过大。省长等你拿方案。',
      choices('全省推开，资金分三年到位', '扩大试点，先锁支出类型和上限',
        '维持现行口径，只做个案救助', '先发文件不落实资金，让市县自行消化')),
    chief('mca.M5.pilotprovfund', 'province', 'own', 'deliberative', '转移支付怎么分，穷市富市都来找',
      '省级救助转移支付要重新分配。穷市说财力弱应多补，富市说人口多、服务量大。财政厅要求公式简单，基层要求照顾历史基数。',
      choices('按困难人口、财力缺口和绩效公式分配', '保历史基数，新增资金向穷市倾斜',
        '切出一块机动资金，逐市谈判', '按各市上报需求比例分配')),
    chief('mca.M5.pilotprovinspect', 'province', 'key', 'supervisory', '督查发现基层在赶人出名单',
      '省级督查发现两个县为完成救助精准率，批量清退边缘困难户。县里说不清理就完不成考核，群众已经开始上访。',
      choices('叫停批量清退，逐户复核并通报', '保留精准率考核，但设置申诉复核通道',
        '把考核指标改成应保尽保和错保率双控', '让县里先把上访压下去，督查报告从轻写')),
    chief('mca.M5.pilotprovpilot', 'province', 'cross', 'deliberative', '养老服务试点选哪座城市',
      '全省养老服务试点只有一个名额。省会条件最好，临水市老龄化最重，随云县所在的市基层意愿最强。每个市都派副市长来汇报。',
      choices('选老龄化最重的临水市，验证真实难题', '选省会，先做出可复制样板',
        '拆成三个小试点，分别验证机构、社区、农村模式', '按领导打招呼顺序安排试点')),

    /* 民政部部长：定制度、选试点、对全国负责。 */
    tpl('mca.P5.pilotnation', 'central', 'P@gov.dept', 'key', 'deliberative',
      '一张名单，牵动全国救助制度',
      '多地反映救助名单更新滞后：该退的没退，该进的进不来。改革方案有两条路：全国统一数据平台，或只定标准、地方自建。平台建设要三年，涉及个人信息和地方财政；不定标准，各地口径继续打架。',
      choices('建全国平台，分省接入', '只定标准和接口，地方自建',
        '先选五省试点，两年后评估', '发文要求各地限期清零，不给平台和资金')),
    tpl('mca.P5.pilotstandard', 'central', 'P@gov.dept', 'own', 'deliberative',
      '养老服务标准定高了，县里做不到',
      '全国养老服务标准征求意见，东部省份要求提高夜间照护比例，中西部县级机构说招不到人。标准定高了会逼机构造假，定低了又保不住老人安全。',
      choices('分档定标准，中央补助向中西部倾斜', '全国统一高标准，分三年达标',
        '只定安全底线，服务等级由地方分级', '按东部样板定标，达不到的机构限期退出')),
    tpl('mca.P5.pilotdata', 'central', 'P@gov.dept', 'cross', 'supervisory',
      '地方报上来的覆盖率太整齐了',
      '全国救助覆盖率连续三年精确到小数点后一位，各省数字异常整齐。督查组怀疑地方在按指标倒推名单，财政部门却要用这组数据编预算。',
      choices('开展全国抽样复核，公开口径差异', '先改指标，不再考核覆盖率单项',
        '要求各省自查自纠，保留原数据编预算', '把异常整齐的省份评为先进，树立样板'))
  ];

  /* 本线项目入口：民政主官的政绩来自民政项目，不再借其他条线工程。 */
  function projectTpl(typeKey, band, name, title, body, full, partial) {
    var opts = [
      opt('accomplish', 'great', full, { startProject: { approved: true, typeKey: typeKey, name: name, cluster: 'livelihood', size: 1.5, next: 'verified' } }),
      opt('tradeoff', 'good', partial, { startProject: { approved: true, typeKey: typeKey, name: name, cluster: 'livelihood', size: 1.5, next: 'staged' } }),
      opt('procedural', 'pass', '保留测算、资金和不同意见，提交有权环节复核，未确认部分不提前宣布完成'),
      opt('improper', 'poor', '把计划数写成已完成数，先把项目报上去')
    ];
    return chief('project.' + typeKey + '.' + band, band, 'own', 'deliberative', title, body, opts,
      { projectType: typeKey, coreKey: 'project.' + typeKey, portfolio: true, priority: 2 });
  }
  list.push(
    projectTpl('mca-care', 'county', '县域养老照护提升', '县域养老照护提升：夜班人手从哪里来',
      '全县养老机构缺夜班护工47人，财政只能补一半工资。机构说招不到人，乡镇卫生院有闲置护士，老人家属要求先保安全。',
      '核定工资补贴、培训和夜班排班后批准实施', '先补高风险机构夜班，其余分批招聘'),
    projectTpl('mca-care', 'city', '市域养老照护协同', '市域养老照护协同：床位空着，老人排队',
      '全市养老床位空置率18%，失能老人却排队等护理床。普通床位多、护理床少，区县不愿把补贴给跨区机构。',
      '按失能等级改造护理床并跨区结算', '先改造排队最长的三个区县'),
    projectTpl('mca-care', 'province', '省级养老服务提升计划', '省级养老服务提升计划：标准和钱要一起定',
      '省级养老服务提升计划要定夜间照护标准和补助办法。东部市要求高标准，中西部县说招不到人，财政厅只给三年预算。',
      '分档定标准，补助向中西部和夜班倾斜', '先在五市试点，再全省推开'),
    projectTpl('mca-relief', 'county', '救助精准化工程', '救助精准化工程：名单准了，群众会不会被误伤',
      '救助名单要与死亡、就业、财产数据比对。财政希望少发错钱，乡镇担心边缘困难户被误停，审计要求年底前完成。',
      '数据比对加逐户复核，误停可快速恢复', '先比对死亡和重复领取，财产变动后置'),
    projectTpl('mca-relief', 'city', '市域救助数据协同', '市域救助数据协同：区县口径先统一',
      '六个区县救助认定口径不同，同一户跨区迁移后待遇忽高忽低。市级平台要统一规则，但区县怕失去裁量权。',
      '统一认定口径和迁移衔接，保留个案复核', '先统一死亡、重复领取等硬指标'),
    projectTpl('mca-relief', 'province', '省级社会救助改革', '省级社会救助改革：支出核减要不要全省推开',
      '支出核减试点让更多因病致贫家庭进入救助，财政测算三年多支出14亿。试点市效果分化，省长等方案。',
      '全省推开并锁定支出类型和上限', '扩大试点两年后再评估'),
    projectTpl('mca-community', 'county', '社区治理提升工程', '社区治理提升工程：阵地建好了，谁来用',
      '社区服务中心刚建成，居民活动、养老助餐、儿童托管都想进驻。街道说人手不够，社会组织想承包，居民怕收费。',
      '按居民需求排服务清单，公开收费和补贴', '先开助餐和儿童托管，其他服务后置'),
    projectTpl('mca-community', 'city', '市域社区服务协同', '市域社区服务协同：社会组织良莠不齐',
      '全市社区服务由120家社会组织承接，评估发现三分之一只有活动照片。区县希望保住本地组织，财政要求按绩效付费。',
      '按服务人次和满意度付费，淘汰空转组织', '先整改问题组织，明年再淘汰'),
    projectTpl('mca-community', 'province', '省级基层治理试点', '省级基层治理试点：减负还是加码',
      '基层治理试点要减少社区台账，但各厅局都想把自己的工作塞进社区。试点市反映：牌子少了，报表没少。',
      '建立社区事项准入清单，新增事项须省级审核', '先清理牌子和重复报表，事项准入后置')
  );

  C.addTemplates(list, 'mca');
})(typeof window !== 'undefined' ? window.ST : global.ST);
