/* 事务核心拆分文件：双重身份装箱/交叉升级/属地与领导供给 [MC-11]~[MC-13]。
 * 与 matter-core.js 同属 MC 命名空间，私有符号经 MC._i（下文 I）共享；
 * 加载顺序见 index.html（原 [MC] 区块序），勿单独调序。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};
  /* ===== [MC-11] 双重身份供给 3/2/1 装箱 ===== */
  /* ---- 双重身份供给：条线/班子/交叉按 3/2/1 装箱 ----
   * 条线事务县级走专线处境+旧种子（ensureSeedSupply 封顶），乡镇/
   * 街道走基层落点池（村/社区决策对象，不下放县局事项）；班子事务
   * 是会议+成员诉求/交办；交叉事务是条线事项上会、班子决定落回
   * 本条线执行、书记县长对本条线施压。回报继承原类别。 */
  /* 池扩容（段A重复治理）：主官池与会议议题池扩容，配合生涯已用账
   * 选取与真实升级占槽，60个月同一处境复演间隔拉长。 */
  I.TEAM_MATTER_POOLS.secretary.push(
    { kind: 'cadre-training', title: '年轻干部挂职名单', object: '挂职名单',
      body: '{org}报来年轻干部挂职名单，{head}想留两个项目骨干，乡镇书记盼着人下去。挂职回来提拔口径也要定。',
      robust: '按岗位需求定名单，挂职考核与提拔挂钩公开', aggressive: '书记点名定人，不走推荐程序',
      harmonious: '先派一半，项目骨干分批下去', delay: '名单先压着，明年再派', member: 'org', ally: 'head' },
    { kind: 'party-building', title: '软弱涣散组织整顿', object: '组织整顿',
      body: '{org}排查出几个软弱涣散基层组织，书记不胜任但换人怕闹，{superv}说集体资产也有问题。',
      robust: '派驻指导与资产清查同步，不胜任的按程序调整', aggressive: '集中整顿并通报排名靠后',
      harmonious: '结对帮扶先补短板，观察一季', delay: '维持名单观察，等换届再说', member: 'org', ally: 'superv' },
    { kind: 'assessment', title: '年度考核指标定版', object: '考核指标',
      body: '{office}拟了年度考核指标，部门都想把自己的工作塞进考核，乡镇反映指标太多。书记定版，定错了全年跑偏。',
      robust: '指标瘦身保核心，基层负担写进考核', aggressive: '指标只增不减，完不成问责',
      harmonious: '先试点新指标体系一年', delay: '沿用去年指标，不再调整', member: 'office', ally: 'deputySec' },
    { kind: 'united-work', title: '民营企业座谈诉求', object: '企业诉求',
      body: '{united}组织座谈，民营企业反映账款拖欠与检查太多，{head}说财政兑现要排队。书记表态，企业等着看真金白银。',
      robust: '清欠清单公示排序，检查合并减少频次', aggressive: '当场承诺全额清欠，财政自己想办法',
      harmonious: '先清小额账款，大额分期兑现', delay: '座谈先开，政策以后再出', member: 'united', ally: 'head' },
    { kind: 'ideology', title: '意识形态风险排查', object: '舆情风险',
      body: '{prop}排查出几个舆情风险点，业务部门说公开细节会被追问。书记定口径：堵还是疏。',
      robust: '风险点逐个定回应口径，业务部门先交底', aggressive: '全面收紧发布，统一口径不解释',
      harmonious: '先回应群众最关心的，余下分步公开', delay: '先观察舆情走向再定', member: 'prop', ally: 'office' },
    { kind: 'succession', title: '后备干部梯队建设', object: '后备梯队',
      body: '{org}报后备干部梯队，几个部门主官年龄到线，接班人还没历练。{upper}组织部下月来调研干部队伍。',
      robust: '梯队名单与历练岗位一并定，公开标准', aggressive: '书记直接点将接班，不走梯队',
      harmonious: '先交流历练，再定梯队', delay: '梯队先不定，等调整窗口', member: 'org', ally: 'deputySec' });
  I.TEAM_MATTER_POOLS.head.push(
    { kind: 'gov-service', title: '政务服务大厅排队投诉', object: '窗口服务',
      body: '政务大厅排队两小时被拍视频，{govOffice}说窗口人手不够，企业群众联名投诉。县长不定增员与流程，投诉还会升级。',
      robust: '增派窗口与预约分流同步，办结时限公示', aggressive: '通报大厅负责人，限期整改问责',
      harmonious: '先保高频事项窗口，余下预约办理', delay: '等大厅改造完成再解决', member: 'govOffice', ally: 'exec' },
    { kind: 'enterprise-visit', title: '重点企业走访诉求清单', object: '企业诉求',
      body: '走访三家重点企业，诉求清单十几条：用地、用工、账款。{viceStanding}催县长逐条答复，答应了要兑现。',
      robust: '诉求清单逐条定责任与时限，能办的当场办', aggressive: '全部承诺先答应下来，手续后补',
      harmonious: '先办最急三条，余下排期答复', delay: '清单先收着，专题研究再答复', member: 'viceStanding', ally: 'exec' },
    { kind: 'rural-road', title: '农村道路养护资金', object: '道路养护',
      body: '农村道路破损群众反映集中，交通局要养护资金，财政说盘子已满。{viceAgri}说春耕前不修农机过不去。',
      robust: '按破损与受益排序修，资金从压减项目调剂', aggressive: '举债也要全线大修',
      harmonious: '先修最破损路段，余下明年列计划', delay: '等上级养护补助到账再修', member: 'viceAgri', ally: 'exec' },
    { kind: 'medical-insurance', title: '医保基金运行预警', object: '医保基金',
      body: '医保基金支出增速超收入，卫健部门说医院控费难，{viceSocial}请县长定控费与保待遇的平衡。',
      robust: '控费与保待遇清单一并定，医院考核挂钩', aggressive: '全面压减报销，基金先保平衡',
      harmonious: '先控不合理支出，待遇不动', delay: '等上级调剂金到账再说', member: 'viceSocial', ally: 'exec' },
    { kind: 'housing-delivery', title: '保交楼项目资金缺口', object: '保交楼',
      body: '一个房地产项目停工，购房户联名上访，开发商要政府协调贷款。{viceUrban}说不救要烂尾，救了怕道德风险。',
      robust: '专班核清资金，保交楼贷款封闭运行', aggressive: '政府兜底接盘，先交楼再说',
      harmonious: '先保一期交付，二期引入新投资人', delay: '等开发商自救方案再定', member: 'viceUrban', ally: 'superv' },
    { kind: 'food-safety', title: '校园食品安全整治', object: '校园食品',
      body: '学校食堂抽检不合格被曝光，家长联名要求换承包商。{viceSocial}主张全面排查，财政说换承包商要赔违约金。',
      robust: '全面排查公开结果，不合格承包商清退', aggressive: '全县食堂停业整顿一周',
      harmonious: '先整改不合格学校，余下限期自查', delay: '等复检结果出来再处理', member: 'viceSocial', ally: 'govOffice' });
  I.TEAM_MATTER_POOLS.citySecretary.push(
    { kind: 'city-cadre-training', title: '区县干部跨区交流', object: '干部交流',
      body: '{org}拟区县干部跨区交流方案，两个县委书记不愿放骨干，{head}担心项目断档。书记定交流名单。',
      robust: '按岗位匹配定名单，交接清单同步', aggressive: '书记点名交流，不走推荐',
      harmonious: '先交流副职，正职分批', delay: '交流先缓，等换届窗口', member: 'org', ally: 'head' },
    { kind: 'city-assessment', title: '区县考核排名口径', object: '考核排名',
      body: '区县考核排名要公布，末位县委书记来说明情况，{office}说指标口径有争议。公布还是内部通报，书记定。',
      robust: '排名与整改清单一并公布，口径公开', aggressive: '只公布前三，末位约谈不公开',
      harmonious: '先内部通报，整改后公布', delay: '排名先压着，年底再说', member: 'office', ally: 'deputySec' },
    { kind: 'city-party', title: '市直机关作风督查', object: '机关作风',
      body: '{org}督查市直机关作风，几个局长重业务轻作风，{superv}说巡视也点过。书记约谈尺度要定。',
      robust: '约谈排名靠后局长，整改上常委会汇报', aggressive: '作风考核一票否决业务评优',
      harmonious: '先提醒整改，再看下轮督查', delay: '等巡视整改一起抓', member: 'org', ally: 'superv' },
    { kind: 'city-united', title: '商会与民营经济座谈', object: '民营经济',
      body: '{united}组织商会座谈，企业反映账款拖欠与融资难，{head}说清欠要排队。书记表态分量最重。',
      robust: '清欠清单公示排序，融资对接专班跟进', aggressive: '当场承诺全额清欠',
      harmonious: '先清小额，大额分期', delay: '座谈先开，政策后出', member: 'united', ally: 'head' });
  I.TEAM_MATTER_POOLS.cityHead.push(
    { kind: 'city-metro', title: '轨道交通建设排序', object: '轨道建设',
      body: '轨道交通两条线争建设时序，沿线区县都来争，财政说债务空间只够一条。市长定排序，落选区县要安抚。',
      robust: '按客流与债务空间排序，落选的先做前期', aggressive: '两条同时上马，举债保进度',
      harmonious: '先建最急一段，余下分期', delay: '等省级规划批复再定', member: 'exec', ally: 'viceUrban' },
    { kind: 'city-hospital', title: '市级医院扩建选址', object: '医院扩建',
      body: '市级医院扩建选址两个方案争执，卫健委要新院区，财政说改造旧院区省钱。{viceSocial}请市长拍板。',
      robust: '按床位缺口与成本算账定选址，公示比选结果', aggressive: '直接定新院区，手续后补',
      harmonious: '先改造旧院区，新院区分期', delay: '选址先不定，等规划调整', member: 'viceSocial', ally: 'exec' },
    { kind: 'city-enterprise', title: '产业链龙头企业诉求', object: '龙头企业',
      body: '产业链龙头企业要扩产用地与能耗指标，{viceStanding}催市长答复，企业说邻市也在争取。',
      robust: '用地能耗清单化答复，能给的给足', aggressive: '全部承诺先留住企业',
      harmonious: '分期供地，与产值进度挂钩', delay: '等省级指标下来再答复', member: 'viceStanding', ally: 'exec' },
    { kind: 'city-urban-renewal', title: '老旧小区改造排序', object: '小区改造',
      body: '老旧小区改造资金只够一半社区，各区争排序，居民代表联名。市长定排序标准。',
      robust: '按房龄与安全隐患排序并公示', aggressive: '集中资金保示范片区',
      harmonious: '各区切分先保最急楼栋', delay: '等上级补助到账再排', member: 'viceUrban', ally: 'govOffice' });
  I.TEAM_MATTER_POOLS.provSecretary.push(
    { kind: 'prov-cadre', title: '地市主要领导梯队', object: '干部梯队',
      body: '{org}报地市主要领导梯队，几个市委书记年龄到线，接班人历练不足。{head}担心换人影响经济大盘。',
      robust: '梯队与历练岗位一并定，标准公开', aggressive: '书记直接点将接班',
      harmonious: '先交流历练再定梯队', delay: '等换届窗口再议', member: 'org', ally: 'head' },
    { kind: 'prov-assessment', title: '地市考核与排名公布', object: '考核排名',
      body: '地市考核排名要公布，末位市委书记来说明，{office}说指标口径有争议。书记定公布方式。',
      robust: '排名与整改清单一并公布', aggressive: '末位约谈不公开排名',
      harmonious: '先内部通报整改后公布', delay: '排名压到年底', member: 'office', ally: 'deputySec' },
    { kind: 'prov-party', title: '省直机关作风督查', object: '作风督查',
      body: '{superv}督查省直机关作风，几个厅局推诿扯皮被点名，厅局长托常委说明。书记定问责尺度。',
      robust: '点名通报并限期整改，整改上常委会', aggressive: '扩大问责面，厅局长一并处理',
      harmonious: '先约谈提醒给一个月', delay: '等巡视组来了再说', member: 'superv', ally: 'office' },
    { kind: 'prov-united', title: '民营经济与营商环境', object: '营商环境',
      body: '{united}报民营企业诉求：账款拖欠、检查太多、融资难。{head}说清欠要真金白银，书记表态定调。',
      robust: '清欠清单全省公示，检查合并减频', aggressive: '当场承诺全额清欠',
      harmonious: '先清小额大额分期', delay: '先调研再出政策', member: 'united', ally: 'head' });
  I.TEAM_MATTER_POOLS.provHead.push(
    { kind: 'prov-transfer', title: '省对市县转移支付公式', object: '转移支付',
      body: '转移支付公式要调整，财政困难地市来要倾斜，财政厅说公式一动全省重算。省长定公式，落选地市要安抚。',
      robust: '公式公开测算，困难地市保基本运转', aggressive: '按项目绩效分配，困难地市自己想办法',
      harmonious: '新老公式过渡两年', delay: '沿用旧公式明年再调', member: 'exec', ally: 'govOffice' },
    { kind: 'prov-industry', title: '重点产业链布局之争', object: '产业链布局',
      body: '两个地市争同一个产业链项目，{viceStanding}协调不动，企业等省政府定布局。定给谁，另一个市委书记要闹。',
      robust: '按产业基础与配套定布局，落选地市给替代项目', aggressive: '省长直接指定，不解释',
      harmonious: '产业链拆分两地协作', delay: '等企业自己选址', member: 'viceStanding', ally: 'exec' },
    { kind: 'prov-eco', title: '生态补偿横向转移', object: '生态补偿',
      body: '上游地市要生态补偿，下游地市说受益有限，财政厅拟了横向补偿方案。省长定补偿标准。',
      robust: '按水质与受益测算补偿，标准公开', aggressive: '省级财政全额兜底',
      harmonious: '先试点一个流域再推广', delay: '等国家补偿政策明确', member: 'viceUrban', ally: 'exec' },
    { kind: 'prov-education', title: '省属高校与学位布局', object: '高校布局',
      body: '省属高校扩招与校区建设争资金，{viceSocial}请省长定排序，几个地市争新校区落地。',
      robust: '按学科与就业排序，校区落地公开比选', aggressive: '资金全压双一流建设',
      harmonious: '先保扩招学位，校区分期', delay: '等上级教体部门批复再定', member: 'viceSocial', ally: 'exec' });
  I.TEAM_MATTER_POOLS.townSecretary.push(
    { kind: 'town-cadre', title: '村书记后备人选', object: '村干部人选',
      body: '{org}报村书记后备名单，两个村现任书记不胜任但换人怕闹，{head}担心征地项目断档。',
      robust: '后备名单与考察同步，不胜任的按程序调整', aggressive: '书记直接定人，不走推荐',
      harmonious: '先派驻指导，观察一季再换', delay: '等换届时一并调整', member: 'org', ally: 'head' },
    { kind: 'town-assets', title: '村集体资产清查', object: '集体资产',
      body: '{superv}清查村集体资产，几个村低价出租被举报，村书记托人说明。镇委书记定问责尺度。',
      robust: '清查结果公示，低价合同依法纠正', aggressive: '全面冻结村级资产处置',
      harmonious: '先纠正最明显低价合同，余下限期整改', delay: '等县里审计来了再说', member: 'superv', ally: 'org' },
    { kind: 'town-assessment', title: '村级考核排名公布', object: '村级考核',
      body: '村级考核排名要公布，末位村书记来说明，{deputySec}说指标口径有争议。公布还是内部通报，书记定。',
      robust: '排名与整改清单一并公示', aggressive: '末位约谈不公开',
      harmonious: '先内部通报整改后公示', delay: '排名压到年底', member: 'deputySec', ally: 'org' },
    { kind: 'town-united', title: '集镇商户座谈诉求', object: '商户诉求',
      body: '{united}组织集镇商户座谈，反映摊位费与检查太多，{head}说镇财政靠这笔收入。书记表态定调。',
      robust: '摊位费公示排序，检查合并减频', aggressive: '当场承诺减免全部费用',
      harmonious: '先减免困难商户，余下分期', delay: '座谈先开，政策后出', member: 'united', ally: 'head' });
  I.TEAM_MATTER_POOLS.townHead.push(
    { kind: 'town-market', title: '集镇市场改造排序', object: '市场改造',
      body: '集镇市场改造资金只够一半摊位，商户争排序，{exec}催镇长定方案。先改哪段，落选商户要闹。',
      robust: '按安全隐患与人流排序并公示', aggressive: '集中资金保示范段',
      harmonious: '各段切分先保消防通道', delay: '等县里补助到账再改', member: 'exec', ally: 'viceSocial' },
    { kind: 'town-water', title: '农村供水管网维修', object: '供水维修',
      body: '几个村供水管网老化停水，村民联名反映，农业农村服务中心要维修资金，镇财政吃紧。镇长定维修排序。',
      robust: '按停水户数排序抢修，资金调剂保供水', aggressive: '全镇管网一次更换，举债也要办',
      harmonious: '先抢修停水村，余下分期', delay: '等县水利局项目落地', member: 'exec', ally: 'viceSocial' },
    { kind: 'town-enterprise', title: '乡镇企业用地诉求', object: '企业用地',
      body: '乡镇企业扩产要用集体建设用地，村里要高价，{exec}协调不动。镇长不定，企业要外迁。',
      robust: '用地价格评估公示，村企当面定协议', aggressive: '镇政府直接定价征地',
      harmonious: '先租后征，分期扩产', delay: '等土地政策明朗再谈', member: 'exec', ally: 'deputySec' },
    { kind: 'town-school', title: '乡村学校撤并争议', object: '学校撤并',
      body: '乡村学校生源不足要撤并，家长联名反对，{viceSocial}说不撤师资浪费。镇长定撤并与校车方案。',
      robust: '撤并与校车接送一并定，家长代表参与', aggressive: '直接撤并，学生转镇上学校',
      harmonious: '先保留低年级，高年级撤并', delay: '维持现状，明年再议', member: 'viceSocial', ally: 'exec' });
  I.TEAM_MATTER_POOLS.streetSecretary.push(
    { kind: 'street-cadre', title: '社区书记后备人选', object: '社区人选',
      body: '{deputySec}报社区书记后备名单，两个社区现任书记不胜任但换人怕闹，{head}担心物业纠纷断档。',
      robust: '后备名单与考察同步，不胜任的按程序调整', aggressive: '书记直接定人',
      harmonious: '先派驻指导观察一季', delay: '等换届一并调整', member: 'deputySec', ally: 'head' },
    { kind: 'street-assets', title: '社区账目公开督查', object: '社区账目',
      body: '{superv}督查社区账目公开，几个社区走过场被举报，社区书记托人说明。工委书记定问责尺度。',
      robust: '账目公开逐项核，问题社区整改公示', aggressive: '全面冻结社区经费',
      harmonious: '先整改最明显社区，余下限期', delay: '等区纪委来了再说', member: 'superv', ally: 'deputySec' },
    { kind: 'street-assessment', title: '社区考核排名公布', object: '社区考核',
      body: '社区考核排名要公布，末位社区书记来说明，{deputySec}说指标口径有争议。公布还是内部通报，书记定。',
      robust: '排名与整改清单一并公示', aggressive: '末位约谈不公开',
      harmonious: '先内部通报整改后公示', delay: '排名压到年底', member: 'deputySec', ally: 'npc' },
    { kind: 'street-units', title: '辖区单位共建座谈', object: '辖区共建',
      body: '辖区单位座谈，单位反映街道摊派任务多，社区盼单位开放资源。{head}说共建要真金白银，书记定调。',
      robust: '共建清单双向认领，摊派任务合并减频', aggressive: '当场承诺取消全部摊派',
      harmonious: '先开放停车与场地，余下分步', delay: '座谈先开，清单后定', member: 'head', ally: 'deputySec' });
  I.TEAM_MATTER_POOLS.streetHead.push(
    { kind: 'street-elevator', title: '加装电梯排序争议', object: '加装电梯',
      body: '加装电梯资金只够一半楼栋，居民争排序，低层补偿谈不拢。{exec}催主任定排序标准。',
      robust: '按老人比例与表决率排序并公示', aggressive: '集中资金保示范小区',
      harmonious: '各小区切分先保最急楼栋', delay: '等区里补助到账再排', member: 'exec', ally: 'viceSocial' },
    { kind: 'street-property', title: '物业费调价听证', object: '物业调价',
      body: '物业公司要涨物业费，业主联名反对，{viceUrban}说不涨物业要撤场。主任定听证与调价幅度。',
      robust: '听证公开成本，调价与服务标准挂钩', aggressive: '直接否决调价，物业撤场街道接管',
      harmonious: '先小幅调价，服务达标再议', delay: '维持原价，拖到合同到期', member: 'viceUrban', ally: 'exec' },
    { kind: 'street-market', title: '商圈秩序整治排序', object: '商圈秩序',
      body: '商圈占道经营整治，商户与居民对立，{exec}主张集中整治，商户说生计受影响。主任定整治尺度。',
      robust: '划定疏导区，整治与疏导同步', aggressive: '全面清理占道，不留疏导区',
      harmonious: '先整治消防通道，余下分步', delay: '等区城管联合行动', member: 'exec', ally: 'viceUrban' },
    { kind: 'street-elderly', title: '社区养老助餐点布局', object: '养老助餐',
      body: '社区养老助餐点要布局，老人盼就近，运营方说点位太散亏本。{viceSocial}请主任定点位与补贴。',
      robust: '按老人密度布点，补贴与就餐量挂钩', aggressive: '每个社区都设点，财政兜底',
      harmonious: '先设中心点，余下送餐覆盖', delay: '等区民政局统一布局', member: 'viceSocial', ally: 'exec' });
  I.TEAM_MATTER_POOLS.chairman.push(
    { kind: 'chairman-cadre', title: '省部级干部梯队布局', object: '干部梯队',
      body: '{org}报省部级干部梯队，几个省份与部委主要领导年龄到线，接班人历练不足。主席定梯队与历练岗位。',
      robust: '梯队与历练岗位一并定，标准公开', aggressive: '主席直接点将接班',
      harmonious: '先交流历练再定梯队', delay: '等换届窗口再议', member: 'org', ally: 'office' },
    { kind: 'chairman-assessment', title: '省份考核排名口径', object: '考核排名',
      body: '省份考核排名要通报，末位省委书记来说明，{office}说指标口径有争议。主席定通报方式。',
      robust: '排名与整改清单一并通报', aggressive: '末位约谈不通报排名',
      harmonious: '先内部通报整改后公开', delay: '排名压到年底', member: 'office', ally: 'superv' },
    { kind: 'chairman-party', title: '中央机关作风督查', object: '作风督查',
      body: '{superv}督查中央机关作风，几个部委推诿扯皮被点名，部长托常委说明。主席定问责尺度。',
      robust: '点名通报限期整改，整改上会汇报', aggressive: '扩大问责面，部长一并处理',
      harmonious: '先约谈提醒给一个月', delay: '等巡视组来了再说', member: 'superv', ally: 'office' },
    { kind: 'chairman-united', title: '民营经济座谈定调', object: '民营经济',
      body: '{united}报民营企业诉求：账款拖欠、融资难、检查多。{premier}说清欠要真金白银，主席表态定调。',
      robust: '清欠清单全国公示，检查合并减频', aggressive: '当场承诺全额清欠',
      harmonious: '先清小额大额分期', delay: '先调研再出政策', member: 'united', ally: 'premier' });
  I.TEAM_MATTER_POOLS.premier.push(
    { kind: 'premier-transfer', title: '中央对地方转移支付公式', object: '转移支付',
      body: '转移支付公式要调整，财政困难省份来要倾斜，财政部说公式一动全国重算。总理定公式。',
      robust: '公式公开测算，困难省份保基本运转', aggressive: '按绩效分配，困难省份自想办法',
      harmonious: '新老公式过渡两年', delay: '沿用旧公式明年再调', member: 'vp1', ally: 'govSecGen' },
    { kind: 'premier-industry', title: '重点产业链全国布局', object: '产业链布局',
      body: '两个省份争同一个产业链项目，{vp2}协调不动，企业等政务院定布局。定给谁，另一个省委书记要闹。',
      robust: '按产业基础定布局，落选省份给替代项目', aggressive: '总理直接指定',
      harmonious: '产业链拆分两省协作', delay: '等企业自己选址', member: 'vp2', ally: 'vp1' },
    { kind: 'premier-eco', title: '流域生态补偿标准', object: '生态补偿',
      body: '上游省份要生态补偿，下游说受益有限，财政部拟横向补偿方案。总理定补偿标准。',
      robust: '按水质与受益测算，标准公开', aggressive: '中央财政全额兜底',
      harmonious: '先在一个流域推开，核验后再扩', delay: '等立法明确再定', member: 'vp3', ally: 'vp1' },
    { kind: 'premier-education', title: '高校与学位全国布局', object: '高校布局',
      body: '高校扩招与校区建设争资金，{vp4}请总理定排序，几个省份争新校区落地。',
      robust: '按学科与就业排序，公开比选', aggressive: '资金全压双一流',
      harmonious: '先保扩招学位校区分期', delay: '等教育和体育工作委员会批复', member: 'vp4', ally: 'vp1' });
  I.MEETING_TOPICS.push(
    { key: 'cadre-training', domain: 'personnel', meeting: 'party', title: '年轻干部挂职与梯队', risk: 46,
      body: '组织部报年轻干部挂职名单与后备梯队，部门主官不愿放骨干，乡镇盼着人下去。' },
    { key: 'party-building', domain: 'personnel', meeting: 'party', title: '软弱涣散组织整顿', risk: 52,
      body: '几个基层组织软弱涣散，书记不胜任但换人怕闹，集体资产也有问题要清查。' },
    { key: 'assessment-system', domain: 'reform', meeting: 'party', title: '年度考核指标定版', risk: 50,
      body: '考核指标要定版，部门都想塞自己的工作，乡镇反映指标太多负担重。' },
    { key: 'united-work', domain: 'reform', meeting: 'party', title: '民营企业诉求清单', risk: 48,
      body: '民营企业座谈诉求清单：账款拖欠、检查太多、融资难，兑现要真金白银。' },
    { key: 'gov-service', domain: 'livelihood', meeting: 'gov', title: '政务服务提质方案', risk: 44,
      body: '政务大厅排队投诉集中，窗口人手与流程改造要上常务会定增员与时限。' },
    { key: 'medical-fund', domain: 'fiscal', meeting: 'gov', title: '医保基金运行与控费', risk: 60,
      body: '医保基金支出增速超收入，控费与保待遇平衡要上常务会定清单。' },
    { key: 'housing-delivery', domain: 'stability', meeting: 'gov', title: '保交楼项目处置', risk: 68,
      body: '停工房地产项目购房户联名上访，保交楼贷款与政府协调边界要上会定。' },
    { key: 'food-safety', domain: 'emergency', meeting: 'gov', title: '校园食品安全整治', risk: 62,
      body: '学校食堂抽检不合格被曝光，全面排查与承包商清退要上常务会定。' });
  I.CITY_MEETING_TOPICS.push(
    { key: 'city-cadre-training', domain: 'personnel', meeting: 'party', title: '区县干部跨区交流', risk: 50,
      body: '区县干部跨区交流方案，县委书记不愿放骨干，市长担心项目断档。' },
    { key: 'city-assessment', domain: 'reform', meeting: 'party', title: '区县考核排名公布', risk: 54,
      body: '区县考核排名公布方式有争议，末位县委书记来说明情况。' },
    { key: 'city-party', domain: 'discipline', meeting: 'party', title: '市直机关作风督查', risk: 56,
      body: '市直机关作风督查点名几个局长重业务轻作风，问责尺度要上常委会。' },
    { key: 'city-united', domain: 'reform', meeting: 'party', title: '商会座谈诉求清单', risk: 48,
      body: '商会座谈诉求：账款拖欠与融资难，清欠排序要上常委会定调。' },
    { key: 'city-metro', domain: 'project', meeting: 'gov', title: '轨道交通建设排序', risk: 66,
      body: '轨道交通两条线争建设时序，债务空间只够一条，沿线区县都来争。' },
    { key: 'city-hospital', domain: 'livelihood', meeting: 'gov', title: '市级医院扩建选址', risk: 58,
      body: '市级医院扩建选址两方案争执，新院区与旧院区改造比选要上常务会。' },
    { key: 'city-renewal', domain: 'livelihood', meeting: 'gov', title: '老旧小区改造排序', risk: 52,
      body: '老旧小区改造资金只够一半社区，排序标准要上常务会公示。' },
    { key: 'city-enterprise', domain: 'project', meeting: 'gov', title: '产业链龙头企业诉求', risk: 60,
      body: '龙头企业扩产用地与能耗指标诉求清单，邻市也在争取企业落地。' });
  I.PROVINCE_MEETING_TOPICS.push(
    { key: 'prov-cadre-training', domain: 'personnel', meeting: 'party', title: '地市干部梯队与交流', risk: 52,
      body: '地市主要领导梯队与跨市交流方案，市委书记不愿放骨干。' },
    { key: 'prov-assessment', domain: 'reform', meeting: 'party', title: '地市考核排名通报', risk: 56,
      body: '地市考核排名通报方式有争议，末位市委书记来说明。' },
    { key: 'prov-party', domain: 'discipline', meeting: 'party', title: '省直机关作风督查', risk: 58,
      body: '省直机关作风督查点名几个厅局推诿扯皮，问责尺度要上常委会。' },
    { key: 'prov-united', domain: 'reform', meeting: 'party', title: '民营经济诉求清单', risk: 50,
      body: '民营企业诉求：账款拖欠、检查多、融资难，清欠要全省公示排序。' },
    { key: 'prov-transfer', domain: 'fiscal', meeting: 'gov', title: '转移支付公式调整', risk: 64,
      body: '省对市县转移支付公式调整，困难地市要倾斜，公式一动全省重算。' },
    { key: 'prov-industry', domain: 'project', meeting: 'gov', title: '重点产业链布局', risk: 66,
      body: '两个地市争同一产业链项目，布局定给谁要上常务会。' },
    { key: 'prov-eco', domain: 'reform', meeting: 'gov', title: '生态补偿横向转移', risk: 54,
      body: '上下游地市生态补偿标准争议，横向补偿方案要上常务会。' },
    { key: 'prov-education', domain: 'livelihood', meeting: 'gov', title: '省属高校布局与学位', risk: 52,
      body: '省属高校扩招与校区建设争资金，几个地市争新校区落地。' });
  I.CENTRAL_MEETING_TOPICS.push(
    { key: 'cen-cadre-training', domain: 'personnel', meeting: 'bureau', title: '省部级干部梯队布局', risk: 56,
      body: '省部级干部梯队与历练岗位方案，几个省份部委主要领导年龄到线。' },
    { key: 'cen-assessment', domain: 'reform', meeting: 'bureau', title: '省份考核排名通报', risk: 58,
      body: '省份考核排名通报方式有争议，末位省委书记来说明。' },
    { key: 'cen-party', domain: 'discipline', meeting: 'bureau', title: '中央机关作风督查', risk: 60,
      body: '中央机关作风督查点名几个部委推诿扯皮，问责尺度要上会。' },
    { key: 'cen-united', domain: 'reform', meeting: 'party', title: '民营经济座谈定调', risk: 52,
      body: '民营企业诉求清单：账款拖欠、融资难、检查多，清欠要全国公示。' },
    { key: 'cen-transfer', domain: 'fiscal', meeting: 'gov', title: '转移支付公式调整', risk: 66,
      body: '中央对地方转移支付公式调整，困难省份要倾斜，公式一动全国重算。' },
    { key: 'cen-industry', domain: 'project', meeting: 'gov', title: '重点产业链全国布局', risk: 68,
      body: '两个省份争同一产业链项目，全国布局定给谁要上常务会。' },
    { key: 'cen-eco', domain: 'reform', meeting: 'gov', title: '流域生态补偿标准', risk: 56,
      body: '上下游省份生态补偿标准争议，横向补偿方案要上常务会。' },
    { key: 'cen-education', domain: 'livelihood', meeting: 'gov', title: '高校布局与学位供给', risk: 54,
      body: '高校扩招与校区建设争资金，几个省份争新校区落地。' },
    { key: 'cen-cadre-exchange', domain: 'personnel', meeting: 'party', title: '中央与地方干部交流', risk: 54,
      body: '中央与地方干部交流方案，部委不愿放骨干，省份盼着换血。' });
  I.TOWN_MEETING_TOPICS.push(
    { key: 'town-cadre', domain: 'personnel', meeting: 'party', title: '村书记后备人选', risk: 50,
      body: '村书记后备名单与不胜任调整，换人怕闹、项目怕断档。' },
    { key: 'town-assets', domain: 'discipline', meeting: 'party', title: '村集体资产清查', risk: 56,
      body: '村集体资产清查发现低价出租，问责与合同纠正要上镇委会议。' },
    { key: 'town-assessment', domain: 'reform', meeting: 'party', title: '村级考核排名公布', risk: 48,
      body: '村级考核排名公布方式有争议，末位村书记来说明。' },
    { key: 'town-united', domain: 'reform', meeting: 'party', title: '集镇商户诉求清单', risk: 46,
      body: '集镇商户诉求：摊位费与检查太多，减免要镇财政真金白银。' },
    { key: 'town-market', domain: 'project', meeting: 'gov', title: '集镇市场改造排序', risk: 52,
      body: '集镇市场改造资金只够一半摊位，排序标准要上镇长办公会。' },
    { key: 'town-water', domain: 'livelihood', meeting: 'gov', title: '农村供水管网维修', risk: 58,
      body: '几个村供水管网老化停水，维修排序与资金调剂要上会定。' },
    { key: 'town-enterprise', domain: 'project', meeting: 'gov', title: '乡镇企业用地诉求', risk: 56,
      body: '乡镇企业扩产用地价格谈不拢，企业说要外迁。' },
    { key: 'town-school', domain: 'livelihood', meeting: 'gov', title: '乡村学校撤并方案', risk: 54,
      body: '乡村学校撤并与校车接送方案，家长联名反对撤并。' });
  I.STREET_MEETING_TOPICS.push(
    { key: 'street-cadre', domain: 'personnel', meeting: 'party', title: '社区书记后备人选', risk: 50,
      body: '社区书记后备名单与不胜任调整，换人怕闹、纠纷怕断档。' },
    { key: 'street-assets', domain: 'discipline', meeting: 'party', title: '社区账目公开督查', risk: 54,
      body: '社区账目公开督查发现走过场，问责尺度要上工委会。' },
    { key: 'street-assessment', domain: 'reform', meeting: 'party', title: '社区考核排名公布', risk: 48,
      body: '社区考核排名公布方式有争议，末位社区书记来说明。' },
    { key: 'street-units', domain: 'reform', meeting: 'party', title: '辖区单位共建清单', risk: 46,
      body: '辖区单位共建清单双向认领，摊派任务合并减频要上工委会。' },
    { key: 'street-elevator2', domain: 'livelihood', meeting: 'gov', title: '加装电梯排序标准', risk: 52,
      body: '加装电梯资金只够一半楼栋，排序标准与低层补偿要上主任办公会。' },
    { key: 'street-property', domain: 'stability', meeting: 'gov', title: '物业费调价听证', risk: 56,
      body: '物业费调价听证，业主联名反对，不涨物业要撤场。' },
    { key: 'street-market', domain: 'emergency', meeting: 'gov', title: '商圈秩序整治尺度', risk: 54,
      body: '商圈占道经营整治与疏导区划定，商户与居民对立。' },
    { key: 'street-elderly', domain: 'livelihood', meeting: 'gov', title: '养老助餐点布局', risk: 48,
      body: '社区养老助餐点布局与补贴标准，运营方说点位太散亏本。' });
  I.GRASSROOTS_LINE_OBJECTS = {
    org: { town: ['村干部后备名单', '软弱涣散村整顿人选', '村级换届资格审查', '组织成员发展名额分配'],
      street: ['社区书记后备名单', '网格支部书记人选', '社区换届资格审查', '组织成员发展名额分配'],
      actor: '村/社区干部与成员代表', opponent: '宗族能人与老书记', act: '核人选资格与程序' },
    prop: { town: ['村级广播与宣传栏口径', '集镇舆情苗头处置', '文明村创建排序', '农家书屋开放安排'],
      street: ['社区宣传栏口径', '商圈舆情苗头处置', '文明社区创建排序', '社区活动室开放安排'],
      actor: '居民与自媒体账号', opponent: '传谣账号与商户', act: '定口径并核实事实' },
    culture: { town: ['村文化广场活动安排', '非遗展演场地排序', '农家书屋图书更新', '集镇文艺演出秩序'],
      street: ['社区文化活动安排', '辖区文艺演出秩序', '社区图书室开放', '商圈文化活动审批'],
      actor: '文艺队伍与居民', opponent: '占场队伍', act: '排场地与时段' },
    superv: { town: ['村集体资产出租账目', '低保名单人情分线索', '扶贫车间补贴虚报线索', '村级工程验收账目'],
      street: ['社区救助初审人情分线索', '社区账目公开走过场', '物业维修资金使用账目', '网格员考勤造假线索'],
      actor: '举报群众', opponent: '涉事村/社区干部', act: '查账目与责任' },
    united: { town: ['民营企业主座谈诉求', '民族村道路修缮排序', '宗教活动场所安全整改', '新阶层人士联谊安排'],
      street: ['商圈民营商户诉求', '民族居民服务站点安排', '宗教活动场所安全整改', '新阶层人士联谊安排'],
      actor: '民营企业主与代表人士', opponent: '拖欠账款单位', act: '协调诉求与政策兑现' },
    pub: { town: ['集镇治安巡逻排班', '村级矛盾纠纷调解', '反诈宣传入户安排', '重点人员走访责任'],
      street: ['商圈治安巡逻排班', '小区矛盾纠纷调解', '反诈宣传入户安排', '重点人员走访责任'],
      actor: '辖区居民', opponent: '纠纷双方', act: '定巡逻与调解责任' },
    polaff: { town: ['信访积案包案化解', '村级网格矛盾排查', '执法队与村干部配合', '重点群体稳控责任'],
      street: ['信访积案包案化解', '社区网格矛盾排查', '联合执法配合安排', '重点群体稳控责任'],
      actor: '信访群众', opponent: '推诿的责任单位', act: '定包案与化解时限' },
    justice: { town: ['村级调解协议履行', '法律援助入户名额', '社区矫正对象走访', '村规民约合法性把关'],
      street: ['小区调解协议履行', '法律援助入户名额', '社区矫正对象走访', '居民公约合法性把关'],
      actor: '纠纷当事人', opponent: '拒绝履行的另一方', act: '核协议与救济渠道' },
    agri: { town: ['粮食补贴名单复核', '高标准农田管护责任', '宅基地审批排序', '村集体资产发包'],
      street: ['城郊菜地补贴复核', '集体资产发包', '农贸市场摊位排序', '城郊耕地保护巡查'],
      actor: '种粮农户与村集体', opponent: '争地农户', act: '核名单与发包程序' },
    water: { town: ['河道清淤段落排序', '灌溉水费收缴', '防汛物资村级储备', '饮水工程管护责任'],
      street: ['内河清淤段落排序', '防汛物资社区储备', '供水管网抢修协调', '低洼小区排水安排'],
      actor: '沿河村民/居民', opponent: '争先清淤的村/社区', act: '排段落与出资责任' },
    dev: { town: ['集镇项目立项排序', '扶贫车间订单续约', '小商户扶持政策兑现', '镇域产业项目选址'],
      street: ['商圈改造项目排序', '小商户扶持政策兑现', '辖区企业服务清单', '菜市场升级选址'],
      actor: '入驻企业与商户', opponent: '争项目村/社区', act: '排项目与兑现条件' },
    housing: { town: ['集镇危房排查排序', '村道与路灯维修排序', '自建房安全鉴定', '集镇市场改造分摊'],
      street: ['老旧小区改造排序', '加装电梯出资协调', '物业撤场接管安排', '消防通道堵塞整治'],
      actor: '住户与商户', opponent: '物业与施工方', act: '排改造顺序与出资' },
    mca: { town: ['低保复核清退名单', '敬老院床位排序', '退役军人优抚走访', '困境儿童结对帮扶'],
      street: ['救助初审复核名单', '独居老人结对帮扶', '退役军人优抚走访', '社区养老助餐排序'],
      actor: '困难群众与退役军人', opponent: '关系户与经办干部', act: '核名单与帮扶责任' },
    edu: { town: ['村小撤并与校车路线', '留守儿童托管安排', '幼儿园学位排序', '校园周边秩序整治'],
      street: ['社区幼儿园学位排序', '托管机构秩序整治', '校园周边占道整治', '青少年活动场地安排'],
      actor: '家长与学生', opponent: '争学位家庭', act: '排学位与接送责任' },
    health: { town: ['村卫生室药品储备', '慢病随访名单复核', '医保报销入户宣传', '敬老院防疫安排'],
      street: ['社区卫生站药品储备', '慢病随访名单复核', '医保报销入户宣传', '养老助餐点防疫安排'],
      actor: '慢病患者与老人', opponent: '缺药卫生室/站', act: '核名单与药品调配' },
    mem: { town: ['小作坊消防隐患整改', '森林防火巡查排班', '秸秆禁烧巡查责任', '防汛应急物资储备'],
      street: ['九小场所消防隐患整改', '老旧小区消防通道整治', '防汛应急物资储备', '燃气隐患入户排查'],
      actor: '作坊业主与居民', opponent: '拒整改业主', act: '定整改时限与停产边界' },
    transport: { town: ['村道硬化排序', '危桥限行与维修', '客运班线停靠安排', '集镇停车秩序'],
      street: ['小区周边停车秩序', '公交站点迁移协调', '商圈货运装卸时段', '背街小巷通行整治'],
      actor: '出行村民/居民', opponent: '争路村/商户', act: '排维修顺序与通行规则' },
    hrss: { town: ['公益性岗位名单排序', '脱贫户就业对接', '欠薪线索入户核实', '养老保险参保动员'],
      street: ['公益性岗位名单排序', '失业人员就业对接', '欠薪线索入户核实', '养老保险参保动员'],
      actor: '就业困难人员', opponent: '拖欠工资企业', act: '核名单与对接岗位' },
    office: { town: ['镇委会议议题排期', '村级督查清单合并', '文件流转与值班安排', '考核材料口径统一'],
      street: ['工委会议议题排期', '社区督查清单合并', '文件流转与值班安排', '考核材料口径统一'],
      actor: '各办公室与村/社区', opponent: '重复报送的条线', act: '排议程并合并清单' },
    npc: { town: ['代表建议办理排序', '民代会监督议题选择', '代表联络站活动安排', '村级事务公开督查'],
      street: ['代表建议办理排序', '辖区监督议题选择', '代表联络站活动安排', '社区事务公开督查'],
      actor: '人大代表与居民', opponent: '办理拖延单位', act: '排办理顺序与督查节点' },
    fin: { town: ['村级运转经费分配', '镇财政保运转排序', '惠农补贴拨付复核', '村级债务化解排序'],
      street: ['社区运转经费分配', '街道经费保运转排序', '惠民补贴拨付复核', '商圈管理经费分担'],
      actor: '村/社区书记', opponent: '争经费单位', act: '核账目与拨付顺序' },
    govOffice: { town: ['镇政府督办清单合并', '热线工单分派复核', '会议决定落实跟踪', '政务公开栏目更新'],
      street: ['街道督办清单合并', '热线工单分派复核', '会议决定落实跟踪', '政务公开栏目更新'],
      actor: '反映问题群众', opponent: '推诿办理单位', act: '分派工单并跟踪落实' }
  };
  I.GRASSROOTS_FORMS = [
    { kind: 'roster', tail: '名单公示后有人举报关系户，县里下月抽查。',
      robust: '逐户复核名单并公示，举报线索一并核清', aggressive: '先停争议名单，申诉后再恢复',
      harmonious: '先保无争议部分，争议户限期补证', delay: '名单先维持，等抽查来了再说' },
    { kind: 'funding', tail: '钱只够办一半，各村/社区都来争排序。',
      robust: '按受益人数与风险排序，先办最急一半', aggressive: '集中资金保一个点，其余明年再说',
      harmonious: '各点分摊先行，缺口报县里争取', delay: '等县里拨款到账再排' },
    { kind: 'complaint', tail: '群众联名反映两次，再拖要去县里上访。',
      robust: '到现场核清诉求，当场定责任与时限', aggressive: '通报责任单位，限期整改并问责',
      harmonious: '先解决无争议诉求，争议部分协商', delay: '先登记安抚，等风向过了再办' },
    { kind: 'deadline', tail: '县里考核节点在月底，材料与现场对不上。',
      robust: '按现场实数上报，缺口写清整改时限', aggressive: '连夜补齐材料，责任人现场督办',
      harmonious: '先报已完成部分，剩余申请延期', delay: '按材料口径上报，现场以后再补' },
    { kind: 'dispute', tail: '双方各执一词，村/社区干部怕得罪人不敢定。',
      robust: '把双方叫到一起核证据，当场定调解方案', aggressive: '按规定直接裁定，不服走救济渠道',
      harmonious: '先分开谈，再定分期履行方案', delay: '让双方冷静冷静，下月再调' },
    { kind: 'staffing', tail: '经办人手不够，活压到一个人头上已两周。',
      robust: '临时抽人补位，先保最急环节不断档', aggressive: '砍掉非急事项，人手全压这一件',
      harmonious: '村/社区干部轮班协助，分段推进', delay: '按现有节奏慢慢办，逾期再解释' }
  ];
  I.GRASSROOTS_FORMS.push(
    { kind: 'inspection', tail: '县里下月来督查，记录与现场对不上。',
      robust: '逐项自查整改，问题清单先报镇里/街道', aggressive: '连夜补齐记录，责任人现场督办',
      harmonious: '先销无争议问题，争议项写明时限', delay: '等督查组提了再整改' },
    { kind: 'budget-cut', tail: '经费要压减两成，村/社区都说砍了就停摆。',
      robust: '保刚性砍低效，压减清单公示排序', aggressive: '一分不砍，缺口报县里追加',
      harmonious: '先砍一半，余下用结余过渡', delay: '经费先冻结，等拨款到账' },
    { kind: 'personnel', tail: '经办人要调整，换人怕断档，不换怕积弊。',
      robust: '交接清单定清再换人，节点不断档', aggressive: '力保现任干完，责任我担',
      harmonious: '先派副职主持，考察后再定', delay: '暂不表态，等组织方案' },
    { kind: 'emergency', tail: '突发舆情，群众联名反映，拖久了要升级。',
      robust: '到现场核清诉求，当场定责任与时限', aggressive: '先查造谣源头，再回应诉求',
      harmonious: '先办最集中诉求，余下逐件答复', delay: '先不回应，等热度过去' });
  I.dualOpenCounts = function dualOpenCounts(core, profile) {
    var counts = { line: 0, team: 0, cross: 0 };
    I.openMatters(core).forEach(function (m) {
      /* 任职切换后旧座位未结事项不占新座位配比，否则首月装不满箱。 */
      if (m.seatProfileId && m.seatProfileId !== profile.id) return;
      counts[MC.identityClassOf(core, m)] += 1;
    });
    return counts;
  }
  MC.dualOpenCounts = I.dualOpenCounts;
  I.dualMatterOptions = function dualMatterOptions(object, robust, aggressive, harmonious, delay, memberRole, allyRole) {
    return I.teamOptions('member', { object: object, robust: robust, aggressive: aggressive,
      harmonious: harmonious, delay: delay,
      robustTeam: memberRole ? [{ role: memberRole, delta: 2 }] : [],
      aggressiveTeam: memberRole ? [{ role: memberRole, delta: -3 }] : [],
      harmoniousTeam: memberRole ? [{ role: memberRole, delta: 3 }] : [],
      delayTeam: memberRole ? [{ role: memberRole, delta: -2 }] : [] });
  }
  I.createGrassrootsLineMatter = function createGrassrootsLineMatter(core, profile, dual, seq) {
    var month = Math.max(1, core.month || 1);
    /* 基层条线按生涯已用账选线/对象/形态/落点组合，平调换镇街
     * 不把同一组合原样再出一遍；画像积压高时投诉/积压形态加权。 */
    var ppGrass = MC.placeProfileFor(profile, null, core && core.seed);
    var line = I.pickCareer(core, dual.lines, function (l) {
      return { kind: 'grass-line:' + l, topic: 'grass-line|' + l }; }, { record: true, placeSeed: ppGrass.place }) || dual.primaryLine;
    var spec = I.GRASSROOTS_LINE_OBJECTS[line] || I.GRASSROOTS_LINE_OBJECTS.mca;
    var objects = spec[dual.teamKind] || spec.town;
    var object = I.pickCareer(core, objects, function (o) {
      return { kind: 'grass-object:' + line, topic: line + '|' + o }; }, { record: true, placeSeed: ppGrass.place });
    var form = I.pickCareer(core, I.GRASSROOTS_FORMS, function (f) {
      return { kind: 'grass-form:' + f.kind, topic: line + '|' + object + ':' + f.kind, form: f.kind };
    }, { record: true, placeSeed: ppGrass.place, affinityFn: function (f) {
      return I.placeAffinity(ppGrass, f.kind === 'complaint' ? 'petition' :
        f.kind === 'funding' ? 'fiscal' : f.kind); } });
    var places = MC.variantPlacesFor(core, profile);
    var place = I.pickCareer(core, places, function (pl) {
      return { kind: 'grass-place:' + dual.teamKind, topic: 'grass-place|' + pl + '|' + object }; }, { record: true });
    var seedId = 'dual-grass-' + dual.role + '-' + line + '-' + month + '-' + seq;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var localWord = dual.teamKind === 'town' ? '村' : '社区';
    var roster0 = MC.grassrootsCadresFor(core, profile);
    var cadre0 = roster0 ? roster0.cadres.filter(function (c) {
      return c.unit === place; })[0] || I.pickCadre(core, profile) : null;
    var actorText = spec.actor.replace(/村\/社区/g, localWord);
    var opponentText = spec.opponent.replace(/村\/社区/g, localWord);
    var tailText = form.tail.replace(/村\/社区/g, localWord);
    var matter = MC.createMatter(core, {
      seedId: seedId, title: object + '：' + place + '要定排序',
      body: (cadre0 ? cadre0.title + cadre0.name + '报来：' : '') +
        place + object + '卡在' + spec.act + '上，' + actorText + '等着答复，' +
        opponentText + '不认账。' + tailText +
        (cadre0 ? cadre0.name + '的诉求是' + cadre0.appeal + '，' + cadre0.trait + '。' : ''),
      source: 'dual-grassroots-line', identityClass: 'line', dualRole: dual.role,
      portfolioLine: line, kind: 'matter', weight: 2,
      urgency: 74 + Math.floor(I.hash(seedId) * 16), impact: 58 + Math.floor(I.hash(seedId + 'i') * 22),
      seatProfileId: profile.id,
      seat: { line: line, band: profile.band, kind: 'deputy', scope: profile.scope },
      seedLine: line, inboxSourceKind: 'dual-line', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'affected-group', name: actorText }, { role: 'counterparty', name: opponentText }]
        .concat(cadre0 ? [{ role: 'grassroots-cadre', name: cadre0.title + cadre0.name }] : []),
      grassroots: cadre0 ? { cadreId: cadre0.id, cadreName: cadre0.name,
        cadreTitle: cadre0.title, unit: cadre0.unit, form: 'line-matter',
        rosterKey: roster0.key } : null,
      context: { object: object, opponent: opponentText, resource: spec.act,
        sticking: tailText, deadlineText: '本月内', decisionObject: object + '怎么定', form: form.kind },
      complication: place, place: ppGrass.place,
      options: I.dualMatterOptions(object, form.robust, form.aggressive, form.harmonious, form.delay)
    });
    /* 基层条线事务与本口长项目联动，否则项目只靠自动推进、条线账为零。 */
    MC.ensureGrassrootsLineProjects(core, profile, dual);
    var gpId = 'grassroots-' + dual.teamKind + '-' + dual.primaryLine + '-' + (seq % 2 + 1);
    var gpFx = { robust: { progress: 1, quality: 5, legitimacy: 3, support: 3, momentum: 4 },
      aggressive: { progress: 4, quality: -4, legitimacy: -5, support: -4, debt: 6, risk: 6, momentum: 5 },
      harmonious: { progress: 0, quality: 3, legitimacy: 2, support: 3, momentum: 2 },
      delay: { progress: -2, quality: -5, legitimacy: -4, support: -5, risk: 5, momentum: -8 } };
    (matter.options || []).forEach(function (o) {
      if (gpFx[o.strategy]) o.effects.project = Object.assign({ id: gpId }, gpFx[o.strategy]);
    });
    I.recordRepetition(core, matter);
    return matter;
  }
  MC.ensureGrassrootsLineProjects = function (core, profile, dual) {
    var line = dual.primaryLine;
    var spec = I.GRASSROOTS_LINE_OBJECTS[line] || I.GRASSROOTS_LINE_OBJECTS.mca;
    var objects = spec[dual.teamKind] || spec.town;
    var place = dual.teamKind === 'town' ? '临湖镇' : '临湖街道';
    return [0, 1].map(function (i) {
      var id = 'grassroots-' + dual.teamKind + '-' + line + '-' + (i + 1);
      var p = I.project(core, id);
      if (!p) {
        p = MC.newProject(id, place + objects[i % objects.length] + '提质', 18 - i * 2, line, dual.teamKind);
        Object.assign(p, { progress: 16 - i * 4, quality: 57 - i, legitimacy: 59 - i,
          support: 55 - i, risk: 15 + i, momentum: 58 - i * 3 });
        p.ownerName = dual.teamKind === 'town' ? '镇政府与各村' : '街道办事处与各社区';
        p.beneficiaries = spec.actor; p.responsibility = 0.42 - i * 0.04;
        p.nodeActions = ['按节点推进并公开排序口径', '收缩范围先保最急村/社区',
          '加码抢进度并接受反弹', '暂停等待县里口径'];
        p.evaluation = '基层受益反馈与县级考核核验'; p.redlines = ['虚报完成', '关系户优先', '瞒报风险'];
        p.verifiedMilestones = []; p.achievementAccount = 'line';
        p.verifiedProgress = p.progress || 0;
        p.postValueFactor = MC.postValueFactor(profile);
        p.postValueSignal = MC.postValueSignal(profile);
        core.projects.push(p);
      }
      return p;
    });
  };
  I.dualDomain = function dualDomain(core, profile, dual, seq) {
    var month = Math.max(1, core.month || 1);
    if (['town','street'].indexOf(dual.teamKind) >= 0) {
      var line0 = I.pickCareer(core, dual.lines, function (l) {
        return { kind: 'grass-line:' + l, topic: 'grass-line|' + l }; }, { record: true }) || dual.primaryLine;
      var spec0 = I.GRASSROOTS_LINE_OBJECTS[line0] || I.GRASSROOTS_LINE_OBJECTS.mca;
      var objects0 = spec0[dual.teamKind] || spec0.town;
      var object0 = I.pickCareer(core, objects0, function (o) {
        return { kind: 'grass-object:' + line0, topic: line0 + '|' + o }; }, { record: true });
      return { line: line0, object: object0,
        actor: spec0.actor, opponent: spec0.opponent, resource: spec0.act,
        sticking: spec0.act + '与班子决定衔接', robust: '按' + spec0.act + '拿方案上会，责任写清' };
    }
    /* 移交口不再靠交叉事项承载（段A第6项）：移交口事务由条线
     * 种子在 line 供给里真实承载，交叉只由真实升级触发为主。 */
    var line = I.pickCareer(core, dual.lines, function (l) {
      return { kind: 'dual-line:' + l, topic: 'dual-line|' + l }; }, { record: true }) || dual.primaryLine;
    var lp = MC.LINE_PROFILES && MC.LINE_PROFILES[line];
    var domains = lp && lp.domains && lp.domains.length ? lp.domains : [{ object: dual.portfolio,
      actor: '服务对象', opponent: '承办单位', resource: dual.portfolio, sticking: '责任边界',
      robust: '拿分期方案，责任边界写清' }];
    var d = I.pickCareer(core, domains, function (dm) {
      return { kind: 'dual-domain:' + line, topic: line + '|' + dm.object }; }, { record: true });
    return { line: line, object: d.object, actor: d.actor, opponent: d.opponent,
      resource: d.resource, sticking: d.sticking, robust: d.robust };
  }
  /* ===== [MC-12] 交叉/升级真实化 ===== */
  /* ---- 交叉/升级真实化（段A第1项）----
   * 双重身份交叉事项与主官升级事项不再纯池生成：由条线事项的
   * 处理结果（处置回报部分办成/失控、亲自拖延、强推反弹、授权
   * 缓议）、积压（未入箱延期、逾期升级）与风险（高影响定案后
   * 资源争夺）触发真实升级——上会、书记/县长施压、资源被抢、
   * 班子决定落回执行。正文带原事项引用（标题/月份/处理方式），
   * 创建与办结都入账并回写原事项历史；池生成只作兜底（首月无
   * 历史、队列与扫描都无候选时）。 */
  I.ESCALATION_TRIGGER_LABELS = {
    'return-partial': '交办只办成一半', 'return-bad': '交办处置失控',
    'deferred': '暂缓后矛盾升级', 'delayed-decision': '亲自定案时选择延期',
    'aggressive-backlash': '强力推进后反弹', 'resource-contest': '定案后资源被争夺',
    'meeting-deferred': '上会缓议未过', 'backlog': '积压未入箱', 'overdue': '逾期升级',
    'risk': '高风险事项未闭环'
  };
  I.escalationEligible = function escalationEligible(m) {
    if (!m || m.kind === 'project' || m.source === 'routine-briefing') return false;
    if (m.meeting && m.meeting.topic) return false;
    if (m.handover) return false;
    if (m.nonLine && m.nonLine.category === 'temptation') return false;
    if (m.escalation && m.escalation.originMatterId) return false;
    /* 会议督办/处置回报是真实处理链的一环，可作升级源（中央主官
     * 没有条线事项，靠督办回报升级）；班子池与交叉池事项不是。 */
    if (m.source === 'team-followup' || MC.isReturnMatter(m)) return true;
    if (m.identityClass === 'cross' || m.identityClass === 'team') return false;
    /* 高配属地事项（identity=line）是真实升级源；班子池事项不是。 */
    if (/^team-/.test(m.source || '') && m.identityClass !== 'line') return false;
    return true;
  }
  I.handlingLabelOf = function handlingLabelOf(m) {
    if (m.handling && m.handling.label) return m.handling.label;
    if (m.choice && m.choice.label) return m.choice.label;
    if (m.handling && m.handling.action === 'personal') return '亲自定案';
    if (m.handling && MC.DISPOSITIONS[m.handling.action])
      return MC.DISPOSITIONS[m.handling.action].label;
    return '作出安排';
  }
  /* 事项属地：place 字段优先；项目节点等事项 place 为空时从
   * seatProfileId 的 -place- 后缀还原（平调后旧属地升级靠它拦截）。 */
  I.matterPlaceOf = function matterPlaceOf(m) {
    if (!m) return null;
    if (m.place) return m.place;
    var hit = /-place-(.+)$/.exec(m.seatProfileId || '');
    return hit ? hit[1] : null;
  }
  MC.queueEscalation = function (core, origin, trigger, detail, dueIn) {
    if (!origin || !I.escalationEligible(origin)) return null;
    /* 升级队列绑原座位：旧座位件不得在新座位排升级（积压
     * 扫描在清退前跑、处置回报跨座位到期都曾绕过）。 */
    if (origin.seatProfileId && core.seatProfileId &&
        origin.seatProfileId !== core.seatProfileId &&
        origin.channel !== 'handover') return null;
    core.escalationQueue = core.escalationQueue || [];
    var month = Math.max(1, core.month || 1);
    var dup = core.escalationQueue.some(function (e) {
      return e.originMatterId === origin.id && !e.consumedMonth && e.dueMonth >= month - 1;
    });
    if (dup) return null;
    if (origin.lastEscalationMonth && month - origin.lastEscalationMonth < 6) return null;
    core.escalationSeq = (core.escalationSeq || 0) + 1;
    var ctx = I.matterContext(origin);
    var originTitle = origin.originalTitle || origin.title;
    if (!originTitle || originTitle === '未命名事项')
      originTitle = (ctx.object && ctx.object !== '这件事' ? ctx.object : '分管口事项') + '处置';
    var entry = { id: 'esc-' + core.escalationSeq, originMatterId: origin.id,
      originSeatProfileId: origin.seatProfileId || core.seatProfileId || null,
      originPlace: I.matterPlaceOf(origin),
      originTitle: originTitle,
      originObject: ctx.object, originLine: origin.seedLine || origin.portfolioLine || null,
      originResource: ctx.resource, originOpponent: ctx.opponent,
      trigger: trigger, detail: detail || I.ESCALATION_TRIGGER_LABELS[trigger] || trigger,
      handlingLabel: I.handlingLabelOf(origin),
      handlingMonth: origin.handledMonth || (origin.choice && origin.choice.month) || month,
      createdMonth: month, dueMonth: month + (dueIn == null ? 1 : dueIn),
      consumedMonth: null };
    core.escalationQueue.push(entry);
    if (core.escalationQueue.length > 80)
      core.escalationQueue = core.escalationQueue.filter(function (e) {
        return !e.consumedMonth && e.dueMonth >= month - 6; });
    return entry;
  };
  I.escalationCandidateScan = function escalationCandidateScan(core, profile, lines) {
    /* 队列为空时的真实扫描：从近四个月亲自/交办处理过、带风险
     * 信号的条线事项里挑升级源，仍是真实事项引用，不是池生成。 */
    var month = Math.max(1, core.month || 1);
    var best = null, bestScore = -Infinity;
    core.matters.forEach(function (m) {
      if (!I.escalationEligible(m)) return;
      if (m.seatProfileId && m.seatProfileId !== profile.id &&
          m.channel !== 'handover') return;
      if (profile.place && I.matterPlaceOf(m) && I.matterPlaceOf(m) !== profile.place) return;
      if (lines && lines.length && m.seedLine && lines.indexOf(m.seedLine) < 0 &&
          lines.indexOf(m.portfolioLine) < 0) return;
      if (m.lastEscalationMonth && month - m.lastEscalationMonth < 12) return;
      var handled = m.handledMonth || (m.choice && m.choice.month) || 0;
      if (!handled || handled < month - 4 || handled >= month) return;
      var trigger = null, score = 0;
      if ((m.returnHistory || []).length) {
        var last = m.returnHistory[m.returnHistory.length - 1];
        trigger = /out-of-control|dragged-bigger|overreach|bounced/.test(last.outcome || '') ?
          'return-bad' : 'return-partial';
        score += 50;
      } else if (m.choice && m.choice.strategy === 'delay') { trigger = 'delayed-decision'; score += 45; }
      else if (m.choice && m.choice.strategy === 'aggressive' && m.impact >= 65) {
        trigger = 'aggressive-backlash'; score += 38;
      } else if (m.status === 'escalated' || (m.deferrals || 0) >= 2) {
        trigger = 'backlog'; score += 34 + (m.deferrals || 0) * 3;
      } else if (m.impact >= 78 && m.urgency >= 80) { trigger = 'risk'; score += 30; }
      else if (m.impact >= 75 && m.choice) { trigger = 'resource-contest'; score += 24; }
      if (!trigger) return;
      score += m.impact / 5 + m.urgency / 10 -
        I.careerPenalty(core, 'topic', I.matterTopicKey(m)) * 3 +
        I.hash((core.seed || 20261218) + '|esc-scan|' + m.id + '|' + month) * 4;
      if (score > bestScore) { bestScore = score; best = { matter: m, trigger: trigger }; }
    });
    if (!best) return null;
    return MC.queueEscalation(core, best.matter, best.trigger, null, 0);
  }
  I.takeEscalationEntry = function takeEscalationEntry(core, profile, lines) {
    var month = Math.max(1, core.month || 1);
    core.escalationQueue = core.escalationQueue || [];
    function usable(e) {
      if (e.consumedMonth || e.dueMonth > month || e.dueMonth < month - 6) return false;
      if (lines && lines.length && e.originLine && lines.indexOf(e.originLine) < 0) return false;
      var origin = MC.findMatter(core, e.originMatterId);
      /* 原座位校验：条目记 originSeatProfileId，旧档无此字段
       * 时从原事项座位章还原；座位对不上不消费、不进新箱。 */
      var originSeat = e.originSeatProfileId ||
        (origin && origin.seatProfileId) || null;
      if (originSeat && originSeat !== profile.id &&
          !(origin && origin.channel === 'handover')) return false;
      var originPlace = e.originPlace || I.matterPlaceOf(origin);
      if (profile.place && originPlace && originPlace !== profile.place)
        return false; /* 旧属地升级队列不带到新属地（旧档条目无 originPlace 时从 origin 还原） */
      if (origin && origin.lastEscalationMonth && month - origin.lastEscalationMonth < 12 &&
          e.createdMonth <= origin.lastEscalationMonth) return false;
      return true;
    }
    var entry = core.escalationQueue.filter(usable)
      .sort(function (a, b2) { return a.dueMonth - b2.dueMonth || a.createdMonth - b2.createdMonth; })[0];
    if (!entry) entry = I.escalationCandidateScan(core, profile, lines);
    if (!entry || !usable(entry)) return null;
    entry.consumedMonth = month;
    return entry;
  }
  /* 真实升级事项生成：identityClass=cross（双重身份）或 team（主官）。
   * 无候选返回 null，调用方走池兜底。 */
  I.createRealEscalationMatter = function createRealEscalationMatter(core, profile, opts) {
    opts = opts || {};
    var month = Math.max(1, core.month || 1);
    var dual = opts.dual || null;
    var lines = dual ? dual.lines : null;
    var entry = I.takeEscalationEntry(core, profile, lines);
    if (!entry) return null;
    var origin = MC.findMatter(core, entry.originMatterId);
    var team = MC.ensureTeam(core, profile);
    var role = dual ? dual.role : MC.playerTeamRole(profile);
    var govRole = dual ? (['exec','viceStanding','policeVice','viceAgri','viceSocial','viceUrban','govOffice','govDeputySec','vp1','vp2','vp3','vp4','govSecGen'].indexOf(dual.role) >= 0 ||
      (dual.teamKind === 'central' && dual.role === 'police')) :
      ['head','exec','viceSocial','premier'].indexOf(role) >= 0;
    var chairRole = (dual && dual.teamKind === 'central') || (!dual && I.teamKind(profile) === 'central') ?
      (govRole ? 'premier' : 'chairman') : govRole ? 'head' : 'secretary';
    if (!dual && (role === 'secretary' || role === 'chairman')) chairRole = role === 'chairman' ? 'premier' : 'head';
    if (!dual && (role === 'head' || role === 'premier')) chairRole = role === 'premier' ? 'chairman' : 'secretary';
    var chair = team ? I.teamMember(core, chairRole) : null;
    var others = team ? team.members.filter(function (m) {
      return !m.isPlayer && m.role !== chairRole && m.role !== role; }) : [];
    var member = others.length ? I.pickCareer(core, others, function (m) {
      return { kind: 'esc-member:' + m.role, topic: 'esc-member|' + m.role };
    }, { record: true }) : chair;
    var meetingName = I.meetingNameFor(profile, govRole ? 'gov' :
      I.teamKind(profile) === 'central' ? 'bureau' : 'party');
    var obj = entry.originObject || '这件事';
    var shortObj = I.shortNounText(obj, 14);
    var ref = '《' + entry.originTitle + '》第' + entry.handlingMonth + '月你' +
      entry.handlingLabel + '，' + entry.detail + '。';
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    var identityClass = opts.identityClass || (dual ? 'cross' : 'team');
    /* 形态按触发类型选，生涯账防同一形态连月复演。 */
    var formPool = identityClass === 'cross' ?
      ['meeting', 'pressure', 'resource-grab', 'decision-landing'] :
      ['dept-escalation', 'counterpart-pressure', 'meeting', 'resource-cut'];
    var preferred = {
      'return-bad': identityClass === 'cross' ? 'pressure' : 'dept-escalation',
      'return-partial': identityClass === 'cross' ? 'decision-landing' : 'dept-escalation',
      'deferred': identityClass === 'cross' ? 'pressure' : 'counterpart-pressure',
      'delayed-decision': identityClass === 'cross' ? 'pressure' : 'counterpart-pressure',
      'aggressive-backlash': identityClass === 'cross' ? 'resource-grab' : 'resource-cut',
      'resource-contest': identityClass === 'cross' ? 'resource-grab' : 'resource-cut',
      'meeting-deferred': 'meeting', 'backlog': 'meeting',
      'overdue': identityClass === 'cross' ? 'pressure' : 'dept-escalation',
      'risk': 'meeting'
    }[entry.trigger] || formPool[0];
    var form = I.pickCareer(core, formPool, function (f) {
      return { kind: 'real-escalation-form:' + f, topic: 'esc-form|' + f };
    }, { record: true, affinityFn: function (f) { return f === preferred ? 3.5 : 0; } });
    if (profile.place && shortObj.indexOf(profile.place) !== 0)
      shortObj = shortObj.replace(/^[一-龥]{2,3}(县|市|省|镇|街道)/, '');
    var chairLabel = chair ? I.memberLabel(chair) : '主要领导';
    var memberName = member ? I.memberLabel(member) : '班子成员';
    var escalation = { originMatterId: entry.originMatterId, originTitle: entry.originTitle,
      originObject: obj, originLine: entry.originLine, trigger: entry.trigger,
      form: form, handlingLabel: entry.handlingLabel, handlingMonth: entry.handlingMonth,
      detail: entry.detail, queueId: entry.id, escalatedMonth: month };
    var matter = null;
    if (form === 'meeting') {
      matter = MC.createTeamMeetingMatter(core, profile, {
        key: 'real-esc-' + entry.id, domain: 'project',
        meeting: govRole ? 'gov' : I.teamKind(profile) === 'central' ? 'bureau' : 'party',
        title: shortObj + '升级上会定夺', risk: 66, identityClass: identityClass,
        portfolioLine: entry.originLine, proposerRole: dual ? dual.role : role,
        body: ref + '承办单位和' + entry.originOpponent + '都等' + meetingName +
          '定口径，' + memberName + '担心动了他的分管盘子，' + chairLabel + '等你先拿意见。' });
      if (matter) {
        matter.escalation = escalation;
        matter.source = identityClass === 'cross' ? 'team-cross-meeting' : 'team-meeting';
        matter.inboxSourceKind = identityClass === 'cross' ? 'team-cross' : 'team-meeting';
      }
    } else {
      var forms = {
        'pressure': {
          title: (chair ? chair.title : '主要领导') + '施压：' + shortObj + '要交账',
          body: ref + chairLabel + '在会上点名这件事：进度和结果都要交账，' +
            entry.originOpponent + '反映的问题还没解决。期限本月内。',
          robust: '报实数与补救节点，会后逐项销账并公开进度',
          aggressive: '当场承诺提前办结，回去压承办单位加码',
          harmonious: '说明卡点，争取调整节点并先办急难部分',
          delay: '先表态重视，具体方案下月再报' },
        'resource-grab': {
          title: memberName + '要切走' + shortObj + '的资源',
          body: ref + memberName + '来谈：他的分管口要借' + entry.originResource +
            '先办急事，' + entry.originResource + '就这么多，让了这件事考核要掉。期限本月内。',
          robust: '按受益与风险算账，能让的让、不能让的书面说清',
          aggressive: '一口回绝，' + shortObj + '的资源不让',
          harmonious: '各让一半，先保两边最急部分',
          delay: '先拖一拖，等' + chairLabel + '定调' },
        'decision-landing': {
          title: '班子决定落回执行：' + shortObj,
          body: ref + meetingName + '刚定下方向，执行落回你分管口。' +
            entry.originOpponent + '说条件不够，' + memberName + '等着看你怎么接。期限本月内。',
          robust: '拆成节点逐项落实，缺口书面报' + (chair ? chair.title : '主要领导'),
          aggressive: '压' + entry.originOpponent + '限期全量落实，逾期问责',
          harmonious: '先落实' + shortObj + '无争议部分，争议部分专题协调',
          delay: '等' + shortObj + '配套条件齐了再启动执行' },
        'dept-escalation': {
          title: '部门请示升级：' + shortObj + '卡在你这里',
          body: ref + '承办部门请示超权限事项，' + entry.originOpponent +
            '不松口，' + memberName + '协调不动，请你拍板。期限本月内。',
          robust: '当面定' + shortObj + '牵头与逾期责任，写入会议纪要',
          aggressive: '通报推诿单位，' + shortObj + '换牵头部门限期办结',
          harmonious: '各担一段先动起来，' + shortObj + '争议部分再议',
          delay: '让部门再协调一轮，' + shortObj + '下月再报' },
        'counterpart-pressure': {
          title: chairLabel + '追问：' + shortObj + '拖到何时',
          body: ref + chairLabel + '私下追问这件事的下文：再拖下去' +
            entry.originOpponent + '要把问题扩大，班子面上也不好看。期限本月内。',
          robust: '把时间表和责任人报清，按节点向班子交账',
          aggressive: '承诺本月办结，逾期自己担责',
          harmonious: '请' + (chair ? chair.title : '主要领导') + '出面协调，先解最急卡点',
          delay: '先稳住各方，等风向明朗再定' },
        'resource-cut': {
          title: '盘子被切：' + shortObj + '的资源有人来争',
          body: ref + memberName + '主张把' + entry.originResource +
            '先切给他的分管口，理由是那边考核更急。切了，这件事就要停摆。期限本月内。',
          robust: '按刚性与受益排序定盘子，落选的书面排明年',
          aggressive: '盘子不切，' + shortObj + '优先保到底',
          harmonious: '切一部分保急难，余下分期兑现',
          delay: '盘子先冻结，下月再议分配' }
      };
      var f = forms[form] || forms[formPool[0]];
      var clause = I.placeClause(pp, 'escalation:' + entry.trigger, I.careerCount(core, 'kind', 'real-escalation:' + entry.trigger));
      matter = MC.createMatter(core, {
        seedId: 'real-esc-' + entry.id + '-' + form,
        title: f.title, body: f.body + (clause ? clause.text + '。' : ''),
        source: identityClass === 'cross' ? 'team-cross' : 'team-escalation',
        identityClass: identityClass, dualRole: role,
        portfolioLine: entry.originLine, kind: 'matter', weight: 2,
        urgency: 82 + Math.floor(I.hash(entry.id) * 10),
        impact: origin ? I.clamp(origin.impact + 4, 50, 96) : 72,
        seatProfileId: profile.id,
        seat: { line: entry.originLine || profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
        seedLine: entry.originLine || profile.line,
        inboxSourceKind: identityClass === 'cross' ? 'team-cross' : 'team-escalation',
        attentionCost: 1, resources: { attention: 1 }, deadlineMonth: month + 2,
        actors: [{ role: 'team-member', name: memberName }, { role: 'team-member', name: chairLabel }],
        context: { object: obj, opponent: entry.originOpponent,
          returnDecision: { meeting: 'direction', pressure: 'accountability',
            'resource-grab': 'resource', 'decision-landing': 'acceptance',
            'dept-escalation': 'accountability',
            'counterpart-pressure': 'personnel',
            'resource-cut': 'resource' }[form] || 'direction', resource: entry.originResource,
          sticking: entry.detail, deadlineText: '本月内', decisionObject: obj + '怎么定' },
        team: { kind: 'escalation', memberRole: member ? member.role : chairRole, allyRole: chairRole },
        escalation: escalation, complication: clause ? clause.axis : null,
        options: I.dualMatterOptions(obj, f.robust, f.aggressive, f.harmonious, f.delay,
          member ? member.role : null, chairRole)
      });
    }
    if (!matter) return null;
    matter.escalation = escalation;
    I.applyPlaceEffects(matter, pp);
    /* 后果链入账：升级本身记风险/班子账，并回写原事项历史；
     * 办结后由 escalation-close 后果再入一笔并留结果日志。 */
    MC.applyLedger(core, { matterId: matter.id, source: 'escalation-chain',
      reason: '《' + entry.originTitle + '》升级为' +
        (identityClass === 'cross' ? '交叉事项' : '主官升级事项') + '：' + entry.detail,
      effects: { risk: 0.4, team: -0.2 },
      riskEntry: entry.originTitle + '处理结果触发升级' });
    if (origin) {
      origin.lastEscalationMonth = month;
      origin.history.push({ month: month, from: origin.status, to: origin.status,
        reason: '处理结果触发真实升级：' + entry.detail + '，生成事项《' + matter.title + '》' });
    }
    I.recordRepetition(core, matter);
    return matter;
  }
  MC.createRealEscalationMatter = I.createRealEscalationMatter;
  I.createCrossMatter = function createCrossMatter(core, profile, dual, seq) {
    /* 真实升级优先：条线事项处理结果/积压/风险触发交叉事项，
     * 池生成只作兜底（首月无历史或无候选时）。 */
    var realCross = I.createRealEscalationMatter(core, profile,
      { dual: dual, identityClass: 'cross', seq: seq });
    if (realCross) return realCross;
    var month = Math.max(1, core.month || 1);
    var team = MC.ensureTeam(core, profile);
    var d = I.dualDomain(core, profile, dual, seq);
    var formIdx = I.pickCareer(core, [0,1,2,3,4,5,6,7], function (i) {
      return { kind: 'cross-pool-form:' + i, topic: 'cross-pool|' + i + '|' + d.object };
    }, { record: true });
    var secretary = I.teamMember(core, 'secretary'), head = I.teamMember(core, 'head');
    var govRole = ['exec','viceStanding','policeVice','viceAgri','viceSocial','viceUrban','govOffice','govDeputySec','vp1','vp2','vp3','vp4','govSecGen'].indexOf(dual.role) >= 0 ||
      (dual.teamKind === 'central' && dual.role === 'police');
    var chairRole = dual.teamKind === 'central' ? (govRole ? 'premier' : 'chairman') :
      govRole ? 'head' : 'secretary';
    var chair = I.teamMember(core, chairRole) || secretary || head;
    var others = team.members.filter(function (m) { return !m.isPlayer && m.role !== chairRole; });
    var member = I.pickCareer(core, others, function (m) {
      return { kind: 'cross-member:' + m.role, topic: 'cross-member|' + m.role }; }, { record: true }) || chair;
    var meetingName = I.meetingNameFor(profile, govRole ? 'gov' : dual.teamKind === 'central' ? 'bureau' : 'party');
    if (formIdx === 0) {
      /* 条线事项上会：本人是提出人，票数要自己挣。 */
      return MC.createTeamMeetingMatter(core, profile, {
        key: 'dual-cross-' + dual.role + '-' + d.line + '-' + month,
        domain: dual.gov ? 'project' : 'reform',
        meeting: govRole ? 'gov' : dual.teamKind === 'central' ? 'bureau' : 'party',
        title: d.object + '方案上会', risk: 58, identityClass: 'cross', portfolioLine: d.line,
        proposerRole: dual.role,
        body: '你分管的' + d.object + '要上' + meetingName + '：' + d.sticking + '，' +
          I.memberLabel(member) + '担心动了他的分管盘子，' + I.memberLabel(chair) + '等你先拿意见。' });
    }
    var forms = [
      null,
      { title: '班子决定落到你分管口：' + d.object,
        body: meetingName + '刚定下' + d.object + '方向，执行落到你分管口。' + d.opponent +
          '说条件不够，' + I.memberLabel(member) + '等着看你怎么接，期限本月内。',
        robust: '拆成节点逐项落实，缺口书面报' + (chair ? chair.title : '主要领导'),
        aggressive: '压' + d.opponent + '限期全量落实，逾期问责',
        harmonious: '先落实无争议部分，争议部分专题协调',
        delay: '等配套条件齐了再启动执行' },
      { title: (chair ? chair.title : '主要领导') + '追问你分管口：' + d.object,
        body: I.memberLabel(chair) + '在会上点名' + d.object + '进度落后，' + d.actor +
          '反映的问题还没解决。会上表态容易，回去怎么交账是真问题。',
        robust: '当场报实数与补救节点，会后逐项销账',
        aggressive: '当场承诺提前完成，回去压承办单位',
        harmonious: '说明卡点，争取调整考核节点',
        delay: '先表态重视，具体方案下月再报' },
      { title: I.memberLabel(member) + '的诉求牵动你分管口',
        body: I.memberLabel(member) + '来谈' + d.object + '：他的分管口要你这边让资源，' +
          d.resource + '就这么多，让了你这边考核要掉。',
        robust: '按受益与风险算账，能让的让、不能让的说清',
        aggressive: '一口回绝，分管盘子不让',
        harmonious: '各让一半，先保两边最急部分',
        delay: '先拖一拖，等' + (chair ? chair.title : '主要领导') + '定调' },
      { title: '上级督查牵动你分管口：' + d.object,
        body: '上级督查组下月到，' + d.object + '的记录与现场对不上，' + d.actor +
          '反映的问题还没整改到位。' + I.memberLabel(chair) + '让你先自查交底，期限本月内。',
        robust: '逐项自查整改，问题清单先报' + (chair ? chair.title : '主要领导'),
        aggressive: '连夜补齐记录，责任人现场督办',
        harmonious: '先销无争议问题，争议项写明整改时限',
        delay: '等督查组提了再整改' },
      { title: '预算压减落到你分管口：' + d.object,
        body: '财政压减一般性支出，' + d.object + '的经费要砍两成，' + d.opponent +
          '说砍了就停摆。' + I.memberLabel(member) + '的分管口已经先砍了，期限本月内。',
        robust: '保刚性砍低效，压减清单公开排序',
        aggressive: '一分不砍，缺口请财政追加',
        harmonious: '先砍一半，余下用结余资金过渡',
        delay: '预算先冻结，等收入入库再说' },
      { title: '分管部门干部调整征求你的意见',
        body: I.memberLabel(chair) + '征求意见：你分管部门一把手要调整，' + d.object +
          '正到关键节点。换人怕断档，不换怕积弊，组织部门等你表态，期限本月内。',
        robust: '按实绩与节点表态，交接清单先定清',
        aggressive: '力保现任干完这一任，责任我担',
        harmonious: '先派副职主持，考察后再定',
        delay: '暂不表态，等组织部门方案' },
      { title: '突发情况牵动你分管口：' + d.object,
        body: d.object + '突发舆情，' + d.actor + '联名反映，' + d.opponent +
          '想先压下去。' + I.memberLabel(chair) + '让你先到现场，期限本月内。',
        robust: '到现场核清诉求，当场定责任与时限并公开',
        aggressive: '先查造谣源头，再回应诉求',
        harmonious: '先办最集中诉求，余下逐件答复',
        delay: '先不回应，等热度过去' }
    ];
    if (dual.govGroup) {
      /* 政务委员双重身份（wang 2026-12-19）：交叉事项体现
       * 政务院组委会成员的分管协调角色，不只是秘书长/部长
       * 本职——组委会决定落地、常务会交账、替总理协调
       * 部委分歧。政务委员是主身份（副国级来源），兼任的
       * 秘书长/部长本职正部级。 */
      forms[1].title = '政务院组委会决定落到你协调口：' + d.object;
      forms[1].body = '政务院常务会刚定下' + d.object + '方向，总理让你以政务委员身份牵头协调部委落地。' +
        d.opponent + '说条件不够，' + I.memberLabel(member) + '等着看组委会怎么统筹，期限本月内。';
      forms[1].robust = '以组委会成员身份召集部委定节点，缺口书面报总理';
      forms[2].title = '总理在常务会上追问协调进度：' + d.object;
      forms[2].body = I.memberLabel(chair) + '在政务院常务会上点名' + d.object +
        '协调进度落后，' + d.actor + '反映的问题还没解决。政务委员交账，协调不动部委是真问题。';
      forms[3].title = I.memberLabel(member) + '请你以政务委员身份协调';
      forms[3].body = I.memberLabel(member) + '来谈' + d.object +
        '：他的分管口与你协调的事项撞车，请你在政务院组委会里帮着定顺序。' +
        d.resource + '就这么多，让了你这边考核要掉。';
    }
    var f = forms[formIdx];
    var seedId = 'dual-cross-' + dual.role + '-' + formIdx + '-' + month + '-' + seq;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var matter = MC.createMatter(core, {
      seedId: seedId, title: f.title, body: f.body,
      source: 'team-cross', identityClass: 'cross', dualRole: dual.role, portfolioLine: d.line,
      kind: 'matter', weight: 2, urgency: 80 + Math.floor(I.hash(seedId) * 12),
      impact: 68 + Math.floor(I.hash(seedId + 'i') * 18), seatProfileId: profile.id,
      seat: { line: d.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: d.line, inboxSourceKind: 'team-cross', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'team-member', name: I.memberLabel(member) },
        { role: 'team-member', name: I.memberLabel(chair) }],
      context: { object: d.object, opponent: I.memberLabel(member), resource: d.resource,
        sticking: d.sticking, deadlineText: '本月内', decisionObject: d.object + '怎么定' },
      team: { kind: 'cross-' + ['meeting','landing','pressure','resource','inspection','budget','personnel','emergency'][formIdx],
        memberRole: member.role, allyRole: chairRole },
      options: I.dualMatterOptions(d.object, f.robust, f.aggressive, f.harmonious, f.delay, member.role, chairRole)
    });
    I.recordRepetition(core, matter);
    return matter;
  }
  I.createTeamDemandMatter = function createTeamDemandMatter(core, profile, dual, seq) {
    var month = Math.max(1, core.month || 1);
    var team = MC.ensureTeam(core, profile);
    var others = team.members.filter(function (m) { return !m.isPlayer; });
    var member = I.pickCareer(core, others, function (m) {
      return { kind: 'demand-member:' + m.role, topic: 'demand-member|' + m.role }; }, { record: true }) || others[0];
    var chairRole = dual.teamKind === 'central' ?
      (['vp1','vp2','vp3','vp4','police','govSecGen'].indexOf(dual.role) >= 0 ? 'premier' : 'chairman') :
      ['exec','viceStanding','policeVice','viceAgri','viceSocial','viceUrban','govOffice','govDeputySec'].indexOf(dual.role) >= 0 ? 'head' : 'secretary';
    var chair = I.teamMember(core, chairRole) || others[0];
    var forms = [
      { title: I.memberLabel(member) + '来谈分工配合',
        body: I.memberLabel(member) + '说上次会议决定里有两项要你配合，' + member.portfolio +
          '那边等着回话。配合要占你分管口的人手，不配合下次议题他不松口。',
        robust: '当场定配合清单与时限，互相留痕', aggressive: '回绝额外配合，各管各的盘子',
        harmonious: '先配合最急一项，其余排队', delay: '先答应下来，排期以后再说' },
      { title: (chair ? chair.title : '主要领导') + '交办：班子谈话',
        body: I.memberLabel(chair) + '交办你找' + I.memberLabel(member) + '谈一次：' +
          '最近会上意见对立传到下面，谈不拢下次议题更难过。',
        robust: '先听诉求再谈分工，谈完向' + (chair ? chair.title : '主要领导') + '回报',
        aggressive: '直接传达决定，要求服从大局', harmonious: '先约饭局缓和，再谈正事',
        delay: '等对方气消了再谈' },
      { title: '会议议题排期要你表态',
        body: '下次会议议题排了六个，' + I.memberLabel(member) + '的议题与你的议题撞期，' +
          '只能先上一个。让了，你分管口的节点要顺延一个月。',
        robust: '按风险与期限排序，谁急谁先上', aggressive: '坚持自己的议题先上',
        harmonious: '两个议题各缩一半同会上', delay: '都往后放，等材料更成熟' },
      { title: I.memberLabel(member) + '请你站台',
        body: I.memberLabel(member) + '下基层调研请你同行站台，' + member.portfolio +
          '的事要借你的分管口背书。去了要表态，不去显得班子不团结。',
        robust: '同行但只谈自己分管口，不替他背书', aggressive: '拒绝站台，各管各的',
        harmonious: '派副职同行，自己电话表态', delay: '先答应，临行再找理由推掉' },
      { title: '分管口预算排序要你先表态', object: '预算排序',
        body: '财政排明年预算，你分管口与' + I.memberLabel(member) + '分管口争同一个盘子，' +
          '只能先保一家。' + (chair ? chair.title : '主要领导') + '让你先拿排序意见，期限本月内。',
        robust: '按刚性与受益排序，落选的书面排明年', aggressive: '坚持分管口全额，缺口压其他口',
        harmonious: '两家各保急难一半，余下分期', delay: '预算先冻结，下月再议' },
      { title: '迎检分工：谁陪同谁汇报', object: '迎检分工',
        body: '上级检查组下月到，' + I.memberLabel(member) + '主张你陪同汇报分管口，' +
          '你自己的节点也撞期。陪了要担责，不陪显得不重视，期限本月内。',
        robust: '陪同但只报实数，问题清单提前交底', aggressive: '拒绝陪同，各管各的迎检',
        harmonious: '派副职陪同，自己参加座谈', delay: '等检查组名单定了再说' },
      { title: I.memberLabel(member) + '来谈干部推荐', object: '干部推荐',
        body: I.memberLabel(member) + '推荐他分管口的干部到你分管部门任职，' +
          '人选业务熟但刚被函询。答应要担责，拒绝伤班子关系，期限本月内。',
        robust: '先核函询结果，再按程序表态', aggressive: '直接回绝，分管部门用人自己定',
        harmonious: '先借调考察，合格再走程序', delay: '含糊答应，排期以后再说' },
      { title: '重点项目分工要重新划', object: '项目分工',
        body: '重点项目推进不力，' + (chair ? chair.title : '主要领导') + '要重新划牵头分工，' +
          I.memberLabel(member) + '想把最难一段划给你。接了要担节点，不接显得推诿，期限本月内。',
        robust: '按专业与资源划段，节点责任写清', aggressive: '拒绝接难段，原分工不变',
        harmonious: '先接急难一段，余下专题协调', delay: '分工先维持，下月再议' }
    ];
    forms.forEach(function (fm, i) {
      fm.object = fm.object || ['分工配合','班子谈话','议题排期','站台背书'][i] || '班子配合';
      fm.kind = fm.kind || ['cooperation','talk','agenda','stand','budget','inspection','personnel','project'][i] || 'member';
    });
    if (dual.standingContestLoser) {
      /* 常委席位考察落选（wang 2026-12-19 纠正语义）：你和下级书记
       * 同为候选人，书记晋升入常，你没成常委——从未入常，不是被
       * 去掉常委。分工不变，体验是谈话、风声、安抚与下次机会。 */
      var winnerTitle = dual.standingContest && dual.standingContest.winnerTitle ?
        dual.standingContest.winnerTitle : '高配书记';
      var orgTitle = dual.teamKind === 'province' ? '省委组织部部长' : '市委组织部部长';
      forms = [
        { title: '组织部来谈话：常委人选定了',
          body: orgTitle + '找你谈话：空缺的常委席位考察定了' + winnerTitle +
            '，晋升入常。组织上肯定你分管口的成绩，也把这次考察的短板摆在桌上。谈话记录要你签字。',
          robust: '表态服从组织决定，分管节点照常推进，请组织把短板说清',
          aggressive: '追问考察标准：分管成绩摆在这，凭什么选他不选我',
          harmonious: '先接受安排，私下请组织部把短板说透',
          delay: '含糊表态，谈话记录拖着不签' },
        { title: '考察风声传遍了班子',
          body: '考察组走后风声就传开了：都说这次常委席位是你和下级书记二选一，最后书记晋升入常。分管部门局长来汇报时明显在试探你的分量，期限本月内。',
          robust: '按原分工正常履职，节点一个不松，风声不回应',
          aggressive: '当场敲打试探的局长，立规矩',
          harmonious: '私下跟局长谈清分工，稳住队伍',
          delay: '风声的事先不提，等公布了再说' },
        { title: I.memberLabel(member) + '来探你的态度',
          body: I.memberLabel(member) + '私下问：这次常委考察你没上，心里没想法？下次常委会要议你分管的项目，他说可以替你说话。',
          robust: '谢过好意，项目方案走正常程序，意见书面报常委会',
          aggressive: '请他下次考察时替你说话，结成同盟',
          harmonious: '只谈项目本身，不谈个人进退',
          delay: '含糊过去，不表态' },
        { title: '分管项目要上常委会，你列席汇报',
          body: '你分管的重大项目要上常委会表决，你列席汇报，常委们表决。' + winnerTitle +
            '坐在常委席上，项目还涉及他的辖区，他表态的分量不轻。',
          robust: '汇报实数与风险，表决服从集体，执行节点公开',
          aggressive: '会前逐个找常委通气，先把票数凑够',
          harmonious: '请常务副职帮你把方案讲透',
          delay: '项目先撤下，等时机成熟再上会' },
        { title: '下次机会要不要主动争取',
          body: orgTitle + '谈话时留了话：下次班子调整还有机会，看分管口能不能出标志性成果。' +
            '你分管口今年有两个项目能冲一冲，但都要加码投入，期限本月内定。',
          robust: '选一个项目加码，节点和责任公开，冲给组织看',
          aggressive: '两个项目全加码，资源向分管口倾斜',
          harmonious: '稳住现有盘子，成果自然呈现',
          delay: '先观望，等下次考察风声明确再说' }
      ];
    }
    var f = I.pickCareer(core, forms, function (fm) {
      return { kind: 'demand-form:' + (fm.kind || fm.title), topic: 'demand|' + (fm.object || fm.title) };
    }, { record: true, placeSeed: MC.placeProfileFor(profile, null, core && core.seed).place });
    var seedId = 'dual-team-' + dual.role + '-' + month + '-' + seq;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var matter = MC.createMatter(core, {
      seedId: seedId, title: f.title, body: f.body,
      source: 'team-member', identityClass: 'team', dualRole: dual.role,
      kind: 'matter', weight: 2, urgency: 72 + Math.floor(I.hash(seedId) * 14),
      impact: 60 + Math.floor(I.hash(seedId + 'i') * 18), seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'team-member', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'team-member', name: I.memberLabel(member) }],
      context: { object: f.object || '班子配合', opponent: I.memberLabel(member), resource: '班子议程',
        sticking: '分工配合与议程排序', deadlineText: '本月内', decisionObject: '怎么配合' },
      team: { kind: 'member-' + (f.kind || 'member'), memberRole: member.role, allyRole: chairRole },
      options: I.dualMatterOptions(f.object || '班子配合', f.robust, f.aggressive, f.harmonious, f.delay, member.role, chairRole)
    });
    I.recordRepetition(core, matter);
    return matter;
  }
  /* 中央双重身份条线槽（2026-12-20 残留清理）：委员/副总理/
   * 政务委员的条线事项不再用部委运营种子填箱，决策对象升中央
   * 尺度——全国规则、省份排序、人事布局、改革授权、风险底线。
   * 对象按分管线取，形态按白名单六类轮换，生涯账防重复。 */
  I.CENTRAL_DUAL_LINE_OBJECTS = {
    org: ['省部级干部梯队布局', '选人用人全国规则', '编制职数全国总量与省份排序', '干部考核指标体系', '中央与地方干部交流布局', '基层组织建设全国标准'],
    prop: ['重大政策宣传全国口径', '意识形态阵地责任规则', '出版广播全国监管规则', '舆情处置全国分级标准', '宣传资源省份排序', '文化改革授权边界'],
    united: ['民族宗教工作全国部署', '民营经济政策全国口径', '新的社会阶层人士工作规则', '港澳台侨工作布局', '统战资源排序与授权', '宗教活动场所管理规则'],
    polaff: ['政法工作全国规则', '执法司法监督全国标准', '信访工作全国排序', '社会治安防控全国布局', '政法队伍人事布局', '重大涉稳风险底线'],
    office: ['中央文件制发规则', '中央会议议事规则', '中央决定督查全国清单', '中央机关运转排序', '保密与档案全国标准', '中央值班与应急报告规则'],
    superv: ['巡视工作全国布局', '纪检监察全国规则', '问责尺度全国统一', '监察对象覆盖排序', '廉政风险底线', '纪检监察干部人事布局'],
    npc: ['立法议程全国排序', '代表建议办理全国规则', '备案审查全国标准', '民大专委会工作布局', '选举工作全国规则', '监督工作全国清单'],
    gov: ['宏观调控工具排序', '中央预算盘子切分', '重大工程全国排序', '转移支付公式', '全国统一市场规则', '地方债务风险底线'],
    govOffice: ['政务院议事规则', '部委请示审批排序', '政务公开全国标准', '政府督查全国清单', '跨部门协调授权边界', '政务服务全国规则'],
    dev: ['国家重大战略排序', '产业政策全国规则', '重大项目审批排序', '能源保供全国调度', '价格调控风险底线', '区域协调省份排序'],
    fin: ['中央预算与转移支付盘子', '地方债务置换额度切分', '税制改革授权边界', '财政风险底线', '专项资金全国排序', '国库资金调度规则'],
    tech: ['科技创新全国布局', '重点产业链全国排序', '数据治理全国规则', '知识产权保护规则', '工业政策授权边界', '数字基础设施排序'],
    agri: ['粮食安全风险底线', '农业补贴全国规则', '高标准农田建设排序', '乡村振兴资金切分', '种业振兴全国布局', '农产品价格调控规则'],
    edu: ['教育公平全国规则', '高校布局与学位排序', '教材审定全国标准', '职业教育改革授权', '校园安全风险底线', '教师队伍人事布局'],
    health: ['医保养老全国统筹', '公共卫生风险底线', '医疗资源省份排序', '药品供应全国规则', '全民健康改革授权', '医务人员人事布局'],
    pub: ['社会治安防控全国布局', '执法办案全国规则', '警力资源省份排序', '重大安保风险底线', '公安队伍人事布局', '户籍与出入境全国规则'],
    mca: ['社会救助全国标准', '养老服务全国规则', '基层治理改革授权', '慈善事业监管规则', '退役军人安置排序', '社会组织登记全国规则'],
    justice: ['法治建设全国规则', '行政执法监督标准', '公共法律服务排序', '社区矫正全国规则', '律师行业监管规则', '法治政府考核体系'],
    hrss: ['就业政策全国规则', '社保基金风险底线', '人才政策全国布局', '劳动关系协调规则', '职业技能培训排序', '事业单位人事改革授权'],
    culture: ['文化产业全国布局', '文物保护全国规则', '旅游市场监管标准', '公共文化服务排序', '文化改革授权边界', '意识形态安全底线'],
    mem: ['安全生产全国督查', '应急管理全国规则', '灾害救助排序', '危化品安全风险底线', '消防救援全国布局', '应急物资储备规则'],
    housing: ['房地产调控全国规则', '保障性住房排序', '城市更新改革授权', '建筑安全风险底线', '公积金全国统筹规则', '城乡建设标准体系'],
    transport: ['综合交通全国布局', '重大交通工程排序', '运输安全风险底线', '物流成本全国规则', '交通资金省份切分', '新能源交通改革授权'],
    water: ['流域治理全国规则', '水资源调配排序', '防汛抗旱风险底线', '重大水利工程排序', '水生态补偿标准', '农村供水全国规则'],
    mee: ['生态环境全国规则', '污染防治攻坚排序', '碳排放全国布局', '生态补偿标准', '环境风险底线', '环保督察全国清单'],
    natres: ['国土空间规划全国规则', '耕地保护风险底线', '矿产资源全国布局', '土地指标省份排序', '生态修复改革授权', '不动产登记全国规则'],
    fsr: ['金融监管全国规则', '国资国企改革授权', '金融风险底线', '国有资本布局排序', '地方金融监管规则', '央企人事布局'],
    tax: ['税制改革授权边界', '税收征管全国规则', '减税降费排序', '税务稽查全国清单', '非税收入管理规则', '国际税收协调布局'],
    audit: ['审计监督全国清单', '审计整改责任规则', '重大政策跟踪审计排序', '审计结果运用规则', '经济责任审计标准', '审计队伍人事布局'],
    cyber: ['网络安全全国规则', '数据安全风险底线', '网络内容治理标准', '数字经济改革授权', '关键信息基础设施布局', '网信工作考核体系'],
    court: ['司法改革授权边界', '审判质效全国标准', '法院人事布局', '执行工作全国规则', '司法公开全国清单', '涉诉信访风险底线'],
    power: ['电力保供全国调度', '电网建设全国布局', '电价改革授权边界', '新能源消纳全国规则', '电力安全风险底线', '跨省输电排序'],
    data: ['数据要素全国规则', '统计制度改革授权', '数据安全风险底线', '数字政府全国布局', '数据共享排序', '统计数据质量标准'],
    policy: ['重大政策研究全国议题', '改革方案论证排序', '政策评估全国标准', '智库资源全国布局', '文件起草规则', '调研工作全国清单'],
    proc: ['检察改革授权边界', '法律监督全国规则', '公益诉讼全国布局', '检察人事布局', '批捕起诉质量标准', '涉检信访风险底线']
  };
  I.CENTRAL_DUAL_FORMS = [
    { kind: 'rules', cls: '定规则', title: '{obj}：全国规则怎么定',
      body: '{obj}各省份口径不一，部委与省份主官都在等中央定规则。规则定宽了下面各行其是，定窄了基层没法执行，本月必须拿出全国口径。',
      robust: '定全国统一规则并公开例外清单，省份按规则执行', aggressive: '一刀切收紧规则，例外一律不批', harmonious: '全国规则先定框架，省份细则报备后执行', delay: '规则先不定，等更多省份反馈' },
    { kind: 'order', cls: '定排序', title: '{obj}：省份排序与额度切分',
      body: '{obj}的盘子就这么大，各省份报上来的需求翻了一倍。排序公式不定，下面就停摆；切分不公，省份整改与推进动力一起没了。',
      robust: '按公式公开排序切分，困难省份保底线', aggressive: '按绩效排名切分，末位省份自己想办法', harmonious: '新老公式过渡一年，排序分步到位', delay: '沿用去年排序，明年再调公式' },
    { kind: 'layout', cls: '定人事布局', title: '{obj}：人事布局定盘',
      body: '{obj}涉及一批省部级岗位与梯队安排，几个省份和部委都在探口风。布局不定，人心浮动；定错了，后面几年都要还账。',
      robust: '按梯队与岗位匹配定布局，标准公开、程序走完', aggressive: '直接点将定人，不走梯队程序', harmonious: '先交流历练一轮，再定最终布局', delay: '布局先压着，等换届窗口再定' },
    { kind: 'auth', cls: '改革授权', title: '{obj}：改革授权边界划在哪',
      body: '{obj}的改革申请报上来，申请方要突破现行规则，守规则的部委说口子一开全国跟进。授权边界必须由中央划清。',
      robust: '授权清单与负面清单一并下发，核验后扩围', aggressive: '全面放开授权，省份自己担责', harmonious: '先授权无争议部分，争议项专题研究', delay: '授权先不批，等条件成熟再议' },
    { kind: 'bottomline', cls: '风险底线', title: '{obj}：风险底线划在哪',
      body: '{obj}的风险指标连续两个季度逼近警戒线，省份报送与群众感受对不上。底线不定，下面就敢把风险往后拖。',
      robust: '划定风险底线并挂牌督办，假整改当场核', aggressive: '底线一律从严，触线省份通报问责', harmonious: '底线分档管理，困难省份给整改期', delay: '先观察一个季度再定底线' },
    { kind: 'direction', cls: '定方向', title: '{obj}：方向定调与口径统一',
      body: '{obj}的方向之争传到省份层面，两种口径都有部委背书。中央不定调，下面就各取所需，政策效果互相抵消。',
      robust: '明确方向与口径，配套政策同步下发', aggressive: '强行统一口径，不同意见一律收回', harmonious: '方向先定，执行节奏允许省份错峰', delay: '含糊表态，等形势明朗再定调' }
  ];
  MC.ensureCentralDualLineSupply = function (core, profile, dual, deficit) {
    var created = [], month = Math.max(1, core.month || 1), guard = 0;
    while (created.length < deficit && guard < 12) {
      guard += 1;
      var line = I.pickCareer(core, dual.lines, function (l) {
        return { kind: 'cen-dual-line:' + l, topic: 'cen-dual-line|' + l };
      }, { record: true }) || dual.primaryLine;
      var objects = I.CENTRAL_DUAL_LINE_OBJECTS[line] ||
        I.CENTRAL_DUAL_LINE_OBJECTS.gov;
      var object = I.pickCareer(core, objects, function (o) {
        return { kind: 'cen-dual-object:' + line, topic: line + '|' + o };
      }, { record: true });
      var form = I.pickCareer(core, I.CENTRAL_DUAL_FORMS, function (f) {
        return { kind: 'cen-dual-form:' + f.kind, topic: line + '|' + object + ':' + f.kind, form: f.kind };
      }, { record: true });
      var seedId = 'central-dual-line-' + dual.role + '-' + line + '-' +
        form.kind + '-' + month + '-' + guard;
      if (core.matters.some(function (m) { return m.seedId === seedId; })) continue;
      var fill = function (text) { return String(text).replace(/\{obj\}/g, object); };
      var matter = MC.createMatter(core, {
        seedId: seedId, title: fill(form.title), body: fill(form.body),
        source: 'central-dual-line', identityClass: 'line', dualRole: dual.role,
        kind: 'matter', weight: 2, urgency: 74 + Math.floor(I.hash(seedId) * 14),
        impact: 78 + Math.floor(I.hash(seedId + 'i') * 16),
        seatProfileId: profile.id,
        seat: { line: line, band: 'central', kind: 'chief', scope: 'department' },
        seedLine: line, portfolioLine: line, inboxSourceKind: 'central-dual-line',
        attentionCost: 1, resources: { attention: 1 }, deadlineMonth: month + 2,
        actors: [{ role: 'province-leader', name: '省份与部委主官' }],
        context: { object: object, opponent: '口径不一的省份与部委',
          resource: '中央规则与排序权', sticking: '全国口径与省份执行冲突',
          deadlineText: '本月内', decisionObject: form.cls, decisionClass: form.cls },
        options: I.dualMatterOptions(object, form.robust, form.aggressive,
          form.harmonious, form.delay, dual.role, 'chairman')
      });
      I.recordRepetition(core, matter);
      created.push(matter);
    }
    return created;
  };
  MC.ensureDualSupply = function (core, profile) {
    var dual = MC.dualIdentityFor(profile);
    if (!dual) return [];
    MC.ensureTeam(core, profile);
    MC.ensureLeadershipProjects(core, profile);
    var month = Math.max(1, core.month || 1);
    var created = [];
    var counts = I.dualOpenCounts(core, profile);
    /* 定额口径下双重身份只剩中央非四原型席位（地方双重已由座位池
     * 接管）：事项6+会议2，条线3/交叉1之外班子事项须2件（会议
     * 另由定额补额到2场），故中央班子目标 mix.team+1。 */
    var teamTarget = dual.mix.team + (dual.teamKind === 'central' ? 1 : 0);
    /* 班子事务：每月一次会议（常委/政府班子/列席）+ 成员诉求/交办。 */
    var openMeeting = I.openMatters(core).some(function (m) {
      return m.meeting && m.meeting.topic && MC.identityClassOf(core, m) === 'team';
    });
    if (counts.team < teamTarget && !openMeeting) {
      var kind = dual.teamKind;
      var topicPool = I.meetingTopicsFor(kind);
      var wantGov = ['exec','viceStanding','policeVice','viceAgri','viceSocial','viceUrban','govOffice','govDeputySec','vp1','vp2','vp3','vp4','govSecGen'].indexOf(dual.role) >= 0 ||
      (dual.teamKind === 'central' && dual.role === 'police');
      var topics = topicPool.filter(function (t) {
        return wantGov ? t.meeting === 'gov' :
          kind === 'central' ? t.meeting === 'bureau' : t.meeting === 'party'; });
      var ppDual = MC.placeProfileFor(profile, null, core && core.seed);
      var def = I.pickCareer(core, topics, function (t) {
        return { kind: 'meeting:' + t.domain + ':' + t.meeting, topic: '议题:' + t.title, seed: 'meeting-topic:' + t.key };
      }, { placeSeed: ppDual.place, affinityFn: function (t) {
        return I.placeAffinity(ppDual, { fiscal: 'fiscal', project: 'project',
          livelihood: 'livelihood', personnel: 'personnel', discipline: 'supervision',
          stability: 'petition', reform: 'direction', emergency: 'emergency' }[t.domain] || t.domain);
      } });
      var proposerRole = kind === 'central' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'polaff', propaganda: 'prop',
           reform: 'office', project: 'vp4', fiscal: 'vp1', livelihood: 'vp3',
           emergency: 'vp3' }[def.domain] || 'office') :
        def.meeting === 'party' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'deputySec', propaganda: 'prop',
           reform: 'deputySec', project: 'head', fiscal: 'exec', livelihood: 'viceSocial' }[def.domain] || 'office') :
        ({ fiscal: 'exec', project: 'viceStanding', livelihood: 'viceSocial',
           emergency: 'policeVice', personnel: 'org' }[def.domain] || 'exec');
      if (proposerRole === dual.role || !I.teamMember(core, proposerRole))
        proposerRole = kind === 'central' ? (def.meeting === 'gov' ? 'premier' : 'chairman') :
          def.meeting === 'party' ? 'secretary' : 'head';
      var meeting = MC.createTeamMeetingMatter(core, profile,
        Object.assign({}, def, { proposerRole: proposerRole }));
      if (meeting) { created.push(meeting); counts.team += 1; }
    }
    var guard = 0;
    while (counts.team < teamTarget && guard < 6) {
      guard += 1;
      var demand = I.createTeamDemandMatter(core, profile, dual, guard);
      if (!demand) continue;
      created.push(demand); counts.team += 1;
    }
    guard = 0;
    while (counts.cross < dual.mix.cross && guard < 6) {
      guard += 1;
      var cross = I.createCrossMatter(core, profile, dual, guard);
      if (!cross) continue;
      created.push(cross); counts.cross += 1;
    }
    /* 中央双重：交叉件若是会议形态，会占掉定额会议的一个名额，
     * 事项格随之少一件（6事项+2会议变5+2）；补一件班子诉求
     * 把事项格补回6，会议仍是2场。 */
    if (dual.teamKind === 'central' &&
        I.openMatters(core).some(function (m) {
          return m.createdMonth === month && MC.isMeetingMatter(m) &&
            MC.identityClassOf(core, m) === 'cross';
        })) {
      var extraDemand = I.createTeamDemandMatter(core, profile, dual, 9);
      if (extraDemand) { created.push(extraDemand); counts.team += 1; }
    }
    /* 村/社区干部实体事项每月占1个条线槽位（会议外协调），
     * 非条线渠道每3月占1个条线槽位：3/2/1构成不变。 */
    if (['town','street'].indexOf(dual.teamKind) >= 0 && counts.line < dual.mix.line) {
      var cadreMatter = MC.createGrassrootsCadreMatter(core, profile, 'line');
      if (cadreMatter) { created.push(cadreMatter); counts.line += 1; }
    }
    if (counts.line < dual.mix.line && MC.nonLineDue(core, profile, 3)) {
      var dualNonLine = MC.createNonLineMatter(core, profile, 'line');
      if (dualNonLine) { created.push(dualNonLine); counts.line += 1; }
    }
    if (['town','street'].indexOf(dual.teamKind) >= 0) {
      guard = 0;
      while (counts.line < dual.mix.line && guard < 8) {
        guard += 1;
        var grass = I.createGrassrootsLineMatter(core, profile, dual, guard);
        if (!grass) continue;
        created.push(grass); counts.line += 1;
      }
    }
    return created;
  };
  /* ===== [MC-13] 属地专属事项与领导供给 ===== */
  /* ---- 属地专属事项（wang 2026-12-19 扩围）----
   * 10类属地画像各有专属处境池：产业、财政、债务、历史包袱驱动的
   * 专属对象与冲突（资源型县的矿权/塌陷、农业县的灌溉/粮仓、债务
   * 县的平台到期），不是通用事项换地名。班子配额内每月占1–2件，
   * 条线主官占1件条线槽，会议议题同步带画像专属议题。新生涯不同
   * 画像的收件箱构成因此真正不同；同生涯平调靠生涯账不重洗。 */
  I.PLACE_MATTER_SEEDS = {
    'park-industry': [
      { key: 'park-land', object: '园区二期征地补偿尾巴', actor: '被征地农户', opponent: '压价征地的园区管委会', resource: '征地补偿资金与安置房源', sticking: '补偿标准与园区扩园进度冲突', robust: '按公示标准补齐补偿尾巴，扩园分期供地', aggressive: '强行清表进场，补偿争议事后处理', harmonious: '先供无争议地块，补偿尾巴逐户谈', delay: '扩园先停一停，等补偿谈拢' },
      { key: 'park-power', object: '园区企业用电负荷缺口', actor: '赶订单的园区企业', opponent: '要求插队增容的关系企业', resource: '变电站增容指标', sticking: '企业订单与电网负荷冲突', robust: '按订单与税收公开排增容顺序', aggressive: '取消关系企业增容指标并通报', harmonious: '错峰生产与增容改造同步推进', delay: '维持限电等变电站扩建' },
      { key: 'park-debt', object: '园区平台到期债务置换', actor: '园区入驻企业', opponent: '要求政府兜底的平台公司', resource: '债务置换额度', sticking: '平台到期与财政兜底冲突', robust: '摸清平台资产后分类置换，不兜底经营性债务', aggressive: '平台债务全部压回园区自担', harmonious: '先置换到期部分，资产处置分期', delay: '展期续贷等上级政策' },
      { key: 'park-worker', object: '园区用工荒与宿舍配套', actor: '招不到工的园区企业', opponent: '抬高租金的周边房东', resource: '人才公寓与招工补贴', sticking: '企业用工与生活配套冲突', robust: '人才公寓优先配给紧缺工种，招工补贴对表', aggressive: '限房东租金，违规出租查处', harmonious: '企业自建宿舍与公寓配给并行', delay: '等企业自己想办法招工' },
      { key: 'park-env', object: '园区污水处理厂超负荷', actor: '园区下游居民', opponent: '偷排的园区企业', resource: '污水处理扩容资金', sticking: '园区产值与排放容量冲突', robust: '扩容与偷排查处同步，排放总量封顶', aggressive: '超排企业停产整治并通报', harmonious: '先限产减排，扩容工程加紧', delay: '维持现状等扩容资金' },
      { key: 'park-idle', object: '园区闲置厂房与低效用地', actor: '等厂房的新项目', opponent: '圈地不建的老企业', resource: '低效用地处置权', sticking: '招商落地与圈地占地冲突', robust: '闲置厂房公开招租，低效用地依法收回', aggressive: '通报圈地企业并启动收回程序', harmonious: '先租闲置厂房，土地处置分期', delay: '维持现状等企业自愿退出' },
      { key: 'park-road', object: '园区货运通道与村道冲突', actor: '沿线村民', opponent: '超载闯禁的货运车队', resource: '货运通道建设资金', sticking: '园区物流与村民出行冲突', robust: '货运通道改线与限载执法同步', aggressive: '货车禁行村道，违者重罚', harmonious: '分时段通行，通道建设分期', delay: '维持混行等通道立项' },
      { key: 'park-tax', object: '园区税收优惠兑现争议', actor: '等兑现的入驻企业', opponent: '要求超政策兑现的关系企业', resource: '产业扶持资金', sticking: '招商承诺与政策边界冲突', robust: '按政策文本逐项兑现，超政策部分书面说明', aggressive: '取消超政策承诺并通报招商部门', harmonious: '先兑现合规部分，争议部分请示上级', delay: '拖到明年预算再兑现' }
    ],
    'agri-county': [
      { key: 'agri-irrigation', object: '灌区干渠渗漏与轮灌秩序', actor: '等水插秧的种粮户', opponent: '抢水占渠的上游村', resource: '灌溉用水调度与维修资金', sticking: '上游抢水与下游断水冲突', robust: '干渠维修与轮灌排表同步公示', aggressive: '查处抢水占渠并通报村干部', harmonious: '先保秧苗水，维修分段推进', delay: '维持抢水现状等雨季' },
      { key: 'agri-grain', object: '粮仓仓容与售粮排队', actor: '排队售粮的农户', opponent: '压级压价的收购点', resource: '粮食收购仓容与资金', sticking: '丰收售粮与仓容不足冲突', robust: '扩仓容与收购秩序同步，压级压价查处', aggressive: '通报压价收购点并暂停收购资格', harmonious: '分村预约售粮，仓容调剂分期', delay: '维持排队等仓容腾空' },
      { key: 'agri-subsidy', object: '种粮补贴名单与流转地纠纷', actor: '实际种粮户', opponent: '冒领补贴的流转大户', resource: '种粮补贴发放权', sticking: '补贴归属与土地流转冲突', robust: '按实际种植面积逐户核补贴', aggressive: '停发争议补贴并追回冒领', harmonious: '先发无争议户，争议户调解后补发', delay: '维持原名单等审计' },
      { key: 'agri-machine', object: '农机跨区作业与机耕道', actor: '等收割的农户', opponent: '抬价的跨区机手', resource: '农机补贴与机耕道维修', sticking: '抢收窗口与农机价格冲突', robust: '农机调度排表与机耕道抢修同步', aggressive: '查处抬价机手并通报', harmonious: '合作社农机优先本县，跨区机补位', delay: '等机手自己降价' },
      { key: 'agri-livestock', object: '畜禽养殖粪污与禁养区', actor: '养殖场周边村民', opponent: '偷排粪污的养殖户', resource: '粪污处理补贴', sticking: '养殖收益与村庄环境冲突', robust: '粪污处理设施补贴与偷排查处同步', aggressive: '禁养区养殖场限期关停', harmonious: '先整改偷排，搬迁分期推进', delay: '维持现状等环保督查' },
      { key: 'agri-road', object: '村道硬化与危桥维修排序', actor: '出行村民', opponent: '争排序的关系村', resource: '农村公路建设资金', sticking: '村道需求与资金盘子冲突', robust: '按危桥风险与受益人数公开排序', aggressive: '取消关系村插队项目并通报', harmonious: '先修危桥，村道分批硬化', delay: '维持现状等上级资金' },
      { key: 'agri-coop', object: '合作社空壳与扶持资金', actor: '入社农户', opponent: '套取扶持资金的空壳合作社', resource: '合作社扶持资金', sticking: '扶持政策与空壳套取冲突', robust: '逐社核经营实绩，空壳清退追回资金', aggressive: '通报空壳合作社并移交线索', harmonious: '先扶真实经营社，空壳限期整改', delay: '维持扶持等年检' },
      { key: 'agri-water-fee', object: '农业水费征收与泵站运转', actor: '用水农户', opponent: '拒交水费的用水大户', resource: '泵站运转经费', sticking: '水费征收与泵站停摆冲突', robust: '水费公示征收与泵站维修同步', aggressive: '停供拒交大户并通报', harmonious: '先保泵站运转，水费分期征收', delay: '泵站带病运转等补贴' }
    ],
    'resource': [
      { key: 'res-mining', object: '矿权整合与小矿山关停', actor: '矿区周边村民', opponent: '要求低价续矿权的小矿主', resource: '矿业权出让与整合指标', sticking: '矿产收益与生态安全冲突', robust: '公开整合矿权，小矿山关停补偿对表', aggressive: '无证矿山全部关停并通报', harmonious: '先整合大矿，小矿分期退出', delay: '维持小矿开采等规划' },
      { key: 'res-collapse', object: '采空区塌陷与村民搬迁', actor: '塌陷区村民', opponent: '推诿搬迁费用的矿山企业', resource: '塌陷治理与搬迁资金', sticking: '企业责任与村民安居冲突', robust: '塌陷鉴定与搬迁安置同步，企业先行垫付', aggressive: '停产涉事矿山并追责', harmonious: '先搬危房户，治理分期推进', delay: '监测塌陷等企业表态' },
      { key: 'res-worker', object: '矿工安置与社保欠账', actor: '下岗矿工', opponent: '拖欠社保的矿山企业', resource: '社保补缴与安置岗位', sticking: '企业效益与矿工保障冲突', robust: '社保欠账清单公示，补缴与安置同步', aggressive: '查封企业账户优先补社保', harmonious: '先补退休矿工，在职分期', delay: '等企业效益好转再补' },
      { key: 'res-tailings', object: '尾矿库安全与下游村庄', actor: '尾矿库下游村民', opponent: '瞒报隐患的矿山企业', resource: '尾矿库治理资金', sticking: '生产进度与库坝安全冲突', robust: '尾矿库隐患排查与加固同步公开', aggressive: '停产整改并通报瞒报企业', harmonious: '先降库容水位，加固分期', delay: '维持监测等汛期结束' },
      { key: 'res-price', object: '矿价下跌与财政收入缺口', actor: '等工资的财政供养人员', opponent: '要求减税的矿山企业', resource: '财政预算盘子', sticking: '矿价波动与保运转冲突', robust: '压减一般支出保工资保运转，税费依法征收', aggressive: '清欠矿山税费并通报欠税企业', harmonious: '先保刚性支出，非急需项目暂缓', delay: '举债保运转等矿价回升' },
      { key: 'res-illegal', object: '非法采矿与耕地破坏', actor: '被占耕地农户', opponent: '非法采矿经营者', resource: '矿产执法力量', sticking: '砂石供应与耕地保护冲突', robust: '查处非法采矿与耕地恢复同步', aggressive: '扣押设备并移送线索', harmonious: '先停采恢复，合法矿源规范供应', delay: '继续巡查等证据' },
      { key: 'res-restoration', object: '矿山生态修复验收造假', actor: '矿区周边居民', opponent: '虚报修复进度的矿山企业', resource: '修复验收与保证金', sticking: '修复成本与纸面复绿冲突', robust: '现场核验修复效果，保证金按实绩返还', aggressive: '通报造假企业并没收保证金', harmonious: '先修复高风险边坡，验收分期', delay: '维持验收等企业自查' },
      { key: 'res-transport', object: '运矿车辆超载与道路损毁', actor: '沿线村民', opponent: '超载运矿车队', resource: '道路维修与治超力量', sticking: '矿石外运与村道完好冲突', robust: '治超与道路维修同步，矿山企业分担费用', aggressive: '超载车辆禁行并重罚', harmonious: '限载分时通行，维修分期', delay: '维持超载等道路大修' }
    ],
    'culture-tourism': [
      { key: 'tour-order', object: '景区旺季秩序与黄牛票', actor: '排队游客', opponent: '倒票黄牛与黑导游', resource: '景区限流与执法力量', sticking: '游客流量与游览体验冲突', robust: '预约限流与黄牛查处同步公示', aggressive: '查封黄牛票源并通报旅行社', harmonious: '分时预约，黑导游先警告整改', delay: '维持排队等旺季过去' },
      { key: 'tour-merchant', object: '景区商户租金与宰客投诉', actor: '被宰游客', opponent: '哄抬物价的景区商户', resource: '商户准入与价格监管', sticking: '商户收益与景区口碑冲突', robust: '明码标价检查与投诉先行赔付同步', aggressive: '停业整顿宰客商户并通报', harmonious: '先退费整改，租金分期谈', delay: '维持现状等投诉平息' },
      { key: 'tour-heritage', object: '古建筑修缮与商业开发', actor: '古镇原住民', opponent: '要求拆改的开发商', resource: '文物保护与修缮资金', sticking: '商业开发与遗产保护冲突', robust: '修缮方案专家评审，拆改红线公开', aggressive: '叫停违规拆改并追责', harmonious: '先修缮危房，商业业态分期导入', delay: '维持现状等资金' },
      { key: 'tour-homestay', object: '民宿消防与无证经营', actor: '民宿住客', opponent: '无证经营的民宿业主', resource: '民宿登记与消防检查', sticking: '民宿热度与安全底线冲突', robust: '登记备案与消防整改同步，无证限期办证', aggressive: '关停无证民宿并通报', harmonious: '先整改消防，办证分期推进', delay: '维持经营等检查' },
      { key: 'tour-parking', object: '景区停车与村民拦路收费', actor: '自驾游客', opponent: '拦路收费的村民', resource: '停车场建设资金', sticking: '游客停车与村民收益冲突', robust: '停车场扩容与拦路收费查处同步', aggressive: '查处拦路收费并通报村干部', harmonious: '村民停车场规范收费，扩容分期', delay: '维持乱停等项目立项' },
      { key: 'tour-festival', object: '节庆活动安全与摊位分配', actor: '参加活动的群众', opponent: '争摊位的关系商户', resource: '活动安保与摊位指标', sticking: '节庆热闹与安全秩序冲突', robust: '摊位公开抽签，安保方案先行评审', aggressive: '取消关系商户摊位并通报', harmonious: '先保安全通道，摊位分批分配', delay: '活动延期等方案完善' },
      { key: 'tour-debt', object: '景区投入回收与运营亏损', actor: '景区职工', opponent: '要求政府补贴的运营公司', resource: '文旅扶持资金', sticking: '景区投入与回收周期冲突', robust: '运营审计后分类补贴，亏损责任对表', aggressive: '削减补贴并更换运营团队', harmonious: '先保职工工资，运营提质分期', delay: '继续补贴等客流回升' },
      { key: 'tour-river', object: '漂流项目安全与河道生态', actor: '漂流游客', opponent: '超载运营的漂流公司', resource: '河道监管与救援力量', sticking: '漂流收益与安全生态冲突', robust: '载客上限与救援点位同步核定', aggressive: '停业整顿超载公司', harmonious: '先限流运营，生态修复分期', delay: '维持运营等汛期结束' }
    ],
    'suburban': [
      { key: 'sub-expropriate', object: '征迁补偿尾巴与信访积案', actor: '未签约被征迁户', opponent: '压价征迁的开发商', resource: '征迁补偿资金', sticking: '补偿标准与项目进度冲突', robust: '补偿标准公示复核，积案逐户化解', aggressive: '依法强拆违建户并通报', harmonious: '先签无争议户，积案调解分期', delay: '项目停工等信访平息' },
      { key: 'sub-collective', object: '集体资产出租与村民分红', actor: '集体成员村民', opponent: '低价承租集体资产的关系户', resource: '集体资产监管权', sticking: '资产收益与村民分红冲突', robust: '集体资产公开招租，分红账目公示', aggressive: '追回低价出租差价并移交线索', harmonious: '先公开账目，招租分期规范', delay: '维持原租约等到期' },
      { key: 'sub-logistics', object: '物流园货车扰民与占道', actor: '物流园周边居民', opponent: '占道停靠的货车司机', resource: '货车停车场与执法力量', sticking: '物流效率与居民安宁冲突', robust: '货车停车场扩容与占道查处同步', aggressive: '占道货车全部拖离并罚款', harmonious: '分时停靠，停车场分期建设', delay: '维持占道等园区扩建' },
      { key: 'sub-school', object: '新建小区学位与入学划片', actor: '新小区业主', opponent: '要求跨片入学的开发商承诺户', resource: '学位指标与划片权', sticking: '学位供给与购房承诺冲突', robust: '学位扩容与划片规则同步公示', aggressive: '通报开发商虚假承诺并追责', harmonious: '先保户籍生，承诺户分期分流', delay: '维持划片等新校建成' },
      { key: 'sub-migrant', object: '城中村出租房消防与治安', actor: '租住务工人员', opponent: '违规隔断出租的房东', resource: '消防检查与网格力量', sticking: '租金收益与居住安全冲突', robust: '消防整改与登记备案同步，隔断房限期拆除', aggressive: '查封违规出租房并通报', harmonious: '先整改消防通道，隔断分期拆除', delay: '维持出租等专项检查' },
      { key: 'sub-market', object: '农贸市场搬迁与摊主安置', actor: '市场摊主', opponent: '要求原地保留的关系摊主', resource: '新市场摊位指标', sticking: '城市更新与摊主生计冲突', robust: '新市场摊位公开分配，搬迁补贴对表', aggressive: '限期搬迁并查处占道经营', harmonious: '先搬无争议摊位，争议户调解', delay: '市场维持原地等规划' },
      { key: 'sub-sewage', object: '城乡接合部污水直排', actor: '河道沿线居民', opponent: '直排污水的小作坊', resource: '污水管网建设资金', sticking: '作坊生计与河道水质冲突', robust: '管网接入与直排查处同步', aggressive: '关停直排作坊并通报', harmonious: '先截污纳管，作坊整改分期', delay: '维持直排等管网立项' },
      { key: 'sub-land', object: '都市农业用地与大棚房整治', actor: '种菜农户', opponent: '建大棚房的经营者', resource: '耕地保护执法力量', sticking: '都市农业与耕地红线冲突', robust: '大棚房拆除与农业设施备案同步', aggressive: '强拆大棚房并追责', harmonious: '先拆居住部分，生产设施保留', delay: '维持现状等督查' }
    ],
    'mountain-eco': [
      { key: 'eco-landslide', object: '地质灾害点搬迁安置', actor: '灾害点村民', opponent: '不愿搬迁的留守老人', resource: '搬迁安置资金与宅基地', sticking: '避险搬迁与故土难离冲突', robust: '搬迁安置房先行，老人结对帮扶', aggressive: '强制撤离危房户并封房', harmonious: '先搬最危险户，其余监测预警', delay: '维持监测等雨季结束' },
      { key: 'eco-forest', object: '生态公益林补偿与砍伐', actor: '林农', opponent: '盗伐林木的经营者', resource: '公益林补偿资金', sticking: '生态保护与林农收益冲突', robust: '补偿足额发放与盗伐查处同步', aggressive: '查处盗伐并没收木材', harmonious: '先补补偿欠账，管护分期加强', delay: '维持补偿标准等上级调整' },
      { key: 'eco-road', object: '通村公路塌方与客运班线', actor: '出行村民', opponent: '停运的客运班线经营者', resource: '公路抢修资金', sticking: '道路安全与出行需求冲突', robust: '塌方抢修与临时接驳同步', aggressive: '查处停运经营者并收回线路', harmonious: '先通便道，班线分期恢复', delay: '维持停运等抢修资金' },
      { key: 'eco-teacher', object: '山区教师留不住与村小撤并', actor: '山区学生家长', opponent: '要求撤并村小的教体部门', resource: '教师补贴与校车指标', sticking: '教育质量与就近入学冲突', robust: '教师补贴倾斜与村小保留同步评估', aggressive: '叫停撤并并通报决策部门', harmonious: '先保低年级村小，高年级集中', delay: '维持现状等生源变化' },
      { key: 'eco-water', object: '饮水源保护与养殖退出', actor: '饮水源下游村民', opponent: '水源地养殖户', resource: '养殖退出补偿', sticking: '饮水安全与养殖收益冲突', robust: '退出补偿对表，水源巡查同步', aggressive: '强制关停水源地养殖场', harmonious: '先限养整改，退出分期推进', delay: '维持养殖等补偿资金' },
      { key: 'eco-tourism', object: '生态旅游开发与村民分红', actor: '景区村民', opponent: '独占收益的开发公司', resource: '生态旅游经营权', sticking: '开发收益与村民权益冲突', robust: '经营权公开竞标，村民分红写入合同', aggressive: '收回违规经营权并通报', harmonious: '先分红兑现，合同分期规范', delay: '维持原合同等到期' },
      { key: 'eco-clinic', object: '村卫生室医生与巡回医疗', actor: '山区村民', opponent: '不愿下乡的乡镇医生', resource: '村医补贴与巡回车', sticking: '医疗可及与医生意愿冲突', robust: '村医补贴倾斜与巡回医疗排表同步', aggressive: '通报拒下乡医生并扣绩效', harmonious: '先保巡回频次，村医培养分期', delay: '维持现状等招聘' },
      { key: 'eco-fire', object: '森林防火与野外用火', actor: '林区村民', opponent: '违规烧荒的农户', resource: '防火巡查与扑火队伍', sticking: '农事用火与森林安全冲突', robust: '防火巡查与农事用火报备同步', aggressive: '查处违规用火并通报村干部', harmonious: '分时段报备用火，巡查加强', delay: '维持现状等防火期结束' }
    ],
    'old-industrial': [
      { key: 'old-reform', object: '厂办大集体改制遗留', actor: '大集体职工', opponent: '推诿安置的改制企业', resource: '改制安置资金', sticking: '历史遗留与安置标准冲突', robust: '遗留问题清单公示，安置标准统一', aggressive: '查封企业资产优先安置', harmonious: '先安置退休职工，在职分期', delay: '维持现状等政策' },
      { key: 'old-pension', object: '社保欠账与退休金发放', actor: '退休职工', opponent: '拖欠社保的老国企', resource: '社保基金与财政垫付', sticking: '企业效益与养老保障冲突', robust: '财政垫付保发放，欠账追缴同步', aggressive: '查封欠费企业账户', harmonious: '先保退休金，欠账分期追缴', delay: '等企业效益好转' },
      { key: 'old-plant', object: '老厂房改造与职工宿舍', actor: '老厂区职工家属', opponent: '要求商业开发的开发商', resource: '老厂区改造资金', sticking: '工业遗产与商业价值冲突', robust: '厂房改造方案听证，宿舍先行修缮', aggressive: '叫停违规开发并追责', harmonious: '先修宿舍，厂房业态分期导入', delay: '维持现状等规划' },
      { key: 'old-pollution', object: '化工存量污染与居民搬迁', actor: '化工厂周边居民', opponent: '超标排放的老化工企业', resource: '污染治理与搬迁资金', sticking: '化工产值与居民健康冲突', robust: '排放达标与居民搬迁同步排表', aggressive: '停产整治超标企业', harmonious: '先限产减排，搬迁分期推进', delay: '维持生产等技改资金' },
      { key: 'old-debt', object: '国企平台债务叠加到期', actor: '国企职工', opponent: '要求政府兜底的平台公司', resource: '债务置换与资产处置', sticking: '债务到期与财政兜底冲突', robust: '债务摸底分类置换，资产处置公开', aggressive: '平台债务压回企业自担', harmonious: '先置换到期部分，处置分期', delay: '展期续贷等政策' },
      { key: 'old-skill', object: '产业工人转岗与技能培训', actor: '转岗工人', opponent: '套取培训补贴的机构', resource: '技能培训补贴', sticking: '转岗需求与培训实效冲突', robust: '培训与岗位对接，补贴按就业兑现', aggressive: '查处套取补贴机构并追回', harmonious: '先培训紧缺工种，其余分期', delay: '维持培训等企业招工' },
      { key: 'old-heating', object: '老旧小区供热管网改造', actor: '老小区居民', opponent: '推诿改造的供热公司', resource: '供热改造资金', sticking: '供热质量与改造成本冲突', robust: '管网改造与温度达标同步考核', aggressive: '通报供热公司并扣补贴', harmonious: '先改造最冷楼栋，其余分期', delay: '维持现状等供暖季结束' },
      { key: 'old-market', object: '老工业区菜市场与占道经营', actor: '周边居民', opponent: '占道经营的摊贩', resource: '市场改造摊位', sticking: '居民买菜与道路秩序冲突', robust: '市场改造与摊位分配同步', aggressive: '清理占道摊贩并罚款', harmonious: '先划临时摊位，改造分期', delay: '维持占道等改造立项' }
    ],
    'coastal': [
      { key: 'coast-port', object: '港口扩建与渔民转产', actor: '转产渔民', opponent: '压价补偿的港口公司', resource: '转产安置与补偿资金', sticking: '港口发展与渔民生计冲突', robust: '补偿标准公示，转产培训同步', aggressive: '叫停违规扩建并追责', harmonious: '先补偿后施工，转产分期', delay: '扩建暂停等补偿谈拢' },
      { key: 'coast-fishery', object: '禁渔期执法与渔民收入', actor: '休渔渔民', opponent: '偷捕的渔船主', resource: '禁渔补贴与执法力量', sticking: '渔业资源与渔民收入冲突', robust: '禁渔补贴足额与偷捕查处同步', aggressive: '扣押偷捕渔船并通报', harmonious: '先发补贴，执法分段加强', delay: '维持现状等开渔' },
      { key: 'coast-aquaculture', object: '海水养殖尾水与海域使用', actor: '养殖户', opponent: '无证养殖的经营者', resource: '海域使用权与尾水治理', sticking: '养殖收益与海水水质冲突', robust: '海域确权与尾水治理同步', aggressive: '清退无证养殖并通报', harmonious: '先治理尾水，确权分期推进', delay: '维持养殖等规划' },
      { key: 'coast-trade', object: '外贸订单波动与企业用工', actor: '外贸企业工人', opponent: '拖欠工资的出口企业', resource: '稳岗补贴与订单对接', sticking: '订单波动与工资保障冲突', robust: '稳岗补贴与欠薪查处同步', aggressive: '查封欠薪企业账户', harmonious: '先保工资发放，订单对接分期', delay: '等订单回升再处理' },
      { key: 'coast-typhoon', object: '台风避险与渔船回港', actor: '出海渔民家属', opponent: '不愿回港的船主', resource: '避风港与救援力量', sticking: '渔获收益与台风安全冲突', robust: '回港令与避风港调度同步公开', aggressive: '强制召回并通报船主', harmonious: '分批回港，救援待命', delay: '维持出海等台风路径明确' },
      { key: 'coast-beach', object: '海滩浴场秩序与摊位收费', actor: '海滩游客', opponent: '乱收费的摊位经营者', resource: '浴场管理与救生力量', sticking: '旅游收益与浴场安全冲突', robust: '摊位公开招租，救生点位同步核定', aggressive: '查处乱收费并清退摊位', harmonious: '先规范收费，招租分期', delay: '维持现状等旺季结束' },
      { key: 'coast-coldchain', object: '冷链物流园用地与用电', actor: '水产加工企业', opponent: '争用地指标的关系企业', resource: '用地指标与电力增容', sticking: '冷链需求与指标盘子冲突', robust: '用地用电公开排序，优先保鲜企业', aggressive: '取消关系企业指标并通报', harmonious: '先保现有企业扩容，新项目分期', delay: '维持现状等指标下达' },
      { key: 'coast-seawall', object: '海堤加固与沿海村庄安全', actor: '沿海村民', opponent: '偷采海砂的经营者', resource: '海堤加固资金', sticking: '海砂收益与海岸安全冲突', robust: '海堤加固与偷采查处同步', aggressive: '扣押偷采设备并移送线索', harmonious: '先加固险段，查处分期加强', delay: '维持监测等资金' }
    ],
    'border': [
      { key: 'border-trade', object: '边贸互市摊位与通关秩序', actor: '边贸商户', opponent: '走私夹带的经营者', resource: '互市摊位与通关通道', sticking: '边贸繁荣与口岸安全冲突', robust: '摊位公开分配，通关查验同步加强', aggressive: '查处走私夹带并清退摊位', harmonious: '先规范摊位，查验分期升级', delay: '维持现状等口岸政策' },
      { key: 'border-herd', object: '草场承包与牲畜疫病', actor: '牧民', opponent: '超载放牧的大户', resource: '草场补贴与防疫力量', sticking: '放牧收益与草场退化冲突', robust: '草畜平衡核定与防疫同步', aggressive: '查处超载放牧并扣补贴', harmonious: '先防疫保畜，减畜分期推进', delay: '维持放牧等补贴调整' },
      { key: 'border-school', object: '边境村小与双语教师', actor: '边境村家长', opponent: '要求撤并的学区', resource: '双语教师编制与补贴', sticking: '就近入学与师资供给冲突', robust: '双语教师倾斜配置，村小保留评估', aggressive: '叫停撤并并通报学区', harmonious: '先保低年级，高年级集中', delay: '维持现状等生源' },
      { key: 'border-road', object: '边境公路养护与巡逻通道', actor: '边境村民', opponent: '超载损路的运输车队', resource: '公路养护资金', sticking: '运输收益与道路完好冲突', robust: '养护与治超同步，通道保畅', aggressive: '超载车辆禁行并罚款', harmonious: '限载通行，养护分期', delay: '维持现状等养护资金' },
      { key: 'border-clinic', object: '边境基层医疗机构医生与急救转运', actor: '边境村民', opponent: '不愿驻边的医生', resource: '驻边补贴与救护车', sticking: '医疗可及与驻边意愿冲突', robust: '驻边补贴倾斜与转运排表同步', aggressive: '通报拒驻边医生并扣绩效', harmonious: '先保急救转运，医生轮换', delay: '维持现状等招聘' },
      { key: 'border-water', object: '边境村寨饮水与季节性缺水', actor: '缺水村寨村民', opponent: '争水源的上游村寨', resource: '饮水工程资金', sticking: '水源分配与村寨关系冲突', robust: '水源调度排表与工程建设同步', aggressive: '查处抢水并通报村干部', harmonious: '先送水保供，工程分期建设', delay: '维持送水等工程立项' },
      { key: 'border-market', object: '边境集市秩序与假冒商品', actor: '赶集村民', opponent: '售假商户', resource: '市场监管力量', sticking: '集市繁荣与商品质量冲突', robust: '假冒查处与摊位规范同步', aggressive: '查封售假摊位并通报', harmonious: '先查食品药品，其余分期规范', delay: '维持集市等专项检查' },
      { key: 'border-power', object: '边境村寨电网与停电抢修', actor: '边境村民', opponent: '窃电的经营者', resource: '农网改造资金', sticking: '供电可靠与改造成本冲突', robust: '农网改造排序公示，窃电查处同步', aggressive: '查处窃电并停电整顿', harmonious: '先改造停电频发村寨', delay: '维持抢修等改造资金' }
    ],
    'innovation': [
      { key: 'inn-talent', object: '人才房分配与企业排队', actor: '等人才房的工程师', opponent: '虚报人才的企业', resource: '人才房房源', sticking: '人才引进与房源供给冲突', robust: '人才房评分公示，虚报企业清退', aggressive: '取消虚报企业配额并通报', harmonious: '先配紧缺人才，其余排队公示', delay: '维持排队等新房源' },
      { key: 'inn-degree', object: '学位紧张与人才子女入学', actor: '人才子女家长', opponent: '要求插队入学的企业', resource: '学位指标', sticking: '人才政策与学位公平冲突', robust: '学位扩容与入学规则同步公示', aggressive: '通报插队企业并取消优惠', harmonious: '先保户籍生，人才子女分流', delay: '维持划片等新校建成' },
      { key: 'inn-land', object: '科创园区用地与研发楼闲置', actor: '等研发楼的科创企业', opponent: '圈楼转租的入驻企业', resource: '园区楼宇处置权', sticking: '科创落地与圈楼收益冲突', robust: '闲置楼宇公开招租，转租查处同步', aggressive: '收回圈楼企业楼宇并通报', harmonious: '先租闲置楼，处置分期', delay: '维持现状等企业退出' },
      { key: 'inn-fund', object: '科创基金投向与项目筛选', actor: '等融资的初创企业', opponent: '要求关系投资的项目方', resource: '科创基金额度', sticking: '基金收益与扶持初创冲突', robust: '基金评审公开，关系项目回避', aggressive: '取消关系投资并通报评审人', harmonious: '先投成熟项目，初创分期评审', delay: '基金暂停等审计' },
      { key: 'inn-data', object: '政务数据共享与企业诉求', actor: '办事企业', opponent: '不愿共享数据的部门', resource: '数据共享平台权限', sticking: '数据安全与办事效率冲突', robust: '数据目录清单公示，共享考核同步', aggressive: '通报不共享部门并约谈负责人', harmonious: '先共享高频数据，敏感分期', delay: '维持现状等平台升级' },
      { key: 'inn-rent', object: '写字楼租金与初创企业成本', actor: '初创企业', opponent: '抬高租金的楼宇业主', resource: '租金补贴资金', sticking: '楼宇收益与创业成本冲突', robust: '租金补贴对表，哄抬租金查处', aggressive: '限租金涨幅并通报业主', harmonious: '先补贴紧缺企业，谈判分期', delay: '等市场租金回落' },
      { key: 'inn-traffic', object: '科创园区通勤与地铁接驳', actor: '园区员工', opponent: '占道停靠的网约车', resource: '接驳公交指标', sticking: '通勤需求与道路秩序冲突', robust: '接驳线路加密与占道查处同步', aggressive: '网约车禁停园区门口并罚款', harmonious: '分时停靠，接驳分期加密', delay: '维持现状等地铁开通' },
      { key: 'inn-ip', object: '知识产权纠纷与企业维权', actor: '被侵权科创企业', opponent: '仿冒产品的经营者', resource: '知识产权执法力量', sticking: '创新保护与市场竞争冲突', robust: '侵权查处与维权援助同步', aggressive: '查封仿冒产品并通报', harmonious: '先调解赔偿，查处分期', delay: '等法院判决再处理' }
    ]
  };
  I.PLACE_MATTER_FORMS = [
    { key: 'scarcity', suffix: '盘子不够分', tail: '资源只够先办一批，先给谁、谁排队，本月底前要定。',
      robustTail: '，排序公示不留暗箱', aggressiveTail: '，不留排队口子',
      harmoniousTail: '，分两批兑现', delayTail: '，等盘子补齐再分' },
    { key: 'deadline', suffix: '节点压到跟前', tail: '上级考核节点在月底，材料与现场对不上，先报了核验会被打回。',
      robustTail: '，赶在节点前做实', aggressiveTail: '，节点前必须见结果',
      harmoniousTail: '，先报已完成部分', delayTail: '，错过节点也要等条件' },
    { key: 'complaint', suffix: '群众联名反映', tail: '群众已经联名反映两次，再拖要去上级部门，期限本月内。',
      robustTail: '，当面答复并公示时限', aggressiveTail: '，先查带头造谣的',
      harmoniousTail: '，先办最集中的诉求', delayTail: '，等反映平息再说' },
    { key: 'audit', suffix: '核验打回来了', tail: '上月报送被核验打回，卡点没有闭环，承办单位想先报完成。',
      robustTail: '，逐项整改后重新报验', aggressiveTail: '，追究报送失实',
      harmoniousTail: '，先整改无争议项', delayTail: '，等下轮核验再处理' }
  ];
  MC.placeMatterSeeds = I.PLACE_MATTER_SEEDS;
  MC.createPlaceMatter = function (core, profile, identityClass, memberRole) {
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    var seeds = I.PLACE_MATTER_SEEDS[pp.archetype] || [];
    if (!seeds.length || pp.band === 'central') return null;
    var month = Math.max(1, core.month || 1);
    var seed = I.pickCareer(core, seeds, function (sd) {
      return { kind: 'place-matter:' + pp.archetype,
        topic: 'place|' + pp.archetype + '|' + sd.object,
        seed: 'place-seed:' + pp.archetype + ':' + sd.key };
    }, { record: true, placeSeed: pp.place });
    var form = I.pickCareer(core, I.PLACE_MATTER_FORMS, function (f) {
      return { kind: 'place-form:' + f.key,
        topic: 'place|' + pp.archetype + '|' + seed.object + ':' + f.key, form: f.key };
    }, { record: true, placeSeed: pp.place });
    var seedId = 'place-' + pp.archetype + '-' + seed.key + '-' + form.key + '-' + month;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var variant = MC.variantPlacesFor(core, profile)[
      Math.floor(I.hash(seedId + '|variant') * 8) % 8];
    var matter = MC.createMatter(core, {
      seedId: seedId,
      title: pp.place + seed.object + '：' + form.suffix,
      body: pp.place + '是' + pp.industry + '的底子，' + pp.baggage + '还没清。' +
        seed.actor + '等着答复，' + seed.opponent + '不认账，卡在' + seed.sticking +
        '，手里能动的是' + seed.resource + '。' + variant + '那边已经先闹起来了。' + form.tail,
      source: 'team-place', identityClass: identityClass || 'team',
      kind: 'matter', weight: 2,
      urgency: 76 + Math.floor(I.hash(seedId) * 16),
      impact: 62 + Math.floor(I.hash(seedId + 'i') * 22),
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'team-place', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2, place: pp.place,
      actors: [{ role: 'affected-group', name: seed.actor },
        { role: 'counterparty', name: seed.opponent }],
      context: { object: seed.object, opponent: seed.opponent, resource: seed.resource,
        sticking: seed.sticking, actor: seed.actor, form: form.key,
        placeArchetype: pp.archetype, deadlineText: '本月内',
        decisionObject: seed.object + '怎么定' },
      complication: pp.archetype,
      options: I.teamOptions('member', { object: seed.object,
        robust: seed.robust + form.robustTail,
        aggressive: seed.aggressive + form.aggressiveTail,
        harmonious: seed.harmonious + form.harmoniousTail,
        delay: seed.delay + form.delayTail,
        robustTeam: memberRole ? [{ role: memberRole, delta: 2 }] : [],
        aggressiveTeam: memberRole ? [{ role: memberRole, delta: -3 }] : [],
        harmoniousTeam: memberRole ? [{ role: memberRole, delta: 3 }] : [],
        delayTeam: memberRole ? [{ role: memberRole, delta: -2 }] : [] })
    });
    I.recordRepetition(core, matter);
    return matter;
  };
  /* 画像专属会议议题：进会议议题候选池，与通用议题按生涯账竞争 */
  MC.placeMeetingTopics = function (profile, meeting, seed) {
    var pp = MC.placeProfileFor(profile, null, seed);
    var seeds = I.PLACE_MATTER_SEEDS[pp.archetype] || [];
    if (!seeds.length || pp.band === 'central') return [];
    return seeds.slice(0, 4).map(function (sd, i) {
      return { key: 'place-' + pp.archetype + '-' + sd.key,
        domain: ['fiscal', 'project', 'livelihood', 'stability'][i % 4],
        meeting: meeting || 'party', title: pp.place + sd.object + '专题',
        risk: 62 + i * 4,
        body: sd.actor + '与' + sd.opponent + '僵持，卡在' + sd.sticking +
          '，' + pp.baggage + '压着盘子，会议要定排序与责任。',
        placeArchetype: pp.archetype };
    });
  };
  MC.ensureLeadershipSupply = function (core, profile, forceQuota) {
    var role = MC.playerTeamRole(profile);
    if (!role) return [];
    var team = MC.ensureTeam(core, profile), b = I.bandInfo(profile.band || 'county');
    if (team.lastDecayMonth !== Math.max(1, core.month || 1)) {
      team.lastDecayMonth = Math.max(1, core.month || 1);
      team.members.forEach(function (m) {
        if (m.isPlayer) return;
        var abs = Math.abs(m.relation);
        var decay = abs > 38 ? 3 : abs > 28 ? 2 : abs > 15 ? 1 : 0;
        if (decay) m.relation += m.relation > 0 ? -decay : decay;
        m.stance = m.relation >= 12 ? '支持' : m.relation <= -8 ? '掣肘' : '中立';
      });
    }
    if (['secretary','head','deputySec','exec','viceSocial','chairman','premier'].indexOf(role) >= 0)
      MC.ensureLeadershipProjects(core, profile);
    var month = Math.max(1, core.month || 1);
    var kind = I.teamKind(profile);
    var quota = forceQuota || (kind === 'central' ? { chairman: 6, premier: 6 }[role] || 2 :
      kind === 'town' || kind === 'street' ?
      { secretary: 4, head: 4, deputySec: 3, exec: 3, viceSocial: 2 }[role] || 2 :
      { secretary: 5, head: 4, deputySec: 3, exec: 3, viceSocial: 2 }[role] || 1);
    /* 镇街干部实体事项占属地槽位：班子配额相应减1，会议不被挤出。 */
    if (!forceQuota && (kind === 'town' || kind === 'street') &&
        core.matters.some(function (m) {
          return m.channel === 'grassroots-cadre' && m.createdMonth === month &&
            m.seatProfileId === profile.id; }))
      quota = Math.max(2, quota - 1);
    var openTeam = I.openMatters(core).filter(function (m) {
      return (((m.source && m.source.indexOf('team-') === 0) || m.channel === 'handover') ||
        (m.channel === 'state-driven' && MC.identityClassOf(core, m) === 'team')) &&
        !MC.isReturnMatter(m);
    }).length;
    var created = [];
    function memberRef(r) {
      var m = I.teamMember(core, r);
      return m ? m.title + m.name : (b[r] || '班子成员');
    }
    /* 会议议题：书记/县长/专职副书记/常务每月一件，常委/副县长隔月一件。 */
    var meetingDue = quota >= 4 ||
      ['secretary','head','chairman','premier'].indexOf(role) >= 0 || month % 2 === 1;
    var openMeeting = I.openMatters(core).some(function (m) { return m.meeting && m.meeting.topic; });
    if (meetingDue && !openMeeting) { /* 会议是固定制度，不被状态供给挤掉 */
      var topicPool = I.meetingTopicsFor(kind);
      var meetingKind = (role === 'head' || role === 'exec' || role === 'viceSocial' ||
        role === 'premier') ? 'gov' : 'party';
      topicPool = topicPool.concat(MC.placeMeetingTopics(profile, meetingKind, core && core.seed));
      var topics = topicPool.filter(function (t) {
        if (role === 'chairman') return t.meeting === 'party' || t.meeting === 'bureau';
        if (role === 'premier') return t.meeting === 'gov';
        if (role === 'secretary' || role === 'deputySec') return t.meeting === 'party';
        if (role === 'head' || role === 'exec' || role === 'viceSocial') return t.meeting === 'gov';
        return t.meeting === 'party';
      });
      /* 会议议题按生涯已用账选：平调换属地不重洗议题池，
       * 属地画像亲和（债务重→财政议题、积压重→督查议题）加权。 */
      var ppMeeting = MC.placeProfileFor(profile, null, core && core.seed);
      var def = I.pickCareer(core, topics, function (t) {
        return { kind: 'meeting:' + t.domain + ':' + t.meeting, topic: '议题:' + t.title, seed: 'meeting-topic:' + t.key };
      }, { placeSeed: ppMeeting.place, affinityFn: function (t) {
        if (t.placeArchetype) return 3;
        return I.placeAffinity(ppMeeting, { fiscal: 'fiscal', project: 'project',
          livelihood: 'livelihood', personnel: 'personnel', discipline: 'supervision',
          stability: 'petition', reform: 'direction', emergency: 'emergency' }[t.domain] || t.domain);
      } });
      var proposerRole = kind === 'central' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'polaff', propaganda: 'prop',
           reform: 'office', project: 'vp4', fiscal: 'vp1', livelihood: 'vp3',
           emergency: 'vp3' }[def.domain] || 'office') :
        def.meeting === 'party' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'deputySec', propaganda: 'prop',
           reform: 'deputySec', project: 'head', fiscal: 'exec', livelihood: 'viceSocial' }[def.domain] || 'office') :
        ({ fiscal: 'exec', project: 'viceStanding', livelihood: 'viceSocial',
           emergency: 'policeVice', personnel: 'org' }[def.domain] || 'exec');
      if (proposerRole === role || !I.teamMember(core, proposerRole))
        proposerRole = kind === 'central' ? (role === 'premier' ? 'vp1' : 'office') :
          def.meeting === 'party' ? (I.teamMember(core, 'office') ? 'office' : 'deputySec') : 'exec';
      created.push(MC.createTeamMeetingMatter(core, profile,
        Object.assign({}, def, { proposerRole: proposerRole })));
    }
    if (quota === 1 && !meetingDue) return created;
    /* 主官升级真实化：条线事项处理结果/积压/风险触发的升级事项
     * 先占槽位（主官每月至多2件），池生成只补剩余位置。 */
    var targetReal = quota >= 5 ? 2 : quota >= 3 ? 1 : 0;
    var realMade = 0;
    while (realMade < targetReal) { /* 真实升级是后果链，不被状态供给挤掉 */
      var realEsc = I.createRealEscalationMatter(core, profile, { identityClass: 'team' });
      if (!realEsc) break;
      created.push(realEsc); realMade += 1;
    }
    /* 属地专属事项占班子配额（中央除外）：先占1件，非条线之后
     * 主官再占第2件——替换通用池事项，不同画像属地的收件箱
     * 构成真正不同；非条线每月1件不被挤掉。 */
    var placeTarget = kind === 'central' ? 0 : quota >= 4 ? 2 : quota >= 2 ? 1 : 0;
    var placeMade = 0;
    var makePlace = function () {
      if (placeMade >= placeTarget || openTeam + created.length >= quota) return;
      var placeMatter = MC.createPlaceMatter(core, profile, 'team',
        role === 'secretary' ? 'exec' : role === 'head' ? 'secretary' : 'exec');
      if (placeMatter) { created.push(placeMatter); placeMade += 1; }
    };
    makePlace();
    /* 非条线渠道占班子配额槽位（不加箱）：主官每月1件，
     * 乡镇街道主官每2月1件（另有干部实体事项占属地槽位）。 */
    if (quota >= 2 &&
        MC.nonLineDue(core, profile,
          kind === 'town' || kind === 'street' ? 2 : 1)) {
      var leaderNonLine = MC.createNonLineMatter(core, profile, 'team');
      if (leaderNonLine) created.push(leaderNonLine);
    }
    makePlace();
    var poolKey = kind === 'town' ?
        (role === 'secretary' ? 'townSecretary' : role === 'head' ? 'townHead' : 'townVice') :
      kind === 'street' ?
        (role === 'secretary' ? 'streetSecretary' : role === 'head' ? 'streetHead' : 'streetVice') :
      kind === 'city' && role === 'secretary' ? 'citySecretary' :
      kind === 'city' && role === 'head' ? 'cityHead' :
      kind === 'province' && role === 'secretary' ? 'provSecretary' :
      kind === 'province' && role === 'head' ? 'provHead' :
      kind === 'central' && I.TEAM_MATTER_POOLS[role] ? role :
      I.TEAM_MATTER_POOLS[role] ? role : role === 'viceSocial' ? 'vice' : 'standing';
    var pool = I.TEAM_MATTER_POOLS[poolKey];
    var ppPool = MC.placeProfileFor(profile, null, core && core.seed);
    /* 中央选项尾巴（样本毛病1）：不再四条通用尾巴按 cycle 轮贴。
     * 尾巴池按策略扩到6条、带事项决策对象、主席/总理各有座位
     * 口径，同一尾巴月内限次（used 计数选最少用者）。 */
    var usedCentralTails = {};
    function centralTail(strategy, item, cycle) {
      var obj = item.object || '这件事';
      var pools = {
        robust: role === 'chairman'
          ? ['，主席定调后' + obj + '全国统一执行，例外逐项报批',
             '，' + obj + '的刚性底线与问责尺度一并定清',
             '，' + obj + '先核实绩再定规则，不带病推开',
             '，' + obj + '的人事与责任清单同步公开',
             '，' + obj + '的授权边界写清，省份细化空间留足',
             '，' + obj + '的全国口径与考核挂钩']
          : role === 'premier'
          ? ['，政务院按' + obj + '排序切分盘子，公式公开测算',
             '，' + obj + '的额度与整改挂钩，省份对表交账',
             '，' + obj + '先保刚性与民生，非急需分期排',
             '，' + obj + '的执行节点与资金拨付同步排表',
             '，' + obj + '的部委分工与省份责任一并交账',
             '，' + obj + '按成熟度排序，落选的书面说明']
          : ['，' + obj + '的全国规则与责任清单一并公开',
             '，' + obj + '先定刚性底线，省份细化边界写清',
             '，' + obj + '按统一口径执行，例外逐项报批',
             '，' + obj + '的排序依据与整改清单同步下发',
             '，' + obj + '先核实绩再定规则，不带病推开',
             '，' + obj + '的授权边界与问责尺度一并定清'],
        aggressive: ['，' + obj + '逾期未改的部委省份公开通报',
          '，' + obj + '责任人会上说明，整改不到位问责',
          '，' + obj + '先查数据与执行打折的省份',
          '，' + obj + '不服从统一口径的省份会上说明',
          '，' + obj + '的托请说情一律留痕', ''],
        harmonious: ['，' + obj + '先统一刚性部分，弹性部分留省份细化',
          '，' + obj + '分步推开，每步核验后再扩',
          '，' + obj + '先保底线与急难部分，其余排期',
          '，' + obj + '新老口径设过渡期，节点公开',
          '，' + obj + '先定无争议部分，争议项专题协调', ''],
        delay: role === 'chairman'
          ? ['，' + obj + '等常委会专题研究再定调', '，' + obj + '先观察一个月执行数据',
             '，' + obj + '维持现行口径，下月再议', '，' + obj + '等核查结论齐全再定',
             '，' + obj + '暂缓定案，部委先摸底', '']
          : ['，' + obj + '维持现行口径，下月再议', '，' + obj + '等核查结论齐全再定',
             '，' + obj + '先观察一个月执行数据', '，' + obj + '暂缓定案，部委先摸底',
             '，' + obj + '等常务会专题研究再下发', '']
      };
      var arr = pools[strategy] || [''];
      var start = Math.floor(I.hash(role + '|' + item.kind + '|' + strategy + '|' + cycle) * arr.length);
      var best = arr[start], bestUsed = Infinity;
      for (var i = 0; i < arr.length; i++) {
        var cand = arr[(start + i) % arr.length];
        var used = usedCentralTails[cand] || 0;
        if (used < bestUsed) { bestUsed = used; best = cand; if (!used) break; }
      }
      usedCentralTails[best] = (usedCentralTails[best] || 0) + 1;
      return best;
    }
    var guard = 0;
    while (openTeam + created.length < quota && guard < pool.length * 2) {
      guard += 1;
      /* 池事项按生涯已用账选最少用/最久未用者，画像亲和加权；
       * 不再按月份轮换——平调换属地、换座位都不重置池子。 */
      var openTitles = {};
      I.openMatters(core).forEach(function (m) { openTitles[m.title] = true; });
      created.forEach(function (m) { openTitles[m.title] = true; });
      var item = I.pickCareer(core, pool, function (it) {
        return { kind: 'team-' + it.kind + ':' + it.kind,
          topic: (profile.line || '') + '|' + it.object + ':' + it.kind,
          seed: 'team-pool:' + poolKey + ':' + it.kind };
      }, { record: true, placeSeed: ppPool.place,
        affinityFn: function (it) { return I.placeAffinity(ppPool, it.kind); },
        exclude: function (it) { return !!openTitles[I.fillText(it.title, core, profile, {})]; } });
      if (!item) break;
      var cycle = I.careerCount(core, 'kind', 'team-' + item.kind + ':' + item.kind);
      var seedId = 'team-' + role + '-' + item.kind + '-' + cycle + '-' + created.length + '-' + month;
      if (core.matters.some(function (m) { return m.seedId === seedId; })) continue;
      var extra = {};
      ['sec','head','deputySec','exec','org','prop','superv','polaff','united','office','govOffice',
       'secGen','govDeputySec','chairman','premier','npcChair','npcVice','linjiang',
       'vp1','vp2','vp3','vp4','govSecGen','supervVice','court','proc',
       'viceStanding','policeVice','police','npc','viceAgri','viceIndustry','viceSocial','viceUrban'].forEach(function (r) {
        extra[r] = memberRef(r);
      });
      var member = I.teamMember(core, item.member), ally = I.teamMember(core, item.ally);
      var variantPlaces = MC.variantPlacesFor(core, profile);
      var variant = variantPlaces[(cycle * 3 + created.length) % variantPlaces.length];
      var poolClause = kind === 'central' ? null : I.placeClause(ppPool, item.kind, cycle + Math.floor(I.hash(item.title) * 3));
      var matter = MC.createMatter(core, {
        seedId: seedId, title: I.fillText(item.title, core, profile, extra),
        body: I.fillText(item.body, core, profile, extra) +
          (poolClause ? poolClause.text + '。' : '') + ({ secretary: '书记不定调，下面没人敢动，期限本月内。',
          head: '钱与排序不定，部门就停摆，期限本月内。',
          townSecretary: '村里都看着镇委表态，期限本月内。',
          townHead: '村书记等着镇政府答复，期限本月内。',
          streetSecretary: '社区都看着工委表态，期限本月内。',
          streetHead: '居民等着办事处答复，期限本月内。',
          citySecretary: '区县书记都看着市委表态，期限本月内。',
          cityHead: '钱与指标不定，区县和局长就停摆，期限本月内。',
          provSecretary: '地市书记都看着省委表态，期限本月内。',
          provHead: '分配公式不定，地市和厅局就停摆，期限本月内。',
          chairman: ['主席不定调，部委和省份就各干各的，期限本月内。',
            '常委们等着主席拍板，省份也在看风向，期限本月内。',
            '口径不定，下面执行就各说各话，期限本月内。',
            '主席不表态，部委的请示就一直压着，期限本月内。',
            '方向不定，省份考核与排序都没法排，期限本月内。',
            '这事只能主席定，拖下去传言先满天飞，期限本月内。'][Math.floor(I.hash(seedId + '|tail') * 6)],
          premier: ['全国盘子与排序不定，部委和省份就停摆，期限本月内。',
            '总理不定顺序，副总理们没法分盘子，期限本月内。',
            '账算不清，省份全年安排就悬着，期限本月内。',
            '常务会不定，部委请示一直压在政务院，期限本月内。'][Math.floor(I.hash(seedId + '|tail') * 4)]}[poolKey] || '期限本月内。'),
        source: 'team-' + item.kind, identityClass: 'team', dualRole: role, kind: 'matter', weight: 2,
        urgency: 78 + Math.floor(I.hash(seedId) * 14), impact: 66 + Math.floor(I.hash(seedId + 'i') * 20),
        seatProfileId: profile.id,
        seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
        seedLine: profile.line, inboxSourceKind: 'team-' + item.kind, attentionCost: 1,
        resources: { attention: 1 }, deadlineMonth: month + 2,
        actors: [{ role: 'team-member', name: I.memberLabel(member) },
          { role: 'team-member', name: I.memberLabel(ally) }],
        context: { object: item.object, opponent: I.memberLabel(member), resource: '班子议程',
          sticking: '班子意见与责任边界', deadlineText: '本月内', decisionObject: '怎么定' },
        team: { kind: item.kind, memberRole: item.member, allyRole: item.ally },
        complication: poolClause ? poolClause.axis : null, place: ppPool.place,
        options: I.teamOptions('member', { object: item.object,
          robust: I.fillText(item.robust, core, profile, extra) + (cycle ?
            (kind === 'central' ? centralTail('robust', item, cycle)
              : ['，先在' + variant + '落地', '，' + variant + '先行试点并公示节点',
                 '，责任人名单与节点一并公示', '，先保' + variant + '急难部分'][cycle % 4]) : ''),
          aggressive: I.fillText(item.aggressive, core, profile, extra) + (cycle ?
            (kind === 'central' ? centralTail('aggressive', item, cycle)
              : ['，逾期通报', '，不留排队口子', '，责任人会上说明', ''][cycle % 4]) : ''),
          harmonious: I.fillText(item.harmonious, core, profile, extra) + (cycle ?
            (kind === 'central' ? centralTail('harmonious', item, cycle)
              : ['，先保无争议部分', '，分两批兑现', '，' + variant + '先行', ''][cycle % 4]) : ''),
          delay: I.fillText(item.delay, core, profile, extra) + (cycle ?
            (kind === 'central' ? centralTail('delay', item, cycle)
              : ['，' + variant + '先维持现状', '，等条件成熟再启动',
                 '，下月再议', '，先观察一个月'][cycle % 4]) : ''),
          robustTeam: [{ role: item.member, delta: 2 }, { role: item.ally, delta: 1 }],
          aggressiveTeam: [{ role: item.member, delta: -3 }],
          harmoniousTeam: [{ role: item.member, delta: 3 }, { role: item.ally, delta: 1 }],
          delayTeam: [{ role: item.member, delta: -2 }] }).sort(function (a, b2) {
          /* 选项顺序按事项轮换，不让玩家背位置 */
          var order = { robust: 0, aggressive: 1, harmonious: 2, delay: 3 };
          var shift = Math.floor(I.hash(seedId + '|optorder') * 4);
          return ((order[a.strategy] + shift) % 4) - ((order[b2.strategy] + shift) % 4);
        })
      });
      I.applyPlaceEffects(matter, ppPool);
      created.push(matter);
    }
    created.forEach(function (m) { I.recordRepetition(core, m); });
    return created;
  };

  /* 乡镇/街道科员属地处境：动词是查清、初审、汇报、留痕，不拍板。 */
  I.TERRITORIAL_STAFF_POOLS = {
    town: [
      { kind: 'village', title: '包村走访：低保户情况核实', object: '低保核实',
        body: '包村走访发现一户低保户子女已就业，村干部说先别动名单，县民政局下月抽查。',
        robust: '入户核实收入，留痕后报镇里复核', aggressive: '直接建议取消并通报村里',
        harmonious: '先核实情况，宽限期后再调整', delay: '先不报，等抽查来了再说' },
      { kind: 'land', title: '征地丈量：村民对面积有异议', object: '征地丈量',
        body: '征地丈量时两户村民对面积有异议，村书记催签字，副镇长让你先把表交上去。',
        robust: '复测并拍照留痕，异议写进附表上报', aggressive: '按原面积上报，异议不记录',
        harmonious: '先签无争议户，争议户复测后再签', delay: '丈量表先压着，等村民想通' },
      { kind: 'safety', title: '小作坊隐患排查记录', object: '隐患排查',
        body: '排查发现小作坊消防通道堵死，业主是村里能人，镇里要求隐患月底清零。',
        robust: '拍照登记并下整改单，报副镇长督办', aggressive: '直接上报县应急局要求停产',
        harmonious: '先清通道，其余隐患限期改', delay: '记录先写已整改，下月再看' },
      { kind: 'petition', title: '信访件初核：集体资产出租', object: '信访初核',
        body: '县纪委转来信访件：村集体资产低价出租。材料缺口大，镇纪委让你一周内反馈初核。',
        robust: '调合同与账目，初核意见留痕上报', aggressive: '直接建议问责村书记',
        harmonious: '先核合同程序，价格问题请评估', delay: '材料先放着，等村里补齐' }
    ],
    street: [
      { kind: 'grid', title: '网格走访：独居老人情况核实', object: '网格走访',
        body: '网格走访发现独居老人子女失联，社区书记说先别上报，街道下月考核网格办结率。',
        robust: '入户核实并登记，报社区与街道复核', aggressive: '直接上报县民政局要求安置',
        harmonious: '先联系亲属与志愿者结对，再上报', delay: '先不报，等考核过了再说' },
      { kind: 'relief', title: '救助初审：材料与实际对不上', object: '救助初审',
        body: '救助初审材料显示无收入，走访发现申请人在商圈摆摊，社区干部催你签字。',
        robust: '复核收入并留痕，初审意见如实上报', aggressive: '直接退回并通报社区',
        harmonious: '先核实摆摊收入，再定初审意见', delay: '材料先压着，等申请人补齐' },
      { kind: 'property', title: '物业投诉登记：电梯停运', object: '物业投诉',
        body: '小区电梯停运三天，居民堵社区要求街道接管，物业说维修基金没批下来。',
        robust: '登记诉求并拍照，报副主任协调住建局', aggressive: '直接上报要求处罚物业',
        harmonious: '先协调临时维修，基金手续同步办', delay: '登记先放着，等物业自己修' },
      { kind: 'safety', title: '九小场所隐患排查记录', object: '隐患排查',
        body: '排查发现餐饮店燃气隐患，业主说街道没执法权管不着，隐患月底要清零。',
        robust: '拍照登记并下提示单，报副主任上报县局', aggressive: '直接上报县应急局要求停业',
        harmonious: '先改燃气隐患，其余限期改', delay: '记录先写已整改，下月再看' }
    ]
  };
  MC.ensureTerritorialStaffSupply = function (core, profile) {
    var kind = I.teamKind(profile);
    if ((kind !== 'town' && kind !== 'street') || profile.seat !== 'staff') return [];
    var month = Math.max(1, core.month || 1);
    var open = I.openMatters(core).filter(function (m) {
      return m.source && m.source.indexOf('territorial-') === 0 && !MC.isReturnMatter(m);
    }).length;
    var pool = I.TERRITORIAL_STAFF_POOLS[kind], created = [], guard = 0;
    /* 科员 5 选 3：状态供给 2 件 + 属地承办 3 件装满 5 件箱
     * （村/社区干部件隔月另入，装箱时按优先级取舍）。 */
    var staffTarget = Math.max(2, (profile.inboxSize || 5) - 2);
    while (open + created.length < staffTarget && guard < pool.length * 2) {
      guard += 1;
      var item = I.pickCareer(core, pool, function (it) {
        return { kind: 'territorial-' + it.kind + ':' + it.kind, topic: 'territorial|' + it.object + ':' + it.kind };
      }, { record: true });
      var seedId = 'territorial-' + kind + '-staff-' + item.kind + '-' + month + '-' + created.length;
      if (core.matters.some(function (m) { return m.seedId === seedId; })) continue;
      var staffRoster = MC.grassrootsCadresFor(core, profile);
      var staffCadre = staffRoster ? I.pickCadre(core, profile) : null;
      created.push(MC.createMatter(core, {
        seedId: seedId, title: item.title,
        body: (staffCadre ? staffCadre.title + staffCadre.name + '在场：' : '') +
          item.body + '期限本月内。',
        grassroots: staffCadre ? { cadreId: staffCadre.id, cadreName: staffCadre.name,
          cadreTitle: staffCadre.title, unit: staffCadre.unit, form: 'staff-matter',
          rosterKey: staffRoster.key } : null,
        actors: staffCadre ? [{ role: 'grassroots-cadre',
          name: staffCadre.title + staffCadre.name }] : [],
        source: 'territorial-' + item.kind, kind: 'matter', weight: 2,
        urgency: 74 + Math.floor(I.hash(seedId) * 14), impact: 55,
        seatProfileId: profile.id,
        seat: { line: profile.line, band: profile.band, kind: 'staff', scope: profile.scope },
        seedLine: profile.line, inboxSourceKind: 'territorial-' + item.kind, attentionCost: 1,
        resources: { attention: 1 }, deadlineMonth: month + 2,
        context: { object: item.object, opponent: '村/社区干部', resource: '属地记录',
          sticking: '初审与留痕', deadlineText: '本月内', decisionObject: '怎么核实上报' },
        options: I.teamOptions('member', { object: item.object, robust: item.robust,
          aggressive: item.aggressive, harmonious: item.harmonious, delay: item.delay })
      }));
    }
    created.forEach(function (m) { I.recordRepetition(core, m); });
    return created;
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
