/* ============================================================================
 * L0-config / perf.js —— 年度绩效：计分公式 / 默认权重与扣分定额 / 四档等级
 * _src: 4.1（表 7x3 计分 + 【默认权重与扣分定额·可编辑配置】P0551–P0554）
 *       × 4.2（表 5x3 绩效等级）
 * ----------------------------------------------------------------------------
 * 综合得分 = clamp(Base + P·wP + K·wK + L·wL + R − D, 0, 100)
 * 四档区间为左闭右开：不合格 [0,55)、合格 [55,70)、良好 [70,90)、优秀 [90,100]，
 * 满分 100 并入优秀。注意：任务书草拟的「良好 70–84.99 / 优秀 85–100」与原文
 * 4.2 表不符，此处以原文 70／90 分界为准。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.perf = {
    _src: '4.1 表(7x3) + 默认权重与扣分定额（P0551–P0554）/ 4.2 表(5x3)',

    /* ---- 4.1 计分项 ---- */
    formula: 'clamp(Base + P*wP + K*wK + L*wL + R - D, 0, 100)',
    base: 60,                    /* 履职基础分（默认，可编辑） */
    terms: [
      { key: 'P', name: '政绩加权', src: '当年累计政绩台账' },
      { key: 'K', name: '口碑偏移', src: '口碑相对基础值 70 的偏移' },
      { key: 'L', name: '僚属偏移', src: '僚属相对基础值 70 的偏移' },
      { key: 'R', name: '任职加权', src: '晋升／同级重用／兼任核心要务，规则见六章' },
      { key: 'D', name: '减分', src: '失误、舆情、处分、搁置恶化' }
    ],
    refBase: 70,                 /* K／L 的偏移基准值 */

    /* ---- 【默认权重与扣分定额·可编辑配置】（P0551–P0553）---- */
    weights: {
      wP: 0.10,                  /* 政绩：当年累计政绩 ÷ 10，封顶 40 分参与 */
      wK: 0.15,
      wL: 0.15
    },
    cap: {
      P_effectiveMax: 40         /* 政绩计入前先封顶 40 分 */
    },
    /* 任职加权 R：同年取最大值不叠加 */
    bonusR: {
      promote: 8,                /* 晋升 */
      reuse: 5,                  /* 同级重用 */
      concurrentCore: 3,         /* 兼任核心要务 */
      sameYearTakeMax: true
    },
    /* 减分定额 D */
    penaltyD: {
      majorFailure: 15,          /* 重大失误 */
      publicOpinion: 8,          /* 舆情 */
      massIncident: 15,          /* 群体性事件 */
      unresolvedDiscipline: { warn: 5, demerit: 10, major: 15 },  /* 未解除处分按档 */
      longShelfDeteriorate: 5    /* 事务长期搁置恶化，每触发一次衍生事件 */
    },

    /* ---- 4.2 绩效等级（左闭右开）---- */
    tiers: [
      { key: 'bad', name: '不合格', min: 0, max: 55, minInclusive: true, maxInclusive: false, payBonus: 0 },
      { key: 'pass', name: '合格', min: 55, max: 70, minInclusive: true, maxInclusive: false, payBonus: 0.05 },
      { key: 'good', name: '良好', min: 70, max: 90, minInclusive: true, maxInclusive: false, payBonus: 0.15 },
      { key: 'great', name: '优秀', min: 90, max: 100, minInclusive: true, maxInclusive: true, payBonus: 0.30 }
    ],
    /** 上一档不达标时的额外限制（4.2 优秀档硬门槛） */
    tierGates: {
      great: {
        noUnresolvedDiscipline: true,   /* 无未解除处分 */
        riskBelowThreshold: true,       /* 审查风险低于阈值 */
        noMajorFailure: true            /* 无重大差档失误 */
      }
    },
    /** 处分期内的封顶档（5.1：警告封顶良好、记过与记大过封顶合格） */
    disciplineCap: { warn: 'good', demerit: 'pass', major: 'pass' },

    /* 调平锚点（P0554）：正常履职的普通岗位，全年四档均衡应落「合格」 */
    anchor: { normalLow: 55, normalHigh: 70, expectTier: 'pass' }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.perf = function () {
    var U = ST.cfg.util, e = [], i;
    var P = ST.cfg.perf;

    /* 四档齐全 */
    e = e.concat(U.len(P.tiers, 4, '绩效等级'));
    var keys = ['bad', 'pass', 'good', 'great'];
    var names = ['不合格', '合格', '良好', '优秀'];
    var bonuses = [0, 0.05, 0.15, 0.30];
    for (i = 0; i < P.tiers.length; i++) {
      if (P.tiers[i].key !== keys[i]) e.push('第 ' + (i + 1) + ' 档 key 应为 ' + keys[i]);
      if (P.tiers[i].name !== names[i]) e.push('第 ' + (i + 1) + ' 档名称应为 ' + names[i]);
      if (P.tiers[i].payBonus !== bonuses[i]) e.push(P.tiers[i].name + ' 薪资加成应为 ' + bonuses[i]);
    }

    /* 区间连续无缝覆盖 0~100（左闭右开，末档含 100）*/
    if (P.tiers[0].min !== 0) e.push('首档下界应为 0');
    if (P.tiers[3].max !== 100) e.push('末档上界应为 100');
    for (i = 1; i < P.tiers.length; i++) {
      if (P.tiers[i].min !== P.tiers[i - 1].max) {
        e.push('绩效区间不连续：' + P.tiers[i - 1].name + ' 上界 ' + P.tiers[i - 1].max + ' 与 ' + P.tiers[i].name + ' 下界 ' + P.tiers[i].min + ' 不等');
      }
    }
    /* 原文分界：55 / 70 / 90 */
    if (P.tiers[1].min !== 55) e.push('合格档下界应为 55（P0554 调平锚点）');
    if (P.tiers[2].min !== 70) e.push('良好档下界应为 70（4.2 表）');
    if (P.tiers[3].min !== 90) e.push('优秀档下界应为 90（4.2 表）');
    if (P.tiers[3].maxInclusive !== true) e.push('末档须含满分 100');

    /* 调平锚点须与合格档重合 */
    if (P.anchor.normalLow !== P.tiers[1].min) e.push('anchor.normalLow 应与合格档下界一致');
    if (P.anchor.normalHigh !== P.tiers[1].max) e.push('anchor.normalHigh 应与合格档上界一致');
    if (P.anchor.expectTier !== 'pass') e.push('调平锚点应落「合格」档（P0554）');

    /* 权重与定额（P0551–P0553）*/
    if (P.base !== 60) e.push('履职基础分默认应为 60');
    if (P.weights.wP !== 0.10 || P.weights.wK !== 0.15 || P.weights.wL !== 0.15) e.push('默认权重应为 wP=0.10 / wK=0.15 / wL=0.15');
    if (P.cap.P_effectiveMax !== 40) e.push('政绩参与计分应封顶 40 分');
    if (P.bonusR.promote !== 8 || P.bonusR.reuse !== 5 || P.bonusR.concurrentCore !== 3) e.push('任职加权应为 晋升+8／重用+5／兼任+3');
    if (P.bonusR.sameYearTakeMax !== true) e.push('任职加权同年应取最大值不叠加');
    if (P.penaltyD.majorFailure !== 15 || P.penaltyD.publicOpinion !== 8 || P.penaltyD.massIncident !== 15) e.push('减分定额应为 重大失误-15／舆情-8／群体性-15');
    if (P.penaltyD.longShelfDeteriorate !== 5) e.push('搁置恶化每次应 -5');
    var ud = P.penaltyD.unresolvedDiscipline;
    if (ud.warn !== 5 || ud.demerit !== 10 || ud.major !== 15) e.push('未解除处分扣分应为 警告-5／记过-10／记大过-15');

    /* 绩效加成须与 powers 档位一致 */
    if (ST.cfg.powers) {
      var capMap = P.disciplineCap;
      if (capMap.warn !== 'good' || capMap.demerit !== 'pass' || capMap.major !== 'pass') e.push('处分封顶档应为 警告→良好、记过/记大过→合格');
    }

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
