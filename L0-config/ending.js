/* ============================================================================
 * L0-config / ending.js —— 结局评价：七档分级结算 + 结局页固定内容
 * _src: 2.5 表(8x4)【结局评价·到龄退休与中途出局的分级结算】/ P0053（结局页固定内容）
 * ----------------------------------------------------------------------------
 * 「本局终止只有两类：到龄退休，或中途出局（撤职、开除、移送司法、健康归零）」。
 * 七档自上而下取**第一条命中**者；终局职级一律以退休当月或出局当月的职级为准。
 *
 * 2026-12-20 审计修复：旧表有空洞（lv10 口碑75、lv7-9 口碑<70 等无档可落），
 * 且终局口碑受月度回归（基线52）牵引够不着70。现每档 cond 带结构化 when 树，
 * engine.endingFor 自上而下首命中；口碑门槛保留，同时政绩分档作或条件
 * （achievementRatio = 政绩累计 / 本级 Bz，功成≥0.45、青史≥0.70）——
 * 政绩是长期核验累计，与「功成/留名」语义一致，也不被终局一月状态抹掉。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.ending = {
    _src: '2.5 表(8x4)（P0052）/ P0053 结局页',

    /* ---- 七档（自上而下，第一条命中即定档）---- */
    tiers: [
      {
        i: 1, key: 'jailed', name: '身陷囹圄',
        cond: {
          text: '移送司法并经法院判决有罪',
          judicialConviction: true,
          when: { judicialConviction: true }
        },
        phrase: '起高楼、宴宾客，楼塌了'
      },
      {
        i: 2, key: 'dismissed', name: '黯然去职',
        cond: {
          text: '因撤职、开除或劝退去职，未涉刑',
          outType: ['dismiss', 'expel'],
          judicialConviction: false,
          when: { outType: ['dismiss', 'expel'], judicialConviction: false }
        },
        phrase: '走的时候，没人送'
      },
      {
        i: 3, key: 'exhausted', name: '鞠躬尽瘁',
        cond: {
          text: '健康归零出局，且无待处理处分',
          healthZero: true,
          pendingDiscipline: false,
          when: { healthZero: true, pendingDiscipline: false }
        },
        phrase: '倒在了任上'
      },
      {
        i: 4, key: 'thin', name: '履薄而终',
        cond: {
          text: '正常退休但任内有记过及以上处分；或健康归零时仍有待处理处分',
          normalRetire: true,
          maxDiscipline: 'demerit',
          when: { anyOf: [
            { normalRetire: true, maxDiscipline: 'demerit' },
            { healthZero: true, pendingDiscipline: true }
          ] }
        },
        phrase: '落地了，可档案里留着一笔'
      },
      {
        i: 5, key: 'safe', name: '平安落地',
        cond: {
          text: '正常退休，无记过及以上处分，且终局职级处级及以下；或口碑<70且政绩未达功成分档',
          normalRetire: true,
          lvMax: 6,
          maxDiscipline: null,
          when: { normalRetire: true, maxDiscipline: null, anyOf: [
            { lvMax: 6 },
            { reputationBelow: 70, achievementRatioBelow: 0.45 }
          ] }
        },
        phrase: '一辈子没出大错，也没出大名'
      },
      {
        i: 6, key: 'retired', name: '功成身退',
        cond: {
          text: '正常退休，无记过及以上处分；厅局至副省部级且口碑≥70或政绩达0.45倍本级Bz；省部级及以上未达青史门槛者亦归此档',
          normalRetire: true,
          lvMin: 7,
          lvMax: 9,
          maxDiscipline: null,
          reputationMin: 70,
          achievementRatioMin: 0.45,
          when: { normalRetire: true, maxDiscipline: null, anyOf: [
            { lvMin: 7, lvMax: 9,
              anyOf: [{ reputationMin: 70 }, { achievementRatioMin: 0.45 }] },
            { lvMin: 10,
              allOf: [
                { anyOf: [{ reputationMin: 70 }, { achievementRatioMin: 0.45 }] },
                { not: { anyOf: [{ reputationMin: 85 }, { achievementRatioMin: 0.70 }] } }
              ] }
          ] }
        },
        phrase: '到点下车，身后有口碑'
      },
      {
        i: 7, key: 'renowned', name: '青史留名',
        cond: {
          text: '正常退休，终局职级省部级及以上，处分清白，且口碑≥85或政绩达0.70倍本级Bz',
          normalRetire: true,
          lvMin: 10,
          maxDiscipline: null,
          reputationMin: 85,
          achievementRatioMin: 0.70,
          when: { normalRetire: true, maxDiscipline: null, lvMin: 10,
            anyOf: [{ reputationMin: 85 }, { achievementRatioMin: 0.70 }] }
        },
        phrase: '这一行，史书上留了你的名字'
      }
    ],

    /* 首命中规则与职级口径 */
    rule: {
      firstMatchWins: true,
      topDown: true,
      lvBasis: '退休当月或出局当月的职级',
      /** 职级分层口径（对齐 ranks.js 的 lv 命名）*/
      lvBands: {
        sectionAndBelow: { max: 6, name: '处级及以下' },   /* M0 1c 新体系 lv0–lv6 */
        bureauAndAbove: { min: 7, name: '厅局级及以上' },  /* lv7–lv13 */
        provinceAndAbove: { min: 10, name: '省部级及以上' } /* lv10–lv13 */
      },
      /** 「任内有记过及以上」的档位门槛（含本档及更重）*/
      demeritOrAbove: ['demerit', 'major', 'demote', 'dismiss', 'expel'],
      /** 「待处理处分」判定依据：未解除的处分（5.3 处分期满自动解除、记录永久留存）*/
      pendingDisciplineBasis: 'unresolved'
    },

    /* ---- 规格内部冲突：已裁定（2026-11-01）----
     * 原第七档「名垂一方」在严格首命中下恒不可达（被第六档「厅局级及以上」先吃掉）。
     * 裁定：① 第六档收上界为「厅局级至副省部级」（lv6–lv7），第七档改为省部级及以上可达；
     *       ② 第七档更名「青史留名」——原名「名垂一方」指向主政一方的实绩，
     *          对部委、条条、省部级干部不普适，改取「影响范围/历史评价」口径。 */
    orderConflict: {
      hit: false,
      resolved: true,
      resolvedAt: '2026-11-01',
      decision: '第六档收厅局至副省部、省部未达青史门槛归第六档；第七档更名为「青史留名」；2026-12-20 补空洞并加政绩分档或条件',
      alsoRename: { from: '名垂一方', to: '青史留名', why: '「一方」指向主政一方，对非主官/非地方岗不普适' }
    },

    /* ---- P0053 结局页固定内容（6 项，缺一不可）---- */
    pageFields: [
      '最终职级与职务全称',
      '在职年数与终局年龄',
      '政绩累计与f₂',
      '处分逐条',
      '四项属性终值',
      '一句话评价'
    ],
    pageFieldsDetail: [
      { field: '最终职级与职务全称', detail: '按 3.3.8 串接口径拼接，如「临湖县常委，县政府组委会副主任、常务副县长」' },
      { field: '在职年数与终局年龄', detail: '在职年数 + 退休／出局当月年龄' },
      { field: '政绩累计与f₂', detail: '政绩台账累计总额 + 换算后的 f₂' },
      { field: '处分逐条', detail: '时间、档位、事由逐条列出' },
      { field: '四项属性终值', detail: '口碑／僚属／人脉／健康四项终值' },
      { field: '一句话评价', detail: '取右列基调，可按终局数据拼装' }
    ],

    /** 结局评价只作收尾呈现，不反向影响任何数值，也不参与晋升计算 */
    noFeedback: true,
    participateInPromotion: false
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.ending = function () {
    var U = ST.cfg.util, e = [], i;
    var E = ST.cfg.ending;

    /* 七档齐全、i 从 1 到 7、顺序与 2.5 表一致 */
    e = e.concat(U.len(E.tiers, 7, '结局档位'));
    var wantKey = ['jailed', 'dismissed', 'exhausted', 'thin', 'safe', 'retired', 'renowned'];
    var wantName = ['身陷囹圄', '黯然去职', '鞠躬尽瘁', '履薄而终', '平安落地', '功成身退', '青史留名'];
    for (i = 0; i < E.tiers.length; i++) {
      var t = E.tiers[i];
      if (t.i !== i + 1) e.push('结局第 ' + (i + 1) + ' 档的 i 应为 ' + (i + 1));
      if (t.key !== wantKey[i]) e.push('结局第 ' + (i + 1) + ' 档 key 应为 ' + wantKey[i] + '，实为 ' + t.key);
      if (t.name !== wantName[i]) e.push('结局第 ' + (i + 1) + ' 档名称应为 ' + wantName[i] + '，实为 ' + t.name);
      if (!t.cond || !t.cond.text) e.push(t.name + ' 缺少结构化判定条件');
      if (!t.phrase) e.push(t.name + ' 缺少收尾基调');
    }

    /* 首命中规则 */
    if (E.rule.firstMatchWins !== true || E.rule.topDown !== true) e.push('结局须自上而下取第一条命中（2.5）');

    /* 关键条件逐条对照原文 */
    if (E.tiers[0].cond.judicialConviction !== true) e.push('身陷囹圄须为「移送司法并经法院判决有罪」');
    if (E.tiers[1].cond.outType.join() !== 'dismiss,expel') e.push('黯然去职须为「撤职或开除出局」');
    if (E.tiers[1].cond.judicialConviction !== false) e.push('黯然去职须「未涉刑」');
    if (E.tiers[2].cond.healthZero !== true) e.push('鞠躬尽瘁须为「健康归零出局」');
    if (E.tiers[2].cond.pendingDiscipline !== false) e.push('鞠躬尽瘁须「无待处理处分」');
    if (E.tiers[3].cond.normalRetire !== true) e.push('履薄而终须为「正常退休」');
    if (E.tiers[3].cond.maxDiscipline !== 'demerit') e.push('履薄而终须「任内有记过及以上处分」');
    /* M0 1c 新体系边界：处级及以下 lv0–6 / 厅级起 lv7 / 省部级起 lv10 */
    if (E.tiers[4].cond.lvMax !== 6) e.push('平安落地须「处级及以下」（新体系 lvMax=6）');
    if (E.tiers[5].cond.lvMin !== 7) e.push('功成身退须「厅局级及以上」（新体系 lvMin=7）');
    if (E.tiers[5].cond.lvMax !== 9) e.push('功成身退主区间上界须收在副省部级（lv9）');
    if (E.tiers[5].cond.reputationMin !== 70) e.push('功成身退口碑门槛应为 70');
    if (E.tiers[5].cond.achievementRatioMin !== 0.45) e.push('功成身退政绩分档应为 0.45 倍本级 Bz');
    if (E.tiers[6].cond.lvMin !== 10) e.push('青史留名须「省部级及以上」（新体系 lvMin=10）');
    if (E.tiers[6].cond.reputationMin !== 85) e.push('青史留名口碑门槛应为 85');
    if (E.tiers[6].cond.achievementRatioMin !== 0.70) e.push('青史留名政绩分档应为 0.70 倍本级 Bz');
    /* 无空洞：每档必须带结构化 when 树，engine 首命中才有据可依；
     * lv10 口碑75、lv7 口碑60 等旧空洞由 safe/retired 的 anyOf 覆盖，
     * 全网格实测见 _dev/system-adaptation-ending-ui-validation.js。 */
    for (i = 0; i < E.tiers.length; i++) {
      if (!E.tiers[i].cond.when) e.push(E.tiers[i].name + ' 缺少结构化 when 判定树');
    }

    /* 判定条件须与 ranks.js 的职级口径自洽 */
    if (ST.cfg.ranks && ST.cfg.ranks.byLv) {
      if (!ST.cfg.ranks.byLv(6) || ST.cfg.ranks.byLv(6).name.indexOf('处') < 0) e.push('平安落地 lvMax=6 与 ranks.js 处级口径不一致');
      if (!ST.cfg.ranks.byLv(7) || ST.cfg.ranks.byLv(7).name.indexOf('厅') < 0) e.push('功成身退 lvMin=7 与 ranks.js 厅级口径不一致');
      if (!ST.cfg.ranks.byLv(10) || ST.cfg.ranks.byLv(10).name.indexOf('省') < 0) e.push('青史留名 lvMin=10 与 ranks.js 省级口径不一致');
    }

    /* 结局页 6 项 */
    e = e.concat(U.len(E.pageFields, 6, '结局页固定项'));
    e = e.concat(U.len(E.pageFieldsDetail, 6, '结局页字段详解'));
    var must = ['最终职级与职务全称', '在职年数与终局年龄', '政绩累计与f₂', '处分逐条', '四项属性终值', '一句话评价'];
    for (i = 0; i < must.length; i++) {
      if (E.pageFields.indexOf(must[i]) < 0) e.push('结局页缺固定项「' + must[i] + '」');
    }

    /* 不反向影响数值 */
    if (E.noFeedback !== true) e.push('结局评价不得反向影响数值（P0053）');
    if (E.participateInPromotion !== false) e.push('结局评价不参与晋升计算（P0053）');

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
