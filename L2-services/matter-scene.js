/* ============================================================================
 * L2-services/matter-scene.js —— 预生成场景库接线（民政线首批，2026-12-23）
 * ----------------------------------------------------------------------------
 * wang 批准路线：离线预生成完整场景（整段正文+整组选项+回执都是成品
 * 文本），运行时只换 {人名}{地名}{数字} 占位符，不拼句子。民政 27 个
 * 部门内原型各 60 件（L5-content/scene-mca.js，由
 * _dev/scene-lib/build-mca-lib.js 从入库版 md 生成）。
 *
 * 接管口径（不混供）：座位命中 27 原型之一时，普通收件箱供给全部由
 * 本库抽件——旧种子（ensureSeedSupply）、状态驱动、非条线、村社区干部、
 * 属地科员、班子填充等旧拼接供给对该座位停供（buildAgenda 按
 * scenePrototypeFor 分流）。保留的机制通道（不是文本供给池）：项目
 * 节点（政绩来源）、突发层、离任交接、处置回报/后果链、必办派生、
 * 运行简报。未命中座位（跨线分管副职、入常/双重身份、街道社会事务
 * 办、其他条线）旧供给不变。
 *
 * 抽件与循环：生涯已用账（core.careerUsed.seed）记每件抽取次数与最近
 * 月份，跨座位/属地继承。未抽过的先抽；60 件抽完后按「次数少、最近
 * 抽取早」循环复用（同件在箱未结时不重复抽）。60 件按每月约 4-6 件
 * 新鲜消耗约撑 11-15 个月，循环间隔即一轮全库——库加厚后自动拉长。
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

  /* 多线注册表（2026-12-24 wang 批准15线接线）：线 id 与 salary
   * DEPT_LINES 一致；content 为 L5-content/scene-<line>.js 挂载名，
   * 库未加载的线不接管（旧供给不变），逐批上线不混供。townInner
   * 为乡镇原型内设名（乡镇/街道整体单独做，此处仅部门线在乡镇的
   * 派出/对口座位，与民政社会事务办同口径）。 */
  var SCENE_LINES = {
    mca: { content: 'sceneMca', dept: /民政/, townInner: /社会事务办公室/,
      resource: '民政专项资金' },
    fin: { content: 'sceneFin', dept: /财政/, townInner: /经济发展办公室/,
      resource: '财政资金' },
    housing: { content: 'sceneHousing', dept: /住房|住建/,
      townInner: /经济发展办公室|村镇建设|建设办公室/, resource: '住建专项资金' },
    edu: { content: 'sceneEdu', dept: /教育/, townInner: /中心校|教育办公室/,
      resource: '教育专项资金' },
    health: { content: 'sceneHealth', dept: /卫生健康|卫健/,
      townInner: /社会事务办公室|卫生院|卫生办公室/, resource: '卫生健康专项资金' },
    hrss: { content: 'sceneHrss', dept: /人力资源|人社/,
      townInner: /人社所|劳动保障/, resource: '就业社保专项资金' },
    dev: { content: 'sceneDev', dept: /发展改革|发改/, townInner: /经济发展办公室/,
      resource: '发改专项资金' },
    tech: { content: 'sceneTech', dept: /技术发展/, townInner: /经济发展办公室/,
      resource: '技术发展专项资金' },
    natres: { content: 'sceneNatres', dept: /自然资源/, townInner: /自然资源所|国土所/,
      resource: '自然资源专项资金' },
    transport: { content: 'sceneTransport', dept: /交通运输/,
      townInner: /经济发展办公室|交通管理站|交管站/, resource: '交通专项资金' },
    agri: { content: 'sceneAgri', dept: /农业农村/, townInner: /农业农村服务中心|农技站/,
      resource: '农业专项资金' },
    water: { content: 'sceneWater', dept: /水利/, townInner: /水利站/,
      resource: '水利专项资金' },
    mee: { content: 'sceneMee', dept: /生态环境/, townInner: /综合行政执法队|环保站|生态环境/,
      resource: '生态环境专项资金' },
    culture: { content: 'sceneCulture', dept: /文化和旅游|文旅/,
      townInner: /文化站|文旅/, resource: '文旅专项资金' },
    mem: { content: 'sceneMem', dept: /应急/, townInner: /平安建设办公室|应急/,
      resource: '应急专项资金' },
    justice: { content: 'sceneJustice', dept: /司法/, townInner: /司法所/,
      resource: '司法专项资金' },
    /* v2 新线（2026-12-25 wang 抽读过关）：政府剩余8+党委8+法检民大，
     * 16 原型（四级×经办/内设正副/部门副/部门正），库在
     * L5-content/scene-v2-*.js 挂 ST.content.sceneV2[line]。 */
    govOffice: { v2: true, dept: /政府办公室|政务院办公厅|办公厅/, resource: '机关运行经费' },
    data: { v2: true, dept: /数据|统计/, resource: '数据统计专项资金' },
    fsr: { v2: true, dept: /金融|国有资产|国资/, resource: '金融国资监管资金' },
    pub: { v2: true, dept: /公安/, resource: '公安专项资金' },
    audit: { v2: true, dept: /审计/, resource: '审计专项资金' },
    tax: { v2: true, dept: /税务/, resource: '税务专项资金' },
    tobacco: { v2: true, dept: /烟草/, resource: '烟草专卖资金' },
    power: { v2: true, dept: /电力|电网|供电/, resource: '电网建设资金' },
    org: { v2: true, sys: 'party', dept: /组织部/, resource: '组织工作经费' },
    prop: { v2: true, sys: 'party', dept: /宣传部/, resource: '宣传工作经费' },
    united: { v2: true, sys: 'party', dept: /统战部/, resource: '统战工作经费' },
    polaff: { v2: true, sys: 'party', dept: /政法委/, resource: '政法工作经费' },
    office: { v2: true, sys: 'party', dept: /委员会办公室|办公厅/, resource: '机关运行经费' },
    policy: { v2: true, sys: 'party', dept: /政研|政策研究/, resource: '政研工作经费' },
    cyber: { v2: true, sys: 'party', dept: /网信/, resource: '网信工作经费' },
    superv: { v2: true, sys: 'disc', dept: /纪委|监察/, resource: '纪检监察工作经费' },
    court: { v2: true, sys: 'court', dept: /法院/, resource: '审判业务经费' },
    proc: { v2: true, sys: 'procuratorate', dept: /检察院/, resource: '检察业务经费' },
    npc: { v2: true, sys: 'peoplecongress', dept: /民大/, resource: '民大工作经费' }
  };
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
    county: { staff: 'staff', '股长': 'inner',
      '副局长': 'deputy', '局长': 'chief', '副主任': 'deputy', '主任': 'chief' },
    city: { staff: 'staff', '副科长': 'inner',
      '科长': 'inner', '副局长': 'deputy', '局长': 'chief',
      '副主任': 'deputy', '主任': 'chief' },
    province: { staff: 'staff',
      '副科长': 'inner', '科长': 'inner',
      '副处长': 'inner', '处长': 'inner',
      '副厅长': 'deputy', '厅长': 'chief',
      '副主任': 'deputy', '主任': 'chief' },
    central: { staff: 'staff',
      '副科长': 'inner', '科长': 'inner',
      '副处长': 'inner', '处长': 'inner',
      '副司长': 'inner', '司长': 'inner',
      '副部长': 'deputy', '部长': 'chief',
      '副主任': 'deputy', '主任': 'chief', '副局长': 'deputy', '局长': 'chief' }
  };
  /* 法检/纪检/企业化线主官副职称谓（院长/检察长/纪委书记/经理）。 */
  ['county','city','province','central'].forEach(function (b) {
    var t = TITLE_TO_ROLE[b];
    t['副院长'] = 'deputy'; t['院长'] = 'chief';
    t['副检察长'] = 'deputy'; t['检察长'] = 'chief';
    t['副书记'] = 'deputy'; t['书记'] = 'chief';
    t['副总经理'] = 'deputy'; t['总经理'] = 'chief';
    t['副经理'] = 'deputy'; t['经理'] = 'chief';
    t['副股长'] = 'inner';
    t['副部长'] = 'deputy'; t['部长'] = 'chief';
  });
  function protoKeyFor(line, band, role) {
    if (line === 'mca' && band === 'town')
      return role === 'staff' ? 'town-staff' : 'town-social-chief';
    return band + '-' + line + '-' + role;
  }
  var STAFF_TITLES = ['科员', '四级主任科员', '二级主任科员', '主任科员'];
  /* 长后缀先匹配，避免副局长被局长吞掉。 */
  var TITLE_SUFFIXES = ['副总经理', '副检察长', '副科长', '副处长',
    '副司长', '副局长', '副厅长', '副部长', '副主任', '副院长',
    '副书记', '副经理', '副股长', '总经理', '检察长', '科长', '处长',
    '司长', '局长', '厅长', '部长', '院长', '书记', '经理', '股长',
    '主任', '所长', '站长', '校长'];

  function titleKeyOf(profile) {
    var title = String(profile.title || '')
      .replace(/（[^）]*）/g, '').replace(/^(常务|第一)/, '').trim();
    if (!title) return null;
    for (var i = 0; i < STAFF_TITLES.length; i++)
      if (title === STAFF_TITLES[i] ||
          title.slice(-STAFF_TITLES[i].length) === STAFF_TITLES[i] &&
          /科员$/.test(title)) return 'staff';
    for (var j = 0; j < TITLE_SUFFIXES.length; j++) {
      var suf = TITLE_SUFFIXES[j];
      if (title.slice(-suf.length) === suf) return suf;
    }
    return null;
  }

  MC.scenePrototypeFor = function (profile) {
    if (!profile) return null;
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
        (wantSys === 'party' && sys === 'disc' && profile.line === 'superv');
      if (!sysOk) return null;
    } else if (sys && sys !== 'gov' && !lineReg0) return null;
    var band = profile.band;
    var table = TITLE_TO_ROLE[band];
    if (!table) return null;
    var line = null;
    if (band === 'town') {
      /* 乡镇原型只认该线乡镇内设（民政社会事务办/财政所/司法所等）；
       * 街道 band=county/platform=street 不命中，乡镇整体单独做。 */
      if (profile.platform && profile.platform !== 'township') return null;
      var inner = profile.inner || '';
      if (profile.line && SCENE_LINES[profile.line] &&
          SCENE_LINES[profile.line].townInner &&
          SCENE_LINES[profile.line].townInner.test(inner) &&
          sceneLibFor(profile.line)) line = profile.line;
      /* 共享内设名（经济发展办=财政/住建、社会事务办=民政/卫生）
       * 无 line 时只认民政历史口径，通用乡镇座位不被条线库吞掉；
       * 乡镇整体单独做时再定分流。 */
      var lines = line ? [] : ['mca'];
      for (var li = 0; li < lines.length; li++) {
        var reg = SCENE_LINES[lines[li]];
        if (reg.townInner && reg.townInner.test(inner) &&
            sceneLibFor(lines[li])) { line = lines[li]; break; }
      }
      if (!line) return null;
    } else {
      line = profile.line;
      var reg2 = SCENE_LINES[line];
      if (!reg2 || !sceneLibFor(line)) return null;
      if (!reg2.dept.test(profile.deptName || profile.dept || ''))
        return null;
    }
    var tkey = titleKeyOf(profile);
    if (!tkey || !table[tkey]) return null;
    /* kind 一致性：标题与岗位类别冲突（如内设岗挂局长名）不接管。 */
    var kind = profile.kind;
    if (kind) {
      var want = tkey === 'staff' ? ['staff', 'clerk'] :
        /^副(局长|厅长|部长|主任|院长|检察长|书记|总经理|经理)$/.test(tkey) ? ['deputy', 'exec'] :
        /^(局长|厅长|部长|院长|检察长|书记|总经理|经理)$/.test(tkey) ? ['chief', 'chair'] :
        /^(主任|所长|站长|校长)$/.test(tkey) ? ['chief', 'inner'] :
        ['inner'];
      if (want.indexOf(kind) < 0) return null;
    }
    var role = table[tkey];
    var lib = sceneLibFor(line);
    if (!lib || !lib.prototypes) return null;
    var proto = null;
    if (SCENE_LINES[line].v2) {
      /* v2 原型 key=<band>-<role>，内设正副已合并一池。 */
      proto = lib.prototypes.filter(function (p) {
        return p.key === band + '-' + role;
      })[0] || null;
      if (!proto) return null;
      proto = Object.create(proto);
      proto.line = line; proto.v2 = true;
      return proto;
    }
    var key = protoKeyFor(line, band, role);
    proto = lib.prototypes.filter(function (p) { return p.key === key; })[0];
    if (role === 'inner') {
      /* 已接线16线内设正副合并池（2026-12-25 wang：科室只是名字、
       * 配比不同，不严格区分事情）：同 band 全部内设原型
       * （副科/正科/副处/正处/副司/正司）场景并一池抽件，
       * seedId 带源原型不撞号。 */
      var innerRoles = ['inner', 'inner-deputy', 'division',
        'division-deputy', 'bureau', 'bureau-deputy'];
      var pooled = [], names = [];
      lib.prototypes.forEach(function (p) {
        var m = p.key.match(new RegExp('^' + band + '-' + line + '-(.+)$'));
        if (m && innerRoles.indexOf(m[1]) >= 0) {
          names.push(p.name);
          p.scenes.forEach(function (sc, i) {
            pooled.push({ scene: sc, srcKey: p.key, no: i + 1 });
          });
        }
      });
      if (pooled.length) {
        return { key: band + '-' + line + '-inner', name: names.join('/'),
          band: band, line: line, scenes: pooled, pooledInner: true };
      }
    }
    if (!proto) return null;
    proto = Object.create(proto);
    proto.line = line;
    return proto;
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
      { perf: -3, trust: -1, rep: -1, risk: 2 }]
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
      var pp = MC.placeProfileFor(profile);
      names = [String(pp.place || '临湖').replace(/(街道|镇|乡|县|区|市|省|村)$/, '')];
    }
    return names;
  }

  /* 一件场景的全部文本（标题/正文/选项/回执）共用同一套实体值。 */
  MC.fillScene = function (core, profile, proto, scene, seedId) {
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
    var stems = placeStems(core, profile);
    var stem0 = stems[rng.int(stems.length)];
    var stem1 = stems.filter(function (s) { return s !== stem0; })[0] || stem0;
    var rangeValues = {}, bodyUnitValues = {};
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
      var src = String(text || '');
      return src
        .replace(/\{地名\}([^，。；]{0,2})、\{地名\}/g,
          stem0 + '$1、' + stem1)
        .replace(/(转到|分到|送到|调到|邻近|另一个)\{地名\}/g, '$1' + stem1)
        .replace(/\{地名\}/g, stem0)
        .replace(/老\{人名\}/g, '老' + surname)
        .replace(/小\{人名\}/g, '小' + surname2)
        .replace(/\{人名\}/g, person)
        /* 单位只认明确量词表（长词优先），不能贪吃后文——
         * 「订旅馆{数字}间住{数字:3-5}晚」若按任意 4 字捕获，
         * 第一个数字会把「间住{数」吞掉，第二个占位符残留上屏。 */
        .replace(/\{数字(?::(\d+)-(\d+))?\}(\s*(?:个百分点|个工作日|个省份|个市州|个县区|个区县|个乡镇|个社区|个城市|个地市|个名额|个项目|个孩子|个窗口|个公益岗|个村|个省|个县|个站|个点|万平方米|平方米|亿元|万元|万人|万床|万条|万户|万名|万件|万笔|万通|万对|千户|千人|公里|小时|个月|人次|元\/人\/晚|元\/人|元\/晚|元\/年|%|元|万|人|户|名|位|个|件|项|张|家|条|省|分|份|倍|床|日|处|对|年|次|岁|回|页|具|晚|周|桌|辆|本|袋|级|顶|笔|座|间|套|样|号|台|块|类|所|亩|卷|段|趟|单|起|场|批|期|月|天|点|度|口|例))?/g,
          function (whole, lo, hi, unit, offset, full) {
            var range = lo != null ? [Number(lo), Number(hi)] : null;
            var before = full.slice(Math.max(0, offset - 8), offset);
            return String(numberValue(range, unit || '', isOptionText,
              before)) + (unit || '');
          });
    }
    return {
      title: fill(scene[0], false),
      body: fill(scene[1], false),
      options: scene[2].map(function (o) {
        return { label: fill(o[0], true), receipt: fill(o[1], true) };
      }),
      person: person, placeStem: stem0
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
    ['财政紧', /财政|预算|资金缺口|欠款|债务|融资|库款|保工资|经费紧张|钱紧/],
    ['地块紧', /地块|用地|土地指标|征地|拆迁|工业用地|耕地/],
    ['人口外流', /人口|外流|空心|留守|生源减少|老龄/],
    ['环境承压', /环境|污染|排放|督察|水质|空气|生态|汛|旱|灾害/],
    ['产业热', /招商|产业园|项目落地|企业入驻|订单|产能/],
    ['农业底子好', /农业|农产品|经济作物|粮食|养殖|种植|农户/],
    ['项目在建', /在建|施工|工期|建设进度|工程进度|投产/],
    ['空缺待补', /空缺|缺编|人手不足|岗位空缺|补员|招录/]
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
    var pp = MC.placeProfileFor(profile || {});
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
  /* 面板效应：方向由选项动作定，量级档 1-3；staff 恒零。 */
  MC.panelEffectFor = function (label, strategy, profile) {
    var seat = (profile && profile.seat) || '';
    if (seat === 'staff' || (profile && profile.kind === 'staff'))
      return null;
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
    else if (/暂缓|推迟|搁置/.test(t) && /立项|项目|建设/.test(t))
      eff = { balance: 0, land: 0 };
    if (!eff) return null;
    eff.mag = mag;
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
  /* 面板写回队列：applyEffects 只记账，flush 时落 state 真值。 */
  MC.queuePanelEffect = function (core, matter, option) {
    if (!option || !option.panelEffect) return;
    core.panelQueue = core.panelQueue || [];
    core.panelQueue.push({ month: Math.max(1, core.month || 1),
      matterId: matter && matter.id, title: matter && matter.title,
      label: option.label, effect: option.panelEffect });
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
      var delta = {
        deltaBalance: (e.balance || 0) * budget * 0.004,
        deltaDebt: (e.debt || 0) * budget * 0.004,
        deltaLand: (e.land || 0) * land * 0.008,
        source: item.title || '事项决策', month: item.month
      };
      if (PN && PN.applyFiscal) PN.applyFiscal(s, delta);
      else if (s.panels) {
        s.panels.debt = Math.max(0, (s.panels.debt || 0) + delta.deltaDebt);
        s.panels.land = Math.max(0, (s.panels.land || 0) + delta.deltaLand);
      }
    });
    return q.length;
  };

  /* ---- 抽件供给（替代 ensureSeedSupply 的新鲜预算口径） ---- */
  MC.ensureSceneSupply = function (core, profile, proto, state) {
    proto = proto || MC.scenePrototypeFor(profile);
    if (!proto) return [];
    if (!proto.line) proto.line = 'mca';
    var month = Math.max(1, core.month || 1);
    var supplyKey = month + '|' + profile.id + '|scene|' + proto.key;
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
    var pp = MC.placeProfileFor(profile);
    /* 排序：抽取次数少优先（未抽完不复用），同次数最近抽取早优先，
     * 哈希 tiebreak 带属地（同座位不同属地顺序不同，平调不重洗）。 */
    var tags = MC.endowmentTagsFor(core, profile, state);
    var order = proto.scenes.map(function (entry0, i) {
      /* 内设合并池 entry 为 {scene,srcKey,no}，其余为场景数组本身。 */
      var scene = entry0 && entry0.scene ? entry0.scene : entry0;
      var srcKey = entry0 && entry0.srcKey ? entry0.srcKey : proto.key;
      var no = entry0 && entry0.no ? entry0.no : i + 1;
      var seedId = (proto.line === 'mca' && !proto.pooledInner
        ? 'scene-mca-' : 'scene-') +
        (proto.v2 ? proto.line + '-' : '') + srcKey + '-' + no +
        (proto.v2 ? '-v2' : '');
      var usedEntry = used[seedId] || { count: 0, last: 0 };
      var condText = scene[3] || '';
      var condTags = MC.sceneTagsFor(condText);
      if (!condTags.length && !condText)
        condTags = MC.sceneTagsFor(scene[0] + scene[1]);
      var linked = condTags.some(function (t) {
        return tags.indexOf(t) >= 0; });
      return { scene: scene, no: no, seedId: seedId, condTags: condTags,
        condText: condText, effectText: scene[4] || '', linked: linked,
        count: usedEntry.count || 0, last: usedEntry.last || 0,
        tie: I.hash((core.seed || 20261218) + '|scene-order|' + pp.place +
          '|' + seedId) };
    }).filter(function (x) { return !openSeedIds[x.seedId]; })
      .sort(function (a, b) {
        return a.count - b.count || a.last - b.last || a.tie - b.tie;
      });
    /* 联动件占比：科员至少1/4、负责人2/6、班子3/6 被当前地方
     * 状态触发；状态不成立的带条件件降权（排到常规件之后），
     * 不硬禁（库薄时保满箱）。 */
    /* 联动加权不压次数均衡：有效次数=抽取次数-联动0.5，同轮内
     * 联动件先出，抽过一轮后让位未抽件（60件循环不反复同一批）。 */
    order.sort(function (a, b) {
      var ea = a.count - (a.linked ? 0.5 : 0) +
        (!a.linked && a.condTags.length ? 0.25 : 0);
      var eb = b.count - (b.linked ? 0.5 : 0) +
        (!b.linked && b.condTags.length ? 0.25 : 0);
      return ea - eb || a.last - b.last || a.tie - b.tie;
    });
    var scale = { town: 2, county: 2, city: 3, province: 3,
      central: 4 }[profile.band] || 2;
    var created = [];
    for (var i = 0; i < order.length && created.length < freshBudget; i++) {
      var pick = order[i];
      var filled = MC.fillScene(core, profile, proto, pick.scene, pick.seedId);
      var options = filled.options.map(function (o, idx) {
        var strategy = MC.sceneStrategyFor(o.label, idx);
        var effects = MC.sceneEffectsFor(o.label, strategy, scale,
          filled.title, profile);
        effects.perf = Math.max(30, Math.min(98,
          effects.perf + MC.conditionFitDelta(o.label, tags)));
        return { label: o.label, receipt: o.receipt, strategy: strategy,
          effects: effects,
          panelEffect: MC.panelEffectFor(o.label, strategy, profile) };
      });
      var h = I.hash(pick.seedId + '|' + month);
      var matter = MC.createMatter(core, {
        seedId: pick.seedId,
        title: filled.title, body: filled.body,
        source: 'scene-lib', channel: 'scene-lib',
        inboxSourceKind: 'scene-lib', kind: 'matter',
        sceneLib: { line: proto.line, proto: proto.key, protoName: proto.name,
          no: pick.no },
        seat: { profileId: profile.id, platform: profile.platform,
          system: profile.system || profile.sys, seat: profile.seat,
          band: profile.band, affairBand: profile.affairBand,
          line: proto.line, scope: profile.scope,
          jurisdiction: profile.jurisdiction },
        seatProfileId: profile.id, seatProfile: I.clone(profile),
        seedLine: proto.line, portfolioLine: proto.line, topic: filled.title,
        place: pp.place,
        actors: [
          { role: 'responsible-seat', name: profile.title },
          { role: 'counterparty', name: filled.person }
        ],
        context: { object: I.shortNounText(filled.title, 12),
          sticking: '处置口径待定',
          resource: (profile.resources && profile.resources[0]) ||
            (SCENE_LINES[proto.line] || {}).resource || '专项资金',
          opponent: filled.placeStem + '相关单位',
          decisionObject: filled.title, deadlineText: '本月内',
          form: 'scene-' + proto.key, domain: proto.line + '-scene' },
        conflictKey: proto.line + '-scene|' + proto.key + '|' + pick.no,
        skeletonKey: 'scene|' + proto.key,
        weight: scale >= 4 ? 2 : 1,
        urgency: 55 + Math.floor(h * 30),
        impact: 50 + Math.floor(((h * 7) % 1) * 30),
        deadlineMonth: month + 2,
        resources: { attention: 1 }, attentionCost: 1,
        linkage: { tags: pick.condTags, linked: pick.linked,
          condText: pick.condText, effectText: pick.effectText,
          endowment: tags.slice() },
        options: options
      });
      I.applyPlaceEffects(matter, pp);
      I.recordRepetition(core, matter);
      core.supplyLog = core.supplyLog || [];
      core.supplyLog.push({ month: month, profileId: profile.id,
        seedId: pick.seedId, seedLine: proto.line, supplyClass: 'scene-lib',
        proto: proto.key, fresh: true });
      created.push(matter);
    }
    return created;
  };

  /* ---- 乡镇/街道/各级班子 v2 库（每月至多2件联动件混入） ----
   * 每原型仅12件第一阶段扩写，撑不起班子6件/月全供给，故不接管：
   * 每月抽至多2件进事项格（占定额），其余由现有班子/属地供给
   * 补满，会议仍走现有会议供给+补额。扩库到60+/原型再谈接管。 */
  MC.sceneLocalPrototypeFor = function (profile) {
    if (!profile || !ST.content || !ST.content.sceneV2) return null;
    var kind = MC.teamKind ? MC.teamKind(profile) : profile.band;
    var lib = null, role = null;
    if (kind === 'town' || kind === 'street') {
      lib = ST.content.sceneV2[kind === 'town' ? 'township' : 'street'];
      var tr = MC.playerTeamRole ? MC.playerTeamRole(profile) : null;
      if (profile.seat === 'staff' || profile.kind === 'staff' ||
          profile.kind === 'clerk') role = 'staff';
      else if (profile.kind === 'inner') role = 'inner';
      else if (tr === 'secretary' || tr === 'head') role = 'team-chief';
      else if (tr) role = 'team-deputy';
      else role = 'inner';
    } else if (['county','city','province','central'].indexOf(kind) >= 0) {
      var tr2 = MC.playerTeamRole ? MC.playerTeamRole(profile) : null;
      if (!tr2) return null;
      lib = ST.content.sceneV2['teams-' + kind];
      if (kind === 'central') {
        role = tr2 === 'chairman' ? 'secretary'
          : tr2 === 'premier' ? 'premier'
          : /^vp/.test(tr2) ? 'vice-premier' : 'councilor';
      } else {
        role = tr2 === 'secretary' ? 'secretary'
          : tr2 === 'head' ? 'gov-chief'
          : tr2 === 'deputySec' ? 'deputy-secretary'
          : /^(exec|vice|govOffice|policeVice)/.test(tr2) ? 'gov-deputy'
          : 'standing';
      }
    }
    if (!lib || !role) return null;
    var proto = (lib.prototypes || []).filter(function (p) {
      return p.key === role || p.role === role;
    })[0];
    if (!proto) return null;
    proto = Object.create(proto);
    proto.line = kind === 'town' ? 'township' : kind === 'street'
      ? 'street' : 'teams-' + kind;
    proto.v2 = true; proto.local = true;
    return proto;
  };
  MC.ensureSceneLocalSupply = function (core, profile, state, extraCap) {
    var proto = MC.sceneLocalPrototypeFor(profile);
    if (!proto) return [];
    var month = Math.max(1, core.month || 1);
    var already = core.matters.filter(function (m) {
      return m.createdMonth === month && m.sceneLib && m.sceneLib.local &&
        m.seatProfileId === profile.id &&
        ['closed','failed'].indexOf(m.status) < 0;
    }).length;
    var capMax = (MC.quotaForProfile &&
      MC.quotaForProfile(profile).tier === 'team' ? 3 : 2) +
      (extraCap || 0);
    var cap = Math.max(0, capMax - already);
    if (!cap) return [];
    /* 复用抽件逻辑但封顶2件：临时借 freshBudget 口径——直接调
     * ensureSceneSupply 前先占位 supplyKey 不可行，故此处独立抽件。 */
    var used = I.careerUsed(core).seed;
    var pp = MC.placeProfileFor(profile);
    var tags = MC.endowmentTagsFor(core, profile, state);
    var openSeedIds = {};
    core.matters.forEach(function (m) {
      if (['closed','failed'].indexOf(m.status) < 0) openSeedIds[m.seedId] = true;
    });
    var order = proto.scenes.map(function (scene, i) {
      var seedId = 'scene-' + proto.line + '-' + proto.key + '-' +
        (i + 1) + '-v2';
      var e = used[seedId] || { count: 0, last: 0 };
      var condTags = MC.sceneTagsFor(scene[3] || '');
      return { scene: scene, no: i + 1, seedId: seedId,
        condTags: condTags, condText: scene[3] || '',
        effectText: scene[4] || '',
        linked: condTags.some(function (t) { return tags.indexOf(t) >= 0; }),
        count: e.count || 0, last: e.last || 0,
        tie: I.hash((core.seed || 20261218) + '|local|' + pp.place + '|' + seedId) };
    }).filter(function (x) { return !openSeedIds[x.seedId]; })
      .sort(function (a, b) {
        return (b.linked - a.linked) || a.count - b.count ||
          a.last - b.last || a.tie - b.tie;
      });
    var scale = { town: 2, street: 2, county: 3, city: 3,
      province: 4, central: 4 }[MC.teamKind ? MC.teamKind(profile)
      : profile.band] || 3;
    var created = [];
    for (var i = 0; i < order.length && created.length < cap; i++) {
      var pick = order[i];
      var filled = MC.fillScene(core, profile, proto, pick.scene, pick.seedId);
      var options = filled.options.map(function (o, idx) {
        var strategy = MC.sceneStrategyFor(o.label, idx);
        var effects = MC.sceneEffectsFor(o.label, strategy, scale,
          filled.title, profile);
        effects.perf = Math.max(30, Math.min(98,
          effects.perf + MC.conditionFitDelta(o.label, tags)));
        return { label: o.label, receipt: o.receipt, strategy: strategy,
          effects: effects,
          panelEffect: MC.panelEffectFor(o.label, strategy, profile) };
      });
      var matter = MC.createMatter(core, {
        seedId: pick.seedId, title: filled.title, body: filled.body,
        source: 'scene-lib', channel: 'scene-lib',
        inboxSourceKind: 'scene-lib', kind: 'matter',
        sceneLib: { line: proto.line, proto: proto.key,
          protoName: proto.name, no: pick.no, local: true },
        seatProfileId: profile.id, seatProfile: I.clone(profile),
        seedLine: proto.line, portfolioLine: proto.line,
        topic: filled.title, place: pp.place,
        actors: [{ role: 'responsible-seat', name: profile.title },
          { role: 'counterparty', name: filled.person }],
        context: { object: I.shortNounText(filled.title, 12),
          sticking: '处置口径待定', resource: '属地统筹资源',
          opponent: filled.placeStem + '相关单位',
          decisionObject: filled.title, deadlineText: '本月内',
          form: 'scene-' + proto.key, domain: proto.line + '-scene' },
        conflictKey: proto.line + '-scene|' + proto.key + '|' + pick.no,
        skeletonKey: 'scene|' + proto.key,
        weight: 1.5, urgency: 65, impact: 65,
        deadlineMonth: month + 2,
        resources: { attention: 1 }, attentionCost: 1,
        linkage: { tags: pick.condTags, linked: pick.linked,
          condText: pick.condText, effectText: pick.effectText,
          endowment: tags.slice() },
        options: options
      });
      I.applyPlaceEffects(matter, pp);
      I.recordRepetition(core, matter);
      core.supplyLog = core.supplyLog || [];
      core.supplyLog.push({ month: month, profileId: profile.id,
        seedId: pick.seedId, seedLine: proto.line,
        supplyClass: 'scene-lib-local', proto: proto.key, fresh: true });
      created.push(matter);
    }
    return created;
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
      if (m.kind === 'project-node' || m.interrupt || m.sudden ||
          m.required || m.channel === 'handover' ||
          MC.isReturnMatter(m)) return;
      if (!shouldPurge(m)) return;
      MC.transition(core, m, 'closed', reason);
      purged.push(m.id);
    });
    return purged;
  }
  MC.purgeLegacySupplyForScene = function (core, profile, proto) {
    if (!proto) return [];
    return purgeSupply(core, profile, function (m) {
      return m.channel !== 'scene-lib' ||
        !m.sceneLib || m.sceneLib.proto !== proto.key;
    }, '场景库接管本座位供给，旧供给事项移交承办单位');
  };
  /* 离开场景库座位（同镇社会事务办→经济发展办等画像 id 不变）时，
   * 未结场景件随交接移交，不留在新座位收件箱混供。 */
  MC.purgeSceneSupplyForLegacy = function (core, profile) {
    return purgeSupply(core, profile, function (m) {
      return m.channel === 'scene-lib';
    }, '离开场景库座位，未结场景事项移交承办单位');
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
