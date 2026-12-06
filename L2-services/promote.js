/* ============================================================================
 * L2-services / promote.js —— 晋升判定（6.9 / 6.10）
 * ----------------------------------------------------------------------------
 * 三步（规格原文照录）：
 *   S   = Σ(权重 × 归一化值)，七项 f₁~f₇ 见 cfg.score.norm
 *   g(S)= 0.55 + 1.15 × S
 *   p   = min( base × g(S) × bias(pv) + 停留修正 , 0.95 )，内层另设 0.85 封顶
 *   bias(pv) = 0.80 + 0.40 × pv
 *   pv  = clamp(0.35×层级 + 0.30×部门核心度 + 0.25×岗位类型 + 0.10×核心圈, 0, 1)
 * ----------------------------------------------------------------------------
 * 归一化（6.9 旁注 P0618/P0620）：
 *   f₁ = 当年绩效/100
 *   f₂ = clamp(政绩分/Bz(lv), 0, 1)，政绩分先按时效折权（≤4年×1.00 / 5–9×0.60 / 10–14×0.30 / ≥15×0.10）
 *   f₃ = clamp((人脉−20)/80,0,1)
 *   f₄ = 僚属/100   f₅ = 口碑/100   f₆ = 健康/100
 *   f₇ = 处分折减(清白1.00/警告0.92/记过0.80/记大过0.62) × (1 − 0.3×min(审查风险,100)/100)
 * ----------------------------------------------------------------------------
 * M1 实现范围：S / g / pv / 概率 / 升or不升。五路与三轨的落点分配留到 M1.5。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = ST.svc = ST.svc || {};
  var PR = P.promote = {};

  function S0() { return ST.cfg.score; }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function half2(v) { return Math.round(v * 100) / 100; }

  /* ---------------- f₂：政绩分按时效折权 ---------------- */
  function polDecayed(s) {
    var C = S0(), t = 0, i;
    var nowY = s.date.y;
    for (i = 0; i < s.polLedger.length; i++) {
      var e = s.polLedger[i];
      if (e.decayExempt) { t += e.amount; continue; }   // 启动者贡献分不折权
      var age = nowY - e.y;
      var coef = 0.10;
      for (var k = 0; k < C.decay.length; k++) {
        if (age <= C.decay[k].maxYears) { coef = C.decay[k].coef; break; }
      }
      t += e.amount * coef;
    }
    return t;
  }

  /* 政绩门槛：优先用 Bz 占比（polGateRatio）算，保证 Bz 重标定后门槛不脱钩；
   * 没有占比配置时回退到原绝对值表 polGate。 */
  function gateOf(lv) {
    var F = S0().formula || {};
    var R = F.polGateRatio || {};
    if (typeof R[lv] === 'number') return Math.round(bzOf(lv) * R[lv]);
    var G = F.polGate || {};
    return typeof G[lv] === 'number' ? G[lv] : null;
  }

  /* 按职级取 Bz 分母 —— M0 1c 新 14 级坐标系（新边界见 FOUNDATION 第20行）：
   * lv0 科员 / lv1 四主 / lv2 二主 → 科员主任科员档；lv3 副科 / lv4 正科 → 科级；
   * lv5 副处 / lv6 正处 → 处级；lv7 副厅 / lv8 正厅 → 厅级；lv9 副省 / lv10 正省 → 省级；
   * lv11 副国 / lv12 正国 / lv13 主席 → 国家级。 */
  function bzOf(lv) {
    var b = S0().bz;
    if (lv <= 2) return b[0].bz;          // 科员、四级主任科员、二级主任科员
    if (lv <= 4) return b[1].bz;          // 科级（副科、正科）
    if (lv <= 6) return b[2].bz;          // 处级（副处、正处）
    if (lv <= 8) return b[3].bz;          // 厅级（副厅、正厅）
    if (lv <= 10) return b[4].bz;         // 省级（副省、正省）
    return b[5].bz;                        // 国家级（副国、正国、主席）
  }

  /* 处分折减档位：取任内最重的一档 */
  var PUNISH_ORDER = ['clean', 'warn', 'demerit', 'major'];
  function cleanTier(s) {
    var worst = 0;
    (s.punish || []).forEach(function (p) {
      var i = PUNISH_ORDER.indexOf(p.level || p.key || 'warn');
      if (i > worst) worst = i;
    });
    return PUNISH_ORDER[worst];
  }

  /* ---------------- 七项归一化 ---------------- */
  PR.norms = function (s) {
    var C = S0();
    var perf = (s.perf && typeof s.perf.score === 'number') ? s.perf.score : 60;
    var polPts = polDecayed(s);
    var bz = bzOf(s.lv);
    var risk = clamp(s.reviewRisk || 0, 0, 100);
    var tier = cleanTier(s);
    var cleanBase = C.norm.f7_clean.tiers[tier];
    var f7 = cleanBase * (1 - C.riskCoef * risk / 100);
    return {
      f1: clamp(perf / 100, 0, 1),
      f2: clamp(polPts / bz, 0, 1),
      f3: clamp(((s.attrs.net || 0) - 20) / 80, 0, 1),
      f4: clamp((s.attrs.sub || 0) / 100, 0, 1),
      f5: clamp((s.attrs.rep || 0) / 100, 0, 1),
      f6: clamp((s.attrs.health || 0) / 100, 0, 1),
      f7: clamp(f7, 0, 1),
      detail: { perf: perf, polPts: +polPts.toFixed(1), bz: bz, risk: risk, punish: tier }
    };
  };

  /* ---------------- S ---------------- */
  PR.S = function (s) {
    var C = S0();
    var w = C.weights[s.lv] ? C.weights[s.lv].w : C.weights[C.weights.length - 1].w;
    var f = PR.norms(s);
    var S = w.perf * f.f1 + w.pol * f.f2 + w.net * f.f3 + w.sub * f.f4 +
            w.rep * f.f5 + w.health * f.f6 + w.clean * f.f7;
    /* 风评清廉（2026-11-09）：本年被评为「风评清廉」→ S 加一点，
     * 这是低风险在安全区里唯一还剩下的回报（用户口径「风险越低、小概率获得加成」）。 */
    var FM = ST.cfg.effect && ST.cfg.effect.fame;
    if (FM && PR.fameOn(s)) S += (FM.sBonus || 0);
    return { S: S, f: f, w: w };
  };

  /* 本年是否带「风评清廉」——由 engine.rollFame 在年初掷出，跨年作废。
   * 注意 y 对不上就是 false：避免读档后带着去年的加成。 */
  PR.fameOn = function (s) {
    var FM = ST.cfg.effect && ST.cfg.effect.fame;
    if (!FM) return false;
    var fm = s && s.fame;
    if (!fm || !fm.hit) return false;
    return fm.y === (s.date && s.date.y);
  };

  /* ---------------- pv ---------------- */
  PR.pv = function (s) {
    var C = S0().pv;
    var band = (s.post && s.post.band) || 'county';
    var level = { central: 1.00, province: 0.85, city: 0.65, county: 0.45, town: 0.30 }[band];
    if (!level) level = 0.45;

    var kind = (s.post && s.post.kind) || 'staff';
    var nonLeader = ['staff', 'clerk'].indexOf(kind) >= 0;
    var post = nonLeader ? C.nonLeader.post
      : ({ chief: 1.00, exec: 0.80, deputy: 0.55 }[kind] || 0.30);
    var circle = nonLeader ? C.nonLeader.circle : ((s.post && s.post.circle) || 0.50);
    var core = (s.post && s.post.core) || 0.70;     // 部门核心度，缺省「重要」档

    var raw = C.w.level * level + C.w.core * core + C.w.post * post + C.w.circle * circle;
    return {
      pv: half2(clamp(raw, C.clamp[0], C.clamp[1])),
      parts: { level: level, core: core, post: post, circle: circle }
    };
  };

  /* ---------------- 晋升概率 ---------------- */
  PR.prob = function (s) {
    var C = S0(), F = C.formula;
    var row = C.base[s.lv];
    if (!row) return null;                            // 已是最高级
    var sc = PR.S(s);
    var nm = PR.norms(s);
    var g = F.g.a + F.g.b * sc.S;
    /* m16562③：股长（虚线领导）——担任后晋升概率 +10%（engine.js 任命时置 s._guizhangBoost） */
    if (s._guizhangBoost) g *= 1.10;
    /* A4 基层门槛（P0664）：拟升副处级及以上（to>=4）且无县区/乡镇领导职务正职
     * 任职记录 → g × 0.85（折扣表达，不设一票否决） */
    var GR = F.grassroots;
    if (GR && GR.gCoef && s.lv + 1 >= 4) {
      var hasGrass = (s.postHis || []).some(function (h) {
        return (h && h.isLocalChief) || (h && h.kind === 'chief' &&
          (h.band === 'county' || h.band === 'town'));
      });
      if (!hasGrass) g *= GR.gCoef;
    }
    var pv = PR.pv(s).pv;
    var bias = F.pv.c + F.pv.d * pv;
    var stay = (s.stayFix || 0);
    var comp = PR.competition(s.lv, sc.S);            // 岗位空缺竞争系数（含相对竞争力）
    var p = row.base * comp * g * bias;
    /* B3（P0638）：届满大年（任期届满之年）各项基础概率 ×1.5 */
    var lim = PR.tenureLimit(s);
    if (lim > 0 && (s.postYears || 0) >= lim) p *= (F.electionYear || 1.5);
    /* 家庭不睦会影响晋升考量（3.1 P0063）：感情 <60 起折减，<40 折到 0.88 */
    if (ST.svc.family) p *= ST.svc.family.promoPenalty(s);
    /* 家庭助力（2026-11-14 用户需求）：择偶时标的条件（人脉/口碑/健康）婚后
     * 持续计入晋升考量，乘性加成（0.95~1.10 封顶）。与上面的不睦折减各算各的：
     * 对象条件好是顺风，感情烂照样拖后腿。 */
    var famBoost = (ST.svc.family && ST.svc.family.promoBonus) ? ST.svc.family.promoBonus(s) : 1;
    if (famBoost !== 1) p *= famBoost;
    /* 人脉 → 过会概率（2026-11-08，用户口径：「人脉高，上级考查通过、上级调动、
     * 自主晋升的成功率更大」）。不推演具体人事操作，只把它内化成一个乘性校正：
     * 同样条件的两个人，人脉广的那个更容易过会。中性值 50，上下各 15% 封顶。
     * 与 score.js T36 的 f3 权重不是一回事：那是「评分里给人脉多少分」，
     * 这是「评完分之后，过会这一关的通过率」——两道关，两道都要人脉。 */
    var NP = ST.cfg.effect && ST.cfg.effect.netProb;
    var netBoost = 1;
    if (NP) {
      netBoost = 1 + ((s.attrs.net || 0) - NP.mid) * NP.coef;
      netBoost = Math.max(NP.cap[0], Math.min(NP.cap[1], netBoost));
    }
    p *= netBoost;
    /* 学历对提拔的助力（DESIGN-PERSON 2026-12-06）：随考察所在平台的层级递增——
     * 基层近于零、越高越看履历素养。乘在过会率上，不碰政绩/年限门槛（敲门砖非通行证）。 */
    var EP = ST.cfg.score && ST.cfg.score.eduPromo;
    var eduBoost = 1;
    if (EP && s.education) {
      var eband = (s.post && s.post.band) || 'county';
      var erow = EP[eband];
      if (erow && typeof erow[s.education] === 'number') eduBoost = erow[s.education];
      p *= eduBoost;
    }
    /* 退居二线的闲职务（用户 2026-11-09：「闲职 + 健康差，晋升可能就较低」）：
     * 闲职在岗期间晋升概率折减，这是**岗位属性**的折扣，与健康无关。
     * 注意这是**乘性**折减 —— 它叠加在 f6（健康）之上：健康差先压低 S，
     * 闲职再压低过会率，「闲职 + 健康差 → 概率只会更低」就是这两笔叠出来的。
     * 反过来，健康回到履职线以上时闲职折扣仍在（岗位没变），但考察冻结解除。 */
    var RP = (ST.cfg.move && ST.cfg.move.retirePlacing) || {};
    if (s.post && s.post.idle && RP.idlePromoCoef) p *= RP.idlePromoCoef;
    /* 风评清廉（2026-11-09）：本年被评为「风评清廉」→ 过会率再乘一个小幅加成。
     * 与 S 的 +0.05 是两笔：S 影响「排名」，这里影响「过会」，都不改变门槛。 */
    var FMx = ST.cfg.effect && ST.cfg.effect.fame;
    var fameHit = !!(FMx && PR.fameOn(s));
    if (fameHit && FMx.pX) p *= FMx.pX;
    /* B2（P0652）：内层封顶 0.85 —— base×g×bias 乘完停留修正之前先取 0.85 */
    p = Math.min(p, F.cap.inner);
    p = Math.min(p + stay, F.cap.outer);
    return {
      from: s.lv, to: s.lv + 1, mode: row.mode, minYears: row.minYears,
      S: +sc.S.toFixed(3), g: +g.toFixed(3), pv: pv, bias: +bias.toFixed(3),
      comp: comp, stayFix: stay, netBoost: +netBoost.toFixed(3), eduBoost: +eduBoost.toFixed(3), p: +p.toFixed(4),
      famBoost: +famBoost.toFixed(3),
      fame: fameHit,
      f: sc.f, w: sc.w, norms: nm
    };
  };

  /* 岗位空缺竞争系数：curve[lv] × k0（规格外实现层参数，见 cfg.score.formula.competition） */
  PR.competition = function (lv, S) {
    var cp = S0().formula.competition;
    if (!cp) return 1;
    var c = cp.curve[Math.min(lv | 0, cp.curve.length - 1)] * cp.k0;
    /* 相对竞争力：以 S=0.5（同僚平均）为 1.0，谁更硬谁把系数抬高 */
    if (cp.contrast && typeof S === 'number') {
      var F = S0().formula.g;
      var gNow = F.a + F.b * S, gMid = F.a + F.b * 0.5;
      c *= Math.pow(gNow / gMid, cp.contrast);
    }
    return +c.toFixed(4);
  };

  /* ---------------- 判定：升 / 不升 ---------------- */
  /* M1 只做「升一级 or 原地」。三轨与五路的落点分配（重用/轮岗/边缘化）留 M1.5。
   *
   * opt.org=true ＝ 上级考察（组织行为）。两种通道的关键区别是**是否依赖本人
   * 先开口**：自主申请必须由玩家主动发起，上级考察是组织主动酝酿、不受自主
   * 申请结果影响（没申请过、申请被拒都不妨碍组织考察）。但「不受自主申请结果
   * 影响」≠「不受年限约束」——组织酝酿调动同样要筛选、考察，岗位满 1 年是
   * 两条通道都要过的硬闸（用户 2026-11-17：半年一调「一个岗位一年都做不满，
   * 怎么积累政绩，符合现实么？」）。旧注释误读成「组织调整豁免 1 年」，已纠正。 */
  PR.tryPromote = function (s, opt) {
    opt = opt || {};
    var info = PR.prob(s);
    if (!info) return { called: false, reason: '已到最高职级' };
    /* 处分期内不得晋升（5.3 duringPeriod）*/
    if (ST.svc.punish && ST.svc.punish.frozen(s)) {
      return { called: false, reason: '处分期内不得晋升（尚需 ' + ST.svc.punish.waitYears(s) + ' 年）', info: info };
    }
    /* A7（4.4）：当年绩效不合格 → 暂缓晋升（能力问题亦不例外，先走培训/转岗轨道） */
    if ((s.perf && s.perf.band) === 'fail') {
      return { called: false, reason: '当年绩效不合格，暂缓晋升（4.4）', info: info };
    }
    /* 退居二线且健康未恢复（用户 2026-11-09 二次澄清）：健康 <60 只是**当期状态**，
     * 当期无法履职 → 不列考察；健康回到履职线以上即重新纳入考察，按 prob 里
     * 的 idlePromoCoef 折减后照常竞争——闲职只是概率低，不是没机会。 */
    if (s.post && s.post.idle) {
      var RPi = (ST.cfg.move && ST.cfg.move.retirePlacing) || {};
      var unfitH = RPi.unfitHealth != null ? RPi.unfitHealth : 60;
      if ((s.attrs.health || 0) < unfitH) {
        return { called: false, reason: '现职为闲职、健康未达履职线，暂不列入考察', info: info };
      }
    }
    /* 级别年限判定 */
    var lvTenure = ST.rt.engine && ST.rt.engine.getTenure ? ST.rt.engine.getTenure(s, 'rank') : (s.lvYears || 0);
    if (lvTenure < info.minYears) {
      return { called: false, reason: '未满最低任职年限 ' + info.minYears + ' 年', info: info };
    }
    /* 岗位年限（2026-11-17 用户订正）：当前岗位连续任职满 1 年是**所有调动
     * 的必须条件**——自主申请与上级考察一视同仁（旧版只卡自主申请，导致
     * 上级考察通道半年一调）。层级年限门槛对两条通道也都生效（上方 lvTenure）。 */
    var postTenure = ST.rt.engine && ST.rt.engine.getTenure ? ST.rt.engine.getTenure(s, 'post') : (s.postYears || 0);
    if (postTenure < 1) {
      return { called: false, reason: '当前岗位未满 1 年（' + postTenure + ' 年），不能调动', info: info };
    }
    /* 政绩门槛：只办日常不挑项目的人，卡在副处/正处上不去 */
    var need = gateOf(s.lv);
    if (typeof need === 'number') {
      var got = info.norms ? info.norms.detail.polPts : PR.norms(s).detail.polPts;
      if (got < need) {
        return { called: false, reason: '政绩不足（' + got.toFixed(0) + ' / ' + need + '）', info: info };
      }
    }
    /* 到龄前一年不进概率（P0624 退休截断） */
    var E = ST.rt.engine;
    if (s.age >= E.retireAge(s) - 1) return { called: false, reason: '退休截断', info: info };

    var rng = ST.svc.rng.stream(s, 'promo');
    var roll = rng.next();
    var ok = roll < info.p;
    
    if (ok) {
      /* 职级提升：薪资基数累加更新 (m01747) */
      if (ST.svc.salary && ST.svc.salary.updateBaseOnPromo) {
        ST.svc.salary.updateBaseOnPromo(s, info.to);
      }
    }
    return { called: true, roll: +roll.toFixed(4), ok: ok, info: info };

  };

  /* ---------------- 自主申请晋升的条件清单（6.2 / 6.4） ----------------
   * 玩家要能看见「我离晋升还差什么」，否则整局都不知道自己在哪儿。 */
  PR.canApply = function (s) {
    var info = PR.prob(s);
    if (!info) {
      return { ok: false, max: true, items: [{ label: '已到最高职级', cur: '—', need: '—', ok: true }] };
    }
    var E = ST.rt.engine;
    var frozen = ST.svc.punish && ST.svc.punish.frozen(s);
    var waitY = frozen ? ST.svc.punish.waitYears(s) : 0;
    var polNeed = gateOf(s.lv);
    var polGot = info.norms ? info.norms.detail.polPts : 0;

    /* 待择岗未定：上级已经决定提拔/调动，只是岗位还没选定，此时不能再走
     * 「自行申请」这条通道（用户 m02947③：不得出现「上级说能升、自请又失败」）。 */
    if (s.pendingOffer) {
      return {
        ok: false, max: false, pending: true, S: info.S, pv: info.pv, p: info.p,
        items: [{ key: 'pending', label: '待择岗', cur: '岗位未选定', need: '先完成择岗', ok: false }]
      };
    }

    /* 动态获取年限 (m01670)：月数轴为准，余月一并给出，界面不再用总月数取模 */
    var curLvY = E.getTenure(s, 'rank');
    var curPostY = E.getTenure(s, 'post');
    var curLvM = E.tenureMonths ? E.tenureMonths(s, 'rank') : 0;
    var curPostM = E.tenureMonths ? E.tenureMonths(s, 'post') : 0;

    var items = [
      { key: 'lvYears', label: '层级年限', cur: curLvY, curText: curLvY + ' 年 ' + curLvM + ' 月',
        need: info.minYears, unit: '年', ok: curLvY >= info.minYears },
      { key: 'postYears', label: '岗位年限', cur: curPostY, curText: curPostY + ' 年 ' + curPostM + ' 月',
        need: 1, unit: '年', ok: curPostY >= 1 },
      { key: 'punish', label: '处分冻结', cur: frozen ? ('剩 ' + waitY + ' 年') : '无', need: '无', ok: !frozen },
      { key: 'retire', label: '退休截断', cur: (s.age + ' 岁'), need: '< ' + (E.retireAge(s) - 1) + ' 岁',
        ok: s.age < E.retireAge(s) - 1 }
    ];
    if (typeof polNeed === 'number') {
      items.push({ key: 'pol', label: '政绩门槛', cur: Math.round(polGot), need: polNeed, unit: '分',
        ok: polGot >= polNeed });
    }
    /* 风评清廉（2026-11-09）：本年被评上就给一行提示，让玩家知道「干净」也有回报。
     * 不写成「必升」，只写「本年评估更有利」——它是概率不是承诺。 */
    if (PR.fameOn(s)) {
      items.push({ key: 'fame', label: '风评清廉', cur: '本年在册', need: '—', ok: true });
    }
    var allOk = items.every(function (x) { return x.ok; });
    return {
      ok: allOk, items: items, p: info.p, S: info.S, pv: info.pv,
      comp: info.comp, to: info.to, fame: !!info.fame,
      famBoost: info.famBoost
    };
  };

  /* ---------------- 落点判定（五路里的平级四路） ----------------
   * 用户口径 m01677：属性（口碑/僚属/人脉/健康）不进绩效，进「调动时的加权」。
   * score = 0.60×S + 0.40×Σ(属性权重 × 属性/100)
   * 晋升成功 → promote（由概率判定，不走这里）
   * 任期届满 → rotate（强制平调，6.2）
   * score ≥ reuseAt → reuse（平级重用，到更核心岗位）
   * score ≥ stayAt  → stay（原地不动）
   * 其余            → marginal（边缘化平调，到闲职/二线） */
  PR.moveScore = function (s) {
    var OR = (ST.cfg.move && ST.cfg.move.outcomeRule) || null;
    if (!OR) return { score: 0, S: 0, attr: 0 };
    var S = PR.S(s).S;
    var AW = OR.attrWeights || {};
    var attr = 0, wsum = 0;
    ['rep', 'sub', 'net', 'health'].forEach(function (k) {
      var w = typeof AW[k] === 'number' ? AW[k] : 0;
      var v = typeof s.attrs[k] === 'number' ? s.attrs[k] : 0;
      attr += w * (v / 100);
      wsum += w;
    });
    if (wsum > 0) attr = attr / wsum;
    var score = OR.sWeight * S + OR.attrWeight * attr;
    /* 闲职在岗（用户 2026-11-09 二次澄清）：「调动考察的时候，本身闲职概率就低」。
     * 闲职不是不能调动，而是同等条件下更难被想起 —— 用一个乘性折扣表达，
     * 与晋升的 idlePromoCoef 平行。健康 <60 的冻结由 flatRules 拦在前面。 */
    var RPi = (ST.cfg.move && ST.cfg.move.retirePlacing) || {};
    if (s.post && s.post.idle && RPi.idleMoveCoef) score *= RPi.idleMoveCoef;
    return { score: +score.toFixed(4), S: +S.toFixed(4), attr: +attr.toFixed(4) };
  };

  /* 任期届满（6.2）：地方领导 5 年、部门（条条）3 年；非领导职务不参与 */
  PR.tenureLimit = function (s) {
    var T = (ST.cfg.move && ST.cfg.move.tenure) || {};
    var kind = (s.post && s.post.kind) || 'staff';
    if (T.nonLeadExempt && ['staff', 'clerk'].indexOf(kind) >= 0) return 0;   // 0 = 不参与
    var isLocal = (s.post && (s.post.band === 'county' || s.post.band === 'town'));
    return isLocal ? (T.localYears || 5) : (T.deptYears || 3);
  };

  PR.decideMove = function (s, promoted) {
    var M = ST.cfg.move, OR = M.outcomeRule;
    var ms = PR.moveScore(s);
    if (promoted) return { outcome: 'promote', info: ms, reason: '晋升成功' };

    /* 只有「任期届满」这一年才判落点（调用方已保证），届时三种结果必居其一：
     * 重用 / 交流轮岗 / 边缘化 —— 6.2「届满一律平级，不降级」。 */
    var lim = PR.tenureLimit(s);
    var base = '届满 ' + lim + ' 年，';
    if (ms.score >= OR.reuseAt) return { outcome: 'reuse', info: ms, reason: base + '综合分 ' + ms.score + ' ≥ ' + OR.reuseAt };
    if (ms.score >= OR.stayAt) return { outcome: 'rotate', info: ms, reason: base + '综合分 ' + ms.score };
    return { outcome: 'marginal', info: ms, reason: base + '综合分 ' + ms.score + ' < ' + OR.stayAt };
  };

  /* ---------------- 平级三规则（用户 m15059：双窗口「只按公式出结果」） ----------------
   * 窗口月里先跑 tryPromote（晋升考察），未成再跑这里。调用时 postYears/lvYears 已 +1。
   *   ② 职位年限满足（windows.reusePostYears 满）且绩效良好及以上 → 平级重用
   *   ③ 到职位任期（postYears ≥ tenureLimit）：绩效合格及以上 → 平级轮岗；否则边缘化平调
   * 非领导职务 tenureLimit=0，不参与 ②③（6.2：届满强制轮换不含非领导）。 */
  PR.flatRules = function (s) {
    var W = (ST.cfg.move && ST.cfg.move.windows) || {};
    /* 退居二线的闲职务（用户 2026-11-09 二次澄清）：
     *   · 健康仍 < 履职线 → 当期无法履职，原地休养，不参与重用/轮岗；
     *   · 健康已回升 → 重新参与重用/轮岗，只是综合分按 idleMoveCoef 折减
     *     （在 PR.moveScore 里算），所以「闲职 + 健康差 → 概率只会更低」。
     * 不能一入闲职就一眼看到头，这是用户明确否掉的写法。 */
    if (s.post && s.post.idle) {
      var RPi = (ST.cfg.move && ST.cfg.move.retirePlacing) || {};
      var unfitH = RPi.unfitHealth != null ? RPi.unfitHealth : 60;
      if ((s.attrs.health || 0) < unfitH) {
        return { kind: 'stay', reason: '现职为闲职、健康未达履职线，原地休养' };
      }
    }
    var B = { fail: 0, pass: 1, good: 2, excellent: 3 };
    var band = (s.perf && s.perf.band) || 'fail';
    var lim = PR.tenureLimit(s);
    var py = s.postYears || 0;
    var frozen = ST.svc.punish && ST.svc.punish.frozen(s);
    if (lim > 0 && py >= lim) {
      if (B[band] >= B[W.rotateBand || 'pass'])
        return { kind: 'rotate', reason: '到职位任期（' + lim + ' 年）且绩效合格以上 → 平级轮岗' };
      return { kind: 'marginal', reason: '到职位任期但绩效不合格 → 边缘化平调' };
    }
    if (lim > 0 && !frozen && py >= (W.reusePostYears || 2) && B[band] >= B[W.reuseBand || 'good'])
      return { kind: 'reuse', reason: '职位年限满 ' + py + ' 年且绩效良好以上 → 平级重用' };
    return { kind: 'stay' };
  };

  /* 停留修正的推进：未晋升则累加 step（不超过 cap），晋升后清零 */
  PR.bumpStay = function (s, promoted) {
    var C = S0(), row = C.base[s.lv];
    if (!row) { s.stayFix = 0; return; }
    if (promoted) { s.stayFix = 0; return; }
    s.stayFix = Math.min((s.stayFix || 0) + row.step, row.cap);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
