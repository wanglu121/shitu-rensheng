/* ============================================================================
 * L2-services / punish.js —— 处分：档位施加 / 冻结 / 降级 / 期满解除
 * ----------------------------------------------------------------------------
 * 现行口径：六档处分，记过冻结晋升；降级独立，按实际后果定责任。
 * 配置：L0-config/powers.js
 * ----------------------------------------------------------------------------
 * 三条容易读错的地方（照录规格口径）：
 *   1. 撤职 / 开除 = 本局结束，**没有处分期**，periodYears 记 null；
 *   2. 「五年」用于科员无级可降时的替代限制；
 *   3. 绩效封顶与不涨薪**只施加于处分当年**；但「处分期内不得晋升、不得评优」覆盖整个处分期。
 * ----------------------------------------------------------------------------
 * 状态：s.punish[] 每条形如
 *   { key, name, i, y, m, periodYears, endY, endM, released, releasedY,
 *     releasedM, status, statusText, stampText, terminal, demoted, note }
 *   endY = y + periodYears（不含当年，即 y 年起算、到 y+periodYears 年 1 月解除）
 *   撤职/开除 terminal=true、无处分期，statusText/stampText 为「已终止职务」，
 *   不得标「处分期内」；其余期满解除写 releasedY/releasedM。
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

  /* 处分记录字段补齐（旧档只有 endY/released 时现算，不造新事实）：
   * 解除年月、当前状态与印章文案一处定口径，视图直接读。 */
  function normalizeRecord(s, p) {
    if (!p) return p;
    var L = levelOf(p.key);
    p.terminal = p.periodYears == null && !!(L && L.gameOver) ||
      p.key === 'dismiss' || p.key === 'expel';
    if (p.terminal) {
      p.periodYears = null; p.endY = null; p.endM = null;
      p.released = false; p.releasedY = null; p.releasedM = null;
      p.status = 'terminated';
      p.statusText = '已终止职务'; p.stampText = '已终止职务';
      return p;
    }
    if (p.periodYears != null && p.endY == null) p.endY = p.y + p.periodYears;
    p.endM = p.endY == null ? null : 1;
    if (p.released) {
      if (p.releasedY == null) p.releasedY = p.endY;
      if (p.releasedM == null) p.releasedM = 1;
      p.status = 'released';
      p.statusText = '已解除'; p.stampText = '已解除';
    } else if (p.endY != null && s && s.date && s.date.y >= p.endY) {
      /* 期满未走 releaseDue 的旧档读数：状态按已解除呈现，
       * released 标志仍由年结 releaseDue 落账。 */
      p.releasedY = p.endY; p.releasedM = 1;
      p.status = 'released';
      p.statusText = '已解除'; p.stampText = '已解除';
    } else {
      p.releasedY = null; p.releasedM = null;
      p.status = 'active';
      p.statusText = '处分期内'; p.stampText = '处分期内';
    }
    return p;
  }
  PUN.normalizeRecord = normalizeRecord;
  /* 已解除的记录也算存在（5.3 recordPermanent），但不再产生冻结与封顶 */
  PUN.records = function (s) {
    return (s.punish || []).map(function (p) { return normalizeRecord(s, p); });
  };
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
      var current = levelOf(all[i].key), previous = best && levelOf(best.key);
      if (!best || (current ? current.i : all[i].i) > (previous ? previous.i : best.i)) best = all[i];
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

    /* 科员无级可降 → 降级处分折算为五年限制。 */
    var clerk = cfg().demote.clerkNoLevel;
    var noLevel = (s.lv === 0);
    if (key === 'demote' && noLevel) periodYears = clerk.demoteYears;

    var rec = {
      key: key, name: L.name, i: L.i,
      y: y, m: m,
      periodYears: periodYears,
      endY: periodYears == null ? null : y + periodYears,
      endM: periodYears == null ? null : 1,
      released: false, releasedY: null, releasedM: null,
      terminal: !!L.gameOver,
      status: L.gameOver ? 'terminated' : 'active',
      statusText: L.gameOver ? '已终止职务' : '处分期内',
      stampText: L.gameOver ? '已终止职务' : '处分期内',
      demoted: false,
      fromReview: !!opts.fromReview,
      nature: opts.nature || null,
      evidenceIds: opts.evidenceIds || [],
      note: opts.note || L.note || ''
    };

    /* 独立降级处分；科员无级可降 → 折算为 5 年不得晋升。
     * 2026-11-09 定规：降级也是调动，玩家择 1 岗——处分事实立即入档，
     * 职级下降在择岗（offers.apply）落定后生效；有待择岗占道时排队，
     * 下月初由 engine.nextMonth 弹出。 */
    if (L.demote) {
      if (noLevel) {
        rec.demoted = false;
        rec.note = (rec.note ? rec.note + '；' : '') + '科员无级可降，处分期延长至 ' + periodYears + ' 年';
      } else {
        var target = ST.cfg.ranks.demoteLevel(s.lv, cfg().demote.steps);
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
          s.lv = s.post.lv = target;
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
    var placeName = (s.post && (s.post.placeName || s.post.regionName)) || s.placeName || '';
    var orgName = (placeName ? placeName : '') + '纪检监察机关';
    var bodyText = '经核查，' + (s.name || '当事人') + '存在' + (opts.note || L.note || '违纪问题') +
      '。依据有关规定，决定给予' + L.name + '处分' +
      (periodYears == null ? '。' : '，处分期' + periodYears + '年，自决定之日起计算，期满按程序解除。') +
      (rec.demoted ? '同时降一级，降级岗位按程序择定。' : '') +
      (opts.relNote ? opts.relNote + '。' : '');
    /* 文号年份 = 处分作出年份（公历），不是违纪发生年：y 是局内年序号，
     * 经 calendar 翻译（baseYear 起点，默认 2026）；旧写法硬编码 2025+y
     * 在非默认 baseYear 的局里会与任命文书年份对不上。 */
    var docYear = (ST.cfg.calendar && ST.cfg.calendar.yearOf)
      ? ST.cfg.calendar.yearOf(s) : ((s.baseYear || 2026) + y - 1);
    s.docs.push({
      y: y, m: m, kind: '处分',
      org: orgName, no: orgName + '〔' + docYear + '〕' + m + '号',
      title: '关于给予' + (s.name || '当事人') + L.name + '处分的决定',
      label: '【处分决定】', type: key,
      to: s.name || '', seal: orgName,
      body: bodyText, summary: summ
    });
    if (opts.relNote) rec.relNote = opts.relNote;

    /* 撤职 / 开除 → 本局结束。
     * 结局档位按 ending.js tiers 首命中（2.5）：
     *   开除且移送司法（双开，opts.transfer）→ 1「身陷囹圄」
     *   撤职（行政终局，未涉刑）→ 2「黯然去职」。
     * 行政定档最高到撤职，纯行政开除即撤职（wang 2026-12-22）；
     * 开除只由 resolveReview 的司法移送分支产生并带 transfer。
     * 赋档对象（含 name/phrase），L4-view endingCard() 直接读 e.name/e.phrase。 */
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
   * 线索台账供核查，不直接代替违规事实；定档取实际核实行为的主导性质。
   * 负值只减短期线索分，不删除事实。 */
  PUN.tagRisk = function (s, delta, nature, fact) {
    PUN.ensureEvidence(s);
    var v = Math.round(delta * 10) / 10;
    s.reviewRisk = Math.max(0, Math.min(100, (s.reviewRisk || 0) + v));
    if (v > 0) {
      s.riskLedger = s.riskLedger || {};
      var n = (s.riskLedger[nature] == null) ? 0 : s.riskLedger[nature];
      s.riskLedger[nature] = n + v;
    }
    if (fact) PUN.recordEvidence(s, Object.assign({}, fact, { nature: nature }), fact.uid, fact.note);
    return s.reviewRisk;
  };

  /* 待核线索不等于违纪。事实独立持久化，只有审结才能关闭；好事和自然漂移
   * 不会删掉收钱、造假、越权的历史。旧档只恢复明确记录的行为，不凭风险造罪。 */
  PUN.ensureEvidence = function (s) {
    if (Array.isArray(s.disciplineEvidence)) {
      s.disciplineEvidence.forEach(function (e) {
        if (e.amount !== undefined) return;
        var r = (s.cvLog || []).concat(s.monthEvents && s.monthEvents.done || []).filter(function (c) {
          return c.uid === e.uid;
        })[0];
        e.amount = Math.max(0, Math.round(r && ((r.discipline && r.discipline.amount) ||
          (r.d && r.d.illegal)) || 0));
        /* 旧版事件金额没有进入履历，但资产流水记录了受贿总额。仅在当月唯一
         * 涉腐事实时对应，避免把同一流水重复分摊给多项指控。 */
        if (!e.amount && e.nature === 'integrity' &&
            s.disciplineEvidence.filter(function (f) {
              return f.nature === 'integrity' && f.y === e.y && f.m === e.m;
            }).length === 1) {
          e.amount = (s.assetLog || []).reduce(function (n, l) {
            return n + (l.kind === 'bribe' && l.y === e.y && l.m === e.m ? l.amount || 0 : 0);
          }, 0);
        }
      });
      return s.disciplineEvidence;
    }
    s.disciplineEvidence = [];
    var lastPun = (s.punish || []).reduce(function (at, p) {
      return p.fromReview ? Math.max(at, p.y * 12 + p.m) : at;
    }, 0);
    (s.cvLog || []).forEach(function (c) {
      if (c.y * 12 + c.m <= lastPun) return;  /* 已经审结处分的旧行为不重办 */
      var d = c.discipline;
      if (!d && c.decide === 'improper') {
        var tpl = (ST.content.templates || []).filter(function (t) { return t.id === c.tplId; })[0];
        var opt = tpl && (tpl.opts || []).filter(function (o) {
          return o.decide === 'improper';
        })[0];
        var mods = opt && opt.mods || {};
        var nature = opt ? (mods.noViolation ? null : mods.corrupt ? 'integrity' : mods.overreach ? 'style' : 'duty')
          : ST.content.legacyDecisionNature && ST.content.legacyDecisionNature[c.tplId];
        if (nature) d = { nature:nature, points:nature === 'integrity' ? 12 : nature === 'style' ? 10 : 8,
          proven:true, mitigable:false };
      }
      if (d) PUN.recordEvidence(s, d, c.uid, c.body, { y: c.y, m: c.m });
    });
    var done = s.monthEvents && s.monthEvents.done || [];
    done.forEach(function (r) {
      if (r.d && r.d.discipline) PUN.recordEvidence(s, r.d.discipline, r.uid, r.text);
    });
    return s.disciplineEvidence;
  };

  PUN.recordEvidence = function (s, fact, uid, note, date) {
    var facts = PUN.ensureEvidence(s);
    uid = uid || 'fact:' + s.date.y + ':' + s.date.m + ':' + facts.length;
    if (facts.some(function (e) { return e.uid === uid; })) return null;
    date = date || s.date;
    var e = { uid: uid, y: date.y, m: date.m, nature: fact.nature || 'duty',
      points: Math.max(1, Math.min(100, Math.round((fact.points || 1) * 10) / 10)),
      proven: fact.proven === true, mitigable: fact.mitigable === true && fact.nature !== 'integrity',
      amount: fact.amount === undefined ? undefined : Math.max(0, Math.round(fact.amount || 0)),
      criminal: fact.criminal === true,
      status: 'pending', note: note || '' };
    if (fact.consequence) e.consequence = Object.assign({}, fact.consequence);
    facts.push(e);
    return e;
  };
  PUN.pendingEvidence = function (s) {
    return PUN.ensureEvidence(s).filter(function (e) { return e.status === 'pending' && e.proven; });
  };
  PUN.riskFloor = function (s) {
    var es = PUN.pendingEvidence(s);
    return es.length ? Math.min(100, (cfg().review.evidenceBaseRisk || 12) +
      es.reduce(function (n, e) { return n + e.points; }, 0)) : 0;
  };
  PUN.evidenceAge = function (s) {
    return PUN.pendingEvidence(s).reduce(function (age, e) {
      return Math.max(age, (s.date.y - e.y) * 12 + s.date.m - e.m);
    }, 0);
  };
  function reviewedFacts(s, rk) {
    var ids = rk && rk.evidenceIds;
    return PUN.pendingEvidence(s).filter(function (e) { return !ids || ids.indexOf(e.uid) >= 0; });
  }
  function factScore(facts) {
    return Math.min(100, (cfg().review.evidenceBandBase || 60) +
      facts.reduce(function (n, e) { return n + e.points; }, 0));
  }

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

  /* 无明确损失后果的违规，按事实情节点 × 行为性质 × 领导责任定档。
   * 一经触发就是最终结果，无申诉复核（5.6 appeal.stopsExecution=false 口径）。 */
  PUN.tierOf = function (s, risk, nature) {
    var P = cfg();
    var L = P.lines && P.lines.leadership;
    var isLeader = ST.svc.office ? ST.svc.office.describe(s).leader :
      s.post && ['chief', 'exec', 'deputy', 'inner', 'chair'].indexOf(s.post.kind) >= 0;
    /* 事实情节点 → 情节档：60 较轻 / 75 一般 / 85 较重 / 95 严重。 */
    var band = risk >= 95 ? 3 : (risk >= 85 ? 2 : (risk >= 75 ? 1 : 0));
    /* 领导线同一行为较非领导线上浮一档（5.2 lines.leadership.uplift）*/
    if (isLeader) band = Math.min(3, band + (L && L.uplift ? L.uplift : 1));
    nature = nature || PUN.dominantNature(s);
    var row = null;
    var rows = P.gradeMatrix || [];
    for (var i = 0; i < rows.length; i++) if (rows[i].key === nature) row = rows[i];
    if (!row) row = rows[0];
    var key = row.grades[band] || 'warn';
    /* 行政定档最高到撤职（纯行政开除即撤职）；司法资格独立由
     * 核实事实判定，达标时 resolveReview 升为开除+移送司法。 */
    var transfer = false;
    return { key: key, nature: nature, band: band, isLeader: isLeader, transfer: transfer };
  };

  /* 固定后果梯度不吃风险、职级或态度加档，也不凭事故原始损失归责。
   * c 只能由实际选择产生，含处置引起的新增损失与伤亡。 */
  PUN.consequenceKey = function (c) {
    if (!c) return null;
    var C = cfg().consequences;
    if (c.loss >= C.catastrophicLoss || c.deaths >= C.majorDeaths ||
        c.injuries >= C.majorInjuries) return 'dismiss';
    if (c.loss >= C.largeLoss || c.deaths > 0 || c.injuries > 0) return 'demote';
    if (c.loss > 0) return 'demerit';
    return c.kind === 'publicity' ? 'warn' : null;
  };
  PUN.disciplineOf = function (s, charge) {
    var best = null;
    charge.forEach(function (e) {
      var consequence = PUN.consequenceKey(e.consequence);
      var t = consequence ? { key: consequence, nature: e.nature, consequence: true,
        isLeader: false, transfer: false } : PUN.tierOf(s, factScore([e]), e.nature);
      if (!best || levelOf(t.key).i > levelOf(best.key).i) best = t;
    });
    if (!best) return null;
    /* 近三年同类再犯逐级加重，永久老处分仍留档但不无限上浮。 */
    var now = s.date.y * 12 + s.date.m, r = cfg().recidivism;
    var previous = (s.punish || []).filter(function (p) {
      return p.fromReview && p.nature === best.nature &&
        now - (p.y * 12 + p.m) <= r.windowYears * 12;
    });
    if (previous.length && best.key !== 'expel' && best.key !== 'dismiss') {
      var order = ['warn', 'demerit', 'major', 'demote', 'dismiss'];
      var at = order.indexOf(best.key);
      previous.forEach(function (p) { at = Math.max(at, order.indexOf(p.key)); });
      best.key = order[Math.min(order.length - 1, at + r.steps)];
      best.repeated = true;
    }
    return best;
  };
  PUN.consequenceNote = function (c) {
    if (!c) return '';
    var parts = [];
    if (c.loss) parts.push('新增财产损失' + (c.loss / 10000).toFixed(2) + '万元');
    if (c.deaths) parts.push(c.deaths + '人死亡');
    if (c.injuries) parts.push(c.injuries + '人重伤');
    return (c.description || '不当处置造成后果') + (parts.length ? '（' + parts.join('、') + '）' : '');
  };

  /* 立案核对实际行为记录；风险决定审查节奏，不能凭分数定罪。 */
  PUN.filingGate = function (s, rng) {
    /* 明确行为有可核对记录，审查就核实它；高风险与待核线索本身不能定罪。 */
    return PUN.pendingEvidence(s).length > 0;
  };

  /* 兼容旧公共入口：与弹窗共用核实、定档、结案，避免两套处分口径。 */
  PUN.fromReview = function (s) {
    if (s.over || s.pendingReview || !PUN.filingGate(s)) return null;
    s.pendingReview = PUN.makeReview(s);
    var before = (s.punish || []).length;
    PUN.resolveReview(s, 'partial');
    return (s.punish || []).length > before ? s.punish[s.punish.length - 1] : null;
  };

  /* ---------------- 审查流程（用户 2026-11-11）----------------
   * 口径：审查是**弹窗流程**不是静默结算——半年保底 + 职级阈值达线触发，
   * 不占用突发事件位（s.pendingReview，独立阻断）；来文按例行、牵连、
   * 线索核查区分，态度只影响司法刑期；无处分及六档处分均可发生
   * （无事/警告/记过/记大过/降级/撤职/开除）；撤职以下处分下达后
   * 廉洁风险值大幅降低（清账），审查与处分全程记录可查。 */
  var ATT_NAME = { refuse: '拒不交代', shift: '推卸责任', partial: '部分交代', full: '全部交代' };
  var ATT_NOTE = {
    refuse: '拒不交代，仍按核实事实处理',
    shift: '推卸责任，仍按核实事实处理',
    partial: '主动说明部分问题',
    full: '主动交代全部问题'
  };
  /* 处分下达后廉洁风险清账系数（「撤职以下处分后阈值大幅降低」——风险值大幅回落）。
   * 硬约束（用户 2026-11-11）：**不是所有处分都能清账**——
   *   · 撤职 / 开除：本局结束，档案封存，无清账概念（不在本表即不清）；
   *   · 警告 / 记过 / 记大过 / 降级：按档递减清账（越重清得越少）；
   *   · 无事：只算「线索淡去」（reviewRisk ×reviewRiskFade、risk ×routineRiskClear），不算清账。
   * 但无论结果如何，处分与审查记录全部入档（s.punish / s.reviewLog / docs），
   * 局终开新局前都可查；开新局即新档案。 */
  /* 系数真源在 L0-config/powers.js review.riskClear（2026-12-22 收拢） */
  function riskClearOf(key) { return (cfg().review.riskClear || {})[key]; }

  /* 审查清账同步扣 core 风险账（审计3）：attrs.risk 每月被
   * matterCore.syncAttrs 以 core.ledgers.risk 覆盖，只清 attrs
   * 等于没清。经 applyLedger 入账留痕，attrs 同步到清账后值；
   * 未审结事实的风险底线在 resolveReview 末尾统一抬回。 */
  function clearRisk(s, factor, reason) {
    if (!s.attrs || typeof s.attrs.risk !== 'number') return;
    var core = s.core2, MC = ST.svc.matterCore;
    var base = core && core.ledgers && typeof core.ledgers.risk === 'number' ?
      core.ledgers.risk : s.attrs.risk;
    var target = Math.round(base * factor * 10) / 10;
    if (core && core.ledgers && MC && MC.applyLedger && target !== base) {
      MC.applyLedger(core, { source: 'discipline-review-clear',
        reason: reason, effects: { risk: Math.round((target - base) * 10) / 10 } });
      target = core.ledgers.risk;
    }
    s.attrs.risk = target;
  }

  PUN.ATT_NAME = ATT_NAME;

  /* 累计尚未经过司法裁判的已核实涉腐所得；行政审结和退赃不删金额。
   * 旧档仅补回有独立金额记录的事实，不把资产异常或风险分当涉案金额。 */
  PUN.justiceFacts = function (s, charge) {
    var ids = charge.map(function (e) { return e.uid; });
    return PUN.ensureEvidence(s).filter(function (e) {
      return e.proven && !e.judicialHandled && e.status !== 'exempt' &&
        (e.status === 'handled' || ids.indexOf(e.uid) >= 0) &&
        (e.nature === 'integrity' || e.criminal);
    });
  };
  PUN.justiceOf = function (s, charge) {
    var es = PUN.justiceFacts(s, charge), J = cfg().justice;
    var amount = es.reduce(function (n, e) { return n + (e.amount || 0); }, 0);
    return { transfer: amount >= J.amountThreshold || es.some(function (e) { return e.criminal; }),
      amount: amount, facts: es };
  };
  function sentence(s, j, att, restitution) {
    var J = cfg().justice, b = J.sentenceBands[0];
    J.sentenceBands.forEach(function (x) { if (j.amount >= x.at) b = x; });
    var repeats = Math.max(0, j.facts.filter(function (e) { return e.amount > 0; }).length - 1);
    var base = b.baseMonths + Math.min(60, repeats * J.repeatMonths);
    var fullReturn = j.amount > 0 && restitution && restitution.voluntary &&
      restitution.totalPrincipal >= j.amount;
    var months = Math.max(b.floorMonths, Math.round(base *
      (att === 'full' ? J.fullFactor : 1) * (fullReturn ? J.restitutionFactor : 1)));
    return { amount: j.amount, baseMonths: base, months: months,
      confession: att === 'full', fullRestitution: !!fullReturn,
      returnedPrincipal: restitution ? restitution.totalPrincipal : 0,
      outstanding: restitution ? restitution.outstanding : j.amount,
      model: '游戏司法裁判模拟' };
  }

  /* 职级审查阈值：attrs.risk 达线 → 触发概率大幅提升 */
  PUN.reviewAtOf = function (s) {
    var RK = ST.cfg.effect && ST.cfg.effect.risk;
    if (!RK || !RK.reviewAt || !RK.reviewAt.length) return 999;
    var i = Math.max(0, Math.min(RK.reviewAt.length - 1, s.lv || 0));
    return RK.reviewAt[i];
  };

  /* 构造一次审查，锁定本次核查范围；后来发生的行为另行核查。 */
  PUN.makeReview = function (s) {
    var rel = null, pple = s.people || [];
    for (var j = 0; j < pple.length; j++) {
      if (pple[j] && pple[j].fallen) { rel = pple[j]; break; }
    }
    var facts = PUN.pendingEvidence(s);
    var kind = rel ? 'implicate' : facts.length || (s.reviewRisk || 0) >= cfg().review.evidenceBandBase ? 'evidence' : 'routine';
    /* 牵连审查发生 → 僚属名单里随机一人也被带走调查（先置灰显示，
     * 下次岗位变动名单换血后自动出新人——2026-11-20 用户口径） */
    if (kind === 'implicate' && ST.svc.people && ST.svc.people.peers) {
      var peers = ST.svc.people.peers(s);
      if (peers && peers.length) {
        /* 键带年月+牵连次数：旧键恒定，每次牵连审查都抽中名单
         * 同一序号的人（名单不变时永远同一人被带走）。 */
        s._implicateSeq = (s._implicateSeq || 0) + 1;
        var pr = ST.svc.rng.at(s.seed, 'implicate-peer|' +
          (s.date ? s.date.y + '-' + s.date.m : '') + '|' + s._implicateSeq);
        var pick = peers[pr.int(peers.length)];
        s.implicatedPeer = { name: pick.name, post: pick.post || '' };
      }
    }
    return {
      y: s.date.y, m: s.date.m,
      kind: kind,
      evidenceIds: facts.map(function (e) { return e.uid; }),
      relName: rel ? rel.name : null,
      relPost: rel ? (rel.post || rel.label || '') : ''
    };
  };

  /* 结算一次审查：att ∈ refuse/shift/partial/full。
   * 返回 { outcome:'none'|key, name, note }；无处分 outcome='none'。 */
  PUN.resolveReview = function (s, att, opts) {
    if (!s.pendingReview || s.over) return null;
    var rk = s.pendingReview;
    /* 审查发生即刷新保底计时（无论结果） */
    s._lastReviewAt = { y: s.date.y, m: s.date.m };
    s.pendingReview = null;
    var attK = ATT_NAME[att] ? att : 'partial';
    opts = opts || {};
    var outcome = 'none', name = '审查通过', note = '';

    var facts = reviewedFacts(s, rk);
    /* 有合理说明的轻微程序问题可免；受贿、造假、徇私不得靠全部交代抹掉事实。 */
    var exempt = facts.filter(function (e) {
      return attK === 'full' && e.mitigable && !PUN.consequenceKey(e.consequence) &&
        !e.criminal && e.nature !== 'integrity' && e.points <= 10;
    });
    var charge = facts.filter(function (e) { return exempt.indexOf(e) < 0; });
    var filed = charge.length > 0;
    var t = null;
    if (filed) {
      t = PUN.disciplineOf(s, charge);
    }

    var justice = filed ? PUN.justiceOf(s, charge) : null, judgment = null, restitution = null;
    if (justice && justice.amount > 0 && ST.svc.asset && ST.svc.asset.restitute) {
      restitution = ST.svc.asset.restitute(s, justice.amount, opts.restitute === true);
    }
    if (justice && justice.transfer) {
      /* 开除的唯一产生处：移送司法（双开）。 */
      t.key = 'expel'; t.transfer = true;
      judgment = sentence(s, justice, attK, restitution);
      justice.facts.forEach(function (e) { e.judicialHandled = true; });
    } else if (t && t.key === 'expel') {
      /* 钳制：无司法移送不得落开除，行政终局为撤职（防定档矩阵
       * 日后改动复活纯行政开除；现矩阵已无 expel 格）。 */
      t.key = 'dismiss'; t.transfer = false;
    }

    if (filed && t) {
      var gmap = cfg().gradeMatrix || [], natureName = '违纪';
      for (var i = 0; i < gmap.length; i++) if (gmap[i].key === t.nature) natureName = gmap[i].name;
      note = '核实' + charge.length + '项' + natureName + '违规事实' + (judgment ?
        '（达到游戏司法追责标准；' + ATT_NOTE[attK] + '）' : t.consequence ?
          '（按实际后果定档；' + ATT_NOTE[attK] + '）' : '（情节'
        + (['较轻', '一般', '较重', '特别严重'][t.band] || '一般')
        + (t.isLeader ? '，领导职务上浮一档' : '') + '；' + ATT_NOTE[attK] + '）');
      charge.forEach(function (e) { if (e.consequence) note += '；' + PUN.consequenceNote(e.consequence); });
      if (t.repeated) note += '；近三年同类再犯，加重一档';
      outcome = t.key;
      var L = levelOf(t.key);
      name = L ? L.name : t.key;
      if (judgment) {
        name = '双开·移送司法';
        note += '；累计核实涉案金额' + (justice.amount / 10000).toFixed(2) +
          '万元，双开并移送司法；司法裁判模拟：有期徒刑' + judgment.months +
          '个月' +
          (judgment.confession ? '（如实交代，已从宽）' : '') +
          (judgment.fullRestitution ? '（主动足额退赃，已从宽）' : '') +
          '；未退本金' + (judgment.outstanding / 10000).toFixed(2) + '万元';
      }
      var penalty = PUN.add(s, t.key, { fromReview: true, note: note, transfer: t.transfer,
        nature: t.nature, evidenceIds: charge.map(function (e) { return e.uid; }) });
      if (judgment) {
        penalty.judgment = judgment;
        s.over.judgment = judgment;
        s.docs.push({ y: s.date.y, m: s.date.m, kind: '司法',
          title: '司法裁判（游戏模拟）', summary: note });
      }
      /* 撤职以下处分下达 → 廉洁风险值大幅降低（清账） */
      var cf = riskClearOf(t.key);
      if (cf) clearRisk(s, cf, '审查处分下达清账：已核实事实结案，风险账按处分档位核减');
      facts.forEach(function (e) {
        e.status = exempt.indexOf(e) >= 0 ? 'exempt' : 'handled';
        e.closedAt = { y: s.date.y, m: s.date.m };
        e.outcome = e.status === 'exempt' ? 'none' : outcome;
      });
    } else {
      note = exempt.length ? '已核实' + exempt.length + '项轻微程序瑕疵，有合理说明且未涉不当利益，免予处分' :
        '核对记录及有关说明，未发现应予处分的违规事实';
      exempt.forEach(function (e) {
        e.status = 'exempt'; e.closedAt = { y: s.date.y, m: s.date.m }; e.outcome = 'none';
      });
      clearRisk(s, cfg().review.routineRiskClear, '审查通过清账：未发现应予处分事实，风险账小幅核减');
      if (!facts.length) {
        /* 无事实审查拉长例行间隔（审计3二选一选此项）：保底计时
         * 推后12个月，高风险无事实也不再反复弹窗；新事实出现时
         * 审查仍由事实年龄/概率触发，不受此冷却影响。 */
        var ny = s.date.y + Math.floor((s.date.m - 1 + 12) / 12);
        var nm = ((s.date.m - 1 + 12) % 12) + 1;
        s._lastReviewAt = { y: ny, m: nm };
      }
    }
    /* 本次已核实的线索结案；未纳入本次审查的实际违规保留，不被一并清账。 */
    var remaining = PUN.pendingEvidence(s);
    var fade = cfg().review.reviewRiskFade;
    s.reviewRisk = remaining.length ?
      Math.max(cfg().review.reviewRiskRemainingFloor, Math.round((s.reviewRisk || 0) * fade * 10) / 10) :
      filed ? 0 : Math.round((s.reviewRisk || 0) * fade * 10) / 10;
    var closedNatures = {};
    facts.forEach(function (e) { if (e.status !== 'pending') closedNatures[e.nature] = true; });
    Object.keys(closedNatures).forEach(function (n) {
      if (!remaining.some(function (e) { return e.nature === n; })) PUN.clearNature(s, n);
    });
    if (s.attrs) {
      var floor = PUN.riskFloor(s);
      if ((s.attrs.risk || 0) < floor) {
        var core2 = s.core2, MC2 = ST.svc.matterCore;
        if (core2 && core2.ledgers && MC2 && MC2.applyLedger &&
            core2.ledgers.risk < floor)
          MC2.applyLedger(core2, { source: 'discipline-review-floor',
            reason: '未审结违规事实风险底线：风险账抬至底线',
            effects: { risk: Math.round((floor - core2.ledgers.risk) * 10) / 10 } });
        s.attrs.risk = core2 && core2.ledgers ?
          Math.max(core2.ledgers.risk, floor) : floor;
      }
      /* 与 syncAttrs 的 reviewRisk 差额逻辑对齐，防已清风险复活：
       * excess 按清账后 reviewRisk 与风险账的差额重定，不留旧增量。 */
      if (s.core2) {
        s.core2.lastSyncedReviewRisk = s.reviewRisk || 0;
        s.core2.reviewExcess = Math.max(0,
          (s.reviewRisk || 0) - ((s.core2.ledgers && s.core2.ledgers.risk) || 0));
        s.core2.reviewExcessMonth = s.core2.month;
      }
    }
    if (exempt.length && filed) note += '；另' + exempt.length + '项有合理说明的轻微程序瑕疵免予处分';

    /* 审查记录（晋升页「处分记录」可查） */
    s.reviewLog = s.reviewLog || [];
    s.reviewLog.push({
      y: s.date.y, m: s.date.m,
      kind: rk.kind, relName: rk.relName || null,
      att: attK, attName: ATT_NAME[attK],
      outcome: outcome, name: name, note: note,
      evidenceIds: facts.map(function (e) { return e.uid; }), exemptCount: exempt.length,
      judgment: judgment, restitution: restitution
    });
    s.docs = s.docs || [];
    s.docs.push({
      y: s.date.y, m: s.date.m, kind: '审查',
      title: outcome === 'none' ? '审查通过' : ('审查·' + name),
      summary: (rk.kind === 'implicate' ? ('因' + (rk.relName || '关系人') + '案件被牵连审查')
        : rk.kind === 'routine' ? '组织开展例行核查，要求说明有关情况' :
          '组织根据有关线索对你发起审查') + '；' + note
    });
    return { outcome: outcome, key: outcome, name: name, note: note, exemptCount: exempt.length,
      judgment: judgment, restitution: restitution };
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
      normalizeRecord(s, p);
      if (p.terminal || p.released || p.endY == null) return;
      if (y >= p.endY) {
        p.released = true;
        p.releasedY = p.endY; p.releasedM = 1;
        p.status = 'released';
        p.statusText = '已解除'; p.stampText = '已解除';
        out.push(p);
      }
    });
    return out;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
