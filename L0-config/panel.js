/* ============================================================================
 * L0-config / panel.js —— 政府九格面板、条线面板替换字段、面板约束
 * _src:
 *   · 3.4.1 政府面板（P0158，T2「10x5」＝表头+9 行指标；T2 中等经济档典型区间）
 *   · 3.4.2 条线面板（P0161–P0163，T3「24x4」＝表头+23 行条线）
 *   · 3.4.3 面板初始化（P0165：初值＝层级基准×panelCoef）
 *   · 3.4.4 面板与事件联动约束（P0169 / P0172）
 * ----------------------------------------------------------------------------
 * 口径说明：
 *   · 政府面板共 9 格（不是 4 格）：GDP / 一般公共预算收入 / 常住人口 /
 *     环境指数 / 政府债务余额 / 可用地块 / 居民人均可支配收入 /
 *     工业用地基准地价 / 举债综合融资成本。
 *   · 面板初值按「层级 × 经济档」二维取值：本文件 initByLevel 给 T2 基准区间，
 *     运行时初值 = 区间采样 × panelCoef（见 scale.js / econ.js）。
 *   · T2 区间在规格中是文字表述（"数亿""数十亿"），本文件换算为数值区间，
 *     换算口径见各行注释，具体端点值为 ⚠待定（文字量级无精确端点）。
 *   · init 为「县区级 T2」代表初值，供缺省与自检使用。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* 9 格政府面板。unit 与量纲：亿元 / 万人 / 指数 / 亩 / 万元 / %/年。
   * initByLevel 键：town 乡镇 / county 县区 / city 地市 / province 省·直辖 / national 全国。
   * 数值区间由 T2 文字量级换算（"数"取 1~9、"数十"取 10~99、按单位折算）。 */
  var PANELS = [
    {
      key: 'gdp', name: '地区生产总值', short: 'GDP', unit: '亿元',
      init: 180, min: 0, max: 2000000, clamp: true,
      /* 真实区划量级（用户 m05026 口径）：乡镇 3~50 / 县区 100~400 / 地市 2000~8000 /
       * 省 3万亿~12万亿 / 全国约130万亿。 */
      initByLevel: {
        town: [3, 50], county: [100, 400], city: [2000, 8000],
        province: [30000, 120000], central: [1200000, 1450000]
      }
    },
    {
      key: 'budget', name: '一般公共预算收入', short: '财政收入', unit: '亿元',
      init: 18, min: 0, max: 300000, clamp: true,
      /* 县区 10~30（约 GDP 的 7~10%）/ 地市 150~600 / 省 3000~9000 / 全国约 20万亿。
       * 运行时由「GDP × gdpShare」推得并夹到本区间，避免出现「GDP 100 亿、财政 40 亿」。 */
      initByLevel: {
        town: [0.2, 4], county: [10, 30], city: [150, 600],
        province: [3000, 9000], central: [180000, 230000]
      },
      /* T2 表注「≈GDP6–10%」，留上沿 12% 以覆盖财政强县；
       * 全国口径另计（税收集中度更高，约 13–17%）。 */
      gdpShare: [0.06, 0.12],
      gdpShareByBand: { central: [0.13, 0.17] }
    },
    {
      key: 'pop', name: '常住人口', short: '人口', unit: '万人',
      init: 55, min: 0, max: 200000, clamp: true,
      /* 乡镇 1~10 / 县区 30~100（用户口径）/ 地市 300~900 / 省 3000~9000 / 全国约 14亿。 */
      initByLevel: {
        town: [1, 10], county: [30, 100], city: [300, 900],
        province: [3000, 9000], central: [138000, 142000]
      }
    },
    {
      key: 'env', name: '环境指数', short: '环境', unit: '指数',   // 0–100
      init: 70, min: 0, max: 100, clamp: true,
      /* T2：乡镇 65–85 / 县区 60–85 / 地市 55–80 / 省 60–80(均) —— 规格原文即数值区间 */
      initByLevel: { town: [65, 85], county: [60, 85], city: [55, 80], province: [60, 80], central: [62, 78] }
    },
    {
      key: 'debt', name: '政府债务余额', short: '债务', unit: '亿元',
      init: 40, min: 0, max: 2000000, clamp: true,
      /* 县区 20~150 / 地市 500~4000 / 省 1.5万亿~5万亿 / 全国约 70万亿（量级参考）。
       * 运行时由「财政收入 × debtToBudget」推得，只按面板全局 min/max 夹取。
       * 2026-12-15 用户裁定：开局倍数 1.0~5.0 → 0.5~1.5。旧区间均匀取样，
       * 约 12% 的县级开局债务比 ≥4.6，主管审定的资源压力（decision.resources：
       * 比值÷5）一开局就过退回线，玩家的每件拟案都被退回。新区间以 3.4.1
       * 「负债率 ≤100% 安全」为中心，少数开局轻度超线，保留地区财力差异。 */
      initByLevel: {
        town: [0.5, 15], county: [20, 150], city: [500, 4000],
        province: [15000, 50000], central: [600000, 800000]
      },
      debtToBudget: [0.5, 1.5]
    },
    {
      key: 'land', name: '可用地块', short: '地块', unit: '亩',
      init: 8000, min: 0, max: 1000000, clamp: true,
      /* T2：数百–数千 / 数千–数万 / 数万–数十万 / 省「以指标管理」（无亩数，置 null） */
      /* 省级以上不再按地块数管理，此处取「年度建设用地指标折算亩」，仅供结算量纲一致 */
      initByLevel: {
        town: [500, 6000], county: [8000, 60000], city: [80000, 600000],
        province: [200000, 800000], central: [600000, 1000000]
      }
    },
    {
      key: 'income', name: '居民人均可支配收入', short: '居民收入', unit: '万元/年',
      init: 3.0, min: 0, max: 100, clamp: true,
      /* T2：1.6–2.6 / 2.2–3.8 / 3.0–5.0 / 3.5–8.0 —— 规格原文即数值区间 */
      initByLevel: {
        town: [1.5, 2.4], county: [2.4, 4.2], city: [3.6, 6.2],
        province: [4.0, 7.8], central: [4.2, 5.6]
      }
    },
    {
      key: 'landPrice', name: '工业用地基准地价', short: '地价', unit: '万元/亩',
      init: 18, min: 0, max: 1000, clamp: true,
      /* T2：5–15 / 10–30 / 20–60 / 40–120 —— 规格原文即数值区间 */
      initByLevel: {
        town: [5, 15], county: [10, 30], city: [20, 60],
        province: [40, 120], central: [60, 160]
      }
    },
    {
      key: 'finCost', name: '举债综合融资成本', short: '融资成本', unit: '%/年',
      init: 4.2, min: 0, max: 100, clamp: true,
      /* T2：各级均 3–8；行政层级越高信用越好、成本越低（用户口径：逐级上推） */
      initByLevel: {
        town: [4.5, 8.0], county: [3.8, 6.5], city: [3.4, 5.6],
        province: [3.0, 4.6], central: [2.6, 3.6]
      }
    }
  ];


  ST.cfg.panel = {
    _src: '3.4.1 P0158/T2（9 格）；3.4.2 P0161–P0163/T3（23 条线）；3.4.3 P0165；3.4.4 P0169/P0172',

    panels: PANELS,
    count: PANELS.length,
    levels: ['town', 'county', 'city', 'province', 'central'],
    levelName: { town: '乡镇', county: '县区', city: '地市', province: '省／直辖', central: '全国' },

    /* 面板月度口径：3.4.4 / P0172 明确「面板数值的变动全部来源于事件选项的Δ结算」，
     * 无月度自然漂移、无月度回归；本表全为 0，保留结构供后续调平挂接。 */
    monthly: {
      mode: 'eventOnly',
      drift: { gdp: 0, budget: 0, pop: 0, env: 0, debt: 0, land: 0, income: 0, landPrice: 0, finCost: 0 },  // ⚠待定：3.4 未给月度漂移/回归数值
      /* ⚠待定：债务年度还本付息、土地出让的一次性财政收入回写等机制（P0159）无具体数值 */
      note: 'P0172：面板变动全部来自事件Δ结算'
    },

    /* 3.4.1：负债率＝政府债务余额 ÷ 综合财力；≤100% 安全，超线则新增举债判高风险/越权 */
    debtRatio: { safeMax: 1.0, warnAt: 0.8 },   // ⚠待定：warnAt 规格未给

    /* 3.4.2 条线面板：三格替换；GDP/财政/人口/收入/地价/融资成本沿用辖区口径 */
    lineOverride: {
      replace: {
        env: 'deptBudget',      // 部门预算（年度可支配经费）
        debt: 'majorProject',   // 年度重大项目或专项数
        land: 'lineMetric'      // 条线专项指标
      },
      keep: ['gdp', 'budget', 'pop', 'income', 'landPrice', 'finCost'],
      budgetFormula: '部门预算 = 辖区财力 × 条线常规占比',
      /* T3 部门预算占比（占本级一般公共预算支出，%）。数组＝[低,高]；
       * null＝以项目审批为主无固定占比；'fund'＝政府性基金另立口径；
       * 'vertical'＝垂直管理不入地方占比；'monopoly'＝专营税利另计。 */
      lineShare: {
        '政府办公厅（室）': [1, 2],
        '发展改革': null,            // 以项目审批为主，含商务与市场监管
        '财政': [1, 2],              // 自身约1–2，另「统调全局财力」
        '技术发展': [1, 3],
        '金融资产监督管理': [1, 1],  // 约1%
        '税务': 'vertical',          // 垂直管理·不入地方占比
        '烟草专卖': 'monopoly',      // 专营·税利另计
        '公安': [4, 8],
        '民政': [3, 6],
        '司法': [1, 2],
        '人力资源和社会保障': 'fund', // 基金另立口径
        '卫生健康': [8, 12],         // 含医保基金另立口径
        '教育和体育': [15, 20],
        '文化和旅游': [1, 3],
        '应急管理': [1, 2],
        '住房和城乡建设': [2, 5],
        '交通运输': [3, 5],
        '农业农村': [3, 6],
        '水利': [1, 3],
        '自然资源': 'fund',          // 基金另立口径
        '生态环境': [2, 4],
        '审计': [1, 2],
        '数据统计': [1, 1],
        '电网': [1, 2]               // 事业/国企另计
      },
      /* 合并后政府部门线专项指标（供条线面板 lineMetric 取值） */
      lineMetric: {
        '政府办公厅（室）': ['督办办结率', '信访积案化解', '政务公开时效'],
        '发展改革': ['投资完成率', '能耗双控', '项目储备', '食品药品抽检合格率', '社零与外资进出口'],
        '财政': ['可调度财力', '政府债务率', '库款保障'],
        '技术发展': ['技改投资', '高新企业数', '知识产权授权'],
        '金融资产监督管理': ['非法集资案发与挽损率', '地方金融组织合规率', '国有资产保值增值率', '改制合规率', '重大投资损失额'],
        '税务': ['税收收入完成率', '欠税追征额', '减税降费到位率', '稽查入库额'],
        '烟草专卖': ['卷烟销量与结构', '税利总额', '专卖打假案件数', '许可证规范率'],
        '公安': ['可分配警力', '办案经费', '命案侦破率'],
        '民政': ['救助资金池', '低保覆盖率', '养老达标率'],
        '司法': ['复议纠错率', '调解成功率', '执法监督案件数'],
        '人力资源和社会保障': ['新增就业', '基金征缴与发放', '欠薪投诉量'],
        '卫生健康': ['床位', '基层诊疗量', '公卫应急', '医保基金结付率', '集采追回额'],
        '教育和体育': ['学位供给', '升学率', '师资', '体育场馆公益开放率'],
        '文化和旅游': ['游客量与投诉率', '文保完好率', '非遗传承'],
        '应急管理': ['事故起数与死亡人数', '物资到位率', '预案演练'],
        '住房和城乡建设': ['开工面积', '保交楼', '危房改造'],
        '交通运输': ['路网密度', '客货运输量', '交通事故控制'],
        '农业农村': ['粮食产量', '农民收入', '整治完成率'],
        '水利': ['防洪达标率', '供水保障率', '河湖岸线整治'],
        '自然资源': ['耕地保有量', '违法用地查处', '不动产登记率'],
        '生态环境': ['断面达标率', '优良天数', '减排量'],
        '审计': ['查出问题金额', '整改率', '移送线索数'],
        '数据统计': ['数据质量核查', '普查覆盖率', '公报时效'],
        '电网': ['供电可靠率', '客户平均停电时间', '线损率', '报装时长']
      },
      /* 部门名 → 合并后条线口径。旧合并名只作识别映射，不再生成独立线。 */
      deptAlias: [
        { re: '人民政府办公室|人民政府办公厅|政务院办公厅|政府办公室|信访|机关事务', line: '政府办公厅（室）' },
        { re: '发展改革|发改|商务|市场监督管理|市场监管', line: '发展改革' },
        { re: '财政', line: '财政' },
        { re: '技术发展|工业和信息化|工信|科学技术|科技|知识产权', line: '技术发展' },
        { re: '金融资产|金融监督管理|金融监管|国有资产监督|国资', line: '金融资产监督管理' },
        { re: '税务', line: '税务' },
        { re: '烟草', line: '烟草专卖' },
        { re: '公安|警察', line: '公安' },
        { re: '民政|退役军人', line: '民政' },
        { re: '司法', line: '司法' },
        { re: '人力资源和社会保障|人社', line: '人力资源和社会保障' },
        { re: '卫生健康|卫健|医疗保障|医保', line: '卫生健康' },
        { re: '教育和体育|教育|教体|教工委|体育', line: '教育和体育' },
        { re: '文化和旅游|文旅|文物', line: '文化和旅游' },
        { re: '应急管理|应急|消防救援|矿山安全', line: '应急管理' },
        { re: '住房和城乡建设|住建|城建', line: '住房和城乡建设' },
        { re: '交通运输|交通', line: '交通运输' },
        { re: '农业农村|农业', line: '农业农村' },
        { re: '水利|水务', line: '水利' },
        { re: '自然资源|国土|林业|林草', line: '自然资源' },
        { re: '生态环境|环保', line: '生态环境' },
        { re: '审计', line: '审计' },
        { re: '数据统计|数统|统计|数据', line: '数据统计' },
        { re: '电网|供电|电力', line: '电网' }
      ]
    }
  };

  /* 部门名 → 条线口径名；找不到返回 null（按政府综合处理） */
  ST.cfg.panel.lineOfDept = function (name) {
    var A = (ST.cfg.panel.lineOverride && ST.cfg.panel.lineOverride.deptAlias) || [];
    var n = String(name || '');
    if (!n) return null;
    for (var i = 0; i < A.length; i++) if (new RegExp(A[i].re).test(n)) return A[i].line;
    return null;
  };

  /* ---- 部门归类（用户 m06307 裁定 + P0325）----
   * gov  政府综合：地方主官、政府办公室/办公厅、政策研究室、乡镇一级（不区分具体业务）
   * edu/dev/fin/pub  已铺内容的具名条线
   * dept 通用部门事务：具名但未铺内容的条线（部门内业务居多、跨部门次之），
   *      以及未具名/冷门部门（不得含明确条线业务）
   */
  ST.cfg.panel.GOV_DEPT_RE =
    /人民政府|镇政府|乡政府|街道办事处|政府办公室|办公厅|办公室|政策研究室|研究室|督查室|综合处|秘书处/;
  ST.cfg.panel.LINE_OF_CONTENT = { '教育和体育': 'edu', '发展改革': 'dev', '财政': 'fin', '公安': 'pub' };
  ST.cfg.panel.lineKeyOfDept = function (name) {
    var P = ST.cfg.panel, d = String(name || '').replace(/[\s\u3000]/g, '');
    if (!d) return 'gov';
    var line = ST.cfg.institutions && ST.cfg.institutions.lineOf(d);
    if (line) return line;
    /* 主口径：L0-config/deptprofiles.js（3.5.7 第 1～34 条总册） */
    var DP = ST.cfg.deptprofiles;
    if (DP && DP.byDept) return DP.byDept(d);
    /* 兜底（deptprofiles 未加载时）：旧的粗映射 */
    if (P.GOV_DEPT_RE.test(d)) return 'gov';
    var canon = P.lineOfDept(d);
    if (canon) return P.LINE_OF_CONTENT[canon] || 'dept';
    if (/发展改革|发改/.test(d)) return 'dev';
    if (/财政/.test(d)) return 'fin';
    if (/公安/.test(d)) return 'pub';
    return 'dept';
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.panel = function () {
    var U = ST.cfg.util, e = [], P = ST.cfg.panel, i, p, j;
    var EXPECT = ['gdp', 'budget', 'pop', 'env', 'debt', 'land', 'income', 'landPrice', 'finCost'];
    var LEVELS = P.levels;
    var seen = {};

    e = e.concat(U.len(P.panels, 9, '政府面板'));
    if (P.count !== P.panels.length) e.push('count 与 panels.length 不一致');

    for (i = 0; i < P.panels.length; i++) {
      p = P.panels[i];
      if (seen[p.key]) e.push('面板 key 重复：' + p.key);
      seen[p.key] = true;
      if (!p.name) e.push('面板 ' + p.key + ' 缺少 name');
      if (!p.unit) e.push('面板 ' + p.key + ' 缺少 unit');
      if (typeof p.clamp !== 'boolean') e.push('面板 ' + p.key + ' clamp 应为布尔');
      e = e.concat(U.num(p, 'init', undefined, undefined, '面板 ' + p.key + '.init'));
      e = e.concat(U.num(p, 'min', undefined, undefined, '面板 ' + p.key + '.min'));
      if (p.max !== null) {
        e = e.concat(U.num(p, 'max', undefined, undefined, '面板 ' + p.key + '.max'));
        if (p.min >= p.max) e.push('面板 ' + p.key + ' min 应小于 max');
      }
      /* init 必须落在 [min,max] 内 */
      if (p.min > p.init) e.push('面板 ' + p.key + ' init=' + p.init + ' 小于 min=' + p.min);
      if (p.max !== null && p.init > p.max) e.push('面板 ' + p.key + ' init=' + p.init + ' 大于 max=' + p.max);
      /* initByLevel：四个层级齐全，区间合法且落在 [min,max] 内 */
      if (!p.initByLevel) { e.push('面板 ' + p.key + ' 缺少 initByLevel'); continue; }
      for (j = 0; j < LEVELS.length; j++) {
        var lv = LEVELS[j], r = p.initByLevel[lv];
        if (r === null) continue;   // 省/全国「以指标管理」允许无区间
        if (!Array.isArray(r) || r.length !== 2) { e.push('面板 ' + p.key + '.' + lv + ' 区间格式错误'); continue; }
        if (!(typeof r[0] === 'number' && typeof r[1] === 'number' && r[0] <= r[1])) {
          e.push('面板 ' + p.key + '.' + lv + ' 区间非法：' + r.join('~'));
          continue;
        }
        if (r[0] < p.min) e.push('面板 ' + p.key + '.' + lv + ' 下界低于面板 min');
        if (p.max !== null && r[1] > p.max) e.push('面板 ' + p.key + '.' + lv + ' 上界高于面板 max');
        /* 代表初值 init 应落在县区区间 */
        if (lv === 'county' && !(p.init >= r[0] && p.init <= r[1])) {
          e.push('面板 ' + p.key + ' init=' + p.init + ' 不在县区区间 ' + r.join('~'));
        }
      }
    }
    for (j = 0; j < EXPECT.length; j++) if (!seen[EXPECT[j]]) e.push('缺少面板 ' + EXPECT[j]);

    /* monthly.drift 键集应与面板一致 */
    var drift = P.monthly && P.monthly.drift;
    if (!drift) { e.push('缺少 monthly.drift'); }
    else {
      for (j = 0; j < P.panels.length; j++) {
        if (drift[P.panels[j].key] === undefined) e.push('monthly.drift 缺少 ' + P.panels[j].key);
        else e = e.concat(U.num(drift, P.panels[j].key, undefined, undefined, 'monthly.drift.' + P.panels[j].key));
      }
    }

    /* 负债率口径 */
    if (P.debtRatio.safeMax !== 1.0) e.push('debtRatio.safeMax 应为 1.0（≤100% 安全）');
    if (!(P.debtRatio.warnAt > 0 && P.debtRatio.warnAt < P.debtRatio.safeMax)) e.push('debtRatio.warnAt 应落在 (0, safeMax)');

    /* 条线面板：三格替换 + 保留字段 */
    var lo = P.lineOverride.replace;
    if (!lo) e.push('缺少 lineOverride.replace');
    else {
      if (lo.env !== 'deptBudget') e.push('lineOverride: 环境指数应替换为部门预算');
      if (lo.debt !== 'majorProject') e.push('lineOverride: 政府债务应替换为年度重大项目或专项');
      if (lo.land !== 'lineMetric') e.push('lineOverride: 可用地块应替换为条线专项指标');
    }
    e = e.concat(U.len(P.lineOverride.keep, 6, 'lineOverride.keep（沿用辖区口径的 6 格）'));
    /* 条线占比：数值必须是 [lo,hi] 且 0<lo<=hi<=100；特殊口径词合法 */
    var share = P.lineOverride.lineShare, sm = 0;
    for (var k in share) {
      if (!Object.prototype.hasOwnProperty.call(share, k)) continue;
      sm++;
      var v = share[k];
      if (Array.isArray(v)) {
        if (!(v.length === 2 && v[0] > 0 && v[0] <= v[1] && v[1] <= 100)) e.push('lineShare.' + k + ' 占比区间非法：' + v.join('~'));
      } else if (v !== null && v !== 'fund' && v !== 'vertical' && v !== 'monopoly') {
        e.push('lineShare.' + k + ' 口径标记非法：' + v);
      }
      if (!P.lineOverride.lineMetric[k]) e.push('lineMetric 缺少条线 ' + k);
    }
    if (sm !== 24) e.push('lineShare 条线数应为 24（合并后政府部门线），实为 ' + sm);

    return e;
  };

  /* ---- Node 侧自动补载 deptprofiles（浏览器不受影响）----
   * panel.js 是所有脚本都会先加载的 L0 文件，而 deptprofiles.js 只在
   * index.html 里挂了 script。Node 跑批脚本只按自己的清单 require，
   * 漏掉 deptprofiles 时 lineKeyOfDept 会退回 panel.js 里的粗别名表：
   * 「住房和城乡建设局」这类认不出来 → 判成 dept → 事件池/突发池全走通用线，
   * 测试结论就会悄悄失真（_dev/inctest.js 曾因此 80 次突发全命中同一张）。
   * 所以在这里兜住：Node 且未加载时自动补载，浏览器里 require 不存在、直接跳过。 */
  if (typeof require === 'function' && !ST.cfg.deptprofiles) {
    try { require('./deptprofiles.js'); } catch (e) { /* 显式忽略：调用方会看到兜底映射 */ }
  }

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
