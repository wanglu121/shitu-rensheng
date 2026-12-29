/* ============================================================================
 * L2-services / panel.js —— 面板的派生量（每月末重算）
 * ----------------------------------------------------------------------------
 * 9 格里只有 4 格会被事件直接改动（gdp / budget / env / debt，见 settle.panelDelta），
 * 其余 5 格是「派生量」，不该自己乱跳，但也不能永远不动：
 *
 *   常住人口    —— 跟 GDP 弱相关（产业起来了人回来，GDP 塌了人外流），弹性 0.3
 *   居民收入    —— 跟 GDP 相关，弹性 0.5（增长的果实传导到居民，但慢于总量）
 *   工业地价    —— 跟 GDP 相关，弹性 0.4
 *   举债成本    —— 看债务率（debt/gdp）：越过 0.8 的警戒线开始抬升
 *   可用地块    —— 用掉就不再回来（只由具体事件扣减，本文件不碰）
 *
 * 基准值 base 在开局时快照一次，之后都按「相对开局倍数」算，避免连年复利漂移。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var PN = ST.svc.panel = {};

  /* 9 格面板 key（与 L0-config/panel.js 同序）；月变化账按此记自然漂移。 */
  var PANEL_KEYS = ['gdp', 'budget', 'pop', 'env', 'debt', 'land',
    'income', 'landPrice', 'finCost'];

  PN.snapshot = function (s) {
    s.panelBase = {
      gdp: s.panels.gdp, income: s.panels.income,
      landPrice: s.panels.landPrice, finCost: s.panels.finCost,
      pop: s.panels.pop, debt: s.panels.debt
    };
  };

  function clampPanel(key, v) {
    var P = (ST.cfg.panel && ST.cfg.panel.panels) || [];
    for (var i = 0; i < P.length; i++) {
      if (P[i].key !== key) continue;
      var lo = typeof P[i].min === 'number' ? P[i].min : 0;
      var hi = typeof P[i].max === 'number' ? P[i].max : 1e9;
      return Math.max(lo, Math.min(hi, v));
    }
    return v;
  }

  PN.derive = function (s) {
    if (!s.panelBase) PN.snapshot(s);
    var B = s.panelBase, g = B.gdp > 0 ? s.panels.gdp / B.gdp : 1;
    if (!isFinite(g) || g <= 0) g = 0.01;
    var gp = function (e) { return Math.pow(g, e); };

    if (typeof s.panels.income === 'number') {
      s.panels.income = clampPanel('income', (typeof B.income==='number'?B.income:s.panels.income) * gp(0.5));
    }
    if (typeof s.panels.landPrice === 'number') {
      s.panels.landPrice = clampPanel('landPrice', (typeof B.landPrice==='number'?B.landPrice:s.panels.landPrice) * gp(0.4));
    }
    if (typeof s.panels.pop === 'number') {
      /* 人口只做小幅修正：开局值当作长期均衡，最多 ±8% */
      var k = Math.max(0.92, Math.min(1.08, gp(0.3)));
      s.panels.pop = clampPanel('pop', (typeof B.pop==='number'?B.pop:s.panels.pop) * k);
    }
    /* 举债成本：债务率越过 0.8 之后每 0.1 抬 1 个百分点 */
    if (typeof s.panels.debt === 'number' && s.panels.gdp > 0) {
      var ratio = s.panels.debt / s.panels.gdp;
      var warn = (ST.cfg.panel.debtRatio && ST.cfg.panel.debtRatio.warnAt) || 0.8;
      var extra = Math.max(0, ratio - warn) * 10;
      s.panels.finCost = clampPanel('finCost', (typeof B.finCost==='number'?B.finCost:3) + extra);
    }
    return s.panels;
  };

  PN.debtRatio = function (s) {
    if (!s.panels.gdp) return 0;
    return s.panels.debt / s.panels.gdp;
  };


  /* ---- 地方年度账（2026-12-21 数据策略）：s.panels 不再是静态盘。
   * 月结 tick 按属地画像产业热度/财政压力推进 GDP/财政/债务，
   * 在手项目债务维度入债务余额；年末落 annual，同比读账不造数。
   * 按属地分账，调动换属地保留旧账、新属地新账。 ---- */
  function placeKey(s) {
    var post = s.post || {};
    return derivedPlace(s) + '|' + effectiveBand(s);
  }
  PN.placeLedger = function (s) {
    s.placeLedger = s.placeLedger || {};
    var k = placeKey(s);
    if (!s.placeLedger[k]) {
      if (!s.panelBase) PN.snapshot(s);
      s.placeLedger[k] = { place: derivedPlace(s),
        band: effectiveBand(s),
        base: { gdp: s.panels.gdp, budget: s.panels.budget,
          pop: s.panels.pop, debt: s.panels.debt },
        annual: [], lastTick: null };
    }
    return s.placeLedger[k];
  };
  /* ---- 项目投入账（2026-12-29 双向联动审计）----
   * 此前 core2.projects 只有进度/质量等抽象指数，面板「在建项目
   * 投入账」读的 investTotal/monthInvest 全仓无人写入，月投不扣
   * 财政、运营不回流，事件立项也不建账。口径：种子项目首次月结
   * 按当属地年财政收入×影响权重定总投（县20亿/影响35≈0.18亿、
   * 建设期18个月、回收期6年，三项在建月投合计约占月结余两成余），
   * 已投按进度折算不追溯扣账；事件立项建账带真值不走派生。
   * 月结只结本座位项目（离任项目继任者付），建设期月投扣余额、
   * 运营期回收入余额，逐项记决策账带项目名，扣满总投停扣、
   * 回收封顶总投1.2倍。余额扣成负数由下月财政月结转债务。 */
  PN.projectInvestView = function (s, p) {
    if (!s || !s.panels || !p) return null;
    if (typeof p.investTotal !== 'number' || !(p.investTotal > 0)) {
      var budget = Math.max(0, num(s.panels.budget, 0));
      var impact = clampNum(num(p.impact, 30), 10, 60);
      p.investTotal = budget * impact / 100 * 0.025;
      p.buildMonths = 18;
      p.monthInvest = p.investTotal / p.buildMonths;
      p.firstInvest = p.monthInvest * 2;
      p.paybackYears = 6;
      p.investedSoFar = p.status === 'operating' ? p.investTotal
        : p.investTotal * clampNum(num(p.progress, 0), 0, 100) / 100;
      p.recoveredSoFar = 0;
      p.investDerived = true;
    }
    if (typeof p.monthInvest !== 'number')
      p.monthInvest = p.investTotal / (p.buildMonths || 18);
    if (typeof p.investedSoFar !== 'number')
      p.investedSoFar = p.status === 'operating' ? p.investTotal : 0;
    if (typeof p.recoveredSoFar !== 'number') p.recoveredSoFar = 0;
    if (typeof p.paybackYears !== 'number') p.paybackYears = 6;
    return p;
  };
  function settleProjectsMonth(s, ym) {
    var out = { balanceDelta: 0, entries: [] };
    var core = s.core2;
    if (!core || !Array.isArray(core.projects) || !core.projects.length)
      return out;
    var f = PN.fiscalView(s);
    if (!f) return out;
    var MC = ST.svc.matterCore;
    var profile = core.seatProfile || null;
    core.projects.forEach(function (p) {
      if (!p || (p.status !== 'active' && p.status !== 'operating'))
        return;
      if (profile && MC && MC.projectMatchesProfile &&
          !MC.projectMatchesProfile(p, profile)) return;
      PN.projectInvestView(s, p);
      var delta = 0, source = null;
      if (p.status === 'active') {
        var remain = Math.max(0, p.investTotal - p.investedSoFar);
        var pay = Math.min(p.monthInvest, remain);
        if (pay > 1e-9) {
          p.investedSoFar += pay;
          delta = -pay;
          source = '项目月投·' + p.name;
        }
      } else {
        var cap = Math.max(0, p.investTotal * 1.2 - p.recoveredSoFar);
        var back = Math.min(
          p.investTotal / (Math.max(1, p.paybackYears) * 12), cap);
        if (back > 1e-9) {
          p.recoveredSoFar += back;
          delta = back;
          source = '项目运营回收·' + p.name;
        }
      }
      if (delta && source) {
        f.balance += delta;
        out.balanceDelta += delta;
        out.entries.push({ key: 'balance', decision: delta,
          source: source });
        pushMonthLedger(s, ym, 'balance', 0, delta, source);
      }
    });
    if (out.entries.length) syncFiscalDerived(s, f);
    return out;
  }
  PN.settleProjectsMonth = settleProjectsMonth;
  PN.tickMonth = function (s) {
    if (!s.panels || s.over) return;
    var led = PN.placeLedger(s);
    var ym = (s.date && s.date.y) + '-' + (s.date && s.date.m);
    if (led.lastTick === ym) return;
    led.lastTick = ym;
    /* 月变化账的自然漂移基线：tick 前快照 9 格，tick 后差值即自然部分。 */
    var beforeTick = {};
    PANEL_KEYS.forEach(function (k) { beforeTick[k] = s.panels[k]; });
    var MC = ST.svc.matterCore;
    var pp = MC && MC.placeProfileFor
      ? MC.placeProfileFor({ place: led.place, band: led.band }, null, s.seed) : null;
    var heat = pp ? pp.industryHeat : 55;
    var fiscal = pp ? pp.fiscalStress : 55;
    /* 年增速：产业热度 38→3.5%，90→9.5%；财政压力拖累 0~1.5pt */
    var gdpAnnual = 0.035 + (heat - 38) / 52 * 0.06 - Math.max(0, fiscal - 60) / 40 * 0.015;
    var projects = (s.core2 && s.core2.projects) || [];
    var active = projects.filter(function (p) {
      return p.status === 'active' || p.status === 'operating'; });
    var projBoost = Math.min(0.012, active.length * 0.002);
    s.panels.gdp *= 1 + (gdpAnnual + projBoost) / 12;
    s.panels.budget *= 1 + (gdpAnnual * 0.8) / 12;
    /* 债务：项目建设期举债、运营期偿还；财政压力高时净增 */
    var debtDelta = 0;
    active.forEach(function (p) {
      var scale = (p.impact || 50) / 50;
      debtDelta += (p.status === 'operating' ? -0.0015 : 0.0025) * scale;
    });
    s.panels.debt *= 1 + debtDelta + Math.max(0, fiscal - 65) / 35 * 0.002;
    if (s.panels.debt < 0) s.panels.debt = 0;
    PN.derive(s);
    /* 财政月结（2026-12-25 财政透明）：月收入入库、月支出扣余额，
     * 余额为负转债务并标 deficit；自然漂移与决策效应分账记
     * s.panelMonthLedger，进月清旧月（保留本月已记的决策账）。 */
    var settle = settleFiscalMonth(s, ym);
    pruneMonthLedger(s, ym);
    /* 项目投入账月结：建设期月投扣余额、运营期回收入余额，
     * 逐项记决策账（见 settleProjectsMonth）。 */
    settleProjectsMonth(s, ym);
    PANEL_KEYS.forEach(function (k) {
      var d = (typeof s.panels[k] === 'number' &&
          typeof beforeTick[k] === 'number')
        ? s.panels[k] - beforeTick[k] : 0;
      if (k === 'debt') d -= settle.debtFromDeficit;
      if (Math.abs(d) > 1e-9)
        pushMonthLedger(s, ym, k, d, 0, '自然漂移');
    });
    if (settle.debtFromDeficit > 0)
      pushMonthLedger(s, ym, 'debt', settle.debtFromDeficit, 0, '赤字转债务');
    if (Math.abs(settle.balanceDelta) > 1e-9)
      pushMonthLedger(s, ym, 'balance', settle.balanceDelta, 0, '财政月结');
    if (s.date && s.date.m === 1) {
      if (PN.rotateRoster) PN.rotateRoster(s);
      if (PN.rotateSystemRoster) PN.rotateSystemRoster(s);
    }
    if (s.date && s.date.m === 12) {
      led.annual.push({ y: s.date.y, gdp: s.panels.gdp,
        budget: s.panels.budget, pop: s.panels.pop, debt: s.panels.debt,
        debtRatio: s.panels.budget ? s.panels.debt / s.panels.budget * 100 : 0 });
      if (led.annual.length > 60) led.annual.splice(0, 10);
    }
  };
  /* 数值带：当前值 + 同比（读 annual 账；首年与开局 base 年化对比，
   * 口径在展示层标注「较入职时年化」不冒充统计同比）。 */
  PN.statBand = function (s) {
    var led = PN.placeLedger(s);
    var prev = led.annual.length ? led.annual[led.annual.length - 1] : null;
    var months = Math.max(1, ((s.stats && s.stats.months) || 0) + 1);
    function yoy(cur, key) {
      if (prev && typeof prev[key] === 'number' && prev[key] > 0)
        return (cur / prev[key] - 1) * 100;
      var base = led.base[key];
      if (!(base > 0)) return null;
      return (Math.pow(cur / base, 12 / Math.max(1, months)) - 1) * 100;
    }
    var ratio = s.panels.budget ? s.panels.debt / s.panels.budget * 100 : 0;
    var prevRatio = prev ? prev.debtRatio
      : (led.base.budget ? led.base.debt / led.base.budget * 100 : ratio);
    var deltaLabel = prev && months >= 12 ? '同比' : '较入职时年化';
    /* 年主显 + 月副显（2026-12-25 面板联动）：旧字段原样保留，
     * 新增 monthDelta/naturalDelta/decisionDelta（本月变化拆自然/
     * 你的决策，单位同格；债务率格为个百分点）与相对百分比
     * monthDeltaPct 等；财政收入格另带完成预算% 一组字段。 */
    var fv = PN.fiscalView(s);
    var sum = PN.monthLedgerSummary(s).byKey;
    function enrich(cell, ledgerKey, scale) {
      var e = sum[ledgerKey] || { natural: 0, decision: 0 };
      cell.naturalDelta = e.natural * scale;
      cell.decisionDelta = e.decision * scale;
      cell.monthDelta = cell.naturalDelta + cell.decisionDelta;
      var baseVal = cell.value - cell.monthDelta;
      cell.monthDeltaPct = baseVal ? cell.monthDelta / baseVal * 100 : 0;
      cell.naturalDeltaPct = baseVal ? cell.naturalDelta / baseVal * 100 : 0;
      cell.decisionDeltaPct = baseVal
        ? cell.decisionDelta / baseVal * 100 : 0;
      return cell;
    }
    /* L2 出口取整：value/delta 一位小数（内部账仍保全精度，
     * 只在 statBand 派生出口收口，展示层不再裸拼长浮点）。 */
    function r1(v) {
      return (typeof v === 'number' && isFinite(v))
        ? Math.round(v * 10) / 10 : v;
    }
    var budgetCell = enrich(
      { key: 'budget', name: '一般公共预算收入', value: r1(s.panels.budget), unit: '亿元', delta: r1(yoy(s.panels.budget, 'budget')), deltaLabel: deltaLabel, goodWhenUp: true },
      'budget', 1);
    if (fv) {
      budgetCell.budgetPct = fv.budgetPct;
      budgetCell.yearIncome = fv.yearIncome;
      budgetCell.budgetTarget = fv.budgetTarget;
      budgetCell.schedulePct = fv.schedulePct;
      budgetCell.budgetGapPct = fv.budgetGapPct;
    }
    return [
      enrich({ key: 'gdp', name: '地区生产总值', value: r1(s.panels.gdp), unit: '亿元', delta: r1(yoy(s.panels.gdp, 'gdp')), deltaLabel: deltaLabel, goodWhenUp: true }, 'gdp', 1),
      budgetCell,
      enrich({ key: 'pop', name: '常住人口', value: r1(s.panels.pop), unit: '万人', delta: r1(yoy(s.panels.pop, 'pop')), deltaLabel: deltaLabel, goodWhenUp: true }, 'pop', 1),
      /* 债务账记亿元，债务率副显换算个百分点（÷当年预算收入）。 */
      enrich({ key: 'debtRatio', name: '政府债务率', value: r1(ratio), unit: '%', delta: r1(ratio - prevRatio), deltaUnit: '个百分点', deltaLabel: deltaLabel, goodWhenUp: false },
        'debt', s.panels.budget ? 100 / s.panels.budget : 0)
    ];
  };

  /* ======================================================================
   * 财政透明与面板联动账（2026-12-25，设计稿第八节 + 第三四节）
   * ----------------------------------------------------------------------
   * 财政盘子真值落 s.fiscal（亿元）：balance 余额 / monthlyIncome
   * 月收入 / monthlyExpense 月支出 / monthlySurplus 月结余 / debt
   * 债务余额（与 panels.debt 同步，panels 为真源）/ debtRatio
   * 债务率%（=debt/budget*100，与 statBand 同口径）/ yearIncome
   * 当年累计收入 / budgetTarget 年初预算 / budgetPct 完成预算% /
   * schedulePct 时序进度% / budgetGapPct 完成-时序（个百分点）/
   * deficit 赤字标红 / deficitAmount 最近一次赤字转债务额。
   * 口径：月初入库——tickMonth 进新月即结该月收入支出；初始化时
   * 当年累计按已到月份计（m 月 = m 个月收入），lastSettledMonth
   * 防初始化当月被 tick 重复结算。调动换属地：旧盘子存回旧属地
   * placeLedger、新属地恢复其旧盘子或重新派生，不串账。
   * 月变化账 s.panelMonthLedger = [{month:'y-m', key, natural,
   * decision, source}]，key 为 9 格 key 或 'balance'；金额单位同
   * 格（亿元/亩/万人…），budget 决策账另带 pct（占年初预算百分点）。
   * 进月清旧月。单月决策对财政收入的效应（deltaBudgetPct）累计
   * 封顶 ±1.5 个百分点；余额/债务/地块是存量，按实际金额走
   * （项目首投真实扣余额，设计稿第八节），债务/地块不得为负。
   * ==================================================================== */
  function num(v, dflt) {
    return (typeof v === 'number' && isFinite(v)) ? v : dflt;
  }
  function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function curYm(s) {
    return ((s.date && s.date.y) || 1) + '-' + ((s.date && s.date.m) || 1);
  }
  function ymNum(ym) {
    var p = String(ym || '').split('-');
    return (parseInt(p[0], 10) || 0) * 12 + (parseInt(p[1], 10) || 0);
  }
  function normMonth(s, month) {
    if (typeof month === 'string' && /^\d+-\d+$/.test(month)) return month;
    if (typeof month === 'number' && isFinite(month))
      return ((s.date && s.date.y) || 1) + '-' + month;
    if (month && typeof month === 'object' && month.y && month.m)
      return month.y + '-' + month.m;
    return curYm(s);
  }
  /* 确定性种子哈希（不用 Math.random，同一存档每次派生一致）。 */
  function hashStr(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h;
  }
  function placeProfile(s) {
    var MC = ST.svc.matterCore;
    if (!MC || !MC.placeProfileFor) return null;
    try {
      return MC.placeProfileFor({ place: derivedPlace(s),
        band: effectiveBand(s) }, null, s.seed);
    } catch (e) { return null; }
  }
  /* 月支出占月收入比：债务率/财政压力越高越紧，夹 88%–98%。
   * 例：债务率 68%、财政压力中游 → 约 92%（设计稿例 9.2/10）。 */
  function expenseRatioFor(s, debtRatioPct) {
    var pp = placeProfile(s);
    var byDebt = clampNum((debtRatioPct - 20) / 120, 0, 1);
    var byStress = pp && typeof pp.fiscalStress === 'number'
      ? clampNum((pp.fiscalStress - 35) / 60, 0, 1) : byDebt;
    return 0.88 + 0.10 * (0.7 * byDebt + 0.3 * byStress);
  }
  function syncFiscalDerived(s, f) {
    var budget = num(s.panels && s.panels.budget, 0);
    f.debt = num(s.panels && s.panels.debt, 0);
    f.monthlySurplus = f.monthlyIncome - f.monthlyExpense;
    f.debtRatio = budget > 0 ? f.debt / budget * 100 : 0;
    f.debtRatioPct = f.debtRatio;
    f.budgetPct = f.budgetTarget > 0
      ? f.yearIncome / f.budgetTarget * 100 : 0;
    var m = clampNum((s.date && s.date.m) || 1, 1, 12);
    f.schedulePct = m / 12 * 100;
    f.budgetGapPct = f.budgetPct - f.schedulePct;
    /* UI 别名（地方页按 month* 读）。 */
    f.monthIncome = f.monthlyIncome;
    f.monthExpense = f.monthlyExpense;
    f.monthSurplus = f.monthlySurplus;
    f.budgetDonePct = f.budgetPct;
    if (f.balance < 0) f.deficit = true;
    return f;
  }
  function initFiscal(s, key) {
    var annual = Math.max(0, num(s.panels.budget, 0));
    var monthlyIncome = annual / 12;
    var ratio = annual > 0 ? num(s.panels.debt, 0) / annual * 100 : 0;
    var expenseRatio = expenseRatioFor(s, ratio);
    var monthlyExpense = monthlyIncome * expenseRatio;
    var surplus = monthlyIncome - monthlyExpense;
    /* 余额 = 月结余 × 6–18 个月，月数由种子+属地确定性派生。 */
    var months = 6 + hashStr(String(s.seed || '') + '|' + key) % 13;
    var m = clampNum((s.date && s.date.m) || 1, 1, 12);
    return syncFiscalDerived(s, {
      placeKey: key,
      year: (s.date && s.date.y) || 1,
      balance: surplus * months,
      monthlyIncome: monthlyIncome,
      monthlyExpense: monthlyExpense,
      monthlySurplus: surplus,
      expenseRatio: expenseRatio,
      debt: num(s.panels.debt, 0),
      debtRatio: ratio,
      yearIncome: monthlyIncome * m,
      budgetTarget: annual,
      budgetPct: 0, schedulePct: 0, budgetGapPct: 0,
      deficit: false, deficitAmount: 0,
      lastSettledMonth: curYm(s)
    });
  }
  /* 财政盘子真值：无则派生并持久化，有则读真值（债务与
   * panels.debt 同步、跨年重置当年累计与年初预算）。返回 s.fiscal
   * 本身（活对象）；无 panels 时返回 null。 */
  PN.fiscalView = function (s) {
    if (!s || !s.panels) return null;
    var key = placeKey(s);
    var led = PN.placeLedger(s);
    var f = s.fiscal;
    if (f && f.placeKey && f.placeKey !== key) {
      /* 换属地：旧盘子存回旧属地账，新属地恢复旧盘子或新派生。 */
      s.placeLedger = s.placeLedger || {};
      if (!s.placeLedger[f.placeKey]) {
        var parts = String(f.placeKey).split('|');
        s.placeLedger[f.placeKey] = { place: parts[0],
          band: parts[1] || 'county',
          base: { gdp: s.panels.gdp, budget: s.panels.budget,
            pop: s.panels.pop, debt: s.panels.debt },
          annual: [], lastTick: null };
      }
      s.placeLedger[f.placeKey].fiscal = f;
      f = (led && led.fiscal) || null;
      s.fiscal = f;
      s.panelMonthLedger = [];
    }
    if (!f || typeof f !== 'object') {
      f = s.fiscal = initFiscal(s, key);
      return f;
    }
    /* 旧档/半成品字段补齐：缺哪项按现值派生，不整盘重置。 */
    var annual = Math.max(0, num(s.panels.budget, 0));
    if (typeof f.monthlyIncome !== 'number')
      f.monthlyIncome = annual / 12;
    if (typeof f.expenseRatio !== 'number')
      f.expenseRatio = expenseRatioFor(s,
        annual > 0 ? num(s.panels.debt, 0) / annual * 100 : 0);
    if (typeof f.monthlyExpense !== 'number')
      f.monthlyExpense = f.monthlyIncome * f.expenseRatio;
    if (typeof f.balance !== 'number')
      f.balance = (f.monthlyIncome - f.monthlyExpense) * 12;
    if (typeof f.budgetTarget !== 'number' || !(f.budgetTarget > 0))
      f.budgetTarget = annual;
    if (typeof f.yearIncome !== 'number')
      f.yearIncome = f.monthlyIncome *
        clampNum((s.date && s.date.m) || 1, 1, 12);
    if (typeof f.year !== 'number') f.year = (s.date && s.date.y) || 1;
    if (typeof f.deficit !== 'boolean') f.deficit = f.balance < 0;
    if (typeof f.deficitAmount !== 'number') f.deficitAmount = 0;
    f.placeKey = key;
    /* 跨年：当年累计清零、年初预算按当前 panels.budget 定，
     * 当月收入由 tickMonth 月结入库（fiscalView 本身不入库）。 */
    var y = (s.date && s.date.y) || f.year;
    if (f.year < y) {
      f.year = y;
      f.yearIncome = 0;
      f.budgetTarget = annual;
    }
    return syncFiscalDerived(s, f);
  };

  function pruneMonthLedger(s, month) {
    if (!Array.isArray(s.panelMonthLedger)) s.panelMonthLedger = [];
    var keepFrom = ymNum(month);
    s.panelMonthLedger = s.panelMonthLedger.filter(function (e) {
      return e && ymNum(e.month) >= keepFrom;
    });
  }
  function pushMonthLedger(s, month, key, natural, decision, source, pct) {
    if (!Array.isArray(s.panelMonthLedger)) s.panelMonthLedger = [];
    var entry = { month: month, key: key, natural: natural,
      decision: decision, source: source || '' };
    if (typeof pct === 'number') entry.pct = pct;
    s.panelMonthLedger.push(entry);
    return entry;
  }
  /* 本月变化账汇总（只读本月，旧月账不冒充本月副显）。 */
  PN.monthLedgerSummary = function (s, month) {
    var ym = normMonth(s, month);
    var byKey = {};
    (Array.isArray(s.panelMonthLedger) ? s.panelMonthLedger : [])
      .forEach(function (e) {
        if (!e || e.month !== ym) return;
        var slot = byKey[e.key] ||
          (byKey[e.key] = { natural: 0, decision: 0, total: 0 });
        slot.natural += num(e.natural, 0);
        slot.decision += num(e.decision, 0);
        slot.total = slot.natural + slot.decision;
      });
    return { month: ym, byKey: byKey };
  };

  /* 决策效应入账。deltaBalance/deltaDebt/deltaLand 按实际金额
   * （亿元/亿元/亩，债务地块夹到不为负）；deltaBudgetPct 为占
   * 年初预算的百分点，写 panels.budget 与当年累计，单月累计
   * 封顶 ±1.5。source 记来源（事项/选项），month 缺省当月。
   * 返回实际入账量 {balance,debt,land,budget,budgetPct,capped,
   * deficit,fiscal}；无 panels 返回 null。应在 tickMonth 之后调，
   * 否则本月决策账会被进月清账清掉（数值已入面板不受影响）。 */
  PN.applyFiscal = function (s, opt) {
    if (!s || !s.panels) return null;
    opt = opt || {};
    var f = PN.fiscalView(s);
    var month = normMonth(s, opt.month);
    pruneMonthLedger(s, month);
    var source = opt.source || '决策';
    var applied = { balance: 0, debt: 0, land: 0, budget: 0,
      budgetPct: 0, env: 0, gdp: 0, gdpPct: 0, capped: false };
    var dBalance = num(opt.deltaBalance, 0);
    if (dBalance) {
      f.balance += dBalance;
      applied.balance = dBalance;
      pushMonthLedger(s, month, 'balance', 0, dBalance, source);
    }
    var dDebt = num(opt.deltaDebt, 0);
    if (dDebt) {
      var debtBefore = num(s.panels.debt, 0);
      s.panels.debt = Math.max(0, debtBefore + dDebt);
      applied.debt = s.panels.debt - debtBefore;
      if (applied.debt)
        pushMonthLedger(s, month, 'debt', 0, applied.debt, source);
    }
    var dLand = num(opt.deltaLand, 0);
    if (dLand) {
      var landBefore = num(s.panels.land, 0);
      s.panels.land = Math.max(0, landBefore + dLand);
      applied.land = s.panels.land - landBefore;
      if (applied.land)
        pushMonthLedger(s, month, 'land', 0, applied.land, source);
    }
    var dPct = num(opt.deltaBudgetPct, 0);
    if (dPct) {
      var used = 0;
      s.panelMonthLedger.forEach(function (e) {
        if (e.month === month && e.key === 'budget' &&
            typeof e.pct === 'number') used += e.pct;
      });
      var allowed = clampNum(used + dPct, -1.5, 1.5) - used;
      if (allowed !== dPct) applied.capped = true;
      var amount = f.budgetTarget * allowed / 100;
      /* panels.budget 与当年累计都不得被打成负数。 */
      amount = Math.max(amount, -num(s.panels.budget, 0), -f.yearIncome);
      var pctApplied = f.budgetTarget > 0
        ? amount / f.budgetTarget * 100 : 0;
      s.panels.budget = num(s.panels.budget, 0) + amount;
      f.yearIncome += amount;
      applied.budget = amount;
      applied.budgetPct = pctApplied;
      if (amount || pctApplied)
        pushMonthLedger(s, month, 'budget', 0, amount, source, pctApplied);
    }
    /* 辖区指标决策入账（2026-12-29 联动审计）：环境分直写
     * panels.env（非派生格）；GDP 按百分比写 panels.gdp，
     * 人口/居民收入/地价由 derive 跟随 GDP，不直写免被月结
     * 派生覆盖。GDP 单月累计封顶 ±0.6%，与预算封顶同口径。 */
    var dEnv = num(opt.deltaEnv, 0);
    if (dEnv && typeof s.panels.env === 'number') {
      var envBefore = s.panels.env;
      s.panels.env = clampPanel('env', envBefore + dEnv);
      applied.env = s.panels.env - envBefore;
      if (applied.env)
        pushMonthLedger(s, month, 'env', 0, applied.env, source);
    }
    var dGdpPct = num(opt.deltaGdpPct, 0);
    if (dGdpPct && typeof s.panels.gdp === 'number' && s.panels.gdp > 0) {
      var gdpUsed = 0;
      s.panelMonthLedger.forEach(function (e) {
        if (e.month === month && e.key === 'gdp' &&
            typeof e.pct === 'number') gdpUsed += e.pct;
      });
      var gdpAllowed = clampNum(gdpUsed + dGdpPct, -0.6, 0.6) - gdpUsed;
      if (gdpAllowed !== dGdpPct) applied.capped = true;
      var gdpAmount = s.panels.gdp * gdpAllowed / 100;
      s.panels.gdp += gdpAmount;
      applied.gdp = gdpAmount;
      applied.gdpPct = gdpAllowed;
      if (gdpAmount)
        pushMonthLedger(s, month, 'gdp', 0, gdpAmount, source,
          gdpAllowed);
      PN.derive(s);
    }
    syncFiscalDerived(s, f);
    applied.deficit = f.deficit;
    applied.fiscal = f;
    return applied;
  };

  /* 财政月结（tickMonth 内调用）：月收入按当前 panels.budget/12
   * 入库、月支出按 expenseRatio 扣余额；余额为负转债务、标红。 */
  function settleFiscalMonth(s, ym) {
    var out = { settled: false, balanceDelta: 0, debtFromDeficit: 0,
      surplus: 0 };
    var f = PN.fiscalView(s);
    if (!f || f.lastSettledMonth === ym) return out;
    var balBefore = f.balance;
    f.monthlyIncome = Math.max(0, num(s.panels.budget, 0)) / 12;
    f.monthlyExpense = f.monthlyIncome * f.expenseRatio;
    out.surplus = f.monthlyIncome - f.monthlyExpense;
    f.balance += out.surplus;
    f.yearIncome += f.monthlyIncome;
    if (f.balance < 0) {
      out.debtFromDeficit = -f.balance;
      s.panels.debt = num(s.panels.debt, 0) + out.debtFromDeficit;
      f.balance = 0;
      f.deficit = true;
      f.deficitAmount = out.debtFromDeficit;
    } else {
      f.deficit = false;
      f.deficitAmount = 0;
    }
    f.lastSettledMonth = ym;
    syncFiscalDerived(s, f);
    out.settled = true;
    out.balanceDelta = f.balance - balBefore;
    return out;
  }
  /* 任务口径别名：月结入口与既有 tickMonth 同一函数。 */
  PN.monthlyTick = PN.tickMonth;

  /* ---- 部门统筹盘子（2026-12-29 wang 批准系数，财政动态写入方案）----
   * 场景文本里的「可统筹盘子」不是县财政总盘、也不是部门总预算
   * （lineShare 含人员工资，差两个量级），是部门能自己调度的
   * 经费盘子。派生量不落存档：统筹盘子（万元）= panels.budget
   * （亿元）×10000 × 统筹占比，占比由种子+属地+条线确定性哈希
   * 落在 0.8%–1.2%（同县同部门恒定，换座位不跳数；财力涨盘子
   * 等比涨）。座位缩放同源一盘：股室盘子=统筹盘子×0.25、
   * 分管盘子=统筹盘子×2.4、内设/正职=统筹盘子全额——四座位
   * 四盘子互相打架的问题由构造消失。以县收入 20 亿、占比 1%
   * 计：统筹 2000 万、股室 500 万、分管 4800 万。
   * profile 可缺省（回落 s.core2.seatProfile / s.post）；条线取
   * profile.line，缺则部门名——同部门不同座位同条线同盘子。
   * 返回 {share, sharePct, budgetYi, pool, section, portfolio,
   * poolWan, sectionWan, portfolioWan, line, place, band}，
   * 金额单位万元（未取整，取整在填充层）；无 panels 返回 null。 */
  /* 企业盘（2026-12-29 wang 裁定）：电力是企业，单独企业盘；
   * 烟草专卖局是行政监管、烟草公司是经营，一套人马两块牌子，
   * 按事分盘——监管件走财政盘、经营件走企业盘（源稿逐件标
   * 「盘类：监管/经营」，运行时只认显式标签与{监管盘子}/
   * {经营盘子}占位，不猜）。营收锚分层（亿元，作者锚=属地
   * 财力中位时营收；运行时按 budget/中位等比，夹 0.5–2 倍
   * 保量级），盘子=营收×1%（占比哈希 0.8%–1.2% 同财政
   * 口径），利润率电力 2%–5%、烟草 20%–32% 哈希派生。
   * 企业扣/入盘只记企业存量账，不扣政府财政余额；监管
   * 扣/入盘记财政账。两本账分开落（ledger kind 后缀）。 */
  var ENTERPRISE_REVENUE_YI = {
    power: { town: 12, county: 12, city: 110, province: 1100,
      central: 38000 },
    tobacco: { town: 5, county: 5, city: 45, province: 450,
      central: 17000 }
  };
  PN.enterpriseLineOf = function (line, deptName) {
    if (line === 'power' || line === 'tobacco') return line;
    var d = String(deptName || line || '');
    if (/供电|电网|电力公司/.test(d)) return 'power';
    if (/烟草/.test(d)) return 'tobacco';
    return null;
  };
  PN.deptPoolView = function (s, profile) {
    if (!s || !s.panels) return null;
    profile = profile || (s.core2 && s.core2.seatProfile) || {};
    var budgetYi = Math.max(0, num(s.panels.budget, 0));
    var line = profile.line || (s.post && s.post.line) ||
      profile.deptName || profile.dept ||
      (s.post && s.post.deptName) || '';
    var place = derivedPlace(s), band = effectiveBand(s);
    /* 中央席全国锚（2026-12-29，与 matter-scene 填充同口径）：
     * 中央件金额按作者锚205000亿/统筹1%写死，面板盘子同锚，
     * 不随 panels.budget 缩放、不哈希占比，免文本与面板对不上。 */
    var central = band === 'central' ||
      (profile && profile.band === 'central');
    if (central) budgetYi = 205000;
    var h = hashStr(String(s.seed || '') + '|deptPool|' + place +
      '|' + band + '|' + line);
    /* 0.800%–1.200%，步长 0.001%（401 档）；中央固定1% */
    var share = central ? 0.01 : 0.008 + (h % 401) / 100000;
    var poolWan = budgetYi * 10000 * share;
    var entLine = PN.enterpriseLineOf(line,
      profile.deptName || profile.dept ||
      (s.post && s.post.deptName));
    var fiscalPoolWan = poolWan, entPoolWan = null;
    var enterprise = null;
    if (entLine) {
      var anchor = ENTERPRISE_REVENUE_YI[entLine]
        [central ? 'central' : band] ||
        ENTERPRISE_REVENUE_YI[entLine].county;
      var median = bandMedian(s, 'budget') || budgetYi || 20;
      var ratio = central ? 1
        : median > 0 ? budgetYi / median : 1;
      ratio = Math.max(0.5, Math.min(2, ratio));
      var revenueYi = anchor * ratio;
      entPoolWan = revenueYi * 10000 * share;
      var mh = hashStr(String(s.seed || '') + '|entMargin|' +
        place + '|' + band + '|' + entLine);
      var margin = entLine === 'power'
        ? 0.02 + (mh % 301) / 10000
        : 0.20 + (mh % 1201) / 10000;
      enterprise = { line: entLine, revenueYi: revenueYi,
        revenueAnchorYi: anchor, profitYi: revenueYi * margin,
        marginPct: margin * 100 };
      /* 电力全企业盘；烟草双盘，poolWan 缺省=监管财政盘，
       * 经营盘在 dual.enterprise（{经营盘子}占位取之）。 */
      poolWan = entLine === 'power' ? entPoolWan : fiscalPoolWan;
    }
    /* 盘子存量账（2026-12-29 双向审计）：派生总量之外落一本
     * 年度已用账，扣/入盘标注定案时记入（recordDeptPoolUse），
     * 面板显已用/剩余；此前扣完下月盘子满血、文本与账对不上。
     * 文本 {盘子} 仍是全年总量口径，剩余只进面板与视图。 */
    var led = deptPoolLedgerOf(s, place, band, line,
      entLine === 'tobacco' ? 'fiscal' : null);
    var dual = null;
    if (entLine === 'tobacco') {
      var ledE = deptPoolLedgerOf(s, place, band, line, 'enterprise');
      dual = {
        fiscal: { poolWan: fiscalPoolWan,
          sectionWan: fiscalPoolWan * 0.25,
          portfolioWan: fiscalPoolWan * 2.4,
          spentWan: led.spentWan,
          remainingWan: fiscalPoolWan - led.spentWan },
        enterprise: { poolWan: entPoolWan,
          sectionWan: entPoolWan * 0.25,
          portfolioWan: entPoolWan * 2.4,
          spentWan: ledE.spentWan,
          remainingWan: entPoolWan - ledE.spentWan,
          revenueYi: enterprise.revenueYi,
          profitYi: enterprise.profitYi,
          marginPct: enterprise.marginPct } };
    }
    return { share: share, sharePct: share * 100, budgetYi: budgetYi,
      pool: poolWan, section: poolWan * 0.25,
      portfolio: poolWan * 2.4,
      poolWan: poolWan, sectionWan: poolWan * 0.25,
      portfolioWan: poolWan * 2.4,
      fiscalPoolWan: fiscalPoolWan,
      enterprisePoolWan: entPoolWan,
      spentWan: led.spentWan,
      remainingWan: poolWan - led.spentWan,
      enterprise: enterprise, dual: dual, centralAnchor: central,
      line: line, place: place, band: band };
  };
  function deptPoolLedgerOf(s, place, band, line, kind) {
    s.deptPoolLedger = s.deptPoolLedger || {};
    /* 烟草双账分开：监管财政账 |fiscal、经营企业账
     * |enterprise；其余座位沿用旧 key 不丢已用账。 */
    var key = place + '|' + band + '|' + line +
      (kind ? '|' + kind : '');
    var year = (s.date && s.date.y) || 1;
    var led = s.deptPoolLedger[key];
    if (!led || led.year !== year)
      led = s.deptPoolLedger[key] = { year: year, spentWan: 0 };
    if (typeof led.spentWan !== 'number') led.spentWan = 0;
    return led;
  }
  /* 扣/入盘落存量账：amountWan 正=已用增加、负=入账回补。 */
  PN.recordDeptPoolUse = function (s, profile, amountWan, kind) {
    if (!s || !s.panels || !amountWan) return null;
    profile = profile || (s.core2 && s.core2.seatProfile) || {};
    var line = profile.line || (s.post && s.post.line) ||
      profile.deptName || profile.dept ||
      (s.post && s.post.deptName) || '';
    var isTobacco = PN.enterpriseLineOf(line,
      profile.deptName || profile.dept ||
      (s.post && s.post.deptName)) === 'tobacco';
    var led = deptPoolLedgerOf(s, derivedPlace(s),
      effectiveBand(s), line,
      isTobacco ? (kind === 'enterprise' ? 'enterprise' : 'fiscal')
        : null);
    led.spentWan += amountWan;
    return led;
  };

  /* ---- 禀赋标签（设计稿第三节）：地方状态派生，约 10 个封顶。
   * 返回中文标签字符串数组；缺数据不误报（无同比账不判外流、
   * 无画像不判产业热、无项目/空缺数据不判在建/待补）。 ---- */
  function bandMedian(s, key) {
    var P = (ST.cfg.panel && ST.cfg.panel.panels) || [];
    var band = effectiveBand(s);
    if (band === 'street') band = 'town';
    for (var i = 0; i < P.length; i++) {
      if (P[i].key !== key || !P[i].initByLevel) continue;
      var r = P[i].initByLevel[band] || P[i].initByLevel.county;
      if (Array.isArray(r)) return (r[0] + r[1]) / 2;
    }
    return null;
  }
  /* 同比%：优先读 placeLedger 年度账；无年度账时用开局 base
   * 年化（至少 6 个月才判，防开局噪声）；都无返回 null。 */
  function panelYoy(s, key) {
    var cur = s.panels && s.panels[key];
    if (typeof cur !== 'number') return null;
    var led = s.placeLedger && s.placeLedger[placeKey(s)];
    var prev = led && led.annual && led.annual.length
      ? led.annual[led.annual.length - 1] : null;
    if (prev && typeof prev[key] === 'number' && prev[key] > 0)
      return (cur / prev[key] - 1) * 100;
    var base = (led && led.base && led.base[key]) ||
      (s.panelBase && s.panelBase[key]);
    var months = (s.stats && s.stats.months) || 0;
    if (base > 0 && months >= 6)
      return (Math.pow(cur / base, 12 / months) - 1) * 100;
    return null;
  }
  /* ---- 考核名次真源（2026-12-29 联动审计） ----
   * 此前只有绩效分+等次，事件里 818 件写考核排名/名次全是
   * 写死 fiction，与面板无关、定案也不挪名次。名次现由当年
   * 绩效（perfYear 加权分，事件定案真写回）70% + 辖区指标
   * （环境/债务率/预算进度差）30% 合成百分位，对同级 peers
   * 排名；同输入恒同名次，绩效或指标变好名次单调前进。
   * scoreOverride 供年终定档时按结算分落 perfLog 名次。
   * 无绩效账（未记账）返回 null，不编名次。 */
  PN.assessmentView = function (s, scoreOverride) {
    if (!s || !s.panels) return null;
    var score = typeof scoreOverride === 'number' ? scoreOverride : null;
    if (score === null) {
      var py = s.core2 && s.core2.perfYear;
      if (py && py.weight > 0) score = py.weighted / py.weight;
      else if (s.perf && typeof s.perf.score === 'number')
        score = s.perf.score;
      else if (Array.isArray(s.perfLog) && s.perfLog.length)
        score = s.perfLog[s.perfLog.length - 1].score;
    }
    if (typeof score !== 'number' || !isFinite(score)) return null;
    var band = effectiveBand(s);
    var peers = { town: 12, street: 12, county: 12, city: 10,
      province: 12, central: 31 }[band] || 12;
    var p = s.panels;
    var budget = num(p.budget, 0);
    var debtRatio = budget > 0 ? num(p.debt, 0) / budget * 100 : 70;
    var env = typeof p.env === 'number' ? p.env : 65;
    var fv = null;
    try { fv = PN.fiscalView(s); } catch (e) { fv = null; }
    var gap = fv && typeof fv.budgetGapPct === 'number'
      ? fv.budgetGapPct : 0;
    /* 指标指数 0-100：环境占半，债务率 40%→满分/140%→零，
     * 预算进度差 ±10 个百分点映射 ±20 分。 */
    var indicator = clampNum(env, 0, 100) * 0.5 +
      clampNum(100 - (debtRatio - 40), 0, 100) * 0.3 +
      clampNum(50 + gap * 2, 0, 100) * 0.2;
    var composite = clampNum(score, 0, 100) * 0.7 + indicator * 0.3;
    /* 百分位：综合分 45→末位、92→第一，线性夹取。 */
    var pct = clampNum((composite - 45) / 47, 0, 1);
    var rank = peers - Math.round(pct * (peers - 1));
    return { rank: rank, peers: peers, score: Math.round(score * 10) / 10,
      indicator: Math.round(indicator * 10) / 10,
      composite: Math.round(composite * 10) / 10,
      band: band, label: '第' + rank + '/' + peers + '名',
      tier: rank <= Math.ceil(peers * 0.25) ? '靠前'
        : rank > peers * 0.75 ? '靠后' : '中游' };
  };
  PN.endowmentTags = function (s) {
    if (!s || !s.panels) return [];
    var p = s.panels, tags = [];
    var budget = num(p.budget, 0);
    var debtRatio = budget > 0 ? num(p.debt, 0) / budget * 100 : null;
    var budgetYoy = panelYoy(s, 'budget');
    var popYoy = panelYoy(s, 'pop');
    var pp = placeProfile(s);
    var heat = pp && typeof pp.industryHeat === 'number'
      ? pp.industryHeat : null;
    var landMedian = bandMedian(s, 'land');
    var popMedian = bandMedian(s, 'pop');
    /* 紧缺类 */
    if ((debtRatio !== null && debtRatio > 80) ||
        (budgetYoy !== null && budgetYoy < 0) ||
        (s.fiscal && s.fiscal.deficit)) tags.push('财政紧');
    if (typeof p.land === 'number' && landMedian &&
        p.land < landMedian * 0.6) tags.push('地块紧');
    if (popYoy !== null && popYoy < 0) tags.push('人口外流');
    if (typeof p.env === 'number' && p.env < 55) tags.push('环境承压');
    /* 底子/热度类：农业底子好 = 画像农业县，或人口低+地块多+热度低 */
    if (heat !== null && heat > 70) tags.push('产业热');
    if ((pp && pp.archetype === 'agri-county') ||
        (typeof p.pop === 'number' && popMedian &&
         p.pop < popMedian * 0.7 &&
         typeof p.land === 'number' && landMedian &&
         p.land > landMedian * 1.2 &&
         heat !== null && heat < 50)) tags.push('农业底子好');
    /* 在手状态类：项目/空缺兼容 core2、s.projects、core 三种形状 */
    var projects = [s.core2 && s.core2.projects, s.projects,
      s.core && s.core.projects].filter(function (a) {
        return Array.isArray(a) && a.length;
      })[0] || [];
    if (projects.some(function (pr) {
      return pr && (pr.status === 'active' ||
        pr.status === 'implementing' || pr.status === 'building');
    })) tags.push('项目在建');
    var orgs = [s.core2 && s.core2.org, s.core && s.core.org, s.org];
    var vacancy = orgs.some(function (o) {
      return o && (o.pending || o.agendaQueue);
    }) || (Array.isArray(s.vacancy) ? s.vacancy.length > 0 : !!s.vacancy) ||
      !!(s.core2 && s.core2.vacancy);
    if (vacancy) tags.push('空缺待补');
    /* 富余类（条件适配的正向面，阈值与紧缺类镜像） */
    if (debtRatio !== null && debtRatio < 40 &&
        budgetYoy !== null && budgetYoy >= 0 &&
        tags.indexOf('财政紧') < 0) tags.push('财政宽裕');
    if (typeof p.land === 'number' && landMedian &&
        p.land > landMedian * 1.4) tags.push('地块充裕');
    if (popYoy !== null && popYoy > 1) tags.push('人口流入');
    if (typeof p.env === 'number' && p.env >= 80) tags.push('环境优良');
    /* 考核名次标签：选件加权与条件适配同源（名次真源见
     * assessmentView；无绩效账不判）。 */
    var assess = PN.assessmentView(s);
    if (assess && assess.tier === '靠后') tags.push('考核靠后');
    if (assess && assess.tier === '靠前') tags.push('考核靠前');
    return tags.slice(0, 10);
  };

  /* ---- 一方地区口径（2026-12-21 错人级修复）：真实落岗的
   * deptName 是「樟海市委/坝街县委/望岳街道办事处」这类短称，
   * band 对街道仍记 county。地区/人物/部门三页共用下面这套
   * 有效层级与属地判定，不再各写一套正则互相打架。 ---- */
  function effectiveBand(s) {
    var post = (s && s.post) || {};
    var profile = s && s.core2 && s.core2.seatProfile;
    if (post.platformType === 'street' || post.band === 'street' ||
        (profile && profile.band === 'street') ||
        /街道(办事处|工委会|工委|民大工委|纪工委)/.test(String(post.deptName || '')))
      return 'street';
    if (post.band === 'town' || post.platformType === 'township' ||
        (profile && profile.band === 'town' && post.band !== 'county'))
      return 'town';
    return post.band || 'county';
  }
  function streetPrefix(s) {
    var post = (s && s.post) || {};
    var dept = String(post.deptName || '');
    var m = dept.match(/^(.*街道)(?:办事处|工委会|工委|民大工委|纪工委)/);
    if (m) return m[1];
    var orgTop = String((post.org && post.org.top) || '');
    m = orgTop.match(/^(.*街道)(?:办事处|工委会|工委|民大工委|纪工委)/);
    if (m) return (post.county || '') + m[1];
    return (post.county || '') + (post.town || '街道');
  }
  function rosterPrefix(s) {
    var post = (s && s.post) || {};
    var band = effectiveBand(s);
    /* 中央 prefix 恒空是 panel 侧约定：中央部门名由 lineDept/
     * systemRoster 的 central 分支显式给全称（中央委员会/政务院/
     * 最高人民法院…），不靠 prefix 拼接；属地展示读
     * regionInfo.place（='中央'）。org-roster 侧对空 prefix 的
     * 种子键处理由种子组在该文件内修，panel 不改此约定，
     * 免中央部门名拼成「中央中央…」。 */
    if (band === 'central') return '';
    if (band === 'street') return streetPrefix(s);
    var raw = band === 'province' ? (post.prov || post.place || '')
      : band === 'city' ? (post.city || post.place || '')
      : band === 'town' ? (post.town || post.place || '')
      : (post.county || post.place || '');
    return String(raw || '本地').replace(/人民政府|委员会|政府$/, '');
  }
  function derivedPlace(s) {
    var band = effectiveBand(s);
    if (band === 'central') return '中央';
    return rosterPrefix(s);
  }
  PN.regionInfo = function (s) {
    return { band: effectiveBand(s), prefix: rosterPrefix(s),
      place: derivedPlace(s) };
  };
  /* 班子有效性：调动后旧班子不得残留到新座位。班子层级/属地与
   * 当前座位不符、或玩家席位与当前座位档案不符时，整套班子
   * 不再作为三页人名真源（同地部门座位仍可读同地班子领导，
   * 但玩家标记清掉——你已不在那个席位上）。 */
  function validTeam(s) {
    var team = s && s.core2 && s.core2.team;
    if (!team || !Array.isArray(team.members) || !team.members.length)
      return [];
    var profile = (s.core2 && s.core2.seatProfile) || {};
    var band = effectiveBand(s);
    var teamBand = team.band || null;
    /* 高配班子在上级层级（post.band 即上级），临江班子在中央。 */
    var expectBand = band;
    if (teamBand && teamBand !== expectBand) return [];
    var expectPlace = profile.place || null;
    if (team.place && expectPlace && team.place !== expectPlace &&
        band !== 'central') return [];
    var player = team.members.filter(function (m) { return m.isPlayer; })[0];
    var role = 'teamRole' in profile ? profile.teamRole : undefined;
    if (role && player && player.role !== role) return [];
    if (role && !player) return [];
    /* 书记/政府正职/属地主官是全局席位，profile.teamRole 为空，
     * 班子玩家席位仍是本人；部门座位读同地班子时才清玩家标记。 */
    var trustPlayer = role !== null ||
      /^(party-chief|gov-chief|territorial-chief)$/.test(profile.seat || '');
    return team.members.map(function (m) {
      var out = {};
      Object.keys(m).forEach(function (k) { out[k] = m[k]; });
      if (m.isPlayer && trustPlayer) out.name = s.name || m.name;
      else if (m.isPlayer) out.isPlayer = false;
      return out;
    });
  }
  PN.validTeam = validTeam;

  /* ---- 36 线部门名与正副职称谓（单一真源，wang 2026-12-21 核名）：
   * 委员会 7 + 政府 23 + 民大/法/检/监 4 = 34 个部门/系统正职，
   * 加委员会、政府两个系统本身即 36 线。机构名走 institutions 合并表，
   * 不再按旧条线别名猜后缀：发改委/卫健委正职是主任不是局长，
   * 教体县市局长、省/中央教工委主任，金融资产县局长、市以上
   * 委员会主任，审计署审计长，电网总经理/副总经理，办公厅（室）主任。 */
  var COMMITTEE_LINES = ['org', 'prop', 'united', 'polaff', 'office', 'policy', 'cyber'];
  var GOV_LINES = ['govOffice', 'dev', 'fin', 'tech', 'fsr', 'tax', 'tobacco',
    'pub', 'mca', 'justice', 'hrss', 'health', 'edu', 'culture', 'mem',
    'housing', 'transport', 'agri', 'water', 'natres', 'mee', 'audit',
    'data', 'power'];
  PN.deputyTitleOf = function (chief) {
    return '副' + chief;
  };
  PN.lineDept = function (line, band, prefix) {
    band = band || 'county'; prefix = prefix || '';
    if (band === 'town' || band === 'street') band = 'county';
    var committeeAlias = { org: '组织部', prop: '宣传部',
      united: '统一战线工作部', polaff: '政法委员会',
      office: band === 'province' || band === 'central' ? '办公厅' : '办公室',
      policy: '政策研究室', cyber: '网信办' };
    if (committeeAlias[line]) {
      var cChief = line === 'polaff' ? '书记'
        : /部$/.test(committeeAlias[line]) ? '部长' : '主任';
      return { lineId: line, system: 'committee',
        dept: (band === 'central' ? '中央' : prefix + '委') + committeeAlias[line],
        chief: cChief, deputy: PN.deputyTitleOf(cChief) };
    }
    if (line === 'npc' || line === 'court' || line === 'proc' || line === 'superv') {
      var sysDept = line === 'npc'
          ? (band === 'central' ? '全国民大常委会' : prefix + '民大常委会')
        : line === 'court'
          ? (band === 'central' ? '最高人民法院'
            : prefix + (band === 'province' ? '高级人民法院'
              : band === 'city' ? '中级人民法院' : '人民法院'))
        : line === 'proc'
          ? (band === 'central' ? '最高人民检察院' : prefix + '人民检察院')
          : (band === 'central' ? '国家监察委员会' : prefix + '监察委员会');
      var sChief = line === 'npc' || line === 'superv' ? '主任' : line === 'proc' ? '检察长' : '院长';
      return { lineId: line, system: line, dept: sysDept,
        chief: sChief, deputy: PN.deputyTitleOf(sChief) };
    }
    var I = ST.cfg.institutions;
    var alias = I && I.nameOf ? I.nameOf(line, band) : '';
    if (!alias) return null;
    var chief = line === 'audit' && band === 'central' ? '审计长'
      : line === 'power' ? '总经理'
      : /委员会$|办公室$|办公厅$/.test(alias) ? '主任'
      : /部$/.test(alias) ? '部长' : /厅$/.test(alias) ? '厅长' : '局长';
    return { lineId: line, system: 'gov',
      dept: band === 'central' ? alias : prefix + alias,
      chief: chief, deputy: PN.deputyTitleOf(chief) };
  };
  /* 中央部门正职的直系领导是分管副总理，不是总理本人逐个管部委。
   * 四位副总理并列分工（wang 裁定）：发改财政金融 / 工业科技 /
   * 农业水利 / 教科文卫，24 个政府部门逐一显式落口，不留静默
   * fallback。两处例外：公安部长是政务委员主身份，直系总理；
   * 政务院办公厅主任直系政务院秘书长。烟草按设定领域字典归
   * 农业农村口（vp3）。无班子座位时人名走与地区名册同一生成
   * 键，三页同一个人。 */
  var CENTRAL_VICE_LINES = {
    vp1: ['dev', 'fin', 'fsr', 'tax', 'mem', 'audit'],
    vp2: ['tech', 'power', 'data', 'housing', 'transport'],
    vp3: ['agri', 'water', 'natres', 'mee', 'tobacco'],
    vp4: ['edu', 'culture', 'health', 'hrss', 'mca', 'justice']
  };
  var CENTRAL_SPECIAL_LEADER = {
    pub: { role: 'premier', title: '总理', genTag: 'govHead' },
    govOffice: { role: 'govSecGen', title: '政务院秘书长',
      genTag: 'govSecGen' }
  };
  PN.centralViceFor = function (s, line) {
    var special = CENTRAL_SPECIAL_LEADER[line];
    var role = special ? special.role : null;
    if (!role) Object.keys(CENTRAL_VICE_LINES).forEach(function (k) {
      if (CENTRAL_VICE_LINES[k].indexOf(line) >= 0) role = k;
    });
    /* 未知条线显式归总理，不再静默塞给第一副总理。 */
    if (!role) { role = 'premier';
      special = CENTRAL_SPECIAL_LEADER.pub; }
    var title = special ? special.title : '副总理';
    var member = validTeam(s).filter(function (m) {
      return m.role === role;
    })[0];
    if (member) return { name: member.isPlayer ? (s.name || member.name)
        : member.name, title: title, role: role,
      isPlayer: !!member.isPlayer };
    var EG = ST.svc.entity;
    var genKey = special
      ? 'systemRoster||central|' + special.genTag
      : 'systemRoster||central|centralVice|' + role;
    var name = EG && EG.nameAt
      ? EG.nameAt(s.seed || 1, genKey)
      : '待任命';
    return { name: name, title: title, role: role };
  };

  /* ---- 本级部门名册（数据策略）：所在部门正副职+分工、其他部门名单。
   * 首次生成落 s.deptRoster，人名走 entitygen 生涯账；每年1月小概率
   * 轮换一人并记 log；调动换部门/属地重生成。 ---- */
  PN.deptRoster = function (s) {
    var post = s.post || {};
    var band = effectiveBand(s);
    var prefix = rosterPrefix(s);
    var key = derivedPlace(s) + '|' + (post.deptName || '') + '|' + band;
    var EG = ST.svc.entity;
    var seq = 0;
    function person(tag) {
      seq++;
      if (EG && EG.nameAt) {
        try { return EG.nameAt(s.seed || 1, 'deptRoster|' + key + '|' + (tag || seq)); }
        catch (e) {}
      }
      return '待任命';
    }
    function govHeadTitle() {
      return band === 'central' ? '总理' : band === 'province' ? '省长'
        : band === 'city' ? '市长' : band === 'town' ? '镇长'
        : band === 'street' ? '主任' : '县长';
    }
    function chiefTitleOf(dept) {
      return /检察院$/.test(dept) ? '检察长'
        : /监察委员会$/.test(dept) ? '主任'
        : /法院$/.test(dept) ? '院长'
        : /纪律检查委员会$|政法委员会$|纪工委$/.test(dept) ? '书记'
        : /审计署$/.test(dept) ? '审计长'
        : /(供电公司|电网公司|国家电网)$/.test(dept) ? '总经理'
        : /街道办事处$/.test(dept) ? '主任'
        : /(工委会|工委)$/.test(dept) && !/民大工委$/.test(dept) ? '书记'
        : /民大工委$/.test(dept) ? '主任'
        : /(县委|市委|省委|镇委)$/.test(dept) ? '书记'
        : /人民政府$|政务院$/.test(dept) ? govHeadTitle()
        : /秘书长$/.test(dept) ? '秘书长'
        : /办公室$|办公厅$/.test(dept) ? '主任'
        : /派出所$/.test(dept) ? '所长'
        : /大队$/.test(dept) ? '大队长' : /站$/.test(dept) ? '站长'
        : /所$/.test(dept) ? '所长'
        : /委员会$|常委会$/.test(dept) ? '主任'
        : /中心$|办$|室$/.test(dept) ? '主任'
        : /部$/.test(dept) ? '部长' : /厅$/.test(dept) ? '厅长' : '局长';
    }
    /* 本部门条线只认部门本身：分管领导的 profile.line 是分管口
     * （常务副县长 line=fin），不能据此把名册部门换成财政局；
     * 秘书长 line=office 也不能把名册换成办公室。部门名与条线
     * 部门名对得上（或公安兼任的实质单位）才算本线。 */
    function ownLineId() {
      var profile = s.core2 && s.core2.seatProfile;
      var candidates = [];
      [profile && profile.line, post.line].forEach(function (l) {
        if (l && candidates.indexOf(l) < 0) candidates.push(l);
      });
      var I = ST.cfg.institutions;
      var byDept = I && I.lineOf ? I.lineOf(post.deptName || '') : null;
      if (byDept && candidates.indexOf(byDept) < 0) candidates.push(byDept);
      for (var i = 0; i < candidates.length; i++) {
        var line = candidates[i] === 'disc' ? 'superv' : candidates[i];
        var info = PN.lineDept(line, band, prefix);
        if (!info) continue;
        if (info.dept === post.deptName) return line;
        /* 公安兼任：岗位挂政府、实质单位公安局/厅/部。 */
        if (line === 'pub' && (post.kind === 'chief') &&
            /人民政府$|政务院$/.test(String(post.deptName || ''))) return line;
        /* 下属单位（中心/大队/站所）归口条线只用于其他部门避重，
         * 名册部门本身不换成上级局。 */
        if (/(中心|大队|站|所)$/.test(String(post.deptName || '')) &&
            byDept === candidates[i]) return line;
      }
      return null;
    }
    function ownDeptName() {
      var line = ownLineId();
      var info = line && PN.lineDept(line, band, prefix);
      if (info && line === 'pub' &&
          /人民政府$|政务院$/.test(String(post.deptName || '')))
        return info.dept;
      return post.deptName || '本部门';
    }
    function deputyTitles(dept, chiefTitle) {
      if (/秘书长/.test(String(post.title || '')) &&
          !/副秘书长兼/.test(String(post.title || '')) &&
          !/兼.*办公室主任$/.test(String(post.title || '')))
        return ['副秘书长', '副秘书长'];
      if (/(县委|市委|省委|镇委)$/.test(dept) ||
          /(县|市|省|镇)委员会$/.test(dept))
        return [/镇委|镇委员会/.test(dept) ? '镇长'
          : /县委|县委员会/.test(dept) ? '县长'
          : /市委|市委员会/.test(dept) ? '市长' : '省长', '副书记'];
      if (/人民政府$|政务院$/.test(dept))
        return [band === 'central' ? '副总理' : band === 'province' ? '副省长'
          : band === 'city' ? '副市长' : band === 'town' ? '副镇长' : '副县长',
          band === 'central' ? '副总理' : band === 'province' ? '副省长'
          : band === 'city' ? '副市长' : band === 'town' ? '副镇长' : '副县长'];
      if (/街道办事处$/.test(dept)) return ['副主任', '副主任'];
      if (/(工委会|工委)$/.test(dept) && !/民大工委$/.test(dept))
        return ['副书记', '副书记'];
      if (/民大工委$/.test(dept)) return ['副主任', '副主任'];
      if (/秘书长$/.test(dept) ||
          (/秘书长/.test(String(post.title || '')) &&
           !/副秘书长兼/.test(String(post.title || ''))))
        return ['副秘书长', '副秘书长'];
      var d = PN.deputyTitleOf(chiefTitle);
      return [d, d];
    }
    /* 其他部门名册：合并后 canonical 部门名+正副职；旧档原地纠名保留人名。
     * 乡镇/街道不设县级部门表，其他单位走地区名册的镇街系统。 */
    function buildOthers(dept, oldOthers) {
      if (band === 'town' || band === 'street') return [];
      var DP = ST.cfg.deptprofiles;
      var own = ownLineId();
      var keep = {};
      (oldOthers || []).forEach(function (o) {
        if (o && o.lineId) keep[o.lineId] = o;
      });
      return COMMITTEE_LINES.concat(GOV_LINES, ['npc', 'court', 'proc', 'superv'])
        .filter(function (id) { return id !== own; })
        .map(function (id) {
          var d = PN.lineDept(id, band, prefix);
          var L = DP && DP.byId ? DP.byId(id) : null;
          var prev = keep[id] || {};
          return { dept: d.dept, lineId: id, line: L ? L.name : id,
            duty: L ? String(L.duties || '').split('、')[0] : '',
            chief: { name: (prev.chief && prev.chief.name) || person(id + '|chief'),
              title: d.chief },
            deputy: { name: (prev.deputy && prev.deputy.name) || person(id + '|deputy'),
              title: d.deputy } };
        });
    }
    /* 分管科室与科内骨干：人物页按座位取用（副职看分管科室负责人、
     * 内设负责人看副手与骨干、科员看同科室同事），生成后落档不漂移。 */
    function buildSections(deptName) {
      var DP = ST.cfg.deptprofiles;
      var lineId = ownLineId();
      var line = DP && DP.byId && lineId ? DP.byId(lineId) : null;
      if (!line && DP && DP.LINES) line = DP.LINES.filter(function (L) {
        return deptName.indexOf(L.name) >= 0 ||
          (L.depts || []).some(function (d) { return deptName.indexOf(d) >= 0; });
      })[0] || null;
      var duties = line && line.duties ? String(line.duties).split('、') : [];
      var innerTitle = /人民法院$/.test(deptName) ? '庭长'
        : /人民检察院$|民大|纪律检查委员会$|监察委员会$|纪工委$/.test(deptName) ? '主任'
        : band === 'central'
        ? (/组织部|宣传部|统战部|政法委员会|办公厅/.test(deptName) ? '局长' : '司长')
        : band === 'province' ? '处长' : '科长';
      var innerSuffix = innerTitle === '司长' ? '司'
        : innerTitle === '庭长' ? '庭'
        : innerTitle === '主任' ? (/监察委员会$|纪律检查委员会$|纪工委$/.test(deptName) ? '室' : '部')
        : innerTitle === '局长' ? '局' : innerTitle === '处长' ? '处' : '科';
      var sections = [0, 1, 2].map(function (i) {
        var duty = duties[i] || ['综合业务', '业务推进', '督查协调'][i];
        return { name: person('sectionChief' + i), title: innerTitle,
          duty: '负责' + duty, unit: duty.slice(0, 8) + innerSuffix };
      });
      /* 岗位已生成到科/处：直系领导与岗位 org 链同源（同司同处），
       * 不再按 duties 另造一个对不上的司/处。 */
      var org = (post && post.org) || {};
      if (org.sub) sections[0] = { name: person('sectionChief0'),
        title: org.sub + '长', duty: '负责' + org.sub,
        unit: (org.mid || '') + (org.sec || '') + org.sub };
      else if (org.sec) sections[0] = { name: person('sectionChief0'),
        title: org.sec + '长', duty: '负责' + org.sec,
        unit: (org.mid || '') + org.sec };
      else if (org.mid) sections[0] = { name: person('sectionChief0'),
        title: org.mid + '长', duty: '负责' + org.mid, unit: org.mid };
      var innerStaff = [
        { name: person('innerDeputy'), title: '副' + innerTitle, duty: '协助分管业务把关' },
        { name: person('staff1'), title: '四级主任科员', duty: '承办业务台账' },
        { name: person('staff2'), title: '科员', duty: '核查与材料整理' }
      ];
      return { sections: sections, innerStaff: innerStaff };
    }
    function playerIsChief() {
      var pTitle = String(post.title || '');
      var conc = pTitle.match(/兼(.*?)(县委书记|市委书记|省委书记|政法委书记|纪委书记|局长|部长|厅长|主任|院长|检察长|审计长|总经理|负责人)$/);
      return post.kind === 'chief' || post.kind === 'chair' ||
        !!(conc && !/副$/.test(conc[1]));
    }
    /* 本部门正职与地区名册同一人：按部门名对齐系统正职/部门正职，
     * 部门页/人物页/地区页不能各造一个局长。轮换过的以轮换为准，
     * 班子/玩家正职以班子/玩家为准。 */
    function syncChiefWithSystem(roster) {
      if (!PN.systemRoster || !roster || !roster.chief) return roster;
      var entry = null, entryIsHead = false;
      PN.systemRoster(s).systems.forEach(function (sys) {
        var sysDept = sys.name;
        var rosterDept = roster.dept;
        var sameOrgan = sysDept === rosterDept ||
          sysDept.replace(/委员会$/, '委') === rosterDept ||
          sysDept === rosterDept.replace(/(县委|市委|省委|镇委)$/, '$1员会');
        if (sameOrgan) { entry = { chief: sys.head }; entryIsHead = true; }
        sys.depts.forEach(function (d) {
          if (d.dept === rosterDept) { entry = d; entryIsHead = false; }
        });
      });
      if (!entry || !entry.chief) return roster;
      /* 秘书长名册挂政府机关但不是政府正职，不能覆盖政府一把手。 */
      if (entryIsHead && roster.chief.isPlayer &&
          roster.chief.title !== entry.chief.title) return roster;
      if (roster.chief.isPlayer) {
        entry.chief = { name: s.name || '你', title: entry.chief.title,
          isPlayer: true, src: 'player' };
      } else if (entry.chief.isPlayer || entry.chief.src === 'team') {
        roster.chief = { name: entry.chief.name,
          title: entryIsHead ? roster.chief.title : entry.chief.title,
          duty: roster.chief.duty || '主持全面工作',
          note: entry.chief.note || null,
          isPlayer: !!entry.chief.isPlayer };
      } else if (roster.chief.rotated) {
        entry.chief = { name: roster.chief.name, title: entry.chief.title,
          src: 'gen' };
      } else {
        roster.chief = { name: entry.chief.name,
          title: entryIsHead ? roster.chief.title : entry.chief.title,
          duty: roster.chief.duty || '主持全面工作',
          note: entry.chief.note || null,
          isPlayer: !!entry.chief.isPlayer };
      }
      return roster;
    }
    if (s.deptRoster && s.deptRoster.key === key) {
      var old = s.deptRoster;
      old.dept = ownDeptName();
      old.others = buildOthers(old.dept,
        Array.isArray(old.others) ? old.others : []);
      var chiefTitle = chiefTitleOf(old.dept);
      var lineInfo = ownLineId() && PN.lineDept(ownLineId(), band, prefix);
      if (lineInfo && lineInfo.dept === old.dept) chiefTitle = lineInfo.chief;
      if (playerIsChief()) {
        old.chief = { name: s.name || '你',
          title: post.title || chiefTitle,
          duty: '主持全面工作（你）', isPlayer: true };
      } else if (old.chief && old.chief.isPlayer) {
        /* 调离正职后旧名册的「你」必须换成继任者，不能残留。 */
        old.chief = { name: person('chief|successor'), title: chiefTitle,
          duty: '主持全面工作' };
      } else if (old.chief) {
        old.chief.title = chiefTitle;
      }
      var depTitles = deputyTitles(old.dept, chiefTitle);
      (old.deputies || []).slice(0, 2).forEach(function (d, i) {
        d.title = depTitles[i] || depTitles[0];
      });
      if (!old.dispatched) old.dispatched = { name: person('dispatch|' + (ownLineId() || old.dept)),
        title: '派驻纪检监察组组长', duty: '派驻监督 · 班子成员' };
      if (!old.sections || !old.innerStaff) {
        var extra = buildSections(old.dept);
        old.sections = extra.sections; old.innerStaff = extra.innerStaff;
      } else {
        var sec = buildSections(old.dept);
        old.sections.forEach(function (x, i) {
          x.title = sec.sections[i].title; x.unit = sec.sections[i].unit;
        });
        old.innerStaff.forEach(function (m, i) { if (sec.innerStaff[i]) m.title = sec.innerStaff[i].title; });
      }
      return syncChiefWithSystem(old);
    }
    var dept = ownDeptName();
    var lineInfo2 = ownLineId() && PN.lineDept(ownLineId(), band, prefix);
    var chiefTitle2 = lineInfo2 && lineInfo2.dept === dept
      ? lineInfo2.chief : chiefTitleOf(dept);
    var depTitles2 = deputyTitles(dept, chiefTitle2);
    var roster = { key: key, dept: dept, place: derivedPlace(s),
      chief: playerIsChief()
        ? { name: s.name || '你', title: post.title || chiefTitle2,
            duty: '主持全面工作（你）', isPlayer: true }
        : { name: person('chief'), title: chiefTitle2, duty: '主持全面工作' },
      deputies: (function () {
        var DP = ST.cfg.deptprofiles;
        var lineId = ownLineId();
        var line = DP && DP.byId && lineId ? DP.byId(lineId) : null;
        var duties = line && line.duties ? String(line.duties).split('、') : [];
        return [
          { name: person('dep1'), title: depTitles2[0], duty: '分管' + (duties[0] || '业务工作') },
          { name: person('dep2'), title: depTitles2[1], duty: '分管' + (duties[1] || '人事与综合') },
          { name: person('section'),
            title: band === 'central' ? '司长' : band === 'province' ? '处长' : '科长',
            duty: '直属科室负责人 · ' + (duties[2] || duties[0] || '综合业务') }
        ];
      })(),
      others: buildOthers(dept), rotatedAt: null };
    var sec2 = buildSections(dept);
    roster.sections = sec2.sections; roster.innerStaff = sec2.innerStaff;
    roster.dispatched = { name: person('dispatch|' + (ownLineId() || dept)),
      title: '派驻纪检监察组组长', duty: '派驻监督 · 班子成员' };
    s.deptRoster = roster;
    return syncChiefWithSystem(roster);
  };
  PN.rotateRoster = function (s) {
    if (!s.deptRoster || !s.date || s.date.m !== 1) return null;
    var r = s.deptRoster;
    if (r.rotatedAt === s.date.y) return null;
    r.rotatedAt = s.date.y;
    var EG = ST.svc.entity;
    var roll = ST.svc.rng ? ST.svc.rng.stream(s, 'deptRotate').next() : 0.5;
    if (roll > 0.35) return null;
    var teamNames = validTeam(s).map(function (m) { return m.name; });
    var slot = roll < 0.12 ? 'chief' : 'deputy';
    var old = slot === 'chief' ? r.chief : r.deputies[0];
    if (!old || old.isPlayer || teamNames.indexOf(old.name) >= 0) return null;
    var name = EG && EG.nameAt ? EG.nameAt(s.seed || 1, 'deptRotate|' + r.key + '|' + s.date.y) : '待任命';
    if (slot === 'chief') r.chief = { name: name, title: old.title, duty: old.duty, rotated: true };
    else r.deputies[0] = { name: name, title: old.title, duty: old.duty };
    return { dept: r.dept, title: old.title, from: old.name, to: name };
  };

  /* ---- 地区名册（一方·地区）：县/市/省/中央六系统，乡镇三系统
   * （镇委员会/镇人民政府/民代会主席团），街道三机构（工委会/办事处/
   * 民大工委）。部门正职只认真正兼任该部门的班子席位，分管领导
   * 不是部门正职；玩家只在自己真正任职的席位上标红。 ---- */
  PN.systemRoster = function (s) {
    var post = s.post || {};
    var band = effectiveBand(s);
    var prefix = rosterPrefix(s);
    var key = prefix + '|' + band;
    var EG = ST.svc.entity;
    function person(tag) {
      if (EG && EG.nameAt) {
        try { return EG.nameAt(s.seed || 1, 'systemRoster|' + key + '|' + tag); }
        catch (e) {}
      }
      return '待任命';
    }
    var team = validTeam(s);
    function teamByRole(roles) {
      return team.filter(function (m) { return roles.indexOf(m.role) >= 0; })[0] || null;
    }
    function headPerson(tag, title, member, playerHere) {
      if (playerHere) return { name: s.name || '你', title: title,
        isPlayer: true, src: 'player' };
      if (member) return { name: member.isPlayer ? (s.name || member.name) : member.name,
        title: title, isPlayer: !!member.isPlayer,
        src: member.isPlayer ? 'player' : 'team' };
      return { name: person(tag), title: title, src: 'gen' };
    }
    var profile = (s.core2 && s.core2.seatProfile) || {};
    var pTitle = String(post.title || '');
    var pDept = String(post.deptName || '');
    var playerRole = (team.filter(function (m) { return m.isPlayer; })[0] || {}).role ||
      profile.teamRole || '';
    var isSecretarySeat = playerRole === 'secretary' || playerRole === 'chairman' ||
      ((/(县委|市委|省委|镇委)$/.test(pDept) ||
        /(县|市|省|镇)委员会$|街道工委会$|中央委员会$/.test(pDept)) &&
       /(^|兼)(县委|市委|省委|镇委|街道工委)?(书记|主席)$/.test(pTitle) &&
       !/副书记$/.test(pTitle) && !post.highConfig);
    var govHeadTitle = band === 'central' ? '总理' : band === 'province' ? '省长'
      : band === 'city' ? '市长' : band === 'town' ? '镇长'
      : band === 'street' ? '主任' : '县长';
    var isGovChiefSeat = playerRole === 'head' || playerRole === 'premier' ||
      (/人民政府$|政务院$|街道办事处$/.test(pDept) &&
       (pTitle === govHeadTitle ||
        new RegExp('兼' + govHeadTitle + '$').test(pTitle) ||
        pTitle === '办事处主任') &&
       !new RegExp('副' + govHeadTitle + '$').test(pTitle) &&
       post.kind === 'chief');
    var secretary = teamByRole(['secretary', 'chairman']);
    var govHead = teamByRole(['premier', 'head', 'mayor', 'governor',
      'countyHead', 'townHead', 'director']);
    var committeeName = band === 'central' ? '中央委员会'
      : band === 'street' ? prefix + '工委会'
      : prefix + '委员会';
    var govName = band === 'central' ? '政务院'
      : band === 'street' ? prefix + '办事处'
      : prefix + '人民政府';
    var committeeHead = headPerson('committeeHead',
      band === 'central' ? '主席' : band === 'street' ? '工委书记' : '书记',
      secretary, isSecretarySeat);
    var govHeadPerson = headPerson('govHead', govHeadTitle, govHead,
      isGovChiefSeat);
    /* 部门正职的班子席位映射：只有真正兼任部门主官的席位才进
     * 部门正职栏。分管副职、常务、书记县长 lines 里带条线只是
     * 分管关系，绝不能冒充局长/主任。 */
    function chiefRoleFor(lineId) {
      if (lineId === 'org' || lineId === 'prop' || lineId === 'united' ||
          lineId === 'office') return lineId;
      if (lineId === 'polaff') return band === 'central' ? 'polaff' : 'deputySec';
      if (lineId === 'pub') return band === 'central' ? 'police' : 'policeVice';
      if (lineId === 'govOffice')
        return band === 'province' ? 'govDeputySec'
          : band === 'central' ? null : 'govOffice';
      return null;
    }
    function playerDeptChief(deptName, lineId) {
      if (post.kind !== 'chief' && post.kind !== 'chair') return false;
      /* 秘书长不是办公厅/办公室主任，地区办公室正职另有其人。 */
      if (/秘书长/.test(pTitle) && !/副秘书长兼/.test(pTitle) &&
          lineId === 'govOffice') return false;
      if (pDept === deptName) return true;
      /* 教体局/教育体育局等全称简称同条线同部门。 */
      if ((profile.line === lineId || post.line === lineId) &&
          !/人民政府|政务院|秘书长/.test(pDept + pTitle) &&
          !/(委员会|县委|市委|省委)$/.test(pDept)) return true;
      /* 公安兼任挂政府、实质单位公安局/厅。 */
      if (lineId === 'pub' && /人民政府$/.test(pDept) &&
          (profile.line === 'pub' || post.line === 'pub')) return true;
      return false;
    }
    function deptEntries(lineIds, system) {
      return lineIds.map(function (id) {
        var d = PN.lineDept(id, band, prefix);
        var role = chiefRoleFor(id);
        var member = role ? teamByRole([role]) : null;
        /* 政法委书记只认专职副书记兼任，镇政法委员不进县级表。 */
        if (id === 'polaff' && member &&
            !/政法委书记/.test(String(member.title || '')) &&
            band !== 'central') member = null;
        if (playerDeptChief(d.dept, id))
          return { dept: d.dept, lineId: id,
            chief: { name: s.name || '你', title: d.chief,
              isPlayer: true, src: 'player' } };
        if (member)
          return { dept: d.dept, lineId: id,
            chief: { name: member.isPlayer ? (s.name || member.name) : member.name,
              title: d.chief, isPlayer: !!member.isPlayer,
              src: member.isPlayer ? 'player' : 'team' } };
        return { dept: d.dept, lineId: id,
          chief: { name: person(system + '|' + id), title: d.chief, src: 'gen' } };
      });
    }
    /* 民大/法院/检察院/监察委员会内设机构按设定 F6.3，名单单源
     * institutions.I.units，不在此写死（此前写死 4/5/4/3 个，
     * 法制/财经/教科文卫委员会等设定不存在的名字冒了出来，
     * 民大还多了一个设定明说不设的办公室）。民大县/市/省/
     * 中央同构 9 个：代表/法制/预算三工委会 + 六专委会，
     * 不设办公室；I.units 中央民大返回空（中央内设岗另走），
     * 地区展示借 province 档取同一名单。称谓层级差异在
     * I.units 内：法院办公厅县/市称办公室，检察院三厅地方
     * 称局、办公厅地方称办公室。 */
    function fixedDepts(system) {
      var I = ST.cfg.institutions;
      var probe = { npc: '民众代表大会', court: '人民法院',
        proc: '人民检察院', superv: '监察委员会' }[system];
      var units = I && I.units
        ? I.units(probe, system === 'npc' && band === 'central'
            ? 'province' : band)
        : [];
      /* 玩家标记须先认系统归属：办公室/办公厅是通用名，
       * 政务院秘书长不能因为部门名含「办公厅」就红到法院行。 */
      var sysMark = { npc: /民大常委会|民众代表大会/,
        court: /人民法院/, proc: /人民检察院/,
        superv: /监察委员会|纪律检查委员会/ }[system];
      var inSystem = profile.line === system || post.line === system ||
        sysMark.test(pDept);
      /* 派驻纪检监察组由纪委监委派出、向派出机关负责，不是监察委员会内设部门。 */
      units = units.filter(function (u) { return u !== '派驻纪检监察组'; });
      return units.map(function (unit) {
        var title = unit === '派驻纪检监察组' ? '组长'
          : I.unitTitle ? I.unitTitle(unit) : '主任';
        var playerHere = inSystem &&
          (post.kind === 'inner' || post.kind === 'chief') &&
          ((post.org && post.org.mid === unit) ||
           (pDept.indexOf(unit) >= 0 && pDept !== unit));
        return { dept: unit, lineId: 'inner:' + system + ':' + unit,
          chief: playerHere
            ? { name: s.name || '你', title: title, isPlayer: true, src: 'player' }
            : { name: person(system + '|' + unit), title: title, src: 'gen' } };
      });
    }
    function teamRow(deptName, title, member, tag) {
      if (member) return { dept: deptName, lineId: 'team:' + member.role + ':' + title,
        chief: { name: member.isPlayer ? (s.name || member.name) : member.name,
          title: title, isPlayer: !!member.isPlayer,
          src: member.isPlayer ? 'player' : 'team' } };
      return { dept: deptName, lineId: 'gen:' + tag,
        chief: { name: person(tag), title: title, src: 'gen' } };
    }
    /* 乡镇内设机构行：玩家本人是该办/中心/队负责人时红标本人，
     * 其余生成负责人（旧档按 lineId 对齐保留人名）。 */
    function innerRow(unit, title, tag) {
      var playerHere = (post.kind === 'inner' || post.kind === 'chief') &&
        ((post.org && post.org.mid === unit) ||
         pDept.slice(-unit.length) === unit);
      if (playerHere) return { dept: prefix + unit,
        lineId: 'gen:' + tag,
        chief: { name: s.name || '你', title: title,
          isPlayer: true, src: 'player' } };
      return teamRow(prefix + unit, title, null, tag);
    }
    var systems;
    if (band === 'town') {
      var npcHeadTown = { name: committeeHead.name, title: '主席',
        isPlayer: !!committeeHead.isPlayer, src: committeeHead.src };
      /* 乡镇构成按设定 F5/F7（wang 2026-12-22 定）：委员会行是
       * 九职位包的兼任席位（组织兼宣传一人一行、统战兼武装部长、
       * 纪委书记兼监察室主任、副书记兼政法委员）；政府行副镇长
       * 带分管，内设四办+便民/农业两中心+执法队，派出所标派出；
       * 人民法庭/检察室是县级派出、不列乡镇行；民代会主席团
       * 只显主席（书记兼），不设主席团办公室行。 */
      systems = [
        { key: 'committee', name: committeeName, head: committeeHead,
          depts: [
            teamRow(committeeName, '副书记兼政法委员',
              teamByRole(['deputySec']), 'townPolaff'),
            teamRow(committeeName, '组织委员兼宣传委员',
              teamByRole(['org']), 'townOrg'),
            teamRow(committeeName, '统战委员兼武装部长',
              teamByRole(['united']), 'townUnited'),
            teamRow(prefix + '纪委', '书记兼监察室主任',
              teamByRole(['superv']), 'townSuperv')
          ] },
        { key: 'gov', name: govName, head: govHeadPerson,
          depts: [
            teamRow(govName, '副镇长（分管经济发展、农业农村）',
              teamByRole(['exec']), 'townExec'),
            teamRow(govName, '副镇长（分管社会事务、便民服务）',
              teamByRole(['viceSocial']), 'townVice'),
            innerRow('经济发展办公室', '主任', 'townEconOffice'),
            innerRow('社会事务办公室', '主任', 'townSocialOffice'),
            innerRow('综合治理办公室', '主任', 'townGeneralOffice'),
            innerRow('平安建设办公室', '主任', 'townPeaceOffice'),
            innerRow('便民服务中心', '主任', 'townServiceCenter'),
            innerRow('农业农村服务中心', '主任', 'townAgri'),
            innerRow('综合行政执法队', '队长', 'townLaw'),
            teamRow(prefix + '派出所', '所长（派出）',
              teamByRole(['police']), 'townPolice')
          ] },
        { key: 'npc', name: prefix + '民代会主席团', head: npcHeadTown,
          depts: [] }
      ];
    } else if (band === 'street') {
      /* 街道四办一队+班子9人（F5补充，2026-12-23 wang批准）：书记兼
       * 民大工委主任同一人；内设四办+执法队，派出所标派出。 */
      var npcHeadStreet = { name: committeeHead.name, title: '主任',
        isPlayer: !!committeeHead.isPlayer, src: committeeHead.src };
      systems = [
        { key: 'committee', name: committeeName, head: committeeHead,
          depts: [
            teamRow(committeeName, '副书记兼政法委员',
              teamByRole(['deputySec']), 'streetPolaff'),
            teamRow(committeeName, '组织委员兼宣传委员',
              teamByRole(['org']), 'streetOrg'),
            teamRow(committeeName, '统战委员',
              teamByRole(['united']), 'streetUnited'),
            teamRow(prefix + '纪工委', '书记',
              teamByRole(['superv']), 'streetSuperv')
          ] },
        { key: 'gov', name: govName, head: govHeadPerson,
          depts: [
            teamRow(govName, '副主任（分管城市管理）',
              teamByRole(['exec']), 'streetExec'),
            teamRow(govName, '副主任（分管社会事务）',
              teamByRole(['viceSocial']), 'streetViceSocial'),
            innerRow('综合治理办公室', '主任', 'streetGeneralOffice'),
            innerRow('社会事务办公室', '主任', 'streetSocialOffice'),
            innerRow('平安建设办公室', '主任', 'streetPeaceOffice'),
            innerRow('城市管理办公室', '主任', 'streetUrbanOffice'),
            innerRow('综合行政执法队', '队长', 'streetLaw'),
            teamRow(prefix + '派出所', '所长（派出）',
              teamByRole(['police']), 'streetPolice')
          ] },
        { key: 'npc', name: prefix + '民大工委', head: npcHeadStreet,
          depts: [] }
      ];
    } else {
      var npcMember2 = teamByRole(['npcChair']);
      var isNpcChiefSeat = playerRole === 'npcChair' ||
        (/民大常委会$|民众代表大会常务委员会$/.test(pDept) &&
         /主任$/.test(pTitle) && !/副主任$/.test(pTitle) &&
         post.kind === 'chief');
      /* 县/市/省书记兼民大常委会主任：无班子座位时也必须是
       * 同一个人，不能地区页书记与主任各造一人。中央主任单列。 */
      var npcHead = band === 'central'
        ? headPerson('npcHead', '主任', npcMember2, isNpcChiefSeat)
        : { name: committeeHead.name, title: '主任',
            isPlayer: !!committeeHead.isPlayer, src: committeeHead.src };
      var courtMember = teamByRole(['court']);
      var procMember = teamByRole(['proc']);
      /* 中央纪委书记（lv12）与监察委员会主任（第一副书记兼，lv11）
       * 是两个人，监察委员会头认主任；地方纪委书记兼监察委员会主任同一人。 */
      var supervMember = band === 'central'
        ? teamByRole(['supervVice']) || teamByRole(['superv'])
        : teamByRole(['superv', 'supervVice']);
      var isCourtSeat = playerRole === 'court' ||
        (/人民法院$/.test(pDept) && /院长$/.test(pTitle) &&
         !/副院长$/.test(pTitle) && post.kind === 'chief');
      var isProcSeat = playerRole === 'proc' ||
        (/人民检察院$/.test(pDept) && /检察长$/.test(pTitle) &&
         !/副检察长$/.test(pTitle) && post.kind === 'chief');
      var isSupervSeat = playerRole === 'supervVice' ||
        (band !== 'central' && playerRole === 'superv') ||
        (/监察委员会$/.test(pDept) && /主任$/.test(pTitle) &&
         !/副主任$/.test(pTitle) && post.kind === 'chief') ||
        (band !== 'central' && /纪律检查委员会$/.test(pDept) &&
         /书记$/.test(pTitle) && !/副书记$/.test(pTitle) &&
         post.kind === 'chief');
      systems = [
        { key: 'committee', name: committeeName, head: committeeHead,
          depts: deptEntries(COMMITTEE_LINES, 'committee') },
        { key: 'gov', name: govName, head: govHeadPerson,
          depts: deptEntries(GOV_LINES, 'gov') },
        { key: 'npc', name: PN.lineDept('npc', band, prefix).dept,
          head: npcHead,
          depts: fixedDepts('npc') },
        { key: 'court', name: PN.lineDept('court', band, prefix).dept,
          head: headPerson('courtHead', '院长', courtMember, isCourtSeat),
          depts: fixedDepts('court') },
        { key: 'proc', name: PN.lineDept('proc', band, prefix).dept,
          head: headPerson('procHead', '检察长', procMember, isProcSeat),
          depts: fixedDepts('proc') },
        { key: 'superv', name: PN.lineDept('superv', band, prefix).dept,
          head: headPerson('supervHead', '主任', supervMember, isSupervSeat),
          depts: fixedDepts('superv') }
      ];
      /* 纪委行进委员会系统：中央纪委书记与监察委员会主任分设
       * 两人；地方纪委书记兼监察委员会主任同一人，委员会部门
       * 列表也要有纪委行（wang 2026-12-22 截图：县委员会
       * 七部门独缺纪委），书记与监察委员会头同名同标记。
       * src 不取 gen，避免轮换只换纪委行与监察委员会头串人。 */
      if (band === 'central')
        systems[0].depts.splice(4, 0, teamRow('中央纪律检查委员会',
          '书记', teamByRole(['superv']), 'centralSuperv'));
      else {
        var supHead = systems[5].head;
        systems[0].depts.splice(4, 0, {
          dept: prefix + '纪律检查委员会',
          lineId: 'inner:committee:纪律检查委员会',
          chief: { name: supHead.name, title: '书记兼监察委员会主任',
            isPlayer: !!supHead.isPlayer,
            src: supHead.src === 'gen' ? 'team' : supHead.src } });
      }
      /* 高配/临江：玩家在上级地区名册里要有自己的红标行，
       * 落在下级委员会，不冒充上级部门正职。 */
      var hc = post.highConfig || profile.highConfig;
      if (hc && hc.localBand) {
        var lowerPlace = hc.localBand === 'county'
          ? (post.county || '') : (post.city || '');
        var row = { dept: lowerPlace + '委员会',
          lineId: 'gaopei:' + lowerPlace,
          chief: { name: s.name || '你', title: '书记',
            isPlayer: true, src: 'player' } };
        var target = hc.seat === 'standing' ? systems[0] : systems[1];
        target.depts.push(row);
      } else if (playerRole === 'linjiang' ||
          (post.prov === '临江省' && (post.hats || []).indexOf('政议局委员') >= 0)) {
        systems[0].depts.push({ dept: '临江省委员会',
          lineId: 'gaopei:临江省',
          chief: { name: s.name || '你', title: '书记',
            isPlayer: true, src: 'player' } });
      }
    }
    /* 纵向组织玩法写回：任命结果 overlay 到部门行（只覆盖生成
     * 人名行，班子/玩家席位不动），空缺行显空缺待任命。按
     * lineId+band+属地匹配，玩家调离后旧地任命不再串显。 */
    function orgOverlay(roster) {
      var org = s.core2 && s.core2.org;
      if (!org || !roster) return roster;
      var appts = (org.appointments || []).filter(function (a) {
        return a.lineId && a.band === band &&
          (band === 'central' || !a.place || a.place === prefix);
      });
      var vacant = {};
      if (org.pending && org.pending.lineId)
        vacant[org.pending.lineId] = org.pending;
      ((s.core2 && s.core2.matters) || []).forEach(function (m) {
        if (m.org && m.org.vacancy && m.org.vacancy.lineId &&
            ['inbox', 'active', 'escalated'].indexOf(m.status) >= 0)
          vacant[m.org.vacancy.lineId] = m.org.vacancy;
      });
      roster.systems.forEach(function (sys) {
        sys.depts.forEach(function (d) {
          if (!d.chief || d.chief.isPlayer || d.chief.src === 'team') return;
          var mine = appts.filter(function (a) {
            return a.lineId === d.lineId; });
          if (mine.length) {
            var a = mine[mine.length - 1];
            d.chief = { name: a.name, title: d.chief.title, src: 'org',
              note: '现任 · ' + a.via + '到任' +
                (a.origin ? ' · ' + a.origin : '') };
          } else if (vacant[d.lineId]) {
            d.chief = { name: '空缺', title: d.chief.title, src: 'vacant',
              note: '待任命 · 组织部考察中' };
          }
        });
      });
      return roster;
    }
    if (s.systemRoster && s.systemRoster.key === key &&
        s.systemRoster.systems &&
        s.systemRoster.systems.length === systems.length) {
      /* 已落档名册保留生成人名与轮换结果，但按部门身份对齐，
       * 不按下标——旧档部门增删/乱序时下标对齐会把人串到
       * 另一个部门。班子/玩家席位以当前真源覆盖，旧「你」
       * 不再任职时换回生成继任者。 */
      var old = s.systemRoster;
      systems.forEach(function (sys, i) {
        var oldSys = old.systems.filter(function (x) {
          return x.key === sys.key;
        })[0] || old.systems[i];
        if (!oldSys) return;
        oldSys.name = sys.name;
        if (sys.head.src !== 'gen' || (oldSys.head && oldSys.head.isPlayer))
          oldSys.head = sys.head;
        else if (oldSys.head) oldSys.head.title = sys.head.title;
        var oldById = {};
        (oldSys.depts || []).forEach(function (d) {
          if (d.lineId) oldById[d.lineId] = d;
          oldById['dept:' + d.dept] = d;
        });
        oldSys.depts = sys.depts.map(function (d) {
          var slot = oldById[d.lineId] || oldById['dept:' + d.dept];
          if (!slot || d.chief.src !== 'gen' ||
              (slot.chief && slot.chief.isPlayer))
            return d;
          return { dept: d.dept, lineId: d.lineId,
            chief: { name: slot.chief.name, title: d.chief.title,
              src: 'gen' } };
        });
      });
      old.systems = systems.map(function (sys) {
        return old.systems.filter(function (x) {
          return x.key === sys.key;
        })[0] || sys;
      });
      return orgOverlay(old);
    }
    s.systemRoster = { key: key, place: prefix, band: band,
      systems: systems, rotatedAt: null };
    return orgOverlay(s.systemRoster);
  };
  PN.rotateSystemRoster = function (s) {
    if (!s.systemRoster || !s.date || s.date.m !== 1) return null;
    var r = s.systemRoster;
    if (r.rotatedAt === s.date.y) return null;
    r.rotatedAt = s.date.y;
    var roll = ST.svc.rng ? ST.svc.rng.stream(s, 'systemRotate').next() : 0.5;
    if (roll > 0.35) return null;
    var pool = [];
    r.systems.forEach(function (sys) {
      sys.depts.forEach(function (d) {
        if (!d.chief.isPlayer && d.chief.src === 'gen') pool.push(d);
      });
    });
    if (!pool.length) return null;
    var d = pool[Math.floor(roll / 0.35 * pool.length) % pool.length];
    var EG = ST.svc.entity;
    var from = d.chief.name;
    d.chief = { name: EG && EG.nameAt
      ? EG.nameAt(s.seed || 1, 'systemRotate|' + r.key + '|' + d.dept + '|' + s.date.y)
      : '待任命', title: d.chief.title, src: 'gen' };
    return { dept: d.dept, title: d.chief.title, from: from, to: d.chief.name };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
