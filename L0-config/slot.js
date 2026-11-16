/* ============================================================================
 * L0-config / slot.js —— 槽位基础：通用模板族 U1–U6 / 领域簇 W 池 / 角色位 / 冷岗 / 语义槽
 * _src: 3.5.3.1（T11 六族）；3.5.3.2（T12 领域簇 W 池）；3.5.6（T13 角色位）；
 *       3.5.3.3（C1–C6 冷岗专属模板）；3.5.3.1 生成禁区；5.6（角色位条文参见）
 * ----------------------------------------------------------------------------
 * 说明：
 *   · families = 通用事件模板族 U1–U6（规格明确「不存在 U7」，见 SPEC-INDEX §7-5 裁定）。
 *   · clusters = 事务主题语料池 W 池的领域簇。规格与 SPEC-INDEX 一致为 **12 个**，
 *     任务书所称「13 个领域簇」与原文 T12（TABLE 13x3 = 表头 1 + 数据 12）不符，
 *     以原文为准取 12，已在交付说明中列明。
 *   · roles = 角色位五档，名称取 3.5.6 / 3.5.14 原文（科员／经办、分管副职、常务副职、
 *     政府正职、委员会中央主席）。**规格未给出角色位与十二级职级 lv 的映射**，
 *     下列 lvRange 为占位取值，见各条 ⚠待定。
 *   · cold = 3.5.3.3 冷岗专属事件模板 C1–C6（史志档案／机关事务／统计事务三簇）。
 *   · semKinds = 实例化时语义槽的类别（供事件模板按类型取具名实体）。
 *     规格只枚举命名池四类实体（地名／机构／企业／人名）与事务主题词，
 *     下列 7 个 key 是实现层约定，非规格原文，⚠待定。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.slot = {
    _src: '3.5.3.1 T11 / 3.5.3.2 T12 / 3.5.3.3 / 3.5.6 T13 / 3.5.14',

    /* ---- 3.5.3.1 通用模板族（T11，六族）---- */
    families: [
      {
        id: 'U1', name: '专项与转移支付使用',
        desc: '上级专项资金、转移支付的下达与使用',
        slots: ['资金口径', '项目内容', '拨付或检查节点'],
        /* 适用档位与事件量级封顶（3.5.3.1 表第三列） */
        cap: { core: '大', important: '大', normal: '小', second: '小' }
      },
      {
        id: 'U2', name: '上级督查与整改',
        desc: '上级督查、巡察、考核后的整改闭环',
        slots: ['督查主题', '问题定性', '整改期限'],
        cap: { core: '大', important: '大', normal: '中', second: '小' }
      },
      {
        id: 'U3', name: '属地协办与配合任务',
        desc: '配合外部门主办事项的本口协办（只可协办，不得转为主办）',
        slots: ['主办条线', '本口配合职责', '时限'],
        cap: { core: '中', important: '中', normal: '中', second: '中' }
      },
      {
        id: 'U4', name: '窗口服务与信访转办',
        desc: '窗口办理、信访件转办与重复访／越级访',
        slots: ['办理事项', '对象群体', '是否重复访或越级访'],
        cap: { core: '中', important: '中', normal: '小', second: '小' }
      },
      {
        id: 'U5', name: '内部事务与队伍建设',
        desc: '机关内部制度、人事后勤与队伍风险点（二线档主要事件来源）',
        slots: ['内部制度', '人事或后勤节点', '风险点'],
        cap: { core: '中', important: '中', normal: '中', second: '中' }
      },
      {
        id: 'U6', name: '行业监管与常规执法',
        desc: '行业监管、常规执法与处罚幅度',
        slots: ['监管对象', '违法行为', '处罚幅度'],
        cap: { core: '大', important: '大', normal: '中', second: '小' }
      }
    ],

    /* 3.5.3.1 生成禁区（三条硬约束，供实例化校验） */
    familyForbidden: [
      '重大问责类、特大资金类、群体性事件主办类，一律不由通用模板族生成，只出自核心档与重要档具名条线的专属档案',
      '涉刑事案件的主办一律归政法与法检监条线，通用模板族至多生成协办',
      '二线档不生成须亲赴一线的处置类事件，只生成内部事务与小额专项'
    ],

    /* ---- 3.5.3.2 事务主题语料池（W 池，T12；原文为 12 簇）---- */
    clusters: [
      {
        key: 'agri_water', name: '农林水利', covers: ['水利', '农业农村'],
        words: ['高标准农田', '灌区续建配套', '病险水库除险加固', '农村供水保障',
          '防汛抗旱', '河道管护', '耕地撂荒', '重大动植物疫病防控',
          '违法取水', '制售假劣农资', '非法占地']
      },
      {
        key: 'transport', name: '交通运输', covers: ['交通运输'],
        words: ['农村公路', '客运场站', '路网改造', '超限超载治理',
          '道路运输安全', '公交线网优化', '营运证件', '线路许可', '运输服务投诉']
      },
      {
        key: 'commerce_soe', name: '商贸国资', covers: ['商务', '国有资产监管', '金融事务'],
        words: ['商贸流通体系', '外贸园区', '国有企业改制', '国有资产流失',
          '政府性融资担保', '地方金融组织（小贷·典当）', '外资准入', '经营许可']
      },
      {
        key: 'tech', name: '科技', covers: ['科学技术'],
        words: ['科研平台建设中试', '科技成果转化', '高新技术企业培育',
          '科研经费使用', '项目验收评估', '科技计划申报', '创新券兑付']
      },
      {
        key: 'livelihood', name: '民生保障', covers: ['医疗保障', '退役军人事务', '体育'],
        words: ['医保报销', '异地就医结算', '药品耗材集采', '优抚安置', '退役报到',
          '赛事审批', '医保基金使用', '全民健身设施管护', '参保管理', '优抚待遇落实', '运动员保障']
      },
      {
        key: 'justice', name: '司法普法', covers: ['司法行政'],
        words: ['法律援助', '公证', '司法鉴定', '律师与基层法律服务',
          '社区矫正', '安置帮教', '人民调解', '全民普法']
      },
      {
        key: 'culture', name: '文旅广电', covers: ['文化广电旅游'],
        words: ['文物保护修缮', '非物质文化遗产传承', '公共文化服务', '景区创建',
          '旅游市场', '网络视听', '出版物', '侵权盗版', '内容违规', '导游宰客']
      },
      {
        key: 'urban', name: '城建园林', covers: ['园林市政'],
        words: ['园林绿化', '市政管网', '环卫设施', '数字城管', '渣土运输',
          '道路养护', '临时占用与挖掘许可', '树木迁移审批']
      },
      {
        key: 'supply', name: '供销合作', covers: ['供销'],
        words: ['农资供应网络', '农产品购销', '基层社改造', '社有资产保值增值',
          '农户入社', '基层服务网点']
      },
      {
        key: 'archive', name: '史志档案', covers: ['档案史志'],
        /* 本簇招牌事务由 3.5.3.3 冷岗模板承载，此处仅登记溢出至 U1/U5 的词 */
        words: ['档案数字化专项', '馆藏与保密制度', '队伍建设']
      },
      {
        key: 'office_affairs', name: '机关事务', covers: ['机关事务'],
        words: ['节能与公车购置专项', '办公用房与后勤制度', '内部资产管理']
      },
      {
        key: 'statistics', name: '统计事务', covers: ['统计'],
        words: ['普查专项经费', '数据质量核查']
      }
    ],

    /* W 池回填规则（3.5.3.2）：可被主题词替换的槽位 */
    fillSlots: ['项目内容', '督查主题', '问题定性', '办理事项', '对象群体', '监管对象', '违法行为', '内部制度'],

    /* ---- 3.5.6 / 3.5.14 角色位五档（T13）---- */
    /* ---- 角色位：由「岗位类型」定分工，由「职级」定范围 ----
     * 2026-11-01 裁定（用户原话要点）：
     *   「职级代表你能做的范围大小，职位决定你在流程中的分工」。
     * 以卖地为例：政府正职动议举债/卖地并出方案 → 发改与自然资源做规划测量 →
     * 经办去具体执行、分管定测量口径 → 常务跟进度、调资源 → 委员会常委会选方案、
     * 主席拍板 → 政府执行、商务局找买方。
     * 故：role 由 postKind 唯一决定；lv 只决定该角色能开哪些阶段格（越往上范围越大）。 */
    roles: [
      { key: 'C', name: '科员／经办', short: '科员', postKinds: ['staff', 'clerk'], lvRange: [0, 5], authority: '拟办、核查、承办，无决策权' },
      { key: 'D', name: '分管副职', short: '分管副', postKinds: ['deputy'], lvRange: [2, 7], authority: '本分管领域准入与配套，审核、附条件通过或退回；细节口径的决策者' },
      { key: 'E', name: '常务副职', short: '常务副', postKinds: ['exec'], lvRange: [3, 7], authority: '主持日常、进度调度、跨领域协调、财力与应急兜底' },
      { key: 'M', name: '政府正职', short: '政府正职', postKinds: ['chief'], lvRange: [4, 9], authority: '动议并出方案、执行委员会决策、签批与总责、接受问责' },
      { key: 'P', name: '委员会中央主席', short: '委员会正职', postKinds: ['chair'], lvRange: [4, 11], authority: '把方向管大局、议方案、议干部、协调各方、前置把关；不直接批钱批项、不代替行政、不干预个案' }
    ],

    /* ---- 岗位类型（postKind）：决定你在流程里干哪一段，不决定你多大官 ---- */
    postKinds: [
      { key: 'staff', name: '科员／干事', note: '非领导职务；只承办、核查、执行' },
      { key: 'clerk', name: '承办负责人（科长／主任科员）', note: '带一个科室的承办，仍属经办层；部委处长亦落此档' },
      { key: 'deputy', name: '分管副职', note: '副局长／副主任／副县长；管一个口子' },
      { key: 'exec', name: '常务副职', note: '常务副县长／常务副主任；管调度与资源' },
      { key: 'chief', name: '行政正职', note: '乡镇长／局长／县长／市长／厅长；出方案、签发、总责' },
      { key: 'chair', name: '委员会（委员会）正职', note: '书记／委员会常委会主席；定方向、选方案、前置把关' }
    ],

    /* ---- 职级 → 可触及阶段（范围大小）；与该角色合法格的交集才是本月可开格 ---- */
    stageGate: [
      { lvMin: 0, lvMax: 1, stages: [1, 4, 5, 7], note: '科员／主任科员：经办视角——能提动议、能执行、能跑要素手续、能回写，但都不能拍板' },
      { lvMin: 2, lvMax: 3, stages: [1, 4, 5], note: '副科级：能动议、能执行、能碰要素资金' },
      { lvMin: 4, lvMax: 5, stages: [1, 2, 3, 4, 5, 6], note: '正科至正处：决策与监督问责都进得来' },
      { lvMin: 6, lvMax: 13, stages: [1, 2, 3, 4, 5, 6, 7], note: '厅局级以上（含部级）：七段全开，含结果回写' }
    ],

    /* ---- 3.5.3.3 冷岗专属事件模板 C1–C6（档位仍取二线）---- */
    cold: [
      { id: 'C1', name: '馆藏抢救', cluster: '史志档案', good: '优先抢救重点全宗并启动数字化与恒温恒湿改造' },
      { id: 'C2', name: '查阅与保密', cluster: '史志档案', good: '设分级查阅室，既守保密又便民' },
      { id: 'C3', name: '办公用房清理', cluster: '机关事务', good: '主动腾退并跨部门统筹调剂' },
      { id: 'C4', name: '公务用车处置', cluster: '机关事务', good: '公开拍卖、统一派遣平台' },
      { id: 'C5', name: '数据质量核查', cluster: '统计事务', good: '如实修正并说明口径' },
      { id: 'C6', name: '经济普查', cluster: '统计事务', good: '明确数据保密承诺并与税务、市场监管联动释疑' }
    ],
    coldBand: '二线',

    /* ---- 语义槽类别（实现层约定）---- */
    /* ⚠待定：规格只枚举命名池「地名／机构／企业／人名」与事务主题词，未定义下列 7 类 key 名 */
    semKinds: ['person', 'cadre', 'env', 'accident', 'internal', 'matter', 'project']
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.slot = function () {
    var U = ST.cfg.util, e = [], i, j, seen = {};

    /* 族：6 个且 id 为 U1..U6 */
    e = e.concat(U.len(ST.cfg.slot.families, 6, '通用模板族'));
    for (i = 0; i < ST.cfg.slot.families.length; i++) {
      var f = ST.cfg.slot.families[i];
      if (f.id !== 'U' + (i + 1)) e.push('第 ' + (i + 1) + ' 族 id 应为 U' + (i + 1) + '，实为 ' + f.id);
      if (!f.name) e.push(f.id + ' 缺少名称');
      if (!f.slots || f.slots.length !== 3) e.push(f.id + ' 槽位应为 3 个');
      if (!f.cap || !f.cap.core || !f.cap.important || !f.cap.normal || !f.cap.second) e.push(f.id + ' 缺少档位量级封顶');
    }

    /* 领域簇：原文 T12 为 12 个，key 唯一 */
    e = e.concat(U.len(ST.cfg.slot.clusters, 12, '领域簇'));
    for (i = 0; i < ST.cfg.slot.clusters.length; i++) {
      var c = ST.cfg.slot.clusters[i];
      if (seen[c.key]) e.push('领域簇 key 重复：' + c.key);
      seen[c.key] = true;
      if (!c.name) e.push('领域簇 ' + c.key + ' 缺少名称');
      if (!c.words || !c.words.length) e.push('领域簇 ' + c.name + ' 缺少主题词');
      for (j = 0; j < c.words.length; j++) {
        if (!c.words[j] || /^某项工作$|^相关内容$|^有关问题$/.test(c.words[j])) {
          e.push('领域簇 ' + c.name + ' 出现空泛指代词：' + c.words[j]);
        }
      }
    }

    /* 角色位：5 个、key 为单个大写字母、名称齐全 */
    e = e.concat(U.len(ST.cfg.slot.roles, 5, '角色位'));
    for (i = 0; i < ST.cfg.slot.roles.length; i++) {
      var r = ST.cfg.slot.roles[i];
      if (!/^[A-Z]$/.test(r.key)) e.push('角色位 key 应为单个大写字母：' + r.key);
      if (!r.name) e.push('角色位 ' + r.key + ' 缺少名称');
      if (!r.lvRange || r.lvRange.length !== 2 || r.lvRange[0] > r.lvRange[1]) e.push('角色位 ' + r.key + ' lvRange 非法');
    }
    if (ST.cfg.slot.roles[0].name !== '科员／经办') e.push('角色位一名称应为「科员／经办」（3.5.6 表）');
    if (ST.cfg.slot.roles[4].name !== '委员会中央主席') e.push('角色位五名称应为「委员会中央主席」（3.5.6 表）');

    /* 冷岗：6 个，id C1..C6 */
    e = e.concat(U.len(ST.cfg.slot.cold, 6, '冷岗模板'));
    for (i = 0; i < ST.cfg.slot.cold.length; i++) {
      if (ST.cfg.slot.cold[i].id !== 'C' + (i + 1)) e.push('冷岗第 ' + (i + 1) + ' 项 id 应为 C' + (i + 1));
    }

    /* 语义槽类别：7 类 */
    e = e.concat(U.len(ST.cfg.slot.semKinds, 7, '语义槽类别'));

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
