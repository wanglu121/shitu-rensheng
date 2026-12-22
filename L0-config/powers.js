/* ============================================================================
 * L0-config / powers.js —— 处分体系：六档处分 / 处分期 / 独立降级 / 后果定档
 * _src: 5.1（表 6x3，旧五档已扩为六档）× 5.3（处分期计算与解除）× 5.4（降级与职级处理）
 *       × 5.7（可编辑参数）+ 5.2（定档矩阵，供 5.7 参数挂接）
 * ----------------------------------------------------------------------------
 * 记过冻结晋升两年，记大过与降级分开。无级可降时折算五年限制。
 * 撤职与开除均为本局结束（出局），无解除概念，periodYears 记 null。
 * 行政终局口径（wang 2026-12-22）：纯行政开除即撤职——行政定档
 * 最高到撤职（黯然去职）；开除只随移送司法产生（双开，身陷囹圄），
 * 定档矩阵不得出现 expel，司法资格由 punish.justiceOf 独立判定。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.powers = {
    _src: '5.1 表(6x3) / 5.2 表(6x5) / 5.3 / 5.4 / 5.7',

    /* ---- 六档处分 ---- */
    levels: [
      {
        i: 1, key: 'warn', name: '警告',
        periodYears: 1, demote: false, gameOver: false,
        perfCap: 'good',            /* 当年绩效封顶「良好」，次年自动恢复 */
        payFreeze: false,           /* 不影响薪资加成（处罚当年起 5%? 否：不影响薪资加成） */
        promoteFreeze: false,       /* 不影响晋升申请（仅处分期内不得晋升——见 note） */
        canBeExcellent: false,      /* 处分期内不得获评优秀 */
        note: '警告处分期内仍不得晋升、不得获评优秀（5.1 说明）；但不影响薪资加成，无其他附加处理；当年绩效本已良好以下者按实际档计。'
      },
      {
        i: 2, key: 'demerit', name: '记过',
        periodYears: 2, demote: false, gameOver: false,
        perfCap: 'pass',            /* 当年绩效封顶「合格」 */
        payFreeze: true,            /* 当年不涨薪 */
        promoteFreeze: true,
        canBeExcellent: false,
        note: '（当年＋次年）两年内不得晋升；绩效封顶与不涨薪仅施加于处分当年。'
      },
      {
        i: 3, key: 'major', name: '记大过',
        periodYears: 3, demote: false, gameOver: false,
        perfCap: 'pass',
        payFreeze: true,
        promoteFreeze: true,
        canBeExcellent: false,
        note: '三年内不得晋升；当年绩效封顶合格、不涨薪；记大过本身不改变职级。'
      },
      {
        i: 4, key: 'demote', name: '降级',
        periodYears: 3, demote: true, gameOver: false,
        perfCap: 'pass', payFreeze: true, promoteFreeze: true,
        canBeExcellent: false,
        note: '降低一级并减薪，重新计算任职年限；三年内不得晋升、不得评优。科员无级可降时折算为五年限制。'
      },
      {
        i: 5, key: 'dismiss', name: '撤职',
        periodYears: null, demote: false, gameOver: true,
        perfCap: null, payFreeze: null, promoteFreeze: null,
        canBeExcellent: false,
        note: '撤销现任职务，本局结束（出局），未涉刑落「黯然去职」。撤职是行政处分的终局档，不设降级前置（5.4）。'
      },
      {
        i: 6, key: 'expel', name: '开除',
        periodYears: null, demote: false, gameOver: true,
        perfCap: null, payFreeze: null, promoteFreeze: null,
        canBeExcellent: false,
        note: '解除公职，本局结束；只随移送司法产生（双开），落「身陷囹圄」。移送司法一律按开除处理（5.5），行政定档不直接落开除。'
      }
    ],

    /* ---- 5.3 处分期计算 / 晋升冻结 / 解除 ---- */
    freeze: {
      duringPeriod: true,                 /* 处分期内各年一律不得晋升 */
      noExcellentDuringPeriod: true,      /* 处分期内不得获评优秀 */
      takeMaxWithRemainder: true,         /* 与「本级剩余任职年限」按 max 取齐 */
      waitFormula: 'max(本级剩余任职年限, 处分期年限)',
      perfCapAndPayFreezeOnlyThatYear: true,  /* 绩效封顶与不涨薪只施加于处分当年 */
      demoteResetsTenure: true,           /* 因处分降级，新职级任职年限清零 */
      oldTenureNotOffset: true,           /* 原职级已任年限不折抵 */
      releaseAuto: true,                  /* 处分期满自动解除 */
      recordPermanent: true,              /* 处分记录永久留存 */
      afterReleaseClearsDeduction: true,  /* 解除后不再触发 4.1「未解除处分」扣分 */
      afterReleaseClearsExcellentLimit: true
    },

    /* ---- 5.4 降级与职级处理 ---- */
    demote: {
      onlyAsDemotePunishment: true,       /* 降级为独立处分，不附加于记大过。 */
      steps: 1,                           /* 按十二级职级链降一级 */
      postRule: '职务改任低一级领导职务，或转任非领导职务',
      recalcOnNewLevel: '层级系数、月薪补贴与考核均按新职级重新起算',
      /** 科员无级可降：降级措施折算为五年内不得晋升（5.1 第三档 + 5.4） */
      clerkNoLevel: { demoteYears: 5, perfCap: 'pass', payFreeze: true, note: '科员为最低职级，降级折算为五年限制' },
      noDemoteBeforeDismiss: true         /* 撤职／开除不设降级前置 */
    },

    /* ---- 5.2 定档矩阵（行为类型 × 情节程度）---- */
    bands: ['较轻', '一般', '较重', '严重'],
    gradeMatrix: [
      {
        key: 'duty', name: '勤职类',
        acts: ['失职渎职', '违规决策', '瞒报漏报', '长期搁置'],
        grades: ['warn', 'demerit', 'major', 'demote']
      },
      {
        key: 'integrity', name: '廉政类',
        acts: ['受贿', '侵占', '利益输送', '以权谋私'],
        /* 严重档行政终局为撤职；涉案金额/犯罪事实达司法标准时
         * resolveReview 另行升为开除+移送司法（双开），不走矩阵。 */
        grades: ['demerit', 'major', 'major', 'dismiss']
      },
      {
        key: 'style', name: '作风类',
        acts: ['奢靡浪费', '行为失检', '形象失当'],
        grades: ['warn', 'warn', 'demerit', 'major']
      },
      {
        key: 'oversight', name: '履职监督类',
        acts: ['领导责任', '监督失察'],
        grades: ['warn', 'demerit', 'major', 'dismiss']
      },
      {
        key: 'loyalty', name: '忠诚程序类',
        acts: ['对抗审查', '跑风漏气', '串供毁证'],
        grades: ['demerit', 'major', 'major', 'dismiss']
      }
    ],

    /* ---- 两条责任线（5.2）---- */
    lines: {
      nonLeadership: {
        name: '非领导职务线', roles: '科员、主任科员',
        rule: '只就自身经办行为担责'
      },
      leadership: {
        name: '领导职务线', roles: '副科长及以上',
        positionSlots: ['D', 'E', 'M_agency'],
        rule: '另按分管副职／常务副职／机关正职三个角色位承担决策监督之责',
        uplift: 1,                      /* 同一行为领导线通常较非领导线上浮一档 */
        /** ⚠待定：5.2 原文称领导线按「分管副职／常务副职／机关正职」三个角色位，
         *  但未给出角色位字母映射（M 为政府正职，机关正职无对应字母），此处为推定 */
        slotMap: { D: '分管副职', E: '常务副职', agencyHead: '机关正职' }
      }
    },

    /* ---- 情节浮动（5.2）---- */
    adjust: {
      lighterDropBands: 1,
      lighterFloorKey: 'warn',          /* 情节较轻降一档，最低落点警告 */
      severeDirectTo: ['dismiss'],  /* 情节特别严重行政直落撤职；开除只随移送司法 */
      expelAutoTransferJustice: false   /* 行政定档不产生开除，司法须满足核实事实标准。 */
    },

    /* ---- 5.5 审查（供绩效与处分联动）---- */
    review: {
      steps: ['线索来源', '初步核实', '立案审查', '调查措施', '审理决定', '移送司法'],
      suspendDuty: false,               /* 立案审查期间不停职 */
      riskIntoPerf: true,               /* 审查风险计入绩效减分 */
      noExcellentThatYear: true,
      transferJusticeAsExpel: true,     /* 移送司法一律按开除处理、本局结束 */
      evidenceMonthlyP: 0.45,           /* 有实际违规事实，每月独立核查概率 */
      evidenceMaxMonths: 6,            /* 从事实发生月起计；期间不因例行审查重置 */
      evidenceBaseRisk: 12,            /* 未审结事实的风险底线 = 基数 + 事实点数 */
      evidenceBandBase: 60,             /* 定档看事实情节，不拿立案门槛冒充情节分 */
      /* 审结清账（原 punish.js 硬编码 RISK_CLEAR 等，2026-12-22 收进 L0）：
       * 处分下达后 attrs.risk 按档乘系数核减，越重清得越少；撤职/开除
       * 本局结束不在表内即不清。reviewRisk 审结后乘 fade 回落，但仍有
       * 未审结事实时不低于 remainingFloor（线索未清、审查风险不假性归零）；
       * 无处分通过时 risk 只小幅核减 routineRiskClear（线索淡去，非清账）。 */
      riskClear: { warn: 0.60, demerit: 0.55, major: 0.50, demote: 0.45 },
      routineRiskClear: 0.9,
      reviewRiskFade: 0.4,
      reviewRiskRemainingFloor: 80
    },

    /* 后果定档只认玩家不当处置造成的增量损失；事故原有损失不计责任。
     * 数额、人数为游戏分档参数。明确犯罪事实另走司法，事故严重不自动定罪。 */
    consequences: {
      largeLoss: 1000000, catastrophicLoss: 10000000,
      majorDeaths: 3, majorInjuries: 10,
      points: { warn: 8, demerit: 12, major: 18, demote: 24, dismiss: 36 }
    },
    recidivism: { windowYears: 3, steps: 1 },

    /* 游戏中的涉腐司法与刑期模型（不作为现实量刑建议）。金额按取得时元数累计，
     * 不因花掉、变现、交代或退赃下降；风险与职级不代替犯罪事实。 */
    justice: {
      amountThreshold: 30000,
      sentenceBands: [
        { at: 30000, baseMonths: 24, floorMonths: 12 },
        { at: 200000, baseMonths: 72, floorMonths: 36 },
        { at: 3000000, baseMonths: 180, floorMonths: 120 }
      ],
      fullFactor: 0.80,
      restitutionFactor: 0.75,
      repeatMonths: 12
    },

    /* ---- 5.6 复核申诉 ---- */
    appeal: { stopsExecution: false, mayAggravate: false },

    /* ---- 5.7 可编辑数值参数 ---- */
    params: {
      _src: '5.7',
      periodYearsOptions: [1, 2, 3, 5],     /* 可选处分期年数 */
      perfCapByLevel: { warn: 'good', demerit: 'pass', major: 'pass', demote: 'pass', dismiss: null, expel: null },
      payFreezeYearsByLevel: { warn: 0, demerit: 1, major: 1, demote: 1, dismiss: null, expel: null },
      gradeMatrixEditable: true,
      bandShiftRange: [-1, 1],              /* 情节浮动幅度（档位） */
      lineUpliftMin: 1,
      reviewRiskThreshold: 0.80,            /* ⚠待定：5.7 只写「审查风险触发阈值」未给数值。取 0.80：
                                              * 0.6 时风险常年 40~70 的人几年就被查一次，一局处分 3~4 次，
                                              * 等于「不是每件都选最优就迟早被开除」。 */
      filingApprovalLevel: '本级委员会常委会',   /* ⚠待定：5.7 只写「立案与留置审批层级门槛」，未给具体层级 */
      detentionApprovalLevel: '上一级委员会',     /* ⚠待定：同上 */
      transferJustice: { amountThreshold: 30000, circumstance: '按 justice 配置核实涉腐累计金额或明确犯罪事实，交代与退赃不改结局' }
    }
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.powers = function () {
    var U = ST.cfg.util, e = [], i, j;
    var P = ST.cfg.powers;

    /* 六档处分，记大过与降级独立。 */
    e = e.concat(U.len(P.levels, 6, '处分档位'));
    var order = ['warn', 'demerit', 'major', 'demote', 'dismiss', 'expel'];
    var names = ['警告', '记过', '记大过', '降级', '撤职', '开除'];
    var periods = [1, 2, 3, 3, null, null];
    for (i = 0; i < P.levels.length; i++) {
      var L = P.levels[i];
      if (L.key !== order[i]) e.push('第 ' + (i + 1) + ' 档 key 应为 ' + order[i] + '，实为 ' + L.key);
      if (L.name !== names[i]) e.push('第 ' + (i + 1) + ' 档名称应为 ' + names[i]);
      if (L.periodYears !== periods[i]) e.push(L.name + ' 处分期应为 ' + periods[i] + '，实为 ' + L.periodYears);
      if (L.i !== i + 1) e.push(L.name + ' 的 i 应为 ' + (i + 1));
    }
    if (P.levels[2].demote !== false) e.push('记大过不得自动降级');
    if (P.levels[3].demote !== true) e.push('降级处分必须降低一级');
    if (P.levels[0].demote !== false || P.levels[1].demote !== false) e.push('警告／记过不降级');
    if (P.levels[4].gameOver !== true || P.levels[5].gameOver !== true) e.push('撤职／开除应为本局结束');

    /* 5.3 冻结规则 */
    if (P.freeze.duringPeriod !== true) e.push('处分期内不得晋升（5.3）');
    var f = P.freeze.waitFormula;
    if (f !== 'max(本级剩余任职年限, 处分期年限)') e.push('晋升等待公式应为 max(本级剩余任职年限, 处分期年限)');

    /* 5.4 科员无级可降 → 五年 */
    if (!P.demote.clerkNoLevel || P.demote.clerkNoLevel.demoteYears !== 5) e.push('clerkNoLevel.demoteYears 应为 5（5.4）');
    if (P.demote.steps !== 1) e.push('降级应按十二级职级链降一级');
    if (P.demote.onlyAsDemotePunishment !== true) e.push('降级为独立处分');

    /* 5.2 定档矩阵：5 类、每类 4 档、档位 key 合法 */
    e = e.concat(U.len(P.gradeMatrix, 5, '定档矩阵行为类'));
    e = e.concat(U.len(P.bands, 4, '情节程度'));
    var legalKeys = { warn: 1, demerit: 1, major: 1, demote: 1, dismiss: 1, expel: 1 };
    for (i = 0; i < P.gradeMatrix.length; i++) {
      var g = P.gradeMatrix[i];
      if (!g.grades || g.grades.length !== 4) { e.push(g.name + ' 应有 4 个档位'); continue; }
      for (j = 0; j < g.grades.length; j++) {
        if (!legalKeys[g.grades[j]]) e.push(g.name + ' 含未知档位 ' + g.grades[j]);
      }
      if (!g.acts || !g.acts.length) e.push(g.name + ' 缺少行为类型');
    }
    /* 行政终局口径硬校验：纯行政开除即撤职，矩阵最高到撤职；
     * 开除只由司法移送产生，矩阵任何格不得为 expel。 */
    var integrity = P.gradeMatrix[1], loyalty = P.gradeMatrix[4];
    if (integrity && integrity.grades.join() !== 'demerit,major,major,dismiss') e.push('廉政类定档应为 记过/记大过/记大过/撤职');
    if (loyalty && loyalty.grades.join() !== 'demerit,major,major,dismiss') e.push('忠诚程序类定档应为 记过/记大过/记大过/撤职');
    for (i = 0; i < P.gradeMatrix.length; i++) {
      if (P.gradeMatrix[i].grades.indexOf('expel') >= 0)
        e.push(P.gradeMatrix[i].name + ' 定档矩阵不得含开除（行政终局为撤职，开除只随移送司法）');
    }
    if (P.adjust.severeDirectTo.join() !== 'dismiss') e.push('情节特别严重行政直落应为撤职');

    /* 审结清账系数：四档递减、终局档不在表内、回落与下限为定值 */
    var rc = P.review.riskClear || {};
    if (rc.warn !== 0.60 || rc.demerit !== 0.55 || rc.major !== 0.50 || rc.demote !== 0.45)
      e.push('review.riskClear 应为 警告0.60／记过0.55／记大过0.50／降级0.45');
    if (!(rc.warn > rc.demerit && rc.demerit > rc.major && rc.major > rc.demote))
      e.push('review.riskClear 应随处分加重递减（越重清得越少）');
    if (rc.dismiss != null || rc.expel != null) e.push('撤职/开除不得清账（本局结束）');
    if (P.review.routineRiskClear !== 0.9) e.push('review.routineRiskClear 应为 0.9');
    if (P.review.reviewRiskFade !== 0.4) e.push('review.reviewRiskFade 应为 0.4');
    if (P.review.reviewRiskRemainingFloor !== 80)
      e.push('review.reviewRiskRemainingFloor 应为 80（有未审结事实时审查风险下限）');

    /* 5.7 参数 */
    if (P.params.periodYearsOptions.join() !== '1,2,3,5') e.push('5.7 处分期年数应为 1/2/3/5');
    if (P.lines.leadership.uplift !== 1) e.push('领导线应较非领导线上浮一档');
    if (P.review.steps.length !== 6) e.push('审查环节应为 6 个（5.5）');

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
