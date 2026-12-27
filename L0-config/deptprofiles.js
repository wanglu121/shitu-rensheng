/* ============================================================================
 * L0-config / deptprofiles.js —— 部门条线总册（3.5.7 部门职责与事件归属）
 * _src:
 *   · 3.5.7（P0288–P0325，youhua_full.txt:420–470）具名条线第 1～34 条
 *   · 3.5.3（P0195–P0197）按玩家所在部门条线生成事件池；有无具名只决定
 *     有无「专属职责事件」，不决定有无事件
 *   · 3.5.9（P0336–P0341）主办／协办／越权
 *   · 6.10.7 部门核心度四档（核心 1.00 / 重要 0.70 / 一般 0.45 / 二线 0.25）
 * ----------------------------------------------------------------------------
 * 用途：把文档 3.5.7 每一条线的「职责范围 + 主办典型」落成结构化数据，
 *       供三处调用：
 *         ① lineKeyOfDept(name) —— 部门名 → 条线 key（事件池按此过滤）
 *         ② byId(id)            —— 条线 key → 档案（内容文件与 UI 面板取用）
 *         ③ tier/hand           —— 2.2 入职池与 6.10.7 上手度加权
 * 约定：depts 里是**部门名别名**，用于从岗位名里认出条线；顺序敏感，
 *       较长的别名要排在较短的之前（byDept 按数组顺序首匹配）。
 *       本作设定词：委员会 / 民众代表大会 / 监察委员会 / 政务院 / 组委会，
 *       不出现「人大」「国务院」等现实称谓（监察委员会/监委为 2026-12-26 改定）。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var DP = {};
  /* merged-36 = 36 条合并职能线（与 matter-core LINE_PROFILES 一一对应）；
   * DP.LINES 共 38 条 = 36 线 + disc（纪委合署系统 id，内容并入 superv）
   * + dept（未具名通用兜底，ref=0）。VERSION 指合并线数，不是数组长度。 */
  DP.VERSION = 'merged-36';

  /* ---- 四档核心度（6.10.7）与上手度档 ---- */
  DP.TIER_W = { core: 1.00, major: 0.70, minor: 0.45, second: 0.25 };
  DP.TIER_NAME = { core: '核心', major: '重要', minor: '一般', second: '二线' };
  DP.HAND_W = { high: 1.30, normal: 1.00, low: 0.55 };
  DP.HAND_NAME = { high: '入门高频', normal: '常规', low: '入门降权' };

  /* ---- 合并后条线总册（旧商务/市监/医保/工信不再单列） ----
   * id    条线 key（内容文件与事件池用）
   * ref   3.5.7 原条款号（溯源用，运行时只判 ref>0 是否具名，见 isNamed；
   *       重号是原文合并条款：28=办公厅+政策研究室、34=法院+检察院+监察委员会；
   *       缺号 6/15/19/22 是已合并旧线；35~38 为后补建制线 govOffice/water/
   *       data/tech；dept 通用兜底 ref=0。重号/缺号无运行时影响，勿改号凑齐）
   * name  条线名（面板标题、UI 显示）
   * tier  6.10.7 核心度档
   * hand  上手度档（入职池加权）
   * depts 部门名别名（顺序敏感，长优先）
   * duties 职责范围（P0xxx 原文要点，仅供说明与事件生成参考）
   * typical 主办典型（原文列举，内容文件的取材清单）
   */
  DP.LINES = [
    { id: 'gov', ref: 1, name: '政府综合', tier: 'core', hand: 'normal',
      depts: ['人民政府', '政务院', '镇政府', '乡政府', '街道办事处'],
      duties: '统筹督办、重要会议、公文审核、应急值守与跨部门协调',
      typical: ['上级紧急专项交办', '重特大事故应急协调', '重大事项督办',
                '跨部门协调与上会拍板', '属地重大资产配置与规划（供地计划、重大招商、民生实事）'] },

    { id: 'dev', ref: 2, name: '发展改革', tier: 'core', hand: 'normal',
      depts: ['发展改革委员会', '发改委'],
      duties: '发展规划、重大项目立项与投资、价格管理、粮食和物资储备、能源调度、内外贸流通与外资服务、市场综合监管与食品安全、药品流通监管',
      typical: ['重大项目招商落地谈判', '产能过剩预警与产业调整', '生活必需品保供稳价',
                '政府投资计划与项目安排', '企业投资项目核准备案', '外贸外资项目服务',
                '食品药品安全与特种设备监管', '反垄断与价格异动查处'] },

    { id: 'fin', ref: 3, name: '财政', tier: 'core', hand: 'normal',
      depts: ['财政局', '财政厅', '财政部', '财政'],
      duties: '预算编制与执行、国库与资金拨付、政府债务、政府采购与监督',
      typical: ['突发性增支与预算平衡', '上级转移支付争取', '债务风险处置',
                '专项资金拨付中的截留挪用考验', '政府采购中标争议处理'] },

    { id: 'pub', ref: 4, name: '公安', tier: 'core', hand: 'normal',
      depts: ['公安局', '公安厅', '公安部', '公安'],
      duties: '预防制止与侦查违法犯罪、治安管理、反恐、交通管理、网络安全监管、出入境与户政、经济犯罪侦查、禁毒、监所管理',
      typical: ['群体性事件现场处置', '命案等刑事案件侦破', '电信网络诈骗专项',
                '重大活动安保', '交通与危化品整治'] },

    { id: 'mca', ref: 5, name: '民政', tier: 'major', hand: 'high',
      depts: ['民政局', '民政厅', '民政部', '民政'],
      duties: '社会组织登记与监管执法、社会救助、基层群众自治与社区治理、区划地名、婚姻与殡葬、养老服务、残疾人福利、儿童福利与收养、慈善与社会捐助、社会工作与志愿服务、退役军人安置优抚、妇女儿童权益保障',
      typical: ['低保核查与错保纠偏', '社会组织违规整治', '婚姻登记与收养办理',
                '养老机构监管', '困难群体救助与捐赠款物发放', '基层换届选举指导'] },

    { id: 'tax', ref: 7, name: '税务', tier: 'minor', hand: 'low',
      depts: ['税务局', '税务分局', '税务所', '税务'],
      duties: '税收与社会保险费征收、纳税服务、税务稽查（垂直管理，不随地方块块任免）',
      typical: ['重点税源与减税降费落实', '偷逃税稽查', '社保费划转征收'] },

    { id: 'tobacco', ref: 8, name: '烟草专卖', tier: 'minor', hand: 'low',
      depts: ['烟草专卖局', '烟草公司', '烟草'],
      duties: '烟草专卖监管、卷烟经营与营销、烟叶生产',
      typical: ['假私烟治理', '专卖许可证管理', '卷烟市场整顿'] },

    { id: 'mee', ref: 9, name: '生态环境', tier: 'major', hand: 'normal',
      depts: ['生态环境局', '生态环境厅', '生态环境部', '环保局', '生态环境'],
      duties: '环境监测与保护、污染防治、环评与督察整改',
      typical: ['重污染天气应急', '排污整治', '上级环保督察整改', '跨界流域治理'] },

    { id: 'natres', ref: 10, name: '自然资源', tier: 'core', hand: 'low',
      depts: ['自然资源局', '自然资源厅', '自然资源部', '国土资源局', '规划局', '自然资源'],
      duties: '国土空间规划与用途管制、自然资源资产确权登记与有偿出让、耕地保护与占补平衡、地质灾害防治、测绘与不动产登记、林草资源保护与造林绿化',
      typical: ['年度供地计划与结构权衡', '国有土地出让收支与违规让利', '矿业权出让与整合',
                '违法用地与违章建筑整治', '耕地非农化非粮化督查', '历史遗留不动产登记化解'] },

    { id: 'housing', ref: 11, name: '住房和城乡建设', tier: 'core', hand: 'normal',
      depts: ['住房和城乡建设局', '住房和城乡建设厅', '住房和城乡建设部', '住建局', '住建厅', '住建部',
              '城市管理局', '城管局'],
      duties: '住房保障与房地产市场监管、预售许可与资金监管、城市更新与市政基础设施、建筑施工与工程质量安全、村镇建设、公积金管理、城市管理综合执法',
      typical: ['保交楼与烂尾项目处置', '预售资金监管失职', '保障房分配与轮候争议',
                '城建计划与资金平衡', '建筑施工安全事故'] },

    { id: 'edu', ref: 12, name: '教育和体育', tier: 'core', hand: 'high',
      depts: ['教体局', '教育和体育工作委员会', '教工委', '教育和体育局'],
      duties: '中小学与学前教育管理、招生与学籍、教师管理与待遇、教育经费与学校布局、校园安全与学生身心健康、职业教育与民办教育监管、公共体育与青少年体育',
      typical: ['学位供给与招生划片争议', '校园安全与学生欺凌事件', '教师编制与待遇拖欠',
                '民办义务教育规范', '教育经费使用与审计整改', '体育场馆公益开放与赛事安全'] },

    { id: 'health', ref: 13, name: '卫生健康', tier: 'major', hand: 'normal',
      depts: ['卫生健康委员会', '卫健委'],
      duties: '医疗卫生服务与机构监管、疾病预防控制与突发公共卫生事件应急处置、妇幼健康、深化医改与药品耗材保障、中医药管理、职业健康、医疗保险与生育保险、医保基金监管与药耗集中采购',
      typical: ['突发公共卫生事件应急处置', '医院管理与耗材采购', '基层诊疗能力与公共卫生项目落实',
                '疫情信息发布与舆情应对', '医保基金飞行检查与欺诈骗保查处', '集采药品供应与异地就医结算'] },

    { id: 'mem', ref: 14, name: '应急管理', tier: 'major', hand: 'normal',
      depts: ['应急管理局', '应急管理厅', '应急管理部', '应急局', '应急办', '应急管理'],
      duties: '安全生产综合监管与事故调查处理、防汛抗旱与森林草原防灭火组织协调、应急救援队伍与物资储备、灾害风险普查与监测预警、减灾救灾综合协调、消防救援与矿山安全监察',
      typical: ['重特大生产安全事故调查与问责', '汛期险情指挥处置', '应急预案演练与物资调拨',
                '企业安全执法与停产整顿'] },

    { id: 'hrss', ref: 16, name: '人力资源和社会保障', tier: 'major', hand: 'high',
      depts: ['人力资源和社会保障局', '人力资源和社会保障厅', '人力资源和社会保障部',
              '人社局', '人社厅', '人社部', '人力资源局'],
      duties: '就业促进与职业技能培训、养老失业工伤等社保基金管理与监督、机关事业单位工资福利与人事制度改革、劳动关系协调与农民工工资支付、人事考试安全',
      typical: ['社保基金违规领取与欺诈骗保追缴', '企业裁员与就业稳岗', '欠薪治理与群体性讨薪',
                '招录与人事考试事故', '工伤认定争议'] },

    { id: 'audit', ref: 17, name: '审计', tier: 'major', hand: 'high',
      depts: ['审计局', '审计厅', '审计署'],
      duties: '依据《审计法》独立实施经济责任审计、专项资金与政府投资项目审计、预算执行审计，发现问题线索移送与整改督查',
      typical: ['经济责任审计与责任定性', '专项资金挪用与移送', '政府投资项目超概算',
                '整改销号与回头看'] },

    { id: 'transport', ref: 18, name: '交通运输', tier: 'major', hand: 'normal',
      depts: ['交通运输局', '交通运输厅', '交通运输部', '交通局', '交通厅', '交通运输'],
      duties: '综合运输体系规划协调、公路水路建设与养护、交通工程建设质量安全、道路运输与城市客运（含网约车）行业管理、交通行政执法',
      typical: ['道路客运安全责任事故整改与追责', '“四好农村路”建设与配套资金',
                '客运出租与网约车行业整治及群体性诉求', '治超联合执法与源头管控', '路网保通保畅'] },

    { id: 'agri', ref: 20, name: '农业农村', tier: 'major', hand: 'normal',
      depts: ['农业农村局', '农业农村厅', '农业农村部', '农业局', '农机局', '农业农村'],
      duties: '粮食安全责任制地方执行与粮油生产、高标准农田建设管理、乡村产业与帮扶项目资产、农村宅基地改革管理、农村人居环境整治、动植物防疫与农业防灾减灾',
      typical: ['“三夏”“三秋”抢收抢种与灾害应对', '高标准农田建设质量核查',
                '宅基地规范管理违纠与农民权益化解', '重大动物疫情应急处置', '帮扶项目资产闲置与收益分配'] },

    { id: 'fsr', ref: 21, name: '金融资产监督管理', tier: 'minor', hand: 'low',
      depts: ['金融资产监督管理局', '金融资产监督管理委员会'],
      duties: '金融监管与地方金融组织监管、防范和处置非法集资牵头、金融突发事件应急协同、本级国有资产（国企）监管、证券期货与银行保险风险协调',
      typical: ['非法集资风险监测与稳化处置', '地方金融组织专项检查与准入许可考验',
                '上市公司股票质押流动性风险协调', '国企改制与产权转让评估与国有资产流失核查'] },

    { id: 'justice', ref: 23, name: '司法', tier: 'major', hand: 'normal',
      depts: ['司法局', '司法厅', '司法部', '司法'],
      duties: '法治政府建设统筹、行政执法协调监督、行政复议与行政应诉、律师公证司法鉴定仲裁行业监管、人民调解、社区矫正与安置帮教、公共法律服务、普法',
      typical: ['行政复议案件审理与纠错', '行政执法监督与逐利性罚款纠治',
                '律师公证鉴定行业监管惩戒', '社区矫正对象脱管处置与“民转刑”源头治理'] },

    { id: 'culture', ref: 24, name: '文化和旅游', tier: 'major', hand: 'normal',
      depts: ['文化和旅游局', '文化和旅游厅', '文旅部', '文旅局'],
      duties: '文化事业与文艺创作、旅游资源开发与景区监管、旅游市场秩序、文物保护与非遗传承',
      typical: ['景区客流安全与秩序整治', '旅游市场整治与违规经营查处',
                '文物保护责任事故与活化利用', '乡村旅游与人居环境协同', '演艺市场治理与票务规范'] },

    { id: 'org', ref: 25, name: '组织部', tier: 'core', hand: 'normal',
      depts: ['组织部'],
      duties: '干部考察任免、公务员管理、机构编制、委员会自身建设、老干部服务',
      typical: ['换届前干部考察', '干部任用与调配', '公务员招考', '机构编制核定', '干部个人有关事项报告'] },

    { id: 'prop', ref: 26, name: '宣传部', tier: 'core', hand: 'normal',
      depts: ['宣传部'],
      duties: '理论武装、新闻舆论与发布、网络内容治理、内外宣传、意识形态与精神文明、新闻出版与版权管理、广播电视与网络视听',
      typical: ['重大舆情应对', '重大主题宣传', '新闻发布', '涉意识形态与精神文明创建事件'] },

    { id: 'polaff', ref: 27, name: '政法委员会', tier: 'core', hand: 'normal',
      depts: ['政法委员会', '政法部'],
      duties: '政法工作领导与统筹协调、政法队伍建设、维稳与社会治安综合治理协调（只协调、不代替具体办案）',
      typical: ['重大疑难复杂案件协调', '政法队伍教育整顿', '群体性事件的政法口统筹协调'] },

    { id: 'office', ref: 28, name: '办公厅', tier: 'core', hand: 'normal',
      /* 秘书长主持办公厅（市/省/中央设秘书长且入常），归综合口 core——
       * 否则 coreWeightOf 查不到「秘书长」会回落 minor 0.45，含金量算低（#304）。 */
      depts: ['委员会办公厅', '委员会常委会办公厅', '秘书长'],
      duties: '委员会常委会综合协调与日常运转中枢：主持办公、统筹督查督办、重要文稿服务、档案保密与机关工委协调',
      typical: ['重要文稿起草', '专项督查督办', '综合协调与日常运转'] },

    { id: 'policy', ref: 28, name: '政策研究室', tier: 'second', hand: 'low',
      depts: ['政策研究室', '研究室'],
      duties: '前瞻性政策研究与决策咨询（智囊／调研性质，事务单一，“调研—出稿”为主）',
      typical: ['重大政策调研', '决策咨询', '调研报告起草'] },

    { id: 'united', ref: 29, name: '统一战线工作部', tier: 'core', hand: 'normal',
      depts: ['统一战线工作部', '统战部'],
      duties: '社会各界代表人士队伍建设与政治安排、非公有制经济人士统战、民族与宗教事务、海外侨民联谊、新的社会阶层人士联络联谊',
      typical: ['社会各界人士与代表人士安排', '民营企业座谈会与纾困', '民族宗教问题处置',
                '海外侨资引进与联谊', '新的社会阶层人士引导'] },

    { id: 'power', ref: 30, name: '电网', tier: 'minor', hand: 'low',
      depts: ['供电公司', '电网公司', '电力公司', '供电局', '电网'],
      duties: '供电营业与服务质量监管、电网建设与设施保护、有序用电与迎峰度夏度冬保供电、供售电与电价执行监督、电力普遍服务与农村电网维护',
      typical: ['迎峰度夏保供电与限电舆情处置', '重大活动与抢险电力保障',
                '供电设施外力破坏与安全隐患整治', '业扩报装中的吃拿卡要与廉政考验', '供电质量与频繁停电投诉治理'] },

    { id: 'cyber', ref: 31, name: '网信', tier: 'major', hand: 'normal',
      depts: ['网络安全和信息化委员会办公室', '网信办', '网信'],
      duties: '网络内容管理、网上舆论引导与网络生态治理、网络举报与“网络暴力”治理、网络安全协调、信息化与数字发展规划统筹',
      typical: ['重大网络安全事件协调与报告处置（侦查主办在公安）', '突发网上舆情巡查与转办闭环',
                '网站与“自媒体”生态执法', '关键信息基础设施保护检查统筹', '个人信息保护专项整治统筹'] },

    { id: 'disc', ref: 32, name: '纪律委员会', tier: 'core', hand: 'low',
      depts: ['纪律委员会', '纪律检查委员会'],
      duties: '委员会专司纪律监督，与监察委员会合署办公、一体履职（不单列专属事件，见条 34 监察委员会）',
      typical: ['与监察委员会合署，同一主办，只列一次'] },

    { id: 'npc', ref: 33, name: '民众代表大会', tier: 'major', hand: 'normal',
      depts: ['民众代表大会', '委员会常委会', '民大'],
      duties: '立法与地方性法规、重大事项决议、预决算审查、选举任免与监督',
      typical: ['法规草案审议', '五年规划纲要与预算审查', '述职测评与专题询问', '任免表决（多为程序性）'] },

    { id: 'court', ref: 34, name: '法院', tier: 'core', hand: 'normal',
      depts: ['人民法院', '法院'],
      duties: '审判与执行',
      typical: ['刑事民事行政案件审理', '执行攻坚', '涉诉信访化解'] },

    { id: 'proc', ref: 34, name: '检察院', tier: 'core', hand: 'normal',
      depts: ['人民检察院', '检察院'],
      duties: '法律监督、公诉与公益诉讼',
      typical: ['审查起诉', '立案与侦查活动监督', '公益诉讼', '羁押必要性审查'] },

    { id: 'superv', ref: 34, name: '监察委员会', tier: 'core', hand: 'low',
      depts: ['监察委员会'],
      duties: '廉政监督、纪律监督、职务违法与职务犯罪调查、政务处分（与纪律委员会合署、同一主办）',
      typical: ['问题线索初核', '立案调查与留置', '专项监察与监察建议'] },

    /* 未具名／冷门部门：3.5.7 P0325 —— 不建专属档案，事件一律由 3.5.3 通用
     * 事件模板族按档位实例化，主题词取领域簇语料池；史志档案、机关事务、
     * 统计事务三簇改用 3.5.3.3 冷岗专属模板。 */
    { id: 'dept', ref: 0, name: '部门事务（通用）', tier: 'minor', hand: 'normal',
      depts: ['园林市政', '供销合作社', '档案馆', '史志办',
              '地方志办公室', '公共资源交易中心', '住房公积金管理中心'],
      duties: '未具名部门/冷岗：本部门法定职责内的审批、监管、服务与内部运转为主，跨部门协同次之，不涉明确条线业务；史志档案、机关事务等冷岗事务按 3.5.3.3 冷岗专属模板生成',
      typical: ['窗口办事与材料审核', '报表退回与数据核对', '职责清单与会签转交',
                '迎检与内部运转', '群众投诉办结'] }
  ];

  DP.LINES.push(
    { id:'govOffice', ref:35, name:'政府办公厅（室）', tier:'core', hand:'normal', depts:['人民政府办公室','政务院办公厅'],
      duties:'综合政务、信访转办督查、机关事务、政务公开与服务', typical:['信访协调','政务公开','机关事务'] },
    { id:'water', ref:36, name:'水利', tier:'minor', hand:'normal', depts:['水利局','水利厅','水利部'],
      duties:'水资源管理、河湖岸线、水旱灾害防御和水利设施', typical:['水量分配','防汛复核','水利工程管理'] },
    { id:'data', ref:37, name:'数据统计', tier:'second', hand:'low', depts:['数据统计局','数统局'],
      duties:'数据共享与治理、普查统计、经济核算与统计监督', typical:['调查核验','统计公报','数据共享'] },
    { id:'tech', ref:38, name:'技术发展', tier:'major', hand:'normal', depts:['技术发展局','技术发展厅','技术发展部'],
      duties:'工业行业管理、信息通信、科技创新、中小企业、知识产权、无线电管理和科普', typical:['技改核验','科技项目','知识产权','专精特新培育','频率台站管理','工业互联网应用'] }
  );
  DP._byId = {};
  DP.LINES.forEach(function (L) { DP._byId[L.id] = L; });

  DP.byId = function (id) { return DP._byId[id] || DP._byId.dept; };
  DP.ids = function () { return DP.LINES.map(function (L) { return L.id; }); };
  DP.tierOf = function (id) { return DP.byId(id).tier; };
  DP.tierWeight = function (id) { return DP.TIER_W[DP.tierOf(id)] || 0.45; };
  DP.handWeight = function (id) { return DP.HAND_W[DP.byId(id).hand] || 1; };
  DP.typicalOf = function (id) { return DP.byId(id).typical || []; };

  /* 部门名 → 条线 key。
   * 匹配顺序：先「具名条线」（LINES 里 depts 非空的），再兜底 dept。
   * 说明：gov 的 '办公室'/'办公厅' 别名很泛，故排在具名条线之后匹配，
   *       避免「教体局办公室」被判成政府综合。 */
  var ORDER = null;
  function buildOrder() {
    var named = [], govLike = [];
    DP.LINES.forEach(function (L) {
      if (!L.depts || !L.depts.length) return;
      (L.id === 'gov' ? govLike : named).push(L);
    });
    ORDER = named.concat(govLike);
  }
  /* 内设机构后缀：股/科/处/司/室（用户 m10175②：部门内不区分具体司处科局，
   * 统一按所属部门的业务走）。只在「整串匹配不到部门名」时把内设单位剥掉再试一次，
   * 不会影响「县人民政府办公室」这类本身就以「办公室」结尾的机关。 */
  /* 内设后缀词表（专有词表，不用正则）：业务词 + 股/科/处/司/室。 */
  var INNER_WORDS = ['综合','财务','人事','秘书','办公','预算','审计','监察',
    '法制','宣传','组织','纪检','督查','信访','信息','统计','规划','业务',
    '办事','管理','服务','技术','后勤','保障','档案'];
  var INNER_ENDS = ['股','科','处','司','室'];
  function stripInnerSuffix(n) {
    for (var i = 0; i < INNER_ENDS.length; i++) {
      if (n.slice(-1) !== INNER_ENDS[i]) continue;
      var base = n.slice(0, -1);
      for (var j = 0; j < INNER_WORDS.length; j++)
        if (base.slice(-INNER_WORDS[j].length) === INNER_WORDS[j])
          return base.slice(0, -INNER_WORDS[j].length);
      return base;
    }
    return n;
  }
  var byDeptCache = {};
  DP.byDept = function (name) {
    if (!name) return 'dept';
    var ck = String(name);
    if (Object.prototype.hasOwnProperty.call(byDeptCache, ck)) return byDeptCache[ck];
    var r = byDeptRaw(ck);
    byDeptCache[ck] = r;
    return r;
  };
  function byDeptRaw(name) {
    var I = ST.cfg.institutions;
    var best = (I && I.lineOf ? I.lineOf(name) : null) || matchLine(name);
    /* 办公厅/政策研究室属「综合口」（用户口径：地方主官与办公厅就是日常运转），
     * 其内容模板统一并入 gov 线，故这里把 id 归到 gov。
     * 纪委与监察委员会合署办公、一体履职（《监察法》与纪委合署），内容共用监察线，
     * 故 disc 归 superv——否则纪委岗位会拿到空事件池（用户 2026-11-08 起纪委岗位
     * 已进入入职与晋升候选池）。 */
    if (best === 'office' || best === 'policy') return 'gov';
    if (best === 'disc') return 'superv';
    /* 2026-11-25 #298④：一级党委/政府本级映射 gov 线（用户「可以映射，但要考虑映射后的体系、制度设置」）。
     * 此前「随云县委/潮阳市委/江南省委/委员会中央/政务院」落 dept 兜底，主官事件池抽到
     * 「局务会/科室负责人空缺」这类部门内务，书记/总理看不到本级体系视角。
     * 只认**精确本级形态**（地名+本级后缀 或 中央固定名），不碰「纪律委员会/政法委员会」等
     * 部门委员会（那些有各自条线）；gov 线已有 #287-289 省/全国体系制度模板，
     * 县级/市级体系模板由 #298① 补齐，映射后即按 bandGate 取对应层级内容。 */
    var n = String(name || '').split(' ').join('').split('\u3000').join('');
    if (n === '政务院' || ['委员会中央','县委','市委','省委','镇委员会',
        '乡委员会'].some(function (suf) {
          return n.slice(-suf.length) === suf;
        })) return 'gov';
    return best || 'dept';
  };

  /* 原始条线匹配（不做内容重映射）：只做「部门名 → 条线 id」的最长别名匹配，
   * 返回 LINES 里的原始 id（纪委=disc、政策研究室=policy、办公厅=office）。
   * byDept 在此之上做事件路由重映射（disc→superv、policy/office→gov），
   * 那套映射是为「内容/事件池」服务的；部门核心度（6.10.7）要按部门本身分量取档，
   * 不能被并线——纪委书记该是 disc 的 core、政策研究室主任该是 policy 的 second。
   * 故 core 查表走本函数 + tierOf/tierWeight，不走 byDept。 */
  function matchLine(name) {
    if (!ORDER) buildOrder();
    var n = String(name).split(' ').join('').split('\u3000').join('');
    /* 取「最长命中的别名」而不是首个命中：
     * 「县人民政府办公室」里跨词边界出现了「民政」二字，若按首个命中
     * 会被判成民政条线。最长匹配（人民政府办公室 7 字 > 民政 2 字）
     * 天然避开这类误命中。 */
    var best = null, bestLen = 0;
    for (var i = 0; i < ORDER.length; i++) {
      var L = ORDER[i];
      for (var j = 0; j < L.depts.length; j++) {
        var a = L.depts[j];
        if (a.length > bestLen && n.indexOf(a) >= 0) { best = L.id; bestLen = a.length; }
      }
    }
    if (!best) {
      /* 末级：剥掉内设机构后缀再匹配一次（≥3 字才剥，避免「财务股」这类整条机构名误判） */
      var cut = stripInnerSuffix(n);
      if (cut.length >= 3 && cut !== n) {
        for (var i2 = 0; i2 < ORDER.length; i2++) {
          var L2 = ORDER[i2];
          for (var j2 = 0; j2 < L2.depts.length; j2++) {
            var a2 = L2.depts[j2];
            if (a2.length > bestLen && cut.indexOf(a2) >= 0) { best = L2.id; bestLen = a2.length; }
          }
        }
      }
    }
    return best;
  };

  /* 部门核心度查表（6.10.7 四档：核心1.00/重要0.70/一般0.45/二线0.25）。
   * 按部门名（机关全称或短名）原始条线取 tier 权重，**不做内容重映射**。
   * 未匹配到具名条线时回落「部门事务（通用）」minor 0.45。
   * 供 postpath 的 candidate/sysCandidate 给候选岗定 core，取代随机 pickCore。 */
  DP.coreWeightOf = function (name) {
    if (!name) return DP.TIER_W.minor;
    var I = ST.cfg.institutions;
    var best = I && I.lineOf(name) || matchLine(name);
    if (!best) return DP.TIER_W.minor;
    return DP.TIER_W[DP.tierOf(best)] || DP.TIER_W.minor;
  };

  /* 是否为「有专属事件档案」的具名条线（3.5.7 P0325） */
  DP.isNamed = function (id) { return !!(DP._byId[id] && DP._byId[id].ref > 0); };

  /* 自检：别名不得重复命中同一条线以外的线（暴露顺序错误） */
  DP.check = function () {
    var e = [];
    var seen = {};
    DP.LINES.forEach(function (L) {
      if (seen[L.id]) e.push('条线 id 重复：' + L.id);
      seen[L.id] = 1;
      if (!DP.TIER_W[L.tier]) e.push(L.id + ' tier 非法：' + L.tier);
      if (!DP.HAND_W[L.hand]) e.push(L.id + ' hand 非法：' + L.hand);
    });
    var ids = DP.ids();
    if (ids.length !== DP.LINES.length) e.push('ids 数量不符');
    /* 38 = 36 合并线 + disc + dept；ref 重号只许原文合并条款 28/34，
     * ref=0 只许 dept 兜底（2026-12-22 R5 锁口径，防再漂移）。 */
    if (DP.LINES.length !== 38) e.push('DP.LINES 应为 38 条（36 合并线+disc+dept），实为 ' + DP.LINES.length);
    var refSeen = {};
    DP.LINES.forEach(function (L) {
      if (L.ref === 0 && L.id !== 'dept') e.push(L.id + ' ref=0 只许 dept 兜底');
      if (refSeen[L.ref] && [28, 34].indexOf(L.ref) < 0)
        e.push('ref 重号只许 28/34 合并条款：' + L.ref + '（' + refSeen[L.ref] + '/' + L.id + '）');
      refSeen[L.ref] = L.id;
    });
    /* 合并后口径：旧商务/市监并入 dev、医保并入 health、工信并入 tech，
     * 不得再以独立条线 id 出现；disc 只作纪委/监察合署的系统 id。 */
    ['miit','samr','commerce','medins'].forEach(function (id) {
      if (seen[id]) e.push('已合并旧线不得单列：' + id);
    });
    ['govOffice','water','data','tech'].forEach(function (id) {
      if (!seen[id]) e.push('缺少建制条线：' + id);
    });
    /* 内设机构不另立条线（用户 m10175②）：股/科/处/司/室 一律按所属部门业务走 */
    [['县市场监督管理局财务股', 'dev'], ['县商务局外贸科', 'dev'], ['县医疗保障局基金监管股', 'health'],
     ['省工业和信息化厅产业处', 'tech'], ['县统计局综合股', 'data'], ['市教育局财务科', 'edu'], ['县教体局招生考试股', 'edu'], ['县教育和体育局办公室', 'edu'],
     ['县财政局预算股', 'fin'], ['县人民政府办公室', 'govOffice'], ['县人民法院办公室', 'court'],
     ['财务股', 'dept']].forEach(function (c) {
      var got = DP.byDept(c[0]);
      if (got !== c[1]) e.push('byDept(' + c[0] + ') 应为 ' + c[1] + '，实为 ' + got);
    });
    return e;
  };

  ST.cfg = ST.cfg || {};
  ST.cfg.deptprofiles = DP;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
