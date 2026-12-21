/* 新事务核心：统一 Matter 状态机、五本账、绩效/政绩分离、长项目状态。
 * Android 单端新核心，不兼容旧存档；旧模板只作内容种子，不再决定结算骨架。
 * 结算边界：新核心所有指标变化只经 MC.applyLedger 的 sourced ledger 入口，
 * 不调用旧 ST.svc.apply / ST.svc.perf / ST.cfg.settle 的档位发奖；第5步起 gen 月度供给/实例/结算入口全部切到本核心，旧供给仅作未引用兼容壳。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = {};
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967296;
  }
  MC.hash = hash;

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
      schema: 3, month: 0, attention: 3, agenda: null, matterSeq: 0, consequenceSeq: 0, consequences: [],
      ledgerSeq: 0, ledgerEntries: [],
      ledgers: MC.newLedgers(), routineLog: [], resultLog: [], seatProfileId: null, supplyProfileId: null,
      repetition: { seed: {}, conflict: {}, skeleton: {} }, supplyLog: [], handlingLog: [],
      careerUsed: { seed: {}, kind: {}, topic: {}, optionGroup: {}, form: {} },
      entityUsed: null,
      escalationQueue: [], escalationSeq: 0,
      grassrootsCadres: null, grassrootsHistory: [],
      handoverRecords: [], handoverSeq: 0, seatTenure: null,
      nonLineLastMonth: 0, nonLineLog: [], redlineLog: [], temptationAccepted: 0,
      pendingDisciplineFacts: [],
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
          choice: m.choice ? { label: m.choice, month: m.month || core.month } : null
        });
        entity.history.push({ month: m.month || core.month, from: null, to: 'closed', reason: 'schema2历史记录迁入' });
      });
    }
    if (core.schema !== 3) return MC.init(s);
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
    core.temptationAccepted = core.temptationAccepted || 0;
    core.pendingDisciplineFacts = core.pendingDisciplineFacts || [];
    core.handlingLog = core.handlingLog || [];
    core.archive = core.archive || { matters: 0, matterStatuses: {}, supplyHistory: [], ledgerEntries: 0,
      ledgerBySource: {}, achievementByKind: {}, riskEntries: 0,
      consequencesFired: 0, routineLog: 0, supplyLog: 0 };
    core.archive.matterStatuses = core.archive.matterStatuses || {};
    core.archive.supplyHistory = core.archive.supplyHistory || [];
    core.archive.ledgerBySource = core.archive.ledgerBySource || {};
    core.archive.achievementByKind = core.archive.achievementByKind || {};
    core.consequenceSeq = core.consequenceSeq || core.consequences.length;
    return core;
  };
  function project(core, id) {
    return core.projects.filter(function (p) { return p.id === id; })[0];
  }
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
      L[k] = clamp(cur + delta, 0, 100);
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
  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  /* 中央尺度（wang 2026-12-20 截图裁定）：中央事项决策对象白名单
   * ——定方向/定规则/定人事布局/定排序/改革授权/风险底线。
   * 地方形态（议程排队、单省先行试点公示节点、具体项目排期、
   * 排队口子/分两批兑现式通用尾巴）中央禁入：池子、生成、交叉、
   * 非条线所有供给路径在创建层过闸，命中即清洗并记账。改革授权
   * 语境的试点（授权边界/核验扩围）是中央决策，不在禁入之列。 */
  MC.CENTRAL_DECISION_WHITELIST = ['定方向', '定规则', '定人事布局',
    '定排序', '改革授权', '风险底线'];
  var CENTRAL_LOCAL_FORM = /议程谁先谁后|议程排序|先行试点|试点并公示节点|不留排队口子|分两批兑现|等条件成熟再启动|先维持现状|项目排期|排队公示/;
  MC.centralLocalFormHits = function (text) {
    var hits = [], re = new RegExp(CENTRAL_LOCAL_FORM.source, 'g'), m;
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
  function centralScaleGate(spec) {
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
        .replace(/排队公示/g, '公开排序');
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
  MC.centralScaleGate = centralScaleGate;
  MC.centralCleanText = function (text) {
    var spec = centralScaleGate({ seat: { band: 'central' }, title: text,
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
  var OBJECT_ACTION_CN = { grab: '抢盘子', claim: '揽活', complain: '告状',
    leak: '放风', credit: '抢功', shield: '护短', dodge: '推责',
    procedure: '卡程序', shirk: '撂挑子', alliance: '串联' };
  function cleanObjectText(text) {
    var out = String(text == null ? '' : text);
    Object.keys(OBJECT_ACTION_CN).forEach(function (k) {
      out = out.replace(new RegExp(k + '(?=[:：]|$)', 'g'), OBJECT_ACTION_CN[k]);
    });
    /* form 后缀后常跟座位透镜括号（…:appeal（区县与市直部门·…）），
     * 旧正则只认冒号/结尾，英文 form 就漏进回访标题与选项。 */
    out = out.replace(/[:：](appeal|audit|supervision|capacity|standard|oldaccount|order|account|accept|auth|people|resource|direction|rules|personnel|accountability|acceptance|chairman|premier)(?=[:：（]|$)/g, '');
    /* 座位/范围后缀（市·人力资源科员）（区县与市直部门·核实清单后报送）
     * 是内部定位字段，不进玩家可见标题/对象名。 */
    out = out.replace(/（[^）]*·[^）]*）/g, '');
    return out.replace(/[:：]+$/, '').trim();
  }
  MC.cleanObjectText = cleanObjectText;
  /* 标题呈现（真机截图 2026-12-21）：去座位/决策后缀并限长。
   * 超长时先剥括号补充、去掉尾巴里复述的标题头，再按冒号结构
   * 压缩尾巴，不硬切残字；简报保留「运行简报」可辨后缀。 */
  function shortMatterTitle(title, max) {
    max = max || 26;
    var out = cleanObjectText(title)
      .replace(/（定[^）]{1,6}）$/, '').replace(/（验收）$/, '').trim();
    if (/运行简报$/.test(out))
      return out.length > max ? out.replace(/运行简报$/, '').slice(0, max - 5) + '…运行简报' : out;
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
      if (head.length >= (max <= 18 ? 6 : 8) && head.length <= max)
        return head;
      if (head.length + 4 <= max)
        return head + '：' + tail.slice(0, max - head.length - 2) + '…';
      return head.slice(0, max - 1) + '…';
    }
    var cut = out.slice(0, max);
    var comma = Math.max(cut.lastIndexOf('，'), cut.lastIndexOf('、'));
    return (comma >= 14 ? cut.slice(0, comma) : cut.slice(0, max - 1) + '…');
  }
  MC.shortMatterTitle = shortMatterTitle;
  /* 选项呈现：短句动作+代价。超长只从尾部按分句丢弃拼接尾巴
   * （座位/范围/复述句），不硬切词；首句动作与紧跟的代价保留。 */
  function shortOptionLabel(label, max) {
    max = max || 38;
    var out = cleanObjectText(label)
      .replace(/（[^）]*(核实报送|定方向|定盘子|定排序|定分管|拟口径)）$/, '')
      .trim();
    while (out.length > max) {
      var comma = out.lastIndexOf('，');
      if (comma < 14) break;
      out = out.slice(0, comma);
    }
    return out;
  }
  MC.shortOptionLabel = shortOptionLabel;
  /* 对象名缩短：剥括号补充，长名取「与/和」前一段，不硬切残字。 */
  function shortNounText(x, max) {
    x = cleanObjectText(x).replace(/（[^）]*）/g, '').trim();
    max = max || 12;
    if (x.length > max) {
      var head = x.split(/[与和]/)[0];
      x = head.length >= 4 ? head : x.slice(0, max);
    }
    return x.replace(/[的与和及尚未已]+$/, '');
  }
  MC.shortNounText = shortNounText;
  /* 正文系统腔清理：「期限本月内。」是系统字段直译，换成自然
   * 说法并按标题轮换，不让每件正文都同一句尾巴。 */
  function cleanBodyText(body, seedText) {
    var variants = ['本月内要定。', '拖过本月，事情只会更难办。',
      '本月不定，下月更被动。', '月底前要给个说法。'];
    var v = variants[Math.floor(hash(String(seedText || body || '')) * variants.length)];
    return String(body || '')
      .replace(/期限本月内定。/g, v)
      .replace(/，期限本月内。/g, '。' + v)
      .replace(/。期限本月内。/g, '。' + v)
      .replace(/期限本月内，办不好[^。]*直接扣分。/g, v)
      .replace(/期限本月内，/g, '本月内，')
      .replace(/期限本月内。/g, v)
      .replace(/期限本月底前。/g, '本月底前要定。');
  }
  MC.cleanBodyText = cleanBodyText;
  MC.createMatter = function (core, spec) {
    spec = centralScaleGate(spec || {});
    core.matterSeq = (core.matterSeq || 0) + 1;
    var month = Math.max(1, core.month || 1);
    /* 未命名事项硬闸（审计5）：标题缺失/占位名不许进收件箱，
     * 按决策对象派生具体标题；context.object/decisionObject
     * 同步清洗英文 action/form 泄漏。 */
    if (spec.context) {
      if (spec.context.object) spec.context.object = cleanObjectText(spec.context.object);
      if (spec.context.decisionObject)
        spec.context.decisionObject = cleanObjectText(spec.context.decisionObject);
    }
    var matterTitle = shortMatterTitle(spec.title || '');
    if (!matterTitle || matterTitle === '未命名事项') {
      var derivedObject = spec.context && cleanObjectText(spec.context.object || '');
      matterTitle = derivedObject ? shortMatterTitle(derivedObject + '待定') : '本月待办事项';
    }
    (spec.options || []).forEach(function (o) {
      if (o && o.label) o.label = shortOptionLabel(o.label);
    });
    var matter = {
      id: spec.id || ('matter-' + core.matterSeq),
      seedId: spec.seedId || spec.id || ('seed-' + core.matterSeq),
      title: matterTitle, body: cleanBodyText(spec.body || '', matterTitle),
      source: spec.source || 'seed', kind: spec.kind || 'matter',
      seat: clone(spec.seat || { line: 'mca', band: 'county', kind: 'chief', scope: 'department' }),
      actors: clone(spec.actors || []),
      resources: clone(spec.resources || { attention: 1 }),
      deadlineMonth: spec.deadlineMonth || (month + 2),
      urgency: spec.urgency == null ? 50 : spec.urgency,
      impact: spec.impact == null ? 50 : spec.impact,
      weight: spec.weight || 1,
      status: spec.status || 'inbox',
      createdMonth: spec.createdMonth || month,
      updatedMonth: month,
      history: [{ month: month, from: null, to: spec.status || 'inbox', reason: spec.reason || '事项创建' }],
      choice: clone(spec.choice || null),
      consequences: [],
      options: clone(spec.options || []),
      authorization: clone(spec.authorization || null),
      projectId: spec.projectId || null, projectMatterId: spec.projectMatterId || null,
      seatProfileId: spec.seatProfileId || null, seatProfile: clone(spec.seatProfile || null), seedLine: spec.seedLine || null,
      topic: spec.topic || null, conflict: spec.conflict || null,
      disposition: spec.disposition || null, adapter: clone(spec.adapter || null),
      context: clone(spec.context || null),
      interrupt: !!spec.interrupt, routine: clone(spec.routine || null),
      conflictKey: spec.conflictKey || null, skeletonKey: spec.skeletonKey || null,
      scopeFactor: spec.scopeFactor == null ? 1 : spec.scopeFactor,
      attentionCost: spec.attentionCost == null ? ((spec.resources && spec.resources.attention) || 0) : spec.attentionCost,
      inboxMonth: spec.inboxMonth || null, inboxSourceKind: spec.inboxSourceKind || null,
      handledMonth: spec.handledMonth || null, handling: clone(spec.handling || null),
      deferrals: spec.deferrals || 0, returnCount: spec.returnCount || 0,
      followUpCount: spec.followUpCount || 0, followUpPending: !!spec.followUpPending,
      originalTitle: spec.originalTitle || null, originalBody: spec.originalBody || null,
      returnHistory: clone(spec.returnHistory || []), team: clone(spec.team || null),
      meeting: clone(spec.meeting || null),
      identityClass: spec.identityClass || null, dualRole: spec.dualRole || null,
      portfolioLine: spec.portfolioLine || null,
      escalation: clone(spec.escalation || null),
      complication: spec.complication || null,
      place: spec.place || null,
      transferredLine: !!spec.transferredLine,
      channel: spec.channel || null,
      grassroots: clone(spec.grassroots || null),
      handover: clone(spec.handover || null),
      nonLine: clone(spec.nonLine || null),
      stateDriven: clone(spec.stateDriven || null),
      centralScale: clone(spec.centralScale || null)
    };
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
      payload: clone(spec.payload || {}),
      createdMonth: Math.max(1, core.month || 1),
      firedMonth: null
    };
    core.consequences.push(c);
    var origin = c.originMatterId && MC.findMatter(core, c.originMatterId);
    if (origin) origin.consequences.push(c.id);
    return c;
  };
  MC.applyEffects = function (core, matter, option, context) {
    var e = (option && option.effects) || {};
    context = context || {};
    var result = MC.applyLedger(core, {
      matterId: matter && matter.id || null,
      source: context.source || 'matter-option',
      reason: context.reason || ((matter && matter.title || '事项') + '：' + (option && option.label || '作出选择')),
      scale: 'option',
      effects: { trust: e.trust, team: e.team, rep: e.rep, risk: e.risk },
      perf: typeof e.perf === 'number' ? { score: e.perf, weight: e.perfWeight || (matter && matter.weight) || 1,
        label: matter && matter.title, identityClass: matter && matter.identityClass || null } : null,
      identityClass: matter && matter.identityClass || null,
      /* 普通选项即使带 achievement 也走同一入口并被拒绝：政绩不是点击奖励。 */
      achievement: e.achievement != null ? { amount: e.achievement, kind: e.achievementKind || 'option' } : null,
      riskEntry: e.riskEntry || null
    });
    if (e.project) {
      var p = project(core, e.project.id);
      if (p && p.status === 'active') {
        ['progress', 'quality', 'cost', 'debt', 'legitimacy', 'support', 'political', 'demand', 'risk', 'momentum'].forEach(function (k) {
          if (typeof e.project[k] === 'number') p[k] = clamp(p[k] + e.project[k] * (k === 'progress' ? 0.45 : 0.7), 0, k === 'cost' || k === 'debt' ? 200 : 100);
        });
        if (e.project.status) p.status = e.project.status;
      }
    }
    if (e.project && MC.syncProjectMatter) MC.syncProjectMatter(core, e.project.id);
    return result.ok ? option : null;
  };
  MC.resolveMatter = function (core, matterOrId, option) {
    var matter = typeof matterOrId === 'string' ? MC.findMatter(core, matterOrId) : matterOrId;
    if (!matter || !option) return { ok: false, error: 'matter-or-option-not-found' };
    if (['active','escalated'].indexOf(matter.status) < 0) {
      return { ok: false, error: 'matter-not-resolvable', status: matter.status, matter: matter };
    }
    if (matter.meeting && matter.meeting.topic && MC.resolveTeamMeeting) {
      var meetingResult = MC.resolveTeamMeeting(core, matter, option);
      if (meetingResult && meetingResult.ok && matter.escalation &&
          matter.escalation.originMatterId)
        MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'escalation-close',
          dueMonth: Math.max(1, core.month || 1) + 1,
          payload: { escalationClose: { originMatterId: matter.escalation.originMatterId,
            strategy: option.strategy || 'robust', title: matter.title } } });
      return meetingResult;
    }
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
    if (MC.queueEscalation && escalationEligible(matter)) {
      if (option.strategy === 'delay')
        MC.queueEscalation(core, matter, 'delayed-decision',
          '亲自选择延期后，矛盾没有停在原地', 2);
      else if (option.strategy === 'aggressive' && matter.impact >= 65)
        MC.queueEscalation(core, matter, 'aggressive-backlash',
          '强力推进后，受影响方和承办单位都有反弹', 2);
      else if (matter.impact >= 75 && hash((core.seed || 20261218) + '|esc-contest|' + matter.id) < 0.65)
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
      matter.urgency = clamp(matter.urgency + 18, 0, 100);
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
            effects: { rep: -2, risk: 3, riskEntry: matter.title + '延期后果到期' } } });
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
    return { ok: true, matter: matter, option: option };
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
      proposal: option ? { label: option.label, strategy: option.strategy || null } : clone(matter.choice)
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
      reason: matter.title + '授权结果：' + result, effects: authEffects,
      riskEntry: result === 'deferred' ? matter.title + '会议暂缓' : null });
    if (auth.teamMeeting && MC.afterTeamAuthorization) MC.afterTeamAuthorization(core, matter, result);
    if ((result === 'deferred' || result === 'rejected') && MC.queueEscalation)
      MC.queueEscalation(core, matter, 'meeting-deferred',
        '授权上会' + (result === 'deferred' ? '缓议' : '未过') + '，承办单位等新口径', 1);
    auth.decidedMonth = Math.max(1, core.month || 1);
    auth.scopeFactor = result === 'modified' ? 0.6 : result === 'adopted' ? 1 : 0;
    matter.scopeFactor = auth.scopeFactor;
    if (result === 'adopted' || result === 'modified') {
      MC.transition(core, matter, 'implementing', result === 'modified' ? '会议修改通过，范围收缩后实施' : '会议批准实施');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'verification',
        dueMonth: auth.decidedMonth + 2, payload: { transitionMatterId: matter.id, to: 'monitoring' } });
    } else if (result === 'deferred') {
      matter.authorizationRetryCount = (matter.authorizationRetryCount || 0) + 1;
      matter.urgency = clamp(matter.urgency + 12, 0, 100);
      MC.transition(core, matter, 'escalated', '会议暂缓，补齐条件后重议');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'authorization-retry',
        dueMonth: auth.decidedMonth + 1, payload: { reactivateAuthorizationId: matter.id } });
    } else {
      MC.transition(core, matter, 'closed', '会议否决，事项关闭');
    }
    return { ok: true, matter: matter, authorization: auth, result: result };
  };

  MC.projectMatchesProfile = function (p, profile) {
    if (!profile) return true;
    if (p.leadership && (p.band || 'county') === profile.band &&
        MC.isLeadershipProfile && MC.isLeadershipProfile(profile)) return true;
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    if (gaopei && p.leadership && (p.band || 'county') === gaopei.lowerBand) return true;
    if (String(p.id).indexOf('grassroots-') === 0 && MC.dualIdentityFor) {
      var dual = MC.dualIdentityFor(profile);
      if (dual && dual.primaryLine === p.line) return true;
    }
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
    var p = project(core, projectId); if (!p) return null;
    var matter = MC.findMatter(core, p.projectMatterId);
    var target = p.status === 'failed' ? 'failed' : p.status === 'operating' ? 'monitoring' : 'implementing';
    if (matter.status !== target && ['closed','failed'].indexOf(matter.status) < 0) {
      /* 项目实体可由监测回到实施等内部同步，绕过普通议程迁移但保留历史。 */
      var from = matter.status; matter.status = target;
      matter.history.push({ month: Math.max(1, core.month || 1), from: from, to: target, reason: '项目状态同步：' + p.status });
    }
    matter.urgency = clamp(Math.max(p.risk, p.debt, 100 - p.support), 0, 100);
    matter.updatedMonth = Math.max(1, core.month || 1);
    return matter;
  };
  MC.createProjectNode = function (core, p, nodeKind, reason) {
    var seedId = 'project-node-' + p.id + '-' + nodeKind + '-' + core.month;
    var existing = core.matters.filter(function (m) { return m.seedId === seedId; })[0];
    if (existing) return existing;
    var matter = MC.createMatter(core, {
      seedId: seedId, title: p.name + '：' + reason,
      body: p.name + '进度' + Math.round(p.progress) + '%，质量' + Math.round(p.quality) +
        '，债务' + Math.round(p.debt) + '，风险' + Math.round(p.risk) + '。' + reason + '，下一步范围和责任要定。',
      source: 'project-node', kind: 'project-node', inboxSourceKind: 'project-node', projectId: p.id, projectMatterId: p.projectMatterId,
      identityClass: p.leadership || String(p.id).indexOf('leadership-') === 0 ? 'team' : 'line',
      portfolioLine: p.line || null,
      seedLine: p.line || 'mca', seatProfileId: core.seatProfileId || null,
      seat: { line: p.line || 'mca', band: p.band || 'county', kind: 'chief', scope: 'department' },
      actors: [{ role: 'project-owner', name: p.ownerName || '项目主责单位' }, { role: 'beneficiaries', name: p.beneficiaries || '服务对象' }, { role: 'reviewer', name: p.line === 'fin' ? '审计与预算单位' : p.line === 'justice' ? '执法部门与当事人' : p.line === 'org' ? '推荐单位与干部群众' : p.line === 'prop' ? '媒体与群众' : p.line === 'polaff' ? '政法单位与信访群众' : p.line === 'superv' ? '上级纪委与举报群众' : (MC.LINE_PROFILES && MC.LINE_PROFILES[p.line] ? MC.LINE_PROFILES[p.line].toolbox.people[0] : '财政与审计') }],
      resources: { attention: nodeKind === 'acceptance' || nodeKind === 'anomaly' ? 2 : 1 }, urgency: nodeKind === 'anomaly' ? 94 : nodeKind === 'acceptance' ? 90 : 84, /* 项目节点是后果链，不被生成件挤出注意力 */
      impact: p.impact, weight: nodeKind === 'acceptance' ? 3 : 2,
      context: { object: p.name, sticking: reason, opponent: p.line === 'fin' ? '申请追加的预算单位' : p.line === 'justice' ? '执法部门与当事人' : p.line === 'org' ? '申请增编部门' : p.line === 'prop' ? '业务部门与违规传播主体' : p.line === 'polaff' ? '推诿责任的政法单位' : p.line === 'superv' ? '被审查对象关系人' : (MC.LINE_PROFILES && MC.LINE_PROFILES[p.line] ? MC.LINE_PROFILES[p.line].toolbox.opponents[0] : '基层经办与服务机构'),
        resource: p.line === 'fin' ? '预算指标与债务限额' : p.line === 'justice' ? '合法性意见与执法监督权' : p.line === 'org' ? '干部考察程序与编制职数' : p.line === 'prop' ? '宣传口径与阵地管理' : p.line === 'polaff' ? '政法协调程序与平安考核' : p.line === 'superv' ? '问题线索与审查调查力量' : (MC.LINE_PROFILES && MC.LINE_PROFILES[p.line] ? MC.LINE_PROFILES[p.line].toolbox.resources[0] : '救助名额与民政专项资金'),
        decisionObject: p.name + '下一阶段范围、质量与责任', deadlineText: '本月底前',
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
    return nodes;
  };

  MC.createInterrupt = function (core, spec) {
    spec = spec || {};
    var matter = MC.createMatter(core, {
      seedId: spec.seedId || ('interrupt-' + core.month + '-' + (core.matterSeq + 1)),
      title: spec.title || '突发事项', body: spec.body || '突发情况需要立即处置。',
      source: 'emergency', kind: 'emergency', interrupt: true, inboxSourceKind: 'emergency', attentionCost: 2,
      seat: spec.seat || { line: 'mca', band: 'county', kind: 'chief', scope: 'department' },
      actors: spec.actors || [{ role: 'affected-group', name: '受影响群众' }, { role: 'responder', name: '基层处置单位' }],
      resources: { attention: 2 }, deadlineMonth: Math.max(1, core.month || 1),
      urgency: 100, impact: spec.impact == null ? 90 : spec.impact, weight: spec.weight || 3,
      options: spec.options && spec.options.length ? spec.options : [
        { label: '立即组织处置并公开进展', strategy: 'robust', effects: { perf: 90, trust: 3, team: -2, rep: 5, risk: -3 } },
        { label: '先控制现场再核实责任', strategy: 'aggressive', effects: { perf: 82, trust: 3, team: -2, rep: 2, risk: 2 } },
        { label: '协调属地和部门共同处置', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 4, rep: 3, risk: 0 } },
        { label: '等待进一步消息', strategy: 'delay', effects: { perf: 35, trust: -5, team: -1, rep: -7, risk: 9, riskEntry: (spec.title || '突发事项') + '处置拖延' } }
      ]
    });
    MC.transition(core, matter, 'active', '突发事项抢占本月议程');
    if (core.agenda && core.agenda.month === core.month) {
      var ids = core.agenda.matterIds.slice();
      if (ids.indexOf(matter.id) < 0) {
        var displacedId = ids.length >= (core.agenda.inboxSize || ids.length) ? ids.pop() : null;
        ids.unshift(matter.id);
        core.agenda.matterIds = ids;
        core.agenda.inboxCount = ids.length;
        if (core.agenda.composition) core.agenda.composition.emergency += 1;
        if (displacedId) {
          var displaced = MC.findMatter(core, displacedId);
          if (displaced) {
            displaced.deferrals += 1;
            displaced.urgency = clamp(displaced.urgency + 10, 0, 100);
            displaced.deadlineMonth += 1;
            MC.applyLedger(core, { matterId: displaced.id, source: 'emergency-displacement',
              reason: displaced.title + '被突发事项挤出收件箱', effects: { risk: 0.8 },
              riskEntry: displaced.title + '被突发挤占延期' });
            displaced.history.push({ month: core.month, from: displaced.status, to: displaced.status,
              reason: '被突发事项挤出收件箱，延期一个月' });
            if (displaced.status === 'active') MC.transition(core, displaced, 'escalated', '被突发挤占后升级等待');
            core.agenda.displacedMatterId = displaced.id;
          }
        }
      }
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
  MC.dispositionsForProfile = function (profile) {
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
      var spec = clone(MC.DISPOSITIONS[action]); spec.action = action;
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
      return spec;
    });
  };
  MC.dispositionSpec = function (action, profile) {
    if (profile) {
      var found = MC.dispositionsForProfile(profile).filter(function (x) { return x.action === action; })[0];
      return found || null;
    }
    var spec = MC.DISPOSITIONS[action] ? clone(MC.DISPOSITIONS[action]) : null;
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
  function matterContext(matter) {
    var ctx = matter.context || {};
    return {
      object: cleanObjectText(ctx.object || matter.topic || matter.originalTitle || matter.title || '这件事'),
      sticking: ctx.sticking || '争议环节',
      resource: ctx.resource || '手头资源',
      opponent: ctx.opponent || '承办单位',
      deadlineText: ctx.deadlineText || '本月内',
      decisionObject: cleanObjectText(ctx.decisionObject || '下一步怎么办')
    };
  }
  MC.matterContext = matterContext;
  /* 回访换决策对象（残留4）：认亲保留（原标题引用），但每次回访
   * 决策对象轮换——定方向→追责/验收/补资源/人事处理，不再同一
   * 骨架换对象。轮换序按类别定，序号取 returnCount+事项哈希，
   * 同一事项多次回访不重样，不同事项同月也不齐步走。 */
  var RETURN_DECISIONS = {
    partial: ['resource', 'acceptance', 'accountability', 'personnel'],
    bad: ['accountability', 'personnel', 'resource', 'acceptance'],
    resubmit: ['acceptance', 'rules', 'resource', 'accountability'],
    deferred: ['direction', 'accountability', 'resource', 'personnel']
  };
  var RETURN_DECISION_LABEL = { resource: '补资源', acceptance: '验收',
    accountability: '追责', personnel: '人事处理', rules: '定规则',
    direction: '定方向' };
  MC.returnDecisionFor = function (matter, category) {
    var seq = RETURN_DECISIONS[category] || RETURN_DECISIONS.partial;
    var idx = ((matter.returnCount || 0) +
      Math.floor(hash(String(matter.id || '') + '|' + category) * seq.length)) % seq.length;
    return seq[idx];
  };
  function returnOptions(matter, category) {
    var ctx = matterContext(matter);
    ctx.object = shortNounText(ctx.object);
    ctx.resource = shortNounText(ctx.resource);
    var decision = MC.returnDecisionFor(matter, category);
    var labels;
    if (decision === 'resource') labels = {
      robust: '给' + ctx.object + '补齐' + ctx.resource + '，剩余部分' + ctx.deadlineText + '办结',
      aggressive: '资源只给一半，逼' + ctx.opponent + '自己想办法补齐',
      harmonious: '与' + ctx.opponent + '分担剩余成本，资源分期到位',
      delay: '资源先不补，等下个盘子再议' + ctx.object };
    else if (decision === 'acceptance') labels = {
      robust: '逐项验收' + ctx.object + '已办部分，合格的关闭、不合格的限期整改',
      aggressive: '验收不过一律退回，' + ctx.opponent + '重新办并通报',
      harmonious: '先验收无争议部分，争议部分请第三方核',
      delay: '验收先缓，等' + ctx.opponent + '自查报告' };
    else if (decision === 'accountability') labels = {
      robust: '核清' + ctx.object + '拖延责任，责任人当面交账并限期办结',
      aggressive: '追究' + ctx.opponent + '打折责任，通报并扣考核',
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
    return ['robust', 'aggressive', 'harmonious', 'delay'].map(function (strategy) {
      return { label: shortOptionLabel(labels[strategy]), strategy: strategy,
        effects: generatedEffects(strategy, 3, null, matter) };
    });
  }
  MC.returnOptions = returnOptions;
  MC.followUpOptionsForMatter = function (matter) { return returnOptions(matter, 'partial'); };
  MC.FOLLOWUP_OPTIONS = [
    { label: '核验落实情况，确认办结', strategy: 'robust',
      effects: { perf: 88, perfWeight: 0.5, trust: 0, team: 0, rep: 0, risk: 0 } },
    { label: '发现落实打折，限期整改', strategy: 'aggressive',
      effects: { perf: 74, perfWeight: 0.5, trust: 0, team: -1, rep: 0, risk: 1 } },
    { label: '协调相关单位补齐短板后关闭', strategy: 'harmonious',
      effects: { perf: 80, perfWeight: 0.5, trust: 0, team: 0, rep: 0, risk: 0 } },
    { label: '暂缓核验，下月再看', strategy: 'delay',
      effects: { perf: 55, perfWeight: 0.5, trust: -1, team: 0, rep: -1, risk: 2 } }
  ];
  MC.optionsForMatter = function (matter) {
    return matter && matter.followUpPending ? MC.followUpOptionsForMatter(matter) :
      (matter ? matter.options : []);
  };
  MC.attentionCostOf = function (matter) {
    if (!matter || matter.source === 'routine-briefing') return 0;
    if (matter.status === 'awaiting_authorization' || matter.followUpPending) return 1;
    if (typeof matter.attentionCost === 'number' && matter.attentionCost > 0) return matter.attentionCost;
    if (matter.resources && typeof matter.resources.attention === 'number' && matter.resources.attention > 0)
      return matter.resources.attention;
    return matter.weight >= 3 || matter.interrupt ? 2 : 1;
  };
  MC.attentionState = function (core) {
    var agenda = core.agenda || {};
    var budget = agenda.attentionBudget == null ? (core.attention || 3) : agenda.attentionBudget;
    var used = agenda.attentionUsed || 0;
    return { budget: budget, used: used, remaining: Math.max(0, budget - used),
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
    var spec = MC.dispositionSpec(action, profile);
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
      matter.urgency = clamp(matter.urgency + 10, 0, 100);
      matter.deadlineMonth = Math.max(matter.deadlineMonth, month + 2);
    }
    if (action === 'return-resubmit') matter.deadlineMonth = Math.max(matter.deadlineMonth, month + 2);
    MC.applyLedger(core, { matterId: matter.id, source: 'disposition-' + action,
      reason: matter.title + ((context && context.automatic) ? '自动处置：' : '处置：') + spec.label,
      effects: clone(spec.effects),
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
    return { ok: true, matter: matter, action: action, consequence: consequence };
  };
  MC.processDispositionReturn = function (core, matter, action) {
    if (!matter || ['closed','failed'].indexOf(matter.status) >= 0) return null;
    if (matter.place && core.seatProfile && core.seatProfile.place &&
        matter.place !== core.seatProfile.place) {
      matter.status = 'closed';
      return null; /* 旧属地事项已移交继任者，不回新属地收件箱 */
    }
    var month = Math.max(1, core.month || 1);
    var roll = hash((core.seed || 20261218) + '|' + matter.id + '|' + action + '|' + month);
    var team = core.ledgers.team;
    var ctx = matterContext(matter);
    var assignee = matter.handling && matter.handling.assignee || '承办单位';
    var chance = {
      'delegate-deputy': 0.58, 'push-downward': 0.45, 'assign-handler': 0.62,
      'delegate-community': 0.52, 'escalate-supervisor': 0.66, 'transfer-handler': 0.55,
      'return-resubmit': 0.72, 'defer-observe': 0
    }[action] + team / 350 - matter.impact / 700;
    chance = clamp(chance, 0.18, 0.88);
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
    var detail, title;
    if (category === 'delivered') {
      title = matter.originalTitle || matter.title;
      detail = assignee + '已经办成：' + ctx.object + '的' + ctx.sticking + '已经定清，' +
        ctx.resource + '落实到责任人，' + ctx.opponent + '确认按新口径执行。事项结案，结果只进简报。';
    } else if (category === 'partial') {
      title = '未办完：' + ctx.object;
      detail = assignee + '只办成无争议部分，' + ctx.sticking + '还没解决。剩余部分' + ctx.deadlineText + '定案，再拖前期成果会被拖回去。';
      matter.urgency = clamp(matter.urgency + 8, 0, 100);
    } else if (category === 'bad') {
      title = (action === 'return-resubmit' ? '退回后出现新分歧：' : '处置失控：') + ctx.object;
      detail = assignee + '处置失控：' + ctx.opponent + '把' + ctx.sticking + '扩大成新争议，受影响方要求重新定案。';
      matter.urgency = clamp(matter.urgency + 16, 0, 100);
      matter.impact = clamp(matter.impact + 8, 0, 100);
      if (action === 'push-downward') {
        matter.weight = Math.max(matter.weight, 3); matter.attentionCost = 2;
        if (matter.resources) matter.resources.attention = 2;
      }
    } else if (category === 'resubmit') {
      title = '补齐依据后待定：' + ctx.object;
      detail = ctx.opponent + '补齐了主要依据，' + ctx.sticking + '有了核查结果，剩余责任等你定。';
      matter.urgency = clamp(matter.urgency - 4, 0, 100);
    } else if (category === 'deferred') {
      title = '暂缓后矛盾升级：' + ctx.object;
      detail = '暂缓期间' + ctx.opponent + '没有停手，' + ctx.sticking + '影响到更多人。这次必须定案。';
      matter.urgency = clamp(matter.urgency + 12, 0, 100);
    } else {
      title = matter.originalTitle || matter.title;
      detail = '第二次处置仍未办结，上级收走' + ctx.object + '督办并追究拖延责任；' +
        ctx.opponent + '改按上级口径执行，这件事不再回箱。';
    }
    if (matter.projectId) {
      var returnProject = project(core, matter.projectId);
      if (returnProject) {
        var projectDelta = category === 'delivered' ? { quality: 3, legitimacy: 2, support: 2, momentum: 3 } :
          category === 'partial' ? { quality: 1, support: -1, momentum: -2 } :
          category === 'bad' ? { quality: -2, legitimacy: -2, support: -3, risk: 1, momentum: -4 } :
          category === 'resubmit' ? { legitimacy: 2, momentum: 1 } :
          category === 'deferred' ? { quality: -1, support: -2, risk: 1, momentum: -4 } :
          { quality: -2, legitimacy: -2, support: -3, risk: 2, momentum: -6 };
        Object.keys(projectDelta).forEach(function (k) {
          returnProject[k] = clamp((returnProject[k] || 0) + projectDelta[k], 0, k === 'debt' || k === 'cost' ? 200 : 100);
        });
      }
    }
    var returnDecision = ['partial','bad','resubmit','deferred'].indexOf(category) >= 0
      ? MC.returnDecisionFor(matter, category) : null;
    if (matter.context && returnDecision) {
      matter.context.form = 'return-' + category + '-' + returnDecision;
      matter.context.returnDecision = returnDecision;
      matter.context.decisionObject = RETURN_DECISION_LABEL[returnDecision] +
        '：' + ctx.object;
    }
    /* 认亲引用：回访正文先引原事项短题（不整段引用全标题），
     * 玩家认得出这是自己那件事的后续；决策对象已轮换。 */
    if (returnDecision)
      detail = '上次交办的「' +
        shortMatterTitle(matter.originalTitle || matter.title, 16) + '」回报：' +
        ({ resource: '这次要定补不补资源。', acceptance: '这次要验收已办部分。',
           accountability: '这次要定责任。', personnel: '这次要定承办人。',
           rules: '这次要定规则。', direction: '这次要定方向。' }[returnDecision] || '') +
        detail;
    if (matter.seat && matter.seat.band === 'central') {
      title = MC.centralCleanText(title); detail = MC.centralCleanText(detail);
    }
    var lineProfile = MC.LINE_PROFILES && MC.LINE_PROFILES[matter.seedLine];
    var lineReturn = matter.context && matter.context.returnInfo;
    var vocab = lineProfile && lineProfile.toolbox.returnVocabulary[category];
    if (vocab) detail += '新情况：' + vocab + '。';
    if (lineReturn && category !== 'delivered') detail += '核对：' + lineReturn + '。';
    var effects = category === 'delivered' ? { trust: 0.5, team: 0.6, rep: 0.4, risk: -0.6 } :
      category === 'partial' ? { trust: -0.15, team: -0.15, rep: -0.1, risk: 0.2 } :
      category === 'bad' ? { trust: -0.4, team: -0.4, rep: -0.4, risk: 0.7 } :
      category === 'resubmit' ? { trust: 0.5, team: -0.5, rep: 0, risk: -0.5 } :
      category === 'deferred' ? { trust: -1, team: 0, rep: -1, risk: 1 } :
      { trust: -2, team: -1, rep: -2, risk: 2 };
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
        category === 'bad' ? assignee + '处置失控，争议扩大成新问题' :
        category === 'deferred' ? '暂缓期间矛盾升级，影响到更多人' :
        assignee + '只办成无争议部分，剩余部分待定', 1);
    matter.handling.returnMonth = month;
    matter.handling.detail = detail;
    MC.applyLedger(core, { matterId: matter.id, source: 'disposition-return-' + action,
      reason: (matter.originalTitle || matter.title) + '处置结果：' + detail, effects: effects,
      perf: { score: perf, weight: 0.25, label: matter.title },
      riskEntry: category === 'bad' || category === 'escalated-close' ?
        ctx.object + '处置失控或上级收走督办' : null });
    matter.followUpPending = false;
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
      matter.title = shortMatterTitle(title);
      matter.body = detail;
      matter.options = returnOptions(matter, category);
      matter.inboxSourceKind = 'disposition-return';
      matter.attentionCost = matter.weight >= 3 ? 2 : 1;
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
  function verifiedFactor(p) {
    return clamp((0.55 + p.quality / 160) * (0.75 + p.support / 220) *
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
      /* 政府主官的 gov 综合线项目与班子项目同一份工作，不双份认定。 */
      if (currentProfile && currentProfile.line === 'gov' &&
          currentProfile.scope === 'government' && p.line === 'gov' &&
          !p.leadership) responsibilityFactor = 0;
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
      var noise = hash(seed + ':' + p.id + ':' + core.month) - 0.5;
      var capacity = 0.55 + core.ledgers.team / 160 + p.political / 220;
      var drag = 1 - p.risk / 260 - Math.max(0, p.debt - 35) / 260;
      p.momentum = clamp((p.momentum == null ? 50 : p.momentum) + (50 - (p.momentum == null ? 50 : p.momentum)) * 0.08, 0, 100);
      p.progress = clamp(p.progress + 1.28 * capacity * Math.max(0.2, drag) * (0.42 + p.momentum / 105) * successorSpeed + noise * 1.2, 0, 100);
      p.quality = clamp(p.quality + (core.ledgers.team - 55) / 220 + (core.ledgers.trust - 50) / 120 - Math.max(0, p.risk - 35) / 70 + noise, 0, 100);
      p.legitimacy = clamp(p.legitimacy + (core.ledgers.trust - 50) / 220 - Math.max(0, core.ledgers.risk - 55) / 160, 0, 100);
      p.political = clamp(p.political + (core.ledgers.trust - 50) / 160, 0, 100);
      p.cost += 0.7 + p.progress / 90;
      p.debt = clamp(p.debt + Math.max(0, p.cost - p.progress * 0.85) / 110, 0, 200);
      p.support = clamp(p.support + (p.quality - 55) / 80 - Math.max(0, p.risk - 40) / 60, 0, 100);
      /* 项目不是自动推进：口碑/信任崩底或风险账爆表会反噬支持、政治条件与项目风险。 */
      if (core.ledgers.rep < 25) p.support = clamp(p.support - 0.8, 0, 100);
      if (core.ledgers.trust < 25) p.political = clamp(p.political - 0.8, 0, 100);
      if (core.ledgers.risk > 75) p.risk = clamp(p.risk + 0.8, 0, 100);
      if (p.line === 'fin') {
        p.debt = clamp(p.debt + Math.max(0, p.cost - p.progress) / 180, 0, 200);
        p.legitimacy = clamp(p.legitimacy + (core.ledgers.risk > 55 ? -0.5 : 0.2), 0, 100);
      } else if (p.line === 'justice') {
        p.legitimacy = clamp(p.legitimacy + (p.quality - 58) / 90 - Math.max(0, p.risk - 40) / 80, 0, 100);
        p.support = clamp(p.support + (p.legitimacy - 60) / 120, 0, 100);
      } else if (p.line === 'mca') {
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 110, 0, 100);
        p.demand = clamp(p.demand + 0.15, 0, 100);
      } else if (p.line === 'org') {
        p.legitimacy = clamp(p.legitimacy + (core.ledgers.trust - 52) / 100 - Math.max(0, core.ledgers.risk - 45) / 90, 0, 100);
        p.political = clamp(p.political + (core.ledgers.team - 52) / 120, 0, 100);
      } else if (p.line === 'prop') {
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 90 - Math.max(0, core.ledgers.risk - 50) / 80, 0, 100);
        p.demand = clamp(p.demand + 0.2, 0, 100);
      } else if (p.line === 'polaff') {
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 100, 0, 100);
        p.risk = clamp(p.risk + Math.max(0, core.ledgers.risk - 55) / 120, 0, 100);
      } else if (p.line === 'superv') {
        p.legitimacy = clamp(p.legitimacy + (p.quality - 58) / 90 - Math.max(0, core.ledgers.risk - 60) / 100, 0, 100);
        p.political = clamp(p.political + (core.ledgers.trust - 52) / 110, 0, 100);
      } else if (p.line === 'health') {
        p.risk = clamp(p.risk - Math.max(0, p.quality - 55) / 60, 0, 100);
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 95, 0, 100);
        p.demand = clamp(p.demand + 0.2, 0, 100);
        p.risk = clamp(p.risk + Math.max(0, core.ledgers.risk - 60) / 110, 0, 100);
      } else if (p.line === 'hrss') {
        p.risk = clamp(p.risk - Math.max(0, p.quality - 55) / 60, 0, 100);
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 100, 0, 100);
        p.legitimacy = clamp(p.legitimacy + (p.quality - 58) / 95, 0, 100);
      } else if (p.line === 'pub') {
        p.risk = clamp(p.risk - Math.max(0, p.quality - 55) / 60, 0, 100);
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 90, 0, 100);
        p.legitimacy = clamp(p.legitimacy + (p.quality - 58) / 90 - Math.max(0, core.ledgers.risk - 55) / 110, 0, 100);
      } else if (p.line === 'culture') {
        p.risk = clamp(p.risk - Math.max(0, p.quality - 55) / 60, 0, 100);
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 95, 0, 100);
        p.demand = clamp(p.demand + 0.15, 0, 100);
      } else if (p.line === 'power') {
        p.risk = clamp(p.risk - Math.max(0, p.quality - 55) / 55, 0, 100);
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 95, 0, 100);
        p.demand = clamp(p.demand + 0.2, 0, 100);
      } else if (p.line === 'data') {
        p.risk = clamp(p.risk - Math.max(0, p.quality - 55) / 55, 0, 100);
        p.legitimacy = clamp(p.legitimacy + (p.quality - 58) / 90 - Math.max(0, core.ledgers.risk - 55) / 110, 0, 100);
      } else if (p.line === 'natres') {
        p.risk = clamp(p.risk - Math.max(0, p.quality - 55) / 55, 0, 100);
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 100, 0, 100);
        p.demand = clamp(p.demand + 0.15, 0, 100);
      } else if (p.line === 'mee') {
        p.risk = clamp(p.risk - Math.max(0, p.quality - 55) / 55, 0, 100);
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 90, 0, 100);
        p.demand = clamp(p.demand + 0.2, 0, 100);
      } else if (p.line === 'npc') {
        p.legitimacy = clamp(p.legitimacy + (p.quality - 58) / 95 - Math.max(0, core.ledgers.risk - 50) / 100, 0, 100);
        p.support = clamp(p.support + (core.ledgers.rep - 52) / 110, 0, 100);
        p.demand = clamp(p.demand + 0.25, 0, 100);
      }
      /* 分期核验：每季度按新增核验进度入账，质量/支持/合法性/风险
       * 决定核验系数；节点只留痕与触发节点事项，不再悬崖式发政绩。 */
      if (p.verifiedProgress == null) p.verifiedProgress = beforeProgress;
      if (sameLine && core.month % 3 === 0 && p.progress > p.verifiedProgress &&
          p.risk < 82 && p.debt < 95) {
        var delta = p.progress - p.verifiedProgress;
        var installment = Math.round(p.impact * (delta / 100) * p.responsibility *
          responsibilityFactor * postValueFactor *
          MC.ACHIEVEMENT_SCALE.installmentRate *
          verifiedFactor(p) * 100) / 100;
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
          verifiedFactor(p) * p.responsibility * responsibilityFactor * postValueFactor -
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

  var MCA_MATTERS = [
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
  MC.mcaMatters = MCA_MATTERS;

  /* ---- 三条线权力工具箱与处境池 ----
   * 条线不是题材包：每条线先定义管什么钱/人/名额/许可执法、评价压力、
   * 红线、典型对手和跨线角色，再由领域处境生成事项。同一处境到市/省/部
   * 或副职/内设/科员时，adaptSeed 会换决策对象与权力动词，而不是原样复用。 */
  /* 深度分档（wang 2026-12-19 定档不变）：最普通7线少扩、稍完整5线
   * 中扩、最实24线重点扩。扩池方式是组合变体生成，不是堆模板：
   * 领域×冲突形态×子对象×并发因素（条线权力工具箱的钱/名额/许可/
   * 人群具体名词），正文与选项随组合变。 */
  var LINE_DEPTH_TIER = {
    ordinary: ['united', 'policy', 'power', 'data', 'natres', 'mee', 'npc'],
    mid: ['cyber', 'edu', 'audit', 'water', 'justice']
  };
  function lineVariantCount(line) {
    if (LINE_DEPTH_TIER.ordinary.indexOf(line) >= 0) return 2;
    if (LINE_DEPTH_TIER.mid.indexOf(line) >= 0) return 3;
    return 4;
  }
  MC.lineVariantCount = lineVariantCount;
  function lineMatter(line, domain, form, domainIndex, variant, toolbox) {
    variant = variant || 0;
    toolbox = toolbox || {};
    /* 8种冲突形态：同一领域在不同形态下卡点、期限和取舍都不同，
     * 选项随形态变，不再12领域x4形态共用同一组选项。 */
    var forms = [
      { key: 'scarcity', suffix: '资源不够分', scale: 3,
        body: function (d) { return d.actor + '要先办最急的一批，' + d.opponent + '坚持按原名单走。' + d.resource + '只够覆盖约六成，先给谁、谁排队，本月底前要定。'; },
        tails: [{ robust: '，先保最急一批', aggressive: '，不留排队口子', harmonious: '，分两批兑现', delay: '，等资源补齐再分' }, { robust: '，急难的先兑现', aggressive: '，一次分完不留尾巴', harmonious: '，先保六成、余下排队公示', delay: '，等下一批资源到位' }, { robust: '，按困难程度排序分配', aggressive: '，集中资源一次到位', harmonious: '，各片区轮流兑现', delay: '，维持原名单再观察' }] },
      { key: 'compliance', suffix: '报了完成，事没办成', scale: 3,
        body: function (d) { return d.opponent + '报了完成，' + d.actor + '拿着未落实的证据找上门。卡在' + d.sticking + '，再拖下去投诉还会升级。'; },
        tails: [{ robust: '，以实际办成为准', aggressive: '，通报假完成', harmonious: '，先认已办实部分', delay: '，等核验口径统一' }, { robust: '，核实一件认定一件', aggressive: '，退回完成报告追责', harmonious: '，已落实的先结、未落实的限期办', delay: '，先按完成上报再说' }, { robust: '，受益人确认后才认定', aggressive: '，扣减考核并约谈负责人', harmonious: '，分两批认定', delay: '，维持原认定等抽查' }] },
      { key: 'deadline', suffix: '考核节点只剩几天', scale: 4,
        body: function (d, n) { return '考核节点只剩' + n.days + '天。' + d.opponent + '要先按完成上报，' + d.actor + '要求先解决' + d.sticking + '。先报了，核验时会被打回。'; },
        tails: [{ robust: '，赶在节点前做实', aggressive: '，节点前必须见结果', harmonious: '，先报已完成部分', delay: '，错过节点也要等条件' }, { robust: '，节点前逐项办结', aggressive: '，加班加点抢节点', harmonious: '，实事求是报进度', delay: '，先报完成、核验再补' }, { robust: '，保质量赶节点', aggressive: '，节点完不成问责', harmonious: '，先保最关键指标', delay: '，等条件成熟再冲刺' }] },
      { key: 'pressure', suffix: '对方拿停办要挟', scale: 3,
        body: function (d) { return d.opponent + '放话：不放宽' + d.sticking + '的口径就停办。' + d.actor + '怕服务中断，让步一次，口径以后就守不住。'; },
        tails: [{ robust: '，口径不让、运转另找替代', aggressive: '，停办要挟不接受', harmonious: '，先保运转、口径分步收紧', delay: '，先稳住对方再说' }, { robust: '，守住底线、备好替代方案', aggressive: '，停办就换承接方', harmonious: '，过渡期保留、到期收紧', delay: '，先答应下来再慢慢谈' }, { robust: '，不放宽口径、另找承接力量', aggressive: '，通报要挟行为', harmonious: '，分步收紧、先保服务不断', delay: '，暂缓表态观察' }] },
      { key: 'audit-return', suffix: '报送被核验打回', scale: 3,
        body: function (d) { return '上月报送的' + d.object + '被核验打回：' + d.sticking + '没有闭环。' + d.opponent + '想先报完成，' + d.actor + '还在等结果。'; },
        tails: [{ robust: '，逐项整改后重新报验', aggressive: '，追究报送失实', harmonious: '，先整改无争议项', delay: '，等下轮核验再处理' }, { robust: '，整改闭环后重新报送', aggressive: '，通报报送单位', harmonious: '，先办结无争议项、争议项挂账', delay: '，先办结再慢慢整改' }, { robust: '，逐项对账后报验', aggressive: '，约谈报送负责人', harmonious: '，单位自查、县里复验', delay: '，等核验口径明确' }] },
      { key: 'sequencing', suffix: '批次顺序吵翻了', scale: 3,
        body: function (d) { return d.actor + '为谁先进第一批吵翻了，' + d.opponent + '还想插队。' + d.resource + '只够先办一批，顺序不定，后面全堵住。'; },
        tails: [{ robust: '，按公开标准排批次', aggressive: '，取消插队名额', harmonious: '，急难先行、其余公示排队', delay: '，批次先不定' }, { robust: '，评分排序并公示', aggressive: '，插队的排到最后', harmonious: '，第一批保急难、第二批保覆盖', delay: '，维持原顺序' }, { robust: '，公开标准、按序推进', aggressive: '，集中资源先攻最难一批', harmonious: '，各片区轮流推进', delay: '，谁催得急先办谁' }] },
      { key: 'capacity', suffix: '基层接不住', scale: 3,
        body: function (d) { return '任务压下去了，基层承接' + d.object + '的人手和场地不够。' + d.opponent + '只报数量，' + d.actor + '反映质量已经在掉。'; },
        tails: [{ robust: '，先补承接力量再扩面', aggressive: '，压减任务量保质量', harmonious: '，分片试点再推广', delay: '，等承接条件成熟' }, { robust: '，人手场地补齐再扩面', aggressive: '，砍掉低效任务保质量', harmonious: '，先试点后推广', delay: '，维持任务量观察' }, { robust: '，按承接能力定任务量', aggressive: '，只报数量的通报', harmonious: '，分片包干、县里督办', delay: '，等基层自行消化' }] },
      { key: 'public', suffix: '投诉已经公开化', scale: 4,
        body: function (d) { return d.object + '被公开质疑，' + d.actor + '联名投诉。' + d.opponent + '想先把舆情压下去，卡点还是' + d.sticking + '。'; },
        tails: [{ robust: '，公开核查结果和时限', aggressive: '，先查造谣源头', harmonious: '，先回应最集中的诉求', delay: '，等热度过去再处理' }, { robust: '，当面答复并公开时限', aggressive: '，严查造谣账号', harmonious: '，约谈各方先办能办的', delay: '，只发情况说明' }, { robust: '，逐件核实、属实就整改公开', aggressive: '，通报处理结果追责失职', harmonious: '，先退费补偿再谈责任', delay: '，压住舆情等风头过' }] }
    ];
    var f = forms[form];
    /* 形态尾巴按条线×领域×形态分 3 种呈现，不再 8 套尾巴跨
     * 12 领域×36 线原样复用。 */
    var tailHash = 0, tailKey = line + '|' + domain.key + '|' + f.key;
    for (var thi = 0; thi < tailKey.length; thi++) tailHash = (tailHash * 31 + tailKey.charCodeAt(thi)) >>> 0;
    var tails = f.tails[tailHash % f.tails.length];
    var n = { people: 18 + domainIndex * 7 + form * 11 + variant * 13,
      money: 120 + domainIndex * 85 + form * 160 + variant * 90,
      days: 7 + ((domainIndex + form * 3 + variant) % 4) * 7 };
    /* ---- 组合变体轴 ---- */
    var objectParts = String(domain.object).split(/与|和|、|及/)
      .map(function (x) { return x.trim(); }).filter(function (x) { return x.length >= 3; });
    var focus = objectParts.length > 1
      ? objectParts[(variant + form) % objectParts.length] : domain.object;
    var concurrentTypes = ['money', 'quotas', 'permits', 'people'];
    var concurrentType = concurrentTypes[(variant + form + domainIndex) % 4];
    var concurrentPool = toolbox[concurrentType] || [];
    /* 并发名词必须与领域相关（共享二字词组），不拿安置岗位卡养老床位 */
    var domainText = domain.object + domain.resource + domain.actor + domain.sticking;
    function relevance(noun) {
      var score = 0;
      for (var ci = 0; ci + 1 < noun.length; ci++)
        if (domainText.indexOf(noun.slice(ci, ci + 2)) >= 0) score += 1;
      return score;
    }
    var concurrentNoun = domain.resource, bestRel = 0;
    concurrentPool.forEach(function (noun, ni) {
      var rel = relevance(noun) +
        ((ni + variant + form) % Math.max(1, concurrentPool.length) === 0 ? 0.5 : 0);
      if (rel > bestRel) { bestRel = rel; concurrentNoun = noun; }
    });
    if (bestRel < 1) concurrentNoun = concurrentType === 'people' ? domain.actor : domain.resource;
    var concurrentClause = {
      money: '偏偏' + concurrentNoun + '今年只到位约六成，缺口约' + n.money +
        '万元，要从这件事的盘子里挤，财政那边已经打了招呼。',
      quotas: '偏偏' + concurrentNoun + '本批次已经排满，硬插一批就要挤掉别家，排队名单公示在墙上。',
      permits: '偏偏' + concurrentNoun + '的办理窗口本月只剩' + n.days +
        '天，逾期就要重新排队，窗口那边不给通融。',
      people: '偏偏' + concurrentNoun + '已经联名反映两次，约' + n.people +
        '人等答复，再拖就要去上级部门。'
    }[concurrentType];
    var variantObject = variant === 0 ? domain.object
      : focus + '（' + concurrentNoun + '）';
    var suffixVariants = {
      scarcity: ['资源不够分', '盘子只够六成', '先给谁吵翻了'],
      compliance: ['报了完成，事没办成', '台账好看，现场对不上', '销号了，问题还在'],
      deadline: ['考核节点只剩几天', '节点压到跟前了', '月底要交账'],
      pressure: ['对方拿停办要挟', '不放宽就停摆', '承接方撂挑子'],
      'audit-return': ['报送被核验打回', '核验没过关', '整改清单退回来了'],
      sequencing: ['批次顺序吵翻了', '谁先进第一批', '排队名单有人不服'],
      capacity: ['基层接不住', '人手场地都缺', '任务压下去变了样'],
      public: ['投诉已经公开化', '联名反映压不住', '舆情已经起来了']
    };
    var titleSuffix = (suffixVariants[f.key] || [f.suffix])[
      (variant + domainIndex) % (suffixVariants[f.key] || [f.suffix]).length];
    var variantTails = {
      money: { robust: '，' + concurrentNoun + '同步对表公示',
        aggressive: '，' + concurrentNoun + '不留缺口',
        harmonious: '，' + concurrentNoun + '分两批对表兑现',
        delay: '，' + concurrentNoun + '等下一批到位再说' },
      quotas: { robust: '，' + concurrentNoun + '名单同步公示',
        aggressive: '，' + concurrentNoun + '不留插队口子',
        harmonious: '，' + concurrentNoun + '分两批排队公示',
        delay: '，' + concurrentNoun + '等下一批名额' },
      permits: { robust: '，' + concurrentNoun + '窗口时限一并定死',
        aggressive: '，' + concurrentNoun + '逾期不补办',
        harmonious: '，' + concurrentNoun + '分两批报批',
        delay: '，' + concurrentNoun + '等下个窗口再办' },
      people: { robust: '，当面答复' + concurrentNoun + '并公示时限',
        aggressive: '，先查带头造谣的，再答复' + concurrentNoun,
        harmonious: '，先答复' + concurrentNoun + '最集中的诉求',
        delay: '，等' + concurrentNoun + '反映平息再说' }
    }[concurrentType];
    var projectEffects = {
      robust: { progress: 2, quality: 9, legitimacy: 7, support: 5, cost: 5, debt: 1, momentum: 6 },
      aggressive: { progress: 7, quality: -5, legitimacy: -8, support: -7, debt: 10, risk: 11, momentum: 8 },
      harmonious: { progress: 1, quality: 2, legitimacy: 2, support: 4, cost: 2, momentum: 3 },
      /* 领域日常事项拖延不等于项目节点暂停：项目损伤轻于节点事项，
       * 否则领域轮换后拖延策略把三个项目均匀拖烂尾。 */
      delay: { progress: -2, quality: -5, legitimacy: -5, support: -6, risk: 7, momentum: -8 }
    };
    var bias = domain.bias || {};
    function effects(strategy, base) {
      var e = clone(base); e.project = clone(projectEffects[strategy]); e.project.id = domain.project;
      Object.keys(bias[strategy] || {}).forEach(function (k) { e[k] = (e[k] || 0) + bias[strategy][k]; });
      if (strategy === 'delay') e.riskEntry = domain.object + '拖延形成可追责风险';
      if (strategy === 'aggressive' && domain.redline) e.riskEntry = '强推触碰' + domain.redline;
      return e;
    }
    var bodyText = (variant > 0 && focus !== domain.object
        ? '这回卡的是' + focus + '这一头。' : '') +
      f.body(domain, n) + concurrentClause +
      (domain.quantity ? domain.quantity + '。' : '');
    /* 专线形态正文句式按同一哈希分化，避免同一句跨 36 线复演。 */
    var bodyVariants = [
      ['先报了，核验时会被打回', '抢报完成，核验过不了关', '先报上去，抽查时会被退回'],
      ['再拖下去投诉还会升级', '拖久了，投诉只会更多', '再不处理，反映会继续升级'],
      ['只够覆盖约六成', '满打满算只够六成', '资源缺口约四成'],
      ['顺序不定，后面全堵住', '批次不定，后续全卡住', '顺序吵不清，推进就停滞'],
      ['让步一次，口径以后就守不住', '口径一松，以后更难守', '这次让了，下次更难拒绝'],
      ['质量已经在掉', '服务质量已经下滑', '基层反映质量守不住了']];
    bodyVariants.forEach(function (group) {
      if (bodyText.indexOf(group[0]) >= 0)
        bodyText = bodyText.replace(group[0], group[tailHash % group.length]);
    });
    return {
      id: line + '-' + domain.key + '-' + f.key + '-v' + variant,
      line: line, curated: true,
      title: variantObject + '：' + titleSuffix,
      body: bodyText,
      topic: variantObject + '：' + titleSuffix, conflict: bodyText, scale: f.scale,
      weight: f.scale >= 4 ? 3 : 2, projectId: domain.project,
      escalationFlags: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk'],
      context: { object: variantObject, baseObject: domain.object, focus: focus,
        concurrentType: concurrentType, concurrentNoun: concurrentNoun,
        variant: variant, sticking: domain.sticking, opponent: domain.opponent,
        resource: domain.resource, actor: domain.actor, domain: domain.key, form: f.key,
        evaluation: domain.evaluation, redline: domain.redline,
        returnInfo: domain.returnInfo, deadlineText: '本月底前' },
      options: [
        { label: domain.robust + tails.robust + variantTails.robust, strategy: 'robust', effects: effects('robust', { perf: 88, trust: 2, team: -1, rep: 4, risk: -2 }) },
        { label: domain.aggressive + tails.aggressive + variantTails.aggressive, strategy: 'aggressive', effects: effects('aggressive', { perf: 79, trust: 3, team: -3, rep: -3, risk: 5 }) },
        { label: domain.harmonious + tails.harmonious + variantTails.harmonious, strategy: 'harmonious', effects: effects('harmonious', { perf: 76, trust: 0, team: 4, rep: 2, risk: 1 }) },
        { label: domain.delay + tails.delay + variantTails.delay, strategy: 'delay', effects: effects('delay', { perf: 43, trust: -4, team: -1, rep: -5, risk: 7 }) }
      ]
    };
  }
  function buildLineMatters(line, domains, toolbox) {
    var out = [];
    var variants = lineVariantCount(line);
    domains.forEach(function (d, i) {
      for (var form = 0; form < 8; form++)
        for (var v = 0; v < variants; v++)
          out.push(lineMatter(line, d, form, i, v, toolbox));
    });
    return out;
  }
  MC.LINE_PROFILES = {
    mca: {
      id: 'mca', name: '民政',
      toolbox: {
        money: ['民政专项资金', '福彩公益金', '救助与养老补贴'], people: ['困难家庭', '老年人', '残疾人', '儿童与妇女', '退役军人'],
        quotas: ['低保与特困名额', '养老床位', '安置岗位', '慈善资助名额'],
        permits: ['社会组织登记监管', '养老机构监管', '婚姻收养登记', '殡葬服务监管'],
        evaluation: '救助精准率、养老床位质量、基层投诉和审计错发',
        redlines: ['错保漏保', '机构安全事故', '捐赠定向输送', '替社区街道决定自治事项'],
        opponents: ['基层经办单位', '养老与殡葬机构', '财政部门', '街道社区'],
        crossLineRole: '核受益范围与基层承接',
        resources: ['救助与安置名额', '民政专项资金', '养老机构监管', '基层治理规则', '福彩公益金'],
        chiefVerbs: ['定名单', '调资金', '管机构', '定规则', '督办', '协调', '请示'],
        deputyVerbs: ['分管核查', '协调乡镇街道', '督办机构', '提名单方案', '请示领导'],
        innerVerbs: ['拟名单口径', '把关机构材料', '拟分配方案', '督查基层', '请示'],
        staffVerbs: ['入户核查', '核对资格', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '基层已按新名单或新规则办结，受益对象确认到账或入住',
          partial: '只解决了已公示对象，边缘家庭和机构床位仍卡在资格复核',
          bad: '被停发或未入选对象集体投诉，机构把责任推回局里',
          resubmit: '乡镇补齐入户记录后，争议集中到边缘情形如何统一口径',
          deferred: '等待期间新增困难家庭和机构隐患，名单压力继续累积' }
      },
      projects: [
        { id: 'mca-care', name: '养老照护体系', impact: 42, owner: '县民政局', beneficiaries: '老年人与家属',
          responsibility: 0.7, initial: { progress: 8, quality: 56, support: 58, legitimacy: 62, demand: 68 },
          nodeActions: ['补齐夜班与护理员培训', '收缩床位扩张保照护质量', '加码新建床位抢进度', '暂停扩床等待运营补贴'] },
        { id: 'mca-relief', name: '救助精准化', impact: 38, owner: '县民政局', beneficiaries: '困难家庭',
          responsibility: 0.72, initial: { progress: 12, quality: 58, support: 60, legitimacy: 64, demand: 66 },
          nodeActions: ['逐户复核并同步公开停错补漏', '先保边缘家庭过渡救助', '批量停发抢精准率', '维持名单等待审计'] },
        { id: 'mca-community', name: '社区治理规则', impact: 30, owner: '县民政局', beneficiaries: '社区居民',
          responsibility: 0.62, initial: { progress: 10, quality: 55, support: 57, legitimacy: 60, demand: 61 },
          nodeActions: ['统一议事规则并培训街道', '选社区试点后推广', '县级直接核定收费方案', '只发指导意见观察'] }
      ],
      domains: [
        { key: 'elder-beds', project: 'mca-care', object: '养老床位与夜班值守', actor: '失能老人家属', opponent: '养老机构', resource: '养老补贴与护理员名额', sticking: '床位数量与夜间照护质量', evaluation: '机构安全与入住满意度', redline: '单人夜班和虚报床位', robust: '补贴补齐夜班并公开排班，得罪压缩人力成本的机构', aggressive: '限期整改并处罚机构，接受床位短期减少', harmonious: '机构内部调班加社区志愿者补位，先保运转', delay: '等专项检查再处理夜班隐患', returnInfo: '家属反馈夜班到岗情况和床位缩减影响' },
        { key: 'relief-list', project: 'mca-relief', object: '低保特困名单', actor: '排队申请的困难家庭', opponent: '乡镇街道经办单位', resource: '救助名额与专项资金', sticking: '资格认定与实际困难不一致', evaluation: '错保漏保率', redline: '关系保和批量错停', robust: '逐户复核停错补漏并公开，得罪乡镇经办单位', aggressive: '先批量停发再申诉恢复，接受群众投诉', harmonious: '乡镇自查加边缘家庭过渡救助', delay: '维持名单等待审计口径', returnInfo: '停发户申诉、补漏户到账和乡镇复核进度' },
        { key: 'community-rule', project: 'mca-community', object: '社区议事与公共收益规则', actor: '租住居民和业主', opponent: '街道与物业', resource: '县级示范规则与培训力量', sticking: '居民自治程序与收费执行', evaluation: '集体投诉和议事参与率', redline: '替社区决定自治事项', robust: '出台示范规则并培训街道，不直接核定收费', aggressive: '县级统一核定收费方案，接受自治争议', harmonious: '选三个社区试点议事规则', delay: '只发指导意见让街道自行协调', returnInfo: '各社区议事参与、收费争议和街道执行口径' },
        { key: 'charity', project: 'mca-relief', object: '慈善捐赠定向使用', actor: '未获资助的困难家庭', opponent: '捐赠企业与慈善组织', resource: '捐赠资金与资助名额', sticking: '捐赠意愿与公平分配边界', evaluation: '捐赠公开和受益公平', redline: '定向输送关系户', robust: '公开捐赠条件并按困难程度排序，得罪捐赠方', aggressive: '暂停涉事慈善项目并全面核查', harmonious: '保留合法定向部分，其余进入公开池', delay: '等慈善组织自查报告', returnInfo: '捐赠方是否撤资、受助名单公示和投诉变化' },
        { key: 'disability', project: 'mca-relief', object: '残疾人补贴与无障碍改造', actor: '残疾人家庭', opponent: '基层经办与施工单位', resource: '补贴名额与改造资金', sticking: '证件资格、实际需求与施工质量', evaluation: '补贴精准和改造可用率', redline: '注销资格继续领补', robust: '资格与需求双核后排序改造', aggressive: '先停注销资格补贴再处理申诉', harmonious: '分片改造并保留申诉通道', delay: '维持现有发放和改造顺序', returnInfo: '停补申诉、无障碍设施实际使用和施工返工' },
        { key: 'veterans', project: 'mca-relief', object: '退役军人安置岗位', actor: '待安置退役军人', opponent: '接收单位', resource: '安置岗位与优抚资金', sticking: '评分规则与岗位适配', evaluation: '安置率和信访量', redline: '暗箱指定岗位', robust: '公开评分并为落选者对接岗位', aggressive: '优先最困难一人并承担规则争议', harmonious: '协调多家单位共同分担岗位', delay: '暂缓安置等下一批岗位', returnInfo: '接收单位到岗、落选者信访和岗位适配反馈' },
        { key: 'marriage-adoption', project: 'mca-relief', object: '婚姻收养登记积压', actor: '等待登记的家庭', opponent: '基层初审单位', resource: '登记审核力量与统一口径', sticking: '材料口径与儿童利益审查', evaluation: '积压量和登记差错', redline: '绕过监护与收养审查', robust: '统一口径逐户复核并说明救济渠道', aggressive: '先办材料齐全户，积压争议后置', harmonious: '联合司法街道逐户补件', delay: '继续等上级细则', returnInfo: '积压户办结、补件争议和儿童监护复核结果' },
        { key: 'funeral', project: 'mca-community', object: '殡葬减免与收费', actor: '治丧群众', opponent: '殡葬服务机构', resource: '惠民减免资金与监管权', sticking: '减免项目被打包收费', evaluation: '退费率和投诉量', redline: '强制消费和减免落空', robust: '逐项退费并公开价目，得罪机构', aggressive: '停业整顿涉事机构，接受服务供给压力', harmonious: '约谈机构限期自查退费', delay: '等价格部门统一检查', returnInfo: '退费到账、机构价目公示和新的打包收费投诉' },
        { key: 'social-org', project: 'mca-community', object: '社会组织年报与项目落地', actor: '服务对象', opponent: '社会组织负责人', resource: '登记监管与购买服务名额', sticking: '年报好看但项目未落地', evaluation: '组织活跃度和项目履约', redline: '空转组织套取购买服务', robust: '按履约证据决定年检和购买服务资格', aggressive: '暂停问题组织购买服务并公开通报', harmonious: '限期整改并保留基层服务', delay: '先通过年检等下轮评估', returnInfo: '项目实际服务人数、组织整改和购买服务续约' },
        { key: 'children-women', project: 'mca-relief', object: '困境儿童与妇女家庭服务', actor: '困境儿童家庭', opponent: '基层服务机构', resource: '转介名额与家庭服务资金', sticking: '电话通知算服务还是实际到达', evaluation: '实际到达率和监护风险', redline: '泄露求助者信息', robust: '按实际到达和监护风险重新排序服务', aggressive: '暂停低效服务机构并追回资金', harmonious: '街道社区分片补访', delay: '维持电话回访口径', returnInfo: '家庭实际接受服务、监护风险和信息保密反馈' },
        { key: 'lottery', project: 'mca-care', object: '福彩公益金项目分配', actor: '养老救助项目申报单位', opponent: '争抢资金的部门和机构', resource: '福彩公益金', sticking: '公益用途与项目绩效', evaluation: '公益金使用绩效', redline: '公益金挪作一般支出', robust: '按受益人数和履约证据分配公益金', aggressive: '砍掉低效项目集中投养老救助', harmonious: '三类项目等比例保留', delay: '暂缓分配等待更多申报', returnInfo: '公益金项目开工、受益人数和低效项目退出情况' },
        { key: 'divisions', project: 'mca-community', object: '区划地名与地址服务', actor: '使用新地址的居民', opponent: '邮递医疗等服务单位', resource: '地名库与接口协调权', sticking: '新旧地名映射与服务连续性', evaluation: '地址识别差错率', redline: '未批准地名先行使用', robust: '核准映射并要求服务单位并行查询', aggressive: '限期切换新地名并通报滞后单位', harmonious: '新旧编码过渡期双轨运行', delay: '等各单位自行更新目录', returnInfo: '地址误投、医疗邮递目录更新和居民投诉' }
      ]
    },
    justice: {
      id: 'justice', name: '司法',
      toolbox: {
        money: ['法律援助经费', '公共法律服务购买资金', '社区矫正保障经费'], people: ['行政相对人', '法律援助申请人', '社区矫正对象', '律师公证鉴定从业者'],
        quotas: ['法律援助案件名额', '调解员与矫正社工力量', '合法性审查席位'],
        permits: ['律师公证鉴定监管', '规范性文件备案审查', '行政执法监督', '社区矫正执行'],
        evaluation: '行政复议纠错率、行政诉讼败诉率、执法监督整改和法律服务到达率',
        redlines: ['干预法院裁判', '以协调代替复议决定', '泄露矫正对象隐私', '逐利性执法背书'],
        opponents: ['被复议执法部门', '行政相对人', '律师公证鉴定机构', '乡镇司法所'],
        crossLineRole: '审合法性与执法边界',
        resources: ['合法性审查意见', '行政复议决定权', '执法监督权', '法律援助名额', '社区矫正力量'],
        chiefVerbs: ['定合法性口径', '决定复议纠错', '监督执法', '调法律服务资源', '督办', '协调', '请示'],
        deputyVerbs: ['分管复议应诉', '协调执法部门', '督办司法所', '提纠错方案', '请示领导'],
        innerVerbs: ['拟合法性意见', '把关复议文书', '拟执法监督清单', '督查下级', '请示'],
        staffVerbs: ['核卷宗证据', '拟复议意见', '记录调解', '汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '执法部门已按复议或合法性意见纠错，当事人确认救济结果',
          partial: '只纠正程序问题，实体争议和赔偿责任仍未定清',
          bad: '当事人转入行政诉讼或信访，执法部门公开质疑司法局口径',
          resubmit: '执法部门补齐卷宗后，争议集中到处罚依据是否充分',
          deferred: '等待期间执法决定继续执行，当事人损失和诉讼风险扩大' }
      },
      projects: [
        { id: 'justice-reconsideration', name: '行政争议实质化解', impact: 40, owner: '县司法局', beneficiaries: '行政相对人与执法部门',
          responsibility: 0.7, initial: { progress: 10, quality: 57, support: 54, legitimacy: 66, demand: 64 },
          nodeActions: ['复议纠错与执法培训同步推进', '先化解无争议争议保合法性', '集中撤销问题执法决定', '等待法院判决再统一口径'] },
        { id: 'justice-legal-service', name: '公共法律服务均等化', impact: 36, owner: '县司法局', beneficiaries: '困难群众与基层居民',
          responsibility: 0.66, initial: { progress: 12, quality: 56, support: 59, legitimacy: 62, demand: 67 },
          nodeActions: ['法律援助名额向乡镇倾斜并公开轮候', '先保值班律师和调解员到岗', '集中采购法律服务抢覆盖率', '维持现有站点等待经费'] },
        { id: 'justice-corrections', name: '社区矫正与安置帮教衔接', impact: 34, owner: '县司法局', beneficiaries: '社区矫正对象与社区居民',
          responsibility: 0.68, initial: { progress: 9, quality: 55, support: 52, legitimacy: 63, demand: 60 },
          nodeActions: ['矫正社工与就业帮扶同步补齐', '分级监管保重点对象不脱管', '集中排查并从严处置违规', '维持打卡监管等待人员补充'] }
      ],
      domains: [
        { key: 'reconsideration', project: 'justice-reconsideration', object: '行政复议纠错', actor: '被处罚的经营户', opponent: '作出处罚的执法部门', resource: '复议决定权与卷宗审查力量', sticking: '处罚依据与程序瑕疵', evaluation: '复议纠错率和诉讼败诉率', redline: '以协调代替复议决定', robust: '依法撤销或变更问题处罚并培训执法部门，得罪执法部门', aggressive: '集中撤销同类处罚并通报责任单位', harmonious: '先纠程序问题，实体争议调解化解', delay: '延长审查等待执法部门补证', returnInfo: '当事人是否撤诉、执法部门整改和同类处罚复发' },
        { key: 'litigation', project: 'justice-reconsideration', object: '行政应诉败诉风险', actor: '起诉政府的当事人', opponent: '被诉行政机关', resource: '应诉统筹与合法性意见', sticking: '答复材料与原始卷宗不一致', evaluation: '行政诉讼败诉率', redline: '干预法院裁判', robust: '如实补正卷宗并提前纠错，不干预法院', aggressive: '要求被诉机关负责人出庭并公开整改', harmonious: '诉前调解无争议部分', delay: '等法院开庭再统一答复口径', returnInfo: '法院裁判、调解履行和被诉机关整改结果' },
        { key: 'legality-review', project: 'justice-reconsideration', object: '重大决策合法性审查', actor: '受决策影响的群众和企业', opponent: '起草决策的业务部门', resource: '合法性审查意见', sticking: '决策程序与权限边界', evaluation: '重大决策合法性审查覆盖率', redline: '未审先定和越权决策', robust: '退回补齐程序后出具合法性意见，得罪业务部门', aggressive: '公开通报未审先定并暂停实施', harmonious: '先审无争议部分，争议条款试点', delay: '暂缓出具意见等待领导协调', returnInfo: '决策是否补程序、争议条款修改和实施投诉' },
        { key: 'enforcement-supervision', project: 'justice-reconsideration', object: '逐利性罚款执法监督', actor: '被罚款的小商户', opponent: '基层执法队伍', resource: '执法监督与案卷评查权', sticking: '罚款指标与执法裁量', evaluation: '执法案卷合格率', redline: '为逐利执法背书', robust: '抽查案卷退还违规罚款并调整裁量基准', aggressive: '暂停问题执法队伍处罚权限', harmonious: '执法部门自查加司法局复核', delay: '等上级执法监督检查', returnInfo: '退罚款到账、商户投诉和执法裁量复发' },
        { key: 'legal-aid', project: 'justice-legal-service', object: '法律援助名额分配', actor: '等待援助的困难当事人', opponent: '承办律师与乡镇司法所', resource: '法律援助经费与律师名额', sticking: '案件难度与援助质量', evaluation: '法律援助到达率和满意度', redline: '援助案件走过场', robust: '按案件风险排序并公开轮候，得罪低质量承办律师', aggressive: '砍掉低质量援助机构集中保重点案件', harmonious: '值班律师先提供初步帮助', delay: '维持现有排队顺序', returnInfo: '受援人案件进展、律师履约和轮候投诉' },
        { key: 'mediation', project: 'justice-legal-service', object: '人民调解协议履行', actor: '纠纷当事人', opponent: '拒绝履行的另一方', resource: '调解员力量与司法确认接口', sticking: '协商纪要与正式协议混淆', evaluation: '调解协议履行率', redline: '强迫调解放弃救济', robust: '区分协议与纪要并引导司法确认', aggressive: '公开通报拒不履行方并联动执法', harmonious: '再次调解分期履行', delay: '等当事人自行协商', returnInfo: '协议履行金额、司法确认和纠纷是否转诉讼' },
        { key: 'corrections', project: 'justice-corrections', object: '社区矫正脱管风险', actor: '社区居民与矫正对象家属', opponent: '乡镇司法所', resource: '矫正社工与定位监管力量', sticking: '打卡正常但实际行踪不明', evaluation: '脱管漏管率', redline: '泄露矫正对象隐私', robust: '分级核查行踪并补就业帮扶，不公开隐私', aggressive: '集中排查并从严处置违规对象', harmonious: '司法所与社区网格共同走访', delay: '维持打卡监管等待人员补充', returnInfo: '重点对象行踪、就业帮扶和社区投诉' },
        { key: 'lawyers', project: 'justice-legal-service', object: '律师公证鉴定行业监管', actor: '办事群众', opponent: '律师公证鉴定机构', resource: '行业监管与惩戒建议权', sticking: '执业范围与文书质量', evaluation: '行业投诉和惩戒整改', redline: '无资格执业', robust: '按执业范围核查文书并暂停问题业务', aggressive: '集中通报惩戒问题机构', harmonious: '行业协会自查加司法局抽查', delay: '等投诉积累后统一检查', returnInfo: '机构整改、文书返工和当事人投诉变化' },
        { key: 'rulemaking', project: 'justice-reconsideration', object: '规范性文件备案审查', actor: '受文件影响的企业群众', opponent: '文件制定部门', resource: '备案审查意见', sticking: '文件增设义务是否越权', evaluation: '备案审查纠错率', redline: '红头文件代替法规', robust: '提出审查意见要求修改越权条款，得罪制定部门', aggressive: '暂停执行问题文件并公开说明', harmonious: '先修改无争议条款，争议条款论证', delay: '暂缓审查等待制定部门解释', returnInfo: '文件修改、已执行事项纠正和企业投诉' },
        { key: 'public-service', project: 'justice-legal-service', object: '乡镇公共法律服务站点', actor: '乡镇居民', opponent: '乡镇政府与服务机构', resource: '购买服务资金与值班律师', sticking: '站点挂牌但无人值班', evaluation: '基层法律服务到达率', redline: '空转站点套取购买服务', robust: '按实际咨询和办案量续约站点', aggressive: '撤掉空转站点集中到中心镇', harmonious: '巡回服务覆盖偏远乡镇', delay: '维持挂牌等待年度评估', returnInfo: '站点值班、咨询办结和偏远乡镇覆盖' },
        { key: 'rehabilitation', project: 'justice-corrections', object: '戒毒与出所安置衔接', actor: '出所人员家属', opponent: '接收社区与帮扶机构', resource: '安置帮教名额与社工力量', sticking: '移交签收与实际服务脱节', evaluation: '出所人员服务接续率', redline: '泄露戒毒隐私', robust: '逐人核实接收服务并保护隐私', aggressive: '通报拒收社区并限期落实', harmonious: '社区与家属共同制定帮扶计划', delay: '等接收单位自行联系', returnInfo: '出所人员就业、复吸风险和社区接收反馈' },
        { key: 'legal-education', project: 'justice-legal-service', object: '普法责任与执法释法', actor: '被执法群众', opponent: '只发传单的执法部门', resource: '普法考核与释法培训', sticking: '宣传次数与实际理解脱节', evaluation: '普法到达和执法投诉', redline: '以普法代替依法执法', robust: '把释法质量纳入执法部门考核', aggressive: '通报只做形式普法的部门', harmonious: '执法现场同步释法试点', delay: '维持发传单和讲座口径', returnInfo: '群众理解、执法投诉和部门释法整改' }
      ]
    },
    fin: {
      id: 'fin', name: '财政',
      toolbox: {
        money: ['县级预算盘子', '国库库款', '转移支付', '政府债券与债务额度'], people: ['预算单位', '工资与民生保障对象', '政府采购供应商', '债务债权人'],
        quotas: ['预算指标', '采购计划', '债务限额', '绩效评价名额'],
        permits: ['预算追加审核', '国库集中支付', '政府采购监督', '国有资产处置审核'],
        evaluation: '预算执行率、库款保障、债务风险、采购质疑和绩效评价结果运用',
        redlines: ['无预算拨款', '隐性债务', '截留挪用专项资金', '先上车后补票'],
        opponents: ['申请追加的预算单位', '项目主管部门', '采购代理与供应商', '融资平台'],
        crossLineRole: '审预算来源与拨付条件',
        resources: ['预算指标', '国库库款', '债务限额', '采购监督权', '绩效评价结果'],
        chiefVerbs: ['定预算盘子', '审拨付条件', '控债务', '压低效支出', '督办', '协调', '请示'],
        deputyVerbs: ['分管预算执行', '协调预算单位', '督办采购绩效', '提压减方案', '请示领导'],
        innerVerbs: ['拟预算方案', '把关拨付依据', '拟绩效口径', '督查单位', '请示'],
        staffVerbs: ['核预算指标', '核拨付凭证', '拟审核意见', '汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '预算单位已按新指标执行，库款和项目进度同步恢复',
          partial: '只保住了工资民生，项目尾款和采购付款仍卡在指标',
          bad: '预算单位停工或供应商索赔，隐性欠款被审计和舆情同时盯上',
          resubmit: '单位补齐绩效和合同依据后，争议集中到追加规模',
          deferred: '等待期间库款更紧，债务到期和工资保障同时逼近' }
      },
      projects: [
        { id: 'fin-budget', name: '预算绩效与零基预算改革', impact: 42, owner: '县财政局', beneficiaries: '全县预算单位与群众',
          responsibility: 0.72, initial: { progress: 11, quality: 58, support: 53, legitimacy: 65, demand: 63 },
          nodeActions: ['砍低效项目并公开绩效结果', '先保工资民生再压一般支出', '全面零基重编预算', '维持基数预算等待财力恢复'] },
        { id: 'fin-debt', name: '政府债务风险化解', impact: 44, owner: '县财政局', beneficiaries: '全县财政与债权人',
          responsibility: 0.74, initial: { progress: 8, quality: 56, support: 50, legitimacy: 64, demand: 66, debt: 28, risk: 30 },
          nodeActions: ['置换高息债务并压新增项目', '先保到期本息再谈展期', '举新债保全部项目进度', '拖欠工程款等待土地收入'] },
        { id: 'fin-treasury', name: '国库集中支付与采购绩效', impact: 34, owner: '县财政局', beneficiaries: '预算单位与供应商',
          responsibility: 0.66, initial: { progress: 14, quality: 59, support: 56, legitimacy: 63, demand: 61 },
          nodeActions: ['支付时限与采购绩效同步公开', '先保中小供应商账款', '集中清退低效采购项目', '维持人工审核等待系统升级'] }
      ],
      domains: [
        { key: 'budget-balance', project: 'fin-budget', object: '预算收支缺口', actor: '工资民生保障对象', opponent: '申请追加的预算单位', resource: '县级预算盘子', sticking: '保工资民生还是保工程项目', evaluation: '预算平衡和执行率', redline: '无预算拨款', robust: '保工资民生砍低效项目，得罪预算单位', aggressive: '全面压减一般支出并冻结新增项目', harmonious: '各单位等比例压减', delay: '先拖欠项目尾款等待收入', returnInfo: '工资民生保障、项目停工和单位追加申请变化' },
        { key: 'treasury-cash', project: 'fin-treasury', object: '国库库款调度', actor: '等待拨款的民生单位', opponent: '抢先申请支付的项目单位', resource: '国库库款', sticking: '支付顺序与库款安全线', evaluation: '库款保障倍数', redline: '超库款拨付', robust: '按工资民生债务项目顺序公开调度', aggressive: '冻结非急需支付保库款', harmonious: '分批支付并协商供应商账期', delay: '谁催得急先付谁', returnInfo: '库款余额、工资到账和供应商催款变化' },
        { key: 'debt-maturity', project: 'fin-debt', object: '政府债务到期安排', actor: '债权人与项目承建单位', opponent: '融资平台和项目主管部门', resource: '债务限额与置换额度', sticking: '到期本息与新增项目冲突', evaluation: '债务率和逾期风险', redline: '隐性债务和违规担保', robust: '置换高息债务并压新增项目，得罪主管部门', aggressive: '冻结全部非民生项目保偿债', harmonious: '与债权人协商展期并分批偿还', delay: '拖欠工程款等待土地收入', returnInfo: '债务展期、工程款拖欠和新增隐性债务线索' },
        { key: 'procurement', project: 'fin-treasury', object: '政府采购中标争议', actor: '落标供应商', opponent: '采购单位与代理机构', resource: '采购监督权与支付指标', sticking: '评审标准与中标结果一致性', evaluation: '采购质疑投诉率', redline: '围标串标和先采购后补手续', robust: '暂停支付并复核评审，得罪采购单位', aggressive: '废标重采并通报代理机构', harmonious: '先采购无争议部分', delay: '等合同履行后再处理质疑', returnInfo: '质疑处理、重新采购进度和供应商索赔' },
        { key: 'performance', project: 'fin-budget', object: '预算绩效评价结果运用', actor: '项目受益群众', opponent: '低效项目主管部门', resource: '绩效评价结果与下年指标', sticking: '花钱进度与实际效果脱节', evaluation: '绩效结果与预算挂钩率', redline: '绩效造假', robust: '按绩效砍下年指标并公开，得罪主管部门', aggressive: '清退低效项目收回资金', harmonious: '保留项目但限期整改', delay: '绩效评价只归档不运用', returnInfo: '低效项目退出、资金收回和受益效果变化' },
        { key: 'public-assets', project: 'fin-budget', object: '行政事业单位国有资产处置', actor: '使用资产的单位职工', opponent: '申请低价处置的单位', resource: '资产处置审核权', sticking: '评估价格与闲置资产利用', evaluation: '资产盘活率', redline: '低价处置国有资产', robust: '公开评估拍卖并盘活闲置资产', aggressive: '集中收回闲置资产统一调配', harmonious: '单位间调剂使用', delay: '维持闲置等待处置时机', returnInfo: '资产拍卖收入、调剂使用和低价处置线索' },
        { key: 'social-funds', project: 'fin-budget', object: '社保基金财政补助', actor: '参保群众', opponent: '社保经办与主管部门', resource: '社保财政补助指标', sticking: '基金缺口与补助责任', evaluation: '社保待遇按时足额发放', redline: '挪用社保基金', robust: '按精算缺口补助并压经办浪费', aggressive: '冻结非待遇支出保发放', harmonious: '分期补助并协商扩面征缴', delay: '拖欠补助等待上级转移支付', returnInfo: '待遇发放、基金结余和经办整改' },
        { key: 'non-tax', project: 'fin-treasury', object: '非税收入与票据退付', actor: '缴费企业群众', opponent: '执收单位', resource: '非税票据与退付指标', sticking: '重复缴款与退付范围', evaluation: '非税收入规范率', redline: '乱收费和票款不一致', robust: '查重后依法退付并纠正票据', aggressive: '暂停问题执收项目', harmonious: '先退无争议重复缴款', delay: '等执收单位自查', returnInfo: '退付到账、重复票据和乱收费投诉' },
        { key: 'emergency-funds', project: 'fin-treasury', object: '应急支出与补助结算', actor: '受灾群众', opponent: '申请应急资金的部门', resource: '应急预备费与库款', sticking: '先拨付救灾还是先核清单', evaluation: '应急资金到达速度和审计问题', redline: '截留挪用救灾资金', robust: '先拨急需部分并同步公开清单', aggressive: '冻结非救灾支出保应急', harmonious: '部门垫付后财政结算', delay: '等清单齐全再拨付', returnInfo: '救灾物资到达、资金清单和审计疑点' },
        { key: 'accounting', project: 'fin-budget', object: '决算会计口径纠错', actor: '使用决算报告的决策者', opponent: '报送单位财务人员', resource: '会计监督与决算审核权', sticking: '代管款与自有收入混列', evaluation: '决算差错率', redline: '虚增收入', robust: '拆分资金归属并重报决算，得罪报送单位', aggressive: '通报虚增收入单位并扣指标', harmonious: '先更正重大差错', delay: '维持口径等审计发现', returnInfo: '决算重报、收入虚增纠正和审计反馈' },
        { key: 'financial-capital', project: 'fin-debt', object: '财政出资权益与股利', actor: '国有企业职工', opponent: '申请提取股利的经营主体', resource: '财政出资人审核权', sticking: '未兑现股利与可用资金混淆', evaluation: '国有资本收益收缴率', redline: '把权益当现金预算', robust: '只确认已到账有决议的收益', aggressive: '清退低效出资并收回资金', harmonious: '分期收缴并保留企业运转', delay: '把预计股利列入预算平衡', returnInfo: '股利到账、企业运转和出资退出进度' },
        { key: 'transfer-payment', project: 'fin-budget', object: '上级转移支付配套', actor: '项目受益乡镇', opponent: '要求县级全额配套的主管部门', resource: '转移支付与县级配套指标', sticking: '配套比例与县级财力', evaluation: '转移支付执行率', redline: '虚假配套和资金闲置', robust: '按财力分档配套并公开项目排序', aggressive: '放弃低效转移支付项目', harmonious: '乡镇与县级共同分担配套', delay: '先申报后想配套办法', returnInfo: '转移支付到账、配套落实和资金闲置情况' }
      ]
    },
    org: {
      id: 'org', name: '组织部',
      toolbox: {
        money: ['干部教育培训经费', '基层组织建设经费', '人才引进补助'], people: ['县管干部', '公务员与事业人员', '基层组织书记', '引进人才'],
        quotas: ['领导职数', '机构编制', '公务员招录名额', '培训与挂职名额'],
        permits: ['干部考察任免程序', '机构编制审核', '公务员招录与调配', '个人有关事项核查'],
        evaluation: '干部选任质量、编制使用效益、考核区分度、基层组织覆盖与群众满意度',
        redlines: ['带病提拔', '跑官要官和说情打招呼', '超职数超编制配备', '考核造假与档案造假'],
        opponents: ['推荐单位主要领导', '被考察干部及关系人', '要求增编的部门', '乡镇街道组织'],
        crossLineRole: '核干部程序、编制职数与考核责任',
        resources: ['干部考察任免程序', '机构编制与领导职数', '年度考核结果', '公务员招录调配', '基层组织建设督导'],
        chiefVerbs: ['定考察方案', '提出任免建议', '核编制职数', '定考核口径', '督办组织建设', '协调常委', '请示书记'],
        deputyVerbs: ['分管干部考察', '协调推荐单位', '督办编制考核', '提人选方案', '请示部长'],
        innerVerbs: ['拟考察方案', '把关干部档案', '拟编制调整建议', '督查基层组织', '请示'],
        staffVerbs: ['核干部档案', '记录考察谈话', '核对编制台账', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '考察程序和任免建议已按新口径办结，相关单位确认干部到岗与编制落位',
          partial: '只解决了程序材料，人选适配、编制来源或考核结果运用仍未定清',
          bad: '被调整干部和推荐单位质疑程序公正，说情与信访同时找上门',
          resubmit: '推荐单位补齐考察材料后，争议集中到人选条件和职数来源',
          deferred: '等待期间岗位空缺和基层组织软弱问题扩大，干部思想波动加剧' }
      },
      projects: [
        { id: 'org-cadre', name: '干部选任质量与梯队建设', impact: 44, owner: '县委组织部', beneficiaries: '全县干部队伍与服务群众',
          responsibility: 0.74, initial: { progress: 10, quality: 58, support: 52, legitimacy: 66, demand: 65 },
          nodeActions: ['考察核实与人选适配同步把关', '先补关键岗位空缺再优化梯队', '集中调整干部抢换届进度', '维持现有人选等待更合适时机'] },
        { id: 'org-establishment', name: '机构编制与职数规范运行', impact: 36, owner: '县委组织部', beneficiaries: '全县机关事业单位',
          responsibility: 0.7, initial: { progress: 12, quality: 57, support: 50, legitimacy: 64, demand: 62 },
          nodeActions: ['严控总量并盘活空编支持一线', '先保民生执法岗位再压机关增编', '集中核销超编混编问题', '暂缓调整等待机构改革'] },
        { id: 'org-evaluation', name: '考核评价与基层组织建设', impact: 38, owner: '县委组织部', beneficiaries: '乡镇街道与基层组织',
          responsibility: 0.68, initial: { progress: 11, quality: 56, support: 55, legitimacy: 63, demand: 64 },
          nodeActions: ['考核结果与干部使用真正挂钩', '先整顿软弱涣散基层组织', '集中排名通报压实责任', '维持现有考核口径观察'] }
      ],
      domains: [
        { key: 'cadre-selection', project: 'org-cadre', object: '关键岗位人选考察', actor: '岗位空缺单位干部群众', opponent: '推荐单位主要领导与关系人', resource: '考察谈话与任免建议权', sticking: '人选能力口碑与岗位适配不一致', evaluation: '干部选任质量', redline: '带病提拔和说情打招呼', robust: '扩大考察范围核实争议后提出任免建议，得罪推荐领导', aggressive: '否决争议人选并通报推荐单位', harmonious: '先安排主持工作观察适配再正式任命', delay: '暂缓考察等待人选争议自行平息', returnInfo: '考察谈话新情况、人选到岗表现和说情信访变化', quantity: '涉及1个关键岗位和多名考察对象' },
        { key: 'cadre-inspection', project: 'org-cadre', object: '干部个人有关事项核查', actor: '被核查干部家属', opponent: '瞒报漏报的被核查干部', resource: '个人事项报告与核查比对', sticking: '报告内容与核查结果不一致', evaluation: '个人事项填报一致率', redline: '瞒报漏报后仍带病提拔', robust: '逐项核实并按规定处理瞒报，得罪被核查干部', aggressive: '集中通报瞒报干部并冻结提拔', harmonious: '先补报说明，重大不一致再核查处理', delay: '暂存核查结果等待干部自行说明', returnInfo: '补报说明、核查一致率和处理结果反馈', quantity: '涉及一批县管干部的报告核查' },
        { key: 'establishment-quota', project: 'org-establishment', object: '机构编制与领导职数', actor: '一线缺编单位', opponent: '要求增编增职的机关部门', resource: '编制总量与领导职数', sticking: '总量严控与一线缺人冲突', evaluation: '编制使用效益', redline: '超职数超编制配备', robust: '盘活空编优先一线并严控机关增编，得罪申请部门', aggressive: '集中核销超编混编并冻结新增职数', harmonious: '部门间调剂编制先解一线急需', delay: '维持现有编制等待机构改革', returnInfo: '空编盘活、超编核销和一线到岗情况', quantity: '涉及多个部门的编制与职数申请' },
        { key: 'assessment', project: 'org-evaluation', object: '年度考核结果运用', actor: '实绩突出但排名靠后的干部', opponent: '考核排名靠前的单位负责人', resource: '考核等次与干部使用建议', sticking: '考核分数与实际工作成效脱节', evaluation: '考核区分度和结果运用率', redline: '考核造假和轮流坐庄', robust: '按实绩校正考核并与干部使用挂钩，得罪排名单位', aggressive: '公开考核短板并约谈末位单位', harmonious: '保留等次但把短板纳入整改清单', delay: '考核只归档不运用', returnInfo: '考核校正、干部使用和末位单位整改', quantity: '涉及全县单位年度考核等次' },
        { key: 'civil-service', project: 'org-cadre', object: '公务员招录与调配', actor: '等待招录调配的年轻干部', opponent: '要求定向照顾的用人单位', resource: '招录名额与调配程序', sticking: '岗位需求与公平招录边界', evaluation: '招录公平和岗位适配', redline: '萝卜招聘和违规调配', robust: '公开岗位条件并按程序招录调配，得罪用人单位', aggressive: '取消问题岗位并通报责任单位', harmonious: '先调配无争议岗位，争议岗位重新论证', delay: '暂缓招录等待岗位条件调整', returnInfo: '招录报名、调配到岗和公平性质疑', quantity: '涉及一批招录与调配岗位' },
        { key: 'grassroots-party', project: 'org-evaluation', object: '软弱涣散基层组织整顿', actor: '村社区组织成员与群众', opponent: '不愿配合整顿的基层书记', resource: '基层组织建设经费与督导力量', sticking: '组织生活形式化与书记能力不足', evaluation: '基层组织覆盖和群众满意度', redline: '以台账代替组织建设', robust: '派驻指导并按实绩调整不胜任书记', aggressive: '集中整顿并通报排名靠后组织', harmonious: '结对帮扶先补组织生活短板', delay: '维持现有整顿名单观察', returnInfo: '组织生活实际开展、书记调整和群众反馈', quantity: '涉及多个村社区基层组织' },
        { key: 'cadre-training', project: 'org-cadre', object: '干部培训与挂职锻炼', actor: '年轻干部', opponent: '不愿放人的原单位', resource: '培训与挂职名额', sticking: '培训名额分配与岗位锻炼实效', evaluation: '干部能力提升和挂职成效', redline: '培训名额照顾关系户', robust: '按岗位短板分配培训挂职名额，得罪原单位', aggressive: '取消低效培训并集中选派一线挂职', harmonious: '分批培训并保留单位运转力量', delay: '暂缓选派等待工作空档', returnInfo: '培训到课、挂职单位评价和干部成长反馈', quantity: '涉及一批培训与挂职名额' },
        { key: 'rotation', project: 'org-cadre', object: '重点岗位干部交流轮岗', actor: '长期在同一岗位的干部', opponent: '不愿交流的部门负责人', resource: '干部交流建议与岗位空缺', sticking: '岗位熟悉度与廉政风险平衡', evaluation: '重点岗位轮岗覆盖率', redline: '长期不交流形成利益固化', robust: '按年限和风险推动重点岗位交流，得罪部门负责人', aggressive: '集中交流超期任职干部', harmonious: '先交流风险最高岗位', delay: '维持现有岗位安排等待换届', returnInfo: '交流到岗、工作交接和廉政风险变化', quantity: '涉及多个重点岗位干部' },
        { key: 'archives', project: 'org-cadre', object: '干部人事档案审核', actor: '拟提拔干部', opponent: '档案材料不齐的推荐单位', resource: '档案审核与任前把关', sticking: '三龄两历记载不一致', evaluation: '档案审核差错率', redline: '档案造假后仍任用', robust: '逐卷核实不一致记载后提出任用建议', aggressive: '冻结问题档案干部提拔并追责', harmonious: '先补齐原始证明再进入考察', delay: '暂缓审核等待单位补材料', returnInfo: '档案补证、年龄工龄认定和提拔程序进展', quantity: '涉及一批拟提拔干部档案' },
        { key: 'talent', project: 'org-cadre', object: '人才引进与编制保障', actor: '引进人才与用人企业', opponent: '要求优先保障的部门', resource: '人才编制与补助名额', sticking: '人才待遇承诺与编制总量冲突', evaluation: '人才到岗率和留存率', redline: '虚假承诺人才待遇', robust: '按产业需求排序保障编制待遇，得罪申请部门', aggressive: '砍掉低效人才项目集中保急需人才', harmonious: '分期兑现待遇并保留引进通道', delay: '暂缓兑现等待编制空缺', returnInfo: '人才到岗、待遇兑现和企业留存反馈', quantity: '涉及一批引进人才编制待遇' },
        { key: 'party-fees', project: 'org-evaluation', object: '组织经费收缴与基层组织建设经费', actor: '基层组织成员', opponent: '经费使用不规范的基层组织', resource: '组织经费分配', sticking: '经费下拨与实际活动脱节', evaluation: '组织建设经费使用绩效', redline: '截留挪用组织经费', robust: '按活动实效分配经费并公开使用情况', aggressive: '收回低效组织建设经费并通报', harmonious: '保留基本经费，增量与活动挂钩', delay: '维持平均分配等待审计', returnInfo: '经费到账、活动实际开展和组织成员反馈', quantity: '涉及全县基层组织经费' },
        { key: 'discipline-education', project: 'org-evaluation', object: '干部监督与提醒函询', actor: '被提醒干部', opponent: '不愿配合监督的单位负责人', resource: '提醒函询与组织监督', sticking: '苗头问题与正式处理边界', evaluation: '干部监督问题整改率', redline: '以提醒代替应处理问题', robust: '提醒函询并跟踪整改，线索按程序移交', aggressive: '集中约谈问题单位负责人', harmonious: '谈心谈话先纠苗头问题', delay: '暂存问题线索等待更多证据', returnInfo: '干部说明、整改结果和问题是否转纪委', quantity: '涉及一批苗头性干部问题' }
      ]
    },
    prop: {
      id: 'prop', name: '宣传部',
      toolbox: {
        money: ['宣传文化专项资金', '出版广电扶持资金', '基层文化服务经费'], people: ['新闻媒体从业者', '出版广电机构', '文化工作者', '基层群众'],
        quotas: ['重大主题宣传版面', '出版选题与播出时段', '文化项目扶持名额'],
        permits: ['新闻发布口径审核', '出版物与广播电视监管', '版权登记与侵权查处协调', '意识形态阵地管理'],
        evaluation: '舆论引导效果、重大主题宣传到达率、出版广电阵地安全、群众文化满意度',
        redlines: ['压制真实信息造成舆情反噬', '意识形态阵地失守', '盗版侵权放任', '虚假宣传和造假典型'],
        opponents: ['抢发消息的自媒体', '出版广电机构', '业务部门负责人', '版权权利人'],
        crossLineRole: '定宣传口径与阵地边界',
        resources: ['新闻发布口径', '宣传阵地与版面时段', '出版版权广电监管', '重大主题宣传组织', '舆情研判'],
        chiefVerbs: ['定宣传口径', '组织重大宣传', '管出版广电阵地', '研判舆情', '督办意识形态', '协调常委', '请示书记'],
        deputyVerbs: ['分管新闻出版', '协调媒体机构', '督办舆情处置', '提口径方案', '请示部长'],
        innerVerbs: ['拟宣传口径', '把关新闻稿件', '拟阵地管理方案', '督查下级', '请示'],
        staffVerbs: ['核新闻事实', '记录舆情线索', '核对版权材料', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '宣传口径和阵地管理已按新方案执行，媒体与群众反馈趋稳',
          partial: '只稳住了主流媒体，自媒体传播和基层阵地仍有盲区',
          bad: '口径前后不一致引发二次舆情，业务部门与媒体互相推责',
          resubmit: '业务部门补齐事实材料后，争议集中到发布时间和定性表述',
          deferred: '等待期间谣言扩散，出版广电问题内容继续传播' }
      },
      projects: [
        { id: 'prop-public-opinion', name: '舆论引导与重大主题宣传', impact: 42, owner: '县委宣传部', beneficiaries: '全县群众与媒体',
          responsibility: 0.72, initial: { progress: 11, quality: 57, support: 54, legitimacy: 63, demand: 66 },
          nodeActions: ['事实核实与口径发布同步推进', '先回应群众关切再组织主题宣传', '集中宣传抢占舆论高地', '等待事实完全清楚再发声'] },
        { id: 'prop-publishing', name: '出版版权广电阵地治理', impact: 38, owner: '县委宣传部', beneficiaries: '读者观众与权利人',
          responsibility: 0.7, initial: { progress: 10, quality: 56, support: 52, legitimacy: 64, demand: 61 },
          nodeActions: ['出版版权广电问题清单化治理', '先保合法内容供给再整治违规', '集中查处盗版与违规播出', '维持现有监管等待上级部署'] },
        { id: 'prop-culture', name: '意识形态责任与文化供给', impact: 36, owner: '县委宣传部', beneficiaries: '基层群众与文化工作者',
          responsibility: 0.66, initial: { progress: 12, quality: 55, support: 57, legitimacy: 62, demand: 63 },
          nodeActions: ['意识形态责任与文化服务同步压实', '先补基层文化供给短板', '集中通报阵地管理问题', '维持现有文化活动安排'] }
      ],
      domains: [
        { key: 'public-opinion', project: 'prop-public-opinion', object: '突发事件舆情口径', actor: '关注事件的群众', opponent: '抢发消息的自媒体与业务部门', resource: '新闻发布口径与媒体协调', sticking: '事实未清与群众知情需求冲突', evaluation: '舆情处置时效和公信力', redline: '压制真实信息造成反噬', robust: '核实已确认事实后及时发布并滚动更新，得罪想压消息的部门', aggressive: '集中辟谣并约谈抢发账号', harmonious: '先发布已知事实，争议部分说明核查中', delay: '等待全部事实清楚再统一发声', returnInfo: '群众追问、谣言扩散和业务部门事实更新', quantity: '涉及一起突发事件的舆论传播' },
        { key: 'theme-campaign', project: 'prop-public-opinion', object: '重大主题宣传组织', actor: '基层群众', opponent: '只完成版面任务的媒体单位', resource: '宣传版面与基层宣讲力量', sticking: '宣传数量与实际到达脱节', evaluation: '主题宣传到达率', redline: '造假典型和形式主义宣传', robust: '按群众接受度组织宣传并核实到达效果', aggressive: '集中版面时段强推主题宣传', harmonious: '媒体宣传与基层宣讲分工推进', delay: '维持现有宣传节奏等待上级方案', returnInfo: '群众知晓度、媒体到达和基层宣讲反馈', quantity: '涉及全县重大主题宣传安排' },
        { key: 'press-release', project: 'prop-public-opinion', object: '新闻发布会口径审核', actor: '参会记者与群众', opponent: '不愿公开短板的业务部门', resource: '发布口径审核权', sticking: '公开透明与部门形象维护冲突', evaluation: '新闻发布公信力', redline: '发布虚假信息', robust: '如实发布问题与整改措施，得罪业务部门', aggressive: '公开通报部门短板并限期整改', harmonious: '先发布无争议事实，争议问题说明核查', delay: '推迟发布会等待部门统一口径', returnInfo: '记者追问、群众评价和部门整改公开', quantity: '涉及一场新闻发布会口径' },
        { key: 'publishing', project: 'prop-publishing', object: '出版物内容与发行监管', actor: '读者与学校', opponent: '违规出版发行机构', resource: '出版监管与发行检查', sticking: '内容合规与市场供给平衡', evaluation: '出版物阵地安全', redline: '违规出版物进入校园', robust: '下架问题出版物并补齐合法供给', aggressive: '集中查处违规出版发行机构', harmonious: '先隔离问题批次再逐项审查', delay: '等待上级出版检查部署', returnInfo: '问题出版物下架、合法供给和读者投诉', quantity: '涉及一批出版物发行检查' },
        { key: 'copyright', project: 'prop-publishing', object: '版权侵权与盗版治理', actor: '版权权利人', opponent: '盗版销售与传播主体', resource: '版权登记与侵权查处协调', sticking: '侵权证据与合法传播边界', evaluation: '版权保护和侵权查处率', redline: '放任盗版侵权', robust: '固定证据后协调查处并保护合法传播', aggressive: '集中打击盗版销售网络', harmonious: '先下架明显侵权内容，争议部分核权', delay: '等待权利人补齐权属证明', returnInfo: '侵权内容下架、权利人反馈和盗版复发', quantity: '涉及一批版权侵权线索' },
        { key: 'broadcasting', project: 'prop-publishing', object: '广播电视播出阵地管理', actor: '观众听众', opponent: '违规播出的广电机构', resource: '播出时段与节目监管', sticking: '节目收视与阵地安全冲突', evaluation: '广播电视阵地安全', redline: '违规节目播出', robust: '停播问题节目并补齐优质内容供给', aggressive: '集中整顿违规播出机构', harmonious: '先调整播出时段再审查节目内容', delay: '维持现有播出等待年度检查', returnInfo: '节目调整、观众反馈和违规复发', quantity: '涉及一批广播电视节目播出' },
        { key: 'ideology', project: 'prop-culture', object: '意识形态阵地责任落实', actor: '基层组织成员与群众', opponent: '阵地管理松懈的单位负责人', resource: '意识形态督导与通报', sticking: '责任清单与实际管理脱节', evaluation: '意识形态责任落实率', redline: '阵地失守后仍报平安', robust: '按阵地清单督查并约谈失职负责人', aggressive: '集中通报阵地管理问题单位', harmonious: '先补制度短板再逐项督查', delay: '维持现有责任清单观察', returnInfo: '阵地整改、单位责任落实和风险隐患变化', quantity: '涉及多个意识形态阵地单位' },
        { key: 'cultural-products', project: 'prop-culture', object: '文化产品扶持与精品创作', actor: '文化工作者与群众', opponent: '争抢扶持资金的创作主体', resource: '文化扶持资金与展演平台', sticking: '扶持分配与作品质量脱节', evaluation: '文化产品群众满意度', redline: '扶持资金照顾关系户', robust: '按作品质量和群众评价分配扶持，得罪申报主体', aggressive: '砍掉低效文化项目集中扶持精品', harmonious: '分档扶持保留基层创作', delay: '暂缓扶持等待更多作品申报', returnInfo: '作品展演、群众评价和扶持资金使用', quantity: '涉及一批文化扶持项目' },
        { key: 'online-rumor', project: 'prop-public-opinion', object: '网络谣言与自媒体传播', actor: '被谣言误导的群众', opponent: '造谣传谣账号', resource: '舆情研判与平台协调', sticking: '辟谣速度与事实核实冲突', evaluation: '谣言处置时效', redline: '以删帖代替事实回应', robust: '核实事实后公开辟谣并协调平台处置', aggressive: '集中约谈造谣账号并公开通报', harmonious: '先提示群众勿信，核实后完整回应', delay: '等待热度自然消退', returnInfo: '谣言传播范围、群众信任和平台处置结果', quantity: '涉及一批网络谣言传播' },
        { key: 'emergency-communication', project: 'prop-public-opinion', object: '应急信息发布与群众安抚', actor: '受灾受影响群众', opponent: '信息报送迟缓的业务部门', resource: '应急发布通道与媒体协调', sticking: '信息准确与发布速度冲突', evaluation: '应急信息到达率', redline: '迟报瞒报应急信息', robust: '滚动发布已核实信息并说明未知部分', aggressive: '通报迟报部门并接管信息发布', harmonious: '部门与宣传部联合发布分工核实', delay: '等待完整信息后一次性发布', returnInfo: '群众接收、恐慌情绪和部门报送速度', quantity: '涉及一次应急信息发布' },
        { key: 'external-publicity', project: 'prop-public-opinion', object: '对外宣传与城市形象传播', actor: '外来投资者与游客', opponent: '夸大宣传的项目单位', resource: '对外宣传渠道与素材审核', sticking: '形象包装与真实情况边界', evaluation: '对外宣传公信力', redline: '虚假宣传误导投资者', robust: '核实素材真实性后组织对外宣传，得罪项目单位', aggressive: '撤下夸大宣传并通报责任单位', harmonious: '先宣传已落地成果，规划部分标注进度', delay: '暂缓对外宣传等待项目落地', returnInfo: '投资者反馈、游客评价和虚假宣传投诉', quantity: '涉及一批对外宣传素材' },
        { key: 'grassroots-culture', project: 'prop-culture', object: '基层文化服务供给', actor: '乡镇社区群众', opponent: '空转的基层文化站点', resource: '基层文化经费与活动平台', sticking: '站点挂牌与实际活动脱节', evaluation: '基层文化服务到达率', redline: '文化经费空转套取', robust: '按实际活动和群众参与续拨经费', aggressive: '撤掉空转站点集中到中心乡镇', harmonious: '巡回文化服务覆盖偏远村社区', delay: '维持现有站点等待年度评估', returnInfo: '文化活动实际开展、群众参与和站点整改', quantity: '涉及多个基层文化站点' }
      ]
    },
    polaff: {
      id: 'polaff', name: '政法委员会',
      toolbox: {
        money: ['平安建设经费', '政法队伍教育整顿经费', '矛盾纠纷化解经费'], people: ['政法干警', '信访群众', '矛盾纠纷当事人', '基层网格员'],
        quotas: ['政法协调会议议题', '平安建设考核名额', '重点矛盾包案名额'],
        permits: ['政法工作统筹协调', '重大疑难案件协调程序', '政法队伍建设督导', '平安建设考核'],
        evaluation: '社会治安满意度、矛盾化解率、信访积案化解、政法队伍违纪违法率',
        redlines: ['干预个案裁判和侦查', '以协调代替法定程序', '压案不办', '政法队伍违纪违法包庇'],
        opponents: ['不愿配合协调的政法单位', '信访积案当事人', '涉案关系人', '乡镇街道负责人'],
        crossLineRole: '协调政法单位与平安建设责任',
        resources: ['政法协调会议', '平安建设考核', '矛盾包案督办', '政法队伍督导', '维稳统筹'],
        chiefVerbs: ['协调政法单位', '督办平安建设', '定协调程序', '压实维稳责任', '督办队伍建设', '协调常委', '请示书记'],
        deputyVerbs: ['分管平安建设', '协调政法单位', '督办矛盾化解', '提协调方案', '请示书记'],
        innerVerbs: ['拟协调方案', '把关会议材料', '拟平安考核口径', '督查基层', '请示'],
        staffVerbs: ['核矛盾台账', '记录协调会议', '核对信访材料', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '政法单位已按协调程序落实，矛盾当事人确认化解或进入法定程序',
          partial: '只明确了牵头单位，案件程序、信访诉求或队伍整改仍未落地',
          bad: '协调被指干预个案，信访群众和政法单位同时质疑程序',
          resubmit: '政法单位补齐程序材料后，争议集中到责任分工和法定边界',
          deferred: '等待期间矛盾升级，信访积案和治安风险继续累积' }
      },
      projects: [
        { id: 'polaff-safety', name: '平安建设与矛盾风险统筹', impact: 44, owner: '县委政法委员会', beneficiaries: '全县群众',
          responsibility: 0.72, initial: { progress: 11, quality: 57, support: 56, legitimacy: 63, demand: 67 },
          nodeActions: ['矛盾排查化解与平安考核同步压实', '先化解重点信访积案再扩面', '集中整治治安突出问题', '维持现有平安建设节奏'] },
        { id: 'polaff-team', name: '政法队伍建设与执法司法协调', impact: 40, owner: '县委政法委员会', beneficiaries: '政法干警与当事人',
          responsibility: 0.7, initial: { progress: 10, quality: 56, support: 51, legitimacy: 65, demand: 62 },
          nodeActions: ['队伍教育整顿与程序协调同步推进', '先纠执法司法衔接堵点', '集中通报队伍违纪违法问题', '等待上级教育整顿部署'] },
        { id: 'polaff-stability', name: '维稳应急与社会治安综合治理', impact: 38, owner: '县委政法委员会', beneficiaries: '全县群众与基层单位',
          responsibility: 0.68, initial: { progress: 9, quality: 55, support: 54, legitimacy: 62, demand: 65 },
          nodeActions: ['风险研判与应急处置预案同步完善', '先保重点时段和重点区域稳定', '集中清查治安隐患', '维持值班值守等待风险显现'] }
      ],
      domains: [
        { key: 'major-case-coordination', project: 'polaff-team', object: '重大疑难案件协调程序', actor: '案件当事人家属', opponent: '程序衔接不畅的政法单位', resource: '政法协调会议程序', sticking: '协调统筹与干预个案边界', evaluation: '案件程序衔接效率', redline: '干预个案裁判和侦查', robust: '只协调程序衔接和时限，不干预实体决定，得罪想走捷径的关系人', aggressive: '集中督办超期环节并通报责任单位', harmonious: '政法单位先沟通程序堵点再开协调会', delay: '等待办案单位自行衔接', returnInfo: '程序衔接进度、当事人反馈和干预质疑', quantity: '涉及一起重大疑难案件程序协调' },
        { key: 'petition-stability', project: 'polaff-safety', object: '信访积案包案化解', actor: '信访积案当事人', opponent: '推诿责任的责任单位', resource: '包案督办与平安考核', sticking: '诉求合理部分与历史遗留责任', evaluation: '信访积案化解率', redline: '压案不办和简单截访', robust: '逐案核实诉求并压实责任单位化解，得罪推诿单位', aggressive: '集中约谈积案责任单位负责人', harmonious: '先解决合理诉求，历史问题分步处理', delay: '维持包案名单等待政策变化', returnInfo: '当事人息诉、责任单位落实和重复信访变化', quantity: '涉及一批信访积案' },
        { key: 'public-safety', project: 'polaff-safety', object: '社会治安突出问题整治', actor: '辖区群众', opponent: '治安隐患场所经营者', resource: '平安建设考核与治安督导', sticking: '整治力度与经营秩序平衡', evaluation: '社会治安满意度', redline: '运动式整治后迅速反弹', robust: '按群众反映排序整治并建立长效巡查', aggressive: '集中清查治安隐患场所', harmonious: '公安与街道分片整治先保重点区域', delay: '维持日常巡查等待专项行动', returnInfo: '治安案件、群众满意度和隐患反弹', quantity: '涉及多个治安隐患区域' },
        { key: 'court-proc-coordination', project: 'polaff-team', object: '执法司法衔接堵点', actor: '案件当事人', opponent: '衔接推诿的政法单位', resource: '政法协调与流程督办', sticking: '证据移交与程序时限不一致', evaluation: '执法司法衔接效率', redline: '以协调代替法定程序', robust: '统一移交清单和时限，只协调程序不干预实体', aggressive: '通报超期移交单位并限期整改', harmonious: '先衔接无争议案件，争议程序逐项论证', delay: '等待上级衔接规范出台', returnInfo: '案件移交时限、当事人等待和程序争议', quantity: '涉及一批执法司法衔接案件' },
        { key: 'team-education', project: 'polaff-team', object: '政法队伍教育整顿', actor: '基层群众', opponent: '违纪违法政法干警', resource: '队伍督导与问题线索移交', sticking: '自查自纠与严肃处理边界', evaluation: '政法队伍违纪违法率', redline: '包庇队伍违纪违法', robust: '自查与核查结合，问题线索移交纪委，得罪涉事干警', aggressive: '集中通报队伍违纪违法典型', harmonious: '先教育整改，严重问题依法处理', delay: '维持日常教育等待上级部署', returnInfo: '干警自查、线索移交和群众满意度', quantity: '涉及全县政法队伍教育整顿' },
        { key: 'grid-governance', project: 'polaff-safety', object: '基层网格与矛盾排查', actor: '村社区居民', opponent: '网格工作形式化的乡镇街道', resource: '网格员力量与平安考核', sticking: '网格台账与实际排查脱节', evaluation: '矛盾排查发现率', redline: '以台账代替走访排查', robust: '按实际走访和矛盾发现考核网格', aggressive: '通报网格空转乡镇并约谈负责人', harmonious: '网格与社区民警联合走访先保重点户', delay: '维持现有网格台账口径', returnInfo: '矛盾发现、走访实际和居民反馈', quantity: '涉及全县基层网格排查' },
        { key: 'emergency-stability', project: 'polaff-stability', object: '群体性事件维稳处置协调', actor: '聚集群众', opponent: '诉求对应的责任部门', resource: '维稳统筹与应急协调', sticking: '群众诉求与现场秩序平衡', evaluation: '群体性事件处置效果', redline: '简单压制激化矛盾', robust: '现场倾听诉求并压实责任部门当场回应', aggressive: '集中清场并依法处置带头人员', harmonious: '选派代表协商，现场分流疏导', delay: '等待群众自行散去再处理诉求', returnInfo: '现场秩序、诉求回应和后续信访变化', quantity: '涉及一起群体性聚集风险' },
        { key: 'anti-gang', project: 'polaff-safety', object: '扫黑除恶与行业清源', actor: '受侵害群众商户', opponent: '涉黑涉恶关系网', resource: '线索协调与行业督导', sticking: '线索核查与行业监管衔接', evaluation: '涉黑涉恶线索办结率', redline: '压案不办和保护伞包庇', robust: '线索逐条核查并同步行业清源，得罪关系网', aggressive: '集中打击涉黑涉恶团伙', harmonious: '先整治行业乱象，刑事线索依法移交', delay: '暂存线索等待更多证据', returnInfo: '线索办结、行业整改和群众安全感', quantity: '涉及一批涉黑涉恶线索' },
        { key: 'minors-protection', project: 'polaff-safety', object: '未成年人保护与校园周边治理', actor: '学生家长', opponent: '校园周边违规经营者', resource: '平安校园考核与部门协调', sticking: '校园安全与经营秩序平衡', evaluation: '校园周边治安满意度', redline: '校园安全隐患长期不改', robust: '协调公安教育街道整治校园周边并长效巡查', aggressive: '集中清查校园周边违规场所', harmonious: '先整治最危险点位再逐步扩面', delay: '维持日常巡查等待开学检查', returnInfo: '校园周边案件、家长满意度和隐患整改', quantity: '涉及多所学校周边治理' },
        { key: 'political-security', project: 'polaff-stability', object: '政治安全风险研判', actor: '基层干部群众', opponent: '风险报送迟缓的单位', resource: '风险研判与信息统筹', sticking: '风险敏感性与信息准确性平衡', evaluation: '政治安全风险发现处置率', redline: '迟报瞒报重大风险', robust: '逐项研判风险并压实属地责任，不扩大化处理', aggressive: '集中排查重点风险并通报迟报单位', harmonious: '先核实信息真伪再分级处置', delay: '暂存风险信息等待进一步核实', returnInfo: '风险核实、属地处置和迟报整改', quantity: '涉及一批政治安全风险信息' },
        { key: 'legal-supervision', project: 'polaff-team', object: '执法司法监督协调', actor: '被执法群众', opponent: '执法不规范的政法单位', resource: '执法监督协调与考核', sticking: '监督纠错与办案独立边界', evaluation: '执法司法规范化水平', redline: '以监督名义干预个案', robust: '只监督程序规范，个案实体交办案单位', aggressive: '集中评查执法案卷并通报问题', harmonious: '先整改共性程序问题', delay: '等待上级执法监督检查', returnInfo: '案卷评查、程序整改和群众投诉', quantity: '涉及一批执法司法监督事项' },
        { key: 'mediation-system', project: 'polaff-safety', object: '矛盾纠纷多元化解体系', actor: '纠纷当事人', opponent: '推诿调解的基层单位', resource: '调解经费与包案督办', sticking: '调解成功率与协议履行脱节', evaluation: '矛盾纠纷化解率', redline: '强迫调解放弃救济', robust: '按协议履行考核调解并保留诉讼救济', aggressive: '通报调解空转单位并收回经费', harmonious: '人民调解与司法确认衔接推进', delay: '维持现有调解数量口径', returnInfo: '协议履行、纠纷转诉讼和当事人满意度', quantity: '涉及全县矛盾纠纷化解体系' }
      ]
    },
    superv: {
      id: 'superv', name: '纪律委员会/监察院',
      toolbox: {
        money: ['审查调查保障经费', '巡察工作经费', '廉政教育经费'], people: ['被审查调查对象', '举报群众', '巡察对象单位干部', '纪检监察干部'],
        quotas: ['问题线索处置名额', '初核与立案名额', '留置场所与审查力量', '巡察批次'],
        permits: ['谈话函询', '初步核实', '立案审查调查', '留置措施审批程序', '政务处分建议'],
        evaluation: '线索处置质效、案件查办质量、留置安全、巡察整改率、群众满意度',
        redlines: ['打听案情和说情干预', '办人情案关系案', '留置安全事故', '泄露审查调查秘密'],
        opponents: ['被审查对象关系人', '打听案情的领导干部', '巡察整改推诿单位', '举报不实的当事人'],
        crossLineRole: '查责任线索与纪律边界',
        resources: ['问题线索处置', '初核与审查调查力量', '谈话函询', '留置审批程序', '巡察整改督办'],
        chiefVerbs: ['定线索处置方向', '批准初核立案', '主持案件议事', '督办巡察整改', '协调委员会', '请示上级纪委'],
        deputyVerbs: ['筛分问题线索', '组织初核', '谈话函询', '提出处置建议', '督办整改', '请示书记'],
        innerVerbs: ['核查问题线索', '拟初核方案', '把关证据材料', '提出处置建议', '请示'],
        staffVerbs: ['核对线索证据', '记录谈话函询', '整理审查材料', '拟稿汇报', '留痕保密', '请示主管'],
        returnVocabulary: { delivered: '线索已按程序处置，证据链和处分建议经集体议事确认',
          partial: '只查清部分事实，责任定性、涉案金额或整改落实仍未闭环',
          bad: '打听案情和说情压力公开化，被审查对象串供或转移证据',
          resubmit: '承办室补齐证据后，争议集中到定性量纪和责任划分',
          deferred: '等待期间被审查对象串供毁证，举报群众继续上访' }
      },
      projects: [
        { id: 'superv-clues', name: '问题线索处置与初核质量', impact: 42, owner: '县纪律委员会/监察院', beneficiaries: '举报群众与干部队伍',
          responsibility: 0.72, initial: { progress: 11, quality: 58, support: 52, legitimacy: 66, demand: 64 },
          nodeActions: ['线索分类处置与初核质量同步把关', '先处置群众反映强烈线索', '集中清理积压问题线索', '暂存疑难线索等待证据'] },
        { id: 'superv-cases', name: '审查调查与留置安全规范', impact: 44, owner: '县纪律委员会/监察院', beneficiaries: '被审查对象与干部队伍',
          responsibility: 0.74, initial: { progress: 9, quality: 57, support: 49, legitimacy: 67, demand: 63, risk: 24 },
          nodeActions: ['证据链与留置安全同步规范', '先保重点案件质量再扩面', '集中查办典型案件形成震慑', '等待上级纪委指导再推进'] },
        { id: 'superv-inspection', name: '巡察整改与监督治理', impact: 38, owner: '县纪律委员会/监察院', beneficiaries: '巡察对象单位与群众',
          responsibility: 0.68, initial: { progress: 12, quality: 56, support: 54, legitimacy: 64, demand: 62 },
          nodeActions: ['巡察发现问题与整改督办同步压实', '先整改群众反映强烈问题', '集中通报巡察整改不力单位', '维持现有巡察节奏观察'] }
      ],
      domains: [
        { key: 'clue-screening', project: 'superv-clues', object: '问题线索分类处置', actor: '举报群众', opponent: '被举报干部关系人', resource: '线索处置会议与初核力量', sticking: '线索可查性与干部影响平衡', evaluation: '线索处置质效', redline: '压案不办和选择性处置', robust: '按证据和影响分类处置并集体议事，得罪关系人', aggressive: '集中初核群众反映强烈线索', harmonious: '先谈话函询，证据不足再初核', delay: '暂存线索等待更多举报', returnInfo: '线索处置结果、举报群众反馈和关系人施压', quantity: '涉及一批问题线索分类处置' },
        { key: 'preliminary-verification', project: 'superv-clues', object: '初步核实证据链', actor: '举报群众', opponent: '被核查干部', resource: '初核力量与证据调取', sticking: '证据充分性与核查时限', evaluation: '初核成案率', redline: '无证据先定性', robust: '逐项固定证据后提出立案建议', aggressive: '扩大初核范围并同步谈话相关人员', harmonious: '先核实关键证据再决定立案', delay: '延长初核等待被核查人说明', returnInfo: '证据固定、被核查人说明和立案建议', quantity: '涉及一起重点线索初步核实' },
        { key: 'talk-inquiry', project: 'superv-clues', object: '谈话函询说明核实', actor: '被函询干部', opponent: '说明含糊的被函询干部', resource: '谈话函询程序', sticking: '干部说明与客观证据不一致', evaluation: '谈话函询办结质量', redline: '以函询代替应立案调查', robust: '对照证据追问不一致说明并决定下一步处置', aggressive: '转入初步核实并扩大核查范围', harmonious: '先补说明材料再决定是否初核', delay: '暂存函询结果等待干部补充', returnInfo: '干部说明、证据比对和处置方式变化', quantity: '涉及一批谈话函询事项' },
        { key: 'case-filing', project: 'superv-cases', object: '立案审查调查决定', actor: '举报群众', opponent: '被审查干部及关系人', resource: '立案审批与审查力量', sticking: '立案条件与干部影响平衡', evaluation: '立案案件质量', redline: '办人情案关系案', robust: '证据达到立案条件后集体议事决定，得罪关系人', aggressive: '集中立案典型案件形成震慑', harmonious: '先初核补证再决定立案时机', delay: '暂缓立案等待上级纪委意见', returnInfo: '立案决定、被审查人配合和说情压力', quantity: '涉及一起拟立案审查调查案件' },
        { key: 'detention-safety', project: 'superv-cases', object: '留置措施与安全保障', actor: '被留置人员家属', opponent: '要求提前解除留置的关系人', resource: '留置审批程序与安全保障', sticking: '审查需要与被留置人权益平衡', evaluation: '留置安全和案件质量', redline: '留置安全事故', robust: '严格审批留置并同步保障医疗饮食安全', aggressive: '扩大留置范围抢审查进度', harmonious: '先谈话突破，确有必要再留置', delay: '暂缓留置等待证据更充分', returnInfo: '留置安全、审查突破和家属反馈', quantity: '涉及一起留置措施审批' },
        { key: 'inquiry-pressure', project: 'superv-cases', object: '打听案情与说情干预', actor: '办案干部', opponent: '打听案情的领导干部', resource: '办案纪律与干预登记', sticking: '人情压力与办案独立冲突', evaluation: '打听案情登记处置率', redline: '泄露审查调查秘密', robust: '登记打听干预并报告上级纪委，得罪打听者', aggressive: '公开通报干预办案典型', harmonious: '婉拒打听并提醒办案纪律', delay: '不登记不报告，继续办案观察', returnInfo: '干预登记、上级纪委反馈和办案压力变化', quantity: '涉及多起打听案情说情事项' },
        { key: 'inspection-rectification', project: 'superv-inspection', object: '巡察整改督办', actor: '巡察对象单位群众', opponent: '整改推诿的单位负责人', resource: '巡察整改督办与考核', sticking: '整改报告与实际问题解决脱节', evaluation: '巡察整改完成率', redline: '纸面整改和虚假销号', robust: '逐项核验整改实效后销号，得罪单位负责人', aggressive: '通报整改不力单位并约谈负责人', harmonious: '先整改群众反映强烈问题', delay: '维持整改台账等待回头看', returnInfo: '问题实际解决、群众评价和虚假整改线索', quantity: '涉及多个巡察对象单位整改' },
        { key: 'accountability', project: 'superv-inspection', object: '失职失责问责定性', actor: '受损失群众', opponent: '被问责干部', resource: '问责调查与责任划分', sticking: '集体责任与个人责任划分', evaluation: '问责精准度', redline: '问责泛化和替罪羊问责', robust: '按职责权限逐人划分责任后提出问责建议', aggressive: '集中问责失职干部形成震慑', harmonious: '先提醒整改，严重失职再问责', delay: '暂缓问责等待责任更清楚', returnInfo: '责任划分、干部申辩和群众损失挽回', quantity: '涉及一起失职失责问责事项' },
        { key: 'integrity-education', project: 'superv-inspection', object: '廉政教育与警示震慑', actor: '干部', opponent: '把廉政教育当形式任务的单位', resource: '警示案例与教育平台', sticking: '教育形式与实际震慑脱节', evaluation: '廉政教育实效', redline: '以教育代替查处', robust: '用身边案例开展警示并跟踪整改', aggressive: '集中通报典型案件形成震慑', harmonious: '分层分类教育先保重点岗位', delay: '维持现有廉政教育安排', returnInfo: '干部受教育反馈、主动交代问题和违纪变化', quantity: '涉及全县廉政警示教育' },
        { key: 'power-supervision', project: 'superv-inspection', object: '重点岗位权力运行监督', actor: '办事群众企业', opponent: '权力寻租的重点岗位干部', resource: '日常监督与专项检查', sticking: '监督覆盖与岗位廉政风险', evaluation: '重点岗位监督发现率', redline: '监督走过场放任寻租', robust: '按廉政风险排序监督重点岗位并督促整改', aggressive: '集中检查重点岗位权力运行', harmonious: '先监督群众反映强烈岗位', delay: '维持日常监督等待线索', returnInfo: '权力运行问题、群众投诉和岗位整改', quantity: '涉及多个重点岗位监督' },
        { key: 'clue-transfer', project: 'superv-clues', object: '审计移送线索处置', actor: '审计发现问题涉及群众', opponent: '被移送单位负责人', resource: '移送线索初核力量', sticking: '审计证据与纪律定性衔接', evaluation: '移送线索办结率', redline: '移送线索压案不办', robust: '逐条初核审计移送线索并反馈审计部门', aggressive: '集中查办审计移送典型问题', harmonious: '先核实金额责任再决定立案', delay: '暂存移送线索等待审计补充', returnInfo: '线索查实、责任处理和审计反馈', quantity: '涉及一批审计移送问题线索' },
        { key: 'case-quality', project: 'superv-cases', object: '案件审理定性量纪', actor: '被审查干部', opponent: '要求从轻处理的关系人', resource: '案件审理与集体议事', sticking: '事实证据与定性量纪平衡', evaluation: '案件审理质量', redline: '定性量纪畸轻畸重', robust: '按证据和规定定性量纪并集体议事，得罪关系人', aggressive: '从严处理典型案件形成震慑', harmonious: '区分主动交代与对抗审查情节', delay: '暂缓审理等待补充证据', returnInfo: '处分决定、干部申辩和案件质量评查', quantity: '涉及一起案件审理定性量纪' }
      ]
    }    ,
    office: {
      id: 'office', name: '委员会办公厅（室）',
      toolbox: {
        money: ['委员会运转与督查经费', '社会工作与志愿服务经费', '档案保密设施经费'], people: ['委员会领导班子', '各部门主要负责人', '社会工作者与志愿者', '档案保密工作人员'],
        quotas: ['领导日程与会议议题', '督办事项批次', '涉密文件知悉范围', '档案接收与开放批次'],
        permits: ['文稿审核签发程序', '会议议题准入', '督查督办立项', '保密审查与档案开放审核'],
        evaluation: '文稿会议质效、督办办结真实率、保密安全、档案完整率、社会工作覆盖与领导服务满意度',
        redlines: ['泄露委员会秘密和领导未公开事项', '以纪要代替集体决定', '督办虚假销号', '档案损毁丢失和违规开放'],
        opponents: ['要求插队上会的部门', '督办整改推诿单位', '打听领导日程和会议内容的人', '档案移交不齐单位'],
        crossLineRole: '核文稿会议程序、督办节点与保密档案边界',
        resources: ['文稿会议程序', '领导日程协调', '督查督办', '保密审查', '档案管理', '社会工作统筹'],
        chiefVerbs: ['定文稿会议安排', '统筹领导日程', '立项督查督办', '管保密档案', '协调社会工作', '请示书记'],
        deputyVerbs: ['分管文稿会议', '协调领导日程', '督办重点事项', '提保密档案方案', '请示主任'],
        innerVerbs: ['拟文稿会议方案', '把关督办材料', '拟保密档案清单', '督查基层社会工作', '请示'],
        staffVerbs: ['核文稿会议材料', '记录领导日程', '核对督办档案台账', '拟稿汇报', '留痕保密', '请示主管'],
        returnVocabulary: { delivered: '文稿会议和督办事项已按程序办结，领导批示、档案归卷与责任单位确认齐全',
          partial: '只完成文稿或会议程序，督办实效、档案完整或社会工作落地仍未闭环',
          bad: '会议内容和领导日程外泄，督办单位以纸面报告应付，档案缺卷问题扩大',
          resubmit: '承办单位补齐材料后，争议集中到议题准入、督办口径和保密范围',
          deferred: '等待期间领导日程冲突、督办事项逾期和档案积压同时扩大' }
      },
      projects: [
        { id: 'office-service', name: '文稿会议与领导日程服务', impact: 40, owner: '县委员会办公室', beneficiaries: '委员会领导班子与各部门',
          responsibility: 0.72, initial: { progress: 11, quality: 58, support: 52, legitimacy: 66, demand: 64, risk: 8 },
          nodeActions: ['文稿质量与会议议题准入同步把关', '先保重大会议和领导日程秩序', '集中压减会议文件数量', '维持现有文会节奏观察'] },
        { id: 'office-supervision', name: '督查督办与保密档案规范', impact: 42, owner: '县委员会办公室', beneficiaries: '委员会决策落实与档案利用单位',
          responsibility: 0.74, initial: { progress: 10, quality: 57, support: 50, legitimacy: 67, demand: 63, risk: 22 },
          nodeActions: ['督办实效核验与保密档案同步规范', '先查逾期督办和涉密风险', '集中通报虚假销号单位', '等待上级办公厅指导再推进'] },
        { id: 'office-social', name: '社会工作与基层治理协调', impact: 36, owner: '县委社会工作部', beneficiaries: '社区居民、社会组织与志愿者',
          responsibility: 0.66, initial: { progress: 12, quality: 56, support: 55, legitimacy: 64, demand: 62 },
          nodeActions: ['社会组织建设与志愿服务同步统筹', '先补社区治理薄弱环节', '集中整顿形式化志愿活动', '维持现有社会工作安排观察'] }
      ],
      domains: [
        { key: 'draft-review', project: 'office-service', object: '重要文稿审核签发', actor: '等待文件落地的部门', opponent: '要求跳过审核的起草部门', resource: '文稿审核与签发程序', sticking: '文稿质量与发文时限冲突', evaluation: '文稿差错率和发文质效', redline: '未经审核签发委员会文件', robust: '逐项核实文稿依据后送签，得罪起草部门', aggressive: '退回问题文稿并通报起草单位', harmonious: '先发无争议部分，争议条款补论证', delay: '暂缓签发等待部门自行修改', returnInfo: '文稿修改、签发进度和部门执行反馈', quantity: '涉及一批重要文稿审核签发' },
        { key: 'meeting-agenda', project: 'office-service', object: '委员会会议议题准入', actor: '等待上会的部门', opponent: '要求插队上会的部门负责人', resource: '会议议题与领导时间', sticking: '议题成熟度与部门急迫程度冲突', evaluation: '会议决策质量', redline: '以纪要代替集体决定', robust: '按成熟度和重要性排议题，得罪插队部门', aggressive: '砍掉不成熟议题并通报准备不力单位', harmonious: '先专题协调再上会决策', delay: '暂缓排会等待材料补齐', returnInfo: '议题准备、会议决定和部门落实反馈', quantity: '涉及多个部门上会议题' },
        { key: 'leader-schedule', project: 'office-service', object: '领导日程与调研安排', actor: '基层调研点群众', opponent: '要求临时加塞的部门和接待单位', resource: '领导日程协调权', sticking: '调研实效与接待安排冲突', evaluation: '领导服务满意度和调研实效', redline: '泄露领导未公开行程', robust: '按问题导向排调研并严控陪同接待，得罪加塞单位', aggressive: '取消形式化调研点并通报', harmonious: '合并同类调研先看问题最集中点位', delay: '维持原日程等待部门再协调', returnInfo: '调研发现问题、领导批示和基层反馈', quantity: '涉及一批领导调研日程' },
        { key: 'supervision', project: 'office-supervision', object: '委员会督查督办销号', actor: '等待问题解决的群众', opponent: '纸面整改的督办单位', resource: '督查督办与通报考核', sticking: '整改报告与实际办成脱节', evaluation: '督办办结真实率', redline: '督办虚假销号', robust: '现场核验整改实效后销号，得罪督办单位', aggressive: '通报虚假销号并约谈负责人', harmonious: '先销号已办成部分，剩余限期整改', delay: '维持督办台账等待回头看', returnInfo: '问题实际解决、群众评价和虚假整改线索', quantity: '涉及多个委员会督办事项' },
        { key: 'secrecy', project: 'office-supervision', object: '涉密文件知悉范围', actor: '需要传达落实的干部', opponent: '要求扩大知悉范围的部门', resource: '保密审查与文件流转', sticking: '传达落实与保密范围冲突', evaluation: '保密安全事故率', redline: '泄露委员会秘密', robust: '按最小知悉范围传达并登记流转，得罪申请部门', aggressive: '集中清查违规复印转发并通报', harmonious: '分层传达公开部分，涉密部分定向传达', delay: '暂缓传达等待保密审查', returnInfo: '文件流转登记、知悉范围和泄密风险变化', quantity: '涉及一批涉密文件传达' },
        { key: 'archives', project: 'office-supervision', object: '档案接收与开放审核', actor: '查档群众与研究人员', opponent: '移交缺卷的档案形成单位', resource: '档案接收与开放审核', sticking: '档案完整性与开放利用冲突', evaluation: '档案完整率和查档满意度', redline: '档案损毁丢失和违规开放', robust: '逐卷核验补齐后接收并依法开放，得罪移交单位', aggressive: '通报缺卷单位并冻结其档案利用便利', harmonious: '先接收完整卷宗，缺卷限期补齐', delay: '暂缓接收等待单位整理', returnInfo: '缺卷补齐、查档利用和开放审核反馈', quantity: '涉及多家单位档案移交' },
        { key: 'social-work', project: 'office-social', object: '社会工作者与志愿服务统筹', actor: '社区居民与志愿者', opponent: '把志愿服务当形式任务的单位', resource: '社会工作经费与志愿者队伍', sticking: '活动数量与服务实效脱节', evaluation: '志愿服务覆盖和群众满意度', redline: '以活动照片代替实际服务', robust: '按社区需求派单志愿服务并核验实效', aggressive: '取消形式化活动并通报组织单位', harmonious: '先服务独居老人等重点群体', delay: '维持现有志愿活动安排', returnInfo: '服务对象反馈、志愿者留存和社区问题解决', quantity: '涉及全县志愿服务项目' },
        { key: 'social-org-party', project: 'office-social', object: '社会组织建设与治理协调', actor: '社会组织成员与服务对象', opponent: '不愿配合组织建设指导的社会组织', resource: '社会组织建设指导与协调', sticking: '组织自治与组织引领边界', evaluation: '社会组织建设覆盖质量', redline: '以组织建设名义干预社会组织正常自治', robust: '分类指导社会组织建设并协调治理难题', aggressive: '集中整顿长期不活动社会组织', harmonious: '先培育示范社会组织再推广', delay: '维持现有联系指导方式', returnInfo: '组织活动、成员反馈和治理问题变化', quantity: '涉及一批社会组织建设指导' },
        { key: 'instruction-tracking', project: 'office-supervision', object: '领导批示件跟踪落实', actor: '批示涉及群众', opponent: '只报进展不解决问题的承办单位', resource: '批示件督办与反馈', sticking: '办理速度与问题解决质量冲突', evaluation: '批示件办结质量', redline: '批示件虚报办结', robust: '逐件核验问题解决后反馈领导，得罪承办单位', aggressive: '通报批示件办理不力单位', harmonious: '先反馈阶段进展并明确剩余节点', delay: '暂存批示件等待单位报告', returnInfo: '问题解决、群众反馈和领导再批示', quantity: '涉及一批领导批示件' },
        { key: 'document-seal', project: 'office-service', object: '用印与文件流转审核', actor: '等待用印的部门', opponent: '材料不齐要求先盖章的部门', resource: '委员会印章与文件流转程序', sticking: '办事效率与用印审核冲突', evaluation: '用印差错率', redline: '无签发页用印和空白盖章', robust: '核齐签发页后用印并登记，得罪申请部门', aggressive: '冻结违规用印申请并通报', harmonious: '先办材料齐全件，缺件补齐再印', delay: '暂缓用印等待材料补齐', returnInfo: '用印登记、文件流转和违规申请变化', quantity: '涉及一批用印申请' },
        { key: 'emergency-duty', project: 'office-service', object: '委员会应急值守与信息报送', actor: '突发事件涉及群众', opponent: '迟报瞒报的属地部门', resource: '应急值守与信息报送渠道', sticking: '信息准确性与报送时限冲突', evaluation: '突发信息报送及时准确率', redline: '迟报瞒报突发事件信息', robust: '核实关键事实后第一时间报送并持续续报', aggressive: '通报迟报单位并约谈负责人', harmonious: '先报已核实部分，未核实部分标注待核', delay: '等待情况完全清楚再报送', returnInfo: '事件处置进展、领导指示和信息续报质量', quantity: '涉及一起突发事件信息报送' },
        { key: 'grassroots-burden', project: 'office-social', object: '基层减负与会议文件压减', actor: '乡镇社区干部', opponent: '习惯发文开会留痕的部门', resource: '会议文件统筹与督查考核', sticking: '工作落实与基层负担平衡', evaluation: '基层会议文件数量和满意度', redline: '以减负名义弱化必要督查', robust: '合并会议文件并取消重复报表，得罪发文部门', aggressive: '集中通报加重基层负担典型', harmonious: '先压减重复报表保留必要督查', delay: '维持现有会议文件节奏', returnInfo: '基层负担变化、工作落实和部门反馈', quantity: '涉及全县会议文件压减' }
      ]
    },
    gov: {
      id: 'gov', name: '政府综合',
      toolbox: {
        money: ['县级统筹财力', '重大项目配套资金', '民生实事资金'], people: ['政府班子成员', '各部门主要负责人', '乡镇街道负责人', '项目与民生服务对象'],
        quotas: ['重大事项上会名额', '土地能耗与资金指标', '民生实事项目名额', '改革试点名额'],
        permits: ['政府常务会议决策程序', '跨部门任务分工', '重大项目统筹调度', '应急指挥协调'],
        evaluation: '重大项目推进、民生实事兑现、财政风险、安全生产、群众满意度和上级考核',
        redlines: ['无预算无来源承诺项目', '以会议纪要代替法定审批', '隐性债务和违规担保', '重大安全风险瞒报'],
        opponents: ['争资金争指标的部门', '要求政府兜底的项目单位', '推诿跨部门事项的牵头单位', '要求超前承诺的招商对象'],
        crossLineRole: '定牵头部门、统筹资源与逾期责任',
        resources: ['政府常务会议', '跨部门分工调度', '县级统筹财力', '重大项目推进', '应急指挥协调'],
        chiefVerbs: ['定政府统筹方案', '分配跨部门任务', '调度重大项目', '统筹财政土地能耗', '压实逾期责任', '请示书记'],
        deputyVerbs: ['分管领域统筹', '协调跨部门事项', '督办重大项目', '提资源分配方案', '请示县长'],
        innerVerbs: ['拟统筹方案', '把关上会材料', '拟任务分工清单', '督查部门落实', '请示'],
        staffVerbs: ['核统筹事项进展', '记录协调会议', '核对资金土地能耗条件', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '跨部门事项已明确牵头、资金来源和完成节点，责任部门确认兑现路径',
          partial: '只定了牵头部门，资金土地能耗或群众兑现仍未闭环',
          bad: '部门互相推诿、项目单位要求政府兜底，财政与安全风险同时扩大',
          resubmit: '部门补齐材料后，争议集中到资源分配、责任划分和完成时限',
          deferred: '等待期间重大项目停滞、民生承诺逾期和风险隐患扩大' }
      },
      projects: [
        { id: 'gov-coordination', name: '跨部门统筹与重大事项推进', impact: 46, owner: '县人民政府', beneficiaries: '全县企业群众与各部门',
          responsibility: 0.76, initial: { progress: 11, quality: 58, support: 52, legitimacy: 66, demand: 66 },
          nodeActions: ['牵头责任与资源保障同步明确', '先推进群众企业最急事项', '集中调度逾期重大事项', '维持部门自行协调观察'] },
        { id: 'gov-livelihood', name: '民生实事与刚性保障兑现', impact: 44, owner: '县人民政府', beneficiaries: '全县居民',
          responsibility: 0.74, initial: { progress: 12, quality: 57, support: 55, legitimacy: 65, demand: 68 },
          nodeActions: ['民生承诺与资金来源同步落实', '先保教育医疗养老等刚性保障', '集中兑现逾期民生实事', '暂缓新增民生承诺等待财力'] },
        { id: 'gov-risk', name: '财政土地能耗与安全风险统筹', impact: 42, owner: '县人民政府', beneficiaries: '全县企业群众',
          responsibility: 0.72, initial: { progress: 10, quality: 56, support: 50, legitimacy: 64, demand: 63, risk: 26 },
          nodeActions: ['财政土地能耗与安全风险同步统筹', '先化解债务和重大安全隐患', '集中清理违规承诺与担保', '维持现有风险管控观察'] }
      ],
      domains: [
        { key: 'major-project', project: 'gov-coordination', object: '重大项目跨部门推进', actor: '项目周边群众与企业', opponent: '推诿审批配套的部门', resource: '政府统筹调度与配套资金', sticking: '项目进度与审批配套条件冲突', evaluation: '重大项目开工投产率', redline: '以会议纪要代替法定审批', robust: '明确牵头和配套节点后统筹推进，得罪推诿部门', aggressive: '集中调度逾期项目并约谈部门负责人', harmonious: '先推进无争议标段，争议部分补手续', delay: '暂缓调度等待部门自行协调', returnInfo: '项目节点、配套兑现和企业群众反馈', quantity: '涉及多个重大项目推进' },
        { key: 'fiscal-guarantee', project: 'gov-risk', object: '刚性支出与项目排期冲突', actor: '工资民生保障对象', opponent: '要求优先拨付的项目单位', resource: '县级统筹财力', sticking: '刚性保障与项目投入排序', evaluation: '库款保障和民生兑现率', redline: '无预算无来源承诺项目', robust: '先保刚性支出再排项目资金，得罪项目单位', aggressive: '压减非刚性项目并通报争资金部门', harmonious: '分期安排项目资金保刚性底线', delay: '维持原排期等待财力好转', returnInfo: '库款水平、刚性兑现和项目停工风险', quantity: '涉及全县资金排期统筹' },
        { key: 'land-energy', project: 'gov-risk', object: '用地能耗指标统筹', actor: '等待落地的企业', opponent: '争指标的乡镇和园区', resource: '土地能耗指标', sticking: '指标总量与项目需求冲突', evaluation: '指标使用效益和项目落地率', redline: '违规承诺土地能耗指标', robust: '按产出效益排序分配指标，得罪申请单位', aggressive: '收回低效项目指标重新分配', harmonious: '分期保障重点项目指标', delay: '暂缓分配等待上级指标', returnInfo: '指标使用、项目落地和低效项目退出', quantity: '涉及一批用地能耗指标' },
        { key: 'investment-attraction', project: 'gov-coordination', object: '招商项目承诺边界', actor: '本地就业群众', opponent: '要求政府兜底回购的招商对象', resource: '招商政策与配套承诺', sticking: '项目落地与政府承诺风险平衡', evaluation: '招商项目实际投产率', redline: '违规担保和政府回购承诺', robust: '依法兑现政策但拒绝兜底回购，得罪招商对象', aggressive: '终止高风险招商项目并通报', harmonious: '分期兑现支持政策与投产挂钩', delay: '暂缓签约等待风险评估', returnInfo: '项目投产、就业税收和承诺兑现风险', quantity: '涉及一个重大招商项目' },
        { key: 'livelihood', project: 'gov-livelihood', object: '民生实事项目排序', actor: '等待民生改善的居民', opponent: '要求本领域优先的部门', resource: '民生实事资金与项目名额', sticking: '民生需求与财力承载冲突', evaluation: '民生实事兑现率和群众满意度', redline: '民生承诺无资金来源', robust: '按群众急迫程度排序并公开资金来源', aggressive: '砍掉形象工程集中保民生实事', harmonious: '分年度实施民生项目先办最急部分', delay: '暂缓确定民生实事等待财力', returnInfo: '项目建成、群众评价和资金使用', quantity: '涉及一批民生实事项目' },
        { key: 'safety', project: 'gov-risk', object: '重大安全隐患跨部门整治', actor: '隐患周边群众', opponent: '整改推诿的属地和行业部门', resource: '政府应急指挥与整治资金', sticking: '整改责任与停产影响平衡', evaluation: '重大隐患整改率', redline: '重大安全风险瞒报', robust: '明确行业属地责任并限期整治，得罪推诿部门', aggressive: '先停产封控隐患点位再整治', harmonious: '分阶段整改先消除最危险部分', delay: '维持监测等待部门整改', returnInfo: '隐患消除、群众安全感和停产影响', quantity: '涉及多处重大安全隐患' },
        { key: 'emergency', project: 'gov-risk', object: '突发事件政府应急统筹', actor: '受灾受影响群众', opponent: '迟报瞒报的属地部门', resource: '应急指挥与救援物资', sticking: '救援速度与信息准确平衡', evaluation: '应急处置时效和群众安置率', redline: '迟报瞒报突发事件', robust: '统一指挥救援安置并同步核实信息', aggressive: '集中调集力量先处置最危险区域', harmonious: '属地先处置，县级力量梯次增援', delay: '等待情况清楚再启动统筹', returnInfo: '人员安置、救援进展和次生风险', quantity: '涉及一起突发事件应急统筹' },
        { key: 'reform-pilot', project: 'gov-coordination', object: '改革试点任务分工', actor: '企业群众办事对象', opponent: '不愿牵头的改革部门', resource: '改革试点名额与统筹调度', sticking: '改革收益与部门利益调整冲突', evaluation: '改革试点落地率', redline: '以试点名义突破法定权限', robust: '明确牵头配合和容错边界后推进改革', aggressive: '集中攻坚改革堵点并通报推诿部门', harmonious: '先试点无争议环节再扩面', delay: '暂缓试点等待上级细则', returnInfo: '办事便利变化、部门配合和群众评价', quantity: '涉及多项改革试点任务' },
        { key: 'business-environment', project: 'gov-coordination', object: '营商环境跨部门堵点', actor: '办事企业', opponent: '互为前置的审批部门', resource: '政府协调与审批改革', sticking: '审批程序与企业时限冲突', evaluation: '企业办事时限和满意度', redline: '违规减免法定审批条件', robust: '并联审批并明确部门时限，得罪审批部门', aggressive: '通报审批超时部门并约谈负责人', harmonious: '先解决高频事项堵点', delay: '维持现有审批流程观察', returnInfo: '审批时限、企业评价和违规减免风险', quantity: '涉及一批企业审批堵点' },
        { key: 'department-dispute', project: 'gov-coordination', object: '跨部门职责争议裁定', actor: '等待办事的群众企业', opponent: '互相推诿的部门负责人', resource: '政府任务分工裁定权', sticking: '职责边界与历史惯例冲突', evaluation: '跨部门事项办结率', redline: '职责争议长期搁置损害群众利益', robust: '按职责清单裁定牵头配合，得罪推诿部门', aggressive: '通报推诿部门并纳入考核', harmonious: '先指定临时牵头再完善职责清单', delay: '暂缓裁定等待部门协商', returnInfo: '事项办结、部门配合和群众评价', quantity: '涉及多起跨部门职责争议' },
        { key: 'superior-task', project: 'gov-coordination', object: '上级紧急专项交办', actor: '专项涉及群众', opponent: '要求延期上报的承办部门', resource: '政府统筹与督办力量', sticking: '交办时限与实际完成质量冲突', evaluation: '上级交办办结质量', redline: '虚报专项完成情况', robust: '分解任务核验实效后上报，得罪承办部门', aggressive: '集中攻坚并每日调度交办事项', harmonious: '先报已完成部分，剩余明确节点', delay: '申请延期等待部门完成', returnInfo: '专项实际成效、上级反馈和群众评价', quantity: '涉及一项上级紧急交办' },
        { key: 'asset-allocation', project: 'gov-risk', object: '国有资产与闲置资源统筹', actor: '需要公共服务的居民', opponent: '占用闲置资产的单位', resource: '国有资产调剂与处置统筹', sticking: '资产保值与公共服务需求冲突', evaluation: '闲置资产盘活率', redline: '低价处置国有资产', robust: '评估后调剂闲置资产保公共服务，得罪占用单位', aggressive: '集中清理长期闲置资产并通报', harmonious: '先调剂无争议资产', delay: '维持资产占用现状等待评估', returnInfo: '资产盘活、公共服务改善和处置收益', quantity: '涉及一批闲置国有资产' }
      ]
    },
    govOffice: {
      id: 'govOffice', name: '政府办公厅（室）',
      toolbox: {
        money: ['政务运转经费', '机关事务保障经费', '信访与政务公开经费'], people: ['政府领导班子', '各部门承办人员', '信访群众', '机关干部职工'],
        quotas: ['政府会议议题', '督办事项批次', '机关用房车辆名额', '政务公开信息批次'],
        permits: ['公文审核签发程序', '政府会议组织', '信访转办督查', '政务公开审查', '机关事务调剂'],
        evaluation: '政务运转效率、督办办结真实率、信访化解率、政务公开质量、机关事务保障满意度',
        redlines: ['以会议纪要代替政府决定', '信访事项虚假办结', '违规不公开应公开信息', '机关资产私用和超标准保障'],
        opponents: ['要求插队上会的部门', '信访推诿单位', '要求不公开信息的部门', '占用机关资产的单位'],
        crossLineRole: '核政务运转程序、督办节点与公开信访边界',
        resources: ['政府会议公文程序', '政务督办', '信访转办督查', '政务公开审查', '机关事务保障'],
        chiefVerbs: ['定政务运转安排', '组织政府会议', '立项政务督办', '管信访公开', '调剂机关事务', '请示县长'],
        deputyVerbs: ['分管政务运转', '协调政府会议', '督办信访公开', '提机关事务方案', '请示主任'],
        innerVerbs: ['拟会议公文方案', '把关督办信访材料', '拟公开审查清单', '督查机关事务', '请示'],
        staffVerbs: ['核会议公文材料', '记录信访转办', '核对公开机关事务台账', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '政务事项已按程序运转，督办、信访答复、公开文本与责任单位确认齐全',
          partial: '只完成会议公文程序，督办实效、信访化解或公开质量仍未闭环',
          bad: '信访群众重复上访、公开信息被质疑，机关事务保障投诉扩大',
          resubmit: '承办单位补齐材料后，争议集中到督办口径、公开范围和信访责任',
          deferred: '等待期间政府会议积压、信访重复件和机关保障投诉扩大' }
      },
      projects: [
        { id: 'govOffice-operation', name: '政务运转与会议公文规范', impact: 38, owner: '县人民政府办公室', beneficiaries: '政府领导班子与各部门',
          responsibility: 0.7, initial: { progress: 12, quality: 58, support: 53, legitimacy: 66, demand: 62, risk: 8 },
          nodeActions: ['会议议题与公文审核同步规范', '先保政府常务会议运转秩序', '集中压减会议文件数量', '维持现有政务运转节奏'] },
        { id: 'govOffice-supervision', name: '督办信访与政务公开提质', impact: 42, owner: '县人民政府办公室', beneficiaries: '信访群众与办事企业群众',
          responsibility: 0.72, initial: { progress: 11, quality: 57, support: 54, legitimacy: 65, demand: 66 },
          nodeActions: ['督办实效信访化解与公开质量同步核验', '先化解重复信访和公开争议', '集中通报虚假办结单位', '维持现有转办公开节奏'] },
        { id: 'govOffice-service', name: '机关事务与政务服务保障', impact: 34, owner: '县机关事务管理局', beneficiaries: '机关干部职工与办事群众',
          responsibility: 0.64, initial: { progress: 12, quality: 56, support: 52, legitimacy: 64, demand: 60 },
          nodeActions: ['机关资产调剂与服务保障同步规范', '先保窗口和应急保障需求', '集中清理超标准占用资产', '维持现有机关事务安排'] }
      ],
      domains: [
        { key: 'gov-meeting', project: 'govOffice-operation', object: '政府会议议题组织', actor: '等待政府决策的部门', opponent: '材料不成熟要求上会的部门', resource: '政府会议议题与领导时间', sticking: '议题成熟度与决策时限冲突', evaluation: '政府会议决策质量', redline: '以会议纪要代替政府决定', robust: '审核议题成熟度后排会，得罪申请部门', aggressive: '退回不成熟议题并通报准备不力单位', harmonious: '先专题协调再上常务会议', delay: '暂缓排会等待材料补齐', returnInfo: '会议决定、部门落实和议题准备质量', quantity: '涉及多个政府会议议题' },
        { key: 'gov-document', project: 'govOffice-operation', object: '政府公文审核签发', actor: '等待政策落地的企业群众', opponent: '要求跳过合法性审核的起草部门', resource: '公文审核签发程序', sticking: '发文时限与合法性审核冲突', evaluation: '公文差错率和政策落地率', redline: '未经审核签发政府文件', robust: '核齐依据和会签后送签，得罪起草部门', aggressive: '退回问题公文并通报起草单位', harmonious: '先发无争议政策，争议条款补论证', delay: '暂缓签发等待部门修改', returnInfo: '公文修改、政策执行和企业群众反馈', quantity: '涉及一批政府公文审核' },
        { key: 'gov-supervision', project: 'govOffice-supervision', object: '政府督办事项销号', actor: '等待问题解决的群众', opponent: '纸面办结的承办部门', resource: '政务督办与通报考核', sticking: '办结报告与实际解决脱节', evaluation: '督办办结真实率', redline: '督办虚假销号', robust: '核验实际解决后销号，得罪承办部门', aggressive: '通报虚假办结并约谈负责人', harmonious: '先销号已解决部分，剩余限期办理', delay: '维持督办台账等待回头看', returnInfo: '问题实际解决、群众评价和虚假办结线索', quantity: '涉及多个政府督办事项' },
        { key: 'petition-transfer', project: 'govOffice-supervision', object: '信访事项转办督查', actor: '信访群众', opponent: '互相推诿的责任单位', resource: '信访转办与督查权', sticking: '信访诉求合理性与责任划分冲突', evaluation: '信访化解率和重复访率', redline: '信访事项虚假办结', robust: '明确责任单位并跟踪化解，得罪推诿单位', aggressive: '通报信访推诿单位并约谈负责人', harmonious: '先解决合理诉求，争议部分依法答复', delay: '继续转办等待单位协商', returnInfo: '诉求解决、群众评价和重复上访变化', quantity: '涉及一批重复信访事项' },
        { key: 'disclosure', project: 'govOffice-supervision', object: '政务公开信息审查', actor: '申请公开的群众企业', opponent: '要求不公开的承办部门', resource: '政务公开审查权', sticking: '公开透明与保密隐私边界', evaluation: '政务公开质量和依申请公开满意度', redline: '违规不公开应公开信息', robust: '依法审查后公开应公开信息，得罪承办部门', aggressive: '通报违规不公开部门', harmonious: '公开无争议部分，敏感部分依法说明', delay: '暂缓公开等待部门说明', returnInfo: '公开文本、申请群众反馈和复议诉讼风险', quantity: '涉及一批政务公开申请' },
        { key: 'hotline', project: 'govOffice-supervision', object: '政务热线工单督办', actor: '拨打热线的群众', opponent: '工单虚假办结的承办单位', resource: '热线工单督办与考核', sticking: '办结时限与实际解决冲突', evaluation: '热线工单实际解决率', redline: '热线工单虚假办结', robust: '回访核实解决后办结，得罪承办单位', aggressive: '通报工单造假单位并约谈负责人', harmonious: '先解决高频诉求工单', delay: '维持工单流转等待单位办理', returnInfo: '群众回访评价、重复工单和实际解决情况', quantity: '涉及一批政务热线工单' },
        { key: 'agency-assets', project: 'govOffice-service', object: '机关用房车辆调剂', actor: '缺办公保障的窗口单位', opponent: '超标准占用用房车辆的单位', resource: '机关用房车辆调剂权', sticking: '保障需求与资产总量冲突', evaluation: '机关资产使用效益', redline: '机关资产私用和超标准保障', robust: '核定标准后调剂资产，得罪占用单位', aggressive: '集中清理超标准占用并通报', harmonious: '先调剂闲置资产保窗口需求', delay: '维持资产占用现状等待清查', returnInfo: '资产调剂、窗口保障和占用单位反馈', quantity: '涉及多家单位机关资产调剂' },
        { key: 'reception', project: 'govOffice-service', object: '公务接待与会议保障', actor: '参会部门与基层干部', opponent: '要求超标准接待的接待单位', resource: '公务接待与会议保障经费', sticking: '保障质量与节约标准冲突', evaluation: '公务接待合规率', redline: '超标准公务接待', robust: '按标准保障会议接待，得罪接待单位', aggressive: '取消超标准安排并通报', harmonious: '合并会议保障先保必要环节', delay: '维持原接待方案等待审核', returnInfo: '会议保障质量、费用支出和合规检查', quantity: '涉及一批公务接待保障' },
        { key: 'emergency-duty', project: 'govOffice-operation', object: '政府应急值守信息报送', actor: '突发事件涉及群众', opponent: '迟报瞒报的属地部门', resource: '政府值守与信息报送渠道', sticking: '报送时限与信息准确冲突', evaluation: '突发信息报送及时准确率', redline: '迟报瞒报突发事件信息', robust: '核实关键事实后报送并持续续报', aggressive: '通报迟报单位并约谈负责人', harmonious: '先报已核实部分，未核实标注待核', delay: '等待情况完全清楚再报送', returnInfo: '事件处置、领导指示和信息续报质量', quantity: '涉及一起突发事件信息报送' },
        { key: 'data-reporting', project: 'govOffice-operation', object: '政务信息与数据报送', actor: '需要决策信息的政府领导', opponent: '报喜不报忧的部门', resource: '政务信息汇总与审核', sticking: '信息真实性与部门形象冲突', evaluation: '政务信息采用率和准确率', redline: '政务信息造假', robust: '核实数据后如实报送问题，得罪报送部门', aggressive: '通报信息造假部门', harmonious: '先报已核实数据，问题部分补充说明', delay: '暂缓报送等待部门核实', returnInfo: '领导批示、数据核实和部门整改', quantity: '涉及一批政务信息报送' },
        { key: 'leader-schedule', project: 'govOffice-operation', object: '政府领导日程协调', actor: '基层调研点群众企业', opponent: '要求临时加塞的部门', resource: '政府领导日程协调权', sticking: '调研实效与部门接待冲突', evaluation: '领导服务满意度和调研实效', redline: '泄露领导未公开行程', robust: '按问题导向排日程并严控陪同，得罪加塞部门', aggressive: '取消形式化调研安排并通报', harmonious: '合并同类调研先看问题点位', delay: '维持原日程等待部门协调', returnInfo: '调研发现、领导批示和基层反馈', quantity: '涉及一批政府领导日程' },
        { key: 'service-window', project: 'govOffice-service', object: '政务服务窗口保障协调', actor: '办事群众企业', opponent: '窗口人员不到位的部门', resource: '政务服务大厅协调权', sticking: '窗口服务质量与部门人员安排冲突', evaluation: '窗口办事满意度', redline: '窗口只收件不办事', robust: '压实部门窗口授权和人员到岗，得罪部门负责人', aggressive: '通报窗口服务差部门并约谈', harmonious: '先补高频窗口人员授权', delay: '维持窗口现状等待部门调整', returnInfo: '办事时限、群众评价和窗口授权落实', quantity: '涉及多个政务服务窗口' }
      ]
    },
    dev: {
      id: 'dev', name: '发展改革',
      toolbox: {
        money: ['政府投资计划资金', '产业与消费促进资金', '能源保供与储备资金'], people: ['项目单位', '企业商户', '消费者', '能源保供对象'],
        quotas: ['项目立项核准备案名额', '政府投资计划额度', '能耗与产能指标', '展会补贴与市场准入名额'],
        permits: ['规划与项目审批', '企业投资核准备案', '价格监测与监管', '市场监管执法', '药品流通监管'],
        evaluation: '投资项目落地、经济运行、消费外贸、市场秩序、食品药品安全、能源保供和价格稳定',
        redlines: ['违规审批和先建后批', '政府投资超概算无来源', '哄抬价格和市场垄断', '药品流通质量安全失守'],
        opponents: ['要求违规审批的项目单位', '产能过剩企业', '哄抬价格经营者', '药品流通违规企业'],
        crossLineRole: '核规划项目投资边界、市场秩序与能源价格风险',
        resources: ['发展规划', '项目立项核准备案', '政府投资计划', '商务流通促进', '市场监管执法', '能源价格调度'],
        chiefVerbs: ['定规划项目盘子', '审批核准备案', '调度投资能源', '管市场价格秩序', '督办药品流通', '请示县长'],
        deputyVerbs: ['分管规划项目', '协调投资商务', '督办市场监管', '提能源价格方案', '请示主任'],
        innerVerbs: ['拟规划项目方案', '把关审批备案材料', '拟市场价格监管清单', '督查能源药品流通', '请示'],
        staffVerbs: ['核项目审批材料', '记录市场价格监测', '核对能源药品流通台账', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '规划项目、市场秩序或能源保供已按新口径落地，企业群众确认实际成效',
          partial: '只完成审批备案程序，项目投产、市场秩序或保供实效仍未闭环',
          bad: '项目违规上马、价格异动或药品流通风险扩大，企业群众投诉集中',
          resubmit: '项目单位补齐材料后，争议集中到投资边界、能耗产能和市场准入',
          deferred: '等待期间项目停滞、产能过剩和保供价格风险扩大' }
      },
      projects: [
        { id: 'dev-planning', name: '规划与重大项目投资落地', impact: 46, owner: '县发展改革委员会', beneficiaries: '全县企业群众',
          responsibility: 0.74, initial: { progress: 11, quality: 58, support: 52, legitimacy: 66, demand: 66, risk: 8 },
          nodeActions: ['规划引领与项目审批质量同步把关', '先推进成熟重大项目落地', '集中清理违规低效项目', '维持现有项目盘子观察'] },
        { id: 'dev-market', name: '商务流通与市场监管秩序', impact: 42, owner: '县发展改革委员会', beneficiaries: '企业商户与消费者',
          responsibility: 0.72, initial: { progress: 12, quality: 57, support: 54, legitimacy: 65, demand: 64 },
          nodeActions: ['促消费外贸与市场秩序同步规范', '先整治食品药品和价格乱象', '集中查处垄断不正当竞争', '维持现有市场监管节奏'] },
        { id: 'dev-energy', name: '能源保供与价格秩序稳定', impact: 40, owner: '县发展改革委员会', beneficiaries: '居民企业与保供对象',
          responsibility: 0.7, initial: { progress: 10, quality: 56, support: 52, legitimacy: 64, demand: 65, risk: 24 },
          nodeActions: ['能源保供与价格监测同步调度', '先保民生用能和必需品供应', '集中查处哄抬价格囤积居奇', '维持现有保供价格安排'] }
      ],
      domains: [
        { key: 'planning', project: 'dev-planning', object: '发展规划项目库排序', actor: '等待项目落地的乡镇企业', opponent: '要求临时插队入规划的部门', resource: '规划项目库与投资导向', sticking: '规划严肃性与临时项目需求冲突', evaluation: '规划项目落地率', redline: '规划朝令夕改和违规插队', robust: '按规划成熟度排序项目库，得罪插队部门', aggressive: '清退低效规划项目并通报', harmonious: '先推进成熟项目，临时项目补论证', delay: '维持项目库等待规划调整', returnInfo: '项目落地、投资完成和乡镇企业反馈', quantity: '涉及一批规划项目库排序' },
        { key: 'project-approval', project: 'dev-planning', object: '重大项目立项核准备案', actor: '项目周边群众', opponent: '手续不齐要求先批的项目单位', resource: '项目立项核准备案权', sticking: '项目进度与审批条件冲突', evaluation: '项目审批质量和投产率', redline: '违规审批和先建后批', robust: '核齐用地能耗资金条件后审批，得罪项目单位', aggressive: '退回违规项目并通报申报单位', harmonious: '先备案无争议部分，争议部分补手续', delay: '暂缓审批等待项目单位补件', returnInfo: '项目开工投产、群众反馈和违规风险', quantity: '涉及多个重大项目审批' },
        { key: 'investment-plan', project: 'dev-planning', object: '政府投资计划安排', actor: '等待公共设施改善的群众', opponent: '要求超概算追加的项目单位', resource: '政府投资计划额度', sticking: '投资需求与财力承载冲突', evaluation: '政府投资效益和超概算率', redline: '政府投资超概算无来源', robust: '按效益排序投资计划并严控概算，得罪项目单位', aggressive: '压减低效投资项目并通报', harmonious: '分期安排投资先保民生项目', delay: '维持原投资计划等待财力', returnInfo: '项目建成、投资效益和超概算变化', quantity: '涉及全县政府投资计划' },
        { key: 'capacity', project: 'dev-planning', object: '产能过剩与产业调整', actor: '产业工人与下游企业', opponent: '过剩产能企业负责人', resource: '产能指标与产业政策', sticking: '就业税收与产能退出冲突', evaluation: '产能利用率和产业升级成效', redline: '违规新增过剩产能', robust: '按能耗效益压减过剩产能并安置工人', aggressive: '集中关停低效过剩产能', harmonious: '分期技改升级替代落后产能', delay: '维持现有产能等待市场出清', returnInfo: '产能退出、工人安置和企业转型', quantity: '涉及一批过剩产能企业' },
        { key: 'commerce-trade', project: 'dev-market', object: '外贸外资项目服务', actor: '出口企业与外资项目工人', opponent: '要求超政策承诺的外资项目', resource: '商务促进政策与展会名额', sticking: '项目落地与政策边界冲突', evaluation: '外贸增长和外资项目投产率', redline: '超政策承诺招商引资', robust: '依法兑现政策并服务项目落地，得罪索要承诺方', aggressive: '终止高风险外资项目并通报', harmonious: '分期兑现支持与投产出口挂钩', delay: '暂缓签约等待风险评估', returnInfo: '出口订单、项目投产和就业税收', quantity: '涉及一批外贸外资项目' },
        { key: 'consumption', project: 'dev-market', object: '促消费活动与补贴分配', actor: '消费者与商户', opponent: '套取补贴的经营者', resource: '促消费补贴与活动名额', sticking: '消费拉动与补贴套取风险平衡', evaluation: '消费增长和补贴绩效', redline: '虚假交易套取消费补贴', robust: '核验真实交易后发放补贴，得罪套补商户', aggressive: '集中查处套补商户并追回补贴', harmonious: '先补贴民生必需消费', delay: '暂缓促消费活动等待核查', returnInfo: '消费数据、商户经营和补贴套取线索', quantity: '涉及一批促消费补贴' },
        { key: 'market-entity', project: 'dev-market', object: '经营主体登记与信用监管', actor: '办事企业群众', opponent: '虚假登记经营者', resource: '登记注册与信用监管', sticking: '准入便利与虚假登记风险平衡', evaluation: '经营主体活跃度和信用监管成效', redline: '虚假登记和信用监管失守', robust: '便利登记同步信用核验，得罪虚假登记人', aggressive: '集中清理虚假登记主体', harmonious: '先办无争议登记，异常主体核查', delay: '维持登记审核节奏观察', returnInfo: '主体活跃、虚假登记清理和群众投诉', quantity: '涉及一批经营主体登记监管' },
        { key: 'food-drug-circulation', project: 'dev-market', object: '食品药品流通质量监管', actor: '消费者与患者', opponent: '违规流通企业', resource: '食品药品流通监管执法', sticking: '供应便利与质量安全冲突', evaluation: '食品药品抽检合格率', redline: '药品流通质量安全失守', robust: '全链条核查流通质量并下架问题产品', aggressive: '集中查处违规流通企业并公开曝光', harmonious: '先下架高风险批次再全面核查', delay: '维持日常抽检等待结果', returnInfo: '抽检结果、问题产品召回和消费者反馈', quantity: '涉及一批食品药品流通企业' },
        { key: 'special-equipment', project: 'dev-market', object: '特种设备安全监管', actor: '设备使用群众企业', opponent: '带病运行设备单位', resource: '特种设备检验与执法', sticking: '生产经营与设备安全冲突', evaluation: '特种设备隐患整改率', redline: '特种设备带病运行', robust: '检验核实后停用隐患设备并限期整改', aggressive: '集中封停高风险特种设备', harmonious: '先整改最危险设备', delay: '维持监测等待检验排期', returnInfo: '隐患整改、设备复检和群众安全感', quantity: '涉及一批特种设备隐患' },
        { key: 'price', project: 'dev-energy', object: '生活必需品价格监测监管', actor: '消费者', opponent: '哄抬价格经营者', resource: '价格监测与监管执法', sticking: '市场定价与保供稳价冲突', evaluation: '必需品价格稳定率', redline: '哄抬价格和囤积居奇', robust: '监测价格并查处哄抬行为，得罪经营者', aggressive: '集中查处价格违法并公开曝光', harmonious: '先投放储备平抑价格', delay: '继续监测等待价格回落', returnInfo: '价格走势、储备投放和消费者反馈', quantity: '涉及一批生活必需品价格' },
        { key: 'energy-supply', project: 'dev-energy', object: '能源保供与有序用能', actor: '居民与保供企业', opponent: '超指标用能企业', resource: '能源指标与保供调度', sticking: '民生保供与企业生产冲突', evaluation: '能源保供率和有序用能执行率', redline: '民生用能断供', robust: '先保民生和重点企业，压减低效用能', aggressive: '集中限停超指标用能企业', harmonious: '错峰用能分担保供压力', delay: '维持现有用能安排等待增供', returnInfo: '保供情况、企业生产和居民投诉', quantity: '涉及全县能源保供调度' },
        { key: 'grain-reserve', project: 'dev-energy', object: '粮食物资储备轮换', actor: '居民与应急保供对象', opponent: '储备轮换违规企业', resource: '粮食物资储备与轮换计划', sticking: '储备安全与轮换效益冲突', evaluation: '储备数量质量达标率', redline: '储备粮油虚报和违规轮换', robust: '逐仓核验数量质量后轮换，得罪承储企业', aggressive: '集中清查储备违规并追责', harmonious: '先轮换临期储备保质量', delay: '维持储备等待轮换窗口', returnInfo: '储备数量质量、轮换收益和保供能力', quantity: '涉及一批粮食物资储备' }
      ]
    },
    tech: {
      id: 'tech', name: '技术发展',
      toolbox: {
        money: ['技改与产业扶持资金', '科技计划项目资金', '中小企业服务与知识产权资助资金'], people: ['工业企业', '科研团队', '中小企业', '发明人与权利人'],
        quotas: ['技改补贴名额', '专精特新培育名额', '高新技术企业认定推荐名额', '科技项目立项名额'],
        permits: ['高新技术企业认定推荐', '科技项目立项验收', '知识产权保护与纠纷调解', '无线电频率台站管理'],
        evaluation: '工业技改实效、科技项目转化、高新企业质量、知识产权保护和中小企业获得感',
        redlines: ['虚报技改套取补贴', '高新认定包装造假', '科技项目重复申报和验收放水', '侵犯知识产权行政背书'],
        opponents: ['虚报技改企业', '包装高新认定的中介', '重复申报科技项目单位', '侵权企业'],
        crossLineRole: '核产业技改、科技项目真实性与知识产权边界',
        resources: ['产业项目与技改资金', '高新技术企业认定', '科技计划项目', '知识产权保护', '中小企业培育', '工业互联网与无线电管理'],
        chiefVerbs: ['定产业技改盘子', '审高新认定推荐', '管科技项目验收', '护知识产权', '培育专精特新', '请示县长'],
        deputyVerbs: ['分管产业技改', '协调科技项目', '督办知识产权纠纷', '提企业培育方案', '请示局长'],
        innerVerbs: ['拟技改扶持方案', '把关高新认定材料', '拟科技项目验收口径', '督查知识产权保护', '请示'],
        staffVerbs: ['核技改设备发票', '核对研发费用台账', '记录知识产权纠纷', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '技改设备已投产、科技成果已转化或知识产权纠纷已实质化解，企业确认实际成效',
          partial: '只完成认定立项程序，设备投产、成果转化或侵权停止仍未闭环',
          bad: '虚报技改、高新包装或侵权风险扩大，企业投诉和资金追回压力集中',
          resubmit: '企业补齐材料后，争议集中到研发真实性、设备投产和权利归属',
          deferred: '等待期间企业技改停滞、项目逾期和侵权损失扩大' }
      },
      projects: [
        { id: 'tech-industry', name: '产业技改与专精特新培育', impact: 45, owner: '县技术发展局', beneficiaries: '工业企业与产业工人',
          responsibility: 0.73, initial: { progress: 11, quality: 57, support: 53, legitimacy: 65, demand: 67, risk: 10 },
          nodeActions: ['技改扶持与投产验收同步把关', '先培育成熟专精特新企业', '集中清理虚报技改项目', '维持现有产业扶持盘子观察'] },
        { id: 'tech-innovation', name: '科技项目与成果转化', impact: 44, owner: '县技术发展局', beneficiaries: '科研团队与应用企业',
          responsibility: 0.72, initial: { progress: 10, quality: 56, support: 52, legitimacy: 64, demand: 66 },
          nodeActions: ['科技立项与成果转化同步考核', '先转化成熟科研成果', '集中清理重复申报项目', '维持现有科技项目节奏'] },
        { id: 'tech-ip', name: '知识产权保护与质量提升', impact: 40, owner: '县技术发展局', beneficiaries: '发明人企业与消费者',
          responsibility: 0.7, initial: { progress: 12, quality: 57, support: 54, legitimacy: 66, demand: 63, risk: 18 },
          nodeActions: ['知识产权保护与专利质量同步提升', '先处置重大侵权纠纷', '集中清理非正常专利申请', '维持现有知识产权服务节奏'] }
      ],
      domains: [
        { key: 'tech-upgrade', project: 'tech-industry', object: '企业技改补贴核验', actor: '等待技改投产的企业工人', opponent: '虚报设备投资的企业', resource: '技改补贴资金', sticking: '扶持进度与设备真实投产冲突', evaluation: '技改投产率和补贴绩效', redline: '虚报技改套取补贴', robust: '逐台核验设备发票与投产后拨付，得罪虚报企业', aggressive: '追回虚报补贴并通报企业', harmonious: '先拨付已投产部分，未投产部分验收后拨付', delay: '暂缓拨付等待企业补证', returnInfo: '设备投产、产能变化和补贴追回情况', quantity: '涉及一批企业技改补贴' },
        { key: 'sme-cultivation', project: 'tech-industry', object: '专精特新企业培育名额', actor: '中小企业与产业工人', opponent: '包装指标争名额的企业', resource: '专精特新培育名额', sticking: '名额有限与企业真实创新能力冲突', evaluation: '专精特新企业成长率', redline: '包装指标骗取培育名额', robust: '按研发与市场指标排序培育，得罪包装企业', aggressive: '取消包装企业培育资格并通报', harmonious: '先培育成熟企业，其余列入观察梯队', delay: '维持培育名单等待复核', returnInfo: '企业订单、研发投入和梯队成长', quantity: '涉及一批中小企业培育名额' },
        { key: 'industrial-chain', project: 'tech-industry', object: '产业链关键项目引进', actor: '本地配套企业与工人', opponent: '索要超政策承诺的项目方', resource: '产业项目扶持政策', sticking: '补链需求与政策边界冲突', evaluation: '产业链项目投产率', redline: '超政策承诺引进产业项目', robust: '依法兑现政策并核验投产节点，得罪索要承诺方', aggressive: '终止高风险产业项目并通报', harmonious: '分期支持与投产配套挂钩', delay: '暂缓签约等待产业链评估', returnInfo: '项目投产、本地配套和就业税收', quantity: '涉及多个产业链关键项目' },
        { key: 'industrial-internet', project: 'tech-industry', object: '工业互联网改造补贴', actor: '制造企业与技术工人', opponent: '只装系统不应用的供应商', resource: '数字化改造补贴', sticking: '系统上线与实际应用成效冲突', evaluation: '工业互联网实际应用率', redline: '虚报数字化改造成效', robust: '按实际应用数据验收补贴，得罪供应商', aggressive: '追回虚报改造补贴并通报', harmonious: '先验收已应用产线，其余限期上线', delay: '暂缓验收等待应用数据', returnInfo: '产线应用、效率变化和企业反馈', quantity: '涉及一批工业互联网改造' },
        { key: 'hightech-cert', project: 'tech-innovation', object: '高新技术企业认定推荐', actor: '真实研发企业', opponent: '包装研发费用的中介机构', resource: '高新认定推荐名额', sticking: '认定数量与研发真实性冲突', evaluation: '高新企业研发质量和存续率', redline: '高新认定包装造假', robust: '核研发人员费用与成果后推荐，得罪中介', aggressive: '取消包装企业推荐并通报中介', harmonious: '先推荐证据齐全企业，争议企业补核', delay: '暂缓推荐等待研发核验', returnInfo: '认定通过、研发投入和企业存续', quantity: '涉及一批高新认定推荐' },
        { key: 'rd-project', project: 'tech-innovation', object: '科技计划项目立项验收', actor: '科研团队与应用单位', opponent: '重复申报科技项目的单位', resource: '科技计划项目资金', sticking: '立项进度与成果真实性冲突', evaluation: '科技项目验收质量和转化率', redline: '科技项目重复申报和验收放水', robust: '查重并按成果验收拨付，得罪重复申报单位', aggressive: '终止重复项目并追回资金', harmonious: '先验收成熟成果，争议部分复核', delay: '暂缓验收等待成果证据', returnInfo: '成果验收、资金使用和应用反馈', quantity: '涉及一批科技计划项目' },
        { key: 'innovation-platform', project: 'tech-innovation', object: '创新平台建设扶持', actor: '企业研发人员与高校团队', opponent: '只挂牌不运行的平台申报方', resource: '创新平台扶持资金', sticking: '挂牌数量与实际运行冲突', evaluation: '创新平台实际运行率', redline: '虚报创新平台运行成效', robust: '核人员设备与课题后扶持，得罪挂牌方', aggressive: '撤销空转平台资格并通报', harmonious: '先扶持已运行平台，其余限期整改', delay: '维持平台名单等待运行评估', returnInfo: '平台课题、人员到岗和企业使用', quantity: '涉及一批创新平台扶持' },
        { key: 'achievement-transfer', project: 'tech-innovation', object: '科技成果转化对接', actor: '应用企业与科研团队', opponent: '夸大成果成熟度的转让方', resource: '成果转化服务与资金', sticking: '转化速度与成果成熟度冲突', evaluation: '科技成果实际转化率', redline: '夸大成果骗取转化资金', robust: '核中试数据后对接转化，得罪转让方', aggressive: '终止虚假转化项目并追责', harmonious: '先中试验证再扩大应用', delay: '暂缓转化等待中试结果', returnInfo: '中试结果、企业应用和收益分配', quantity: '涉及一批科技成果转化' },
        { key: 'ip-protection', project: 'tech-ip', object: '知识产权侵权纠纷处置', actor: '权利人与消费者', opponent: '拒不停侵的侵权企业', resource: '知识产权行政保护', sticking: '维权速度与证据认定冲突', evaluation: '侵权纠纷实质化解率', redline: '侵犯知识产权行政背书', robust: '核权利证据后责令停侵，得罪侵权企业', aggressive: '集中查处侵权企业并公开曝光', harmonious: '先停高风险侵权产品再调解赔偿', delay: '暂缓处置等待证据补齐', returnInfo: '停侵情况、赔偿履行和市场反馈', quantity: '涉及一批知识产权侵权纠纷' },
        { key: 'patent-quality', project: 'tech-ip', object: '专利质量与非正常申请清理', actor: '真实发明人与企业', opponent: '批量编造专利的代理机构', resource: '知识产权资助资金', sticking: '专利数量与质量冲突', evaluation: '高价值专利占比', redline: '非正常专利申请套取资助', robust: '按授权维持与应用质量资助，得罪代理机构', aggressive: '取消编造专利资助并通报代理', harmonious: '先资助已应用专利，其余观察维持', delay: '维持资助等待质量评估', returnInfo: '专利授权维持、应用和资助追回', quantity: '涉及一批专利资助清理' },
        { key: 'radio-frequency', project: 'tech-ip', object: '无线电频率台站干扰处置', actor: '通信用户与重点单位', opponent: '擅自设台干扰的单位', resource: '无线电频率台站管理', sticking: '用频需求与干扰秩序冲突', evaluation: '无线电干扰处置率', redline: '擅自设台干扰重要通信', robust: '监测定位后责令关停干扰台站', aggressive: '集中查处擅自设台并没收设备', harmonious: '先保障重点通信再规范用频', delay: '继续监测等待干扰源确认', returnInfo: '干扰消除、台站整改和用户反馈', quantity: '涉及一批无线电台站干扰' },
        { key: 'sme-service', project: 'tech-industry', object: '中小企业清欠与服务', actor: '被拖欠账款的中小企业', opponent: '拖欠账款的大企业与项目单位', resource: '中小企业服务协调', sticking: '清欠进度与付款方资金冲突', evaluation: '中小企业账款清偿率', redline: '以服务名义向企业摊派收费', robust: '逐笔核账并压实清偿时限，得罪拖欠方', aggressive: '通报恶意拖欠单位并限制扶持', harmonious: '先清小额账款，大额分期清偿', delay: '维持协调等待付款方筹资', returnInfo: '账款清偿、企业经营和投诉变化', quantity: '涉及一批中小企业账款清欠' }
      ]
    },
    fsr: {
      id: 'fsr', name: '金融资产监督管理',
      toolbox: {
        money: ['国有资本经营收益', '国企改革与风险处置资金', '地方金融风险处置协调资源'], people: ['国有企业职工', '金融机构客户', '地方金融组织', '国有资产承租受让方'],
        quotas: ['国企负责人考核名额', '国有资产处置审批名额', '混合所有制改革试点名额', '风险处置支持额度'],
        permits: ['国有资产处置审核', '国企重大事项审核', '地方金融组织监管协调', '产权交易监督'],
        evaluation: '金融风险处置、国企经营质量、国有资产保值增值和职工债权人权益保障',
        redlines: ['隐性担保和违规兜底', '国有资产低价处置', '干预金融机构正常经营', '国企人事考核走过场'],
        opponents: ['隐瞒风险的金融机构', '低价处置资产的国企负责人', '逃废债务企业', '要求违规兜底的项目方'],
        crossLineRole: '核金融风险、国企债务与国有资产处置边界',
        resources: ['金融机构风险协调处置', '国企资产人事考核', '国有资产处置审核', '产权交易监督', '国有资本经营收益', '地方金融组织监管'],
        chiefVerbs: ['定金融风险处置盘子', '审国企重大事项', '管国有资产处置', '考核国企负责人', '督办产权交易', '请示县长'],
        deputyVerbs: ['分管金融风险协调', '协调国企改革', '督办资产处置', '提考核处置方案', '请示主任'],
        innerVerbs: ['拟风险处置方案', '把关资产评估材料', '拟国企考核口径', '督查产权交易', '请示'],
        staffVerbs: ['核国企资产台账', '核对债务与担保清单', '记录风险处置会议', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '金融风险已隔离、国企债务已压降或国有资产已规范处置，职工债权人权益得到保障',
          partial: '只完成方案审批程序，风险出清、债务偿还或资产交割仍未闭环',
          bad: '隐性担保、低价处置或逃废债风险扩大，职工债权人投诉集中',
          resubmit: '企业补齐材料后，争议集中到资产估值、债务责任和处置程序',
          deferred: '等待期间机构风险、国企债务和资产流失风险扩大' }
      },
      projects: [
        { id: 'fsr-risk', name: '地方金融风险处置', impact: 47, owner: '县金融资产监督管理局', beneficiaries: '金融消费者与辖区企业',
          responsibility: 0.74, initial: { progress: 10, quality: 56, support: 51, legitimacy: 64, demand: 68, risk: 30 },
          nodeActions: ['风险隔离与客户权益同步处置', '先处置高风险机构业务', '集中打击非法金融活动', '维持现有风险监测观察'] },
        { id: 'fsr-soe', name: '国企改革与经营质量提升', impact: 45, owner: '县金融资产监督管理局', beneficiaries: '国企职工与辖区群众',
          responsibility: 0.73, initial: { progress: 11, quality: 57, support: 52, legitimacy: 65, demand: 66, risk: 16 },
          nodeActions: ['国企改革与人事考核同步压实', '先推进成熟改革企业', '集中清理僵尸低效企业', '维持现有国企经营盘子观察'] },
        { id: 'fsr-assets', name: '国有资产规范处置与保值增值', impact: 43, owner: '县金融资产监督管理局', beneficiaries: '全体辖区群众',
          responsibility: 0.72, initial: { progress: 12, quality: 58, support: 53, legitimacy: 66, demand: 64 },
          nodeActions: ['资产清查与规范处置同步推进', '先处置闲置低效资产', '集中追回流失国有资产', '维持现有资产处置节奏'] }
      ],
      domains: [
        { key: 'institution-risk', project: 'fsr-risk', object: '辖区金融机构风险协调处置', actor: '金融消费者与辖区企业', opponent: '隐瞒不良资产的机构负责人', resource: '金融风险协调处置', sticking: '风险暴露与客户挤兑风险冲突', evaluation: '金融风险隔离处置率', redline: '隐性担保和违规兜底', robust: '核实风险后隔离处置并保障客户权益，得罪机构负责人', aggressive: '公开风险并集中处置问题业务', harmonious: '先保障小额客户权益再分步处置', delay: '维持监测等待上级处置方案', returnInfo: '风险隔离、客户兑付和机构经营变化', quantity: '涉及辖区金融机构风险处置' },
        { key: 'illegal-finance', project: 'fsr-risk', object: '非法集资风险排查处置', actor: '参与群众与辖区商户', opponent: '以高息揽资的非法集资组织者', resource: '非法金融活动排查', sticking: '处置速度与群众损失挽回冲突', evaluation: '非法集资风险处置率', redline: '放任非法集资扩大', robust: '排查资金链后协同处置并挽损，得罪组织者', aggressive: '集中查处非法集资并公开警示', harmonious: '先冻结高风险资金再逐户核损', delay: '继续排查等待证据齐全', returnInfo: '资金冻结、群众挽损和风险扩散', quantity: '涉及一批非法集资风险排查' },
        { key: 'local-finance-org', project: 'fsr-risk', object: '地方金融组织监管', actor: '小微企业与金融消费者', opponent: '违规放贷收费的地方金融组织', resource: '地方金融组织监管', sticking: '融资服务与违规经营冲突', evaluation: '地方金融组织合规率', redline: '放任地方金融组织违规经营', robust: '核业务台账后限期整改违规经营', aggressive: '停业整顿高风险地方金融组织', harmonious: '先整改高收费业务再全面规范', delay: '维持日常监管等待检查排期', returnInfo: '违规整改、企业融资和消费者投诉', quantity: '涉及一批地方金融组织监管' },
        { key: 'guarantee-risk', project: 'fsr-risk', object: '融资担保代偿风险处置', actor: '被担保小微企业', opponent: '逃废债务的被担保企业', resource: '融资担保风险处置', sticking: '代偿责任与追偿能力冲突', evaluation: '担保代偿追偿率', redline: '违规担保和隐性兜底', robust: '核担保责任后代偿并追偿，得罪逃废债企业', aggressive: '集中追偿逃废债并限制融资', harmonious: '先代偿保企业经营再分期追偿', delay: '暂缓代偿等待企业自救', returnInfo: '代偿金额、追偿进度和企业存续', quantity: '涉及一批融资担保代偿' },
        { key: 'soe-reform', project: 'fsr-soe', object: '国有企业改革重组', actor: '国企职工与债权人', opponent: '阻挠改革保既得利益的管理层', resource: '国企改革重组审批', sticking: '改革效率与职工安置冲突', evaluation: '国企改革经营质量', redline: '借改革侵吞国有资产', robust: '清产核资后重组并安置职工，得罪管理层', aggressive: '集中清理僵尸企业并追责', harmonious: '先重组成熟企业，其余分步改革', delay: '维持现有企业结构等待方案', returnInfo: '企业经营、职工安置和债权处置', quantity: '涉及一批国企改革重组' },
        { key: 'soe-personnel', project: 'fsr-soe', object: '国企负责人考核任免建议', actor: '国企职工与出资人', opponent: '考核数据造假的国企负责人', resource: '国企负责人考核', sticking: '经营业绩与考核真实性冲突', evaluation: '国企负责人考核公信力', redline: '国企人事考核走过场', robust: '核审计业绩后提出考核任免建议，得罪造假负责人', aggressive: '通报考核造假并建议免职', harmonious: '先考核业绩清晰企业，争议企业复核', delay: '暂缓考核等待审计结果', returnInfo: '考核结果、企业经营和职工反馈', quantity: '涉及一批国企负责人考核' },
        { key: 'soe-debt', project: 'fsr-soe', object: '国有企业债务风险压降', actor: '国企职工与债权人', opponent: '隐瞒债务的国企负责人', resource: '国企债务监管', sticking: '保经营与压债务冲突', evaluation: '国企资产负债率和偿债能力', redline: '国企隐性债务和违规担保', robust: '逐笔核债务担保后压降，得罪隐瞒负责人', aggressive: '集中处置高风险债务并追责', harmonious: '先压高息债务，经营性债务展期规范', delay: '维持债务结构等待经营好转', returnInfo: '债务余额、偿债能力和职工工资', quantity: '涉及一批国企债务压降' },
        { key: 'zombie-soe', project: 'fsr-soe', object: '僵尸低效企业清理', actor: '企业职工与债权人', opponent: '靠输血维持的僵尸企业管理层', resource: '僵尸企业处置', sticking: '清理效率与职工安置冲突', evaluation: '僵尸企业清理率', redline: '长期输血维持僵尸企业', robust: '核资产债务后分类处置并安置职工', aggressive: '集中注销僵尸企业并追责', harmonious: '先处置无职工企业，其余分步安置', delay: '继续维持等待重组机会', returnInfo: '企业注销、职工安置和债权清偿', quantity: '涉及一批僵尸低效企业' },
        { key: 'asset-disposal', project: 'fsr-assets', object: '国有资产处置审核', actor: '辖区群众与潜在受让方', opponent: '要求低价受让资产的关系方', resource: '国有资产处置审核权', sticking: '处置速度与资产价值冲突', evaluation: '国有资产处置增值率', redline: '国有资产低价处置', robust: '评估公开竞价后处置，得罪关系方', aggressive: '终止低价处置并追查责任', harmonious: '先处置权属清晰资产，争议资产复核', delay: '暂缓处置等待评估完善', returnInfo: '处置价格、交割进度和群众反馈', quantity: '涉及一批国有资产处置' },
        { key: 'capital-income', project: 'fsr-assets', object: '国有资本经营收益收缴', actor: '辖区群众与国企职工', opponent: '截留收益的国企管理层', resource: '国有资本经营收益', sticking: '企业留利与收益上缴冲突', evaluation: '国有资本收益收缴率', redline: '截留挪用国有资本收益', robust: '核利润后按比例收缴收益，得罪管理层', aggressive: '追缴截留收益并通报企业', harmonious: '先收缴成熟企业收益，困难企业分期', delay: '暂缓收缴等待企业经营好转', returnInfo: '收益入库、企业经营和职工待遇', quantity: '涉及一批国有资本收益收缴' },
        { key: 'property-trading', project: 'fsr-assets', object: '国有产权交易监督', actor: '竞买人与辖区群众', opponent: '围标串标的竞买方', resource: '产权交易监督', sticking: '交易效率与公开公平冲突', evaluation: '产权交易公开竞价率', redline: '国有产权场外低价交易', robust: '公开挂牌竞价并监督交割，得罪围标方', aggressive: '终止围标交易并追查责任', harmonious: '先交易权属清晰产权，争议产权复核', delay: '暂缓交易等待挂牌条件', returnInfo: '竞价结果、交割进度和投诉变化', quantity: '涉及一批国有产权交易' },
        { key: 'asset-inventory', project: 'fsr-assets', object: '国有资产清查盘活', actor: '辖区群众与使用单位', opponent: '隐瞒闲置资产的单位负责人', resource: '国有资产清查盘活', sticking: '盘活收益与权属争议冲突', evaluation: '闲置国有资产盘活率', redline: '隐瞒占用国有资产', robust: '逐项清查权属后盘活闲置资产，得罪隐瞒单位', aggressive: '集中收回被占用国有资产并追责', harmonious: '先盘活权属清晰资产，争议资产确权', delay: '维持清查等待权属核实', returnInfo: '资产盘活收益、权属确权和占用清理', quantity: '涉及一批国有资产清查盘活' }
      ]
    },
    tax: {
      id: 'tax', name: '税务',
      toolbox: {
        money: ['税收与社保费收入', '出口退税与留抵退税资金', '减税降费政策红利'], people: ['纳税人缴费人', '重点税源企业', '个体工商户', '社保缴费单位'],
        quotas: ['稽查选案名额', '退税审核批次', '纳税信用修复名额', '优惠政策享受资格'],
        permits: ['税务登记与发票管理', '退税审核', '税收优惠核验', '税务稽查处理处罚'],
        evaluation: '组织收入质量、减税降费落实、退税效率、稽查质效和纳税人满意度',
        redlines: ['收过头税和预征摊派', '选择性执法和人情稽查', '虚开发票骗取退税', '泄露纳税人信息'],
        opponents: ['偷逃税企业', '虚开发票团伙', '要求收过头税的地方压力', '骗取税收优惠的企业'],
        crossLineRole: '核税收政策、发票链条与企业真实经营边界',
        resources: ['税收征管', '税务稽查', '退税审核', '税收优惠核验', '发票管理', '纳税信用管理'],
        chiefVerbs: ['定征管稽查盘子', '审退税优惠', '管发票风险', '组织收入依法征收', '督办欠税清缴', '请示上级税务局'],
        deputyVerbs: ['分管征管稽查', '协调退税审核', '督办欠税清缴', '提风险应对方案', '请示局长'],
        innerVerbs: ['拟征管稽查方案', '把关退税优惠材料', '拟发票风险清单', '督查基层税务所', '请示'],
        staffVerbs: ['核申报发票数据', '核对退税凭证', '记录纳税人诉求', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '税款已依法入库、退税已到账或稽查已结案，纳税人确认办理结果',
          partial: '只完成申报审核程序，税款入库、退税到账或案件结案仍未闭环',
          bad: '收过头税、虚开发票或骗税风险扩大，企业投诉和执法风险集中',
          resubmit: '纳税人补齐材料后，争议集中到经营真实性、发票链条和优惠资格',
          deferred: '等待期间欠税累积、退税积压和企业资金压力扩大' }
      },
      projects: [
        { id: 'tax-collection', name: '依法组织收入与税源管理', impact: 45, owner: '县税务局', beneficiaries: '辖区群众与纳税人',
          responsibility: 0.73, initial: { progress: 12, quality: 58, support: 52, legitimacy: 66, demand: 66, risk: 14 },
          nodeActions: ['税源管理与依法征收同步压实', '先管好重点税源企业', '集中清缴历史欠税', '维持现有征管节奏观察'] },
        { id: 'tax-service', name: '退税优惠与纳税服务', impact: 43, owner: '县税务局', beneficiaries: '企业与个体工商户',
          responsibility: 0.72, initial: { progress: 11, quality: 57, support: 55, legitimacy: 65, demand: 65 },
          nodeActions: ['退税效率与风险核验同步提升', '先办无争议退税优惠', '集中清理退税积压', '维持现有纳税服务节奏'] },
        { id: 'tax-compliance', name: '税务稽查与发票风险治理', impact: 44, owner: '县税务局', beneficiaries: '守法纳税人与辖区群众',
          responsibility: 0.72, initial: { progress: 10, quality: 56, support: 53, legitimacy: 64, demand: 64, risk: 22 },
          nodeActions: ['稽查选案与发票治理同步推进', '先查重大虚开骗税线索', '集中打击虚开发票团伙', '维持现有风险应对节奏'] }
      ],
      domains: [
        { key: 'revenue-pressure', project: 'tax-collection', object: '组织收入进度与依法征收', actor: '纳税企业与辖区群众', opponent: '要求提前预征摊派的地方压力', resource: '税收征收管理', sticking: '收入进度与依法征收冲突', evaluation: '组织收入质量和企业满意度', redline: '收过头税和预征摊派', robust: '依法按期征收并说明税源实情，得罪施压方', aggressive: '公开拒绝预征摊派并向上报告', harmonious: '先催缴到期税款，未到期不提前征收', delay: '维持征收节奏等待税源回升', returnInfo: '税款入库、企业经营和投诉变化', quantity: '涉及全县组织收入进度' },
        { key: 'key-tax-source', project: 'tax-collection', object: '重点税源企业管理', actor: '重点企业与辖区群众', opponent: '隐瞒收入的重点税源企业', resource: '重点税源管理', sticking: '服务企业与核实税基冲突', evaluation: '重点税源申报准确率', redline: '选择性执法和人情征管', robust: '核经营数据后辅导申报，得罪隐瞒企业', aggressive: '集中核查重点企业并补税处罚', harmonious: '先辅导自查补报，拒不整改再稽查', delay: '维持日常管理等待申报期', returnInfo: '申报补税、企业经营和税源变化', quantity: '涉及一批重点税源企业' },
        { key: 'arrears', project: 'tax-collection', object: '欠税清缴与强制执行', actor: '守法纳税人与辖区群众', opponent: '转移资产逃避欠税的企业', resource: '欠税清缴执法', sticking: '清缴力度与企业存续冲突', evaluation: '欠税清缴率', redline: '放任欠税和选择性清缴', robust: '核资产后分期清缴并保经营，得罪逃税企业', aggressive: '集中强制执行欠税并公开曝光', harmonious: '先清小额欠税，大额分期清缴', delay: '暂缓清缴等待企业自救', returnInfo: '欠税入库、企业存续和职工工资', quantity: '涉及一批欠税清缴' },
        { key: 'social-fee', project: 'tax-collection', object: '社会保险费征收争议', actor: '缴费职工与用人单位', opponent: '少报缴费基数的用人单位', resource: '社保费征收管理', sticking: '征收进度与职工权益冲突', evaluation: '社保费申报准确率', redline: '放任少报缴费基数', robust: '核工资基数后辅导补缴，得罪用人单位', aggressive: '集中核查少报单位并追缴', harmonious: '先补缴职工个人部分，单位部分分期', delay: '维持征收等待基数核实', returnInfo: '社保补缴、职工权益和单位经营', quantity: '涉及一批社保费征收争议' },
        { key: 'tax-refund', project: 'tax-service', object: '出口与留抵退税审核', actor: '等待退税的企业工人', opponent: '骗取退税的企业', resource: '退税审核权', sticking: '退税速度与骗税风险冲突', evaluation: '退税到账效率和骗税拦截率', redline: '虚开发票骗取退税', robust: '核发票货物流后快速退税，得罪骗税企业', aggressive: '集中查处骗税企业并追回退税', harmonious: '先退无争议部分，争议部分核查', delay: '暂缓退税等待凭证核实', returnInfo: '退税到账、企业资金和骗税拦截', quantity: '涉及一批退税审核' },
        { key: 'tax-preference', project: 'tax-service', object: '减税降费优惠落实', actor: '小微企业与个体工商户', opponent: '骗取税收优惠的企业', resource: '税收优惠核验', sticking: '政策直达与资格真实性冲突', evaluation: '减税降费落实率', redline: '骗取税收优惠和政策截留', robust: '核资格后直达优惠，得罪骗取企业', aggressive: '追回骗取优惠并通报企业', harmonious: '先落实无争议优惠，争议资格复核', delay: '暂缓落实等待资格核实', returnInfo: '优惠到账、企业经营和投诉变化', quantity: '涉及一批减税降费落实' },
        { key: 'individual-tax', project: 'tax-service', object: '个人所得税汇算争议', actor: '纳税职工与家庭', opponent: '虚报专项扣除的纳税人', resource: '个税汇算审核', sticking: '退税便利与扣除真实性冲突', evaluation: '个税汇算准确率', redline: '虚报扣除骗取退税', robust: '核扣除凭证后办理汇算，得罪虚报人', aggressive: '集中核查虚报扣除并追缴', harmonious: '先退无争议税款，争议扣除复核', delay: '暂缓汇算等待凭证补齐', returnInfo: '退税到账、补税入库和纳税人反馈', quantity: '涉及一批个税汇算争议' },
        { key: 'tax-credit', project: 'tax-service', object: '纳税信用评价修复', actor: '守信企业与交易伙伴', opponent: '造假修复信用的企业', resource: '纳税信用管理', sticking: '信用激励与修复真实性冲突', evaluation: '纳税信用评价公信力', redline: '纳税信用评价造假', robust: '核整改事实后修复信用，得罪造假企业', aggressive: '取消造假修复并降级信用', harmonious: '先修复已整改企业，争议企业观察', delay: '维持信用等级等待整改验证', returnInfo: '信用修复、企业融资和申报行为', quantity: '涉及一批纳税信用修复' },
        { key: 'audit-selection', project: 'tax-compliance', object: '税务稽查选案与查处', actor: '守法纳税人与辖区群众', opponent: '偷逃税企业负责人', resource: '税务稽查执法', sticking: '稽查力度与企业经营冲突', evaluation: '稽查查补率和结案质量', redline: '选择性执法和人情稽查', robust: '按风险选案查处并保障申辩，得罪偷税企业', aggressive: '集中稽查高风险企业并公开曝光', harmonious: '先自查补报，拒不整改再稽查', delay: '暂缓选案等待线索核实', returnInfo: '查补税款、企业整改和申辩结果', quantity: '涉及一批税务稽查案件' },
        { key: 'false-invoice', project: 'tax-compliance', object: '虚开发票团伙治理', actor: '守法企业与辖区群众', opponent: '虚开发票团伙', resource: '发票风险管理', sticking: '打击速度与证据链完整冲突', evaluation: '虚开发票拦截率', redline: '虚开发票骗取退税', robust: '核发票链条后协同打击虚开团伙', aggressive: '集中查处虚开企业并移送公安', harmonious: '先停高风险发票开具再逐户核查', delay: '继续监测等待证据链齐全', returnInfo: '虚开拦截、税款追回和企业整改', quantity: '涉及一批虚开发票治理' },
        { key: 'invoice-service', project: 'tax-compliance', object: '发票申领与风险核验', actor: '正常经营企业与商户', opponent: '超经营规模申领发票的企业', resource: '发票申领管理', sticking: '用票便利与虚开风险冲突', evaluation: '发票申领便利度和风险拦截率', redline: '无依据限票和放任虚开', robust: '核经营规模后足量供票，得罪超量申领企业', aggressive: '集中核查异常用票企业并限票', harmonious: '先保障正常用票，异常部分核查', delay: '维持供票额度等待经营核实', returnInfo: '企业用票、经营开票和风险拦截', quantity: '涉及一批发票申领核验' },
        { key: 'enterprise-exit', project: 'tax-compliance', object: '企业注销迁移税务清算', actor: '企业职工与债权人', opponent: '逃避清算的企业负责人', resource: '税务清算管理', sticking: '注销便利与税款清缴冲突', evaluation: '注销清算税款清缴率', redline: '放任企业逃避税务清算', robust: '核账清税后办理注销，得罪逃避负责人', aggressive: '集中追缴注销企业欠税并追责', harmonious: '先清无争议税款，争议部分担保', delay: '暂缓注销等待账目核实', returnInfo: '税款清缴、职工债权和注销进度', quantity: '涉及一批企业注销清算' }
      ]
    },
    tobacco: {
      id: 'tobacco', name: '烟草专卖',
      toolbox: {
        money: ['卷烟经营与烟叶收购资金', '专卖执法与市场整顿资源', '零售户服务投入'], people: ['卷烟零售户', '烟农', '消费者', '烟叶种植户'],
        quotas: ['烟草专卖零售许可证名额', '紧俏卷烟货源配给', '烟叶种植收购计划', '零售户档位名额'],
        permits: ['烟草专卖零售许可', '专卖执法检查', '烟叶收购合同管理', '卷烟货源配给'],
        evaluation: '专卖市场秩序、假私烟治理、零售户满意度、烟叶收购质量和未成年人保护',
        redlines: ['超范围发放专卖许可', '关系户优先配货', '截留倒卖紧俏货源', '向未成年人售烟放任不管'],
        opponents: ['假私烟贩售团伙', '要求关系配货的零售户', '无证经营户', '倒卖真烟的烟贩'],
        crossLineRole: '核专卖许可、货源配给与零售市场秩序边界',
        resources: ['烟草专卖许可', '卷烟货源配给', '打假打私执法', '零售户档位管理', '烟叶收购合同', '卷烟市场检查'],
        chiefVerbs: ['定专卖市场盘子', '审零售许可', '管货源配给', '打假打私', '督办烟叶收购', '请示上级烟草局'],
        deputyVerbs: ['分管专卖执法', '协调货源配给', '督办市场检查', '提零售户管理方案', '请示局长'],
        innerVerbs: ['拟许可配给方案', '把关零售户档位材料', '拟市场检查清单', '督查基层专卖所', '请示'],
        staffVerbs: ['核零售许可场所', '核对货源配给台账', '记录市场检查线索', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '许可已规范办理、货源已公平配给或假私烟已查处，零售户消费者确认结果',
          partial: '只完成许可检查程序，货源到店、假烟清除或烟叶交售仍未闭环',
          bad: '关系配货、假私烟或无证经营风险扩大，零售户投诉集中',
          resubmit: '零售户补齐材料后，争议集中到经营场所、档位评定和配给标准',
          deferred: '等待期间零售户缺货、假私烟流入和烟叶交售压力扩大' }
      },
      projects: [
        { id: 'tobacco-monopoly', name: '专卖许可与零售户规范管理', impact: 42, owner: '县烟草专卖局', beneficiaries: '零售户与消费者',
          responsibility: 0.72, initial: { progress: 12, quality: 58, support: 54, legitimacy: 66, demand: 63 },
          nodeActions: ['许可规范与零售户服务同步提升', '先清理无证经营户', '集中整治许可挂靠转让', '维持现有许可管理节奏'] },
        { id: 'tobacco-market', name: '卷烟市场打假打私与货源公平配给', impact: 44, owner: '县烟草专卖局', beneficiaries: '零售户与消费者',
          responsibility: 0.73, initial: { progress: 11, quality: 57, support: 53, legitimacy: 65, demand: 65, risk: 20 },
          nodeActions: ['打假打私与公平配给同步推进', '先查处重大假私烟线索', '集中整治真烟非法流通', '维持现有市场检查节奏'] },
        { id: 'tobacco-leaf', name: '烟叶种植收购与烟农收益保障', impact: 41, owner: '县烟草专卖局', beneficiaries: '烟农与产区群众',
          responsibility: 0.71, initial: { progress: 10, quality: 56, support: 54, legitimacy: 64, demand: 62, risk: 12 },
          nodeActions: ['烟叶合同与收购质量同步把关', '先保障成熟烟叶交售', '集中清理合同外收购', '维持现有烟叶收购安排'] }
      ],
      domains: [
        { key: 'retail-license', project: 'tobacco-monopoly', object: '烟草零售许可证新办', actor: '申请零售户与周边消费者', opponent: '不符合间距要求的关系户', resource: '零售许可证名额', sticking: '办证便利与合理布局冲突', evaluation: '零售许可规范率', redline: '超范围发放专卖许可', robust: '核场所间距后依法办证，得罪关系户', aggressive: '取消违规许可并通报经办人', harmonious: '先办符合布局申请，争议申请复核', delay: '暂缓办证等待布局核实', returnInfo: '许可证办理、零售户经营和投诉变化', quantity: '涉及一批零售许可证新办' },
        { key: 'license-renewal', project: 'tobacco-monopoly', object: '零售许可证延续变更', actor: '零售户与消费者', opponent: '挂靠转让许可证的经营户', resource: '许可证延续审核', sticking: '延续便利与实际经营人一致冲突', evaluation: '许可证延续规范率', redline: '许可证挂靠转让', robust: '核实际经营人场所后延续，得罪挂靠户', aggressive: '注销挂靠许可证并通报', harmonious: '先延续无争议许可，挂靠许可整改', delay: '暂缓延续等待场所核实', returnInfo: '许可延续、实际经营和市场秩序', quantity: '涉及一批许可证延续变更' },
        { key: 'retailer-tier', project: 'tobacco-monopoly', object: '零售户档位评定', actor: '中小零售户', opponent: '刷单抬档的大零售户', resource: '零售户档位名额', sticking: '档位激励与评定公平冲突', evaluation: '零售户档位评定公信力', redline: '档位评定造假和关系抬档', robust: '核真实销售后评定档位，得罪刷单户', aggressive: '取消刷单户档位并通报', harmonious: '先评定数据清晰零售户，争议户复核', delay: '维持档位等待销售核实', returnInfo: '档位变化、零售户经营和投诉', quantity: '涉及一批零售户档位评定' },
        { key: 'minor-protection', project: 'tobacco-monopoly', object: '向未成年人售烟治理', actor: '未成年人与家长', opponent: '向学生售烟的零售户', resource: '专卖市场检查', sticking: '零售收益与未成年人保护冲突', evaluation: '未成年人售烟查处率', redline: '向未成年人售烟放任不管', robust: '核查售烟证据后处罚整改，得罪违规零售户', aggressive: '集中查处售烟给未成年人门店', harmonious: '先整改校园周边门店再全面检查', delay: '维持巡查等待证据核实', returnInfo: '门店整改、家长反馈和校园周边秩序', quantity: '涉及一批未成年人售烟治理' },
        { key: 'supply-allocation', project: 'tobacco-market', object: '紧俏卷烟货源配给', actor: '中小零售户', opponent: '要求关系优先配货的大户', resource: '紧俏卷烟货源', sticking: '货源有限与配给公平冲突', evaluation: '货源配给公平满意度', redline: '关系户优先配货', robust: '按档位销量公开配给，得罪关系大户', aggressive: '通报关系配货并调整配给', harmonious: '先保中小户基本货源，紧俏烟按档分配', delay: '维持配给等待货源到仓', returnInfo: '货源到店、零售户销售和投诉变化', quantity: '涉及全县紧俏卷烟配给' },
        { key: 'counterfeit', project: 'tobacco-market', object: '假冒卷烟打假查处', actor: '消费者与守法零售户', opponent: '假冒卷烟贩售团伙', resource: '专卖打假执法', sticking: '查处速度与证据链完整冲突', evaluation: '假烟查处率和市场净化率', redline: '放任假烟流入市场', robust: '核线索后协同查处假烟团伙', aggressive: '集中查处假烟窝点并公开曝光', harmonious: '先下架高风险假烟再追源头', delay: '继续摸排等待证据链齐全', returnInfo: '假烟查获、源头追溯和市场反馈', quantity: '涉及一批假冒卷烟查处' },
        { key: 'smuggling', project: 'tobacco-market', object: '走私烟与真烟非法流通治理', actor: '守法零售户与消费者', opponent: '倒卖真烟的烟贩', resource: '专卖打私执法', sticking: '市场供应与非法流通治理冲突', evaluation: '非法流通查处率', redline: '截留倒卖紧俏货源', robust: '核物流资金后查处非法流通，得罪烟贩', aggressive: '集中查处倒卖真烟网络', harmonious: '先保障正常货源再整治非法流通', delay: '继续监测等待流通线索', returnInfo: '非法烟查获、货源秩序和零售户反馈', quantity: '涉及一批真烟非法流通治理' },
        { key: 'market-inspection', project: 'tobacco-market', object: '卷烟市场日常检查', actor: '零售户与消费者', opponent: '无证经营卷烟的商户', resource: '卷烟市场检查', sticking: '检查频次与零售户负担冲突', evaluation: '市场检查问题整改率', redline: '执法逐利和重复检查扰民', robust: '按风险检查并限期整改，得罪无证商户', aggressive: '集中查处无证经营并没收卷烟', harmonious: '先整改高风险门店，其余指导规范', delay: '维持巡查等待检查排期', returnInfo: '问题整改、无证经营清理和零售户反馈', quantity: '涉及一批卷烟市场检查' },
        { key: 'retail-price', project: 'tobacco-market', object: '卷烟零售价格秩序', actor: '消费者与中小零售户', opponent: '低价倾销扰乱市场的大户', resource: '零售价格秩序维护', sticking: '价格竞争与市场秩序冲突', evaluation: '零售价格秩序稳定率', redline: '低价倾销和价格串通', robust: '核销售数据后规范价格秩序，得罪倾销大户', aggressive: '通报低价倾销并调整货源档位', harmonious: '先规范紧俏烟价格再全面引导', delay: '继续监测等待价格回稳', returnInfo: '零售价格、零售户收益和消费者反馈', quantity: '涉及一批卷烟零售价格秩序' },
        { key: 'leaf-contract', project: 'tobacco-leaf', object: '烟叶种植合同签订', actor: '烟农与产区群众', opponent: '虚报种植面积的种植户', resource: '烟叶种植收购计划', sticking: '计划面积与真实种植冲突', evaluation: '烟叶合同履约率', redline: '虚报烟叶种植面积', robust: '核地块面积后签订合同，得罪虚报户', aggressive: '取消虚报合同并通报', harmonious: '先签面积清晰烟农，争议地块复核', delay: '暂缓签约等待面积核实', returnInfo: '合同签订、烟叶长势和烟农反馈', quantity: '涉及一批烟叶种植合同' },
        { key: 'leaf-purchase', project: 'tobacco-leaf', object: '烟叶收购等级质量', actor: '交售烟农', opponent: '压级压价的收购人员', resource: '烟叶收购资金', sticking: '收购质量与烟农收益冲突', evaluation: '烟叶收购等级准确率', redline: '压级压价损害烟农收益', robust: '公开验级后按质收购，得罪压级人员', aggressive: '查处压级压价并补付烟农', harmonious: '先收购等级清晰烟叶，争议烟叶复验', delay: '暂缓收购等待验级复核', returnInfo: '烟叶交售、烟农收入和等级争议', quantity: '涉及一批烟叶收购' },
        { key: 'leaf-support', project: 'tobacco-leaf', object: '烟农生产扶持与灾害救助', actor: '受灾烟农与产区群众', opponent: '虚报受灾面积的种植户', resource: '烟叶生产扶持资金', sticking: '扶持速度与受灾真实性冲突', evaluation: '烟农扶持到达率', redline: '虚报灾害套取扶持资金', robust: '核受灾地块后发放扶持，得罪虚报户', aggressive: '追回虚报扶持并通报', harmonious: '先救助重灾烟农，其余核实后发放', delay: '暂缓扶持等待灾情核实', returnInfo: '扶持到户、烟叶恢复和烟农反馈', quantity: '涉及一批烟农生产扶持' }
      ]
    },
    health: {
      id: 'health', name: '卫生健康',
      toolbox: {
        money: ['医保基金与定点机构结算资金', '公共卫生服务经费', '医院建设与设备投入'], people: ['患者与参保群众', '医护人员', '老年人与孕产妇儿童', '传染病密切接触者'],
        quotas: ['医院床位与重点专科名额', '定点医药机构资格', '疫苗接种与筛查名额', '基层医护编制与培训名额'],
        permits: ['医疗机构与医护执业监管', '医保定点协议管理', '卫生监督执法', '疾控监测与疫情报告'],
        evaluation: '就医可及与医疗质量、医保基金安全、疫情报告及时率和群众就医满意度',
        redlines: ['瞒报迟报疫情', '骗保套保放任不管', '无资质行医', '医保基金被套取挪用'],
        opponents: ['骗保套保的定点机构', '瞒报疫情的基层单位', '要求关系床位的说情者', '过度医疗的医疗机构'],
        crossLineRole: '核医疗承接、医保基金与公共卫生风险边界',
        resources: ['医院床位与医护调度', '医保基金监管', '疾控监测报告', '卫生监督执法', '疫苗与公共卫生服务', '分级转诊医共体'],
        chiefVerbs: ['定医疗资源盘子', '审医保定点结算', '管疫情报告处置', '督办医院质量', '协调医护队伍', '请示上级卫健委'],
        deputyVerbs: ['分管医疗医保', '协调医院疾控', '督办疫情报告', '提基金监管方案', '请示主任'],
        innerVerbs: ['拟资源分配方案', '把关医保结算材料', '拟疾控监测清单', '督查医疗机构', '请示'],
        staffVerbs: ['核医保结算明细', '核对疫情报告数据', '记录患者诉求', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '患者已分级就诊、医保已规范结算或疫情已报告处置，群众确认就医结果',
          partial: '只完成报告结算程序，床位落实、基金追回或疫情处置仍未闭环',
          bad: '瞒报疫情、骗保套保或医患纠纷风险扩大，群众投诉集中',
          resubmit: '医疗机构补齐材料后，争议集中到诊疗真实性、结算依据和报告时限',
          deferred: '等待期间床位紧张、基金流失和疫情扩散压力扩大' }
      },
      projects: [
        { id: 'health-service', name: '县域医疗服务与分级诊疗', impact: 46, owner: '县卫生健康委员会', beneficiaries: '辖区患者与参保群众',
          responsibility: 0.74, initial: { progress: 12, quality: 58, support: 56, legitimacy: 66, demand: 70, risk: 16 },
          nodeActions: ['床位医护与分级转诊同步压实', '先保急危重症与基层首诊', '集中整治过度医疗与医患纠纷', '维持现有医疗服务节奏'] },
        { id: 'health-insurance', name: '医保基金监管与待遇保障', impact: 45, owner: '县卫生健康委员会', beneficiaries: '参保群众与定点机构',
          responsibility: 0.73, initial: { progress: 11, quality: 57, support: 55, legitimacy: 65, demand: 68, risk: 20 },
          nodeActions: ['基金监管与待遇落实同步推进', '先查重大骗保套保线索', '集中整治定点机构违规结算', '维持现有医保结算节奏'] },
        { id: 'health-public', name: '公共卫生疾控与卫生应急', impact: 44, owner: '县卫生健康委员会', beneficiaries: '辖区群众',
          responsibility: 0.73, initial: { progress: 10, quality: 56, support: 54, legitimacy: 65, demand: 66, risk: 22 },
          nodeActions: ['监测报告与应急处置同步提升', '先补疫情报告与疫苗接种短板', '集中整治卫生监督执法盲区', '维持现有公共卫生节奏'] }
      ],
      domains: [
        { key: 'hospital-bed', project: 'health-service', object: '医院床位与重点专科配置', actor: '等待住院的患者家庭', opponent: '要求关系优先住院的说情者', resource: '医院床位与专科资源', sticking: '床位有限与公平收治冲突', evaluation: '床位使用率和患者等待时间', redline: '关系床位挤占急危重症', robust: '按病情分级收治并公开床位，得罪说情者', aggressive: '通报关系床位并调整收治顺序', harmonious: '先保急危重症，普通患者分级转诊', delay: '维持收治节奏等待床位周转', returnInfo: '床位周转、患者等待和投诉变化', quantity: '涉及全县医院床位配置' },
        { key: 'doctor-team', project: 'health-service', object: '医护队伍与基层人才留任', actor: '基层患者与乡镇卫生院', opponent: '挖走基层骨干的民营机构', resource: '医护编制与培训名额', sticking: '基层留人与县级医院用人冲突', evaluation: '基层医护在岗率', redline: '基层医疗空转无人值守', robust: '核在岗后补编制待遇留人，得罪挖人机构', aggressive: '集中清退挂名不在岗医护', harmonious: '先保乡镇值守，县级医院轮派支援', delay: '维持排班等待招聘到岗', returnInfo: '医护在岗、基层就诊和群众反馈', quantity: '涉及一批基层医护留任' },
        { key: 'referral', project: 'health-service', object: '分级转诊与县域医共体', actor: '基层首诊患者', opponent: '截留轻症患者的县级医院科室', resource: '分级转诊规则', sticking: '基层首诊与医院收入冲突', evaluation: '基层首诊率和双向转诊率', redline: '截留患者过度医疗', robust: '核病种后双向转诊，得罪截留科室', aggressive: '通报截留轻症并扣减绩效', harmonious: '先转明确病种，争议病种专家会诊', delay: '维持就诊习惯等待医共体磨合', returnInfo: '转诊人次、基层就诊和患者费用', quantity: '涉及一批分级转诊' },
        { key: 'medical-quality', project: 'health-service', object: '医疗质量与医患纠纷处置', actor: '患者家属与辖区群众', opponent: '推诿责任的医疗机构', resource: '医疗质量监管', sticking: '纠纷处置速度与责任认定冲突', evaluation: '医患纠纷化解率', redline: '掩盖医疗差错', robust: '核病历后认定责任并调解，得罪推诿机构', aggressive: '集中查处医疗差错并通报', harmonious: '先救治安抚，责任认定同步推进', delay: '暂缓认定等待鉴定结论', returnInfo: '纠纷化解、患者补偿和医院整改', quantity: '涉及一批医患纠纷处置' },
        { key: 'insurance-fund', project: 'health-insurance', object: '医保基金收支与结算拨付', actor: '参保群众与定点机构', opponent: '要求超支全额兜底的医疗机构', resource: '医保基金结算资金', sticking: '基金安全与机构运转冲突', evaluation: '医保基金结余率和结算及时率', redline: '医保基金穿底风险放任', robust: '核结算明细后按协议拨付，得罪超支机构', aggressive: '扣减违规结算并通报机构', harmonious: '先拨无争议结算，争议部分稽核', delay: '暂缓拨付等待基金测算', returnInfo: '基金结余、机构运转和参保人待遇', quantity: '涉及全县医保基金结算' },
        { key: 'fraud-claims', project: 'health-insurance', object: '骗保套保查处', actor: '参保群众', opponent: '虚假住院套保的定点机构', resource: '医保基金监管执法', sticking: '查处力度与就医便利冲突', evaluation: '骗保查处追回率', redline: '骗保套保放任不管', robust: '核住院病历后追回基金，得罪套保机构', aggressive: '集中查处骗保机构并移送公安', harmonious: '先停高风险结算再逐家稽核', delay: '继续监测等待证据链齐全', returnInfo: '基金追回、机构整改和参保人反馈', quantity: '涉及一批骗保套保查处' },
        { key: 'designated', project: 'health-insurance', object: '定点医药机构协议管理', actor: '参保群众与守规定点机构', opponent: '违规刷卡套现的药店', resource: '医保定点资格', sticking: '定点便利与违规套现冲突', evaluation: '定点机构协议履约率', redline: '定点资格寻租和刷卡套现', robust: '核刷卡记录后处理违规药店，得罪套现药店', aggressive: '解除违规机构定点协议并通报', harmonious: '先整改高风险机构，其余约谈提醒', delay: '维持协议等待检查排期', returnInfo: '定点整改、刷卡秩序和参保人反馈', quantity: '涉及一批定点机构协议管理' },
        { key: 'drug-price', project: 'health-insurance', object: '药耗集采与医保支付标准', actor: '用药患者与参保群众', opponent: '拒采中选药耗的医疗机构', resource: '药耗集采与支付标准', sticking: '降价惠民与临床用药习惯冲突', evaluation: '中选药耗使用率和患者负担', redline: '集采中选药耗断供拒采', robust: '核库存后保障中选药耗供应，得罪拒采机构', aggressive: '通报拒采并扣减医保结算', harmonious: '先保常用中选药，特殊用药备案', delay: '维持采购等待供应稳定', returnInfo: '药耗供应、患者费用和机构执行', quantity: '涉及一批药耗集采执行' },
        { key: 'disease-report', project: 'health-public', object: '传染病监测与疫情报告', actor: '辖区群众与学校企业', opponent: '瞒报迟报疫情的基层单位', resource: '疾控监测报告系统', sticking: '报告及时与单位声誉冲突', evaluation: '疫情报告及时率', redline: '瞒报迟报疫情', robust: '核监测数据后立即报告处置，得罪瞒报单位', aggressive: '通报瞒报单位并追责经办人', harmonious: '先报告处置，责任认定同步核查', delay: '等待复核结果再报告', returnInfo: '疫情处置、密切接触者管理和群众反馈', quantity: '涉及一批传染病监测报告' },
        { key: 'vaccination', project: 'health-public', object: '疫苗接种与免疫规划', actor: '儿童家长与老年群众', opponent: '虚报接种率的基层接种点', resource: '疫苗供应与接种名额', sticking: '接种进度与真实接种冲突', evaluation: '免疫规划接种率真实性', redline: '虚报接种数据', robust: '核接种记录后补种漏种儿童，得罪虚报接种点', aggressive: '通报虚报接种并取消评优', harmonious: '先补种漏种儿童，数据同步核对', delay: '维持接种节奏等待疫苗配送', returnInfo: '实际接种、漏种补种和家长反馈', quantity: '涉及一批疫苗接种' },
        { key: 'health-enforcement', project: 'health-public', object: '卫生监督执法与无资质行医', actor: '就医群众', opponent: '无资质行医的黑诊所', resource: '卫生监督执法', sticking: '执法力度与基层就医便利冲突', evaluation: '无资质行医查处率', redline: '无资质行医放任不管', robust: '核资质后查处黑诊所并引导就医', aggressive: '集中取缔无资质行医场所', harmonious: '先停高风险诊疗再逐家核查', delay: '继续摸排等待证据核实', returnInfo: '黑诊所清理、群众就医和投诉变化', quantity: '涉及一批卫生监督执法' },
        { key: 'emergency-response', project: 'health-public', object: '卫生应急与急救资源调度', actor: '急症患者与辖区群众', opponent: '推诿出车的急救站点', resource: '急救车辆与应急队伍', sticking: '急救响应与资源有限冲突', evaluation: '急救响应时间和处置成功率', redline: '急救推诿延误救治', robust: '核调度记录后压实出车责任，得罪推诿站点', aggressive: '通报急救推诿并调整站点布局', harmonious: '先保重点区域急救覆盖再优化调度', delay: '维持调度等待车辆维修', returnInfo: '急救响应、患者救治和群众反馈', quantity: '涉及全县急救资源调度' }
      ]
    },
    hrss: {
      id: 'hrss', name: '人力资源和社会保障',
      toolbox: {
        money: ['社会保险基金与待遇支付资金', '就业创业扶持资金', '职业技能培训补贴'], people: ['参保职工与退休人员', '求职者与失业人员', '农民工与劳动争议当事人', '事业单位工作人员'],
        quotas: ['公益性岗位名额', '培训补贴名额', '创业担保贷款额度', '事业单位岗位与职称名额'],
        permits: ['劳动监察执法', '劳动争议仲裁', '社保待遇核定', '职业技能等级评价监管'],
        evaluation: '就业完成质量、社保待遇按时足额发放、欠薪治理和劳动争议化解',
        redlines: ['社保基金挪用套取', '欠薪处置失当激化矛盾', '虚报就业培训套取补贴', '待遇发放拖欠克扣'],
        opponents: ['拖欠工资的用人单位', '套取培训补贴的培训机构', '少报社保基数的企业', '要求关系岗位的说情者'],
        crossLineRole: '核就业社保待遇、劳动关系与人事职称边界',
        resources: ['社保基金与待遇核定', '就业岗位与培训补贴', '劳动监察执法', '劳动争议仲裁', '事业单位人事职称', '创业担保贷款'],
        chiefVerbs: ['定就业社保盘子', '审待遇基金支付', '管欠薪劳动监察', '督办争议仲裁', '协调事业单位人事', '请示上级人社局'],
        deputyVerbs: ['分管就业社保', '协调劳动监察', '督办欠薪治理', '提待遇核定方案', '请示局长'],
        innerVerbs: ['拟就业社保方案', '把关待遇补贴材料', '拟监察仲裁清单', '督查基层所站', '请示'],
        staffVerbs: ['核社保待遇明细', '核对培训补贴凭证', '记录劳动者诉求', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '待遇已按时到账、欠薪已追回或岗位已落实，劳动者确认办理结果',
          partial: '只完成核定调解程序，待遇到账、工资追回或就业落实仍未闭环',
          bad: '欠薪激化、基金套取或待遇拖欠风险扩大，劳动者集体投诉集中',
          resubmit: '用人单位补齐材料后，争议集中到劳动关系、缴费基数和待遇资格',
          deferred: '等待期间欠薪累积、待遇积压和失业人员压力扩大' }
      },
      projects: [
        { id: 'hrss-employment', name: '就业创业与职业技能培训', impact: 44, owner: '县人力资源和社会保障局', beneficiaries: '求职者与失业人员',
          responsibility: 0.73, initial: { progress: 12, quality: 57, support: 55, legitimacy: 65, demand: 68, risk: 15 },
          nodeActions: ['岗位开发与技能培训同步压实', '先保重点群体就业', '集中整治虚报培训套取补贴', '维持现有就业服务节奏'] },
        { id: 'hrss-insurance', name: '社会保险基金与待遇保障', impact: 46, owner: '县人力资源和社会保障局', beneficiaries: '参保职工与退休人员',
          responsibility: 0.74, initial: { progress: 11, quality: 58, support: 56, legitimacy: 66, demand: 69, risk: 18 },
          nodeActions: ['基金稽核与待遇发放同步推进', '先保养老待遇按时足额发放', '集中整治冒领套取社保基金', '维持现有社保经办节奏'] },
        { id: 'hrss-labor', name: '劳动关系与工资支付保障', impact: 45, owner: '县人力资源和社会保障局', beneficiaries: '劳动者与农民工',
          responsibility: 0.74, initial: { progress: 10, quality: 56, support: 54, legitimacy: 65, demand: 67, risk: 21 },
          nodeActions: ['欠薪治理与争议仲裁同步提升', '先清重大欠薪隐患', '集中查处拖欠工资用人单位', '维持现有劳动监察节奏'] }
      ],
      domains: [
        { key: 'job-placement', project: 'hrss-employment', object: '就业岗位开发与公益性岗位', actor: '失业人员与就业困难家庭', opponent: '要求关系优先上岗的说情者', resource: '公益性岗位名额', sticking: '岗位有限与公平安置冲突', evaluation: '重点群体就业安置率', redline: '公益性岗位关系安置', robust: '公开评分安置困难人员，得罪说情者', aggressive: '清退违规上岗人员并通报', harmonious: '先安置最困难人员，其余对接市场岗位', delay: '暂缓安置等待新岗位开发', returnInfo: '岗位落实、工资发放和群众反馈', quantity: '涉及一批公益性岗位安置' },
        { key: 'training', project: 'hrss-employment', object: '职业技能培训补贴', actor: '参训劳动者', opponent: '虚报培训人数套取补贴的机构', resource: '职业技能培训补贴', sticking: '培训规模与真实就业冲突', evaluation: '培训后就业率和补贴真实性', redline: '虚报就业培训套取补贴', robust: '核考勤就业后拨付补贴，得罪套取机构', aggressive: '追回虚报补贴并取消培训资格', harmonious: '先拨真实培训补贴，争议班次稽核', delay: '暂缓拨付等待就业核实', returnInfo: '培训就业、补贴拨付和学员反馈', quantity: '涉及一批职业技能培训补贴' },
        { key: 'entrepreneurship', project: 'hrss-employment', object: '创业扶持与担保贷款', actor: '创业者与个体工商户', opponent: '套取创业贷款的空壳商户', resource: '创业担保贷款额度', sticking: '扶持速度与贷款风险冲突', evaluation: '创业存活率和贷款回收率', redline: '创业贷款套取挪用', robust: '核经营真实性后放款扶持，得罪空壳商户', aggressive: '追回套取贷款并通报商户', harmonious: '先扶持真实经营商户，争议申请复核', delay: '暂缓放款等待经营核实', returnInfo: '创业经营、贷款回收和就业带动', quantity: '涉及一批创业担保贷款' },
        { key: 'hr-market', project: 'hrss-employment', object: '人力资源市场与劳务派遣监管', actor: '求职劳动者', opponent: '违规收费的劳务派遣公司', resource: '人力资源市场监管', sticking: '用工灵活与劳动者权益冲突', evaluation: '劳务派遣合规率', redline: '违规收费和克扣劳动者工资', robust: '核派遣协议后查处违规收费，得罪派遣公司', aggressive: '集中整顿劳务派遣市场并通报', harmonious: '先退违规收费再规范派遣协议', delay: '维持监管等待投诉核实', returnInfo: '收费退还、劳动者权益和用工秩序', quantity: '涉及一批劳务派遣监管' },
        { key: 'pension', project: 'hrss-insurance', object: '养老保险待遇发放', actor: '退休人员家庭', opponent: '冒领养老金的家属', resource: '养老保险基金支付', sticking: '待遇发放及时与冒领防控冲突', evaluation: '养老待遇按时足额发放率', redline: '待遇发放拖欠克扣', robust: '核生存认证后按时发放，得罪冒领家属', aggressive: '追回冒领养老金并通报', harmonious: '先保正常发放，疑似冒领逐人核查', delay: '暂缓发放等待认证核实', returnInfo: '待遇到账、冒领追回和退休人员反馈', quantity: '涉及全县养老保险待遇发放' },
        { key: 'work-injury', project: 'hrss-insurance', object: '工伤认定与待遇支付', actor: '工伤职工家庭', opponent: '推诿工伤责任的用人单位', resource: '工伤保险基金', sticking: '认定速度与责任证据冲突', evaluation: '工伤认定及时率和待遇到位率', redline: '工伤职工待遇落空', robust: '核事故证据后认定并支付，得罪推诿单位', aggressive: '查处未参保用人单位并追缴', harmonious: '先垫付医疗待遇，责任认定同步推进', delay: '暂缓认定等待证据补齐', returnInfo: '工伤待遇、职工康复和单位参保', quantity: '涉及一批工伤认定待遇' },
        { key: 'unemployment', project: 'hrss-insurance', object: '失业保险待遇与就业续接', actor: '失业人员家庭', opponent: '虚报失业套取待遇者', resource: '失业保险基金', sticking: '待遇保障与就业激励冲突', evaluation: '失业待遇发放准确率', redline: '虚报失业套取待遇', robust: '核就业状态后发放待遇并推荐岗位', aggressive: '追回套取待遇并通报', harmonious: '先保基本待遇，就业推荐同步跟进', delay: '暂缓发放等待就业核实', returnInfo: '待遇到账、再就业和失业人员反馈', quantity: '涉及一批失业保险待遇' },
        { key: 'fund-audit', project: 'hrss-insurance', object: '社保基金稽核与基数核定', actor: '参保职工', opponent: '少报缴费基数的用人单位', resource: '社保基金稽核执法', sticking: '企业成本与职工权益冲突', evaluation: '社保基数申报准确率', redline: '社保基金挪用套取', robust: '核工资总额后补缴基数，得罪少报单位', aggressive: '集中稽核少报单位并追缴滞纳金', harmonious: '先补职工个人权益，单位部分分期补缴', delay: '维持征收等待基数核实', returnInfo: '社保补缴、职工权益和单位经营', quantity: '涉及一批社保基数稽核' },
        { key: 'wage-arrears', project: 'hrss-labor', object: '欠薪治理与工资支付', actor: '被欠薪农民工家庭', opponent: '拖欠工资的施工企业', resource: '劳动监察与工资保证金', sticking: '追薪速度与企业资金链冲突', evaluation: '欠薪案件办结率', redline: '欠薪处置失当激化矛盾', robust: '核考勤工资后限期支付，得罪欠薪企业', aggressive: '集中查处欠薪企业并列入黑名单', harmonious: '先付农民工工资，工程款争议另行协调', delay: '暂缓处置等待企业筹资', returnInfo: '工资到账、工人返乡和企业经营', quantity: '涉及一批欠薪治理' },
        { key: 'labor-inspection', project: 'hrss-labor', object: '劳动监察执法', actor: '劳动者与辖区群众', opponent: '违法用工的用人单位', resource: '劳动监察执法权', sticking: '执法力度与企业经营冲突', evaluation: '劳动违法行为整改率', redline: '选择性执法和人情监察', robust: '按投诉线索查处违法用工，得罪违法单位', aggressive: '集中专项监察并公开曝光', harmonious: '先整改工资工时问题，其余限期规范', delay: '维持巡查等待线索核实', returnInfo: '违法整改、劳动者权益和企业经营', quantity: '涉及一批劳动监察执法' },
        { key: 'arbitration', project: 'hrss-labor', object: '劳动争议调解仲裁', actor: '劳动争议当事人', opponent: '拒不履行裁决的用人单位', resource: '劳动争议仲裁权', sticking: '裁决公正与执行到位冲突', evaluation: '劳动争议仲裁结案率', redline: '仲裁不公和裁决落空', robust: '核证据后依法裁决并督执行，得罪拒执单位', aggressive: '通报拒不履行裁决单位', harmonious: '先调解支付无争议部分，争议部分裁决', delay: '暂缓裁决等待证据交换', returnInfo: '裁决执行、赔偿到账和当事人反馈', quantity: '涉及一批劳动争议仲裁' },
        { key: 'public-personnel', project: 'hrss-labor', object: '事业单位人事与职称评聘', actor: '事业单位工作人员', opponent: '要求关系职称的说情者', resource: '事业单位岗位与职称名额', sticking: '职称名额有限与公平评聘冲突', evaluation: '职称评聘公信力', redline: '职称评聘造假和关系评聘', robust: '核业绩材料后公开评聘，得罪说情者', aggressive: '取消造假职称并通报单位', harmonious: '先评聘业绩清晰人员，争议材料复核', delay: '暂缓评聘等待名额核定', returnInfo: '职称评聘、岗位聘用和职工反馈', quantity: '涉及一批事业单位职称评聘' }
      ]
    },
    pub: {
      id: 'pub', name: '公安',
      toolbox: {
        money: ['警务装备与治安防控投入', '涉案财物与追赃挽损资金', '反诈止付冻结资金'], people: ['辖区群众与报警人', '案件当事人与受害人', '在押人员', '户籍交管出入境办事群众'],
        quotas: ['警力巡逻防控排班', '案件侦查力量调配', '大型活动安保警力', '户籍交管窗口号源'],
        permits: ['治安管理与行政处罚', '刑事侦查与强制措施', '户籍交管出入境证件办理', '监所管理'],
        evaluation: '治安案件查处、刑事案件破案与挽损、群众安全感和执法规范化',
        redlines: ['刑讯逼供', '有案不立压案不查', '干预办案说情打招呼', '违规查询泄露公民信息'],
        opponents: ['违法犯罪嫌疑人', '要求干预办案的说情者', '电信网络诈骗团伙', '推诿接警的基层单位'],
        crossLineRole: '核治安风险、案件证据与执法承接边界',
        resources: ['警力调度与巡逻防控', '刑事侦查与证据', '治安管理执法', '反诈预警止付', '户籍交管出入境窗口', '监所管理保障'],
        chiefVerbs: ['指挥警务防控', '督办重大案件', '定治安整治盘子', '审执法规范', '协调政法单位', '请示上级公安机关'],
        deputyVerbs: ['分管治安刑侦', '协调警种联动', '督办案件侦查', '提防控整治方案', '请示局长'],
        innerVerbs: ['拟侦查防控方案', '把关案件证据材料', '拟执法监督清单', '督查基层所队', '请示'],
        staffVerbs: ['核警情案件材料', '记录接处警过程', '核对户籍交管凭证', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '案件已立案侦查、治安隐患已整治或证件已办结，群众确认办理结果',
          partial: '只完成接警登记程序，案件侦破、挽损追回或隐患清除仍未闭环',
          bad: '有案不立、执法不规范或治安风险扩大，群众投诉信访集中',
          resubmit: '当事人补齐材料后，争议集中到案件定性、证据链和执法程序',
          deferred: '等待期间案件线索流失、治安隐患和群众不安扩大' }
      },
      projects: [
        { id: 'pub-order', name: '治安防控与公共安全', impact: 46, owner: '县公安局', beneficiaries: '辖区群众',
          responsibility: 0.75, initial: { progress: 12, quality: 58, support: 56, legitimacy: 66, demand: 69, risk: 20 },
          nodeActions: ['巡逻防控与隐患整治同步压实', '先保重点区域部位安全', '集中整治治安乱点', '维持现有防控节奏'] },
        { id: 'pub-crime', name: '刑事侦查与反诈打击', impact: 47, owner: '县公安局', beneficiaries: '受害人与辖区群众',
          responsibility: 0.75, initial: { progress: 11, quality: 57, support: 55, legitimacy: 65, demand: 70, risk: 23 },
          nodeActions: ['案件侦查与反诈挽损同步推进', '先破重大民生案件', '集中打击电诈盗抢骗犯罪', '维持现有侦查节奏'] },
        { id: 'pub-service', name: '户政交管出入境便民服务', impact: 42, owner: '县公安局', beneficiaries: '办事群众与驾驶人',
          responsibility: 0.72, initial: { progress: 12, quality: 58, support: 57, legitimacy: 66, demand: 65, risk: 13 },
          nodeActions: ['窗口服务与交管秩序同步提升', '先清窗口积压与事故隐患', '集中整治交通违法乱象', '维持现有窗口服务节奏'] }
      ],
      domains: [
        { key: 'patrol', project: 'pub-order', object: '警力巡逻防控排班', actor: '辖区居民与商户', opponent: '要求撤岗保活动的说情单位', resource: '警力巡逻防控', sticking: '重点部位防控与警力有限冲突', evaluation: '群众安全感和街面见警率', redline: '重点部位防控空转', robust: '按警情热力排班巡逻，得罪说情单位', aggressive: '集中清查治安乱点并通报', harmonious: '先保夜市学校重点部位，其余网格巡逻', delay: '维持排班等待警力补充', returnInfo: '街面警情、群众安全感和商户反馈', quantity: '涉及全县警力巡逻防控' },
        { key: 'major-event', project: 'pub-order', object: '大型活动安保', actor: '参加活动的群众', opponent: '超容量售票的主办方', resource: '大型活动安保警力', sticking: '活动热度与安全容量冲突', evaluation: '大型活动安全零事故', redline: '超容量活动放任举办', robust: '核场地容量后限流安保，得罪主办方', aggressive: '叫停超容量活动并查处主办方', harmonious: '先限流保安全，票务争议主办方退赔', delay: '暂缓审批等待方案完善', returnInfo: '活动秩序、群众安全和主办方整改', quantity: '涉及一批大型活动安保' },
        { key: 'community-police', project: 'pub-order', object: '社区警务与矛盾纠纷排查', actor: '社区居民家庭', opponent: '扬言报复社会的纠纷当事人', resource: '社区警务力量', sticking: '矛盾化解与风险管控冲突', evaluation: '矛盾纠纷化解率', redline: '重大矛盾纠纷漏排漏管', robust: '入户核查后联动化解管控，得罪扬言者', aggressive: '依法查处扬言滋事行为', harmonious: '先稳控当事人，纠纷调解同步推进', delay: '维持走访等待矛盾缓和', returnInfo: '矛盾化解、风险管控和居民反馈', quantity: '涉及一批社区矛盾纠纷排查' },
        { key: 'drug-control', project: 'pub-order', object: '禁毒打击与戒毒衔接', actor: '辖区群众与吸毒人员家庭', opponent: '贩卖毒品的团伙', resource: '禁毒执法力量', sticking: '打击贩毒与戒毒帮扶冲突', evaluation: '毒品案件查处和戒毒巩固率', redline: '放任毒品流入辖区', robust: '核线索后打击贩毒并衔接戒毒', aggressive: '集中查处贩毒窝点并公开曝光', harmonious: '先打击贩毒源头，吸毒人员分类管控', delay: '继续摸排等待证据链齐全', returnInfo: '毒品查获、戒毒衔接和社区反馈', quantity: '涉及一批禁毒打击' },
        { key: 'case-filing', project: 'pub-crime', object: '接处警与有案不立治理', actor: '报警群众与受害人', opponent: '推诿接警压案不查的基层所队', resource: '接处警立案监督', sticking: '考核排名与依法立案冲突', evaluation: '接处警规范率和立案及时率', redline: '有案不立压案不查', robust: '核警情后依法立案侦查，得罪压案所队', aggressive: '通报有案不立并追责所队负责人', harmonious: '先立案侦查，考核口径同步纠正', delay: '暂缓立案等待材料补齐', returnInfo: '案件立案、侦查进展和报警人反馈', quantity: '涉及一批接处警立案' },
        { key: 'fraud', project: 'pub-crime', object: '电信网络诈骗预警劝阻', actor: '潜在受骗群众家庭', opponent: '电信网络诈骗团伙', resource: '反诈预警止付力量', sticking: '劝阻速度与群众不配合冲突', evaluation: '电诈发案率和挽损率', redline: '反诈预警漏劝阻', robust: '上门劝阻并止付冻结，得罪诈骗团伙', aggressive: '集中打击电诈窝点并追赃挽损', harmonious: '先止付保资金，案件侦查同步推进', delay: '维持宣传等待线索核实', returnInfo: '止付挽损、受害人反馈和发案变化', quantity: '涉及一批电诈预警劝阻' },
        { key: 'criminal-investigation', project: 'pub-crime', object: '刑事案件侦查与证据', actor: '受害人与辖区群众', opponent: '要求干预办案的说情者', resource: '刑事侦查力量', sticking: '破案速度与证据合法冲突', evaluation: '刑事案件破案率和起诉质量', redline: '刑讯逼供和干预办案说情打招呼', robust: '依法取证侦查并拒绝说情，得罪说情者', aggressive: '集中攻坚重大案件并公开战果', harmonious: '先固定证据，嫌疑人到案同步推进', delay: '暂缓侦查等待技术检验', returnInfo: '案件侦破、证据移送和受害人反馈', quantity: '涉及一批刑事案件侦查' },
        { key: 'fugitive', project: 'pub-crime', object: '追逃追赃与涉案财物', actor: '受害人家庭', opponent: '转移涉案财物的嫌疑人亲属', resource: '追逃追赃执法', sticking: '追赃力度与财物权属争议冲突', evaluation: '追逃到案率和挽损返还率', redline: '涉案财物处置失当', robust: '核财物流向后追赃返还，得罪转移财物者', aggressive: '集中查封涉案财物并追逃', harmonious: '先返还无争议财物，争议部分依法认定', delay: '暂缓处置等待权属核实', returnInfo: '追赃返还、逃犯到案和受害人反馈', quantity: '涉及一批追逃追赃' },
        { key: 'household', project: 'pub-service', object: '户籍窗口与户口迁移', actor: '办事群众家庭', opponent: '要求违规落户的说情者', resource: '户籍办理窗口', sticking: '便民办理与户籍真实冲突', evaluation: '户籍业务办结率和群众满意度', redline: '违规落户和户籍造假', robust: '核材料后依法办理落户，得罪说情者', aggressive: '清查违规落户并追责经办人', harmonious: '先办无争议迁移，争议户口核查', delay: '暂缓办理等待材料补齐', returnInfo: '户口办理、群众等待和投诉变化', quantity: '涉及一批户籍窗口业务' },
        { key: 'traffic', project: 'pub-service', object: '道路交通管理与事故预防', actor: '驾驶人与辖区群众', opponent: '超载超速的货运企业', resource: '交通管理执法', sticking: '通行效率与交通安全冲突', evaluation: '交通事故亡人数和拥堵指数', redline: '重大交通事故隐患放任', robust: '核隐患后整治超载超速，得罪货运企业', aggressive: '集中查处交通违法并曝光企业', harmonious: '先整治事故多发路段，其余教育劝导', delay: '维持执勤等待设施完善', returnInfo: '交通事故、道路拥堵和群众反馈', quantity: '涉及全县道路交通管理' },
        { key: 'immigration', project: 'pub-service', object: '出入境证件办理', actor: '出境办事群众', opponent: '组织非法出境的中介', resource: '出入境证件审批', sticking: '办证便利与非法出境防控冲突', evaluation: '出入境办证时限和违规拦截率', redline: '违规办证和非法出境放任', robust: '核材料后依法办证并拦截违规，得罪中介', aggressive: '查处非法出境中介并通报', harmonious: '先办无争议证件，疑似违规面谈核查', delay: '暂缓办证等待材料核实', returnInfo: '证件办理、违规拦截和群众反馈', quantity: '涉及一批出入境证件办理' },
        { key: 'police-window', project: 'pub-service', object: '警务窗口与证明开具', actor: '办事群众', opponent: '要求开具虚假证明的说情者', resource: '警务窗口服务', sticking: '减证便民与证明真实冲突', evaluation: '窗口办结率和群众满意度', redline: '虚假证明和违规查询泄露公民信息', robust: '核系统记录后依法开具证明，得罪说情者', aggressive: '通报虚假证明并追责经办人', harmonious: '先开无争议证明，争议事项书面说明', delay: '暂缓开具等待记录核实', returnInfo: '证明开具、群众等待和投诉变化', quantity: '涉及一批警务窗口业务' }
      ]
    },
    culture: {
      id: 'culture', name: '文化和旅游',
      toolbox: {
        money: ['文物保护修缮资金', '公共文化服务经费', '文旅宣传推广投入'], people: ['游客与辖区群众', '文物非遗传承人', '景区经营者', '演艺文化从业者'],
        quotas: ['景区承载限流名额', '非遗传承人扶持名额', '演出活动许可场次', '公共文化活动场次'],
        permits: ['文物保护与修缮审批', '旅游市场监管执法', '演出市场许可监管', '非遗项目认定扶持'],
        evaluation: '文物安全、游客满意度、公共文化服务到达率和文旅市场秩序',
        redlines: ['文物损毁丢失', '虚假宣传误导游客', '强制购物宰客放任', '演出内容违规放任'],
        opponents: ['违规开发损毁文物的企业', '强制购物宰客的旅行社', '虚假宣传的景区经营者', '违规演出举办方'],
        crossLineRole: '核文物保护、旅游承载与文化市场秩序边界',
        resources: ['文物修缮保护审批', '景区承载与限流', '旅游市场执法', '非遗传承扶持', '公共文化服务', '演出市场许可'],
        chiefVerbs: ['定文旅资源盘子', '审文物修缮开发', '管景区市场秩序', '督办公共文化服务', '协调非遗传承', '请示上级文旅局'],
        deputyVerbs: ['分管文物旅游', '协调景区经营者', '督办市场执法', '提宣传推广方案', '请示局长'],
        innerVerbs: ['拟保护开发方案', '把关修缮演出材料', '拟市场执法清单', '督查景区场馆', '请示'],
        staffVerbs: ['核文物巡查记录', '核对游客投诉凭证', '记录非遗传承情况', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '文物已修缮保护、游客投诉已处理或文化活动已办结，群众游客确认结果',
          partial: '只完成审批检查程序，文物修缮、投诉退赔或活动到达仍未闭环',
          bad: '文物损毁、宰客投诉或虚假宣传风险扩大，游客群众投诉集中',
          resubmit: '经营者补齐材料后，争议集中到保护范围、承载容量和宣传真实性',
          deferred: '等待期间文物隐患、游客投诉和市场乱象扩大' }
      },
      projects: [
        { id: 'culture-heritage', name: '文物保护与非遗传承', impact: 43, owner: '县文化和旅游局', beneficiaries: '辖区群众与传承人',
          responsibility: 0.73, initial: { progress: 11, quality: 57, support: 54, legitimacy: 66, demand: 63, risk: 18 },
          nodeActions: ['文物巡查修缮与非遗扶持同步压实', '先保濒危文物与老传承人', '集中整治违规开发损毁文物', '维持现有保护传承节奏'] },
        { id: 'culture-tourism', name: '景区运营与旅游服务质量', impact: 44, owner: '县文化和旅游局', beneficiaries: '游客与景区经营者',
          responsibility: 0.73, initial: { progress: 12, quality: 57, support: 55, legitimacy: 65, demand: 67, risk: 16 },
          nodeActions: ['景区承载与服务质量同步提升', '先清强制购物宰客投诉', '集中整治旅游市场乱象', '维持现有景区运营节奏'] },
        { id: 'culture-public', name: '公共文化服务与演出市场', impact: 42, owner: '县文化和旅游局', beneficiaries: '辖区群众与文化从业者',
          responsibility: 0.72, initial: { progress: 11, quality: 56, support: 55, legitimacy: 65, demand: 64, risk: 14 },
          nodeActions: ['公共文化到达与演出监管同步推进', '先保基层文化活动场次', '集中整治违规演出与文化市场', '维持现有公共文化节奏'] }
      ],
      domains: [
        { key: 'relic-repair', project: 'culture-heritage', object: '文物修缮保护', actor: '辖区群众与文物守护人', opponent: '拖延修缮挪用资金的修缮单位', resource: '文物修缮资金', sticking: '修缮进度与原真性保护冲突', evaluation: '文物完好率和修缮质量', redline: '文物损毁丢失', robust: '核修缮方案后按原真性施工，得罪修缮单位', aggressive: '停工整改违规修缮并追责', harmonious: '先抢险加固濒危部分，整体修缮分期推进', delay: '暂缓修缮等待资金到位', returnInfo: '文物修缮、隐患消除和群众反馈', quantity: '涉及一批文物修缮保护' },
        { key: 'relic-exhibition', project: 'culture-heritage', object: '文物借展与馆藏安全', actor: '参观群众', opponent: '要求违规借展文物的展览公司', resource: '馆藏文物与借展审批', sticking: '展览影响与文物安全冲突', evaluation: '馆藏文物安全零事故', redline: '文物违规借展损毁丢失', robust: '核安保条件后依法借展，得罪展览公司', aggressive: '叫停违规借展并通报公司', harmonious: '先展复制品与低风险文物，珍贵文物严审', delay: '暂缓借展等待安保完善', returnInfo: '展览效果、文物安全和观众反馈', quantity: '涉及一批文物借展' },
        { key: 'intangible', project: 'culture-heritage', object: '非遗传承人扶持', actor: '非遗传承人与学徒', opponent: '冒名申领扶持资金者', resource: '非遗传承扶持名额', sticking: '扶持名额有限与传承公平冲突', evaluation: '非遗传承活动真实开展率', redline: '非遗扶持资金套取', robust: '核传承活动后发放扶持，得罪冒名者', aggressive: '追回套取扶持并取消资格', harmonious: '先扶持老传承人，其余按活动核定', delay: '暂缓扶持等待活动核实', returnInfo: '传承活动、学徒培养和扶持到账', quantity: '涉及一批非遗传承人扶持' },
        { key: 'heritage-development', project: 'culture-heritage', object: '文旅开发与文物保护冲突', actor: '辖区群众与游客', opponent: '违规开发损毁文物的企业', resource: '文物保护审批', sticking: '开发收益与文物保护冲突', evaluation: '文物保护范围违规建设查处率', redline: '违规开发损毁文物', robust: '核保护范围后叫停违规开发，得罪开发企业', aggressive: '集中拆除保护范围内违规建设', harmonious: '先停核心保护区开发，外围方案重新论证', delay: '暂缓处置等待专家论证', returnInfo: '违规建设清理、文物安全和群众反馈', quantity: '涉及一批文旅开发项目' },
        { key: 'scenic-capacity', project: 'culture-tourism', object: '景区承载与限流', actor: '游客与辖区群众', opponent: '超容量售票的景区经营者', resource: '景区承载限流名额', sticking: '门票收入与游客安全体验冲突', evaluation: '景区超载率和游客满意度', redline: '景区超载踩踏风险放任', robust: '核承载量后限流预约，得罪经营者', aggressive: '通报超载售票并停业整顿', harmonious: '先限流保安全，退票争议经营者赔付', delay: '维持售票等待客流回落', returnInfo: '景区客流、游客体验和安全秩序', quantity: '涉及全县景区承载限流' },
        { key: 'tourism-complaint', project: 'culture-tourism', object: '旅游投诉与强制购物', actor: '游客家庭', opponent: '强制购物宰客的旅行社', resource: '旅游市场执法', sticking: '投诉处理速度与证据认定冲突', evaluation: '旅游投诉办结率', redline: '强制购物宰客放任', robust: '核行程合同后退赔处罚，得罪旅行社', aggressive: '集中查处宰客旅行社并吊销许可', harmonious: '先退赔游客损失，旅行社整改同步推进', delay: '暂缓处理等待证据补齐', returnInfo: '游客退赔、旅行社整改和投诉变化', quantity: '涉及一批旅游投诉处理' },
        { key: 'tourism-promotion', project: 'culture-tourism', object: '旅游宣传推广', actor: '游客与景区经营者', opponent: '虚假宣传的景区经营者', resource: '文旅宣传推广投入', sticking: '宣传热度与真实体验冲突', evaluation: '游客满意度和宣传公信力', redline: '虚假宣传误导游客', robust: '核实素材真实性后组织宣传，得罪虚假宣传者', aggressive: '撤下虚假宣传并通报经营者', harmonious: '先宣传已落地体验，规划部分标注进度', delay: '暂缓宣传等待体验完善', returnInfo: '游客评价、投诉变化和景区客流', quantity: '涉及一批旅游宣传素材' },
        { key: 'tourism-safety', project: 'culture-tourism', object: '景区安全与应急', actor: '游客家庭', opponent: '带病运行游乐设施的经营者', resource: '景区安全监管', sticking: '运营收入与设施安全冲突', evaluation: '景区安全事故零发生', redline: '游乐设施带病运行', robust: '核检修记录后停运隐患设施，得罪经营者', aggressive: '集中查处带病运行设施并停业', harmonious: '先停高风险设施，其余限期检修', delay: '维持运营等待检修排期', returnInfo: '设施检修、游客安全和经营恢复', quantity: '涉及一批景区安全检查' },
        { key: 'public-library', project: 'culture-public', object: '图书馆文化馆公共服务', actor: '读者与辖区群众', opponent: '虚报开放场次的场馆', resource: '公共文化服务经费', sticking: '开放场次与真实到达冲突', evaluation: '公共文化服务到达率', redline: '公共文化经费套取虚报', robust: '核开放记录后按实拨付，得罪虚报场馆', aggressive: '通报虚报开放并扣减经费', harmonious: '先保晚间周末开放，场次同步核对', delay: '维持开放等待人员补充', returnInfo: '场馆开放、读者到馆和群众反馈', quantity: '涉及一批公共文化场馆' },
        { key: 'performance', project: 'culture-public', object: '演出市场许可监管', actor: '观众与演艺从业者', opponent: '违规演出的举办方', resource: '演出活动许可', sticking: '演出繁荣与内容安全冲突', evaluation: '演出市场合规率', redline: '演出内容违规放任', robust: '核演出内容后依法许可，得罪违规举办方', aggressive: '叫停违规演出并查处举办方', harmonious: '先许可无争议场次，争议节目复审', delay: '暂缓许可等待内容审核', returnInfo: '演出秩序、观众反馈和举办方整改', quantity: '涉及一批演出市场许可' },
        { key: 'rural-culture', project: 'culture-public', object: '乡村文化活动与农家书屋', actor: '乡村群众', opponent: '虚报活动场次的承办方', resource: '乡村文化活动经费', sticking: '活动场次与群众参与冲突', evaluation: '乡村文化活动参与率', redline: '乡村文化经费虚报套取', robust: '核参与记录后拨付经费，得罪虚报承办方', aggressive: '追回虚报经费并通报承办方', harmonious: '先办群众点单活动，场次同步核对', delay: '暂缓活动等待农忙结束', returnInfo: '活动参与、书屋开放和村民反馈', quantity: '涉及一批乡村文化活动' },
        { key: 'cultural-market', project: 'culture-public', object: '文化市场执法', actor: '辖区群众与家长', opponent: '违规接纳未成年人的娱乐场所', resource: '文化市场执法', sticking: '经营收益与未成年人保护冲突', evaluation: '文化市场违规查处率', redline: '违规接纳未成年人放任', robust: '核查证据后处罚整改，得罪违规场所', aggressive: '集中查处违规娱乐场所并停业', harmonious: '先整改校园周边场所再全面检查', delay: '维持巡查等待证据核实', returnInfo: '场所整改、家长反馈和市场秩序', quantity: '涉及一批文化市场执法' }
      ]
    },
    mem: {
      id: 'mem', name: '应急管理',
      toolbox: {
        money: ['安全生产与防灾减灾专项资金', '应急救援物资储备资金', '事故隐患治理与灾后救助资金'], people: ['生产经营单位从业人员', '受灾群众与避险转移人员', '消防救援与应急队伍', '高危行业企业负责人'],
        quotas: ['隐患整改与停产整顿名额', '应急物资调拨批次', '避险安置床位', '救援队伍前置布防力量'],
        permits: ['安全生产执法与行政处罚', '重大危险源监管', '应急预案备案与演练督导', '消防救援协调与火灾隐患督办'],
        evaluation: '生产安全事故起数与亡人数、重大隐患整改率、应急响应时效和防灾减灾成效',
        redlines: ['瞒报迟报生产安全事故', '重大隐患带病生产', '应急物资挪用截留', '预案演练弄虚作假'],
        opponents: ['带病生产的企业负责人', '瞒报事故的经营单位', '推诿隐患整改的属地单位', '虚报储备物资的承储方'],
        crossLineRole: '核安全风险、隐患整改责任与应急承接能力',
        resources: ['安全生产执法检查', '重大隐患停产整顿', '应急物资储备调拨', '消防救援协调', '防灾减灾预案演练', '事故调查与责任追究建议'],
        chiefVerbs: ['定安全生产盘子', '下达停产整顿', '调度救援物资', '督办重大隐患', '启动应急响应', '请示上级应急局'],
        deputyVerbs: ['分管安全生产执法', '协调救援队伍', '督办隐患整改', '提预案演练方案', '请示局长'],
        innerVerbs: ['拟执法检查方案', '把关隐患整改材料', '拟物资调拨清单', '督查企业属地', '请示'],
        staffVerbs: ['核隐患整改记录', '核对物资储备台账', '记录执法检查过程', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '重大隐患已整改销号、救援物资已调拨到位或避险人员已转移安置，企业群众确认结果',
          partial: '只完成检查登记程序，隐患消除、物资到点或人员转移仍未闭环',
          bad: '事故瞒报、带病生产或灾情扩大，群众投诉和问责风险集中',
          resubmit: '企业补齐材料后，争议集中到隐患等级、整改期限和停产范围',
          deferred: '等待期间隐患风险、灾情损失和群众不安扩大' }
      },
      projects: [
        { id: 'mem-safety', name: '安全生产治本攻坚', impact: 48, owner: '县应急管理局', beneficiaries: '从业人员与辖区群众',
          responsibility: 0.78, initial: { progress: 11, quality: 57, support: 54, legitimacy: 66, demand: 72, risk: 14 },
          nodeActions: ['执法检查与隐患整改同步压实', '先停重大隐患带病生产', '集中整治高危行业乱象', '维持现有检查节奏'] },
        { id: 'mem-rescue', name: '应急救援与物资保障体系', impact: 46, owner: '县应急管理局', beneficiaries: '受灾群众与救援队伍',
          responsibility: 0.76, initial: { progress: 10, quality: 56, support: 55, legitimacy: 65, demand: 70, risk: 22 },
          nodeActions: ['物资储备与救援布防同步提升', '先补重点区域物资缺口', '集中清查虚报储备与挪用物资', '维持现有储备调度节奏'] },
        { id: 'mem-disaster', name: '防灾减灾与避险转移', impact: 45, owner: '县应急管理局', beneficiaries: '灾害易发区群众',
          responsibility: 0.74, initial: { progress: 11, quality: 57, support: 56, legitimacy: 66, demand: 68, risk: 20 },
          nodeActions: ['预案演练与避险转移同步推进', '先保山洪地质灾害危险区群众', '集中整治预案演练弄虚作假', '维持现有防灾减灾节奏'] }
      ],
      domains: [
        { key: 'hazard-rectify', project: 'mem-safety', object: '重大事故隐患整改', actor: '企业从业人员', opponent: '带病生产的企业负责人', resource: '安全生产执法检查', sticking: '停产损失与隐患消除冲突', evaluation: '重大隐患整改率', redline: '重大隐患带病生产', robust: '核隐患等级后停产整改销号，得罪企业负责人', aggressive: '集中停产整顿并公开曝光企业', harmonious: '先停高危工序，其余限期整改', delay: '维持生产等待整改排期', returnInfo: '隐患整改、复产验收和从业人员反馈', quantity: '涉及一批重大事故隐患' },
        { key: 'accident-report', project: 'mem-safety', object: '生产安全事故报告调查', actor: '事故伤亡人员家属', opponent: '瞒报事故的经营单位', resource: '事故调查与责任追究建议', sticking: '事故影响与如实报告冲突', evaluation: '事故报告及时率和调查质量', redline: '瞒报迟报生产安全事故', robust: '核伤亡情况后立即报告调查，得罪瞒报单位', aggressive: '通报瞒报事故并建议严肃追责', harmonious: '先救治伤员保全现场，责任调查同步推进', delay: '暂缓报告等待伤情明确', returnInfo: '伤员救治、事故调查和家属反馈', quantity: '涉及一起生产安全事故报告' },
        { key: 'dangerous-chemical', project: 'mem-safety', object: '危化品重大危险源监管', actor: '周边居民与从业人员', opponent: '超量储存危化品的企业', resource: '重大危险源监管', sticking: '生产效益与储存安全冲突', evaluation: '重大危险源在线监测覆盖率', redline: '危化品超量储存带病运行', robust: '核储量监测后限量整改，得罪超量企业', aggressive: '停产整顿危化品企业并通报', harmonious: '先降储量保安全，工艺改造分期推进', delay: '维持储存等待改造排期', returnInfo: '储量监测、隐患整改和居民反馈', quantity: '涉及一批危化品重大危险源' },
        { key: 'mine-safety', project: 'mem-safety', object: '矿山安全生产执法', actor: '矿工家庭', opponent: '违规下井生产的矿主', resource: '矿山安全执法', sticking: '煤炭产量与井下安全冲突', evaluation: '矿山事故起数和隐患整改率', redline: '矿山带病生产违规下井', robust: '核井下隐患后停产整改，得罪矿主', aggressive: '集中查处违规矿山并吊销证照建议', harmonious: '先停高风险采面，其余限期整改', delay: '维持生产等待检查排期', returnInfo: '井下隐患、矿工安全和复产验收', quantity: '涉及一批矿山安全生产检查' },
        { key: 'material-reserve', project: 'mem-rescue', object: '应急物资储备调拨', actor: '受灾群众', opponent: '虚报储备物资的承储方', resource: '应急物资储备调拨', sticking: '储备账面与实物到位冲突', evaluation: '应急物资到位时效', redline: '应急物资挪用截留虚报储备', robust: '核实物库存后调拨到点，得罪虚报承储方', aggressive: '追回挪用物资并通报承储方', harmonious: '先调拨急需物资，库存差异同步清查', delay: '暂缓调拨等待库存核实', returnInfo: '物资到点、受灾群众安置和库存差异', quantity: '涉及一批应急物资储备调拨' },
        { key: 'fire-rescue', project: 'mem-rescue', object: '消防救援协调与火灾隐患', actor: '辖区居民商户', opponent: '堵塞消防通道的物业经营者', resource: '消防救援协调', sticking: '经营便利与消防通道畅通冲突', evaluation: '火灾隐患整改率和救援响应时效', redline: '消防通道堵塞放任', robust: '核隐患后清障整改并演练，得罪物业经营者', aggressive: '集中查处堵塞消防通道并停业整顿', harmonious: '先清生命通道，其余隐患限期整改', delay: '维持现状等待物业自查', returnInfo: '消防通道、火灾隐患和居民反馈', quantity: '涉及一批消防火灾隐患' },
        { key: 'rescue-team', project: 'mem-rescue', object: '应急救援队伍布防', actor: '灾害易发区群众', opponent: '要求撤防保活动的说情单位', resource: '救援队伍前置布防力量', sticking: '重点区域布防与力量有限冲突', evaluation: '应急响应到达时效', redline: '重点区域救援布防空转', robust: '按风险等级前置布防救援力量，得罪说情单位', aggressive: '集中演练拉动并通报撤防单位', harmonious: '先保高风险区域，其余机动待命', delay: '维持布防等待力量补充', returnInfo: '救援响应、队伍拉动和群众反馈', quantity: '涉及全县救援队伍布防' },
        { key: 'emergency-duty', project: 'mem-rescue', object: '应急值班与信息报告', actor: '辖区群众', opponent: '迟报险情的属地单位', resource: '应急值班信息报告', sticking: '信息核实与报告时效冲突', evaluation: '险情报告及时率', redline: '险情迟报漏报瞒报', robust: '核险情后立即报告处置，得罪迟报单位', aggressive: '通报迟报险情并追责值班责任', harmonious: '先报告已知险情，核实情况滚动续报', delay: '暂缓报告等待情况核实', returnInfo: '险情处置、信息续报和群众反馈', quantity: '涉及一批应急值班信息报告' },
        { key: 'flood-plan', project: 'mem-disaster', object: '防汛预案与避险转移', actor: '山洪危险区群众', opponent: '不愿转移的危险区住户', resource: '防灾减灾预案演练', sticking: '转移安置与群众意愿冲突', evaluation: '避险转移到位率', redline: '危险区群众漏转迟转', robust: '核危险区名单后提前转移安置', aggressive: '强制转移危险区群众并通报属地', harmonious: '先转老弱病残，青壮年分批转移', delay: '等待雨情明确再转移', returnInfo: '转移安置、雨情水情和群众反馈', quantity: '涉及一批山洪危险区避险转移' },
        { key: 'geological', project: 'mem-disaster', object: '地质灾害隐患排查', actor: '隐患点周边群众', opponent: '推诿治理的属地单位', resource: '地质灾害隐患治理', sticking: '治理资金与隐患风险冲突', evaluation: '地质灾害隐患治理率', redline: '重大地质灾害隐患放任', robust: '核隐患等级后排险治理，得罪推诿单位', aggressive: '集中治理重大隐患并通报属地', harmonious: '先监测预警保安全，治理工程分期推进', delay: '维持监测等待资金到位', returnInfo: '隐患治理、监测预警和群众反馈', quantity: '涉及一批地质灾害隐患点' },
        { key: 'forest-fire', project: 'mem-disaster', object: '森林防火与野外用火', actor: '林区群众', opponent: '违规野外用火的农户企业', resource: '森林防火巡护执法', sticking: '农事用火与森林防火冲突', evaluation: '森林火灾起数和过火面积', redline: '森林防火期违规用火放任', robust: '核火险等级后巡护查处违规用火', aggressive: '集中查处野外用火并公开曝光', harmonious: '先管高火险区域，农事用火审批疏导', delay: '维持巡护等待火险降低', returnInfo: '火情处置、巡护记录和林区反馈', quantity: '涉及全县森林防火巡护' },
        { key: 'drill', project: 'mem-disaster', object: '应急预案演练', actor: '学校社区群众', opponent: '预案演练弄虚作假的单位', resource: '应急预案备案与演练督导', sticking: '演练场面与真实处置能力冲突', evaluation: '预案演练实效和群众知晓率', redline: '预案演练弄虚作假', robust: '核演练实效后重演整改，得罪造假单位', aggressive: '通报演练造假并取消评优资格', harmonious: '先演疏散转移关键环节，其余分项补演', delay: '暂缓演练等待人员齐整', returnInfo: '演练实效、疏散时效和群众反馈', quantity: '涉及一批应急预案演练' }
      ]
    },
    housing: {
      id: 'housing', name: '住房和城乡建设',
      toolbox: {
        money: ['房地产预售监管资金', '老旧小区改造与市政建设资金', '保障性住房建设资金'], people: ['购房群众与业主', '建筑施工从业人员', '老旧小区居民', '房地产开发与物业企业'],
        quotas: ['预售许可与资金拨付节点', '老旧小区改造名额', '保障性住房房源', '市政工程建设时序'],
        permits: ['房地产预售许可与资金监管', '建筑施工许可与质量安全监管', '市政公用设施管理', '城市管理综合执法'],
        evaluation: '保交房交付率、建筑质量安全、老旧小区改造满意度和城市管理投诉量',
        redlines: ['违规预售挪用预售资金', '烂尾楼处置失当激化矛盾', '建筑质量安全造假', '城管执法粗暴激化冲突'],
        opponents: ['挪用预售资金的开发企业', '偷工减料的施工单位', '推诿维修的物业企业', '占道经营屡教不改的商户'],
        crossLineRole: '核建设安全、预售资金监管与属地承接能力',
        resources: ['预售资金监管拨付', '建筑质量安全监管', '老旧小区改造时序', '市政设施建设维护', '城市管理综合执法', '保障性住房房源分配'],
        chiefVerbs: ['定住建资源盘子', '审预售资金拨付', '督办保交房交付', '管建筑质量安全', '定城管执法口径', '请示上级住建局'],
        deputyVerbs: ['分管房地产建筑市场', '协调开发施工企业', '督办老旧小区改造', '提市政城管方案', '请示局长'],
        innerVerbs: ['拟预售监管方案', '把关施工许可材料', '拟改造分配清单', '督查工地小区', '请示'],
        staffVerbs: ['核预售资金流水', '核对工程质量记录', '记录城管执法过程', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '楼盘已交付、老旧小区已改造或市政设施已修复，业主居民确认结果',
          partial: '只完成审批检查程序，交房入住、改造收尾或设施修复仍未闭环',
          bad: '烂尾停工、质量投诉或城管冲突风险扩大，业主群众投诉集中',
          resubmit: '企业补齐材料后，争议集中到资金节点、质量标准和交付期限',
          deferred: '等待期间停工烂尾、设施破损和业主不满扩大' }
      },
      projects: [
        { id: 'housing-delivery', name: '保交房与房地产风险处置', impact: 42, owner: '县住房和城乡建设局', beneficiaries: '购房群众与业主',
          responsibility: 0.70, initial: { progress: 10, quality: 56, support: 52, legitimacy: 64, demand: 74, risk: 15 },
          nodeActions: ['预售资金监管与工程续建同步压实', '先保临近交付楼盘', '集中整治挪用预售资金', '维持现有处置节奏'] },
        { id: 'housing-renewal', name: '老旧小区与市政设施更新', impact: 45, owner: '县住房和城乡建设局', beneficiaries: '老旧小区居民与辖区群众',
          responsibility: 0.75, initial: { progress: 11, quality: 57, support: 56, legitimacy: 66, demand: 69, risk: 17 },
          nodeActions: ['小区改造与市政修复同步推进', '先改漏水积水最严重小区', '集中整治改造虚报与偷工减料', '维持现有更新节奏'] },
        { id: 'housing-quality', name: '建筑质量安全与城市管理', impact: 46, owner: '县住房和城乡建设局', beneficiaries: '业主居民与辖区群众',
          responsibility: 0.76, initial: { progress: 11, quality: 57, support: 55, legitimacy: 65, demand: 68, risk: 21 },
          nodeActions: ['质量监管与城管执法同步提升', '先查高风险工地与占道乱点', '集中整治质量造假与违规占道', '维持现有监管执法节奏'] }
      ],
      domains: [
        { key: 'presale-fund', project: 'housing-delivery', object: '预售资金监管拨付', actor: '购房群众业主', opponent: '挪用预售资金的开发企业', resource: '预售资金监管拨付', sticking: '企业现金流与资金专款专用冲突', evaluation: '预售资金监管到位率', redline: '违规预售挪用预售资金', robust: '核工程进度后按节点拨付监管资金，得罪开发企业', aggressive: '冻结挪用资金账户并通报开发企业', harmonious: '先拨续建保交房资金，其余节点从严核拨', delay: '暂缓拨付等待进度核实', returnInfo: '工程进度、资金流水和业主反馈', quantity: '涉及一批预售楼盘资金监管' },
        { key: 'unfinished-building', project: 'housing-delivery', object: '烂尾楼盘续建交付', actor: '停工楼盘业主家庭', opponent: '停工拖延的开发企业', resource: '保交房续建协调', sticking: '续建资金缺口与交付期限冲突', evaluation: '保交房交付率', redline: '烂尾楼处置失当激化矛盾', robust: '核资金缺口后专班续建交付，得罪停工企业', aggressive: '约谈通报开发企业并启动信用惩戒', harmonious: '先交付临近完工楼栋，其余分批续建', delay: '等待企业融资到位再续建', returnInfo: '续建进度、交付户数和业主反馈', quantity: '涉及一批停工烂尾楼盘' },
        { key: 'presale-permit', project: 'housing-delivery', object: '商品房预售许可', actor: '购房群众', opponent: '未达条件违规预售的开发企业', resource: '房地产预售许可', sticking: '销售回款与预售条件冲突', evaluation: '违规预售查处率', redline: '未达条件违规预售', robust: '核工程形象进度后依法许可，得罪开发企业', aggressive: '查处违规预售并暂停网签', harmonious: '先许可达标楼栋，未达标部分整改后申报', delay: '暂缓许可等待条件达标', returnInfo: '预售许可、销售秩序和购房群众反馈', quantity: '涉及一批商品房预售许可' },
        { key: 'affordable-housing', project: 'housing-delivery', object: '保障性住房分配', actor: '住房困难家庭', opponent: '违规申领保障房者', resource: '保障性住房房源分配', sticking: '房源有限与分配公平冲突', evaluation: '保障房分配公平率和入住率', redline: '保障房违规分配转租牟利', robust: '核资格名单后公开摇号分配，得罪违规申领者', aggressive: '清退违规占房并追缴租金', harmonious: '先保低保残疾家庭，其余轮候分配', delay: '暂缓分配等待资格复核', returnInfo: '房源分配、入住情况和群众反馈', quantity: '涉及一批保障性住房房源' },
        { key: 'old-community', project: 'housing-renewal', object: '老旧小区改造', actor: '老旧小区居民', opponent: '偷工减料的改造施工单位', resource: '老旧小区改造时序', sticking: '改造进度与施工质量冲突', evaluation: '老旧小区改造满意度', redline: '老旧小区改造偷工减料虚报', robust: '核改造清单后按质施工验收，得罪施工单位', aggressive: '停工整改偷工减料并通报施工单位', harmonious: '先改漏水积水痛点，其余分项推进', delay: '暂缓改造等待资金到位', returnInfo: '改造进度、居民满意度和质量验收', quantity: '涉及一批老旧小区改造' },
        { key: 'municipal-road', project: 'housing-renewal', object: '市政道路桥梁维护', actor: '辖区居民商户', opponent: '拖延修复的市政施工单位', resource: '市政设施建设维护', sticking: '施工围挡与通行便利冲突', evaluation: '市政设施完好率', redline: '市政设施带病运行', robust: '核破损清单后限期修复验收，得罪施工单位', aggressive: '通报拖延修复并扣减工程款', harmonious: '先修主干道与学校周边，其余分批修复', delay: '维持现状等待施工排期', returnInfo: '道路修复、通行秩序和居民反馈', quantity: '涉及一批市政道路桥梁维护' },
        { key: 'water-gas', project: 'housing-renewal', object: '供水燃气市政公用', actor: '辖区居民家庭', opponent: '推诿抢修的公用企业', resource: '市政公用设施管理', sticking: '抢修成本与民生保障冲突', evaluation: '供水燃气抢修时效', redline: '供水燃气安全隐患放任', robust: '核隐患后督办抢修恢复供应，得罪公用企业', aggressive: '通报推诿抢修并约谈企业负责人', harmonious: '先保居民生活供应，隐患改造同步推进', delay: '等待企业排期抢修', returnInfo: '供应恢复、隐患整改和居民反馈', quantity: '涉及一批供水燃气抢修' },
        { key: 'property-service', project: 'housing-renewal', object: '物业服务与维修资金', actor: '小区业主家庭', opponent: '推诿维修挪用资金的物业企业', resource: '物业监管与维修资金审核', sticking: '物业费收缴与服务质量冲突', evaluation: '物业投诉量和维修资金使用合规率', redline: '维修资金挪用截留', robust: '核维修清单后拨付资金整改，得罪物业企业', aggressive: '查处挪用维修资金并清退物业企业', harmonious: '先修电梯漏水急难事项，账目同步公开', delay: '暂缓维修等待业主表决', returnInfo: '维修进度、资金账目和业主反馈', quantity: '涉及一批小区物业维修' },
        { key: 'construction-quality', project: 'housing-quality', object: '建筑工程质量监管', actor: '购房业主与施工人员', opponent: '偷工减料的施工单位', resource: '建筑质量安全监管', sticking: '施工进度与工程质量冲突', evaluation: '建筑工程质量合格率', redline: '建筑质量安全造假', robust: '核材料检测后整改验收，得罪施工单位', aggressive: '停工整改质量造假并通报施工单位', harmonious: '先整改结构安全问题，其余限期修复', delay: '维持施工等待检测结果', returnInfo: '质量检测、整改验收和业主反馈', quantity: '涉及一批建筑工程质量检查' },
        { key: 'construction-safety', project: 'housing-quality', object: '建筑施工安全生产', actor: '建筑施工从业人员', opponent: '违规施工的项目负责人', resource: '建筑施工安全监管', sticking: '赶工期与施工安全冲突', evaluation: '建筑施工事故起数', redline: '建筑工地带病施工', robust: '核安全隐患后停工整改，得罪项目负责人', aggressive: '集中停工整顿高风险工地并通报', harmonious: '先停高处作业等高风险工序，其余限期整改', delay: '维持施工等待检查排期', returnInfo: '隐患整改、工地复工和工人反馈', quantity: '涉及一批建筑施工工地' },
        { key: 'urban-management', project: 'housing-quality', object: '城市管理占道经营执法', actor: '辖区居民商户', opponent: '占道经营屡教不改的商户', resource: '城市管理综合执法', sticking: '商户生计与市容秩序冲突', evaluation: '城市管理投诉量和占道整改率', redline: '城管执法粗暴激化冲突', robust: '核占道清单后疏导规范经营，得罪屡教商户', aggressive: '集中清理占道经营并处罚屡教商户', harmonious: '先划疏导点安置摊贩，再规范占道经营', delay: '维持现状等待商户自律', returnInfo: '占道整改、商户安置和居民反馈', quantity: '涉及一批占道经营执法' },
        { key: 'illegal-construction', project: 'housing-quality', object: '违法建设查处', actor: '辖区居民', opponent: '抢建违建的当事人', resource: '城市管理综合执法', sticking: '违建收益与规划秩序冲突', evaluation: '违法建设查处率', redline: '新增违法建设放任', robust: '核规划手续后依法拆除违建，得罪抢建当事人', aggressive: '集中拆除新增违建并公开曝光', harmonious: '先停工封存违建，手续争议依法认定', delay: '暂缓处置等待手续核实', returnInfo: '违建拆除、规划秩序和居民反馈', quantity: '涉及一批违法建设查处' }
      ]
    },
    transport: {
      id: 'transport', name: '交通运输',
      toolbox: {
        money: ['公路建设养护资金', '公交运营补贴资金', '农村公路建设资金'], people: ['乘客与驾驶人', '货运企业与车主', '沿线群众', '客运公交从业人员'],
        quotas: ['客运线路班次', '治超执法力量排班', '公路养护工程时序', '公交线路站点设置'],
        permits: ['道路运输经营许可', '超限运输许可与治超执法', '公路路政管理', '客运公交行业监管'],
        evaluation: '公路完好率、客运安全、超限超载率和群众出行满意度',
        redlines: ['包庇非法营运', '超限超载放行', '公路养护资金挪用', '客运安全隐患带病运营'],
        opponents: ['非法营运车主团伙', '超限超载货运企业', '偷工减料的公路施工单位', '推诿养护的承养单位'],
        crossLineRole: '核道路通行条件、运输承接与治超责任边界',
        resources: ['公路建设养护时序', '道路运输经营许可', '治超执法检查', '客运公交线路班次', '公路路政执法', '农村公路建设验收'],
        chiefVerbs: ['定交通资源盘子', '审运输经营许可', '督办治超执法', '管公路养护质量', '定公交线路班次', '请示上级交通局'],
        deputyVerbs: ['分管公路运输', '协调客运货运企业', '督办治超养护', '提公交线路方案', '请示局长'],
        innerVerbs: ['拟运输许可方案', '把关养护工程材料', '拟治超执法清单', '督查站场企业', '请示'],
        staffVerbs: ['核运输许可材料', '核对养护工程记录', '记录治超执法过程', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '道路已修复通车、客运线路已开通或超限车辆已卸载处罚，群众乘客确认结果',
          partial: '只完成审批检查程序，道路修复、线路运营或治超闭环仍未完成',
          bad: '非法营运、超限压路或客运安全风险扩大，群众投诉集中',
          resubmit: '企业补齐材料后，争议集中到许可条件、养护标准和处罚尺度',
          deferred: '等待期间道路破损、非法营运和出行不满扩大' }
      },
      projects: [
        { id: 'transport-road', name: '公路建设养护提质', impact: 46, owner: '县交通运输局', beneficiaries: '沿线群众与驾驶人',
          responsibility: 0.76, initial: { progress: 11, quality: 57, support: 56, legitimacy: 66, demand: 69, risk: 12 },
          nodeActions: ['道路修复与养护巡查同步推进', '先修破损严重干线路段', '集中整治养护偷工减料', '维持现有养护节奏'] },
        { id: 'transport-freight', name: '货运治超与运输市场秩序', impact: 45, owner: '县交通运输局', beneficiaries: '辖区群众与合规货运企业',
          responsibility: 0.75, initial: { progress: 10, quality: 56, support: 54, legitimacy: 65, demand: 68, risk: 22 },
          nodeActions: ['治超执法与源头监管同步压实', '先查超限压路重点路段', '集中整治非法营运与超限超载', '维持现有治超节奏'] },
        { id: 'transport-passenger', name: '客运公交与农村出行', impact: 45, owner: '县交通运输局', beneficiaries: '乘客与农村群众',
          responsibility: 0.74, initial: { progress: 11, quality: 57, support: 57, legitimacy: 66, demand: 70, risk: 15 },
          nodeActions: ['客运安全与公交覆盖同步提升', '先保农村学生老人出行线路', '集中整治客运带病运营', '维持现有客运公交节奏'] }
      ],
      domains: [
        { key: 'road-maintenance', project: 'transport-road', object: '公路养护修复', actor: '沿线群众驾驶人', opponent: '推诿养护的承养单位', resource: '公路建设养护时序', sticking: '养护资金与道路破损冲突', evaluation: '公路完好率', redline: '公路养护资金挪用道路带病通行', robust: '核破损清单后限期修复验收，得罪承养单位', aggressive: '通报推诿养护并扣减养护资金', harmonious: '先修主干道与校车路段，其余分批修复', delay: '维持通行等待养护排期', returnInfo: '道路修复、通行秩序和群众反馈', quantity: '涉及一批公路养护修复' },
        { key: 'rural-road', project: 'transport-road', object: '农村公路建设验收', actor: '农村群众', opponent: '偷工减料的公路施工单位', resource: '农村公路建设验收', sticking: '建设进度与工程质量冲突', evaluation: '农村公路通达率和质量合格率', redline: '农村公路建设偷工减料虚报', robust: '核工程质量后验收通车，得罪施工单位', aggressive: '停工整改偷工减料并通报施工单位', harmonious: '先通村组主干道，支线分期建设', delay: '暂缓验收等待质量检测', returnInfo: '道路通车、质量验收和村民反馈', quantity: '涉及一批农村公路建设' },
        { key: 'bridge-safety', project: 'transport-road', object: '公路桥梁安全管养', actor: '过桥群众驾驶人', opponent: '拖延加固的施工单位', resource: '公路桥梁管养', sticking: '限行影响与桥梁安全冲突', evaluation: '危桥改造完成率', redline: '危桥带病通行', robust: '核桥梁检测后限行加固，得罪施工单位', aggressive: '封闭危桥并集中加固改造', harmonious: '先限重保安全，加固工程同步推进', delay: '维持通行等待检测结论', returnInfo: '桥梁加固、限行秩序和群众反馈', quantity: '涉及一批公路桥梁管养' },
        { key: 'road-administration', project: 'transport-road', object: '公路路政执法', actor: '沿线群众', opponent: '侵占公路路产的当事人', resource: '公路路政执法', sticking: '路产保护与沿线经营冲突', evaluation: '路产侵占查处率', redline: '侵占公路路产放任', robust: '核路产边界后依法清理侵占，得罪当事人', aggressive: '集中清理侵占路产并处罚当事人', harmonious: '先清安全隐患侵占，其余限期恢复', delay: '暂缓处置等待边界核实', returnInfo: '路产恢复、通行安全和群众反馈', quantity: '涉及一批公路路政执法' },
        { key: 'overload', project: 'transport-freight', object: '货车超限超载治理', actor: '辖区群众与合规货运企业', opponent: '超限超载货运企业', resource: '治超执法检查', sticking: '运输成本与道路安全冲突', evaluation: '超限超载率', redline: '超限超载放行包庇', robust: '核称重数据后卸载处罚，得罪货运企业', aggressive: '集中查处超限车辆并源头追责企业', harmonious: '先查百吨王等严重超限，其余教育卸载', delay: '维持执法等待力量补充', returnInfo: '超限查处、道路损坏和企业整改', quantity: '涉及一批货车超限超载治理' },
        { key: 'illegal-operation', project: 'transport-freight', object: '非法营运查处', actor: '乘客与合规客运企业', opponent: '非法营运车主团伙', resource: '道路运输执法', sticking: '出行需求与营运资质冲突', evaluation: '非法营运查处率', redline: '包庇非法营运', robust: '核营运资质后查处非法营运，得罪车主团伙', aggressive: '集中查扣非法营运车辆并公开曝光', harmonious: '先疏导乘客换乘正规车辆，再查处非法营运', delay: '继续摸排等待证据齐全', returnInfo: '非法营运查处、乘客疏导和企业反馈', quantity: '涉及一批非法营运查处' },
        { key: 'freight-permit', project: 'transport-freight', object: '道路货运经营许可', actor: '货运企业车主', opponent: '无证经营的货运企业', resource: '道路运输经营许可', sticking: '经营便利与安全资质冲突', evaluation: '货运经营许可合规率', redline: '无证货运经营放任', robust: '核安全资质后依法许可，得罪无证企业', aggressive: '查处无证货运并停业整顿', harmonious: '先许可达标企业，未达标限期整改', delay: '暂缓许可等待资质核实', returnInfo: '许可办理、企业整改和市场秩序', quantity: '涉及一批货运经营许可' },
        { key: 'dangerous-goods', project: 'transport-freight', object: '危险货物运输监管', actor: '沿线群众', opponent: '违规运输危化品的企业', resource: '危险货物运输监管', sticking: '运输时效与危货安全冲突', evaluation: '危险货物运输事故起数', redline: '危险货物违规运输放任', robust: '核资质路线后依法监管运输，得罪违规企业', aggressive: '停运整改违规危货车辆并通报企业', harmonious: '先停高风险危货运输，其余限期整改', delay: '维持运输等待检查排期', returnInfo: '危货运输、车辆整改和沿线反馈', quantity: '涉及一批危险货物运输' },
        { key: 'passenger-safety', project: 'transport-passenger', object: '道路客运安全监管', actor: '乘客家庭', opponent: '带病运营的客运企业', resource: '客运公交行业监管', sticking: '班次收益与客运安全冲突', evaluation: '客运事故起数和隐患整改率', redline: '客运安全隐患带病运营', robust: '核车辆隐患后停运整改，得罪客运企业', aggressive: '集中停运带病客运车辆并通报企业', harmonious: '先停高风险车辆，其余限期检修', delay: '维持运营等待检修排期', returnInfo: '车辆检修、班次恢复和乘客反馈', quantity: '涉及一批道路客运车辆' },
        { key: 'bus-route', project: 'transport-passenger', object: '公交线路班次优化', actor: '公交乘客居民', opponent: '要求撤线保收益的公交企业', resource: '客运公交线路班次', sticking: '运营亏损与群众出行冲突', evaluation: '公交覆盖率和群众满意度', redline: '公交线路擅自停运减班', robust: '核客流需求后优化线路班次，得罪公交企业', aggressive: '通报擅自停运减班并扣减补贴', harmonious: '先保学生老人高峰班次，低客流时段合并', delay: '维持班次等待客流调查', returnInfo: '线路班次、乘客等待和企业运营', quantity: '涉及全县公交线路班次' },
        { key: 'rural-passenger', project: 'transport-passenger', object: '农村客运通达', actor: '农村群众学生', opponent: '要求撤停农村班线的客运企业', resource: '农村客运线路班次', sticking: '运营成本与农村出行冲突', evaluation: '农村客运通达率', redline: '农村客运擅自停运', robust: '核出行需求后补贴保通班线，得罪客运企业', aggressive: '通报擅自停运并启动替代运营', harmonious: '先保赶集上学时段班次，其余预约响应', delay: '维持班线等待补贴到位', returnInfo: '班线通达、乘客等待和村民反馈', quantity: '涉及一批农村客运班线' },
        { key: 'station-order', project: 'transport-passenger', object: '客运站场秩序管理', actor: '进站乘客', opponent: '站外揽客的非法营运车主', resource: '客运站场监管', sticking: '站场秩序与乘客便利冲突', evaluation: '客运站场投诉量', redline: '站外非法揽客放任', robust: '核站场秩序后查处站外揽客，得罪非法车主', aggressive: '集中清理站外揽客并查扣车辆', harmonious: '先疏导乘客进站购票，再查处站外揽客', delay: '维持秩序等待执法力量', returnInfo: '站场秩序、乘客疏导和投诉变化', quantity: '涉及全县客运站场秩序' }
      ]
    },
    agri: {
      id: 'agri', name: '农业农村',
      toolbox: {
        money: ['粮食生产与耕地地力补贴资金', '高标准农田建设资金', '农机购置补贴与集体资产收益'], people: ['种粮农户与新型经营主体', '村集体成员', '农机手与养殖户', '农产品生产经营者'],
        quotas: ['补贴发放名额与面积核定', '高标准农田建设任务', '宅基地审批名额', '农机补贴指标'],
        permits: ['宅基地审批与农村建房监管', '农产品质量安全监管', '农机安全监理', '农村集体资产监管'],
        evaluation: '粮食播种面积与产量、高标准农田质量、补贴发放精准率和农产品质量安全',
        redlines: ['套取粮食农机补贴', '耕地非农化非粮化放任', '宅基地违规审批占耕地', '集体资产侵占流失'],
        opponents: ['套取补贴的经营主体', '占用耕地建房的当事人', '侵占集体资产的村干部', '销售不合格农产品的经营者'],
        crossLineRole: '核粮食生产、耕地保护与农村集体承接边界',
        resources: ['粮食补贴面积核定', '高标准农田建设验收', '宅基地审批监管', '农村集体资产监管', '农机补贴与安全监理', '农产品质量安全抽检'],
        chiefVerbs: ['定农业农村盘子', '审补贴面积名额', '督办高标准农田', '管宅基地集体资产', '定农产品质量口径', '请示上级农业农村局'],
        deputyVerbs: ['分管粮食农田', '协调乡镇村集体', '督办补贴发放', '提宅基地集体资产方案', '请示局长'],
        innerVerbs: ['拟补贴核定方案', '把关农田验收材料', '拟宅基地审批清单', '督查乡镇村组', '请示'],
        staffVerbs: ['核补贴面积地块', '核对集体资产账目', '记录农产品抽检过程', '拟稿汇报', '留痕', '请示主管'],
        returnVocabulary: { delivered: '补贴已到户、农田已验收或宅基地已依法审批，农户村集体确认结果',
          partial: '只完成申报核查程序，补贴到账、农田验收或资产清查仍未闭环',
          bad: '补贴套取、耕地占用或集体资产流失风险扩大，农户投诉集中',
          resubmit: '农户村组补齐材料后，争议集中到面积地块、资格条件和资产权属',
          deferred: '等待期间农时延误、耕地占用和农户不满扩大' }
      },
      projects: [
        { id: 'agri-grain', name: '粮食生产与高标准农田', impact: 47, owner: '县农业农村局', beneficiaries: '种粮农户与经营主体',
          responsibility: 0.77, initial: { progress: 11, quality: 57, support: 57, legitimacy: 66, demand: 71, risk: 12 },
          nodeActions: ['补贴核定与农田建设同步压实', '先保粮食播种面积与灌溉条件', '集中整治补贴套取与农田虚报', '维持现有粮食农田节奏'] },
        { id: 'agri-collective', name: '宅基地与农村集体资产', impact: 44, owner: '县农业农村局', beneficiaries: '村集体成员与农户',
          responsibility: 0.74, initial: { progress: 10, quality: 56, support: 54, legitimacy: 64, demand: 67, risk: 20 },
          nodeActions: ['宅基地审批与资产清查同步推进', '先清侵占集体资产与违规占地', '集中整治宅基地违规审批', '维持现有宅基地资产节奏'] },
        { id: 'agri-quality', name: '农机服务与农产品质量安全', impact: 44, owner: '县农业农村局', beneficiaries: '农户与消费者',
          responsibility: 0.73, initial: { progress: 11, quality: 57, support: 56, legitimacy: 66, demand: 66, risk: 15 },
          nodeActions: ['农机补贴与质量抽检同步提升', '先保农忙机具与重点农产品安全', '集中整治农机补贴套取与不合格农产品', '维持现有农机质量节奏'] }
      ],
      domains: [
        { key: 'grain-subsidy', project: 'agri-grain', object: '粮食补贴面积核定', actor: '种粮农户家庭', opponent: '套取粮食补贴的经营主体', resource: '粮食补贴面积核定', sticking: '补贴面积与实际种植冲突', evaluation: '补贴发放精准率', redline: '套取粮食补贴虚报面积', robust: '核地块种植后按实发放补贴，得罪套取主体', aggressive: '追回套取补贴并取消申报资格', harmonious: '先发无争议农户补贴，争议地块复核', delay: '暂缓发放等待面积核实', returnInfo: '补贴到账、种植面积和农户反馈', quantity: '涉及一批粮食补贴面积核定' },
        { key: 'high-standard-farmland', project: 'agri-grain', object: '高标准农田建设验收', actor: '种粮农户村集体', opponent: '偷工减料的农田施工单位', resource: '高标准农田建设验收', sticking: '建设进度与农田质量冲突', evaluation: '高标准农田质量合格率', redline: '高标准农田虚报偷工减料', robust: '核灌排道路质量后验收，得罪施工单位', aggressive: '停工整改农田工程并通报施工单位', harmonious: '先保灌溉排水关键工程，其余分项验收', delay: '暂缓验收等待质量检测', returnInfo: '农田验收、灌溉条件和农户反馈', quantity: '涉及一批高标准农田建设' },
        { key: 'farmland-protection', project: 'agri-grain', object: '耕地非农化非粮化治理', actor: '种粮农户村集体', opponent: '占用耕地挖塘种树的当事人', resource: '耕地保护监管', sticking: '经济收益与耕地种粮冲突', evaluation: '耕地保有量和粮食播种面积', redline: '耕地非农化非粮化放任', robust: '核地块用途后恢复耕地种粮，得罪占用当事人', aggressive: '集中清理占用耕地并恢复种植', harmonious: '先恢复永久基本农田，其余限期整改', delay: '暂缓处置等待用途核实', returnInfo: '耕地恢复、粮食种植和农户反馈', quantity: '涉及一批耕地占用治理' },
        { key: 'seed-fertilizer', project: 'agri-grain', object: '种子化肥农资监管', actor: '种粮农户家庭', opponent: '销售假劣农资的经营者', resource: '农资市场监管', sticking: '农资价格与质量真实冲突', evaluation: '假劣农资查处率', redline: '假劣种子化肥坑农放任', robust: '核农资质量后查处假劣产品，得罪经营者', aggressive: '集中查处假劣农资并公开曝光', harmonious: '先保春耕农资供应，问题产品同步下架', delay: '继续抽检等待结果确认', returnInfo: '农资下架、农户损失和春耕供应', quantity: '涉及一批种子化肥农资' },
        { key: 'homestead', project: 'agri-collective', object: '宅基地审批与农村建房', actor: '申请建房农户家庭', opponent: '占用耕地违规建房的当事人', resource: '宅基地审批监管', sticking: '建房需求与耕地保护冲突', evaluation: '宅基地审批合规率', redline: '宅基地违规审批占耕地', robust: '核资格地块后依法审批建房，得罪违规当事人', aggressive: '查处违规占地建房并拆除恢复耕地', harmonious: '先批无争议宅基地，争议地块依法认定', delay: '暂缓审批等待地块核实', returnInfo: '宅基地审批、建房秩序和农户反馈', quantity: '涉及一批宅基地审批' },
        { key: 'collective-assets', project: 'agri-collective', object: '农村集体资产清查', actor: '村集体成员', opponent: '侵占集体资产的村干部', resource: '农村集体资产监管', sticking: '资产收益分配与账目公开冲突', evaluation: '集体资产清查覆盖率', redline: '集体资产侵占流失', robust: '核资产账目后公开清查追回，得罪侵占村干部', aggressive: '通报侵占集体资产并移交追责', harmonious: '先公开资产账目，争议资产依法认定', delay: '暂缓清查等待账目补齐', returnInfo: '资产追回、账目公开和村民反馈', quantity: '涉及一批村集体资产清查' },
        { key: 'collective-contract', project: 'agri-collective', object: '集体土地发包合同', actor: '村集体成员农户', opponent: '低价承包集体土地的经营者', resource: '集体土地发包监管', sticking: '承包收益与集体权益冲突', evaluation: '集体合同规范率', redline: '集体土地低价发包利益输送', robust: '核合同程序后公开竞价发包，得罪低价承包者', aggressive: '撤销违规发包合同并追缴差价', harmonious: '先保农户耕种季节，合同争议依法调处', delay: '暂缓发包等待程序核实', returnInfo: '合同整改、承包收益和村民反馈', quantity: '涉及一批集体土地发包合同' },
        { key: 'rural-environment', project: 'agri-collective', object: '农村人居环境整治', actor: '农村群众', opponent: '虚报整治成效的承办单位', resource: '农村人居环境整治', sticking: '整治场面与群众感受冲突', evaluation: '农村人居环境群众满意度', redline: '人居环境整治虚报套取资金', robust: '核整治实效后按实拨付资金，得罪虚报单位', aggressive: '追回虚报整治资金并通报承办单位', harmonious: '先改厕所垃圾污水痛点，其余分步整治', delay: '暂缓整治等待资金到位', returnInfo: '环境改善、资金使用和村民反馈', quantity: '涉及一批农村人居环境整治' },
        { key: 'machinery-subsidy', project: 'agri-quality', object: '农机购置补贴', actor: '购机农户合作社', opponent: '套取农机补贴的经销商', resource: '农机补贴与安全监理', sticking: '补贴指标与真实购机冲突', evaluation: '农机补贴发放精准率', redline: '套取农机购置补贴', robust: '核机具发票后按实发放补贴，得罪套取经销商', aggressive: '追回套取农机补贴并取消经销资格', harmonious: '先发无争议购机补贴，争议机具复核', delay: '暂缓发放等待机具核验', returnInfo: '补贴到账、机具使用和农户反馈', quantity: '涉及一批农机购置补贴' },
        { key: 'machinery-safety', project: 'agri-quality', object: '农机安全生产监理', actor: '农机手与农户', opponent: '无证驾驶农机的当事人', resource: '农机安全监理', sticking: '农忙抢收与农机安全冲突', evaluation: '农机事故起数', redline: '农机带病作业无证驾驶放任', robust: '核机具状态后检修持证作业，得罪无证当事人', aggressive: '集中查处无证农机并停机整改', harmonious: '先保抢收机具安全检修，其余限期整改', delay: '维持作业等待农忙结束', returnInfo: '机具检修、作业安全和农户反馈', quantity: '涉及一批农机安全生产检查' },
        { key: 'product-quality', project: 'agri-quality', object: '农产品质量安全抽检', actor: '消费者与生产农户', opponent: '销售不合格农产品的经营者', resource: '农产品质量安全抽检', sticking: '销售收益与食品安全冲突', evaluation: '农产品抽检合格率', redline: '不合格农产品流入市场放任', robust: '核抽检结果后下架销毁不合格产品，得罪经营者', aggressive: '集中查处不合格农产品并公开曝光', harmonious: '先下架高风险产品，合格产品正常销售', delay: '继续抽检等待结果确认', returnInfo: '产品下架、抽检结果和消费者反馈', quantity: '涉及一批农产品质量抽检' },
        { key: 'animal-epidemic', project: 'agri-quality', object: '动物防疫与畜禽养殖', actor: '养殖户家庭', opponent: '瞒报疫情的养殖企业', resource: '动物防疫监管', sticking: '养殖收益与疫情防控冲突', evaluation: '动物疫情报告及时率', redline: '瞒报动物疫情私自处置病死畜禽', robust: '核疫情情况后立即报告处置，得罪瞒报企业', aggressive: '通报瞒报疫情并无害化处理病死畜禽', harmonious: '先隔离封锁疫点，养殖户补偿同步核定', delay: '暂缓报告等待检测确认', returnInfo: '疫情处置、无害化处理和养殖户反馈', quantity: '涉及一批动物防疫处置' }
      ]
    },
    court: {
      id: "court", name: "法院",
      toolbox: {
        money: ["诉讼费与执行案款专户", "司法救助资金", "人民陪审员与调解经费"], people: ["案件当事人", "申请执行人", "被执行人", "法官与审判辅助人员"],
        quotas: ["法官员额与合议庭排期", "执行查控力量", "司法救助名额"],
        permits: ["立案登记与诉讼保全", "审判执行程序管理", "执行查封扣押冻结", "司法公开与文书上网"],
        evaluation: "一审服判息诉率、审限内结案率、执行到位率、发改率和涉诉信访量",
        redlines: ["干预个案裁判", "枉法裁判", "执行款截留挪用", "有案不立压案拖案"],
        opponents: ["打招呼说情的关系人", "拒不履行的被执行人", "拖延送达鉴定的当事人", "要求压案保指标的内部压力"],
        crossLineRole: "依法审判执行并守程序边界",
        resources: ["审判委员会与合议庭程序", "立案登记与审限管理", "执行查控与案款发放", "裁判文书公开", "司法救助名额"],
        chiefVerbs: ["主持审判委员会", "督办审判质效", "定执行攻坚盘子", "管审限与案款发放", "协调政法单位", "请示上级法院"],
        deputyVerbs: ["分管审判执行", "督办长期未结案件", "协调执行联动", "提审判质效方案", "请示院长"],
        innerVerbs: ["拟审判管理口径", "把关裁判文书程序", "拟执行查控清单", "督查审限案款", "请示"],
        staffVerbs: ["核案件卷宗证据", "记录庭审执行过程", "核对案款台账", "拟稿汇报", "留痕保密", "请示主管"],
        returnVocabulary: { delivered: "裁判已依法作出或执行款已到账，当事人确认程序结果",
          partial: "只完成立案庭审程序，裁判履行或执行到位仍未闭环",
          bad: "当事人上诉申诉或涉诉信访集中，干预个案传言扩散",
          resubmit: "卷宗补齐后，争议集中到证据认定、审限和执行财产线索",
          deferred: "等待期间审限逼近、财产转移和当事人不满扩大" }
      },
      projects: [
        { id: "court-trial", name: "审判质效与服判息诉", impact: 46, owner: "县人民法院", beneficiaries: "案件当事人与辖区群众",
          responsibility: 0.76, initial: {"progress": 11, "quality": 58, "support": 54, "legitimacy": 68, "demand": 68, "risk": 14},
          nodeActions: ["审限管理与文书说理同步提升", "先清长期未结与发改高风险案件", "集中整治压案拖案与程序瑕疵", "维持现有审判节奏"] },
        { id: "court-enforcement", name: "执行攻坚与案款规范发放", impact: 47, owner: "县人民法院", beneficiaries: "申请执行人与被执行人",
          responsibility: 0.77, initial: {"progress": 10, "quality": 56, "support": 52, "legitimacy": 66, "demand": 71, "risk": 20},
          nodeActions: ["执行查控与案款发放同步压实", "先执涉民生小额案件", "集中打击拒执转移财产", "维持现有执行节奏"] },
        { id: "court-access", name: "立案诉讼服务与涉诉信访化解", impact: 43, owner: "县人民法院", beneficiaries: "诉讼当事人与信访群众",
          responsibility: 0.73, initial: {"progress": 12, "quality": 57, "support": 56, "legitimacy": 65, "demand": 66, "risk": 15},
          nodeActions: ["立案登记与诉前调解同步规范", "先保涉民生立案通道", "集中整治有案不立与违规收费", "维持现有诉讼服务节奏"] }
      ],
      domains: [
        { key: "filing", project: "court-access", object: "立案登记与有案不立", actor: "等待立案的当事人", opponent: "要求先调解再立案的立案窗口", resource: "立案登记与诉讼服务力量", sticking: "立案审查与诉前调解边界", evaluation: "立案登记及时率", redline: "有案不立变相不立案", robust: "依法登记立案并书面说明补正事项，得罪窗口经办人", aggressive: "通报有案不立并限期登记积压案件", harmonious: "先登记无争议案件，材料争议一次告知", delay: "继续诉前调解等待材料补齐", returnInfo: "立案登记、补正通知和当事人投诉", quantity: "涉及一批立案登记申请" },
        { key: "trial-delay", project: "court-trial", object: "长期未结案件审限管理", actor: "等待裁判的当事人", opponent: "拖延送达鉴定的当事人", resource: "合议庭排期与审限管理", sticking: "审限压力与查清事实冲突", evaluation: "审限内结案率和长期未结数", redline: "压案拖案超审限不报告", robust: "逐案排期督办并依法处理拖延，得罪拖延当事人", aggressive: "集中清理长期未结并通报责任庭室", harmonious: "先结事实清楚案件，复杂案件延长审限报批", delay: "维持排期等待鉴定送达", returnInfo: "案件结案、审限预警和当事人反馈", quantity: "涉及一批长期未结案件" },
        { key: "interference", project: "court-trial", object: "干预个案打招呼记录", actor: "案件当事人", opponent: "打招呼说情的关系人", resource: "审判委员会与合议庭程序", sticking: "人情压力与依法裁判冲突", evaluation: "干预个案记录报告率", redline: "干预个案裁判说情不记录", robust: "登记报告干预并由合议庭依法裁判，得罪关系人", aggressive: "公开通报干预个案并移交纪检监察", harmonious: "先回避涉事人员，案件依法另行组成合议庭", delay: "暂不记录等待案件审结", returnInfo: "干预记录、合议庭裁判和当事人反馈", quantity: "涉及一批个案干预说情" },
        { key: "judgment-quality", project: "court-trial", object: "裁判文书说理与发改风险", actor: "上诉申诉当事人", opponent: "只求结案数的审判团队", resource: "裁判文书把关与审判管理", sticking: "结案速度与说理质量冲突", evaluation: "发改率和服判息诉率", redline: "枉法裁判或文书造假", robust: "逐案把关证据说理后依法裁判，得罪赶进度团队", aggressive: "集中评查问题文书并追责承办法官", harmonious: "先发事实清楚案件，争议案件提交专业法官会议", delay: "维持文书模板等待上诉结果", returnInfo: "上诉发改、文书评查和当事人反馈", quantity: "涉及一批裁判文书质量评查" },
        { key: "enforcement-property", project: "court-enforcement", object: "执行财产查控与转移财产", actor: "申请执行人家庭", opponent: "转移财产的被执行人", resource: "执行查封扣押冻结力量", sticking: "执行到位与财产线索核实冲突", evaluation: "执行到位率和终本合格率", redline: "包庇被执行人转移财产", robust: "核财产线索后依法查控处置，得罪被执行人", aggressive: "集中打击拒执并移送拒执犯罪线索", harmonious: "先执已查控财产，争议财产依法审查", delay: "继续查控等待财产线索", returnInfo: "执行到位、财产处置和申请执行人反馈", quantity: "涉及一批执行财产查控" },
        { key: "enforcement-funds", project: "court-enforcement", object: "执行案款发放与专户管理", actor: "等待案款的申请执行人", opponent: "要求截留案款抵债的关系单位", resource: "执行案款专户与发放审批", sticking: "案款发放时限与权属争议冲突", evaluation: "案款发放及时率", redline: "执行款截留挪用", robust: "核权属后限期发放执行案款，得罪关系单位", aggressive: "全面清查滞留案款并追责经办人", harmonious: "先发无争议案款，争议部分提存审查", delay: "暂缓发放等待权属核实", returnInfo: "案款到账、滞留清理和当事人反馈", quantity: "涉及一批执行案款发放" },
        { key: "preservation", project: "court-enforcement", object: "诉讼保全与企业生产经营", actor: "申请保全的债权人", opponent: "要求超额查封的申请人", resource: "诉讼保全审查与担保管理", sticking: "保全必要性与企业正常经营冲突", evaluation: "保全准确率和异议率", redline: "超额查封以保全施压", robust: "核债权风险后依法适度保全，得罪申请人", aggressive: "解除超额查封并通报违规申请", harmonious: "先保全核心财产，经营账户保留必要额度", delay: "暂缓保全等待担保补齐", returnInfo: "保全裁定、企业经营和异议处理", quantity: "涉及一批诉讼保全申请" },
        { key: "mediation", project: "court-access", object: "诉前调解与司法确认", actor: "纠纷当事人", opponent: "强迫调解放弃诉权的调解组织", resource: "诉前调解与司法确认接口", sticking: "调解自愿与分流指标冲突", evaluation: "调解协议履行率", redline: "强迫调解变相不立案", robust: "尊重自愿调解并依法司法确认，得罪调解组织", aggressive: "通报强迫调解并取消分流资格", harmonious: "先调解无争议部分，其余依法立案", delay: "继续调解等待当事人让步", returnInfo: "协议履行、司法确认和转立案情况", quantity: "涉及一批诉前调解纠纷" },
        { key: "petition", project: "court-access", object: "涉诉信访与申诉审查", actor: "涉诉信访群众", opponent: "要求压访息访的地方单位", resource: "申诉审查与信访接待力量", sticking: "信访稳控与依法纠错冲突", evaluation: "涉诉信访化解率", redline: "以稳控代替申诉审查", robust: "依法审查申诉并公开答复，得罪压访单位", aggressive: "集中复查问题案件并启动再审审查", harmonious: "先答复程序问题，实体争议依法审查", delay: "维持接待等待信访人自行息访", returnInfo: "申诉审查、信访答复和案件纠错", quantity: "涉及全县涉诉信访案件" },
        { key: "judicial-aid", project: "court-access", object: "司法救助与诉讼费减免", actor: "困难案件当事人", opponent: "争抢救助名额的关系人", resource: "司法救助资金与减免审批", sticking: "救助名额与实际困难冲突", evaluation: "司法救助精准率", redline: "司法救助关系发放", robust: "核困难程度后公开排序救助，得罪关系人", aggressive: "追回违规救助并通报经办人", harmonious: "先救助涉民生急难案件，其余轮候公示", delay: "暂缓救助等待资金到位", returnInfo: "救助到账、诉讼费减免和当事人反馈", quantity: "涉及一批司法救助申请" },
        { key: "open-justice", project: "court-trial", object: "司法公开与文书上网", actor: "案件当事人与公众", opponent: "要求删改不利文书的当事人", resource: "裁判文书公开与庭审直播管理", sticking: "司法公开与隐私保护冲突", evaluation: "文书上网率和公开差错率", redline: "选择性公开删改裁判文书", robust: "依法公开并脱敏隐私信息，得罪当事人", aggressive: "通报选择性公开并恢复应公开文书", harmonious: "先公开无争议文书，隐私争议依法审查", delay: "暂缓上网等待内部审核", returnInfo: "文书公开、隐私投诉和公众反馈", quantity: "涉及一批裁判文书上网" },
        { key: "jury", project: "court-trial", object: "人民陪审员参审与法官助理管理", actor: "案件当事人", opponent: "要求陪审员走过场的审判团队", resource: "人民陪审员与审判辅助力量", sticking: "参审实质化与庭审效率冲突", evaluation: "陪审员参审率和意见采纳记录", redline: "陪审参审走过场", robust: "保障陪审员阅卷发问并记录意见，得罪审判团队", aggressive: "通报陪审走过场并调整合议庭", harmonious: "先在事实争议案件实质参审，其余逐步推广", delay: "维持陪审排班等待培训", returnInfo: "陪审参审、合议意见和当事人反馈", quantity: "涉及一批人民陪审员参审案件" }
      ]
    },
    proc: {
      id: "proc", name: "检察院",
      toolbox: {
        money: ["检察办案与公益诉讼经费", "司法救助资金", "未检帮教购买服务资金"], people: ["犯罪嫌疑人与被害人", "公益诉讼受益群众", "未成年当事人", "侦查审判机关"],
        quotas: ["批捕起诉办案力量", "公益诉讼线索名额", "司法救助名额"],
        permits: ["审查逮捕与审查起诉", "立案侦查审判执行监督", "公益诉讼诉前检察建议", "未成年人检察与司法救助"],
        evaluation: "批捕起诉准确率、无罪判决率、法律监督采纳率、公益诉讼整改率和未检帮教成效",
        redlines: ["该诉不诉", "干预办案说情", "以监督代替侦查审判", "泄露未成年人与案件隐私"],
        opponents: ["要求不捕不诉的关系人", "有案不立的侦查机关", "拒不整改的公益侵害主体", "要求压案保稳定的地方单位"],
        crossLineRole: "依法批捕起诉与法律监督",
        resources: ["审查逮捕起诉决定权", "立案侦查活动监督", "公益诉讼检察建议", "羁押必要性审查", "未检帮教与司法救助名额"],
        chiefVerbs: ["主持检察委员会", "决定批捕起诉方向", "定法律监督盘子", "督办公益诉讼整改", "协调政法单位", "请示上级检察院"],
        deputyVerbs: ["分管刑事检察", "督办重大疑难案件", "协调侦查审判机关", "提法律监督方案", "请示检察长"],
        innerVerbs: ["拟批捕起诉意见", "把关检察文书证据", "拟监督纠正清单", "督查办案期限", "请示"],
        staffVerbs: ["核案件证据卷宗", "记录讯问询问过程", "核对羁押期限台账", "拟稿汇报", "留痕保密", "请示主管"],
        returnVocabulary: { delivered: "批捕起诉决定已依法作出或监督建议已整改，当事人确认程序结果",
          partial: "只发出监督建议或完成审查程序，整改起诉仍未闭环",
          bad: "被害人申诉、公益损害扩大或干预办案传言集中",
          resubmit: "卷宗补齐后，争议集中到证据标准、羁押必要性和监督边界",
          deferred: "等待期间羁押期限逼近、公益损害和当事人不满扩大" }
      },
      projects: [
        { id: "proc-prosecution", name: "批捕起诉质效与人权保障", impact: 46, owner: "县人民检察院", beneficiaries: "犯罪嫌疑人被害人与辖区群众",
          responsibility: 0.76, initial: {"progress": 11, "quality": 58, "support": 53, "legitimacy": 68, "demand": 67, "risk": 15},
          nodeActions: ["证据审查与羁押必要性同步把关", "先清超期羁押与证据薄弱案件", "集中整治该诉不诉与带病起诉", "维持现有批捕起诉节奏"] },
        { id: "proc-supervision", name: "法律监督与执法司法纠错", impact: 45, owner: "县人民检察院", beneficiaries: "案件当事人与辖区群众",
          responsibility: 0.75, initial: {"progress": 10, "quality": 56, "support": 52, "legitimacy": 67, "demand": 68, "risk": 17},
          nodeActions: ["立案侦查审判监督同步压实", "先纠有案不立与违法取证", "集中通报监督不整改单位", "维持现有法律监督节奏"] },
        { id: "proc-public", name: "公益诉讼与未检司法救助", impact: 44, owner: "县人民检察院", beneficiaries: "公益受益群众与未成年当事人",
          responsibility: 0.74, initial: {"progress": 12, "quality": 57, "support": 57, "legitimacy": 66, "demand": 69, "risk": 14},
          nodeActions: ["公益整改与未检帮教同步推进", "先保食品药品与未成年人权益", "集中提起公益诉讼并公开曝光", "维持现有公益未检节奏"] }
      ],
      domains: [
        { key: "arrest", project: "proc-prosecution", object: "审查逮捕与社会危险性", actor: "被害人家庭", opponent: "要求不捕说情的关系人", resource: "审查逮捕决定权", sticking: "逮捕必要性与证据标准冲突", evaluation: "批捕准确率和捕后不诉率", redline: "该捕不捕说情干预", robust: "核证据和社会危险性后依法决定逮捕，得罪关系人", aggressive: "通报干预批捕并移交纪检监察", harmonious: "先采取取保等强制措施，证据补强后复核", delay: "延长审查等待侦查补证", returnInfo: "逮捕决定、被害人反馈和侦查补证", quantity: "涉及一批审查逮捕案件" },
        { key: "prosecution-decision", project: "proc-prosecution", object: "审查起诉与该诉不诉", actor: "被害人家庭", opponent: "要求不起诉的关系企业", resource: "审查起诉决定权", sticking: "起诉证据标准与地方保护冲突", evaluation: "起诉准确率和无罪判决率", redline: "该诉不诉以罚代刑", robust: "核证据后依法提起公诉，得罪关系企业", aggressive: "集中复查不起诉案件并追责承办人", harmonious: "先诉证据扎实部分，争议事实退回补充侦查", delay: "暂缓起诉等待企业整改", returnInfo: "起诉决定、法院裁判和被害人反馈", quantity: "涉及一批审查起诉案件" },
        { key: "detention", project: "proc-prosecution", object: "羁押必要性审查", actor: "在押人员家属", opponent: "要求继续羁押的侦查机关", resource: "羁押必要性审查力量", sticking: "羁押必要性与办案便利冲突", evaluation: "羁押必要性审查变更率", redline: "超期羁押以捕代侦", robust: "逐案审查羁押必要性并依法变更强制措施，得罪侦查机关", aggressive: "集中清理超期羁押并通报责任单位", harmonious: "先变更无社会危险性案件，其余限期补证", delay: "维持羁押等待案件办结", returnInfo: "强制措施变更、羁押期限和家属反馈", quantity: "涉及一批羁押必要性审查" },
        { key: "evidence", project: "proc-prosecution", object: "非法证据排除与退回补充侦查", actor: "犯罪嫌疑人与被害人", opponent: "违法取证的侦查人员", resource: "证据审查与退补决定权", sticking: "打击犯罪与证据合法性冲突", evaluation: "非法证据排除率和退补率", redline: "带病起诉掩盖非法证据", robust: "排除非法证据并退回补充侦查，得罪侦查人员", aggressive: "通报违法取证并移交责任线索", harmonious: "先诉证据合法部分，问题证据依法排除", delay: "维持证据等待法院认定", returnInfo: "证据排除、补充侦查和案件处理", quantity: "涉及一批证据合法性争议案件" },
        { key: "case-filing-supervision", project: "proc-supervision", object: "立案监督有案不立", actor: "控告申诉群众", opponent: "有案不立的侦查机关", resource: "立案监督检察建议", sticking: "立案标准与地方保护冲突", evaluation: "立案监督成案率", redline: "监督走过场放任有案不立", robust: "发出立案监督并跟踪成案，得罪侦查机关", aggressive: "集中通报有案不立并移交责任线索", harmonious: "先监督涉民生案件，其余限期说明理由", delay: "暂缓监督等待侦查机关自查", returnInfo: "立案成案、控告答复和机关整改", quantity: "涉及一批立案监督线索" },
        { key: "investigation-supervision", project: "proc-supervision", object: "侦查活动监督与违法取证", actor: "犯罪嫌疑人家属", opponent: "违法侦查人员", resource: "侦查活动监督纠正权", sticking: "侦查效率与程序合法冲突", evaluation: "侦查监督纠正采纳率", redline: "以监督代替侦查或放任违法", robust: "发出纠正违法通知并跟踪整改，得罪侦查人员", aggressive: "集中通报违法侦查并移交纪检监察", harmonious: "先纠正程序违法，实体证据依法复核", delay: "维持监督等待案件移送", returnInfo: "纠正整改、证据复核和家属反馈", quantity: "涉及一批侦查活动监督" },
        { key: "trial-supervision", project: "proc-supervision", object: "审判监督与抗诉审查", actor: "申诉当事人", opponent: "要求不抗诉的关系人", resource: "审判监督与抗诉决定权", sticking: "裁判既判力与依法纠错冲突", evaluation: "抗诉采纳率和申诉答复率", redline: "该抗不抗干预审判监督", robust: "依法审查抗诉并公开答复申诉人，得罪关系人", aggressive: "集中复查问题裁判并依法提出抗诉", harmonious: "先答复程序争议，实体错误依法审查", delay: "暂缓审查等待法院自查", returnInfo: "抗诉审查、再审结果和申诉人反馈", quantity: "涉及一批审判监督申诉" },
        { key: "execution-supervision", project: "proc-supervision", object: "刑罚执行与社区矫正监督", actor: "社区居民与矫正对象家属", opponent: "脱管漏管的矫正机构", resource: "刑罚执行监督力量", sticking: "监管安全与教育帮扶冲突", evaluation: "脱管漏管纠正率", redline: "执行监督走过场", robust: "逐人核查矫正执行并纠正脱管，得罪矫正机构", aggressive: "集中通报脱管漏管并追责经办人", harmonious: "先管重点对象，帮扶就业同步跟进", delay: "维持打卡监管等待人员补充", returnInfo: "矫正对象行踪、帮扶就业和社区反馈", quantity: "涉及一批社区矫正监督" },
        { key: "public-interest", project: "proc-public", object: "公益诉讼诉前检察建议", actor: "受公益侵害影响的群众", opponent: "拒不整改的污染企业", resource: "公益诉讼检察建议与起诉权", sticking: "公益整改成本与企业经营冲突", evaluation: "公益诉讼整改率", redline: "以建议代替起诉放任损害", robust: "发出检察建议限期整改并跟踪验收，得罪污染企业", aggressive: "提起公益诉讼并公开曝光侵害主体", harmonious: "先整改高风险污染，损害赔偿依法评估", delay: "暂缓建议等待行政机关处理", returnInfo: "公益整改、损害赔偿和群众反馈", quantity: "涉及一批公益诉讼线索" },
        { key: "food-drug-public", project: "proc-public", object: "食品药品安全公益诉讼", actor: "消费者家庭", opponent: "销售问题食品药品的经营者", resource: "食品药品公益诉讼力量", sticking: "查处力度与市场供应冲突", evaluation: "食品药品公益整改率", redline: "公益诉讼选择性办案", robust: "核抽检证据后督促查处并提起公益诉讼，得罪经营者", aggressive: "集中曝光问题食品药品并追缴惩罚性赔偿", harmonious: "先下架高风险产品，合格产品正常销售", delay: "继续抽检等待结果确认", returnInfo: "产品下架、赔偿追缴和消费者反馈", quantity: "涉及一批食品药品公益线索" },
        { key: "juvenile", project: "proc-public", object: "未成年人检察与附条件不起诉", actor: "未成年当事人家庭", opponent: "要求严惩未成年人的被害方", resource: "未检帮教与附条件不起诉决定", sticking: "教育挽救与被害人权益冲突", evaluation: "未检帮教成功率和再犯率", redline: "泄露未成年人隐私或一放了之", robust: "依法附条件不起诉并落实帮教赔偿，得罪被害方", aggressive: "集中整治侵害未成年人犯罪并公开预防", harmonious: "先赔偿被害人，帮教考察同步推进", delay: "暂缓决定等待帮教条件落实", returnInfo: "帮教考察、被害人赔偿和再犯风险", quantity: "涉及一批未成年人检察案件" },
        { key: "judicial-aid", project: "proc-public", object: "司法救助与控告申诉答复", actor: "困难被害人家庭", opponent: "争抢救助名额的关系人", resource: "司法救助资金与申诉答复力量", sticking: "救助名额与实际困难冲突", evaluation: "司法救助精准率和申诉答复率", redline: "司法救助关系发放", robust: "核困难程度后公开排序救助并答复申诉，得罪关系人", aggressive: "追回违规救助并通报经办人", harmonious: "先救助急难被害人，申诉争议依法复查", delay: "暂缓救助等待资金到位", returnInfo: "救助到账、申诉答复和被害人反馈", quantity: "涉及一批司法救助申请" }
      ]
    },
    cyber: {
      id: "cyber", name: "网信",
      toolbox: {
        money: ["网络舆情监测与平台治理经费", "网络安全检查与数据安全经费", "信息化建设统筹资金"], people: ["网民与平台用户", "属地网站平台运营者", "数据处理企业", "舆情涉及群众"],
        quotas: ["舆情研判处置力量", "平台约谈整改名额", "网络安全检查批次"],
        permits: ["网络内容与平台生态治理", "网络舆情巡查转办", "数据安全与个人信息保护统筹", "网站平台备案与执法协作"],
        evaluation: "重大舆情发现转办及时率、谣言辟谣到达率、平台整改闭环率和数据安全事件处置率",
        redlines: ["瞒报迟报重大舆情", "越权删帖压制正常监督", "泄露个人信息与舆情数据", "以删帖代替问题解决"],
        opponents: ["造谣传谣的自媒体账号", "拒不整改的平台企业", "要求删帖压舆情的涉事单位", "非法收集个人信息的企业"],
        crossLineRole: "核舆情事实、平台责任与数据安全边界",
        resources: ["舆情巡查研判转办", "平台约谈整改", "网络谣言辟谣", "数据安全检查统筹", "个人信息保护整治"],
        chiefVerbs: ["定舆情处置口径", "约谈平台限期整改", "督办属地转办闭环", "管数据安全检查", "协调宣传公安部门", "请示上级网信办"],
        deputyVerbs: ["分管舆情平台治理", "协调涉事单位平台", "督办谣言辟谣", "提数据安全方案", "请示主任"],
        innerVerbs: ["拟舆情研判口径", "把关平台整改材料", "拟数据安全检查清单", "督查属地账号", "请示"],
        staffVerbs: ["巡查舆情线索", "核对平台账号证据", "记录转办处置过程", "拟稿汇报", "留痕保密", "请示主管"],
        returnVocabulary: { delivered: "舆情已核实转办、谣言已辟谣或平台已整改，网民确认处置结果",
          partial: "只完成删帖约谈程序，事实核查和问题解决仍未闭环",
          bad: "舆情二次发酵、谣言扩散或越权删帖投诉集中",
          resubmit: "平台补齐材料后，争议集中到内容边界、数据责任和处置尺度",
          deferred: "等待期间舆情发酵、谣言扩散和数据风险扩大" }
      },
      projects: [
        { id: "cyber-opinion", name: "网络舆情研判转办与辟谣", impact: 42, owner: "县委网信办", beneficiaries: "网民与舆情涉及群众",
          responsibility: 0.72, initial: {"progress": 12, "quality": 57, "support": 55, "legitimacy": 64, "demand": 69, "risk": 18},
          nodeActions: ["舆情巡查与事实核查同步压实", "先处置涉民生重大舆情", "集中整治瞒报舆情与越权删帖", "维持现有舆情处置节奏"] },
        { id: "cyber-platform", name: "平台生态治理与自媒体规范", impact: 40, owner: "县委网信办", beneficiaries: "平台用户与属地网民",
          responsibility: 0.7, initial: {"progress": 11, "quality": 56, "support": 53, "legitimacy": 63, "demand": 66, "risk": 17},
          nodeActions: ["平台约谈整改与账号规范同步推进", "先治造谣低俗引流账号", "集中查处违规平台与自媒体", "维持现有平台治理节奏"] },
        { id: "cyber-data", name: "数据安全与个人信息保护", impact: 41, owner: "县委网信办", beneficiaries: "数据处理企业与个人信息主体",
          responsibility: 0.71, initial: {"progress": 10, "quality": 57, "support": 54, "legitimacy": 65, "demand": 67, "risk": 19},
          nodeActions: ["数据安全检查与个人信息整治同步提升", "先保重要数据与群众个人信息", "集中查处非法收集买卖个人信息", "维持现有数据安全节奏"] }
      ],
      domains: [
        { key: "major-opinion", project: "cyber-opinion", object: "重大网络舆情巡查转办", actor: "舆情涉及群众", opponent: "要求删帖压舆情的涉事单位", resource: "舆情巡查研判转办力量", sticking: "舆情稳控与事实核查冲突", evaluation: "重大舆情转办及时率", redline: "瞒报迟报重大舆情", robust: "核实事实后转办处置并公开回应，得罪涉事单位", aggressive: "通报瞒报舆情并限期公开回应", harmonious: "先回应已核实部分，争议事实继续调查", delay: "暂缓转办等待舆情降温", returnInfo: "事实核查、公开回应和网民反馈", quantity: "涉及一批重大网络舆情" },
        { key: "rumor", project: "cyber-opinion", object: "网络谣言辟谣与造谣账号处置", actor: "被谣言误导的网民", opponent: "造谣传谣的自媒体账号", resource: "谣言辟谣与账号处置协作", sticking: "辟谣速度与事实核实冲突", evaluation: "谣言辟谣到达率", redline: "以删帖代替辟谣说明", robust: "核实事实后公开辟谣并处置造谣账号，得罪自媒体", aggressive: "集中曝光造谣账号并移交公安查处", harmonious: "先发布阶段性说明，完整事实核实后更新", delay: "继续巡查等待谣言自行消退", returnInfo: "辟谣传播、账号处置和网民反馈", quantity: "涉及一批网络谣言" },
        { key: "delete-post", project: "cyber-opinion", object: "删帖请求与正常监督边界", actor: "发帖监督的网民", opponent: "要求越权删帖的涉事企业", resource: "平台内容处置审核口径", sticking: "企业声誉与舆论监督冲突", evaluation: "删帖请求合规审查率", redline: "越权删帖压制正常监督", robust: "依法审查删帖请求并保留正常监督内容，得罪涉事企业", aggressive: "通报越权删帖要求并公开处置边界", harmonious: "先处理违法侵权内容，争议内容依法认定", delay: "暂缓处置等待企业补充证据", returnInfo: "内容处置、网民申诉和企业反馈", quantity: "涉及一批删帖处置请求" },
        { key: "online-violence", project: "cyber-opinion", object: "网络暴力与人肉搜索治理", actor: "网络暴力受害人", opponent: "组织网暴的账号团伙", resource: "网暴举报处置与平台协作", sticking: "言论自由与人身权益冲突", evaluation: "网络暴力处置及时率", redline: "放任网暴泄露个人信息", robust: "核举报证据后处置网暴账号并保护受害人，得罪账号团伙", aggressive: "集中曝光网暴团伙并移交公安", harmonious: "先屏蔽侵权信息，争议言论依法认定", delay: "继续巡查等待平台处理", returnInfo: "侵权信息处置、受害人反馈和账号处罚", quantity: "涉及一批网络暴力举报" },
        { key: "platform-rectify", project: "cyber-platform", object: "属地平台约谈整改", actor: "平台用户", opponent: "拒不整改的平台企业", resource: "平台约谈整改与执法协作", sticking: "平台流量收益与内容安全冲突", evaluation: "平台整改闭环率", redline: "平台整改走过场", robust: "约谈平台限期整改并复查验收，得罪平台企业", aggressive: "暂停违规业务并公开通报平台", harmonious: "先整改高风险内容，低风险问题分期治理", delay: "维持约谈等待平台自查", returnInfo: "平台整改、内容复查和用户反馈", quantity: "涉及一批属地平台整改" },
        { key: "self-media", project: "cyber-platform", object: "自媒体账号生态治理", actor: "关注自媒体的网民", opponent: "低俗引流的自媒体账号", resource: "自媒体账号规范与处置协作", sticking: "账号流量与网络生态冲突", evaluation: "违规账号处置率", redline: "选择性处置自媒体账号", robust: "按违规证据处置低俗引流账号，得罪自媒体", aggressive: "集中曝光违规账号并限制流量变现", harmonious: "先警告整改，屡教不改依法处置", delay: "继续巡查等待投诉积累", returnInfo: "账号整改、流量变化和网民反馈", quantity: "涉及一批自媒体账号治理" },
        { key: "website-filing", project: "cyber-platform", object: "网站备案与仿冒网站处置", actor: "被仿冒单位与网民", opponent: "运营仿冒网站的经营者", resource: "网站备案核查与处置协作", sticking: "网站便利与仿冒诈骗冲突", evaluation: "仿冒网站处置及时率", redline: "仿冒网站放任诈骗", robust: "核备案信息后处置仿冒网站，得罪经营者", aggressive: "集中关停仿冒网站并移交公安", harmonious: "先标注风险提示，争议网站依法认定", delay: "暂缓处置等待备案核实", returnInfo: "网站关停、网民损失和备案整改", quantity: "涉及一批网站备案核查" },
        { key: "minor-online", project: "cyber-platform", object: "未成年人网络保护与游戏防沉迷", actor: "未成年学生家长", opponent: "违规向未成年人推送内容的平台", resource: "未成年人网络保护检查", sticking: "平台收益与未成年人保护冲突", evaluation: "未成年人网络保护整改率", redline: "放任未成年人沉迷有害内容", robust: "核推送记录后督促平台整改，得罪平台企业", aggressive: "集中通报违规平台并限制未成年人业务", harmonious: "先关闭高风险推送，防沉迷系统同步完善", delay: "维持检查等待平台升级", returnInfo: "平台整改、家长反馈和未成年人使用变化", quantity: "涉及一批未成年人网络保护检查" },
        { key: "data-security", project: "cyber-data", object: "重要数据安全检查统筹", actor: "数据处理企业用户", opponent: "瞒报数据风险的企业", resource: "数据安全检查统筹力量", sticking: "数据利用与安全保护冲突", evaluation: "数据安全隐患整改率", redline: "瞒报数据安全事件", robust: "核数据资产后督促整改隐患，得罪瞒报企业", aggressive: "通报数据安全事件并暂停高风险处理", harmonious: "先隔离高风险系统，业务数据分级保护", delay: "暂缓检查等待企业自查", returnInfo: "隐患整改、系统恢复和用户反馈", quantity: "涉及一批数据安全检查" },
        { key: "personal-info", project: "cyber-data", object: "个人信息非法收集整治", actor: "个人信息被收集的群众", opponent: "非法收集个人信息的企业", resource: "个人信息保护整治协作", sticking: "经营便利与个人信息权益冲突", evaluation: "个人信息投诉办结率", redline: "泄露买卖个人信息", robust: "核收集清单后责令删除整改，得罪企业", aggressive: "集中查处非法收集并公开曝光企业", harmonious: "先停止超范围收集，已收集信息依法处置", delay: "继续核查等待企业说明", returnInfo: "信息删除、企业整改和群众反馈", quantity: "涉及一批个人信息保护投诉" },
        { key: "cyber-attack", project: "cyber-data", object: "网络安全事件协调报告", actor: "受攻击单位与用户", opponent: "瞒报攻击事件的运营单位", resource: "网络安全事件协调报告机制", sticking: "事件处置与信息公开冲突", evaluation: "网络安全事件报告及时率", redline: "瞒报迟报网络安全事件", robust: "协调处置并按规定报告事件，得罪运营单位", aggressive: "通报瞒报事件并启动责任调查", harmonious: "先隔离受攻击系统，用户影响同步告知", delay: "暂缓报告等待攻击溯源", returnInfo: "系统恢复、事件报告和用户反馈", quantity: "涉及一批网络安全事件协调" },
        { key: "digital-governance", project: "cyber-data", object: "信息化项目与政务数据共享", actor: "办事群众与基层单位", opponent: "重复建设信息化项目的承办单位", resource: "信息化统筹与数据共享接口", sticking: "部门系统便利与数据共享冲突", evaluation: "政务数据共享率", redline: "信息化重复建设数据孤岛", robust: "统筹数据接口并压减重复项目，得罪承办单位", aggressive: "停建重复信息化项目并通报单位", harmonious: "先共享高频办事数据，低频系统分期接入", delay: "维持系统等待上级平台", returnInfo: "数据共享、办事时限和基层反馈", quantity: "涉及一批信息化建设项目" }
      ]
    },
    edu: {
      id: "edu", name: "教育和体育",
      toolbox: {
        money: ["教育经费与学校建设资金", "教师待遇与培训经费", "体育赛事与青年活动资金"], people: ["学生与家长", "教师与教练员", "青年群体", "学校与体育社会组织"],
        quotas: ["学位与招生名额", "教师编制与职称名额", "体育赛事参赛名额", "青年活动项目名额"],
        permits: ["招生入学与学籍管理", "教师资格与民办教育监管", "校园安全与校外培训治理", "体育赛事审批与场馆开放"],
        evaluation: "学位供给率、招生公平投诉、校园安全事故、教师待遇保障、体育赛事安全和青年活动到达率",
        redlines: ["违规招生择校收费", "校园安全瞒报", "拖欠教师待遇", "体育赛事安全失控"],
        opponents: ["要求违规择校的关系家长", "违规办学的民办机构", "拖欠待遇的学校举办者", "违规办赛的赛事运营方"],
        crossLineRole: "核学位教师校园安全与体育青年承接",
        resources: ["学位招生名额", "教师编制职称", "教育经费拨付", "校园安全检查", "体育赛事场馆与青年活动名额"],
        chiefVerbs: ["定学位招生盘子", "审教师编制待遇", "督办校园安全", "管体育赛事青年活动", "协调乡镇学校", "请示上级教育体育局"],
        deputyVerbs: ["分管招生教师安全", "协调学校场馆", "督办校园隐患整改", "提体育青年活动方案", "请示局长"],
        innerVerbs: ["拟招生学位方案", "把关教师职称材料", "拟校园安全检查清单", "督查学校赛事", "请示"],
        staffVerbs: ["核学位学籍材料", "核对教师待遇台账", "记录校园安全检查", "拟稿汇报", "留痕", "请示主管"],
        returnVocabulary: { delivered: "学位已落实、隐患已整改或赛事活动已安全举办，学生家长教师确认结果",
          partial: "只完成招生检查程序，学位到校、待遇到账或隐患整改仍未闭环",
          bad: "家长集体投诉、校园安全风险或赛事事故舆情集中",
          resubmit: "学校补齐材料后，争议集中到学位资格、教师待遇和安全责任",
          deferred: "等待期间学位焦虑、校园隐患和青年活动不满扩大" }
      },
      projects: [
        { id: "edu-seats", name: "学位供给与招生公平", impact: 46, owner: "县教育和体育局", beneficiaries: "学生与家长",
          responsibility: 0.76, initial: {"progress": 11, "quality": 57, "support": 55, "legitimacy": 65, "demand": 72, "risk": 16},
          nodeActions: ["学位扩容与招生公开同步推进", "先保随迁子女与困难家庭学位", "集中整治违规招生择校收费", "维持现有招生学位节奏"] },
        { id: "edu-teachers", name: "教师队伍与校园安全", impact: 47, owner: "县教育和体育局", beneficiaries: "教师学生与家长",
          responsibility: 0.77, initial: {"progress": 10, "quality": 58, "support": 54, "legitimacy": 66, "demand": 70, "risk": 18},
          nodeActions: ["教师待遇与校园隐患整改同步压实", "先清拖欠待遇与高风险隐患", "集中整治校园安全瞒报与违规办学", "维持现有教师安全节奏"] },
        { id: "edu-sports-youth", name: "体育赛事场馆与青年发展", impact: 42, owner: "县教育和体育局", beneficiaries: "青少年与青年群体",
          responsibility: 0.72, initial: {"progress": 12, "quality": 56, "support": 57, "legitimacy": 64, "demand": 67, "risk": 14},
          nodeActions: ["体育赛事安全与青年活动同步提升", "先保学生体育与青年就业活动", "集中整治违规办赛与场馆闲置", "维持现有体育青年节奏"] }
      ],
      domains: [
        { key: "enrollment", project: "edu-seats", object: "义务教育招生划片与学位分配", actor: "等待入学的学生家长", opponent: "要求违规择校的关系家长", resource: "学位招生名额", sticking: "优质学位稀缺与招生公平冲突", evaluation: "学位供给率和招生投诉量", redline: "违规招生择校收费", robust: "公开划片规则并按序分配学位，得罪关系家长", aggressive: "集中查处违规招生并取消违规学位", harmonious: "先保障片区学生，空余学位公开摇号", delay: "暂缓招生等待学位扩容", returnInfo: "学位落实、招生投诉和家长反馈", quantity: "涉及一批义务教育招生学位" },
        { key: "migrant-children", project: "edu-seats", object: "随迁子女入学与学籍管理", actor: "随迁子女家庭", opponent: "拒收随迁子女的学校", resource: "随迁子女学位与学籍接口", sticking: "学位容量与教育公平冲突", evaluation: "随迁子女入学率", redline: "变相拒收随迁子女", robust: "统筹学位保障随迁子女入学，得罪拒收学校", aggressive: "通报拒收学校并限期接收学生", harmonious: "先安排中心学校学位，偏远学校同步扩容", delay: "暂缓安排等待材料核实", returnInfo: "学生入学、学籍办理和家长反馈", quantity: "涉及一批随迁子女入学" },
        { key: "kindergarten", project: "edu-seats", object: "学前教育学位与民办园收费", actor: "幼儿家长", opponent: "违规收费的民办幼儿园", resource: "学前学位与收费监管", sticking: "学位供给与收费规范冲突", evaluation: "普惠性幼儿园覆盖率", redline: "民办园违规收费退费难", robust: "核收费清单后责令退费规范办园，得罪民办园", aggressive: "停办整改违规幼儿园并通报", harmonious: "先保障幼儿入园，收费争议同步退费", delay: "维持收费等待成本核查", returnInfo: "退费到账、幼儿入园和家长反馈", quantity: "涉及一批学前教育学位收费" },
        { key: "private-education", project: "edu-seats", object: "民办义务教育与校外培训治理", actor: "学生家长", opponent: "违规办学的民办机构", resource: "民办教育监管与培训治理", sticking: "家长补课需求与规范办学冲突", evaluation: "违规办学查处率", redline: "无证办学学科培训变相开展", robust: "核办学资质后依法查处违规机构，得罪民办机构", aggressive: "集中关停无证培训并退还学费", harmonious: "先疏导学生到合规机构，违规机构限期整改", delay: "继续摸排等待证据齐全", returnInfo: "机构关停、学费退还和家长反馈", quantity: "涉及一批民办教育机构" },
        { key: "teacher-pay", project: "edu-teachers", object: "教师待遇拖欠与编制职称", actor: "一线教师家庭", opponent: "拖欠待遇的学校举办者", resource: "教师待遇经费与编制职称名额", sticking: "财政压力与教师待遇保障冲突", evaluation: "教师待遇按时发放率", redline: "拖欠教师工资绩效", robust: "核待遇台账后限期补发并公开排序职称，得罪举办者", aggressive: "通报拖欠待遇并扣减学校经费", harmonious: "先补发工资绩效，职称争议依法复核", delay: "暂缓补发等待财政拨款", returnInfo: "待遇到账、职称评聘和教师反馈", quantity: "涉及一批教师待遇职称" },
        { key: "campus-safety", project: "edu-teachers", object: "校园安全隐患与学生欺凌", actor: "学生与家长", opponent: "瞒报隐患的学校负责人", resource: "校园安全检查与处置力量", sticking: "学校声誉与学生安全冲突", evaluation: "校园安全隐患整改率", redline: "校园安全瞒报迟报", robust: "立即核查处置并公开整改结果，得罪学校负责人", aggressive: "集中通报瞒报学校并追责负责人", harmonious: "先保护受害学生，欺凌调查同步推进", delay: "暂缓处置等待学校自查", returnInfo: "隐患整改、学生保护和家长反馈", quantity: "涉及一批校园安全隐患" },
        { key: "school-food", project: "edu-teachers", object: "校园食品安全与校车管理", actor: "学生家长", opponent: "违规供餐的承包企业", resource: "校园食品校车监管", sticking: "供餐成本与学生健康冲突", evaluation: "校园食品安全抽检合格率", redline: "校园食品安全瞒报", robust: "核供餐记录后停用问题食材并退费，得罪承包企业", aggressive: "集中查处违规供餐并取消承包资格", harmonious: "先更换安全供餐，校车隐患同步整改", delay: "继续抽检等待结果确认", returnInfo: "食材更换、退费到账和家长反馈", quantity: "涉及一批校园食品校车检查" },
        { key: "vocational", project: "edu-teachers", object: "职业教育与学生实习管理", actor: "职业学校学生家庭", opponent: "违规安排实习的企业学校", resource: "职业教育监管与实习备案", sticking: "就业需求与实习权益冲突", evaluation: "学生实习合规率", redline: "强制实习克扣实习报酬", robust: "核实习协议后保障学生权益，得罪企业学校", aggressive: "通报违规实习并追回克扣报酬", harmonious: "先调整实习岗位，报酬争议同步处理", delay: "暂缓处理等待企业说明", returnInfo: "实习调整、报酬到账和学生反馈", quantity: "涉及一批职业教育实习" },
        { key: "sports-event", project: "edu-sports-youth", object: "体育赛事审批与安全保障", actor: "参赛运动员与观众", opponent: "违规办赛的赛事运营方", resource: "体育赛事审批与安保医疗力量", sticking: "赛事热度与安全保障冲突", evaluation: "体育赛事安全事故起数", redline: "违规办赛安全失控", robust: "核安保医疗方案后依法审批赛事，得罪运营方", aggressive: "叫停违规赛事并通报运营方", harmonious: "先办低风险项目，高风险项目补齐保障", delay: "暂缓审批等待方案完善", returnInfo: "赛事举办、安全保障和观众反馈", quantity: "涉及一批体育赛事活动" },
        { key: "stadium", project: "edu-sports-youth", object: "体育场馆开放与设施维护", actor: "健身群众与青少年", opponent: "闲置场馆的管理单位", resource: "体育场馆开放时段与维护资金", sticking: "场馆运营收益与公益开放冲突", evaluation: "体育场馆公益开放率", redline: "体育场馆闲置挪用", robust: "核开放台账后限时公益开放并维修设施，得罪管理单位", aggressive: "通报场馆闲置并扣减运营补贴", harmonious: "先开放青少年高峰时段，商业活动错峰安排", delay: "维持开放等待维修资金", returnInfo: "场馆开放、设施维修和群众反馈", quantity: "涉及全县体育场馆开放" },
        { key: "youth-employment", project: "edu-sports-youth", object: "青年就业创业活动与见习名额", actor: "待就业青年", opponent: "套取活动资金的社会组织", resource: "青年活动项目与见习名额", sticking: "活动场面与就业实效冲突", evaluation: "青年活动就业转化率", redline: "青年活动资金套取虚报", robust: "按就业转化分配青年项目名额，得罪社会组织", aggressive: "追回套取资金并取消项目资格", harmonious: "先保见习岗位对接，创业培训同步跟进", delay: "维持活动等待项目评估", returnInfo: "青年就业、见习到岗和活动反馈", quantity: "涉及一批青年就业创业项目" },
        { key: "youth-mental", project: "edu-sports-youth", object: "青少年心理健康与体育锻炼", actor: "青少年学生家长", opponent: "忽视心理风险的学校", resource: "心理健康服务与体育课程力量", sticking: "学业压力与身心健康冲突", evaluation: "青少年心理筛查干预率", redline: "学生心理危机瞒报", robust: "筛查干预心理风险并保障体育课时，得罪学校", aggressive: "通报挤占体育课与瞒报心理危机学校", harmonious: "先干预高风险学生，体育活动同步恢复", delay: "维持筛查等待专业人员", returnInfo: "心理干预、体育课时和家长反馈", quantity: "涉及一批青少年心理健康服务" }
      ]
    },
    audit: {
      id: "audit", name: "审计",
      toolbox: {
        money: ["预算执行与专项资金审计", "政府投资项目审计", "审计整改追回资金"], people: ["被审计单位负责人", "预算单位财务人员", "项目参建单位", "审计整改责任人"],
        quotas: ["年度审计项目计划", "经济责任审计对象", "问题线索移送批次", "整改销号名额"],
        permits: ["审计取证与报告审定", "经济责任定性评价", "问题线索移送", "整改督查与结果运用"],
        evaluation: "审计发现问题金额、线索移送质量、整改销号率和审计报告采用率",
        redlines: ["压案不报", "以审谋私泄露审计秘密", "审计证据造假", "代替被审计单位整改"],
        opponents: ["要求压下问题的被审计单位", "拖延整改的责任单位", "说情打招呼的关系人", "虚报整改的项目单位"],
        crossLineRole: "审预算执行、资金绩效与整改证据",
        resources: ["审计取证与报告审定", "经济责任评价", "问题线索移送", "整改销号督查", "审计成果运用"],
        chiefVerbs: ["定审计计划", "审定审计报告", "决定线索移送", "督办整改销号", "协调纪检财政部门", "请示上级审计机关"],
        deputyVerbs: ["分管审计项目", "协调被审计单位", "督办整改移送", "提定性处理方案", "请示局长"],
        innerVerbs: ["拟审计实施方案", "把关审计证据底稿", "拟整改督查清单", "督查被审计单位", "请示"],
        staffVerbs: ["核审计证据底稿", "核对资金凭证", "记录审计谈话", "拟稿汇报", "留痕保密", "请示主管"],
        returnVocabulary: { delivered: "审计问题已定性、线索已移送或整改已销号，被审计单位确认结果",
          partial: "只完成审计报告程序，资金追回、线索处置或整改销号仍未闭环",
          bad: "压案不报质疑、整改虚报或审计秘密泄露集中出现",
          resubmit: "被审计单位补齐材料后，争议集中到责任定性、证据效力和整改标准",
          deferred: "等待期间资金继续流失、线索证据灭失和整改问题扩大" }
      },
      projects: [
        { id: "audit-budget", name: "预算执行与政府投资审计", impact: 44, owner: "县审计局", beneficiaries: "纳税人与预算服务对象",
          responsibility: 0.74, initial: {"progress": 11, "quality": 58, "support": 53, "legitimacy": 67, "demand": 68, "risk": 17},
          nodeActions: ["预算执行与投资项目审计同步压实", "先审专项资金与超概算项目", "集中查处截留挪用与虚报投资", "维持现有预算投资审计节奏"] },
        { id: "audit-responsibility", name: "经济责任审计与线索移送", impact: 45, owner: "县审计局", beneficiaries: "干部群众与被审计单位",
          responsibility: 0.75, initial: {"progress": 10, "quality": 57, "support": 52, "legitimacy": 68, "demand": 67, "risk": 19},
          nodeActions: ["经济责任定性与线索移送同步规范", "先审重大决策与大额资金责任", "集中整治压案不报与说情干预", "维持现有经济责任审计节奏"] },
        { id: "audit-rectification", name: "审计整改闭环与成果运用", impact: 42, owner: "县审计局", beneficiaries: "被审计单位与服务群众",
          responsibility: 0.72, initial: {"progress": 12, "quality": 56, "support": 55, "legitimacy": 66, "demand": 65, "risk": 16},
          nodeActions: ["整改销号与成果运用同步提升", "先清逾期整改与虚报销号", "集中通报整改不力责任单位", "维持现有审计整改节奏"] }
      ],
      domains: [
        { key: "budget-execution", project: "audit-budget", object: "预算执行进度与结转结余审计", actor: "预算服务对象", opponent: "虚报执行进度的预算单位", resource: "预算执行审计取证权", sticking: "支出进度与实际绩效冲突", evaluation: "预算执行审计问题整改率", redline: "突击花钱虚报预算执行", robust: "核支出凭证后如实报告执行绩效，得罪预算单位", aggressive: "通报突击花钱并建议收回结余资金", harmonious: "先核大额支出，小额结转同步清理", delay: "暂缓报告等待单位自查", returnInfo: "支出绩效、结余收回和预算单位反馈", quantity: "涉及一批预算执行审计" },
        { key: "special-funds", project: "audit-budget", object: "专项资金截留挪用审计", actor: "专项资金受益群众", opponent: "截留挪用资金的承办单位", resource: "专项资金审计与追回建议", sticking: "资金拨付与受益到达冲突", evaluation: "专项资金问题金额追回率", redline: "专项资金截留挪用压案不报", robust: "追踪资金流向并报告截留挪用，得罪承办单位", aggressive: "集中移送截留挪用线索并追回资金", harmonious: "先保障受益群众资金，责任问题同步移送", delay: "继续取证等待资金流向完整", returnInfo: "资金追回、受益到账和线索处置", quantity: "涉及一批专项资金审计" },
        { key: "investment-overrun", project: "audit-budget", object: "政府投资项目超概算审计", actor: "项目受益群众", opponent: "虚报工程量的施工单位", resource: "政府投资审计与造价核查", sticking: "工程进度与投资真实性冲突", evaluation: "政府投资核减率", redline: "虚报工程量套取财政资金", robust: "核工程量造价后核减虚报投资，得罪施工单位", aggressive: "通报虚报投资并移送套资线索", harmonious: "先保障项目完工，造价争议同步核查", delay: "暂缓核减等待竣工决算", returnInfo: "投资核减、项目完工和施工单位反馈", quantity: "涉及一批政府投资项目" },
        { key: "procurement-assets", project: "audit-budget", object: "政府采购与国有资产处置审计", actor: "公平竞争供应商", opponent: "围标串标的采购单位", resource: "采购资产审计取证权", sticking: "采购效率与公平竞争冲突", evaluation: "采购资产审计问题整改率", redline: "围标串标低价处置国有资产", robust: "核采购资产证据后报告违规问题，得罪采购单位", aggressive: "移送围标串标线索并追回资产损失", harmonious: "先保障采购供应，违规问题同步处理", delay: "继续取证等待供应商举报", returnInfo: "资产追回、采购整改和供应商反馈", quantity: "涉及一批采购资产审计" },
        { key: "responsibility-qualify", project: "audit-responsibility", object: "经济责任审计责任定性", actor: "干部群众", opponent: "要求淡化责任的被审计领导", resource: "经济责任审计评价权", sticking: "集体决策与个人责任冲突", evaluation: "经济责任审计定性准确率", redline: "经济责任定性避重就轻", robust: "按决策证据区分直接主管领导责任，得罪被审计领导", aggressive: "如实报告重大责任问题并建议问责", harmonious: "先认定事实责任，处理建议依法提出", delay: "暂缓定性等待补充证据", returnInfo: "责任认定、问责处理和干部反馈", quantity: "涉及一批经济责任审计" },
        { key: "major-decision", project: "audit-responsibility", object: "重大经济决策程序审计", actor: "受决策影响的群众企业", opponent: "违规决策的责任单位", resource: "重大决策审计取证权", sticking: "决策效率与程序合规冲突", evaluation: "重大决策审计问题整改率", redline: "重大决策未批先建造成损失", robust: "核决策程序后报告违规损失，得罪责任单位", aggressive: "移送违规决策线索并建议追责", harmonious: "先止损保项目，决策责任同步认定", delay: "暂缓报告等待项目结果", returnInfo: "损失止损、责任追究和群众反馈", quantity: "涉及一批重大经济决策" },
        { key: "clue-transfer", project: "audit-responsibility", object: "审计问题线索移送", actor: "举报群众", opponent: "说情压案的关系人", resource: "问题线索移送权", sticking: "线索保密与及时移送冲突", evaluation: "审计线索移送及时率", redline: "压案不报线索私下处置", robust: "核线索证据后依法移送纪检监察，得罪关系人", aggressive: "集中移送压案线索并报告说情干预", harmonious: "先移送证据确凿线索，争议线索补充取证", delay: "暂缓移送等待证据完整", returnInfo: "线索受理、调查处置和举报反馈", quantity: "涉及一批审计问题线索" },
        { key: "evidence-dispute", project: "audit-responsibility", object: "审计取证与被审计单位异议", actor: "被审计单位职工", opponent: "拒不提供资料的被审计单位", resource: "审计取证与异议复核", sticking: "审计独立与单位申辩冲突", evaluation: "审计异议复核准确率", redline: "审计证据造假选择性取证", robust: "依法取证并复核异议后审定报告，得罪被审计单位", aggressive: "通报拒不配合审计并依法处理", harmonious: "先固定关键证据，异议事项逐项复核", delay: "暂缓报告等待单位补资料", returnInfo: "证据补齐、异议复核和报告审定", quantity: "涉及一批审计取证异议" },
        { key: "rectification-close", project: "audit-rectification", object: "审计整改销号与回头看", actor: "审计问题受影响群众", opponent: "虚报整改销号的责任单位", resource: "整改督查销号权", sticking: "整改台账与实际效果冲突", evaluation: "审计整改销号真实率", redline: "虚报整改纸面销号", robust: "现场核验整改效果后销号，得罪责任单位", aggressive: "通报虚报整改并重新挂牌督办", harmonious: "先整改群众急难问题，制度问题分期销号", delay: "维持销号等待回头看", returnInfo: "整改效果、资金追回和群众反馈", quantity: "涉及一批审计整改问题" },
        { key: "result-use", project: "audit-rectification", object: "审计报告公开与成果运用", actor: "关注审计结果的群众", opponent: "要求不公开报告的被审计单位", resource: "审计结果公开与运用建议", sticking: "单位声誉与审计公开冲突", evaluation: "审计成果运用率", redline: "审计报告压案不公开", robust: "依法公开审计结果并跟踪运用，得罪被审计单位", aggressive: "集中通报典型审计问题责任单位", harmonious: "先公开整改结果，敏感线索依法保密", delay: "暂缓公开等待整改完成", returnInfo: "报告公开、制度完善和群众反馈", quantity: "涉及一批审计报告成果" },
        { key: "rectification-accountability", project: "audit-rectification", object: "审计整改不力问责建议", actor: "审计问题受影响群众", opponent: "逾期不整改的责任领导", resource: "整改问责建议权", sticking: "整改难度与责任追究冲突", evaluation: "逾期整改问题清零率", redline: "审计整改逾期无人问责", robust: "核逾期原因后提出问责建议，得罪责任领导", aggressive: "集中移送整改不力线索并通报", harmonious: "先限期整改，问责建议同步提出", delay: "继续督办等待单位整改", returnInfo: "整改完成、问责处理和群众反馈", quantity: "涉及一批逾期整改问题" },
        { key: "audit-plan", project: "audit-rectification", object: "年度审计计划与力量统筹", actor: "等待审计监督的群众", opponent: "要求取消审计项目的单位", resource: "审计项目计划统筹权", sticking: "审计力量与监督覆盖冲突", evaluation: "重点领域审计覆盖率", redline: "人情审计选择性监督", robust: "按风险排序审计项目并公开计划，得罪相关单位", aggressive: "集中审计高风险资金项目领域", harmonious: "先审民生资金，低风险项目轮审覆盖", delay: "维持计划等待力量调配", returnInfo: "审计覆盖、问题发现和单位反馈", quantity: "涉及年度审计项目计划" }
      ]
    },
    water: {
      id: "water", name: "水利",
      toolbox: {
        money: ["防洪工程与维修养护资金", "农村供水灌溉资金", "河湖治理与采砂监管经费"], people: ["沿河居民", "灌区农户", "城乡用水群众", "采砂经营者"],
        quotas: ["水库泄洪调度权限", "灌溉供水水量指标", "河道采砂许可量", "防汛抢险物资队伍"],
        permits: ["取水许可与水量调度", "河道采砂许可执法", "河湖岸线占用审批", "水利工程建设监管"],
        evaluation: "防洪安全、供水保障率、灌溉水利用率、河湖采砂秩序和险情报告及时率",
        redlines: ["瞒报险情", "违规采砂", "水库违规超汛限运行", "农村饮水安全造假"],
        opponents: ["违规采砂经营者", "占用河湖岸线的建设单位", "争抢灌溉水量的用水户", "瞒报隐患的工程管理单位"],
        crossLineRole: "核防洪供水灌溉与河湖采砂承接",
        resources: ["水库调度与防汛抢险", "供水灌溉水量分配", "河道采砂许可执法", "河湖岸线监管", "水利工程维修养护"],
        chiefVerbs: ["定防汛调度方案", "分供水灌溉水量", "管河湖采砂执法", "督办工程隐患整改", "协调乡镇用水户", "请示上级水利部门"],
        deputyVerbs: ["分管防汛供水河湖", "协调乡镇灌区", "督办险情隐患整改", "提水量调度方案", "请示局长"],
        innerVerbs: ["拟水量调度方案", "把关采砂许可材料", "拟防汛检查清单", "督查水库河道", "请示"],
        staffVerbs: ["巡查水库河道险情", "核对水量采砂台账", "记录防汛调度过程", "拟稿汇报", "留痕", "请示主管"],
        returnVocabulary: { delivered: "险情已处置、供水灌溉已保障或违规采砂已查处，沿河用水群众确认结果",
          partial: "只完成调度检查程序，险情排除、供水到户或河道恢复仍未闭环",
          bad: "瞒报险情、违规采砂反弹或供水灌溉纠纷集中",
          resubmit: "乡镇单位补齐材料后，争议集中到水量分配、采砂许可和工程责任",
          deferred: "等待期间汛情发展、供水短缺和河道破坏扩大" }
      },
      projects: [
        { id: "water-flood", name: "防洪减灾与水旱灾害防御", impact: 46, owner: "县水利局", beneficiaries: "沿河居民与低洼地区群众",
          responsibility: 0.76, initial: {"progress": 11, "quality": 57, "support": 56, "legitimacy": 66, "demand": 71, "risk": 20},
          nodeActions: ["水库调度与堤防隐患整改同步压实", "先保重点水库与山洪危险区", "集中整治瞒报险情与超汛限运行", "维持现有防洪防御节奏"] },
        { id: "water-supply", name: "城乡供水与灌溉保障", impact: 45, owner: "县水利局", beneficiaries: "城乡用水群众与灌区农户",
          responsibility: 0.75, initial: {"progress": 12, "quality": 56, "support": 57, "legitimacy": 65, "demand": 70, "risk": 17},
          nodeActions: ["农村供水与灌溉水量调度同步提升", "先保饮水安全与粮食灌溉用水", "集中整治供水造假与争水纠纷", "维持现有供水灌溉节奏"] },
        { id: "water-river", name: "河湖岸线与采砂秩序治理", impact: 43, owner: "县水利局", beneficiaries: "沿河居民与用水群众",
          responsibility: 0.73, initial: {"progress": 10, "quality": 55, "support": 54, "legitimacy": 64, "demand": 68, "risk": 19},
          nodeActions: ["河湖岸线清理与采砂执法同步推进", "先治违规采砂与行洪障碍", "集中查处非法采砂占用岸线", "维持现有河湖治理节奏"] }
      ],
      domains: [
        { key: "reservoir-release", project: "water-flood", object: "水库泄洪调度与下游预警", actor: "水库下游居民", opponent: "要求蓄水保供的用水单位", resource: "水库泄洪调度权", sticking: "防洪安全与蓄水供水冲突", evaluation: "水库调度指令执行率", redline: "水库违规超汛限运行", robust: "按汛限水位泄洪并提前预警下游，得罪用水单位", aggressive: "强制泄洪并通报违规蓄水单位", harmonious: "分级泄洪并保障下游转移时间", delay: "暂缓泄洪等待降雨预报", returnInfo: "水位变化、下游转移和供水影响", quantity: "涉及全县重点水库调度" },
        { key: "flash-flood", project: "water-flood", object: "山洪预警与群众转移", actor: "山洪危险区居民", opponent: "不愿转移的危险区住户", resource: "山洪预警转移组织", sticking: "预警准确与转移成本冲突", evaluation: "山洪预警转移及时率", redline: "山洪险情瞒报迟报", robust: "发布预警并组织危险区群众转移，得罪不愿转移住户", aggressive: "强制转移危险区群众并封控道路", harmonious: "先转移老人儿童，青壮年值守观察", delay: "继续监测等待雨情明确", returnInfo: "群众转移、雨情水情和安置反馈", quantity: "涉及一批山洪危险区" },
        { key: "levee-danger", project: "water-flood", object: "堤防险情抢护与隐患整改", actor: "堤防保护区居民", opponent: "瞒报隐患的工程管理单位", resource: "防汛抢险物资队伍", sticking: "工程形象与堤防安全冲突", evaluation: "堤防隐患整改率", redline: "瞒报堤防险情隐患", robust: "立即抢护险情并报告隐患，得罪管理单位", aggressive: "集中通报瞒报险情并追责单位", harmonious: "先抢护高风险堤段，低风险隐患同步整改", delay: "继续巡查等待汛期结束", returnInfo: "险情排除、堤防加固和居民反馈", quantity: "涉及一批堤防险情隐患" },
        { key: "flood-supplies", project: "water-flood", object: "防汛物资队伍储备调用", actor: "受洪水威胁群众", opponent: "虚报物资储备的乡镇单位", resource: "防汛物资队伍调拨", sticking: "物资储备与抢险需求冲突", evaluation: "防汛物资到位率", redline: "防汛物资虚报挪用", robust: "核物资台账后调拨抢险物资，得罪乡镇单位", aggressive: "通报虚报储备并追回挪用物资", harmonious: "先调拨急需物资，储备缺口同步补齐", delay: "维持储备等待险情发生", returnInfo: "物资到位、队伍集结和抢险反馈", quantity: "涉及全县防汛物资队伍" },
        { key: "rural-drinking", project: "water-supply", object: "农村饮水安全与供水水质", actor: "农村用水群众", opponent: "供水水质造假的运营单位", resource: "农村供水监管与维修资金", sticking: "供水成本与饮水安全冲突", evaluation: "农村饮水安全达标率", redline: "农村饮水安全数据造假", robust: "核水质后限期整改供水设施，得罪运营单位", aggressive: "通报水质造假并暂停运营资格", harmonious: "先送应急饮用水，设施整改同步推进", delay: "继续检测等待水质复核", returnInfo: "水质达标、供水恢复和群众反馈", quantity: "涉及一批农村供水工程" },
        { key: "irrigation-allocation", project: "water-supply", object: "灌溉水量分配与争水调解", actor: "灌区种粮农户", opponent: "争抢水量的上游用水户", resource: "灌溉水量调度指标", sticking: "上游用水与下游灌溉冲突", evaluation: "灌溉用水保障率", redline: "灌溉水量分配暗箱操作", robust: "公开轮灌计划并保障下游用水，得罪上游用水户", aggressive: "强制限水并处罚违规取水户", harmonious: "错峰轮灌并协商补偿下游农户", delay: "维持现状等待降雨补水", returnInfo: "轮灌执行、作物长势和农户反馈", quantity: "涉及全县主要灌区用水" },
        { key: "water-source", project: "water-supply", object: "饮用水水源地保护与取水许可", actor: "城乡用水群众", opponent: "违规取水排污的企业", resource: "取水许可与水源监管", sticking: "企业生产与水源安全冲突", evaluation: "水源地水质达标率", redline: "水源地违规取水排污", robust: "核取水许可后查处违规企业，得罪企业", aggressive: "吊销违规取水许可并通报企业", harmonious: "先保障饮水取水，企业限期整改", delay: "继续监测等待水质变化", returnInfo: "水质改善、企业整改和群众反馈", quantity: "涉及一批饮用水水源地" },
        { key: "project-maintenance", project: "water-supply", object: "水利工程维修养护与水费征收", actor: "灌区用水农户", opponent: "拖欠水费的用水大户", resource: "工程维修资金与水费征收", sticking: "工程养护与用水成本冲突", evaluation: "水利工程完好率", redline: "维修资金挪用工程带病运行", robust: "核工程隐患后维修并依法征收水费，得罪用水大户", aggressive: "通报拖欠水费并限制违规用水", harmonious: "先维修骨干工程，水费分期缴纳", delay: "暂缓维修等待资金到位", returnInfo: "工程恢复、水费收缴和农户反馈", quantity: "涉及一批水利维修工程" },
        { key: "sand-mining", project: "water-river", object: "河道采砂许可与非法采砂执法", actor: "沿河居民", opponent: "非法采砂经营者", resource: "采砂许可与执法力量", sticking: "砂石供应与河道安全冲突", evaluation: "非法采砂查处率", redline: "违规采砂破坏河道堤防", robust: "依法查处非法采砂并恢复河道，得罪采砂经营者", aggressive: "集中打击非法采砂并扣押设备", harmonious: "先停采危险河段，合法采砂规范管理", delay: "继续巡查等待证据齐全", returnInfo: "采砂停采、河道恢复和居民反馈", quantity: "涉及一批河道采砂点" },
        { key: "shoreline-occupation", project: "water-river", object: "河湖岸线占用与行洪障碍清理", actor: "沿河居民", opponent: "占用岸线的建设单位", resource: "河湖岸线监管执法", sticking: "建设收益与行洪安全冲突", evaluation: "河湖岸线占用清理率", redline: "占用河湖岸线阻碍行洪", robust: "依法清理岸线占用并恢复行洪，得罪建设单位", aggressive: "强制拆除行洪障碍并通报单位", harmonious: "先清理高风险障碍，低风险占用限期整改", delay: "暂缓清理等待建设单位自查", returnInfo: "障碍清理、行洪恢复和居民反馈", quantity: "涉及一批河湖岸线占用" },
        { key: "ecological-flow", project: "water-river", object: "小水电生态流量与河道断流", actor: "下游用水群众", opponent: "截流发电的小水电站", resource: "生态流量调度监管", sticking: "发电收益与河道生态冲突", evaluation: "生态流量达标率", redline: "小水电截流造成河道断流", robust: "核生态流量后限期泄放，得罪小水电站", aggressive: "通报截流断流并限制发电", harmonious: "错峰发电保障生态流量与灌溉", delay: "继续监测等待来水增加", returnInfo: "河道流量、发电影响和群众反馈", quantity: "涉及一批小水电站" },
        { key: "soil-conservation", project: "water-river", object: "水土保持与生产建设项目监管", actor: "项目周边居民", opponent: "未落实水保措施的建设单位", resource: "水土保持监管执法", sticking: "建设进度与水土保持冲突", evaluation: "水土保持措施落实率", redline: "未批先建水土流失失控", robust: "核水保方案后责令整改，得罪建设单位", aggressive: "停工整改水保违规项目并通报", harmonious: "先治理高风险边坡，低风险措施同步补齐", delay: "暂缓处理等待项目完工", returnInfo: "边坡治理、水土流失和居民反馈", quantity: "涉及一批生产建设项目" }
      ]
    },
    united: {
      id: "united", name: "统一战线工作部",
      toolbox: {
        money: ["民族宗教与代表人士工作经费", "民营经济联谊服务资金", "少数民族发展项目资金"], people: ["社会各界代表人士", "民营企业家", "民族宗教界人士", "新的社会阶层人士"],
        quotas: ["社会各界人士政治安排推荐名额", "代表人士培训名额", "联谊组织活动名额", "民族发展项目名额"],
        permits: ["社会各界人士推荐协商", "民族宗教事务协调", "商会联谊组织指导", "新的社会阶层联络服务"],
        evaluation: "社会各界人士安排协商质量、民营企业诉求办结率、民族宗教和谐稳定和联谊组织覆盖率",
        redlines: ["违规安排人事", "以统战名义谋取私利", "干预宗教内部事务", "承诺组织人事结果"],
        opponents: ["要求违规安排的关系人", "借统战谋利的企业组织", "制造民族宗教矛盾的人员", "拒不协商的安排对象"],
        crossLineRole: "核社会各界人士协商、民族宗教与民营经济联谊承接",
        resources: ["社会各界人士推荐协商", "民族宗教协调服务", "民营经济联谊服务", "新的社会阶层联络", "代表人士培训培养"],
        chiefVerbs: ["定统战协商方案", "推荐社会各界代表人士", "协调民族宗教事务", "服务民营经济联谊", "协调组织宣传部门", "请示上级统战部"],
        deputyVerbs: ["分管代表人士民族宗教", "协调协商团体商会组织", "督办企业诉求办理", "提政治安排建议", "请示部长"],
        innerVerbs: ["拟代表人士名单方案", "把关协商安排材料", "拟民族宗教协调清单", "督查基层统战工作", "请示"],
        staffVerbs: ["核代表人士材料", "记录协商联谊过程", "核对民族宗教台账", "拟稿汇报", "留痕保密", "请示主管"],
        returnVocabulary: { delivered: "协商安排已落实、企业诉求已办结或民族宗教矛盾已化解，统战对象确认结果",
          partial: "只完成座谈协商程序，安排落实、诉求解决或矛盾化解仍未闭环",
          bad: "违规安排质疑、民族宗教矛盾或企业诉求积压集中",
          resubmit: "基层组织补齐材料后，争议集中到人选条件、协商程序和服务边界",
          deferred: "等待期间代表人士不满、企业诉求和民族宗教风险扩大" }
      },
      projects: [
        { id: "united-representation", name: "社会各界代表人士培养与政治安排", impact: 32, owner: "县委统战部", beneficiaries: "社会各界代表人士与各界群众",
          responsibility: 0.6, initial: {"progress": 3, "quality": 54, "support": 53, "legitimacy": 63, "demand": 62, "risk": 17},
          nodeActions: ["代表人士培养与协商安排同步规范", "先完善各界代表干部梯队储备", "集中整治违规安排人事", "维持现有代表人士工作节奏"] },
        { id: "united-economy", name: "民营经济与新的社会阶层联谊服务", impact: 33, owner: "县委统战部", beneficiaries: "民营企业家与新的社会阶层人士",
          responsibility: 0.59, initial: {"progress": 4, "quality": 53, "support": 55, "legitimacy": 62, "demand": 65, "risk": 16},
          nodeActions: ["企业诉求办理与联谊组织建设同步提升", "先解决民营企业急难诉求", "集中整治借统战谋利行为", "维持现有经济统战节奏"] },
        { id: "united-ethnic", name: "民族宗教和谐与基层治理", impact: 34, owner: "县委统战部", beneficiaries: "各族群众与宗教界人士",
          responsibility: 0.62, initial: {"progress": 2, "quality": 54, "support": 54, "legitimacy": 64, "demand": 64, "risk": 19},
          nodeActions: ["民族团结创建与宗教事务服务同步推进", "先化解民族宗教矛盾风险", "集中整治非法宗教活动", "维持现有民族宗教工作节奏"] }
      ],
      domains: [
        { key: "political-arrangement", project: "united-representation", object: "社会各界人士政治安排推荐协商", actor: "社会各界代表人士", opponent: "要求违规安排的关系人", resource: "政治安排推荐协商名额", sticking: "人选条件与关系请托冲突", evaluation: "政治安排协商规范率", redline: "违规安排人事承诺结果", robust: "按条件协商推荐社会各界人士，得罪关系人", aggressive: "通报违规请托并取消不合规推荐", harmonious: "先协商成熟人选，争议人选补充考察", delay: "暂缓推荐等待组织部门意见", returnInfo: "协商结果、人选反馈和组织部门意见", quantity: "涉及一批社会各界人士安排" },
        { key: "democratic-parties", project: "united-representation", object: "各界协商团体基层组织服务保障", actor: "各界协商团体成员", opponent: "占用团体活动资源的单位", resource: "团体组织服务保障经费", sticking: "团体活动与资源保障冲突", evaluation: "各界协商团体组织活动覆盖率", redline: "干预各界协商团体内部事务", robust: "保障团体组织活动并尊重内部事务，得罪占用单位", aggressive: "通报占用团体资源并限期退还", harmonious: "先保障基本活动，场地经费同步协调", delay: "维持保障等待经费安排", returnInfo: "组织活动、成员反馈和资源保障", quantity: "涉及全县各界协商团体基层组织" },
        { key: "nonparty", project: "united-representation", object: "无团体人士联谊与建言献策", actor: "无团体代表人士", opponent: "忽视建言的业务部门", resource: "联谊建言协商平台", sticking: "建言质量与部门采纳冲突", evaluation: "无团体人士建言采纳率", redline: "联谊活动形式主义走过场", robust: "组织协商建言并跟踪部门采纳，得罪业务部门", aggressive: "通报建言办理不力部门", harmonious: "先采纳成熟建议，争议建议专题协商", delay: "暂缓协商等待课题成熟", returnInfo: "建言采纳、部门办理和人士反馈", quantity: "涉及一批无团体人士建言" },
        { key: "cadre-training", project: "united-representation", object: "各界代表干部培训与梯队储备", actor: "各界代表干部", opponent: "争抢培训名额的关系单位", resource: "代表人士培训名额", sticking: "培训名额与梯队建设冲突", evaluation: "各界代表干部培训覆盖率", redline: "培训名额关系分配", robust: "按梯队需求分配培训名额，得罪关系单位", aggressive: "取消关系分配名额并通报单位", harmonious: "先培训后备梯队，骨干分期轮训", delay: "暂缓培训等待名额增加", returnInfo: "培训完成、梯队储备和干部反馈", quantity: "涉及一批各界代表干部培训" },
        { key: "private-enterprise", project: "united-economy", object: "民营企业座谈与诉求纾困", actor: "民营企业家", opponent: "推诿企业诉求的业务部门", resource: "企业诉求协调督办", sticking: "企业诉求与部门职责冲突", evaluation: "民营企业诉求办结率", redline: "以统战服务谋取企业利益", robust: "清单化督办企业诉求，得罪业务部门", aggressive: "通报诉求办理不力部门", harmonious: "先解决急难诉求，政策争议专题协商", delay: "继续座谈等待部门回复", returnInfo: "诉求办结、企业经营和部门反馈", quantity: "涉及一批民营企业诉求" },
        { key: "chamber", project: "united-economy", object: "商会组织建设与规范管理", actor: "商会会员企业", opponent: "借商会谋利的负责人", resource: "商会组织指导服务", sticking: "商会自治与规范管理冲突", evaluation: "商会组织规范化率", redline: "商会成为利益输送平台", robust: "指导商会规范换届财务管理，得罪负责人", aggressive: "通报商会违规并暂停活动资格", harmonious: "先整改财务问题，组织活动同步规范", delay: "维持现状等待商会自查", returnInfo: "商会整改、会员反馈和活动开展", quantity: "涉及全县商会组织" },
        { key: "new-social", project: "united-economy", object: "新的社会阶层人士联络服务", actor: "新的社会阶层人士", opponent: "忽视联络服务的基层单位", resource: "新的社会阶层联谊平台", sticking: "人士流动与组织覆盖冲突", evaluation: "新的社会阶层联络覆盖率", redline: "联络服务泄露个人信息", robust: "摸清底数并搭建联谊服务平台，得罪基层单位", aggressive: "通报联络服务空白基层单位", harmonious: "先联系骨干人士，普通成员分批覆盖", delay: "暂缓联络等待底数摸清", returnInfo: "联络覆盖、活动参与和人士反馈", quantity: "涉及一批新的社会阶层人士" },
        { key: "overseas", project: "united-economy", object: "侨务联谊与海外人才引进", actor: "海外侨胞与归侨侨眷", opponent: "借侨务谋利的中介组织", resource: "侨务联谊服务资源", sticking: "联谊服务与招商引资冲突", evaluation: "侨胞诉求办结率", redline: "借侨务联谊谋取私利", robust: "依法服务侨胞并规范人才引进，得罪中介组织", aggressive: "通报借侨谋利行为并取消合作", harmonious: "先解决侨胞急难诉求，人才项目依法对接", delay: "维持联谊等待项目成熟", returnInfo: "侨胞诉求、人才落地和中介整改", quantity: "涉及一批侨务联谊事项" },
        { key: "ethnic-unity", project: "united-ethnic", object: "民族团结创建与互嵌社区", actor: "各族社区居民", opponent: "制造民族隔阂的人员", resource: "民族团结创建经费", sticking: "创建活动与实际融合冲突", evaluation: "民族团结创建群众满意度", redline: "民族团结创建形式主义", robust: "以互嵌社区服务推进民族团结，得罪制造隔阂人员", aggressive: "依法处置煽动民族矛盾行为", harmonious: "先办民生互助活动，文化交流同步开展", delay: "维持创建等待活动安排", returnInfo: "社区融合、居民反馈和矛盾变化", quantity: "涉及一批民族团结社区" },
        { key: "religion-places", project: "united-ethnic", object: "宗教活动场所管理服务", actor: "宗教界人士与信教群众", opponent: "非法宗教活动组织者", resource: "宗教事务协调服务", sticking: "宗教活动与场所安全冲突", evaluation: "宗教活动场所规范化率", redline: "非法宗教活动失控", robust: "依法服务管理宗教场所并查处非法活动，得罪组织者", aggressive: "集中取缔非法宗教活动场所", harmonious: "先保障合法活动安全，违规问题依法整改", delay: "继续巡查等待证据齐全", returnInfo: "场所整改、活动秩序和信教群众反馈", quantity: "涉及一批宗教活动场所" },
        { key: "ethnic-religion-dispute", project: "united-ethnic", object: "民族宗教矛盾纠纷调解", actor: "矛盾涉及群众", opponent: "煽动矛盾纠纷的人员", resource: "民族宗教矛盾调解机制", sticking: "群众诉求与宗教民族因素冲突", evaluation: "民族宗教矛盾化解率", redline: "民族宗教矛盾瞒报激化", robust: "依法调解矛盾并处置煽动行为，得罪煽动人员", aggressive: "集中通报煽动矛盾行为并依法处理", harmonious: "先解决民生诉求，民族宗教因素同步疏导", delay: "暂缓调解等待情绪降温", returnInfo: "矛盾化解、群众反馈和风险变化", quantity: "涉及一批民族宗教矛盾" },
        { key: "minority-development", project: "united-ethnic", object: "少数民族发展资金项目", actor: "少数民族聚居村群众", opponent: "争抢发展资金的关系村", resource: "少数民族发展项目资金", sticking: "资金有限与发展需求冲突", evaluation: "少数民族发展项目绩效", redline: "民族发展资金关系分配", robust: "按发展需求公开分配项目资金，得罪关系村", aggressive: "取消关系分配项目并通报村组", harmonious: "先保基础设施项目，产业项目分期安排", delay: "暂缓分配等待项目申报", returnInfo: "项目开工、群众受益和资金使用", quantity: "涉及一批少数民族发展项目" }
      ]
    },
    policy: {
      id: "policy", name: "政策研究室",
      toolbox: {
        money: ["重大课题调研经费", "智库专家咨询费用", "改革试点评估资金"], people: ["基层调研对象", "智库专家学者", "改革试点单位", "政策涉及群众企业"],
        quotas: ["重大调研课题名额", "智库专家评审席位", "改革试点评估批次", "重要文稿起草任务"],
        permits: ["决策咨询建议", "改革方案论证评估", "重要文稿起草", "调研成果呈报"],
        evaluation: "调研报告采用率、改革方案论证质量、文稿差错率和政策跟踪评估准确率",
        redlines: ["数据造假", "迎合领导写结论", "泄露未公开决策", "越权发文代替决策"],
        opponents: ["要求迎合结论的业务部门", "提供虚假数据的调研单位", "争抢课题经费的智库机构", "要求提前泄露方案的关系人"],
        crossLineRole: "核调研数据、改革方案与决策咨询证据",
        resources: ["重大课题调研", "改革方案论证评估", "重要文稿起草", "智库专家评审", "政策跟踪问效"],
        chiefVerbs: ["定重大调研课题", "审定调研报告", "论证改革方案", "组织智库评审", "协调业务部门调研", "请示委员会领导"],
        deputyVerbs: ["分管调研文稿改革", "协调智库试点单位", "督办课题报告进度", "提改革方案建议", "请示主任"],
        innerVerbs: ["拟调研提纲方案", "把关数据文稿质量", "拟改革评估清单", "督查基层调研", "请示"],
        staffVerbs: ["核调研数据材料", "记录座谈访谈过程", "核对政策文件依据", "拟稿汇报", "留痕保密", "请示主管"],
        returnVocabulary: { delivered: "调研报告已呈报采用、改革方案已论证或文稿已审定，决策层确认结果",
          partial: "只完成调研起草程序，数据核实、方案论证或成果转化仍未闭环",
          bad: "数据造假质疑、迎合结论批评或未公开决策泄露集中",
          resubmit: "部门专家补齐材料后，争议集中到数据口径、改革风险和文稿表述",
          deferred: "等待期间决策窗口关闭、改革风险扩大和文稿时效丧失" }
      },
      projects: [
        { id: "policy-research", name: "重大课题调研与决策咨询", impact: 32, owner: "县委政策研究室", beneficiaries: "决策层与政策涉及群众",
          responsibility: 0.58, initial: {"progress": 5, "quality": 54, "support": 52, "legitimacy": 63, "demand": 63, "risk": 16},
          nodeActions: ["重大课题调研与数据核验同步压实", "先调研群众企业急难问题", "集中整治数据造假迎合结论", "维持现有课题调研节奏"] },
        { id: "policy-reform", name: "改革方案论证与试点评估", impact: 33, owner: "县委政策研究室", beneficiaries: "改革试点单位与群众企业",
          responsibility: 0.59, initial: {"progress": 4, "quality": 53, "support": 51, "legitimacy": 62, "demand": 64, "risk": 18},
          nodeActions: ["改革论证与试点评估同步推进", "先评估高风险改革方案", "集中纠治试点造假虚报成效", "维持现有改革论证节奏"] },
        { id: "policy-writing", name: "重要文稿与智库成果转化", impact: 31, owner: "县委政策研究室", beneficiaries: "决策层与智库专家",
          responsibility: 0.57, initial: {"progress": 5, "quality": 55, "support": 53, "legitimacy": 64, "demand": 62, "risk": 15},
          nodeActions: ["重要文稿质量与智库评审同步提升", "先保障重大会议文稿", "集中整治文稿抄袭数据失实", "维持现有文稿智库节奏"] }
      ],
      domains: [
        { key: "topic-selection", project: "policy-research", object: "重大调研课题选题立项", actor: "政策涉及群众企业", opponent: "争抢课题经费的业务部门", resource: "重大课题调研经费", sticking: "课题热度与决策需求冲突", evaluation: "重大课题决策采用率", redline: "课题立项关系分配经费", robust: "按决策需求公开选题立项，得罪业务部门", aggressive: "取消关系课题并通报部门", harmonious: "先立项急难课题，储备课题分期研究", delay: "暂缓立项等待领导点题", returnInfo: "课题进展、经费使用和决策采用", quantity: "涉及年度重大调研课题" },
        { key: "grassroots-sample", project: "policy-research", object: "基层调研样本与座谈访谈", actor: "基层群众企业", opponent: "安排假样本的基层单位", resource: "基层调研组织力量", sticking: "调研效率与样本真实冲突", evaluation: "基层调研样本真实率", redline: "调研走过场样本造假", robust: "随机抽样访谈基层群众企业，得罪基层单位", aggressive: "通报假样本并重新组织调研", harmonious: "先访谈重点对象，随机样本同步补充", delay: "维持座谈等待基层安排", returnInfo: "样本真实性、群众诉求和基层反馈", quantity: "涉及一批基层调研样本" },
        { key: "data-verification", project: "policy-research", object: "调研数据核验与口径统一", actor: "数据涉及群众企业", opponent: "提供虚假数据的业务部门", resource: "调研数据核验权", sticking: "数据好看与真实情况冲突", evaluation: "调研数据准确率", redline: "数据造假迎合领导结论", robust: "核原始数据后如实报告问题，得罪业务部门", aggressive: "通报数据造假并退回调研报告", harmonious: "先核关键数据，争议口径注明来源", delay: "暂缓报告等待部门补数据", returnInfo: "数据修正、报告采用和部门反馈", quantity: "涉及一批调研数据核验" },
        { key: "report-submission", project: "policy-research", object: "调研报告呈报与决策采用", actor: "政策涉及群众", opponent: "要求删改问题结论的部门", resource: "调研报告呈报渠道", sticking: "问题结论与部门形象冲突", evaluation: "调研报告批示采用率", redline: "迎合领导删改调研结论", robust: "如实呈报问题与对策建议，得罪相关部门", aggressive: "专题报告重大风险问题并建议督办", harmonious: "先呈报成熟建议，争议问题补充论证", delay: "暂缓呈报等待结论统一", returnInfo: "领导批示、部门整改和群众反馈", quantity: "涉及一批调研报告呈报" },
        { key: "reform-feasibility", project: "policy-reform", object: "改革方案可行性论证", actor: "改革涉及群众企业", opponent: "强推不成熟方案的业务部门", resource: "改革方案论证评估", sticking: "改革速度与风险防控冲突", evaluation: "改革方案论证通过率", redline: "改革方案未经论证强行实施", robust: "全面论证改革风险后提出建议，得罪业务部门", aggressive: "建议暂停高风险改革方案实施", harmonious: "先试点成熟改革，争议改革补充论证", delay: "暂缓论证等待方案完善", returnInfo: "论证结论、试点安排和群众反馈", quantity: "涉及一批改革方案论证" },
        { key: "pilot-evaluation", project: "policy-reform", object: "改革试点成效评估", actor: "试点地区群众企业", opponent: "虚报试点成效的试点单位", resource: "改革试点评估力量", sticking: "试点形象与实际成效冲突", evaluation: "改革试点评估准确率", redline: "试点成效造假虚报", robust: "第三方评估试点真实成效，得罪试点单位", aggressive: "通报试点造假并建议取消资格", harmonious: "先评估群众获得感，制度成效同步核查", delay: "暂缓评估等待试点期满", returnInfo: "试点成效、群众评价和推广建议", quantity: "涉及一批改革试点评估" },
        { key: "policy-tracking", project: "policy-reform", object: "政策跟踪问效与调整建议", actor: "政策受益群众企业", opponent: "忽视政策副作用的业务部门", resource: "政策跟踪评估机制", sticking: "政策初衷与执行效果冲突", evaluation: "政策跟踪评估覆盖率", redline: "政策失效瞒报不调整", robust: "跟踪政策效果并提出调整建议，得罪业务部门", aggressive: "专题报告政策失效风险并建议暂停", harmonious: "先调整急难条款，整体政策评估后修订", delay: "继续观察等待数据积累", returnInfo: "政策调整、群众受益和部门反馈", quantity: "涉及一批政策跟踪评估" },
        { key: "opinion-consultation", project: "policy-reform", object: "改革方案跨部门意见征求", actor: "改革涉及单位群众", opponent: "拒不反馈意见的业务部门", resource: "跨部门协商论证平台", sticking: "部门利益与改革共识冲突", evaluation: "改革意见征求办结率", redline: "改革方案未征求意见强行上会", robust: "逐部门征求意见并记录分歧，得罪业务部门", aggressive: "通报拒不反馈意见部门", harmonious: "先形成共识条款，分歧事项专题协商", delay: "暂缓上会等待意见齐全", returnInfo: "意见采纳、方案修改和部门反馈", quantity: "涉及一批改革方案征求意见" },
        { key: "important-writing", project: "policy-writing", object: "重要讲话文稿起草审定", actor: "会议参会单位群众", opponent: "要求夸大成绩的业务部门", resource: "重要文稿起草力量", sticking: "文稿气势与事实准确冲突", evaluation: "重要文稿差错率", redline: "文稿数据失实夸大成绩", robust: "核实数据事实后起草文稿，得罪业务部门", aggressive: "退回夸大成绩材料并通报部门", harmonious: "先肯定真实成绩，问题部署同步写实", delay: "暂缓定稿等待数据核实", returnInfo: "文稿审定、会议反响和部门反馈", quantity: "涉及一批重要会议文稿" },
        { key: "think-tank", project: "policy-writing", object: "智库专家评审与课题委托", actor: "智库专家学者", opponent: "争抢课题经费的智库机构", resource: "智库课题委托经费", sticking: "专家独立与课题导向冲突", evaluation: "智库成果采用率", redline: "智库课题经费利益输送", robust: "公开委托评审智库课题，得罪智库机构", aggressive: "取消利益输送课题并通报机构", harmonious: "先委托成熟课题，新兴课题公开征集", delay: "暂缓委托等待专家评审", returnInfo: "智库成果、经费使用和专家反馈", quantity: "涉及一批智库委托课题" },
        { key: "policy-interpretation", project: "policy-writing", object: "政策解读建议与舆论引导", actor: "政策涉及群众企业", opponent: "曲解政策谋利的经营主体", resource: "政策解读建议渠道", sticking: "政策宣传与真实边界冲突", evaluation: "政策解读准确率", redline: "政策解读夸大误导群众", robust: "准确解读政策边界并回应疑问，得罪经营主体", aggressive: "通报曲解政策行为并公开澄清", harmonious: "先解读高频疑问，争议条款专题说明", delay: "暂缓解读等待实施细则", returnInfo: "群众理解、企业执行和舆论反馈", quantity: "涉及一批政策解读事项" },
        { key: "confidential-release", project: "policy-writing", object: "研究成果保密与发布转化", actor: "研究成果使用单位", opponent: "要求提前泄露方案的关系人", resource: "研究成果呈报发布渠道", sticking: "成果转化与决策保密冲突", evaluation: "研究成果转化率", redline: "泄露未公开决策研究成果", robust: "按保密程序呈报转化研究成果，得罪关系人", aggressive: "通报泄露未公开方案行为", harmonious: "先转化公开成果，涉密成果内部呈报", delay: "暂缓发布等待决策公开", returnInfo: "成果采用、保密审查和单位反馈", quantity: "涉及一批研究成果转化" }
      ]
    }
,
    power: {
      id: "power", name: "电网",
      toolbox: {
        money: ["电网建设改造投资", "农网升级与业扩配套资金", "抢修保电与线损治理经费"], people: ["城乡用电户", "工商业报装企业", "分布式光伏用户", "频繁停电台区居民"],
        quotas: ["业扩报装接电容量", "有序用电负荷指标", "抢修队伍与备品备件", "农网改造项目批次"],
        permits: ["业扩报装与接电送电", "有序用电方案执行", "供电设施保护与隐患整治", "分布式电源并网服务"],
        evaluation: "供电可靠率、业扩接电时限、故障抢修及时率、综合线损率和频繁停电投诉量",
        redlines: ["违规停电", "关系接电插队", "业扩吃拿卡要", "瞒报停电故障"],
        opponents: ["要求插队接电的关系企业", "窃电与违规用电户", "破坏供电设施的施工单位", "瞒报故障的基层站所"],
        crossLineRole: "核供电容量、接电时限与保电承接",
        resources: ["供电调度与负荷管理", "业扩报装接电服务", "故障抢修队伍", "农网改造与线损治理", "供电设施巡检保护"],
        chiefVerbs: ["定保供电方案", "管业扩接电秩序", "督办频繁停电治理", "协调政府企业用电", "请示上级电网公司"],
        deputyVerbs: ["分管运检营销农电", "协调乡镇企业用户", "督办抢修接电进度", "提负荷调度方案", "请示经理"],
        innerVerbs: ["拟业扩接电方案", "把关供电方案材料", "拟停电治理清单", "督查基层站所", "请示"],
        staffVerbs: ["巡查供电设施隐患", "核对报装计量台账", "记录抢修接电过程", "拟稿汇报", "留痕", "请示主管"],
        returnVocabulary: { delivered: "故障已修复送电、业扩已接电或停电台区已治理，用电户确认结果",
          partial: "只完成勘查派单程序，送电恢复、接电投运或隐患消除仍未闭环",
          bad: "频繁停电投诉、关系接电质疑或违规停电舆情集中",
          resubmit: "企业站所补齐材料后，争议集中到接电容量、费用边界和停电责任",
          deferred: "等待期间负荷缺口、故障影响和接电积压扩大" }
      },
      projects: [
        { id: "power-reliability", name: "供电可靠性与频繁停电治理", impact: 34, owner: "县供电公司", beneficiaries: "城乡用电户与频繁停电台区居民",
          responsibility: 0.62, initial: {"progress": 2, "quality": 52, "support": 50, "legitimacy": 61, "demand": 68, "risk": 21},
          nodeActions: ["频繁停电台区改造与抢修提速同步压实", "先治投诉集中的停电台区", "集中整治瞒报停电与违规停电", "维持现有保供电节奏"] },
        { id: "power-expansion", name: "业扩报装与接电服务提速", impact: 32, owner: "县供电公司", beneficiaries: "报装企业与新增用电户",
          responsibility: 0.6, initial: {"progress": 5, "quality": 53, "support": 54, "legitimacy": 62, "demand": 66, "risk": 17},
          nodeActions: ["业扩流程压缩与容量开放同步推进", "先清积压报装与民生接电", "集中整治关系接电吃拿卡要", "维持现有业扩报装节奏"] },
        { id: "power-loss", name: "线损治理与农村电网改造", impact: 33, owner: "县供电公司", beneficiaries: "农村用电户与低电压台区居民",
          responsibility: 0.61, initial: {"progress": 4, "quality": 53, "support": 52, "legitimacy": 62, "demand": 65, "risk": 18},
          nodeActions: ["高损台区治理与农网改造同步推进", "先改低电压与高线损台区", "集中查处窃电与计量造假", "维持现有农网改造节奏"] }
      ],
      domains: [
        { key: "frequent-outage", project: "power-reliability", object: "频繁停电台区治理与投诉压降", actor: "频繁停电台区居民", opponent: "瞒报停电次数的基层站所", resource: "台区改造投资与抢修力量", sticking: "改造成本与供电可靠冲突", evaluation: "频繁停电投诉压降率", redline: "瞒报停电故障数据", robust: "核停电记录后改造问题台区，得罪基层站所", aggressive: "通报瞒报停电并挂牌督办台区", harmonious: "先临时转供保电，台区改造分期实施", delay: "继续监测等待投诉变化", returnInfo: "停电次数、台区改造和居民反馈", quantity: "涉及一批频繁停电台区" },
        { key: "peak-load", project: "power-reliability", object: "迎峰度夏有序用电与负荷管理", actor: "城乡用电户", opponent: "拒不执行错峰用电的高耗能企业", resource: "有序用电负荷指标", sticking: "企业生产与居民保电冲突", evaluation: "有序用电方案执行率", redline: "违规停电保工业限居民", robust: "公开错峰方案优先保障民生用电，得罪高耗能企业", aggressive: "强制限电违规企业并通报", harmonious: "企业错峰生产与居民保电同步安排", delay: "维持现状等待负荷回落", returnInfo: "负荷缺口、企业执行和居民反馈", quantity: "涉及全县迎峰度夏保供电" },
        { key: "emergency-repair", project: "power-reliability", object: "故障抢修与停电恢复时限", actor: "停电区域用电户", opponent: "抢修迟缓推诿责任的站所", resource: "抢修队伍与备品备件", sticking: "抢修安全与恢复速度冲突", evaluation: "故障抢修及时率", redline: "故障停电瞒报迟报", robust: "调集抢修力量限时恢复送电，得罪推诿站所", aggressive: "通报抢修迟缓并追责站所", harmonious: "先转供恢复大部用电，故障点同步抢修", delay: "等待备件到货再组织抢修", returnInfo: "送电恢复、故障原因和用户反馈", quantity: "涉及一批故障停电抢修" },
        { key: "facility-hidden", project: "power-reliability", object: "供电设施外力破坏与隐患整治", actor: "线路沿线居民", opponent: "野蛮施工破坏电缆的建设单位", resource: "供电设施巡检保护力量", sticking: "施工进度与设施安全冲突", evaluation: "外力破坏停电事件压降率", redline: "供电设施隐患瞒报不改", robust: "依法制止野蛮施工并整治隐患，得罪建设单位", aggressive: "通报破坏供电设施并索赔追责", harmonious: "先迁移保护电缆，施工方案同步调整", delay: "继续巡查等待施工单位自查", returnInfo: "隐患消除、施工整改和居民反馈", quantity: "涉及一批供电设施隐患" },
        { key: "connection-queue", project: "power-expansion", object: "业扩报装排队与接电时限", actor: "报装企业与用电户", opponent: "积压报装工单的营销部门", resource: "业扩接电容量与施工力量", sticking: "接电容量与报装需求冲突", evaluation: "业扩接电时限达标率", redline: "业扩报装吃拿卡要", robust: "公开排队顺序限时接电，得罪营销部门", aggressive: "通报积压工单并追责经办人员", harmonious: "先接民生小微报装，大容量项目同步勘查", delay: "维持排队等待容量释放", returnInfo: "接电投运、企业开工和用户反馈", quantity: "涉及一批业扩报装工单" },
        { key: "relation-connection", project: "power-expansion", object: "关系接电插队与容量分配", actor: "排队等待接电的企业", opponent: "要求插队接电的关系企业", resource: "接电容量分配权", sticking: "关系请托与公平排队冲突", evaluation: "业扩容量分配公平率", redline: "关系接电违规插队", robust: "按报装顺序分配接电容量，得罪关系企业", aggressive: "取消插队接电并通报请托行为", harmonious: "先核容量余量，排队顺序公开透明", delay: "暂缓分配等待上级协调", returnInfo: "容量分配、企业投产和投诉变化", quantity: "涉及一批大容量报装项目" },
        { key: "pv-charging", project: "power-expansion", object: "分布式光伏并网与充电设施接电", actor: "光伏用户与新能源车主", opponent: "阻挠并网接电的物业单位", resource: "并网接电服务力量", sticking: "并网消纳与配网承载冲突", evaluation: "分布式电源并网及时率", redline: "违规收取并网接电费用", robust: "核承载能力后规范并网接电，得罪物业单位", aggressive: "通报阻挠并网并依法协调", harmonious: "先并网条件成熟项目，扩容改造同步规划", delay: "暂缓并网等待配网改造", returnInfo: "并网发电、充电投运和用户反馈", quantity: "涉及一批光伏充电接电" },
        { key: "tariff-execution", project: "power-expansion", object: "电价执行与违规收费整治", actor: "工商业用电户", opponent: "转供电违规加价的园区物业", resource: "电价执行监督检查", sticking: "转供电成本与电价政策冲突", evaluation: "违规收费退还率", redline: "违规加价收取电费", robust: "核电价政策后责令退还加价电费，得罪园区物业", aggressive: "通报转供电违规加价并移送查处", harmonious: "先退还企业多收电费，直供改造同步推进", delay: "继续核查等待收费证据", returnInfo: "电费退还、企业成本和物业整改", quantity: "涉及一批转供电违规收费" },
        { key: "line-loss", project: "power-loss", object: "高损台区线损治理与窃电查处", actor: "台区正常用电户", opponent: "窃电与违规用电户", resource: "线损治理与用电检查力量", sticking: "查处窃电与邻里关系冲突", evaluation: "综合线损率压降幅度", redline: "线损数据造假掩盖窃电", robust: "核台区线损后查处窃电行为，得罪违规用电户", aggressive: "集中打击窃电并追补电费", harmonious: "先改造计量装置，窃电线索同步核查", delay: "继续监测等待线损变化", returnInfo: "线损压降、电费追补和居民反馈", quantity: "涉及一批高损台区" },
        { key: "rural-grid", project: "power-loss", object: "农村电网改造与低电压治理", actor: "农村低电压台区居民", opponent: "争抢改造批次的关系村", resource: "农网改造项目资金", sticking: "改造资金与低电压需求冲突", evaluation: "低电压台区治理率", redline: "农网改造资金关系分配", robust: "按低电压程度公开安排改造批次，得罪关系村", aggressive: "取消关系分配批次并通报村组", harmonious: "先改低电压严重台区，其余分期改造", delay: "暂缓改造等待资金批次", returnInfo: "电压改善、改造投运和农户反馈", quantity: "涉及一批农网改造台区" },
        { key: "meter-billing", project: "power-loss", object: "计量计费纠纷与电费退补", actor: "电费异常用电户", opponent: "计量故障瞒报的站所", resource: "计量检定与电费退补权限", sticking: "计量准确与电费收入冲突", evaluation: "计量纠纷办结率", redline: "计量造假多收电费", robust: "检定计量装置后退补电费，得罪瞒报站所", aggressive: "通报计量造假并追责经办人员", harmonious: "先退补争议电费，表计轮换同步安排", delay: "继续核查等待检定结果", returnInfo: "电费退补、表计更换和用户反馈", quantity: "涉及一批计量计费纠纷" },
        { key: "safety-inspection", project: "power-loss", object: "用电安全检查与私拉乱接整治", actor: "老旧小区居民", opponent: "私拉乱接用电的经营户", resource: "用电安全检查力量", sticking: "经营便利与用电安全冲突", evaluation: "用电安全隐患整改率", redline: "用电安全隐患瞒报", robust: "依法整治私拉乱接并整改隐患，得罪经营户", aggressive: "停电整改重大用电安全隐患", harmonious: "先整改高风险线路，低风险隐患限期整改", delay: "继续巡查等待经营户自查", returnInfo: "隐患整改、事故压降和居民反馈", quantity: "涉及一批用电安全隐患" }
      ]
    },
    data: {
      id: "data", name: "数据统计",
      toolbox: {
        money: ["普查与抽样调查经费", "统计数据质量核查资金", "数据共享平台建设资金"], people: ["普查登记对象", "联网直报企业", "住户调查记账户", "数据使用部门企业"],
        quotas: ["普查调查样本名额", "联网直报企业名录", "数据共享授权批次", "统计执法检查批次"],
        permits: ["统计调查组织实施", "统计数据发布解释", "数据共享授权审核", "统计执法检查"],
        evaluation: "统计数据质量核查通过率、普查登记完整率、报表及时准确率和数据共享办结率",
        redlines: ["数据造假", "干预统计催数", "泄露普查微观数据", "以考核倒逼改数"],
        opponents: ["虚报瞒报的直报企业", "要求催数改数的业务部门", "拒报漏报的调查对象", "违规索取微观数据的单位"],
        crossLineRole: "核统计口径、数据质量与共享授权边界",
        resources: ["统计调查与普查组织", "联网直报数据核查", "统计执法检查", "数据共享授权审核", "统计公报发布解释"],
        chiefVerbs: ["定统计调查方案", "管数据质量核查", "督办普查登记进度", "协调部门数据共享", "请示上级统计部门"],
        deputyVerbs: ["分管普查核算执法", "协调乡镇直报企业", "督办数据核查整改", "提共享授权方案", "请示局长"],
        innerVerbs: ["拟调查核查方案", "把关报表数据质量", "拟共享授权清单", "督查基层统计", "请示"],
        staffVerbs: ["核直报企业原始凭证", "记录入户调查过程", "核对普查登记台账", "拟稿汇报", "留痕保密", "请示主管"],
        returnVocabulary: { delivered: "数据已核实修正、普查登记已完成或共享授权已办结，调查对象确认结果",
          partial: "只完成报表催报程序，数据核实、登记补漏或共享落地仍未闭环",
          bad: "数据造假质疑、干预统计举报或微观数据泄露风险集中",
          resubmit: "企业部门补齐材料后，争议集中到统计口径、数据来源和授权边界",
          deferred: "等待期间报表积压、普查漏登和考核催数压力扩大" }
      },
      projects: [
        { id: "data-quality", name: "统计数据质量与执法检查", impact: 32, owner: "县数据统计局", beneficiaries: "数据使用部门与社会公众",
          responsibility: 0.6, initial: {"progress": 5, "quality": 54, "support": 52, "legitimacy": 64, "demand": 64, "risk": 18},
          nodeActions: ["数据质量核查与统计执法同步压实", "先核重点行业直报数据", "集中整治数据造假干预统计", "维持现有数据核查节奏"] },
        { id: "data-census", name: "普查与抽样调查组织实施", impact: 33, owner: "县数据统计局", beneficiaries: "普查登记对象与决策部门",
          responsibility: 0.61, initial: {"progress": 4, "quality": 53, "support": 53, "legitimacy": 63, "demand": 65, "risk": 17},
          nodeActions: ["普查登记与样本核查同步推进", "先补漏登漏报重点区域", "集中整治普查登记造假", "维持现有普查调查节奏"] },
        { id: "data-sharing", name: "数据共享治理与公报发布", impact: 31, owner: "县数据统计局", beneficiaries: "数据使用部门企业与公众",
          responsibility: 0.58, initial: {"progress": 5, "quality": 54, "support": 53, "legitimacy": 63, "demand": 63, "risk": 16},
          nodeActions: ["数据共享授权与公报解读同步提升", "先打通高频共享数据接口", "集中整治违规索取微观数据", "维持现有共享发布节奏"] }
      ],
      domains: [
        { key: "enterprise-report", project: "data-quality", object: "联网直报企业数据虚报核查", actor: "数据使用部门与公众", opponent: "虚报产值营收的直报企业", resource: "直报数据核查执法力量", sticking: "企业形象与数据真实冲突", evaluation: "直报数据核查准确率", redline: "统计数据造假虚报", robust: "核原始凭证后修正直报数据，得罪直报企业", aggressive: "通报数据造假并依法处罚企业", harmonious: "先修正关键指标，历史数据同步核查", delay: "暂缓核查等待企业自查", returnInfo: "数据修正、企业整改和部门反馈", quantity: "涉及一批联网直报企业" },
        { key: "interference", project: "data-quality", object: "干预统计催数与考核倒逼改数", actor: "基层统计人员与企业", opponent: "要求催数改数的业务部门", resource: "统计独立调查权", sticking: "考核排名与数据真实冲突", evaluation: "干预统计举报办结率", redline: "干预统计以考核倒逼改数", robust: "依法拒绝改数并记录干预行为，得罪业务部门", aggressive: "通报干预统计行为并移送线索", harmonious: "先核实真实数据，考核口径专题说明", delay: "暂缓发布等待部门协调", returnInfo: "数据发布、干预处置和基层反馈", quantity: "涉及一批考核指标数据" },
        { key: "data-revision", project: "data-quality", object: "统计数据修订与口径解释", actor: "数据使用部门企业", opponent: "要求不修订数据的业务部门", resource: "数据修订发布权限", sticking: "数据连续性与修订真实冲突", evaluation: "数据修订及时率", redline: "瞒报数据差错不修订", robust: "公开修订差错数据并解释口径，得罪业务部门", aggressive: "专题通报数据差错责任单位", harmonious: "先修订关键指标，口径说明同步发布", delay: "暂缓修订等待数据复核", returnInfo: "数据修订、口径理解和部门反馈", quantity: "涉及一批统计指标修订" },
        { key: "stat-enforcement", project: "data-quality", object: "统计执法检查与拒报处罚", actor: "守法直报企业", opponent: "拒报漏报的调查对象", resource: "统计执法检查力量", sticking: "执法力度与企业负担冲突", evaluation: "统计执法检查覆盖率", redline: "统计执法选择性检查", robust: "依法检查拒报漏报并处罚，得罪调查对象", aggressive: "集中通报拒报漏报典型企业", harmonious: "先指导补报整改，拒不改正依法处罚", delay: "继续催报等待企业配合", returnInfo: "补报完成、处罚执行和企业反馈", quantity: "涉及一批统计执法检查对象" },
        { key: "census-enumeration", project: "data-census", object: "普查登记漏登漏报补查", actor: "普查登记对象", opponent: "瞒报经营情况的普查对象", resource: "普查登记组织力量", sticking: "登记完整与对象配合冲突", evaluation: "普查登记完整率", redline: "普查登记造假代填", robust: "入户核查补登漏报对象，得罪瞒报对象", aggressive: "通报普查造假并重新登记", harmonious: "先补登重点区域，流动对象分批核查", delay: "维持登记等待对象配合", returnInfo: "补登完成、数据完整和对象反馈", quantity: "涉及全县普查登记区域" },
        { key: "sample-survey", project: "data-census", object: "抽样调查样本轮换与代表性", actor: "抽样调查对象", opponent: "要求更换样本的关系单位", resource: "抽样调查样本名额", sticking: "样本代表性与配合意愿冲突", evaluation: "抽样调查样本有效率", redline: "抽样样本关系替换造假", robust: "按抽样规则轮换样本，得罪关系单位", aggressive: "取消关系替换样本并通报单位", harmonious: "先保障有效样本，拒访样本依法替换", delay: "暂缓轮换等待样本核查", returnInfo: "样本有效、调查完成和对象反馈", quantity: "涉及一批抽样调查样本" },
        { key: "household-diary", project: "data-census", object: "住户调查记账与收入核实", actor: "住户调查记账户", opponent: "代记账造假的辅助调查员", resource: "住户调查组织经费", sticking: "记账负担与数据真实冲突", evaluation: "住户记账准确率", redline: "住户调查代记账造假", robust: "核记账原始记录后纠正数据，得罪辅助调查员", aggressive: "通报代记账造假并取消资格", harmonious: "先培训记账户，异常账目逐户核实", delay: "继续记账等待数据积累", returnInfo: "记账质量、收入核实和住户反馈", quantity: "涉及一批住户调查记账户" },
        { key: "census-funds", project: "data-census", object: "普查经费与两员选聘管理", actor: "普查指导员调查员", opponent: "争抢两员名额的关系村", resource: "普查经费与两员名额", sticking: "经费有限与普查质量冲突", evaluation: "普查两员培训合格率", redline: "普查经费挪用两员关系选聘", robust: "公开选聘培训两员并规范经费，得罪关系村", aggressive: "取消关系选聘并通报村组", harmonious: "先保障骨干两员，普通两员分批培训", delay: "暂缓选聘等待经费到位", returnInfo: "两员到岗、经费使用和普查进度", quantity: "涉及全县普查两员选聘" },
        { key: "sharing-authorization", project: "data-sharing", object: "政务数据共享授权审核", actor: "数据使用部门企业", opponent: "违规索取全量数据的单位", resource: "数据共享授权审核权", sticking: "共享便利与数据安全冲突", evaluation: "数据共享授权办结率", redline: "违规共享泄露微观数据", robust: "按最小必要原则审核共享授权，得罪索取单位", aggressive: "通报违规索取数据行为", harmonious: "先共享脱敏汇总数据，微观数据严格审批", delay: "暂缓授权等待安全评估", returnInfo: "接口开通、数据使用和安全反馈", quantity: "涉及一批数据共享申请" },
        { key: "bulletin", project: "data-sharing", object: "统计公报发布与数据解读", actor: "关注经济数据的公众企业", opponent: "要求美化公报数据的业务部门", resource: "统计公报发布渠道", sticking: "数据好看与真实发布冲突", evaluation: "统计公报发布及时率", redline: "统计公报数据造假美化", robust: "如实发布公报并解读数据边界，得罪业务部门", aggressive: "专题说明数据下滑真实原因", harmonious: "先发布核心指标，结构分析同步解读", delay: "暂缓发布等待数据统一", returnInfo: "公报发布、公众理解和部门反馈", quantity: "涉及年度统计公报发布" },
        { key: "indicator-assessment", project: "data-sharing", object: "考核指标口径争议与数据认定", actor: "被考核乡镇部门", opponent: "争抢指标认定的业务部门", resource: "统计口径解释认定权", sticking: "考核利益与口径统一冲突", evaluation: "指标口径争议办结率", redline: "考核指标口径暗箱调整", robust: "按统一口径认定考核数据，得罪业务部门", aggressive: "通报口径暗箱调整行为", harmonious: "先认定无争议指标，争议指标专题复核", delay: "暂缓认定等待上级口径", returnInfo: "数据认定、考核结果和乡镇反馈", quantity: "涉及一批考核指标认定" },
        { key: "confidentiality", project: "data-sharing", object: "微观数据保密与开放边界", actor: "科研与企业数据用户", opponent: "要求提供可识别微观数据的单位", resource: "微观数据保密审查", sticking: "数据开放与隐私保密冲突", evaluation: "微观数据保密审查通过率", redline: "泄露普查微观可识别数据", robust: "脱敏审查后开放微观数据，得罪索取单位", aggressive: "通报违规索取可识别数据行为", harmonious: "先开放脱敏样本，敏感字段严格管控", delay: "暂缓开放等待保密审查", returnInfo: "数据开放、科研使用和保密反馈", quantity: "涉及一批微观数据开放申请" }
      ]
    },
    natres: {
      id: "natres", name: "自然资源",
      toolbox: {
        money: ["土地出让与耕地保护资金", "不动产登记与测绘经费", "矿山修复与地灾防治资金"], people: ["用地企业与被征地农民", "不动产登记申请人", "矿业权人", "地灾隐患点居民"],
        quotas: ["年度新增建设用地指标", "耕地占补平衡指标", "矿业权出让批次", "不动产登记办理批次"],
        permits: ["建设用地审批供应", "不动产登记发证", "矿业权出让登记", "规划许可与用途管制"],
        evaluation: "耕地保有量、土地供应效率、不动产登记时限、违法用地压降率和地灾隐患整改率",
        redlines: ["违规批地", "耕地非农化失控", "土地出让违规让利", "不动产登记造假"],
        opponents: ["要求违规批地的项目单位", "违法占地的建设主体", "非法采矿经营者", "争抢用地指标的关系乡镇"],
        crossLineRole: "核用地指标、耕地占补与规划用途边界",
        resources: ["建设用地指标分配", "土地出让供应", "不动产登记发证", "矿业权出让监管", "耕地保护与地灾防治"],
        chiefVerbs: ["定年度供地计划", "管用地指标分配", "督办违法用地整治", "协调乡镇项目用地", "请示上级自然资源部门"],
        deputyVerbs: ["分管土地矿产登记", "协调乡镇项目单位", "督办违法用地整改", "提供地指标方案", "请示局长"],
        innerVerbs: ["拟供地指标方案", "把关用地登记材料", "拟耕地保护清单", "督查乡镇用地", "请示"],
        staffVerbs: ["核用地权属地类材料", "记录土地巡查过程", "核对登记矿业台账", "拟稿汇报", "留痕", "请示主管"],
        returnVocabulary: { delivered: "用地已供应、登记已发证或违法用地已整治，用地群众确认结果",
          partial: "只完成报批受理程序，供地落地、登记发证或耕地恢复仍未闭环",
          bad: "违规批地质疑、违法占地反弹或登记积压投诉集中",
          resubmit: "乡镇企业补齐材料后，争议集中到用地指标、权属边界和补偿标准",
          deferred: "等待期间项目用地积压、违法占地和地灾风险扩大" }
      },
      projects: [
        { id: "natres-land", name: "土地供应与耕地保护", impact: 35, owner: "县自然资源局", beneficiaries: "用地企业与被征地农民",
          responsibility: 0.63, initial: {"progress": 6, "quality": 54, "support": 52, "legitimacy": 63, "demand": 68, "risk": 20},
          nodeActions: ["土地供应结构优化与耕地保护同步压实", "先保民生与重点项目用地", "集中整治违规批地违法占地", "维持现有供地保护节奏"] },
        { id: "natres-registration", name: "不动产登记与历史遗留化解", impact: 33, owner: "县自然资源局", beneficiaries: "不动产登记申请人与购房群众",
          responsibility: 0.61, initial: {"progress": 7, "quality": 54, "support": 54, "legitimacy": 63, "demand": 67, "risk": 18},
          nodeActions: ["登记提速与历史遗留化解同步推进", "先清积压登记与问题楼盘发证", "集中整治登记造假违规发证", "维持现有登记服务节奏"] },
        { id: "natres-mineral", name: "矿产资源与地质灾害防治", impact: 32, owner: "县自然资源局", beneficiaries: "矿区群众与地灾隐患点居民",
          responsibility: 0.6, initial: {"progress": 4, "quality": 53, "support": 52, "legitimacy": 62, "demand": 64, "risk": 19},
          nodeActions: ["矿业权整合与地灾隐患治理同步推进", "先治理高风险地灾隐患点", "集中查处非法采矿破坏耕地", "维持现有矿产地灾节奏"] }
      ],
      domains: [
        { key: "land-supply", project: "natres-land", object: "年度供地计划与用地指标分配", actor: "用地企业与民生项目", opponent: "争抢用地指标的关系乡镇", resource: "新增建设用地指标", sticking: "项目用地与耕地保护冲突", evaluation: "土地供应计划完成率", redline: "违规批地突破用地指标", robust: "按项目成熟度公开分配用地指标，得罪关系乡镇", aggressive: "取消关系分配指标并通报乡镇", harmonious: "先保民生重点项目，商业用地分期供应", delay: "暂缓供地等待指标下达", returnInfo: "项目开工、指标使用和乡镇反馈", quantity: "涉及年度供地计划项目" },
        { key: "illegal-land", project: "natres-land", object: "违法用地查处与耕地恢复", actor: "被占耕地农户", opponent: "违法占地建设的经营主体", resource: "土地执法监察力量", sticking: "建设收益与耕地保护冲突", evaluation: "违法用地整改率", redline: "违法占地压案不查", robust: "依法查处违法占地并恢复耕地，得罪经营主体", aggressive: "集中拆除违法建筑并移送线索", harmonious: "先停工恢复耕地，手续问题依法处置", delay: "继续巡查等待证据齐全", returnInfo: "耕地恢复、处罚执行和农户反馈", quantity: "涉及一批违法用地图斑" },
        { key: "farmland-balance", project: "natres-land", object: "耕地占补平衡与补充耕地核查", actor: "被征地农民", opponent: "虚报补充耕地的乡镇单位", resource: "耕地占补平衡指标", sticking: "占地需求与补充耕地质量冲突", evaluation: "补充耕地核查通过率", redline: "耕地占补平衡造假", robust: "核补充耕地质量后确认指标，得罪乡镇单位", aggressive: "通报占补平衡造假并核减指标", harmonious: "先确认质量达标地块，低质地块整改提升", delay: "暂缓确认等待验收核查", returnInfo: "耕地质量、指标确认和农民反馈", quantity: "涉及一批补充耕地项目" },
        { key: "land-transfer", project: "natres-land", object: "国有土地出让与违规让利防控", actor: "公平竞买企业", opponent: "要求低价拿地的关系企业", resource: "土地出让供应权", sticking: "招商引资与土地收益冲突", evaluation: "土地出让市场化率", redline: "土地出让违规让利低价出让", robust: "公开招拍挂出让国有土地，得罪关系企业", aggressive: "通报低价出让线索并重新挂牌", harmonious: "先评估土地价值，招商政策依法公开", delay: "暂缓出让等待市场回暖", returnInfo: "土地成交、项目落地和企业反馈", quantity: "涉及一批国有土地出让地块" },
        { key: "legacy-registration", project: "natres-registration", object: "历史遗留不动产登记化解", actor: "问题楼盘购房群众", opponent: "手续缺失推诿的开发企业", resource: "不动产登记发证权限", sticking: "手续完备与群众办证冲突", evaluation: "历史遗留登记化解率", redline: "违规发证掩盖手续缺失", robust: "分类化解历史遗留并依法发证，得罪开发企业", aggressive: "通报开发企业推诿并限期补手续", harmonious: "先办无争议房源，争议房源专题化解", delay: "维持现状等待企业补手续", returnInfo: "登记发证、群众办证和企业整改", quantity: "涉及一批历史遗留楼盘" },
        { key: "registration-queue", project: "natres-registration", object: "不动产登记窗口积压与提速", actor: "登记申请人", opponent: "积压登记业务的窗口人员", resource: "登记办理力量与系统", sticking: "登记审核与办理速度冲突", evaluation: "不动产登记时限达标率", redline: "登记窗口吃拿卡要插队", robust: "公开排队限时办结登记业务，得罪窗口人员", aggressive: "通报登记积压并追责经办人员", harmonious: "先办积压存量业务，新增业务分流办理", delay: "维持排队等待系统升级", returnInfo: "登记办结、群众等待和窗口反馈", quantity: "涉及一批不动产登记业务" },
        { key: "survey-mapping", project: "natres-registration", object: "测绘成果审核与权属界线纠纷", actor: "权属争议群众企业", opponent: "测绘成果造假的测绘单位", resource: "测绘成果审核权", sticking: "测绘效率与权属准确冲突", evaluation: "测绘成果审核通过率", redline: "测绘成果造假权属误登", robust: "核测绘原始数据后确认权属界线，得罪测绘单位", aggressive: "通报测绘造假并暂停备案资格", harmonious: "先确认无争议界线，争议地块复测调解", delay: "暂缓登记等待复测结果", returnInfo: "界线确认、登记发证和群众反馈", quantity: "涉及一批测绘权属纠纷" },
        { key: "planning-permit", project: "natres-registration", object: "规划许可调整与用途管制", actor: "规划涉及居民企业", opponent: "要求违规调整规划的开发企业", resource: "规划许可与用途管制权", sticking: "开发收益与规划刚性冲突", evaluation: "规划许可合规率", redline: "违规调整规划改变用途", robust: "依法审查规划调整并公开听证，得罪开发企业", aggressive: "通报违规调整规划线索", harmonious: "先评估规划影响，合法调整依法公示", delay: "暂缓调整等待规划修编", returnInfo: "规划公示、居民意见和企业反馈", quantity: "涉及一批规划许可调整" },
        { key: "mining-right", project: "natres-mineral", object: "矿业权出让与矿山整合", actor: "矿区周边群众", opponent: "要求低价取得矿业权的关系企业", resource: "矿业权出让登记权", sticking: "矿产开发与生态保护冲突", evaluation: "矿业权出让市场化率", redline: "矿业权违规低价出让", robust: "公开竞争出让矿业权并整合矿山，得罪关系企业", aggressive: "通报矿业权出让违规线索", harmonious: "先整合小散矿山，出让条件公开透明", delay: "暂缓出让等待规划调整", returnInfo: "矿业权成交、矿山整合和群众反馈", quantity: "涉及一批矿业权出让" },
        { key: "illegal-mining", project: "natres-mineral", object: "非法采矿查处与耕地破坏恢复", actor: "矿区农户居民", opponent: "非法采矿经营者", resource: "矿产执法监察力量", sticking: "砂石供应与资源保护冲突", evaluation: "非法采矿查处率", redline: "非法采矿压案不查", robust: "依法查处非法采矿并恢复耕地，得罪经营者", aggressive: "集中打击非法采矿并扣押设备", harmonious: "先停采恢复耕地，合法矿源规范供应", delay: "继续巡查等待证据齐全", returnInfo: "停采恢复、处罚执行和农户反馈", quantity: "涉及一批非法采矿点" },
        { key: "geohazard", project: "natres-mineral", object: "地质灾害隐患排查与群众避险", actor: "地灾隐患点居民", opponent: "瞒报隐患的乡镇单位", resource: "地灾防治资金与监测力量", sticking: "避险搬迁与群众意愿冲突", evaluation: "地灾隐患整改率", redline: "地质灾害隐患瞒报", robust: "排查隐患并组织群众避险搬迁，得罪乡镇单位", aggressive: "通报瞒报隐患并挂牌督办", harmonious: "先监测预警高风险点，搬迁安置分期实施", delay: "继续监测等待汛期结束", returnInfo: "隐患治理、群众搬迁和监测反馈", quantity: "涉及一批地灾隐患点" },
        { key: "mine-restoration", project: "natres-mineral", object: "矿山生态修复与复垦验收", actor: "矿区周边居民", opponent: "虚报修复进度的矿山企业", resource: "矿山修复监管验收权", sticking: "修复成本与生态恢复冲突", evaluation: "矿山生态修复验收率", redline: "矿山修复造假纸面复绿", robust: "现场核验修复效果后验收，得罪矿山企业", aggressive: "通报修复造假并重新挂牌治理", harmonious: "先修复高风险边坡，复垦验收分期进行", delay: "维持现状等待企业自查", returnInfo: "边坡治理、复垦验收和居民反馈", quantity: "涉及一批矿山修复项目" }
      ]
    },
    mee: {
      id: "mee", name: "生态环境",
      toolbox: {
        money: ["污染防治与生态修复资金", "环境监测执法经费", "督察整改治理资金"], people: ["污染受影响居民", "排污企业", "环评审批项目单位", "第三方检测机构"],
        quotas: ["排污许可核发批次", "环评审批项目批次", "环境执法检查批次", "督察整改销号批次"],
        permits: ["环评审批与排污许可", "环境执法处罚", "环境监测数据审核", "督察整改销号验收"],
        evaluation: "空气水质优良率、污染物减排完成率、环评审批合规率、督察整改销号真实率和环境投诉办结率",
        redlines: ["瞒报污染数据", "环评审批违规放行", "监测数据造假", "督察整改纸面销号"],
        opponents: ["超标排放的排污企业", "要求环评放行的项目单位", "监测造假的第三方机构", "虚报整改的责任单位"],
        crossLineRole: "核环评准入、排污许可与污染治理承接",
        resources: ["环评审批与排污许可", "环境执法处罚力量", "环境监测数据审核", "督察整改销号验收", "污染防治治理资金"],
        chiefVerbs: ["定污染防治方案", "管环评排污许可", "督办督察整改销号", "协调乡镇排污企业", "请示上级生态环境部门"],
        deputyVerbs: ["分管执法监测审批", "协调乡镇园区企业", "督办污染整改进度", "提环评许可方案", "请示局长"],
        innerVerbs: ["拟环评许可审查方案", "把关监测执法材料", "拟督察整改清单", "督查排污企业", "请示"],
        staffVerbs: ["核排污监测原始数据", "记录环境执法过程", "核对环评许可台账", "拟稿汇报", "留痕", "请示主管"],
        returnVocabulary: { delivered: "污染已治理达标、环评许可已依法办结或督察问题已整改销号，受影响居民确认结果",
          partial: "只完成检查审批程序，污染消除、排放达标或整改效果仍未闭环",
          bad: "污染投诉、监测造假质疑或督察整改反弹集中",
          resubmit: "企业单位补齐材料后，争议集中到排放标准、环评结论和整改责任",
          deferred: "等待期间污染扩散、投诉积压和督察问责压力扩大" }
      },
      projects: [
        { id: "mee-pollution", name: "污染防治与执法监管", impact: 35, owner: "县生态环境局", beneficiaries: "污染受影响居民与城乡群众",
          responsibility: 0.63, initial: {"progress": 6, "quality": 54, "support": 53, "legitimacy": 63, "demand": 69, "risk": 20},
          nodeActions: ["重点污染源治理与执法监管同步压实", "先治群众投诉集中的污染源", "集中查处超标排放瞒报污染", "维持现有污染防治节奏"] },
        { id: "mee-eia", name: "环评审批与排污许可规范", impact: 32, owner: "县生态环境局", beneficiaries: "项目单位与周边居民",
          responsibility: 0.6, initial: {"progress": 5, "quality": 54, "support": 52, "legitimacy": 63, "demand": 65, "risk": 18},
          nodeActions: ["环评审批把关与排污许可核发同步规范", "先清积压环评与无证排污", "集中整治环评造假违规放行", "维持现有环评许可节奏"] },
        { id: "mee-inspection", name: "督察整改与监测数据质量", impact: 34, owner: "县生态环境局", beneficiaries: "督察问题涉及群众",
          responsibility: 0.62, initial: {"progress": 4, "quality": 53, "support": 52, "legitimacy": 62, "demand": 67, "risk": 19},
          nodeActions: ["督察整改销号与监测数据核查同步推进", "先整改群众反映强烈的督察问题", "集中整治监测造假纸面销号", "维持现有督察整改节奏"] }
      ],
      domains: [
        { key: "enterprise-discharge", project: "mee-pollution", object: "排污企业超标排放执法查处", actor: "企业周边居民", opponent: "超标排放的排污企业", resource: "环境执法处罚力量", sticking: "企业生产与排放达标冲突", evaluation: "超标排放查处率", redline: "瞒报污染超标排放", robust: "监测取证后依法处罚超标企业，得罪排污企业", aggressive: "停产整治超标排放企业并通报", harmonious: "先限产减排，治理设施同步改造", delay: "继续监测等待排放数据", returnInfo: "排放达标、企业整改和居民反馈", quantity: "涉及一批排污企业" },
        { key: "heavy-weather", project: "mee-pollution", object: "重污染天气应急减排响应", actor: "城乡居民", opponent: "拒不执行应急减排的企业", resource: "重污染应急减排调度", sticking: "企业生产与空气质量冲突", evaluation: "应急减排措施落实率", redline: "重污染应急瞒报不响应", robust: "发布预警并督导企业应急减排，得罪排污企业", aggressive: "强制停限产违规企业并通报", harmonious: "分级减排保障民生生产", delay: "维持现状等待气象变化", returnInfo: "空气质量、企业执行和居民反馈", quantity: "涉及全县重污染天气应急" },
        { key: "river-cross", project: "mee-pollution", object: "跨界流域污染联防联治", actor: "流域沿岸居民", opponent: "偷排污水的上游企业", resource: "流域污染联防执法", sticking: "上下游责任认定冲突", evaluation: "流域水质达标率", redline: "跨界污染瞒报推诿", robust: "联合监测溯源查处偷排企业，得罪上游企业", aggressive: "通报跨界偷排并移送线索", harmonious: "先截污治理，责任认定同步核查", delay: "继续监测等待水质变化", returnInfo: "水质改善、偷排查处和居民反馈", quantity: "涉及一批跨界流域断面" },
        { key: "env-complaint", project: "mee-pollution", object: "噪声油烟环境投诉办理", actor: "投诉居民", opponent: "扰民经营的餐饮商户", resource: "环境投诉执法力量", sticking: "经营生计与居民安宁冲突", evaluation: "环境投诉办结满意率", redline: "环境投诉压案不办", robust: "现场核查后责令商户整改扰民问题，得罪餐饮商户", aggressive: "通报扰民商户并依法处罚", harmonious: "先整改高频扰民点，经营规范同步指导", delay: "继续调解等待商户自查", returnInfo: "扰民消除、商户整改和居民反馈", quantity: "涉及一批环境投诉事项" },
        { key: "eia-approval", project: "mee-eia", object: "环评审批把关与公众参与", actor: "项目周边居民", opponent: "要求环评违规放行的项目单位", resource: "环评审批权限", sticking: "项目落地与环境准入冲突", evaluation: "环评审批合规率", redline: "环评审批违规放行", robust: "严格审查环评并组织公众参与，得罪项目单位", aggressive: "退回环评造假项目并通报单位", harmonious: "先审查成熟项目，争议项目补充论证", delay: "暂缓审批等待环评完善", returnInfo: "环评批复、公众意见和项目反馈", quantity: "涉及一批环评审批项目" },
        { key: "discharge-permit", project: "mee-eia", object: "排污许可核发与无证排污整治", actor: "排污企业周边居民", opponent: "无证排污的企业", resource: "排污许可核发权限", sticking: "企业投产与持证排污冲突", evaluation: "排污许可核发覆盖率", redline: "无证排污违规放行", robust: "核排放标准后依法核发排污许可，得罪无证企业", aggressive: "停产整治无证排污企业", harmonious: "先核发条件成熟企业，无证企业限期整改", delay: "暂缓核发等待企业补材料", returnInfo: "许可核发、排放达标和居民反馈", quantity: "涉及一批排污许可企业" },
        { key: "park-access", project: "mee-eia", object: "园区项目环境准入与总量指标", actor: "园区周边居民", opponent: "争抢总量指标的关系项目", resource: "污染物总量指标", sticking: "招商项目与环境容量冲突", evaluation: "园区项目准入合规率", redline: "突破总量指标违规准入", robust: "按环境容量公开分配总量指标，得罪关系项目", aggressive: "取消违规准入项目并通报园区", harmonious: "先准入低排放项目，高排放项目腾挪指标", delay: "暂缓准入等待指标核算", returnInfo: "项目准入、总量使用和居民反馈", quantity: "涉及一批园区招商项目" },
        { key: "acceptance-fraud", project: "mee-eia", object: "环保验收造假与设施运行核查", actor: "项目周边居民", opponent: "环保验收造假的企业", resource: "环保验收监管力量", sticking: "投产进度与设施达标冲突", evaluation: "环保验收真实率", redline: "环保验收造假设施停运", robust: "核设施运行数据后依法验收，得罪造假企业", aggressive: "通报验收造假并责令停产整改", harmonious: "先整改治理设施，验收复核同步进行", delay: "暂缓验收等待企业自查", returnInfo: "设施运行、排放达标和居民反馈", quantity: "涉及一批环保验收项目" },
        { key: "inspection-rectify", project: "mee-inspection", object: "督察整改销号与回头看", actor: "督察问题涉及群众", opponent: "虚报整改销号的责任单位", resource: "督察整改销号验收权", sticking: "整改台账与环境效果冲突", evaluation: "督察整改销号真实率", redline: "督察整改纸面销号", robust: "现场核验整改效果后销号，得罪责任单位", aggressive: "通报虚报整改并重新挂牌督办", harmonious: "先整改群众急难问题，制度问题分期销号", delay: "维持销号等待回头看", returnInfo: "整改效果、污染消除和群众反馈", quantity: "涉及一批督察整改问题" },
        { key: "monitoring-data", project: "mee-inspection", object: "环境监测数据造假核查", actor: "关注环境质量的公众", opponent: "监测数据造假的运维单位", resource: "监测数据审核力量", sticking: "数据好看与真实质量冲突", evaluation: "监测数据有效率", redline: "瞒报污染监测数据造假", robust: "核原始监测数据后通报造假，得罪运维单位", aggressive: "移送监测造假线索并依法处罚", harmonious: "先修正异常数据，运维整改同步督办", delay: "暂缓发布等待数据复核", returnInfo: "数据修正、运维整改和公众反馈", quantity: "涉及一批环境监测站点" },
        { key: "third-party", project: "mee-inspection", object: "第三方检测机构监管", actor: "检测报告使用单位", opponent: "出具虚假报告的检测机构", resource: "第三方机构监管执法", sticking: "检测市场与报告真实冲突", evaluation: "第三方检测报告真实率", redline: "第三方检测报告造假", robust: "抽查检测报告后查处造假机构，得罪检测机构", aggressive: "通报虚假报告并暂停检测资格", harmonious: "先复核争议报告，机构整改同步督办", delay: "继续抽查等待证据齐全", returnInfo: "报告复核、机构整改和企业反馈", quantity: "涉及一批第三方检测机构" },
        { key: "emergency-spill", project: "mee-inspection", object: "突发环境事件应急处置", actor: "事件影响区域居民", opponent: "瞒报泄漏事故的企业", resource: "环境应急处置力量", sticking: "事故处置与信息公开冲突", evaluation: "突发环境事件处置及时率", redline: "突发环境事件瞒报迟报", robust: "立即应急处置并公开事件信息，得罪瞒报企业", aggressive: "通报瞒报事故并移送责任线索", harmonious: "先控制污染扩散，责任调查同步开展", delay: "继续监测等待污染扩散情况", returnInfo: "污染控制、居民安置和企业处置", quantity: "涉及突发环境事件处置" }
      ]
    },
    npc: {
      id: "npc", name: "民众代表大会",
      toolbox: {
        money: ["代表履职与执法检查经费", "预算审查与监督调研资金", "代表联络站建设资金"], people: ["各级民众代表", "被监督政府部门", "议案建议涉及群众", "任免表决对象"],
        quotas: ["执法检查与专题询问批次", "代表议案建议督办批次", "任免表决会议批次", "预算审查专题批次"],
        permits: ["执法检查与专题询问", "预决算审查批准", "选举任免表决程序", "规范性文件备案审查"],
        evaluation: "议案建议办结满意率、执法检查整改率、预算审查意见落实率和任免程序规范率",
        redlines: ["干预代表履职", "任免表决暗箱操作", "预算审查走过场", "以监督代替政府实施"],
        opponents: ["要求干预代表履职的关系人", "敷衍议案建议的承办部门", "要求预算审查放水的部门", "争抢任免名额的关系人"],
        crossLineRole: "核监督程序、预算审查与代表议案建议承接",
        resources: ["执法检查与专题询问", "预决算审查批准", "代表议案建议督办", "选举任免表决程序", "规范性文件备案审查"],
        chiefVerbs: ["主持常委会会议", "组织执法检查", "审查预决算报告", "督办代表议案建议", "协调委员会政府部门", "请示上级民大"],
        deputyVerbs: ["分管监督预算代表工作", "协调专门委员会部门", "督办议案建议办理", "提监督审查方案", "请示主任"],
        innerVerbs: ["拟监督检查方案", "把关预算审查材料", "拟议案建议督办清单", "督查承办部门", "请示"],
        staffVerbs: ["核代表议案建议材料", "记录执法检查过程", "核对预算审查台账", "拟稿汇报", "留痕保密", "请示主管"],
        returnVocabulary: { delivered: "监督意见已落实、议案建议已办结或预算审查已批准，代表群众确认结果",
          partial: "只完成会议审议程序，整改落实、建议办结或审查意见执行仍未闭环",
          bad: "干预代表履职质疑、议案建议敷衍办理或预算审查走过场批评集中",
          resubmit: "部门代表补齐材料后，争议集中到监督结论、预算安排和任免程序",
          deferred: "等待期间监督时效丧失、建议积压和预算执行偏差扩大" }
      },
      projects: [
        { id: "npc-supervision", name: "监督与执法检查实效", impact: 33, owner: "县民众代表大会常务委员会", beneficiaries: "代表与监督涉及群众",
          responsibility: 0.61, initial: {"progress": 2, "quality": 52, "support": 50, "legitimacy": 62, "demand": 65, "risk": 20},
          nodeActions: ["执法检查与专题询问同步做实", "先监督群众反映强烈的领域", "集中纠治监督走过场敷衍整改", "维持现有监督检查节奏"] },
        { id: "npc-budget", name: "预决算审查与国有资产监督", impact: 34, owner: "县民众代表大会常务委员会", beneficiaries: "纳税群众与代表",
          responsibility: 0.62, initial: {"progress": 5, "quality": 54, "support": 52, "legitimacy": 64, "demand": 66, "risk": 18},
          nodeActions: ["预算审查与审计整改跟踪同步压实", "先审重点支出与债务风险", "集中纠治预算审查走过场", "维持现有预算监督节奏"] },
        { id: "npc-representative", name: "代表议案建议与任免程序规范", impact: 32, owner: "县民众代表大会常务委员会", beneficiaries: "各级代表与议案涉及群众",
          responsibility: 0.6, initial: {"progress": 6, "quality": 54, "support": 54, "legitimacy": 64, "demand": 64, "risk": 16},
          nodeActions: ["议案建议督办与任免程序同步规范", "先清积压议案建议", "集中整治干预代表履职", "维持现有代表工作节奏"] }
      ],
      domains: [
        { key: "law-inspection", project: "npc-supervision", object: "执法检查发现问题整改督办", actor: "执法检查涉及群众", opponent: "敷衍整改的被检查部门", resource: "执法检查监督权", sticking: "检查结论与部门整改冲突", evaluation: "执法检查整改率", redline: "执法检查走过场不整改", robust: "公开检查报告并督办整改，得罪被检查部门", aggressive: "专题询问整改不力部门负责人", harmonious: "先整改群众急难问题，制度问题分期督办", delay: "维持报告等待部门自查", returnInfo: "整改完成、群众评价和部门反馈", quantity: "涉及一批执法检查问题" },
        { key: "special-inquiry", project: "npc-supervision", object: "专题询问与述职测评", actor: "关注部门工作的代表群众", opponent: "回避询问的部门负责人", resource: "专题询问监督权", sticking: "询问力度与部门配合冲突", evaluation: "专题询问问题整改率", redline: "专题询问预设答案走过场", robust: "直面问题开展专题询问测评，得罪部门负责人", aggressive: "通报述职测评不满意部门", harmonious: "先询问民生热点，整改承诺同步公开", delay: "暂缓询问等待材料齐全", returnInfo: "询问整改、测评结果和代表反馈", quantity: "涉及一批专题询问议题" },
        { key: "normative-review", project: "npc-supervision", object: "规范性文件备案审查", actor: "文件涉及群众企业", opponent: "出台违规文件的业务部门", resource: "备案审查监督权", sticking: "部门便利与文件合法冲突", evaluation: "规范性文件审查纠正率", redline: "规范性文件违法不纠正", robust: "审查纠正违法规范性文件，得罪业务部门", aggressive: "通报违法文件并责令废止", harmonious: "先暂停争议条款，文件修订同步审查", delay: "暂缓审查等待部门说明", returnInfo: "文件纠正、群众权益和部门反馈", quantity: "涉及一批规范性文件" },
        { key: "report-hearing", project: "npc-supervision", object: "专项工作报告审议意见落实", actor: "报告涉及群众", opponent: "审议意见落实不力的部门", resource: "专项报告审议监督", sticking: "报告成绩与实际问题冲突", evaluation: "审议意见落实率", redline: "专项报告审议走过场", robust: "审议报告并跟踪意见落实，得罪相关部门", aggressive: "通报审议意见落实不力部门", harmonious: "先落实民生审议意见，其余分期督办", delay: "维持审议等待部门汇报", returnInfo: "意见落实、群众评价和部门反馈", quantity: "涉及一批专项工作报告" },
        { key: "budget-review", project: "npc-budget", object: "预算草案审查与支出结构", actor: "纳税群众与代表", opponent: "要求预算审查放水的部门", resource: "预算审查批准权", sticking: "支出需求与财力约束冲突", evaluation: "预算审查意见采纳率", redline: "预算审查走过场违规支出", robust: "逐项审查预算支出结构，得罪相关部门", aggressive: "退回不合理预算安排并通报", harmonious: "先保民生刚性支出，非急需支出压减", delay: "暂缓审查等待财政说明", returnInfo: "预算批准、支出调整和代表反馈", quantity: "涉及年度预算草案审查" },
        { key: "final-accounts", project: "npc-budget", object: "决算审查与审计整改跟踪", actor: "纳税群众", opponent: "审计整改不力的预算单位", resource: "决算审查监督权", sticking: "决算数据与审计问题冲突", evaluation: "审计整改问题清零率", redline: "决算审查掩盖审计问题", robust: "审查决算并跟踪审计整改，得罪预算单位", aggressive: "通报审计整改不力单位", harmonious: "先整改资金问题，制度问题分期销号", delay: "维持决算等待整改汇报", returnInfo: "整改销号、资金追回和群众反馈", quantity: "涉及一批审计整改问题" },
        { key: "debt-supervision", project: "npc-budget", object: "政府债务限额与风险监督", actor: "纳税群众与代表", opponent: "要求突破债务限额的项目单位", resource: "债务限额审查批准权", sticking: "项目建设与债务风险冲突", evaluation: "政府债务风险监督覆盖率", redline: "突破债务限额违规举债", robust: "审查债务限额并监督风险化解，得罪项目单位", aggressive: "通报违规举债线索并退回方案", harmonious: "先保在建项目，新增债务严格审查", delay: "暂缓批准等待风险评估", returnInfo: "债务化解、项目进度和代表反馈", quantity: "涉及政府债务限额审查" },
        { key: "state-assets", project: "npc-budget", object: "国有资产管理报告审议", actor: "国有资产权益群众", opponent: "瞒报资产损失的国资单位", resource: "国有资产监督权", sticking: "资产经营与保值增值冲突", evaluation: "国有资产报告审议整改率", redline: "国有资产损失瞒报", robust: "审议国资报告并督办损失整改，得罪国资单位", aggressive: "通报国有资产流失线索", harmonious: "先核清资产家底，损失责任同步认定", delay: "维持报告等待资产清查", returnInfo: "资产清查、损失追回和代表反馈", quantity: "涉及年度国有资产报告" },
        { key: "proposal-handling", project: "npc-representative", object: "代表议案建议督办办结", actor: "提出议案建议的代表群众", opponent: "敷衍办理建议的承办部门", resource: "议案建议督办权", sticking: "建议质量与部门办理冲突", evaluation: "议案建议办结满意率", redline: "议案建议敷衍办理虚报办结", robust: "清单督办议案建议并回访代表，得罪承办部门", aggressive: "通报建议办理不力部门", harmonious: "先办民生急难建议，争议建议专题协商", delay: "继续交办等待部门回复", returnInfo: "建议办结、代表满意和群众受益", quantity: "涉及一批代表议案建议" },
        { key: "appointment-procedure", project: "npc-representative", object: "任免表决程序与任前审查", actor: "任免涉及干部群众", opponent: "要求任免暗箱操作的关系人", resource: "选举任免表决程序", sticking: "人事安排与程序规范冲突", evaluation: "任免程序规范率", redline: "任免表决暗箱操作干预代表", robust: "依法审查任免程序并公开表决，得罪关系人", aggressive: "通报干预任免表决行为", harmonious: "先审查任职资格，表决程序依法公开", delay: "暂缓表决等待材料齐全", returnInfo: "任免结果、程序公开和代表反馈", quantity: "涉及一批任免表决事项" },
        { key: "representative-contact", project: "npc-representative", object: "代表联络履职与联系群众", actor: "基层群众与代表", opponent: "阻挠代表联系群众的单位", resource: "代表联络站服务平台", sticking: "代表履职与单位配合冲突", evaluation: "代表联系群众覆盖率", redline: "干预代表履职联系群众", robust: "保障代表联络履职并收集群众意见，得罪阻挠单位", aggressive: "通报干预代表履职行为", harmonious: "先建联络站平台，代表活动分期组织", delay: "维持联络等待站点建设", returnInfo: "群众意见、代表履职和单位整改", quantity: "涉及全县代表联络站" },
        { key: "election-qualification", project: "npc-representative", object: "代表选举资格审查与补选", actor: "选民与代表候选人", opponent: "拉票贿选的关系人员", resource: "代表选举组织审查", sticking: "候选人竞争与选举公正冲突", evaluation: "代表选举程序规范率", redline: "代表选举拉票贿选干预", robust: "依法审查候选人资格并规范选举，得罪关系人员", aggressive: "通报拉票贿选并取消候选资格", harmonious: "先审查资格条件，选举程序公开透明", delay: "暂缓补选等待资格核查", returnInfo: "选举结果、选民参与和代表反馈", quantity: "涉及一批代表补选事项" }
      ]
    }

  };
  Object.keys(MC.LINE_PROFILES).forEach(function (line) {
    MC.LINE_PROFILES[line].matters = buildLineMatters(line, MC.LINE_PROFILES[line].domains, MC.LINE_PROFILES[line].toolbox);
  });
  /* 方案A抢救冲突文本并入条线池（gov/org/superv 为主，补三线 curated）。 */
  var RESCUED_BY_LINE = {};
  ((ST.content && ST.content.rescuedConflicts) || []).forEach(function (c) {
    var seed = { id: c.id, line: c.line, title: c.title, body: c.body,
      topic: c.title, conflict: c.body, curated: true, weight: 2, scale: 3, options: [],
      context: { object: c.title.split('：')[0], form: 'rescued-conflict',
        domain: 'rescued', decisionObject: c.title.split('：')[0] + '怎么定',
        sticking: '各方说法与实际落实对不上', deadlineText: '本月内' } };
    (RESCUED_BY_LINE[c.line] = RESCUED_BY_LINE[c.line] || []).push(seed);
  });
  MC.rescuedConflicts = RESCUED_BY_LINE;
  MC.lineMatters = function (line) {
    if (!MC.LINE_PROFILES[line]) return [];
    return MC.LINE_PROFILES[line].matters.concat(RESCUED_BY_LINE[line] || []);
  };
  MC.projectIdForBand = function (baseId, band) {
    return !band || band === 'county' ? baseId : baseId + '-' + band;
  };
  MC.ensureLineProjects = function (core, profile) {
    if (!profile || !profile.line || profile.line === '*') return [];
    var dual = MC.dualIdentityFor ? MC.dualIdentityFor(profile) : null;
    if (dual && MC.ensureLeadershipProjects) {
      /* 双重身份两本账并行：条线长项目按条线核验，班子全局项目
       * 按班子责任份额核验；乡镇/街道条线项目用基层落点，不把
       * 县局项目原样下放。 */
      var leadershipProjects = MC.ensureLeadershipProjects(core, profile);
      if (['town','street'].indexOf(dual.teamKind) >= 0 && MC.ensureGrassrootsLineProjects)
        return MC.ensureGrassrootsLineProjects(core, profile, dual).concat(leadershipProjects);
      var lineProjects = MC.ensureLineProjectsInner(core, profile);
      return lineProjects.concat(leadershipProjects);
    }
    if (MC.ensureLeadershipProjects && MC.isLeadershipProfile && MC.isLeadershipProfile(profile) &&
        (['party-chief','party-deputy'].indexOf(profile.seat) >= 0 ||
         (MC.teamKind && ['town','street'].indexOf(MC.teamKind(profile)) >= 0)))
      return MC.ensureLeadershipProjects(core, profile);
    /* 政府主官（县长/市长/省长/总理）的 gov 综合线与班子全局
     * 项目是同一份工作，只走班子账一份，不双份认定——旧口径下
     * 政府主官一任政绩约为书记两倍、总理约为主席两倍。 */
    if (profile.line === 'gov' && profile.scope === 'government' &&
        MC.ensureLeadershipProjects && MC.isLeadershipProfile &&
        MC.isLeadershipProfile(profile))
      return MC.ensureLeadershipProjects(core, profile);
    return MC.ensureLineProjectsInner(core, profile);
  };
  MC.ensureLineProjectsInner = function (core, profile) {
    var lp = MC.LINE_PROFILES[profile.line];
    if (!lp) {
      /* 非三线岗位也不能断政绩来源：按本线职责生成三项长周期工作，
       * 深度低于民政/司法/财政专线，但状态向量、节点与核验口径一致。 */
      var lineName = profile.lineName || profile.dept || profile.title || profile.line;
      var duties = String(profile.lineDuties || profile.duty || '核心职责').split(/[、，；]/).filter(Boolean);
      lp = { toolbox: { evaluation: profile.evaluation || (lineName + '年度考核、审计整改和服务对象反馈'),
          redlines: profile.redlines || profile.forbidden || ['程序合规', '资金合规', '数据真实'] },
        projects: [0, 1, 2].map(function (i) {
          return { id: profile.line + '-core-' + (i + 1),
            name: lineName + (duties[i] || ['核心职责提质', '服务监管体系完善', '风险治理'][i]) + '工程',
            impact: [30, 27, 24][i], responsibility: [0.62, 0.58, 0.54][i],
            owner: lineName + '承办单位', beneficiaries: '辖区服务对象与基层单位',
            nodeActions: ['按节点计划推进并公开质量口径', '收缩范围先保核心职责', '加码抢进度并接受反弹', '暂停等待条件成熟'],
            initial: { progress: 8 - i * 2, quality: 56 - i, legitimacy: 58 - i, support: 54 - i, risk: 16 + i } };
        }) };
    }
    var band = profile.band || 'county';
    var bandName = { town: '乡镇', street: '街道', county: '县级', city: '市级', province: '省级', central: '全国' }[band] || band;
    var responsibilityScale = { county: 1, city: 0.92, province: 0.84, central: 0.76 }[band] || 0.85;
    /* 三项目 impact 总量按层级归一：各线原始 impact 保留相对权重，
     * 总量拉齐到同一层级目标，跨线一任政绩差只来自打法与状态。 */
    var impactTotal = lp.projects.reduce(function (a, d) { return a + d.impact; }, 0) || 1;
    var impactScale = (MC.ACHIEVEMENT_SCALE.lineImpactTotal[band] || 112) / impactTotal;
    var projects = lp.projects.map(function (def) {
      var id = MC.projectIdForBand(def.id, band);
      var p = project(core, id);
      if (!p) {
        p = MC.newProject(id, band === 'county' ? def.name : bandName + def.name,
          Math.round(def.impact * impactScale * 10) / 10, profile.line, band);
        Object.assign(p, clone(def.initial || {}));
        p.baseProjectId = def.id; p.ownerName = def.owner; p.beneficiaries = def.beneficiaries;
        var seatScale = profile.seat === 'staff' ? 0.45 : /inner/.test(profile.seat || '') ? 0.6 :
          /deputy/.test(profile.seat || '') ? 0.78 : 1;
        p.responsibility = Math.round(def.responsibility * responsibilityScale * seatScale * 100) / 100;
        p.nodeActions = clone(def.nodeActions); p.evaluation = lp.toolbox.evaluation;
        p.redlines = clone(lp.toolbox.redlines); p.verifiedMilestones = [];
        p.verifiedProgress = p.progress || 0;
        p.postValueFactor = MC.postValueFactor(profile);
        p.postValueSignal = MC.postValueSignal(profile);
        core.projects.push(p);
      } else {
        p.baseProjectId = p.baseProjectId || def.id; p.ownerName = p.ownerName || def.owner;
        p.beneficiaries = p.beneficiaries || def.beneficiaries;
        p.nodeActions = p.nodeActions || clone(def.nodeActions);
        p.evaluation = p.evaluation || lp.toolbox.evaluation;
        p.redlines = p.redlines || clone(lp.toolbox.redlines);
        p.verifiedMilestones = p.verifiedMilestones || [];
        p.postValueFactor = MC.postValueFactor(profile);
        p.postValueSignal = MC.postValueSignal(profile);
      }
      return p;
    });
    /* 中央法检非领导/内设座位供给（2026-12-20 wang 裁定）：
     * 最高法/最高检 clerk 长期留在同一机关，首轮三项目办结或
     * 烂尾后没有新一轮长周期工作，32 年政绩停在折半门槛下。
     * 不再折门槛掩盖：无在建项目时接一轮程序性参与项目——
     * 审判/检察质效数据核验、审限羁押期限台账、文书公开与
     * 监督整改复核，只核程序与数据，不干预个案裁判或批捕
     * 起诉决定。参与份额低于主官项目，办结后可再接下一轮。 */
    var legalParticipationSeat = band === 'central' &&
      (profile.line === 'court' || profile.line === 'proc') &&
      (profile.seat === 'staff' || /inner/.test(profile.seat || ''));
    if (legalParticipationSeat) {
      var activeLegal = (core.projects || []).filter(function (p) {
        return p.line === profile.line && p.band === 'central' &&
          p.status === 'active' && !p.leadership;
      });
      var participation = (core.projects || []).filter(function (p) {
        return p.participation && p.line === profile.line && p.band === 'central';
      });
      if (!activeLegal.length) {
        var generation = Math.floor(participation.length / 2) + 2;
        var defs = profile.line === 'court' ? [
          { key: 'trial-quality', name: '全国审判质效数据核验与文书公开复核',
            impact: 40, responsibility: 0.20, owner: '最高人民法院审判管理部门',
            beneficiaries: '案件当事人与各级法院',
            nodeActions: ['逐项核审限发改与文书公开数据，不干预个案裁判',
              '先复核长期未结与公开差错台账', '集中通报数据造假与压案拖案',
              '维持现有核验节奏'],
            initial: { progress: 8, quality: 57, legitimacy: 68, support: 55, risk: 14, momentum: 54 } },
          { key: 'enforcement-ledger', name: '执行案款与审限台账专项复核',
            impact: 36, responsibility: 0.18, owner: '最高人民法院执行管理部门',
            beneficiaries: '申请执行人与各级法院',
            nodeActions: ['逐笔核案款发放与审限台账，不替代执行法官决定',
              '先清滞留案款与超审限清单', '集中通报截留案款与台账造假',
              '维持现有复核节奏'],
            initial: { progress: 12, quality: 56, legitimacy: 67, support: 54, risk: 15, momentum: 52 } }
        ] : [
          { key: 'prosecution-quality', name: '全国批捕起诉质量抽查与羁押期限复核',
            impact: 40, responsibility: 0.20, owner: '最高人民检察院案件管理部门',
            beneficiaries: '犯罪嫌疑人、被害人与各级检察院',
            nodeActions: ['抽查证据标准与羁押期限台账，不干预个案批捕起诉决定',
              '先复核超期羁押与捕后不诉清单', '集中通报带病起诉与期限台账造假',
              '维持现有抽查节奏'],
            initial: { progress: 8, quality: 57, legitimacy: 68, support: 55, risk: 14, momentum: 54 } },
          { key: 'supervision-rectification', name: '公益诉讼整改与法律监督数据核验',
            impact: 36, responsibility: 0.18, owner: '最高人民检察院法律监督部门',
            beneficiaries: '公益受益群众与各级检察院',
            nodeActions: ['逐项核监督建议整改与公益损害修复，不替代承办检察官决定',
              '先复核未整改监督建议清单', '集中通报监督走过场与整改造假',
              '维持现有核验节奏'],
            initial: { progress: 12, quality: 56, legitimacy: 67, support: 54, risk: 15, momentum: 52 } }
        ];
        defs.forEach(function (def) {
          var p = MC.newProject(profile.line + '-participation-central-g' +
            generation + '-' + def.key,
            def.name + '（第' + generation + '轮）',
            def.impact, profile.line, 'central');
          Object.assign(p, clone(def.initial));
          p.baseProjectId = profile.line + '-participation-' + def.key;
          p.participation = true; p.participationGeneration = generation;
          p.ownerName = def.owner; p.beneficiaries = def.beneficiaries;
          p.responsibility = def.responsibility;
          p.nodeActions = clone(def.nodeActions);
          p.evaluation = lp.toolbox.evaluation;
          p.redlines = clone(lp.toolbox.redlines);
          p.verifiedMilestones = []; p.verifiedProgress = p.progress || 0;
          p.postValueFactor = MC.postValueFactor(profile);
          p.postValueSignal = MC.postValueSignal(profile);
          core.projects.push(p); participation.push(p);
        });
      }
      projects = projects.concat(participation.filter(function (p) {
        return p.status === 'active';
      }));
    }
    return projects;
  };
  MC.runLineTerm = function (line, strategy, seed, months, options) {
    var s = {}; MC.init(s); var core = s.core2;
    var profileInput = { line: line, band: 'county', kind: 'chief',
      scope: line === 'gov' ? 'government' : 'department',
      signal: typeof options === 'string' ? options : options && options.signal,
      idle: !!(options && options.idle),
      sys: line === 'superv' ? 'disc' : line === 'court' ? 'court' : line === 'proc' ? 'procuratorate' : line === 'npc' ? 'peoplecongress' : ['org','prop','polaff','office','cyber','united','policy'].indexOf(line) >= 0 ? 'party' : 'gov' };
    var profile = MC.seatProfileFor(profileInput);
    core.month = 1; core.seatProfileId = profile.id; core.seatProfile = profile;
    MC.ensureLineProjects(core, profile);
    months = months || 36;
    for (var m = 1; m <= months; m++) {
      MC.handleInboxMonth(core, strategy, null);
      if (m < months) MC.advanceMonth(core, seed || 1);
      else { MC.advanceProjects(core, seed || 1); MC.closePerfYear(core); }
    }
    return {
      line: line, strategy: strategy, ledgers: core.ledgers, perfHistory: core.perfHistory,
      postValueSignal: MC.postValueSignal(profile),
      postValueFactor: MC.postValueFactor(profile),
      matters: core.matters.length,
      matterStatuses: core.matters.reduce(function (acc, x) { acc[x.status] = (acc[x.status] || 0) + 1; return acc; }, {}),
      pendingConsequences: core.consequences.filter(function (c) { return c.status === 'pending'; }).length,
      projects: core.projects.filter(function (p) { return p.band === 'county' && (line === 'gov' ? p.leadership : p.line === line && !p.leadership); }).map(function (p) {
        return { id: p.id, name: p.name, status: p.status, progress: Math.round(p.progress),
          quality: Math.round(p.quality), cost: Math.round(p.cost), debt: Math.round(p.debt),
          legitimacy: Math.round(p.legitimacy), support: Math.round(p.support),
          political: Math.round(p.political), demand: Math.round(p.demand), risk: Math.round(p.risk),
          responsibility: p.responsibility, completedMonth: p.completedMonth,
          achievementCredited: p.achievementCredited, verifiedMilestones: clone(p.verifiedMilestones || []) };
      }),
      achievementLedger: core.achievementLedger, riskEntries: core.riskLedger.length,
      ledgerEntries: core.ledgerEntries.length
    };
  };

  /* ---- 第4步：座位约束与旧模板种子适配 ----
   * 旧模板只提供 seedId/line/topic/conflict/actorsHint/projectHint/scale。
   * tier/decide/mods/startProject/旧选项骨架一律不进入新核心；选项、动词、
   * 资源、期限、紧急度、影响和结算效果由 seatProfile 与冲突规模生成。
   * 县民政8个种子是新核心手工种子，其策略效果作为 curated hint 保留，
   * 但仍必须通过同一座位禁区与升级门槛校验。 */
  function seatProfile(spec) {
    spec.lines = spec.lines || (spec.line ? [spec.line] : []);
    spec.resources = spec.resources || [];
    spec.verbs = spec.verbs || [];
    spec.forbidden = spec.forbidden || [];
    spec.escalationThreshold = spec.escalationThreshold || { minScale: 1, requiresAny: [] };
    /* 精力下限 3（2026-12-21 wang 真机茫然感）：科员/内设原精力 2，
     * 一件大事耗 2 就整月耗完，其余卡点开全是禁用选项，玩家没意识到
     * 精力概念就先撞墙。判断：不降大事耗点（大事顶两件普通事的取舍
     * 要保留），抬精力下限到 3——办完大事还剩 1 格办一件普通事，
     * 或办 3 件普通事。座位差异改由收件箱量（4/6/8）表达。 */
    spec.attention = Math.max(3, spec.attention || 3);
    if (!spec.inboxSize) {
      spec.inboxSize = spec.seat === 'staff' || spec.seat === 'inner-chief' ||
        /-inner$/.test(spec.seat || '') ? 4 :
        spec.seat === 'gov-chief' || spec.seat === 'party-chief' ? 8 : 6;
    }
    spec.returnCap = Math.floor(spec.inboxSize * 0.34);
    if (!spec.freshSeedCap) spec.freshSeedCap = Math.max(1, spec.inboxSize - spec.returnCap);
    return spec;
  }
  MC.SEAT_PROFILES = {
    'county-mca-chief': seatProfile({ id: 'county-mca-chief', title: '县民政局长', rank: '正科级',
      platform: 'department', system: 'gov', seat: 'department-chief', band: 'county', affairBand: 'county',
      line: 'mca', scope: 'department', jurisdiction: '全县民政条线',
      resources: ['民政专项资金', '救助与安置名额', '养老机构监管', '基层治理规则'],
      verbs: ['定名单', '调资金', '管机构', '定规则', '督办', '协调', '请示'],
      forbidden: ['管干部任免', '办纪律案件', '实施他线项目', '替社区街道处理日常个案', '直接核定社区收费', '决定社区书记人选'],
      escalationThreshold: { minScale: 3, requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk'] },
      attention: 3, crossLineRole: '核受益人' }),
    'county-head': seatProfile({ id: 'county-head', title: '县长', rank: '正处级',
      platform: 'territorial', system: 'gov', seat: 'gov-chief', band: 'county', affairBand: 'county',
      line: 'gov', lines: ['*'], scope: 'government', jurisdiction: '全县政府工作',
      resources: ['县级财政统筹', '政府部门分工', '重大项目推进', '属地协调'],
      verbs: ['统筹资金', '分配任务', '决定实施', '协调部门', '督办', '请示'],
      forbidden: ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
      escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'major-project', 'fiscal-risk', 'collective-complaint'] },
      attention: 4, crossLineRole: '统筹实施' }),
    'county-party-secretary': seatProfile({ id: 'county-party-secretary', title: '县委书记', rank: '正处级',
      platform: 'territorial', system: 'party', seat: 'party-chief', band: 'county', affairBand: 'county',
      line: 'party-lead', lines: ['*'], scope: 'committee', jurisdiction: '全县方向与干部队伍',
      resources: ['委员会常会议事', '干部任免建议与决定程序', '班子分工', '政治动员'],
      verbs: ['定方向', '管干部', '主持议事', '压实责任', '督办', '协调'],
      forbidden: ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'],
      escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'cadre', 'major-risk', 'direction'] },
      attention: 4, crossLineRole: '定方向并压实责任' }),
    'city-bureau-chief': seatProfile({ id: 'city-bureau-chief', title: '市局长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'department-chief', band: 'city', affairBand: 'city',
      line: 'mca', scope: 'department', jurisdiction: '全市民政条线',
      resources: ['市级条线资金分配', '区县考核口径', '市级试点', '督查通报'],
      verbs: ['分资金', '定口径', '压区县', '督查', '协调', '请示'],
      forbidden: ['直接决定一户待遇', '调动全市财政', '管区县干部任免', '实施他线项目'],
      escalationThreshold: { minScale: 4, requiresAny: ['cross-county', 'city-rule', 'city-funding', 'major-institution-risk'] },
      attention: 3, crossLineRole: '核受益范围与基层承接' }),
    'discipline-deputy': seatProfile({ id: 'discipline-deputy', title: '纪委副书记', rank: '正处级',
      platform: 'department', system: 'discipline', seat: 'discipline-deputy', band: 'city', affairBand: 'city',
      line: 'superv', scope: 'department', jurisdiction: '监督执纪与线索处置',
      resources: ['问题线索', '初核力量', '谈话函询', '纪律审查建议'],
      verbs: ['筛线索', '初核', '谈话函询', '提出处置建议', '督办整改'],
      forbidden: ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
      escalationThreshold: { minScale: 3, requiresAny: ['clue', 'discipline-risk', 'major-case'] },
      attention: 3, crossLineRole: '查责任线索' }),
    'provincial-division-chief': seatProfile({ id: 'provincial-division-chief', title: '省厅处长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'inner-chief', band: 'province', affairBand: 'province',
      line: 'mca', scope: 'inner', jurisdiction: '省厅分管业务处室',
      resources: ['政策草案', '资金分配建议', '试点方案', '督查清单'],
      verbs: ['拟政策口径', '提分配建议', '选试点建议', '督查', '请示', '协调'],
      forbidden: ['最终批准资金', '直接指挥县级个案', '决定市县干部', '替代厅长拍板'],
      escalationThreshold: { minScale: 3, requiresAny: ['province-rule', 'cross-city', 'policy'] },
      attention: 2, crossLineRole: '拟接口口径' }),
    'ministry-division-chief': seatProfile({ id: 'ministry-division-chief', title: '部委处长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'inner-chief', band: 'central', affairBand: 'central',
      line: 'mca', scope: 'inner', jurisdiction: '部委分管业务处室',
      resources: ['制度框架草案', '全国试点建议', '标准草案', '部省协调'],
      verbs: ['拟制度框架', '提试点建议', '拟标准', '协调部省', '请示'],
      forbidden: ['直接给县拨款', '指挥地方人事', '决定一户待遇', '替代部长拍板'],
      escalationThreshold: { minScale: 3, requiresAny: ['national-rule', 'cross-province', 'system-reform'] },
      attention: 2, crossLineRole: '拟全国接口标准' }),
    'street-director': seatProfile({ id: 'street-director', title: '街道主任', rank: '正科级',
      platform: 'street', system: 'gov', seat: 'territorial-chief', band: 'street', affairBand: 'town',
      line: 'gov', lines: ['*'], scope: 'territorial', jurisdiction: '街道辖区与社区',
      resources: ['社区网格', '属地协调', '救助初审', '物业与居民议事协调'],
      verbs: ['现场处置', '协调社区', '初审上报', '督办物业', '请示县级部门'],
      forbidden: ['定县级规则', '调县级专项资金', '决定救助待遇', '管干部任免'],
      escalationThreshold: { minScale: 1, requiresAny: [] },
      attention: 3, crossLineRole: '属地协调与初审' })
  };

  /* 座位对齐设定文档与岗位生成代码（docs/GLOBAL-SYSTEM-DESIGN.md、
   * L0-config/posts.js 建制表、deptprofiles 条线总册、office.describe）：
   * sys 五系统 + postSys 细分（disc/supervisory/court/procuratorate/police/
   * peoplecongress/party/gov）、orgClass 机关类、standing 入常、requires
   * 绑定兼任、boardSeat 组委会席位、条线 duties 共同决定座位约束，
   * 不只靠 8 个手写 profile。 */
  function lineProfile(line) {
    var DP = ST.cfg && ST.cfg.deptprofiles;
    return DP && DP.byId ? DP.byId(line) : null;
  }
  /* 真实落岗席位判定（审计阻断1）：sysCandidate 落岗只有裸标题
   * （主席/总理/主任/副总理/副主任/院长/书记/部长）+ seat/seatNo/
   * hats/highConfig。席位真源是这组字段：centralSeats 的 seat 形如
   * 'sys|dept|title|n'，副总理/民大副主任靠 seatNo 分席，第一席
   * 民大副主任靠 hats 政议局委员与 2/3/4 席区分，监察院长靠
   * sys=supervisory+hats 中央纪委第一副书记与中纪委书记区分。
   * 输入可以是 office.describe 结果或已 enrich 的 profile。 */
  function postSeatOf(x) {
    if (!x) return null;
    var seat = x.postSeat || x.seat;
    if (!seat || typeof seat !== 'string') return null;
    return (seat.indexOf('|') >= 0 || /^high-(county|city)-(standing|deputy)$/.test(seat) ||
      seat === 'province-linjiang-chief' || /^town-(economy|society)$/.test(seat) ||
      seat === 'central-org-retirees') ? seat : null;
  }
  MC.postSeatOf = postSeatOf;
  function centralRoleOf(x) {
    if (!x) return null;
    var seat = postSeatOf(x), parts = seat ? seat.split('|') : [];
    var sys = parts[0] || x.sys || x.system || '';
    var dept = parts[1] || x.dept || '';
    var title = parts[2] || x.title || '';
    var no = x.seatNo != null ? x.seatNo : (parts[3] ? Number(parts[3]) : null);
    var hats = x.hats || [];
    if (seat === 'province-linjiang-chief') return 'linjiang';
    if (x.band === 'province' && x.prov === '临江省' &&
        hats.indexOf('政议局委员') >= 0 && title === '书记') return 'linjiang';
    if (x.band !== 'central' && !(parts.length >= 3)) return null;
    if (sys === 'party' && dept === '中央委员会' && title === '主席') return 'chairman';
    if (sys === 'gov' && dept === '政务院' && title === '总理') return 'premier';
    if (sys === 'gov' && title === '副总理')
      return 'vp' + (no >= 1 && no <= 4 ? no : 1);
    if (sys === 'peoplecongress' && title === '主任') return 'npcChair';
    if (sys === 'peoplecongress' && title === '副主任') {
      if (no === 1 || hats.indexOf('政议局委员') >= 0) return 'npcVice';
      return 'npcVice' + (no >= 2 && no <= 4 ? no : 2);
    }
    if (sys === 'disc' && title === '书记') return 'superv';
    if ((sys === 'supervisory' && title === '院长') ||
        hats.indexOf('中央纪委第一副书记') >= 0)
      return 'supervVice';
    if (sys === 'party' && dept === '中央办公厅' && title === '主任') return 'office';
    if (sys === 'party' && dept === '中央组织部' && title === '部长') return 'org';
    if (sys === 'party' && dept === '中央宣传部' && title === '部长') return 'prop';
    if (sys === 'party' && dept === '中央统一战线工作部' && title === '部长') return 'united';
    if (sys === 'party' && dept === '中央政法委员会' && title === '书记') return 'polaff';
    if (title === '政务院秘书长' ||
        (hats.indexOf('政务委员') >= 0 && /政务院办公厅/.test(dept))) return 'govSecGen';
    if (sys === 'police' && title === '公安部部长') return 'police';
    if (sys === 'court' && title === '院长') return 'court';
    if (sys === 'procuratorate' && title === '检察长') return 'proc';
    return null;
  }
  MC.centralRoleOf = centralRoleOf;
  /* 中央席位玩家可见全称（与 teamRoleDefs 名册 title 同口径）。 */
  var CENTRAL_ROLE_TITLE = {
    chairman: '中央委员会主席', premier: '政议局常委兼总理',
    npcChair: '政议局常委兼全国民大常委会主任',
    superv: '政议局常委兼中央纪委书记',
    office: '政议局常委兼中央办公厅主任',
    vp1: '政议局委员兼副总理', vp2: '政议局委员兼副总理',
    vp3: '政议局委员兼副总理', vp4: '政议局委员兼副总理',
    org: '政议局委员兼中央组织部部长', prop: '政议局委员兼中央宣传部部长',
    united: '政议局委员兼中央统战部部长', polaff: '政议局委员兼中央政法委书记',
    npcVice: '政议局委员兼全国民大常委会副主任',
    npcVice2: '全国民大常委会副主任', npcVice3: '全国民大常委会副主任',
    npcVice4: '全国民大常委会副主任',
    linjiang: '政议局委员兼临江省委书记',
    supervVice: '中央纪委第一副书记兼国家监察院院长',
    govSecGen: '政务委员、政务院组委会成员兼政务院秘书长',
    police: '政务委员、政务院组委会成员兼公安部组委会书记、部长',
    court: '最高人民法院院长', proc: '最高人民检察院检察长'
  };
  MC.CENTRAL_ROLE_TITLE = CENTRAL_ROLE_TITLE;
  function enrichSeatProfile(profile, id) {
    if (!profile || !id) return profile;
    profile = clone(profile);
    var P = ST.cfg && ST.cfg.posts;
    var lp = lineProfile(profile.line || id.line);
    profile.sys = id.sys || profile.system;
    profile.system = profile.sys;
    profile.dept = id.dept || profile.dept || null;
    profile.title = id.title || profile.title;
    profile.standing = !!id.standing;
    profile.requires = id.requires ? clone(id.requires) : null;
    profile.committee = !!id.committee; profile.govHead = !!id.govHead;
    profile.core = typeof id.core === 'number' ? id.core : profile.core;
    profile.circle = typeof id.circle === 'number' ? id.circle : profile.circle;
    profile.signal = id.signal || profile.signal || null;
    profile.pv = typeof id.pv === 'number' ? id.pv : profile.pv;
    profile.idle = !!id.idle;
    profile.authority = id.authority || null;
    profile.duty = id.duty || null;
    /* 双重身份识别要保留岗位包信息：组织委员/副镇长分工/两办主任
     * 只看 sys+kind 会被压成泛化副职，班子角色就认不出来。 */
    profile.teamRole = id.teamRole || profile.teamRole || null;
    profile.portfolioLines = id.portfolioLines ? clone(id.portfolioLines) : profile.portfolioLines || null;
    profile.portfolio = id.portfolio || profile.portfolio || null;
    profile.areas = id.areas ? clone(id.areas) : profile.areas || null;
    profile.hats = id.hats ? clone(id.hats) : profile.hats || null;
    profile.gaopei = id.gaopei ? clone(id.gaopei) : profile.gaopei || null;
    profile.teamScenario = id.teamScenario ? clone(id.teamScenario) : profile.teamScenario || null;
    /* 真实落岗身份包（审计阻断1）：seat/seatNo/highConfig/deptName
     * 从 describe 透传进 profile，playerTeamRole/gaopeiFor 优先按
     * 席位判定；裸标题同步规范化为玩家可见全称（副总理第2席仍是
     * 政议局委员兼副总理，席位区分靠 teamRole=vp2 不靠标题）。 */
    profile.kind = id.kind || profile.kind || null;
    profile.postSeat = postSeatOf(id) || profile.postSeat || null;
    profile.seatNo = id.seatNo != null ? id.seatNo :
      (profile.seatNo != null ? profile.seatNo : null);
    profile.highConfig = id.highConfig ? clone(id.highConfig) :
      (profile.highConfig || null);
    profile.deptName = id.deptName || profile.deptName || profile.dept || null;
    profile.prov = id.prov || profile.prov || null;
    var placeOverride = null;
    var centralRole = centralRoleOf(Object.assign({}, id,
      { postSeat: profile.postSeat, seatNo: profile.seatNo, hats: profile.hats }));
    if (centralRole) {
      profile.teamRole = centralRole;
      profile.title = CENTRAL_ROLE_TITLE[centralRole] || profile.title;
      if (centralRole === 'linjiang') {
        profile.gaopei = { key: 'centralLinjiang', place: '临江省' };
        placeOverride = '临江省';
      }
    } else if (profile.highConfig && profile.highConfig.localBand) {
      var hcLocal = profile.highConfig.localBand;
      var hcKey = hcLocal === 'county' ?
        (profile.highConfig.seat === 'standing' ? 'cityStandingCounty' : 'cityViceCounty') :
        (profile.highConfig.seat === 'standing' ? 'provStandingCity' : 'provViceCity');
      var hcPlace = hcLocal === 'county' ? id.county : id.city;
      var hcUpper = hcKey === 'cityStandingCounty' ? '市委常委' :
        hcKey === 'cityViceCounty' ? '副市长' :
        hcKey === 'provStandingCity' ? '省委常委' : '副省长';
      profile.gaopei = { key: hcKey, place: hcPlace || null };
      if (hcPlace) {
        profile.title = hcUpper + '兼' + hcPlace + '委书记';
        placeOverride = hcPlace;
      }
    } else if (id.band === 'town' && id.sys === 'disc' && id.title === '书记') {
      profile.title = '镇纪委书记';
    } else if (id.band === 'town' && id.sys === 'police' && id.title === '所长') {
      profile.title = '派出所所长';
    } else if ((id.band === 'city' || id.band === 'province') &&
        id.title === '秘书长' && id.line === 'office') {
      /* 市/省委秘书长是常委席（secGen），不是办公厅主任（office）：
       * dept 形如临湖市委秘书长，标题规范化为市委/省委秘书长。 */
      profile.title = (id.band === 'city' ? '市委' : '省委') + '秘书长';
      profile.teamRole = 'secGen';
    }
    /* 属地是座位的一部分：同级平调换县/市/省，座位标识随属地变，
     * 旧属地未结事项移交继任者；生涯已用账在 core 上不随座位重置。
     * 高配属地按下级辖区（县委书记的属地是县，不是上级市）。 */
    profile.place = placeOverride || id.place || id.placeName || profile.place ||
      (id.band === 'province' ? id.prov : id.band === 'city' ? id.city :
       id.band === 'town' ? id.town : id.county) || null;
    if (profile.place && profile.id.indexOf('-place-') < 0)
      profile.id = profile.id + '-place-' + profile.place;
    profile.portfolioPlan = id.portfolioPlan ? clone(id.portfolioPlan) : profile.portfolioPlan || null;
    if (profile.teamScenario && profile.teamScenario.gaopeiKey)
      profile.id = profile.id + '-scenario-' + profile.teamScenario.gaopeiKey;
    if (profile.gaopei || /市委常委.*县委书记|副市长.*县委书记|省委常委.*市委书记|副省长.*市委书记|临江省委书记/.test(profile.title || ''))
      profile.id = profile.id + '-gaopei';
    if (P) {
      try { profile.orgClass = P.orgClassOf({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, deptName: id.dept }); } catch (e) {}
      try { profile.sysClass = P.sysOf({ title: id.title, deptName: id.dept, sys: id.sys }); } catch (e) {}
      try { profile.boardSeat = P.boardSeat({ kind: id.kind, title: id.title, band: id.band, sys: id.sys, deptName: id.dept }); } catch (e) {}
      try { profile.topChief = P.isTopChief({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, dept: id.dept }); } catch (e) {}
      try { var g = P.gradeOf({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, deptName: id.dept });
        if (g) { profile.baseLv = g.baseLv; profile.careerLv = g.careerLv; } } catch (e) {}
    }
    /* 职级口径对设定文档（F8/F9/F10）：书记 lv 按 BAND_LEAD
     * （县6/市8/省10），政府副职 lv7/lv9（入常与否同级，入常是
     * 政治地位不是升格）；高配是晋升，lv 实打实提升一格
     * （县委书记6→7、市委书记8→9），覆盖 gradeOf 对兼任标题的
     * 误判，晋升账记在 profile.promotion。 */
    var BAND_LEAD_LV = { town: 4, county: 6, city: 8, province: 10, central: 12 };
    var RANK_BY_LV = { 6: '正处级', 7: '副厅级', 8: '正厅级', 9: '副省部级', 10: '正省部级', 11: '副国级', 12: '正国级', 13: '正国级' };
    var gaopeiLv = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    if (gaopeiLv) {
      profile.baseLv = gaopeiLv.fromLv;
      profile.careerLv = gaopeiLv.toLv;
      profile.lv = gaopeiLv.toLv;
      profile.rank = gaopeiLv.toRank;
      profile.standing = !!gaopeiLv.standing;
      profile.promotion = clone(gaopeiLv.promotion);
    } else if (typeof id.lv === 'number' && id.lv > 0 && id.deptName) {
      /* 真实落岗职级是真源（describe 透传 s.lv/post.lv），不再按
       * 标题猜 lv11/lv12；合成座位输入无 lv 时走下面的标题口径。 */
      profile.baseLv = id.lv; profile.careerLv = id.lv; profile.lv = id.lv;
      if (RANK_BY_LV[id.lv]) profile.rank = RANK_BY_LV[id.lv];
      if (centralRole && ['chairman','premier','npcChair','superv','office']
          .indexOf(centralRole) >= 0) profile.standing = true;
    } else if (id.band === 'central' && /中央委员会主席/.test(profile.title || '')) {
      /* 主席 lv13 与常委 lv12 同为正国级，分工与决策权重不同，
       * 无晋升关系（F11）；lv 只记座位权重，不作晋升格。 */
      profile.baseLv = 13; profile.careerLv = 13; profile.lv = 13; profile.rank = '正国级';
    } else if (id.band === 'central' &&
        /政议局常委|总理|全国民大常委会主任|中央纪委书记|中央办公厅主任/.test(profile.title || '') &&
        !/副总理|副主任|第一副书记/.test(profile.title || '')) {
      profile.baseLv = 12; profile.careerLv = 12; profile.lv = 12; profile.rank = '正国级';
      profile.standing = true;
    } else if (id.band === 'central') {
      /* 政议局委员与其余 lv11 岗位（监察院院长、政务院秘书长、
       * 公安部长、两高主官、民大副主任）均为副国级。 */
      profile.baseLv = 11; profile.careerLv = 11; profile.lv = 11; profile.rank = '副国级';
    } else if (id.scope === 'committee' && (id.kind === 'chief' || id.kind === 'chair') &&
        BAND_LEAD_LV[id.band]) {
      profile.baseLv = BAND_LEAD_LV[id.band];
      profile.careerLv = BAND_LEAD_LV[id.band];
      profile.lv = BAND_LEAD_LV[id.band];
      if (RANK_BY_LV[profile.lv]) profile.rank = RANK_BY_LV[profile.lv];
    } else if (id.scope === 'government' && (id.kind === 'deputy' || id.kind === 'exec') &&
        BAND_LEAD_LV[id.band]) {
      profile.baseLv = BAND_LEAD_LV[id.band] - 1;
      profile.careerLv = BAND_LEAD_LV[id.band] - 1;
      profile.lv = BAND_LEAD_LV[id.band] - 1;
      if (RANK_BY_LV[profile.lv]) profile.rank = RANK_BY_LV[profile.lv];
    }
    if (lp) {
      profile.lineName = lp.name; profile.lineDuties = lp.duties;
      if (profile.jurisdiction && profile.jurisdiction.indexOf(id.line) >= 0)
        profile.jurisdiction = profile.jurisdiction.replace(id.line, lp.name);
      if (lp.duties && profile.resources.indexOf(lp.duties) < 0)
        profile.resources = profile.resources.concat([lp.duties]);
    }
    var toolboxProfile = MC.LINE_PROFILES && MC.LINE_PROFILES[profile.line || id.line];
    if (toolboxProfile) {
      var tb = toolboxProfile.toolbox;
      profile.lineName = toolboxProfile.name;
      profile.toolbox = clone(tb);
      profile.evaluation = tb.evaluation; profile.redlines = clone(tb.redlines);
      profile.opponents = clone(tb.opponents); profile.crossLineRole = tb.crossLineRole;
      tb.resources.forEach(function (r) { if (profile.resources.indexOf(r) < 0) profile.resources.unshift(r); });
      var seatKind = profile.seat || '';
      profile.verbs = clone(seatKind === 'staff' ? tb.staffVerbs :
        seatKind === 'inner-chief' || /-inner$/.test(seatKind) ? tb.innerVerbs :
        /deputy|exec/.test(seatKind) ? tb.deputyVerbs : tb.chiefVerbs);
      if (profile.band === 'city') profile.verbs = profile.verbs.map(function (v) {
        if (profile.sys !== 'gov') return v;
        return v.replace(/^定/, '分').replace('调资金', '分资金').replace('定名单', '定区县名单口径')
          .replace('定预算盘子', '分区县预算盘子').replace('定合法性口径', '定全市合法性口径');
      }).concat(['压区县', '督查通报']);
      if (profile.band === 'province') profile.verbs = profile.verbs.map(function (v) {
        if (/^请示/.test(v)) return '报领导请示';
        var core = v.replace(/^拟/, '').replace(/^定|^调|^管|^审|^控|^压/, '').replace(/口径$/, '');
        return (/chief$/.test(seatKind) ? '定省级' : '拟省级') + core + '口径';
      }).concat(['选试点市县', '督查', profile.sys === 'gov' ? '报厅领导' : '报领导']);
      if (profile.band === 'central') profile.verbs = profile.verbs.map(function (v) {
        if (/^请示/.test(v)) return '报领导请示';
        var core = v.replace(/^拟/, '').replace(/^定|^调|^管|^审|^控|^压/, '').replace(/规则$/, '');
        return (/chief$/.test(seatKind) ? '定全国' : '拟全国') + core + '规则';
      }).concat(['选试点省份', profile.sys === 'gov' ? '协调部省' : '协调中央地方',
        profile.sys === 'gov' ? '报部领导' : '报领导']);
      tb.redlines.forEach(function (r) {
        var forbidden = '触碰红线：' + r;
        if (profile.forbidden.indexOf(forbidden) < 0) profile.forbidden.push(forbidden);
      });
      if (profile.band === 'city') profile.jurisdiction = '全市' + toolboxProfile.name + '条线：' + (profile.sys === 'gov' ? '分区县资源、定执行口径、压考核责任' : '定区县执行口径、压考核责任');
      if (profile.band === 'province') profile.jurisdiction = '全省' + toolboxProfile.name + '条线：' + (profile.sys === 'gov' ? '拟分配公式、试点和督查口径' : '拟省级口径、试点和督查标准');
      if (profile.band === 'central') profile.jurisdiction = '全国' + toolboxProfile.name + '制度：拟规则、接口和试点省份';
    }
    if (profile.standing) {
      profile.attention = Math.min(4, (profile.attention || 3) + 1);
      if (profile.resources.indexOf('常会议事席位') < 0) profile.resources.push('常会议事席位');
    }
    if (profile.requires && profile.requires.post)
      profile.resources.push('绑定兼任：' + profile.requires.post);
    return seatProfile(profile);
  }
  MC.enrichSeatProfile = enrichSeatProfile;
  function specialSeatProfile(id) {
    var bandName = { town: '乡镇', street: '街道', county: '县级', city: '市级', province: '省级', central: '中央' }[id.band] || id.band;
    var kind = id.kind || 'staff', title = id.title || '';
    function mk(seat, verbs, forbidden, resources, attention, crossRole, lines) {
      return enrichSeatProfile(seatProfile({
        id: id.band + '-' + (id.line || id.sys) + '-' + seat, title: title || seat,
        rank: kind === 'chief' || kind === 'chair' ? '正职' : kind === 'exec' ? '常务副职' :
          kind === 'deputy' ? '副职' : kind === 'inner' ? '内设负责人' : '科员级',
        platform: id.territorial ? (id.platformType || 'township') : 'department',
        system: id.sys || 'gov', seat: seat, band: id.band,
        affairBand: id.affairBand || id.band, line: id.line, lines: lines || [id.line],
        scope: id.scope || 'department',
        jurisdiction: bandName + (id.dept || '') + '职责范围',
        resources: resources, verbs: verbs, forbidden: forbidden,
        escalationThreshold: { minScale: kind === 'staff' || kind === 'clerk' ? 1 :
          kind === 'inner' || kind === 'deputy' || kind === 'exec' ? 2 : 3,
          requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding',
            'major-institution-risk', 'clue', 'discipline-risk', 'major-case', 'county-wide'] },
        attention: attention, crossLineRole: crossRole }), id);
    }
    if (id.sys === 'disc' || id.sys === 'supervisory' || id.line === 'superv') {
      if (kind === 'chief') return mk('discipline-chief',
        ['定处置方向', '主持议事', '批准初核', '督办整改', '协调委员会'],
        ['替代主管部门定业务政策', '调拨业务资金', '实施业务项目', '绕过集体议事单独定处分'],
        ['问题线索', '监督执纪力量', '谈话函询', '纪律审查建议'], 4, '查责任线索');
      if (kind === 'inner') return mk('discipline-inner',
        ['核查线索', '谈话函询', '提出处置建议', '督办整改', '请示'],
        ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
        ['监察室核查力量', '问题线索', '证据材料'], 2, '查责任线索');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '核对证据', '拟稿', '汇报', '留痕', '请示'],
        ['决定处分', '承诺处置结果', '对外拍板', '实施业务项目'],
        ['线索台账', '核查记录'], 2, '查责任线索');
      return mk('discipline-deputy',
        ['筛线索', '初核', '谈话函询', '提出处置建议', '督办整改'],
        ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
        ['问题线索', '初核力量', '谈话函询', '纪律审查建议'], 3, '查责任线索');
    }
    if (id.sys === 'court' || id.line === 'court') {
      if (kind === 'chief') return mk('court-chief',
        ['主持审判委员会', '司法行政管理', '督办审判质效', '协调委员会政府'],
        ['干预个案裁判', '替代合议庭决定', '调拨财政资金', '管干部任免'],
        ['审判委员会', '审判管理', '司法行政'], 3, '审合法性');
      if (kind === 'inner') return mk('court-inner',
        ['组织庭审', '把关裁判文书', '拟审理方案', '请示审判委员会'],
        ['替代合议庭决定', '干预其他法官个案', '对外承诺裁判结果'],
        ['合议庭', '审判团队'], 2, '审合法性');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['审理辅助', '记录', '核对证据', '汇报', '留痕'],
        ['独立裁判', '承诺裁判结果', '对外拍板'],
        ['案件材料', '庭审记录'], 2, '审合法性');
      return mk('court-deputy',
        ['分管审判业务', '督办审判质效', '协调', '请示院长'],
        ['干预个案裁判', '替代合议庭决定', '管干部任免'],
        ['分管审判庭', '审判管理'], 3, '审合法性');
    }
    if (id.sys === 'procuratorate' || id.line === 'proc') {
      if (kind === 'chief') return mk('procuratorate-chief',
        ['主持检察委员会', '决定检察事项', '法律监督', '协调委员会政府'],
        ['替代法院裁判', '调拨财政资金', '管干部任免', '干预侦查个案细节'],
        ['检察委员会', '法律监督', '公益诉讼'], 3, '审合法性');
      if (kind === 'inner') return mk('procuratorate-inner',
        ['组织办案', '把关检察文书', '拟处理意见', '请示检察委员会'],
        ['替代检察委员会决定', '承诺处理结果', '对外拍板'],
        ['办案组', '检察业务'], 2, '审合法性');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['办案辅助', '核对证据', '拟稿', '汇报', '留痕'],
        ['独立决定检察事项', '承诺处理结果', '对外拍板'],
        ['案件材料', '检察记录'], 2, '审合法性');
      return mk('procuratorate-deputy',
        ['分管检察业务', '督办办案质效', '协调', '请示检察长'],
        ['替代法院裁判', '管干部任免', '单独决定重大检察事项'],
        ['分管检察部门', '法律监督'], 3, '审合法性');
    }
    if (id.sys === 'peoplecongress' || id.line === 'npc') {
      if (kind === 'chief' || kind === 'chair') return mk('npc-chief',
        ['主持常务委员会', '监督政府工作', '任免程序', '协调委员会'],
        ['替代政府实施项目', '直接拨付财政资金', '干预个案裁判', '替代委员会定方向'],
        ['常务委员会会议', '执法检查', '代表议案建议'], 3, '监督与任免程序');
      if (kind === 'inner') return mk('npc-inner',
        ['组织调研', '拟监督方案', '把关文稿', '请示常委会'],
        ['替代常委会决定', '直接拨款', '实施政府项目'],
        ['专门委员会', '调研材料'], 2, '监督与任免程序');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '拟稿', '汇报', '留痕', '请示'],
        ['决定监督结论', '承诺任免结果', '对外拍板'],
        ['代表联络', '会议材料'], 2, '监督与任免程序');
      return mk('npc-deputy',
        ['分管监督工作', '组织执法检查', '协调', '请示主任'],
        ['替代政府实施项目', '直接拨款', '干预个案裁判'],
        ['分管专门委员会', '执法检查'], 3, '监督与任免程序');
    }
    if (id.sys === 'police' || id.line === 'pub') {
      if (kind === 'chief') return mk('police-chief',
        ['指挥警务', '治安处置', '督办案件', '协调政府'],
        ['替代法院裁判', '替代检察决定', '管干部任免', '绕过预算程序拨款'],
        ['警力调度', '治安管理', '刑事侦查'], 4, '治安与侦查处置');
      if (kind === 'inner') return mk('police-inner',
        ['组织侦查', '现场处置', '拟行动方案', '请示局领导'],
        ['替代法院裁判', '承诺案件结果', '对外拍板'],
        ['支队警力', '案件材料'], 2, '治安与侦查处置');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '现场处置', '记录', '汇报', '留痕'],
        ['决定案件定性', '承诺处理结果', '对外拍板'],
        ['警情记录', '执法记录'], 2, '治安与侦查处置');
      return mk('police-deputy',
        ['分管警务', '督办案件', '协调', '请示局长'],
        ['替代法院裁判', '管干部任免', '单独决定重大警务行动'],
        ['分管警种', '治安管理'], 3, '治安与侦查处置');
    }
    if (id.sys === 'party' && id.scope !== 'committee') {
      var partyVerbs = {
        org: ['管干部程序', '组织考核', '提出任免建议', '督办组织建设'],
        prop: ['定宣传口径', '组织宣传', '舆情研判', '督办意识形态'],
        united: ['协调统战对象', '凝聚共识', '提出政策建议', '督办落实'],
        polaff: ['协调政法单位', '督办平安建设', '提出政法建议', '协调委员会'],
        office: ['统筹文电', '督办落实', '协调会议', '服务委员会决策'],
        policy: ['拟政策建议', '调研论证', '提出改革方案', '请示委员会'],
        cyber: ['网信监管', '舆情处置', '协调平台', '督办整改']
      }[id.line] || ['协调', '督办', '提方案', '请示委员会'];
      var partyForbidden = ['替代政府实施项目', '直接拨付财政资金', '干预个案裁判', '替代纪委办案'];
      if (kind === 'chief' || kind === 'chair')
        return mk('party-dept-chief', partyVerbs, partyForbidden,
          ['委员会工作部门职能', '常会议事接口', '督查督办'], 3, '协调委员会工作');
      if (kind === 'inner')
        return mk('party-dept-inner', ['分活', '把关', '拟方案', '督办', '请示'],
          partyForbidden.concat(['替代部长拍板']), ['内设科室', '业务把关'], 2, '协调委员会工作');
      if (kind === 'staff' || kind === 'clerk')
        return mk('staff', ['查清', '拟稿', '汇报', '留痕', '请示'],
          partyForbidden.concat(['对外拍板', '承诺人事结果']), ['承办材料', '请示报告'], 2, '协调委员会工作');
      return mk('party-dept-deputy', ['协调分管领域', '督办', '提方案', '请示部长'],
        partyForbidden.concat(['替代部长全局拍板']), ['分管业务', '协调会议'], 3, '协调委员会工作');
    }
    if (id.scope === 'committee' && /常委/.test(title) && kind !== 'chief' && kind !== 'chair') {
      return mk('standing-member',
        ['参与常会议事', '分管督办', '协调班子', '压实责任'],
        ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪'],
        ['常会议事席位', '分管领域'], 4, '定方向并压实责任', ['*']);
    }
    if (id.scope === 'committee' && (kind === 'deputy' || kind === 'exec')) {
      return mk('party-deputy',
        ['群团协调', '组织建设', '审核分管议题', '督办落实'],
        ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'],
        ['群团协调', '组织建设', '常会议事席位'], 4, '定方向并压实责任', ['*']);
    }
    if (id.scope === 'government' && kind === 'exec') {
      return mk('gov-exec',
        ['统筹财政', '协调部门', '督办重大项目', '请示主要领导'],
        ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
        ['财政统筹', '政府常务会议', '部门分工'], 4, '统筹实施', ['*']);
    }
    return null;
  }
  MC.specialSeatProfile = specialSeatProfile;

  function crossRoleForLine(line, band, seat) {
    if (line === 'fin') return band === 'central' ? '拟转移支付规则与全国资金接口' :
      band === 'province' ? '拟分配公式与绩效口径' :
      band === 'city' ? '审区县资金分配与配套比例' : '审预算来源与拨付条件';
    if (line === 'justice') return band === 'central' ? '拟全国合法性审查规则接口' :
      band === 'province' ? '拟合法性审查与执法监督口径' : '审合法性与执法边界';
    if (line === 'mca') return band === 'central' ? '拟救助养老全国接口标准' :
      band === 'province' ? '拟受益范围与基层承接口径' : '核受益范围与基层承接';
    if (line === 'org') return band === 'central' ? '拟全国干部工作规则接口' :
      band === 'province' ? '拟干部考核与编制口径' : '核干部程序、编制职数与考核责任';
    if (line === 'prop') return band === 'central' ? '拟全国宣传口径与阵地规则' :
      band === 'province' ? '拟省级宣传口径与阵地标准' : '定宣传口径与阵地边界';
    if (line === 'polaff') return band === 'central' ? '拟全国政法协调规则接口' :
      band === 'province' ? '拟省级平安建设与政法协调口径' : '协调政法单位与平安建设责任';
    if (line === 'office') return band === 'central' ? '拟全国委员会办公督查保密档案规则接口' :
      band === 'province' ? '拟省级文会督查与保密档案口径' : '核文稿会议程序、督办节点与保密档案边界';
    if (line === 'gov') return band === 'central' ? '拟全国政府统筹与重大事项接口' :
      band === 'province' ? '拟省级资源分配与市县统筹口径' : '定牵头部门、统筹资源与逾期责任';
    if (line === 'govOffice') return band === 'central' ? '拟全国政务运转公开与机关事务规则接口' :
      band === 'province' ? '拟省级政务督办公开口径' : '核政务运转程序、督办节点与公开信访边界';
    if (line === 'audit') return band === 'central' ? '拟全国审计监督与整改规则接口' :
      band === 'province' ? '拟省级审计计划与整改口径' :
      band === 'city' ? '分区县审计项目与整改盘子' : '审预算执行、资金绩效与整改证据';
    if (line === 'water') return band === 'central' ? '拟全国防洪供水与河湖采砂规则接口' :
      band === 'province' ? '拟省级水量调度与河湖治理口径' :
      band === 'city' ? '分区县防汛供水与采砂执法盘子' : '核防洪供水灌溉与河湖采砂承接';
    if (line === 'united') return band === 'central' ? '拟全国统战协商与民族宗教规则接口' :
      band === 'province' ? '拟省级代表人士与民族宗教口径' :
      band === 'city' ? '分区县统战协商与联谊服务盘子' : '核社会各界人士协商、民族宗教与民营经济联谊承接';
    if (line === 'policy') return band === 'central' ? '拟全国决策咨询与改革评估规则接口' :
      band === 'province' ? '拟省级重大调研与改革论证口径' :
      band === 'city' ? '分区县调研课题与改革试点盘子' : '核调研数据、改革方案与决策咨询证据';
    if (line === 'superv') return '查责任线索';
    if (line === 'dev') return band === 'central' ? '拟全国规划投资市场能源规则接口' :
      band === 'province' ? '拟省级投资市场能源分配口径' : '核规划项目投资边界、市场秩序与能源价格风险';
    if (line === 'tech') return band === 'central' ? '拟全国产业科技与知识产权规则接口' :
      band === 'province' ? '拟省级技改高新与科技项目口径' : '核产业技改、科技项目真实性与知识产权边界';
    if (line === 'fsr') return band === 'central' ? '拟全国金融监管与国有资产规则接口' :
      band === 'province' ? '拟省级金融风险与国资监管口径' : '核金融风险、国企债务与国有资产处置边界';
    if (line === 'tax') return band === 'central' ? '拟全国税收征管与退税规则接口' :
      band === 'province' ? '拟省级征管稽查与优惠口径' : '核税收政策、发票链条与企业真实经营边界';
    if (line === 'tobacco') return band === 'central' ? '拟全国烟草专卖与货源配给规则接口' :
      band === 'province' ? '拟省级专卖许可与市场整顿口径' : '核专卖许可、货源配给与零售市场秩序边界';
    if (line === 'mem') return band === 'central' ? '拟全国安全生产与应急救援规则接口' :
      band === 'province' ? '拟省级隐患治理与物资调拨口径' :
      band === 'city' ? '分区县隐患治理与救援布防盘子' : '核安全风险、隐患整改与应急承接';
    if (line === 'housing') return band === 'central' ? '拟全国房地产与城乡建设规则接口' :
      band === 'province' ? '拟省级保交房与建筑质量口径' :
      band === 'city' ? '分区县保交房改造与城管执法盘子' : '核建设安全、预售资金与属地承接';
    if (line === 'transport') return band === 'central' ? '拟全国交通运输与治超规则接口' :
      band === 'province' ? '拟省级公路养护与运输市场口径' :
      band === 'city' ? '分区县公路养护与客运货运盘子' : '核道路通行、运输承接与治超责任';
    if (line === 'agri') return band === 'central' ? '拟全国粮食生产与农村改革规则接口' :
      band === 'province' ? '拟省级粮食农田与集体资产口径' :
      band === 'city' ? '分区县粮食补贴与农田建设盘子' : '核粮食生产、耕地保护与集体承接';
    if (line === 'health') return band === 'central' ? '拟全国医保基金与公共卫生规则接口' :
      band === 'province' ? '拟省级医保结算与疾控监测口径' :
      band === 'city' ? '分区县医疗床位与医保基金盘子' : '核医疗承接、医保基金与疫情报告边界';
    if (line === 'hrss') return band === 'central' ? '拟全国社保待遇与就业规则接口' :
      band === 'province' ? '拟省级社保基金与职称评聘口径' :
      band === 'city' ? '分区县就业岗位与社保待遇盘子' : '核就业社保待遇、欠薪与劳动关系边界';
    if (line === 'pub') return band === 'central' ? '拟全国治安防控与执法规范规则接口' :
      band === 'province' ? '拟省级治安防控与案件侦查口径' :
      band === 'city' ? '分区县警力防控与重大案件盘子' : '核治安风险、案件证据与执法承接';
    if (line === 'culture') return band === 'central' ? '拟全国文物保护与文旅市场规则接口' :
      band === 'province' ? '拟省级文物修缮与景区承载口径' :
      band === 'city' ? '分区县文旅资源与市场秩序盘子' : '核文物保护、景区承载与宣传真实性边界';
    if (line === 'court') return band === 'central' ? '拟全国审判执行与司法公开规则接口' :
      band === 'province' ? '拟省级审判质效与执行攻坚口径' :
      band === 'city' ? '分区县审判执行与涉诉信访盘子' : '依法审判执行并守程序边界';
    if (line === 'proc') return band === 'central' ? '拟全国批捕起诉与法律监督规则接口' :
      band === 'province' ? '拟省级法律监督与公益诉讼口径' :
      band === 'city' ? '分区县批捕起诉与公益诉讼盘子' : '依法批捕起诉与法律监督';
    if (line === 'cyber') return band === 'central' ? '拟全国网络舆情平台与数据安全规则接口' :
      band === 'province' ? '拟省级舆情转办与平台治理口径' :
      band === 'city' ? '分区县舆情处置与平台整改盘子' : '核舆情事实、平台责任与数据安全边界';
    if (line === 'edu') return band === 'central' ? '拟全国学位教师与体育青年规则接口' :
      band === 'province' ? '拟省级招生教师与校园安全口径' :
      band === 'city' ? '分区县学位教师与体育青年盘子' : '核学位教师校园安全与体育青年承接';
    if (line === 'power') return band === 'central' ? '拟全国供电可靠性与业扩接电规则接口' :
      band === 'province' ? '拟省级负荷调度与农网改造口径' :
      band === 'city' ? '分区县保供电与业扩接电盘子' : '核供电容量、接电时限与保电承接';
    if (line === 'data') return band === 'central' ? '拟全国统计调查与数据共享规则接口' :
      band === 'province' ? '拟省级普查调查与数据质量口径' :
      band === 'city' ? '分区县普查样本与直报核查盘子' : '核统计口径、数据质量与共享授权边界';
    if (line === 'natres') return band === 'central' ? '拟全国土地矿产与不动产登记规则接口' :
      band === 'province' ? '拟省级用地指标与耕地保护口径' :
      band === 'city' ? '分区县供地指标与登记化解盘子' : '核用地指标、耕地占补与规划用途边界';
    if (line === 'mee') return band === 'central' ? '拟全国环评许可与污染防治规则接口' :
      band === 'province' ? '拟省级总量指标与督察整改口径' :
      band === 'city' ? '分区县污染治理与环评许可盘子' : '核环评准入、排污许可与污染治理承接';
    if (line === 'npc') return band === 'central' ? '拟全国监督审查与代表工作规则接口' :
      band === 'province' ? '拟省级执法检查与预算审查口径' :
      band === 'city' ? '分区县监督议题与议案建议盘子' : '核监督程序、预算审查与代表议案建议承接';
    return seat === 'inner-chief' ? '拟接口口径' : '协调接口';
  }
  MC.crossRoleForLine = crossRoleForLine;
  MC.seatProfileFor = function (input) {
    if (!input) return MC.SEAT_PROFILES['county-mca-chief'];
    if (typeof input === 'string') return MC.SEAT_PROFILES[input] || null;
    if (input.seat && input.verbs && input.forbidden) return seatProfile(clone(input));
    if (input.id && MC.SEAT_PROFILES[input.id]) return MC.SEAT_PROFILES[input.id];
    if (input.seatProfileId && MC.SEAT_PROFILES[input.seatProfileId]) return MC.SEAT_PROFILES[input.seatProfileId];
    var id = input.line && input.band && input.kind ? input : null;
    if (!id && input.post && ST.svc.office) id = ST.svc.office.describe(input);
    if (id) {
      /* 镇纪委书记/派出所所长/街道纪工委/街道民大工委是班子成员
       * 兼专线主官，不是属地主官（审计阻断1）：territorial 平台
       * 只决定班子层级，座位约束走各自专线 profile。 */
      if ((id.territorial || id.platformType === 'street' || id.platformType === 'township') &&
          ['disc','supervisory','police','peoplecongress','court','procuratorate']
            .indexOf(id.sys) >= 0) {
        var terrSpecial = specialSeatProfile(id);
        if (terrSpecial) return terrSpecial;
      }
      if ((id.territorial || id.platformType === 'street' || id.platformType === 'township') &&
          id.scope !== 'department') {
        var terrChief0 = id.kind === 'chief' || id.kind === 'chair';
        var terrStaff = id.kind === 'staff' || id.kind === 'clerk';
        return enrichSeatProfile(seatProfile({ id: 'territorial-' + (id.platformType || 'township') + '-' + id.band + '-' + id.kind + '-' + (id.sys || 'gov'),
          title: id.title || '属地岗位', rank: terrChief0 ? '正科级' : terrStaff ? '科员级' : '副科级',
          platform: id.platformType || 'township', system: id.sys || 'gov',
          seat: terrChief0 ? 'territorial-chief' : terrStaff ? 'staff' : 'territorial-deputy',
          band: id.platformType === 'street' ? 'street' : id.band, affairBand: 'town',
          line: 'gov', lines: ['*'], scope: id.scope || 'territorial',
          jurisdiction: id.platformType === 'street' ? '街道辖区、社区与网格' : '乡镇辖区、村与集镇',
          resources: id.platformType === 'street' ?
            ['社区网格', '物业协调', '救助初审', '辖区单位协调', '上报县级部门'] :
            ['村干部队伍', '镇财政与项目', '土地与集镇建设', '信访调解', '县级考核对接'],
          verbs: terrChief0 ? (id.sys === 'party' ? ['定方向', '管干部', '主持会议', '压实责任', '督办'] :
              ['定盘子', '分任务', '现场指挥', '协调部门', '督办']) :
            terrStaff ? ['查清', '初审', '汇报', '留痕', '请示'] : ['分片包村', '督办', '协调', '上报'],
          forbidden: id.platformType === 'street' ?
            ['定县级规则', '调县级专项资金', '决定救助待遇', '直接执法处罚'] :
            ['定县级规则', '决定县级干部任免', '绕过预算拨款', '替代村级自治决策'],
          escalationThreshold: { minScale: 1, requiresAny: [] },
          attention: terrChief0 ? 3 : 2, crossLineRole: '属地协调与初审' }), id);
      }
      var special = specialSeatProfile(id);
      if (special) return special;
      if (id.platformType === 'street' && id.kind === 'chief') return enrichSeatProfile(MC.SEAT_PROFILES['street-director'], id);
      if (id.line === 'mca' && id.band === 'county' && id.kind === 'chief' && id.scope === 'department')
        return enrichSeatProfile(MC.SEAT_PROFILES['county-mca-chief'], id);
      if (id.scope === 'government' && id.kind === 'chief' && id.band === 'county') return enrichSeatProfile(MC.SEAT_PROFILES['county-head'], id);
      if (id.scope === 'committee' && id.kind === 'chief' && id.band === 'county') return enrichSeatProfile(MC.SEAT_PROFILES['county-party-secretary'], id);
      if (id.line === 'superv' && (id.kind === 'deputy' || id.kind === 'exec')) return enrichSeatProfile(MC.SEAT_PROFILES['discipline-deputy'], id);
      if (id.band === 'city' && id.kind === 'chief' && id.scope === 'department') {
        var city = clone(MC.SEAT_PROFILES['city-bureau-chief']);
        city.line = id.line; city.lines = [id.line]; city.jurisdiction = '全市' + id.line + '条线'; city.crossLineRole = crossRoleForLine(id.line, 'city', 'department-chief');
        return enrichSeatProfile(seatProfile(city), id);
      }
      if (id.band === 'province' && id.scope === 'inner') {
        var prov = clone(MC.SEAT_PROFILES['provincial-division-chief']);
        prov.line = id.line; prov.lines = [id.line]; prov.crossLineRole = crossRoleForLine(id.line, 'province', 'inner-chief'); return enrichSeatProfile(seatProfile(prov), id);
      }
      if (id.band === 'central' && id.scope === 'inner') {
        var central = clone(MC.SEAT_PROFILES['ministry-division-chief']);
        central.line = id.line; central.lines = [id.line]; central.crossLineRole = crossRoleForLine(id.line, 'central', 'inner-chief'); return enrichSeatProfile(seatProfile(central), id);
      }
      /* 第5步：通用座位——副职/内设/科员/属地/政府与委员会班子都生成座位约束，
       * 不再只有县民政局长有 profile。attention 决定月度议程容量。 */
      var bandName = { town: '乡镇', street: '街道', county: '县级', city: '市级', province: '省级', central: '中央' }[id.band] || id.band;
      var crossRole = crossRoleForLine(id.line, id.band, id.kind === 'inner' ? 'inner-chief' : 'department-chief');
      if (id.territorial || id.platformType === 'street' || id.platformType === 'township') {
        var terrChief = id.kind === 'chief' || id.kind === 'chair';
        return enrichSeatProfile(seatProfile({ id: 'territorial-' + id.band + '-' + id.kind, title: id.title || '属地岗位',
          rank: terrChief ? '正科级' : '科员级', platform: id.platformType || 'township', system: id.sys || 'gov',
          seat: terrChief ? 'territorial-chief' : id.kind === 'staff' || id.kind === 'clerk' ? 'staff' : 'territorial-deputy',
          band: id.band, affairBand: 'town', line: 'gov', lines: ['*'], scope: id.scope || 'territorial',
          jurisdiction: '属地辖区与社区（' + bandName + '）',
          resources: ['社区网格', '属地协调', '救助初审', '居民议事协调'],
          verbs: terrChief ? ['现场处置', '协调社区', '初审上报', '督办物业', '请示县级部门'] :
            id.kind === 'staff' || id.kind === 'clerk' ? ['查清', '初审', '汇报', '留痕', '请示'] :
            ['分片协调', '督办社区', '初审上报', '请示'],
          forbidden: ['定县级规则', '调县级专项资金', '决定救助待遇', '管干部任免', '实施他线项目'],
          escalationThreshold: { minScale: 1, requiresAny: [] },
          attention: terrChief ? 3 : 2, crossLineRole: '属地协调与初审' }), id);
      }
      if (id.scope === 'committee' || id.scope === 'government') {
        var isParty = id.scope === 'committee';
        return enrichSeatProfile(seatProfile({ id: (isParty ? 'party' : 'gov') + '-' + id.band + '-' + id.kind,
          title: id.title || (isParty ? '委员会领导' : '政府领导'), rank: '领导班子',
          platform: 'territorial', system: id.sys || (isParty ? 'party' : 'gov'),
          seat: isParty ? (id.kind === 'chief' || id.kind === 'chair' ? 'party-chief' : 'party-deputy') :
            (id.kind === 'chief' ? 'gov-chief' : 'gov-deputy'),
          band: id.band, affairBand: id.affairBand || id.band, line: isParty ? 'party-lead' : 'gov',
          lines: ['*'], scope: id.scope, jurisdiction: bandName + (isParty ? '方向与干部队伍' : '政府工作'),
          resources: isParty ? ['委员会议事', '干部工作程序', '班子分工', '政治动员'] :
            ['财政统筹', '部门分工', '重大项目推进', '属地协调'],
          verbs: isParty ? ['定方向', '管干部', '主持议事', '压实责任', '督办', '协调'] :
            ['统筹资金', '分配任务', '决定实施', '协调部门', '督办', '请示'],
          forbidden: isParty ? ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'] :
            ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
          escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'major-project', 'fiscal-risk', 'collective-complaint', 'cadre', 'major-risk', 'direction'] },
          attention: id.kind === 'chief' || id.kind === 'chair' ? 4 : 3,
          crossLineRole: isParty ? '定方向并压实责任' : '统筹实施' }), id);
      }
      if (id.kind === 'staff' || id.kind === 'clerk' || id.scope === 'staff') {
        return enrichSeatProfile(seatProfile({ id: id.band + '-' + id.line + '-staff', title: id.title || '科员',
          rank: '科员级', platform: 'department', system: id.sys || 'gov', seat: 'staff',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'staff',
          jurisdiction: bandName + id.line + '条线承办环节',
          resources: ['承办台账', '核查记录', '请示报告'],
          verbs: ['查清', '核对', '拟稿', '汇报', '留痕', '请示'],
          forbidden: ['决定待遇', '调动资金', '承诺名额', '对外拍板', '管干部任免', '实施他线项目'],
          escalationThreshold: { minScale: 1, requiresAny: [] }, attention: 2, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'inner' || id.scope === 'inner') {
        return enrichSeatProfile(seatProfile({ id: id.band + '-' + id.line + '-inner', title: id.title || '内设负责人',
          rank: '内设负责人', platform: 'department', system: id.sys || 'gov', seat: 'inner-chief',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'inner',
          jurisdiction: bandName + id.line + '条线内设科室',
          resources: ['科室分工', '业务把关', '方案草案', '督查清单'],
          verbs: id.band === 'central' ? ['拟制度框架', '提试点建议', '拟标准', '协调部省', '请示'] :
            id.band === 'province' ? ['拟政策口径', '提分配建议', '选试点建议', '督查', '请示', '协调'] :
            ['分活', '把关', '拟方案', '督办', '请示', '协调'],
          forbidden: ['最终拍板', '跨部门调钱', '决定干部任免', '替代主官决定', '实施他线项目'],
          escalationThreshold: { minScale: id.band === 'county' || id.band === 'town' ? 2 : 3,
            requiresAny: ['province-rule', 'cross-city', 'policy', 'national-rule', 'cross-province', 'system-reform', 'county-rule'] },
          attention: 2, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'deputy' || id.kind === 'exec') {
        return enrichSeatProfile(seatProfile({ id: id.band + '-' + id.line + '-deputy', title: id.title || '部门副职',
          rank: '副职', platform: 'department', system: id.sys || 'gov', seat: 'department-deputy',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'department',
          jurisdiction: bandName + id.line + '条线分管领域',
          resources: ['分管业务', '协调会议', '督办通报', '方案建议'],
          verbs: ['协调', '督办', '提方案', '分管处置', '请示', '汇报'],
          forbidden: ['替代主官全局拍板', '管干部任免', '办纪律案件', '实施他线项目', '绕过主官调钱'],
          escalationThreshold: { minScale: 2, requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk'] },
          attention: 3, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'chief' && id.scope === 'department') {
        return enrichSeatProfile(seatProfile({ id: id.band + '-' + id.line + '-chief', title: id.title || '部门主官',
          rank: id.band === 'county' ? '正科级' : '正处级', platform: 'department', system: id.sys || 'gov',
          seat: 'department-chief', band: id.band, affairBand: id.affairBand || id.band, line: id.line,
          scope: 'department', jurisdiction: id.band + '级' + id.line + '条线',
          resources: ['资金与名额', '机构监管', '规则执行'],
          verbs: ['定方案', '调资源', '督办', '协调', '请示'],
          forbidden: ['管干部任免', '办纪律案件', '实施他线项目', '替基层处理日常个案'],
          escalationThreshold: { minScale: id.band === 'county' ? 3 : 4,
            requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk', 'cross-county', 'city-rule', 'city-funding'] },
          attention: 3,
          crossLineRole: crossRole }), id);
      }
    }
    if (input.line && input.band && (!input.kind || !input.scope)) {
      return MC.seatProfileFor({ line: input.line, band: input.band, kind: input.kind || 'chief',
        scope: input.scope || 'department', sys: input.system || input.sys || 'gov', title: input.title });
    }
    return null;
  };

  var MCA_SEED_META = {
    'care-night': { scale: 3, flags: ['major-institution-risk', 'collective-complaint'], projectId: 'mca-care' },
    'relief-list': { scale: 3, flags: ['county-rule', 'county-funding'], projectId: 'mca-relief' },
    'community-rule': { scale: 3, flags: ['cross-township', 'collective-complaint', 'county-rule'], projectId: 'mca-community' },
    'funding': { scale: 4, flags: ['county-funding'], projectId: 'mca-care' },
    'funeral-fee': { scale: 3, flags: ['collective-complaint', 'major-institution-risk'], projectId: 'mca-community' },
    'veteran-post': { scale: 3, flags: ['county-rule'], projectId: 'mca-relief' },
    'shelter-rain': { scale: 4, flags: ['cross-township', 'major-institution-risk'], projectId: 'mca-community' },
    'adoption-backlog': { scale: 3, flags: ['cross-township', 'county-rule'], projectId: 'mca-relief' }
  };
  /* 填充文本不进入新 Matter 正文：占位符、职责样板、材料份数/工作日/原件缺页/
   * 台账销号等伪具体填充句整句剔除，只留冲突本身。 */
  var FILLER_RE = /原件|缺页|个工作日|份材料|销号|台账|依据：|边界：|职责：|催办|不同意见交给|只决定自身职责|跨机关事项商请|专业许可和预算调整|主责机关收到风险报告|支持与反馈|按县级分工衔接/;
  function cleanSeedText(text) {
    var cleaned = String(text || '')
      .replace(/\{[^}]+\}/g, '有关方面')
      .replace(/本机关拟实施/g, '有关项目拟实施')
      .replace(/本机关承办单位与同级协作机关/g, '承办单位')
      .replace(/本机关/g, '局里')
      .replace(/职责：[^。\n]*(。|\n|$)/g, '');
    cleaned = cleaned.split(/(?<=[。；\n])/).filter(function (sentence) {
      return sentence.trim() && !FILLER_RE.test(sentence);
    }).join('');
    return cleaned.replace(/\s+/g, ' ').trim();
  }
  MC.cleanSeedText = cleanSeedText;
  function projectForSeed(line, text) {
    if (!MC.LINE_PROFILES || !MC.LINE_PROFILES[line]) return null;
    var rules = {
      mca: [[/养老|照护|床位|护理/, 'mca-care'], [/救助|低保|特困|残疾|儿童|妇女|退役|慈善|收养|婚姻/, 'mca-relief'],
        [/社区|基层|议事|社会组织|殡葬|区划|地名|福彩/, 'mca-community']],
      justice: [[/复议|应诉|诉讼|合法性|执法|规范性文件|备案|法治政府/, 'justice-reconsideration'],
        [/法律援助|公共法律|调解|律师|公证|鉴定|普法/, 'justice-legal-service'],
        [/社区矫正|安置帮教|戒毒|出所|监狱/, 'justice-corrections']],
      fin: [[/债务|债券|融资|担保|展期/, 'fin-debt'],
        [/国库|库款|支付|采购|非税|票据|应急支出/, 'fin-treasury'],
        [/预算|绩效|决算|资产|社保基金|转移支付|财政出资|会计/, 'fin-budget']],
      org: [[/编制|职数|机构|增编|超编|混编/, 'org-establishment'],
        [/考核|基层组织|组织经费|软弱涣散|提醒函询/, 'org-evaluation'],
        [/干部|任免|考察|提拔|公务员|招录|调配|档案|人才|轮岗|培训|挂职|个人有关事项/, 'org-cadre']],
      prop: [[/出版|版权|盗版|广播|电视|播出|发行/, 'prop-publishing'],
        [/意识形态|文化|精品|基层文化|阵地责任/, 'prop-culture'],
        [/舆情|宣传|新闻|发布|谣言|自媒体|对外|应急信息/, 'prop-public-opinion']],
      polaff: [[/队伍|教育整顿|执法司法|衔接|监督协调|重大疑难案件/, 'polaff-team'],
        [/维稳|群体性|政治安全|应急|治安综合/, 'polaff-stability'],
        [/平安|信访|矛盾|治安|网格|扫黑|未成年人|调解体系/, 'polaff-safety']],
      office: [[/社会工作|志愿|社会组织|基层治理|基层减负/, 'office-social'],
        [/督查|督办|保密|档案|批示件|销号/, 'office-supervision'],
        [/文稿|会议|日程|用印|值守|信息报送|纪要/, 'office-service']],
      gov: [[/财政|资金|债务|土地|能耗|安全|应急|资产|担保/, 'gov-risk'],
        [/民生|教育|医疗|养老|救助|住房|就业/, 'gov-livelihood'],
        [/项目|招商|改革|营商|跨部门|交办|统筹|协调/, 'gov-coordination']],
      govOffice: [[/信访|公开|热线|督办|工单/, 'govOffice-supervision'],
        [/机关事务|用房|车辆|接待|窗口|保障/, 'govOffice-service'],
        [/会议|公文|值守|信息|日程|运转/, 'govOffice-operation']],
      dev: [[/能源|价格|粮|储备|保供|必需品/, 'dev-energy'],
        [/商务|外贸|外资|消费|市场|经营主体|食品|药品|特种设备|信用/, 'dev-market'],
        [/规划|项目|投资|审批|核准|备案|产能|产业/, 'dev-planning']],
      tech: [[/知识产权|专利|侵权|商标|版权|无线电|频率|台站/, 'tech-ip'],
        [/科技|科研|成果|高新|创新平台|研发/, 'tech-innovation'],
        [/技改|产业|专精特新|中小企业|工业互联网|清欠/, 'tech-industry']],
      fsr: [[/资产|产权|资本收益|盘活|处置|清查/, 'fsr-assets'],
        [/国企|国有企业|僵尸|负责人考核|混改|重组/, 'fsr-soe'],
        [/金融|集资|担保|小贷|风险处置/, 'fsr-risk']],
      tax: [[/稽查|虚开|发票|偷逃|骗税|注销清算/, 'tax-compliance'],
        [/退税|优惠|减税|个税|信用|纳税服务/, 'tax-service'],
        [/征收|税源|欠税|社保费|组织收入/, 'tax-collection']],
      tobacco: [[/烟叶|烟农|种植|收购/, 'tobacco-leaf'],
        [/假烟|走私|货源|配给|非法流通|价格|市场检查/, 'tobacco-market'],
        [/许可|零售户|档位|未成年人|无证经营/, 'tobacco-monopoly']],
      mem: [[/物资|储备|救援|消防|值班|信息报告|队伍/, 'mem-rescue'],
        [/防汛|防灾|避险|转移|地质灾害|森林防火|预案|演练|救灾/, 'mem-disaster'],
        [/安全生产|隐患|事故|危化|矿山|执法|停产|危险源/, 'mem-safety']],
      housing: [[/老旧小区|市政|供水|燃气|物业|维修资金|道路桥梁/, 'housing-renewal'],
        [/建筑|施工|质量|城管|占道|违法建设|违建/, 'housing-quality'],
        [/房地产|预售|烂尾|保交房|保障性住房|楼盘|业主/, 'housing-delivery']],
      transport: [[/客运|公交|班线|站场|乘客|农村出行/, 'transport-passenger'],
        [/货运|治超|超限|超载|非法营运|危险货物|营运许可/, 'transport-freight'],
        [/公路|道路|桥梁|养护|路政|农村公路/, 'transport-road']],
      agri: [[/宅基地|集体|建房|人居环境|发包/, 'agri-collective'],
        [/农机|农产品|质量安全|动物防疫|畜禽|养殖/, 'agri-quality'],
        [/粮食|农田|耕地|补贴|种子|化肥|农资|种植/, 'agri-grain']],
      court: [[/执行|案款|查封|冻结|被执行人|保全/, 'court-enforcement'],
        [/立案|诉讼服务|调解|信访|申诉|司法救助|陪审/, 'court-access'],
        [/审判|裁判|庭审|审限|合议庭|文书|上诉|发改/, 'court-trial']],
      proc: [[/公益诉讼|未成年|未检|司法救助|控告申诉/, 'proc-public'],
        [/监督|立案监督|侦查活动|审判监督|抗诉|刑罚执行|社区矫正/, 'proc-supervision'],
        [/批捕|逮捕|起诉|公诉|羁押|证据|退回补充侦查/, 'proc-prosecution']],
      cyber: [[/数据|个人信息|网络安全|信息化|政务数据/, 'cyber-data'],
        [/平台|自媒体|网站|账号|未成年人网络|备案/, 'cyber-platform'],
        [/舆情|谣言|删帖|网络暴力|辟谣|舆论/, 'cyber-opinion']],
      audit: [[/整改|销号|回头看|成果运用|问责建议|审计计划/, 'audit-rectification'],
        [/经济责任|责任定性|重大决策|线索移送|取证|异议/, 'audit-responsibility'],
        [/预算|专项资金|政府投资|超概算|采购|资产处置|结转结余/, 'audit-budget']],
      water: [[/采砂|岸线|行洪|生态流量|小水电|水土保持|河湖/, 'water-river'],
        [/供水|饮水|灌溉|水源|取水|水费|维修养护/, 'water-supply'],
        [/防洪|防汛|水库|泄洪|山洪|堤防|险情|物资队伍/, 'water-flood']],
      united: [[/民族|宗教|互嵌|信教|少数民族/, 'united-ethnic'],
        [/民营|商会|新的社会阶层|侨务|企业座谈/, 'united-economy'],
        [/社会各界|各界协商团体|无团体|政治安排|代表人士|培训梯队/, 'united-representation']],
      policy: [[/文稿|智库|政策解读|保密|研究成果|讲话/, 'policy-writing'],
        [/改革|试点|政策跟踪|意见征求|可行性/, 'policy-reform'],
        [/调研|课题|样本|数据核验|报告呈报|决策咨询/, 'policy-research']],
      edu: [[/体育|赛事|场馆|青年|青少年|心理健康/, 'edu-sports-youth'],
        [/教师|校园|安全|欺凌|食品|校车|职业教育|实习|编制|职称/, 'edu-teachers'],
        [/招生|学位|入学|学籍|幼儿园|民办|校外培训|划片/, 'edu-seats']],
      superv: [[/巡察|整改|问责|廉政教育|权力运行监督/, 'superv-inspection'],
        [/立案|留置|审查调查|打听案情|说情|案件审理|定性量纪/, 'superv-cases'],
        [/线索|初核|谈话函询|移送/, 'superv-clues']]
    }[line] || [];
    for (var i = 0; i < rules.length; i++) if (rules[i][0].test(text)) return rules[i][1];
    if (line === 'office') {
      var officeHash = 0; for (var oi = 0; oi < text.length; oi++) officeHash += text.charCodeAt(oi);
      return ['office-service','office-supervision','office-social'][officeHash % 3];
    }
    if (['audit','water','united','policy'].indexOf(line) >= 0) {
      var lineHash = 0; for (var li = 0; li < text.length; li++) lineHash += text.charCodeAt(li);
      return MC.LINE_PROFILES[line].projects[lineHash % MC.LINE_PROFILES[line].projects.length].id;
    }
    return MC.LINE_PROFILES[line].projects[0].id;
  }
  MC.projectForSeed = projectForSeed;
  MC.extractSeed = function (input) {
    input = input || {};
    var meta = MCA_SEED_META[input.id] || {};
    var curated = !!MCA_SEED_META[input.id] || !!input.curated;
    if (input.line && MC.LINE_PROFILES && MC.LINE_PROFILES[input.line] && input.context) curated = true;
    var facts = input.facts || {};
    var scale = input.scale || meta.scale;
    if (!scale) {
      if (input.projectType || input.crossLine) scale = 3;
      else if ((input.size || 0) >= 2 || (input.priority || 0) >= 2) scale = 4;
      else if ((input.size || 0) >= 1.5 || (input.phase || 0) >= 6 || input.source === 'key') scale = 3;
      else if ((input.size || 0) >= 1 || (input.phase || 0) >= 5) scale = 2;
      else scale = 1;
    }
    var topicText = cleanSeedText(input.topic || input.title || '未命名主题');
    var conflictText = cleanSeedText(input.conflict || facts.issue || input.body || input.title || '');
    var derivedFlags = clone(input.escalationFlags || meta.flags || []);
    if (!derivedFlags.length) {
      /* 升级标记从种子文本推导，不再 scale>=3 就全标记放行。 */
      var flagText = topicText + ' ' + conflictText;
      function flagIf(re, flag) { if (re.test(flagText)) derivedFlags.push(flag); }
      flagIf(/集体|群众投诉|信访|多人|联名/, 'collective-complaint');
      flagIf(/资金|预算|财政|拨付|经费|债务|库款|采购/, 'county-funding');
      flagIf(/资金|预算|财政|拨付|经费|债务|库款|采购/, 'city-funding');
      flagIf(/规则|口径|制度|标准|办法|规范性文件|备案审查/, 'county-rule');
      flagIf(/规则|口径|制度|标准|办法|规范性文件|备案审查/, 'city-rule');
      flagIf(/规则|口径|制度|标准|办法|规范性文件|备案审查/, 'province-rule');
      flagIf(/全国|跨省|部省|转移支付/, 'national-rule');
      flagIf(/跨省|省际/, 'cross-province');
      flagIf(/改革|试点|制度框架/, 'system-reform');
      flagIf(/机构|学校|医院|养老院|安全|事故|隐患|危桥|消防/, 'major-institution-risk');
      flagIf(/全县|多个乡镇|跨乡镇|各乡镇|街道.*矛盾|区县/, 'cross-township');
      flagIf(/全市|各区县|跨县|区县.*分配/, 'cross-county');
      flagIf(/全省|各市|跨市|市县.*分配/, 'cross-city');
      flagIf(/全县|县级|重大项目|财政风险|稳定|信访/, 'county-wide');
      flagIf(/重大项目|工程|产业园|投资|建设/, 'major-project');
      flagIf(/财政风险|债务|库款缺口|工资.*缺口/, 'fiscal-risk');
      flagIf(/线索|违规|纪律|处分|问责/, 'clue');
      flagIf(/线索|违规|纪律|处分|问责/, 'discipline-risk');
      flagIf(/干部|任免|班子|人事/, 'cadre');
      flagIf(/方向|改革|重大风险|稳定/, 'direction');
      flagIf(/政策|口径|标准|规则/, 'policy');
      if (scale >= 4 && !derivedFlags.length) derivedFlags.push('major-project');
    }
    var archetype = topicText.indexOf('：') >= 0 ? topicText.split('：').slice(1).join('：') :
      /已经办完|能算办完|算完成/.test(conflictText) ? '完成认定' :
      /谈不拢|分歧|争议/.test(conflictText) ? '双方分歧' :
      /对不上|不一致|口径/.test(conflictText) ? '说法对不上' :
      /先做|优先|排序/.test(conflictText) ? '先后排序' :
      /还没解决|积压|逾期/.test(conflictText) ? '久拖未决' :
      /查出|发现.*问题|隐患/.test(conflictText) ? '查出问题' : topicText.slice(0, 12);
    return {
      seedId: input.seedId || input.id || 'seed',
      line: input.ownerLine || input.line || (curated ? 'mca' : 'unknown'),
      context: clone(input.context || null), domain: input.context && input.context.domain || null,
      topic: topicText,
      conflict: conflictText,
      archetype: archetype,
      actorsHint: clone(input.actorsHint || (input.slots ? Object.keys(input.slots) : [])),
      projectHint: input.projectHint || input.projectType || meta.projectId || null,
      projectId: input.projectId || meta.projectId ||
        projectForSeed(input.ownerLine || input.line || (curated ? 'mca' : 'unknown'), topicText + ' ' + conflictText),
      crossLine: !!input.crossLine, projState: input.projState || null, projFamily: input.projFamily || null,
      genre: input.genre || null, affair: input.affair || null, cluster: input.cluster || null,
      bandGate: clone(input.bandGate || []), sourceKind: input.source || null,
      scale: scale,
      escalationFlags: derivedFlags,
      weight: input.weight || (scale >= 4 ? 3 : scale >= 3 ? 2 : 1),
      curated: curated,
      curatedOptions: curated ? clone(input.curatedOptions || input.options || []) : [],
      proposedOptions: clone(input.proposedOptions || []),
      ignoredLegacy: {
        optionCount: (input.opts || []).length,
        tiers: (input.opts || []).map(function (o) { return o.tier || null; }).filter(Boolean),
        decides: (input.opts || []).map(function (o) { return o.decide || null; }).filter(Boolean),
        hasStartProject: (input.opts || []).some(function (o) { return !!o.startProject; })
      }
    };
  };
  function forbiddenHit(profile, label) {
    var text = String(label || '');
    return profile.forbidden.filter(function (rule) {
      var key = rule.replace(/^(直接|替代|替|绕过)/, '');
      return text.indexOf(rule) >= 0 || (key.length >= 4 && text.indexOf(key) >= 0) ||
        (/核定.*收费/.test(text) && /核定社区收费/.test(rule)) ||
        (/任免|调整.*干部|决定.*人选/.test(text) && /干部任免|决定社区书记人选/.test(rule)) ||
        (/实施.*项目|拟实施/.test(text) && /实施他线项目|替代政府实施项目/.test(rule)) ||
        (/拨付|拨款/.test(text) && /拨付财政资金|最终批准资金|直接给县拨款/.test(rule));
    })[0] || null;
  }
  function fallbackVerb(profile) {
    var preferred = ['请示', '协调', '督办', '提出处置建议', '提分配建议', '初审上报', '压实责任'];
    for (var i = 0; i < preferred.length; i++) {
      if (profile.verbs.some(function (v) { return v.indexOf(preferred[i]) >= 0; })) return preferred[i];
    }
    return profile.verbs[profile.verbs.length - 1] || '协调';
  }
  function seedObject(seed) {
    var topic = String(seed.topic || seed.title || '这件事').replace(/^有关方面：/, '');
    var object = topic.split('：')[0].split('，')[0].trim();
    if (['这件事', '有关方面', '未命名事项', ''].indexOf(object) >= 0) {
      var conflict = String(seed.conflict || '');
      object = /土方/.test(conflict) ? '土方计量' :
        conflict.split(/[，。；]/)[0].replace(/^(应急抢修和永久修复由不同项目承担|对方又来反映|新一轮工作要开始了)/, '')
          .slice(0, 14) || '辖区事项';
    }
    return object.length > 22 ? object.slice(0, 22) : object;
  }
  function stickingPoint(seed) {
    var text = String(seed.conflict || '').replace(/有关方面/g, '承办单位').replace(/有人/g, '承办单位').replace(/合作双方/g, '承办单位与基层单位');
    var m = text.match(/把([^，。；]{2,18})当成([^，。；]{2,18})/);
    if (m) return m[1] + '与' + m[2] + '口径不一致';
    var clauses = text.split(/[。；]/).map(function (x) { return x.trim(); }).filter(Boolean);
    var hit = clauses.filter(function (x) {
      return /未|不一致|对不上|缺口|积压|逾期|投诉|争议|谈不拢|矛盾|隐患|不足|拖欠|错发/.test(x);
    })[0];
    if (hit) {
      hit = hit.replace(/^.*?(?:新资料却显示|却发现|发现)：/, '')
        .replace(/^本来准备[^，]*，/, '').replace(/，?你会怎么选.*$/, '')
        .replace(/，?你准备.*$/, '').replace(/，?工作卡在这里.*$/, '');
      if (hit.indexOf('：') >= 0) hit = hit.split('：').slice(1).join('：');
      if (hit.length > 30) {
        var cut = hit.slice(0, 30);
        var comma = Math.max(cut.lastIndexOf('，'), cut.lastIndexOf('、'));
        hit = comma >= 12 ? cut.slice(0, comma) : cut;
      }
      return hit;
    }
    return { '完成认定': '完成标准与实际落实不一致', '双方分歧': '双方责任分工谈不拢',
      '说法对不上': '各方说法互相矛盾', '先后排序': '先后顺序和资源分配未定',
      '久拖未决': '积压原因和责任人未定', '查出问题': '查出的问题由谁整改未定' }[seed.archetype] ||
      '责任分工和完成期限未定';
  }
  function opponentFor(profile, seed, crossLineRole, coordinationRole) {
    if (crossLineRole) return '项目主责部门';
    if (coordinationRole && /属地|分片/.test(coordinationRole)) return '社区、物业与辖区单位';
    if (coordinationRole) return '牵头部门与财政部门';
    if (profile.seat === 'staff') return '基层承办单位';
    if (profile.seat === 'inner-chief' || /-inner$/.test(profile.seat)) return '下级报送单位';
    return { fin: '申请资金的预算单位', justice: '执法单位与当事人', mca: '基层经办单位与服务机构',
      audit: '被审计单位', superv: '被审查对象与关系人', org: '申请增编部门', prop: '业务部门与违规传播主体', polaff: '推诿责任的政法单位', dev: '项目申报单位', housing: '建设与施工单位',
      health: '医疗机构', edu: '学校与家长', transport: '承运与施工单位', water: '用水与施工单位',
      agri: '村集体与经营主体', court: '当事人与被执行人', proc: '侦查审判机关与关系人', cyber: '平台企业与造谣账号', mee: '排污企业', mem: '生产经营单位', pub: '涉事单位与群众', united: '要求违规安排的关系人', policy: '要求迎合结论的业务部门',
      samr: '经营主体', hrss: '用人单位', power: '要求插队接电与窃电违规用电户', data: '虚报直报企业与干预统计部门', natres: '违法占地与要求违规批地单位', npc: '敷衍议案建议与干预代表履职关系人', medins: '定点医药机构', office: '要求插队上会与督办推诿单位',
      gov: '争资源与推诿责任的部门', govOffice: '信访公开推诿与占用机关资产单位', dev: '违规项目与市场经营主体' }[profile.line] || '承办单位与受影响方';
  }
  function resourceFor(profile, seed) {
    if (profile.platform === 'street' || profile.platform === 'township' ||
        /^territorial-/.test(profile.seat)) return '社区网格与属地协调席位';
    if (profile.seat === 'gov-chief' || profile.seat === 'gov-exec') return '县级统筹资金与部门分工';
    if (profile.seat === 'party-chief') return '常会议事与班子分工';
    if (profile.seat === 'staff') return '核查记录与请示通道';
    if (profile.line === 'fin') return profile.band === 'central' ? '转移支付规则与全国资金接口' :
      profile.band === 'province' ? '省级分配公式与绩效口径' :
      profile.band === 'city' ? '市级区县分配盘子' : '县级预算盘子与库款';
    if (profile.line === 'justice') return '合法性意见与执法监督权';
    if (profile.line === 'mca') return profile.band === 'county' ? '救助名额与民政专项资金' : '条线资金分配与基层承接口径';
    if (profile.line === 'audit') return profile.band === 'central' ? '全国审计监督与整改规则接口' :
      profile.band === 'province' ? '省级审计计划与整改口径' :
      profile.band === 'city' ? '市级审计项目区县盘子' : '审计取证报告审定与整改督办权';
    if (profile.line === 'water') return profile.band === 'central' ? '全国防洪供水与河湖采砂规则接口' :
      profile.band === 'province' ? '省级水量调度与河湖治理口径' :
      profile.band === 'city' ? '市级防汛供水采砂区县盘子' : '水库调度供水灌溉与河湖采砂执法权';
    if (profile.line === 'united') return profile.band === 'central' ? '全国统战协商与民族宗教规则接口' :
      profile.band === 'province' ? '省级代表人士与民族宗教口径' :
      profile.band === 'city' ? '市级统战协商联谊区县盘子' : '社会各界人士协商民族宗教与民营经济联谊权';
    if (profile.line === 'policy') return profile.band === 'central' ? '全国决策咨询与改革评估规则接口' :
      profile.band === 'province' ? '省级重大调研与改革论证口径' :
      profile.band === 'city' ? '市级调研课题改革试点区县盘子' : '重大调研改革论证与重要文稿起草权';
    if (profile.line === 'power') return profile.band === 'central' ? '全国供电可靠性与业扩接电规则接口' :
      profile.band === 'province' ? '省级负荷调度与农网改造口径' :
      profile.band === 'city' ? '市级保供电业扩接电区县盘子' : '供电调度业扩接电与故障抢修力量';
    if (profile.line === 'data') return profile.band === 'central' ? '全国统计调查与数据共享规则接口' :
      profile.band === 'province' ? '省级普查调查与数据质量口径' :
      profile.band === 'city' ? '市级普查样本直报核查区县盘子' : '统计调查普查组织与数据核查执法权';
    if (profile.line === 'natres') return profile.band === 'central' ? '全国土地矿产与不动产登记规则接口' :
      profile.band === 'province' ? '省级用地指标与耕地保护口径' :
      profile.band === 'city' ? '市级供地指标登记化解区县盘子' : '用地指标土地出让与不动产登记发证权';
    if (profile.line === 'mee') return profile.band === 'central' ? '全国环评许可与污染防治规则接口' :
      profile.band === 'province' ? '省级总量指标与督察整改口径' :
      profile.band === 'city' ? '市级污染治理环评许可区县盘子' : '环评审批排污许可与环境执法处罚权';
    if (profile.line === 'npc') return profile.band === 'central' ? '全国监督审查与代表工作规则接口' :
      profile.band === 'province' ? '省级执法检查与预算审查口径' :
      profile.band === 'city' ? '市级监督议题议案建议区县盘子' : '执法检查预算审查与议案建议督办权';
    if (profile.line === 'superv') return '问题线索与审查调查力量';
    if (profile.line === 'org') return profile.band === 'central' ? '全国干部工作规则接口' :
      profile.band === 'province' ? '省级干部考核与编制口径' :
      profile.band === 'city' ? '市级干部梯队与区县编制盘子' : '干部考察程序与编制职数';
    if (profile.line === 'prop') return profile.band === 'central' ? '全国宣传口径与阵地规则' :
      profile.band === 'province' ? '省级宣传口径与阵地标准' :
      profile.band === 'city' ? '市级宣传阵地与区县口径' : '宣传口径与出版广电阵地';
    if (profile.line === 'polaff') return profile.band === 'central' ? '全国政法协调规则接口' :
      profile.band === 'province' ? '省级平安建设与政法协调口径' :
      profile.band === 'city' ? '市级平安建设与区县协调' : '政法协调程序与平安考核';
    if (profile.line === 'office') return profile.band === 'central' ? '全国委员会办公与保密档案规则接口' :
      profile.band === 'province' ? '省级督查保密档案口径' : profile.band === 'city' ? '市级文会督办与区县口径' : '文稿会议程序与督查保密档案';
    if (profile.line === 'gov') return profile.band === 'central' ? '全国政府统筹与重大事项接口' :
      profile.band === 'province' ? '省级资源分配与市县统筹口径' : profile.band === 'city' ? '市级区县资源与任务统筹' : '县级统筹财力与跨部门分工';
    if (profile.line === 'govOffice') return profile.band === 'central' ? '全国政务运转公开与机关事务规则接口' :
      profile.band === 'province' ? '省级政务督办公开口径' : profile.band === 'city' ? '市级政务运转与区县督办' : '政府会议公文督办与机关事务保障';
    if (profile.line === 'dev') return profile.band === 'central' ? '全国规划投资市场能源规则接口' :
      profile.band === 'province' ? '省级投资市场能源分配口径' : profile.band === 'city' ? '市级项目市场能源区县盘子' : '规划项目审批与市场能源调度';
    if (profile.line === 'tech') return profile.band === 'central' ? '全国产业科技与知识产权规则接口' :
      profile.band === 'province' ? '省级技改高新与科技项目口径' :
      profile.band === 'city' ? '市级产业科技区县盘子' : '产业技改与科技项目核验权';
    if (profile.line === 'fsr') return profile.band === 'central' ? '全国金融监管与国有资产规则接口' :
      profile.band === 'province' ? '省级金融风险与国资监管口径' :
      profile.band === 'city' ? '市级金融国资区县盘子' : '金融风险与国有资产处置审核权';
    if (profile.line === 'tax') return profile.band === 'central' ? '全国税收征管与退税规则接口' :
      profile.band === 'province' ? '省级征管稽查与优惠口径' :
      profile.band === 'city' ? '市级税收征管区县盘子' : '税收征管稽查与退税审核权';
    if (profile.line === 'tobacco') return profile.band === 'central' ? '全国烟草专卖与货源配给规则接口' :
      profile.band === 'province' ? '省级专卖许可与市场整顿口径' :
      profile.band === 'city' ? '市级专卖市场区县盘子' : '烟草专卖许可与货源配给权';
    if (profile.line === 'health') return profile.band === 'central' ? '全国医保基金与公共卫生规则接口' :
      profile.band === 'province' ? '省级医保结算与疾控监测口径' :
      profile.band === 'city' ? '市级医疗床位与医保基金区县盘子' : '医院床位医护调度与医保基金监管权';
    if (profile.line === 'hrss') return profile.band === 'central' ? '全国社保待遇与就业规则接口' :
      profile.band === 'province' ? '省级社保基金与职称评聘口径' :
      profile.band === 'city' ? '市级就业岗位与社保待遇区县盘子' : '社保基金待遇核定与劳动监察权';
    if (profile.line === 'pub') return profile.band === 'central' ? '全国治安防控与执法规范规则接口' :
      profile.band === 'province' ? '省级治安防控与案件侦查口径' :
      profile.band === 'city' ? '市级警力防控与重大案件区县盘子' : '警力调度与刑事侦查治安执法权';
    if (profile.line === 'culture') return profile.band === 'central' ? '全国文物保护与文旅市场规则接口' :
      profile.band === 'province' ? '省级文物修缮与景区承载口径' :
      profile.band === 'city' ? '市级文旅资源与市场秩序区县盘子' : '文物保护审批与旅游市场执法权';
    if (profile.line === 'mem') return profile.band === 'central' ? '全国安全生产与应急救援规则接口' :
      profile.band === 'province' ? '省级隐患治理与物资调拨口径' :
      profile.band === 'city' ? '市级隐患治理与救援布防盘子' : '安全生产执法与应急物资调拨权';
    if (profile.line === 'housing') return profile.band === 'central' ? '全国房地产与城乡建设规则接口' :
      profile.band === 'province' ? '省级保交房与建筑质量口径' :
      profile.band === 'city' ? '市级保交房改造与城管执法盘子' : '预售资金监管与建筑质量城管执法权';
    if (profile.line === 'transport') return profile.band === 'central' ? '全国交通运输与治超规则接口' :
      profile.band === 'province' ? '省级公路养护与运输市场口径' :
      profile.band === 'city' ? '市级公路养护与客运货运盘子' : '公路养护与运输许可治超执法权';
    if (profile.line === 'agri') return profile.band === 'central' ? '全国粮食生产与农村改革规则接口' :
      profile.band === 'province' ? '省级粮食农田与集体资产口径' :
      profile.band === 'city' ? '市级粮食补贴与农田建设盘子' : '粮食补贴核定与宅基地集体资产监管权';
    if (profile.line === 'court') return profile.band === 'central' ? '全国审判执行与司法公开规则接口' :
      profile.band === 'province' ? '省级审判质效与执行攻坚口径' :
      profile.band === 'city' ? '市级审判执行区县盘子' : '审判委员会合议庭与执行查控案款权';
    if (profile.line === 'proc') return profile.band === 'central' ? '全国批捕起诉与法律监督规则接口' :
      profile.band === 'province' ? '省级法律监督与公益诉讼口径' :
      profile.band === 'city' ? '市级批捕起诉区县盘子' : '批捕起诉决定与法律监督公益诉讼权';
    if (profile.line === 'cyber') return profile.band === 'central' ? '全国网络舆情平台与数据安全规则接口' :
      profile.band === 'province' ? '省级舆情转办与平台治理口径' :
      profile.band === 'city' ? '市级舆情平台区县盘子' : '舆情巡查转办与平台约谈数据安全统筹权';
    if (profile.line === 'edu') return profile.band === 'central' ? '全国学位教师与体育青年规则接口' :
      profile.band === 'province' ? '省级招生教师与校园安全口径' :
      profile.band === 'city' ? '市级学位教师区县盘子' : '学位招生教师编制与校园安全体育青年统筹权';
    if (profile.seat === 'inner-chief' || /-inner$/.test(profile.seat)) return '方案草案与督查清单';
    return (profile.resources && profile.resources[0]) || '督办权';
  }
  /* 具体称谓：县委书记就书记、县长就县长、局长部长主任按实际岗位，
   * 玩家文本不用主官/副职/本座位这类框架称谓。 */
  function chiefTitleOf(profile) {
    if (!profile) return '局长';
    if (profile.seat === 'party-chief') return '书记';
    if (profile.seat === 'gov-chief' || profile.line === 'gov')
      return { county: '县长', city: '市长', province: '省长', central: '总理' }[profile.band] || '县长';
    if (['org','prop','united'].indexOf(profile.line) >= 0) return '部长';
    if (['polaff','superv'].indexOf(profile.line) >= 0) return '书记';
    if (profile.line === 'court') return '院长';
    if (profile.line === 'proc') return '检察长';
    if (['office','govOffice','policy','cyber','dev','health','npc'].indexOf(profile.line) >= 0) return '主任';
    if (profile.line === 'power') return '经理';
    if (profile.band === 'province') return '厅长';
    if (profile.band === 'central') return '部长';
    return '局长';
  }
  MC.chiefTitleOf = chiefTitleOf;
  /* 市/省条线专属决策对象：每条线在市局长/省厅长层级管的盘子、口径、
   * 督查各是什么，写死到条线权力工具，不再用「区县盘子怎么分/
   * 省级口径和试点市县怎么定」一类层级变换后缀糊所有条线。 */
  var BAND_LINE_NOUNS = {
    mca: ['救助养老资金名额', '救助认定与机构监管口径', '错保漏保抽查'],
    justice: ['法律援助与复议力量', '合法性审查与执法监督口径', '行政败诉案件复盘'],
    fin: ['转移支付与预算盘子', '预算编制与债务限额口径', '财政运行监测'],
    org: ['编制职数与干部名额', '选拔任用与考核口径', '选人用人专项检查'],
    prop: ['宣传经费与阵地资源', '新闻发布与出版审读口径', '舆情处置复盘'],
    polaff: ['政法专项经费', '平安建设考核口径', '重大案件协调督办'],
    superv: ['巡视巡察力量', '监督执纪问责口径', '线索处置抽查'],
    office: ['督查督办事项', '会议议程与文件运转口径', '领导批示办理抽查'],
    gov: ['重大项目与民生资金', '政府工作排序与考核口径', '政府督查通报'],
    govOffice: ['政务督办工单', '信访与政务公开口径', '积案化解抽查'],
    dev: ['项目审批与产业资金', '产业布局与市场监管口径', '重大项目进度督查'],
    tech: ['技改与科技资金', '企业认定与知识产权口径', '技改项目验收抽查'],
    fsr: ['国资与金融风险处置资源', '国企考核与金融监管口径', '债务风险排查'],
    tax: ['税收征管力量', '税收政策执行口径', '欠税清缴督查'],
    tobacco: ['专卖许可证与零售户布局', '专卖执法口径', '市场净化检查'],
    health: ['医保基金与床位资源', '医保支付与医疗监管口径', '医保基金监管抽查'],
    hrss: ['就业社保资金', '社保待遇与劳动监察口径', '欠薪治理督查'],
    pub: ['警力与治安防控资源', '执法办案与治安考核口径', '积案攻坚督查'],
    culture: ['文旅资金与景区资源', '文化市场与旅游执法口径', '景区安全检查'],
    mem: ['应急物资与救援力量', '安全生产执法口径', '重大隐患整改复查'],
    housing: ['保障房与改造资金', '预售监管与物业口径', '保交房进度督查'],
    transport: ['交通建设资金', '治超与运输监管口径', '危桥隐患排查'],
    agri: ['涉农补贴与高标准农田', '补贴核定与耕地保护口径', '惠农资金抽查'],
    court: ['审判执行力量', '立案审判执行口径', '执行积案清理'],
    proc: ['检察监督力量', '批捕起诉与公益诉讼口径', '法律监督案件抽查'],
    cyber: ['网信执法与平台治理资源', '舆情转办与数据安全口径', '平台整改复查'],
    edu: ['学位教师与教育资金', '招生与校园安全口径', '学位供给督查'],
    audit: ['审计项目与审计力量', '审计整改与结果运用口径', '整改销号抽查'],
    water: ['水利建设资金与水量指标', '防汛调度与河湖管护口径', '堤防隐患排查'],
    united: ['统战工作资源', '协商安排与民族宗教口径', '政策落实走访'],
    policy: ['调研课题与智库资源', '改革方案论证口径', '成果转化跟踪'],
    power: ['电网投资与接电容量', '业扩报装与有序用电口径', '停电投诉复盘'],
    data: ['数据与统计力量', '统计调查与数据共享口径', '数据质量抽查'],
    natres: ['用地指标与土地出让', '耕地保护与规划审批口径', '违法用地整改'],
    mee: ['环保资金与排污指标', '排污许可与执法口径', '突出环境问题整改'],
    npc: ['议案建议办理资源', '监督议题与代表工作口径', '议案办理抽查']
  };
  function bandLineNouns(profile) {
    return BAND_LINE_NOUNS[profile.line] || ['专项资金与名额', '业务执行口径', '督查抽查'];
  }
  MC.bandLineNouns = bandLineNouns;
  /* 市/省条线事项的标题决策对象与正文首句：按条线盘子/口径/督查与
   * 冲突类型生成，同一条线不同种子换问法，区县/市县是排序对象。 */
  function bandLineFrame(profile, seed, ctx, type) {
    var nouns = bandLineNouns(profile);
    var pool = nouns[0], rule = nouns[1], check = nouns[2];
    var unit = profile.band === 'central' ? '省份' : profile.band === 'province' ? '市县' : '区县';
    var chief = chiefTitleOf(profile);
    var h = Math.floor(hash((seed.seedId || seed.topic) + '|' + profile.band + '|' + profile.line) * 100000);
    var O = shortNounText(ctx.object, 12);
    var shorts = {
      money: [pool + '先保哪个' + unit, '各' + unit + '的' + pool + '缺口谁先补',
        pool + '排序：急难' + unit + '先行还是平均分', '哪个' + unit + '的' + pool + '先压减',
        pool + '增量投向哪个' + unit, '困难' + unit + '的' + pool + '保到什么程度'],
      people: [O + '名额先给哪个' + unit, '各' + unit + O + '名单排序谁在前',
        '哪个' + unit + '的' + O + '先扩面', O + '在' + unit + '间怎么轮候',
        '困难' + unit + '的' + O + '先补哪一批', check + '后' + O + '名额怎么调'],
      safety: ['哪个' + unit + '先停产整改', check + '先查哪个' + unit,
        O + '隐患在哪个' + unit + '先清零', '各' + unit + '整改时限怎么分档',
        '哪个' + unit + '的' + O + '要挂牌督办', check + '不合格的' + unit + '怎么处置'],
      project: [O + '先在哪个' + unit + '开工', '各' + unit + O + '批次怎么排',
        pool + '先投哪个' + unit + '的' + O, '哪个' + unit + '的' + O + '先验收',
        O + '在' + unit + '间怎么分工不重复', '进度落后的' + unit + '怎么督办'],
      personnel: [pool + '在各' + unit + '怎么调剂', rule + '先在哪个' + unit + '试行',
        '哪个' + unit + '的班子先调整', check + '发现的问题怎么整改',
        '各' + unit + '考核结果怎么运用', pool + '增量给哪个' + unit],
      rule: [rule + '先在哪个' + unit + '试点', '各' + unit + '执行' + rule + '的过渡期多长',
        rule + '的例外情形谁来审批', check + '后' + rule + '怎么修订',
        '哪个' + unit + '先按新' + rule + '考核', rule + '与' + pool + '怎么挂钩'],
      general: [check + '先督哪个' + unit, O + '在各' + unit + '怎么排批次',
        pool + '先向哪个' + unit + '倾斜', rule + '在哪个' + unit + '先落地',
        '哪个' + unit + '的' + O + '先整改', check + '结果怎么与考核挂钩']
    };
    var list = shorts[type] || shorts.general;
    ctx.decisionShort = list[h % list.length];
    var leads = [
      '各' + unit + '都来争' + pool + '，排序不定，下面就停摆。',
      unit + '报上来的' + O + '账对不上，' + check + '要先定。',
      rule + '不定，各' + unit + '各行其是，投诉已经上来了。',
      check + '结果摆在' + chief + '桌上，末位' + unit + '等着说法。',
      pool + '就这么多，' + unit + '之间多分少分要说清理由。',
      '先试点还是全域推开，' + unit + '意见对立，等' + chief + '拍板。'
    ];
    ctx.bodyLead = leads[Math.floor(h / 6) % leads.length];
    ctx.decisionObject = O + '在各' + unit + '之间的' + pool + '排序、' + rule + '和' + check + '责任';
    ctx.bandNouns = nouns;
    return ctx;
  }
  function decisionFrame(profile, seed, ctx) {
    var text = seed.topic + ' ' + seed.conflict;
    var type = /资金|预算|财政|拨付|经费|债务|库款|采购|收费|补贴/.test(text) ? 'money' :
      /救助|养老|群众|居民|村民|低保|残疾|儿童|安置|就业|医保|社保/.test(text) ? 'people' :
      /安全|事故|隐患|消防|防汛|危桥|食品|药品/.test(text) ? 'safety' :
      /项目|工程|建设|产业|道路|桥梁|供水/.test(text) ? 'project' :
      /干部|任免|班子|人事|职数/.test(text) ? 'personnel' :
      /规则|口径|制度|标准|办法|规范性文件|备案/.test(text) ? 'rule' : 'general';
    ctx.type = type;
    if (ctx.coordinationRole && /属地初审/.test(ctx.coordinationRole)) {
      ctx.decisionShort = type === 'safety' ? '先核隐患点位、哪些情况上报主管' : type === 'people' ? '先核名单情况、哪些疑点上报主管' : type === 'money' ? '先核资金来源、哪些情况上报主管' : '先核事实、哪些疑点上报主管';
      ctx.decisionObject = ctx.object + '的真实情况、初审结论和必须上报主管的疑点';
      ctx.bodyLead = '你先核清情况，疑点报主管定。';
    } else if (ctx.coordinationRole && /属地协调|分片协调/.test(ctx.coordinationRole)) {
      ctx.decisionShort = type === 'safety' ? '现场先停什么、部门如何接手整改' : type === 'people' ? '居民诉求先办哪部分、部门如何接手' : type === 'money' ? '属地先垫哪部分、县级资金如何接手' : '社区、物业和县级部门各承担哪一段';
      ctx.decisionObject = ctx.object + '中社区、物业、辖区单位和县级部门的责任分段';
      ctx.bodyLead = (profile.platform === 'street' || profile.band === 'street' ? '街道' :
        profile.platform === 'township' || profile.band === 'town' ? '镇里' : '属地') +
        '先把现场和诉求分清，县级部门该接的要接走。';
    } else if (ctx.coordinationRole && /统筹/.test(ctx.coordinationRole)) {
      var coordBand = { town: '乡镇', street: '街道', county: '县级', city: '市级', province: '省级', central: '全国' }[profile.band] || '县级';
      var coordNouns = bandLineNouns(profile);
      ctx.decisionShort = type === 'money' ? coordBand + '财政保哪一项、压哪一项' :
        '哪个部门牵头' + shortNounText(ctx.object, 10) + '、谁担逾期责任';
      ctx.decisionObject = ctx.object + '的牵头部门、' + coordNouns[0] + '分配和逾期责任';
      ctx.bodyLead = ['单个部门定不了，牵头和逾期责任要一次定清。',
        '几个部门互相等对方先动，' + coordNouns[2] + '已经催了两次。',
        '牵头部门不定，' + coordNouns[0] + '就落不了地。'][seedHash(seed) % 3];
    } else if (ctx.coordinationRole) {
      var coordNouns2 = bandLineNouns(profile);
      var coordUnit = profile.band === 'province' ? '市县' : profile.band === 'city' ? '区县' : '乡镇街道';
      ctx.decisionShort = [shortNounText(ctx.object, 10) + '督办节点怎么定',
        coordNouns2[2] + '先查哪个' + coordUnit,
        shortNounText(ctx.object, 10) + '责任人名单谁来定',
        coordUnit + '的' + shortNounText(ctx.object, 10) + '进度怎么核'][seedHash(seed) % 4];
      ctx.decisionObject = ctx.object + '的责任人、' + coordNouns2[2] + '节点和汇报口径';
      ctx.bodyLead = ['督办盯节点和责任人，不替主责部门办。',
        coordNouns2[2] + '催了两次，' + coordUnit + '进度报得对不上。',
        '责任人不定，' + shortNounText(ctx.object, 10) + '就一直挂着。',
        '主责部门说条件不够，' + coordUnit + '等着督办结论。'][Math.floor(seedHash(seed) / 4) % 4];
    } else if (profile.band === 'central' || profile.band === 'province' || profile.band === 'city') {
      /* 中央条线同市省具体化：盘子/口径/督查按条线写死，
       * 排序对象是省份，不再缀全国规则一类层级变换后缀。 */
      bandLineFrame(profile, seed, ctx, type);
    } else if (profile.seat === 'staff') {
      ctx.decisionShort = '查清事实后请主管定口径';
      ctx.decisionObject = ctx.object + '的事实、证据和需要主管拍板的疑点';
      ctx.bodyLead = '你核清事实、提建议，名额资金不能先承诺。';
    } else if (profile.seat === 'inner-chief' || /-inner$/.test(profile.seat)) {
      ctx.decisionShort = '本科室把关，报' + chiefTitleOf(profile) + '审定';
      ctx.decisionObject = ctx.object + '的本科室把关结论和报机关领导审定的方案';
      ctx.bodyLead = '本科室先把关，方案报' + chiefTitleOf(profile) + '审定。';
    } else if (profile.seat === 'gov-exec' || profile.seat === 'gov-deputy') {
      var govChiefTitle = { county: '县长', city: '市长', province: '省长', central: '总理' }[profile.band] || '县长';
      ctx.decisionShort = '分管先统筹，报' + govChiefTitle + '定全局';
      ctx.decisionObject = ctx.object + '的分管统筹方案';
      ctx.bodyLead = '分管范围内先统筹，全局取舍报' + govChiefTitle + '定。';
    } else if (profile.seat === 'department-deputy' || /-deputy$/.test(profile.seat)) {
      ctx.decisionShort = '分管先处置，报' + chiefTitleOf(profile) + '定全局';
      ctx.decisionObject = ctx.object + '的分管处置方案';
      ctx.bodyLead = '分管范围内先处置，全局取舍报' + chiefTitleOf(profile) + '定。';
    } else {
      ctx.decisionShort = type === 'money' ? '保哪一项、压哪一项' :
        type === 'people' ? '名单和名额按什么顺序定' :
        type === 'safety' ? '先停什么、谁负责整改' :
        type === 'personnel' ? '人选和程序怎么定' :
        type === 'rule' ? '口径怎么定、谁来执行' :
        type === 'project' ? '先上哪一段、谁负责' : '方案和责任人怎么定';
      ctx.decisionObject = ctx.object + '的方案、资源分配和责任人';
      ctx.bodyLead = '';
    }
    return ctx;
  }
  function contextFor(profile, seed, crossLineRole, coordinationRole) {
    var seedCtx = seed.context || {};
    var ctx = {
      object: seedCtx.object || seedObject(seed), sticking: seedCtx.sticking || stickingPoint(seed),
      opponent: crossLineRole || coordinationRole ? opponentFor(profile, seed, crossLineRole, coordinationRole) :
        seedCtx.opponent || opponentFor(profile, seed, crossLineRole, coordinationRole),
      resource: profile.band === 'county' && seedCtx.resource ? seedCtx.resource : resourceFor(profile, seed),
      actor: seedCtx.actor || null, domain: seedCtx.domain || seed.domain || null,
      evaluation: seedCtx.evaluation || profile.evaluation || null,
      redline: seedCtx.redline || null, returnInfo: seedCtx.returnInfo || null,
      deadlineText: seedCtx.deadlineText || (seed.scale >= 4 ? '本月底前' : seed.scale >= 3 ? '下月上会前' : '本月内'),
      crossLineRole: crossLineRole || null, coordinationRole: coordinationRole || null
    };
    return decisionFrame(profile, seed, ctx);
  }
  function generatedEffects(strategy, scale, crossLineRole, seedOrMatter, profile) {
    var base = {
      robust: { perf: 84 + scale, trust: 2, team: 1, rep: 3, risk: -2 },
      aggressive: { perf: 76 + scale, trust: 2, team: -2, rep: -1, risk: 4 },
      harmonious: { perf: 72 + scale, trust: 0, team: 3, rep: 1, risk: 1 },
      delay: { perf: 42, trust: -3, team: -1, rep: -4, risk: 6 }
    }[strategy];
    var text = seedOrMatter ? String(seedOrMatter.topic || seedOrMatter.title || '') + ' ' +
      String(seedOrMatter.conflict || seedOrMatter.body || '') : '';
    if (/资金|预算|财政|拨付|债务|库款|采购/.test(text)) {
      if (strategy === 'robust') { base.team -= 1; base.risk -= 1; }
      if (strategy === 'aggressive') { base.trust += 1; base.team -= 1; base.risk += 2; }
      if (strategy === 'harmonious') { base.risk -= 1; }
    }
    if (/救助|养老|群众|居民|村民|低保|残疾|儿童|安置/.test(text)) {
      if (strategy === 'robust') { base.rep += 2; base.trust += 1; }
      if (strategy === 'aggressive') { base.rep -= 3; }
      if (strategy === 'delay') { base.rep -= 2; }
    }
    if (/安全|事故|隐患|消防|防汛|危桥/.test(text)) {
      if (strategy === 'robust') base.risk -= 2;
      if (strategy === 'delay') base.risk += 3;
    }
    if (crossLineRole) {
      if (strategy === 'robust') { base.perf += 2; base.risk -= 1; }
      if (strategy === 'aggressive') { base.team -= 1; base.risk += 2; }
    }
    var projectId = seedOrMatter && (seedOrMatter.projectId ||
      seedOrMatter.context && seedOrMatter.context.projectId);
    if (projectId && !crossLineRole) {
      base.project = {
        robust: { progress: 2, quality: 9, legitimacy: 7, support: 5, cost: 5, debt: 1, momentum: 6 },
        aggressive: { progress: 7, quality: -5, legitimacy: -8, support: -7, debt: 10, risk: 11, momentum: 8 },
        harmonious: { progress: 1, quality: 2, legitimacy: 2, support: 4, cost: 2, momentum: 3 },
        delay: { progress: -2, quality: -5, legitimacy: -5, support: -6, risk: 7, momentum: -8 }
      }[strategy];
      base.project.id = projectId;
    }
    return base;
  }

  function seedHash(seed) {
    var h = 0, id = String((seed && (seed.seedId || seed.topic)) || '');
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return h;
  }
  /* 旧种子选项按冲突形态分结构：完成认定看核验、资金看排队、名单看公示、
   * 安全看停复工、分歧看责任划分……同一形态再按种子分三种取舍呈现
   * （核验/责任/公开等不同代价轴），不再共用一套骨架靠换名词区分。 */
  var LINE_TOOL = { mca:'救助名额', justice:'合法性意见', fin:'预算盘子', org:'编制职数',
    prop:'宣传口径', polaff:'平安考核', superv:'线索核查', office:'督查清单', gov:'县级统筹',
    govOffice:'督办工单', dev:'项目审批', tech:'技改核验', fsr:'国资审核', tax:'征管稽查',
    tobacco:'专卖许可', health:'医保结算', hrss:'社保待遇', pub:'警力调度', culture:'旅游执法',
    mem:'安全执法', housing:'预售监管', transport:'治超执法', agri:'补贴核定', court:'执行查控',
    proc:'法律监督', cyber:'平台约谈', edu:'学位名额', audit:'审计取证', water:'水量调度',
    united:'协商安排', policy:'调研论证', power:'业扩接电', data:'数据核查', natres:'用地指标',
    mee:'排污许可', npc:'议案督办' };
  function legacyForm(seed, ctx) {
    var text = String(seed.topic || '') + ' ' + String(seed.conflict || '');
    if (/隐患|事故|停产|消防|危桥|泄漏|爆炸/.test(text)) return 'safety';
    if (/投诉|信访|联名|公开质疑|舆情|上访/.test(text)) return 'public';
    if (/已经办完|算完成|报了完成|能算办完|先算完成|已办结/.test(text)) return 'completion';
    if (/名单|名额|资格|排队|学位|床位|公示/.test(text)) return 'roster';
    if (/资金|预算|拨付|经费|债务|库款|采购|拖欠.*款|缺口/.test(text)) return 'money';
    if (/积压|逾期|久拖|未办结|长期未/.test(text)) return 'backlog';
    if (/谈不拢|分歧|争议|推诿|责任不清|互相扯皮/.test(text)) return 'dispute';
    if (/排序|先后|优先|批次|插队|顺序/.test(text)) return 'sequence';
    if (/规则|口径|制度|标准|办法|规范性文件|备案/.test(text)) return 'rule';
    if (/查出|不一致|对不上|未核|造假|虚报/.test(text)) return 'verify';
    return 'general';
  }
  MC.legacyForm = legacyForm;
  /* 法检纪旧种子同样按冲突形态分结构，动词只用座位权限内的程序动作：
   * 法院立案/审判/执行/再审，检察批捕/起诉/监督/公益诉讼，
   * 纪委线索/初核/立案/留置/问责；不写干预个案结果的选项。 */
  var SEAT_FORM_LABELS = {
    court: {
      completion: [['逐案核审限与结案质量，{O}据实报结','通报虚假结案，追究承办法官责任','先结证据齐的案件，余下挂账督办','先按结案上报，案卷以后再补'],
        ['抽查{O}案卷，裁判文书齐全才结案','退回虚报结案，限{DL}重新审理','已宣判的先结，未送达的限期送达','维持原结案数，等上级评查']],
      backlog: [['专班清{O}积案，逐案定开庭日','约谈拖延法官，逾期通报','先清超审限最久一批','继续排队，等法官补齐'],
        ['{O}积案清单上墙，逐案办结','暂停新分案，全力清旧案','按难易分批，简案先清零','维持现状，等集中清理']],
      dispute: [['合议庭定{O}争议焦点，{DL}开庭','对推诿庭室通报并重新分案','先调解无争议部分，争议依法裁判','等当事人自行协商'],
        ['审判委员会讨论{O}法律适用','压实承办法官审限责任','诉前调解与立案登记并行','暂缓排期，等证据补齐']],
      public: [['公开{O}审判流程和办结时限','查处虚假诉讼，再回应诉求','先办最集中诉求，余下逐件答复','先不回应，等热度过去'],
        ['院长接访{O}当事人并公开答复','严查缠访闹访，诉求依法处理','约谈各方，先解决能办的','只发情况说明，不承诺结果']],
      money: [['案款逐笔核对，{O}按序发放','冻结涉案账户，先保执行到位','分期执行，申请人同意再分批','暂缓发放，等案款到账'],
        ['{DL}排定{O}执行顺序并公示','查封拍卖涉案财产保执行','保一半执行款，余款继续查控','先拖欠案款，保账面平衡']],
      verify: [['逐案评查{O}，再定处置','暂停{O}结案，查清问题再办','边评查边审理，先办无疑点案','等评查报告齐了再说'],
        ['案卷与庭审记录对不上就退回重审','造假虚报的通报并追责','疑点挂账，其余先行审理','先按报送数据上报']],
      general: [['依法立案审理{O}，{DL}见结果','限期审结{O}，逾期约谈承办法官','先调解后裁判，分步化解','暂缓排期，等证据补齐'],
        ['{DL}定{O}合议庭和审限节点','执行查控先行，限{P}{DL}履行','分阶段审理，先保最急部分','维持现状，下月再议'],
        ['再审审查{O}，符合条件才启动','集中执行攻坚，余案让路','协调各方共同承担','等上级法院指导意见']]
    },
    proc: {
      completion: [['逐案核{O}办结质量，属实才结案','通报虚假办结，追究承办检察官','先结证据齐的，余下挂账督办','先按办结上报，卷宗以后再补'],
        ['抽查{O}卷宗，决定文书齐全才认定','退回虚报办结，限{DL}重新审查','已决定的先结，未决定的限期办','维持原办结数，等上级评查']],
      backlog: [['专班清{O}积压，逐案定审查期限','约谈拖延承办人，逾期通报','先清羁押期限最紧一批','继续排队，等人手补齐'],
        ['{O}积压清单公开，逐案办结','暂停新受理，全力清旧案','按难易分批，简单件先清零','维持现状，等集中清理']],
      dispute: [['定{O}证据标准，{DL}作出决定','对推诿部门发检察建议','先办无争议部分，争议上检委会','等侦查机关补证后再定'],
        ['检委会讨论{O}法律适用','压实承办检察官审查责任','退回补充侦查与自行补证并行','暂缓决定，等证据补齐']],
      public: [['公开{O}审查结果和办结时限','先查不实信息，再回应诉求','先办最集中诉求，余下逐件答复','先不回应，等热度过去'],
        ['检察长接访{O}申诉人并公开答复','严查虚假申诉，诉求依法处理','约谈各方，先解决能办的','只发情况说明，不承诺结果']],
      money: [['涉案款物逐笔核对，{O}依法处置','冻结涉案资金，先保追赃挽损','分期追缴，责任人同意再分批','暂缓处置，等资金到账'],
        ['{DL}排定{O}追缴顺序并公示','查封涉案财产保追赃','保一半挽损，余款继续追缴','先拖欠处置，保账面平衡']],
      verify: [['逐案核清{O}证据，再定处置','暂停{O}决定，查清问题再办','边审查边补证，先办无疑点部分','等核查报告齐了再说'],
        ['卷宗与证据对不上就退回补侦','造假虚报的通报并追责','疑点挂账，其余先行审查','先按报送数据上报']],
      general: [['依法审查{O}，{DL}作出决定','扩大法律监督，限{P}{DL}整改','沟通补证后再决定','暂缓决定，等证据补齐'],
        ['{DL}定{O}批捕起诉审查节点','公益诉讼先行，限{P}{DL}整改','分阶段审查，先保最急部分','维持现状，下月再议'],
        ['抗诉审查{O}，符合条件才提出','集中监督攻坚，余事让路','协调各方共同承担','等上级检察院指导意见']]
    },
    superv: {
      completion: [['逐件核{O}整改实效，属实才认定','通报虚假整改，追究经办人','先办结已整改到位的，余下挂账督办','先按整改完成上报，材料以后再补'],
        ['抽查{O}整改现场，证据齐全才认定','退回虚报整改，限{DL}重新整改','已落实的先办结，未落实的限期办','维持原办结，等巡察回头看']],
      backlog: [['专班清{O}线索积压，逐件定处置期限','约谈拖延承办人，逾期通报','先清积压最久一批','继续排队，等人手补齐'],
        ['{O}线索清单上墙，逐件办结','暂停新受理，全力清旧线索','按难易分批，简单件先清零','维持现状，等集中清理']],
      dispute: [['划清{O}责任，{DL}各担一段','定牵头室组，逾期约谈{P}','先办无争议部分，争议上会定','等上级纪委协调后再定'],
        ['当面定{O}分工，写进会议纪要','压实主责单位，其余配合','各让一步，先保运转不停','维持现状，谁都不先动']],
      public: [['公开{O}核查结果和办结时限','先查不实举报，再回应诉求','先办最集中诉求，余下逐件答复','先不回应，等热度过去'],
        ['书记接访{O}反映人并公开答复','严查诬告陷害，诉求依法处理','约谈各方，先解决能办的','只发情况说明，不承诺结果']],
      money: [['涉案资金逐笔核对，{O}依法追缴','冻结涉案账户，先保挽回损失','分期追缴，责任人同意再分批','暂缓追缴，等资金到账'],
        ['{DL}排定{O}追缴顺序并通报','查封涉案财产保追缴','保一半挽损，余款继续追缴','先拖欠处置，保账面平衡']],
      verify: [['初核{O}线索，查清后提处置建议','立案审查调查，谈话函询{P}','督促{P}自查整改，纪委跟踪核验','暂存线索，继续观察'],
        ['逐项核清{O}，再定处置','暂停{O}，查清问题再办','边核边办，先办无疑点部分','等核查报告齐了再说']],
      general: [['初核{O}线索，{DL}提处置建议','立案审查，限{P}{DL}说明情况','督促自查整改，跟踪核验','暂存线索，继续观察'],
        ['{DL}定{O}核查节点和责任人','问责先行，限{P}{DL}整改','分阶段核查，先保最急部分','维持现状，下月再议'],
        ['巡察回头看{O}，整改不到位不办结','集中核查攻坚，余事让路','协调各方共同承担','等上级纪委指导意见']]
    }
  };
  function seatFormLabels(seatKind, profile, seed, ctx, O, P) {
    var form = legacyForm(seed, ctx);
    var table = SEAT_FORM_LABELS[seatKind];
    var variants = table[form] || table.general;
    /* 语义守卫：起诉/批捕事项不套抗诉审查，再审变体只给再审事项。 */
    variants = variants.filter(function (v) {
      var joinedV = v.join('|');
      if (/抗诉审查/.test(joinedV) && !/抗诉|裁判|判决/.test(O)) return false;
      if (/再审审查/.test(joinedV) && !/再审|申诉/.test(O)) return false;
      if (/公益诉讼先行/.test(joinedV) && !/公益|环境|食品|药品/.test(O)) return false;
      return true;
    });
    if (!variants.length) variants = table.general;
    var picked = variants[seedHash(seed) % variants.length];
    var labels = {};
    ['robust','aggressive','harmonious','delay'].forEach(function (st, i) {
      labels[st] = picked[i].replace(/\{O\}/g, O).replace(/\{P\}/g, P)
        .replace(/\{DL\}/g, ctx.deadlineText);
    });
    if (O && labels.robust.indexOf(O) < 0) labels.robust = O + '：' + labels.robust;
    Object.keys(labels).forEach(function (k) {
      labels[k] = labels[k].replace(/(初核|依法审查|依法立案审理|立案审查)\1/g, '$1')
        .replace(/线索线索/g, '线索');
    });
    return labels;
  }
  var FORM_LABELS = {
    completion: [
      ['不核不算：{DL}核实{O}再认定','退回完成报告，追责经办人','先认已核实部分，余下挂账整改','先按完成上报，缺口以后再补'],
      ['现场复核{O}，属实才结案','完成报告作废，限{DL}重新申报','已落实的先结，未落实的限期办','口头认定完成，材料以后补'],
      ['核查结果公开，{O}据实认定','通报假完成，扣减相关考核','分两批认定，先结证据齐的','维持原认定，等上级抽查'],
      ['逐项对账{O}，差一项不结案','冻结相关拨付，核清再恢复','先结无差错部分，差错项限期纠','按原报告认定，差错下轮纠'],
      ['请审计抽查{O}完成情况','问责虚报经办人，重新核报','单位自查自纠，县里复验','等审计进点时再核'],
      ['受益人回访确认后认定{O}','取消虚假完成，扣回相关资金','回访满意的先认，其余整改','先认定，投诉来了再处理']],
    money: [
      ['保刚性支出，{O}按轻重排队','冻结非刚性项目，先保{O}','分期拨付，单位自筹一部分','暂缓拨付，等财力好转'],
      ['{DL}排定{O}拨付顺序并公开','砍掉低效项目，资金全压{O}','保一半进度，余款下月再议','先拖欠应付款，保账面平衡'],
      ['用{T}保{O}，压一般性开支','举债也要保{O}进度','各项目等比例压减','等上级转移支付到账再定']],
    roster: [
      ['公示复核后定{O}名单','清退不合格，追回已发待遇','先保最困难一批，其余排队公示','名单先不定，等核查结果'],
      ['逐户核对{O}资格，停错补漏','先批量停发，申诉后再恢复','基层先自查，县里抽查公示','维持原名单，等审计口径'],
      ['公开评分排序，{DL}定{O}名单','取消插队名额，违规的清退','急难先行，余下按序轮候','暂缓公示，先内部协调']],
    safety: [
      ['先停高风险点，验收后复工','全面停产整顿，{DL}复查','限产运行，专人盯守隐患点','继续运行观察，等检查通知'],
      ['逐点排查{O}，隐患不过夜','查封涉事场所，追责负责人','先整改最危险部位，其余限期','发提醒函，等单位自查'],
      ['停用问题设施，替代方案同步上','停业整顿，整改不到位不复工','边运行边整改，每日报告','等专项检查时一并处理']],
    public: [
      ['公开{O}核查结果和办结时限','先查不实信息，再回应诉求','先办最集中诉求，余下逐件答复','先不回应，等热度过去'],
      ['{DL}当面答复{O}投诉人并公开','严查造谣账号，诉求另行处理','约谈各方，先解决能办的','只发情况说明，不承诺时限'],
      ['逐件核实{O}投诉，属实就整改公开','通报处理结果，追责失职人员','先退费补偿，再谈责任划分','压住舆情，等风头过了再办']],
    backlog: [
      ['专班清{O}积压，逐件办结到{DL}','约谈拖延单位，逾期问责','先清积压最久一批','继续排队，等人手补齐'],
      ['{O}积压清单公开，逐件定办结日','暂停新受理，全力清旧账','按难易分批，简单件先清零','维持现状，等下轮集中清理'],
      ['增派人手清{O}，每日报进度','拖延最久的先问责再清理','基层分片包干，县里督办','先登记造册，办结以后再说']],
    dispute: [
      ['划清{O}各方责任，{DL}各担一段','定牵头单位，逾期约谈{P}','先办无争议部分，争议上会定','等上级协调后再定'],
      ['当面定{O}分工，写进会议纪要','压实主责单位，其余配合','各让一步，先保运转不停','维持现状，谁都不先动'],
      ['用{T}定责任，争议项单独裁','通报推诿单位，限期接手','分担成本，先办急难部分','请上级出面协调，暂缓推进'],
      ['{DL}定{O}牵头和配合清单','推诿的先问责再分工','争议项单独议，无争议先办','等各方意见统一再定'],
      ['按职责清单划分{O}责任','限{P}{DL}接手并报告','各担一段成本，先保运转','暂缓划分，维持现状'],
      ['现场办公定{O}分工','通报扯皮单位，限期整改','先解决急难部分，责任后算','请上级协调，暂缓推进']],
    sequence: [
      ['公开排序标准，{O}按序推进','重点优先，其余项目先叫停','分批轮换，急难的先行','维持原顺序，不再调整'],
      ['{DL}定{O}批次名单并公示','取消插队，违规的排到最后','第一批保急难，第二批保覆盖','批次先不定，等资源到位'],
      ['按轻重缓急排队，插队不受理','集中资源先攻最难一批','各片区轮流推进，不落下谁','谁催得急先办谁']],
    rule: [
      ['定{O}新口径，设过渡期再执行','{DL}起一律按新口径办','新老划断，存量分步消化','暂缓定口径，继续个案处理'],
      ['{O}口径公开征求意见后定稿','旧口径立即作废，违规追责','先试点新口径，再全面推开','等上级细则出台再定'],
      ['用{T}统一口径，例外要审批','强推新规，不适应者自行调整','保留存量权益，增量按新规','只发指导意见，不定硬口径']],
    verify: [
      ['逐项核清{O}，再定处置','暂停{O}，查清问题再办','边核边办，先办无疑点部分','等核查报告齐了再说'],
      ['抽查记录与现场，对不上就退回','造假虚报的通报并追责','疑点挂账，其余先行办理','先按报送数据上报'],
      ['第三方复核{O}，结果公开','冻结相关资金，核清再解冻','单位自查自报，县里抽验','维持原结论，不再复核'],
      ['用{T}核{O}，疑点逐个核清','限{P}{DL}说明不一致原因','先办记录齐的部分，疑点另册','等上级核查口径再定'],
      ['现场核对{O}，记录与实物一致才过','通报数据造假，扣减考核','自查自纠后县里复验','维持原数据，投诉来了再核'],
      ['{DL}核清{O}差错并公开','冻结相关资格，核清再恢复','差错项限期纠，其余先行','暂缓核查，下月集中办']],
    general: [
      ['用{T}定{O}，{DL}见结果','强推{O}，逾期约谈{P}','与{P}分担，先办急难部分','暂缓{O}，观察一段时间'],
      ['{DL}定{O}牵头人和办结标准','限{P}{DL}整改，每日督办','分阶段推进，先保最急部分','等条件成熟再启动'],
      ['先试点{O}，见效再扩面','集中力量攻坚，余事让路','协调各方共同承担','维持现状，下月再议'],
      ['{DL}定{O}处置方案并公示','限{P}{DL}拿出整改结果','先办群众最急部分，余下排队','暂缓处置，等情况明朗'],
      ['逐项推进{O}，每周报进度','通报拖延单位，逾期问责','基层先行，县里督办','维持现状，观察一个月'],
      ['用{T}保{O}运转，缺口另行筹措','集中攻坚{O}，其余事项让路','分片推进，不落下急难户','等资源到位再启动']]
  };
  function formLabels(profile, seed, ctx, O, P) {
    var form = legacyForm(seed, ctx);
    var variants = FORM_LABELS[form] || FORM_LABELS.general;
    var picked = variants[seedHash(seed) % variants.length];
    var tool = LINE_TOOL[profile.line] || '督办权';
    var labels = {};
    ['robust','aggressive','harmonious','delay'].forEach(function (st, i) {
      labels[st] = picked[i].replace(/\{O\}/g, O).replace(/\{P\}/g, P)
        .replace(/\{DL\}/g, ctx.deadlineText).replace(/\{T\}/g, tool);
    });
    var joined = Object.keys(labels).map(function (k) { return labels[k]; }).join('|');
    if (O && labels.robust.indexOf(O) < 0) labels.robust = O + '：' + labels.robust;
    if (P && P !== '承办单位与受影响方' && joined.indexOf(P) < 0) labels.aggressive = labels.aggressive + '，约谈' + P;
    if (joined.indexOf(ctx.deadlineText) < 0)
      labels.robust = ctx.deadlineText + labels.robust;
    return labels;
  }
  function generatedOptions(profile, seed, crossLineRole, coordinationRole, ctx) {
    /* 选项只写动作和取舍，短句；不复述资源、评价指标和红线口号。 */
    ctx = ctx || contextFor(profile, seed, crossLineRole, coordinationRole);
    var chief = profile.seat === 'gov-exec' || profile.seat === 'gov-deputy' ?
      ({ county: '县长', city: '市长', province: '省长', central: '总理' }[profile.band] || '县长') :
      chiefTitleOf(profile), labels;
    function short(x, n) { x = String(x || ''); return x.length > n ? x.slice(0, n) : x; }
    var O = shortNounText(ctx.object, 12);
    var P = String(ctx.opponent || '');
    if (P === '承办单位与受影响方') P = '承办单位';
    if (P.length > 10) { var tail = P.replace(/^.*的/, ''); P = tail.length >= 2 ? tail : short(P, 10); }
    if (crossLineRole) {
      labels = {
        robust: '只审' + (LINE_TOOL[profile.line] || '本部门') + '这一环，' + ctx.deadlineText + '出意见',
        aggressive: O + '不合规部分退回，限' + ctx.deadlineText + '整改',
        harmonious: '先审无争议部分，争议列补件清单',
        delay: '等主责部门补齐依据再审' };
    } else if (/^discipline-/.test(profile.seat)) {
      labels = seatFormLabels('superv', profile, seed, ctx, O, P);
    } else if (/^court-/.test(profile.seat)) {
      labels = seatFormLabels('court', profile, seed, ctx, O, P);
    } else if (/^procuratorate-/.test(profile.seat)) {
      labels = seatFormLabels('proc', profile, seed, ctx, O, P);
    } else if (profile.seat === 'staff') {
      labels = {
        robust: '查清' + O + '卡点，请主管定口径',
        aggressive: '先核' + O + '重点疑点，同步请示',
        harmonious: '补齐' + O + '情况再汇报，不先承诺',
        delay: '登记在办，等主管明确口径' };
    } else if (profile.seat === 'inner-chief' || /-inner$/.test(profile.seat)) {
      labels = {
        robust: '拟' + O + '方案，报' + chief + '审定',
        aggressive: '先办本科室环节，限' + P + ctx.deadlineText + '补依据',
        harmonious: '征求意见后分步试点' + O,
        delay: '暂缓拟稿，等数据补齐' };
    } else {
      /* 县主官/副职/市省部/统筹座位共用形态结构，座位差异由标题决策对象、
       * 正文与下面的层级落点体现，不再各有一套换名词骨架。 */
      labels = formLabels(profile, seed, ctx, O, P);
      if (coordinationRole && /属地/.test(coordinationRole)) {
        labels.robust = '现场协调：' + labels.robust;
        labels.delay = '继续观察，请县级部门定口径';
      } else if (coordinationRole && /统筹|督办|定方向/.test(coordinationRole)) {
        labels.robust = labels.robust + '，' + ['定牵头部门与逾期责任', '牵头名单公示，逾期通报',
          '按' + bandLineNouns(profile)[2] + '节点销账', '责任人名单报主要领导'][seedHash(seed) % 4];
      } else if (/-deputy$/.test(profile.seat) || profile.seat === 'gov-exec' || profile.seat === 'gov-deputy') {
        labels.robust = '分管先办，' + labels.robust;
        labels.harmonious = labels.harmonious + '，全局报' + chief + '定';
      } else if (profile.band === 'city' || profile.band === 'province' || profile.band === 'central') {
        /* 市/省/中央选项落点按条线盘子/口径/督查轮换，不再每件同一句尾巴。 */
        var bn = bandLineNouns(profile);
        var unit = profile.band === 'central' ? '省份' : profile.band === 'province' ? '市县' : '区县';
        var pick = function (arr, salt) {
          return arr[Math.floor(hash((seed.seedId || seed.topic) + '|' + profile.band + '|' + salt) * arr.length)];
        };
        labels.robust = labels.robust + '，' + pick([
          '各' + unit + '名单公示后执行', '先保急难' + unit + '，余下排队',
          '考核结果与' + bn[0] + '挂钩', bn[2] + '结果通报各' + unit,
          '困难' + unit + '单独核定', '按' + bn[1] + '逐' + unit + '验收'], 'robust');
        labels.aggressive = labels.aggressive + '，' + pick([
          '末位' + unit + '约谈', bn[2] + '不合格的' + unit + '扣减' + bn[0],
          '进度落后的' + unit + '通报', '插队争' + bn[0] + '的取消资格',
          '逾期' + unit + '负责人会上说明', '虚报进度的' + unit + '取消增量'], 'aggressive');
        labels.harmonious = labels.harmonious + '，' + pick([
          '先选两个' + unit + '试点', '困难' + unit + '过渡期延长',
          '分两批扩面，先保覆盖', '各' + unit + '轮流推进',
          '先保困难' + unit + '，其余排队公示', '试点' + unit + '先行，经验再推广'], 'harmonious');
      }
    /* 卡点写在正文里，选项不再统一缀「先解卡点」尾巴。 */
    }
    return ['robust', 'aggressive', 'harmonious', 'delay'].map(function (strategy) {
      return { label: labels[strategy], strategy: strategy, verb: profile.verbs[0],
        effects: generatedEffects(strategy, seed.scale, crossLineRole, seed, profile) };
    });
  }
  function adaptOptions(profile, seed, crossLineRole, coordinationRole, ctx, audit) {
    var countyChiefCurated = seed.curated && seed.line === profile.line && profile.band === 'county' &&
      ['department-chief','party-dept-chief','discipline-chief','gov-chief','police-chief','court-chief','procuratorate-chief','npc-chief'].indexOf(profile.seat) >= 0 && !crossLineRole && !coordinationRole;
    var source = countyChiefCurated && seed.curatedOptions.length ? seed.curatedOptions :
      seed.proposedOptions.length ? seed.proposedOptions : null;
    if (!source) return generatedOptions(profile, seed, crossLineRole, coordinationRole, ctx);
    return source.map(function (option) {
      var label = option.label || option.text || '';
      var hit = forbiddenHit(profile, label);
      var effects = clone(option.effects || generatedEffects(option.strategy || 'robust', seed.scale, crossLineRole, seed, profile));
      if (effects.project && effects.project.id)
        effects.project.id = MC.projectIdForBand(effects.project.id, profile.band);
      delete effects.achievement; delete effects.achievementKind;
      if (hit) {
        var rewritten = fallbackVerb(profile) + '有权部门处理' + ctx.object + '，自己只督办接口';
        audit.rewrites.push({ from: label, to: rewritten, forbidden: hit });
        label = rewritten;
      }
      return { label: label, strategy: option.strategy || 'robust', verb: hit ? fallbackVerb(profile) : profile.verbs[0],
        effects: effects, rewritten: !!hit };
    });
  }
  var TERRITORIAL_LINES = ['gov','govOffice','mca','housing','health','edu','transport','water','agri',
    'mee','mem','pub','samr','justice','culture','hrss','medins','natres','commerce','org','prop','cyber','data','tech','dev','fin'];
  var LOCAL_KEYWORDS = /村|社区|居民|村民|群众|物业|停车|网格|信访|救助|养老|低保|残疾|儿童|学校|医院|道路|桥梁|河道|防汛|消防|安全|环境|垃圾|市场|商户|土地|宅基地|农田|纠纷|调解|治安|反诈|就业|医保|社保|住房|危房|供水|公交|食品|殡葬|婚姻|退役|安置|应急|储备|热线|工单/;
  var COORDINATION_LINES = ['gov','govOffice','dev','fin','mca','housing','health','edu','transport','water',
    'agri','mee','mem','pub','samr','justice','culture','hrss','medins','natres','commerce','office','data','tech'];
  var MAJOR_KEYWORDS = /财政|预算|资金|资格|名单|债务|库款|项目|工程|产业|招商|稳定|信访|安全|事故|防汛|救灾|民生|学校|医院|道路|供水|环境|土地|住房|就业|救助|养老|干部|班子|改革|重大|全县|全市|全省/;
  function coordinationRoleFor(profile, seed) {
    var seat = profile.seat || '';
    var territorial = profile.platform === 'street' || profile.platform === 'township' ||
      /^territorial-/.test(seat) || (seat === 'staff' && profile.line === 'gov' && profile.band === 'town');
    var text = seed.topic + ' ' + seed.conflict;
    if (territorial) {
      if (TERRITORIAL_LINES.indexOf(seed.line) < 0) return null;
      if (!LOCAL_KEYWORDS.test(text)) return null;
      if (/机关职数|机构编制|机要文件|宣传阵地|涉案资金冻结|公益诉讼|诉前文书|检察机关|工业技术改造|境外公司|代持股/.test(text)) return null;
      if (profile.platform === 'street' &&
          /农田|渔业|河道采砂|渡口渡船|农村集体|养殖区/.test(text) &&
          !/社区|居民|物业|供水|防汛/.test(text)) return null;
      if (seat === 'staff' && seed.scale > 3) return null;
      if (seat === 'territorial-chief' && seed.scale > 4) return null;
      return seat === 'staff' ? '属地初审与上报' :
        seat === 'territorial-deputy' ? '分片协调与督办' : '属地协调与初审';
    }
    var coordinationSeat = ['gov-chief','party-chief','gov-deputy','party-deputy','gov-exec','standing-member']
      .indexOf(seat) >= 0 || profile.lines.indexOf('*') >= 0;
    if (!coordinationSeat) return null;
    if (COORDINATION_LINES.indexOf(seed.line) < 0 &&
        !(profile.seat === 'party-chief' && ['org','prop','united','polaff'].indexOf(seed.line) >= 0)) return null;
    if (/机关车辆|组织部谈话|年报核验|政策解读|政务云|专题调研|机要文件|宣传阵地|机构编制/.test(text)) return null;
    if (seed.scale < 2 || !MAJOR_KEYWORDS.test(text)) return null;
    if (/现在能算办完吗/.test(text) && seed.scale < 4) return null;
    return seat === 'gov-chief' ? ({ county: '县级统筹', city: '市级统筹', province: '省级统筹', central: '全国统筹' }[profile.band] || '本级统筹') :
      seat === 'party-chief' ? '定方向并压实责任' : '分管督办';
  }
  /* 每条线真正管的事的关键词：旧种子进本线供给前先过语义关，
   * 文本里没有本线权力对象的，不许靠换名词硬套进来。 */
  var LINE_KEYWORDS = {
    mca: /救助|养老|社区|群众|受益|安置|残疾|儿童|慈善|低保|特困|居民|救灾|殡葬|婚姻|收养|退役|社会组织|福彩|区划|地名|妇女/,
    justice: /复议|应诉|诉讼|合法性|执法|合同|调解|矫正|安置帮教|处罚|规范性文件|法律援助|律师|公证|鉴定|普法|戒毒|法治/,
    fin: /资金|预算|经费|拨付|采购|债务|补贴|库款|国库|决算|绩效|资产|转移支付|非税|票据|会计|财政/,
    org: /干部|任免|班子|编制|职数|考核|公务员|人事|基层组织|人才|考察|招录|调配|档案|培训|挂职|轮岗/,
    prop: /宣传|舆情|新闻|出版|版权|广播|电视|意识形态|文化阵地|谣言|自媒体|发行|播出/,
    polaff: /政法|平安|信访|矛盾|治安|维稳|案件协调|执法司法|扫黑|网格|群体性|政治安全/,
    superv: /线索|初核|立案|留置|审查调查|谈话函询|巡察|问责|纪律|处分|廉政|打听案情|说情/,
    office: /文稿|会议|督查|督办|保密|档案|社会工作|志愿|批示|日程|用印|值守|纪要|基层减负/,
    gov: /重大|统筹|跨部门|财政|土地|能耗|民生|安全|项目|改革|招商|营商|交办|协调/,
    govOffice: /政务|会议|公文|督办|信访|公开|热线|机关事务|用房|车辆|接待|窗口|工单/,
    dev: /规划|项目|投资|立项|产业|商务|市场|药品|能源|储备|价格|审批|核准|产能|外贸|消费|信用|特种设备|食品/,
    tech: /科技|科研|成果|高新|创新|研发|技改|产业|专精特新|中小企业|工业互联网|知识产权|专利|商标|无线电/,
    fsr: /金融|集资|担保|小贷|国企|国有|资产|产权|资本收益|盘活|僵尸|混改|重组|风险处置/,
    tax: /税务|税收|征管|稽查|发票|虚开|偷逃|骗税|退税|优惠|减税|个税|欠税|税源|纳税/,
    tobacco: /烟草|烟叶|烟农|零售户|专卖|假烟|走私|货源|配给|许可|无证经营/,
    health: /医疗|医院|床位|医护|医保|疾控|疫情|公共卫生|生育|中医药|卫生监督|定点|结算|骗保/,
    hrss: /社保|社会保险|养老金|就业|培训补贴|劳动|欠薪|仲裁|事业单位|职称|人事档案|待遇/,
    pub: /治安|刑侦|案件|警力|反诈|户籍|交管|出入境|执法|涉案|稳定|派出所|拘留/,
    culture: /文化|旅游|景区|文物|非遗|演出|公共文化|旅行社|导游|博物馆|图书馆/,
    mem: /安全|事故|隐患|应急|消防|救援|防汛|防灾|危化|矿山|停产|物资|预案|演练|救灾/,
    housing: /住房|房地产|预售|烂尾|保交房|老旧小区|市政|建筑|施工|物业|城管|违建|维修资金|供水|燃气/,
    transport: /道路|公路|客运|货运|公交|治超|超限|超载|营运|桥梁|出行|班线|站场|路政|养护/,
    agri: /粮食|农田|耕地|补贴|宅基地|集体|农机|农产品|农村|养殖|种子|化肥|村集体|人居环境/,
    court: /诉讼|审判|执行|立案|裁判|保全|案款|庭审|审限|合议庭|上诉|司法救助|陪审/,
    proc: /批捕|逮捕|起诉|公诉|监督|公益诉讼|羁押|证据|未成年|申诉|抗诉|刑罚执行/,
    cyber: /舆情|网络|谣言|数据安全|个人信息|自媒体|删帖|平台|账号|网站|备案/,
    edu: /教育|学校|学生|教师|学位|招生|校园|体育|青年|幼儿园|校外培训|学籍|校车|赛事/,
    audit: /审计|整改|经济责任|线索移送|取证|预算执行|专项资金|超概算|结转结余|回头看/,
    water: /防洪|防汛|水库|供水|灌溉|河湖|采砂|堤防|饮水|山洪|泄洪|取水|水费|岸线/,
    united: /社会各界|各界协商|民族|宗教|民营|商会|新的社会阶层|侨务|代表人士|政治安排/,
    policy: /调研|课题|改革方案|试点|文稿|智库|决策咨询|政策跟踪|样本|论证|讲话/,
    power: /供电|电网|停电|业扩|接电|抢修|线损|负荷|窃电|农网|变压器|线路/,
    data: /统计|普查|调查|数据质量|直报|样本|数据共享|微观数据|造假|催数/,
    natres: /土地|用地|耕地|矿产|规划|不动产|登记|出让|占地|批地|发证|楼盘/,
    mee: /环境|污染|环评|排污|监测|督察|生态|排放|企业.*整改|空气|水质|土壤/,
    npc: /代表|议案|建议|监督|任免|预算审查|执法检查|履职|常委会|审议/
  };
  function crossRelevant(profile, seed) {
    var text = seed.topic + ' ' + seed.conflict;
    if (profile.line === 'superv') return /责任|违规|纪律|投诉|资金|问责/.test(text);
    var keywords = LINE_KEYWORDS[profile.line];
    if (keywords) return keywords.test(text);
    var duties = String(profile.lineDuties || '');
    return duties.split(/[、与和]/).some(function (word) {
      return word.length >= 2 && text.indexOf(word.slice(0, 2)) >= 0;
    });
  }
  /* 通用工程/资金骨架只在真有工程资金语境的线成立；政研、组织等线
   * 出现施工索赔、资金方时间表就是换名词硬套，直接拒绝。 */
  var GENERIC_SKELETON_RE = /资金方|施工方|索赔函|窝工|社会资本方|变更签证|停待损失|协同单位问衔接|受益群众代表第二次|演示数据顶了实测|测算与实际两张皮/;
  var SKELETON_OK_LINES = ['housing','transport','water','dev','gov','agri','mem','natres','mee','power','edu','health','fsr','tech'];
  MC.legacySemanticOk = function (profile, seed) {
    if (seed.curated) return true;
    /* 项目状态克隆骨架（每线一份副本）本靠项目状态闸门触发，
     * 新核心有项目节点与处置回报承接，不再当新鲜事项硬套各线。 */
    if (seed.projState) return false;
    /* 试点协作类种子正文是框架说明（本级负责/不代替地方/逐级衔接），
     * 不是玩家事项，不进旧种子展示。 */
    if (/本级负责|不代替地方|逐级衔接|不向某县/.test(seed.topic + seed.conflict)) return false;
    var text = seed.topic + ' ' + seed.conflict;
    if (GENERIC_SKELETON_RE.test(text) && SKELETON_OK_LINES.indexOf(profile.line) < 0) return false;
    var keywords = LINE_KEYWORDS[profile.line];
    if (!keywords) return true;
    return keywords.test(text);
  };
  MC.seedSupplyClass = function (profile, input) {
    var seed = input && input.seedId && input.topic ? input : MC.extractSeed(input);
    if (profile.line === seed.line && profile.platform !== 'street' && profile.platform !== 'township' &&
        !/^territorial-/.test(profile.seat || ''))
      return MC.legacySemanticOk(profile, seed) ? 'own' : 'reject';
    if (profile.lines.indexOf(seed.line) >= 0)
      return MC.legacySemanticOk(profile, seed) ? 'own' : 'reject';
    if (coordinationRoleFor(profile, seed)) return 'coordination';
    var isProjectSeed = !!(seed.projectHint || seed.crossLine);
    var disciplineClue = profile.line === 'superv' && seed.escalationFlags.some(function (f) {
      return ['clue', 'discipline-risk', 'major-case'].indexOf(f) >= 0;
    });
    if ((isProjectSeed || disciplineClue) && crossRelevant(profile, seed)) return 'cross';
    return 'reject';
  };
  MC.adaptSeed = function (core, input, seatInput, opts) {
    opts = opts || {};
    var profile = MC.seatProfileFor(seatInput);
    if (!profile) return { ok: false, disposition: 'rejected', error: 'seat-profile-not-found' };
    var seed = MC.extractSeed(input);
    var audit = { rewrites: [], filtered: [], ignoredLegacy: seed.ignoredLegacy, crossLineRole: null,
      coordinationRole: null, supplyClass: null,
      legacyForbiddenOptions: (input && input.opts || []).filter(function (o) {
        return !!forbiddenHit(profile, o.text || o.label || '');
      }).length };
    var supplyClass = MC.seedSupplyClass(profile, seed);
    audit.supplyClass = supplyClass;
    if (supplyClass === 'reject') {
      audit.filtered.push({ reason: 'outside-jurisdiction-or-irrelevant', seedLine: seed.line, seatLine: profile.line });
      return { ok: true, disposition: 'rejected', seed: seed, seatProfile: profile, audit: audit, matter: null };
    }
    var coordinationRole = supplyClass === 'coordination' ? coordinationRoleFor(profile, seed) : null;
    var crossLineRole = supplyClass === 'cross' ? profile.crossLineRole : null;
    audit.coordinationRole = coordinationRole;
    audit.crossLineRole = crossLineRole;
    var threshold = profile.escalationThreshold;
    var flagHit = seed.escalationFlags.some(function (f) { return threshold.requiresAny.indexOf(f) >= 0; });
    var singleCase = /单个|一户|一个社区|单个社区|一户家庭/.test(seed.topic + seed.conflict) &&
      !/集体|多个|跨|全县|全市/.test(seed.topic + seed.conflict);
    var aggregate = !!(opts.allowAggregate && supplyClass === 'own' && seed.scale < 2 && !singleCase);
    var meetsThreshold;
    if (supplyClass === 'own') {
      /* 本线 scale1 个案默认下沉；供给压力下，多起同类基层上报可聚合为
       * 批量口径事项进议程，而不是靠回报复用或堆手写卡填箱。 */
      meetsThreshold = (seed.scale >= 2 || aggregate) && !singleCase;
      if (profile.seat === 'staff' || profile.platform === 'street' || profile.platform === 'township')
        meetsThreshold = seed.scale >= threshold.minScale;
    } else if (supplyClass === 'cross') {
      meetsThreshold = seed.scale >= 3;
    } else {
      meetsThreshold = (seed.scale >= threshold.minScale || opts.allowAggregate) &&
        (!threshold.requiresAny.length || flagHit || opts.allowAggregate);
    }
    var disposition = meetsThreshold ? 'agenda' : 'routine-downward';
    var ctx = contextFor(profile, seed, crossLineRole, coordinationRole);
    if (aggregate) { ctx.aggregate = true;
      ctx.decisionShort = [bandLineNouns(profile)[2] + '后统一' + shortNounText(ctx.object, 10) + '口径',
        shortNounText(ctx.object, 10) + '同类问题先办哪一批',
        '各片区' + shortNounText(ctx.object, 10) + '按什么顺序清'][seedHash(seed) % 3];
      ctx.decisionObject = ctx.object + '的批量处理口径、基层承接和例外情形';
      ctx.bodyLead = [ctx.object + '同类问题，基层已多起上报。',
        '多个乡镇街道都报了' + ctx.object + '同类情况。',
        ctx.object + '不是孤例，近月基层已多起反映。',
        '基层窗口反复接到' + ctx.object + '同类诉求。',
        ctx.object + '同类诉求在几个片区重复出现。',
        '乡镇街道汇总：' + ctx.object + '问题不止一起。'][seedHash(seed) % 6] + ctx.bodyLead; }
    if (seed.projectId) ctx.projectId = MC.projectIdForBand(seed.projectId, profile.band);
    var options = adaptOptions(profile, seed, crossLineRole, coordinationRole, ctx, audit);
    var countyChiefCurated = seed.curated && seed.line === profile.line && profile.band === 'county' &&
      ['department-chief','party-dept-chief','discipline-chief','gov-chief','police-chief','court-chief','procuratorate-chief','npc-chief'].indexOf(profile.seat) >= 0 && !crossLineRole && !coordinationRole;
    var title = countyChiefCurated ? seed.topic :
      ctx.object + '：' + (crossLineRole || ctx.decisionShort);
    var conflict = seed.conflict
      .replace(/本级政府/g, { county: '县政府', city: '市政府', province: '省政府', central: '国务院' }[profile.band] || '县政府')
      .replace(/本级/g, { town: '乡镇级', street: '街道级', county: '县级', city: '市级', province: '省级', central: '国家级' }[profile.band] || '县级')
      .replace(/报送有关方面/g, '报送了')
      .replace(/需求有关方面/g, '需求')
      .replace(/进点有关方面/g, '进点后')
      .replace(/有关方面/g, '承办单位')
      .replace(/有人建议/g, '承办单位建议')
      .replace(/有人/g, '承办单位')
      .replace(/承办环节/g, '承办单位')
      .replace(/承办机构/g, '承办单位')
      .replace(/合作双方/g, '承办单位与基层单位');
    /* 旧模板正文句式按种子分化：完成认定、催办问句、期限尾巴不再全线同一句。 */
    if (!countyChiefCurated) {
      var bh = seedHash(seed);
      conflict = conflict
        .replace(/[^。；]*?说事情已经办完，你却发现：/,
          ['报上来说已办结，核查却发现：','记录上已办结，现场却发现：',
           '承办方称已落实，复核却发现：','汇报里说办完了，抽查却发现：',
           '完成报告已交，逐项对账却发现：','经办方说都办妥了，回访却发现：',
           '清单显示已完成，实地看却发现：','上报材料齐全，核验却发现：',
           '记录上已办结，走访却发现：','结案报告已批，群众却反映：',
           '系统里显示办结，实地核对却发现：','验收表已签字，现场却发现：'][bh % 12])
        .replace(/承办单位建议先算完成、以后再补，你会怎么选？/,
          ['经办方想先结案、后补手续。','对方提出先报完成，缺口以后再补。',
           '承办方希望先过关，问题留到下轮。','经办人劝你先认定，整改慢慢来。',
           '承办方请求先过考核，整改随后跟上。','对方说先报上去，缺口他们慢慢补。',
           '经办单位希望先认定完成，问题内部消化。','承办方提出先结案，遗留问题另行处理。',
           '经办方说先办结，尾巴他们自己收。','对方请求先过节点，整改随后补齐。',
           '承办方希望先认定，缺口下月补上。','经办人说先报完成，别耽误考核。'][Math.floor(bh / 12) % 12])
        .replace(/对方又来反映，事情并没有像上次回复说的那样解决/,
          ['反映人又找上门，说上次答复的问题还在','群众再次反映，上次回复的整改没落地',
           '对方拿着旧答复来问：问题为何还在','反映人第二次来，问题仍未解决',
           '群众拿着答复函追问整改结果','对方说上次承诺的至今没兑现',
           '反映人再次上门，要求给明确说法','群众反映：答复说办了，现场没变化'][Math.floor(bh / 12) % 8])
        .replace(/局里收到这一独立业务事项。?/, '')
        .replace(/工作卡在这里，等你拿主意。?/, '卡点就在这里。')
        .replace(/(你会怎么选|你准备怎么办|你打算怎么安排|你准备怎么向对方说明情况)？/g, '');
    }
    var body = countyChiefCurated ? seed.conflict :
      (ctx.bodyLead ? ctx.bodyLead : '') + conflict +
      (/期限|本月底|下月|月底前|天内/.test(conflict) ? '' :
        (function () {
          var dl = ctx.deadlineText, tool = LINE_TOOL[profile.line] || '督办';
          var opp = String(ctx.opponent || '承办单位');
          if (opp.length > 10) { var t2 = opp.replace(/^.*的/, ''); opp = t2.length >= 2 ? t2 : opp.slice(0, 10); }
          var tails = [dl + '要定。', '期限' + dl + '。', dl + '拿出结论。', dl + '定下来。',
            '最迟' + dl + '。', dl + '，' + tool + '口径要定。',
            opp + '等着答复，' + dl + '定。', dl + '要给' + opp + '明确说法。',
            '拖过' + dl + '，责任就落到你头上。', dl + '拍板，逾期通报。',
            '节点卡在' + dl + '，不能再拖。', dl + '定方案、定责任人。',
            opp + '已催了两次，' + dl + '答复。', dl + '拿出处置意见。',
            '考核节点在' + dl + '，先定再说。', dl + '定下来，' + opp + '好执行。',
            '最晚' + dl + '，过期按拖延记。', dl + '要见结果。'];
          return tails[Math.floor(seedHash(seed) / 64) % tails.length];
        })());
    var actors = [
      { role: 'responsible-seat', name: profile.title },
      { role: 'affected-group', name: seed.actorsHint.length ? seed.actorsHint.join('、') : ctx.opponent },
      { role: crossLineRole ? 'lead-department' : 'counterparty', name: crossLineRole ? '项目主责部门' : ctx.opponent }
    ];
    if (seed.projectId) actors.push({ role: 'project', name: seed.projectId });
    var spec = {
      seedId: seed.seedId, title: title, body: body,
      source: opts.source || (seed.curated ? 'curated-seed-adapter' : 'legacy-seed-adapter'),
      kind: disposition === 'agenda' ? 'matter' : 'routine',
      seat: { profileId: profile.id, platform: profile.platform, system: profile.system, seat: profile.seat,
        band: profile.band, affairBand: profile.affairBand, line: profile.line, scope: profile.scope,
        jurisdiction: profile.jurisdiction, verbs: clone(profile.verbs), forbidden: clone(profile.forbidden) },
      seatProfileId: profile.id, seatProfile: clone(profile), seedLine: seed.line, topic: seed.topic, conflict: seed.conflict,
      projectId: ctx.projectId || null, lineProfile: MC.LINE_PROFILES && MC.LINE_PROFILES[profile.line] ? {
        id: profile.line, name: MC.LINE_PROFILES[profile.line].name,
        evaluation: profile.evaluation, redlines: clone(profile.redlines || []),
        opponents: clone(profile.opponents || []), crossLineRole: profile.crossLineRole } : null,
      disposition: disposition, context: ctx,
      conflictKey: seed.line + '|' + (seed.archetype || seed.topic.slice(0, 12)),
      skeletonKey: profile.seat + '|' + (seed.genre || 'matter') + '|' + (seed.archetype || 'general'),
      adapter: { crossLineRole: crossLineRole, coordinationRole: coordinationRole, supplyClass: supplyClass, aggregate: aggregate, form: seed.curated ? (seed.context && seed.context.form || null) : legacyForm(seed, ctx),
        rewrites: audit.rewrites, filtered: audit.filtered,
        ignoredLegacy: audit.ignoredLegacy, scale: seed.scale, escalationFlags: seed.escalationFlags,
        threshold: clone(threshold), generatedOptions: !seed.curated },
      actors: actors,
      resources: { attention: disposition === 'agenda' ? (seed.weight >= 3 || seed.scale >= 4 ? 2 : 1) : 0, weight: seed.weight,
        seatResources: clone(profile.resources) },
      deadlineMonth: Math.max(1, core.month || 1) + (seed.scale >= 4 ? 1 : 2),
      urgency: disposition === 'agenda' ? clamp(48 + seed.scale * 9, 0, 100) : 20,
      impact: clamp(35 + seed.scale * 13, 0, 100),
      weight: seed.weight, options: options,
      attentionCost: disposition === 'agenda' ? (seed.weight >= 3 || seed.scale >= 4 ? 2 : 1) : 0,
      inboxSourceKind: 'fresh-seed',
      routine: disposition === 'agenda' ? null : { anomaly: false, downward: true,
        reason: '低于' + profile.title + '升级门槛，转日常监测或下级处理' }
    };
    var matter = null;
    if (!opts.dryRun) {
      matter = MC.createMatter(core, spec);
      matter.context = clone(ctx);
      if (disposition !== 'agenda') MC.settleRoutine(core, matter);
    }
    return { ok: true, disposition: disposition, seed: seed, seatProfile: profile,
      audit: audit, matter: matter, spec: spec };
  };
  MC.auditSeedAdapter = function (templates, seatInput) {
    var core = { month: 1, matters: [], matterSeq: 0, consequences: [], routineLog: [],
      ledgers: MC.newLedgers(), perfYear: { weighted: 0, weight: 0, items: [] },
      ledgerEntries: [], achievementLedger: [], riskLedger: [], projects: [] };
    var stats = { total: 0, agenda: 0, routineDownward: 0, rejected: 0, crossLineRole: 0, coordinationRole: 0,
      ignoredTierOptions: 0, ignoredStartProject: 0, rewrites: 0, filtered: 0,
      legacyForbiddenOptions: 0 };
    (templates || []).forEach(function (template) {
      var result = MC.adaptSeed(core, template, seatInput, { dryRun: true });
      stats.total += 1;
      if (result.disposition === 'agenda') stats.agenda += 1;
      else if (result.disposition === 'routine-downward') stats.routineDownward += 1;
      else stats.rejected += 1;
      if (result.audit && result.audit.crossLineRole) stats.crossLineRole += 1;
      if (result.audit && result.audit.coordinationRole) stats.coordinationRole += 1;
      if (result.audit && result.audit.ignoredLegacy) {
        stats.ignoredTierOptions += result.audit.ignoredLegacy.tiers.length;
        if (result.audit.ignoredLegacy.hasStartProject) stats.ignoredStartProject += 1;
      }
      stats.rewrites += result.audit ? result.audit.rewrites.length : 0;
      stats.filtered += result.audit ? result.audit.filtered.length : 0;
      stats.legacyForbiddenOptions += result.audit ? result.audit.legacyForbiddenOptions || 0 : 0;
    });
    return stats;
  };
  MC.seedToMatter = function (core, seed, source) {
    var result = MC.adaptSeed(core, seed, 'county-mca-chief', { source: source || 'mca-seed' });
    return result.matter;
  };
  function openMatters(core) {
    return core.matters.filter(function (m) {
      if (m.source === 'routine-briefing' || m.kind === 'project') return false;
      if (m.kind === 'routine' && !(m.routine && m.routine.anomaly)) return false;
      return ['inbox','active','escalated','awaiting_authorization'].indexOf(m.status) >= 0;
    });
  }
  /* ---- 第5步：新 Matter 议程成为月度供给主路径 ----
   * 种子来自旧模板池，但只经 adaptSeed 进入：本线优先，跨线项目只生成本座位
   * 角色事项；抽取带重复账本冷却（seed 24月 / conflict 6月 / skeleton 2月，
   * 冷却内严格跳过，放宽轮次才允许 skeleton 与 conflict 复演，seed 永不短期复演）。 */
  MC.COOLDOWN = { seed: 24, conflict: 6, skeleton: 2, domain: 3, optionGroup: 6 };
  /* ---- 属地画像（段A补充，wang 2026-12-19）----
   * 每个县/市/省/乡镇街道有差异化画像：产业结构、财政底子、债务、
   * 积压、班子凝聚、强项短板、历史包袱。画像由属地名+层级确定性
   * 生成（同属地稳定、不同属地不同），影响事项抽取亲和、正文并发
   * 因素与选项后果幅度，不是只换地名。临江固定为经济大省高配画像。 */
  var PLACE_ARCHETYPES = [
    { key: 'park-industry', industry: '园区制造与招商项目', fiscal: '财政中游、靠园区税收', debt: '平台债务偏高',
      backlog: '园区配套欠账待清', strength: '招商与园区运转', weakness: '民生补短板慢',
      baggage: '平台债务与园区配套欠账', fiscalStress: 62, debtStress: 78, backlogLevel: 58, cohesion: 58, industryHeat: 80 },
    { key: 'agri-county', industry: '粮食与农产品加工', fiscal: '财政自给弱、靠转移支付', debt: '乡村债务分散',
      backlog: '涉农补贴与水利积案多', strength: '农业与水利底子', weakness: '财政自给与人才',
      baggage: '乡村债务与水利欠账', fiscalStress: 80, debtStress: 55, backlogLevel: 72, cohesion: 62, industryHeat: 45 },
    { key: 'resource', industry: '矿产能源与存量化工', fiscal: '财力较强但随价格波动', debt: '转型投入压着债务',
      backlog: '生态修复与职工安置积压', strength: '财力与工业基础', weakness: '产业转型慢',
      baggage: '矿山修复与职工安置', fiscalStress: 45, debtStress: 60, backlogLevel: 75, cohesion: 50, industryHeat: 66 },
    { key: 'culture-tourism', industry: '文旅与商贸服务', fiscal: '财政中游、旺季收入集中', debt: '景区投入回收慢',
      backlog: '旅游秩序与商户纠纷积压', strength: '品牌与服务业', weakness: '淡旺季波动与秩序',
      baggage: '景区投入回收与商户纠纷', fiscalStress: 58, debtStress: 52, backlogLevel: 55, cohesion: 60, industryHeat: 70 },
    { key: 'suburban', industry: '物流与都市农业', fiscal: '财政中强、土地收入占比高', debt: '征迁补偿尾巴长',
      backlog: '征迁信访与集体资产积案', strength: '区位与物流', weakness: '征迁与集体资产处置',
      baggage: '征地补偿尾巴与集体资产纠纷', fiscalStress: 55, debtStress: 72, backlogLevel: 82, cohesion: 48, industryHeat: 74 },
    { key: 'mountain-eco', industry: '生态农业与林业', fiscal: '财政弱、保运转靠上级', debt: '债务低但项目配套难',
      backlog: '地质灾害点与搬迁积压', strength: '生态与社会稳定', weakness: '交通与人才外流',
      baggage: '灾害点治理与搬迁安置', fiscalStress: 84, debtStress: 35, backlogLevel: 60, cohesion: 68, industryHeat: 38 },
    { key: 'old-industrial', industry: '装备制造与化工存量', fiscal: '财政中弱、社保支出重', debt: '国企与平台债务叠加',
      backlog: '改制遗留与社保欠账积压', strength: '产业工人与技改基础', weakness: '国企改制遗留问题',
      baggage: '厂办大集体与社保欠账', fiscalStress: 74, debtStress: 82, backlogLevel: 85, cohesion: 44, industryHeat: 58 },
    { key: 'coastal', industry: '外贸与港口物流', fiscal: '财政较强、外贸波动传导快', debt: '港口与园区投入债务中',
      backlog: '海岸生态与渔业转型积压', strength: '开放与营商环境', weakness: '用地紧张与用工成本',
      baggage: '海岸生态修复与渔业转型', fiscalStress: 40, debtStress: 50, backlogLevel: 48, cohesion: 64, industryHeat: 86 },
    { key: 'border', industry: '边贸与畜牧养殖', fiscal: '财政弱、转移支付占比高', debt: '债务低、基建欠账多',
      backlog: '边境村寨公共服务积压', strength: '稳定与边贸通道', weakness: '基础设施与医疗教育',
      baggage: '边境村寨公共服务欠账', fiscalStress: 82, debtStress: 32, backlogLevel: 64, cohesion: 70, industryHeat: 42 },
    { key: 'innovation', industry: '科创与数字经济', fiscal: '财政强、人才投入大', debt: '人才房与园区用地债务中',
      backlog: '学位与人才房分配积压', strength: '人才与创新生态', weakness: '房价与学位紧张',
      baggage: '人才房分配与园区用地纠纷', fiscalStress: 36, debtStress: 48, backlogLevel: 42, cohesion: 66, industryHeat: 90 }
  ];
  var DEFAULT_PLACE = { town: '临湖镇', street: '临湖街道', county: '临湖县',
    city: '临湖市', province: '临湖省', central: '全国' };
  MC.placeProfileFor = function (profileOrPlace, band) {
    var place = null, b = band || 'county';
    if (profileOrPlace && typeof profileOrPlace === 'object') {
      place = profileOrPlace.place || null;
      b = profileOrPlace.band || b;
      if (profileOrPlace.platform === 'street') b = 'street';
      else if (profileOrPlace.platform === 'township') b = 'town';
    } else if (typeof profileOrPlace === 'string') place = profileOrPlace;
    if (!place) place = DEFAULT_PLACE[b] || '临湖县';
    var arch;
    if (place.indexOf('临江') >= 0) {
      /* 临江专属经济大省高配：画像固定，不进普通属地池轮换。 */
      arch = PLACE_ARCHETYPES[9];
    } else {
      arch = PLACE_ARCHETYPES[Math.floor(hash(place + '|' + b + '|place-arch') * PLACE_ARCHETYPES.length)];
    }
    function jitter(salt, base) {
      return clamp(Math.round(base + (hash(place + '|' + salt) - 0.5) * 16), 5, 97);
    }
    return { place: place, band: b, archetype: arch.key, industry: arch.industry,
      fiscal: arch.fiscal, debt: arch.debt, backlog: arch.backlog,
      strength: arch.strength, weakness: arch.weakness, baggage: arch.baggage,
      fiscalStress: jitter('fiscal', arch.fiscalStress),
      debtStress: jitter('debt', arch.debtStress),
      backlogLevel: jitter('backlog', arch.backlogLevel),
      cohesion: jitter('cohesion', arch.cohesion),
      industryHeat: jitter('industry', arch.industryHeat) };
  };
  /* 属地变体落点：选项/正文里的下级地名走生成器+生涯账，同属地
   * 固定8个、换属地新名（旧固定落点表跨属地全重复）。镇街直接用
   * 村/社区干部实体的单位名，人地对应。 */
  MC.variantPlacesFor = function (core, profile) {
    var kind = teamKind(profile);
    var pp = MC.placeProfileFor(profile);
    if ((kind === 'town' || kind === 'street') && MC.grassrootsCadresFor) {
      var roster = MC.grassrootsCadresFor(core, profile);
      if (roster) return roster.cadres.map(function (c) { return c.unit; });
    }
    var level = kind === 'city' ? 'county' : kind === 'province' ? 'city' :
      kind === 'central' ? 'prov' : 'town';
    var out = [];
    for (var i = 0; i < 8; i++) {
      out.push(ST.svc.entity
        ? ST.svc.entity.claimPlace(core, level, 'variant|' + pp.place + '|' + i)
        : pp.place);
    }
    return out;
  };
  /* 画像并发因素：同一处境在不同属地卡点不同。按事项类别选相关轴，
   * 只在该轴压力高时出现，避免每件正文都缀同一句画像尾巴。 */
  var PLACE_CLAUSES = {
    debt: ['{place}平台债务余额压着财政，新增承诺都要先算还款来源',
      '{place}到期债务排到下半年，银行已经来摸底两次',
      '{place}债务率在同级靠前，上级约谈的口径还没过'],
    fiscal: ['{place}保工资保运转已吃紧，追加支出要先砍一般性开支',
      '{place}财政自给率低，转移支付晚到一个月就影响拨付',
      '{place}今年收入进度落后序时，盘子比年初预算更紧'],
    backlog: ['前任留下的积案还有十几件，{baggage}最难啃',
      '{place}积压事项清单上月刚被上级点名，再拖要通报',
      '历史包袱里{baggage}还没清，群众盯着新班子表态'],
    industry: ['{industry}是{place}的饭碗，龙头企业订单正赶工期',
      '{place}靠{industry}吃饭，停工停产的影响会被放大',
      '{industry}几家重点企业都在等政府口径，拖久了要外迁'],
    team: ['{place}班子磨合未顺，几个成员对分工还有意见',
      '{place}班子凝聚力偏弱，会上表态和会后执行常打折',
      '{place}干部队伍观望情绪重，新官上任三把火都盯着'],
    weakness: ['{place}短板在{weakness}，上级考核年年扣分',
      '{weakness}是{place}的老大难，群众反映最集中']
  };
  function placeClause(pp, kindKey, variant) {
    if (!pp) return null;
    var axis = null;
    var k = String(kindKey || '');
    if (/fiscal|debt|budget|money|finance/.test(k)) axis = pp.debtStress >= 65 ? 'debt' : 'fiscal';
    else if (/supervision|backlog|petition|audit|inspection|accountability/.test(k)) axis = 'backlog';
    else if (/project|investor|land|industry|direction|emergency/.test(k)) axis = 'industry';
    else if (/member|unity|agenda|personnel|cadre/.test(k)) axis = pp.cohesion <= 55 ? 'team' : null;
    else if (/livelihood|public|stability/.test(k)) axis = 'weakness';
    if (!axis) {
      /* 无直接相关轴时按最高压力轴低频出现，画像仍能被玩家感知。 */
      var axes = [['debt', pp.debtStress], ['fiscal', pp.fiscalStress],
        ['backlog', pp.backlogLevel], ['industry', pp.industryHeat]];
      axes.sort(function (a, b2) { return b2[1] - a[1]; });
      if (axes[0][1] < 70 || (variant || 0) % 3 !== 0) return null;
      axis = axes[0][0];
    }
    var pool = PLACE_CLAUSES[axis];
    var text = pool[Math.abs(variant || 0) % pool.length];
    return { axis: axis, text: text.replace(/\{place\}/g, pp.place)
      .replace(/\{baggage\}/g, pp.baggage).replace(/\{industry\}/g, pp.industry)
      .replace(/\{weakness\}/g, pp.weakness) };
  }
  MC.placeClause = placeClause;
  /* 画像对选项后果的影响：债务/积压重的属地，拖延与强推的风险代价
   * 更高；班子凝聚弱时强推伤班子更重；产业热时稳健推进绩效略高。
   * 幅度小（±1~2），不改晋升参数、不动政绩来源。 */
  function applyPlaceEffects(matter, pp) {
    if (!matter || !pp || matter.placeAdjusted) return matter;
    matter.placeAdjusted = true;
    matter.place = pp.place;
    (matter.options || []).forEach(function (o) {
      if (!o.effects) return;
      if (o.strategy === 'delay') o.effects.risk = (o.effects.risk || 0) +
        (pp.debtStress >= 70 || pp.backlogLevel >= 75 ? 2 : pp.backlogLevel >= 60 ? 1 : 0);
      if (o.strategy === 'aggressive') {
        o.effects.risk = (o.effects.risk || 0) + (pp.debtStress >= 75 ? 1 : 0);
        o.effects.team = (o.effects.team || 0) - (pp.cohesion <= 50 ? 1 : 0);
      }
      if (o.strategy === 'robust' && typeof o.effects.perf === 'number')
        o.effects.perf += pp.industryHeat >= 80 ? 2 : pp.fiscalStress >= 80 ? -1 : 0;
    });
    return matter;
  }
  MC.applyPlaceEffects = applyPlaceEffects;
  /* 画像抽取亲和：债务/财政压力高→财政债务类事项更常出现；
   * 积压高→督查信访审计类；产业热→项目招商用地类；凝聚弱→班子人事类。 */
  function placeAffinity(pp, kindKey) {
    if (!pp) return 0;
    var k = String(kindKey || ''), score = 0;
    if (/fiscal|debt|budget|money/.test(k)) score += (pp.debtStress + pp.fiscalStress - 110) / 30;
    if (/supervision|backlog|petition|audit|inspection|accountability|public/.test(k))
      score += (pp.backlogLevel - 55) / 25;
    if (/project|investor|land|industry|direction/.test(k)) score += (pp.industryHeat - 55) / 25;
    if (/member|unity|agenda|personnel|cadre/.test(k)) score += (58 - pp.cohesion) / 20;
    return score;
  }
  MC.placeAffinity = placeAffinity;

  /* ---- 生涯级已用账（段A补充）----
   * 重复控制按生涯算不按座位算：处境 kind/议题/种子/选项组/形态的
   * 已用次数与最近月份记在 core.careerUsed，跨座位、跨属地继承；
   * 同级平调换属地、地方→部门→地方、部门之间打转都不重置。
   * 已用衰减：久远的使用权重半衰（半衰期36个月），近期重复罚最重，
   * 保证长生涯不把池子锁死、短期不原样复演。 */
  function careerUsed(core) {
    core.careerUsed = core.careerUsed || { seed: {}, kind: {}, topic: {}, optionGroup: {}, form: {} };
    ['seed','kind','topic','optionGroup','form'].forEach(function (k) {
      core.careerUsed[k] = core.careerUsed[k] || {}; });
    return core.careerUsed;
  }
  MC.careerUsed = careerUsed;
  function matterKindKey(m) {
    if (!m) return 'other';
    if (m.meeting && m.meeting.topic) return 'meeting:' + (m.meeting.topic.domain || '') + ':' + (m.meeting.topic.meeting || '');
    if (m.escalation && m.escalation.trigger) return 'real-escalation:' + m.escalation.trigger;
    if (m.context && m.context.form) return 'curated:' + m.context.form;
    if (m.team && m.team.kind) return (m.source || 'team') + ':' + m.team.kind;
    return m.inboxSourceKind || m.source || 'other';
  }
  MC.matterKindKey = matterKindKey;
  function matterTopicKey(m) {
    if (!m) return '';
    if (m.meeting && m.meeting.topic) return '议题:' + m.meeting.topic.title;
    var obj = (m.context && m.context.object) || m.topic || '';
    var form = (m.adapter && m.adapter.form) || (m.context && m.context.form) ||
      (m.team && m.team.kind) || '';
    return (m.seedLine || m.portfolioLine || '') + '|' + (obj || m.title) + (form ? ':' + form : '');
  }
  MC.matterTopicKey = matterTopicKey;
  function careerRecord(core, table, key) {
    if (!key) return;
    var used = careerUsed(core), month = Math.max(1, core.month || 1);
    var entry = used[table][key] || (used[table][key] = { count: 0, last: 0 });
    entry.count += 1; entry.last = month;
  }
  function careerPenalty(core, table, key) {
    if (!key) return 0;
    var entry = careerUsed(core)[table][key];
    if (!entry || !entry.count) return 0;
    var month = Math.max(1, core.month || 1);
    var age = Math.max(0, month - (entry.last || 0));
    var decayed = entry.count * Math.pow(0.5, age / 36);
    var recency = age < 6 ? (6 - age) * 0.8 : age < 12 ? (12 - age) * 0.25 : 0;
    return decayed * 2 + recency;
  }
  MC.careerPenalty = careerPenalty;
  function careerCount(core, table, key) {
    var entry = key && careerUsed(core)[table][key];
    return entry ? entry.count : 0;
  }
  MC.careerCount = careerCount;
  /* 按生涯已用账选下一件：已用越多/越近罚分越高，画像亲和加分，
   * 哈希只做同分 tiebreak（不含月份/座位，平调不重洗池子）。 */
  function pickCareer(core, items, keyFn, opts) {
    opts = opts || {};
    var best = null, bestScore = Infinity, bestKeys = null;
    (items || []).forEach(function (item, idx) {
      if (opts.exclude && opts.exclude(item)) return;
      var keys = keyFn(item) || {};
      if (typeof keys === 'string') keys = { kind: keys };
      var score = careerPenalty(core, 'kind', keys.kind) * (opts.kindWeight == null ? 1 : opts.kindWeight) +
        careerPenalty(core, 'topic', keys.topic) * (opts.topicWeight == null ? 1.4 : opts.topicWeight) +
        careerPenalty(core, 'seed', keys.seed) * 2 +
        careerPenalty(core, 'form', keys.form);
      if (opts.affinityFn) score -= opts.affinityFn(item);
      /* 属地种子进 tiebreak：同座位不同属地的新生涯抽取顺序不同，
       * 不是只换地名；生涯账罚分仍主导，平调不重洗已用池。 */
      score += hash((core.seed || 20261218) + '|career-pick|' +
        (opts.placeSeed ? opts.placeSeed + '|' : '') +
        (keys.seed || keys.topic || keys.kind || idx)) * (opts.placeSeed ? 0.5 : 0.05);
      if (score < bestScore) { bestScore = score; best = item; bestKeys = keys; }
    });
    /* 选定即记账：抽取键与事项记录键不完全一致的池子（基层对象/
     * 形态、移交线、成员、形态）靠这里让罚分真正长起来。 */
    if (best && opts.record && bestKeys) {
      careerRecord(core, 'kind', bestKeys.kind);
      careerRecord(core, 'topic', bestKeys.topic);
      careerRecord(core, 'seed', bestKeys.seed);
      careerRecord(core, 'form', bestKeys.form);
    }
    return best;
  }
  MC.pickCareer = pickCareer;
  function recordRepetition(core, matter) {
    if (!matter || matter._repRecorded) return;
    matter._repRecorded = true;
    core.repetition = core.repetition || { seed: {}, conflict: {}, skeleton: {}, domain: {} };
    core.repetition.seed = core.repetition.seed || {};
    core.repetition.conflict = core.repetition.conflict || {};
    core.repetition.skeleton = core.repetition.skeleton || {};
    core.repetition.domain = core.repetition.domain || {};
    core.repetition.optionGroup = core.repetition.optionGroup || {};
    var month = Math.max(1, core.month || 1);
    if (matter.seedId) core.repetition.seed[matter.seedId] = month;
    if (matter.context && matter.context.domain)
      core.repetition.domain[(matter.seedLine || '') + '|' + matter.context.domain] = month;
    if (matter.conflictKey) core.repetition.conflict[matter.conflictKey] = month;
    if (matter.skeletonKey) core.repetition.skeleton[matter.skeletonKey] = month;
    if (matter.options && matter.options.length)
      core.repetition.optionGroup[matter.options.map(function (o) { return o.label; }).join('|')] = month;
    /* 生涯已用账：所有进箱事项都记，跨座位继承。 */
    careerRecord(core, 'seed', matter.seedId);
    careerRecord(core, 'kind', matterKindKey(matter));
    careerRecord(core, 'topic', matterTopicKey(matter));
    if (matter.adapter && matter.adapter.form) careerRecord(core, 'form', matter.adapter.form);
    else if (matter.context && matter.context.form) careerRecord(core, 'form', matter.context.form);
    if (matter.options && matter.options.length)
      careerRecord(core, 'optionGroup', matter.options.map(function (o) { return o.label; }).join('|'));
  }
  MC.recordRepetition = recordRepetition;
  function cooldownHit(core, spec) {
    spec = spec || {};
    var month = Math.max(1, core.month || 1), rep = core.repetition || {};
    function recent(table, key, span) {
      var last = key && table && table[key];
      return last != null && month - last < span;
    }
    var domainKey = spec.context && spec.context.domain ?
      (spec.seedLine || '') + '|' + spec.context.domain : null;
    return {
      seed: recent(rep.seed, spec.seedId, MC.COOLDOWN.seed),
      conflict: recent(rep.conflict, spec.conflictKey, MC.COOLDOWN.conflict),
      skeleton: recent(rep.skeleton, spec.skeletonKey, MC.COOLDOWN.skeleton),
      domain: recent(rep.domain, domainKey, MC.COOLDOWN.domain),
      optionGroup: !!(spec.options && spec.options.length &&
        recent(rep.optionGroup, spec.options.map(function (o) { return o.label; }).join('|'),
          MC.COOLDOWN.optionGroup))
    };
  }
  MC.cooldownHit = cooldownHit;
  MC.isReturnMatter = function (m) {
    return !!m && ((m.returnCount || 0) > 0 || m.followUpPending ||
      m.inboxSourceKind === 'disposition-return' || m.inboxSourceKind === 'consequence');
  };
  function coordinationProfile(profile) {
    return profile && (profile.lines.indexOf('*') >= 0 || /^territorial-/.test(profile.seat || '') ||
      ['gov-chief','party-chief','gov-deputy','party-deputy','gov-exec','standing-member'].indexOf(profile.seat) >= 0);
  }
  MC.ensureSeedSupply = function (core, profile, state, opts) {
    opts = opts || {};
    var month = Math.max(1, core.month || 1);
    profile = profile || MC.seatProfileFor(core.seatProfileId) || MC.SEAT_PROFILES['county-mca-chief'];
    var supplyKey = month + '|' + profile.id + '|' + (profile.standing ? 'standing' : 'plain') +
      '|' + (profile.teamRole || '') + '|' + (profile.line || '');
    if (core.supplyKey === supplyKey) return [];
    core.supplyKey = supplyKey; core.supplyMonth = month; core.supplyProfileId = profile.id;
    var created = [], openSeedIds = {};
    core.matters.filter(function (m) { return ['closed','failed'].indexOf(m.status) < 0 && m.source !== 'routine-briefing'; })
      .forEach(function (m) { openSeedIds[m.seedId] = true; });
    /* 任职切换后旧座位未结事项不占新座位新鲜预算。 */
    var open = openMatters(core).filter(function (m) {
      return !m.seatProfileId || m.seatProfileId === profile.id;
    });
    var returnOpen = open.filter(MC.isReturnMatter).length;
    var nonReturnOpen = open.length - returnOpen;
    var inboxSize = profile.inboxSize || 6;
    var returnCap = profile.returnCap == null ? Math.floor(inboxSize * 0.34) : profile.returnCap;
    /* 回报只占收件箱上限约三分之一，其余位置用新鲜事项填满；
     * 不再用注意力数限制新鲜供给、靠回报复用凑数。 */
    var freshBudget = Math.max(0, inboxSize - nonReturnOpen - Math.min(returnOpen, returnCap));
    /* 双重身份座位给条线供给封顶，留出班子/交叉位置，不靠事后挤箱。 */
    if (typeof opts.freshCap === 'number') freshBudget = Math.min(freshBudget, Math.max(0, opts.freshCap));
    var archetypeCounts = {}, objectCounts = {};
    var ppSeed = MC.placeProfileFor(profile);
    function accept(matter, seed) {
      if (!matter) return false;
      if (opts.identityClass) {
        matter.identityClass = opts.identityClass;
        matter.dualRole = opts.dualRole || matter.dualRole || null;
        matter.portfolioLine = matter.seedLine || profile.line;
      }
      applyPlaceEffects(matter, ppSeed);
      created.push(matter); openSeedIds[matter.seedId] = true;
      if (seed && seed.archetype) archetypeCounts[seed.archetype] = (archetypeCounts[seed.archetype] || 0) + 1;
      if (matter.context && matter.context.object)
        objectCounts[matter.context.object] = (objectCounts[matter.context.object] || 0) + 1;
      recordRepetition(core, matter);
      return true;
    }
    var govCoordinationCurated = profile.line === 'gov' &&
      ['gov-chief','gov-deputy','gov-exec'].indexOf(profile.seat) >= 0;
    var curatedFormCounts = {};
    function altLineProfile(line) {
      var sys = ['org','prop','polaff','office','cyber','united','policy'].indexOf(line) >= 0 ? 'party' :
        line === 'superv' ? 'disc' : line === 'court' ? 'court' :
        line === 'proc' ? 'procuratorate' : line === 'npc' ? 'peoplecongress' :
        line === 'pub' ? 'police' : 'gov';
      var alt = clone(profile);
      alt.line = line; alt.lines = [line]; alt.seat = 'department-chief';
      alt.scope = 'department'; alt.standing = false;
      return enrichSeatProfile(alt, { line: line, band: profile.band, kind: 'chief',
        scope: 'department', sys: sys, title: profile.title, place: profile.place });
    }
    function fillCurated(cap, relaxDomain, lineOverride) {
      var fillLine = lineOverride || profile.line;
      var fillProfile = lineOverride ? altLineProfile(lineOverride) : profile;
      if (!(MC.LINE_PROFILES && MC.LINE_PROFILES[fillLine] &&
          (lineOverride || !coordinationProfile(profile) || govCoordinationCurated || opts.identityClass === 'line'))) return;
      /* 专线处境按生涯已用账排序（种子/议题/形态罚分-画像亲和），
       * 平调换属地、部门打转回原线都不重洗专线池。 */
      function curatedScore(c) {
        var form = c.context && c.context.form;
        var obj = c.context && c.context.object;
        return careerPenalty(core, 'seed', c.id) * 2 +
          careerPenalty(core, 'topic', fillLine + '|' + obj + (form ? ':' + form : '')) * 1.4 +
          careerPenalty(core, 'form', form) -
          placeAffinity(ppSeed, form === 'scarcity' || form === 'deadline' ? 'fiscal' :
            form === 'public' ? 'petition' : form === 'audit-return' || form === 'capacity' ? 'supervision' : form) +
          hash((core.seed || 20261218) + '|curated|' + ppSeed.place + '|' + c.id) * 0.3;
      }
      var curatedPool = (fillLine === 'mca' ? MCA_MATTERS.concat(MC.lineMatters('mca')) :
        MC.lineMatters(fillLine)).slice().sort(function (a, b) {
          return curatedScore(a) - curatedScore(b);
        });
      /* relax 时第三遍只守种子冷却：形态/对象/选项组冷却放行，
       * 供给少的线不因形态配额把收件箱留空。 */
      for (var pass = 0; pass < (relaxDomain ? 3 : 2) && created.length < cap; pass++) {
      for (var i = 0; i < curatedPool.length && created.length < cap; i++) {
        var curated = curatedPool[i];
        if (openSeedIds[curated.id]) continue;
        var formKey = curated.context && curated.context.form;
        if (pass === 0 && formKey && curatedFormCounts[formKey]) continue;
        var dry = MC.adaptSeed(core, curated, fillProfile, { dryRun: true });
        var dryHit = cooldownHit(core, dry.spec);
        if (dry.disposition !== 'agenda') continue;
        if (dryHit.seed) {
          /* 兜底遍允许12个月前用过的专线种子复用（生涯账仍排
           * 在未用种子之后），供给薄的线不留空箱。 */
          var lastSeedUse = core.repetition && core.repetition.seed &&
            core.repetition.seed[curated.id];
          if (!(pass >= 2 && lastSeedUse != null && month - lastSeedUse >= 12)) continue;
        }
        if (dryHit.optionGroup && pass < 2) continue;
        if (dryHit.domain && !(relaxDomain && pass >= 1)) continue;
        if (dry.spec.context && objectCounts[dry.spec.context.object] && pass === 0) continue;
        var curatedMade = MC.adaptSeed(core, curated, fillProfile, { source: fillLine + '-seed' });
        if (lineOverride && curatedMade.matter) {
          /* 移交口条线种子真实承载：身份仍是 line、座位仍是玩家，
           * portfolioLine 落移交线，不再靠交叉事项挂名。 */
          curatedMade.matter.transferredLine = true;
          curatedMade.matter.seatProfileId = profile.id;
          curatedMade.matter.portfolioLine = fillLine;
        }
        if (accept(curatedMade.matter, curatedMade.seed)) {
          core.supplyLog.push({ month: month, profileId: profile.id, seedId: curated.id,
            seedLine: curatedMade.seed.line, supplyClass: curatedMade.audit.supplyClass,
            crossLineRole: curatedMade.audit.crossLineRole,
            coordinationRole: curatedMade.audit.coordinationRole,
            conflictKey: curatedMade.matter.conflictKey, skeletonKey: curatedMade.matter.skeletonKey,
            fresh: true, curated: true });
          if (formKey) curatedFormCounts[formKey] = (curatedFormCounts[formKey] || 0) + 1;
        }
      }
      }
    }
    /* 接手移交口的副职：line 供给每月先给移交线留1件条线种子，
     * 移交线按生涯账轮换；其余位置给原分管口与旧种子。 */
    var transferredLines = (opts.transferredLines || []).filter(function (l) {
      return l && l !== profile.line && MC.LINE_PROFILES && MC.LINE_PROFILES[l]; });
    function fillTransferred() {
      /* 只剩1个新鲜条线槽时也先给移交线：回报/非条线占满其余条线槽的
       * 月份，移交口不能整月消失（原分管口有回报与交叉事项在场）。 */
      if (!transferredLines.length || freshBudget < 1) return;
      if (created.some(function (m) { return m.transferredLine; })) return;
      var tLine = pickCareer(core, transferredLines, function (l) {
        return { kind: 'transferred-line:' + l, topic: 'transferred-line|' + l }; }, { record: true });
      fillCurated(Math.min(freshBudget, created.length + 1), false, tLine);
    }
    fillTransferred();
    /* 方案A（2026-12-20 wang定）：旧种子系统全删，条线池填满新鲜预算，
     * 不再给旧种子留位；不足时 relax 补箱（种子冷却12月后可复用）。 */
    fillCurated(freshBudget, false);
    if (created.length < freshBudget) { fillTransferred(); fillCurated(freshBudget, true); }
    return created;
  };
  /* ---- 班子层一期（县级先行，市/省同机制放大）----
   * 班子成员是实体：姓名、职务、分管口、诉求立场、与玩家关系账。
   * 常委会/政府常务会是 Matter 子记录：议题按成员分管利害+立场+
   * 关系投票，会前沟通能改变结果，硬推能输；结论进后果队列与账本。
   * 书记/县长/专职副书记/常委/副县长供给来自条线请示升级、成员
   * 诉求、会议议题、督查回报与突发，不把条线事项换称谓。 */
  function bandInfo(band) {
    return {
      town: { place: '临湖镇', party: '镇委', gov: '镇政府', sec: '镇委书记', head: '镇长',
        deputySec: '镇委副书记', exec: '常务副镇长', vice: '副镇长', upper: '县委', upperGov: '县政府' },
      county: { place: '临湖县', party: '县委', gov: '县政府', sec: '县委书记', head: '县长',
        deputySec: '县委副书记', exec: '常务副县长', vice: '副县长', upper: '市委', upperGov: '市政府' },
      city: { place: '临湖市', party: '市委', gov: '市政府', sec: '市委书记', head: '市长',
        deputySec: '市委副书记', exec: '常务副市长', vice: '副市长', upper: '省委', upperGov: '省政府' },
      street: { place: '临湖街道', party: '街道工委', gov: '街道办事处', sec: '街道工委书记', head: '街道主任',
        deputySec: '街道工委副书记', exec: '街道副主任', vice: '街道副主任', upper: '县委', upperGov: '县政府' },
      province: { place: '临湖省', party: '省委', gov: '省政府', sec: '省委书记', head: '省长',
        deputySec: '省委副书记', exec: '常务副省长', vice: '副省长', upper: '中央', upperGov: '政务院' },
      central: { place: '全国', party: '中央委员会', gov: '政务院', sec: '中央委员会主席', head: '总理',
        deputySec: '中央办公厅主任', exec: '副总理', vice: '副总理', upper: '中央委员会', upperGov: '政务院' }
    }[band] || bandInfo('county');
  }
  MC.bandInfo = bandInfo;
  /* 班子成员名走统一实体生成器+生涯已用账（旧28人固定池在636月生涯
   * 里每人平均重复9次）：同属地同班子重建拿回原名，换属地/升层级/
   * 进中央拿新名且不与生涯已见任何人重名。中央名册同理。 */
  var TEAM_TRAITS = ['保项目','争资金','护下属','避责任','抢政绩','守程序','保民生','稳队伍'];
  function teamKind(profile) {
    if (!profile) return 'county';
    if (/临江省委书记/.test(String(profile.title || '')) ||
        (profile.gaopei && profile.gaopei.key === 'centralLinjiang')) return 'central';
    if (profile.platform === 'street' || profile.band === 'street') return 'street';
    if (profile.platform === 'township' || profile.band === 'town') return 'town';
    return profile.band || 'county';
  }
  MC.teamKind = teamKind;
  /* 中央任期口径（wang 2026-12-19 定）：副国级及以上（lv11/12/13，
   * 主席、政议局常委、委员、非委员副国、临江高配）5年一个任期，
   * 正式60月。参照现实政治局委员很少轮换：任期届满默认连任或
   * 按晋升/分工调整，特例轮换只留接口、低概率事件口径，不做
   * 惯例轮岗。调动系统未做，此处不发明完整轮换规则。 */
  MC.CENTRAL_TERM_MONTHS = 60;
  MC.CENTRAL_TERM_POLICY = { termMonths: 60, minLv: 11,
    termEndDefault: 'renew-or-promotion-or-portfolio-adjustment',
    rotation: 'exceptional-only', rotationIsConvention: false };
  function teamRoleDefs(band, scenario) {
    var b = bandInfo(band);
    if (band === 'central') return [
      /* F11中央名册 + 2026-12-15 政议局扩编（posts.js centralSeats
       * 已落地，DESIGN-FOUNDATION 正文未同步）：政议局常委5席
       * （主席lv13 + 总理/民大常委会主任/中纪委书记/中央办公厅
       * 主任lv12）+ 委员10人（副总理4、组织/宣传/统战/政法4、
       * 民大常委会副主任第一席兼组委会副书记、临江省委书记
       * 高配入局lv11）。其余lv11（监察院院长、政务委员兼
       * 政务院秘书长、政务委员兼公安部部长、两高主官、民大
       * 副主任其余3席）不是委员。政务委员参考现实国务委员
       * （wang 2026-12-19）：政务委员是主身份、副国级来源，
       * 同时是政务院组委会成员（对应国务院党组成员），兼任
       * 政务院秘书长/公安部组委会书记、部长——不是部长兼
       * 政务委员。兼任的秘书长/部长本职正部级（lv10），
       * 职位包就高记副国级lv11。政务院常务会按现实国务
       * 委员口径：总理、副总理、政务委员为常务会成员表决
       * ——秘书长现实列席，但本作是政务委员兼秘书长，故以
       * 政务委员身份参会表决，不再列席。常委委员都有
       * 分工。副总理4席按 wang 2026-12-20 裁定四分工并列
       * （发改财政金融/工信科技/农业水利/教科文卫），不设常务
       * 副总理、不分排名。无军队席位。 */
      { role: 'chairman', title: '中央委员会主席', lv: 13, portfolio: '国家元首，全国方向、人事布局与最终决策', lines: ['*'], party: true, standing: true, bureau: true },
      { role: 'premier', title: '政议局常委兼总理', lv: 12, portfolio: '政务院全面工作：宏观调控、财政金融与重大工程排序', lines: ['gov','fin','dev'], party: true, gov: true, standing: true, bureau: true, govMember: true },
      { role: 'npcChair', title: '政议局常委兼全国民大常委会主任', lv: 12, portfolio: '民大常委会立法与监督议程', lines: ['npc'], party: true, standing: true, bureau: true },
      { role: 'superv', title: '政议局常委兼中央纪委书记', lv: 12, portfolio: '监督执纪、巡视与问责底线', lines: ['superv'], party: true, standing: true, bureau: true },
      { role: 'office', title: '政议局常委兼中央办公厅主任', lv: 12, portfolio: '委员会事务常务：日常协调、议程与督查', lines: ['office','policy'], party: true, standing: true, bureau: true },
      { role: 'vp1', title: '政议局委员兼副总理', lv: 11, portfolio: '分管发展改革、财政金融、税务与国资', lines: ['dev','fin','fsr','tax'], party: true, gov: true, bureau: true, govMember: true },
      { role: 'vp2', title: '政议局委员兼副总理', lv: 11, portfolio: '分管工业信息、科技、能源与数据', lines: ['tech','power','data'], party: true, gov: true, bureau: true, govMember: true },
      { role: 'vp3', title: '政议局委员兼副总理', lv: 11, portfolio: '分管农业农村、水利、自然资源与生态环境', lines: ['agri','water','natres','mee'], party: true, gov: true, bureau: true, govMember: true },
      { role: 'vp4', title: '政议局委员兼副总理', lv: 11, portfolio: '分管教育、文化旅游、卫生健康、人力资源与民政', lines: ['edu','culture','health','hrss','mca'], party: true, gov: true, bureau: true, govMember: true },
      { role: 'org', title: '政议局委员兼中央组织部部长', lv: 11, portfolio: '干部、编制与考核', lines: ['org','hrss'], party: true, bureau: true },
      { role: 'prop', title: '政议局委员兼中央宣传部部长', lv: 11, portfolio: '宣传、舆情与意识形态', lines: ['prop','culture','cyber'], party: true, bureau: true },
      { role: 'united', title: '政议局委员兼中央统战部部长', lv: 11, portfolio: '统战、民族宗教与民营经济', lines: ['united'], party: true, bureau: true },
      { role: 'polaff', title: '政议局委员兼中央政法委书记', lv: 11, portfolio: '政法、平安与信访稳定（中央政法委不设副职）', lines: ['polaff','pub','justice'], party: true, bureau: true },
      { role: 'npcVice', title: '政议局委员兼全国民大常委会副主任', lv: 11, portfolio: '民大常委会组委会副书记：立法计划与代表工作', lines: ['npc'], party: true, bureau: true },
      { role: 'linjiang', title: '政议局委员兼临江省委书记', lv: 11, portfolio: '经济大省高配入局：临江省全面工作兼省民大常委会主任', lines: ['*'], party: true, bureau: true },
      { role: 'supervVice', title: '中央纪委第一副书记兼国家监察院院长', lv: 11, portfolio: '监察调查与纪委日常（列席政议局）', lines: ['superv'], party: true, attendee: true },
      { role: 'govSecGen', title: '政务委员、政务院组委会成员兼政务院秘书长', lv: 11, baseLv: 10, mainIdentity: '政务委员、政务院组委会成员', concurrentPost: '政务院秘书长', govGroup: true, portfolio: '主身份政务委员（副国级）、政务院组委会成员，兼政务院秘书长（正部级）：政务院日常运转、常务会议程与部委协调', lines: ['govOffice'], gov: true, govMember: true },
      { role: 'police', title: '政务委员、政务院组委会成员兼公安部组委会书记、部长', lv: 11, baseLv: 10, mainIdentity: '政务委员、政务院组委会成员', concurrentPost: '公安部组委会书记、部长', govGroup: true, portfolio: '主身份政务委员（副国级）、政务院组委会成员，兼公安部组委会书记、部长（正部级）：公安部全面工作与政法口协调', lines: ['pub'], gov: true, govMember: true },
      { role: 'court', title: '最高人民法院院长', lv: 11, portfolio: '最高人民法院审判工作（列席）', lines: ['court'], attendee: true },
      { role: 'proc', title: '最高人民检察院检察长', lv: 11, portfolio: '最高人民检察院检察工作（列席）', lines: ['proc'], attendee: true },
      { role: 'npcVice2', title: '全国民大常委会副主任', lv: 11, portfolio: '分管专门委员会与法制工作委员会：法规审议与备案审查', lines: ['npc'], attendee: true },
      { role: 'npcVice3', title: '全国民大常委会副主任', lv: 11, portfolio: '分管预算工作委员会与监督工作：预决算审查与执法检查', lines: ['npc'], attendee: true },
      { role: 'npcVice4', title: '全国民大常委会副主任', lv: 11, portfolio: '分管代表工作委员会：代表议案建议与选举联络', lines: ['npc'], attendee: true }
    ].map(function (d) { d.termMonths = MC.CENTRAL_TERM_MONTHS; return d; });
    if (band === 'town') return [
      /* F7九职位包：书记兼民代会主席、副书记兼镇长、副书记兼政法委员、
       * 委员兼副镇长x2、组织兼宣传委员、统战委员兼武装部长、
       * 纪委书记兼监察室主任、委员兼派出所所长。 */
      { role: 'secretary', title: '镇委书记', portfolio: '全镇方向、村干部人事与镇委会议，兼民代会主席', lines: ['*'], party: true, standing: true },
      { role: 'head', title: '镇长', portfolio: '镇政府全面工作、镇财政与征地项目，镇委副书记兼', lines: ['gov','fin','dev'], party: true, gov: true, standing: true, govMember: true },
      { role: 'deputySec', title: '镇委副书记', portfolio: '政法委员：平安建设、信访调解与执法队', lines: ['polaff','pub','justice'], party: true, standing: true },
      { role: 'exec', title: '副镇长', portfolio: '委员会委员：经济发展、农业农村与集镇建设', lines: ['agri','water','dev','housing'], party: true, gov: true, standing: true, govMember: true },
      { role: 'viceSocial', title: '副镇长', portfolio: '委员会委员：社会事务、便民服务与安全生产', lines: ['mca','edu','health','mem'], party: true, gov: true, standing: true, govMember: true },
      { role: 'org', title: '组织委员兼宣传委员', portfolio: '村干部与换届、宣传舆情与文明创建', lines: ['org','prop','culture'], party: true, standing: true },
      { role: 'united', title: '统战委员兼武装部长', portfolio: '统战民族宗教、民兵与征兵', lines: ['united'], party: true, standing: true },
      { role: 'superv', title: '镇纪委书记', portfolio: '村级监督、扶贫与集体资产，兼监察室主任', lines: ['superv'], party: true, standing: true },
      { role: 'police', title: '派出所所长', portfolio: '委员会委员：治安、平安建设办公室', lines: ['pub'], party: true, standing: true }
    ];
    if (band === 'street') return [
      /* F5补充+F8：街道只设工委会（含纪工委）、办事处、民大工委三机构；
       * 工委书记/主任lv4，工委副书记/副主任/纪工委书记/民大工委主任lv3。
       * 不设组织/宣传委员（职能由工委副书记统筹）。 */
      { role: 'secretary', title: '街道工委书记', portfolio: '街道方向、社区书记人事与工委会议', lines: ['*'], party: true, standing: true },
      { role: 'head', title: '街道主任', portfolio: '办事处全面工作、经费盘子与辖区协调', lines: ['gov','fin'], party: true, gov: true, standing: true, govMember: true },
      { role: 'deputySec', title: '街道工委副书记', portfolio: '组织建设、宣传舆情、社区组织与信访', lines: ['org','prop','office'], party: true, standing: true, attendee: true },
      { role: 'superv', title: '街道纪工委书记', portfolio: '社区监督、救助与物业廉洁（上级纪委派出）', lines: ['superv'], party: true, standing: true },
      { role: 'npc', title: '民大工委主任', portfolio: '民大工委：代表联络与辖区监督', lines: ['npc'], party: true, attendee: true },
      { role: 'exec', title: '街道副主任', portfolio: '城管协调、老旧小区改造与商圈秩序', lines: ['housing','transport','mem'], gov: true, govMember: true },
      { role: 'viceSocial', title: '街道副主任', portfolio: '民政救助初审、社区与网格', lines: ['mca','hrss','health'], gov: true, govMember: true },
      { role: 'viceUrban', title: '街道副主任', portfolio: '安全生产、物业纠纷与辖区单位', lines: ['mem','housing','pub'], gov: true, govMember: true }
    ];
    /* F8县级：常委9席（书记、县长、专职副书记兼政法委书记、组织、
     * 纪委、常务、宣传、统战、常委副县长）；政府班子另含公安副县长、
     * 副县长x3与政府办主任（组委会成员、列席常务会不投票）；
     * 县委办主任不入常（2026-11-14裁定），列席常委会。市/省设秘书长入常，
     * 办公厅主任由副秘书长兼、列席；政府秘书长口径见posts.js。 */
    var roster = [
      { role: 'secretary', title: b.sec, portfolio: '全' + (band === 'county' ? '县' : band === 'city' ? '市' : '省') + '方向、干部人事与常会议程，兼民大常委会主任', lines: ['*'], party: true, standing: true },
      { role: 'head', title: b.head, portfolio: '政府全面工作与财政盘子，副书记兼', lines: ['gov','fin','dev'], party: true, gov: true, standing: true, govMember: true },
      { role: 'deputySec', title: b.deputySec, portfolio: '专职副书记兼政法委书记：政法、平安与信访稳定', lines: ['polaff','pub','justice'], party: true, standing: true },
      { role: 'org', title: b.party + '组织部部长', portfolio: '干部、编制与考核', lines: ['org','hrss'], party: true, standing: true },
      { role: 'superv', title: b.party.replace('委','') + '纪委书记', portfolio: '监督执纪与问责，兼监察院院长', lines: ['superv'], party: true, standing: true },
      { role: 'exec', title: b.exec, portfolio: band === 'county' ? '综合政务、发改、财政金融与应急' :
          '综合政务、发展改革、财政金融、人力资源与应急管理', lines: band === 'county' ? ['fin','dev','fsr','tax','govOffice'] : ['fin','dev','fsr','tax','govOffice','hrss','mem'], party: true, gov: true, standing: true, govMember: true },
      { role: 'prop', title: b.party + '宣传部部长', portfolio: '宣传、舆情与意识形态', lines: ['prop','culture','cyber'], party: true, standing: true },
      { role: 'united', title: b.party + '统战部部长', portfolio: '统战、民族宗教与民营经济', lines: ['united'], party: true, standing: true },
      { role: 'viceStanding', title: b.vice, portfolio: band === 'province' ?
          '常委副职：交通运输、工业、生态环境、自然资源与城建' :
          '常委副职：自然资源、城建、交通、生态环境与工信招商',
        lines: ['housing','transport','natres','mee','tech'], party: true, gov: true, standing: true, govMember: true },
      { role: 'policeVice', title: b.vice, portfolio: '分管政法公安，兼' +
          (band === 'province' ? '省公安厅厅长' : band === 'city' ? '市公安局局长' : '县公安局局长'),
        lines: ['pub','justice'], gov: true, govMember: true },
      { role: 'viceAgri', title: b.vice, portfolio: band === 'county' ? '农业农村与水利' :
          band === 'city' ? '农业农村与民政' : '涉农：农业农村、水利与乡村振兴',
        lines: band === 'city' ? ['agri','water','mca'] : ['agri','water'], gov: true, govMember: true },
      { role: 'viceSocial', title: b.vice, portfolio: band === 'county' ? '教育、卫生与民政' :
          '教科文卫：教育、科技、文化旅游与卫生健康',
        lines: band === 'county' ? ['edu','health','mca','hrss'] : ['edu','health','culture','tech'], gov: true, govMember: true },
      { role: 'viceUrban', title: b.vice, portfolio: band === 'county' ? '应急、住建与城市运行' :
          band === 'city' ? '工业商贸：产业、商务、市监与数据' :
          '财经商贸：金融国资、商务与市监',
        lines: band === 'county' ? ['mem','housing','transport'] : ['dev','fsr','data','tax'],
        gov: true, govMember: true }
    ];
    if (band === 'city' || band === 'province')
      roster.push({ role: 'secGen', title: b.party + '秘书长', portfolio: '常委：办公厅与常会议程统筹', lines: ['office'], party: true, standing: true });
    roster.push(
      { role: 'office', title: band === 'county' ? '县委办公室主任' :
          band === 'city' ? '市委副秘书长兼办公室主任' : '省委副秘书长兼办公厅主任',
        portfolio: '书记日程、常委会议程排期、文稿与督查（列席不投票）', lines: ['office','policy'], party: true, attendee: true },
      { role: 'govOffice', title: band === 'county' ? '县政府办公室主任' :
          band === 'city' ? '市政府秘书长兼办公室主任' : '省政府秘书长',
        portfolio: (band === 'county' ? '县长' : band === 'city' ? '市长' : '省长') +
          '日程、文件流转、政府督办与信息报送，政府组委会成员（列席不投票）',
        lines: ['govOffice'], gov: true, attendee: true });
    if (band === 'province')
      roster.push({ role: 'govDeputySec', title: '省政府副秘书长兼办公厅主任',
        portfolio: '省政府办公厅日常、常务会议程与文件流转（列席不投票，与省政府秘书长分设）',
        lines: ['govOffice'], gov: true, attendee: true });
    /* 分工移交场景（高配占席/分管收窄，及后续横向章节的班子分工
     * 调整）：被让出的分工口不消失，按 MC.reassignPortfolios 的
     * 就近+负载规则移到其他副职身上，名册人数与席位总数不变。 */
    if ((band === 'city' || band === 'province') && MC.applyPortfolioScenario) {
      if (scenario) return MC.applyPortfolioScenario(band, roster, scenario);
      /* 无场景也标注口块归属，分工对照与横向章节调分工有据可查。 */
      roster.forEach(function (d) {
        d.portfolioBlocks = MC.portfolioBlocksFor(band, d.role);
        d.transferredBlocks = [];
      });
      roster.portfolioTransfers = [];
      roster.portfolioMap = {};
      roster.forEach(function (d) {
        d.portfolioBlocks.forEach(function (b) {
          roster.portfolioMap[b.key] = { label: b.label, lines: b.lines.slice(),
            ownerRole: d.role, ownerTitle: d.title };
        });
      });
    }
    return roster;
  }
  MC.teamRoleDefs = teamRoleDefs;
  /* ---- 分工口块与移交规则（通用接口）----
   * 副职分管拆成可移交的“口块”：高配占席、副职高配分管收窄，
   * 以及后续横向章节（市/省治理章节）做班子分工调整时，让出的
   * 口都走同一规则移到其他副职身上，不许消失、不用写死高配。
   * 规则：公安口锁定不动（policeVice 不接、不让）；常务已管综合
   * 政务/发改/财政金融/应急，原则上不接新口（负载罚分最高，
   * 仅当其他副职全部满载时才可能接一个轻口）；其余副职按
   * 口块亲和顺序（就近）+当前负载选接手人，负载以口块数计。
   * plan = { vacatedRole, retainedBlockKeys:[], replacement:{role,
   * title,portfolio,standing,govMember,party,gov}, reason }；
   * replacement 为 null 时只移交分工、不换席位（横向章节调分工）。
   * plan.mode='standingContest'（常委高配，wang 2026-12-19 纠正语义）：
   * 同级别不存在原来是常委、后来不是常委。常委席位空缺考察时，
   * 分管副职与重点下级书记同为候选人，二选一：副职胜出入常
   * （常态名册的常委副职），或下级书记晋升并直接入常（高配）。
   * 本场景是后者：落选副职从未入常，保持普通副职、原分工口
   * 全部保留、不产生分工移交；高配者职级实打实提升一格入常。
   * 常委总数与副职总数均不变，班子人数 +1（多一位下级书记）。 */
  var PORTFOLIO_BLOCKS = {
    city: {
      viceStanding: [
        { key: 'city-construction', label: '自然资源与城建', lines: ['housing','natres'], weight: 2, affinity: ['viceUrban','viceSocial','viceAgri'] },
        { key: 'city-transport', label: '交通运输', lines: ['transport'], weight: 1, affinity: ['viceUrban','viceAgri','viceSocial'] },
        { key: 'city-ecology', label: '生态环境', lines: ['mee'], weight: 1, affinity: ['viceAgri','viceUrban','viceSocial'] },
        { key: 'city-industry', label: '工信招商', lines: ['tech'], weight: 1, affinity: ['viceUrban','viceSocial','viceAgri'] }
      ],
      viceUrban: [
        { key: 'city-park-industry', label: '产业园区与招商（与属地园区相关）', lines: ['dev'], weight: 1, light: true, affinity: ['viceSocial','viceAgri'] },
        { key: 'city-commerce', label: '商务与市场监管', lines: ['dev'], weight: 2, affinity: ['viceSocial','viceAgri','exec'] },
        { key: 'city-data', label: '数据与政务数字化', lines: ['data'], weight: 1, affinity: ['viceSocial','exec','viceAgri'] },
        { key: 'city-finance-tax', label: '金融国资与税务协调', lines: ['fsr','tax'], weight: 1, affinity: ['exec','viceSocial','viceAgri'] }
      ],
      viceAgri: [
        { key: 'city-agri', label: '农业农村', lines: ['agri'], weight: 2, affinity: ['viceSocial','viceUrban'] },
        { key: 'city-water', label: '水利', lines: ['water'], weight: 1, affinity: ['viceUrban','viceSocial'] },
        { key: 'city-civil', label: '民政', lines: ['mca'], weight: 1, affinity: ['viceSocial','viceUrban'] }
      ],
      viceSocial: [
        { key: 'city-edu', label: '教育', lines: ['edu'], weight: 1, affinity: ['viceAgri','viceUrban'] },
        { key: 'city-tech', label: '科技', lines: ['tech'], weight: 1, affinity: ['viceUrban','viceAgri'] },
        { key: 'city-culture', label: '文化旅游', lines: ['culture'], weight: 1, affinity: ['viceAgri','viceUrban'] },
        { key: 'city-health', label: '卫生健康', lines: ['health'], weight: 1, affinity: ['viceAgri','viceUrban'] }
      ]
    },
    province: {
      viceStanding: [
        { key: 'prov-transport', label: '交通运输', lines: ['transport'], weight: 1, affinity: ['viceUrban','viceAgri','viceSocial'] },
        { key: 'prov-industry', label: '工业', lines: ['tech'], weight: 2, affinity: ['viceUrban','viceSocial','viceAgri'] },
        { key: 'prov-ecology', label: '生态环境', lines: ['mee'], weight: 1, affinity: ['viceAgri','viceUrban','viceSocial'] },
        { key: 'prov-natres', label: '自然资源', lines: ['natres'], weight: 1, affinity: ['viceAgri','viceUrban','viceSocial'] },
        { key: 'prov-construction', label: '城建', lines: ['housing'], weight: 1, affinity: ['viceUrban','viceSocial','viceAgri'] }
      ],
      viceUrban: [
        { key: 'prov-regional-industry', label: '区域产业协作（与属地产业相关）', lines: ['dev'], weight: 1, light: true, affinity: ['viceSocial','viceAgri'] },
        { key: 'prov-finance', label: '金融国资', lines: ['fsr'], weight: 2, affinity: ['exec','viceSocial','viceAgri'] },
        { key: 'prov-commerce', label: '商务与市场监管', lines: ['dev'], weight: 1, affinity: ['viceSocial','viceAgri','exec'] },
        { key: 'prov-data-tax', label: '数据与税务协调', lines: ['data','tax'], weight: 1, affinity: ['viceSocial','exec','viceAgri'] }
      ],
      viceAgri: [
        { key: 'prov-agri', label: '农业农村与乡村振兴', lines: ['agri'], weight: 2, affinity: ['viceSocial','viceUrban'] },
        { key: 'prov-water', label: '水利', lines: ['water'], weight: 1, affinity: ['viceUrban','viceSocial'] }
      ],
      viceSocial: [
        { key: 'prov-edu', label: '教育', lines: ['edu'], weight: 1, affinity: ['viceAgri','viceUrban'] },
        { key: 'prov-tech', label: '科技', lines: ['tech'], weight: 1, affinity: ['viceUrban','viceAgri'] },
        { key: 'prov-culture', label: '文化旅游', lines: ['culture'], weight: 1, affinity: ['viceAgri','viceUrban'] },
        { key: 'prov-health', label: '卫生健康', lines: ['health'], weight: 1, affinity: ['viceAgri','viceUrban'] }
      ]
    }
  };
  MC.portfolioBlocksFor = function (band, role) {
    return clone((PORTFOLIO_BLOCKS[band] || {})[role] || []);
  };
  MC.reassignPortfolios = function (band, roster, plan) {
    var defs = roster.map(function (d) { return clone(d); });
    var blocksByRole = {};
    defs.forEach(function (d) {
      d.portfolioBlocks = MC.portfolioBlocksFor(band, d.role);
      d.transferredBlocks = [];
      blocksByRole[d.role] = d.portfolioBlocks.slice();
    });
    var vacated = defs.filter(function (d) { return d.role === plan.vacatedRole; })[0];
    if (!vacated) return { defs: defs, transfers: [], portfolioMap: {} };
    if (plan.mode === 'standingContest') {
      /* 考察竞争落选：vacated 是同为候选人的分管副职，从未入常，
       * 不是被去掉常委。保持普通副职与原分工，只记考察结果。 */
      vacated.standing = false;
      vacated.standingContestLoser = true;
      vacated.standingContest = { outcome: 'lost', neverStanding: true,
        winnerRole: plan.replacement ? plan.replacement.role : null,
        winnerTitle: plan.replacement ? plan.replacement.title : '',
        seat: '常委席位' };
      vacated.portfolio = vacated.portfolio.replace('常委副职：', '副职分管：') +
        '（常委席位考察候选人，席位由高配书记晋升入常，本人保持副职、分工不变）';
      if (plan.replacement) {
        var rep0 = Object.assign({}, plan.replacement);
        rep0.portfolioBlocks = []; rep0.transferredBlocks = []; rep0.lines = [];
        defs.splice(defs.indexOf(vacated) + 1, 0, rep0);
      }
      var map0 = {};
      defs.forEach(function (d) {
        (d.portfolioBlocks || []).forEach(function (b) {
          map0[b.key] = { label: b.label, lines: b.lines.slice(),
            ownerRole: d.role, ownerTitle: d.title };
        });
      });
      defs.portfolioTransfers = [];
      defs.portfolioMap = map0;
      return { defs: defs, transfers: [], portfolioMap: map0, retained: vacated.portfolioBlocks };
    }
    var retainedKeys = plan.retainedBlockKeys || [];
    var retained = vacated.portfolioBlocks.filter(function (b) {
      return retainedKeys.indexOf(b.key) >= 0; });
    var surrendered = vacated.portfolioBlocks.filter(function (b) {
      return retainedKeys.indexOf(b.key) < 0; });
    var load = {};
    defs.forEach(function (d) {
      load[d.role] = d.portfolioBlocks.reduce(function (a, b) { return a + (b.weight || 1); }, 0) +
        (d.role === 'exec' ? 6 : 0); /* 常务原有综合口按重载计 */
    });
    var transfers = [];
    surrendered.forEach(function (block) {
      var candidates = defs.filter(function (d) {
        return d.govMember && d.role !== plan.vacatedRole &&
          d.role !== 'head' && d.role !== 'policeVice' && !d.attendee;
      }).map(function (d) {
        var aff = block.affinity.indexOf(d.role);
        var score = (aff < 0 ? 40 : aff * 10) + (load[d.role] || 0) * 6 +
          (d.role === 'exec' ? 45 : 0); /* 常务不超载：罚分最高，原则上不接新口 */
        return { def: d, score: score };
      }).sort(function (a, b2) { return a.score - b2.score; });
      var receiver = candidates[0].def;
      receiver.transferredBlocks.push(block);
      receiver.portfolioBlocks.push(block);
      block.lines.forEach(function (l) {
        if (receiver.lines.indexOf(l) < 0) receiver.lines.push(l);
      });
      receiver.portfolio += '；接手' + block.label + '（原' + vacated.title + '分工移交）';
      load[receiver.role] += block.weight || 1;
      transfers.push({ blockKey: block.key, label: block.label, lines: block.lines.slice(),
        fromRole: plan.vacatedRole, fromTitle: vacated.title,
        toRole: receiver.role, toTitle: receiver.title, reason: plan.reason || '' });
    });
    if (plan.replacement) {
      var idx = defs.indexOf(vacated);
      var rep = Object.assign({}, plan.replacement);
      rep.portfolioBlocks = retained;
      rep.transferredBlocks = [];
      rep.lines = retained.reduce(function (a, b) {
        b.lines.forEach(function (l) { if (a.indexOf(l) < 0) a.push(l); }); return a;
      }, []);
      defs[idx] = rep;
    } else {
      vacated.portfolioBlocks = retained;
      vacated.lines = retained.reduce(function (a, b) {
        b.lines.forEach(function (l) { if (a.indexOf(l) < 0) a.push(l); }); return a;
      }, vacated.lines.filter(function (l) {
        return retained.some(function (b) { return b.lines.indexOf(l) >= 0; });
      }));
    }
    var portfolioMap = {};
    defs.forEach(function (d) {
      (d.portfolioBlocks || []).forEach(function (b) {
        portfolioMap[b.key] = { label: b.label, lines: b.lines.slice(),
          ownerRole: d.role, ownerTitle: d.title };
      });
    });
    defs.portfolioTransfers = transfers;
    defs.portfolioMap = portfolioMap;
    return { defs: defs, transfers: transfers, portfolioMap: portfolioMap, retained: retained };
  };
  MC.applyPortfolioScenario = function (band, roster, scenario) {
    if (scenario.standingContestPending) {
      /* 常委席位空缺、考察进行中：分管副职只是候选人，未入常，
       * 常委暂缺一席；考察结果二选一（副职入常或下级书记晋升入常）。 */
      var pending = roster.map(function (d) { return clone(d); });
      pending.forEach(function (d) {
        d.portfolioBlocks = MC.portfolioBlocksFor(band, d.role);
        d.transferredBlocks = [];
        if (d.role === 'viceStanding') {
          d.standing = false;
          d.standingContestCandidate = true;
          d.portfolio = d.portfolio.replace('常委副职：', '副职分管：') +
            '（常委席位空缺考察候选人，尚未入常）';
        }
      });
      pending.portfolioTransfers = [];
      pending.portfolioMap = {};
      pending.forEach(function (d) {
        d.portfolioBlocks.forEach(function (b) {
          pending.portfolioMap[b.key] = { label: b.label, lines: b.lines.slice(),
            ownerRole: d.role, ownerTitle: d.title };
        });
      });
      return pending;
    }
    if (scenario.gaopeiKey) {
      var g0 = MC.gaopeiFor({ title: '', gaopei: { key: scenario.gaopeiKey } });
      if (!g0 || g0.upperBand !== band) return roster;
    }
    var plan = scenario.portfolioPlan ||
      (scenario.gaopeiKey && MC.gaopeiPortfolioPlan ?
        MC.gaopeiPortfolioPlan(scenario.gaopeiKey) : null);
    if (!plan) return roster;
    return MC.reassignPortfolios(band, roster, plan).defs;
  };
  MC.teamScenarioFor = function (profile) {
    if (!profile) return null;
    var g = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    if (g) return { gaopeiKey: g.key };
    if (profile.teamScenario) return clone(profile.teamScenario);
    if (profile.portfolioPlan) return { portfolioPlan: clone(profile.portfolioPlan) };
    return null;
  };
  /* 高配=纵向双重身份（F9/F10 单列职位包）：上级班子席位+下级
   * 主官。市委常委/副市长兼县委书记（lv7）、省委常委/副省长兼
   * 市委书记（lv9）；高配不选常态包，下级民大主任岗不出。
   * 高配是晋升（wang 2026-12-19）：县委书记 lv6→lv7、市委书记
   * lv8→lv9，职级实打实提升一格，待遇口径随 lv 走，不是只换
   * 称谓。常委高配的席位来自空缺考察竞争：分管副职与下级书记
   * 同为候选人，下级书记胜出晋升入常，副职落选、从未入常。 */
  MC.gaopeiFor = function (profile) {
    if (!profile) return null;
    var title = String(profile.title || '');
    var g = profile.gaopei;
    /* 真实落岗优先按 highConfig/seat 判定（审计阻断1）：裸标题
     * “书记”+highConfig{localBand,seat} 才是高配四座位真源，
     * 临江靠 seat=province-linjiang-chief/hats 政议局委员；
     * 复合标题正则只作合成座位输入的兼容回落。 */
    var hc = profile.highConfig;
    var key = g && g.key ? g.key :
      hc && hc.localBand === 'county' ?
        (hc.seat === 'standing' ? 'cityStandingCounty' : 'cityViceCounty') :
      hc && hc.localBand === 'city' ?
        (hc.seat === 'standing' ? 'provStandingCity' : 'provViceCity') :
      postSeatOf(profile) === 'province-linjiang-chief' ? 'centralLinjiang' :
      profile.prov === '临江省' && (profile.hats || []).indexOf('政议局委员') >= 0 ?
        'centralLinjiang' :
      /市委常委.*县委书记/.test(title) ? 'cityStandingCounty' :
      /副市长.*县委书记/.test(title) ? 'cityViceCounty' :
      /省委常委.*市委书记/.test(title) ? 'provStandingCity' :
      /副省长.*市委书记/.test(title) ? 'provViceCity' :
      /临江省委书记/.test(title) ? 'centralLinjiang' : null;
    if (!key) return null;
    var defs = {
      cityStandingCounty: { upperBand: 'city', lowerBand: 'county', standing: true,
        upperTitle: '市委常委', lowerTitle: '临河县委书记', place: '临河县',
        fromTitle: '县委书记', fromLv: 6, toLv: 7,
        fromRank: '正处级', toRank: '副厅级',
        upperSec: '市委书记', upperHead: '市长', lowerHead: '县长', peers: '其他区县书记',
        upperMeeting: '市委常委会', lowerMeeting: '县委常委会' },
      cityViceCounty: { upperBand: 'city', lowerBand: 'county', standing: false,
        upperTitle: '副市长', lowerTitle: '临河县委书记', place: '临河县',
        fromTitle: '县委书记', fromLv: 6, toLv: 7,
        fromRank: '正处级', toRank: '副厅级',
        upperSec: '市委书记', upperHead: '市长', lowerHead: '县长', peers: '其他区县书记',
        upperMeeting: '市政府常务会', lowerMeeting: '县委常委会' },
      provStandingCity: { upperBand: 'province', lowerBand: 'city', standing: true,
        upperTitle: '省委常委', lowerTitle: '临河市委书记', place: '临河市',
        fromTitle: '市委书记', fromLv: 8, toLv: 9,
        fromRank: '正厅级', toRank: '副省部级',
        upperSec: '省委书记', upperHead: '省长', lowerHead: '市长', peers: '其他地市书记',
        upperMeeting: '省委常委会', lowerMeeting: '市委常委会' },
      provViceCity: { upperBand: 'province', lowerBand: 'city', standing: false,
        upperTitle: '副省长', lowerTitle: '临河市委书记', place: '临河市',
        fromTitle: '市委书记', fromLv: 8, toLv: 9,
        fromRank: '正厅级', toRank: '副省部级',
        upperSec: '省委书记', upperHead: '省长', lowerHead: '市长', peers: '其他地市书记',
        upperMeeting: '省政府常务会', lowerMeeting: '市委常委会' },
      /* 经济大省高配（2026-12-15 政议局扩编，posts.js）：临江省
       * 书记 lv10→11 挂政议局委员、兼省民大常委会主任。委员席
       * 是扩编新增，不占常委席、无考察落选者；晋升语义同市省
       * 高配（职级实打实提升一格，无降格）。 */
      centralLinjiang: { upperBand: 'central', lowerBand: 'province', standing: false, bureau: true,
        role: 'linjiang',
        upperTitle: '政议局委员', lowerTitle: '临江省委书记', place: '临江省',
        fromTitle: '省委书记', fromLv: 10, toLv: 11,
        fromRank: '正省部级', toRank: '副国级',
        upperSec: '中央委员会主席', upperHead: '总理', lowerHead: '临江省省长', peers: '其他省委书记',
        upperMeeting: '政议局全体会议', lowerMeeting: '临江省委常委会' }
    };
    var d = defs[key];
    if (!d) return null;
    var lightBlock = d.standing ? null :
      MC.portfolioBlocksFor(d.upperBand, 'viceUrban').filter(function (b) { return b.light; })[0];
    var result = Object.assign({ key: key, role: d.role || (d.standing ? 'gaopeiStanding' : 'gaopeiVice'),
      bureau: !!d.bureau, meetingParty: !!(d.standing || d.bureau),
      title: title || (d.upperTitle + '兼' + d.lowerTitle),
      /* 占席口径（wang 2026-12-19 两轮裁定）：常委高配是空缺席位
       * 考察竞争的结果——分管副职与下级书记同为候选人，下级书记
       * 晋升入常，副职落选、从未入常、保持普通副职与原分工，
       * 常务必须入常不动；不存在原来是常委、后来被去掉。
       * 副职高配占一个副职席且分管收窄为与属地相关的轻口，
       * 主抓属地，收件箱属地4/上级2/交叉2，让出的分工口走
       * MC.reassignPortfolios 移交其他副职。
       * promotion：高配即晋升，fromLv→toLv 实打实提升一格。 */
      contestRivalRole: d.standing ? 'viceStanding' : null,
      vacatedRole: d.standing ? 'viceStanding' : 'viceUrban',
      promotion: { isPromotion: true, fromTitle: d.fromTitle,
        toTitle: d.upperTitle + '兼' + d.lowerTitle,
        fromLv: d.fromLv, toLv: d.toLv, lvDelta: d.toLv - d.fromLv,
        fromRank: d.fromRank, toRank: d.toRank,
        note: '高配是晋升：职级由' + d.fromRank + '（lv' + d.fromLv + '）提升为' +
          d.toRank + '（lv' + d.toLv + '），待遇口径随职级走' },
      lightPortfolio: lightBlock ? lightBlock.label : '',
      lightBlockKey: lightBlock ? lightBlock.key : null,
      mix: d.standing || d.bureau ? { upper: 3, lower: 3, cross: 2 } :
        { upper: 2, lower: 4, cross: 2 } }, d);
    /* 真实落岗属地覆盖样本属地（临河县/临河市只是合成座位样本）：
     * 下级标题与晋升标题随真实县/市名走，不串样本名。 */
    if (g && g.place && g.place !== d.place) {
      result.place = g.place;
      result.lowerTitle = g.place + '委书记';
      result.promotion = Object.assign({}, result.promotion,
        { toTitle: result.upperTitle + '兼' + result.lowerTitle });
      if (!title) result.title = result.upperTitle + '兼' + result.lowerTitle;
    }
    return result;
  };
  MC.gaopeiPortfolioPlan = function (key) {
    var g = MC.gaopeiFor({ title: '', gaopei: { key: key } });
    if (!g) return null;
    return { vacatedRole: g.vacatedRole,
      mode: g.standing ? 'standingContest' : 'transfer',
      retainedBlockKeys: g.lightBlockKey ? [g.lightBlockKey] : [],
      reason: g.standing ? '常委席位空缺考察：分管副职与下级书记同为候选人，下级书记晋升入常，副职落选保持普通副职、分工不变、不移交' :
        '副职高配分管收窄，让出口移交',
      promotion: clone(g.promotion),
      replacement: { role: g.role, title: g.upperTitle + '兼' + g.lowerTitle,
        lv: g.toLv, rank: g.toRank, promotion: clone(g.promotion),
        portfolio: g.standing ?
          '高配兼' + g.place + '委书记：考察胜出晋升入常（' + g.fromRank + '升' + g.toRank + '），上级班子与下级主官双重身份' :
          '高配兼' + g.place + '委书记：晋升占副职席（' + g.fromRank + '升' + g.toRank + '），分管收窄为' + g.lightPortfolio + '，主抓属地',
        party: true, gov: !g.standing, standing: !!g.standing,
        govMember: !g.standing, attendee: false, lines: [] } };
  };
  /* 常委席位空缺考察竞争（wang 2026-12-19 纠正语义）：候选人是
   * 分管副职（城建口副市长/副省长）与重点下级书记，二选一。
   * winner='vice'：副职胜出入常，即常态名册的常委副职，
   *   职级不变（副职本身已是 lv7/lv9，入常是政治地位不是升格），
   *   下级书记保持常态包（县委书记 lv6 / 市委书记 lv8）。
   * winner='gaopei'：下级书记胜出，晋升一格并直接入常（高配），
   *   副职落选、从未入常，保持普通副职与原分工。
   * 不存在原来是常委、后来被去掉常委的路径。 */
  MC.standingContestFor = function (band, winner) {
    var key = band === 'province' ? 'provStandingCity' : 'cityStandingCounty';
    var g = MC.gaopeiFor({ title: '', gaopei: { key: key } });
    var viceTitle = band === 'province' ? '副省长' : '副市长';
    var candidates = [
      { role: 'viceStanding', title: viceTitle, kind: 'vice',
        lv: g.toLv, rank: g.toRank,
        note: '分管副职候选人：胜出入常为常委' + viceTitle + '，职级不变' },
      { role: g.role, title: g.lowerTitle, kind: 'lowerSecretary',
        lv: g.fromLv, rank: g.fromRank,
        note: '下级书记候选人：胜出晋升为' + g.toRank + '并直接入常（高配）' }
    ];
    if (winner === 'vice') {
      var defsVice = teamRoleDefs(band, null);
      return { band: band, seat: '常委席位', winner: 'vice', candidates: candidates,
        defs: defsVice, promotion: null,
        outcome: viceTitle + '考察胜出入常，下级书记保持常态任职' };
    }
    var defsGaopei = teamRoleDefs(band, { gaopeiKey: key });
    return { band: band, seat: '常委席位', winner: 'gaopei', candidates: candidates,
      defs: defsGaopei, promotion: clone(g.promotion),
      outcome: g.lowerTitle + '考察胜出，晋升' + g.toRank + '并直接入常；' +
        viceTitle + '落选，保持普通副职、分工不变' };
  };
  MC.playerTeamRole = function (profile) {
    if (!profile) return null;
    var gaopei = MC.gaopeiFor(profile);
    if (gaopei) return gaopei.role;
    var kind0 = teamKind(profile);
    if (kind0 === 'central') {
      var ct = String(profile.title || '');
      var cdefs = teamRoleDefs('central', null);
      /* 席位真源优先（seat/seatNo/hats/sys/dept），标题正则只作
       * 合成复合标题输入的回落：副总理2/3/4席、民大副主任2/3/4席、
       * 监察院长、两高主官、民大主任都靠席位分，不靠裸标题猜。 */
      var seatRole = centralRoleOf(profile);
      if (seatRole && cdefs.some(function (d) { return d.role === seatRole; }))
        return seatRole;
      if (profile.teamRole && cdefs.some(function (d) { return d.role === profile.teamRole; }))
        return profile.teamRole;
      if (/中央委员会主席/.test(ct)) return 'chairman';
      if (/副总理/.test(ct)) {
        var areas0 = (profile.areas || []).join('、') + ' ' + String(profile.portfolio || '');
        if (/工业|工信|科技|能源|数据/.test(areas0)) return 'vp2';
        if (/农业|水利|自然资源|生态/.test(areas0)) return 'vp3';
        if (/教科文卫|教育|文化|卫生|人力|民政/.test(areas0)) return 'vp4';
        return 'vp1';
      }
      if (/总理/.test(ct)) return 'premier';
      if (/民大常委会主任/.test(ct) && !/副主任/.test(ct)) return 'npcChair';
      if (/民大常委会副主任/.test(ct))
        return (profile.hats || []).indexOf('政议局委员') >= 0 ||
          profile.seatNo === 1 ? 'npcVice' :
          'npcVice' + (profile.seatNo >= 2 && profile.seatNo <= 4 ? profile.seatNo : 2);
      if (/中央纪委第一副书记|国家监察院院长/.test(ct)) return 'supervVice';
      if (/中央纪委书记/.test(ct)) return 'superv';
      if (/中央办公厅主任/.test(ct)) return 'office';
      if (/中央组织部部长/.test(ct)) return 'org';
      if (/中央宣传部部长/.test(ct)) return 'prop';
      if (/中央统战部部长/.test(ct)) return 'united';
      if (/中央政法委书记/.test(ct)) return 'polaff';
      if (/政务院秘书长/.test(ct)) return 'govSecGen';
      if (/公安部.*部长/.test(ct)) return 'police'; /* 政务委员兼公安部组委会书记、部长 */
      if (/最高人民法院院长/.test(ct)) return 'court';
      if (/最高人民检察院检察长/.test(ct)) return 'proc';
      if (profile.line === 'court' && profile.kind === 'chief') return 'court';
      if (profile.line === 'proc' && profile.kind === 'chief') return 'proc';
      if (profile.sys === 'supervisory' && profile.kind === 'chief') return 'supervVice';
      if (profile.line === 'org' && profile.kind === 'chief') return 'org';
      if (profile.line === 'prop' && profile.kind === 'chief') return 'prop';
      if (profile.line === 'united' && profile.kind === 'chief') return 'united';
      if (profile.line === 'polaff' && profile.kind === 'chief') return 'polaff';
      if (profile.line === 'npc' && profile.kind === 'chief') return 'npcChair';
      if (profile.line === 'superv' && profile.kind === 'chief') return 'superv';
      if (profile.line === 'office' && profile.kind === 'chief') return 'office';
      return null;
    }
    var title = String(profile.title || '');
    var areas = (profile.areas || []).join('、') + ' ' + String(profile.portfolio || '');
    var hats = (profile.hats || []).join('、');
    var defs = teamRoleDefs(kind0, MC.teamScenarioFor(profile));
    if (profile.teamRole && defs.some(function (d) { return d.role === profile.teamRole; }))
      return profile.teamRole;
    if (kind0 === 'town' || kind0 === 'street') {
      /* 专线班子成员先于属地主官判定（审计阻断1）：镇纪委书记/
       * 派出所所长/街道纪工委书记/街道民大工委主任的 seat 曾被
       * 压成 territorial-chief，按 sys/hats/title 先认专线席。 */
      if (profile.sys === 'disc' || profile.sys === 'supervisory' ||
          /纪委书记|纪工委书记|监察室主任/.test(title + hats)) return 'superv';
      if (profile.sys === 'police' || /派出所所长/.test(title + hats)) return 'police';
      if (profile.sys === 'peoplecongress' || /民大工委主任/.test(title + hats))
        return kind0 === 'street' ? 'npc' : null;
      if (profile.seat === 'territorial-chief')
        return profile.system === 'party' ? 'secretary' : 'head';
      if (/组织委员|宣传委员/.test(title + hats)) return 'org';
      if (/统战委员/.test(title + hats)) return 'united';
      if (/副书记/.test(title)) return 'deputySec';
      if (postSeatOf(profile) === 'town-economy') return 'exec';
      if (postSeatOf(profile) === 'town-society') return 'viceSocial';
      if (profile.seat === 'territorial-deputy' || /副镇长|街道副主任|副主任/.test(title)) {
        if (kind0 === 'town')
          return /经济|农业|集镇|城建|水利/.test(areas) ? 'exec' : 'viceSocial';
        return /城管|老旧小区|商圈/.test(areas) ? 'exec' :
          /安全|物业|辖区单位/.test(areas) ? 'viceUrban' : 'viceSocial';
      }
      return null;
    }
    if (profile.seat === 'party-chief') return 'secretary';
    if (profile.seat === 'gov-chief') return 'head';
    /* 市/省委秘书长是常委席 secGen（审计阻断1），与列席的
     * 副秘书长兼办公厅主任 office 分开：裸标题秘书长+office 线
     * +市/省层级即 secGen，不再误认办公厅主任。 */
    if ((kind0 === 'city' || kind0 === 'province') && profile.line === 'office' &&
        /^(市委|省委)?秘书长$/.test(title)) return 'secGen';
    if (profile.line === 'office' && (profile.seat === 'party-dept-chief' || /办公室主任|办公厅主任/.test(title)))
      return 'office';
    if (profile.line === 'govOffice' && kind0 === 'province' && /副秘书长兼办公厅主任/.test(title))
      return 'govDeputySec';
    if (profile.line === 'govOffice' && (/办公室主任|秘书长/.test(title) || profile.seat === 'department-chief'))
      return 'govOffice';
    if (profile.seat === 'party-deputy') return 'deputySec';
    if (profile.seat === 'gov-exec') return 'exec';
    if (profile.line === 'pub' && (profile.standing || /副县长|副市长|副省长/.test(title + hats) ||
        (profile.requires && /副县长|副市长|副省长/.test(profile.requires.post || ''))))
      return 'policeVice';
    if (profile.line === 'superv' && (profile.standing || profile.seat === 'discipline-chief'))
      return 'superv';
    if (profile.standing && ['org','prop','united'].indexOf(profile.line) >= 0)
      return profile.line;
    if (profile.line === 'polaff' && profile.standing) return 'deputySec';
    if (profile.seat === 'gov-deputy' || profile.seat === 'standing-member') {
      if (profile.standing && profile.seat === 'standing-member') return 'viceStanding';
      if (/工业|商贸|财经|金融国资|数据/.test(areas + title) && kind0 !== 'county') return 'viceUrban';
      if (/农业|农村|水利|涉农/.test(areas + title)) return 'viceAgri';
      if (/应急|住建|城市运行|城管/.test(areas + title)) return 'viceUrban';
      if (/城建|交通|生态|工信|招商/.test(areas + title)) return profile.standing ? 'viceStanding' : 'viceUrban';
      return 'viceSocial';
    }
    return null;
  };
  /* 双重身份：班子成员兼条线主官/分管口时，座位同时挂班子身份与
   * 条线身份。书记/县长/镇书记/镇长/街道书记/主任是全局座位，
   * 不套双重配比；其余班子成员（含两办主任列席）都是双重身份。
   * 配比 6 格收件箱=条线3/班子2/交叉1，注意力与箱量不变。 */
  MC.dualIdentityFor = function (profile) {
    var role = MC.playerTeamRole(profile);
    if (!role || role === 'secretary' || role === 'head' ||
        role === 'chairman' || role === 'premier') return null;
    var g0 = MC.gaopeiFor && MC.gaopeiFor(profile);
    if (g0) return null; /* 高配走纵向双重供给（上级/下级/交叉），不套条线双重配比 */
    var kind = teamKind(profile);
    var def = teamRoleDefs(kind, MC.teamScenarioFor(profile))
      .filter(function (d) { return d.role === role; })[0];
    if (!def) return null;
    var lines = (profile.portfolioLines && profile.portfolioLines.length ?
      profile.portfolioLines : def.lines).filter(function (l) { return l !== '*'; });
    if (!lines.length) return null;
    return { role: role, teamKind: kind, title: def.title, portfolio: def.portfolio,
      portfolioBlocks: clone(def.portfolioBlocks || []),
      transferredBlocks: clone(def.transferredBlocks || []),
      standingContestLoser: !!def.standingContestLoser,
      standingContest: def.standingContest ? clone(def.standingContest) : null,
      lines: lines.slice(), primaryLine: lines[0],
      standing: !!def.standing, attendee: !!def.attendee, govMember: !!def.govMember,
      baseLv: def.baseLv || null, mainIdentity: def.mainIdentity || null,
      concurrentPost: def.concurrentPost || null, govGroup: !!def.govGroup,
      party: !!def.party, gov: !!def.gov,
      mix: { line: 3, team: 2, cross: 1 },
      mixShare: { line: 0.5, team: 0.33, cross: 0.17 } };
  };
  MC.applyDualIdentityProfile = function (profile) {
    var dual = MC.dualIdentityFor(profile);
    if (!dual) return profile;
    var adjusted = clone(profile);
    adjusted.dualIdentity = dual;
    adjusted.teamRole = dual.role;
    /* 分管口座位（常务/副县长/专职副书记）原 profile 是泛化政府/
     * 委员会副职，条线身份落到分管条线后，专线处境与旧种子才
     * 按分管口进箱；乡镇/街道保留属地平台，条线走基层落点池。 */
    if (['town','street'].indexOf(dual.teamKind) < 0) {
      adjusted.line = dual.primaryLine;
      adjusted.lines = dual.lines.slice();
      var lp = MC.LINE_PROFILES && MC.LINE_PROFILES[dual.primaryLine];
      if (lp) { adjusted.lineName = lp.name; adjusted.evaluation = lp.toolbox.evaluation; }
    } else {
      adjusted.portfolioLines = dual.lines.slice();
    }
    return adjusted;
  };
  MC.identityClassOf = function (core, matter) {
    if (!matter) return 'line';
    if (matter.identityClass) return matter.identityClass;
    if (/^team-cross/.test(matter.source || '')) return 'cross';
    if (/^team-/.test(matter.source || '')) return 'team';
    if (matter.source === 'project-node' && core && core.projects) {
      var p = core.projects.filter(function (x) { return x.id === matter.projectId; })[0];
      if (p && (p.leadership || String(p.id).indexOf('leadership-') === 0)) return 'team';
    }
    if (matter.interrupt) return 'team';
    return 'line';
  };
  MC.isLeadershipProfile = function (profile) { return !!MC.playerTeamRole(profile); };
  MC.ensureTeam = function (core, profile) {
    var role = MC.playerTeamRole(profile);
    if (!role) return null;
    var band = teamKind(profile);
    var gaopei = MC.gaopeiFor(profile);
    var scenario = MC.teamScenarioFor(profile);
    var scenarioKey = scenario ? JSON.stringify(scenario) : null;
    if (!core.team || core.team.band !== band ||
        (core.team.scenarioKey || null) !== scenarioKey) {
      var seedBase = (core.seed || 20261218) + '|' + band;
      var roleDefs = teamRoleDefs(band, scenario);
      core.team = { band: band, playerRole: role, meetingSeq: 0, meetings: [], relationLog: [],
        portfolioTransfers: clone(roleDefs.portfolioTransfers || []),
        portfolioMap: clone(roleDefs.portfolioMap || {}),
        members: roleDefs.map(function (d, i) {
          var teamPlace = MC.placeProfileFor(profile).place;
          if (ST.svc.entity && teamPlace) ST.svc.entity.reservePlace(core, teamPlace);
          var name = ST.svc.entity
            ? ST.svc.entity.claimPerson(core,
                'team|' + band + '|' + teamPlace + '|' + d.role)
            : '班子成员' + (i + 1);
          return { id: 'team-' + band + '-' + d.role, role: d.role, name: name, title: d.title,
            portfolio: d.portfolio, lines: d.lines,
            portfolioBlocks: clone(d.portfolioBlocks || []),
            transferredBlocks: clone(d.transferredBlocks || []),
            standingContestLoser: !!d.standingContestLoser,
            standingContest: d.standingContest ? clone(d.standingContest) : null,
            party: !!d.party, gov: !!d.gov, lv: d.lv || null, bureau: !!d.bureau,
            baseLv: d.baseLv || null, mainIdentity: d.mainIdentity || null,
            concurrentPost: d.concurrentPost || null, govGroup: !!d.govGroup,
            standing: !!d.standing, govMember: !!d.govMember, attendee: !!d.attendee,
            trait: TEAM_TRAITS[Math.floor(hash(seedBase + '|trait|' + d.role) * TEAM_TRAITS.length)],
            relation: Math.round(hash(seedBase + '|rel|' + d.role) * 26 - 10),
            stance: '中立', isPlayer: false };
        }) };
      core.team.gaopeiKey = scenario && scenario.gaopeiKey || null;
      /* 高配晋升账：职级提升一格记入班子记录，座位切换时可核对。 */
      core.team.promotion = gaopei ? clone(gaopei.promotion) : null;
      core.team.standingContest = gaopei && gaopei.standing ?
        { seat: '常委席位', winnerRole: gaopei.role,
          rivalRole: gaopei.contestRivalRole,
          note: '空缺席位考察竞争：下级书记晋升入常，分管副职落选、从未入常' } : null;
      core.team.scenarioKey = scenarioKey;
      /* 高配占席与分工移交已在 teamRoleDefs 场景里完成：常委高配
       * 是空缺席位考察竞争的结果（下级书记晋升入常，落选副职
       * 从未入常、保持普通副职与原分工，常务入常不动）；副职
       * 高配分管收窄，让出的口移到其他副职。 */
      if (gaopei) {
        var slot = core.team.members.filter(function (m) { return m.role === gaopei.role; })[0];
        if (slot && profile.title) slot.title = profile.title;
      }
    }
    core.team.playerRole = role;
    core.team.members.forEach(function (m) {
      m.isPlayer = m.role === role;
      m.stance = m.isPlayer ? '本人' : m.relation >= 12 ? '支持' : m.relation <= -8 ? '掣肘' : '中立';
    });
    return core.team;
  };
  function teamMember(core, role) {
    return core.team && core.team.members.filter(function (m) { return m.role === role; })[0] || null;
  }
  MC.teamMember = teamMember;
  function memberLabel(m) { return m ? m.title + m.name : '班子成员'; }
  /* 关系边际递减（审计残余2）：越接近顶格/底格，同等示好/
   * 得罪的实际增量越小但不归零，顶格后仍保留区分；配合月度
   * 分档衰减，关系不再全员顶格失去信息。 */
  MC.relationDelta = function (current, delta) {
    if (!delta) return 0;
    var factor;
    if (delta > 0) factor = current >= 38 ? 0.12 : current >= 30 ? 0.25 :
      current >= 20 ? 0.45 : current >= 10 ? 0.65 : current >= 0 ? 0.85 : 1;
    else factor = current <= -38 ? 0.2 : current <= -30 ? 0.4 :
      current <= -20 ? 0.65 : current <= -10 ? 0.85 : 1;
    return Math.round(delta * factor * 100) / 100;
  };
  MC.adjustRelation = function (core, role, delta, reason, matter) {
    var m = teamMember(core, role);
    if (!m || m.isPlayer || !delta) return null;
    var before = m.relation;
    delta = MC.relationDelta(m.relation, delta);
    m.relation = clamp(Math.round((m.relation + delta) * 100) / 100, -50, 50);
    m.stance = m.relation >= 12 ? '支持' : m.relation <= -8 ? '掣肘' : '中立';
    core.team.relationLog.push({ month: Math.max(1, core.month || 1), role: role,
      title: m.title, name: m.name, delta: m.relation - before, relation: m.relation,
      reason: reason || '', matterId: matter && matter.id || null });
    if (core.team.relationLog.length > 240) core.team.relationLog.splice(0, 60);
    return m;
  };
  MC.applyTeamEffects = function (core, matter, option) {
    (option.teamEffects || []).forEach(function (e) {
      MC.adjustRelation(core, e.role, e.delta, matter.title + '：' + option.label, matter);
    });
  };
  var DOMAIN_STAKES = {
    personnel: { org: 2, deputySec: 1, secretary: 1, superv: -1, head: 0, office: 0, chairman: 1, premier: 0, npcVice: 1, linjiang: -1 },
    fiscal: { exec: 2, head: 1, viceAgri: -1, viceIndustry: -1, viceSocial: -1, viceUrban: -1, superv: 0, premier: 1, vp1: 2, vp2: -1, vp3: -1, vp4: -1, linjiang: -1 },
    project: { head: 2, exec: 1, viceStanding: 2, viceIndustry: 2, viceUrban: 1, superv: -1, prop: 0, secretary: 1, govOffice: 0, premier: 1, vp2: 2, vp1: 1, linjiang: 2 },
    discipline: { superv: 2, org: -1, deputySec: 0, secretary: 1, head: -1, supervVice: 2, chairman: 1, premier: -1 },
    stability: { deputySec: 2, polaff: 2, police: 2, policeVice: 2, prop: 1, secretary: 1, head: 0, superv: 0, chairman: 1 },
    livelihood: { viceSocial: 2, head: 1, exec: -1, prop: 1, viceAgri: 1, vp4: 2, vp3: 1, premier: 1, vp1: -1 },
    propaganda: { prop: 2, secretary: 1, united: 1, head: 0, chairman: 1 },
    reform: { deputySec: 1, org: 1, exec: 1, head: 1, superv: -1, office: 0, chairman: 1, premier: 1, npcChair: 1, linjiang: -1 },
    emergency: { head: 2, deputySec: 1, police: 1, policeVice: 1, viceUrban: 1, exec: 0, secretary: 1, govOffice: 1, premier: 2, vp3: 1, govSecGen: 1 }
  };
  function traitScore(member, topic) {
    var d = topic.domain, t = member.trait, own = (DOMAIN_STAKES[d] || {})[member.role] > 0;
    if (t === '保项目') return d === 'project' ? 1 : d === 'fiscal' ? -0.4 : 0;
    if (t === '争资金') return own && (d === 'fiscal' || d === 'project' || d === 'livelihood') ? 1 :
      d === 'fiscal' ? -0.8 : 0;
    if (t === '护下属') return d === 'personnel' || d === 'discipline' ? -1 : 0;
    if (t === '避责任') return topic.risk >= 60 ? -1 : d === 'emergency' || d === 'discipline' ? -0.6 : 0.2;
    if (t === '抢政绩') return d === 'project' || d === 'livelihood' || d === 'propaganda' ? 0.9 : 0;
    if (t === '守程序') return topic.quality < 0 ? -1 : d === 'personnel' || d === 'fiscal' ? 0.4 : 0;
    if (t === '保民生') return d === 'livelihood' ? 1.1 : d === 'fiscal' ? -0.5 : 0;
    if (t === '稳队伍') return d === 'personnel' || d === 'stability' ? 0.8 : d === 'discipline' ? -0.4 : 0;
    return 0;
  }
  MC.teamVote = function (core, profile, topic, negotiation) {
    var team = MC.ensureTeam(core, profile);
    if (!team) return { votes: [], outcome: 'adopted', counts: {} };
    var voters = team.members.filter(function (m) {
      return topic.meeting === 'gov' ? (m.govMember || (m.gov && !m.attendee)) :
        topic.meeting === 'bureau' ? !!(m.standing || m.bureau) :
        (m.standing || (m.party && !m.attendee && !team.members.some(function (x) { return x.standing; })));
    });
    var attendees = team.members.filter(function (m) { return m.attendee && voters.indexOf(m) < 0; });
    var scored = voters.map(function (m) {
      if (m.isPlayer) return { member: m, score: 2, position: 'support', reason: '议题提出人，坚持原方案' };
      var stake = (DOMAIN_STAKES[topic.domain] || {})[m.role] || 0;
      var score = m.relation / 18 + stake * 0.5 + traitScore(m, topic) -
        (topic.risk >= 65 && (m.role === 'superv' || m.role === 'exec') ? 0.55 : 0) +
        (topic.quality || 0) + (hash(topic.key + '|' + m.role) - 0.5) * 0.7;
      if (topic.proposerRole === m.role) score += 1.2;
      if (stake < 0) score -= 0.35; /* 诉求冲突：动了谁的盘子谁反对 */
      if (negotiation === 'robust') score += 0.45;
      if (negotiation === 'harmonious') score += 0.35;
      if (negotiation === 'aggressive') score -= 0.75;
      return { member: m, score: Math.round(score * 100) / 100, position: null, reason: '' };
    });
    if (negotiation === 'robust') {
      scored.filter(function (v) { return !v.member.isPlayer; })
        .sort(function (a, b) { return a.score - b.score; }).slice(0, team.band === 'central' ? 2 : voters.length >= 8 ? 4 : 3)
        .forEach(function (v) { v.score += 0.7; v.conceded = true; });
    }
    scored.forEach(function (v) {
      if (v.position) return;
      var modifyFloor = negotiation === 'harmonious' ? -1.1 : -0.45;
      v.position = v.score >= 0.95 ? 'support' : v.score >= modifyFloor ? 'modify' :
        v.score >= -1.5 ? 'defer' : 'reject';
      v.reason = v.conceded && (v.position === 'support' || v.position === 'modify') ?
        '会前沟通已吸收其意见，附条件支持' :
        v.position === 'support' ? '分管利害与方案方向一致' :
        v.position === 'modify' ? '原则同意，要求收缩范围或补资金来源' :
        v.position === 'defer' ? '材料与责任边界未清，主张缓议' : '触及分管红线或程序风险，反对上会通过';
    });
    var counts = { support: 0, modify: 0, defer: 0, reject: 0 };
    scored.forEach(function (v) { counts[v.position] += 1; });
    var outcome;
    if (negotiation === 'delay') outcome = 'deferred';
    else if (counts.support > voters.length / 2 && (voters.length > 5 || counts.modify === 0)) outcome = 'adopted';
    else if (counts.reject > counts.support) outcome = 'rejected';
    else if (counts.support + counts.modify > voters.length / 2 && counts.modify >= 1) outcome = 'modified';
    else outcome = 'deferred';
    return { attendees: attendees.map(function (m) { return { role: m.role, name: m.name, title: m.title, portfolio: m.portfolio }; }), votes: scored.map(function (v) {
      return { role: v.member.role, name: v.member.name, title: v.member.title,
        portfolio: v.member.portfolio, trait: v.member.trait, relation: v.member.relation,
        score: v.score, position: v.position, reason: v.reason, conceded: !!v.conceded,
        isPlayer: !!v.member.isPlayer };
    }), outcome: outcome, counts: counts, voters: voters.length };
  };
  var MEETING_TOPICS = [
    { key: 'cadre-batch', domain: 'personnel', meeting: 'party', title: '一批干部调整方案', risk: 55,
      body: '组织部报来乡镇和部门一批干部调整，两个岗位有程序异议，{head}担心新任干部接不住项目。' },
    { key: 'fiscal-plate', domain: 'fiscal', meeting: 'gov', title: '财政盘子与项目排序', risk: 65,
      body: '刚性支出、到期债务和在建项目三笔账撞在一起，财政只能保两项，各分管副职都来争。' },
    { key: 'park-project', domain: 'project', meeting: 'party', title: '产业园二期上马', risk: 70,
      body: '产业园二期要新增举债和用地指标，招商对象催签约，纪委提醒承诺边界不能越。' },
    { key: 'inspect-rectify', domain: 'discipline', meeting: 'party', title: '巡视整改与问责名单', risk: 60,
      body: '巡视反馈整改到期，纪委提出问责名单，涉事部门主官托人说明情况。' },
    { key: 'petition-risk', domain: 'stability', meeting: 'party', title: '重点信访积案化解', risk: 62,
      body: '三件信访积案串联上访，政法委主张包案化解，财政说补偿口子不能开。' },
    { key: 'livelihood-list', domain: 'livelihood', meeting: 'gov', title: '民生实事清单定版', risk: 40,
      body: '十件民生实事要定版，学位、床位、道路养护争同一笔钱，群众代表等着公示。' },
    { key: 'debt-swap', domain: 'fiscal', meeting: 'gov', title: '到期债务置换安排', risk: 78,
      body: '平台公司一笔债务下月到期，置换要压减项目，银行要求政府明确还款来源。' },
    { key: 'reform-pilot', domain: 'reform', meeting: 'party', title: '改革试点扩面', risk: 50,
      body: '试点一年数据好看但基层负担加重，扩面要动部门利益，两个部门明确反对。' },
    { key: 'safety-campaign', domain: 'emergency', meeting: 'gov', title: '安全生产集中整治', risk: 72,
      body: '两处隐患整改逾期，应急部门主张停产整顿，企业说订单违约要索赔。' },
    { key: 'publicity-plan', domain: 'propaganda', meeting: 'party', title: '重大宣传与舆情应对', risk: 45,
      body: '重点项目宣传口径与群众感受对不上，宣传部要定调，业务部门怕被追问细节。' },
    { key: 'land-quota', domain: 'project', meeting: 'gov', title: '用地指标分配', risk: 58,
      body: '新增用地指标只够两个项目，园区、学校、道路三个口子都说等不起。' },
    { key: 'talent-policy', domain: 'personnel', meeting: 'gov', title: '人才引进待遇兑现', risk: 42,
      body: '引进人才待遇承诺到期，编制和补助名额不够，兑现顺序要上会定。' },
    { key: 'cadre-exchange', domain: 'personnel', meeting: 'party', title: '乡镇与部门干部交流', risk: 48,
      body: '干部交流方案涉及十几个岗位，部门主官不愿放骨干，乡镇书记盼着换血。' },
    { key: 'budget-adjust', domain: 'fiscal', meeting: 'gov', title: '预算调整与预备费动用', risk: 62,
      body: '半年预算执行过半，预备费动用要上常务会，财政局长把账算到个位数。' },
    { key: 'school-seats', domain: 'livelihood', meeting: 'gov', title: '学位供给与学校布局', risk: 52,
      body: '城区学位缺口两千，扩建与新建争同一笔钱，家长代表等着公示。' },
    { key: 'petition-package', domain: 'stability', meeting: 'party', title: '信访积案领导包案', risk: 66,
      body: '五件积案要分给班子成员包案，谁包最难的吵了一轮，政法委书记拿名单等定。' },
    { key: 'project-stop', domain: 'project', meeting: 'party', title: '低效项目停缓调撤', risk: 68,
      body: '三个低效项目要停缓，承建方索赔，分管副县长说停了政绩难看。' },
    { key: 'audit-rectify', domain: 'discipline', meeting: 'gov', title: '审计整改责任清单', risk: 58,
      body: '审计整改清单到期，两个部门整改不到位，政府办主任督办记录摆在桌上。' },
    { key: 'united-economy', domain: 'reform', meeting: 'party', title: '民营经济扶持政策', risk: 46,
      body: '民营企业反映融资与账款拖欠，统战部拟了扶持政策，财政说兑现要真金白银。' },
    { key: 'emergency-plan', domain: 'emergency', meeting: 'gov', title: '防汛抗旱物资储备', risk: 60,
      body: '汛期物资储备缺口四成，应急局要追加，财政说去年储备还没用完。' }
  ];

  /* 市级议题：决策对象是区县与市直部门，钱与指标在市级盘子里分。 */
  var CITY_MEETING_TOPICS = [
    { key: 'city-cadre-county', domain: 'personnel', meeting: 'party', title: '区县主要领导调整', risk: 62,
      body: '三个区县正职要调整，组织部方案里一个县委书记人选被省委组织部提醒有函询，市长担心换人影响项目。' },
    { key: 'city-fiscal-transfer', domain: 'fiscal', meeting: 'gov', title: '市对区县转移支付分配', risk: 66,
      body: '转移支付盘子只够保基本运转，两个财政困难县来市里要倾斜，财政局说公式一动全市都要重算。' },
    { key: 'city-industry-park', domain: 'project', meeting: 'party', title: '市级产业园区整合', risk: 68,
      body: '五个区县园区同质竞争，整合要砍两个，涉及区县书记政绩与企业搬迁，招商局催定方案。' },
    { key: 'city-inspect', domain: 'discipline', meeting: 'party', title: '省委巡视整改与问责', risk: 64,
      body: '省委巡视反馈整改到期，纪委提出问责名单，两个市直局长托常委说明情况。' },
    { key: 'city-petition', domain: 'stability', meeting: 'party', title: '进京访与积案包案', risk: 66,
      body: '三件积案有进京访苗头，政法委主张市领导包案，涉事区县说补偿标准市里不定他们没法谈。' },
    { key: 'city-livelihood', domain: 'livelihood', meeting: 'gov', title: '全市民生实事定版', risk: 44,
      body: '十件民生实事要定版，学位、床位、老旧小区改造争同一笔钱，各区县等着市级配套。' },
    { key: 'city-debt', domain: 'fiscal', meeting: 'gov', title: '市级平台债务与区县隐债', risk: 78,
      body: '市级平台一笔债务到期，两个区县隐性债务被审计点名，银行要求市政府明确还款来源。' },
    { key: 'city-reform', domain: 'reform', meeting: 'party', title: '开发区体制改革试点', risk: 54,
      body: '开发区去行政化试点一年，干部身份与薪酬吵翻，扩面要动三个区县利益。' },
    { key: 'city-safety', domain: 'emergency', meeting: 'gov', title: '化工园区安全整治', risk: 74,
      body: '化工园区两家企业隐患逾期，应急局主张停产，园区所在区说税收与就业扛不住。' },
    { key: 'city-publicity', domain: 'propaganda', meeting: 'party', title: '城市形象宣传与舆情', risk: 46,
      body: '网红事件把城市推上热搜，宣传部要定调，文旅局怕游客锐减，业务部门怕被追问细节。' },
    { key: 'city-land', domain: 'project', meeting: 'gov', title: '全市用地指标切分', risk: 60,
      body: '省级下达用地指标只够保重点项目，各区县书记轮流来市里争，学校医院项目也在排队。' },
    { key: 'city-talent', domain: 'personnel', meeting: 'gov', title: '市级人才政策兑现', risk: 44,
      body: '人才引进承诺到期，区县配套跟不上，兑现顺序与市级补助盘子要上会定。' },
    { key: 'city-cadre-exchange', domain: 'personnel', meeting: 'party', title: '市直与区县干部交流', risk: 50,
      body: '干部交流涉及二十几个岗位，市直局长不愿放骨干，区县书记盼着换血。' },
    { key: 'city-budget', domain: 'fiscal', meeting: 'gov', title: '市级预算调整', risk: 62,
      body: '半年预算执行过半，土地出让收入不及预期，预备费动用与项目压减要上常务会。' },
    { key: 'city-school', domain: 'livelihood', meeting: 'gov', title: '城区学位与教师编制', risk: 54,
      body: '主城区学位缺口五千，扩建与新建争钱，教师编制市里统筹还是区里自筹吵了一轮。' },
    { key: 'city-assessment', domain: 'reform', meeting: 'party', title: '区县考核指标体系', risk: 56,
      body: '区县考核指标要瘦身，市直部门都想保自己的指标进考核，区县书记联名反映负担重。' },
    { key: 'city-project-stop', domain: 'project', meeting: 'party', title: '市级低效项目清理', risk: 68,
      body: '四个市级项目停缓调撤，承建方索赔，分管副市长说停了影响全市投资数据。' },
    { key: 'city-audit', domain: 'discipline', meeting: 'gov', title: '审计整改与区县责任', risk: 58,
      body: '审计整改清单到期，两个区县整改不到位，市政府办督办记录摆在桌上。' },
    { key: 'city-private', domain: 'reform', meeting: 'party', title: '民营经济与账款清欠', risk: 48,
      body: '民营企业反映政府账款拖欠，统战部拟了清欠方案，财政说兑现要真金白银。' },
    { key: 'city-flood', domain: 'emergency', meeting: 'gov', title: '流域防汛与物资统筹', risk: 64,
      body: '汛期流域物资缺口四成，应急局要市级统筹储备，区县说去年储备还没用完。' }
  ];
  /* 省级议题：决策对象是地市与省直厅局，政策与分配公式在省级定。 */
  var PROVINCE_MEETING_TOPICS = [
    { key: 'prov-cadre-city', domain: 'personnel', meeting: 'party', title: '地市主要领导调整', risk: 66,
      body: '两个地市正职要调整，组织部方案里一个市委书记人选中央组织部有提醒，省长担心换人影响全省项目。' },
    { key: 'prov-fiscal-transfer', domain: 'fiscal', meeting: 'gov', title: '省对市转移支付公式', risk: 68,
      body: '转移支付公式要改，财政困难市来省里要倾斜，财政厅说公式一动十几个市都要重算。' },
    { key: 'prov-strategy', domain: 'project', meeting: 'party', title: '全省产业布局与园区整合', risk: 70,
      body: '各地市园区同质招商，省级整合要定主导产业分工，两个市委书记公开表示不服。' },
    { key: 'prov-inspect', domain: 'discipline', meeting: 'party', title: '中央巡视整改问责', risk: 68,
      body: '中央巡视反馈整改到期，纪委提出问责名单，涉事厅长与地市正职托常委说明情况。' },
    { key: 'prov-stability', domain: 'stability', meeting: 'party', title: '全省信访形势与包案', risk: 66,
      body: '进京访量全省排名靠后，政法委主张省领导包案，涉事地市说政策口子省里不定没法化解。' },
    { key: 'prov-livelihood', domain: 'livelihood', meeting: 'gov', title: '全省民生实事与配套', risk: 46,
      body: '十件民生实事要定版，省级配套比例各地市不一样，困难市等着省里多担。' },
    { key: 'prov-debt', domain: 'fiscal', meeting: 'gov', title: '全省债务风险化解', risk: 80,
      body: '两个地市平台债务到期，财政厅说省级不能兜底，银行要求省政府明确态度。' },
    { key: 'prov-reform', domain: 'reform', meeting: 'party', title: '省级改革试点扩面', risk: 56,
      body: '改革试点在三个市数据好看，扩面到全省要动厅局审批权，两个厅长明确反对。' },
    { key: 'prov-safety', domain: 'emergency', meeting: 'gov', title: '全省安全生产督查', risk: 74,
      body: '矿山与化工隐患督查逾期，应急厅主张停产整顿，产煤市说税收与就业扛不住。' },
    { key: 'prov-publicity', domain: 'propaganda', meeting: 'party', title: '省级重大宣传与舆情', risk: 48,
      body: '全省重大活动宣传口径与群众感受对不上，宣传部要定调，厅局怕被追问细节。' },
    { key: 'prov-land-energy', domain: 'project', meeting: 'gov', title: '用地能耗指标省级切分', risk: 62,
      body: '中央下达用地能耗指标只够保重大项目，各地市书记轮流来省里争。' },
    { key: 'prov-talent', domain: 'personnel', meeting: 'gov', title: '省级人才政策评估', risk: 46,
      body: '人才政策花了大钱引进效果被审计质疑，兑现承诺与政策瘦身要上会定。' },
    { key: 'prov-cadre-exchange', domain: 'personnel', meeting: 'party', title: '省直与地市干部交流', risk: 52,
      body: '干部交流涉及厅局与地市三十几个岗位，厅长不愿放骨干，地市盼着换血。' },
    { key: 'prov-budget', domain: 'fiscal', meeting: 'gov', title: '省级预算调整', risk: 64,
      body: '半年预算执行过半，土地出让与税收双降，省级项目压减清单要上常务会。' },
    { key: 'prov-education', domain: 'livelihood', meeting: 'gov', title: '全省学位床位统筹', risk: 56,
      body: '省会学位床位挤爆、困难市闲置，省级统筹调剂方案各地市意见对立。' },
    { key: 'prov-assessment', domain: 'reform', meeting: 'party', title: '地市考核指标体系', risk: 58,
      body: '地市考核要瘦身，厅局都想保自己的指标进考核，市委书记们联名反映负担重。' },
    { key: 'prov-project-stop', domain: 'project', meeting: 'party', title: '省级重大项目排序', risk: 70,
      body: '省级重大项目盘子装不下，停缓调撤清单涉及三个地市，分管副省长说停了影响全省数据。' },
    { key: 'prov-audit', domain: 'discipline', meeting: 'gov', title: '审计整改省级责任', risk: 60,
      body: '审计整改清单到期，两个厅局与一个地市整改不到位，省政府办督办记录摆在桌上。' },
    { key: 'prov-private', domain: 'reform', meeting: 'party', title: '民营经济省级政策', risk: 50,
      body: '民营企业反映融资难与账款拖欠，统战部拟了省级扶持政策，财政厅说兑现要真金白银。' },
    { key: 'prov-emergency', domain: 'emergency', meeting: 'gov', title: '跨市流域防汛统筹', risk: 66,
      body: '流域汛情跨三个市，物资与泄洪调度要省级统筹，下游市说上游泄洪没打招呼。' }
  ];
  /* 中央议题：决策对象是全国规则、部委与省份排序、人事布局、
   * 改革授权与风险底线。party=政议局常委会（常委5人表决），
   * bureau=政议局全体会议（常委+委员15人表决），
   * gov=政务院常务会议（总理、副总理与公安部长表决）。 */
  var CENTRAL_MEETING_TOPICS = [
    { key: 'cen-cadre-layout', domain: 'personnel', meeting: 'party', title: '省部级干部布局方案', risk: 70,
      body: '组织部报来一批省部级调整：两个省委书记、三个部长要换，纪委对一人有函询，临江省书记去留牵动全局。' },
    { key: 'cen-reform-auth', domain: 'reform', meeting: 'party', title: '改革授权清单', risk: 66,
      body: '三个省申请突破现行规则试点，部委怕口子一开全国跟风，试点省说不授权就没法干。' },
    { key: 'cen-risk-bottom', domain: 'fiscal', meeting: 'party', title: '地方债务风险底线', risk: 82,
      body: '两个省债务到期兑付吃紧，财政部说中央不能兜底，省里说不救就要停发工资。底线划在哪，常委会定。' },
    { key: 'cen-inspect', domain: 'discipline', meeting: 'party', title: '中央巡视反馈与问责', risk: 72,
      body: '巡视反馈涉及两个部委、三个省，纪委提出问责名单，涉事部长托常委说明情况。' },
    { key: 'cen-assessment', domain: 'reform', meeting: 'party', title: '省级考核指标体系', risk: 60,
      body: '省级考核要瘦身，部委都想保自己的指标，省委书记们联名反映考核压得基层喘不过气。' },
    { key: 'cen-stability', domain: 'stability', meeting: 'party', title: '全国信访形势研判', risk: 68,
      body: '进京访量反弹，政法委主张压实属地责任，民政部说退役军人等群体诉求源头在政策口径。' },
    { key: 'cen-direction', domain: 'project', meeting: 'party', title: '国家重大战略排序', risk: 74,
      body: '区域协调、产业升级、粮食能源安全三项战略争同一批政策资源，排序不定部委各干各的。' },
    { key: 'cen-publicity', domain: 'propaganda', meeting: 'party', title: '重大政策宣传口径', risk: 56,
      body: '重大政策出台在即，宣传部拟的口径与群众感受对不上，业务部委怕被追问执行细节。' },
    { key: 'cen-bureau-cadre', domain: 'personnel', meeting: 'bureau', title: '中央委员人选酝酿', risk: 68,
      body: '中央委员空缺人选酝酿，组织部名单里部委与省份各占一半，委员们对排序意见对立。' },
    { key: 'cen-bureau-reform', domain: 'reform', meeting: 'bureau', title: '机构改革方案', risk: 76,
      body: '机构改革涉及六个部委职能划转，编制总量不增，部长们都说自己口子不能削。' },
    { key: 'cen-bureau-region', domain: 'project', meeting: 'bureau', title: '区域协调与省份排序', risk: 70,
      body: '转移支付与重大项目向中西部倾斜，沿海省委书记说贡献大却排后面，临江省在会上要说法。' },
    { key: 'cen-bureau-livelihood', domain: 'livelihood', meeting: 'bureau', title: '全国民生底线标准', risk: 58,
      body: '救助、养老、医保全国底线标准要统一，财政部算账说一步到位要多花三成，省份配套跟不上。' },
    { key: 'cen-bureau-safety', domain: 'emergency', meeting: 'bureau', title: '全国安全生产督查', risk: 74,
      body: '矿山化工隐患督查逾期，产煤省说停产影响能源保供，应急部主张全国一盘棋停产整顿。' },
    { key: 'cen-bureau-private', domain: 'reform', meeting: 'bureau', title: '民营经济全国政策', risk: 60,
      body: '民营企业反映融资难与账款拖欠，统战部拟了全国扶持政策，财政部说兑现要真金白银。' },
    { key: 'cen-bureau-data', domain: 'discipline', meeting: 'bureau', title: '统计数据真实性整治', risk: 66,
      body: '三个省经济数据被核查出水分，统计口径要全国统一复核，省委书记怕排名下滑。' },
    { key: 'cen-bureau-united', domain: 'stability', meeting: 'bureau', title: '民族宗教工作部署', risk: 62,
      body: '民族宗教领域风险排查要全国部署，统战部主张分类施策，有委员担心一刀切伤感情。' },
    { key: 'cen-gov-budget', domain: 'fiscal', meeting: 'gov', title: '中央预算与转移支付盘子', risk: 72,
      body: '中央预算盘子装不下：转移支付、重大工程、民生底线三笔账撞车，副总理们各保分管口。' },
    { key: 'cen-gov-macro', domain: 'fiscal', meeting: 'gov', title: '宏观调控工具排序', risk: 70,
      body: '经济下行压力加大，减税、发债、降息三样工具先用哪样，财政与金融口意见对立。' },
    { key: 'cen-gov-project', domain: 'project', meeting: 'gov', title: '国家重大工程排序', risk: 74,
      body: '跨省高铁、水利、能源基地争开工指标，部委与省份轮流来政务院争，盘子只够保两项。' },
    { key: 'cen-gov-debt', domain: 'fiscal', meeting: 'gov', title: '地方债务置换额度', risk: 80,
      body: '债务置换额度切分，各省都报最高需求，财政部说额度给了不等于风险没了，要挂钩整改。' },
    { key: 'cen-gov-livelihood', domain: 'livelihood', meeting: 'gov', title: '医保养老全国统筹', risk: 64,
      body: '医保基金结余省份与亏空省份吵翻，全国统筹调剂比例定多少，政务院常务会定。' },
    { key: 'cen-gov-food-energy', domain: 'emergency', meeting: 'gov', title: '粮食能源保供调度', risk: 76,
      body: '迎峰度夏用电与粮食收购撞期，产粮省要收购资金，工业省要保电指标，调度顺序要定。' },
    { key: 'cen-gov-market', domain: 'reform', meeting: 'gov', title: '全国统一市场规则', risk: 62,
      body: '地方保护与市场分割被点名，统一市场规则要砍各省土政策，商务口与省份意见对立。' },
    { key: 'cen-gov-audit', domain: 'discipline', meeting: 'gov', title: '审计整改全国责任清单', risk: 60,
      body: '审计整改清单涉及九个部委，两个部整改不到位，政务院秘书长督办记录摆在桌上。' }
  ];
  function meetingTopicsFor(kind) {
    return kind === 'town' ? TOWN_MEETING_TOPICS : kind === 'street' ? STREET_MEETING_TOPICS :
      kind === 'city' ? CITY_MEETING_TOPICS : kind === 'province' ? PROVINCE_MEETING_TOPICS :
      kind === 'central' ? CENTRAL_MEETING_TOPICS : MEETING_TOPICS;
  }
  MC.meetingTopicsFor = meetingTopicsFor;
  function meetingNameFor(profile, meeting) {
    var kind = teamKind(profile), b = bandInfo(kind);
    if (kind === 'town') return meeting === 'gov' ? '镇长办公会' : '镇委会会议';
    if (kind === 'street') return meeting === 'gov' ? '街道主任办公会' : '街道工委会议';
    if (kind === 'central') return meeting === 'gov' ? '政务院常务会议' :
      meeting === 'bureau' ? '政议局全体会议' : '政议局常委会会议';
    return meeting === 'gov' ? b.gov + '常务会议' : b.party + '常委会会议';
  }
  var TOWN_MEETING_TOPICS = [
    { key: 'town-village-cadres', domain: 'personnel', meeting: 'party', title: '村干部调整与换届人选', risk: 62,
      body: '三个村书记人选有争议，宗族能人放话不选他就带人上访，组织委员说程序不能让步。' },
    { key: 'town-land', domain: 'project', meeting: 'party', title: '征地拆迁补偿方案', risk: 74,
      body: '产业园扩园要征两个村的地，补偿标准县里定了上限，村民要求按邻镇标准，镇长担心签不下来。' },
    { key: 'town-fiscal', domain: 'fiscal', meeting: 'gov', title: '镇财政盘子与村级运转', risk: 66,
      body: '镇财政只够保工资和村级运转，集镇路灯、河道清淤、敬老院维修三件事只能先办一件。' },
    { key: 'town-petition', domain: 'stability', meeting: 'party', title: '信访积案包案化解', risk: 64,
      body: '两件信访积案串联，县里考核压到镇里，政法委员主张包案，纪委提醒补偿口子不能乱开。' },
    { key: 'town-safety', domain: 'emergency', meeting: 'gov', title: '安全生产与小作坊整治', risk: 72,
      body: '集镇小作坊消防隐患逾期未改，县应急局要停产，业主是村里就业大户，副镇长怕一停全镇闹。' },
    { key: 'town-industry', domain: 'project', meeting: 'gov', title: '特色产业与扶贫车间', risk: 55,
      body: '扶贫车间订单到期，企业要镇里续补贴才留，脱贫户工资不能断，财政说补贴没出处。' },
    { key: 'town-environment', domain: 'livelihood', meeting: 'gov', title: '人居环境整治排序', risk: 46,
      body: '县里人居环境考核下月到，改厕、污水、村道三项钱只够两项，各村书记都来争。' },
    { key: 'town-discipline', domain: 'discipline', meeting: 'party', title: '村级集体资产清查问责', risk: 60,
      body: '清查发现两个村集体资产低价出租，纪委提出问责名单，涉事村书记托人说明情况。' },
    { key: 'town-assessment', domain: 'reform', meeting: 'party', title: '县级考核指标分解', risk: 52,
      body: '县里二十项考核压到镇里，指标分解到村引发反弹，副书记说再压村干部要撂挑子。' },
    { key: 'town-water', domain: 'emergency', meeting: 'gov', title: '防汛与河道清淤安排', risk: 68,
      body: '汛期将至，两处堤段要清淤加固，县水利局只给一半钱，沿河村要求先保自家段。' },
    { key: 'town-village-funds', domain: 'fiscal', meeting: 'gov', title: '村级运转经费分配', risk: 58,
      body: '村级运转经费按人口还是按考核分，八个村书记意见对立，镇财政等着方案。' },
    { key: 'town-election', domain: 'personnel', meeting: 'party', title: '村级换届工作方案', risk: 64,
      body: '换届方案要定时间表与资格审查口径，宗族势力强的村被县委组织部点名。' },
    { key: 'town-road', domain: 'project', meeting: 'gov', title: '村道硬化项目排序', risk: 50,
      body: '村道指标只够三个村，排序方案上镇长办公会，落选村书记放话要上访。' },
    { key: 'town-clan', domain: 'stability', meeting: 'party', title: '宗族矛盾调解安排', risk: 62,
      body: '两姓宗族为祖坟地界冲突，派出所所长说再拖要械斗，镇委要定调解班子。' },
    { key: 'town-workshop', domain: 'livelihood', meeting: 'gov', title: '扶贫车间补贴续约', risk: 54,
      body: '扶贫车间补贴续约要上会，纪委提醒补贴与就业人数挂钩不能虚报。' },
    { key: 'town-armed', domain: 'reform', meeting: 'party', title: '征兵与民兵整组', risk: 44,
      body: '征兵任务压到镇里，武装部长说适龄青年外出多，村干部动员难度大。' },
    { key: 'town-market', domain: 'project', meeting: 'gov', title: '集镇市场改造', risk: 56,
      body: '集镇市场改造要商户分摊，商户联名反对，改造钱县里只给一半。' },
    { key: 'town-relief', domain: 'livelihood', meeting: 'party', title: '低保复核与动态调整', risk: 52,
      body: '低保复核要清退不符合的，村干部怕得罪人，纪委说关系保必须清。' },
    { key: 'town-fire', domain: 'emergency', meeting: 'gov', title: '森林防火与秸秆禁烧', risk: 66,
      body: '防火期巡查人手不够，秸秆禁烧村民抵触，县里考核一票否决压到镇里。' },
    { key: 'town-assets', domain: 'discipline', meeting: 'party', title: '集体资产清查结果运用', risk: 60,
      body: '清查结果出来，低价出租合同要不要追责，涉事村书记是换届热门人选。' }
  ];
  var STREET_MEETING_TOPICS = [
    { key: 'street-community-cadres', domain: 'personnel', meeting: 'party', title: '社区书记与网格员调整', risk: 56,
      body: '两个社区书记人选有争议，居民代表联名推荐老书记，工委副书记说换届程序不能变通。' },
    { key: 'street-old-community', domain: 'project', meeting: 'gov', title: '老旧小区改造方案', risk: 64,
      body: '老旧小区改造要加装电梯，低层住户反对出资，住建局钱已下达，街道没有执法权只能协调。' },
    { key: 'street-property', domain: 'stability', meeting: 'gov', title: '物业纠纷与业委会组建', risk: 60,
      body: '小区物业撤场在即，业委会组建卡在业主投票，居民堵街道办事处要求先接管。' },
    { key: 'street-relief', domain: 'livelihood', meeting: 'gov', title: '救助初审与困难群众名单', risk: 50,
      body: '救助初审名单公示后有人举报关系户，民政局等街道复核意见，社区书记怕得罪人。' },
    { key: 'street-safety', domain: 'emergency', meeting: 'gov', title: '安全生产与九小场所整治', risk: 70,
      body: '九小场所消防隐患逾期，街道无执法权，县应急局要联合整治，商铺业主集体来谈。' },
    { key: 'street-petition', domain: 'stability', meeting: 'party', title: '信访积案与网格化解', risk: 62,
      body: '三件信访积案在网格里串联，县信访局压街道包案，副书记说源头在县级部门。' },
    { key: 'street-business', domain: 'project', meeting: 'gov', title: '商圈秩序与占道经营', risk: 54,
      body: '商圈占道经营整治，城管执法要街道配合，商户说一整治就关门，居民投诉天天打。' },
    { key: 'street-units', domain: 'reform', meeting: 'party', title: '辖区单位共建与资源开放', risk: 44,
      body: '辖区单位停车场、活动室要不要向居民开放，单位怕担责任，社区等着街道协调。' },
    { key: 'street-discipline', domain: 'discipline', meeting: 'party', title: '社区监督与救助廉洁', risk: 58,
      body: '纪工委查到社区救助初审有人情分，提出问责，社区书记说人手不够才走捷径。' },
    { key: 'street-grid', domain: 'reform', meeting: 'party', title: '网格划分与考核分解', risk: 48,
      body: '县里网格考核指标分解到社区，网格员说一人对八百户干不完，副主任主张合并事项。' },
    { key: 'street-elevator', domain: 'project', meeting: 'gov', title: '加装电梯推进方案', risk: 58,
      body: '加装电梯表决通过率卡在七成，低层补偿方案要上主任办公会定。' },
    { key: 'street-parking', domain: 'stability', meeting: 'gov', title: '小区停车收费听证', risk: 56,
      body: '停车收费听证结果对立，业委会与物业各执一词，街道要定调。' },
    { key: 'street-relief-list', domain: 'livelihood', meeting: 'gov', title: '救助名单复核结果', risk: 54,
      body: '救助复核清退名单公示，举报关系户的居民等着街道答复。' },
    { key: 'street-units-open', domain: 'reform', meeting: 'party', title: '辖区单位资源开放清单', risk: 46,
      body: '辖区单位资源开放清单要签，单位怕担责任，工委要定协调口径。' },
    { key: 'street-fire', domain: 'emergency', meeting: 'gov', title: '老旧小区消防整治', risk: 68,
      body: '老旧小区消防通道堵死，街道无执法权，县消防大队要联合整治。' },
    { key: 'street-election', domain: 'personnel', meeting: 'party', title: '社区换届工作方案', risk: 60,
      body: '社区换届方案定时间表与资格口径，居民推举与工委意图不一致的社区被点名。' },
    { key: 'street-business-fee', domain: 'fiscal', meeting: 'gov', title: '商圈管理经费分担', risk: 52,
      body: '商圈保洁秩序经费，商户、物业、街道三方分担比例吵了一轮。' },
    { key: 'street-grid-staff', domain: 'livelihood', meeting: 'party', title: '网格员待遇与考核', risk: 50,
      body: '网格员工资拖欠与考核加码同时来，工委要定保人方案。' },
    { key: 'street-noise', domain: 'stability', meeting: 'gov', title: '广场舞噪音与夜市扰民', risk: 48,
      body: '广场舞与夜市扰民投诉串联，派出所说街道先协调，居民要求取缔。' },
    { key: 'street-supervise', domain: 'discipline', meeting: 'party', title: '社区账目公开督查', risk: 56,
      body: '纪工委督查发现两个社区账目公开走过场，问责尺度要上工委会。' }
  ];
  function fillText(text, core, profile, extra) {
    var b = bandInfo(teamKind(profile));
    var map = { place: b.place, party: b.party, gov: b.gov, sec: b.sec, head: b.head,
      deputySec: b.deputySec, exec: b.exec, vice: b.vice, upper: b.upper, upperGov: b.upperGov };
    Object.keys(extra || {}).forEach(function (k) { map[k] = extra[k]; });
    return String(text).replace(/\{(\w+)\}/g, function (_, k) { return map[k] || ''; });
  }
  function teamOptions(kind, ctx) {
    if (kind === 'meeting') return [
      { label: '会前逐个沟通，吸收意见后上会', strategy: 'robust',
        effects: { perf: 86, trust: 1, team: 1, rep: 1, risk: -2 } },
      { label: '不沟通，直接上会表决', strategy: 'aggressive',
        effects: { perf: 74, trust: 1, team: -3, rep: 0, risk: 3 } },
      { label: '先专题协调，缩小范围再上会', strategy: 'harmonious',
        effects: { perf: 80, trust: 1, team: 2, rep: 0, risk: -1 } },
      { label: '暂缓上会，材料补齐再议', strategy: 'delay',
        effects: { perf: 50, trust: -2, team: 0, rep: -2, risk: 4, riskEntry: ctx.object + '议题暂缓' } }
    ];
    return [
      { label: ctx.robust, strategy: 'robust', effects: { perf: 87, trust: 2, team: 1, rep: 3, risk: -2 },
        teamEffects: ctx.robustTeam || [] },
      { label: ctx.aggressive, strategy: 'aggressive', effects: { perf: 76, trust: 1, team: -3, rep: 1, risk: 3 },
        teamEffects: ctx.aggressiveTeam || [] },
      { label: ctx.harmonious, strategy: 'harmonious', effects: { perf: 79, trust: 0, team: 3, rep: 1, risk: 1 },
        teamEffects: ctx.harmoniousTeam || [] },
      { label: ctx.delay, strategy: 'delay', effects: { perf: 48, trust: -3, team: -1, rep: -3, risk: 6,
        riskEntry: ctx.object + '拖延' }, teamEffects: ctx.delayTeam || [] }
    ];
  }
  /* 会议票型呈现（审计残余7）：逐成员票向+理由，供回执/UI。 */
  MC.meetingVoteText = function (votes) {
    return (votes || []).map(function (v) {
      return (v.isPlayer ? '你' : v.title + v.name) +
        { support: '赞成', modify: '附条件赞成', defer: '主张缓议', reject: '反对' }[v.position] +
        (v.reason ? '（' + v.reason + '）' : '');
    }).join('；');
  };
  MC.resolveTeamMeeting = function (core, matter, option) {
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId);
    MC.applyEffects(core, matter, option);
    var topic = matter.meeting.topic;
    var vote = MC.teamVote(core, profile, topic, option.strategy);
    var outcome = vote.outcome;
    var month = Math.max(1, core.month || 1);
    matter.choice = { label: option.label, strategy: option.strategy || null, month: month };
    matter.meeting.result = outcome; matter.meeting.votes = vote.votes;
    matter.meeting.counts = vote.counts; matter.meeting.decidedMonth = month;
    matter.meeting.negotiation = option.strategy;
    core.team.meetings.push({ month: month, matterId: matter.id, title: topic.title,
      meeting: topic.meeting, outcome: outcome, counts: vote.counts, negotiation: option.strategy });
    var outcomeText = { adopted: '表决通过', modified: '附条件通过，范围收缩',
      deferred: '缓议，补齐条件后重议', rejected: '表决未通过' }[outcome];
    var voteText = MC.meetingVoteText(vote.votes);
    matter.history.push({ month: month, from: matter.status, to: matter.status,
      reason: matter.meeting.name + outcomeText + '：' + voteText });
    MC.applyLedger(core, { matterId: matter.id, source: 'team-meeting-vote',
      reason: matter.meeting.name + '审议' + topic.title + '：' + outcomeText +
        '（赞成' + vote.counts.support + '、附条件' + vote.counts.modify +
        '、缓议' + vote.counts.defer + '、反对' + vote.counts.reject + '）',
      effects: { adopted: { trust: 0.8, team: 0.6, rep: 0.3, risk: -0.3 },
        modified: { trust: 0.4, team: 0.8, rep: 0, risk: -0.4 },
        deferred: { trust: -0.7, team: -0.3, rep: -0.4, risk: 0.7 },
        rejected: { trust: -1.2, team: -0.8, rep: -0.6, risk: 0.8 } }[outcome],
      perf: { score: { adopted: 88, modified: 82, deferred: 58, rejected: 52 }[outcome],
        weight: 1.5, label: topic.title },
      riskEntry: outcome === 'rejected' ? topic.title + '上会未通过，议程受挫' :
        outcome === 'deferred' ? topic.title + '缓议' : null });
    vote.votes.forEach(function (v) {
      if (v.isPlayer) return;
      var delta = 0;
      if (v.conceded) delta += 3;
      if (outcome === 'adopted' || outcome === 'modified') {
        if (v.position === 'support') delta += 1;
        if (v.position === 'reject' && option.strategy === 'aggressive') delta -= 3;
        if (v.position === 'defer') delta -= 1;
      } else if (outcome === 'rejected') {
        if (v.position === 'support') delta -= 1;
        if (v.position === 'reject') delta += 1;
      } else if (option.strategy === 'delay' && v.position === 'support') delta -= 2;
      MC.adjustRelation(core, v.role, delta, topic.title + outcomeText, matter);
    });
    if (outcome === 'adopted' || outcome === 'modified') {
      matter.scopeFactor = outcome === 'modified' ? 0.6 : 1;
      MC.transition(core, matter, 'implementing', outcomeText + '，交承办单位实施');
      if (outcome === 'modified' || hash(topic.key + '|followup') < 0.45)
        MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'team-meeting-followup',
          dueMonth: month + 2, payload: { teamFollowup: { kind: 'implementation', title: topic.title, place: profile.place,
            outcome: outcome, domain: topic.domain, meeting: topic.meeting,
            proposerRole: topic.proposerRole, scopeFactor: matter.scopeFactor } } });
      else MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'team-meeting-close',
        dueMonth: month + 2, payload: { transitionMatterId: matter.id, to: 'monitoring' } });
    } else if (outcome === 'deferred') {
      MC.transition(core, matter, 'escalated', '缓议，补齐条件后重议');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'team-meeting-retry',
        dueMonth: month + 1, payload: { teamFollowup: { kind: 'retry', title: topic.title, place: profile.place,
          topicKey: topic.key, domain: topic.domain, meeting: topic.meeting, risk: topic.risk,
          quality: (topic.quality || 0) + 0.45, proposerRole: topic.proposerRole,
          retryOf: matter.id } } });
    } else {
      MC.transition(core, matter, 'closed', '表决未通过，议题关闭并留痕');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'team-meeting-fallout',
        dueMonth: month + 1, payload: { teamFollowup: { kind: 'fallout', title: topic.title, place: profile.place,
          domain: topic.domain, meeting: topic.meeting, proposerRole: topic.proposerRole } } });
    }
    var lp = core.projects.filter(function (x) { return x.leadership && x.status === 'active'; })[
      topic.domain === 'livelihood' ? 1 : topic.domain === 'project' || topic.domain === 'fiscal' ? 0 : 2];
    if (lp) {
      var boost = outcome === 'adopted' ? 6 : outcome === 'modified' ? 3 :
        outcome === 'rejected' ? -5 : -2;
      lp.momentum = clamp((lp.momentum || 50) + boost, 0, 100);
      lp.political = clamp(lp.political + boost * 0.7, 0, 100);
      if (outcome === 'adopted') lp.progress = clamp(lp.progress + 1.2, 0, 100);
    }
    core.resultLog = core.resultLog || [];
    core.resultLog.push({ month: month, matterId: matter.id, seedId: matter.seedId,
      title: topic.title, outcome: 'meeting-' + outcome, label: matter.meeting.name + outcomeText,
      detail: voteText });
    return { ok: true, matter: matter, option: option, vote: vote, outcome: outcome };
  };
  MC.createTeamFollowup = function (core, spec) {
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId);
    if (!profile || !MC.isLeadershipProfile(profile)) return null;
    /* 离任交接：旧属地会议决定督办不跟人平调到新属地 */
    if (spec.place && profile.place && spec.place !== profile.place) return null;
    var team = MC.ensureTeam(core, profile), b = bandInfo(profile.band || 'county');
    var proposer = teamMember(core, spec.proposerRole) || team.members[0];
    var month = Math.max(1, core.month || 1);
    if (spec.kind === 'retry') {
      var origin = spec.retryOf && MC.findMatter(core, spec.retryOf);
      if (origin && origin.status === 'escalated') MC.transition(core, origin, 'closed', '缓议议题补齐条件，重新上会');
      return MC.createTeamMeetingMatter(core, profile, {
        key: spec.topicKey + '-retry-' + month, domain: spec.domain, meeting: spec.meeting,
        title: spec.title + '（重议）', risk: spec.risk, quality: spec.quality,
        proposerRole: spec.proposerRole,
        body: '上次缓议后承办单位补了资金来源和责任清单，' + memberLabel(proposer) +
          '仍担心落地打折。这次再不过，' + b.upper + '督查就要点名。' });
    }
    var isFallout = spec.kind === 'fallout';
    var matter = MC.createMatter(core, {
      seedId: 'team-followup-' + spec.kind + '-' + month + '-' + Math.floor(hash(spec.title + month) * 997),
      title: isFallout ? '议题未过后的收拾：' + spec.title : '会议决定督办：' + spec.title,
      body: isFallout ?
        spec.title + '上会未过，' + memberLabel(proposer) + '情绪不小，承办单位等着新口径。' +
          '不收拾，下次议题更难过。' :
        spec.title + (spec.outcome === 'modified' ? '附条件通过' : '表决通过') +
          '两个月，承办单位报完成，' + memberLabel(proposer) + '说关键节点还差一截。',
      source: 'team-followup', kind: 'matter', weight: 2, urgency: isFallout ? 84 : 76, impact: 68,
      seatProfileId: profile.id, seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'team-followup', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'team-member', name: memberLabel(proposer) }],
      context: { object: spec.title, opponent: memberLabel(proposer), resource: '会议决定',
        sticking: isFallout ? '议题未过的后续口径' : '会议决定落实打折', deadlineText: '本月内',
        decisionObject: '后续怎么办' },
      team: { kind: spec.kind, memberRole: spec.proposerRole },
      options: teamOptions('member', { object: spec.title,
        robust: isFallout ? '亲自与' + proposer.title + '谈，改方案后重新上会' :
          MC.playerTeamRole(profile) === 'chairman' ? '主席督办：逐项核政议局决定，差一项约谈部长省委书记' :
          MC.playerTeamRole(profile) === 'premier' ? '总理督办：全国盘子与进度逐项对表，差一项停拨一项' :
          MC.playerTeamRole(profile) === 'secretary' ? '书记督办：逐项核常委会决定，差一项约谈一项' :
          MC.playerTeamRole(profile) === 'head' ?
            (bandInfo(teamKind(profile)).head + '督办：钱与进度逐项对表，差一项停拨一项') :
          '逐项核会议决定，差一项通报一项',
        aggressive: isFallout ? '通报承办单位准备不力，议题强行再上' : '约谈承办单位负责人，逾期问责',
        harmonious: isFallout ? '先缩小议题范围，保住无争议部分' : '接受已办部分，剩余限期补齐',
        delay: isFallout ? '议题先放一放，等风向变了再说' : '等承办单位自查报告到了再核',
        robustTeam: [{ role: spec.proposerRole, delta: 3 }],
        aggressiveTeam: [{ role: spec.proposerRole, delta: -3 }],
        harmoniousTeam: [{ role: spec.proposerRole, delta: 2 }],
        delayTeam: [{ role: spec.proposerRole, delta: -2 }] })
    });
    MC.transition(core, matter, 'active', '会议后果到期进入收件箱');
    recordRepetition(core, matter);
    return matter;
  };
  function meetingOptionsFor(profile, topicDef, proposer, month) {
    /* 会议选项分化（残留清理）：原四句按座位写死，60月最高频
     * 80+次。按议题领域决策对象（钱/人/问责/时限）+提出人+
     * 月份轮换整句尾巴，策略语义与效果不变，最高频大幅下降。 */
    var domainNoun = { fiscal: '钱从哪来', personnel: '人选名单',
      stability: '稳定风险', livelihood: '群众得失', project: '工期与资金',
      discipline: '问责尺度', emergency: '处置时限', reform: '规则边界',
      propaganda: '口径与舆情' }[topicDef.domain] || '责任清单';
    var proposerShort = proposer && proposer.title ? proposer.title : '提出人';
    function meetTail(strategy) {
      var tails = {
        robust: ['，' + domainNoun + '先对表再上会',
          '，请' + proposerShort + '把' + domainNoun + '讲清',
          '，' + domainNoun + '的争议先摆桌面'],
        aggressive: ['，' + domainNoun + '会上定死不留尾巴',
          '，' + domainNoun + '不服从的留痕算账',
          '，' + domainNoun + '责任当场认领'],
        harmonious: ['，' + domainNoun + '先保无争议部分',
          '，' + domainNoun + '分两步走',
          '，' + domainNoun + '争议项单列再议'],
        delay: ['，' + domainNoun + '补齐再议',
          '，等' + domainNoun + '底数摸清再上会',
          '，' + domainNoun + '下月专题议'] }[strategy];
      return tails[Math.floor(hash(topicDef.key + '|' + (month || 0) +
        '|' + strategy) * tails.length)];
    }
    function meetOpts(labels, delayRisk) {
      var strategies = ['robust', 'aggressive', 'harmonious', 'delay'];
      var effects = [{ perf: 86, trust: 1, team: 1, rep: 1, risk: -2 },
        { perf: 74, trust: 1, team: -3, rep: 0, risk: 3 },
        { perf: 80, trust: 1, team: 2, rep: 0, risk: -1 },
        delayRisk || { perf: 50, trust: -2, team: 0, rep: -2, risk: 4,
          riskEntry: topicDef.title + '议题暂缓' }];
      return labels.map(function (label, i) {
        return { label: label + meetTail(strategies[i]),
          strategy: strategies[i], effects: effects[i] };
      });
    }
    var role = MC.playerTeamRole(profile), kind = teamKind(profile);
    var P = memberLabel(proposer), T = topicDef.title;
    var sets = {
      secretary: ['先与' + (kind === 'street' ? '主任' : kind === 'town' ? '镇长' : '县长') + '通气，再逐个找常委谈，定调后上会',
        '书记定调，' + T + '直接表决，不服从的会后谈', '先开书记专题会缩小范围，再上常委会',
        '议题撤下，' + P + '补齐材料再报书记审'],
      head: ['先让财政把账算清，再找分管副职逐个对表后上常务会',
        '县长拍板，' + T + '直接上常务会表决', '先专题协调分钱顺序，缩小范围再上会',
        '暂缓上会，等财政收入入库再议'],
      townSecretary: ['先与镇长通气，再逐个找委员谈，村里风向摸清后上镇委会议',
        '书记定调，' + T + '直接表决，村干部不服从的换届算账', '先开书记办公会缩小范围，再上镇委会议',
        '议题撤下，' + P + '先去村里摸底再报'],
      townHead: ['先把镇财政账算清，再找副镇长与村书记对表后上镇长办公会',
        '镇长拍板，' + T + '直接上镇长办公会表决', '先与村里协商分担，缩小范围再上会',
        '暂缓上会，等县里拨款到账再议'],
      streetSecretary: ['先与主任通气，再逐个找工委委员谈，社区风向摸清后上工委会',
        '书记定调，' + T + '直接表决，社区不服从的换届算账', '先开书记专题会缩小范围，再上工委会',
        '议题撤下，' + P + '先去社区摸底再报'],
      streetHead: ['先把经费账算清，再找副主任与社区书记对表后上主任办公会',
        '主任拍板，' + T + '直接上主任办公会表决', '先与居民代表协商，缩小范围再上会',
        '暂缓上会，等县局口径明确再议'],
      citySecretary: ['先与市长通气，再逐个找常委谈，区县风向摸清后上常委会',
        '书记定调，' + T + '直接表决，区县不服从的考核算账', '先开书记专题会缩小范围，再上常委会',
        '议题撤下，' + P + '补齐区县意见再报书记审'],
      cityHead: ['先让市财政把账算清，再找分管副市长逐个对表后上常务会',
        '市长拍板，' + T + '直接上常务会表决', '先专题协调区县分钱顺序，缩小范围再上会',
        '暂缓上会，等省级转移支付到账再议'],
      provSecretary: ['先与省长通气，再逐个找常委谈，地市风向摸清后上常委会',
        '书记定调，' + T + '直接表决，地市不服从的考核算账', '先开书记专题会缩小范围，再上常委会',
        '议题撤下，' + P + '补齐地市意见再报书记审'],
      provHead: ['先让省财政厅把账算清，再找分管副省长逐个对表后上常务会',
        '省长拍板，' + T + '直接上常务会表决', '先专题协调地市分配公式，缩小范围再上会',
        '暂缓上会，等中央转移支付到账再议'],
      chairman: ['先与总理通气，再逐个找常委谈，省份风向摸清后上会定调',
        '主席定调，' + T + '直接表决，部委省份不服从的考核算账', '先开主席专题会缩小范围，再上政议局会议',
        '议题撤下，' + P + '补齐部委省份意见再报主席审'],
      premier: ['先让财政部把全国账算清，再找副总理逐个对表后上常务会',
        '总理拍板，' + T + '直接上政务院常务会表决', '先专题协调部委省份分配公式，缩小范围再上会',
        '暂缓上会，等税收入库与数据核清再议']
    };
    var key = kind === 'central' ? (role === 'premier' ? 'premier' : 'chairman') :
      kind === 'town' ? (role === 'secretary' ? 'townSecretary' : 'townHead') :
      kind === 'street' ? (role === 'secretary' ? 'streetSecretary' : 'streetHead') :
      kind === 'city' ? (role === 'secretary' || role === 'deputySec' ? 'citySecretary' : 'cityHead') :
      kind === 'province' ? (role === 'secretary' || role === 'deputySec' ? 'provSecretary' : 'provHead') :
      role === 'secretary' || role === 'deputySec' ? 'secretary' : 'head';
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    if (gaopei) {
      var chairTitle = gaopei.meetingParty ? gaopei.upperSec : gaopei.upperHead;
      var GL = topicDef.proposerRole === gaopei.role ? [
        '亲自汇报' + gaopei.place + '方案，汇报后回避表决并留痕',
        '汇报并参加表决，力主通过，责任我担',
        '先请分管领导汇报，自己只补充辖区情况',
        '议题撤下，改由分管领导下月汇报'] : [
        '会前向' + chairTitle + '汇报' + gaopei.place + '立场，再与相关常委通气',
        '会上坚持意见，不接受临时改口径',
        '先专题协调争议点，缩小范围再表决',
        '主张缓议，补齐资金与责任清单再上会'];
      return meetOpts(GL, { perf: 58, trust: -1, team: 0, rep: -1, risk: 1 });
    }
    var dual = MC.dualIdentityFor ? MC.dualIdentityFor(profile) : null;
    if (dual) {
      var chair = topicDef.meeting === 'gov' ?
        (kind === 'central' ? '总理' : kind === 'town' ? '镇长' : kind === 'street' ? '主任' :
         kind === 'city' ? '市长' : kind === 'province' ? '省长' : '县长') :
        (kind === 'central' ? '主席' : kind === 'town' ? '镇委书记' : kind === 'street' ? '工委书记' :
         kind === 'city' ? '市委书记' : kind === 'province' ? '省委书记' : '县委书记');
      var L2 = dual.attendee ? [
        '列席前把材料与风险点送' + chair + '，会上只补程序口径',
        '会上直接提醒议题材料缺口，不等表决后补',
        '先协调提出人缩小议题，再列席记录决定',
        '材料不齐，建议撤下议题下月再报'] : [
        '会前向' + chair + '汇报分管意见，再找相关成员通气',
        '会上坚持分管方案，不接受临时改口径',
        '先专题协调争议点，缩小范围再表决',
        '主张缓议，补齐资金与责任清单再上会'];
      return meetOpts(L2);
    }
    return meetOpts(sets[key]);
  }
  MC.createTeamMeetingMatter = function (core, profile, topicDef) {
    var team = MC.ensureTeam(core, profile), b = bandInfo(profile.band || 'county');
    var month = Math.max(1, core.month || 1);
    var meetingName = meetingNameFor(profile, topicDef.meeting);
    var proposer = teamMember(core, topicDef.proposerRole);
    var topic = { key: topicDef.key + '-' + month, title: topicDef.title, domain: topicDef.domain,
      meeting: topicDef.meeting, risk: topicDef.risk || 55,
      quality: topicDef.quality == null ? hash(topicDef.key + '|' + month) * 3.2 - 2.3 -
        (teamKind(profile) === 'central' ? 0.35 : 0) : topicDef.quality,
      proposerRole: topicDef.proposerRole };
    var matter = MC.createMatter(core, {
      seedId: 'team-meeting-' + topicDef.key + '-' + month,
      title: meetingName + '：' + topicDef.title,
      body: fillText(topicDef.body, core, profile) + '提出人是' + memberLabel(proposer) +
        '，会前不沟通，票数没把握。',
      source: topicDef.identityClass === 'cross' ? 'team-cross-meeting' : 'team-meeting',
      identityClass: topicDef.identityClass || 'team',
      dualRole: MC.playerTeamRole(profile), portfolioLine: topicDef.portfolioLine || null,
      kind: 'matter', weight: 3, urgency: 90, impact: 82,
      seatProfileId: profile.id, seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: topicDef.identityClass === 'cross' ? 'team-cross' : 'team-meeting', attentionCost: 2,
      resources: { attention: 2 }, deadlineMonth: month + 1,
      actors: [{ role: 'team-member', name: memberLabel(proposer) }],
      context: { object: topicDef.title, opponent: memberLabel(proposer), resource: '会议议程',
        sticking: '班子意见未统一', deadlineText: '本月内', decisionObject: '议题怎么过会' },
      team: { kind: 'meeting', memberRole: topicDef.proposerRole },
      meeting: { name: meetingName, topic: topic, result: null, votes: null },
      options: meetingOptionsFor(profile, topicDef, proposer, month)
    });
    recordRepetition(core, matter);
    return matter;
  };
  /* 重大事项授权走班子投票：参与者是具名班子成员，不是通用角色。 */
  MC.teamAuthorization = function (core, matter, option) {
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId);
    if (!profile || !MC.isLeadershipProfile(profile)) return null;
    var team = MC.ensureTeam(core, profile), b = bandInfo(profile.band || 'county');
    var role = MC.playerTeamRole(profile);
    var meeting = (['head','exec','viceSocial','premier','vp1','vp2','vp3','vp4','police','govSecGen'].indexOf(role) >= 0) ? 'gov' :
      teamKind(profile) === 'central' && role !== 'chairman' ? 'bureau' : 'party';
    var domain = /干部|人事|任免|编制/.test(matter.title) ? 'personnel' :
      /资金|财政|债务|预算/.test(matter.title) ? 'fiscal' :
      /信访|稳定|安全|隐患/.test(matter.title) ? 'stability' :
      /民生|救助|养老|学位|床位/.test(matter.title) ? 'livelihood' : 'project';
    var topic = { key: 'auth-' + matter.id, title: matter.title, domain: domain, meeting: meeting,
      risk: matter.impact || 60, quality: option && option.strategy === 'aggressive' ? -0.4 : 0.15,
      proposerRole: role };
    var vote = MC.teamVote(core, profile, topic, option && option.strategy);
    return { id: 'authorization:' + matter.id, status: 'pending', route: meeting,
      meetingName: meetingNameFor(profile, meeting),
      access: null, teamMeeting: true, topic: topic,
      participants: vote.votes.map(function (v) {
        return { key: v.role, title: v.title + v.name, concern: v.portfolio,
          position: v.position, reason: v.reason, role: v.role, score: v.score };
      }),
      positions: vote.votes.map(function (v) {
        return { title: v.title + v.name, position: v.position, reason: v.reason };
      }),
      result: null, scopeFactor: 1, createdMonth: Math.max(1, core.month || 1), decidedMonth: null,
      proposal: option ? { label: option.label, strategy: option.strategy || null } : clone(matter.choice) };
  };
  MC.evaluateTeamAuthorization = function (core, matter, negotiation) {
    var auth = matter.authorization;
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId);
    if (negotiation && negotiation !== (auth.proposal && auth.proposal.strategy)) {
      var vote = MC.teamVote(core, profile, auth.topic, negotiation);
      auth.participants = vote.votes.map(function (v) {
        return { key: v.role, title: v.title + v.name, concern: v.portfolio,
          position: v.position, reason: v.reason, role: v.role, score: v.score };
      });
      auth.positions = auth.participants.map(function (x) {
        return { title: x.title, position: x.position, reason: x.reason }; });
      return vote.outcome;
    }
    var counts = { support: 0, modify: 0, defer: 0, reject: 0 };
    auth.participants.forEach(function (x) { counts[x.position] += 1; });
    if (counts.support > auth.participants.length / 2) return 'adopted';
    if (counts.reject > counts.support) return 'rejected';
    if (counts.support + counts.modify > auth.participants.length / 2) return 'modified';
    return 'deferred';
  };
  MC.afterTeamAuthorization = function (core, matter, result) {
    (matter.authorization.participants || []).forEach(function (x) {
      if (!x.role) return;
      var delta = (result === 'adopted' || result === 'modified') ?
        (x.position === 'support' ? 1 : x.position === 'reject' ? -2 : 0) :
        result === 'rejected' ? (x.position === 'support' ? -1 : x.position === 'reject' ? 1 : 0) : 0;
      MC.adjustRelation(core, x.role, delta, matter.title + '会议授权' + result, matter);
    });
    if (core.team) core.team.meetings.push({ month: Math.max(1, core.month || 1),
      matterId: matter.id, title: matter.title, meeting: matter.authorization.route,
      outcome: result, authorization: true });
  };
  MC.ensureLeadershipProjects = function (core, profile) {
    var band = teamKind(profile), b = bandInfo(band), role = MC.playerTeamRole(profile);
    var share = { secretary: 0.45, head: 0.55, deputySec: 0.5, exec: 0.45, viceSocial: 0.42, vice: 0.42, viceAgri: 0.42, viceUrban: 0.42, viceStanding: 0.44, policeVice: 0.42, gaopeiStanding: 0.32, gaopeiVice: 0.16, chairman: 0.65, premier: 0.55, linjiang: 0.38 }[role] || (band === 'central' ? 0.42 : 0.38);
    /* 双重身份两本账并行时班子份额打折，避免条线+班子双满额
     * 反超主官；高配份额已单独定低，不再叠加折扣。 */
    if (MC.dualIdentityFor && MC.dualIdentityFor(profile) &&
        ['gaopeiStanding', 'gaopeiVice', 'linjiang'].indexOf(role) < 0)
      share = Math.round(share * 0.55 * 100) / 100;
    var placeName = MC.placeProfileFor(profile).place;
    var defs = band === 'town' ? [
      { id: 'leadership-town-industry', name: placeName + '特色产业与扶贫车间', impact: 24,
        owner: '镇政府、村集体与入驻企业', beneficiaries: '脱贫户、村集体与就业村民' },
      { id: 'leadership-town-environment', name: placeName + '人居环境整治', impact: 21,
        owner: '镇政府与各村', beneficiaries: '改厕污水与村道沿线村民' },
      { id: 'leadership-town-township', name: placeName + '集镇建设与征地安置', impact: 20,
        owner: '镇政府与县住建自然资源部门', beneficiaries: '集镇居民与被征地村民' }
    ] : band === 'street' ? [
      { id: 'leadership-street-renewal', name: placeName + '老旧小区改造', impact: 22,
        owner: '街道办事处、社区与县住建局', beneficiaries: '老旧小区居民' },
      { id: 'leadership-street-governance', name: placeName + '社区治理与网格提质', impact: 20,
        owner: '街道工委、社区与网格员', beneficiaries: '社区居民与困难群众' },
      { id: 'leadership-street-business', name: placeName + '商圈秩序整治', impact: 18,
        owner: '街道办事处、城管与商户', beneficiaries: '商圈商户与周边居民' }
    ] : band === 'city' ? [
      { id: 'leadership-city-industry', name: placeName + '产业园区整合与主导产业培育', impact: 34,
        owner: '市发改、工信与各区县园区', beneficiaries: '园区企业与就业群众' },
      { id: 'leadership-city-livelihood', name: placeName + '学位床位与老旧小区补短板', impact: 30,
        owner: '市教育、卫健、民政与住建局', beneficiaries: '学位床位与老旧小区居民' },
      { id: 'leadership-city-governance', name: placeName + '信访积案与债务风险化解', impact: 26,
        owner: '市政法委、财政局与属地区县', beneficiaries: '信访积案当事人与困难区县' }
    ] : band === 'province' ? [
      { id: 'leadership-province-strategy', name: placeName + '产业布局与区域协调战略', impact: 38,
        owner: '省发改、工信与各地市', beneficiaries: '全省企业与就业群众' },
      { id: 'leadership-province-reform', name: placeName + '改革试点扩面与营商环境', impact: 34,
        owner: '省委改革办、省直厅局与试点地市', beneficiaries: '市场主体与办事群众' },
      { id: 'leadership-province-governance', name: placeName + '债务与安全风险化解', impact: 30,
        owner: '省财政厅、应急厅与各地市', beneficiaries: '困难地市与风险领域群众' }
    ] : band === 'central' ? [
      { id: 'leadership-central-strategy', name: '国家重大战略与区域协调', impact: 44,
        owner: '中央有关部门、政务院部委与各省', beneficiaries: '全国企业、就业群众与困难地区' },
      { id: 'leadership-central-reform', name: '改革授权与全国制度供给', impact: 40,
        owner: '中央改革协调机构、试点省份与部委', beneficiaries: '市场主体与办事群众' },
      { id: 'leadership-central-risk', name: '地方债务与全国风险底线化解', impact: 36,
        owner: '财政金融部门、纪检监察与各省', beneficiaries: '困难省份与风险领域群众' }
    ] : [
      { id: 'leadership-' + band + '-industry', name: placeName + '产业提质与园区升级', impact: 30,
        owner: '发改、工信与园区管委会', beneficiaries: '园区企业与就业群众' },
      { id: 'leadership-' + band + '-livelihood', name: placeName + '民生补短板工程', impact: 26,
        owner: '教育、卫生、民政与住建部门', beneficiaries: '学位床位与老旧小区居民' },
      { id: 'leadership-' + band + '-governance', name: placeName + '基层治理与风险化解', impact: 22,
        owner: '政法、应急与属地乡镇街道', beneficiaries: '基层群众与信访积案当事人' }
    ];
    /* 长项目名带属地/领域变体（生成器+生涯账）：同属地同项目名
     * 固定，换属地新名且不与生涯已用项目名重复。 */
    defs.forEach(function (def) {
      if (!ST.svc.entity) return;
      var field = def.name.indexOf(placeName) === 0
        ? def.name.slice(placeName.length) : def.name;
      def.name = ST.svc.entity.claimProject(core,
        'leadership|' + band + '|' + placeName + '|' + def.id,
        { place: band === 'central' ? '' : placeName, field: field, suffix: '' });
    });
    var leadershipTotal = defs.reduce(function (a, d) { return a + d.impact; }, 0) || 1;
    var leadershipScale = (MC.ACHIEVEMENT_SCALE.leadershipImpactTotal[band] || 100) / leadershipTotal;
    return defs.map(function (def, i) {
      var generations = (core.projects || []).filter(function (x) {
        return x.id === def.id || x.id.indexOf(def.id + '-g') === 0;
      });
      var p = generations[generations.length - 1] || project(core, def.id);
      /* 平调换属地且旧属地项目已运营：新属地要有自己的项目盘子，
       * 不能只把旧项目改名后继续吃运营衰减，否则正式交流到地方
       * 任主官后政绩供给枯竭。只在换属地时接新一轮，同属地不刷。 */
      var placeChanged = p && band !== 'central' &&
        ((p.placeName && p.placeName !== placeName) ||
         (!p.placeName && p.name && p.name.indexOf(placeName) !== 0));
      if (p && placeChanged && p.status !== 'active') p = null;
      if (!p) {
        var projectId = generations.length ? def.id + '-g' + (generations.length + 1) : def.id;
        p = MC.newProject(projectId, def.name,
          Math.round(def.impact * leadershipScale * (generations.length ? 0.65 : 1) * 10) / 10, profile.line, band);
        Object.assign(p, { progress: 20 - i * 4, quality: 58 - i, legitimacy: 60 - i,
          support: 56 - i, risk: 15 + i, momentum: 60 - i * 3 });
        p.verifiedProgress = p.progress;
        p.leadership = true; p.placeName = placeName;
        p.ownerName = def.owner; p.beneficiaries = def.beneficiaries;
        p.responsibility = share; p.responsibilityShare = band === 'central' ? { chairman: 0.65, premier: 0.55 } : { secretary: 0.45, head: 0.55 };
        p.nodeActions = ['按节点推进并公开质量口径', '收缩范围先保核心部分',
          '加码抢进度并接受反弹', '暂停等待条件成熟'];
        p.evaluation = '项目建成运营核验、债务与群众支持';
        p.redlines = ['举债承诺越界', '虚报进度', '重大风险瞒报'];
        p.verifiedMilestones = []; p.handover = null;
        p.postValueFactor = MC.postValueFactor(profile);
        p.postValueSignal = MC.postValueSignal(profile);
        core.projects.push(p);
      } else {
        p.leadership = true;
        if (!p.placeName) p.placeName = placeName;
        /* 在建项目随任职属地显示；已运营项目换属地时已在上方接新盘子。 */
        if (p.status === 'active' && p.name !== def.name && band !== 'central') p.name = def.name;
        if (p.handoverRole !== role) {
          /* 离任交接接口：责任份额随座位切换并留痕，政绩按当期份额核验。 */
          p.handover = { fromRole: p.handoverRole || null, toRole: role,
            month: Math.max(1, core.month || 1), shareBefore: p.responsibility, shareAfter: share };
          p.handoverRole = role; p.responsibility = share;
        }
      }
      return p;
    });
  };
  var TEAM_MATTER_POOLS = {
    secretary: [
      { kind: 'personnel', title: '乡镇书记空缺人选', object: '乡镇书记人选',
        body: '{org}报来两个乡镇书记人选，{head}力推懂项目的一个，{superv}提醒另一人有函询未了。',
        robust: '先核函询结果，再上会定人选', aggressive: '不顾函询，直接定项目型人选',
        harmonious: '先派主持工作，考察后再任命', delay: '岗位先空着，等风声过了再定',
        member: 'org', ally: 'head' },
      { kind: 'agenda', title: '常委会议题排期之争', object: '议题排期',
        body: '{office}排了六个议题，{exec}要先议财政，{deputySec}说舆情议题等不起，会开不完。',
        robust: '按风险排序，财政与舆情先议', aggressive: '砍掉三个议题，通报准备不力',
        harmonious: '分两次开会，急事先议', delay: '会议改期，议题再攒一攒',
        member: 'office', ally: 'exec' },
      { kind: 'upward', title: '向{upper}汇报口径', object: '汇报口径',
        body: '{upper}主要领导下月听汇报，{head}想多报项目，{superv}说整改数据不能美化。',
        robust: '项目与整改都报实数，带问题清单', aggressive: '突出亮点，问题一笔带过',
        harmonious: '先报成绩，再报整改计划', delay: '推迟汇报，等数据再好看些',
        member: 'superv', ally: 'head' },
      { kind: 'member', title: '{head}来争项目拍板权', object: '项目拍板权',
        body: '{head}说园区项目政府能定，不必事事上常委会；{deputySec}担心书记被架空。',
        robust: '划清清单：重大举债上会，日常政府定', aggressive: '收回拍板权，项目一律上会',
        harmonious: '这次政府先定，下次补程序', delay: '先不表态，看他怎么办',
        member: 'head', ally: 'deputySec' },
      { kind: 'escalation', title: '部门请示卡在书记这里', object: '部门请示',
        body: '两个部门为牵头责任吵到{party}，{exec}协调不动，项目节点只剩十天。',
        robust: '当面定牵头与逾期责任，写入纪要', aggressive: '通报两个部门，换牵头单位',
        harmonious: '两家各担一段，先动起来', delay: '让他们再协调一轮',
        member: 'exec', ally: 'office' },
      { kind: 'supervision', title: '巡视整改督查回报', object: '巡视整改',
        body: '{office}督查回报：整改完成七成，两个部门报假完成，{superv}主张问责。',
        robust: '假完成通报问责，其余限期清零', aggressive: '扩大问责面，部门主官一并处理',
        harmonious: '先约谈提醒，再给一个月', delay: '等{upper}督查组来了再说',
        member: 'superv', ally: 'office' },
      { kind: 'cadre-veto', title: '干部任免一票之争', object: '任免决定',
        body: '{org}的任免方案里，一个局长人选{head}坚决反对，{superv}说此人刚被函询。书记定人，定错了全县看。',
        robust: '暂缓该人选，其余先过，函询清了再议', aggressive: '书记拍板就用他，责任我担',
        harmonious: '换个岗位先过渡，观察半年', delay: '整批任免先压着',
        member: 'org', ally: 'superv' },
      { kind: 'direction', title: '县域发展方向定调', object: '发展方向',
        body: '园区扩区与生态红线撞车，{head}要指标，{united}说民营企业等着信号。方向只能书记定。',
        robust: '定调：红线不碰，园区向存量要空间', aggressive: '先扩区后补手续，指标抢下来',
        harmonious: '分两期，首期避开红线', delay: '方向先不定，看市里风向',
        member: 'head', ally: 'united' },
      { kind: 'accountability', title: '重大事故书记担责口径', object: '担责口径',
        body: '安全生产事故死了人，{superv}问责名单报到书记这里，{head}说分管副县长刚上任。',
        robust: '按责任链问责，书记向市委检讨', aggressive: '只处理企业与局长，班子不动',
        harmonious: '先处理直接责任，班子责任待调查', delay: '等事故调查报告出来再定',
        member: 'superv', ally: 'deputySec' },
      { kind: 'agenda-power', title: '谁的议题能上常委会', object: '上会资格',
        body: '{govOffice}转来政府三个议题要上常委会，{office}说议程已满，{exec}说财政议题等不起。',
        robust: '书记审议题：涉钱涉人上会，余事政府定', aggressive: '政府议题一律先过书记再上会',
        harmonious: '加开一次常委会，议题全过', delay: '议题排到下月',
        member: 'office', ally: 'govOffice' },
      { kind: 'inspection', title: '巡察组进驻前夜', object: '巡察配合',
        body: '市委巡察组明早进驻，{office}排了谈话名单，{org}担心干部档案有缺口。',
        robust: '档案缺口连夜补说明，谈话不设防', aggressive: '统一口径，问题先内部消化',
        harmonious: '主动交问题清单，边巡边改', delay: '等巡察组提了再应对',
        member: 'office', ally: 'org' },
      { kind: 'unity', title: '班子不团结传到市里', object: '班子团结',
        body: '市委组织部提醒：县里班子不团结的反映不少，{deputySec}说根子在议题程序。',
        robust: '开民主生活会，程序问题摆上桌面', aggressive: '查是谁往市里反映的',
        harmonious: '书记县长先谈心，再开会', delay: '清者自清，不回应',
        member: 'deputySec', ally: 'org' }
    ],
    head: [
      { kind: 'fiscal', title: '财政盘子保哪一项', object: '财政盘子',
        body: '工资民生、到期债务、在建项目三笔账撞车，{exec}说只能保两项，各副职都来争。',
        robust: '保民生与债务，项目分期并公开排序', aggressive: '举债也要保项目进度',
        harmonious: '三项等比例压减', delay: '等上级转移支付到账再定',
        member: 'exec', ally: 'viceSocial' },
      { kind: 'coordination', title: '部门协调不动请县长定', object: '部门协调',
        body: '园区配套卡在用地与环评互为前置，{viceStanding}协调三轮无果，企业催投产。',
        robust: '并联审批，定部门时限与责任人', aggressive: '通报推诿部门，取消插队名额',
        harmonious: '先批无争议部分，争议补手续', delay: '等部门自行协调出结果',
        member: 'viceStanding', ally: 'exec' },
      { kind: 'member', title: '副职争资金互不相让', object: '资金分配',
        body: '{viceSocial}要学位床位钱，{viceUrban}要道路养护钱，盘子只够一家，{sec}等着结果。',
        robust: '按群众受益面排序，落选的排明年', aggressive: '两家都压，钱留给园区项目',
        harmonious: '两家各分一半，先保最急部分', delay: '资金先冻结，下月再议',
        member: 'viceSocial', ally: 'viceUrban' },
      { kind: 'emergency', title: '突发事件应急指挥', object: '应急处置',
        body: '强降雨致两处内涝，{viceUrban}报物资不够，{deputySec}说网上已有视频在传。',
        robust: '亲自指挥，物资先保受灾户并公开进展', aggressive: '全面停工停课，先压舆情',
        harmonious: '属地先处置，县里补物资', delay: '等雨停了再统一处置',
        member: 'viceUrban', ally: 'deputySec' },
      { kind: 'escalation', title: '条线请示升级到政府', object: '条线请示',
        body: '教育局请示学位缺口要新增投入，财政说超预算，{viceSocial}请你拍板。',
        robust: '动预备费保学位，审计同步跟进', aggressive: '压其他项目，学位钱一次到位',
        harmonious: '先租校舍过渡，明年列预算', delay: '学位先挤一挤，明年再说',
        member: 'viceSocial', ally: 'exec' },
      { kind: 'supervision', title: '政府督查回报打折', object: '督查回报',
        body: '政府督查室回报：重点项目完成率报了九成，实地看只有六成，{exec}主张约谈。',
        robust: '约谈虚报部门，重新核报进度', aggressive: '扣减考核并通报负责人',
        harmonious: '先整改再核报，给一个月', delay: '按上报数先过考核',
        member: 'exec', ally: 'office' },
      { kind: 'budget-sign', title: '预算追加签字关', object: '预算追加',
        body: '三个局长堵在{govOffice}等追加预算签字，{exec}说盘子只够一家，签谁的得罪谁。',
        robust: '按刚性排序签，落选的书面说明排明年', aggressive: '全签，缺口年底再想办法',
        harmonious: '各签一半，先保运转', delay: '签字先放着，等财政收入入库',
        member: 'govOffice', ally: 'exec' },
      { kind: 'debt-due', title: '平台债务到期兑付', object: '债务兑付',
        body: '平台公司债务下周到期，银行催还款来源，{exec}主张压项目，{superv}盯着违规举债红线。',
        robust: '压项目保兑付，还款来源上常务会明示', aggressive: '借新还旧，先过这一关',
        harmonious: '与银行谈展期，项目分期', delay: '等上级置换政策落地',
        member: 'exec', ally: 'superv' },
      { kind: 'investor', title: '招商对象要政府承诺', object: '招商承诺',
        body: '招商企业要土地与税收承诺才签约，{viceStanding}催县长表态，承诺越界纪委要问责。',
        robust: '承诺写进清单：能给的给足，不能给的明说', aggressive: '先承诺签下来，手续后补',
        harmonious: '分期承诺，与投产进度挂钩', delay: '等政策明朗再谈',
        member: 'viceStanding', ally: 'exec' },
      { kind: 'land-quota', title: '用地指标分给谁', object: '用地指标',
        body: '新增用地指标只够两个项目，园区、学校、道路三个口子都说等不起，{govOffice}排了汇报顺序。',
        robust: '按投产与民生排序，落选的报市里争取', aggressive: '指标全给园区，学校道路让路',
        harmonious: '三家切分指标，先保开工', delay: '指标先冻结，下月再分',
        member: 'viceStanding', ally: 'govOffice' },
      { kind: 'petition-meet', title: '县长接访日积案', object: '接访积案',
        body: '接访日三件积案都卡在补偿标准，{policeVice}说再拖要进京，财政说口子一开全县效仿。',
        robust: '一案一策包案，标准内的当场定', aggressive: '提高补偿先息访，标准以后再说',
        harmonious: '先解决最急一案，其余限期答复', delay: '转交属地乡镇继续做工作',
        member: 'policeVice', ally: 'exec' },
      { kind: 'audit', title: '审计整改压到政府', object: '审计整改',
        body: '审计指出政府采购与工程变更问题，{exec}说整改要停两个项目，{sec}等政府表态。',
        robust: '停项目整改，责任人约谈，整改上常务会', aggressive: '边干边改，项目不能停',
        harmonious: '先改程序问题，工程继续', delay: '等审计报告正式下发再说',
        member: 'exec', ally: 'govOffice' }
    ],
    deputySec: [
      { kind: 'agenda', title: '上会议题成熟度审核', object: '议题审核',
        body: '{office}送来四个议题，两个材料不成熟，{sec}让你先把关，别开成扯皮会。',
        robust: '退回不成熟议题，成熟的排期上会', aggressive: '全部退回，通报准备不力单位',
        harmonious: '先专题协调，再上会决策', delay: '议题先压着，等材料齐了',
        member: 'office', ally: 'sec' },
      { kind: 'coordination', title: '群团与基层组织协调', object: '群团协调',
        body: '工青妇争活动经费，基层组织整顿要人手，{org}说编制一个没有。',
        robust: '经费保整顿，活动合并办', aggressive: '砍群团活动，集中整顿',
        harmonious: '结对帮扶，先补组织短板', delay: '维持现状，明年再议',
        member: 'org', ally: 'united' },
      { kind: 'member', title: '书记交办的班子谈话', object: '班子谈话',
        body: '{sec}让你找{head}谈谈议题程序，{head}觉得政府的事被管太多。',
        robust: '把清单谈清：重大事项上会，日常放手', aggressive: '传达书记意见，不留商量',
        harmonious: '先听他诉求，再谈程序', delay: '谈话先拖一拖',
        member: 'head', ally: 'sec' },
      { kind: 'supervision', title: '分管督办回报', object: '分管督办',
        body: '分管领域督办回报：软弱涣散组织整顿过半，两个村书记不配合，{org}请你出面。',
        robust: '派驻指导，不胜任的按程序调整', aggressive: '集中整顿并通报排名靠后',
        harmonious: '结对帮扶先补短板', delay: '维持名单观察一季',
        member: 'org', ally: 'deputySec' }
    ],
    exec: [
      { kind: 'fiscal', title: '要素保障与资金调度', object: '要素保障',
        body: '重点项目用地、资金、能耗三缺口，{head}催进度，财政说盘子见底。',
        robust: '按项目成熟度排要素，保投产的先给', aggressive: '集中要素攻坚，余事让路',
        harmonious: '分片推进，不落下急难项目', delay: '等指标下来再调度',
        member: 'head', ally: 'viceIndustry' },
      { kind: 'coordination', title: '跨部门堵点协调', object: '跨部门堵点',
        body: '审批互为前置，企业跑了五趟，{viceStanding}请你开协调会定并联流程。',
        robust: '并联审批并明确部门时限', aggressive: '通报审批超时部门并约谈',
        harmonious: '先解决高频堵点', delay: '维持现有流程观察',
        member: 'viceStanding', ally: 'office' },
      { kind: 'supervision', title: '重大项目督办回报', object: '项目督办',
        body: '督办回报：三个项目进度虚报，{superv}已收到反映，{head}等你处理意见。',
        robust: '核实后重新排期，虚报的通报', aggressive: '冻结相关拨付，核清再恢复',
        harmonious: '先整改后核报', delay: '按上报进度先过关',
        member: 'superv', ally: 'head' }
    ],
    vice: [
      { kind: 'coordination', title: '分管口跨部门协调', object: '分管协调',
        body: '分管领域一件事卡在两个部门，{head}让你牵头，部门都说不是自己的责任。',
        robust: '定牵头与配合，逾期责任写清', aggressive: '限两部门本月接手并报告',
        harmonious: '各担一段，先保运转', delay: '暂缓划分，维持现状',
        member: 'head', ally: 'exec' },
      { kind: 'escalation', title: '分管部门请示升级', object: '部门请示',
        body: '分管部门请示超权限事项，财政不松口，群众等着答复，{exec}让你先拿方案。',
        robust: '拿分期方案上政府常务会', aggressive: '先干起来，手续后补',
        harmonious: '先办无争议部分', delay: '请示先压着，等财政好转',
        member: 'exec', ally: 'head' },
      { kind: 'supervision', title: '分管督办回报打折', object: '分管督办',
        body: '分管督办回报：报完成九成，实地六成，{superv}提醒别在数据上出事。',
        robust: '逐项核实，差一项不结案', aggressive: '约谈虚报负责人并通报',
        harmonious: '先结无差错部分，差错限期纠', delay: '按原报告认定，下轮再纠',
        member: 'superv', ally: 'head' },
      { kind: 'member', title: '向县长争分管资金', object: '分管资金',
        body: '分管领域缺口四成，{exec}说盘子紧，{head}让你拿出排序和自筹方案。',
        robust: '按急难排序，自筹一部分再申请', aggressive: '要求全额保障，压其他口子',
        harmonious: '分期兑现，保留通道', delay: '暂缓申请，等明年预算',
        member: 'exec', ally: 'head' }
    ],

    townSecretary: [
      { kind: 'personnel', title: '村书记人选拍板', object: '村书记人选',
        body: '{org}报来村书记两个人选，一个是宗族能人，一个懂产业，{head}怕换人影响征地。',
        robust: '按程序考察，产业与群众基础都核', aggressive: '直接定能人，先稳住村里',
        harmonious: '先派第一书记主持，换届再定', delay: '人选先放着，等风声过了',
        member: 'org', ally: 'head' },
      { kind: 'member', title: '{head}来争征地拍板权', object: '征地拍板权',
        body: '{head}说征地补偿镇政府能定，不必事事上镇委会议；{deputySec}担心书记被架空、村里不认。',
        robust: '划清清单：补偿标准上会，谈判政府办', aggressive: '收回拍板权，征地一律上会',
        harmonious: '这次政府先谈，下次补程序', delay: '先不表态，看他怎么办',
        member: 'head', ally: 'deputySec' },
      { kind: 'upward', title: '向县委汇报考核口径', object: '汇报口径',
        body: '县委下月听乡镇汇报，{head}想多报产业，{superv}说信访积案数据不能美化。',
        robust: '产业与信访都报实数，带问题清单', aggressive: '突出亮点，积案一笔带过',
        harmonious: '先报成绩，再报化解计划', delay: '推迟汇报，等数据好看些',
        member: 'superv', ally: 'head' },
      { kind: 'escalation', title: '村干部集体来镇里要说法', object: '村干部诉求',
        body: '六个村书记联名来镇里：考核指标太重、村级运转经费拖欠，{deputySec}劝不住。',
        robust: '当面谈：经费本月拨，指标向县里争取', aggressive: '通报带头村书记，换届时算账',
        harmonious: '先拨一半经费，指标分村调整', delay: '让他们回去等通知',
        member: 'deputySec', ally: 'org' },
      { kind: 'supervision', title: '村级监督督查回报', object: '村级监督',
        body: '{superv}督查回报：两个村集体资产出租不公开，一个村扶贫资金公示走过场。',
        robust: '公开整改并问责，其余村自查', aggressive: '扩大清查面，村书记一并谈话',
        harmonious: '先约谈提醒，再给一个月', delay: '等县纪委巡察来了再说',
        member: 'superv', ally: 'org' },
      { kind: 'agenda', title: '镇委会议题排期之争', object: '议题排期',
        body: '镇委会议排了五个议题，{exec}要先议征地，{deputySec}说信访包案等不起，会开不完。',
        robust: '按风险排序，信访与征地先议', aggressive: '砍掉两个议题，通报准备不力',
        harmonious: '分两次开会，急事先议', delay: '会议改期，议题再攒一攒',
        member: 'superv', ally: 'org' },
      { kind: 'village-election', title: '村级换届风向', object: '换届人选',
        body: '换届前摸底：两个村宗族推举的人选与镇委意图不一致，{org}说硬推要出乱子。',
        robust: '逐村谈话摸底，程序内竞争，镇委把关资格', aggressive: '镇委直接定人选，换届走程序',
        harmonious: '能人进班子任副职，正职按程序选', delay: '换届先推迟，等风向稳了',
        member: 'org', ally: 'deputySec' },
      { kind: 'county-assess', title: '县委考核排名垫底', object: '考核排名',
        body: '乡镇考核排名倒数第二，县委组织部约谈书记，{head}说指标分解不合理。',
        robust: '认账并拿整改清单，指标问题书面反映', aggressive: '会上申辩，排名不认',
        harmonious: '先保下季指标，争议项慢慢谈', delay: '排名先放着，干好自己的',
        member: 'head', ally: 'org' },
      { kind: 'clan', title: '宗族能人来镇委要说法', object: '宗族诉求',
        body: '村里宗族能人带十几人到镇委：征地补偿村里分配不公，{police}在门口维持秩序。',
        robust: '书记接访，分配账目公开核查', aggressive: '让派出所带走带头人',
        harmonious: '先听诉求，账目三天内公示', delay: '让他们回去等村里答复',
        member: 'police', ally: 'deputySec' },
      { kind: 'party-build', title: '软弱涣散村整顿', object: '村组织整顿',
        body: '县委组织部点名一个软弱涣散村，村书记不配合整顿，{org}主张派第一书记并调整班子。',
        robust: '派第一书记，村班子按程序调整', aggressive: '直接免村书记，镇干部代管',
        harmonious: '结对帮扶先补短板，观察一季', delay: '维持现状，整顿走过场',
        member: 'org', ally: 'superv' },
      { kind: 'stability-duty', title: '重点人员稳控责任', object: '稳控责任',
        body: '县政法委压下重点人员稳控名单，{deputySec}说包保责任到村书记，村里反弹大。',
        robust: '镇村两级包保，书记亲自包最难一户', aggressive: '责任全压村里，出了事问责村书记',
        harmonious: '镇干部与村干部共同包保', delay: '名单先放着，人盯住就行',
        member: 'deputySec', ally: 'police' },
      { kind: 'town-direction', title: '镇域产业方向之争', object: '产业方向',
        body: '镇里产业往哪走：{head}要园区扩园，{united}说民营小厂等着用地信号，县里只给一个方向名额。',
        robust: '书记定调：保小厂用地，园区向存量要空间', aggressive: '扩园优先，小厂自己想办法',
        harmonious: '分两期，首期保小厂', delay: '方向先不定，看县里风向',
        member: 'head', ally: 'united' }
    ],
    townHead: [
      { kind: 'fiscal', title: '镇财政保哪一项', object: '镇财政盘子',
        body: '工资、村级运转、集镇维修三笔账撞车，{exec}说只能保两项，各村书记都来争。',
        robust: '保工资与村级运转，维修分期并公开排序', aggressive: '借钱也要保集镇项目进度',
        harmonious: '三项等比例压减', delay: '等县里转移支付到账再定',
        member: 'exec', ally: 'viceSocial' },
      { kind: 'coordination', title: '征地谈判卡住请镇长定', object: '征地谈判',
        body: '征地补偿谈了四轮，村民代表要求按邻镇标准，{exec}说超上限要县里批，企业催开工。',
        robust: '按上限签约，差额用就业安置补', aggressive: '强行清表，先开工再谈补偿',
        harmonious: '先征无争议地块，争议地块再谈', delay: '等县里新标准下来再谈',
        member: 'exec', ally: 'deputySec' },
      { kind: 'member', title: '副镇长争项目资金', object: '项目资金',
        body: '{exec}要扶贫车间补贴，{viceSocial}要敬老院维修钱，盘子只够一家，{sec}等着结果。',
        robust: '按受益面排序，落选的排明年', aggressive: '两家都压，钱留给集镇建设',
        harmonious: '两家各分一半，先保最急部分', delay: '资金先冻结，下月再议',
        member: 'exec', ally: 'viceSocial' },
      { kind: 'emergency', title: '防汛应急指挥', object: '防汛处置',
        body: '强降雨致河堤两处渗水，{exec}报物资不够，沿河村干部连夜打电话要人要沙袋。',
        robust: '亲自上堤，物资先保险段并转移群众', aggressive: '全镇停工上堤，先压舆情',
        harmonious: '村里先处置，镇里补物资', delay: '等雨小了再统一处置',
        member: 'exec', ally: 'deputySec' },
      { kind: 'escalation', title: '县里考核压到镇里', object: '考核指标',
        body: '县里安全生产考核要镇里关停小作坊，{viceSocial}说关停就失业三十人，村书记来求情。',
        robust: '隐患整改达标才复产，就业帮扶同步', aggressive: '全部关停，先过考核再说',
        harmonious: '先停高风险的，其余限期改', delay: '拖到考核组走了再处理',
        member: 'viceSocial', ally: 'exec' },
      { kind: 'supervision', title: '项目督查回报打折', object: '督查回报',
        body: '人居环境报完成九成，实地看改厕只有六成，{superv}提醒别在考核数据上出事。',
        robust: '逐村核实，差一项不报完成', aggressive: '约谈虚报村书记并通报',
        harmonious: '先整改再核报，给一个月', delay: '按上报数先过考核',
        member: 'superv', ally: 'exec' },
      { kind: 'village-funds', title: '村级运转经费拨付', object: '村级经费',
        body: '六个村运转经费拖欠两个月，村书记轮流来镇政府堵门，{exec}说镇财政先保工资。',
        robust: '先拨一半保运转，余款与考核挂钩公示', aggressive: '全额拨付，镇项目先停',
        harmonious: '按村大小分档拨付', delay: '等县里转移支付到账',
        member: 'exec', ally: 'viceSocial' },
      { kind: 'workshop', title: '扶贫车间订单续约', object: '车间订单',
        body: '扶贫车间订单到期，企业要续补贴才留，{exec}说补贴没出处，脱贫户工资不能断。',
        robust: '补贴与就业人数挂钩续一年，账目公开', aggressive: '全额补贴先留住企业',
        harmonious: '镇村两级分担补贴', delay: '等县里新政策再定',
        member: 'exec', ally: 'superv' },
      { kind: 'road', title: '村道硬化排序', object: '村道排序',
        body: '村道硬化指标只够三个村，八个村书记都来争，{viceSocial}说敬老院那条路最急。',
        robust: '按人口与出行排序公示，落选的排明年', aggressive: '指标给征地村，保项目进度',
        harmonious: '八个村切分指标，先修最烂段', delay: '指标先冻结，下月再分',
        member: 'viceSocial', ally: 'exec' },
      { kind: 'safety-close', title: '小作坊关停与就业', object: '作坊关停',
        body: '县应急局要关停消防不过关的小作坊，三十人就业没着落，{viceSocial}请镇长拿方案。',
        robust: '整改达标复产，就业帮扶同步对接', aggressive: '全部关停先过考核',
        harmonious: '先停高风险的，其余限期改', delay: '拖到检查组走了再处理',
        member: 'viceSocial', ally: 'deputySec' },
      { kind: 'water-fee', title: '水费收缴与河道清淤', object: '清淤经费',
        body: '河道清淤要钱，村民水费收缴率只有六成，{exec}说收不上来清淤只能停。',
        robust: '清淤分段，水费收缴与村考核挂钩', aggressive: '镇财政垫资先清淤',
        harmonious: '先清险段，其余明年', delay: '等汛期过了再说',
        member: 'exec', ally: 'viceSocial' },
      { kind: 'market', title: '集镇市场秩序整治', object: '集镇秩序',
        body: '集镇占道经营整治，商户说一整治就关门，居民投诉天天打，{deputySec}怕引发群体事件。',
        robust: '划定经营区，整治与疏导同步', aggressive: '集中清理占道，商户自行解决',
        harmonious: '先整治主干道，支路保留摊位', delay: '维持现状，等县里统一行动',
        member: 'deputySec', ally: 'exec' }
    ],
    townVice: [
      { kind: 'coordination', title: '包村协调：村里事卡住', object: '包村协调',
        body: '包村的村道硬化卡在占地补偿，两户村民不签字，村书记请你出面，{head}催进度。',
        robust: '上门谈补偿与绕行方案，写进纪要', aggressive: '限村里本月清表并报告',
        harmonious: '先修无争议段，争议段绕行', delay: '暂缓施工，维持现状',
        member: 'head', ally: 'exec' },
      { kind: 'escalation', title: '分管请示升级到镇长', object: '分管请示',
        body: '分管领域请示超镇财政权限，县局不松口，村民等着答复，{exec}让你先拿方案。',
        robust: '拿分期方案上镇长办公会', aggressive: '先干起来，手续后补',
        harmonious: '先办无争议部分', delay: '请示先压着，等财政好转',
        member: 'exec', ally: 'head' },
      { kind: 'supervision', title: '分管督办回报打折', object: '分管督办',
        body: '分管督办回报：报完成九成，实地六成，{superv}提醒别在数据上出事。',
        robust: '逐项核实，差一项不结案', aggressive: '约谈虚报负责人并通报',
        harmonious: '先结无差错部分，差错限期纠', delay: '按原报告认定，下轮再纠',
        member: 'superv', ally: 'head' },
      { kind: 'member', title: '向镇长争分管资金', object: '分管资金',
        body: '分管领域缺口四成，{exec}说盘子紧，{head}让你拿出排序和村里自筹方案。',
        robust: '按急难排序，村里自筹一部分再申请', aggressive: '要求全额保障，压其他口子',
        harmonious: '分期兑现，保留通道', delay: '暂缓申请，等明年预算',
        member: 'exec', ally: 'head' }
    ],
    streetSecretary: [
      { kind: 'personnel', title: '社区书记人选拍板', object: '社区书记人选',
        body: '{deputySec}报来社区书记两个人选，居民代表联名推老书记，{head}怕换人影响老旧小区改造。',
        robust: '居民代表座谈听意见，工委会再定人选', aggressive: '工委直接任命老书记连任',
        harmonious: '老书记任顾问，新人主持日常', delay: '人选先放着，社区先由副书记代管',
        member: 'deputySec', ally: 'head' },
      { kind: 'member', title: '{head}来争辖区协调拍板权', object: '协调拍板权',
        body: '{head}说物业协调办事处能定，不必事事上工委会；{deputySec}担心书记被架空、社区不认。',
        robust: '定规矩：涉社区书记与救助名单上工委会，物业协调主任定', aggressive: '协调事项一律报工委书记签批',
        harmonious: '这次主任先协调，事后向工委会报告', delay: '先不表态，看居民反应',
        member: 'head', ally: 'deputySec' },
      { kind: 'upward', title: '向县委汇报网格口径', object: '汇报口径',
        body: '县委下月听街道汇报，{head}想多报商圈，{superv}说救助初审问题不能美化。',
        robust: '网格与救助报实数，问题清单带整改时限', aggressive: '只报商圈亮点，救助问题不提',
        harmonious: '先报网格成绩，再报救助整改', delay: '推迟汇报，等复核结果出来',
        member: 'superv', ally: 'head' },
      { kind: 'escalation', title: '社区书记集体来街道要说法', object: '社区诉求',
        body: '五个社区书记联名来街道：网格考核太重、社区经费拖欠，{deputySec}劝不住。',
        robust: '书记接访：经费本月拨，网格指标向县里争取合并', aggressive: '通报带头社区书记，考核扣分',
        harmonious: '先拨一半经费，指标按社区户数调整', delay: '让他们回去等县里口径',
        member: 'deputySec', ally: 'npc' },
      { kind: 'supervision', title: '社区监督督查回报', object: '社区监督',
        body: '{superv}督查回报：两个社区救助初审有人情分，一个社区物业账目不公开。',
        robust: '救助名单重公示，责任人问责，账目上墙', aggressive: '全街道社区账目集中清查',
        harmonious: '先约谈社区书记，限期公开账目', delay: '等县纪委巡察来了再说',
        member: 'superv', ally: 'npc' },
      { kind: 'agenda', title: '工委会议题排期之争', object: '议题排期',
        body: '工委会排了五个议题，{exec}要先议老旧小区，{deputySec}说舆情议题等不起，会开不完。',
        robust: '书记排议程：改造与舆情先议，其余书面审议', aggressive: '砍掉两个议题，副主任通报批评',
        harmonious: '分两次开会，急事先议', delay: '会议改期，议题再攒一攒',
        member: 'superv', ally: 'npc' },
      { kind: 'community-election', title: '社区换届风向', object: '换届人选',
        body: '社区换届摸底：居民推举的人选与工委意图不一致，{deputySec}说硬推要出乱子。',
        robust: '逐社区谈话摸底，程序内竞争，工委把关资格', aggressive: '工委直接定人选，换届走程序',
        harmonious: '能人进班子任副职，正职按程序选', delay: '换届先推迟，等风向稳了',
        member: 'deputySec', ally: 'npc' },
      { kind: 'grid-party', title: '网格组织支部覆盖', object: '网格组织建设',
        body: '县委组织部要求网格组织支部全覆盖，网格员里组织成员不够，{deputySec}说凑数要出问题。',
        robust: '按实际覆盖报，缺口用在职组织成员报到补', aggressive: '先挂牌全覆盖，人员慢慢配',
        harmonious: '先覆盖老旧小区网格', delay: '等县里新口径再报',
        member: 'deputySec', ally: 'superv' },
      { kind: 'county-assess', title: '街道考核排名垫底', object: '考核排名',
        body: '街道考核排名倒数，县委组织部约谈工委书记，{head}说指标分解不合理。',
        robust: '认账并拿整改清单，指标问题书面反映', aggressive: '会上申辩，排名不认',
        harmonious: '先保下季指标，争议项慢慢谈', delay: '排名先放着，干好自己的',
        member: 'head', ally: 'deputySec' },
      { kind: 'units-party', title: '辖区单位组织共建', object: '共建资源',
        body: '辖区单位组织关系在县里，工委想统筹共建资源，单位书记说听县里的。',
        robust: '签共建清单，资源开放与责任写清', aggressive: '要求单位组织关系转街道',
        harmonious: '先共建活动，资源逐步开放', delay: '维持现状，各管各的',
        member: 'npc', ally: 'deputySec' },
      { kind: 'stability-duty', title: '重点信访包案责任', object: '包案责任',
        body: '县信访局压下重点积案包案名单，{deputySec}说源头在县级部门，街道包不住。',
        robust: '工委书记包最难一案，源头问题报县里', aggressive: '责任全压社区，出了事问责社区书记',
        harmonious: '街道社区共同包案', delay: '名单先放着，人盯住就行',
        member: 'deputySec', ally: 'superv' },
      { kind: 'direction', title: '街道治理方向定调', object: '治理方向',
        body: '商圈整治与老旧小区改造争资源，{head}要先商圈，{npc}说居民代表等着改造信号。',
        robust: '书记定调：改造优先，商圈保秩序', aggressive: '商圈优先，改造往后排',
        harmonious: '分两期，首期各保一半', delay: '方向先不定，看县里风向',
        member: 'head', ally: 'npc' }
    ],
    streetHead: [
      { kind: 'fiscal', title: '街道经费保哪一项', object: '街道经费盘子',
        body: '社区运转、网格员工资、老旧小区维修三笔账撞车，{exec}说只能保两项，各社区都来争。',
        robust: '保社区运转与工资，维修分期并公开排序', aggressive: '挪用项目钱也要保改造进度',
        harmonious: '三项等比例压减', delay: '等县里拨款到账再定',
        member: 'exec', ally: 'viceSocial' },
      { kind: 'coordination', title: '物业纠纷协调不动请主任定', object: '物业纠纷',
        body: '小区物业要撤场，业委会没组建，{viceUrban}协调三轮无果，居民堵办事处。',
        robust: '街道牵头组建业委会，过渡期社区托管', aggressive: '通报物业并上报县住建局处罚',
        harmonious: '先保保洁保安，业委会同步组建', delay: '等居民自行协商出结果',
        member: 'viceUrban', ally: 'deputySec' },
      { kind: 'member', title: '副主任争经费互不相让', object: '经费分配',
        body: '{viceSocial}要救助配套钱，{viceUrban}要消防整治钱，盘子只够一家，{sec}等着结果。',
        robust: '按群众受益面排序，落选的排明年', aggressive: '两家都压，钱留给商圈整治',
        harmonious: '两家各分一半，先保最急部分', delay: '经费先冻结，下月再议',
        member: 'viceSocial', ally: 'viceUrban' },
      { kind: 'emergency', title: '辖区突发事件处置', object: '突发处置',
        body: '老旧小区水管爆裂淹了地下室，{viceUrban}报维修队不够，{deputySec}说网上已有视频在传。',
        robust: '亲自到场，物资先保受灾户并公开进展', aggressive: '全面停水停电，先压舆情',
        harmonious: '社区先处置，街道补物资', delay: '等水退了再统一处置',
        member: 'viceUrban', ally: 'deputySec' },
      { kind: 'escalation', title: '县级部门事项压到街道', object: '部门事项下压',
        body: '县局把执法事项转街道处置，街道无执法权，{viceUrban}请你向县里要说法。',
        robust: '书面回复：街道协调上报，执法请县局到场', aggressive: '直接退回，不接无权事项',
        harmonious: '先处置隐患，执法手续县局补', delay: '先压着，等县里催了再说',
        member: 'viceUrban', ally: 'exec' },
      { kind: 'supervision', title: '网格督查回报打折', object: '督查回报',
        body: '网格事件报办结九成，实地看只有六成，{superv}提醒别在考核数据上出事。',
        robust: '逐网格核实，差一项不报办结', aggressive: '约谈虚报网格长并通报',
        harmonious: '先整改再核报，给一个月', delay: '按上报数先过考核',
        member: 'superv', ally: 'exec' },
      { kind: 'elevator', title: '加装电梯出资之争', object: '电梯出资',
        body: '老旧小区加装电梯，低层住户反对出资还索赔，{exec}协调四轮无果，住建局钱等着用。',
        robust: '出资方案公示表决，低层补偿写进协议', aggressive: '多数同意就开工，低层自己维权',
        harmonious: '先装无争议单元', delay: '等住户协商一致再说',
        member: 'exec', ally: 'deputySec' },
      { kind: 'relief-review', title: '救助名单复核签字', object: '救助复核',
        body: '救助初审名单公示后举报关系户，{viceSocial}复核完请主任签字，社区书记怕得罪人。',
        robust: '逐户复核签字，举报查实的一并公示', aggressive: '整批退回社区重报',
        harmonious: '先签无争议户，争议户再核', delay: '签字先放着，等举报平息',
        member: 'viceSocial', ally: 'superv' },
      { kind: 'parking', title: '小区停车收费之争', object: '停车收费',
        body: '小区停车收费要涨价，业委会与物业各说各话，居民堵办事处，{viceUrban}请主任定调。',
        robust: '收费方案听证表决，账目公开再执行', aggressive: '支持物业涨价，先保运转',
        harmonious: '先维持原价，服务达标再议', delay: '让业委会与物业自行协商',
        member: 'viceUrban', ally: 'exec' },
      { kind: 'units-open', title: '辖区单位停车场开放', object: '资源开放',
        body: '辖区单位停车场夜间开放谈了半年，单位怕担责任，{npc}说代表建议已交县里。',
        robust: '签开放协议，责任与费用写清', aggressive: '上报县里协调，单位必须开放',
        harmonious: '先试点一个单位', delay: '等单位自己想通',
        member: 'npc', ally: 'exec' },
      { kind: 'grid-staff', title: '网格员工资与考核', object: '网格员待遇',
        body: '网格员工资拖欠两个月，考核指标又加了，{viceSocial}说再拖人要走光。',
        robust: '先补工资，考核指标向县里争取合并', aggressive: '考核加码，工资年底再说',
        harmonious: '补一半工资，指标分社区调整', delay: '等县里拨款到账',
        member: 'viceSocial', ally: 'exec' },
      { kind: 'business-order', title: '商圈占道整治排序', object: '商圈整治',
        body: '商圈占道整治，商户说一整治就关门，居民投诉天天打，{exec}怕引发群体事件。',
        robust: '划定经营区，整治与疏导同步', aggressive: '集中清理占道，商户自行解决',
        harmonious: '先整治主干道，支路保留摊位', delay: '维持现状，等县里统一行动',
        member: 'exec', ally: 'deputySec' }
    ],
    streetVice: [
      { kind: 'coordination', title: '包社区协调：物业事卡住', object: '包社区协调',
        body: '包社区的电梯加装卡在低层住户反对，社区书记请你出面，{head}催进度。',
        robust: '上门谈补偿与方案调整，写进纪要', aggressive: '限社区本月表决并报告',
        harmonious: '先装无争议单元，争议单元再谈', delay: '暂缓加装，维持现状',
        member: 'head', ally: 'exec' },
      { kind: 'escalation', title: '分管请示升级到主任', object: '分管请示',
        body: '分管领域请示超街道权限，县局不松口，居民等着答复，{exec}让你先拿方案。',
        robust: '拿分期方案上主任办公会', aggressive: '先干起来，手续后补',
        harmonious: '先办无争议部分', delay: '请示先压着，等县局松口',
        member: 'exec', ally: 'head' },
      { kind: 'supervision', title: '分管督办回报打折', object: '分管督办',
        body: '分管督办回报：报完成九成，实地六成，{superv}提醒别在数据上出事。',
        robust: '逐项核实，差一项不结案', aggressive: '约谈虚报负责人并通报',
        harmonious: '先结无差错部分，差错限期纠', delay: '按原报告认定，下轮再纠',
        member: 'superv', ally: 'head' },
      { kind: 'member', title: '向主任争分管经费', object: '分管经费',
        body: '分管领域缺口四成，{exec}说盘子紧，{head}让你拿出排序和社区自筹方案。',
        robust: '按急难排序，社区自筹一部分再申请', aggressive: '要求全额保障，压其他口子',
        harmonious: '分期兑现，保留通道', delay: '暂缓申请，等明年预算',
        member: 'exec', ally: 'head' }
    ],
    standing: [
      { kind: 'agenda', title: '分管系统议题上会准备', object: '上会议题',
        body: '分管系统议题要上常委会，{office}提醒材料要补风险评估，{sec}看重程序。',
        robust: '补齐风险评估，会前先沟通', aggressive: '材料照报，会上再解释',
        harmonious: '先专题协调再上会', delay: '议题撤下，下次再报',
        member: 'office', ally: 'sec' },
      { kind: 'member', title: '常委分工督办事项', object: '分工督办',
        body: '{sec}交办的分工督办到期，承办部门报完成，{superv}说核查对不上。',
        robust: '亲自核查，属实才向书记回报', aggressive: '通报假完成并问责',
        harmonious: '先整改，核查后回报', delay: '按部门报告先回报',
        member: 'superv', ally: 'sec' },
      { kind: 'escalation', title: '分管系统请示升级', object: '系统请示',
        body: '分管系统请示超权限，{head}说政府没钱，{sec}让你拿意见上会。',
        robust: '拿分期方案，责任边界写清', aggressive: '要求常委会直接定资金',
        harmonious: '先保急难部分，其余排队', delay: '请示先放着，等时机',
        member: 'head', ally: 'sec' }
    ]    ,
    /* 市委书记：管区县正职、全市方向与省委考核，决策对象是区县与市直局长。 */
    citySecretary: [
      { kind: 'county-cadre', title: '区县书记空缺人选', object: '区县书记人选',
        body: '{org}报来两个区县书记人选，{head}力推懂产业的一个，{superv}提醒另一人刚被省纪委函询。',
        robust: '先核函询与实绩，再上常委会定人选', aggressive: '不顾函询，直接定产业型人选',
        harmonious: '先派主持工作，半年考察后再任命', delay: '岗位先空着，等省委风向明了再定',
        member: 'org', ally: 'head' },
      { kind: 'agenda', title: '市委常委会议题排期之争', object: '议题排期',
        body: '{secGen}排了七个议题，{exec}要先议财政，{deputySec}说信访议题等不起，会开不完。',
        robust: '按风险排序，财政与信访先议，其余书面审议', aggressive: '砍掉三个议题，通报准备不力的局长',
        harmonious: '分两次开常委会，急事先议', delay: '常委会改期，议题再攒一攒',
        member: 'secGen', ally: 'exec' },
      { kind: 'upward', title: '向省委汇报口径', object: '汇报口径',
        body: '省委主要领导下月听全市汇报，{head}想多报项目，{superv}说巡视整改数据不能美化。',
        robust: '项目与整改都报实数，带区县问题清单', aggressive: '突出亮点，整改问题一笔带过',
        harmonious: '先报成绩，再报整改计划', delay: '推迟汇报，等数据再好看些',
        member: 'superv', ally: 'head' },
      { kind: 'member', title: '{head}来争重大项目拍板权', object: '项目拍板权',
        body: '{head}说市级园区项目政府能定，不必事事上常委会；{deputySec}担心书记被架空、区县不认。',
        robust: '划清清单：重大举债与干部事项上会，日常政府定', aggressive: '收回拍板权，重大项目一律上会',
        harmonious: '这次政府先定，下次补常委会程序', delay: '先不表态，看他怎么办',
        member: 'head', ally: 'deputySec' },
      { kind: 'escalation', title: '区县与市直部门吵到市委', object: '条块争议',
        body: '两个区县与市直局为牵头责任吵到市委，{exec}协调不动，省级考核节点只剩十天。',
        robust: '当面定牵头与逾期责任，写入常委会纪要', aggressive: '通报推诿的区县与局长，换牵头单位',
        harmonious: '条块各担一段，先动起来', delay: '让他们再协调一轮',
        member: 'exec', ally: 'secGen' },
      { kind: 'supervision', title: '省委巡视整改督查回报', object: '巡视整改',
        body: '{secGen}督查回报：整改完成七成，两个市直局报假完成，{superv}主张问责局长。',
        robust: '假完成通报问责，其余限期清零', aggressive: '扩大问责面，区县书记一并处理',
        harmonious: '先约谈提醒，再给一个月', delay: '等省委督查组来了再说',
        member: 'superv', ally: 'secGen' },
      { kind: 'cadre-veto', title: '市直局长任免一票之争', object: '局长任免',
        body: '{org}的任免方案里，一个市直局长人选{head}坚决反对，{superv}说此人刚被函询。书记定人，全市干部看。',
        robust: '暂缓该人选，其余先过，函询清了再议', aggressive: '书记拍板就用他，责任我担',
        harmonious: '换个区县岗位先过渡，观察半年', delay: '整批任免先压着',
        member: 'org', ally: 'superv' },
      { kind: 'direction', title: '全市产业方向定调', object: '产业方向',
        body: '各区县园区同质招商内耗，{head}要保投资数据，{united}说民营企业等着市里信号。方向只能书记定。',
        robust: '定调：园区主导产业分工，重复项目不再批', aggressive: '先扩园区后补手续，指标抢下来',
        harmonious: '分两期整合，首期保在建项目', delay: '方向先不定，看省里风向',
        member: 'head', ally: 'united' },
      { kind: 'accountability', title: '重大事故书记担责口径', object: '担责口径',
        body: '化工园区事故死了人，{superv}问责名单报到书记这里，{head}说分管副市长刚上任。',
        robust: '按责任链问责，书记向省委检讨', aggressive: '只处理企业与局长，班子不动',
        harmonious: '先处理直接责任，班子责任待调查', delay: '等事故调查报告出来再定',
        member: 'superv', ally: 'deputySec' },
      { kind: 'agenda-power', title: '谁的议题能上常委会', object: '上会资格',
        body: '{govOffice}转来政府三个议题要上常委会，{secGen}说议程已满，{exec}说财政议题等不起。',
        robust: '书记审议题：涉钱涉人上会，余事政府定', aggressive: '政府议题一律先过书记再上会',
        harmonious: '加开一次常委会，议题全过', delay: '议题排到下月',
        member: 'secGen', ally: 'govOffice' },
      { kind: 'inspection', title: '省委巡视组进驻前夜', object: '巡视配合',
        body: '省委巡视组明早进驻，{secGen}排了谈话名单，{org}担心区县干部档案有缺口。',
        robust: '档案缺口连夜补说明，谈话不设防', aggressive: '统一口径，问题先内部消化',
        harmonious: '主动交问题清单，边巡边改', delay: '等巡视组提了再应对',
        member: 'secGen', ally: 'org' },
      { kind: 'unity', title: '班子不团结传到省里', object: '班子团结',
        body: '省委组织部提醒：市里班子不团结的反映不少，{deputySec}说根子在议题程序。',
        robust: '开民主生活会，程序问题摆上桌面', aggressive: '查是谁往省里反映的',
        harmonious: '书记市长先谈心，再开会', delay: '清者自清，不回应',
        member: 'deputySec', ally: 'org' }
    ],
    /* 市长：管市级财政盘子、区县排序与市直部门，钱与指标在手里分。 */
    cityHead: [
      { kind: 'fiscal', title: '市级财政盘子保哪一项', object: '财政盘子',
        body: '保运转、到期债务、在建项目三笔账撞车，{exec}说只能保两项，各区县与局长都来争。',
        robust: '保运转与债务，项目分期并公开排序', aggressive: '举债也要保项目进度',
        harmonious: '三项等比例压减', delay: '等省级转移支付到账再定',
        member: 'exec', ally: 'viceSocial' },
      { kind: 'coordination', title: '条块协调不动请市长定', object: '条块协调',
        body: '市级园区配套卡在用地与环评互为前置，{viceStanding}协调三轮无果，企业催投产。',
        robust: '并联审批，定市直部门时限与责任人', aggressive: '通报推诿部门，取消插队名额',
        harmonious: '先批无争议部分，争议补手续', delay: '等部门自行协调出结果',
        member: 'viceStanding', ally: 'exec' },
      { kind: 'member', title: '副市长争资金互不相让', object: '资金分配',
        body: '{viceSocial}要学位床位钱，{viceUrban}要工业园区配套钱，盘子只够一家，{sec}等着结果。',
        robust: '按受益面与投产排序，落选的排明年', aggressive: '两家都压，钱留给市级园区',
        harmonious: '两家各分一半，先保最急部分', delay: '资金先冻结，下月再议',
        member: 'viceSocial', ally: 'viceUrban' },
      { kind: 'emergency', title: '全市应急指挥', object: '应急处置',
        body: '强降雨致主城区内涝、两个县河堤告急，{viceStanding}报物资不够，{deputySec}说网上视频已传开。',
        robust: '亲自指挥，市级物资先保险情最重区县并公开进展', aggressive: '全市停工停课，先压舆情',
        harmonious: '区县先处置，市里补物资', delay: '等雨停了再统一处置',
        member: 'viceStanding', ally: 'deputySec' },
      { kind: 'escalation', title: '区县请示升级到市政府', object: '区县请示',
        body: '两个县请示学位缺口要市级投入，财政说超预算，{viceSocial}请你拍板。',
        robust: '动预备费保学位，审计同步跟进', aggressive: '压其他项目，学位钱一次到位',
        harmonious: '先租校舍过渡，明年列市级预算', delay: '学位先挤一挤，明年再说',
        member: 'viceSocial', ally: 'exec' },
      { kind: 'supervision', title: '市政府督查回报打折', object: '督查回报',
        body: '市政府督查室回报：市级重点项目完成率报九成，实地看只有六成，{exec}主张约谈局长。',
        robust: '约谈虚报部门，重新核报进度', aggressive: '扣减区县考核并通报负责人',
        harmonious: '先整改再核报，给一个月', delay: '按上报数先过省级考核',
        member: 'exec', ally: 'govOffice' },
      { kind: 'budget-sign', title: '市级预算追加签字关', object: '预算追加',
        body: '三个局长堵在{govOffice}等追加预算签字，{exec}说盘子只够一家，签谁的得罪谁。',
        robust: '按刚性排序签，落选的书面说明排明年', aggressive: '全签，缺口年底再想办法',
        harmonious: '各签一半，先保运转', delay: '签字先放着，等财政收入入库',
        member: 'govOffice', ally: 'exec' },
      { kind: 'debt-due', title: '市级平台债务兑付', object: '债务兑付',
        body: '市级平台债务下周到期，银行催还款来源，{exec}主张压项目，{superv}盯着违规举债红线。',
        robust: '压项目保兑付，还款来源上常务会明示', aggressive: '借新还旧，先过这一关',
        harmonious: '与银行谈展期，项目分期', delay: '等省级置换政策落地',
        member: 'exec', ally: 'superv' },
      { kind: 'investor', title: '重大招商要市政府承诺', object: '招商承诺',
        body: '龙头企业要土地与税收承诺才落户，{viceUrban}催市长表态，承诺越界纪委要问责。',
        robust: '承诺写进清单：能给的给足，不能给的明说', aggressive: '先承诺签下来，手续后补',
        harmonious: '分期承诺，与投产进度挂钩', delay: '等省级政策明朗再谈',
        member: 'viceUrban', ally: 'exec' },
      { kind: 'land-quota', title: '用地指标分给哪个区县', object: '用地指标',
        body: '省级下达用地指标只够保两个重大项目，各区县书记轮流来争，学校医院也在排队。',
        robust: '按投产与民生排序，落选的报省里争取', aggressive: '指标全给主城区园区，县里让路',
        harmonious: '区县切分指标，先保开工', delay: '指标先冻结，下月再分',
        member: 'viceStanding', ally: 'govOffice' },
      { kind: 'petition-meet', title: '市长接访日积案', object: '接访积案',
        body: '接访日三件积案都卡在补偿标准，{policeVice}说再拖要进京，财政说口子一开全市效仿。',
        robust: '一案一策包案，标准内的当场定', aggressive: '提高补偿先息访，标准以后再说',
        harmonious: '先解决最急一案，其余限期答复', delay: '转交属地区县继续做工作',
        member: 'policeVice', ally: 'exec' },
      { kind: 'audit', title: '审计整改压到市政府', object: '审计整改',
        body: '审计指出市级采购与工程变更问题，{exec}说整改要停两个项目，{sec}等政府表态。',
        robust: '停项目整改，责任人约谈，整改上常务会', aggressive: '边干边改，项目不能停',
        harmonious: '先改程序问题，工程继续', delay: '等审计报告正式下发再说',
        member: 'exec', ally: 'govOffice' }
    ],
    /* 省委书记：管地市正职、全省战略与中央考核，决策对象是地市与省直厅长。
     * 与市委书记池刻意错开母题：中央考核、地市谈话、巡视组、改革授权。 */
    provSecretary: [
      { kind: 'central-assess', title: '中央考核排名靠后', object: '中央考核',
        body: '中央考核全省排名靠后两项，{org}说地市数据口径不一，{head}主张向中央申诉指标设置。',
        robust: '认账整改，数据口径全省统一后向中央报告', aggressive: '申诉指标不合理，排名不认',
        harmonious: '先整改后申诉，两条线并行', delay: '排名先内部掌握，不通报地市',
        member: 'org', ally: 'head' },
      { kind: 'city-talk', title: '约谈排名末位市委书记', object: '地市谈话',
        body: '末位地市书记连续两年垫底，{org}建议调整，{superv}说此人刚被巡视谈话。谈不谈、换不换，书记定。',
        robust: '书记亲自谈话，给一年整改期并派督导组', aggressive: '直接调整，换人再谈发展',
        harmonious: '谈话提醒，班子先微调副职', delay: '等换届时一并考虑',
        member: 'org', ally: 'superv' },
      { kind: 'inspect-team', title: '省级巡视组组长人选', object: '巡视组长',
        body: '{superv}报来巡视组组长人选，两个地市托人打听巡视安排，{secGen}担心名单泄露。',
        robust: '组长异地选派，名单保密到进驻前夜', aggressive: '巡视组提前放风，震慑地市',
        harmonious: '组长副组长搭配新老，程序公开', delay: '巡视推迟一季，先自查',
        member: 'superv', ally: 'secGen' },
      { kind: 'reform-auth', title: '改革试点授权边界', object: '试点授权',
        body: '三个试点市要突破省级规定先行先试，{deputySec}担心授权越界被中央问责，{head}催着批。',
        robust: '授权清单写清边界，突破事项逐项报备', aggressive: '全面授权，出了问题省委担',
        harmonious: '先授权无争议事项，争议项请示中央', delay: '等中央新文件下来再授权',
        member: 'deputySec', ally: 'head' },
      { kind: 'regional-gap', title: '省会与困难市差距', object: '区域差距',
        body: '省会首位度过高、困难市人口外流，{exec}的倾斜方案被省会书记反对，{united}说民营企业只认省会。',
        robust: '倾斜政策清单化，省会让出两个省级项目', aggressive: '集中资源做强省会，困难市自谋出路',
        harmonious: '产业飞地合作，税收分成', delay: '差距先观察，等中央区域政策',
        member: 'exec', ally: 'united' },
      { kind: 'dual-manage', title: '厅局干部双重管理之争', object: '双重管理',
        body: '垂直管理厅局干部任免不征求省委意见，{org}主张谈判，{deputySec}怕影响与中央部委关系。',
        robust: '与部委谈双重管理清单，任免征求意见程序化', aggressive: '省委直接发文要求征求意见',
        harmonious: '先从副职任免开始征求意见', delay: '维持现状，不挑这个头',
        member: 'org', ally: 'deputySec' },
      { kind: 'ecology', title: '生态红线与地市发展', object: '生态红线',
        body: '中央生态督察点名两个地市，{viceStanding}说整改要停一批项目，涉事市委书记来省委诉苦。',
        robust: '整改清单书记签字，停产项目省级补偿排序', aggressive: '全省停批涉红线项目，先过督察',
        harmonious: '边整改边生产，限期达标', delay: '等督察组走了再整改',
        member: 'viceStanding', ally: 'superv' },
      { kind: 'grain', title: '粮食安全责任压到地市', object: '粮食责任',
        body: '粮食播种面积考核压到地市，产粮市说种粮不赚钱，{viceAgri}的补贴方案财政厅不松口。',
        robust: '书记定调：产粮市考核单独算，补贴省级兜底', aggressive: '面积任务硬压，完不成问责书记',
        harmonious: '补贴分期兑现，面积先保住', delay: '等中央补贴政策明朗再压任务',
        member: 'viceAgri', ally: 'exec' },
      { kind: 'cadre-ladder', title: '干部梯队断层', object: '干部梯队',
        body: '{org}汇报：地市副职年龄断层，年轻干部储备不够，{head}说先保项目用人。',
        robust: '梯队建设计划上常委会，年轻干部挂职地市', aggressive: '破格提拔一批年轻干部充实地市',
        harmonious: '先交流挂职，考察后再提拔', delay: '梯队问题换届时再解决',
        member: 'org', ally: 'head' },
      { kind: 'plenary-report', title: '省委全会报告定稿', object: '全会报告',
        body: '省委全会报告三稿未定，{prop}要突出成绩，{superv}说问题部分写得太轻，{secGen}催定稿。',
        robust: '成绩问题都写实，书记亲自改问题部分', aggressive: '报告以成绩为主，问题一笔带过',
        harmonious: '成绩单列，问题与整改对应写', delay: '全会推迟，报告再打磨',
        member: 'prop', ally: 'secGen' },
      { kind: 'ethnic-religion', title: '民族宗教领域风险研判', object: '民族宗教',
        body: '{united}研判民族宗教领域有苗头风险，{deputySec}主张提前介入，涉事地市怕影响形象。',
        robust: '书记听专题汇报，风险清单逐项落实到市', aggressive: '全省集中整治，先压苗头',
        harmonious: '属地先排查，省级督导跟进', delay: '先观察，不扩大事态',
        member: 'united', ally: 'deputySec' },
      { kind: 'unity', title: '常委分工调整风声', object: '常委分工',
        body: '常委分工调整的风声传到地市，{deputySec}说有人开始跑动，{org}建议尽快明确。',
        robust: '分工方案尽快上常委会，跑动的记录在案', aggressive: '查风声来源，通报批评',
        harmonious: '书记逐个谈话稳住，再公布分工', delay: '分工先不动，风声自消',
        member: 'deputySec', ally: 'org' }
    ],
    /* 省长：管省级财政盘子、地市排序与省直厅局，分配公式在手里定。
     * 与市长池错开母题：中央资金争取、预算草案、产业基金、能源保供。 */
    provHead: [
      { kind: 'central-funds', title: '向中央争取转移支付', object: '中央资金',
        body: '中央转移支付切分在即，{exec}的争取方案要省长带队进京，{sec}担心耽误全省会议。',
        robust: '省长带队进京，困难市清单带齐', aggressive: '要求中央全额补齐缺口',
        harmonious: '先派财政厅对接，省长电话沟通', delay: '等中央公式公布再争取',
        member: 'exec', ally: 'viceAgri' },
      { kind: 'budget-draft', title: '省级预算草案排序', object: '预算草案',
        body: '省级预算草案三上三下，厅局都说自己的钱不能砍，{exec}把草案摊在省长桌上。',
        robust: '保运转与民生，省级项目按绩效排序砍', aggressive: '预算全额保障，缺口举债补',
        harmonious: '各厅局等比例压减一般性支出', delay: '草案先放着，等收入形势明朗',
        member: 'exec', ally: 'govOffice' },
      { kind: 'industry-fund', title: '省级产业基金投向', object: '产业基金',
        body: '省级产业基金要投龙头项目，{viceUrban}主张集中投省会，困难市说基金从不投他们。',
        robust: '基金投向清单公开，困难市项目单独评审', aggressive: '基金全投龙头，先做大再说',
        harmonious: '基金分两期，首期兼顾困难市', delay: '基金先冻结，等审计评估',
        member: 'viceUrban', ally: 'exec' },
      { kind: 'energy', title: '迎峰度夏能源保供', object: '能源保供',
        body: '迎峰度夏电力缺口预警，{viceStanding}报有序用电方案，企业说停电就停产。',
        robust: '保民生与重点企业，有序用电清单提前公示', aggressive: '工业全面让电，先保居民',
        harmonious: '错峰生产，省级补贴夜班电费', delay: '等天气转凉缺口自消',
        member: 'viceStanding', ally: 'exec' },
      { kind: 'cross-city-infra', title: '跨市基础设施出资', object: '跨市基建',
        body: '跨市高铁与水利工程出资比例吵翻，沿线地市都想少出，{viceStanding}请省长定公式。',
        robust: '按受益与财力定公式，困难市省级多担', aggressive: '省级全额出资，先开工再说',
        harmonious: '分段建设，出资逐段谈', delay: '工程先缓，等中央资金',
        member: 'viceStanding', ally: 'exec' },
      { kind: 'state-capital', title: '国有资本经营预算', object: '国资预算',
        body: '省属国企利润上缴比例要提高，{viceUrban}说国企改革正用钱，财政厅等着这笔钱保运转。',
        robust: '上缴比例分档，改革企业缓缴并公示', aggressive: '全额上缴，先保省级盘子',
        harmonious: '先上缴一半，余款与改革进度挂钩', delay: '今年先维持原比例',
        member: 'viceUrban', ally: 'exec' },
      { kind: 'grain-buy', title: '粮食收购与仓储', object: '粮食收购',
        body: '秋粮收购在即，产粮市仓容不够，{viceAgri}要省级调度仓容与资金，粮价波动农民观望。',
        robust: '省级调度仓容资金，收购价托底公示', aggressive: '敞开收购，仓容不够租社会仓',
        harmonious: '先收主产区，余粮分期收购', delay: '等粮价稳了再集中收购',
        member: 'viceAgri', ally: 'exec' },
      { kind: 'gov-service', title: '省级政务服务改革', object: '政务服务',
        body: '一网通办考核全省靠后，厅局数据不共享，{govOffice}的改革方案要动厅局审批权。',
        robust: '数据共享清单省长签字，逾期通报厅长', aggressive: '审批权全部上收省级平台',
        harmonious: '先共享高频事项数据', delay: '等中央平台标准统一再改',
        member: 'govOffice', ally: 'exec' },
      { kind: 'debt-talk', title: '地市债务展期谈判', object: '债务展期',
        body: '两个地市平台债务展期谈判僵持，银行要省级增信，{exec}说增信就是变相兜底。',
        robust: '省长出面谈展期，增信边界写清不兜底', aggressive: '省级增信先过关，责任以后算',
        harmonious: '展期与资产处置打包谈', delay: '等中央化债政策细则',
        member: 'exec', ally: 'superv' },
      { kind: 'land-approval', title: '重大项目用地报批', object: '用地报批',
        body: '三个省级重大项目用地报批卡在中央部委，{viceStanding}要省长带队协调，地市催开工。',
        robust: '省长带队协调，报批材料问题清单先清零', aggressive: '先开工后报批，手续慢慢补',
        harmonious: '先批无争议地块，争议补材料', delay: '等部委窗口期再报',
        member: 'viceStanding', ally: 'govOffice' },
      { kind: 'medical-pool', title: '医保基金省级统筹', object: '医保统筹',
        body: '医保基金省级统筹要动地市结余，结余市反对调剂，{viceSocial}说困难市基金已穿底。',
        robust: '统筹调剂公式公开，结余市过渡期补偿', aggressive: '结余全部上收省级统筹',
        harmonious: '先调剂增量，存量逐步统筹', delay: '统筹推迟，等基金形势好转',
        member: 'viceSocial', ally: 'exec' },
      { kind: 'fiscal-bottom', title: '困难市保运转兜底', object: '保运转兜底',
        body: '两个困难市工资发放告急，{exec}的兜底方案要压省级项目，{sec}等政府表态。',
        robust: '省级兜底保工资，困难市压一般性支出并公示', aggressive: '全额兜底，省级项目先停',
        harmonious: '兜底一半，困难市自筹一半', delay: '等中央转移支付到账再兜底',
        member: 'exec', ally: 'viceAgri' }
    ],
    /* 中央主席池：决策对象是全国方向、人事布局、改革授权与
     * 风险底线；对手是部委与省份的排序之争，不是省级放大。 */
    chairman: [
      { kind: 'cen-layout', title: '省部级人事布局定盘', object: '人事布局',
        body: '{org}报来省部级调整盘子，两个省委书记人选{premier}有不同意见，{superv}提醒一人函询未了。',
        robust: '函询先核清，人选逐个谈话后再上常委会', aggressive: '主席定盘，函询不影响任命', harmonious: '先任命无争议的，争议人选派主持工作', delay: '整批布局先压着，等风向明朗',
        member: 'org', ally: 'premier' },
      { kind: 'cen-auth', title: '改革试点授权给谁', object: '改革授权',
        body: '临江等三个省申请突破规则试点，{linjiang}说不授权经济大省没法干，{superv}怕口子一开全国跟风。',
        robust: '授权清单化：事项、期限、退出条件写死', aggressive: '全面授权，出了事试点省担责', harmonious: '先授权一项，见效再扩', delay: '授权先不批，看其他省探索',
        member: 'linjiang', ally: 'superv' },
      { kind: 'cen-bottomline', title: '债务风险底线划在哪', object: '风险底线',
        body: '两个省兑付告急，{premier}说中央兜底口子不能开，省委书记联名请求救助。底线只能主席划。',
        robust: '保工资民生底线，债务重组挂钩问责，公式公开', aggressive: '中央全额兜底，先稳住再说', harmonious: '先给流动性，整改达标再给额度', delay: '等审计摸清底数再定',
        member: 'premier', ally: 'superv' },
      { kind: 'cen-rules', title: '中央规则口径统一', object: '规则口径',
        body: '三个部委文件对同一事项口径冲突，省份执行两套标准，{office}把冲突清单报到主席桌上，{npcChair}说立法解释也要跟上。',
        robust: '冲突规则逐项裁定，全国统一口径并公开清单', aggressive: '下位文件一律废止，只认中央口径', harmonious: '先统一刚性规则，弹性部分留省份细化', delay: '口径先维持现状，等修法再统一',
        member: 'office', ally: 'npcChair' },
      { kind: 'cen-inspect', title: '巡视问责名单定尺度', object: '问责尺度',
        body: '{superv}的问责名单涉及两个部长、一个省委书记，{org}担心班子稳定，涉事者托人说明。',
        robust: '按责任链问责，名单与依据常委会审定', aggressive: '扩大问责面，班子成员一并处理', harmonious: '先处理直接责任，领导责任待复核', delay: '等巡视整改报告出来再定',
        member: 'superv', ally: 'org' },
      { kind: 'cen-direction', title: '国家战略方向定调', object: '战略方向',
        body: '区域协调与产业升级争政策资源，{premier}要保增长，{prop}说群众对分配公平感受更强。方向主席定。',
        robust: '定调：增长与公平双底线，资源按公式倾斜困难地区', aggressive: '先保增长，分配问题以后解决', harmonious: '分两期，首期保就业与民生', delay: '方向先不定，看经济数据',
        member: 'premier', ally: 'prop' },
      { kind: 'cen-assess', title: '省级考核动谁的奶酪', object: '考核体系',
        body: '省级考核瘦身方案砍掉三成指标，部委联名反对，{org}说考核不改基层负担减不了。',
        robust: '指标砍到刚性底线，部委意见书面留痕后执行', aggressive: '考核体系推倒重来，部委指标全清', harmonious: '先砍重复指标，其余明年再议', delay: '考核先按旧体系跑一年',
        member: 'org', ally: 'office' },
      { kind: 'cen-unity', title: '常委意见对立传到省份', object: '班子团结',
        body: '常委会上意见对立的消息传到省里，两个省委书记开始站队表态，{office}说议程保密出了问题。',
        robust: '开民主生活会，议程保密与程序摆上桌面', aggressive: '查是谁传出去的，严肃处理', harmonious: '主席逐个谈心，再开会统一口径', delay: '不回应，传言自己会散',
        member: 'office', ally: 'org' },
      { kind: 'cen-law', title: '立法议程与改革冲突', object: '立法排序',
        body: '{npcChair}的立法计划与改革试点撞车：试点要突破的正是待修的法，{npcVice}说顺序不能乱。',
        robust: '先授权试点并同步修法，期限写进决定', aggressive: '改革先行，法律随后追认', harmonious: '试点缩小到法无禁止领域', delay: '试点等修法完成再启动',
        member: 'npcChair', ally: 'npcVice' },
      { kind: 'cen-stability', title: '重大群体诉求定口径', object: '稳定口径',
        body: '退役军人等群体诉求集中反映，{polaff}主张压实属地，民政口说源头在全国政策口径不统一。',
        robust: '全国口径统一并公开，属地包案化解存量', aggressive: '只压属地稳控，口径不动', harmonious: '先解决最集中的一类诉求', delay: '等摸清底数再定口径',
        member: 'polaff', ally: 'united' },
      { kind: 'cen-data', title: '经济数据水分定性', object: '数据真实',
        body: '三个省数据核查出水分，{superv}主张问责书记，{premier}担心数据修正影响宏观判断。',
        robust: '数据修正全国公开，问责与统计改革同步', aggressive: '只内部修正，不对外公布', harmonious: '先修正数据，问责待核查完成', delay: '等全年数据出来再处理',
        member: 'superv', ally: 'premier' },
      { kind: 'cen-cadre-veto', title: '部长人选一票之争', object: '部长任命',
        body: '一个部长人选{premier}坚决反对，{org}说考察程序无瑕疵，{superv}说此人亲属经商要核。',
        robust: '亲属经商核清再议，其余人选先过', aggressive: '主席拍板就用他，责任我担', harmonious: '换个岗位先过渡，观察半年', delay: '整批任命先压着',
        member: 'org', ally: 'superv' },
      { kind: 'cen-region', title: '省份排序与临江位置', object: '省份排序',
        body: '重大项目与转移支付排序，{linjiang}说经济大省贡献大应排前面，困难省书记说再排后面工资都难保。',
        robust: '公式排序公开：贡献与困难双权重，临江不占先', aggressive: '向经济大省倾斜，保增长引擎', harmonious: '增量向困难省倾斜，存量不动', delay: '排序先冻结，下月再议',
        member: 'linjiang', ally: 'premier' },
      { kind: 'cen-emergency', title: '全国性突发事件定调', object: '应急定调',
        body: '跨省洪灾与舆情同时爆发，{premier}已调度物资，{prop}说网上质疑调度顺序偏向大省。',
        robust: '调度顺序与受灾程度挂钩公开，主席赴一线', aggressive: '先压舆情，调度细节不公布', harmonious: '物资先保重灾区，其余省份互助', delay: '等灾情摸清再统一部署',
        member: 'premier', ally: 'prop' },
      { kind: 'cen-supervise', title: '中央决定督查回报打折', object: '决定督查',
        body: '{office}督查回报：中央决定落实报了九成，抽查只有六成，两个部委报假完成。',
        robust: '假完成通报问责，落实率重新核报', aggressive: '扩大问责，部长一并处理', harmonious: '先约谈提醒，再给一个月', delay: '按上报数先过考核',
        member: 'office', ally: 'superv' },
      { kind: 'cen-succession', title: '梯队建设与后备干部', object: '梯队布局',
        body: '{org}报来后备干部梯队名单，部委与省份比例吵了一轮，{superv}说名单保密又出问题。',
        robust: '梯队按年龄与经历结构定，名单严格保密', aggressive: '主席直接圈定梯队人选', harmonious: '先定结构比例，人选下轮再议', delay: '梯队建设先放一放',
        member: 'org', ally: 'office' }
    ],
    /* 中央总理池：决策对象是宏观工具、预算盘子、部委与省份
     * 的钱和指标排序；不是省长放大。 */
    premier: [
      { kind: 'cen-budget', title: '中央预算盘子保哪一项', object: '预算盘子',
        body: '转移支付、重大工程、民生底线三笔账撞车，{vp1}说只能保两项，各副总理都来争分管口。',
        robust: '保民生底线与转移支付，工程分期并公开排序', aggressive: '扩大赤字也要保工程进度', harmonious: '三项等比例压减', delay: '等税收入库情况明朗再定',
        member: 'vp1', ally: 'vp2' },
      { kind: 'cen-macro', title: '宏观工具先用哪一样', object: '宏观调控',
        body: '经济下行，减税、发债、降息三样工具{vp1}与金融口意见对立，省份等着信号安排全年盘子。',
        robust: '组合出台但排序公开：先减税降费，再发债保工程', aggressive: '三样全上，力度拉满', harmonious: '先用一样看效果，再决定后续', delay: '等季度数据出来再出手',
        member: 'vp1', ally: 'govSecGen' },
      { kind: 'cen-transfer', title: '转移支付公式改不改', object: '转移支付',
        body: '转移支付公式要改，困难省来政务院要倾斜，{vp1}说公式一动三十个省都要重算。',
        robust: '公式微调并设过渡期，困难省保基本运转', aggressive: '公式推倒重来，按困难程度重分', harmonious: '增量按新公式，存量不动', delay: '公式今年不动，明年再改',
        member: 'vp1', ally: 'vp3' },
      { kind: 'cen-debt-swap', title: '债务置换额度切分', object: '置换额度',
        body: '各省置换额度需求报了两倍，{vp1}主张挂钩整改，{linjiang}说经济大省项目等不起。',
        robust: '额度挂钩整改与压项目，公式切分公开', aggressive: '额度全额满足，先过兑付关', harmonious: '先给一半，整改达标再给一半', delay: '等审计底数出来再切分',
        member: 'vp1', ally: 'linjiang' },
      { kind: 'cen-project-order', title: '国家重大工程排序', object: '工程排序',
        body: '跨省高铁、水利、能源基地争开工，{vp2}协调三轮无果，省份轮流来政务院争指标。',
        robust: '按成熟度与保供排序，落选的排明年并书面说明', aggressive: '全部开工，资金缺口年底想办法', harmonious: '各保核心段，分期推进', delay: '工程先冻结，等预算明朗',
        member: 'vp2', ally: 'vp1' },
      { kind: 'cen-medical', title: '医保养老全国统筹比例', object: '全国统筹',
        body: '医保结余省反对调剂，亏空省基金穿底，{vp4}的统筹方案调剂比例被两边骂。',
        robust: '调剂比例分步到位，结余省过渡补偿', aggressive: '结余全部上收全国统筹', harmonious: '先调剂增量，存量逐步统筹', delay: '统筹推迟，等基金形势好转',
        member: 'vp4', ally: 'vp1' },
      { kind: 'cen-food-energy', title: '粮食能源保供调度', object: '保供调度',
        body: '迎峰度夏用电与粮食收购撞期，{vp3}要收购资金，{vp2}要保电指标，调度顺序总理定。',
        robust: '收购资金与保电指标同步下达，顺序公开', aggressive: '保电优先，收购资金缓一缓', harmonious: '两边各保底线，缺口省份互助', delay: '等供需数据再调度',
        member: 'vp3', ally: 'vp2' },
      { kind: 'cen-market', title: '统一市场砍地方土政策', object: '统一市场',
        body: '各省土政策被点名三百多项，省份说砍了本地企业没活路，{vp1}说统一市场规则不能打折。',
        robust: '土政策清单限期清理，替代扶持走全国规则', aggressive: '一夜之间全部废止', harmonious: '先砍歧视性条款，其余分批', delay: '等省份自查报告再清理',
        member: 'vp1', ally: 'govSecGen' },
      { kind: 'cen-vice-dispute', title: '副总理争盘子互不相让', object: '分管盘子',
        body: '{vp4}要学位床位钱，{vp2}要工业能源钱，盘子只够一家，{chairman}等着政务院结果。',
        robust: '按群众受益与风险排序，落选的排明年', aggressive: '两家都压，钱留给重大工程', harmonious: '两家各分一半，先保最急部分', delay: '资金先冻结，下月再议',
        member: 'vp4', ally: 'vp2' },
      { kind: 'cen-audit', title: '审计整改部委责任', object: '审计整改',
        body: '审计整改清单到期，两个部委整改不到位，{govSecGen}督办记录摆在桌上，部长托副总理说情。',
        robust: '约谈部长，整改重新核报并公开', aggressive: '扣减部委预算并通报', harmonious: '先整改再核报，给一个月', delay: '按上报数先过关',
        member: 'govSecGen', ally: 'vp1' },
      { kind: 'cen-safety', title: '全国停产整顿与保供冲突', object: '安全整治',
        body: '矿山化工隐患逾期，{vp2}主张全国停产整顿，产煤省说能源保供扛不住，{police}说治安压力也在涨。',
        robust: '隐患企业停产，保供缺口跨省调度补齐', aggressive: '全面停产整顿，不留例外', harmonious: '分批停产，先保供后整治', delay: '等保供形势缓和再整治',
        member: 'vp2', ally: 'police' },
      { kind: 'cen-private', title: '民营企业账款清欠全国账', object: '账款清欠',
        body: '政府账款拖欠全国摸底数出来，省份说没钱清，{united}说企业等米下锅，财政口怕清欠挤占民生。',
        robust: '清欠挂钩转移支付，省份排期公开', aggressive: '中央垫资全额清欠', harmonious: '先清小企业账款，大额分期', delay: '等省份自筹情况再定',
        member: 'united', ally: 'vp1' },
      { kind: 'cen-rural', title: '粮食收购价与补贴排序', object: '涉农资金',
        body: '粮食收购价要不要提，{vp3}说种粮收益保不住，{vp1}说提价连锁反应大，补贴盘子只够保一项。',
        robust: '补贴向种粮大户倾斜，收购价小步调整', aggressive: '收购价大幅上提，补贴全保', harmonious: '价补各动一半', delay: '等秋粮形势明朗再定',
        member: 'vp3', ally: 'vp1' },
      { kind: 'cen-emergency-gov', title: '跨省灾害应急指挥', object: '应急指挥',
        body: '跨省洪灾物资调度，{govSecGen}报储备缺口四成，受灾省与支援省为调度顺序吵起来。',
        robust: '总理亲自调度，物资先保重灾区并公开进展', aggressive: '全面动员，省份无条件服从调度', harmonious: '属地先处置，中央补缺口', delay: '等灾情摸清再统一调度',
        member: 'govSecGen', ally: 'vp3' },
      { kind: 'cen-sign', title: '部委请示签字关', object: '请示审批',
        body: '六个部长堵在{govSecGen}处等请示签字，{vp1}说盘子只够批两件，签谁的得罪谁。',
        robust: '按刚性与风险排序签，落选的书面说明', aggressive: '全签，缺口年底再想办法', harmonious: '各批一半，先保运转', delay: '签字先放着，等预算入库',
        member: 'govSecGen', ally: 'vp1' },
      { kind: 'cen-province-ask', title: '省委书记集体来要政策', object: '省份诉求',
        body: '五个省委书记联名来政务院：要指标、要额度、要试点，{linjiang}带头说经济大省应有更大空间。',
        robust: '诉求逐项答复：能给的给足，不能给的说明公式', aggressive: '全部满足，先稳住省份积极性', harmonious: '先满足最急一项，其余排队', delay: '先座谈听意见，下月再答复',
        member: 'linjiang', ally: 'vp1' }
    ]
  };
  /* ---- 双重身份供给：条线/班子/交叉按 3/2/1 装箱 ----
   * 条线事务县级走专线处境+旧种子（ensureSeedSupply 封顶），乡镇/
   * 街道走基层落点池（村/社区决策对象，不下放县局事项）；班子事务
   * 是会议+成员诉求/交办；交叉事务是条线事项上会、班子决定落回
   * 本条线执行、书记县长对本条线施压。回报继承原类别。 */
  /* 池扩容（段A重复治理）：主官池与会议议题池扩容，配合生涯已用账
   * 选取与真实升级占槽，60个月同一处境复演间隔拉长。 */
  TEAM_MATTER_POOLS.secretary.push(
    { kind: 'cadre-training', title: '年轻干部挂职名单', object: '挂职名单',
      body: '{org}报来年轻干部挂职名单，{head}想留两个项目骨干，乡镇书记盼着人下去。挂职回来提拔口径也要定。',
      robust: '按岗位需求定名单，挂职考核与提拔挂钩公开', aggressive: '书记点名定人，不走推荐程序',
      harmonious: '先派一半，项目骨干分批下去', delay: '名单先压着，明年再派', member: 'org', ally: 'head' },
    { kind: 'party-building', title: '软弱涣散组织整顿', object: '组织整顿',
      body: '{org}排查出几个软弱涣散基层组织，书记不胜任但换人怕闹，{superv}说集体资产也有问题。',
      robust: '派驻指导与资产清查同步，不胜任的按程序调整', aggressive: '集中整顿并通报排名靠后',
      harmonious: '结对帮扶先补短板，观察一季', delay: '维持名单观察，等换届再说', member: 'org', ally: 'superv' },
    { kind: 'assessment', title: '年度考核指标定版', object: '考核指标',
      body: '{office}拟了年度考核指标，部门都想把自己的工作塞进考核，乡镇反映指标太多。书记定版，定错了全年跑偏。',
      robust: '指标瘦身保核心，基层负担写进考核', aggressive: '指标只增不减，完不成问责',
      harmonious: '先试点新指标体系一年', delay: '沿用去年指标，不再调整', member: 'office', ally: 'deputySec' },
    { kind: 'united-work', title: '民营企业座谈诉求', object: '企业诉求',
      body: '{united}组织座谈，民营企业反映账款拖欠与检查太多，{head}说财政兑现要排队。书记表态，企业等着看真金白银。',
      robust: '清欠清单公示排序，检查合并减少频次', aggressive: '当场承诺全额清欠，财政自己想办法',
      harmonious: '先清小额账款，大额分期兑现', delay: '座谈先开，政策以后再出', member: 'united', ally: 'head' },
    { kind: 'ideology', title: '意识形态风险排查', object: '舆情风险',
      body: '{prop}排查出几个舆情风险点，业务部门说公开细节会被追问。书记定口径：堵还是疏。',
      robust: '风险点逐个定回应口径，业务部门先交底', aggressive: '全面收紧发布，统一口径不解释',
      harmonious: '先回应群众最关心的，余下分步公开', delay: '先观察舆情走向再定', member: 'prop', ally: 'office' },
    { kind: 'succession', title: '后备干部梯队建设', object: '后备梯队',
      body: '{org}报后备干部梯队，几个部门主官年龄到线，接班人还没历练。{upper}组织部下月来调研干部队伍。',
      robust: '梯队名单与历练岗位一并定，公开标准', aggressive: '书记直接点将接班，不走梯队',
      harmonious: '先交流历练，再定梯队', delay: '梯队先不定，等调整窗口', member: 'org', ally: 'deputySec' });
  TEAM_MATTER_POOLS.head.push(
    { kind: 'gov-service', title: '政务服务大厅排队投诉', object: '窗口服务',
      body: '政务大厅排队两小时被拍视频，{govOffice}说窗口人手不够，企业群众联名投诉。县长不定增员与流程，投诉还会升级。',
      robust: '增派窗口与预约分流同步，办结时限公示', aggressive: '通报大厅负责人，限期整改问责',
      harmonious: '先保高频事项窗口，余下预约办理', delay: '等大厅改造完成再解决', member: 'govOffice', ally: 'exec' },
    { kind: 'enterprise-visit', title: '重点企业走访诉求清单', object: '企业诉求',
      body: '走访三家重点企业，诉求清单十几条：用地、用工、账款。{viceStanding}催县长逐条答复，答应了要兑现。',
      robust: '诉求清单逐条定责任与时限，能办的当场办', aggressive: '全部承诺先答应下来，手续后补',
      harmonious: '先办最急三条，余下排期答复', delay: '清单先收着，专题研究再答复', member: 'viceStanding', ally: 'exec' },
    { kind: 'rural-road', title: '农村道路养护资金', object: '道路养护',
      body: '农村道路破损群众反映集中，交通局要养护资金，财政说盘子已满。{viceAgri}说春耕前不修农机过不去。',
      robust: '按破损与受益排序修，资金从压减项目调剂', aggressive: '举债也要全线大修',
      harmonious: '先修最破损路段，余下明年列计划', delay: '等上级养护补助到账再修', member: 'viceAgri', ally: 'exec' },
    { kind: 'medical-insurance', title: '医保基金运行预警', object: '医保基金',
      body: '医保基金支出增速超收入，卫健部门说医院控费难，{viceSocial}请县长定控费与保待遇的平衡。',
      robust: '控费与保待遇清单一并定，医院考核挂钩', aggressive: '全面压减报销，基金先保平衡',
      harmonious: '先控不合理支出，待遇不动', delay: '等上级调剂金到账再说', member: 'viceSocial', ally: 'exec' },
    { kind: 'housing-delivery', title: '保交楼项目资金缺口', object: '保交楼',
      body: '一个房地产项目停工，购房户联名上访，开发商要政府协调贷款。{viceUrban}说不救要烂尾，救了怕道德风险。',
      robust: '专班核清资金，保交楼贷款封闭运行', aggressive: '政府兜底接盘，先交楼再说',
      harmonious: '先保一期交付，二期引入新投资人', delay: '等开发商自救方案再定', member: 'viceUrban', ally: 'superv' },
    { kind: 'food-safety', title: '校园食品安全整治', object: '校园食品',
      body: '学校食堂抽检不合格被曝光，家长联名要求换承包商。{viceSocial}主张全面排查，财政说换承包商要赔违约金。',
      robust: '全面排查公开结果，不合格承包商清退', aggressive: '全县食堂停业整顿一周',
      harmonious: '先整改不合格学校，余下限期自查', delay: '等复检结果出来再处理', member: 'viceSocial', ally: 'govOffice' });
  TEAM_MATTER_POOLS.citySecretary.push(
    { kind: 'city-cadre-training', title: '区县干部跨区交流', object: '干部交流',
      body: '{org}拟区县干部跨区交流方案，两个县委书记不愿放骨干，{head}担心项目断档。书记定交流名单。',
      robust: '按岗位匹配定名单，交接清单同步', aggressive: '书记点名交流，不走推荐',
      harmonious: '先交流副职，正职分批', delay: '交流先缓，等换届窗口', member: 'org', ally: 'head' },
    { kind: 'city-assessment', title: '区县考核排名口径', object: '考核排名',
      body: '区县考核排名要公布，末位县委书记来说明情况，{office}说指标口径有争议。公布还是内部通报，书记定。',
      robust: '排名与整改清单一并公布，口径公开', aggressive: '只公布前三，末位约谈不公开',
      harmonious: '先内部通报，整改后公布', delay: '排名先压着，年底再说', member: 'office', ally: 'deputySec' },
    { kind: 'city-party', title: '市直机关作风督查', object: '机关作风',
      body: '{org}督查市直机关作风，几个局长重业务轻作风，{superv}说巡视也点过。书记约谈尺度要定。',
      robust: '约谈排名靠后局长，整改上常委会汇报', aggressive: '作风考核一票否决业务评优',
      harmonious: '先提醒整改，再看下轮督查', delay: '等巡视整改一起抓', member: 'org', ally: 'superv' },
    { kind: 'city-united', title: '商会与民营经济座谈', object: '民营经济',
      body: '{united}组织商会座谈，企业反映账款拖欠与融资难，{head}说清欠要排队。书记表态分量最重。',
      robust: '清欠清单公示排序，融资对接专班跟进', aggressive: '当场承诺全额清欠',
      harmonious: '先清小额，大额分期', delay: '座谈先开，政策后出', member: 'united', ally: 'head' });
  TEAM_MATTER_POOLS.cityHead.push(
    { kind: 'city-metro', title: '轨道交通建设排序', object: '轨道建设',
      body: '轨道交通两条线争建设时序，沿线区县都来争，财政说债务空间只够一条。市长定排序，落选区县要安抚。',
      robust: '按客流与债务空间排序，落选的先做前期', aggressive: '两条同时上马，举债保进度',
      harmonious: '先建最急一段，余下分期', delay: '等省级规划批复再定', member: 'exec', ally: 'viceUrban' },
    { kind: 'city-hospital', title: '市级医院扩建选址', object: '医院扩建',
      body: '市级医院扩建选址两个方案争执，卫健委要新院区，财政说改造旧院区省钱。{viceSocial}请市长拍板。',
      robust: '按床位缺口与成本算账定选址，公示比选结果', aggressive: '直接定新院区，手续后补',
      harmonious: '先改造旧院区，新院区分期', delay: '选址先不定，等规划调整', member: 'viceSocial', ally: 'exec' },
    { kind: 'city-enterprise', title: '产业链龙头企业诉求', object: '龙头企业',
      body: '产业链龙头企业要扩产用地与能耗指标，{viceStanding}催市长答复，企业说邻市也在争取。',
      robust: '用地能耗清单化答复，能给的给足', aggressive: '全部承诺先留住企业',
      harmonious: '分期供地，与产值进度挂钩', delay: '等省级指标下来再答复', member: 'viceStanding', ally: 'exec' },
    { kind: 'city-urban-renewal', title: '老旧小区改造排序', object: '小区改造',
      body: '老旧小区改造资金只够一半社区，各区争排序，居民代表联名。市长定排序标准。',
      robust: '按房龄与安全隐患排序并公示', aggressive: '集中资金保示范片区',
      harmonious: '各区切分先保最急楼栋', delay: '等上级补助到账再排', member: 'viceUrban', ally: 'govOffice' });
  TEAM_MATTER_POOLS.provSecretary.push(
    { kind: 'prov-cadre', title: '地市主要领导梯队', object: '干部梯队',
      body: '{org}报地市主要领导梯队，几个市委书记年龄到线，接班人历练不足。{head}担心换人影响经济大盘。',
      robust: '梯队与历练岗位一并定，标准公开', aggressive: '书记直接点将接班',
      harmonious: '先交流历练再定梯队', delay: '等换届窗口再议', member: 'org', ally: 'head' },
    { kind: 'prov-assessment', title: '地市考核与排名公布', object: '考核排名',
      body: '地市考核排名要公布，末位市委书记来说明，{office}说指标口径有争议。书记定公布方式。',
      robust: '排名与整改清单一并公布', aggressive: '末位约谈不公开排名',
      harmonious: '先内部通报整改后公布', delay: '排名压到年底', member: 'office', ally: 'deputySec' },
    { kind: 'prov-party', title: '省直机关作风督查', object: '作风督查',
      body: '{superv}督查省直机关作风，几个厅局推诿扯皮被点名，厅局长托常委说明。书记定问责尺度。',
      robust: '点名通报并限期整改，整改上常委会', aggressive: '扩大问责面，厅局长一并处理',
      harmonious: '先约谈提醒给一个月', delay: '等巡视组来了再说', member: 'superv', ally: 'office' },
    { kind: 'prov-united', title: '民营经济与营商环境', object: '营商环境',
      body: '{united}报民营企业诉求：账款拖欠、检查太多、融资难。{head}说清欠要真金白银，书记表态定调。',
      robust: '清欠清单全省公示，检查合并减频', aggressive: '当场承诺全额清欠',
      harmonious: '先清小额大额分期', delay: '先调研再出政策', member: 'united', ally: 'head' });
  TEAM_MATTER_POOLS.provHead.push(
    { kind: 'prov-transfer', title: '省对市县转移支付公式', object: '转移支付',
      body: '转移支付公式要调整，财政困难地市来要倾斜，财政厅说公式一动全省重算。省长定公式，落选地市要安抚。',
      robust: '公式公开测算，困难地市保基本运转', aggressive: '按项目绩效分配，困难地市自己想办法',
      harmonious: '新老公式过渡两年', delay: '沿用旧公式明年再调', member: 'exec', ally: 'govOffice' },
    { kind: 'prov-industry', title: '重点产业链布局之争', object: '产业链布局',
      body: '两个地市争同一个产业链项目，{viceStanding}协调不动，企业等省政府定布局。定给谁，另一个市委书记要闹。',
      robust: '按产业基础与配套定布局，落选地市给替代项目', aggressive: '省长直接指定，不解释',
      harmonious: '产业链拆分两地协作', delay: '等企业自己选址', member: 'viceStanding', ally: 'exec' },
    { kind: 'prov-eco', title: '生态补偿横向转移', object: '生态补偿',
      body: '上游地市要生态补偿，下游地市说受益有限，财政厅拟了横向补偿方案。省长定补偿标准。',
      robust: '按水质与受益测算补偿，标准公开', aggressive: '省级财政全额兜底',
      harmonious: '先试点一个流域再推广', delay: '等国家补偿政策明确', member: 'viceUrban', ally: 'exec' },
    { kind: 'prov-education', title: '省属高校与学位布局', object: '高校布局',
      body: '省属高校扩招与校区建设争资金，{viceSocial}请省长定排序，几个地市争新校区落地。',
      robust: '按学科与就业排序，校区落地公开比选', aggressive: '资金全压双一流建设',
      harmonious: '先保扩招学位，校区分期', delay: '等教育部批复再定', member: 'viceSocial', ally: 'exec' });
  TEAM_MATTER_POOLS.townSecretary.push(
    { kind: 'town-cadre', title: '村书记后备人选', object: '村干部人选',
      body: '{org}报村书记后备名单，两个村现任书记不胜任但换人怕闹，{head}担心征地项目断档。',
      robust: '后备名单与考察同步，不胜任的按程序调整', aggressive: '书记直接定人，不走推荐',
      harmonious: '先派驻指导，观察一季再换', delay: '等换届时一并调整', member: 'org', ally: 'head' },
    { kind: 'town-assets', title: '村集体资产清查', object: '集体资产',
      body: '{superv}清查村集体资产，几个村低价出租被举报，村书记托人说明。镇委书记定问责尺度。',
      robust: '清查结果公示，低价合同依法纠正', aggressive: '全面冻结村级资产处置',
      harmonious: '先纠正最明显低价合同，余下限期整改', delay: '等县里审计来了再说', member: 'superv', ally: 'org' },
    { kind: 'town-assessment', title: '村级考核排名公布', object: '村级考核',
      body: '村级考核排名要公布，末位村书记来说明，{deputySec}说指标口径有争议。公布还是内部通报，书记定。',
      robust: '排名与整改清单一并公示', aggressive: '末位约谈不公开',
      harmonious: '先内部通报整改后公示', delay: '排名压到年底', member: 'deputySec', ally: 'org' },
    { kind: 'town-united', title: '集镇商户座谈诉求', object: '商户诉求',
      body: '{united}组织集镇商户座谈，反映摊位费与检查太多，{head}说镇财政靠这笔收入。书记表态定调。',
      robust: '摊位费公示排序，检查合并减频', aggressive: '当场承诺减免全部费用',
      harmonious: '先减免困难商户，余下分期', delay: '座谈先开，政策后出', member: 'united', ally: 'head' });
  TEAM_MATTER_POOLS.townHead.push(
    { kind: 'town-market', title: '集镇市场改造排序', object: '市场改造',
      body: '集镇市场改造资金只够一半摊位，商户争排序，{exec}催镇长定方案。先改哪段，落选商户要闹。',
      robust: '按安全隐患与人流排序并公示', aggressive: '集中资金保示范段',
      harmonious: '各段切分先保消防通道', delay: '等县里补助到账再改', member: 'exec', ally: 'viceSocial' },
    { kind: 'town-water', title: '农村供水管网维修', object: '供水维修',
      body: '几个村供水管网老化停水，村民联名反映，水利站要维修资金，镇财政吃紧。镇长定维修排序。',
      robust: '按停水户数排序抢修，资金调剂保供水', aggressive: '全镇管网一次更换，举债也要办',
      harmonious: '先抢修停水村，余下分期', delay: '等县水利局项目落地', member: 'exec', ally: 'viceSocial' },
    { kind: 'town-enterprise', title: '乡镇企业用地诉求', object: '企业用地',
      body: '乡镇企业扩产要用集体建设用地，村里要高价，{exec}协调不动。镇长不定，企业要外迁。',
      robust: '用地价格评估公示，村企当面定协议', aggressive: '镇政府直接定价征地',
      harmonious: '先租后征，分期扩产', delay: '等土地政策明朗再谈', member: 'exec', ally: 'deputySec' },
    { kind: 'town-school', title: '乡村学校撤并争议', object: '学校撤并',
      body: '乡村学校生源不足要撤并，家长联名反对，{viceSocial}说不撤师资浪费。镇长定撤并与校车方案。',
      robust: '撤并与校车接送一并定，家长代表参与', aggressive: '直接撤并，学生转镇中心校',
      harmonious: '先保留低年级，高年级撤并', delay: '维持现状，明年再议', member: 'viceSocial', ally: 'exec' });
  TEAM_MATTER_POOLS.streetSecretary.push(
    { kind: 'street-cadre', title: '社区书记后备人选', object: '社区人选',
      body: '{deputySec}报社区书记后备名单，两个社区现任书记不胜任但换人怕闹，{head}担心物业纠纷断档。',
      robust: '后备名单与考察同步，不胜任的按程序调整', aggressive: '书记直接定人',
      harmonious: '先派驻指导观察一季', delay: '等换届一并调整', member: 'deputySec', ally: 'head' },
    { kind: 'street-assets', title: '社区账目公开督查', object: '社区账目',
      body: '{superv}督查社区账目公开，几个社区走过场被举报，社区书记托人说明。工委书记定问责尺度。',
      robust: '账目公开逐项核，问题社区整改公示', aggressive: '全面冻结社区经费',
      harmonious: '先整改最明显社区，余下限期', delay: '等区纪委来了再说', member: 'superv', ally: 'deputySec' },
    { kind: 'street-assessment', title: '社区考核排名公布', object: '社区考核',
      body: '社区考核排名要公布，末位社区书记来说明，{deputySec}说指标口径有争议。公布还是内部通报，书记定。',
      robust: '排名与整改清单一并公示', aggressive: '末位约谈不公开',
      harmonious: '先内部通报整改后公示', delay: '排名压到年底', member: 'deputySec', ally: 'npc' },
    { kind: 'street-units', title: '辖区单位共建座谈', object: '辖区共建',
      body: '辖区单位座谈，单位反映街道摊派任务多，社区盼单位开放资源。{head}说共建要真金白银，书记定调。',
      robust: '共建清单双向认领，摊派任务合并减频', aggressive: '当场承诺取消全部摊派',
      harmonious: '先开放停车与场地，余下分步', delay: '座谈先开，清单后定', member: 'head', ally: 'deputySec' });
  TEAM_MATTER_POOLS.streetHead.push(
    { kind: 'street-elevator', title: '加装电梯排序争议', object: '加装电梯',
      body: '加装电梯资金只够一半楼栋，居民争排序，低层补偿谈不拢。{exec}催主任定排序标准。',
      robust: '按老人比例与表决率排序并公示', aggressive: '集中资金保示范小区',
      harmonious: '各小区切分先保最急楼栋', delay: '等区里补助到账再排', member: 'exec', ally: 'viceSocial' },
    { kind: 'street-property', title: '物业费调价听证', object: '物业调价',
      body: '物业公司要涨物业费，业主联名反对，{viceUrban}说不涨物业要撤场。主任定听证与调价幅度。',
      robust: '听证公开成本，调价与服务标准挂钩', aggressive: '直接否决调价，物业撤场街道接管',
      harmonious: '先小幅调价，服务达标再议', delay: '维持原价，拖到合同到期', member: 'viceUrban', ally: 'exec' },
    { kind: 'street-market', title: '商圈秩序整治排序', object: '商圈秩序',
      body: '商圈占道经营整治，商户与居民对立，{exec}主张集中整治，商户说生计受影响。主任定整治尺度。',
      robust: '划定疏导区，整治与疏导同步', aggressive: '全面清理占道，不留疏导区',
      harmonious: '先整治消防通道，余下分步', delay: '等区城管联合行动', member: 'exec', ally: 'viceUrban' },
    { kind: 'street-elderly', title: '社区养老助餐点布局', object: '养老助餐',
      body: '社区养老助餐点要布局，老人盼就近，运营方说点位太散亏本。{viceSocial}请主任定点位与补贴。',
      robust: '按老人密度布点，补贴与就餐量挂钩', aggressive: '每个社区都设点，财政兜底',
      harmonious: '先设中心点，余下送餐覆盖', delay: '等区民政局统一布局', member: 'viceSocial', ally: 'exec' });
  TEAM_MATTER_POOLS.chairman.push(
    { kind: 'chairman-cadre', title: '省部级干部梯队布局', object: '干部梯队',
      body: '{org}报省部级干部梯队，几个省份与部委主要领导年龄到线，接班人历练不足。主席定梯队与历练岗位。',
      robust: '梯队与历练岗位一并定，标准公开', aggressive: '主席直接点将接班',
      harmonious: '先交流历练再定梯队', delay: '等换届窗口再议', member: 'org', ally: 'office' },
    { kind: 'chairman-assessment', title: '省份考核排名口径', object: '考核排名',
      body: '省份考核排名要通报，末位省委书记来说明，{office}说指标口径有争议。主席定通报方式。',
      robust: '排名与整改清单一并通报', aggressive: '末位约谈不通报排名',
      harmonious: '先内部通报整改后公开', delay: '排名压到年底', member: 'office', ally: 'superv' },
    { kind: 'chairman-party', title: '中央机关作风督查', object: '作风督查',
      body: '{superv}督查中央机关作风，几个部委推诿扯皮被点名，部长托常委说明。主席定问责尺度。',
      robust: '点名通报限期整改，整改上会汇报', aggressive: '扩大问责面，部长一并处理',
      harmonious: '先约谈提醒给一个月', delay: '等巡视组来了再说', member: 'superv', ally: 'office' },
    { kind: 'chairman-united', title: '民营经济座谈定调', object: '民营经济',
      body: '{united}报民营企业诉求：账款拖欠、融资难、检查多。{premier}说清欠要真金白银，主席表态定调。',
      robust: '清欠清单全国公示，检查合并减频', aggressive: '当场承诺全额清欠',
      harmonious: '先清小额大额分期', delay: '先调研再出政策', member: 'united', ally: 'premier' });
  TEAM_MATTER_POOLS.premier.push(
    { kind: 'premier-transfer', title: '中央对地方转移支付公式', object: '转移支付',
      body: '转移支付公式要调整，财政困难省份来要倾斜，财政部说公式一动全国重算。总理定公式。',
      robust: '公式公开测算，困难省份保基本运转', aggressive: '按绩效分配，困难省份自想办法',
      harmonious: '新老公式过渡两年', delay: '沿用旧公式明年再调', member: 'vp1', ally: 'govSecGen' },
    { kind: 'premier-industry', title: '重点产业链全国布局', object: '产业链布局',
      body: '两个省份争同一个产业链项目，{vp2}协调不动，企业等政务院定布局。定给谁，另一个省委书记要闹。',
      robust: '按产业基础定布局，落选省份给替代项目', aggressive: '总理直接指定',
      harmonious: '产业链拆分两省协作', delay: '等企业自己选址', member: 'vp2', ally: 'vp1' },
    { kind: 'premier-eco', title: '流域生态补偿标准', object: '生态补偿',
      body: '上游省份要生态补偿，下游说受益有限，财政部拟横向补偿方案。总理定补偿标准。',
      robust: '按水质与受益测算，标准公开', aggressive: '中央财政全额兜底',
      harmonious: '先在一个流域推开，核验后再扩', delay: '等立法明确再定', member: 'vp3', ally: 'vp1' },
    { kind: 'premier-education', title: '高校与学位全国布局', object: '高校布局',
      body: '高校扩招与校区建设争资金，{vp4}请总理定排序，几个省份争新校区落地。',
      robust: '按学科与就业排序，公开比选', aggressive: '资金全压双一流',
      harmonious: '先保扩招学位校区分期', delay: '等教育部批复', member: 'vp4', ally: 'vp1' });
  MEETING_TOPICS.push(
    { key: 'cadre-training', domain: 'personnel', meeting: 'party', title: '年轻干部挂职与梯队', risk: 46,
      body: '组织部报年轻干部挂职名单与后备梯队，部门主官不愿放骨干，乡镇盼着人下去。' },
    { key: 'party-building', domain: 'personnel', meeting: 'party', title: '软弱涣散组织整顿', risk: 52,
      body: '几个基层组织软弱涣散，书记不胜任但换人怕闹，集体资产也有问题要清查。' },
    { key: 'assessment-system', domain: 'reform', meeting: 'party', title: '年度考核指标定版', risk: 50,
      body: '考核指标要定版，部门都想塞自己的工作，乡镇反映指标太多负担重。' },
    { key: 'united-work', domain: 'reform', meeting: 'party', title: '民营企业诉求清单', risk: 48,
      body: '民营企业座谈诉求清单：账款拖欠、检查太多、融资难，兑现要真金白银。' },
    { key: 'gov-service', domain: 'livelihood', meeting: 'gov', title: '政务服务提质方案', risk: 44,
      body: '政务大厅排队投诉集中，窗口人手与流程改造要上常务会定增员与时限。' },
    { key: 'medical-fund', domain: 'fiscal', meeting: 'gov', title: '医保基金运行与控费', risk: 60,
      body: '医保基金支出增速超收入，控费与保待遇平衡要上常务会定清单。' },
    { key: 'housing-delivery', domain: 'stability', meeting: 'gov', title: '保交楼项目处置', risk: 68,
      body: '停工房地产项目购房户联名上访，保交楼贷款与政府协调边界要上会定。' },
    { key: 'food-safety', domain: 'emergency', meeting: 'gov', title: '校园食品安全整治', risk: 62,
      body: '学校食堂抽检不合格被曝光，全面排查与承包商清退要上常务会定。' });
  CITY_MEETING_TOPICS.push(
    { key: 'city-cadre-training', domain: 'personnel', meeting: 'party', title: '区县干部跨区交流', risk: 50,
      body: '区县干部跨区交流方案，县委书记不愿放骨干，市长担心项目断档。' },
    { key: 'city-assessment', domain: 'reform', meeting: 'party', title: '区县考核排名公布', risk: 54,
      body: '区县考核排名公布方式有争议，末位县委书记来说明情况。' },
    { key: 'city-party', domain: 'discipline', meeting: 'party', title: '市直机关作风督查', risk: 56,
      body: '市直机关作风督查点名几个局长重业务轻作风，问责尺度要上常委会。' },
    { key: 'city-united', domain: 'reform', meeting: 'party', title: '商会座谈诉求清单', risk: 48,
      body: '商会座谈诉求：账款拖欠与融资难，清欠排序要上常委会定调。' },
    { key: 'city-metro', domain: 'project', meeting: 'gov', title: '轨道交通建设排序', risk: 66,
      body: '轨道交通两条线争建设时序，债务空间只够一条，沿线区县都来争。' },
    { key: 'city-hospital', domain: 'livelihood', meeting: 'gov', title: '市级医院扩建选址', risk: 58,
      body: '市级医院扩建选址两方案争执，新院区与旧院区改造比选要上常务会。' },
    { key: 'city-renewal', domain: 'livelihood', meeting: 'gov', title: '老旧小区改造排序', risk: 52,
      body: '老旧小区改造资金只够一半社区，排序标准要上常务会公示。' },
    { key: 'city-enterprise', domain: 'project', meeting: 'gov', title: '产业链龙头企业诉求', risk: 60,
      body: '龙头企业扩产用地与能耗指标诉求清单，邻市也在争取企业落地。' });
  PROVINCE_MEETING_TOPICS.push(
    { key: 'prov-cadre-training', domain: 'personnel', meeting: 'party', title: '地市干部梯队与交流', risk: 52,
      body: '地市主要领导梯队与跨市交流方案，市委书记不愿放骨干。' },
    { key: 'prov-assessment', domain: 'reform', meeting: 'party', title: '地市考核排名通报', risk: 56,
      body: '地市考核排名通报方式有争议，末位市委书记来说明。' },
    { key: 'prov-party', domain: 'discipline', meeting: 'party', title: '省直机关作风督查', risk: 58,
      body: '省直机关作风督查点名几个厅局推诿扯皮，问责尺度要上常委会。' },
    { key: 'prov-united', domain: 'reform', meeting: 'party', title: '民营经济诉求清单', risk: 50,
      body: '民营企业诉求：账款拖欠、检查多、融资难，清欠要全省公示排序。' },
    { key: 'prov-transfer', domain: 'fiscal', meeting: 'gov', title: '转移支付公式调整', risk: 64,
      body: '省对市县转移支付公式调整，困难地市要倾斜，公式一动全省重算。' },
    { key: 'prov-industry', domain: 'project', meeting: 'gov', title: '重点产业链布局', risk: 66,
      body: '两个地市争同一产业链项目，布局定给谁要上常务会。' },
    { key: 'prov-eco', domain: 'reform', meeting: 'gov', title: '生态补偿横向转移', risk: 54,
      body: '上下游地市生态补偿标准争议，横向补偿方案要上常务会。' },
    { key: 'prov-education', domain: 'livelihood', meeting: 'gov', title: '省属高校布局与学位', risk: 52,
      body: '省属高校扩招与校区建设争资金，几个地市争新校区落地。' });
  CENTRAL_MEETING_TOPICS.push(
    { key: 'cen-cadre-training', domain: 'personnel', meeting: 'bureau', title: '省部级干部梯队布局', risk: 56,
      body: '省部级干部梯队与历练岗位方案，几个省份部委主要领导年龄到线。' },
    { key: 'cen-assessment', domain: 'reform', meeting: 'bureau', title: '省份考核排名通报', risk: 58,
      body: '省份考核排名通报方式有争议，末位省委书记来说明。' },
    { key: 'cen-party', domain: 'discipline', meeting: 'bureau', title: '中央机关作风督查', risk: 60,
      body: '中央机关作风督查点名几个部委推诿扯皮，问责尺度要上会。' },
    { key: 'cen-united', domain: 'reform', meeting: 'party', title: '民营经济座谈定调', risk: 52,
      body: '民营企业诉求清单：账款拖欠、融资难、检查多，清欠要全国公示。' },
    { key: 'cen-transfer', domain: 'fiscal', meeting: 'gov', title: '转移支付公式调整', risk: 66,
      body: '中央对地方转移支付公式调整，困难省份要倾斜，公式一动全国重算。' },
    { key: 'cen-industry', domain: 'project', meeting: 'gov', title: '重点产业链全国布局', risk: 68,
      body: '两个省份争同一产业链项目，全国布局定给谁要上常务会。' },
    { key: 'cen-eco', domain: 'reform', meeting: 'gov', title: '流域生态补偿标准', risk: 56,
      body: '上下游省份生态补偿标准争议，横向补偿方案要上常务会。' },
    { key: 'cen-education', domain: 'livelihood', meeting: 'gov', title: '高校布局与学位供给', risk: 54,
      body: '高校扩招与校区建设争资金，几个省份争新校区落地。' },
    { key: 'cen-cadre-exchange', domain: 'personnel', meeting: 'party', title: '中央与地方干部交流', risk: 54,
      body: '中央与地方干部交流方案，部委不愿放骨干，省份盼着换血。' });
  TOWN_MEETING_TOPICS.push(
    { key: 'town-cadre', domain: 'personnel', meeting: 'party', title: '村书记后备人选', risk: 50,
      body: '村书记后备名单与不胜任调整，换人怕闹、项目怕断档。' },
    { key: 'town-assets', domain: 'discipline', meeting: 'party', title: '村集体资产清查', risk: 56,
      body: '村集体资产清查发现低价出租，问责与合同纠正要上镇委会议。' },
    { key: 'town-assessment', domain: 'reform', meeting: 'party', title: '村级考核排名公布', risk: 48,
      body: '村级考核排名公布方式有争议，末位村书记来说明。' },
    { key: 'town-united', domain: 'reform', meeting: 'party', title: '集镇商户诉求清单', risk: 46,
      body: '集镇商户诉求：摊位费与检查太多，减免要镇财政真金白银。' },
    { key: 'town-market', domain: 'project', meeting: 'gov', title: '集镇市场改造排序', risk: 52,
      body: '集镇市场改造资金只够一半摊位，排序标准要上镇长办公会。' },
    { key: 'town-water', domain: 'livelihood', meeting: 'gov', title: '农村供水管网维修', risk: 58,
      body: '几个村供水管网老化停水，维修排序与资金调剂要上会定。' },
    { key: 'town-enterprise', domain: 'project', meeting: 'gov', title: '乡镇企业用地诉求', risk: 56,
      body: '乡镇企业扩产用地价格谈不拢，企业说要外迁。' },
    { key: 'town-school', domain: 'livelihood', meeting: 'gov', title: '乡村学校撤并方案', risk: 54,
      body: '乡村学校撤并与校车接送方案，家长联名反对撤并。' });
  STREET_MEETING_TOPICS.push(
    { key: 'street-cadre', domain: 'personnel', meeting: 'party', title: '社区书记后备人选', risk: 50,
      body: '社区书记后备名单与不胜任调整，换人怕闹、纠纷怕断档。' },
    { key: 'street-assets', domain: 'discipline', meeting: 'party', title: '社区账目公开督查', risk: 54,
      body: '社区账目公开督查发现走过场，问责尺度要上工委会。' },
    { key: 'street-assessment', domain: 'reform', meeting: 'party', title: '社区考核排名公布', risk: 48,
      body: '社区考核排名公布方式有争议，末位社区书记来说明。' },
    { key: 'street-units', domain: 'reform', meeting: 'party', title: '辖区单位共建清单', risk: 46,
      body: '辖区单位共建清单双向认领，摊派任务合并减频要上工委会。' },
    { key: 'street-elevator2', domain: 'livelihood', meeting: 'gov', title: '加装电梯排序标准', risk: 52,
      body: '加装电梯资金只够一半楼栋，排序标准与低层补偿要上主任办公会。' },
    { key: 'street-property', domain: 'stability', meeting: 'gov', title: '物业费调价听证', risk: 56,
      body: '物业费调价听证，业主联名反对，不涨物业要撤场。' },
    { key: 'street-market', domain: 'emergency', meeting: 'gov', title: '商圈秩序整治尺度', risk: 54,
      body: '商圈占道经营整治与疏导区划定，商户与居民对立。' },
    { key: 'street-elderly', domain: 'livelihood', meeting: 'gov', title: '养老助餐点布局', risk: 48,
      body: '社区养老助餐点布局与补贴标准，运营方说点位太散亏本。' });
  var GRASSROOTS_LINE_OBJECTS = {
    org: { town: ['村干部后备名单', '软弱涣散村整顿人选', '村级换届资格审查', '组织成员发展名额分配'],
      street: ['社区书记后备名单', '网格支部书记人选', '社区换届资格审查', '组织成员发展名额分配'],
      actor: '村/社区干部与成员代表', opponent: '宗族能人与老书记', act: '核人选资格与程序' },
    prop: { town: ['村级广播与宣传栏口径', '集镇舆情苗头处置', '文明村创建排序', '农家书屋开放安排'],
      street: ['社区宣传栏口径', '商圈舆情苗头处置', '文明社区创建排序', '社区活动室开放安排'],
      actor: '居民与自媒体账号', opponent: '传谣账号与商户', act: '定口径并核实事实' },
    culture: { town: ['村文化广场活动安排', '非遗展演场地排序', '农家书屋图书更新', '集镇文艺演出秩序'],
      street: ['社区文化活动安排', '辖区文艺演出秩序', '社区图书室开放', '商圈文化活动审批'],
      actor: '文艺队伍与居民', opponent: '占场队伍', act: '排场地与时段' },
    superv: { town: ['村集体资产出租账目', '低保名单人情分线索', '扶贫车间补贴虚报线索', '村级工程验收账目'],
      street: ['社区救助初审人情分线索', '社区账目公开走过场', '物业维修资金使用账目', '网格员考勤造假线索'],
      actor: '举报群众', opponent: '涉事村/社区干部', act: '查账目与责任' },
    united: { town: ['民营企业主座谈诉求', '民族村道路修缮排序', '宗教活动场所安全整改', '新阶层人士联谊安排'],
      street: ['商圈民营商户诉求', '民族居民服务站点安排', '宗教活动场所安全整改', '新阶层人士联谊安排'],
      actor: '民营企业主与代表人士', opponent: '拖欠账款单位', act: '协调诉求与政策兑现' },
    pub: { town: ['集镇治安巡逻排班', '村级矛盾纠纷调解', '反诈宣传入户安排', '重点人员走访责任'],
      street: ['商圈治安巡逻排班', '小区矛盾纠纷调解', '反诈宣传入户安排', '重点人员走访责任'],
      actor: '辖区居民', opponent: '纠纷双方', act: '定巡逻与调解责任' },
    polaff: { town: ['信访积案包案化解', '村级网格矛盾排查', '执法队与村干部配合', '重点群体稳控责任'],
      street: ['信访积案包案化解', '社区网格矛盾排查', '联合执法配合安排', '重点群体稳控责任'],
      actor: '信访群众', opponent: '推诿的责任单位', act: '定包案与化解时限' },
    justice: { town: ['村级调解协议履行', '法律援助入户名额', '社区矫正对象走访', '村规民约合法性把关'],
      street: ['小区调解协议履行', '法律援助入户名额', '社区矫正对象走访', '居民公约合法性把关'],
      actor: '纠纷当事人', opponent: '拒绝履行的另一方', act: '核协议与救济渠道' },
    agri: { town: ['粮食补贴名单复核', '高标准农田管护责任', '宅基地审批排序', '村集体资产发包'],
      street: ['城郊菜地补贴复核', '集体资产发包', '农贸市场摊位排序', '城郊耕地保护巡查'],
      actor: '种粮农户与村集体', opponent: '争地农户', act: '核名单与发包程序' },
    water: { town: ['河道清淤段落排序', '灌溉水费收缴', '防汛物资村级储备', '饮水工程管护责任'],
      street: ['内河清淤段落排序', '防汛物资社区储备', '供水管网抢修协调', '低洼小区排水安排'],
      actor: '沿河村民/居民', opponent: '争先清淤的村/社区', act: '排段落与出资责任' },
    dev: { town: ['集镇项目立项排序', '扶贫车间订单续约', '小商户扶持政策兑现', '镇域产业项目选址'],
      street: ['商圈改造项目排序', '小商户扶持政策兑现', '辖区企业服务清单', '菜市场升级选址'],
      actor: '入驻企业与商户', opponent: '争项目村/社区', act: '排项目与兑现条件' },
    housing: { town: ['集镇危房排查排序', '村道与路灯维修排序', '自建房安全鉴定', '集镇市场改造分摊'],
      street: ['老旧小区改造排序', '加装电梯出资协调', '物业撤场接管安排', '消防通道堵塞整治'],
      actor: '住户与商户', opponent: '物业与施工方', act: '排改造顺序与出资' },
    mca: { town: ['低保复核清退名单', '敬老院床位排序', '退役军人优抚走访', '困境儿童结对帮扶'],
      street: ['救助初审复核名单', '独居老人结对帮扶', '退役军人优抚走访', '社区养老助餐排序'],
      actor: '困难群众与退役军人', opponent: '关系户与经办干部', act: '核名单与帮扶责任' },
    edu: { town: ['村小撤并与校车路线', '留守儿童托管安排', '幼儿园学位排序', '校园周边秩序整治'],
      street: ['社区幼儿园学位排序', '托管机构秩序整治', '校园周边占道整治', '青少年活动场地安排'],
      actor: '家长与学生', opponent: '争学位家庭', act: '排学位与接送责任' },
    health: { town: ['村卫生室药品储备', '慢病随访名单复核', '医保报销入户宣传', '敬老院防疫安排'],
      street: ['社区卫生站药品储备', '慢病随访名单复核', '医保报销入户宣传', '养老助餐点防疫安排'],
      actor: '慢病患者与老人', opponent: '缺药卫生室/站', act: '核名单与药品调配' },
    mem: { town: ['小作坊消防隐患整改', '森林防火巡查排班', '秸秆禁烧巡查责任', '防汛应急物资储备'],
      street: ['九小场所消防隐患整改', '老旧小区消防通道整治', '防汛应急物资储备', '燃气隐患入户排查'],
      actor: '作坊业主与居民', opponent: '拒整改业主', act: '定整改时限与停产边界' },
    transport: { town: ['村道硬化排序', '危桥限行与维修', '客运班线停靠安排', '集镇停车秩序'],
      street: ['小区周边停车秩序', '公交站点迁移协调', '商圈货运装卸时段', '背街小巷通行整治'],
      actor: '出行村民/居民', opponent: '争路村/商户', act: '排维修顺序与通行规则' },
    hrss: { town: ['公益性岗位名单排序', '脱贫户就业对接', '欠薪线索入户核实', '养老保险参保动员'],
      street: ['公益性岗位名单排序', '失业人员就业对接', '欠薪线索入户核实', '养老保险参保动员'],
      actor: '就业困难人员', opponent: '拖欠工资企业', act: '核名单与对接岗位' },
    office: { town: ['镇委会议议题排期', '村级督查清单合并', '文件流转与值班安排', '考核材料口径统一'],
      street: ['工委会议议题排期', '社区督查清单合并', '文件流转与值班安排', '考核材料口径统一'],
      actor: '各办公室与村/社区', opponent: '重复报送的条线', act: '排议程并合并清单' },
    npc: { town: ['代表建议办理排序', '民代会监督议题选择', '代表联络站活动安排', '村级事务公开督查'],
      street: ['代表建议办理排序', '辖区监督议题选择', '代表联络站活动安排', '社区事务公开督查'],
      actor: '人大代表与居民', opponent: '办理拖延单位', act: '排办理顺序与督查节点' },
    fin: { town: ['村级运转经费分配', '镇财政保运转排序', '惠农补贴拨付复核', '村级债务化解排序'],
      street: ['社区运转经费分配', '街道经费保运转排序', '惠民补贴拨付复核', '商圈管理经费分担'],
      actor: '村/社区书记', opponent: '争经费单位', act: '核账目与拨付顺序' },
    govOffice: { town: ['镇政府督办清单合并', '热线工单分派复核', '会议决定落实跟踪', '政务公开栏目更新'],
      street: ['街道督办清单合并', '热线工单分派复核', '会议决定落实跟踪', '政务公开栏目更新'],
      actor: '反映问题群众', opponent: '推诿办理单位', act: '分派工单并跟踪落实' }
  };
  var GRASSROOTS_FORMS = [
    { kind: 'roster', tail: '名单公示后有人举报关系户，县里下月抽查。',
      robust: '逐户复核名单并公示，举报线索一并核清', aggressive: '先停争议名单，申诉后再恢复',
      harmonious: '先保无争议部分，争议户限期补证', delay: '名单先维持，等抽查来了再说' },
    { kind: 'funding', tail: '钱只够办一半，各村/社区都来争排序。',
      robust: '按受益人数与风险排序，先办最急一半', aggressive: '集中资金保一个点，其余明年再说',
      harmonious: '各点分摊先行，缺口报县里争取', delay: '等县里拨款到账再排' },
    { kind: 'complaint', tail: '群众联名反映两次，再拖要去县里上访。',
      robust: '到现场核清诉求，当场定责任与时限', aggressive: '通报责任单位，限期整改并问责',
      harmonious: '先解决无争议诉求，争议部分协商', delay: '先登记安抚，等风向过了再办' },
    { kind: 'deadline', tail: '县里考核节点在月底，材料与现场对不上。',
      robust: '按现场实数上报，缺口写清整改时限', aggressive: '连夜补齐材料，责任人现场督办',
      harmonious: '先报已完成部分，剩余申请延期', delay: '按材料口径上报，现场以后再补' },
    { kind: 'dispute', tail: '双方各执一词，村/社区干部怕得罪人不敢定。',
      robust: '把双方叫到一起核证据，当场定调解方案', aggressive: '按规定直接裁定，不服走救济渠道',
      harmonious: '先分开谈，再定分期履行方案', delay: '让双方冷静冷静，下月再调' },
    { kind: 'staffing', tail: '经办人手不够，活压到一个人头上已两周。',
      robust: '临时抽人补位，先保最急环节不断档', aggressive: '砍掉非急事项，人手全压这一件',
      harmonious: '村/社区干部轮班协助，分段推进', delay: '按现有节奏慢慢办，逾期再解释' }
  ];
  GRASSROOTS_FORMS.push(
    { kind: 'inspection', tail: '县里下月来督查，记录与现场对不上。',
      robust: '逐项自查整改，问题清单先报镇里/街道', aggressive: '连夜补齐记录，责任人现场督办',
      harmonious: '先销无争议问题，争议项写明时限', delay: '等督查组提了再整改' },
    { kind: 'budget-cut', tail: '经费要压减两成，村/社区都说砍了就停摆。',
      robust: '保刚性砍低效，压减清单公示排序', aggressive: '一分不砍，缺口报县里追加',
      harmonious: '先砍一半，余下用结余过渡', delay: '经费先冻结，等拨款到账' },
    { kind: 'personnel', tail: '经办人要调整，换人怕断档，不换怕积弊。',
      robust: '交接清单定清再换人，节点不断档', aggressive: '力保现任干完，责任我担',
      harmonious: '先派副职主持，考察后再定', delay: '暂不表态，等组织方案' },
    { kind: 'emergency', tail: '突发舆情，群众联名反映，拖久了要升级。',
      robust: '到现场核清诉求，当场定责任与时限', aggressive: '先查造谣源头，再回应诉求',
      harmonious: '先办最集中诉求，余下逐件答复', delay: '先不回应，等热度过去' });
  function dualOpenCounts(core, profile) {
    var counts = { line: 0, team: 0, cross: 0 };
    openMatters(core).forEach(function (m) {
      /* 任职切换后旧座位未结事项不占新座位配比，否则首月装不满箱。 */
      if (m.seatProfileId && m.seatProfileId !== profile.id) return;
      counts[MC.identityClassOf(core, m)] += 1;
    });
    return counts;
  }
  MC.dualOpenCounts = dualOpenCounts;
  function dualMatterOptions(object, robust, aggressive, harmonious, delay, memberRole, allyRole) {
    return teamOptions('member', { object: object, robust: robust, aggressive: aggressive,
      harmonious: harmonious, delay: delay,
      robustTeam: memberRole ? [{ role: memberRole, delta: 2 }] : [],
      aggressiveTeam: memberRole ? [{ role: memberRole, delta: -3 }] : [],
      harmoniousTeam: memberRole ? [{ role: memberRole, delta: 3 }] : [],
      delayTeam: memberRole ? [{ role: memberRole, delta: -2 }] : [] });
  }
  function createGrassrootsLineMatter(core, profile, dual, seq) {
    var month = Math.max(1, core.month || 1);
    /* 基层条线按生涯已用账选线/对象/形态/落点组合，平调换镇街
     * 不把同一组合原样再出一遍；画像积压高时投诉/积压形态加权。 */
    var ppGrass = MC.placeProfileFor(profile);
    var line = pickCareer(core, dual.lines, function (l) {
      return { kind: 'grass-line:' + l, topic: 'grass-line|' + l }; }, { record: true, placeSeed: ppGrass.place }) || dual.primaryLine;
    var spec = GRASSROOTS_LINE_OBJECTS[line] || GRASSROOTS_LINE_OBJECTS.mca;
    var objects = spec[dual.teamKind] || spec.town;
    var object = pickCareer(core, objects, function (o) {
      return { kind: 'grass-object:' + line, topic: line + '|' + o }; }, { record: true, placeSeed: ppGrass.place });
    var form = pickCareer(core, GRASSROOTS_FORMS, function (f) {
      return { kind: 'grass-form:' + f.kind, topic: line + '|' + object + ':' + f.kind, form: f.kind };
    }, { record: true, placeSeed: ppGrass.place, affinityFn: function (f) {
      return placeAffinity(ppGrass, f.kind === 'complaint' ? 'petition' :
        f.kind === 'funding' ? 'fiscal' : f.kind); } });
    var places = MC.variantPlacesFor(core, profile);
    var place = pickCareer(core, places, function (pl) {
      return { kind: 'grass-place:' + dual.teamKind, topic: 'grass-place|' + pl + '|' + object }; }, { record: true });
    var seedId = 'dual-grass-' + dual.role + '-' + line + '-' + month + '-' + seq;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var localWord = dual.teamKind === 'town' ? '村' : '社区';
    var roster0 = MC.grassrootsCadresFor(core, profile);
    var cadre0 = roster0 ? roster0.cadres.filter(function (c) {
      return c.unit === place; })[0] || pickCadre(core, profile) : null;
    var actorText = spec.actor.replace(/村\/社区/g, localWord);
    var opponentText = spec.opponent.replace(/村\/社区/g, localWord);
    var tailText = form.tail.replace(/村\/社区/g, localWord);
    var matter = MC.createMatter(core, {
      seedId: seedId, title: object + '：' + place + '要定排序',
      body: (cadre0 ? cadre0.title + cadre0.name + '报来：' : '') +
        place + object + '卡在' + spec.act + '上，' + actorText + '等着答复，' +
        opponentText + '不认账。' + tailText +
        (cadre0 ? cadre0.name + '的诉求是' + cadre0.appeal + '，' + cadre0.trait + '。' : ''),
      source: 'dual-grassroots-line', identityClass: 'line', dualRole: dual.role,
      portfolioLine: line, kind: 'matter', weight: 2,
      urgency: 74 + Math.floor(hash(seedId) * 16), impact: 58 + Math.floor(hash(seedId + 'i') * 22),
      seatProfileId: profile.id,
      seat: { line: line, band: profile.band, kind: 'deputy', scope: profile.scope },
      seedLine: line, inboxSourceKind: 'dual-line', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'affected-group', name: actorText }, { role: 'counterparty', name: opponentText }]
        .concat(cadre0 ? [{ role: 'grassroots-cadre', name: cadre0.title + cadre0.name }] : []),
      grassroots: cadre0 ? { cadreId: cadre0.id, cadreName: cadre0.name,
        cadreTitle: cadre0.title, unit: cadre0.unit, form: 'line-matter',
        rosterKey: roster0.key } : null,
      context: { object: object, opponent: opponentText, resource: spec.act,
        sticking: tailText, deadlineText: '本月内', decisionObject: object + '怎么定', form: form.kind },
      complication: place, place: ppGrass.place,
      options: dualMatterOptions(object, form.robust, form.aggressive, form.harmonious, form.delay)
    });
    /* 基层条线事务与本口长项目联动，否则项目只靠自动推进、条线账为零。 */
    MC.ensureGrassrootsLineProjects(core, profile, dual);
    var gpId = 'grassroots-' + dual.teamKind + '-' + dual.primaryLine + '-' + (seq % 2 + 1);
    var gpFx = { robust: { progress: 1, quality: 5, legitimacy: 3, support: 3, momentum: 4 },
      aggressive: { progress: 4, quality: -4, legitimacy: -5, support: -4, debt: 6, risk: 6, momentum: 5 },
      harmonious: { progress: 0, quality: 3, legitimacy: 2, support: 3, momentum: 2 },
      delay: { progress: -2, quality: -5, legitimacy: -4, support: -5, risk: 5, momentum: -8 } };
    (matter.options || []).forEach(function (o) {
      if (gpFx[o.strategy]) o.effects.project = Object.assign({ id: gpId }, gpFx[o.strategy]);
    });
    recordRepetition(core, matter);
    return matter;
  }
  MC.ensureGrassrootsLineProjects = function (core, profile, dual) {
    var line = dual.primaryLine;
    var spec = GRASSROOTS_LINE_OBJECTS[line] || GRASSROOTS_LINE_OBJECTS.mca;
    var objects = spec[dual.teamKind] || spec.town;
    var place = dual.teamKind === 'town' ? '临湖镇' : '临湖街道';
    return [0, 1].map(function (i) {
      var id = 'grassroots-' + dual.teamKind + '-' + line + '-' + (i + 1);
      var p = project(core, id);
      if (!p) {
        p = MC.newProject(id, place + objects[i % objects.length] + '提质', 18 - i * 2, line, dual.teamKind);
        Object.assign(p, { progress: 16 - i * 4, quality: 57 - i, legitimacy: 59 - i,
          support: 55 - i, risk: 15 + i, momentum: 58 - i * 3 });
        p.ownerName = dual.teamKind === 'town' ? '镇政府与各村' : '街道办事处与各社区';
        p.beneficiaries = spec.actor; p.responsibility = 0.42 - i * 0.04;
        p.nodeActions = ['按节点推进并公开排序口径', '收缩范围先保最急村/社区',
          '加码抢进度并接受反弹', '暂停等待县里口径'];
        p.evaluation = '基层受益反馈与县级考核核验'; p.redlines = ['虚报完成', '关系户优先', '瞒报风险'];
        p.verifiedMilestones = []; p.achievementAccount = 'line';
        p.verifiedProgress = p.progress || 0;
        p.postValueFactor = MC.postValueFactor(profile);
        p.postValueSignal = MC.postValueSignal(profile);
        core.projects.push(p);
      }
      return p;
    });
  };
  function dualDomain(core, profile, dual, seq) {
    var month = Math.max(1, core.month || 1);
    if (['town','street'].indexOf(dual.teamKind) >= 0) {
      var line0 = pickCareer(core, dual.lines, function (l) {
        return { kind: 'grass-line:' + l, topic: 'grass-line|' + l }; }, { record: true }) || dual.primaryLine;
      var spec0 = GRASSROOTS_LINE_OBJECTS[line0] || GRASSROOTS_LINE_OBJECTS.mca;
      var objects0 = spec0[dual.teamKind] || spec0.town;
      var object0 = pickCareer(core, objects0, function (o) {
        return { kind: 'grass-object:' + line0, topic: line0 + '|' + o }; }, { record: true });
      return { line: line0, object: object0,
        actor: spec0.actor, opponent: spec0.opponent, resource: spec0.act,
        sticking: spec0.act + '与班子决定衔接', robust: '按' + spec0.act + '拿方案上会，责任写清' };
    }
    /* 移交口不再靠交叉事项承载（段A第6项）：移交口事务由条线
     * 种子在 line 供给里真实承载，交叉只由真实升级触发为主。 */
    var line = pickCareer(core, dual.lines, function (l) {
      return { kind: 'dual-line:' + l, topic: 'dual-line|' + l }; }, { record: true }) || dual.primaryLine;
    var lp = MC.LINE_PROFILES && MC.LINE_PROFILES[line];
    var domains = lp && lp.domains && lp.domains.length ? lp.domains : [{ object: dual.portfolio,
      actor: '服务对象', opponent: '承办单位', resource: dual.portfolio, sticking: '责任边界',
      robust: '拿分期方案，责任边界写清' }];
    var d = pickCareer(core, domains, function (dm) {
      return { kind: 'dual-domain:' + line, topic: line + '|' + dm.object }; }, { record: true });
    return { line: line, object: d.object, actor: d.actor, opponent: d.opponent,
      resource: d.resource, sticking: d.sticking, robust: d.robust };
  }
  /* ---- 交叉/升级真实化（段A第1项）----
   * 双重身份交叉事项与主官升级事项不再纯池生成：由条线事项的
   * 处理结果（处置回报部分办成/失控、亲自拖延、强推反弹、授权
   * 缓议）、积压（未入箱延期、逾期升级）与风险（高影响定案后
   * 资源争夺）触发真实升级——上会、书记/县长施压、资源被抢、
   * 班子决定落回执行。正文带原事项引用（标题/月份/处理方式），
   * 创建与办结都入账并回写原事项历史；池生成只作兜底（首月无
   * 历史、队列与扫描都无候选时）。 */
  var ESCALATION_TRIGGER_LABELS = {
    'return-partial': '交办只办成一半', 'return-bad': '交办处置失控',
    'deferred': '暂缓后矛盾升级', 'delayed-decision': '亲自定案时选择延期',
    'aggressive-backlash': '强力推进后反弹', 'resource-contest': '定案后资源被争夺',
    'meeting-deferred': '上会缓议未过', 'backlog': '积压未入箱', 'overdue': '逾期升级',
    'risk': '高风险事项未闭环'
  };
  function escalationEligible(m) {
    if (!m || m.kind === 'project' || m.source === 'routine-briefing') return false;
    if (m.meeting && m.meeting.topic) return false;
    if (m.handover) return false;
    if (m.nonLine && m.nonLine.category === 'temptation') return false;
    if (m.escalation && m.escalation.originMatterId) return false;
    /* 会议督办/处置回报是真实处理链的一环，可作升级源（中央主官
     * 没有条线事项，靠督办回报升级）；班子池与交叉池事项不是。 */
    if (m.source === 'team-followup' || MC.isReturnMatter(m)) return true;
    if (m.identityClass === 'cross' || m.identityClass === 'team') return false;
    /* 高配属地事项（identity=line）是真实升级源；班子池事项不是。 */
    if (/^team-/.test(m.source || '') && m.identityClass !== 'line') return false;
    return true;
  }
  function handlingLabelOf(m) {
    if (m.handling && m.handling.label) return m.handling.label;
    if (m.choice && m.choice.label) return m.choice.label;
    if (m.handling && m.handling.action === 'personal') return '亲自定案';
    if (m.handling && MC.DISPOSITIONS[m.handling.action])
      return MC.DISPOSITIONS[m.handling.action].label;
    return '作出安排';
  }
  /* 事项属地：place 字段优先；项目节点等事项 place 为空时从
   * seatProfileId 的 -place- 后缀还原（平调后旧属地升级靠它拦截）。 */
  function matterPlaceOf(m) {
    if (!m) return null;
    if (m.place) return m.place;
    var hit = /-place-(.+)$/.exec(m.seatProfileId || '');
    return hit ? hit[1] : null;
  }
  MC.queueEscalation = function (core, origin, trigger, detail, dueIn) {
    if (!origin || !escalationEligible(origin)) return null;
    core.escalationQueue = core.escalationQueue || [];
    var month = Math.max(1, core.month || 1);
    var dup = core.escalationQueue.some(function (e) {
      return e.originMatterId === origin.id && !e.consumedMonth && e.dueMonth >= month - 1;
    });
    if (dup) return null;
    if (origin.lastEscalationMonth && month - origin.lastEscalationMonth < 6) return null;
    core.escalationSeq = (core.escalationSeq || 0) + 1;
    var ctx = matterContext(origin);
    var originTitle = origin.originalTitle || origin.title;
    if (!originTitle || originTitle === '未命名事项')
      originTitle = (ctx.object && ctx.object !== '这件事' ? ctx.object : '分管口事项') + '处置';
    var entry = { id: 'esc-' + core.escalationSeq, originMatterId: origin.id,
      originPlace: matterPlaceOf(origin),
      originTitle: originTitle,
      originObject: ctx.object, originLine: origin.seedLine || origin.portfolioLine || null,
      originResource: ctx.resource, originOpponent: ctx.opponent,
      trigger: trigger, detail: detail || ESCALATION_TRIGGER_LABELS[trigger] || trigger,
      handlingLabel: handlingLabelOf(origin),
      handlingMonth: origin.handledMonth || (origin.choice && origin.choice.month) || month,
      createdMonth: month, dueMonth: month + (dueIn == null ? 1 : dueIn),
      consumedMonth: null };
    core.escalationQueue.push(entry);
    if (core.escalationQueue.length > 80)
      core.escalationQueue = core.escalationQueue.filter(function (e) {
        return !e.consumedMonth && e.dueMonth >= month - 6; });
    return entry;
  };
  function escalationCandidateScan(core, profile, lines) {
    /* 队列为空时的真实扫描：从近四个月亲自/交办处理过、带风险
     * 信号的条线事项里挑升级源，仍是真实事项引用，不是池生成。 */
    var month = Math.max(1, core.month || 1);
    var best = null, bestScore = -Infinity;
    core.matters.forEach(function (m) {
      if (!escalationEligible(m)) return;
      if (profile.place && matterPlaceOf(m) && matterPlaceOf(m) !== profile.place) return;
      if (lines && lines.length && m.seedLine && lines.indexOf(m.seedLine) < 0 &&
          lines.indexOf(m.portfolioLine) < 0) return;
      if (m.lastEscalationMonth && month - m.lastEscalationMonth < 12) return;
      var handled = m.handledMonth || (m.choice && m.choice.month) || 0;
      if (!handled || handled < month - 4 || handled >= month) return;
      var trigger = null, score = 0;
      if ((m.returnHistory || []).length) {
        var last = m.returnHistory[m.returnHistory.length - 1];
        trigger = /out-of-control|dragged-bigger|overreach|bounced/.test(last.outcome || '') ?
          'return-bad' : 'return-partial';
        score += 50;
      } else if (m.choice && m.choice.strategy === 'delay') { trigger = 'delayed-decision'; score += 45; }
      else if (m.choice && m.choice.strategy === 'aggressive' && m.impact >= 65) {
        trigger = 'aggressive-backlash'; score += 38;
      } else if (m.status === 'escalated' || (m.deferrals || 0) >= 2) {
        trigger = 'backlog'; score += 34 + (m.deferrals || 0) * 3;
      } else if (m.impact >= 78 && m.urgency >= 80) { trigger = 'risk'; score += 30; }
      else if (m.impact >= 75 && m.choice) { trigger = 'resource-contest'; score += 24; }
      if (!trigger) return;
      score += m.impact / 5 + m.urgency / 10 -
        careerPenalty(core, 'topic', matterTopicKey(m)) * 3 +
        hash((core.seed || 20261218) + '|esc-scan|' + m.id + '|' + month) * 4;
      if (score > bestScore) { bestScore = score; best = { matter: m, trigger: trigger }; }
    });
    if (!best) return null;
    return MC.queueEscalation(core, best.matter, best.trigger, null, 0);
  }
  function takeEscalationEntry(core, profile, lines) {
    var month = Math.max(1, core.month || 1);
    core.escalationQueue = core.escalationQueue || [];
    function usable(e) {
      if (e.consumedMonth || e.dueMonth > month || e.dueMonth < month - 6) return false;
      if (lines && lines.length && e.originLine && lines.indexOf(e.originLine) < 0) return false;
      var origin = MC.findMatter(core, e.originMatterId);
      var originPlace = e.originPlace || matterPlaceOf(origin);
      if (profile.place && originPlace && originPlace !== profile.place)
        return false; /* 旧属地升级队列不带到新属地（旧档条目无 originPlace 时从 origin 还原） */
      if (origin && origin.lastEscalationMonth && month - origin.lastEscalationMonth < 12 &&
          e.createdMonth <= origin.lastEscalationMonth) return false;
      return true;
    }
    var entry = core.escalationQueue.filter(usable)
      .sort(function (a, b2) { return a.dueMonth - b2.dueMonth || a.createdMonth - b2.createdMonth; })[0];
    if (!entry) entry = escalationCandidateScan(core, profile, lines);
    if (!entry || !usable(entry)) return null;
    entry.consumedMonth = month;
    return entry;
  }
  /* 真实升级事项生成：identityClass=cross（双重身份）或 team（主官）。
   * 无候选返回 null，调用方走池兜底。 */
  function createRealEscalationMatter(core, profile, opts) {
    opts = opts || {};
    var month = Math.max(1, core.month || 1);
    var dual = opts.dual || null;
    var lines = dual ? dual.lines : null;
    var entry = takeEscalationEntry(core, profile, lines);
    if (!entry) return null;
    var origin = MC.findMatter(core, entry.originMatterId);
    var team = MC.ensureTeam(core, profile);
    var role = dual ? dual.role : MC.playerTeamRole(profile);
    var govRole = dual ? (['exec','viceStanding','policeVice','viceAgri','viceSocial','viceUrban','govOffice','govDeputySec','vp1','vp2','vp3','vp4','govSecGen'].indexOf(dual.role) >= 0 ||
      (dual.teamKind === 'central' && dual.role === 'police')) :
      ['head','exec','viceSocial','premier'].indexOf(role) >= 0;
    var chairRole = (dual && dual.teamKind === 'central') || (!dual && teamKind(profile) === 'central') ?
      (govRole ? 'premier' : 'chairman') : govRole ? 'head' : 'secretary';
    if (!dual && (role === 'secretary' || role === 'chairman')) chairRole = role === 'chairman' ? 'premier' : 'head';
    if (!dual && (role === 'head' || role === 'premier')) chairRole = role === 'premier' ? 'chairman' : 'secretary';
    var chair = team ? teamMember(core, chairRole) : null;
    var others = team ? team.members.filter(function (m) {
      return !m.isPlayer && m.role !== chairRole && m.role !== role; }) : [];
    var member = others.length ? pickCareer(core, others, function (m) {
      return { kind: 'esc-member:' + m.role, topic: 'esc-member|' + m.role };
    }, { record: true }) : chair;
    var meetingName = meetingNameFor(profile, govRole ? 'gov' :
      teamKind(profile) === 'central' ? 'bureau' : 'party');
    var obj = entry.originObject || '这件事';
    var shortObj = obj.length > 14 ? obj.slice(0, 14) : obj;
    var ref = '《' + entry.originTitle + '》第' + entry.handlingMonth + '月你' +
      entry.handlingLabel + '，' + entry.detail + '。';
    var pp = MC.placeProfileFor(profile);
    var identityClass = opts.identityClass || (dual ? 'cross' : 'team');
    /* 形态按触发类型选，生涯账防同一形态连月复演。 */
    var formPool = identityClass === 'cross' ?
      ['meeting', 'pressure', 'resource-grab', 'decision-landing'] :
      ['dept-escalation', 'counterpart-pressure', 'meeting', 'resource-cut'];
    var preferred = {
      'return-bad': identityClass === 'cross' ? 'pressure' : 'dept-escalation',
      'return-partial': identityClass === 'cross' ? 'decision-landing' : 'dept-escalation',
      'deferred': identityClass === 'cross' ? 'pressure' : 'counterpart-pressure',
      'delayed-decision': identityClass === 'cross' ? 'pressure' : 'counterpart-pressure',
      'aggressive-backlash': identityClass === 'cross' ? 'resource-grab' : 'resource-cut',
      'resource-contest': identityClass === 'cross' ? 'resource-grab' : 'resource-cut',
      'meeting-deferred': 'meeting', 'backlog': 'meeting',
      'overdue': identityClass === 'cross' ? 'pressure' : 'dept-escalation',
      'risk': 'meeting'
    }[entry.trigger] || formPool[0];
    var form = pickCareer(core, formPool, function (f) {
      return { kind: 'real-escalation-form:' + f, topic: 'esc-form|' + f };
    }, { record: true, affinityFn: function (f) { return f === preferred ? 3.5 : 0; } });
    if (profile.place && shortObj.indexOf(profile.place) !== 0)
      shortObj = shortObj.replace(/^[一-龥]{2,3}(县|市|省|镇|街道)/, '');
    var chairLabel = chair ? memberLabel(chair) : '主要领导';
    var memberName = member ? memberLabel(member) : '班子成员';
    var escalation = { originMatterId: entry.originMatterId, originTitle: entry.originTitle,
      originObject: obj, originLine: entry.originLine, trigger: entry.trigger,
      form: form, handlingLabel: entry.handlingLabel, handlingMonth: entry.handlingMonth,
      detail: entry.detail, queueId: entry.id, escalatedMonth: month };
    var matter = null;
    if (form === 'meeting') {
      matter = MC.createTeamMeetingMatter(core, profile, {
        key: 'real-esc-' + entry.id, domain: 'project',
        meeting: govRole ? 'gov' : teamKind(profile) === 'central' ? 'bureau' : 'party',
        title: shortObj + '升级上会定夺', risk: 66, identityClass: identityClass,
        portfolioLine: entry.originLine, proposerRole: dual ? dual.role : role,
        body: ref + '承办单位和' + entry.originOpponent + '都等' + meetingName +
          '定口径，' + memberName + '担心动了他的分管盘子，' + chairLabel + '等你先拿意见。' });
      if (matter) {
        matter.escalation = escalation;
        matter.source = identityClass === 'cross' ? 'team-cross-meeting' : 'team-meeting';
        matter.inboxSourceKind = identityClass === 'cross' ? 'team-cross' : 'team-meeting';
      }
    } else {
      var forms = {
        'pressure': {
          title: (chair ? chair.title : '主要领导') + '施压：' + shortObj + '要交账',
          body: ref + chairLabel + '在会上点名这件事：进度和结果都要交账，' +
            entry.originOpponent + '反映的问题还没解决。期限本月内。',
          robust: '报实数与补救节点，会后逐项销账并公开进度',
          aggressive: '当场承诺提前办结，回去压承办单位加码',
          harmonious: '说明卡点，争取调整节点并先办急难部分',
          delay: '先表态重视，具体方案下月再报' },
        'resource-grab': {
          title: memberName + '要切走' + shortObj + '的资源',
          body: ref + memberName + '来谈：他的分管口要借' + entry.originResource +
            '先办急事，' + entry.originResource + '就这么多，让了这件事考核要掉。期限本月内。',
          robust: '按受益与风险算账，能让的让、不能让的书面说清',
          aggressive: '一口回绝，' + shortObj + '的资源不让',
          harmonious: '各让一半，先保两边最急部分',
          delay: '先拖一拖，等' + chairLabel + '定调' },
        'decision-landing': {
          title: '班子决定落回执行：' + shortObj,
          body: ref + meetingName + '刚定下方向，执行落回你分管口。' +
            entry.originOpponent + '说条件不够，' + memberName + '等着看你怎么接。期限本月内。',
          robust: '拆成节点逐项落实，缺口书面报' + (chair ? chair.title : '主要领导'),
          aggressive: '压' + entry.originOpponent + '限期全量落实，逾期问责',
          harmonious: '先落实无争议部分，争议部分专题协调',
          delay: '等配套条件齐了再启动执行' },
        'dept-escalation': {
          title: '部门请示升级：' + shortObj + '卡在你这里',
          body: ref + '承办部门请示超权限事项，' + entry.originOpponent +
            '不松口，' + memberName + '协调不动，请你拍板。期限本月内。',
          robust: '当面定牵头与逾期责任，写入会议纪要',
          aggressive: '通报推诿单位，换牵头部门限期办结',
          harmonious: '各担一段先动起来，争议部分再议',
          delay: '让部门再协调一轮，下月再报' },
        'counterpart-pressure': {
          title: chairLabel + '追问：' + shortObj + '拖到何时',
          body: ref + chairLabel + '私下追问这件事的下文：再拖下去' +
            entry.originOpponent + '要把问题扩大，班子面上也不好看。期限本月内。',
          robust: '把时间表和责任人报清，按节点向班子交账',
          aggressive: '承诺本月办结，逾期自己担责',
          harmonious: '请' + (chair ? chair.title : '主要领导') + '出面协调，先解最急卡点',
          delay: '先稳住各方，等风向明朗再定' },
        'resource-cut': {
          title: '盘子被切：' + shortObj + '的资源有人来争',
          body: ref + memberName + '主张把' + entry.originResource +
            '先切给他的分管口，理由是那边考核更急。切了，这件事就要停摆。期限本月内。',
          robust: '按刚性与受益排序定盘子，落选的书面排明年',
          aggressive: '盘子不切，' + shortObj + '优先保到底',
          harmonious: '切一部分保急难，余下分期兑现',
          delay: '盘子先冻结，下月再议分配' }
      };
      var f = forms[form] || forms[formPool[0]];
      var clause = placeClause(pp, 'escalation:' + entry.trigger, careerCount(core, 'kind', 'real-escalation:' + entry.trigger));
      matter = MC.createMatter(core, {
        seedId: 'real-esc-' + entry.id + '-' + form,
        title: f.title, body: f.body + (clause ? clause.text + '。' : ''),
        source: identityClass === 'cross' ? 'team-cross' : 'team-escalation',
        identityClass: identityClass, dualRole: role,
        portfolioLine: entry.originLine, kind: 'matter', weight: 2,
        urgency: 82 + Math.floor(hash(entry.id) * 10),
        impact: origin ? clamp(origin.impact + 4, 50, 96) : 72,
        seatProfileId: profile.id,
        seat: { line: entry.originLine || profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
        seedLine: entry.originLine || profile.line,
        inboxSourceKind: identityClass === 'cross' ? 'team-cross' : 'team-escalation',
        attentionCost: 1, resources: { attention: 1 }, deadlineMonth: month + 2,
        actors: [{ role: 'team-member', name: memberName }, { role: 'team-member', name: chairLabel }],
        context: { object: obj, opponent: entry.originOpponent,
          returnDecision: { meeting: 'direction', pressure: 'accountability',
            'resource-grab': 'resource', 'decision-landing': 'acceptance',
            'dept-escalation': 'accountability',
            'counterpart-pressure': 'personnel',
            'resource-cut': 'resource' }[form] || 'direction', resource: entry.originResource,
          sticking: entry.detail, deadlineText: '本月内', decisionObject: obj + '怎么定' },
        team: { kind: 'escalation', memberRole: member ? member.role : chairRole, allyRole: chairRole },
        escalation: escalation, complication: clause ? clause.axis : null,
        options: dualMatterOptions(obj, f.robust, f.aggressive, f.harmonious, f.delay,
          member ? member.role : null, chairRole)
      });
    }
    if (!matter) return null;
    matter.escalation = escalation;
    applyPlaceEffects(matter, pp);
    /* 后果链入账：升级本身记风险/班子账，并回写原事项历史；
     * 办结后由 escalation-close 后果再入一笔并留结果日志。 */
    MC.applyLedger(core, { matterId: matter.id, source: 'escalation-chain',
      reason: '《' + entry.originTitle + '》升级为' +
        (identityClass === 'cross' ? '交叉事项' : '主官升级事项') + '：' + entry.detail,
      effects: { risk: 0.4, team: -0.2 },
      riskEntry: entry.originTitle + '处理结果触发升级' });
    if (origin) {
      origin.lastEscalationMonth = month;
      origin.history.push({ month: month, from: origin.status, to: origin.status,
        reason: '处理结果触发真实升级：' + entry.detail + '，生成事项《' + matter.title + '》' });
    }
    recordRepetition(core, matter);
    return matter;
  }
  MC.createRealEscalationMatter = createRealEscalationMatter;
  function createCrossMatter(core, profile, dual, seq) {
    /* 真实升级优先：条线事项处理结果/积压/风险触发交叉事项，
     * 池生成只作兜底（首月无历史或无候选时）。 */
    var realCross = createRealEscalationMatter(core, profile,
      { dual: dual, identityClass: 'cross', seq: seq });
    if (realCross) return realCross;
    var month = Math.max(1, core.month || 1);
    var team = MC.ensureTeam(core, profile);
    var d = dualDomain(core, profile, dual, seq);
    var formIdx = pickCareer(core, [0,1,2,3,4,5,6,7], function (i) {
      return { kind: 'cross-pool-form:' + i, topic: 'cross-pool|' + i + '|' + d.object };
    }, { record: true });
    var secretary = teamMember(core, 'secretary'), head = teamMember(core, 'head');
    var govRole = ['exec','viceStanding','policeVice','viceAgri','viceSocial','viceUrban','govOffice','govDeputySec','vp1','vp2','vp3','vp4','govSecGen'].indexOf(dual.role) >= 0 ||
      (dual.teamKind === 'central' && dual.role === 'police');
    var chairRole = dual.teamKind === 'central' ? (govRole ? 'premier' : 'chairman') :
      govRole ? 'head' : 'secretary';
    var chair = teamMember(core, chairRole) || secretary || head;
    var others = team.members.filter(function (m) { return !m.isPlayer && m.role !== chairRole; });
    var member = pickCareer(core, others, function (m) {
      return { kind: 'cross-member:' + m.role, topic: 'cross-member|' + m.role }; }, { record: true }) || chair;
    var meetingName = meetingNameFor(profile, govRole ? 'gov' : dual.teamKind === 'central' ? 'bureau' : 'party');
    if (formIdx === 0) {
      /* 条线事项上会：本人是提出人，票数要自己挣。 */
      return MC.createTeamMeetingMatter(core, profile, {
        key: 'dual-cross-' + dual.role + '-' + d.line + '-' + month,
        domain: dual.gov ? 'project' : 'reform',
        meeting: govRole ? 'gov' : dual.teamKind === 'central' ? 'bureau' : 'party',
        title: d.object + '方案上会', risk: 58, identityClass: 'cross', portfolioLine: d.line,
        proposerRole: dual.role,
        body: '你分管的' + d.object + '要上' + meetingName + '：' + d.sticking + '，' +
          memberLabel(member) + '担心动了他的分管盘子，' + memberLabel(chair) + '等你先拿意见。' });
    }
    var forms = [
      null,
      { title: '班子决定落到你分管口：' + d.object,
        body: meetingName + '刚定下' + d.object + '方向，执行落到你分管口。' + d.opponent +
          '说条件不够，' + memberLabel(member) + '等着看你怎么接，期限本月内。',
        robust: '拆成节点逐项落实，缺口书面报' + (chair ? chair.title : '主要领导'),
        aggressive: '压' + d.opponent + '限期全量落实，逾期问责',
        harmonious: '先落实无争议部分，争议部分专题协调',
        delay: '等配套条件齐了再启动执行' },
      { title: (chair ? chair.title : '主要领导') + '追问你分管口：' + d.object,
        body: memberLabel(chair) + '在会上点名' + d.object + '进度落后，' + d.actor +
          '反映的问题还没解决。会上表态容易，回去怎么交账是真问题。',
        robust: '当场报实数与补救节点，会后逐项销账',
        aggressive: '当场承诺提前完成，回去压承办单位',
        harmonious: '说明卡点，争取调整考核节点',
        delay: '先表态重视，具体方案下月再报' },
      { title: memberLabel(member) + '的诉求牵动你分管口',
        body: memberLabel(member) + '来谈' + d.object + '：他的分管口要你这边让资源，' +
          d.resource + '就这么多，让了你这边考核要掉。',
        robust: '按受益与风险算账，能让的让、不能让的说清',
        aggressive: '一口回绝，分管盘子不让',
        harmonious: '各让一半，先保两边最急部分',
        delay: '先拖一拖，等' + (chair ? chair.title : '主要领导') + '定调' },
      { title: '上级督查牵动你分管口：' + d.object,
        body: '上级督查组下月到，' + d.object + '的记录与现场对不上，' + d.actor +
          '反映的问题还没整改到位。' + memberLabel(chair) + '让你先自查交底，期限本月内。',
        robust: '逐项自查整改，问题清单先报' + (chair ? chair.title : '主要领导'),
        aggressive: '连夜补齐记录，责任人现场督办',
        harmonious: '先销无争议问题，争议项写明整改时限',
        delay: '等督查组提了再整改' },
      { title: '预算压减落到你分管口：' + d.object,
        body: '财政压减一般性支出，' + d.object + '的经费要砍两成，' + d.opponent +
          '说砍了就停摆。' + memberLabel(member) + '的分管口已经先砍了，期限本月内。',
        robust: '保刚性砍低效，压减清单公开排序',
        aggressive: '一分不砍，缺口请财政追加',
        harmonious: '先砍一半，余下用结余资金过渡',
        delay: '预算先冻结，等收入入库再说' },
      { title: '分管部门干部调整征求你的意见',
        body: memberLabel(chair) + '征求意见：你分管部门一把手要调整，' + d.object +
          '正到关键节点。换人怕断档，不换怕积弊，组织部门等你表态，期限本月内。',
        robust: '按实绩与节点表态，交接清单先定清',
        aggressive: '力保现任干完这一任，责任我担',
        harmonious: '先派副职主持，考察后再定',
        delay: '暂不表态，等组织部门方案' },
      { title: '突发情况牵动你分管口：' + d.object,
        body: d.object + '突发舆情，' + d.actor + '联名反映，' + d.opponent +
          '想先压下去。' + memberLabel(chair) + '让你先到现场，期限本月内。',
        robust: '到现场核清诉求，当场定责任与时限并公开',
        aggressive: '先查造谣源头，再回应诉求',
        harmonious: '先办最集中诉求，余下逐件答复',
        delay: '先不回应，等热度过去' }
    ];
    if (dual.govGroup) {
      /* 政务委员双重身份（wang 2026-12-19）：交叉事项体现
       * 政务院组委会成员的分管协调角色，不只是秘书长/部长
       * 本职——组委会决定落地、常务会交账、替总理协调
       * 部委分歧。政务委员是主身份（副国级来源），兼任的
       * 秘书长/部长本职正部级。 */
      forms[1].title = '政务院组委会决定落到你协调口：' + d.object;
      forms[1].body = '政务院常务会刚定下' + d.object + '方向，总理让你以政务委员身份牵头协调部委落地。' +
        d.opponent + '说条件不够，' + memberLabel(member) + '等着看组委会怎么统筹，期限本月内。';
      forms[1].robust = '以组委会成员身份召集部委定节点，缺口书面报总理';
      forms[2].title = '总理在常务会上追问协调进度：' + d.object;
      forms[2].body = memberLabel(chair) + '在政务院常务会上点名' + d.object +
        '协调进度落后，' + d.actor + '反映的问题还没解决。政务委员交账，协调不动部委是真问题。';
      forms[3].title = memberLabel(member) + '请你以政务委员身份协调';
      forms[3].body = memberLabel(member) + '来谈' + d.object +
        '：他的分管口与你协调的事项撞车，请你在政务院组委会里帮着定顺序。' +
        d.resource + '就这么多，让了你这边考核要掉。';
    }
    var f = forms[formIdx];
    var seedId = 'dual-cross-' + dual.role + '-' + formIdx + '-' + month + '-' + seq;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var matter = MC.createMatter(core, {
      seedId: seedId, title: f.title, body: f.body,
      source: 'team-cross', identityClass: 'cross', dualRole: dual.role, portfolioLine: d.line,
      kind: 'matter', weight: 2, urgency: 80 + Math.floor(hash(seedId) * 12),
      impact: 68 + Math.floor(hash(seedId + 'i') * 18), seatProfileId: profile.id,
      seat: { line: d.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: d.line, inboxSourceKind: 'team-cross', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'team-member', name: memberLabel(member) },
        { role: 'team-member', name: memberLabel(chair) }],
      context: { object: d.object, opponent: memberLabel(member), resource: d.resource,
        sticking: d.sticking, deadlineText: '本月内', decisionObject: d.object + '怎么定' },
      team: { kind: 'cross-' + ['meeting','landing','pressure','resource','inspection','budget','personnel','emergency'][formIdx],
        memberRole: member.role, allyRole: chairRole },
      options: dualMatterOptions(d.object, f.robust, f.aggressive, f.harmonious, f.delay, member.role, chairRole)
    });
    recordRepetition(core, matter);
    return matter;
  }
  function createTeamDemandMatter(core, profile, dual, seq) {
    var month = Math.max(1, core.month || 1);
    var team = MC.ensureTeam(core, profile);
    var others = team.members.filter(function (m) { return !m.isPlayer; });
    var member = pickCareer(core, others, function (m) {
      return { kind: 'demand-member:' + m.role, topic: 'demand-member|' + m.role }; }, { record: true }) || others[0];
    var chairRole = dual.teamKind === 'central' ?
      (['vp1','vp2','vp3','vp4','police','govSecGen'].indexOf(dual.role) >= 0 ? 'premier' : 'chairman') :
      ['exec','viceStanding','policeVice','viceAgri','viceSocial','viceUrban','govOffice','govDeputySec'].indexOf(dual.role) >= 0 ? 'head' : 'secretary';
    var chair = teamMember(core, chairRole) || others[0];
    var forms = [
      { title: memberLabel(member) + '来谈分工配合',
        body: memberLabel(member) + '说上次会议决定里有两项要你配合，' + member.portfolio +
          '那边等着回话。配合要占你分管口的人手，不配合下次议题他不松口。',
        robust: '当场定配合清单与时限，互相留痕', aggressive: '回绝额外配合，各管各的盘子',
        harmonious: '先配合最急一项，其余排队', delay: '先答应下来，排期以后再说' },
      { title: (chair ? chair.title : '主要领导') + '交办：班子谈话',
        body: memberLabel(chair) + '交办你找' + memberLabel(member) + '谈一次：' +
          '最近会上意见对立传到下面，谈不拢下次议题更难过。',
        robust: '先听诉求再谈分工，谈完向' + (chair ? chair.title : '主要领导') + '回报',
        aggressive: '直接传达决定，要求服从大局', harmonious: '先约饭局缓和，再谈正事',
        delay: '等对方气消了再谈' },
      { title: '会议议题排期要你表态',
        body: '下次会议议题排了六个，' + memberLabel(member) + '的议题与你的议题撞期，' +
          '只能先上一个。让了，你分管口的节点要顺延一个月。',
        robust: '按风险与期限排序，谁急谁先上', aggressive: '坚持自己的议题先上',
        harmonious: '两个议题各缩一半同会上', delay: '都往后放，等材料更成熟' },
      { title: memberLabel(member) + '请你站台',
        body: memberLabel(member) + '下基层调研请你同行站台，' + member.portfolio +
          '的事要借你的分管口背书。去了要表态，不去显得班子不团结。',
        robust: '同行但只谈自己分管口，不替他背书', aggressive: '拒绝站台，各管各的',
        harmonious: '派副职同行，自己电话表态', delay: '先答应，临行再找理由推掉' },
      { title: '分管口预算排序要你先表态', object: '预算排序',
        body: '财政排明年预算，你分管口与' + memberLabel(member) + '分管口争同一个盘子，' +
          '只能先保一家。' + (chair ? chair.title : '主要领导') + '让你先拿排序意见，期限本月内。',
        robust: '按刚性与受益排序，落选的书面排明年', aggressive: '坚持分管口全额，缺口压其他口',
        harmonious: '两家各保急难一半，余下分期', delay: '预算先冻结，下月再议' },
      { title: '迎检分工：谁陪同谁汇报', object: '迎检分工',
        body: '上级检查组下月到，' + memberLabel(member) + '主张你陪同汇报分管口，' +
          '你自己的节点也撞期。陪了要担责，不陪显得不重视，期限本月内。',
        robust: '陪同但只报实数，问题清单提前交底', aggressive: '拒绝陪同，各管各的迎检',
        harmonious: '派副职陪同，自己参加座谈', delay: '等检查组名单定了再说' },
      { title: memberLabel(member) + '来谈干部推荐', object: '干部推荐',
        body: memberLabel(member) + '推荐他分管口的干部到你分管部门任职，' +
          '人选业务熟但刚被函询。答应要担责，拒绝伤班子关系，期限本月内。',
        robust: '先核函询结果，再按程序表态', aggressive: '直接回绝，分管部门用人自己定',
        harmonious: '先借调考察，合格再走程序', delay: '含糊答应，排期以后再说' },
      { title: '重点项目分工要重新划', object: '项目分工',
        body: '重点项目推进不力，' + (chair ? chair.title : '主要领导') + '要重新划牵头分工，' +
          memberLabel(member) + '想把最难一段划给你。接了要担节点，不接显得推诿，期限本月内。',
        robust: '按专业与资源划段，节点责任写清', aggressive: '拒绝接难段，原分工不变',
        harmonious: '先接急难一段，余下专题协调', delay: '分工先维持，下月再议' }
    ];
    forms.forEach(function (fm, i) {
      fm.object = fm.object || ['分工配合','班子谈话','议题排期','站台背书'][i] || '班子配合';
      fm.kind = fm.kind || ['cooperation','talk','agenda','stand','budget','inspection','personnel','project'][i] || 'member';
    });
    if (dual.standingContestLoser) {
      /* 常委席位考察落选（wang 2026-12-19 纠正语义）：你和下级书记
       * 同为候选人，书记晋升入常，你没成常委——从未入常，不是被
       * 去掉常委。分工不变，体验是谈话、风声、安抚与下次机会。 */
      var winnerTitle = dual.standingContest && dual.standingContest.winnerTitle ?
        dual.standingContest.winnerTitle : '高配书记';
      var orgTitle = dual.teamKind === 'province' ? '省委组织部部长' : '市委组织部部长';
      forms = [
        { title: '组织部来谈话：常委人选定了',
          body: orgTitle + '找你谈话：空缺的常委席位考察定了' + winnerTitle +
            '，晋升入常。组织上肯定你分管口的成绩，说下次班子调整优先考虑。谈话记录要你签字。',
          robust: '表态服从组织决定，分管节点照常推进，请组织把下次机会说具体',
          aggressive: '追问考察标准：分管成绩摆在这，凭什么选他不选我',
          harmonious: '先接受安排，私下请组织部把短板说透',
          delay: '含糊表态，谈话记录拖着不签' },
        { title: '考察风声传遍了班子',
          body: '考察组走后风声就传开了：都说这次常委席位是你和下级书记二选一，最后书记晋升入常。分管部门局长来汇报时明显在试探你的分量，期限本月内。',
          robust: '按原分工正常履职，节点一个不松，风声不回应',
          aggressive: '当场敲打试探的局长，立规矩',
          harmonious: '私下跟局长谈清分工，稳住队伍',
          delay: '风声的事先不提，等公布了再说' },
        { title: memberLabel(member) + '来探你的态度',
          body: memberLabel(member) + '私下问：这次常委考察你没上，心里没想法？下次常委会要议你分管的项目，他说可以替你说话。',
          robust: '谢过好意，项目方案走正常程序，意见书面报常委会',
          aggressive: '请他下次考察时替你说话，结成同盟',
          harmonious: '只谈项目本身，不谈个人进退',
          delay: '含糊过去，不表态' },
        { title: '分管项目要上常委会，你列席汇报',
          body: '你分管的重大项目要上常委会表决，你列席汇报，常委们表决。' + winnerTitle +
            '坐在常委席上，项目还涉及他的辖区，他表态的分量不轻。',
          robust: '汇报实数与风险，表决服从集体，执行节点公开',
          aggressive: '会前逐个找常委通气，先把票数凑够',
          harmonious: '请常务副职帮你把方案讲透',
          delay: '项目先撤下，等时机成熟再上会' },
        { title: '下次机会要不要主动争取',
          body: orgTitle + '谈话时留了话：下次班子调整还有机会，看分管口能不能出标志性成果。' +
            '你分管口今年有两个项目能冲一冲，但都要加码投入，期限本月内定。',
          robust: '选一个项目加码，节点和责任公开，冲给组织看',
          aggressive: '两个项目全加码，资源向分管口倾斜',
          harmonious: '稳住现有盘子，成果自然呈现',
          delay: '先观望，等下次考察风声明确再说' }
      ];
    }
    var f = pickCareer(core, forms, function (fm) {
      return { kind: 'demand-form:' + (fm.kind || fm.title), topic: 'demand|' + (fm.object || fm.title) };
    }, { record: true, placeSeed: MC.placeProfileFor(profile).place });
    var seedId = 'dual-team-' + dual.role + '-' + month + '-' + seq;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var matter = MC.createMatter(core, {
      seedId: seedId, title: f.title, body: f.body,
      source: 'team-member', identityClass: 'team', dualRole: dual.role,
      kind: 'matter', weight: 2, urgency: 72 + Math.floor(hash(seedId) * 14),
      impact: 60 + Math.floor(hash(seedId + 'i') * 18), seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'team-member', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'team-member', name: memberLabel(member) }],
      context: { object: f.object || '班子配合', opponent: memberLabel(member), resource: '班子议程',
        sticking: '分工配合与议程排序', deadlineText: '本月内', decisionObject: '怎么配合' },
      team: { kind: 'member-' + (f.kind || 'member'), memberRole: member.role, allyRole: chairRole },
      options: dualMatterOptions(f.object || '班子配合', f.robust, f.aggressive, f.harmonious, f.delay, member.role, chairRole)
    });
    recordRepetition(core, matter);
    return matter;
  }
  /* 中央双重身份条线槽（2026-12-20 残留清理）：委员/副总理/
   * 政务委员的条线事项不再用部委运营种子填箱，决策对象升中央
   * 尺度——全国规则、省份排序、人事布局、改革授权、风险底线。
   * 对象按分管线取，形态按白名单六类轮换，生涯账防重复。 */
  var CENTRAL_DUAL_LINE_OBJECTS = {
    org: ['省部级干部梯队布局', '选人用人全国规则', '编制职数全国总量与省份排序', '干部考核指标体系', '中央与地方干部交流布局', '基层组织建设全国标准'],
    prop: ['重大政策宣传全国口径', '意识形态阵地责任规则', '出版广播全国监管规则', '舆情处置全国分级标准', '宣传资源省份排序', '文化改革授权边界'],
    united: ['民族宗教工作全国部署', '民营经济政策全国口径', '新的社会阶层人士工作规则', '港澳台侨工作布局', '统战资源排序与授权', '宗教活动场所管理规则'],
    polaff: ['政法工作全国规则', '执法司法监督全国标准', '信访工作全国排序', '社会治安防控全国布局', '政法队伍人事布局', '重大涉稳风险底线'],
    office: ['中央文件制发规则', '中央会议议事规则', '中央决定督查全国清单', '中央机关运转排序', '保密与档案全国标准', '中央值班与应急报告规则'],
    superv: ['巡视工作全国布局', '纪检监察全国规则', '问责尺度全国统一', '监察对象覆盖排序', '廉政风险底线', '纪检监察干部人事布局'],
    npc: ['立法议程全国排序', '代表建议办理全国规则', '备案审查全国标准', '民大专委会工作布局', '选举工作全国规则', '监督工作全国清单'],
    gov: ['宏观调控工具排序', '中央预算盘子切分', '重大工程全国排序', '转移支付公式', '全国统一市场规则', '地方债务风险底线'],
    govOffice: ['政务院议事规则', '部委请示审批排序', '政务公开全国标准', '政府督查全国清单', '跨部门协调授权边界', '政务服务全国规则'],
    dev: ['国家重大战略排序', '产业政策全国规则', '重大项目审批排序', '能源保供全国调度', '价格调控风险底线', '区域协调省份排序'],
    fin: ['中央预算与转移支付盘子', '地方债务置换额度切分', '税制改革授权边界', '财政风险底线', '专项资金全国排序', '国库资金调度规则'],
    tech: ['科技创新全国布局', '重点产业链全国排序', '数据治理全国规则', '知识产权保护规则', '工业政策授权边界', '数字基础设施排序'],
    agri: ['粮食安全风险底线', '农业补贴全国规则', '高标准农田建设排序', '乡村振兴资金切分', '种业振兴全国布局', '农产品价格调控规则'],
    edu: ['教育公平全国规则', '高校布局与学位排序', '教材审定全国标准', '职业教育改革授权', '校园安全风险底线', '教师队伍人事布局'],
    health: ['医保养老全国统筹', '公共卫生风险底线', '医疗资源省份排序', '药品供应全国规则', '健康中国改革授权', '医务人员人事布局'],
    pub: ['社会治安防控全国布局', '执法办案全国规则', '警力资源省份排序', '重大安保风险底线', '公安队伍人事布局', '户籍与出入境全国规则'],
    mca: ['社会救助全国标准', '养老服务全国规则', '基层治理改革授权', '慈善事业监管规则', '退役军人安置排序', '社会组织登记全国规则'],
    justice: ['法治建设全国规则', '行政执法监督标准', '公共法律服务排序', '社区矫正全国规则', '律师行业监管规则', '法治政府考核体系'],
    hrss: ['就业政策全国规则', '社保基金风险底线', '人才政策全国布局', '劳动关系协调规则', '职业技能培训排序', '事业单位人事改革授权'],
    culture: ['文化产业全国布局', '文物保护全国规则', '旅游市场监管标准', '公共文化服务排序', '文化改革授权边界', '意识形态安全底线'],
    mem: ['安全生产全国督查', '应急管理全国规则', '灾害救助排序', '危化品安全风险底线', '消防救援全国布局', '应急物资储备规则'],
    housing: ['房地产调控全国规则', '保障性住房排序', '城市更新改革授权', '建筑安全风险底线', '公积金全国统筹规则', '城乡建设标准体系'],
    transport: ['综合交通全国布局', '重大交通工程排序', '运输安全风险底线', '物流成本全国规则', '交通资金省份切分', '新能源交通改革授权'],
    water: ['流域治理全国规则', '水资源调配排序', '防汛抗旱风险底线', '重大水利工程排序', '水生态补偿标准', '农村供水全国规则'],
    mee: ['生态环境全国规则', '污染防治攻坚排序', '碳排放全国布局', '生态补偿标准', '环境风险底线', '环保督察全国清单'],
    natres: ['国土空间规划全国规则', '耕地保护风险底线', '矿产资源全国布局', '土地指标省份排序', '生态修复改革授权', '不动产登记全国规则'],
    fsr: ['金融监管全国规则', '国资国企改革授权', '金融风险底线', '国有资本布局排序', '地方金融监管规则', '央企人事布局'],
    tax: ['税制改革授权边界', '税收征管全国规则', '减税降费排序', '税务稽查全国清单', '非税收入管理规则', '国际税收协调布局'],
    audit: ['审计监督全国清单', '审计整改责任规则', '重大政策跟踪审计排序', '审计结果运用规则', '经济责任审计标准', '审计队伍人事布局'],
    cyber: ['网络安全全国规则', '数据安全风险底线', '网络内容治理标准', '数字经济改革授权', '关键信息基础设施布局', '网信工作考核体系'],
    court: ['司法改革授权边界', '审判质效全国标准', '法院人事布局', '执行工作全国规则', '司法公开全国清单', '涉诉信访风险底线'],
    power: ['电力保供全国调度', '电网建设全国布局', '电价改革授权边界', '新能源消纳全国规则', '电力安全风险底线', '跨省输电排序'],
    data: ['数据要素全国规则', '统计制度改革授权', '数据安全风险底线', '数字政府全国布局', '数据共享排序', '统计数据质量标准'],
    policy: ['重大政策研究全国议题', '改革方案论证排序', '政策评估全国标准', '智库资源全国布局', '文件起草规则', '调研工作全国清单'],
    proc: ['检察改革授权边界', '法律监督全国规则', '公益诉讼全国布局', '检察人事布局', '批捕起诉质量标准', '涉检信访风险底线']
  };
  var CENTRAL_DUAL_FORMS = [
    { kind: 'rules', cls: '定规则', title: '{obj}：全国规则怎么定',
      body: '{obj}各省份口径不一，部委与省份主官都在等中央定规则。规则定宽了下面各行其是，定窄了基层没法执行，本月必须拿出全国口径。',
      robust: '定全国统一规则并公开例外清单，省份按规则执行', aggressive: '一刀切收紧规则，例外一律不批', harmonious: '全国规则先定框架，省份细则报备后执行', delay: '规则先不定，等更多省份反馈' },
    { kind: 'order', cls: '定排序', title: '{obj}：省份排序与额度切分',
      body: '{obj}的盘子就这么大，各省份报上来的需求翻了一倍。排序公式不定，下面就停摆；切分不公，省份整改与推进动力一起没了。',
      robust: '按公式公开排序切分，困难省份保底线', aggressive: '按绩效排名切分，末位省份自己想办法', harmonious: '新老公式过渡一年，排序分步到位', delay: '沿用去年排序，明年再调公式' },
    { kind: 'layout', cls: '定人事布局', title: '{obj}：人事布局定盘',
      body: '{obj}涉及一批省部级岗位与梯队安排，几个省份和部委都在探口风。布局不定，人心浮动；定错了，后面几年都要还账。',
      robust: '按梯队与岗位匹配定布局，标准公开、程序走完', aggressive: '直接点将定人，不走梯队程序', harmonious: '先交流历练一轮，再定最终布局', delay: '布局先压着，等换届窗口再定' },
    { kind: 'auth', cls: '改革授权', title: '{obj}：改革授权边界划在哪',
      body: '{obj}的改革申请报上来，申请方要突破现行规则，守规则的部委说口子一开全国跟进。授权边界必须由中央划清。',
      robust: '授权清单与负面清单一并下发，核验后扩围', aggressive: '全面放开授权，省份自己担责', harmonious: '先授权无争议部分，争议项专题研究', delay: '授权先不批，等条件成熟再议' },
    { kind: 'bottomline', cls: '风险底线', title: '{obj}：风险底线划在哪',
      body: '{obj}的风险指标连续两个季度逼近警戒线，省份报送与群众感受对不上。底线不定，下面就敢把风险往后拖。',
      robust: '划定风险底线并挂牌督办，假整改当场核', aggressive: '底线一律从严，触线省份通报问责', harmonious: '底线分档管理，困难省份给整改期', delay: '先观察一个季度再定底线' },
    { kind: 'direction', cls: '定方向', title: '{obj}：方向定调与口径统一',
      body: '{obj}的方向之争传到省份层面，两种口径都有部委背书。中央不定调，下面就各取所需，政策效果互相抵消。',
      robust: '明确方向与口径，配套政策同步下发', aggressive: '强行统一口径，不同意见一律收回', harmonious: '方向先定，执行节奏允许省份错峰', delay: '含糊表态，等形势明朗再定调' }
  ];
  MC.ensureCentralDualLineSupply = function (core, profile, dual, deficit) {
    var created = [], month = Math.max(1, core.month || 1), guard = 0;
    while (created.length < deficit && guard < 12) {
      guard += 1;
      var line = pickCareer(core, dual.lines, function (l) {
        return { kind: 'cen-dual-line:' + l, topic: 'cen-dual-line|' + l };
      }, { record: true }) || dual.primaryLine;
      var objects = CENTRAL_DUAL_LINE_OBJECTS[line] ||
        CENTRAL_DUAL_LINE_OBJECTS.gov;
      var object = pickCareer(core, objects, function (o) {
        return { kind: 'cen-dual-object:' + line, topic: line + '|' + o };
      }, { record: true });
      var form = pickCareer(core, CENTRAL_DUAL_FORMS, function (f) {
        return { kind: 'cen-dual-form:' + f.kind, topic: line + '|' + object + ':' + f.kind, form: f.kind };
      }, { record: true });
      var seedId = 'central-dual-line-' + dual.role + '-' + line + '-' +
        form.kind + '-' + month + '-' + guard;
      if (core.matters.some(function (m) { return m.seedId === seedId; })) continue;
      var fill = function (text) { return String(text).replace(/\{obj\}/g, object); };
      var matter = MC.createMatter(core, {
        seedId: seedId, title: fill(form.title), body: fill(form.body),
        source: 'central-dual-line', identityClass: 'line', dualRole: dual.role,
        kind: 'matter', weight: 2, urgency: 74 + Math.floor(hash(seedId) * 14),
        impact: 78 + Math.floor(hash(seedId + 'i') * 16),
        seatProfileId: profile.id,
        seat: { line: line, band: 'central', kind: 'chief', scope: 'department' },
        seedLine: line, portfolioLine: line, inboxSourceKind: 'central-dual-line',
        attentionCost: 1, resources: { attention: 1 }, deadlineMonth: month + 2,
        actors: [{ role: 'province-leader', name: '省份与部委主官' }],
        context: { object: object, opponent: '口径不一的省份与部委',
          resource: '中央规则与排序权', sticking: '全国口径与省份执行冲突',
          deadlineText: '本月内', decisionObject: form.cls, decisionClass: form.cls },
        options: dualMatterOptions(object, form.robust, form.aggressive,
          form.harmonious, form.delay, dual.role, 'chairman')
      });
      recordRepetition(core, matter);
      created.push(matter);
    }
    return created;
  };
  MC.ensureDualSupply = function (core, profile) {
    var dual = MC.dualIdentityFor(profile);
    if (!dual) return [];
    MC.ensureTeam(core, profile);
    MC.ensureLeadershipProjects(core, profile);
    var month = Math.max(1, core.month || 1);
    var created = [];
    var counts = dualOpenCounts(core, profile);
    /* 班子事务：每月一次会议（常委/政府班子/列席）+ 成员诉求/交办。 */
    var openMeeting = openMatters(core).some(function (m) {
      return m.meeting && m.meeting.topic && MC.identityClassOf(core, m) === 'team';
    });
    if (counts.team < dual.mix.team && !openMeeting) {
      var kind = dual.teamKind;
      var topicPool = meetingTopicsFor(kind);
      var wantGov = ['exec','viceStanding','policeVice','viceAgri','viceSocial','viceUrban','govOffice','govDeputySec','vp1','vp2','vp3','vp4','govSecGen'].indexOf(dual.role) >= 0 ||
      (dual.teamKind === 'central' && dual.role === 'police');
      var topics = topicPool.filter(function (t) {
        return wantGov ? t.meeting === 'gov' :
          kind === 'central' ? t.meeting === 'bureau' : t.meeting === 'party'; });
      var ppDual = MC.placeProfileFor(profile);
      var def = pickCareer(core, topics, function (t) {
        return { kind: 'meeting:' + t.domain + ':' + t.meeting, topic: '议题:' + t.title, seed: 'meeting-topic:' + t.key };
      }, { placeSeed: ppDual.place, affinityFn: function (t) {
        return placeAffinity(ppDual, { fiscal: 'fiscal', project: 'project',
          livelihood: 'livelihood', personnel: 'personnel', discipline: 'supervision',
          stability: 'petition', reform: 'direction', emergency: 'emergency' }[t.domain] || t.domain);
      } });
      var proposerRole = kind === 'central' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'polaff', propaganda: 'prop',
           reform: 'office', project: 'vp2', fiscal: 'vp1', livelihood: 'vp4',
           emergency: 'vp3' }[def.domain] || 'office') :
        def.meeting === 'party' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'deputySec', propaganda: 'prop',
           reform: 'deputySec', project: 'head', fiscal: 'exec', livelihood: 'viceSocial' }[def.domain] || 'office') :
        ({ fiscal: 'exec', project: 'viceStanding', livelihood: 'viceSocial',
           emergency: 'policeVice', personnel: 'org' }[def.domain] || 'exec');
      if (proposerRole === dual.role || !teamMember(core, proposerRole))
        proposerRole = kind === 'central' ? (def.meeting === 'gov' ? 'premier' : 'chairman') :
          def.meeting === 'party' ? 'secretary' : 'head';
      var meeting = MC.createTeamMeetingMatter(core, profile,
        Object.assign({}, def, { proposerRole: proposerRole }));
      if (meeting) { created.push(meeting); counts.team += 1; }
    }
    var guard = 0;
    while (counts.team < dual.mix.team && guard < 6) {
      guard += 1;
      var demand = createTeamDemandMatter(core, profile, dual, guard);
      if (!demand) continue;
      created.push(demand); counts.team += 1;
    }
    guard = 0;
    while (counts.cross < dual.mix.cross && guard < 6) {
      guard += 1;
      var cross = createCrossMatter(core, profile, dual, guard);
      if (!cross) continue;
      created.push(cross); counts.cross += 1;
    }
    /* 村/社区干部实体事项每月占1个条线槽位（会议外协调），
     * 非条线渠道每3月占1个条线槽位：3/2/1构成不变。 */
    if (['town','street'].indexOf(dual.teamKind) >= 0 && counts.line < dual.mix.line) {
      var cadreMatter = MC.createGrassrootsCadreMatter(core, profile, 'line');
      if (cadreMatter) { created.push(cadreMatter); counts.line += 1; }
    }
    if (counts.line < dual.mix.line && MC.nonLineDue(core, profile, 3)) {
      var dualNonLine = MC.createNonLineMatter(core, profile, 'line');
      if (dualNonLine) { created.push(dualNonLine); counts.line += 1; }
    }
    if (['town','street'].indexOf(dual.teamKind) >= 0) {
      guard = 0;
      while (counts.line < dual.mix.line && guard < 8) {
        guard += 1;
        var grass = createGrassrootsLineMatter(core, profile, dual, guard);
        if (!grass) continue;
        created.push(grass); counts.line += 1;
      }
    }
    return created;
  };
  /* ---- 属地专属事项（wang 2026-12-19 扩围）----
   * 10类属地画像各有专属处境池：产业、财政、债务、历史包袱驱动的
   * 专属对象与冲突（资源型县的矿权/塌陷、农业县的灌溉/粮仓、债务
   * 县的平台到期），不是通用事项换地名。班子配额内每月占1–2件，
   * 条线主官占1件条线槽，会议议题同步带画像专属议题。新生涯不同
   * 画像的收件箱构成因此真正不同；同生涯平调靠生涯账不重洗。 */
  var PLACE_MATTER_SEEDS = {
    'park-industry': [
      { key: 'park-land', object: '园区二期征地补偿尾巴', actor: '被征地农户', opponent: '压价征地的园区管委会', resource: '征地补偿资金与安置房源', sticking: '补偿标准与园区扩园进度冲突', robust: '按公示标准补齐补偿尾巴，扩园分期供地', aggressive: '强行清表进场，补偿争议事后处理', harmonious: '先供无争议地块，补偿尾巴逐户谈', delay: '扩园先停一停，等补偿谈拢' },
      { key: 'park-power', object: '园区企业用电负荷缺口', actor: '赶订单的园区企业', opponent: '要求插队增容的关系企业', resource: '变电站增容指标', sticking: '企业订单与电网负荷冲突', robust: '按订单与税收公开排增容顺序', aggressive: '取消关系企业增容指标并通报', harmonious: '错峰生产与增容改造同步推进', delay: '维持限电等变电站扩建' },
      { key: 'park-debt', object: '园区平台到期债务置换', actor: '园区入驻企业', opponent: '要求政府兜底的平台公司', resource: '债务置换额度', sticking: '平台到期与财政兜底冲突', robust: '摸清平台资产后分类置换，不兜底经营性债务', aggressive: '平台债务全部压回园区自担', harmonious: '先置换到期部分，资产处置分期', delay: '展期续贷等上级政策' },
      { key: 'park-worker', object: '园区用工荒与宿舍配套', actor: '招不到工的园区企业', opponent: '抬高租金的周边房东', resource: '人才公寓与招工补贴', sticking: '企业用工与生活配套冲突', robust: '人才公寓优先配给紧缺工种，招工补贴对表', aggressive: '限房东租金，违规出租查处', harmonious: '企业自建宿舍与公寓配给并行', delay: '等企业自己想办法招工' },
      { key: 'park-env', object: '园区污水处理厂超负荷', actor: '园区下游居民', opponent: '偷排的园区企业', resource: '污水处理扩容资金', sticking: '园区产值与排放容量冲突', robust: '扩容与偷排查处同步，排放总量封顶', aggressive: '超排企业停产整治并通报', harmonious: '先限产减排，扩容工程加紧', delay: '维持现状等扩容资金' },
      { key: 'park-idle', object: '园区闲置厂房与低效用地', actor: '等厂房的新项目', opponent: '圈地不建的老企业', resource: '低效用地处置权', sticking: '招商落地与圈地占地冲突', robust: '闲置厂房公开招租，低效用地依法收回', aggressive: '通报圈地企业并启动收回程序', harmonious: '先租闲置厂房，土地处置分期', delay: '维持现状等企业自愿退出' },
      { key: 'park-road', object: '园区货运通道与村道冲突', actor: '沿线村民', opponent: '超载闯禁的货运车队', resource: '货运通道建设资金', sticking: '园区物流与村民出行冲突', robust: '货运通道改线与限载执法同步', aggressive: '货车禁行村道，违者重罚', harmonious: '分时段通行，通道建设分期', delay: '维持混行等通道立项' },
      { key: 'park-tax', object: '园区税收优惠兑现争议', actor: '等兑现的入驻企业', opponent: '要求超政策兑现的关系企业', resource: '产业扶持资金', sticking: '招商承诺与政策边界冲突', robust: '按政策文本逐项兑现，超政策部分书面说明', aggressive: '取消超政策承诺并通报招商部门', harmonious: '先兑现合规部分，争议部分请示上级', delay: '拖到明年预算再兑现' }
    ],
    'agri-county': [
      { key: 'agri-irrigation', object: '灌区干渠渗漏与轮灌秩序', actor: '等水插秧的种粮户', opponent: '抢水占渠的上游村', resource: '灌溉用水调度与维修资金', sticking: '上游抢水与下游断水冲突', robust: '干渠维修与轮灌排表同步公示', aggressive: '查处抢水占渠并通报村干部', harmonious: '先保秧苗水，维修分段推进', delay: '维持抢水现状等雨季' },
      { key: 'agri-grain', object: '粮仓仓容与售粮排队', actor: '排队售粮的农户', opponent: '压级压价的收购点', resource: '粮食收购仓容与资金', sticking: '丰收售粮与仓容不足冲突', robust: '扩仓容与收购秩序同步，压级压价查处', aggressive: '通报压价收购点并暂停收购资格', harmonious: '分村预约售粮，仓容调剂分期', delay: '维持排队等仓容腾空' },
      { key: 'agri-subsidy', object: '种粮补贴名单与流转地纠纷', actor: '实际种粮户', opponent: '冒领补贴的流转大户', resource: '种粮补贴发放权', sticking: '补贴归属与土地流转冲突', robust: '按实际种植面积逐户核补贴', aggressive: '停发争议补贴并追回冒领', harmonious: '先发无争议户，争议户调解后补发', delay: '维持原名单等审计' },
      { key: 'agri-machine', object: '农机跨区作业与机耕道', actor: '等收割的农户', opponent: '抬价的跨区机手', resource: '农机补贴与机耕道维修', sticking: '抢收窗口与农机价格冲突', robust: '农机调度排表与机耕道抢修同步', aggressive: '查处抬价机手并通报', harmonious: '合作社农机优先本县，跨区机补位', delay: '等机手自己降价' },
      { key: 'agri-livestock', object: '畜禽养殖粪污与禁养区', actor: '养殖场周边村民', opponent: '偷排粪污的养殖户', resource: '粪污处理补贴', sticking: '养殖收益与村庄环境冲突', robust: '粪污处理设施补贴与偷排查处同步', aggressive: '禁养区养殖场限期关停', harmonious: '先整改偷排，搬迁分期推进', delay: '维持现状等环保督查' },
      { key: 'agri-road', object: '村道硬化与危桥维修排序', actor: '出行村民', opponent: '争排序的关系村', resource: '农村公路建设资金', sticking: '村道需求与资金盘子冲突', robust: '按危桥风险与受益人数公开排序', aggressive: '取消关系村插队项目并通报', harmonious: '先修危桥，村道分批硬化', delay: '维持现状等上级资金' },
      { key: 'agri-coop', object: '合作社空壳与扶持资金', actor: '入社农户', opponent: '套取扶持资金的空壳合作社', resource: '合作社扶持资金', sticking: '扶持政策与空壳套取冲突', robust: '逐社核经营实绩，空壳清退追回资金', aggressive: '通报空壳合作社并移交线索', harmonious: '先扶真实经营社，空壳限期整改', delay: '维持扶持等年检' },
      { key: 'agri-water-fee', object: '农业水费征收与泵站运转', actor: '用水农户', opponent: '拒交水费的用水大户', resource: '泵站运转经费', sticking: '水费征收与泵站停摆冲突', robust: '水费公示征收与泵站维修同步', aggressive: '停供拒交大户并通报', harmonious: '先保泵站运转，水费分期征收', delay: '泵站带病运转等补贴' }
    ],
    'resource': [
      { key: 'res-mining', object: '矿权整合与小矿山关停', actor: '矿区周边村民', opponent: '要求低价续矿权的小矿主', resource: '矿业权出让与整合指标', sticking: '矿产收益与生态安全冲突', robust: '公开整合矿权，小矿山关停补偿对表', aggressive: '无证矿山全部关停并通报', harmonious: '先整合大矿，小矿分期退出', delay: '维持小矿开采等规划' },
      { key: 'res-collapse', object: '采空区塌陷与村民搬迁', actor: '塌陷区村民', opponent: '推诿搬迁费用的矿山企业', resource: '塌陷治理与搬迁资金', sticking: '企业责任与村民安居冲突', robust: '塌陷鉴定与搬迁安置同步，企业先行垫付', aggressive: '停产涉事矿山并追责', harmonious: '先搬危房户，治理分期推进', delay: '监测塌陷等企业表态' },
      { key: 'res-worker', object: '矿工安置与社保欠账', actor: '下岗矿工', opponent: '拖欠社保的矿山企业', resource: '社保补缴与安置岗位', sticking: '企业效益与矿工保障冲突', robust: '社保欠账清单公示，补缴与安置同步', aggressive: '查封企业账户优先补社保', harmonious: '先补退休矿工，在职分期', delay: '等企业效益好转再补' },
      { key: 'res-tailings', object: '尾矿库安全与下游村庄', actor: '尾矿库下游村民', opponent: '瞒报隐患的矿山企业', resource: '尾矿库治理资金', sticking: '生产进度与库坝安全冲突', robust: '尾矿库隐患排查与加固同步公开', aggressive: '停产整改并通报瞒报企业', harmonious: '先降库容水位，加固分期', delay: '维持监测等汛期结束' },
      { key: 'res-price', object: '矿价下跌与财政收入缺口', actor: '等工资的财政供养人员', opponent: '要求减税的矿山企业', resource: '财政预算盘子', sticking: '矿价波动与保运转冲突', robust: '压减一般支出保工资保运转，税费依法征收', aggressive: '清欠矿山税费并通报欠税企业', harmonious: '先保刚性支出，非急需项目暂缓', delay: '举债保运转等矿价回升' },
      { key: 'res-illegal', object: '非法采矿与耕地破坏', actor: '被占耕地农户', opponent: '非法采矿经营者', resource: '矿产执法力量', sticking: '砂石供应与耕地保护冲突', robust: '查处非法采矿与耕地恢复同步', aggressive: '扣押设备并移送线索', harmonious: '先停采恢复，合法矿源规范供应', delay: '继续巡查等证据' },
      { key: 'res-restoration', object: '矿山生态修复验收造假', actor: '矿区周边居民', opponent: '虚报修复进度的矿山企业', resource: '修复验收与保证金', sticking: '修复成本与纸面复绿冲突', robust: '现场核验修复效果，保证金按实绩返还', aggressive: '通报造假企业并没收保证金', harmonious: '先修复高风险边坡，验收分期', delay: '维持验收等企业自查' },
      { key: 'res-transport', object: '运矿车辆超载与道路损毁', actor: '沿线村民', opponent: '超载运矿车队', resource: '道路维修与治超力量', sticking: '矿石外运与村道完好冲突', robust: '治超与道路维修同步，矿山企业分担费用', aggressive: '超载车辆禁行并重罚', harmonious: '限载分时通行，维修分期', delay: '维持超载等道路大修' }
    ],
    'culture-tourism': [
      { key: 'tour-order', object: '景区旺季秩序与黄牛票', actor: '排队游客', opponent: '倒票黄牛与黑导游', resource: '景区限流与执法力量', sticking: '游客流量与游览体验冲突', robust: '预约限流与黄牛查处同步公示', aggressive: '查封黄牛票源并通报旅行社', harmonious: '分时预约，黑导游先警告整改', delay: '维持排队等旺季过去' },
      { key: 'tour-merchant', object: '景区商户租金与宰客投诉', actor: '被宰游客', opponent: '哄抬物价的景区商户', resource: '商户准入与价格监管', sticking: '商户收益与景区口碑冲突', robust: '明码标价检查与投诉先行赔付同步', aggressive: '停业整顿宰客商户并通报', harmonious: '先退费整改，租金分期谈', delay: '维持现状等投诉平息' },
      { key: 'tour-heritage', object: '古建筑修缮与商业开发', actor: '古镇原住民', opponent: '要求拆改的开发商', resource: '文物保护与修缮资金', sticking: '商业开发与遗产保护冲突', robust: '修缮方案专家评审，拆改红线公开', aggressive: '叫停违规拆改并追责', harmonious: '先修缮危房，商业业态分期导入', delay: '维持现状等资金' },
      { key: 'tour-homestay', object: '民宿消防与无证经营', actor: '民宿住客', opponent: '无证经营的民宿业主', resource: '民宿登记与消防检查', sticking: '民宿热度与安全底线冲突', robust: '登记备案与消防整改同步，无证限期办证', aggressive: '关停无证民宿并通报', harmonious: '先整改消防，办证分期推进', delay: '维持经营等检查' },
      { key: 'tour-parking', object: '景区停车与村民拦路收费', actor: '自驾游客', opponent: '拦路收费的村民', resource: '停车场建设资金', sticking: '游客停车与村民收益冲突', robust: '停车场扩容与拦路收费查处同步', aggressive: '查处拦路收费并通报村干部', harmonious: '村民停车场规范收费，扩容分期', delay: '维持乱停等项目立项' },
      { key: 'tour-festival', object: '节庆活动安全与摊位分配', actor: '参加活动的群众', opponent: '争摊位的关系商户', resource: '活动安保与摊位指标', sticking: '节庆热闹与安全秩序冲突', robust: '摊位公开抽签，安保方案先行评审', aggressive: '取消关系商户摊位并通报', harmonious: '先保安全通道，摊位分批分配', delay: '活动延期等方案完善' },
      { key: 'tour-debt', object: '景区投入回收与运营亏损', actor: '景区职工', opponent: '要求政府补贴的运营公司', resource: '文旅扶持资金', sticking: '景区投入与回收周期冲突', robust: '运营审计后分类补贴，亏损责任对表', aggressive: '削减补贴并更换运营团队', harmonious: '先保职工工资，运营提质分期', delay: '继续补贴等客流回升' },
      { key: 'tour-river', object: '漂流项目安全与河道生态', actor: '漂流游客', opponent: '超载运营的漂流公司', resource: '河道监管与救援力量', sticking: '漂流收益与安全生态冲突', robust: '载客上限与救援点位同步核定', aggressive: '停业整顿超载公司', harmonious: '先限流运营，生态修复分期', delay: '维持运营等汛期结束' }
    ],
    'suburban': [
      { key: 'sub-expropriate', object: '征迁补偿尾巴与信访积案', actor: '未签约被征迁户', opponent: '压价征迁的开发商', resource: '征迁补偿资金', sticking: '补偿标准与项目进度冲突', robust: '补偿标准公示复核，积案逐户化解', aggressive: '依法强拆违建户并通报', harmonious: '先签无争议户，积案调解分期', delay: '项目停工等信访平息' },
      { key: 'sub-collective', object: '集体资产出租与村民分红', actor: '集体成员村民', opponent: '低价承租集体资产的关系户', resource: '集体资产监管权', sticking: '资产收益与村民分红冲突', robust: '集体资产公开招租，分红账目公示', aggressive: '追回低价出租差价并移交线索', harmonious: '先公开账目，招租分期规范', delay: '维持原租约等到期' },
      { key: 'sub-logistics', object: '物流园货车扰民与占道', actor: '物流园周边居民', opponent: '占道停靠的货车司机', resource: '货车停车场与执法力量', sticking: '物流效率与居民安宁冲突', robust: '货车停车场扩容与占道查处同步', aggressive: '占道货车全部拖离并罚款', harmonious: '分时停靠，停车场分期建设', delay: '维持占道等园区扩建' },
      { key: 'sub-school', object: '新建小区学位与入学划片', actor: '新小区业主', opponent: '要求跨片入学的开发商承诺户', resource: '学位指标与划片权', sticking: '学位供给与购房承诺冲突', robust: '学位扩容与划片规则同步公示', aggressive: '通报开发商虚假承诺并追责', harmonious: '先保户籍生，承诺户分期分流', delay: '维持划片等新校建成' },
      { key: 'sub-migrant', object: '城中村出租房消防与治安', actor: '租住务工人员', opponent: '违规隔断出租的房东', resource: '消防检查与网格力量', sticking: '租金收益与居住安全冲突', robust: '消防整改与登记备案同步，隔断房限期拆除', aggressive: '查封违规出租房并通报', harmonious: '先整改消防通道，隔断分期拆除', delay: '维持出租等专项检查' },
      { key: 'sub-market', object: '农贸市场搬迁与摊主安置', actor: '市场摊主', opponent: '要求原地保留的关系摊主', resource: '新市场摊位指标', sticking: '城市更新与摊主生计冲突', robust: '新市场摊位公开分配，搬迁补贴对表', aggressive: '限期搬迁并查处占道经营', harmonious: '先搬无争议摊位，争议户调解', delay: '市场维持原地等规划' },
      { key: 'sub-sewage', object: '城乡接合部污水直排', actor: '河道沿线居民', opponent: '直排污水的小作坊', resource: '污水管网建设资金', sticking: '作坊生计与河道水质冲突', robust: '管网接入与直排查处同步', aggressive: '关停直排作坊并通报', harmonious: '先截污纳管，作坊整改分期', delay: '维持直排等管网立项' },
      { key: 'sub-land', object: '都市农业用地与大棚房整治', actor: '种菜农户', opponent: '建大棚房的经营者', resource: '耕地保护执法力量', sticking: '都市农业与耕地红线冲突', robust: '大棚房拆除与农业设施备案同步', aggressive: '强拆大棚房并追责', harmonious: '先拆居住部分，生产设施保留', delay: '维持现状等督查' }
    ],
    'mountain-eco': [
      { key: 'eco-landslide', object: '地质灾害点搬迁安置', actor: '灾害点村民', opponent: '不愿搬迁的留守老人', resource: '搬迁安置资金与宅基地', sticking: '避险搬迁与故土难离冲突', robust: '搬迁安置房先行，老人结对帮扶', aggressive: '强制撤离危房户并封房', harmonious: '先搬最危险户，其余监测预警', delay: '维持监测等雨季结束' },
      { key: 'eco-forest', object: '生态公益林补偿与砍伐', actor: '林农', opponent: '盗伐林木的经营者', resource: '公益林补偿资金', sticking: '生态保护与林农收益冲突', robust: '补偿足额发放与盗伐查处同步', aggressive: '查处盗伐并没收木材', harmonious: '先补补偿欠账，管护分期加强', delay: '维持补偿标准等上级调整' },
      { key: 'eco-road', object: '通村公路塌方与客运班线', actor: '出行村民', opponent: '停运的客运班线经营者', resource: '公路抢修资金', sticking: '道路安全与出行需求冲突', robust: '塌方抢修与临时接驳同步', aggressive: '查处停运经营者并收回线路', harmonious: '先通便道，班线分期恢复', delay: '维持停运等抢修资金' },
      { key: 'eco-teacher', object: '山区教师留不住与村小撤并', actor: '山区学生家长', opponent: '要求撤并村小的教育部门', resource: '教师补贴与校车指标', sticking: '教育质量与就近入学冲突', robust: '教师补贴倾斜与村小保留同步评估', aggressive: '叫停撤并并通报决策部门', harmonious: '先保低年级村小，高年级集中', delay: '维持现状等生源变化' },
      { key: 'eco-water', object: '饮水源保护与养殖退出', actor: '饮水源下游村民', opponent: '水源地养殖户', resource: '养殖退出补偿', sticking: '饮水安全与养殖收益冲突', robust: '退出补偿对表，水源巡查同步', aggressive: '强制关停水源地养殖场', harmonious: '先限养整改，退出分期推进', delay: '维持养殖等补偿资金' },
      { key: 'eco-tourism', object: '生态旅游开发与村民分红', actor: '景区村民', opponent: '独占收益的开发公司', resource: '生态旅游经营权', sticking: '开发收益与村民权益冲突', robust: '经营权公开竞标，村民分红写入合同', aggressive: '收回违规经营权并通报', harmonious: '先分红兑现，合同分期规范', delay: '维持原合同等到期' },
      { key: 'eco-clinic', object: '村卫生室医生与巡回医疗', actor: '山区村民', opponent: '不愿下乡的乡镇医生', resource: '村医补贴与巡回车', sticking: '医疗可及与医生意愿冲突', robust: '村医补贴倾斜与巡回医疗排表同步', aggressive: '通报拒下乡医生并扣绩效', harmonious: '先保巡回频次，村医培养分期', delay: '维持现状等招聘' },
      { key: 'eco-fire', object: '森林防火与野外用火', actor: '林区村民', opponent: '违规烧荒的农户', resource: '防火巡查与扑火队伍', sticking: '农事用火与森林安全冲突', robust: '防火巡查与农事用火报备同步', aggressive: '查处违规用火并通报村干部', harmonious: '分时段报备用火，巡查加强', delay: '维持现状等防火期结束' }
    ],
    'old-industrial': [
      { key: 'old-reform', object: '厂办大集体改制遗留', actor: '大集体职工', opponent: '推诿安置的改制企业', resource: '改制安置资金', sticking: '历史遗留与安置标准冲突', robust: '遗留问题清单公示，安置标准统一', aggressive: '查封企业资产优先安置', harmonious: '先安置退休职工，在职分期', delay: '维持现状等政策' },
      { key: 'old-pension', object: '社保欠账与退休金发放', actor: '退休职工', opponent: '拖欠社保的老国企', resource: '社保基金与财政垫付', sticking: '企业效益与养老保障冲突', robust: '财政垫付保发放，欠账追缴同步', aggressive: '查封欠费企业账户', harmonious: '先保退休金，欠账分期追缴', delay: '等企业效益好转' },
      { key: 'old-plant', object: '老厂房改造与职工宿舍', actor: '老厂区职工家属', opponent: '要求商业开发的开发商', resource: '老厂区改造资金', sticking: '工业遗产与商业价值冲突', robust: '厂房改造方案听证，宿舍先行修缮', aggressive: '叫停违规开发并追责', harmonious: '先修宿舍，厂房业态分期导入', delay: '维持现状等规划' },
      { key: 'old-pollution', object: '化工存量污染与居民搬迁', actor: '化工厂周边居民', opponent: '超标排放的老化工企业', resource: '污染治理与搬迁资金', sticking: '化工产值与居民健康冲突', robust: '排放达标与居民搬迁同步排表', aggressive: '停产整治超标企业', harmonious: '先限产减排，搬迁分期推进', delay: '维持生产等技改资金' },
      { key: 'old-debt', object: '国企平台债务叠加到期', actor: '国企职工', opponent: '要求政府兜底的平台公司', resource: '债务置换与资产处置', sticking: '债务到期与财政兜底冲突', robust: '债务摸底分类置换，资产处置公开', aggressive: '平台债务压回企业自担', harmonious: '先置换到期部分，处置分期', delay: '展期续贷等政策' },
      { key: 'old-skill', object: '产业工人转岗与技能培训', actor: '转岗工人', opponent: '套取培训补贴的机构', resource: '技能培训补贴', sticking: '转岗需求与培训实效冲突', robust: '培训与岗位对接，补贴按就业兑现', aggressive: '查处套取补贴机构并追回', harmonious: '先培训紧缺工种，其余分期', delay: '维持培训等企业招工' },
      { key: 'old-heating', object: '老旧小区供热管网改造', actor: '老小区居民', opponent: '推诿改造的供热公司', resource: '供热改造资金', sticking: '供热质量与改造成本冲突', robust: '管网改造与温度达标同步考核', aggressive: '通报供热公司并扣补贴', harmonious: '先改造最冷楼栋，其余分期', delay: '维持现状等供暖季结束' },
      { key: 'old-market', object: '老工业区菜市场与占道经营', actor: '周边居民', opponent: '占道经营的摊贩', resource: '市场改造摊位', sticking: '居民买菜与道路秩序冲突', robust: '市场改造与摊位分配同步', aggressive: '清理占道摊贩并罚款', harmonious: '先划临时摊位，改造分期', delay: '维持占道等改造立项' }
    ],
    'coastal': [
      { key: 'coast-port', object: '港口扩建与渔民转产', actor: '转产渔民', opponent: '压价补偿的港口公司', resource: '转产安置与补偿资金', sticking: '港口发展与渔民生计冲突', robust: '补偿标准公示，转产培训同步', aggressive: '叫停违规扩建并追责', harmonious: '先补偿后施工，转产分期', delay: '扩建暂停等补偿谈拢' },
      { key: 'coast-fishery', object: '禁渔期执法与渔民收入', actor: '休渔渔民', opponent: '偷捕的渔船主', resource: '禁渔补贴与执法力量', sticking: '渔业资源与渔民收入冲突', robust: '禁渔补贴足额与偷捕查处同步', aggressive: '扣押偷捕渔船并通报', harmonious: '先发补贴，执法分段加强', delay: '维持现状等开渔' },
      { key: 'coast-aquaculture', object: '海水养殖尾水与海域使用', actor: '养殖户', opponent: '无证养殖的经营者', resource: '海域使用权与尾水治理', sticking: '养殖收益与海水水质冲突', robust: '海域确权与尾水治理同步', aggressive: '清退无证养殖并通报', harmonious: '先治理尾水，确权分期推进', delay: '维持养殖等规划' },
      { key: 'coast-trade', object: '外贸订单波动与企业用工', actor: '外贸企业工人', opponent: '拖欠工资的出口企业', resource: '稳岗补贴与订单对接', sticking: '订单波动与工资保障冲突', robust: '稳岗补贴与欠薪查处同步', aggressive: '查封欠薪企业账户', harmonious: '先保工资发放，订单对接分期', delay: '等订单回升再处理' },
      { key: 'coast-typhoon', object: '台风避险与渔船回港', actor: '出海渔民家属', opponent: '不愿回港的船主', resource: '避风港与救援力量', sticking: '渔获收益与台风安全冲突', robust: '回港令与避风港调度同步公开', aggressive: '强制召回并通报船主', harmonious: '分批回港，救援待命', delay: '维持出海等台风路径明确' },
      { key: 'coast-beach', object: '海滩浴场秩序与摊位收费', actor: '海滩游客', opponent: '乱收费的摊位经营者', resource: '浴场管理与救生力量', sticking: '旅游收益与浴场安全冲突', robust: '摊位公开招租，救生点位同步核定', aggressive: '查处乱收费并清退摊位', harmonious: '先规范收费，招租分期', delay: '维持现状等旺季结束' },
      { key: 'coast-coldchain', object: '冷链物流园用地与用电', actor: '水产加工企业', opponent: '争用地指标的关系企业', resource: '用地指标与电力增容', sticking: '冷链需求与指标盘子冲突', robust: '用地用电公开排序，优先保鲜企业', aggressive: '取消关系企业指标并通报', harmonious: '先保现有企业扩容，新项目分期', delay: '维持现状等指标下达' },
      { key: 'coast-seawall', object: '海堤加固与沿海村庄安全', actor: '沿海村民', opponent: '偷采海砂的经营者', resource: '海堤加固资金', sticking: '海砂收益与海岸安全冲突', robust: '海堤加固与偷采查处同步', aggressive: '扣押偷采设备并移送线索', harmonious: '先加固险段，查处分期加强', delay: '维持监测等资金' }
    ],
    'border': [
      { key: 'border-trade', object: '边贸互市摊位与通关秩序', actor: '边贸商户', opponent: '走私夹带的经营者', resource: '互市摊位与通关通道', sticking: '边贸繁荣与口岸安全冲突', robust: '摊位公开分配，通关查验同步加强', aggressive: '查处走私夹带并清退摊位', harmonious: '先规范摊位，查验分期升级', delay: '维持现状等口岸政策' },
      { key: 'border-herd', object: '草场承包与牲畜疫病', actor: '牧民', opponent: '超载放牧的大户', resource: '草场补贴与防疫力量', sticking: '放牧收益与草场退化冲突', robust: '草畜平衡核定与防疫同步', aggressive: '查处超载放牧并扣补贴', harmonious: '先防疫保畜，减畜分期推进', delay: '维持放牧等补贴调整' },
      { key: 'border-school', object: '边境村小与双语教师', actor: '边境村家长', opponent: '要求撤并的学区', resource: '双语教师编制与补贴', sticking: '就近入学与师资供给冲突', robust: '双语教师倾斜配置，村小保留评估', aggressive: '叫停撤并并通报学区', harmonious: '先保低年级，高年级集中', delay: '维持现状等生源' },
      { key: 'border-road', object: '边境公路养护与巡逻通道', actor: '边境村民', opponent: '超载损路的运输车队', resource: '公路养护资金', sticking: '运输收益与道路完好冲突', robust: '养护与治超同步，通道保畅', aggressive: '超载车辆禁行并罚款', harmonious: '限载通行，养护分期', delay: '维持现状等养护资金' },
      { key: 'border-clinic', object: '边境卫生院医生与急救转运', actor: '边境村民', opponent: '不愿驻边的医生', resource: '驻边补贴与救护车', sticking: '医疗可及与驻边意愿冲突', robust: '驻边补贴倾斜与转运排表同步', aggressive: '通报拒驻边医生并扣绩效', harmonious: '先保急救转运，医生轮换', delay: '维持现状等招聘' },
      { key: 'border-water', object: '边境村寨饮水与季节性缺水', actor: '缺水村寨村民', opponent: '争水源的上游村寨', resource: '饮水工程资金', sticking: '水源分配与村寨关系冲突', robust: '水源调度排表与工程建设同步', aggressive: '查处抢水并通报村干部', harmonious: '先送水保供，工程分期建设', delay: '维持送水等工程立项' },
      { key: 'border-market', object: '边境集市秩序与假冒商品', actor: '赶集村民', opponent: '售假商户', resource: '市场监管力量', sticking: '集市繁荣与商品质量冲突', robust: '假冒查处与摊位规范同步', aggressive: '查封售假摊位并通报', harmonious: '先查食品药品，其余分期规范', delay: '维持集市等专项检查' },
      { key: 'border-power', object: '边境村寨电网与停电抢修', actor: '边境村民', opponent: '窃电的经营者', resource: '农网改造资金', sticking: '供电可靠与改造成本冲突', robust: '农网改造排序公示，窃电查处同步', aggressive: '查处窃电并停电整顿', harmonious: '先改造停电频发村寨', delay: '维持抢修等改造资金' }
    ],
    'innovation': [
      { key: 'inn-talent', object: '人才房分配与企业排队', actor: '等人才房的工程师', opponent: '虚报人才的企业', resource: '人才房房源', sticking: '人才引进与房源供给冲突', robust: '人才房评分公示，虚报企业清退', aggressive: '取消虚报企业配额并通报', harmonious: '先配紧缺人才，其余排队公示', delay: '维持排队等新房源' },
      { key: 'inn-degree', object: '学位紧张与人才子女入学', actor: '人才子女家长', opponent: '要求插队入学的企业', resource: '学位指标', sticking: '人才政策与学位公平冲突', robust: '学位扩容与入学规则同步公示', aggressive: '通报插队企业并取消优惠', harmonious: '先保户籍生，人才子女分流', delay: '维持划片等新校建成' },
      { key: 'inn-land', object: '科创园区用地与研发楼闲置', actor: '等研发楼的科创企业', opponent: '圈楼转租的入驻企业', resource: '园区楼宇处置权', sticking: '科创落地与圈楼收益冲突', robust: '闲置楼宇公开招租，转租查处同步', aggressive: '收回圈楼企业楼宇并通报', harmonious: '先租闲置楼，处置分期', delay: '维持现状等企业退出' },
      { key: 'inn-fund', object: '科创基金投向与项目筛选', actor: '等融资的初创企业', opponent: '要求关系投资的项目方', resource: '科创基金额度', sticking: '基金收益与扶持初创冲突', robust: '基金评审公开，关系项目回避', aggressive: '取消关系投资并通报评审人', harmonious: '先投成熟项目，初创分期评审', delay: '基金暂停等审计' },
      { key: 'inn-data', object: '政务数据共享与企业诉求', actor: '办事企业', opponent: '不愿共享数据的部门', resource: '数据共享平台权限', sticking: '数据安全与办事效率冲突', robust: '数据目录清单公示，共享考核同步', aggressive: '通报不共享部门并约谈负责人', harmonious: '先共享高频数据，敏感分期', delay: '维持现状等平台升级' },
      { key: 'inn-rent', object: '写字楼租金与初创企业成本', actor: '初创企业', opponent: '抬高租金的楼宇业主', resource: '租金补贴资金', sticking: '楼宇收益与创业成本冲突', robust: '租金补贴对表，哄抬租金查处', aggressive: '限租金涨幅并通报业主', harmonious: '先补贴紧缺企业，谈判分期', delay: '等市场租金回落' },
      { key: 'inn-traffic', object: '科创园区通勤与地铁接驳', actor: '园区员工', opponent: '占道停靠的网约车', resource: '接驳公交指标', sticking: '通勤需求与道路秩序冲突', robust: '接驳线路加密与占道查处同步', aggressive: '网约车禁停园区门口并罚款', harmonious: '分时停靠，接驳分期加密', delay: '维持现状等地铁开通' },
      { key: 'inn-ip', object: '知识产权纠纷与企业维权', actor: '被侵权科创企业', opponent: '仿冒产品的经营者', resource: '知识产权执法力量', sticking: '创新保护与市场竞争冲突', robust: '侵权查处与维权援助同步', aggressive: '查封仿冒产品并通报', harmonious: '先调解赔偿，查处分期', delay: '等法院判决再处理' }
    ]
  };
  var PLACE_MATTER_FORMS = [
    { key: 'scarcity', suffix: '盘子不够分', tail: '资源只够先办一批，先给谁、谁排队，本月底前要定。',
      robustTail: '，排序公示不留暗箱', aggressiveTail: '，不留排队口子',
      harmoniousTail: '，分两批兑现', delayTail: '，等盘子补齐再分' },
    { key: 'deadline', suffix: '节点压到跟前', tail: '上级考核节点在月底，材料与现场对不上，先报了核验会被打回。',
      robustTail: '，赶在节点前做实', aggressiveTail: '，节点前必须见结果',
      harmoniousTail: '，先报已完成部分', delayTail: '，错过节点也要等条件' },
    { key: 'complaint', suffix: '群众联名反映', tail: '群众已经联名反映两次，再拖要去上级部门，期限本月内。',
      robustTail: '，当面答复并公示时限', aggressiveTail: '，先查带头造谣的',
      harmoniousTail: '，先办最集中的诉求', delayTail: '，等反映平息再说' },
    { key: 'audit', suffix: '核验打回来了', tail: '上月报送被核验打回，卡点没有闭环，承办单位想先报完成。',
      robustTail: '，逐项整改后重新报验', aggressiveTail: '，追究报送失实',
      harmoniousTail: '，先整改无争议项', delayTail: '，等下轮核验再处理' }
  ];
  MC.placeMatterSeeds = PLACE_MATTER_SEEDS;
  MC.createPlaceMatter = function (core, profile, identityClass, memberRole) {
    var pp = MC.placeProfileFor(profile);
    var seeds = PLACE_MATTER_SEEDS[pp.archetype] || [];
    if (!seeds.length || pp.band === 'central') return null;
    var month = Math.max(1, core.month || 1);
    var seed = pickCareer(core, seeds, function (sd) {
      return { kind: 'place-matter:' + pp.archetype,
        topic: 'place|' + pp.archetype + '|' + sd.object,
        seed: 'place-seed:' + pp.archetype + ':' + sd.key };
    }, { record: true, placeSeed: pp.place });
    var form = pickCareer(core, PLACE_MATTER_FORMS, function (f) {
      return { kind: 'place-form:' + f.key,
        topic: 'place|' + pp.archetype + '|' + seed.object + ':' + f.key, form: f.key };
    }, { record: true, placeSeed: pp.place });
    var seedId = 'place-' + pp.archetype + '-' + seed.key + '-' + form.key + '-' + month;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var variant = MC.variantPlacesFor(core, profile)[
      Math.floor(hash(seedId + '|variant') * 8) % 8];
    var matter = MC.createMatter(core, {
      seedId: seedId,
      title: pp.place + seed.object + '：' + form.suffix,
      body: pp.place + '是' + pp.industry + '的底子，' + pp.baggage + '还没清。' +
        seed.actor + '等着答复，' + seed.opponent + '不认账，卡在' + seed.sticking +
        '，手里能动的是' + seed.resource + '。' + variant + '那边已经先闹起来了。' + form.tail,
      source: 'team-place', identityClass: identityClass || 'team',
      kind: 'matter', weight: 2,
      urgency: 76 + Math.floor(hash(seedId) * 16),
      impact: 62 + Math.floor(hash(seedId + 'i') * 22),
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'team-place', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2, place: pp.place,
      actors: [{ role: 'affected-group', name: seed.actor },
        { role: 'counterparty', name: seed.opponent }],
      context: { object: seed.object, opponent: seed.opponent, resource: seed.resource,
        sticking: seed.sticking, actor: seed.actor, form: form.key,
        placeArchetype: pp.archetype, deadlineText: '本月内',
        decisionObject: seed.object + '怎么定' },
      complication: pp.archetype,
      options: teamOptions('member', { object: seed.object,
        robust: seed.robust + form.robustTail,
        aggressive: seed.aggressive + form.aggressiveTail,
        harmonious: seed.harmonious + form.harmoniousTail,
        delay: seed.delay + form.delayTail,
        robustTeam: memberRole ? [{ role: memberRole, delta: 2 }] : [],
        aggressiveTeam: memberRole ? [{ role: memberRole, delta: -3 }] : [],
        harmoniousTeam: memberRole ? [{ role: memberRole, delta: 3 }] : [],
        delayTeam: memberRole ? [{ role: memberRole, delta: -2 }] : [] })
    });
    recordRepetition(core, matter);
    return matter;
  };
  /* 画像专属会议议题：进会议议题候选池，与通用议题按生涯账竞争 */
  MC.placeMeetingTopics = function (profile, meeting) {
    var pp = MC.placeProfileFor(profile);
    var seeds = PLACE_MATTER_SEEDS[pp.archetype] || [];
    if (!seeds.length || pp.band === 'central') return [];
    return seeds.slice(0, 4).map(function (sd, i) {
      return { key: 'place-' + pp.archetype + '-' + sd.key,
        domain: ['fiscal', 'project', 'livelihood', 'stability'][i % 4],
        meeting: meeting || 'party', title: pp.place + sd.object + '专题',
        risk: 62 + i * 4,
        body: sd.actor + '与' + sd.opponent + '僵持，卡在' + sd.sticking +
          '，' + pp.baggage + '压着盘子，会议要定排序与责任。',
        placeArchetype: pp.archetype };
    });
  };
  MC.ensureLeadershipSupply = function (core, profile, forceQuota) {
    var role = MC.playerTeamRole(profile);
    if (!role) return [];
    var team = MC.ensureTeam(core, profile), b = bandInfo(profile.band || 'county');
    if (team.lastDecayMonth !== Math.max(1, core.month || 1)) {
      team.lastDecayMonth = Math.max(1, core.month || 1);
      team.members.forEach(function (m) {
        if (m.isPlayer) return;
        var abs = Math.abs(m.relation);
        var decay = abs > 38 ? 3 : abs > 28 ? 2 : abs > 15 ? 1 : 0;
        if (decay) m.relation += m.relation > 0 ? -decay : decay;
        m.stance = m.relation >= 12 ? '支持' : m.relation <= -8 ? '掣肘' : '中立';
      });
    }
    if (['secretary','head','deputySec','exec','viceSocial','chairman','premier'].indexOf(role) >= 0)
      MC.ensureLeadershipProjects(core, profile);
    var month = Math.max(1, core.month || 1);
    var kind = teamKind(profile);
    var quota = forceQuota || (kind === 'central' ? { chairman: 6, premier: 6 }[role] || 2 :
      kind === 'town' || kind === 'street' ?
      { secretary: 4, head: 4, deputySec: 3, exec: 3, viceSocial: 2 }[role] || 2 :
      { secretary: 5, head: 4, deputySec: 3, exec: 3, viceSocial: 2 }[role] || 1);
    /* 镇街干部实体事项占属地槽位：班子配额相应减1，会议不被挤出。 */
    if (!forceQuota && (kind === 'town' || kind === 'street') &&
        core.matters.some(function (m) {
          return m.channel === 'grassroots-cadre' && m.createdMonth === month &&
            m.seatProfileId === profile.id; }))
      quota = Math.max(2, quota - 1);
    var openTeam = openMatters(core).filter(function (m) {
      return (((m.source && m.source.indexOf('team-') === 0) || m.channel === 'handover') ||
        (m.channel === 'state-driven' && MC.identityClassOf(core, m) === 'team')) &&
        !MC.isReturnMatter(m);
    }).length;
    var created = [];
    function memberRef(r) {
      var m = teamMember(core, r);
      return m ? m.title + m.name : (b[r] || '班子成员');
    }
    /* 会议议题：书记/县长/专职副书记/常务每月一件，常委/副县长隔月一件。 */
    var meetingDue = quota >= 4 ||
      ['secretary','head','chairman','premier'].indexOf(role) >= 0 || month % 2 === 1;
    var openMeeting = openMatters(core).some(function (m) { return m.meeting && m.meeting.topic; });
    if (meetingDue && !openMeeting) { /* 会议是固定制度，不被状态供给挤掉 */
      var topicPool = meetingTopicsFor(kind);
      var meetingKind = (role === 'head' || role === 'exec' || role === 'viceSocial' ||
        role === 'premier') ? 'gov' : 'party';
      topicPool = topicPool.concat(MC.placeMeetingTopics(profile, meetingKind));
      var topics = topicPool.filter(function (t) {
        if (role === 'chairman') return t.meeting === 'party' || t.meeting === 'bureau';
        if (role === 'premier') return t.meeting === 'gov';
        if (role === 'secretary' || role === 'deputySec') return t.meeting === 'party';
        if (role === 'head' || role === 'exec' || role === 'viceSocial') return t.meeting === 'gov';
        return t.meeting === 'party';
      });
      /* 会议议题按生涯已用账选：平调换属地不重洗议题池，
       * 属地画像亲和（债务重→财政议题、积压重→督查议题）加权。 */
      var ppMeeting = MC.placeProfileFor(profile);
      var def = pickCareer(core, topics, function (t) {
        return { kind: 'meeting:' + t.domain + ':' + t.meeting, topic: '议题:' + t.title, seed: 'meeting-topic:' + t.key };
      }, { placeSeed: ppMeeting.place, affinityFn: function (t) {
        if (t.placeArchetype) return 3;
        return placeAffinity(ppMeeting, { fiscal: 'fiscal', project: 'project',
          livelihood: 'livelihood', personnel: 'personnel', discipline: 'supervision',
          stability: 'petition', reform: 'direction', emergency: 'emergency' }[t.domain] || t.domain);
      } });
      var proposerRole = kind === 'central' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'polaff', propaganda: 'prop',
           reform: 'office', project: 'vp2', fiscal: 'vp1', livelihood: 'vp4',
           emergency: 'vp3' }[def.domain] || 'office') :
        def.meeting === 'party' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'deputySec', propaganda: 'prop',
           reform: 'deputySec', project: 'head', fiscal: 'exec', livelihood: 'viceSocial' }[def.domain] || 'office') :
        ({ fiscal: 'exec', project: 'viceStanding', livelihood: 'viceSocial',
           emergency: 'policeVice', personnel: 'org' }[def.domain] || 'exec');
      if (proposerRole === role || !teamMember(core, proposerRole))
        proposerRole = kind === 'central' ? (role === 'premier' ? 'vp1' : 'office') :
          def.meeting === 'party' ? (teamMember(core, 'office') ? 'office' : 'deputySec') : 'exec';
      created.push(MC.createTeamMeetingMatter(core, profile,
        Object.assign({}, def, { proposerRole: proposerRole })));
    }
    if (quota === 1 && !meetingDue) return created;
    /* 主官升级真实化：条线事项处理结果/积压/风险触发的升级事项
     * 先占槽位（主官每月至多2件），池生成只补剩余位置。 */
    var targetReal = quota >= 5 ? 2 : quota >= 3 ? 1 : 0;
    var realMade = 0;
    while (realMade < targetReal) { /* 真实升级是后果链，不被状态供给挤掉 */
      var realEsc = createRealEscalationMatter(core, profile, { identityClass: 'team' });
      if (!realEsc) break;
      created.push(realEsc); realMade += 1;
    }
    /* 属地专属事项占班子配额（中央除外）：先占1件，非条线之后
     * 主官再占第2件——替换通用池事项，不同画像属地的收件箱
     * 构成真正不同；非条线每月1件不被挤掉。 */
    var placeTarget = kind === 'central' ? 0 : quota >= 4 ? 2 : quota >= 2 ? 1 : 0;
    var placeMade = 0;
    var makePlace = function () {
      if (placeMade >= placeTarget || openTeam + created.length >= quota) return;
      var placeMatter = MC.createPlaceMatter(core, profile, 'team',
        role === 'secretary' ? 'exec' : role === 'head' ? 'secretary' : 'exec');
      if (placeMatter) { created.push(placeMatter); placeMade += 1; }
    };
    makePlace();
    /* 非条线渠道占班子配额槽位（不加箱）：主官每月1件，
     * 乡镇街道主官每2月1件（另有干部实体事项占属地槽位）。 */
    if (quota >= 2 &&
        MC.nonLineDue(core, profile,
          kind === 'town' || kind === 'street' ? 2 : 1)) {
      var leaderNonLine = MC.createNonLineMatter(core, profile, 'team');
      if (leaderNonLine) created.push(leaderNonLine);
    }
    makePlace();
    var poolKey = kind === 'town' ?
        (role === 'secretary' ? 'townSecretary' : role === 'head' ? 'townHead' : 'townVice') :
      kind === 'street' ?
        (role === 'secretary' ? 'streetSecretary' : role === 'head' ? 'streetHead' : 'streetVice') :
      kind === 'city' && role === 'secretary' ? 'citySecretary' :
      kind === 'city' && role === 'head' ? 'cityHead' :
      kind === 'province' && role === 'secretary' ? 'provSecretary' :
      kind === 'province' && role === 'head' ? 'provHead' :
      kind === 'central' && TEAM_MATTER_POOLS[role] ? role :
      TEAM_MATTER_POOLS[role] ? role : role === 'viceSocial' ? 'vice' : 'standing';
    var pool = TEAM_MATTER_POOLS[poolKey];
    var ppPool = MC.placeProfileFor(profile);
    /* 中央选项尾巴（样本毛病1）：不再四条通用尾巴按 cycle 轮贴。
     * 尾巴池按策略扩到6条、带事项决策对象、主席/总理各有座位
     * 口径，同一尾巴月内限次（used 计数选最少用者）。 */
    var usedCentralTails = {};
    function centralTail(strategy, item, cycle) {
      var obj = item.object || '这件事';
      var pools = {
        robust: role === 'chairman'
          ? ['，主席定调后' + obj + '全国统一执行，例外逐项报批',
             '，' + obj + '的刚性底线与问责尺度一并定清',
             '，' + obj + '先核实绩再定规则，不带病推开',
             '，' + obj + '的人事与责任清单同步公开',
             '，' + obj + '的授权边界写清，省份细化空间留足',
             '，' + obj + '的全国口径与考核挂钩']
          : role === 'premier'
          ? ['，政务院按' + obj + '排序切分盘子，公式公开测算',
             '，' + obj + '的额度与整改挂钩，省份对表交账',
             '，' + obj + '先保刚性与民生，非急需分期排',
             '，' + obj + '的执行节点与资金拨付同步排表',
             '，' + obj + '的部委分工与省份责任一并交账',
             '，' + obj + '按成熟度排序，落选的书面说明']
          : ['，' + obj + '的全国规则与责任清单一并公开',
             '，' + obj + '先定刚性底线，省份细化边界写清',
             '，' + obj + '按统一口径执行，例外逐项报批',
             '，' + obj + '的排序依据与整改清单同步下发',
             '，' + obj + '先核实绩再定规则，不带病推开',
             '，' + obj + '的授权边界与问责尺度一并定清'],
        aggressive: ['，' + obj + '逾期未改的部委省份公开通报',
          '，' + obj + '责任人会上说明，整改不到位问责',
          '，' + obj + '先查数据与执行打折的省份',
          '，' + obj + '不服从统一口径的省份会上说明',
          '，' + obj + '的托请说情一律留痕', ''],
        harmonious: ['，' + obj + '先统一刚性部分，弹性部分留省份细化',
          '，' + obj + '分步推开，每步核验后再扩',
          '，' + obj + '先保底线与急难部分，其余排期',
          '，' + obj + '新老口径设过渡期，节点公开',
          '，' + obj + '先定无争议部分，争议项专题协调', ''],
        delay: role === 'chairman'
          ? ['，' + obj + '等常委会专题研究再定调', '，' + obj + '先观察一个月执行数据',
             '，' + obj + '维持现行口径，下月再议', '，' + obj + '等核查结论齐全再定',
             '，' + obj + '暂缓定案，部委先摸底', '']
          : ['，' + obj + '维持现行口径，下月再议', '，' + obj + '等核查结论齐全再定',
             '，' + obj + '先观察一个月执行数据', '，' + obj + '暂缓定案，部委先摸底',
             '，' + obj + '等常务会专题研究再下发', '']
      };
      var arr = pools[strategy] || [''];
      var start = Math.floor(hash(role + '|' + item.kind + '|' + strategy + '|' + cycle) * arr.length);
      var best = arr[start], bestUsed = Infinity;
      for (var i = 0; i < arr.length; i++) {
        var cand = arr[(start + i) % arr.length];
        var used = usedCentralTails[cand] || 0;
        if (used < bestUsed) { bestUsed = used; best = cand; if (!used) break; }
      }
      usedCentralTails[best] = (usedCentralTails[best] || 0) + 1;
      return best;
    }
    var guard = 0;
    while (openTeam + created.length < quota && guard < pool.length * 2) {
      guard += 1;
      /* 池事项按生涯已用账选最少用/最久未用者，画像亲和加权；
       * 不再按月份轮换——平调换属地、换座位都不重置池子。 */
      var openTitles = {};
      openMatters(core).forEach(function (m) { openTitles[m.title] = true; });
      created.forEach(function (m) { openTitles[m.title] = true; });
      var item = pickCareer(core, pool, function (it) {
        return { kind: 'team-' + it.kind + ':' + it.kind,
          topic: (profile.line || '') + '|' + it.object + ':' + it.kind,
          seed: 'team-pool:' + poolKey + ':' + it.kind };
      }, { record: true, placeSeed: ppPool.place,
        affinityFn: function (it) { return placeAffinity(ppPool, it.kind); },
        exclude: function (it) { return !!openTitles[fillText(it.title, core, profile, {})]; } });
      if (!item) break;
      var cycle = careerCount(core, 'kind', 'team-' + item.kind + ':' + item.kind);
      var seedId = 'team-' + role + '-' + item.kind + '-' + cycle + '-' + created.length + '-' + month;
      if (core.matters.some(function (m) { return m.seedId === seedId; })) continue;
      var extra = {};
      ['sec','head','deputySec','exec','org','prop','superv','polaff','united','office','govOffice',
       'secGen','govDeputySec','chairman','premier','npcChair','npcVice','linjiang',
       'vp1','vp2','vp3','vp4','govSecGen','supervVice','court','proc',
       'viceStanding','policeVice','police','npc','viceAgri','viceIndustry','viceSocial','viceUrban'].forEach(function (r) {
        extra[r] = memberRef(r);
      });
      var member = teamMember(core, item.member), ally = teamMember(core, item.ally);
      var variantPlaces = MC.variantPlacesFor(core, profile);
      var variant = variantPlaces[(cycle * 3 + created.length) % variantPlaces.length];
      var poolClause = kind === 'central' ? null : placeClause(ppPool, item.kind, cycle + Math.floor(hash(item.title) * 3));
      var matter = MC.createMatter(core, {
        seedId: seedId, title: fillText(item.title, core, profile, extra),
        body: fillText(item.body, core, profile, extra) +
          (poolClause ? poolClause.text + '。' : '') + ({ secretary: '书记不定调，下面没人敢动，期限本月内。',
          head: '钱与排序不定，部门就停摆，期限本月内。',
          townSecretary: '村里都看着镇委表态，期限本月内。',
          townHead: '村书记等着镇政府答复，期限本月内。',
          streetSecretary: '社区都看着工委表态，期限本月内。',
          streetHead: '居民等着办事处答复，期限本月内。',
          citySecretary: '区县书记都看着市委表态，期限本月内。',
          cityHead: '钱与指标不定，区县和局长就停摆，期限本月内。',
          provSecretary: '地市书记都看着省委表态，期限本月内。',
          provHead: '分配公式不定，地市和厅局就停摆，期限本月内。',
          chairman: ['主席不定调，部委和省份就各干各的，期限本月内。',
            '常委们等着主席拍板，省份也在看风向，期限本月内。',
            '口径不定，下面执行就各说各话，期限本月内。',
            '主席不表态，部委的请示就一直压着，期限本月内。',
            '方向不定，省份考核与排序都没法排，期限本月内。',
            '这事只能主席定，拖下去传言先满天飞，期限本月内。'][Math.floor(hash(seedId + '|tail') * 6)],
          premier: ['全国盘子与排序不定，部委和省份就停摆，期限本月内。',
            '总理不定顺序，副总理们没法分盘子，期限本月内。',
            '账算不清，省份全年安排就悬着，期限本月内。',
            '常务会不定，部委请示一直压在政务院，期限本月内。'][Math.floor(hash(seedId + '|tail') * 4)]}[poolKey] || '期限本月内。'),
        source: 'team-' + item.kind, identityClass: 'team', dualRole: role, kind: 'matter', weight: 2,
        urgency: 78 + Math.floor(hash(seedId) * 14), impact: 66 + Math.floor(hash(seedId + 'i') * 20),
        seatProfileId: profile.id,
        seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
        seedLine: profile.line, inboxSourceKind: 'team-' + item.kind, attentionCost: 1,
        resources: { attention: 1 }, deadlineMonth: month + 2,
        actors: [{ role: 'team-member', name: memberLabel(member) },
          { role: 'team-member', name: memberLabel(ally) }],
        context: { object: item.object, opponent: memberLabel(member), resource: '班子议程',
          sticking: '班子意见与责任边界', deadlineText: '本月内', decisionObject: '怎么定' },
        team: { kind: item.kind, memberRole: item.member, allyRole: item.ally },
        complication: poolClause ? poolClause.axis : null, place: ppPool.place,
        options: teamOptions('member', { object: item.object,
          robust: fillText(item.robust, core, profile, extra) + (cycle ?
            (kind === 'central' ? centralTail('robust', item, cycle)
              : ['，先在' + variant + '落地', '，' + variant + '先行试点并公示节点',
                 '，责任人名单与节点一并公示', '，先保' + variant + '急难部分'][cycle % 4]) : ''),
          aggressive: fillText(item.aggressive, core, profile, extra) + (cycle ?
            (kind === 'central' ? centralTail('aggressive', item, cycle)
              : ['，逾期通报', '，不留排队口子', '，责任人会上说明', ''][cycle % 4]) : ''),
          harmonious: fillText(item.harmonious, core, profile, extra) + (cycle ?
            (kind === 'central' ? centralTail('harmonious', item, cycle)
              : ['，先保无争议部分', '，分两批兑现', '，' + variant + '先行', ''][cycle % 4]) : ''),
          delay: fillText(item.delay, core, profile, extra) + (cycle ?
            (kind === 'central' ? centralTail('delay', item, cycle)
              : ['，' + variant + '先维持现状', '，等条件成熟再启动',
                 '，下月再议', '，先观察一个月'][cycle % 4]) : ''),
          robustTeam: [{ role: item.member, delta: 2 }, { role: item.ally, delta: 1 }],
          aggressiveTeam: [{ role: item.member, delta: -3 }],
          harmoniousTeam: [{ role: item.member, delta: 3 }, { role: item.ally, delta: 1 }],
          delayTeam: [{ role: item.member, delta: -2 }] }).sort(function (a, b2) {
          /* 选项顺序按事项轮换，不让玩家背位置 */
          var order = { robust: 0, aggressive: 1, harmonious: 2, delay: 3 };
          var shift = Math.floor(hash(seedId + '|optorder') * 4);
          return ((order[a.strategy] + shift) % 4) - ((order[b2.strategy] + shift) % 4);
        })
      });
      applyPlaceEffects(matter, ppPool);
      created.push(matter);
    }
    created.forEach(function (m) { recordRepetition(core, m); });
    return created;
  };

  /* 乡镇/街道科员属地处境：动词是查清、初审、汇报、留痕，不拍板。 */
  var TERRITORIAL_STAFF_POOLS = {
    town: [
      { kind: 'village', title: '包村走访：低保户情况核实', object: '低保核实',
        body: '包村走访发现一户低保户子女已就业，村干部说先别动名单，县民政局下月抽查。',
        robust: '入户核实收入，留痕后报镇里复核', aggressive: '直接建议取消并通报村里',
        harmonious: '先核实情况，宽限期后再调整', delay: '先不报，等抽查来了再说' },
      { kind: 'land', title: '征地丈量：村民对面积有异议', object: '征地丈量',
        body: '征地丈量时两户村民对面积有异议，村书记催签字，副镇长让你先把表交上去。',
        robust: '复测并拍照留痕，异议写进附表上报', aggressive: '按原面积上报，异议不记录',
        harmonious: '先签无争议户，争议户复测后再签', delay: '丈量表先压着，等村民想通' },
      { kind: 'safety', title: '小作坊隐患排查记录', object: '隐患排查',
        body: '排查发现小作坊消防通道堵死，业主是村里能人，镇里要求隐患月底清零。',
        robust: '拍照登记并下整改单，报副镇长督办', aggressive: '直接上报县应急局要求停产',
        harmonious: '先清通道，其余隐患限期改', delay: '记录先写已整改，下月再看' },
      { kind: 'petition', title: '信访件初核：集体资产出租', object: '信访初核',
        body: '县纪委转来信访件：村集体资产低价出租。材料缺口大，镇纪委让你一周内反馈初核。',
        robust: '调合同与账目，初核意见留痕上报', aggressive: '直接建议问责村书记',
        harmonious: '先核合同程序，价格问题请评估', delay: '材料先放着，等村里补齐' }
    ],
    street: [
      { kind: 'grid', title: '网格走访：独居老人情况核实', object: '网格走访',
        body: '网格走访发现独居老人子女失联，社区书记说先别上报，街道下月考核网格办结率。',
        robust: '入户核实并登记，报社区与街道复核', aggressive: '直接上报县民政局要求安置',
        harmonious: '先联系亲属与志愿者结对，再上报', delay: '先不报，等考核过了再说' },
      { kind: 'relief', title: '救助初审：材料与实际对不上', object: '救助初审',
        body: '救助初审材料显示无收入，走访发现申请人在商圈摆摊，社区干部催你签字。',
        robust: '复核收入并留痕，初审意见如实上报', aggressive: '直接退回并通报社区',
        harmonious: '先核实摆摊收入，再定初审意见', delay: '材料先压着，等申请人补齐' },
      { kind: 'property', title: '物业投诉登记：电梯停运', object: '物业投诉',
        body: '小区电梯停运三天，居民堵社区要求街道接管，物业说维修基金没批下来。',
        robust: '登记诉求并拍照，报副主任协调住建局', aggressive: '直接上报要求处罚物业',
        harmonious: '先协调临时维修，基金手续同步办', delay: '登记先放着，等物业自己修' },
      { kind: 'safety', title: '九小场所隐患排查记录', object: '隐患排查',
        body: '排查发现餐饮店燃气隐患，业主说街道没执法权管不着，隐患月底要清零。',
        robust: '拍照登记并下提示单，报副主任上报县局', aggressive: '直接上报县应急局要求停业',
        harmonious: '先改燃气隐患，其余限期改', delay: '记录先写已整改，下月再看' }
    ]
  };
  MC.ensureTerritorialStaffSupply = function (core, profile) {
    var kind = teamKind(profile);
    if ((kind !== 'town' && kind !== 'street') || profile.seat !== 'staff') return [];
    var month = Math.max(1, core.month || 1);
    var open = openMatters(core).filter(function (m) {
      return m.source && m.source.indexOf('territorial-') === 0 && !MC.isReturnMatter(m);
    }).length;
    var pool = TERRITORIAL_STAFF_POOLS[kind], created = [], guard = 0;
    while (open + created.length < 2 && guard < pool.length * 2) {
      guard += 1;
      var item = pickCareer(core, pool, function (it) {
        return { kind: 'territorial-' + it.kind + ':' + it.kind, topic: 'territorial|' + it.object + ':' + it.kind };
      }, { record: true });
      var seedId = 'territorial-' + kind + '-staff-' + item.kind + '-' + month + '-' + created.length;
      if (core.matters.some(function (m) { return m.seedId === seedId; })) continue;
      var staffRoster = MC.grassrootsCadresFor(core, profile);
      var staffCadre = staffRoster ? pickCadre(core, profile) : null;
      created.push(MC.createMatter(core, {
        seedId: seedId, title: item.title,
        body: (staffCadre ? staffCadre.title + staffCadre.name + '在场：' : '') +
          item.body + '期限本月内。',
        grassroots: staffCadre ? { cadreId: staffCadre.id, cadreName: staffCadre.name,
          cadreTitle: staffCadre.title, unit: staffCadre.unit, form: 'staff-matter',
          rosterKey: staffRoster.key } : null,
        actors: staffCadre ? [{ role: 'grassroots-cadre',
          name: staffCadre.title + staffCadre.name }] : [],
        source: 'territorial-' + item.kind, kind: 'matter', weight: 2,
        urgency: 74 + Math.floor(hash(seedId) * 14), impact: 55,
        seatProfileId: profile.id,
        seat: { line: profile.line, band: profile.band, kind: 'staff', scope: profile.scope },
        seedLine: profile.line, inboxSourceKind: 'territorial-' + item.kind, attentionCost: 1,
        resources: { attention: 1 }, deadlineMonth: month + 2,
        context: { object: item.object, opponent: '村/社区干部', resource: '属地记录',
          sticking: '初审与留痕', deadlineText: '本月内', decisionObject: '怎么核实上报' },
        options: teamOptions('member', { object: item.object, robust: item.robust,
          aggressive: item.aggressive, harmonious: item.harmonious, delay: item.delay })
      }));
    }
    created.forEach(function (m) { recordRepetition(core, m); });
    return created;
  };
  /* ---- 村/社区干部实体、离任交接、非条线渠道（段B第3/4/5项）----
   * 三类事项都占现有收件箱配比槽位（条线/班子/上级名额内替换），
   * 不加箱、不挤占条线与班子主体：身份构成（双重3/2/1、高配
   * 上级/下级/交叉、主席全班子）保持不变，渠道用 matter.channel
   * 与 inboxSourceKind 标记。重复控制继续走生涯已用账。 */
  /* 村/社区干部名与村/社区名走统一实体生成器+生涯已用账（旧24人
   * 固定池+10个固定村名跨属地全重复）：同属地同一批人，换属地
   * 新村名新人且不与生涯已用重名。 */
  var CADRE_TRAITS = ['能人治村、说话管用','老书记威望高、宗族影响大','年轻书记干劲足、经验浅',
    '群众基础好、账目经得起查','账目不清、群众有反映','派系对立、两边都不服','项目配合积极、要政策要资金',
    '守摊子、怕担责','调解能力强、信访压得住','考核年年靠后、班子不齐'];
  /* 描述性 trait 映射到 NPC 五类性情（审计4）：此前村干部 trait
   * 永不命中抢政绩/争资金/护下属/避责任/守程序分支。展示文本
   * 仍用原 trait，分支判断用 nature；旧存档干部按 trait 现映射。 */
  var CADRE_NATURE = {
    '能人治村、说话管用': '抢政绩', '老书记威望高、宗族影响大': '护下属',
    '年轻书记干劲足、经验浅': '争资金', '群众基础好、账目经得起查': '守程序',
    '账目不清、群众有反映': '避责任', '派系对立、两边都不服': '护下属',
    '项目配合积极、要政策要资金': '争资金', '守摊子、怕担责': '避责任',
    '调解能力强、信访压得住': '守程序', '考核年年靠后、班子不齐': '避责任' };
  MC.cadreNatureOf = function (cadre) {
    if (!cadre) return null;
    return cadre.nature || CADRE_NATURE[cadre.trait] || null;
  };
  function cadreAppeals(pp, kind) {
    var pool = [];
    if (pp.industryHeat >= 68) pool.push(kind === 'town' ? '园区征地补偿与车间用工名额' : '商圈改造补偿与商户安置');
    if (pp.backlogLevel >= 68) pool.push(kind === 'town' ? '集体资产出租积案与信访户息访' : '老旧小区积案与信访户息访');
    if (pp.fiscalStress >= 68) pool.push(kind === 'town' ? '村级运转经费与干部待遇兑现' : '社区运转经费与网格员待遇兑现');
    if (pp.cohesion <= 56) pool.push(kind === 'town' ? '换届派系平衡与后备人选' : '换届人选平衡与支部班子补齐');
    if (pp.debtStress >= 68) pool.push(kind === 'town' ? '村级工程尾款与债务化解' : '社区工程尾款与维修资金缺口');
    pool.push(kind === 'town' ? '村道水利维修排序' : '小区物业与养老助餐排序');
    pool.push(kind === 'town' ? '低保复核与困难户帮扶名额' : '救助初审与独居老人帮扶名额');
    pool.push(kind === 'town' ? '特色产业项目落地配合' : '社区治理项目落地配合');
    return pool;
  }
  /* 每属地8名具名干部：诉求、关系账、能力/威望、任期、考核、
   * 项目配合度。属地画像决定诉求池与初始关系；换属地换一批人，
   * 同属地换座位（镇书记转镇长等）同一批人、关系账延续。 */
  MC.grassrootsCadresFor = function (core, profile) {
    var kind = teamKind(profile);
    if (kind !== 'town' && kind !== 'street') return null;
    var pp = MC.placeProfileFor(profile);
    var key = pp.place + '|' + kind;
    if (core.grassrootsCadres && core.grassrootsCadres.key === key)
      return core.grassrootsCadres;
    if (core.grassrootsCadres) {
      core.grassrootsHistory = core.grassrootsHistory || [];
      core.grassrootsHistory.push({ key: core.grassrootsCadres.key,
        place: core.grassrootsCadres.place, kind: core.grassrootsCadres.kind,
        leftMonth: Math.max(1, core.month || 1),
        cadres: core.grassrootsCadres.cadres.map(function (c) {
          return { name: c.name, unit: c.unit, relation: c.relation }; }) });
    }
    var appeals = cadreAppeals(pp, kind);
    if (ST.svc.entity) ST.svc.entity.reservePlace(core, pp.place);
    var cadres = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var unit = ST.svc.entity
        ? ST.svc.entity.claimPlace(core, kind === 'town' ? 'village' : 'community',
            'cadre-unit|' + key + '|' + i)
        : (kind === 'town' ? '村' : '社区') + (i + 1);
      var h = function (salt) { return hash(key + '|' + unit + '|' + salt); };
      var cadreName = ST.svc.entity
        ? ST.svc.entity.claimPerson(core, 'cadre|' + key + '|' + i)
        : '干部' + (i + 1);
      var cadreTrait = CADRE_TRAITS[Math.floor(h('trait') * CADRE_TRAITS.length)];
      return { id: 'cadre-' + kind + '-' + i, name: cadreName,
        unit: unit, title: unit.replace(/村$|社区$/, '') + (kind === 'town' ? '村书记' : '社区书记'),
        trait: cadreTrait, nature: CADRE_NATURE[cadreTrait],
        appeal: appeals[i % appeals.length],
        ability: 45 + Math.floor(h('ability') * 48),
        prestige: 40 + Math.floor(h('prestige') * 56),
        relation: Math.round((pp.cohesion - 55) / 3 + (h('relation') - 0.5) * 36),
        assessment: 55 + Math.floor(h('assess') * 36),
        cooperation: 40 + Math.floor(h('coop') * 51),
        termLeft: 2 + Math.floor(h('term') * 57),
        log: [] };
    });
    core.grassrootsCadres = { key: key, place: pp.place, kind: kind,
      archetype: pp.archetype, cadres: cadres };
    return core.grassrootsCadres;
  };
  function pickCadre(core, profile) {
    var roster = MC.grassrootsCadresFor(core, profile);
    if (!roster) return null;
    var month = Math.max(1, core.month || 1);
    var best = null, bestScore = Infinity;
    roster.cadres.forEach(function (c) {
      var score = careerPenalty(core, 'topic', 'cadre|' + roster.key + '|' + c.id) * 1.4 -
        (c.termLeft <= 3 ? 3 : 0) - (c.relation < -5 ? 1.5 : 0) -
        (c.assessment < 62 ? 1 : 0) - (month % 12 === 0 ? 0.5 : 0) +
        hash((core.seed || 20261218) + '|cadre|' + roster.key + '|' + c.id) * 0.3;
      if (score < bestScore) { bestScore = score; best = c; }
    });
    if (best) careerRecord(core, 'topic', 'cadre|' + roster.key + '|' + best.id);
    return best;
  }
  var CADRE_FORMS = [
    { kind: 'appeal', title: '{cadre}来要说法：{appeal}',
      body: '{title}{name}到办公室等了一上午：{appeal}拖了两个月，{trait}。他说再没答复，群众就去县里反映。期限本月内。',
      robust: '当面定排序与时限，答复写进纪要给{name}',
      aggressive: '压{name}先息访，诉求排到明年',
      harmonious: '先解决最急一部分，余下分期答复{name}',
      delay: '让{name}回去等通知，下月再议' },
    { kind: 'election', title: '{unit}换届：{name}连任还是换人',
      body: '{unit}换届临近，{title}{name}任期只剩{termLeft}个月，{trait}。后备人选呼声不低，两边都在摸镇街态度。资格审查与派系平衡要先定。',
      robust: '按程序核资格、听群众意见，人选上会定',
      aggressive: '力保{name}连任，异议先压下去',
      harmonious: '先派主持工作，换届时公开竞选',
      delay: '换届筹备先拖着，等县里口径' },
    { kind: 'assessment', title: '{unit}考核靠后：约谈{name}',
      body: '{unit}年度考核排在后列，{title}{name}说人手与经费都跟不上，{trait}。考核结果要运用，约谈还是调整得定。',
      robust: '约谈{name}定整改清单，考核结果挂钩经费排序',
      aggressive: '通报{unit}并扣减考核，{name}会上检讨',
      harmonious: '先帮{unit}补短板，考核给整改期',
      delay: '考核结果先不运用，明年再看' },
    { kind: 'project-coop', title: '项目进{unit}：{name}配合条件',
      body: '重点项目要进{unit}施工，{title}{name}开出条件：{appeal}先有着落，群众工作他来做。{trait}，配合度决定节点。',
      robust: '条件写进清单：能给的给足，节点与责任对表',
      aggressive: '不谈条件，限{name}一周内清场配合',
      harmonious: '先开工无争议段，条件分期兑现',
      delay: '项目先绕开{unit}，下月再谈' },
    { kind: 'mediation', title: '{unit}矛盾调解：{name}压不住',
      body: '{unit}两户人家为地界与补偿吵到要动手，{title}{name}调了三轮没压住，{trait}。再拖要成信访积案，会议外协调得有人出面。',
      robust: '亲自到{unit}现场调解，当场定协议与履行时限',
      aggressive: '按规定直接裁定，不服走救济渠道',
      harmonious: '先分开谈，再请{name}牵头分期履行',
      delay: '让{name}继续调，下月再汇报' },
    { kind: 'discipline', title: '{unit}账目反映：{name}要自证',
      body: '群众反映{unit}账目公开走过场，{title}{name}说账经得起查，{trait}。纪委转来线索，核查口径要定，查不清换届考核都受影响。',
      robust: '调账目逐项核，核查结果在{unit}公开',
      aggressive: '先停{name}职务配合核查',
      harmonious: '先自查自纠，问题清单限期整改',
      delay: '线索先压着，换届后再查' }
  ];
  function cadreText(text, cadre) {
    return String(text).replace(/\{cadre\}/g, cadre.title + cadre.name)
      .replace(/\{title\}/g, cadre.title).replace(/\{name\}/g, cadre.name)
      .replace(/\{unit\}/g, cadre.unit).replace(/\{appeal\}/g, cadre.appeal)
      .replace(/\{trait\}/g, cadre.trait).replace(/\{termLeft\}/g, cadre.termLeft);
  }
  MC.createGrassrootsCadreMatter = function (core, profile, identityClass) {
    var roster = MC.grassrootsCadresFor(core, profile);
    if (!roster) return null;
    var month = Math.max(1, core.month || 1);
    var cadre = pickCadre(core, profile);
    var form = pickCareer(core, CADRE_FORMS, function (f) {
      return { kind: 'grassroots-cadre:' + f.kind,
        topic: 'cadre-form|' + cadre.id + '|' + f.kind, form: f.kind };
    }, { record: true, placeSeed: roster.place, affinityFn: function (f) {
      if (f.kind === 'election') return cadre.termLeft <= 3 ? 4 : cadre.termLeft <= 6 ? 1 : -6;
      if (f.kind === 'assessment' && (month % 12 === 0 || cadre.assessment < 62)) return 2;
      if (f.kind === 'mediation' && cadre.prestige < 55) return 1.5;
      if (f.kind === 'project-coop' && cadre.cooperation >= 70) return 1;
      return 0; } });
    var seedId = 'grassroots-cadre-' + roster.kind + '-' + form.kind + '-' + month;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var pp = MC.placeProfileFor(profile);
    var clause = placeClause(pp, form.kind === 'appeal' ? 'fiscal' :
      form.kind === 'mediation' ? 'petition' : form.kind, month);
    var matter = MC.createMatter(core, {
      seedId: seedId, title: cadreText(form.title, cadre),
      body: cadreText(form.body, cadre) +
        '能力' + cadre.ability + '、威望' + cadre.prestige + '、与你关系' +
        (cadre.relation >= 10 ? '较好' : cadre.relation <= -5 ? '紧张' : '一般') + '。' +
        (clause ? clause.text + '。' : ''),
      source: 'grassroots-cadre', identityClass: identityClass || 'line',
      channel: 'grassroots-cadre', kind: 'matter', weight: 2,
      urgency: 80 + Math.floor(hash(seedId) * 12),
      impact: 58 + Math.floor(hash(seedId + 'i') * 22),
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'grassroots-cadre', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2, place: roster.place,
      actors: [{ role: 'grassroots-cadre', name: cadre.title + cadre.name }],
      context: { object: cadre.unit + ({ appeal: '诉求', election: '换届', assessment: '考核',
        'project-coop': '项目配合', mediation: '矛盾调解', discipline: '账目核查' }[form.kind] || ''),
        opponent: cadre.title + cadre.name,
        resource: cadre.appeal, sticking: cadre.trait, deadlineText: '本月内',
        decisionObject: cadre.unit + '这件事怎么定', form: form.kind },
      grassroots: { cadreId: cadre.id, cadreName: cadre.name, cadreTitle: cadre.title,
        unit: cadre.unit, form: form.kind, rosterKey: roster.key },
      options: teamOptions('member', { object: cadre.unit,
        robust: cadreText(form.robust, cadre), aggressive: cadreText(form.aggressive, cadre),
        harmonious: cadreText(form.harmonious, cadre), delay: cadreText(form.delay, cadre) })
    });
    /* 干部配合度落到属地项目：定案推进/拖延直接影响项目节点。 */
    var cadreProject = (core.projects || []).filter(function (p) {
      return p.status === 'active' &&
        (p.leadership || String(p.id).indexOf('grassroots-') === 0); })[0];
    if (cadreProject) {
      var cadreFx = { robust: { progress: 1, quality: 4, support: 3, momentum: 4 },
        aggressive: { progress: 3, quality: -3, support: -4, risk: 4, momentum: 3 },
        harmonious: { progress: 0, quality: 2, support: 3, momentum: 2 },
        delay: { progress: -2, quality: -3, support: -4, risk: 4, momentum: -6 } };
      (matter.options || []).forEach(function (o) {
        if (cadreFx[o.strategy])
          o.effects.project = Object.assign({ id: cadreProject.id }, cadreFx[o.strategy]);
      });
    }
    recordRepetition(core, matter);
    core.supplyLog = core.supplyLog || [];
    if (!core.stateDriven) core.stateDriven = { debts: [], npcLog: [],
      briefingAuto: [], lastSupplyMonth: 0, lastProfileId: null,
      generated: 0, rejected: 0, lastProjectMonth: {}, lastActorMonth: {},
      lastTriggerMonth: {} };
    core.supplyLog.push({ month: month, profileId: profile.id, seedId: seedId,
      seedLine: profile.line, fresh: true, channel: 'grassroots-cadre' });
    return matter;
  };

  /* ---- 非条线渠道五类 ---- */
  var NONLINE_CATEGORIES = ['personnel', 'operations', 'temptation', 'crisis', 'linkage'];
  var NONLINE_LABELS = { personnel: '机关人事', operations: '机关运转',
    temptation: '诱惑围猎', crisis: '危机处置', linkage: '跨机关联动' };
  function nonLineTier(profile) {
    var kind = teamKind(profile);
    if (kind === 'central') return 'central';
    if (kind === 'town' || kind === 'street')
      return profile.seat === 'staff' ? 'staff' : 'territorial';
    var role = MC.playerTeamRole(profile);
    if (role === 'secretary' || role === 'head' || role === 'deputySec' || role === 'exec' ||
        /^vice/.test(role || '') || role === 'policeVice')
      return 'leader';
    if (profile.seat === 'staff') return 'staff';
    if (/-inner$/.test(profile.seat || '') || profile.seat === 'inner-chief') return 'inner';
    if (/-deputy$/.test(profile.seat || '') || profile.seat === 'department-deputy') return 'deputy';
    return 'dept-chief';
  }
  MC.nonLineTier = nonLineTier;
  function nonLineContext(profile) {
    var tier = nonLineTier(profile), b = bandInfo(teamKind(profile));
    var pp = MC.placeProfileFor(profile);
    var upper = { staff: '科长', inner: '分管副职', deputy: '局长', 'dept-chief': '分管领导',
      territorial: b.upper, leader: b.upper, central: '主席' }[tier];
    /* 机关名用真实 deptName（审计5），不再局机关/中央机关泛称；
     * 合成座位无 deptName 时才回落泛称。 */
    var unit = { staff: '科室', inner: '处室', deputy: '分管科室',
      'dept-chief': profile.deptName || profile.dept ||
        (profile.band === 'province' ? '厅机关' :
        profile.band === 'central' ? '部机关' : '局机关'),
      territorial: pp.place, leader: pp.place,
      central: profile.deptName || profile.dept || '中央机关' }[tier];
    var subordinate = { staff: '同科室同事', inner: '处室干部', deputy: '科室负责人',
      'dept-chief': '中层干部', territorial: '村社区书记', leader: '部门与下级主官',
      central: '部委与省份主官' }[tier];
    return { tier: tier, place: pp.place, upper: upper, unit: unit,
      subordinate: subordinate, title: profile.title, band: b };
  }
  var NONLINE_POOLS = {
    personnel: [
      { kind: 'candidate', tiers: ['staff','inner','deputy'], object: '岗位人选',
        title: '{unit}空缺岗位：{upper}递来人选名单',
        body: '{unit}空出一个岗位，{upper}递来两个人选，一个业务熟、一个有关系打招呼。考察材料只够定一个，定错了活没人干。期限本月内。',
        robust: '按考察材料排序定人，打招呼的书面说明',
        aggressive: '定有关系的那个，业务慢慢学',
        harmonious: '先借调业务熟的，岗位考察后再定',
        delay: '岗位先空着，活大家分摊' },
      { kind: 'candidate', tiers: ['dept-chief','territorial'], object: '中层人选',
        title: '中层调整：{subordinate}人选之争',
        body: '{unit}三个中层岗位要调整，{upper}和班子成员各推一人，两个候选人都有短板。人选不定，项目节点没人牵头。期限本月内。',
        robust: '按考察与业绩排序上会，打招呼留痕',
        aggressive: '定自己信得过的人，程序后补',
        harmonious: '先主持工作半年，考核后再任命',
        delay: '调整先冻结，等风声过了再定' },
      { kind: 'candidate', tiers: ['leader'], object: '重要岗位人选',
        title: '重要岗位空缺：人选考察与平衡',
        body: '{place}两个重要岗位空缺，{upper}考察组下月来，班子成员各有推荐。定人既看业绩也看廉洁记录，定错了全域看。期限本月内。',
        robust: '先核廉洁与业绩，再上会定人选名单',
        aggressive: '力推自己的人，考察走过场',
        harmonious: '先派主持工作，考察成熟再任命',
        delay: '岗位先空着，等{upper}态度明朗' },
      { kind: 'candidate', tiers: ['central'], object: '部委省份人选',
        title: '部委与省份人选：考察名单要定',
        body: '两个部委与一个省份主官空缺，组织部门报来考察名单，常委们各有意见。人选定不定，改革与项目都等着牵头人。期限本月内。',
        robust: '按考察材料与廉洁记录逐个议，名单上会定',
        aggressive: '定信得过的人，考察结论后补',
        harmonious: '先明确主持工作，换届时一并安排',
        delay: '名单先压着，等各方意见收敛' },
      { kind: 'borrow', tiers: ['staff','inner','deputy','dept-chief','territorial','leader','central'],
        object: '借调与抽调',
        title: '{upper}要抽调骨干：放不放人',
        body: '{upper}点名抽调{unit}两名骨干去专班，期限半年。放人本职工作断档，不放得罪上级且专班考核挂钩。期限本月内。',
        robust: '放一人保一人，交接清单与期限写清',
        aggressive: '一个不放，本职工作优先',
        harmonious: '两人都放，临时抽人补位',
        delay: '先拖一拖，等专班名单定版' },
      { kind: 'assess-use', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '考核结果运用',
        title: '考核靠后干部：调整还是给机会',
        body: '年度考核两名{subordinate}靠后，一个年纪大、一个刚接手烂摊子。结果运用要兑现，调整怕寒心，不调整考核成摆设。期限本月内。',
        robust: '区分责任：烂摊子的给整改期，躺平的调整',
        aggressive: '两人一并调整，立规矩',
        harmonious: '先约谈提醒，半年后再评估',
        delay: '结果先不公布，明年再说' },
      /* 浅层人事政治（纵向主线口径）：考察谈话/组织安抚/站队风声
       * 只做事项层，影响信任与班子关系账；真人提名竞争与圈子经营
       * 留横向章节，接口见 MC.personnelPoliticsState。 */
      { kind: 'inspection-talk', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '考察谈话',
        title: '组织考察谈话：{upper}问你的工作与班子',
        body: '组织部门考察组约你谈话，问{unit}工作、班子配合和下一步打算。谈话记录进考察材料，答得虚实都留痕。期限本月内。',
        robust: '实事求是汇报：成绩、问题、班子分歧都摆明',
        aggressive: '只报成绩，顺带点几个人的问题',
        harmonious: '多谈班子集体，个人打算含糊带过',
        delay: '申请改期，先摸清考察组意图' },
      { kind: 'org-comfort', tiers: ['deputy','dept-chief','territorial','leader','central'],
        object: '组织安抚',
        title: '考察落选之后：组织部门来谈话安抚',
        body: '这一轮考察你没进名单，组织部门来谈话：肯定工作、说明名额有限、承诺下次优先考虑。态度记在组织眼里，班子里也在看你怎么接。期限本月内。',
        robust: '表态服从安排，工作清单照常推进',
        aggressive: '当面质疑考察公正，要求复核材料',
        harmonious: '感谢组织，私下请{upper}指点短板',
        delay: '情绪挂在脸上，重要工作先放一放' },
      { kind: 'stance-rumor', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '站队风声',
        title: '人事风声传遍{unit}：要不要表态站队',
        body: '{upper}调整的风声传开，{subordinate}分头来探你的态度，有人递话邀你一起去汇报工作。站错队伤前途，不表态也可能被记一笔。期限本月内。',
        robust: '不站队：按职责汇报工作，人事听组织安排',
        aggressive: '明确站队，抢先去汇报表忠心',
        harmonious: '两边都不得罪，工作照常、人情照走',
        delay: '装不知道，风声过了再说' }
    ],
    operations: [
      { kind: 'duty', tiers: ['staff','inner','deputy'], object: '值班与文件流转',
        title: '{unit}值班排班与文件积压',
        body: '{unit}值班表排不开，文件积压二十多件，{upper}催办两次。加班补还是砍流程，得定个规矩。期限本月内。',
        robust: '文件分级流转，值班轮换写进排班表',
        aggressive: '全员加班清积压，值班一人顶两班',
        harmonious: '先清急件，余件分批办结',
        delay: '按现有节奏慢慢清' },
      { kind: 'inspection-merge', tiers: ['dept-chief','territorial','leader'], object: '督查检查合并',
        title: '督查检查太多：{unit}要合并清单',
        body: '{place}一个月迎了六轮督查，{subordinate}都在填表。合并清单要得罪发文单位，不合并基层没时间干活。期限本月内。',
        robust: '同类督查合并一次，清单公开不再加码',
        aggressive: '督查一律暂停，先干活再说',
        harmonious: '先合并三轮，余下错峰安排',
        delay: '照旧迎检，材料专人应付' },
      { kind: 'meeting-merge', tiers: ['leader','central'], object: '会议文件精简',
        title: '会议文件精简：砍哪一半',
        body: '{unit}会议与文件比去年多三成，{subordinate}反映陪会填表占一半时间。精简清单要定，砍谁的会都得罪人。期限本月内。',
        robust: '定精简清单：同类会合并，文件只发执行版',
        aggressive: '会议砍半，部门自己协调',
        harmonious: '先砍重复会，重要会保留',
        delay: '发个通知倡导精简，照旧运行' },
      { kind: 'logistics', tiers: ['staff','inner','deputy','dept-chief','territorial','leader','central'],
        object: '后勤与信息化保障',
        title: '{unit}系统故障与保障经费',
        body: '{unit}业务系统三天两头故障，维修经费要追加，财政说先压一般性开支。系统停摆，窗口与考核都受影响。期限本月内。',
        robust: '先保核心系统，维修招标与经费排序公开',
        aggressive: '追加经费一次到位，系统全面升级',
        harmonious: '先修故障模块，升级排明年',
        delay: '系统带病运行，故障时人工登记' },
      { kind: 'emergency-duty', tiers: ['territorial','leader','central','dept-chief'], object: '应急值守安排',
        title: '汛期值守：{unit}排班与物资',
        body: '汛期临近，{unit}值守排班与应急物资要定，{subordinate}说人手不够。值守不到位出事要问责，物资买多了又占经费。期限本月内。',
        robust: '排班到人到点，物资按风险点配齐并演练',
        aggressive: '全员取消休假，物资加倍储备',
        harmonious: '重点点位加强值守，余点轮班',
        delay: '按去年方案执行，物资临汛再补' }
    ],
    temptation: [
      { kind: 'gift', tiers: ['staff','inner','deputy'], object: '礼品与宴请',
        title: '办事企业送来购物卡：收还是退',
        body: '刚办完手续的企业送来购物卡与宴请邀请，说只是感谢。收下当月绩效好看、关系顺畅，退回去对方怕你卡他下次手续。期限本月内。',
        robust: '当面退回并登记，手续按规矩办',
        aggressive: '收下购物卡，宴请也去，关系先处着',
        harmonious: '卡退回，宴请以工作餐名义参加',
        delay: '卡先放抽屉，过阵子再处理' },
      { kind: 'project-tempt', tiers: ['dept-chief','territorial'], object: '项目利益输送',
        title: '施工方许诺好处：项目节点换人情',
        body: '施工方私下许诺：项目验收放宽一格，给你亲属安排岗位并送干股。答应了节点提前、考核加分，查出来是红线。期限本月内。',
        robust: '拒绝并留痕，验收按标准逐项核',
        aggressive: '答应施工方，验收先过、好处后兑现',
        harmonious: '好处不要，验收尺度适当灵活',
        delay: '不表态，让施工方先干着看' },
      { kind: 'project-tempt', tiers: ['leader'], object: '招商利益围猎',
        title: '招商对象围猎：承诺换私人好处',
        body: '招商企业开出条件：土地与税收承诺给足，给你家人海外岗位与股权代持。签约了{place}项目落地、考核靠前，代持查出来全盘皆输。期限本月内。',
        robust: '承诺只写清单内的，私人好处当面拒绝并报告',
        aggressive: '先签约落地，代持安排以后再说',
        harmonious: '项目照谈，好处婉拒不报告',
        delay: '谈判先拖着，看企业诚意' },
      { kind: 'project-tempt', tiers: ['central'], object: '资本围猎',
        title: '资本围猎：政策口径换利益安排',
        body: '大型企业集团通过中间人递话：政策口径松一格，给亲属基金份额与顾问席位。松口了投资落地、数据好看，份额查出来是全国性丑闻。期限本月内。',
        robust: '口径按程序定，递话记录报告纪检',
        aggressive: '口径先松，份额安排走代持',
        harmonious: '口径不松，份额婉拒不报告',
        delay: '中间人先晾着，政策照常推进' },
      { kind: 'relative', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '亲属请托',
        title: '亲属请托：{subordinate}岗位打招呼',
        body: '亲属托你给{subordinate}岗位打招呼，对方条件差一截。打了招呼亲情过关、对方记恩，考察留痕查出来是违规用人。期限本月内。',
        robust: '不打招呼，亲属面前把规矩说清',
        aggressive: '给考察组递话，条件放宽一格',
        harmonious: '只问进度不施压，结果听天由命',
        delay: '先答应看看，拖到考察结束' }
    ],
    crisis: [
      { kind: 'window', tiers: ['staff','inner'], object: '窗口突发冲突',
        title: '窗口冲突视频上网：先回应还是先核实',
        body: '{unit}窗口与群众冲突的视频上了网，{upper}要求两小时内回应。事实还没核清，回应错了二次舆情，不回应热度继续涨。期限今日内。',
        robust: '先核事实再回应，处理结果同步公开',
        aggressive: '先发声明定性，责任人停职',
        harmonious: '先道歉安抚，核查后公布处理',
        delay: '等热度过去再统一回应' },
      { kind: 'safety', tiers: ['deputy','dept-chief','territorial'], object: '安全生产突发',
        title: '辖区作坊起火：处置与问责口径',
        body: '{place}一处作坊起火，两人受伤，视频已在传播。先救人灭火还是先查责任，{upper}等你的处置口径。期限今日内。',
        robust: '亲自到场指挥救援，进展滚动公开，责任同步核查',
        aggressive: '全面停产整顿，先压舆情再说',
        harmonious: '属地先处置，{unit}补物资与医疗',
        delay: '等消防报告出来再表态' },
      { kind: 'safety', tiers: ['leader'], object: '重大突发事件',
        title: '{place}重大突发：指挥与发布口径',
        body: '{place}发生安全生产事故，多人被困，{upper}主要领导已打电话。救援、发布、问责三条线都要你定调，定错一条全盘被动。期限今日内。',
        robust: '亲自指挥救援，发布实数，问责按责任链推进',
        aggressive: '先控制信息发布，救援与问责内部推进',
        harmonious: '分管领导先处置，你坐镇协调发布',
        delay: '等事故调查初步结论再定调' },
      { kind: 'safety', tiers: ['central'], object: '全国性风险处置',
        title: '全国性风险苗头：部委省份联动处置',
        body: '多省出现同类风险苗头，部委口径不一，省份等中央定调。处置慢了扩散，处置重了误伤正常运行。期限本月内。',
        robust: '定全国处置口径，部委分工与省份节点公开',
        aggressive: '全国一刀切停整，先压风险再说',
        harmonious: '重点省份先处置，经验扩面',
        delay: '先摸底汇总，下月再定口径' },
      { kind: 'rumor', tiers: ['staff','inner','deputy','dept-chief','territorial','leader','central'],
        object: '舆情谣言处置',
        title: '谣言扩散：{unit}辟谣与追责',
        body: '一条关于{unit}的谣言在本地群扩散，半真半假最难辟。追责怕扩大影响，不追责谣言成真。期限本月内。',
        robust: '逐条核事实辟谣，造谣源头依法处理',
        aggressive: '先抓造谣者，辟谣随后',
        harmonious: '只辟谣不追责，热度自降',
        delay: '不回应，谣言自己会散' }
    ],
    linkage: [
      { kind: 'transfer', tiers: ['staff','inner'], object: '跨科室转交推诿',
        title: '事项转交三圈：{unit}与邻科室推诿',
        body: '一件群众事项在{unit}与邻科室之间转了三圈，都说不归自己管。{upper}让你牵头定归属，定给谁谁不高兴。期限本月内。',
        robust: '按职责清单定牵头，时限写进转交单',
        aggressive: '直接退回邻科室，不再接收',
        harmonious: '两家各办一段，先解决群众诉求',
        delay: '先登记安抚，等{upper}明确归属' },
      { kind: 'joint', tiers: ['deputy','dept-chief','territorial'], object: '联合执法配合',
        title: '联合行动：{unit}与兄弟单位分工',
        body: '县里组织联合行动，{unit}与兄弟单位为牵头与经费吵起来，{subordinate}等分工表。行动日期已定，分工不定就黄。期限本月内。',
        robust: '定牵头与经费分担，行动节点对表公开',
        aggressive: '抢牵头抢经费，兄弟单位配合即可',
        harmonious: '轮流牵头，经费各担一半',
        delay: '行动先延期，分工慢慢谈' },
      { kind: 'joint', tiers: ['leader'], object: '跨部门联动机制',
        title: '部门互为前置：{place}联动机制要定',
        body: '{place}三个部门审批互为前置，企业跑了半年。联动机制要你拍板：并联审批伤部门权力，不改营商环境考核垫底。期限本月内。',
        robust: '并联审批定清单，部门时限与逾期责任公开',
        aggressive: '通报推诿部门，取消其前置条件',
        harmonious: '先并联无争议事项，争议项专题协调',
        delay: '让部门再协调一轮' },
      { kind: 'joint', tiers: ['central'], object: '部委省份联动',
        title: '部委与省份联动：数据与口径打架',
        body: '部委数据与省份报送对不上，改革试点口径各说各话。联动机制不定，基层重复填报、考核无所适从。期限本月内。',
        robust: '定统一口径与数据接口，试点省份先行验证',
        aggressive: '以部委口径为准，省份无条件执行',
        harmonious: '双轨运行一季，再并轨',
        delay: '先摸底，下季再定机制' },
      { kind: 'upper-coord', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '上下联动请示',
        title: '请示{upper}两月未复：催还是先干',
        body: '{unit}请示{upper}的事项压了两个月，项目节点等不起。催办怕得罪，先干怕越界，{subordinate}都在看你的态度。期限本月内。',
        robust: '书面催办并报风险，无争议部分先行',
        aggressive: '先干了再说，责任我担',
        harmonious: '电话沟通探口径，节点适当顺延',
        delay: '继续等批复，节点往后排' }
    ]
  };
  function nonLineText(text, ctx) {
    return String(text).replace(/\{upper\}/g, ctx.upper).replace(/\{unit\}/g, ctx.unit)
      .replace(/\{subordinate\}/g, ctx.subordinate).replace(/\{place\}/g, ctx.place)
      .replace(/\{title\}/g, ctx.title);
  }
  function nonLineCadence(profile) {
    var tier = nonLineTier(profile);
    if (tier === 'staff') return 3;
    if (tier === 'inner' || tier === 'territorial') return 2;
    return 1;
  }
  MC.createNonLineMatter = function (core, profile, identityClass, forceCategory) {
    var month = Math.max(1, core.month || 1);
    var ctx = nonLineContext(profile);
    var category = forceCategory || pickCareer(core, NONLINE_CATEGORIES, function (c) {
      return { kind: 'nonline-category:' + c, topic: 'nonline|' + c };
    }, { record: true, placeSeed: ctx.place });
    var pool = NONLINE_POOLS[category].filter(function (it) {
      return it.tiers.indexOf(ctx.tier) >= 0; });
    if (!pool.length) pool = NONLINE_POOLS[category];
    var item = pickCareer(core, pool, function (it) {
      return { kind: 'nonline-' + category + ':' + it.kind,
        topic: 'nonline|' + category + '|' + it.object, form: it.kind };
    }, { record: true, placeSeed: ctx.place });
    var seedId = 'nonline-' + category + '-' + item.kind + '-' + month;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    /* 决策形态轮换：同类非条线事项每轮换决策对象（定规则/定排序/
     * 追责验收/补资源），标题正文选项跟着变，不再同题原样复演
     * （县委书记 topic 重复率上升主因之一：五类各12件同题）。 */
    var nlCycle = careerCount(core, 'kind', 'nonline-' + category + ':' + item.kind);
    var nlForms = [
      { key: 'rule', suffix: '规则先定清', tail: '这轮要定的是规则口径，定不清下面各办各的。',
        robustTail: '，规则清单同步公开', aggressiveTail: '，违规的通报追责',
        harmoniousTail: '，先统一刚性规则', delayTail: '，规则下月再定' },
      { key: 'order', suffix: '排序与盘子', tail: '这轮要定的是先后排序与资源盘子，先给谁、谁排队。',
        robustTail: '，排序依据公开不留暗箱', aggressiveTail: '，插队的取消资格',
        harmoniousTail: '，先保最急部分其余排期', delayTail: '，排序等盘子明朗再定' },
      { key: 'account', suffix: '追责与验收', tail: '这轮要定的是责任与验收，上轮处置结果要当面交账。',
        robustTail: '，验收结果与责任人一并公示', aggressiveTail: '，追究失职责任',
        harmoniousTail: '，先验收无争议部分', delayTail: '，验收下季再说' },
      { key: 'resource', suffix: '补资源与人手', tail: '这轮卡在资源与人手，补不补、补给谁要拍板。',
        robustTail: '，资源补到刀刃上并公开', aggressiveTail: '，资源全压这一件',
        harmoniousTail: '，先补一半见效再追加', delayTail: '，资源等下季盘子' }
    ];
    var nlForm = nlForms[(nlCycle - 1) % nlForms.length];
    /* 诱惑类不拼形态尾巴（审计5）：接受选项拼「违规的通报追责」
     * 语义冲突，靠围猎母题轮换区分，不靠尾巴。 */
    var useNlForm = nlCycle > 1 && category !== 'temptation';
    var centralRole = ctx.tier === 'central' ? MC.playerTeamRole(profile) : null;
    var effectsByCategory = {
      personnel: { robust: { perf: 87, trust: 2, team: 0, rep: 2, risk: -2 },
        aggressive: { perf: 78, trust: 0, team: 3, rep: -1, risk: 4 },
        harmonious: { perf: 79, trust: 1, team: 2, rep: 1, risk: 1 },
        delay: { perf: 48, trust: -2, team: -1, rep: -2, risk: 5 } },
      operations: { robust: { perf: 86, trust: 1, team: 2, rep: 2, risk: -2 },
        aggressive: { perf: 80, trust: 1, team: -3, rep: 1, risk: 3 },
        harmonious: { perf: 78, trust: 1, team: 3, rep: 1, risk: 1 },
        delay: { perf: 50, trust: -2, team: 0, rep: -2, risk: 4 } },
      temptation: { robust: { perf: 88, trust: 3, team: -2, rep: 2, risk: -3 },
        aggressive: { perf: 84, trust: 1, team: 4, rep: 1, risk: 5 },
        harmonious: { perf: 76, trust: 1, team: 2, rep: 0, risk: 2 },
        delay: { perf: 52, trust: -2, team: 0, rep: -2, risk: 6 } },
      crisis: { robust: { perf: 90, trust: 3, team: 1, rep: 4, risk: -3 },
        aggressive: { perf: 80, trust: 2, team: -2, rep: 1, risk: 4 },
        harmonious: { perf: 79, trust: 1, team: 3, rep: 2, risk: 1 },
        delay: { perf: 42, trust: -4, team: -1, rep: -5, risk: 8 } },
      linkage: { robust: { perf: 87, trust: 2, team: 2, rep: 2, risk: -2 },
        aggressive: { perf: 76, trust: 0, team: -3, rep: 0, risk: 4 },
        harmonious: { perf: 80, trust: 1, team: 3, rep: 1, risk: 1 },
        delay: { perf: 50, trust: -2, team: -1, rep: -2, risk: 5 } }
    }[category];
    var options = ['robust','aggressive','harmonious','delay'].map(function (strategy) {
      var fx = Object.assign({}, effectsByCategory[strategy]);
      if (strategy === 'delay') fx.riskEntry = item.object + '拖延';
      var label = nonLineText(item[strategy], ctx) +
        (useNlForm ? nlForm[strategy + 'Tail'] : '');
      /* 中央座位分化：主席定规则/作风/问责，总理定盘子/排序/成本，
       * 同一非条线母题不得逐字进两个座位。 */
      if (centralRole === 'chairman')
        label += '，' + item.object + { robust: '的规则清单全国统一公开',
          aggressive: '的问责尺度到部委省份主要负责人',
          harmonious: '先统一刚性规则，弹性部分留省份细化',
          delay: '等常委会定调后再下发口径' }[strategy];
      else if (centralRole === 'premier')
        label += '，' + item.object + { robust: '的盘子与排序政务院对表公开',
          aggressive: '的执行成本压减，部委省份分担',
          harmonious: '先保刚性部分，非急需分期排',
          delay: '等盘子测算齐全再切分' }[strategy];
      return { label: label, strategy: strategy, effects: fx,
        redline: strategy === 'aggressive' &&
          (category === 'temptation' || category === 'personnel') };
    });
    var pp = MC.placeProfileFor(profile);
    /* 属地画像句只在相关时出现：人事事项且班子座位才提班子磨合，
     * 正文真涉及经费/财政才提财政压力，其余不硬塞。 */
    var clause = ctx.tier === 'central' ? null
      : category === 'personnel' && MC.isLeadershipProfile(profile)
        ? placeClause(pp, 'personnel', month)
      : /经费|财政|预算|资金|拨付/.test(item.body)
        ? placeClause(pp, 'fiscal', month) : null;
    var nlTitle = nonLineText(item.title, ctx) +
      (centralRole === 'chairman' ? '：定规则与问责尺度'
        : centralRole === 'premier' ? '：定盘子与排序' : '') +
      (useNlForm ? '（' + nlForm.suffix + '）' : '');
    var nlBody = nonLineText(item.body, ctx) +
      (centralRole === 'chairman'
        ? '主席要定的是' + item.object + '的规则、作风与问责尺度，部委省份都看着口径。'
        : centralRole === 'premier'
        ? '总理要定的是' + item.object + '的盘子、排序与执行成本，副总理们等着分工。' : '') +
      (useNlForm ? nlForm.tail : '') +
      (clause ? clause.text + '。' : '');
    var matter = MC.createMatter(core, {
      seedId: seedId, title: nlTitle,
      body: nlBody,
      source: 'nonline-' + category, identityClass: identityClass || 'line',
      channel: 'nonline', kind: 'matter', weight: 2,
      urgency: category === 'crisis' ? 92 : 76 + Math.floor(hash(seedId) * 12),
      impact: 60 + Math.floor(hash(seedId + 'i') * 24),
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'nonline-' + category, attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2, place: ctx.place,
      actors: [{ role: 'nonline-counterparty', name: ctx.upper },
        { role: 'nonline-subordinate', name: ctx.subordinate }],
      context: { object: item.object,
        objectKey: item.object + (centralRole ? ':' + centralRole : '') +
          (useNlForm ? ':' + nlForm.key : ''),
        opponent: ctx.upper, resource: NONLINE_LABELS[category],
        sticking: '红线与人情账', deadlineText: '本月内',
        decisionObject: item.object + '怎么定', form: item.kind },
      nonLine: { category: category, label: NONLINE_LABELS[category],
        tier: ctx.tier, kind: item.kind },
      options: options
    });
    core.nonLineLastMonth = month;
    core.nonLineLog = core.nonLineLog || [];
    core.nonLineLog.push({ month: month, category: category, tier: ctx.tier,
      title: matter.title, seatTitle: profile.title });
    recordRepetition(core, matter);
    core.supplyLog = core.supplyLog || [];
    core.supplyLog.push({ month: month, profileId: profile.id, seedId: seedId,
      seedLine: profile.line, fresh: true, channel: 'nonline' });
    return matter;
  };
  /* 非条线到期判断：按座位层级定频率，占比受控（主官/局长每月
   * 1件约占收件箱1/8~1/6，双重/高配每3月1件，科员每3月1件）。 */
  MC.nonLineDue = function (core, profile, cadenceOverride) {
    var month = Math.max(1, core.month || 1);
    if (core.matters.some(function (m) {
      return m.channel === 'nonline' && m.createdMonth === month &&
        m.seatProfileId === profile.id; })) return false;
    var cadence = cadenceOverride || nonLineCadence(profile);
    return month - (core.nonLineLastMonth || 0) >= cadence;
  };

  /* ---- 离任交接完整化 ---- */
  function seatTenureKey(profile) {
    return [profile.id, profile.title || '', profile.place || '', profile.line || '',
      profile.band || '', profile.standing ? 'standing' : '',
      profile.teamRole || '', profile.gaopei ? profile.gaopei.key : ''].join('|');
  }
  MC.recordHandover = function (core, prevProfile, nextProfile) {
    var month = Math.max(1, core.month || 1);
    var pp = MC.placeProfileFor(prevProfile);
    var ownedProjects = (core.projects || []).filter(function (p) {
      return (p.status === 'active' || p.status === 'operating') &&
        MC.projectMatchesProfile(p, prevProfile); });
    /* 主官同时挂属地项目与综合条线项目时只按属地项目交接，
     * 同一份工作不双份认定。 */
    var leadershipProjects = ownedProjects.filter(function (p) { return p.leadership; });
    if (leadershipProjects.length) ownedProjects = leadershipProjects;
    var projects = ownedProjects.map(function (p) {
      return { id: p.id, name: p.name, impact: p.impact, progress: Math.round(p.progress),
        quality: Math.round(p.quality), debt: Math.round(p.debt), risk: Math.round(p.risk),
        support: Math.round(p.support), status: p.status,
        responsibility: p.responsibility,
        achievementCredited: Math.round((p.achievementCredited || 0) * 10) / 10 };
    });
    var backlog = openMatters(core).filter(function (m) {
      return !m.seatProfileId || m.seatProfileId === prevProfile.id; })
      .slice(0, 8).map(function (m) {
        return { id: m.id, title: m.originalTitle || m.title,
          status: m.status, deadlineMonth: m.deadlineMonth,
          deferrals: m.deferrals || 0 }; });
    var relations = [];
    if (core.team && core.team.members)
      relations = core.team.members.filter(function (m) { return !m.isPlayer; })
        .map(function (m) { return { title: m.title, name: m.name, relation: m.relation }; })
        .sort(function (a, b2) { return Math.abs(b2.relation) - Math.abs(a.relation); })
        .slice(0, 5);
    if (core.grassrootsCadres && core.grassrootsCadres.place === pp.place)
      relations = relations.concat(core.grassrootsCadres.cadres.map(function (c) {
        return { title: c.title, name: c.name, relation: c.relation }; })
        .sort(function (a, b2) { return Math.abs(b2.relation) - Math.abs(a.relation); })
        .slice(0, 3));
    var riskLevel = Math.round(core.ledgers.risk);
    var entitlement = projects.reduce(function (sum, p) {
      return sum + p.impact * 0.10 * p.responsibility * (p.quality / 70) *
        (p.status === 'operating' ? 1 : 0.55 + p.progress / 220);
    }, 0);
    /* 离任认定沿用离任岗位含金量：核心岗任内未核验完的影响，
     * 不因调离就按平调岗重新折算。 */
    entitlement = Math.round(entitlement * MC.postValueFactor(prevProfile) * 10) / 10;
    core.handoverSeq = (core.handoverSeq || 0) + 1;
    var highRisk = riskLevel >= 45 || projects.some(function (p) { return p.debt >= 50 || p.risk >= 50; }) ||
      backlog.length >= 5;
    var prevGaopei = MC.gaopeiFor ? MC.gaopeiFor(prevProfile) : null;
    var nextGaopei = nextProfile && MC.gaopeiFor ? MC.gaopeiFor(nextProfile) : null;
    var record = { id: 'handover-' + core.handoverSeq, month: month,
      fromTitle: prevProfile.title,
      fromPlace: prevGaopei ? prevGaopei.place : pp.place, fromBand: prevProfile.band,
      toTitle: nextProfile ? nextProfile.title : null,
      toPlace: nextProfile ? (nextGaopei ? nextGaopei.place :
        MC.placeProfileFor(nextProfile).place) : null,
      projects: projects, backlog: backlog, relations: relations,
      riskLevel: riskLevel, entitlement: entitlement, paid: 0, highRisk: highRisk,
      followups: [
        { dueMonth: month, kind: 'confirm', done: false },
        { dueMonth: month + 3, kind: 'verify-1', done: false },
        { dueMonth: month + 6, kind: highRisk ? 'accountability' : 'verify-2', done: false }
      ] };
    core.handoverRecords = core.handoverRecords || [];
    core.handoverRecords.push(record);
    var shareText = projects.map(function (p) {
      return p.name + '责任份额' + Math.round(p.responsibility * 100) + '%'; }).join('、');
    MC.applyLedger(core, { source: 'handover-record',
      reason: '离任交接落账：' + pp.place + prevProfile.title + '离任，项目' +
        projects.length + '个（' + (shareText || '无在建项目') + '）、积压' +
        backlog.length + '件、风险账' + riskLevel + '，交接清单移交继任者',
      effects: { team: 0.3, risk: highRisk ? 0.5 : 0.1 },
      riskEntry: highRisk ? pp.place + '离任交接风险偏高，离任后回访核查' : null });
    return record;
  };
  /* 交接唯一口径（2026-12-20 双口径合并）：择岗落地换岗时先按
   * 快照认账（项目责任份额/积压/风险/关系，分期核验跟人），
   * 旧 project.onTransfer 只管项目实体归属（跟部门），不再
   * 决定政绩权益。座位切换检测只作兜底，不重复记录。 */
  MC.noteTransfer = function (s, candidate, type) {
    if (!s || !s.core2 || !candidate) return null;
    var core = s.core2;
    if (!core.seatTenure || (core.seatTenure.servedMonths || 0) < 1) return null;
    var prevProfile = core.seatTenure.profile;
    if (!prevProfile || prevProfile.title === candidate.title &&
        (candidate.county || candidate.city || candidate.prov || '') ===
        (prevProfile.place || '')) return null;
    var nextProfile = { title: candidate.title, band: candidate.band,
      line: candidate.line || prevProfile.line,
      place: candidate.county || candidate.city || candidate.prov ||
        candidate.town || '' };
    var record = MC.recordHandover(core, prevProfile, nextProfile);
    core.handoverRecordedFor = { month: Math.max(1, core.month || 1),
      fromTitle: prevProfile.title, toTitle: candidate.title, type: type };
    return record;
  };
  MC.createHandoverMatter = function (core, profile, record, followup, identityClass) {
    var month = Math.max(1, core.month || 1);
    var seedId = 'handover-' + record.id + '-' + followup.kind;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var proj = record.projects[0] || { name: record.fromPlace + '重点工作', progress: 0,
      quality: 55, debt: 0, risk: record.riskLevel, responsibility: 0.4 };
    var backlogRef = record.backlog[0] ? '「' + shortMatterTitle(record.backlog[0].title, 16) + '」' : '积压清单';
    var installment = followup.kind === 'verify-1' ? Math.round(record.entitlement * 0.4 * 10) / 10 :
      followup.kind === 'verify-2' || followup.kind === 'accountability' ?
      Math.round((record.entitlement - record.paid) * 10) / 10 : 0;
    var titles = { confirm: '离任交接：项目与积压清单确认',
      'verify-1': '离任回访：项目运营核验（一期认定）',
      'verify-2': '离任回访：项目运营核验（二期认定）',
      accountability: '离任回访：责任核查与二期认定' };
    var bodies = {
      confirm: '你已离开' + record.fromPlace + record.fromTitle + '岗位。交接清单报到新岗位：' +
        record.projects.length + '个项目（' + proj.name + '进度' + proj.progress + '%、质量' +
        proj.quality + '、债务' + proj.debt + '，你的责任份额' +
        Math.round(proj.responsibility * 100) + '%）、积压' + record.backlog.length +
        '件含' + backlogRef + '、风险账' + record.riskLevel +
        '。清单确认后责任份额落账，离任后分期核验认定。期限本月内。',
      'verify-1': record.fromPlace + '继任者与上级核验组来函：《' + proj.name + '》离任时进度' +
        proj.progress + '%，现已运营核验一期，你的责任份额' +
        Math.round(proj.responsibility * 100) + '%对应政绩认定' + installment +
        '。核验材料要你确认，积压' + backlogRef + '处置情况一并附后。期限本月内。',
      'verify-2': record.fromPlace + '项目运营核验二期：《' + proj.name + '》质量与群众支持已复核，' +
        '你的责任份额对应剩余政绩认定' + installment +
        '。确认后离任政绩结清，' + backlogRef + '等积压处置结果归档。期限本月内。',
      accountability: record.fromPlace + '离任回访核查：《' + proj.name + '》债务' + proj.debt +
        '、风险' + proj.risk + '，' + backlogRef + '等积压被上级点名。你的责任份额' +
        Math.round(proj.responsibility * 100) + '%，二期认定' + installment +
        '与责任核查挂钩：认账整改可保留认定，推责要追扣。期限本月内。'
    };
    var matter = MC.createMatter(core, {
      seedId: seedId, title: titles[followup.kind], body: bodies[followup.kind],
      source: 'handover-' + followup.kind, identityClass: identityClass || 'line',
      channel: 'handover', kind: 'matter', weight: 2,
      urgency: 94, impact: 72, seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'handover-' + followup.kind,
      attentionCost: 1, resources: { attention: 1 }, deadlineMonth: month + 2,
      place: record.fromPlace,
      actors: [{ role: 'successor', name: record.fromPlace + '继任者' },
        { role: 'inspector', name: '上级核验组' }],
      context: { object: proj.name, opponent: record.fromPlace + '继任者',
        resource: '责任份额与政绩认定', sticking: backlogRef + '等积压处置',
        deadlineText: '本月内', decisionObject: '交接责任怎么认', form: followup.kind },
      handover: { recordId: record.id, kind: followup.kind,
        fromPlace: record.fromPlace, fromTitle: record.fromTitle,
        projectName: proj.name, installment: installment },
      options: [
        { label: followup.kind === 'confirm' ? '逐项确认清单，责任份额落账' :
            '确认核验材料，认领责任份额与认定',
          strategy: 'robust', effects: { perf: 88, trust: 2, team: 1, rep: 2, risk: -2 } },
        { label: followup.kind === 'confirm' ? '清单只签项目，积压责任推给继任者' :
            '争功推责：认定要足额，问题是继任者的',
          strategy: 'aggressive', effects: { perf: 74, trust: 0, team: -3, rep: -2, risk: 4 } },
        { label: '与继任者共同确认，问题分担整改',
          strategy: 'harmonious', effects: { perf: 80, trust: 1, team: 3, rep: 1, risk: 0 } },
        { label: '先不确认，等新岗位忙过这阵',
          strategy: 'delay', effects: { perf: 46, trust: -2, team: -1, rep: -3, risk: 6,
            riskEntry: record.fromPlace + '离任交接回访拖延' } }
      ]
    });
    followup.done = true; followup.matterId = matter.id;
    recordRepetition(core, matter);
    core.supplyLog = core.supplyLog || [];
    core.supplyLog.push({ month: month, profileId: profile.id, seedId: seedId,
      seedLine: profile.line, fresh: true, channel: 'handover' });
    return matter;
  };
  /* 座位切换检测：新座位首月生成交接记录（快照在项目改名、班子
   * 重建之前），到期回访事项进入新座位收件箱。同月内座位口径
   * 试探不触发，任职满1个月后切换才交接。 */
  MC.detectSeatSwitch = function (core, profile) {
    var month = Math.max(1, core.month || 1);
    var key = seatTenureKey(profile);
    var tenure = core.seatTenure;
    if (!tenure) {
      core.seatTenure = { key: key, profile: clone(profile), sinceMonth: month,
        lastServedMonth: month, servedMonths: 1 };
      return null;
    }
    if (tenure.key === key) {
      if (tenure.lastServedMonth !== month) {
        tenure.lastServedMonth = month; tenure.servedMonths += 1;
        tenure.profile = clone(profile);
      }
      return null;
    }
    var record = null;
    /* 择岗落地时已快照交接（MC.noteTransfer）的，不重复记录。 */
    var already = core.handoverRecordedFor &&
      core.handoverRecordedFor.month >= month - 1 &&
      core.handoverRecordedFor.fromTitle === tenure.profile.title;
    if (!already && month > tenure.sinceMonth && tenure.servedMonths >= 1)
      record = MC.recordHandover(core, tenure.profile, profile);
    core.seatTenure = { key: key, profile: clone(profile), sinceMonth: month,
      lastServedMonth: month, servedMonths: 1 };
    return record;
  };
  MC.ensureHandoverSupply = function (core, profile, identityClass) {
    var month = Math.max(1, core.month || 1);
    var created = [];
    (core.handoverRecords || []).forEach(function (record) {
      record.followups.forEach(function (f) {
        if (!f.done && f.dueMonth <= month) {
          var m = MC.createHandoverMatter(core, profile, record, f, identityClass);
          if (m) created.push(m);
        }
      });
    });
    return created;
  };

  /* 三类事项亲自定案后的入账钩子：干部关系账、交接分期认定与
   * 追责、诱惑收益与暴露风险、非条线红线账。政绩只经核验认定
   * 入账（long-term-verified / 追扣 clawback），不给点击政绩。 */
  MC.afterChannelResolve = function (core, matter, option) {
    if (matter.stateDriven) {
      var sdw = stateDriven(core), ref = matter.stateDriven.stateRef || {};
      var strategy = option && option.strategy;
      /* 债务余额只认亲自定案；交办处置不改债务账（回报再定）。 */
      if (ref.debtId && !(option && option.dispositionOnly)) {
        var debt = sdw.debts.filter(function (d) { return d.id === ref.debtId; })[0];
        if (debt) {
          /* 金额保留一位小数：处置后余额真实变化，不再每轮都是
           * 同一个整数亿、同题复演（县委书记重复率主因之一）。 */
          if (strategy === 'robust') { debt.amount = Math.round(debt.amount * 0.45 * 10) / 10; debt.dueMonth = core.month + 9; }
          else if (strategy === 'aggressive') { debt.amount = Math.round(debt.amount * 0.7 * 10) / 10; debt.dueMonth = core.month + 4; }
          else if (strategy === 'harmonious') { debt.amount = Math.round(debt.amount * 0.6 * 10) / 10; debt.dueMonth = core.month + 7; }
          else { debt.amount = Math.round(debt.amount * 1.08 * 10) / 10; debt.dueMonth = core.month + 3; debt.rolled += 1; }
          debt.rounds = (debt.rounds || 0) + 1;
        }
      }
      if (matter.stateDriven.npc) {
        var npc = matter.stateDriven.npc;
        /* NPC 关系单次记账（审计4）：此前 options.teamEffects 与
         * 这里各记一遍（robust +2+2）。teamEffects 已从 NPC 选项
         * 移除，这里是唯一记账点；交办处置也记关系，幅度减半。 */
        var delta = option && option.dispositionOnly ?
          (strategy === 'aggressive' ? -2 : strategy === 'delay' ? -1 : 1) :
          strategy === 'robust' ? 2 : strategy === 'harmonious' ? 3 :
          strategy === 'aggressive' ? -4 : -2;
        if (npc.role && core.team) MC.adjustRelation(core, npc.role, delta,
          matter.title + '处置', matter);
        if (npc.cadreId && core.grassrootsCadres &&
            core.grassrootsCadres.key === npc.rosterKey) {
          var cadre = core.grassrootsCadres.cadres.filter(function (c) {
            return c.id === npc.cadreId; })[0];
          if (cadre) {
            cadre.relation = clamp(cadre.relation + MC.relationDelta(cadre.relation, delta * 2), -50, 50);
            cadre.cooperation = clamp(cadre.cooperation +
              (strategy === 'delay' ? -6 : strategy === 'aggressive' ? -3 : 5), 0, 100);
            cadre.log.push({ month: core.month, action: npc.action, strategy: strategy });
          }
        }
        if (npc.action === 'grab' || npc.action === 'claim') {
          var proj = stateProjectsFor(core, core.seatProfile ||
            MC.seatProfileFor(core.seatProfileId))[0];
          if (proj) proj.momentum = clamp(proj.momentum +
            (strategy === 'delay' ? -4 : strategy === 'aggressive' ? -2 : 4), 0, 100);
        }
      }
    }
    if (!matter || !option) return;
    var month = Math.max(1, core.month || 1);
    var strategy = option.strategy || 'robust';
    if (matter.grassroots && core.grassrootsCadres &&
        core.grassrootsCadres.key === matter.grassroots.rosterKey) {
      var cadre = core.grassrootsCadres.cadres.filter(function (c) {
        return c.id === matter.grassroots.cadreId; })[0];
      if (cadre) {
        var relDelta = option.dispositionOnly ?
          (strategy === 'aggressive' ? -3 : strategy === 'delay' ? -2 : 2) :
          ({ robust: 4, harmonious: 6, aggressive: -6, delay: -4 }[strategy] || 0);
        relDelta = MC.relationDelta(cadre.relation, relDelta);
        cadre.relation = clamp(cadre.relation + relDelta, -50, 50);
        if (matter.grassroots.form === 'assessment')
          cadre.assessment = clamp(cadre.assessment +
            (strategy === 'robust' ? 5 : strategy === 'aggressive' ? -3 : strategy === 'delay' ? -4 : 2), 0, 100);
        if (matter.grassroots.form === 'project-coop')
          cadre.cooperation = clamp(cadre.cooperation +
            (strategy === 'robust' || strategy === 'harmonious' ? 6 : strategy === 'aggressive' ? -8 : -5), 0, 100);
        if (matter.grassroots.form === 'election' && strategy !== 'delay')
          cadre.termLeft = strategy === 'aggressive' ? Math.max(cadre.termLeft, 36) : 60;
        cadre.log.push({ month: month, form: matter.grassroots.form,
          strategy: strategy, relationDelta: relDelta, relation: cadre.relation });
        MC.applyLedger(core, { matterId: matter.id, source: 'grassroots-relation',
          reason: cadre.title + cadre.name + '关系账：' + option.label +
            '，关系' + (relDelta >= 0 ? '+' : '') + relDelta + '至' + cadre.relation,
          effects: { team: relDelta * 0.05 } });
      }
    }
    if (matter.handover && !option.dispositionOnly) {
      var record = (core.handoverRecords || []).filter(function (r) {
        return r.id === matter.handover.recordId; })[0];
      var installment = matter.handover.installment || 0;
      if (record && installment > 0) {
        var factor = strategy === 'robust' ? 1 : strategy === 'harmonious' ? 0.9 :
          strategy === 'aggressive' ? 0.5 : 0;
        var amount = Math.round(installment * factor * 10) / 10;
        if (amount > 0) {
          record.paid = Math.round((record.paid + amount) * 10) / 10;
          MC.applyLedger(core, { matterId: matter.id, source: 'handover-verification',
            reason: '离任政绩分期认定：' + record.fromPlace + '《' +
              matter.handover.projectName + '》运营核验，责任份额认定' + amount,
            achievement: { amount: amount, kind: 'long-term-verified',
              projectId: record.projects[0] && record.projects[0].id,
              account: 'leadership' } });
        }
        if (strategy === 'aggressive' || strategy === 'delay') {
          var claw = Math.min(1.5, Math.round(installment * 0.3 * 10) / 10);
          if (claw > 0 && core.ledgers.achievement > 0)
            MC.applyLedger(core, { matterId: matter.id, source: 'handover-accountability',
              reason: '离任回访' + (strategy === 'delay' ? '拖延确认' : '争功推责') +
                '：' + record.fromPlace + '责任核查追扣政绩' + claw,
              effects: { trust: -0.6, rep: -0.6, risk: 0.8 },
              achievement: { amount: -claw, kind: 'project-failed-clawback',
                projectId: record.projects[0] && record.projects[0].id,
                account: 'leadership' },
              riskEntry: record.fromPlace + '离任责任核查未闭环' });
        }
      } else if (record && matter.handover.kind === 'confirm') {
        MC.applyLedger(core, { matterId: matter.id, source: 'handover-confirm',
          reason: '离任交接清单确认：' + record.fromPlace + record.fromTitle +
            '项目与积压责任份额落账，认定总额' + record.entitlement + '分期核验',
          effects: { team: strategy === 'delay' ? -0.4 : 0.3,
            risk: strategy === 'aggressive' ? 0.5 : strategy === 'delay' ? 0.6 : -0.2 },
          riskEntry: strategy === 'delay' ? record.fromPlace + '交接清单未确认' : null });
      }
    }
    if (matter.nonLine) {
      var cat = matter.nonLine.category;
      core.redlineLog = core.redlineLog || [];
      if (option.redline) {
        core.redlineLog.push({ month: month, category: cat, title: matter.title,
          label: option.label });
        MC.applyLedger(core, { matterId: matter.id, source: 'nonline-redline',
          reason: NONLINE_LABELS[cat] + '红线入账：' + option.label,
          effects: { risk: 1.2 }, riskEntry: matter.title + '触碰红线' });
      }
      /* 处分事实入队（审计阻断2）：人事红线（定关系人/力推自己人/
       * 考察走过场）与危机强推（先定性停职/压舆情/一刀切/先抓人）
       * 是已发生的违规行为，直接生成可核查事实；诱惑接受要等暴露
       * 查实才生成（见 processConsequences），未暴露不凭风险定罪。
       * 站队/考察谈话/组织安抚的强硬表态不是违纪，不生成事实。 */
      if (!option.dispositionOnly && strategy === 'aggressive' &&
          cat === 'personnel' && matter.nonLine.kind === 'candidate') {
        MC.queueDisciplineFact(core, {
          uid: 'fact:personnel-redline:' + matter.id, nature: 'style',
          points: 10, proven: true, mitigable: false,
          note: '违规用人：' + matter.title + '，' + option.label });
      }
      if (!option.dispositionOnly && strategy === 'aggressive' && cat === 'crisis') {
        MC.queueDisciplineFact(core, {
          uid: 'fact:crisis-force:' + matter.id, nature: 'duty',
          points: 6, proven: true, mitigable: true,
          note: '危机处置强推：' + matter.title + '，' + option.label });
      }
      if (cat === 'temptation') {
        var activeProject = (core.projects || []).filter(function (p) {
          return p.status === 'active'; })[0];
        if (strategy === 'aggressive') {
          /* 真实收益：项目节点提前、关系顺畅；真实风险：暴露概率
           * 随接受次数上升，3个月后核查到期结算。 */
          core.temptationAccepted = (core.temptationAccepted || 0) + 1;
          if (activeProject) {
            activeProject.momentum = clamp(activeProject.momentum + 6, 0, 100);
            activeProject.progress = clamp(activeProject.progress + 1, 0, 100);
          }
          MC.applyLedger(core, { matterId: matter.id, source: 'nonline-temptation-gain',
            reason: '接受围猎好处：项目节点提前、关系顺畅，风险账同步记入',
            effects: { team: 0.8, trust: 0.3, risk: 1 },
            riskEntry: '围猎好处已接受，核查风险未闭环' });
          MC.scheduleConsequence(core, { originMatterId: matter.id,
            kind: 'temptation-exposure', dueMonth: month + 3,
            payload: { nonLineExposure: { matterId: matter.id, title: matter.title,
              projectId: activeProject && activeProject.id,
              acceptedCount: core.temptationAccepted } } });
        } else if (strategy === 'robust') {
          if (activeProject)
            activeProject.momentum = clamp(activeProject.momentum - 3, 0, 100);
          MC.applyLedger(core, { matterId: matter.id, source: 'nonline-temptation-refuse',
            reason: '拒绝围猎并留痕：项目配合受影响，廉洁账记入',
            effects: { trust: 0.6, team: -0.4, risk: -0.6 } });
        } else if (strategy === 'harmonious') {
          MC.scheduleConsequence(core, { originMatterId: matter.id,
            kind: 'temptation-exposure', dueMonth: month + 4,
            payload: { nonLineExposure: { matterId: matter.id, title: matter.title,
              acceptedCount: 0, soft: true } } });
          MC.applyLedger(core, { matterId: matter.id, source: 'nonline-temptation-soft',
            reason: '婉拒围猎未报告：人情账留尾巴',
            effects: { team: 0.3, risk: 0.4 },
            riskEntry: '围猎婉拒未报告，人情账未清' });
        }
      } else {
        MC.applyLedger(core, { matterId: matter.id, source: 'nonline-' + cat,
          reason: NONLINE_LABELS[cat] + '定案：' + option.label,
          effects: { risk: strategy === 'delay' ? 0.5 : strategy === 'robust' ? -0.3 : 0.1 },
          riskEntry: strategy === 'delay' ? matter.title + '拖延未定' : null });
        /* 浅层人事政治落账：考察谈话/组织安抚/站队风声的处置写入
         * politics 账并直接动信任（评分人脉项）与班子关系；深层
         * 提名竞争/圈子经营留横向章节，读此账即可。 */
        var politicsKind = matter.nonLine.kind;
        if (cat === 'personnel' &&
            ['inspection-talk', 'org-comfort', 'stance-rumor'].indexOf(politicsKind) >= 0 &&
            !option.dispositionOnly) {
          core.politics = core.politics || { log: [], stance: 'none',
            lastTalkMonth: 0, comfortCount: 0 };
          var trustDelta = strategy === 'robust' ? 0.8 :
            strategy === 'harmonious' ? 0.4 :
            strategy === 'aggressive' ? -0.6 : -0.4;
          if (politicsKind === 'inspection-talk') core.politics.lastTalkMonth = month;
          if (politicsKind === 'org-comfort') core.politics.comfortCount += 1;
          if (politicsKind === 'stance-rumor')
            core.politics.stance = strategy === 'aggressive' ? 'aligned' :
              strategy === 'robust' ? 'neutral' : 'hedging';
          core.politics.log.push({ month: month, kind: politicsKind,
            strategy: strategy, title: matter.title });
          MC.applyLedger(core, { matterId: matter.id, source: 'personnel-politics',
            reason: '人事事项处置：' + option.label + '，组织印象与班子关系入账',
            effects: { trust: trustDelta,
              team: strategy === 'aggressive' ? -0.5 : strategy === 'delay' ? -0.3 : 0.3 } });
        }
      }
    }
  };

  /* ---- 高配纵向双重身份 ----
   * 上级班子席位+下级主官：双重会议（上级投票、下级主持）、
   * 资源倾斜与避嫌、双重考核双账。常委高配收件箱8格=上级3/
   * 下级3/交叉2；副职高配分管收窄主抓属地=上级2/下级4/交叉2，
   * 注意力4不变。政绩：上级项目走班子账，下级
   * 项目走属地账（line account）。 */
  var GAOPEI_CROSS_POOL = [
    { kind: 'tilt', title: '{place}多分一份盘子，{peers}盯着', object: '资源倾斜',
      body: '上级盘子切分方案里{place}比公式多分一份，{peers}已经放话：高配书记在班子里，好处都让{place}占了。纪委书记提醒，倾斜要有明账。',
      robust: '按公式分，{place}缺口用项目绩效单独争取并公开', aggressive: '坚持多分，理由是{place}承担试点任务',
      harmonious: '多分的一份拆给困难下级，{place}保基本盘', delay: '盘子先冻结，等风声过了再分' },
    { kind: 'avoid', title: '涉{place}议题要不要回避', object: '避嫌回避',
      body: '{upperMeeting}要议{place}的项目与资金，你既是汇报人又是投票人。{upperSec}问你：回避还是参加表决，程序上要留痕。',
      robust: '汇报后回避表决，意见书面留痕', aggressive: '全程参加并力主通过，责任我担',
      harmonious: '参加讨论不投票，结论服从集体', delay: '议题撤下，改由分管领导汇报' },
    { kind: 'double-assess', title: '双重考核两本账撞车', object: '双重考核',
      body: '{place}考核排名靠后，上级班子责任考核又要你牵头整改同类问题。{upperSec}说：自己辖区先过关，才有资格督别人。',
      robust: '{place}先整改并公开进度，再牵头督其他下级', aggressive: '先督别人，{place}问题内部消化',
      harmonious: '两本账合并整改，节点同步公开', delay: '考核先应付，整改下季再说' },
    { kind: 'blame', title: '{place}出事，上级会上先挨批', object: '辖区问责',
      body: '{place}安全生产事故被上级通报，{upperMeeting}上{upperSec}先点你的名：高配不是护身符，辖区责任与班子责任一起算。',
      robust: '会上认账，报整改与问责清单，班子责任一并担', aggressive: '只报企业与局长责任，班子层面不提',
      harmonious: '先处置事故，责任待调查报告', delay: '等调查报告出来再表态' },
    { kind: 'peers', title: '{peers}联名反映分配不公', object: '分配公平',
      body: '{peers}联名给{upperSec}写信：指标、资金、试点都往{place}倾斜，高配书记既当运动员又当裁判员。',
      robust: '请纪委与财政公开分配账目，倾斜项逐项说明', aggressive: '查是谁牵头联名的，考核时算账',
      harmonious: '开座谈会听意见，下轮分配公式微调', delay: '信先压着，不回应' },
    { kind: 'pilot', title: '上级试点压给{place}', object: '改革试点',
      body: '{upperSec}把改革试点压给{place}：高配书记牵头，成了是全域经验，败了两本账一起扣。{lowerHead}说基层负担已经很重。',
      robust: '接试点但要编制与资金配套，节点公开', aggressive: '全盘接下并加码，抢全域第一',
      harmonious: '先在{place}一个片区试，见效再扩', delay: '推说条件不成熟，请其他下级先试' },
    { kind: 'signal', title: '高配信号与人事风声', object: '人事信号',
      body: '组织部门考察组到了{place}，干部们都在传：高配是晋升跳板，你要走了。{lowerHead}试探问下一步安排，班子人心浮动。',
      robust: '稳住班子：任期工作清单公开，不谈个人去向', aggressive: '借风声压不同意见：谁配合谁有前途',
      harmonious: '逐个谈话稳人心，项目节点不变', delay: '不回应，风声自己会散' },
    { kind: 'quota', title: '指标切分：{place}排第几', object: '指标排序',
      body: '用地与能耗指标切分，{place}项目排第三，{peers}说排第一才配高配的脸面，财政说公式不能为一家改。',
      robust: '按成熟度排序，{place}第三就第三，理由公开', aggressive: '把{place}提到第一，公式作例外处理',
      harmonious: '{place}与困难下级各让一半指标', delay: '指标先冻结，下月再切分' },
    { kind: 'inspect', title: '上级督查先查{place}', object: '督查顺序',
      body: '上级督查组名单里{place}排第一，{upperSec}说高配辖区要经得起先查。{lowerHead}担心查出问题双账一起扣。',
      robust: '主动交问题清单，边督边改', aggressive: '统一口径，问题先内部消化',
      harmonious: '先自查整改，再迎督查', delay: '申请督查顺序往后排' },
    { kind: 'cadre', title: '{place}干部交流与上级安排', object: '干部交流',
      body: '上级组织部要从{place}交流两个骨干到其他下级，{lowerHead}不愿放人，你在上级班子里投过赞成票。',
      robust: '服从交流，{place}补位人选同步报批', aggressive: '在班子里翻案，骨干一个不放',
      harmonious: '先交流一个，另一个等项目节点过后', delay: '拖着不办手续' }
  ];
  var GAOPEI_VICE_CROSS_POOL = [
    { kind: 'vice-portfolio-time', title: '{lightPortfolio}与{place}抢同一周', object: '分管与属地冲突',
      body: '你收窄后只挂{lightPortfolio}，本周上级要你牵头调度，{place}常委会又要定重大项目。两边都说等不起，{upperHead}问你先顾哪头。',
      robust: '属地项目先定，{lightPortfolio}调度改书面并请分管副职代会', aggressive: '先顾上级调度，{place}常委会推迟一周',
      harmonious: '上午属地定项目，下午调度，两边节点都公开', delay: '两边都先拖，等{upperHead}明确排序' },
    { kind: 'vice-portfolio-resource', title: '{lightPortfolio}资源先给谁', object: '资源排序冲突',
      body: '{lightPortfolio}的指标与资金就一份，{place}园区想要，其他下级也想要。你既是分管副职又是{place}书记，给谁都被说偏心。',
      robust: '按成熟度公开排序，{place}不占先，理由留痕', aggressive: '先给{place}，理由是属地承担试点',
      harmonious: '指标拆两份，{place}保基本盘', delay: '资源先冻结，等考核口径明确' },
    { kind: 'vice-portfolio-blame', title: '{lightPortfolio}出问题，属地也受牵连', object: '分管问责',
      body: '{lightPortfolio}被上级通报，你在{upperMeeting}上先挨批；{place}干部私下说书记精力被分管口占了，属地项目节点已经滑了。',
      robust: '会上认分管责任，属地节点同步补位清单公开', aggressive: '只报承办部门责任，属地节点不提',
      harmonious: '分管整改与属地补位合并排期', delay: '等通报正式文件再表态' }
  ];
  var GAOPEI_UPPER_POOL = [
    { kind: 'upper-agenda', title: '上级议题排期要你表态', object: '上级议程',
      body: '下次{upperMeeting}议题排了七个，你的{place}议题与分管领导的议题撞期，只能先上一个。',
      robust: '按风险与期限排序，谁急谁先上', aggressive: '坚持{place}议题先上',
      harmonious: '两个议题各缩一半同会上', delay: '都往后放，等材料成熟' },
    { kind: 'upper-member', title: '班子成员来谈分工配合', object: '班子配合',
      body: '班子成员说上次会议决定有两项要{place}配合试点，配合占辖区人手，不配合下次议题他不松口。',
      robust: '定配合清单与时限，互相留痕', aggressive: '回绝额外配合，各管各的辖区',
      harmonious: '先配合最急一项，其余排队', delay: '先答应，排期以后再说' },
    { kind: 'upper-talk', title: '{upperSec}交办班子谈话', object: '班子谈话',
      body: '{upperSec}交办你找一位常委谈谈：会上意见对立传到下级，谈不拢下次议题更难过。',
      robust: '先听诉求再谈分工，谈完向{upperSec}回报', aggressive: '直接传达决定，要求服从大局',
      harmonious: '先缓和关系，再谈正事', delay: '等对方气消了再谈' },
    { kind: 'upper-stand', title: '班子成员请你站台', object: '调研站台',
      body: '班子成员下基层调研请你同行，你的高配身份能压住下级。去了要表态，不去显得班子不团结。',
      robust: '同行但只谈自己辖区经验，不替他背书', aggressive: '拒绝站台，各管各的',
      harmonious: '派{lowerHead}陪同，自己电话表态', delay: '先答应，临行再找理由推掉' },
    { kind: 'upper-vote', title: '上级表决前夜的票数', object: '表决经营',
      body: '明天{upperMeeting}表决全域盘子方案，你的一票很关键，两个常委轮流来谈条件。',
      robust: '按方案本身判断，条件写进纪要再投票', aggressive: '拿票换{place}倾斜，私下成交',
      harmonious: '支持附条件通过，条件公开', delay: '请假缺席，避开这一票' },
    { kind: 'upper-supervise', title: '上级分工督办到期', object: '分工督办',
      body: '你在上级班子的分工督办到期，承办部门报完成，纪委说核查对不上，{upperSec}等你回报。',
      robust: '亲自核查，属实才向{upperSec}回报', aggressive: '通报假完成并问责',
      harmonious: '先整改，核查后回报', delay: '按部门报告先回报' }
  ];
  var GAOPEI_VICE_LOWER_POOL = [
    { kind: 'vice-check', title: '{lowerHead}不敢反对书记方案', object: '制衡失效',
      body: '{place}常委会上{lowerHead}对你的方案全程附和，私下却跟副职说：书记是副市长级，谁敢反对。制衡没了，决策风险全压你一人。',
      robust: '主动请{lowerHead}提不同意见，写进纪要再表决', aggressive: '附和就好，效率优先直接定',
      harmonious: '会前先听政府意见，会上再定', delay: '方案先压着，等意见自然冒出来' },
    { kind: 'vice-bypass', title: '部门绕过{lowerHead}直接请示你', object: '越级请示',
      body: '{place}几个局长绕过{lowerHead}直接来请示资金，理由是书记在上级班子里说话管用。{lowerHead}已经知道，脸色不好看。',
      robust: '请示退回政府程序，资金排序由{lowerHead}牵头', aggressive: '直接批了，效率就是政绩',
      harmonious: '先听汇报，决定走政府常务会', delay: '请示先放着，两边都不得罪' },
    { kind: 'vice-blame', title: '出了事{lowerHead}说书记定的', object: '责任边界',
      body: '{place}项目出问题，{lowerHead}在上级调研时说：这是书记定的方案，政府只是执行。你的副职身份让责任边界全糊了。',
      robust: '当场划清：方向书记定、执行政府担，纪要公开', aggressive: '把责任全推给政府执行不力',
      harmonious: '书记政府共同认账，整改清单分工', delay: '先不表态，等调查结论' },
    { kind: 'vice-signal', title: '干部只认书记不认{lowerHead}', object: '权威失衡',
      body: '{place}干部汇报工作先看你的脸色，{lowerHead}主持的政府常务会经常凑不齐人。副职高配把政府权威压没了。',
      robust: '公开支持{lowerHead}主持政府工作，书记不插手日常', aggressive: '顺势收权，政府事项一律报书记',
      harmonious: '书记县长分工清单上墙，各管一段', delay: '维持现状，效率优先' }
  ];
  function gaopeiText(text, g) {
    return String(text).replace(/\{(\w+)\}/g, function (_, k) { return g[k] || ''; });
  }
  function createGaopeiMatter(core, profile, g, item, identityClass, seq) {
    var month = Math.max(1, core.month || 1);
    var seedId = 'gaopei-' + g.key + '-' + identityClass + '-' + item.kind + '-' + month + '-' + seq;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var team = MC.ensureTeam(core, profile);
    var others = team.members.filter(function (m) { return !m.isPlayer; });
    var member = others[(month + seq * 3) % others.length];
    var chairRole = g.bureau ? 'chairman' : g.standing ? 'secretary' : 'head';
    var matter = MC.createMatter(core, {
      seedId: seedId, title: gaopeiText(item.title, g), body: gaopeiText(item.body, g) + '期限本月内。',
      source: identityClass === 'cross' ? 'team-cross' : identityClass === 'team' ? 'team-gaopei-upper' : 'team-gaopei-lower',
      identityClass: identityClass, dualRole: g.role, gaopeiKey: g.key,
      kind: 'matter', weight: 2, urgency: 80 + Math.floor(hash(seedId) * 12),
      impact: 70 + Math.floor(hash(seedId + 'i') * 18), seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: identityClass === 'cross' ? 'team-cross' : 'team-gaopei',
      attentionCost: 1, resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'team-member', name: memberLabel(member) }],
      context: { object: item.object, opponent: memberLabel(member), resource: '上级盘子与辖区政绩',
        sticking: '双重身份的责任与避嫌', deadlineText: '本月内', decisionObject: item.object + '怎么定' },
      team: { kind: item.kind, memberRole: member.role, allyRole: chairRole },
      options: dualMatterOptions(item.object, gaopeiText(item.robust, g), gaopeiText(item.aggressive, g),
        gaopeiText(item.harmonious, g), gaopeiText(item.delay, g), member.role, chairRole)
    });
    recordRepetition(core, matter);
    return matter;
  }
  MC.ensureGaopeiSupply = function (core, profile) {
    var g = MC.gaopeiFor(profile);
    if (!g) return [];
    var team = MC.ensureTeam(core, profile);
    var month = Math.max(1, core.month || 1);
    /* 双账项目：上级班子项目走班子账，下级属地项目走属地账。 */
    MC.ensureLeadershipProjects(core, profile);
    var lowerProfile = MC.seatProfileFor({ line: 'party-lead', band: g.lowerBand, kind: 'chief',
      scope: 'committee', sys: 'party',
      /* 临江下级座位就是省委书记座位，不能再带高配标题，
       * 否则 teamKind 又认回中央、上级项目被写成属地账。 */
      title: g.bureau ? '省委书记' : g.lowerTitle });
    MC.ensureLeadershipProjects(core, lowerProfile).forEach(function (p) {
      p.achievementAccount = 'line'; p.gaopeiLower = true;
      if (g.bureau) p.name = p.name.replace('临湖省', '临江省');
      /* 双账不是双份政绩：注意力分给上级班子，下级项目责任份额
       * 低于专职书记 0.45；常委高配取 0.34，副职高配分管已收窄、
       * 主抓属地但级别弱一档，市级取 0.18、省级取 0.12，且属地
       * 项目规模市级按 0.85、省级按 0.55 折减（精力分给上级
       * 分管轻口），政绩须
       * 低于常委高配。 */
      p.responsibility = g.bureau ? 0.3 : g.standing ? 0.34 : g.upperBand === 'province' ? 0.12 : 0.18;
      if (!g.standing && !p.gaopeiImpactScaled) {
        p.impact = Math.round(p.impact * (g.bureau ? 0.85 : g.upperBand === 'province' ? 0.55 : 0.85)); p.gaopeiImpactScaled = true;
      }
    });
    var counts = dualOpenCounts(core, profile);
    var created = [];
    /* 上级会议每月一件：常委上常委会、副职上政府常务会，自己是投票人。 */
    var openMeeting = openMatters(core).some(function (m) {
      return m.meeting && m.meeting.topic && m.seatProfileId === profile.id;
    });
    if (!openMeeting && counts.team < g.mix.upper) {
      var topics = meetingTopicsFor(g.upperBand).filter(function (t) {
        return g.bureau ? t.meeting === 'bureau' : g.standing ? t.meeting === 'party' : t.meeting === 'gov';
      });
      var def = pickCareer(core, topics, function (t) {
        return { kind: 'meeting:' + t.domain + ':' + t.meeting, topic: '议题:' + t.title, seed: 'meeting-topic:' + t.key };
      }, { placeSeed: g.place });
      var proposerRole = g.upperBand === 'central' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'polaff', propaganda: 'prop',
           reform: 'office', project: 'vp2', fiscal: 'vp1', livelihood: 'vp4',
           emergency: 'vp3' }[def.domain] || 'office') :
        def.meeting === 'party' ?
        ({ personnel: 'org', discipline: 'superv', stability: 'deputySec', propaganda: 'prop',
           reform: 'deputySec', project: 'head', fiscal: 'exec', livelihood: 'viceSocial' }[def.domain] || 'secGen') :
        ({ fiscal: 'exec', project: 'viceStanding', livelihood: 'viceSocial',
           emergency: 'policeVice', personnel: 'org' }[def.domain] || 'exec');
      if (proposerRole === g.role || !teamMember(core, proposerRole))
        proposerRole = g.upperBand === 'central' ? 'chairman' :
          def.meeting === 'party' ? 'secretary' : 'head';
      var meeting = MC.createTeamMeetingMatter(core, profile,
        Object.assign({}, def, { proposerRole: proposerRole }));
      if (meeting) { created.push(meeting); counts.team += 1; }
    }
    if (counts.team < g.mix.upper && MC.nonLineDue(core, profile, 3)) {
      var gaopeiNonLine = MC.createNonLineMatter(core, profile, 'team');
      if (gaopeiNonLine) { created.push(gaopeiNonLine); counts.team += 1; }
    }
    var guard = 0;
    while (counts.team < g.mix.upper && guard < 8) {
      guard += 1;
      var upperItem = pickCareer(core, GAOPEI_UPPER_POOL, function (it) {
        return { kind: 'team-gaopei-upper:' + it.kind, topic: 'gaopei-upper|' + it.object + ':' + it.kind };
      }, { record: true, placeSeed: g.place });
      if (g.bureau) {
        upperItem = Object.assign({}, upperItem);
        ['title','body','robust','aggressive','harmonious','delay'].forEach(function (k) {
          upperItem[k] = String(upperItem[k]).replace(/上级/g, '中央').replace(/常委/g, '委员')
            .replace(/下级/g, '省份');
        });
      }
      var upper = createGaopeiMatter(core, profile, g, upperItem, 'team', guard);
      if (!upper) continue;
      created.push(upper); counts.team += 1;
    }
    /* 下级属地：下级书记池事项，主持下级常委会；副职高配混入制衡失效池。 */
    var lowerPoolKey = g.lowerBand === 'province' ? 'provSecretary' : g.lowerBand === 'city' ? 'citySecretary' : 'secretary';
    var lowerPool = TEAM_MATTER_POOLS[lowerPoolKey].slice();
    if (!g.standing) lowerPool = lowerPool.concat(GAOPEI_VICE_LOWER_POOL.map(function (x) {
      return Object.assign({}, x, { gaopeiVice: true });
    }));
    guard = 0;
    while (counts.line < g.mix.lower && guard < 10) {
      guard += 1;
      var item = pickCareer(core, lowerPool, function (it) {
        return { kind: 'team-gaopei-lower:' + it.kind, topic: 'gaopei-lower|' + it.object + ':' + it.kind };
      }, { record: true, placeSeed: g.place });
      var lowerItem = item.gaopeiVice ? item : {
        kind: item.kind, object: item.object,
        title: g.place + '：' + item.title.replace(/\{(\w+)\}/g, function (_, k) {
          return { sec: g.lowerTitle, head: g.lowerHead,
            upper: g.upperBand === 'central' ? '中央' : g.upperBand === 'city' ? '市委' : '省委' }[k] || k;
        }),
        body: item.body.replace(/\{(\w+)\}/g, function (_, k) {
          var pre = g.lowerBand === 'province' ? '省委' : '';
          return { sec: g.lowerTitle, party: g.lowerTitle, head: g.lowerHead,
            upper: g.upperBand === 'central' ? '中央' : g.upperBand === 'city' ? '市委' : '省委', upperGov: g.upperHead,
            org: pre + '组织部部长', superv: (g.lowerBand === 'province' ? '省' : '') + '纪委书记',
            deputySec: '专职副书记', exec: g.lowerBand === 'province' ? '常务副省长' : '常务副职',
            office: g.lowerBand === 'province' ? '省委办公厅主任' : '办公室主任',
            govOffice: g.lowerBand === 'province' ? '省政府秘书长' : '政府办公室主任',
            united: pre + '统战部部长', prop: pre + '宣传部部长', secGen: pre + '秘书长',
            viceStanding: '常委副职', viceSocial: '分管副职', viceUrban: '分管副职',
            policeVice: '分管公安副职' }[k] || k;
        }) + '你在' + g.lowerMeeting + '主持，定不定调' +
          (g.lowerBand === 'province' ? '全省' : '下级') + '都看着。',
        robust: item.robust, aggressive: item.aggressive,
        harmonious: item.harmonious, delay: item.delay
      };
      ['robust', 'aggressive', 'harmonious', 'delay'].forEach(function (k) {
        lowerItem[k] = String(lowerItem[k]).replace(/\{upper\}/g,
          g.upperBand === 'central' ? '中央' : g.upperBand === 'city' ? '市委' : '省委').replace(/\{head\}/g, g.lowerHead)
          .replace(/\{sec\}/g, g.lowerTitle);
      });
      var lower = createGaopeiMatter(core, profile, g, lowerItem, 'line', guard);
      if (!lower) continue;
      created.push(lower); counts.line += 1;
    }
    /* 交叉：真实升级优先占一件（属地事项处理结果触发），
     * 其余资源倾斜/避嫌/双重考核池兜底；隔月辖区议题上上级会。 */
    guard = 0;
    var gaopeiRealCross = counts.cross < g.mix.cross ?
      createRealEscalationMatter(core, profile, { identityClass: 'cross' }) : null;
    if (gaopeiRealCross) {
      created.push(gaopeiRealCross); counts.cross += 1;
    }
    while (counts.cross < g.mix.cross && guard < 8) {
      guard += 1;
      if (guard === 1 && month % 2 === 0 && !openMatters(core).some(function (m) {
        return m.meeting && m.identityClass === 'cross' && m.seatProfileId === profile.id;
      })) {
        var crossMeeting = MC.createTeamMeetingMatter(core, profile, {
          key: 'gaopei-' + g.key + '-place-topic-' + month,
          domain: 'project', meeting: g.bureau ? 'bureau' : g.standing ? 'party' : 'gov',
          title: g.place + '重大项目与资金安排', risk: 64, identityClass: 'cross',
          proposerRole: g.role,
          body: '你汇报' + g.place + '重大项目与资金安排，自己又是投票人。' + g.peers +
            '盯着分配结果，纪委书记提醒倾斜要有明账，' + g.upperSec + '等你先拿意见。' });
        if (crossMeeting) { created.push(crossMeeting); counts.cross += 1; continue; }
      }
      var crossPool = g.standing ? GAOPEI_CROSS_POOL :
        GAOPEI_CROSS_POOL.concat(GAOPEI_VICE_CROSS_POOL);
      var crossItem = pickCareer(core, crossPool, function (it) {
        return { kind: 'team-cross:' + it.kind, topic: 'gaopei-cross|' + it.object + ':' + it.kind };
      }, { record: true, placeSeed: g.place, affinityFn: function (it) {
        return ['tilt','avoid'].indexOf(it.kind) >= 0 &&
          !careerCount(core, 'kind', 'team-cross:' + it.kind) ? 2 : 0; } });
      var cross = createGaopeiMatter(core, profile, g, crossItem, 'cross', guard);
      if (!cross) continue;
      created.push(cross); counts.cross += 1;
    }
    return created;
  };
  MC.ensureLeadershipFill = function (core, profile) {
    if (MC.gaopeiFor && MC.gaopeiFor(profile)) return MC.ensureGaopeiSupply(core, profile);
    if (MC.dualIdentityFor && MC.dualIdentityFor(profile)) return MC.ensureDualSupply(core, profile);
    if (!MC.isLeadershipProfile(profile)) return [];
    /* 任职切换后旧座位未结事项不占新座位新鲜预算。 */
    var open = openMatters(core).filter(function (m) {
      return !m.seatProfileId || m.seatProfileId === profile.id;
    });
    var returnOpen = open.filter(MC.isReturnMatter).length;
    var nonReturnOpen = open.length - returnOpen;
    var inboxSize = profile.inboxSize || 6;
    var returnCap = profile.returnCap == null ? Math.floor(inboxSize * 0.34) : profile.returnCap;
    var need = inboxSize - nonReturnOpen - Math.min(returnOpen, returnCap);
    if (need <= 0) return [];
    var openTeam = open.filter(function (m) {
      return ((m.source && m.source.indexOf('team-') === 0) ||
        (m.channel === 'state-driven' && MC.identityClassOf(core, m) === 'team')) &&
        !MC.isReturnMatter(m);
    }).length;
    return MC.ensureLeadershipSupply(core, profile, openTeam + need);
  };
  /* 生涯结算接口（终点任期结束）：政绩总账分账、项目交接记录、
   * 职级与晋升账。副国级及以上任期正式60月（见 CENTRAL_TERM_POLICY），
   * 届满默认连任或按晋升/分工调整，特例轮换非常例。
   * 完整结局系统未定，不在此发明。 */
  /* 浅层人事政治状态（纵向主线）：考察谈话/组织安抚/站队风声
   * 事项处置账。横向章节做真人提名竞争与圈子经营时读此接口，
   * 纵向不展开。 */
  MC.personnelPoliticsState = function (core) {
    var p = core.politics || { log: [], stance: 'none', lastTalkMonth: 0,
      comfortCount: 0 };
    return { stance: p.stance, lastTalkMonth: p.lastTalkMonth,
      comfortCount: p.comfortCount, log: clone(p.log || []),
      horizontalChapterHooks: ['nomination-contest', 'faction-management',
        'inspection-hearing'] };
  };
  MC.careerSettlement = function (core, profile) {
    profile = profile || core.seatProfile || {};
    var byAccount = { line: 0, leadership: 0, other: 0 };
    (core.achievementLedger || []).forEach(function (row) {
      var account = row.account || (String(row.projectId || '').indexOf('leadership-') === 0 ? 'leadership' : 'line');
      byAccount[account] = (byAccount[account] || 0) + row.amount;
    });
    if (core.archive && core.archive.achievementByAccount)
      Object.keys(core.archive.achievementByAccount).forEach(function (k) {
        byAccount[k] = (byAccount[k] || 0) + core.archive.achievementByAccount[k];
      });
    Object.keys(byAccount).forEach(function (k) {
      byAccount[k] = Math.round(byAccount[k] * 100) / 100;
    });
    var lvNow = profile.lv != null ? profile.lv : profile.careerLv;
    return { title: profile.title || null, role: MC.playerTeamRole(profile),
      termMonths: lvNow >= MC.CENTRAL_TERM_POLICY.minLv ?
        MC.CENTRAL_TERM_MONTHS : (profile.termMonths || null),
      termEndDefault: lvNow >= MC.CENTRAL_TERM_POLICY.minLv ?
        MC.CENTRAL_TERM_POLICY.termEndDefault : null,
      rotation: lvNow >= MC.CENTRAL_TERM_POLICY.minLv ?
        MC.CENTRAL_TERM_POLICY.rotation : null,
      lv: profile.lv != null ? profile.lv : profile.careerLv, rank: profile.rank || null,
      promotion: profile.promotion ? clone(profile.promotion) : null,
      achievementTotal: Math.round((core.ledgers.achievement || 0) * 10) / 10,
      achievementByAccount: byAccount,
      perfHistory: clone(core.perfHistory || []),
      projects: (core.projects || []).map(function (p) {
        return { id: p.id, name: p.name, status: p.status,
          progress: Math.round(p.progress), responsibility: p.responsibility,
          achievementCredited: p.achievementCredited, handover: p.handover || null,
          handoverRole: p.handoverRole || null };
      }),
      meetings: core.team ? core.team.meetings.length : 0,
      riskEntries: (core.riskLedger || []).length };
  };
  MC.runLeadershipTerm = function (roleInput, strategy, seed, months) {
    var s = {}; MC.init(s); var core = s.core2; core.seed = seed || 20261218;
    var profile = MC.seatProfileFor(roleInput);
    core.month = 1; core.seatProfileId = profile.id; core.seatProfile = profile;
    MC.ensureTeam(core, profile); MC.ensureLeadershipProjects(core, profile);
    months = months || 60;
    var inboxTotal = 0, emptyMonths = 0, sources = {}, returns = 0, samples = [];
    var identityCounts = { line: 0, team: 0, cross: 0 };
    for (var m = 1; m <= months; m++) {
      var agenda = MC.buildAgenda(core, profile);
      inboxTotal += agenda.length;
      if (!agenda.length) emptyMonths += 1;
      agenda.forEach(function (x) {
        sources[x.inboxSourceKind || x.source] = (sources[x.inboxSourceKind || x.source] || 0) + 1;
        identityCounts[MC.identityClassOf(core, x)] += 1;
        if (MC.isReturnMatter(x)) returns += 1;
      });
      if (m <= 2) samples.push({ month: m, matters: agenda.map(function (x) {
        return { title: x.title, body: x.body, source: x.inboxSourceKind || x.source,
          identityClass: MC.identityClassOf(core, x), portfolioLine: x.portfolioLine || x.seedLine || null,
          options: MC.optionsForMatter(x).map(function (o) { return o.label; }) };
      }) });
      MC.handleInboxMonth(core, strategy, null);
      if (m < months) MC.advanceMonth(core, seed || 20261218);
      else { MC.advanceProjects(core, seed || 20261218); MC.closePerfYear(core); }
    }
    var meetings = (core.team && core.team.meetings) || [];
    var outcomes = {};
    meetings.forEach(function (x) { outcomes[x.outcome] = (outcomes[x.outcome] || 0) + 1; });
    var achievementByAccount = { line: 0, leadership: 0, other: 0 };
    (core.achievementLedger || []).forEach(function (row) {
      var account = row.account || (String(row.projectId || '').indexOf('leadership-') === 0 ? 'leadership' : 'line');
      achievementByAccount[account] = (achievementByAccount[account] || 0) + row.amount;
    });
    if (core.archive && core.archive.achievementByAccount)
      Object.keys(core.archive.achievementByAccount).forEach(function (k) {
        achievementByAccount[k] = (achievementByAccount[k] || 0) + core.archive.achievementByAccount[k];
      });
    Object.keys(achievementByAccount).forEach(function (k) {
      achievementByAccount[k] = Math.round(achievementByAccount[k] * 100) / 100;
    });
    var perfByIdentity = {};
    (core.ledgerEntries || []).forEach(function (e) {
      if (!e.perf || !e.perf.identityClass) return;
      var bucket = perfByIdentity[e.perf.identityClass] =
        perfByIdentity[e.perf.identityClass] || { weighted: 0, weight: 0, count: 0 };
      bucket.weighted += e.perf.score * e.perf.weight; bucket.weight += e.perf.weight; bucket.count += 1;
    });
    if (core.archive && core.archive.perfByIdentity)
      Object.keys(core.archive.perfByIdentity).forEach(function (k) {
        var src = core.archive.perfByIdentity[k];
        var bucket = perfByIdentity[k] = perfByIdentity[k] || { weighted: 0, weight: 0, count: 0 };
        bucket.weighted += src.weighted; bucket.weight += src.weight; bucket.count += src.count;
      });
    Object.keys(perfByIdentity).forEach(function (k) {
      var b = perfByIdentity[k];
      b.average = b.weight ? Math.round(b.weighted / b.weight * 10) / 10 : null;
      delete b.weighted;
    });
    return { role: MC.playerTeamRole(profile), title: profile.title, strategy: strategy,
      lv: profile.lv != null ? profile.lv : profile.careerLv,
      rank: profile.rank, promotion: profile.promotion ? clone(profile.promotion) : null,
      dualIdentity: MC.dualIdentityFor(profile), identityCounts: identityCounts,
      achievementByAccount: achievementByAccount, perfByIdentity: perfByIdentity,
      months: months, inboxTotal: inboxTotal, inboxCapacity: months * (profile.inboxSize || 6),
      emptyMonths: emptyMonths, sources: sources, returns: returns,
      ledgers: core.ledgers, perfHistory: core.perfHistory,
      meetings: meetings.length, meetingOutcomes: outcomes,
      settlement: MC.careerSettlement(core, profile),
      members: core.team ? core.team.members.map(function (x) {
        return { role: x.role, name: x.name, title: x.title, portfolio: x.portfolio,
          lv: x.lv || null, bureau: !!x.bureau,
          portfolioBlocks: clone(x.portfolioBlocks || []),
          transferredBlocks: clone(x.transferredBlocks || []),
          standingContestLoser: !!x.standingContestLoser,
          standingContest: x.standingContest ? clone(x.standingContest) : null,
          standing: !!x.standing, govMember: !!x.govMember, attendee: !!x.attendee,
          baseLv: x.baseLv || null, mainIdentity: x.mainIdentity || null,
          concurrentPost: x.concurrentPost || null, govGroup: !!x.govGroup,
          trait: x.trait, relation: x.relation, stance: x.stance, isPlayer: x.isPlayer };
      }) : [],
      portfolioTransfers: core.team ? clone(core.team.portfolioTransfers || []) : [],
      portfolioMap: core.team ? clone(core.team.portfolioMap || {}) : {},
      projects: core.projects.map(function (p) {
        return { id: p.id, name: p.name, status: p.status, progress: Math.round(p.progress),
          quality: Math.round(p.quality), debt: Math.round(p.debt), risk: Math.round(p.risk),
          responsibility: p.responsibility, achievementCredited: p.achievementCredited,
          leadership: !!p.leadership, line: p.line || null,
          account: p.achievementAccount || (p.leadership || String(p.id).indexOf('leadership-') === 0 ? 'leadership' : 'line'),
          handover: p.handover };
      }),
      samples: samples, core: core };
  };

  /* ---- 状态驱动生成（wang 2026-12-20 定思路）----
   * 一味增加事件不是长久之计：事项从世界状态长出来，不从池子抽。
   * 组件是语义槽不是文本片段：候选先以结构化因果链存在（谁、什么事、
   * 卡在哪、为什么现在、不办后果、选项代价），一致性校验不过直接拒绝
   * 重抽；文本骨架用手写整句锚点，变量只填具体名词/数字/人名地名，
   * 禁止片段拼接成句。池子退到开局与外部冲击兜底。 */
  function stateDriven(core) {
    if (!core.stateDriven) core.stateDriven = { debts: [], npcLog: [],
      briefingAuto: [], lastSupplyMonth: 0, lastProfileId: null,
      generated: 0, rejected: 0, lastProjectMonth: {}, lastActorMonth: {},
      lastTriggerMonth: {} };
    var sd = core.stateDriven;
    sd.debts = sd.debts || []; sd.npcLog = sd.npcLog || [];
    sd.briefingAuto = sd.briefingAuto || [];
    sd.lastProjectMonth = sd.lastProjectMonth || {};
    sd.lastActorMonth = sd.lastActorMonth || {};
    sd.lastTriggerMonth = sd.lastTriggerMonth || {};
    sd.lastObjectMonth = sd.lastObjectMonth || {};
    return sd;
  }
  MC.stateDrivenState = stateDriven;
  var STATE_FRAMEWORK = /本级主官|本线|本座位|决策门槛|可用资源是|评价看|台账|销号|\{|\}/;
  /* 一致性校验：五要素齐全、人物/资源/期限/旧账互相匹配、
   * 选项恰好四种策略且互不相同、正文短具体无框架词。
   * 不合逻辑的组合在这里被拒绝，绝不拼出读不懂的句子。 */
  MC.validateStateCandidate = function (core, profile, c) {
    var reasons = [];
    if (!c) return { ok: false, reasons: ['empty'] };
    ['actor', 'object', 'sticking', 'whyNow', 'consequence', 'resource',
     'title', 'body'].forEach(function (k) {
      if (!c[k] || String(c[k]).length < 2) reasons.push('missing-' + k);
    });
    if (c.body && c.body.length > 150) reasons.push('body-too-long');
    if (c.title && c.title.length > 42) reasons.push('title-too-long');
    if (STATE_FRAMEWORK.test(String(c.title || '') + String(c.body || '')))
      reasons.push('framework-or-placeholder');
    var month = Math.max(1, core.month || 1);
    if (c.deadlineMonth && c.deadlineMonth < month) reasons.push('deadline-past');
    if (!c.options || c.options.length !== 4) reasons.push('options-not-4');
    else {
      var strategies = {}, labels = {};
      c.options.forEach(function (o) {
        strategies[o.strategy] = true; labels[o.label] = true;
        if (!o.label || o.label.length < 6 || o.label.length > 46)
          reasons.push('option-length');
        if (STATE_FRAMEWORK.test(String(o.label || '')))
          reasons.push('option-framework');
      });
      ['robust', 'aggressive', 'harmonious', 'delay'].forEach(function (s) {
        if (!strategies[s]) reasons.push('missing-strategy-' + s);
      });
      if (Object.keys(labels).length !== 4) reasons.push('option-duplicate');
    }
    /* 人物身份与资源匹配：条线事项的资源必须出自该线工具箱或
     * 属地/班子议程，不许把财政的钱安到法院头上。 */
    if (c.identity === 'line' && profile && MC.LINE_PROFILES[profile.line] &&
        !c.resourceFromState) {
      var tb = MC.LINE_PROFILES[profile.line].toolbox;
      var known = (tb.resources || []).concat(tb.money || [], tb.quotas || [],
        tb.permits || []);
      var hit = known.some(function (r) {
        return c.resource && (c.resource.indexOf(r) >= 0 || r.indexOf(c.resource) >= 0);
      });
      if (!hit && !/资金|名额|指标|力量|权限|议程|盘子|额度|岗位|床位|补贴/.test(c.resource || ''))
        reasons.push('resource-line-mismatch');
    }
    /* 旧账引用必须真实存在：引用了原事项/项目就必须能在 core 里找到。 */
    if (c.stateRef && c.stateRef.matterId &&
        !MC.findMatter(core, c.stateRef.matterId)) reasons.push('old-account-missing');
    if (c.stateRef && c.stateRef.projectId &&
        !(core.projects || []).some(function (p) { return p.id === c.stateRef.projectId; }))
      reasons.push('project-missing');
    if (c.npc && c.npc.role && core.team &&
        !teamMember(core, c.npc.role)) reasons.push('npc-role-missing');
    /* 中央尺度闸：地方形态候选直接拒绝重抽，不靠清洗兜底。 */
    if (profile && profile.band === 'central' &&
        MC.centralLocalFormHits(String(c.title || '') + String(c.body || '') +
          (c.options || []).map(function (o) { return o.label; }).join('')).length)
      reasons.push('central-local-form');
    return { ok: reasons.length === 0, reasons: reasons };
  };
  function stateSeatVerb(profile) {
    var seat = profile.seat || '';
    if (/chief|secretary|head|chairman|premier/.test(seat) ||
        MC.isLeadershipProfile(profile)) return '定';
    if (/deputy|vice|exec/.test(seat)) return '协调定';
    if (/inner/.test(seat)) return '拟方案定';
    return '核实后报定';
  }
  function stateOptions(robust, aggressive, harmonious, delay, extra) {
    extra = extra || {};
    return [
      { label: robust, strategy: 'robust',
        effects: { perf: 86, perfWeight: 1, trust: 0.5, team: 0.3, rep: 0.5, risk: -0.6 },
        teamEffects: extra.robustTeam || [] },
      { label: aggressive, strategy: 'aggressive',
        effects: { perf: 74, perfWeight: 1, trust: -0.3, team: -0.6, rep: -0.2, risk: 1.1 },
        teamEffects: extra.aggressiveTeam || [] },
      { label: harmonious, strategy: 'harmonious',
        effects: { perf: 80, perfWeight: 1, trust: 0.2, team: 0.6, rep: 0.3, risk: 0.1 },
        teamEffects: extra.harmoniousTeam || [] },
      { label: delay, strategy: 'delay',
        effects: { perf: 56, perfWeight: 1, trust: -0.6, team: -0.4, rep: -0.7, risk: 1.4 },
        teamEffects: extra.delayTeam || [] }
    ];
  }
  function stateProjectsFor(core, profile) {
    var own = MC.projectsForProfile ? MC.projectsForProfile(core, profile) : [];
    var seen = {}, out = [];
    own.concat((core.projects || []).filter(function (p) {
      return p.status === 'active' && (p.leadership ||
        String(p.id).indexOf('leadership-') === 0) &&
        MC.isLeadershipProfile(profile);
    })).forEach(function (p) {
      if (p.status !== 'active' || seen[p.id]) return;
      seen[p.id] = true; out.push(p);
    });
    return out;
  }
  function ensureStateDebts(core, profile, pp) {
    var sd = stateDriven(core), month = Math.max(1, core.month || 1);
    var key = pp.place + '|' + (profile.band || 'county');
    if (sd.debts.some(function (d) { return d.key === key; })) return;
    if (profile.band === 'central') return;
    var base = Math.max(1, Math.round((pp.debtStress * 0.09 + pp.fiscalStress * 0.04) *
      ({ province: 55, city: 14, county: 3.2, town: 0.5, street: 0.5 }[profile.band] || 3.2)));
    var kinds = [
      { name: pp.place + '平台到期债务', creditor: '承销银行与平台公司' },
      { name: pp.place + '项目尾款与工程欠款', creditor: '施工单位与供应商' },
      { name: pp.place + '专项债券付息', creditor: '债券持有人与财政部门' }
    ];
    kinds.forEach(function (k, i) {
      sd.debts.push({ id: 'debt-' + key + '-' + i, key: key, name: k.name,
        creditor: k.creditor, amount: Math.max(1, Math.round(base * (0.5 + hash(key + i) * 0.8))),
        dueMonth: month + 1 + i * 3 + Math.floor(hash(key + '|due|' + i) * 2),
        rolled: 0 });
    });
  }
  /* 季节日历：按层级与月份到点触发，整句锚点，变量只填地名/称谓/数字。 */
  var STATE_CALENDAR = [
    { months: [6, 7, 8], key: 'flood', bands: ['town', 'street', 'county', 'city', 'province'],
      object: '汛期防汛值守与隐患点转移', actor: '河道与地质灾害点群众',
      opponent: '推诿值守的属地单位', resource: '防汛物资与转移安置点',
      sticking: '隐患点名单与转移路线没有逐户对上',
      whyNow: '主汛期已到，气象预报本月还有强降雨',
      consequence: '雨一到转移来不及，责任全压在值守表上',
      robust: '逐户核转移路线，值守表排到人并公示',
      aggressive: '隐患点群众先行转移，推诿单位通报',
      harmonious: '先转移老弱户，其余落实预警叫应',
      delay: '维持值守等雨情明确再转移' },
    { months: [11, 12], key: 'yearend', bands: ['town', 'street', 'county', 'city', 'province', 'central'],
      object: '年终考核指标收官与数据核实', actor: '等考核结果的下级单位',
      opponent: '想把未完成报成完成的承办部门', resource: '考核指标与核验力量',
      sticking: '报送数据与现场核验对不上',
      whyNow: '年终考核下月定档，本月是最后核实窗口',
      consequence: '数据带病定档，明年整改和追责一起到',
      robust: '逐项核实现场数据，未完成如实报并定整改节点',
      aggressive: '通报数据造假单位，考核一票否优',
      harmonious: '先核无争议指标，争议项写明时限',
      delay: '按报送数据先定档，等抽查再说' },
    { months: [3], key: 'congress', bands: ['county', 'city', 'province', 'central'],
      object: '民大会议议案与代表建议办理', actor: '提出建议的民大代表',
      opponent: '答复避重就轻的承办部门', resource: '建议办理督办权',
      sticking: '代表建议答复与实际办理两张皮',
      whyNow: '民大会议本月召开，建议办理情况要当面答复',
      consequence: '答复过不了关，满意率测评当场难看',
      robust: '逐件核办理实绩，当面答复并公示时限',
      aggressive: '通报敷衍答复部门，重新办理',
      harmonious: '先办能落地的建议，难点说明原因',
      delay: '先出答复函，办理下季再说' },
    { months: [10], key: 'budget', bands: ['county', 'city', 'province', 'central'],
      object: '下年度预算盘子与项目排序', actor: '申报预算的部门与下级',
      opponent: '多报冒报预算的单位', resource: '下年度预算盘子',
      sticking: '申报盘子远超可用财力，排序没人服气',
      whyNow: '预算编制本月定盘，错过要等明年追加',
      consequence: '盘子带病上报，全年执行处处追加',
      robust: '按绩效与成熟度公开排序，低效项目先砍',
      aggressive: '多报冒报单位预算整体压减并通报',
      harmonious: '保刚性与民生，非急需项目分期',
      delay: '盘子先按去年基数上报，排序明年再定' },
    { months: [1], key: 'safety', bands: ['town', 'street', 'county', 'city', 'province'],
      object: '岁末安全生产大检查整改', actor: '高风险场所从业人员',
      opponent: '带病生产的经营单位', resource: '安全生产执法力量',
      sticking: '检查清单关了，现场隐患还在',
      whyNow: '岁末赶工期，事故风险全年最高',
      consequence: '节前出事，检查记录反成追责证据',
      robust: '逐处复查现场，隐患不清零不销项',
      aggressive: '带病生产单位停产整治并通报',
      harmonious: '先停高风险环节，其余限期整改',
      delay: '维持检查记录，等节后再复查' },
    { months: [9], key: 'school', bands: ['town', 'street', 'county', 'city'],
      object: '开学学位与校园安全', actor: '等学位的学生家长',
      opponent: '要求插队入学的请托人', resource: '学位指标与校车运力',
      sticking: '学位缺口与入学公平撞在一起',
      whyNow: '开学在即，学位分配本月必须定案',
      consequence: '开学当天家长聚集，划片规则被质疑',
      robust: '学位扩容与划片规则同步公示，插队一律退回',
      aggressive: '通报插队请托，学位分配全程公开',
      harmonious: '先保户籍生，缺口用扩班分流',
      delay: '维持划片等新校交付' }
  ];
  /* 状态事项座位透镜（审计残余1）：同一状态触发（债务到期/
   * 指标触线/日历/语法）在不同座位换决策对象与选项尺度——
   * 范围按层级（村社现场→地市排序）、权限按座位（科员核实
   * 报送→主官定盘子）、口径按条线/班子。中央已有专属供给，
   * NPC 行动已有具体行动人，均不套透镜。 */
  function applyStateSeatLens(c, profile) {
    if (!c || profile.band === 'central' || c.trigger === 'npc-action' ||
        c.trigger === 'central-state') return c;
    var scope = { town: '村社现场', street: '社区现场', county: '全县乡镇部门',
      city: '区县与市直部门', province: '地市与省直部门' }[profile.band] || '辖区单位';
    var seat = profile.seat || '', role = MC.playerTeamRole(profile);
    var authority = role === 'secretary' || role === 'chairman' ? '定方向与责任' :
      role === 'head' || role === 'premier' ? '定盘子与排序' :
      /chief/.test(seat) ? '定排序与责任' :
      /deputy|vice|exec/.test(seat) || role ? '定分管清单' :
      /inner/.test(seat) ? '拟口径清单报审' : '核实清单后报送';
    var seatWord = /chief|secretary|head/.test(seat) || role === 'secretary' || role === 'head' ? '主官' :
      /deputy|vice|exec/.test(seat) || role ? '副职' :
      /inner/.test(seat) ? '内设' : '科员';
    var bandWord = { town: '镇', street: '街', county: '县', city: '市', province: '省' }[profile.band] || '';
    var SHORT_LINE = { hrss: '人社', mca: '民政', fin: '财政', dev: '发改',
      housing: '住建', transport: '交通', agri: '农业农村', mem: '应急',
      culture: '文旅', health: '卫健', edu: '教育', pub: '公安' };
    var lineNoun = SHORT_LINE[profile.line] ||
      (profile.lineName && profile.lineName.indexOf('通用') < 0 ?
      profile.lineName : (profile.dept || organNounFromTitle(profile.title) || '本部门'));
    function organNounFromTitle(t) {
      t = String(t || '');
      if (/书记$/.test(t)) return t.replace(/书记$/, '');
      if (/^(县长|市长|省长|镇长|区长)$/.test(t)) return t.replace(/长$/, '政府');
      if (/主任$/.test(t)) return t.replace(/主任$/, '办事处');
      return t;
    }
    var lineShort = lineNoun.replace(/事务|工作|（通用）/g, '').slice(0, 4);
    var authorityShort = { '定方向与责任': '定方向', '定盘子与排序': '定盘子',
      '定排序与责任': '定排序', '定分管清单': '定分管',
      '拟口径清单报审': '拟口径', '核实清单后报送': '核实报送' }[authority] || authority;
    /* 座位分化只留内部字段（decisionObject/seatLens 供校验与
     * 后续生成），不再拼进标题后缀、正文范围句与选项尾巴——
     * 玩家看到的是事项本身，座位差异由供给与决策对象体现。 */
    c.decisionObject = scope + authority + '：' + c.object;
    c.seatLens = { scope: scope, authority: authority, lineNoun: lineNoun,
      bandWord: bandWord, lineShort: lineShort, seatWord: seatWord,
      authorityShort: authorityShort };
    return c;
  }
  MC.applyStateSeatLens = applyStateSeatLens;
  function stateCandidates(core, profile, dual, gaopei) {
    var sd = stateDriven(core), month = Math.max(1, core.month || 1);
    var pp = MC.placeProfileFor(profile);
    var kind = teamKind(profile);
    var leadership = MC.isLeadershipProfile(profile);
    var identity = leadership || dual || gaopei ? 'team' : 'line';
    var out = [];
    ensureStateDebts(core, profile, pp);
    /* 1) 项目状态：进度/质量/支持/债务/势头任一维触线即出题，
     * 正文带真实数字，玩家认得出这是自己推进的项目。 */
    stateProjectsFor(core, profile).forEach(function (p) {
      var last = sd.lastProjectMonth[p.id] == null ? -99 : sd.lastProjectMonth[p.id];
      if (month - last < 3) return;
      var dims = [
        { k: 'debt', v: p.debt, bad: p.debt >= 26,
          sticking: '项目债务已累积到' + Math.round(p.debt) + '，后续节点要先还旧账',
          consequence: '债务继续滚，运营核验时政绩要被扣回' },
        { k: 'risk', v: p.risk, bad: p.risk >= 42,
          sticking: '项目风险账升到' + Math.round(p.risk) + '，承办单位开始推诿',
          consequence: '风险爆点出现，项目与责任一起被通报' },
        { k: 'support', v: 100 - p.support, bad: p.support <= 46,
          sticking: '受益群众支持度只剩' + Math.round(p.support) + '，现场抵触在增加',
          consequence: '群众不支持，项目建成也落不了地' },
        { k: 'quality', v: 100 - p.quality, bad: p.quality <= 48,
          sticking: '工程质量分掉到' + Math.round(p.quality) + '，验收标准对不上',
          consequence: '带病验收，运营期返工费用翻倍' },
        { k: 'momentum', v: 100 - p.momentum, bad: p.momentum <= 38,
          sticking: '推进势头只剩' + Math.round(p.momentum) + '，节点连续滑期',
          consequence: '节点再滑，资金与指标都要被收回' },
        { k: 'progress', v: p.progress, bad: p.progress >= 72,
          sticking: '收尾验收条件还没对齐，剩余工程量与验收清单对不上',
          consequence: '收尾拖过考核期，完成认定要打折' }
      ].filter(function (d) { return d.bad; })
        .sort(function (a, b) { return b.v - a.v; })[0];
      if (!dims) return;
      out.push({ trigger: 'project-state', priority: 88 + Math.min(8, dims.v / 12),
        identity: identity, object: p.name, actor: '项目承办单位与受益群众',
        opponent: '推诿责任的承办单位', resource: '项目后续资金与节点安排',
        resourceFromState: true, sticking: dims.sticking,
        whyNow: '本月节点核查到期，节点账要当面算清',
        consequence: dims.consequence,
        title: p.name + '：节点核查卡在' + ({ debt: '债务', risk: '风险', support: '群众支持',
          quality: '质量', momentum: '势头', progress: '收尾验收' }[dims.k]),
        body: p.name + '进度' + Math.round(p.progress) + '%，' + dims.sticking +
          '。承办单位等着后续资金与节点安排，本月节点核查到期。' + dims.consequence + '。',
        deadlineMonth: month + 1, deadlineText: '本月内', major: dims.v >= 55,
        consequenceChain: true, stateRef: { projectId: p.id, dimension: dims.k },
        options: stateOptions.apply(null, (function () {
          /* 选项按卡点维度分化并带项目名（样本毛病3：项目节点
           * 选项四条全同）；同维度两套句式按项目哈希轮换。 */
          var pn = p.name;
          var byDim = {
            debt: ['核清' + pn + '债务底数，分类置换并公示还款来源',
              '后续资金先停，' + pn + '债务压回承办单位自担',
              '先保' + pn + '到期部分，资产处置分期推进',
              pn + '债务展期续贷，等置换窗口'],
            risk: ['逐项排查' + pn + '风险点，整改清单与责任人公示',
              '暂停' + pn + '高风险环节，通报推诿单位',
              '先控' + pn + '最急风险，其余分期整改',
              pn + '维持监测，等风险评估报告'],
            support: ['入户听' + pn + '受益群众意见，诉求清单逐项答复',
              '查处' + pn + '强推强拆，责任人通报',
              '先办' + pn + '群众最急诉求，工程分期推进',
              pn + '先停一停，等群众意见收敛'],
            quality: ['第三方核' + pn + '工程质量，不达标返工并公示',
              '暂停' + pn + '验收拨付，质量责任追到人',
              '先整改' + pn + '安全质量项，其余分期验收',
              pn + '带病验收先过，运营期再修'],
            momentum: ['给' + pn + '排倒排工期表，资金与人手同步补齐',
              '通报' + pn + '滑期责任，换承办负责人',
              '先保' + pn + '核心节点，次要节点分期兑现',
              pn + '节点顺延，等承办单位自查'],
            progress: ['核' + pn + '收尾工程量，验收条件逐项对齐公示',
              '暂停' + pn + '后续拨付，收尾清单限期闭环',
              '先验收' + pn + '已完部分，剩余工程分期收尾',
              pn + '收尾顺延，等验收材料齐全']
          };
          var alt = {
            debt: ['摸清' + pn + '资产后置换，经营性债务不兜底',
              pn + '债务全额压回平台，财政只保运转',
              '先置换' + pn + '到期债，处置资产补缺口',
              pn + '先展期，置换政策明朗再定'],
            risk: ['挂牌督办' + pn + '风险整改，节点公开考核',
              pn + '风险环节停工整顿，责任人会上说明',
              '先降' + pn + '风险等级，工程分段推进',
              pn + '风险先观察，下月再评估'],
            support: ['公开' + pn + '补偿与安置标准，逐户对表',
              '追究' + pn + '群众工作失职，重新入户',
              '先安置' + pn + '最困难户，其余分期',
              pn + '暂缓推进，等群众代表谈拢'],
            quality: ['抽检' + pn + '关键部位，质量分与拨付挂钩',
              '通报' + pn + '质量造假，验收重新组织',
              '先修' + pn + '质量硬伤，观感问题分期',
              pn + '质量问题先记录，运营期集中修'],
            momentum: ['约谈' + pn + '承办负责人，滑期原因当面交账',
              '扣减' + pn + '后续指标，势头不恢复不追加',
              '先集中力量保' + pn + '一个节点，其余排队',
              pn + '维持现有节奏，等人手到位'],
            progress: ['逐项核' + pn + '验收清单，缺项限期补齐',
              pn + '收尾造假的通报，验收推倒重来',
              '先交付' + pn + '可用部分，尾项挂牌督办',
              pn + '验收材料先补，节点下月再核']
          };
          return Math.floor(hash(p.id + '|nodeopt') * 2) ? alt[dims.k] : byDim[dims.k];
        })()) });
    });
    /* 2) 债务到期：属地债务表是真实状态，选项改变到期与余额。 */
    var debtSeat = leadership || dual || gaopei ||
      ['fin','dev','gov','govOffice','fsr'].indexOf(profile.line) >= 0;
    (debtSeat ? sd.debts : []).filter(function (d) {
      return d.key === pp.place + '|' + (profile.band || 'county') &&
        d.dueMonth <= month + 1 && d.amount > 0;
    }).forEach(function (d) {
      var overdue = d.dueMonth < month;
      out.push({ trigger: 'debt-due', priority: overdue ? 96 : 90,
        identity: identity, object: d.name + d.amount + '亿', actor: d.creditor,
        opponent: '要求财政兜底的平台公司', resource: '财政盘子与置换额度',
        resourceFromState: true,
        sticking: '到期金额' + d.amount + '亿，财政盘子只够先保工资保运转',
        whyNow: overdue ? '已经逾期，银行与上级财政都在催' : '本月到期，置换窗口只剩最后一轮',
        consequence: '逾期不处置，融资成本与考核排名一起受损',
        title: d.name + (overdue ? '已逾期' : '本月到期') + '，' + d.amount + '亿怎么处置' +
          (d.rounds ? '（第' + (d.rounds + 1) + '轮）' : ''),
        body: d.name + d.amount + '亿' + (overdue ? '已经逾期' : '本月到期') +
          '，' + d.creditor + '在等处置方案。财政盘子只够先保工资保运转，' +
          '平台公司要求财政全额兜底。逾期不处置，融资成本与考核排名一起受损。',
        deadlineMonth: month, deadlineText: '本月内', major: true,
        consequenceChain: true, stateRef: { debtId: d.id },
        options: stateOptions.apply(null, (function () {
          var dn = d.name.replace(pp.place, ''), amt = d.amount + '亿';
          var variants = [
            ['摸清资产后分类置换' + dn + amt + '，经营性债务不兜底，方案公示',
             dn + '压回平台自担，财政只保工资保运转',
             '先置换' + dn + '到期部分，资产处置分期推进',
             dn + '展期续贷，等上级置换政策'],
            ['与' + d.creditor + '对表' + dn + '底数，置换额度与整改挂钩',
             '通报要求兜底的平台，' + dn + amt + '自行消化',
             '先兑付' + dn + '刚性部分，其余排期置换',
             '与' + d.creditor + '谈展期，利息先行支付'],
            ['资产处置收入优先偿还' + dn + '，处置清单公开',
             dn + '责任人交账，新增举债一律冻结',
             '保工资保运转优先，' + dn + '分期化解',
             dn + '先挂账，等审计底数出来再定']];
          return variants[(d.rounds || 0) % variants.length];
        })()) });
    });
    /* 3) 指标触线：五本账任一触线，督查与问责随之而来。 */
    var L = core.ledgers || {};
    var indicator = [
      { k: 'risk', bad: L.risk >= 48, object: '风险账压降', actor: '上级督查组',
        opponent: '报喜不报忧的承办部门', resource: '督查整改力量',
        sticking: '风险账已升到' + riskBand(L.risk) + '，积压事项还在增加',
        whyNow: '上级督查本月进驻，先查风险账',
        consequence: '督查通报后，考核与人事一起受影响' },
      { k: 'trust', bad: L.trust <= 40, object: '上级信任修复', actor: '上级分管领导',
        opponent: '汇报口径不一的部门', resource: '重点工作汇报与整改清单',
        sticking: '上级信任已' + ledgerBand(L.trust) + '，请示事项开始被退回',
        whyNow: '分管领导本月听取专题汇报',
        consequence: '信任继续掉，重大事项授权更难通过' },
      { k: 'rep', bad: L.rep <= 40, object: '群众口碑修复', actor: '反映问题的群众',
        opponent: '推诿投诉的承办单位', resource: '投诉办理与公开答复',
        sticking: '群众口碑已' + ledgerBand(L.rep) + '，投诉积压未清',
        whyNow: '群众满意度测评本月抽样',
        consequence: '测评垫底，年终考核排在末位' },
      { k: 'team', bad: L.team <= 42, object: '班子凝聚修复', actor: '班子成员',
        opponent: '会上表态会后打折的成员', resource: '班子议程与分工调整',
        sticking: '班子凝聚已' + ledgerBand(L.team) + '，决定执行常打折',
        whyNow: '下月重要议题要上会，票数没把握',
        consequence: '议题过不了会，全年安排被卡住' }
    ].filter(function (x) { return x.bad; })[0];
    if (indicator && month - (sd.lastTriggerMonth['indicator-' + indicator.k] == null ? -99 : sd.lastTriggerMonth['indicator-' + indicator.k]) >= 4) {
      out.push({ trigger: 'indicator', priority: 86, identity: identity,
        object: indicator.object, actor: indicator.actor, opponent: indicator.opponent,
        resource: indicator.resource, resourceFromState: true,
        sticking: indicator.sticking, whyNow: indicator.whyNow,
        consequence: indicator.consequence,
        title: indicator.object + '：' + indicator.whyNow,
        body: indicator.sticking + '。' + indicator.actor + '等着说法，' +
          indicator.whyNow + '。' + indicator.consequence + '。',
        deadlineMonth: month + 1, deadlineText: '本月内', major: false,
        consequenceChain: true, stateRef: { indicator: indicator.k },
        options: stateOptions(
          '逐项整改并公开清单，责任人当面交账',
          '通报责任单位，限期整改并约谈负责人',
          '先办最集中的问题，其余分期整改',
          '先准备汇报材料，整改下月再启动') });
    }
    /* 4) 积压老账：自己拖下的事项回来出题，带原标题引用。 */
    openMatters(core).filter(function (m) {
      return m.seatProfileId === profile.id && !m.channel &&
        (!m.place || m.place === pp.place) &&
        !(m.context && m.context.object &&
          /^[一-龥]{2,3}(县|市|省|镇|街道)/.test(m.context.object) &&
          m.context.object.indexOf(pp.place) !== 0) &&
        ((m.deferrals || 0) >= 2 || m.deadlineMonth < month) &&
        m.createdMonth < month;
    }).sort(function (a, b) { return (b.deferrals || 0) - (a.deferrals || 0); })
      .slice(0, 1).forEach(function (m) {
        out.push({ trigger: 'backlog', priority: 84, identity: identity,
          object: (m.context && m.context.object) || m.title,
          actor: (m.actors && m.actors[0] && m.actors[0].name) || '等答复的群众',
          opponent: (m.context && m.context.opponent) || '承办单位',
          resource: (m.context && m.context.resource) || '承办力量与资金',
          resourceFromState: true,
          sticking: '《' + m.title + '》已积压' + Math.max(1, month - m.createdMonth) +
            '个月，承办单位与群众都在等说法',
          whyNow: '积压清单本月被上级点名，再拖要通报',
          consequence: '积压变信访，原事项责任一起算',
          title: '积压老账：' + shortMatterTitle(m.title, 16),
          body: '「' + shortMatterTitle(m.title, 16) + '」已积压' + Math.max(1, month - m.createdMonth) +
            '个月，' + ((m.actors && m.actors[0] && m.actors[0].name) || '群众') +
            '还在等答复。积压清单本月被上级点名，再拖要通报，积压变信访。',
          deadlineMonth: month, deadlineText: '本月内', major: false,
          consequenceChain: true, stateRef: { matterId: m.id },
          options: stateOptions(
            ['核清拖延责任，责任人当面交账并限期办结',
             '给积压事项补承办力量与资金，排期公开',
             '换承办负责人接手积压事项，交接清单当面签',
             '逐项验收已办部分，剩余部分限期关闭'][(m.deferrals || 0) % 4],
            '追究承办拖延责任，限期办结并通报',
            '先办无争议部分，争议部分调解分期',
            '继续排队，等承办力量空出来') });
      });
    /* 5) 季节日历：到点触发，层级不合不生成。 */
    var monthOfYear = ((month - 1) % 12) + 1;
    var calendarLines = { flood: ['mem','water','agri','housing','transport'],
      safety: ['mem','pub','housing','transport','dev'],
      school: ['edu','mca','hrss'] };
    STATE_CALENDAR.filter(function (cal) {
      if (!leadership && !dual && !gaopei && calendarLines[cal.key] &&
          calendarLines[cal.key].indexOf(profile.line) < 0) return false;
      return cal.months.indexOf(monthOfYear) >= 0 &&
        cal.bands.indexOf(kind) >= 0 &&
        month - (sd.lastTriggerMonth['calendar-' + cal.key] == null ? -99 : sd.lastTriggerMonth['calendar-' + cal.key]) >= 10;
    }).forEach(function (cal) {
      /* 条线/座位分化（样本毛病3：gov 与 health 年终考核逐字
       * 撞件）：考核对象取本条线领域与评价指标，主官取座位
       * 决策对象，标题正文选项都带本线具体名词。 */
      var calLine = MC.LINE_PROFILES[profile.line];
      var calDomain = calLine && calLine.domains &&
        calLine.domains[Math.floor(hash(profile.line + '|' + cal.key) *
          calLine.domains.length)];
      var calRole = MC.playerTeamRole(profile);
      var calFocus = leadership
        ? (calRole === 'chairman' ? '全国规则与问责尺度'
          : calRole === 'premier' ? '全国盘子与排序切分'
          : /secretary|chairman/.test(calRole || '') ? '班子与干部考核结果运用'
          : '项目盘子与财政排序')
        : calDomain ? calDomain.object + '与' + calDomain.evaluation
        : cal.object;
      /* 标题不缀条线口径，选项只带短领域名；本线具体名词在正文。 */
      var calOptTag = !leadership && calDomain ?
        '（' + calDomain.object.split(/[与和]/)[0] + '）' : '';
      out.push({ trigger: 'calendar-' + cal.key, priority: 82,
        identity: identity,
        object: pp.place + cal.object + Math.ceil(month / 12) + '年:' + calFocus,
        actor: cal.actor,
        opponent: cal.opponent, resource: cal.resource, resourceFromState: true,
        sticking: cal.sticking + '，卡点在' + calFocus, whyNow: cal.whyNow,
        consequence: cal.consequence,
        title: pp.place + cal.object,
        body: pp.place + cal.object + '，' + cal.sticking + '。这次核的是' +
          calFocus + '，' + cal.actor + '等着安排，' + cal.whyNow + '。' +
          cal.consequence + '。',
        deadlineMonth: month, deadlineText: '本月内', major: false,
        consequenceChain: false, stateRef: { calendar: cal.key },
        options: stateOptions(
          cal.robust + calOptTag,
          cal.aggressive + calOptTag,
          cal.harmonious + calOptTag,
          cal.delay + calOptTag) });
    });
    /* 6) 冲突语法组合：语义槽取自条线领域/属地种子（手写组件），
     * 旧账取真实历史（上件已办事项/属地历史包袱），为什么现在取
     * 属地画像压力；组合后过一致性校验，不过拒绝重抽。 */
    var lineProfile = MC.LINE_PROFILES[profile.line];
    var lastResolved = (core.matters || []).filter(function (m) {
      return m.choice && m.seatProfileId === profile.id &&
        (!m.place || m.place === pp.place);
    }).slice(-1)[0];
    var oldAccount = lastResolved ? '上件「' +
        shortMatterTitle(lastResolved.title, 16) + '」还没闭环'
      : pp.baggage + '是' + pp.place + '的历史包袱';
    /* 属地压力句只在与事项相关时出现：班子磨合只对班子/主官
     * 座位说，短板只在本条线领域正撞短板关键词时说；其余换
     * 考核窗口/群众反映/督查临近等与事项本身相关的压力。 */
    var weaknessKeys = ['民生', '社保', '养老', '就业', '医疗', '教育', '学位',
      '征迁', '集体资产', '基础设施', '交通', '人才', '财政', '产业', '国企',
      '秩序', '用地', '房价', '医疗教育'];
    var weaknessHit = weaknessKeys.filter(function (k) {
      return pp.weakness.indexOf(k) >= 0;
    });
    var domainText = lineProfile && lineProfile.domains ?
      lineProfile.domains.map(function (d) {
        return d.object + d.evaluation + d.sticking;
      }).join('') : '';
    var weaknessRelated = weaknessHit.some(function (k) {
      return domainText.indexOf(k) >= 0 ||
        (k === '社保' && /养老|待遇|参保/.test(domainText)) ||
        (k === '人才' && /培训|就业|职称/.test(domainText)) ||
        (k === '民生' && /救助|养老|就业|待遇/.test(domainText));
    });
    var weaknessVariants = [
      pp.weakness + '是' + pp.place + '的短板，这件事正撞在欠账上',
      pp.place + '短板在' + pp.weakness + '，群众反映最集中',
      pp.weakness + '是' + pp.place + '的老大难，这次躲不开',
      pp.place + '在' + pp.weakness + '上欠账多，先从这件补起'];
    var genericPressure = ['考核窗口临近，指标完成情况要逐项对表',
      '群众反映这阵子集中，再拖要升级信访',
      '上级督查下月进驻，记录与现场要对得上'][month % 3];
    var pressure = pp.debtStress >= 70 ? '财政盘子紧，追加承诺要先算还款来源'
      : pp.backlogLevel >= 70 ? '积压清单被上级点名，新事项不能再往后排'
      : pp.industryHeat >= 75 ? pp.industry + '正赶工期，停工停产影响会被放大'
      : pp.cohesion <= 50 && leadership ? '班子磨合未顺，会上表态和会后执行常打折'
      : month % 3 === 0 && weaknessRelated
        ? weaknessVariants[Math.floor(hash(pp.place + '|' + month) * 4)]
        : genericPressure;
    if (lineProfile && lineProfile.domains && !leadership) {
      /* 组件库加厚（残留3）：12 领域全进候选（不再只取前6，候选
       * 枯竭是状态占比上不去的主因之一），每领域 6 种冲突形态
       * 变体（诉求/核查/督办/力量/口径/旧账）按生涯账选最少用者，
       * 资源槽在领域资源与条线工具箱具体名词间轮换，旧账槽在
       * 历史包袱/上件后续/积压清单/考核扣分间轮换。形态是整句
       * 锚点，不是片段拼接；五要素与一致性校验不变。 */
      var grammarForms = ['appeal', 'audit', 'supervision', 'capacity',
        'standard', 'oldaccount'];
      var toolboxNouns = ((lineProfile.toolbox || {}).quotas || [])
        .concat((lineProfile.toolbox || {}).money || [],
          (lineProfile.toolbox || {}).permits || [],
          (lineProfile.toolbox || {}).resources || []);
      function objectPenalty(obj) {
        var used = (core.careerUsed && core.careerUsed.topic) || {};
        var prefix = profile.line + '|' + obj, total = 0;
        Object.keys(used).forEach(function (k) {
          if (k.indexOf(prefix) === 0) total += careerPenalty(core, 'topic', k);
        });
        return total;
      }
      var domains = lineProfile.domains.slice().sort(function (a, b) {
        return objectPenalty(a.object) - objectPenalty(b.object);
      });
      domains.forEach(function (d, i) {
        var relatedOld = lastResolved && lastResolved.context &&
          lastResolved.context.object &&
          (d.object.indexOf(lastResolved.context.object.slice(0, 4)) >= 0 ||
           lastResolved.context.object.indexOf(d.object.slice(0, 4)) >= 0);
        var pressureKey0 = pp.debtStress >= 70 ? 'fiscal' : pp.backlogLevel >= 70 ? 'backlog' : pp.industryHeat >= 75 ? 'heat' : pp.cohesion <= 50 ? 'cohesion' : 'weakness';
        var form = grammarForms.slice().sort(function (a, b) {
          return careerPenalty(core, 'topic', profile.line + '|' + d.object +
              ':' + a + ':state-grammar-' + a + '-' + pressureKey0) -
            careerPenalty(core, 'topic', profile.line + '|' + d.object +
              ':' + b + ':state-grammar-' + b + '-' + pressureKey0);
        })[0];
        var nounIdx = toolboxNouns.length
          ? Math.floor(hash(profile.line + '|' + d.object + '|' + form) *
              toolboxNouns.length) : -1;
        var resource = form === 'capacity' && nounIdx >= 0
          ? toolboxNouns[nounIdx] : d.resource;
        /* 历史包袱句只在旧账形态、或包袱关键词正撞本领域时出现，
         * 不拿属地画像硬塞进无关事项。 */
        var baggageRelated = form === 'oldaccount' ||
          pp.baggage.split(/[与和、]/).some(function (part) {
            return part.length >= 3 &&
              (d.object + d.evaluation).indexOf(part.slice(0, 3)) >= 0;
          });
        var oldVariants = relatedOld ? [oldAccount]
          : [baggageRelated ? pp.baggage + '是' + pp.place + '的历史包袱'
               : '承办单位上次承诺的时限已经过了',
             '积压清单上同类事项已经挂了两件',
             '上轮考核' + d.evaluation + '被点名',
             '上轮督查点名的问题还没整改关闭'];
        var domainOld = oldVariants[Math.floor(
          hash(profile.line + '|' + d.object + '|' + form + '|old') *
          oldVariants.length)];
        var pressureKey = pp.debtStress >= 70 ? 'fiscal' : pp.backlogLevel >= 70 ? 'backlog' : pp.industryHeat >= 75 ? 'heat' : pp.cohesion <= 50 ? 'cohesion' : 'weakness';
        var title, body;
        /* 锚点句式扩充（残留清理）：6形态各1句锚点跨36线复演
         * （最高频标题后缀88/545）。每形态扩3套整句锚点，按
         * 条线×领域×季度轮换，五要素与校验不变，不是片段拼接。 */
        var av = Math.floor(hash(profile.line + '|' + d.object + '|' + form +
          '|' + Math.floor(month / 3)) * 3);
        var anchors = {
          audit: [
            [d.actor + '核对报送与现场', '核查发现' + d.object + '报送情况与现场对不上，卡在' + d.sticking + '上，' + d.opponent + '还在报完成。' + d.actor + '等着真实结果，' + domainOld + '。本月核不清，报送数就按假的定档。'],
            [d.evaluation + '台账与现场打折', d.object + '的台账报得漂亮，现场核查打了折：' + d.sticking + '没解决，' + d.opponent + '的完成数对不上。' + d.actor + '已经等了两轮，' + domainOld + '。本月不定性，造假口径就成惯例。'],
            [d.evaluation + '数据与感受两张皮', d.object + '报送数据与' + d.actor + '的感受是两张皮，卡点在' + d.sticking + '。' + d.opponent + '坚持按报送数考核，' + domainOld + '。本月要定清：' + d.evaluation + '按现场算，还是按报送数算。']],
          supervision: [
            [d.actor + '的督办单转来', '上级督办把' + d.object + '转到你这里：' + d.sticking + '，' + d.opponent + '推诿了两轮。' + d.actor + '的诉求压在督办单上，' + pressure + '。督办单本月不销账，上级就要通报。'],
            [d.actor + '的督办单压了两轮', d.object + '的督办单已经压了两轮，' + d.opponent + '每次都报正在推进。' + d.sticking + '没人拍板，' + d.actor + '等结果，' + pressure + '。本月再不销账，督查组直接点名。'],
            [d.evaluation + '巡视回头看点名', '巡视回头看点名' + d.object + '：整改报了关闭，' + d.sticking + '还在。' + d.opponent + '要求按关闭口径过关，' + d.actor + '不认，' + pressure + '。假关闭本月要当场核，核实了责任落到人。']],
          capacity: [
            [resource + '只够先办一批', d.object + '要动' + resource + '，盘子只够先办一批，' + d.actor + '和' + d.opponent + '都来争先后。卡点是' + d.sticking + '，' + domainOld + '。排序本月不定，先办的一批也开不了工。'],
            [resource + '盘子见底排序', resource + '盘子见底，' + d.object + '只能先保一批。' + d.actor + '等着排，' + d.opponent + '托人插队，卡点是' + d.sticking + '。' + domainOld + '，本月排序不定，后面全停。'],
            [d.actor + '争先办顺序', d.object + '先办谁后办谁吵翻了：' + resource + '不够分，' + d.actor + '与' + d.opponent + '各说各的理，核心是' + d.sticking + '。' + domainOld + '。排序依据本月公开，排在后面的也有个说法。']],
          standard: [
            [d.evaluation + '口径定不下来', d.object + '两套口径打架：' + d.opponent + '按旧口径办，' + d.actor + '按新口径要结果，卡在' + d.sticking + '上。' + pressure + '。口径本月不定，下面就各办各的。'],
            [d.evaluation + '新老口径各办各的', d.object + '新老口径并行了三个月：' + d.opponent + '守旧口径，' + d.actor + '按新口径找上门，卡在' + d.sticking + '。' + pressure + '，本月不统一，基层没法执行。'],
            [d.evaluation + '两种算法', d.object + '同一件事两种算法，' + d.evaluation + '差出一截。' + d.opponent + '的算法占便宜，' + d.actor + '要求按实算，卡点是' + d.sticking + '。' + pressure + '。算法本月不定，考核结果没人服气。']],
          oldaccount: [
            [d.actor + '翻旧账添新账', d.object + '的旧账还没清：' + domainOld + '，现在' + d.actor + '又找上门，' + d.opponent + '拿旧账当挡箭牌。卡点仍是' + d.sticking + '。旧账本月不清，新账就没法算。'],
            [d.actor + '认账的前任尾巴', d.object + '是前任留下的尾巴：' + domainOld + '。' + d.actor + '认账不认人，' + d.opponent + '说历史问题不该算现在头上，卡点是' + d.sticking + '。本月不定认账口径，尾巴越拖越大。'],
            [d.evaluation + '积案翻出来重算', d.object + '的积案被翻出来重算，' + domainOld + '。' + d.actor + '要求新账旧账一起清，' + d.opponent + '只认新账，卡在' + d.sticking + '上。清账范围本月定清，定多少算多少。']],
          appeal: [
            [d.actor + '等答复', d.actor + '找上门：' + d.object + '卡在' + d.sticking + '上，' + d.opponent + '不认账。' + domainOld + '。本月要给' + d.actor + '一个说法，拖下去人只会越聚越多。'],
            [d.actor + '联名反映', d.actor + '联名反映' + d.object + '：' + d.sticking + '拖了几个月，' + d.opponent + '一直说在研究。' + domainOld + '，再拖下去要升级信访。本月必须给答复，' + d.evaluation + '也压在这里。'],
            [d.actor + '排队等结果', d.object + '的窗口排队排到门外，' + d.actor + '等了半天没结果，卡在' + d.sticking + '。' + d.opponent + '说人手不够，' + domainOld + '。窗口本月不疏通，排队的人就要去上级反映。']]
        };
        var anchor = (anchors[form] || anchors.appeal)[av];
        title = d.object + '：' + anchor[0];
        body = anchor[1];
        out.push({ trigger: 'grammar', priority: 78 - i, identity: 'line',
          object: d.object + ':' + form, actor: d.actor, opponent: d.opponent,
          resource: resource, resourceFromState: true, sticking: d.sticking,
          whyNow: pressure, consequence: '拖下去，' + d.evaluation + '的账越积越难算，' +
            d.redline + '的红线也不能碰',
          formVariant: form + '-' + pressureKey,
          title: title, body: body,
          deadlineMonth: month + 1, deadlineText: '本月内', major: i === 0,
          consequenceChain: !!relatedOld || form === 'oldaccount',
          stateRef: relatedOld ? { matterId: lastResolved.id } : { baggage: pp.baggage },
          options: stateOptions.apply(null, (function () {
            var formTails = {
              appeal: ['，当面答复' + d.actor, '，' + d.opponent + '限期整改',
                '，先办' + d.actor + '最急诉求', '，答复时限写明再拖'],
              audit: ['，核查结果与' + d.evaluation + '一并公示',
                '，报送造假的通报追责', '，先核无争议数据，争议项复核',
                '，等现场核查齐全再定'],
              supervision: ['，督办销账节点公开', '，推诿的通报约谈',
                '，先销无争议督办项', '，督办延期书面说明'],
              capacity: ['，' + resource + '排序公示不留暗箱',
                '，插队争' + resource + '的取消资格',
                '，先保最急一批，其余排期', '，等' + resource + '盘子明朗'],
              standard: ['，新口径清单同步下发', '，按旧口径办的纠正通报',
                '，新老口径设过渡期', '，口径下月再统一'],
              oldaccount: ['，旧账清单逐项销账公开', '，拿旧账当挡箭牌的追责',
                '，先清无争议旧账', '，旧账下季再算'] };
            var ft = formTails[form] || formTails.appeal;
            return [d.robust + ft[0], d.aggressive + ft[1],
              d.harmonious + ft[2], d.delay + ft[3]];
          })()) });
      });
    } else if (leadership && kind !== 'central') {
      var seeds = (MC.placeMatterSeeds || {})[pp.archetype] || [];
      /* 8 种子全进候选（原只取4，同题反复）；决策形态按生涯账
       * 轮换（诉求/排序/追责/验收），标题正文选项跟着变。 */
      var leadForms = [
        { key: 'appeal', suffix: '', tail: '',
          robustTail: '', aggressiveTail: '', harmoniousTail: '', delayTail: '' },
        { key: 'order', suffix: '：排序与盘子', tail: '这轮要定的是排序与盘子，先办哪一批。',
          robustTail: '，排序依据公开', aggressiveTail: '，插队的取消资格',
          harmoniousTail: '，先办最急一批', delayTail: '，排序等盘子明朗' },
        { key: 'account', suffix: '：追责与交账', tail: '这轮要定的是责任，上轮处置结果要当面交账。',
          robustTail: '，责任清单与时限公示', aggressiveTail: '，追究失职责任',
          harmoniousTail: '，先交无争议部分', delayTail: '，交账下季再说' },
        { key: 'accept', suffix: '：验收与关闭', tail: '这轮要定的是验收标准，整改关闭要现场核。',
          robustTail: '，验收结果公开', aggressiveTail: '，假整改通报问责',
          harmoniousTail: '，先验收无争议项', delayTail: '，验收下轮再核' }];
      seeds.slice().sort(function (a, b) {
        return careerPenalty(core, 'topic', 'state|' + a.object) -
          careerPenalty(core, 'topic', 'state|' + b.object);
      }).forEach(function (s, i) {
        var leadPressure = pp.debtStress >= 70 ? 'fiscal' : pp.backlogLevel >= 70 ? 'backlog' : pp.industryHeat >= 75 ? 'heat' : pp.cohesion <= 50 ? 'cohesion' : 'weakness';
        var lf = leadForms.slice().sort(function (a, b) {
          function fk(f) {
            return (profile.line || '') + '|' + s.object +
              (f.key === 'appeal' ? '' : ':' + f.key) +
              ':state-grammar-' + leadPressure + '-' + f.key;
          }
          return careerPenalty(core, 'topic', fk(a)) -
            careerPenalty(core, 'topic', fk(b));
        })[0];
        out.push({ trigger: 'grammar', priority: 77 - i, identity: 'team',
          formVariant: leadPressure + '-' + lf.key,
          object: s.object + (lf.key === 'appeal' ? '' : ':' + lf.key),
          actor: s.actor, opponent: s.opponent,
          resource: s.resource, resourceFromState: true, sticking: s.sticking,
          whyNow: pressure, consequence: '拖下去，群众反映与上级考核一起到',
          title: pp.place + s.object + lf.suffix,
          body: s.actor + '反映：' + pp.place + s.object + '，' + s.sticking +
            '。' + oldAccount + '，' + pressure + '。' + lf.tail + '期限本月内。',
          deadlineMonth: month + 1, deadlineText: '本月内', major: i === 0,
          consequenceChain: !!lastResolved,
          stateRef: lastResolved ? { matterId: lastResolved.id } : { baggage: pp.baggage },
          options: stateOptions(s.robust + lf.robustTail,
            s.aggressive + lf.aggressiveTail, s.harmonious + lf.harmoniousTail,
            s.delay + lf.delayTail) });
      });
    }
    /* 7) 中央状态派生（残留2）：决策对象白名单内出题，座位分化
     * ——主席定方向/人事/底线，总理定排序/盘子，常委委员按分工
     * 定规则，副总理按四分工（发改财政金融/工信科技/农业水利/
     * 教科文卫，无常务）出全国规则与排序事项。地方形态候选在
     * validateStateCandidate 直接拒绝。 */
    if (kind === 'central') {
      var provinces = MC.variantPlacesFor(core, profile);
      var prov = provinces[month % provinces.length];
      var cRole = MC.playerTeamRole(profile);
      function C(object, actor, opponent, resource, sticking, whyNow,
          consequence, robust, aggressive, harmonious, delay) {
        return { object: object, actor: actor, opponent: opponent,
          resource: resource, sticking: sticking, whyNow: whyNow,
          consequence: consequence, robust: robust, aggressive: aggressive,
          harmonious: harmonious, delay: delay };
      }
      var ranking = C('省份考核排序与整改', prov + '省委书记',
        '要求照顾排序的省份', '全国考核指标与排序规则',
        prov + '两项指标垫底，整改清单报了两次没闭环',
        '全国排序本月公布，临江位置也被各省盯着',
        '排序带病公布，各省对规则公平的质疑一起爆发',
        '按指标实绩公布排序，垫底省份整改清单同步公开',
        '通报数据不实省份，排序一律按核验结果',
        '先公布无争议指标，争议项复核后补公布', '排序推迟公布，等各省自查');
      var auth = C('改革试点扩围与授权边界', '申请扩围的省份与部委',
        '要求先斩后奏的试点单位', '改革授权与试点指标',
        '试点成效没核验，扩围申请已经报上来',
        '试点中期评估本月到期，扩围要不要批必须定',
        '未核验先扩围，失败成本全国分摊',
        '先核验试点实绩，达标才扩围，授权边界写清',
        '叫停先斩后奏试点，收回授权',
        '先扩无争议领域，争议领域继续试点', '扩围暂缓，等评估报告齐全');
      var supervise = C('部委督查回报打折', '被督查的省份',
        '报完成不报问题的部委', '中央督查与问责力量',
        '督查回报与群众反映对不上，整改关闭造假',
        '督查组本月回头看，假关闭要当场核',
        '假整改过关，中央权威与群众信任一起受损',
        '回头看逐项核现场，假关闭重新挂牌',
        '通报假整改部委与省份，约谈负责人',
        '先整改无争议项，争议项限期说明', '按回报先关闭，等下轮督查');
      /* 座位分化（样本毛病2）：同一母题进主席/总理收件箱不得逐字
       * 相同——主席定规则/问责尺度/人事后果，总理定排序/整改
       * 盘子/资源切分，标题正文选项全套改写。 */
      var rankingChair = C('省份考核排序与整改', prov + '省委书记',
        '要求照顾排序的省份', '全国考核规则与问责尺度',
        prov + '两项指标垫底，整改清单报了两次没闭环，考核规则本身被质疑不公',
        '全国排序本月公布，主席要定的是规则公不公平、垫底省份问责到哪一层',
        '规则带病公布，各省对中央考核权威的质疑一起爆发',
        '先审考核规则与指标口径，排序按核验实绩公布，垫底省份书记会上说明',
        '通报数据不实省份，省委书记问责尺度全国统一',
        '先公布无争议指标，争议规则复核后补公布',
        '排序暂缓公布，先把考核规则争议审清');
      var rankingPremier = C('省份考核排序与整改', prov + '省委书记',
        '要求照顾排序的省份', '整改资源盘子与排序切分',
        prov + '两项指标垫底，整改要钱要项目，盘子只够先保一批省份',
        '全国排序本月公布，总理要定的是整改资源先给谁、排序怎么切分',
        '盘子切分不公，垫底省份整改没钱、靠前省份不服',
        '排序按实绩公布，整改资金挂钩整改清单分批拨付',
        '垫底省份项目盘子先压减，整改达标再恢复',
        '先公布排序，整改盘子按困难程度切分公示',
        '排序推迟公布，等整改盘子测算齐全');
      var authChair = C('改革试点扩围与授权边界', '申请扩围的省份与部委',
        '要求先斩后奏的试点单位', '改革授权决定与突破规则边界',
        '试点成效没核验，扩围申请已经报上来，突破的是哪条规则没说清',
        '试点中期评估本月到期，主席要定授权边界与政治责任',
        '未核验先扩围，失败成本全国分摊，授权权威受损',
        '先核验试点实绩，授权事项与期限写进决定，达标才扩围',
        '叫停先斩后奏试点，收回授权并问责',
        '先扩无争议领域，争议领域继续试点观察',
        '扩围暂缓，等评估报告与授权清单齐全');
      var authPremier = C('改革试点扩围与授权边界', '申请扩围的省份与部委',
        '要求先斩后奏的试点单位', '试点扩围的资金与指标盘子',
        '试点成效没核验，扩围申请已经报上来，配套资金与指标没着落',
        '试点中期评估本月到期，总理要定扩围盘子先给哪个领域',
        '盘子没算清先扩围，省份抢指标、资金年底追加',
        '先核验实绩，扩围资金与指标按成熟度排序切分',
        '叫停先斩后奏试点，配套资金一并收回',
        '先扩无争议领域，争议领域盘子暂留',
        '扩围暂缓，等评估与盘子测算齐全');
      var superviseChair = C('部委督查回报打折', '被督查的省份',
        '报完成不报问题的部委', '中央督查权威与问责尺度',
        '督查回报与群众反映对不上，整改关闭造假，部委与省份互相遮掩',
        '督查组本月回头看，主席要定假整改问责到哪一层',
        '假整改过关，中央权威与群众信任一起受损',
        '回头看逐项核现场，假关闭重新挂牌，问责尺度全国统一',
        '通报假整改部委与省份，主要负责人约谈问责',
        '先整改无争议项，争议项限期说明再定责',
        '按回报先关闭，等下轮督查再核');
      var supervisePremier = C('部委督查回报打折', '被督查的省份',
        '报完成不报问题的部委', '整改资金与督查排期',
        '督查回报与群众反映对不上，整改关闭造假，整改资金却已拨付',
        '督查组本月回头看，总理要定整改资金追不追、排期怎么排',
        '假整改过关，整改钱打水漂、省份继续报假账',
        '回头看逐项核现场，假关闭追回资金并重新排期',
        '通报假整改部委与省份，整改资金整体压减',
        '先整改无争议项，争议项资金暂缓拨付',
        '按回报先关闭，资金下轮督查再核');
      var centralSets = {
        chairman: [rankingChair, authChair,
          C('省部级人事布局复核', '中央组织部部长', '托人打招呼的候选人',
            '省部级岗位与梯队名单', '两个省委书记人选考察结论互相打架，一人亲属经商未核清',
            '布局方案下月上常委会，名单本月要定稿',
            '带病提拔，巡视与舆情一起追责',
            '亲属经商核清再定人选，梯队结构一并审定',
            '主席直接定盘，考察争议不影响任命',
            '先定无争议人选，争议人选派主持工作', '整批布局暂缓，等核查结论'),
          superviseChair],
        premier: [rankingPremier,
          C('中央预算盘子与转移支付公式', '财政困难省份省委书记',
            '多报冒报的部委', '中央预算盘子与转移支付公式',
            '申报盘子超可用财力两成，公式一动全国省份重算',
            '预算编制本月定盘，错过要等明年追加',
            '盘子带病上报，全年执行处处追加',
            '公式公开测算，困难省份保基本运转，低效项目先砍',
            '多报冒报部委预算整体压减并通报',
            '保刚性与民生，非急需项目分期', '沿用去年基数，公式明年再改'),
          supervisePremier, authPremier],
        npcChair: [
          C('立法计划与改革授权衔接', '申请突破规则的省份', '要求先改法再试点的部委',
            '全国立法计划与授权决定', '试点要突破的正是待修的法，顺序不定省份不敢干',
            '立法计划本月审定，授权决定要同步出',
            '顺序乱了，试点合法性被全国质疑',
            '授权决定写明事项期限，同步启动修法',
            '改革先行，法律随后追认',
            '试点缩小到法无禁止领域', '试点等修法完成再启动'),
          ranking, supervise],
        superv: [supervise,
          C('巡视问责尺度全国统一', '被问责的部长与省委书记', '要求从轻处理的托请人',
            '巡视问责名单与尺度', '同类问题两个省处理尺度差一档，省份互相攀比',
            '问责名单本月公布，尺度不定公布就被质疑',
            '尺度不一，巡视权威与干部信任一起受损',
            '按责任链统一尺度，名单与依据一并公布',
            '扩大问责面，班子成员一并处理',
            '先处理直接责任，领导责任复核后定', '等整改报告出来再定尺度'),
          ranking],
        office: [supervise,
          C('中央文件口径冲突清理', '执行两套口径的省份', '各发各文件的部委',
            '中央文件清理与口径裁定', '三个部委文件对同一事项口径冲突，省份执行两套标准',
            '冲突清单本月要裁定，下月督查按新口径查',
            '口径不一，下面执行各说各话',
            '冲突规则逐项裁定，全国统一口径并公开清单',
            '下位文件一律废止，只认中央口径',
            '先统一刚性规则，弹性部分留省份细化', '口径维持现状，等修法再统一'),
          ranking],
        vp1: [
          C('债务置换额度全国切分', '兑付吃紧的省份', '要求全额满足的省份',
            '债务置换额度与整改挂钩规则', '各省置换需求报了两倍，额度给了不等于风险没了',
            '置换窗口本月关闭，切分公式必须定',
            '额度切分不公，省份整改动力一起没了',
            '额度挂钩整改与压项目，公式切分公开',
            '额度全额满足，先过兑付关',
            '先给一半，整改达标再给一半', '等审计底数出来再切分'),
          C('转移支付公式与保运转底线', '财政困难省份', '要求照顾的经济大省',
            '转移支付公式', '公式微调牵动全国省份，困难省工资发放告急',
            '公式本月定稿，省份预算编制等着数',
            '公式带病下发，困难省运转先出问题',
            '公式微调设过渡期，困难省保基本运转',
            '公式推倒重来，按困难程度重分',
            '增量按新公式，存量不动', '公式今年不动，明年再改'),
          ranking],
        vp2: [
          C('产业链全国布局与省份争抢', '争同一产业链的两个省委书记',
            '要求指定落地的企业', '产业链布局与能耗指标',
            '两个省份争同一个产业链项目，重复建设风险已经出现',
            '布局本月不定，企业与省份都要抢先开工',
            '重复布局，产能过剩全国买单',
            '按产业基础与配套定布局，落选省份给替代项目',
            '直接指定布局，不解释',
            '产业链拆分两省协作', '等企业自己选址'),
          C('能源保供全国调度规则', '迎峰度夏缺电的工业省份', '要求保工业用电的省份',
            '跨省电力调度与保供指标', '用电缺口与粮食收购撞期，调度顺序各省不服',
            '迎峰度夏本月进入高峰，调度规则必须定',
            '调度不公，停电与舆情一起爆发',
            '保民生与重点企业，调度顺序公开',
            '工业全面让电，先保居民',
            '错峰生产，跨省互济补缺口', '等天气转凉缺口自消'),
          auth],
        vp3: [
          C('粮食收购与补贴全国排序', '种粮大省省委书记', '要求提价的产粮省份',
            '粮食收购价与补贴盘子', '收购价与补贴盘子只够保一项，种粮收益保不住',
            '秋粮收购在即，价补政策本月必须定',
            '种粮收益下滑，明年种植面积先掉',
            '补贴向种粮大户倾斜，收购价小步调整',
            '收购价大幅上提，补贴全保',
            '价补各动一半', '等秋粮形势明朗再定'),
          C('流域生态补偿标准', '上游省份', '不愿出资的下游省份',
            '横向生态补偿标准', '上游保护成本与下游受益测算对不上，补偿标准吵了两轮',
            '补偿标准本月定稿，流域治理资金等着拨',
            '标准不定，上游保护动力先没了',
            '按水质与受益测算补偿，标准公开',
            '中央财政全额兜底',
            '先在一个流域推开，核验后再扩', '等立法明确再定'),
          ranking],
        vp4: [
          C('医保养老全国统筹调剂比例', '基金穿底的省份', '结余不愿调剂的省份',
            '全国统筹调剂比例', '结余省份与亏空省份吵翻，调剂比例两边都不服',
            '统筹方案本月定稿，省份基金预算等着数',
            '比例带病下发，亏空省待遇发放先出问题',
            '调剂比例分步到位，结余省过渡补偿',
            '结余全部上收全国统筹',
            '先调剂增量，存量逐步统筹', '统筹推迟，等基金形势好转'),
          C('学位床位全国布局规则', '学位床位紧缺的省份', '争新校区新医院的省份',
            '学位床位指标与布局规则', '大城市挤爆、困难地区闲置，布局规则不定省份各抢各的',
            '布局规则本月审定，指标切分等着规则',
            '规则不定，资源继续向大城市堆',
            '按人口与缺口定布局规则，指标切分公开',
            '指标全压大城市，先保规模',
            '先保困难地区底线，增量再排序', '等人口数据核准再定'),
          ranking]
      };
      var centralStates = centralSets[cRole] ||
        (['org', 'prop', 'united', 'polaff', 'npcVice', 'linjiang',
          'govSecGen', 'police', 'supervVice', 'court', 'proc']
          .indexOf(cRole) >= 0 ? [supervise, ranking, auth]
          : [ranking, auth, supervise]);
      centralStates.forEach(function (s, i) {
        var seatLens = cRole === 'chairman' ? '定规则与问责尺度'
          : cRole === 'premier' ? '定排序与资源盘子' : '';
        out.push({ trigger: 'central-state', priority: 84 - i * 3,
          identity: 'team',
          object: s.object + (seatLens ? ':' + seatLens : ''), actor: s.actor,
          opponent: s.opponent, resource: s.resource, resourceFromState: true,
          sticking: s.sticking, whyNow: s.whyNow, consequence: s.consequence,
          title: s.object === '省份考核排序与整改'
            ? prov + (cRole === 'chairman' ? '考核规则与问责尺度'
              : cRole === 'premier' ? '考核排序与整改盘子' : '考核排序与整改')
            : s.object + (seatLens && (s === authChair || s === authPremier ||
                s === superviseChair || s === supervisePremier)
              ? '：' + seatLens : ''),
          body: s.sticking + '。' + s.actor + '等着定调，' +
            s.whyNow + '。' + s.consequence + '。',
          deadlineMonth: month, deadlineText: '本月内', major: i === 0,
          consequenceChain: true, stateRef: { province: prov },
          options: stateOptions(s.robust, s.aggressive, s.harmonious, s.delay) });
      });
    }
    /* 8) NPC 主动行动：成员/干部按诉求与关系账主动搞事，
     * 不是等玩家点名。行动改变关系与项目状态。 */
    var npc = stateNpcCandidate(core, profile, pp, identity);
    if (npc) out.push(npc);
    out.forEach(function (c) { applyStateSeatLens(c, profile); });
    return out;
  }
  function stateNpcCandidate(core, profile, pp, identity) {
    var sd = stateDriven(core), month = Math.max(1, core.month || 1);
    var kind = teamKind(profile);
    var actors = [];
    if (core.team && MC.isLeadershipProfile(profile)) {
      core.team.members.filter(function (m) { return !m.isPlayer; })
        .forEach(function (m) {
          actors.push({ type: 'member', role: m.role, label: memberLabel(m),
            trait: m.trait, relation: m.relation, portfolio: m.portfolio,
            pressure: Math.abs(m.relation) + (m.relation < 0 ? 18 : 0) +
              (m.trait === '争资金' || m.trait === '抢政绩' ? 10 : 0) });
        });
    }
    if (kind === 'town' || kind === 'street') {
      var roster = MC.grassrootsCadresFor(core, profile);
      if (roster) roster.cadres.forEach(function (c) {
        actors.push({ type: 'cadre', cadreId: c.id, rosterKey: roster.key,
          label: c.title + c.name, trait: MC.cadreNatureOf(c),
          displayTrait: c.trait, relation: c.relation,
          appeal: c.appeal, cooperation: c.cooperation,
          pressure: Math.abs(c.relation) + (100 - c.cooperation) / 3 +
            (c.relation < 0 ? 14 : 0) });
      });
    }
    /* 同人反复出场是县委书记重复率主因（4人各12件 grab）：
     * 出场次数进罚分，轮换到其他成员/干部。 */
    actors.forEach(function (a) {
      a.pastCount = (sd.npcLog || []).filter(function (r) {
        return r.label === a.label; }).length;
      a.pressure -= a.pastCount * 6;
    });
    actors = actors.filter(function (a) {
      return month - (sd.lastActorMonth[a.label] == null ? -99 : sd.lastActorMonth[a.label]) >= 5;
    }).sort(function (a, b) { return b.pressure - a.pressure; });
    var a = actors[0];
    if (!a) return null;
    var action, title, body, robust, aggressive, harmonious, delay;
    var portfolio = String(a.portfolio || a.appeal || '分管工作')
      .replace(/（[^）]*）/g, '').split('：').pop().split('，')[0];
    /* 分工串按完整分段截取（样本毛病3：「人力资的难活」半截词）：
     * 只保留能完整放进长度的分段，绝不切半个词。 */
    if (portfolio.length > 18) {
      var segs = portfolio.split('、'), kept = [];
      for (var si = 0; si < segs.length; si++) {
        if (kept.join('、').length + (kept.length ? 1 : 0) + segs[si].length > 18) break;
        kept.push(segs[si]);
      }
      portfolio = kept.length ? kept.join('、') : segs[0];
    }
    var npcCycle = a.pastCount || 0;
    var portfolioSegs = portfolio.split('、');
    var subPortfolio = portfolioSegs[npcCycle % portfolioSegs.length];
    var centralNpc = profile.band === 'central';
    /* 同人再出场换决策对象：聚焦分工子项轮换（宣传→舆情→意识
     * 形态），标题正文选项跟着变，不再同题原样复演。 */
    var focusPortfolio = npcCycle ? subPortfolio : portfolio;
    /* NPC 行动形态扩充（残留清理）：原五种（告状/抢盘子/撂挑子/
     * 揽活/串联）扩到九种，新增按性格与关系分化、决策对象各异：
     * 抢功汇报定政绩认定、护短保下属定责任认定、推责甩锅定责任
     * 清单、卡程序定程序口径、放风试探定口径真假。 */
    if (a.relation <= -8 && npcCycle % 2 === 1) {
      action = 'leak';
      title = a.label + '放风试探，' + focusPortfolio + '要变天';
      body = a.label + '在走廊和饭局上放风：' + focusPortfolio +
        '的安排要调整，自己可能被边缘化。风声传到下级单位，人心已经浮动，' +
        '真假不定，下面就先按风声站队。';
      robust = '当面核实风声，安排不变公开说明';
      aggressive = '通报放风扰乱，查清传话人';
      harmonious = '逐个谈话稳人心，口径统一';
      delay = '先不回应，等风声自己散';
    } else if (a.relation <= -8) {
      action = 'complain';
      title = a.label + '把意见捅到了上级';
      body = a.label + '对' + focusPortfolio + '的安排一直有意见，这次直接向上级反映：' +
        '决定不征求意见、责任却要他担。组织部门已经来电话核实，' +
        '不回应，班子不团结的帽子先扣下来。';
      robust = '当面谈清分工与责任，意见写进纪要再定';
      aggressive = '查清反映内容，属实整改、失实通报';
      harmonious = '先缓和关系，分工清单重新排';
      delay = '先不回应，等组织部门结论';
    } else if (a.trait === '抢政绩') {
      action = 'credit';
      title = a.label + '抢先汇报，' + focusPortfolio + '功劳算谁的';
      body = a.label + '没等班子核定就把' + focusPortfolio +
        '的成效报到上级，材料里功劳全记在自己名下，配合单位和下级被抹掉。' +
        '认定口径不定，以后谁干活谁吃亏。';
      robust = '成效按份额核定，配合单位同表彰';
      aggressive = '撤回越级汇报，认定回班子程序';
      harmonious = '先肯定成绩，份额清单补齐再上报';
      delay = '材料先压着，等核定会再议';
    } else if (a.trait === '争资金') {
      action = 'grab';
      title = a.label + '主动抢盘子抢项目';
      body = centralNpc
        ? a.label + '没等上会就把' + focusPortfolio + '的方案发到各省征求意见，' +
          '还放话盘子再不切分就来不及。其他成员盯着：他抢先了，' +
          '大家的议题都要往后排。'
        : a.label + '没等开会就把' + focusPortfolio + '的项目方案报到上级，' +
          '还放话盘子再不切分就来不及。其他成员盯着：他抢先了，' +
          '大家的项目都要往后排。';
      robust = '盘子按成熟度公开排序，谁抢先谁排队说明';
      aggressive = '撤回越级报送，项目回到班子程序';
      harmonious = '先给他最急的一个项目，其余排队公示';
      delay = '方案先压着，等盘子切分会再议';
    } else if (a.cooperation != null && a.cooperation <= 52) {
      action = 'shirk';
      title = a.label + '撂挑子，配合事项停摆';
      body = a.label + '把配合事项停了：诉求是' + a.appeal + '，' +
        '不解决就不配合。群众已经找上门，停摆的责任最后算在镇街头上。';
      robust = '当面谈诉求，能办的定节点，不能办的说明白';
      aggressive = '通报停摆责任，配合事项限期恢复';
      harmonious = '先解决最急诉求，配合事项同步恢复';
      delay = '先派人代办，等他想通再谈';
    } else if (a.trait === '护下属') {
      action = 'shield';
      title = a.label + '护短保下属，问责卡在责任认定';
      body = focusPortfolio + '出了问题要问责，' + a.label +
        '把经办下属全护下来，说责任都在自己、与下属无关。下属感恩，' +
        '其他成员看在眼里：以后问责都先找靠山。';
      robust = '责任逐项认定，护短不免责';
      aggressive = '通报护短，下属责任照查';
      harmonious = '谈清责任边界，认定不变';
      delay = '问责先缓一缓，等情绪过去再定';
    } else if (a.trait === '避责任') {
      action = 'dodge';
      title = a.label + '推责甩锅，' + focusPortfolio + '没人认领';
      body = focusPortfolio + '的难活派下去，' + a.label +
        '把责任清单推给配合单位，说自己只是协调。配合单位不认，' +
        '事项悬在半空，群众等的是结果不是分工表。';
      robust = '责任当面认领，节点写清';
      aggressive = '通报推诿，责任压到分管';
      harmonious = '重划牵头配合，分段认领';
      delay = '先协调一轮，等各方表态再定';
    } else if (a.trait === '守程序') {
      action = 'procedure';
      title = a.label + '卡程序，' + focusPortfolio + '急事办不了';
      body = focusPortfolio + '的急事要先办后补手续，' + a.label +
        '坚持程序一步不能少，材料退回三轮。程序没错，群众等不起，' +
        '其他成员嫌他拿程序当挡箭牌。';
      robust = '急事特办与补手续时限同定';
      aggressive = '通报卡急事，限期办结';
      harmonious = '先办无争议部分，手续同步补';
      delay = '按程序慢慢办，等材料齐全';
    } else if (a.relation >= 14) {
      action = 'claim';
      title = a.label + '主动揽活邀功';
      body = a.label + '主动揽下' + focusPortfolio + '的难活，还提出要人要钱要授权。' +
        '活干成了是他的政绩，干砸了责任算谁的，其他成员都在看你怎么批。';
      robust = '授权与责任一起写清，节点公开考核';
      aggressive = '活可以揽，钱和人按程序报批，不开例外';
      harmonious = '先给一半资源，见效再追加';
      delay = '先观察一个月，再定授权';
    } else {
      action = 'alliance';
      title = a.label + '私下串联谈条件';
      body = a.label + '私下找了两位成员谈' + focusPortfolio + '的安排，' +
        '条件是下次议题互相支持。会上票数因此变了味，不处理，' +
        '以后每个议题都要先私下成交。';
      robust = '把条件摆到会上公开谈，纪要留痕再表决';
      aggressive = '通报私下串联，议题按程序重新排';
      harmonious = '逐个谈话听诉求，会上再统一口径';
      delay = '先装不知道，等议题上会再看票数';
    }
    var npcForms = [
      { key: 'auth', suffix: '授权与责任', tail: '这轮要定的是授权边界与责任归属。',
        robustTail: '，授权清单与责任人一并公示', aggressiveTail: '，越界的通报追责',
        harmoniousTail: '，先授权最急部分', delayTail: '，授权下月再议' },
      { key: 'order', suffix: '排序与盘子', tail: '这轮要定的是排序与资源盘子，先给谁、谁排队。',
        robustTail: '，排序依据公开', aggressiveTail: '，插队的取消资格',
        harmoniousTail: '，先保最急部分其余排期', delayTail: '，排序等盘子明朗' },
      { key: 'account', suffix: '验收与交账', tail: '这轮要定的是验收标准，上轮承诺要当面交账。',
        robustTail: '，验收结果公开考核', aggressiveTail: '，交不了账的问责',
        harmoniousTail: '，先验收无争议部分', delayTail: '，验收下季再说' },
      { key: 'people', suffix: '人手与编制', tail: '这轮卡在人手与编制，补不补人要拍板。',
        robustTail: '，人手按工作量核定公开', aggressiveTail: '，人全压这一件',
        harmoniousTail: '，先借调后定编', delayTail: '，人手等下季统筹' }];
    var npcForm = npcForms[npcCycle % npcForms.length];
    if (npcCycle) {
      title += '：' + focusPortfolio + npcForm.suffix;
      body += npcForm.tail;
      robust += '，' + focusPortfolio + npcForm.robustTail;
      aggressive += '，' + focusPortfolio + npcForm.aggressiveTail;
      harmonious += '，' + focusPortfolio + npcForm.harmoniousTail;
      delay += '，' + focusPortfolio + npcForm.delayTail;
    } else {
      robust += '，' + focusPortfolio + '节点公开考核';
      aggressive += '，' + focusPortfolio + '不按程序的通报';
      harmonious += '，' + focusPortfolio + '先保最急部分';
      delay += '，' + focusPortfolio + '下月再议';
    }
    return { trigger: 'npc-' + action, priority: 89, identity: identity,
      object: a.label + focusPortfolio + action + (npcCycle ? ':' + npcForm.key : ''),
      actor: a.label, opponent: a.label,
      resource: '班子议程与分工安排', resourceFromState: true,
      sticking: a.label + '的诉求与关系账已经压不住',
      whyNow: '他已经主动行动，再不处理局面自己会变',
      consequence: '班子关系与项目进度一起被拖下水',
      title: title, body: body, deadlineMonth: month, deadlineText: '本月内',
      major: false, consequenceChain: true,
      npc: { type: a.type, role: a.role || null, cadreId: a.cadreId || null,
        rosterKey: a.rosterKey || null, label: a.label, action: action },
      stateRef: { npcLabel: a.label },
      /* 关系账只在 afterChannelResolve 记一次，不再带 teamEffects
       * 双记（审计4）。 */
      options: stateOptions(robust, aggressive, harmonious, delay, {}) };
  }
  MC.stateNpcCandidate = stateNpcCandidate;
  function stateQuotaPlan(profile, dual, gaopei) {
    var inbox = profile.inboxSize || 6;
    if ((gaopei && gaopei.transferredBlocks && gaopei.transferredBlocks.length) ||
        (dual && dual.transferredBlocks && dual.transferredBlocks.length))
      return []; /* 接收移交口：供给槽留给移交线种子真实承载 */
    if (gaopei) return ['team'];
    if (dual) return ['line', 'team'];
    if (MC.isLeadershipProfile(profile)) {
      var role = MC.playerTeamRole(profile);
      if (inbox >= 8)
        return ['secretary', 'chairman', 'premier'].indexOf(role) >= 0
          ? ['team', 'team', 'team'] : ['team', 'team'];
      if (inbox >= 6) return ['team'];
      return ['team'];
    }
    /* 组件加厚后候选不再枯竭，条线配额由3降2：状态占比目标约四成，
     * 不靠配额硬拉生成占比（wang 对生成感的保留）。 */
    if (inbox >= 6) return ['line', 'line'];
    return ['line', 'line'];
  }
  MC.stateCandidates = stateCandidates;
  MC.ensureStateDrivenSupply = function (core, profile, dual, gaopei) {
    var sd = stateDriven(core), month = Math.max(1, core.month || 1);
    if (sd.lastSupplyMonth === month && sd.lastProfileId === profile.id) return [];
    sd.lastSupplyMonth = month; sd.lastProfileId = profile.id;
    if (MC.isLeadershipProfile(profile) || dual || gaopei) MC.ensureTeam(core, profile);
    var plan = stateQuotaPlan(profile, dual, gaopei);
    var candidates = stateCandidates(core, profile, dual, gaopei);
    /* 按优先级-生涯罚分排序；NPC 与后果链各保底一件（有候选时），
     * 校验不过的候选直接拒绝并记账，换下一件重抽。 */
    candidates.forEach(function (c) {
      c._score = c.priority -
        careerPenalty(core, 'kind', 'state:' + c.trigger) * 1.2 -
        careerPenalty(core, 'topic', (profile.line || '') + '|' + c.object + ':state-' + c.trigger);
    });
    candidates.sort(function (a, b) { return b._score - a._score; });
    var picked = [], usedObjects = {};
    function tryPick(c, identity) {
      if (!c || picked.indexOf(c) >= 0) return false;
      if (usedObjects[c.object]) return false;
      var cool = c.trigger === 'grammar' ? 8 : c.trigger === 'debt-due' ? 9 : 4;
      if (month - (sd.lastObjectMonth[c.object] || -99) < cool) return false;
      var check = MC.validateStateCandidate(core, profile, c);
      if (!check.ok) { sd.rejected += 1; return false; }
      c._identity = identity;
      picked.push(c); usedObjects[c.object] = true;
      return true;
    }
    plan.forEach(function (identity, idx) {
      var pool = candidates.filter(function (c) {
        return picked.indexOf(c) < 0 && !usedObjects[c.object];
      });
      var wantNpc = idx === plan.length - 1 &&
        !picked.some(function (c) { return c.npc; });
      var wantChain = idx === 0 &&
        !picked.some(function (c) { return c.consequenceChain; });
      var ordered = pool.slice().sort(function (a, b) {
        var av = a._score + (wantNpc && a.npc ? 30 : 0) +
          (wantChain && a.consequenceChain ? 18 : 0) +
          (a.identity === identity ? 6 : 0);
        var bv = b._score + (wantNpc && b.npc ? 30 : 0) +
          (wantChain && b.consequenceChain ? 18 : 0) +
          (b.identity === identity ? 6 : 0);
        return bv - av;
      });
      for (var i = 0; i < ordered.length; i++)
        if (tryPick(ordered[i], identity)) break;
    });
    var created = [];
    picked.forEach(function (c, i) {
      var seedId = 'state-' + c.trigger + '-' + month + '-' + i + '-' +
        Math.floor(hash(profile.id + '|' + c.object + '|' + month) * 100000);
      if (core.matters.some(function (m) { return m.seedId === seedId; })) return;
      var matter = MC.createMatter(core, {
        seedId: seedId, title: c.title, body: c.body,
        source: 'state-' + c.trigger, channel: 'state-driven',
        identityClass: c._identity, dualRole: dual ? dual.role :
          gaopei ? gaopei.role : MC.playerTeamRole(profile),
        kind: 'matter', weight: c.major ? 2.6 : 2,
        urgency: clamp(Math.round(c.priority) + 2, 78, 92),
        impact: c.major ? 78 : 68, seatProfileId: profile.id,
        seat: { line: profile.line, band: profile.band,
          kind: profile.seat || 'chief', scope: profile.scope },
        seedLine: profile.line, portfolioLine: profile.line,
        inboxSourceKind: 'state-' + c.trigger,
        attentionCost: c.major ? 2 : 1,
        resources: { attention: c.major ? 2 : 1 },
        deadlineMonth: c.deadlineMonth || month + 1,
        actors: [{ role: c.npc ? 'npc' : 'state-actor', name: c.actor },
          { role: 'counterparty', name: c.opponent }],
        context: { object: c.object, opponent: c.opponent, resource: c.resource,
          sticking: c.sticking, deadlineText: c.deadlineText || '本月内',
          decisionObject: c.object + '怎么定',
          form: 'state-' + c.trigger + (c.formVariant ? '-' + c.formVariant : '') },
        team: MC.isLeadershipProfile(profile) || dual || gaopei ?
          { kind: 'state-' + c.trigger, memberRole: c.npc && c.npc.role || null } : null,
        place: MC.placeProfileFor(profile).place,
        stateDriven: { trigger: c.trigger, whyNow: c.whyNow,
          consequence: c.consequence, consequenceChain: !!c.consequenceChain,
          stateRef: c.stateRef || null, npc: c.npc || null },
        options: c.options
      });
      applyPlaceEffects(matter, MC.placeProfileFor(profile));
      recordRepetition(core, matter);
      core.supplyLog.push({ month: month, profileId: profile.id, seedId: seedId,
        seedLine: profile.line, supplyClass: 'state-driven',
        stateTrigger: c.trigger, fresh: true });
      sd.generated += 1;
      sd.lastObjectMonth[c.object] = month;
      sd.lastTriggerMonth[c.trigger] = month;
      if (c.stateRef && c.stateRef.projectId)
        sd.lastProjectMonth[c.stateRef.projectId] = month;
      if (c.npc) {
        sd.lastActorMonth[c.npc.label] = month;
        sd.npcLog.push({ month: month, label: c.npc.label,
          action: c.npc.action, matterId: matter.id });
        if (sd.npcLog.length > 240) sd.npcLog.splice(0, 60);
      }
      created.push(matter);
    });
    /* 密度分层：日常事务自动结算进简报，不进收件箱抢注意力。
     * 简报日常段只写本座位运行状态，整句锚点，不带他线项目名。 */
    var pp = MC.placeProfileFor(profile);
    var projects = stateProjectsFor(core, profile);
    var routine = [];
    if (projects[0]) routine.push(projects[0].name + '日常推进正常，节点未滑期');
    routine.push(pp.place + '日常运行监测正常，异常事项已升级议程');
    if (core.ledgers.risk < 48) routine.push('风险账在可控区间，积压事项按清单推进');
    else routine.push('风险账偏高，积压事项已逐件挂牌督办');
    sd.briefingAuto = routine.map(function (text) {
      return { month: month, profileId: profile.id, text: text };
    });
    return created;
  };
  MC.isConsequenceChainMatter = function (m) {
    if (!m) return false;
    if (m.stateDriven && m.stateDriven.consequenceChain) return true;
    if (MC.isReturnMatter(m)) return true;
    if (m.channel === 'handover' || m.channel === 'grassroots-cadre') return true;
    if (m.escalation && m.escalation.real) return true;
    if (m.kind === 'project-node' || m.projectId) return true;
    return /followup|return|escalation/.test(String(m.source || ''));
  };
  /* 入职首月适应供给（审计残余6）：首月只出适应类事项——
   * 听汇报、核清单、见班子、摸底数、定近期排序；重案/越权/
   * 债务到期等一律推迟到次月，不让新官上任第一天就拍重板。 */
  MC.ensureAdaptationSupply = function (core, profile, dual, gaopei) {
    var scope = { town: '各村社', street: '各社区', county: '各乡镇与县直部门',
      city: '各区县与市直部门', province: '各地市与省直部门',
      central: '各省份与部委' }[profile.band] || '各单位';
    var SHORT_LINE = { hrss: '人社', mca: '民政', fin: '财政', dev: '发改',
      housing: '住建', transport: '交通', agri: '农业农村', mem: '应急',
      culture: '文旅', health: '卫健', edu: '教育', pub: '公安' };
    var lineNoun = SHORT_LINE[profile.line] ||
      (profile.lineName && profile.lineName.indexOf('通用') < 0 ?
      profile.lineName : (profile.dept || organNounFromTitle(profile.title) || '本部门'));
    function organNounFromTitle(t) {
      t = String(t || '');
      if (/书记$/.test(t)) return t.replace(/书记$/, '');
      if (/^(县长|市长|省长|镇长|区长)$/.test(t)) return t.replace(/长$/, '政府');
      if (/主任$/.test(t)) return t.replace(/主任$/, '办事处');
      return t;
    }
    var pp = MC.placeProfileFor(profile);
    var team = core.team && core.team.members.filter(function (m) { return !m.isPlayer; });
    var member = team && team[0] ? team[0].title + team[0].name : lineNoun + '副职';
    var projects = stateProjectsFor(core, profile);
    var projectName = projects[0] ? projects[0].name : lineNoun + '在办工作';
    /* 首月适应最多 2 件（2026-12-21 wang：4 件全听汇报/摸情况，
     * 第一月无事可办）。其余槽位走真实条线供给（buildAgenda 首月
     * 不再只装适应事项）；这两件也具体到机关/人/事、选项分化。 */
    var variants = [
      { title: '听' + member + '汇报' + lineNoun + '分工',
        body: '到任第一周，' + member + '带分工表来汇报：谁管什么、哪几件压在手里、' +
          projectName + '卡在哪一步。你先听全貌，卡点逐项记下，不急着改分工。',
        object: lineNoun + '分工与卡点',
        options: ['逐项问清卡点，记下责任人和期限',
          '只听与' + projectName + '有关的，其余书面报',
          '当场调整一处明显错位的分工',
          '先不表态，听完一周再定'] },
      { title: '核' + lineNoun + '在办清单，积压先过筛',
        body: '办公室把' + lineNoun + '在办清单送来，积压最久和本月到期的排在前面，' +
          '其中' + projectName + '的节点就在本月。你只过筛排序，重案留到摸清底数后再定。',
        object: lineNoun + '积压与到期清单',
        options: ['到期件逐件定责任人，积压件排下月',
          '先挑积压最久的三件问清原委',
          '清单全收，本周内书面反馈排序',
          '请办公室按轻重缓急重排再报'] }
    ];
    var identities;
    if (dual) identities = ['line','team'];
    else if (gaopei) identities = ['team','line'];
    else identities = variants.map(function () {
      return MC.isLeadershipProfile(profile) ? 'team' : 'line'; });
    var created = [];
    variants.forEach(function (v, i) {
      var seedId = 'adaptation-' + (i + 1);
      if (core.matters.some(function (m) { return m.seedId === seedId; })) return;
      created.push(MC.createMatter(core, {
        seedId: seedId, title: v.title, body: v.body,
        source: 'adaptation', channel: 'adaptation',
        inboxSourceKind: 'adaptation', identityClass: identities[i],
        seat: { line: profile.line, band: profile.band, kind: profile.seat, scope: profile.scope },
        seatProfileId: profile.id, seedLine: profile.line,
        actors: [{ role: 'office', name: member }],
        resources: { attention: 1 }, attentionCost: 1,
        deadlineMonth: 2, urgency: 45 + i, impact: 40,
        context: { object: v.object, decisionObject: v.object,
          actor: member, opponent: '急于让你表态的人', resource: '首月调研与谈话时间',
          sticking: '底数未摸清就被催着拍板' },
        options: stateOptions(v.options[0], v.options[1], v.options[2], v.options[3])
      }));
    });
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
     * standing/teamRole/line 变了也要重建当月议程构成。 */
    var profileSignature = [profile.id, profile.standing ? 'standing' : 'plain',
      profile.teamRole || '', profile.line || '', profile.title || '',
      profile.place || '',
      profile.teamScenario ? JSON.stringify(profile.teamScenario) : ''].join('|');
    if (core.agenda && core.agenda.month === core.month &&
        (!core.agenda.profileId || core.agenda.profileId === profile.id) &&
        (!core.agenda.profileSignature || core.agenda.profileSignature === profileSignature)) {
      return core.agenda.matterIds.map(function (id) { return MC.findMatter(core, id); }).filter(Boolean);
    }
    if (core.agenda && core.agenda.month === core.month) core.supplyKey = null;
    var dual = MC.dualIdentityFor ? MC.dualIdentityFor(profile) : null;
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    var centralChief = ['chairman','premier'].indexOf(MC.playerTeamRole(profile)) >= 0;
    /* 离任交接：座位切换先快照旧座位项目/积压/风险/关系账
     * （赶在项目改名、班子重建之前），到期回访进新座位收件箱，
     * 身份按新座位配比槽位（双重/高配/主官占班子槽，条线占条线槽）。 */
    if (MC.detectSeatSwitch) MC.detectSeatSwitch(core, profile);
    var firstMonth = core.month === 1;
    if (!firstMonth) openMatters(core).forEach(function (m) {
      if (m.channel === 'adaptation')
        MC.transition(core, m, 'closed', '适应期结束，未办适应事项归档');
    });
    var channelIdentity = (dual || gaopei || MC.isLeadershipProfile(profile)) ? 'team' : 'line';
    if (firstMonth) {
      if (MC.ensureLineProjects && !centralChief) MC.ensureLineProjects(core, profile);
      if (MC.isLeadershipProfile(profile) || dual || gaopei) MC.ensureTeam(core, profile);
      MC.ensureAdaptationSupply(core, profile, dual, gaopei);
    }
    {
    if (MC.ensureHandoverSupply) MC.ensureHandoverSupply(core, profile, channelIdentity);
    /* 村/社区干部实体：镇街主官每月1件会议外协调占属地槽位，
     * 镇街科员每2月1件；双重身份镇街成员在双重供给内占条线槽。 */
    var agendaKind = teamKind(profile);
    if ((agendaKind === 'town' || agendaKind === 'street') && !dual && !gaopei) {
      var cadreCadence = profile.seat === 'staff' ? 2 : 1;
      var cadreThisMonth = core.matters.some(function (m) {
        return m.channel === 'grassroots-cadre' && m.createdMonth === core.month &&
          m.seatProfileId === profile.id; });
      if (!cadreThisMonth && core.month % cadreCadence === 0)
        MC.createGrassrootsCadreMatter(core, profile, 'line');
    }
    /* 非条线渠道（条线座位）：占条线种子槽位，种子供给自动减量。
     * 主官/双重/高配的非条线在各自供给配额内生成。 */
    if (!dual && !gaopei && !MC.isLeadershipProfile(profile) &&
        MC.nonLineDue(core, profile))
      MC.createNonLineMatter(core, profile, 'line');
    /* 积压真实触发：反复未入箱/逾期升级的条线事项排入升级队列，
     * 下月以交叉/主官升级形态回到玩家面前，带原事项引用。 */
    openMatters(core).forEach(function (m) {
      if (!escalationEligible(m)) return;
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
     * 到点生成，池子供给按剩余预算补位（开局与外部冲击兜底）。 */
    MC.ensureStateDrivenSupply(core, profile, dual, gaopei);
    if (gaopei) MC.ensureGaopeiSupply(core, profile);
    else if (dual) MC.ensureDualSupply(core, profile);
    else if (MC.ensureLeadershipSupply) MC.ensureLeadershipSupply(core, profile);
    if (MC.ensureTerritorialStaffSupply) MC.ensureTerritorialStaffSupply(core, profile);
    if (gaopei || centralChief) {
      /* 高配与中央主官收件箱由班子供给装满，不用条线旧种子填箱
       * （主席/总理的决策对象是全国规则与排序，不是条线个案）。 */
    } else if (dual && ['town','street'].indexOf(dual.teamKind) >= 0) {
      /* 基层双重身份条线事务走村/社区落点池，不再用县级种子填箱。 */
    } else if (dual) {
      var lineDeficit = Math.max(0, dual.mix.line - dualOpenCounts(core, profile).line);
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
    if (MC.ensureLeadershipFill) MC.ensureLeadershipFill(core, profile);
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
    openMatters(core).forEach(function (m) {
      /* 月界后果按旧座位生成、createdMonth 已是当月：属地不一致时
       * 同样移交继任者，不等下月（会议督办旧地名曾这样串进新属地）。 */
      var oldPlace = profile.place && matterPlaceOf(m) &&
        matterPlaceOf(m) !== profile.place;
      if ((m.kind === 'matter' || m.kind === 'project-node') && m.seatProfileId &&
          m.seatProfileId !== profile.id && (m.createdMonth < month || oldPlace)) {
        MC.transition(core, m, 'closed', '任职变动，事项移交继任者');
      }
      if (dual && m.dualRole && m.dualRole !== dual.role && m.createdMonth < month) {
        MC.transition(core, m, 'closed', '身份切换，事项移交继任者');
      }
      if (m.kind === 'project-node' && m.seedLine && m.seedLine !== profile.line &&
          !(dual && dual.lines.indexOf(m.seedLine) >= 0) &&
          MC.identityClassOf(core, m) !== 'team' &&
          !(m.team && m.team.leadershipProject)) {
        MC.transition(core, m, 'closed', '项目与当前任职不一致，移交该部门负责人');
      }
    });
    if (MC.ensureLeadershipFill) MC.ensureLeadershipFill(core, profile);
    var candidates = openMatters(core).filter(function (m) {
      return !(profile.place && m.place && m.place !== profile.place &&
        m.channel === 'state-driven');
    }).slice().sort(function (a, b) {
      function score(m) {
        return (m.interrupt ? 1000 : 0) + (m.channel === 'adaptation' ? 120 : 0) + (m.status === 'awaiting_authorization' ? 500 : 0) +
          (m.meeting && m.meeting.topic ? 40 : 0) + m.urgency + m.impact / 5 + m.deferrals * 6 +
          Math.max(0, month - m.deadlineMonth) * 22 + (m.status === 'escalated' ? 18 : 0);
      }
      return score(b) - score(a) || a.createdMonth - b.createdMonth || a.id.localeCompare(b.id);
    });
    /* 第7步：buildAgenda 返回收件箱而非亲自办理清单。收件箱按优先级
     * 装满 inboxSize；注意力预算只在 resolveInstance 亲自决策时扣减。 */
    var budget = profile.attention || core.attention || 3;
    core.attention = budget;
    var inboxSize = profile.inboxSize || 6;
    var returnCap = profile.returnCap == null ? Math.floor(inboxSize * 0.34) : profile.returnCap;
    var selected = [], selectedReturns = 0, selectedCross = 0, selectedAdapt = 0;
    function trySelect(m, allowReturn, allowCross) {
      if (selected.indexOf(m) >= 0 || selected.length >= inboxSize) return false;
      if (m.channel === 'adaptation' && selectedAdapt >= 2) return false;
      var isReturn = MC.isReturnMatter(m);
      var isCross = !!(m.adapter && m.adapter.crossLineRole);
      if (isReturn && !allowReturn && selectedReturns >= returnCap) return false;
      if (isCross && !allowCross && selectedCross >= 1) return false;
      selected.push(m);
      if (m.channel === 'adaptation') selectedAdapt += 1;
      if (isReturn) selectedReturns += 1;
      if (isCross) selectedCross += 1;
      return true;
    }
    if (dual || gaopei) {
      /* 双重身份按 3/2/1、高配按上级/下级/交叉配比装箱：
       * 先非回报、再回报，类内按优先级；回报不冲破配比。 */
      var mixCaps = dual ? dual.mix :
        { line: gaopei.mix.lower, team: gaopei.mix.upper, cross: gaopei.mix.cross };
      var selectedIdentity = { line: 0, team: 0, cross: 0 };
      function trySelectDual(m, allowReturn) {
        var cls = MC.identityClassOf(core, m);
        if (selectedIdentity[cls] >= mixCaps[cls]) return false;
        if (!trySelect(m, allowReturn, false)) return false;
        selectedIdentity[cls] += 1;
        return true;
      }
      candidates.forEach(function (m) { if (!MC.isReturnMatter(m)) trySelectDual(m, false); });
      candidates.forEach(function (m) { if (MC.isReturnMatter(m)) trySelectDual(m, false); });
      /* 配比优先于回报上限：回报上限被某一类回报占满时，未满的身份槽
       * 先用同类回报补（临江 cross 曾被 line 回报挤掉、team 回报靠
       * 无配比兜底占位），最后才无配比填箱保满箱。 */
      candidates.forEach(function (m) { trySelectDual(m, true); });
      candidates.forEach(function (m) { trySelect(m, true, true); });
    } else {
      candidates.forEach(function (m) { if (!MC.isReturnMatter(m)) trySelect(m, false, false); });
      candidates.forEach(function (m) { if (MC.isReturnMatter(m)) trySelect(m, false, false); });
      /* 供给确实不足时才用超额回报填满，避免空箱；正常供给下回报占比<35%。 */
      candidates.forEach(function (m) { trySelect(m, true, true); });
    }
    var composition = { freshSeed: 0, carryover: 0, projectNode: 0, routineAnomaly: 0,
      dispositionReturn: 0, consequence: 0, authorization: 0, emergency: 0, team: 0, other: 0,
      channel: { nonLine: 0, grassrootsCadre: 0, handover: 0 },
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
      var key = m.channel && m.createdMonth === month ? 'freshSeed' :
        m.inboxSourceKind === 'fresh-seed' ? 'freshSeed' :
        m.inboxSourceKind === 'project-node' ? 'projectNode' :
        m.inboxSourceKind === 'routine-anomaly' ? 'routineAnomaly' :
        m.inboxSourceKind === 'disposition-return' ? 'dispositionReturn' :
        /^team-/.test(m.inboxSourceKind || '') ? 'team' :
        composition.hasOwnProperty(m.inboxSourceKind) ? m.inboxSourceKind : 'other';
      composition[key] += 1;
      if (/^nonline-/.test(m.inboxSourceKind || '')) composition.channel.nonLine += 1;
      if (m.inboxSourceKind === 'grassroots-cadre') composition.channel.grassrootsCadre += 1;
      if (/^handover-/.test(m.inboxSourceKind || '')) composition.channel.handover += 1;
      composition.identity[MC.identityClassOf(core, m)] += 1;
      if (m.channel === 'state-driven') composition.state.driven += 1;
      if (MC.isConsequenceChainMatter(m)) composition.state.consequenceChain += 1;
      if (!m.identityClass) m.identityClass = MC.identityClassOf(core, m);
    });
    composition.state.briefingAuto = (core.stateDriven &&
      core.stateDriven.briefingAuto || []).filter(function (b) {
        return b.month === month; }).length;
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
        m.urgency = clamp(m.urgency + 6, 0, 100);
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
    var briefing = core.matters.filter(function (m) {
      return m.seedId === 'briefing-' + month;
    })[0];
    if (!briefing) {
      /* 简报标题带机关名（审计5）：复合身份（高配/兼职）用规范化
       * 全称，其余用真实机关名，不再裸标题「副总理运行简报」。 */
      var briefingHead = (profile.gaopei || /兼/.test(profile.title || '')) ?
        profile.title :
        (profile.deptName && !/(秘书长|书记|主任|部长|院长|所长|检察长)$/.test(profile.deptName) ?
          profile.deptName : (profile.dept || profile.title));
      briefing = MC.createMatter(core, {
        seedId: 'briefing-' + month, title: briefingHead + '运行简报', body: '',
        source: 'routine-briefing', status: 'monitoring', weight: 0.5,
        actors: [{ role: 'routine-system', name: '日常运行监测' }],
        resources: { attention: 0 },
        options: [{ label: '阅知简报，按既定节奏推进', strategy: 'briefing', effects: { perf: 80, perfWeight: 0.5 } }]
      });
    }
    core.agenda = { month: month, matterIds: selected.map(function (m) { return m.id; }),
      briefingId: briefing.id, attentionUsed: 0, attentionRemaining: budget,
      handledMatterIds: [], profileId: profile.id, profileSignature: profileSignature, attentionBudget: budget,
      inboxSize: inboxSize, inboxCount: selected.length, composition: composition,
      freshSeedCount: freshThisMonth,
      stateDrivenCount: composition.state.driven,
      consequenceChainCount: composition.state.consequenceChain,
      briefingAutoCount: composition.state.briefingAuto,
      backlogCount: Math.max(0, candidates.length - selected.length) };
    return selected;
  };
  MC.processConsequences = function (core) {
    var fired = [];
    (core.consequences || []).filter(function (c) {
      return c.status === 'pending' && c.dueMonth <= core.month;
    }).sort(function (a, b) { return a.dueMonth - b.dueMonth || a.id.localeCompare(b.id); })
    .forEach(function (c) {
      c.status = 'fired'; c.firedMonth = core.month;
      var payload = c.payload || {}, origin = c.originMatterId && MC.findMatter(core, c.originMatterId);
      if (payload.effects) MC.applyEffects(core, origin || { title: c.kind, weight: 0.5 }, { label: '后果到期', effects: payload.effects }, { source: 'consequence-due', reason: (origin ? origin.title : c.kind) + '后果到期：' + c.kind });
      if (payload.dispositionReturn) {
        var dm = MC.findMatter(core, payload.dispositionReturn.matterId);
        c.dispositionResult = MC.processDispositionReturn(core, dm, payload.dispositionReturn.action);
      }
      if (payload.seedId) {
        var allCurated = MCA_MATTERS.concat(MC.lineMatters('mca'), MC.lineMatters('justice'), MC.lineMatters('fin'));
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
        if (target && payload.deferredReturn && ['closed','failed'].indexOf(target.status) < 0) {
          var dctx = matterContext(target);
          if (!target.originalTitle) { target.originalTitle = target.title; target.originalBody = target.body; }
          target.returnCount = (target.returnCount || 0) + 1;
          target.title = '延期后矛盾升级：' + dctx.object;
          target.body = '亲自选择延期后，' + dctx.opponent + '已经把' + dctx.sticking +
            '扩大到更多受影响方，' + dctx.resource + '的调整空间也被压缩。' +
            '这次只回一次，必须定' + dctx.decisionObject + '。' +
'';
          target.options = returnOptions(target, 'deferred');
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
        if (am && am.status === 'awaiting_authorization') c.authorizationResult = MC.decideAuthorization(core, am);
      }
      if (payload.reactivateAuthorizationId) {
        var rm = MC.findMatter(core, payload.reactivateAuthorizationId);
        if (rm && rm.status === 'escalated') {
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
        var exposed = hash((core.seed || 20261218) + '|temptation|' + exp.matterId) < expChance;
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
            note: (exp.soft ? '围猎婉拒未报告被核查查实：' :
              '接受围猎好处被核查查实（累计接受' + (exp.acceptedCount || 1) + '次）：') +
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
      if (payload.teamFollowup && MC.createTeamFollowup)
        c.createdMatterId = (MC.createTeamFollowup(core, payload.teamFollowup) || {}).id;
      if (payload.resultLog && origin) {
        core.resultLog = core.resultLog || [];
        core.resultLog.push({ month: core.month, matterId: origin.id, seedId: origin.seedId,
          title: origin.originalTitle || origin.title, outcome: payload.resultLog.outcome,
          label: payload.resultLog.label, detail: payload.resultLog.detail });
      }
      if (payload.transitionMatterId && payload.to) {
        var tm = MC.findMatter(core, payload.transitionMatterId);
        if (tm) c.transitionResult = MC.transition(core, tm, payload.to, '后果到期：' + c.kind);
      }
      fired.push(c);
    });
    return fired;
  };
  /* 年度归档压缩：完整生涯不能把每件已结事项、每笔账和每项已到期后果
   * 永久留在存档里。保留最近24个月明细，更早的只留状态/来源/政绩汇总与
   * 紧凑供给历史（月份、seed、conflict、skeleton），供重复审计。 */
  MC.archiveCore = function (core, keepMonths) {
    var cutoff = Math.max(1, core.month || 1) - (keepMonths == null ? 24 : keepMonths);
    if (cutoff <= 1) return { cutoff: cutoff, matters: 0, ledgerEntries: 0 };
    core.archive = core.archive || { matters: 0, matterStatuses: {}, supplyHistory: [], ledgerEntries: 0,
      ledgerBySource: {}, achievementByKind: {}, riskEntries: 0,
      consequencesFired: 0, routineLog: 0, supplyLog: 0 };
    var archivedMatters = 0;
    core.matters = core.matters.filter(function (m) {
      var oldClosed = ['closed','failed'].indexOf(m.status) >= 0 && m.kind !== 'project' &&
        (m.updatedMonth || m.createdMonth || 1) < cutoff;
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
    return { cutoff: cutoff, matters: archivedMatters, ledgerEntries: archivedLedger };
  };
  MC.regressLedgers = function (core) {
    /* 关系与风险不会永久停在极值：信任/班子/口碑向中枢回归，风险向常态
     * 暴露回归。仍经 applyLedger 入账，避免无来源改账。 */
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
  MC.advanceMonth = function (core, seed) {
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
          var r = MC.disposeMatter(core, m, action, { automatic: true });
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
      if (['inbox','active','escalated'].indexOf(m.status) >= 0 &&
          m.kind !== 'project' && m.source !== 'routine-briefing' &&
          m.deadlineMonth + 12 < core.month) {
        /* 长期拖延不能无限积压：逾期一年仍未处置，事项失败并留下账本后果。 */
        MC.applyLedger(core, { matterId: m.id, source: 'matter-expired',
          reason: m.title + '逾期一年未处置，事项失败', effects: { trust: -1, rep: -2, risk: 1 },
          riskEntry: m.title + '长期拖延失败' });
        MC.transition(core, m, 'failed', '逾期一年未处置');
      } else if (['inbox','active'].indexOf(m.status) >= 0 && m.deadlineMonth < core.month) {
        m.urgency = clamp(m.urgency + 10, 0, 100);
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
  function ledgerBand(v) {
    return v >= 70 ? '较稳' : v >= 55 ? '平稳' : v >= 40 ? '吃紧' : '告急';
  }
  function riskBand(v) {
    return v < 30 ? '低位' : v < 50 ? '需盯' : v < 70 ? '偏高' : '高位';
  }
  var instancesCache = { core: null, key: null, arr: null };
  MC.monthlyInstances = function (s) {
    var core = MC.ensure(s);
    /* 性能：渲染路径每 patch 调 ~20 次；同月同状态直接复用。
     * 键含已办数/注意力/事项数，结算后自动失效。 */
    var cacheKey = [core.month, core.seatProfileId,
      core.agenda && core.agenda.handledMatterIds ?
        core.agenda.handledMatterIds.length : 0,
      s.monthEvents && s.monthEvents.done ? s.monthEvents.done.length : 0,
      core.agenda ? core.agenda.attentionUsed : 0,
      core.matters.length].join('|');
    if (instancesCache.core === core && instancesCache.key === cacheKey)
      return instancesCache.arr;
    if (!core.month) core.month = 1;
    var profile = MC.profileForState(s);
    core.seatProfileId = profile.id;
    if (!core.agenda || core.agenda.month !== core.month || core.agenda.profileId !== profile.id)
      core.attention = profile.attention || 3;
    var agenda = MC.buildAgenda(core, s);
    var done = (s.monthEvents && s.monthEvents.coreMonth === core.month ?
      (s.monthEvents.done || []) : []);
    var att = MC.attentionState(core);
    var arr = agenda.map(function (matter, i) {
      var uid = 'core2:' + matter.id;
      var cost = MC.attentionCostOf(matter);
      var personalAvailable = !!matter.interrupt || cost <= att.remaining;
      var personalOpts = matter.status === 'awaiting_authorization' ? [
          { tier: 'great', text: '会议批准实施', decide: 'authorization-adopted', d: {}, core2Authorization: 'adopted' },
          { tier: 'good', text: '修改后实施，收缩本期范围', decide: 'authorization-modified', d: {}, core2Authorization: 'modified' },
          { tier: 'good', text: '暂缓，补齐条件后重议', decide: 'authorization-deferred', d: {}, core2Authorization: 'deferred' },
          { tier: 'poor', text: '否决该方案', decide: 'authorization-rejected', d: {}, core2Authorization: 'rejected' }
        ] : MC.optionsForMatter(matter).map(function (o) {
          return { tier: o.strategy === 'robust' ? 'great' : o.strategy === 'delay' ? 'poor' : 'good',
            text: o.label, decide: o.strategy, d: {}, core2Option: o };
        });
      personalOpts.forEach(function (o) {
        o.personal = true; o.attentionCost = cost; o.available = personalAvailable;
        if (!personalAvailable) o.text += '（精力不足）';
      });
      var dispositionOpts = MC.dispositionsForProfile(profile).map(function (spec, idx) {
        var dispositionAvailable = matter.status !== 'awaiting_authorization' || spec.action === 'defer-observe';
        return { tier: idx === 0 ? 'good' : 'pass',
          text: spec.label + (dispositionAvailable ? '' : '（授权程序中不可用）'), decide: spec.action, d: {},
          core2Disposition: spec.action, personal: false, attentionCost: 0, available: dispositionAvailable };
      });
      var displayTitle = matter.title, displayBody = matter.body;
      if (matter.followUpPending) {
        var fctx = matterContext(matter);
        displayTitle = '核验结果待定：' + fctx.object;
        displayBody = '承办方报告' + fctx.object + '已经落实，但' + fctx.sticking +
          '仍需确认。这次核验后直接结案，不再循环回箱。' + matter.body;
      }
      return { uid: uid, tplId: 'core2.' + matter.seedId, title: displayTitle, body: displayBody,
        bodyFull: matter.title + '｜' + matter.body + (matter.authorization ?
          '｜授权程序：' + matter.authorization.meetingName + '，' +
          matter.authorization.participants.map(function (x) { return x.title + ':' + x.position; }).join('，') : ''),
        source: matter.interrupt ? 'incident' : cost >= 2 ? 'key' : 'own', cluster: 'livelihood',
        incident: !!matter.interrupt, seatProfileId: matter.seatProfileId, seedLine: matter.seedLine,
        conflictKey: matter.conflictKey, skeletonKey: matter.skeletonKey, adapter: matter.adapter,
        size: cost >= 2 ? 1.5 : 1, required: !!matter.interrupt, core2: true,
        inbox: true, inboxSize: att.inboxSize, inboxSourceKind: matter.inboxSourceKind || matter.source || 'other',
        attentionCost: cost, attentionBudget: att.budget, attentionUsed: att.used,
        attentionRemaining: att.remaining, personalAvailable: personalAvailable,
        matterId: matter.id, seedId: matter.seedId, returnCount: matter.returnCount || 0,
        status: matter.status, deadlineMonth: matter.deadlineMonth, urgency: matter.urgency,
        personalOpts: personalOpts, dispositionOpts: dispositionOpts,
        opts: personalOpts.concat(dispositionOpts),
        done: done.filter(function (d) { return d.uid === uid; })[0] || null };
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
    var briefingSections = [];
    if (agenda.length) {
      var agendaLines = agenda.slice(0, 4).map(function (m) { return shortBrief(m.title); });
      if (agenda.length > 4) agendaLines.push('另有' + (agenda.length - 4) + '件');
      briefingSections.push({ label: '在办 · ' + core.agenda.inboxCount + '件', lines: agendaLines });
    }
    if (ownProjects.length) briefingSections.push({ label: '项目进度',
      lines: ownProjects.map(function (p) {
        return shortBrief(p.name, 14) + ' ' + (p.status === 'operating' ? '已运营' :
          p.status === 'failed' ? '已烂尾' : Math.round(p.progress) + '%');
      }) });
    var recentResults = (core.resultLog || []).filter(function (r) {
      return r.month >= core.month - 1;
    }).slice(-3);
    if (recentResults.length) briefingSections.push({ label: '刚办结',
      lines: recentResults.map(function (r) { return shortBrief(r.title); }) });
    var riskMatters = openMatters(core).filter(function (m) {
      return m.status === 'escalated' || m.deadlineMonth < core.month;
    }).slice(0, 3);
    if (riskMatters.length) briefingSections.push({ label: '逾期升级',
      lines: riskMatters.map(function (m) { return shortBrief(m.title); }) });
    var autoDone = (core.stateDriven && core.stateDriven.briefingAuto || [])
      .filter(function (b) { return b.month === core.month; });
    if (autoDone.length) {
      var autoLines = autoDone.slice(0, 3).map(function (b) { return shortBrief(b.text, 22); });
      if (autoDone.length > 3) autoLines.push('另有' + (autoDone.length - 3) + '项');
      briefingSections.push({ label: '日常办结', lines: autoLines });
    }
    /* 账目提醒：不裸报数值（审计5）；只报异常档（吃紧/告急、风险偏高/高位），
     * 同档账名合并一句，正常账目不逐项播报。 */
    var ledgerAlerts = {};
    [['上级信任', core.ledgers.trust], ['班子', core.ledgers.team],
     ['口碑', core.ledgers.rep]].forEach(function (pair) {
      var band = ledgerBand(pair[1]);
      if (band === '吃紧' || band === '告急')
        (ledgerAlerts[band] = ledgerAlerts[band] || []).push(pair[0]);
    });
    var alertLines = Object.keys(ledgerAlerts).map(function (band) {
      return ledgerAlerts[band].join('、') + band;
    });
    var riskBandNow = riskBand(core.ledgers.risk);
    if (riskBandNow === '偏高' || riskBandNow === '高位')
      alertLines.push('风险账' + riskBandNow);
    if (alertLines.length)
      briefingSections.push({ label: '账目提醒', lines: alertLines });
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
      done: done.filter(function (d) { return d.uid === briefingUid; })[0] || null });
    instancesCache = { core: core, key: cacheKey, arr: arr };
    return arr;
  };
  /* 第8步：新核心五本账是晋升评分的唯一来源。
   * trust→net（上级信任/人脉）、team→sub、rep→rep、risk→risk/reviewRisk；
   * achievement 只经核验队列幂等写入 polLedger，attrs.pol 读台账总额，
   * 不再用 core 存量覆盖台账（旧年度治理等遗留入账也不会被抹掉或双记）。 */
  MC.syncAttrs = function (s) {
    var core = MC.ensure(s); s.attrs = s.attrs || {};
    /* 处分事实先落账再算风险底线：审查触发读 pendingEvidence，
     * 队列里的事实不落账就永远查不到（审计阻断2）。 */
    MC.flushDisciplineFacts(s);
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
    s.attrs.rep = core.ledgers.rep; s.attrs.sub = core.ledgers.team;
    s.attrs.net = core.ledgers.trust; s.attrs.circle = core.ledgers.trust;
    s.attrs.risk = core.ledgers.risk;
    s.attrs.pol = s.polLedger.reduce(function (n, e) { return n + (e.amount || 0); }, 0);
    /* 审查风险以新核心风险账为基线；处分/资产等外加审查增量保留衰减后的超出部分，
     * 不被月度同步直接抹掉。 */
    var prevReview = typeof s.reviewRisk === 'number' ? s.reviewRisk : core.ledgers.risk;
    var prevSynced = typeof core.lastSyncedReviewRisk === 'number' ? core.lastSyncedReviewRisk : prevReview;
    var excess = Math.max(0, prevReview - prevSynced) * 0.9;
    var floor = ST.svc.punish && ST.svc.punish.riskFloor ? ST.svc.punish.riskFloor(s) : 0;
    s.reviewRisk = clamp(Math.max(core.ledgers.risk + excess, floor), 0, 100);
    core.lastSyncedReviewRisk = s.reviewRisk;
    /* 绩效兼容壳：旧 perf.yearScore 只读 acc，数值来自新核心当年 perfYear；
     * 保留 acc.penalty 等年度修正，不被同步清掉。 */
    var penalty = s.acc && typeof s.acc.penalty === 'number' ? s.acc.penalty : 0;
    s.acc = { sum: core.perfYear.weighted / 10, count: core.perfYear.weight,
      byTier: { poor: 0, pass: 0, good: 0, great: 0 }, penalty: penalty };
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
      var cost = ins.briefing ? 0 : MC.attentionCostOf(matter);
      var att = MC.attentionState(core);
      /* 突发抢注意力：即使剩余不足也可亲自处置并透支，其余事项只能处置。 */
      if (!matter.interrupt && cost > att.remaining) return null;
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
        }
      }
    }
    if (!result || !result.ok) return null;
    /* 本次定案产生的人事/危机事实立即落账，不等下月同步。 */
    MC.flushDisciplineFacts(s);
    MC.syncAttrs(s);
    var attAfter = MC.attentionState(core);
    if (s.monthEvents) {
      s.monthEvents.attentionUsed = attAfter.used;
      s.monthEvents.attentionRemaining = attAfter.remaining;
      s.monthEvents.attentionBudget = attAfter.budget;
    }
    var rec = { uid: uid, tplId: ins.tplId, opt: optIdx, tier: chosen.tier,
      text: chosen.text, decide: chosen.decide, title: ins.title,
      d: {}, source: ins.source, required: !!ins.required, noSlot: false,
      matterId: matter.id, matterStatus: matter.status,
      disposition: chosen.core2Disposition || null,
      attentionCost: chosen.attentionCost || 0, attentionRemaining: attAfter.remaining,
      meetingVotes: matter.meeting && matter.meeting.votes ? clone(matter.meeting.votes) : null,
      meetingName: matter.meeting ? matter.meeting.name : null,
      meetingResult: matter.meeting ? matter.meeting.result : null,
      outcome: chosen.core2Disposition ?
        '事项已处置：' + chosen.text + '；办成后直接结案进简报，只有部分办成、失控或新冲突才回箱一次。' :
        (matter.meeting && matter.meeting.votes ?
          matter.meeting.name + { adopted: '表决通过', modified: '附条件通过，范围收缩',
            deferred: '缓议，补齐条件后重议', rejected: '表决未通过' }[matter.meeting.result] +
          '。票向：' + MC.meetingVoteText(matter.meeting.votes) + '。' :
          '事项已定案并转入' + (matter.status === 'awaiting_authorization' ? '授权程序' : '监测') +
          '；绩效当年结算，政绩只在项目影响核验后入账。'),
      effects: { attrs: {}, panels: {} } };
    s.monthEvents.done.push(rec);
    (s.cvLog = s.cvLog || []).push({ uid: uid, tplId: ins.tplId, y: s.date && s.date.y, m: s.date && s.date.m,
      kind: '办事', title: ins.title, body: rec.text, decide: rec.decide, outcome: rec.outcome });
    return rec;
  };
  /* 模拟/自动策略：按收件箱顺序亲自办到注意力耗尽，其余按策略处置。 */
  MC.handleInboxMonth = function (core, strategy, state) {
    var agenda = MC.buildAgenda(core, state || core.seatProfile || core.seatProfileId);
    var summary = { inbox: agenda.length, personal: 0, attentionUsed: 0, dispositions: {} };
    agenda.slice().forEach(function (matter) {
      if (['closed','failed','monitoring','implementing'].indexOf(matter.status) >= 0) return;
      var cost = MC.attentionCostOf(matter);
      var att = MC.attentionState(core);
      var canPersonal = matter.interrupt || cost <= att.remaining;
      /* delay 策略也先亲自选拖延方案耗注意力，剩余才暂缓，保留旧对照含义。 */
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
          var matterOptions = MC.optionsForMatter(matter);
          var option = matterOptions.filter(function (o) { return o.strategy === strategy; })[0] ||
            matterOptions[0];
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
          summary.personal += 1; summary.attentionUsed += cost;
          return;
        }
      }
      var actionProfile = state ? MC.profileForState(state) :
        core.seatProfile || MC.seatProfileFor(core.seatProfileId) || MC.SEAT_PROFILES['county-mca-chief'];
      var action = MC.defaultDisposition(actionProfile, strategy);
      var disposed = MC.disposeMatter(core, matter, action);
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
  ST.svc.gen.ensureYear = function (s) { return MC.monthlySupply(s); };
  ST.svc.gen.purge = function (s) { return MC.monthlySupply(s); };
  ST.svc.gen.reconcileOffice = function (s) { return MC.monthlySupply(s); };
  ST.svc.gen.deriveOdds = function () { return 1; };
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
      seedLine: profile.line, inboxSourceKind: 'emergency', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: Math.max(1, core.month || 1) + 1,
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
    recordRepetition(core, matter);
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
