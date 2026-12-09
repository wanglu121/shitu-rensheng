/* ============================================================================
 * L0-config / settle.js —— 事件结算四档基线向量、属性变动硬上限、保护线
 * _src:
 *   · 3.5.2 事件结算与数值化模板（P0191，T10「S=1.0 基准区间」）
 *   · 3.5.4【属性变动幅度·硬性上限】（P0211）——单次上限、保护线
 *   · 3.4.5 事件类型→面板Δ（P0171，T4）——四面板Δ方向
 *   · 3.1.2 人脉口径（P0071，优秀档 +3~5）——补充 net 量级
 * ----------------------------------------------------------------------------
 * 口径说明：
 *   · attrDelta 各字段为 T10 区间取中点（S=1.0）；实际结算再乘事件大小 S
 *     与部门核心度档（核心1.00/重要0.70/一般0.45/二线0.20，见 3.5.14 P0484）。
 *   · health 是「耗损量」，正数＝扣健康（3.1.1：健康只减不增）。
 *   · risk / pub 的量纲：T10 只给方向（风险↑↓、舆情↑↓、可升级），不给数值；
 *     本文件以「审查风险增量（百分点）／舆情压力增量（0–100 指数）」给出基准量级，
 *     正数＝恶化、负数＝改善，量级参照 P0215 示例（非法所得+80万、审查风险+25%）。
 *   · net（人脉）不在 3.5.2 结算向量内，按 3.1.2「优秀 +3~5、灰色捷径 +6~8」口径补量级。
 *   · 资产/非法所得：3.4 与 3.5.2 均无「档位表」（只给方向与示例金额），金额走
 *     3.5.13（四）涉案金额档（见 econ.js bribeByRank）；故本文件不设 assetRate。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* 四档键序（与 3.5.2 的「差 / 合格 / 良好 / 优秀」一致） */
  var TIERS = ['poor', 'pass', 'good', 'great'];
  var NAME = { poor: '差', pass: '合格', good: '良好', great: '优秀' };

  /* 四档向量（S=1.0）。2026-11-08 重做：原表四档全部单调向好，great 每一项都是正数，
   * 等于「闭眼选第一个」——玩家不必读选项文本，也就没有取舍（用户反馈「6 选 3 体验很差」）。
   * 现按「怎么办」重新定义，四档互斥：
   *
   *   great 较真办实  → 口碑涨，但得罪僚属与同僚（sub/net 为负）、最耗健康
   *   good  务实办成  → 各项小幅正向，无功无过，中庸
   *   pass  按惯例办  → 谁都不得罪（sub/net 最高），口碑几乎不涨，最省力
   *   poor  糊弄过去  → 省力、不得罪人，但口碑崩，且留下恶化隐患（走已有 derive 机制）
   *
   * 量级说明：现行口径「8 选 4」，一局最多约 1824 件（38 年 × 12 月 × 4 件自选，另加必办与链节点）。
   * 单次属性增量压在 ±2 以内（rep/sub/net 边际递减 + attrCap 兜底），
   * 配合 engine.nextMonth 的 2%/月 向 60 回归（E.NEUTRAL_ATTR），形成稳定画像而非撞天花板。
   * 设计意图（非精确稳态）：
   *   · great 较真：政绩/口碑大涨，但僚属/人脉微负（取舍落在关系上，不落在健康上）；
   *   · pass 圆融：谁都不得罪，僚属/人脉最高，口碑几乎不涨；
   *   · good 务实：各项小幅正向，无功无过；
   *   · poor 糊弄：口碑崩、风险堆，僚属人脉不变。
   * 健康是月度预算：单件耗 0.5~1.6，免费运动 +3 基本持平，干事的人不必月月花钱保健康。
   * 三条路都拿不到满分，混合着走才凑得齐晋升分（score.js T36 权重）。 */
  var ATTR = {
    /* review ＝「审查风险」的即时增量：只有越权（overreach）与涉腐（corrupt）才给。
     * 办砸是「没干好」，不是「违纪线索」；原来 pass/good 各 +3/+2，一年 36 件就是
     * +100，任何人都会被「自己正常干活」推进审查，于是随机乱选的人活不过 7 年。
     * 这一项和下面的属性 risk 不是一回事：它是「这一件事当场留没留下线索」，
     * risk 是「这个人身上积了多少账」。
     *
     * risk ＝「廉政风险」，0~100，**数值越大风险越高**（用户 2026-11-08 口径：
     * 做成累积型，增加比减少好算）。它是慢变量：
     *   · 较真（great）→ 把事摆到桌面、不留私人余地，风险略降；
     *   · 糊弄（poor）→ 签字放行、熟人默契，风险持续往上堆；
     *   · 人脉越广 → 每月被「场合」推着往上走（见 engine 的 riskDrift）。
     * 它和 rep 不是一回事：一个「人缘极好、口碑平平」的圆融型干部，
     * 恰恰是风险慢慢堆起来的那一类。 */
    /* 健康耗损（2026-11-12 最新重标定，覆盖 2026-11-09/11 旧口径）：
     * 用户最新口径：「健康一个月就能扣 15/16，不管的话一年多人就挂了，不合理，
     * 一年衰减 20 就很多了。」旧口径把「三件合计 15~18/月」当合理，与最新口径冲突，
     * 故整体下调：单件耗损 ≈ 圆融 0.8 / 务实 1.0 / 较真 1.6（旧值 2.6/5.0/5.7 的约 1/3）。
     * 新口径下一个干事的人每月办 4 件、以务实/较真为主，自然耗约 4~6 点，
     * 免费运动 +3 基本能持平；想更稳就偶发修养(+8)/疗养(+20)，不必月月花钱保健康。
     * 较真的取舍成本主要在时间与健康耗损（四档最高 1.6）；僚属/人脉不再倒扣
     * （2026-11-16 用户裁定：干实事不做全面负值）。 */
    poor:  { pol: -2.0, rep: -3.0, sub: 0,    net: 0,    risk: 0.90,  health: 0.5, review: 0,  pub: 8 },
    pass:  { pol: 1.0,  rep: 0.2,  sub: 1.5,  net: 1.2,  risk: 0.10,  health: 0.8, review: 0,  pub: 0 },
    good:  { pol: 9.0,  rep: 0.8,  sub: 1.0,  net: 1.0,  risk: -0.15, health: 1.0, review: 0,  pub: 0 },
    /* 2026-11-16 用户裁定：干实事（great）不做全面负值——僚属微正（严管公正、
     * 下属跟着长脸）、人脉持平；防「盲目累加」由边际递减(1-cur/100)、月度回归、
     * 事件四档各 25% 与审查风险共同承担，不靠给 great 倒扣。较真的身体代价
     * 仍保留在 health（四档最高耗损 1.6），跨线协作摩擦见 effect.js SRC.cross。
     * 2026-11-18：great.sub 0.3→0.6——较真办事的僚属正向流此前被 coreCoef 与
     * 边际递减双重压缩后几乎不可感（+0.05/件），叠加搁置代价后玩家实测「僚属
     * 大概率降低」；微调后「严管公正、下属长脸」的口径才立得住。 */
    great: { pol: 10,   rep: 6.0,  sub: 0.6,  net: 0,    risk: -0.50, health: 1.6, review: -1, pub: -4 }
  };

  /* 四档对四面板的默认Δ。3.4.5 的方向按事件类型给定（招商/救助/环保/债务…各异），
   * 档位本身不决定方向；本表只给「通用基准强度」，实际取 3.4.5 方向 × 本强度 × S。
   * 正数＝该指标上升；env 上升为改善、debt 上升为恶化。 */
  /* ⚠ 相对量纲（2026-11-01 修正）：原来这里是「亿元」绝对值，但同一个 +4 对
   *   一个县（GDP 300 亿）和对一个省（GDP 5 万亿）是一样的，跑 13 年能把县财政
   *   收入从 21 亿推到 747 亿。现改为：
   *     · gdp / fin / debt —— 单位是「千分比（‰）× 当前值」，即 dv = 当前值 × v/1000
   *     · env —— 单位是「指数点」，绝对值（环境指数 0~100，本来就是对数式的刻度）
   *   校准依据见下方 2026-11-08 二次校准（旧值已不足以让面板产生可见变化）。 */
  /* 2026-11-08 二次校准：原值（全程优秀 gdp ≈ 2.2 倍/38 年）在实机上几乎看不到变化，
   * 面板沦为看板。现按「一条线办得实，三十年约翻三倍」重标：
   *   great 的 gdp 0.6‰→2.1‰，再乘条线取向（0.1~1.8）与事件规模，
   *   36 件/年 → 3%~8%/年，三十年 2.5~9 倍，与一个县的真实轨迹同量级。 */
  var PANEL = {
    /* env 是 0~100 的指数，量级要小得多：全程优秀也只涨十来点，全程敷衍才掉十几点 */
    poor:  { gdp: -2.10, fin: -2.80, env: -0.050, debt: 1.40 },  // 差档：经济负增长、财政缩水、债务抬高
    pass:  { gdp:  0.35, fin:  0.18, env:  0.000, debt: 0.08 },
    good:  { gdp:  1.20, fin:  1.05, env:  0.010, debt: 0.12 },
    /* great 的 debt 不再是 0：办得实也得上项目、也得举债，只是举得比办砸的少。
     * 这一格是「发展与债务」取舍的落点 —— 城建/交通（×1.5/×1.8）比农水（×0.5）贵得多。 */
    great: { gdp:  2.10, fin:  1.90, env:  0.020, debt: 0.20 }
  };
  /* 各字段的量纲（applyDelta 按这个分流） */
  var PANEL_UNIT = { gdp: 'permille', fin: 'permille', env: 'point', debt: 'permille' };

  ST.cfg.settle = {
    _src: '3.5.2/T10；3.5.4【属性变动幅度·硬性上限】P0211；3.4.5/T4；3.1.2 P0071',

    tiers: TIERS,
    tierName: NAME,

    /* 四档基线向量（S=1.0；键：政绩/口碑/僚属/人脉/健康耗损/审查风险/舆情） */
    attrDelta: ATTR,

    /* 四档对四面板（GDP/财政/环境/债务）的默认Δ */
    panelDelta: PANEL,
    panelUnit: PANEL_UNIT,

    /* ---- 决定类型 → 绩效分与政绩（2026-12-08 用户裁定）----
     * 选项改写为四种决定后，绩效与政绩按「决定」给，档位只管属性与面板。
     *   accomplish  办成：依法依规把事办成 —— 绩效 10 分；政绩按规模与重要度给少量
     *   tradeoff    取舍：折中推进 —— 绩效 8 分；政绩约为办成的六成
     *   procedural  程序：上报、上会、暂缓、依规不予受理 —— 一般事务绩效 6 分、
     *               重点事项 4 分（不担当）；不产生政绩
     *   improper    不当：徇私、放水、违规推进 —— 绩效 2 分；默认不产生政绩；
     *               选项另标 advance（违规推进让事项快速落地）时，短期政绩高于合规办成，
     *               风险与审查风险照旧由档位与标记结算
     * 未声明 decide 的选项按档位对应默认决定类型：优秀→办成、良好→取舍、合格→程序、差→不当。
     * 政绩 = 系数 × 规模² ×（1 + priBonus × 重要度），只给推进了事项的决定。系数取得很小，
     * 是为了保住「政绩主要来自项目链」这道晋升主闸门（用户裁定日常事务只给少量政绩）。 */
    decisions: {
      accomplish:  { name: '办成', perf: 10, polCoef: 0.08 },
      tradeoff:    { name: '取舍', perf: 8,  polCoef: 0.05 },
      procedural:  { name: '程序', perf: 6,  perfKey: 4, polCoef: 0 },
      improper:    { name: '不当', perf: 2,  polCoef: 0, advancePolCoef: 0.10 },
      priBonus: 0.5,          /* 重要度每级对政绩的加成比例（重要度 0 常规 / 1 重点 / 2 头等）*/
      keyPriority: 2          /* 重要度不低于此值即重点事项：程序性决定按 perfKey 记绩效 */
    },

    /* 3.5.4【属性变动幅度·硬性上限】P0211：单次变动上限（special＝特殊情形） */
    attrCap: {
      /* 健康单次上限 12（2026-11-09）：3.5.4 原文的「≤3」是按「一件小事 −1~3」
       * 的旧量级写的；用户把口径改成「一月三件共 15~18」后，单件必然到 5~9，
       * 上限随之抬到 12（重特大事故 14），否则四档会被削平成一模一样。 */
      health: 12,       // ①健康耗损单次 ≤12（重特大事故等特殊 ≤14）
      healthSpecial: 14,
      rep: 5,           // ②口碑单次 ±5（特殊 ±8）
      repSpecial: 8,
      sub: 5,           // ③僚属单次 ±5（特殊 ±8）
      subSpecial: 8,
      net: 3,           // ④人脉单次 ±3（特殊 ±5）
      netSpecial: 5,
      /* 廉政风险单次上限 12：日常四档的增量只有 ±1 量级（×k 后更小），这个上限只是兜底；
       * 真正的用途是「涉腐档要能一次跳出看得见的幅度」（effect.risk.corruptHit = +12）。
       * 若按 5 设，收一次钱只涨 3 点，风险就永远不会因为「伸手」而真正恶化。 */
      risk: 12,
      pol: null,        // ⑥政绩不受此项约束（null＝不限制）
      asset: null,      // ⑤资产按 S 与实际金额结算，不设等额上限
      review: null,     // ⑤审查风险同上
      pub: null         // ⑤舆情同上
    },

    /* ⑦保护线：任何单次结算后 健康≥10、口碑/僚属/人脉≥5、任一属性≤100 */
    guard: { healthMin: 10, attrMin: 5, attrMax: 100 },

    /* ⑧出身（DESIGN-PERSON「入职身份」，2026-11-27 定四类，2026-12-06 重设计）。
     * 出身＝这台机器怎么对待你，不只给数值：起始覆盖 + 情境锚点 + 矛盾机制钩子。
     * 2026-12-06 三处改造：①四类 risk 统一基线 12（原 10/15 差异会被月度漂移抹平，是装饰；
     * 取消军人 risk 上限 70 的虚假承诺）——差异改由围猎/审查事件权重体现；
     * ②下限改"情境锚点、可击穿"——商人 sub 随 risk 下滑、无永久托底，"买来的忠诚会散"；
     * ③四条核心矛盾各挂一个机制出口（hooks），设定层定方向、数值在此标定。
     * 字段：start=起始覆盖 / anchor=回归锚点 / countyOnly=net45 仅限县乡 /
     *       bandFade=离县后锚点衰减目标 / hooks=矛盾→玩法出口参数。 */
    origins: {
      ruralScholar: {
        name: '农村做题家',
        start: { rep: 70, net: 15 },
        anchor: { rep: 65, net: 10 },
        countyOnly: false,
        hooks: {
          /* 矛盾"功被记在领导头上"：拟升到市及以上(toBand 序≥2)时，
           * 上级交办/重点事项(bureau/key)的 net 增益打折——基层信任带不进高层。 */
          seniorNetGain: { fromBandOrder: 2, sources: { bureau: 0.7, key: 0.7 } }
        }
      },
      countyOfficial: {
        name: '县城干部子弟',
        start: { net: 45, sub: 65 },
        anchor: { net: 35, sub: 55 },
        countyOnly: true,   /* net45 起始仅县/乡镇 band */
        /* 矛盾"面子给的是他家不是他"：升离县/乡镇后 net 锚点衰减到 20（重新挣），
         * 且起始的 net45 不回溯——把"家里的势"与"他自己的底子"分开。 */
        bandFade: { whenNotLocal: true, net: 20 },
        hooks: {}
      },
      veteran: {
        name: '退伍军人',
        start: { health: 100, rep: 65 },
        anchor: { health: 65, rep: 55 },
        countyOnly: false,
        hooks: {
          /* 矛盾"太直走不远"：圆融类选项(round)的 sub 收益减半、耿直(forthright)的 rep 收益加倍。
           * 让"要不要拧着性子"成为玩家选择，不是系统替他决定。 */
          styleGain: { round: { sub: 0.5 }, forthright: { rep: 2.0 } }
        }
      },
      merchant: {
        name: '城市商人子弟',
        start: { sub: 70, net: 30 },
        anchor: { sub: 60, net: 25 },
        countyOnly: false,
        hooks: {
          /* 矛盾"买来的忠诚"：sub 锚点随 risk 动态下滑——risk 每高于基线 12 一点，
           * sub 锚点降 anchorDropPerRisk 点，最低降到 subFloor；无永久托底。
           * 钱出问题(risk↑)→下属真的散了，不是数值警告。 */
          loyalty: { riskBase: 12, anchorDropPerRisk: 0.6, subFloor: 20 }
        }
      }
    }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.settle = function () {
    var U = ST.cfg.util, e = [], S = ST.cfg.settle, i, k, t, cap = S.attrCap;
    var ATTR_FIELDS = ['pol', 'rep', 'sub', 'net', 'risk', 'health', 'review', 'pub'];
    var PANEL_FIELDS = ['gdp', 'fin', 'env', 'debt'];

    e = e.concat(U.len(S.tiers, 4, '四档列表'));

    /* 决定类型表（2026-12-08）：四种决定齐全，绩效分在 0~10，政绩系数不为负 */
    var DC = S.decisions, DK = ['accomplish', 'tradeoff', 'procedural', 'improper'];
    for (i = 0; i < DK.length; i++) {
      var dc = DC && DC[DK[i]];
      if (!dc || !dc.name) { e.push('decisions.' + DK[i] + ' 缺少配置或名称'); continue; }
      if (!(dc.perf >= 0 && dc.perf <= 10)) e.push('decisions.' + DK[i] + '.perf 应在 0~10');
      if (dc.perfKey != null && !(dc.perfKey >= 0 && dc.perfKey <= dc.perf)) e.push('decisions.' + DK[i] + '.perfKey 应在 0~perf 之间');
      if (!(dc.polCoef >= 0)) e.push('decisions.' + DK[i] + '.polCoef 不应为负');
    }
    if (DC && DC.improper && DC.accomplish &&
        !(DC.improper.advancePolCoef > DC.accomplish.polCoef && DC.improper.advancePolCoef > 0)) {
      e.push('违规推进的短期政绩应高于合规办成（improper.advancePolCoef > accomplish.polCoef）');
    }
    if (DC && DC.accomplish && DC.tradeoff && !(DC.tradeoff.polCoef < DC.accomplish.polCoef)) {
      e.push('取舍的政绩应低于办成（tradeoff.polCoef < accomplish.polCoef）');
    }
    if (S.tiers.join(',') !== 'poor,pass,good,great') {
      e.push('四档顺序应为 poor,pass,good,great，实为 ' + S.tiers.join(','));
    }

    for (i = 0; i < TIERS.length; i++) {
      t = TIERS[i];
      if (!S.tierName[t]) e.push('缺少档位中文名 ' + t);
      if (!S.attrDelta[t]) { e.push('缺少 attrDelta.' + t); continue; }
      for (k = 0; k < ATTR_FIELDS.length; k++) {
        e = e.concat(U.num(S.attrDelta[t], ATTR_FIELDS[k], undefined, undefined,
          'attrDelta.' + t + '.' + ATTR_FIELDS[k]));
      }
      if (!S.panelDelta[t]) { e.push('缺少 panelDelta.' + t); continue; }
      for (k = 0; k < PANEL_FIELDS.length; k++) {
        e = e.concat(U.num(S.panelDelta[t], PANEL_FIELDS[k], undefined, undefined,
          'panelDelta.' + t + '.' + PANEL_FIELDS[k]));
      }
    }

    /* 健康耗损只增不减：四档 health 必须 ≥0 */
    for (i = 0; i < TIERS.length; i++) {
      var h = S.attrDelta[TIERS[i]] && S.attrDelta[TIERS[i]].health;
      if (typeof h === 'number' && h < 0) e.push('attrDelta.' + TIERS[i] + '.health 为负，健康耗损不得为负');
    }
    /* 耗损应随「投入程度」递增：敷衍最省力，较真最累（2026-11-08 改；
     * 原断言是「差档耗损最高」，那是把办砸等同于最辛苦，与体感相反） */
    if (S.attrDelta.great.health <= S.attrDelta.pass.health) {
      e.push('优秀档健康耗损应高于合格档 —— 较真比敷衍累，否则「办得实」没有任何体力代价');
    }

    /* 取舍必须存在（2026-11-08 定，2026-11-16 用户裁定修订）：优秀档不能样样
     * 第一，否则玩家闭眼选 A。但「取舍」不等于给干实事全面倒扣——great 的
     * 僚属/人脉不做负值（较真的人靠政绩、民望、低风险取胜），取舍改由三处承担：
     * ① health 耗损四档最高（较真最累）；② own 线保留一点下属摩擦（effect.js
     * SRC.own.great.sub=-0.3）；③ cross 线保留协作方微词（SRC.cross.great.net=-0.2）。
     * pass（圆融）仍必须比 great 更讨僚属喜欢——这是「选择有代价」的新锚点。 */
    if (!(S.attrDelta.great.sub >= 0)) {
      e.push('attrDelta.great.sub 应非负 —— 干实事不做僚属倒扣（2026-11-16 用户裁定）');
    }
    if (!(S.attrDelta.great.net >= 0)) {
      e.push('attrDelta.great.net 应非负 —— 干实事不做同僚倒扣（2026-11-16 用户裁定）');
    }
    if (!(S.attrDelta.pass.sub > S.attrDelta.great.sub)) {
      e.push('attrDelta.pass.sub 应高于 great.sub —— 圆融比较真更讨僚属喜欢');
    }

    /* 风险必须与「较真程度」反向（2026-11-08 用户定稿：风险做成累积型，越大越危险）：
     * 越糊弄风险越高，越较真风险越低。这条同时保护两件事：
     * ① 风险不是摆设，② 圆融路线有隐性代价 ——
     * 否则「人缘最好 + 风险不涨」会变成无脑最优。 */
    var CL = ['poor', 'pass', 'good', 'great'];
    for (i = 1; i < CL.length; i++) {
      if (!(S.attrDelta[CL[i]].risk <= S.attrDelta[CL[i - 1]].risk)) {
        e.push('attrDelta.risk 未按 差≥合格≥良好≥优秀 递减 —— 风险是累积型，越糊弄越高');
        break;
      }
    }
    if (!(S.attrDelta.poor.risk > 0)) {
      e.push('attrDelta.poor.risk 应为正 —— 糊弄必须堆高廉政风险');
    }
    if (!(S.attrDelta.great.risk < 0)) {
      e.push('attrDelta.great.risk 应为负 —— 较真把事摆到桌面，风险应当回落');
    }

    /* 政绩随档位递增（差 ≤ 合格 ≤ 良好 ≤ 优秀） */
    if (!(S.attrDelta.poor.pol <= S.attrDelta.pass.pol &&
          S.attrDelta.pass.pol <= S.attrDelta.good.pol &&
          S.attrDelta.good.pol <= S.attrDelta.great.pol)) {
      e.push('attrDelta 政绩未按 差≤合格≤良好≤优秀 递增');
    }

    /* 3.5.4 硬性上限逐项核对（健康一项 2026-11-09 按月度预算口径改为 12/14） */
    if (cap.health !== 12) e.push('attrCap.health 应为 12，实为 ' + cap.health);
    if (cap.healthSpecial !== 14) e.push('attrCap.healthSpecial 应为 14，实为 ' + cap.healthSpecial);
    if (cap.rep !== 5) e.push('attrCap.rep 应为 5，实为 ' + cap.rep);
    if (cap.repSpecial !== 8) e.push('attrCap.repSpecial 应为 8，实为 ' + cap.repSpecial);
    if (cap.sub !== 5) e.push('attrCap.sub 应为 5，实为 ' + cap.sub);
    if (cap.subSpecial !== 8) e.push('attrCap.subSpecial 应为 8，实为 ' + cap.subSpecial);
    if (cap.net !== 3) e.push('attrCap.net 应为 3，实为 ' + cap.net);
    if (cap.netSpecial !== 5) e.push('attrCap.netSpecial 应为 5，实为 ' + cap.netSpecial);
    if (cap.pol !== null) e.push('attrCap.pol 应为 null（政绩不受单次上限约束）');
    if (cap.asset !== null || cap.review !== null || cap.pub !== null) {
      e.push('资产/审查风险/舆情不应设等额上限（应为 null）');
    }
    if (cap.healthSpecial < cap.health) e.push('健康特殊上限应不低于常规上限');
    if (cap.repSpecial < cap.rep) e.push('口碑特殊上限应不低于常规上限');
    if (cap.subSpecial < cap.sub) e.push('僚属特殊上限应不低于常规上限');
    if (cap.netSpecial < cap.net) e.push('人脉特殊上限应不低于常规上限');

    /* 保护线：min < max 且非负 */
    var g = S.guard;
    if (!(typeof g.healthMin === 'number' && g.healthMin >= 0)) e.push('guard.healthMin 非法');
    if (!(typeof g.attrMin === 'number' && g.attrMin >= 0)) e.push('guard.attrMin 非法');
    if (!(typeof g.attrMax === 'number' && g.attrMax > 0)) e.push('guard.attrMax 非法');
    if (!(g.healthMin < g.attrMax)) e.push('guard.healthMin 应小于 attrMax');
    if (!(g.attrMin < g.attrMax)) e.push('guard.attrMin 应小于 attrMax');

    /* 出身表完整性（DESIGN-PERSON 四类，2026-12-06 重设计：anchor + hooks） */
    var O = S.origins || {};
    ['ruralScholar', 'countyOfficial', 'veteran', 'merchant'].forEach(function (key) {
      var o = O[key];
      if (!o) { e.push('origins 缺少 ' + key); return; }
      if (!o.name) e.push('origins.' + key + ' 缺 name');
      if (!o.start || !o.anchor) e.push('origins.' + key + ' 缺 start/anchor');
      ['start', 'anchor'].forEach(function (side) {
        Object.keys(o[side] || {}).forEach(function (a) {
          if (!(o[side][a] >= 0 && o[side][a] <= 100)) e.push('origins.' + key + '.' + side + '.' + a + ' 越界');
        });
      });
      /* risk 不得出现在 start/anchor（四类统一基线 12，差异交给事件权重） */
      if ((o.start && o.start.risk != null) || (o.anchor && o.anchor.risk != null)) {
        e.push('origins.' + key + ' 不应再设 risk 起始/锚点（统一基线12）');
      }
    });
    /* 关键数值锚点（防误改） */
    if (O.ruralScholar && O.ruralScholar.start.rep !== 70) e.push('农村做题家 rep 起始应为 70');
    if (O.countyOfficial && O.countyOfficial.start.net !== 45) e.push('县城干部子弟 net 起始应为 45');
    if (O.merchant && O.merchant.start.sub !== 70) e.push('城市商人子弟 sub 起始应为 70');
    if (O.merchant && (!O.merchant.hooks || !O.merchant.hooks.loyalty)) e.push('城市商人子弟缺 loyalty 钩子（买来的忠诚要会散）');
    if (O.veteran && O.veteran.max && O.veteran.max.risk != null) e.push('退伍军人 risk 上限已取消（2026-12-06），不应残留');

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
