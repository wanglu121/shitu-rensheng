/* ============================================================================
 * L2-services/matter-state-slot.js —— 状态件占槽（2026-12-25 wang 批准）
 * ----------------------------------------------------------------------------
 * 降观感重复不靠拼句子：项目节点/人事空缺/回访核验三类整段手写成品
 * （L5-content/scene-state.js，684件），运行时只换真状态槽位——项目名与
 * 进度/质量/债务/风险/支持、空缺岗位与候选人能力/好感/派系、原事项与
 * 上次决定/间隔/当前值。状态从 core.projects、组织议程/名册空缺与候选
 * 池、已办决定与任命记录取真值，无真状态的类型当月不出，不编数凑槽。
 *
 * 占槽口径：科员定额4件中1件、负责人/班子定额6件中2件为状态件；
 * 既有机制件（项目节点/组织空缺/离任交接回访）计入占槽数，不叠加
 * 挤占场景库。状态件先于场景抽件生成，ensureSceneSupply 按剩余定额
 * 补位，会议定额不变。选件按生涯已用账少抽优先，同实体同类状态
 * 签名未变不连月复演。部门专属专项（巡视巡察/生态环保督察/扫黑
 * 除恶状态机，matter-special-campaign.js）同占状态件槽：槽位有空
 * 额时专项节点优先于通用三类生成 1 件，槽满则顺延，不额外挤定额。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};

  function tierOf(profile) {
    var q = MC.quotaForProfile ? MC.quotaForProfile(profile) : null;
    if (q && q.tier === 'staff') return 'staff';
    if (q && q.tier === 'team') return 'team';
    return 'leader';
  }
  /* 分层占槽（2026-12-29 wang：低级别哪来这么多项目和会议，
   * 状态会议多占只对高层成立）：科员1（回访核验类真活）、
   * 部门负责人2、乡镇/街道班子2（基层项目人事回访有限，
   * 靠 shared 扩围降重复）；县/市/省班子与中央席3——项目
   * 节点+人事空缺+回访核验三类每月各一，高层确实每月都有，
   * 场景抽速随之降（班子6-3=3件/月、中央4-3=1件/月）。
   * 省/中央部门正副职同理3（部厅项目人事回访不断），
   * 县市部门负责人维持2。无真状态的类型当月不出、场景补位，
   * 不编数凑槽（供给不足时重复率按区间报，不冒充保证）。 */
  MC.stateSlotTarget = function (profile) {
    profile = profile || {};
    var tier = tierOf(profile);
    if (tier === 'staff') return 1;
    var kind = MC.teamKind ? MC.teamKind(profile) : profile.band;
    if (tier === 'team')
      return (kind === 'town' || kind === 'street') ? 2 : 3;
    if ((profile.band === 'province' || profile.band === 'central') &&
        ['chief', 'deputy', 'exec'].indexOf(profile.kind) >= 0)
      return 3;
    return 2;
  };

  function fiscalOf(state) {
    if (!state || !ST.svc.panel || !ST.svc.panel.fiscalView) return null;
    try { return ST.svc.panel.fiscalView(state); } catch (e) { return null; }
  }
  function personName(core, tag) {
    var EG = ST.svc.entity;
    if (EG && EG.nameAt) {
      try { return EG.nameAt(core.seed || 1, 'stateSlot|' + tag); }
      catch (e) { /* 落回占位名 */ }
    }
    return '王秀英';
  }

  /* 项目进状态件的触发口径（节点驱动，不靠月份轮转碰运气）：
   * 新立项首月、异常（风险/债务高、支持/质量低）、里程碑
   * 25/50/75、建成验收/烂尾清算。无触发时项目仍可按紧急度
   * 轮转进槽，但触发件优先且同实体同触发不复演。 */
  MC.projectStateTrigger = function (p, month) {
    if (!p) return null;
    if (p.status === 'operating') return 'acceptance';
    if (p.status === 'failed') return 'failed';
    if (p.createdMonth && month - p.createdMonth <= 1) return 'new-project';
    if ((p.risk || 0) >= 60 || (p.debt || 0) >= 60 ||
        (p.support != null && p.support <= 30) ||
        (p.quality != null && p.quality <= 35)) return 'anomaly';
    var marks = [75, 50, 25];
    for (var i = 0; i < marks.length; i++)
      if ((p.progress || 0) >= marks[i] &&
          (p.lastStateMilestone || 0) < marks[i])
        return 'milestone-' + marks[i];
    return null;
  };

  /* ---- 三类真状态来源 ---- */
  function projectSource(core, profile, state, exclude) {
    if (MC.ensureLineProjects) {
      try { MC.ensureLineProjects(core, profile); } catch (e) {}
    }
    var list = (MC.projectsForProfile
      ? MC.projectsForProfile(core, profile) : (core.projects || []))
      .filter(function (p) {
        return p && p.name && !(exclude && exclude[p.id]);
      });
    if (!list.length) return null;
    function urgency(p) {
      return (p.risk || 0) + (p.debt || 0) + Math.max(0, 60 - (p.support || 55)) +
        Math.max(0, 55 - (p.quality || 55)) +
        (p.status === 'operating' || p.status === 'failed' ? 40 : 0);
    }
    var month = Math.max(1, core.month || 1);
    var seenTrig = core.stateSlotProjectTriggers || {};
    list.forEach(function (p) {
      p._stateTrigger = MC.projectStateTrigger(p, month);
      if (p._stateTrigger && seenTrig[p.id + '|' + p._stateTrigger] &&
          month - seenTrig[p.id + '|' + p._stateTrigger] < 6)
        p._stateTrigger = null;
    });
    list.sort(function (a, b) {
      return (b._stateTrigger ? 1 : 0) - (a._stateTrigger ? 1 : 0) ||
        urgency(b) - urgency(a);
    });
    var last = (core.stateSlotLast || {}).project;
    var p = list.filter(function (x) {
      return !last || last.entityId !== x.id || month - last.month >= 3 ||
        Math.abs((x.progress || 0) - (last.progress || 0)) >= 10;
    })[0] || list[0];
    var fv = fiscalOf(state);
    var bandScale = { town: 60, street: 60, county: 120, city: 400,
      province: 1200, central: 4000 }[profile.band] || 120;
    /* 月投槽读项目投入账真值（panel.projectInvestView 回填/立项
     * 建账写入），与面板投入账、月结扣账同一数；无 state 时才按
     * 层级量级兜底。月投由 tickMonth 统一扣，选项不重复扣。 */
    if (state && ST.svc.panel && ST.svc.panel.projectInvestView) {
      try { ST.svc.panel.projectInvestView(state, p); } catch (e) {}
    }
    var monthly = typeof p.monthInvest === 'number' && p.monthInvest > 0
      ? Math.max(1, Math.round(p.monthInvest * 10000))
      : fv && typeof fv.monthlyExpense === 'number'
      ? Math.max(10, Math.round(fv.monthlyExpense * 10000 *
          Math.min(0.2, (p.impact || 30) / 600)))
      : Math.round(bandScale * (0.5 + (p.progress || 0) / 100));
    /* 项目债务额/占地亩数首次按财政盘子与项目体量定档并记在项目账上，
     * 此后是该项目真值随债务指数涨落，不每月重编。 */
    if (typeof p.stateDebtBase !== 'number')
      p.stateDebtBase = Math.max(0.2, ((fv && fv.debt) || 20) *
        Math.min(0.25, (p.impact || 30) / 400));
    if (typeof p.stateLandMu !== 'number')
      p.stateLandMu = Math.round(Math.max(20, Math.min(2000,
        ((state && state.panels && state.panels.land) || 10000) *
        Math.min(0.1, (p.impact || 30) / 2000))));
    /* 项目属地省份（wang 2026-12-25：工程不涉全部省份，中央件
     * 对象落具体省份范围）：按项目 id 确定性取真省名，同一项目
     * 每月同省；跨省件用省份乙、试点件用省份丙。 */
    var EGp = ST.svc.entity;
    function provAt(attempt) {
      if (EGp && EGp.placeAt)
        return EGp.placeAt(core.seed || 1, 'prov',
          'stateSlotProv|' + p.id, attempt);
      return ['临湖省', '云岭省', '青岚省'][attempt % 3];
    }
    var provs = [], seenProv = {};
    for (var pa = 0; provs.length < 3 && pa < 30; pa++) {
      var pn = provAt(pa);
      if (!seenProv[pn]) { seenProv[pn] = 1; provs.push(pn); }
    }
    return {
      entityId: p.id, project: p, trigger: p._stateTrigger || null,
      signature: [p.id, p._stateTrigger || '',
        Math.floor((p.progress || 0) / 10),
        Math.floor((p.risk || 0) / 20), p.status].join('|'),
      slots: {
        '项目': p.name,
        '省份': provs[0], '省份乙': provs[1], '省份丙': provs[2],
        '进度': Math.round(p.progress || 0),
        '质量': Math.round(p.quality || 0),
        '债务': Math.round(p.stateDebtBase * (0.5 + (p.debt || 0) / 100) * 10) / 10,
        '风险': Math.round(p.risk || 0),
        '支持': Math.round(p.support || 0),
        '月投': monthly,
        '余额': fv && typeof fv.balance === 'number'
          ? Math.round(fv.balance * 10) / 10 : '—',
        '地块': p.stateLandMu,
        '人名': p.ownerName && !/单位|部门|司局|各地|各省/.test(p.ownerName)
          ? p.ownerName : personName(core, 'project|' + p.id)
      }
    };
  }

  function vacancySource(core, profile, state, exclude) {
    var month = Math.max(1, core.month || 1);
    var org = MC.orgState ? MC.orgState(core) : (core.org || {});
    var queue = org.agendaQueue, pending = org.pending;
    var vac = null, cands = null, slotId = null;
    if (queue && queue.vacancy) {
      vac = queue.vacancy; cands = queue.candidates; slotId = 'orgq:' + queue.seq;
    } else if (pending) {
      vac = pending; slotId = 'orgp:' + (pending.post || '');
    }
    if (vac && exclude && exclude[slotId]) { vac = null; cands = null; }
    if (!vac && state && ST.svc.orgRoster && ST.svc.orgRoster.build) {
      try {
        var view = ST.svc.orgRoster.build(state);
        var slots = ST.svc.orgRoster.vacantSlots(view);
        if (!slots.length && view.player && view.player.isStaff) {
          /* 科员只见本单位内设空缺，候选是同事（不泄候选人池）。 */
          var innerVac = [];
          (view.innerUnits || []).forEach(function (u) {
            if (u.chief && u.chief.vacant)
              innerVac.push({ id: u.chief.id, unit: u.name,
                title: u.chief.title });
            (u.deputies || []).forEach(function (d) {
              if (d.vacant) innerVac.push({ id: d.id, unit: u.name,
                title: d.title });
            });
          });
          var cols = (view.colleagues || []).filter(function (c) {
            return c.name && !c.isPlayer;
          });
          if (innerVac.length && cols.length >= 2) {
            vac = { post: innerVac[0].unit + innerVac[0].title,
              dept: innerVac[0].unit, title: innerVac[0].title };
            slotId = innerVac[0].id;
            cands = cols.slice(0, 2).map(function (c) {
              return { id: c.id, name: c.name, fit: c.ability,
                favor: c.favor, faction: c.faction, slot: c.slot,
                title: c.title, unit: c.unit, rosterKey: view.key };
            });
          }
        }
        if (!vac && slots.length && view.candidates && view.candidates.length >= 2) {
          var openSlots = slots.filter(function (sl) {
            return !(exclude && exclude[sl.id]);
          });
          if (!openSlots.length) return null;
          var pick = openSlots[Math.floor(I.hash((core.seed || 1) +
            '|stateVac|' + month) * openSlots.length) % openSlots.length];
          vac = { post: pick.label.replace(/（.职空缺）$/, ''),
            dept: pick.unit, title: pick.title };
          slotId = pick.id;
          cands = view.candidates.slice().sort(function (a, b) {
            return (b.ability || 0) - (a.ability || 0);
          }).slice(0, 2).map(function (c) {
            return { id: c.id, name: c.name, fit: c.ability,
              favor: c.favor, faction: c.faction, slot: 'candidate',
              title: c.title, unit: c.unit, rosterKey: view.key };
          });
        }
      } catch (e) { /* 名册不可用时不出空缺件 */ }
    }
    if (!vac || !vac.post) return null;
    if (!cands || cands.length < 2) return null;
    var a = cands[0], b = cands[1];
    core.stateSlotVacancySince = core.stateSlotVacancySince || {};
    if (!core.stateSlotVacancySince[slotId])
      core.stateSlotVacancySince[slotId] = month;
    return {
      entityId: slotId,
      /* 候选人联动账：id/好感/派系与名册同源，定案选项点名
       * 时好感真写回（此前只上屏好感甲乙，选谁都不动账）。 */
      candidates: [a, b].map(function (c) {
        return { id: c.id || null, name: c.name,
          title: c.title || '候选人', unit: c.unit || '',
          slot: c.slot || 'candidate', role: null,
          favor: c.favor != null ? c.favor : null,
          ability: c.fit != null ? c.fit : (c.ability || null),
          faction: c.faction || null, origin: c.origin || null,
          rosterKey: c.rosterKey || null };
      }).filter(function (c) { return c.id; }),
      signature: slotId + '|' + a.name + '|' + b.name,
      slots: {
        '空缺': vac.post,
        '空缺月数': Math.max(1, month - core.stateSlotVacancySince[slotId] + 1),
        '候选甲': a.name, '候选乙': b.name,
        '能力甲': Math.round(a.fit != null ? a.fit : (a.ability || 0)),
        '能力乙': Math.round(b.fit != null ? b.fit : (b.ability || 0)),
        '好感甲': Math.round(a.favor != null ? a.favor : 50),
        '好感乙': Math.round(b.favor != null ? b.favor : 50),
        '派系甲': a.faction || (a.origin === '上级机关下派' ? '改革派' : '本土派'),
        '派系乙': b.faction || (b.origin === '上级机关下派' ? '改革派' : '本土派'),
        '人名': a.name,
        '部门': vac.dept || profile.deptName || profile.dept || ''
      }
    };
  }

  function revisitSource(core, profile, state, exclude) {
    var month = Math.max(1, core.month || 1);
    var org = MC.orgState ? MC.orgState(core) : (core.org || {});
    var appts = (org.appointments || []).filter(function (a) {
      return a && a.month && month - a.month >= 3 &&
        !(exclude && exclude[a.id]);
    });
    var handled = (core.matters || []).filter(function (m) {
      return m.choice && m.choice.label && m.choice.month &&
        !(exclude && exclude[m.id]) &&
        month - m.choice.month >= 2 && m.channel !== 'state-slot' &&
        m.kind !== 'project' && m.source !== 'routine-briefing' &&
        (!m.seatProfileId || m.seatProfileId === profile.id);
    }).sort(function (a, b) { return b.choice.month - a.choice.month; });
    var last = (core.stateSlotLast || {}).revisit;
    var useAppt = appts.length && (!handled.length || month % 2 === 0);
    if (useAppt) {
      var ap = appts[appts.length - 1];
      if (last && last.entityId === ap.id && month - last.month < 6 &&
          handled.length) useAppt = false;
      else return {
        sourceType: 'appointment',
        entityId: ap.id,
        signature: ap.id + '|' + Math.floor((month - ap.month) / 6),
        slots: {
          '原事项': ap.post + '任命',
          '上次决定': '任命' + ap.name + '任' + ap.post,
          '间隔月': month - ap.month,
          '当前值': '任职评价' + Math.round(ap.fit || 0) + '分',
          '目标值': '80分',
          '人名': ap.name, '项目': ap.post,
          '部门': ap.dept || profile.deptName || ''
        }
      };
    }
    var m = handled.filter(function (x) {
      return !last || last.entityId !== x.id || month - last.month >= 6;
    })[0] || handled[0];
    if (!m) return null;
    var proj = m.projectId && I.project ? I.project(core, m.projectId) : null;
    return {
      sourceType: 'handled-matter',
      entityId: m.id,
      signature: m.id + '|' + Math.floor((month - m.choice.month) / 3),
      slots: {
        '原事项': m.title,
        '上次决定': m.choice.label,
        '间隔月': month - m.choice.month,
        '当前值': proj ? '项目进度' + Math.round(proj.progress || 0) + '%'
          : '风险账' + Math.round((core.ledgers || {}).risk || 0),
        '目标值': proj ? '进度100%' : '风险账压到30以下',
        '人名': personName(core, 'revisit|' + m.id),
        '项目': proj ? proj.name : m.title,
        '部门': profile.deptName || profile.dept || ''
      }
    };
  }

  var SOURCES = { project: projectSource, vacancy: vacancySource,
    revisit: revisitSource };

  function fill(text, slots, profile, core) {
    var pp = MC.placeProfileFor ? MC.placeProfileFor(profile) : {};
    var all = Object.assign({
      '地名': String(pp.place || profile.place || '').replace(/(县|市|省|镇|街道)$/, ''),
      '部门': profile.deptName || profile.dept || profile.title || '',
      '人名': personName(core, 'stateSlot|' + profile.id)
    }, slots || {});
    return String(text || '').replace(/\{([^}]+)\}/g, function (m, k) {
      return all[k] != null && all[k] !== '' ? String(all[k]) : m;
    });
  }

  /* 既有机制件计入占槽：项目节点/组织空缺/交接回访/已生成状态件。 */
  function mechanismOpenCount(core, profile) {
    var month = Math.max(1, core.month || 1);
    return (I.openMatters ? I.openMatters(core) : []).filter(function (m) {
      if (m.seatProfileId && m.seatProfileId !== profile.id) return false;
      if (MC.isMeetingMatter && MC.isMeetingMatter(m)) return false;
      if (m.channel === 'state-slot') return true;
      /* 只算当月新机制件：陈年未入箱件不永久堵占槽（它进箱时
       * 场景供给已按未结件扣预算）。 */
      if (m.createdMonth !== month) return false;
      return m.kind === 'project-node' ||
        m.channel === 'handover' || !!m.org;
    }).length;
  }

  MC.ensureStateSlotSupply = function (core, profile, state) {
    var lib = ST.content && ST.content.sceneState;
    if (!profile || profile.idle) return [];
    var month = Math.max(1, core.month || 1);
    var tier = tierOf(profile);
    var target = MC.stateSlotTarget(profile);
    var need = target - mechanismOpenCount(core, profile);
    if (need <= 0) return [];
    /* 专属专项节点先占 1 槽（状态机阶段到点才出件，无专项座位
     * 或阶段未到点返回空，通用三类照常补满占槽目标）。 */
    var campaignCreated = [];
    if (MC.ensureSpecialCampaignSupply) {
      try {
        campaignCreated = MC.ensureSpecialCampaignSupply(core, profile,
          state) || [];
      } catch (e) { campaignCreated = []; }
      need -= campaignCreated.length;
      if (need <= 0) return campaignCreated;
    }
    if (!lib) return campaignCreated;
    var kinds = ['project', 'vacancy', 'revisit'];
    var rot = month % kinds.length;
    kinds = kinds.slice(rot).concat(kinds.slice(0, rot));
    /* 项目节点触发当月优先占槽，不等轮转轮到 project。 */
    var projTrig = (MC.projectsForProfile
      ? MC.projectsForProfile(core, profile) : (core.projects || []))
      .some(function (p) {
        return p && MC.projectStateTrigger(p, month) &&
          !((core.stateSlotProjectTriggers || {})[p.id + '|' +
            MC.projectStateTrigger(p, month)]);
      });
    if (projTrig)
      kinds = ['project'].concat(kinds.filter(function (k) {
        return k !== 'project'; }));
    var used = I.careerUsed ? I.careerUsed(core).seed : {};
    var created = [];
    /* 中央座位走中央专属状态池（2026-12-25 wang：中央件质量
     * 优先；4+4回退只改部委定额，状态池口径保留）：通用池是
     * 施工现场尺度，赶工夜班/巡查电箱套部长科员都没人样。
     * 中央池未建时不回落通用池凑数。 */
    var central = profile.band === 'central' ||
      profile.affairBand === 'central';
    /* 高层占槽3供给保证：三类各一不够时同类出第二件（不同
     * 项目/空缺/回访实体），不编新类型、不复演同实体。 */
    var usedEntities = {};
    var kindRounds = kinds.concat(kinds);
    for (var ki = 0; ki < kindRounds.length && created.length < need; ki++) {
      var kind = kindRounds[ki];
      var pool = central
        ? lib[kind] && lib[kind].central && lib[kind].central[tier]
        : lib[kind] && lib[kind][tier];
      if (!pool || !pool.length) continue;
      var src = null;
      try {
        src = SOURCES[kind](core, profile, state, usedEntities);
      } catch (e) { src = null; }
      if (src && usedEntities[src.entityId]) continue;
      if (!src) continue;
      var last = (core.stateSlotLast || {})[kind];
      if (last && last.signature === src.signature &&
          month - last.month < 2) continue;
      /* 回访选件按来源分池：任职评价/后备类人事件只配任命来源，
       * 已办事项来源不出人事件，免{人名}任职评价与原事项对不上。 */
      var poolUse = pool;
      if (kind === 'revisit' && src.sourceType) {
        var personScene = /任职评价|后备干部|任期评价|干部调整回访/;
        poolUse = pool.filter(function (scene) {
          var isPerson = personScene.test(scene[0] + scene[1]);
          return src.sourceType === 'appointment' ? true : !isPerson;
        });
        if (!poolUse.length) poolUse = pool;
      }
      var order = poolUse.map(function (scene) {
        var i = pool.indexOf(scene);
        var seedId = 'state-' + kind + '-' +
          (central ? 'central-' : '') + tier + '-' + (i + 1);
        var u = used[seedId] || { count: 0, last: 0 };
        return { scene: scene, no: i + 1, seedId: seedId,
          count: u.count || 0, last: u.last || 0,
          tie: I.hash((core.seed || 1) + '|stateSlot|' + kind + '|' +
            src.entityId + '|' + seedId) };
      }).sort(function (a, b) {
        return a.count - b.count || a.last - b.last || a.tie - b.tie;
      });
      var pick = order[0];
      var scene = pick.scene;
      var scale = tier === 'team' ? 4 : tier === 'leader' ? 3 : 2;
      var options = scene[2].map(function (o, idx) {
        var label = fill(o[0], src.slots, profile, core);
        var strategy = MC.sceneStrategyFor
          ? MC.sceneStrategyFor(label, idx) : 'robust';
        var effects = MC.sceneEffectsFor
          ? MC.sceneEffectsFor(label, strategy, scale, scene[0], profile)
          : { perf: 75 };
        if (kind === 'project' && src.project) {
          var pf = { robust: { progress: 3, quality: 4, support: 3, debt: 1 },
            aggressive: { progress: 7, quality: -4, support: -5, debt: 6, risk: 6 },
            harmonious: { progress: 1, quality: 3, support: 4, debt: -2 },
            delay: { progress: -2, quality: -3, support: -5, risk: 5 } }[strategy];
          effects.project = Object.assign({ id: src.project.id }, pf);
        }
        var pe = MC.panelEffectFor
          ? MC.panelEffectFor(label, strategy, profile) : null;
        /* 家业标注（效应行 scene[4]）与场景库同口径落账。 */
        var household = strategy === 'delay' || !MC.householdEffectFor
          ? null : MC.householdEffectFor(scene[4], idx);
        if (household) { pe = pe || {}; pe.household = household; }
        return { label: label, receipt: fill(o[1], src.slots, profile, core),
          strategy: strategy, effects: effects, panelEffect: pe,
          /* 候选人好感写回：选项点名候选甲/乙才作用于该人，
           * 不点名的程序性选项不动好感（favorEffectsFor 点名
           * 口径；此处过滤掉未点名时的首位兜底）。 */
          favorEffects: (src.candidates && MC.favorEffectsFor &&
            src.candidates.some(function (c) {
              return label.indexOf(c.name) >= 0;
            })) ? MC.favorEffectsFor(label, strategy, src.candidates)
            : null };
      });
      var matter = MC.createMatter(core, {
        seedId: pick.seedId,
        title: fill(scene[0], src.slots, profile, core),
        body: fill(scene[1], src.slots, profile, core),
        source: 'state-slot', channel: 'state-slot',
        inboxSourceKind: 'state-slot-' + kind, kind: 'matter',
        stateSlot: { kind: kind, tier: tier, no: pick.no,
          entityId: src.entityId, signature: src.signature,
          trigger: src.trigger || null },
        projectId: src.project ? src.project.id : null,
        seatProfileId: profile.id, seatProfile: I.clone ? I.clone(profile) : profile,
        seat: { profileId: profile.id, line: profile.line,
          band: profile.band, kind: profile.kind, scope: profile.scope },
        seedLine: profile.line, portfolioLine: profile.line,
        identityClass: tier === 'team' ? 'team' : 'line',
        place: profile.place || null,
        actors: [{ role: 'responsible-seat', name: profile.title },
          { role: 'counterparty', name: src.slots['人名'] || '' }],
        context: { object: src.slots['项目'] || src.slots['空缺'] ||
            src.slots['原事项'] || scene[0],
          sticking: scene[3], resource: '状态账与定额槽位',
          decisionObject: fill(scene[0], src.slots, profile, core),
          deadlineText: '本月内', form: 'state-' + kind,
          domain: 'state-' + kind },
        conflictKey: 'state|' + kind + '|' + src.entityId,
        skeletonKey: 'state|' + kind + '|' + tier + '|' + pick.no,
        weight: tier === 'team' ? 2 : 1,
        urgency: 82, impact: tier === 'team' ? 78 : 68,
        deadlineMonth: month + 1,
        resources: { attention: 1 }, attentionCost: 1,
        linkage: { tags: [], linked: true, condText: scene[3],
          effectText: scene[4], endowment: [] },
        options: options
      });
      if (src.candidates && src.candidates.length)
        matter.linkedPersons = src.candidates;
      if (I.recordRepetition) I.recordRepetition(core, matter);
      core.stateSlotLast = core.stateSlotLast || {};
      core.stateSlotLast[kind] = { entityId: src.entityId,
        signature: src.signature, month: month,
        progress: src.project ? (src.project.progress || 0) : null };
      if (kind === 'project' && src.trigger && src.project) {
        core.stateSlotProjectTriggers =
          core.stateSlotProjectTriggers || {};
        core.stateSlotProjectTriggers[src.project.id + '|' +
          src.trigger] = month;
        var mm = /^milestone-(\d+)$/.exec(src.trigger);
        if (mm) src.project.lastStateMilestone = +mm[1];
      }
      core.supplyLog = core.supplyLog || [];
      core.supplyLog.push({ month: month, profileId: profile.id,
        seedId: pick.seedId, seedLine: profile.line,
        supplyClass: 'state-slot', proto: kind, fresh: true });
      usedEntities[src.entityId] = true;
      created.push(matter);
    }
    return campaignCreated.concat(created);
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
