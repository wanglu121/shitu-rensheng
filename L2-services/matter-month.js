/* 事务核心拆分文件：议程装配/后果链/归档绩效进月 [MC-20]~[MC-21]。
 * 与 matter-core.js 同属 MC 命名空间，私有符号经 MC._i（下文 I）共享；
 * 加载顺序见 index.html（原 [MC] 区块序），勿单独调序。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};
  /* ===== [MC-20] 议程装配与后果链 ===== */
  /* 定额会议补额（2026-12-25 wang：负责人6+1、班子6+2；4件
   * 事务+4次会议只给副国及以上，中央部委老规矩）：现有班子/
   * 组织会议供给先行，不足的补开本单位办公会（负责人）或班子
   * 会议（班子成员），议题带财政盘子真数字，人事议题继续挂
   * 既有会议不另加。科员无会议（含中央部委科员）。议题按生涯
   * 序号轮转，池子抽遍才复演（旧口径按月取模，4 场同月同题）。 */
  MC.ensureQuotaMeetings = function (core, profile, state) {
    var quota = MC.quotaForProfile ? MC.quotaForProfile(profile) : null;
    if (!quota || !quota.meetings) return [];
    var month = Math.max(1, core.month || 1);
    var openMeetings = I.openMatters(core).filter(function (m) {
      return MC.isMeetingMatter(m) && m.seatProfileId === profile.id &&
        m.createdMonth >= month - 0 && !m.required &&
        !(m.meeting && m.meeting.quotaExempt);
    });
    var need = quota.meetings - openMeetings.length;
    if (need <= 0) return [];
    var fv = null;
    if (state && ST.svc.panel && ST.svc.panel.fiscalView) {
      try { fv = ST.svc.panel.fiscalView(state); } catch (e) { fv = null; }
    }
    var fvIncome = fv && (fv.monthlyIncome != null ? fv.monthlyIncome
      : fv.monthIncome);
    var fvSurplus = fv && (fv.monthlySurplus != null ? fv.monthlySurplus
      : fv.monthSurplus);
    var fiscalText = fv && typeof fv.balance === 'number'
      ? '财政余额' + fv.balance.toFixed(1) + '亿元、月收入' +
        fvIncome.toFixed(1) + '亿元、月结余' +
        (fvSurplus >= 0 ? '+' : '') + fvSurplus.toFixed(1) +
        '亿元、债务率' + Math.round(fv.debtRatio) + '%。'
      : '';
    /* 会议议题真状态优先（此前定额会议全是静态议题轮转，项目
     * 异常、空缺、债务压力摆在面板上，会议却议通用题）：项目
     * 触发（新立项/异常/里程碑/验收）> 人事空缺 > 财政压力，
     * 无真议题才轮转静态池。同实体议题记账不连月复演。 */
    var stateTopics = [];
    core.meetingTopicEntities = core.meetingTopicEntities || {};
    function topicSeen(key) {
      var m0 = core.meetingTopicEntities[key];
      return m0 && month - m0 < 3;
    }
    var meetProjects = (MC.projectsForProfile
      ? MC.projectsForProfile(core, profile) : (core.projects || []))
      .filter(function (x) { return x && x.name; });
    meetProjects.sort(function (a, b) {
      var ta = MC.projectStateTrigger ? MC.projectStateTrigger(a, month) : null;
      var tb = MC.projectStateTrigger ? MC.projectStateTrigger(b, month) : null;
      return (tb ? 1 : 0) - (ta ? 1 : 0) ||
        ((b.risk || 0) + (b.debt || 0)) - ((a.risk || 0) + (a.debt || 0));
    });
    meetProjects.forEach(function (proj) {
      var trig = MC.projectStateTrigger
        ? MC.projectStateTrigger(proj, month) : null;
      if (!trig || topicSeen('project|' + proj.id + '|' + trig)) return;
      var trigText = { 'new-project': '新立项投入与节点安排',
        anomaly: '异常处置与续投安排', acceptance: '建成验收与运营安排',
        failed: '烂尾清算与责任核验' }[trig] ||
        ('到达' + trig.replace('milestone-', '') + '%节点后的投入安排');
      stateTopics.push({ key: 'state-project-' + proj.id,
        domain: 'project', meeting: 'gov', subject: proj.name,
        title: proj.name + trigText,
        body: fiscalText + proj.name + '进度' +
          Math.round(proj.progress || 0) + '%、质量' +
          Math.round(proj.quality || 0) + '、债务指数' +
          Math.round(proj.debt || 0) + '、风险' +
          Math.round(proj.risk || 0) + '、支持' +
          Math.round(proj.support || 0) +
          '。续投、缩规模还是停缓，会上表决后按结果落项目账。',
        entityType: 'project', entityId: proj.id, trigger: trig,
        risk: Math.max(50, Math.min(90, proj.risk || 60)) });
    });
    var orgSt = MC.orgState ? MC.orgState(core) : (core.org || {});
    var vacQ = orgSt.agendaQueue && orgSt.agendaQueue.vacancy;
    /* 空缺队列带原座位章：同属地换座位（局长升副县长）旧队列
     * 不得借新座位会议上会，座位对不上就不出状态议题。 */
    if (vacQ && vacQ.post &&
        !(orgSt.agendaQueue.seatProfileId &&
          orgSt.agendaQueue.seatProfileId !== profile.id) &&
        !topicSeen('vacancy|' + vacQ.post))
      stateTopics.push({ key: 'state-vacancy', domain: 'personnel',
        meeting: 'party', subject: vacQ.post + '空缺',
        title: vacQ.post + '空缺补齐安排',
        body: vacQ.post + '空缺待补，考察与补齐顺序会上定；' +
          '具体人选表决走人事议题挂会，不在此件预定人选。',
        entityType: 'vacancy', entityId: vacQ.post, risk: 58 });
    /* 冷却查账键须与记账键一致：记账是 entityType|entityId
     * （fiscal|fiscal-stress），此前查裸键 fiscal-stress 永远
     * 查不到，债务会议月月霸屏、3 月冷却形同虚设。 */
    if (fv && ((fv.debtRatio || 0) >= 90 ||
        (fvSurplus != null && fvSurplus < 0)) &&
        !topicSeen('fiscal|fiscal-stress'))
      stateTopics.push({ key: 'state-fiscal-stress', domain: 'fiscal',
        meeting: 'gov', subject: '债务与月结余压力',
        title: '债务与月结余压力处置',
        body: fiscalText + '债务率与月结余已到压力区，压支出、缓项目' +
          '还是置换债务，会上表决后按结果入财政账。',
        entityType: 'fiscal', entityId: 'fiscal-stress', risk: 78 });
    /* 会议议题只来自政策/项目链条上游就绪实体（调研起草征求
     * 意见后审议、论证后立项、建成后验收、发布后督查），
     * 不再按来文类型模板凭空生成。 */
    if (MC.advanceChains) MC.advanceChains(core, profile, state, quota);
    var chainTopics = MC.chainMeetingTopics ? MC.chainMeetingTopics(core, profile) : [];
    var created = [];
    /* 高配两场会议上下级各一场（兼职双重身份）：第一场上级
     * 班子会议（team），第二场下级班子会议（line）。 */
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    /* 议题轮转序号按座位+会议侧记生涯账：池子抽遍才复演，
     * 同月多场不重题。 */
    core.quotaMeetingTopicSeq = core.quotaMeetingTopicSeq || {};
    function pickTopic(pool, sideKey) {
      if (!pool || !pool.length) return null;
      var k = profile.id + '|' + sideKey;
      var seq = core.quotaMeetingTopicSeq[k] || 0;
      core.quotaMeetingTopicSeq[k] = seq + 1;
      return pool[seq % pool.length];
    }
    var chainUsedThisRound = false;
    for (var i = 0; i < need; i++) {
      var isTeam = quota.tier === 'team';
      var slot = openMeetings.length + i;
      var gaopeiUpper = !!gaopei && slot % 2 === 0;
      /* 副国及以上 4 场：政议局常委会/政务院常务/政议局全体/
       * 政务院常务；其余班子党委/政府侧交替。中央部委负责人
       * 1 场办公会仍走中央部门议题池（质量口径保留）。 */
      var centralTeamSides = ['party', 'gov', 'bureau', 'gov'];
      var centralDept = !quota.viceNational && !isTeam &&
        (profile.band === 'central' || profile.affairBand === 'central');
      var topic = null, meetingSide = gaopei
        ? (gaopeiUpper && /政府|政务院/.test(gaopei.upperMeeting || '')
          ? 'gov' : 'party')
        : quota.viceNational
        ? centralTeamSides[slot % centralTeamSides.length]
        : slot % 2 ? 'gov' : 'party';
      /* 班子定额会议议题从该层级议题池轮换（议题真分化，不再
       * 四个通用议题打转）；党委/政府侧按议题本身。中央部委
       * 负责人走中央部门会议议题池（本部办公会尺度）。
       * 状态议题与链条议题轮换、不长期堵死：单会议座位两类
       * 都有时按座位账逐月交替（状态月/链条月）；多会议座位
       * 最后一格留给链条（本轮还没排上链条时），免得项目/
       * 债务状态议题把政策审议、立项验收长期挤出会议。 */
      var chainFirst = false;
      if (stateTopics.length && chainTopics.length) {
        if (need === 1) {
          core.meetingTopicRotation = core.meetingTopicRotation || {};
          var rotSeq = core.meetingTopicRotation[profile.id] || 0;
          core.meetingTopicRotation[profile.id] = rotSeq + 1;
          chainFirst = rotSeq % 2 === 1;
        } else if (i === need - 1 && !chainUsedThisRound) {
          chainFirst = true;
        }
      }
      if (chainFirst && chainTopics.length) {
        topic = chainTopics.shift();
        meetingSide = topic.meeting || meetingSide;
        chainUsedThisRound = true;
      }
      if (!topic && stateTopics.length) {
        var st0 = stateTopics.shift();
        topic = { key: st0.key, domain: st0.domain, title: st0.title,
          subject: st0.subject || null,
          body: st0.body, entityType: st0.entityType,
          entityId: st0.entityId, trigger: st0.trigger || null,
          risk: st0.risk, sourceKind: 'state-' + st0.entityType };
        meetingSide = st0.meeting || meetingSide;
        core.meetingTopicEntities[st0.entityType + '|' + st0.entityId +
          (st0.trigger ? '|' + st0.trigger : '')] = month;
      }
      if (!topic && chainTopics.length) {
        topic = chainTopics.shift();
        meetingSide = topic.meeting || meetingSide;
        chainUsedThisRound = true;
      }
      if (!topic) {
        /* 定额会议是下限不是上限（负责人6+1/班子6+2/副国4+4，
         * wang 定额全办）：链条管线吞吐（政策6月2会、项目建设期
         * 长）供不满班子2场/月时不能缺会空箱。真状态/链条议题
         * 优先，耗尽后以本座位在建项目真值调度兜底（进度/质量/
         * 债务/风险/支持全真数，同项目3月内不重复调度），
         * 不凭空编议题；无项目可调度时才轮转本层级议题池。 */
        var dispatch = meetProjects.filter(function (proj) {
          return !topicSeen('project|' + proj.id + '|dispatch');
        })[0] || null;
        if (dispatch) {
          core.meetingTopicEntities['project|' + dispatch.id +
            '|dispatch'] = month;
          topic = { key: 'state-project-dispatch-' + dispatch.id,
            domain: 'project', subject: dispatch.name,
            title: dispatch.name + '推进调度',
            body: fiscalText + dispatch.name + '进度' +
              Math.round(dispatch.progress || 0) + '%、质量' +
              Math.round(dispatch.quality || 0) + '、债务指数' +
              Math.round(dispatch.debt || 0) + '、风险' +
              Math.round(dispatch.risk || 0) + '、支持' +
              Math.round(dispatch.support || 0) +
              '。本月节点、续投排序与责任分工会上调度，' +
              '表决后按结果落项目账。',
            entityType: 'project', entityId: dispatch.id,
            trigger: 'dispatch',
            risk: Math.max(50, Math.min(90, dispatch.risk || 60)),
            sourceKind: 'state-project' };
        } else if (I.meetingTopicsFor) {
          var poolKind = centralDept ? 'central-dept'
            : quota.viceNational ? 'central'
            : (I.teamKind ? I.teamKind(profile) : profile.band);
          var pool = I.meetingTopicsFor(poolKind) || [];
          var sidePool = pool.filter(function (t) {
            return t.meeting === meetingSide;
          });
          var picked = pickTopic(sidePool.length ? sidePool : pool,
            poolKind + '|' + meetingSide);
          if (picked) topic = { key: picked.key, domain: picked.domain,
            title: picked.title, subject: picked.title,
            body: fiscalText + (I.fillText
              ? I.fillText(picked.body, core, profile) : picked.body),
            risk: picked.risk, sourceKind: 'quota-pool' };
        }
      }
      if (!topic) continue;
      var gaopeiName = gaopei ? (gaopeiUpper ? gaopei.upperMeeting
          : gaopei.lowerMeeting) : null;
      var name = gaopei ? gaopeiName +
          (/会议$/.test(gaopeiName) ? '' : '会议')
        : isTeam && I.meetingNameFor
        ? I.meetingNameFor(profile, meetingSide)
        : (profile.deptName || profile.title || '本单位') +
          (quota.tier === 'staff' ? '处务会' : '办公会');
      var matter = MC.createMatter(core, {
        seedId: 'quota-meeting-' + month + '-' + profile.id + '-' +
          (openMeetings.length + i),
        title: name + '：' + topic.title, body: topic.body,
        source: 'quota-meeting', channel: 'quota-meeting',
        inboxSourceKind: 'quota-meeting', kind: 'matter',
        isMeeting: true,
        meeting: { name: name, unit: !isTeam,
          topic: { key: topic.key + '-' + month, title: topic.title,
            domain: topic.domain, meeting: meetingSide,
            risk: topic.risk || 55, quality: 0,
            proposerRole: topic.domain === 'personnel' ? 'org' : null,
            entityType: topic.entityType || null,
            entityId: topic.entityId || null,
            trigger: topic.trigger || null,
            sourceKind: topic.sourceKind || null,
            chainId: topic.chainId || null,
            chainKind: topic.chainKind || null,
            subject: topic.subject || null,
            chainStage: topic.chainStage || null } },
        projectId: topic.entityType === 'project' ? topic.entityId : null,
        seatProfileId: profile.id, seatProfile: I.clone(profile),
        seedLine: profile.line, topic: topic.title,
        /* 班子定额会议是班子身份，负责人办公会与高配下级会议
         * 是条线（下级）身份。 */
        identityClass: isTeam && (!gaopei || gaopeiUpper) ? 'team' : 'line',
        place: profile.place,
        actors: [{ role: 'responsible-seat', name: profile.title }],
        context: { object: topic.title, sticking: '排序未定',
          resource: '会议议程', opponent: '各口子',
          decisionObject: topic.title, deadlineText: '本月内',
          form: 'quota-meeting', domain: topic.domain },
        conflictKey: 'quota-meeting|' + topic.key + '|' + month,
        skeletonKey: 'quota-meeting',
        weight: 1, urgency: 70, impact: 60,
        deadlineMonth: month + 1,
        resources: { attention: 1 }, attentionCost: 1,
        options: (function () {
          var baseOpts = I.teamOptions ? I.teamOptions('meeting',
            { object: topic.title, domain: topic.domain, tier: quota.tier,
              subject: topic.subject || null,
              chainKind: topic.chainKind || null,
              chainStage: topic.chainStage || null })
            : null;
          if (baseOpts && topic.entityType === 'project') {
            var pfx = { robust: { progress: 3, quality: 4, support: 3, debt: 1, risk: -3 },
              aggressive: { progress: 7, quality: -4, support: -5, debt: 6, risk: 6 },
              harmonious: { progress: 1, quality: 3, support: 4, debt: -2, risk: -1 },
              delay: null };
            baseOpts.forEach(function (o) {
              if (pfx[o.strategy])
                o.projectVoteEffect = Object.assign(
                  { id: topic.entityId }, pfx[o.strategy]);
            });
          }
          return baseOpts;
        })() || [
          { label: '会前沟通后上会', strategy: 'robust',
            effects: { perf: 86, trust: 1, team: 1, rep: 1, risk: -2 } },
          { label: '直接上会表决', strategy: 'aggressive',
            effects: { perf: 74, trust: 1, team: -3, rep: 0, risk: 3 } },
          { label: '专题协调后上会', strategy: 'harmonious',
            effects: { perf: 80, trust: 1, team: 2, rep: 0, risk: -1 } },
          { label: '暂缓上会补材料', strategy: 'delay',
            effects: { perf: 50, trust: -2, team: 0, rep: -2, risk: 4 } }
        ]
      });
      created.push(matter);
    }
    return created;
  };

  MC.buildAgenda = function (core, profileOrState) {
    var profile = null;
    if (profileOrState && profileOrState.post) profile = MC.seatProfileFor(profileOrState);
    else if (profileOrState) profile = MC.seatProfileFor(profileOrState);
    if (!profile) profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId) || MC.SEAT_PROFILES['county-mca-chief'];
    if (MC.applyDualIdentityProfile) profile = MC.applyDualIdentityProfile(profile);
    core.seatProfileId = profile.id; core.seatProfile = profile;
    if (!core.month) core.month = 1;
    /* 身份切换（条线主官升常委兼部长等）即使 profile id 相同，
     * standing/teamRole/line 变了也要重建当月议程构成。乡镇内设
     * 办公室互调（社会事务办↔经济发展办）profile id/标题/属地全同，
     * 必须把 inner/dept/kind 与场景原型纳入签名，否则旧议程缓存
     * 会把上一办公室的供给带进新座位。 */
    var sceneProto = MC.scenePrototypeFor ? MC.scenePrototypeFor(profile) : null;
    var profileSignature = [profile.id, profile.standing ? 'standing' : 'plain',
      profile.teamRole || '', profile.line || '', profile.title || '',
      profile.place || '', profile.inner || '', profile.deptName || '',
      profile.kind || '', profile.platformType || profile.platform || '',
      sceneProto ? sceneProto.line + '/' + sceneProto.key + ':' +
        (sceneProto.filter || '') +
        (sceneProto.parts ? '+' + sceneProto.parts.map(function (pt) {
          return pt.proto.line + '/' + pt.proto.key + ':' +
            (pt.proto.filter || '');
        }).join('+') : '') : '',
      profile.teamScenario ? JSON.stringify(profile.teamScenario) : ''].join('|');
    /* 议程缓存带供给版本号：旧版本议程（旧档持久化的事项与选项）
     * 不再原样返回，重建当月议程；已办清单与已耗精力保留，
     * 不让玩家重办或白耗。供给口径变更时递增 AGENDA_VERSION。 */
    var preservedAgenda = null;
    if (core.agenda && core.agenda.month === core.month &&
        core.agenda.version === MC.AGENDA_VERSION &&
        (!core.agenda.profileId || core.agenda.profileId === profile.id) &&
        (!core.agenda.profileSignature || core.agenda.profileSignature === profileSignature)) {
      return core.agenda.matterIds.map(function (id) { return MC.findMatter(core, id); })
        .filter(function (m) { return m && m.channel !== 'adaptation'; });
    }
    if (core.agenda && core.agenda.month === core.month) {
      core.supplyKey = null;
      preservedAgenda = { handledMatterIds: (core.agenda.handledMatterIds || []).slice(),
        meetingHandledIds: (core.agenda.meetingHandledIds || []).slice(),
        attentionUsed: core.agenda.attentionUsed || 0,
        attentionBudget: core.agenda.attentionBudget };
    }
    var dual = MC.dualIdentityFor ? MC.dualIdentityFor(profile) : null;
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    var centralChief = ['chairman','premier'].indexOf(MC.playerTeamRole(profile)) >= 0;
    /* 离任交接：座位切换先快照旧座位项目/积压/风险/关系账
     * （赶在项目改名、班子重建之前），到期回访进新座位收件箱，
     * 身份按新座位配比槽位（双重/高配/主官占班子槽，条线占条线槽）。 */
    if (MC.detectSeatSwitch) MC.detectSeatSwitch(core, profile);
    var firstMonth = core.month === 1;
    MC.ensureAdaptationSupply(core);
    var channelIdentity = (dual || gaopei || MC.isLeadershipProfile(profile)) ? 'team' : 'line';
    if (firstMonth) {
      if (MC.ensureLineProjects && !centralChief) MC.ensureLineProjects(core, profile);
    }
    /* 班子名册每月确保：座位池接管后双重/班子供给不再顺带建班子，
     * 身份切换（未入常→入常）也要把 playerRole 更新到新席位。 */
    if (MC.isLeadershipProfile(profile) || dual || gaopei) MC.ensureTeam(core, profile);
    {
    /* 预生成场景库接管（部门条线原型 + 乡镇/街道/各级班子/中央
     * 座位池，matter-scene.js）：命中座位普通收件箱按定额只抽成品
     * 场景（科员4、负责人6+1会议、班子6+2会议、副国及以上4+4），旧拼接供给
     * （种子/状态/非条线/干部实体/属地科员/班子填充/双重配比）
     * 停供不混供；项目节点/突发/交接/回报/必办/组织议题等机制
     * 通道保留。未命中座位（高配、中央非四原型席位等）旧供给不变。 */
    if (sceneProto && MC.purgeLegacySupplyForScene)
      MC.purgeLegacySupplyForScene(core, profile, sceneProto);
    if (!sceneProto && MC.purgeSceneSupplyForLegacy)
      MC.purgeSceneSupplyForLegacy(core, profile);
    /* 纵向组织玩法：空缺低频触发，占收件箱一格（主官占会议格）；
     * 先于各供给生成，种子/场景/班子供给按剩余格数补位不超箱。 */
    if (MC.ensureOrgSupply) MC.ensureOrgSupply(core, profile);
    if (MC.ensureHandoverSupply) MC.ensureHandoverSupply(core, profile, channelIdentity);
    /* 村/社区干部实体：镇街主官每月1件会议外协调占属地槽位，
     * 镇街科员每2月1件；双重身份镇街成员在双重供给内占条线槽。 */
    var agendaKind = I.teamKind(profile);
    if (!sceneProto && (agendaKind === 'town' || agendaKind === 'street') && !dual && !gaopei) {
      var cadreCadence = profile.seat === 'staff' ? 2 : 1;
      var cadreThisMonth = core.matters.some(function (m) {
        return m.channel === 'grassroots-cadre' && m.createdMonth === core.month &&
          m.seatProfileId === profile.id; });
      if (!cadreThisMonth && core.month % cadreCadence === 0)
        MC.createGrassrootsCadreMatter(core, profile, 'line');
    }
    /* 非条线渠道（条线座位）：占条线种子槽位，种子供给自动减量。
     * 主官/双重/高配的非条线在各自供给配额内生成。 */
    if (!sceneProto && !dual && !gaopei && !MC.isLeadershipProfile(profile) &&
        MC.nonLineDue(core, profile))
      MC.createNonLineMatter(core, profile, 'line');
    /* 积压真实触发：反复未入箱/逾期升级的条线事项排入升级队列，
     * 下月以交叉/主官升级形态回到玩家面前，带原事项引用。场景库座位
     * 不排升级队列（升级件是旧拼接文本，场景件积压走必办派生）。 */
    if (!sceneProto) I.openMatters(core).forEach(function (m) {
      if (!I.escalationEligible(m)) return;
      if ((m.deferrals || 0) >= 3)
        MC.queueEscalation(core, m, 'backlog',
          '已连续' + m.deferrals + '个月没排进议程，承办单位和群众都在等说法', 1);
      else if (m.status === 'escalated' && m.deadlineMonth < core.month)
        MC.queueEscalation(core, m, 'overdue',
          '已超过期限仍未办结，上级督查已经挂牌', 1);
    });
    if (MC.ensureLineProjects && !centralChief) MC.ensureLineProjects(core, profile);
    if (!gaopei && MC.isLeadershipProfile(profile) && MC.ensureLeadershipProjects)
      MC.ensureLeadershipProjects(core, profile);
    MC.ensureProjectMatters(core);
    /* 状态驱动供给先行：项目/债务/指标/积压/日历/冲突语法/NPC
     * 到点生成，池子供给按剩余预算补位（开局与外部冲击兜底）。
     * 场景库座位停状态/班子/属地旧供给，收件箱由场景库抽满。 */
    if (!sceneProto) {
      MC.ensureStateDrivenSupply(core, profile, dual, gaopei);
      if (gaopei) MC.ensureGaopeiSupply(core, profile);
      else if (dual) MC.ensureDualSupply(core, profile);
      else if (MC.ensureLeadershipSupply) MC.ensureLeadershipSupply(core, profile);
      if (MC.ensureTerritorialStaffSupply) MC.ensureTerritorialStaffSupply(core, profile);
    }
    /* 状态件占槽（项目节点/人事空缺/回访核验整段手写、真状态填槽）：
     * 先于场景抽件生成占定额槽（科员1/负责人班子2，既有机制件计入），
     * 场景库按剩余定额补位。 */
    if (MC.ensureStateSlotSupply) MC.ensureStateSlotSupply(core, profile,
      profileOrState && profileOrState.post ? profileOrState : null);
    if (sceneProto) {
      MC.ensureSceneSupply(core, profile, sceneProto,
        profileOrState && profileOrState.post ? profileOrState : null);
    } else if (gaopei || centralChief) {
      /* 高配收件箱由高配供给装满，不用条线旧种子填箱；中央主官
       * （主席/总理）已由中央座位池接管，此处仅库未加载时兜底。 */
    } else if (dual && ['town','street'].indexOf(dual.teamKind) >= 0) {
      /* 基层双重身份条线事务走村/社区落点池，不再用县级种子填箱。 */
    } else if (dual) {
      var lineDeficit = Math.max(0, dual.mix.line - I.dualOpenCounts(core, profile).line);
      var transferredLines = [];
      (dual.transferredBlocks || []).forEach(function (b) {
        (b.lines || []).forEach(function (l) {
          if (transferredLines.indexOf(l) < 0) transferredLines.push(l); }); });
      if (dual.teamKind === 'central') {
        /* 中央双重身份条线槽走中央尺度专属供给，不用部委运营种子。 */
        MC.ensureCentralDualLineSupply(core, profile, dual, lineDeficit);
      } else {
        MC.ensureSeedSupply(core, profile, profileOrState && profileOrState.post ? profileOrState : null,
          { freshCap: lineDeficit, identityClass: 'line', dualRole: dual.role,
            transferredLines: transferredLines });
      }
    } else {
      MC.ensureSeedSupply(core, profile, profileOrState && profileOrState.post ? profileOrState : null);
    }
    /* 定额会议先补额，人事议题再挂会：座位池接管后班子会议只剩
     * 定额会议，须先开出来人事议题才能挂进既有会议不新增卡；
     * 部门主官无会议供给则召开局长办公会，主官无会议排队满
     * 1 个月召开人事专题会。须在各供给之后、装箱之前。 */
    if (MC.ensureQuotaMeetings) MC.ensureQuotaMeetings(core, profile,
      profileOrState && profileOrState.post ? profileOrState : null);
    if (MC.attachOrgMeetingAgenda) MC.attachOrgMeetingAgenda(core, profile);
    /* 班子补箱在会议补额之后：补箱预算按定额总箱算，会议已占格
     * 不再重复补会议把事项挤出装箱。 */
    if (!sceneProto && MC.ensureLeadershipFill) MC.ensureLeadershipFill(core, profile);
    }
    var month = core.month;
    var routineSeed = 'routine-' + month;
    if (!core.matters.some(function (m) { return m.seedId === routineSeed; })) {
      var routine = MC.createRoutine(core, { seedId: routineSeed,
        title: (profile.lineName || profile.title) + '日常运行监测',
        body: (profile.lineName || profile.title) + '职责范围日常运行指标监测，正常办结，异常才升级议程。',
        metric: Math.round(core.ledgers.risk), threshold: 70 });
      MC.settleRoutine(core, routine);
    }
    /* 任职变动后旧座位未结事项移交继任者，不串到新座位议程。 */
    core.matters.forEach(function (m) {
      if (profile.place && m.place && m.place !== profile.place &&
          m.createdMonth < month && m.channel === 'state-driven' &&
          ['closed', 'failed'].indexOf(m.status) < 0) {
        m.status = 'closed'; m.updatedMonth = month;
        m.history.push({ month: month, from: null, to: 'closed',
          reason: '任职变动，旧属地状态事项移交继任者' });
      }
    });
    I.openMatters(core).forEach(function (m) {
      /* 突发分型清退：crisis 是属地处置件，换座位移交继任者
       * 关闭，不跟人进新座位弹窗；围猎/说情绑人（考坚守本心）
       * 保留跟人走。无类别的旧突发按 crisis 属地型处理。 */
      var suddenCat = (m.sudden && m.sudden.category) ||
        (m.nonLine && m.nonLine.category) || null;
      if ((m.interrupt || m.sudden) &&
          suddenCat !== 'temptation' && suddenCat !== 'pleading' &&
          ((m.seatProfileId && m.seatProfileId !== profile.id) ||
           (m.place && profile.place && m.place !== profile.place))) {
        MC.transition(core, m, 'closed',
          '任职变动，属地突发移交继任者处置');
      }
      /* 旧座位未结件一律移交继任者，不分生成月份：同月换座位时
       * 旧座位当月件（科员股级件/其回报件/必办）此前因
       * createdMonth===month 且同属地漏过清退、purge 又豁免
       * 回报/必办，科员视角卡直进县长议程（座位错配）。
       * 交接回访件绑玩家履历、围猎说情绑人，不在此清退。 */
      if ((m.kind === 'matter' || m.kind === 'project-node') && m.seatProfileId &&
          m.seatProfileId !== profile.id && m.channel !== 'handover' &&
          !m.interrupt && !m.sudden) {
        MC.transition(core, m, 'closed', '任职变动，事项移交继任者');
      }
      if (dual && m.dualRole && m.dualRole !== dual.role && m.createdMonth < month) {
        MC.transition(core, m, 'closed', '身份切换，事项移交继任者');
      }
      /* 本座位项目节点不移交：班子/中央座位的链条与领导项目
       * seedLine 是承办条线（办公厅/组织/宣传…），与座位 line
       * 不同是常态；此前按 seedLine 清退，节点件先占满状态槽/
       * 事项预算再被关掉，整月事项格空箱（主席第19月实测）。
       * 只清退别的座位残留的项目节点。 */
      if (m.kind === 'project-node' && m.seedLine && m.seedLine !== profile.line &&
          m.seatProfileId !== profile.id &&
          !(dual && dual.lines.indexOf(m.seedLine) >= 0) &&
          MC.identityClassOf(core, m) !== 'team' &&
          !(m.team && m.team.leadershipProject)) {
        MC.transition(core, m, 'closed', '项目与当前任职不一致，移交该部门负责人');
      }
    });
    if (!sceneProto && MC.ensureLeadershipFill) MC.ensureLeadershipFill(core, profile);
    /* 必办派生（轻版）：恶化候选每月至多派生1件——排序最前、
     * 不能交办暂缓、不亲自定案不能进下月；已有必办未清不派生新的。 */
    var openNow = I.openMatters(core);
    if (!openNow.some(function (m) { return m.required && !m.interrupt; })) {
      var reqCand = openNow.filter(function (m) {
        return m.requiredCandidate && !m.requiredDone && !m.interrupt && !m.sudden &&
          !MC.isMeetingMatter(m) &&
          ['inbox','active','escalated'].indexOf(m.status) >= 0;
      }).sort(function (a, b) {
        return (b.deterioration || 0) - (a.deterioration || 0) ||
          b.urgency - a.urgency || a.createdMonth - b.createdMonth;
      })[0];
      if (reqCand) {
        reqCand.required = true; reqCand.requiredCandidate = false;
        reqCand.attentionCost = 0;
        if (reqCand.resources) reqCand.resources.attention = 0;
        reqCand.requiredMonth = month;
        reqCand.urgency = 100;
        /* 必办标题只留事项名（卡面已有必办重标），去框架前缀堆叠。 */
        reqCand.title = reqCand.title.replace(/^必办：/, '')
          .replace(/^(暂缓后矛盾升级|处置失控|未办完|退回后出现新分歧)：/, '');
        var rctx = MC.matterContext ? MC.matterContext(reqCand) : {};
        /* opponent 多是违规/推诿一方，不是催办主体，不能写成对方催办；
         * 正文只说卡点、期限与拖下去的后果，原正文的框架首句一并去掉，
         * 只留新情况与核对项，避免同一骨架说两遍。 */
        reqCand.body = '这件已拖到不能再拖：' +
          (rctx.sticking || '关键环节') + '仍未定，' +
          (rctx.deadlineText || '本月内') + '不定，' +
          (reqCand.requiredReason || '矛盾还会扩大') +
          '。不占亲办件数，但须你亲自定。' +
          reqCand.body
            .replace(/^上次交办的「[^」]*」回报：[^。]*。/, '')
            .replace(/^[^。]*处置失控：[^。]*。/, '')
            .replace(/^[^。]*把[^。]*扩大成新争议[^。]*。/, '');
        reqCand.history.push({ month: month, from: reqCand.status,
          to: reqCand.status, reason: '恶化派生必办：' + (reqCand.requiredReason || '') });
      }
    }
    /* 突发层不进普通候选池：不占收件箱格、不挤普通事项。
     * 座位门（兜底）：带 seatProfileId 且非本座位的未结件不进
     * 本座位议程——清退漏网（无 kind/渠道豁免/旧档残留）也不
     * 许把股级科员件装进班子箱；交接回访绑履历除外。 */
    var candidates = I.openMatters(core).filter(function (m) {
      return !m.interrupt && !m.sudden &&
        !(m.seatProfileId && m.seatProfileId !== profile.id &&
          m.channel !== 'handover') &&
        !(profile.place && m.place && m.place !== profile.place &&
        m.channel === 'state-driven');
    }).slice().sort(function (a, b) {
      function score(m) {
        return (m.required ? 10000 : 0) + (m.interrupt ? 1000 : 0) + (m.status === 'awaiting_authorization' ? 500 : 0) +
          (m.meeting && m.meeting.topic ? 40 : 0) +
          (m.context && m.context.chain ? 70 : 0) +
          m.urgency + m.impact / 5 + m.deferrals * 6 +
          Math.max(0, month - m.deadlineMonth) * 22 + (m.status === 'escalated' ? 18 : 0);
      }
      return score(b) - score(a) || a.createdMonth - b.createdMonth || a.id.localeCompare(b.id);
    });
    /* 第7步：buildAgenda 返回收件箱而非亲自办理清单。收件箱按几选几
     * 装满（科员5选3/内设副职6选3/主官6选4/班子正职8选4），亲办
     * 件数只在亲自决策时扣减。高配兼下级班子正职（如副市长兼县委
     * 书记）座位档是副职，但配比合计 8 件，按班子正职 8 选 4 装箱，
     * 不让配比被 6 件箱截断。 */
    var quotaSpec = MC.quotaForProfile ? MC.quotaForProfile(profile)
      : MC.PICK_SPECS.leader;
    /* 高配装箱按班子6+2，但临江是副国4+4（wang 2026-12-29
     * 定版），不许被高配覆盖降回班子定额——此前临江会议
     * 定额生成4场、装箱封顶2场，靠兜底遍才进3场。 */
    if (gaopei && !quotaSpec.viceNational) quotaSpec = MC.PICK_SPECS.team;
    var budget = quotaSpec.quota;
    core.attention = budget;
    var inboxSize = quotaSpec.inbox;
    var returnCap = profile.returnCap == null ? Math.floor(inboxSize * 0.34) : profile.returnCap;
    var selected = [], selectedReturns = 0, selectedCross = 0;
    /* 分类构成约束（不做标签配额）：任一粗分类至多占半箱，
     * 必办豁免；供给不足的兜底遍放行保满箱。 */
    var categoryCap = Math.max(2, Math.ceil(inboxSize / 2));
    var selectedCategory = {};
    var selectedOptionGroups = {};
    var selectedObjectKeys = {};
    function optionGroupKey(m) {
      var opts = MC.optionsForMatter(m) || [];
      return opts.map(function (o) { return o.label; }).join('|');
    }
    var selectedMeetings = 0;
    function trySelect(m, allowReturn, allowCross, allowDupObject, allowDupOptionGroup, allowCategoryOverflow) {
      if (selected.indexOf(m) >= 0 || selected.length >= inboxSize) return false;
      /* 会议定额封顶（负责人1/班子2/副国及以上4/科员0），必办与人事挂会豁免；
       * 最后一遍 allowCategoryOverflow 时放行保满箱。 */
      if (MC.isMeetingMatter(m) && !m.required && !allowCategoryOverflow &&
          !(m.meeting && m.meeting.quotaExempt) &&
          selectedMeetings >= quotaSpec.meetings) return false;
      /* 同月选项组全同只进一件（2026-12-21 wang：点开几件选项
       * 一字不差）。供给侧已跳过同组续扫；只有候选池确实耗尽、
       * 箱子仍不满的最后一遍才放行，满箱优先于空位。 */
      var ogKey = optionGroupKey(m);
      if (ogKey && selectedOptionGroups[ogKey] && !allowDupOptionGroup) return false;
      /* 同月同对象同卡点也只进一件（回报件与新件撞同一决策对象时
       * 交办/暂缓标签全同）；供给不足的兜底遍才放行保满箱。 */
      var mctx = m.context || {};
      var objKey = mctx.object ? I.shortNounText(mctx.object, 12) + '|' +
        I.shortNounText(mctx.sticking, 10) : '';
      if (objKey && selectedObjectKeys[objKey] && !allowDupObject)
        return false;
      var mCategory = MC.categoryOf(m);
      if (!m.required && !allowCategoryOverflow &&
          (selectedCategory[mCategory] || 0) >= categoryCap) return false;
      var isReturn = MC.isReturnMatter(m);
      var isCross = !!(m.adapter && m.adapter.crossLineRole);
      if (isReturn && !allowReturn && selectedReturns >= returnCap) return false;
      if (isCross && !allowCross && selectedCross >= 1) return false;
      selected.push(m);
      if (MC.isMeetingMatter(m) && !(m.meeting && m.meeting.quotaExempt)) selectedMeetings += 1;
      selectedCategory[mCategory] = (selectedCategory[mCategory] || 0) + 1;
      if (ogKey) selectedOptionGroups[ogKey] = true;
      if (objKey) selectedObjectKeys[objKey] = true;
      if (isReturn) selectedReturns += 1;
      if (isCross) selectedCross += 1;
      return true;
    }
    if ((dual || gaopei) && !sceneProto) {
      /* 双重身份按 3/2/1、高配按上级/下级/交叉配比装箱：
       * 先非回报、再回报，类内按优先级；回报不冲破配比。
       * 座位池接管的双重身份班子成员不套配比（事项全由座位池
       * 定额供给，会议另计），走普通装箱。 */
      var mixCaps = dual ? { line: dual.mix.line,
          team: dual.mix.team + quotaSpec.meetings, cross: dual.mix.cross } :
        { line: gaopei.mix.lower, team: gaopei.mix.upper, cross: gaopei.mix.cross };
      var selectedIdentity = { line: 0, team: 0, cross: 0 };
      function trySelectDual(m, allowReturn, allowDupObject,
          allowDupOptionGroup, allowCategoryOverflow) {
        var cls = MC.identityClassOf(core, m);
        if (selectedIdentity[cls] >= mixCaps[cls]) return false;
        if (!trySelect(m, allowReturn, false, allowDupObject,
            allowDupOptionGroup, allowCategoryOverflow)) return false;
        selectedIdentity[cls] += 1;
        return true;
      }
      candidates.forEach(function (m) { if (!MC.isReturnMatter(m)) trySelectDual(m, false); });
      candidates.forEach(function (m) { if (MC.isReturnMatter(m)) trySelectDual(m, false); });
      /* 配比优先于回报上限：回报上限被某一类回报占满时，未满的身份槽
       * 先用同类回报补（临江 cross 曾被 line 回报挤掉、team 回报靠
       * 无配比兜底占位），最后才无配比填箱保满箱。未满身份槽的
       * 放宽遍（同对象/同选项组/分类超额）也先于无配比兜底，
       * 免得定额会议等 team 件挤掉下级/交叉槽。 */
      candidates.forEach(function (m) { trySelectDual(m, true); });
      candidates.forEach(function (m) { trySelectDual(m, true, true, false, true); });
      candidates.forEach(function (m) { trySelectDual(m, true, true, true, true); });
      candidates.forEach(function (m) { trySelect(m, true, true, false); });
      candidates.forEach(function (m) { trySelect(m, true, true, true, false, true); });
      candidates.forEach(function (m) { trySelect(m, true, true, true, true, true); });
    } else {
      candidates.forEach(function (m) { if (!MC.isReturnMatter(m)) trySelect(m, false, false); });
      candidates.forEach(function (m) { if (MC.isReturnMatter(m)) trySelect(m, false, false); });
      /* 供给确实不足时才用超额回报填满，避免空箱；正常供给下回报占比<35%。
       * 同对象重复只在最后一遍、箱子仍不满时放行。 */
      candidates.forEach(function (m) { trySelect(m, true, true, false); });
      candidates.forEach(function (m) { trySelect(m, true, true, true, false, true); });
      candidates.forEach(function (m) { trySelect(m, true, true, true, true, true); });
    }
    /* 议程顺序：必办最前、联动链件靠前（链要本人定案才咬合，
     * 不能总排在亲办额度之后被自动交办吞掉），其余保持装箱序。 */
    selected = selected.map(function (m, i) { return { m: m, i: i }; })
      .sort(function (a, b) {
        function rank(x) { return x.m.required ? 0 :
          (x.m.context && x.m.context.chain) ? 1 : 2; }
        return rank(a) - rank(b) || a.i - b.i;
      }).map(function (x) { return x.m; });
    var composition = { freshSeed: 0, carryover: 0, projectNode: 0, routineAnomaly: 0,
      dispositionReturn: 0, consequence: 0, authorization: 0, emergency: 0, team: 0, other: 0,
      channel: { nonLine: 0, grassrootsCadre: 0, handover: 0 },
      category: {},
      identity: { line: 0, team: 0, cross: 0 },
      state: { driven: 0, consequenceChain: 0, briefingAuto: 0 } };
    selected.forEach(function (m) {
      if (!m.inboxSourceKind) {
        m.inboxSourceKind = m.interrupt ? 'emergency' :
          m.status === 'awaiting_authorization' ? 'authorization' :
          m.source === 'project-node' ? 'project-node' :
          m.source === 'routine' ? 'routine-anomaly' :
          m.createdMonth === month ? 'fresh-seed' : 'carryover';
      }
      if (m.inboxMonth !== month) {
        if (m.createdMonth < month && m.inboxSourceKind === 'fresh-seed') m.inboxSourceKind = 'carryover';
        if (m.inboxSourceKind === 'disposition-return' && !(m.returnCount > 0) &&
            !(m.handling && m.handling.returnMonth === month)) m.inboxSourceKind = 'carryover';
        m.inboxMonth = month;
      }
      /* 新鲜口径：当月新生成且非回报/项目节点/日常异常的事项
       * 都算新鲜（联动链、人事议题等机制件当月生成也是新件，
       * 不能因无 channel 落进 other 把新鲜占比算低）。 */
      var key = m.inboxSourceKind === 'project-node' ? 'projectNode' :
        m.inboxSourceKind === 'routine-anomaly' ? 'routineAnomaly' :
        m.inboxSourceKind === 'disposition-return' ? 'dispositionReturn' :
        /^team-/.test(m.inboxSourceKind || '') ? 'team' :
        m.createdMonth === month ? 'freshSeed' :
        composition.hasOwnProperty(m.inboxSourceKind) ? m.inboxSourceKind : 'other';
      composition[key] += 1;
      if (/^nonline-/.test(m.inboxSourceKind || '')) composition.channel.nonLine += 1;
      if (m.inboxSourceKind === 'grassroots-cadre') composition.channel.grassrootsCadre += 1;
      if (/^handover-/.test(m.inboxSourceKind || '')) composition.channel.handover += 1;
      composition.identity[MC.identityClassOf(core, m)] += 1;
      var compCat = MC.categoryOf(m);
      composition.category[compCat] = (composition.category[compCat] || 0) + 1;
      if (m.channel === 'state-driven') composition.state.driven += 1;
      if (MC.isConsequenceChainMatter(m)) composition.state.consequenceChain += 1;
      if (!m.identityClass) m.identityClass = MC.identityClassOf(core, m);
    });
    composition.state.briefingAuto = (core.stateDriven &&
      core.stateDriven.briefingAuto || []).filter(function (b) {
        return b.month === month && b.profileId === profile.id; }).length;
    var freshThisMonth = (core.supplyLog || []).filter(function (x) {
      return x.month === month && x.profileId === profile.id;
    }).length;
    var deferredMatters = [];
    candidates.forEach(function (m) {
      if (selected.indexOf(m) >= 0) {
        if (['inbox','escalated'].indexOf(m.status) >= 0) MC.transition(core, m, 'active', '进入本月议程');
      } else {
        m.deferrals += 1;
        if (MC.isReturnMatter(m)) m.deadlineMonth = Math.max(m.deadlineMonth, month + 1);
        m.urgency = I.clamp(m.urgency + 6, 0, 100);
        deferredMatters.push(m);
        m.history.push({ month: month, from: m.status, to: m.status, reason: '收件箱已满，本月未入箱延期' });
        if (m.deadlineMonth < month && m.status !== 'escalated') {
          MC.transition(core, m, 'escalated', '超过期限仍未进入收件箱');
        }
      }
    });
    var deferredFresh = deferredMatters.filter(function (m) { return !MC.isReturnMatter(m); });
    if (deferredFresh.length) {
      MC.applyLedger(core, { matterIds: deferredFresh.map(function (m) { return m.id; }),
        source: 'agenda-deferral',
        reason: deferredFresh.length + '件事项收件箱已满本月未入箱延期：' +
          deferredFresh.map(function (m) { return m.title; }).join('、'),
        effects: { risk: Math.min(0.3, 0.1 * deferredFresh.length) } });
    }
    /* 简报标题带机关名（审计5）：复合身份（高配/兼职）用规范化
     * 全称，其余用真实机关名，不再裸标题「副总理运行简报」。
     * 简报按月单件（seedId 不带座位）：同月换座位时旧座位简报
     * （公安局运行简报）此前原样留在县长箱、第2月才换名——
     * 现按当前座位同步标题/座位账，旧座位已阅知的重开未阅。 */
    var briefingHead = (profile.gaopei || /兼/.test(profile.title || '')) ?
      profile.title :
      (profile.deptName && !/(秘书长|书记|主任|部长|院长|所长|检察长)$/.test(profile.deptName) ?
        profile.deptName : (profile.dept || profile.title));
    var briefing = core.matters.filter(function (m) {
      return m.seedId === 'briefing-' + month;
    })[0];
    if (!briefing) {
      briefing = MC.createMatter(core, {
        seedId: 'briefing-' + month, title: briefingHead + '运行简报', body: '',
        source: 'routine-briefing', status: 'monitoring', weight: 0.5,
        seatProfileId: profile.id,
        actors: [{ role: 'routine-system', name: '日常运行监测' }],
        resources: { attention: 0 },
        options: [{ label: '阅知简报，按既定节奏推进', strategy: 'briefing', effects: { perf: 80, perfWeight: 0.5 } }]
      });
    } else if (briefing.seatProfileId !== profile.id ||
        briefing.title !== briefingHead + '运行简报') {
      briefing.title = briefingHead + '运行简报';
      if (briefing.status === 'closed') {
        briefing.status = 'monitoring'; briefing.choice = null;
        briefing.handledMonth = null; briefing.handling = null;
      }
      briefing.seatProfileId = profile.id;
      briefing.updatedMonth = month;
    }
    /* 突发层生成在普通装箱之后：供给与几选几计数完全不受影响。 */
    MC.maybeGenerateSudden(core, profile);
    var incidentIds = core.matters.filter(function (m) {
      if (!((m.interrupt || m.sudden) &&
        ['inbox','active','escalated'].indexOf(m.status) >= 0)) return false;
      /* 属地型突发（crisis）只弹本座位的；围猎/说情绑人保留。 */
      var cat = (m.sudden && m.sudden.category) ||
        (m.nonLine && m.nonLine.category) || null;
      if (cat === 'temptation' || cat === 'pleading') return true;
      return !(m.seatProfileId && m.seatProfileId !== profile.id) &&
        !(m.place && profile.place && m.place !== profile.place);
    }).map(function (m) { return m.id; });
    /* 择岗当月预算沿用裁剪（外部测试 P2-1）：旧座位用量原样带入
     * 新座位会 used>budget、余量归零。按新预算裁剪 used；预算因
     * 换座位变小且旧用量已满时再让 1 件，保证新座位当月至少能
     * 亲办 1 件，不整月只能交办。 */
    var preservedUsed = 0;
    if (preservedAgenda) {
      preservedUsed = Math.min(preservedAgenda.attentionUsed, budget);
      if (preservedAgenda.attentionBudget != null &&
          preservedAgenda.attentionBudget > budget && preservedUsed >= budget)
        preservedUsed = Math.max(0, budget - 1);
    }
    core.agenda = { month: month, version: MC.AGENDA_VERSION,
      matterIds: selected.map(function (m) { return m.id; }),
      incidentIds: incidentIds,
      requiredIds: selected.filter(function (m) { return m.required; })
        .map(function (m) { return m.id; }),
      briefingId: briefing.id,
      attentionUsed: preservedUsed,
      attentionRemaining: Math.max(0, budget - preservedUsed),
      handledMatterIds: preservedAgenda ? preservedAgenda.handledMatterIds : [],
      /* 会议分区计数真源：事件/会议子 tab 待处理数由此派生。 */
      meetingTotal: selected.filter(function (m) {
        return MC.isMeetingMatter(m) &&
          !(m.meeting && m.meeting.quotaExempt); }).length,
      meetingHandledIds: preservedAgenda ?
        preservedAgenda.meetingHandledIds.filter(function (id) {
          return selected.some(function (m) { return m.id === id; });
        }) : [],
      profileId: profile.id, profileSignature: profileSignature, attentionBudget: budget,
      quotaTier: quotaSpec.tier, matterQuota: quotaSpec.matters,
      meetingQuota: quotaSpec.meetings,
      inboxSize: inboxSize, inboxCount: selected.length, composition: composition,
      categoryCap: categoryCap,
      freshSeedCount: freshThisMonth,
      stateDrivenCount: composition.state.driven,
      consequenceChainCount: composition.state.consequenceChain,
      briefingAutoCount: composition.state.briefingAuto,
      backlogCount: Math.max(0, candidates.length - selected.length) };
    return selected;
  };
  MC.processConsequences = function (core) {
    var fired = [];
    /* 后果重生座位门：后果在旧座位排下、到期时已换座位，
     * 不得按新座位盖章重生进新箱（移交/关闭）。交接回访绑
     * 履历、围猎说情绑人除外；账本类 effects 绑人照常入账。 */
    function seatMismatch(m) {
      if (!m || !m.seatProfileId || !core.seatProfileId) return false;
      if (m.seatProfileId === core.seatProfileId) return false;
      if (m.channel === 'handover') return false;
      var cat = (m.sudden && m.sudden.category) ||
        (m.nonLine && m.nonLine.category) || null;
      return cat !== 'temptation' && cat !== 'pleading';
    }
    (core.consequences || []).filter(function (c) {
      return c.status === 'pending' && c.dueMonth <= core.month;
    }).sort(function (a, b) { return a.dueMonth - b.dueMonth || a.id.localeCompare(b.id); })
    .forEach(function (c) {
      c.status = 'fired'; c.firedMonth = core.month;
      var payload = c.payload || {}, origin = c.originMatterId && MC.findMatter(core, c.originMatterId);
      if (payload.effects) MC.applyEffects(core, origin || { title: c.kind, weight: 0.5 }, { label: '后果到期', effects: payload.effects }, { source: 'consequence-due', reason: (origin ? origin.title : MC.consequenceLabel(c.kind)) + '后果到期：' + MC.consequenceLabel(c.kind) });
      if (payload.linkageNext) {
        var ringMatter = MC.createLinkageRing(core, payload.linkageNext);
        c.createdMatterId = ringMatter ? ringMatter.id : null;
      }
      if (payload.dispositionReturn) {
        var dm = MC.findMatter(core, payload.dispositionReturn.matterId);
        /* 后果回执只留紧凑摘要：整件 matter 副本无读者，300 个月时
         * 三类回执副本占存档约 0.77MB（consequences 本体仅约 53KB）。 */
        var dispR = MC.processDispositionReturn(core, dm, payload.dispositionReturn.action);
        c.dispositionResult = dispR ? { matterId: dm && dm.id,
          outcome: dispR.outcome || null, category: dispR.category || null } : null;
      }
      if (payload.seedId && !seatMismatch(origin)) {
        var allCurated = I.MCA_MATTERS.concat(MC.lineMatters('mca'), MC.lineMatters('justice'), MC.lineMatters('fin'));
        var seed = allCurated.filter(function (m) { return m.id === payload.seedId; })[0];
        if (seed) {
          var consequenceProfile = core.seatProfile || MC.seatProfileFor(core.seatProfileId) || MC.SEAT_PROFILES['county-mca-chief'];
          var createdResult = MC.adaptSeed(core, seed, consequenceProfile, { source: 'consequence' });
          var created = createdResult.matter;
          if (created) {
            MC.transition(core, created, 'active', '后果到期生成事项');
            c.createdMatterId = created.id;
          }
        }
      }
      if (payload.activateMatterId) {
        var target = MC.findMatter(core, payload.activateMatterId);
        if (target && seatMismatch(target) &&
            ['closed','failed'].indexOf(target.status) < 0) {
          /* 延期回箱是旧座位件：换座位后移交关闭，不激活进新箱。 */
          target.status = 'closed'; target.updatedMonth = core.month;
          target.history.push({ month: core.month, from: null,
            to: 'closed', reason: '任职变动，延期事项移交继任者' });
        } else if (target && payload.deferredReturn && ['closed','failed'].indexOf(target.status) < 0) {
          var dctx = I.matterContext(target);
          if (!target.originalTitle) { target.originalTitle = target.title; target.originalBody = target.body; }
          target.returnCount = (target.returnCount || 0) + 1;
          target.title = '延期后矛盾升级：' + dctx.object;
          target.body = '亲自选择延期后，' + dctx.opponent + '已经把' + dctx.sticking +
            '扩大到更多受影响方，' + dctx.resource + '的调整空间也被压缩。' +
            '这次只回一次，必须定' + dctx.decisionObject + '。' +
'';
          target.options = I.returnOptions(target, 'deferred');
          target.inboxSourceKind = 'consequence';
          target.followUpPending = false;
          if (target.status !== 'active') {
            var fromDeferred = target.status;
            target.status = 'active'; target.updatedMonth = core.month;
            target.history.push({ month: core.month, from: fromDeferred, to: 'active', reason: target.body });
          }
        } else if (target && target.status === 'escalated') MC.transition(core, target, 'active', '延期后果到期，重新进入议程');
        else if (target && target.status === 'inbox') MC.transition(core, target, 'active', '后果到期激活事项');
      }
      if (payload.authorizationMatterId) {
        var am = MC.findMatter(core, payload.authorizationMatterId);
        if (am && seatMismatch(am) &&
            ['closed','failed'].indexOf(am.status) < 0) {
          am.status = 'closed'; am.updatedMonth = core.month;
          am.history.push({ month: core.month, from: null,
            to: 'closed', reason: '任职变动，授权事项移交继任者' });
        } else if (am && am.status === 'awaiting_authorization') {
          var authR = MC.decideAuthorization(core, am);
          c.authorizationResult = { ok: !!(authR && authR.ok), matterId: am.id,
            result: authR && authR.authorization ? authR.authorization.result : null };
        }
      }
      if (payload.reactivateAuthorizationId) {
        var rm = MC.findMatter(core, payload.reactivateAuthorizationId);
        if (rm && seatMismatch(rm) &&
            ['closed','failed'].indexOf(rm.status) < 0) {
          rm.status = 'closed'; rm.updatedMonth = core.month;
          rm.history.push({ month: core.month, from: null,
            to: 'closed', reason: '任职变动，授权重议移交继任者' });
        } else if (rm && rm.status === 'escalated') {
          MC.transition(core, rm, 'awaiting_authorization', '补齐条件后重新进入授权程序');
          rm.authorization = null; MC.prepareAuthorization(core, rm);
          MC.scheduleConsequence(core, { originMatterId: rm.id, kind: 'authorization',
            dueMonth: core.month + 1, payload: { authorizationMatterId: rm.id } });
        }
      }
      if (payload.followUpMatterId) {
        /* 兼容旧后果：核验默认转监测/结案，不再以原题回箱。 */
        var fm = MC.findMatter(core, payload.followUpMatterId);
        if (fm && ['monitoring','implementing'].indexOf(fm.status) >= 0) {
          fm.followUpPending = false;
          fm.followUpCount = (fm.followUpCount || 0) + 1;
          MC.transition(core, fm, fm.status === 'implementing' ? 'monitoring' : 'closed', '核验完成，结果转入简报');
          core.resultLog = core.resultLog || [];
          core.resultLog.push({ month: core.month, matterId: fm.id, seedId: fm.seedId,
            title: fm.originalTitle || fm.title, outcome: 'verified-closed',
            label: '核验后结案', detail: '承办结果已经核验，事项结案并转入简报。' });
        }
      }
      if (payload.escalationClose) {
        /* 升级事项办结：后果链回写原事项并入账，绩效/政绩口径不变
         * （只记信任/班子/口碑/风险，不给点击政绩）。 */
        var escOrigin = MC.findMatter(core, payload.escalationClose.originMatterId);
        var escStrategy = payload.escalationClose.strategy;
        var escEffects = escStrategy === 'robust' ? { trust: 0.4, team: 0.5, rep: 0.3, risk: -0.8 } :
          escStrategy === 'harmonious' ? { trust: 0.1, team: 0.6, rep: 0.1, risk: -0.3 } :
          escStrategy === 'aggressive' ? { trust: 0.2, team: -0.6, rep: -0.2, risk: 0.6 } :
          { trust: -0.6, team: -0.4, rep: -0.5, risk: 1 };
        MC.applyLedger(core, { matterId: escOrigin ? escOrigin.id : null,
          source: 'escalation-close',
          reason: '升级事项《' + payload.escalationClose.title + '》办结，后果回写原事项《' +
            (escOrigin ? (escOrigin.originalTitle || escOrigin.title) : '原事项') + '》',
          effects: escEffects,
          riskEntry: escStrategy === 'delay' ? '升级事项仍拖延，原事项风险未闭环' : null });
        if (escOrigin) escOrigin.history.push({ month: core.month,
          from: escOrigin.status, to: escOrigin.status,
          reason: '升级事项办结（' + escStrategy + '），后果链闭环' });
        core.resultLog = core.resultLog || [];
        core.resultLog.push({ month: core.month,
          matterId: escOrigin ? escOrigin.id : null,
          seedId: escOrigin ? escOrigin.seedId : null,
          title: escOrigin ? (escOrigin.originalTitle || escOrigin.title) : payload.escalationClose.title,
          outcome: 'escalation-closed', label: '升级事项办结',
          detail: '《' + payload.escalationClose.title + '》已定案，原事项后果链闭环。' });
      }
      if (payload.nonLineExposure) {
        /* 围猎暴露结算：接受次数越多暴露概率越高；婉拒未报告
         * 低概率留尾巴。暴露入账：信任/口碑大跌、风险账、政绩追扣。 */
        var exp = payload.nonLineExposure;
        var expChance = exp.soft ? 0.1 : Math.min(0.75, 0.3 + 0.12 * (exp.acceptedCount || 1));
        var exposed = I.hash((core.seed || 20261218) + '|temptation|' + exp.matterId) < expChance;
        if (exposed) {
          /* 暴露查实生成廉政事实（审计阻断2）：点数随接受次数递增
           * （第1次10点，每多一次+3，封顶22），婉拒未报告被查实
           * 较轻（6点）。事实入队，syncAttrs/resolveInstance 落账
           * 后审查按事实定档，不再只扣账本数值。 */
          MC.queueDisciplineFact(core, {
            uid: 'fact:temptation-exposed:' + exp.matterId,
            nature: 'integrity',
            points: exp.soft ? 6 :
              Math.min(22, 10 + 3 * Math.max(0, (exp.acceptedCount || 1) - 1)),
            proven: true, mitigable: false,
            /* 实际收取金额随事实进司法累计（旧后果无 amount 时
             * 按 0 处理，不虚构）；单笔达 30 万标 criminal。 */
            amount: exp.amount > 0 ? exp.amount : undefined,
            criminal: (exp.amount || 0) >= MC.CRIMINAL_AMOUNT,
            note: (exp.soft ? '围猎婉拒未报告被核查查实：' :
              '接受围猎好处被核查查实（累计接受' + (exp.acceptedCount || 1) + '次' +
              (exp.amount > 0 ? '，收取' + I.amountText(exp.amount) : '') + '）：') +
              exp.title });
          var expClaw = Math.min(2, core.ledgers.achievement > 0 ? 1.5 : 0);
          MC.applyLedger(core, { matterId: exp.matterId, source: 'nonline-temptation-exposed',
            reason: '围猎暴露：核查查实《' + exp.title + '》利益输送，问责与追扣同步',
            effects: { trust: -4, team: -3, rep: -5, risk: 8 },
            achievement: expClaw > 0 && exp.projectId ? { amount: -expClaw,
              kind: 'project-failed-clawback', projectId: exp.projectId,
              account: 'leadership' } : null,
            riskEntry: '围猎暴露被核查查实' });
          core.resultLog = core.resultLog || [];
          core.resultLog.push({ month: core.month, matterId: exp.matterId, seedId: null,
            title: exp.title, outcome: 'temptation-exposed', label: '围猎暴露',
            detail: '核查查实利益输送，问责与政绩追扣同步入账。' });
        } else {
          core.resultLog = core.resultLog || [];
          core.resultLog.push({ month: core.month, matterId: exp.matterId, seedId: null,
            title: exp.title, outcome: 'temptation-unexposed', label: '核查未发现',
            detail: '本轮核查未发现问题，风险账仍在，下次接受暴露概率更高。' });
        }
      }
      if (payload.orgVerify && MC.verifyOrgAppointment)
        MC.verifyOrgAppointment(core, payload.orgVerify);
      if (payload.orgRecommend && ST.svc.orgRoster &&
          ST.svc.orgRoster.decideRecommend)
        ST.svc.orgRoster.decideRecommend(core,
          payload.orgRecommend.matterId);
      if (payload.teamFollowup && MC.createTeamFollowup &&
          !seatMismatch(origin) &&
          !(payload.teamFollowup.seatProfileId && core.seatProfileId &&
            payload.teamFollowup.seatProfileId !== core.seatProfileId) &&
          !(payload.teamFollowup.place && core.seatProfile &&
            core.seatProfile.place &&
            payload.teamFollowup.place !== core.seatProfile.place))
        c.createdMatterId = (MC.createTeamFollowup(core, payload.teamFollowup) || {}).id;
      if (payload.resultLog && origin) {
        core.resultLog = core.resultLog || [];
        core.resultLog.push({ month: core.month, matterId: origin.id, seedId: origin.seedId,
          title: origin.originalTitle || origin.title, outcome: payload.resultLog.outcome,
          label: payload.resultLog.label, detail: payload.resultLog.detail });
      }
      if (payload.transitionMatterId && payload.to) {
        var tm = MC.findMatter(core, payload.transitionMatterId);
        if (tm) {
          var transR = MC.transition(core, tm, payload.to, '后果到期：' + MC.consequenceLabel(c.kind));
          c.transitionResult = { ok: !!(transR && transR.ok), matterId: tm.id,
            to: payload.to, error: transR && transR.error || null };
        }
      }
      fired.push(c);
    });
    return fired;
  };
  /* 归档压缩（advanceMonth 每月调用，年末 closePerfYear 亦调用）：
   * 完整生涯不能把每件已结事项、每笔账和每项已到期后果永久留在存档里。
   * 保留最近24个月明细，更早的只留状态/来源/政绩汇总与紧凑供给历史
   * （月份、seed、conflict、skeleton），供重复审计；resultLog 同窗留
   * 计数，repetition 按冷却窗剪，careerUsed 只清只写不读的 optionGroup。 */
  /* ===== [MC-21] 归档压缩/绩效年/进月/月度供给与实例结算 ===== */
  /* 超期未结清扫（2026-12-22 存档膨胀修复）：交办/暂缓回报件回箱后
   * 若长期排不进议程（回报占比上限+新供给优先），deadline 又被每次
   * 延期顺延，逾期失败闸永远触发不了，active 存量无界累积（糊弄
   * 打法 360 月 263 件/2.7MB）。口径：未结事项 6 个月无状态推进
   * （updatedMonth 不动）即超期结案入账——上级收走/自然消解，留
   * resultLog 与账本后果；未结存量封顶 48 件，超额按最旧先结。
   * 必办/突发/项目/待到期后果引用/当月议程件不扫。认真打法回报件
   * 数月内必被处置，不受影响。 */
  MC.STALE_MATTER_MONTHS = 6;
  MC.OPEN_MATTER_CAP = 48;
  MC.sweepStaleMatters = function (core, pendingRefs) {
    var month = Math.max(1, core.month || 1);
    pendingRefs = pendingRefs || {};
    var agendaIds = {};
    if (core.agenda && core.agenda.month === month)
      (core.agenda.matterIds || []).forEach(function (id) { agendaIds[id] = true; });
    var open = (core.matters || []).filter(function (m) {
      return ['inbox','active','escalated','awaiting_authorization'].indexOf(m.status) >= 0 &&
        m.kind !== 'project' && !m.interrupt && !m.sudden && !m.required &&
        !pendingRefs[m.id] && !agendaIds[m.id];
    });
    var stale = open.filter(function (m) {
      return month - (m.updatedMonth || m.createdMonth || month) >= MC.STALE_MATTER_MONTHS;
    });
    var rest = open.filter(function (m) { return stale.indexOf(m) < 0; })
      .sort(function (a, b) {
        return (a.updatedMonth || a.createdMonth || 0) -
          (b.updatedMonth || b.createdMonth || 0);
      });
    var excess = rest.length > MC.OPEN_MATTER_CAP
      ? rest.slice(0, rest.length - MC.OPEN_MATTER_CAP) : [];
    var closing = stale.concat(excess);
    if (!closing.length) return 0;
    closing.forEach(function (m) {
      var from = m.status;
      m.status = 'closed'; m.updatedMonth = month;
      m.inboxSourceKind = 'closed-result';
      m.history = m.history || [];
      m.history.push({ month: month, from: from, to: 'closed',
        reason: '长期未结，上级收走督办结案' });
    });
    var n = closing.length;
    core.archive = core.archive || {};
    core.archive.staleClosed = (core.archive.staleClosed || 0) + n;
    core.resultLog = core.resultLog || [];
    core.resultLog.push({ month: month, matterId: closing[0].id,
      seedId: closing[0].seedId, title: closing[0].title,
      outcome: 'stale-closed', label: '长期未结收走督办',
      detail: n + '件事项长期未结，上级收走督办并结案留痕，拖延责任记入本月账。' });
    MC.applyLedger(core, { source: 'stale-matter-close',
      matterIds: closing.map(function (m) { return m.id; }),
      reason: n + '件事项长期未结，上级收走督办结案',
      effects: { trust: -Math.min(2, 0.2 * n), rep: -Math.min(3, 0.3 * n),
        risk: Math.min(4, 0.4 * n) },
      riskEntry: '长期未结事项被上级收走督办' });
    return n;
  };
  MC.archiveCore = function (core, keepMonths) {
    var month = Math.max(1, core.month || 1);
    var cutoff = month - (keepMonths == null ? 24 : keepMonths);
    core.archive = core.archive || { matters: 0, matterStatuses: {}, supplyHistory: [], ledgerEntries: 0,
      ledgerBySource: {}, achievementByKind: {}, riskEntries: 0,
      consequencesFired: 0, routineLog: 0, supplyLog: 0 };
    /* 待到期后果引用的事项不得归档：后果到期要 findMatter 回写原事项。
     * 引用口径覆盖 origin 与 payload 内全部事项 id 字段。 */
    var pendingRefs = {};
    (core.consequences || []).forEach(function (c) {
      if (c.status !== 'pending') return;
      var p = c.payload || {};
      [c.originMatterId, p.matterId, p.transitionMatterId, p.activateMatterId,
        p.followUpMatterId, p.authorizationMatterId, p.reactivateAuthorizationId,
        p.dispositionReturn && p.dispositionReturn.matterId,
        p.escalationClose && p.escalationClose.originMatterId,
        p.teamFollowup && p.teamFollowup.retryOf].forEach(function (id) {
        if (id) pendingRefs[id] = true;
      });
    });
    (core.consequences || []).forEach(function (c) {
      ['dispositionResult', 'authorizationResult', 'transitionResult'].forEach(function (k) {
        if (c[k] && c[k].matter) c[k] = { ok: c[k].ok !== false,
          matterId: c[k].matter.id || c.originMatterId || null,
          outcome: c[k].outcome || null, category: c[k].category || null };
      });
    });
    MC.sweepStaleMatters(core, pendingRefs);
    var archivedMatters = 0;
    core.matters = core.matters.filter(function (m) {
      /* 项目事项是 core.projects 的镜像，ensureProjectMatters 会按项目
       * 实体重建缺失镜像，单独归档只会复活且丢历史，故不归档（体积小，
       * 300 个月约 48KB）；项目实体本身承载运营核验与简报，同样保留。
       * implementing/monitoring 的非项目事项正常应在数月内转监测/结案，
       * 超过保留窗且无待到期后果引用即为无路可走的存量堵门件，一并归档。 */
      /* 已结事项明细只留 12 个月（简报/回访读近月，汇总与供给历史
       * 在归档计数里）；账本/日志仍按 keepMonths 窗。 */
      var oldClosed = ['closed','failed','implementing','monitoring'].indexOf(m.status) >= 0 &&
        m.kind !== 'project' && !pendingRefs[m.id] &&
        (m.updatedMonth || m.createdMonth || 1) < month - 12;
      if (!oldClosed) return true;
      archivedMatters += 1; core.archive.matters += 1;
      core.archive.matterStatuses[m.status] = (core.archive.matterStatuses[m.status] || 0) + 1;
      if (m.kind === 'matter' && ['mca-seed','justice-seed','fin-seed','curated-seed-adapter','consequence'].indexOf(m.source) >= 0)
        core.archive.supplyHistory.push([m.createdMonth, m.seedId, m.conflictKey, m.skeletonKey]);
      return false;
    });
    var archivedLedger = 0;
    core.ledgerEntries = core.ledgerEntries.filter(function (e) {
      if (e.month >= cutoff) return true;
      archivedLedger += 1; core.archive.ledgerEntries += 1;
      var row = core.archive.ledgerBySource[e.source] ||
        (core.archive.ledgerBySource[e.source] = { count: 0, trust: 0, team: 0, rep: 0, risk: 0, achievement: 0 });
      row.count += 1;
      ['trust','team','rep','risk','achievement'].forEach(function (k) { row[k] += e.delta[k] || 0; });
      if (e.perf && e.perf.identityClass) {
        core.archive.perfByIdentity = core.archive.perfByIdentity || {};
        var pb = core.archive.perfByIdentity[e.perf.identityClass] ||
          (core.archive.perfByIdentity[e.perf.identityClass] = { weighted: 0, weight: 0, count: 0 });
        pb.weighted += e.perf.score * e.perf.weight; pb.weight += e.perf.weight; pb.count += 1;
      }
      return false;
    });
    core.achievementLedger = core.achievementLedger.filter(function (e) {
      if (e.month >= cutoff) return true;
      var row = core.archive.achievementByKind[e.kind] ||
        (core.archive.achievementByKind[e.kind] = { count: 0, amount: 0 });
      row.count += 1; row.amount += e.amount;
      core.archive.achievementByAccount = core.archive.achievementByAccount || {};
      var account = e.account || (String(e.projectId || '').indexOf('leadership-') === 0 ? 'leadership' : 'line');
      core.archive.achievementByAccount[account] =
        (core.archive.achievementByAccount[account] || 0) + e.amount;
      return false;
    });
    core.riskLedger = core.riskLedger.filter(function (e) {
      if (e.month >= cutoff) return true;
      core.archive.riskEntries += 1;
      return false;
    });
    core.consequences = core.consequences.filter(function (c) {
      if (!(c.status === 'fired' && (c.firedMonth || c.dueMonth) < cutoff)) return true;
      core.archive.consequencesFired += 1;
      return false;
    });
    core.archive.handlingByAction = core.archive.handlingByAction || {};
    core.handlingLog = (core.handlingLog || []).filter(function (r) {
      if (r.month >= cutoff) return true;
      core.archive.handlingByAction[r.action] = (core.archive.handlingByAction[r.action] || 0) + 1;
      return false;
    });
    core.routineLog = core.routineLog.filter(function (r) {
      if (r.month >= cutoff) return true;
      core.archive.routineLog += 1;
      return false;
    });
    core.supplyLog = core.supplyLog.filter(function (r) {
      if (r.month >= cutoff) return true;
      core.archive.supplyLog += 1;
      return false;
    });
    /* resultLog 只被简报读最近 1 个月（累计办结无 UI 读者），保留窗外
     * 只留计数与 outcome 分布，不再整生涯累积（300 个月 1799 条/439KB）。 */
    var archivedResults = 0;
    core.archive.resultLog = core.archive.resultLog || 0;
    core.archive.resultByOutcome = core.archive.resultByOutcome || {};
    core.resultLog = (core.resultLog || []).filter(function (r) {
      if (r.month >= cutoff) return true;
      archivedResults += 1; core.archive.resultLog += 1;
      var oc = r.outcome || 'unknown';
      core.archive.resultByOutcome[oc] = (core.archive.resultByOutcome[oc] || 0) + 1;
      return false;
    });
    /* repetition 是冷却账：读者只判 month-last<span（cooldownHit 与供给
     * 预过滤，span=MC.COOLDOWN），窗外条目删之零玩法变化。种子兜底复用
     * 判 >=12 个月，落在 seed 冷却 24 个月窗内，不受影响。 */
    var prunedRepetition = 0;
    if (core.repetition) {
      Object.keys(MC.COOLDOWN).forEach(function (table) {
        var rows = core.repetition[table];
        if (!rows) return;
        var span = MC.COOLDOWN[table];
        Object.keys(rows).forEach(function (k) {
          if (month - rows[k] >= span) { delete rows[k]; prunedRepetition += 1; }
        });
      });
    }
    /* careerUsed 的 seed/kind/topic/form 是全生涯重复控制记忆（跨座位
     * 继承、36 个月半衰），不截断——截断会让多年前用过的种子与从未用过
     * 等同，违背全生涯防重复口径；其体积靠 optionGroup 清空控制：
     * 该表只写不读（选项组冷却走 repetition），存量整表清空留计数。 */
    var clearedOptionGroups = 0;
    if (core.careerUsed && core.careerUsed.optionGroup &&
        Object.keys(core.careerUsed.optionGroup).length) {
      clearedOptionGroups = Object.keys(core.careerUsed.optionGroup).length;
      core.archive.careerOptionGroupsCleared =
        (core.archive.careerOptionGroupsCleared || 0) + clearedOptionGroups;
      core.careerUsed.optionGroup = {};
    }
    return { cutoff: cutoff, matters: archivedMatters, ledgerEntries: archivedLedger,
      resultLog: archivedResults, repetition: prunedRepetition,
      careerOptionGroups: clearedOptionGroups };
  };
  /* 状态层日志剪枝（cvLog/polLedger 在 core 之外，存档写入前调用）：
   * cvLog 读者只有年度冻结（beginYear 读被考核年）、旧档证据迁移
   * （disciplineEvidence 未建时读 improper 记录）与履历首岗回溯
   * （ownerPlace 首条）；保留上年+当年、首条 ownerPlace，证据未迁移
   * 时不剪。polLedger 读者只用 y/amount/decayExempt 与年度 note 排除，
   * 上年以前按年汇总保总额与衰减口径，政绩真源不丢账。 */
  MC.pruneStateLogs = function (s) {
    var out = { cvLog: 0, polLedger: 0 };
    if (!s || !s.date || typeof s.date.y !== 'number') return out;
    if (Array.isArray(s.cvLog) && Array.isArray(s.disciplineEvidence)) {
      var keepFromY = s.date.y - 1;
      var firstPlaced = null;
      for (var i = 0; i < s.cvLog.length; i++)
        if (s.cvLog[i] && s.cvLog[i].ownerPlace) { firstPlaced = s.cvLog[i]; break; }
      var beforeCv = s.cvLog.length;
      s.cvLog = s.cvLog.filter(function (r) {
        return r && (r.y >= keepFromY || r === firstPlaced);
      });
      out.cvLog = beforeCv - s.cvLog.length;
      if (out.cvLog) s.cvLogArchived = (s.cvLogArchived || 0) + out.cvLog;
    }
    if (Array.isArray(s.polLedger)) {
      var aggBeforeY = s.date.y - 1, groups = {}, order = [], kept = [];
      s.polLedger.forEach(function (e) {
        if (!e || typeof e.y !== 'number' || e.y >= aggBeforeY) { kept.push(e); return; }
        var key = e.y + '|' + (e.decayExempt ? 'x' : 'd') + '|' +
          (e.note === '年度治理成效' ? 'g' : '');
        if (!groups[key]) {
          groups[key] = { y: e.y, m: 12, amount: 0,
            note: e.note === '年度治理成效' ? '年度治理成效' : '政绩台账年度汇总',
            decayExempt: !!e.decayExempt, aggregated: true };
          order.push(groups[key]);
        }
        groups[key].amount += e.amount || 0;
      });
      if (order.length) {
        out.polLedger = s.polLedger.length - kept.length - order.length;
        s.polLedger = order.concat(kept);
      }
    }
    return out;
  };
  MC.regressLedgers = function (core) {
    /* 关系与风险不会永久停在极值：每月向均衡回归 4%（半衰期约 17 月；
     * 旧引擎 attrs 回归 2%→60 已随 core2 退役，勿混）。均衡 trust52/
     * team55/rep52/risk25 与开局值的关系见 newLedgers 注释。120 月
     * 探针（3 种子×好/懒）：好打法 risk 3~19、懒打法 ~98，处置流量
     * 远大于回归牵引，基准不改。仍经 applyLedger 入账。 */
    var base = { trust: 52, team: 55, rep: 52, risk: 25 }, effects = {}, moved = false;
    Object.keys(base).forEach(function (k) {
      var delta = (base[k] - core.ledgers[k]) * 0.04;
      if (Math.abs(delta) >= 0.05) { effects[k] = delta; moved = true; }
    });
    if (!moved) return null;
    return MC.applyLedger(core, { source: 'ledger-regression',
      reason: '月度关系与风险自然回归', effects: effects });
  };
  MC.closePerfYear = function (core) {
    var result = null;
    if (core.perfYear.weight)
      result = MC.applyLedger(core, { source: 'perf-year-close', reason: '年度绩效归档', perfClose: true });
    MC.archiveCore(core, 24);
    return result;
  };
  /* 必办堵门判定（单一真源）：引擎进月前与 advanceMonth 共用。
   * 此前只有 advanceMonth 拦、引擎 nextMonth 不看返回值就先翻日历
   * 发薪结年，绕过 UI 调用（探针/脚本）会让日历与 core.month
   * 永久错位、供给停在旧月（independent-probe 第 11 月「种子复演」
   * 实为同一批供给日志被重复读到）。 */
  MC.requiredBlocking = function (core) {
    if (!core || !core.agenda || core.agenda.month !== core.month) return [];
    var handledReq = core.agenda.handledMatterIds || [];
    return (core.agenda.matterIds || []).map(function (id) {
      return MC.findMatter(core, id);
    }).filter(function (m) {
      return m && m.required && handledReq.indexOf(m.id) < 0 &&
        ['inbox','active','escalated','awaiting_authorization'].indexOf(m.status) >= 0;
    });
  };
  MC.advanceMonth = function (core, seed) {
    /* 局种子同步（engine 传 s.seed）：core.seed 是全部供给派生
     * 的种子源，不写则各处回落固定兜底、跨局复读（见 MC.init）。 */
    if (seed != null) core.seed = seed >>> 0;
    /* 必办堵门：恶化派生件未亲自定案，不进下月、不自动处置其余件。 */
    var blocking = MC.requiredBlocking(core);
    if (blocking.length) return { blocked: true, month: core.month,
      required: blocking.map(function (m) { return { id: m.id, title: m.title }; }),
      autoDisposed: [], firedConsequences: [] };
    /* 月度节奏（2026-12-21）：未亲办事项进下月时按性质自动交办/暂缓，
     * 入账并排后果回报；不强制玩家逐件清账。 */
    var autoDisposed = [];
    if (core.agenda && core.agenda.month === core.month) {
      var handledIds = core.agenda.handledMatterIds || [];
      (core.agenda.matterIds || []).slice().forEach(function (id) {
        if (handledIds.indexOf(id) >= 0) return;
        var m = MC.findMatter(core, id);
        if (m && ['inbox','active','escalated','awaiting_authorization'].indexOf(m.status) >= 0) {
          var action = MC.autoDispositionFor(core, m);
          var r = MC.isMeetingMatter(m)
            ? MC.disposeMeetingAbsent(core, m, { automatic: true })
            : MC.disposeMatter(core, m, action, { automatic: true });
          if (r.ok) autoDisposed.push({ matterId: m.id, title: m.title, action: action });
        }
      });
    }
    core.lastAutoDisposed = autoDisposed;
    if (core.month > 0 && core.month % 12 === 0) MC.closePerfYear(core);
    core.month = Math.max(1, (core.month || 0) + 1);
    core.agenda = null;
    var fired = MC.processConsequences(core);
    core.matters.forEach(function (m) {
      if (m.interrupt || m.sudden) return; /* 突发强制弹窗，不走逾期自动结算 */
      if (['inbox','active','escalated'].indexOf(m.status) >= 0 &&
          m.kind !== 'project' && m.source !== 'routine-briefing' &&
          m.deadlineMonth + 12 < core.month) {
        /* 长期拖延不能无限积压：逾期一年仍未处置，事项失败并留下账本后果。 */
        MC.applyLedger(core, { matterId: m.id, source: 'matter-expired',
          reason: m.title + '逾期一年未处置，事项失败', effects: { trust: -1, rep: -2, risk: 1 },
          riskEntry: m.title + '长期拖延失败' });
        MC.transition(core, m, 'failed', '逾期一年未处置');
      } else if (['inbox','active'].indexOf(m.status) >= 0 && m.deadlineMonth < core.month) {
        m.urgency = I.clamp(m.urgency + 10, 0, 100);
        MC.applyLedger(core, { matterId: m.id, source: 'matter-overdue',
          reason: m.title + '超过处理期限', effects: { risk: 0.5 },
          riskEntry: m.title + '逾期未办' });
        MC.transition(core, m, 'escalated', '超过处理期限');
      } else if (m.status === 'monitoring' && m.source !== 'routine-briefing' &&
          m.updatedMonth < core.month &&
          !core.consequences.some(function (c) { return c.originMatterId === m.id && c.status === 'pending'; })) {
        MC.transition(core, m, 'closed', '监测期结束且无待到期后果');
      }
    });
    core.matters.filter(function (m) { return m.kind === 'routine' && m.status === 'inbox'; })
      .forEach(function (m) { MC.settleRoutine(core, m); });
    MC.regressLedgers(core);
    MC.advanceProjects(core, seed);
    /* 每月归档：此前只在年末 closePerfYear 归档，24 个月保留窗实际漂移
     * 到 36 个月，存档体积随之多留一整年明细。月度归档使各日志恒定长。 */
    MC.archiveCore(core, 24);
    return { month: core.month, firedConsequences: fired, autoDisposed: autoDisposed };
  };


  MC.isCountyMcaChief = function (s) {
    if (!s || !ST.svc.office) return false;
    var id = ST.svc.office.describe(s);
    return id.line === 'mca' && id.band === 'county' && id.kind === 'chief' && id.scope === 'department';
  };
  MC.profileForState = function (s) {
    var profile = MC.seatProfileFor(s);
    if (profile) return profile;
    var id = ST.svc.office ? ST.svc.office.describe(s) : {};
    return MC.seatProfileFor({ line: id.line || 'gov', band: id.band || 'county',
      kind: id.kind || 'staff', scope: id.scope || 'staff', sys: id.sys || 'gov', title: id.title }) ||
      MC.SEAT_PROFILES['county-mca-chief'];
  };
  /* 月度供给主路径：收件箱 + 简报写入 monthEvents 兼容壳。
   * slotN 等于收件箱+简报数量（每件都须亲自办或处置）；注意力另行表达。 */
  MC.monthlySupply = function (s) {
    var core = MC.ensure(s);
    if (MC.flushPanelQueue) MC.flushPanelQueue(s);
    if (!core.month) core.month = 1;
    var profile = MC.profileForState(s);
    core.seatProfileId = profile.id;
    core.attention = profile.attention || 3;
    var instances = MC.monthlyInstances(s);
    MC.syncAttrs(s);
    var prevDone = (s.monthEvents && s.monthEvents.coreMonth === core.month &&
      s.monthEvents.profileId === profile.id) ? (s.monthEvents.done || []) : [];
    s.monthEvents = {
      y: s.date && s.date.y, m: s.date && s.date.m, coreMonth: core.month,
      profileId: profile.id, core2: true, officeVersion: 5,
      items: instances.map(function (ins) {
        return { uid: ins.uid, tplId: ins.tplId, matterId: ins.matterId, core2: true,
          required: !!ins.required, incident: !!ins.incident,
          inbox: !!ins.inbox, attentionCost: ins.attentionCost,
          inboxSourceKind: ins.inboxSourceKind || (ins.briefing ? 'briefing' : 'other') };
      }),
      done: prevDone, slotN: instances.length,
      inboxSize: core.agenda ? core.agenda.inboxSize : instances.length - 1,
      inboxCount: core.agenda ? core.agenda.inboxCount : instances.length - 1,
      attentionBudget: core.agenda ? core.agenda.attentionBudget : core.attention,
      attentionUsed: core.agenda ? core.agenda.attentionUsed : 0,
      attentionRemaining: core.agenda ? core.agenda.attentionRemaining : core.attention,
      inboxComposition: core.agenda ? core.agenda.composition : null,
      freshSeedCount: core.agenda ? core.agenda.freshSeedCount : 0,
      incidentQueue: instances.filter(function (ins) { return ins.incident; })
        .map(function (ins) { return ins.uid; }),
      incidentShown: false
    };
    return s.monthEvents;
  };
  I.ledgerBand = function ledgerBand(v) {
    return v >= 70 ? '较稳' : v >= 55 ? '平稳' : v >= 40 ? '吃紧' : '告急';
  }
  I.riskBand = function riskBand(v) {
    return v < 30 ? '低位' : v < 50 ? '需盯' : v < 70 ? '偏高' : '高位';
  }
  I.instancesCache = { core: null, key: null, arr: null };
  MC.monthlyInstances = function (s) {
    var core = MC.ensure(s);
    /* 性能：渲染路径每 patch 调 ~20 次；同月同状态直接复用。
     * 键含已办数/注意力/事项数，结算后自动失效；另含岗位身份
     * （部门/内设/职务），同月换岗即使 profile id 不变也失效，
     * 不把上一座位实例带进新座位。 */
    var post = s.post || {}, org = post.org || {};
    var cacheKey = [core.month, core.seatProfileId,
      post.band || '', post.kind || '', post.title || '',
      post.deptName || '', org.top || '', org.mid || '', org.sec || '',
      org.sub || '', post.standing ? 'standing' : '',
      core.agenda && core.agenda.handledMatterIds ?
        core.agenda.handledMatterIds.length : 0,
      s.monthEvents && s.monthEvents.done ? s.monthEvents.done.length : 0,
      core.agenda ? core.agenda.attentionUsed : 0,
      core.matters.length].join('|');
    if (I.instancesCache.core === core && I.instancesCache.key === cacheKey)
      return I.instancesCache.arr;
    if (!core.month) core.month = 1;
    var profile = MC.profileForState(s);
    core.seatProfileId = profile.id;
    if (!core.agenda || core.agenda.month !== core.month || core.agenda.profileId !== profile.id)
      core.attention = profile.attention || 3;
    var agenda = MC.buildAgenda(core, s);
    /* 突发实例与普通议程同列返回（视图按 incident 分流弹窗），
     * 但不进 agenda.matterIds、不占收件箱与亲办名额。 */
    var incidentMatters = ((core.agenda && core.agenda.incidentIds) || [])
      .map(function (id) { return MC.findMatter(core, id); })
      .filter(function (m) { return m; });
    agenda = incidentMatters.concat(agenda);
    var done = (s.monthEvents &&
      (s.monthEvents.coreMonth == null || s.monthEvents.coreMonth === core.month) ?
      (s.monthEvents.done || []) : []);
    var att = MC.attentionState(core);
    var arr = agenda.map(function (matter, i) {
      var uid = 'core2:' + matter.id;
      /* 实例级 cost 是最低可办成本（会议硬推/暂缓 0、其余亲办 1）；
       * 逐选项成本在 personalOpts 上（会议沟通/圆融 1、硬推/暂缓 0）。 */
      var cost = MC.attentionCostOf(matter);
      var isMajor = MC.isMajorMatter(matter);
      var authObj = I.shortNounText(I.matterContext(matter).object, 12);
      var personalOpts = matter.status === 'awaiting_authorization' ? [
          { tier: 'great', text: '会议批准实施' + authObj, decide: 'authorization-adopted', d: {}, core2Authorization: 'adopted' },
          { tier: 'good', text: authObj + '修改后实施，收缩本期范围', decide: 'authorization-modified', d: {}, core2Authorization: 'modified' },
          { tier: 'good', text: '暂缓' + authObj + '，补齐条件后重议', decide: 'authorization-deferred', d: {}, core2Authorization: 'deferred' },
          { tier: 'poor', text: '否决' + authObj + '方案', decide: 'authorization-rejected', d: {}, core2Authorization: 'rejected' }
        ] : MC.optionsForMatter(matter).map(function (o) {
          var text = o.label;
          /* 投资选项投入账上屏（财政透明）：首投占余额比与月结余
           * 倍数，余额撑不过直接标明，玩家能判断是不是负担。 */
          var pe = o.panelEffect;
          /* 只认 investAbs 真值账（旧件抽件时按财政盘子算定）；
           * 量级档 balance 是档位不是亿元，不得当首投上屏。 */
          if (pe && pe.investAbs) {
            var ia = pe.investAbs;
            text += '（首投约' + ia.first.toFixed(1) + '亿元，占财政余额' +
              (ia.balanceAt > 0
                ? Math.round(ia.first / ia.balanceAt * 100) + '%'
                : '已超余额') +
              '，建设期月投约' + ia.monthly.toFixed(1) + '亿元×' +
              ia.months + '个月，总投约' + ia.total.toFixed(1) + '亿元' +
              (ia.paybackYears ? '，回收期约' + ia.paybackYears + '年' : '') +
              (ia.surplusAt > 0
                ? '，首投约' + (ia.first / ia.surplusAt).toFixed(1) +
                  '个月结余'
                : '，月结余为负需举债或分期') + '）';
          }
          /* 扣/入盘标注与家业标注上屏金额与定案入账同数，
           * 玩家选前能对上财政/家业面板。 */
          if (pe && pe.fiscalAbs && pe.fiscalAbs.amountWan) {
            text += '（' + (pe.fiscalAbs.amountWan > 0 ? '扣' : '入') +
              (pe.fiscalAbs.base || '盘子') +
              (MC.fmtWanAmount
                ? MC.fmtWanAmount(Math.abs(pe.fiscalAbs.amountWan),
                    true)
                : Math.abs(pe.fiscalAbs.amountWan) + '万元') + '）';
          }
          if (pe && pe.household && pe.household.amountYuan) {
            text += '（家业' + (pe.household.kind === 'spend' ? '支出'
              : pe.household.kind === 'illegal' ? '礼金' : '收入') +
              (pe.household.amountYuan / 10000) + '万元）';
          }
          return { tier: o.strategy === 'robust' ? 'great' : o.strategy === 'delay' ? 'poor' : 'good',
            text: text, decide: o.strategy, d: {}, core2Option: o };
        });
      personalOpts.forEach(function (o) {
        o.personal = true;
        /* 授权续办不重复占额：大事亲办总共占 1 件。 */
        o.attentionCost = o.core2Authorization ? 0 :
          MC.attentionCostOf(matter, o.core2Option || o);
        /* 超额仅突发：一般事项（含会议沟通/圆融）亲办满额即不可选，
         * 突发可透支（结算扣健康）；不占额选法恒可选。 */
        o.available = o.attentionCost <= att.remaining; /* 突发成本0恒可选 */
        if (!o.available) o.text += '（本月亲办件数已满）';
      });
      var personalAvailable = personalOpts.some(function (o) { return o.available; });
      /* 会议无通用交办/暂缓处置：选法只有沟通/硬推/圆融/暂缓上会，
       * 整件不选进下月自动缺席委托投票，不再挂点了必失败的处置项。 */
      /* 定额全办（2026-12-25 wang）：取消滑走交办/暂缓，拖延只能
       * 是件内选项；未办件进月时仍按性质自动处置（节奏不变）。 */
      var dispositionOpts = [];
      var displayTitle = matter.title, displayBody = matter.body;
      if (matter.followUpPending) {
        var fctx = I.matterContext(matter);
        displayTitle = '核验结果待定：' + fctx.object;
        displayBody = '承办方报告' + fctx.object + '已经落实，但' + fctx.sticking +
          '仍需确认。这次核验后直接结案，不再循环回箱。' + matter.body;
      }
      return { uid: uid, tplId: 'core2.' + matter.seedId, title: displayTitle, body: displayBody,
        bodyFull: matter.title + '｜' + matter.body + (matter.authorization ?
          '｜授权程序：' + matter.authorization.meetingName + '，' +
          matter.authorization.participants.map(function (x) { return x.title + '：' + x.position; }).join('，') : ''),
        source: matter.interrupt ? 'incident' : isMajor ? 'key' : 'own', cluster: 'livelihood',
        incident: !!matter.interrupt,
        suddenCategory: matter.sudden ? matter.sudden.category : null,
        suddenLabel: matter.sudden ? matter.sudden.label : null,
        seatProfileId: matter.seatProfileId, seedLine: matter.seedLine,
        conflictKey: matter.conflictKey, skeletonKey: matter.skeletonKey, adapter: matter.adapter,
        size: isMajor ? 1.5 : 1, required: !!matter.interrupt || !!matter.required,
        requiredReason: matter.requiredReason || null,
        deterioration: matter.deterioration || 0,
        category: MC.categoryOf(matter),
        categoryLabel: MC.CATEGORY_LABELS[MC.categoryOf(matter)] || null,
        core2: true,
        inbox: true, inboxSize: att.inboxSize, inboxSourceKind: matter.inboxSourceKind || matter.source || 'other',
        attentionCost: cost, attentionBudget: att.budget, attentionUsed: att.used,
        attentionRemaining: att.remaining, personalAvailable: personalAvailable,
        matterId: matter.id, seedId: matter.seedId, returnCount: matter.returnCount || 0,
        isMeeting: MC.isMeetingMatter(matter), major: isMajor,
        meetingTopic: matter.meeting && matter.meeting.topic || null,
        proposer: matter.meeting && matter.meeting.proposer || null,
        projectId: matter.projectId || null,
        projectName: matter.projectId && I.project(core, matter.projectId)
          ? I.project(core, matter.projectId).name : null,
        status: matter.status, deadlineMonth: matter.deadlineMonth, urgency: matter.urgency,
        personalOpts: personalOpts, dispositionOpts: dispositionOpts,
        opts: personalOpts.concat(dispositionOpts),
        /* 待授权是亲办定案后的续办步，不算已办完，仍可点开定授权。 */
        done: matter.status === 'awaiting_authorization' ? null :
          done.filter(function (d) { return d.uid === uid; })[0] || null };
    });
    var briefing = MC.findMatter(core, core.agenda.briefingId);
    var briefingUid = 'core2:' + briefing.id;
    var ownProjects = MC.projectsForProfile(core, profile);
    /* 简报只报自己的项目；标题里带出的他线项目名替换掉，避免串线误读。 */
    var otherProjectNames = [];
    if (MC.LINE_PROFILES) Object.keys(MC.LINE_PROFILES).forEach(function (line) {
      if (line === profile.line) return;
      MC.LINE_PROFILES[line].projects.forEach(function (pr) { otherProjectNames.push(pr.name); });
    });
    function briefingTitle(t) {
      var out = String(t || '');
      otherProjectNames.forEach(function (name) { out = out.split(name).join('跨部门项目'); });
      return out;
    }
    /* 简报结构化（真机截图 2026-12-21）：原把在办全标题+项目+日常+五账
     * 拼成一整段墙文本。现生成分区短句 briefingSections 供视图分区渲染，
     * body 只留每区一行短句（卡片摘要/文本消费方兜底）；标题截短、
     * 账目判语只报异常且同档合并去重（不再「信任吃紧，班子吃紧，口碑吃紧」）。 */
    function shortBrief(t, max) {
      var out = briefingTitle(t).replace(/[。；;、，,\s]+$/, '');
      max = max || 16;
      return out.length > max ? out.slice(0, max - 1) + '…' : out;
    }
    /* 简报瘦身（2026-12-21）：至多 3 区、每区至多 2 行。优先
     * 逾期升级 / 账目提醒 / 项目进度；余位才给在办（只报件数、
     * 不列标题，事件页已有）和日常办结（合并一句，不逐项播报）。
     * 刚办结不再单列标题，并入日常区报件数。 */
    var briefingCandidates = [];
    /* 逾期区只报本座位件：旧座位逾期件已移交继任者，不得在
     * 新座位简报里继续挂名（交接回访绑履历除外）。 */
    var riskMatters = I.openMatters(core).filter(function (m) {
      return (m.status === 'escalated' || m.deadlineMonth < core.month) &&
        (m.seatProfileId === profile.id || m.channel === 'handover');
    });
    if (riskMatters.length) briefingCandidates.push({
      label: '逾期升级' + (riskMatters.length > 2 ? ' · ' + riskMatters.length + '件' : ''),
      lines: riskMatters.slice(0, 2).map(function (m) { return shortBrief(m.title); }) });
    /* 账目提醒：不裸报数值；只报异常档（吃紧/告急、风险偏高/高位），
     * 同档账名合并、整区压成一行，正常账目不逐项播报。 */
    var ledgerAlerts = {};
    [['上级信任', core.ledgers.trust], ['班子', core.ledgers.team],
     ['口碑', core.ledgers.rep]].forEach(function (pair) {
      var band = I.ledgerBand(pair[1]);
      if (band === '吃紧' || band === '告急')
        (ledgerAlerts[band] = ledgerAlerts[band] || []).push(pair[0]);
    });
    var alertLines = Object.keys(ledgerAlerts).map(function (band) {
      return ledgerAlerts[band].join('、') + band;
    });
    var riskBandNow = I.riskBand(core.ledgers.risk);
    if (riskBandNow === '偏高' || riskBandNow === '高位')
      alertLines.push('风险账' + riskBandNow);
    if (alertLines.length)
      briefingCandidates.push({ label: '账目提醒', lines: [alertLines.join('；')] });
    if (ownProjects.length) briefingCandidates.push({
      label: '项目进度' + (ownProjects.length > 2 ? ' · 共' + ownProjects.length + '项' : ''),
      lines: ownProjects.slice(0, 2).map(function (p) {
        return shortBrief(p.name, 14) + ' ' + MC.projectStage(p) + ' ' +
          Math.round(p.progress) + '%';
      }) });
    var ordinaryAgenda = agenda.filter(function (m) { return !m.interrupt; });
    if (ordinaryAgenda.length) briefingCandidates.push({ label: '在办',
      lines: ['本月在办 ' + core.agenda.inboxCount + ' 件，见事件页'] });
    /* autoDone 带生成座位 profileId：同月换座位后旧座位日常
     * 办结句不得进新座位简报。 */
    var autoDone = (core.stateDriven && core.stateDriven.briefingAuto || [])
      .filter(function (b) {
        return b.month === core.month && b.profileId === profile.id;
      });
    var recentResults = (core.resultLog || []).filter(function (r) {
      return r.month >= core.month - 1;
    });
    if (autoDone.length || recentResults.length) {
      var dailyLines = [];
      if (autoDone.length) {
        var riskHot = autoDone.some(function (b) {
          return /偏高|挂牌督办/.test(String(b.text || ''));
        });
        dailyLines.push(riskHot
          ? '日常事务已自动办结，风险积压逐件挂牌督办'
          : '日常事务已自动办结，运行监测正常');
      }
      if (recentResults.length)
        dailyLines.push('刚办结 ' + recentResults.length + ' 件，结果见回执');
      briefingCandidates.push({ label: '日常办结', lines: dailyLines.slice(0, 2) });
    }
    var briefingSections = briefingCandidates.slice(0, 3);
    /* 标题截短：机关全称过长时截机关名、保留「运行简报」后缀可辨。 */
    var briefingDisplayTitle = briefing.title.length > 18 ?
      briefing.title.replace(/运行简报$/, '').slice(0, 13) + '…运行简报' : briefing.title;
    arr.push({ uid: briefingUid, tplId: 'core2.briefing', title: briefingDisplayTitle, core2: true, inboxSourceKind: 'briefing',
      inbox: false, briefing: true, attentionCost: 0, attentionBudget: att.budget,
      attentionUsed: att.used, attentionRemaining: att.remaining, inboxSize: att.inboxSize,
      matterId: briefing.id, seedId: briefing.seedId, status: briefing.status,
      briefingSections: briefingSections,
      body: briefingSections.map(function (sec) {
        return sec.label + '：' + sec.lines.join('；');
      }).join('\n') || '本月运行平稳，无异常事项。',
      bodyFull: briefing.title, source: 'own', cluster: 'livelihood', size: 0.5, required: false,
      personalOpts: briefing.options.map(function (o) { return { tier: 'good', text: o.label, decide: o.strategy, d: {}, core2Option: o, personal: true, attentionCost: 0, available: true }; }),
      dispositionOpts: [],
      opts: briefing.options.map(function (o) { return { tier: 'good', text: o.label, decide: o.strategy, d: {}, core2Option: o, personal: true, attentionCost: 0, available: true }; }),
      /* 同月换座位简报重开未阅后，旧座位阅知 done 记录同 uid
       * 不得再标已办——以简报当前状态（closed=已阅知）为准。 */
      done: briefing.status === 'closed'
        ? done.filter(function (d) { return d.uid === briefingUid; })[0] || null
        : null });
    I.instancesCache = { core: core, key: cacheKey, arr: arr };
    return arr;
  };
  /* 第8步：新核心五本账是晋升评分的唯一来源。
   * trust→net（上级信任/人脉，向上）、team→sub（班子团结，横向）、
   * rep→rep（口碑，向下）三账分开入账、分别进晋升 f3/f4/f5，不重复计数。
   * attrs.circle 是 D 工程「圈子」退役字段：五本账无此账，syncAttrs 不再
   * 把 trust 镜像进 circle（旧镜像会让两字段语义合并）；新核心无 circle
   * 读者，字段仅作旧档兼容保留。risk→risk/reviewRisk；
   * achievement 只经核验队列幂等写入 polLedger，attrs.pol 读台账总额，
   * 不再用 core 存量覆盖台账（旧年度治理等遗留入账也不会被抹掉或双记）。 */
  MC.syncAttrs = function (s) {
    var core = MC.ensure(s); s.attrs = s.attrs || {};
    /* 处分事实先落账再算风险底线：审查触发读 pendingEvidence，
     * 队列里的事实不落账就永远查不到（审计阻断2）。 */
    MC.flushDisciplineFacts(s);
    MC.flushIllegalGains(s);
    /* 任期锚唯一口径（2026-12-20 双口径合并）：engine 的
     * stats.months 月数轴 + lastMoveMonth/lastPromoMonth 是唯一
     * 真相，matter-core 座位任期只读此锚，不再自算一套。 */
    if (s.stats) core.tenureAnchor = {
      statsMonths: s.stats.months || 0,
      lastMoveMonth: s.lastMoveMonth || 0,
      lastPromoMonth: s.lastPromoMonth || 0,
      postTenureMonths: Math.max(0, (s.stats.months || 0) - (s.lastMoveMonth || 0)),
      rankTenureMonths: Math.max(0, (s.stats.months || 0) - (s.lastPromoMonth || 0)) };
    s.polLedger = s.polLedger || [];
    var known = {};
    s.polLedger.forEach(function (e) { if (e.coreLedgerId) known[e.coreLedgerId] = true; });
    (core.pendingPromotionPol || []).forEach(function (a) {
      if (known[a.ledgerId]) return;
      s.polLedger.push({ y: s.date ? s.date.y : 1, m: s.date ? s.date.m : 1,
        amount: Math.round(a.amount * 100) / 100,
        note: '新核心政绩核验 · ' + a.reason, coreLedgerId: a.ledgerId,
        coreKind: a.kind, coreProject: a.project || null, coreMonth: a.month,
        decayExempt: true });
      known[a.ledgerId] = true;
    });
    core.pendingPromotionPol = [];
    s.attrs.health = MC.healthOf(core, s);
    s.attrs.rep = core.ledgers.rep; s.attrs.sub = core.ledgers.team;
    s.attrs.net = core.ledgers.trust;
    s.attrs.risk = core.ledgers.risk;
    s.attrs.pol = Math.max(0, s.polLedger.reduce(function (n, e) { return n + (e.amount || 0); }, 0));
    /* 审查风险 = 风险账基线 + 外加增量 excess（资产/家庭/围猎/处分等
     * 直接写 s.reviewRisk 的部分）。excess 持久化在 core.reviewExcess，
     * 按月 ×0.9 衰减（只在 core.month 推进时计，不按 syncAttrs 调用
     * 次数——旧写法 excess 只活一次同步，第二次就被抹回基线，120 月
     * 探针 reviewExcess 恒 0，2026-12-22 R6 修）。外部增减以
     * prevReview-lastSynced 识别：风险账自身变化不产生差额。 */
    var prevReview = typeof s.reviewRisk === 'number' ? s.reviewRisk : core.ledgers.risk;
    var prevSynced = typeof core.lastSyncedReviewRisk === 'number' ? core.lastSyncedReviewRisk : prevReview;
    var excess = Math.max(0, (core.reviewExcess || 0) + (prevReview - prevSynced));
    if (typeof core.reviewExcessMonth !== 'number') core.reviewExcessMonth = core.month;
    if (core.month > core.reviewExcessMonth) {
      excess *= Math.pow(0.9, core.month - core.reviewExcessMonth);
      core.reviewExcessMonth = core.month;
    }
    if (excess < 0.05) excess = 0;
    core.reviewExcess = excess;
    var floor = ST.svc.punish && ST.svc.punish.riskFloor ? ST.svc.punish.riskFloor(s) : 0;
    s.reviewRisk = I.clamp(Math.max(core.ledgers.risk + excess, floor), 0, 100);
    core.lastSyncedReviewRisk = s.reviewRisk;
    /* 绩效兼容壳：旧 perf.yearScore 只读 acc，数值来自新核心当年 perfYear；
     * byTier 按 perfYear.items 分数分档真算（90/70/50，与 perf 分档、
     * 视图 perfDetail 同口径，不再恒零）；保留 acc.penalty 年度修正
     * （现无生产写入方，请假扣分已随 leave 选项退役，保留读兼容）。 */
    var penalty = s.acc && typeof s.acc.penalty === 'number' ? s.acc.penalty : 0;
    var byTier = { poor: 0, pass: 0, good: 0, great: 0 };
    (core.perfYear.items || []).forEach(function (it) {
      if (it.score >= 90) byTier.great++;
      else if (it.score >= 70) byTier.good++;
      else if (it.score >= 50) byTier.pass++;
      else byTier.poor++;
    });
    s.acc = { sum: core.perfYear.weighted / 10, count: core.perfYear.weight,
      byTier: byTier, penalty: penalty };
    return s.attrs;
  };
  /* 退役模板回放（审计残余9）：旧档已办记录的模板已退役时，
   * 按 done 记录回放原标题/选择，选项为空只能查阅不能重办；
   * 不得用当月新事项顶替旧记录。 */
  MC.byUid = function (s, uid) {
    var done = s && s.monthEvents && (s.monthEvents.done || []).filter(function (d) {
      return d.uid === uid; })[0];
    var item = s && s.monthEvents && (s.monthEvents.items || []).filter(function (it) {
      return it.uid === uid; })[0];
    var core = s && s.core2;
    var matterId = item && item.matterId ||
      (String(uid).indexOf('core2:') === 0 ? String(uid).slice(6) : null);
    var matter = core && matterId ? MC.findMatter(core, matterId) : null;
    if (done && (!item || String(item.tplId || '').indexOf('core2.') !== 0 ||
        (done.tplId && String(done.tplId).indexOf('core2.') !== 0) || !matter)) {
      return { uid: uid, tplId: done.tplId || (item && item.tplId) || null,
        title: done.title || '原报送记录', body: done.text || '',
        bodyFull: done.title || '', opts: [], personalOpts: [], dispositionOpts: [],
        done: done, retiredReplay: true, core2: false, source: 'own' };
    }
    return MC.monthlyInstances(s).filter(function (x) { return x.uid === uid; })[0] || null;
  };
  MC.resolveInstance = function (s, uid, optIdx) {
    var ins = MC.monthlyInstances(s).filter(function (x) { return x.uid === uid; })[0];
    if (!ins || ins.done || !ins.opts[optIdx]) return null;
    s.monthEvents = s.monthEvents || { items: [], done: [], slotN: 0 };
    s.monthEvents.done = s.monthEvents.done || [];
    var core = MC.ensure(s);
    var matter = MC.findMatter(core, ins.matterId);
    var chosen = ins.opts[optIdx];
    var option = chosen.core2Option;
    var result;
    if (chosen.core2Disposition) {
      result = MC.disposeMatter(core, matter, chosen.core2Disposition);
    } else {
      /* 占额按选法：大事/普通亲办 1 件，会议沟通/圆融 1 件、
       * 硬推/暂缓 0 件，简报 0 件。 */
      var cost = ins.briefing || chosen.core2Authorization ? 0 :
        MC.attentionCostOf(matter, option || chosen);
      var att = MC.attentionState(core);
      /* 突发不占名额（cost 恒 0）恒可办；普通事项满额后只能
       * 交办/暂缓/进下月自动处置，不许透支扣健康。 */
      if (cost > att.remaining) return null;
      if (chosen.core2Authorization) {
        MC.prepareAuthorization(core, matter, s, null);
        result = MC.decideAuthorization(core, matter, chosen.core2Authorization);
      } else if (matter.source === 'routine-briefing') {
        MC.applyEffects(core, matter, option, { source: 'routine-briefing', reason: '运行简报阅知' });
        matter.choice = { label: option.label, strategy: option.strategy, month: core.month };
        result = MC.transition(core, matter, 'closed', '简报已阅知');
      } else {
        result = MC.resolveMatter(core, matter, option);
        if (result && result.ok && matter.status === 'awaiting_authorization') {
          MC.prepareAuthorization(core, matter, s, option);
        }
      }
      if (!result || !result.ok) return null;
      if (!ins.briefing) {
        matter.handledMonth = core.month;
        matter.handling = { action: 'personal', label: chosen.text, month: core.month,
          attentionCost: cost, outcome: matter.status };
        core.handlingLog = core.handlingLog || [];
        core.handlingLog.push({ month: core.month, matterId: matter.id, seedId: matter.seedId,
          action: 'personal', personal: true, attentionCost: cost });
        if (core.agenda && core.agenda.month === core.month) {
          core.agenda.attentionUsed = (core.agenda.attentionUsed || 0) + cost;
          core.agenda.attentionRemaining = Math.max(0,
            core.agenda.attentionBudget - core.agenda.attentionUsed);
          core.agenda.handledMatterIds = core.agenda.handledMatterIds || [];
          if (core.agenda.handledMatterIds.indexOf(matter.id) < 0)
            core.agenda.handledMatterIds.push(matter.id);
          if (MC.isMeetingMatter(matter)) {
            core.agenda.meetingHandledIds = core.agenda.meetingHandledIds || [];
            if (core.agenda.meetingHandledIds.indexOf(matter.id) < 0)
              core.agenda.meetingHandledIds.push(matter.id);
          }
        }
      }
    }
    if (!result || !result.ok) return null;
    /* 本次定案产生的人事/危机事实立即落账，不等下月同步。 */
    MC.flushDisciplineFacts(s);
    MC.flushIllegalGains(s);
    if (MC.flushPanelQueue) MC.flushPanelQueue(s);
    MC.syncAttrs(s);
    var attAfter = MC.attentionState(core);
    if (s.monthEvents) {
      s.monthEvents.attentionUsed = attAfter.used;
      s.monthEvents.attentionRemaining = attAfter.remaining;
      s.monthEvents.attentionBudget = attAfter.budget;
    }
    var rec = { uid: uid, tplId: ins.tplId, opt: optIdx, tier: chosen.tier,
      text: chosen.text, decide: chosen.decide, title: ins.title,
      d: {}, source: ins.source, required: !!ins.required, noSlot: !!ins.incident,
      matterId: matter.id, matterStatus: matter.status,
      disposition: chosen.core2Disposition || null,
      attentionCost: chosen.attentionCost || 0, attentionRemaining: attAfter.remaining,
      meetingVotes: matter.meeting && matter.meeting.votes ? I.clone(matter.meeting.votes) : null,
      meetingName: matter.meeting ? matter.meeting.name : null,
      meetingResult: matter.meeting ? matter.meeting.result : null,
      outcome: chosen.core2Disposition ?
        '事项已处置：' + chosen.text + '；办成后直接结案进简报，只有部分办成、失控或新冲突才回箱一次。' :
        (option && option.receipt ? option.receipt :
        (matter.meeting && matter.meeting.votes ?
          matter.meeting.name + { adopted: '表决通过', modified: '附条件通过，范围收缩',
            deferred: '缓议，补齐条件后重议', rejected: '表决未通过' }[matter.meeting.result] +
          '。票向：' + MC.meetingVoteText(matter.meeting.votes) + '。' :
          '事项已定案并转入' + (matter.status === 'awaiting_authorization' ? '授权程序' : '监测') +
          '；绩效当年结算，政绩只在项目影响核验后入账。')),
      effects: { attrs: {}, panels: {} } };
    /* 滞后后果伏笔句进回执（办理结果）：无滞后后果不加。 */
    if (result && result.foreshadow) {
      rec.foreshadow = result.foreshadow;
      rec.outcome += result.foreshadow;
    }
    s.monthEvents.done.push(rec);
    (s.cvLog = s.cvLog || []).push({ uid: uid, tplId: ins.tplId, y: s.date && s.date.y, m: s.date && s.date.m,
      kind: '办事', title: ins.title, body: rec.text, decide: rec.decide, outcome: rec.outcome });
    return rec;
  };
  /* 模拟/自动策略：按收件箱顺序亲自办到注意力耗尽，其余按策略处置。 */
  MC.handleInboxMonth = function (core, strategy, state) {
    var agenda = MC.buildAgenda(core, state || core.seatProfile || core.seatProfileId);
    /* 突发层强制先办（模拟策略同口径）：不占名额、不进普通议程。 */
    ((core.agenda && core.agenda.incidentIds) || []).slice().forEach(function (id) {
      var sm = MC.findMatter(core, id);
      if (!sm || ['closed','failed','monitoring','implementing'].indexOf(sm.status) >= 0) return;
      var sopts = MC.optionsForMatter(sm);
      var sopt = sopts.filter(function (o) { return o.strategy === strategy; })[0] || sopts[0];
      var sr = MC.resolveMatter(core, sm, sopt);
      if (sr && sr.ok) {
        sm.handledMonth = core.month;
        sm.handling = { action: 'personal', month: core.month, attentionCost: 0 };
        core.handlingLog.push({ month: core.month, matterId: sm.id, seedId: sm.seedId,
          action: 'personal', personal: true, attentionCost: 0 });
        if (core.agenda.handledMatterIds.indexOf(sm.id) < 0)
          core.agenda.handledMatterIds.push(sm.id);
      }
    });
    var summary = { inbox: agenda.length, personal: 0, attentionUsed: 0, dispositions: {} };
    agenda.slice().forEach(function (matter) {
      if (['closed','failed','monitoring','implementing'].indexOf(matter.status) >= 0) return;
      /* 占额按选法先定选项：会议沟通/圆融占 1 件、硬推/暂缓不占；
       * 额度不足时会议走自动缺席、其余走交办/暂缓，超额仅突发。 */
      var matterOptions0 = MC.optionsForMatter(matter);
      var chosenOption = matterOptions0.filter(function (o) {
        return o.strategy === strategy; })[0] || matterOptions0[0];
      var cost = matter.status === 'awaiting_authorization' ? 0 :
        MC.attentionCostOf(matter, chosenOption);
      var att = MC.attentionState(core);
      var canPersonal = cost <= att.remaining; /* 突发 cost 0 */
      /* delay 策略也先亲自选拖延方案耗亲办件数，剩余才暂缓，保留旧对照含义。 */
      if (canPersonal) {
        var result;
        if (matter.status === 'awaiting_authorization') {
          var authNow = matter.authorization || MC.prepareAuthorization(core, matter);
          var decision = authNow && authNow.teamMeeting ?
            (strategy === 'delay' ? 'deferred' : MC.evaluateAuthorization(core, matter, strategy)) :
            strategy === 'delay' ? 'deferred' :
            strategy === 'harmonious' ? 'modified' : 'adopted';
          result = MC.decideAuthorization(core, matter, decision);
        } else {
          var option = chosenOption;
          result = MC.resolveMatter(core, matter, option);
          if (result && result.ok && matter.status === 'awaiting_authorization' && state)
            MC.prepareAuthorization(core, matter, state, option);
        }
        if (result && result.ok) {
          matter.handledMonth = core.month;
          matter.handling = { action: 'personal', month: core.month, attentionCost: cost };
          core.handlingLog.push({ month: core.month, matterId: matter.id, seedId: matter.seedId,
            action: 'personal', personal: true, attentionCost: cost });
          core.agenda.attentionUsed += cost;
          core.agenda.attentionRemaining = Math.max(0,
            core.agenda.attentionBudget - core.agenda.attentionUsed);
          core.agenda.handledMatterIds.push(matter.id);
          if (MC.isMeetingMatter(matter)) {
            core.agenda.meetingHandledIds = core.agenda.meetingHandledIds || [];
            if (core.agenda.meetingHandledIds.indexOf(matter.id) < 0)
              core.agenda.meetingHandledIds.push(matter.id);
          }
          summary.personal += 1; summary.attentionUsed += cost;
          return;
        }
      }
      var actionProfile = state ? MC.profileForState(state) :
        core.seatProfile || MC.seatProfileFor(core.seatProfileId) || MC.SEAT_PROFILES['county-mca-chief'];
      var action = MC.defaultDisposition(actionProfile, strategy);
      var disposed = MC.isMeetingMatter(matter)
        ? MC.disposeMeetingAbsent(core, matter, { automatic: true })
        : MC.disposeMatter(core, matter, action);
      if (disposed.ok) summary.dispositions[action] = (summary.dispositions[action] || 0) + 1;
    });
    return summary;
  };
  /* 方案A（2026-12-20 wang定）：旧供给引擎全删，gen 入口由新核心直建。
   * 非 core2 uid 直接拒绝，防止旧八选四卡片被重新带回。 */
  ST.svc.gen = ST.svc.gen || {};
  ST.svc.gen.monthly = function (s) { return MC.monthlySupply(s); };
  ST.svc.gen.instances = function (s, uid) {
    var arr = MC.monthlyInstances(s);
    return uid == null ? arr : arr.filter(function (x) { return x.uid === uid; });
  };
  ST.svc.gen.byUid = function (s, uid) { return MC.byUid(s, uid); };
  ST.svc.gen.resolve = function (s, uid, optIdx) {
    if (String(uid).indexOf('core2:') !== 0) return null;
    return MC.resolveInstance(s, uid, optIdx);
  };
  ST.svc.gen.slotsLeft = function (s) {
    return MC.monthlyInstances(s).filter(function (ins) { return !ins.done; }).length;
  };
  /* 旧别名 ensureYear/purge/reconcileOffice/deriveOdds 已删（2026-12-22 R3）：
   * 三者都只是 monthlySupply 的改名垫片，deriveOdds 恒 1 无读者。换岗后
   * 重供给统一走 gen.monthly——monthlySupply 按新 profile 签名重建议程、
   * detectSeatSwitch 做离任交接快照，不存在「建 1 年实例/净化旧池」一说。 */
  ST.svc.gen.incidentMonths = function (s) { return [s && s.date ? s.date.m : 1]; };
  /* 落马关联（修审计bug：旧实现往 s.pool 塞旧卡，新核心从不读，静默丢失）。
   * 现在直接生成 core2 事项进收件箱：关系人落马，纪委/组织要你说明
   * 往来与利益关系；同一人物只注一次。 */
  ST.svc.gen.fallenHook = function (s, p) {
    if (!p || !p.name) return 0;
    s.fdUsed = s.fdUsed || {};
    if (s.fdUsed['fd.' + p.name]) return 0;
    s.fdUsed['fd.' + p.name] = 1;
    var core = MC.ensure(s);
    var profile = MC.profileForState(s);
    var matter = MC.createMatter(core, {
      seedId: 'fallen-' + p.name,
      title: p.name + '落马：说明往来与利益关系',
      body: '与你有往来的' + p.name + '已被审查调查。组织部门来函，要求你书面说明与他的工作往来、礼品礼金与利益关系，并自查分管领域有没有经他打招呼办的事。说明口径本月内报送，拖延会被记为不配合。',
      source: 'fallen-association', kind: 'matter', weight: 2,
      urgency: 94, impact: 82, interrupt: true,
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'emergency', attentionCost: 0,
      sudden: { category: 'crisis', label: '突发事件' },
      resources: { attention: 0 }, deadlineMonth: Math.max(1, core.month || 1),
      actors: [{ role: 'fallen', name: p.name },
        { role: 'reviewer', name: '组织部门与纪检监察机关' }],
      context: { object: p.name + '落马关联说明', opponent: '审查调查组',
        resource: '个人廉洁账与组织信任', sticking: '往来说明与自查范围',
        deadlineText: '本月内', decisionObject: '说明口径与自查范围怎么定',
        form: 'integrity' },
      options: [
        { label: '如实全报：往来、礼品、自查结果一并书面报送', strategy: 'robust',
          effects: { perf: 86, trust: 3, team: 0, rep: 2, risk: -4 } },
        { label: '主动扩大自查：分管领域经他协调事项逐件复核', strategy: 'aggressive',
          effects: { perf: 80, trust: 2, team: -2, rep: 3, risk: -2 } },
        { label: '只报工作往来，私人交往简略带过', strategy: 'harmonious',
          effects: { perf: 64, trust: -1, team: 1, rep: 0, risk: 3 } },
        { label: '先观望审查进展，说明拖到下月', strategy: 'delay',
          effects: { perf: 42, trust: -4, team: 0, rep: -3, risk: 7 } }
      ]
    });
    /* 与其余突发同口径：创建即激活。漏激活停在 inbox 时
     * resolveMatter 恒拒处置，弹窗关了又弹、其余事项全锁，
     * 整局卡死（2026-12-22 外部检查指出，实测复现）。 */
    MC.transition(core, matter, 'active', '落马关联说明进入突发通道，强制弹窗处置');
    I.recordRepetition(core, matter);
    core.supplyLog = core.supplyLog || [];
    core.supplyLog.push({ month: core.month, profileId: profile.id,
      seedId: matter.seedId, seedLine: profile.line, fresh: true,
      channel: 'fallen-association' });
    if (core.agenda && core.agenda.month === core.month) core.agenda = null;
    return 1;
  };
  /* 审查优先于突发（修审计bug：旧顺延只清队列+暂存模板，下月 reinstate
   * 是空转，突发等于丢弃）。现在把未办突发事项标记顺延：撤下当月
   * 条目与队列，事项本体保留，下月议程自然重新入选（interrupt 高优先）。 */
  ST.svc.gen.deferIncidents = function (s) {
    var me = s.monthEvents;
    if (!me || !me.incidentQueue || !me.incidentQueue.length) return 0;
    var done = {};
    (me.done || []).forEach(function (d) { done[d.uid || d.tplId] = true; });
    var left = me.incidentQueue.filter(function (uid) { return !done[uid]; });
    if (left.length) {
      var core = MC.ensure(s);
      left.forEach(function (uid) {
        var matter = MC.findMatter(core, String(uid).replace(/^core2:/, ''));
        if (matter && ['closed', 'failed'].indexOf(matter.status) < 0) {
          matter.deferrals = (matter.deferrals || 0) + 1;
          matter.inboxMonth = null;
          matter.history.push({ month: core.month, from: matter.status,
            to: matter.status, reason: '审查优先，突发顺延下月' });
        }
      });
      me.items = me.items.filter(function (it) { return left.indexOf(it.uid) < 0; });
      s._deferredIncidents = (s._deferredIncidents || []).concat(left);
      if (core.agenda && core.agenda.month === core.month) {
        core.agenda.matterIds = core.agenda.matterIds.filter(function (id) {
          return left.indexOf('core2:' + id) < 0;
        });
        core.agenda.incidentIds = (core.agenda.incidentIds || []).filter(function (id) {
          return left.indexOf('core2:' + id) < 0;
        });
      }
    }
    me.incidentQueue = [];
    return left.length;
  };
  ST.svc.gen.reinstateDeferredIncidents = function (s) {
    var left = s._deferredIncidents;
    s._deferredIncidents = null;
    return left ? left.length : 0;
  };

  MC.runMcaTerm = function (strategy, seed, months) {
    return MC.runLineTerm('mca', strategy, seed, months || 60);
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
