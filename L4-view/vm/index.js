/* ============================================================================
 * L4-view / vm / index.js —— 视图模型投影层（M2 地基）
 * ----------------------------------------------------------------------------
 * 真源：REDESIGN 6.5「页面渲染 = 纯函数(state) → JSON 视图 → 模板字符串」。
 * 2026-12-19 M2-1 落地。
 *
 * 职责边界（守四句准则一/二：游戏连续、代码可选、不另起炉灶）：
 *   · vm 只读 state 与 ST.svc/ST.rt 公共 API，产出**纯数据 JSON**，不含任何 DOM；
 *   · 不重写玩法——所有数值口径复用引擎服务（progress/postpath/perf/salary/...），
 *     与旧 app.js 读同一真源，保证新旧 UI 显示一致；
 *   · 页面模块拿 JSON 自己拼 DOM/模板字符串，可 headless 断言投影正确性。
 *
 * 分层位置：L4 视图层内部，只依赖 L0-L3，不依赖 app.js 私有函数。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var VM = ST.view = ST.view || {};
  VM.vm = VM.vm || {};

  function num(v, d) { return (typeof v === 'number' && isFinite(v)) ? v : (d || 0); }
  function r0(v) { return Math.round(num(v)); }

  /* 施政页顶部：姓名/年龄/职级/职务/岗位/任期。
   * 职务/岗位口径复用 postpath（与旧 hero 同一真源），避免两版 UI 显示不一致。 */
  VM.vm.identity = function (S) {
    if (!S) return null;
    var pp = ST.svc.postpath, title = (S.post && S.post.title) || '';
    var brief = title, place = '', org = '';
    if (pp) {
      brief = (pp.heroTitle && pp.heroTitle(S)) ||
              (pp.shortTitle && pp.shortTitle(S)) || title;
      place = pp.placePath ? pp.placePath(S) : '';
      org = pp.orgPath ? pp.orgPath(S) : '';
      if (place === '中央' && org && org.indexOf('中央') === 0) place = '';
    }
    var prog = (ST.rt.engine && ST.rt.engine.progress) ? ST.rt.engine.progress(S) : null;
    /* 职级名直读 L0 真源 cfg.ranks.byLv，不依赖 app.js 私有函数。 */
    var R = ST.cfg && ST.cfg.ranks;
    var rk = (R && R.byLv) ? R.byLv(num(S.lv)) : null;
    return {
      name: S.name || '—',
      age: (S.age != null ? S.age : null),
      lv: num(S.lv),
      rank: (rk && rk.name) ? rk.name : ('lv' + num(S.lv)),
      title: brief,
      post: place + (org ? '　' + org : ''),
      tenure: prog ? prog.text || prog.years || null : null
    };
  };

  /* 地方/全国基本面：副科级（lv≥2）起显示，中央用全国维度。
   * 数值口径复用旧 panelCard 的 cfgPanels + initByLevel 上沿。 */
  VM.vm.panels = function (S) {
    if (!S || num(S.lv) < 2) return [];
    var band = (S.post && S.post.band) || 'county';
    /* 面板列表直读 L0 真源 cfg.panel.panels，不依赖 app.js 私有函数。 */
    var cfg = (ST.cfg && ST.cfg.panel && ST.cfg.panel.panels) || [];
    return cfg.map(function (p) {
      var v = num(S.panels && S.panels[p.key], num(p.init, 50));
      var max = num(p.max, 100), min = num(p.min, 0);
      var lv = p.initByLevel && p.initByLevel[band];
      if (lv && lv.length === 2) { max = Math.max(lv[1], v * 1.2); min = 0; }
      return {
        key: p.key, name: p.name, short: p.short, unit: p.unit || '',
        value: r0(v),
        pct: Math.max(0, Math.min(1, (v - min) / Math.max(1e-6, max - min)))
      };
    });
  };

  /* 自身状态：绩效 + 五属性 + 薪酬结余。复用 perf / model / salary / expense。 */
  VM.vm.status = function (S) {
    if (!S) return null;
    var pf = (ST.svc.perf && ST.svc.perf.yearScore) ? ST.svc.perf.yearScore(S) : { score: 0, band: 'pass' };
    var attrs = (ST.model && ST.model.ATTRS) ? ST.model.ATTRS : [];
    var attrRows = attrs.map(function (a) {
      var v = num(S.attrs && S.attrs[a.key]);
      var denom = num(a.max) >= 1000 ? 200 : 100;
      return { key: a.key, name: a.name, value: r0(v),
               pct: Math.max(0, Math.min(1, v / denom)) };
    });
    var salary = 0, monthlyExpense = 0, net = 0;
    if (ST.svc.salary && S.pay) {
      salary = num(ST.svc.salary.monthly && ST.svc.salary.monthly(S));
      var xm = (ST.svc.expense && ST.svc.expense.monthly) ? num(ST.svc.expense.monthly(S)) : 0;
      var due = (ST.svc.asset && ST.svc.asset.monthlyDue) ? num(ST.svc.asset.monthlyDue(S)) : 0;
      monthlyExpense = xm + due;
      net = salary - monthlyExpense;
    }
    var punishN = (ST.svc.punish && ST.svc.punish.records) ? ST.svc.punish.records(S).length : 0;
    /* polTotal 真源读 s.polLedger（开局结构必备字段，存档回填保证）。
     * 投影保持纯函数：缺字段时用空数组副本读，不改传入的 S。 */
    var pol = 0;
    if (ST.model && ST.model.polTotal) {
      pol = r0(ST.model.polTotal(S.polLedger ? S : Object.assign({}, S, { polLedger: [] })));
    }
    return {
      perf: { score: num(pf.score), band: pf.band },
      pol: pol,
      attrs: attrRows,
      money: S.money || 0,
      salary: salary,
      monthlyExpense: monthlyExpense,
      net: net,
      pendingReview: !!S.pendingReview,
      punishRecords: punishN,
      reviewRecords: (S.reviewLog || []).length
    };
  };

  /* 档案速览：上级信任/风险/近期档案变动（档案层只读）。
   * 复用 record.reputation / record.annual，不另造口径。 */
  VM.vm.archiveBrief = function (S) {
    if (!S) return null;
    var R = ST.svc.record;
    var rep = (R && R.reputation) ? r0(R.reputation(S)) : null;
    var annual = (R && R.annualOf) ? R.annualOf(S).slice(-3) : [];
    return {
      reputation: rep,
      risk: r0(S.attrs && S.attrs.risk),
      recentAnnual: annual.map(function (n) {
        return { year: n.year, kind: n.kind, tier: n.tier || null, band: n.band || null };
      })
    };
  };

  /* 办理名额指示：与 events.card 的"已办 X/4"同一口径（EV.SLOTS=4，八选四）。
   * 注意 gen.SLOTS=8 是"本月八张卡"，不是办理名额——两者不同维度，勿混用。
   * 优先复用 view-events.slotsLeft/slotMax（与旧 UI 显示一致），无则回退 gen。 */
  VM.vm.slots = function (S) {
    if (!S) return { used: 0, total: 0, left: 0 };
    var EV = ST.view.events;
    var total = (EV && EV.SLOTS) || 4;
    var left = (EV && EV.slotsLeft) ? num(EV.slotsLeft(S), total)
             : ((ST.svc.gen && ST.svc.gen.slotsLeft) ? num(ST.svc.gen.slotsLeft(S), total) : total);
    return { used: Math.max(0, total - left), total: total, left: left };
  };

  /* 同僚页投影：僚属 · 人脉 · 家庭 · 关系网。
   * 口径说明（守四句准则"游戏连续、不另起炉灶"）：
   *   · 项目现行口径明确"不做好感度、不引入第二套关系数值"（people.js 头注），
   *     故不虚构态度条；同僚"态度"由 attrs.sub/net 与关系人落马状态如实呈现；
   *   · REDESIGN 5.3 的"记忆条目"层在 M1 未落地（无持久实体记忆数组），
   *     故同僚页不展示记忆条目——不编造数据，留待人物生态层落地后再补。
   * 数据源全是现有真源：PE.describe（关系人）+ PE.peers（僚属）+ F.summary（家庭）。 */
  VM.vm.people = function (S) {
    if (!S) return null;
    var PE = ST.svc.people, F = ST.svc.family;
    var relations = (PE && PE.describe) ? PE.describe(S) : [];
    /* 僚属按当前岗位派生（PE.peers），与关系人里的 subordinate 合并去重（按姓名）。 */
    var peers = (PE && PE.peers) ? (PE.peers(S) || []) : [];
    var known = {};
    relations.forEach(function (r) { known[r.name] = 1; });
    var aides = peers.filter(function (p) {
      return p.rel === 'subordinate' && p.name && !known[p.name];
    }).map(function (p) {
      return { name: p.name, post: p.post || '—', rel: p.rel || '僚属',
               relKey: 'subordinate', alive: p.alive !== false, fallen: null };
    });
    var all = relations.concat(aides);
    var fallen = all.filter(function (p) { return !p.alive; }).length;
    var byRel = {};
    all.forEach(function (p) { byRel[p.relKey || p.rel] = (byRel[p.relKey || p.rel] || 0) + 1; });
    return {
      sub: r0(S.attrs && S.attrs.sub),
      net: r0(S.attrs && S.attrs.net),
      relations: all,
      relationCount: all.length,
      fallenCount: fallen,
      byRel: byRel,
      family: (F && F.summary) ? F.summary(S) : '',
      implicated: (S.implicatedPeer && S.implicatedPeer.name) || null
    };
  };

  /* 事项页投影：进行中事项看板。
   * 真源：REDESIGN 6.2（进行中事项看板 · 阶段红绿灯 · 历史事项归档）+ DESIGN-MATTER。
   * 数据源全是现有真源：s.matterState（运行时实例）+ ST.svc.matter.matters（定义）+ DP.byId（条线名）。
   *
   * 口径说明（守四句准则"游戏连续、不另起炉灶"）：
   *   · 阶段红绿灯由定义 stages 序列 × 实例当前 stage 算出（已完成/进行中/未到），
   *     不改 matter 编排逻辑，只做只读投影；
   *   · 关注方（watchers）如实呈现强度——这是 M1 结算学"后果从谁在盯算"的可见面，
   *     不合成"压力总分"这类新数值，避免第二套口径；
   *   · 历史事项归档：内核在事项收束时按既有口径删除实例（_probe_mattersettle 明确断言
   *     "advance 已收束删除事项"），state 中不留归档。故本页不虚构归档条目——留档说明，
   *     待归档层立项后再补。 */
  VM.vm.matters = function (S) {
    if (!S) return null;
    var M = ST.svc.matter;
    var DP = ST.cfg && ST.cfg.deptprofiles;
    var state = S.matterState || {};
    var WATCH_LABEL = { upper: '上级', mass: '群众', peer: '同僚',
                        sub: '部属', disc: '纪检', self: '自身' };
    var SRC_LABEL = { mechanism: '机制互动', threshold: '状态越线', stage: '阶段推进' };

    function ymOf(d) { return ((d && d.y) || 1) * 12 + ((d && d.m) || 1); }
    function back(ym) {          /* y*12+m 还原成年月，供页面显示"起于" */
      var v = num(ym) - 1;
      return { y: Math.floor(v / 12), m: (v % 12) + 1 };
    }
    var nowYm = ymOf(S.date);

    var list = [];
    Object.keys(state).forEach(function (id) {
      var inst = state[id];
      var def = (M && M.matters) ? M.matters[id] : null;
      if (!inst || !def) return;         /* 定义缺失（老档/未注册）不出卡，不外抛 */

      var stages = def.stages || [];
      var idx = stages.indexOf(inst.stage);
      var stagePath = stages.map(function (st, i) {
        return { name: st, state: (i < idx ? 'done' : (i === idx ? 'now' : 'todo')) };
      });

      /* 关注方：强度如实呈现，0 强度（已衰减到底）不列，避免噪声 */
      var watchers = (inst.watchers || [])
        .filter(function (w) { return w && num(w.strength) > 0; })
        .map(function (w) {
          var st = num(w.strength);
          return { type: w.type, label: WATCH_LABEL[w.type] || w.type,
                   strength: Math.round(st * 100) / 100,
                   pct: Math.round(st * 100), hot: st >= 0.6 };
        })
        .sort(function (a, b) { return b.strength - a.strength; });

      var domains = (inst.domain || []).map(function (d) {
        /* DP.byId 对未注册 id 会回退到 dept 档案——那会把生僻条线静默显示成错名，
         * 故用返回档案的 id 回比：一致才取名，否则原样显示 id（宁缺不错）。 */
        var pf = (DP && DP.byId) ? DP.byId(d) : null;
        var name = (pf && pf.id === d && pf.name) ? pf.name : d;
        return { id: d, name: name };
      });

      list.push({
        id: id,
        title: (def.title && typeof def.title === 'string') ? def.title : id,
        stage: inst.stage,
        stageIdx: idx,
        stageTotal: stages.length,
        stagePath: stagePath,
        stageText: (idx >= 0 ? (idx + 1) + '/' + stages.length + ' ' + inst.stage : inst.stage),
        progress: stages.length ? Math.round((Math.max(0, idx) / Math.max(1, stages.length - 1)) * 100) : 0,
        watchers: watchers,
        hotCount: watchers.filter(function (w) { return w.hot; }).length,
        domains: domains,
        source: inst.source || null,
        sourceLabel: SRC_LABEL[inst.source] || '—',
        liability: inst.liability || null,
        background: !!inst.background,
        since: back(inst.at),
        months: Math.max(0, nowYm - num(inst.at))
      });
    });

    /* 排序：在场（未退居背景）优先，其次阶段靠后的在前（戏份更足），再次早起的在前 */
    list.sort(function (a, b) {
      if (!!a.background !== !!b.background) return a.background ? 1 : -1;
      if (a.stageIdx !== b.stageIdx) return b.stageIdx - a.stageIdx;
      return b.months - a.months;
    });

    var bySource = {}, byDomain = {}, hot = 0, background = 0;
    list.forEach(function (m) {
      bySource[m.sourceLabel] = (bySource[m.sourceLabel] || 0) + 1;
      if (m.hotCount) hot++;
      if (m.background) background++;
      m.domains.forEach(function (d) { byDomain[d.name] = (byDomain[d.name] || 0) + 1; });
    });

    /* 历史归档（M2-5）：读 s.matterLog（收束时由 matter.archive 旁挂写入）。
     * 倒序（最近收束在前）——玩家最关心"刚办完的那件事"。 */
    var TIER_LABEL = { great: '办得漂亮', good: '办妥', pass: '勉强过关',
                       poor: '办砸', idle: '未及经手' };
    var archive = (S.matterLog || []).slice().reverse().map(function (a) {
      var domains = (a.domains || []).map(function (d) {
        var pf = (DP && DP.byId) ? DP.byId(d) : null;
        return { id: d, name: (pf && pf.id === d && pf.name) ? pf.name : d };
      });
      return {
        id: a.id,
        title: a.title || a.id,
        stage: a.stage || '',
        endY: num(a.endY) || 1,
        endM: num(a.endM) || 1,
        months: num(a.months),
        tier: a.tier || null,
        tierLabel: TIER_LABEL[a.tier] || '—',
        sourceLabel: SRC_LABEL[a.source] || '—',
        liability: a.liability || null,
        domains: domains
      };
    });

    return {
      list: list,
      count: list.length,
      active: list.length - background,
      background: background,
      hot: hot,
      bySource: bySource,
      byDomain: byDomain,
      archive: archive,
      archiveCount: archive.length,
      date: { y: num(S.date && S.date.y), m: num(S.date && S.date.m) }
    };
  };

  /* 履历页投影：任职文书流 + 考核评级史 + 奖惩记录。
   * 真源：REDESIGN 6.2 履历页（任职文书流 · 考核评级史 · 奖惩记录）。
   *
   * 数据源全是现有真源：
   *   · 任职区间：R.career（postHis + 当前 post 合并的连续区间）
   *   · 考核评级史：R.annualOf 的 appraisal 节点（年度考核定级，band 走 perf.bandName）
   *   · 人事节点：R.annualOf 的 personnel 节点（上级考核/班子调整窗口）
   *   · 任职文书流：s.docs 中任免类
   *   · 奖惩记录：s.punish（结构化：档位/期间/是否降级/是否解除）
   *
   * 分区口径（防重复）：处分会同时写 s.punish 与 s.docs（punish.js 落档时一并 push
   * kind='处分' 的文书）。故文书流**只取任免类**，处分一律走奖惩记录区，
   * 同一件事不在两区重复出现。审查类文书归"审查"另计，不混入任免流。
   */
  VM.vm.career = function (S) {
    if (!S) return null;
    var R = ST.svc.record, PERF = ST.svc.perf;
    var now = { y: num(S.date && S.date.y), m: num(S.date && S.date.m) };

    /* 任职区间：R.career 会顺带回填 s.record.career（读操作带写，视作既有真源行为）。 */
    var intervals = [];
    if (R && R.career) {
      try { intervals = R.career(S) || []; } catch (e) { intervals = []; }
    }
    var posts = intervals.map(function (p) {
      var span = (p.endY - p.startY) * 12 + (p.endM - p.startM);
      return {
        startY: num(p.startY) || 1, startM: num(p.startM) || 1,
        endY: num(p.endY) || 1, endM: num(p.endM) || 1,
        lv: num(p.lv),
        title: p.title || '—',
        dept: p.dept || '',
        chief: !!p.chief,
        current: !!p.current,
        years: Math.max(0, Math.round(span / 12 * 10) / 10)
      };
    });
    /* 倒序：最近一段在最前 */
    posts.reverse();

    /* 考核评级史 + 人事节点 */
    var annual = [];
    if (R && R.annualOf) {
      try { annual = R.annualOf(S) || []; } catch (e) { annual = []; }
    }
    var bandName = (PERF && PERF.bandName) ? PERF.bandName : {};
    var appraisals = [], personnel = [];
    annual.forEach(function (a) {
      var band = a.tier || a.band || null;
      var item = {
        year: num(a.year) || 1,
        score: (typeof a.score === 'number') ? a.score : null,
        band: band,
        bandLabel: band ? (bandName[band] || band) : '—',
        note: a.note || null
      };
      if (a.kind === 'personnel') {
        personnel.push({
          year: item.year, called: !!a.called, ok: !!a.ok,
          tier: a.tier || null,
          tierLabel: a.tier ? (bandName[a.tier] || a.tier) : null,
          note: a.note || null
        });
      } else {
        appraisals.push(item);
      }
    });
    appraisals.reverse();   /* 最近年度在前 */

    /* 奖惩记录：s.punish 结构化记录（倒序） */
    var PUN = ST.svc.punish;
    var punishments = (PUN && PUN.records) ? (PUN.records(S) || []) : (S.punish || []);
    var puns = punishments.slice().sort(function (a, b) {
      return (num(b.y) * 12 + num(b.m)) - (num(a.y) * 12 + num(a.m));
    }).map(function (p) {
      var period = (p.periodYears == null) ? null : num(p.periodYears);
      return {
        key: p.key || '', name: p.name || '处分',
        y: num(p.y) || 1, m: num(p.m) || 1,
        periodYears: period,
        endY: (p.endY == null) ? null : num(p.endY),
        released: !!p.released,
        demoted: !!p.demoted,
        fromReview: !!p.fromReview,
        note: p.note || '',
        active: !p.released && (p.endY == null || num(p.y) < num(p.endY))
      };
    });

    /* 任职文书流：只取任免类（处分走奖惩区、审查另计，避免重复）。
     * 按年月倒序而非依赖 push 顺序——旧 UI 档案浮层同样按年月排序，口径一致。 */
    var docs = (S.docs || []).filter(function (d) {
      return d.kind === '任免' || d.kind === '免职';
    }).slice().sort(function (a, b) {
      return (num(b.y) * 12 + num(b.m)) - (num(a.y) * 12 + num(a.m));
    }).map(function (d) {
      return {
        y: num(d.y) || 1, m: num(d.m) || 1,
        kind: d.kind,
        title: d.title || d.name || '任免',
        no: d.no || '',
        org: d.org || '',
        body: d.body || d.summary || '',
        text: d.text || ''
      };
    });

    return {
      posts: posts,
      postCount: posts.length,
      appraisals: appraisals,
      appraisalCount: appraisals.length,
      personnel: personnel,
      personnelCount: personnel.length,
      punishments: puns,
      punishCount: puns.length,
      punishActive: puns.filter(function (p) { return p.active; }).length,
      docs: docs,
      docCount: docs.length,
      now: now
    };
  };

  /* 资产页投影：房产/车辆 · 收支台账 · 月度结余 + 资产净值。
   * 真源：REDESIGN 6.2 资产页（房产/车辆 · 收支台账 · 月度结余 · 资产净值）。
   *
   * 数据源全是现有真源：
   *   · 资产净值与持仓：A.detail（现金/房产/车辆/股票/贷款，一次算清）
   *   · 月度收支台账：X.summary（expense 服务：收入/月供/支出/结余/分项）
   *   · 资产往来流水：s.assetLog（买卖/贷款/非法所得等实际发生的进出）
   *
   * 口径说明：
   *   · 金额单位统一为**元**（引擎原生单位），格式化在页面层做（万/元），
   *     与旧 UI fmtMoney 同口径，避免两处显示不一致；
   *   · 违法所得与违规实物资产如实呈现（沿用旧 UI 置灰口径），不隐藏——
   *     资产页的作用是让玩家看清身家构成与来路风险，不是替玩家遮掩；
   *   · 「月度结余」取 X.summary.net（常规月结余，一次性支出另列），
   *     而非 netThisMonth——后者会把年货/住院/升学算进去，忽正忽负。
   */
  VM.vm.assets = function (S) {
    if (!S) return null;
    var A = ST.svc.asset, X = ST.svc.expense;

    var d = null, sum = null;
    try { d = (A && A.detail) ? A.detail(S) : null; } catch (e) { d = null; }
    try { sum = (X && X.summary) ? X.summary(S) : null; } catch (e) { sum = null; }
    if (!d) return null;

    var house = d.house ? { key: d.house.key, name: d.house.name, val: num(d.houseVal) } : null;
    var car = d.car ? { key: d.car.key, name: d.car.name, val: num(d.carVal) } : null;

    /* 股票持仓（只列持有数量>0 的，无持仓不占版面） */
    var stocks = [];
    if (A && A.market) {
      try {
        stocks = (A.market(S) || []).filter(function (m) { return num(m.qty) > 0; })
          .map(function (m) {
            return {
              code: m.code, name: m.name, qty: num(m.qty),
              price: num(m.price), prev: num(m.prev), chg: num(m.chg),
              value: num(m.value), cost: num(m.cost), dirty: num(m.dirty)
            };
          });
      } catch (e) { stocks = []; }
    }

    /* 贷款 */
    var loans = (d.loans || []).map(function (l) {
      return {
        name: l.name || '贷款',
        principal: num(l.principal),
        owed: num(l.owed),
        pay: num(l.pay),
        months: num(l.months),
        rate: num(l.rate),
        overdue: num(l.overdue)
      };
    });

    /* 违规实物资产（受贿送来的房/车，按行情估值计入身家） */
    var illicit = (d.illicitProps || []).map(function (p) {
      return { kind: p.kind, name: p.name || '', val: num(p.value != null ? p.value : 0) };
    });

    /* 月度收支台账：常规项分项 + 一次性支出另列 */
    var parts = ((sum && sum.parts) || []).map(function (p) {
      return { key: p.key, name: p.name, amount: num(p.amount), note: p.note || '' };
    });
    var extras = ((sum && sum.extras) || []).map(function (p) {
      return { key: p.key, name: p.name, amount: num(p.amount), note: p.note || '' };
    });

    /* 资产往来流水（倒序：最近在前） */
    var LOG_LABEL = {
      'illegal': '非法所得', 'bribe': '受贿', 'loan': '购置贷款',
      'prop-sell': '出售资产', 'illicit-prop': '违规房产车辆',
      'illicit-prop-sell': '变现违规资产', 'illicit-stock': '违规股票',
      'illicit-stock-sell': '变现违规股票',
      'loan-done': '还清贷款', 'loan-overdue': '月供逾期', 'loan-seize': '资产被收走'
    };
    var logs = (S.assetLog || []).slice().sort(function (a, b) {
      return (num(b.y) * 12 + num(b.m)) - (num(a.y) * 12 + num(a.m));
    }).map(function (l) {
      return {
        y: num(l.y) || 1, m: num(l.m) || 1,
        kind: l.kind || '',
        kindLabel: LOG_LABEL[l.kind] || l.kind || '资产往来',
        amount: num(l.amount),
        note: l.note || ''
      };
    });

    return {
      cash: num(d.cash),
      totalCash: num(d.totalCash),
      illegal: num(d.illegal),
      house: house, car: car,
      houseVal: num(d.houseVal), carVal: num(d.carVal),
      stockVal: num(d.stockVal),
      stocks: stocks,
      illicit: illicit,
      illicitVal: num(d.illicitPropVal) + num(d.illicitStock),
      debt: num(d.debt),
      loans: loans,
      loanCount: loans.length,
      monthlyDue: num(d.monthlyDue),
      total: num(d.total),
      line: num(d.line),
      incomeTotal: num(d.income),
      spentTotal: num(d.spent),
      monthly: {
        income: num(sum && sum.income),
        due: num(sum && sum.due),
        expense: num(sum && sum.expense),
        extra: num(sum && sum.extra),
        net: num(sum && sum.net),
        netThisMonth: num(sum && sum.netThisMonth),
        short: num(sum && sum.short),
        streak: num(sum && sum.streak)
      },
      parts: parts,
      extras: extras,
      logs: logs,
      logCount: logs.length,
      date: { y: num(S.date && S.date.y), m: num(S.date && S.date.m) }
    };
  };

  /* 施政页总投影：一次调用拿到页面所需全部 JSON。 */
  VM.vm.govern = function (S) {
    if (!S) return null;
    return {
      identity: VM.vm.identity(S),
      panels: VM.vm.panels(S),
      status: VM.vm.status(S),
      archiveBrief: VM.vm.archiveBrief(S),
      slots: VM.vm.slots(S),
      date: { y: num(S.date && S.date.y), m: num(S.date && S.date.m) },
      over: !!S.over
    };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
