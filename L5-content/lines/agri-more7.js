/* ============================================================================
 * L5-content/lines/agri-more7.js —— 农业农村线补写 9 张（基准批 4:1:1:2，23→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'agri'。
 * 本批构成：own 4 / bureau 1 / cross 1 / people 3。
 * 本线味道：地里的事误一季是一年，账上的事拖一年烂一串。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：高标准农田资金拨付台账）--- */
    {
      id: 'agri.C5.c', affair: 'clerical', line: 'agri', phase: 5, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '高标准农田资金台账，{amount}趴在两个标段没拨下去',
      body: '高标准农田项目资金台账：{amount}压在两个标段，施工方垫资{days}，扬言停工。财政问拨付条件是否具备，监理报告还压着两份未签。台账{days}内要出意见。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清进度和监理依据后提出拨付计划：按进度核验逐项拨付，未验收部分说明缘由，监理报告限时补签，台账附拨付计划表；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批拨付已达条件标段：材料齐且进度核实的先付，未签报告部分单列补审，以分次到账换取不拖住合格工程款；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回未签监理报告补证：附缺件清单，待监理依法确认和负责人审定再提出拨付意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "代签监理报告违规拨款：不核工程进度就冒签放款，把验收留到以后" }
      ]
    },

    /* --- D4 审批执行（own：农机补贴机具核验）--- */
    {
      id: 'agri.D4.c', affair: 'executive', line: 'agri', phase: 4, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '农机补贴机具核验，{amount}台「人机分离」的拍照件',
      body: '农机购置补贴核验：{amount}台机具的申领照片背景雷同、机具编号被泥土「恰好」糊住，疑似一家经销商代办代拍。补贴已公示，拨付前要你定核验口径。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按疑点机具现场核验结果确定补贴：逐台见人见机核对编号，涉嫌骗补的依法调查处理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开疑点与无疑点机具拨付：疑点逐台入户核实，普通已核实件正常发放，以延后部分补贴换取不拖住全部申请" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓疑点拨付并提请专项核查：附雷同照片与遮挡机号清单，查明前不作合格认定" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "忽略机号疑点放行补贴：以赶农忙为由直接付款，不核人机是否对应" }
      ]
    },

    /* --- D2 方案与部署（own：人居环境整治验收）--- */
    {
      id: 'agri.D2.c', affair: 'clerical', line: 'agri', phase: 2, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 2, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '人居环境整治迎检方案，示范点在刷墙、边远村还在堆垃圾',
      body: '整治验收{days}后开始。示范线路沿线几个村连夜刷墙挂横幅，背线村的垃圾坑还是老样子。验收路线怎么定、点怎么看，方案要你定调。',
      slots: { days: { kind: 'soon' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "采用随机抽村与实质问题验收：定「随机抽村+不看线路」验收规则，示范点只作展示不作得分项，边远村问题列清单限期清零" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期验收并优先清理垃圾集中村：先核基础卫生达标，再验提升项目，以延后展示成果认定换取资源用于突出问题" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定验收抽样规则：并列示范线路与边远村现状，规则明确后再安排现场检查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "选择绕开垃圾坑的验收路线：用刷墙展示掩盖背线村整治未完成" }
      ]
    },

    /* --- E5 要素与资金配置（own：帮扶项目资产确权移交）--- */
    {
      id: 'agri.E5.c', affair: 'executive', line: 'agri', phase: 5, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '帮扶项目资产{amount}要确权，村里说「公家的没人认」',
      body: '帮扶项目资产确权移交：{amount}的厂房、大棚、冷库要移交给村集体，可两个村互相推——怕背上折旧、怕管不好被问责。确权方案和管护责任书要你定。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "确定资产确权管护与收益联动方案：「确权+管护+收益」三张清单一起定：资产登记入账，管护费按收益比例列支，收益分配村民代表大会公示通过" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批确权并集中委托管护：各村确认产权，日常维护依法交专业运营方，以减少村级自主经营换取设施得到持续维护" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓移交并请示管护安排：登记资产和两村意见，待有权会议明确产权与费用后签责任书" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "任意把资产送给愿意接手的人：绕过集体议决和登记，剩余资产无人管也不上报" }
      ]
    },

    /* --- E2 方案与部署（bureau：粮食生产调度数据报送）--- */
    {
      id: 'agri.E2.b', affair: 'executive', line: 'agri', phase: 2, roles: ['E'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅粮食生产调度，播种面积{amount}亩要「口径统一」',
      body: '省厅{days}内报粮食生产调度数据，播种面积台账与两个乡镇自报数对不上一处——乡镇报的是「含间作套种」口径。省厅要的是净面积。改口径面积就少一截，报哪个？',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按净面积口径据实报送粮食调度数据：按省厅口径据实上报，套种部分单列说明，附秋粮落实台账证明产量不受影响" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分列净面积和套种贡献报送：主表只填净面积，套种另附产量说明，以多做对照表换取保留实际生产信息" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请省厅明确套种换算口径：附两乡镇差异，适用规则确定前暂缓争议数" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚增净播种面积：把套种折半掺入主表，制造好看的生产数字" }
      ]
    },

    /* --- M3 跨部门协调（cross：重大动物疫病封锁）--- */
    {
      id: 'agri.M3.c', affair: 'executive', line: 'agri', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '养殖场检出重大动物疫病，封锁令卡在「谁来设卡」',
      body: '{place}养殖场检出重大动物疫病，按规程要设封锁卡点、禁运禁售。公安说人手紧只能出警不设卡，交通说国道设卡要政府批，市监说市场无害化处理要补偿标准先定。疫点周围的猪{days}内就有出栏的。协调会你牵头。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "按应急预案落实合法封控和部门责任：按应急预案当场分责：请示政府发布封锁令，公安设卡交通配合，市监封存同批产品，扑杀补偿标准按规程先行垫付" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法封控疫点及已知流通链：政府封锁令与卡点授权加急办理，周边扩大措施按评估实施，以增加分段核查换取重点渠道先受控" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "启动法定疫情报告和封锁请示：即时上报检出结果，卡点范围与补偿由有权机构决定，权限内措施照预案落实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压下检出疫情等待复核：不报告也不限制调运，任由临近出栏猪流入市场" }
      ]
    },

    /* --- C4 审批执行（people：宅基地审批窗口）--- */
    {
      id: 'agri.C4.d', affair: 'service', line: 'agri', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '宅基地申请压了{amount}件，村里说指标用完了',
      body: '宅基地审批窗口积压{amount}件，最早一件从春天等到现在。回复都是「年度指标用完，明年再看」。{person}儿子等着批地基娶亲，在窗口红着眼问：房子等得起吗？',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清宅基地资格后提出分批报批方案：逐件核查：符合「一户一宅」的按序报批并公开进度，确属指标不足的向政府专项申请追加，急难件注明优先理由；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按已核资格公示排队办理：先报有合法指标的急难件，其他列候补清单，以延后部分申请换取现有指标用于最急需求；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报指标不足申请专项协调：附积压件和资格资料，待政府明确额度后再提出批地意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "口头指使村内私下流转宅基地：不核一户一宅和审批条件，把合法办理责任推给村民" }
      ]
    },

    /* --- D5 处置（people：种粮补贴发放错漏）--- */
    {
      id: 'agri.D5.d', affair: 'service', line: 'agri', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '种粮补贴打错了户，{amount}户的钱进了已故人员账户',
      body: '补贴发放数据比对：{amount}户的种粮补贴打进了已故承包人账户，另一批是地块流转后补了原户主。{person}种了五年地一分没见，替人代种的更懵。追缴重发还是将错就错，处理意见{days}内要出。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "重核种植对象并依法追缴重发补贴：按「谁种谁得」原则重核发放对象，错发部分依程序追缴到户并公示更正结果，台账同步纠错" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "对资格已查实的种植户分批更正发放：在已批准资金渠道内先办理，死亡账户与流转争议单独追缴核查，以分批到账换取不拖住已明对象" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请财务和主管部门复核错发名单：附账户与实际种植证据，待确认追缴和重发程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "掩盖错发补贴不予追缴：怕得罪原收款人，留到下年悄悄改名单" }
      ]
    },

    /* --- M6 处置问责（people：收购企业压价堵门）--- */
    {
      id: 'agri.M6.c', affair: 'supervisory', line: 'agri', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 2, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '收购企业压级压价还打白条，{amount}户粮农堵了大门',
      body: '{place}收购企业秋粮收购时压级压价，{amount}的白条打了{days}不兑。粮农把三轮车堵在企业门口，有人扬言去省里。企业老板放话「行情不好，爱告告去」。粮食安全是政治账，怎么处置？',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法查处压级压价并督促粮款兑付：核实收购质量和白条，按职权调查处理，公开兑付节点" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排受监管的分期兑付：经粮农认可依法明确期限和担保，价格争议另行调查，以较慢全部清偿换取企业可持续偿付" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移送收购违法线索请求联合核查：登记粮农证据，依法告知价格监管与债权救济渠道，待认定后确定处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把违法收购一概说成市场行为：不受理白条和压价线索，逼粮农自行起诉" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
