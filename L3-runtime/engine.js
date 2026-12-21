/* ============================================================================
 * L3-runtime / engine.js —— 时钟推进
 * ----------------------------------------------------------------------------
 * 职责边界（DEV-PLAN §8）：本层只负责「什么时候该发生什么」，
 * 具体算数值交给 L2-services，渲染交给 L4-view。
 *
 * 已实现：开局、月推进、年结（绩效结算与不合格处置、治理成效折政绩、处分解除）、
 * 人事考察窗（逐月随机、每年最多两次）、审查触发、事件投放、到龄退休结束。
 * 代码里的 `// [M1]` `// [M2]` 是当初的扩展点标记，保留作索引。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var R = ST.rt = ST.rt || {};
  var E = R.engine = {};
  var RP = ST.content.report;

  /* 月度属性回归的中性目标。M0 规划原写死 50，但开局 rep/sub 落在 55~65，
   * 中性值只有 50 会让「好好办事(pass/good)」的僚属持续被往 50 拽，
   * 出现「越努力升职、僚属越跌」的缺陷（2026-11-16 数值诊断）。抬到 60 后，
   * pass/good 稳态回到开局水平附近；great/poor 仍净跌，保留取舍张力。 */
  E.NEUTRAL_ATTR = 60;

  function cfg() { return ST.cfg; }

  /* ---------------- 开局 ---------------- */
  E.newRun = function (seed, opt) {
    opt = opt || {};
    var M = ST.model, name;

    if (!seed && seed !== 0) seed = (Date.now() & 0x7fffffff) >>> 0;
    seed = seed >>> 0;

    var s = M.create(seed, opt);

    /* 联动链（M2-x）：已推进到哪一环 { nodeId: {tier, at, linkId} }，随存档走 */
    s.linkState = s.linkState || {};

    /* 随机子流：世界（人名/地名）与它绑定，保证同 seed 同名同地 */
    s.rng = {};
    var rw = ST.svc.rng.stream(s, 'world');
    s.name = name = ST.content.personName(rw);
    if (ST.svc.postpath) ST.svc.postpath.init(s, ST.svc.rng.stream(s, 'world2'));
    /* 2.2 入职分配：四层岗位池 + 上手度加权；玩家可重摇至多 5 次 */
    if (ST.svc.entry) {
      ST.svc.entry.roll(s, ST.svc.rng.stream(s, 'entry'));
    } else {
      s.post.place = '岳湾省·随云县';
      s.post.deptName = '县人民政府办公室';
      s.post.title = cfg().ranks.byLv(s.lv).name;
    }

    /* 初始四项属性轻微随机（政绩从 0 起算，其余按 3.1 给出的人物属性区间） */
    s.attrs.rep = 55 + ST.svc.rng.stream(s, 'world').int(11);   // 55~65
    s.attrs.sub = 55 + ST.svc.rng.stream(s, 'world').int(11);
    s.attrs.net = 25 + ST.svc.rng.stream(s, 'world').int(11);
    /* D 工程：圈子开局窄（10~15）——风险基线只读圈子，新人基线贴 14 */
    s.attrs.circle = 10 + ST.svc.rng.stream(s, 'world').int(6);
    s.attrs.health = 90;


    /* 薪酬：入职时按单位层级锚定月薪基数、抽地区经济档（4.3）。
     * 用户 m20265：`entry.roll` 已用 'pay' 流算过一次，这里若再算会把岗位与薪资/收支
     * 拧成两套随机（重摇后更明显），所以只在还没算过时兜底。 */
    if (ST.svc.salary && !(s.pay && s.pay.base)) {
      ST.svc.salary.init(s, ST.svc.rng.stream(s, 'world'));
    }

    /* A5 两轴（3.4.6 P0175）：风味轴 + 发展档成因轴，与地名同源、同种子可复现 */
    if (ST.svc.worldaxis) {
      s.worldAxis = ST.svc.worldaxis.derive(seed, (s.post && s.post.band) || 'county',
        (s.pay && s.pay.region) || 'T2');
    }

    /* 3.1.3 关键人物（P0074/P0078）：开局按种子流建 3~5 名具名关系人 */
    if (ST.svc.people) ST.svc.people.init(s);

    /* 面板初值：按层级取 initByLevel 区间内的随机点（M1 再乘 panelCoef） */
    initPanels(s);
    if (ST.svc.panel) ST.svc.panel.snapshot(s);

    /* M1：岗位类型与年度累加器 */
    s.post.kind = postKindFor(s, 0);
    settleExec(s);
    /* #297 职位含量错配收口：开局岗位核心度按部门四档查表（deptCore），
     * 不再随机抽档——组织/政法/发改等要害部门 1.00、政策研究室 0.25，
     * 与候选岗（candidate/sysCandidate）同源同口径。 */
    s.post.core = (ST.svc.postpath && ST.svc.postpath.deptCore)
      ? ST.svc.postpath.deptCore(s.post.deptName, s.post.band) : pickCore(s);
    s.lvYears = 0;
    s.stayFix = 0;
    s.lastPromoMonth = 0;
    s.lastMoveMonth = 0;
    s._pwAttempts = 0;
    ST.svc.perf.resetYear(s);
    if (ST.svc.matterCore) ST.svc.matterCore.init(s);

    /* 事件更新机制（用户 2026-11-14）：开局岗位生成后先建 1 年事件实例，
     * 再投放本月 8 件事。重摇/改选岗位走 entry.resyncLine 的同款重建。 */
    if (ST.svc.gen && ST.svc.gen.ensureYear) ST.svc.gen.ensureYear(s, true);
    refreshEvents(s);
    archiveEntryDoc(s);

    return s;
  };

  /* 初始入职任命归档：开局即有一纸任命文件进档案；重摇换岗时
   * 替换旧入职文书（entry 标记），不叠加、不留过期岗位文书。 */
  function archiveEntryDoc(s) {
    if (!s || !s.post) return null;
    var p = s.post;
    var org = (p.org && p.org.top) || p.deptName || '';
    /* 系统口 deptName 是简称（人民法院），发文机关补辖区全称，
     * 内设机构（org.mid）不进发文机关。 */
    if (ST.svc.postpath && ST.svc.postpath.orgPath) {
      try {
        var full = ST.svc.postpath.orgPath({ post: p, lv: s.lv, seed: s.seed }) || '';
        var mid = p.org && p.org.mid;
        if (mid && full.slice(-mid.length) === mid) full = full.slice(0, -mid.length);
        if (full.length > org.length) org = full;
      } catch (e) { /* 简称兜底 */ }
    }
    var disp = ST.svc.postpath && ST.svc.postpath.display
      ? ST.svc.postpath.display(s) : (org + (p.title || ''));
    var year = ST.cfg.calendar && ST.cfg.calendar.yearOf
      ? ST.cfg.calendar.yearOf(s) : ((s.baseYear || 2026) + ((s.date && s.date.y) || 1) - 1);
    var body = '经研究决定，分配' + (s.name || '') + '同志到' + disp + '工作。';
    var doc = {
      y: (s.date && s.date.y) || 1, m: (s.date && s.date.m) || 1,
      kind: '任免', entry: true,
      title: '关于' + (s.name || '') + '同志入职任命的通知',
      no: '', org: org, body: body,
      dateText: year + '年' + (((s.date && s.date.m) || 1)) + '月',
      to: org ? org + '各科室：' : '',
      label: '【入职任命文件】', type: 'entry',
      seal: org ? org + '（印章）' : '',
      summary: org + ' · 入职任命：' + disp,
      text: org + '　' + body
    };
    s.docs = (s.docs || []).filter(function (d) { return !d.entry; });
    s.docs.unshift(doc);
    return doc;
  }
  E.archiveEntryDoc = archiveEntryDoc;

  /* 9 格政府面板初值。层级 → 区间；无区间时退回 init。
   * 一致性口径（用户 m05026）：GDP 为锚 → 财政收入按 gdpShare 推得并夹到本级区间 →
   * 债务余额按 debtToBudget 推得并夹到本级区间，避免各格独立取样出现
   * 「GDP 100 亿、财政收入 40 亿、债务 0.5 亿」这类互相矛盾的组合。
   * #面板地域化（2026-11-25 用户反馈「欠发达省 GDP 10 几万亿、欠发达市近万亿」）：
   * 旧实现只按层级区间采样、从不应用 econ.regionCoef 地域系数——欠发达（T3）
   * 与发达（T1）同区间取值，抽到高段即失真。现按「层级组 × 面板格 × 地域档」
   * 系数表缩放（econ.regionCoef.panelByBand）：T3 省 0.4~0.7 → 1.2~8.4 万亿、
   * T3 市 0.3~0.6 → 600~4800 亿；T1 市可达 2~4 倍（强市量级）；全国盘不缩放。 */
  function initPanels(s) {
    var P = cfg().panel;
    if (!P || !P.panels) return;
    var band = (s.post && s.post.band) || 'county';
    var rp = ST.svc.rng.stream(s, 'panel');

    var ECO = cfg().econ || {};
    var RCT = (ECO.regionCoef && ECO.regionCoef.panelByBand) || {};
    var rcT = (band === 'central') ? {}
      : (band === 'province') ? (RCT.provinceNational || {})
      : (RCT.townCountyCity || {});
    var region = (s.pay && s.pay.region) || 'T2';

    function coefOf(key) {
      var t = rcT[key];
      if (!t) return 1;
      var r = t[region];
      if (!r || r.length !== 2) return 1;
      return (r[0] === r[1]) ? r[0] : r[0] + rp.next() * (r[1] - r[0]);
    }
    function pick(p) {
      var r = p.initByLevel && p.initByLevel[band];
      if (r && r.length === 2) return (r[0] + rp.next() * (r[1] - r[0])) * coefOf(p.key);
      return typeof p.init === 'number' ? p.init : 60;
    }
    function clampTo(p, v) {
      /* 只按面板全局 min/max 夹取——层级区间是 T2 基准，T1/T3 缩放后越出
       * 基准区间是设计内结果（强市 3 万亿 / 欠发达县 30 亿财政），
       * 不得按基准区间夹回，否则地域化失效（T3 全被抬回下限）。 */
      if (typeof p.max === 'number' && v > p.max) v = p.max;
      if (typeof p.min === 'number' && v < p.min) v = p.min;
      return Math.round(v * 100) / 100;
    }
    function byKey(k) {
      for (var i = 0; i < P.panels.length; i++) if (P.panels[i].key === k) return P.panels[i];
      return null;
    }

    var gdpP = byKey('gdp'), budgetP = byKey('budget'), debtP = byKey('debt');
    var gdpV = (typeof s.panels.gdp === 'number') ? s.panels.gdp : pick(gdpP);

    P.panels.forEach(function (p) {
      if (typeof s.panels[p.key] === 'number') return;   // 已有值（读档/调试）不覆盖
      var v;
      if (p.key === 'gdp') {
        v = gdpV;
      } else if (p.key === 'budget' && (p.gdpShare || p.gdpShareByBand)) {
        var sh = (p.gdpShareByBand && p.gdpShareByBand[band]) || p.gdpShare || [0.06, 0.12];
        v = gdpV * (sh[0] + rp.next() * (sh[1] - sh[0]));
      } else if (p.key === 'debt' && p.debtToBudget && typeof s.panels.budget === 'number') {
        v = s.panels.budget * (p.debtToBudget[0] + rp.next() * (p.debtToBudget[1] - p.debtToBudget[0]));
      } else {
        v = pick(p);
      }
      s.panels[p.key] = clampTo(p, v);
    });
    s.panelsBand = band;   /* 面板当前按哪个层级取的（对账用，见 normalizePanels） */
  }

  /* 换层级/换辖区后重算面板初值（3.4.3：初值＝本级基准）。
   * force=true 时清空旧值重取；否则沿用 initPanels 的「已有值不覆盖」。 */
  E.reinitPanels = function (s, force) {
    if (force && s.panels) {
      Object.keys(s.panels).forEach(function (k) { delete s.panels[k]; });
    }
    initPanels(s);
    if (ST.svc.panel && ST.svc.panel.snapshot) ST.svc.panel.snapshot(s);
    /* 新辖区不能和旧辖区的年度基线比较增长率。 */
    if (force) s.panelY0 = null;
    return s.panels;
  };

  /* 辖区面板与层级对账（用户 2026-11-14：县里挂着市级面板，GDP 8808 亿）。
   * 旧版「重摇入职岗」只换 s.post 不重取面板，市直摇到县直后面板仍是市级
   * 量级（GDP 数千亿、人口数百万）。读档时在这里对账：
   *   · 人口是判别锚——面板派生里人口相对开局最多 ±8%，越出本级区间
   *     1.3 倍（或低于 0.4 倍）即可断定整套面板是别的层级量级 → 整体重取；
   *   · GDP 只拦极端越界（>本级上界 12 倍），避免误伤「办得实、三十年翻几倍」
   *     的正常成长档（设计口径：全程优秀约 2.5~9 倍）。
   * 重取走 reinitPanels(force)，九格连同财政/债务按本级一致性口径一起重取。 */
  E.normalizePanels = function (s) {
    if (!s || !s.panels || !s.post) return s.panels;
    var P = cfg().panel;
    if (!P || !P.panels) return s.panels;
    var band = s.post.band || 'county';
    function rangeOf(key) {
      for (var i = 0; i < P.panels.length; i++) {
        if (P.panels[i].key === key) {
          var r = P.panels[i].initByLevel && P.panels[i].initByLevel[band];
          return (r && r.length === 2) ? r : null;
        }
      }
      return null;
    }
    function outOf(v, r, hiK, loK) {
      if (typeof v !== 'number' || !isFinite(v)) return false;
      return (v > r[1] * hiK) || (v < r[0] * loK);
    }
    var popR = rangeOf('pop'), gdpR = rangeOf('gdp');
    var stale = (popR && outOf(s.panels.pop, popR, 1.3, 0.4)) ||
                (gdpR && outOf(s.panels.gdp, gdpR, 12, 0.2));
    return stale ? E.reinitPanels(s, true) : s.panels;
  };

  /* ---------------- 时间标签（真实年月，用户 2026-11-11）----------------
   * 只改显示口径；任期仍走下面的 stats.months 月轴，与年号完全解耦。 */
  E.monthLabel = function (s) {
    var C = cfg().calendar;
    return C ? C.monthLabel(s) : (s.date.y + '年' + s.date.m + '月');
  };
  E.yearLabel = function (s) {
    var C = cfg().calendar;
    return C ? C.yearLabel(s) : (s.date.y + '年');
  };

  /* 动态计算年限：废弃 lvYears/postYears 计数器，改用总月数差值 (m01670) */
  E.getTenure = function (s, type) {
    var totalMonths = s.stats.months || 0;
    if (type === 'rank') {
      /* 级别年限：当前总月数 - 上次晋升时的总月数 */
      var lastPromo = s.lastPromoMonth || 0;
      return Math.floor((totalMonths - lastPromo) / 12);
    }
    if (type === 'post') {
      /* 岗位年限：当前总月数 - 上次变岗时的总月数 */
      var lastMove = s.lastMoveMonth || 0;
      return Math.floor((totalMonths - lastMove) / 12);
    }
    return 0;
  };

  /* 年限锚点归零（用户 m02945 口径）：
   *   rank = 晋升/降级（层级发生变化）→ 层级年限与岗位年限同时归零；
   *   post = 同级重用/轮岗/换岗（层级不变）→ 只归零岗位年限，层级年限照算。
   * 唯一的真相是 stats.months 这条总月数轴，计数器 lvYears/postYears 只是兼容旧读数。 */
  E.stampTenure = function (s, kind) {
    var now = s.stats.months || 0;
    if (kind === 'rank') {
      s.lastPromoMonth = now;
      s.lastMoveMonth = now;
      s.lvYears = 0;
      s.postYears = 0;
    } else {
      s.lastMoveMonth = now;
      s.postYears = 0;
    }
  };
  /* 年限余月：显示「X 年 Y 月」。之前用 stats.months % 12 是总月数取模，会
   * 出现「层级 1 年 7 月」这种把全生涯月份算进来的错读数（用户 m02945）。 */
  E.tenureMonths = function (s, type) {
    var total = s.stats.months || 0;
    var base = (type === 'rank') ? (s.lastPromoMonth || 0) : (s.lastMoveMonth || 0);
    return Math.max(0, total - base) % 12;
  };

  /* 当前职级的退休年龄 */
  E.retireAge = function (s) {
    var r = cfg().ranks.byLv(s.lv);
    return r ? r.retireAge : 60;
  };
  E.preRetireAge = function (s) {
    var r = cfg().ranks.byLv(s.lv);
    return r ? r.preRetire : 59;
  };

  /* 距退休还有几年（用于简报） */
  E.yearsToRetire = function (s) { return Math.max(0, E.retireAge(s) - s.age); };

  /* ---------------- 月推进 ---------------- */
  E.nextMonth = function (s) {
    var log = [];
    /* 处分撤职/开除在 punish 里落 s.over（无 y/m、无 settlement）：
     * 下一次推进先补齐终局结算，不让结局卡读到半成品。 */
    if (s.over) { E.finalizeOver(s); return { state: s, log: log, yearEnd: null, over: s.over }; }

    /* 必办堵门在引擎层先拦（与 UI 守卫同口径）：未亲自定案不进下月。
     * 必须在翻日历/发薪/年结之前判定——此前只靠 UI 拦、advanceMonth
     * 返回 blocked 被忽略，绕过 UI 调用会让日历前进而供给停在旧月，
     * 两边永久错位且重复发薪。 */
    if (s.core2 && ST.svc.matterCore && ST.svc.matterCore.requiredBlocking) {
      var blockingReq = ST.svc.matterCore.requiredBlocking(s.core2);
      if (blockingReq.length) return { state: s, log: log, yearEnd: null,
        over: null, blocked: true,
        required: blockingReq.map(function (m) {
          return { id: m.id, title: m.title }; }) };
    }

    if (ST.svc.career) ST.svc.career.observe(s);
    s.date.m++;
    s.stats.months++;
    var newYear = false;
    if (s.date.m > 12) { s.date.m = 1; s.date.y++; s.age++; newYear = true; }
    /* 先结束上月，再结完整旧年度；新月收入与支出使用已生效的新工资。 */
    if (ST.svc.family && ST.svc.family.monthEnd) ST.svc.family.monthEnd(s);
    var retiring = s.age >= E.retireAge(s);
    if (ST.svc.matterCore) ST.svc.matterCore.syncAttrs(s);
    var ye = newYear ? E.yearEnd(s, { retiring: retiring }) : null;
    if (ye) log = log.concat(ye.log);
    if (s.over) { E.finalizeOver(s); return { state: s, log: log, yearEnd: ye, over: s.over }; }

    /* 健康归零出局（2.5 结局第 3 档「鞠躬尽瘁」的触发口，2026-12-15 用户裁定加回）。
     * 健康是唯一长期身体数值：超额仅突发透支扣健康，恢复靠玩家主动
     * 休整（rest.js）；判定前先与 core.health 单账对账。事件与 Δ 结算的
     * 保护线把健康夹在 healthMin(10)——即「病倒住院」的边缘；到这一步还没把
     * 身体当回事（不来一次 rest/sanatorium），下月开局即倒在工作岗位上。
     * 优先级（2026-12-20 审计修复）：健康归零优先于同月到龄退休——倒在任上
     * 不是平安退休。待处理处分（未解除处分/待审查/待审证据）存在时不归
     * 「鞠躬尽瘁」，由 endingFor 首命中落「履薄而终」。 */
    if (s.core2 && ST.svc.matterCore && ST.svc.matterCore.healthOf)
      s.attrs.health = ST.svc.matterCore.healthOf(s.core2, s);
    if (s.attrs && typeof s.attrs.health === 'number' && s.attrs.health <= 10 /* healthMin 原 cfg.settle.guard，旧配置已退役 */) {
      E.finalizeOver(s, { reason: 'health' });
      log.push(RP.healthCollapse());
      return { state: s, log: log, yearEnd: ye, over: s.over };
    }
    if (retiring && !s.over) {
      E.finalizeOver(s, { reason: 'retire' });
      log.push(RP.retireEnd(E.retireAge(s)));
    }
    if (s.over) return { state: s, log: log, yearEnd: ye, over: s.over };

    /* 到期反馈计入当下年度，不重复记原事件件数；在审查与新月投放前兑现。 */
    /* 旧 decisionCases 已退役：后果到期由 Matter consequence queue 统一处理。 */

    /* 2026-12-09 远端最新口径：逐月随机发起，旧档 _windowMonths 不再作为触发条件。 */

    /* 降级择岗落弹（2026-11-09）：上期排队的降级（处分/绩效）在无占道时
     * 弹出「降级 1 选 1」，职级下降随择岗落定生效。 */
    if (s._pendingDemote && !s.pendingOffer && ST.svc.offers) {
      if (ST.svc.offers.makePending(s, 'demote')) {
        log.push(RP.demotePending(s._pendingDemote.why || '处分降级'));
        delete s._pendingDemote;
      }
    }

    /* 审查节奏由风险与待审行为共同决定。低风险例行核查拉长，有实际违规则
     * 每月独立核查，最晚六个月；处分期内仍处理新行为。弹窗不占突发事件位。 */
    var RKv = ST.cfg.effect && ST.cfg.effect.risk;
    var hasFacts = ST.svc.punish && ST.svc.punish.pendingEvidence(s).length > 0;
    if (ST.svc.punish && RKv && !s.over && !s.pendingReview &&
        (hasFacts || !ST.svc.punish.active(s).length)) {
      var lastRev = s._lastReviewAt;
      if (!lastRev) { s._lastReviewAt = { y: s.date.y, m: s.date.m }; lastRev = s._lastReviewAt; }
      var sinceRev = (s.date.y * 12 + s.date.m) - (lastRev.y * 12 + lastRev.m);
      /* 保底间隔 = round(reviewFloorMax - risk/2) 夹取到 [reviewFloorMonths, reviewFloorMax]。
       * 例：risk=5→约 22 月、risk=20→14 月、risk≥36→触底 6 月。低风险降频、高风险提频。 */
      var floor = RKv.reviewFloorMonths || 6;
      if (typeof s.attrs.risk === 'number' && RKv.reviewFloorMax) {
        floor = Math.round(RKv.reviewFloorMax - s.attrs.risk / 2);
        if (floor < (RKv.reviewFloorMonths || 6)) floor = (RKv.reviewFloorMonths || 6);
        if (floor > RKv.reviewFloorMax) floor = RKv.reviewFloorMax;
      }
      var fireRev = sinceRev >= floor;
      var Rcfg = ST.cfg.powers.review;
      /* 六个月上限按最早未审结行为计时，不因其他审查、处分期或风险下降重置。 */
      if (hasFacts && ST.svc.punish.evidenceAge(s) >= Rcfg.evidenceMaxMonths) fireRev = true;
      if (!fireRev && hasFacts) {
        fireRev = ST.svc.rng.stream(s, 'review').next() < Rcfg.evidenceMonthlyP;
      } else if (!fireRev && typeof s.attrs.risk === 'number' &&
          s.attrs.risk >= ST.svc.punish.reviewAtOf(s)) {
        fireRev = ST.svc.rng.stream(s, 'review').next() < (RKv.reviewHighP || 0.3);
      }
      if (fireRev) {
        s.pendingReview = ST.svc.punish.makeReview(s);
        log.push(RP.reviewOpened(s.pendingReview));
      }
    }

    /* 在建项目的月度财政影响：建设期出钱、建成后才回流（3.5.17） */
    /* 旧项目链月度财政已退役：长周期项目在 Matter core advanceProjects 中推进。 */
    if (ST.svc.panel) {
      if (ST.svc.panel.tickMonth) ST.svc.panel.tickMonth(s);
      ST.svc.panel.derive(s);
      if (ST.svc.panel.rotateRoster) {
        var rot = ST.svc.panel.rotateRoster(s);
        if (rot) log.push('人事调整：' + rot.dept + rot.title + '由' +
          rot.from + '调整为' + rot.to + '。');
      }
    }

    // [M2] 月初：补投放事件、插入项目链节点

    /* [M1] 月初：属性月度回归（原规划里写着、此前一直未实现）。
     * 少了它，1908 件 × 每件 ±1~3 点，三十个月就把 rep/sub/net 顶到 100，
     * 之后所有选择在数值上都不再有意义 —— 这是「选什么都没差别」的底层原因。
     * 口径：每月向中性值 E.NEUTRAL_ATTR(60) 回归 2%。官场记忆短，关系冷一阵会缓、旧事会被
     * 新事盖住；但持续投入仍能维持高位，所以不会把玩家的努力抹平。
     * 这一环和 apply.delta 的边际递减是一组：回归负责「冷下来」，
     * 衰减负责「涨不上去」，两者合起来才让不同打法停在不同的画像上。 */
    if (s.attrs && !s.core2) {
      ['rep', 'sub', 'net', 'circle'].forEach(function (k) {
        var v = s.attrs[k];
        if (typeof v !== 'number') return;
        s.attrs[k] = Math.round((v + (E.NEUTRAL_ATTR - v) * 0.02) * 10) / 10;
      });
    }
    /* 政治资源（威望）月度积累（领导端第五波）：在任领导每月 +0.4，慢慢攒。
     * 威望花在「推」上（项目链动用威望督办），攒在共事与要事办成上。 */
    /* 旧 leader 威望 tick 已退役：委托/班子关系不再逐卡注入新议程。 */
    /* 廉政风险（2026-11-08，用户定稿：累积型，数值越大越危险）。
     *   ① 场合漂移：圈子越广，饭局/请托/代收的场合越多，风险向基线靠拢
     *      （D 工程 2026-12-15：基线只读圈子 circle，不再读实干声望 net——
     *      较真办事涨的是声望，不该推高风险；圈子=14 起、满格 58）。
     *      这就是圈子的代价。
     *      漂移是双向的：持续伸手会被推高，洗手不干会被时间冲淡 ——
     *      否则 1300 件事之后人人都是 100 分，风险就成了倒计时。
     *   ② 传导：风险越高，审查风险（s.reviewRisk）的基线越高。
     *      单月步进有上限，不让人一夜之间从干净掉进立案线。 */
    if (s.attrs && !s.core2 && ST.cfg.effect && ST.cfg.effect.risk) {
      var RK = ST.cfg.effect.risk;
      var rBase = RK.base + Math.max(0, (s.attrs.circle || 0) - RK.circleFrom) * RK.circleDrag;
      var rv0 = typeof s.attrs.risk === 'number' ? s.attrs.risk : RK.init;
      s.attrs.risk = Math.round((rv0 + (rBase - rv0) * RK.driftPull) * 10) / 10;
      if (ST.svc.punish) s.attrs.risk = Math.max(s.attrs.risk, ST.svc.punish.riskFloor(s));
      var rTgt = (s.attrs.risk || 0) * RK.pushCoef;
      if (rTgt > (s.reviewRisk || 0)) {
        var rstep = Math.min(RK.pushStep, (rTgt - (s.reviewRisk || 0)) * RK.pushPull);
        if (rstep > 0) s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + Math.round(rstep * 10) / 10);
      }
    }
    /* 健康恢复不走引擎自动回血：3.1.1 明确定义「健康只减不增」，耗损来自事件
     * （具体数值），恢复来自玩家主动走 L2-services/rest.js（去运动 +3 / 修养 +8 /
     * 疗养 +20 / 请假一周 +15，全是具体数，见 econ.js healthRecover）。引擎若在这里
     * 白送回血，会把「主动休整换健康」的张力抹掉，也和 rest.js 重复。
     * 2026-11-11 修正：此前误加的「缺口×比例」/「基线+比例」恢复块已移除。 */

    /* 每月发薪（4.3）*/
    if (ST.svc.salary && !s.over) ST.svc.salary.payMonth(s);

    /* 发完薪先还月供（用户 m13901：贷款买房买车）*/
    if (ST.svc.asset && ST.svc.asset.payMonth && !s.over) ST.svc.asset.payMonth(s, log);

    /* 再扣生活开支（用户 m14808：日常、养孩子都是成本）。
     * 放在月供之后：房贷车贷是硬约束，日子过不下去才是弹性项。 */
    if (ST.svc.expense && ST.svc.expense.payMonth && !s.over) ST.svc.expense.payMonth(s, log);

    /* 2026-12-09 最新口径：1 月只累计年限、清零年度考核计数；2~12 月
     * 按 monthlyChance 掷骰，实际发起每年最多两次。岗位/层级任职门槛
     * 仍由晋升、平级调动服务判定；随机用独立 'moveWin' 子流。 */
    var pw7 = null;
    if (!s.over && s.date.m === 1) {
      s.postYears = E.getTenure(s, 'post');
      s.lvYears = E.getTenure(s, 'rank');
      ST.svc.promote.bumpStay(s, false);
      s._pwAttempts = 0;   /* 年度考核计数器清零（一年最多两次考核机会） */
      log.push(RP.tenureCount(s.postYears, s.lvYears));
    } else if (!s.over && s.date.m >= 2) {
      var WCD = (cfg().move && cfg().move.windows) || {};
      /* 窗口概率由状态调制（任期进度/政绩达标/上级空缺/年龄
       * 窗口），不做固定周期；随机子流不变。 */
      var mp = ST.svc.promote.windowChance
        ? ST.svc.promote.windowChance(s).p
        : (typeof WCD.monthlyChance === 'number') ? WCD.monthlyChance : 0.09;
      if (ST.svc.rng.stream(s, 'moveWin').next() < mp) {
        if (ST.svc.matterCore) ST.svc.matterCore.syncAttrs(s);
        pw7 = E.personnelWindow(s);
        log = log.concat(pw7.log);
      }
    }

    if (!s.over && ST.svc.matterCore) {
      var core2 = ST.svc.matterCore.ensure(s);
      ST.svc.matterCore.advanceMonth(core2, s.seed);
    }
    /* [M2] 新月份：重新投放当月事件 */
    if (!s.over) {
      refreshEvents(s);
      /* 审查顺延的突发事件重新上台（用户 2026-11-11：审查优先级高于突发，
       * 上月审查处置时未出的突发顺延本月，再走正常弹出判定）。
       * 顺延暂存的是模板 id，这里按模板重建当月条目并入队列前部——
       * 旧实现直接并入上月 uid，跨月重排后对不上任何条目，顺延形同丢失。 */
      /* 旧突发顺延队列已退役：突发是 Matter interrupt，后果队列统一管理。 */
      if (s._deferredIncidents) s._deferredIncidents = [];
      /* 上月积压的代价在这时产生（generate.settleSkips 写入），收进月报 */
      if (s._lastSkipLog && s._lastSkipLog.length) {
        log = log.concat(s._lastSkipLog);
        s._lastSkipLog = null;
      }
    }

    return { state: s, log: log, yearEnd: ye, over: s.over };
  };

  /* ============================ M1：年度结算 ============================ */

  /* 岗位类型抽样：职级决定可能落在哪些岗位上（角色位由它决定） */
  function postKindFor(s, lv) {
    var rng = ST.svc.rng.stream(s, 'post');
    var r = rng.next();
    var k = rawKind(lv, r);
    /* 常务副职的层级门槛（用户 m08530 补充设定）：市局/县局没有常务副局长，
     * 乡镇政府与乡镇派出所也没有常务副职，委员会工作部门市级起设。 */
    if (k === 'exec' && ST.svc.postpath && ST.svc.postpath.canExec) {
      if (!ST.svc.postpath.canExec((s.post && s.post.band) || 'county', 'gov', lv)) k = 'deputy';
    }
    return k;
  }

  function rawKind(lv, r) {
    if (lv <= 0) return 'staff';
    if (lv === 1) return 'clerk';
    if (lv <= 3) return r < 0.70 ? 'deputy' : 'clerk';
    if (lv <= 5) {
      if (r < 0.50) return 'chief';
      if (r < 0.70) return 'exec';
      if (r < 0.90) return 'deputy';
      return 'chair';
    }
    if (r < 0.40) return 'chair';
    if (r < 0.70) return 'chief';
    if (r < 0.90) return 'exec';
    return 'deputy';
  }

  /* 把 post.kind 的「常务」身份落到头衔上（常务副县长 / 常务副厅长），
   * 层级不支持时由 PP.fixExec 自动退回普通副职。 */
  function settleExec(s) {
    if (ST.svc.postpath && ST.svc.postpath.fixExec) ST.svc.postpath.fixExec(s);
  }

  /* 部门核心度抽样（核心/重要/一般/二线） */
  function pickCore(s) {
    var r = ST.svc.rng.stream(s, 'post').next();
    if (r < 0.25) return 1.00;
    if (r < 0.60) return 0.70;
    if (r < 0.88) return 0.45;
    return 0.20;
  }

  /* ============ 年度治理成效：把一年的面板账折成政绩（2026-11-08）============
   * 用户口径：面板指标（GDP/财政收入/环境/债务）必须影响走势，不能只是看板。
   * 折成「政绩」而不是直接加绩效，理由是：政绩就是「发展成果」这个属性本身，
   * 而它在晋升评分里权重最高（处级以上 0.30~0.34）——链条刚好接得上。
   * 一件公文不产生政绩（DAILY_POL=0），但一年的账要算。
   * 基准口径（2026-11-08 按实机数据重标）：GDP 年增 0.6%、财政 0.5%、债务 1.2%
   * 视为「过得去」，超基准加分、低于基准扣分；环境按指数点直接算（每年 0.5 点算满分）。
   * 标定依据：_dev/effectdiag.js 实测四档打法的年化增速 —— 较真 +0.8%、圆融 +0.4%、
   * 糊弄 −2.4%，基线取在圆融与较真之间，于是「办得实」才拿得到正分。
   * 政绩单位约本级 Bz 的 1.5%：治理得满分一年约 2% Bz，十年两成，与一条项目链相当。 */
  E.panelYear = function (s, log, year) {
    /* 第8步：新核心下政绩只认项目建成/运营/烂尾核验。旧面板已不由事项选择驱动，
     * 年度治理成效再入 polLedger 会与核验政绩双记且静态面板会无故扣分，故停发。 */
    if (s.core2) { s.panelY0 = null; return { scope: 'matter-core', pol: 0 }; }
    var P = s.panels || {}, B = s.panelY0;
    var keys = ['gdp', 'budget', 'env', 'debt'];
    var snap = function () {
      var o = {};
      keys.forEach(function (k) { if (typeof P[k] === 'number') o[k] = P[k]; });
      return o;
    };
    /* 首年只落基线，不出结果（否则开局那一年凭空算出一笔政绩） */
    if (!B || typeof B.gdp !== 'number' || !B.gdp) { s.panelY0 = snap(); return null; }
    var identity = ST.svc.office && ST.svc.office.describe(s);
    /* 部门和内设干部的业务成果已经进入办理、项目与整改账。全辖区增长不能
     * 再当作其个人治理功劳；调岗前后的归属按真实岗位记录区分。 */
    if (identity && !(identity.govHead && identity.kind === 'chief' ||
        identity.committee && (identity.kind === 'chief' || identity.kind === 'chair'))) {
      var stats = ST.svc.office.stats(s, year);
      s.panelY0 = snap();
      if (log && stats.count) log.push(RP.dutyStats(stats));
      return { scope: 'department', pol: 0, count: stats.count };
    }
    var rel = function (a, b) { return (b > 0 && typeof a === 'number') ? (a - b) / b : 0; };
    var gdpG = rel(P.gdp, B.gdp), finG = rel(P.budget, B.budget);
    var envD = (typeof P.env === 'number' && typeof B.env === 'number') ? P.env - B.env : 0;
    var debtG = rel(P.debt, B.debt);
    var CL = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
    var score =
        1.00 * CL((gdpG - 0.006) / 0.020, -1.5, 1.5)
      + 0.60 * CL((finG - 0.005) / 0.020, -1.5, 1.5)
      + 0.50 * CL(envD / 0.50, -1.5, 1.5)
      + 0.40 * CL((0.012 - debtG) / 0.030, -1.5, 1.5);
    var partyChief = identity && identity.authority === 'party-chief', governed = [];
    if (partyChief) {
      /* 委员会主官考察实际部署、协调和督办，经济指标不直接当作其行政执行成绩。
       * 未形成落实证据的会议不计成功；同一个人多顶帽子只走一个年度口径。 */
      governed = (s.decisionCases || []).filter(function (c) {
        var last = c.history && c.history[c.history.length - 1];
        return c.meeting && c.meeting.authority === 'party-chief' && c.closed &&
          c.ownerScope === ST.svc.project.scopeOf(s.post) && last && last.y === (year || s.date.y) &&
          ['fulfilled','shortfall','accountability'].indexOf(c.status) >= 0;
      });
      var fulfilled = governed.filter(function (c) { return c.status === 'fulfilled'; }).length;
      var failed = governed.filter(function (c) { return c.status !== 'fulfilled'; }).length;
      score = governed.length ? CL((fulfilled - failed) / governed.length, -1.5, 1.5) : 0;
    }

    /* 政绩单位 ≈ 本级 Bz 的 1.5%：满分一年约 1.5×2.25×1.5% ≈ 5% Bz，
     * 十年治理得好约三成 Bz，和一条项目链的分量相当，不至于盖过具体做事。 */
    var bzTab = (ST.cfg.score && ST.cfg.score.bz) || [];
    var idx = s.lv <= 2 ? 0 : (s.lv <= 4 ? 1 : (s.lv <= 6 ? 2 : (s.lv <= 8 ? 3 : (s.lv <= 10 ? 4 : 5))));
    var bz = (bzTab[idx] && bzTab[idx].bz) || 200;
    var add = Math.round(score * bz * 0.015 * 10) / 10;
    if (add) {
      ST.model.addPol(s, add, partyChief ? '年度统筹督办成效' : '年度行政治理成效');
      if (Math.abs(add) >= 0.5 && log) {
        var pct = function (v) { return (v >= 0 ? '+' : '') + (v * 100).toFixed(1) + '%'; };
        if (partyChief) log.push(RP.govParty(governed.length, add));
        else log.push(RP.govAdmin(pct(gdpG), pct(finG),
          (envD >= 0 ? '+' : '') + envD.toFixed(1), pct(debtG), add));
      }
    }
    s.panelY0 = snap();
    return { score: Math.round(score * 100) / 100, pol: add,
      responsibility:partyChief ? 'party-chief' : 'gov-chief', verified:governed.length,
      gdpG: gdpG, finG: finG, envD: envD, debtG: debtG };
  };

  /* 围猎挂账（m15065）：先收后退/小额多次/代收挂靠/违规请托这类中间态
   * 当场只留痕；每年年末扫一次台账，年限越久越容易被翻出来，六年未爆视为平息。 */
  E.trapScan = function (s, log) {
    var L = s.trapLedger;
    if (!L || !L.length) return;
    var rng = ST.svc.rng.stream(s, 'trap');
    var keep = [];
    L.forEach(function (e) {
      if (e.uid && (s.disciplineEvidence || []).some(function (f) {
        return f.uid === e.uid && f.status !== 'pending';
      })) return;  /* 已审结不能再翻同一件事 */
      e.age = (e.age || 0) + 1;
      var p = Math.min(0.55, 0.12 * (e.coef || 1) * e.age);
      if (rng.next() < p) {
        var rr = e.kind === 'favor' ? 8 : (e.kind === 'proxy' ? 16 : 14);
        s.reviewRisk = Math.max(0, Math.min(100, (s.reviewRisk || 0) + rr));
        ST.model.addAttr(s, 'rep', e.kind === 'favor' ? -6 : -5);
        var take = 0;
        if (e.wan > 0 && s.asset) {
          take = Math.min(s.asset.illegal || 0, e.wan);
          if (take > 0) ST.svc.asset.addIllegal(s, -take, '追缴（围猎旧账）');
        }
        log.push(RP.trapDug(e.note || '', rr, take));
      } else if (e.age < 6) keep.push(e);
    });
    s.trapLedger = keep;
  };

  /* ---- 风评清廉（2026-11-09）----
   * 用户口径：风险 0~20 是安全区，再降一点意义都没有。
   *   「要不要改成『风险越低、小概率获得风评清廉加成』」→ 用户答「按你说的该」。
   * 做成一年一次的掷骰：risk ≤ riskAt 才有资格，风险越低概率越高（封顶 maxChance），
   * 命中后本年 S +sBonus、过会率 ×pX。结果存 s.fame={y,hit}，跨年自然作废，
   * 1 月窗 / 7 月窗 / 自主申请共用同一次结果。 */
  E.rollFame = function (s, log) {
    var FM = ST.cfg.effect && ST.cfg.effect.fame;
    var risk = Math.max(0, s.attrs.risk || 0);
    s.fame = { y: s.date.y, hit: false, risk: +risk.toFixed(1) };
    if (!FM || risk > FM.riskAt) return s.fame;
    var chance = Math.min(FM.maxChance, FM.base + (FM.riskAt - risk) * FM.perPoint);
    s.fame.chance = +chance.toFixed(3);
    if (ST.svc.rng.stream(s, 'fame').next() < chance) {
      s.fame.hit = true;
      if (log) log.push(RP.fameHit());
    }
    return s.fame;
  };

  /* 年终：绩效 → 晋升判定 → 落点分配（五路） */
  E.yearEnd = function (s, opt) {
    opt = opt || {};
    var log = [];
    var annualDraft = ST.svc.career ? ST.svc.career.beginYear(s, s.date.y - 1) : null;
    var earnedSubsidy = ST.svc.salary ? ST.svc.salary.yearEndSubsidy(s) : 0;

    /* 「当年有效」的晋升加成标记清零（大事优秀办结、招商重大成果；P0637）。
     * 年限与停留修正由 nextMonth 的 1 月分支统一累计，年结不重复计年。 */
    s.yearGreat = 0;
    s.yearInvest = false;

    /* ① 处分解除（5.3）：期满自动解除，记录永久留存；风险先做自然衰减 */
    if (ST.svc.punish) {
      ST.svc.punish.decayRisk(s, 10);
      /* 财产来源说明（3.1）：身家与累计合法收入对不上，就得写清楚 */
      ST.svc.punish.releaseDue(s).forEach(function (p) {
        log.push(RP.punishReleased(p.name));
      });
      /* ② 审查＝弹窗单路径（用户 2026-11-11 设计，取代旧 yearEnd 静默结算）。
       *   触发在 nextMonth（半年保底 + 廉洁风险达职级阈值概率提升），
       *   s.pendingReview 由 step() 拦截弹出、view-events 调 resolveReview 结算，
       *   含四档态度与六档结果。此处不再静默调用 fromReview —— 否则同一审查
       *   事件会在 yearEnd 先静默加一份、玩家弹窗处置时再加第二份（双轨重复施加）。
       *   旧 PUN.fromReview 函数保留为公共 API（测试/兜底可用），但不再接入主流程。
       *   审查若导致撤职/开除，s.over 在 resolveReview→PUN.add 时即落定，
       *   下一次 nextMonth 顶部 `if (s.over) return` 会拦截，无需在此提前 return。 */
      if (s.over) { ST.svc.perf.resetYear(s); return { perf: null, promote: null, promoted: false, log: log }; }
    }
    /* 新发生的家人收礼在旧线索衰减之后记账，不能当年立刻被冲淡。 */
    if (ST.svc.family) ST.svc.family.yearEnd(s, log);

    /* ③ 绩效结算 + 处分当年封顶（5.1）*/
    var r = ST.svc.perf.yearScore(s, s.date.y - 1);
    /* 项目链年终审计账单（重构第一波·第 4 步）：暴露度过审计阈值或有瞒报挂账的
     * 项目，年终结算远期账单——负政绩可以超过当期所得（设计稿第三节）。 */
    /* 旧项目链年终审计已退役：政绩核验/扣回在 Matter ledger 中入账。 */
    if (r.rawScore > r.score) log.push(RP.scoreCapped(r.rawScore, r.score));
    s.perf = { year: s.date.y - 1, score: r.score, band: r.band };
    /* 历年考核沉淀（2026-11-09 用户定稿：考核卡点开要能看入职以来历年等次）。
     * 只追加日志数组，不改结算逻辑本身。 */
    (s.perfLog = s.perfLog || []).push({ year: s.perf.year, score: r.score, band: r.band });

    /* A7（4.4）不合格分级处理 —— 按用户 2026-11-08 定稿的状态机执行：
     *
     *   领导职务：不合格 → 降一级 →（次年仍不合格）再降一级 … → 降至非领导职务
     *   非领导职务：不合格 → 培训一年 →（仍不合格）转岗 + 再培训一年 →（仍不合格）劝退
     *   处分优先：当年处分已含降级 → 不重复降级；处分未到降级级别 → 照降级处理
     *
     * 与旧实现的差别：旧代码只会「换部门 + 岗位年限清零」，没有阶段、没有终点，
     * 于是「每件都办砸」的人可以年年转岗、三十年不走。这不是宽容，是漏了处置。
     * 培训期用 s.perfPlan = { stage: 1|2, y } 记录，合格一年即清零。 */
    if (r.band === 'fail' && !opt.retiring) {
      var py = s.date.y - 1;                                  /* 被考核的年度 */
      var yearP = (s.punish || []).filter(function (p) { return p.y === py; });
      var punishDemoted = yearP.some(function (p) { return p.demoted; });
      var kindNow = (s.post && s.post.kind) || 'staff';
      var isLeader = ST.svc.office ? ST.svc.office.describe(s).leader :
        ['chief', 'exec', 'deputy', 'inner', 'chair'].indexOf(kindNow) >= 0;
      if (s.pendingOffer && (s.pendingOffer.type === 'promote' || s.pendingOffer.type === 'reuse' ||
          (s.pendingOffer.list || []).some(function (c) {
            return cfg().ranks.careerLevel(c.lv) > cfg().ranks.careerLevel(s.lv);
          }))) {
        s.pendingOffer = null;
        delete s._idleLvUp; delete s._nearRetirePlacing;
        log.push(RP.perfFailCancel());
      }

      var doDemote = function () {
        var oldLvD = s.lv;
        s.lv = cfg().ranks.demoteLevel(s.lv);
        s.post.lv = s.lv;
        E.stampTenure(s, 'rank');
        delete s._guizhangBoost;
        delete s.post.guizhang;
        if (ST.cfg.ranks.byLv) s.post.title = ST.cfg.ranks.byLv(s.lv).name;
        if (ST.svc.postpath) ST.svc.postpath.refresh(s, false);
        /* 降级减薪（用户 2026-11-09 定口径）：兜底直改与择岗落地同口径 */
        if (ST.svc.salary && ST.svc.salary.onDemote) ST.svc.salary.onDemote(s, oldLvD, s.lv);
      };
      var doTransfer = function () {
        if (ST.svc.offers && (s.pendingOffer && s.pendingOffer.type === 'rotate' ||
            ST.svc.offers.makePending(s, 'rotate'))) {
          s.pendingOffer.reason = '培训期考核不合格，转岗后继续培训';
          return true;
        }
        var oldPostT = Object.assign({}, s.post);
        var od = s.post.deptName;
        var nextDept = ST.content.pickDept
          ? ST.content.pickDept(ST.svc.rng.stream(s, 'a7transfer'), (s.post.band || 'county'), od) : od;
        if (ST.svc.postpath && ST.svc.postpath.deptFull) {
          nextDept = ST.svc.postpath.deptFull(s, nextDept, s.post.band);
        }
        s.post.deptName = nextDept;
        s.post.org = { top: nextDept, mid: '业务科', sec: '', sub: '' };
        s.post.lineOrg = nextDept;
        if (ST.cfg.posts.postSys) s.post.sys = ST.cfg.posts.postSys({ deptName: nextDept });
        /* 转岗 = 换岗，岗位年限归零（层级年限照算） */
        E.stampTenure(s, 'post');
        s.postYears = 0;
        /* 项目跟部门不跟人（2026-11-23 用户口径）：培训转岗换部门 = 调离，原部门未完成项目移交。 */
        if (ST.svc.project && ST.svc.project.onTransfer) ST.svc.project.onTransfer(s, 'transfer', oldPostT);
        E.syncPostLine(s);
        /* 培训转岗也是调动（用户 2026-11-14 事件更新机制）：结果=变化，
         * 清空事件池、按新部门重建 1 年实例 */
        if (ST.svc.gen && ST.svc.gen.ensureYear) ST.svc.gen.ensureYear(s, true);
        else if (ST.svc.gen && ST.svc.gen.purge) ST.svc.gen.purge(s);
        /* 4.4 培训转岗也是调动：补一份平级调动红头（2026-11-09 定规） */
        archiveRedDocs(s, 'rotate');
      };

      if (punishDemoted) {
        /* 处分已含降级：本年度不再重复，但培训计划不因处分而免疫 */
        log.push(RP.perfFailPunishDemoted());
      } else if (isLeader && s.lv > 0) {
        /* 领导职务：降级（2026-11-09 定规：降级也是调动，玩家择 1 岗——
         * 与晋升/重用同一择岗通道，职级下降在 offers.apply 落地后生效；
         * 含「处分未到降级级别」的情形——处分优先，但降级照做）。 */
        s.perfPlan = null;
        delete s._guizhangBoost;
        var demotedVia = 0;
        if (!s.pendingOffer && ST.svc.offers && ST.svc.offers.makePending(s, 'demote')) {
          log.push(RP.perfFailDemotePending());
          demotedVia = 1;
        } else if (ST.svc.offers) {
          E.queueDemote(s, '绩效不合格降级');
          log.push(RP.perfFailDemoteQueued());
          demotedVia = 2;
        }
        if (demotedVia) {
          pushDoc(s, { kind: '降级', title: '绩效降级',
            summary: '领导职务绩效不合格且属能力问题，降一级（择岗落定后生效）' });
        } else {
          /* 免职红头要在改职级**之前**抓旧岗快照，否则免职通知会拼到降后新职上 */
          var oldSnapD = postSnap(s);
          doDemote();
          log.push(RP.perfFailDemoted(ST.cfg.ranks.byLv(s.lv) ? ST.cfg.ranks.byLv(s.lv).name : ''));
          pushDoc(s, { kind: '降级', title: '绩效降级', summary: '领导职务绩效不合格且属能力问题，降一级' });
          /* 无择岗服务的兜底直改：职务一变也要有红头（2026-11-09）。
           * 免职（旧职）在前、任职（降后新职）在后（2026-11-09 定做免职模板）。 */
          archiveDismissDocs(s, oldSnapD, { reason: 'demote' });
          archiveRedDocs(s, 'demote');
        }
      } else {
        /* 非领导职务（含已经降到最低的领导）：培训 → 转岗再培训 → 劝退 */
        var plan = s.perfPlan;
        var trainingDue = !plan || !plan.waitingOffer &&
          (plan.sinceMonth == null || s.stats.months - plan.sinceMonth >= 12);
        if (!trainingDue) {
          log.push(plan.waitingOffer ? RP.trainingWaitingOffer() : RP.trainingOngoing());
        } else if (!plan || (plan.stage !== 1 && plan.stage !== 2)) {
          s.perfPlan = { stage: 1, y: s.date.y, sinceMonth: s.stats.months };
          log.push(RP.trainingStart());
          pushDoc(s, { kind: '培训', title: '离岗培训', summary: '年度考核不合格，安排为期一年的培训' });
        } else if (plan.stage === 1) {
          /* 第一个培训期仍不合格 → 转岗，进入第二个培训期 */
          doTransfer();
          s.perfPlan = { stage: 2, y: s.date.y, waitingOffer: !!s.pendingOffer,
            sinceMonth: s.pendingOffer ? null : s.stats.months };
          log.push(s.pendingOffer ? RP.trainingTransferPending() : RP.trainingTransfer(s.post.deptName));
          pushDoc(s, { kind: '平调', title: '培训转岗', summary: '培训期考核不合格，转岗并重新培训一年' });
        } else {
          /* 第二个培训期仍不合格 → 劝退，本局结束（结局归「黯然去职」档） */
          var tiersD = (ST.cfg.ending && ST.cfg.ending.tiers) || [];
          var tierD = null;
          for (var td = 0; td < tiersD.length; td++) {
            if (tiersD[td].key === 'dismissed') { tierD = tiersD[td]; break; }
          }
          /* 辞退也是职务变化：任命模板套不上（免职通知与任职通知是两种公文），
           * 按 2026-11-09 定做的《辞退决定》模板补红头（2026-11-09 用户定做）。 */
          archiveDismissDocs(s, postSnap(s), { quit: true });
          E.finalizeOver(s, { reason: 'dismiss', ending: tierD });
          log.push(RP.trainingDismiss());
          pushDoc(s, { kind: '辞退', title: '劝退', summary: '两度培训考核不合格，按 4.4 予以劝退' });
          /* 完整旧年度仍需完成薪酬与资产结算，退休/劝退月份不再发在岗月薪。 */
        }
      }
    } else if (s.perfPlan) {
      /* 培训期考核合格：留任（第二个培训期则留在新岗位），状态清零 */
      if (!s.perfPlan.waitingOffer && (s.perfPlan.sinceMonth == null ||
          s.stats.months - s.perfPlan.sinceMonth >= 12)) {
        log.push(RP.trainingPassed(s.perfPlan.stage === 2));
        s.perfPlan = null;
      } else log.push(RP.trainingOngoing());
    }

    /* 围猎挂账（m15065）：先收后退/小额多次/代收挂靠/违规请托这类中间态，
     * 当场不爆、由这里一年一扫，年限越久越容易被翻出来。 */
    E.trapScan(s, log);

    /* 年度治理成效 → 政绩（2026-11-08）：把面板账折成发展成果，
     * 放在人事窗口之前，今年的账今年算。 */
    var governance = E.panelYear(s, log, s.date.y - 1);

    /* 风评清廉（2026-11-09，用户口径「按你说的该」）：风险一直停在安全区
     * （≤20）的人，年初掷一次，小概率被组织部门/纪检评价为「风评清廉」——
     * 本年晋升评估 S +0.05、过会概率 ×1.12。一年只掷一次，
     * 1 月窗与 7 月窗共用同一个结果（同一年的风评不该掷两遍）。 */
    E.rollFame(s, log);

    /* ④ 考察在 nextMonth 里逐月随机发起；yearEnd 不发起考察。 */
    var pw = { log: [], pr: null, promoted: false };
    var pr = pw.pr, promoted = pw.promoted;
    log = log.concat(pw.log);

    /* 3.1.3 关键人物·年度自然变动（P0078）：每年至多一次，换岗同年不重复掷 */
    if (ST.svc.people && s.date.y !== s.lastPeopleYear) {
      ST.svc.people.tick(s);
      s.people.forEach(function (p) {
        if (p.fallen && p.fallenYear === s.date.y) {
          log.push(RP.peopleFallen(p.name, p.post || p.label, p.label));
        }
      });
    }

    /* ④ 年末薪酬：上一年年终补贴到账 + 次年加成生效（4.3「次年 1 月执行」）*/
    if (ST.svc.salary) {
      var sa = ST.svc.salary.newYear(s, earnedSubsidy, s.date.y - 1);
      if (sa.subsidy) log.push(RP.subsidy(sa.subsidy));
      if (sa.frozen) log.push(RP.salaryFrozen());
    }
    if (ST.svc.asset) {
      var assetResult = ST.svc.asset.yearEnd(s, log);
      if (assetResult) s.assetYear = assetResult;
    }


    if (annualDraft) ST.svc.career.finishYear(s, annualDraft, r, governance, earnedSubsidy);
    ST.svc.perf.resetYear(s);
    return { perf: r, promote: pr, promoted: promoted, log: log };
  };

  /* 空池兜底仍先找合法岗位，再走统一任命；不把新职级政府称谓套到旧机关。 */
  E.directPromote = function (s, skip, idle) {
    var PP = ST.svc.postpath, OF = ST.svc.offers, O = ST.svc.office;
    if (!s || s.over || s.pendingOffer || !PP || !OF || !OF.apply || !O) return false;
    if (s.perfPlan || s.perf && s.perf.band === 'fail' ||
        ST.svc.punish && ST.svc.punish.frozen(s)) return false;
    var to = Math.min(12, s.lv + (skip && !idle ? 2 : 1));
    if (to <= s.lv) return false;
    if (ST.svc.promote.requiresVacancy(to - 1)) return false;
    var type = idle ? 'idle' : 'promote', checkedState = Object.assign({}, s, { _skipLevel: !!skip });
    /* 2026-12-15 用户裁定：副国级（lv11）及以上不存在闲职——明升暗降兜底落到
     * lv11（如 lv10 晋升无闲职落点时）不再安置，返回 false 由调用方走正常晋升。 */
    if (idle && to >= 11) return false;
    var rng = ST.svc.rng.stream(s, 'direct-offer'), candidate;
    if (idle) candidate = PP.idleCandidate(s, rng, { lv: to, slot: 0 });
    else {
      var bands = PP.bandPool(to).filter(function (b, i, all) { return all.indexOf(b) === i; });
      var current = s.post.band;
      if (bands.indexOf(current) >= 0) bands = [current].concat(bands.filter(function (b) { return b !== current; }));
      for (var i = 0; i < bands.length && !candidate; i++) {
        for (var n = 0; n < 4 && !candidate; n++) {
          var c = PP.candidate(s, rng, { band: bands[i], lv: to, noSecretary: true, vary: 'direct-' + n });
          if (O.assess(checkedState, c, type).ok) candidate = c;
        }
      }
    }
    if (!candidate || !O.assess(checkedState, candidate, type).ok) return false;
    candidate.type = type;
    var pv = OF.pvOf(candidate);
    candidate.pv = pv.pv; candidate.pvParts = pv.parts;
    candidate.coreName = OF.coreName(candidate.core); candidate.signal = OF.signalOf(candidate);
    if (OF.decorateCandidate) OF.decorateCandidate(s, candidate);
    s.pendingOffer = { type: type, list: [candidate], y: s.date.y, m: s.date.m,
      payOnAppointment: true, targetLv: to,
      footText: '选定一岗后任命生效；其余岗位随本轮择岗结束，不留待下一轮。',
      note: '选定一岗后任命生效；其余岗位随本轮择岗结束，不留待下一轮。' };
    var applied = OF.apply(s, 0);
    if (!applied) s.pendingOffer = null;
    return !!applied;
  };

  /* 落岗后换事件的兜底路径与 offers.apply 保持同一口径，保留本月已办凭据。 */
  E.syncPostLine = function (s) {
    if (ST.svc.entry && ST.svc.entry.lineOf) s.post.line = ST.svc.entry.lineOf(s.post.deptName) || 'gov';
    if (ST.svc.postpath && ST.svc.postpath.lineClusters)
      s.post.clusters = (ST.svc.postpath.lineClusters(s.post.line) || ['office_affairs']).slice();
  };
  E.refreshPostEvents = function (s) {
    var done = s.monthEvents && s.monthEvents.done ? s.monthEvents.done.slice() : [];
    s._deferredIncidents = null;
    if (ST.svc.gen && ST.svc.gen.ensureYear) ST.svc.gen.ensureYear(s, true);
    s.monthEvents = null;
    E.refreshEvents(s);
    if (done.length && s.monthEvents) s.monthEvents.done = done.concat(s.monthEvents.done || []);
  };

  /* 自主申请与组织考察共同进入这里，破格标记、健康安置和空池兜底不再分叉。 */
  E.beginPromotion = function (s, result) {
    if (!result || !result.called || !result.ok || s.pendingOffer) return null;
    var PR = ST.svc.promote;
    var placing = PR.placement(s), why = placing.reason;
    if (PR.requiresVacancy(s.lv)) {
      var placement = placing.idle ? 'idle' : 'active';
      var seats = PR.seniorAppointments(s, placement);
      if (!seats.length) return null;
      seats.forEach(function (c) {
        if (ST.svc.offers && ST.svc.offers.decorateCandidate)
          ST.svc.offers.decorateCandidate(s, c);
      });
      s.pendingOffer = { type: 'promote', list: seats, y: s.date.y, m: s.date.m,
        targetLv: seats[0].lv, seniorYear: s.date.y, placement: placement, payOnAppointment: true,
        footText: '选定一岗后任命生效；其余岗位随本轮择岗结束，不留待下一轮。',
        note: '选定一岗后任命生效；其余岗位随本轮择岗结束，不留待下一轮。' };
      return { pending: s.pendingOffer, why: why };
    }
    if (PR.requiresVacancy(s.lv + 1) && result.skip) return null;
    var pending;
    if (why) {
      s._idleLvUp = true;
      s._skipLevel = !!result.skip;
      s._nearRetirePlacing = why;
      pending = ST.svc.offers && ST.svc.offers.makePending(s, 'idle');
      delete s._skipLevel;
      if (!pending) {
        E.directPromote(s, false, true);
        delete s._idleLvUp;
        delete s._nearRetirePlacing;
      }
    } else {
      s._skipLevel = !!result.skip;
      pending = ST.svc.offers && ST.svc.offers.makePending(s, 'promote');
      delete s._skipLevel;
      if (!pending) E.directPromote(s, !!result.skip);
    }
    return { pending: pending || null, why: why };
  };

  /* ============================ 人事考察窗（#297 逐月随机化）============================
   * 1 月计数已内联到 nextMonth（2026-12-09「考核调动要真随机」）；本窗只由
   * 2~12 月掷骰命中时调用。只按公式出结果、不做考察过程：
   *   ① tryPromote（层级年限+职位年限+冻结期+政绩门槛+退休截断都在里面）→ 晋升候选池；
   *   ② 未晋升、未届满：职位年限满足（windows.reusePostYears 满）、绩效良好以上且调动
   *      综合分达到重用线 → 按概率平级重用（见 promote.flatRules）；
   *   ③ 到任期：绩效合格以上 → 平级轮岗；不合格 → 边缘化平调（承接原 decideMove 口径）。
   * 股长（m15059）：主任科员年限久未晋升且绩效合格以上 → 部门自任股长，职级不变。
   * 年度上限（2026-12-09 用户口径）：一年内最多发起两次考核，第一次不通过允许
   * 发起第二次。只有实际发起晋升考察或平级安排才计次；同一次人事流程只计一次，
   * 补缺供给核验使用独立的 seniorVacancyChecks，不占用人事调整额度
   * （s._pwAttempts，1 月清零）；不达标空过窗不计次、不刷「未满最低任职年限」日志。
   * 有 pendingOffer（待择岗）时本窗不发起新调整。 */
  E.personnelWindow = function (s) {
    var log = [];
    if (!s || s.over) return { log: log, promoted: false, pr: null };
    if (s.pendingOffer) {
      return { log: [RP.windowBusy()], promoted: false, pr: null };
    }
    if ((s._pwAttempts || 0) >= 2) return { log: log, promoted: false, pr: null };

    /* ① 晋升考察（与原 yearEnd 同口径：年中自主申请成功的那一年自然落选） */
    var pr = ST.svc.promote.tryPromote(s, { org: true });
    var promoted = !!(pr.called && pr.ok);
    var participated = !!pr.called;
    if (participated) s._pwAttempts = (s._pwAttempts || 0) + 1;
    if (pr.vacancyChecked && !pr.called)
      log.push(RP.vacancyCheck(pr.vacancyAttempt, pr.reason));
    if (pr.called) {
      var _R = cfg().ranks.byLv(s.lv + 1);
      if (pr.info.senior) log.push(RP.seniorExam(pr.seats.length > 1 ? pr.seats.length + ' 个可任命席位' :
        pr.seat.deptName + ' · ' + pr.seat.title, pr.vacancyAttempt,
        pr.rank, pr.info.standing.total, pr.info.standing.slots));
      else log.push(RP.examInvite(_R.name));
      if (promoted && pr.skip) {
        /* 破格提拔（P0637）：政绩与综合评价都过硬，再掷一次命中 → 越一级 */
        var _R2 = cfg().ranks.byLv(s.lv + 2);
        log.push(RP.examPassSkip(_R2 ? _R2.name : ''));
      }
      else if (promoted) log.push(RP.examPass(_R.name, pr.info.senior));
      else log.push(pr.reason || RP.examFail());
    }

    /* 无论升不升，都进入下方的平级规则；任职年限的年度读数在 yearEnd 年结时累加 */

    if (promoted) {
      /* 考察通过后才按年龄/健康分配实权或闲职去向；职级在确认任命时生效。 */
      var transition = E.beginPromotion(s, pr);
      if (transition && transition.why) {
        log.push(RP.sidewaysPlaced(transition.why, transition.pending));
        pushDoc(s, { kind: '晋升', title: '明升暗降', summary: '职级升，落点闲职（' + transition.why + '）' });
      }
      return { log: log, promoted: true, pr: pr };
    }

    /* 未晋升：停留修正（每多停留一年未晋升，下次晋升概率累加一步）在 yearEnd 年结时推进 */

    /* 未晋升时也用同一安置规则。岗位满一年即可平调，不再等到届满；
     * 严重失能保留立即安置。已在闲职留任，不重复触发。 */
    var RP0 = cfg().move.retirePlacing || {};
    var placing = ST.svc.promote.placement(s);
    if (placing.idle) {
      var severe = (s.attrs.health || 0) < (RP0.severeHealth != null ? RP0.severeHealth : 30);
      if (s.post && (s.post.idle || ST.svc.offers.isIdlePost(s.post)))
        return { log: log, promoted: false, pr: pr };
      if (ST.svc.offers && (severe || E.getTenure(s, 'post') >= 1)) {
        s._nearRetirePlacing = placing.reason + '未获晋升';
        s._idleLvUp = false;
        if (ST.svc.offers.makePending(s, 'idle')) {
          /* 同一次考察的落选与闲职安置只计一次，避免突破年度两次上限。 */
          if (!participated) s._pwAttempts = (s._pwAttempts || 0) + 1;
          log.push(RP.idlePlaced(placing.reason));
          pushDoc(s, { kind: '调动', title: '退居二线',
            summary: placing.reason + '，转任闲职（职级不变）' });
          return { log: log, promoted: false, pr: pr };
        }
        delete s._nearRetirePlacing;
        delete s._idleLvUp;
      }
      log.push(RP.idleStaying(placing.reason));
      return { log: log, promoted: false, pr: pr };
    }

    /* 股长（m15059）：年限久未晋升 → 部门自任内设股长（职级不变）；换岗时随 post 清掉 */
    var G = cfg().move.guizhang;
    if (G && s.lv === G.lv && E.getTenure(s, 'rank') >= G.minLvYears && !s.post.guizhang && !s.perfPlan &&
        ((s.perf && s.perf.band) || 'fail') !== 'fail' &&
        !(ST.svc.punish && ST.svc.punish.frozen(s))) {
      var sec = (s.post.org && s.post.org.mid) || '办公室';
      s.post.guizhang = sec;
      /* m16562③：股长是「虚线性质的领导」——级别仍是主任科员，但担任后
       * 职位含量（post.core）与晋升概率小幅提升（promote.js 里乘 1.10）。 */
      s.post.core = Math.min(0.50, +( (s.post.core || 0.30) + 0.10 ).toFixed(2));
      s._guizhangBoost = true;
      pushDoc(s, { kind: '任命', title: '任' + sec + '股长',
        summary: '本部门自行任命：' + sec + '股长（虚线领导，主任科员职级不变）' });
      /* 部门自任股长也是一纸任命（2026-11-09）：按 E₁ 部门自任补一份红头入档。
       * addon=虚线加挂：正文只写「任」、不写「免去原任职务」。 */
      archiveRedDocs(s, 'reuse', { title: sec + '股长', kind: 'inner', addon: true });
      log.push(RP.guizhang(E.getTenure(s, 'rank'), sec));
    }

    /* 晋升考察已实际发起但未通过：累计停留修正，且本窗不再平级
     * 调动（2026-12-22 调速）——落选同窗被重用/轮岗会重置岗位年限
     * 并抹掉等待资历，下一次考察被岗位年限整年堵住。 */
    if (participated && !promoted) {
      ST.svc.promote.bumpStay(s, false);
      return { log: log, promoted: false, pr: pr };
    }
    /* ②③ 平级三规则（只按公式；年度考核已满两次则不再发起，2026-12-09） */
    var fw = ST.svc.promote.flatRules(s);
    if ((fw.kind === 'reuse' || fw.kind === 'rotate' || fw.kind === 'marginal') &&
        (participated || (s._pwAttempts || 0) < 2)) {
      if (!participated) s._pwAttempts = (s._pwAttempts || 0) + 1;
      applyOutcome(s, { outcome: fw.kind, info: null, reason: fw.reason }, log);
    } else if (fw.reason) {
      /* 进入过重用判定但未命中：把定性结论写进月报，玩家看得到为什么原地不动 */
      log.push(RP.flatStay(fw.reason));
    }
    return { log: log, promoted: false, pr: pr };
  };

  /* 平级四路的落点效果（M1 简化：换岗位/换单位 + 核心度调整 + 记档） */
  function applyOutcome(s, mv, log) {
    var oldPost = Object.assign({}, s.post);
    s.lastOutcome = { outcome: mv.outcome, score: mv.info && mv.info.score, y: s.date.y };
    var M = ST.cfg.move;
    var name = (M.outcomeName && M.outcomeName[mv.outcome]) || mv.outcome;
    var rng = ST.svc.rng.stream(s, 'move');
    var band = s.post.band || 'county';

    if (mv.outcome === 'reuse') {
      /* 6.6：平级重用推 6 岗（常务副职/常委/要害部门/更重要平台/条块互换），择 1。
       * 年限归零放在 offers.apply（真正上任那一刻），不在这里提前动（用户 m02945）。 */
      delete s.post.guizhang;   /* 重用换部门，原部门内设股长随岗消失（m15059） */
      if (ST.svc.offers && ST.svc.offers.makePending(s, 'reuse')) {
        log.push(RP.reusePending(mv.reason, s.pendingOffer.list.length));
      } else {
        s.post.core = Math.min(1.00, +(s.post.core + 0.25).toFixed(2));
        E.stampTenure(s, 'post');
        if (ST.svc.salary) ST.svc.salary.markPostChange(s, 'reuse');
        log.push(RP.reusePlaced(mv.reason, s.post.deptName || ''));
        pushDoc(s, { kind: '重用', title: '平级重用', summary: '调整到' + (s.post.deptName || '重要岗位') + '，职级不变' });
      }
    } else if (mv.outcome === 'rotate') {
      /* 交流轮岗：换单位，职级不变、层级年限照算。用户 m02947：上级发起的调动
       * 优先级最高，必须先推岗位让玩家选，选定下发任命文件后岗位年限才归零。 */
      delete s.post.guizhang;
      if (ST.svc.offers && ST.svc.offers.makePending(s, 'rotate')) {
        log.push(RP.rotatePending(mv.reason));
      } else {
        /* 顶层岗位有限，找不到合法交流席位不能随机换机关、沿用旧职名。 */
        s.lastOutcome = { outcome: 'stay', score: mv.info && mv.info.score, y: s.date.y };
        log.push(RP.rotateNone());
      }
    } else if (mv.outcome === 'marginal') {
      if (s.lv >= 11) {
        if (ST.svc.offers.makePending(s, 'rotate')) log.push(RP.marginalSenior(s.pendingOffer.list.length));
        return { log:log, promoted:false, pr:pr };
      }
      /* 边缘化平调：到二线/闲职，核心度降到最低档。同样先择岗再落地（m02947）。 */
      delete s.post.guizhang;
      if (ST.svc.offers && ST.svc.offers.makePending(s, 'idle')) {
        log.push(RP.marginalPending(mv.reason));
      } else {
        var od = s.post.deptName;
        s.post.deptName = ST.content.pickDept ? ST.content.pickDept(rng, band, od) : od;
        if (ST.svc.postpath && ST.svc.postpath.deptFull) s.post.deptName = ST.svc.postpath.deptFull(s, s.post.deptName, s.post.band);
        s.post.core = 0.20;
        E.stampTenure(s, 'post');
        if (ST.svc.postpath) ST.svc.postpath.refresh(s, true);
        /* 项目跟部门不跟人（2026-11-23 用户口径）：边缘化平调换部门 = 调离，原部门未完成项目移交。 */
        if (ST.svc.project && ST.svc.project.onTransfer) ST.svc.project.onTransfer(s, 'marginal', oldPost);
        E.syncPostLine(s);
        /* 同上：边缘化也是换部门，池子必须按新条线净化。
         * 事件更新机制（用户 2026-11-14）：边缘化=变化 → 清空事件池重建 1 年实例。 */
        if (ST.svc.gen && ST.svc.gen.ensureYear) ST.svc.gen.ensureYear(s, true);
        else if (ST.svc.gen && ST.svc.gen.purge) ST.svc.gen.purge(s);
        log.push(RP.marginalPlaced(mv.reason, od, s.post.deptName));
        pushDoc(s, { kind: '平调', title: '边缘化平调', summary: od + ' → ' + s.post.deptName + '，职级不变' });
        /* 池空直改也换部门了：补红头（2026-11-09） */
        archiveRedDocs(s, 'rotate');
      }
    } else {
      log.push(RP.stayPut(mv.reason));
    }
    return name;
  }

  /* 无界面时（Node 跑批、冒烟测试）自动把待选岗位落定；
   * mode: best/worst 为内部跑批策略（按内部含量挑），展示序本身不按含量排。 */
  E.resolvePending = function (s, mode) {
    if (!s.pendingOffer) return null;
    var list = s.pendingOffer.list;
    var idx = 0;
    if (mode === 'rand') idx = Math.floor(ST.svc.rng.stream(s, 'pick').next() * list.length);
    else if (mode === 'best' || mode === 'worst') {
      list.forEach(function (c, i) {
        var v = typeof c.pv === 'number' ? c.pv : 0;
        var cur = typeof list[idx].pv === 'number' ? list[idx].pv : 0;
        if (mode === 'best' ? v > cur : v < cur) idx = i;
      });
    }
    var r = ST.svc.offers.apply(s, idx);
    /* 待择岗也可能是重用时，刷新一次职务显示 */
    if (ST.svc.postpath) ST.svc.postpath.refresh(s, false);
    return r;
  };

  /* 记一条档案（履历/文书都从这里读） */
  function pushDoc(s, d) {
    s.docs = s.docs || [];
    d.y = s.date.y; d.m = s.date.m;
    s.docs.push(d);
    return d;
  }

  /* 红头归档兜底（用户 2026-11-09 定规：晋升、重用、轮岗不管谁发起都要有红头；
   * 不管因为什么发生的调动，职务一变就要有红头文件）。
   * 正常路径在 offers.apply（择岗落地）里入档；这里覆盖**不经过择岗**的直改分支：
   * 择岗池为空/服务缺席的兜底落岗、部门自任股长、4.4 培训转岗。
   * ov 覆盖伪候选个别字段（股长：{ title:'办公室股长', kind:'inner' }）。 */
  function archiveRedDocs(s, type, ov) {
    if (ST.svc.office) ST.svc.office.recordPost(s, true);
    var APs = ST.svc && ST.svc.appoint;
    if (!APs || !APs.appointPack) return null;
    var p = s.post || {};
    var c = {
      lv: s.lv, kind: p.kind || 'staff', band: p.band || 'county',
      sys: p.sys || 'gov', type: type || 'rotate',
      title: p.title, deptName: p.deptName, org: p.org, display: p.title,
      prov: p.prov, city: p.city, county: p.county, town: p.town
    };
    if (ov) for (var k in ov) c[k] = ov[k];
    try {
      var pack = APs.appointPack(s, c, c.type);
      (pack && pack.files ? pack.files : []).forEach(function (f) {
        s.docs = s.docs || [];
        s.docs.push({
          y: s.date.y, m: s.date.m, kind: '任免',
          title: f.docTitle, no: f.docNo,
          org: f.org || '', body: f.body || '', dateText: f.dateText || '',
          to: f.to || '', label: f.label || '', type: f.type || '',
          seal: f.seal || '',
          summary: f.org + ' · ' + f.docTitle,
          text: f.org + '　' + f.docNo + '　' + (f.body || '')
        });
      });
      return pack;
      } catch (e) { return null; }
  }

  /* 降级择岗排队（用户 2026-11-09 定规：任何调动都玩家择岗，降级 1 选 1）。
   * 若当前已有待择岗占道（晋升/重用池未选），不能顶掉玩家的选择权——排队，
   * 下月初无占道时由 nextMonth 弹出「降级 1 选 1」。
   * 处分降级（5.4）与绩效降级（4.4）都走这里。 */
  E.queueDemote = function (s, why) {
    s._pendingDemote = { why: why || '', y: s.date.y, m: s.date.m };
    return true;
  };
  /* 服务层兜底直改时也能补红头（punish.js 等） */
  E.archiveRedDocs = archiveRedDocs;

  /* 现岗快照：把 s.post 拼成 appoint 服务能用的候选形态（免职文书用）。
   * 必须在改岗/改职级**之前**抓取——否则免职通知会被拼到新岗上。 */
  function postSnap(s) {
    var p = (s && s.post) || {};
    return {
      lv: s.lv, kind: p.kind || 'staff', band: p.band || 'county', sys: p.sys || 'gov',
      type: 'demote',
      title: p.title, deptName: p.deptName, org: p.org, display: p.title,
      prov: p.prov, city: p.city, county: p.county, town: p.town
    };
  }
  E.postSnap = postSnap;

  /* 免职红头归档（用户 2026-11-09 定做免职通知模板）：
   * 处分类职务变化——绩效/处分降级、劝退、撤职、开除——「免」的那一半。
   *   opts.penalty = 'dismiss'|'expel'：撤职/开除走《处分决定》体（单份）
   *   opts.quit：劝退走《辞退决定》体（单份）
   *   其余：按任职决策表排免职文件序列（A0/D/P2d 不参与，B1 落 B2 口径） */
  function archiveDismissDocs(s, snap, opts) {
    var APs = ST.svc && ST.svc.appoint;
    if (!APs || !APs.dismissPack || !snap) return null;
    try {
      var pack = APs.dismissPack(s, snap, opts || {});
      (pack && pack.files ? pack.files : []).forEach(function (f) {
        s.docs = s.docs || [];
        s.docs.push({
          y: s.date.y, m: s.date.m, kind: pack.kind || '免职',
          title: f.docTitle, no: f.docNo,
          org: f.org || '', body: f.body || '', dateText: f.dateText || '',
          to: f.to || '', label: f.label || '', type: f.type || '',
          seal: f.seal || '',
          summary: f.org + ' · ' + f.docTitle,
          text: f.org + '　' + f.docNo + '　' + (f.body || '')
        });
      });
      return pack;
    } catch (e) { return null; }
  }
  E.archiveDismissDocs = archiveDismissDocs;

  /* 本月事件。M2 起由 3.5.5 生成引擎按 pushable 投放。 */
  function refreshEvents(s) {
    /* 第5步：月度供给主路径是新 Matter 议程（注意力议程+简报），不再八选四。 */
    if (!ST.svc || !ST.svc.matterCore) { s.monthEvents = null; return; }
    ST.svc.matterCore.monthlySupply(s);
  }

  E.refreshEvents = refreshEvents;

  /* ---------------- 结局判定（七档首命中，2026-12-20 审计修复） ----------------
   * 旧实现用自创职级带（lv>=8 prov / lv>=6 bureau）与 ending.js 七档表错位，
   * 且表本身有空洞（lv10 口碑75 无档），13 局全落平安落地。现按 tiers 的
   * 结构化 cond.when 树自上而下首命中；口碑门槛保留，政绩分档作或条件
   * （终局口碑被月度回归基线 52 牵引够不着 70，政绩是长期核验累计）。 */
  function endingContext(s, ctx) {
    ctx = ctx || {};
    var over = s.over || {};
    var reason = ctx.reason || over.reason || 'retire';
    var demeritKeys = (cfg().ending && cfg().ending.rule.demeritOrAbove) ||
      ['demerit', 'major', 'demote', 'dismiss', 'expel'];
    var hasDemerit = (s.punish || []).some(function (p) {
      return p && demeritKeys.indexOf(p.key) >= 0;
    });
    var pending = false;
    if (ST.svc.punish) {
      try {
        pending = (ST.svc.punish.active && ST.svc.punish.active(s).length > 0) ||
          (ST.svc.punish.pendingEvidence && ST.svc.punish.pendingEvidence(s).length > 0);
      } catch (e) { pending = false; }
    }
    if (s.pendingReview) pending = true;
    var rep = s.core2 && s.core2.ledgers && typeof s.core2.ledgers.rep === 'number'
      ? s.core2.ledgers.rep : (s.attrs && s.attrs.rep) || 0;
    var pol = 0;
    try { pol = ST.model && ST.model.polTotal ? ST.model.polTotal(s) : 0; } catch (e) { pol = 0; }
    if (s.core2 && s.core2.ledgers && typeof s.core2.ledgers.achievement === 'number')
      pol = Math.max(pol, s.core2.ledgers.achievement);
    var bzTab = (cfg().score && cfg().score.bz) || [];
    var idx = s.lv <= 2 ? 0 : (s.lv <= 4 ? 1 : (s.lv <= 6 ? 2 :
      (s.lv <= 8 ? 3 : (s.lv <= 10 ? 4 : 5))));
    var bz = (bzTab[idx] && bzTab[idx].bz) || 420;
    var judicial = ctx.judicialConviction != null ? ctx.judicialConviction
      : !!(over.judgment || (reason === 'expel' && over.transfer));
    return {
      reason: reason,
      lv: ctx.lv != null ? ctx.lv : s.lv,
      reputation: ctx.reputation != null ? ctx.reputation : rep,
      achievement: ctx.achievement != null ? ctx.achievement : pol,
      achievementRatio: ctx.achievementRatio != null ? ctx.achievementRatio : pol / bz,
      hasDemerit: ctx.hasDemerit != null ? ctx.hasDemerit : hasDemerit,
      pendingDiscipline: ctx.pendingDiscipline != null ? ctx.pendingDiscipline : pending,
      judicialConviction: judicial,
      healthZero: ctx.healthZero != null ? ctx.healthZero : reason === 'health',
      normalRetire: ctx.normalRetire != null ? ctx.normalRetire : reason === 'retire',
      outType: ctx.outType || (reason === 'dismiss' || reason === 'expel' ? reason : null)
    };
  }
  function endingMatch(when, c) {
    if (!when) return false;
    return Object.keys(when).every(function (k) {
      var v = when[k];
      if (k === 'anyOf') return v.some(function (w) { return endingMatch(w, c); });
      if (k === 'allOf') return v.every(function (w) { return endingMatch(w, c); });
      if (k === 'not') return !endingMatch(v, c);
      if (k === 'judicialConviction') return c.judicialConviction === v;
      if (k === 'outType') return v.indexOf(c.outType) >= 0;
      if (k === 'healthZero') return c.healthZero === v;
      if (k === 'pendingDiscipline') return c.pendingDiscipline === v;
      if (k === 'normalRetire') return c.normalRetire === v;
      if (k === 'maxDiscipline') return v === null ? !c.hasDemerit : c.hasDemerit;
      if (k === 'lvMin') return c.lv >= v;
      if (k === 'lvMax') return c.lv <= v;
      if (k === 'reputationMin') return c.reputation >= v;
      if (k === 'reputationBelow') return c.reputation < v;
      if (k === 'achievementRatioMin') return c.achievementRatio >= v;
      if (k === 'achievementRatioBelow') return c.achievementRatio < v;
      return false;
    });
  }
  E.endingContext = endingContext;
  E.endingFor = function (s, ctx) {
    var list = (cfg().ending && cfg().ending.tiers) || [];
    var c = endingContext(s, ctx);
    for (var i = 0; i < list.length; i++) {
      if (list[i].cond && endingMatch(list[i].cond.when, c)) return list[i];
    }
    /* when 树已覆盖全部组合（验证脚本全网格实测）；兜底不静默造档名。 */
    return list.filter(function (t) { return t.key === 'safe'; })[0] ||
      { key: 'safe', name: '平安落地', phrase: '' };
  };

  /* 终局落定唯一入口：补 y/m、定档、接 careerSettlement 存 settlement。
   * punish 撤职/开除路径只写 {reason, ending[, judgment]}，由 nextMonth
   * 顶部或结局卡渲染前调用本函数补齐（幂等）。 */
  E.finalizeOver = function (s, over) {
    if (!s) return null;
    if (over) s.over = Object.assign({}, s.over || {}, over);
    if (!s.over) return null;
    if (ST.svc.matterCore && ST.svc.matterCore.syncAttrs) {
      try { ST.svc.matterCore.syncAttrs(s); } catch (e) { /* 结算呈现不阻断终局 */ }
    }
    if (s.over.y == null) s.over.y = s.date && s.date.y;
    if (s.over.m == null) s.over.m = s.date && s.date.m;
    if (!s.over.reason) s.over.reason = 'retire';
    if (!s.over.ending) s.over.ending = E.endingFor(s, { reason: s.over.reason });
    var months = (s.stats && s.stats.months) || 0;
    s.over.years = Math.round(months / 12 * 10) / 10;
    s.over.age = s.age;
    s.over.lv = s.lv;
    var pp = ST.svc.postpath;
    s.over.fullTitle = (pp && pp.fullTitle) ? pp.fullTitle(s)
      : ((s.post && (s.post.title || s.post.deptName)) || '');
    if (!s.over.settlement && ST.svc.matterCore && ST.svc.matterCore.careerSettlement && s.core2) {
      try {
        var profile = ST.svc.matterCore.profileForState
          ? ST.svc.matterCore.profileForState(s) : s.core2.seatProfile;
        s.over.settlement = ST.svc.matterCore.careerSettlement(s.core2, profile);
      } catch (e) { s.over.settlement = null; }
    }
    return s.over;
  };

  /* 主席（lv13）任满 60 月任期结算：任期锚读 stats.months-lastMoveMonth，
   * 与 matter-core 任期口径一致；确认连任后下一任期再满 60 月才再弹。 */
  E.chairTermDue = function (s) {
    if (!s || s.over || s.lv !== 13) return null;
    var served = Math.max(0, ((s.stats && s.stats.months) || 0) - (s.lastMoveMonth || 0));
    var acked = s.chairTermAckedThrough || 0;
    if (served < 60 || served < acked + 60) return null;
    return { servedMonths: served, termNo: Math.floor(served / 60),
      settlement: (ST.svc.matterCore && ST.svc.matterCore.careerSettlement && s.core2)
        ? ST.svc.matterCore.careerSettlement(s.core2,
            ST.svc.matterCore.profileForState ? ST.svc.matterCore.profileForState(s) : null)
        : null };
  };
  E.ackChairTerm = function (s) {
    if (!s) return false;
    var served = Math.max(0, ((s.stats && s.stats.months) || 0) - (s.lastMoveMonth || 0));
    s.chairTermAckedThrough = Math.floor(served / 60) * 60;
    return true;
  };

  /* 本局是否已结束 */
  E.isOver = function (s) { return !!s.over; };

  /* 简报用的进度信息 */
  E.progress = function (s) {
    var startAge = cfg().ranks.startAge || 22;
    var endAge = E.retireAge(s);
    var span = Math.max(1, endAge - startAge);
    return {
      age: s.age,
      startAge: startAge,
      endAge: endAge,
      pct: Math.max(0, Math.min(1, (s.age - startAge) / span)),
      yearsLeft: E.yearsToRetire(s)
    };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
