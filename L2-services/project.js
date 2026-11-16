/* ============================================================================
 * L2-services / project.js —— 3.5.17 项目链队列（M2-4）
 * ----------------------------------------------------------------------------
 * 规格（P0509–P0511，见 L0-config/chain.js 的 _src）：
 *   · 大项目（S≥1.5）不按一件事件给一笔政绩，而是一条跨年推进的链，
 *     链上每个阶段是一件独立事件、各自结算一次政绩。
 *   · 阶段严格按序解锁，下一阶段最早可推送月 = 上一阶段结算月 + 最小间隔。
 *   · 链上节点必做，占当月三件名额之一，不进六件自选、不可跳过。
 *   · 调离结算：已结算笔次全保留；未走到的拿不到；
 *     落成时给启动者补「启动者贡献分 = 落成结算额 × (0.20 + 0.20×k/n)」。
 *
 * 事件实例仍然不落盘：项目里只存 {id, name, size, stageIdx, dates, starter, k, n}，
 * 链节点事件按 (id, stageIdx) 现算重建，与 generate.js 的口径一致。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = ST.svc.project = {};
  var CFG = function () { return ST.cfg.chain; };

  /* ---------------- 读配置 ---------------- */
  /* 规模键：配置里是 '1.5' / '2.0'，而 JS 里 2.0 的 String() 是 '2'，必须先归一 */
  P.sizeKey = function (size) {
    var n = Number(size) || 1.5;
    if (n >= 2) return '2.0';
    if (n >= 1.5) return '1.5';
    return '1.5';
  };
  P.sizeCfg = function (size) {
    return CFG().bySize[P.sizeKey(size)] || CFG().bySize['1.5'];
  };

  /* 某规模项目一共几阶段 / 每阶段多少月 */
  P.stagesOf = function (size) {
    var c = P.sizeCfg(size);
    return c.stages.map(function (i) { return CFG().stages[i]; });
  };

  /* 是否允许再起一条链：同时在建不超过 MAX_ACTIVE，且每次机会只有 START_CHANCE 概率
   * （现实里一个主官任内不会同时推很多个特大项目；这两个数都是调平参数） */
  P.MAX_ACTIVE = 2;      /* 同时在建最多两条（一条大项目 2 年走完，两条并行不至于断档） */
  P.START_CHANCE = 0.45; /* 摸到立项类事件时起的概率。0.08 时一局只起 2~3 条链，
                          * 政绩中位数被压在个位数，f₂ 恒为 0，政绩维度等于不存在。 */
  P.canStart = function (s) {
    var active = (s.projects || []).filter(function (p) { return !p.done; }).length;
    if (active >= P.MAX_ACTIVE) return false;
    return ST.svc.rng.stream(s, 'chainStart').chance(P.START_CHANCE);
  };

  /* ---------------- 建项目 ---------------- */
  P.start = function (s, opt) {
    s.projects = s.projects || [];
    var size = Number(opt.size) || 1.5;
    var c = P.sizeCfg(size);
    var stages = P.stagesOf(size);
    var p = {
      id: (s.projects.length + 1) + '-' + (s.date.y * 100 + s.date.m),
      name: opt.name || '重点项目',
      size: size,
      line: opt.line || 'gov',
      cluster: opt.cluster || 'commerce_soe',
      deptKey: opt.deptKey || (s.post && s.post.deptKey),
      place: opt.place || (s.post && s.post.place) || '',
      stages: stages.map(function (x) { return x.id; }),
      stageIdx: 0,
      monthsPerStage: c.monthsPerStage,
      startY: s.date.y, startM: s.date.m,
      lastY: s.date.y, lastM: s.date.m,     /* 上一阶段结算月 */
      k: 0, n: stages.length,               /* 任内推进完成阶段数 / 总阶段数 */
      starter: { name: s.name || '你', y: s.date.y },  /* 启动者贡献分归属 */
      settled: [],                          /* [{stage,tier,pol,y,m}] */
      done: false
    };
    s.projects.push(p);
    return p;
  };

  /* ---------------- 月推进：谁到期了 ---------------- */
  function monthsBetween(y1, m1, y2, m2) {
    return (y2 * 12 + m2) - (y1 * 12 + m1);
  }

  /* 最早到期待推的下一阶段（一月最多推一个链节点） */
  P.due = function (s) {
    var list = (s.projects || []).filter(function (p) { return !p.done; });
    var best = null, bestAt = null;
    list.forEach(function (p) {
      var st = p.stageIdx;
      if (st >= p.n) return;
      var gap = 0;
      if (st > 0) {
        /* 硬约束一：上一阶段结算月 + 最小间隔（取配置下限，避免 6 月规则把两阶段拉到一年） */
        gap = Math.max(CFG().minGapMonths, p.monthsPerStage - 1);
      }
      var passed = monthsBetween(p.lastY, p.lastM, s.date.y, s.date.m);
      if (passed >= gap) {
        var at = (p.lastY * 12 + p.lastM) + gap;
        if (bestAt === null || at < bestAt) { bestAt = at; best = p; }
      }
    });
    return best;
  };

  /* ---------------- 链节点事件（现算重建，不落盘） ---------------- */
  P.restateKey = 'chain';

  P.stageOf = function (p) {
    var id = p.stages[p.stageIdx];
    var all = CFG().stages;
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return all[0];
  };

  /* ---------------- 进度（3.5.17 / m08530⑩） ----------------
   * 链节点不是「每月同一个进度」：推完一个阶段才前进一步，阶段内部按月往上爬。
   * pct 是全程完成度，stagePct 是本阶段爬了多少，两者都要能显示出来。 */
  P.progress = function (s, p) {
    var total = p.n || 1;
    var len = p.monthsPerStage || 1;
    if (p.done) {
      return { stageIdx: total - 1, stageNo: total, stageTotal: total, stageName: '已建成',
               inStage: len, stageLen: len, stagePct: 100, pct: 100, label: '已建成' };
    }
    var inStage = monthsBetween(p.lastY, p.lastM, s.date.y, s.date.m);
    if (!isFinite(inStage) || inStage < 0) inStage = 0;
    if (inStage > len) inStage = len;
    var idx = Math.min(p.stageIdx, total - 1);
    var st = P.stageOf(p);
    var stagePct = Math.round(inStage / len * 100);
    var pct = Math.round((idx + inStage / len) / total * 100);
    return {
      stageIdx: idx, stageNo: idx + 1, stageTotal: total, stageName: st.name,
      inStage: inStage, stageLen: len, stagePct: stagePct, pct: pct,
      label: '第' + (idx + 1) + '/' + total + '阶段 · ' + st.name +
             '（本阶段第' + Math.min(inStage + 1, len) + '/' + len + '月，全程 ' + pct + '%）'
    };
  };

  /* 阶段文案：按阶段给不同的问题，避免四阶段读起来一样 */
  /* 项目链四阶段模板按领域分族（用户 2026-11-16：不同事件生成不同后续，
   * 反对「同样的事件同样的选择在不同节点出现」）。族按项目 cluster 归类：
   * eng 工程基建 / ind 产业经济 / liv 民生服务 / gen 默认（其余簇）。
   * 槽位统一 {name}/{amount}/{place}；四档 opts 决策语义同构（守规矩/折中/拖/冒进）。 */
  function familyOf(cluster) {
    var c = cluster || '';
    if (['urban', 'transport', 'agri_water', 'housing', 'natres', 'mem'].indexOf(c) >= 0) return 'eng';
    if (['commerce_soe', 'tech', 'miit', 'cyber', 'dev'].indexOf(c) >= 0) return 'ind';
    if (['livelihood', 'health', 'edu', 'culture', 'hrss', 'mca'].indexOf(c) >= 0) return 'liv';
    return 'gen';
  }
  P.familyOf = familyOf;

  var TPL_BY_FAMILY = {
    /* ---- 产业经济（厂房/园区/技改/数字项目：产值、税收、达产语感）---- */
    ind: {
      init: {
        title: '{name}：收益测算和资金盘子对不上',
        body: '{name}的立项材料报上来了。可研里的收益测算按最好的情形写，财政出的资金意见按最紧的口径算，两个数字差着{amount}。今天上会，签了就算立住了。',
        opts: [
          { tier: 'great', text: '退回重做测算，收益按中间情形、资金按实际到位重排' },
          { tier: 'good', text: '立项通过，附条件：资金缺口由{place}自筹，不进本级盘子' },
          { tier: 'pass', text: '先立项，测算后续再调' },
          { tier: 'poor', text: '按上报的数立，先把项目拿下来' }
        ]
      },
      build: {
        title: '{name}建设期：投资进度和收益预期开始对不上',
        body: '开工三个月，征地和管线迁改比预想多花{amount}，施工方要求调概。调，等于自己承认测算有问题；不调，工期就得往后拖。',
        opts: [
          { tier: 'great', text: '先核量、再调概，超支部分由施工方按合同分担' },
          { tier: 'good', text: '调概但不追加财政投入，从其他科目调剂' },
          { tier: 'pass', text: '先让施工方垫资，年底再统一算' },
          { tier: 'poor', text: '直接调概追加，进度不能停' }
        ]
      },
      done: {
        title: '{name}建成：投产前的最后一关',
        body: '主体完工，验收和投产手续还差两道。按规矩要等环保和消防全部过了才能投产，但{place}等着这个项目今年的产值数字。',
        opts: [
          { tier: 'great', text: '手续全过再投产，产值数字按实际进度报' },
          { tier: 'good', text: '分批投产：已验收的车间先开，其余等手续' },
          { tier: 'pass', text: '边投产边补手续，让企业写承诺书' },
          { tier: 'poor', text: '先投产，手续慢慢补' }
        ]
      },
      yield: {
        title: '{name}达产：数字要报，账要认',
        body: '项目达产第一年，产值和税收都到了承诺的七成。上级要的是「达产见效」，企业要的是当初答应的配套兑现。两头都得给个说法。',
        opts: [
          { tier: 'great', text: '据实报七成，配套按协议分期兑现，把缺口写进明年计划' },
          { tier: 'good', text: '据实报，配套先兑一半，剩下看第二年' },
          { tier: 'pass', text: '按达产口径报，配套往后拖' },
          { tier: 'poor', text: '按承诺数报，先把考核过了' }
        ]
      }
    },
    /* ---- 工程基建（道路/管网/水利/安置房：概算、标段、通车通水语感）---- */
    eng: {
      init: {
        title: '{name}：概算和财力对不上',
        body: '{name}的可研报告报上来了。概算按地形有利情形压着写，资金平衡意见按实际财力算，两个数字差着{amount}。今天上会，签了就算立住了。',
        opts: [
          { tier: 'great', text: '退回重做概算，工程量按实地勘测、资金按实际到位重排' },
          { tier: 'good', text: '立项通过，附条件：缺口由{place}自筹，不进本级盘子' },
          { tier: 'pass', text: '先立项，概算后续再调' },
          { tier: 'poor', text: '按上报的数立，先把项目拿下来' }
        ]
      },
      build: {
        title: '{name}开工：工期和预算开始对不上',
        body: '开工三个月，征地拆迁和管线迁改比预想多花{amount}，施工方要求调概。调，等于自己承认概算有问题；不调，工期就得往后拖。',
        opts: [
          { tier: 'great', text: '先核量、再调概，超支部分由施工方按合同分担' },
          { tier: 'good', text: '调概但不追加财政投入，从其他科目调剂' },
          { tier: 'pass', text: '先让施工方垫资，年底再统一算' },
          { tier: 'poor', text: '直接调概追加，进度不能停' }
        ]
      },
      done: {
        title: '{name}建成：投用前的最后一关',
        body: '主体完工，验收和移交手续还差两道。按规矩要等质量检测和消防全部过了才能投用，但{place}等着这个项目年内见效。',
        opts: [
          { tier: 'great', text: '手续全过再投用，完工时间按实际进度报' },
          { tier: 'good', text: '分段投用：已验收的标段先通，其余等手续' },
          { tier: 'pass', text: '边投用边补手续，让施工方写承诺书' },
          { tier: 'poor', text: '先投用，手续慢慢补' }
        ]
      },
      yield: {
        title: '{name}运行首年：实效要对账',
        body: '项目投用第一年，受益面和使用率都到了预期的七成。上级要的是「建成见效」，{place}要的是后续管护经费有着落。两头都得给个说法。',
        opts: [
          { tier: 'great', text: '据实报七成，管护经费列入年度预算，缺口写进明年计划' },
          { tier: 'good', text: '据实报，管护先保应急部位，其余统筹安排' },
          { tier: 'pass', text: '按建成口径报，管护往后拖' },
          { tier: 'poor', text: '按承诺数报，先把考核过了' }
        ]
      }
    },
    /* ---- 民生服务（医院/学校/文化站/养老：服务量、开放、满意度语感）---- */
    liv: {
      init: {
        title: '{name}：服务量测算和经费对不上',
        body: '{name}的方案报上来了。服务量测算按满负荷情形写，资金意见按最紧的口径算，两个数字差着{amount}。今天上会，签了就算立住了。',
        opts: [
          { tier: 'great', text: '退回重做测算，服务量按实际覆盖人口、资金按实际到位重排' },
          { tier: 'good', text: '立项通过，附条件：缺口由{place}自筹，不进本级盘子' },
          { tier: 'pass', text: '先立项，测算后续再调' },
          { tier: 'poor', text: '按上报的数立，先把项目拿下来' }
        ]
      },
      build: {
        title: '{name}改造期：采购进度和开放时间表开始对不上',
        body: '开工三个月，装修改造和设备采购比预想多花{amount}，承建方要求调概。调，等于自己承认测算有问题；不调，工期就得往后拖。',
        opts: [
          { tier: 'great', text: '先核量、再调概，超支部分由承建方按合同分担' },
          { tier: 'good', text: '调概但不追加财政投入，从其他科目调剂' },
          { tier: 'pass', text: '先让承建方垫资，年底再统一算' },
          { tier: 'poor', text: '直接调概追加，进度不能停' }
        ]
      },
      done: {
        title: '{name}建成：开放前的最后一关',
        body: '主体完工，验收和开放手续还差两道。按规矩要等消防和卫生检测全部过了才能启用，但{place}等着这个项目年内开门。',
        opts: [
          { tier: 'great', text: '手续全过再启用，开放时间按实际进度报' },
          { tier: 'good', text: '分批启用：已验收的区域先开，其余等手续' },
          { tier: 'pass', text: '边启用边补手续，让承建方写承诺书' },
          { tier: 'poor', text: '先启用，手续慢慢补' }
        ]
      },
      yield: {
        title: '{name}运行首年：实效要对账',
        body: '项目启用第一年，服务量和群众满意度都到了预期的七成。上级要的是「建成见效」，{place}要的是运转经费有着落。两头都得给个说法。',
        opts: [
          { tier: 'great', text: '据实报七成，运转经费列入年度预算，缺口写进明年计划' },
          { tier: 'good', text: '据实报，经费先保日常运转，其余统筹安排' },
          { tier: 'pass', text: '按建成口径报，经费往后拖' },
          { tier: 'poor', text: '按承诺数报，先把考核过了' }
        ]
      }
    },
    /* ---- 默认（司法/金融/机关等其他簇：中性语感，不提产值达产）---- */
    gen: {
      init: {
        title: '{name}：立项会上的两个数字',
        body: '{name}的立项材料报上来了。测算按最好的情形写，资金意见按最紧的口径算，两个数字差着{amount}。今天上会，签了就算立住了。',
        opts: [
          { tier: 'great', text: '退回重做测算，规模按实际需求、资金按实际到位重排' },
          { tier: 'good', text: '立项通过，附条件：缺口由{place}自筹，不进本级盘子' },
          { tier: 'pass', text: '先立项，测算后续再调' },
          { tier: 'poor', text: '按上报的数立，先把项目拿下来' }
        ]
      },
      build: {
        title: '{name}推进：工期和预算开始对不上',
        body: '推进三个月，前期费用和实施成本比预想多花{amount}，承建方要求调概。调，等于自己承认测算有问题；不调，进度就得往后拖。',
        opts: [
          { tier: 'great', text: '先核量、再调概，超支部分按合同厘清责任' },
          { tier: 'good', text: '调概但不追加财政投入，从其他科目调剂' },
          { tier: 'pass', text: '先让承建方垫资，年底再统一算' },
          { tier: 'poor', text: '直接调概追加，进度不能停' }
        ]
      },
      done: {
        title: '{name}建成：启用前的最后一关',
        body: '主体完工，验收和启用手续还差两道。按规矩要等各项检测全部过了才能启用，但{place}等着这个项目年内见效。',
        opts: [
          { tier: 'great', text: '手续全过再启用，完成时间按实际进度报' },
          { tier: 'good', text: '分批启用：已验收部分先投用，其余等手续' },
          { tier: 'pass', text: '边启用边补手续，让承建方写承诺书' },
          { tier: 'poor', text: '先启用，手续慢慢补' }
        ]
      },
      yield: {
        title: '{name}运行首年：实效要对账',
        body: '项目启用第一年，使用率和实际效果都到了预期的七成。上级要的是「建成见效」，{place}要的是后续经费有着落。两头都得给个说法。',
        opts: [
          { tier: 'great', text: '据实报七成，后续经费列入年度预算，缺口写进明年计划' },
          { tier: 'good', text: '据实报，经费先保重点环节，其余统筹安排' },
          { tier: 'pass', text: '按建成口径报，经费往后拖' },
          { tier: 'poor', text: '按承诺数报，先把考核过了' }
        ]
      }
    }
  };

  /* 单阶段政绩 = 档位基数（差−2/合格+2/良好+6/优秀+11）
   * ⚠ 刻意不再乘 S 与 panelCoef：P0509 末句给了锚点「中等地区全程优良，
   *   特大合计约 +40~+55、大约 +20~+30」，而 11×4=44、6×3=18 正是这个区间；
   *   再乘 S(=2)×panelCoef(2~4) 会变成 350+，锚点直接被打破。
   *   S 的差别已经由「阶段数」体现（大 3 阶段 / 特大 4 阶段）。见 OPEN-ITEMS。 */
  /* 阶段政绩 = 档位基数 × 链级倍率（P0618 表头列反推）。
   * 高层级的项目链量级更大，一条链能给到 100~240 分；低层级只有零星几分。 */
  function polBand(lv) {
    if (lv <= 1) return 0;
    if (lv <= 3) return 1;
    if (lv <= 5) return 2;
    if (lv <= 7) return 3;
    if (lv <= 9) return 4;
    return 5;
  }
  P.polOf = function (s, p, tier) {
    var C = CFG();
    var base = C.stagePol[tier];
    if (typeof base !== 'number') base = C.stagePol.pass;
    var f = (C.polFactor || [])[polBand(s.lv)];
    if (typeof f !== 'number') f = 1;
    /* A4 难度补偿（P0672 / m16562④）：T3 欠发达地区政绩 ×1.30（mods.difficultyComp） */
    var DC = ST.cfg.score && ST.cfg.score.mods && ST.cfg.score.mods.difficultyComp;
    var tierKey = s.pay && s.pay.region;
    var dc = (DC && tierKey && typeof DC[tierKey] === 'number') ? DC[tierKey] : 1;
    return Math.round(base * f * dc * 10) / 10;
  };

  /* 生成链节点实例（形状与 instantiate.build 一致，视图不用区分） */
  P.makeInstance = function (s, p) {
    var st = P.stageOf(p);
    var fam = TPL_BY_FAMILY[familyOf(p.cluster)] || TPL_BY_FAMILY.gen;
    var t = fam[st.id] || fam.init;
    var rng = ST.svc.rng.at(s.seed, 'chain:' + p.id + ':' + p.stageIdx);
    /* I.money 返回 {wan, text} 对象——取 .wan 数值，别把对象传给 fmtWan（渲染成「NaN元」） */
    var mo = ST.svc.inst ? ST.svc.inst.money(s, rng, p.size, 'invest') : null;
    var amount = mo ? mo.wan : 0;
    var vals = { name: p.name, place: p.place || '本地', amount: amount };
    function render(str) {
      return String(str).replace(/\{(\w+)\}/g, function (_, k) {
        if (k === 'amount') return ST.svc.inst ? ST.svc.inst.fmtWan(amount) : String(amount);
        return vals[k] === undefined ? '' : vals[k];
      });
    }
    var opts = t.opts.map(function (o) {
      return { tier: o.tier, text: render(o.text), mods: {}, d: { pol: P.polOf(s, p, o.tier), risk: o.tier === 'poor' ? 3 : 0 } };
    });
    var pr = P.progress(s, p);
    /* 阶段推进衔接（2026-11-17 用户反馈）：链上节点要能看出「推进到哪了」——
     * 第 2 阶段起正文先交代上一阶段已收官，再进入本阶段正文，同一件事的
     * 推进感由文字带出来，而不是只靠进度徽章。 */
    var prevName = '';
    if (p.stageIdx > 0) {
      var pid = p.stages[p.stageIdx - 1];
      (CFG().stages || []).forEach(function (x) { if (x.id === pid) prevName = x.name; });
    }
    var bodyOut = (prevName ? '上一阶段「' + prevName + '」已收官，' : '') + render(t.body);
    return {
      uid: 'ch:' + p.id + ':' + p.stageIdx,
      tplId: 'chain.' + p.id + '.' + st.id,
      chain: true,
      key: true,
      line: p.line,
      role: 'M',
      phase: 3,
      size: p.size,
      cluster: p.cluster,
      source: 'key',
      decay: false,
      flags: {},
      urgency: 3,
      stageName: st.name,
      stageNo: pr.stageNo,
      stageTotal: pr.stageTotal,
      stagePct: pr.stagePct,
      projPct: pr.pct,
      progText: pr.label,
      title: render(t.title),
      body: bodyOut,
      values: vals,
      opts: opts
    };
  };

  /* 找实例对应的项目 */
  P.byUid = function (s, uid) {
    var m = /^ch:(.+):(\d+)$/.exec(uid || '');
    if (!m) return null;
    var id = m[1], si = parseInt(m[2], 10);
    var list = (s.projects || []).filter(function (p) { return p.id === id && p.stageIdx === si; });
    return list[0] || null;
  };

  /* ---------------- 结算一个阶段 ---------------- */
  P.settle = function (s, uid, tier) {
    var p = P.byUid(s, uid);
    if (!p) return null;
    var pol = P.polOf(s, p, tier);
    p.settled.push({ stage: p.stages[p.stageIdx], tier: tier, pol: pol, y: s.date.y, m: s.date.m });

    /* 自己在任推进：k++ */
    p.k += 1;

    ST.model.addPol(s, pol, '项目链·' + P.stageOf(p).name, { decayExempt: false });

    p.lastY = s.date.y; p.lastM = s.date.m;
    p.stageIdx += 1;

    /* 落成：启动者贡献分 */
    if (p.stageIdx >= p.n) {
      p.done = true;
      var ratio = CFG().starter.base + CFG().starter.perStage * (p.k / p.n);
      var bonus = Math.round(pol * ratio * 10) / 10;
      p.starterBonus = bonus;
      ST.model.addPol(s, bonus, '启动者贡献分·' + p.name, { decayExempt: true });
      p.settled.push({ stage: 'starter', tier: tier, pol: bonus, y: s.date.y, m: s.date.m, note: '启动者贡献分 ×' + ratio.toFixed(2) });
    }
    return { project: p, pol: pol };
  };

  /* ---------------- 调离：保留已结算，转交未完成 ---------------- */
  P.onTransfer = function (s, reason) {
    (s.projects || []).forEach(function (p) {
      if (p.done) return;
      p.former = p.former || [];
      p.former.push({ k: p.k, n: p.n, y: s.date.y, reason: reason || '调离' });
      p.k = 0;                       /* 接手者从零累进贡献 */
    });
  };

  /* ---------------- 诊断（跑批/自检用） ---------------- */
  P.stats = function (s) {
    var list = s.projects || [];
    return {
      total: list.length,
      active: list.filter(function (p) { return !p.done; }).length,
      done: list.filter(function (p) { return p.done; }).length,
      pol: list.reduce(function (a, p) {
        return a + p.settled.reduce(function (b, x) { return b + x.pol; }, 0);
      }, 0)
    };
  };

  /* ---------------- 项目财政联动（3.5.17 / m08530⑩） ----------------
   * 前期只有投入，建成之后才有收入：
   *   建设期（init/build）—— 每月财政出钱、债务抬升；
   *   投产期（done/yield）—— 每月财政回流、GDP 受益，债务不再往上加。
   * 量纲同 settle.panelUnit：gdp/budget/debt 是「千分比(‰) × 当前值」，
   * 所以这里按 当前值 × 系数 / 1000 算绝对增量。系数按规模给。 */
  var FIN = {
    '1.5': { build: { budget: -3.0, debt: 4.0 }, earn: { budget: 2.0, gdp: 0.16 } },
    '2.0': { build: { budget: -5.5, debt: 7.0 }, earn: { budget: 3.4, gdp: 0.26 } }
  };

  function clampP(key, v) {
    var ps = (ST.cfg.panel && ST.cfg.panel.panels) || [];
    for (var i = 0; i < ps.length; i++) {
      if (ps[i].key !== key) continue;
      var lo = typeof ps[i].min === 'number' ? ps[i].min : 0;
      var hi = typeof ps[i].max === 'number' ? ps[i].max : 1e9;
      return Math.max(lo, Math.min(hi, v));
    }
    return v;
  }

  /* 每月调一次（engine.nextMonth）：返回本月由项目引起的现金流 */
  P.monthFinance = function (s) {
    var out = [];
    if (!s || !s.panels) return out;
    var list = (s.projects || []).filter(function (p) { return !p.done; });
    if (!list.length) return out;
    list.forEach(function (p) {
      var st = P.stageOf(p);
      var building = (st.id === 'init' || st.id === 'build');
      var f = FIN[P.sizeKey(p.size)] || FIN['1.5'];
      var tbl = building ? f.build : f.earn;
      Object.keys(tbl).forEach(function (k) {
        var cur = s.panels[k];
        if (typeof cur !== 'number' || !cur) return;
        var nv = clampP(k, cur + cur * tbl[k] / 1000);
        var dv = nv - cur;
        if (!dv) return;
        s.panels[k] = nv;
        s._flash = s._flash || { attr: {}, panel: {} };
        s._flash.panel = s._flash.panel || {};
        s._flash.panel[k] = dv > 0 ? 1 : -1;
        out.push({ key: k, delta: dv, proj: p.name, phase: building ? 'build' : 'earn' });
      });
    });
    return out;
  };

  /* 单个项目当前的财务口径（给「项目」面板做说明用） */
  P.finOf = function (p) {
    var st = P.stageOf(p);
    var building = (st.id === 'init' || st.id === 'build');
    var f = FIN[P.sizeKey(p.size)] || FIN['1.5'];
    var tbl = building ? f.build : f.earn;
    return {
      phase: building ? 'build' : 'earn',
      label: building ? '建设期·每月财政支出、债务抬升' : '投产期·每月财政回流、GDP 受益',
      budget: tbl.budget || 0, gdp: tbl.gdp || 0, debt: tbl.debt || 0
    };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
