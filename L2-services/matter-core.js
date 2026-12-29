/* 新事务核心（拆分后本体）：统一 Matter 状态机、五本账、绩效/政绩分离。
 * 2026-12-22 由 15988 行单文件按 [MC-01]~[MC-21] 区块拆为 9 文件，逻辑零改动：
 * 私有符号统一挂 MC._i（下文 I），各文件按 index.html 原区块顺序加载，
 * 顶层执行序与拆前一致。文件清单：matter-core（01-05 核心）/
 * matter-line-data（06）/ matter-seed（07-08）/ matter-team（09）/
 * matter-project-data（10）/ matter-supply（11-13）/ matter-channels（14-16）/
 * matter-career（17-19）/ matter-month（20-21）。
 * 本文件：核心收口：初始化/五本账/结算/状态机/统一入口/处置 [MC-01]~[MC-05]。
 * 结算边界：所有指标变化只经 MC.applyLedger 的 sourced ledger 入口。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};
  I.clamp = function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  I.hash = function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967296;
  }
  MC.hash = I.hash;

  /* 开局值 ≠ 回归均衡（regressLedgers）：trust 50→52、risk 18→25，
   * team/rep 开局即均衡。risk 均衡高于开局是常态暴露——风评清廉
   * 安全区 risk≤20 要靠处置挣来，不做任何事风险会缓慢爬向 25。 */
  /* ===== [MC-01] 初始化与五本账 ===== */
  MC.newLedgers = function () {
    return { trust: 50, team: 55, rep: 52, risk: 18, achievement: 0 };
  };
  MC.newProject = function (id, name, impact, line, band) {
    return { id: id, name: name, impact: impact || 30, line: line || 'mca', band: band || 'county', status: 'active',
      progress: 0, quality: 55, cost: 0, debt: 0, legitimacy: 60,
      support: 55, political: 55, demand: 55, risk: 15, momentum: 50, responsibility: 0.7,
      months: 0, completedMonth: null, achievementCredited: 0 };
  };
  MC.init = function (s) {
    s.core2 = {
      /* 局种子：全部供给派生（抽件序/人名/数字/选件 tie）读 core.seed，
       * 必须与 s.seed 同源。此前 init/ensure/advanceMonth 都不写，
       * core.seed 恒 undefined、各处回落固定兜底（20261218/1），
       * 不同局同座位同月抽同一件、同一人名同一数字（跨局复读）。 */
      seed: s && s.seed != null ? s.seed >>> 0 : null,
      schema: 3, month: 0, attention: 3, health: 90, healthSyncedValue: null, healthLog: [],
      agenda: null, matterSeq: 0, consequenceSeq: 0, consequences: [],
      ledgerSeq: 0, ledgerEntries: [],
      ledgers: MC.newLedgers(), routineLog: [], resultLog: [], seatProfileId: null, supplyProfileId: null,
      repetition: { seed: {}, conflict: {}, skeleton: {} }, supplyLog: [], handlingLog: [],
      careerUsed: { seed: {}, kind: {}, topic: {}, optionGroup: {}, form: {} },
      entityUsed: null,
      escalationQueue: [], escalationSeq: 0,
      grassrootsCadres: null, grassrootsHistory: [],
      handoverRecords: [], handoverSeq: 0, seatTenure: null,
      nonLineLastMonth: 0, nonLineLog: [], redlineLog: [], temptationAccepted: 0,
      suddenLastMonth: 0, suddenLog: [],
      pendingDisciplineFacts: [],
      org: { seq: 0, nextDueMonth: null, pending: null, appointments: [],
        log: [], originCounts: {}, deptTendency: {} },
      archive: { matters: 0, matterStatuses: {}, supplyHistory: [], ledgerEntries: 0,
        ledgerBySource: {}, achievementByKind: {}, riskEntries: 0,
        consequencesFired: 0, routineLog: 0, supplyLog: 0 },
      perfYear: { weighted: 0, weight: 0, items: [] },
      perfHistory: [], achievementLedger: [], riskLedger: [], pendingPromotionPol: [], team: null,
matters: [], projects: []
    };
    return s.core2;
  };
  MC.ensure = function (s) {
    if (!s.core2) return MC.init(s);
    var core = s.core2;
    if (core.schema === 2) {
      var oldMatters = core.matters || [];
      core.schema = 3; core.agenda = null; core.matterSeq = 0; core.consequenceSeq = 0;
      core.consequences = []; core.matters = [];
      oldMatters.forEach(function (m) {
        var entity = MC.createMatter(core, {
          seedId: m.id || 'legacy', title: m.title || '历史事项', body: '',
          source: 'legacy-history', status: 'closed', weight: 1,
          seatProfileId: false,
          choice: m.choice ? { label: m.choice, month: m.month || core.month } : null
        });
        entity.history.push({ month: m.month || core.month, from: null, to: 'closed', reason: 'schema2历史记录迁入' });
      });
    }
    if (core.schema !== 3) return MC.init(s);
    /* 旧档 core.seed 缺失/与局种子脱钩时回填 s.seed（见 init 注释）；
     * 已认领人名在 entityUsed 账上不重抽，只影响此后供给派生。 */
    if (s.seed != null) core.seed = s.seed >>> 0;
    core.matters = core.matters || []; core.consequences = core.consequences || []; core.routineLog = core.routineLog || [];
    core.resultLog = core.resultLog || [];
    (core.projects || []).forEach(function (p) { p.line = p.line || 'mca'; p.band = p.band || 'county'; });
    core.ledgerEntries = core.ledgerEntries || []; core.ledgerSeq = core.ledgerSeq || core.ledgerEntries.length;
    core.achievementLedger = core.achievementLedger || []; core.riskLedger = core.riskLedger || [];
    core.pendingPromotionPol = core.pendingPromotionPol || []; core.team = core.team || null;
    core.matterSeq = core.matterSeq || core.matters.length;
    core.repetition = core.repetition || { seed: {}, conflict: {}, skeleton: {} };
    core.repetition.seed = core.repetition.seed || {}; core.repetition.conflict = core.repetition.conflict || {};
    core.repetition.skeleton = core.repetition.skeleton || {}; core.supplyLog = core.supplyLog || [];
    /* 生涯级已用账与升级队列跨座位继承：平调换属地/换部门不重置，
     * 归档压缩也不清（只清已结事项明细）。 */
    core.careerUsed = core.careerUsed || { seed: {}, kind: {}, topic: {}, optionGroup: {}, form: {} };
    ['seed','kind','topic','optionGroup','form'].forEach(function (k) {
      core.careerUsed[k] = core.careerUsed[k] || {}; });
    /* 实体生涯已用账（人名/属地/机构/项目）：随存档持久化，读档不重抽。
     * core 建制前 people/canon 在 state 上记的账合并进来，不分家。 */
    if (ST.svc.entity) {
      var entityLedger = ST.svc.entity.ledger(core);
      if (s.entityUsed && s.entityUsed !== entityLedger) {
        Object.keys(s.entityUsed).forEach(function (k) {
          Object.keys(s.entityUsed[k] || {}).forEach(function (n) {
            if (entityLedger[k] && !entityLedger[k][n])
              entityLedger[k][n] = s.entityUsed[k][n];
          });
        });
        s.entityUsed = entityLedger;
      }
    }
    core.escalationQueue = core.escalationQueue || [];
    core.escalationSeq = core.escalationSeq || 0;
    core.grassrootsCadres = core.grassrootsCadres || null;
    core.grassrootsHistory = core.grassrootsHistory || [];
    core.handoverRecords = core.handoverRecords || [];
    core.handoverSeq = core.handoverSeq || core.handoverRecords.length;
    core.seatTenure = core.seatTenure || null;
    core.nonLineLastMonth = core.nonLineLastMonth || 0;
    core.nonLineLog = core.nonLineLog || []; core.redlineLog = core.redlineLog || [];
    core.suddenLastMonth = core.suddenLastMonth || 0;
    core.suddenLog = core.suddenLog || [];
    core.temptationAccepted = core.temptationAccepted || 0;
    core.pendingDisciplineFacts = core.pendingDisciplineFacts || [];
    core.org = core.org || { seq: 0, nextDueMonth: null, pending: null,
      agendaQueue: null,
      appointments: [], log: [], originCounts: {}, deptTendency: {} };
    core.handlingLog = core.handlingLog || [];
    core.archive = core.archive || { matters: 0, matterStatuses: {}, supplyHistory: [], ledgerEntries: 0,
      ledgerBySource: {}, achievementByKind: {}, riskEntries: 0,
      consequencesFired: 0, routineLog: 0, supplyLog: 0 };
    core.archive.matterStatuses = core.archive.matterStatuses || {};
    core.archive.supplyHistory = core.archive.supplyHistory || [];
    core.archive.ledgerBySource = core.archive.ledgerBySource || {};
    core.archive.achievementByKind = core.archive.achievementByKind || {};
    core.consequenceSeq = core.consequenceSeq || core.consequences.length;
    /* 健康长期数值（2026-12-21 wang 几选几定稿）：core.health 与
     * state.attrs.health 双写同步（syncAttrs 对账），旧档无字段按
     * attrs.health/90 回填，跨月跨座位不重置。 */
    if (typeof core.health !== 'number')
      core.health = s.attrs && typeof s.attrs.health === 'number' ? s.attrs.health : 90;
    core.health = I.clamp(core.health, 0, 100);
    if (core.healthSyncedValue === undefined) core.healthSyncedValue = null;
    /* 玩家名单一真源：班子玩家席位名必须与 s.name 同步，
     * 不能另生成一个人名导致三页两个「你」。 */
    if (s.name) core.playerName = s.name;
    if (core.team && core.team.members && core.playerName)
      core.team.members.forEach(function (m) {
        if (m.isPlayer) m.name = core.playerName;
      });
    core.healthLog = core.healthLog || [];
    /* 无标记件迁移（座位门防绕）：未结且无 seatProfileId 的
     * 旧件此前在所有座位门下永久豁免，换座位照样进新箱。
     * 安全口径：能查到换座位月（现座位任期起点/最近交接月）
     * 且件创建于换座位之前 → 旧座位件，关闭移交；查不到或
     * 创建于现座位任内 → 盖当前座位章，此后受座位门约束。 */
    if (core.seatProfileId) {
      var seatChangeMonth = 0;
      if (core.seatTenure && core.seatTenure.sinceMonth)
        seatChangeMonth = Math.max(seatChangeMonth,
          core.seatTenure.sinceMonth);
      (core.handoverRecords || []).forEach(function (r) {
        if (r && r.month) seatChangeMonth = Math.max(seatChangeMonth, r.month);
      });
      if (core.handoverRecordedFor && core.handoverRecordedFor.month)
        seatChangeMonth = Math.max(seatChangeMonth,
          core.handoverRecordedFor.month);
      (core.matters || []).forEach(function (m) {
        if (!m || m.seatProfileId) return;
        if (['closed','failed'].indexOf(m.status) >= 0) return;
        if (m.kind === 'project') return; /* 项目镜像无座位归属 */
        if (seatChangeMonth > 1 && (m.createdMonth || 0) > 0 &&
            m.createdMonth < seatChangeMonth &&
            m.channel !== 'handover') {
          var fromStatus = m.status;
          m.status = 'closed';
          m.updatedMonth = Math.max(1, core.month || 1);
          m.history = m.history || [];
          m.history.push({ month: m.updatedMonth, from: fromStatus,
            to: 'closed',
            reason: '无座位标记的旧座位未结件，迁移时移交继任者关闭' });
        } else {
          m.seatProfileId = core.seatProfileId;
        }
      });
    }
    return core;
  };
  I.project = function project(core, id) {
    return core.projects.filter(function (p) { return p.id === id; })[0];
  }
  /* ===== [MC-02] 结算单入口与处分/围猎队列 ===== */
  /* ---- 第3步：结算单入口 ----
   * 所有新核心指标变化（信任/班子/口碑/风险/绩效/政绩）只经 applyLedger。
   * 每笔 entry 记录 month/matterId/source/reason 与 before/after/delta；
   * 绩效只进当年 perfYear；政绩只允许长期影响核验类入账，普通选项带
   * achievement 会被拒绝并记入 entry.rejectedAchievement。 */
  MC.ACHIEVEMENT_KINDS = ['project-completed', 'project-operating', 'project-failed-clawback', 'long-term-verified'];
  /* 政绩负下限（审计残余4）：烂尾清算保留负信号，但扣回不得
   * 过头把生涯账打穿——地板-10，超出部分截断并记 requested。 */
  MC.ACHIEVEMENT_FLOOR = -10;
  MC.applyLedger = function (core, spec) {
    spec = spec || {};
    if (!spec.source || !spec.reason) return { ok: false, error: 'ledger-source-reason-required' };
    core.ledgerEntries = core.ledgerEntries || [];
    core.ledgerSeq = (core.ledgerSeq || 0) + 1;
    var month = Math.max(1, core.month || 1);
    var L = core.ledgers;
    var entry = {
      id: 'ledger-' + core.ledgerSeq, month: month,
      matterId: spec.matterId || null, matterIds: spec.matterIds || null, source: spec.source, reason: spec.reason,
      before: { trust: L.trust, team: L.team, rep: L.rep, risk: L.risk, achievement: L.achievement },
      delta: {}, after: null, perf: null, achievement: null, riskEntry: null
    };
    var e = spec.effects || {};
    ['trust', 'team', 'rep', 'risk'].forEach(function (k) {
      if (typeof e[k] !== 'number' || !e[k]) return;
      var cur = L[k], delta = e[k];
      if (spec.scale === 'option') {
        delta = e[k] * (k === 'risk' && e[k] > 0 ? 0.18 : 0.35);
        var factor = k === 'risk'
          ? (delta > 0 ? 1 : Math.max(0.15, cur / 100))
          : (delta > 0 ? Math.max(0.15, 1 - cur / 100) : Math.max(0.15, cur / 100));
        delta = delta * factor;
      }
      L[k] = I.clamp(cur + delta, 0, 100);
      entry.delta[k] = L[k] - cur;
    });
    if (spec.perf != null) {
      var perf = typeof spec.perf === 'number' ? { score: spec.perf } : spec.perf;
      var weight = perf.weight == null ? 1 : perf.weight;
      core.perfYear.weighted += perf.score * weight;
      core.perfYear.weight += weight;
      var item = { label: perf.label || spec.reason, score: perf.score, weight: weight,
        month: month, matterId: entry.matterId, source: spec.source, reason: spec.reason,
        identityClass: perf.identityClass || spec.identityClass || null };
      core.perfYear.items.push(item);
      entry.perf = item;
    }
    if (spec.perfClose) {
      var archived = core.perfYear.weight ? Math.round(core.perfYear.weighted / core.perfYear.weight) : null;
      if (archived != null) core.perfHistory.push(archived);
      entry.perfArchive = archived;
      core.perfYear = { weighted: 0, weight: 0, items: [] };
    }
    if (spec.achievement != null) {
      var ach = typeof spec.achievement === 'number' ? { amount: spec.achievement } : spec.achievement;
      if (MC.ACHIEVEMENT_KINDS.indexOf(ach.kind) < 0 || !ach.amount) {
        entry.rejectedAchievement = { amount: ach.amount || 0, kind: ach.kind || null,
          error: 'achievement-requires-long-term-verification' };
      } else {
        var beforeAch = L.achievement;
        L.achievement = Math.max(MC.ACHIEVEMENT_FLOOR, beforeAch + ach.amount);
        var appliedAch = Math.round((L.achievement - beforeAch) * 100) / 100;
        entry.delta.achievement = appliedAch;
        entry.achievement = { amount: appliedAch, requested: ach.amount,
          floored: appliedAch !== ach.amount, kind: ach.kind, projectId: ach.projectId || null,
          account: ach.account || null, before: beforeAch, after: L.achievement };
        var achRow = { month: month, matterId: entry.matterId, source: spec.source,
          reason: spec.reason, project: ach.projectId || null, projectId: ach.projectId || null, amount: appliedAch, requested: ach.amount, kind: ach.kind,
          account: ach.account || null,
          before: beforeAch, after: L.achievement, ledgerId: entry.id };
        core.achievementLedger.push(achRow);
        /* 第8步：核验政绩同时排入晋升账本待同步队列。队列独立于年度归档，
         * syncAttrs 以 ledgerId 幂等写入 s.polLedger，避免归档后丢失或重复记账。 */
        core.pendingPromotionPol = core.pendingPromotionPol || []; core.team = core.team || null;
        core.pendingPromotionPol.push(Object.assign({}, achRow));
      }
    }
    if (spec.riskEntry) {
      var riskItem = { month: month, matterId: entry.matterId, source: spec.source, reason: spec.reason,
        text: spec.riskEntry, amount: entry.delta.risk || 0, ledgerId: entry.id };
      core.riskLedger.push(riskItem);
      entry.riskEntry = riskItem;
    }
    entry.after = { trust: L.trust, team: L.team, rep: L.rep, risk: L.risk, achievement: L.achievement };
    core.ledgerEntries.push(entry);
    return { ok: true, entry: entry };
  };

  /* ---- 处分立案队列（纵向收官审计阻断2）----
   * 诱惑暴露查实/人事红线/危机强推都是已发生的违规事实，必须进
   * punish 的 disciplineEvidence 才能被审查定档；此前只写风险账，
   * 审查永远无事实可查（1377次全通过、处分0）。
   * core 层没有 state 引用（advanceMonth/afterChannelResolve 只拿
   * core），事实先入 core.pendingDisciplineFacts 队列，由
   * syncAttrs/resolveInstance 拿到 state 时统一落账（uid 幂等，
   * recordEvidence 自带去重，重复 flush 不双记）。 */
  MC.queueDisciplineFact = function (core, fact) {
    if (!core || !fact || !fact.uid) return null;
    core.pendingDisciplineFacts = core.pendingDisciplineFacts || [];
    if (core.pendingDisciplineFacts.some(function (f) { return f.uid === fact.uid; }))
      return null;
    var row = { uid: fact.uid, nature: fact.nature || 'duty',
      points: fact.points || 6, proven: fact.proven !== false,
      mitigable: !!fact.mitigable, note: fact.note || '',
      month: Math.max(1, core.month || 1) };
    if (fact.amount != null) row.amount = fact.amount;
    if (fact.criminal) row.criminal = true;
    core.pendingDisciplineFacts.push(row);
    return row;
  };
  MC.flushDisciplineFacts = function (s) {
    if (!s || !s.core2 || !ST.svc.punish || !ST.svc.punish.recordEvidence) return 0;
    var core = s.core2, queue = core.pendingDisciplineFacts || [];
    if (!queue.length) return 0;
    var landed = 0;
    queue.forEach(function (f) {
      if (ST.svc.punish.recordEvidence(s,
        { nature: f.nature, points: f.points, proven: f.proven,
          mitigable: f.mitigable, amount: f.amount, criminal: f.criminal },
        f.uid, f.note)) landed += 1;
    });
    core.pendingDisciplineFacts = [];
    return landed;
  };

  /* ---- 围猎/说情实际收取金额（外部测试 P2-4/P2-5）----
   * 此前接受围猎只给项目加速与风险，非法所得收益侧为空，处分
   * 事实 amount 恒 0、司法移送永不触发。金额口径：econ
   * bribeByRank 是涉案累计量级（科员至科级 T2 0.5–50 万、处级
   * 30–500 万、厅级 100–1000 万、更高 1000 万–1 亿），单次围猎
   * 好处取其低端零头按座位档缩放：科员购物卡/红包小额，主官
   * 干股/代持大额。司法门槛 3 万（powers.justice）：科员/内设/
   * 副职单次不达线、累犯累计才达线；部门主官以上单次大额可
   * 达线。单笔达 30 万（门槛 10 倍）标 criminal。亲属请托类
   * 围猎与无金钱说情不产生金额，只记人情账与作风事实。 */
  I.TEMPTATION_AMOUNT_WAN = {
    staff: [0.2, 0.8], inner: [0.5, 2], deputy: [0.8, 2.5],
    'dept-chief': [2, 10], territorial: [2, 10], leader: [8, 40],
    'prov-leader': [30, 150], central: [50, 250]
  };
  MC.temptationAmount = function (core, matter) {
    var nl = matter && matter.nonLine;
    if (!nl) return 0;
    if (nl.category === 'temptation' && nl.kind === 'relative') return 0;
    if (nl.category === 'pleading' && nl.kind !== 'case-plead') return 0;
    if (nl.category !== 'temptation' && nl.category !== 'pleading') return 0;
    var range = I.TEMPTATION_AMOUNT_WAN[nl.tier] || I.TEMPTATION_AMOUNT_WAN['dept-chief'];
    if (nl.category === 'pleading') range = [range[0], Math.max(range[0], range[1] * 0.6)];
    var g = I.hash((core.seed || 20261218) + '|temptation-amount|' + matter.id);
    return Math.round((range[0] + (range[1] - range[0]) * g) * 10000 / 100) * 100;
  };
  MC.CRIMINAL_AMOUNT = 300000;
  /* 非法所得入队：core 层无 state，与处分事实同路，syncAttrs/
   * 定案后 flush 到 asset.addIllegal（进 asset.illegal 与
   * assetLog，审查退赃/追缴从同一池子扣，双向对上）。 */
  MC.queueIllegalGain = function (core, gain) {
    if (!core || !gain || !gain.uid || !(gain.amount > 0)) return null;
    core.pendingIllegalGains = core.pendingIllegalGains || [];
    if (core.pendingIllegalGains.some(function (x) { return x.uid === gain.uid; }))
      return null;
    var row = { uid: gain.uid, amount: Math.round(gain.amount),
      note: gain.note || '', month: Math.max(1, core.month || 1) };
    core.pendingIllegalGains.push(row);
    return row;
  };
  MC.flushIllegalGains = function (s) {
    if (!s || !s.core2 || !ST.svc.asset || !ST.svc.asset.addIllegal) return 0;
    var core = s.core2, queue = core.pendingIllegalGains || [];
    if (!queue.length) return 0;
    queue.forEach(function (g) { ST.svc.asset.addIllegal(s, g.amount, g.note); });
    core.pendingIllegalGains = [];
    return queue.length;
  };
  I.amountText = function amountText(amount) {
    return amount >= 10000 ?
      '约' + (Math.round(amount / 1000) / 10) + '万元' :
      '约' + amount + '元';
  }
  MC.amountText = I.amountText;

  /* ===== [MC-03] 事项状态机与文本清洗 ===== */
  MC.STATUSES = ['inbox','active','awaiting_authorization','implementing','monitoring','closed','escalated','failed'];
  MC.TRANSITIONS = {
    inbox: ['active','escalated','closed','failed'],
    active: ['awaiting_authorization','implementing','monitoring','escalated','closed','failed'],
    awaiting_authorization: ['active','implementing','escalated','closed','failed'],
    implementing: ['monitoring','escalated','closed','failed'],
    monitoring: ['active','escalated','closed','failed'],
    escalated: ['active','awaiting_authorization','implementing','closed','failed'],
    closed: [],
    failed: []
  };
  /* 深拷贝（纯数据）：递归实现替代 JSON 往返，供给热路径每件干跑
   * 都要克隆座位/上下文，JSON 序列化曾占单线模拟一半耗时。
   * 语义对齐 JSON：undefined 属性丢弃、数组 undefined 转 null。 */
  I.clone = function clone(v) {
    if (v == null || typeof v !== 'object') return v;
    if (Array.isArray(v)) {
      var arr = new Array(v.length);
      for (var i = 0; i < v.length; i++)
        arr[i] = v[i] === undefined ? null : I.clone(v[i]);
      return arr;
    }
    var out = {};
    for (var k in v) {
      if (!Object.prototype.hasOwnProperty.call(v, k)) continue;
      if (v[k] === undefined || typeof v[k] === 'function') continue;
      out[k] = I.clone(v[k]);
    }
    return out;
  }
  /* 中央尺度（wang 2026-12-20 截图裁定）：中央事项决策对象白名单
   * ——定方向/定规则/定人事布局/定排序/改革授权/风险底线。
   * 地方形态（议程排队、单省先行试点公示节点、具体项目排期、
   * 排队口子/分两批兑现式通用尾巴）中央禁入：池子、生成、交叉、
   * 非条线所有供给路径在创建层过闸，命中即清洗并记账。改革授权
   * 语境的试点（授权边界/核验扩围）是中央决策，不在禁入之列。 */
  MC.CENTRAL_DECISION_WHITELIST = ['定方向', '定规则', '定人事布局',
    '定排序', '改革授权', '风险底线'];
  I.CENTRAL_LOCAL_FORM = /议程谁先谁后|议程排序|先行试点|试点并公示节点|不留排队口子|分两批兑现|等条件成熟再启动|先维持现状|项目排期|排队公示|窗口排队|排队等候|等了半天|办事群众排队|窗口经办|基层窗口/;
  MC.centralLocalFormHits = function (text) {
    var hits = [], re = new RegExp(I.CENTRAL_LOCAL_FORM.source, 'g'), m;
    while ((m = re.exec(String(text || '')))) hits.push(m[0]);
    return hits;
  };
  MC.centralDecisionClass = function (text) {
    var t = String(text || '');
    if (/人事|任命|梯队|布局|人选|干部/.test(t)) return '定人事布局';
    if (/授权|试点扩围|突破规则/.test(t)) return '改革授权';
    if (/底线|风险|兑付|保供|安全/.test(t)) return '风险底线';
    if (/排序|公式|切分|盘子|额度|指标/.test(t)) return '定排序';
    if (/方向|战略|定调|口径/.test(t)) return '定方向';
    return '定规则';
  };
  /* 属地层级闸（wang 2026-12-22 真机：部委出「松湾县民大会议
   * 议案」）：事项属地比座位管辖细两级以上（中央-县/市、省-县、
   * 市-镇）即单点地方事项越级供给，创建层改辖区口径（全国/
   * 全省/全市）；细一级是正常下级督查（中央点名某省、省点名
   * 某市）保留。临江高配省名保留。无地名的地方机构形态
   * （县民大/县政府）同理改辖区机构口径。 */
  I.BAND_RANK = { town: 1, street: 1, county: 2, city: 3, province: 4, central: 5 };
  I.BAND_SCOPE_WORD = { county: '全县', city: '全市', province: '全省', central: '全国' };
  I.LOCALITY_RANK = { '镇': 1, '街道': 1, '县': 2, '区': 2, '市': 3, '省': 4 };
  I.GENERIC_PLACE_STEM = /^(各|全|某|哪个|困难|末位|区|市|县|乡镇|农村|集|都市|城|新|老|跨|在|到|去|回|离|进|出|是|的|和|与|及|等|先|再|就|都|还|已|未|不|无|有|一|两|三|几|多|少|大|小|上|下|中|内|外|本|该|此|其|之|为|被|把|让|给|向|从|对|于|以|因|由|经|过|后|前|间|里|边|面|方|部|局|厅|委|院|办|组|队|所|站|中心|园区|社区|村|农贸|互|边贸|物流|产业|化工|科创|老旧|山洪|危险|采空|塌陷|临时|安置|主城|新院|院|灌|景|学|校|厂|矿|港|湾|岛|山|河|湖|江|海|田|园|桥|路|街|巷|村镇|市县|区县|省市|县市|镇街|街道)/;
  MC.jurisdictionHits = function (band, text) {
    var seatRank = I.BAND_RANK[band] || 0, hits = [];
    if (seatRank < 3) return hits;
    var re = /([\u4e00-\u9fa5]{2,3})(街道|镇|县|市|省)(?=(?:民大|委员会|政府|法院|检察院|监察委员会|会议|代表|平台|园区|债务|项目|考核|整改|排序|局|厅|委|办|中心|学校|医院|企业|群众|居民|村民|干部|书记|县长|市长|镇长|主任|局长|厅长|集镇|整治|建设|发展|治理|服务|民生|就业|社保|养老|教育|医疗|交通|水利|农业|产业|招商|征地|拆迁|信访|安全|消防|防汛|环保|市场|窗口|经办|补贴|救助|低保|文化|旅游|应急|司法|审计|财政|税务|金融|数据|统计|生态|住房|城乡|农村|乡村|社区|的))/g, m;
    while ((m = re.exec(String(text || '')))) {
      if (m[1] + m[2] === '临江省') continue;
      if (I.GENERIC_PLACE_STEM.test(m[1]) || /[和与]/.test(m[1]) || /乡镇$/.test(m[0])) continue;
      if (seatRank - (I.LOCALITY_RANK[m[2]] || 0) >= 2) hits.push(m[0]);
    }
    return hits;
  };
  I.jurisdictionGate = function jurisdictionGate(spec) {
    if (!spec || !spec.seat) return spec;
    var band = spec.seat.band, seatRank = I.BAND_RANK[band] || 0;
    if (seatRank < 3) return spec;
    var scope = I.BAND_SCOPE_WORD[band] || '辖区', stripped = 0;
    function clean(text) {
      if (!text) return text;
      var out = String(text).replace(
        /([\u4e00-\u9fa5]{2,3})(街道|镇|县|市|省)(?=(?:民大|委员会|政府|法院|检察院|监察委员会|会议|代表|平台|园区|债务|项目|考核|整改|排序|局|厅|委|办|中心|学校|医院|企业|群众|居民|村民|干部|书记|县长|市长|镇长|主任|局长|厅长|集镇|整治|建设|发展|治理|服务|民生|就业|社保|养老|教育|医疗|交通|水利|农业|产业|招商|征地|拆迁|信访|安全|消防|防汛|环保|市场|窗口|经办|补贴|救助|低保|文化|旅游|应急|司法|审计|财政|税务|金融|数据|统计|生态|住房|城乡|农村|乡村|社区|的))/g,
        function (whole, stem, suffix) {
          if (whole === '临江省' || I.GENERIC_PLACE_STEM.test(stem) || /[和与]/.test(stem) || /乡镇$/.test(whole)) return whole;
          if (seatRank - (I.LOCALITY_RANK[suffix] || 0) < 2) return whole;
          stripped++; return scope;
        });
      /* 群众形态闸（wang 2026-12-22：部委事项群众找上门不合
       * 层级）：找上门/联名反映/等答复/窗口排队只许属地基层，
       * 省/中央改信访转办督查、舆情研判口径。 */
      if (seatRank >= 4) {
        out = out.replace(/找上门/g, '通过信访渠道反映')
          .replace(/联名反映/g, '联名信访转办')
          .replace(/等答复/g, '信访转办待督查')
          .replace(/[^，。；]{0,12}窗口排队[^，。；]*/g, '基层服务窗口等待时长督查')
          .replace(/排队等候/g, '经办服务时限核查');
      }
      /* 无地名地方机构：县民大/镇政府等细两级机构改辖区口径。 */
      out = out.replace(/(县|镇|街道)(民大|委员会|政府|法院|检察院|监察委员会)/g,
        function (whole, lvl, organ) {
          if (seatRank - (I.LOCALITY_RANK[lvl] || 0) < 2) return whole;
          stripped++; return scope + organ;
        });
      return out;
    }
    spec.title = clean(spec.title); spec.body = clean(spec.body);
    (spec.options || []).forEach(function (o) { o.label = clean(o.label); });
    if (spec.context) ['object', 'sticking', 'resource', 'opponent',
      'decisionObject', 'actor'].forEach(function (k) {
        if (spec.context[k]) spec.context[k] = clean(spec.context[k]); });
    if (stripped) spec.jurisdictionGate = { band: band, strippedLocalities: stripped };
    return spec;
  };
  MC.jurisdictionGate = I.jurisdictionGate;
  /* 选项权力尺度闸（wang 2026-12-22：科员选项强压省份接受）：
   * 科员只拟稿/核数/请示/报批，内设拟方案报批，副职协调建议
   * 报正职定案，强压/拍板/定清只许正职主官。按当前座位
   * profile.seat 分档改写选项动词，效果数值不动。 */
  I.powerScaleGate = function powerScaleGate(core, spec) {
    var profile = core && core.seatProfile;
    var role = (profile && profile.seat) || (spec.seat && spec.seat.kind) || '';
    if (!/staff|inner|deputy|vice|exec/.test(role)) return spec;
    var staff = /staff/.test(role), inner = /inner/.test(role);
    (spec.options || []).forEach(function (o) {
      if (!o.label) return;
      if (staff || inner) {
        o.label = o.label
          .replace(/强压各方接受：([^，。]*)一律按我方方案/g,
            '拟稿建议按我方方案报批：$1请领导定夺')
          .replace(/强压/g, '拟稿建议')
          .replace(/按上一环口径定清/g, staff ? '核数后拟稿报批' : '拟方案报批')
          .replace(/定清/g, staff ? '核清报批' : '拟清报批')
          .replace(/拍板/g, '报批请示')
          .replace(/一律按我方方案/g, '建议按我方方案报批')
          .replace(/通报问责/g, '拟稿建议通报问责')
          .replace(/冻结/g, '拟稿建议冻结');
      } else {
        o.label = o.label
          .replace(/强压各方接受/g, '协调各方接受建议方案')
          .replace(/强压/g, '协调推动')
          .replace(/拍板/g, '协调后报正职定案')
          .replace(/一律按我方方案/g, '建议按我方方案推进');
      }
    });
    return spec;
  };
  MC.powerScaleGate = I.powerScaleGate;
  I.centralScaleGate = function centralScaleGate(spec) {
    if (!spec || !spec.seat || spec.seat.band !== 'central') return spec;
    var stripped = [];
    function clean(text) {
      if (!text) return text;
      var out = String(text)
        .replace(/政议局议程谁先谁后/g, '中央规则口径统一')
        .replace(/议程排序/g, '议事规则')
        .replace(/，[^，。；]{2,10}先行试点并公示节点/g, '，全国规则统一后分步推开')
        .replace(/先行试点/g, '分步推开')
        .replace(/，[^，。；]{2,10}先行(?=[，。；]|$)/g, '，全国统一口径执行')
        .replace(/不留排队口子/g, '责任清单同步公开')
        .replace(/分两批兑现/g, '分步推开并逐项核验')
        .replace(/等条件成熟再启动/g, '等专题研究后再下发')
        .replace(/先维持现状/g, '维持全国现行口径')
        .replace(/项目排期/g, '项目排序规则')
        .replace(/排队公示/g, '公开排序')
        .replace(/[^，。；]{0,12}窗口排队[^，。；]*/g, '全国基层服务窗口等待时长督查')
        .replace(/[^，。；]{0,12}排队等候[^，。；]*/g, '全国经办服务时限标准核查')
        .replace(/等了半天/g, '等待时长超标')
        .replace(/办事群众排队/g, '基层经办等待时长')
        .replace(/窗口经办/g, '全国经办服务标准')
        .replace(/基层窗口/g, '全国基层服务标准');
      if (out !== text) stripped.push(text);
      return out;
    }
    spec.title = clean(spec.title); spec.body = clean(spec.body);
    (spec.options || []).forEach(function (o) { o.label = clean(o.label); });
    if (spec.context) ['object', 'sticking', 'resource', 'opponent',
      'decisionObject'].forEach(function (k) {
        if (spec.context[k]) spec.context[k] = clean(spec.context[k]); });
    spec.context = spec.context || {};
    if (!spec.context.decisionClass)
      spec.context.decisionClass = MC.centralDecisionClass(
        spec.title + spec.body + (spec.context.object || ''));
    spec.centralScale = { decisionClass: spec.context.decisionClass,
      strippedLocalForms: stripped.length };
    return spec;
  }
  MC.centralScaleGate = I.centralScaleGate;
  MC.centralCleanText = function (text) {
    var spec = I.centralScaleGate({ seat: { band: 'central' }, title: text,
      body: '', options: [], context: {} });
    return spec.title;
  };
  MC.findMatter = function (core, id) {
    return (core.matters || []).filter(function (m) { return m.id === id; })[0] || null;
  };
  /* 玩家可见文本清洗（审计4/5）：context.object 曾拼入英文
   * action/form（grab:account、名单:appeal），回访/延期标题直接
   * 泄漏。action 词换中文动作名，form 后缀整段剥掉（形态已由
   * context.form 与标题后缀表达，不靠 object 尾巴）。 */
  I.OBJECT_ACTION_CN = { grab: '抢盘子', claim: '揽活', complain: '告状',
    leak: '放风', credit: '抢功', shield: '护短', dodge: '推责',
    procedure: '卡程序', shirk: '撂挑子', alliance: '串联' };
  I.OBJECT_ACTION_RE = Object.keys(I.OBJECT_ACTION_CN).map(function (k) {
    return { re: new RegExp(k + '(?=[:：]|$)', 'g'), cn: I.OBJECT_ACTION_CN[k] };
  });
  I.cleanObjectText = function cleanObjectText(text) {
    var out = String(text == null ? '' : text);
    /* 快路径：无英文泄漏/座位后缀的纯中文对象名直接返回
     * （供给与装箱热路径每件多次调用）。 */
    if (!/[A-Za-z:：]/.test(out) && out.indexOf('（') < 0)
      return out.trim();
    I.OBJECT_ACTION_RE.forEach(function (pair) {
      out = out.replace(pair.re, pair.cn);
    });
    /* form 后缀后常跟座位透镜括号（…:appeal（区县与市直部门·…）），
     * 也常被 decisionObject 拼接成「…:appeal怎么定」（外部报告 P2-2）：
     * 后跟中文同样是内部形态后缀，整段剥掉，只认英文词边界。 */
    out = out.replace(/[:：](appeal|audit|supervision|capacity|standard|oldaccount|order|account|accept|auth|people|resource|direction|rules|personnel|accountability|acceptance|chairman|premier)(?![A-Za-z])/g, '');
    /* 残留半角冒号（中央座位透镜「对象:定方向」等拼接串）统一全角；
     * 数字间冒号（时刻类）不动。 */
    out = out.replace(/([^0-9]):(?=[^0-9]|$)/g, '$1：');
    /* 座位/范围后缀（市·人力资源科员）（区县与市直部门·核实清单后报送）
     * 是内部定位字段，不进玩家可见标题/对象名。 */
    out = out.replace(/（[^）]*·[^）]*）/g, '');
    return out.replace(/[:：]+$/, '').trim();
  }
  MC.cleanObjectText = I.cleanObjectText;
  /* 标题呈现（真机截图 2026-12-21）：去座位/决策后缀并限长。
   * 超长时先剥括号补充、去掉尾巴里复述的标题头，再按冒号结构
   * 压缩尾巴，不硬切残字；简报保留「运行简报」可辨后缀。 */
  I.shortMatterTitle = function shortMatterTitle(title, max) {
    max = max || 26;
    var out = I.cleanObjectText(title)
      .replace(/^(未办完|未办结|处置失控|暂缓后矛盾升级|退回后出现新分歧|补齐依据后待定|联动第\d+环)：/, '')
      .replace(/（定[^）]{1,6}）$/, '').replace(/（验收）$/, '').trim();
    if (/运行简报$/.test(out))
      return out.length > max ? out.replace(/运行简报$/, '').slice(0, max - 4) + '运行简报' : out;
    /* 冒号结构去重：头里的括号补充、尾巴里复述的标题头都去掉。 */
    var colon = out.indexOf('：');
    if (colon >= 4) {
      var h0 = out.slice(0, colon).replace(/（[^）]*）/g, '').trim();
      var t0 = out.slice(colon + 1).split('的' + h0).join('');
      if (t0.indexOf(h0) === 0) t0 = t0.slice(h0.length);
      else if (h0.length >= 6 && t0.indexOf(h0) > 0)
        t0 = t0.replace(h0, '');
      t0 = t0.replace(/^[：，、的]+/, '');
      if (h0.length >= 4 && t0.length >= 3) out = h0 + '：' + t0;
    }
    if (out.length <= max) return out;
    var noParen = out.replace(/（[^）]*）/g, '').trim();
    if (noParen.length >= 6) out = noParen;
    if (out.length <= max) return out;
    var idx = out.indexOf('：');
    if (idx >= 4) {
      var head = out.slice(0, idx), tail = out.slice(idx + 1);
      tail = tail.split('的' + head).join('').split(head).join('')
        .replace(/^(哪个|各|困难)(区县|市县|乡镇街道)的/, '')
        .replace(/与[^与，。：等排]{2,8}(?=排队|等答复|等结果|联名|反映)/, '')
        .replace(/等(答复|结果)$/, '')
        .replace(/^[：，、的]+/, '');
      if (head.length + 1 + tail.length <= max) return head + '：' + tail;
      var idx2 = tail.indexOf('：');
      if (idx2 >= 4 && head.length + 1 + idx2 <= max)
        return head + '：' + tail.slice(0, idx2);
      /* 会议标题超长时压议题尾巴、不丢议题：此前只返回会议名，
       * 玩家满屏「政议局常委会会议」看不出议什么。 */
      if (/会议$|办公会$/.test(head)) {
        var meetTail = tail.replace(/[《》]/g, '');
        var room = max - head.length - 1;
        if (room >= 8) {
          var cutTail = meetTail.slice(0, room);
          var comma2 = Math.max(cutTail.lastIndexOf('，'),
            cutTail.lastIndexOf('、'));
          return head + '：' +
            (comma2 >= 8 ? cutTail.slice(0, comma2) : cutTail);
        }
      }
      if (head.length >= (max <= 18 ? 6 : 8) && head.length <= max)
        return head;
      return head.length <= max ? head : head.slice(0, max);
    }
    var cut = out.slice(0, max);
    var comma = Math.max(cut.lastIndexOf('，'), cut.lastIndexOf('、'));
    return (comma >= 14 ? cut.slice(0, comma) : cut.replace(/（[^）]*$/, '').trim());
  }
  MC.shortMatterTitle = I.shortMatterTitle;
  /* 选项呈现：短句动作+代价。超长只从尾部按分句丢弃拼接尾巴
   * （座位/范围/复述句），不硬切词；首句动作与紧跟的代价保留。 */
  I.shortOptionLabel = function shortOptionLabel(label, max) {
    max = max || 38;
    var out = I.cleanObjectText(label)
      .replace(/（[^）]*(核实报送|定方向|定盘子|定排序|定分管|拟口径)）$/, '')
      /* 选项代价句式（wang 2026-12-22：「得罪派遣公司是什么鬼」）：
       * 「得罪/触怒/惹恼XX」不是代价说明，兜底换具体后果。 */
      .replace(/，(得罪|触怒|惹恼)[^，。]*$/, '，对方可能反弹施压')
      .trim();
    while (out.length > max) {
      var comma = out.lastIndexOf('，');
      if (comma < 14) break;
      out = out.slice(0, comma);
    }
    return out;
  }
  MC.shortOptionLabel = I.shortOptionLabel;
  /* 对象名缩短：剥括号补充，长名取「与/和」前一段，不硬切残字。 */
  I.shortNounText = function shortNounText(x, max) {
    x = I.cleanObjectText(x).replace(/（[^）]*）/g, '').trim();
    max = max || 12;
    if (x.length > max) {
      var head = x.split(/[与和]/)[0];
      x = head.length >= 4 ? head : x.slice(0, max);
    }
    return x.replace(/[的与和及尚未已]+$/, '');
  }
  MC.shortNounText = I.shortNounText;
  /* 正文系统腔清理：「期限本月内。」是系统字段直译，换成自然
   * 说法并按标题轮换，不让每件正文都同一句尾巴。 */
  I.cleanBodyText = function cleanBodyText(body, seedText, spec) {
    spec = spec || {};
    var ctx = spec.context || {};
    var opp = ctx.opponent && String(ctx.opponent).length <= 10 ? ctx.opponent : '';
    var obj = ctx.object ? I.shortNounText(ctx.object, 10) : '';
    var text = String(seedText || '') + String(body || '');
    var pool;
    if (spec.required || (spec.urgency || 0) >= 85)
      pool = ['这件拖不得，月底前必须定案。', '再拖下去，责任就落到你头上。',
        opp ? opp + '已经催到门口，本月必须答复。' : '催办的人已经到了门口，本月必须答复。',
        '期限卡死在本月，逾期按失职记。', '本月不定，上级督查就要点名。',
        obj ? obj + '这件账，本月必须结清说法。' : '这笔账本月必须结清说法。',
        '拖过这个月，处置成本只会翻倍。', '月底前定案，没有再议的余地。'];
    else if (/资金|预算|拨付|经费|债务|采购/.test(text))
      pool = ['钱的口子本月要扎紧，排序定下来才能拨。', '盘子就这么大，本月定先保哪一项。',
        opp ? opp + '等着拨付结论，月底前答复。' : '等拨付的单位排着队，月底前答复。',
        '本月不定排序，下月拨付全线停摆。', '账算清了再拍板，最迟月底。',
        '拖到下月，缺口只会更大。', '月底前把钱分到哪几项说清。',
        obj ? obj + '的资金安排，本月落定。' : '资金安排本月落定。'];
    else if (/安全|隐患|事故|消防|防汛/.test(text))
      pool = ['隐患不过月，本月必须处置到位。', '再拖一天，风险就多一分。',
        '月底前整改结论要报上来。', opp ? opp + '的整改时限本月到期。' : '整改时限本月到期。',
        '本月不定处置办法，出事就是你的责任。', '先停还是先改，本月拍板。',
        '检查组下月进点，本月先自查清零。', '拖过本月，隐患就要挂牌督办。'];
    else if (/群众|居民|村民|投诉|信访|排队/.test(text))
      pool = ['群众等着答复，本月要给说法。', '再拖下去，反映的人只会更多。',
        opp ? opp + '的答复本月到期。' : '答复期限本月到期。',
        '月底前把处理结果公开。', '本月不定，信访就要升级。',
        '先办哪一批，本月排出来。', '拖过本月，旧答复就成了新投诉。',
        obj ? obj + '这件事，本月给群众交底。' : '这件事本月给群众交底。'];
    else
      pool = ['本月内要定。', '拖过本月，事情只会更难办。', '本月不定，下月更被动。',
        '月底前要给个说法。', opp ? opp + '还在等你的结论。' : '承办单位还在等你的结论。',
        '节点卡在本月，不能再往后推。', '本月拍板，下面好执行。',
        '再议下去，窗口期就过了。', '月底前定方案、定责任人。',
        obj ? obj + '的处置意见，本月拿出来。' : '处置意见本月拿出来。',
        '拖到下月，考核节点就撞上了。', '本月定下来，余下按节点推进。'];
    var v = pool[Math.floor(I.hash(String(seedText || body || '') + '|' +
      (spec.source || '') + '|' + (spec.urgency || '')) * pool.length)];
    return String(body || '')
      .replace(/期限本月内定。/g, v)
      .replace(/，期限本月内。/g, '。' + v)
      .replace(/。期限本月内。/g, '。' + v)
      .replace(/期限本月内，办不好[^。]*直接扣分。/g, v)
      .replace(/期限本月内，/g, '本月内，')
      .replace(/期限本月内。/g, v)
      .replace(/期限本月底前。/g, v);
  }
  MC.cleanBodyText = I.cleanBodyText;
  MC.createMatter = function (core, spec) {
    /* 预生成场景库成品文本（spec.sceneLib）：标题/正文/选项/回执是整段
     * 成品，座位权限与层级可见已在写作时按原型卡死，不再过拼接文本的
     * 改写闸（权力尺度/属地/中央尺度）与截短（选项整句截尾会丢决策
     * 对象）。闸只服务旧拼接供给。 */
    var finishedText = !!(spec && (spec.sceneLib || spec.stateSlot));
    spec = finishedText ? spec
      : I.centralScaleGate(I.jurisdictionGate(I.powerScaleGate(core, spec || {})));
    core.matterSeq = (core.matterSeq || 0) + 1;
    var month = Math.max(1, core.month || 1);
    /* 未命名事项硬闸（审计5）：标题缺失/占位名不许进收件箱，
     * 按决策对象派生具体标题；context.object/decisionObject
     * 同步清洗英文 action/form 泄漏。 */
    if (spec.context) {
      if (spec.context.object) spec.context.object = I.cleanObjectText(spec.context.object);
      if (spec.context.decisionObject)
        spec.context.decisionObject = I.cleanObjectText(spec.context.decisionObject);
    }
    var matterTitle = finishedText ? String(spec.title || '').trim()
      : I.shortMatterTitle(spec.title || '');
    if (!matterTitle || matterTitle === '未命名事项') {
      var derivedObject = spec.context && I.cleanObjectText(spec.context.object || '');
      matterTitle = derivedObject ? I.shortMatterTitle(derivedObject + '待定') : '本月待办事项';
    }
    if (!finishedText) (spec.options || []).forEach(function (o) {
      if (o && o.label) o.label = I.shortOptionLabel(o.label);
    });
    /* 几选几（2026-12-21 wang 定稿）：亲办只按件计，大事也占 1 件，
     * 不再耗 2 格；大事身份单独标记，后果在结算时放大。会议事项
     * 单独标记（isMeeting/matterType），占额按选法（沟通/圆融占
     * 1 件、硬推/暂缓不占），事项级 attentionCost 记最低成本 0。 */
    var isMeetingSpec = !!(spec.meeting && spec.meeting.topic) ||
      (spec.team && spec.team.kind === 'meeting') ||
      /^team-(cross-)?meeting$/.test(spec.source || '');
    var isRoutineSpec = spec.disposition === 'routine-downward' ||
      spec.kind === 'routine';
    var isMajorSpec = !isMeetingSpec && !isRoutineSpec && (spec.major === true ||
      (spec.weight || 1) >= 3 || !!spec.interrupt ||
      (spec.attentionCost || 0) >= 2 ||
      (spec.resources && (spec.resources.attention || 0) >= 2));
    var matter = {
      id: spec.id || ('matter-' + core.matterSeq),
      seedId: spec.seedId || spec.id || ('seed-' + core.matterSeq),
      title: matterTitle,
      body: finishedText ? String(spec.body || '')
        : I.cleanBodyText(spec.body || '', matterTitle, spec),
      source: spec.source || 'seed', kind: spec.kind || 'matter',
      seat: I.clone(spec.seat || { line: 'mca', band: 'county', kind: 'chief', scope: 'department' }),
      actors: I.clone(spec.actors || []),
      resources: I.clone(spec.resources || { attention: 1 }),
      deadlineMonth: spec.deadlineMonth || (month + 2),
      urgency: spec.urgency == null ? 50 : spec.urgency,
      impact: spec.impact == null ? 50 : spec.impact,
      weight: spec.weight || 1,
      status: spec.status || 'inbox',
      createdMonth: spec.createdMonth || month,
      updatedMonth: month,
      history: [{ month: month, from: null, to: spec.status || 'inbox', reason: spec.reason || '事项创建' }],
      choice: I.clone(spec.choice || null),
      consequences: [],
      options: I.clone(spec.options || []),
      authorization: I.clone(spec.authorization || null),
      projectId: spec.projectId || null, projectMatterId: spec.projectMatterId || null,
      /* 默认盖当前座位章：调用方漏传 seatProfileId 不再产生
       * 无标记豁免件；显式传原座位章的后果重生件以原章为准；
       * 传 false 表示无座位归属（项目镜像/历史迁入）不盖章。 */
      seatProfileId: spec.seatProfileId === false ? null
        : spec.seatProfileId || core.seatProfileId || null, seatProfile: I.clone(spec.seatProfile || null), seedLine: spec.seedLine || null,
      topic: spec.topic || null, conflict: spec.conflict || null,
      disposition: spec.disposition || null, adapter: I.clone(spec.adapter || null),
      context: I.clone(spec.context || null),
      interrupt: !!spec.interrupt, sudden: I.clone(spec.sudden || null),
      required: !!spec.required, requiredReason: spec.requiredReason || null,
      requiredCandidate: !!spec.requiredCandidate, requiredDone: !!spec.requiredDone,
      deterioration: spec.deterioration || 0,
      routine: I.clone(spec.routine || null),
      conflictKey: spec.conflictKey || null, skeletonKey: spec.skeletonKey || null,
      scopeFactor: spec.scopeFactor == null ? 1 : spec.scopeFactor,
      major: isMajorSpec, isMeeting: isMeetingSpec,
      matterType: spec.source === 'routine-briefing' ? 'briefing' : isMeetingSpec ? 'meeting' : 'matter',
      /* 突发层（2026-12-21 wang 恢复原设计）：围猎/说情/突发独立
       * 通道，不占几选几名额，亲办成本恒 0。 */
      attentionCost: spec.source === 'routine-briefing' || isMeetingSpec ||
        isRoutineSpec || spec.interrupt || spec.required ? 0 : 1,
      inboxMonth: spec.inboxMonth || null, inboxSourceKind: spec.inboxSourceKind || null,
      handledMonth: spec.handledMonth || null, handling: I.clone(spec.handling || null),
      deferrals: spec.deferrals || 0, returnCount: spec.returnCount || 0,
      followUpCount: spec.followUpCount || 0, followUpPending: !!spec.followUpPending,
      originalTitle: spec.originalTitle || null, originalBody: spec.originalBody || null,
      returnHistory: I.clone(spec.returnHistory || []), team: I.clone(spec.team || null),
      meeting: I.clone(spec.meeting || null),
      identityClass: spec.identityClass || null, dualRole: spec.dualRole || null,
      portfolioLine: spec.portfolioLine || null,
      escalation: I.clone(spec.escalation || null),
      complication: spec.complication || null,
      place: spec.place || null,
      transferredLine: !!spec.transferredLine,
      channel: spec.channel || null,
      grassroots: I.clone(spec.grassroots || null),
      handover: I.clone(spec.handover || null),
      nonLine: I.clone(spec.nonLine || null),
      stateDriven: I.clone(spec.stateDriven || null),
      sceneLib: I.clone(spec.sceneLib || null),
      stateSlot: I.clone(spec.stateSlot || null),
      /* 联动标注（条件标签/条件原文/效应原文/禀赋快照）：场景库
       * 供给写入，定案与面板写回读它；白名单漏掉会静默丢标注。 */
      linkage: I.clone(spec.linkage || null),
      org: I.clone(spec.org || null),
      centralScale: I.clone(spec.centralScale || null)
    };
    matter.resources = matter.resources || {};
    matter.resources.attention = matter.attentionCost;
    if (MC.STATUSES.indexOf(matter.status) < 0) throw new Error('未知 Matter 状态: ' + matter.status);
    core.matters.push(matter);
    return matter;
  };
  MC.transition = function (core, matterOrId, next, reason) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter) return { ok: false, error: 'matter-not-found' };
    if (matter.status === next) return { ok: true, matter: matter, unchanged: true };
    var allowed = MC.TRANSITIONS[matter.status] || [];
    if (allowed.indexOf(next) < 0) {
      return { ok: false, error: 'illegal-transition', from: matter.status, to: next, matter: matter };
    }
    var from = matter.status;
    matter.status = next; matter.updatedMonth = Math.max(1, core.month || 1);
    matter.history.push({ month: matter.updatedMonth, from: from, to: next, reason: reason || '' });
    return { ok: true, matter: matter };
  };
  MC.scheduleConsequence = function (core, spec) {
    spec = spec || {};
    core.consequenceSeq = (core.consequenceSeq || 0) + 1;
    var c = {
      id: spec.id || ('consequence-' + core.consequenceSeq),
      originMatterId: spec.originMatterId || null,
      kind: spec.kind || 'followup',
      dueMonth: spec.dueMonth || (Math.max(1, core.month || 1) + 1),
      status: 'pending',
      payload: I.clone(spec.payload || {}),
      createdMonth: Math.max(1, core.month || 1),
      firedMonth: null
    };
    core.consequences.push(c);
    var origin = c.originMatterId && MC.findMatter(core, c.originMatterId);
    if (origin) origin.consequences.push(c.id);
    return c;
  };
  /* 处置回执伏笔句（2026-12-22）：后果链一月滞后保留，但回执要埋一句
   * 具体伏笔，让玩家知道这事下月还会显形。只认真正滞后显形的后果
   * （拖延回箱／强推反弹／升级队列／授权重议／联动下一环／交办回报／
   * 会议督办与余波／围猎暴露）；例行办结类（verification-close、
   * escalation-close、team-meeting-close、verification）不加，
   * 无滞后后果的处置回执保持原样。按后果类型选句，一次只埋一句。 */
  MC.FORESHADOW_LINES = {
    'deferred-escalated-close': '这事还没完，上级已经盯上这笔拖延账，月底前还会有人来问。',
    'deferred-followup': '这事还没完，拖下去的账下个月还会有人来问。',
    'aggressive-backlash': '这事还没完，受影响的一方还没表态，反弹多半在后面。',
    'delayed-decision': '这事还没完，延期期间矛盾还在发酵，下个月还会有人来问。',
    'meeting-deferred': '这事还没完，承办单位还等着新口径，下个月还会找上门来。',
    'authorization-retry': '这事还没完，条件补齐后还要重议，承办单位还会来对口径。',
    'authorization': '这事还没完，授权程序走完之前，承办单位还会来对口径。',
    'implementation-close': '这事还没完，强推落地的反弹还没显形，接下来还会有人来反映。',
    'team-meeting-fallout': '这事还没完，议题没过，提议的一方还会换个说法再来。',
    'team-meeting-retry': '这事还没完，缓议的议题下个月还要上会，各方都在补材料。',
    'team-meeting-followup': '这事还没完，决议落到承办单位手里，督办时还会有人来汇报。',
    'linkage-next': '这事还没完，下一环联动已经排上，相关单位还会找上门来对接。',
    'temptation-exposure': '这事还没完，这笔人情账还没过明路，往后还会有人来问。',
    'resource-contest': '这事还没完，资源和排序定了这一处，其他分管口还会来争。',
    'disposition-return': '这事还没完，交办出去的活要回报，办成什么样还得再看。'
  };
  MC.FORESHADOW_PRIORITY = Object.keys(MC.FORESHADOW_LINES);
  /* 后果类型中文名（外部报告 P2-2）：kind 是内部枚举，但到期原因串
   * 进五本账流水详情上屏（「后果到期：implementation-close」），
   * 凡写进 reason/history 的一律走这里换中文，未知类型兜底不露英文。 */
  MC.CONSEQUENCE_LABELS = {
    'deferred-escalated-close': '拖延账被上级收走',
    'deferred-followup': '拖延事项回箱',
    'aggressive-backlash': '强推反弹',
    'delayed-decision': '延期发酵',
    'meeting-deferred': '会议缓议后续',
    'authorization-retry': '授权重议',
    'authorization': '授权程序',
    'implementation-close': '强推落地转监测',
    'team-meeting-fallout': '会议未过余波',
    'team-meeting-retry': '议题缓议再上会',
    'team-meeting-followup': '决议督办',
    'team-meeting-close': '会议决议办结',
    'linkage-next': '联动下一环',
    'temptation-exposure': '人情账暴露核查',
    'resource-contest': '资源排序余波',
    'disposition-return': '交办回报',
    'verification-close': '核验办结',
    'verification': '核验结果',
    'escalation-close': '升级事项办结'
  };
  MC.consequenceLabel = function (kind) {
    return MC.CONSEQUENCE_LABELS[kind] || '后续事项';
  };
  MC.foreshadowLine = function (kind) {
    return MC.FORESHADOW_LINES[kind] || null;
  };
  /* 处置前快照：处置后比对新增的滞后后果／升级条目，选一句伏笔。 */
  MC.foreshadowSnapshot = function (core) {
    var snap = { cons: {}, esc: {} };
    (core.consequences || []).forEach(function (c) { snap.cons[c.id] = 1; });
    (core.escalationQueue || []).forEach(function (e) { snap.esc[e.id] = 1; });
    return snap;
  };
  MC.foreshadowSince = function (core, snap, matterId) {
    if (!core || !snap) return null;
    var kinds = {};
    (core.consequences || []).forEach(function (c) {
      if (snap.cons[c.id] || c.status !== 'pending') return;
      if (matterId && c.originMatterId !== matterId) return;
      if (MC.FORESHADOW_LINES[c.kind]) kinds[c.kind] = 1;
    });
    (core.escalationQueue || []).forEach(function (e) {
      if (snap.esc[e.id] || e.consumedMonth) return;
      if (matterId && e.originMatterId !== matterId) return;
      if (MC.FORESHADOW_LINES[e.trigger]) kinds[e.trigger] = 1;
    });
    for (var i = 0; i < MC.FORESHADOW_PRIORITY.length; i++) {
      var k = MC.FORESHADOW_PRIORITY[i];
      if (kinds[k]) return MC.FORESHADOW_LINES[k];
    }
    return null;
  };
  MC.MAJOR_EFFECT_FACTOR = 1.6;
  MC.isMeetingMatter = function (matter) {
    return !!(matter && (matter.isMeeting || matter.matterType === 'meeting' ||
      (matter.meeting && matter.meeting.topic) ||
      (matter.team && matter.team.kind === 'meeting') ||
      /^team-(cross-)?meeting$/.test(matter.source || '')));
  };
  MC.isMajorMatter = function (matter) {
    return !!(matter && !MC.isMeetingMatter(matter) &&
      (matter.major || (matter.weight || 0) >= 3 || matter.interrupt));
  };
  /* 事情分类（2026-12-21 wang：原设计事情有分类；来源标签配额不要，
   * 但分类保留、构成要有约束）。粗分类供装箱构成上限与统计，
   * 不做卡面标签配额：任一类每月至多占半箱（供给不足时兜底放行保满箱）。 */
  MC.CATEGORY_LABELS = { meeting: '会议', project: '项目节点', return: '处置回报',
    handover: '离任交接', nonline: '机关事务', state: '状态驱动', team: '班子事务',
    routine: '日常异常', line: '条线事务', sudden: '突发层', org: '组织人事' };
  MC.categoryOf = function (matter) {
    if (!matter) return 'line';
    if (matter.interrupt || matter.sudden) return 'sudden';
    /* 人事议题挂在会议里就是会议件，不再单列组织事件类。 */
    if (MC.isMeetingMatter(matter)) return 'meeting';
    if (matter.org) return 'org';
    var k = matter.inboxSourceKind || '', src = matter.source || '';
    if (matter.kind === 'project-node' || /^project/.test(src) || k === 'project-node') return 'project';
    if (k === 'disposition-return' || k === 'consequence' || src === 'consequence' ||
        (matter.returnCount || 0) > 0) return 'return';
    if (matter.channel === 'handover' || /^handover-/.test(k)) return 'handover';
    if (matter.channel === 'nonline' || /^nonline-/.test(k)) return 'nonline';
    if (matter.kind === 'routine' || k === 'routine-anomaly') return 'routine';
    if (matter.channel === 'state-driven' || /^state-/.test(k)) return 'state';
    if (/^team-/.test(k) || /^team-/.test(src)) return 'team';
    return 'line';
  };
  /* 健康长期数值：超额仅突发透支扣健康（一般事项亲办满额即不可
   * 再亲办，只能交办/暂缓/自动处置），主动休整（rest.js）回健康。
   * core.health 为真源之一，与 state.attrs.health 双写，syncAttrs 对账
   * 外部改动（rest.js 休整、引擎初值）。 */
  MC.OVERWORK_HEALTH_COST = 4;
  MC.healthOf = function (core, state) {
    if (state && state.attrs && typeof state.attrs.health === 'number' &&
        core.healthSyncedValue != null && state.attrs.health !== core.healthSyncedValue)
      core.health = I.clamp(state.attrs.health, 0, 100);
    if (typeof core.health !== 'number') core.health = 90;
    return I.clamp(core.health, 0, 100);
  };
  MC.applyHealthDelta = function (core, delta, state, reason) {
    var before = MC.healthOf(core, state);
    core.health = I.clamp(before + delta, 0, 100);
    var applied = Math.round((core.health - before) * 10) / 10;
    if (state) {
      state.attrs = state.attrs || {};
      state.attrs.health = core.health;
      core.healthSyncedValue = core.health;
    }
    core.healthLog = core.healthLog || [];
    core.healthLog.push({ month: Math.max(1, core.month || 1), delta: applied,
      health: core.health, reason: reason || '' });
    if (core.healthLog.length > 240) core.healthLog.splice(0, 60);
    return { before: before, after: core.health, delta: applied };
  };
  MC.applyEffects = function (core, matter, option, context) {
    var e = (option && option.effects) || {};
    context = context || {};
    /* 大事占 1 件、后果重：亲自定案的大事账目效果放大（好坏同放大），
     * 会议后果走票型账不叠加；后果到期/日常自动结算不放大。 */
    var majorFactor = MC.isMajorMatter(matter) && !context.source
      ? MC.MAJOR_EFFECT_FACTOR : 1;
    function fx(v) { return typeof v === 'number' ? v * majorFactor : v; }
    var result = MC.applyLedger(core, {
      matterId: matter && matter.id || null,
      source: context.source || 'matter-option',
      reason: context.reason || ((matter && matter.title || '事项') + '：' + (option && option.label || '作出选择')),
      scale: 'option',
      effects: { trust: fx(e.trust), team: fx(e.team), rep: fx(e.rep), risk: fx(e.risk) },
      perf: typeof e.perf === 'number' ? { score: e.perf, weight: e.perfWeight || (matter && matter.weight) || 1,
        label: matter && matter.title, identityClass: matter && matter.identityClass || null } : null,
      identityClass: matter && matter.identityClass || null,
      /* 普通选项即使带 achievement 也走同一入口并被拒绝：政绩不是点击奖励。 */
      achievement: e.achievement != null ? { amount: e.achievement, kind: e.achievementKind || 'option' } : null,
      riskEntry: e.riskEntry || null
    });
    if (e.project) {
      var p = I.project(core, e.project.id);
      if (p && p.status === 'active') {
        ['progress', 'quality', 'cost', 'debt', 'legitimacy', 'support', 'political', 'demand', 'risk', 'momentum'].forEach(function (k) {
          if (typeof e.project[k] === 'number') p[k] = I.clamp(p[k] + e.project[k] * (k === 'progress' ? 0.45 : 0.7), 0, k === 'cost' || k === 'debt' ? 200 : 100);
        });
        if (e.project.status) p.status = e.project.status;
      }
    }
    if (e.project && MC.syncProjectMatter) MC.syncProjectMatter(core, e.project.id);
    /* 财政/家业入账延后口径（2026-12-29 双向审计）：会议事项与
     * 待授权大事在定案时不先扣钱——表决缓议/否决、授权未过时钱
     * 已扣是假账。会议由 resolveTeamMeeting/resolveUnitMeeting
     * 按 outcome 缩放入队，授权由 decideAuthorization 按结果
     * 入队；matter._panelDeferred 标记本次定案已延后。 */
    var deferPanel = matter && ((matter.meeting && matter.meeting.topic) ||
      matter._panelDeferred);
    if (result.ok && option && option.panelEffect && MC.queuePanelEffect &&
        !deferPanel)
      MC.queuePanelEffect(core, matter, option);
    /* 人物好感/辖区增速写回与面板账同延后口径（会议/授权
     * 未定不先动人动辖区）；场景件定案即写回名册真源。 */
    if (result.ok && option && MC.applyLinkEffects && !deferPanel &&
        (option.favorEffects || option.jurisdictionEffect))
      MC.applyLinkEffects(core, matter, option);
    return result.ok ? option : null;
  };
  /* 会议项目议题回写：选项 projectVoteEffect 只在表决通过后按
   * adopted 全额/modified 六成落项目账，缓议否决不动项目。 */
  MC.applyProjectVoteEffect = function (core, matter, option, outcome) {
    var fx = option && option.projectVoteEffect;
    var factor = outcome === 'adopted' ? 1 : outcome === 'modified' ? 0.6 : 0;
    if (!fx || !factor) return null;
    var p = I.project(core, fx.id || (matter && matter.projectId));
    if (!p) return null;
    ['progress','quality','cost','debt','legitimacy','support','political','demand','risk','momentum']
      .forEach(function (k) {
        if (typeof fx[k] === 'number')
          p[k] = I.clamp((p[k] || 0) + fx[k] * factor, 0,
            k === 'cost' || k === 'debt' ? 200 : 100);
      });
    if (MC.syncProjectMatter) MC.syncProjectMatter(core, p.id);
    return p;
  };
  MC.resolveMatter = function (core, matterOrId, option) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter || !option) return { ok: false, error: 'matter-or-option-not-found' };
    /* 突发自愈（2026-12-22 落马卡死）：突发事项创建时应已激活，
     * 个别注入路径漏激活会停在 inbox、处置恒被拒、弹窗无限重拉
     * 锁死整局；处置前补激活，已卡死的存档也能解。 */
    if (matter.status === 'inbox' && (matter.interrupt || matter.sudden))
      MC.transition(core, matter, 'active', '突发事项补激活，强制弹窗处置');
    if (['active','escalated'].indexOf(matter.status) < 0) {
      return { ok: false, error: 'matter-not-resolvable', status: matter.status, matter: matter };
    }
    var foreSnap = MC.foreshadowSnapshot(core);
    if (matter.meeting && matter.meeting.topic && MC.resolveTeamMeeting) {
      var meetingResult = MC.resolveTeamMeeting(core, matter, option);
      if (meetingResult && meetingResult.ok && matter.escalation &&
          matter.escalation.originMatterId)
        MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'escalation-close',
          dueMonth: Math.max(1, core.month || 1) + 1,
          payload: { escalationClose: { originMatterId: matter.escalation.originMatterId,
            strategy: option.strategy || 'robust', title: matter.title } } });
      if (meetingResult && meetingResult.ok)
        meetingResult.foreshadow = MC.foreshadowSince(core, foreSnap, matter.id);
      return meetingResult;
    }
    if (matter.org && MC.resolveOrgMatter) {
      var orgResult = MC.resolveOrgMatter(core, matter, option);
      if (orgResult && orgResult.ok)
        orgResult.foreshadow = MC.foreshadowSince(core, foreSnap, matter.id);
      return orgResult;
    }
    /* 待授权大事财政/家业账延后到 decideAuthorization 按结果入账，
     * 不在定案时先扣（授权否决/缓议不扣钱）。 */
    matter._panelDeferred = !!(((option.effects &&
      option.effects.requiresAuthorization) || matter.weight >= 3) &&
      option.strategy !== 'delay' && !matter.followUpPending);
    MC.applyEffects(core, matter, option);
    if (option.teamEffects && MC.applyTeamEffects) MC.applyTeamEffects(core, matter, option);
    if (MC.afterChannelResolve) MC.afterChannelResolve(core, matter, option);
    var wasFollowUp = !!matter.followUpPending;
    matter.followUpPending = false;
    matter.choice = { label: option.label, strategy: option.strategy || null, month: Math.max(1, core.month || 1) };
    matter.history.push({ month: matter.choice.month, from: matter.status, to: matter.status, reason: '作出选择：' + option.label });
    var month = matter.choice.month;
    /* 真实升级触发：亲自处理结果进升级队列（拖延/强推反弹/
     * 高影响定案后资源争夺），下月起生成交叉/主官升级事项。 */
    if (MC.queueEscalation && I.escalationEligible(matter)) {
      if (option.strategy === 'delay')
        MC.queueEscalation(core, matter, 'delayed-decision',
          '亲自选择延期后，矛盾没有停在原地', 2);
      else if (option.strategy === 'aggressive' && matter.impact >= 65)
        MC.queueEscalation(core, matter, 'aggressive-backlash',
          '强力推进后，受影响方和承办单位都有反弹', 2);
      else if (matter.impact >= 75 && I.hash((core.seed || 20261218) + '|esc-contest|' + matter.id) < 0.65)
        MC.queueEscalation(core, matter, 'resource-contest',
          '定案后资源与排序被其他分管口盯上', 1);
    }
    if (matter.escalation && matter.escalation.originMatterId)
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'escalation-close',
        dueMonth: month + 1,
        payload: { escalationClose: { originMatterId: matter.escalation.originMatterId,
          strategy: option.strategy || 'robust', title: matter.title } } });
    if (wasFollowUp && option.strategy !== 'delay') {
      MC.transition(core, matter, 'monitoring', '核验完成，监测期满关闭');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'verification-close',
        dueMonth: month + 1, payload: { transitionMatterId: matter.id, to: 'closed' } });
    } else if (option.strategy === 'delay') {
      matter.deterioration = (matter.deterioration || 0) + 1;
      /* 亲选拖延一次只记恶化分，第二次才派生必办，避免必办泛滥。 */
      if (!matter.requiredDone && matter.deterioration >= 2) {
        matter.requiredCandidate = true;
        matter.requiredReason = matter.requiredReason || '反复拖延，矛盾持续升级';
      }
      matter.urgency = I.clamp(matter.urgency + 18, 0, 100);
      matter.deadlineMonth = Math.max(matter.deadlineMonth, month + 3);
      MC.transition(core, matter, 'escalated', '选择延期，事项升级并等待后果到期');
      if ((matter.returnCount || 0) >= 1) {
        /* 已回报过一次仍选择拖延：上级收走督办并结案留痕，不再原题回箱。 */
        MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'deferred-escalated-close', dueMonth: month + 1,
          payload: { transitionMatterId: matter.id, to: 'closed',
            effects: { trust: -2, rep: -3, risk: 4, riskEntry: matter.title + '回报后仍拖延，上级收走督办' },
            resultLog: { outcome: 'escalated-upward', label: '上级收走督办',
              detail: '回报后仍未定案，上级收走督办并追究拖延责任。' } } });
      } else {
        MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'deferred-followup', dueMonth: month + 2,
          payload: { activateMatterId: matter.id, deferredReturn: true,
            effects: MC.isMajorMatter(matter)
              ? { rep: -3.2, risk: 4.8, riskEntry: matter.title + '延期后果到期' }
              : { rep: -2, risk: 3, riskEntry: matter.title + '延期后果到期' } } });
      }
    } else if ((option.effects && option.effects.requiresAuthorization) || matter.weight >= 3) {
      MC.transition(core, matter, 'awaiting_authorization', '重大事项进入授权程序');
      MC.prepareAuthorization(core, matter, null, option);
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'authorization', dueMonth: month + 1,
        payload: { authorizationMatterId: matter.id } });
      /* 授权后由 decideAuthorization 排实施/监测转换，不再排核验回箱。 */
    } else if (option.strategy === 'aggressive') {
      MC.transition(core, matter, 'implementing', '强力推进，进入实施');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'implementation-close', dueMonth: month + 2,
        payload: { transitionMatterId: matter.id, to: 'monitoring',
          effects: { rep: -1, risk: 2 },
          resultLog: { outcome: 'implemented-with-backlash', label: '强力推进后转入监测',
            detail: '重点部分已经落地，反弹和整改责任转入日常监测，不再占用收件箱。' } } });
    } else {
      /* 普通亲自决策默认办结转监测：结果进简报，不以核验名义原题回箱。 */
      MC.transition(core, matter, 'monitoring', '已作出安排，进入监测');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'verification-close', dueMonth: month + 1,
        payload: { transitionMatterId: matter.id, to: 'closed',
          resultLog: { outcome: 'personally-decided', label: '亲自定案后办结',
            detail: '承办单位按定案口径办结，结果转入简报备查。' } } });
    }
    /* 延后账兜底：未进授权程序的分支（核验/强推/普通）照常入账，
     * 进了授权的等 decideAuthorization 按批准结果缩放入账。 */
    if (matter._panelDeferred &&
        matter.status !== 'awaiting_authorization') {
      matter._panelDeferred = false;
      if (option.panelEffect && MC.queuePanelEffect)
        MC.queuePanelEffect(core, matter, option);
      if (MC.applyLinkEffects &&
          (option.favorEffects || option.jurisdictionEffect))
        MC.applyLinkEffects(core, matter, option);
    }
    /* 必办轻版（2026-12-21）：恶化派生的必办只能亲自定案，
     * 定案后解除堵门；每件全生涯只派生一次。 */
    if (matter.required) {
      matter.required = false; matter.requiredDone = true;
      matter.requiredCandidate = false;
      matter.history.push({ month: month, from: matter.status, to: matter.status,
        reason: '必办事项亲自定案，解除堵门' });
    }
    /* 联动链：跨机关联动亲自定案后，下一环两月后到——上一环
     * 处置档位决定下一环面貌（定得稳下一环顺、拖/强推下一环难）。 */
    var chain = matter.context && matter.context.chain;
    if (chain && chain.ring < 3 && MC.scheduleLinkageNext)
      MC.scheduleLinkageNext(core, matter, option);
    return { ok: true, matter: matter, option: option,
      foreshadow: MC.foreshadowSince(core, foreSnap, matter.id) };
  };
  /* 兼容旧调用：种子对象先实体化，再走同一状态机；不再直接写历史记录。 */
  MC.resolveOption = function (core, seed, option) {
    var matter = seed && seed.id && MC.findMatter(core, seed.id);
    if (!matter) {
      matter = MC.createMatter(core, {
        seedId: seed.id, title: seed.title, body: seed.body, source: 'seed-compat',
        weight: seed.weight || 1, options: seed.options || [], status: 'active'
      });
    } else if (matter.status === 'inbox' || matter.status === 'escalated') {
      MC.transition(core, matter, 'active', '兼容调用激活事项');
    }
    var result = MC.resolveMatter(core, matter, option);
    return result.ok ? option : null;
  };

  /* ===== [MC-04] 会议/项目/突发/日常统一入口 ===== */
  /* ---- 第2步：会议/项目/突发/日常统一入口 ---- */
  MC.prepareAuthorization = function (core, matterOrId, state, option) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter) return null;
    if (matter.authorization && matter.authorization.status === 'pending') {
      if (state && ST.svc.meeting && !matter.authorization.access) {
        try {
          var ids0 = ST.svc.meeting.identities(state);
          matter.authorization.route = ids0.partyChief ? 'party' : 'gov';
          matter.authorization.meetingName = ST.svc.meeting.name(state, matter.authorization.route);
          matter.authorization.access = ST.svc.meeting.access(state, matter.authorization.route,
            { line: matter.seat && matter.seat.line });
        } catch (e) {}
      }
      return matter.authorization;
    }
    var route = 'gov', participants = [], access = null, meetingName = '县政府常务会议';
    if (state && ST.svc.meeting) {
      try {
        var identities = ST.svc.meeting.identities(state);
        route = identities.partyChief ? 'party' : 'gov';
        access = ST.svc.meeting.access(state, route, { line: matter.seat && matter.seat.line });
        meetingName = ST.svc.meeting.name(state, route);
      } catch (e) { /* 无完整岗位状态时用事项座位推导，不回退旧 decisionCases。 */ }
    }
    var teamAuth = MC.teamAuthorization ? MC.teamAuthorization(core, matter, option) : null;
    if (teamAuth) {
      matter.authorization = teamAuth;
      matter.history.push({ month: teamAuth.createdMonth, from: matter.status, to: matter.status,
        reason: '生成授权议程：' + teamAuth.meetingName });
      return matter.authorization;
    }
    var concerns = [
      ['主持人','direction'],['分管领导','execution'],['财政部门','resources'],
      ['合法性审查部门','law'],['承办部门','evidence'],['基层执行单位','coverage']
    ];
    participants = concerns.map(function (row, i) {
      var position = 'support';
      if (row[1] === 'resources' && core.ledgers.risk >= 55) position = 'modify';
      if (row[1] === 'law' && option && option.strategy === 'aggressive') position = 'modify';
      if (row[1] === 'evidence' && core.ledgers.team < 35) position = 'defer';
      if (row[1] === 'coverage' && core.ledgers.rep < 35) position = 'modify';
      return { key: route + ':' + i, title: row[0], concern: row[1], position: position,
        reason: position === 'support' ? '方案可进入实施并按期核验' :
          position === 'modify' ? '须收缩本期范围并明确责任' : '材料与执行条件待补齐' };
    });
    matter.authorization = {
      id: 'authorization:' + matter.id, status: 'pending', route: route,
      meetingName: meetingName, access: access, participants: participants,
      positions: participants.map(function (x) { return { title: x.title, position: x.position, reason: x.reason }; }),
      result: null, scopeFactor: 1, createdMonth: Math.max(1, core.month || 1), decidedMonth: null,
      proposal: option ? { label: option.label, strategy: option.strategy || null } : I.clone(matter.choice)
    };
    matter.history.push({ month: matter.authorization.createdMonth, from: matter.status, to: matter.status,
      reason: '生成授权议程：' + meetingName });
    return matter.authorization;
  };
  MC.evaluateAuthorization = function (core, matter, negotiation) {
    var auth = matter.authorization || MC.prepareAuthorization(core, matter);
    if (auth.teamMeeting && MC.evaluateTeamAuthorization) return MC.evaluateTeamAuthorization(core, matter, negotiation);
    var counts = { support: 0, modify: 0, defer: 0, reject: 0 };
    auth.participants.forEach(function (x) { counts[x.position] = (counts[x.position] || 0) + 1; });
    if (counts.reject > auth.participants.length / 2) return 'rejected';
    if (counts.defer >= 2 || core.ledgers.team < 25) return 'deferred';
    if (counts.modify > 0 || core.ledgers.risk >= 55) return 'modified';
    return 'adopted';
  };
  MC.decideAuthorization = function (core, matterOrId, result) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    var foreSnap = MC.foreshadowSnapshot(core);
    if (!matter || matter.status !== 'awaiting_authorization') {
      return { ok: false, error: 'matter-not-awaiting-authorization', matter: matter || null };
    }
    var auth = matter.authorization || MC.prepareAuthorization(core, matter);
    result = result || MC.evaluateAuthorization(core, matter);
    if (result === 'deferred' && (matter.authorizationRetryCount || 0) >= 1) result = 'modified';
    if (['adopted','modified','deferred','rejected'].indexOf(result) < 0) {
      return { ok: false, error: 'unknown-authorization-result', matter: matter };
    }
    auth.status = 'decided'; auth.result = result;
    var authEffects = {
      adopted: { trust: 0.3, team: 0.2, rep: 0, risk: -0.1 },
      modified: { trust: 0.2, team: 0.3, rep: -0.2, risk: -0.2 },
      deferred: { trust: -0.4, team: -0.1, rep: -0.2, risk: 0.5 },
      rejected: { trust: -0.6, team: -0.2, rep: -0.3, risk: 0.2 }
    }[result];
    MC.applyLedger(core, { matterId: matter.id, source: 'meeting-authorization',
      reason: matter.title + '授权结果：' +
        ({ adopted: '批准实施', modified: '修改后实施',
           deferred: '暂缓', rejected: '否决' }[result] || result),
      effects: authEffects,
      riskEntry: result === 'deferred' ? matter.title + '会议暂缓' : null });
    if (auth.teamMeeting && MC.afterTeamAuthorization) MC.afterTeamAuthorization(core, matter, result);
    if ((result === 'deferred' || result === 'rejected') && MC.queueEscalation)
      MC.queueEscalation(core, matter, 'meeting-deferred',
        '授权上会' + (result === 'deferred' ? '缓议' : '未过') + '，承办单位等新口径', 1);
    auth.decidedMonth = Math.max(1, core.month || 1);
    auth.scopeFactor = result === 'modified' ? 0.6 : result === 'adopted' ? 1 : 0;
    matter.scopeFactor = auth.scopeFactor;
    /* 延后的财政/家业账按授权结果入账：批准全额、修改后六成、
     * 缓议/否决不扣。选项按定案 label 从 matter.options 找回。 */
    if (matter._panelDeferred) {
      matter._panelDeferred = false;
      var chosenOpt = (matter.options || []).filter(function (o) {
        return matter.choice && o.label === matter.choice.label;
      })[0];
      if (chosenOpt && MC.queuePanelEffectScaled)
        MC.queuePanelEffectScaled(core, matter, chosenOpt,
          auth.scopeFactor);
      /* 好感/辖区账同按授权结果缩放（缓议/否决不写）。 */
      if (chosenOpt && MC.applyLinkEffects && auth.scopeFactor > 0 &&
          (chosenOpt.favorEffects || chosenOpt.jurisdictionEffect)) {
        var scaledOpt = { label: chosenOpt.label,
          favorEffects: (chosenOpt.favorEffects || []).map(
            function (fe) {
              return { person: fe.person,
                delta: Math.round(fe.delta * auth.scopeFactor) };
            }).filter(function (fe) { return fe.delta; }),
          jurisdictionEffect: chosenOpt.jurisdictionEffect ? {
            jurId: chosenOpt.jurisdictionEffect.jurId,
            jurName: chosenOpt.jurisdictionEffect.jurName,
            rosterKey: chosenOpt.jurisdictionEffect.rosterKey,
            deltaGrowth: chosenOpt.jurisdictionEffect.deltaGrowth *
              auth.scopeFactor } : null };
        MC.applyLinkEffects(core, matter, scaledOpt);
      }
    }
    if (result === 'adopted' || result === 'modified') {
      MC.transition(core, matter, 'implementing', result === 'modified' ? '会议修改通过，范围收缩后实施' : '会议批准实施');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'verification',
        dueMonth: auth.decidedMonth + 2, payload: { transitionMatterId: matter.id, to: 'monitoring' } });
    } else if (result === 'deferred') {
      matter.authorizationRetryCount = (matter.authorizationRetryCount || 0) + 1;
      matter.urgency = I.clamp(matter.urgency + 12, 0, 100);
      MC.transition(core, matter, 'escalated', '会议暂缓，补齐条件后重议');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'authorization-retry',
        dueMonth: auth.decidedMonth + 1, payload: { reactivateAuthorizationId: matter.id } });
    } else {
      MC.transition(core, matter, 'closed', '会议否决，事项关闭');
    }
    return { ok: true, matter: matter, authorization: auth, result: result,
      foreshadow: MC.foreshadowSince(core, foreSnap, matter.id) };
  };

  MC.projectMatchesProfile = function (p, profile) {
    if (!profile) return true;
    /* 链条项目按审批座位认领：书记/政府正职/总理批的是分管
     * 条线项目，p.line 与座位 line 不同，不认领则项目建账后
     * 无人推进核验、政绩恒零（县长一任只有班子项目入账）。
     * 带原座位章的项目只认原座位：此前座位对不上仍可经
     * line+band 兜底匹配，书记批的财政项目串进财政局长箱、
     * 节点件按局长座位盖章重生。 */
    if (p.seatProfileId) return p.seatProfileId === profile.id;
    /* 班子项目认职务：只有班子职务（playerTeamRole）认领，
     * 科员/内设 kind 即使标题带班子字样也不认。 */
    var kindOk = ['staff','clerk','inner'].indexOf(profile.kind || '') < 0;
    if (p.leadership && (p.band || 'county') === profile.band && kindOk &&
        MC.isLeadershipProfile && MC.isLeadershipProfile(profile)) return true;
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    /* 高配班子项目按上级 band 建账（ensureLeadershipProjects 走
     * teamKind，临江=central），座位 band 是下级（临江=province）：
     * 上下两级都认，否则临江项目账建了却匹配不到、状态件项目
     * 类恒断供（2026-12-29 重复率模拟 116/180 根因之一）。 */
    if (gaopei && p.leadership && kindOk &&
        ((p.band || 'county') === gaopei.lowerBand ||
         (p.band || 'county') === gaopei.upperBand)) return true;
    if (String(p.id).indexOf('grassroots-') === 0 && MC.dualIdentityFor) {
      var dual = MC.dualIdentityFor(profile);
      if (dual && dual.primaryLine === p.line) return true;
    }
    /* 条线项目兜底认 line+band 之外再认属地：项目带属地名
     * 且与座位属地不同（平调到另一县同线同级）不认领，旧
     * 属地项目由继任者推进。班子项目在建随任职属地改名
     * 显示（placeName 可能滞后），不在此按属地排除。 */
    if (!p.leadership && p.placeName && profile.place &&
        p.placeName !== profile.place) return false;
    return (p.line || 'mca') === profile.line && (p.band || 'county') === profile.band;
  };
  MC.projectsForProfile = function (core, profile) {
    return (core.projects || []).filter(function (p) { return MC.projectMatchesProfile(p, profile); });
  };
  MC.ensureProjectMatters = function (core) {
    if (MC.ensureLineProjects) {
      var profile = core.seatProfile ||
        (core.seatProfileId && MC.seatProfileFor ? MC.seatProfileFor(core.seatProfileId) : null) ||
        (MC.SEAT_PROFILES && MC.SEAT_PROFILES['county-mca-chief']);
      if (profile) MC.ensureLineProjects(core, profile);
    }
    return core.projects.map(function (p) {
      var matter = p.projectMatterId && MC.findMatter(core, p.projectMatterId);
      if (!matter) {
        matter = MC.createMatter(core, {
          id: 'project:' + p.id, seedId: 'project-' + p.id, title: p.name,
          body: '长周期项目事项：普通月份只进简报，关键节点、异常和验收才进入议程。',
          source: 'project', kind: 'project', projectId: p.id, seedLine: p.line || 'mca',
          seatProfileId: p.seatProfileId || false,
          seat: { line: p.line || 'mca', band: p.band || 'county', kind: 'chief', scope: 'department' },
          actors: [{ role: 'project-owner', name: p.ownerName || '项目主责单位' }, { role: 'beneficiaries', name: p.beneficiaries || '服务对象' }],
          resources: { attention: 0 }, urgency: 40, impact: p.impact, weight: 2,
          status: p.status === 'failed' ? 'failed' : p.status === 'operating' ? 'monitoring' : 'implementing',
          options: []
        });
        p.projectMatterId = matter.id; matter.projectMatterId = matter.id;
        p.lastNodeProgress = p.lastNodeProgress || 0;
      }
      return matter;
    });
  };
  MC.syncProjectMatter = function (core, projectId) {
    MC.ensureProjectMatters(core);
    var p = I.project(core, projectId); if (!p) return null;
    var matter = MC.findMatter(core, p.projectMatterId);
    var target = p.status === 'failed' ? 'failed' : p.status === 'operating' ? 'monitoring' : 'implementing';
    if (matter.status !== target && ['closed','failed'].indexOf(matter.status) < 0) {
      /* 项目实体可由监测回到实施等内部同步，绕过普通议程迁移但保留历史。 */
      var from = matter.status; matter.status = target;
      matter.history.push({ month: Math.max(1, core.month || 1), from: from, to: target, reason: '项目状态同步：' + p.status });
    }
    matter.urgency = I.clamp(Math.max(p.risk, p.debt, 100 - p.support), 0, 100);
    matter.updatedMonth = Math.max(1, core.month || 1);
    return matter;
  };
  /* 项目多环节阶段语义（原设计立项→开工→建成→达产）：
   * 阶段由进度/状态派生，节点事项带阶段与阶段决策对象，
   * 验收节点派生必办（不能自动交办绕过验收）。 */
  MC.projectStage = function (p) {
    if (!p) return '';
    if (p.status === 'operating') return '运营达产';
    if (p.status === 'failed') return '烂尾清算';
    if ((p.progress || 0) < 25) return '立项筹备';
    if ((p.progress || 0) < 60) return '开工建设';
    return '建成攻坚';
  };
  MC.createProjectNode = function (core, p, nodeKind, reason) {
    /* 原座位校验：项目带审批座位章且与当前座位对不上时不
     * 生成节点件（此前无条件按 core.seatProfileId 盖新章，
     * 旧座位项目节点重生进新座位箱）；无章项目走
     * projectMatchesProfile 的 line/band/属地口径。 */
    if (p.seatProfileId && core.seatProfileId &&
        p.seatProfileId !== core.seatProfileId) return null;
    var curProfile = core.seatProfile ||
      (core.seatProfileId && MC.seatProfileFor
        ? MC.seatProfileFor(core.seatProfileId) : null);
    if (curProfile && MC.projectMatchesProfile &&
        !MC.projectMatchesProfile(p, curProfile)) return null;
    var seedId = 'project-node-' + p.id + '-' + nodeKind + '-' + core.month;
    var existing = core.matters.filter(function (m) { return m.seedId === seedId; })[0];
    if (existing && existing.seatProfileId && core.seatProfileId &&
        existing.seatProfileId !== core.seatProfileId) return null;
    if (existing) {
      if (nodeKind === 'acceptance' && !existing.requiredDone) {
        existing.requiredCandidate = true;
        existing.requiredReason = '项目验收节点不能自动交办';
        if (existing.title.indexOf(MC.projectStage(p)) < 0)
          existing.title = p.name + '：' + MC.projectStage(p) + '·' + reason;
      }
      return existing;
    }
    var matter = MC.createMatter(core, {
      seedId: seedId, title: p.name + '：' + MC.projectStage(p) + '·' + reason,
      requiredCandidate: nodeKind === 'acceptance',
      requiredReason: nodeKind === 'acceptance' ? '项目验收节点不能自动交办' : null,
      body: p.name + '处于' + MC.projectStage(p) + '阶段，进度' + Math.round(p.progress) + '%，质量' + Math.round(p.quality) +
        '，债务' + Math.round(p.debt) + '，风险' + Math.round(p.risk) + '。' + reason + '，下一步范围和责任要定。',
      source: 'project-node', kind: 'project-node', inboxSourceKind: 'project-node', projectId: p.id, projectMatterId: p.projectMatterId,
      identityClass: p.leadership || String(p.id).indexOf('leadership-') === 0 ? 'team' : 'line',
      portfolioLine: p.line || null,
      seedLine: p.line || 'mca',
      seatProfileId: p.seatProfileId || core.seatProfileId || null,
      seat: { line: p.line || 'mca', band: p.band || 'county', kind: 'chief', scope: 'department' },
      actors: [{ role: 'project-owner', name: p.ownerName || '项目主责单位' }, { role: 'beneficiaries', name: p.beneficiaries || '服务对象' }, { role: 'reviewer', name: p.line === 'fin' ? '审计与预算单位' : p.line === 'justice' ? '执法部门与当事人' : p.line === 'org' ? '推荐单位与干部群众' : p.line === 'prop' ? '媒体与群众' : p.line === 'polaff' ? '政法单位与信访群众' : p.line === 'superv' ? '上级纪委与举报群众' : (MC.LINE_PROFILES && MC.LINE_PROFILES[p.line] ? MC.LINE_PROFILES[p.line].toolbox.people[0] : '财政与审计') }],
      resources: { attention: nodeKind === 'acceptance' || nodeKind === 'anomaly' ? 2 : 1 }, urgency: nodeKind === 'anomaly' ? 94 : nodeKind === 'acceptance' ? 90 : 84, /* 项目节点是后果链，不被生成件挤出注意力 */
      impact: p.impact, weight: nodeKind === 'acceptance' ? 3 : 2,
      context: { object: p.name, sticking: reason, opponent: p.line === 'fin' ? '申请追加的预算单位' : p.line === 'justice' ? '执法部门与当事人' : p.line === 'org' ? '申请增编部门' : p.line === 'prop' ? '业务部门与违规传播主体' : p.line === 'polaff' ? '推诿责任的政法单位' : p.line === 'superv' ? '被审查对象关系人' : (MC.LINE_PROFILES && MC.LINE_PROFILES[p.line] ? MC.LINE_PROFILES[p.line].toolbox.opponents[0] : '基层经办与服务机构'),
        resource: p.line === 'fin' ? '预算指标与债务限额' : p.line === 'justice' ? '合法性意见与执法监督权' : p.line === 'org' ? '干部考察程序与编制职数' : p.line === 'prop' ? '宣传口径与阵地管理' : p.line === 'polaff' ? '政法协调程序与平安考核' : p.line === 'superv' ? '问题线索与审查调查力量' : (MC.LINE_PROFILES && MC.LINE_PROFILES[p.line] ? MC.LINE_PROFILES[p.line].toolbox.resources[0] : '救助名额与民政专项资金'),
        stage: MC.projectStage(p), nodeKind: nodeKind,
        decisionObject: p.name + MC.projectStage(p) + '阶段的范围、质量与责任', deadlineText: '本月底前',
        returnInfo: p.name + '节点后的质量、债务、支持和受益反馈' },
      options: [
        { label: (p.nodeActions && p.nodeActions[0]) || '按节点计划继续推进', strategy: 'robust', effects: { perf: 86, trust: 2, team: -1, rep: 3, risk: -2, project: { id: p.id, progress: 2, quality: 6, legitimacy: 4, support: 4, cost: 5, debt: 1, momentum: 6 } } },
        { label: (p.nodeActions && p.nodeActions[2]) || '加码抢进度', strategy: 'aggressive', effects: { perf: 80, trust: 3, team: -3, rep: -2, risk: 5, project: { id: p.id, progress: 8, quality: -5, legitimacy: -8, support: -7, debt: 10, risk: 11, momentum: 8 } } },
        { label: (p.nodeActions && p.nodeActions[1]) || '收缩范围保质量', strategy: 'harmonious', effects: { perf: 77, trust: 0, team: 4, rep: 2, risk: 1, project: { id: p.id, progress: 1, quality: 5, legitimacy: 3, support: 4, debt: -4, momentum: 3 } } },
        { label: (p.nodeActions && p.nodeActions[3]) || '暂停并等待条件', strategy: 'delay', effects: { perf: 45, trust: -3, team: -1, rep: -4, risk: 6, project: { id: p.id, progress: -3, quality: -6, support: -8, legitimacy: -6, risk: 12, momentum: -12 } } }
      ]
    });
    return matter;
  };
  MC.projectNodeCheck = function (core, p, beforeProgress, beforeStatus) {
    MC.ensureProjectMatters(core);
    var nodes = [];
    [25,50,75].forEach(function (mark) {
      if (beforeProgress < mark && p.progress >= mark) nodes.push(MC.createProjectNode(core, p, 'milestone-' + mark, '到达' + mark + '%关键节点'));
    });
    if (p.status === 'active' && (p.risk >= 60 || p.debt >= 60 || p.support <= 30 || p.quality <= 35)) {
      var last = p.lastAnomalyMonth || 0;
      if (!last || core.month - last >= 3) { p.lastAnomalyMonth = core.month; nodes.push(MC.createProjectNode(core, p, 'anomaly', '项目异常需要决策')); }
    }
    if (beforeStatus !== p.status && (p.status === 'operating' || p.status === 'failed')) {
      nodes.push(MC.createProjectNode(core, p, 'acceptance', p.status === 'operating' ? '建成验收与影响核验' : '烂尾清算与责任核验'));
    }
    MC.syncProjectMatter(core, p.id);
    return nodes.filter(Boolean);
  };

  /* 突发层入口（2026-12-21 wang 恢复原设计）：围猎/说情/突发
   * 独立通道——不进几选几收件箱、不挤占普通事项、不占亲办名额，
   * 挂 agenda.incidentIds 由视图强制弹窗，处置前阻断其余事项与进月。 */
  MC.createInterrupt = function (core, spec) {
    spec = spec || {};
    var matter = MC.createMatter(core, {
      seedId: spec.seedId || ('interrupt-' + core.month + '-' + (core.matterSeq + 1)),
      title: spec.title || '突发事项', body: spec.body || '突发情况需要立即处置。',
      source: 'emergency', kind: 'emergency', interrupt: true,
      sudden: spec.sudden || { category: 'crisis', label: '突发事件' },
      inboxSourceKind: 'emergency', attentionCost: 0,
      seat: spec.seat || { line: 'mca', band: 'county', kind: 'chief', scope: 'department' },
      seatProfileId: spec.seatProfileId || core.seatProfileId || null,
      actors: spec.actors || [{ role: 'affected-group', name: '受影响群众' }, { role: 'responder', name: '基层处置单位' }],
      resources: { attention: 0 }, deadlineMonth: Math.max(1, core.month || 1),
      urgency: 100, impact: spec.impact == null ? 90 : spec.impact, weight: spec.weight || 2,
      options: spec.options && spec.options.length ? spec.options : [
        { label: '立即组织处置并公开进展', strategy: 'robust', effects: { perf: 90, trust: 3, team: -2, rep: 5, risk: -3 } },
        { label: '先控制现场再核实责任', strategy: 'aggressive', effects: { perf: 82, trust: 3, team: -2, rep: 2, risk: 2 } },
        { label: '协调属地和部门共同处置', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 4, rep: 3, risk: 0 } },
        { label: '等待进一步消息', strategy: 'delay', effects: { perf: 35, trust: -5, team: -1, rep: -7, risk: 9, riskEntry: (spec.title || '突发事项') + '处置拖延' } }
      ]
    });
    MC.transition(core, matter, 'active', '突发事项进入独立通道，强制弹窗处置');
    if (core.agenda && core.agenda.month === core.month) {
      core.agenda.incidentIds = core.agenda.incidentIds || [];
      if (core.agenda.incidentIds.indexOf(matter.id) < 0)
        core.agenda.incidentIds.push(matter.id);
    }
    return matter;
  };

  MC.createRoutine = function (core, spec) {
    spec = spec || {};
    var anomaly = !!spec.anomaly || (spec.metric != null && spec.threshold != null && spec.metric >= spec.threshold);
    return MC.createMatter(core, {
      seedId: spec.seedId || ('routine-' + core.month + '-' + (core.matterSeq + 1)),
      title: spec.title || '日常运行监测', body: spec.body || '',
      source: 'routine', kind: 'routine', inboxSourceKind: anomaly ? 'routine-anomaly' : 'routine', attentionCost: anomaly ? 1 : 0,
      seat: spec.seat || { line: 'mca', band: 'county', kind: 'chief', scope: 'department' },
      actors: [{ role: 'routine-system', name: '运行监测' }],
      resources: { attention: anomaly ? 1 : 0 },
      urgency: anomaly ? 78 : 20, impact: anomaly ? 65 : 25, weight: anomaly ? 2 : 0.5,
      routine: { metric: spec.metric == null ? null : spec.metric, threshold: spec.threshold == null ? null : spec.threshold, anomaly: anomaly },
      options: spec.options && spec.options.length ? spec.options : [
        { label: '立即核查异常并处置', strategy: 'robust', effects: { perf: 85, trust: 2, team: 0, rep: 3, risk: -2 } },
        { label: '限期整改责任单位', strategy: 'aggressive', effects: { perf: 78, trust: 2, team: -2, rep: 1, risk: 2 } },
        { label: '基层先行自查自纠', strategy: 'harmonious', effects: { perf: 72, trust: 0, team: 3, rep: 1, risk: 1 } },
        { label: '继续观察', strategy: 'delay', effects: { perf: 45, trust: -2, team: 0, rep: -3, risk: 5, riskEntry: (spec.title || '日常异常') + '未处置' } }
      ]
    });
  };
  MC.settleRoutine = function (core, matterOrId) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter || matter.kind !== 'routine') return { ok: false, error: 'not-routine' };
    if (matter.routine && matter.routine.anomaly) {
      MC.applyLedger(core, { matterId: matter.id, source: 'routine-anomaly',
        reason: matter.title + '日常监测异常升级', effects: { risk: 0.4 },
        riskEntry: matter.title + '日常异常' });
      if (matter.status === 'inbox') MC.transition(core, matter, 'active', '日常监测异常升级');
      core.routineLog.push({ month: core.month, matterId: matter.id, title: matter.title, result: '异常已升级议程' });
      return { ok: true, matter: matter, escalated: true };
    }
    if (matter.status === 'inbox') MC.transition(core, matter, 'active', '日常事项自动结算');
    MC.applyEffects(core, matter, { label: '日常自动结算', effects: { perf: 72 } }, { source: 'routine-auto-settle', reason: matter.title + '日常自动结算' });
    matter.choice = { label: '日常自动结算', strategy: 'routine', month: Math.max(1, core.month || 1) };
    MC.transition(core, matter, 'closed', '日常运行正常，自动结算并进入简报');
    core.routineLog.push({ month: core.month, matterId: matter.id, title: matter.title, result: '日常运行正常，已办结' });
    return { ok: true, matter: matter, escalated: false };
  };



  /* ===== [MC-05] 收件箱、注意力与座位化处置 ===== */
  /* ---- 第7步修复：收件箱、注意力与座位化处置 ----
   * 亲自决策耗注意力；未亲自办必须处置。处置按座位语义生成：主官可交副职/
   * 压下级，内设交承办人并请分管领导定口径，科员只能请主管、转交、暂缓、
   * 退回补件。交办有班子/信任/风险代价，不是免费最优。
   * 回报默认结案：办成只进简报；部分办成、失控或新冲突才带新正文回箱一次。 */
  MC.DISPOSITIONS = {
    'delegate-deputy': { label: '交分管副职牵头，下月回报', dueIn: 1, assignee: '分管副职',
      effects: { trust: 0, team: -0.05, rep: 0, risk: 0.15 }, perf: 70 },
    'push-downward': { label: '压给下级单位限期办理', dueIn: 2, assignee: '下级单位',
      effects: { trust: -0.2, team: -0.4, rep: -0.2, risk: 0.4 }, perf: 62 },
    'assign-handler': { label: '交承办人办理，本人把关结果', dueIn: 1, assignee: '承办人',
      effects: { trust: 0, team: -0.1, rep: 0, risk: 0.15 }, perf: 72 },
    'delegate-community': { label: '交社区网格先行处置，街道督办', dueIn: 1, assignee: '社区网格',
      effects: { trust: -0.2, team: -0.2, rep: -0.2, risk: 0.4 }, perf: 68 },
    'escalate-supervisor': { label: '请主管定口径后承办', dueIn: 1, assignee: '主管领导',
      effects: { trust: -0.1, team: 0, rep: -0.1, risk: 0.15 }, perf: 68 },
    'transfer-handler': { label: '转交承办人办理并留痕', dueIn: 1, assignee: '承办人',
      effects: { trust: 0, team: -0.2, rep: -0.2, risk: 0.2 }, perf: 66 },
    'defer-observe': { label: '暂缓观察，下月再议', dueIn: 1, assignee: '自己盯着',
      effects: { trust: -0.4, team: 0, rep: -0.4, risk: 0.8 }, perf: 55 },
    'return-resubmit': { label: '退回重报，补齐依据后再上会', dueIn: 1, assignee: '承办单位',
      effects: { trust: 0, team: -0.2, rep: -0.2, risk: 0.15 }, perf: 68 }
  };
  /* 交办/暂缓选项按事项分化（2026-12-21 wang：每件交办选项一字
   * 不差）：带决策对象、承办人、暂缓代价（卡点升级）。无 matter
   * 时保留座位通用标签（内部校验/旧调用兼容）。 */
  MC.dispositionsForProfile = function (profile, matter) {
    var seat = profile && profile.seat || '';
    var actions;
    if (seat === 'staff') actions = ['escalate-supervisor', 'transfer-handler', 'defer-observe', 'return-resubmit'];
    else if (/-inner$/.test(seat) || seat === 'inner-chief')
      actions = ['assign-handler', 'escalate-supervisor', 'defer-observe', 'return-resubmit'];
    else if (seat === 'territorial-deputy')
      actions = ['delegate-community', 'escalate-supervisor', 'defer-observe', 'return-resubmit'];
    else if (/-deputy$/.test(seat) || seat === 'department-deputy')
      actions = ['assign-handler', 'push-downward', 'defer-observe', 'return-resubmit'];
    else actions = ['delegate-deputy', 'push-downward', 'defer-observe', 'return-resubmit'];
    return actions.map(function (action) {
      var spec = I.clone(MC.DISPOSITIONS[action]); spec.action = action;
      if (profile && seat === 'staff' && action === 'return-resubmit') spec.label = '退回补齐材料后再报';
      if (profile && (/-inner$/.test(seat) || seat === 'inner-chief') && action === 'return-resubmit')
        spec.label = '退回下级补报依据后再拟方案';
      if (profile && (/-inner$/.test(seat) || seat === 'inner-chief') && action === 'escalate-supervisor')
        spec.label = '请分管领导定口径后承办';
      if (profile && seat === 'department-deputy' && action === 'assign-handler')
        spec.label = '交分管科室牵头办理，本人督办';
      if (profile && seat === 'territorial-chief' && action === 'delegate-deputy')
        spec.label = '交街道分管领导牵头社区处置';
      if (profile && seat === 'territorial-chief' && action === 'push-downward')
        spec.label = '压社区和物业限期处置';
      if (matter) {
        var mctx = I.matterContext(matter);
        var O = I.shortNounText(mctx.object, 12);
        /* 同领域隔月重抽时对象/卡点相同，处置标签再带本件决策后缀
         * （标题冒号后部分），交谁/暂缓代价随决策不同而不同。 */
        var titleTail = String(matter.title || '')
          .replace(/^(未办完|处置失控|未办结)：/, '');
        var tailParts = titleTail.split('：');
        var decisionTail = tailParts.length > 1
          ? tailParts[tailParts.length - 1] : '';
        var S = I.shortNounText(mctx.sticking, 10);
        if (!S || S === '红线与人情账')
          S = decisionTail ? I.shortNounText(decisionTail, 10) : O + '的责任边界';
        var actor = matter.actors && matter.actors[0] && matter.actors[0].name &&
          matter.actors[0].name.length <= 8 ? matter.actors[0].name : '承办人';
        var affected = matter.actors && matter.actors[1] && matter.actors[1].name &&
          matter.actors[1].name.length <= 10 ? matter.actors[1].name : '';
        var byAction = {
          'delegate-deputy': seat === 'territorial-chief' ?
            '交街道分管领导牵头' + O + '社区处置，' + S + '先清' :
            '交分管副职牵头' + O + '，' + S + '下月回报',
          'push-downward': seat === 'territorial-chief' ?
            '压社区和物业限期处置' + O + '，' + S + '先清' :
            '压给下级单位限期办理' + O + '，' + S + '先清',
          'assign-handler': seat === 'department-deputy' ?
            '交分管科室牵头办理' + O + '，' + S + '本人督办' :
            '交' + actor + '办理' + O + '，' + S + '本人把关',
          'delegate-community': '交社区网格先行处置' + O + '，' + S + '街道督办',
          'escalate-supervisor': (/-inner$/.test(seat) || seat === 'inner-chief') ?
            '请分管领导定' + O + '口径后承办，卡在' + S :
            '请主管定' + O + '口径后承办，卡在' + S,
          'transfer-handler': '转交' + actor + '办理' + O + '，' + S + '留痕',
          'defer-observe': '暂缓' + O + '下月再议，' + S + '可能升级' + (affected ? '，' + affected + '先安抚' : ''),
          'return-resubmit': seat === 'staff' ?
            '退回补齐' + O + '材料，' + S + '说清后再报' :
            (/-inner$/.test(seat) || seat === 'inner-chief') ?
            '退回下级补报' + O + '依据，' + S + '说清后再拟' :
            '退回重报' + O + '，' + S + '补齐依据后再上会'
        };
        if (byAction[action]) {
          spec.label = byAction[action];
          /* 回报方式按事项轮换，交办选项不再每件同一句尾巴。 */
          var reportTails = {
            'delegate-deputy': ['，月底前书面回报', '，办结结果报我过目', '，卡点变化随时报告', '，逾期要说明原因'],
            'push-downward': ['，月底前报办结情况', '，进度一周一报', '，办不完提前报告', '，结果向群众公开'],
            'assign-handler': ['，月底前报进度', '，办结后书面销账', '，疑难问题及时请示', '，逾期说明原因'],
            'delegate-community': ['，月底前报处置结果', '，居民反馈一并报', '，办不完街道接手', '，进度上墙公开'],
            'transfer-handler': ['，转交单写明时限', '，接收方签字确认', '，月底前回报结果', '，全程留痕备查'],
            'return-resubmit': ['，补齐后重新上会', '，缺什么列清单', '，月底前报回', '，依据不全不再受理']
          }[action];
          if (reportTails)
            spec.label += reportTails[Math.floor(I.hash(String(matter.title || '') + action) * reportTails.length)];
        }
        spec.assignee = action === 'defer-observe' ? '自己盯着' : spec.assignee;
      }
      return spec;
    });
  };
  MC.dispositionSpec = function (action, profile, matter) {
    if (profile) {
      var found = MC.dispositionsForProfile(profile, matter).filter(function (x) { return x.action === action; })[0];
      return found || null;
    }
    var spec = MC.DISPOSITIONS[action] ? I.clone(MC.DISPOSITIONS[action]) : null;
    if (spec) spec.action = action;
    return spec;
  };
  MC.defaultDisposition = function (profile, strategy) {
    var actions = MC.dispositionsForProfile(profile).map(function (x) { return x.action; });
    if (strategy === 'delay') return 'defer-observe';
    if (strategy === 'aggressive' && actions.indexOf('push-downward') >= 0) return 'push-downward';
    return actions[0];
  };
  /* 月度节奏（2026-12-21 wang 批准）：收件箱多于注意力保留，但未亲办
   * 不强制逐件处置——进下月时按事项性质自动默认处置：急/重/到期/
   * 回访类交办（座位默认交办动作），轻缓类暂缓观察；授权程序中只暂缓。
   * 玩家此前可点开改处置；自动处置同样进后果队列与账本，不是免费消失。 */
  MC.autoDispositionFor = function (core, matter) {
    /* 会议单独处置：没去开会不是交办/暂缓，是缺席委托投票，
     * 会议照常表决、本人意见不计，后果单独入账。 */
    if (MC.isMeetingMatter(matter)) return 'meeting-absent';
    var profile = core.seatProfile ||
      (core.seatProfileId ? MC.seatProfileFor(core.seatProfileId) : null);
    var delegate = MC.dispositionsForProfile(profile)[0].action;
    if (!matter) return delegate;
    if (matter.status === 'awaiting_authorization') return 'defer-observe';
    if (matter.interrupt || matter.required || matter.followUpPending ||
        (matter.returnCount || 0) > 0) return delegate;
    var month = Math.max(1, core.month || 1);
    if ((matter.deadlineMonth || 99) <= month) return delegate;
    if ((matter.urgency || 0) >= 70 || (matter.impact || 0) >= 70) return delegate;
    if ((matter.urgency || 0) < 55 && (matter.impact || 0) < 60) return 'defer-observe';
    return delegate;
  };
  I.matterContext = function matterContext(matter) {
    var ctx = matter.context || {};
    return {
      object: I.cleanObjectText(ctx.object || matter.topic || matter.originalTitle || matter.title || '这件事'),
      sticking: ctx.sticking || '争议环节',
      resource: ctx.resource || '手头资源',
      opponent: I.cleanOpponentText ? I.cleanOpponentText(ctx.opponent, matter)
        : (ctx.opponent || '承办单位'),
      deadlineText: ctx.deadlineText || '本月内',
      decisionObject: I.cleanObjectText(ctx.decisionObject || '下一步怎么办')
    };
  }
  MC.matterContext = I.matterContext;
  /* 事项自身领域判定（2026-12-29 wang 截图：公安局科员办局内
   * 财务/采购件，跟办回报缀了公安线「接警登记、挽损追回」——
   * 回报话术此前只认 seedLine（座位条线），不认事件本身）。
   * 专有词表显式映射，标题/决策对象权重最高、正文只作佐证；
   * 钱口子强词（采购/预算/拨付…）出现在标题或对象里时压过
   * 座位条线词（警务装备采购的决策对象是采购，不是警情）。
   * 判定不出返回 null，调用方宁可不缀领域尾巴，不拿座位线凑。 */
  I.MATTER_DOMAIN_WORDS = {
    fin: ['采购', '预算', '拨付', '报销', '决算', '中标', '尾款', '库款',
      '债务', '财政', '经费', '资金支付', '供应商', '账款', '指标追加',
      '预备费', '转移支付', '绩效评价', '国有资产处置'],
    pub: ['接警', '警情', '立案侦查', '案件侦破', '治安', '户籍', '交管',
      '反诈', '派出所', '嫌疑人', '挽损', '追赃', '巡逻防控', '出入境',
      '监所', '电诈', '盗抢', '警务'],
    org: ['干部调整', '任免', '编制', '考察人选', '职数', '后备干部',
      '干部交流', '选任', '公务员招录', '职称评聘'],
    superv: ['巡视整改', '巡察', '纪检', '监察', '问责名单', '线索处置',
      '处分决定', '廉政'],
    housing: ['老旧小区', '楼盘交付', '保障房', '物业纠纷', '市政设施',
      '棚户区', '加装电梯', '房屋征收'],
    mca: ['低保', '特困', '救助名单', '养老床位', '殡葬', '婚姻登记',
      '退役军人安置', '慈善捐赠'],
    edu: ['学位', '学校布局', '教师编制', '校园安全', '招生', '校舍'],
    health: ['医保基金', '医院', '疫情', '床位', '疾控', '疫苗', '诊疗'],
    mem: ['安全生产', '消防隐患', '防汛', '应急物资', '停产整顿', '矿山'],
    mee: ['污染', '环评', '生态补偿', '排污', '督察整改', '水质'],
    agri: ['高标准农田', '宅基地', '村集体', '补贴到户', '粮食收购',
      '土地流转', '养殖'],
    transport: ['道路养护', '客运线路', '超限超载', '桥梁', '公交'],
    justice: ['行政复议', '法律援助', '社区矫正', '公证', '律师'],
    audit: ['审计整改', '审计问题', '审计线索', '经济责任审计'],
    tax: ['税款', '退税', '稽查', '纳税人', '发票']
  };
  I.matterDomainOf = function matterDomainOf(matter) {
    if (!matter) return null;
    var ctx = matter.context || {};
    var head = String(matter.originalTitle || matter.title || '') + '|' +
      String(ctx.object || '') + '|' + String(ctx.decisionObject || '');
    /* 钱口子决策对象优先：标题/对象是采购预算拨付，事件就是
     * 财务件，哪怕发生在公安局、住建局内部。 */
    if (/采购|预算|拨付|报销|决算|中标|尾款|库款|预备费/.test(head))
      return 'fin';
    var mid = String(ctx.sticking || '') + '|' + String(ctx.resource || '');
    var body = String(matter.originalBody || matter.body || '').slice(0, 240);
    var best = null, bestScore = 0;
    Object.keys(I.MATTER_DOMAIN_WORDS).forEach(function (dom) {
      var score = 0;
      I.MATTER_DOMAIN_WORDS[dom].forEach(function (w) {
        if (head.indexOf(w) >= 0) score += 3;
        else if (mid.indexOf(w) >= 0) score += 2;
        else if (body.indexOf(w) >= 0) score += 1;
      });
      if (score > bestScore) { bestScore = score; best = dom; }
    });
    return bestScore >= 3 ? best : null;
  };
  MC.matterDomainOf = I.matterDomainOf;
  /* 回报「新情况」尾巴按事件领域选，不按座位条线选：领域判得出
   * 就用该领域话术（财务件用财政话术，哪怕座位在公安局）；
   * 判不出时只在条线领域件（带 returnInfo，seedLine 即事件线）
   * 或场景池线与 seedLine 一致的非属地件上用座位线话术，
   * 其余删尾巴——警情句只限公安类事件。 */
  I.returnVocabFor = function returnVocabFor(matter, category) {
    var dom = I.matterDomainOf(matter);
    var text = String(matter.originalTitle || matter.title || '') +
      String((matter.context || {}).object || '');
    /* 子领域纠偏：公安窗口件不说接警侦破，采购件不说保工资。 */
    if (dom === 'pub' && /户籍|证件|窗口|出入境|证明开具/.test(text))
      return { delivered: '证件已核发、窗口积压已清，办事群众确认取证',
        partial: '只办了受理登记，证件核发与群众取证仍未闭环',
        bad: '窗口积压和违规办证投诉集中，办事群众堵在服务大厅',
        resubmit: '当事人补齐材料后，争议集中到户籍真实性与办证时限',
        deferred: '等待期间窗口积压加重，办事群众投诉继续增加' }[category] || null;
    if (dom === 'fin' && /采购|中标|供应商/.test(text))
      return { delivered: '采购评审已复核、合同与付款指标已对齐，供应商确认结果',
        partial: '只定了无争议标段，中标争议与尾款支付仍卡在评审复核',
        bad: '落标供应商质疑投诉升级，采购付款被迫暂停',
        resubmit: '采购单位补齐评审记录后，争议集中到评审标准与中标结果',
        deferred: '等待期间供应商催款与质疑投诉同时增加' }[category] || null;
    if (dom && MC.LINE_PROFILES && MC.LINE_PROFILES[dom])
      return MC.LINE_PROFILES[dom].toolbox.returnVocabulary[category] || null;
    if (dom) return null;
    var ctx = matter.context || {};
    var sceneLineOk = matter.sceneLib && !matter.sceneLib.local &&
      matter.sceneLib.line && matter.sceneLib.line === matter.seedLine;
    /* 座位线有领域词表时还要正文真命中本线词：公安局科员池里
     * 的值班排期件判不出领域，也不能缀警情句。 */
    var seedWords = I.MATTER_DOMAIN_WORDS[matter.seedLine];
    if (seedWords && !ctx.returnInfo) {
      var allText = text + String(matter.originalBody || matter.body || '');
      if (!seedWords.some(function (w) { return allText.indexOf(w) >= 0; }))
        return null;
    }
    if (!ctx.returnInfo && !sceneLineOk) return null;
    var lp = MC.LINE_PROFILES && MC.LINE_PROFILES[matter.seedLine];
    return lp ? lp.toolbox.returnVocabulary[category] || null : null;
  };
  /* 对手方清洗：场景件旧 context.opponent 是「地名+相关单位」
   * 机拼（铁野相关单位重新办），回访选项里换成承办主体说法；
   * 新场景件已在 matter-scene 按条线给具体承办方。 */
  I.cleanOpponentText = function cleanOpponentText(opponent, matter) {
    var opp = String(opponent || '').trim();
    if (!opp || /相关单位$/.test(opp) || opp === '相关单位') {
      var dom = I.matterDomainOf(matter);
      return { fin: '预算单位', pub: '基层所队', org: '推荐单位',
        superv: '涉事单位', housing: '施工与物业单位', mca: '乡镇经办单位',
        edu: '涉事学校', health: '涉事医疗机构', mem: '涉事企业',
        mee: '涉事企业', agri: '乡镇与村集体' }[dom] || '承办单位';
    }
    return opp;
  };
  /* 回访换决策对象（残留4）：认亲保留（原标题引用），但每次回访
   * 决策对象轮换——定方向→追责/验收/补资源/人事处理，不再同一
   * 骨架换对象。轮换序按类别定，序号取 returnCount+事项哈希，
   * 同一事项多次回访不重样，不同事项同月也不齐步走。 */
  I.RETURN_DECISIONS = {
    partial: ['resource', 'acceptance', 'accountability', 'personnel'],
    bad: ['accountability', 'personnel', 'resource', 'acceptance'],
    resubmit: ['acceptance', 'rules', 'resource', 'accountability'],
    deferred: ['direction', 'accountability', 'resource', 'personnel']
  };
  I.RETURN_DECISION_LABEL = { resource: '补资源', acceptance: '验收',
    accountability: '追责', personnel: '人事处理', rules: '定规则',
    direction: '定方向' };
  MC.returnDecisionFor = function (matter, category) {
    var seq = I.RETURN_DECISIONS[category] || I.RETURN_DECISIONS.partial;
    var idx = ((matter.returnCount || 0) +
      Math.floor(I.hash(String(matter.id || '') + '|' + category) * seq.length)) % seq.length;
    return seq[idx];
  };
  I.returnOptions = function returnOptions(matter, category) {
    var ctx = I.matterContext(matter);
    ctx.object = I.shortNounText(ctx.object);
    ctx.resource = I.shortNounText(ctx.resource);
    ctx.opponent = I.cleanOpponentText(ctx.opponent, matter);
    var returnDom = I.matterDomainOf(matter);
    var decision = MC.returnDecisionFor(matter, category);
    var labels;
    /* resource 不全是钱（验收、辟谣协作、窗口都进过这里）：只有真
     * 资金/额度类才用批一半、自筹、分期拨付；其余按定清/先定最急
     * 部分说，避免把验收和辟谣当经费批。 */
    if (decision === 'resource') {
      var fundLike = /资金|经费|预算|盘子|补贴|额度|名额|指标|案款|专户|拨付|救助金|专项款/.test(ctx.resource);
      labels = fundLike ? {
        robust: '把' + ctx.resource + '一次补足，' + ctx.object + '剩余部分' + ctx.deadlineText + '办结',
        aggressive: ctx.resource + '只批一半，缺口由承办单位自筹并书面说明',
        harmonious: ctx.resource + '分两期拨付，先办最急部分',
        delay: ctx.resource + '暂不追加，' + ctx.object + '维持现状等下月盘子' } : {
        robust: '把' + ctx.resource + '一次定清，' + ctx.object + '剩余部分' + ctx.deadlineText + '办结',
        aggressive: ctx.resource + '只先定最急部分，其余由' + ctx.opponent + '书面说明怎么办',
        harmonious: ctx.resource + '分两步定，先办最急部分',
        delay: ctx.resource + '暂不定，' + ctx.object + '维持现状等下月再议' };
    }
    else if (decision === 'acceptance') {
      /* 验收句式按事件领域写处置对象，不再「验收不过一律退回，
       * XX相关单位重新办并通报」一套套所有件。 */
      var acceptByDom = {
        fin: { robust: '逐项核' + ctx.object + '付款依据，合格的拨付、不合格的退回重报',
          aggressive: '验收不过退回重报，' + ctx.opponent + '付款指标先冻结并通报',
          harmonious: '先拨无争议款项，争议部分请审计口径核',
          delay: '验收先缓，等' + ctx.opponent + '补齐合同与绩效依据' },
        pub: { robust: '逐项核' + ctx.object + '办理结果，闭环的销号、未闭环的限期办结',
          aggressive: '验收不过退回' + ctx.opponent + '重办，通报并扣考核',
          harmonious: '先销已闭环部分，未闭环的逐件说明理由',
          delay: '验收先缓，等' + ctx.opponent + '报办理台账' },
        org: { robust: '逐项核' + ctx.object + '程序材料，齐全的进入下一环节',
          aggressive: '材料验收不过退回' + ctx.opponent + '，程序瑕疵通报',
          harmonious: '先过无争议人选，争议人选补充考察',
          delay: '验收先缓，等' + ctx.opponent + '补考察材料' },
        housing: { robust: '逐项验收' + ctx.object + '完成面，合格的交付、不合格的限期整改',
          aggressive: '验收不过退回' + ctx.opponent + '整改，尾款先扣住并通报',
          harmonious: '先交付无争议部分，争议部分请第三方检测',
          delay: '验收先缓，等' + ctx.opponent + '自查整改报告' },
        agri: { robust: '逐村验收' + ctx.object + '，合格的销号、不合格的限期补齐',
          aggressive: '验收不过退回' + ctx.opponent + '补齐，补贴先停发并通报',
          harmonious: '先验收无争议村，争议村入户复核',
          delay: '验收先缓，等' + ctx.opponent + '自查台账' }
      };
      labels = acceptByDom[returnDom] || {
        robust: '逐项验收' + ctx.object + '已办部分，合格的关闭、不合格的限期整改',
        aggressive: '验收不过退回' + ctx.opponent + '重办并通报',
        harmonious: '先验收无争议部分，争议部分请第三方核',
        delay: '验收先缓，等' + ctx.opponent + '自查报告' };
    }
    else if (decision === 'accountability') labels = {
      robust: '核清' + ctx.object + '拖延责任，责任人当面交账并限期办结',
      aggressive: '对' + ctx.opponent + '通报问责并扣考核，剩余部分限期办结',
      harmonious: '责任分清但从轻处理，先把剩余部分办完',
      delay: '责任先不追究，等办结后再算总账' };
    else if (decision === 'personnel') {
      var staffSeat = (matter.seatProfile && matter.seatProfile.seat === 'staff') ||
        /-(staff|clerk)(-|$)/.test(matter.seatProfileId || '') ||
        (matter.seatProfileId && MC.seatProfileFor &&
        (MC.seatProfileFor(matter.seatProfileId) || {}).seat === 'staff');
      labels = staffSeat ? {
        robust: '把' + ctx.object + '交接清单报科长，请科长定承办人',
        aggressive: '书面报告承办卡点，请科长换人接手',
        harmonious: '请同事协助原承办人，先补齐材料',
        delay: '登记在办，等科长明确承办安排' } : {
        robust: '换承办负责人接手' + ctx.object + '，交接清单当面签',
        aggressive: '承办负责人停职检查，' + ctx.opponent + '另派人接手',
        harmonious: '增派骨干协助原负责人，不换人先补位',
        delay: '人不换，等' + ctx.opponent + '自己调整' };
    }
    else if (decision === 'rules') labels = {
      robust: '按补齐依据定' + ctx.object + '规则，明确' + ctx.resource + '和责任人',
      aggressive: '依据仍不足以放行，限' + ctx.opponent + ctx.deadlineText + '补齐关键证据',
      harmonious: '先批准无争议部分，争议部分与' + ctx.opponent + '试点验证',
      delay: '材料先存档，等上级口径明确再定' + ctx.object };
    else labels = {
      robust: '不再暂缓，亲自定' + ctx.object + '方向与' + ctx.decisionObject,
      aggressive: '限' + ctx.opponent + ctx.deadlineText + '处置，逾期通报',
      harmonious: '与' + ctx.opponent + '分步推进' + ctx.object + '，先解决最急部分',
      delay: '继续暂缓' + ctx.object + '，承担矛盾升级后果' };
    /* 回访选项必须带本事项对象/对手：通用句（先验收无争议部分…)
     * 跨事项原文重复，话题前置决策对象后每件不同。 */
    Object.keys(labels).forEach(function (k) {
      if (labels[k].indexOf(ctx.object) < 0 && labels[k].indexOf(ctx.opponent) < 0)
        labels[k] = ctx.object + '，' + labels[k];
    });
    return ['robust', 'aggressive', 'harmonious', 'delay'].map(function (strategy) {
      return { label: I.shortOptionLabel(labels[strategy]), strategy: strategy,
        effects: I.generatedEffects(strategy, 3, null, matter) };
    });
  }
  MC.returnOptions = I.returnOptions;
  MC.followUpOptionsForMatter = function (matter) { return I.returnOptions(matter, 'partial'); };
  MC.FOLLOWUP_OPTIONS = [
    { label: '核验落实情况，确认办结', strategy: 'robust',
      effects: { perf: 88, perfWeight: 0.5, trust: 0, team: 0, rep: 0, risk: 0 } },
    { label: '发现落实打折，限期整改', strategy: 'aggressive',
      effects: { perf: 74, perfWeight: 0.5, trust: 0, team: -1, rep: 0, risk: 1 } },
    { label: '协调承办单位补齐短板后关闭', strategy: 'harmonious', excludePlayer: true,
      effects: { perf: 80, perfWeight: 0.5, trust: 0, team: 0, rep: 0, risk: 0 } },
    { label: '暂缓核验，下月再看', strategy: 'delay',
      effects: { perf: 55, perfWeight: 0.5, trust: -1, team: 0, rep: -1, risk: 2 } }
  ];
  MC.optionsForMatter = function (matter) {
    return matter && matter.followUpPending ? MC.followUpOptionsForMatter(matter) :
      (matter ? matter.options : []);
  };
  /* 几选几口径：亲办按件计（大事也 1 件，后果放大）；简报阅知不占。
   * 会议按选法计（2026-12-21 裁定）：会前沟通（robust）/圆融协调
   * （harmonious）要花亲办精力，占 1 件；硬推表决（aggressive）/
   * 暂缓上会（delay）不占；整件未办进下月自动缺席委托投票。
   * attention* 字段名保留兼容旧消费方，语义已是「亲办件数/额度」。
   * attentionCostOf(matter) 不带选项时会议返回 0＝最低可办成本
   * （卡面不因亲办已满整卡置灰，硬推/暂缓仍可点）；带选项按选法。 */
  MC.meetingOptionCost = function (matter, option) {
    if (!MC.isMeetingMatter(matter)) return null;
    var strategy = option && (option.strategy || option.decide);
    return strategy === 'robust' || strategy === 'harmonious' ? 1 : 0;
  };
  MC.attentionCostOf = function (matter, option) {
    if (!matter || matter.source === 'routine-briefing') return 0;
    if (matter.interrupt || matter.sudden) return 0; /* 突发不占名额 */
    /* 必办（2026-12-22 wang 定）：不占亲办名额、仍须亲自定案堵进月，
     * 防名额先花完后必办无额可办卡死；不锁其余事项办理顺序。 */
    if (matter.required) return 0;
    if (MC.isMeetingMatter(matter))
      return option ? MC.meetingOptionCost(matter, option) : 0;
    return 1;
  };
  MC.attentionState = function (core) {
    var agenda = core.agenda || {};
    var budget = agenda.attentionBudget == null ? (core.attention || 3) : agenda.attentionBudget;
    var used = agenda.attentionUsed || 0;
    return { budget: budget, quota: budget, used: used, personalUsed: used,
      remaining: Math.max(0, budget - used),
      overwork: Math.max(0, used - budget),
      health: MC.healthOf(core),
      meetingTotal: agenda.meetingTotal || 0,
      meetingHandled: (agenda.meetingHandledIds || []).length,
      inboxSize: agenda.inboxSize || (agenda.matterIds || []).length,
      handled: (agenda.handledMatterIds || []).length };
  };
  MC.disposeMatter = function (core, matterOrId, action, context) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    var profile = core.seatProfile ||
      (core.seatProfileId && MC.seatProfileFor ? MC.seatProfileFor(core.seatProfileId) : null) ||
      (matter && matter.seatProfile ? matter.seatProfile :
      matter && matter.seatProfileId && MC.seatProfileFor ?
      MC.seatProfileFor(matter.seatProfileId) :
      matter && matter.seat && matter.seat.seat ? matter.seat : null);
    if (MC.isMeetingMatter(matter))
      return { ok: false, error: 'meeting-not-disposable', matter: matter, action: action };
    /* 组织空缺件不走交办/暂缓处置：未亲办进下月由组织部按考察
     * 排序任命（玩家放弃话语权），不进处置回报链。 */
    if (matter.org && MC.resolveOrgMatter) {
      if (['inbox','active','escalated'].indexOf(matter.status) < 0)
        return { ok: false, error: 'matter-not-disposable', status: matter.status, matter: matter };
      if (matter.status === 'inbox' || matter.status === 'escalated')
        MC.transition(core, matter, 'active', '组织空缺件未亲办，按考察排序任命');
      var orgAuto = MC.resolveOrgMatter(core, matter, {
        label: '未表态，组织部按考察排序任命', strategy: 'harmonious',
        orgCandidateId: null,
        effects: { perf: 58, perfWeight: 0.3, trust: -1, team: -1, rep: 0, risk: 1 } });
      matter.handling = { action: 'org-auto', label: '未表态，按考察排序任命',
        month: Math.max(1, core.month || 1), automatic: !!(context && context.automatic) };
      matter.handledMonth = Math.max(1, core.month || 1);
      if (core.agenda && core.agenda.month === core.month) {
        core.agenda.handledMatterIds = core.agenda.handledMatterIds || [];
        if (core.agenda.handledMatterIds.indexOf(matter.id) < 0)
          core.agenda.handledMatterIds.push(matter.id);
      }
      return orgAuto;
    }
    /* 突发层强制亲办：不许交办/暂缓/自动处置绕过弹窗。 */
    if (matter && (matter.interrupt || matter.sudden))
      return { ok: false, error: 'sudden-not-disposable', matter: matter, action: action };
    /* 必办堵门：恶化派生件不许再交办/暂缓绕过，必须亲自定案。 */
    if (matter && matter.required)
      return { ok: false, error: 'required-not-disposable', matter: matter, action: action };
    var spec = MC.dispositionSpec(action, profile, matter);
    if (!matter || !MC.DISPOSITIONS[action]) return { ok: false, error: 'matter-or-disposition-not-found' };
    if (!spec) return { ok: false, error: 'disposition-not-allowed-for-seat', matter: matter, action: action };
    if (['inbox','active','escalated','awaiting_authorization'].indexOf(matter.status) < 0)
      return { ok: false, error: 'matter-not-disposable', status: matter.status, matter: matter };
    var month = Math.max(1, core.month || 1);
    if (matter.status === 'inbox') MC.transition(core, matter, 'active', '进入收件箱处置');
    if (matter.status === 'awaiting_authorization' && action !== 'defer-observe')
      MC.transition(core, matter, 'active', '授权事项改走收件箱处置');
    matter.handling = { action: action, label: spec.label, month: month,
      assignee: spec.assignee, outcome: null,
      automatic: !!(context && context.automatic) };
    matter.handledMonth = month;
    matter.choice = { label: spec.label, strategy: action, month: month };
    if (action === 'defer-observe') {
      matter.deferrals += 1;
      matter.urgency = I.clamp(matter.urgency + 10, 0, 100);
      matter.deadlineMonth = Math.max(matter.deadlineMonth, month + 2);
    }
    if (action === 'return-resubmit') matter.deadlineMonth = Math.max(matter.deadlineMonth, month + 2);
    /* 大事没亲办、自动处置的后果同样加重（占 1 件的对价）。 */
    var dispEffects = I.clone(spec.effects);
    if (MC.isMajorMatter(matter)) Object.keys(dispEffects).forEach(function (k) {
      dispEffects[k] = dispEffects[k] * MC.MAJOR_EFFECT_FACTOR; });
    MC.applyLedger(core, { matterId: matter.id, source: 'disposition-' + action,
      reason: matter.title + ((context && context.automatic) ? '自动处置：' : '处置：') + spec.label,
      effects: dispEffects,
      perf: { score: spec.perf, weight: 0.25, label: matter.title },
      riskEntry: action === 'defer-observe' ? matter.title + '暂缓观察' :
        action === 'push-downward' ? matter.title + '压给下级办理' :
        action === 'delegate-deputy' ? matter.title + '交办后责任仍在自己身上' : null });
    /* 干部/NPC 事项交办处置也动关系账（幅度按交办口径，审计4）：
     * 注意力被占满时关系不能因此冻结；非条线处置不走此钩子
     * （诱惑/红线只认亲自定案，交办不产生处分事实）。 */
    if ((matter.grassroots || (matter.stateDriven && matter.stateDriven.npc)) &&
        MC.afterChannelResolve)
      MC.afterChannelResolve(core, matter, { dispositionOnly: true,
        label: spec.label,
        strategy: action === 'defer-observe' ? 'delay' :
          action === 'push-downward' ? 'aggressive' : 'harmonious' });
    var consequence = MC.scheduleConsequence(core, { originMatterId: matter.id,
      kind: 'disposition-return', dueMonth: month + spec.dueIn,
      payload: { dispositionReturn: { action: action, matterId: matter.id } } });
    if (action === 'defer-observe') {
      MC.transition(core, matter, 'escalated', '暂缓观察，等待下月再议');
    } else {
      MC.transition(core, matter, 'monitoring', spec.label + '，等待结果');
    }
    core.handlingLog = core.handlingLog || [];
    core.handlingLog.push({ month: month, matterId: matter.id, seedId: matter.seedId,
      action: action, personal: false, attentionCost: 0, consequenceId: consequence.id,
      automatic: !!(context && context.automatic) });
    if (core.agenda && core.agenda.month === month) {
      core.agenda.handledMatterIds = core.agenda.handledMatterIds || [];
      if (core.agenda.handledMatterIds.indexOf(matter.id) < 0) core.agenda.handledMatterIds.push(matter.id);
    }
    return { ok: true, matter: matter, action: action, consequence: consequence,
      foreshadow: MC.foreshadowLine(consequence.kind) };
  };
  /* 会议缺席/委托投票（2026-12-21 wang 会议与事情分开）：沟通/圆融
   * 占亲办 1 件、硬推/暂缓不占；整件未办则会议照常表决、本人
   * 意见不计，委托投票
   * 按提出人方案走，信任/班子/绩效后果单独入账，不进交办回报链。 */
  MC.disposeMeetingAbsent = function (core, matterOrId, context) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter || !MC.isMeetingMatter(matter))
      return { ok: false, error: 'not-a-meeting-matter', matter: matter || null };
    if (['inbox','active','escalated'].indexOf(matter.status) < 0)
      return { ok: false, error: 'matter-not-disposable', status: matter.status, matter: matter };
    var month = Math.max(1, core.month || 1);
    if (matter.status === 'inbox' || matter.status === 'escalated')
      MC.transition(core, matter, 'active', '会议缺席，委托投票');
    matter.meeting = matter.meeting || {};
    matter.meeting.absent = true; matter.meeting.delegated = true;
    matter.handling = { action: 'meeting-absent', label: '缺席，委托投票',
      month: month, assignee: '委托投票', outcome: null,
      automatic: !!(context && context.automatic) };
    matter.handledMonth = month;
    var result = MC.resolveTeamMeeting(core, matter, {
      label: '缺席，委托投票（本人意见不计）', strategy: 'harmonious', excludePlayer: true,
      effects: { perf: 55, perfWeight: 1.5, trust: -0.6, team: -1.2, rep: -0.3, risk: 0.8,
        riskEntry: matter.title + '缺席委托投票' } });
    if (!result || !result.ok) return result || { ok: false, error: 'meeting-absent-failed' };
    core.handlingLog = core.handlingLog || [];
    core.handlingLog.push({ month: month, matterId: matter.id, seedId: matter.seedId,
      action: 'meeting-absent', personal: false, isMeeting: true, attentionCost: 0,
      automatic: !!(context && context.automatic) });
    if (core.agenda && core.agenda.month === month) {
      core.agenda.handledMatterIds = core.agenda.handledMatterIds || [];
      if (core.agenda.handledMatterIds.indexOf(matter.id) < 0)
        core.agenda.handledMatterIds.push(matter.id);
      core.agenda.meetingHandledIds = core.agenda.meetingHandledIds || [];
      if (core.agenda.meetingHandledIds.indexOf(matter.id) < 0)
        core.agenda.meetingHandledIds.push(matter.id);
    }
    return { ok: true, matter: matter, action: 'meeting-absent',
      outcome: result.outcome, vote: result.vote };
  };
  MC.processDispositionReturn = function (core, matter, action) {
    if (!matter || ['closed','failed'].indexOf(matter.status) >= 0) return null;
    /* 座位校验：处置在旧座位交办、回报到期时已换座位，
     * 回报件移交继任者关闭，不回新座位收件箱（此前只查
     * 属地，同属地换座位/中央无属地时回报照样回箱盖新章）。
     * 交接回访绑履历、围猎说情绑人除外。 */
    var returnCat = (matter.sudden && matter.sudden.category) ||
      (matter.nonLine && matter.nonLine.category) || null;
    if (matter.seatProfileId && core.seatProfileId &&
        matter.seatProfileId !== core.seatProfileId &&
        matter.channel !== 'handover' &&
        returnCat !== 'temptation' && returnCat !== 'pleading') {
      var fromSeat = matter.status;
      matter.status = 'closed';
      matter.updatedMonth = Math.max(1, core.month || 1);
      matter.history = matter.history || [];
      matter.history.push({ month: matter.updatedMonth, from: fromSeat,
        to: 'closed', reason: '任职变动，处置回报移交继任者' });
      return null;
    }
    if (matter.place && core.seatProfile && core.seatProfile.place &&
        matter.place !== core.seatProfile.place) {
      matter.status = 'closed';
      return null; /* 旧属地事项已移交继任者，不回新属地收件箱 */
    }
    var month = Math.max(1, core.month || 1);
    var roll = I.hash((core.seed || 20261218) + '|' + matter.id + '|' + action + '|' + month);
    var team = core.ledgers.team;
    var ctx = I.matterContext(matter);
    var assignee = matter.handling && matter.handling.assignee || '承办单位';
    var chance = {
      'delegate-deputy': 0.58, 'push-downward': 0.45, 'assign-handler': 0.62,
      'delegate-community': 0.52, 'escalate-supervisor': 0.66, 'transfer-handler': 0.55,
      'return-resubmit': 0.72, 'defer-observe': 0
    }[action] + team / 350 - matter.impact / 700;
    chance = I.clamp(chance, 0.18, 0.88);
    var category, outcome;
    if ((matter.returnCount || 0) >= 1) {
      /* 只回一次：第二次处置要么办结，要么上级收走督办结案，不再循环回箱。 */
      category = roll < chance ? 'delivered' : 'escalated-close';
      outcome = category === 'delivered' ? 'second-disposition-delivered' : 'escalated-upward';
    } else if (action === 'defer-observe') {
      category = 'deferred'; outcome = 'deferred-returned';
    } else if (action === 'return-resubmit') {
      category = roll < chance ? 'resubmit' : 'bad';
      outcome = category === 'resubmit' ? 'resubmitted-improved' : 'resubmitted-resentful';
    } else if (roll < chance) {
      category = 'delivered';
      outcome = { 'delegate-deputy': 'deputy-delivered', 'push-downward': 'downward-delivered',
        'assign-handler': 'handler-delivered', 'delegate-community': 'community-delivered',
        'escalate-supervisor': 'supervisor-decided', 'transfer-handler': 'transfer-delivered' }[action];
    } else if (roll < chance + 0.24) {
      category = 'partial';
      outcome = { 'delegate-deputy': 'deputy-partial', 'push-downward': 'downward-partial',
        'assign-handler': 'handler-partial', 'delegate-community': 'community-partial',
        'escalate-supervisor': 'supervisor-partial', 'transfer-handler': 'transfer-partial' }[action];
    } else {
      category = 'bad';
      outcome = { 'delegate-deputy': 'deputy-out-of-control', 'push-downward': 'downward-dragged-bigger',
        'assign-handler': 'handler-overreach', 'delegate-community': 'community-out-of-control',
        'escalate-supervisor': 'supervisor-new-conflict', 'transfer-handler': 'transfer-bounced-back' }[action];
    }
    /* 回报正文按事件领域×结果类别选句式（2026-12-29 wang：
     * 跟办卡固定「剩余部分本月内定案，再拖前期成果会被拖回去」
     * 万能尾巴件件同句）。变体按事项哈希轮换，句中带本件
     * 对象/卡点/对手，不再一句套所有领域。 */
    var returnDom = I.matterDomainOf(matter);
    var variantPick = function (pool) {
      return pool[Math.floor(I.hash(String(matter.id || '') + '|' +
        category + '|' + month) * pool.length) % pool.length];
    };
    var partialClosers = {
      fin: ['剩余的' + ctx.object + '卡在' + ctx.sticking + '，' + ctx.deadlineText +
          '不定，付款和指标那边先停摆。',
        '无争议的先付了，剩下的等' + ctx.sticking + '对清再拨，拖过' +
          ctx.deadlineText + '供应商就要上门催款。',
        ctx.object + '只办了一半，' + ctx.sticking + '没对清之前尾款拨不下去，' +
          ctx.opponent + '等着结论。'],
      pub: ['剩下的' + ctx.object + '卡在' + ctx.sticking + '，' + ctx.deadlineText +
          '不闭环，群众那边还要来问进展。',
        '程序走完了，' + ctx.sticking + '还没落地，' + ctx.opponent +
          '报的台账和群众感受对不上。',
        ctx.object + '只办了一半，' + ctx.sticking + '不定清，' +
          ctx.deadlineText + '考核通报就要点名。'],
      org: ['剩下的' + ctx.object + '卡在' + ctx.sticking + '，岗位空着、' +
          ctx.opponent + '那边人心不稳。',
        '程序材料齐了，' + ctx.sticking + '还没定，' + ctx.deadlineText +
          '不定，考察对象就要来问结果。',
        ctx.object + '只走了一半，' + ctx.sticking + '不定清，后面批次全堵住。'],
      housing: ['剩下的' + ctx.object + '卡在' + ctx.sticking + '，' + ctx.deadlineText +
          '不定，业主那边又要聚集反映。',
        '无争议的先交付了，剩下的等' + ctx.sticking + '定清，' +
          ctx.opponent + '的尾款还扣着。',
        ctx.object + '只办了一半，' + ctx.sticking + '没解决，验收单签不下去。'],
      mca: ['剩下的' + ctx.object + '卡在' + ctx.sticking + '，名单不定，' +
          '排队等救助的家庭天天来问。',
        '无争议的先落实了，剩下的等' + ctx.sticking + '复核完，' +
          ctx.deadlineText + '要公示。',
        ctx.object + '只办了一半，' + ctx.sticking + '不定清，错保漏保的举报还会来。']
    };
    var genericPartialClosers = [
      '剩余的' + ctx.object + '卡在' + ctx.sticking + '，' + ctx.deadlineText +
        '要定案，' + ctx.opponent + '等着结论推进。',
      ctx.sticking + '还没解决，' + ctx.object + '剩下的部分' + ctx.deadlineText +
        '不定，后面排队的事项全堵住。',
      '已办部分先行销账，未办的' + ctx.object + '列了清单，卡点还是' +
        ctx.sticking + '，等你定口径。',
      ctx.object + '办了一半停在' + ctx.sticking + '上，' + ctx.opponent +
        '说再拖就要把已办部分也拖黄。'];
    var detail, title;
    if (category === 'delivered') {
      title = matter.originalTitle || matter.title;
      detail = assignee + '已经办成：' + ctx.object + '的' + ctx.sticking + '已经定清，' +
        ctx.resource + '落实到责任人，' + ctx.opponent + '确认按新口径执行。事项结案，结果只进简报。';
    } else if (category === 'partial') {
      title = ctx.object + variantPick(['还没办结，剩余部分待定',
        '还没办结，卡点待定案', '还没办结，未办部分列了清单']);
      detail = assignee + '只办成无争议部分，' + ctx.sticking + '还没解决。' +
        variantPick(partialClosers[returnDom] || genericPartialClosers);
      matter.urgency = I.clamp(matter.urgency + 8, 0, 100);
    } else if (category === 'bad') {
      title = ctx.object + (action === 'return-resubmit' ? '退回后争议扩大，待重新定案' : '处置后争议扩大，待重新定案');
      detail = assignee + '处置失控：' + ctx.opponent + '把' + ctx.sticking +
        variantPick(['扩大成新争议，受影响方要求重新定案。',
          '捅成新争议，原来没表态的几方也找上门，要求重新定案。',
          '扩大成新争议，' + ctx.object + '的已办部分也被质疑，要重新定案。']);
      matter.urgency = I.clamp(matter.urgency + 16, 0, 100);
      matter.impact = I.clamp(matter.impact + 8, 0, 100);
      if (action === 'push-downward') {
        matter.weight = Math.max(matter.weight, 3); matter.major = true;
        matter.attentionCost = 1;
        if (matter.resources) matter.resources.attention = 1;
      }
    } else if (category === 'resubmit') {
      title = ctx.object + '依据补齐，待定案';
      detail = ctx.opponent + variantPick([
        '补齐了主要依据，' + ctx.sticking + '有了核查结果，剩余责任等你定。',
        '把缺的依据补上了，' + ctx.sticking + '的核查结果摆在桌上，等你定案。',
        '补报了材料，' + ctx.object + '的争议收窄到' + ctx.sticking + '，等你拍板。']);
      matter.urgency = I.clamp(matter.urgency - 4, 0, 100);
    } else if (category === 'deferred') {
      title = '暂缓后矛盾升级：' + ctx.object;
      detail = variantPick([
        '暂缓期间' + ctx.opponent + '没有停手，' + ctx.sticking + '影响到更多人。这次必须定案。',
        '暂缓这一个月，' + ctx.sticking + '不但没平息，反而串联了更多人，' +
          ctx.object + '这次必须定案。',
        ctx.opponent + '趁暂缓把' + ctx.sticking + '闹大了，' + ctx.object +
          '再不定，处置成本翻倍。']);
      matter.urgency = I.clamp(matter.urgency + 12, 0, 100);
    } else {
      title = matter.originalTitle || matter.title;
      detail = '第二次处置仍未办结，上级收走' + ctx.object + '督办并追究拖延责任；' +
        ctx.opponent + '改按上级口径执行，这件事不再回箱。';
    }
    if (matter.projectId) {
      var returnProject = I.project(core, matter.projectId);
      if (returnProject) {
        var projectDelta = category === 'delivered' ? { quality: 3, legitimacy: 2, support: 2, momentum: 3 } :
          category === 'partial' ? { quality: 1, support: -1, momentum: -2 } :
          category === 'bad' ? { quality: -2, legitimacy: -2, support: -3, risk: 1, momentum: -4 } :
          category === 'resubmit' ? { legitimacy: 2, momentum: 1 } :
          category === 'deferred' ? { quality: -1, support: -2, risk: 1, momentum: -4 } :
          { quality: -2, legitimacy: -2, support: -3, risk: 2, momentum: -6 };
        Object.keys(projectDelta).forEach(function (k) {
          returnProject[k] = I.clamp((returnProject[k] || 0) + projectDelta[k], 0, k === 'debt' || k === 'cost' ? 200 : 100);
        });
      }
    }
    var returnDecision = ['partial','bad','resubmit','deferred'].indexOf(category) >= 0
      ? MC.returnDecisionFor(matter, category) : null;
    if (matter.context && returnDecision) {
      matter.context.form = 'return-' + category + '-' + returnDecision;
      matter.context.returnDecision = returnDecision;
      matter.context.decisionObject = I.RETURN_DECISION_LABEL[returnDecision] +
        '：' + ctx.object;
    }
    /* 认亲引用：回访正文先引原事项短题（不整段引用全标题），
     * 玩家认得出这是自己那件事的后续；决策对象已轮换。 */
    if (returnDecision)
      detail = '上次交办的「' +
        I.shortMatterTitle(matter.originalTitle || matter.title, 16) + '」回报：' +
        ({ resource: '这次要定补不补资源。', acceptance: '这次要验收已办部分。',
           accountability: '这次要定责任。', personnel: '这次要定承办人。',
           rules: '这次要定规则。', direction: '这次要定方向。' }[returnDecision] || '') +
        detail;
    if (matter.seat && matter.seat.band === 'central') {
      title = MC.centralCleanText(title); detail = MC.centralCleanText(detail);
    }
    var lineReturn = matter.context && matter.context.returnInfo;
    /* 新情况尾巴按事件领域选（returnVocabFor）：座位条线与事件
     * 领域不一致时不缀座位线话术，判不出领域宁可不缀。 */
    var vocab = I.returnVocabFor(matter, category);
    if (vocab) detail += '新情况：' + vocab + '。';
    if (lineReturn && category !== 'delivered') detail += '核对：' + lineReturn + '。';
    var effects = category === 'delivered' ? { trust: 0.5, team: 0.6, rep: 0.4, risk: -0.6 } :
      category === 'partial' ? { trust: -0.15, team: -0.15, rep: -0.1, risk: 0.2 } :
      category === 'bad' ? { trust: -0.4, team: -0.4, rep: -0.4, risk: 0.7 } :
      category === 'resubmit' ? { trust: 0.5, team: -0.5, rep: 0, risk: -0.5 } :
      category === 'deferred' ? { trust: -1, team: 0, rep: -1, risk: 1 } :
      { trust: -2, team: -1, rep: -2, risk: 2 };
    if (MC.isMajorMatter(matter)) Object.keys(effects).forEach(function (k) {
      effects[k] = effects[k] * MC.MAJOR_EFFECT_FACTOR; });
    var perf = category === 'delivered' ? 84 : category === 'partial' ? 68 :
      category === 'bad' ? 52 : category === 'resubmit' ? 74 :
      category === 'deferred' ? 58 : 45;
    matter.handling = matter.handling || { action: action };
    matter.handling.outcome = outcome;
    /* 处置回报触发真实升级：部分办成/失控/暂缓的条线事项，
     * 下月以交叉/主官升级形态回到班子层面，而不是只回原题。 */
    if (MC.queueEscalation && ['partial','bad','deferred'].indexOf(category) >= 0)
      MC.queueEscalation(core, matter,
        category === 'bad' ? 'return-bad' : category === 'deferred' ? 'deferred' : 'return-partial',
        category === 'bad' ? assignee + '处置失控，' + ctx.object + '争议扩大成新问题' :
        category === 'deferred' ? '暂缓期间' + ctx.sticking + '升级，影响到更多人' :
        assignee + '只办成' + ctx.object + '无争议部分，' + ctx.sticking + '待定', 1);
    matter.handling.returnMonth = month;
    matter.handling.detail = detail;
    MC.applyLedger(core, { matterId: matter.id, source: 'disposition-return-' + action,
      reason: (matter.originalTitle || matter.title) + '处置结果：' + detail, effects: effects,
      perf: { score: perf, weight: 0.25, label: matter.title },
      riskEntry: category === 'bad' || category === 'escalated-close' ?
        ctx.object + '处置失控或上级收走督办' : null });
    matter.followUpPending = false;
    /* 恶化派生必办：交办失控/暂缓升级的回报件不再是普通回报——
     * 下月议程派生为必办（每月至多1件、排序最前、不能交办暂缓、
     * 不亲自定案不能进下月）。部分办成只记恶化分，不直接堵门。 */
    if (category === 'bad' || category === 'deferred') {
      matter.deterioration = (matter.deterioration || 0) + 1;
      /* 第一次失控/暂缓回报先给亲自定案机会；已有恶化分再失控，
       * 或大事失控，才派生必办堵门——必办是门槛事件不是月常。 */
      if (!matter.requiredDone &&
          (matter.deterioration >= 2 || (matter.impact || 0) >= 75)) {
        matter.requiredCandidate = true;
        matter.requiredReason = category === 'bad'
          ? '交办处置失控，争议已扩大' : '暂缓期间矛盾升级';
      }
    } else if (category === 'partial') {
      matter.deterioration = (matter.deterioration || 0) + 1;
    }
    if (category === 'delivered' || category === 'escalated-close') {
      matter.inboxSourceKind = 'closed-result';
      core.resultLog = core.resultLog || [];
      core.resultLog.push({ month: month, matterId: matter.id, seedId: matter.seedId,
        title: title, outcome: outcome,
        label: category === 'delivered' ? '处置办成并结案' : '上级收走督办并结案', detail: detail });
      if (matter.status !== 'closed') {
        var fromClosed = matter.status;
        matter.status = 'closed'; matter.updatedMonth = month;
        matter.history.push({ month: month, from: fromClosed, to: 'closed', reason: detail });
      }
    } else {
      if (!matter.originalTitle) { matter.originalTitle = matter.title; matter.originalBody = matter.body; }
      matter.returnCount = (matter.returnCount || 0) + 1;
      matter.returnHistory = matter.returnHistory || [];
      matter.returnHistory.push({ month: month, action: action, outcome: outcome, detail: detail });
      /* 决策类型（补资源/验收…）写进正文首句，不再缀进标题。 */
      matter.title = I.shortMatterTitle(title);
      matter.body = detail;
      matter.options = I.returnOptions(matter, category);
      matter.inboxSourceKind = 'disposition-return';
      matter.major = MC.isMajorMatter(matter);
      matter.attentionCost = 1;
      if (matter.resources) matter.resources.attention = matter.attentionCost;
      if (matter.status !== 'active') {
        var fromReturn = matter.status;
        matter.status = 'active'; matter.updatedMonth = month;
        matter.history.push({ month: month, from: fromReturn, to: 'active', reason: detail });
      }
    }
    matter.history.push({ month: month, from: matter.status, to: matter.status,
      reason: '处置结果：' + outcome });
    return { matter: matter, outcome: outcome, category: category, detail: detail };
  };

  /* 政绩量级校准（2026-12-20 调动+校准轮）：政绩按核验进度分期入账，
   * 不再只在 50/75 节点悬崖式发放——旧口径下一任 36 月进度常停在
   * 节点前，主官一任政绩近 0、跨线差十余倍，随机起点比打法更决定
   * 命运。各线三项目 impact 总量按层级归一（条线性格在事项与权力
   * 工具，不在政绩倍率；深度分档不等于政绩分档），层级越高总量
   * 越大、梯度单调，主席份额最高。分期核验仍是长期核验渠道，
   * 日常事项不直接给政绩，绩效/政绩口径不变。 */
  MC.ACHIEVEMENT_SCALE = {
    installmentRate: 0.58,
    lineImpactTotal: { county: 112, city: 175, province: 215, central: 260 },
    leadershipImpactTotal: { town: 74, street: 70, county: 100, city: 128,
      province: 160, central: 205 },
    /* 岗位含金量进政绩产出（2026-12-20 wang 裁定）：归一化只拉平
     * 同含金量下的跨线差，不再把核心岗的资源/位置优势一并抹掉。
     * 分级直接用 offers.signalOf 的重用/历练/平调/边缘：重用岗
     * 项目影响核验高一截，闲职/边缘低一截。重用履历不另加补缺
     * 评分硬分，只经在任期间更高的政绩产出自然传导。 */
    postValueFactor: { reuse: 1.14, train: 1.04, level: 0.94, edge: 0.72 }
  };
  MC.postValueSignal = function (profile) {
    if (!profile) return 'level';
    if (profile.idle) return 'edge';
    if (['reuse', 'train', 'level', 'edge'].indexOf(profile.signal) >= 0)
      return profile.signal;
    var DP = ST.cfg && ST.cfg.deptprofiles;
    var lineW = DP && DP.tierWeight ? DP.tierWeight(profile.line) : 0.45;
    var core = typeof profile.core === 'number' ? profile.core : lineW;
    var v = (lineW + core) / 2;
    /* 地方/中央班子主官与常委席本身就是核心岗；合成座位没有
     * offers 信号时不因 party-lead 无条线档位被误判为靠后岗。 */
    if (profile.standing || profile.topChief ||
        profile.scope === 'committee' || profile.scope === 'government')
      v = Math.max(v, 0.85);
    return v >= 0.70 ? 'reuse' : v >= 0.45 ? 'train' : 'level';
  };
  MC.postValueFactor = function (profile) {
    return MC.ACHIEVEMENT_SCALE.postValueFactor[MC.postValueSignal(profile)] || 1;
  };
  I.verifiedFactor = function verifiedFactor(p) {
    return I.clamp((0.55 + p.quality / 160) * (0.75 + p.support / 220) *
      (0.8 + p.legitimacy / 250) *
      Math.max(0.55, 1 - p.risk / 280 - p.debt / 420), 0.35, 1.15);
  }

  MC.advanceProjects = function (core, seed) {
    MC.ensureProjectMatters(core);
    var currentProfile = core.seatProfile || (core.seatProfileId && MC.seatProfileFor ? MC.seatProfileFor(core.seatProfileId) : null);
    if (currentProfile && MC.ensureLineProjects) MC.ensureLineProjects(core, currentProfile);
    core.projects.forEach(function (p) {
      /* 离任项目由继任者继续推进；本人只按折减责任份额接受节点/建成/烂尾核验，
       * 不再生成本座位节点事项，也不串当前简报。 */
      var exactSeat = !currentProfile || MC.projectMatchesProfile(p, currentProfile);
      var sameLine = exactSeat || !currentProfile || (p.line || 'mca') === currentProfile.line;
      var responsibilityFactor = exactSeat ? 1 : sameLine ? 0.55 : 0.2;
      /* 含金量按当前任职岗位入账：同线同层级调入核心岗后，既有
       * 项目实体不重建也能吃到资源优势；离任后继任核验沿用离任
       * 岗位的含金量，不被新岗位信号追溯改写。 */
      var postValueFactor = exactSeat && currentProfile ?
        MC.postValueFactor(currentProfile) :
        (typeof p.postValueFactor === 'number' ? p.postValueFactor : 1);
      if (exactSeat && currentProfile) {
        p.postValueFactor = postValueFactor;
        p.postValueSignal = MC.postValueSignal(currentProfile);
      }
      /* 政府主官的 gov 综合线项目与班子项目同一份工作：有效
       * 责任份额与班子项目同档（0.55），不按部门正职 0.7
       * 双份认定，也不再清零——清零使县长/总理批的政府项目
       * 永远不入账，一任政绩系统性垫底。 */
      if (currentProfile && currentProfile.line === 'gov' &&
          currentProfile.scope === 'government' && p.line === 'gov' &&
          !p.leadership)
        responsibilityFactor = Math.min(responsibilityFactor,
          0.55 / (p.responsibility || 0.7));
      var successorSpeed = exactSeat ? 1 : sameLine ? 0.75 : 0.42;
      var beforeProgress = p.progress, beforeStatus = p.status;
      if (p.status === 'operating') {
        if (core.month % 12 === 0) {
          /* 运营影响随年限衰减：建成后前十年核验，之后不再永久发政绩。 */
          var operatingYears = Math.max(1, Math.ceil((core.month - (p.completedMonth || core.month)) / 12));
          var decay = Math.max(0, 1 - (operatingYears - 1) / 10);
          var yearly = Math.round(p.impact * 0.035 * (p.quality / 70) * p.responsibility * responsibilityFactor * postValueFactor * decay * 100) / 100;
          if (yearly) {
            MC.applyLedger(core, { matterId: p.projectMatterId, source: 'project-operating',
              reason: p.name + '运营影响年度核验',
              achievement: { amount: yearly, kind: 'project-operating', projectId: p.id,
                account: p.achievementAccount || (p.leadership || String(p.id).indexOf('leadership-') === 0 ? 'leadership' : 'line') } });
            p.achievementCredited += yearly;
          }
        }
        if (exactSeat) MC.projectNodeCheck(core, p, beforeProgress, beforeStatus);
        return;
      }
      if (p.status !== 'active') { MC.syncProjectMatter(core, p.id); return; }
      p.months += 1;
      var noise = I.hash(seed + ':' + p.id + ':' + core.month) - 0.5;
      var capacity = 0.55 + core.ledgers.team / 160 + p.political / 220;
      var drag = 1 - p.risk / 260 - Math.max(0, p.debt - 35) / 260;
      p.momentum = I.clamp((p.momentum == null ? 50 : p.momentum) + (50 - (p.momentum == null ? 50 : p.momentum)) * 0.08, 0, 100);
      p.progress = I.clamp(p.progress + 1.28 * capacity * Math.max(0.2, drag) * (0.42 + p.momentum / 105) * successorSpeed + noise * 1.2, 0, 100);
      p.quality = I.clamp(p.quality + (core.ledgers.team - 55) / 220 + (core.ledgers.trust - 50) / 120 - Math.max(0, p.risk - 35) / 70 + noise, 0, 100);
      p.legitimacy = I.clamp(p.legitimacy + (core.ledgers.trust - 50) / 220 - Math.max(0, core.ledgers.risk - 55) / 160, 0, 100);
      p.political = I.clamp(p.political + (core.ledgers.trust - 50) / 160, 0, 100);
      p.cost += 0.7 + p.progress / 90;
      p.debt = I.clamp(p.debt + Math.max(0, p.cost - p.progress * 0.85) / 110, 0, 200);
      p.support = I.clamp(p.support + (p.quality - 55) / 80 - Math.max(0, p.risk - 40) / 60, 0, 100);
      /* 项目不是自动推进：口碑/信任崩底或风险账爆表会反噬支持、政治条件与项目风险。 */
      if (core.ledgers.rep < 25) p.support = I.clamp(p.support - 0.8, 0, 100);
      if (core.ledgers.trust < 25) p.political = I.clamp(p.political - 0.8, 0, 100);
      if (core.ledgers.risk > 75) p.risk = I.clamp(p.risk + 0.8, 0, 100);
      if (p.line === 'fin') {
        p.debt = I.clamp(p.debt + Math.max(0, p.cost - p.progress) / 180, 0, 200);
        p.legitimacy = I.clamp(p.legitimacy + (core.ledgers.risk > 55 ? -0.5 : 0.2), 0, 100);
      } else if (p.line === 'justice') {
        p.legitimacy = I.clamp(p.legitimacy + (p.quality - 58) / 90 - Math.max(0, p.risk - 40) / 80, 0, 100);
        p.support = I.clamp(p.support + (p.legitimacy - 60) / 120, 0, 100);
      } else if (p.line === 'mca') {
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 110, 0, 100);
        p.demand = I.clamp(p.demand + 0.15, 0, 100);
      } else if (p.line === 'org') {
        p.legitimacy = I.clamp(p.legitimacy + (core.ledgers.trust - 52) / 100 - Math.max(0, core.ledgers.risk - 45) / 90, 0, 100);
        p.political = I.clamp(p.political + (core.ledgers.team - 52) / 120, 0, 100);
      } else if (p.line === 'prop') {
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 90 - Math.max(0, core.ledgers.risk - 50) / 80, 0, 100);
        p.demand = I.clamp(p.demand + 0.2, 0, 100);
      } else if (p.line === 'polaff') {
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 100, 0, 100);
        p.risk = I.clamp(p.risk + Math.max(0, core.ledgers.risk - 55) / 120, 0, 100);
      } else if (p.line === 'superv') {
        p.legitimacy = I.clamp(p.legitimacy + (p.quality - 58) / 90 - Math.max(0, core.ledgers.risk - 60) / 100, 0, 100);
        p.political = I.clamp(p.political + (core.ledgers.trust - 52) / 110, 0, 100);
      } else if (p.line === 'health') {
        p.risk = I.clamp(p.risk - Math.max(0, p.quality - 55) / 60, 0, 100);
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 95, 0, 100);
        p.demand = I.clamp(p.demand + 0.2, 0, 100);
        p.risk = I.clamp(p.risk + Math.max(0, core.ledgers.risk - 60) / 110, 0, 100);
      } else if (p.line === 'hrss') {
        p.risk = I.clamp(p.risk - Math.max(0, p.quality - 55) / 60, 0, 100);
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 100, 0, 100);
        p.legitimacy = I.clamp(p.legitimacy + (p.quality - 58) / 95, 0, 100);
      } else if (p.line === 'pub') {
        p.risk = I.clamp(p.risk - Math.max(0, p.quality - 55) / 60, 0, 100);
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 90, 0, 100);
        p.legitimacy = I.clamp(p.legitimacy + (p.quality - 58) / 90 - Math.max(0, core.ledgers.risk - 55) / 110, 0, 100);
      } else if (p.line === 'culture') {
        p.risk = I.clamp(p.risk - Math.max(0, p.quality - 55) / 60, 0, 100);
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 95, 0, 100);
        p.demand = I.clamp(p.demand + 0.15, 0, 100);
      } else if (p.line === 'power') {
        p.risk = I.clamp(p.risk - Math.max(0, p.quality - 55) / 55, 0, 100);
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 95, 0, 100);
        p.demand = I.clamp(p.demand + 0.2, 0, 100);
      } else if (p.line === 'data') {
        p.risk = I.clamp(p.risk - Math.max(0, p.quality - 55) / 55, 0, 100);
        p.legitimacy = I.clamp(p.legitimacy + (p.quality - 58) / 90 - Math.max(0, core.ledgers.risk - 55) / 110, 0, 100);
      } else if (p.line === 'natres') {
        p.risk = I.clamp(p.risk - Math.max(0, p.quality - 55) / 55, 0, 100);
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 100, 0, 100);
        p.demand = I.clamp(p.demand + 0.15, 0, 100);
      } else if (p.line === 'mee') {
        p.risk = I.clamp(p.risk - Math.max(0, p.quality - 55) / 55, 0, 100);
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 90, 0, 100);
        p.demand = I.clamp(p.demand + 0.2, 0, 100);
      } else if (p.line === 'npc') {
        p.legitimacy = I.clamp(p.legitimacy + (p.quality - 58) / 95 - Math.max(0, core.ledgers.risk - 50) / 100, 0, 100);
        p.support = I.clamp(p.support + (core.ledgers.rep - 52) / 110, 0, 100);
        p.demand = I.clamp(p.demand + 0.25, 0, 100);
      }
      /* 分期核验：每季度按新增核验进度入账，质量/支持/合法性/风险
       * 决定核验系数；节点只留痕与触发节点事项，不再悬崖式发政绩。
       * 质量未达标（<60）的进度暂缓认定：verifiedProgress 不推进，
       * 质量补上来后按累计进度补认——抢进度压质量的打法不能
       * 先把政绩落袋、烂尾时只追回一部分（绩效≠政绩）。 */
      if (p.verifiedProgress == null) p.verifiedProgress = beforeProgress;
      if (sameLine && core.month % 3 === 0 && p.progress > p.verifiedProgress &&
          p.quality >= 60 && p.risk < 82 && p.debt < 95) {
        var delta = p.progress - p.verifiedProgress;
        var installment = Math.round(p.impact * (delta / 100) * p.responsibility *
          responsibilityFactor * postValueFactor *
          MC.ACHIEVEMENT_SCALE.installmentRate *
          I.verifiedFactor(p) * 100) / 100;
        if (installment > 0) {
          MC.applyLedger(core, { matterId: p.projectMatterId,
            source: 'project-verified-installment',
            reason: p.name + '核验进度' + Math.round(p.verifiedProgress) + '%→' +
              Math.round(p.progress) + '%，质量' + Math.round(p.quality) +
              '、支持' + Math.round(p.support) + '，责任份额' +
              Math.round(p.responsibility * 100) + '%分期认定',
            achievement: { amount: installment, kind: 'long-term-verified',
              projectId: p.id,
              account: p.achievementAccount || (p.leadership || String(p.id).indexOf('leadership-') === 0 ? 'leadership' : 'line') } });
          p.achievementCredited = (p.achievementCredited || 0) + installment;
        }
        p.verifiedProgress = p.progress;
      }
      p.verifiedMilestones = p.verifiedMilestones || [];
      (String(p.id).indexOf('leadership-') === 0 ? [35, 50, 65, 80] : [50, 75]).forEach(function (mark) {
        if (sameLine && p.progress >= mark && p.verifiedMilestones.indexOf(mark) < 0 &&
            p.quality >= 57 && p.legitimacy >= 54 && p.support >= 47 && p.risk < 62) {
          p.verifiedMilestones.push(mark);
        }
      });
      if (p.risk >= 82 || p.debt >= 95) {
        p.status = 'failed';
        /* 烂尾追回量级（残留清理）：激进打法项目全烂尾一任 -49，
         * 等于一任清零还倒欠两任，惩罚压过选择本身。追回已认定
         * 分期 + 责任罚则封顶在项目影响的约三成：激进仍明显亏
         * （稳健一任约 +22，激进约 -12~-18），但不一任清零。 */
        var penalty = Math.min(p.impact * 0.30 * p.responsibility * responsibilityFactor * postValueFactor,
          p.impact * 0.22 * MC.ACHIEVEMENT_SCALE.installmentRate * p.responsibility * responsibilityFactor * postValueFactor +
            Math.max(0, p.debt - 15) / 14 * responsibilityFactor -
            p.progress / 30 + Math.max(0, 45 - p.quality) / 20);
        var loss = Math.round(Math.max(0, penalty) * 10) / 10 +
            Math.max(0, p.achievementCredited || 0);
        MC.applyLedger(core, { matterId: p.projectMatterId, source: 'project-failed',
          reason: p.name + '项目烂尾清算', effects: { rep: -8, trust: -6, risk: 4 },
          achievement: { amount: -loss, kind: 'project-failed-clawback', projectId: p.id,
            account: p.achievementAccount || (p.leadership || String(p.id).indexOf('leadership-') === 0 ? 'leadership' : 'line') },
          riskEntry: p.name + '烂尾清算' });
      } else if (p.progress >= 100) {
        p.status = 'operating'; p.completedMonth = core.month;
        var gain = Math.max(0, Math.round((p.impact * MC.ACHIEVEMENT_SCALE.installmentRate *
          I.verifiedFactor(p) * p.responsibility * responsibilityFactor * postValueFactor -
          p.debt * 0.05 * responsibilityFactor) * 10) / 10 -
          Math.max(0, p.achievementCredited || 0));
        MC.applyLedger(core, { matterId: p.projectMatterId, source: 'project-completed',
          reason: p.name + '建成运营并核验影响',
          achievement: { amount: gain, kind: 'project-completed', projectId: p.id,
            account: p.achievementAccount || (p.leadership || String(p.id).indexOf('leadership-') === 0 ? 'leadership' : 'line') } });
        p.achievementCredited = (p.achievementCredited || 0) + gain;

      }
      if (exactSeat) MC.projectNodeCheck(core, p, beforeProgress, beforeStatus);
    });
  };

  I.MCA_MATTERS = [
    { id: 'care-night', title: '养老院夜班只有一人', body: '县里三家养老机构夜班长期单人值守，家属已两次投诉。补人要花钱，处罚可能让机构缩减床位；继续拖延，事故责任会直接落到局里。', weight: 2, options: [
      { label: '县级补贴补齐夜班并公开排班', strategy: 'robust', effects: { perf: 88, trust: 2, team: 1, rep: 4, risk: -2, project: { id: 'mca-care', quality: 8, support: 6, cost: 8, debt: 3 } } },
      { label: '限期整改并处罚机构', strategy: 'aggressive', effects: { perf: 82, trust: 3, team: -3, rep: 2, risk: 1, project: { id: 'mca-care', progress: 5, quality: 3, support: -4 } } },
      { label: '协调机构先内部调班', strategy: 'harmonious', effects: { perf: 68, trust: 0, team: 3, rep: 0, risk: 3, project: { id: 'mca-care', progress: 2, quality: -2 } } },
      { label: '等下月专项检查再处理', strategy: 'delay', effects: { perf: 42, trust: -3, team: 0, rep: -4, risk: 6, riskEntry: '养老机构夜班隐患拖延', project: { id: 'mca-care', quality: -6, risk: 8 } } }
    ] },
    { id: 'relief-list', title: '补贴名单与资格对不上', body: '残疾人补贴名单中仍有已注销资格人员，新申请家庭却在排队。停错、补漏和公开口径必须同时处理，否则财政、群众和审计三边都会追问。', weight: 2, options: [
      { label: '逐户复核，停错补漏同步公开', strategy: 'robust', effects: { perf: 90, trust: 3, team: -1, rep: 5, risk: -3, project: { id: 'mca-relief', quality: 9, legitimacy: 7, support: 5, cost: 5 } } },
      { label: '先批量停发再申诉恢复', strategy: 'aggressive', effects: { perf: 76, trust: 2, team: 1, rep: -6, risk: 4, project: { id: 'mca-relief', progress: 8, support: -9, risk: 5 } } },
      { label: '乡镇街道先自查自纠', strategy: 'harmonious', effects: { perf: 70, trust: 0, team: 4, rep: 1, risk: 1, project: { id: 'mca-relief', progress: 3, quality: 2 } } },
      { label: '维持名单等审计口径', strategy: 'delay', effects: { perf: 45, trust: -4, team: 0, rep: -3, risk: 7, riskEntry: '救助错发持续', project: { id: 'mca-relief', legitimacy: -7, risk: 8 } } }
    ] },
    { id: 'community-rule', title: '十七个社区议事规则各行其是', body: '十七个社区推进停车收费和公共收益议事，三个街道口径互相矛盾并引发集体投诉。普通个案本应由街道处理，如今需要县级统一规则。', weight: 2, options: [
      { label: '出台县级示范规则并培训街道', strategy: 'robust', effects: { perf: 86, trust: 2, team: 2, rep: 4, risk: -2, project: { id: 'mca-community', quality: 8, legitimacy: 9, support: 5, cost: 4 } } },
      { label: '统一核定各社区收费方案', strategy: 'aggressive', effects: { perf: 72, trust: 1, team: -2, rep: -5, risk: 5, project: { id: 'mca-community', progress: 7, legitimacy: -8, support: -7 } } },
      { label: '选三个社区试点', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 3, rep: 2, risk: 0, project: { id: 'mca-community', progress: 4, quality: 5, support: 3 } } },
      { label: '只发指导意见', strategy: 'delay', effects: { perf: 52, trust: -2, team: 1, rep: -2, risk: 4, project: { id: 'mca-community', progress: 1, legitimacy: -3 } } }
    ] },
    { id: 'funding', title: '财政压减民政专项资金', body: '县财政要求压减民政专项资金。救助、养老和社区项目都不能停摆，保哪一项、砍哪一项，会改变后续几年的项目走向。', weight: 3, options: [
      { label: '保救助和养老，砍低效购买服务', strategy: 'robust', effects: { perf: 84, trust: 4, team: -2, rep: 2, risk: -2, project: { id: 'mca-care', debt: -5, quality: 3 } } },
      { label: '举债保全部项目进度', strategy: 'aggressive', effects: { perf: 80, trust: 2, team: 2, rep: 3, risk: 8, riskEntry: '专项资金举债推进', project: { id: 'mca-care', progress: 9, debt: 18, risk: 7 } } },
      { label: '各项目等比例压减', strategy: 'harmonious', effects: { perf: 66, trust: 0, team: 3, rep: -1, risk: 2, project: { id: 'mca-relief', progress: -2, quality: -3 } } },
      { label: '先拖欠机构补贴', strategy: 'delay', effects: { perf: 40, trust: -5, team: -3, rep: -6, risk: 9, riskEntry: '机构补贴拖欠', project: { id: 'mca-care', support: -9, risk: 9 } } }
    ] }
    ,{ id: 'funeral-fee', title: '殡葬减免仍被打包收费', body: '殡葬服务机构把本应减免的项目重新打包收费，群众投诉集中。查处会影响机构经营，不查则惠民政策落空。', weight: 2, options: [
      { label: '逐项退费并公开价目', strategy: 'robust', effects: { perf: 87, trust: 2, team: 0, rep: 5, risk: -2, project: { id: 'mca-community', legitimacy: 5, support: 4, cost: 3 } } },
      { label: '停业整顿涉事机构', strategy: 'aggressive', effects: { perf: 78, trust: 3, team: -2, rep: 1, risk: 2, project: { id: 'mca-community', progress: 4, support: -3 } } },
      { label: '约谈机构限期自查', strategy: 'harmonious', effects: { perf: 69, trust: 0, team: 3, rep: 0, risk: 2, project: { id: 'mca-community', quality: 1 } } },
      { label: '等价格部门统一检查', strategy: 'delay', effects: { perf: 44, trust: -3, team: 0, rep: -5, risk: 6, riskEntry: '殡葬违规收费拖延', project: { id: 'mca-community', legitimacy: -5, risk: 6 } } }
    ] },
    { id: 'veteran-post', title: '一个安置岗位九人符合条件', body: '退役军人安置只有一个合适岗位，九人均符合条件。规则、年限和家庭困难如何排序，会决定后续信访和班子压力。', weight: 2, options: [
      { label: '公开评分并为其余人对接岗位', strategy: 'robust', effects: { perf: 86, trust: 2, team: -1, rep: 4, risk: -2, project: { id: 'mca-relief', legitimacy: 6, support: 4, cost: 3 } } },
      { label: '优先安置最困难一人', strategy: 'aggressive', effects: { perf: 74, trust: 1, team: -1, rep: -2, risk: 3, project: { id: 'mca-relief', progress: 3, legitimacy: -4 } } },
      { label: '协调多家单位共同分担', strategy: 'harmonious', effects: { perf: 79, trust: 1, team: 4, rep: 2, risk: 0, project: { id: 'mca-relief', quality: 3, support: 3 } } },
      { label: '暂缓安置等下一批岗位', strategy: 'delay', effects: { perf: 43, trust: -4, team: -1, rep: -5, risk: 6, riskEntry: '退役军人安置积压', project: { id: 'mca-relief', support: -6, risk: 6 } } }
    ] },
    { id: 'shelter-rain', title: '暴雨避险床位不足', body: '暴雨预警升级，现有避险点床位不足，学校和社区活动中心可以临时开放，但物资、值守和责任边界需要局里拍板。', weight: 3, options: [
      { label: '提前开放并配齐物资值守', strategy: 'robust', effects: { perf: 91, trust: 3, team: 1, rep: 6, risk: -3, project: { id: 'mca-community', quality: 6, support: 7, cost: 6 } } },
      { label: '强制征用场所先安置', strategy: 'aggressive', effects: { perf: 80, trust: 2, team: -3, rep: 2, risk: 4, project: { id: 'mca-community', progress: 6, legitimacy: -5 } } },
      { label: '街道社区分片互助', strategy: 'harmonious', effects: { perf: 76, trust: 1, team: 4, rep: 3, risk: 1, project: { id: 'mca-community', quality: 3, support: 4 } } },
      { label: '等雨势明确再启动', strategy: 'delay', effects: { perf: 38, trust: -5, team: -2, rep: -7, risk: 9, riskEntry: '避险准备拖延', project: { id: 'mca-community', support: -8, risk: 9 } } }
    ] },
    { id: 'adoption-backlog', title: '三十七户收养登记积压', body: '三十七户收养登记因材料口径不一致积压，个案已由基层初审，现需要县级统一标准并承担复核责任。', weight: 2, options: [
      { label: '统一口径并逐户复核', strategy: 'robust', effects: { perf: 85, trust: 2, team: 0, rep: 4, risk: -2, project: { id: 'mca-relief', quality: 5, legitimacy: 6 } } },
      { label: '先办材料齐全户', strategy: 'aggressive', effects: { perf: 75, trust: 2, team: 1, rep: -2, risk: 2, project: { id: 'mca-relief', progress: 5, support: -3 } } },
      { label: '联合司法和街道逐户补件', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 4, rep: 2, risk: 0, project: { id: 'mca-relief', quality: 3, support: 3 } } },
      { label: '继续等上级细则', strategy: 'delay', effects: { perf: 45, trust: -3, team: 0, rep: -4, risk: 5, riskEntry: '收养登记长期积压', project: { id: 'mca-relief', legitimacy: -4, risk: 5 } } }
    ] }

  ];
  MC.mcaMatters = I.MCA_MATTERS;
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
