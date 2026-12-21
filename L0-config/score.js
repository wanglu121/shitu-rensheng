/* ============================================================================
 * L0-config / score.js —— 晋升评估分 S、概率映射、岗位分 pv
 * ----------------------------------------------------------------------------
 * _src:
 *   · 6.9 晋升与调动结果计算模型（P0614–P0640）
 *   · 6.10 岗位分与同级岗位差异模型（P0641–P0672）
 *   · T36 属性权重表（12 行 × 7 列；M0 1c 新增 lv1→lv2 四主→二主过渡档，正文 P0625/P0626/P0627）
 *   · T37 基础概率与停留修正末段（P0628–P0635，12x6 表）
 *   · T39 pv 验算锚点（P0648/P0649，9x7 表）
 *   · 6.9 旁注：f₂ 归一化与 Bz（P0618）、其余六项归一化（P0620）、
 *     处分只作权重因素（P0621）、审查风险与 S 的关系（P0622）、权重表旁注（P0627）
 *   · 4.1 绩效分公式参数（P0548–P0554），供 f₁ 取「当年绩效」
 *
 * 公式（原文照录，供实现核对，本文件只存数据）：
 *   S ＝ Σ(权重 × 归一化值)，绩效/政绩/人脉/僚属/口碑/廉洁六项；健康只决定任职去向
 *   g(S) ＝ 0.55 ＋ 1.15 × S
 *   晋升概率 ＝ min( base × g(S) × [0.80 ＋ 0.40×pv] ＋ 停留修正 , 0.95 )，另设内层封顶 0.85
 *   pv ＝ clamp( 0.35×层级档 ＋ 0.30×部门核心度 ＋ 0.25×岗位类型 ＋ 0.10×核心圈 , 0 , 1 )
 *
 * ⚠ 与需求模板的两处差异，本文件以规格为准：
 *   ① T36 首行「科员→主任科员」是 绩效 0.72 / 政绩 0.09（P0067、P0626/P0627
 *      明写「绩效 0.72→0 单调递减」「政绩 0.09→0.44 达峰」），不是政绩 0.72。
 *   ② 政绩列不是单调不增：0.09 → 0.30 → 0.44（副科→正科达峰）→ 0.26，
 *      自检按「先升后降的单峰」断言，不按单调不增断言（P0627 明写）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* T36 原表列序：绩效 / 政绩 / 人脉 / 僚属 / 口碑 / 健康 / 处分
   * 字段映射：perf=绩效 f₁，pol=政绩 f₂，net=人脉 f₃，sub=僚属 f₄，
   *           rep=口碑 f₅，health=健康 f₆，clean=风险/处分 f₇（列名沿用 clean，指「处分折减项」）
   *
   * ── 2026-11-08 按级别重排（用户口径）────────────────────────────────
   * 「绩效是办事能力，杂事办好也是能力。基层绩效占大头符合预期，但绩效只是
   *   晋升考察的一小部分。低级别应是 人脉/僚属/绩效 重头 —— 等级限制，也办不了
   *   太大的事；到高级别，处事圆融就代表事情办不下去，晋升变慢甚至十几年不动。」
   *
   * 于是权重按「级别」分成三段，不是一张单调递减表：
   *   基层（0~3）── 绩效 0.44→0.22 为主体，人脉+僚属合计 0.32→0.24 紧随，
   *                 政绩从 0.08 起步（科员本来就没有拿得出手的政绩）；
   *   中层（4~6）── 政绩 0.32→0.34 成为主项，口碑 0.16→0.18 跟上，
   *                 风险 0.14→0.22 开始咬人，人脉/僚属退到 0.18 上下；
   *   高层（7~10）── 政绩 0.26~0.30 + 风险 0.28→0.45 + 口碑 0.16~0.20，
   *                 绩效近乎归零（这时候没人再看你办了几件杂事）。
   * 结果：圆融路线在基层能靠人缘走起来，到中层以后因为「政绩空、风险涨」
   * 自然停住 —— 变慢是结果，不是被某道门槛一票否决。
   *
   * 原表（perf 0.72 起、net 0.04、sub 0.05）的问题：基层只认绩效，
   * 而绩效被事件规模压低到 28 分（见 perf.js），于是「全选合格」这条路
   * 三十年连一级都升不上去 —— 那不是设计，是记账错。 */
  /* M0 1c：新 13 级坐标系。旧「主任科员→副科」（1→2）拆成两段：
   * 新 1→2（四级→二级主任科员，股长级）取过渡值；新 2→3 沿用旧 1→2 值；其后各档 from/to +1。
   * 保留所有旧档位数值（几十轮调平的资产，四句准则「好的继承」），只新增 lv2 一档。 */
  var W = [
    { from: 0,  to: 1,  label: '科员→四级主任科员', w: { perf: 0.44, pol: 0.08, net: 0.16, sub: 0.16, rep: 0.10, health: 0.06, clean: 0.00 } },
    { from: 1,  to: 2,  label: '四级→二级主任科员', w: { perf: 0.41, pol: 0.12, net: 0.16, sub: 0.15, rep: 0.10, health: 0.06, clean: 0.00 } },
    { from: 2,  to: 3,  label: '二级主任科员→副科', w: { perf: 0.38, pol: 0.16, net: 0.16, sub: 0.15, rep: 0.09, health: 0.06, clean: 0.00 } },
    { from: 3,  to: 4,  label: '副科→正科',     w: { perf: 0.30, pol: 0.24, net: 0.14, sub: 0.14, rep: 0.08, health: 0.06, clean: 0.04 } },
    { from: 4,  to: 5,  label: '正科→副处',     w: { perf: 0.22, pol: 0.30, net: 0.12, sub: 0.12, rep: 0.12, health: 0.04, clean: 0.08 } },
    { from: 5,  to: 6,  label: '副处→正处',     w: { perf: 0.16, pol: 0.32, net: 0.10, sub: 0.10, rep: 0.16, health: 0.02, clean: 0.14 } },
    { from: 6,  to: 7,  label: '正处→副厅',     w: { perf: 0.10, pol: 0.34, net: 0.10, sub: 0.08, rep: 0.18, health: 0.02, clean: 0.18 } },
    /* 2026-11-09（用户裁定「还是让他摸到正厅吧」）：副厅→正厅这一行把风险 0.02、
     * 政绩 0.02 让给口碑，使圆融路线（口碑高、政绩空、风险中等）在这一步
     * 不再被三项同时压死 —— 但政绩主项仍是 0.32，干事型照旧占优。 */
    { from: 7,  to: 8,  label: '副厅→正厅',     w: { perf: 0.06, pol: 0.32, net: 0.10, sub: 0.08, rep: 0.22, health: 0.02, clean: 0.20 } },
    { from: 8,  to: 9,  label: '正厅→副省',     w: { perf: 0.03, pol: 0.30, net: 0.10, sub: 0.06, rep: 0.20, health: 0.03, clean: 0.28 } },
    { from: 9,  to: 10, label: '副省→正省',     w: { perf: 0.02, pol: 0.32, net: 0.08, sub: 0.05, rep: 0.18, health: 0.03, clean: 0.32 } },
    { from: 10, to: 11, label: '正省→副国',     w: { perf: 0.02, pol: 0.28, net: 0.08, sub: 0.05, rep: 0.16, health: 0.03, clean: 0.38 } },
    { from: 11, to: 12, label: '副国→正国',     w: { perf: 0.00, pol: 0.26, net: 0.06, sub: 0.04, rep: 0.16, health: 0.03, clean: 0.45 } }
    /* lv12（正国）与 lv13（主席）同为正国级、无晋升关系（FOUNDATION F11 / 晋升年限链），
     * 故不设 12→13 晋升权重行；lv12/lv13 的 S 由 promote.js 的末行 fallback 取得。 */
  ];

  /* 2026-12-10：晋升资格与安置分开。剔除原健康列，按剩余六项的
   * 合计归一化，保留各职级已调平的相对比重。上表保留原数值便于追溯。 */
  W.forEach(function (row) {
    var total = 1 - row.w.health;
    delete row.w.health;
    Object.keys(row.w).forEach(function (key) { row.w[key] /= total; });
  });

  /* T37 base 表（P0628 起的 12x6 表）：base＝基础概率，mode＝结果模式（6.10.5），
   * step＝每停留一次的晋升概率累加步长，cap＝累加上限，minYears 引 3.2（T37 末列）。
   * 结果模式对应：upOrNot＝升／不升（仅科员→主任科员）；threeTracks＝三轨
   * （主任科员→副科、副科→正科）；fiveWays＝五路（正科及以上）。 */
  /* M0 1c：新 12 次晋升（0→1 … 11→12，lv12 正国封顶、lv13 主席不进晋升链）。
   * 新增 lv1→lv2「四主→二主（股长级）」过渡档：base 取 0.90（介于科员 0.92 与
   * 二主→副科 0.85 之间——给位置、顺畅，对应年限链 lv1=2→lv2 满 1 年提副科）。
   * minYears 改用 ranks.minYearsChain 新值 [2,2,1,2,3,3,5,3,5,3,5,5]（设定真源，
   * 取代旧 [1,2,3,4,4,6,4,3,3,3,5]），与 punish.js 读的 ranks 链保持同一口径。 */
  var B = [
    { from: 0,  to: 1,  base: 0.92, mode: 'upOrNot',     step: 0.08, cap: 0.08, minYears: 2 },
    { from: 1,  to: 2,  base: 0.90, mode: 'threeTracks', step: 0.08, cap: 0.16, minYears: 2 },
    { from: 2,  to: 3,  base: 0.85, mode: 'threeTracks', step: 0.08, cap: 0.16, minYears: 1 },
    { from: 3,  to: 4,  base: 0.80, mode: 'threeTracks', step: 0.10, cap: 0.20, minYears: 2 },
    { from: 4,  to: 5,  base: 0.70, mode: 'fiveWays',    step: 0.08, cap: 0.24, minYears: 3 },
    { from: 5,  to: 6,  base: 0.72, mode: 'fiveWays',    step: 0.07, cap: 0.28, minYears: 3 },
    { from: 6,  to: 7,  base: 0.66, mode: 'fiveWays',    step: 0.06, cap: 0.30, minYears: 5 },
    { from: 7,  to: 8,  base: 0.66, mode: 'fiveWays',    step: 0.06, cap: 0.30, minYears: 3 },
    /* 2026-11-09 二次校准（用户：「国家级概率还是太低，稍微再高点」）：正厅以上四档
     * base 抬到 0.75~0.85（内层仍有 0.85 上限）。杠杆扫描证明卡的不是年限也不是中段，
     * 而是「过了正厅之后还剩几次考察」。此调平数值按「好的继承」原样保留，仅索引后移一位。 */
    { from: 8,  to: 9,  base: 0.75, mode: 'fiveWays',    step: 0.05, cap: 0.25, minYears: 5 },
    { from: 9,  to: 10, base: 0.75, mode: 'fiveWays',    step: 0.06, cap: 0.30, minYears: 3 },
    { from: 10, to: 11, base: 0.85, mode: 'fiveWays',    step: 0.06, cap: 0.28, minYears: 5 },
    { from: 11, to: 12, base: 0.80, mode: 'fiveWays',    step: 0.06, cap: 0.28, minYears: 5 }
  ];

  ST.cfg.score = {
    _src: '6.9 (P0614–P0640) / 6.10 (P0641–P0672) / T36 / T37 末段 / T39 / 6.9 旁注 P0618–P0622、P0627',

    /* ---- ① 属性权重表：12 行（12 次晋升），每行六项合计 1.00 ---- */
    colLabels: {
      perf: '绩效', pol: '政绩', net: '人脉', sub: '僚属',
      rep: '口碑', clean: '廉洁（风险/处分折减）'
    },
    colNote: '绩效/政绩/人脉/僚属/口碑/廉洁六项；健康和年龄只决定去向，不进入晋升评分',
    weights: W,

    /* ---- ② 六项归一化；保留旧 f₇ 廉洁编号兼容调用 ---- */
    norm: {
      f1_perf:   { name: '绩效', kind: 'div', by: 100, clamp: [0, 1], src: 'P0620：当年绩效/100；绩效＝流量，每年重算' },
      f2_pol:    { name: '政绩', kind: 'div', by: 'Bz', clamp: [0, 1], src: 'P0618：clamp(政绩分/Bz(职级),0,1)；政绩分先按 decay 折权' },
      f3_net:    { name: '人脉', kind: 'affine', minus: 20, div: 80, clamp: [0, 1], src: 'P0620：clamp((人脉-20)/80,0,1)' },
      f4_sub:    { name: '僚属', kind: 'div', by: 100, clamp: [0, 1], src: 'P0620：clamp(僚属/100,0,1)' },
      f5_rep:    { name: '口碑', kind: 'div', by: 100, clamp: [0, 1], src: 'P0620：clamp(口碑/100,0,1)' },
      f7_clean:  {
        name: '廉洁', kind: 'tier', src: 'P0620：处分折减 × (1 − 0.3×min(审查风险,100)/100)',
        tiers: { clean: 1.00, warn: 0.92, demerit: 0.80, major: 0.62, demote: 0.50 },
        tierName: { clean: '清白', warn: '警告', demerit: '记过', major: '记大过', demote: '降级' },
        riskFactor: { coef: 0.3, cap: 100, floor: 0.7 }
      }
    },
    /* f₇ 的审查风险系数（P0620/P0622）：满值时廉洁项再打七折，仍不归零 */
    riskCoef: 0.3,
    /* 审查风险不单独作为一项进 S，只通过 f₇ 折减（P0622） */
    riskInS: false,

    /* ---- ③ Bz 六档分母（P0618 表，T37 前 6 行表） ---- */
    /* 业务成果改为实际履职和合法项目后，旧分母基于自动起项目、全辖区记功，
     * 与现行收益量级不匹配。保留基层40/200，中高层按真实生涯对照校准。
     * 不补发或改写历史政绩；只调整f₂的分母及与其绑定的晋升资格门槛。 */
    bz: [
      { band: '科员、主任科员', bz: 160, range: '基本只配合承办，零星几分' },
      { band: '科级',           bz: 290 },
      { band: '处级',           bz: 420 },
      { band: '厅级',           bz: 520 },
      { band: '省级',           bz: 600 },
      { band: '国家级',         bz: 680 }
    ],
    bzNote: 'P0619：f₂按实际累计政绩/Bz归一化。2026-12-19第8步按新核心真实生涯重标：36线铺完后认真经营终身核验政绩约230–500（每任期3个新项目、建成运营核验约40–50/项目），Bz与高层基准政绩同步约×3.25重标（×4实测稳健卡死正厅，已回调）（2026-12-19全条线复审），旧量级下f₂全员饱和、政绩门槛失效；验证入口_dev/career-promotion-calibration.js，分母不是补发政绩或保证晋升。',

    /* ---- ④ 政绩时效折权（3.1.2 P0068 / P0627 旁注） ----
     * 2026-12-09 用户定稿：折权让「原始政绩一路涨、折权后反而跌」，越干越不值钱是 bug，
     * 全表系数置 1.00（折权全免，D2 落地）。表结构保留，日后要恢复时效只需改系数。 */
    decay: [
      { maxYears: 4,   coef: 1.00, label: '≤4 年' },
      { maxYears: 9,   coef: 1.00, label: '5~9 年' },
      { maxYears: 14,  coef: 1.00, label: '10~14 年' },
      { maxYears: 999, coef: 1.00, label: '≥15 年' }
    ],
    decayNote: '2026-12-09 起折权全免（原 1.0/0.6/0.3/0.1）：政绩永久有效，不再随年贬值；项目链「启动者贡献分」本就不受折权（chain.starter.decayExempt）',

    /* ---- ⑤ 4.1 绩效分公式参数（P0548–P0554），f₁ 的分子即本式当年产出 ---- */
    perf: {
      _src: '4.1（P0548–P0554）+ 用户口径 m01617',
      /* 每办成一件事按选项档位计分；年度绩效 = 平均档位分 × 10。
       * 用户原话（m01617）：「四个选项（不合格/合格/良好/优秀）分别计 0，5，7.5，10 分。
       * 10 件事 2 件合格、5 件良好、3 件优秀 → 2×5 + 7.5×5 + 3×10 = 77.5」
       *
       * 2026-11-08 把「合格」的档位分由 5 提到 6：绩效分是「平均档位分 ×10」，
       * 若合格=5，则「全年每件都按惯例办妥」正好 50 分，踩在 4.2 的 fail/pass 线上，
       * 再被事件规模系数一压就跌进「不合格」→ 每年被 4.4 暂缓晋升。
       * 用户口径：「就算做的再是杂事，能把事情办好就很不错了」——
       * 每件都办妥就该是合格，不该是不合格。good 同步由 7.5 提到 8，
       * 使 合格 60 / 良好 80 / 优秀 100 三等分得开。 */
      tierScore: { poor: 0, pass: 6, good: 8, great: 10 },
      scale: 10,        /* 平均档位分 × 10 → 0~100 */
      emptyScore: 60,   /* 当年一件没办（异常情况）时的回退分，落合格档 */
      clamp: [0, 100],
      scoreExpr: 'round(mean(tierScore[档位]) × 10)',
      /* 注意：事件档位 poor/pass/good/great ≠ 绩效分档 fail/pass/good/excellent */
      /* 4.2 左闭右开。⚠ 与原文偏差：原文 fail 上沿 55，但按 m01617 的档位分，
       * 「全年每件都选合格」= 5×10 = 50 分，正好落在 55 之下 → 算不合格。
       * 「只做最低限度」现实里不该判不称职，故把 fail/pass 分界下移到 50。 */
      bands: { fail: [0, 50], pass: [50, 70], good: [70, 90], excellent: [90, 100] }
    },

    /* ---- ⑥ 晋升 base 与结果模式（T37 末段，P0628–P0635） ---- */
    base: B,
    stayRule: {
      accumulate: true,
      resetOn: ['promote'],
      overCap: false,
      note: '每多停留一次未晋升，下次晋升概率累加一个 step，累计不超过 cap；晋升后清零，平级重用/轮岗不清零（2026-12-22 调速：等待资历跟人走，不因组织平调抹掉）'
    },
    /* 正厅起：年度补缺轮次有固定的匿名履职画像，资格和评分与玩家共用。
     * 以下画像分布是游戏平衡参数，不是现实干部统计，也不是最终分区间。
     * opening 是首次供给核验的概率；画像只描述既往履职，不模拟完整 NPC 生涯。 */
    seniorVacancies: {
      model: 'profile-v2',
      /* 8 个晋升名额对应 20 名候选人；录取前 N 名后，玩家优先选岗。 */
      applicantsPerSeat: 2.2,
      firstMonth: 2, lastMonth: 11, bonusScale: 0.20, bonusCap: 0.05,
      /* 同职级连续任职期间，每次有效年度供给核验后增加 5 个百分点。
       * 有缺、无缺都计次；两条通道同年共用结果，资格不足与查看不计次。 */
      openingStep: 0.02, openingCap: 0.99,
      profileAttempts: 16, tenureExtra: 6,
      education: [
        { key: 'bachelor', weight: 0.55 }, { key: 'master', weight: 0.30 },
        { key: 'doctor', weight: 0.15 }
      ],
      /* 公开文案策略的真实入职生涯，每个生涯/职级取指标达标后的早、中、末帧。
       * 保留同一帧的完整属性组合，政绩使用实测绝对值，不随 Bz 自动补发。
       * 来源和原始值：/workspace/晋升竞争修正验证数据/benchmark-corpus.json。
       * 学历沿用游戏权重；本级缺少某学历样本时回退本科样本自身学历，不虚构博士履历。 */
      benchmarks: {
        8: [
          { id:'master-631218-l8-30-7-attempt', education:'master', pol:277.7, perf:84, net:56.9, sub:69.8, rep:59.9, risk:33.2, punish:'clean', history:[84,84,84] },
          { id:'master-631218-l8-30-12-annual', education:'master', pol:278.2, perf:84, net:57.8, sub:69.4, rep:59.4, risk:22.0, punish:'clean', history:[84,84,84] },
          { id:'master-631218-l8-31-6-attempt', education:'master', pol:278.2, perf:77, net:58.2, sub:68.1, rep:58.3, risk:39.6, punish:'clean', history:[84,84,77] },
          { id:'bachelor-631269-l8-28-12-annual', education:'bachelor', pol:282.1, perf:84, net:59.4, sub:74.9, rep:61.8, risk:22.0, punish:'clean', history:[84,83,84] },
          { id:'bachelor-631269-l8-30-12-annual', education:'bachelor', pol:355.7, perf:75, net:60.0, sub:75.8, rep:61.4, risk:22.0, punish:'clean', history:[84,81,75] },
          { id:'bachelor-631269-l8-32-6-attempt', education:'bachelor', pol:398.7, perf:79, net:55.8, sub:73.6, rep:60.7, risk:42.4, punish:'clean', history:[75,83,79] },
          { id:'doctor-631252-l8-27-12-annual', education:'doctor', pol:276.0, perf:75, net:60.4, sub:69.7, rep:60.5, risk:22.0, punish:'clean', history:[77,77,75] },
          { id:'doctor-631252-l8-28-9-attempt', education:'doctor', pol:342.1, perf:81, net:61.9, sub:72.3, rep:59.2, risk:30.0, punish:'clean', history:[77,75,81] },
          { id:'doctor-631252-l8-29-6-attempt', education:'doctor', pol:364.9, perf:84, net:60.8, sub:70.9, rep:59.0, risk:38.8, punish:'clean', history:[75,81,84] }
        ],
        9: [
          { id:'master-631218-l9-38-6-attempt', education:'master', pol:302.2, perf:84, net:61.8, sub:67.7, rep:58.3, risk:30.0, punish:'clean', history:[83,84,84] },
          { id:'bachelor-631269-l9-32-9-attempt', education:'bachelor', pol:381.1, perf:79, net:56.4, sub:75.4, rep:61.4, risk:25.6, punish:'clean', history:[75,83,79] },
          { id:'bachelor-631269-l9-34-7-attempt', education:'bachelor', pol:397.3, perf:83, net:61.2, sub:73.7, rep:58.5, risk:28.4, punish:'clean', history:[79,79,83] },
          { id:'bachelor-631269-l9-37-6-attempt', education:'bachelor', pol:416.2, perf:84, net:58.4, sub:69.3, rep:60.1, risk:29.6, punish:'clean', history:[83,81,84] },
          { id:'doctor-631252-l9-29-12-annual', education:'doctor', pol:359.2, perf:84, net:57.6, sub:70.0, rep:57.9, risk:26.8, punish:'clean', history:[75,81,84] },
          { id:'doctor-631252-l9-30-12-attempt', education:'doctor', pol:364.1, perf:81, net:56.2, sub:67.3, rep:55.7, risk:29.2, punish:'clean', history:[81,84,81] },
          { id:'doctor-631252-l9-32-6-attempt', education:'doctor', pol:374.5, perf:84, net:55.0, sub:65.5, rep:55.7, risk:28.8, punish:'clean', history:[81,83,84] }
        ],
        10: [
          { id:'master-631218-l10-38-9-attempt', education:'master', pol:328.6, perf:84, net:63.1, sub:69.1, rep:58.5, risk:29.2, punish:'clean', history:[83,84,84] },
          { id:'master-631218-l10-40-12-annual', education:'master', pol:354.8, perf:84, net:57.2, sub:70.1, rep:55.7, risk:22.0, punish:'clean', history:[84,84,84] },
          { id:'master-631218-l10-42-12-annual', education:'master', pol:373.7, perf:84, net:48.8, sub:61.6, rep:48.9, risk:22.0, punish:'clean', history:[84,84,84] },
          { id:'bachelor-631269-l10-37-10-attempt', education:'bachelor', pol:368.3, perf:84, net:59.6, sub:71.2, rep:60.3, risk:27.2, punish:'clean', history:[83,81,84] },
          { id:'bachelor-631269-l10-39-12-annual', education:'bachelor', pol:389.0, perf:84, net:64.9, sub:77.0, rep:62.5, risk:22.0, punish:'clean', history:[84,84,84] },
          { id:'bachelor-631269-l10-42-6-attempt', education:'bachelor', pol:401.2, perf:75, net:57.9, sub:74.2, rep:60.3, risk:52.0, punish:'clean', history:[84,75,75] },
          { id:'doctor-631252-l10-32-12-annual', education:'doctor', pol:357.0, perf:84, net:54.2, sub:64.5, rep:60.5, risk:22.0, punish:'clean', history:[81,83,84] },
          { id:'doctor-631252-l10-34-12-attempt', education:'doctor', pol:408.7, perf:84, net:55.2, sub:68.8, rep:59.9, risk:24.0, punish:'clean', history:[84,84,84] },
          { id:'doctor-631252-l10-37-6-attempt', education:'doctor', pol:433.7, perf:84, net:47.0, sub:62.1, rep:47.1, risk:27.6, punish:'clean', history:[84,84,84] }
        ],
        11: [
          { id:'bachelor-631269-l11-42-11-attempt', education:'bachelor', pol:354.8, perf:75, net:58.4, sub:74.0, rep:61.6, risk:30.4, punish:'clean', history:[84,75,75] },
          { id:'bachelor-631269-l11-45-4-attempt', education:'bachelor', pol:379.3, perf:84, net:64.2, sub:73.2, rep:62.5, risk:30.0, punish:'clean', history:[79,84,84] },
          { id:'bachelor-631269-l11-48-6-attempt', education:'bachelor', pol:420.1, perf:84, net:63.5, sub:76.7, rep:61.4, risk:24.4, punish:'clean', history:[84,84,84] },
          { id:'doctor-631252-l11-37-12-annual', education:'doctor', pol:414.3, perf:84, net:53.7, sub:65.8, rep:61.8, risk:22.0, punish:'clean', history:[84,84,84] },
          { id:'doctor-631252-l11-38-12-annual', education:'doctor', pol:421.9, perf:84, net:57.6, sub:69.7, rep:62.9, risk:22.0, punish:'clean', history:[84,84,84] },
          { id:'doctor-631252-l11-42-6-attempt', education:'doctor', pol:451.2, perf:83, net:62.1, sub:72.9, rep:61.8, risk:34.0, punish:'clean', history:[83,84,83] }
        ]
      },
      /* 2026-12-22 调速（wang：最优打法 61/62 岁到正国）：
       * opening 是不区分打法的纯噪声延迟，四级首轮全有缺原仅 35%，
       * 期望白等 1.14 年——抬到 0.95+，空缺纹理保留在落选竞争里；
       * lv10/11 applicantsPerSeat 4.2 使 16 名对手录取线恒等于最高
       * benchmark 行（博士行墙），统一回 2.2；benchmarkPolScale 按
       * 真实 robust 首次尝试 S 锚定下调（lv9 S中位0.78/对手0.80、
       * lv10 0.86/0.90、lv11 0.91/0.92），和气 S 低 0.1 左右仍被挡。 */
      tiers: {
        8: { opening: 0.97, benchmarkPolScale: 1.02 },
        9: { opening: 0.97, benchmarkPolScale: 0.92 },
        10: { opening: 0.96, benchmarkPolScale: 1.25 },
        11: { opening: 0.95, benchmarkPolScale: 1.25 }
      }
    },

    /* ---- ⑦ 公式常数（P0623、P0652、6.10.6/6.10.8） ---- */
    formula: {
      g: { a: 0.55, b: 1.15, expr: 'g(S) = 0.55 + 1.15×S' },
      pv: { c: 0.80, d: 0.40, expr: 'bias(pv) = 0.80 + 0.40×pv' },
      cap: { inner: 0.85, outer: 0.95 },
      /* 先 base×g(S)×bias(pv)，再叠加停留修正，最后取 0.95；另设 0.85 内层封顶 */
      order: ['base', 'g', 'pvBias', 'innerCap', 'stayFix', 'outerCap'],
      /* 基层任职门槛（P0664）：拟升副处级或副厅级以上者，无县区/乡镇领导职务正职
       * 任职记录时，g(S) 按 0.85 计（折扣表达，不设一票否决） */
      grassroots: { gCoef: 0.85, appliesTo: '副处级及以上', needPost: '县（区）、镇（乡）领导职务正职' },
      /* 换届大年（P0638）：届满强制调动与换届类调整期间各项基础概率 ×1.5 */
      electionYear: 1.5,
      /* 特殊情况直接加成到 S（P0637） */
      special: {
        greatSettle: 0.15,        /* 重大事件以优秀档结算：S+0.15 且该次重用概率×1.5 */
        greatReuseX: 1.5,
        invest: 0.10,             /* 招商引资重大成果：S+0.10 */
        threeYearsExcellent: 0.10,/* 连续三年绩效优秀：S+0.10 */
        breakGlass: {             /* 破格：无未解除处分、政绩单项≥0.9、S≥0.85 → 10% 跳过一级 */
          prob: 0.10, polGE: 0.90, SGE: 0.85, noOpenPunish: true
        }
      },
      retireCut: true, /* 到本级实际退休年龄才停止晋升；退休前一年只影响任职去向 */

      /* ── 岗位空缺竞争系数（规格外的实现层参数，2026-11-02 定）─────────────
       * 3.2 的最低年限回答的是「够格了吗」，没回答「有位置吗」。一个够格的人
       * 也要和同层级的其他候选人抢那几个空缺。缺这一项时，T37 原表会让一个
       * 什么都不做的人也一路升到正厅（跑批实测 66.7% 落正厅），与 3.2「最快
       * 约六十岁到正国级」直接冲突 —— 既然最快是 60 岁，普通人就不该轻松到
       * 正厅。故乘一个竞争系数。
       *
       * 形状（curve）按职级递降：低职级到点基本能升（职级并行），越往上越是
       * 独木桥（一个省几十个正处，副厅岗位个位数）。形状是「规则」，基本不动。
       * 总旋钮（k0）是「难度」，调平衡只动这一个数，不动 curve。
       * 实测（150 局不办事件，k0 扫描）：k0=0.30 → 正科 4% / 副处 5% / 正处 54% /
       * 副厅 31% / 正厅 5%，中位落在正处；k0=0.80 → 28% 摸到正厅，太松。
       * 故取 0.25（接上事件系统后重标过一档）。竞争系数只缩放 base，
       * 不缩放停留修正（等久了总会被想到是另一件事）。
       *
       * 2026-11-09：curve 末四段 0.16/0.12/0.09/0.06 → 0.22/0.20/0.20/0.18。
       * 原值把省部级以上的空缺紧张度压到「几乎为零」，叠上 38 年年限链后
       * 国家级基本不可达；新值仍保持整体单调不增（自检有守）。
       */
      /* 政绩门槛（P0509 / 用户 m02427「中规中矩能熬上去但不会太高」）：
       * 从「副处→正处」开始，晋升要过政绩线；政绩只从项目链来，日常内务不给。
       * 所以「只办日常、不挑项目」的人会停在副处/正处，
       * 挑项目且办得好的人才能过线 —— 这是区分「熬年头」和「真干事」的主闸门。
       * 键是「晋升前的职级」，值是要求的最低累计政绩（已按年数折权后的 polPts）。 */
      polGate: { 6: 145, 7: 185, 8: 240, 9: 270, 10: 340, 11: 380 },
      /* 政绩门槛按 Bz 的占比表达：Bz 一旦重标定，门槛自动跟随，
       * 不会出现「Bz 调大后门槛变成摆设」的脱钩事故。
       *
       * 2026-11-09 实测（40 局/路线，lv6 时生涯最高折权政绩）：
       *   圆融 中位 154 / 75 分位 168 / 最高 197；务实 605；较真 1120。
       * 原比值 0.42（=428）把圆融整条路线钉死在副厅（377 次考察全被门槛拦下），
       * 与用户「圆融极小概率也能摸到正厅」的顺序冲突。故：
       *   · lv6 0.42→0.18（≈184）→ 只有政绩最好的那一小撮圆融局能过闸；
       *   · lv8~10 也小幅下调（0.48/0.50/0.52 → 0.42/0.42/0.44），
       *     让国家级不再被「政绩闸门 + 年龄截断」双重卡死（用户 2026-11-09：
       *     「国家级干部要全部做出务实选择概率还只有 4% 会不会有点太低」）。 */
      /* 2026-12-22 博士压档（wang：设定最快 62 岁，压到贴链）：博士
       * 省/部委非一把手起步政绩供给低，lv6 门 145 使最优打法在达标年
       * 被迫平调、再被岗位年限拖一年（10 局中位 63）；lv6 占比
       * 0.345→0.30（145→126）、lv8 0.462→0.44（240→229），只压
       * 政绩门不碰年限链与学历加成口径。 */
      polGateRatio: { 6: 0.30, 7: 0.356, 8: 0.44, 9: 0.45, 10: 0.567, 11: 0.559 },
      /* 第8步：风险爆表不能靠年限熬进厅级。lv6起审查风险（新核心风险账同步值）
       * 达到75即暂缓晋升；认真经营稳态约35–48，不受影响。 */
      riskGate: { fromLv: 6, max: 75 },
      competition: {
        /* 2026-11-09：lv7 以上（正厅→正国）的空缺紧张度下调，
         * 0.16/0.12/0.09/0.06 → 0.18/0.15/0.12/0.09。低职级形状不动。 */
        curve: [0.75, 0.70, 0.65, 0.55, 0.45, 0.35, 0.28, 0.22, 0.22, 0.20, 0.20, 0.18],
        k0: 0.72,
        /* 相对竞争力：同一个空缺，谁更硬谁上。competition 再乘 (g(S)/g(0.5))^contrast，
         * 即「竞争力相对同僚平均水平」的倍数。contrast=1 时，S=0.9 的人竞争系数是
         * S=0.5 的 1.41 倍、S=0.3 的 0.72 倍 —— 高能力者不被一律压平。
         * 实测 contrast=3 / k0=0.50：做事的人正厅 74%、副省 9%、正省 0.7%；
         * 混日子的人正处 53%、副厅 23%。contrast=1 时两者几乎分不开（省部全 0）。 */
        contrast: 4,
        note: '规格外参数：curve=空缺紧张度形状（固定），k0=难度旋钮（调平只动它），contrast=竞争力区分度'
      }
    },

    /* 学历对提拔的助力（DESIGN-PERSON 2026-12-06）：随层级递增的信号价值——
     * 基层看实干（近于零），越高越看履历/素养。普通晋升乘在 p 上，高层补缺乘在候选评分上，
     * 不碰政绩门槛 polGate 与年限硬门槛——"敲门砖不是通行证"。
     * 键＝当前职级 band（用岗位层级），值＝各学历乘数；本科恒 1.0（基线）。 */
    eduPromo: {
      town:     { bachelor: 1.00, master: 1.00, doctor: 1.00 },
      county:   { bachelor: 1.00, master: 1.00, doctor: 1.01 },
      city:     { bachelor: 1.00, master: 1.03, doctor: 1.04 },
      province: { bachelor: 1.00, master: 1.05, doctor: 1.07 },
      central:  { bachelor: 1.00, master: 1.06, doctor: 1.09 }
    },

    /* ---- ⑧ pv 四因子权重与档位（6.10 / T39） ---- */
    pv: {
      _src: '6.10.1（P0645 式）／6.10.2（P0648 T39 锚点）／6.10.3（P0651–P0653）',
      /* 键＝因子档位值，值＝档位名（数值取「因子原值」，pv 式中再乘 w） */
      w: { level: 0.35, core: 0.30, post: 0.25, circle: 0.10 },
      level:  { '1.00': '全国', '0.85': '省（自治区、直辖市）', '0.65': '市州', '0.45': '县区', '0.30': '乡镇' },
      core:   { '1.00': '核心', '0.70': '重要', '0.45': '一般', '0.20': '二线' },
      post:   { '1.00': '正职', '0.80': '常务副职', '0.55': '分管副职', '0.30': '普通副职' },
      circle: { '1.00': '常委兼任', '0.70': '本机关组委会主任', '0.50': '组委会副主任', '0.00': '不入' },
      clamp: [0, 1],
      round: 'half-up2',
      expr: 'pv = clamp(0.35×层级档 + 0.30×部门核心度 + 0.25×岗位类型 + 0.10×核心圈, 0, 1)',
      /* 非领导职务（科员、主任科员）不分冷热：岗位类型一律 0.30、核心圈一律 0（P0646） */
      nonLeader: { post: 0.30, circle: 0.00 },
      /* pv 进入 6.9 概率式：乘性偏置，双向有界 0.80~1.20；pv=0.5 时恰为 1.00（P0653） */
      bias: { c: 0.80, d: 0.40, range: [0.80, 1.20] },
      /* 五路分界（T39 之后 8x3 表，P0659/P0660）：以 pv₀＝变动前岗位 pv 为基准 */
      thresholds: {
        promote: '职级升一级 且 pv ≥ pv₀',
        reuse: 0.20,      /* 平级重用：职级不变 且 pv ≥ pv₀ + 0.20 */
        rotate: 0.15,     /* 交流轮岗：|pv − pv₀| ≤ 0.15 */
        stay: '职级不变 且 pv 不变',
        marginal: -0.20,  /* 边缘化平调：职级不变 且 pv ≤ pv₀ − 0.20 */
        demote: -0.15     /* 高职冷岗（明升暗降）：职级升一级 但 pv ≤ pv₀ − 0.15 */
      },
      /* pv 边界与反向修正（6.10.6） */
      mods: {
        difficultyComp: { T3: 1.30, T1: 1.00 },  /* 政绩加成，不进 pv */
        coldPostRevive: { threshold: 0.20, slotsFrom: 8, slotsTo: 10 } /* 二线部门任满一届且绩效合格 */
      },
      /* T39 pv 验算锚点（因子原值 + 目标 pv；自检按未取整值复算后 half-up 到两位） */
      anchors: [
        { name: '部委内设科室正职',     lv: 0, level: 1.00, core: 0.45, post: 1.00, circle: 0.00, pv: 0.74 },
        { name: '县核心局正职',         lv: 3, level: 0.45, core: 1.00, post: 1.00, circle: 0.00, pv: 0.71 },
        { name: '县二线局分管副职',     lv: 2, level: 0.45, core: 0.20, post: 0.55, circle: 0.00, pv: 0.36 },
        { name: '县委办分管副职',       lv: 2, level: 0.45, core: 1.00, post: 0.55, circle: 0.00, pv: 0.60 },
        { name: '常务副县长（兼常委）', lv: 4, level: 0.45, core: 1.00, post: 0.80, circle: 1.00, pv: 0.76 },
        { name: '市二线局普通副职',     lv: 4, level: 0.65, core: 0.20, post: 0.30, circle: 0.00, pv: 0.36 },
        { name: '省厅办公室·主任科员',  lv: 1, level: 0.85, core: 1.00, post: 0.30, circle: 0.00, pv: 0.67 },
        { name: '县局·主任科员',        lv: 1, level: 0.45, core: 0.45, post: 0.30, circle: 0.00, pv: 0.37 }
      ],
      anchorNote: '改权重或改档位取值后须重算此表（P0649）；表中四列为乘积、保留三位，pv 四舍五入两位 half-up'
    },

    /* ---- ⑨ 五路去向岗位数（6.5、6.10 P0661；「晋升闲职」＝临近退休或健康甚差） ----
     * 2026-12-08 统一：此前本表仍是规格原值（晋升 6／重用 4／轮岗 1），与 move.slots
     * 和运行时（offers.CAP）的现行值不一致。现行值以 move.slots 为准，本表与其相同。 */
    outcomes: { promote: 8, promoteIdle: 2, reuse: 6, rotate: 4, demote: 1 },

    /* signal 相对含量阈值（审计 P2 重用通胀）：目标含量相对来源座位
     * 含量差达到 reuseDelta 才标重用，科员/主任科员恒不标重用。 */
    signal: { reuseDelta: 0.08, rotateReuseDelta: 0.12, trainFloor: -0.18 }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.score = function () {
    var U = ST.cfg.util, e = [], i, j, v, r, s, pv, got;
    var C = ST.cfg.score;
    var COLS = ['perf', 'pol', 'net', 'sub', 'rep', 'clean'];
    var vacancies = C.seniorVacancies;
    if (!Number.isInteger(vacancies.firstMonth) || !Number.isInteger(vacancies.lastMonth) ||
        vacancies.firstMonth < 1 || vacancies.lastMonth > 12 || vacancies.firstMonth > vacancies.lastMonth)
      e.push('高层补缺核验月份无效');
    if (!isFinite(vacancies.openingStep) || vacancies.openingStep < 0 ||
        !isFinite(vacancies.openingCap) || vacancies.openingCap <= 0 || vacancies.openingCap > 1)
      e.push('高层累进供给参数无效');
    [8, 9, 10, 11].forEach(function (lv) {
      var tier = vacancies.tiers[lv];
      if (!tier || !isFinite(tier.opening) || tier.opening < 0 || tier.opening > vacancies.openingCap ||
          vacancies.applicantsPerSeat <= 1 || !Number.isFinite(vacancies.applicantsPerSeat))
        e.push('高层职级 ' + lv + ' 供给参数无效');
      var rows = (vacancies.benchmarks || {})[lv], ids = {};
      if (!Array.isArray(rows) || !rows.length) { e.push('高层职级 ' + lv + ' 缺少履历基准'); return; }
      rows.forEach(function (row) {
        if (!row.id || ids[row.id] || ['bachelor', 'master', 'doctor'].indexOf(row.education) < 0 ||
            !['pol', 'perf', 'net', 'sub', 'rep', 'risk'].every(function (key) {
              return Number.isFinite(row[key]) && row[key] >= 0 && (key === 'pol' || row[key] <= 100);
            }) || !Array.isArray(row.history) || row.history.length !== 3 ||
            !row.history.every(function (score) { return Number.isFinite(score) && score >= 0 && score <= 100; }) ||
            !C.norm.f7_clean.tiers.hasOwnProperty(row.punish)) e.push('高层职级 ' + lv + ' 履历基准无效');
        ids[row.id] = true;
      });
    });

    /* ---- 权重 12 行 × 每行六项合计 1.00 ---- */
    e = e.concat(U.len(C.weights, 12, 'T36 权重表'));
    for (i = 0; i < C.weights.length; i++) {
      r = C.weights[i];
      if (r.from !== i) e.push('T36 第 ' + (i + 1) + ' 行 from 应为 ' + i + '，实为 ' + r.from);
      if (r.to !== i + 1) e.push('T36 第 ' + (i + 1) + ' 行 to 应为 ' + (i + 1) + '，实为 ' + r.to);
      if (!r.label) e.push('T36 第 ' + (i + 1) + ' 行缺少 label');
      s = [];
      for (j = 0; j < COLS.length; j++) {
        v = r.w ? r.w[COLS[j]] : undefined;
        if (typeof v !== 'number' || !isFinite(v)) e.push('T36 第 ' + (i + 1) + ' 行 ' + COLS[j] + ' 不是有效数字');
        else if (v < 0) e.push('T36 第 ' + (i + 1) + ' 行 ' + COLS[j] + ' 为负');
        s.push(v);
      }
      e = e.concat(U.sum(s, 1.00, 1e-9, 'T36 第 ' + (i + 1) + ' 行（' + r.label + '）六项合计'));
      if ('health' in r.w) e.push('晋升权重不应包含健康');
    }

    /* ---- 趋势（P0626/P0627，2026-11-08 按级别重排后重写） ---- */
    for (i = 1; i < C.weights.length; i++) {
      /* 绩效随职级单调不增：基层看办事能力，高层不再数你办了几件杂事 */
      if (C.weights[i].w.perf > C.weights[i - 1].w.perf + 1e-12) {
        e.push('绩效列应随职级单调不增，第 ' + (i + 1) + ' 行反而升高');
      }
      /* 处分/风险项随职级单调不减：位子越高，这一项越重 */
      if (C.weights[i].w.clean < C.weights[i - 1].w.clean - 1e-12) {
        e.push('风险（处分折减）列应随职级单调不减，第 ' + (i + 1) + ' 行反而降低');
      }
    }
    /* 基层人缘（用户 2026-11-08）：「低级别应是 人脉/僚属/绩效 重头，
     * 毕竟等级限制，也无法有太大的事」。所以前四行的 人脉+僚属 合计
     * 不得低于 0.24 —— 否则基层就只剩「绩效」一条独木桥，
     * 圆融路线会在第一级就被判死（改前的实际故障）。 */
    for (i = 0; i < 4; i++) {
      var ns = C.weights[i].w.net + C.weights[i].w.sub;
      if (!(ns >= 0.24 - 1e-9)) {
        e.push('T36 第 ' + (i + 1) + ' 行人脉+僚属合计 ' + ns.toFixed(2) +
          '，基层不应低于 0.24（等级限制下，人缘与带队伍是主要考察项）');
      }
    }
    if (!(C.weights[0].w.perf >= 0.35)) {
      e.push('T36 首行绩效权重不应低于 0.35 —— 绩效是办事能力，基层占大头');
    }
    if (!(C.weights[0].w.pol <= 0.10 + 1e-9)) {
      e.push('T36 首行政绩权重不应高于 0.10 —— 科员本就没有拿得出手的政绩');
    }
    /* 政绩列：单峰，峰在中层（第 4~8 行），末行收敛到 0.26。
     * 2026-11-08 重排后峰值由「副科→正科 0.44」移到「正处→副厅 0.34」——
     * 基层的政绩权重必须让位给人缘，政绩真正开始说话是到中层以后。 */
    var peak = 0;
    for (i = 1; i < C.weights.length; i++) {
      if (C.weights[i].w.pol > C.weights[peak].w.pol) peak = i;
    }
    if (!(peak >= 3 && peak <= 7)) {
      e.push('政绩列峰值应落在中层（第 4~8 行），实为第 ' + (peak + 1) + ' 行');
    }
    if (!(C.weights[peak].w.pol >= 0.30)) {
      e.push('政绩峰值应不低于 0.30 —— 中层以后政绩是主项');
    }
    for (i = peak + 1; i < C.weights.length; i++) {
      if (!(C.weights[i].w.pol <= C.weights[peak].w.pol + 1e-12)) {
        e.push('政绩列第 ' + (i + 1) + ' 行不应超过峰值（达峰后应回落）');
      }
    }
    /* 末两行单调不增，收敛到 0.26 */
    for (i = C.weights.length - 2; i < C.weights.length; i++) {
      if (!(C.weights[i].w.pol <= C.weights[i - 1].w.pol + 1e-12)) {
        e.push('政绩列末段应单调不增（正省→副国 0.28、副国→正国 0.26）');
      }
    }
    if (Math.abs(C.weights[C.weights.length - 1].w.pol - 0.26 / 0.97) > 1e-9) {
      e.push('政绩列末行应保留剔除健康前的相对权重');
    }

    /* ---- Bz 六档齐全且递增 ---- */
    e = e.concat(U.len(C.bz, 6, 'Bz 六档'));
    for (i = 0; i < C.bz.length; i++) {
      if (typeof C.bz[i].bz !== 'number') e.push('Bz 第 ' + (i + 1) + ' 档不是数字');
      if (i > 0 && !(C.bz[i].bz > C.bz[i - 1].bz)) e.push('Bz 应逐档递增，第 ' + (i + 1) + ' 档不大于上一档');
      if (!C.bz[i].band) e.push('Bz 第 ' + (i + 1) + ' 档缺少职级段名');
    }
    /* P0619 允许按模拟整体调 Bz，只约束「六档齐全、逐档递增、首档不低于 25（第8步新核心量级）」，
     * 具体数值由跑批确定（当前 150/500/660/720/800/900，见旁注）。 */
    if (C.bz[0].bz < 80) e.push('Bz 首档不应小于 80（36线复审量级下限）');
    if (C.bz[5].bz > 760) e.push('Bz 末档不应超过 760（2026-12-20 分期核验后终身政绩中位约530）');

    /* ---- 时效折权四段覆盖到 999 且系数递减 ---- */
    e = e.concat(U.len(C.decay, 4, '政绩时效折权'));
    if (C.decay.length === 4) {
      if (C.decay[3].maxYears !== 999) e.push('时效折权末段应覆盖到 999 年');
      if (C.decay[0].coef !== 1.00) e.push('时效折权首段系数应为 1.00');
      for (i = 1; i < 4; i++) {
        if (!(C.decay[i].coef <= C.decay[i - 1].coef)) e.push('时效折权系数应逐段不递增（2026-12-09 起允许全免平值）');
        if (!(C.decay[i].maxYears > C.decay[i - 1].maxYears)) e.push('时效折权年段应递增');
      }
    }

    /* ---- 六项归一化口径齐全 ---- */
    var ids = ['f1_perf', 'f2_pol', 'f3_net', 'f4_sub', 'f5_rep', 'f7_clean'];
    for (i = 0; i < ids.length; i++) {
      r = C.norm && C.norm[ids[i]];
      if (!r) { e.push('缺少归一化项 ' + ids[i]); continue; }
      if (['div', 'affine', 'tier'].indexOf(r.kind) < 0) e.push(ids[i] + ' 的 kind 非法：' + r.kind);
    }
    if (C.norm.f2_pol.by !== 'Bz') e.push('f₂ 应以 Bz(职级) 为分母（P0618）');
    if (C.norm.f3_net.minus !== 20 || C.norm.f3_net.div !== 80) e.push('f₃ 应为 (人脉−20)/80（P0620）');
    var tiers = C.norm.f7_clean.tiers || {};
    if (tiers.clean !== 1.00 || tiers.warn !== 0.92 || tiers.demerit !== 0.80 || tiers.major !== 0.62) {
      e.push('f₇ 处分折减应为 1.00/0.92/0.80/0.62（P0620）');
    }
    if (C.riskCoef !== 0.3) e.push('审查风险系数应为 0.3（P0620）');
    if (C.riskInS !== false) e.push('审查风险不应单独进 S（P0622）');

    /* ---- 4.1 绩效参数（用户口径 m01617：档位分平均；2026-11-08 各档上抬） ---- */
    var TS = C.perf.tierScore || {};
    if (TS.poor !== 0 || TS.pass !== 6 || TS.good !== 8 || TS.great !== 10) {
      e.push('绩效档位分应为 不合格0/合格6/良好8/优秀10（m01617 口径 + 2026-11-08 校准）');
    }
    /* 关键：合格档必须 ≥6，否则「每件都办妥」的年度绩效只有 50 分，
     * 落在 fail/pass 线上，会被 4.4 判成不合格 —— 那是记账错，不是设计。 */
    if (!(TS.pass * C.perf.scale >= 60)) {
      e.push('合格档年度绩效不应低于 60 —— 每件都办妥就该是合格，不该是不合格');
    }
    if (!(TS.poor < TS.pass && TS.pass < TS.good && TS.good < TS.great)) {
      e.push('绩效档位分应严格递增');
    }
    if (C.perf.scale !== 10) e.push('绩效应把平均档位分 ×10 换算到 0~100（m01617）');
    if (typeof C.perf.emptyScore !== 'number' || C.perf.emptyScore < 0 || C.perf.emptyScore > 100) {
      e.push('绩效 emptyScore 应为 0~100');
    }
    if (!C.perf.bands || C.perf.bands.fail[0] !== 0 || C.perf.bands.excellent[1] !== 100) {
      e.push('绩效四档应覆盖 0~100（4.2）');
    }

    /* ---- base 12 行齐全，base ∈ (0,1)，结果模式与 T37 末段一致 ---- */
    e = e.concat(U.len(C.base, 12, '晋升 base 表'));
    /* M0 1c：minYears 直接取设定真源 ranks.minYearsChain（单一真源，不在此重复硬编码） */
    var MINY = (ST.cfg.ranks && ST.cfg.ranks.minYearsChain) || [2, 2, 1, 2, 3, 3, 5, 3, 5, 3, 5, 5];
    for (i = 0; i < C.base.length; i++) {
      r = C.base[i];
      if (r.from !== i || r.to !== i + 1) e.push('base 第 ' + (i + 1) + ' 行 from/to 不连续');
      if (typeof r.base !== 'number' || !(r.base > 0 && r.base < 1)) {
        e.push('base 第 ' + (i + 1) + ' 行 base=' + r.base + ' 不在 (0,1)');
      }
      if (['upOrNot', 'threeTracks', 'fiveWays'].indexOf(r.mode) < 0) e.push('base 第 ' + (i + 1) + ' 行结果模式非法');
      if (typeof r.step !== 'number' || !(r.step > 0)) e.push('base 第 ' + (i + 1) + ' 行缺少有效停留步长');
      if (typeof r.cap !== 'number' || !(r.cap > 0)) e.push('base 第 ' + (i + 1) + ' 行缺少停留上限');
      if (!(r.cap >= r.step)) e.push('base 第 ' + (i + 1) + ' 行停留上限应不小于步长');
      if (r.minYears !== MINY[i]) e.push('base 第 ' + (i + 1) + ' 行最低年限应为 ' + MINY[i] + '（引 3.2）');
    }
    if (C.base[0].mode !== 'upOrNot') e.push('科员→四级主任科员应为「升／不升」（P0630）');
    /* M0 1c：三轨段扩为 1→2（四主→二主）、2→3（二主→副科）、3→4（副科→正科）三段 */
    if (C.base[1].mode !== 'threeTracks' || C.base[2].mode !== 'threeTracks' || C.base[3].mode !== 'threeTracks') {
      e.push('四主→二主、二主→副科、副科→正科应为三轨（P0631）');
    }
    for (i = 4; i < C.base.length; i++) if (C.base[i].mode !== 'fiveWays') e.push('正科及以上第 ' + (i + 1) + ' 行应为五路（P0632）');

    /* ---- 公式常数与 6.9 / 6.10 正文一致 ---- */
    if (C.formula.g.a !== 0.55 || C.formula.g.b !== 1.15) e.push('g(S) 应为 0.55 + 1.15×S（P0623）');
    if (C.formula.pv.c !== 0.80 || C.formula.pv.d !== 0.40) e.push('pv 偏置应为 0.80 + 0.40×pv（P0652）');
    if (C.formula.cap.inner !== 0.85 || C.formula.cap.outer !== 0.95) e.push('封顶应为内 0.85 / 外 0.95（P0623/P0652）');
    if (C.formula.grassroots.gCoef !== 0.85) e.push('基层门槛折扣应为 0.85（P0664）');

    /* ---- 竞争系数（规格外参数量，见 formula.competition 注释） ---- */
    var cp = C.formula.competition;
    if (!cp || !cp.curve || cp.curve.length !== 12) e.push('竞争系数 curve 应为 12 段（对应 12 次晋升）');
    else {
      for (i = 1; i < cp.curve.length; i++) {
        if (cp.curve[i] > cp.curve[i - 1]) { e.push('竞争系数 curve 必须随职级不增（第' + (i + 1) + '段反弹）'); break; }
      }
      if (cp.curve[0] <= 0 || cp.curve[cp.curve.length - 1] <= 0) e.push('竞争系数 curve 必须全为正');
    }
    if (!(cp && cp.k0 > 0 && cp.k0 <= 1)) e.push('竞争系数 k0 应在 (0,1]');
    if (cp && !(cp.contrast >= 0 && cp.contrast <= 4)) e.push('竞争系数 contrast 应在 [0,4]');

    /* ---- pv 四因子权重合计 1.00 ---- */
    e = e.concat(U.sum([C.pv.w.level, C.pv.w.core, C.pv.w.post, C.pv.w.circle], 1.00, 1e-9, 'pv 四因子权重'));
    if (C.pv.round !== 'half-up2') e.push('pv 取整口径应为 half-up 保留两位（P0645）');
    var pm = [['level', 5], ['core', 4], ['post', 4], ['circle', 4]];
    for (i = 0; i < pm.length; i++) {
      var n = Object.keys(C.pv[pm[i][0]] || {}).length;
      if (n !== pm[i][1]) e.push('pv.' + pm[i][0] + ' 档位数为 ' + n + '，应为 ' + pm[i][1]);
    }

    /* ---- T39 锚点复算：以未取整的因子原值代入 6.10.1，四舍五入两位须等于锚点 pv ---- */
    function halfUp2(x) { return Math.round(x * 100 + 1e-9) / 100; }
    if (!C.pv.anchors || !C.pv.anchors.length) e.push('缺少 T39 pv 验算锚点');
    for (i = 0; C.pv.anchors && i < C.pv.anchors.length; i++) {
      r = C.pv.anchors[i];
      pv = C.pv.w.level * r.level + C.pv.w.core * r.core + C.pv.w.post * r.post + C.pv.w.circle * r.circle;
      pv = Math.max(0, Math.min(1, pv));
      got = halfUp2(pv);
      if (Math.abs(got - r.pv) > 1e-9) {
        e.push('T39 锚点「' + r.name + '」复算 pv=' + got.toFixed(2) + '，表列 ' + r.pv);
      }
      if (typeof r.lv !== 'number' || r.lv < 0 || r.lv > ((ST.cfg.ranks && ST.cfg.ranks.count || 14) - 1)) e.push('T39 锚点「' + r.name + '」职级非法');
    }

    /* ---- 五路去向岗位数（6.5）：与 move.slots 保持一致 ---- */
    var oc = C.outcomes || {};
    if (oc.promote !== 8 || oc.promoteIdle !== 2 || oc.reuse !== 6 || oc.rotate !== 4 || oc.demote !== 1) {
      e.push('五路去向岗位数应为 晋升8/晋升闲职2/重用6/轮岗4/降级1（与 move.slots 一致）');
    }

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
