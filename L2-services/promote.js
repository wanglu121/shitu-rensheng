/* ============================================================================
 * L2-services / promote.js —— 晋升判定（6.9 / 6.10）
 * ----------------------------------------------------------------------------
 * 三步（规格原文照录）：
 *   S   = Σ(权重 × 归一化值)，六项见 cfg.score.norm；年龄/健康只参与安置
 *   g(S)= 0.55 + 1.15 × S
 *   p   = min( base × g(S) × bias(pv) + 停留修正 , 0.95 )，内层另设 0.85 封顶
 *   bias(pv) = 0.80 + 0.40 × pv
 *   pv  = clamp(0.35×层级 + 0.30×部门核心度 + 0.25×岗位类型 + 0.10×核心圈, 0, 1)
 * ----------------------------------------------------------------------------
 * 归一化（6.9 旁注 P0618/P0620）：
 *   f₁ = 当年绩效/100
 *   f₂ = clamp(政绩分/Bz(lv), 0, 1)，政绩分先按时效折权（≤4年×1.00 / 5–9×0.60 / 10–14×0.30 / ≥15×0.10）
 *   f₃ = clamp((人脉−20)/80,0,1)
 *   f₄ = 僚属/100   f₅ = 口碑/100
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
  function postTenure(s) {
    var E = ST.rt && ST.rt.engine;
    return E && E.getTenure ? E.getTenure(s, 'post') : (s.postYears || 0);
  }
  function fitnessBlock(s) {
    if (s.perfPlan) return {
      key: 'training', label: '培训安排', cur: '尚未期满考核', need: '期满合格',
      reason: '培训尚未期满考核，暂缓晋升'
    };
    if (s.perf && s.perf.band === 'fail') return {
      key: 'performance', label: '绩效条件', cur: '不合格', need: '合格及以上',
      reason: '当年绩效不合格，暂缓晋升（4.4）'
    };
    return null;
  }

  /* 先决定升不升，再用当前职级的退休线与当期健康确定去向。
   * 晋升前一年按现职级计算，不能先用拟任职级延后的退休线冲掉闲职安置。 */
  PR.placement = function (s) {
    var R = ST.cfg.move.retirePlacing || {}, E = ST.rt.engine;
    var near = s.age >= E.retireAge(s) - (R.nearRetireAgeGap != null ? R.nearRetireAgeGap : 1);
    var unfit = (s.attrs.health || 0) < (R.unfitHealth != null ? R.unfitHealth : 60);
    return { idle: near || unfit, near: near, unfit: unfit,
      reason: near ? '临近退休' : unfit ? '健康欠佳' : '' };
  };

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

  /* 按职级取 Bz 分母 */
  function bzOf(lv) {
    var b = S0().bz;
    if (lv <= 2) return b[0].bz;          // 科员、四主、二主
    if (lv <= 4) return b[1].bz;          // 科级
    if (lv <= 6) return b[2].bz;          // 处级
    if (lv <= 8) return b[3].bz;          // 厅级
    if (lv <= 10) return b[4].bz;         // 省级
    return b[5].bz;                       // 国家级
  }

  /* 处分折减档位：取任内最重的一档 */
  var PUNISH_ORDER = ['clean', 'warn', 'demerit', 'major', 'demote'];
  function cleanTier(s) {
    var worst = 0;
    (s.punish || []).forEach(function (p) {
      var i = PUNISH_ORDER.indexOf(p.level || p.key || 'warn');
      if (i > worst) worst = i;
    });
    return PUNISH_ORDER[worst];
  }

  /* ---------------- 六项归一化 ---------------- */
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
            w.rep * f.f5 + w.clean * f.f7;
    var baseS = S;
    /* 风评清廉（2026-11-09）：本年被评为「风评清廉」→ S 加一点，
     * 这是低风险在安全区里唯一还剩下的回报（用户口径「风险越低、小概率获得加成」）。 */
    var FM = ST.cfg.effect && ST.cfg.effect.fame;
    if (FM && PR.fameOn(s)) S += (FM.sBonus || 0);
    /* 特殊情况直接加成到 S（P0637，cfg.score.formula.special；2026-12-08 接入）：
     *   · 连续三年绩效优秀 → S + threeYearsExcellent（看最近三个已结算年度的等次）；
     *   · 当年有大事以优秀档办结 → S + greatSettle（apply.delta 记 s.yearGreat）；
     *   · 当年有招商引资重大成果 → S + invest（project.settle 记 s.yearInvest）。
     * 后两项「当年发生、当年有效」，由 engine.yearEnd 年终清零。 */
    var SP = C.formula && C.formula.special;
    if (SP) {
      var log3 = (s.perfLog || []).slice(-3);
      if (SP.threeYearsExcellent && log3.length === 3 &&
          log3.every(function (x) { return x.band === 'excellent'; })) S += SP.threeYearsExcellent;
      if (SP.greatSettle && (s.yearGreat || 0) > 0) S += SP.greatSettle;
      if (SP.invest && s.yearInvest) S += SP.invest;
    }
    return { S: S, baseS: baseS, f: f, w: w };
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
    if (ST.svc.offers && ST.svc.offers.pvOf) return ST.svc.offers.pvOf(s.post || {});
    var C = S0().pv;
    var band = (s.post && s.post.band) || 'county';
    var level = { central: 1.00, province: 0.85, city: 0.65, county: 0.45, town: 0.30 }[band];
    if (!level) level = 0.45;

    var kind = (s.post && s.post.kind) || 'staff';
    var nonLeader = ['staff', 'clerk'].indexOf(kind) >= 0;
    var post = nonLeader ? C.nonLeader.post
      : ({ chief: 1.00, exec: 0.80, deputy: 0.55 }[kind] || 0.30);
    var circle = nonLeader ? C.nonLeader.circle : ((s.post && s.post.circle) || 0);
    var core = s.post && typeof s.post.core === 'number' ? s.post.core : 0.70;

    var raw = C.w.level * level + C.w.core * core + C.w.post * post + C.w.circle * circle;
    return {
      pv: half2(clamp(raw, C.clamp[0], C.clamp[1])),
      parts: { level: level, core: core, post: post, circle: circle }
    };
  };

  /* ---------------- 晋升概率 ---------------- */
  function seniorRule(lv) { return S0().seniorVacancies.tiers[lv]; }
  PR.requiresVacancy = function (lv) { return !!seniorRule(lv); };

  /* 口碑梯度（2026-12-20 残留清理）：口碑低不再一刀切刷掉资格，
   * 35 以下按梯度压晋升概率/补缺评分（稳健/和气口碑中位 39-46 不受影响）；正处以下只压概率不冻结，
   * lv6 以上口碑极低（<5）才冻结核心岗位资格。
   * 激进/拖延打法口碑常年低位，晋升明显变慢但不全卡死；
   * 稳健/和气口碑在 50 以上，系数为 1 不受影响。 */
  PR.repGradient = function (s) {
    var rep = (s && s.attrs && s.attrs.rep) || 0;
    if (rep >= 35) return 1;
    if (rep <= 15) return 0.12;
    return +(0.12 + 0.88 * (rep - 15) / 20).toFixed(4);
  };
  PR.educationBoost = function (s) {
    var row = (S0().eduPromo || {})[(s.post && s.post.band) || 'county'] || {};
    return row[s.education || 'bachelor'] || 1;
  };
  /* 玩家与匿名候选人使用同一个入口；特殊表现先压缩再封顶，学历按实际岗位层级。 */
  PR.seniorScore = function (s) {
    var sc = PR.S(s), eduBoost = PR.educationBoost(s);
    var conf = S0().seniorVacancies;
    var bonus = Math.min(conf.bonusCap, (sc.S - sc.baseS) * conf.bonusScale);
    return { score: +((sc.baseS + bonus) * eduBoost * PR.repGradient(s)).toFixed(4),
      baseS: sc.baseS, bonus: bonus, eduBoost: eduBoost, f: sc.f, w: Object.assign({}, sc.w) };
  };

  function seniorQualification(s) {
    if (!seniorRule(s.lv)) return null;
    if (s.pendingReview) return { key: 'review', label: '正在核查', cur: '待结案', need: '审查结案' };
    if (!s.perf || ['good', 'excellent'].indexOf(s.perf.band) < 0)
      return { key: 'seniorPerformance', label: '高层履职', cur: '未达良好', need: '年度绩效良好' };
    return null;
  }

  function roundRng(s, type, y) {
    return ST.svc.rng.at(s.seed, 'senior-' + type + '|' + y + '|' + s.lv);
  }
  function decisionFor(s) {
    return (s.seniorRounds || []).filter(function (r) {
      return r.y === s.date.y && r.lv === s.lv;
    })[0];
  }
  function vacancyCheckFor(s) {
    return (s.seniorVacancyChecks || []).filter(function (r) {
      return r.y === s.date.y && r.lv === s.lv;
    })[0];
  }
  /* 所有录取者共用本轮真实岗位池。第一视角下，玩家录取后优先选岗，
   * 不按其名次预先扣掉其他录取者的岗位；健康/年龄随后决定可任去向。 */
  function annualSeats(s, y) {
    var baseline = { seed: s.seed, lv: s.lv, post: {}, date: { y: y, m: 1 } };
    return ST.svc.offers.seniorSeats(baseline, y).filter(function (seat) {
      return ST.svc.office.assess(baseline, seat, 'promote').ok;
    }).map(function (seat) {
      var row = JSON.parse(JSON.stringify(seat));
      if (!row.seat) row.seat = ['senior-seat', y, s.lv, row.band, row.sys, row.deptName, row.title].join('|');
      return row;
    });
  }
  PR.seniorSlots = function (s) {
    if (!seniorRule(s.lv)) return 0;
    var round = decisionFor(s);
    return round ? (round.model === 'profile-v2' ? round.slots : 1) : annualSeats(s, s.date.y).length;
  };
  function rivalCount(s, slots) {
    var rule = seniorRule(s.lv) || {};
    var perSeat = rule.applicantsPerSeat || S0().seniorVacancies.applicantsPerSeat;
    return slots ? Math.max(slots + 1, Math.ceil(slots * perSeat)) - 1 : 0;
  }
  /* 只计算，不写状态。平调保留同级进度，实际提级/降级后的任期从头计算。 */
  PR.vacancyProgress = function (s) {
    var rule = seniorRule(s.lv);
    if (!rule) return null;
    var rankMonth = s.lastPromoMonth || 0, count = 0;
    var checks = (s.seniorVacancyChecks || []).filter(function (r) {
      return r.lv === s.lv && r.rankMonth === rankMonth;
    });
    if (checks.length) count = Math.max.apply(null, checks.map(function (r) { return r.attempt; }));
    else {
      /* 旧档只能认定仍有记录的那一次考察，不猜测此前未留档的无缺核验。 */
      var entryYear = s.date.y - Math.floor(((s.stats.months || 0) - rankMonth) / 12);
      if ((s.seniorRounds || []).some(function (r) {
        return r.lv === s.lv && r.y >= entryYear && !(s.seniorVacancyChecks || []).some(function (checked) {
          return checked.lv === r.lv && checked.y === r.y;
        });
      })) count = 1;
    }
    var c = S0().seniorVacancies;
    return { count: count, attempt: count + 1, rankMonth: rankMonth,
      opening: +Math.min(c.openingCap, rule.opening + count * c.openingStep).toFixed(4),
      step: c.openingStep, cap: c.openingCap };
  };

  /* 资格检查不调用 prob，供玩家、组织通道和画像生成共用，避免生成时递归。 */
  PR.qualification = function (s) {
    var row = S0().base[s.lv];
    if (!row) return { ok: false, max: true, reason: '已到最高职级', items: [] };
    var E = ST.rt.engine, frozen = ST.svc.punish && ST.svc.punish.frozen(s);
    var waitY = frozen ? ST.svc.punish.waitYears(s) : 0;
    var ly = E.getTenure(s, 'rank'), py = E.getTenure(s, 'post');
    var need = gateOf(s.lv), got = PR.norms(s).detail.polPts;
    /* 排队层（部委/省厅非一把手，lv<=6）政绩门槛按非一把手量级折半：
     * 门槛按一把手项目政绩校准（lv6 需 145），而排队座位无项目主导权，
     * 实测 robust 经营 32 年累计仅 64–96、lv6→7 到达率 50% 且中位间隔
     * 15.9 年，卡点全是政绩不足——与「年限+绩效排队」裁定相悖（2026-12-20
     * 残留清理子任务B 实测，_dev/queue-tier-validation.js）。折半后仍保留
     * 政绩门槛，只是按该座位真实供给量级。 */
    if (typeof need === 'number' && PR.competitionTier(s) === 'queue')
      need = Math.round(need * 0.5);
    var items = [
      { key: 'lvYears', label: '层级年限', cur: ly,
        curText: ly + ' 年 ' + E.tenureMonths(s, 'rank') + ' 月',
        need: row.minYears, unit: '年', ok: ly >= row.minYears,
        reason: '未满最低任职年限 ' + row.minYears + ' 年' },
      { key: 'postYears', label: '岗位年限', cur: py,
        curText: py + ' 年 ' + E.tenureMonths(s, 'post') + ' 月',
        need: 1, unit: '年', ok: py >= 1,
        reason: '当前岗位未满 1 年（' + py + ' 年），不能调动' },
      { key: 'punish', label: '处分冻结', cur: frozen ? '剩 ' + waitY + ' 年' : '无',
        need: '无', ok: !frozen, reason: '处分期内不得晋升（尚需 ' + waitY + ' 年）' },
      { key: 'retire', label: '在岗年龄', cur: s.age + ' 岁',
        need: '< ' + E.retireAge(s) + ' 岁', ok: s.age < E.retireAge(s), reason: '已到退休年龄' }
    ];
    var blocked = fitnessBlock(s), seniorBlocked = seniorQualification(s);
    /* 五本账效应（2026-12-20 梯度化）：口碑账向下——低口碑按
     * repGradient 压概率/评分，lv6 以上极低（<5）才冻结资格；上级信任
     * 向上——过低暂缓提拔。 */
    if (s.lv >= 6 && (s.attrs.rep || 0) < 5) items.push({ key: 'repFloor',
      label: '群众口碑', cur: '极低', curText: '群众基础严重不牢', need: '口碑回升',
      ok: false, reason: '群众口碑极低，群众基础严重不牢，冻结本轮晋升资格' });
    if (s.lv >= 6 && (s.attrs.net || 0) < 25) items.push({ key: 'trustFloor',
      label: '上级信任', cur: '不足', curText: '上级信任不足', need: '信任回升',
      ok: false, reason: '上级信任不足，暂缓提拔到核心岗位' });
    if (blocked) items.push(Object.assign({ ok: false }, blocked));
    if (typeof need === 'number') items.push({ key: 'pol', label: '政绩积累',
      cur: got >= need ? '已达本级要求' : '未达本级要求',
      curText: got >= need ? '政绩积累已达本级要求' : '政绩积累未达本级要求',
      need: '达到本级要求', ok: got >= need,
      reason: '政绩积累未达本级要求' });
    var RG = (S0().formula || {}).riskGate;
    if (RG && s.lv >= RG.fromLv) items.push({ key: 'risk', label: '风险账',
      cur: (s.reviewRisk || 0) < RG.max ? '可控' : '偏高',
      curText: (s.reviewRisk || 0) < RG.max ? '风险账可控' : '风险账偏高',
      need: '风险可控',
      ok: (s.reviewRisk || 0) < RG.max,
      reason: '风险账偏高，暂缓晋升' });
    if (seniorBlocked) items.push(Object.assign({ ok: false,
      reason: seniorBlocked.label + '：' + seniorBlocked.need }, seniorBlocked));
    if (s.over) items.unshift({ key: 'over', label: '本局状态', cur: '已结束',
      need: '在岗', ok: false, reason: '本局已结束' });
    if (s.pendingOffer) items.unshift({ key: 'pending', label: '待择岗', cur: '岗位未选定',
      need: '先完成择岗', ok: false, reason: '已有待择岗安排，先完成任命' });
    var failed = items.filter(function (x) { return !x.ok; })[0];
    return { ok: !failed, items: items, reason: failed ? failed.reason : '' };
  };

  function weighted(rng, rows) {
    var total = rows.reduce(function (n, r) { return n + r.weight; }, 0);
    if (!rows.length || total <= 0) return null;
    var roll = rng.next() * total;
    for (var i = 0; i < rows.length; i++) {
      roll -= rows[i].weight;
      if (roll < 0) return rows[i];
    }
    return rows[rows.length - 1];
  }
  /* 每名画像只取局种子、年与职级。换岗、属性增强、查看或读档不改变名单。
   * 不缓存分数，配置变化会作用于尚未作出的决定；已决轮次用存档快照。 */
  PR.seniorCandidates = function (s) {
    var c = S0().seniorVacancies, rule = seniorRule(s.lv), round = decisionFor(s);
    if (!rule) return [];
    if (round) return round.model ? round.candidates.map(function (r) {
      return { id: r.id, label: r.label, profile: r.profile };
    }) : [];
    var R = ST.svc.rng, PP = ST.svc.postpath, ranks = ST.cfg.ranks, out = [];
    var rivals = rivalCount(s, PR.seniorSlots(s));
    for (var i = 0; i < rivals; i++) {
      var rng = roundRng(s, 'profile-' + i, s.date.y);
      for (var attempt = 0; attempt < c.profileAttempts; attempt++) {
        var ed = weighted(rng, c.education), rows = (c.benchmarks || {})[s.lv] || [];
        if (!rows.length || !ed) break;
        var matching = rows.filter(function (row) { return row.education === ed.key; });
        if (!matching.length) matching = rows.filter(function (row) { return row.education === 'bachelor'; });
        if (!matching.length) break;
        var benchmark0 = rng.pick(matching), education = benchmark0.education;
        /* 对手个体抖动（2026-12-22 调速）：此前同行对手分数完全相同，
         * 16 名对手录取线恒等于最高行、四分位距为 0，是墙不是竞争。
         * 量级照 namedRivalProfile，走同一 rng 流保种子确定性。 */
        var benchmark = Object.assign({}, benchmark0, {
          pol: benchmark0.pol * (0.88 + rng.next() * 0.24),
          perf: Math.round(benchmark0.perf + (rng.next() * 10 - 5)),
          net: Math.round(benchmark0.net + (rng.next() * 16 - 8)),
          sub: Math.round(benchmark0.sub + (rng.next() * 16 - 8)),
          rep: Math.round(benchmark0.rep + (rng.next() * 16 - 8)),
          risk: Math.round(benchmark0.risk + (rng.next() * 12 - 6)),
          history: (benchmark0.history || []).map(function (h) {
            return Math.round(h + (rng.next() * 8 - 4)); }) });
        var arrival = ranks.educationStartAge[education];
        for (var lv = ranks.educationStartLv[education]; lv < s.lv; lv++)
          arrival += S0().base[lv].minYears;
        var min = S0().base[s.lv].minYears;
        var max = Math.min(min + c.tenureExtra, ranks.byLv(s.lv).retireAge - 1 - arrival);
        if (max < min) continue;
        var ly = rng.irange(min, max), py = rng.irange(1, Math.min(ly, 5));
        var months = (arrival + ly - ranks.educationStartAge[education]) * 12;
        var profile = { seed: R.derive(s.seed, 'senior-person|' + s.date.y + '|' + s.lv + '|' + i),
          lv: s.lv, age: arrival + ly, education: education, date: { y: s.date.y, m: 1 },
          stats: { months: months }, lastPromoMonth: months - ly * 12, lastMoveMonth: months - py * 12,
          attrs: { health: 85, net: benchmark.net, sub: benchmark.sub, rep: benchmark.rep },
          reviewRisk: benchmark.risk, punish: [], perfLog: [], polLedger: [],
          synthetic: true, profileKind: 'career-benchmark', benchmarkId: benchmark.id, post: {} };
        if (benchmark.punish !== 'clean') profile.punish.push({ level: benchmark.punish,
          y: s.date.y - 4, m: 1, endY: s.date.y - 1, released: true, note: '已解除的履历处分' });
        var band = rng.pick(PP.bandPool(s.lv)), entries = ST.cfg.posts.sysPosts(band, s.lv);
        if (!entries.length) continue;
        profile.post = PP.sysCandidate(profile, rng, { band: band, lv: s.lv, entry: rng.pick(entries) });
        if (!profile.post || ST.svc.offers.isIdlePost(profile.post) ||
            !ST.svc.office.assess({ lv: profile.lv, post: {}, date: profile.date }, profile.post, 'rotate').ok) continue;
        profile.perf = { year: s.date.y - 1, score: benchmark.perf };
        profile.perf.band = ST.svc.perf.band(profile.perf.score);
        for (var back = 3; back >= 1; back--) {
          var perf = benchmark.history[3 - back];
          profile.perfLog.push({ year: s.date.y - back, score: perf, band: ST.svc.perf.band(perf),
            synthetic: true });
        }
        profile.polLedger.push({ y: Math.max(0, s.date.y - 1), m: 12,
          amount: benchmark.pol * (rule.benchmarkPolScale || 1), note: '普通玩法履职基准 · ' + benchmark.id, synthetic: true });
        /* 画像不凭空获得重大办成、招商、清廉风评等奖励。 */
        if (!PR.qualification(profile).ok) continue;
        /* 对手有名有姓（2026-12-20 校准轮）：名字由实体生成器按
         * 局种子确定性生成并记入生涯账，同名不重复；基准档案
         * 只供履历量级，不再以「候选人N」匿名出场。 */
        var rivalName = ST.svc.entity && ST.svc.entity.claimPerson
          ? ST.svc.entity.claimPerson(s, 'senior-rival|' + s.date.y + '|' + s.lv + '|' + i)
          : '候选人' + (i + 1);
        profile.name = rivalName;
        out.push({ id: 'candidate-' + (i + 1),
          label: rivalName + '（' + (profile.post.title || '同级干部') + '）',
          name: rivalName, profile: profile });
        break;
      }
    }
    return out;
  };

  function tieOf(s, id) { return roundRng(s, 'tie-' + id, s.date.y).s; }
  function compare(a, b) {
    return b.score - a.score || a.tie - b.tie || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  }
  PR.seniorStanding = function (s) {
    var rule = seniorRule(s.lv), round = decisionFor(s);
    if (!rule || round && !round.model) return null;
    var candidates = round ? round.candidates : PR.seniorCandidates(s).map(function (r) {
      return Object.assign({}, r, PR.seniorScore(r.profile), { tie: tieOf(s, r.id) });
    });
    var player = { id: 'player', label: '你', player: true,
      score: round ? round.playerScore : PR.seniorScore(s).score, tie: tieOf(s, 'player') };
    var rows = candidates.concat([player]).sort(compare);
    var rank = rows.indexOf(player) + 1;
    var slots = PR.seniorSlots(s), complete = !!slots &&
      (round ? true : candidates.length === rivalCount(s, slots));
    return { model: round ? round.model : S0().seniorVacancies.model,
      complete: complete, slots: slots, admitted: complete && rank <= slots,
      rank: rank, total: rows.length, playerScore: player.score,
      cutoffScore: slots && rows[slots - 1] ? rows[slots - 1].score : null,
      rivalScore: candidates.length ? Math.max.apply(null, candidates.map(function (r) { return r.score; })) : null,
      candidates: candidates, rows: rows };
  };
  /* ---- 高配竞争与中央进出判定（2026-12-20 接线轮）----
   * 复用补缺评分 seniorScore 与基准履历量级，对手有名有姓。
   * 高配语义不变：常委席空缺考察二选一，下级书记胜出晋升一格
   * 直接入常，副职胜出只得常委身份；落选者从未入常、无降格。
   * 中央进出走补缺竞争中央版，无全会卡口；副国级以上任期
   * 60 月、极少轮换，届满默认连任/分工调整。 */
  function namedRivalProfile(s, key, lv, title) {
    var c = S0().seniorVacancies;
    var rng = ST.svc.rng.at(s.seed, 'named-rival|' + key + '|' + s.date.y);
    var rows = (c.benchmarks || {})[Math.min(11, Math.max(8, lv))] || [];
    var bench0 = rows.length ? rng.pick(rows) :
      { pol: 220, perf: 82, net: 58, sub: 68, rep: 59, risk: 28, history: [82, 82, 82] };
    /* 对手个体差异：同基准行被多名对手抽中时评分并列（中央对手
     * 0.783/0.790 三人同分），按 key 确定性抖动各指标，量级不变。 */
    var bench = Object.assign({}, bench0, {
      pol: bench0.pol * (0.88 + rng.next() * 0.24),
      perf: Math.round(bench0.perf + (rng.next() * 10 - 5)),
      net: Math.round(bench0.net + (rng.next() * 16 - 8)),
      sub: Math.round(bench0.sub + (rng.next() * 16 - 8)),
      rep: Math.round(bench0.rep + (rng.next() * 16 - 8)),
      risk: Math.round(bench0.risk + (rng.next() * 12 - 6)) });
    var name = ST.svc.entity && ST.svc.entity.claimPerson
      ? ST.svc.entity.claimPerson(s, 'rival|' + key + '|' + s.date.y)
      : title;
    var months = (s.stats && s.stats.months) || 240;
    return { name: name, title: title, lv: lv,
      profile: { seed: s.seed, lv: lv, age: s.age, education: 'bachelor',
        date: { y: s.date.y, m: 1 }, stats: { months: months },
        lastPromoMonth: months - 36, lastMoveMonth: months - 24,
        attrs: { health: 85, net: bench.net, sub: bench.sub, rep: bench.rep },
        reviewRisk: bench.risk, punish: [], perfLog: [],
        perf: { year: s.date.y - 1, score: bench.perf,
          band: ST.svc.perf.band(bench.perf) },
        polLedger: [{ y: s.date.y - 1, m: 12, amount: bench.pol * ((seniorRule(lv) || {}).benchmarkPolScale || 1) * (lv >= 8 ? 1 : 0.35 + 0.06 * lv),
          note: '履职基准', synthetic: true }],
        post: { band: lv >= 11 ? 'central' : lv >= 9 ? 'province' : 'city',
          title: title } } };
  }
  PR.judgeStandingContest = function (s, band) {
    var isProv = band === 'province';
    var viceTitle = isProv ? '副省长' : '副市长';
    var lowerTitle = isProv ? '市委书记' : '县委书记';
    var viceLv = isProv ? 9 : 7, lowerLv = isProv ? 8 : 6;
    var playerIsLower = s.lv === lowerLv &&
      /书记/.test(String((s.post && s.post.title) || ''));
    var playerIsVice = s.lv === viceLv &&
      String((s.post && s.post.title) || '').indexOf(viceTitle) >= 0;
    function entry(kind, title, lv, isPlayer) {
      if (isPlayer) return { kind: kind, name: '你', title: title, lv: lv,
        player: true, score: PR.seniorScore(s).score };
      var rival = namedRivalProfile(s,
        'standing-' + band + '-' + kind, lv, title);
      return { kind: kind, name: rival.name, title: title, lv: lv,
        player: false, score: PR.seniorScore(rival.profile).score };
    }
    var vice = entry('vice', viceTitle, viceLv, playerIsVice);
    var lower = entry('gaopei', lowerTitle, lowerLv, playerIsLower);
    var winner = lower.score > vice.score ? 'gaopei' : 'vice';
    var result = { band: band, seat: isProv ? '省委常委席位' : '市委常委席位',
      candidates: [vice, lower], winner: winner,
      winnerName: winner === 'gaopei' ? lower.name : vice.name,
      playerWon: (winner === 'gaopei' && playerIsLower) ||
        (winner === 'vice' && playerIsVice),
      promotion: winner === 'gaopei'
        ? { fromLv: lowerLv, toLv: viceLv, note: lowerTitle + '晋升一格直接入常（高配）' }
        : null,
      outcome: winner === 'gaopei'
        ? lower.name + '（' + lowerTitle + '）考察胜出，晋升并直接入常；' +
          vice.name + '落选，保持普通' + viceTitle + '、分工不变'
        : vice.name + '（' + viceTitle + '）考察胜出入常；' + lower.name +
          '保持' + lowerTitle + '常态任职' };
    if (ST.svc.matterCore && ST.svc.matterCore.standingContestFor)
      result.defs = ST.svc.matterCore.standingContestFor(band, winner).defs;
    s.standingContestLog = s.standingContestLog || [];
    s.standingContestLog.push({ y: s.date.y, band: band, winner: winner,
      winnerName: result.winnerName, playerWon: result.playerWon });
    return result;
  };
  /* 副职高配判定（2026-12-20 残留清理）：副市长/副省长兼下级
   * 书记席同样是考察竞争——下级书记之间比评分，胜出者晋升一格
   * 兼任副职；呈现与常委高配一致（对手名+双方评分+结论），
   * 不再只有安排说明。 */
  PR.judgeDeputyHighConfig = function (s, band) {
    var isProv = band === 'province';
    var viceTitle = isProv ? '副省长' : '副市长';
    var lowerTitle = isProv ? '市委书记' : '县委书记';
    var viceLv = isProv ? 9 : 7, lowerLv = isProv ? 8 : 6;
    var rival = namedRivalProfile(s, 'deputy-high-' + band, lowerLv, lowerTitle);
    var player = { kind: 'player', name: '你', title: lowerTitle, lv: lowerLv,
      player: true, score: PR.seniorScore(s).score };
    var rivalRow = { kind: 'rival', name: rival.name, title: lowerTitle,
      lv: lowerLv, player: false, score: PR.seniorScore(rival.profile).score };
    var playerWon = player.score >= rivalRow.score;
    var winner = playerWon ? player : rivalRow;
    return { band: band, seat: viceTitle + '兼' + lowerTitle,
      candidates: [player, rivalRow], winnerName: winner.name,
      playerWon: playerWon,
      promotion: playerWon ? { fromLv: lowerLv, toLv: viceLv,
        note: lowerTitle + '晋升一格，兼任' + viceTitle + '（副职高配）' } : null,
      outcome: playerWon
        ? '你考察胜出，晋升并兼任' + viceTitle + '；' + rival.name +
          '保持' + lowerTitle + '常态任职'
        : rival.name + '（' + lowerTitle + '）考察胜出，晋升并兼任' +
          viceTitle + '；你保持常态任职' };
  };
  /* 中央席位空缺概率：副国级以上极少轮换，任期未满基本不空缺，
   * 届满以连任/分工调整为主，轮换是例外。 */
  PR.centralVacancyChance = function (s) {
    if (s.lv < 11) return null;
    var months = Math.max(0, ((s.stats && s.stats.months) || 0) -
      (s.lastMoveMonth || 0));
    if (months < 36) return 0.05;
    if (months < 60) return 0.15;
    return 0.5;
  };
  PR.judgeCentralContest = function (s, target) {
    var specs = {
      member: { seat: '政议局委员席位', fromLv: 10, toLv: 11,
        rivals: [['省委书记', 10], ['部长', 10], ['省长', 10]] },
      standing: { seat: '政议局常委席位', fromLv: 11, toLv: 12,
        rivals: [['副总理', 11], ['中央组织部部长', 11], ['省委书记', 11]] },
      chairman: { seat: '中央委员会主席', fromLv: 12, toLv: 13,
        rivals: [['总理', 12], ['全国民大常委会主任', 12], ['中央纪委书记', 12]] }
    };
    var spec = specs[target] || specs.member;
    var player = { name: '你', title: (s.post && s.post.title) || '现职',
      lv: s.lv, player: true, score: PR.seniorScore(s).score };
    var rivals = spec.rivals.map(function (r, i) {
      var rival = namedRivalProfile(s, 'central-' + target + '-' + i, r[1], r[0]);
      return { name: rival.name, title: r[0], lv: r[1], player: false,
        score: PR.seniorScore(rival.profile).score };
    });
    var rows = rivals.concat([player]).sort(function (a, b) {
      return b.score - a.score; });
    var won = rows[0] === player;
    var result = { target: target, seat: spec.seat, fromLv: spec.fromLv,
      toLv: spec.toLv, candidates: rows, playerWon: won,
      winnerName: rows[0].name,
      vacancyChance: PR.centralVacancyChance(s),
      outcome: won
        ? '考察排序第一，你补缺' + spec.seat + '（无全会卡口，任命落账）'
        : rows[0].name + '（' + rows[0].title + '）排序在前补缺' + spec.seat +
          '，你保持现职；组织已就考察结果谈话说明' };
    s.centralContestLog = s.centralContestLog || [];
    s.centralContestLog.push({ y: s.date.y, target: target, won: won,
      winnerName: result.winnerName });
    return result;
  };
  /* 查看只展示待核验机会（不露内部概率）；实际申请/组织考察才查供给并计次。
   * 已查结果整年固定，后续查看、换岗、换通道、读档都不能重新核验。 */
  PR.vacancy = function (s) {
    var rule = seniorRule(s.lv);
    if (!rule) return null;
    var c = S0().seniorVacancies, round = decisionFor(s), checked = vacancyCheckFor(s);
    var progress = PR.vacancyProgress(s);
    var meta = { progress: progress, attempt: checked ? checked.attempt : progress.attempt,
      opening: checked ? checked.opening : progress.opening };
    function result(status, text, extra) { return Object.assign({}, meta, { status: status, text: text }, extra); }
    if (round) return result('filled', round.won ? '本轮已通过考察' : '本轮未进入晋升录取范围',
      checked ? null : { attempt: null, opening: null });
    if (checked && checked.status !== 'open')
      return result(checked.status, '本年度第 ' + checked.attempt + ' 次核验：' +
        (checked.status === 'none' ? '无可补缺席位' : '暂无可任命席位') + '，本年不再重复核验');
    if (s.date.m < c.firstMonth || s.date.m > c.lastMonth)
      return result('outside', '当前不在补缺期');
    if (!checked) return result('ready', '第 ' + progress.attempt + ' 次补缺核验待提交');
    var seats = annualSeats(s, checked.y).filter(function (seat) {
      return ST.svc.office.assess(s, seat, 'promote').ok;
    });
    if (!seats.length)
      return result('unavailable', '暂无可任命的席位');
    return result('open', seats.length === 1 ? '空缺：' + seats[0].deptName + ' · ' + seats[0].title :
      '本轮有 ' + seats.length + ' 个可任命实缺', { seat:seats[0], seats:seats });
  };

  function inspectVacancy(s) {
    var progress = PR.vacancyProgress(s), status = 'none';
    if (roundRng(s, 'opening', s.date.y).next() < progress.opening) {
      var seats = annualSeats(s, s.date.y).filter(function (seat) {
        return ST.svc.office.assess(s, seat, 'promote').ok;
      });
      status = seats.length ? 'open' : 'unavailable';
    }
    s.seniorVacancyChecks = s.seniorVacancyChecks || [];
    s.seniorVacancyChecks.push({ y: s.date.y, lv: s.lv, rankMonth: progress.rankMonth,
      attempt: progress.attempt, opening: progress.opening, status: status });
    return PR.vacancy(s);
  }

  /* 录取后只从本年度岗位池任命；不接受空池兜底或同年的第二次考察。 */
  PR.seniorAppointments = function (s, placement) {
    var round = decisionFor(s);
    if (!seniorRule(s.lv) || !round || !round.won) return [];
    /* 旧存档没有安置类别，按旧年度算法复原已经获准的席位。 */
    var legacy = !placement && s.pendingOffer && s.pendingOffer.seniorYear != null &&
      s.pendingOffer.placement == null;
    var seats = round.model === 'profile-v2' ? JSON.parse(JSON.stringify(round.seats)) :
      ST.svc.offers.seniorSeats(s, round.y, !!legacy);
    return seats.filter(function (seat) {
      return ST.svc.office.assess(s, seat, 'promote').ok &&
        (!placement || (seat.type === 'idle') === (placement === 'idle'));
    });
  };
  PR.seniorAppointment = function (s) { return PR.seniorAppointments(s)[0] || null; };

  function contest(s, info) {
    var v = PR.vacancy(s);
    if (v.status !== 'ready' && v.status !== 'open')
      return { called: false, reason: v.text, info: info, vacancy: v.status };
    var standing = info.standing;
    if (!standing || !standing.complete)
      return { called: false, reason: '本轮候选名单尚未齐备，暂不考察', info: info, vacancy: 'unavailable' };
    var vacancyChecked = v.status === 'ready';
    if (vacancyChecked) v = inspectVacancy(s);
    if (v.status !== 'open') return { called: false, vacancyChecked: vacancyChecked,
      opening: v.opening, vacancyAttempt: v.attempt, reason: v.text, info: info, vacancy: v.status };
    var won = standing.rank <= standing.slots;
    s.seniorRounds = (s.seniorRounds || []).filter(function (r) { return r.lv !== s.lv; });
    s.seniorRounds.push({ y: s.date.y, lv: s.lv, won: won, model: standing.model,
      playerScore: standing.playerScore, playerRank: standing.rank, candidates: standing.candidates,
      slots: standing.slots, seats: JSON.parse(JSON.stringify(v.seats)) });
    return { called: true, ok: won, skip: false, info: info, vacancy: v.status, seat: v.seat, seats: v.seats,
      vacancyChecked: vacancyChecked, opening: v.opening, vacancyAttempt: v.attempt,
      rivalScore: standing.rivalScore, rank: standing.rank,
      reason: won ? '' : '本轮录取前 ' + standing.slots + ' 名，当前排名第 ' + standing.rank + ' 名，未进入录取范围' };
  }

  /* 竞争烈度按平台/职级分层（2026-12-20 wang 裁定，魔改不重构）：
   * 部委/省厅机关处级及以下非一把手竞争弱、排队晋升（年限+绩效
   * 为主）；县市地方主官与部门一把手起空缺驱动+有名对手；厅级
   * 以上补缺竞争全开（seniorRule）。其余低层级保留加权概率。 */
  PR.competitionTier = function (s) {
    if (seniorRule(s.lv)) return 'senior-vacancy';
    var post = s.post || {};
    var band = post.band || 'county';
    var kind = post.kind || 'staff';
    if (s.lv >= 5 && s.lv <= 7 &&
        (kind === 'chief' || PR.isLocalLeader(s))) return 'chief-vacancy';
    if (s.lv <= 6 && ['central', 'province', 'city'].indexOf(band) >= 0 &&
        ['staff', 'clerk', 'inner', 'deputy', 'exec'].indexOf(kind) >= 0)
      return 'queue';
    return 'weighted';
  };
  PR.prob = function (s) {
    var C = S0(), F = C.formula;
    var row = C.base[s.lv];
    if (!row) return null;                            // 已是最高级
    var sc = PR.S(s);
    var nm = sc.f;
    var senior = seniorRule(s.lv);
    var eduBoost = PR.educationBoost(s);
    if (senior) {
      var standing = PR.seniorStanding(s);
      return { from: s.lv, to: s.lv + 1, mode: row.mode, minYears: row.minYears,
        S: standing ? standing.playerScore : PR.seniorScore(s).score,
        pv: PR.pv(s).pv, p: null,
        rivals: standing && decisionFor(s) ? standing.total - 1 : rivalCount(s, PR.seniorSlots(s)),
        standing: standing,
        senior: true, stayFix: 0, eduBoost:eduBoost, f: sc.f, w: sc.w, norms: nm };
    }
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
    if (lim > 0 && postTenure(s) >= lim) p *= (F.electionYear || 1.5);
    /* 家庭不睦会影响晋升考量（3.1 P0063）：感情 <60 起折减，<40 折到 0.88 */
    if (ST.svc.family) p *= ST.svc.family.promoPenalty(s);
    /* 家庭助力（2026-11-14 用户需求）：择偶时标的条件（人脉/口碑/健康）婚后
     * 持续计入晋升考量，乘性加成（0.95~1.10 封顶）。与上面的不睦折减各算各的：
     * 对象条件好是顺风，感情烂照样拖后腿。 */
    var famBoost = (ST.svc.family && ST.svc.family.promoBonus) ? ST.svc.family.promoBonus(s) : 1;
    if (famBoost !== 1) p *= famBoost;
    /* 上级信任（新核心 trust→attrs.net）→ 过会概率（2026-11-08，用户口径：「人脉高，上级考查通过、上级调动、
     * 自主晋升的成功率更大」）。不推演具体人事操作，只把它内化成一个乘性校正：
     * 同样条件的两个人，上级信任高的那个更容易过会。中性值 50，上下各 15% 封顶。
     * 与 score.js T36 的 f3 权重不是一回事：那是「评分里给圈子多少分」，
     * 这是「评完分之后，过会这一关的通过率」——两道关，两道都要圈子。 */
    var NP = ST.cfg.effect && ST.cfg.effect.netProb;
    var netBoost = 1;
    if (NP) {
      netBoost = 1 + ((s.attrs.net || 0) - NP.mid) * NP.coef;
      netBoost = Math.max(NP.cap[0], Math.min(NP.cap[1], netBoost));
    }
    p *= netBoost;
    p *= eduBoost;
    /* 风评清廉（2026-11-09）：本年被评为「风评清廉」→ 过会率再乘一个小幅加成。
     * 与 S 的 +0.05 是两笔：S 影响「排名」，这里影响「过会」，都不改变门槛。 */
    var FMx = ST.cfg.effect && ST.cfg.effect.fame;
    var fameHit = !!(FMx && PR.fameOn(s));
    if (fameHit && FMx.pX) p *= FMx.pX;
    /* 竞争分层触发器：排队层概率主要由年限+绩效（竞争系数与
     * 人脉过会弱化）；主官层空缺驱动——有名对手评分差直接调
     * 概率，任期进度越接近届满空缺权重越高。 */
    var tier = PR.competitionTier(s), rival = null;
    if (tier === 'queue') {
      var E2 = ST.rt.engine;
      var yearsRatio = Math.min(1.6, E2.getTenure(s, 'rank') /
        Math.max(1, row.minYears));
      /* 系数校准（2026-12-20 残留清理子任务B 实测）：原式 p 中位 0.93–0.95
       * 全顶格，lv2→6 间隔与最低年限逐年相等、8 局无方差，绩效差异被封顶
       * 吞掉——「年限+绩效」只剩年限。下调基数、拉开绩效/年限梯度并给排队
       * 层单独封顶 0.82（停留修正仍可往上累），robust 绩效下 lv5/lv6
       * p≈0.65/0.55，仍高于主官层（lv6 中位 0.41），竞争弱的排序不变。 */
      /* 2026-12-22 调速：排队层是年限+绩效排队，绩效良好（f1≈0.84）
       * 且年限达标者应基本首轮过（wang：最优贴最低年限链），
       * 系数 0.78→1.00、封顶 0.82→0.92；绩效差者仍被 f1 拉开。 */
      p = Math.min(0.92, row.base * 1.00 * (0.55 + 0.65 * nm.f1) *
        (0.72 + 0.38 * yearsRatio) * eduBoost);
      comp = 1;
    } else if (tier === 'chief-vacancy') {
      var rivalTitle = (s.post && s.post.title) || '同级主官';
      var named = namedRivalProfile(s, 'chief-vacancy-' + s.lv, s.lv, rivalTitle);
      var rivalScore = PR.seniorScore(named.profile).score;
      rival = { name: named.name, title: rivalTitle,
        score: +rivalScore.toFixed(3) };
      var lim2 = PR.tenureLimit(s);
      var opening = lim2 > 0
        ? 0.90 + 0.10 * Math.min(1, postTenure(s) / lim2) : 0.97;
      p *= opening * Math.max(0.75, Math.min(1.5, 1.10 + 1.5 * (sc.S - rivalScore)));
    }
    /* 口碑梯度：低口碑压概率（排队/主官/加权三层一致），
     * 停留修正仍可累积，长期低口碑者晋升显著变慢而非卡死。 */
    var repFactor = PR.repGradient(s);
    p *= repFactor;
    /* B2（P0652）：内层封顶 0.85 —— base×g×bias 乘完停留修正之前先取 0.85 */
    p = Math.min(p, F.cap.inner);
    p = Math.min(p + stay, F.cap.outer);
    return {
      tier: tier, rival: rival,
      from: s.lv, to: s.lv + 1, mode: row.mode, minYears: row.minYears,
      S: +sc.S.toFixed(3), g: +g.toFixed(3), pv: pv, bias: +bias.toFixed(3),
      comp: comp, stayFix: stay, repFactor: repFactor, netBoost: +netBoost.toFixed(3), eduBoost: eduBoost, p: +p.toFixed(4),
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
    var qualification = PR.qualification(s);
    /* qualFail：资格闸拦截标记（2026-12-15 用户拍板）——外层考察窗命中但条件
     * 不符，考察未发起；面板据此单列「条件不符 X 次」，不计入实际考察次数。 */
    if (!qualification.ok) return { called: false, qualFail: true, reason: qualification.reason, info: info };
    if (info.senior) return contest(s, info);

    var rng = ST.svc.rng.stream(s, 'promo');
    var roll = rng.next();
    var ok = roll < info.p;
    /* 破格提拔（P0637，cfg.score.formula.special.breakGlass；2026-12-08 接入）：
     * 晋升已通过、无未解除处分、政绩单项（f₂）不低于 polGE、S 不低于 SGE 时，
     * 再以 prob 的概率跳过一级——晋升候选按 lv+2 生成（engine 置 s._skipLevel）。 */
    var skip = false;
    var BG = S0().formula && S0().formula.special && S0().formula.special.breakGlass;
    if (ok && !seniorRule(s.lv + 1) && BG && BG.prob > 0) {
      var noOpen = !(BG.noOpenPunish && ST.svc.punish && ST.svc.punish.frozen(s));
      var sc2 = PR.S(s);
      if (noOpen && sc2.f.f2 >= BG.polGE && sc2.S >= BG.SGE) skip = rng.next() < BG.prob;
    }
    /* 通过考察只产生提拔结果；职级、工资与任期在实际任命时更新。 */
    return { called: true, roll: +roll.toFixed(4), ok: ok, skip: skip, info: info };

  };
  /* 上次考察结果快照（供视图回看）：成功、失败、补缺无缺都写；
   * 只留年月、结论、排序、对手名与职务、长短板，不含精确分/概率。
   * 视图层也可经此入口补写高配/中央席位判定结果。 */
  PR.recordInspection = function (s, snap) {
    if (!s || !snap) return null;
    var cands = (snap.candidates || []).map(function (c) {
      return { name: c.name || c.label || '', title: c.title ||
        (c.profile && c.profile.post ? c.profile.post.title : '') || '',
        player: !!c.player };
    }).filter(function (c) { return c.name; });
    s.lastInspection = {
      y: snap.y != null ? snap.y : (s.date && s.date.y),
      m: snap.m != null ? snap.m : (s.date && s.date.m),
      ok: !!snap.ok, senior: !!snap.senior,
      seat: snap.seat || null,
      rank: snap.rank || null, total: snap.total || null,
      slots: snap.slots || null,
      strong: (snap.strong || []).slice(), weak: (snap.weak || []).slice(),
      candidates: cands,
      reason: snap.reason || ''
    };
    return s.lastInspection;
  };
  function inspectionBandsOf(s) {
    try {
      var f = PR.S(s).f;
      var names = [['绩效', f.f1], ['政绩', f.f2], ['人脉', f.f3],
        ['僚属', f.f4], ['口碑', f.f5], ['廉洁', f.f7]]
        .filter(function (x) { return typeof x[1] === 'number'; })
        .sort(function (a, b) { return b[1] - a[1]; });
      if (!names.length) return { strong: [], weak: [] };
      return { strong: names.slice(0, 2).map(function (x) { return x[0]; }),
        weak: names.slice(-2).reverse().map(function (x) { return x[0]; }) };
    } catch (e) { return { strong: [], weak: [] }; }
  }
  function snapshotFromResult(s, result) {
    if (!result || (!result.called && !result.vacancyChecked)) return;
    var info = result.info || {}, standing = info.standing || null;
    var bands = inspectionBandsOf(s);
    var cands = [];
    if (standing && standing.rows) cands = standing.rows;
    else if (info.rival) cands = [{ name: info.rival.name, title: info.rival.title },
      { name: '你', title: (s.post && s.post.title) || '现职', player: true }];
    var seat = null;
    if (result.seat) seat = (result.seat.deptName ? result.seat.deptName + ' · ' : '') +
      (result.seat.title || '');
    else if (result.seats && result.seats.length > 1)
      seat = result.seats.length + ' 个可任命席位';
    PR.recordInspection(s, {
      ok: !!result.ok, senior: !!info.senior, seat: seat,
      rank: result.rank || (standing ? standing.rank : null),
      total: standing ? standing.total : null,
      slots: standing ? standing.slots : null,
      strong: bands.strong, weak: bands.weak, candidates: cands,
      reason: result.ok ? '考察通过，进入择岗；选定岗位后任命生效。'
        : result.vacancyChecked && !result.called
          ? '本年度补缺核验已完成：' + (result.reason || '暂无可任命席位') + '。'
          : info.senior ? '未进入本轮录取范围，本年度不再重复考察。'
          : '本次考察未通过。补齐短板、积累任职与政绩后再申请。'
    });
  }
  /* 只记录实际调用结果；canApply/prob 等阅读入口不产生诊断记录或掷骰。 */
  var tryPromotion = PR.tryPromote;
  PR.tryPromote = function (s, opt) {
    var result = tryPromotion(s, opt);
    if (ST.svc.career) ST.svc.career.attempt(s, opt, result);
    snapshotFromResult(s, result);
    return result;
  };

  /* ---------------- 自主申请晋升的条件清单（6.2 / 6.4） ----------------
   * 玩家要能看见「我离晋升还差什么」，否则整局都不知道自己在哪儿。 */
  PR.canApply = function (s) {
    var info = PR.prob(s);
    if (!info) {
      return { ok: false, max: true, items: [{ label: '已到最高职级', cur: '—', need: '—', ok: true }] };
    }
    /* 待择岗未定：上级已经决定提拔/调动，只是岗位还没选定，此时不能再走
     * 「自行申请」这条通道（用户 m02947③：不得出现「上级说能升、自请又失败」）。 */
    if (s.pendingOffer) {
      return {
        ok: false, max: false, pending: true, S: info.S, pv: info.pv, p: info.p,
        senior: !!info.senior, standing: info.standing, rivals: info.rivals,
        vacancyProgress: info.senior ? PR.vacancyProgress(s) : null,
        items: [{ key: 'pending', label: '待择岗', cur: '岗位未选定', need: '先完成择岗', ok: false }]
      };
    }

    var qualification = PR.qualification(s), items = qualification.items;
    /* 风评清廉（2026-11-09）：本年被评上就给一行提示，让玩家知道「干净」也有回报。
     * 不写成「必升」，只写「本年评估更有利」——它是概率不是承诺。 */
    if (PR.fameOn(s)) {
      items.push({ key: 'fame', label: '风评清廉', cur: '本年在册', need: '—', ok: true });
    }
    var qualified = qualification.ok;
    var vacancy = info.senior && qualified ? PR.vacancy(s) : null;
    if (vacancy && (vacancy.status === 'ready' || vacancy.status === 'open') &&
        (!info.standing || !info.standing.complete))
      vacancy = { status: 'unavailable', text: '本轮候选名单尚未齐备' };
    if (vacancy) items.push({ key: 'vacancy', label: '高层席位', cur: vacancy.text,
      need: '本年可核验补缺机会', ok: vacancy.status === 'ready' || vacancy.status === 'open' });
    var allOk = qualified && (!vacancy || vacancy.status === 'ready' || vacancy.status === 'open');
    return {
      ok: allOk, items: items, p: info.p, S: info.S, pv: info.pv,
      comp: info.comp, to: info.to, fame: !!info.fame, senior: !!info.senior,
      qualified: qualified, vacancy: vacancy, rivals: info.rivals, standing: info.standing,
      vacancyProgress: info.senior ? PR.vacancyProgress(s) : null,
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
     * 只用于平级重用，不影响晋升资格。健康 <60 的安置由引擎优先处理。 */
    var RPi = (ST.cfg.move && ST.cfg.move.retirePlacing) || {};
    if (s.post && s.post.idle && RPi.idleMoveCoef) score *= RPi.idleMoveCoef;
    return { score: +score.toFixed(4), S: +S.toFixed(4), attr: +attr.toFixed(4) };
  };

  /* 是否地方领导班子成员（6.2「地方领导」口径；2026-12-08 订正）：
   *   · 政府领导班子：正职与副职（含常务副县长／常务副市长）；
   *   · 党委领导班子：本级书记、副书记、常委，以及常委兼任的部门正职；
   *   · 民众代表大会领导班子：主任、副主任（乡镇为主席、副主席）。
   * 其余一律按「部门（条条）」处理：政府工作部门及其内设机构、法检监、闲职等。
   * 旧实现按层级判断（县、乡 5 年，市及以上 3 年），县局局长与县长同为 5 年、
   * 市长与省长反而只有 3 年，与配置本意相反。 */
  PR.isLocalLeader = function (s, post) {
    var p = post || (s && s.post) || {};
    if (ST.svc.office) {
      var id = ST.svc.office.describe(s, post);
      return id.band !== 'central' && id.leader && (id.committee || id.govHead ||
        id.sys === 'peoplecongress' && ['chief', 'chair', 'deputy', 'exec'].indexOf(id.kind) >= 0);
    }
    var C = ST.cfg.posts || {};
    var bare = String(p.title || '').replace(/^常务/, '').split('兼')[0];
    if (!bare) return false;
    if (C.CHIEF && C.CHIEF.test(bare)) return true;
    if (p.standing) return true;
    if (ST.svc.appoint && ST.svc.appoint.orgMembership) {
      var om = ST.svc.appoint.orgMembership(null, p);
      if (om && om.committee) return true;
    }
    if (C.postSys && C.postSys(p) === 'peoplecongress' &&
        ['chief', 'deputy', 'exec'].indexOf(p.kind) >= 0) return true;
    return false;
  };

  /* 任期届满（6.2）：地方领导 5 年、部门（条条）3 年；非领导职务不参与。
   * 到期换岗时年限重算，故只看现任岗位属于哪一类。 */
  PR.tenureLimit = function (s) {
    var T = (ST.cfg.move && ST.cfg.move.tenure) || {};
    var kind = (s.post && s.post.kind) || 'staff';
    if (T.nonLeadExempt && ['staff', 'clerk'].indexOf(kind) >= 0) return 0;   // 0 = 不参与
    return PR.isLocalLeader(s) ? (T.localYears || 5) : (T.deptYears || 3);
  };

  PR.decideMove = function (s, promoted) {
    var M = ST.cfg.move, OR = M.outcomeRule;
    var ms = PR.moveScore(s);
    if (promoted) return { outcome: 'promote', info: ms, reason: '晋升成功' };

    /* 只有「任期届满」这一年才判落点（调用方已保证），届时三种结果必居其一：
     * 重用 / 交流轮岗 / 边缘化 —— 6.2「届满一律平级，不降级」。 */
    var lim = PR.tenureLimit(s);
    var base = '届满 ' + lim + ' 年，';
    if (ms.score >= OR.reuseAt) return { outcome: 'reuse', info: ms, reason: base + '综合评价靠前，安排平级重用' };
    if (ms.score >= OR.stayAt) return { outcome: 'rotate', info: ms, reason: base + '综合评价居中，安排交流轮岗' };
    return { outcome: 'marginal', info: ms, reason: base + '综合评价靠后，转任二线岗位' };
  };

  /* ---------------- 平级三规则（用户 m15059：「只按公式出结果」） ----------------
   * 考察窗里先跑 tryPromote（晋升考察），未成再跑这里。
   *   ② 未届满：职位年限满足（windows.reusePostYears 满）、绩效良好及以上、调动综合分
   *      达到重用线（move.outcomeRule.reuseAt）→ 按概率重用：
   *      概率 = reuseChance ×（综合分 − 重用线）÷（1 − 重用线），未命中则原地不动。
   *      （2026-12-08 订正：旧写法满两年且良好即确定性重用，绩效良好的干部每两年必被平调。）
   *   ③ 到职位任期（postYears ≥ tenureLimit）：绩效合格及以上 → 平级轮岗；否则边缘化平调
   * 非领导职务 tenureLimit=0，不参与 ②③（6.2：届满强制轮换不含非领导）。
   * 综合分口径见 PR.moveScore：0.60×S + 0.40×属性加权，即用户口径 m01677
   * 「口碑/僚属/人脉/健康不进绩效，进调动时的加权」。 */
  /* 考察窗口概率由状态调制（2026-12-20 wang 裁定）：不做固定
   * 周期触发，随机性保留；任期进度/政绩达标/上级空缺/年龄
   * 窗口/绩效只调权重。履历间隔因此长短不一，不机械化。 */
  PR.windowChance = function (s) {
    var W = (ST.cfg.move && ST.cfg.move.windows) || {};
    var base = typeof W.monthlyChance === 'number' ? W.monthlyChance : 0.09;
    var factors = {};
    var lim = PR.tenureLimit(s);
    var py = postTenure(s);
    var progress = lim > 0 ? py / lim : Math.min(1, py / 3);
    factors.tenure = progress < 0.34 ? 0.55 : progress < 0.67 ? 0.9 :
      progress < 1 ? 1.35 : 1.8;
    var norms = PR.norms(s);
    var gate = gateOf(s.lv);
    var polRatio = gate ? norms.detail.polPts / gate : 1;
    factors.pol = polRatio < 0.7 ? 0.7 : polRatio < 1 ? 1 : 1.3;
    factors.vacancy = 1;
    if (seniorRule(s.lv)) {
      var vp = PR.vacancyProgress(s);
      if (vp && typeof vp.opening === 'number')
        factors.vacancy = 0.7 + vp.opening;
    }
    var rankRow = ST.cfg.ranks && ST.cfg.ranks.byLv
      ? ST.cfg.ranks.byLv(s.lv) : null;
    var retire = rankRow && rankRow.retireAge ? rankRow.retireAge : 60;
    var yearsLeft = retire - (s.age || 40);
    factors.age = yearsLeft <= 5 ? 1.25 :
      (s.age || 40) < 45 && s.lv >= 6 ? 1.1 : 0.95;
    var band = (s.perf && s.perf.band) || 'pass';
    factors.perf = band === 'excellent' ? 1.2 : band === 'good' ? 1.1 :
      band === 'fail' ? 0.6 : 1;
    var p = base * factors.tenure * factors.pol * factors.vacancy *
      factors.age * factors.perf;
    /* 资格已达标者组织应及时考察（2026-12-22 调速）：此前窗口概率
     * 不看层级年限是否达标，达标后还要等随机窗口数月、未达标时
     * 窗口却照开并可能平调重置岗位年限。达标（含政绩门）时月概率
     * 保底 0.32，年度两次上限不变——最优打法失败后数月内有第二次
     * 机会，而不是整年作废；未达标者维持状态调制原值。 */
    factors.eligible = 1;
    try {
      if (PR.qualification(s).ok) { factors.eligible = 3.5; p = Math.max(p, 0.32); }
    } catch (e) { /* 资格判定异常时不放大窗口 */ }
    return { p: Math.max(0.02, Math.min(0.45, p)), base: base,
      factors: factors, tenureProgress: +progress.toFixed(2),
      polRatio: +polRatio.toFixed(2) };
  };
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
    /* 中央席位进出：主席/常委不走平级轮岗降格，副国级五年
     * 任期未满不轮换（极少轮换口径）。 */
    if (s.lv >= 12) return { kind: 'stay', reason: '中央常委以上不安排平级轮岗' };
    if (s.lv === 11 && postTenure(s) < 5)
      return { kind: 'stay', reason: '副国级任期未满五年，极少轮换' };
    var B = { fail: 0, pass: 1, good: 2, excellent: 3 };
    var band = (s.perf && s.perf.band) || 'fail';
    var lim = PR.tenureLimit(s);
    var py = postTenure(s);
    var frozen = ST.svc.punish && ST.svc.punish.frozen(s);
    /* 硬约束（用户 2026-12-08）：平级调动须岗位任职满 1 年。
     * 下面的重用、轮岗门槛本就高于 1 年，这里显式写死，防止以后调低门槛时被绕过。 */
    if (py < 1) return { kind: 'stay', reason: '岗位任职未满 1 年，不安排平级调动' };
    /* 晋升资格临近/已达标时不平调（2026-12-22 调速）：平级重用/轮岗
     * 重置岗位年限，达标前一年内被平调会让岗位年限重新不满 1 年、
     * 晋升整年被堵——组织平调不应抹掉即将到点的晋升资格。
     * 距层级年限达标不足 12 个月（含已达标）一律原地等考察；
     * 届满轮岗同理让位于晋升（expire.promoteFirst 口径）。 */
    var rankRow2 = S0().base[s.lv];
    if (rankRow2 && !(s.post && s.post.idle) && ST.rt && ST.rt.engine) {
      var rankMonths = Math.max(0, ((s.stats && s.stats.months) || 0) -
        (s.lastPromoMonth || 0));
      if (rankMonths >= rankRow2.minYears * 12 - 12) {
        /* 但政绩门未过者不能原地困死：平调到能积累政绩的座位正是
         * 出路（博士 lv6 政绩 140/145 卡死实测）。只有政绩已达标
         * （或无政绩门）时才护住岗位年限。 */
        var polItem = PR.qualification(s).items.filter(function (x) {
          return x.key === 'pol'; })[0];
        if (!polItem || polItem.ok)
          return { kind: 'stay', reason: '晋升年限临近达标，暂不平级调动' };
      }
    }
    /* 班子账横向：僚属团结过低，组织被动轮岗换环境（未届满
     * 也动，但须满 2 年且概率触发，不机械）。 */
    if (lim > 0 && py >= 2 && (s.attrs.sub || 0) < 35 &&
        ST.svc.rng.stream(s, 'team-rotate').next() < 0.5) {
      return { kind: 'rotate', reason: '班子磨合不畅，组织安排平级轮岗换环境' };
    }
    if (lim > 0 && py >= lim) {
      if (B[band] >= B[W.rotateBand || 'pass'])
        return { kind: 'rotate', reason: '到职位任期（' + lim + ' 年）且绩效合格以上 → 平级轮岗' };
      return { kind: 'marginal', reason: '到职位任期但绩效不合格 → 边缘化平调' };
    }
    if (lim > 0 && !frozen && py >= (W.reusePostYears || 2) && B[band] >= B[W.reuseBand || 'good']) {
      var OR = (ST.cfg.move && ST.cfg.move.outcomeRule) || {};
      var score = PR.moveScore(s).score;
      var at = OR.reuseAt;
      var p = 0;
      if (typeof at === 'number' && score >= at) {
        p = (W.reuseChance || 0) * (at >= 1 ? 1 : (score - at) / (1 - at));
        /* 当年有大事以优秀档办结（P0637）：该次重用概率乘 greatReuseX */
        var SPx = ST.cfg.score && ST.cfg.score.formula && ST.cfg.score.formula.special;
        if ((s.yearGreat || 0) > 0 && SPx && SPx.greatReuseX) p *= SPx.greatReuseX;
        p = Math.max(0, Math.min(1, p));
      }
      var roll = p > 0 ? ST.svc.rng.stream(s, 'reuse').next() : 1;
      if (roll < p) {
        return { kind: 'reuse', reason: '任职 ' + py + ' 年、绩效良好以上，综合评价靠前 → 平级重用',
          p: +p.toFixed(3), score: score };
      }
      return { kind: 'stay', p: +p.toFixed(3), score: score, reason: p > 0
        ? '综合评价靠前，本次考察未获重用'
        : '综合评价尚未靠前，本次不安排平级重用' };
    }
    return { kind: 'stay' };
  };

  /* 停留修正的推进：未晋升则累加 step（不超过 cap），晋升后清零 */
  PR.bumpStay = function (s, promoted) {
    var C = S0(), row = C.base[s.lv];
    if (!row || seniorRule(s.lv)) { s.stayFix = 0; return; }
    if (promoted) { s.stayFix = 0; return; }
    s.stayFix = Math.min((s.stayFix || 0) + row.step, row.cap);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));

