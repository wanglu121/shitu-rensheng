/* ============================================================================
 * L2-services / punish.js —— 处分：档位施加 / 冻结 / 降级 / 期满解除
 * ----------------------------------------------------------------------------
 * 规格来源：5.1（五档）、5.2（定档矩阵）、5.3（处分期与解除）、5.4（降级）、5.7（可编辑参数）
 * 配置：L0-config/powers.js
 * ----------------------------------------------------------------------------
 * 三条容易读错的地方（照录规格口径）：
 *   1. 撤职 / 开除 = 本局结束，**没有处分期**，periodYears 记 null；
 *   2. 「五年」不是开除的处分期，而是**科员无级可降**时记大过由 3 年延长至 5 年（5.4）；
 *   3. 绩效封顶与不涨薪**只施加于处分当年**；但「处分期内不得晋升、不得评优」覆盖整个处分期。
 * ----------------------------------------------------------------------------
 * 状态：s.punish[] 每条形如
 *   { key, name, i, y, m, periodYears, endY, released, demoted, fromReview, note }
 *   endY = y + periodYears（不含当年，即 y 年起算、到 y+periodYears 年 1 月解除）
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = ST.svc = ST.svc || {};
  var PUN = P.punish = {};

  function cfg() { return ST.cfg.powers; }

  function levelOf(key) {
    var L = cfg().levels;
    for (var i = 0; i < L.length; i++) if (L[i].key === key) return L[i];
    return null;
  }

  /* 已解除的记录也算存在（5.3 recordPermanent），但不再产生冻结与封顶 */
  PUN.records = function (s) { return (s.punish || []); };
  PUN.active = function (s) {
    var y = s.date.y;
    return (s.punish || []).filter(function (p) { return !p.released && p.y <= y && y < p.endY; });
  };
  /* 年结读取被考核年度的事实，不能因新年已经解除而抹去旧年度限制。 */
  function inYear(s, year) {
    if (year == null) return PUN.active(s);
    return (s.punish || []).filter(function (p) {
      return p.y <= year && p.endY != null && year < p.endY;
    });
  }

  /* 处分期内（不得晋升 / 不得评优）*/
  PUN.frozen = function (s) { return PUN.active(s).length > 0; };

  /* 最重档（用于结局判定与 S 的 f₇）*/
  PUN.heaviest = function (s) {
    var all = s.punish || [], best = null;
    for (var i = 0; i < all.length; i++) {
      if (!best || all[i].i > best.i) best = all[i];
    }
    return best;
  };

  /* 晋升等待年限：max(本级剩余层级年限, 剩余处分期年限)（5.3）*/
  PUN.waitYears = function (s) {
    var act = PUN.active(s);
    if (!act.length) return 0;
    var R = ST.cfg.ranks;
    var need = R.minYearsChain[s.lv];
    var E = ST.rt && ST.rt.engine;
    var tenure = E && E.getTenure ? E.getTenure(s, 'rank') : (s.lvYears || 0);
    var remainLevel = Math.max(0, (need || 0) - tenure);
    var remainPunish = 0;
    act.forEach(function (p) { remainPunish = Math.max(remainPunish, p.endY - s.date.y); });
    return Math.max(remainLevel, remainPunish);
  };

  /* 当年绩效封顶：'good' → 89 / 'pass' → 69（band 上沿减 1，保持左闭右开）*/
  PUN.perfCapScore = function (s, year) {
    var act = inYear(s, year), cap = null, y = year == null ? s.date.y : year;
    act.forEach(function (p) {
      var L = levelOf(p.key);
      if (!L) return;
      var capBand = p.y === y ? L.perfCap :
        L.canBeExcellent === false && cfg().freeze.noExcellentDuringPeriod ? 'good' : null;
      var b = ST.cfg.score.perf.bands[capBand];
      if (!b) return;
      var v = b[1] - 1;
      cap = (cap === null) ? v : Math.min(cap, v);
    });
    return cap;
  };

  /* 当年是否不涨薪（记过 / 记大过，且为处分当年）*/
  PUN.payFrozen = function (s, year) {
    var act = inYear(s, year), y = year == null ? s.date.y : year;
    for (var i = 0; i < act.length; i++) {
      if (act[i].y !== y) continue;
      var L = levelOf(act[i].key);
      if (L && L.payFreeze) return true;
    }
    return false;
  };

  /* ---------------- 施加处分 ---------------- */
  /* opts: { note, fromReview, relNote } */
  PUN.add = function (s, key, opts) {
    var L = levelOf(key);
    if (!L) return null;
    opts = opts || {};
    var y = s.date.y, m = s.date.m;
    var periodYears = L.periodYears;
    var pending = s.pendingOffer;
    if (pending && (pending.type === 'promote' || pending.type === 'reuse' ||
        (pending.list || []).some(function (c) { return c.lv > s.lv; }))) {
      s.pendingOffer = null;
      delete s._idleLvUp;
      delete s._nearRetirePlacing;
      opts.note = (opts.note ? opts.note + '；' : '') + '原待提拔或重用安排因处分取消';
    }

    /* 科员无级可降 → 记大过由 3 年延长至 5 年（5.4）*/
    var clerk = cfg().demote.clerkNoLevel;
    var noLevel = (s.lv === 0);
    if (key === 'major' && noLevel) periodYears = clerk.demoteYears;

    var rec = {
      key: key, name: L.name, i: L.i,
      y: y, m: m,
      periodYears: periodYears,
      endY: periodYears == null ? null : y + periodYears,
      released: false,
      demoted: false,
      fromReview: !!opts.fromReview,
      note: opts.note || L.note || ''
    };

    /* 降级：记大过同时降级（5.4）；科员无级可降 → 折算为 5 年不得晋升。
     * 2026-11-09 定规：降级也是调动，玩家择 1 岗——处分事实立即入档，
     * 职级下降在择岗（offers.apply）落定后生效；有待择岗占道时排队，
     * 下月初由 engine.nextMonth 弹出。 */
    if (L.demote) {
      if (noLevel) {
        rec.demoted = false;
        rec.note = (rec.note ? rec.note + '；' : '') + '科员无级可降，处分期延长至 ' + periodYears + ' 年';
      } else {
        var target = Math.max(0, s.lv - (cfg().demote.stepLevels || cfg().demote.steps || 1));
        rec.demoted = true;
        rec.demoteTo = target;
        var ENGr = ST.rt && ST.rt.engine;
        if (ST.svc.offers && ENGr && !s.pendingOffer && ST.svc.offers.makePending(s, 'demote')) {
          rec.note = (rec.note ? rec.note + '；' : '') + '降级岗位待择（1 选 1）';
        } else if (ST.svc.offers && ENGr && ENGr.queueDemote) {
          ENGr.queueDemote(s, '处分降级');
          rec.note = (rec.note ? rec.note + '；' : '') + '降级岗位待择（有待择岗未定，顺延弹出）';
        } else {
          /* 兜底：无择岗服务时直接降（与旧行为一致），职务一变补红头。
           * 免职（旧职）在改职级前抓快照，归档时在前；任职（降后新职）在后。 */
          var oldSnapP = ENGr && ENGr.postSnap ? ENGr.postSnap(s) : null;
          var oldLvP = s.lv;
          s.lv = target;
          /* 降级 = 层级发生变化 → 层级年限与岗位年限同时归零（用户 m02945 / 5.3）*/
          if (ENGr && ENGr.stampTenure) ENGr.stampTenure(s, 'rank');
          else { s.lvYears = 0; s.postYears = 0; }
          if (ST.cfg.ranks.byLv) s.post.title = ST.cfg.ranks.byLv(s.lv).name;
          /* 降级减薪（用户 2026-11-09 定口径）：兜底直改与择岗落地同口径 */
          if (ST.svc.salary && ST.svc.salary.onDemote) ST.svc.salary.onDemote(s, oldLvP, target);
          if (ENGr && ENGr.archiveDismissDocs) ENGr.archiveDismissDocs(s, oldSnapP, { reason: 'demote' });
          if (ENGr && ENGr.archiveRedDocs) ENGr.archiveRedDocs(s, 'demote');
        }
      }
    }

    s.punish = s.punish || [];
    s.punish.push(rec);
    s.docs = s.docs || [];
    var summ = (opts.note || '') + (rec.demoted ? '；同时降一级' : '');
    if (opts.relNote) summ += '；' + opts.relNote;
    s.docs.push({
      y: y, m: m, kind: '处分',
      title: L.name,
      summary: summ
    });
    if (opts.relNote) rec.relNote = opts.relNote;

    /* 撤职 / 开除 → 本局结束。
     * 结局档位按 ending.js tiers 首命中（2.5）：
     *   开除且移送司法（integrity/loyalty 的 expel 档带 transferJusticeOnExpel）→ 1「身陷囹圄」
     *   其余（撤职未涉刑）→ 2「黯然去职」。
     * 赋档对象（含 name/phrase），L4-view endingCard() 直接读 e.name/e.phrase。
     * transfer 由 fromReview 的 tierOf 结果经 opts 传入（行级 transferJusticeOnExpel 或全局开关）。 */
    if (L.gameOver) {
      var tiers = (ST.cfg.ending && ST.cfg.ending.tiers) || [];
      var tierKey = 'dismissed';
      if (key === 'expel' && opts.transfer) tierKey = 'jailed';
      var tier = null;
      for (var ti = 0; ti < tiers.length; ti++) {
        if (tiers[ti].key === tierKey) { tier = tiers[ti]; break; }
      }
      s.over = {
        reason: key === 'expel' ? 'expel' : 'dismiss',
        ending: tier
      };
      /* 撤职/开除也是职务变化：任命模板套不上（免职通知与任职通知是两种公文），
       * 按 2026-11-09 定做的《处分决定》模板补红头——单份、由有权机关作出；
       * 开除且移送司法的写明移送（2026-11-09 用户定做）。 */
      var ENGo = ST.rt && ST.rt.engine;
      if (ENGo && ENGo.archiveDismissDocs) {
        ENGo.archiveDismissDocs(s, ENGo.postSnap(s), {
          penalty: key === 'expel' ? 'expel' : 'dismiss',
          transfer: !!opts.transfer
        });
      }
    }
    return rec;
  };

  /* ---------------- 风险性质记账（m17568 定档算式）----------------
   * 每次风险增量按行为性质记入 s.riskLedger（廉政/作风/勤职），
   * 立案定档时取「积累最多」的性质走 gradeMatrix 对应行。
   * 各增量点调 PUN.tagRisk(s, delta, nature)；负值只减总分不动台账。 */
  PUN.tagRisk = function (s, delta, nature) {
    var v = Math.round(delta * 10) / 10;
    s.reviewRisk = Math.max(0, Math.min(100, (s.reviewRisk || 0) + v));
    if (v > 0) {
      s.riskLedger = s.riskLedger || {};
      var n = (s.riskLedger[nature] == null) ? 0 : s.riskLedger[nature];
      s.riskLedger[nature] = n + v;
    }
    return s.reviewRisk;
  };

  /* 主导性质：台账里积累最多的一类；全是零按默认「勤职类」（duty）。 */
  PUN.dominantNature = function (s) {
    var L = s.riskLedger, best = 'duty', bv = 0;
    if (L) for (var k in L) if (L[k] > bv) { bv = L[k]; best = k; }
    return best;
  };

  /* 主导性质立案后清零（审查把线索带走了），保留其它性质的残余台账 */
  PUN.clearNature = function (s, nature) {
    if (!s.riskLedger || !nature) return;
    s.riskLedger[nature] = 0;
  };

  /* 定档算式（m17568）：风险分档 × 行为性质 × 领导线上浮 × 累犯升级。
   * 一经触发就是最终结果，无申诉复核（5.6 appeal.stopsExecution=false 口径）。 */
  PUN.tierOf = function (s, risk) {
    var P = cfg();
    var L = P.lines && P.lines.leadership;
    var isLeader = ST.svc.office ? ST.svc.office.describe(s).leader :
      s.post && ['chief', 'exec', 'deputy', 'inner', 'chair'].indexOf(s.post.kind) >= 0;
    /* 风险 → 情节档：60 较轻 / 75 一般 / 85 较重 / 95 严重（5.2 情节程度 4 档）*/
    var band = risk >= 95 ? 3 : (risk >= 85 ? 2 : (risk >= 75 ? 1 : 0));
    /* 领导线同一行为较非领导线上浮一档（5.2 lines.leadership.uplift）*/
    if (isLeader) band = Math.min(3, band + (L && L.uplift ? L.uplift : 1));
    /* 廉政风险过高再上浮一档（2026-11-08，风险为累积型、越大越危险）：
     * 同样一笔线索，身上干净的人叫「工作失误」，账上一堆的人叫「顶风违纪」。
     * 这是「人脉广、场合多」的第二重代价 —— 出事的时候，没有人替你说话。 */
    var RK = ST.cfg.effect && ST.cfg.effect.risk;
    if (RK && typeof s.attrs.risk === 'number' && s.attrs.risk > RK.bandAt) {
      band = Math.min(3, band + 1);
    }
    var nature = PUN.dominantNature(s);
    var row = null;
    var rows = P.gradeMatrix || [];
    for (var i = 0; i < rows.length; i++) if (rows[i].key === nature) row = rows[i];
    if (!row) row = rows[0];
    var key = row.grades[band] || 'warn';
    /* 廉政/忠诚程序类落开除的一律同时移送司法（5.2 adjust.expelAutoTransferJustice）→ 结局落 1 档 */
    var transfer = key === 'expel' && !!(row.transferJusticeOnExpel || P.adjust && P.adjust.expelAutoTransferJustice);
    /* 累犯升级：此前已受过记大过（major），本次再落记大过 → 撤职。
     * 只有「第二次记大过」才升级，避免一生两次处分必被开除。 */
    if (key === 'major') {
      var hadMajor = (s.punish || []).some(function (p) { return p.key === 'major' || p.key === 'dismiss'; });
      if (hadMajor) key = 'dismiss';
    }
    return { key: key, nature: nature, band: band, isLeader: isLeader, transfer: transfer };
  };

  /* 立案门槛（分档）：
   *   风险 < 60       不立案（低于立案线，线索自然衰减）
   *   60 ≤ 风险 < 80 立案概率 = (风险-60)/20 × 0.6，掷骰（证据坐实层）
   *   风险 ≥ 80      必然立案
   * 掷骰用确定性 RNG（rng.stream 'punish' 流），可复现。 */
  PUN.filingGate = function (s, rng) {
    var risk = s.reviewRisk || 0;
    if (risk < 60) return false;
    if (risk >= 80) return true;
    var p = (risk - 60) / 20 * 0.6;
    return rng.next() < p;
  };

  /* 由审查风险触发（5.5）：立案（掷骰证据坐实层）→ 定档（确定性映射）→ 处分。
   * 一经触发就是最终结果（无申诉复核，m17568 口径）。 */
  PUN.fromReview = function (s) {
    if ((s.reviewRisk || 0) < 60) return null;
    /* 已在处分期内不再叠加：一次审查给出的是一个处分，不是一个「续杯」 */
    if (PUN.active(s).length) return null;
    var rng = ST.svc.rng.stream(s, 'punish');
    if (!PUN.filingGate(s, rng)) return null;
    var t = PUN.tierOf(s, s.reviewRisk);
    var natureName = '违纪';
    var gmap = cfg().gradeMatrix || [];
    for (var i = 0; i < gmap.length; i++) if (gmap[i].key === t.nature) natureName = gmap[i].name;
    var note = '审查发现' + natureName + '类问题（风险 ' + Math.round(s.reviewRisk)
      + '，情节' + (['较轻', '一般', '较重', '特别严重'][t.band] || '一般') + (t.isLeader ? '，领导职务上浮一档' : '') + '）';
    /* 关联关键人物：落马支线——有已落马的关系人且性质为廉政类或风险≥85，文书点名（m17593） */
    var relNote = '';
    var pple = s.people || [];
    for (var j = 0; j < pple.length; j++) {
      var pp = pple[j];
      if (pp && pp.fallen && (t.nature === 'integrity' || s.reviewRisk >= 85)) {
        relNote = '与你共事多年的' + pp.name + '（原' + (pp.post || pp.label || pp.label) + '）案牵涉其中';
        break;
      }
    }
    /* 累犯升级已在 tierOf 内处理（hadMajor+major→dismiss） */
    var rec = PUN.add(s, t.key, { fromReview: true, note: note, relNote: relNote, transfer: t.transfer });
    /* 审查把线索「带走」了：主导性质清零，风险清零，残余台账自然衰减 */
    if (rec) {
      s.reviewRisk = 0;
      PUN.clearNature(s, t.nature);
    }
    return rec;
  };

  /* ---------------- 审查流程（用户 2026-11-11）----------------
   * 口径：审查是**弹窗流程**不是静默结算——半年保底 + 职级阈值达线触发，
   * 不占用突发事件位（s.pendingReview，独立阻断）；来文两种表述
   * （被人牵连 / 上级凭证据发起），四档态度影响定档；结果六档
   * （无事/警告/记过/记大过/撤职/开除）；撤职以下处分下达后
   * 廉洁风险值大幅降低（清账），审查与处分全程记录可查。 */
  var ATT_BAND = { full: -1, partial: 0, shift: 1, refuse: 1 };   /* 态度 → 定档修正 */
  var ATT_NAME = { refuse: '拒不交代', shift: '推卸责任', partial: '部分交代', full: '全部交代' };
  var ATT_NOTE = {
    refuse: '拒不交代，被认定对抗组织审查',
    shift: '推卸责任、避重就轻，被从严认定',
    partial: '主动说明部分问题',
    full: '主动交代全部问题'
  };
  /* 处分下达后廉洁风险清账系数（「撤职以下处分后阈值大幅降低」——风险值大幅回落）。
   * 硬约束（用户 2026-11-11）：**不是所有处分都能清账**——
   *   · 撤职 / 开除：本局结束，档案封存，无清账概念（不在本表即不清）；
   *   · 警告 / 记过 / 记大过：按档递减清账（越重清得越少）；
   *   · 无事：只算「线索淡去」（reviewRisk ×0.4、risk ×0.9），不算清账。
   * 但无论结果如何，处分与审查记录全部入档（s.punish / s.reviewLog / docs），
   * 局终开新局前都可查；开新局即新档案。 */
  var RISK_CLEAR = { warn: 0.60, demerit: 0.55, major: 0.50 };

  PUN.ATT_NAME = ATT_NAME;

  /* 职级审查阈值：attrs.risk 达线 → 触发概率大幅提升 */
  PUN.reviewAtOf = function (s) {
    var RK = ST.cfg.effect && ST.cfg.effect.risk;
    if (!RK || !RK.reviewAt || !RK.reviewAt.length) return 999;
    var i = Math.max(0, Math.min(RK.reviewAt.length - 1, s.lv || 0));
    return RK.reviewAt[i];
  };

  /* 构造一次审查：kind implicate 被人牵连 / evidence 上级凭证据发起 */
  PUN.makeReview = function (s) {
    var rel = null, pple = s.people || [];
    for (var j = 0; j < pple.length; j++) {
      if (pple[j] && pple[j].fallen) { rel = pple[j]; break; }
    }
    var kind = rel ? 'implicate' : 'evidence';
    /* 牵连审查发生 → 僚属名单里随机一人也被带走调查（先置灰显示，
     * 下次岗位变动名单换血后自动出新人——2026-11-20 用户口径） */
    if (kind === 'implicate' && ST.svc.people && ST.svc.people.peers) {
      var peers = ST.svc.people.peers(s);
      if (peers && peers.length) {
        var pr = ST.svc.rng.at(s.seed, 'implicate-peer');
        var pick = peers[pr.int(peers.length)];
        s.implicatedPeer = { name: pick.name, post: pick.post || '' };
      }
    }
    return {
      y: s.date.y, m: s.date.m,
      kind: kind,
      relName: rel ? rel.name : null,
      relPost: rel ? (rel.post || rel.label || '') : ''
    };
  };

  /* 结算一次审查：att ∈ refuse/shift/partial/full。
   * 返回 { outcome:'none'|key, name, note }；无处分 outcome='none'。 */
  PUN.resolveReview = function (s, att) {
    if (!s.pendingReview || s.over) return null;
    var rng = ST.svc.rng.stream(s, 'punish');
    var rk = s.pendingReview;
    /* 审查发生即刷新保底计时（无论结果） */
    s._lastReviewAt = { y: s.date.y, m: s.date.m };
    s.pendingReview = null;
    var attK = ATT_NAME[att] ? att : 'partial';
    var adj = ATT_BAND[attK] || 0;
    var outcome = 'none', name = '审查通过', note = '';

    /* 证据坐实层：reviewRisk 60/80 立案门槛（与 fromReview 同一掷骰流） */
    var filed = PUN.filingGate(s, rng);
    var t = null;
    if (filed) {
      t = PUN.tierOf(s, s.reviewRisk);
      t.band = Math.max(-1, Math.min(3, t.band + adj));
      if (t.band < 0) { filed = false; t = null; }   /* 坦白从宽：轻情节+全部交代 → 无事 */
      else {
        /* 态度修正了 band，必须按修正后的档重新映射处分档位
         * （tierOf 返回的 key 是按原 band 算的，不能直接用） */
        var rowsG = cfg().gradeMatrix || [], rowG = null;
        for (var gi = 0; gi < rowsG.length; gi++) if (rowsG[gi].key === t.nature) rowG = rowsG[gi];
        if (!rowG) rowG = rowsG[0];
        t.key = rowG.grades[t.band] || 'warn';
        t.transfer = t.key === 'expel' && !!(rowG.transferJusticeOnExpel ||
          (cfg().adjust && cfg().adjust.expelAutoTransferJustice));
      }
    }

    if (filed && t) {
      var gmap = cfg().gradeMatrix || [], natureName = '违纪';
      for (var i = 0; i < gmap.length; i++) if (gmap[i].key === t.nature) natureName = gmap[i].name;
      note = '审查认定' + natureName + '类问题（情节'
        + (['较轻', '一般', '较重', '特别严重'][t.band] || '一般')
        + (t.isLeader ? '，领导职务上浮一档' : '') + '；' + ATT_NOTE[attK] + '）';
      outcome = t.key;
      var L = levelOf(t.key);
      name = L ? L.name : t.key;
      var rec = PUN.add(s, t.key, { fromReview: true, note: note, transfer: t.transfer });
      /* 撤职以下处分下达 → 廉洁风险值大幅降低（清账） */
      var cf = RISK_CLEAR[t.key];
      if (cf && typeof s.attrs.risk === 'number') s.attrs.risk = Math.round(s.attrs.risk * cf * 10) / 10;
      s.reviewRisk = 0;
      PUN.clearNature(s, t.nature);
    } else {
      /* 无事：线索带走一半，风险轻微回落 */
      note = ATT_NOTE[attK] + '，未发现违纪事实';
      s.reviewRisk = Math.round((s.reviewRisk || 0) * 0.4 * 10) / 10;
      if (typeof s.attrs.risk === 'number') s.attrs.risk = Math.round(s.attrs.risk * 0.9 * 10) / 10;
    }

    /* 审查记录（晋升页「处分记录」可查） */
    s.reviewLog = s.reviewLog || [];
    s.reviewLog.push({
      y: s.date.y, m: s.date.m,
      kind: rk.kind, relName: rk.relName || null,
      att: attK, attName: ATT_NAME[attK],
      outcome: outcome, name: name
    });
    s.docs = s.docs || [];
    s.docs.push({
      y: s.date.y, m: s.date.m, kind: '审查',
      title: outcome === 'none' ? '审查通过' : ('审查·' + name),
      summary: (rk.kind === 'implicate' ? ('因' + (rk.relName || '关系人') + '案件被牵连审查')
        : '上级根据有关证据对你发起审查') + '；' + note
    });
    return { outcome: outcome, key: outcome, name: name, note: note };
  };

  /* 风险的自然衰减：没有新的违纪线索时，往年的事会慢慢过去（5.x 未给数值，属实现口径） */
  PUN.decayRisk = function (s, perYear) {
    var d = typeof perYear === 'number' ? perYear : 5;
    s.reviewRisk = Math.max(0, (s.reviewRisk || 0) - d);
    return s.reviewRisk;
  };

  /* 每年 1 月检查期满解除（5.3 releaseAuto）*/
  PUN.releaseDue = function (s) {
    var y = s.date.y, out = [];
    (s.punish || []).forEach(function (p) {
      if (p.released || p.endY == null) return;
      if (y >= p.endY) { p.released = true; p.releasedY = y; out.push(p); }
    });
    return out;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
