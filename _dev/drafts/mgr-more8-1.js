/* ============================================================================
 * L5-content/lines/mgr-more8-1.js —— M 格（局长/正职）补厚第 1 组
 * tax+7 / tobacco+7 / fsr+3 / samr+4 / audit+3 = 24 条（roles:['M']，相位限 3/5/6）
 * 依据：局长格（chief→M）在多数线模板 <10，3 月窗口同模板重复偏高（m18422 三原则）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ===== tax +7 ===== */
    {
      id: 'tax.M3.c', line: 'tax', phase: 3, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '出口退税与口岸数据对不上，{amount}的退税卡在「单证流」',
      body: '口岸物流数据与退税申报对不上：{amount}的退税单证里，运输记录与报关批次错位，{dept}说要「以单证为准」，企业说货真着呢。会签纪要要你拍板。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「数据互认+疑点个案核」机制：运输与报关数据按月自动比对，疑点单证限时核函，无责企业退税不滞留' },
        { tier: 'good', mods: {}, text: '先放证据链完整批次，疑点件逐票核函' },
        { tier: 'pass', mods: {}, text: '按老规矩让企业补材料，补齐再退' },
        { tier: 'poor', mods: {}, text: '数据打架就都先压着，出了投诉再说' }
      ]
    },
    {
      id: 'tax.M3.d', line: 'tax', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省局交叉稽查指令到了，{amount}户名单「不许打招呼」',
      body: '省局交叉稽查指令：外市检查组进驻查{amount}户，明令本地不得干预。可名单里有{person}的企业——纳税大户，地方领导递过话。执行口径要你表态。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '按指令原文执行不打折扣：名单不增删不排序，打招呼的按干预登记，检查保障到位、干预一律留痕上报' },
        { tier: 'good', mods: {}, text: '照单执行，说情登记但先内部消化' },
        { tier: 'pass', mods: {}, text: '把{person}的批次「排后」一点' },
        { tier: 'poor', mods: {}, text: '地方关系要紧，名单微调再报上去' }
      ]
    },
    {
      id: 'tax.M5.a', line: 'tax', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '稽查办案经费{amount}，「办大案」还是「撒胡椒面」',
      body: '稽查办案经费{amount}分配：虚开链条案要集中投入{days}跟踪，日常小额案件也要开门。集中就顾不了面，撒面就办不成大案。分配方案你拍板。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '六四开：链条案集中投入定专班，日常案件保基本运转，方案附案件预期与退出机制，办案成果季度公示' },
        { tier: 'good', mods: {}, text: '链条案先保，日常按上年基数' },
        { tier: 'pass', mods: {}, text: '按科室人头均分，谁也不得罪' },
        { tier: 'poor', mods: {}, text: '经费先挪着应急，办案靠觉悟' }
      ]
    },
    {
      id: 'tax.M5.b', line: 'tax', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '办税服务厅改造{amount}，「智能化」还是「多开窗」',
      body: '办税厅改造预算{amount}：一版买智能终端搞「无人办税」，一版加开窗口加人手。老年人不会用终端的投诉{days}内已有{amount}条。方案要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' }, amount2: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '「终端+人工兜底」双轨改造：智能终端提效率，保留人工窗口并设帮办岗，适老服务考核进窗口绩效' },
        { tier: 'good', mods: {}, text: '先加窗口稳住投诉，终端明年再上' },
        { tier: 'pass', mods: {}, text: '按智能终端版走，老人让志愿者帮' },
        { tier: 'poor', mods: {}, text: '厅面刷亮就行，投诉哪年没有' }
      ]
    },
    {
      id: 'tax.M5.c', line: 'tax', phase: 5, roles: ['M'], size: 1.5, cluster: 'tech',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '省局系统升级切换{days}，{amount}户申报要「抢窗口」',
      body: '省局金税系统{days}后停机切换，窗口期{days}。辖区{amount}户的月度申报要挤在窗口内办完，漏报的算逾期。分流方案要你定。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按行业分时预约+线上分流：重点企业专窗预约，线上申报群发操作指引，逾期责任因系统切换的统一豁免并公告' },
        { tier: 'good', mods: {}, text: '分时预约办，公告顺延口径' },
        { tier: 'pass', mods: {}, text: '发个通知让大家抓紧报' },
        { tier: 'poor', mods: {}, text: '窗口就那么大，挤不上的算自己倒霉' }
      ]
    },
    {
      id: 'tax.M6.b', line: 'tax', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '稽查案件「打招呼」记录{amount}条，处理要动自己人',
      body: '稽查案件说情登记{amount}条：有熟人递话、有中间人约饭、有一条来自系统内部。登记了没处理，制度成了摆设。处置口径{days}内要出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐条核查分类处理：涉内部人员的报纪检，外部说情的函告其单位，案件承办人未报告的连带追责，通报不留情面' },
        { tier: 'good', mods: {}, text: '内部人员的报纪检，其余约谈了事' },
        { tier: 'pass', mods: {}, text: '重新登记一遍「已提醒」，翻篇' },
        { tier: 'poor', mods: {}, text: '都是人情社会，登记本合上吧' }
      ]
    },
    {
      id: 'tax.M6.c', line: 'tax', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '「执法像抢劫」的帖子挂了{days}，当事人{person}要说法',
      body: '{person}发帖称查账「进门不出示证件、扣账本不开清单」，帖子挂了{days}、转发过万。调卷发现程序瑕疵三处。处置与整改{days}内要给全网交代。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '公开回应+依法纠错：程序瑕疵属实即纠正并致歉，涉事人员按执法责任制处理，执法全程记录制度当月落地，回访{person}' },
        { tier: 'good', mods: {}, text: '更正瑕疵、内部处理、书面答复当事人' },
        { tier: 'pass', mods: {}, text: '发「正在核实」的通报，冷处理' },
        { tier: 'poor', mods: {}, text: '让{person}删帖，其他都好说' }
      ]
    },

    /* ===== tobacco +7 ===== */
    {
      id: 'tobacco.M3.c', line: 'tobacco', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '联合打假{amount}的罚没款归属，{dept}要「五五分」',
      body: '与{dept}联合打假查获案值{amount}，罚没款归属谈不拢：对方要五五分，按贡献该三七。经费分摊与案件移交的规则不立，下次联合就没人出力。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「谁主办谁多得+经费实报」定规则并会签：罚没入库走法定渠道，协作经费按实结算，规则公示后长期执行' },
        { tier: 'good', mods: {}, text: '本次按四六照顾积极性，规则另议' },
        { tier: 'pass', mods: {}, text: '按对方要求五五分，和气要紧' },
        { tier: 'poor', mods: {}, text: '款全划给对方，以后案子让他们办' }
      ]
    },
    {
      id: 'tobacco.M3.d', line: 'tobacco', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省局烟叶调拨计划调整，{amount}担合同「种了收不上」',
      body: '省局调拨计划调整，辖区{amount}担烟叶合同要核减两成——烟苗已下地，烟农按合同备的肥。减下来的产量算谁的，补偿怎么定，协调会{days}内开。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '向省局据实反映争取核减缓一年，当年缺口按合同价兜底收购转工业储备，烟农一分不亏，方案书面上报' },
        { tier: 'good', mods: {}, text: '按比例分摊到户，兜底价格从优' },
        { tier: 'pass', mods: {}, text: '按省局计划执行，烟农工作乡镇去做' },
        { tier: 'poor', mods: {}, text: '计划就是计划，让烟农自认倒霉' }
      ]
    },
    {
      id: 'tobacco.M5.a', line: 'tobacco', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '打假专项经费{amount}，「守要道」还是「扫全城」',
      body: '打假经费{amount}：物流要道布控见效但成本高，全城零售户排查覆盖广但人手摊薄。两派方案各有{days}的验证数据。你定盘子。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「要道布控+数据筛查」为主、零售排查按风险分级：经费按查处案值与假烟流出量双指标复核，季度调整投向' },
        { tier: 'good', mods: {}, text: '要道为主，零售抽查三成' },
        { tier: 'pass', mods: {}, text: '两版经费对半，各试一季' },
        { tier: 'poor', mods: {}, text: '经费平摊到月，花完拉倒' }
      ]
    },
    {
      id: 'tobacco.M5.b', line: 'tobacco', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '卷烟物流中心技改{amount}，「上分拣线」还是「修库房」',
      body: '物流中心技改{amount}：分拣自动化线能省{days}的工时但维护贵，修库房扩容稳当但效率不变。旺季{days}后到，改造窗口只有一个。你拍板。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按吞吐数据算账：旺季峰值决定分拣线优先，库房维修保安全底线，两期排布并附投资回收测算，不拍脑袋' },
        { tier: 'good', mods: {}, text: '先修库房保旺季，分拣线下期立项' },
        { tier: 'pass', mods: {}, text: '把钱给分拣线，效率故事好看' },
        { tier: 'poor', mods: {}, text: '旺季靠人扛，钱留着明年再说' }
      ]
    },
    {
      id: 'tobacco.M5.c', line: 'tobacco', phase: 5, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '零售终端配发{amount}台，「给大户」还是「扶小店」',
      body: '智能终端配发{amount}台：给销售大户能拉数据，给偏远小店是雪中送炭。配发规则就是导向，{days}内要公示。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「效率+公平」双名单：大户按数据贡献配、小店按偏远与合规配，规则公示接受零售户监督，杜绝关系户' },
        { tier: 'good', mods: {}, text: '六四开：大户六、小店四' },
        { tier: 'pass', mods: {}, text: '按订货量排序，谁多给谁' },
        { tier: 'poor', mods: {}, text: '先给关系好的几家，剩下慢慢发' }
      ]
    },
    {
      id: 'tobacco.M6.b', line: 'tobacco', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '自家客户经理「捎货倒烟」查实，处理要过人情关',
      body: '内部排查发现客户经理{person}利用配货权限捎带紧俏烟倒卖{amount}，涉及{days}的业务记录。人缘好、业务强，处理重了队伍寒心。定性意见{days}内要出。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按违规定性不因其业绩打折：解除岗位+追缴所得，涉罪线索移送，配货权限双人复核堵漏，通报全区以案说法' },
        { tier: 'good', mods: {}, text: '调离岗位+追缴，移送视金额定' },
        { tier: 'pass', mods: {}, text: '退了钱批评教育，调岗冷处理' },
        { tier: 'poor', mods: {}, text: '业务骨干留用，私下提醒下不为例' }
      ]
    },
    {
      id: 'tobacco.M6.c', line: 'tobacco', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '零售户申诉「同案不同罚」，{person}把三份处罚书并排拍上',
      body: '{person}申诉：同样的超范围经营，自己罚{amount}、别家罚{amount}，三份处罚书并排拍照挂到本地论坛。裁量基准有没有「看人下菜」，{days}内要复查答复。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调卷逐案比对公开答复：裁量偏差的依程序纠正并退差额，裁量基准挂网公示，同案同罚纳入季度案卷评查' },
        { tier: 'good', mods: {}, text: '复查后纠正偏差案件，书面答复' },
        { tier: 'pass', mods: {}, text: '答复「情节不同」，让他理解' },
        { tier: 'poor', mods: {}, text: '罚都罚了，让他去复议好了' }
      ]
    },

    /* ===== fsr +3 ===== */
    {
      id: 'fsr.M3.b', line: 'fsr', phase: 3, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '两家机构「两头报数」，本地台账与上报数据打架',
      body: '{amount}家地方金融组织向本地报一套数、向上级金融管理部门报另一套——资本金与不良率两处口径相差{amount}。数据真实性协调会{days}内开。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「一套数」原则并签承诺书：以审计报告为唯一底稿，两口径差异书面说明，造假机构列入重点监管名单' },
        { tier: 'good', mods: {}, text: '约谈两家机构，限期统一口径' },
        { tier: 'pass', mods: {}, text: '各报各的，行业惯例不深究' },
        { tier: 'poor', mods: {}, text: '数据好看就行，别自己拆台' }
      ]
    },
    {
      id: 'fsr.M5.b', line: 'fsr', phase: 5, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '省局风险排查经费到位{amount}，「请第三方」还是「自己查」',
      body: '省局专项排查经费{amount}到位：请第三方机构专业但贵，自己查省钱但人手只有{days}能用。排查范围{amount}家机构。方案{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「第三方+自有力量」混合编组：高风险机构第三方进场，一般机构自查抽查，经费按风险分层投放，成果双方签字背书' },
        { tier: 'good', mods: {}, text: '高风险请第三方，其余自查' },
        { tier: 'pass', mods: {}, text: '全请第三方，我们看报告' },
        { tier: 'poor', mods: {}, text: '经费结余上交，排查走个过场' }
      ]
    },
    {
      id: 'fsr.M6.b', line: 'fsr', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'people', urgency: 2, priority: 2, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '爆雷案处置慢被上级点名，{person}们把「进度表」贴到了门口',
      body: '集资案处置{days}无实质进展被上级通报，{person}等集资参与人把自制「进度表：第{days}天」贴到局门口。追责与提速双线，{days}内要见动作。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '追责与提速并行：承办环节倒查定责，资产清收专班每周出进度公告并当面答复代表，把「进度表」变成官方公示栏' },
        { tier: 'good', mods: {}, text: '先出处置时间表，追责随后' },
        { tier: 'pass', mods: {}, text: '回复「正在依法推进」' },
        { tier: 'poor', mods: {}, text: '把贴纸撕了，别让人围观' }
      ]
    },

    /* ===== samr +4 ===== */
    {
      id: 'samr.M3.b', line: 'samr', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '农资打假两套名单，{dept}查过的不复查、我们查过的他不认',
      body: '与{dept}农资打假联席：两套抽查名单互不相认，同一家门店一年被查{days}次、另一家一次没查。重复检查企业有怨言，漏查的风险更大。联合名单{days}内要定。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「名单合一+结果互认」机制：两部门抽查对象合并去重、检测结果互认互用，检查频次上限写入联席纪要并公示' },
        { tier: 'good', mods: {}, text: '今年先合名单，互认下步推' },
        { tier: 'pass', mods: {}, text: '各查各的，别重复就好' },
        { tier: 'poor', mods: {}, text: '谁的孩子谁抱走，名单不合' }
      ]
    },
    {
      id: 'samr.M5.b', line: 'samr', phase: 5, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '快检设备采购{amount}，「配到所」还是「集中建」',
      body: '食品快检设备{amount}：配到各所人人会用但样样不精，集中建快检室专业但覆盖慢。抽检任务{days}后下发。配置方案你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「中心快检室+流动快检车」结构：专业设备集中、流动车巡检覆盖边远所，人员集中培训持证上岗，采购参数公示防定向' },
        { tier: 'good', mods: {}, text: '先建中心室，配三轮流动车' },
        { tier: 'pass', mods: {}, text: '平均配到各所，任务应付得过去' },
        { tier: 'poor', mods: {}, text: '买最贵的，招标的事有人打点' }
      ]
    },
    {
      id: 'samr.M6.b', line: 'samr', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '复议败诉{amount}件，「执法文书病」要动手术了',
      body: '年度复议诉讼复盘：败诉{amount}件里{days}成栽在文书——引用废止条文、告知期限写错、送达没留痕。追责面与纠错机制{days}内要定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「个案追责+系统纠错」：败诉案件逐案定责到人，文书模板全区统一换版，法制审核前置成为硬程序，败诉率纳入考核' },
        { tier: 'good', mods: {}, text: '换模板+法制审核，追责从轻' },
        { tier: 'pass', mods: {}, text: '写份整改报告，下不为例' },
        { tier: 'poor', mods: {}, text: '复议是概率游戏，别难为办案人' }
      ]
    },
    {
      id: 'samr.M6.e', line: 'samr', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '{amount}户业主联名投诉物业费「糊涂账」，处理尺度要你定',
      body: '{place}小区{amount}户联名投诉物业收费不公示、公摊电费糊涂。物业资质在我们手里，可同类投诉{days}来积了{amount}件。查一个小区还是立规矩管一片，要你定调。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「查处+立规」双管齐下：涉事物业立案清查并责令公示三年账目，全区物业收费公示专项部署，投诉积案清零排期公布' },
        { tier: 'good', mods: {}, text: '先查联名小区，专项随后部署' },
        { tier: 'pass', mods: {}, text: '责令该物业补公示，其余路过' },
        { tier: 'poor', mods: {}, text: '物业费是市场行为，让他们打官司' }
      ]
    },

    /* ===== audit +3 ===== */
    {
      id: 'audit.M3.b', line: 'audit', phase: 3, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级联动审计项目{amount}，「人跟项目走」还是「数据上门」',
      body: '上级统一组织联动审计：要求{days}内抽调{amount}人异地集中办公，本地项目全面停摆。申请「数据远程+骨干两地跑」还是照单全派，要你表态。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按上级要求抽人保项目，本地项目逐项公告延期并说明，远程数据分析先行铺垫两头不空，抽调名单报备留痕' },
        { tier: 'good', mods: {}, text: '骨干两地跑，本地留半数运转' },
        { tier: 'pass', mods: {}, text: '报个名单应付，到不到位再看' },
        { tier: 'poor', mods: {}, text: '抽新人和借调的凑数，老手留着' }
      ]
    },
    {
      id: 'audit.M5.b', line: 'audit', phase: 5, roles: ['M'], size: 1.0, cluster: 'tech',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '大数据审计平台{amount}，「买平台」还是「养队伍」',
      body: '大数据审计立项{amount}：软件采购一买了事，数据分析队伍两年才成型。预算评审{days}后过会。方案要你定调。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「平台+队伍」捆绑立项：软件分期付款绑定数据模型交付，同步招录培养分析骨干，验收以查实问题条数为标尺' },
        { tier: 'good', mods: {}, text: '先买基础版，队伍边用边建' },
        { tier: 'pass', mods: {}, text: '按软件报价买，队伍以后再说' },
        { tier: 'poor', mods: {}, text: '平台买来撑门面，报表手工照旧' }
      ]
    },
    {
      id: 'audit.M6.e', line: 'audit', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '审计底稿「外流{days}」，被审单位先知道了自己的问题',
      body: '被审单位在交换意见前{days}就拿到了审计底稿复印件——查实是从我方流出的。谁的责、泄到哪一层，{days}内要查清上报。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按保密纪律严查到底：流转环节逐人倒查，泄密者按程序处理并通报，底稿分级管理立规，被审单位同步函告澄清' },
        { tier: 'good', mods: {}, text: '倒查环节，直接责任人先停手' },
        { tier: 'pass', mods: {}, text: '内部批评，加强保密教育' },
        { tier: 'poor', mods: {}, text: '查不出人就当没发生，别自己人咬自己人' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
