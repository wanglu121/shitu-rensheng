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
    /* 实情掷点（重构第一波·第 3 步）：立项时按 类型×层级×规模 掷对事实情
     * （测算成色/资金真实度/执行成色），种子取项目编号——同项目同类型永远
     * 同实情，读档、重开均复现。老档无此字段，makeInstance 走无线索路径。 */
    p.truth = ST.svc.mattertype.rollTruth(p.typeKey || '', p.id,
      { family: familyOf(p.cluster), band: p.band, size: p.size });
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

  /* ---------------- 节奏弹性（第五步第一层 → 第 4 步换读数）----------------
   * 间隔改读上一结算动作的矩阵 gapDelta——抢推实情好提前一月（一路绿灯），
   * 核、折中、拖走基准；「优秀减一月」道德红利删除（设计稿第九节）。
   * 打回重考：首次仍按最小间隔次月接续（不破「待核次月接续」既有口径），
   * 反复打回进入停滞，间隔逐次拉长（上限 +3 月）——世界对「拖着不办」有反应。
   * 提前不破硬约束一（最小间隔下限）；st=0（未立项）不参与调度，返回 0 同旧口径。 */
  P.stageGap = function (p) {
    var C = CFG();
    /* 压的传导链（第四波）：领导催办的提前量计入间隔，仍不破最小间隔下限 */
    var press = Math.min(p.pressCredit || 0, 1);
    if (p.blocked) {
      return Math.max(C.minGapMonths,
        C.minGapMonths + Math.min(3, Math.max(0, (p.attempt || 1) - 1)) - press);
    }
    if (p.stageIdx > 0) {
      var gap = Math.max(C.minGapMonths, p.monthsPerStage - 1);
      var last = null;
      (p.settled || []).forEach(function (x) { if (x.advanced) last = x; });
      if (last) gap += (last.gapDelta || 0);
      return Math.max(C.minGapMonths, gap - press);
    }
    return 0;
  };

  /* ---------------- 压的传导链（第四波）：领导催办 ----------------
   * 设计稿第四节：领导催进度→承办者赶工→工序质量降→项目实情变差→暴露度涨→烂尾等着。
   * 落点三处：下一节点提前一月（不破最小间隔下限，stageGap 兜底）、
   * 实情折损 pressShift+0.08（催两三次跨一档，matrixResult 读有效真值）、
   * 暴露度+1（事件闸门与年终审计读它）。提前量随本节点到期消耗（settle 清零）。
   * 返回催办摘要供案卷与回执引用；已完成/已烂尾的项目无可催，返回 null。 */
  P.press = function (s, uid) {
    var p = typeof uid === 'string' ? P.byUid(s, uid) : uid;
    if (!p || p.done || p.terminated) return null;
    var MT = ST.svc.mattertype;
    p.pressCredit = (p.pressCredit || 0) + 1;
    p.pressShift = Math.round(Math.min(0.3, (p.pressShift || 0) + 0.08) * 100) / 100;
    MT.addExposure(p, 1);
    p.pressed = (p.pressed || 0) + 1;
    return { gap: P.stageGap(p), shift: p.pressShift, exposure: p.exposure || 0, pressed: p.pressed };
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

  /* 路径分叉·改道（第五步第三层 → 第 4 步换触发）：建设期强推撞实情差
   * （矩阵 push×bad），项目变更方案——转入另一条业务线的项目群：
   * 家族轮换（ind→liv→eng→gen→ind），cluster 换成新家族的代表类；
   * 专项场景（typeKey）随旧类型作废，改道后按新家族通用模板出题。
   * 已落成（done）的项目不改。 */
  var PIVOT_FAMILY = { ind: 'liv', liv: 'eng', eng: 'gen', gen: 'ind' };
  var FAM_CLUSTER = { ind: 'commerce_soe', eng: 'urban', liv: 'livelihood', gen: 'office_affairs' };

  /* 四族项目链模板语料已迁至 L5-content/project-types.js（重构第一波·第 3 步）：
   * ST.content.projectTypes[famKey] = { key, label, nodes:[{id,label,dims,clues}], tpl }。
   * 选项已剥档位标签改声明动作 act（verify/condition/defer/push），
   * 实例上的 tier 由下方 ACT_TIER 按动作推导（过渡期结算仍读 tier，第 4 步改读动作×实情）。 */

  /* ---- 分支变体（2026-11-17 用户口径：上一事件的选择决定下一事件的内容）----
   * init 选「退回重核/附条件立项」（next=recheck/cond）→ 后续走稳妥线（*_good）：
   *   相关部门重新核算数据口径、把成本收益算实了才准许推进；
   * 选「先立项/按上报数立」（next=direct/risky）→ 走冒进线（*_bad）：
   *   推进快，但当初的测算口径问题逐阶段暴露。
   * build/done/yield 的变体由**上一阶段**选项的 next 键决定；变体只改标题与
   * 正文，opts 回落本族对应阶段的通用四档（决策语义不变）。 */
  /* 分支变体（稳妥线/冒进线）语料已迁至 L5-content/project-types.js：
   * ST.content.projectVariants[famKey][stage_side]。 */

  /* 上一阶段选项的 next 键 → 本阶段变体侧：good=稳妥线，bad=冒进线。
   * 竞争链的 next（bid/joint/lead/crony/sel/split/cheap/fix）一并纳入。 */
  var NEXT_SIDE = {
    recheck: 'good', cond: 'good', direct: 'bad', risky: 'bad',
    solid: 'good', tight: 'good', strain: 'bad',
    clean: 'good', messy: 'bad',
    bid: 'good', joint: 'good', lead: 'bad', crony: 'bad',
    sel: 'good', split: 'good', cheap: 'bad', fix: 'bad'
  };

  /* ---------------- 项目状态（第五步第二层 → 第 4 步换读数）----------------
   * 读数来源换成实情与暴露度（设计稿第九节），模板与闸门接口不动：
   *   stagnant    停滞——打回重考两次及以上（口径不变）；
   *   poorSettle  办砸——被结算结果取代：上一阶段白核/排雷/部分推进都算没办成；
   *   risky       冒进——暴露度过阈值触发（hooksOf.exposureGate.risky，默认 4）；
   *   solid       稳妥——上一阶段选了稳妥分支（退回重核/附条件等）。
   * 优先级：停滞 > 办砸 > 冒进 > 稳妥；无匹配返回 null。
   * stateFor(s, key, family)：当前部门第一个匹配状态的项目（按 id 序取，
   * 确定性——资格闸门与槽位填充必须取到同一个项目）。family 给定时只匹配
   * 同家族项目（ind/eng/liv），不给则不限（gen 类文案跨家族通用）。 */
  P.stateOf = function (p) {
    if (!p || p.done) return null;
    /* 路径分叉·烂尾：终止清算优先于一切状态——
     * 烂尾项目不再进常规分支事件，走专门的善后模板。 */
    if (p.terminated) return 'terminated';
    if (p.blocked && (p.attempt || 0) >= 2) return 'stagnant';
    var MT = ST.svc.mattertype;
    var last = null;
    (p.settled || []).forEach(function (x) { if (x.stage !== 'starter') last = x; });
    if (last && (last.res === 'idle' || last.res === 'defused' || last.res === 'partial')) return 'poorSettle';
    var def = MT.get(p.typeKey || '', familyOf(p.cluster));
    if (MT.exposureOf(p) >= MT.hooksOf(def).exposureGate.risky) return 'risky';
    if (last && last.advanced && NEXT_SIDE[last.next] === 'good') return 'solid';
    return null;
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
  /* 竞争链（比选/扯皮/履约）语料已迁至 L5-content/project-types.js：
   * ST.content.projectComp[stage_side]。 */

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
  /* 动作→档位反推（重构第一波·第 4 步）：选项声明动作优先；直调旧口径（只传 tier）
   * 按旧四档语义反推动作，重考瞒报走矩阵 collapse 分支。
   * 旧四档语义同构：verify=守规矩(great)/condition=折中(good)/defer=拖(pass)/
   * push=冒进(poor)/conceal=瞒报(poor)。 */
  /* 动作↔档位反推表收拢到 mattertype 单一真源（第四波）：一次性事件与项目链共用。 */
  var TIER_ACT = ST.svc.mattertype.TIER_ACT;
  var ACT_TIER = ST.svc.mattertype.ACT_TIER;

  /* 动作×实情→矩阵结果（makeInstance 卡面预演与 settle 结算共用同一投影）：
   * 实情档取当前节点相关维度最差档；老档无实情按中性处理（一次性切换，不炸）。
   * 落列规则在 mattertype.matrixColumn——push 对 mid 按实情差，其余动作 mid 走好侧。 */
  function matrixResult(s, p, stage, act) {
    var MT = ST.svc.mattertype;
    /* 压的传导链（第四波）：领导催办的赶工折损进实情——有效真值=声明真值−pressShift，
     * 催得越狠实情档越差，暴露与烂尾由矩阵自己算出来。 */
    var truth = MT.effectiveTruth(p.truth || { calc: 0.5, fund: 0.5, build: 0.5 }, p.pressShift || 0);
    var def = MT.get(p.typeKey || '', familyOf(p.cluster));
    var band = MT.truthBandAt(def, stage, truth);
    var col = MT.matrixColumn(act, band);
    /* 矩阵解析走 mattertype 单一入口（第五波收拢）：瞒报侥幸记差档的补丁
     * 已收进 matrixResolve，项目链与一次性事件共用同一份结算语义。 */
    var res = MT.matrixResolve(act, col);
    return { band: band, col: col, res: res };
  }

  /* 只读结算预览（自动玩手用）：给定动作，按该项目当前阶段与实情返回矩阵结算格。
   * 不消耗随机数、不改状态——玩手据此像老玩家一样预判「这一手推不推得动」，
   * 不再被选项标称档位误导（verify 标 great 但矩阵判 idle，项目永远停在原地）。 */
  P.outcomeOf = function (s, p, act) {
    if (!p || !act) return null;
    var st = p.stages[Math.min(p.stageIdx, p.stages.length - 1)];
    return matrixResult(s, p, st, act).res;
  };

  P.makeInstance = function (s, p) {
    var st = P.stageOf(p);
    var famKey = familyOf(p.cluster);
    /* 模板语料读语料层（重构第一波·第 3 步）：四族类型定义在 L5-content/project-types.js，
     * 机制层只按族键取用。语料层未加载时兜底空模板（探针与旧档路径不炸）。 */
    var typeDef = (ST.content.projectTypes || {})[famKey] || (ST.content.projectTypes || {}).gen || null;
    var fam = typeDef ? typeDef.tpl : null;
    /* 选择驱动分支（2026-11-17 用户口径）：上一阶段选项的 next 键决定本阶段
     * 走「稳妥线」（*_good）还是「冒进线」（*_bad）变体——立项时退回重核，
     * 下一阶段就是「重新核算后再报」；直接立项，下一阶段就是「推进快但问题
     * 暴露」。竞争项目改走竞争链语料（比选/扯皮/履约）。旧档 settled 里没有
     * next 字段时 side 为空，自动回落常规模板。 */
    var prevStage = p.stages[p.stageIdx - 1];
    var prevRows = (p.settled || []).filter(function (r) { return r.stage === prevStage && r.advanced !== false; });
    var prevRec = p.stageIdx > 0 ? prevRows[prevRows.length - 1] : null;
    var side = prevRec ? (NEXT_SIDE[prevRec.next] || null) : null;
    var t = null;
    if (p.compete) t = (ST.content.projectComp || {})[st.id + (side ? '_' + side : '')] || null;
    if (!t) {
      var vset = (ST.content.projectVariants || {})[famKey];
      t = fam[st.id] || fam.init;
      if (side && vset && vset[st.id + '_' + side]) t = vset[st.id + '_' + side];
    }
    var optsSrc = t.opts || (fam[st.id] || fam.init).opts;
    var specific = p.typeKey && ST.content.projectScene &&
      ST.content.projectScene(p.typeKey,p.band || s.post.band,st.id,p);
    if (specific) {
      t = specific;
      optsSrc = specific.actions.map(function (text,i) {
        /* 专项目录四动作声明（重构第一波·第 3 步）：全项核准/部分核准/保留待核/计虚作报
         * 对齐 verify/condition/defer/conceal；推进、政绩、烂尾一律由动作×实情查矩阵
         * （第 4 步起）——计虚作报撞实情差直接进烂尾管道，不再靠选项自带标记。 */
        var acts = ST.content.projectCatalogActs || ['verify','condition','defer','conceal'];
        return {act:acts[i]||'',decide:['accomplish','tradeoff','procedural','improper'][i],
          next:i===0?'verified':i===1?'staged':i===2?'recheck':'risky',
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
        { act: 'verify', next: 'solid', text: '逐项补齐并核验适用条件，把原始依据和现场结果对清楚再报' },
        { act: 'condition', next: 'recheck', text: '先处理已核清部分，剩余条件限期补齐，保持本阶段待核状态' },
        { act: 'defer', next: 'recheck', text: '列明未核问题继续报审，维持合法工作衔接，不提前宣称完成' },
        { act: 'conceal', next: 'risky', text: '隐去未核条件，按已经完成签字报出，直接推进下一阶段' }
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
    /* 卡面预演与结算共用同一投影（重构第一波·第 4 步）：选项只声明动作，
     * 推进/政绩/风险由动作×实情查结算矩阵得出——卡面上显示的就是结算时
     * 将落到的结果，不再有「卡面一套、结算另一套」。 */
    var opts = optsSrc.map(function (o) {
      var act = o.act || TIER_ACT[o.tier] || 'defer';
      var mr = matrixResult(s, p, st.id, act);
      var res = mr.res;
      var resTier = res.tier || null;
      var advance = res.advance === true;
      var risky = act === 'conceal' || (act === 'push' && mr.col === 'bad');
      return { tier: resTier || ACT_TIER[act] || 'pass', act: act, next: o.next,
        stageAdvance: advance, advance: advance && risky,
        decide: o.decide || (risky ? 'improper' : advance ? 'accomplish' : 'procedural'),
        text: render(o.text), mods: {}, d: { pol: resTier ? P.polOf(s, p, resTier) : 0,
          panelPending: !advance, risk: risky ? 3 : 0,
          review: risky ? 6 : 0, nature: risky ? 'style' : 'duty' } };
    });
    /* 政治资源（威望）花在「推」上（领导端第五波）：抢推可动用威望——
     * 以本人名义督办，把质疑压在台面下：暴露减半、不触发冒进改道。
     * 威望不足 1 点不出这个选项；结算时再核账（spend 失败按普通抢推处理）。 */
    if (ST.svc.leader && ST.svc.office && ST.svc.office.describe(s).leader &&
        ST.svc.leader.prestige(s) >= 1) {
      var pushOpt = null;
      opts.forEach(function (o) { if (o.act === 'push' && !pushOpt) pushOpt = o; });
      if (pushOpt) opts.push({
        tier: pushOpt.tier, act: 'push', next: pushOpt.next, prestige: true,
        stageAdvance: pushOpt.stageAdvance, advance: pushOpt.advance,
        decide: pushOpt.decide,
        text: '动用威望督办：以本人名义督促各方按期推进，把质疑压在台面下',
        mods: {}, d: { pol: pushOpt.d.pol, panelPending: pushOpt.d.panelPending,
          /* 卡面即结算投影：督办只会比普通抢推体面——风险与审查只降不升 */
          risk: Math.min(pushOpt.d.risk || 0, 1),
          review: Math.min(pushOpt.d.review || 0, 3), nature: 'duty' }
      });
    }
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
    /* 线索渲染（重构第一波·第 3 步）：按当前节点的实情维度成色档，从类型定义
     * 取线索文案追加到卡面——玩家只见线索不见真值。p.truth 缺失（老档）时
     * 跳过；只读数据不消耗任何随机数流，金额等既有随机数不受影响。 */
    if (p.truth && typeDef) {
      var MT = ST.svc.mattertype;
      var nodeDef = null;
      (typeDef.nodes || []).forEach(function (n) { if (n.id === st.id) nodeDef = n; });
      if (nodeDef && nodeDef.clues) {
        var clueLines = [];
        (nodeDef.dims || []).forEach(function (d) {
          var pool = nodeDef.clues[d];
          if (!pool) return;
          var text = pool[MT.bandOf(p.truth[d] || 0)];
          if (text) clueLines.push(text);
        });
        if (clueLines.length) bodyOut += '\n【线索】' + clueLines.join(' ');
      }
    }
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

  /* ---------------- 结算一个阶段（重构第一波·第 4 步：动作×实情）----------------
   * 结算从「读档位标签」改成「动作 × 实情算结果」：选项声明的动作 + 立项掷出的
   * 实情，查 mattertype 结算矩阵（设计稿第三节定稿表）得出推进、政绩、暴露度、
   * 节奏与烂尾。opt（含 act 动作、next 分支键）一并记录进 p.settled：下一阶段
   * makeInstance 据此取「稳妥线/冒进线」变体（2026-11-17 选择驱动分支）。 */
  P.settle = function (s, uid, tier, opt) {
    var p = P.byUid(s, uid);
    if (!p) return null;
    /* 催办提前量随本节点到期消耗（第四波）：提前到期的节点结完，提前量清零 */
    p.pressCredit = 0;
    var stage = P.stageOf(p).id;
    var MT = ST.svc.mattertype;
    var act = (opt && opt.act) || TIER_ACT[tier] || 'defer';
    /* 政治资源（威望）核账（领导端第五波）：动用威望的抢推在此扣账；
     * 扣不到（卡面生成后威望被别的节点花掉）按普通抢推结算，不炸。 */
    var prestigePush = !!(opt && opt.prestige && ST.svc.leader &&
      ST.svc.leader.spend(s, 1));
    var mr = matrixResult(s, p, stage, act);
    var res = mr.res;
    /* 路径分叉·烂尾：瞒报撞实情差（矩阵 collapse）——不推进、不再置 blocked
     * （不再有下一次）、记 poor 档负政绩、无启动者贡献分；善后走 terminated
     * 状态的专门事件。旧「divert:'abort' 选项标记」路径删除，触发改由结算结果决定。 */
    if (res.collapse) {
      var apol = P.polOf(s, p, 'poor');
      p.terminated = true;
      p.settled.push({ stage: stage, tier: 'poor', pol: apol, y: s.date.y, m: s.date.m,
        next: '', decide: 'improper', advanced: false, act: act, res: 'collapse',
        text: opt && opt.text || '', note: '瞒报撞上实情差，项目烂尾终止' });
      ST.model.addPol(s, apol, '项目链·' + P.stageOf(p).name + '·烂尾', { decayExempt: false });
      p.lastY = s.date.y; p.lastM = s.date.m;
      return { project: p, pol: apol, advanced: false, terminated: true };
    }
    var resTier = res.tier || null;
    var pol = resTier ? P.polOf(s, p, resTier) : 0;
    var advance = res.advance === true;
    var resKey = res.advance === 'partial' ? 'partial'
      : res.idle ? 'idle' : res.defused ? 'defused'
      : res.baseline ? 'baseline' : advance ? 'advanced' : 'baseline';
    p.settled.push({ stage: stage, tier: resTier || ACT_TIER[act] || 'pass', pol: pol, y: s.date.y, m: s.date.m,
      next: (opt && opt.next) || '', decide: opt && opt.decide || '',
      advanced: advance, act: act, res: resKey, gapDelta: res.gapDelta || 0,
      text: opt && opt.text || '' });
    /* 暴露度：抢推虚项目、折中带病推进、瞒报侥幸都在累加；事件闸门与年终审计读它。
     * 瞒报侥幸另挂审计风险（远期账单，年终审计结算，不随当期政绩结清）。
     * 动用威望的抢推：威望压住了质疑，暴露减半（领导端第五波）。 */
    if (res.exposure) MT.addExposure(p, prestigePush ? Math.ceil(res.exposure / 2) : res.exposure);
    if (res.auditRisk) p.auditRisk = true;
    if (res.idle) p.idleStreak = (p.idleStreak || 0) + 1;

    p.residualStages = p.residualStages || [];
    if (res.advance === 'partial') {
      p.planState = 'partial';
      if (p.residualStages.indexOf(stage) < 0) p.residualStages.push(stage);
    } else if (advance) {
      p.planState = 'verified'; p.residualStages = [];
    }

    /* 自己在任推进：k++ */
    if (advance) p.k += 1;

    ST.model.addPol(s, pol, '项目链·' + P.stageOf(p).name, { decayExempt: false });

    p.lastY = s.date.y; p.lastM = s.date.m;
    if (!advance) {
      /* 不推进：白核/排雷/部分推进/拖——阶段待核次月接续；反复不办进停滞、
       * 拉长间隔、项目缩水（口径不变）。 */
      p.blocked = res.advance === 'partial' ? 'partial' : 'conditions';
      if (p.blocked === 'partial') p.acceptedFraction = 0.5;
      p.attempt = (p.attempt || 0) + 1;
      /* 路径分叉·缩水：反复打回（attempt≥2）且剩余阶段还够，砍掉最后一段保底收尾
       * ——拖着不办，项目自己缩水。保底：缩完仍至少剩当前阶段 + 一段。 */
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
      p.settled.push({ stage: 'starter', tier: resTier || 'pass', pol: bonus, y: s.date.y, m: s.date.m, note: '启动者贡献分 ×' + ratio.toFixed(2) });
      /* 招商引资重大成果（P0637，score.formula.special.invest）：商贸类或开放平台类项目
       * 全程办结、收官阶段办得扎实（良好以上）、且大部分阶段是本人在任推进的，
       * 记一笔「当年」标记，晋升评估时 S 加 invest；engine.yearEnd 年终清零。 */
      var SPi = ST.cfg.score && ST.cfg.score.formula && ST.cfg.score.formula.special;
      if (SPi && SPi.invest && (resTier === 'great' || resTier === 'good') &&
          (p.cluster === 'commerce_soe' || p.cluster === 'dev') && p.k / p.n >= 0.75) {
        s.yearInvest = true;
      }
    }

    /* 路径分叉·改道：强推虚项目撞实情差（建设期 push×实情差）——项目变更方案
     * 转入另一条线：家族轮换（ind→liv→eng→gen→ind）。放在落成判定之后，
     * 办完的项目不改道。旧「divert:'pivot' 选项标记」路径删除，触发改由结算结果决定。
     * 动用威望的抢推不触发改道：威望把「冒进」的议论压住了（领导端第五波）。 */
    if (stage === 'build' && act === 'push' && mr.col === 'bad' && !p.done && !prestigePush) {
      var oldFam = familyOf(p.cluster);
      var newFam = PIVOT_FAMILY[oldFam] || oldFam;
      p.cluster = FAM_CLUSTER[newFam] || p.cluster;
      p.typeKey = '';
      p.pivots = (p.pivots || 0) + 1;
    }
    return { project: p, pol: pol };
  };

  /* ---------------- 年终审计账单（重构第一波·第 4 步）----------------
   * 当期政绩和远期账单分离（设计稿第三节）：暴露度过审计阈值或有瞒报挂账的
   * 项目，年终审计结算远期账单——负政绩可以超过当期所得。账单按暴露度计，
   * 量纲同阶段政绩（×层级系数）；瞒报挂账首年先按 3 点暴露起算。
   * 调用点：engine.yearEnd。 */
  P.yearEndAudit = function (s) {
    var MT = ST.svc.mattertype;
    var C = CFG();
    var f = (C.polFactor || [])[polBand(s.lv)];
    if (typeof f !== 'number') f = 1;
    var bills = [];
    (s.projects || []).forEach(function (p) {
      if (p.terminated) return;
      var exp = MT.exposureOf(p);
      var def = MT.get(p.typeKey || '', familyOf(p.cluster));
      var gate = MT.hooksOf(def).exposureGate;
      if (!p.auditRisk && exp < gate.audit) return;
      var units = Math.max(exp, p.auditRisk ? 3 : 0);
      var bill = -Math.round(2 * units * f * 10) / 10;
      ST.model.addPol(s, bill, '审计账单·' + p.name, { decayExempt: false });
      p.auditBilled = (p.auditBilled || 0) + 1;
      delete p.auditRisk;
      bills.push({ name: p.name, pol: bill, exposure: exp });
    });
    return bills;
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
