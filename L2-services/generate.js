/* ============================================================================
 * L2-services/generate.js —— 月初投放（M2-3 的下半）
 * ----------------------------------------------------------------------------
 * 每月月初做三件事：
 *   1. 结算上月未办项 → 记「放一放」次数（evSkip+1），供下月加权出池
 *   2. 从可推池里抽 8 张（POOL.draw），来源按 本部门:跨部门:上级:民生 = 4:1:1:2
 *   3. 给 8 张分配 uid 并落进 s.monthEvents（**只存 {uid,tplId}，不存实例**）
 *
 * 事件实例由 L4 视图按 (tplId, uid) 现算重建（ST.svc.inst.build），
 * 这是存档能保持 4KB 级的关键（DEV-PLAN §5）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var G = {};
  G.SLOTS = 8;          // 一月八件事（八选四）

  function list() { return (ST.content && ST.content.templates) || []; }
  function monthItem(it) {
    var entry = { uid:it.uid, tplId:it.tplId };
    if (it.person) entry.person = it.person;
    if (it.caseFacts) entry.caseFacts = it.caseFacts;
    return entry;
  }
  function newSlotVals(t,s,uid) {
    var vals=ST.svc.inst.slotVals(t,s,uid);
    if(t.factFill)vals.caseFacts=ST.content.scenarioFill.allocate(t,s,uid);
    return vals;
  }
  function shownCase(s,it) {
    if(!it.caseFacts)return false;
    var key=ST.content.scenarioFill.core({id:it.tplId})+'|'+ST.content.scenarioFill.key(it.caseFacts);
    var at=s.caseFactShown && s.caseFactShown[key];
    return at != null && ST.svc.pool.monthIndex(s)-at<60;
  }
  /* 题材族键（2026-12-11 用户反馈「重复的概率有点高」）：factFill 模板同一题材
   * 的六个状态共用一条事实句，标题只差状态短语——同月并排两三张，观感就是
   * 「同一件事换个说法」。月内去重按族取键（gov.F4.2.0~5 → gov.F4.2）；
   * 跨月冷却（sceneInCool）仍按标题场景，避免薄条线被族级冷却抽干。 */
  function familyKey(t) {
    if (!t) return null;
    if (t.factFill && ST.content.scenarioFill) return 'fam|' + ST.content.scenarioFill.core(t);
    return (ST.svc.pool && ST.svc.pool.sceneKey && ST.svc.pool.sceneKey(t)) || t.id;
  }

  /* ---- 上月未办的，记一次「放一放」----
   * 2026-11-08 起，「放一放」不再零成本（用户口径：搁置本身也是调整手段）：
   *   · 久拖本线的事 → 僚属下滑（下属跟着你混日子）
   *   · 久拖直属上级盯的事 → 人脉下滑 + 审查风险微升（上面记你一笔）
   *   · 久拖民生 → 口碑下滑；久拖跨部门 → 协作关系下滑
   * 口径：按来源累计 size，越过 acc 阈值触发一次；代价按属性当前值做边际衰减
   * （与 apply.delta 同一套），所以不会把属性一路压到地上。
   * 结果写进 s._lastSkipLog，由 engine.nextMonth 收进月报。 */
  G.settleSkips = function (s) {
    var me = s.monthEvents;
    if (!me || !me.items) return 0;
    var done = {};
    (me.done || []).forEach(function (d) { done[d.tplId || d.id] = true; });
    var skipped = [];
    me.items.forEach(function (it) {
      if (done[it.tplId]) return;
      s.evSkip = s.evSkip || {};
      s.evSkip[it.tplId] = (s.evSkip[it.tplId] || 0) + 1;
      skipped.push(it);
    });
    if (skipped.length) G.skipCost(s, skipped);
    return skipped.length;
  };

  /* ---- 搁置代价结算 ---- */
  G.skipCost = function (s, skipped) {
    var EF = ST.cfg.effect;
    if (!EF || !EF.skip || !skipped.length) return [];
    var SK = EF.skip, trace = [];

    var led = s.skipLedger = s.skipLedger || {};
    var hits = {};                       /* source → 触发次数 */
    /* 重要度挂账（用户 2026-11-11）：priority≥1 的事拖了，上面记你一笔。
     * 与来源账分开累计、同一阈值触发，效果叠加（重点事既按来源扣、又按重要度挂账）。 */
    var priLed = s.skipPriLed = s.skipPriLed || {};
    var priHits = {};                    /* priority 档 → 触发次数 */
    var TG = ST.cfg.effect && ST.cfg.effect.tag;
    skipped.forEach(function (it) {
      var t = tplById(it.tplId) || {};
      var version = ST.svc.inst && ST.svc.inst.variantOf(t, s);
      if (version) t = Object.assign({}, t, version);
      var src = t.source || 'bureau';
      var base = (typeof t.size === 'number' && t.size > 0) ? t.size : 1;
      /* 紧急度加权：拖一件紧急事（u=2）顶两件常规事（u=0）——越急越拖不起 */
      var u = (typeof t.urgency === 'number') ? t.urgency : 0;
      var uW = (TG && TG.urgencyW) ? (TG.urgencyW[u] != null ? TG.urgencyW[u] : 1) : 1;
      var sz = base * uW;
      var v = (led[src] || 0) + sz;
      /* 一次跳过很多时可能连跨多档，逐档计数（每档代价递增） */
      while (v >= SK.acc) { v -= SK.acc; hits[src] = (hits[src] || 0) + 1; }
      led[src] = v;
      var pri = (typeof t.priority === 'number') ? t.priority : 0;
      if (pri >= 1 && TG && TG.byPriority && TG.byPriority[pri]) {
        var pv = (priLed[pri] || 0) + sz;
        while (pv >= SK.acc) { pv -= SK.acc; priHits[pri] = (priHits[pri] || 0) + 1; }
        priLed[pri] = pv;
      }
    });

    var capLeft = {};
    Object.keys(SK.monthCap || {}).forEach(function (k) { capLeft[k] = SK.monthCap[k]; });
    Object.keys(hits).forEach(function (src) {
      var eff = SK.bySource[src];
      if (!eff) return;
      var n = hits[src];
      /* 连续搁置同一来源的代价递增，但有上限：拖成习惯比偶尔拖一次更伤，
       * 但不能因为「一次清了六件陈账」就把人打穿。 */
      var mult = Math.min(SK.escalateMax, 1 + SK.escalate * Math.max(0, n - 1));
      var parts = [];
      ['sub', 'net', 'rep'].forEach(function (k) {
        if (typeof eff[k] !== 'number' || !eff[k]) return;
        var v = eff[k] * n * mult;
        var cur = typeof s.attrs[k] === 'number' ? s.attrs[k] : 50;
        /* 与 apply.delta 同口径的边际衰减：越低越跌不动 */
        if (v < 0) v *= Math.max(0.15, cur / 100);
        if (capLeft[k] != null) {
          if (Math.abs(v) > capLeft[k]) v = (v < 0 ? -1 : 1) * capLeft[k];
          capLeft[k] -= Math.abs(v);
        }
        if (!v) return;
        ST.model.addAttr(s, k, v);
        parts.push((k === 'sub' ? '僚属' : k === 'net' ? '人脉' : '口碑') + ' ' +
          (v > 0 ? '+' : '') + (Math.round(v * 10) / 10));
      });
      if (typeof eff.risk === 'number' && eff.risk) {
        var rv = Math.min(eff.risk * n * mult, capLeft.risk != null ? capLeft.risk : eff.risk * n);
        if (rv > 0) {
          if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, rv, 'duty');
          else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + rv);
          capLeft.risk = Math.max(0, (capLeft.risk || 0) - rv);
          parts.push('审查风险 +' + (Math.round(rv * 10) / 10));
        }
      }
      /* 用户 2026-11-10：搁置代价照算，但月报不再逐条列「上级积压扣减僚属 -0.8」
       * ——玩家看左栏数值自己就知道怎么回事，日志里堆这种明细只会吵。
       * 代价仍写进 s.attrs / reviewRisk，只是不生成面向玩家的文案。 */
      if (parts.length) {
        /* 不再 push 文案；保留本次结算痕迹供调试/测试用（非玩家可见）。 */
        trace.push({ src: src, n: n, parts: parts });
      }
    });
    /* 重要度挂账结算：重点事拖了上面看得到（人脉小扣），头等事拖了直接挂账审查。
     * 不走边际衰减也没封顶上限？——照走同一套：月度 risk cap 已由 capLeft.risk 统一管，
     * net 用同口径边际衰减，重点事的「上面记你一笔」不该比来源账更狠。 */
    Object.keys(priHits).forEach(function (pri) {
      var eff = TG.byPriority[pri];
      if (!eff) return;
      var n = priHits[pri];
      var mult = Math.min(SK.escalateMax, 1 + SK.escalate * Math.max(0, n - 1));
      var parts = [];
      if (typeof eff.net === 'number' && eff.net) {
        var v = eff.net * n * mult;
        var cur = typeof s.attrs.net === 'number' ? s.attrs.net : 50;
        if (v < 0) v *= Math.max(0.15, cur / 100);
        if (capLeft.net != null) {
          if (Math.abs(v) > capLeft.net) v = (v < 0 ? -1 : 1) * capLeft.net;
          capLeft.net -= Math.abs(v);
        }
        if (v) { ST.model.addAttr(s, 'net', v); parts.push('net ' + (v > 0 ? '+' : '') + (Math.round(v * 10) / 10)); }
      }
      if (typeof eff.risk === 'number' && eff.risk) {
        var rv = Math.min(eff.risk * n * mult, capLeft.risk != null ? capLeft.risk : eff.risk * n);
        if (rv > 0) {
          if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, rv, 'duty');
          else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + rv);
          capLeft.risk = Math.max(0, (capLeft.risk || 0) - rv);
          parts.push('审查风险 +' + (Math.round(rv * 10) / 10));
        }
      }
      if (parts.length) trace.push({ pri: pri, n: n, parts: parts });
    });
    s._lastSkipLog = [];
    s._lastSkipTrace = trace;
    return [];
  };

  /* ---- 内务／外务按职级配额分两路抽 ----
   * 职级越低，日常越是「部门自己的事」：
   *   科员 5 内务 / 1 外务、科级 4/2、处级 3/3、厅级 2/4、省部 1/5
   * 3.5.10 的示范全是外务，但玩家 80% 的时间其实在写材料、对表、盖公章。 */
  G.innerRatio = function (lv) {
    if (lv <= 2) return 5 / 6;
    if (lv <= 4) return 4 / 6;
    if (lv <= 6) return 3 / 6;
    if (lv <= 8) return 2 / 6;
    return 1 / 6;
  };

  function drawByScope(s, n) {
    var all = list();
    /* 本线模板（P0325 + 用户 2026-11-10）：抽取面 = pickable 结果（本线 ∪ xsys 跨系统线），
     * **不再降级**——冷门条线缺内容就扩容内容，不借 dept/gov 通用事务撑数。 */
    var scopePool = ST.svc.inst.pickable(s, all).filter(function (t) {
      return t.source !== 'incident';
    });
    var q = Math.max(0, Math.min(n, Math.round(n * G.innerRatio(s.lv || 0))));
    var inner = scopePool.filter(function (t) { return (t.scope || 'external') === 'internal'; });
    var outer = scopePool.filter(function (t) { return (t.scope || 'external') !== 'internal'; });
    if (!inner.length) q = 0;
    /* 每月至少给 1 件外务：纯内务月（六件全是报表、会、接待）会很闷，
     * 而且玩家看不出自己在为哪条线干活。 */
    var keepOuter = (outer.length && n > 1) ? 1 : 0;
    var a = q > 0 ? ST.svc.pool.draw(s, Math.min(q, n - keepOuter), inner) : [];
    var b = ST.svc.pool.draw(s, n - a.length, outer.length ? outer : scopePool);
    /* 一侧抽不满时用另一侧补（内容量还不够时的兜底） */
    if (a.length + b.length < n) {
      var more = ST.svc.pool.draw(s, n - a.length - b.length, scopePool);
      more.forEach(function (t) {
        if (a.concat(b).some(function (x) { return x.id === t.id; })) return;
        b.push(t);
      });
    }
    /* 用户 2026-11-10：来源配额在 P.draw 内保证（单来源 ≤ 1/3），
     * 这里不再做事后替换式再平衡（策略填充，删）。 */
    return a.concat(b).slice(0, n);
  }

  /* ===================== 突发事件（3.5.1 第 2 类 / P0187）=====================
   * 以年为周期随机触发，每年最多 3 次，不占用月度日常事务的处理名额。
   * 确定性：同种子同一年必得同一组月份，读档/重放都不漂移；也不计入
   * 3.5.5 的阶段生成量 N（那里只算日常事务）。 */
  G.incidentMonths = function (s) {
    var y = (s.date && s.date.y) || 1;
    /* 用一次性子流（rng.at）而不是 rng.stream：
     * stream 会推进存档里的子流状态，同一状态连调两次结果不同；
     * 突发月份必须纯函数化——读档、重放、界面重绘都不能漂移 */
    var r = incRng(s, y, 'months');
    /* 年频次分布（用户 m03474「一年不超过 3 次」+「太频繁就不叫突发」）：
     * 旧权重 [0.22,0.40,0.28,0.10] 期望 1.36 次/年、11.7% 的年头撞满 3 次，
     * 实测还会出现「上个月刚塌方、这个月又起火」的连月突发。
     * 新权重把期望压到 ≈0.86 次/年：多数年份 0~1 次，2 次算倒楣，3 次是上限。 */
    var w = [0.38, 0.42, 0.16, 0.04], x = r.next(), k = 0, acc = 0;
    for (k = 0; k < w.length; k++) { acc += w[k]; if (x <= acc) break; }
    k = Math.min(k, G.INCIDENT_MAX);
    var months = [], pool = [], i;
    for (i = 1; i <= 12; i++) pool.push(i);
    for (i = 0; i < k && pool.length; i++) {
      /* 月间隔 ≥ G.INCIDENT_GAP，避免「连着两个月都是突发」的观感；
       * 12 个月排 3 次（如 1/4/8）永远排得下，排不下时才放宽到剩余月。 */
      var far = pool.filter(function (m) {
        return months.every(function (u) { return Math.abs(u - m) >= G.INCIDENT_GAP; });
      });
      var pick = far.length ? far : pool;
      var idx = Math.floor(r.next() * pick.length);
      var got = pick[idx];
      months.push(got);
      pool.splice(pool.indexOf(got), 1);
    }
    return months.sort(function (a, b) { return a - b; });
  };

  /* 突发通道的确定性随机：由 (seed, 年, 用途) 纯派生，不写回 state.rng */
  function incRng(s, y, tag) {
    var h = ST.svc.rng.hash('incident|' + (s.seed || 1) + '|' + y + '|' + (tag || ''));
    return ST.svc.rng.at(h, 'incident-flow');
  }

  /* ---- 围猎压力（2026-11-08）----
   * 人脉越广、风险越高，被围猎的场合越多：这是「人脉的收益」必须付的另一半账。
   * 0~1，用于突发事件池里「围猎」相对「危机」的加权。
   *   net=100 & risk=70 → ≈1.0；net=50 & risk=12 → 0
   * 不额外增加突发事件次数（一年 0~3 次的上限不动），只改变「撞上的是哪一种」。 */
  G.trapExposure = function (s) {
    var T = ST.cfg.effect && ST.cfg.effect.trap;
    if (!T) return 0;
    var net = (s.attrs && s.attrs.net) || 0;
    var rk = (s.attrs && typeof s.attrs.risk === 'number') ? s.attrs.risk : 12;
    var a = Math.max(0, Math.min(1, (net - T.netFrom) / T.netSpan));
    var b = Math.max(0, Math.min(1, (rk - T.riskFrom) / T.riskSpan));
    return Math.max(0, Math.min(1, a * T.netW + b * T.riskW));
  };

  /* 本月是否触发突发事件；触发则返回一张突发模板（不进日常池）。
   * 用户 m14452 + m02079：突发双轨＝围猎（底线考题：送礼/请托/干股/回扣）
   * ＋危机处置 crisis 线（应变考题：灾害/热点/责任事故），都不是日常公务。
   * 抽取口径：本局用过的次数分档（未用过的一档里随机），避免同一张卡反复出现。 */
  G.dueIncident = function (s) {
    if (!s.date || !ST.svc.inst) return null;
    if (G.incidentMonths(s).indexOf(s.date.m) < 0) return null;
    var pool = ST.svc.inst.incidentPool(s);
    if (!pool.length) return null;
    s.trapUsed = s.trapUsed || {};
    var usedOf = function (t) { return s.trapUsed[t.id] || 0; };
    var minUsed = Infinity;
    pool.forEach(function (t) { var u = usedOf(t); if (u < minUsed) minUsed = u; });
    var cand = pool.filter(function (t) { return usedOf(t) === minUsed; });
    var r = incRng(s, s.date.y, 'pick:' + s.date.m);
    /* 围猎 vs 危机的加权（2026-11-08）：人脉广、廉洁低的人，
     * 撞上的更容易是「饭局」而不是「塌方」。权重不改次数，只改种类。 */
    var expo = G.trapExposure(s);
    var wsum = 0, ws = cand.map(function (t) {
      var w = (t.line === 'trap') ? (0.5 + 1.5 * expo) : 1.0;
      wsum += w;
      return w;
    });
    var pick = cand[0], x = r.next() * (wsum || 1), acc2 = 0;
    for (var ci = 0; ci < cand.length; ci++) {
      acc2 += ws[ci];
      if (x <= acc2) { pick = cand[ci]; break; }
    }
    if (!pick) pick = cand[0];
    if (pick) s.trapUsed[pick.id] = usedOf(pick) + 1;
    return pick;
  };

  /* ======================== 事务池（3.5.5 / 3.5.12）=======================
   * 这里要分清两个概念：
   *   · 模板（template）＝ 事件规范，不含具体数值，同一个模板可以反复实例化；
   *   · 事务（事件实例）＝ 本局用模板 + 槽位填出来的具体一件事，有 uid、有搁置恶化值。
   * 3.5.12 定的出池只有两条：①被玩家办理并结算 ②调部门时净化不属于新部门的；
   * 不设按龄淘汰。池体量按「一年名义供给」滚动维持（G.TARGET = 8×12 = 96，
   * 用户 2026-11-14 事件更新机制），低于 θ=12 必补、每月滚动补足到 TARGET。
   * 池里只存 {uid, tplId, born, decay}，实例仍然现算，存档依旧很小。
   * ===================================================================== */
  G.MAX_PER_TPL = 2;      // 同模板在池内最多 2 个实例（用户 m03324）
  /* 3.5.12 原文只说「搁置累积恶化值，超阈值即生成衍生 …**可能**强制占用一次
   * 处理名额」，没给具体月数。旧值 4 个月＝池里任何一件「见过但没轮到办」的
   * 事务过 4 个月就恶化，而 29 条池每月只出 3 条，于是几乎每月都冒必办
   * （用户 m13510「必做的事件出现频率很高」）。改成 10 个月：只有真正被反复
   * 跳过、跨了年的陈账才升级。 */
  G.DERIVE_AT = 10;
  /* 恶化阈值按易恶化档分层（用户 2026-11-11）：同一张「10 个月」管不了三类事——
   * 安全隐患/舆情类（decay=2）拖半年就该爆，摸底/调研类（decay=0）放一年也没事。
   * 取值来自 effect.tag.deriveAt = [14, 10, 6]（0 档最钝、2 档最敏感）。 */
  G.deriveAtOf = function (t) {
    var TG = ST.cfg.effect && ST.cfg.effect.tag;
    if (!TG || !TG.deriveAt) return G.DERIVE_AT;
    var lvl = (t && typeof t.decay === 'number') ? t.decay : (t && t.decay ? 1 : 1);
    return (TG.deriveAt[lvl] != null) ? TG.deriveAt[lvl] : G.DERIVE_AT;
  };
  /* 3.5.12 原文：「衍生事件**可能**强制占用**一次**处理名额」——上限是 1 件，不是 3 件。
   * 用户 m13510：「必做的事件出现频率很高」。旧值 Math.min(3, …) 让一个月最多冒 3 件
   * 必办，把当月 3 个名额全吃光、其余卡全置灰（截图实证：两件必办 + 四张灰卡）。 */
  G.DERIVE_PER_MONTH = 1;
  G.PRUNE_AFTER = 24;     /* 池内死卡（旧职级/旧角色位）挂多久后清理 */
  /* 「可能」二字要落实：过了阈值也不是必然当月就爆，按职级给一个月度概率。
   * 职级越高，上面盯得越紧、舆情阈值越低（低职级基本只在极少数陈账上出事）。 */
  G.DERIVE_ODDS = [0.06, 0.08, 0.10, 0.11, 0.12, 0.14, 0.16, 0.16, 0.18, 0.20, 0.22, 0.24];
  G.deriveOdds = function (lv) {
    var a = G.DERIVE_ODDS;
    return a[Math.max(0, Math.min(a.length - 1, lv || 0))];
  };
  /* 用户 m13510：「还都是同样的事情在重复」。同一件事只演化一次——
   * 派生办完后原事件 decay 归 0，若不设限，过 4 个月它又「久拖未办，已经恶化」，
   * 同一件事一局里能恶化好几轮。 */
  G.DERIVE_MAX_PER_ITEM = 1;
  /* 原事件在其衍生事件在办期间不上台面：否则同一件事同屏出现两次
   * （灰卡＝原事件，必办卡＝它的后账），观感就是「同样的事情在重复」。 */
  G.ESC_SUPPRESS = 2;
  /* ---- 恶化升级路径（2026-11-17 用户口径：恶化要「变」，不是同一件事换个说法）----
   * 按原事件来源分四类，拖过半（half，苗头）与到阈值（full，临爆）两档：
   *   people 民生→舆情化：当事人发帖、媒体来电，要处理的不只是事情还有舆论；
   *   own    上级→问责整改：催办升级为督办通知，要补数据还要回函说明原因；
   *   cross  跨部门→协调破裂：联络人推诿升级为发函撇责、协调会开不成；
   *   bureau 本部门→内部松动：私下议论升级为经办人退回、台账标「疑难件」。 */
  G.ESC_PATHS = {
    people: {
      label: '舆情化',
      half: '这事拖了{dm}个月，当事人已经在本地论坛发帖，跟帖里有人开始问「部门到底管不管」。',
      full: '这事压了{dm}个月，当事人把经过整理成帖发上社交平台，本地群和论坛都在转，跟帖过百，还有媒体打电话到办公室核实——再拖，要处理的不只是事情，还有舆论。'
    },
    bureau: {
      label: '问责整改',
      half: '上级机关为这事来了{dm}次电话催办，材料还压在手里没报，对方语气已经不像从前。',
      full: '上级机关就这事下发了督办通知，责令限期整改：不光要把拖了{dm}个月的数据补报上去，还得回函说明为什么拖了这么久。'
    },
    cross: {
      label: '协调破裂',
      half: '拖了{dm}个月，协办单位的联络人开始推诿，公函往来明显变慢，电话也不太接了。',
      full: '这事拖了{dm}个月，协办单位正式发函划清责任边界，联合协调会约了两次都没开成——再僵下去，只能提请上级裁断。'
    },
    own: {
      label: '内部松动',
      half: '这事拖了{dm}个月，科室里已经有人私下议论「是不是不办了」，经办人这个月催了不止一回。',
      full: '这事拖了{dm}个月，经办人明确表态再不动就按程序退回，台账上已经把它标成「疑难件」，科室里没人愿意接手。'
    }
  };
  G.escPathOf = function (src) { return G.ESC_PATHS[src] || G.ESC_PATHS.bureau; };
  /* ---- 选择驱动后续 ----
   * 老方案族保留标题准入；分支只读所选 decide/advance，不读选项文案。
   * 具名业务以稳定模板 id 声明，复用 follow 模板，最多接两环。 */
  G.FOLLOW_RE = /的两个方案|要上会，先过你这一关|上会材料会前一天还没齐|领导关注/;
  G.isFollowTpl = function (t) {
    if (!t || t.variants) return false;
    var ln = t.line || 'gov';
    if (ln === 'derive' || ln === 'follow' || ln === 'link' || ln === 'trap') return false;
    return G.FOLLOW_RE.test(String(t.title || ''));
  };
  /* follow 队列条目 → 后续模板 id（kind 决定走哪张）。
   * 五族：pick/exec（领导关注·方案类）、inc（突发善后）、disc（纪委函询）、
   * ovr（越权纠正）、key（督查回头看）；ring2 按 ring1 的办理档位分流。 */
  G.followTplOf = function (fw) {
    if (!fw) return null;
    if (fw.businessFlow) return 'flw.K1.a';
    if (fw.v === 2) {
      var route = G.FOLLOW_ROUTES[fw.route];
      return route ? route.tplId : null;
    }
    switch (fw.kind) {
      case 'pick':    return 'flw.A1.a';   /* 领导圈定方案，安排落实 */
      case 'exec':    return 'flw.B1.a';   /* 自己拍板，执行遇阻力 */
      case 'esc':     return 'flw.B2.a';   /* 阻力升级，上面过问 */
      case 'good':    return 'flw.Z1.a';   /* 落实得顺，做法被注意到 */
      case 'inc':     return 'flw.I1.a';   /* 突发善后与责任认定 */
      case 'incBad':  return 'flw.I2.a';   /* 处置疏漏，追责谈话 */
      case 'incGood': return 'flw.I3.a';   /* 复盘获肯定，转机制 */
      case 'disc':    return 'flw.D1.a';   /* 纪委函询 */
      case 'discOk':  return 'flw.D2.a';   /* 采信了结，澄清正名 */
      case 'discBad': return 'flw.D3.a';   /* 函询转立案审查 */
      case 'ovr':     return G.ovrTplOf(fw); /* 越权纠正（双变体轮换） */
      case 'ovrBad':  return 'flw.O2.a';   /* 纠正不彻底，挂牌督办 */
      case 'key':     return 'flw.K1.a';   /* 督查回头看 */
      case 'keyGood': return 'flw.K2.a';   /* 督查通报表扬 */
      case 'keyBad':  return 'flw.K3.a';   /* 督查通报批评，写检查 */
    }
    return null;
  };
  /* ovr ring1 双变体：按原事件 uid 指纹轮换（确定性，不新增 rng 流） */
  G.ovrTplOf = function (fw) {
    var str = String((fw && (fw.originUid || fw.origin)) || '');
    var h = 0;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return (h % 2) ? 'flw.O1.b' : 'flw.O1.a';
  };
  G.FOLLOW_PER_MONTH = 1;   /* 每月至多接续 1 条后续（与派生/链节点同月互斥） */
  G.FOLLOW_QUEUE_MAX = 4;   /* 当前调度窗口；其余保留在待接续清单，不丢原决定。 */

  /* 业务准入表：不以标题/文案猜测“分期”“强推”。派生卡也能在办理后接续，
   * 但仅限表内业务；这不会改变搁置派生的降档与结算规则。 */
  G.FOLLOW_PROFILES = {};
  function followProfile(name, ids) {
    ids.split(' ').forEach(function (id) { G.FOLLOW_PROFILES[id] = name; });
  }
  followProfile('payment', 'fin.C4.a fin.C4.c fin.D2.c agri.C5.a agri.C5.c housing.D4.a audit.C4.c agri.M6.c drv2.E4.a drv2.E6.a');
  followProfile('funding', 'fin.C5.a fin.E3.a fin.M3.b fin.E3.c gov.E5.a gov.E2.a gov.E5.d');
  followProfile('works', 'gov.E5.b gov.M3.a gov.M5.b natres.M3.a natres.P2.a dev.C5.a dev.D2.d dev.E2.b dev.M3.a dev.M3.b dev.M3.c dev.P2.b health.M3.a mee.P2.a power.D1.a power.E2.a');
  followProfile('settlement', 'drv2.D5.b mee.P3.a');
  followProfile('consultation', 'united.M3.b');
  followProfile('allocation', 'natres.P3.a drv2.C7.a');
  followProfile('data', 'tax.C1.a dev.P6.a drv2.E7.b');
  G.FOLLOW_VIOLATIONS = {
    'gov.E5.b': 'constructionViolation', 'gov.M5.b': 'constructionViolation',
    'dev.C5.a': 'constructionViolation', 'dev.D2.d': 'constructionViolation',
    'dev.E2.b': 'constructionViolation', 'mee.P2.a': 'constructionViolation',
    'drv2.D5.b': 'settlementViolation', 'mee.P3.a': 'settlementViolation',
    'united.M3.b': 'settlementViolation'
  };

  /* route 的叙事只声称该决定必然带来的核对/协调，不凭空宣判违约、事故或表扬。
   * opts 可在实例副本上替换，数值仍由已有模板的 tier/mods/attr 合成。 */
  G.FOLLOW_ROUTES = {
    authorityReturn: { tplId: 'flw.A2.a', delay: 1, title: '主管退回拟案，材料与资源安排需要修订',
      body: '主管已退回原拟办意见，尚未形成实施授权。按正式回复补充事实与原始依据，修订办理范围和资源安排，再报主管审定。' },
    payment: { tplId: 'flw.K1.a', delay: 1, title: '支付办理后，到账和未付明细要核对',
      body: '付款办理进入核对阶段。需要将合同、核定依据和银行流水逐笔对照，已付、未付及待核部分分别列明，确认是否按原决定办理。' },
    tranche: { tplId: 'flw.K1.a', delay: 2, title: '分批兑付的节点到了，要核对承诺',
      body: '分批办理后的核对节点到了。按当时的决定和适用协议核实本期到账、尚欠款项及后续条件；未获核验的款项继续单列。这次核对尚未认定违约，不能把未到期款项写成逾期。' },
    funding: { tplId: 'flw.K1.a', delay: 2, title: '资金安排进入落实阶段，来源和支出要对账',
      body: '原定资金安排进入落实核对阶段。核实预算、资金来源与实际支出是否一致，未落实的指标和任务分别说明，不以拟筹资金当作已到账。' },
    acceptance: { tplId: 'flw.K1.a', delay: 2, title: '落实结果到了复核节点，证据与条件要核清',
      body: '对照前次办理意见，核实落实记录与实际结果是否一致。分段范围和未通过部分分别列明，结论由有权环节依法作出；不能把材料提交写成已经完成。' },
    acceptanceStage: { tplId: 'flw.K1.a', delay: 2, title: '分段验收后，剩余整改与安全边界要再核对',
      body: '按原定分段范围核对实际交付和剩余整改，保持未通过部分的安全边界。下一段具备条件后再依法验收，不把首段交付写成整体完成。' },
    petition: { tplId: 'flw.K1.a', delay: 2, title: '协调期限到了，要回访群众核实兑现',
      body: '按前次协调记录逐项核对修复与办理进展，回访当事人的实际体验。已解决、仍有争议和未完成部分分别说明，责任依事实核清，不能以撤回诉求代替问题解决。' },
    petitionStage: { tplId: 'flw.K1.a', delay: 2, title: '分步协调到了回访期，剩余诉求还要跟进',
      body: '核实本阶段承诺与实际修复，剩余诉求单列责任和期限，并向当事人说明合法办理边界。未经核实的部分不提前报办结。' },
    phased: { tplId: 'flw.A2.a', delay: 2, title: '分期安排到了阶段节点，要核对资源和剩余任务',
      body: '先保必要任务、其余分期办理的安排到了阶段节点。已办部分、剩余任务和合法资金条件需要重新对账，下一阶段须按实际资源安排，不能用新承诺掩盖资金缺口。' },
    works: { tplId: 'flw.K1.a', delay: 2, title: '项目进入条件复核，前置和实施范围要对齐',
      body: '项目办理进入条件复核。用地、环评、预算及其他适用前置条件，要与获准实施的范围逐项对应。完成前期准备并不等于获准施工；尚未满足条件的部分继续留在报审清单中。' },
    preparation: { tplId: 'flw.A2.a', delay: 2, title: '分步准备到了节点，哪些条件已经成熟',
      body: '分步准备和分期推进的安排到了核对节点。逐项确认已具备条件的工作与仍待审查的部分，按原决定保持边界，下一步实施需要相应授权。' },
    settlement: { tplId: 'flw.K1.a', delay: 2, title: '安置和补偿安排进入核对，群众要看兑现情况',
      body: '安置、补偿和相关实施安排进入核对阶段。按原决定核对对象、适用标准及履行情况，群众意见和未解决事项分别登记，不能以工作进度代替应履行的保障。' },
    settlementStage: { tplId: 'flw.K1.a', delay: 2, title: '分步安置或分期补偿到了节点，承诺有没有兑现',
      body: '分步安排到了履行核对节点。依据当时协商或依法确定的安排，逐项核实本阶段应办事项、实际兑付和剩余条件，接受当事人核对。未到期部分继续明列，本次核对尚未判定失约。' },
    consultation: { tplId: 'flw.B3.a', delay: 1, title: '保护和迁葬方案继续协商，家族意见要核实',
      body: '原事项进入后续协商。将原址保护、合法迁葬的论证和家族意见逐项核实，受影响点位按原决定保持边界；尚未形成合法处置依据的，不能擅自迁动。' },
    allocation: { tplId: 'flw.K1.a', delay: 2, title: '名单和保障安排要复核，分配依据有没有落实',
      body: '原名单和保障安排进入复核。逐项核对适用政策、资格、分配依据与实际办理结果，争议对象单列并告知核查渠道，不能让基层自行改变资格标准。' },
    data: { tplId: 'flw.K1.a', delay: 1, title: '数据核查有了下一轮，原始凭证要对得上',
      body: '数据核查进入下一轮。将已核数据、待核差异和原始凭证逐项对照，更正与责任认定分别办理，不能把暂未核实的内容写成已确认。' },
    dataRepair: { tplId: 'flw.I6.a', delay: 1, title: '数据处理留下疑点，要保全原件重新核查',
      body: '上一次决定未如实处理数据疑点，现在需要保全原始凭证，重新核对报送版本与真实记录，查清改动和遗漏。核查结论由有权机关作出。' },
    approval: { tplId: 'flw.A2.a', delay: 1, title: '程序处理记录需要复核，权限和条件还要核实',
      body: '对照前次实际选择，核对登记、退回、报审或等待核定的处理记录。所选程序以原记录为准，不能把退回写成获批，也不能将送审视为批准；待核问题和可依法办理的工作分别列明。' },
    coordination: { tplId: 'flw.A2.a', delay: 2, title: '分步办理到了协调节点，资源和接口要对齐',
      body: '分步办理到了协调节点。已完成部分和剩余任务的资源、职责接口需要对齐，争议事项如实报请协调，不把分步安排写成整体办结。' },
    pick: { tplId: 'flw.A1.a', delay: 1, title: '后续落实要求到了，授权和任务要核对',
      body: '围绕原事项，有了进一步的落实要求。先核对正式意见和职责授权，再把获准任务落实到具体节点；前次形成建议或准备材料，不代表所有方案已经获批。' },
    exec: { tplId: 'flw.B1.a', delay: 1, keepOpts: true, title: '前次方案办理留下分歧，依据和执行边界要核对',
      body: '各方对前次方案的依据和执行边界提出了分歧。正式审定意见、资源接口与实际办理情况需要重新核清，不能把未经审定的意见直接当成实施依据。' },
    inc: { tplId: 'flw.I1.a', delay: 1 },
    disc: { tplId: 'flw.D1.a', delay: 1 },
    ovr: { tplId: 'flw.O1.a', delay: 1, keepOpts: true, title: '前次越权执行需要纠正，依据和实际影响要核清',
      body: '前次决定已经绕过应有条件或权限执行。现在需要核清执行范围、原始记录及实际影响，停止越权部分，向有权机关提交纠正方案；事后补材料不能代替原本应履行的程序。' },
    constructionViolation: { tplId: 'flw.O1.a', delay: 1, keepOpts: true, title: '缺前置仍推进施工，纠正和工作衔接要处理',
      body: '前次选择在适用前置条件未满足时推进了施工，现在需要停止违规实施，核清手续、资金和现场影响，提出合法纠正与工作衔接安排。重新送审不等于原施工已经合法。' },
    settlementViolation: { tplId: 'flw.O1.a', delay: 1, keepOpts: true, title: '强推实施留下安置和程序问题，要依法纠正',
      body: '前次选择强推实施，未先解决当事人的保障或合法处置依据。现在需要核对补偿、安置或迁动影响，停止违规实施，保全记录并向有权机关提出纠正和救济安排，不能用工程进度压下诉求。' },
    key: { tplId: 'flw.K1.a', delay: 1 },
    repair: { tplId: 'flw.I6.a', delay: 1, title: '前次办理留下问题，纠正安排要接受复核',
      body: '前次选择留下了应当纠正的问题。需要如实核清影响、提出合法纠正和救济安排，向有权机关提交原始记录，不能把原决定的后果推给当事人。' },
    verify: { tplId: 'flw.I6.a', delay: 1, title: '落实材料提交了，实际结果等待复核',
      body: '上一次选择形成了落实或整改材料，现在进入复核。现场、原始记录和台账要逐项对应，尚未作出的审核结论不能提前写成通过。' },
    discReview: { tplId: 'flw.D6.a', delay: 1 },
    discBad: { tplId: 'flw.D3.a', delay: 1 },
    ovrBad: { tplId: 'flw.O2.a', delay: 1 },
    keyBad: { tplId: 'flw.K3.a', delay: 1 },
    incBad: { tplId: 'flw.I2.a', delay: 1, title: '善后办理遗漏了问题，需要说明和纠正',
      body: '善后办理中的问题没有如实处理，现需说明遗漏及其影响，提出纠正安排。处置记录、善后清单和报送内容需要核对，责任认定依调查结论办理。' }
  };
  function followMonth(s) {
    return ST.svc.pool.monthIndex(s);
  }
  G.followRouteFor = function (tpl, rec, prior) {
    var d = rec.decide, bad = d === 'improper';
    if (prior) {
      if ((prior.ring || 1) >= 2) return null;
      var kind = prior.route || prior.kind;
      /* 已经发生的不当往来不能因如实作答自动“澄清正名”。 */
      if (kind === 'disc') return bad ? 'discBad' : 'discReview';
      if (bad) {
        if (kind === 'ovr' || kind === 'constructionViolation' || kind === 'settlementViolation') return 'ovrBad';
        if (kind === 'key') return 'keyBad';
        if (kind === 'inc') return 'incBad';
        return rec.advance ? 'ovr' : 'repair';
      }
      if (d === 'procedural') return 'approval';
      if (d === 'tradeoff') return 'coordination';
      return 'verify';
    }
    var profile = G.FOLLOW_PROFILES[tpl.id];
    var flags = tpl.flags || {}, mods = rec.mods || {};
    if (bad && (mods.corrupt || 0) > 0) return 'disc';
    if (bad && (rec.advance || (mods.overreach || 0) > 0)) return G.FOLLOW_VIOLATIONS[tpl.id] || 'ovr';
    if (profile) {
      if (bad) return profile === 'data' ? 'dataRepair' : 'repair';
      if (d === 'procedural') return 'approval';
      if (profile === 'payment') return d === 'tradeoff' ? 'tranche' : 'payment';
      if (profile === 'funding') return d === 'tradeoff' ? 'phased' : 'funding';
      if (profile === 'works') return d === 'tradeoff' ? 'preparation' : 'works';
      if (profile === 'acceptance') return d === 'tradeoff' ? 'acceptanceStage' : 'acceptance';
      if (profile === 'petition') return d === 'tradeoff' ? 'petitionStage' : 'petition';
      if (profile === 'settlement') return d === 'tradeoff' ? 'settlementStage' : 'settlement';
      return profile;
    }
    var ln = tpl.line || 'gov';
    if (ln === 'crisis' || rec.incident) return 'inc';
    if (G.isFollowTpl(tpl)) {
      return bad ? 'exec' : d === 'procedural' ? 'approval' : d === 'tradeoff' ? 'coordination' : 'pick';
    }
    if (tpl.source === 'key' || tpl.key) return 'key';
    return null;
  };
  G.queueFollow = function (s, it, ins, opt, rec) {
    var prior = it.follow ? (it.fw || {}) : null;
    var tpl = tplById(it.tplId);
    if (!tpl || it.chain || it.link) return;
    if (G.queueBusinessFollow(s,it,ins,opt,rec,tpl)) return;
    if (!prior && !G.FOLLOW_PROFILES[tpl.id] &&
        ['trap', 'link', 'follow', 'derive'].indexOf(tpl.line) >= 0) return;
    tpl = ST.svc.inst.effectiveTpl(tpl, s);
    var route = G.followRouteFor(tpl, {
      decide: rec.decide, advance: rec.advance, mods: opt.mods, incident: !!it.incident
    }, prior);
    if (!route && !prior && opt.factResult && opt.factResult.status === 'pending')
      route = rec.decide === 'procedural' ? 'approval' : 'coordination';
    if (!route) return;
    var choice = { text: rec.text, decide: rec.decide, advance: rec.advance, tier: rec.tier,
      factResult:opt.factResult || null };
    var parent = { uid: it.uid, tplId: it.tplId, title: ins.title, choice: choice, values: ins.values || {} };
    if (tpl.authoredScenarios) parent.scene = {
      band:tpl.band, sceneScale:tpl.sceneScale, targetBands:(tpl.targetBands || []).slice(),
      achievement:tpl.achievement, priority:ins.priority, size:ins.size,
      body:ins.body, actions:['accomplish','tradeoff','procedural','improper'].map(function(key) {
        var o=ins.opts.filter(function(o){return o.decide === key;})[0];
        return o && o.text || '';
      })
    };
    var root = prior && prior.root ? prior.root : parent;
    /* 老队列没有选择记录，第二环只记录已知前情，绝不伪造当时选项。 */
    if (prior && !prior.root) root = {
      uid: prior.originUid, tplId: prior.originTplId, title: prior.origin || '', values: prior.values || {}
    };
    var item = {
      v: 2, ring: prior ? 2 : 1, kind: route, route: route,
      profile: prior ? prior.profile : G.FOLLOW_PROFILES[tpl.id] || '',
      root: root, parent: parent,
      origin: root.title, originUid: root.uid, originTplId: root.tplId,
      subject: prior && prior.subject || String(root.title || '该事项')
        .replace(/（久拖未办，已经恶化）$/, '').split(/[，,、;；]/)[0],
      cluster: prior && prior.cluster || ins.cluster,
      ownerLine: prior && prior.ownerLine || ins.ownerLine,
      values: Object.assign({}, root.values, parent.values),
      ownerScope: prior && prior.ownerScope || (ST.svc.project && ST.svc.project.scopeOf(s.post)),
      ownerPlace: prior && prior.ownerPlace || (ST.svc.project && ST.svc.project.placeOf(s.post)) || '',
      personal: !!(prior && prior.personal) || ['disc', 'ovr', 'constructionViolation',
        'settlementViolation', 'repair', 'dataRepair', 'incBad', 'keyBad'].indexOf(route) >= 0,
      queuedAt: followMonth(s), dueAt: followMonth(s) + G.FOLLOW_ROUTES[route].delay
    };
    s.followQueue = s.followQueue || [];
    s.followBacklog = s.followBacklog || [];
    (s.followQueue.length < G.FOLLOW_QUEUE_MAX ? s.followQueue : s.followBacklog).push(item);
    rec.followRoot = root.uid;
    rec.followRoute = route;
  };
  G.onTransfer = function (s) {
    var me = s.monthEvents, now = followMonth(s);
    // 同月换岗时旧待办作废，不把作废露面当成上个月的露面；保留真正办过的记录。
    if (me && me.y === s.date.y && me.m === s.date.m && s.evShow) {
      var done = new Set((me.done || []).map(function (r) { return r.uid; }));
      (me.items || []).forEach(function (it) {
        if (!it.incident && !it.derived && !it.link && !it.follow && !it.chain &&
            !done.has(it.uid) && s.evShow[it.tplId] === now) delete s.evShow[it.tplId];
      });
    }
    var scope = ST.svc.project && ST.svc.project.scopeOf(s.post);
    function retain(queue) {
      return (queue || []).filter(function (fw) {
        if (!fw.ownerScope || fw.ownerScope === scope || fw.personal) return true;
        var cv = (s.cvLog || []).filter(function (r) { return r.uid === fw.originUid; })[0];
        if (cv) cv.outcome = '已随原单位移交，原决定与责任记录保留';
        (s.followHandover = s.followHandover || []).push({
          uid: fw.originUid, title: fw.origin, ownerScope: fw.ownerScope,
          y: s.date.y, m: s.date.m
        });
        return false;
      });
    }
    s.followQueue = retain(s.followQueue);
    s.followBacklog = retain(s.followBacklog);
    (s.businessFlows || []).forEach(function (flow) {
      if (!flow.closed && flow.ownerScope !== scope) flow.handedOver = true;
    });
  };
  /* 选择到期条目；队首未到期不会堵住后面的到期项。消费账随存档保留。 */
  G.takeFollow = function (s) {
    var now = followMonth(s);
    if (s.followLastMonth === now) return null;
    var queue = s.followQueue || [];
    var backlog = s.followBacklog || [];
    while (queue.length < G.FOLLOW_QUEUE_MAX && backlog.length) queue.push(backlog.shift());
    s.followQueue = queue;
    for (var i = 0; i < queue.length; i++) {
      var fw = queue[i];
      if (typeof fw.dueAt === 'number' && fw.dueAt > now) continue;
      if (ST.svc.decision && !ST.svc.decision.isReady(s, fw)) continue;
      var tid = G.followTplOf(fw);
      if (!tid || !tplById(tid)) continue;
      var adapted = G.followTemplate(tplById(tid), fw, s);
      if (!ST.svc.inst.authorized(s, adapted, fw.personal ? 'personal' : 'follow')) continue;
      queue.splice(i, 1);
      if (backlog.length) queue.push(backlog.shift());
      s.followLastMonth = now;
      return { tplId: tid, fw: fw };
    }
    return null;
  };

  /* 业务卡仍用已有 follow 模板结算，具体问题和选项在运行时副本上适配。 */
  G.followTemplate = function (tpl, fw, s) {
    if (fw.businessFlow) return G.businessFollowTemplate(tpl,fw,s);
    var route = fw.v === 2 && G.FOLLOW_ROUTES[fw.route];
    var copy = Object.assign({}, ST.svc.inst.effectiveTpl(tpl,s));
    copy.variants = null;
    if (route && route.title) {
      copy.title = '{subject}：' + route.title;
      copy.body = route.body;
      var opts;
      if (['payment', 'tranche', 'settlement', 'settlementStage'].indexOf(fw.route) >= 0) {
        opts = [
          '逐项核对履行并纠正漏办：核实本期到账与应办事项，依法处理差额，剩余安排如实公开',
          '分开办理已明事项和争议部分：本期无争议部分依法办理，未核部分另列期限，变更须依法协商',
          '提交履行差异和争议报审：保留流水与当事人意见，待有权机关确认后处理，不宣称已经兑现',
          '虚报已兑付掩盖未办事项：把未付和漏办写成全部完成，拒绝当事人核对'
        ];
      } else {
        opts = [
          '核清条件并落实合法办理安排：逐项核对原始依据，按授权完成可办工作，如实列明剩余问题',
          '分阶段办理已具备条件的部分：其余事项按资源与审批条件另列期限，不虚报整体完成',
          '提交待核问题和依据报审：保持合法工作衔接，权限外事项待有权机关正式意见',
          '隐去未具备条件和未完成事项：用纸面进度掩盖缺口，虚报已经办理'
        ];
      }
      if (!route.keepOpts) copy.opts = tpl.opts.map(function (o, idx) {
        return Object.assign({}, o, { text: opts[idx] });
      });
      if (fw.route === 'authorityReturn') {
        var revisionOpts = [
          '补齐原始依据并重拟完整方案：逐项回应退件意见，核实资金与权限边界，再报主管审定',
          '缩小本期拟办范围重新报审：先列已核清且可承受部分，其余补证后续报，接受范围缩减',
          '说明待核事实继续申请复核：保留退件意见与原件，未获主管采纳前不实施',
          '隐去退件意见擅自实施：把未获采纳的拟案当成批准方案办理'
        ];
        copy.opts = copy.opts.map(function (o, idx) {
          return Object.assign({}, o, { text: revisionOpts[idx], advance: o.decide === 'improper' });
        });
      }
    }
    var originalScene = fw.root && fw.root.scene;
    if (originalScene && fw.ownerScope === ST.svc.project.scopeOf(s.post) && tpl.ownerScope !== 'personal') {
      var originTpl = tplById(fw.originTplId);
      if (!fw.personal) {
        copy.achievement = originalScene.achievement || originTpl && originTpl.achievement;
        if (typeof originalScene.priority === 'number') copy.priority = originalScene.priority;
        if (typeof originalScene.size === 'number') copy.size = originalScene.size;
      }
      copy.band=originalScene.band;
      copy.sceneScale=originalScene.sceneScale;
      copy.targetBands=originalScene.targetBands.slice();
      copy.bandGate=[originalScene.band];
      copy.authoredScenarios=true;
      copy.body='这件事又有了后续：\n' + originalScene.body +
        '\n上次的办法有没有用？这次看看结果和还没解决的地方。';
      if (fw.route === 'tranche' || fw.route === 'settlementStage')
        copy.body += '\n未到期部分继续明列，本次核对尚未判定失约。';
      if (!fw.personal) copy.opts=copy.opts.map(function(o,n) {
        var text = [
          '接着看实际结果：' + originalScene.actions[0],
          '先看这次做成了哪些：' + originalScene.actions[1],
          '带上原件、进展和不同意见，请负责人拿主意',
          '改掉原来的记录，把没做完的也说成完成了'
        ][n];
        return Object.assign({},o,{text:text});
      });
      var review = ST.content.scenarioFill.review(fw,s);
      if (review && !fw.personal) {
        copy.body += '\n' + review.body;
        copy.opts = copy.opts.map(function(o) {
          return Object.assign({},o,{factResult:ST.content.scenarioFill.result(
            review.facts,o.decide,review.remaining)});
        });
      }
    }
    var role = ST.svc.inst.roleOf(s), staff = role === 'C' && ST.svc.inst.seatOf(s) === 'staff';
    if (ST.svc.decision) copy.body += ST.svc.decision.followContext(s, fw);
    if (role === 'C' || role === 'D') {
      copy.roles = [role]; copy.phase = 4; copy.affair = 'executive';
      if (role === 'C') copy.body = String(copy.body || '').replace(/你作为分管领导/g,
        staff ? '你作为经办人员' : '你作为内设负责人');
      copy.body += staff
        ? '\n职责：你负责核实、拟办和报送；方案与权限外处置报主管审定。'
        : '\n职责：你按分工和授权核实办理，权限外事项报审。';
      if (staff) copy.opts = (copy.opts || []).map(function (o) {
        var dk = ST.svc.inst.decisionKey(o.tier, o);
        return dk === 'improper' ? o : Object.assign({}, o, {
          text: '拟办报主管：' + o.text
        });
      });
    }
    if (fw.personal && fw.ownerScope && ST.svc.project &&
        fw.ownerScope !== ST.svc.project.scopeOf(s.post)) {
      copy.body += '\n你已调离' + (fw.ownerPlace || '原辖区') +
        '的原单位。本次处理本人知情情况和责任说明，原业务由接手单位按权限办理。';
      var explanation = [
        '提交完整原始记录与本人经办情况，主动配合调查，将纠正建议交有权机关和原单位处理',
        '先说明已核清的本人经办事实，待核部分列明来源与补证期限，原业务交接手单位办理',
        '提交本人责任说明和待核材料，请有权机关调查核定，不代替原单位作业务决定',
        '隐去本人参与的关键记录，把原决定责任推给接手人员'
      ];
      copy.opts = (copy.opts || []).map(function (o, idx) {
        return Object.assign({}, o, { text: explanation[idx] || o.text });
      });
    }
    return ST.svc.office ? ST.svc.office.consequence(s, copy, !!fw.personal &&
      fw.ownerScope !== ST.svc.project.scopeOf(s.post), fw.ownerLine) : copy;
  };
  /* 衍生事件（已爆）的升级态势段：比预警句更进一步——事情的性质已经变了，
   * 衔在「前情」之后、derive 模板正文之前，构成「前情→升级→后果处置」三段式。 */
  G.ESC_AFTER = {
    people: '原反馈持续未解决，公开意见与原办理记录出现明显差异。需要核实实际结果、回应已核事实，并按原职责处理未完成项。',
    bureau: '主管机关的督办通知已经到了：责令限期整改，补报落实依据，并附书面说明解释拖延原因；整改与履职情况将被核查。',
    cross: '协作单位已书面提出责任与交付争点，原事项的衔接仍未恢复。各方意见需按原职责核实，超出本级权限的按程序报送，不能直接指挥权限外机关。',
    own: '原事项在本机关内部反复搁置，办理记录和交接清单出现缺口，接手环节无法确认进度；需要核清事实与实际责任。'
  };
  G.SKIP_COOL = 2;        // 被放一放的事件冷却 2 个月，不立刻重现（用户 m04928）
  /* 具体事件（fp）跨月冷却：同一模板换槽位可以再演（模板≠具体事件，
   * 用户 m18422），但同一个具体事件（六槽位指纹全同）不许短期内重现——
   * 这正是「一模一样的重复感」的根。3 个月与模板冷却解耦，薄条线降模板
   * 冷却也破不了这条底线。 */
  G.FP_COOL = 3;
  G.THETA = 12;          // 可推送下限（3.5.5：P×2）
  /* 补足目标（用户 2026-11-14 事件更新机制）：一年名义供给 = 每月 8 张 × 12 月 = 96。
   * 开局选定职位后生成 1 年实例（E.newRun / entry.resyncLine 走 G.ensureYear(s,true)）；
   * 此后每月滚动补足——调动计算结果「不变」则继续生成；结果「变化」（职位/地区/级别
   * 变了）则由 offers.apply / 培训转岗 / 轮岗·平调兜底调 G.ensureYear(s,true) 清空
   * 事件池、按新职位/地区/级别重建。实际池量受 MAX_PER_TPL 与可推模板数封顶，
   * 薄条线由现生成/名额兜底保每月 8 件。 */
  G.TARGET = 96;
  /* 3.5.1 / P0187：突发事件以年为周期随机触发，每年最多 3 次，
   * 独立于日常事务，不占用每月 4 件的处理名额；也不计入 3.5.5 的生成量。
   * 用户 m03474：3 次是硬上限，不是常态——见 G.incidentMonths 的权重与月间隔。 */
  G.INCIDENT_MAX = 3;
  /* 年内两次突发的最小月间隔：1＝允许连着两个月（观感就是「怎么又来一件」） */
  G.INCIDENT_GAP = 2;

  var templateIndex = {}, indexedList = null, indexedLength = -1;
  function tplById(id) {
    var all = list();
    if (indexedList !== all || indexedLength !== all.length) {
      templateIndex = {};
      all.forEach(function (t) { templateIndex[t.id] = t; });
      indexedList = all; indexedLength = all.length;
    }
    return templateIndex[id] || null;
  }

  /* 通用部门事务线（dept / gov）＝会务、行文、归档、报销、督查这类
   * 「哪个部门都说得通」的事，不是本部门业务。
   * 用户 m10955③：县市场监管局财务股开局 6 张卡里 5 张是通用事务，
   * 专业事务（食品抽检、无证加工、执法报表）只有 3 张反复轮，
   * 观感就是「全是通用事务，跟我这个部门没关系」。故对通用事务封顶。 */
  function isGenTpl(s, tplId) {
    var t = tplById(tplId);
    if (!t) return true;
    var l = t.line || 'gov';
    return l === 'dept' || l === 'gov';
  }
  /* 每月 n 件里通用事务最多几件（本部门专业事务占多数） */
  function genCap(n) {
    return Math.max(1, Math.min(2, Math.floor(n * 0.4)));
  }

  /* ---- 派生事件的模板选择（3.5.12 / 用户 m10175③）--------------------------
   * 旧实现让派生事件直接复用原模板 tplId —— 那等于把同一件事再演一遍，玩家看到
   * 的「后续」永远只有那五六种花样。规格 :271 / :563 说衍生事件是搁置恶化后的
   * **独立后果**（舆情发酵、上级问责、群体性事件…），所以从 derive 线单独取一张。
   * 选择过程不写回 state.rng：由 (seed, uid) 纯派生，重绘不会漂移。 */
  G.pickDerive = function (s, uid, oTpl) {
    if (!ST.svc.inst) return null;
    var pool = list().filter(function (t) {
      return t.line === 'derive' && (t.ownerScope === 'case' && t.responsibility && t.responsibility.consequence ||
        t.ownerLine === (oTpl && oTpl.ownerLine) && t.ownerScope !== 'personal');
    });
    if (!pool.length) return null;
    var gate = ST.svc.inst.gateOf(s.lv || 0);
    /* 角色开放（2026-11-16）：native/derived 都可作派生源，matrix=no 仍排除 */
    var fit = pool.filter(function (t) {
      var version = ST.svc.office ? ST.svc.office.consequence(s, t, false, oTpl && oTpl.ownerLine) : t;
      if (!ST.svc.inst.authorized(s, version, 'derive')) return false;
      return gate.indexOf(version.phase) >= 0;
    });
    if (!fit.length) return null;
    /* 用户 2026-11-18 语料纠偏：纯拖延（搁置恶化）是履职问题，后果应是舆情、
     * 督办、问责、考核——不是纪检函询、巡视移交、立案，那是有违纪线索才走的
     * 程序。noDerive 标记的模板只在原事件确带 corrupt 标记时可选；
     * 落马关联（drv.C5.b）有专属注入通道，也不从拖延池出。 */
    var orgCorrupt = !!(oTpl && oTpl.flags && oTpl.flags.corrupt);
    if (!orgCorrupt) {
      var nd = fit.filter(function (t) { return !t.noDerive; });
      if (nd.length) fit = nd;
    }
    /* 用户 2026-11-17：恶化后果跟着原事件的来源类型走——
     * 民生拖久了变舆情上访、上级盯的事变问责整改、跨部门的变协调破裂、
     * 本部门的变内部松动。先按来源白名单收窄后果池；收窄后为空，
     * 再走下面的同簇收窄与全池回落，派生率不受影响。 */
    var SRC_POOLS = {
      people: ['office_affairs'],
      own: ['office_affairs'],
      cross: ['office_affairs'],
      bureau: ['office_affairs']
    };
    var srcKey = ST.svc.pool.sourceOf(s, oTpl);
    var sourcePool = fit.filter(function (t) { return t.source === srcKey; });
    if (sourcePool.length) fit = sourcePool;
    var wl = SRC_POOLS[srcKey];
    if (wl) {
      var bySrc = fit.filter(function (t) { return wl.indexOf(t.cluster) >= 0; });
      if (bySrc.length) fit = bySrc;
    }
    /* 用户 2026-11-16 细节④③：派生后果跟着原事件的领域走——
     * 征地补偿搁置衍生的该是征地类舆情/上访，不是任何簇通用的「数据打架」。
     * 同簇候选存在就先收窄到同簇；之后冷却/用过次数过滤都在同簇小池内做。 */
    if (oTpl && oTpl.cluster) {
      var same = fit.filter(function (t) { return t.cluster === oTpl.cluster; });
      if (same.length) fit = same;
    }
    var P = ST.svc.pool;
    /* 用户 m10175④：派生事件也是「本月端上台面的一件事」，同样受跨月冷却约束。
     * 原实现只看 lastSeen 排序、没有硬过滤——derive 线只有 19 张、合当前角色/
     * 阶段闸门的更少，一旦候选不足就回落到全量，同一条派生连着几个月出现。
     * 这里改成硬判：上月刚露过面的直接排除，排到没有就本月不派生。
     * 同簇收窄后候选可能被 wasLast 全挡（同簇上月刚派生过）——此时回落全池
     * 再试一次，保住派生率；仍无才本月不派生。 */
    if (P && P.wasLast) {
      var noLast = fit.filter(function (t) { return !P.wasLast(s, t.id); });
      if (!noLast.length && fit.length < pool.length) {
        noLast = pool.filter(function (t) {
          var version = ST.svc.office ? ST.svc.office.consequence(s, t, false, oTpl && oTpl.ownerLine) : t;
          if (!ST.svc.inst.authorized(s, version, 'derive')) return false;
          return gate.indexOf(version.phase) >= 0 && !P.wasLast(s, t.id);
        });
      }
      if (!noLast.length) return null;
      fit = noLast;
    }
    var now = (P && P.monthIndex) ? P.monthIndex(s) : 0;
    var cooldown = (P && P.COOL) || 2;
    var lastOf = function (t) {
      var v = (P && P.lastSeen) ? P.lastSeen(s, t.id) : null;
      return (v == null) ? -99999 : v;
    };
    var cool = fit.filter(function (t) { return (now - lastOf(t)) >= cooldown; });
    var cand = (cool.length ? cool : fit).slice();
    /* 用户 m13510「还都是同样的事情在重复」：derive 线 19 张、合当前角色/阶段
     * 的更少，一局下来同一张派生卡能撞上七八回。这里按「本局用过的次数」先
     * 分档：优先用一次都没用过的，全用过才进下一档；同档内再排最久没出现。 */
    var usedOf = function (t) { return ((s.drvUsed || {})[t.id] || 0); };
    var minUsed = null;
    cand.forEach(function (t) {
      var u = usedOf(t);
      if (minUsed === null || u < minUsed) minUsed = u;
    });
    if (minUsed !== null) cand = cand.filter(function (t) { return usedOf(t) === minUsed; });
    cand.sort(function (a, b) { return lastOf(a) - lastOf(b); });
    /* 只在「最久没出现的那一半」里随机，避免 20 张库里总是同样几张轮着上 */
    var half = cand.slice(0, Math.max(1, Math.ceil(cand.length / 2)));
    var r = ST.svc.rng.at(ST.svc.rng.hash('derive|' + (s.seed || 1) + '|' + (uid || '')), 'derive-flow');
    var pick = half[Math.floor(r.next() * half.length)] || null;
        if (pick) {
          if (!s.drvUsed) s.drvUsed = {};
          s.drvUsed[pick.id] = (s.drvUsed[pick.id] || 0) + 1;
        }
        return pick;
      };
  /* 池里这条事务「当前能不能推」：角色位、阶段闸门、条线都要匹配 */
  function pushableOne(s, it) {
    var t = tplById(it.tplId);
    if (!t) return false;
    if (it.person) return ST.svc.inst.authorized(s, t, 'personal');
    if (!ST.svc.inst.authorized(s, t, it.person ? 'personal' : 'daily')) return false;
    /* 注意：事务已在池里，就不再受「模板玩过次数」限制——
     * maxPlays 管的是「要不要再生成一条新事务」，不是「已在池里的能不能推」。 */
    var gate = ST.svc.inst.gateOf(s.lv || 0);
    /* 主题族：按「等级 × 系统口」取生效变体，闸门用该变体自己的 phase。
     * 顶层 phase 只是注册时的代表值，不能拿来粗筛（各变体相位不同）。 */
    if (t.variants) {
      var vv = ST.svc.inst.variantOf(t, s);
      if (!vv) return false;
      if (gate.indexOf((typeof vv.phase === 'number') ? vv.phase : t.phase) < 0) return false;
    } else {
      /* 角色开放（2026-11-16）：native/derived 都可推，matrix=no 仍排除 */
      if (!ST.svc.inst.roleAllows(s, t)) return false;
      if (gate.indexOf(t.phase) < 0) return false;
    }
    if ((t.line || 'gov') !== ST.svc.inst.lineOf(s)) {
      /* 跨条线的只在无本线可选时才推（与 pickable 的兜底口径一致） */
      if (ST.svc.inst.pickable(s, [t]).length === 0) return false;
    }
    return true;
  }

  /* 3.1.3 关键人物·落马关联（people.js 钩子）：关系人落马后向池里注入
   * 一张指名到人的专属事件（drv.C5.b）。注入即挂账，下月（或本月余位）
   * 按常规通道上台面；同一人物只注一次。 */
  G.fallenHook = function (s, p) {
    if (!p || !p.name) return;
    if ((s.fdUsed || {})['fd.' + p.name]) return;
    s.fdUsed = s.fdUsed || {};
    s.fdUsed['fd.' + p.name] = 1;
    s.seq = (s.seq || 0) + 1;
    var it = {
      uid: 'fd' + s.seq, tplId: 'drv.C5.b',
      born: { y: s.date.y, m: s.date.m },
      inMonth: false, seen: 0, esc: 0,
      person: p.name
    };
    s.pool = s.pool || [];
    s.pool.push(it);
  };

  G.pushable = function (s) {
    var p = s.pool || [];
    var n = 0;
    for (var i = 0; i < p.length; i++) if (!p[i].inMonth && !shownCase(s,p[i]) && pushableOne(s, p[i])) n++;
    return n;
  };

  /* 按需补足：低于 θ 就补到 TARGET，只在可推模板里抽（3.5.5 ④无变化续生成） */
  G.refill = function (s) {
    s.pool = s.pool || [];
    /* 历史池里若有突发事件模板的实例（旧存档），一次性清掉：
     * 它们只能走 G.dueIncident 通道，留在池里永远推不出来 */
    s.pool = s.pool.filter(function (it) {
      var t = tplById(it.tplId);
      return t && t.source !== 'incident';
    });
    /* 卫生清理（性能）：旧职级/旧角色位的事务永远推不出来（pushableOne 判死），
     * 按 3.5.12 它们既不会被端上台面、也不会因搁置而变好，只会让池子无限膨胀——
     * 实测不办事件的极端局面下池子涨到 475，`E.nextMonth` 慢到 1.5s。
     * 处置：挂超过 G.PRUNE_AFTER 个月且推不出来的，直接清掉（在办的、让位中的不碰）。 */
    /* 卫生清理（3.5.12 第三条「本局不适用即出池」，用户 m2564 F 项）：
     * 旧职级/旧角色位永远推不出来的事务（pushableOne 判死）直接清掉——
     * 规格不设「按龄淘汰」，但按 3.5.12③ 不适用的本来就该出池；升上去之后
     * refill 会按需补回来（G.PRUNE_AFTER 常量保留仅作兼容，不再参与判定）。
     * 实测不办事件的极端局面下池子涨到 475，`E.nextMonth` 慢到 1.5s。 */
    s.pool = s.pool.filter(function (it) {
      if (it.inMonth || (it.esc && it.esc > 0)) return true;
      return pushableOne(s, it);
    });
    /* 池硬顶（性能兜底）：正常局面 pruning 已把池压在 TARGET 附近；
     * 万一（不办事的极端局面）超出 2×TARGET，从最老的开始挤掉。
     * 注意：上面的卫生清理已经把所有「推不出来」的卡（非 inMonth/非 esc）清掉了，
     * 所以池里剩下的都是可推的——旧的 `!pushableOne` 判定在此恒为假，
     * 硬顶形同虚设（池实测涨到 89）。这里改为按 born 最老顺序挤，与可推性无关。
     * 用户 m18422「宁滥勿缺」：硬顶只在超出 2×TARGET 时才触发，正常补池不受影响。 */
    var POOL_MAX = Math.max(2 * G.TARGET, 60);
    if (s.pool.length > POOL_MAX) {
      var overflow = s.pool.length - POOL_MAX;
      var sorted = s.pool.map(function (it, i) { return i; }).sort(function (a, b) {
        var A = s.pool[a].born, B = s.pool[b].born;
        return ((A && A.y * 12 + A.m) || 0) - ((B && B.y * 12 + B.m) || 0);
      });
      var drop = {};
      for (var di = 0; di < overflow && di < sorted.length; di++) drop[s.pool[sorted[di]].uid] = 1;
      s.pool = s.pool.filter(function (it) { return !drop[it.uid]; });
    }
    var push = G.pushable(s);
    var need = Math.max(0, G.TARGET - s.pool.length);
    /* 池子虽满、但「能推的」不足 θ 时，仍要补——否则会出现有池无用
     * （池里剩的全是旧职级/旧角色位的事务，玩家抽不出东西） */
    if (push < G.THETA) need = Math.max(need, G.THETA - push);
    if (need <= 0) return 0;
    var inPool = {};
    s.pool.forEach(function (it) { inPool[it.tplId] = (inPool[it.tplId] || 0) + 1; });
    var cand = ST.svc.inst.pickable(s, list().filter(function (t) {
      return t.source !== 'incident';   /* 突发事件不入日常池（3.5.1 第 2 类） */
    }));
    /* 池里已经有同一模板的少抽些，避免池子被同一件事占满 */
    var fresh = cand.filter(function (t) { return !inPool[t.id]; });
    var src = fresh.length >= need ? fresh : cand;
    /* 用户 2026-11-10：补池改**纯随机**——删 40% 非 bureau 预留与 70% 本线配额
     * （策略填充）。来源平衡由抽取端的单来源 ≤ 1/3 配额保证；模板来源分布
     * 靠内容层扩容自然均衡，不靠补池倾斜。 */
    var picks = ST.svc.pool.draw(s, need, src);
    var added = 0;
    var seenFp = {};
    var byTpl = {};
    var byScene = {};
    s.pool.forEach(function (it) {
      if (it.fp) seenFp[it.fp] = 1;
      byTpl[it.tplId] = (byTpl[it.tplId] || 0) + 1;
      var t2 = tplById(it.tplId);
      var sk = (ST.svc.pool.sceneKey && ST.svc.pool.sceneKey(t2)) || null;
      if (sk) byScene[sk] = (byScene[sk] || 0) + 1;
    });
    picks.forEach(function (t) {
      if ((byTpl[t.id] || 0) >= G.MAX_PER_TPL) return;   // 同模板池内最多 N 个
      /* 同场景池内最多 MAX_PER_TPL 份（2026-11-17）：框架模板的跨线/跨 phase
       * 副本不再把池子堆满同一场景，抽取面自然分散到别的场景上。 */
      var sk = ST.svc.pool.sceneKey ? ST.svc.pool.sceneKey(t) : null;
      if (sk && (byScene[sk] || 0) >= G.MAX_PER_TPL) return;
      s.seq = (s.seq || 0) + 1;
      var uid = 't' + s.seq;
      /* 实例指纹：同一个模板，槽位不同才算不同的事务（用户 m03320）
       * 指纹相同的实例视为同一件事，不进池 —— 这是「重复感」的根治法 */
      var fp = '';
      var raw = '';
      try {
        /* 指纹只需要六个槽位值：用轻量 slotVals（同一流、同一步骤），
         * 不做 render/bandFix/optDelta —— 补池是每月热路径，全量 build 一次
         * 要动 6 段文本 × 十余对替换，实测占冒烟总耗时一半以上 */
        var vals = newSlotVals(t, s, uid);
        /* 用户 m08530②：同一件事出了两次。根因是当事人姓名进了指纹——
         * 「小诊所来续许可证」换个人名就成了另一件事，两张卡并排出现。
         * 姓名只是经办人替换位，不改变事情本身，故不计入指纹。 */
        raw = fpParts(t, vals, ST.svc.inst.roleOf(s));
        fp = ST.svc.rng.hash(raw);
      } catch (e) { raw = ''; fp = t.id + '#' + uid; }
      if (seenFp[fp]) return;
      seenFp[fp] = 1;
      markNoSlot(s, fp, t);
      /* 用户 m18422：具体事件（fp）冷却——同一个具体事件不许短期内重现。
       * 补池时也拦一道：刚露过面的指纹不再回填，池子里就不会堆着
       * 一堆「这个月推不出来、下个月又能推」的同款旧事。
       * 但「这局已演过一次的无槽位模板」仍要回填（薄条线全靠它们撑 6 件），
       * 只在抽取时排到最后——否则池子抽干，每月 6 件立刻破功。 */
      if (fpTier(s, fp) === 1) return;
      byTpl[t.id] = (byTpl[t.id] || 0) + 1;
      if (sk) byScene[sk] = (byScene[sk] || 0) + 1;
      var entry={uid:uid,tplId:t.id,fp:fp,born:{y:s.date.y,m:s.date.m},decay:0};
      if(t.factFill && vals)entry.caseFacts=vals.caseFacts;
      s.pool.push(entry);
      added++;
    });
    return added;
  };

  /* 调部门净化（3.5.12 第二条）：不属于新部门主办/协办的，整体清除、不回填 */
  G.purge = function (s) {
    if (!s.pool) return 0;
    var before = s.pool.length;
    /* 3.5.12 调部门净化：判据是本部门条线，不是「还能不能推」——
     * 旧部门的事哪怕格式上还能推，也不该在新部门继续演。 */
    s.pool = s.pool.filter(function (it) {
      var t = tplById(it.tplId);
      return ST.svc.inst.authorized(s, t, it.person ? 'personal' : 'daily');
    });
    return before - s.pool.length;
  };

  /* ---- 事件更新机制（用户 2026-11-14）：年度供给与调动重建 ----
   * force=true（调动结果=变化：职位/地区/级别变了）→ 清空当前事件池，
   * 按新职位/地区/级别重新生成 1 年实例；
   * force=false（每月滚动 / 调动结果=不变）→ 只把池补足到一年名义量。
   * 本月已摊开的月清单（s.monthEvents）不动——在办凭据不换，下月自然重灌。
   * 返回当前池量。 */
  G.ensureYear = function (s, force) {
    if (force) G.onTransfer(s);
    if (force) s.pool = [];
    var added = G.refill(s);
    if (force) {
      /* 单遍 refill 每模板只回填一个实例（P.draw 抽的是去重模板集），
       * 再补几遍把一年量一次到位——受 MAX_PER_TPL=2 与可推模板数封顶，
       * 内容薄的条线到顶（added=0）即停，guard 防意外死循环。 */
      var guard = 0;
      while (s.pool.length < G.TARGET && (added = G.refill(s)) > 0 && ++guard < 4) { }
    }
    return s.pool.length;
  };

  /* 本线 lv0 可推模板数 —— 决定冷却用几个月。
   * 薄条线（agri/commerce/cyber/health/justice/mca/medins/mem/miit/org/
   * polaff/transport 一度只有 3 张）若坚持 COOL=2，冷却会把候选抽空，
   * 当月事件数掉到 5 件（repro 种子 2026 的 m16/m18/m20）。
   * 口径：本线可推 ≥14 张用 COOL=2；不足则降到 1，只保「不连出两月」。 */
  function coolOf(s) {
    var PLy = ST.svc.pool;
    var base = (PLy && PLy.COOL) || 2;
    var n = 0;
    try {
      var all = (ST.content && ST.content.all) ? ST.content.all() : [];
      n = ST.svc.inst.pickable(s, all).length;
    } catch (e) { return base; }
    return n >= 14 ? base : 1;
  }

  /* 从池里抽 n 条：搁置越久越容易被推上来（恶化值加权）
   * 用户 m10175④：冷却期内（P.COOL 个月）的模板不许再上台面——池子里那两件
   * 「食品腐坏」没办完，旧实现每月都把它们推回来，观感就是同一件事连出数月。
   * 先按严格口径抽；不够才放宽，且放宽后仍避开最近露面的。 */
  function pickFromPool(s, n) {
    var r = ST.svc.rng.stream(s, 'draw');
    var PL = ST.svc.pool;
    var COOLN = coolOf(s);
    function cands(strict) {
      return (s.pool || []).filter(function (it) {
        if (it.inMonth || it.cool > 0) return false;
        // 已露面的同一条件仍留池计搁置、走恶化接续；日常优先投放未见情境。
        if(shownCase(s,it))return false;
        if (it.esc > 0) return false;   /* 原始事件在办期间让位给它的衍生事件 */
        if (!pushableOne(s, it)) return false;
        if (strict && PL && PL.inCool && PL.inCool(s, it.tplId, COOLN)) return false;
        /* 硬底线：同一模板不许连出两个月 —— 严格/放宽两遍都判，
         * 否则薄条线把冷却降到 1 之后，上月刚露面的又会被推回来（实测 12 次）。 */
        if (PL && PL.wasLast && PL.wasLast(s, it.tplId)) return false;
        /* 场景冷却（2026-11-17）：同一场景的跨线/跨 phase 框架副本（标题相同、
         * tplId 不同）露面后 SCENE_COOL 个月内不再上台面——严格/放宽两遍都判。
         * 同场景副本多（框架模板 35 线各一份），冷却不会抽空候选。
         * 决策/上会类框架（领导关注/两个方案等）单独拉长到 6 个月——
         * 玩家每个月都在办这类事，2 个月的冷却压不住「又来了」的观感。 */
        if (PL && PL.sceneInCool && PL.sceneInCool(s, tplById(it.tplId),
            (G.isFollowTpl && G.isFollowTpl(tplById(it.tplId))) ? 'follow' : COOLN)) return false;
        /* 用户 m18422：具体事件（fp）冷却——同一模板换槽位可以再演，
         * 但同一个具体事件（六槽位指纹全同）不许短期内重现。
         * 严格/放宽两遍都判；仅在「上月刚出过」这条底线之外再加一层。
         * 变体模板（2026-11-16）fp 冷却降为 2 个月：它们的职责是随职级
         * 反复变形登场，冷却过严会造成月清单连续多日无变体（探针实测）。
         * wasLast 隔月硬底线照判，同一件事仍不会连出两个月。 */
        if (PL && PL.fpInCool && it.fp) {
          var fpt = tplById(it.tplId);
          var fpc = (fpt && fpt.variants && Object.keys(fpt.variants).length) ? 2 : G.FP_COOL;
          if (PL.fpInCool(s, it.fp, fpc)) return false;
        }
        return true;
      });
    }
    /* 用户 2026-11-12：来源配额按 本部门:跨部门:上级:民生 = 4:1:1:2（合计 8）——
     * 在抽取时保证，不做事后替换；配额状态跨 strict/放宽两段、跨整月八张卡共享
     * （s._monthSrcUsed，由 P.initMonthSrc 在每月投放时归零）。池里只剩一种来源时放行。 */
    /* 易恶化档参与出池权重（用户 2026-11-11）：同样拖了一个月，
     * 隐患类（decay=2）权重涨得比摸底类（decay=0）快——越易恶化越容易被推上台面。 */
    var dlCache = {};
    function dlOf(tplId) {
      if (dlCache[tplId] == null) {
        var tt = tplById(tplId);
        dlCache[tplId] = (tt && typeof tt.decay === 'number') ? tt.decay : (tt && tt.decay ? 1 : 1);
      }
      return dlCache[tplId];
    }
    function weigh(cand, want) {
      var out = [];
      cand = cand.slice();
      while (out.length < want && cand.length) {
        /* 用户 2026-11-12：先滤出「来源还有额度」的候选再抽；只有全部来源都满额
         * （池子偏科且冷却把别源抽空）才退回全量兜底（不饿腹）。这保证
         * 本部门:跨部门:上级:民生 = 4:1:1:2 的配额真实成立，不会把跨部门/上级推过量。 */
        var room = cand.filter(function (c) {
          var kk = PL.sourceOf(s, tplById(c.tplId));
          /* 月度配额按固定 8 张基数核算（本部门:跨部门:上级:民生 = 4:1:1:2），
           * 不随本次抽卡数 n 缩放——否则补池大批量抽（need 可达 G.TARGET=96）
           * 会把跨部门上限放大到 4，池子被跨部门撑偏（用户 2026-11-12：跨部门过高）。 */
          return PL._srcUsed(s, kk) < PL.srcCap(kk, G.SLOTS);
        });
        /* 没有「还有额度」的候选了：直接停手，缺的由 现生成/名额兜底从别源补上，
         * 绝不退回全量兜底硬抽超上限来源（那正是跨部门被反复抽超的根因）。
         * 月度开局账本恒为 0，故本函数起始时 room 必非空（除非 cand 全空，那也该停），
         * 真正空白月由 monthly 末尾的「!poolPicks.length」最后兜底接管，不会饿腹。 */
        if (!room.length) break;
        var total = 0, w = [];
        for (var i = 0; i < room.length; i++) {
          var w0 = 0.6 + 0.3 * dlOf(room[i].tplId);   /* decay=2 → 每月 +1.2 */
          var ww = (1 + room[i].decay * w0) / (1 + 0.15 * room[i].decay);
          /* 只加跨月主题权重，不把既有变体提升在出池时再次相乘。 */
          ww *= PL.crossMonthWeight(tplById(room[i].tplId), s);
          w.push(ww); total += ww;
        }
        var x = r.next() * total, k = 0;
        for (k = 0; k < room.length; k++) { x -= w[k]; if (x <= 0) break; }
        if (k >= room.length) k = room.length - 1;
        var picked = room[k];
        var pk = PL.sourceOf(s, tplById(picked.tplId));
        out.push(picked);
        PL._bumpSrc(s, pk);
        /* 同月不出现同一模板两次：从 cand 移除同模板（含跨来源的同一 tplId）。
         * 场景去重（2026-11-17）：同框架的跨线/跨 phase 副本 tplId 不同，
         * 只按 tplId 移除，同月还能并排 2~3 张「服务大厅」「双补偿」——
         * 抽中一张后把同场景（标题相同）的候选一并移除。 */
        var pScene = (PL.sceneKey && PL.sceneKey(tplById(picked.tplId))) || null;
        var pFam = familyKey(tplById(picked.tplId));
        for (var j = cand.length - 1; j >= 0; j--) {
          if (cand[j].tplId === picked.tplId) { cand.splice(j, 1); continue; }
          if (pScene) {
            var cjT = tplById(cand[j].tplId);
            if (cjT && PL.sceneKey(cjT) === pScene) cand.splice(j, 1);
          }
          /* 同题材族月内只上一张：同一事实句的六个状态不再并排（2026-12-11） */
          if (pFam && familyKey(tplById(cand[j].tplId)) === pFam) cand.splice(j, 1);
        }
      }
      return out;
    }
    var out = weigh(cands(true), n);
    if (out.length < n) {
      /* 放宽段排重必须同时按 uid 和 tplId：严格段已抽走的模板，其「另一个实例」
       * 在放宽池里 uid 不同但 tplId 相同——只按 uid 排会二次抽中同模板，两路各
       * bump 一次来源账本，稍后 seenTpl 去重删卡却不回滚账本 → 名额兜底误判来源
       * 全满而放弃补位，当月停在 6~7 张（事件出不满根因之一）。
       * 2026-12-11：放宽段同样按题材族排重——同族的另一状态抽上来也会被
       * 月末去重删掉，白抽一张就少一件（七件月的根因）。 */
      var used = {}, usedTplP = {}, usedFam = {};
      out.forEach(function (it) {
        used[it.uid] = 1;
        if (it.tplId) {
          usedTplP[it.tplId] = 1;
          usedFam[familyKey(tplById(it.tplId))] = 1;
        }
      });
      var more = cands(false).filter(function (it) {
        return !used[it.uid] && !usedTplP[it.tplId] && !usedFam[familyKey(tplById(it.tplId))];
      });
      out = out.concat(weigh(more, n - out.length));
    }
    /* 通用部门事务封顶（用户 m10955③）：每月 6 件里最多 2 件是 dept/gov 通用事务，
     * 其余必须是本部门专业事务（市场监管局＝食品、抽检、执法报表；教育局＝学籍、
     * 招生、安全）。多出来的通用事务就地换成本线的池内条目；本线实在没有候补，
     * 才允许超出配额——宁可见到通用事务，也不给空白月。 */
    if (out.length > 1 && ST.svc.inst.lineOf(s) !== 'dept' && ST.svc.inst.lineOf(s) !== 'gov') {
      var cap = genCap(n || G.SLOTS);
      var genIdx = [], ownIdx = [];
      out.forEach(function (it, i) { (isGenTpl(s, it.tplId) ? genIdx : ownIdx).push(i); });
      if (genIdx.length > cap) {
        var drop = genIdx.slice(cap);
        var keep = genIdx.slice(0, cap);
        var taken = {};
        out.forEach(function (it, i) { if (drop.indexOf(i) < 0) taken[it.uid] = 1; });
        var spare = cands(true).concat(cands(false)).filter(function (it) {
          return !taken[it.uid] && !isGenTpl(s, it.tplId);
        });
        var seenU = {}, spareU = [];
        spare.forEach(function (it) {
          if (seenU[it.uid]) return;
          seenU[it.uid] = 1;
          spareU.push(it);
        });
        var joins = weigh(spareU, drop.length);
        /* 本线候补不够就用不满了：把没换掉的那几张通用事务放回去，
         * 宁可这个月有 1~2 件通用事务，也不要凭空少发事件（薄条线常态）。 */
        if (joins.length < drop.length) {
          joins = joins.concat(drop.slice(joins.length).map(function (i) { return out[i]; }));
        }
        var newOut = [];
        out.forEach(function (it, i) { if (drop.indexOf(i) < 0) newOut.push(it); });
        out = newOut.concat(joins);
      }
    }
    /* 第三遍（保底，仅当上面连一件都抽不出来时才用）：可推模板本来就少于「每月名额 ×(冷却+1)」的薄条线（文旅、司法等只有 8 张模板，科员角色还要
     * 再筛掉一半）会被冷却抽干。这种情况宁可这个月少发几件（或重复一件旧事），
     * 也不给玩家一个「无事可做」的空白月。 */
    if (!out.length) {
      var rest = (s.pool || []).filter(function (it) {
        /* esc>0：这条事务正在被它的衍生事件顶替，绝不能再从这条兜底路
         * 推上台面（用户 m13510：原事件与它的后账同屏就是从这里漏出来的）。 */
        return !it.inMonth && !it.esc && !shownCase(s,it) && !PL.wasLast(s,it.tplId) && pushableOne(s, it);
      });
      rest.sort(function (a, b) {
        return P_lastOf(s, a.tplId) - P_lastOf(s, b.tplId);
      });
      var picked = {}, uniq = [];
      rest.forEach(function (it) {
        if (picked[it.tplId]) return;
        picked[it.tplId] = 1;
        uniq.push(it);
      });
      /* 只补 1 件：宁可见到这个月事件少，也不能把上月刚演过的事再端一遍。 */
      out = uniq.slice(0, 1);
    }
    /* 升官差异硬保底（2026-11-16）：pool.js 的变体族加权只保证「进池」，高层
     * 月清单 8 张仍靠运气抽中，实测副省长 60 月仅 17 月碰到随职级变形的事件——
     * 玩家抱怨「升官后处理方式没变」的主要场景。这里在最终清单上做同来源 1 换 1：
     * 只在本月一张变体族都没抽中时触发，换入条目取自 cands(true)（严格口径，
     * COOL/wasLast/fp 冷却全过），换出必须是同来源的非变体卡——于是不破 4:1:1:2
     * 配额、不减张数、不绕过任何冷却。独立 rng 子流不扰动主抽取。 */
    if (out.length && PL && PL.isVariant) {
      var hasV = out.some(function (it) { return PL.isVariant(tplById(it.tplId)); });
      if (!hasV) {
        var inOut = {};
        out.forEach(function (it) { inOut[it.uid] = 1; });
        var vFilter = function (it) {
          return !inOut[it.uid] && PL.isVariant(tplById(it.tplId));
        };
        /* 两级取卡：先取严格口径（全部冷却全过）；变体实例整池冷却空窗时
         * 退到放宽口径（仍避开 wasLast 隔月硬底线与 fp 冷却）——宁可让
         * 「隔了两个月的具体事件」再上台，也不给玩家一个整月无变体的清单。 */
        var vPool = cands(true).filter(vFilter);
        if (!vPool.length) vPool = cands(false).filter(vFilter);
        if (vPool.length) {
          var vr2 = ST.svc.rng.stream(s, 'variant_guard');
          var vPick = vPool[Math.floor(vr2.next() * vPool.length)] || vPool[0];
          var vSrc = PL.sourceOf(s, tplById(vPick.tplId));
          var swapAt = -1;
          for (var si = 0; si < out.length; si++) {
            var sSrc = PL.sourceOf(s, tplById(out[si].tplId));
            if (sSrc === vSrc) { swapAt = si; if (isGenTpl(s, out[si].tplId)) break; }
          }
          if (swapAt >= 0) out[swapAt] = vPick;
        }
      }
    }
    /* 用户 2026-11-10：来源再平衡统一放在最终清单上（见下方 G.monthly 末尾）。
     * 这里不再单独压一次——派生/链节点/名额兜底都在本函数之后才并入，
     * 提前做会被后续补位冲掉。 */
    /* 保底旧卡和同来源替换也进入真实来源账，后续现生成不能再次占用同一份额度。 */
    if (PL && PL.initMonthSrc) {
      PL.initMonthSrc(s);
      out.forEach(function (it) { PL._bumpSrc(s, PL.sourceOf(s, tplById(it.tplId))); });
    }
    return out;
  }

  /* 无槽位模板登记：fp 是 hash，判不出槽位空不空，只能在建条目时看模板本身。
   * 注意不能拿「六个 fp 槽位都空」当判据——只带 {person}/{cadre} 的模板六个槽位
   * 也全空，但它们换个人名就是另一件事（m08530②：姓名不计入指纹），若按无槽位
   * 处理就会把这类正常模板也锁成一局一次，反而又制造重复。
   * 用户 m22263：「一模一样的同一件事」只发生在**完全没有占位符**的模板上。 */
  /* 模板正文里真正用到的占位符种类（`{place}`/`{days}`…）。
   * 只认标题/正文/选项里出现过的 —— `slots` 里声明了但正文没用的（dept 线大量如此）
   * 不算「会变化」，否则同一个模板每次都能算出一个新指纹，冷却与一局一次形同虚设。 */
  var kindCache = new WeakMap();
  function usedKinds(t) {
    var ks = {};
    if (!t) return ks;
    if (kindCache.has(t)) return kindCache.get(t);
    var txt = String(t.title || '') + String(t.body || '') + JSON.stringify(t.opts || '');
    if (t.variants) Object.keys(t.variants).forEach(function (key) {
      var v = t.variants[key];
      txt += String(v.title || '') + String(v.body || '') + JSON.stringify(v.opts || []);
    });
    var re = /\{([a-zA-Z]+)\}/g, m;
    while ((m = re.exec(txt))) ks[m[1]] = 1;
    kindCache.set(t, ks);
    return ks;
  }
  function tplNoSlot(t) { return !t.factFill && !Object.keys(usedKinds(t)).length; }
  /* 指纹的六个字段也只取「正文真用到」的那些 —— 未使用则留空，模板之间不再互相错判。 */
  function fpParts(t, vals, role) {
    vals = vals || {};
    var ks = usedKinds(t);
    var raw = [
      t.factFill ? ST.content.scenarioFill.core(t) : t.id,
      ks.place ? (vals.place || '') : '',
      ks.refplace ? (vals.refplace || '') : '',
      (ks.external || ks.dept || ks.unit || ks.subunit) ? (vals.external || '') : '',
      (ks.subject || ks.matter || ks.project || ks.cadre || ks.person) ? (vals.subject || '') : '',
      ks.money ? (vals.money || '') : '',
      (ks.deadline || ks.months) ? (vals.deadline || '') : '',
      ks.days ? (vals.days || '') : ''
    ].join('|');
    if (t.factFill) raw += '|' + ST.content.scenarioFill.key(vals.caseFacts);
    /* 变体模板（同一件事按 C/D/E/M/P 分档给不同处理文案）的指纹掺入当前
     * 角色档位：科员时办过的事，升官后再遇到算「新的一件事」，才能真的
     * 看到处理方式随职级变形（用户 2026-11-16「升官后处理方式与科员没
     * 区别」）。同档位内指纹不变，m22263「一模一样」防线照旧成立。 */
    if (t.variants && role) raw += '|' + role;
    return raw;
  }
  function markNoSlot(s, fp, t) {
    if (!fp || !tplNoSlot(t)) return;
    /* 变体模板豁免「无槽位」处理（2026-11-16 升官差异修复）：同一件事按
     * C/D/E/M/P 分档给不同处理文案，其价值正在于跨档/隔期复演，不按
     * SLOTLESS_COOL=8 锁八个月、也不进「一局只演一次」（pool.markFpShown
     * 同步豁免）。重复感由 fp 冷却 2 个月 + wasLast 隔月 + maxPlays=2 封顶。 */
    if (t.variants && Object.keys(t.variants).length) return;
    s.fpNoSlot = s.fpNoSlot || {};
    s.fpNoSlot[fp] = 1;
  }

  /* 具体事件的三档优先级（用户 m18422 + m22263）：
   *   0 冷却期外 —— 首选；
   *   1 冷却期内 —— 「宁滥勿缺」时退而求其次；
   *   2 一局只演过一次的无槽位模板 —— 只在真的没货时才放行。
   * 无槽位模板换槽位也变不出新内容，只能靠这一档兜住「一模一样」。 */
  function fpTier(s, fp) {
    var PL = ST.svc.pool;
    if (!PL || !fp) return 0;
    if (PL.isSlotless && PL.fpRunSeen && PL.isSlotless(s, fp) && PL.fpRunSeen(s, fp)) return 2;
    if (PL.fpInCool && PL.fpInCool(s, fp, G.FP_COOL)) return 1;
    return 0;
  }

  function P_lastOf(s, tplId) {
    var PL = ST.svc.pool;
    if (!PL) return -99999;
    var a = (PL.lastSeen ? PL.lastSeen(s, tplId) : null);
    var b = (PL.shownAt ? PL.shownAt(s, tplId) : null);
    var v = null;
    if (a != null) v = a;
    if (b != null && (v == null || b > v)) v = b;
    return (v == null) ? -99999 : v;
  }

  /* ---- 抽 6 张并落库 ---- */
  G.monthly = function (s) {
    // 同一岗位同月只出一版待办；落岗和重新分配会主动清空清单再建。
    // 重复月初调用不能把同月刚出过的牌误记为上月露面，或者再次结算搁置。
    if (s.monthEvents && s.monthEvents.officeVersion === 4 &&
        s.monthEvents.y === s.date.y && s.monthEvents.m === s.date.m) return s.monthEvents;
    G.settleSkips(s);
    /* 月度来源配额归零（本部门:跨部门:上级:民生 = 4:1:1:2）——由 P.draw / pickFromPool 共享，
     * 保证整月八张卡不超各来源上限（用户 2026-11-12：跨部门比例明显过高）。 */
    if (ST.svc.pool && ST.svc.pool.initMonthSrc) ST.svc.pool.initMonthSrc(s);

    var PRJ = ST.svc.project;
    var due = PRJ ? PRJ.due(s) : null;
    /* 用户 m08530③：关联/衍生事件是「日常事务处理结果的延续」，与日常事务同属
     * 一张月度清单，**合计 8 件**——不是在 8 件之外再叠一批（那样会出 9~10 件）。
     * 故先数派生（至多 SLOTS-(到期链节点?1:0)-1，至少留 1 件日常），
     * 再按剩余名额抽日常。派生事项 required，排在最前面。
     * 上限：3.5.12 只说「可能强制占用**一次**处理名额」→ 每月至多 1 件必办
     * （G.DERIVE_PER_MONTH），不再 min(3, …)。 */
    var derived = [];
    var capDerive = due ? 0 : Math.min(G.DERIVE_PER_MONTH, Math.max(1, G.SLOTS - 1));
    /* 「可能」不是「一定」：过了恶化阈值的陈账，当月是否真爆按职级概率判定。
     * 用 rng.at 按月取一条派生流，重绘/回看同一月结果稳定。 */
    var oddsKey = 'derive-roll|' + (s.seed || 1) + '|' + s.date.y + '|' + s.date.m;
    var odds = G.deriveOdds(s.lv || 0);
    var oddsHit = ST.svc.rng.at(ST.svc.rng.hash(oddsKey), 'derive-odds').next() < odds;
    var escTplSeen = {};
    (s.pool || []).forEach(function (it) {
      if (derived.length >= capDerive || !oddsHit) return;
      if ((it.escDone || 0) >= G.DERIVE_MAX_PER_ITEM) return;   /* 同一件事只演化一次 */
      if (escTplSeen[it.tplId]) return;                          /* 同月同一件事只演化一件 */
      if ((it.decay || 0) >= G.deriveAtOf(tplById(it.tplId))) {
        /* 原事件的标题要带进派生项：衍生事件的开头得说清「这是哪件事的后账」 */
        var oTpl = tplById(it.tplId);
        var oTitle = '';
        var oSubj = '';
        if (oTpl) {
          var oIns = ST.svc.inst.build(oTpl, s, it.uid);
          oTitle = (oIns && oIns.title) || '';
          /* 原事件的当事人/事项要素：衍生正文按来源定制升级态势时点得到更具体 */
          if (oIns && oIns.values) {
            var ov = oIns.values;
            oSubj = ov.subject || ov.matter || ov.person || ov.project || ov.place || '';
          }
        }
        var draggedM = it.decay || 0;   /* 拖了几个月才爆——衍生前缀要用（2026-11-17） */
        it.decay = 0;
        it.escDone = (it.escDone || 0) + 1;
        /* 原事件暂不上台面，免得同屏出现两次。**同模板的兄弟实例也要一起压住**：
         * MAX_PER_TPL=2 允许同模板在池里挂两条，槽位少的模板（如「小诊所来续许
         * 可证，消毒间还是老样子」）两条渲染出来标题逐字相同，只压 it 一条，另一
         * 条同月照样上台面，观感就是原事件和它的后账同屏（用户 m13510 截图）。 */
        it.esc = G.ESC_SUPPRESS;
        (s.pool || []).forEach(function (x) {
          if (x === it) return;
          if (x.tplId === it.tplId) { x.esc = G.ESC_SUPPRESS; return; }
          if (!oTitle) return;
          var xTpl = tplById(x.tplId);
          if (!xTpl) return;
          var xIns = ST.svc.inst.build(xTpl, s, x.uid);
          if (xIns && xIns.title === oTitle) x.esc = G.ESC_SUPPRESS;
        });
        escTplSeen[it.tplId] = 1;
        s.seq = (s.seq || 0) + 1;
        var duid = 'd' + s.seq;
        /* 用户 m10175③：抽 derive 线的独立后果模板，而不是复用原 tplId。
         * 抽不到（derive 线 19 张、还要合角色位/阶段闸门/冷却）就这个月不派生，
         * 恶化值照旧留着——绝不能把原模板再端一遍冒充「后续」，那样既重复
         * 又让原事看起来像自己演化的自己（实测探针会报连出两个月）。 */
        var dtpl = G.pickDerive(s, duid, oTpl);
        if (!dtpl) {
          /* 派生抽不到：恶化值恢复到「本档阈值」留着下月再试
           * （易恶化档阈值是 6，不能按旧统一值 10 恢复，否则要再拖 4 个月） */
          it.decay = G.deriveAtOf(oTpl);
          it.escDone = Math.max(0, it.escDone - 1);
          delete escTplSeen[it.tplId];
          return;
        }
        if (ST.svc.pool && ST.svc.pool.markPlayed) {
          ST.svc.pool.markPlayed(s, dtpl.id);
        }
        derived.push({
          uid: duid,
          tplId: dtpl.id,
          derived: true, required: true,
          origin: oTitle || '',
          originTplId: it.tplId,
          originUid: it.uid,
          originSource: ST.svc.pool.sourceOf(s, oTpl),
          originSubject: oSubj,
          originFacts:it.caseFacts || null,
          originScene:oIns && oTpl.authoredScenarios ? {
            body:oIns.body,opts:oIns.opts,band:oTpl.bandScenes && ST.svc.inst.bandOf(s),
            sceneScale:ST.svc.inst.effectiveTpl(oTpl,s).sceneScale,
            targetBands:ST.svc.inst.effectiveTpl(oTpl,s).targetBands
          } : null,
          skipMonths: draggedM
        });
      }
    });
    /* 链节点占一个位置（3.5.17 硬约束二：占当月四件名额之一，不进八件自选） */
    var nDraw = G.SLOTS - derived.length - (due ? 1 : 0);
    if (nDraw < 1) nDraw = 1;
    /* 联动链（3.5.16 长链路设计，用户 m2071：联动是事件设计的思路，不是社交）：
     * 先定这个月放不放一环；放了就从日常抽牌里预留一个位置（合计仍是 6 件，
     * 不占突发通道）。链首按月度概率开链；后继环要前驱以指定档办结且隔够 GAP。
     * 与派生/项目链同理绕过线闸门——这件事本来就该跨部门跨角色地找到玩家。 */
    var lkNode = null, LK = ST.svc.linkage;
    /* 用户 2026-11-10：衍生/关联合计 ≤ 1/4——派生（必办恶化后账）与链节点
     * 同月互斥，本月已派生就不再放链节点；两者合计每月至多 1 件（6 席 × 1/4）。 */
    if (LK && !due && !derived.length) {
      lkNode = LK.nextFor(s);
      if (lkNode) nDraw = Math.max(1, nDraw - 1);
    }

    /* 选择驱动后续：按具体决定接续，只有到期条目可以投放。
     * 与派生/链节点同月互斥——额外必办卡每月至多 1 张，轮不到就顺延下月
     * （队列保留在 s.followQueue，不丢）。 */
    if (G.FOLLOW_PER_MONTH && !derived.length && !due && !lkNode &&
        ((s.followQueue && s.followQueue.length) || (s.followBacklog && s.followBacklog.length))) {
      var readyFollow = G.takeFollow(s);
      if (readyFollow) {
        s.seq = (s.seq || 0) + 1;
        derived.push({
          uid: 'w' + s.seq,
          tplId: readyFollow.tplId,
          follow: true, required: true,
          fw: readyFollow.fw
        });
        nDraw = Math.max(1, nDraw - 1);
      }
    }

    /* 上月留在池里的：被推但没办 → 恶化值 +1 且冷却 2 个月（不立刻重现），
     * 已在冷却的逐月递减；3.5.12 仍不因此出池。
     * 注意（用户 m10955③ 引发的口径修正）：3.5.12 的「搁置」指**久拖未办**，
     * 不只是「又端上桌又被放下」。冷却两个月里不再上台面，事情并没有因此
     * 变好；只按露面次数记恶化，会出现「内容库一变大、同一件事对不上几次面、
     * 恶化值永远到不了 4、派生事件一次都不出」的问题（实测 14 个月 0 条）。
     * 故改为：上过台面（it.seen）之后，留在池里每过一个月都计一格搁置。 */
    (s.pool || []).forEach(function (it) {
      if (it.inMonth) {
        it.decay = (it.decay || 0) + 1;
        it.cool = G.SKIP_COOL;
      } else if (it.seen) {
        it.decay = (it.decay || 0) + 1;
        if (it.cool && it.cool > 0) it.cool--;
      } else if (it.cool && it.cool > 0) it.cool--;
      if (it.esc && it.esc > 0) it.esc--;   /* 衍生事件在办期间，原事件不上台面 */
      it.inMonth = false;
    });
    /* 按需补足到 target */
    G.refill(s);
    /* 从池里抽 6 条（事务实例，不是模板） */
    var poolPicks = pickFromPool(s, nDraw);
    /* 兜底：池子被净化清空或内容不足时，直接现生成。
     * 用户 m08530②：补位这一路原先不看当日已抽到的模板，能把同模板第二实例
     * 重新塞回来（同月两张卡是同一件事）——这里按 tplId 排重。 */
    if (poolPicks.length < nDraw) {
      var PLx = ST.svc.pool;
      /* 现生成这一路的排重也按场景键（2026-11-17）：跨线框架副本 tplId 不同，
       * 只按 tplId 排重，同月仍可能并排两张「服务大厅」。 */
      var sceneOfT = function (t) { return familyKey(t); };
      var usedTpl = {};
      poolPicks.forEach(function (it) { usedTpl[sceneOfT(tplById(it.tplId))] = 1; });
      var needN = nDraw - poolPicks.length;
      var coolFn = (PLx && PLx.inCool) ? function (t) { return PLx.inCool(s, t.id, coolOf(s)); } : function () { return false; };
      /* 现生成这一路也必须过冷却（用户 m10175④）：否则池子空/薄时会立刻把上月
       * 刚露过面的模板重新塞回来，观感还是「同一件事连出几个月」。 */
      var lastFn = (PLx && PLx.wasLast) ? function (t) { return PLx.wasLast(s, t.id); } : function () { return false; };
      var extraAll = (drawByScope(s, needN + 8) || []).filter(function (t) { return t && !usedTpl[sceneOfT(t)]; });
      /* 现生成这条路也要过 fp 冷却（用户 m18422）：先挑具体事件也在冷却期外
       * 的；不够才退而求其次。6 件必须保障优先于去重，但能避就避。 */
      function fpOfT(t, uid) {
        var fp2 = '';
        try {
          var v2 = newSlotVals(t, s, uid);
          var raw2 = fpParts(t, v2, ST.svc.inst.roleOf(s));
          markNoSlot(s, ST.svc.rng.hash(raw2), t);
          fp2 = ST.svc.rng.hash(raw2);
        } catch (e) { fp2 = t.id + '#' + uid; }
        return {fp:fp2,caseFacts:v2 && v2.caseFacts};
      }
      function fpColdFn(fp2) {
        return ST.svc.pool && ST.svc.pool.fpInCool && ST.svc.pool.fpInCool(s, fp2, G.FP_COOL);
      }
      /* fp 必须用最终 uid 计算（slotVals 按 uid 定流）：先分好 uid 再判冷却。
       * 三档：0＝具体事件也在冷却期外；1＝冷却中；2＝一局只演过一次的无槽位模板
       * （用户 m22263：这类换多少次都是同一段文字，只能当最后手段）。 */
      var buckets = [[], [], []];
      extraAll.forEach(function (t) {
        if (coolFn(t)) return;
        s.seq = (s.seq || 0) + 1;
        var uid = 't' + s.seq;
        var filled = fpOfT(t, uid),fp2=filled.fp;
        var rec = { t: t, uid: uid, fp2: fp2,caseFacts:filled.caseFacts };
        var tier = fpTier(s, fp2);
        /* 同场景（跨线副本）上月刚露面：不直接丢，降一档候补——保供优先于场景去重 */
        if (tier === 0 && PLx && PLx.sceneInCool && PLx.sceneInCool(s, t, coolOf(s))) tier = 1;
        buckets[tier].push(rec);
      });
      var ordered = buckets[0].concat(buckets[1], buckets[2]);
      var acceptedExtra = 0;
      /* 用实际入选数限制补位。先截候选再按来源拒绝，会漏掉后面的合法替补。 */
      ordered.forEach(function (e) {
        if (acceptedExtra >= needN || lastFn(e.t) || usedTpl[sceneOfT(e.t)]) return;
        var t = e.t;
        var tsrc = PLx.sourceOf(s, t);
        /* 现生成仍守4:1:1:2：满额来源让位给后面的合法候选。
         * 最后按尚缺来源从本岗位真实模板补建，不超配额凑数。 */
        if (ST.svc.pool && ST.svc.pool._srcUsed && ST.svc.pool._srcUsed(s, tsrc) >= ST.svc.pool.srcCap(tsrc, G.SLOTS)) {
          return;
        }
        usedTpl[sceneOfT(t)] = 1;
        var it = { uid: e.uid, tplId: t.id, fp: e.fp2, born: { y: s.date.y, m: s.date.m }, decay: 0 };
        if(e.caseFacts)it.caseFacts=e.caseFacts;
        /* 用户 2026-11-12：现生成这一路也登记月度来源账本，否则后面名额兜底
         * 看不到这些刚补的卡，会重复把同一来源推过量（跨部门比例失真）。 */
        if (ST.svc.pool && ST.svc.pool._bumpSrc) ST.svc.pool._bumpSrc(s, tsrc);
        s.pool.push(it);
        poolPicks.push(it);
        acceptedExtra++;
      });
    }
    /* 最后一道保险（用户 m10175④ 的代价上限）：万一池里全是冷却中的旧事、
     * 现生成也被冷却挡光，宁可让这个月重发一件最久没露面的旧事，
     * 也不能让玩家拿到一个「本月无事可做」的空白月。 */
    if (!poolPicks.length) {
      var PLas = ST.svc.pool;
      var restA = [], restB = [], restC = [];
      (s.pool || []).forEach(function (it) {
        if (it.inMonth || it.esc || shownCase(s,it) || PLas.wasLast(s,it.tplId) || !pushableOne(s, it)) return;
        var tr = fpTier(s, it.fp);
        if (tr === 2) restC.push(it);
        else if (tr === 1) restB.push(it);
        else restA.push(it);
      });
      var byLast = function (a, b) { return P_lastOf(s, a.tplId) - P_lastOf(s, b.tplId); };
      restA.sort(byLast); restB.sort(byLast); restC.sort(byLast);
      var restP = restA.concat(restB, restC);
      var seenP = {};
      for (var rp = 0; rp < restP.length && poolPicks.length < 1; rp++) {
        var rpi = restP[rp];
        if (seenP[rpi.tplId]) continue;
        seenP[rpi.tplId] = 1;
        poolPicks.push(rpi);
      }
    }
    var items = poolPicks.map(function (it) {
      it.inMonth = true;
      it.seen = (it.seen || 0) + 1;   /* 是否上过台面：搁置计时的起点（3.5.12） */
      return monthItem(it);
    });
    if (due) items.unshift({ uid: ST.svc.project.uidOf(due), tplId: 'chain', chain: true, required: true });
    /* 3.5.12 恶化衍生（用户 m08530③）：派生已在抽日常之前数好，这里只并进清单，
     * 与日常合计共 8 件——不再叠加。原事件不出池（只清恶化值）。 */
    if (derived.length) items = derived.concat(items);
    /* 突发事件：独立通道，每年最多 3 次，不占当月 4 件名额（3.5.1 第 2 类）。
     * 必须处理完才能进下月，但不计入日常事务的 3 件。 */
    var incTpl = G.dueIncident(s);
    if (incTpl) {
      s.seq = (s.seq || 0) + 1;
      items.unshift({ uid: 'i' + s.seq, tplId: incTpl.id, incident: true, required: true, noSlot: true });
    }
    /* 同月同场景只留一张（用户 m10175④ + 2026-11-17）：两条链路口径不同偶尔
     * 漏进同模板的第二条，以及 gen-batch 跨线框架副本（同标题不同 tplId），
     * 都在这里拦下——「服务大厅」「双补偿」这类同场景卡同月最多 1 张。 */
    var seenTpl = {};
    items = items.filter(function (x) {
      if (!x) return false;
      var id = x.tplId;
      if (!id || id === 'chain' || x.chain) return true;
      var sk = familyKey(tplById(id));
      if (seenTpl[sk]) return false;
      seenTpl[sk] = 1;
      return true;
    });
    /* 兜底防线：按最终 items 重建月度来源账本。dedupe 会按 tplId 删掉重复模板卡，
     * 但抽取阶段对每张卡都 bump 过来源账本——删卡不回滚会让账本虚高（实测 8 次 bump
     * 对应 6~7 张实卡），名额兜底看到所有来源都满额就放弃补位，当月出不满。
     * 这里以去重后的真实清单为准重算，只数要占来源配额的日常卡（派生/链/突发不占）。 */
    if (ST.svc.pool && ST.svc.pool.initMonthSrc) {
      ST.svc.pool.initMonthSrc(s);
      items.forEach(function (x) {
        if (!x || x.incident || x.derived || x.follow || x.link || x.chain || x.tplId === 'chain') return;
        ST.svc.pool._bumpSrc(s, ST.svc.pool.sourceOf(s, tplById(x.tplId)));
      });
    }
    /* 联动环落位（nDraw 已在上文为它预留过位置）：这里只负责真的放进清单，
     * 并与同月已有模板排重；被排掉时名额兜底会自动补一件回来。 */
    if (lkNode) {
      var filledLn = items.filter(function (x) { return x && !x.incident; }).length;
      if (filledLn < G.SLOTS &&
          !items.some(function (x) { return x && x.tplId === lkNode.tplId; })) {
        s.seq = (s.seq || 0) + 1;
        items.push({ uid: 'lk' + s.seq, tplId: lkNode.tplId, link: { linkId: lkNode.linkId, nodeId: lkNode.nodeId } });
      }
    }
    /* 名额兜底（用户 m10955③）：池子再薄、冷却再紧，本月清单也不得少于 8 件
     * （派生/链节点照常占位，突发不占）。挑最久没露面、且不是上月刚出过的旧事补上。 */
    var filled = items.filter(function (x) { return x && !x.incident; }).length;
    var needTop = G.SLOTS - filled;
    if (needTop > 0) {
      var PLy = ST.svc.pool;
      var sceneOf2 = function (id) {
        return familyKey(tplById(id));
      };
      var haveTpl2 = {};
      items.forEach(function (x) { if (x && x.tplId && x.tplId !== 'chain' && !x.chain) haveTpl2[sceneOf2(x.tplId)] = 1; });
      var fpOk = [], fpCold = [], fpUsed = [], famOk = [];
      (s.pool || []).forEach(function (it) {
        if (it.inMonth || it.esc || shownCase(s,it)) return;
        if (!pushableOne(s, it)) return;
        if (PLy && PLy.wasLast && PLy.wasLast(s, it.tplId)) return;
        /* 用户 m18422 + m22263：先补「具体事件也在冷却期外」的；不够补冷却中的；
         * 最后才放行「这局已经演过一次的无槽位模板」——6 件必须保障（优先级高于
         * 去重），但能避就避。 */
        if (haveTpl2[sceneOf2(it.tplId)]) { famOk.push(it); return; }
        var tr = fpTier(s, it.fp);
        if (tr === 2) fpUsed.push(it);
        else if (tr === 1) fpCold.push(it);
        else fpOk.push(it);
      });
      var sortFn = function (a, b) { return P_lastOf(s, a.tplId) - P_lastOf(s, b.tplId); };
      fpOk.sort(sortFn); fpCold.sort(sortFn); fpUsed.sort(sortFn);
      /* 同族候选留作最后防线（见现生成段之后）：现生成主通道按族去重仍凑不齐时才放行 */
      famOk.sort(function (a, b) {
        return fpTier(s, a.fp) - fpTier(s, b.fp) || sortFn(a, b);
      });
      var restP2 = fpOk.concat(fpCold, fpUsed);
      for (var tp = 0; tp < restP2.length && needTop > 0; tp++) {
        var ti = restP2[tp];
        if (haveTpl2[sceneOf2(ti.tplId)]) continue;
        var tsrc = PLy.sourceOf(s, tplById(ti.tplId));
        /* 用户 2026-11-12：名额兜底也要守来源配额（本部门:跨部门:上级:民生 = 4:1:1:2）。
         * 否则池子偏科时，兜底会把跨部门/上级塞过量，破坏比例。
         * 同 pickFromPool.weigh：某来源满额且后面还有别源可补就跳过；
         * 全满才放行（不饿腹）。 */
        if (PLy && PLy._srcUsed && PLy._srcUsed(s, tsrc) >= PLy.srcCap(tsrc, G.SLOTS)) {
          /* 超上限来源跳过（同 pickFromPool.weigh）：整池都没替补就当月少几张，
           * 不硬抽跨部门——宁可少发也不破 4:1:1:2（用户 2026-11-12：跨部门过高）。 */
          continue;
        }
        haveTpl2[sceneOf2(ti.tplId)] = 1;
        if (PLy && PLy._bumpSrc) PLy._bumpSrc(s, tsrc);
        ti.inMonth = true;
        ti.seen = (ti.seen || 0) + 1;
        items.push(monthItem(ti));
        needTop--;
      }
    }
    /* 池里没有剩余来源的实例时，从本岗位真实模板补建，仍守来源额度和不连月重现。
     * 候选抽样只拿到已满额来源、或池内实例全在冷却中，都不能把一月少发当作结果。 */
    var missingDaily = G.SLOTS - items.filter(function (x) { return !x.incident; }).length;
    if (missingDaily > 0) {
      var supplyP = ST.svc.pool, supplySeen = {};
      items.forEach(function (it) {
        if (!it.chain) supplySeen[familyKey(tplById(it.tplId))] = true;
      });
      var supply = ST.svc.inst.pickable(s, list()).filter(function (t) {
        return t.source !== 'incident' && !G.isFollowTpl(t) && !supplyP.wasLast(s, t.id);
      });
      supply.sort(function (a, b) {
        return P_lastOf(s, a.id) - P_lastOf(s, b.id) ||
          ST.svc.rng.hash(s.seed + '|supply|' + a.id) - ST.svc.rng.hash(s.seed + '|supply|' + b.id);
      });
      for (var sp = 0; sp < supply.length && missingDaily > 0; sp++) {
        var st = supply[sp], supplySrc = supplyP.sourceOf(s, st);
        var supplyScene = familyKey(st);
        if (supplySeen[supplyScene] || supplyP._srcUsed(s, supplySrc) >= supplyP.srcCap(supplySrc, G.SLOTS)) continue;
        var supplyItem = { tplId: st.id };
        if (!pushableOne(s, supplyItem)) continue;
        s.seq = (s.seq || 0) + 1; supplyItem.uid = 't' + s.seq;
        var supplyVals = newSlotVals(st, s, supplyItem.uid);
        if(st.factFill)supplyItem.caseFacts=supplyVals.caseFacts;
        supplyItem.fp = ST.svc.rng.hash(fpParts(st, supplyVals, ST.svc.inst.roleOf(s)));
        markNoSlot(s, supplyItem.fp, st);
        supplyItem.born = { y: s.date.y, m: s.date.m };
        supplyItem.inMonth = true; supplyItem.seen = 1; supplyItem.decay = 0;
        s.pool.push(supplyItem);
        items.push(monthItem(supplyItem));
        supplyP._bumpSrc(s, supplySrc); supplySeen[supplyScene] = true; missingDaily--;
      }
      /* 最后防线（2026-12-11）：题材族月内去重不得造成 <8 件月。池主抽与现生成
       * 主通道都按族排重后仍凑不齐，才放行同族第二张——先池内实例，再现生成；
       * 都守 wasLast 硬底线与来源配额，并优先挑事实句变体与同族在月卡不同的。 */
      var famDefect2 = {};
      items.forEach(function (x) {
        if (x && x.caseFacts && x.caseFacts.defect != null) {
          var fk2 = familyKey(tplById(x.tplId));
          if (famDefect2[fk2] == null) famDefect2[fk2] = x.caseFacts.defect;
        }
      });
      /* ① 池内同族实例：三档递降——不同模板且事实句变体不同 > 不同模板 > 任意 */
      if (missingDaily > 0 && famOk && famOk.length) {
        var usedSpare = {}, monthTpl2 = {};
        items.forEach(function (x) { if (x && x.tplId) monthTpl2[x.tplId] = 1; });
        for (var passF = 0; passF < 3 && missingDaily > 0; passF++) {
          for (var tq = 0; tq < famOk.length && missingDaily > 0; tq++) {
            var tj = famOk[tq];
            if (usedSpare[tj.uid]) continue;
            var tsrcF = PLy.sourceOf(s, tplById(tj.tplId));
            if (PLy && PLy._srcUsed && PLy._srcUsed(s, tsrcF) >= PLy.srcCap(tsrcF, G.SLOTS)) continue;
            if (passF < 2 && monthTpl2[tj.tplId]) continue;
            if (passF === 0 && tj.caseFacts && tj.caseFacts.defect != null &&
                famDefect2[sceneOf2(tj.tplId)] === tj.caseFacts.defect) continue;
            usedSpare[tj.uid] = 1;
            if (PLy && PLy._bumpSrc) PLy._bumpSrc(s, tsrcF);
            tj.inMonth = true;
            tj.seen = (tj.seen || 0) + 1;
            items.push(monthItem(tj));
            missingDaily--;
          }
        }
      }
      /* ② 现生成同族第二张：同样先挑不同模板的 */
      var monthTpl3 = {};
      items.forEach(function (x) { if (x && x.tplId) monthTpl3[x.tplId] = 1; });
      for (var passS = 0; passS < 2 && missingDaily > 0; passS++) {
        for (var sq2 = 0; sq2 < supply.length && missingDaily > 0; sq2++) {
          var st2 = supply[sq2], src2 = supplyP.sourceOf(s, st2);
          if (!supplySeen[familyKey(st2)]) continue;
          if (passS === 0 && monthTpl3[st2.id]) continue;
          if (supplyP._srcUsed(s, src2) >= supplyP.srcCap(src2, G.SLOTS)) continue;
          var item2 = { tplId: st2.id };
          if (!pushableOne(s, item2)) continue;
          var uid2 = 't' + ((s.seq || 0) + 1);
          var vals2 = newSlotVals(st2, s, uid2);
          if (passS === 0 && st2.factFill && vals2.caseFacts &&
              famDefect2[familyKey(st2)] === vals2.caseFacts.defect) continue;
          s.seq = (s.seq || 0) + 1; item2.uid = uid2;
          if (st2.factFill) item2.caseFacts = vals2.caseFacts;
          item2.fp = ST.svc.rng.hash(fpParts(st2, vals2, ST.svc.inst.roleOf(s)));
          markNoSlot(s, item2.fp, st2);
          item2.born = { y: s.date.y, m: s.date.m };
          item2.inMonth = true; item2.seen = 1; item2.decay = 0;
          s.pool.push(item2);
          items.push(monthItem(item2));
          supplyP._bumpSrc(s, src2); missingDaily--;
        }
      }
    }
    /* 用户 2026-11-10：删最终清单再平衡（策略填充）——来源配额已在
     * P.draw / pickFromPool 抽取时保证（单来源 ≤ 1/3），不再事后替换。 */

    /* 露面登记（用户 m10175④）：凡本月上台面的模板都记一个月份，
     * 冷却期（P.COOL）内不再抽到——池里没办完的那件事不会再「连出几个月」。
     * 用户 m18422：同时登记具体事件（fp）的露面月份——同一模板换槽位
     * 可以再演，但同一个具体事件不许短期内重现（fp 冷却 G.FP_COOL）。 */
    if (ST.svc.pool && ST.svc.pool.markShown) {
      var uidFp = {};
      (s.pool || []).forEach(function (it) { if (it.uid && it.fp) uidFp[it.uid] = it.fp; });
      items.forEach(function (x) {
        if (x && x.tplId && x.tplId !== 'chain' && !x.chain) {
          var tpl = tplById(x.tplId);
          if(tpl && tpl.factFill && x.caseFacts)ST.content.scenarioFill.mark(tpl,s,x.caseFacts);
          ST.svc.pool.markShown(s, x.tplId);
          /* 场景露面登记（2026-11-17）：同场景跨线副本共享冷却 */
          ST.svc.pool.markSceneShown(s, tpl);
          var fpx = x.uid && uidFp[x.uid];
          if (fpx) {
            /* 无槽位（正文一个占位符都没有）在这里也补登记一次——建条目那条路径
             * 可能拿到的是别人给的模板引用，只有以注册表里的模板为准才靠谱。 */
            markNoSlot(s, fpx, tpl);
            if (ST.svc.pool.markFpShown) ST.svc.pool.markFpShown(s, fpx, tpl);
          }
        }
      });
    }
    s.seq = (s.seq || 0) + 1;
    s.monthEvents = { y: s.date.y, m: s.date.m, items: items, done: [], officeVersion: 4 };
    /* 突发事件（3.5.1 第 2 类）走弹窗，不在待办列表里出现（用户 m07406④）：
     * 单独记一条队列，界面按队列弹窗；不占那 4 件名额，但未办完不能进下月。 */
    s.monthEvents.incidentQueue = items.filter(function (it) { return it.incident; })
      .map(function (it) { return it.uid; });
    s.monthEvents.incidentShown = false;
    if (ST.svc.career) ST.svc.career.offers(s);
    return s.monthEvents;
  };

  /* ---- 审查优先于突发（用户 2026-11-11）：处置审查时，当月未弹出的突发事件
   * 整体顺延到下月（_deferredIncidents 暂存，nextMonth 投放后并入队列前部），
   * 下月再走正常弹出判定——「下月决定是否继续出」。已处置的不顺延。 ---- */
  G.deferIncidents = function (s) {
    var me = s.monthEvents;
    if (!me || !me.incidentQueue || !me.incidentQueue.length) return 0;
    var done = {};
    (me.done || []).forEach(function (d) { done[d.uid || d.tplId] = true; });
    var left = me.incidentQueue.filter(function (uid) { return !done[uid]; });
    if (left.length) s._deferredIncidents = (s._deferredIncidents || []).concat(left);
    me.incidentQueue = [];
    return left.length;
  };

  /* 调动或目录更新只撤销仍待办的失效卡，避免必办事项或弹窗阻塞推进。 */
  G.reconcileOffice = function (s) {
    var me = s.monthEvents, I = ST.svc.inst;
    if (!me || !Array.isArray(me.items) || me.officeVersion === 4) return 0;
    var done = {};
    (me.done || []).forEach(function (r) { done[r.uid || r.id] = r; });
    var removed = {};
    me.items = me.items.filter(function (it) {
      if (done[it.uid] || it.chain) return true;
      var t = tplById(it.tplId);
      var adapted = it.follow && t ? G.followTemplate(t, it.fw || {}, s) :
        (it.derived || it.person) && t && ST.svc.office ? ST.svc.office.consequence(s, t, !!it.person) : t;
      var allow = I.authorized(s, adapted, it.person || it.fw && it.fw.personal ? 'personal' :
        it.incident ? 'incident' : it.follow ? 'follow' : it.derived ? 'derive' : it.link ? 'link' : 'daily');
      if (!allow) removed[it.uid] = true;
      return allow;
    });
    var count = Object.keys(removed).length;
    if (!count) { me.officeVersion = 4; return 0; }
    s.pool = (s.pool || []).filter(function (it) { return !removed[it.uid]; });
    me.incidentQueue = (me.incidentQueue || []).filter(function (uid) { return !removed[uid]; });
    G.refill(s);
    var PL = ST.svc.pool, seen = {}, sources = {};
    function scene(t) { return PL.sceneKey(t) || t.id; }
    me.items.forEach(function (it) {
      var t = tplById(it.tplId);
      if (t) seen[scene(t)] = true;
      if (t && !it.incident && !it.follow && !it.derived && !it.link && !it.chain)
        sources[PL.sourceOf(s, t)] = (sources[PL.sourceOf(s, t)] || 0) + 1;
    });
    var candidates = (s.pool || []).filter(function (it) {
      return !it.esc && I.authorized(s, tplById(it.tplId), 'daily') && !PL.wasLast(s, it.tplId);
    });
    candidates.sort(function (a, b) {
      return ST.svc.rng.hash(s.seed + '|repair|' + a.uid) - ST.svc.rng.hash(s.seed + '|repair|' + b.uid);
    });
    for (var n = 0; n < candidates.length && me.items.filter(function (it) { return !it.incident; }).length < G.SLOTS; n++) {
      var it = candidates[n], t = tplById(it.tplId), src = PL.sourceOf(s, t);
      if (seen[scene(t)] || (sources[src] || 0) >= PL.srcCap(src, G.SLOTS)) continue;
      seen[scene(t)] = true; sources[src] = (sources[src] || 0) + 1;
      it.inMonth = true; it.seen = (it.seen || 0) + 1;
      me.items.push(monthItem(it));
      PL.markShown(s, it.tplId); PL.markSceneShown(s, t);
    }
    me.officeVersion = 4;
    return count;
  };

  /* ---- 取当前月的事件实例（视图与结算共用；确定性重建）---- */
  G.instances = function (s, uid) {
    var me = s.monthEvents;
    if (!me || !me.items) return [];
    var items = uid == null ? me.items : me.items.filter(function (it) { return it.uid === uid; });
    return items.map(function (it) {
      if (it.chain) {
        var chainDone = (me.done || []).filter(function (d) { return d.uid === it.uid; })[0];
        if (chainDone && chainDone.event) return Object.assign({}, chainDone.event, { done: chainDone });
        var pp = ST.svc.project && ST.svc.project.byUid(s, it.uid);
        if (!pp) return null;
        var ci = ST.svc.project.makeInstance(s, pp);
        ci.done = (me.done || []).filter(function (d) { return (d.uid || d.id) === it.uid; })[0] || null;
        return ci;
      }
      /* 选择驱动后续（2026-11-17）：办结领导关注/突发/违纪/越权/重点类事务后的下文。
       * 前缀点明「上情」（哪件事办结后有了新进展），并把原事件的当事人/
       * 事项注入 {subject}——与原事件同一个 subject，语境连续。 */
      if (it.follow) {
        var ftpl = tplById(it.tplId);
        var fw = it.fw || {};
        var subj = fw.subject || '该事项';
        /* {subject} 用原事件的当事人/事项覆盖注入（build 先填随机值再覆盖） */
        var fcopy = ftpl ? G.followTemplate(ftpl, fw, s) : null;
        if (!ST.svc.inst.authorized(s, fcopy, fw.personal ? 'personal' : 'follow')) return null;
        var fvals = Object.assign({}, fw.values || {}, { subject: subj });
        var fins = fcopy ? ST.svc.inst.build(fcopy, s, it.uid, fvals) : null;
        if (!fins) return null;
        fins.uid = it.uid; fins.follow = true; fins.required = true;
        fins.source = 'follow';   /* 来源徽章「办结后续」（SOURCE_META.follow） */
        fins.decay = false;
        if (fw.cluster) fins.cluster = fw.cluster;   /* 领域簇随原事件（标签连续） */
        var fpre = fw.businessFlow ? '【业务接续：原决定已记录，现核验第' +
          (fw.businessFlow.step + 1) + '节点；未完成项继续保留】' : fw.origin
          ? '【上情：「' + fw.origin + '」已办结' + (fw.tierName ? '（' + fw.tierName + '）' : '') + '，有了新进展】'
          : '【上情：前一件事办结后，有了新进展】';
        if (fw.root && fw.root.choice) fpre += '\n当时选择：' + fw.root.choice.text;
        if (fw.root && fw.root.values) {
          var context = [], rootVals = fw.root.values;
          ['place', 'person', 'cadre', 'dept', 'project', 'amount', 'money'].forEach(function (k) {
            if (rootVals[k] != null && context.indexOf(String(rootVals[k])) < 0) context.push(String(rootVals[k]));
          });
          if (context.length) fpre += '\n原事项记录：' + context.join('、');
        }
        if (fw.ring === 2 && fw.parent && fw.parent.choice) {
          fpre += '\n上一环「' + fw.parent.title + '」选择：' + fw.parent.choice.text;
        }
        fins.body = fpre + '\n' + (fins.body || '');
        fins.bodyFull = fins.title + '｜' + fins.body;
        fins.origin = fw.origin || '';
        fins.originUid = fw.originUid;
        fins.originTplId = fw.originTplId;
        fins.root = fw.root || null; fins.parent = fw.parent || null;
        fins.followRoute = fw.route || fw.kind;
        fins.originSubject = subj;
        fins.ring = fw.ring || 1;
        fins.done = (me.done || []).filter(function (d) { return (d.uid || d.id) === it.uid; })[0] || null;
        return fins;
      }
      if (it.derived) {
        var dtpl = tplById(it.tplId);
        if (dtpl && ST.svc.office) {
          var original = tplById(it.originTplId);
          dtpl = ST.svc.office.consequence(s, dtpl, false, original && original.ownerLine);
          var originScene = original && ST.svc.inst.effectiveTpl(original,s);
          if(it.originScene)originScene=Object.assign({},originScene,it.originScene);
          if (originScene && originScene.authoredScenarios) {
            dtpl.body='原事件的业务事实与办理边界：\n' + originScene.body + '\n本轮恶化情况：\n' + dtpl.body;
            dtpl.band=originScene.band;
            dtpl.sceneScale=originScene.sceneScale;
            dtpl.targetBands=originScene.targetBands;
            dtpl.bandGate=[originScene.band];
            dtpl.opts=dtpl.opts.map(function(o) {
              var originalOption=originScene.opts.find(function(x){return x.decide===o.decide;});
              if (!originalOption || o.decide==='improper')return o;
              return Object.assign({},o,{text:o.text+'；原业务仍须按原职责完成：'+originalOption.text,
                factResult:it.originFacts && ST.content.scenarioFill.result(it.originFacts,o.decide)});
            });
            if(it.originFacts)dtpl.caseFacts=it.originFacts;
          }
        }
        if (!ST.svc.inst.authorized(s, dtpl, 'derive')) return null;
        var dins = dtpl ? ST.svc.inst.build(dtpl, s, it.uid, { subject: it.originSubject || it.origin || '原事项' }) : null;
        if (!dins) return null;
        dins.uid = it.uid; dins.derived = true; dins.required = true;
        /* 用户 m13510：派生事件原来挂 source='incident'，于是渲染成
         * 「突发事件 · 急 · 必办」三连徽章，看起来像突发通道在刷必办——
         * 其实它是 3.5.12 的「在办事件状态升级」，走独立来源标签。 */
        dins.source = 'derive'; dins.urgency = 2; dins.decay = false;
        dins.title = (dins.title || '') + '（久拖未办，已经恶化）';
        /* 用户 m10175③：派生事件换成 derive 线模板后，要把「是谁的后账」写进正文，
         * 否则玩家看不出它跟哪件事有关（规格 :563：是原事件的状态升级）。
         * 用户 2026-11-17：正文三段式——前情（拖了几个月）→ 升级态势（按来源定制：
         * 民生成舆情、上级成督办整改、跨部门成协调破裂、本部门成内部疑难）→
         * derive 模板正文（后果处置）。让玩家看到「事情变成了什么」，而不是
         * 「同一件事多了个标签」。 */
        var escAfter = G.ESC_AFTER[it.originSource] || G.ESC_AFTER.bureau;
        dins.body = (it.origin
          ? '【前情：「' + it.origin + '」' + (it.skipMonths ? '拖了' + it.skipMonths + '个月没办' : '久拖未办') + '，如今有了下文】'
          : '这件事压了太久，') + '\n' + escAfter + '\n' + (dins.body || '');
        if (it.origin) dins.origin = it.origin;
        if (it.originSubject) dins.originSubject = it.originSubject;
        /* 把「它升级自哪一条事务」一并带出来：探针与 UI 都要能判断
         * 「原事件是不是也在同一屏」（用户 m13510 的同屏重复就是看不出这层关系）。 */
        if (it.originUid) dins.originUid = it.originUid;
        if (it.originTplId) dins.originTplId = it.originTplId;
        /* 用户 m08530⑨：恶化事件原先被砍到只剩「差/合格」两个选项，最高只能拿到
         * 合格档，对绩效不利。改为保留原模板四档、整体降一档——
         * great→good / good→pass / pass→poor / poor→poor，玩家仍能选到「良好」。 */
        var TIER_DOWN = { great: 'good', good: 'pass', pass: 'poor', poor: 'poor' };
        dins.opts = (dins.opts || []).map(function (o) {
          var nt = TIER_DOWN[o.tier] || 'poor';
          var nd = ST.svc.inst.optDelta(s, nt, dins.size, o.mods, dtpl, o.attr, {
            decide: o.decide, advance: o.advance
          });
          if(o.factResult && o.factResult.status==='pending'){nd.pol=0;nd.panelPending=true;}
          /* 恶化事件的选项文案也要带一点代价感，但不改结算数值 */
          return { tier: nt, text: o.text, decide: o.decide, advance: o.advance,
            policy: o.policy || null,
            factResult:o.factResult || null,
            mods: o.mods || {}, attr: o.attr || null, d: nd };
        });
        if (!dins.opts.length) dins.opts = [{ tier: 'poor', text: '硬着头皮收尾', mods: {}, d: {} }];
        dins.done = (me.done || []).filter(function (d) { return (d.uid || d.id) === it.uid; })[0] || null;
        return dins;
      }
      var tpl = tplById(it.tplId);
      if (!tpl || !ST.svc.inst.authorized(s, tpl, it.person ? 'personal' : it.incident ? 'incident' : it.link ? 'link' : 'daily')) {
        var archived = (me.done || []).filter(function (d) { return (d.uid || d.id) === it.uid; })[0];
        if (!archived) return null;
        return { uid: it.uid, tplId: it.tplId, title: archived.title || '已办事项',
          body: archived.text || '原决定已归档', bodyFull: (archived.title || '已办事项') + '｜' + (archived.text || ''),
          source: archived.source || (tpl && tpl.source) || 'own', cluster: tpl && tpl.cluster,
          size: tpl && tpl.size || 1,
          opts: [], done: archived, required: !!it.required, noSlot: !!it.noSlot, incident: !!it.incident };
      }
      if (it.person && ST.svc.office) tpl = ST.svc.office.consequence(s, tpl, true);
      var ins = ST.svc.inst.build(tpl, s, it.uid, it.person ? { cadre:it.person } : null);
      /* 搁置恶化进度注入（2026-11-17 用户反馈）：恶化不能只靠「易恶化」标签——
       * 拖得越久，事情本身要能看出在变。按搁置月数/恶化阈值分两档在正文追加：
       * 过半出「苗头」句并标「催」；到阈值（当月概率判定未爆）出「临爆」句并标「急」。
       * 只改显示文本与紧急度徽章，不动结算数值与任何 rng 流。 */
      var po = null;
      if (s.pool) {
        for (var pi = 0; pi < s.pool.length; pi++) {
          if (s.pool[pi].uid === it.uid) { po = s.pool[pi]; break; }
        }
      }
      if (po && (po.decay || 0) > 0 && !(po.esc > 0)) {
        var dAt = G.deriveAtOf(tpl) || G.DERIVE_AT;
        var dm = po.decay;
        /* 升级路径按来源分四类（2026-11-17 用户口径）：恶化要能看出「事情在变成什么」——
         * 民生变舆情、上级变问责、跨部门变协调破裂、本部门变内部松动。两档：
         * 过半出苗头句，到阈值（当月概率判定未爆）出临爆句。 */
        var epath = G.escPathOf(ins.source);
        if (dm >= dAt) {
          ins.body = (ins.body || '') + '\n' + epath.full.replace(/\{dm\}/g, dm);
          ins.urgency = Math.max(ins.urgency || 0, 2);
        } else if (dm * 2 >= dAt) {
          ins.body = (ins.body || '') + '\n' + epath.half.replace(/\{dm\}/g, dm);
          ins.urgency = Math.max(ins.urgency || 0, 1);
        }
        ins.escProg = dm;
        ins.escAt = dAt;
        ins.escPath = epath.label;
      }
      /* 3.1.3 关键人物·落马注入事件：cadre 槽指名到人（it.person 存的是本局关系人姓名） */
      if (it.person) {
        ins.personal = true;
      }
      /* 联动环：把链名与协办机关带到实例上（界面「协办：××」徽章，3.5.16 协办列） */
      if (it.link && ST.svc.linkage) {
        var LKN = ST.svc.linkage.LINKAGE_MAP[it.link.linkId];
        ins.link = it.link;
        if (LKN) { ins.linkName = LKN.name; ins.assists = LKN.assists || []; }
      }
      if (it.incident) { ins.incident = true; ins.required = true; ins.noSlot = true; ins.source = 'incident'; ins.urgency = 2; }
      ins.done = (me.done || []).filter(function (d) { return (d.uid || d.id) === it.uid; })[0] || null;
      return ins;
    }).filter(Boolean);
  };

  G.byUid = function (s, uid) {
    if (uid == null) return null;
    var arr = G.instances(s, uid);
    for (var i = 0; i < arr.length; i++) if (arr[i].uid === uid) return arr[i];
    return null;
  };

  /* ---- 记「办成了」：写 done + 模板出池计数 ---- */
  G.markDone = function (s, uid, optIdx, pending) {
    var me = s.monthEvents;
    if (!me) return null;
    var it = null, i;
    for (i = 0; i < me.items.length; i++) if (me.items[i].uid === uid) it = me.items[i];
    if (!it) return null;
    if (me.done.some(function (d) { return (d.uid || d.id) === uid; })) return null;
    var ins = G.byUid(s, uid);
    if (!ins) return null;
    var opt = ins.opts[optIdx] || ins.opts[0];
    var rec = {
      uid: uid, tplId: it.tplId, opt: optIdx,
      tier: opt.tier, text: opt.text,
      decide: opt.decide || ST.svc.inst.decisionKey(opt.tier, opt),
      advance: opt.advance === true,
      title: ins.title, d: opt.d,
      consequence: opt.d && opt.d.discipline && opt.d.discipline.consequence
        ? ST.svc.punish.consequenceNote(opt.d.discipline.consequence) : '',
      ownerScope: ST.svc.project && ST.svc.project.scopeOf(s.post),
      ownerPlace: (ST.svc.project && ST.svc.project.placeOf(s.post)) || '',
      required: !!(it.required || ins.required),
      source: ins.source || null,
      noSlot: !!it.noSlot
    };
    me.done.push(rec);
    /* 联动链：这一环以什么档位、在哪个月办结，决定下一环是否放行（3.5.16） */
    if (it.link && ST.svc.linkage) {
      ST.svc.linkage.note(s, it.link.nodeId, it.link.linkId, rec);
    }
    if (!it.chain) ST.svc.pool.markPlayed(s, it.tplId);
    /* 用户 m13510：衍生事件办完 → 原事件解除「让位」，decay 从零重新计
     * （DERIVE_MAX_PER_ITEM 已保证同一件事不会再演化第二次）。 */
    if (it.derived && it.originUid && s.pool) {
      s.pool.forEach(function (x) {
        if (x.uid === it.originUid) { x.esc = 0; x.decay = 0; return; }
        /* 派生时连同模板兄弟实例一并压住（见上），办完一起放开 */
        if (it.originTplId && x.tplId === it.originTplId) x.esc = 0;
      });
    }
    /* 3.5.12 出池第一条：被办理并结算 → 移出事务池 */
    if (s.pool) {
      s.pool = s.pool.filter(function (x) { return x.uid !== uid; });
    }

    G.queueFollow(s, it, ins, opt, rec);

    /* 项目链：阶段结算走 chain.stagePol，不走日常 attrDelta（见 chain.js）。
     * opt 一并传入：选项上的 next 分支键由 settle 记进 p.settled，
     * 下一阶段据此取「稳妥线/冒进线」变体（2026-11-17 选择驱动分支）。 */
    if (it.chain && ST.svc.project) {
      rec.event = ins;
      var r = ST.svc.project.settle(s, uid, opt.tier, opt);
      if (r) {
        rec.pol = r.pol; rec.projectId = r.project.id; rec.projectDone = r.project.done;
        /* 政绩已由 project.settle 入账（3.5.17 阶段结算），此处务必清零，
         * 否则 apply.delta → addPol('事件结算') 会再记一遍 → f₂ 长期饱和 */
        rec.d = Object.assign({}, rec.d, { pol: 0 });
        rec.polNote = '项目链·已结算';
      }
    }
    /* 只有明确批准实施的主官选项才创建项目，容量不足时保存为待建设排期。 */
    if (!(pending && pending.meeting) && opt.startProject && opt.startProject.approved && ins.role === 'M' && ins.scope !== 'internal' &&
        (!ST.svc.office || !ST.svc.office.describe(s).committee) &&
        rec.decide !== 'procedural' && rec.decide !== 'improper' && !it.chain && !it.follow && ST.svc.project) {
      var name = opt.startProject.name || (ins.values && (ins.values.subject || ins.values.project)) || '重点项目';
      if (!/项目|工程|园区|片区/.test(name)) name += '项目';
      var pj = ST.svc.project.start(s, {
        name: (ins.values && ins.values.place ? ins.values.place : '') + name,
        size: opt.startProject.size || (ins.size >= 2 ? 2.0 : 1.5),
        line: ins.line, cluster: opt.startProject.cluster || ins.cluster, place: ins.values && ins.values.place,
        typeKey:opt.startProject.typeKey,range:rec.text,
        approved: true, tier: rec.tier, next: opt.startProject.next,
        origin: { uid: uid, tplId: it.tplId, title: ins.title, choice: rec.text }
      });
      rec.startProject = pj.id;
    }
    var project = rec.projectId && ST.svc.project
      ? (s.projects || []).filter(function (p) { return p.id === rec.projectId; })[0] : null;
    rec.outcome = rec.flowOutcome || (rec.startProject ? ((s.projects || []).filter(function (p) { return p.id === rec.startProject; })[0].scheduled
      ? '已批准立项，待建设排期' : '已批准立项，进入建设安排')
      : project ? project.done ? '项目已完成' : project.blocked ? '本阶段条件未齐，待继续核验' : '本阶段已推进，后续按期接续'
      : rec.followRoute ? '已记录决定，后续待核对落实'
      : rec.decide === 'procedural' ? '已按所选程序处理，未宣称实施完成'
      : rec.decide === 'tradeoff' ? '已按所选范围办理，取舍计入年度考核'
      : rec.decide === 'improper' ? '行为与影响已留档，责任线索保留'
      : '已按所选方案办理，结果计入年度考核');
    var parentUid = it.fw && it.fw.parent && it.fw.parent.uid;
    var rootUid = it.fw && it.fw.originUid;
    if (parentUid || rootUid) (s.cvLog || []).forEach(function (c) {
      if (c.uid === (parentUid || rootUid)) {
        c.nextUid = uid; c.outcome = '后续已于第' + s.date.y + '年' + s.date.m + '月处理，决定记录保留';
      }
    });
    (s.cvLog = s.cvLog || []).push({
      uid: uid, tplId: it.tplId, y: s.date.y, m: s.date.m,
      kind: it.incident ? '突发' : it.follow ? '后续' : '办事',
      title: ins.title, body: rec.text, decide: rec.decide,
      ownerScope: rec.ownerScope, ownerPlace: rec.ownerPlace,
      parentUid: parentUid || rootUid || '', projectId: rec.startProject || rec.projectId || '',
      outcome: rec.outcome
    });
    if (ST.svc.office) ST.svc.office.note(s, ins, rec);
    return rec;
  };

  /* 手动、自动与跑批共用同一结算入口；markDone 保留为兼容的记账原语。 */
  G.resolve = function (s, uid, optIdx, meetingAction) {
    if (s.over) return null;
    var item = ((s.monthEvents && s.monthEvents.items) || []).filter(function (it) { return it.uid === uid; })[0];
    if (!item || (!item.noSlot && G.slotsLeft(s) <= 0)) return null;
    if (!item.required && !item.chain && !item.follow && !item.derived &&
        G.instances(s).some(function (ins) { return ins.required && !ins.done; })) return null;
    var ins = G.byUid(s, uid), opt = ins && ins.opts[optIdx];
    if (!opt || !Number.isInteger(optIdx)) return null;
    var pending = ST.svc.decision ? ST.svc.decision.before(s, item, ins, opt, meetingAction) : { d: opt.d };
    if (!pending) return null;
    var before = {
      attrs: Object.assign({}, s.attrs), panels: Object.assign({}, s.panels),
      money: s.money || 0, review: s.reviewRisk || 0
    };
    var rec = G.markDone(s, uid, optIdx, pending);
    if (!rec) return null;
    /* 项目阶段结算已经在 markDone 内入账；保留其清零政绩后的 Δ。 */
    if (!item.chain) rec.d = pending.d;
    if (rec.startProject && ST.svc.project) {
      var approved = (s.projects || []).filter(function (p) { return p.id === rec.startProject; })[0];
      rec.pol = ST.svc.project.creditApproval(s, approved, rec);
      rec.polNote = '项目链·立项';
      rec.d = Object.assign({}, rec.d, { pol: 0 });
    }
    if (ST.svc.apply) ST.svc.apply.delta(s, rec.d, { tier: rec.tier, text: rec.text, uid: uid, polNote: ins.title });
    if (ST.svc.decision) ST.svc.decision.after(s, item, ins, opt, rec, pending);
    if (opt.factResult) {
      rec.factResult = JSON.parse(JSON.stringify(opt.factResult));
      rec.caseFacts = Object.assign({},ins.values.caseFacts);
      var factOutcome = ST.content.scenarioFill.outcome(rec.factResult);
      if (!rec.authority) rec.outcome = factOutcome;
      else if (rec.factResult.status !== 'verified' && rec.outcome.indexOf(factOutcome) < 0)
        rec.outcome += '；' + factOutcome;
    }
    if (rec.consequence) rec.outcome += '；' + rec.consequence;
    var effects = { attrs: {}, panels: {}, cash: (s.money || 0) - before.money,
      review: (s.reviewRisk || 0) - before.review };
    ['rep', 'sub', 'net', 'pol', 'risk', 'health'].forEach(function (k) {
      var v = Math.round(((s.attrs[k] || 0) - (before.attrs[k] || 0)) * 100) / 100;
      if (v) effects.attrs[k] = v;
    });
    ['gdp', 'budget', 'env', 'debt'].forEach(function (k) {
      var v = Math.round(((s.panels[k] || 0) - (before.panels[k] || 0)) * 100000) / 100000;
      if (v) effects.panels[k] = v;
    });
    rec.effects = effects;
    var cv = s.cvLog[s.cvLog.length - 1];
    cv.outcome = rec.outcome;
    cv.effects = effects;
    if (rec.factResult) { cv.factResult = rec.factResult; cv.caseFacts = rec.caseFacts; }
    if (rec.d.discipline) cv.discipline = Object.assign({}, rec.d.discipline);
    return rec;
  };
  G.slotsLeft = function (s) {
    var me = s.monthEvents;
    if (!me) return 4;
    /* 每月固定办 4 件是硬规则（八选四）；必办事件照常占名额，只是必须先办
     * （用户 m06307 纠正：置灰是为了保证优先级，不是让必办不占名额）。
     * 但突发事件（3.5.1 第 2 类）按文档「不占用日常事务名额」，
     * 带 noSlot 标记的那条不计入 4 件。 */
    var used = (me.done || []).filter(function (d) { return !d.noSlot; }).length;
    return Math.max(0, 4 - used);
  };

  ST.svc = ST.svc || {};
  ST.svc.gen = G;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
