/* ============================================================================
 * L1-model / state.js —— 运行状态（RunState）与基础属性操作
 * ----------------------------------------------------------------------------
 * 分层约定：本层不碰 DOM、不做随机、不读配置数值以外的常量。
 * 状态设计见 DEV-PLAN §5.1。M0 只落最小可跑的一版，后续里程碑在此加字段。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var M = ST.model = ST.model || {};

  /* 属性键（与 3.1 人物设定一致；政绩 pol 与绩效不同，绩效不在这里） */
  M.ATTRS = [
    { key: 'pol',    name: '政绩', unit: '', min: 0, max: 99999 },
    { key: 'rep',    name: '口碑', unit: '', min: 0, max: 100 },
    { key: 'sub',    name: '僚属', unit: '', min: 0, max: 100 },
    { key: 'net',    name: '人脉', unit: '', min: 0, max: 100 },
    /* 廉政风险（2026-11-08 补，口径按用户定稿：累积型、越大越危险）。
     * 设定里一直有这一项、此前没实现。它和口碑/僚属/人脉不同：那三项会向 50 回归，
     * 风险只往上堆 —— 糊弄、涉腐、饭局都在加，只有「较真把事摆到桌面」能往下压。
     * 数值高 → 审查风险抬升 → 立案定档上浮；数值低不代表清白，只代表还没被记上。 */
    { key: 'risk',   name: '风险', unit: '', min: 0, max: 100 },
    { key: 'health', name: '健康', unit: '', min: 0, max: 100 }
  ];

  M.PANEL_KEYS = ['gdp', 'fin', 'env', 'debt'];

  /* 新开一局（seed 为 32 位无符号整数） */
  M.create = function (seed, opt) {
    opt = opt || {};
    var s = {
      v: 'm0.1',
      seed: seed >>> 0,
      createdAt: Date.now(),

      /* 随机序号：任何需要落盘的 id 都从这里取，保证读档后继续唯一 */
      seq: 0,

      /* 时间：s.date.y 是**局内年序号**（1 = 入职第 1 年），不是公历年。
       * 真实年月由 L0-config/calendar.js 翻译显示；RNG 子流键、股价月序、
       * 项目 id、链路月差全靠这条序号轴，改成公历年会让同 seed 结果漂移。
       * baseYear 落进存档：老档没有该字段 → calendar.baseOf 回落 2026。 */
      date: { y: 1, m: 1 },
      baseYear: opt.baseYear ||
        ((ST.cfg && ST.cfg.calendar && ST.cfg.calendar.BASE_YEAR) || 2026),
      /* 学历与出身（DESIGN-PERSON，M0 批次1b）。起始年龄按学历绑定；老档无此字段时
       * education 回落 bachelor、origin 回落 null（＝无出身、走默认基线，无护栏）。 */
      education: opt.education || 'bachelor',   /* bachelor / master / doctor */
      origin: opt.origin || null,                /* ruralScholar/countyOfficial/veteran/merchant/null */
      age: opt.age || ((ST.cfg && ST.cfg.ranks && ST.cfg.ranks.educationStartAge &&
        ST.cfg.ranks.educationStartAge[opt.education || 'bachelor']) || 22),

      /* 职级（索引见 L0-config/ranks.js）与岗位 */
      lv: opt.lv || 0,
      post: opt.post || {
        deptKey: 'gov',
        deptName: '县人民政府办公室',
        title: '科员',
        place: '岳湾省·随云县',
        band: 'county',
        kind: 'staff',   /* 岗位类型：staff/clerk/deputy/exec/chief/chair —— 定角色位 */
        core: 0.70,      /* 部门核心度：核心1.00/重要0.70/一般0.45/二线0.20 */
        circle: 0.00     /* 核心圈：非领导职务不入 */
      },

      /* 六项属性。初始口径（用户数值校准）：健康 90 / 僚属 60 / 人脉 20——
       * 科员起步没什么门路（netVerdict 20 与 30 同档，但过会概率更低），
       * 门路要靠经营攒出来。 */
      attrs: { pol: 0, rep: 60, sub: 60, net: 20, risk: 12, health: 90 },

      /* 9 格政府面板：由 engine.initPanels 按层级填初值 */
      panels: {},

      /* 本年绩效 */
      perf: { year: 0, score: 60, band: 'pass' },   /* 上一年度绩效（4.1） */
      perfLog: [],       /* 历年考核沉淀：{ year, score, band }（年底结算时追加） */
      postHis: [],      /* 岗位履历（P0664 基层任职门槛用）：{ y, lv, band, kind, title, chief } */
      /* 履职档案（M1-1）：ledger=账本层（效果分账/衰减/来龙去脉，s.attrs 仍是唯一
       * 读点）；career=履历层（任职区间，从 postHis + 当前岗生成，不记事件流水）。
       * annual=年度节点层（M1-4：考核定级/上级考核，实际发生才记、无定期会议）。
       * 开局即有空结构，老档由 save.prepare 补齐；账本/节点随结算追加。 */
      record: { ledger: [], career: [], annual: [] },
      lvYears: 0,        /* 本级已任职年数（卡 3.2 最低年限） */
      postYears: 0,      /* 同一岗位连续任职年数（6.2 任期届满用） */
      stayFix: 0,        /* 停留修正累加值（6.9） */
      acc: null,         /* 本年度绩效累加器，见 L2-services/perf.js */

      /* 政绩台账：{ year, amount, note }，M1 接入时效折权 */
      polLedger: [],
      /* 项目链队列，M2 接入 */
      chains: [],
      /* 处分记录、任免文书 */
      punish: [],
      docs: [],

      /* 本月事件（6 选 3）：{ y, m, items:[模板id], done:[{id,opt,tier,text}] } */
      monthEvents: null,
      /* 审查风险 0~100（6.9 旁注：不进 S，只折减廉洁项） */
      reviewRisk: 0,
      evSkip: {},
      projects: [],          /* 3.5.17 项目链（只存结构，链节点事件现算重建） */

      stats: { months: 0, eventsDone: 0, promote: 0 },
      /* M1 #6：投放节奏四层月度分布（可观测层，不改抽卡；详见 L0 rhythm.js） */
      rhythmLog: [],
      asset: {
        income: 0,            /* 累计合法收入（元） */
        illegal: 0,            /* 非法所得（元） */
        laundered: 0,          /* 已洗白、未申报（元） */
        spent: 0,              /* 累计生活支出（元） */
        providentFund: 0,      /* 公积金账户（元） */
        annuity: 0,            /* 年金账户（元）；与公积金合称「福利金」展示 */
        favors: 0,             /* 欠下的人情（笔） */
        favorY: 0,             /* 最近一次「递话」的年份 */
        line: 0                /* 上年度财产来源线（元） */
      },
      house: null,
      car: null,
      loans: [],               /* 未还清的贷款 */
      stocks: {},
      offY: 0,
      assetLog: [],            /* 资产往来流水 */
      over: null
    };

    /* 学历定级（DESIGN-PERSON 2026-12-06）：本科 lv0 / 硕士 lv1 / 博士 lv2。
     * 老档无 education 或显式传 lv 时不覆盖。定级与出身起始一并落地（见 engine.newRun）。 */
    if (opt.education && opt.lv == null && ST.cfg && ST.cfg.ranks && ST.cfg.ranks.educationStartLv) {
      var slv = ST.cfg.ranks.educationStartLv[opt.education];
      if (typeof slv === 'number') s.lv = slv;
    }
    /* 出身起始由 applyOriginStart 统一应用——M.create 里调一次（兼容直调），
     * engine.newRun 在 entry.roll 之后、随机赋值之后再调一次（真实入口，见 bug 挂账）。 */
    M.applyOriginStart(s);
    return s;
  };

  /* 出身起始覆盖（DESIGN-PERSON「起始更优」）：把四类 start 写到默认/随机基线之上。
   * 干部子弟 net45 仅县/乡镇 band 生效（countyOnly）；risk 不在表里（统一基线 12）。
   * 幂等：可重复调用（M.create 与 newRun 各一次），同一 band 下结果一致。 */
  M.applyOriginStart = function (s) {
    if (!s || !s.attrs || !s.origin || !ST.cfg || !ST.cfg.settle) return;
    var O = ST.cfg.settle.origins && ST.cfg.settle.origins[s.origin];
    if (!O || !O.start) return;
    var band = (s.post && s.post.band) || 'county';
    var localBand = (band === 'town' || band === 'county');
    Object.keys(O.start).forEach(function (k) {
      if (O.countyOnly && k === 'net' && !localBand) return;  /* 干部子弟门路仅县/乡镇 */
      s.attrs[k] = O.start[k];
    });
  };

  /* 出身情境锚点（运行期，apply.delta 与 engine 月度回归共用）。
   * 2026-12-06 从"不可突破下限"改为"情境锚点、可击穿"：
   *   · 一般长板向 anchor 托底（回归侵蚀时长板托得住，但重大事件仍可先降后被托）；
   *   · 干部子弟 bandFade：升离县/乡镇后 net 锚点降到普通基线（家里的势带不走）；
   *   · 商人 loyalty：sub 走双向夹取——上限随 risk 高于基线逐点下滑、下限降到 subFloor，
   *     所以 risk 一升 sub 会真的往下掉（"买来的忠诚会散"），risk 回落也不会自动涨回，须重新挣。
   * 无出身/无配置时 no-op，老档行为不变。单一真源，L2/L3 共用。 */
  M.clampToOrigin = function (s) {
    if (!s || !s.attrs || !s.origin || !ST.cfg || !ST.cfg.settle) return;
    var O = ST.cfg.settle.origins && ST.cfg.settle.origins[s.origin];
    if (!O) return;
    var band = (s.post && s.post.band) || 'county';
    var localBand = (band === 'town' || band === 'county');
    var anchor = {};
    Object.keys(O.anchor || {}).forEach(function (k) { anchor[k] = O.anchor[k]; });
    /* 干部子弟离县：net 锚点衰减到普通基线（家里的势带不走） */
    if (O.bandFade && O.bandFade.whenNotLocal && !localBand && typeof O.bandFade.net === 'number') {
      anchor.net = O.bandFade.net;
    }
    /* 商人 loyalty：sub 双向夹取——上限随 risk 下滑、下限为 subFloor（无永久托底） */
    var L = O.hooks && O.hooks.loyalty;
    if (L && typeof s.attrs.risk === 'number' && typeof anchor.sub === 'number') {
      var excess = Math.max(0, s.attrs.risk - (L.riskBase || 12));
      var ceiling = Math.max(L.subFloor || 0, (O.start && O.start.sub || anchor.sub) - excess * (L.anchorDropPerRisk || 0));
      s.attrs.sub = Math.max(L.subFloor || 0, Math.min(ceiling, s.attrs.sub));
      delete anchor.sub;  /* sub 已按双向夹取处理，不再走下面的托底 */
    }
    Object.keys(anchor).forEach(function (k) {
      if (typeof s.attrs[k] !== 'number') return;
      s.attrs[k] = Math.max(anchor[k], s.attrs[k]);
    });
  };

  /* 出身矛盾钩子：在属性增量落值前，按出身修改 d 的增益方向/幅度（DESIGN-PERSON 2026-12-06）。
   * 输入 d（本次 Δ）、opt（含可选 source/style/tier），输出改动后的 d（原地改）。
   * 无出身/无匹配钩子时 no-op。这是"核心矛盾有机制出口"的落点——
   *   · 做题家 seniorNetGain：升到高层后，上级交办/重点事项的 net 正增益打折（基层信任带不进高层）；
   *   · 军人 styleGain：圆融(style=round)选项的 sub 正增益减半、耿直(style=forthright)的 rep 正增益加倍。
   * style 与 source 由调用方（UI/跑批）在 opt 里传入；未传则对应钩子不触发，行为不变。 */
  M.originGain = function (s, d, opt) {
    if (!s || !s.attrs || !s.origin || !d || !ST.cfg || !ST.cfg.settle) return d;
    var O = ST.cfg.settle.origins && ST.cfg.settle.origins[s.origin];
    if (!O || !O.hooks) return d;
    opt = opt || {};
    var H = O.hooks;
    /* 做题家：高层平台 + 上级来源 → net 正增益打折 */
    if (H.seniorNetGain && opt.source) {
      var BAND_ORDER = { town: 0, county: 1, city: 2, province: 3, central: 4 };
      var cur = BAND_ORDER[(s.post && s.post.band) || 'county'] || 0;
      var cut = H.seniorNetGain.sources[opt.source];
      if (cut != null && cur >= (H.seniorNetGain.fromBandOrder || 2) &&
          typeof d.net === 'number' && d.net > 0) d.net = d.net * cut;
    }
    /* 军人：按选项风格改增益方向 */
    if (H.styleGain && opt.style) {
      var SG = H.styleGain[opt.style];
      if (SG) {
        Object.keys(SG).forEach(function (k) {
          if (typeof d[k] === 'number' && d[k] > 0) d[k] = d[k] * SG[k];
        });
      }
    }
    return d;
  };

  /* 从选项文本识别风格（DESIGN-PERSON 军人钩子）：只匹配配置里的明确词，
   * 匹配不到返回 null（no-op，不误伤）。优先级 forthright > round（耿直更稀有、更特征）。 */
  M.styleOf = function (text) {
    if (!text || !ST.cfg || !ST.cfg.effect) return null;
    var W = ST.cfg.effect.styleWords;
    if (!W) return null;
    var str = String(text);
    var check = function (list) {
      for (var i = 0; i < list.length; i++) if (str.indexOf(list[i]) >= 0) return true;
      return false;
    };
    if (check(W.forthright || [])) return 'forthright';
    if (check(W.round || [])) return 'round';
    return null;
  };

  /* 取下一个 id（形如 'e12'） */
  M.uid = function (s, prefix) {
    s.seq = (s.seq || 0) + 1;
    return (prefix || 'u') + s.seq;
  };

  /* 属性增减：内部保证不越界、不越上限（单次硬上限由 settle 服务负责夹取） */
  M.addAttr = function (s, key, delta) {
    var def = null, i, v;
    for (i = 0; i < M.ATTRS.length; i++) if (M.ATTRS[i].key === key) { def = M.ATTRS[i]; break; }
    if (!def) return 0;
    v = (s.attrs[key] || 0) + delta;
    if (v < def.min) v = def.min;
    if (v > def.max) v = def.max;
    s.attrs[key] = v;
    return v;
  };

  /* 政绩入账（永久累积，不清零；折权在评分时算，不在入账时算） */
  M.addPol = function (s, amount, note) {
    if (!amount) return;
    s.polLedger.push({ y: s.date.y, m: s.date.m, amount: amount, note: note || '' });
    M.addAttr(s, 'pol', amount);
  };

  /* 当前政绩台账总额（未折权） */
  M.polTotal = function (s) {
    var t = 0, i;
    for (i = 0; i < s.polLedger.length; i++) t += s.polLedger[i].amount;
    return t;
  };

  /* 游戏内「已过月数」——用于任期/阶段计算。
   * 与 calendar.monthIndexSeq 同源；也是 calendar.audit 的 I1 不变量
   * （s.stats.months 必须与它逐月相等），任期的锚点是这条轴上的月序。 */
  M.monthsInGame = function (s) {
    var C = ST.cfg && ST.cfg.calendar;
    if (C && C.monthIndexSeq) return C.monthIndexSeq(s.date.y, s.date.m, C.baseOf(s));
    return (s.date.y - 1) * 12 + (s.date.m - 1);
  };

  /* 当前年份的下一个月（不修改状态） */
  M.nextDate = function (s) {
    var m = s.date.m + 1, y = s.date.y;
    if (m > 12) { m = 1; y++; }
    return { y: y, m: m };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
