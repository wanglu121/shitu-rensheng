/* ============================================================================
 * L2-services/matter-scene.js —— 预生成场景库接线（民政线首批，2026-12-23）
 * ----------------------------------------------------------------------------
 * wang 批准路线：离线预生成完整场景（整段正文+整组选项+回执都是成品
 * 文本），运行时只换 {人名}{地名}{数字} 占位符，不拼句子。民政 27 个
 * 部门内原型各 60 件（L5-content/scene-mca.js，由
 * _dev/scene-lib/build-mca-lib.js 从入库版 md 生成）。
 *
 * 接管口径（不混供）：座位命中原型时，普通收件箱供给全部由本库
 * 按定额抽件（科员4、负责人6+1会议、班子6+2会议、副国及以上4+4，会议走定额
 * 会议补额）——旧种子（ensureSeedSupply）、状态驱动、非条线、
 * 村社区干部、属地科员、班子填充等旧拼接供给对该座位停供
 * （buildAgenda 按 scenePrototypeFor 分流）。保留的机制通道
 * （不是文本供给池）：项目节点（政绩来源）、突发层、离任交接、
 * 处置回报/后果链、必办派生、组织议题、运行简报。
 * 座位池（2026-12-25 扩库接管，wang 纠正：乡镇/街道不是部门
 * 条线，只是按同样方式分原型补事件，接线按座位池不进条线注册）：
 * 乡镇三原型各120件、街道三原型各60件、县/市/省班子五原型各
 * 60件、中央四原型各120件（scene-v2-local.js），映射见
 * sceneLocalPrototypeFor，优先于部门条线原型（乡镇各办中心座位
 * 不再按对口条线抽件）。供给账（新鲜消耗，机制件占格时更久）：
 * 乡镇科员120/4=30月、负责人与委员会成员120/6=20月；街道
 * 60/4=15月、60/6=10月；县市省班子60/6=10月；中央120/6=20月。
 * 未命中座位（中央委员部长/两高/民大副主任等非四原型席位、
 * 闲置岗）旧供给不变。
 *
 * 兼职双重身份（2026-12-25 wang 定：两边池、主多兼少）：兼职
 * 座位不再只出一个池——主身份池与兼职池按 4:2 分定额 6 件
 * （机制件占格时按剩余预算同比例，见 ensureSceneSupply 分池
 * 配额）。普通常委池按分口过滤（宣传/统战件只给本口常委，
 * 组织/纪委/秘书长只抽班子通用件，别口件不进箱）；政府副职池
 * 按分管条线过滤；乡镇/街道委员会池按角色标题分池（书记只抽
 * 书记件、镇长/街道主任只抽正职件，不再同池串角色）。高配走
 * 下级主官主池+上级班子兼职池。过滤保留原 seedId（源原型+
 * 件号），生涯已用账不重洗。
 *
 * 抽件与循环：生涯已用账（core.careerUsed.seed）记每件抽取次数与最近
 * 月份，跨座位/属地继承。未抽过的先抽；60 件抽完后按「次数少、最近
 * 抽取早」循环复用（同件在箱未结时不重复抽）。60 件按每月约 4-6 件
 * 新鲜消耗约撑 11-15 个月，循环间隔即一轮全库——库加厚后自动拉长。
 *
 * 身份/串口收口（2026-12-29）：副职双池兼职侧主官池逐件过
 * 身份门（不足主池补）、身份门词表补正职口吻语境模式、
 * gov-deputy 按正文自述分管口过滤、内设只抽本级子池
 * （中央276合并池拆科/处/司+shared职级门）、标题内部标记
 * 填充时剥离、补位守 shared 半箱与主兼配比（放宽顺序：
 * 重复冷却→主兼配比→shared）、极小金额记一位小数/元、
 * 占余额/占月结余百分比按真值重算（高置信模式）。
 *
 * 效果映射：成品选项无 strategy/effects 字段。按选项文本关键词分类
 * 到现有四档策略（robust/aggressive/harmonious/delay，见
 * sceneStrategyFor），效果数值以 I.generatedEffects 为底（绩效/信任/
 * 班子/口碑/风险与旧供给同口径），再按选项动作做小幅修正（入户核实
 * 增信任口碑、上报请示降绩效增班子、试点分批降风险、冻结追回增
 * 风险等，见 sceneEffectsFor），避免同档选项数值完全相同。政绩不从
 * 选项点击产生（applyEffects 本就拒绝 option.achievement），仍只走
 * 项目核验。回执文本挂在 option.receipt，resolveInstance 优先用它
 * 作办理结果。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};

  /* 面板标注 sidecar 按层拆分（2027-01-01）：annotations-town/street/
   * county.js（后续 city/province/central 同理）各自注册
   * content.panelAnnotationLayers.<层> 并合并进旧键 panelAnnotations；
   * 供给层取标注前再幂等合并一次，迟加载的层同样生效，旧键口径不变。 */
  function panelAnnotations() {
    var C = ST.content || {};
    var layers = C.panelAnnotationLayers;
    if (!layers) return C.panelAnnotations;
    var all = C.panelAnnotations = C.panelAnnotations || {};
    Object.keys(layers).forEach(function (layer) {
      var ann = layers[layer] || {};
      Object.keys(ann).forEach(function (k) { all[k] = ann[k]; });
    });
    return all;
  }

  /* 多线注册表（2026-12-24 wang 批准15线接线）：线 id 与 salary
   * DEPT_LINES 一致；content 为 L5-content/scene-<line>.js 挂载名，
   * 库未加载的线不接管（旧供给不变），逐批上线不混供。部门名
   * 判定走 institutions 专有词表；乡镇内设对口见 TOWN_INNER_LINES，
   * 仅座位池库未加载时作部门线回落（乡镇/街道
   * 座位常态由座位池接管，不进条线注册）。 */
  var SCENE_LINES = {
    mca: { content: 'sceneMca',
      resource: '民政专项资金' },
    fin: { content: 'sceneFin',
      resource: '财政资金' },
    housing: { content: 'sceneHousing',
      resource: '住建专项资金' },
    edu: { content: 'sceneEdu',
      resource: '教育专项资金' },
    health: { content: 'sceneHealth',
      resource: '卫生健康专项资金' },
    hrss: { content: 'sceneHrss',
      resource: '就业社保专项资金' },
    dev: { content: 'sceneDev',
      resource: '发改专项资金' },
    tech: { content: 'sceneTech',
      resource: '技术发展专项资金' },
    natres: { content: 'sceneNatres',
      resource: '自然资源专项资金' },
    transport: { content: 'sceneTransport',
      resource: '交通专项资金' },
    agri: { content: 'sceneAgri',
      resource: '农业专项资金' },
    water: { content: 'sceneWater',
      resource: '水利专项资金' },
    mee: { content: 'sceneMee',
      resource: '生态环境专项资金' },
    culture: { content: 'sceneCulture',
      resource: '文旅专项资金' },
    mem: { content: 'sceneMem',
      resource: '应急专项资金' },
    zongzhi: { content: 'sceneZongzhi',
      resource: '基层治理工作经费' },
    justice: { content: 'sceneJustice',
      resource: '司法专项资金' },
    /* v2 新线（2026-12-25 wang 抽读过关）：政府剩余8+党委8+法检民大，
     * 16 原型（四级×经办/内设正副/部门副/部门正），库在
     * L5-content/scene-v2-*.js 挂 ST.content.sceneV2[line]。 */
    govOffice: { v2: true, resource: '机关运行经费' },
    data: { v2: true, resource: '数据统计专项资金' },
    fsr: { v2: true, resource: '金融国资监管资金' },
    pub: { v2: true, resource: '公安专项资金' },
    audit: { v2: true, resource: '审计专项资金' },
    tax: { v2: true, resource: '税务专项资金' },
    tobacco: { v2: true, resource: '烟草专卖资金' },
    power: { v2: true, resource: '电网建设资金' },
    org: { v2: true, sys: 'party', resource: '组织工作经费' },
    prop: { v2: true, sys: 'party', resource: '宣传工作经费' },
    united: { v2: true, sys: 'party', resource: '统战工作经费' },
    polaff: { v2: true, sys: 'party', resource: '政法工作经费' },
    office: { v2: true, sys: 'party', resource: '机关运行经费' },
    policy: { v2: true, sys: 'party', resource: '政研工作经费' },
    cyber: { v2: true, sys: 'party', resource: '网信工作经费' },
    superv: { v2: true, sys: 'disc', resource: '纪检监察工作经费' },
    court: { v2: true, sys: 'court', resource: '审判业务经费' },
    proc: { v2: true, sys: 'procuratorate', resource: '检察业务经费' },
    npc: { v2: true, sys: 'peoplecongress', resource: '民大工作经费' }
  };
  /* 乡镇内设对口词表（专有词表，不用正则）：内设名 -> 对口条线。
   * 仅座位池库未加载时作部门线回落；共享内设名对应多线，
   * 无 line 时只认民政历史口径（见 scenePrototypeFor）。 */
  /* 乡镇归口（2026-12-30 wang批准）：16条线题材池归7内设机构，
   * 假座位（中心校/文化站/司法所/自然资源所/人社所/水利站）作废，
   * 题材保留。综合治理办暂无题材池，待新写。 */
  var TOWN_INNER_LINES = {
    '社会事务办公室': ['mca', 'health', 'edu', 'culture'],
    '经济发展办公室': ['dev', 'fin', 'housing', 'tech', 'transport', 'natres'],
    '农业农村服务中心': ['agri', 'water'],
    '综合行政执法队': ['mee'],
    '平安建设办公室': ['mem', 'justice'],
    '便民服务中心': ['hrss'],
    '综合治理办公室': ['zongzhi'],
  };
  /* 部门名 -> 条线：走 institutions 专有词表（line id 枚举 +
   * deptName 显式映射），座位 line 与词表判定不一致不接管。 */
  function deptLineOf(name) {
    var I = ST.cfg && ST.cfg.institutions;
    return I && I.lineOf ? I.lineOf(name) : null;
  }
  function sceneLibFor(line) {
    var reg = SCENE_LINES[line];
    if (!reg || !ST.content) return null;
    if (reg.v2) return (ST.content.sceneV2 || {})[line] || null;
    return ST.content[reg.content] || null;
  }
  function sceneLib() { return sceneLibFor('mca'); }
  MC.sceneLibLoaded = function (line) {
    return line ? !!sceneLibFor(line)
      : Object.keys(SCENE_LINES).some(function (l) { return sceneLibFor(l); });
  };
  MC.sceneLinesLoaded = function () {
    return Object.keys(SCENE_LINES).filter(function (l) {
      return sceneLibFor(l);
    });
  };

  /* ---- 分口分类与双池构造（兼职主多兼少，2026-12-25） ----
   * 分类只看标题（正文常提别部门，拿正文分口必串口）。通用件=
   * 常委会票/包案/分管评价/分工协调等任何常委都要办的事；
   * 宣传、统战、政法口件只进本口常委的兼职池。 */
  var STANDING_PROP = /宣传|舆情|文明|融媒体|广播|图书馆|文化|非遗|县志|市志|省志|标语|宣讲|新闻|媒体|出版|院团|纪念馆|博物馆|直播|主播|广告|电影|文艺|理论|谣言|辟谣|汇报片|文旅|预警信息|事故通报|主题报道|舆论/;
  var STANDING_UNITED = /统战|商会|民营|企业家|企业诉求|企业反映|宗教|新阶层|客商|聚居|侨|民族|自由职业|各界人士|非公|留学|人才联谊|社会组织/;
  var STANDING_POL = /政法|司法救助|律师|调解员|涉法|法治副校长|平安建设|网格/;
  var STANDING_ORG = /组织工作|组织部|选派分歧/;
  var STANDING_SUPERV = /纪委|监察|巡察/;
  MC.standingPortOf = function (scene) {
    var t = String((scene && scene[0]) || '');
    var prop = STANDING_PROP.test(t), united = STANDING_UNITED.test(t);
    if (prop && united) return 'both';
    if (prop) return 'prop';
    if (united) return 'united';
    if (STANDING_POL.test(t)) return 'polaff';
    if (STANDING_ORG.test(t)) return 'org';
    if (STANDING_SUPERV.test(t)) return 'superv';
    return 'generic';
  };
  /* 政府副职/副总理池按分管条线分口：标题命中条线关键词才算
   * 该口件；分管部门评价/人选/汇报/考核申诉/包案等是副职通用
   * 件。无命中且非通用式样的件按通用处理（标题口径之外的
   * 跨口协调本就是副职活），但命中别口的件绝不进箱。 */
  var DEPUTY_LINE_RULES = [
    ['fin', /财政|预算|转移支付|平台债务|债务风险|债务置换|债务化解|财政调度/],
    ['dev', /立项|项目库|招商|产业转移|开发区|飞地|重大项目|基建投资|园区.*分成|引资/],
    ['fsr', /产业基金|国企|省属企业|市属企业|金融|薪酬考核|工资总额|货币政策/],
    ['tax', /税收|减税/],
    ['data', /统计|数字政府|政务数据|数据共享/],
    ['tech', /科技|半导体|制造业|工业用地|新能源车|科创|孵化器|通信基站|产业试点|产业园|园区蒸汽|化工园区/],
    ['power', /电力|能源|煤电|充电桩|迎峰度夏|油气|新能源消纳/],
    ['agri', /农业农村局|农田|粮食|生猪|菜篮子|农产品|养殖|种业|收储|农业|耕地保护/],
    ['water', /水库|水利|河道|供水|饮用水|水网|灌区|采砂|水源地/],
    ['natres', /自然资源局|用地|土地指标|矿山|耕地|房地产/],
    ['mee', /环保|污染|污水|垃圾|生态|水质|大气|督察整改|养殖污染/],
    ['housing', /住建局|小区|住房|棚改|供暖|燃气|停车|保交楼|住宅|老旧小区|供热/],
    ['transport', /交通局|交通|公交|大桥|港口|物流|铁路|高速公路|县道|道路|索道/],
    ['edu', /教育局|高校|学位|教师|学校|职业教育|学科|校车/],
    ['health', /医院|医保|疾控|药品|医共体|卫生院|食品安全/],
    ['mca', /民政局|养老|照护|托育|救助|特困|退役军人|慈善|供养/],
    ['hrss', /就业|社保|技能培训|养老金|人才公寓|职称/],
    ['culture', /文旅局|景区|文物|体育|文旅|文化/],
    ['mem', /应急|消防|地震|安全生产|安全隐患|安全整治|防汛|化工厂|化工园区安全/],
    ['pub', /公安|反诈|命案|走私|禁毒|治安/],
    ['justice', /法律服务|司法|矫正|律师|调解/],
    ['audit', /审计/],
    ['govOffice', /政务服务|公共资源交易|窗口排队|跨省通办|行政审批/]
  ];
  var DEPUTY_GENERIC = /分管部门|分管厅局|分管领域|向.*汇报|考核指标|考核.*申诉|考核禀赋|迎检|包案|信访接待|通气|磨合|人选意见|评价意见|考察意见|分工|常务会|副职人选|正职评价|分管口|经济形势|经济运行|试点名单|预算盘子|预算压减|预算申报|迎检数据|数据把关|数据争议/;
  MC.deputySceneLinesOf = function (scene) {
    var t = String((scene && scene[0]) || '');
    if (DEPUTY_GENERIC.test(t)) return null; /* null=通用件 */
    var lines = DEPUTY_LINE_RULES.filter(function (r) {
      return r[1].test(t);
    }).map(function (r) { return r[0]; });
    return lines.length ? lines : null;
  };
  /* 副总理四席分工已定，正文若明写“你分管……”，以正文分口为准。
   * 只看标题会把试点名单、人选意见、经济形势等通用式样误放给四席，
   * 出现分管教科文卫的副总理办工业试点、分管农业水利的办专项债。
   * 正文未明写分口时才回落标题规则；跨席协调件正文也会写清牵头口。 */
  MC.vicePremierSceneLinesOf = function (scene) {
    var body = String((scene && scene[1]) || '');
    var head = body.slice(0, 80);
    /* 新分口（2026-12-29定版）：vp1发改财政生态/vp2金融商务/
     * vp3农业水利民生/vp4工业应急市场。旧池期过滤用。 */
    if (/你分管(?:发改|财政|生态|教育|科技|税务|统计)/.test(head) ||
        /你分管的(?:发改|财政|生态|教育|科技|税务|统计)/.test(head))
      return ['dev', 'fin', 'tax', 'audit', 'edu', 'tech', 'data', 'mee'];
    if (/你分管(?:金融|商务|自然资源|住建|交通|海关)/.test(head) ||
        /你分管的(?:金融|商务|自然资源|住建|交通|海关)/.test(head))
      return ['fsr', 'natres', 'housing', 'transport'];
    if (/你分管(?:农业|水利|卫生|民生|民政|人力|文化)/.test(head) ||
        /你分管的(?:农业|水利|卫生|民生|民政|人力|文化)/.test(head))
      return ['agri', 'water', 'health', 'mca', 'hrss', 'culture', 'tobacco'];
    if (/你分管(?:工业|应急|国资|市场)/.test(head) ||
        /你分管的(?:工业|工信|应急|国资|市场)/.test(head) ||
        /压在你分管的(?:工业|应急)/.test(head))
      return ['tech', 'mem', 'power', 'data'];
    return MC.deputySceneLinesOf(scene);
  };
  function entriesOf(proto) {
    return (proto.scenes || []).map(function (entry0, i) {
      if (entry0 && entry0.scene)
        return { scene: entry0.scene, srcKey: entry0.srcKey || proto.key,
          no: entry0.no || i + 1, shared: !!entry0.shared,
          part: entry0.part, identity: entry0.identity,
          proto: entry0.proto || proto };
      return { scene: entry0, srcKey: proto.key, no: i + 1 };
    });
  }
  /* 过滤池：保留源原型 key 与件号（seedId 不变），filter 标记
   * 进议程签名与清退比对，换分口时旧别口未结件清退。 */
  function filterProto(proto, pred, filterName) {
    if (!proto) return null;
    var kept = entriesOf(proto).filter(function (e) {
      return pred(e.scene);
    });
    if (!kept.length) return null;
    var out = Object.create(proto);
    out.scenes = kept; out.filter = filterName;
    /* shared 件保留 shared 来源原型（sceneLib 记 shared/<池>），
     * 过滤主官池时不把 shared 件改记成主官池件。 */
    kept.forEach(function (e) { if (!e.shared) e.proto = out; });
    return out;
  }
  /* 绝对时间断言过滤（2026-12-30 wang 截图）：人社部科员池
   * 「失业保险参保扩面进度分省参差」正文写死「本年已过8个月、
   * 剩余4个月」，抽选不看日历月，五月就抽到。只认绝对断言：
   * 「本年/今年已过X个月」指本年已过 X 个整月，当前日历月
   * m = X+1（五月时已过4个整月；已过8个月即九月，剩余含当
   * 月4个月与之自洽）；「本年/今年还剩/剩余Y个月」含当月，
   * m = 13-Y。两式同现须同时成立。无日历信息（state/date
   * 缺失）放行不误杀——core.month 是生涯绝对月数、起始月未
   * 必一月，不能拿来推日历月。上半年/下半年/年底/季度等未来
   * 指涉词不滤，全库此类多为合法前瞻，一刀切伤供给。内容文
   * 件是生成物（勿手改），过滤放抽选层，被滤件当月不进候选、
   * 抽取次数不涨，到对应月份仍可抽。 */
  MC.sceneTimeAssertionPasses = function (scene, date) {
    var m = date && date.m;
    if (!scene || !(m >= 1 && m <= 12)) return true;
    var text = String(scene[0] || '') + String(scene[1] || '');
    var elapsed = /(?:本年|今年)已过(\d+)个月/.exec(text);
    if (elapsed && m !== Number(elapsed[1]) + 1) return false;
    var remain = /(?:本年|今年)(?:还剩|剩余)(\d+)个月/.exec(text);
    if (remain && m !== 13 - Number(remain[1])) return false;
    return true;
  };
  function localProto(pool, role) {
    var lib = ST.content && ST.content.sceneV2 &&
      ST.content.sceneV2[pool];
    if (!lib) return null;
    var proto = (lib.prototypes || []).filter(function (p) {
      return p.key === role || p.role === role;
    })[0];
    if (!proto) return null;
    proto = Object.create(proto);
    proto.line = pool; proto.v2 = true; proto.local = true;
    return proto;
  }
  /* 条线主官池（兼职座位的主身份/兼职身份取件用，绕开班子
   * 席位排除——组织部长兼常委的主池就是组织部部长池）。 */
  function lineRoleProto(line, band, role) {
    var lib = sceneLibFor(line);
    if (!lib || !lib.prototypes) return null;
    var key = SCENE_LINES[line].v2 ? band + '-' + role
      : band + '-' + line + '-' + role;
    var proto = lib.prototypes.filter(function (p) {
      return p.key === key;
    })[0];
    if (!proto) return null;
    proto = Object.create(proto);
    proto.line = line;
    if (SCENE_LINES[line].v2) proto.v2 = true;
    /* 双池主官池并入部门通用共享池（2026-12-25 全座位验重复：
     * 主池仅30件、36月全重复50-60%）。但 shared 正职池是按
     * 部门正职（县级即县局长）座位写的，组织部长/副县长等
     * 双池座位并非该身份：本地双池的 shared 在 withLocalShared
     * 身份门统一剥离后只重并身份中性件（副职兼公安局长是真
     * 部门正职除外）；中央部门正职/民大内设在此直接按身份
     * 对口与否并入（见 withSharedPool 民大过滤）。 */
    return withSharedPool(proto, band, role);
  }
  function lineChiefProto(line, band) {
    return lineRoleProto(line, band, 'chief');
  }
  /* 中央民大专委会/工委会正副职是内设座位（主任委员/副主任委员/
   * 工委主任/工委副主任），标题/部门专有词表映射innerChief/
   * innerVice；常委会主任/副主任不在此列（npcChair/npcVice席）。 */
  function npcCentralInnerProto(profile) {
    var title = String(profile.title || '');
    var dept = String(profile.deptName || profile.dept ||
      (profile.org && profile.org.top) || '');
    if (!(profile.line === 'npc' || /民众代表大会|民大/.test(dept + title)))
      return null;
    if (/副主任委员/.test(title))
      return lineRoleProto('npc', 'central', 'innerVice');
    if (/主任委员/.test(title))
      return lineRoleProto('npc', 'central', 'innerChief');
    if (/工作委员会|专门委员会/.test(dept) &&
        !/常务委员会$/.test(dept) && !/常委会/.test(title)) {
      if (/副主任/.test(title))
        return lineRoleProto('npc', 'central', 'innerVice');
      if (/主任/.test(title))
        return lineRoleProto('npc', 'central', 'innerChief');
    }
    return null;
  }
  /* 双池复合原型：主池 share 2/3、兼职池 1/3（6 件=4+2）。
   * 每件 entry 带 part/proto/identity，抽件按池配额、事项按
   * 来源池记 sceneLib 与身份账。 */
  function dualProto(main, concurrent, mainLabel, concLabel) {
    if (!main) return concurrent;
    if (!concurrent) return main;
    var scenes = [];
    [[main, 0, 'main'], [concurrent, 1, 'concurrent']].forEach(
      function (part) {
        entriesOf(part[0]).forEach(function (e) {
          scenes.push({ scene: e.scene, srcKey: e.srcKey, no: e.no,
            part: part[1], shared: !!e.shared,
            proto: e.shared ? e.proto : part[0], identity: part[2] });
        });
      });
    return { key: main.key + '+' + concurrent.key,
      name: (mainLabel || main.name) + '兼' + (concLabel || concurrent.name),
      band: main.band, line: main.line, v2: main.v2, local: main.local,
      scenes: scenes, dual: true,
      parts: [
        { proto: main, share: 2 / 3, identity: 'main',
          label: mainLabel || main.name },
        { proto: concurrent, share: 1 / 3, identity: 'concurrent',
          label: concLabel || concurrent.name }
      ] };
  }
  function standingProtoFor(kind, port) {
    return filterProto(localProto('teams-' + kind, 'standing'),
      function (scene) {
        var p = MC.standingPortOf(scene);
        return p === 'generic' || p === port ||
          (p === 'both' && (port === 'prop' || port === 'united'));
      }, 'standing:' + port);
  }
  /* 政府副职正文自述分管口（2026-12-29 串口修复）：标题分口
   * 滤不掉正文「我分管工业商贸/我管交通这一口/城建这摊在我
   * 分管范围里/分管教科文卫的副市长是我/（原N·分管交通）」——
   * 分管农业的副市长抽到自述分管工业的件即身份串口。自述段
   * 按专有词表映射条线，与玩家 portfolioLines 无交集即排除；
   * 无自述或自述只是「我分管的6个部门/重点项目」等通用段
   * 放行（仍过标题分口）。词表按合并职能：商务/市场秩序归
   * 发改、医保归卫健口径在 health 规则内、工业归 tech。 */
  var PORTFOLIO_SELF_RULES = [
    ['dev', /发展改革|发改|招商|商务|市场秩序|市场监管/],
    ['fin', /财政/], ['fsr', /金融|国资/], ['tax', /税务|税收/],
    ['audit', /审计/], ['data', /统计|数据/],
    ['govOffice', /政务服务/],
    ['tech', /工业|科技|工信/], ['power', /能源|电力/],
    ['mem', /应急|安全生产/], ['agri', /农业|粮食/],
    ['water', /水利/], ['mee', /生态环境|环保/],
    ['natres', /自然资源/], ['housing', /住房城乡建设|住建|城建|供暖/],
    ['transport', /交通/], ['edu', /教育/],
    ['health', /卫生|医保/], ['mca', /民政|退役军人/],
    ['hrss', /人力资源|社会保障|社保|就业/],
    ['culture', /文化旅游|文旅|文化|体育/],
    ['pub', /公安/], ['justice', /司法/],
    ['polaff', /政法/]
  ];
  MC.deputySelfLinesOf = function (scene) {
    var title = String((scene && scene[0]) || '');
    var body = String((scene && scene[1]) || '');
    var segs = [];
    var m;
    var titleMark = title.match(/分管([^）]{2,14})）\s*$/);
    if (titleMark) segs.push(titleMark[1]);
    var re1 = /我分管(?:的)?([^，。；：]{2,18}?)(?=这一口|并协同|，|。|；|：|$)/g;
    while ((m = re1.exec(body))) segs.push(m[1]);
    var re2 = /我管([^，。；]{2,18}?)这一口/g;
    while ((m = re2.exec(body))) segs.push(m[1]);
    var re3 = /([^，。；]{2,20}?)这摊在我分管范围里/g;
    while ((m = re3.exec(body))) segs.push(m[1]);
    var re4 = /分管([^，。；]{2,18}?)的副(?:市长|县长|省长)是我/g;
    while ((m = re4.exec(body))) segs.push(m[1]);
    var lines = [];
    segs.forEach(function (seg) {
      /* 通用自述不认口：我分管的6个部门/领域/工作/重点项目。 */
      if (/^\d|部门|领域|工作|范围|权限|^内|重点项目|指标|项目$/.test(seg))
        return;
      if (/教科文卫/.test(seg)) {
        ['edu', 'tech', 'culture', 'health'].forEach(function (l) {
          if (lines.indexOf(l) < 0) lines.push(l);
        });
        return;
      }
      if (/常务|综合口/.test(seg)) {
        ['fin', 'dev', 'fsr', 'mem'].forEach(function (l) {
          if (lines.indexOf(l) < 0) lines.push(l);
        });
      }
      PORTFOLIO_SELF_RULES.forEach(function (r) {
        if (r[1].test(seg) && lines.indexOf(r[0]) < 0)
          lines.push(r[0]);
      });
    });
    return lines.length ? lines : null;
  };
  function govDeputyProtoFor(kind, lines) {
    return filterProto(localProto('teams-' + kind, 'gov-deputy'),
      function (scene) {
        var ls = MC.deputySceneLinesOf(scene);
        if (ls && !(lines || []).some(function (l) {
          return ls.indexOf(l) >= 0;
        })) return false;
        var self = MC.deputySelfLinesOf(scene);
        return !self || (lines || []).some(function (l) {
          return self.indexOf(l) >= 0;
        });
      }, 'gov-deputy:' + (lines || []).join(',') + ':self');
  }
  /* 副职双池兼职侧（分管各线主官池）：玩家是分管副职、不是
   * 该局局长，兼职池整池局长口吻（本局/拟报分管副县长/科里
   * 等）不过身份门——兼职件逐件过身份门，只留身份中性件；
   * 过滤后不足（乃至整池滤空）由主池补位保定额（ensureScene
   * Supply 放宽顺序：主兼配比先于 shared 放宽）。真兼部门
   * 正职（副职兼公安局长/专职副书记兼政法委书记/书记兼民大
   * 主任）不走此门，身份对口整池保留。
   * 全分管线合并（2026-12-29 长程模拟复验）：此前只取分管
   * 首线，副市长农业口兼职池仅农业12件、主池分口件18件，
   * 全池89件60月场景重复50.8%。分管几口就并几口的身份
   * 中性件（农业12+水利34+民政20），不串口——每件仍逐件
   * 过同一身份门，srcKey 记各线主官池、seedId 不撞号。 */
  function viceConcurrentProto(lineOrLines, kind) {
    var lines = Array.isArray(lineOrLines) ? lineOrLines
      : [lineOrLines];
    var scenes = [], seen = {}, firstChief = null;
    lines.forEach(function (line) {
      var chief = lineChiefProto(line, kind);
      if (!chief) return;
      if (!firstChief) firstChief = chief;
      entriesOf(chief).forEach(function (e) {
        if (e.shared) return; /* 部门 shared 正职件身份不对口 */
        if (!localSharedIdentityFree(e.scene)) return;
        var id = e.srcKey + '|' + e.no;
        if (seen[id]) return;
        seen[id] = true;
        scenes.push({ scene: e.scene, srcKey: e.srcKey, no: e.no,
          proto: chief });
      });
    });
    if (!firstChief) return null;
    var out = Object.create(firstChief);
    /* key 保持首线主官池（双池 key/清退比对不变），全分管线
     * 构成记在 filter 与各件 srcKey 上。 */
    out.scenes = scenes;
    out.filter = 'vice-concurrent-identity:' + lines.join(',');
    out.sharedPool = false;
    /* 整池滤空（如县应急局长池无一身份中性件）：保留空兼职
     * 池占位，双池 key/配额结构不变，定额由主池补满。 */
    return out;
  }

  /* ---- 座位 → 原型映射 ----
   * 判定字段：band + line/inner + title（职务名是座位身份真源，lv 只作
   * 记录不作闸——合成座位输入常缺 lv 或 lv 与标题不一致）。职级对照
   * （posts.js TITLE）：县科员 lv0-1/股长2/副局长3/局长4；市经办
   * lv0-2/副科长3/科长4/副局长5/局长6；省经办0-2/副科长3/科长4/
   * 副处长5/处长6/副厅长7/厅长8；部经办0-2/副科长3/科长4/副处长5/
   * 处长6/副司长7/司长8/副部长9/部长10；乡镇科员0-1/社会事务办
   * 主任2。市/省/部科员·四主·二主共用「经办」原型（角色矩阵口径）。 */
  /* 原型 key 形如 <band>-<line>-<role>（民政乡镇两原型为历史 key
   * town-staff/town-social-chief，旧档已用账不改名）。 */
  var TITLE_TO_ROLE = {
    town: { staff: 'staff', '主任': 'chief', '所长': 'chief', '站长': 'chief', '校长': 'chief' },
    county: { staff: 'staff', '股长': 'innerChief',
      '副局长': 'deputy', '局长': 'chief', '副主任': 'deputy', '主任': 'chief' },
    city: { staff: 'staff', '副科长': 'innerVice',
      '科长': 'innerChief', '副局长': 'deputy', '局长': 'chief',
      '副主任': 'deputy', '主任': 'chief' },
    province: { staff: 'staff',
      '副科长': 'innerVice', '科长': 'innerChief',
      '副处长': 'innerVice', '处长': 'innerChief',
      '副厅长': 'deputy', '厅长': 'chief', '副局长': 'deputy', '局长': 'chief',
      '副主任': 'deputy', '主任': 'chief' },
    central: { staff: 'staff',
      '副科长': 'innerVice', '科长': 'innerChief',
      '副处长': 'innerVice', '处长': 'innerChief',
      '副司长': 'innerVice', '司长': 'innerChief',
      '副部长': 'deputy', '部长': 'chief',
      '副主任': 'deputy', '主任': 'chief', '副局长': 'deputy', '局长': 'chief',
      '副审计长': 'deputy', '审计长': 'chief' }
  };
  /* 法检/纪检/企业化线主官副职称谓（院长/检察长/纪委书记/经理）。 */
  ['county','city','province','central'].forEach(function (b) {
    var t = TITLE_TO_ROLE[b];
    t['副院长'] = 'deputy'; t['院长'] = 'chief';
    t['副检察长'] = 'deputy'; t['检察长'] = 'chief';
    t['副书记'] = 'deputy'; t['书记'] = 'chief';
    t['副总经理'] = 'deputy'; t['总经理'] = 'chief';
    t['副经理'] = 'deputy'; t['经理'] = 'chief';
    t['负责人'] = 'chief'; /* 股级不设副职，无副股长角色 */
    t['副部长'] = 'deputy'; t['部长'] = 'chief';
  });
  function protoKeyFor(line, band, role) {
    if (line === 'mca' && band === 'town')
      return role === 'staff' ? 'town-staff' : 'town-social-chief';
    return band + '-' + line + '-' + role;
  }
  var STAFF_TITLES = ['科员', '四级主任科员', '二级主任科员', '主任科员'];
  /* 长后缀先匹配，避免副局长被局长吞掉。 */
  var TITLE_SUFFIXES = ['副总经理', '副检察长', '副审计长', '副科长', '副处长',
    '副司长', '副局长', '副厅长', '副部长', '副主任', '副院长',
    '副书记', '副经理', '副股长', '总经理', '检察长', '审计长', '科长', '处长',
    '司长', '局长', '厅长', '部长', '院长', '书记', '经理', '股长',
    '主任', '所长', '站长', '校长', '负责人'];

  function titleKeyOf(profile) {
    var title = String(profile.title || '');
    /* 去括号注与常务/第一前缀：字符串操作，不用正则。 */
    var open = title.indexOf('（');
    while (open >= 0) {
      var close = title.indexOf('）', open);
      if (close < 0) break;
      title = title.slice(0, open) + title.slice(close + 1);
      open = title.indexOf('（');
    }
    ['常务', '第一'].forEach(function (pre) {
      if (title.indexOf(pre) === 0) title = title.slice(pre.length);
    });
    title = title.trim();
    if (!title) return null;
    for (var i = 0; i < STAFF_TITLES.length; i++)
      if (title === STAFF_TITLES[i] ||
          title.slice(-STAFF_TITLES[i].length) === STAFF_TITLES[i] &&
          title.slice(-2) === '科员') return 'staff';
    for (var j = 0; j < TITLE_SUFFIXES.length; j++) {
      var suf = TITLE_SUFFIXES[j];
      if (title.slice(-suf.length) === suf) return suf;
    }
    return null;
  }


  /* 部门通用共享池（2026-12-25 wang 改+扩）：预算/空缺/迎检/信访
   * 等各部门真有的事新写通用件，{部门} 填本单位，不拿别线业务件
   * 换名词套（旧件标题带本线业务，跨线必串口）。同 band+role
   * 12 件并入各线池，抽件排序带 +0.75 次数罚（本线未抽件优先，
   * 本线抽完先出共享件再复演），每月共享件至多占半箱。seedId
   * 按共享源记，换线不重看同一件。 */
  /* 内设 shared 池的座位职级（2026-12-29 查池构成）：county-
   * inner 按股长、city-inner 按科级（科里通用，正副同池）、
   * province-inner 与 central-inner 全池处长口吻（标题带
   * （处长）标记）。司长/科长座位并入处长 shared 即串口，
   * 故 inner 座位只在职级对口时并 shared：县股长、市科长/
   * 副科长、省/中央处长。副职（副股长/副处长/副司长）与
   * 正职 shared 口吻不对口，不并。innerTitle 缺省（民大
   * 主任/副主任等非科处司称谓）保持旧口径。 */
  var SHARED_INNER_LEVEL = { county: '股长', city: '科长',
    province: '处长', central: '处长' };
  var INNER_TITLES = ['股长', '副股长', '科长', '副科长',
    '处长', '副处长', '司长', '副司长'];
  function sharedInnerLevelOk(band, innerTitle) {
    if (!innerTitle || INNER_TITLES.indexOf(innerTitle) < 0)
      return true;
    if (band === 'city')
      return innerTitle === '科长' || innerTitle === '副科长';
    return SHARED_INNER_LEVEL[band] === innerTitle;
  }
  function withSharedPool(proto, band, role, innerTitle) {
    var v2 = ST.content && ST.content.sceneV2;
    if (!proto || !v2 || band === 'town') return proto;
    /* 中央司长/副司长身份中性 shared（2026-12-29 长程模拟
     * 复验）：central-inner 全池处长口吻（拟报司领导），职级
     * 门全排后司长池只剩本级60件、月抽4件第16月首复、36月
     * 重复45.8%。新写身份中性内设通用池（本机构预算/空缺/
     * 会签/迎检/保密等机构负责人审定事项，无职级自称、无
     * 向司领导拟报，决策尺度按司级），司长/副司长并入；
     * 逐件仍过身份门作硬护栏，源稿漂移即滤。 */
    if (band === 'central' &&
        (role === 'innerChief' || role === 'innerVice') &&
        (innerTitle === '司长' || innerTitle === '副司长') &&
        v2.sharedNeutral) {
      var neutralProto = (v2.sharedNeutral.prototypes || [])
        .filter(function (x) {
          return x.key === 'central-inner-neutral';
        })[0];
      if (neutralProto) {
        var nsp = Object.create(neutralProto);
        nsp.line = 'shared'; nsp.v2 = true; nsp.shared = true;
        var nScenes = entriesOf(proto).map(function (e) {
          return { scene: e.scene, srcKey: e.srcKey, no: e.no,
            proto: proto };
        });
        neutralProto.scenes.forEach(function (sc, i) {
          if (!localSharedIdentityFree(sc)) return;
          nScenes.push({ scene: sc,
            srcKey: 'shared-central-inner-neutral', no: i + 1,
            proto: nsp, shared: true });
        });
        var nOut = Object.create(proto);
        nOut.scenes = nScenes; nOut.sharedPool = true;
        return nOut;
      }
    }
    if ((role === 'innerChief' || role === 'innerVice') &&
        !sharedInnerLevelOk(band, innerTitle)) return proto;
    var sharedProto = null;
    ['sharedCC', 'sharedPC'].forEach(function (id) {
      var lib = v2[id];
      if (!lib || sharedProto) return;
      sharedProto = (lib.prototypes || []).filter(function (x) {
        return x.key === band + '-' + role;
      })[0] || ((role === 'innerChief' || role === 'innerVice') ? (lib.prototypes || []).filter(function (x) {
        return x.key === band + '-inner';
      })[0] : null) || null;
    });
    if (!sharedProto) return proto;
    var sp = Object.create(sharedProto);
    sp.line = 'shared'; sp.v2 = true; sp.shared = true;
    var scenes = entriesOf(proto).map(function (e) {
      return { scene: e.scene, srcKey: e.srcKey, no: e.no, proto: proto };
    });
    sharedProto.scenes.forEach(function (sc, i) {
      /* 民大专工委/常委会座位不是部门内设/副职（工委主任抽到
       * 「本局窗口」、常委会副主任抽到「分管办公室」即串身份）：
       * 只并身份中性件，与本地座位身份门同口径。部门座位
       * （含部门正职）同角色并入全池，身份对口不受影响。 */
      if (proto.line === 'npc' && !localSharedIdentityFree(sc)) return;
      /* 内设正副共用同一 shared 池，srcKey 统一 inner：晋升后
       * 生涯账认同一件，不当新件重抽（跨池去重）。 */
      var sharedRole = (role === 'innerChief' || role === 'innerVice') ? 'inner' : role;
      scenes.push({ scene: sc, srcKey: 'shared-' + band + '-' + sharedRole,
        no: i + 1, proto: sp, shared: true });
    });
    var out = Object.create(proto);
    out.scenes = scenes; out.sharedPool = true;
    return out;
  }
  /* 座位池 shared 扩围（2026-12-29 wang 分层降重复：低层靠
   * shared 扩围+动态权重，不靠硬凑项目会议）。乡镇/街道座位池
   * 与县/市/省班子池此前不并 shared，任期 5 年重复 30-49%。
   * 乡镇/街道并县级同角色 shared（预算/空缺/迎检/信访等机关
   * 通用事，镇街机关真有）；地方班子只并领导层通用件——显式
   * 词表过滤标题，股室/窗口/食堂等部门内务不进书记县长箱
   * （座位错配）。中央席不并：central-chief shared 是部门正职
   * 件，套主席副总理串口，中央靠状态槽多占。已含 shared 的
   * 双池（组织部长等主池已并）不重复并，seedId 同源生涯去重。
   * 身份门（2026-12-29 真实落岗抽件复核）：标题词表只滤主题，
   * 滤不掉正文身份——county-chief shared 是按县局长座位写的
   * （「我坐在局长位置上，本局……拟报分管副县长」），并给县长/
   * 镇长即座位错配，96 件无一身份中性。故本地座位（班子/乡镇/
   * 街道）只并身份中性件：全文含部门座位身份词（局长/本局/
   * 股室/窗口/{部门}系统等显式词表）的 shared 不进本地箱。
   * 结果（残留2已补）：新写身份中性领导层 shared 池
   * sharedLocal（乡镇街道60/县60/市48/省48，班子与乡镇领导层
   * 通用、非部门主官口吻、非部门内务），本地领导层座位
   * （班子成员+两办主任，科员/各办中心主任不并）按层级并入
   * 降重复；部门 shared 中性件（市级全市预算/巡察等）照常
   * 并入。部门座位走 withSharedPool 同角色并入，身份对口，
   * 不受此门影响。
   * 双池绕门修复（2026-12-29 残留1）：副县长（兼职池=分管线
   * 主官池）、组织/宣传/统战/纪委/两办主官、专职副书记（兼
   * 政法委主官池）等双池座位的一侧经 lineChiefProto 已无过滤
   * 并入整池 shared 正职件，旧逻辑「已含 shared 不重复并」
   * 把身份门整池放行，县局长口吻（本局/股室/拟报分管副县长）
   * 直进副县长、组织部长箱。故本地座位先剥离一切预并 shared
   * 再按身份门重并，不论 shared 从哪一侧池进来；唯一例外是
   * 副职兼公安局长/厅长（policeVice）——主身份就是真部门
   * 正职，shared 正职件身份对口，整池保留。中央席单池无
   * shared；旧池期政务委员兼政务院秘书长双池的兼职侧 shared
   * 是部长口吻，同门剥离非中性件（兼公安部长是真部门正职，
   * 保留）。 */
  var TEAM_SHARED_WORDS = ['预算盘子', '巡察', '积案', '信访', '考核',
    '审计整改', '迎检', '舆情', '满意度', '热线', '应急', '防汛',
    '包案', '述职', '财政供养', '专项资金', '整改', '接待日',
    '满意度测评', '重复访', '源头治理', '机动额度', '结余',
    '预算执行', '预算绩效', '预算公开', '预算编制', '三公经费',
    '人才引进', '干部平均年龄', '梯队', '分管领域', '分管副',
    '领导包案', '突击花钱', '收官', '空缺', '招录', '借调', '编制',
    '轮岗', '竞聘', '干部', '人事议题', '岗位', '晋升', '追加',
    '拨付', '经费', '盘活', '信息公开', '信息化', '数据口径',
    '招录名额', '事业单位', '专业结构', '紧缺专业'];
  /* 部门座位身份词表：shared 件全文命中任一即身份不对口，
   * 不进班子/乡镇/街道本地箱（见上方身份门说明）。 */
  var LOCAL_SHARED_IDENTITY_WORDS = ['局长', '本局', '厅长', '本厅',
    '部长', '司长', '股室', '股长', '科室', '科长', '处室', '处长',
    '窗口', '分管副县长', '分管副市长', '部门正职', '部门副职',
    '省级部门', '中央部门', '本部门', '{部门}',
    /* 2026-12-29 补漏：city-chief shared 35 件靠「我在正职岗
     * 上定/班子会上要我定调/我主持班子/副职意见摆到我面前」
     * 等正职口吻绕过旧词表，并给市长/书记即部门正职串身份。
     * 裸词只收自称本单位/正职岗类；定调/书记/县长/市长/
     * 办公室主任等中性件也有的词走下方语境模式，不裸杀
     * （sharedLocal 领导层中性件「巡察整改定调」须保留）。 */
    '正职岗', '主持班子', '报正职', '分管副职', '分管副省长',
    '科里', '股里', '局里', '厅里', '本委', '本院'];
  var LOCAL_SHARED_IDENTITY_PATTERNS = [
    /定调决策|要我定调|班子会上这件要我/,
    /副职(意见|建议|担心|两种意见)/,
    /归我定|看着我定|报我定|排序我定|送我定/,
    /这摊[^。]{0,10}由我牵头/,
    /* 向书记/县长/市长/省长拟报请示、书记县长批示交办：
     * 部门正职向上报的口吻；裸提书记县长（联系县区督导等
     * 中性件）不杀。 */
    /(拟报|呈报|报|请|向)(书记|县长|市长|省长)(审定|批示|批准|定夺|汇报|通气)/,
    /(书记|县长|市长|省长)(批示|交办|要求我|让我)/,
    /* 办公室主任向我拟报请示是部门正职口吻；办公室主任排班
     * 协调等中性件不杀。 */
    /办公室主任[^，。]{0,8}(拟报|报我|请示|向我汇报|送到我|摆到我)/,
    /我让办公室主任/
  ];
  function localSharedIdentityFree(sc) {
    var text = String(sc[0] || '') + String(sc[1] || '') +
      JSON.stringify(sc[2] || []) + String(sc[3] || '');
    return !LOCAL_SHARED_IDENTITY_WORDS.some(function (w) {
      return text.indexOf(w) >= 0;
    }) && !LOCAL_SHARED_IDENTITY_PATTERNS.some(function (r) {
      return r.test(text);
    });
  }
  /* 身份门判定导出：shared 各池过门数扫描/回归用同一口径。 */
  MC.localSharedIdentityFree = localSharedIdentityFree;
  function withLocalShared(proto, profile) {
    if (!proto || !profile) return proto;
    var kind = MC.teamKind ? MC.teamKind(profile) : profile.band;
    var teamRole = MC.playerTeamRole ? MC.playerTeamRole(profile) : null;
    if (kind === 'central') {
      /* 中央单池无 shared；旧池期政务委员兼政务院秘书长双池
       * 兼职侧预并的 shared 是部长口吻，剥离非身份中性件。
       * 兼公安部长/中央部门正职是真部门正职，整池保留。 */
      if (teamRole !== 'govSecGen') return proto;
      var cEntries = entriesOf(proto);
      var cKept = cEntries.filter(function (e) {
        return !e.shared || localSharedIdentityFree(e.scene);
      });
      if (cKept.length === cEntries.length) return proto;
      var cOut = Object.create(proto);
      cOut.scenes = cKept;
      cOut.sharedPool = cKept.some(function (e) { return e.shared; });
      if (proto.parts) cOut.parts = proto.parts;
      return cOut;
    }
    /* 副职兼公安局长/厅长主身份是真部门正职，shared 正职件
     * 身份对口，整池保留不剥离。 */
    if (teamRole === 'policeVice') return proto;
    /* 先剥离双池任一侧预并的 shared（lineChiefProto 无过滤
     * 并入的整池部门正职件），再按身份门重并中性件——已含
     * shared 不再是放行理由（见上方双池绕门修复说明）。 */
    var allEntries = entriesOf(proto);
    var hadShared = allEntries.some(function (e) { return e.shared; });
    var entries = allEntries.filter(function (e) { return !e.shared; });
    function stripped() {
      var out0 = Object.create(proto);
      out0.scenes = entries; out0.sharedPool = false;
      if (proto.parts) out0.parts = proto.parts;
      return out0;
    }
    var band = (kind === 'town' || kind === 'street') ? 'county' : kind;
    if (['county', 'city', 'province'].indexOf(band) < 0)
      return hadShared ? stripped() : proto;
    var q = MC.quotaForProfile ? MC.quotaForProfile(profile) : null;
    var role = q && q.tier === 'staff' ? 'staff'
      : profile.kind === 'inner' ? 'inner'
      : profile.kind === 'deputy' ? 'deputy'
      : 'chief'; /* 常务副职分管财政发改，按 chief 通用件并 */
    var v2 = ST.content && ST.content.sceneV2;
    if (!v2) return hadShared ? stripped() : proto;
    var sharedProto = null;
    ['sharedCC', 'sharedPC'].forEach(function (id) {
      var lib = v2[id];
      if (!lib || sharedProto) return;
      sharedProto = (lib.prototypes || []).filter(function (x) {
        return x.key === band + '-' + role;
      })[0] || null;
    });
    /* 身份中性领导层池（残留2）：本地领导层座位按层级并入
     * sharedLocal，科员与各办中心主任（内设）不并——领导层件
     * 的决策对象（全辖区包案/盘子排序/迎检统筹）超出其权限。
     * 件本身身份中性，仍过同一身份门作硬护栏，源稿漂移即滤。 */
    var leaderBand = (kind === 'town' || kind === 'street') ? 'town' : kind;
    var leaderProto = null;
    if (q && q.tier !== 'staff' && profile.kind !== 'inner' &&
        ['town', 'county', 'city', 'province'].indexOf(leaderBand) >= 0 &&
        v2.sharedLocal) {
      leaderProto = (v2.sharedLocal.prototypes || []).filter(function (x) {
        return x.key === leaderBand + '-leader';
      })[0] || null;
    }
    if (!sharedProto && !leaderProto)
      return hadShared ? stripped() : proto;
    var isTeam = q && q.tier === 'team';
    var scenes = entries.map(function (e) {
      return { scene: e.scene, srcKey: e.srcKey, no: e.no,
        part: e.part, shared: !!e.shared,
        proto: e.proto || proto, identity: e.identity };
    });
    if (sharedProto) {
      var sp = Object.create(sharedProto);
      sp.line = 'shared'; sp.v2 = true; sp.shared = true;
      sharedProto.scenes.forEach(function (sc, i) {
        if (!localSharedIdentityFree(sc)) return;
        if (isTeam && kind !== 'town' && kind !== 'street' &&
            !TEAM_SHARED_WORDS.some(function (w) {
              return String(sc[0]).indexOf(w) >= 0;
            })) return;
        scenes.push({ scene: sc, srcKey: 'shared-' + band + '-' + role,
          no: i + 1, part: 0, identity: 'shared', proto: sp, shared: true });
      });
    }
    if (leaderProto) {
      var lp = Object.create(leaderProto);
      lp.line = 'shared'; lp.key = 'local-' + leaderBand;
      lp.v2 = true; lp.shared = true;
      leaderProto.scenes.forEach(function (sc, i) {
        if (!localSharedIdentityFree(sc)) return;
        scenes.push({ scene: sc, srcKey: 'shared-local-' + leaderBand,
          no: i + 1, part: 0, identity: 'shared', proto: lp, shared: true });
      });
    }
    if (scenes.length === entries.length)
      return hadShared ? stripped() : proto;
    var out = Object.create(proto);
    out.scenes = scenes; out.sharedPool = true;
    if (proto.parts) out.parts = proto.parts;
    return out;
  }
  MC.sharedPoolSize = function (band, role) {
    var v2 = ST.content && ST.content.sceneV2;
    if (!v2) return 0;
    var n = 0;
    ['sharedCC', 'sharedPC'].forEach(function (id) {
      var lib = v2[id]; if (!lib) return;
      (lib.prototypes || []).forEach(function (x) {
        var r = (role === 'innerChief' || role === 'innerVice') ? 'inner' : role;
        if (x.key === band + '-' + r) n += x.scenes.length;
      });
    });
    return n;
  };
  /* 身份中性领导层池深（残留2）：town/county/city/province。 */
  MC.localLeaderPoolSize = function (band) {
    var v2 = ST.content && ST.content.sceneV2;
    var lib = v2 && v2.sharedLocal;
    if (!lib) return 0;
    var p = (lib.prototypes || []).filter(function (x) {
      return x.key === band + '-leader';
    })[0];
    return p ? p.scenes.length : 0;
  };

  MC.scenePrototypeFor = function (profile) {
    if (!profile) return null;
    /* 座位池优先：乡镇/街道/各级班子/中央四原型座位由座位池接管
     * 定额供给（双重身份的班子成员同此口径，旧拼接停供不混供）；
     * 高配与中央非四原型席位在 sceneLocalPrototypeFor 内排除。 */
    var localProto = MC.sceneLocalPrototypeFor
      ? MC.sceneLocalPrototypeFor(profile) : null;
    if (localProto) return withLocalShared(localProto, profile);
    /* 双重身份/高配/入常/班子席位不是部门内原型，旧供给不变。 */
    if (profile.standing || profile.gaopei || profile.teamRole ||
        profile.idle) return null;
    if (MC.dualIdentityFor && MC.dualIdentityFor(profile)) return null;
    if (MC.isLeadershipProfile && MC.isLeadershipProfile(profile)) return null;
    var sys = profile.sys || profile.system;
    /* 系统门：政府线认 gov，党委线认 party，纪检/法检/民大认各自
     * 系统；无 sys 的合成画像放行到 line/dept 双重核对。 */
    var lineReg0 = SCENE_LINES[profile.line];
    if (sys && lineReg0) {
      var wantSys = lineReg0.sys || 'gov';
      var sysOk = sys === wantSys ||
        (wantSys === 'disc' && (sys === 'supervisory' || sys === 'party')) ||
        (wantSys === 'party' && sys === 'disc' && profile.line === 'superv') ||
        /* 公安线真实 post sys=police、两办 sys 在 party/gov 间
         * 随层级变（2026-12-25 全座位模拟查出：公安科员/内设/
         * 副职与中央办公厅科员被系统门挡住、旧拼接没停供）。 */
        (profile.line === 'pub' && sys === 'police') ||
        (profile.line === 'office' && sys === 'gov') ||
        (profile.line === 'govOffice' && sys === 'party');
      if (!sysOk) return null;
    } else if (sys && sys !== 'gov' && !lineReg0) return null;
    var band = profile.band;
    var table = TITLE_TO_ROLE[band];
    if (!table) return null;
    var line = null;
    if (band === 'town') {
      /* 乡镇座位常态已被座位池接管（见函数头）；此处仅座位池库
       * 未加载时的部门线回落，只认该线乡镇内设对口名。 */
      if (profile.platform && profile.platform !== 'township') return null;
      var inner = profile.inner || '';
      var innerLines = TOWN_INNER_LINES[inner] || [];
      if (profile.line && SCENE_LINES[profile.line] &&
          innerLines.indexOf(profile.line) >= 0 &&
          sceneLibFor(profile.line)) line = profile.line;
      /* 共享内设名（经济发展办=财政/住建、社会事务办=民政/卫生）
       * 无 line 时只认民政历史口径，通用乡镇座位不被条线库吞掉。 */
      if (!line && innerLines.indexOf('mca') >= 0 && sceneLibFor('mca'))
        line = 'mca';
      if (!line) return null;
    } else {
      line = profile.line;
      var reg2 = SCENE_LINES[line];
      if (!reg2 || !sceneLibFor(line)) return null;
      if (deptLineOf(profile.deptName || profile.dept || '') !== line)
        return null;
    }
    var tkey = titleKeyOf(profile);
    if (!tkey || !table[tkey]) return null;
    /* 民大专工委主任/副主任是内设岗（kind=inner，posts.js sysPosts），
     * 标题映射却给 chief/deputy：主任会错配常委会主任池、副主任被
     * kind 门挡住取不到池。内设主任/副主任按内设正副角色取池
     * （民大516入源后各band innerChief/innerVice专池直接命中），不串池。 */
    var roleOverride = null;
    if (line === 'npc' && profile.kind === 'inner' &&
        (tkey === '主任' || tkey === '副主任'))
      roleOverride = tkey === '主任' ? 'innerChief' : 'innerVice';
    /* kind 一致性：标题与岗位类别冲突（如内设岗挂局长名）不接管。 */
    var kind = profile.kind;
    if (kind && !roleOverride) {
      var want = tkey === 'staff' ? ['staff', 'clerk'] :
        ['副局长','副厅长','副部长','副主任','副院长','副检察长','副审计长',
         '副书记','副总经理','副经理'].indexOf(tkey) >= 0 ? ['deputy', 'exec'] :
        ['局长','厅长','部长','院长','检察长','审计长','书记','总经理',
         '经理', '负责人'].indexOf(tkey) >= 0 ? ['chief', 'chair'] :
        ['主任','所长','站长','校长'].indexOf(tkey) >= 0 ? ['chief', 'inner'] :
        ['inner'];
      if (want.indexOf(kind) < 0) return null;
    }
    var role = roleOverride || table[tkey];
    var lib = sceneLibFor(line);
    if (!lib || !lib.prototypes) return null;
    var proto = null;
    if (SCENE_LINES[line].v2) {
      /* v2 原型 key=<band>-<role>，内设正副已合并一池。 */
      var isDispatch = /(人民法庭|检察室|监察室|派出所)$/
        .test(String(profile.deptName || profile.dept || ''));
      proto = (isDispatch ? lib.prototypes.filter(function (p) {
        return p.key === 'county-dispatch-' + role;
      })[0] : null) || lib.prototypes.filter(function (p) {
        return p.key === band + '-' + role;
      })[0] || ((role === 'innerChief' || role === 'innerVice') ? lib.prototypes.filter(function (p) {
        return p.key === band + '-inner';
      })[0] : null) || null;
      if (!proto) return null;
      proto = Object.create(proto);
      proto.line = line; proto.v2 = true;
      /* v2 内设120件池是两级拼池（2026-12-29 查池构成：
       * fsr/audit 省级=科级60+处级60、中央=处级60+司级60，
       * court 中央内设副=副处60+副庭长60）：按座位职级切本级
       * 60件段，科长不抽处长件、司长不抽处长件。段序是入源
       * 构造约定（前段低一级、后段高一级），件号保留原号
       * seedId 不变。中央科长/副科长无本级段（池只有处/司
       * 两级），回落整池不打断供给，shared 处长件仍按职级
       * 门排除。27/60件单级合并池（内设正副合并）不动。 */
      if ((role === 'innerChief' || role === 'innerVice') &&
          proto.scenes && proto.scenes.length === 120 &&
          (band === 'province' || band === 'central')) {
        var seg = null;
        if (band === 'province')
          seg = (tkey === '科长' || tkey === '副科长') ? 0
            : (tkey === '处长' || tkey === '副处长') ? 1 : null;
        else
          seg = (tkey === '处长' || tkey === '副处长') ? 0
            : (tkey === '司长' || tkey === '副司长') ? 1 : null;
        if (seg != null) {
          proto.scenes = proto.scenes.slice(seg * 60, seg * 60 + 60)
            .map(function (sc, i) {
              return { scene: sc, srcKey: proto.key,
                no: seg * 60 + i + 1 };
            });
          proto.innerLevel = tkey;
        }
      }
      return withSharedPool(proto, band, role, tkey);
    }
    var key = protoKeyFor(line, band, role);
    proto = lib.prototypes.filter(function (p) { return p.key === key; })[0];
    if ((role === 'innerChief' || role === 'innerVice') && !proto) {
      /* 内设只抽本级子池（2026-12-29 串口修复，取代旧三级
       * 合并池）：旧16线中央 innerChief 曾把科长60+处长60+
       * 司长60+shared处长96并成276件，司长抽到科长件、科长
       * 抽到司长件，决策尺度三级串口。子池构成：股长/科长=
       * inner、副股长/副科长=inner-deputy、处长=division、
       * 副处长=division-deputy、司长=bureau、副司长=
       * bureau-deputy；shared 按职级门另判（见 withSharedPool，
       * 司长不再并处长 shared，276→本级60）。原型 key 仍记
       * band-line-role，件 seedId 带子池 srcKey 不撞号。
       * 无本级子池时回落旧合并池不打断供给（县副股长14线
       * 无 inner-deputy 专池、中央科长在 v2 线无段等残留）。 */
      var INNER_SUBPOOL = { '股长': 'inner', '科长': 'inner',
        '副股长': 'inner-deputy', '副科长': 'inner-deputy',
        '处长': 'division', '副处长': 'division-deputy',
        '司长': 'bureau', '副司长': 'bureau-deputy' };
      var subSuffix = INNER_SUBPOOL[tkey];
      var sub = subSuffix ? lib.prototypes.filter(function (p) {
        return p.key === band + '-' + line + '-' + subSuffix;
      })[0] : null;
      if (sub) {
        return withSharedPool({ key: band + '-' + line + '-' + role,
          name: sub.name, band: band, line: line,
          scenes: sub.scenes.map(function (sc, i) {
            return { scene: sc, srcKey: sub.key, no: i + 1 };
          }),
          pooledInner: true, innerLevel: tkey }, band, role, tkey);
      }
      var innerRoles = role === 'innerChief'
        ? ['inner', 'innerChief', 'division', 'bureau']
        : ['inner', 'inner-deputy', 'division',
           'division-deputy', 'bureau', 'bureau-deputy'];
      var pooled = [], names = [];
      lib.prototypes.forEach(function (p) {
        var prefix = band + '-' + line + '-';
        var suffix = p.key.indexOf(prefix) === 0 ? p.key.slice(prefix.length) : null;
        if (suffix && innerRoles.indexOf(suffix) >= 0) {
          names.push(p.name);
          p.scenes.forEach(function (sc, i) {
            pooled.push({ scene: sc, srcKey: p.key, no: i + 1 });
          });
        }
      });
      if (pooled.length) {
        return withSharedPool({ key: band + '-' + line + '-' + role,
          name: names.join('/'), band: band, line: line, scenes: pooled,
          pooledInner: true }, band, role, tkey);
      }
    }
    if (!proto) return null;
    proto = Object.create(proto);
    proto.line = line;
    return withSharedPool(proto, band, role, tkey);
  };

  /* ---- 选项策略分类（效果映射） ----
   * 成品选项没有预置档位。关键词计分；只有 A 给 robust 弱先验，
   * D 不给 delay 先验——库中 D 常是当场决定的另一方案，位置不能
   * 单独把选项打成拖延（delay 会回箱恶化，误判代价最高）。
   * delay/aggressive 只认明确措辞：「暂不新收」「先不发」这类
   * 当场决定不算拖延，「退回重报」「限期整改」是程序处置不算
   * 强推。非 robust 信号权重 1.25，避免「试点后报领导」被通用
   * 程序词淹没。分类只影响效果数值与后果路径，不改选项文本。 */
  var STRATEGY_RULES = [
    ['delay', /暂缓|推迟|延期办理|申请延期|先放一放|放一放|等一等|再等|维持现状|下月再|以后再说|慢慢来|观察一段时间|搁置|缓一缓|拖到|先拖|等条件成熟|等上级口径|等通知再|不急于|暂不定|先不定|容后再/],
    ['aggressive', /立即停|马上停|停业|冻结|通报批评|问责|处罚|追回|一律|全部停|清零|扣[^，。]{0,6}考核|暂停[^，。]{0,8}拨付|撤换|停职|移交[^，。]{0,6}(纪|审查|公安)|立案|责令|取缔|吊销|强制/],
    ['harmonious', /协调|协商|商量|分批|试点|公示|征求|轮流|分担|逐步|分步|座谈|听取|分两|分三|错峰|互助|帮扶|上门谈|谈一谈|做工作/],
    ['robust', /核实|入户|逐个|逐户|逐项|清单|按规定|拟稿|请示|上报|核查|复核|登记|台账|报批|审定|定口径|核对|摸排|比对|验收|公示名单|书面告知|限期补|补齐|汇总|拟方案|拟意见|退回|补正|整改|约谈|报[^，。]{0,4}(局长|厅长|部长|处长|科长|股长|主任|领导|分管)/]
  ];
  MC.sceneStrategyFor = function (label, idx) {
    var text = String(label || '')
      .replace(/不清零|不冻结|不停业|不暂停/g, '');
    var scores = { robust: idx === 0 ? 0.5 : 0, aggressive: 0,
      harmonious: 0, delay: 0 };
    STRATEGY_RULES.forEach(function (rule) {
      var m = text.match(new RegExp(rule[1].source, 'g'));
      if (m) scores[rule[0]] += m.length * (rule[0] === 'robust' ? 1 : 1.25);
    });
    var best = 'robust';
    ['harmonious', 'aggressive', 'delay'].forEach(function (k) {
      if (scores[k] > scores[best]) best = k;
    });
    return best;
  };

  /* 效果数值：generatedEffects 四档底数 + 选项动作小幅修正。
   * 底数的资金/民生/安全关键词只看标题与选项本身（不看正文），
   * 否则同件四选项共享正文触发词、同档数值必然全同。修正每类
   * 只计一次，幅度 1-3 点，不改变四档大排序。 */
  var EFFECT_MODIFIERS = [
    [/入户|逐户|逐个|逐项|摸排|核实|上门/,
      { perf: 1, trust: 1, rep: 1, risk: -1 }],
    [/公示|公开|征求|听取|座谈/,
      { perf: -1, team: 1, rep: 1, risk: -1 }],
    [/请示|上报|报批|审定|报[^，。]{0,4}(局长|厅长|部长|处长|科长|股长|主任|领导|分管)/,
      { perf: -2, team: 1, risk: -1 }],
    [/试点|分批|逐步|分步|错峰/,
      { perf: -2, team: 1, risk: -1 }],
    [/协调|协商|商量/,
      { perf: -1, team: 1 }],
    [/冻结|暂停|追回|处罚|问责|通报批评|停业|责令/,
      { perf: -1, team: -1, rep: -1, risk: 2 }],
    [/暂缓|推迟|维持现状|搁置|延期/,
      { perf: -3, trust: -1, rep: -1, risk: 2 }],
    /* 效应行审计（2026-12-29）：全库43839件中7776件四选项效应
     * 元组完全相同、修正词表只命中33.9%选项——选项动作明明不同
     * （当场办/电话转办/驳回/补偿/处罚性收费…）账却一模一样是
     * 假效应。补动作类修正（方向按动作语义，不按位置/哈希造
     * 差异）：同效应件降至4488，余下多为四选项同为程序性办理、
     * 本就同档，靠回执与后果链区分，不硬凑数值差。 */
    [/当场|立即|马上|今天就|连夜|第一时间/,
      { perf: 2, risk: 1 }],
    [/电话|联系|转介|转送|移交|转交|对接/,
      { perf: -1, team: 1 }],
    [/拒绝|驳回|不予|维持原|不批准|否决/,
      { perf: -1, trust: -1, rep: -1, risk: -1 }],
    [/补偿|赔偿|补发|兑现|发放|慰问/,
      { perf: 1, trust: 1, rep: 1 }],
    [/罚款|没收|收缴|收费|清退/,
      { team: -1, rep: -1, risk: 1 }],
    [/培训|演练|宣传|宣讲|走访/,
      { perf: -1, team: 1, rep: 1 }],
    [/上会|表决|会议决定|集体研究/,
      { perf: -1, team: 1, risk: -1 }],
    [/书面|留痕|签字|记录在案|拍照存档/,
      { perf: 1, risk: -1 }],
    [/自筹|自费|垫付|先行垫/,
      { perf: 1, team: -1, risk: 1 }],
    [/限期|截止|倒排|挂牌督办|督办/,
      { perf: 1, team: -1, risk: 1 }]
  ];
  MC.sceneEffectsFor = function (label, strategy, scale, title, profile) {
    var effects = I.generatedEffects(strategy, scale, null,
      { topic: title || '', conflict: label || '' }, profile);
    var text = String(label || '').replace(/不清零|不冻结|不停业|不暂停/g, '');
    EFFECT_MODIFIERS.forEach(function (rule) {
      if (!rule[0].test(text)) return;
      Object.keys(rule[1]).forEach(function (k) {
        effects[k] = (effects[k] || 0) + rule[1][k];
      });
    });
    effects.perf = Math.max(35, Math.min(96, effects.perf));
    ['trust', 'team', 'rep'].forEach(function (k) {
      effects[k] = Math.max(-8, Math.min(8, effects[k] || 0));
    });
    effects.risk = Math.max(-8, Math.min(10, effects.risk || 0));
    return effects;
  };

  /* ---- 占位符替换 ----
   * 人名：统一实体生成器确定性人名（同 seed+场景+月份恒同名）。库中
   * {人名} 多为群众/老人/对口承办人，不取班子名册——拿领导名当低保
   * 申请人是错位。地名：variantPlacesFor 的下级属地名干（乡镇→村、
   * 县→镇、市→县区、省→市、部→省，层级可见口径），原文后缀
   * （镇/县/市/省/村）保留；「转到/分到/邻近{地名}」用第二个名干。
   * 数字：{数字:min-max} 按区间取值，同区间同值（原文同量复述）；
   * 裸{数字}按后随单位量级表取值，选项/回执中同单位复用正文首值
   * （「还有{数字}个人」→「把{数字}个人逐个核对」同数）。 */
  var POP_SCALE = { town: [3, 40], county: [10, 300], city: [50, 2000],
    province: [200, 8000], central: [1000, 30000] };
  var MONEY_SCALE = { town: [3, 30], county: [10, 120], city: [30, 300],
    province: [100, 900], central: [300, 3000] };
  function bareRange(unit, band, before) {
    var u = unit || '';
    /* 单位只有「个」但对象在数字前（省份减到{数字}个/入围{数字}个）：
     * 按前文对象定量级，不能套人口规模。 */
    if (/^个/.test(u) && before) {
      if (/省份|入围|试点省/.test(before)) return [3, 12];
      if (/市州/.test(before)) return [3, 9];
      if (/县区|区县/.test(before)) return [3, 10];
      if (/乡镇/.test(before)) return [3, 12];
    }
    if (/个百分点/.test(u)) return [1, 5];
    if (u.charAt(0) === '%') return [15, 45];
    if (/亿元/.test(u)) return { town: [1, 3], county: [1, 8], city: [1, 15],
      province: [2, 30], central: [5, 60] }[band] || [1, 10];
    if (/万元/.test(u)) return MONEY_SCALE[band] || [10, 200];
    if (/万人/.test(u)) return { town: [1, 5], county: [2, 20], city: [5, 60],
      province: [20, 200], central: [50, 800] }[band] || [2, 50];
    if (/万床/.test(u)) return [1, 9];
    if (/万条/.test(u)) return [2, 40];
    if (/^元/.test(u)) return [300, 5000];
    if (/个工作日/.test(u)) return [3, 15];
    if (/天/.test(u)) return [3, 30];
    if (/个月/.test(u)) return [2, 12];
    if (/岁/.test(u)) return [60, 92];
    if (/倍/.test(u)) return [2, 4];
    if (/平方米/.test(u)) return [200, 3000];
    if (/公里/.test(u)) return [5, 60];
    if (/^分/.test(u)) return [1, 5];
    if (/个省份|^个省|^省/.test(u)) return [3, 12];
    if (/个市州/.test(u)) return [3, 9];
    if (/个县/.test(u)) return [3, 10];
    if (/个乡镇/.test(u)) return [3, 12];
    if (/个村/.test(u)) return [5, 20];
    if (/件|项|份|条|次/.test(u)) return [5, 80];
    if (/家|所|个站|具|床|张/.test(u)) return [3, 60];
    if (/人|户|名|位|个/.test(u)) return POP_SCALE[band] || [5, 200];
    return [3, 12];
  }

  function placeStems(core, profile) {
    var names = [];
    try {
      names = (MC.variantPlacesFor(core, profile) || []).map(function (n) {
        return String(n).replace(/(街道|镇|乡|县|区|市|省|村)$/, '');
      }).filter(Boolean);
    } catch (e) { names = []; }
    if (!names.length) {
      var pp = MC.placeProfileFor(profile, null, core && core.seed);
      names = [String(pp.place || '临湖').replace(/(街道|镇|乡|县|区|市|省|村)$/, '')];
    }
    return names;
  }

  /* ---- 财政动态占位（2026-12-29 wang 批准系数，财政动态写入方案）----
   * 作者只写比例，运行时按当县财力算金额，百分比与缺口由构造
   * 闭合，不再写死盘子：
   *   {盘子} / {盘子:20%}       本座位统筹盘子全额/比例（万元整数，
   *                              单位由作者在占位后写「万元」）
   *   {股室盘子[:比例]}          统筹盘子×0.25
   *   {分管盘子[:比例]}          统筹盘子×2.4
   *   {监管盘子}/{经营盘子}      烟草按事分盘：监管=财政盘、
   *                              经营=企业盘（可加股室/分管前缀
   *                              如{经营分管盘子}）；裸{盘子}电力
   *                              =企业盘、其余（含烟草）=财政盘
   *   {财政:余额|月收|月支|月结余|债务|债务率|年收入}
   *                              辖区真值，自带单位：年收入=全年
   *                              预算口径（年初预算 budgetTarget，
   *                              非当年累计 yearIncome——文本73处
   *                              全是全年预算/总盘/占比分母口径，
   *                              当年累计填充年初只剩1/12、占比
   *                              全对不上）；≥1 亿记一位小数
   *                              亿元、<1 亿记万元整数、债务率整数%
   *                              （作者勿再在占位后加单位）
   * 盘子真值 PN.deptPoolView（占比 0.8%–1.2% 种子+属地+条线哈希）；
   * 财政真值 PN.fiscalView。中央席例外（2026-12-29 模拟发现）：
   * 中央件金额是全国宏观框架数（研发3.6万亿中基础研究占6.5%
   * =2340亿，百分比按作者锚中央年收入205000亿/统筹1%/分管
   * 4920亿写死），按面板缩放即打碎算式——本地盘子填出7961万、
   * 全国面板占比哈希1.076%也偏7.6%。中央席（band=central 或
   * teams-central 座位池，含临江高配席）占位基数切全国锚固定
   * 值不缩放，{财政:} 同走锚派生；企业中央锚电力38000亿/
   * 烟草经营17000亿营收×1%。无 state（测试/预览）按 band 中位财力
   * 兜底（县 20 亿，取 L0-config budget initByLevel 中位），保证
   * 占位零残留；兜底 fiscalAbs.fallback=true。
   * 取整：万元四舍五入；同一槽位全文同值（标题/正文/选项/回执
   * 共用），分项与合计的 ±1 万差由作者比例容差吸收（审稿口径）。
   * 填充结果附 fiscalAbs（槽位→金额、盘子三档、财政真值），
   * ensureSceneSupply 挂 matter.fiscalAbs（仅用过财政占位的件）。 */
  var FISCAL_KEYS = { '余额': 'balance', '月收': 'monthlyIncome',
    '月支': 'monthlyExpense', '月结余': 'monthlySurplus',
    '债务': 'debt', '债务率': 'debtRatio', '年收入': 'yearIncome' };
  MC.FISCAL_PLACEHOLDER_KEYS = Object.keys(FISCAL_KEYS);
  function fmtFiscalYi(v) {
    if (typeof v !== 'number' || !isFinite(v)) v = 0;
    var sign = v < 0 ? '-' : '', a = Math.abs(v);
    if (a >= 1) return sign + a.toFixed(1) + '亿元';
    /* 极小金额（2026-12-29）：<5万记一位小数万元、<0.1万
     * 记元，消「0万元」假零（0.4万曾四舍五入成0万元）。 */
    var wan = a * 10000;
    if (wan > 0 && wan < 0.1)
      return sign + Math.round(wan * 10000) + '元';
    if (wan > 0 && wan < 5) return sign + wan.toFixed(1) + '万元';
    return sign + Math.round(wan) + '万元';
  }
  MC.fmtFiscalYi = fmtFiscalYi;
  /* 盘子占位金额上屏：同极小金额口径。hasUnit 时返回带单位
   * 文本（<0.1万改记元、≥1亿改记亿元，均吞掉作者写的
   * 「万元」），无单位只返回数字串（单位在后文别处，≥1亿
   * 记「亿」防八位万元数上屏）。亿元精度：≥100亿整数、
   * 10–100亿一位小数、1–10亿两位小数去尾零——中央锚下
   * 作者金额多为整亿（2340亿/900亿），整数档正好复现；
   * 省市整亿/半亿金额一位小数内闭合。 */
  function fmtWanAmount(wan, hasUnit) {
    if (typeof wan !== 'number' || !isFinite(wan)) wan = 0;
    var sign = wan < 0 ? '-' : '', a = Math.abs(wan);
    if (a > 0 && a < 0.1 && hasUnit)
      return sign + Math.round(a * 10000) + '元';
    if (a >= 10000) {
      var yi = a / 10000, yiText;
      if (yi >= 10000)
        return sign + (Math.round(yi / 100) / 100).toFixed(2)
          .replace(/0$/, '').replace(/\.$/, '') +
          (hasUnit ? '万亿元' : '万亿');
      if (yi >= 100) yiText = String(Math.round(yi));
      else if (yi >= 10)
        yiText = (Math.round(yi * 10) / 10).toFixed(1)
          .replace(/\.0$/, '');
      else
        yiText = (Math.round(yi * 100) / 100).toFixed(2)
          .replace(/0$/, '').replace(/\.$/, '');
      return sign + yiText + (hasUnit ? '亿元' : '亿');
    }
    if (a > 0 && a < 5)
      return sign + a.toFixed(1) + (hasUnit ? '万元' : '');
    return sign + Math.round(a) + (hasUnit ? '万元' : '');
  }
  MC.fmtWanAmount = fmtWanAmount;
  /* 标题内部标记剥离（2026-12-29）：源稿标题尾缀的座位/
   * 原件号标记（（原278·县长）（原文301）（省级部门正职）
   * （处长）（局长定版）等1287件）是分池记账标记，不是
   * 玩家文本，填充时剥掉；正文/选项不动，标题中段括号与
   * 非座位尾缀（（上）（试行）等）不剥。源稿 md 不改，
   * 构建脚本保留标记供分池核对，上屏收口在此。 */
  function stripSceneTitleMarker(title) {
    var t = String(title || '');
    var re = /（(?:原\d+[^）]*|原文\d+|[^）]*部门(?:正职|副职)|[^）]*(?:科员|副股长|股长|副科长|科长|副处长|处长|副司长|司长|副局长|局长|副厅长|厅长|副部长|部长|副主任|主任|副书记|书记|镇长|县长|市长|省长|院长|检察长|副总经理|总经理|经理|定版|审定))）\s*$/;
    var prev;
    do { prev = t; t = t.replace(re, ''); } while (t !== prev);
    return t.trim();
  }
  MC.stripSceneTitleMarker = stripSceneTitleMarker;
  /* ---- 上屏百分比取整（2026-12-29 数字硬伤/假精度修复）----
   * 语料转换残留「约占年收入6.99936%」「占县支出约0.00015%」
   * 这类假精度：占位金额已按万元取整上屏，字面百分比却留
   * 3–5 位小数，玩家按上屏数复算也对不上。填充层统一收口
   * （只动标题/正文/选项/回执，不动条件/效应行的扣盘标注
   * 比例——那是机器账，不是上屏文本）：
   *   小数 >2 位：≥1% 记一位小数（6.99936→7、9.49992→9.5、
   *     69.9989→70、111.994→112），<1% 记两位（0.097→0.1），
   *     <0.005% 记「不足0.01%」（0.00015 不再假装精确）；
   *   「约占…X%」「约X%」且 X≥1、两位小数：约数取整到一位
   *     （约占1.43%→约占1.4%）；<1% 的约数保留两位
   *     （约0.19% 本就是有效精度，不粗化成约0.2% 丢量级）；
   *   其余一位/两位小数与整数百分比原样（完成率78.4% 是
   *     29/37 的真值，执行率42% 整数率容得下万元取整差）。 */
  function fmtPercentText(text) {
    return String(text || '')
      .replace(/(约占[^，。；%]{0,14}?|约)(\d+\.\d+)%/g,
        function (whole, pre, num) {
          var v = Number(num);
          if (v < 0.005) return '不足0.01%';
          if (v < 1) return whole;
          var r = Math.round(v * 10) / 10;
          return pre + (r % 1 === 0 ? String(r) : r.toFixed(1)) + '%';
        })
      .replace(/(\d+\.\d{3,})%/g, function (whole, num) {
        var v = Number(num);
        if (v < 0.005) return '不足0.01%';
        if (v >= 1) {
          var r1 = Math.round(v * 10) / 10;
          return (r1 % 1 === 0 ? String(r1) : r1.toFixed(1)) + '%';
        }
        var r2 = Math.round(v * 100) / 100;
        return (r2 % 1 === 0 ? String(r2)
          : r2.toFixed(2).replace(/0$/, '')) + '%';
      });
  }
  MC.fmtPercentText = fmtPercentText;
  function bandMedianBudget(band) {
    var P = (ST.cfg.panel && ST.cfg.panel.panels) || [];
    for (var i = 0; i < P.length; i++) {
      if (P[i].key !== 'budget' || !P[i].initByLevel) continue;
      var r = P[i].initByLevel[band] || P[i].initByLevel.county;
      if (Array.isArray(r)) return (r[0] + r[1]) / 2;
    }
    return 20;
  }
  /* 财政填充上下文：有 state 读真值，无 state 中位兜底。
   * 返回 {poolWan, sectionWan, portfolioWan, sharePct, budgetYi,
   * fiscal:{balance,...亿元, debtRatio %}, fallback}。 */
  /* 中央席判定：band=central 的部委/班子席，或 teams-central
   * 座位池件（临江高配席 profile.band=province、件按中央锚
   * 写），或 shared 中央段原型。中央件基数切全国锚（见上）。 */
  function isCentralSeat(profile, proto) {
    return (profile && profile.band === 'central') ||
      (proto && (proto.line === 'teams-central' ||
        /^central-/.test(proto.key || '')));
  }
  MC.isCentralSeat = isCentralSeat;
  function fiscalFillContext(core, profile, state, proto) {
    var PN = ST.svc.panel;
    var central = isCentralSeat(profile, proto);
    if (!central && state && state.panels && PN && PN.deptPoolView) {
      try {
        var pool = PN.deptPoolView(state, profile);
        var fv = PN.fiscalView ? PN.fiscalView(state) : null;
        if (pool && fv) return { poolWan: pool.poolWan,
          sectionWan: pool.sectionWan, portfolioWan: pool.portfolioWan,
          fiscalPoolWan: pool.fiscalPoolWan,
          enterprisePoolWan: pool.enterprisePoolWan,
          sharePct: pool.sharePct, budgetYi: pool.budgetYi,
          enterprise: pool.enterprise || null,
          fiscal: { balance: fv.balance,
            monthlyIncome: fv.monthlyIncome,
            monthlyExpense: fv.monthlyExpense,
            monthlySurplus: fv.monthlySurplus, debt: fv.debt,
            debtRatio: fv.debtRatio,
            yearIncome: fv.budgetTarget != null ? fv.budgetTarget
              : fv.monthlyIncome * 12 },
          fallback: false };
      } catch (e) { /* 落兜底，不让填充崩掉供给 */ }
    }
    /* 中央席全国锚：年收入205000亿（作者锚，=budget initByLevel
     * central 中位）、统筹占比固定1%，不读面板不哈希。 */
    var budgetYi = central ? 205000
      : bandMedianBudget(profile && profile.band);
    /* 兜底占比取区间中位 1%，财政派生与 initFiscal 同口径中位：
     * 月支=月收×93%、余额=月结余×12、债务=年收入×1.0。
     * 企业座位兜底走营收锚（与 panel.enterprise 同锚），
     * 不拿财政盘子代理。 */
    var entLine = PN && PN.enterpriseLineOf
      ? PN.enterpriseLineOf(profile && profile.line,
          profile && (profile.deptName || profile.dept)) : null;
    var entBand = central ? 'central' : profile && profile.band;
    var entAnchor = entLine ? ({ power: { county: 12, city: 110,
        province: 1100, central: 38000 },
      tobacco: { county: 5, city: 45, province: 450,
        central: 17000 } }[entLine][entBand] ||
      (entLine === 'power' ? 12 : 5)) : 0;
    var fiscalPoolWan = budgetYi * 10000 * 0.01;
    var entPoolWan = entLine ? entAnchor * 10000 * 0.01 : null;
    /* 电力缺省企业盘；烟草缺省监管财政盘、经营盘另给。 */
    var poolWan = entLine === 'power' ? entPoolWan : fiscalPoolWan;
    var monthlyIncome = budgetYi / 12;
    var monthlyExpense = monthlyIncome * 0.93;
    var surplus = monthlyIncome - monthlyExpense;
    return { poolWan: poolWan, sectionWan: poolWan * 0.25,
      portfolioWan: poolWan * 2.4, fiscalPoolWan: fiscalPoolWan,
      enterprisePoolWan: entPoolWan,
      sharePct: 1, budgetYi: budgetYi,
      enterprise: entLine ? { line: entLine,
        revenueYi: entAnchor, revenueAnchorYi: entAnchor,
        profitYi: entAnchor * (entLine === 'power' ? 0.035 : 0.26),
        marginPct: entLine === 'power' ? 3.5 : 26 } : null,
      fiscal: { balance: surplus * 12, monthlyIncome: monthlyIncome,
        monthlyExpense: monthlyExpense, monthlySurplus: surplus,
        debt: budgetYi, debtRatio: 100,
        yearIncome: budgetYi },
      /* 中央锚是定版口径不是兜底：有 state 也走锚，fallback
       * 只记无 state 的中位兜底。 */
      centralAnchor: central, fallback: !central };
  }

  /* ---- 人物/辖区/考核联动上下文（2026-12-29 联动审计） ----
   * 此前 {人名} 全件同一随机名：科员{人名}拟报科长{人名}是
   * 同一个人，分管副局长{人名}每月换名且与一方名册无关，
   * 定案好感无处写回；{地名} 是 variantPlaces 8 个变体名，
   * 与一方 5 辖区两套地名互不相认，辖区指标从不取值/写回；
   * 考核排名写死在文本里，面板无名次真源。现填充层接真源：
   * 职务/候选人语境的 {人名} 取名册真人（班子/部门正副职/
   * 内设/同事/候选人池，派系语境对齐候选人派系），不同职务
   * 不同人、同职务同人；群众语境仍生成名但与职务人分开。
   * {地名} 优先取一方辖区真名（后缀类型对齐，考核靠后/空缺
   * 语境取对应辖区），指标快照挂 matter，定案写回增速。
   * 考核语境挂 assessmentView 名次快照，定案绩效真挪名次。
   * 无 state（测试/预览）回落生成名，但职务分人照样成立。 */
  var PERSON_TITLES = ['副总经理', '副检察长', '副审计长', '副科长',
    '副处长', '副司长', '副局长', '副厅长', '副部长', '副主任',
    '副院长', '副书记', '副经理', '副股长', '副镇长', '副县长',
    '副市长', '副省长', '总经理', '检察长', '审计长', '科长',
    '处长', '司长', '局长', '厅长', '部长', '院长', '书记',
    '经理', '股长', '主任', '所长', '站长', '校长', '镇长',
    '县长', '市长', '省长', '科员'];
  MC.linkContextFor = function (core, profile, state) {
    if (!state || !ST.svc.orgRoster || !ST.svc.orgRoster.build)
      return null;
    try {
      var view = ST.svc.orgRoster.build(state);
      return { view: view, rosterKey: view.key,
        peopleById: view.peopleById || {},
        jurisdictions: view.jurisdictions || [],
        candidates: view.candidates || [] };
    } catch (e) { return null; }
  };
  function personSnapshot(p, rosterKey) {
    return { id: p.id, name: p.name, title: p.title || '',
      unit: p.unit || '', slot: p.slot || '', role: p.role || null,
      favor: typeof p.favor === 'number' ? p.favor : null,
      ability: typeof p.ability === 'number' ? p.ability : null,
      faction: p.faction || null, origin: p.origin || null,
      rosterKey: rosterKey || null };
  }
  /* 名册真人查找：职务精确匹配优先本单位/内设/班子，其次全
   * 名册同职务确定性取一（seedId 哈希，同一件恒同人）；玩家
   * 本人永不冒充下属/领导出现。候选人按派系语境取池中真人
   * （非五人小组候选池不可见时回落生成名，不泄池）。 */
  function rosterPersonFor(ctx, title, faction, seedId, profile) {
    if (!ctx || !ctx.view) return null;
    var view = ctx.view;
    if (faction || title === '候选人') {
      var pool = (view.candidates || []).filter(function (c) {
        return !faction || c.faction === faction;
      });
      if (!pool.length) pool = view.candidates || [];
      if (!pool.length) return null;
      var ci = Math.floor(I.hash(seedId + '|cand|' + (faction || '')) *
        pool.length) % pool.length;
      return personSnapshot(pool[ci], ctx.rosterKey);
    }
    var pools = [];
    if (view.ownUnit) pools.push([view.ownUnit.chief]
      .concat(view.ownUnit.deputies || []));
    (view.innerUnits || []).forEach(function (u) {
      pools.push([u.chief].concat(u.deputies || []));
    });
    if (view.colleagues) pools.push(view.colleagues);
    if (view.dispatched) pools.push([view.dispatched]);
    (view.systems || []).forEach(function (sys) {
      pools.push(sys.team || []);
      (sys.units || []).forEach(function (u) {
        pools.push([u.chief].concat(u.deputies || []));
      });
    });
    (view.jurisdictions || []).forEach(function (j) {
      pools.push([j.secretary, j.head]);
    });
    for (var pi = 0; pi < pools.length; pi++) {
      var hits = (pools[pi] || []).filter(function (p) {
        return p && !p.isPlayer && !p.vacant && p.name &&
          p.title === title;
      });
      if (hits.length) {
        var hi = Math.floor(I.hash(seedId + '|person|' + title) *
          hits.length) % hits.length;
        return personSnapshot(hits[hi], ctx.rosterKey);
      }
    }
    return null;
  }
  /* 辖区真名选取：后缀类型对齐（{地名}镇不取街道辖区），
   * 状态语境对齐真指标（考核靠后/垫底/招商弱→增速最低辖区，
   * 空缺→正职空缺辖区，靠前/先进→增速最高），其余确定性取一。 */
  function jurisdictionFor(ctx, sceneText, seedId) {
    if (!ctx || !ctx.jurisdictions || !ctx.jurisdictions.length)
      return null;
    var suffix = null;
    var m = String(sceneText || '').match(
      /\{地名\}(街道|镇|县|区|市)/);
    if (m) suffix = m[1];
    var typeOf = { '镇': 'town', '街道': 'street', '县': 'county',
      '区': 'district', '市': 'city' };
    var pool = ctx.jurisdictions.filter(function (j) {
      return !suffix || j.type === typeOf[suffix];
    });
    if (!pool.length) pool = ctx.jurisdictions;
    var t = String(sceneText || '');
    var pick = null;
    if (/考核[^。]{0,10}(靠后|垫底|末位|倒数)|排名[^。]{0,6}(靠后|垫底|末位|倒数)|招商[^。]{0,6}垫底|增速[^。]{0,6}(靠后|垫底|最低)/.test(t))
      pick = pool.slice().sort(function (a, b) {
        return a.incomeGrowth - b.incomeGrowth;
      })[0];
    else if (/空缺|缺编|岗位空/.test(t))
      pick = pool.filter(function (j) {
        return j.vacantCount > 0;
      })[0] || null;
    else if (/考核[^。]{0,10}(靠前|第一|先进)|排名[^。]{0,6}(靠前|第一)/.test(t))
      pick = pool.slice().sort(function (a, b) {
        return b.incomeGrowth - a.incomeGrowth;
      })[0];
    if (!pick) {
      var idx = Math.floor(I.hash(seedId + '|jur') * pool.length) %
        pool.length;
      pick = pool[idx];
    }
    var other = ctx.jurisdictions.filter(function (j) {
      return j.id !== pick.id &&
        (!suffix || j.type === typeOf[suffix]);
    })[0] || ctx.jurisdictions.filter(function (j) {
      return j.id !== pick.id;
    })[0] || pick;
    function stem(j) {
      return String(j.name).replace(/(街道|镇|乡|县|区|市|省|村)$/, '');
    }
    return { id: pick.id, name: pick.name, type: pick.type,
      stem: stem(pick), otherStem: stem(other),
      pop: pick.pop, budget: pick.budget,
      budgetShare: pick.budgetShare, income: pick.income,
      incomeGrowth: pick.incomeGrowth,
      vacantCount: pick.vacantCount,
      secretary: pick.secretary && !pick.secretary.vacant
        ? pick.secretary.name : null,
      head: pick.head && !pick.head.vacant ? pick.head.name : null,
      rosterKey: ctx.rosterKey };
  }

  /* 一件场景的全部文本（标题/正文/选项/回执）共用同一套实体值。
   * state 可选：ensureSceneSupply 传已有 state 读财政真值；
   * 不传按 band 中位财力兜底（县 20 亿）。linkCtx 可选：
   * ensureSceneSupply 一次构建名册上下文供整箱共用。 */
  MC.fillScene = function (core, profile, proto, scene, seedId, state,
      linkCtx) {
    var month = Math.max(1, core.month || 1);
    var rng = ST.svc.rng.at(core.seed || 20261218,
      'scene|' + seedId + '|' + month);
    var person = ST.svc.entity
      ? ST.svc.entity.nameAt(core.seed || 20261218,
          'scene|' + seedId + '|' + month, 0)
      : '王秀英';
    /* 库文称呼是老{人名}/小{人名}，占位符在称呼里只该填姓——填全名
     * 上屏成「老王秀英」。老与裸{人名}同人（同姓），小是另一人
     * （attempt 1 的姓），免得承租人与运营公司同名同姓。 */
    var surname = ST.svc.entity && ST.svc.entity.surnameAt
      ? ST.svc.entity.surnameAt(core.seed || 20261218,
          'scene|' + seedId + '|' + month, 0)
      : '王';
    var surname2 = ST.svc.entity && ST.svc.entity.surnameAt
      ? ST.svc.entity.surnameAt(core.seed || 20261218,
          'scene|' + seedId + '|' + month, 1)
      : '李';
    var sceneTextAll = [scene[0], scene[1]].concat(
      (scene[2] || []).map(function (o) { return o[0] + o[1]; })
    ).join(' ');
    var ctx = linkCtx || MC.linkContextFor(core, profile, state);
    var linkedJurisdiction = /\{地名\}/.test(sceneTextAll)
      ? jurisdictionFor(ctx, sceneTextAll, seedId) : null;
    var stems = placeStems(core, profile);
    var stem0 = linkedJurisdiction ? linkedJurisdiction.stem
      : stems[rng.int(stems.length)];
    var stem1 = linkedJurisdiction ? linkedJurisdiction.otherStem
      : stems.filter(function (s) { return s !== stem0; })[0] || stem0;
    /* 考核名次快照：考核排名语境才挂，取值 panel 真源。 */
    var assessment = null;
    if (state && ST.svc.panel && ST.svc.panel.assessmentView &&
        /考核|排名|名次/.test(sceneTextAll)) {
      try { assessment = ST.svc.panel.assessmentView(state); }
      catch (e) { assessment = null; }
    }
    /* 人名分人账：roleKey→{name, linked}。main=群众主角（老姓
     * 同源），title:X=职务人（名册真人或生成名），cand:派系=
     * 候选人真人。同 roleKey 全文同人，不同 roleKey 不同人。 */
    var personByRole = { main: { name: person, linked: null } };
    var linkedPersons = [];
    var usedNames = {};
    usedNames[person] = 1;
    if (profile && profile.title && core.playerName)
      usedNames[core.playerName] = 1;
    function generatedNameFor(roleKey) {
      for (var attempt = 0; attempt < 24; attempt++) {
        var nm = ST.svc.entity
          ? ST.svc.entity.nameAt(core.seed || 20261218,
              'scene|' + seedId + '|' + month + '|' + roleKey, attempt)
          : '王秀英';
        if (!usedNames[nm]) { usedNames[nm] = 1; return nm; }
      }
      return person;
    }
    function resolvePerson(before, after) {
      var tail = String(before || '').slice(-16);
      var faction = /本土派(候选人)?$/.test(tail) ? '本土派'
        : /改革派(候选人)?$/.test(tail) ? '改革派' : null;
      var title = null;
      if (!faction) {
        for (var ti = 0; ti < PERSON_TITLES.length; ti++) {
          if (tail.slice(-PERSON_TITLES[ti].length) ===
              PERSON_TITLES[ti]) { title = PERSON_TITLES[ti]; break; }
        }
      }
      if (!faction && !title &&
          /(候选人|提名人选|推荐人选)$/.test(tail)) title = '候选人';
      if (!faction && !title) return personByRole.main.name;
      var roleKey = faction ? 'cand:' + faction : 'title:' + title;
      if (personByRole[roleKey]) return personByRole[roleKey].name;
      var linked = rosterPersonFor(ctx, title, faction, seedId,
        profile);
      var name;
      if (linked && !usedNames[linked.name]) {
        name = linked.name;
        usedNames[name] = 1;
        linkedPersons.push(linked);
      } else if (linked) {
        /* 真人与主角/另一职务人重名：保留真人账但上屏生成名
         * 防同名混淆，linked 仍记真人供好感写回。 */
        name = generatedNameFor(roleKey);
        linkedPersons.push(linked);
      } else name = generatedNameFor(roleKey);
      personByRole[roleKey] = { name: name, linked: linked };
      return name;
    }
    var rangeValues = {}, bodyUnitValues = {};
    /* 财政占位先于 {数字} 填：金额由比例×真值算定，不进随机数字池。
     * 同槽位全文同值；slots 记槽位→金额（盘子系万元、财政系亿元/
     * 债务率%），used 标记本件是否用过财政占位。 */
    var fctx = fiscalFillContext(core, profile, state, proto);
    var fiscalAbs = { poolWan: Math.round(fctx.poolWan),
      sectionWan: Math.round(fctx.sectionWan),
      portfolioWan: Math.round(fctx.portfolioWan),
      fiscalPoolWan: Math.round(fctx.fiscalPoolWan || fctx.poolWan),
      enterprisePoolWan: fctx.enterprisePoolWan == null ? null
        : Math.round(fctx.enterprisePoolWan),
      sharePct: fctx.sharePct, budgetYi: fctx.budgetYi,
      enterprise: fctx.enterprise || null,
      /* 裸{盘子}/裸扣盘标注的账类：电力企业、其余财政
       * （烟草裸盘=监管财政，经营须显式写经营盘子）。 */
      defaultKind: fctx.enterprise &&
        fctx.enterprise.line === 'power' ? 'enterprise' : 'fiscal',
      fallback: fctx.fallback, centralAnchor: !!fctx.centralAnchor,
      fiscal: fctx.fiscal, slots: {}, used: false };
    var poolBaseWan = { '盘子': fctx.poolWan,
      '股室盘子': fctx.sectionWan, '分管盘子': fctx.portfolioWan,
      '监管盘子': fctx.fiscalPoolWan,
      '监管股室盘子': (fctx.fiscalPoolWan || 0) * 0.25,
      '监管分管盘子': (fctx.fiscalPoolWan || 0) * 2.4,
      '经营盘子': fctx.enterprisePoolWan,
      '经营股室盘子': (fctx.enterprisePoolWan || 0) * 0.25,
      '经营分管盘子': (fctx.enterprisePoolWan || 0) * 2.4 };
    fiscalAbs.basesWan = {};
    Object.keys(poolBaseWan).forEach(function (k) {
      fiscalAbs.basesWan[k] = poolBaseWan[k] == null ? null
        : Math.round(poolBaseWan[k]);
    });
    /* ---- 硬混合齐次缩放（2026-12-29 wang 裁定：跟着变）----
     * 件内「62户、每户3000元、共{盘子:p%}万元」一类计数×单价
     * +总额占位三元组，以及首投占位+月投字面+总投占位、门槛
     * 字面额与占位额同句的硬混合：总额随盘子缩放，计数/单价/
     * 字面额写死在作者锚下，盘子偏离锚即算式破裂（全库约515
     * 件）。裁定户数单价跟着盘子变：同句齐次缩放——计数与单价
     * 各乘 sqrt(缩放比)、字面金额（小计/月投/门槛）乘全比，
     * 乘积与加减式在缩放后仍闭合；计数取整的残差由单价吸收
     * （单价按实际总额/缩放后计数反算，封顶修正±25%防误绑）。
     * 缩放比=实际盘子/作者锚盘子（锚：乡镇街道2亿、县20亿、
     * 市375亿、省6000亿、中央205000亿年收入×1%；企业营收锚
     * ×1%），中央锚固定比=1不动。无占位句只套用本件已缩放的
     * 同字面计数/金额（选项复述每户500元与正文同值），不新判。
     * 未与单价配对的计数（结构数/时限/无关人数）不动；单价无
     * 配对计数时乘全比（计数固定、单价独担缩放，乘积仍闭合）。 */
    var AUTHOR_ANCHOR_YI = { town: 2, street: 2, county: 20,
      city: 375, province: 6000, central: 205000 };
    var anchorFiscalPoolWan = (AUTHOR_ANCHOR_YI[profile.band] || 20) * 100;
    var anchorEntPoolWan = fctx.enterprise &&
      fctx.enterprise.revenueAnchorYi
      ? fctx.enterprise.revenueAnchorYi * 100 : null;
    var hardScaleFiscal = anchorFiscalPoolWan > 0
      ? (fctx.fiscalPoolWan || fctx.poolWan) / anchorFiscalPoolWan : 1;
    var hardScaleEnt = anchorEntPoolWan && fctx.enterprisePoolWan
      ? fctx.enterprisePoolWan / anchorEntPoolWan : hardScaleFiscal;
    fiscalAbs.hardMixed = { fiscalScale: hardScaleFiscal,
      enterpriseScale: hardScaleEnt, clauses: 0, counts: 0,
      unitPrices: 0, literals: 0, residualFixed: 0 };
    var hardCountMap = {}, hardMoneyMap = {};
    var COUNT_UNIT_RE = '(人次|户次|平方米|乡镇|街道|车位|千瓦时|户|人|名|生|个|家|处|亩|件|项|台|辆|套|村|场|期|室|题|站|点|卷|部|张|册|所|栋|条|班|组|队|吨|单|晚|天|月|年)';
    function fmtScaledCount(v, hadWan, unit, hadGe) {
      var n = Math.max(1, Math.round(v));
      if (hadWan && n >= 10000) {
        var w = Math.round(n / 100) / 100;
        return { text: (w % 1 === 0 ? String(w)
          : String(w).replace(/0$/, '')) + '万' +
          (hadGe ? '个' : '') + unit, value: Math.round(w * 10000) };
      }
      return { text: String(n) + (hadGe ? '个' : '') + unit, value: n };
    }
    function fmtScaledMoney(yuan, origUnit, countForStep, totalYuan) {
      if (origUnit === '万元' || origUnit === '亿元') {
        /* 万元金额至多两位小数（百元精度），不造假精度；
         * 大计数乘积误差相对总额仍在千分级。 */
        var wan = yuan / 10000, dec = wan >= 100 ? 0 : wan >= 10 ? 1 : 2;
        var t = wan.toFixed(dec).replace(/\.?0+$/, '');
        return { text: t + '万元', yuan: Number(t) * 10000 };
      }
      var step = 1;
      if (countForStep && totalYuan) {
        var bound = Math.max(50, Math.min(500, totalYuan * 0.0005));
        [500, 200, 100, 50, 20, 10, 5, 2, 1].forEach(function (s) {
          if (step === 1 && countForStep * s / 2 <= bound &&
              s <= yuan / 20) step = s;
        });
      } else if (yuan >= 10000) step = 10;
      var r = Math.max(step, Math.round(yuan / step) * step);
      return { text: String(r) + '元', yuan: r };
    }
    function scaleHardMixed(text) {
      var src = String(text || '');
      if (!/\{[^}]*盘子/.test(src) &&
          !Object.keys(hardMoneyMap).length &&
          !Object.keys(hardCountMap).length) return src;
      return src.split(/([。；\n])/).map(function (clause) {
        if (/^[。；\n]$/.test(clause) || !clause) return clause;
        var phs = [];
        clause.replace(/\{(监管股室盘子|监管分管盘子|经营股室盘子|经营分管盘子|监管盘子|经营盘子|股室盘子|分管盘子|盘子)(?::(\d+(?:\.\d+)?)%)?\}/g,
          function (whole, base, pct, offset) {
            phs.push({ base: base, pct: pct == null ? 100 : Number(pct),
              index: offset, whole: whole,
              amountWan: (poolBaseWan[base] || 0) *
                (pct == null ? 100 : Number(pct)) / 100,
              ent: base.indexOf('经营') === 0 ||
                (base.indexOf('监管') !== 0 &&
                 fiscalAbs.defaultKind === 'enterprise') });
            return whole;
          });
        if (!phs.length) {
          var out0 = clause;
          Object.keys(hardCountMap).forEach(function (k) {
            out0 = out0.split(k).join(hardCountMap[k]);
          });
          Object.keys(hardMoneyMap).forEach(function (k) {
            out0 = out0.split(k).join(hardMoneyMap[k]);
          });
          return out0;
        }
        var scale = phs[0].ent ? hardScaleEnt : hardScaleFiscal;
        if (!isFinite(scale) || scale <= 0 ||
            Math.abs(scale - 1) < 0.005) return clause;
        var sqrtScale = Math.sqrt(scale);
        /* 字面金额与计数 token（占位符内部数字不算）。 */
        var masked = clause.replace(/\{[^}]*\}/g, function (m) {
          return new Array(m.length + 1).join(' ');
        });
        var moneys = [], counts = [], m;
        var moneyRe = /(\d+(?:\.\d+)?)(亿元|万元|元)/g;
        while ((m = moneyRe.exec(masked))) {
          moneys.push({ index: m.index, whole: m[0],
            value: Number(m[1]), unit: m[2],
            yuan: Number(m[1]) * (m[2] === '亿元' ? 100000000
              : m[2] === '万元' ? 10000 : 1),
            before: clause.slice(Math.max(0, m.index - 16), m.index),
            after: clause.slice(m.index + m[0].length,
              m.index + m[0].length + 8) });
        }
        if (!moneys.length) return clause;
        var countRe = new RegExp('(\\d+(?:\\.\\d+)?)(万)?(个)?' +
          COUNT_UNIT_RE, 'g');
        while ((m = countRe.exec(masked))) {
          counts.push({ index: m.index, whole: m[0],
            value: Number(m[1]) * (m[2] ? 10000 : 1),
            hadWan: !!m[2], hadGe: !!m[3], unit: m[4] });
        }
        /* 单价判定：每U/U均/平均每U/单价/均价/金额每U/金额/U，
         * 或裸金额紧跟计数且与占位总额锚下乘积闭合（40人次
         * 500元合计{盘子}）。 */
        moneys.forEach(function (mo) {
          var um = mo.before.match(new RegExp('(?:每|平均每)(' +
            COUNT_UNIT_RE + ')(?:每月|每年|每天|每晚|每期|年|月)?[^0-9]{0,8}$')) ||
            mo.before.match(/(户均|人均|场均|单均|处均|件均|台均|亩均|均价|单价)[^0-9]{0,8}$/) ||
            mo.after.match(new RegExp('^每(' + COUNT_UNIT_RE + ')')) ||
            mo.after.match(new RegExp('^/(' + COUNT_UNIT_RE + ')'));
          if (um) {
            mo.isUnit = true;
            mo.countUnit = um[1] === '户均' ? '户' : um[1] === '人均' ? '人'
              : um[1] === '场均' ? '场' : um[1] === '处均' ? '处'
              : um[1] === '件均' ? '件' : um[1] === '台均' ? '台'
              : um[1] === '亩均' ? '亩' : um[1] === '单均' ? '个'
              : (um[1] === '均价' || um[1] === '单价') ? null : um[1];
          }
        });
        /* 隐含单价：月卡180元/票价16.5元/户补助1.5万元一类
         * 无「每U」字样但语义是单价，同句有计数与占位总额时
         * 按单价处理（计数单价各 sqrt）；总投/月投/预算等
         * 总量词后的金额是小计，不误判。 */
        moneys.forEach(function (mo) {
          if (mo.isUnit || !counts.length) return;
          if (/(补助|补贴|月卡|票价|租金|餐费|券面|收费|价格|标准|上限|封顶|涨到|提至|提到|降到|多补|上浮)[^0-9]{0,6}$/.test(mo.before) &&
              !/(总|合计|首投|月投|预算|经费|资金|缺口|余额|结余)/.test(mo.before)) {
            mo.isUnit = true; mo.countUnit = null;
          }
        });
        /* 配对计数：同单位最近者；单价单位不明时取最近计数。 */
        moneys.forEach(function (mo) {
          if (!mo.isUnit) return;
          var cands = counts.filter(function (c) {
            return !mo.countUnit || c.unit === mo.countUnit ||
              (mo.countUnit === '生' && c.unit === '人') ||
              (mo.countUnit === '个' && c.hadGe);
          });
          cands.sort(function (a, b) {
            return Math.abs(a.index - mo.index) -
              Math.abs(b.index - mo.index);
          });
          if (cands.length) { mo.paired = cands[0]; cands[0].paired = true; }
          mo.duration = /每月|月标准/.test(mo.before) &&
            /年需|全年|年总投|年支|年增|年补贴|年费用/.test(clause)
            ? 12 : 1;
        });
        /* 裸单价：计数紧邻金额、其后有合计类占位、锚下乘积
         * 与锚总额偏差≤30%。 */
        moneys.forEach(function (mo) {
          if (mo.isUnit) return;
          var near = counts.filter(function (c) {
            return Math.abs(c.index - mo.index) <= 12;
          })[0];
          var total = phs.filter(function (p) {
            return p.index > mo.index;
          })[0];
          if (!near || !total) return;
          var anchorTotalYuan = total.amountWan * 10000 / scale;
          var prod = near.value * mo.yuan;
          if (anchorTotalYuan > 0 &&
              Math.abs(prod - anchorTotalYuan) / anchorTotalYuan <= 0.3) {
            mo.isUnit = true; mo.countUnit = near.unit;
            mo.paired = near; near.paired = true; mo.duration = 1;
          }
        });
        /* 同单位计数全缩放（分档/复述同口径），映射保同值。 */
        var pairedUnits = {};
        moneys.forEach(function (mo) {
          if (mo.isUnit && mo.countUnit) pairedUnits[mo.countUnit] = 1;
        });
        counts.forEach(function (c) {
          if (!c.paired && !pairedUnits[c.unit]) return;
          if (hardCountMap[c.whole]) {
            c.newText = hardCountMap[c.whole];
            c.newValue = parseFloat(c.newText) *
              (/万/.test(c.newText) ? 10000 : 1);
          } else {
            var f = fmtScaledCount(c.value * sqrtScale, c.hadWan,
              c.unit, c.hadGe);
            c.newText = f.text; c.newValue = f.value;
            hardCountMap[c.whole] = f.text;
          }
          fiscalAbs.hardMixed.counts++;
        });
        /* 单价初值与残差校正：找合计类占位总额，锚下乘积和
         * 与锚总额偏差≤30% 才校正，修正封顶±25%。 */
        var unitMoneys = moneys.filter(function (mo) {
          return mo.isUnit && mo.paired;
        });
        unitMoneys.forEach(function (mo) {
          mo.newYuan = mo.yuan * sqrtScale;
        });
        if (unitMoneys.length) {
          var totalPh = phs.filter(function (p) {
            return /合计|共|总投|总价|总额|年需|全年|总费用|预算/.test(
              clause.slice(Math.max(0, p.index - 10), p.index));
          })[0] || phs.filter(function (p) {
            return p.index > unitMoneys[unitMoneys.length - 1].index;
          })[0];
          if (totalPh) {
            var anchorProd = 0, scaledProd = 0;
            unitMoneys.forEach(function (mo) {
              anchorProd += mo.paired.value * mo.yuan *
                (mo.duration || 1);
              scaledProd += (mo.paired.newValue || mo.paired.value) *
                mo.newYuan * (mo.duration || 1);
            });
            var anchorTotal = totalPh.amountWan * 10000 / scale;
            if (anchorTotal > 0 && scaledProd > 0 &&
                Math.abs(anchorProd - anchorTotal) / anchorTotal <= 0.3) {
              /* 残差对齐上屏总额（万元整数/0.1万取整后），
               * 玩家按上屏数验算闭合，不对齐未取整真值。 */
              var dispWan = totalPh.amountWan < 5
                ? Math.round(totalPh.amountWan * 10) / 10
                : totalPh.amountWan < 10000
                  ? Math.round(totalPh.amountWan)
                  : Math.round(totalPh.amountWan / 100) * 100;
              var corr = dispWan * 10000 / scaledProd;
              if (corr >= 0.8 && corr <= 1.25 &&
                  Math.abs(corr - 1) > 0.001) {
                unitMoneys.forEach(function (mo) {
                  mo.newYuan *= corr;
                });
                fiscalAbs.hardMixed.residualFixed++;
              }
            }
            unitMoneys.forEach(function (mo) {
              mo.totalYuan = totalPh.amountWan * 10000;
            });
          }
        }
        moneys.forEach(function (mo) {
          if (hardMoneyMap[mo.whole] && !mo.isUnit) {
            mo.newText = hardMoneyMap[mo.whole];
          } else {
            var y = mo.isUnit
              ? (mo.paired ? mo.newYuan : mo.yuan * scale)
              : mo.yuan * scale;
            var f = fmtScaledMoney(y, mo.unit,
              mo.isUnit && mo.paired
                ? (mo.paired.newValue || mo.paired.value) : null,
              mo.totalYuan || null);
            mo.newText = f.text;
            if (!hardMoneyMap[mo.whole])
              hardMoneyMap[mo.whole] = f.text;
          }
          if (mo.isUnit) fiscalAbs.hardMixed.unitPrices++;
          else fiscalAbs.hardMixed.literals++;
        });
        fiscalAbs.hardMixed.clauses++;
        var reps = counts.filter(function (c) { return c.newText; })
          .map(function (c) {
            return { index: c.index, whole: c.whole, text: c.newText };
          }).concat(moneys.map(function (mo) {
            return { index: mo.index, whole: mo.whole, text: mo.newText };
          })).sort(function (a, b) { return b.index - a.index; });
        var out = clause;
        reps.forEach(function (r) {
          out = out.slice(0, r.index) + r.text +
            out.slice(r.index + r.whole.length);
        });
        return out;
      }).join('');
    }
    function fillFiscal(text) {
      /* 占余额/占月结余百分比真值重算（2026-12-29）：字面
       * 百分比是作者按假定余额算的，运行时余额真值不同即
       * 对不上账。高置信模式才重算：盘子金额占位+万元紧跟
       * 「占(可用)余额/占月结余」+可选{财政:…}的/约+X%
       * （全库707处），金额与分母都取真值；裸「占结余」
       * （净结余/单位结余语义不一）与无金额占位的百分比
       * 不动，防误伤。分母≤0 时百分比无意义，保留原文并
       * 记 ratioSkipped。重算账记 fiscalAbs.ratios。 */
      var src = scaleHardMixed(text).replace(
        /\{(监管股室盘子|监管分管盘子|经营股室盘子|经营分管盘子|监管盘子|经营盘子|股室盘子|分管盘子|盘子)(?::(\d+(?:\.\d+)?)%)?\}万元([、，（]?)(占(?:可用)?(余额|月结余))(\{财政:(?:余额|月结余)\})?(的)?(约)?(\d+(?:\.\d+)?)%/g,
        function (whole, base, pct, sep, zhan, kind, fiscalPh, de,
            yue, literalPct) {
          var p = pct == null ? 100 : Number(pct);
          var amountWan = (poolBaseWan[base] || 0) * p / 100;
          var baseYi = kind === '余额' ? fctx.fiscal.balance
            : fctx.fiscal.monthlySurplus;
          var baseWan = (baseYi || 0) * 10000;
          if (!(baseWan > 0)) {
            fiscalAbs.ratioSkipped = (fiscalAbs.ratioSkipped || 0) + 1;
            return whole;
          }
          var ratio = amountWan / baseWan * 100;
          fiscalAbs.used = true;
          fiscalAbs.slots[base + (pct == null ? '' : ':' + pct + '%')] =
            amountWan >= 5 ? Math.round(amountWan)
              : Math.round(amountWan * 10000) / 10000;
          fiscalAbs.ratios = fiscalAbs.ratios || [];
          fiscalAbs.ratios.push({ kind: kind,
            amountWan: Math.round(amountWan * 100) / 100,
            baseWan: Math.round(baseWan),
            pct: Math.round(ratio * 100) / 100,
            literalPct: Number(literalPct) });
          var pctText;
          if (ratio < 0.005) pctText = '不足0.01%';
          else if (ratio >= 1) {
            var r1 = Math.round(ratio * 10) / 10;
            pctText = (r1 % 1 === 0 ? String(r1) : r1.toFixed(1)) + '%';
          } else {
            var r2 = Math.round(ratio * 100) / 100;
            pctText = (r2 % 1 === 0 ? String(r2)
              : r2.toFixed(2).replace(/0$/, '')) + '%';
          }
          return fmtWanAmount(amountWan, true) + sep + zhan +
            (fiscalPh || '') +
            (ratio < 0.005 ? '' : (de || '')) + (yue || '') + pctText;
        });
      return src
        .replace(/\{(监管股室盘子|监管分管盘子|经营股室盘子|经营分管盘子|监管盘子|经营盘子|股室盘子|分管盘子|盘子)(?::(\d+(?:\.\d+)?)%)?\}(\s*万元)?/g,
          function (whole, base, pct, unit) {
            var p = pct == null ? 100 : Number(pct);
            var wanExact = (poolBaseWan[base] || 0) * p / 100;
            fiscalAbs.used = true;
            fiscalAbs.slots[base + (pct == null ? '' : ':' + pct + '%')] =
              wanExact >= 5 ? Math.round(wanExact)
                : Math.round(wanExact * 10000) / 10000;
            return fmtWanAmount(wanExact, !!unit);
          })
        /* 面板量占位（条线池本地锚，2027-01-01 试点）：{面板:人口|环境|
         * 居民收入|地块|GDP} 填辖区面板真值自带单位，无 state 按
         * band 中位兜底不残留。作者勿再加单位。 */
        .replace(/\{面板:([^}]+)\}/g, function (whole, key) {
          var panels = (state && state.panels) || {};
          var band = (profile && profile.band) || 'town';
          var med = { town: { pop: 5.5, env: 75, income: 2, land: 3250, gdp: 26 },
            county: { pop: 65, env: 72, income: 3.3, land: 34000, gdp: 250 },
            city: { pop: 600, env: 67, income: 4.9, land: 340000, gdp: 5000 },
            province: { pop: 6000, env: 70, income: 5.9, land: 500000, gdp: 75000 },
            central: { pop: 140000, env: 70, income: 4.9, land: 800000, gdp: 1325000 } };
          var m = med[band] || med.town;
          function val(field) {
            return typeof panels[field] === 'number' ? panels[field] : m[field];
          }
          fiscalAbs.used = true;
          if (key === '人口') return (Math.round(val('pop') * 10) / 10) + '万人';
          if (key === '环境') return Math.round(val('env')) + '分';
          if (key === '居民收入') return (Math.round(val('income') * 100) / 100) + '万元';
          if (key === '地块') return Math.round(val('land')) + '亩';
          if (key === 'GDP') return fmtFiscalYi(val('gdp'));
          return '0';
        })
        .replace(/\{财政:([^}]+)\}/g, function (whole, key) {
          var field = FISCAL_KEYS[key];
          /* 未知键 build 侧已拦；运行时兜底填 0 不残留占位上屏。 */
          var v = field ? fctx.fiscal[field] : 0;
          fiscalAbs.used = true;
          fiscalAbs.slots[whole.slice(1, -1)] = v;
          return key === '债务率'
            ? Math.round(v || 0) + '%' : fmtFiscalYi(v);
        });
    }
    function numberValue(range, unit, isOptionText, before) {
      if (range) {
        var k = range[0] + '-' + range[1];
        if (rangeValues[k] == null)
          rangeValues[k] = rng.irange(range[0], range[1]);
        return rangeValues[k];
      }
      var unitKey = (unit || '').slice(0, 3);
      if (isOptionText && bodyUnitValues[unitKey] != null)
        return bodyUnitValues[unitKey];
      var r = bareRange(unit, profile.band, before);
      var v = rng.irange(r[0], r[1]);
      if (!isOptionText && bodyUnitValues[unitKey] == null)
        bodyUnitValues[unitKey] = v;
      return v;
    }
    function fill(text, isOptionText) {
      var src = fillFiscal(text);
      /* 字面框架总额上屏收口：源稿写死的≥7位万元（≥100亿，
       * 电力中央框架总额23999965万元一类）改记亿元/万亿元；
       * 5–6位万元多在分项算式链里（13160+10340=2.35亿），
       * 不动免打碎算式。占位金额已由 fmtWanAmount 同口径。 */
      src = src.replace(/(\d{7,})万元/g, function (whole, num) {
        return fmtWanAmount(Number(num), true);
      });
      return fmtPercentText(src
        .replace(/\{地名\}([^，。；]{0,2})、\{地名\}/g,
          stem0 + '$1、' + stem1)
        .replace(/(转到|分到|送到|调到|邻近|另一个)\{地名\}/g, '$1' + stem1)
        .replace(/\{地名\}/g, stem0)
        .replace(/老\{人名\}/g, '老' + surname)
        .replace(/小\{人名\}/g, '小' + surname2)
        .replace(/\{部门\}/g, profile.deptName || profile.dept || '本单位')
        .replace(/\{人名\}/g, function (whole, offset, full) {
          return resolvePerson(full.slice(0, offset),
            full.slice(offset + whole.length, offset + whole.length + 8));
        })
        /* 单位只认明确量词表（长词优先），不能贪吃后文——
         * 「订旅馆{数字}间住{数字:3-5}晚」若按任意 4 字捕获，
         * 第一个数字会把「间住{数」吞掉，第二个占位符残留上屏。 */
        .replace(/\{数字(?::(\d+)-(\d+))?\}(\s*(?:个百分点|个工作日|个省份|个市州|个县区|个区县|个乡镇|个社区|个城市|个地市|个名额|个项目|个孩子|个窗口|个公益岗|个村|个省|个县|个站|个点|万平方米|平方米|亿元|万元|万人|万床|万条|万户|万名|万件|万笔|万通|万对|千户|千人|公里|小时|个月|人次|元\/人\/晚|元\/人|元\/晚|元\/年|%|元|万|人|户|名|位|个|件|项|张|家|条|省|分|份|倍|床|日|处|对|年|次|岁|回|页|具|晚|周|桌|辆|本|袋|级|顶|笔|座|间|套|样|号|台|块|类|所|亩|卷|段|趟|单|起|场|批|期|月|天|点|度|口|例))?/g,
          function (whole, lo, hi, unit, offset, full) {
            var range = lo != null ? [Number(lo), Number(hi)] : null;
            var before = full.slice(Math.max(0, offset - 8), offset);
            return String(numberValue(range, unit || '', isOptionText,
              before)) + (unit || '');
          }));
    }
    var filledTitle = stripSceneTitleMarker(fill(scene[0], false));
    var filledBody = fill(scene[1], false);
    var filledOptions = scene[2].map(function (o) {
      return { label: fill(o[0], true), receipt: fill(o[1], true) };
    });
    return {
      title: filledTitle,
      body: filledBody,
      options: filledOptions,
      /* person=对口真人优先（actors 对手方），protagonist=群众
       * 主角生成名；linkedPersons/linkedJurisdiction/assessment
       * 为联动账，ensureSceneSupply 挂 matter 并算写回效应。 */
      person: linkedPersons.length ? linkedPersons[0].name : person,
      protagonist: person,
      linkedPersons: linkedPersons,
      linkedJurisdiction: linkedJurisdiction,
      assessment: assessment,
      placeStem: stem0, fiscalAbs: fiscalAbs
    };
  };

  /* ---- 联动标注（2026-12-25 wang：事情与地方情况结合） ----
   * v2 库每件自带条件/效应行；已接线16线旧库无标注，按标题/正文/
   * 选项关键词离线口径补标（运行时确定性派生，不改文本）：条件标签
   * 决定选件加权，选项资源需求与禀赋比对修正绩效，面板效应在
   * 定案后经 core.panelQueue 写回财政/地块/债务账（flushPanelQueue
   * 在有 state 的入口落账，带来源）。科员效应为零（只记绩效与
   * 回执），负责人动条线切片，班子动全盘，量级按层级缩放。 */
  var TAG_RULES = [
    ['财政紧', /财政紧|财政|预算|资金缺口|欠款|债务|融资|库款|保工资|经费紧张|钱紧/],
    ['地块紧', /地块|用地|土地指标|征地|拆迁|工业用地|耕地/],
    ['人口外流', /人口外流|人口|外流|空心|留守|生源减少|老龄/],
    ['环境承压', /环境承压|环境|污染|排放|督察|水质|空气|生态|汛|旱|灾害/],
    ['产业热', /产业热|招商|产业园|项目落地|企业入驻|入驻|扩产|订单|产能/],
    ['农业底子好', /农业底子好|农业|农产品|经济作物|粮食|养殖|种植|农户/],
    ['项目在建', /项目在建|在建|施工|工期|建设进度|工程进度|投产/],
    ['空缺待补', /空缺待补|空缺|缺编|人手不足|岗位空缺|补员|招录/],
    /* 考核名次标签（panel.endowmentTags 同名真源）：名次靠后
     * 时考核整改类件加权先出，靠前时考核表彰/经验类件先出。 */
    ['考核靠后', /考核[^。]{0,10}(靠后|垫底|末位|倒数|排名)|排名[^。]{0,6}(靠后|垫底|末位|倒数)/],
    ['考核靠前', /考核[^。]{0,10}(靠前|第一|先进|表彰)|排名[^。]{0,6}(靠前|第一)/]
  ];
  MC.sceneTagsFor = function (text) {
    var tags = [];
    TAG_RULES.forEach(function (r) {
      if (r[1].test(String(text || ''))) tags.push(r[0]);
    });
    return tags;
  };
  /* 当前地方禀赋标签：优先 panel.endowmentTags(state 真值)，无
   * state 时用属地画像（财政压力/产业热度）派生，口径一致。 */
  MC.endowmentTagsFor = function (core, profile, state) {
    if (state && ST.svc.panel && ST.svc.panel.endowmentTags) {
      try { return ST.svc.panel.endowmentTags(state) || []; }
      catch (e) { /* 落回画像派生 */ }
    }
    var pp = MC.placeProfileFor(profile || {}, null, core && core.seed);
    var tags = [];
    if (pp.fiscalStress >= 62 || pp.debtStress >= 65) tags.push('财政紧');
    if (pp.industryHeat >= 68) tags.push('产业热');
    if (pp.industryHeat <= 42) tags.push('农业底子好');
    if (pp.backlogLevel >= 65) tags.push('项目在建');
    if (core && (core.projects || []).some(function (p) {
      return p.status === 'active'; })) tags.push('项目在建');
    return tags.filter(function (t, i) { return tags.indexOf(t) === i; });
  };
  function optionNeed(label) {
    var t = String(label || '');
    if (/用地|征地|占地|亩|园区|厂房/.test(t)) return '地块紧';
    if (/投入|投资|拨付|补助|补贴|建设|新建|扩建|举债|融资/.test(t))
      return '财政紧';
    if (/招商|引进企业|产业/.test(t)) return '产业热';
    if (/农产品|经济作物|农业|养殖|种植/.test(t)) return '农业底子好';
    return null;
  }
  /* 面板效应：方向由选项动作定，量级档 1-3；staff 恒零。
   * delay 恒零（效应行审计2026-12-29）：选拖延事项只是升级回箱、
   * 并未实施，压减/冻结/批地类面板账若照扣等于没办先落账，
   * 回箱再选实施项还会双扣；全库352个delay选项曾带面板效应，
   * 另469个「暂缓项目」零效应{balance:0,land:0}入队flush是
   * 纯假账，一并取消。 */
  MC.panelEffectFor = function (label, strategy, profile) {
    var seat = (profile && profile.seat) || '';
    if (seat === 'staff' || (profile && profile.kind === 'staff'))
      return null;
    if (strategy === 'delay') return null;
    var t = String(label || '');
    var team = MC.quotaForProfile &&
      MC.quotaForProfile(profile).tier === 'team';
    var mag = team ? 3 : 2;
    var eff = null;
    if (/立项|上马|新建|扩建|产业园|园区/.test(t) &&
        strategy !== 'delay')
      eff = { balance: -mag, debt: mag - 1, land: /用地|亩|园区|厂房/.test(t) ? -1 : 0 };
    else if (/压减|冻结|追回|清收|盘活|处置资产|收回/.test(t))
      eff = { balance: mag - 1, debt: -1 };
    else if (/拨付|补助|补贴|投入|投资/.test(t) && strategy !== 'delay')
      eff = { balance: -1 };
    else if (/批地|供地|出让/.test(t))
      eff = { land: -1, balance: 1 };
    /* 辖区指标维度（2026-12-29 联动审计）：此前效应只有
     * 余额/债务/地块，环境/GDP 面板格事件永远不动（选项含
     * 环保动作 1283 件、招商产业 381 件全是假联动）。env 为
     * 环境指数点，gdpPct 为 GDP 百分比（人口/收入随 GDP
     * 派生跟随，不直写）。无财政效应但有指标效应的选项也
     * 建账（如纯治污整改、关停污染企业）。 */
    var envDelta = 0, gdpPct = 0;
    if (/治污|污染治理|环保整改|生态修复|绿化|减排|污水处理|垃圾分类|河道整治/.test(t))
      envDelta += team ? 1.2 : 0.8;
    if (/化工|冶炼|造纸|印染/.test(t) && /立项|上马|扩建|新建|投产/.test(t))
      envDelta -= team ? 1.5 : 1;
    if (/关停|停产|取缔/.test(t) && /污染|排放|化工|小作坊|散乱污/.test(t)) {
      envDelta += 0.8; gdpPct -= 0.08;
    }
    if (/招商|引进企业|项目落地|投产|产业园|扩产/.test(t))
      gdpPct += team ? 0.18 : 0.1;
    if (/停产|关停|外迁|停工/.test(t) && !/污染|排放|散乱污/.test(t))
      gdpPct -= 0.08;
    if (!eff && !envDelta && !gdpPct) return null;
    eff = eff || {};
    if (envDelta) eff.env = envDelta;
    if (gdpPct) eff.gdpPct = gdpPct;
    eff.mag = mag;
    /* 投入账规格（2026-12-25 wang：旧16线投资类补投入账上屏）。
     * 旧库正文无投入数字，按财政盘子真值在抽件时换算绝对额
     * （investAbs，见 ensureSceneSupply）：首投占余额比、建设期
     * 月投（月结余倍数）、工期、回收期。v2 件正文自带投入账，
     * 不再叠加推算数，避免两套数字打架。 */
    if (eff.balance < 0) {
      var isProject = /立项|上马|新建|扩建|产业园|园区|建设/.test(t);
      eff.invest = isProject
        ? { kind: 'project', share: team ? 0.4 : 0.18,
            monthlySurplusMul: team ? 2.0 : 0.8, months: 6,
            paybackYears: 5 + (t.length % 5) }
        : { kind: 'subsidy', share: 0.05, monthlySurplusMul: 0.3,
            months: 3, paybackYears: null };
    }
    return eff;
  };
  /* 条件适配绩效修正：需求撞紧缺标签扣分，正对富余加分。
   * 财政紧/地块紧是紧缺，产业热/农业底子好是富余。 */
  MC.conditionFitDelta = function (label, tags) {
    var need = optionNeed(label);
    if (!need || !tags || !tags.length) return 0;
    if ((need === '财政紧' || need === '地块紧') &&
        tags.indexOf(need) >= 0) return -10;
    if ((need === '产业热' || need === '农业底子好') &&
        tags.indexOf(need) >= 0) return 7;
    if (need === '农业底子好' && tags.indexOf('产业热') >= 0) return -4;
    return 0;
  };
  /* 扣盘标注（2026-12-29 财政动态写入）：选项效应行（scene[4]，
   * 不上屏）标注扣盘比例的件，定案按 fiscalAbs 金额真扣余额，
   * 与 investAbs 同路；未标注件维持量级档。标注语法（逐选项标
   * 字母，基数缺省统筹盘子）：「A扣盘子20%、B扣股室盘子50%、
   * C扣分管盘子10%」。金额在抽件时按当县盘子算定（万元取整），
   * 挂 option.panelEffect.fiscalAbs={amountWan,pct,base}；
   * flushPanelQueue 以 deltaBalance=-amountWan/10000 入账。
   * 标注与座位无关（经办件扣股室盘子同样真扣，金额小但账真）。 */
  MC.fiscalDeductionFor = function (effectText, idx, fiscalAbs) {
    if (!effectText || !fiscalAbs) return null;
    var letter = 'ABCD'[idx];
    if (!letter) return null;
    /* 入盘子为入账侧（2026-12-29 双向审计：此前只有扣、没有入，
     * 追回/增收/出让类选项只能走量级档，与正文金额对不上）：
     * 「A入盘子20%」amountWan 记负，flush 的
     * deltaBalance=-amountWan/10000 自然变入账。 */
    /* 同选项双标注（2026-12-29 财政扩批11市财政局局长入源实测）：
     * 对冲件「D入盘子2.11%、D扣盘子2.11%」入扣各一、两笔独立
     * 落账不互抵；双扣件「B扣盘子20.18%、B扣盘子5.26%」两笔
     * 支出同选项。旧解析只取首条，双扣漏记第二笔、对冲只记入
     * 不记扣。改逐条全取：entries 留每笔明细，amountWan 为带
     * 符号净额（入负扣正）供余额入账，grossInWan/grossOutWan
     * 留双向毛额供盘子存量账双记。任一笔比例越界整组不认。 */
    /* 烟草按事分盘标注：A扣监管盘子20%（财政账）/
     * A扣经营盘子20%（企业账），可加股室/分管前缀；
     * 裸盘子按 fiscalAbs.defaultKind（电力企业、其余财政）。 */
    var re = new RegExp('(?:^|[，。；、：:\\s])' + letter +
      '\\s*(扣|入)(监管股室盘子|监管分管盘子|经营股室盘子|' +
      '经营分管盘子|监管盘子|经营盘子|股室盘子|分管盘子|盘子)?' +
      '\\s*(\\d+(?:\\.\\d+)?)%', 'g');
    var entries = [], netWan = 0, grossInWan = 0, grossOutWan = 0;
    var fiscalWan = 0, enterpriseWan = 0;
    var m;
    while ((m = re.exec(String(effectText))) !== null) {
      var base = m[2] || '盘子';
      var bases = fiscalAbs.basesWan || {};
      var baseWan = bases[base] != null ? bases[base]
        : base === '股室盘子' ? fiscalAbs.sectionWan
        : base === '分管盘子' ? fiscalAbs.portfolioWan
        : fiscalAbs.poolWan;
      var kind = base.indexOf('经营') === 0 ? 'enterprise'
        : base.indexOf('监管') === 0 ? 'fiscal'
        : (fiscalAbs.defaultKind || 'fiscal');
      var pct = Number(m[3]);
      if (!(pct > 0) || pct > 300) return null;
      var amt = Math.round((baseWan || 0) * pct / 100);
      var signed = m[1] === '入' ? -amt : amt;
      entries.push({ amountWan: signed, pct: pct, base: base,
        kind: kind, credit: m[1] === '入' });
      netWan += signed;
      if (kind === 'enterprise') enterpriseWan += signed;
      else fiscalWan += signed;
      if (m[1] === '入') grossInWan += amt; else grossOutWan += amt;
    }
    if (!entries.length) return null;
    var out = entries.length === 1 ? entries[0]
      : { amountWan: netWan, pct: entries[0].pct,
          base: entries[0].base, credit: netWan < 0,
          entries: entries, grossInWan: grossInWan,
          grossOutWan: grossOutWan };
    out.fiscalAmountWan = fiscalWan;
    out.enterpriseAmountWan = enterpriseWan;
    out.enterprise = enterpriseWan !== 0 && fiscalWan === 0;
    return out;
  };
  /* 家业标注（2026-12-29 双向审计）：事件选项涉及玩家自家钱时
   * 效应行标注「A家业支出3万元 / B家业收入2万元 / C家业礼金
   * 5万元」，定案真扣/真入家业账（支出走 payCash 先干净后黑钱、
   * 收入进干净现金、礼金进非法所得），与家业面板同一本账。
   * 此前场景事件无家业写回通道，正文写花钱/收钱面板纹丝不动。
   * 金额上限 500 万元防标注笔误打穿家业。 */
  MC.householdEffectFor = function (effectText, idx) {
    if (!effectText) return null;
    var letter = 'ABCD'[idx];
    if (!letter) return null;
    var re = new RegExp('(?:^|[，。；、：:\\s])' + letter +
      '\\s*家业(支出|收入|礼金)\\s*(\\d+(?:\\.\\d+)?)\\s*万元');
    var m = String(effectText).match(re);
    if (!m) return null;
    var wan = Number(m[2]);
    if (!(wan > 0) || wan > 500) return null;
    return { kind: m[1] === '支出' ? 'spend'
        : m[1] === '礼金' ? 'illegal' : 'income',
      amountYuan: Math.round(wan * 10000), wan: wan };
  };
  /* 面板写回队列：applyEffects 只记账，flush 时落 state 真值。
   * 同件同选项只入账一次（效应行审计2026-12-29）：事项回箱
   * （拖延/回报/授权缓议）后重选同一选项会再次走 applyEffects，
   * 绩效信任重记是拖延代价，但财政/地块/债务是同一笔实施账，
   * 重复入队=双扣。已入账标记挂 matter.panelApplied（随存档），
   * 改选不同选项是新决策、照常入账。 */
  MC.queuePanelEffect = function (core, matter, option) {
    if (!option || !option.panelEffect) return;
    if (matter && matter.id) {
      matter.panelApplied = matter.panelApplied || {};
      if (matter.panelApplied[option.label]) return;
      matter.panelApplied[option.label] =
        Math.max(1, core.month || 1);
    }
    core.panelQueue = core.panelQueue || [];
    core.panelQueue.push({ month: Math.max(1, core.month || 1),
      matterId: matter && matter.id, title: matter && matter.title,
      label: option.label, effect: option.panelEffect,
      seatLine: matter && matter.seat && matter.seat.line,
      seatBand: matter && matter.seat && matter.seat.band,
      seatProfileId: matter && matter.seat && matter.seat.profileId,
      place: matter && matter.place });
  };
  /* 按表决结果缩放后入队（会议 modified 附条件通过、授权修改后
   * 实施）：量级档/扣盘/投入账/家业同比例缩放，factor<=0 不入账。
   * 会议与授权事项在定案时不直接入队（见 applyEffects 延后口径），
   * 结果出来才按此入账，缓议/否决不扣钱。 */
  MC.queuePanelEffectScaled = function (core, matter, option, factor) {
    if (!option || !option.panelEffect || !(factor > 0)) return;
    if (factor === 1) { MC.queuePanelEffect(core, matter, option); return; }
    var e = I.clone ? I.clone(option.panelEffect)
      : JSON.parse(JSON.stringify(option.panelEffect));
    ['balance', 'debt', 'land', 'env', 'gdpPct'].forEach(function (k) {
      if (typeof e[k] === 'number') e[k] = e[k] * factor;
    });
    if (e.fiscalAbs && typeof e.fiscalAbs.amountWan === 'number') {
      e.fiscalAbs.amountWan = Math.round(e.fiscalAbs.amountWan * factor);
      /* 双标注明细与毛额同比例缩放，不留未缩放旧值。 */
      (e.fiscalAbs.entries || []).forEach(function (en) {
        en.amountWan = Math.round(en.amountWan * factor);
      });
      ['grossInWan', 'grossOutWan', 'fiscalAmountWan',
       'enterpriseAmountWan'].forEach(function (k) {
        if (typeof e.fiscalAbs[k] === 'number')
          e.fiscalAbs[k] = Math.round(e.fiscalAbs[k] * factor);
      });
    }
    if (e.household && typeof e.household.amountYuan === 'number')
      e.household.amountYuan = Math.round(e.household.amountYuan * factor);
    if (e.investAbs) {
      e.investAbs.first *= factor;
      e.investAbs.monthly *= factor;
      e.investAbs.total = e.investAbs.first +
        e.investAbs.monthly * (e.investAbs.months || 6);
    }
    MC.queuePanelEffect(core, matter,
      { label: option.label, panelEffect: e });
  };
  /* 好感写回效应（2026-12-29 联动审计）：选项动作对具名真人
   * 的好感增减。选项文案点名/点职务时只作用于该人，否则只
   * 作用于首位联动真人（对口人），不全员同涨同跌。幅度
   * ±2~6，delay 只小扣（拖着不办伤关系但未实施处置）。 */
  MC.favorDeltaFor = function (label, strategy) {
    var t = String(label || '');
    if (/免职|撤换|停职|移交[^，。]{0,6}(纪|审查)|立案|否决|投反对|反对票/.test(t))
      return -6;
    if (/约谈|通报批评|问责|扣[^，。]{0,6}考核|批评|处罚|追回|责令|检讨/.test(t))
      return strategy === 'aggressive' ? -5 : -4;
    if (/推荐|提拔|力推|投赞成|赞成票|表扬|肯定|采纳|优先[^，。]{0,8}(候选|人选)|支持[^，。]{0,6}(候选|人选|提名)/.test(t))
      return 5;
    if (/退回|驳回|不予|压减|削减|砍掉|叫停/.test(t)) return -2;
    if (/沟通|协调|协商|帮扶|协助|配[^，。]{0,8}(骨干|副手|协助)|听取[^，。]{0,6}意见/.test(t))
      return 2;
    if (/同意|批准|通过|支持|帮[^，。]{0,4}解决|落实|拨付|补助/.test(t))
      return 2;
    if (strategy === 'delay') return -2;
    if (strategy === 'aggressive') return -2;
    if (strategy === 'harmonious') return 1;
    return 0;
  };
  MC.favorEffectsFor = function (label, strategy, linkedPersons) {
    if (!linkedPersons || !linkedPersons.length) return null;
    var delta = MC.favorDeltaFor(label, strategy);
    if (!delta) return null;
    var t = String(label || '');
    var named = linkedPersons.filter(function (p) {
      return (p.name && t.indexOf(p.name) >= 0) ||
        (p.title && t.indexOf(p.title) >= 0);
    });
    var targets = named.length ? named : [linkedPersons[0]];
    return targets.map(function (p) {
      return { person: p, delta: delta };
    });
  };
  /* 辖区增速写回效应：负责人/班子定案才挪辖区指标，科员
   * 经办不直接改辖区增速（与 panelEffect staff 恒零同口径）。 */
  MC.jurisdictionEffectFor = function (label, strategy, profile,
      linkedJurisdiction) {
    if (!linkedJurisdiction) return null;
    var seat = (profile && profile.seat) || '';
    if (seat === 'staff' || (profile && profile.kind === 'staff'))
      return null;
    var t = String(label || '');
    var delta = 0;
    if (strategy === 'delay') delta = -0.2;
    else if (/招商|引进企业|项目落地|投产|扩产|产业园/.test(t))
      delta = 0.4;
    else if (/拨付|补助|补贴|帮扶|支持|整改|建设|扩建/.test(t))
      delta = 0.2;
    else if (/关停|停产|冻结|取缔|通报|问责|扣[^，。]{0,6}考核/.test(t))
      delta = -0.2;
    if (!delta) return null;
    return { jurId: linkedJurisdiction.id,
      jurName: linkedJurisdiction.name,
      rosterKey: linkedJurisdiction.rosterKey,
      deltaGrowth: delta };
  };
  /* 定案写回（applyEffects 调用，与 panelQueue 同入口）：
   * 好感落名册/候选池/班子 relation，辖区增速落 jurAdjust。
   * 同事项同选项只写一次（回箱重选同文案不重复刷好感）。 */
  MC.applyLinkEffects = function (core, matter, option) {
    if (!option || (!option.favorEffects &&
        !option.jurisdictionEffect)) return null;
    if (matter && matter.id) {
      matter.linkApplied = matter.linkApplied || {};
      if (matter.linkApplied[option.label]) return null;
      matter.linkApplied[option.label] =
        Math.max(1, core.month || 1);
    }
    var OR = ST.svc.orgRoster;
    var out = { favor: [], jurisdiction: null };
    if (OR && OR.adjustFavor) {
      (option.favorEffects || []).forEach(function (fe) {
        var r = OR.adjustFavor(core,
          fe.person && fe.person.rosterKey, fe.person, fe.delta,
          (matter && matter.title || '事项') + '：' + option.label,
          matter);
        if (r) out.favor.push(r);
      });
    }
    if (OR && OR.adjustJurisdiction && option.jurisdictionEffect) {
      var je = option.jurisdictionEffect;
      out.jurisdiction = OR.adjustJurisdiction(core, je.rosterKey,
        je.jurId, je.deltaGrowth,
        (matter && matter.title || '事项') + '：' + option.label,
        matter);
    }
    return out;
  };
  MC.flushPanelQueue = function (s) {
    if (!s || !s.core2 || !s.core2.panelQueue ||
        !s.core2.panelQueue.length) return 0;
    var q = s.core2.panelQueue.splice(0);
    var PN = ST.svc.panel;
    q.forEach(function (item) {
      var e = item.effect || {};
      /* 量级档换算：余额/债务按年财政收入比例（档1≈0.4%），
       * 地块按可用地块比例（档1≈0.8%），封顶在 panel 侧。 */
      var budget = (s.panels && s.panels.budget) || 20;
      var land = (s.panels && s.panels.land) || 10000;
      /* 投入账件按上屏首投真扣余额并建项目账（见下方建账）；
       * 建设期月投由 panel.tickMonth 逐月扣余额、运营回收逐月
       * 入账，不再定案时预举债半数（与月投双扣，2026-12-29 修）；
       * 余额扣成负数由财政月结转债务，债务账仍闭环。
       * 扣/入盘标注件按 fiscalAbs 金额真扣/真入余额（万元→亿元），
       * 地块仍按量级档；两者都无的件按量级档换算。
       * 扣盘与 investAbs 不叠加：同件同选项两者都有时以
       * investAbs 为准（首投已含投入额，防双扣）。 */
      /* month 不传 item.month：那是生涯月序（core.month），
       * applyFiscal 的 month 是日历月，混传会把决策账记到错月、
       * 被进月清账清掉且 statBand 决策副显永远对不上。落账月
       * 即 flush 当月（applyFiscal 缺省口径）。 */
      /* 场景项目投资选项定案不扣首投、不建账：只生成项目
       * 谋划实体进链条（谋划→论证→立项审批会），审批表决
       * 通过才由 resolveChainMeeting 排首投扣账并建项目账；
       * 缓议退回论证、否决终止，全程不扣钱。地块/指标效应
       * 同属建设后果，一并等审批。补贴类 invest 照旧定案扣。 */
      var isSceneProject = !!(e.investAbs && e.invest &&
        e.invest.kind === 'project');
      /* 企业账判定按事不按座位：电力全企业；烟草经营件
       * （investAbs/investApproval.enterprise 或 poolKind
       * enterprise）走企业，监管件走财政。 */
      var entInvest = item.seatLine === 'power' ||
        !!(e.investAbs && e.investAbs.enterprise) ||
        !!(e.investApproval && e.investApproval.enterprise);
      var entSeat = entInvest;
      var delta = e.investApproval ? {
        deltaBalance: entSeat ? 0 : -e.investApproval.first,
        deltaDebt: 0, deltaLand: 0,
        source: item.title || '项目立项首投'
      } : isSceneProject ? {
        deltaBalance: 0, deltaDebt: 0, deltaLand: 0,
        source: item.title || '项目谋划'
      } : e.investAbs ? {
        deltaBalance: entSeat ? 0 : -e.investAbs.first,
        deltaDebt: 0,
        deltaLand: (e.land || 0) * land * 0.008,
        source: item.title || '事项决策'
      } : e.fiscalAbs ? {
        /* 分盘落账：监管部分扣财政余额，经营部分只记企业
         * 存量账（下方 recordDeptPoolUse 分 kind），不动财政。
         * 旧存档无 split 字段时按 enterprise 标记整笔判。 */
        deltaBalance: -((e.fiscalAbs.fiscalAmountWan != null
          ? e.fiscalAbs.fiscalAmountWan
          : e.fiscalAbs.enterprise ? 0
          : (e.fiscalAbs.amountWan || 0)) / 10000),
        deltaDebt: (e.fiscalAbs.fiscalAmountWan != null
          ? (e.fiscalAbs.fiscalAmountWan !== 0 ? 1 : 0)
          : e.fiscalAbs.enterprise ? 0 : 1) *
          (e.debt || 0) * budget * 0.004,
        deltaLand: (e.land || 0) * land * 0.008,
        source: item.title || '事项决策'
      } : {
        /* 经营件量级档效应不打财政（企业账无量级金额可记，
         * 只留地块/指标效应）；监管/普通件照旧。 */
        deltaBalance: e.poolKind === 'enterprise' ? 0
          : (e.balance || 0) * budget * 0.004,
        deltaDebt: e.poolKind === 'enterprise' ? 0
          : (e.debt || 0) * budget * 0.004,
        deltaLand: (e.land || 0) * land * 0.008,
        source: item.title || '事项决策'
      };
      /* 辖区指标维度同账入面板（env 点 / gdpPct %，封顶在
       * panel.applyFiscal）；三条金额路径都带，不因扣盘/投入
       * 标注丢指标效应。 */
      if (e.env && !isSceneProject) delta.deltaEnv = e.env;
      if (e.gdpPct && !isSceneProject) delta.deltaGdpPct = e.gdpPct;
      if (PN && PN.applyFiscal) PN.applyFiscal(s, delta);
      /* 扣/入盘同步记盘子存量账（年度已用/剩余进面板），
       * 烟草监管/经营分 kind 两本账。 */
      if (e.fiscalAbs && PN && PN.recordDeptPoolUse) {
        if (e.fiscalAbs.fiscalAmountWan)
          PN.recordDeptPoolUse(s, { line: item.seatLine },
            e.fiscalAbs.fiscalAmountWan, 'fiscal');
        if (e.fiscalAbs.enterpriseAmountWan)
          PN.recordDeptPoolUse(s, { line: item.seatLine },
            e.fiscalAbs.enterpriseAmountWan, 'enterprise');
        if (e.fiscalAbs.fiscalAmountWan == null &&
            e.fiscalAbs.amountWan)
          PN.recordDeptPoolUse(s, { line: item.seatLine },
            e.fiscalAbs.amountWan,
            e.fiscalAbs.enterprise ? 'enterprise' : 'fiscal');
      }
      /* 企业投资首投记企业盘已用（亿元→万元），不扣财政。 */
      if (entSeat && PN && PN.recordDeptPoolUse &&
          !isSceneProject) {
        var entFirst = e.investApproval ? e.investApproval.first
          : e.investAbs ? e.investAbs.first : 0;
        if (entFirst > 0) PN.recordDeptPoolUse(s,
          { line: item.seatLine }, Math.round(entFirst * 10000),
          'enterprise');
      }
      if (!(PN && PN.applyFiscal) && s.panels) {
        s.panels.debt = Math.max(0, (s.panels.debt || 0) + delta.deltaDebt);
        s.panels.land = Math.max(0, (s.panels.land || 0) + delta.deltaLand);
        if (delta.deltaEnv && typeof s.panels.env === 'number')
          s.panels.env = Math.max(0, Math.min(100,
            s.panels.env + delta.deltaEnv));
        if (delta.deltaGdpPct && s.panels.gdp > 0)
          s.panels.gdp *= 1 + delta.deltaGdpPct / 100;
      }
      /* 项目谋划实体（全链条）：场景投资选项定案只生成谋划
       * 实体带投入账真值进链条，不进 core2.projects、不扣首投；
       * 论证后立项审批会表决通过才建账扣首投（matter-chain
       * resolveChainMeeting）。按 matterId 幂等。 */
      if (isSceneProject && s.core2 && MC.proposeSceneProject)
        MC.proposeSceneProject(s.core2, item);
      /* 家业标注落账：支出真扣（先干净后黑钱）、收入真入干净
       * 现金、礼金进非法所得，与家业面板同一本账。 */
      if (e.household && ST.svc.asset) {
        var hh = e.household, AS = ST.svc.asset;
        var note = (item.title || '事项') + '·家业' +
          (hh.kind === 'spend' ? '支出'
            : hh.kind === 'illegal' ? '礼金' : '收入');
        if (hh.kind === 'spend' && AS.payCash) {
          var pr = AS.payCash(s, hh.amountYuan, true);
          if (pr && pr.paid > 0) {
            if (AS.spend) AS.spend(s, pr.paid);
            if (AS.log) AS.log(s, 'family', -pr.paid, note);
          }
        } else if (hh.kind === 'illegal' && AS.addIllegal) {
          AS.addIllegal(s, hh.amountYuan, note);
        } else if (hh.kind === 'income' && AS.addCash) {
          AS.addCash(s, hh.amountYuan, note);
        }
      }
    });
    return q.length;
  };

  /* 抽件序 tie 哈希（2026-12-29 开局同件偏重修复）：旧 tie=
   * FNV(seed|place|seedId)，seedId 只差尾号数字时 FNV 末步
   * (h^digit)*prime 使 tie 成等差聚类——省厅长池月1恒抽
   * 1–9 号一小撮、五局高度重叠。FNV 后加 murmur3 fmix32
   * 雪崩终结，尾号差异全位打散；键带局种子+属地+轮次
   * count：不同局不同序、同局平调换属地换序、每轮复演
   * 重洗（同轮内 count 不变、序稳定）。 */
  MC.sceneOrderTie = function (seed, place, seedId, count) {
    var str = (seed || 20261218) + '|scene-order|' + place + '|' +
      seedId + '|' + (count || 0);
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i); h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16; h = Math.imul(h, 2246822507);
    h ^= h >>> 13; h = Math.imul(h, 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };

  /* ---- 抽件供给（替代 ensureSeedSupply 的新鲜预算口径） ---- */
  MC.ensureSceneSupply = function (core, profile, proto, state) {
    proto = proto || MC.scenePrototypeFor(profile);
    if (!proto) return [];
    if (!proto.line) proto.line = 'mca';
    var month = Math.max(1, core.month || 1);
    var supplyKey = month + '|' + profile.id + '|scene|' + proto.key +
      '|' + (proto.filter || '') +
      (proto.parts ? '|' + proto.parts.map(function (pt) {
        return pt.proto.line + '/' + pt.proto.key + ':' +
          (pt.proto.filter || '');
      }).join('+') : '');
    if (core.supplyKey === supplyKey) return [];
    core.supplyKey = supplyKey; core.supplyMonth = month;
    core.supplyProfileId = profile.id;
    var open = I.openMatters(core).filter(function (m) {
      return !m.interrupt && !m.sudden &&
        (!m.seatProfileId || m.seatProfileId === profile.id);
    });
    var returnOpen = open.filter(MC.isReturnMatter).length;
    /* 定额：事项格与会议格分开，场景库只填事项格（会议另行补额）。 */
    var quota = MC.quotaForProfile ? MC.quotaForProfile(profile)
      : { matters: 6, meetings: 1, tier: 'leader' };
    var openMatters = open.filter(function (m) {
      return !MC.isMeetingMatter(m); });
    var returnCap = Math.floor(quota.matters * 0.34);
    var freshBudget = Math.max(0, quota.matters -
      (openMatters.length - returnOpen) -
      Math.min(returnOpen, returnCap));
    if (!freshBudget) return [];
    var openSeedIds = {};
    core.matters.forEach(function (m) {
      if (['closed', 'failed'].indexOf(m.status) < 0) openSeedIds[m.seedId] = true;
    });
    var used = I.careerUsed(core).seed;
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    /* 排序：抽取次数少优先（未抽完不复用）；同次数内
     * shared/联动/条件只作软偏置叠加局种子哈希 tie（见
     * 下方 score），不再硬档位顶件。 */
    var tags = MC.endowmentTagsFor(core, profile, state);
    /* 归属移池（2027-01-01 wang：该移池就移池，不要登记转交）：
     * sidecar 标注 ann.moveTo=目标机构。乡镇条线池供给时，移出件
     * 不进原机构候选，移入件（座位层级对齐：科员移科员、主任移
     * 主任）并入目标机构候选，seedId 仍按来源原型记账不撞号。 */
    var sceneEntries = proto.scenes;
    var annAll = panelAnnotations();
    /* 街道座位池（2027-01-01 街道624件同乡镇标准）：原型 key 与
     * 乡镇座位池同名（staff/inner/team），标注键加属地前缀
     * street-staff/street-inner/street-team 防串池；移池扫描同
     * 乡镇口径，座位层级对齐（科员移科员、主任移主任），单池
     * 过滤下移入件与原池件同 seedId 时去重（通用件移池后原池
     * 仍在目标机构候选里）。 */
    var streetLocal = !!(proto.local && proto.line === 'street');
    if (annAll && profile.inner &&
        ((profile.band === 'town' && TOWN_INNER_LINES[profile.inner]) ||
         (streetLocal && STREET_UNITS.indexOf(profile.inner) >= 0 &&
          (proto.key === 'staff' || proto.key === 'inner')))) {
      var roleSuffix = /chief$/.test(proto.key || '') ? 'chief' : 'staff';
      var movedIn = [];
      var presentNo = {};
      if (streetLocal) proto.scenes.forEach(function (e0) {
        if (e0 && e0.srcKey === proto.key && e0.no)
          presentNo[e0.no] = true;
      });
      Object.keys(annAll).forEach(function (annKey) {
        var srcKey = annKey;
        if (streetLocal) {
          if (annKey !== 'street-' + proto.key) return;
          srcKey = proto.key;
        } else if (!new RegExp(roleSuffix + '$').test(annKey) ||
            /^street-/.test(annKey)) return;
        Object.keys(annAll[annKey]).forEach(function (idx) {
          var a = annAll[annKey][idx];
          if (a.moveTo === profile.inner &&
              !presentNo[Number(idx) + 1]) {
            movedIn.push({ scene: [a.title || '', a.body || '',
              a.options || [], a.cond || '', ''],
              srcKey: srcKey, no: Number(idx) + 1, proto: proto });
          }
        });
      });
      if (movedIn.length) sceneEntries = proto.scenes.concat(movedIn);
    }
    /* 县级条线跨线移池（2027-01-01 县级改造第1批）：ann.moveTo=
     * 目标线 id（如 data/housing），座位层级对齐（科员移科员、
     * 股长移股长、副职移副职、正职移正职），移入件并入目标线
     * 同层级候选，seedId 按来源标注键记账不撞号；标注键带线
     * 前缀 county-<line>-<role> 防 v2 跨线同名原型串池。 */
    if (annAll && profile.band === 'county' && proto.line &&
        SCENE_LINES[proto.line] && !proto.local) {
      /* inner-deputy 原型（mee/culture，股级不设副职）不作副职
       * 池：其标注逐件 role=staff/inner 记视角，移池按 role 对齐。 */
      var countyRole = /inner-deputy$/.test(proto.key || '') ? null :
        /staff$/.test(proto.key || '') ? 'staff' :
        /(inner|innerChief)$/.test(proto.key || '') ? 'inner' :
        /deputy$/.test(proto.key || '') ? 'deputy' :
        /chief$/.test(proto.key || '') ? 'chief' : null;
      if (countyRole) {
        var countyMovedIn = [];
        Object.keys(annAll).forEach(function (annKey) {
          var m = /^county-([A-Za-z]+)-(staff|inner|deputy|chief|inner-deputy)$/
            .exec(annKey);
          if (!m || m[1] === proto.line) return;
          Object.keys(annAll[annKey]).forEach(function (idx) {
            var a = annAll[annKey][idx];
            var srcRole = m[2] === 'inner-deputy' ? a.role : m[2];
            if (srcRole === countyRole && a.moveTo === proto.line) {
              countyMovedIn.push({ scene: [a.title || '', a.body || '',
                a.options || [], a.cond || '', ''],
                srcKey: annKey, annKey: annKey,
                no: Number(idx) + 1, proto: proto });
            }
          });
        });
        if (countyMovedIn.length)
          sceneEntries = proto.scenes.concat(countyMovedIn);
      }
    }
    var order = sceneEntries.map(function (entry0, i) {
      /* 内设合并池/过滤池/双池 entry 为 {scene,srcKey,no,...}，
       * 其余为场景数组本身。双池件按来源池算 seedId（主池与
       * 兼职池件号不撞、生涯账各记各的）。 */
      var scene = entry0 && entry0.scene ? entry0.scene : entry0;
      var pproto = (entry0 && entry0.proto) || proto;
      var srcKey = entry0 && entry0.srcKey ? entry0.srcKey : pproto.key;
      var no = entry0 && entry0.no ? entry0.no : i + 1;
      var seedId = (pproto.line === 'mca' && !pproto.pooledInner
        ? 'scene-mca-' : 'scene-') +
        (pproto.v2 ? pproto.line + '-' : '') + srcKey + '-' + no +
        (pproto.v2 ? '-v2' : '');
      var usedEntry = used[seedId] || { count: 0, last: 0 };
      /* 条线池面板标注 sidecar（2027-01-01 试点）：cond 覆盖填充式
       * 条件行挂禀赋标签，anchor 拼正文末尾（占位填面板真值），
       * deduct 转扣盘标注进效应行。源 scene 不动，克隆后改。 */
      /* 属地座位池标注键带前缀（street-staff 等，见上移池注），
       * 条线池仍用原型 key；v2 线原型 key 跨线同名（county-staff
       * 等），标注键插入线前缀 county-<line>-staff 防串池，
       * shared 池键 shared-<band>-<role> 不变。跨线移入件 entry
       * 自带 annKey（来源键）直达标注。 */
      var annKey = (entry0 && entry0.annKey) ? entry0.annKey :
        (pproto.local && pproto.line)
          ? pproto.line + '-' + srcKey :
        (pproto.v2 && pproto.line && pproto.line !== 'shared' &&
            /^(county|city|province|central)-/.test(srcKey))
          ? srcKey.replace(/^([a-z]+)-/, '$1-' + pproto.line + '-') :
        srcKey;
      var ann = annAll && annAll[annKey] && annAll[annKey][no - 1];
      var effectText = scene[4] || '';
      if (ann) {
        scene = scene.slice();
        /* 全量深度档（2027-01-01 wang口径）：ann.body/options 整件
         * 覆盖正文与选项回执（本地锚织入正文、选项带地方后果），
         * ann.title 可改标题；anchor 为试点档旧字段，仍兼容拼接。 */
        if (ann.title) scene[0] = ann.title;
        if (ann.body) scene[1] = ann.body;
        if (ann.options) scene[2] = ann.options;
        if (ann.anchor) scene[1] = scene[1] + ann.anchor;
        /* ann.effect 覆盖效应行（街道源件效应行自带扣盘标注，
         * 选项整件改写后字母对不上，覆盖为去标注的写回说明，
         * 扣盘只认 ann.deduct，防双扣）；ann.deductBase 定扣盘
         * 基数（班子按事分：分管类分管盘子、集体拍板统筹盘子
         * 即「盘子」，缺省股室盘子）。 */
        if (ann.effect != null) effectText = ann.effect;
        if (ann.deduct) {
          var dedBase = ann.deductBase || '股室盘子';
          var ded = Object.keys(ann.deduct).map(function (k) {
            return k + '扣' + dedBase + ann.deduct[k] + '%';
          }).join('、');
          effectText = effectText + '。' + ded;
        }
      }
      var condText = (ann && ann.cond) || scene[3] || '';
      /* cond 上屏口径（linkage.condText）：标注 cond 里的占位符
       * 不经 fillScene，清洗为泛称防花括号上屏。 */
      condText = condText.replace(/\{面板:人口\}/g, '常住人口')
        .replace(/\{面板:[^}]+\}/g, '本地指标')
        .replace(/\{财政:[^}]+\}/g, '财政')
        .replace(/\{(股室盘子|分管盘子|盘子)(:[^}]+)?\}/g, '盘子')
        .replace(/\{地名\}/g, '本地').replace(/\{人名\}/g, '当事人')
        .replace(/\{部门\}/g, '相关部门').replace(/\{数字\}/g, '若干');
      var condTags = MC.sceneTagsFor(condText);
      if (!condTags.length && !condText)
        condTags = MC.sceneTagsFor(scene[0] + scene[1]);
      var linked = condTags.some(function (t) {
        return tags.indexOf(t) >= 0; });
      return { scene: scene, no: no, seedId: seedId, proto: pproto,
        /* 移池判定：moveTo 为线 id（县级跨线）按线判，移入件
         * pproto 为目标线原型不移出、源池件移出；moveTo 为机构
         * 名（乡镇/街道座位池）按 profile.inner 判，口径不变。 */
        movedOut: !!(ann && ann.moveTo && (SCENE_LINES[ann.moveTo]
          ? ann.moveTo !== pproto.line
          : profile.inner && ann.moveTo !== profile.inner)),
        shared: !!(entry0 && entry0.shared),
        part: entry0 && entry0.part != null ? entry0.part : 0,
        identity: (entry0 && entry0.identity) || 'main',
        condTags: condTags,
        condText: condText, effectText: effectText, linked: linked,
        count: usedEntry.count || 0, last: usedEntry.last || 0,
        tie: MC.sceneOrderTie(core.seed, pp.place, seedId,
          usedEntry.count || 0) };
    }).filter(function (x) {
      /* 绝对时间断言与当前日历月不符的件当月不进候选
       * （sceneTimeAssertionPasses，无 date 时放行）。 */
      return !x.movedOut && !openSeedIds[x.seedId] &&
        MC.sceneTimeAssertionPasses(x.scene, state && state.date);
    });
    /* 严格轮转（2026-12-25 全座位验重复查出）：抽取次数是第一
     * 排序键，未抽完一轮绝不复演——旧有效次数算法让联动件
     * count1（0.5）排在未抽的带条件件（0.25）/共享件（0.75）
     * 前面，池90件第8月就复演、旧线池120只抽到88件唯一。 */
    /* pa 硬档位改软偏置（2026-12-29 开局同件偏重修复）：旧
     * 档位（shared+10、联动0/无条件1/条件不成立2）把一小撮
     * 件顶到所有局开头——省厅长池联动件仅 chief-60 一件，
     * 五局月1全中且恒居首；shared 严格沉底使首年72件集合
     * 恒为「主池60全+shared12」，五局前12月同件率0.85；
     * 条件不成立件整轮沉底、前12月永不出现。现 score=
     * tie+偏置（shared0.6、联动0/无条件0.25/条件不成立
     * 0.5）：本线仍倾向先出（省厅长月均 shared 约1.6/6），
     * 构成由下方 sharedCap 半箱上限硬守（残留2 主池0件/
     * shared占2/3 已由 cap 堵死，不靠档位）；联动件月1
     * 入选率约三成（无偏置一成），倾向先出但不保证。
     * last 只作末位 tiebreak：轮次重洗已由 tie 带 count
     * 实现，last 硬优先会把上一轮顺序原样复刻。shared 占比
     * 上限见下方补位放宽顺序（2026-12-29：不再因本线新鲜
     * 件不足半箱预先整箱放宽 shared 上限）。 */
    order.forEach(function (x) {
      x.score = (x.shared ? 0.6 : 0) + x.tie +
        (x.linked ? 0 : x.condTags.length ? 0.5 : 0.25);
    });
    order.sort(function (a, b) {
      if (a.count !== b.count) return a.count - b.count;
      return a.score - b.score || a.last - b.last;
    });
    /* 量级：座位池按池层级（街道 profile.band=county 不能套县级
     * 部门口径），部门线按 band；双池逐件按来源池算。 */
    function scaleOf(pproto) {
      return pproto.local
        ? { township: 2, street: 2, 'teams-county': 3, 'teams-city': 3,
            'teams-province': 4, 'teams-central': 4 }[pproto.line] || 3
        : { town: 2, county: 2, city: 3, province: 3,
            central: 4 }[profile.band] || 2;
    }
    function resourceOf(pproto) {
      return { township: '属地统筹资源', street: '属地统筹资源',
        'teams-county': '县级财政统筹', 'teams-city': '市级财政统筹',
        'teams-province': '省级财政统筹',
        'teams-central': '中央财政统筹' }[pproto.line];
    }
    /* 场景件对手方按事件领域/来源池给具体承办主体（2026-12-29
     * wang 截图：「铁野相关单位重新进村补并通报」是 placeStem+
     * 相关单位机拼）。标题判得出领域先用领域承办方（局内采购件
     * 对手是预算单位/供应商，不是地名相关单位），判不出按池：
     * 属地池村（社区）承办人、班子池牵头部门、条线池本线下级
     * 承办单位、共享池本单位承办科室。 */
    function opponentOf(pproto, filled) {
      var dom = I.matterDomainOf ? I.matterDomainOf({
        title: filled.title, body: filled.body,
        context: { object: filled.title } }) : null;
      var byDom = { fin: '预算单位', pub: '基层所队', org: '推荐单位',
        superv: '涉事单位', housing: '施工与物业单位', mca: '乡镇经办单位',
        edu: '涉事学校', health: '涉事医疗机构', mem: '涉事企业',
        mee: '涉事企业', agri: '乡镇与村集体', transport: '承运与养护单位',
        justice: '涉事执法部门', audit: '被审计单位', tax: '涉税企业' };
      if (dom && byDom[dom]) return byDom[dom];
      if (pproto.line === 'township') return '村承办人';
      if (pproto.line === 'street') return '社区承办人';
      if (/^teams-/.test(pproto.line || '')) return '牵头部门';
      if (pproto.shared || pproto.line === 'shared') return '本单位承办科室';
      var byLine = { mca: '乡镇经办单位', fin: '预算单位',
        housing: '施工与物业单位', edu: '涉事学校', health: '涉事医疗机构',
        hrss: '经办机构与用人单位', dev: '项目建设单位', tech: '申报企业',
        natres: '用地单位', transport: '承运与养护单位', agri: '乡镇与村集体',
        water: '乡镇农业农村服务中心', mee: '涉事企业', culture: '景区与演出单位',
        mem: '涉事企业', justice: '涉事执法部门', govOffice: '承办部门',
        data: '报送单位', fsr: '涉事金融机构', pub: '基层所队',
        audit: '被审计单位', tax: '涉税企业', tobacco: '零售户与专卖所',
        power: '供电所与用电户', org: '推荐单位', prop: '涉事媒体与平台',
        united: '涉事企业与人士', polaff: '政法单位', office: '承办部门',
        policy: '调研涉及部门', cyber: '涉事平台', superv: '涉事单位',
        court: '涉案当事人', proc: '侦查机关', npc: '承办部门' };
      return byLine[pproto.line] || '承办单位';
    }
    /* 双池配额主多兼少：主池 2/3、兼职池 1/3（6 件=4+2，机制
     * 件占格后按剩余预算同比例）；某池件被未结件占满时另一池
     * 补位保满箱，不因配额空箱。 */
    var partQuota = null;
    if (proto.parts && proto.parts.length > 1) {
      var mainQuota = Math.max(1, Math.round(freshBudget * 2 / 3));
      partQuota = [mainQuota, Math.max(0, freshBudget - mainQuota)];
    }
    var picks = [], partUsed = [0, 0], sharedUsed = 0;
    /* shared 半箱上限恒定（2026-12-29 shared 占比过高修复）：
     * 旧口径本线新鲜件不足半箱即整箱放宽、补位轮又完全不守
     * 上限，薄池箱内 shared 可占满。定额必须满，放宽顺序
     * 定死：①守 sharedCap+主兼配比抽新鲜件（被上限挡下的
     * 新鲜件存在时复演件不进第一轮）；②新鲜件放宽主兼配比
     * （兼职侧过滤后不足由主池补，反之亦然），仍守 sharedCap；
     * ③新鲜件放宽 sharedCap——本线池抽完而 shared 还有未抽
     * 件时先出 shared 新鲜件，不复演本线旧件（县统战科员
     * 本线27件第12月抽完、shared 96件未动，旧顺序②先放宽
     * 重复冷却致 scene-united-county-staff-1 第12月复演）；
     * ④全池无新鲜件才放宽重复冷却（守上限→放宽配比→放宽
     * sharedCap）补满定额。shared 超半箱只发生在无本线新鲜
     * 件可出时，座位身份不被稀释、种子不短期复演。 */
    var sharedCap = Math.ceil(freshBudget / 2);
    function capsOk(x, relaxPart, relaxShared) {
      if (x.shared) return relaxShared || sharedUsed < sharedCap;
      return relaxPart || !partQuota ||
        partUsed[x.part] < partQuota[x.part];
    }
    function take(x) {
      picks.push(x);
      if (!x.shared) partUsed[x.part]++;
      if (x.shared) sharedUsed++;
    }
    var skippedMinCount = Infinity;
    order.forEach(function (x) {
      if (picks.length >= freshBudget) return;
      /* shared 件不占双池主/兼配额（残留2：领导层 shared
       * part=0 曾挤占主池配额，组织部长箱内主池 0 件）——
       * shared 构成由半箱上限单独管，主多兼少只算本座位双池。 */
      if (!capsOk(x, false, false)) {
        if (x.count < skippedMinCount) skippedMinCount = x.count;
        return;
      }
      if (x.count > skippedMinCount) return;
      take(x);
    });
    /* ②新鲜件放宽主兼配比（守 sharedCap）→③新鲜件放宽
     * sharedCap→④复演件守上限→放宽配比→放宽 sharedCap。
     * stage=[放宽主兼, 放宽sharedCap, 只取新鲜件]；新鲜件=
     * 抽取次数不高于第一轮被上限挡下的最小次数。 */
    [[true, false, true], [true, true, true],
     [false, false, false], [true, false, false],
     [true, true, false]].forEach(
      function (stage) {
        if (picks.length >= freshBudget) return;
        order.forEach(function (x) {
          if (picks.length >= freshBudget ||
              picks.indexOf(x) >= 0) return;
          if (stage[2] && x.count > skippedMinCount) return;
          if (!capsOk(x, stage[0], stage[1])) return;
          take(x);
        });
      });
    var created = [];
    /* 名册联动上下文整箱共用一次构建（真人/辖区真源）。 */
    var linkCtx = MC.linkContextFor(core, profile, state);
    for (var i = 0; i < picks.length; i++) {
      var pick = picks[i];
      var pproto = pick.proto || proto;
      var scale = scaleOf(pproto);
      var poolResource = resourceOf(pproto);
      var filled = MC.fillScene(core, profile, pproto, pick.scene,
        pick.seedId, state, linkCtx);
      var options = filled.options.map(function (o, idx) {
        var strategy = MC.sceneStrategyFor(o.label, idx);
        var effects = MC.sceneEffectsFor(o.label, strategy, scale,
          filled.title, profile);
        effects.perf = Math.max(30, Math.min(98,
          effects.perf + MC.conditionFitDelta(o.label, tags)));
        var pe = MC.panelEffectFor(o.label, strategy, profile);
        /* 扣盘标注：效应行标了比例的选项按抽件时盘子算定金额，
         * panelEffect 为空（科员/无关键词）也建账，保证真扣。
         * delay 选项不扣：拖延未实施、回箱再定案时按新选选项扣，
         * 否则没办先扣+再办双扣（审计时全库有1个此类选项）。 */
        var deduction = strategy === 'delay' ? null
          : MC.fiscalDeductionFor(pick.effectText, idx,
            filled.fiscalAbs);
        /* 盘类显式标签（烟草源稿逐件标）：监管=财政账、
         * 经营=企业账；无标签电力=经营、其余=监管口径。 */
        var poolKind = /盘类：经营/.test(pick.effectText || '')
          ? 'enterprise'
          : /盘类：监管/.test(pick.effectText || '') ? 'fiscal'
          : (filled.fiscalAbs && filled.fiscalAbs.defaultKind) ||
            'fiscal';
        if (deduction) {
          pe = pe || {};
          pe.fiscalAbs = deduction;
        }
        if (pe && (pproto.line === 'tobacco' ||
            profile.line === 'tobacco'))
          pe.poolKind = poolKind;
        /* 家业标注同路：delay 未实施不扣不入，回箱再定案按新选入账。 */
        var household = strategy === 'delay' ? null
          : MC.householdEffectFor(pick.effectText, idx);
        if (household) {
          pe = pe || {};
          pe.household = household;
        }
        if (pe && pe.invest && !pick.condText && state &&
            ST.svc.panel && ST.svc.panel.fiscalView) {
          var fv = null;
          try { fv = ST.svc.panel.fiscalView(state); } catch (e) { fv = null; }
          if (fv && typeof fv.balance === 'number') {
            /* 中央席投入基数同切全国锚（fiscalAbs.fiscal 为锚
             * 派生余额/结余），不按本地面板余额缩放首投。 */
            if (filled.fiscalAbs && filled.fiscalAbs.centralAnchor &&
                filled.fiscalAbs.fiscal)
              fv = filled.fiscalAbs.fiscal;
            var surplus = fv.monthlySurplus != null
              ? fv.monthlySurplus : fv.monthSurplus;
            /* 经营件投入基数=企业盘子（亿元），监管件按财政
             * 余额；电力全经营。 */
            var entPoolYi = poolKind === 'enterprise' &&
              filled.fiscalAbs &&
              filled.fiscalAbs.enterprisePoolWan != null
              ? filled.fiscalAbs.enterprisePoolWan / 10000 : null;
            var first = entPoolYi != null
              ? Math.max(0.001, entPoolYi * pe.invest.share)
              : Math.max(0.1,
                  Math.abs(fv.balance) * pe.invest.share);
            var monthly = surplus > 0
              ? surplus * pe.invest.monthlySurplusMul
              : first / pe.invest.months;
            pe.investAbs = { first: first, monthly: monthly,
              months: pe.invest.months,
              total: first + monthly * pe.invest.months,
              paybackYears: pe.invest.paybackYears,
              enterprise: entPoolYi != null,
              balanceAt: fv.balance, surplusAt: surplus };
          }
        }
        return { label: o.label, receipt: o.receipt, strategy: strategy,
          effects: effects, panelEffect: pe,
          /* 人物好感/辖区增速写回效应（定案 applyLinkEffects
           * 落名册真源；无联动真人/辖区为 null 不建账）。 */
          favorEffects: MC.favorEffectsFor(o.label, strategy,
            filled.linkedPersons),
          jurisdictionEffect: MC.jurisdictionEffectFor(o.label,
            strategy, profile, filled.linkedJurisdiction) };
      });
      var h = I.hash(pick.seedId + '|' + month);
      var matter = MC.createMatter(core, {
        seedId: pick.seedId,
        title: filled.title, body: filled.body,
        source: 'scene-lib', channel: 'scene-lib',
        inboxSourceKind: 'scene-lib', kind: 'matter',
        sceneLib: { line: pproto.line, proto: pproto.key,
          protoName: pproto.name, no: pick.no, local: !!pproto.local,
          identity: pick.identity, filter: pproto.filter || null },
        seat: { profileId: profile.id, platform: profile.platform,
          system: profile.system || profile.sys, seat: profile.seat,
          band: profile.band, affairBand: profile.affairBand,
          /* 座位池不是条线：seat/seed/portfolio 的 line 记座位本身
           * 的条线身份（gov/party-lead 等），池 id 只记 sceneLib。 */
          line: (pproto.local || pproto.shared) ? profile.line : pproto.line,
          scope: profile.scope,
          jurisdiction: profile.jurisdiction },
        seatProfileId: profile.id, seatProfile: I.clone(profile),
        seedLine: (pproto.local || pproto.shared) ? profile.line : pproto.line,
        portfolioLine: (pproto.local || pproto.shared) ? profile.line : pproto.line,
        /* 班子原型事项是班子身份（构成/身份账），科员与各办中心
         * 负责人是条线身份；双池逐件按来源池记（组织部长主池
         * 条线件记 line、常委兼职件记 team）。 */
        identityClass: pproto.local &&
          ['staff', 'inner'].indexOf(pproto.key) < 0 ? 'team' : 'line',
        topic: filled.title,
        place: pp.place,
        actors: [
          { role: 'responsible-seat', name: profile.title },
          { role: 'counterparty', name: filled.person }
        ],
        context: { object: I.shortNounText(filled.title, 12),
          sticking: '处置口径待定',
          resource: poolResource ||
            (profile.resources && profile.resources[0]) ||
            (SCENE_LINES[pproto.line] || {}).resource || '专项资金',
          opponent: opponentOf(pproto, filled),
          decisionObject: filled.title, deadlineText: '本月内',
          form: 'scene-' + pproto.key, domain: pproto.line + '-scene' },
        conflictKey: pproto.line + '-scene|' + pproto.key + '|' + pick.no,
        skeletonKey: 'scene|' + pproto.key,
        weight: scale >= 4 ? 2 : 1,
        urgency: 55 + Math.floor(h * 30),
        impact: 50 + Math.floor(((h * 7) % 1) * 30),
        deadlineMonth: month + 2,
        resources: { attention: 1 }, attentionCost: 1,
        linkage: { tags: pick.condTags, linked: pick.linked,
          /* 已接线旧线件无条件/效应行：标注口径补常规件，不留空。 */
          condText: pick.condText || '常规件（无地方条件触发）',
          effectText: pick.effectText || '效应按选项面板效应账写回',
          endowment: tags.slice() },
        options: options
      });
      /* 财政动态件：填充金额账挂 matter（槽位→金额），供上屏
       * 对账与扣盘写回；未用财政占位的件不挂，存档不增负。 */
      if (filled.fiscalAbs && filled.fiscalAbs.used)
        matter.fiscalAbs = filled.fiscalAbs;
      /* 人物/辖区/考核联动账挂 matter：真人快照（好感写回
       * 目标）、辖区指标快照（人口/财政/增速取值）、考核名次
       * 快照（定案绩效挪名次后可对账）。无联动不挂。 */
      if (filled.linkedPersons && filled.linkedPersons.length)
        matter.linkedPersons = filled.linkedPersons;
      if (filled.linkedJurisdiction)
        matter.linkedJurisdiction = filled.linkedJurisdiction;
      if (filled.assessment) matter.assessment = filled.assessment;
      I.applyPlaceEffects(matter, pp);
      I.recordRepetition(core, matter);
      core.supplyLog = core.supplyLog || [];
      core.supplyLog.push({ month: month, profileId: profile.id,
        seedId: pick.seedId, seedLine: pproto.line, supplyClass: 'scene-lib',
        proto: pproto.key, identity: pick.identity, fresh: true });
      created.push(matter);
    }
    return created;
  };

  /* ---- 座位池原型映射（乡镇/街道/各级班子/中央，扩库接管） ----
   * 乡镇/街道不是部门条线：科员（月4）、各办中心主任副主任
   * （月6+1会议）、委员会成员（月6+2会议）三原型，委员会池
   * 再按角色标题分池——书记只抽书记件、镇长/街道主任只抽正职
   * 件（2026-12-25 wang：镇书记镇长分池，不再同池串角色）；
   * 专职副书记兼政法委员走副书记主池+平安口兼职池；副镇长/
   * 街道副主任按分管口过滤；组织委员（兼宣传）、统战委员
   * （兼武装）、派出所所长有专属标题件，按角色分池。
   * 县/市/省班子：书记兼民大主任（书记主池+民大兼职池）、
   * 政府正职单池、专职副书记兼政法委书记（副书记主池+政法委
   * 兼职池）、常务/常委副职（政府副职主池按分管过滤+常委通用
   * 兼职池）、分管副职（政府副职主池按分管过滤+分管首线主官
   * 兼职池）、公安副职兼公安局长（公安主池+政府副职兼职池）、
   * 组织/宣传/统战/纪委主官与秘书长兼常委（本部门主官主池+
   * 常委分口兼职池，宣传/统战抽本口+通用，组织/纪委/秘书长
   * 只抽通用，别口件不进箱）、两办主任列席（本办主池+班子
   * 通用兼职池）。
   * 中央：主席/总理单池；副总理按分管过滤单池；政务委员兼
   * 公安部长/政务院秘书长（政务委员主池按口过滤+兼任部门
   * 主官兼职池，主身份政务委员）。中央其余席位（委员部长、
   * 两高主官、民大正副主任、监察委员会主任）不在四原型内，保留
   * 旧供给；高配走下级主官主池+上级班子通用兼职池（主多兼
   * 少）；闲置岗不接管。 */
  var TOWN_ROLE_FILTERS = {
    secretary: /^(书记|街道书记|工委书记)/,
    head: /^(镇长|街道主任)/,
    deputySec: /^专职副书记/,
    superv: /^(纪委书记|纪工委书记)/,
    peace: /^分管平安(副镇长|副主任)/,
    org: /^组织委员/,
    united: /^统战委员/,
    police: /^派出所所长/
  };
  /* 乡镇/街道内设串口过滤（2027-01-01 wang 批准）：主任池
   * 120 件标题全带机构名、科员池正文自报所在机构，整池返回
   * 时街道主任抽到本办件仅 16%~22%、乡镇主任仅 12.5%~15.8%
   * （乡镇科员显性自报 47 件，串口约 28%~33%）。按 profile
   * 所在机构过滤：主任认标题机构名（乡镇标题多为简称前缀，
   * 执法队长/副队长归综合行政执法队），科员认正文自报
   * （「我坐X的岗」「我手头在X管的」「我在X只能…」等），
   * 无自报件为通用件保留，提及别机构作对手方/转交不算串口。
   * 所在机构认不出（旧档/合成画像）或过滤后不足 12 件时
   * 放宽回整池，不抽空。条线池仅座位池未加载时回落且已按
   * TOWN_INNER_LINES 隔离，不在此过滤。 */
  var STREET_UNITS = ['综合治理办公室', '社会事务办公室',
    '平安建设办公室', '城市管理办公室', '综合行政执法队'];
  var TOWN_UNITS = ['经济发展办公室', '社会事务办公室',
    '综合治理办公室', '平安建设办公室', '便民服务中心',
    '综合行政执法队', '农业农村服务中心'];
  /* 乡镇主任池标题机构简称前缀 -> 全称（长名在前防误认）。 */
  var TOWN_TITLE_ALIAS = [
    ['农业农村服务中心', '农业农村服务中心'],
    ['便民服务中心', '便民服务中心'],
    ['综合治理', '综合治理办公室'],
    ['经济发展', '经济发展办公室'],
    ['社会事务', '社会事务办公室'],
    ['平安建设', '平安建设办公室'],
    ['农业中心', '农业农村服务中心'],
    ['便民中心', '便民服务中心'],
    ['执法副队长', '综合行政执法队'],
    ['执法队', '综合行政执法队']
  ];
  function localUnitOf(profile, units) {
    var text = [profile.inner, profile.unit,
      (profile.areas || []).join('、')].filter(Boolean).join(' ');
    for (var i = 0; i < units.length; i++)
      if (text.indexOf(units[i]) >= 0) return units[i];
    if (/^(副)?队长$/.test(String(profile.title || '')))
      return '综合行政执法队';
    return null;
  }
  function streetSceneUnitClaim(scene, role) {
    var title = String(scene[0] || ''), body = String(scene[1] || '');
    var i, u;
    if (role === 'inner') {
      if (/^执法队?(副)?队长/.test(title)) return '综合行政执法队';
      for (i = 0; i < STREET_UNITS.length; i++) {
        u = STREET_UNITS[i];
        if (title.indexOf(u) === 0) return u;
      }
      return null;
    }
    for (i = 0; i < STREET_UNITS.length; i++) {
      u = STREET_UNITS[i];
      if (body.indexOf('我坐' + u + '的岗') >= 0 ||
          body.indexOf(u + '这边') === 0 ||
          body.indexOf('分到了' + u) >= 0) return u;
    }
    return null;
  }
  function townSceneUnitClaim(scene, role) {
    var title = String(scene[0] || ''), body = String(scene[1] || '');
    var i, u;
    if (role === 'inner') {
      for (i = 0; i < TOWN_TITLE_ALIAS.length; i++)
        if (title.indexOf(TOWN_TITLE_ALIAS[i][0]) === 0)
          return TOWN_TITLE_ALIAS[i][1];
      return null;
    }
    for (i = 0; i < TOWN_UNITS.length; i++) {
      u = TOWN_UNITS[i];
      if (body.indexOf('我手头在' + u) >= 0 ||
          body.indexOf('我在' + u) >= 0 ||
          body.indexOf(u) === 0 ||
          body.indexOf('来' + u) >= 0 ||
          body.indexOf('堵在' + u + '门口') >= 0 ||
          body.indexOf('在' + u + '失败') >= 0 ||
          body.indexOf('处罚由' + u) >= 0) return u;
    }
    return null;
  }
  function localUnitProto(pool, role, profile) {
    var proto = localProto(pool, role);
    if (!proto) return null;
    var isTown = pool === 'township';
    var unit = localUnitOf(profile, isTown ? TOWN_UNITS : STREET_UNITS);
    if (!unit) return proto;
    var claimOf = isTown ? townSceneUnitClaim : streetSceneUnitClaim;
    var filtered = filterProto(proto, function (scene) {
      var claim = claimOf(scene, role);
      return !claim || claim === unit;
    }, pool + ':' + role + ':' + unit);
    if (!filtered || filtered.scenes.length < 12) return proto;
    return filtered;
  }
  function townTeamProtoFor(kind, tr, profile) {
    var pool = kind === 'town' ? 'township' : 'street';
    var team = localProto(pool, 'team');
    if (!team) return null;
    var areas = ((profile.areas || []).join('、') + ' ' +
      String(profile.portfolio || ''));
    /* 通用委员会件（联系村社区/包案/会议表决/分工协调，标题
     * 无角色前缀）作各角色兼职池（2026-12-25 全座位验重复：
     * 乡镇街道委员会角色池24-49件是全场最高重复，通用件是
     * 每个委员真要办的事，主池角色件2/3+通用1/3）。 */
    var generic = filterProto(team, function (scene) {
      return !Object.keys(TOWN_ROLE_FILTERS).some(function (k) {
        return TOWN_ROLE_FILTERS[k].test(scene[0]);
      }) && !/^(副镇长|副主任|分管)/.test(scene[0]);
    }, pool + ':committee-generic');
    if (['secretary', 'head', 'superv', 'org', 'united', 'police']
        .indexOf(tr) >= 0)
      return dualProto(filterProto(team, function (scene) {
        return TOWN_ROLE_FILTERS[tr].test(scene[0]);
      }, pool + ':' + tr), generic, tr, '委员会');
    if (tr === 'deputySec')
      return dualProto(
        filterProto(team, function (scene) {
          return TOWN_ROLE_FILTERS.deputySec.test(scene[0]);
        }, pool + ':deputySec'),
        filterProto(team, function (scene) {
          return TOWN_ROLE_FILTERS.peace.test(scene[0]) ||
            (!Object.keys(TOWN_ROLE_FILTERS).some(function (k) {
              return TOWN_ROLE_FILTERS[k].test(scene[0]);
            }) && !/^(副镇长|副主任|分管)/.test(scene[0]));
        }, pool + ':peace-generic'),
        '专职副书记', '政法委员');
    if (tr === 'exec' || tr === 'viceSocial') {
      var viceRe = kind === 'town'
        ? (tr === 'exec' ? /^分管(农业|建设|经济|财政)副镇长|^副镇长/
            : /^分管(民政|平安)副镇长|^副镇长/)
        : (tr === 'exec' ? /^分管城管副主任|^副主任/
            : /^分管(民政|平安|综合治理)副主任|^副主任/);
      /* 分管口与标题对不上时（如副镇长分管水利）按 areas 再认
       * 一次农业/建设口，不把人赶到无件可抽。 */
      if (kind === 'town' && /水利|农业/.test(areas)) viceRe =
        /^分管(农业|建设)副镇长|^副镇长/;
      return dualProto(filterProto(team, function (scene) {
        return viceRe.test(scene[0]);
      }, pool + ':' + tr), generic, tr, '委员会');
    }
    /* 其余角色剔除书记/正职/副书记/纪委标题件后抽委员会件。 */
    return filterProto(team, function (scene) {
      return !/^(书记|街道书记|工委书记|镇长|街道主任|专职副书记|纪委书记|纪工委书记)/
        .test(scene[0]);
    }, pool + ':' + tr + '-generic');
  }
  MC.sceneLocalPrototypeFor = function (profile) {
    if (!profile || profile.idle || !ST.content || !ST.content.sceneV2)
      return null;
    var kind = MC.teamKind ? MC.teamKind(profile) : profile.band;
    /* 高配纵向双重：下级主官是主身份（主池），上级班子席位
     * 是兼职（兼职池只抽通用件，不抽别口分管件）。 */
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    /* 临江书记（2026-12-29 wang定版4+4）：新23席池入源后单池
     * linjiang，不再省书记主池+政务委员兼职双池；旧池期回落双池。 */
    if (gaopei && gaopei.key === 'centralLinjiang') {
      var lj = localProto('teams-central', 'linjiang');
      if (lj && lj.scenes && lj.scenes.length) return lj;
    }
    if (gaopei) {
      var lower = localProto('teams-' + gaopei.lowerBand, 'secretary');
      var upper = gaopei.bureau
        ? filterProto(localProto('teams-central', 'councilor'),
            function (scene) {
              return !MC.deputySceneLinesOf(scene);
            }, 'councilor:generic')
        : gaopei.standing ? standingProtoFor(gaopei.upperBand, 'generic')
        : govDeputyProtoFor(gaopei.upperBand, []);
      return dualProto(lower, upper, gaopei.lowerTitle, gaopei.upperTitle);
    }
    if (kind === 'town' || kind === 'street') {
      var pool = kind === 'town' ? 'township' : 'street';
      if (profile.seat === 'staff' || profile.kind === 'staff' ||
          profile.kind === 'clerk')
        return localUnitProto(pool, 'staff', profile);
      if (profile.kind === 'inner')
        return localUnitProto(pool, 'inner', profile);
      var tr = MC.playerTeamRole ? MC.playerTeamRole(profile) : null;
      if (tr) return townTeamProtoFor(kind, tr, profile);
      if (['chief', 'chair', 'deputy', 'exec'].indexOf(profile.kind) >= 0)
        return filterProto(localProto(pool, 'team'), function (scene) {
          return !/^(书记|街道书记|工委书记|镇长|街道主任)/.test(scene[0]);
        }, pool + ':team-generic');
      return localUnitProto(pool, 'inner', profile);
    }
    if (['county', 'city', 'province'].indexOf(kind) >= 0) {
      var role = MC.playerTeamRole ? MC.playerTeamRole(profile) : null;
      if (!role) return null;
      var dual = MC.dualIdentityFor ? MC.dualIdentityFor(profile) : null;
      var lines = (dual && dual.lines) || profile.portfolioLines ||
        (profile.line ? [profile.line] : []);
      if (role === 'secretary')
        return dualProto(localProto('teams-' + kind, 'secretary'),
          lineChiefProto('npc', kind), '书记', '民大常委会主任');
      if (role === 'head') return localProto('teams-' + kind, 'gov-chief');
      if (role === 'deputySec')
        return dualProto(localProto('teams-' + kind, 'deputy-secretary'),
          lineChiefProto('polaff', kind), '专职副书记', '政法委书记');
      if (role === 'exec' || role === 'viceStanding')
        return dualProto(govDeputyProtoFor(kind, lines),
          standingProtoFor(kind, 'generic'),
          role === 'exec' ? '常务副职' : '常委副职', '常委');
      if (String(role).indexOf('vice') === 0)
        return dualProto(govDeputyProtoFor(kind, lines),
          lines.length ? viceConcurrentProto(lines, kind) : null,
          '政府副职', '分管条线');
      if (role === 'policeVice')
        return dualProto(lineChiefProto('pub', kind),
          govDeputyProtoFor(kind, ['pub', 'justice']),
          '公安局长', '政府副职');
      if (['org', 'prop', 'united', 'superv', 'secGen'].indexOf(role) >= 0) {
        var mainLine = role === 'secGen' ? 'office' : role;
        var port = role === 'prop' ? 'prop'
          : role === 'united' ? 'united' : 'generic';
        return dualProto(lineChiefProto(mainLine, kind),
          standingProtoFor(kind, port),
          profile.title || mainLine, '常委');
      }
      if (role === 'office')
        return dualProto(lineChiefProto('office', kind),
          standingProtoFor(kind, 'generic'), '委员会办公室主任', '列席常委会');
      if (role === 'govOffice' || role === 'govDeputySec')
        return dualProto(lineChiefProto('govOffice', kind),
          govDeputyProtoFor(kind, []), '政府办公室', '列席政府常务会');
      return standingProtoFor(kind, 'generic');
    }
    if (kind === 'central') {
      var crole = MC.playerTeamRole ? MC.playerTeamRole(profile) : null;
      if (!crole) {
        /* 网信/政研中央正职无班子席位角色，按本线正职池接管；
         * 中央民大专工委副职无班子席位角色，按内设副职池接管。 */
        if (profile.kind === 'chief' &&
            ['policy', 'cyber'].indexOf(profile.line) >= 0)
          return lineChiefProto(profile.line, 'central');
        return npcCentralInnerProto(profile);
      }
      /* 新23席池优先（2026-12-29定版）：centralRole单池60件不串口；
       * 民大专工委内设座位先走内设池，不被npcChair/npcVice席池吞。
       * 旧900池无此key，回落下方旧映射。 */
      var npcInnerFirst = npcCentralInnerProto(profile);
      if (npcInnerFirst) return npcInnerFirst;
      var central23First = localProto('teams-central', crole);
      if (central23First && central23First.scenes &&
          central23First.scenes.length) return central23First;
      if (crole === 'chairman') return localProto('teams-central', 'secretary');
      if (crole === 'premier') return localProto('teams-central', 'premier');
      /* 新23席池入源后vp1-4/police/govSecGen单池接管（2026-12-29
       * 定版单池60不串口），须在下方旧vice-premier/councilor
       * 过滤分支之前认领，否则六席永远到不了新池；旧池期无此
       * key回落旧分支。 */
      var central23Early = localProto('teams-central', crole);
      if (central23Early && central23Early.scenes &&
          central23Early.scenes.length &&
          (String(crole).indexOf('vp') === 0 ||
           crole === 'police' || crole === 'govSecGen'))
        return central23Early;
      if (String(crole).indexOf('vp') === 0) {
        var vpLines = { vp1: ['dev', 'fin', 'tax', 'audit', 'edu', 'tech', 'data', 'mee'],
          vp2: ['fsr', 'natres', 'housing', 'transport'],
          vp3: ['agri', 'water', 'health', 'mca', 'hrss', 'culture', 'tobacco'],
          vp4: ['tech', 'mem', 'power', 'data'] }[crole] || [];
        return filterProto(localProto('teams-central', 'vice-premier'),
          function (scene) {
            var ls = MC.vicePremierSceneLinesOf(scene);
            return !ls || vpLines.some(function (l) {
              return ls.indexOf(l) >= 0;
            });
          }, 'vice-premier:' + crole);
      }
      if (crole === 'police' || crole === 'govSecGen') {
        /* 政务委员池含政法口件与政务院秘书长专属件：秘书长抽
         * 专属件+政务院运转通用件、政法口件不进箱；公安部长
         * 不抽秘书长专属件。 */
        var concLine = crole === 'police' ? 'pub' : 'govOffice';
        var polRe = /公安|政法|司法|信访|反诈|命案|走私|禁毒|消防|地震|安全|监察|矫正|治安|边境|积案|包案|退役军人|应急|欠薪|保交楼|法治|普法|律师|调解|网格|平安|综治|犯罪|罪犯|减刑|假释|执行|复议|诉讼|仲裁|辅警|派出所|戒毒|追逃|涉诈|诈骗|谣言|欺凌|精神障碍|危爆|烟花|救援|救灾|防汛|山洪|滑坡|尾矿|优抚|烈士|接访|稳定|见义勇为|公证|知识产权侵权|个人信息|电信诈骗|环境污染犯罪|医患纠纷|随军家属|刑满释放|危化品|燃气管道|水库|灾害|火灾|极端天气|安保|保畅|调犯|失信|被执行人|法律援助|矛盾排查|涉案|电话卡|银行卡|冻结时序/;
        return dualProto(
          filterProto(localProto('teams-central', 'councilor'),
            function (scene) {
              var isSecGen = /^政务院秘书长/.test(scene[0]);
              if (crole === 'police') return !isSecGen;
              return isSecGen || !polRe.test(scene[0]);
            }, 'councilor:' + crole),
          lineChiefProto(concLine, 'central'),
          '政务委员', crole === 'police' ? '公安部部长' : '政务院秘书长');
      }
      /* 中央部委正职（政议局委员部长/两高/民大正副主任/监察委员会
       * 院长/网信政研主任，2026-12-25 wang 中央都验）：此前不
       * 在四原型内走旧拼接，种子唯一但文本模板。现按本线正职
       * 池+共享池接管，班子会议定额不变。 */
      /* 民大516入源（2026-12-28）：npc无chief池。常委会副主任
       * （npcVice*）走central-deputy专池；常委会主任（npcChair）
       * 无池返回null不串deputy池，保留旧供给。中央专委会/工委会
       * 正职（主任委员/工委主任，kind=chief曾被playerTeamRole
       * 归npcChair）与副职（副主任委员/工委副主任）是内设座位，
       * 按标题/部门专有词表映射innerChief/innerVice专池。 */
      var npcInnerProto = npcCentralInnerProto(profile);
      if (npcInnerProto) return npcInnerProto;
      if (['npcVice', 'npcVice2', 'npcVice3', 'npcVice4']
          .indexOf(crole) >= 0)
        return lineRoleProto('npc', 'central', 'deputy');
      if (crole === 'npcChair') return null;
      var chiefLine = { org: 'org', prop: 'prop', united: 'united',
        polaff: 'polaff', office: 'office', superv: 'superv',
        supervVice: 'superv', court: 'court', proc: 'proc' }[crole] ||
        (profile.kind === 'chief' &&
          ['policy', 'cyber'].indexOf(profile.line) >= 0
          ? profile.line : null);
      if (chiefLine) return lineChiefProto(chiefLine, 'central');
      return null;
    }
    return null;
  };

  /* 接管时清理旧供给未结件（旧档中途接管/同月换岗不混供）：机制件
   * 保留（项目节点/突发/必办/交接/已回报件），其余旧拼接普通件与
   * 其他原型的场景件移交承办单位结案。只清同画像件与当月换岗残留，
   * 不动往月已进入后果链的事项。 */
  function purgeSupply(core, profile, shouldPurge, reason) {
    var purged = [];
    I.openMatters(core).forEach(function (m) {
      if (m.seatProfileId !== profile.id &&
          m.createdMonth !== Math.max(1, core.month || 1)) return;
      /* 机制件不随供给接管清退：待授权件是玩家已定案的续办步
       * （状态槽/场景件进授权后 agenda 重建曾被关掉，授权议程
       * 凭空消失）；会议决定督办是会议后果链实体，清退等于
       * 会议决定无人督办。但豁免只对本座位件成立：旧座位的
       * 回报/必办/项目节点/待授权随交接移交继任者，不因豁免
       * 留在新座位箱（同月换座位时科员股级回报件曾直进县长
       * 议程）。交接回访绑履历、突发绑人，仍豁免。 */
      var ownSeat = !m.seatProfileId || m.seatProfileId === profile.id;
      if (m.interrupt || m.sudden || m.channel === 'handover') return;
      if (ownSeat && (m.kind === 'project-node' || m.required ||
          m.status === 'awaiting_authorization' ||
          m.source === 'team-followup' ||
          MC.isReturnMatter(m))) return;
      if (!shouldPurge(m)) return;
      MC.transition(core, m, 'closed', reason);
      purged.push(m.id);
    });
    return purged;
  }
  MC.purgeLegacySupplyForScene = function (core, profile, proto) {
    if (!proto) return [];
    /* 双池两边都算本座位供给；过滤池连 filter 一起比对，换分口
     * （组织部长抽到宣传件的旧档）未结别口件清退不串供。 */
    var allowed = {};
    (proto.parts ? proto.parts.map(function (pt) { return pt.proto; })
      : [proto]).forEach(function (p) {
        allowed[p.line + '/' + p.key] = p.filter || null;
      });
    /* 共享件 sceneLib 记 shared/<band>-<role>：只认当前原型
     * 实际含有的 shared 池，未结不许被清退移交（2026-12-25
     * 全座位验重复顺手查出）；不在当前原型内的 shared（如
     * 身份门剥离前旧档抽到的县局长口吻件、换座前部门正职
     * 的 shared）清退移交，不留在非部门正职座位箱里。 */
    entriesOf(proto).forEach(function (e) {
      if (!e.shared) return;
      var key = (e.proto && e.proto.key) ||
        String(e.srcKey || '').replace(/^shared-/, '');
      if (key) allowed['shared/' + key] = null;
    });
    return purgeSupply(core, profile, function (m) {
      /* 原型 key 跨线/跨池同名（county-chief、staff、secretary），
       * 必须连 line/座位池一起比对，换线换池旧件不串供。 */
      if (m.channel !== 'scene-lib' || !m.sceneLib) return true;
      var k = m.sceneLib.line + '/' + m.sceneLib.proto;
      if (!(k in allowed)) return true;
      return !!allowed[k] && m.sceneLib.filter !== allowed[k];
    }, '场景库接管本座位供给，旧供给事项移交承办单位');
  };
  /* 离开场景库座位时，未结场景件随交接移交，不留在新座位混供。 */
  MC.purgeSceneSupplyForLegacy = function (core, profile) {
    return purgeSupply(core, profile, function (m) {
      return m.channel === 'scene-lib';
    }, '离开场景库座位，未结场景事项移交承办单位');
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
