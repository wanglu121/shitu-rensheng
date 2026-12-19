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
