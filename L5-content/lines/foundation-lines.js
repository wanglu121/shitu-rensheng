/* 五级建制业务条线和流程口。流程卡须另显式指向主责。
 * tier 与 L0-config/deptprofiles.js 同档（核心/重要/一般/二线，2026-12-22
 * R5 对齐：data/policy=二线、govOffice=核心、tech=重要）；分档真源在
 * deptprofiles（coreWeight/handWeight 读它），本表 tier 仅作内容标注。 */
(function (C) {
  'use strict';
  C.defineLine({"key":"gov","name":"政府综合","tier":"核心","depts":["人民政府","政务院","街道办事处"],"clusters":["agri_water","transport","commerce_soe","tech","livelihood","justice","culture","urban","supply","office_affairs"],"note":"本级政府集体决策、统筹跨部门公共事务；乡镇和街道的属地协调。"});
  C.defineLine({"key":"dev","name":"发展改革","tier":"核心","depts":["发展改革委员会","发改委"],"clusters":["tech","commerce_soe","urban","transport","agri_water","statistics","supply"],"note":"规划、投资管理、价格与储备调度，含商务、市场监管。"});
  C.defineLine({"key":"fin","name":"财政","tier":"核心","depts":["县财政局","市财政局","省财政厅"],"clusters":["commerce_soe","statistics","office_affairs","urban","livelihood","agri_water"],"note":"财政口：管盘子、管科目、管库款、管债务；一句话——钱怎么出，出在哪个科目，谁先谁后"});
  C.defineLine({"key":"pub","name":"公安","tier":"核心","depts":["县公安局","市公安局","省公安厅"],"clusters":["justice","urban","transport","livelihood","statistics","office_affairs"],"note":"公安口：治安与刑事办案、执法监督、警务保障、队伍管理、信访维稳、道路交通安全；本线只办本口的事，涉检法程序与纪检处理一律移交"});
  C.defineLine({"key":"edu","name":"教育和体育","tier":"核心","depts":["教体局","教育和体育工作委员会"],"clusters":["livelihood","office_affairs","urban","statistics"],"note":"学校教育、教师、教育督导、公共体育、青年学生事务。"});
  C.defineLine({"key":"mca","name":"民政","tier":"重要","depts":["民政局","民政厅","民政部"],"clusters":["livelihood","urban","office_affairs"],"note":"民政口：救助名单、社区治理、养老与社会组织、婚姻收养与换届指导，事碎人弱，一件办错全村都知道"});
  C.defineLine({"key":"hrss","name":"人力资源和社会保障","tier":"重要","depts":["人力资源和社会保障局","人社局","人社厅"],"clusters":["livelihood","office_affairs","statistics"],"note":"人社口：就业、社保基金、劳动关系与工资支付、人事考试，一头是企业账一头是活命钱"});
  C.defineLine({"key":"health","name":"卫生健康","tier":"重要","depts":["卫生健康委员会","卫健委"],"clusters":["livelihood","supply","urban"],"note":"卫健口：医院管理与耗材采购、疾控与应急、基层诊疗与公卫项目、信息发布与舆情"});
  C.defineLine({"key":"natres","name":"自然资源","tier":"核心","depts":["自然资源局","国土资源局","规划局"],"clusters":["agri_water","urban","commerce_soe"],"note":"土地矿产的家底账：供地计划、出让方案、占补平衡、违法用地与不动产登记历史遗留，专业口径重、签字风险高"});
  C.defineLine({"key":"housing","name":"住房和城乡建设","tier":"核心","depts":["住房和城乡建设局","住建局","城管局"],"clusters":["urban","supply","office_affairs"],"note":"工地与窗口两头烧：保交楼、预售资金、保障房轮候、城建盘子、施工安全与城管执法，件件都要有人担"});
  C.defineLine({"key":"mee","name":"生态环境","tier":"重要","depts":["生态环境局","环保局"],"clusters":["urban","agri_water","office_affairs"],"note":"清单与断面之间：重污染天气应急、排污整治、督察整改、跨界流域与环评，数据说话的地方人情最难推"});
  C.defineLine({"key":"mem","name":"应急管理","tier":"重要","depts":["应急管理局","应急局"],"clusters":["agri_water","urban","office_affairs"],"note":"值班室里的分秒与担责：汛情险情、预案演练、物资调拨、事故调查问责，平时看台账，出事看签字"});
  C.defineLine({"key":"tax","name":"税务","tier":"一般","depts":["税务局","税务分局"],"clusters":["commerce_soe","statistics","office_affairs"],"note":"垂直管理的条条部门：重点税源、减免落地、稽查与社保费划转，数字和口径就是全部政治"});
  C.defineLine({"key":"tobacco","name":"烟草专卖","tier":"一般","depts":["烟草专卖局","烟草公司"],"clusters":["commerce_soe","supply","office_affairs"],"note":"政企合一的专营条线：打假打私、许可证与货源分配，案值不大但件件牵着人情"});
  C.defineLine({"key":"fsr","name":"金融资产监督管理","tier":"一般","depts":["金融资产监督管理局","金融资产监督管理委员会"],"clusters":["commerce_soe"],"note":""});
  C.defineLine({"key":"power","name":"电网","tier":"一般","depts":["供电公司","电网公司","供电局"],"clusters":["supply","urban","office_affairs"],"note":"垄断经营的保供单位：一停电就是舆情，业扩报装与工程发包处处是围猎口子"});
  C.defineLine({"key":"transport","name":"交通运输","tier":"重要","depts":["交通运输局","交通局"],"clusters":["transport","urban","office_affairs"],"note":"路上出事、路上要钱：客运安全的追责与整改、农村公路的配套与排序、网约车治超执法的尺度与人情"});
  C.defineLine({"key":"agri","name":"农业农村","tier":"重要","depts":["农业农村局","农业局"],"clusters":["agri_water","supply","office_affairs"],"note":"农时、地界与项目资产：抢收抢种的应急、宅基地的界址与信访、高标准农田与帮扶资产的糊涂账"});
  C.defineLine({"key":"org","name":"组织部","tier":"核心","depts":["组织部"],"clusters":["office_affairs"],"note":"管人的部门：考察、任免、编制、个人事项报告，一句话能定一个人的去向"});
  C.defineLine({"key":"prop","name":"宣传部","tier":"核心","depts":["宣传部"],"clusters":["culture","office_affairs","statistics"],"note":"宣传口：舆情应对、主题宣传、新闻发布、意识形态与精神文明创建；本线定口径、出稿子、抓阵地，不代替业务部门定事实"});
  C.defineLine({"key":"polaff","name":"政法委员会","tier":"核心","depts":["政法委员会","政法部"],"clusters":["justice","office_affairs","statistics"],"note":"政法口：统筹协调、队伍建设、维稳综治；只协调不办案，定程序不定实体，涉具体案件一律交办案单位"});
  C.defineLine({"key":"united","name":"统一战线工作部","tier":"核心","depts":["统一战线工作部","统战部"],"clusters":["office_affairs","culture","commerce_soe"],"note":"社会各界联络、政治安排、民族宗教事务与青年统一战线。"});
  C.defineLine({"key":"cyber","name":"网信","tier":"重要","depts":["网络安全和信息化委员会办公室","网信办","网信"],"clusters":["tech","office_affairs","statistics"],"note":"网上的一条视频就能惊动一层楼：舆情巡查、转办闭环、网络安全协调，快与准之间没有缓冲"});
  C.defineLine({"key":"office","name":"办公厅","tier":"核心","depts":["委员会办公厅","委员会常委会办公厅"],"clusters":["office_affairs","archive","statistics"],"note":"委员会综合服务口：重要文稿起草、专项督查督办、会议组织、综合协调与日常运转，权限不大而事务最杂"});
  C.defineLine({"key":"policy","name":"政策研究室","tier":"二线","depts":["政策研究室","研究室"],"clusters":["office_affairs","statistics"],"note":"调研—出稿：稿子写得再好也要有人看，写得再空也要有人签"});
  C.defineLine({"key":"justice","name":"司法","tier":"重要","depts":["司法局","司法厅"],"clusters":["justice","office_affairs","livelihood"],"note":"司法行政口：行政复议纠错、执法监督与逐利性罚款整治、律师公证鉴定惩戒、社区矫正脱管，纠别人的错也担自己的责"});
  C.defineLine({"key":"culture","name":"文化和旅游","tier":"重要","depts":["文化和旅游局","文化和旅游厅","文旅部"],"clusters":["culture","urban","office_affairs"],"note":"文旅产业、公共文化服务、文旅市场、非遗与文物保护。"});
  C.defineLine({"key":"audit","name":"审计","tier":"重要","depts":["审计局","审计厅","审计署"],"clusters":["statistics","office_affairs","commerce_soe"],"note":"公共资金、投资、国有资产和领导人员经济责任审计及整改。"});
  C.defineLine({"key":"npc","name":"民众代表大会","tier":"重要","depts":["民众代表大会","委员会常委会"],"clusters":["office_affairs","statistics","archive"],"note":"代议机关：法规草案审议、规划与预算审查、述职测评与专题询问、任免表决，程序一步错就全盘返工"});
  C.defineLine({"key":"court","name":"法院","tier":"核心","depts":["人民法院","法院"],"clusters":["justice","office_affairs","statistics"],"note":"审判机关：案件审理、执行攻坚、涉诉信访化解；不告不理，不代替行政机关作决策，终局权力最怕一步走错"});
  C.defineLine({"key":"proc","name":"检察院","tier":"核心","depts":["人民检察院","检察院"],"clusters":["justice","office_affairs","statistics"],"note":"检察机关：审查起诉、侦查活动监督、公益诉讼、羁押必要性审查、线索移送，诉与不诉都是权力"});
  C.defineLine({"key":"superv","name":"监察委员会","tier":"核心","depts":["监察委员会"],"clusters":["justice","office_affairs","statistics"],"note":"监察口：问题线索初核、立案调查与留置、专项监察与监察建议、政务处分；查的都是熟人，打听案情的话从四处来"});
  C.defineLine({"key":"derive","name":"衍生事件（久拖未办的第二段）","tier":"重要","depts":[],"clusters":["office_affairs","statistics","livelihood","justice","culture","urban"],"note":"流程口：久拖恶化派生件的归属标签，由 matter-core 必办派生通道产生，不由玩家职级/部门直接抽取"});
  C.defineLine({"key":"follow","name":"后续事件（办结后的下文）","tier":"重要","depts":[],"clusters":["office_affairs"],"note":"流程口：办结后续/回访件的归属标签，由 matter-core 后果队列产生"});
  C.defineLine({"key":"trap","name":"围猎","tier":"二线","depts":[],"clusters":["livelihood","urban","commerce_soe","office_affairs","transport","tech","agri_water","justice","culture","statistics","supply","archive"],"note":"突发事件专用：围猎、诱惑、说情。不绑条线，按职级分档"});
  C.defineLine({"key":"crisis","name":"危机处置","tier":"二线","depts":[],"clusters":["livelihood","urban","commerce_soe","office_affairs","transport","tech","agri_water","justice","culture","statistics","supply","archive"],"note":"突发事件专用：天灾、人祸、热点、群体事件。突发压力轨，与围猎（诱惑轨）成双轨"});
  C.defineLine({"key":"link","name":"跨机构联动","tier":"核心","depts":[],"clusters":["office_affairs","justice","agri_water","urban"],"note":"流程口：跨机构联动链件的归属标签，由 matter-core 三环联动链产生，不进日常池"});
  C.defineLine({"key":"party-lead","name":"委员会履责","tier":"重要","depts":[],"clusters":["office_affairs"],"note":""});
  C.defineLine({"key":"duty-personnel","name":"机关组织人事","tier":"重要","depts":[],"clusters":["office_affairs"],"note":""});
  C.defineLine({"key":"duty-office","name":"机关综合运转","tier":"重要","depts":[],"clusters":["office_affairs"],"note":""});
  C.defineLine({"key":"water","name":"水利","tier":"一般","depts":["水利局","水利厅","水利部"],"clusters":["agri_water"],"note":""});
  C.defineLine({"key":"data","name":"数据统计","tier":"二线","depts":["数据统计局","数统局"],"clusters":["statistics"],"note":""});
  C.defineLine({"key":"govOffice","name":"政府办公厅（室）","tier":"核心","depts":["人民政府办公室","人民政府办公厅","政务院办公厅"],"clusters":["office_affairs"],"note":""});
  C.defineLine({"key":"tech","name":"技术发展","tier":"重要","depts":["技术发展局","技术发展厅","技术发展部"],"clusters":["tech","commerce_soe"],"note":""});
})(typeof window !== 'undefined' ? window.ST.content : global.ST.content);
