/* ============================================================================
 * L2-services/matter-special-campaign.js —— 部门专属专项状态机
 * ----------------------------------------------------------------------------
 * 2026-12-25 wang 批准按职能取材样本标准扩展：纪委巡视巡察、生态
 * 环保督察、扫黑除恶专项不是一次性通用件，而是多轮多阶段状态机
 * （派组-进驻-反馈-整改-回访，扫黑为部署-分流-攻坚-打伞-回访）。
 * 节点整段手写成品（L5-content/scene-campaign.js，每专项 5 阶段×
 * 4 变体），运行时只填真状态槽位：轮次/辖区/对象/线索账/移交/
 * 立案/问题/整改率/人名。账本由确定性种子生成并随选项增量记账，
 * 下一阶段正文读到的就是上一阶段处置后的真值。
 *
 * 占槽口径：专项件 channel='state-slot'，占状态件槽（科员1/负责
 * 人班子2 中的 1 件），不额外挤定额——matter-state-slot.js 在
 * need>0 时先生成专项件，通用状态件与场景库按剩余定额补位；槽位
 * 被既有机制件占满的月份专项顺延，不硬塞。阶段间隔 1-3 月，整轮
 * 约 7-8 月，轮毕冷却后按周期触发新一轮（巡视18月/督察20月/
 * 扫黑18月周期）。拖延选项不推进阶段：事项按既有延期机制回箱，
 * 专项停在原阶段、投诉账上升，定案后才进下一阶段。
 *
 * 座位权限：巡视巡察只出纪委书记（监察委员会合署）座位，县级为巡察、
 * 市级以上为巡视；生态环保督察只出生态环境部长（中央督察）与
 * 省生态环境厅长（省级督察）；扫黑除恶只出专职副书记兼政法委
 * 书记（政法委正职）座位。副职/内设/科员不出专项件。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};

  var STAGES = {
    patrol: ['dispatch', 'station', 'feedback', 'rectify', 'revisit'],
    eco: ['dispatch', 'station', 'feedback', 'rectify', 'revisit'],
    antigang: ['deploy', 'triage', 'crackdown', 'umbrella', 'revisit']
  };
  var STAGE_NAMES = {
    patrol: ['派组', '进驻', '反馈', '整改', '回访'],
    eco: ['派组', '进驻', '反馈', '整改', '回访'],
    antigang: ['部署摸排', '线索分流', '攻坚立案', '打伞破网', '回访巩固']
  };
  /* 进入下一阶段的间隔月（下标=下一阶段序号）：进驻40天、反馈后
   * 整改两月、回访在整改期满三月后，与样本节奏一致。 */
  var STAGE_GAP = {
    patrol: [0, 1, 2, 2, 3],
    eco: [0, 1, 2, 2, 3],
    antigang: [0, 1, 2, 2, 2]
  };
  /* 整轮结束到下一轮触发的冷却月；整轮约7-8月，周期即冷却+轮长。 */
  var COOLDOWN = { patrol: 10, eco: 12, antigang: 11 };
  /* 线索/投诉账基数按层级定档（市级扫黑410条、巡视举报量级与
   * 样本一致），首次触发时确定性抖动并记账，此后随处置涨落。 */
  var LEDGER_BASE = {
    patrol: { clues: { county: 48, city: 132, province: 420, central: 1350 },
      complaints: { county: 26, city: 74, province: 210, central: 640 } },
    eco: { clues: { province: 286, central: 940 },
      complaints: { province: 180, central: 520 } },
    antigang: { clues: { county: 168, city: 410, province: 1460, central: 6200 },
      complaints: { county: 54, city: 138, province: 460, central: 1900 } }
  };
  var TARGET_COUNT = {
    patrol: { county: 5, city: 6, province: 6, central: 8 },
    eco: { province: 3, central: 4 },
    antigang: { county: 5, city: 6, province: 6, central: 8 }
  };

  MC.campaignKindForProfile = function (profile) {
    if (!profile || profile.idle) return null;
    var band = profile.band;
    if (['county', 'city', 'province', 'central'].indexOf(band) < 0)
      return null;
    if (profile.line === 'superv' && profile.seat === 'discipline-chief')
      return 'patrol';
    if (profile.line === 'mee' && profile.seat === 'department-chief' &&
        (band === 'central' || band === 'province'))
      return 'eco';
    if (profile.line === 'polaff' && profile.seat === 'party-dept-chief')
      return 'antigang';
    return null;
  };

  MC.specialCampaignState = function (core) {
    if (!core.specialCampaigns)
      core.specialCampaigns = { active: {}, nextDue: {}, rounds: {},
        history: [] };
    var st = core.specialCampaigns;
    st.active = st.active || {}; st.nextDue = st.nextDue || {};
    st.rounds = st.rounds || {}; st.history = st.history || [];
    return st;
  };

  function jitter(core, tag, base) {
    var h = I.hash ? I.hash((core.seed || 1) + '|campaign|' + tag) : 0.5;
    return Math.max(1, Math.round(base * (0.85 + h * 0.3)));
  }
  function personName(core, tag) {
    var EG = ST.svc.entity;
    if (EG && EG.nameAt) {
      try { return EG.nameAt(core.seed || 1, 'campaign|' + tag, 0); }
      catch (e) { /* 落回占位名 */ }
    }
    return '王秀英';
  }
  function targetsFor(core, profile, kind, round) {
    var names = [];
    try { names = MC.variantPlacesFor(core, profile) || []; }
    catch (e) { names = []; }
    if (!names.length) {
      var pp = MC.placeProfileFor ? MC.placeProfileFor(profile, null, core && core.seed) : {};
      names = [pp.place || profile.place || '临湖县'];
    }
    var rot = Math.floor((I.hash ? I.hash((core.seed || 1) +
      '|campaignTargets|' + kind + '|' + round) : 0) * names.length);
    names = names.slice(rot).concat(names.slice(0, rot));
    var count = (TARGET_COUNT[kind] || {})[profile.band] || 4;
    return names.slice(0, Math.min(count, names.length));
  }

  function startCampaign(core, profile, kind, round, month) {
    var base = LEDGER_BASE[kind];
    var clues = jitter(core, kind + '|clues|' + round,
      base.clues[profile.band] || 100);
    var complaints = jitter(core, kind + '|complaints|' + round,
      base.complaints[profile.band] || 50);
    return {
      kind: kind, round: round, stageIdx: 0,
      stage: STAGES[kind][0], startedMonth: month, dueMonth: month,
      seatProfileId: profile.id, band: profile.band,
      place: profile.place || null,
      targets: targetsFor(core, profile, kind, round),
      ledger: { clues: clues, cluesBase: clues, transferred: 0,
        filed: 0, issues: 0, rectifyRate: 0,
        complaints: complaints, complaintsBase: complaints, stalls: 0 },
      log: [{ month: month, event: '第' + round + '轮启动' }],
      lastMatterId: null
    };
  }

  function slotsFor(core, profile, camp) {
    var L = camp.ledger;
    var pp = MC.placeProfileFor ? MC.placeProfileFor(profile, null, core && core.seed) : {};
    var place = profile.place || pp.place || '';
    var band = profile.band;
    var lower = { county: '乡镇', city: '县', province: '市',
      central: '省' }[band] || '下级';
    return {
      '轮次': camp.round,
      '阶段': STAGE_NAMES[camp.kind][camp.stageIdx],
      '辖区': band === 'central' ? '全国' : place,
      '对象': camp.targets[0] || place,
      '对象乙': camp.targets[1] || camp.targets[0] || place,
      '对象数': camp.targets.length,
      '下级': lower,
      '线索': L.clues, '移交': L.transferred, '立案': L.filed,
      '问题': L.issues,
      '已整改': Math.round(L.issues * L.rectifyRate / 100),
      '整改率': L.rectifyRate,
      '投诉': L.complaints,
      '人名': personName(core, camp.kind + '|' + camp.round + '|a'),
      '人名乙': personName(core, camp.kind + '|' + camp.round + '|b'),
      '组长': personName(core, camp.kind + '|' + camp.round + '|lead'),
      '巡视名': band === 'county' ? '巡察' : '巡视',
      '督察名': band === 'central' ? '中央生态环保督察' : '省级生态环保督察',
      '下级督察': band === 'central' ? '省级督察' : '市级督察',
      '部门': profile.deptName || profile.dept || profile.title || ''
    };
  }
  function fill(text, slots) {
    return String(text || '').replace(/\{([^}]+)\}/g, function (m, k) {
      return slots[k] != null && slots[k] !== '' ? String(slots[k]) : m;
    });
  }

  function openCampaignMatter(core, camp) {
    return (core.matters || []).filter(function (m) {
      var ss = m.stateSlot;
      return ss && ss.kind === 'campaign' &&
        ss.campaignKind === camp.kind && ss.round === camp.round &&
        ss.stageIdx === camp.stageIdx &&
        ['inbox', 'active', 'escalated', 'awaiting_authorization']
          .indexOf(m.status) >= 0;
    })[0] || null;
  }

  /* 专项供给：由 matter-state-slot.js 在状态件槽有空额时调用，
   * 至多生成 1 件占槽。无专项状态且周期到点则启动新一轮。 */
  MC.ensureSpecialCampaignSupply = function (core, profile, state) {
    var lib = ST.content && ST.content.sceneCampaign;
    var kind = MC.campaignKindForProfile(profile);
    if (!lib || !lib[kind] || !profile || profile.idle) return [];
    var month = Math.max(1, core.month || 1);
    var st = MC.specialCampaignState(core);
    var camp = st.active[kind] || null;
    if (camp && camp.seatProfileId !== profile.id) {
      /* 任职变动：原座位专项移交继任者，新座位按自身周期另起一轮，
       * 不把旧辖区的对象与账本串到新座位。 */
      st.history.push({ kind: kind, round: camp.round,
        outcome: 'transferred', month: month,
        ledger: camp.ledger });
      st.active[kind] = null; camp = null;
      st.nextDue[kind] = month + 1;
    }
    if (!camp) {
      if (st.nextDue[kind] == null) {
        /* 首次落到专项座位：0-2 月内触发第一轮（确定性），
         * 不与落岗当月的人事/交接件叠在同一月。 */
        st.nextDue[kind] = month + Math.floor((I.hash
          ? I.hash((core.seed || 1) + '|campaignFirst|' + kind + '|' +
              profile.id) : 0) * 3);
      }
      if (month < st.nextDue[kind]) return [];
      camp = startCampaign(core, profile, kind,
        (st.rounds[kind] || 0) + 1, month);
      st.active[kind] = camp;
    }
    if (month < camp.dueMonth) return [];
    if (openCampaignMatter(core, camp)) return [];
    var stage = STAGES[kind][camp.stageIdx];
    var pool = lib[kind].stages[stage];
    if (!pool || !pool.length) return [];
    var used = I.careerUsed ? I.careerUsed(core).seed : {};
    var order = pool.map(function (scene, i) {
      var seedId = 'campaign-' + kind + '-' + stage + '-' + (i + 1);
      var u = used[seedId] || { count: 0, last: 0 };
      return { scene: scene, no: i + 1, seedId: seedId,
        count: u.count || 0, last: u.last || 0,
        tie: I.hash ? I.hash((core.seed || 1) + '|campaignPick|' +
          kind + '|' + camp.round + '|' + seedId) : 0 };
    }).sort(function (a, b) {
      return a.count - b.count || a.last - b.last || a.tie - b.tie;
    });
    var pick = order[0], scene = pick.scene;
    var slots = slotsFor(core, profile, camp);
    var tier = MC.quotaForProfile ? MC.quotaForProfile(profile).tier
      : 'leader';
    var scale = tier === 'team' ? 4 : 3;
    var title = fill(scene[0], slots);
    var options = scene[2].map(function (o) {
      var label = fill(o[0], slots);
      var strategy = o[2] || 'robust';
      return { label: label, receipt: fill(o[1], slots),
        strategy: strategy,
        effects: MC.sceneEffectsFor
          ? MC.sceneEffectsFor(label, strategy, scale, title, profile)
          : { perf: 75 },
        panelEffect: MC.panelEffectFor
          ? MC.panelEffectFor(label, strategy, profile) : null,
        campaignDelta: o[3] || {} };
    });
    /* 选项顺序按轮次/阶段/变体确定性打散：最优档不固定在同一
     * 位置，同一变体下一轮位置也不同，防背位置。选项与回执、
     * 策略、账本增量整组移动，不拆文本。 */
    options = options.map(function (o) {
      return { o: o, k: I.hash ? I.hash((core.seed || 1) +
        '|campaignOpt|' + kind + '|' + camp.round + '|' + stage +
        '|' + pick.no + '|' + o.label) : 0 };
    }).sort(function (a, b) { return a.k - b.k; })
      .map(function (x) { return x.o; });
    var matter = MC.createMatter(core, {
      seedId: pick.seedId, title: title,
      body: fill(scene[1], slots),
      source: 'special-campaign', channel: 'state-slot',
      inboxSourceKind: 'state-slot-campaign', kind: 'matter',
      stateSlot: { kind: 'campaign', campaignKind: kind, stage: stage,
        stageIdx: camp.stageIdx, round: camp.round, no: pick.no,
        entityId: kind + '-' + camp.round,
        signature: kind + '|' + camp.round + '|' + stage },
      seatProfileId: profile.id,
      seatProfile: I.clone ? I.clone(profile) : profile,
      seat: { profileId: profile.id, line: profile.line,
        band: profile.band, kind: profile.kind, scope: profile.scope },
      seedLine: profile.line, portfolioLine: profile.line,
      identityClass: tier === 'team' ? 'team' : 'line',
      place: profile.place || null,
      actors: [{ role: 'responsible-seat', name: profile.title },
        { role: 'counterparty', name: slots['对象'] }],
      context: { object: lib[kind].name + '·' +
            STAGE_NAMES[kind][camp.stageIdx],
        sticking: fill(scene[3], slots), resource: '专项状态账与定额槽位',
        decisionObject: title, deadlineText: '本月内',
        form: 'campaign-' + kind + '-' + stage,
        domain: 'campaign-' + kind },
      conflictKey: 'campaign|' + kind + '|' + camp.round + '|' + stage,
      skeletonKey: 'campaign|' + kind + '|' + stage + '|' + pick.no,
      weight: 2, urgency: 86, impact: 80,
      deadlineMonth: month + 1,
      resources: { attention: 1 }, attentionCost: 1,
      linkage: { tags: [], linked: true, condText: fill(scene[3], slots),
        effectText: fill(scene[4], slots), endowment: [] },
      options: options
    });
    if (I.recordRepetition) I.recordRepetition(core, matter);
    camp.lastMatterId = matter.id;
    camp.log.push({ month: month,
      event: STAGE_NAMES[kind][camp.stageIdx] + '节点出件：' + title });
    core.supplyLog = core.supplyLog || [];
    core.supplyLog.push({ month: month, profileId: profile.id,
      seedId: pick.seedId, seedLine: profile.line,
      supplyClass: 'state-slot', proto: 'campaign-' + kind, fresh: true });
    return [matter];
  };

  function applyDelta(camp, delta) {
    var L = camp.ledger;
    delta = delta || {};
    if (delta.c) L.clues = Math.max(0,
      L.clues + Math.round(L.cluesBase * delta.c));
    if (delta.t) L.transferred += Math.round(L.clues * delta.t);
    if (delta.f) L.filed += Math.round(L.clues * delta.f);
    if (delta.p) L.complaints = Math.max(0,
      L.complaints + Math.round(L.complaintsBase * delta.p));
    if (delta.r) L.rectifyRate = Math.max(0,
      Math.min(97, L.rectifyRate + delta.r));
  }

  function afterCampaignResolve(core, matter, option) {
    var ss = matter && matter.stateSlot;
    if (!ss || ss.kind !== 'campaign' || !option) return;
    var st = MC.specialCampaignState(core);
    var camp = st.active[ss.campaignKind];
    if (!camp || camp.round !== ss.round ||
        camp.stageIdx !== ss.stageIdx) return;
    var month = Math.max(1, core.month || 1);
    var kind = ss.campaignKind;
    applyDelta(camp, option.campaignDelta);
    if (option.strategy === 'delay') {
      /* 拖延不推进阶段：事项按延期机制回箱，专项停在原阶段，
       * 投诉账再涨一截；回箱件定案后才进下一阶段。 */
      camp.ledger.stalls += 1;
      camp.ledger.complaints += Math.round(
        camp.ledger.complaintsBase * 0.08);
      camp.dueMonth = month + 2;
      camp.log.push({ month: month,
        event: STAGE_NAMES[kind][camp.stageIdx] + '节点拖延，阶段停滞' });
      return;
    }
    if (camp.stageIdx === 2 && !camp.ledger.issues) {
      /* 反馈/攻坚定档：问题总数由线索账与处置档位定，整改阶段
       * 的整改率以此为分母，不另编数。 */
      var ratio = 0.16 + ((option.campaignDelta || {}).i || 0);
      camp.ledger.issues = Math.max(6,
        Math.round(camp.ledger.clues * ratio));
    }
    camp.log.push({ month: month,
      event: STAGE_NAMES[kind][camp.stageIdx] + '节点定案（' +
        (option.strategy || 'robust') + '）' });
    camp.stageIdx += 1;
    if (camp.stageIdx >= STAGES[kind].length) {
      st.rounds[kind] = camp.round;
      st.history.push({ kind: kind, round: camp.round,
        outcome: 'completed', month: month,
        startedMonth: camp.startedMonth, ledger: camp.ledger,
        targets: camp.targets.slice() });
      st.active[kind] = null;
      st.nextDue[kind] = month + COOLDOWN[kind];
    } else {
      camp.stage = STAGES[kind][camp.stageIdx];
      camp.dueMonth = month + STAGE_GAP[kind][camp.stageIdx];
    }
  }

  /* 阶段推进挂在统一结算入口之后：专项件是普通事项（非会议/组织
   * 议题），resolveMatter 成功后按选项策略与账本增量推进状态机。
   * 只包装一次，重复加载不叠加。 */
  if (MC.resolveMatter && !MC._campaignResolveWrapped) {
    var origResolve = MC.resolveMatter;
    MC.resolveMatter = function (core, matterOrId, option) {
      var result = origResolve.apply(this, arguments);
      if (result && result.ok) {
        try {
          afterCampaignResolve(core, result.matter || matterOrId, option);
        } catch (e) { /* 专项记账失败不阻断事项结算 */ }
      }
      return result;
    };
    MC._campaignResolveWrapped = true;
  }
  MC.afterCampaignResolve = afterCampaignResolve;
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
