/* ============================================================================
 * L2-services/generate.js —— 月初投放（M2-3 的下半）
 * ----------------------------------------------------------------------------
 * 每月月初做三件事：
 *   1. 结算上月未办项 → 记「放一放」次数（evSkip+1），供下月加权出池
 *   2. 从可推池里抽 6 张（POOL.draw）
 *   3. 给 6 张分配 uid 并落进 s.monthEvents（**只存 {uid,tplId}，不存实例**）
 *
 * 事件实例由 L4 视图按 (tplId, uid) 现算重建（ST.svc.inst.build），
 * 这是存档能保持 4KB 级的关键（DEV-PLAN §5）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var G = {};
  G.SLOTS = 6;          // 一月六件事（六选三）

  function list() { return (ST.content && ST.content.templates) || []; }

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
    var SK = EF.skip, all = list(), trace = [];
    var byId = {};
    all.forEach(function (t) { byId[t.id] = t; });

    var led = s.skipLedger = s.skipLedger || {};
    var hits = {};                       /* source → 触发次数 */
    skipped.forEach(function (it) {
      var t = byId[it.tplId] || {};
      var src = t.source || 'bureau';
      var sz = (typeof t.size === 'number' && t.size > 0) ? t.size : 1;
      var v = (led[src] || 0) + sz;
      /* 一次跳过很多时可能连跨多档，逐档计数（每档代价递增） */
      while (v >= SK.acc) { v -= SK.acc; hits[src] = (hits[src] || 0) + 1; }
      led[src] = v;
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
    s._lastSkipLog = [];
    s._lastSkipTrace = trace;
    return [];
  };

  /* ---- 内务／外务按职级配额分两路抽 ----
   * 职级越低，日常越是「部门自己的事」：
   *   科员 5 内务 / 1 外务、科级 4/2、处级 3/3、厅级 2/4、省部 1/5
   * 3.5.10 的示范全是外务，但玩家 80% 的时间其实在写材料、对表、盖公章。 */
  G.innerRatio = function (lv) {
    if (lv <= 1) return 5 / 6;
    if (lv <= 3) return 4 / 6;
    if (lv <= 5) return 3 / 6;
    if (lv <= 7) return 2 / 6;
    return 1 / 6;
  };

  function drawByScope(s, n) {
    var all = list();
    /* 本线模板（P0325）：内务配额只能从「本部门口」的内务里取。
     * 法院/检察院/监察院这类条线暂无内务模板时，宁可不给内务，
     * 也不能退回 dept 通用线的内务（那会串味成「收文积压」）。 */
    var line = ST.svc.inst.lineOf(s);
    /* 突发事件不进日常池：3.5.1 里它不是「日常事务」的一种，
     * 走 yearly 独立通道（G.dueIncident），否则每月都撞上突发事件 */
    var mine = all.filter(function (t) {
      return (t.line || 'gov') === line && t.source !== 'incident';
    });
    /* 用户 m10175②：本线无模板时**不许退全库**（那会把财政局的预算事务推给
     * 市场监管局）。只准退到 dept 通用部门线，再退 gov。 */
    var scopePool = mine;
    if (!scopePool.length) {
      scopePool = all.filter(function (t) {
        return t.source !== 'incident' && (t.line || 'gov') === 'dept';
      });
    }
    if (!scopePool.length) {
      scopePool = all.filter(function (t) {
        return t.source !== 'incident' && (t.line || 'gov') === 'gov';
      });
    }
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
    /* 用户 2026-11-10：内务/外务两路各自限了同源上限，但合并后仍可能清一色
     * 「上级下发」（截图实证 6/6）。这里做一次全局再平衡：单来源超过一半就
     * 用同条线里其它来源的模板替换，尽量保持原来那条的内务/外务归属。 */
    return rebalanceSources(a.concat(b).slice(0, n), scopePool, n);
  }

  /* 合并后按来源再平衡：cap = 半数。只换来源，不动条线与档次。 */
  function rebalanceSources(picks, scopePool, n) {
    var cap = Math.max(1, Math.ceil(n / 2));
    var used = {}, chosen = {};
    picks.forEach(function (t) {
      var k = t.source || 'bureau';
      used[k] = (used[k] || 0) + 1;
      chosen[t.id] = 1;
    });
    for (var i = 0; i < picks.length; i++) {
      var cur = picks[i], ck = cur.source || 'bureau';
      if ((used[ck] || 0) <= cap) continue;
      var curScope = (cur.scope || 'external');
      /* 候选：未选中、来源不同且该来源未到上限；同内务/外务归属优先 */
      var alt = null, bestRank = 99;
      scopePool.forEach(function (t) {
        if (chosen[t.id] || t.source === 'incident') return;
        var k = t.source || 'bureau';
        if (k === ck || (used[k] || 0) >= cap) return;
        var rank = ((t.scope || 'external') === curScope) ? 0 : 1;
        if (rank < bestRank) { bestRank = rank; alt = t; }
      });
      if (!alt) continue;                      /* 实在换不动就保留原样，不饿腹 */
      used[ck]--;
      chosen[cur.id] = 0;
      picks[i] = alt;
      chosen[alt.id] = 1;
      var ak = alt.source || 'bureau';
      used[ak] = (used[ak] || 0) + 1;
    }
    return picks;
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
   * 不设按龄淘汰。池体量按 3.5.5 的 target≈29 滚动维持，低于 θ=12 才补。
   * 池里只存 {uid, tplId, born, decay}，实例仍然现算，存档依旧很小。
   * ===================================================================== */
  G.MAX_PER_TPL = 2;      // 同模板在池内最多 2 个实例（用户 m03324）
  /* 3.5.12 原文只说「搁置累积恶化值，超阈值即生成衍生 …**可能**强制占用一次
   * 处理名额」，没给具体月数。旧值 4 个月＝池里任何一件「见过但没轮到办」的
   * 事务过 4 个月就恶化，而 29 条池每月只出 3 条，于是几乎每月都冒必办
   * （用户 m13510「必做的事件出现频率很高」）。改成 10 个月：只有真正被反复
   * 跳过、跨了年的陈账才升级。 */
  G.DERIVE_AT = 10;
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
  G.SKIP_COOL = 2;        // 被放一放的事件冷却 2 个月，不立刻重现（用户 m04928）
  /* 具体事件（fp）跨月冷却：同一模板换槽位可以再演（模板≠具体事件，
   * 用户 m18422），但同一个具体事件（六槽位指纹全同）不许短期内重现——
   * 这正是「一模一样的重复感」的根。3 个月与模板冷却解耦，薄条线降模板
   * 冷却也破不了这条底线。 */
  G.FP_COOL = 3;
  G.THETA = 12;          // 可推送下限（3.5.5：P×2）
  G.TARGET = 29;         // 补足目标（3.5.5：P×3×R）
  /* 3.5.1 / P0187：突发事件以年为周期随机触发，每年最多 3 次，
   * 独立于日常事务，不占用每月 3 件的处理名额；也不计入 3.5.5 的生成量。
   * 用户 m03474：3 次是硬上限，不是常态——见 G.incidentMonths 的权重与月间隔。 */
  G.INCIDENT_MAX = 3;
  /* 年内两次突发的最小月间隔：1＝允许连着两个月（观感就是「怎么又来一件」） */
  G.INCIDENT_GAP = 2;

  function tplById(id) {
    var all = list();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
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
  G.pickDerive = function (s, uid) {
    if (!ST.svc.inst) return null;
    var pool = list().filter(function (t) { return (t.line || 'gov') === 'derive'; });
    if (!pool.length) return null;
    var role = ST.svc.inst.roleOf(s), gate = ST.svc.inst.gateOf(s.lv || 0);
    var fit = pool.filter(function (t) {
      if ((t.roles || []).indexOf(role) < 0) return false;
      return gate.indexOf(t.phase) >= 0;
    });
    if (!fit.length) {
      /* 科员头几个月可能一张都不合：放宽到「阶段不超过当前上限」 */
      var mx = gate.length ? Math.max.apply(null, gate) : 7;
      fit = pool.filter(function (t) { return (t.phase || 1) <= mx; });
    }
    if (!fit.length) fit = pool;
    var P = ST.svc.pool;
    /* 用户 m10175④：派生事件也是「本月端上台面的一件事」，同样受跨月冷却约束。
     * 原实现只看 lastSeen 排序、没有硬过滤——derive 线只有 19 张、合当前角色/
     * 阶段闸门的更少，一旦候选不足就回落到全量，同一条派生连着几个月出现。
     * 这里改成硬判：上月刚露过面的直接排除，排到没有就本月不派生。 */
    if (P && P.wasLast) {
      var noLast = fit.filter(function (t) { return !P.wasLast(s, t.id); });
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
    /* 注意：事务已在池里，就不再受「模板玩过次数」限制——
     * maxPlays 管的是「要不要再生成一条新事务」，不是「已在池里的能不能推」。 */
    var role = ST.svc.inst.roleOf(s), gate = ST.svc.inst.gateOf(s.lv || 0);
    if ((t.roles || []).indexOf(role) < 0) return false;
    if (gate.indexOf(t.phase) < 0) return false;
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
    for (var i = 0; i < p.length; i++) if (!p[i].inMonth && pushableOne(s, p[i])) n++;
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
    /* 用户 m10955③：补池也要按「本部门专业事务优先」分配配额——
     * 只靠抽签，dept/gov 通用线模板数（44+）远多于任何一条专业线（6~10），
     * 池子必然被通用事务占满，每月端出来的自然全是收文、归档、报销。 */
    var myLine = ST.svc.inst.lineOf(s);
    /* 用户 2026-11-10：补池还要留来源配额 —— 薄条线（如组织部 16 条里 14 条
     * 是「上级下发」）在 MAX_PER_TPL=2 下会被 bureau 两条两条地占满整池，
     * people/cross 连进池的机会都没有，最后每月六张清一色上级下发。
     * 先按 40% 给非 bureau 留位（有货才留），再补其余。 */
    function nonBureauOf(arr) { return arr.filter(function (t) { return (t.source || 'bureau') !== 'bureau'; }); }
    var needNonB = Math.ceil(need * 0.4);
    var curNonB = s.pool.filter(function (it) {
      var t = tplById(it.tplId); return t && (t.source || 'bureau') !== 'bureau';
    }).length;
    var reserveNonB = Math.max(0, Math.min(needNonB, needNonB - curNonB));

    var picks = [];
    if (reserveNonB > 0) {
      var nCand = nonBureauOf(src);
      if (!nCand.length) nCand = nonBureauOf(cand);
      if (nCand.length) picks = ST.svc.pool.draw(s, reserveNonB, nCand);
    }
    var needRest = need - picks.length;
    if (needRest > 0) {
      var takenIds = {};
      picks.forEach(function (t) { takenIds[t.id] = 1; });
      var restSrc = src.filter(function (t) { return !takenIds[t.id]; });
      if (!restSrc.length) restSrc = cand.filter(function (t) { return !takenIds[t.id]; });
      var restPicks;
      if (myLine === 'dept' || myLine === 'gov') {
        restPicks = ST.svc.pool.draw(s, needRest, restSrc);
      } else {
        var ownSrc = restSrc.filter(function (t) { return (t.line || 'gov') === myLine; });
        var genSrc = restSrc.filter(function (t) { return (t.line || 'gov') !== myLine; });
        var ownWant = Math.min(needRest, Math.max(1, Math.ceil(needRest * 0.7)));
        restPicks = ownSrc.length ? ST.svc.pool.draw(s, ownWant, ownSrc) : [];
        if (restPicks.length < needRest && genSrc.length) {
          restPicks = restPicks.concat(ST.svc.pool.draw(s, needRest - restPicks.length, genSrc));
        }
      }
      picks = picks.concat(restPicks);
    }
    var added = 0;
    var seenFp = {};
    var byTpl = {};
    s.pool.forEach(function (it) {
      if (it.fp) seenFp[it.fp] = 1;
      byTpl[it.tplId] = (byTpl[it.tplId] || 0) + 1;
    });
    picks.forEach(function (t) {
      if ((byTpl[t.id] || 0) >= G.MAX_PER_TPL) return;   // 同模板池内最多 N 个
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
        var vals = ST.svc.inst.slotVals(t, s, uid);
        /* 用户 m08530②：同一件事出了两次。根因是当事人姓名进了指纹——
         * 「小诊所来续许可证」换个人名就成了另一件事，两张卡并排出现。
         * 姓名只是经办人替换位，不改变事情本身，故不计入指纹。 */
        raw = fpParts(t, vals);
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
      s.pool.push({ uid: uid, tplId: t.id, fp: fp, born: { y: s.date.y, m: s.date.m }, decay: 0 });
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
    var line = ST.svc.inst.lineOf(s);
    s.pool = s.pool.filter(function (it) {
      var t = tplById(it.tplId);
      if (!t) return false;
      return (t.line || 'gov') === line;
    });
    return before - s.pool.length;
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
      var line = ST.svc.inst.lineOf(s);
      var all = (ST.content && ST.content.all) ? ST.content.all() : [];
      ST.svc.inst.pickable(s, all).forEach(function (t) {
        if ((t.line || 'gov') === line) n++;
      });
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
        if (it.esc > 0) return false;   /* 原始事件在办期间让位给它的衍生事件 */
        if (!pushableOne(s, it)) return false;
        if (strict && PL && PL.inCool && PL.inCool(s, it.tplId, COOLN)) return false;
        /* 硬底线：同一模板不许连出两个月 —— 严格/放宽两遍都判，
         * 否则薄条线把冷却降到 1 之后，上月刚露面的又会被推回来（实测 12 次）。 */
        if (PL && PL.wasLast && PL.wasLast(s, it.tplId)) return false;
        /* 用户 m18422：具体事件（fp）冷却——同一模板换槽位可以再演，
         * 但同一个具体事件（六槽位指纹全同）不许短期内重现。
         * 严格/放宽两遍都判；仅在「上月刚出过」这条底线之外再加一层。 */
        if (PL && PL.fpInCool && it.fp && PL.fpInCool(s, it.fp, G.FP_COOL)) return false;
        return true;
      });
    }
    function weigh(cand, want) {
      var out = [];
      cand = cand.slice();
      while (out.length < want && cand.length) {
        var total = 0, w = [];
        for (var i = 0; i < cand.length; i++) {
          var ww = (1 + cand[i].decay * 0.6) / (1 + 0.15 * cand[i].decay);
          w.push(ww); total += ww;
        }
        var x = r.next() * total, k = 0;
        for (k = 0; k < cand.length; k++) { x -= w[k]; if (x <= 0) break; }
        if (k >= cand.length) k = cand.length - 1;
        var picked = cand[k];
        out.push(picked);
        cand.splice(k, 1);
        /* 同月不出现同一模板两次：两个不同实例、不同部门，观感上仍是「同一件事」 */
        for (var j = cand.length - 1; j >= 0; j--) if (cand[j].tplId === picked.tplId) cand.splice(j, 1);
      }
      return out;
    }
    var out = weigh(cands(true), n);
    if (out.length < n) {
      var used = {};
      out.forEach(function (it) { used[it.uid] = 1; });
      var more = cands(false).filter(function (it) { return !used[it.uid]; });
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
        return !it.inMonth && !it.esc && pushableOne(s, it);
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
    /* 用户 2026-11-10：来源再平衡统一放在最终清单上（见下方 G.monthly 末尾）。
     * 这里不再单独压一次——派生/链节点/名额兜底都在本函数之后才并入，
     * 提前做会被后续补位冲掉。 */
    return out;
  }

  /* 来源再平衡（最终清单版）：用户 2026-11-10。
   * 内容库 bureau 737 条 vs people 139 / cross 81 / key 62，池子天然被「上级下发」
   * 占满（实测 6/6 全是上级下发）。这里在最终 6 件上压一次：单来源最多占一半，
   * 超出就用池里别的来源的可推条目替换。
   * 只换**普通日常件**：必办（required）、突发（incident）、链节点（chain/link）、
   * 派生（derived）都是规则层认定必须出现的，不参与替换，也不动结算。 */
  function rebalanceFinalItems(s, items, n) {
    var cap = Math.max(1, Math.ceil(n / 2));
    function srcOf(it) {
      if (!it) return '';
      if (it.incident) return 'incident';
      if (it.chain || it.link || it.derived || it.required) return '__lock';
      var t = tplById(it.tplId);
      return (t && t.source) || 'bureau';
    }
    /* 统计「可替换」的来源 */
    var used = {}, chosen = {}, haveTpl = {};
    items.forEach(function (it) {
      var k = srcOf(it);
      if (k === '__lock' || !k) return;   /* 锁定项不计数、不替换 */
      used[k] = (used[k] || 0) + 1;
      chosen[it.uid] = 1;
    });
    items.forEach(function (it) { if (it && it.tplId) haveTpl[it.tplId] = 1; });
    var PL = ST.svc.pool;
    var COOLN = coolOf(s);
    function usable(it) {
      if (!it || chosen[it.uid] || it.inMonth || it.cool > 0 || it.esc > 0) return false;
      if (haveTpl[it.tplId]) return false;       /* 同月同模板只留一张 */
      if (!pushableOne(s, it)) return false;
      if (PL && PL.inCool && PL.inCool(s, it.tplId, COOLN)) return false;
      if (PL && PL.wasLast && PL.wasLast(s, it.tplId)) return false;
      if (PL && PL.fpInCool && it.fp && PL.fpInCool(s, it.fp, G.FP_COOL)) return false;
      return true;
    }
    var spare = (s.pool || []).filter(usable);
    /* 用户 2026-11-10：替补不够时从全库借调 people / cross。
     * 判断标准是**缺额**而不是「有两种来源就算」：
     * 薄条线（npc 19 条里 14 条 bureau）池里常只剩 1 条 people，
     * 缺额可能有 3 条，必须补足才压得住。
     * people/cross 讲的是「群众来办事」「兄弟单位转交」，不绑定具体部门业务，
     * 换到任何条线都不算「穿错制服」；bureau 类不借（那才是本线专属业务）。 */
    function nonBureauSpares(arr) {
      return arr.filter(function (x) {
        var t = tplById(x.tplId);
        return t && t.source !== 'bureau';
      });
    }
    var excess = 0;
    Object.keys(used).forEach(function (k) {
      excess = Math.max(excess, (used[k] || 0) - cap);
    });
    if (excess > 0 && nonBureauSpares(spare).length < excess) {
      var borrow = ST.svc.inst.pickable(s, list().filter(function (t) {
        return t.source === 'people' || t.source === 'cross';
      })).filter(function (t) {
        if (haveTpl[t.id]) return false;
        if (PL && PL.inCool && PL.inCool(s, t.id, Math.max(1, COOLN - 1))) return false;
        return true;
      });
      borrow.forEach(function (t) {
        spare.push({ uid: 'bw' + t.id, tplId: t.id, _borrow: true });
      });
    }
    for (var i = 0; i < items.length; i++) {
      var it = items[i], ck = srcOf(it);
      if (ck === '__lock' || !ck) continue;
      if ((used[ck] || 0) <= cap) continue;
      var alt = null;
      for (var j = 0; j < spare.length; j++) {
        var cand = spare[j];
        var k = (tplById(cand.tplId) || {}).source || 'bureau';
        if (k === ck || (used[k] || 0) >= cap) continue;
        alt = cand;
        spare.splice(j, 1);
        break;
      }
      if (!alt) continue;                        /* 换不动就保留原样，不饿腹 */
      used[ck]--;
      chosen[it.uid] = 0;
      delete haveTpl[it.tplId];
      /* 原条目留在池里（没上台面），新条目上台面 */
      var orig = (s.pool || []).filter(function (x) { return x.uid === it.uid; })[0];
      if (orig) {
        orig.inMonth = false;
        if (orig.seen) orig.seen = Math.max(0, orig.seen - 1);
        if (orig.decay) orig.decay = Math.max(0, orig.decay - 1);
      }
      alt.inMonth = true;
      alt.seen = (alt.seen || 0) + 1;
      items[i] = { uid: alt.uid, tplId: alt.tplId };
      chosen[alt.uid] = 1;
      haveTpl[alt.tplId] = 1;
      var ak = (tplById(alt.tplId) || {}).source || 'bureau';
      used[ak] = (used[ak] || 0) + 1;
    }
    return items;
  }

  /* 无槽位模板登记：fp 是 hash，判不出槽位空不空，只能在建条目时看模板本身。
   * 注意不能拿「六个 fp 槽位都空」当判据——只带 {person}/{cadre} 的模板六个槽位
   * 也全空，但它们换个人名就是另一件事（m08530②：姓名不计入指纹），若按无槽位
   * 处理就会把这类正常模板也锁成一局一次，反而又制造重复。
   * 用户 m22263：「一模一样的同一件事」只发生在**完全没有占位符**的模板上。 */
  /* 模板正文里真正用到的占位符种类（`{place}`/`{days}`…）。
   * 只认标题/正文/选项里出现过的 —— `slots` 里声明了但正文没用的（dept 线大量如此）
   * 不算「会变化」，否则同一个模板每次都能算出一个新指纹，冷却与一局一次形同虚设。 */
  function usedKinds(t) {
    var ks = {};
    if (!t) return ks;
    var txt = String(t.title || '') + String(t.body || '') + JSON.stringify(t.opts || '');
    var re = /\{([a-zA-Z]+)\}/g, m;
    while ((m = re.exec(txt))) ks[m[1]] = 1;
    return ks;
  }
  function tplNoSlot(t) { return !Object.keys(usedKinds(t)).length; }
  /* 指纹的六个字段也只取「正文真用到」的那些 —— 未使用则留空，模板之间不再互相错判。 */
  function fpParts(t, vals) {
    vals = vals || {};
    var ks = usedKinds(t);
    return [
      t.id,
      ks.place ? (vals.place || '') : '',
      ks.refplace ? (vals.refplace || '') : '',
      (ks.external || ks.dept || ks.unit || ks.subunit) ? (vals.external || '') : '',
      (ks.subject || ks.matter || ks.project || ks.cadre || ks.person) ? (vals.subject || '') : '',
      ks.money ? (vals.money || '') : '',
      (ks.deadline || ks.months) ? (vals.deadline || '') : '',
      ks.days ? (vals.days || '') : ''
    ].join('|');
  }
  function markNoSlot(s, fp, t) {
    if (!fp || !tplNoSlot(t)) return;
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
    G.settleSkips(s);

    var PRJ = ST.svc.project;
    var due = PRJ ? PRJ.due(s) : null;
    /* 用户 m08530③：关联/衍生事件是「日常事务处理结果的延续」，与日常事务同属
     * 一张月度清单，**合计 6 件**——不是在 6 件之外再叠一批（那样会出 7~8 件）。
     * 故先数派生（至多 SLOTS-(到期链节点?1:0)-1，至少留 1 件日常），
     * 再按剩余名额抽日常。派生事项 required，排在最前面。
     * 上限：3.5.12 只说「可能强制占用**一次**处理名额」→ 每月至多 1 件必办
     * （G.DERIVE_PER_MONTH），不再 min(3, …)。 */
    var derived = [];
    var capDerive = Math.min(G.DERIVE_PER_MONTH, Math.max(1, G.SLOTS - (due ? 1 : 0) - 1));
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
      if ((it.decay || 0) >= G.DERIVE_AT) {
        /* 原事件的标题要带进派生项：衍生事件的开头得说清「这是哪件事的后账」 */
        var oTpl = tplById(it.tplId);
        var oTitle = '';
        if (oTpl) {
          var oIns = ST.svc.inst.build(oTpl, s, it.uid);
          oTitle = (oIns && oIns.title) || '';
        }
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
        var dtpl = G.pickDerive(s, duid);
        if (!dtpl) {
          it.decay = G.DERIVE_AT;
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
          originUid: it.uid
        });
      }
    });
    /* 链节点占一个位置（3.5.17 硬约束二：占当月三件名额之一，不进六件自选） */
    var nDraw = G.SLOTS - derived.length - (due ? 1 : 0);
    if (nDraw < 1) nDraw = 1;
    /* 联动链（3.5.16 长链路设计，用户 m2071：联动是事件设计的思路，不是社交）：
     * 先定这个月放不放一环；放了就从日常抽牌里预留一个位置（合计仍是 6 件，
     * 不占突发通道）。链首按月度概率开链；后继环要前驱以指定档办结且隔够 GAP。
     * 与派生/项目链同理绕过线闸门——这件事本来就该跨部门跨角色地找到玩家。 */
    var lkNode = null, LK = ST.svc.linkage;
    if (LK) {
      lkNode = LK.nextFor(s);
      if (lkNode) nDraw = Math.max(1, nDraw - 1);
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
      var usedTpl = {};
      poolPicks.forEach(function (it) { usedTpl[it.tplId] = 1; });
      var needN = nDraw - poolPicks.length;
      var PLx = ST.svc.pool;
      var coolFn = (PLx && PLx.inCool) ? function (t) { return PLx.inCool(s, t.id, coolOf(s)); } : function () { return false; };
      /* 现生成这一路也必须过冷却（用户 m10175④）：否则池子空/薄时会立刻把上月
       * 刚露过面的模板重新塞回来，观感还是「同一件事连出几个月」。 */
      var lastFn = (PLx && PLx.wasLast) ? function (t) { return PLx.wasLast(s, t.id); } : function () { return false; };
      var extraAll = (drawByScope(s, needN + 8) || []).filter(function (t) { return t && !usedTpl[t.id]; });
      /* 现生成这条路也要过 fp 冷却（用户 m18422）：先挑具体事件也在冷却期外
       * 的；不够才退而求其次。6 件必须保障优先于去重，但能避就避。 */
      function fpOfT(t, uid) {
        var fp2 = '';
        try {
          var v2 = ST.svc.inst.slotVals(t, s, uid);
          var raw2 = fpParts(t, v2);
          markNoSlot(s, ST.svc.rng.hash(raw2), t);
          fp2 = ST.svc.rng.hash(raw2);
        } catch (e) { fp2 = t.id + '#' + uid; }
        return fp2;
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
        var fp2 = fpOfT(t, uid);
        var rec = { t: t, uid: uid, fp2: fp2 };
        buckets[fpTier(s, fp2)].push(rec);
      });
      var extra = buckets[0];
      var ordered = buckets[0].concat(buckets[1], buckets[2]);
      if (extra.length < needN) {
        ordered.forEach(function (e) {
          if (extra.length >= needN) return;
          if (buckets[0].indexOf(e) >= 0) return;
          if (lastFn(e.t)) return;
          extra.push(e);
        });
      }
      extra.slice(0, needN).forEach(function (e) {
        var t = e.t;
        usedTpl[t.id] = 1;
        var it = { uid: e.uid, tplId: t.id, fp: e.fp2, born: { y: s.date.y, m: s.date.m }, decay: 0 };
        s.pool.push(it);
        poolPicks.push(it);
      });
    }
    /* 最后一道保险（用户 m10175④ 的代价上限）：万一池里全是冷却中的旧事、
     * 现生成也被冷却挡光，宁可让这个月重发一件最久没露面的旧事，
     * 也不能让玩家拿到一个「本月无事可做」的空白月。 */
    if (!poolPicks.length) {
      var PLas = ST.svc.pool;
      var restA = [], restB = [], restC = [];
      (s.pool || []).forEach(function (it) {
        if (it.inMonth || it.esc || !pushableOne(s, it)) return;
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
      return { uid: it.uid, tplId: it.tplId };
    });
    if (due) items.unshift({ uid: 'ch:' + due.id + ':' + due.stageIdx, tplId: 'chain', chain: true });
    /* 3.5.12 恶化衍生（用户 m08530③）：派生已在抽日常之前数好，这里只并进清单，
     * 与日常合计共 6 件——不再叠加。原事件不出池（只清恶化值）。 */
    if (derived.length) items = derived.concat(items);
    /* 突发事件：独立通道，每年最多 3 次，不占当月 3 件名额（3.5.1 第 2 类）。
     * 必须处理完才能进下月，但不计入日常事务的 3 件。 */
    var incTpl = G.dueIncident(s);
    if (incTpl) {
      s.seq = (s.seq || 0) + 1;
      items.unshift({ uid: 'i' + s.seq, tplId: incTpl.id, incident: true, required: true, noSlot: true });
    }
    /* 同月同模板只留一张（用户 m10175④）：两条链路口径不同，偶尔漏进同模板的第二条，
     * 观感上就是「这件事怎么又来了」。 */
    var seenTpl = {};
    items = items.filter(function (x) {
      if (!x) return false;
      var id = x.tplId;
      if (!id || id === 'chain' || x.chain) return true;
      if (seenTpl[id]) return false;
      seenTpl[id] = 1;
      return true;
    });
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
    /* 名额兜底（用户 m10955③）：池子再薄、冷却再紧，本月清单也不得少于 6 件
     * （派生/链节点照常占位，突发不占）。挑最久没露面、且不是上月刚出过的旧事补上。 */
    var filled = items.filter(function (x) { return x && !x.incident; }).length;
    var needTop = G.SLOTS - filled;
    if (needTop > 0) {
      var haveTpl2 = {};
      items.forEach(function (x) { if (x && x.tplId && x.tplId !== 'chain' && !x.chain) haveTpl2[x.tplId] = 1; });
      var PLy = ST.svc.pool;
      var fpOk = [], fpCold = [], fpUsed = [];
      (s.pool || []).forEach(function (it) {
        if (it.inMonth || it.esc || haveTpl2[it.tplId]) return;
        if (!pushableOne(s, it)) return;
        if (PLy && PLy.wasLast && PLy.wasLast(s, it.tplId)) return;
        /* 用户 m18422 + m22263：先补「具体事件也在冷却期外」的；不够补冷却中的；
         * 最后才放行「这局已经演过一次的无槽位模板」——6 件必须保障（优先级高于
         * 去重），但能避就避。 */
        var tr = fpTier(s, it.fp);
        if (tr === 2) fpUsed.push(it);
        else if (tr === 1) fpCold.push(it);
        else fpOk.push(it);
      });
      var sortFn = function (a, b) { return P_lastOf(s, a.tplId) - P_lastOf(s, b.tplId); };
      fpOk.sort(sortFn); fpCold.sort(sortFn); fpUsed.sort(sortFn);
      var restP2 = fpOk.concat(fpCold, fpUsed);
      for (var tp = 0; tp < restP2.length && needTop > 0; tp++) {
        var ti = restP2[tp];
        if (haveTpl2[ti.tplId]) continue;
        haveTpl2[ti.tplId] = 1;
        ti.inMonth = true;
        ti.seen = (ti.seen || 0) + 1;
        items.push({ uid: ti.uid, tplId: ti.tplId });
        needTop--;
      }
    }
    /* 用户 2026-11-10：来源再平衡（玩家真正看到的就是这份最终清单）。
     * 放在露面登记之前，替换进来的条目也会被正常登记冷却。 */
    items = rebalanceFinalItems(s, items, G.SLOTS);

    /* 露面登记（用户 m10175④）：凡本月上台面的模板都记一个月份，
     * 冷却期（P.COOL）内不再抽到——池里没办完的那件事不会再「连出几个月」。
     * 用户 m18422：同时登记具体事件（fp）的露面月份——同一模板换槽位
     * 可以再演，但同一个具体事件不许短期内重现（fp 冷却 G.FP_COOL）。 */
    if (ST.svc.pool && ST.svc.pool.markShown) {
      var uidFp = {};
      (s.pool || []).forEach(function (it) { if (it.uid && it.fp) uidFp[it.uid] = it.fp; });
      var tplOf = {};
      list().forEach(function (t) { tplOf[t.id] = t; });
      items.forEach(function (x) {
        if (x && x.tplId && x.tplId !== 'chain' && !x.chain) {
          ST.svc.pool.markShown(s, x.tplId);
          var fpx = x.uid && uidFp[x.uid];
          if (fpx) {
            /* 无槽位（正文一个占位符都没有）在这里也补登记一次——建条目那条路径
             * 可能拿到的是别人给的模板引用，只有以注册表里的模板为准才靠谱。 */
            markNoSlot(s, fpx, tplOf[x.tplId]);
            if (ST.svc.pool.markFpShown) ST.svc.pool.markFpShown(s, fpx);
          }
        }
      });
    }
    s.seq = (s.seq || 0) + 1;
    s.monthEvents = { y: s.date.y, m: s.date.m, items: items, done: [] };
    /* 突发事件（3.5.1 第 2 类）走弹窗，不在待办列表里出现（用户 m07406④）：
     * 单独记一条队列，界面按队列弹窗；不占那 3 件名额，但未办完不能进下月。 */
    s.monthEvents.incidentQueue = items.filter(function (it) { return it.incident; })
      .map(function (it) { return it.uid; });
    s.monthEvents.incidentShown = false;
    return s.monthEvents;
  };

  /* ---- 取当前月的事件实例（视图与结算共用；确定性重建）---- */
  G.instances = function (s) {
    var me = s.monthEvents;
    if (!me || !me.items) return [];
    var all = list();
    return me.items.map(function (it) {
      if (it.chain) {
        var pp = ST.svc.project && ST.svc.project.byUid(s, it.uid);
        if (!pp) return null;
        var ci = ST.svc.project.makeInstance(s, pp);
        ci.done = (me.done || []).filter(function (d) { return (d.uid || d.id) === it.uid; })[0] || null;
        return ci;
      }
      if (it.derived) {
        var dtpl = null;
        for (var j = 0; j < all.length; j++) if (all[j].id === it.tplId) { dtpl = all[j]; break; }
        var dins = dtpl ? ST.svc.inst.build(dtpl, s, it.uid) : null;
        if (!dins) return null;
        dins.uid = it.uid; dins.derived = true; dins.required = true;
        /* 用户 m13510：派生事件原来挂 source='incident'，于是渲染成
         * 「突发事件 · 急 · 必办」三连徽章，看起来像突发通道在刷必办——
         * 其实它是 3.5.12 的「在办事件状态升级」，走独立来源标签。 */
        dins.source = 'derive'; dins.urgency = 2; dins.decay = false;
        dins.title = (dins.title || '') + '（久拖未办，已经恶化）';
        /* 用户 m10175③：派生事件换成 derive 线模板后，要把「是谁的后账」写进正文，
         * 否则玩家看不出它跟哪件事有关（规格 :563：是原事件的状态升级）。 */
        dins.body = (it.origin ? '【由「' + it.origin + '」久拖未办演化】' : '这件事压了太久，')
          + (dins.body || '');
        if (it.origin) dins.origin = it.origin;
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
          var nd = ST.svc.inst.optDelta(s, nt, dins.size, o.mods, dtpl);
          /* 恶化事件的选项文案也要带一点代价感，但不改结算数值 */
          return { tier: nt, text: o.text, mods: o.mods || {}, d: nd };
        });
        if (!dins.opts.length) dins.opts = [{ tier: 'poor', text: '硬着头皮收尾', mods: {}, d: {} }];
        dins.done = (me.done || []).filter(function (d) { return (d.uid || d.id) === it.uid; })[0] || null;
        return dins;
      }
      var tpl = null;
      for (var i = 0; i < all.length; i++) if (all[i].id === it.tplId) { tpl = all[i]; break; }
      if (!tpl) return null;
      var ins = ST.svc.inst.build(tpl, s, it.uid);
      /* 3.1.3 关键人物·落马注入事件：cadre 槽指名到人（it.person 存的是本局关系人姓名） */
      if (it.person) {
        ins.slots = ins.slots || {};
        ins.slots.cadre = it.person;
        if (ins.title) ins.title = ins.title.replace('{cadre}', it.person);
        if (ins.body) ins.body = ins.body.replace('{cadre}', it.person);
      }
      /* 联动环：把链名与协办机关带到实例上（界面「协办：××」徽章，3.5.16 协办列） */
      if (it.link && ST.svc.linkage) {
        var LKN = ST.svc.linkage.LINKAGE_MAP[it.link.linkId];
        if (LKN) { ins.linkName = LKN.name; ins.assists = LKN.assists || []; }
      }
      if (it.incident) { ins.incident = true; ins.required = true; ins.noSlot = true; ins.source = 'incident'; ins.urgency = 2; }
      ins.done = (me.done || []).filter(function (d) { return (d.uid || d.id) === it.uid; })[0] || null;
      return ins;
    }).filter(Boolean);
  };

  G.byUid = function (s, uid) {
    var arr = G.instances(s);
    for (var i = 0; i < arr.length; i++) if (arr[i].uid === uid) return arr[i];
    return null;
  };

  /* ---- 记「办成了」：写 done + 模板出池计数 ---- */
  G.markDone = function (s, uid, optIdx) {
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
      title: ins.title, d: opt.d,
      required: !!it.required,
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

    /* 项目链：阶段结算走 chain.stagePol，不走日常 attrDelta（见 chain.js） */
    if (it.chain && ST.svc.project) {
      var r = ST.svc.project.settle(s, uid, opt.tier);
      if (r) {
        rec.pol = r.pol; rec.projectId = r.project.id; rec.projectDone = r.project.done;
        /* 政绩已由 project.settle 入账（3.5.17 阶段结算），此处务必清零，
         * 否则 apply.delta → addPol('事件结算') 会再记一遍 → f₂ 长期饱和 */
        rec.d = Object.assign({}, rec.d, { pol: 0 });
        rec.polNote = '项目链·已结算';
      }
    }
    /* 决策拍板类模板办成 → 起一条新项目链 */
    /* 起链条件：显式标记的立项事件，或本身就是大项目/特大项目的外务事件（S≥1.5）。
     * 后者让「几亿元的项目签不签」这类事件天然带出项目链，不必逐张打标。 */
    /* 3.5.14：项目链是「拍板」以上角色位的活（M/P，lv>=3）；
     * 科员/副科（经办、分管）只配合承办，不该自立特大项目 ——
     * 否则科员也能攒出上百政绩，f₂ 在最低层就饱和。 */
    var bigJob = s.lv >= 3 && ins.scope !== 'internal' &&
      (ins.size >= 1.5 || (ins.size >= 1 && (ins.phase === 1 || ins.phase === 5)));
    /* 显式立项标记的事件（小型项目）不受职级限制：科员也能参与办理，
     * 对应 P0618「科员基本只配合承办，零星几分」（polFactor 第 1 档 0.30）。 */
    var smallStarter = !!(ins.flags && ins.flags.chainStarter) && ins.size < 1.5;
    if (!it.chain && ST.svc.project && (smallStarter || bigJob) &&
        ST.svc.project.canStart(s)) {
      var name = (ins.values && (ins.values.subject || ins.values.project)) || '重点项目';
      if (!/项目|工程|园区|片区/.test(name)) name += '项目';
      var pj = ST.svc.project.start(s, {
        name: (ins.values && ins.values.place ? ins.values.place : '') + name,
        size: ins.size >= 2 ? 2.0 : 1.5,
        line: ins.line, cluster: ins.cluster, place: ins.values && ins.values.place
      });
      rec.startProject = pj.id;
    }
    return rec;
  };

  G.slotsLeft = function (s) {
    var me = s.monthEvents;
    if (!me) return 3;
    /* 每月固定办 3 件是硬规则；必办事件照常占名额，只是必须先办
     * （用户 m06307 纠正：置灰是为了保证优先级，不是让必办不占名额）。
     * 但突发事件（3.5.1 第 2 类）按文档「不占用日常事务名额」，
     * 带 noSlot 标记的那条不计入 3 件。 */
    var used = (me.done || []).filter(function (d) { return !d.noSlot; }).length;
    return Math.max(0, 3 - used);
  };

  ST.svc = ST.svc || {};
  ST.svc.gen = G;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));

