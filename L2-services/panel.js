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
    return (post.place || '本地') + '|' + (post.band || 'county');
  }
  PN.placeLedger = function (s) {
    s.placeLedger = s.placeLedger || {};
    var k = placeKey(s);
    if (!s.placeLedger[k]) {
      if (!s.panelBase) PN.snapshot(s);
      s.placeLedger[k] = { place: (s.post && s.post.place) || '本地',
        band: (s.post && s.post.band) || 'county',
        base: { gdp: s.panels.gdp, budget: s.panels.budget,
          pop: s.panels.pop, debt: s.panels.debt },
        annual: [], lastTick: null };
    }
    return s.placeLedger[k];
  };
  PN.tickMonth = function (s) {
    if (!s.panels || s.over) return;
    var led = PN.placeLedger(s);
    var ym = (s.date && s.date.y) + '-' + (s.date && s.date.m);
    if (led.lastTick === ym) return;
    led.lastTick = ym;
    var MC = ST.svc.matterCore;
    var pp = MC && MC.placeProfileFor
      ? MC.placeProfileFor({ place: led.place, band: led.band }) : null;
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
    return [
      { key: 'gdp', name: '地区生产总值', value: s.panels.gdp, unit: '亿元', delta: yoy(s.panels.gdp, 'gdp'), deltaLabel: deltaLabel, goodWhenUp: true },
      { key: 'budget', name: '一般公共预算收入', value: s.panels.budget, unit: '亿元', delta: yoy(s.panels.budget, 'budget'), deltaLabel: deltaLabel, goodWhenUp: true },
      { key: 'pop', name: '常住人口', value: s.panels.pop, unit: '万人', delta: yoy(s.panels.pop, 'pop'), deltaLabel: deltaLabel, goodWhenUp: true },
      { key: 'debtRatio', name: '政府债务率', value: ratio, unit: '%', delta: ratio - prevRatio, deltaUnit: '个百分点', deltaLabel: deltaLabel, goodWhenUp: false }
    ];
  };

  /* ---- 本级部门名册（数据策略）：所在部门正副职+分工、其他部门名单。
   * 首次生成落 s.deptRoster，人名走 entitygen 生涯账；每年1月小概率
   * 轮换一人并记 log；调动换部门/属地重生成。 ---- */
  PN.deptRoster = function (s) {
    var post = s.post || {};
    var key = (post.place || '') + '|' + (post.deptName || '') + '|' + (post.band || '');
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
    function chiefTitleOf(dept) {
      return /部$/.test(dept) ? '部长' : /厅$/.test(dept) ? '厅长'
        : /委$/.test(dept) ? '主任' : /院$/.test(dept) ? '院长'
        : /办$/.test(dept) ? '主任' : '局长';
    }
    /* 其他部门名册：部门全称（按层级后缀）+ 正副职具名 + 职能一句，
     * 生成后落档；旧档 others 只有条线名串时原地升级补齐。 */
    function buildOthers(dept) {
      var DP = ST.cfg.deptprofiles;
      if (!DP || !DP.LINES) return [];
      var suffix = post.band === 'central' ? '部'
        : post.band === 'province' ? '厅' : '局';
      return DP.LINES.filter(function (L) {
        return L.name && dept.indexOf(L.name) < 0;
      }).slice(0, 32).map(function (L) {
        var full = (L.depts || []).filter(function (d) {
          return d.slice(-1) === suffix;
        })[0] || (L.depts && L.depts[0]) || (L.name + suffix);
        var ct = chiefTitleOf(full);
        return { dept: full, line: L.name,
          duty: String(L.duties || '').split('、')[0],
          chief: { name: person(L.id + '|chief'), title: ct },
          deputy: { name: person(L.id + '|deputy'), title: '副' + ct } };
      });
    }
    if (s.deptRoster && s.deptRoster.key === key) {
      var old = s.deptRoster;
      if (!old.others || !old.others.length ||
          typeof old.others[0] === 'string')
        old.others = buildOthers(old.dept || post.deptName || '');
      return old;
    }
    var dept = post.deptName || '本部门';
    var chiefTitle = chiefTitleOf(dept);
    /* 玩家本人就是本部门正职时，名册正职写玩家，不再另造一人。 */
    var playerIsChief = !!post.title &&
      String(post.title).slice(-chiefTitle.length) === chiefTitle &&
      String(post.title).indexOf('副') < 0;
    var roster = { key: key, dept: dept, place: post.place || '',
      chief: playerIsChief
        ? { name: s.name || '你', title: post.title || chiefTitle,
            duty: '主持全面工作（你）', isPlayer: true }
        : { name: person('chief'), title: chiefTitle, duty: '主持全面工作' },
      deputies: (function () {
        var DP = ST.cfg.deptprofiles;
        var line = DP && DP.LINES ? DP.LINES.filter(function (L) {
          return dept.indexOf(L.name) >= 0 || (L.depts || []).some(function (d) { return dept.indexOf(d) >= 0; });
        })[0] : null;
        var duties = line && line.duties ? String(line.duties).split('、') : [];
        return [
          { name: person('dep1'), title: '副' + chiefTitle, duty: '分管' + (duties[0] || '业务工作') },
          { name: person('dep2'), title: '副' + chiefTitle, duty: '分管' + (duties[1] || '人事与综合') },
          { name: person('section'), title: post.band === 'central' ? '处长' : post.band === 'province' ? '处长' : '科长',
            duty: '直属科室负责人 · ' + (duties[2] || duties[0] || '综合业务') }
        ];
      })(),
      others: buildOthers(dept), rotatedAt: null };
    s.deptRoster = roster;
    return roster;
  };
  PN.rotateRoster = function (s) {
    if (!s.deptRoster || !s.date || s.date.m !== 1) return null;
    var r = s.deptRoster;
    if (r.rotatedAt === s.date.y) return null;
    r.rotatedAt = s.date.y;
    var EG = ST.svc.entity;
    var roll = ST.svc.rng ? ST.svc.rng.stream(s, 'deptRotate').next() : 0.5;
    if (roll > 0.35) return null;
    var slot = roll < 0.12 ? 'chief' : 'deputy';
    var old = slot === 'chief' ? r.chief : r.deputies[0];
    var name = EG && EG.nameAt ? EG.nameAt(s.seed || 1, 'deptRotate|' + r.key + '|' + s.date.y) : '待任命';
    if (slot === 'chief') r.chief = { name: name, title: old.title, duty: old.duty };
    else r.deputies[0] = { name: name, title: old.title, duty: old.duty };
    return { dept: r.dept, title: old.title, from: old.name, to: name };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
