/* ============================================================================
 * L2-services / apply.js —— 结算的唯一入口（属性 + 面板 + 政绩 + 审查风险 + 绩效）
 * ----------------------------------------------------------------------------
 * 为什么要有这个文件：
 *   浏览器里点选项、Node 跑批自动玩、将来的审查链结算，都要「把一份 Δ 落到人身上」。
 *   以前这段逻辑写在 L4-view/view-events.js 里，Node 跑批只能另抄一份 —— 两份迟早不一致
 *   （事实上面板联动就只在浏览器那份里有，跑批算出的政绩与面板对不上）。
 *
 * 口径：
 *   · 属性：按下 3.5.4 硬性上限裁剪（rep/sub ±5、net ±3、health −3），再夹到保护线。
 *   · 面板：cfg.settle.panelDelta[tier]，量纲见 panelUnit —— gdp/fin/debt 是
 *     「千分比 × 当前值」，env 是指数点。
 *   · 政绩：不受上限约束（3.5.4 ⑥）；日常事件已在 instantiate 里按 DAILY_POL 折过。
 *   · 绩效：一件记一次档位分（4.1，用户 m01617 口径）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var AP = ST.svc.apply = {};

  var ALIAS = { fin: 'budget' };   /* settle 用 fin，panel 那张表里叫 budget */

  AP.delta = function (s, d, opt) {
    d = d || {};
    opt = opt || {};
    var M = ST.model;
    /* 出身矛盾钩子（DESIGN-PERSON 2026-12-06）：落值前按出身改增益方向/幅度。
     * opt.source/style 由调用方逐步补传；未传则不触发对应钩子、行为不变。 */
    if (M && M.originGain) M.originGain(s, d, opt);
    var cap = opt.cap || (ST.cfg.settle && ST.cfg.settle.attrCap) || {};
    var guard = (ST.cfg.settle && ST.cfg.settle.guard) || { healthMin: 10, attrMin: 5, attrMax: 100 };
    s._flash = s._flash || { attr: {}, panel: {} };

    /* ---- 属性 ----
     * 边际递减（2026-11-08）：正向增量 × (1 − 当前值/100)，负向 × (当前值/100)，下限 15%。
     * 含义是「越高越难涨、越低越跌不动」，让长期流量停在不同位置，而不是一起撞天花板。
     * 少了这一步，一局 1908 件事件足以把口碑从 50 推到 100 再推无可推，
     * 之后所有选择在数值上都一样 —— 这是「选什么都没感觉」的底层原因之一。
     * 与 engine.nextMonth 的 2% 回归配成一组：回归负责「冷下来」，衰减负责「涨不上去」。 */
    ['rep', 'sub', 'net'].forEach(function (k) {
      if (typeof d[k] !== 'number') return;
      var lim = typeof cap[k] === 'number' ? cap[k] : 5;
      var v = Math.max(-lim, Math.min(lim, d[k]));
      var cur = typeof s.attrs[k] === 'number' ? s.attrs[k] : 50;
      if (v > 0) v *= Math.max(0, 1 - cur / 100);
      else if (v < 0) v *= Math.max(0.15, cur / 100);
      M.addAttr(s, k, v);
      if (v) s._flash.attr[k] = v > 0 ? 1 : -1;
    });
    /* 廉政风险（2026-11-08）：累积型，**不乘衰减**。
     * 口碑/僚属/人脉是「能力与人缘」，越高越难涨；风险是「身上的账」，
     * 加多少就记多少 —— 否则一个已经 70 分的人再收一次钱只涨 3 点，等于无风险。
     * 单次上限由 attrCap.risk（12）兜底。 */
    if (typeof d.risk === 'number' && d.risk) {
      var rlim = typeof cap.risk === 'number' ? cap.risk : 12;
      var rv = Math.max(-rlim, Math.min(rlim, d.risk));
      M.addAttr(s, 'risk', rv);
      /* 风险上升是坏消息：闪红（-1）；只有「较真把事摆平」才闪绿 */
      s._flash.attr.risk = rv > 0 ? -1 : 1;
    }
    if (typeof d.health === 'number') {
      var hlim = typeof cap.health === 'number' ? cap.health : 12;
      M.addAttr(s, 'health', Math.max(-hlim, Math.min(0, d.health)));
      s._flash.attr.health = -1;
    }
    /* 直接恢复量（2026-11-12）：突发事件（如「体检亮红灯·请假修养」）可凭选项
     * 直接回血，突破上面「健康只减不增」的常规结算。heal>0 回血、heal<0 额外透支，
     * 受 [healthMin, 100] 夹取（与保护线一致）。常规事件不会带 heal，故不扰动日常衰减。 */
    if (typeof d.heal === 'number' && d.heal) {
      var hv = d.heal;
      s.attrs.health = Math.max(guard.healthMin, Math.min(100, (s.attrs.health || 0) + hv));
      s._flash.attr.health = hv > 0 ? 1 : -1;
    }
    /* 保护线兜底（属性变动原则：不能让一件事直接把人打没） */
    ['rep', 'sub', 'net'].forEach(function (k) {
      if (s.attrs[k] < guard.attrMin) s.attrs[k] = guard.attrMin;
      if (s.attrs[k] > guard.attrMax) s.attrs[k] = guard.attrMax;
    });
    if (s.attrs.health < guard.healthMin) s.attrs.health = guard.healthMin;
    /* 出身护栏（DESIGN-PERSON）：全局保护线之后再按出身夹一次下限/上限，
     * 让每类出身的「长板」长期高于常人（如做题家 rep≥65、军人 health≥65）。
     * 逻辑单一真源在 M.clampToOrigin；无出身/老档 no-op。 */
    if (M.clampToOrigin) M.clampToOrigin(s);

    /* ---- 政绩 ----
     * 内务（scope:'internal'）不产生政绩：办公用品、值班表、会议纪要办得再好，
     * 也不是「地方发展成果」。明确分类的专业履职可记业务政绩，
     * 仍按 internal 阻止地方面板变化。 */
    if (typeof d.pol === 'number' && d.pol && (!d.internal || d.businessResult === true)) {
      /* A4 难度补偿（P0672 / m16562④）：T3 欠发达地区政绩 ×1.30（mods.difficultyComp） */
      var DC = ST.cfg.score && ST.cfg.score.pv && ST.cfg.score.pv.mods && ST.cfg.score.pv.mods.difficultyComp;
      var tier = s.pay && s.pay.region;
      var polv = d.pol;
      if (DC && tier && typeof DC[tier] === 'number') polv = Math.round(polv * DC[tier] * 100) / 100;
      M.addPol(s, polv, opt.polNote || '事件结算');
      s._flash.attr.pol = polv > 0 ? 1 : -1;
    }

    /* ---- 审查风险（m17568 定档算式：按行为性质记账） ----
     * 性质来源：instantiate.js I.optDelta 的 d.nature（涉腐→integrity、越权→style、常规→duty）。
     * 增量走 PUN.tagRisk（台账记账）；无 PUN（测试/降级环境）时直接改分。
     * 注意与属性 risk 的区别：d.review 是「这一件事当场留下的线索」，
     * s.attrs.risk 是「这个人身上积的账」，后者每月把前者往上推。 */
    if (typeof d.review === 'number') {
      var nature = (d.nature && typeof d.nature === 'string') ? d.nature : 'duty';
      if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, d.review, nature);
      else s.reviewRisk = Math.max(0, Math.min(100, (s.reviewRisk || 0) + d.review));
    }
    if (ST.svc.punish && ST.svc.punish.recordEvidence) {
      if (d.discipline) {
        ST.svc.punish.recordEvidence(s, d.discipline, opt.uid, opt.text);
        if (d.discipline.consequence) {
          s.docs = s.docs || [];
          s.docs.push({ y: s.date.y, m: s.date.m, kind: '事件后果',
            title: opt.polNote || '处置情况核实', summary: ST.svc.punish.consequenceNote(d.discipline.consequence) });
        }
      }
      s.attrs.risk = Math.max(s.attrs.risk || 0, ST.svc.punish.riskFloor(s));
    }

    /* ---- 资产（3.1）：受贿那一档留下的好处不与工资混在一起 ----
     * 现金（d.cash）进 s.money；涉腐金额（d.illegal）走 grantBribe 按
     * 「现金 / 房 / 车 / 代持股票」真实入账（用户 2026-11-13：直接送资产）。
     * 追缴等负数仍走 addIllegal，不参与分流。 */
    if (typeof d.cash === 'number' && d.cash) {
      s.money = Math.max(0, (s.money || 0) + d.cash);
    }
    if (typeof d.illegal === 'number' && d.illegal && ST.svc.asset) {
      if (d.illegal > 0 && ST.svc.asset.grantBribe) {
        ST.svc.asset.grantBribe(s, d.illegal, opt.polNote || '事件结算');
      } else if (ST.svc.asset.addIllegal) {
        ST.svc.asset.addIllegal(s, d.illegal, opt.polNote || '事件结算');
      }
      s._flash = s._flash || { attr: {}, panel: {} };
      s._flash.asset = 1;
    }

    /* ---- 围猎挂账（m15065）：中间态当场不爆，记进台账等逐年翻 ---- */
    if (d.ledger) {
      s.trapLedger = s.trapLedger || [];
      s.trapLedger.push({
        uid: opt.uid || (s.disciplineEvidence && s.disciplineEvidence.length
          ? s.disciplineEvidence[s.disciplineEvidence.length - 1].uid : ''),
        kind: d.ledger.kind, coef: d.ledger.coef,
        note: d.ledger.note || (opt.text || '').slice(0, 30),
        y: s.date && s.date.y, wan: (typeof d.illegal === 'number' && d.illegal > 0) ? d.illegal : 0,
        age: 0
      });
    }

    /* ---- 面板 ---- */
    var tier = opt.tier;
    /* 联动链专属面板Δ（chainDelta.pan，千分比）优先于按档位的通用面板Δ */
    var pd = tier && ST.cfg.settle && ST.cfg.settle.panelDelta && ST.cfg.settle.panelDelta[tier];
    /* 专属面板向量保持千分比，统一在落盘时换算一次，避免 GDP/债务被二次乘基数。 */
    if (d.pan) pd = d.pan;
    if (pd && !d.internal && !d.panelPending) {
      var P = (ST.cfg.panel && ST.cfg.panel.panels) || [];
      var unitMap = (ST.cfg.settle && ST.cfg.settle.panelUnit) || {};
      var panW = d.panW || null;          /* 条线取向：cluster → 各面板的倍率 */
      var panSz = (typeof d.panSize === 'number') ? d.panSize : 1;
      Object.keys(pd).forEach(function (k0) {
        var k = ALIAS[k0] || k0;
        if (typeof s.panels[k] !== 'number') return;
        var def = null;
        for (var i = 0; i < P.length; i++) if (P[i].key === k) { def = P[i]; break; }
        /* 量纲按 settle 的字段名（k0，如 fin）查，不能按面板键（budget）查 */
        var unit = unitMap[k0] || unitMap[k === 'budget' ? 'fin' : k];
        var dv = unit === 'permille' ? s.panels[k] * pd[k0] / 1000 : pd[k0];
        /* 条线取向 × 事件规模（2026-11-08）：招商的 2 亿项目与科室的一纸报表
         * 对同一格面板的影响不该一样；这两层乘子就是「区分度」本身。 */
        if (panW && typeof panW[k0] === 'number') dv *= panW[k0];
        if (typeof d.panSize === 'number') dv *= panSz;
        var v = s.panels[k] + dv;
        var lo = def && typeof def.min === 'number' ? def.min : 0;
        var hi = def && typeof def.max === 'number' ? def.max : 1e9;
        s.panels[k] = Math.max(lo, Math.min(hi, v));
        if (pd[k0]) s._flash.panel[k] = pd[k0] > 0 ? 1 : -1;
      });
      if (ST.svc.panel && ST.svc.panel.derive) ST.svc.panel.derive(s);
    }

    /* ---- 重大事件优秀办结（P0637，score.formula.special.greatSettle）----
     * 规模 1.5 以上的大事以优秀档办结：记一笔「当年」标记。晋升评估时 S 加 greatSettle，
     * 平级重用概率乘 greatReuseX；标记在 engine.yearEnd 年终清零。
     * 此前这组配置只有声明、没有读取方。 */
    var SPL = ST.cfg.score && ST.cfg.score.formula && ST.cfg.score.formula.special;
    if (tier === 'great' && SPL && SPL.greatSettle && !d.internal && !d.panelPending && !d.pendingAuthority && (typeof d.size === 'number') && d.size >= 1.5) {
      s.yearGreat = (s.yearGreat || 0) + 1;
    }

    /* ---- 绩效（一件记一次档位分，按事件规模加权；决策式选项按决定类型给分，见 d.perfScore） ---- */
    if (tier && ST.svc.perf && ST.svc.perf.addTier) ST.svc.perf.addTier(s, tier, d.size, d.perfScore);
  };

  /* 清闪标（视图渲染完调一次） */
  AP.clearFlash = function (s) { s._flash = null; };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
