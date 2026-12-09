/* ============================================================================
 * L0-config / move.js —— 调动三时限、五路结果、去向岗位数、三轨口径
 * ----------------------------------------------------------------------------
 * _src:
 *   · 6.1 调动的条件（P0593–P0596，4x3 表）
 *   · 6.2 调动的节点与时限（P0597–P0600，4x4 表）
 *   · 6.3 调动的方式（P0601–P0602，6x4 表）
 *   · 6.4 调动的来源（P0603–P0604）
 *   · 6.5 去向与任命（P0605–P0606，6x4 表）
 *   · 6.9 五路结果（P0616、P0630–P0632）、T37 末段「结果模式」列
 *   · 6.2 旁注【任期届满强制调动的口径·勿读成「每五年一换」】（P0600）
 *   · 6.8 本章可编辑数值参数（P0613）
 *   · 3.2 层级年限链（引 ranks.minYearsChain，本文件不复制）
 * ----------------------------------------------------------------------------
 * ⚠ 口径提醒（与需求模板的差异，如实记录）：
 *   ① 6.3「调动方式共五类」＝ 撤职／开除、降级、平级轮岗、平级重用、晋升（P0602 表），
 *      其中撤职／开除不入调动序列而直接出局；本文件 outcomes 采用 6.9 的五路结果
 *      （晋升/平级重用/交流轮岗/原地不动/边缘化平调），两者不是同一组五个。
 *   ② slots 是 6.5「推荐岗位数」（含降级1，不含原地不动/边缘化），outcomes 是 6.9
 *      的结果分布（含原地/边缘化，不含降级）——两套口径并存，切勿混用。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.move = {
    _src: '6.1–6.5（P0593–P0606）／6.9 五路（P0616、P0630–P0632）／T37 末段结果模式／6.2 P0600 旁注／6.8 P0613',

    /* ---- 三时限（6.2 P0598） ---- */
    /* 层级年限：在当前层级累计任职年数，卡晋升；数值引自 3.2，不在本章另设 */
    levelYearsFrom: 'ranks',
    levelYearsRef: 'ranks.minYearsChain',
    /* 岗位年限：在当前岗位连续任职年数；满 1 年是**所有调动的硬闸**——
     * 自主申请与上级考察都要过（2026-11-17 用户订正：上级发起只是不受自主
     * 申请结果影响，照样要筛选考察，半年一调无法积累政绩）。 */
    postMinYears: 1,
    /* 任期届满：同一领导岗位连续任职满一届 → 强制平级调动；地方领导 5 年、部门（条条）3 年 */
    tenure: {
      localYears: 5,
      deptYears: 3,
      basis: '同一领导岗位连续任职',
      nonLeadExempt: true,     /* 非领导职务（科员、主任科员）不参与届满强制轮换（P0599 三） */
      levelYearsKept: true,    /* 届满平调不改变职级，层级年限照算不归零（P0600） */
      rigid: true,             /* 刚性触发，不因本人不愿而免除（P0599 二） */
      selfApplyExempt: true,   /* 届满是组织发起、不受「本人是否申请」限制；
                                * 届满者同岗已任 3~5 年，必然满足岗位满 1 年硬闸 */
      note: '「届满」是同一岗位连续任职年限，不是日历换届周期；期间未晋升、未重用才触发（P0600）'
    },

    /* ---- 三类触发情形（6.1 4x3 表） ---- */
    triggers: [
      { id: 'punishDemote', name: '处分降级', direction: 'down', by: '记大过及以上（除惩罚措施外予以降级）', ref: '5.1/5.4' },
      { id: 'perfDemote',   name: '绩效不达标降级', direction: 'down', by: '领导职务当年绩效不合格且属能力问题', ref: '4.4' },
      { id: 'perfAppoint',  name: '绩效达标任用', direction: 'flatOrUp', by: '达到考核要求并满足相应年限', ref: '3.2/6.2' }
    ],

    /* ---- 五路结果分布（6.9 P0616/P0632） ---- */
    /* ---- 落点判定规则（平级四路怎么分） ----
     * 用户口径（m01677）：「选项本身带来的口碑/健康/僚属增加不反映在绩效，反映在调动时的加权；
     * 选择不同等级的选项影响的是绩效」。
     * 所以：绩效只由档位分决定（4.1）；口碑/僚属/人脉/健康只在这里加权，决定平级时是
     * 被重用、轮岗、原地不动、还是被边缘化。*/
    outcomeRule: {
      sWeight: 0.60,       /* 晋升分 S 占权重（做事结果） */
      attrWeight: 0.40,    /* 属性加权占权重（做人结果） */
      attrWeights: { rep: 0.30, sub: 0.30, net: 0.25, health: 0.15 },
      reuseAt: 0.66,       /* ≥ 重用（平级到更重要岗位）；按 tune2 实测分布定：good q50 0.764 / avg 0.423 / lazy 0.028 */
      stayAt: 0.32,        /* ≥ 原地；< 边缘化（取在 avg q50 之上、mix q10 之下） */
      note: 'score = 0.60×S + 0.40×属性加权；任期届满优先强制轮岗；晋升成功优先于以上全部'
    },
    outcomes: ['promote', 'reuse', 'rotate', 'stay', 'marginal'],
    outcomeName: {
      promote: '晋升',
      reuse: '平级重用',
      rotate: '交流轮岗',
      stay: '原地不动',
      marginal: '边缘化平调'
    },
    /* ---- 6.5 推荐岗位数（P0605 表原值 晋升6/重用4/轮岗1；
    *   用户 2026-11-08 调整晋升 8/重用 6/轮岗 4，2026-11-09 补定闲职 2、
    *   降级 1 且**任何调动都玩家择岗**，降级不再是「系统默认分配」） ---- */
    slots: { promote: 8, promoteIdle: 2, reuse: 6, rotate: 4, demote: 1, senior: 4 },
    slotNote: '正常晋升 8 岗择一；临近退休或健康甚差 2 闲职；平级重用 6 核心岗；轮岗 4；降级 1 岗择 1（玩家择岗，不是默认分配）',

    /* ---- 结果模式分层（P0630–P0632） ---- */
    /* clerk＝科员→主任科员，仅升/不升；mid＝主任科员→副科、副科→正科，三轨；
     * senior＝正科及以上，五路。 */
    tiers: { clerk: 'twoResults', mid: 'threeTracks', senior: 'fiveWays' },
    /* 按 from 职级索引的结果模式（0..10；11 无下一级） */
    tierByFrom: [
      'twoResults',    /* 0 科员→主任科员 */
      'threeTracks',   /* 1 主任科员→副科 */
      'threeTracks',   /* 2 副科→正科 */
      'fiveWays',      /* 3 正科→副处 */
      'fiveWays',      /* 4 副处→正处 */
      'fiveWays',      /* 5 正处→副厅 */
      'fiveWays',      /* 6 副厅→正厅 */
      'fiveWays',      /* 7 正厅→副省 */
      'fiveWays',      /* 8 副省→正省 */
      'fiveWays',      /* 9 正省→副国 */
      'fiveWays'       /* 10 副国→正国 */
    ],
    resultModeName: {
      twoResults: '升／不升',
      threeTracks: '职级轨／实职轨／落点轨',
      fiveWays: '五路概率分布'
    },

    /* ---- 三轨的落地含义（2026-11-01 裁定；m16562 统一四口径） ----
     * 用户裁决（m16562）：「除了科员到主任科员这一步，后续全都是统一口径：
     * 平调（职位含量不发生变化）、重用（级别不变，含量增加）、升迁（级别升高）、降级（处分/绩效不达标）。」
     * 故 tiers.mid 的 threeTracks 只是结果模式名（升/平调/重用 三种判定路径），
     * 与 senior 的 fiveWays 统一走 decideMove→落点判定，不再有独立「实职轨/落点轨」分派。 */
    tracks: {
      upLevel:  { name: '职级轨', note: '只升职级、不换实职（如科员→主任科员（新人→有年限的老人））' },
      upPost:   { name: '实职轨', note: '升任实职（如主任科员→副科长）' },
      relocate: { name: '落点轨', note: '同层级换岗位或换科室（A 科→B 科），**非强制**，由玩家在结果里选或不选' },
      stay:     { name: '原地', note: '不动；概率未达时的默认结果' }
    },

    /* ---- 退居二线与临退休安置 ----
     * 用户 2026-11-09 定标（健康与履职的关系，原文口径）：
     *   「健康 60 以下就会认为无法履职。符合晋升条件的就晋升闲职等待退休
     *    （闲职 + 健康差，晋升可能就较低）；不符合晋升条件的，就让他在任期
     *    满的时候平调闲职等待退休。不会存在健康 20 以下还在干活。」
     * 2026-11-09 补充（用户二次澄清，**闲职不是终点站**）：
     *   「健康低于 60 只是一个当时的状态……但如果后续健康回升了，也确实符合
     *    晋升条件同样要允许，不能一入闲职部门就未来一眼看到头。闲职部门只是
     *    晋升概率低，不是没有。调动考察的时候，本身闲职概率就低、健康也不行，
     *    概率只会更低。」
     * 据此拆成四条：
     *   ① 健康 < unfitHealth(60) ＝ **当期状态**，认定无法履职，必须离开核心实职：
     *      a. 当年够格晋升（判定通过）→ 职级照升、落点闲职（明升暗降）；
     *      b. 不够格晋升 → 任期届满时平调闲职（职级不变）；任期内原地休养；
     *      c. 健康 < severeHealth(30) → 严重失能，立即退二线，不再等任期。
     *   ② 闲职务在岗 = **低概率状态**，不是终止状态：
     *      a. 健康仍 < 60 → 不列晋升考察、不参与重用/轮岗（身体不允许）；
     *      b. 健康回到 ≥60 → 重新可晋升（×idlePromoCoef）、可平级重用/轮岗
     *         （moveScore ×idleMoveCoef）。两笔折减与 health 的 f6 扣分叠加，
     *         即「闲职 + 健康差 → 概率只会更低」。
     *   ③ 临退休（距退休 ≤ nearRetireAgeGap 年）：晋升成功 → 2 闲职；
     *      未晋升 → 平调闲职。 */
    retirePlacing: {
      nearRetireAgeGap: 2,   /* 距退休 ≤2 年 且晋升成功 → 明升暗降（闲职 2 岗） */
      unfitHealth: 60,       /* 健康 < 60 ＝ 当期无法履职（用户 2026-11-09 定标） */
      severeHealth: 30,      /* 健康 < 30 ＝ 严重失能，立即转闲职、不等任期届满 */
      idlePromoCoef: 0.55,   /* 闲职在岗 → 晋升概率 ×0.55（健康达标后才解除考察冻结） */
      idleMoveCoef: 0.85,    /* 闲职在岗 → 平级重用/轮岗的综合分 ×0.85（调动概率本来就低） */
      nearRetireUnpromoted: true,  /* 临退休（距退休 ≤ nearRetireAgeGap 年）未晋升 → 平调闲职部门 */
      note: '健康 <60 为当期无法履职：升则落闲职、守满任期平调闲职；闲职是低概率状态，健康回升后可再晋升/可再调动'
    },

    /* ---- 非领导职务的调动口径（2026-11-01 裁定，补 6.2「非领导职务不参与轮换」）---- */
    nonLeader: {
      postKinds: ['staff', 'clerk'],
      participateRotate: false,   /* 不参与层级轮换（6.2 原文） */
      expireTimer: false,         /* 不计任期届满、不触发强制平调 */
      occupySlots: false,         /* 不占 6.5 的岗位数 */
      allowRelocate: true,        /* 但可顺位外调同部门其他科室（非强制） */
      note: '科员/主任科员不轮换、不计届満、不占岗位数；到年限只走 升／不升 或 平级外调（可选）'
    },

    /* ---- 上级发起考察窗口（2026-12-09 远端最新口径：逐月随机、年度最多两次）----
     * 1 月累计年限并重置年度考核次数；2~12 月按 monthlyChance 发起。
     * 只按公式出结果、不做考察过程：
     *   ① 层级年限 + 职位年限都满足 → 晋升考察（走 6.9 概率，优先于以下两条）
     *   ② 未届满时：职位年限满足（reusePostYears 满）、绩效良好及以上、调动综合分达到
     *      重用线（outcomeRule.reuseAt）→ 按 reuseChance × 超出重用线的比例掷骰，命中才平级重用
     *   ③ 到职位任期（postYears ≥ tenure）且绩效合格及以上 → 平级轮岗；
     *      到任期但绩效不合格 → 边缘化平调（承接原 decideMove 里「届满必居其一」的口径）
     * 都不满足则原地不动。非领导职务（lim=0）不参与 ②③。
     * 2026-12-08 订正②：旧写法「满 2 年且绩效良好即重用」是确定性的，绩效良好的干部
     * 每两年必被平调一次；现改为综合分达标后按概率重用，其余考察结论为原地不动。 */
    windows: {
      months: [1, 7],          /* 旧配置兼容，不再作为考察触发条件 */
      monthlyChance: 0.09,     /* 2~12 月各月发起概率 */
      reusePostYears: 2,       /* 「职位年限满足」用于平级重用：当前岗满 2 年 */
      reuseBand: 'good',       /* 重用绩效门槛：良好及以上 */
      reuseChance: 0.50,       /* 综合分满 1.0 时的单次重用概率；实际概率随超出重用线的比例线性递减 */
      rotateBand: 'pass',      /* 轮岗绩效门槛：合格及以上 */
      note: '逐月随机上级考察（1 月仅计年，2~12 月掷骰，年度最多两次）；平级重用须综合分达重用线后按概率命中'
    },

    /* ---- 股长任用（用户 m15059，2026-11-03 调整为 5 年）----
     * 主任科员年限久未晋升、绩效合格以上 → 本部门自行任命内设股长。
     * 股长只是「能带人」的内设岗位，不是副科级，职级仍是主任科员。 */
    guizhang: {
      lv: 1,                   /* 主任科员 */
      minLvYears: 5,           /* 层级年限卡到这个数才启动 */
      band: 'pass',            /* 绩效门槛：合格及以上 */
      note: '主任科员年限久未晋升 → 部门自任股长，能带人、职级不变（m15059）'
    },

    /* ---- 届满强制调动的执行口径（P0599/P0600） ---- */
    expire: {
      noDemote: true,          /* 一律平级转任同级其他岗位，不因届满自动降级 */
      resetPostYears: true,    /* 新岗位的岗位年限重新起算 */
      promoteFirst: true,      /* 届满同期已具备晋升条件者晋升优先于平调 */
      levelYearsKept: true     /* 层级年限照算不归零 */
    },

    /* ---- 自主申请的门槛（6.4 P0604） ---- */
    selfApply: {
      needLevelYears: true,     /* 层级年限满（引 3.2） */
      needPostYears: 1,         /* 当前岗满 1 年 */
      needNoFreeze: true,       /* 无未解除处分的冻结（5.3） */
      allowed: ['promote']      /* 仅晋升可自主申请；轮岗/重用/降级均上级发起 */
    },

    /* ---- 调动期间的时序提示（6.9 P0638） ---- */
    electionYearBoost: 1.5,

    /* ---- 降级口径（6.1 P0596、5.4） ---- */
    demote: {
      stepLevels: 1,            /* 按 3.2 职级链降一级 */
      resetNewLevelYears: true, /* 降级后新职级任职年限清零 */
      oldYearsOffset: false,    /* 原职级已任年限不折抵（5.3 二） */
      retireIntoNonLead: true   /* 改任低一级领导职务或转任非领导职务 */
    },

    /* ---- A4 冷岗翻身（P0666 / m16562④）----
     * 二线部门（core ≤ coreMax）任满一届（层级+职位年限均届满）且绩效合格以上者，
     * 晋升候选 6→8 岗；晋升未成时走轮岗向优先（重用/轮岗向 core 加权 1.2）。 */
    coldRevive: {
      enabled: true,
      coreMax: 0.20,            /* 二线部门（2.1 四档：二线 0.20） */
      slotsFrom: 8,             /* 正常晋升候选数 */
      slotsTo: 10,              /* 冷岗翻身候选数 */
      rotateCoreBias: 1.2,      /* 冷岗未晋升者，轮岗向候选 pv ×1.2（优先出二线） */
      note: 'm16562④/A4：冷岗翻身 8→10；score.js coldPostRevive 段为同义配置，以本段为准'
    }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.move = function () {
    var U = ST.cfg.util, e = [], i, k;
    var C = ST.cfg.move;

    /* 三时限 */
    if (C.tenure.localYears !== 5) e.push('地方领导任期届满应为 5 年（P0598）');
    if (C.tenure.deptYears !== 3) e.push('部门（条条）领导任期届满应为 3 年（P0598）');
    if (C.postMinYears !== 1) e.push('岗位年限门槛应为满 1 年（P0598）');
    if (C.levelYearsFrom !== 'ranks') e.push('层级年限应引自 ranks（6.8 P0613）');

    /* 五路结果 */
    e = e.concat(U.len(C.outcomes, 5, '五路结果'));
    var expect = ['promote', 'reuse', 'rotate', 'stay', 'marginal'];
    for (i = 0; i < expect.length; i++) {
      if (C.outcomes[i] !== expect[i]) e.push('五路结果第 ' + (i + 1) + ' 项应为 ' + expect[i]);
      if (!C.outcomeName[expect[i]]) e.push('缺少结果中文名 ' + expect[i]);
    }

    /* 落点规则自检 */
    var OR = C.outcomeRule;
    if (!OR) {
      e.push('缺少落点判定规则 outcomeRule');
    } else {
      if (Math.abs(OR.sWeight + OR.attrWeight - 1) > 1e-9) e.push('落点规则 sWeight + attrWeight 应等于 1');
      var AW = OR.attrWeights || {}, awSum = 0;
      ['rep', 'sub', 'net', 'health'].forEach(function (k) {
        if (typeof AW[k] !== 'number') e.push('落点规则缺少属性权重 ' + k); else awSum += AW[k];
      });
      if (Math.abs(awSum - 1) > 1e-9) e.push('落点规则四项属性权重合计应等于 1');
      if (!(OR.reuseAt > OR.stayAt)) e.push('落点规则 reuseAt 应大于 stayAt');
    }

    /* 6.5 推荐岗位数（用户 2026-11-08/09 两轮调整后的现行值） */
    if (C.slots.promote !== 8 || C.slots.promoteIdle !== 2 || C.slots.reuse !== 6 ||
        C.slots.rotate !== 4 || C.slots.demote !== 1) {
      e.push('推荐岗位数应为 晋升8/晋升闲职2/重用6/轮岗4/降级1（用户 2026-11-08/09 定规）');
    }

    /* 履职体检（用户 2026-11-09）：健康 <60 无法履职，<30 立即退二线 */
    if (C.retirePlacing && C.retirePlacing.unfitHealth != null) {
      var RPc = C.retirePlacing;
      if (!(RPc.unfitHealth > RPc.severeHealth)) e.push('severeHealth 应低于 unfitHealth（严重失能比无法履职更紧迫）');
      if (!(RPc.idlePromoCoef > 0 && RPc.idlePromoCoef < 1)) e.push('idlePromoCoef 应为 (0,1) 区间的晋升折减');
      if (!(RPc.idleMoveCoef > 0 && RPc.idleMoveCoef < 1)) e.push('idleMoveCoef 应为 (0,1) 区间的调动折减');
      if (RPc.weakHealth != null) e.push('weakHealth 已废弃：健康与履职口径统一为 unfitHealth（60）');
    }

    /* 结果模式分层：与 6.9 P0630–P0632 一致 */
    if (C.tiers.clerk !== 'twoResults') e.push('科员→主任科员应为升／不升（P0630）');
    if (C.tiers.mid !== 'threeTracks') e.push('主任科员→副科、副科→正科应为三轨（P0631）');
    if (C.tiers.senior !== 'fiveWays') e.push('正科及以上应为五路（P0632）');
    e = e.concat(U.len(C.tierByFrom, 11, '按 from 的结果模式表'));
    for (i = 0; i < C.tierByFrom.length; i++) {
      var want = i === 0 ? 'twoResults' : (i <= 2 ? 'threeTracks' : 'fiveWays');
      if (C.tierByFrom[i] !== want) e.push('from=' + i + ' 的结果模式应为 ' + want);
      if (!C.resultModeName[C.tierByFrom[i]]) e.push('缺少结果模式中文名 ' + C.tierByFrom[i]);
    }

    /* 届满口径 */
    if (C.expire.noDemote !== true) e.push('届满一律平级不降级（P0599 一）');
    if (C.expire.resetPostYears !== true) e.push('届满后岗位年限重新起算（P0600）');
    if (C.expire.promoteFirst !== true) e.push('届满同期晋升应优先于平调（P0600）');
    if (C.expire.levelYearsKept !== true) e.push('届满平调层级年限不归零（P0600）');
    if (C.tenure.nonLeadExempt !== true) e.push('非领导职务不参与届满强制轮换（P0599 三）');
    if (C.tenure.rigid !== true) e.push('届满强制调动为刚性触发（P0599 二）');

    /* 自主申请 */
    if (C.selfApply.needPostYears !== C.postMinYears) e.push('自主申请岗位年限与 postMinYears 不一致');
    if (!Array.isArray(C.selfApply.allowed) || C.selfApply.allowed.length !== 1 ||
        C.selfApply.allowed[0] !== 'promote') {
      e.push('仅晋升可自主申请（6.4 P0604）');
    }

    /* 降级口径 */
    if (C.demote.stepLevels !== 1) e.push('降级应降一级职级（P0596）');
    if (C.demote.resetNewLevelYears !== true) e.push('降级后新职级任职年限清零（P0596）');

    /* 考察窗口概率与旧配置兼容值 */
    if (!C.windows || !(C.windows.monthlyChance >= 0 && C.windows.monthlyChance <= 1)) e.push('考察发起概率 monthlyChance 应在 [0,1] 区间');
    var WM = C.windows && C.windows.months;
    if (!Array.isArray(WM) || !WM.length) {
      e.push('回退考察月份 months 应为非空数组');
    } else {
      for (i = 0; i < WM.length; i++) {
        if (!(WM[i] >= 1 && WM[i] <= 12 && WM[i] === Math.floor(WM[i]))) e.push('回退考察月份应为 1~12 的整数，实为 ' + WM[i]);
        if (i > 0 && !(WM[i] > WM[i - 1])) e.push('回退考察月份应严格递增且不重复');
      }
    }
    if (C.windows && !(C.windows.reuseChance > 0 && C.windows.reuseChance <= 1)) e.push('平级重用概率 reuseChance 应在 (0,1] 区间');
    if (C.windows && !(C.windows.reusePostYears >= 1)) e.push('重用的职位年限门槛应 ≥1');
    if (!C.guizhang || C.guizhang.lv !== 1 || !(C.guizhang.minLvYears >= 5)) e.push('股长任用配置缺失或门槛异常（m15059）');

    /* 触发情形 */
    e = e.concat(U.len(C.triggers, 3, '三类触发情形'));
    for (i = 0; i < C.triggers.length; i++) {
      if (!C.triggers[i].id || !C.triggers[i].name || !C.triggers[i].direction) {
        e.push('触发情形第 ' + (i + 1) + ' 项字段不全');
      }
    }

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
