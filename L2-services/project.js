/* ============================================================================
 * L2-services / project.js —— 3.5.17 项目链队列（M2-4）
 * ----------------------------------------------------------------------------
 * 规格（P0509–P0511，见 L0-config/chain.js 的 _src）：
 *   · 大项目（S≥1.5）不按一件事件给一笔政绩，而是一条跨年推进的链，
 *     链上每个阶段是一件独立事件、各自结算一次政绩。
 *   · 阶段严格按序解锁，下一阶段最早可推送月 = 上一阶段结算月 + 最小间隔。
 *   · 链上节点必做，占当月四件名额之一，不进八件自选、不可跳过。
 *   · 调离结算：已结算笔次全保留；未走到的拿不到；
 *     落成时给启动者补「启动者贡献分 = 落成结算额 × (0.20 + 0.20×k/n)」。
 *
 * 未办节点按项目阶段与本阶段处理次数重建；已办节点保留当月快照，
 * 使阶段推进或待核重试后，原卡仍能显示当时的选择。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = ST.svc.project = {};
  var CFG = function () { return ST.cfg.chain; };

  /* 管辖范围只取本级及上级专名；同县换部门保留地方基本面，跨县同名单位不串账。 */
  P.jurisdictionOf = function (post) {
    post = post || {};
    var band = post.band || 'county';
    var fields = band === 'central' ? []
      : band === 'province' ? ['prov'] : band === 'city' ? ['prov', 'city']
      : band === 'town' ? ['prov', 'city', 'county', 'town'] : ['prov', 'city', 'county'];
    var names = fields.map(function (k) { return post[k] || ''; });
    return JSON.stringify([band].concat(names.some(Boolean) ? names : [post.place || '']));
  };
  P.scopeOf = function (post) {
    post = post || {};
    return JSON.stringify([P.jurisdictionOf(post), post.sys || 'gov', post.deptName || '']);
  };
  P.placeOf = function (post) {
    post = post || {};
    if (post.place) return post.place;
    if (post.band === 'central') return '中央';
    var n = post.band === 'province' ? 1 : post.band === 'city' ? 2 : post.band === 'town' ? 4 : 3;
    return ['prov', 'city', 'county', 'town'].slice(0, n).map(function (k) {
      return post[k] || '';
    }).filter(Boolean).join(' · ');
  };
  P.ensureOwners = function (s, oldPost) {
    var post = oldPost || s.post || {};
    (s.projects || []).forEach(function (p) {
      if (p.ownerScope) {
        if (!p.ownerPlace && p.ownerScope === P.scopeOf(post)) p.ownerPlace = P.placeOf(post);
        return;
      }
      /* 老档只能补录仍由本人承办的项目；已移交且辖区不明的保留原档，不猜归属。 */
      p.ownerScope = p.deptName === (post.deptName || '') && !(p.former && p.former.length)
        ? P.scopeOf(post) : 'legacy:' + JSON.stringify([p.deptName || '', p.place || '', p.id]);
      p.ownerPlace = p.ownerPlace || (p.ownerScope.indexOf('legacy:') === 0 ? p.place : P.placeOf(post)) || '';
    });
  };
  P.belongs = function (s, p) {
    P.ensureOwners(s);
    return p.ownerScope === P.scopeOf(s.post);
  };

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

  /* 县市保持两项在建，省与中央可三项；阶段仍每月最多推一件。 */
  P.MAX_ACTIVE = 2;      /* 同时在建最多两条（一条大项目 2 年走完，两条并行不至于断档） */
  P.START_CHANCE = 0.45; /* 摸到立项类事件时起的概率。0.08 时一局只起 2~3 条链，
                          * 政绩中位数被压在个位数，f₂ 恒为 0，政绩维度等于不存在。 */
  P.opportunity = function (s) {
    var band = s && s.post && s.post.band || 'county';
    return (CFG().opportunities || {})[band] ||
      {entryWeight:1,maxActive:P.MAX_ACTIVE,startChance:P.START_CHANCE};
  };
  P.canStart = function (s) {
    /* 只数当前部门的在建项目（用户 2026-12-08：副处及以上轮岗频繁，旧部门
     * 未完成项目按「跟部门不跟人」口径与玩家无关，却一直占着 MAX_ACTIVE——
     * 轮岗两轮后 canStart 永久 false，项目事件从此绝迹。旧部门项目照旧
     * 留在原部门（P.due/monthFinance 均已按 curDept 过滤），不再计入上限。 */
    P.ensureOwners(s);
    var active = (s.projects || []).filter(function (p) {
      return !p.done && !p.terminated && !p.scheduled && P.belongs(s, p);
    }).length;
    var opportunity = P.opportunity(s);
    if (active >= opportunity.maxActive) return false;
    return ST.svc.rng.stream(s, 'chainStart').chance(opportunity.startChance);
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
      deptName: opt.deptName || (s.post && s.post.deptName) || '',   /* 归属部门：项目跟部门不跟人（2026-11-20 用户口径），部门面板按此统计 */
      place: opt.place || (s.post && s.post.place) || '',
      ownerScope: P.scopeOf(s.post),
      ownerPlace: P.placeOf(s.post),
      typeKey: opt.typeKey || '',
      band: (s.post && s.post.band) || 'county',
      planState: opt.next === 'staged' || opt.tier === 'good' ? 'partial' : 'verified',
      approvedRange: opt.range || '',
      residualStages: opt.tier === 'good' ? ['init'] : [],
      stages: stages.map(function (x) { return x.id; }),
      stageIdx: 0,
      monthsPerStage: c.monthsPerStage,
      startY: s.date.y, startM: s.date.m,
      lastY: s.date.y, lastM: s.date.m,     /* 上一阶段结算月 */
      k: 0, n: stages.length,               /* 任内推进完成阶段数 / 总阶段数 */
      starter: { name: s.name || '你', y: s.date.y },  /* 启动者贡献分归属 */
      settled: [],                          /* [{stage,tier,pol,y,m,next}] */
      done: false
    };
    if (opt.approved) {
      p.scheduled = (s.projects || []).filter(function (other) {
        return !other.done && !other.terminated && !other.scheduled && P.belongs(s, other);
      }).length >= P.opportunity(s).maxActive;
      p.stageIdx = 1;
      p.k = 1;
      p.approved = true;
      p.origin = opt.origin || null;
      p.settled.push({ stage: 'init', tier: opt.tier || 'good', pol: 0,
        y: s.date.y, m: s.date.m, next: opt.next || 'cond', advanced: true,
        decide: opt.tier === 'good' ? 'tradeoff' : 'accomplish',
        note: '立项已随原事项批准，阶段政绩随办理结算' });
    }
    /* 竞争链标记（2026-11-17 用户例）：产业类项目按概率出现「两家单位抢牵头」，
     * 后续阶段改走 COMP_TPL（比选/扯皮/履约）。旧档无此字段自动回落常规模板。 */
    if (['commerce_soe', 'miit', 'dev', 'tech'].indexOf(p.cluster) >= 0) {
      p.compete = ST.svc.rng.stream(s, 'chainCompete').chance(0.4);
    }
    s.projects.push(p);
    return p;
  };

  /* ---------------- 月推进：谁到期了 ---------------- */
  function monthsBetween(y1, m1, y2, m2) {
    return (y2 * 12 + m2) - (y1 * 12 + m1);
  }

  /* ---------------- 节奏弹性（第五步第一层：选择改变项目节奏）----------------
   * 节点间隔不再只看配置常数，上一阶段的选择与结果真实改变下一步的快慢：
   *   · 办得扎实（上一推进阶段 great）→ 下一节点提前一个月；
   *   · 办砸（poor）→ 延后一个月；pass/good 维持基准间隔；
   *   · 打回重考：首次仍按最小间隔次月接续（不破「待核次月接续」既有口径），
   *     反复打回进入停滞，间隔逐次拉长（上限 +3 月）——世界对「拖着不办」有反应。
   * 提前不破硬约束一（最小间隔下限）；st=0（未立项）不参与调度，返回 0 同旧口径。 */
  P.stageGap = function (p) {
    var C = CFG();
    if (p.blocked) {
      return C.minGapMonths + Math.min(3, Math.max(0, (p.attempt || 1) - 1));
    }
    if (p.stageIdx > 0) {
      var gap = Math.max(C.minGapMonths, p.monthsPerStage - 1);
      var last = null;
      (p.settled || []).forEach(function (x) { if (x.advanced) last = x; });
      if (last) {
        if (last.tier === 'great') gap -= 1;
        else if (last.tier === 'poor') gap += 1;
      }
      return Math.max(C.minGapMonths, gap);
    }
    return 0;
  };

  /* 最早到期待推的下一阶段（一月最多推一个链节点）
   * 项目跟部门不跟人（2026-11-23 用户口径）：只推当前部门的未完成项目——
   * 换岗后原部门项目不再出现在新部门事件池（项目留在原部门，推进与否与玩家无关；
   * 已结算的政绩保留，不再结算给玩家）。 */
  P.due = function (s) {
    P.ensureOwners(s);
    var list = (s.projects || []).filter(function (p) { return !p.done && !p.terminated && P.belongs(s, p); });
    var room = P.opportunity(s).maxActive - list.filter(function (p) { return !p.scheduled; }).length;
    list.forEach(function (p) {
      if (p.scheduled && room > 0) {
        p.scheduled = false; p.lastY = s.date.y; p.lastM = s.date.m; room--;
      }
    });
    var best = null, bestAt = null;
    list.forEach(function (p) {
      if (p.scheduled) return;
      var st = p.stageIdx;
      if (st >= p.n) return;
      /* 节奏弹性（第五步第一层）：间隔由 stageGap 按上一阶段结果调节，
       * 仍守硬约束一（最小间隔下限，避免 6 月规则把两阶段拉到一年）。 */
      var gap = P.stageGap(p);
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
  P.uidOf = function (p) {
    return 'ch:' + p.id + ':' + p.stageIdx + (p.attempt ? ':' + p.attempt : '');
  };

  P.stageOf = function (p) {
    var id = p.stages[Math.min(p.stageIdx, p.stages.length - 1)];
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
    /* 路径分叉·烂尾（第五步第三层）：终止清算的项目进度定格在烂尾处。 */
    if (p.terminated) {
      return { stageIdx: Math.min(p.stageIdx, total - 1), stageNo: Math.min(p.stageIdx + 1, total),
               stageTotal: total, stageName: '已烂尾', inStage: 0, stageLen: len,
               stagePct: 0, pct: Math.round(p.stageIdx / total * 100), label: '已烂尾·终止清算' };
    }
    var inStage = monthsBetween(p.lastY, p.lastM, s.date.y, s.date.m);
    if (!isFinite(inStage) || inStage < 0) inStage = 0;
    if (inStage > len) inStage = len;
    var idx = Math.min(p.stageIdx, total - 1);
    var st = P.stageOf(p);
    var stagePct = Math.min(95, Math.round(inStage / len * 100));
    var pct = Math.min(99, Math.round((idx + stagePct / 100) / total * 100));
    return {
      stageIdx: idx, stageNo: idx + 1, stageTotal: total, stageName: st.name,
      inStage: inStage, stageLen: len, stagePct: stagePct, pct: pct,
      label: (p.blocked ? (p.blocked === 'partial' ? '部分投用，待整体验收 · ' : '待补齐条件 · ') : '') +
             '第' + (idx + 1) + '/' + total + '阶段 · ' + st.name +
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

  /* 路径分叉·改道（第五步第三层）：建设期强推（poor + divert:'pivot'），
   * 项目变更方案——转入另一条业务线的项目群：家族轮换（ind→liv→eng→gen→ind），
   * cluster 换成新家族的代表类；专项场景（typeKey）随旧类型作废，
   * 改道后按新家族通用模板出题。已落成（done）的项目不改。 */
  var PIVOT_FAMILY = { ind: 'liv', liv: 'eng', eng: 'gen', gen: 'ind' };
  var FAM_CLUSTER = { ind: 'commerce_soe', eng: 'urban', liv: 'livelihood', gen: 'office_affairs' };

  var TPL_BY_FAMILY = {
    /* ---- 产业经济（厂房/园区/技改/数字项目：产值、税收、达产语感）---- */
    ind: {
      init: {
        title: '{name}：收益测算和资金盘子对不上',
        body: '{name}的立项材料报上来了。可研里的收益测算按最好的情形写，财政出的资金意见按最紧的口径算，两个数字差着{amount}。今天上会，签了就算立住了。',
        opts: [
          { tier: 'great', next: 'recheck', text: '退回重做测算，收益按中间情形、资金按实际到位重排' },
          { tier: 'good', next: 'cond', text: '立项通过，附条件：资金缺口由{place}自筹，不进本级盘子' },
          { tier: 'pass', next: 'direct', text: '先立项，测算后续再调' },
          { tier: 'poor', next: 'risky', text: '按上报的数立，先把项目拿下来' }
        ]
      },
      build: {
        title: '{name}建设期：投资进度和收益预期开始对不上',
        body: '开工三个月，征地和管线迁改比预想多花{amount}，施工方要求调概。调，等于自己承认测算有问题；不调，工期就得往后拖。',
        opts: [
          { tier: 'great', next: 'solid', text: '先核量、再调概，超支部分由施工方按合同分担' },
          { tier: 'good', next: 'tight', text: '调概但不追加财政投入，从其他科目调剂' },
          { tier: 'pass', next: 'strain', text: '先让施工方垫资，年底再统一算' },
          { tier: 'poor', next: 'strain', divert: 'pivot', text: '直接调概追加，进度不能停' }
        ]
      },
      done: {
        title: '{name}建成：投产前的最后一关',
        body: '主体完工，验收和投产手续还差两道。按规矩要等环保和消防全部过了才能投产，但{place}等着这个项目今年的产值数字。',
        opts: [
          { tier: 'great', next: 'clean', text: '手续全过再投产，产值数字按实际进度报' },
          { tier: 'good', next: 'clean', text: '分批投产：已验收的车间先开，其余等手续' },
          { tier: 'pass', next: 'messy', text: '边投产边补手续，让企业写承诺书' },
          { tier: 'poor', next: 'messy', text: '先投产，手续慢慢补' }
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
          { tier: 'great', next: 'recheck', text: '退回重做概算，工程量按实地勘测、资金按实际到位重排' },
          { tier: 'good', next: 'cond', text: '立项通过，附条件：缺口由{place}自筹，不进本级盘子' },
          { tier: 'pass', next: 'direct', text: '先立项，概算后续再调' },
          { tier: 'poor', next: 'risky', text: '按上报的数立，先把项目拿下来' }
        ]
      },
      build: {
        title: '{name}开工：工期和预算开始对不上',
        body: '开工三个月，征地拆迁和管线迁改比预想多花{amount}，施工方要求调概。调，等于自己承认概算有问题；不调，工期就得往后拖。',
        opts: [
          { tier: 'great', next: 'solid', text: '先核量、再调概，超支部分由施工方按合同分担' },
          { tier: 'good', next: 'tight', text: '调概但不追加财政投入，从其他科目调剂' },
          { tier: 'pass', next: 'strain', text: '先让施工方垫资，年底再统一算' },
          { tier: 'poor', next: 'strain', divert: 'pivot', text: '直接调概追加，进度不能停' }
        ]
      },
      done: {
        title: '{name}建成：投用前的最后一关',
        body: '主体完工，验收和移交手续还差两道。按规矩要等质量检测和消防全部过了才能投用，但{place}等着这个项目年内见效。',
        opts: [
          { tier: 'great', next: 'clean', text: '手续全过再投用，完工时间按实际进度报' },
          { tier: 'good', next: 'clean', text: '分段投用：已验收的标段先通，其余等手续' },
          { tier: 'pass', next: 'messy', text: '边投用边补手续，让施工方写承诺书' },
          { tier: 'poor', next: 'messy', text: '先投用，手续慢慢补' }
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
          { tier: 'great', next: 'recheck', text: '退回重做测算，服务量按实际覆盖人口、资金按实际到位重排' },
          { tier: 'good', next: 'cond', text: '立项通过，附条件：缺口由{place}自筹，不进本级盘子' },
          { tier: 'pass', next: 'direct', text: '先立项，测算后续再调' },
          { tier: 'poor', next: 'risky', text: '按上报的数立，先把项目拿下来' }
        ]
      },
      build: {
        title: '{name}改造期：采购进度和开放时间表开始对不上',
        body: '开工三个月，装修改造和设备采购比预想多花{amount}，承建方要求调概。调，等于自己承认测算有问题；不调，工期就得往后拖。',
        opts: [
          { tier: 'great', next: 'solid', text: '先核量、再调概，超支部分由承建方按合同分担' },
          { tier: 'good', next: 'tight', text: '调概但不追加财政投入，从其他科目调剂' },
          { tier: 'pass', next: 'strain', text: '先让承建方垫资，年底再统一算' },
          { tier: 'poor', next: 'strain', divert: 'pivot', text: '直接调概追加，进度不能停' }
        ]
      },
      done: {
        title: '{name}建成：开放前的最后一关',
        body: '主体完工，验收和开放手续还差两道。按规矩要等消防和卫生检测全部过了才能启用，但{place}等着这个项目年内开门。',
        opts: [
          { tier: 'great', next: 'clean', text: '手续全过再启用，开放时间按实际进度报' },
          { tier: 'good', next: 'clean', text: '分批启用：已验收的区域先开，其余等手续' },
          { tier: 'pass', next: 'messy', text: '边启用边补手续，让承建方写承诺书' },
          { tier: 'poor', next: 'messy', text: '先启用，手续慢慢补' }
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
          { tier: 'great', next: 'recheck', text: '退回重做测算，规模按实际需求、资金按实际到位重排' },
          { tier: 'good', next: 'cond', text: '立项通过，附条件：缺口由{place}自筹，不进本级盘子' },
          { tier: 'pass', next: 'direct', text: '先立项，测算后续再调' },
          { tier: 'poor', next: 'risky', text: '按上报的数立，先把项目拿下来' }
        ]
      },
      build: {
        title: '{name}推进：工期和预算开始对不上',
        body: '推进三个月，前期费用和实施成本比预想多花{amount}，承建方要求调概。调，等于自己承认测算有问题；不调，进度就得往后拖。',
        opts: [
          { tier: 'great', next: 'solid', text: '先核量、再调概，超支部分按合同厘清责任' },
          { tier: 'good', next: 'tight', text: '调概但不追加财政投入，从其他科目调剂' },
          { tier: 'pass', next: 'strain', text: '先让承建方垫资，年底再统一算' },
          { tier: 'poor', next: 'strain', divert: 'pivot', text: '直接调概追加，进度不能停' }
        ]
      },
      done: {
        title: '{name}建成：启用前的最后一关',
        body: '主体完工，验收和启用手续还差两道。按规矩要等各项检测全部过了才能启用，但{place}等着这个项目年内见效。',
        opts: [
          { tier: 'great', next: 'clean', text: '手续全过再启用，完成时间按实际进度报' },
          { tier: 'good', next: 'clean', text: '分批启用：已验收部分先投用，其余等手续' },
          { tier: 'pass', next: 'messy', text: '边启用边补手续，让承建方写承诺书' },
          { tier: 'poor', next: 'messy', text: '先启用，手续慢慢补' }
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

  /* ---- 分支变体（2026-11-17 用户口径：上一事件的选择决定下一事件的内容）----
   * init 选「退回重核/附条件立项」（next=recheck/cond）→ 后续走稳妥线（*_good）：
   *   相关部门重新核算数据口径、把成本收益算实了才准许推进；
   * 选「先立项/按上报数立」（next=direct/risky）→ 走冒进线（*_bad）：
   *   推进快，但当初的测算口径问题逐阶段暴露。
   * build/done/yield 的变体由**上一阶段**选项的 next 键决定；变体只改标题与
   * 正文，opts 回落本族对应阶段的通用四档（决策语义不变）。 */
  var TPL_VARIANTS = {
    ind: {
      build_good: { title: '{name}：重新核算后的方案再上会', body: '按上会意见退回重核后，发改和财政把收益测算、成本口径重新对了一遍：收益按中间情形、资金按实际到位重排，缺口来源也明确了。这次材料经得起问，通过后即可立项开工。' },
      build_bad: { title: '{name}推进：进度很快，问题也在暴露', body: '{name}立下来了，推进速度比预想快。可当初测算口径的问题开始露头：实际成本比上报数高出{amount}，收益兑现节点也要往后挪——当初埋的雷，现在一个一个冒出来。' },
      done_good: { title: '{name}建成：验收一次通过', body: '主体完工。因为前期测算和资金口径都做实了，验收、结算一路顺畅，变更签证没几张，{place}等着投产。' },
      done_bad: { title: '{name}建成：验收卡在旧账上', body: '主体完工，但验收时发现当初的测算口径问题已经传导到工程上：变更签证一大摞，结算口径和立项批复对不上，{place}等着投产，旧账得先摆平。' },
      yield_good: { title: '{name}达产：数字经得起对账', body: '项目达产第一年，产值、税收都落在测算区间内。上级来对账，当初重核的口径派上了用场，数字一套就通。' },
      yield_bad: { title: '{name}达产：承诺和实际对不上', body: '项目达产第一年，实际产值只有承诺的六成，当初偏高的收益测算成了考核对账时绕不过去的旧账。' }
    },
    eng: {
      build_good: { title: '{name}：重新勘测后的概算再报审', body: '按上会意见退回重核后，设计单位重新实地勘测，工程量清单按实际重排，概算和财力对上了。这次材料经得起问，通过后即可开工。' },
      build_bad: { title: '{name}开工：进度快，超支也快', body: '{name}按上报的概算立了下来，开工进度很快。可当初压着写的概算兜不住了：征地和管线迁改比预想多花{amount}，变更单一张接一张。' },
      done_good: { title: '{name}建成：验收一次通过', body: '主体完工。概算做实了，变更少，质量检测和消防验收一次通过，{place}等着投用。' },
      done_bad: { title: '{name}建成：结算和概算对不上', body: '主体完工，可结算金额已经超出批复概算一截，验收资料里变更签证一大摞，{place}等着投用，旧账得先摆平。' },
      yield_good: { title: '{name}运行首年：实效经得起对账', body: '项目投用第一年，受益面和使用率都落在测算区间内。上级来对账，当初重新勘测的底数派上了用场。' },
      yield_bad: { title: '{name}运行首年：实效和承诺对不上', body: '项目投用第一年，使用率只有预期的六成，当初压着写的概算和偏高的效益测算成了审计对账时绕不过去的旧账。' }
    },
    liv: {
      build_good: { title: '{name}：重新测算后的方案再报审', body: '按上会意见退回重核后，服务量按实际覆盖人口重算，经费按实际到位重排，缺口来源明确了。这次材料经得起问，通过后即可开工改造。' },
      build_bad: { title: '{name}改造期：进度快，缺口也在扩大', body: '{name}按上报的方案立了下来，改造进度很快。可当初满负荷口径的服务量测算兜不住了：实际开支比预算多出{amount}，开放时间表开始往后挪。' },
      done_good: { title: '{name}建成：验收一次通过', body: '改造完工。消防和卫生检测一次通过，服务台账按实际覆盖人口建好，{place}等着开门。' },
      done_bad: { title: '{name}建成：开放卡在旧账上', body: '改造完工，可当初的服务量测算和实际验收数据对不上，检测还查出几处整改项，{place}等着开门，旧账得先摆平。' },
      yield_good: { title: '{name}运行首年：实效经得起对账', body: '项目启用第一年，服务量和群众满意度都落在测算区间内。上级来对账，当初重算的底数派上了用场。' },
      yield_bad: { title: '{name}运行首年：满意度和承诺对不上', body: '项目启用第一年，实际服务量只有测算的六成，群众投诉倒是先来了——当初偏高的服务量测算成了考核对账时绕不过去的旧账。' }
    },
    gen: {
      build_good: { title: '{name}：重新核算后的方案再上会', body: '按上会意见退回重核后，规模按实际需求、资金按实际到位重新核算，两个数字对上了。这次材料经得起问，通过后即可推进。' },
      build_bad: { title: '{name}推进：进度快，窟窿也在变大', body: '{name}按上报的数立了下来，推进很快。可当初的测算口径兜不住了：前期费用和实施成本比预想多花{amount}，调概申请已经递了上来。' },
      done_good: { title: '{name}建成：验收一次通过', body: '主体完工。因为前期核算做实了，验收和启用手续一路顺畅，{place}等着投用。' },
      done_bad: { title: '{name}建成：结算和批复对不上', body: '主体完工，可结算口径和立项批复对不上，验收资料里问题一堆，{place}等着投用，旧账得先摆平。' },
      yield_good: { title: '{name}运行首年：实效经得起对账', body: '项目启用第一年，使用率和实际效果都落在测算区间内。上级来对账，当初重新核算的底数派上了用场。' },
      yield_bad: { title: '{name}运行首年：实效和承诺对不上', body: '项目启用第一年，实际效果只有预期的六成，当初的测算口径成了考核对账时绕不过去的旧账。' }
    }
  };

  /* 上一阶段选项的 next 键 → 本阶段变体侧：good=稳妥线，bad=冒进线。
   * 竞争链的 next（bid/joint/lead/crony/sel/split/cheap/fix）一并纳入。 */
  var NEXT_SIDE = {
    recheck: 'good', cond: 'good', direct: 'bad', risky: 'bad',
    solid: 'good', tight: 'good', strain: 'bad',
    clean: 'good', messy: 'bad',
    bid: 'good', joint: 'good', lead: 'bad', crony: 'bad',
    sel: 'good', split: 'good', cheap: 'bad', fix: 'bad'
  };

  /* ---------------- 项目状态（第五步第二层：项目状态驱动分支事件）----------------
   * 从项目自身数据推导当前状态（纯函数，不改状态、不耗随机数）：
   *   stagnant    停滞——打回重考两次及以上（节奏弹性第一层的拉长间隔期）；
   *   poorSettle  上一推进阶段办砸（poor 档推进）；
   *   risky       冒进线——上一阶段选了冒进分支（先立再说/直接追加等）；
   *   solid       稳妥线——上一阶段选了稳妥分支（退回重核/附条件等）。
   * 优先级：停滞 > 办砸 > 冒进 > 稳妥；无匹配返回 null。
   * stateFor(s, key, family)：当前部门第一个匹配状态的项目（按 id 序取，
   * 确定性——资格闸门与槽位填充必须取到同一个项目）。family 给定时只匹配
   * 同家族项目（ind/eng/liv），不给则不限（gen 类文案跨家族通用）。 */
  P.stateOf = function (p) {
    if (!p || p.done) return null;
    /* 路径分叉·烂尾（第五步第三层）：终止清算优先于一切状态——
     * 烂尾项目不再进常规分支事件，走专门的善后模板。 */
    if (p.terminated) return 'terminated';
    if (p.blocked && (p.attempt || 0) >= 2) return 'stagnant';
    var last = null;
    (p.settled || []).forEach(function (x) { if (x.advanced) last = x; });
    if (!last) return null;
    if (last.tier === 'poor') return 'poorSettle';
    return NEXT_SIDE[last.next] === 'good' ? 'solid'
      : NEXT_SIDE[last.next] === 'bad' ? 'risky' : null;
  };
  P.stateFor = function (s, key, family) {
    if (!key) return null;
    var list = (s.projects || []).filter(function (p) {
      if (P.belongs(s, p) && P.stateOf(p) === key) {
        if (!family || familyOf(p.cluster) === family) return true;
      }
      return false;
    });
    list.sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
    return list[0] || null;
  };

  /* ---- 竞争链（2026-11-17 用户例：两家单位抢一个项目）----
   * 只在产业类 cluster（commerce_soe/miit/dev/tech）上按概率触发（P.start 置
   * p.compete）。init：两家都要牵头——让两家都出方案比选 / 组联合体 /
   * 直接定一家 / 给关系户；build：按 init 的 next 分侧——比选（两家都交方案
   * 和数据）或定完扯皮；done：按 build 的 next 分侧——中标单位履约到位或出
   * 问题；yield：履约对账。opts 缺省的变体回落 ind 族对应阶段的通用四档。 */
  var COMP_TPL = {
    init: {
      title: '{name}：两家单位都要牵头',
      body: '{name}的立项消息一放出去，行业主管部门和市属平台公司都提交了牵头申请，都说自己有队伍、有业绩、有把握。项目只有一个，牵头的事今天必须定调。',
      opts: [
        { tier: 'great', next: 'bid', text: '让两家都出实施方案和测算数据，公开比选后定' },
        { tier: 'good', next: 'joint', text: '组建联合体：主管部门牵头协调，平台公司具体实施' },
        { tier: 'pass', next: 'lead', text: '直接定资历深的一家牵头，另一家配合' },
        { tier: 'poor', next: 'crony', text: '定关系近的那家，程序上走个形式' }
      ]
    },
    build_good: {
      title: '{name}：两家方案都交了，进入比选',
      body: '两家单位都按期限交了实施方案、测算数据和业绩证明，口径能对上。评审组建议从投资控制、工期保障、运营经验三个维度打分比选——这一步选得稳，后面就顺。',
      opts: [
        { tier: 'great', next: 'sel', text: '按综合评分定牵头单位，比选纪要存档备查' },
        { tier: 'good', next: 'split', text: '分标段实施：两家各做一块，工期互锁、质量互比' },
        { tier: 'pass', next: 'cheap', text: '选报价最低的一家，签对赌条款压成本' },
        { tier: 'poor', next: 'fix', text: '先内定一家，比选程序走个过场' }
      ]
    },
    build_bad: {
      title: '{name}：牵头定了，扯皮也来了',
      body: '牵头单位定了，落选的那家不肯痛快退出，手上的前期资料迟迟不移交，协调会开了几次都在互相指责——项目在纸面上推进，在工地上原地踏步。',
      opts: [
        { tier: 'great', next: 'sel', text: '当面把权责划清：资料限期移交，落选方按前期投入补偿' },
        { tier: 'good', next: 'split', text: '干脆分标段：两家各干一块，用合同把界面锁死' },
        { tier: 'pass', next: 'cheap', text: '让牵头方垫资推进，扯皮的事拖着慢慢谈' },
        { tier: 'poor', next: 'fix', text: '和稀泥：双方各让一步，责任先不分清' }
      ]
    },
    done_good: {
      title: '{name}建成：中标单位履约到位',
      body: '选定的单位按合同推进，投资、工期、质量都在控制线内，验收资料齐整。当初比选时留下的评审记录，如今都成了履约对账的依据。'
    },
    done_bad: {
      title: '{name}建成：履约出了问题',
      body: '中标单位的履约开始出问题：进度滞后、人员投入不足，验收资料缺项——当初定单位时埋下的选择，现在到了验账的时候。'
    },
    yield_good: {
      title: '{name}达产：运营承诺基本兑现',
      body: '项目达产第一年，中标单位的运营承诺基本兑现，产值和税收落在测算区间内，比选时定的条款都派上了用场。'
    },
    yield_bad: {
      title: '{name}达产：运营承诺大半没兑现',
      body: '项目达产第一年，中标单位的运营承诺大半没兑现，产值只有测算的六成，履约保证金还不够抵扣缺口——当初怎么定的单位，现在就怎么还。'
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
    var DC = ST.cfg.score && ST.cfg.score.pv && ST.cfg.score.pv.mods && ST.cfg.score.pv.mods.difficultyComp;
    var tierKey = s.pay && s.pay.region;
    var dc = (DC && tierKey && typeof DC[tierKey] === 'number') ? DC[tierKey] : 1;
    return Math.round(base * f * dc * 10) / 10;
  };
  /* 明确批准的立项已经完成首阶段，按项目标准记一次；不叠加日常小额政绩。
   * 只由本次批准办理调用，读档和后续建设不补算旧项目的立项。 */
  P.creditApproval = function (s, p, rec) {
    if (!p || !p.approved || p.approvalPolCredited || !rec ||
        ['accomplish', 'tradeoff'].indexOf(rec.decide) < 0 || rec.startProject !== p.id ||
        !p.origin || p.origin.uid !== rec.uid || p.startY !== s.date.y || p.startM !== s.date.m ||
        p.stageIdx !== 1 || !P.belongs(s, p)) return 0;
    var initial = (p.settled || []).filter(function (x) { return x.stage === 'init'; })[0];
    if (!initial) return 0;
    var pol = P.polOf(s, p, rec.tier);
    ST.model.addPol(s, pol, '项目链·立项', { decayExempt: false });
    initial.pol = pol;
    initial.note = '立项阶段已随批准办理结算';
    p.approvalPolCredited = true;
    return pol;
  };

  /* 生成链节点实例（形状与 instantiate.build 一致，视图不用区分） */
  P.makeInstance = function (s, p) {
    var st = P.stageOf(p);
    var famKey = familyOf(p.cluster);
    var fam = TPL_BY_FAMILY[famKey] || TPL_BY_FAMILY.gen;
    /* 选择驱动分支（2026-11-17 用户口径）：上一阶段选项的 next 键决定本阶段
     * 走「稳妥线」（*_good）还是「冒进线」（*_bad）变体——立项时退回重核，
     * 下一阶段就是「重新核算后再报」；直接立项，下一阶段就是「推进快但问题
     * 暴露」。竞争项目改走 COMP_TPL（比选/扯皮/履约）。旧档 settled 里没有
     * next 字段时 side 为空，自动回落常规模板。 */
    var prevStage = p.stages[p.stageIdx - 1];
    var prevRows = (p.settled || []).filter(function (r) { return r.stage === prevStage && r.advanced !== false; });
    var prevRec = p.stageIdx > 0 ? prevRows[prevRows.length - 1] : null;
    var side = prevRec ? (NEXT_SIDE[prevRec.next] || null) : null;
    var t = null;
    if (p.compete) t = COMP_TPL[st.id + (side ? '_' + side : '')] || null;
    if (!t) {
      var vset = TPL_VARIANTS[famKey];
      t = fam[st.id] || fam.init;
      if (side && vset && vset[st.id + '_' + side]) t = vset[st.id + '_' + side];
    }
    var optsSrc = t.opts || (fam[st.id] || fam.init).opts;
    var specific = p.typeKey && ST.content.projectScene &&
      ST.content.projectScene(p.typeKey,p.band || s.post.band,st.id,p);
    if (specific) {
      t = specific;
      optsSrc = specific.actions.map(function (text,i) {
        var tier=['great','good','pass','poor'][i];
        return {tier:tier,decide:['accomplish','tradeoff','procedural','improper'][i],
          next:i===0?'verified':i===1?'staged':i===2?'recheck':'risky',
          divert:st.id==='build' && i===3 ? 'pivot' : '',
          advance:i===0 || i===3 || i===1 && st.id!=='done' && st.id!=='yield',
          text:i===0 && p.residualStages && p.residualStages.length
            ? '先按原审批权限补齐此前余项，核实新增范围的合法条件，再'+text : text};
      });
    } else if (p.blocked) {
      t = {
        title: '{name}：' + (p.blocked === 'partial' ? '剩余部分的验收移交仍待完成' : '前次待核条件重新提交'),
        body: '前次选择没有完成「' + st.name + '」。' +
          (p.blocked === 'partial' ? '已验收部分维持投用，剩余部分尚未完成验收。' : '项目仍停留在本阶段，不能把补报材料当作审核通过。') +
          (p.shrinks ? '项目已经缩水：原定' + (p.n + p.shrinks) + '段的建设内容压到了' + p.n + '段。' : '') +
          '本次需核对原始依据和现场条件，再决定是否依法完成本阶段。'
      };
      optsSrc = [
        { tier: 'great', next: 'solid', advance: true, text: '逐项补齐并核验适用条件，依法完成本阶段；原始记录和现场结果一致后转入下一阶段' },
        { tier: 'good', next: 'recheck', advance: false, text: '先处理已核清部分，剩余条件限期补齐，保持本阶段待核状态' },
        { tier: 'pass', next: 'recheck', advance: false, text: '列明未核问题继续报审，维持合法工作衔接，不提前宣称完成' },
        { tier: 'poor', next: 'risky', advance: true, divert: 'abort', text: '隐去未核条件，按已经完成签字报出，直接推进下一阶段' }
      ];
    }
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
    var opts = optsSrc.map(function (o) {
      var advance = typeof o.advance === 'boolean' ? o.advance
        : st.id === 'init' ? o.next !== 'recheck'
        : st.id === 'done' ? o.tier === 'pass' || o.tier === 'poor' : true;
      return { tier: o.tier, next: o.next, divert: o.divert || '', stageAdvance: advance, advance: advance && o.tier === 'poor',
        decide: o.decide || (o.tier === 'poor' ? 'improper' : advance ? 'accomplish' : 'procedural'),
        text: render(o.text), mods: {}, d: { pol: advance ? P.polOf(s, p, o.tier) : 0,
          panelPending: !advance, risk: o.tier === 'poor' ? 3 : 0,
          review: o.tier === 'poor' ? 6 : 0, nature: o.tier === 'poor' ? 'style' : 'duty' } };
    });
    var role = ST.svc.inst.roleOf(s);
    if (role !== 'M' && specific) {
      opts.forEach(function (o) {
        if (o.decide !== 'improper') o.text =
          (role === 'C' ? '核验后拟成送审意见：' : role === 'D' ? '审核分管核验意见：' :
            '协调本机关核验与报审环节：') + o.text + '；最终阶段决定仍须有权主官审定';
        o.stageAdvance = false; o.d.pol = 0; o.d.panelPending = true;
      });
    }
    var pr = P.progress(s, p);
    /* 阶段推进衔接（2026-11-17 用户反馈）：链上节点要能看出「推进到哪了」——
     * 第 2 阶段起正文先交代上一阶段已收官，再进入本阶段正文，同一件事的
     * 推进感由文字带出来，而不是只靠进度徽章。 */
    var prevName = '';
    if (p.stageIdx > 0) {
      var pid = p.stages[p.stageIdx - 1];
      (CFG().stages || []).forEach(function (x) { if (x.id === pid) prevName = x.name; });
    }
    var bodyOut = (prevName ? '上一阶段「' + prevName + '」已办理，' : '') + render(t.body);
    return {
      uid: P.uidOf(p),
      tplId: 'chain.' + p.id + '.' + st.id,
      chain: true,
      required: true,
      key: true,
      line: p.line,
      role: role,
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
      /* 分支标（2026-11-18 用户反馈「因选项导致的变化不明显」）：把上一阶段
       * 选项把这条链带进了哪条线，直接亮在卡面上——稳妥线/冒进线。 */
      sideTag: side === 'good' ? '稳妥线' : side === 'bad' ? '冒进线' : '',
      title: render(t.title),
      body: bodyOut,
      values: vals,
      opts: opts,
      coreKey: p.typeKey ? 'project.' + p.typeKey + '.' + st.id : 'project.family.' + famKey + '.' + st.id
    };
  };

  /* 找实例对应的项目 */
  P.byUid = function (s, uid) {
    var m = /^ch:([^:]+):(\d+)(?::(\d+))?$/.exec(uid || '');
    if (!m) return null;
    var id = m[1], si = parseInt(m[2], 10);
    var attempt = parseInt(m[3] || '0', 10);
    var list = (s.projects || []).filter(function (p) {
      return !p.done && !p.terminated && p.id === id && p.stageIdx === si && (p.attempt || 0) === attempt && P.belongs(s, p);
    });
    return list[0] || null;
  };

  /* ---------------- 结算一个阶段 ----------------
   * opt（含 next 分支键）一并记录进 p.settled：下一阶段 makeInstance 据此
   * 取「稳妥线/冒进线」变体（2026-11-17 选择驱动分支）。 */
  P.settle = function (s, uid, tier, opt) {
    var p = P.byUid(s, uid);
    if (!p) return null;
    var stage = P.stageOf(p).id;
    var advance = opt && typeof opt.stageAdvance === 'boolean' ? opt.stageAdvance
      : opt && typeof opt.advance === 'boolean' ? opt.advance : !(opt && opt.next === 'recheck');
    /* 路径分叉·烂尾（第五步第三层）：打回重考时选「隐去未核条件按完成签字报出」，
     * 项目就此烂尾终止——不推进、不再置 blocked（不再有下一次）、记 poor 档负政绩、
     * 无启动者贡献分；善后走 terminated 状态的专门事件。 */
    if (opt && opt.divert === 'abort') {
      var apol = P.polOf(s, p, 'poor');
      p.terminated = true;
      p.settled.push({ stage: stage, tier: 'poor', pol: apol, y: s.date.y, m: s.date.m,
        next: '', decide: 'improper', advanced: false, divert: 'abort',
        text: opt && opt.text || '', note: '隐瞒未核条件签字报完成，项目烂尾终止' });
      ST.model.addPol(s, apol, '项目链·' + P.stageOf(p).name + '·烂尾', { decayExempt: false });
      p.lastY = s.date.y; p.lastM = s.date.m;
      return { project: p, pol: apol, advanced: false, terminated: true };
    }
    var pol = advance ? P.polOf(s, p, tier) : 0;
    p.settled.push({ stage: stage, tier: tier, pol: pol, y: s.date.y, m: s.date.m,
      next: (opt && opt.next) || '', decide:opt && opt.decide || '',
      advanced: advance, text: opt && opt.text || '', divert: (opt && opt.divert) || '' });
    p.residualStages = p.residualStages || [];
    if (opt && opt.decide === 'tradeoff') {
      p.planState = 'partial';
      if (p.residualStages.indexOf(stage)<0) p.residualStages.push(stage);
    } else if (opt && opt.decide === 'accomplish') {
      p.planState = 'verified'; p.residualStages = [];
    }

    /* 自己在任推进：k++ */
    if (advance) p.k += 1;

    ST.model.addPol(s, pol, '项目链·' + P.stageOf(p).name, { decayExempt: false });

    p.lastY = s.date.y; p.lastM = s.date.m;
    if (!advance) {
      p.blocked = stage === 'done' && tier === 'good' ? 'partial' : 'conditions';
      if (p.blocked === 'partial') p.acceptedFraction = 0.5;
      p.attempt = (p.attempt || 0) + 1;
      /* 路径分叉·缩水（第五步第三层）：反复打回（attempt≥2）且剩余阶段还够，
       * 砍掉最后一段保底收尾——拖着不办，项目自己缩水。保底：缩完仍至少
       * 剩当前阶段 + 一段（p.n - 1 >= p.stageIdx + 2 才缩）。 */
      if ((p.attempt || 0) >= 2 && p.n - 1 >= p.stageIdx + 2) {
        p.n -= 1;
        p.shrinks = (p.shrinks || 0) + 1;
      }
      return { project: p, pol: pol, advanced: false };
    }
    p.blocked = null; p.attempt = 0;
    if (stage === 'init') p.approved = true;
    if (stage === 'done') p.operating = true;
    p.stageIdx += 1;

    /* 落成：启动者贡献分 */
    if (p.stageIdx >= p.n) {
      p.done = true;
      var ratio = CFG().starter.base + CFG().starter.perStage * (p.k / p.n);
      var bonus = Math.round(pol * ratio * 10) / 10;
      p.starterBonus = bonus;
      ST.model.addPol(s, bonus, '启动者贡献分·' + p.name, { decayExempt: true });
      p.settled.push({ stage: 'starter', tier: tier, pol: bonus, y: s.date.y, m: s.date.m, note: '启动者贡献分 ×' + ratio.toFixed(2) });
      /* 招商引资重大成果（P0637，score.formula.special.invest）：商贸类或开放平台类项目
       * 全程办结、收官阶段办得扎实（良好以上）、且大部分阶段是本人在任推进的，
       * 记一笔「当年」标记，晋升评估时 S 加 invest；engine.yearEnd 年终清零。 */
      var SPi = ST.cfg.score && ST.cfg.score.formula && ST.cfg.score.formula.special;
      if (SPi && SPi.invest && (tier === 'great' || tier === 'good') &&
          (p.cluster === 'commerce_soe' || p.cluster === 'dev') && p.k / p.n >= 0.75) {
        s.yearInvest = true;
      }
    }

    /* 路径分叉·改道（第五步第三层）：建设期强推（poor + divert:'pivot'），
     * 项目变更方案转入另一条线——放在落成判定之后，办完的项目不改道。 */
    if (opt && opt.divert === 'pivot' && !p.done) {
      var oldFam = familyOf(p.cluster);
      var newFam = PIVOT_FAMILY[oldFam] || oldFam;
      p.cluster = FAM_CLUSTER[newFam] || p.cluster;
      p.typeKey = '';
      p.pivots = (p.pivots || 0) + 1;
    }
    return { project: p, pol: pol };
  };

  /* ---------------- 调离：保留已结算，转交未完成 ----------------
   * 项目跟部门不跟人（2026-11-23 用户口径）：玩家换岗后，原部门项目与玩家无关——
   * 已结算的 settled 全保留，未完成且**不属于当前部门**的项目移交（k 清零，
   * 调回原部门后从零累进贡献）。调用点：offers.apply 择岗落地、applyOutcome
   * 直改兜底、绩效不合格 doTransfer。 */
  P.onTransfer = function (s, reason, oldPost) {
    P.ensureOwners(s, oldPost);
    (s.projects || []).forEach(function (p) {
      if (p.done || p.terminated) return;
      if (P.belongs(s, p)) { p.handedOver = false; return; }
      if (p.handedOver) return;
      p.former = p.former || [];
      p.former.push({ k: p.k, n: p.n, y: s.date.y, m: s.date.m, reason: reason || '调离' });
      p.k = 0;                       /* 接手者从零累进贡献 */
      p.handedOver = true;
    });
  };

  /* ---------------- 诊断（跑批/自检用） ---------------- */
  P.stats = function (s) {
    var list = s.projects || [];
    return {
      total: list.length,
      active: list.filter(function (p) { return !p.done && !p.terminated; }).length,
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

  /* 每月调一次（engine.nextMonth）：返回本月由项目引起的现金流
   * 项目跟部门不跟人（2026-11-23 用户口径）：只对**当前部门**的项目做财政联动——
   * 换部门后玩家不再感知原部门项目的财政影响；换地方（新区域）时原项目
   * deptName 自然不匹配，新区域不体现。
   * 建成项目不再被排除：旧过滤 !p.done 使投产期回流（FIN.earn）断档，
   * 建成即财政影响归零；现按阶段走 earn 表（budget 回流、gdp 受益）。 */
  P.monthFinance = function (s) {
    var out = [];
    if (!s || !s.panels) return out;
    P.ensureOwners(s);
    var list = (s.projects || []).filter(function (p) { return P.belongs(s, p) && !p.terminated; });
    if (!list.length) return out;
    list.forEach(function (p) {
      var fin = P.finOf(p), building = fin.phase === 'build';
      var tbl = { budget: fin.budget, debt: fin.debt, gdp: fin.gdp };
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

  /* 单个项目当前的财务口径（给「项目」面板做说明用）
   * 建成项目（done）归入投产期口径，与 monthFinance 一致。 */
  P.finOf = function (p) {
    /* 路径分叉·烂尾（第五步第三层）：终止清算的项目停止一切财政联动——
     * 建设支出停、债务不再抬升、投产回流也没有。 */
    if (p.terminated) {
      return { phase: 'terminated', label: '烂尾·已终止清算，不再投入', budget: 0, gdp: 0, debt: 0 };
    }
    if (p.scheduled) {
      return { phase: 'plan', label: '已批准·待建设排期，尚未投入', budget: 0, gdp: 0, debt: 0 };
    }
    var st = P.stageOf(p);
    if (!p.done && st.id === 'init') {
      return { phase: 'plan', label: '立项待核·尚未进入建设投入', budget: 0, gdp: 0, debt: 0 };
    }
    var building = !p.done && !p.operating && st.id !== 'yield';
    var f = FIN[P.sizeKey(p.size)] || FIN['1.5'];
    var part = p.acceptedFraction || 0;
    var tbl = building ? {
      budget: f.build.budget * (1 - part) + f.earn.budget * part,
      debt: f.build.debt * (1 - part), gdp: f.earn.gdp * part
    } : f.earn;
    return {
      phase: building ? 'build' : 'earn',
      label: building ? '建设期·每月财政支出、债务抬升' : '投产期·每月财政回流、GDP 受益',
      budget: tbl.budget || 0, gdp: tbl.gdp || 0, debt: tbl.debt || 0
    };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
