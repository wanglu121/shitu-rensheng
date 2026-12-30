/* ============================================================================
 * L2-services / offers.js —— 6.5 去向推荐池 + 6.6 重用向
 * ----------------------------------------------------------------------------
 * 池子规模（用户 2026-11-09 定规：任何调动都玩家择岗，只分可选多少）：
 *   正常晋升            8 岗  可升高一职级的合法岗位池（含跨条块，见 6.6）
 *   晋升·临近退休/健康差  2 岗  闲职池：民代会机关及专门委员会、政策研究室等
 *   平级重用            6 岗  核心岗池（见 6.6 五类重用向）
 *   平级轮岗            4 岗  五口比例抽，含系统口保底
 *   降级                1 岗  降一级，择 1（处分/绩效降级都走这里）
 * 6.5 规则：
 *   ① 「所推各岗均为与玩家现职级相匹配（晋升类为高一职级）的合法职位，
 *      职级标注严格取自 3.3.7，不得臆造」
 *   ② 含金量 = 部门核心度 × 地区档位 × 是否领导职，量化为 pv（6.10）
 *   ③ 选定并确认即生成任命通知（3.6）；未选岗位随本轮择岗结束，不留待下一轮
 *   ⑥ 机关与地区节点须在落点确定前先行物化
 * ========================================================================== */
(function (ST) {
  'use strict';

  var OF = {};
  function CFG() { return ST.cfg.score.pv; }
  function half2(v) { return Math.round(v * 100) / 100; }

  var LEVEL = { central: 1.00, province: 0.85, city: 0.65, county: 0.45, town: 0.30 };
  var KIND_POST = { chief: 1.00, exec: 0.80, deputy: 0.55 };
  var CORES = [1.00, 0.70, 0.45, 0.20];
  var CORE_W = [0.25, 0.35, 0.28, 0.12];

  OF.coreName = function (c) {
    var m = CFG().core || {};
    return m[String(c)] || (c >= 0.85 ? '核心' : c >= 0.55 ? '重要' : c >= 0.30 ? '一般' : '二线');
  };

  /* pv：6.10 四因子（层级档 / 部门核心度 / 岗位类型 / 核心圈） */
  OF.pvOf = function (c) {
    var C = CFG();
    var level = LEVEL[c.band] || 0.45;
    var nonLeader = ['staff', 'clerk'].indexOf(c.kind) >= 0;
    var post = nonLeader ? C.nonLeader.post : (KIND_POST[c.kind] || 0.30);
    var circle = nonLeader ? C.nonLeader.circle : (c.circle || 0);
    var core = typeof c.core === 'number' ? c.core : 0.70;
    var raw = C.w.level * level + C.w.core * core + C.w.post * post + C.w.circle * circle;
    return {
      pv: half2(Math.max(C.clamp[0], Math.min(C.clamp[1], raw))),
      parts: { level: level, core: core, post: post, circle: circle }
    };
  };

  /* signal：目标岗位的「培养价值/变动信号」四档（用户 2026-11-25 拍板）。
   * 独立于 pv、不进 pv——pv 量的是岗位含金量数值，signal 量的是「这次变动
   * 对玩家意味着什么态度」。判定依据是**目标岗位本身**（条线含金量 + 岗位
   * 核心度 + 变动性质），不按重用倾向 tag。四档：
   *   重用：去的是核心岗位（含金量高），属重点使用
   *   历练：去的岗位有一定分量但非核心，属培养锻炼
   *   平调：去的是一般岗位，职级不变、含金量相当，属常规平移
   *   边缘：闲职/降级，属搁置信号（无论岗位含金量，变动性质本身即表态）
   * 目标岗位含金量 v = (条线权重 + 核心度) / 2，条线权重取 deptprofiles
   * tier（core 1.0 / major 0.7 / minor 0.45 / second 0.25）。 */
  var SIG_NAME = { reuse: '重用', train: '历练', level: '平调', edge: '边缘' };
  /* signal 相对含量（审计 P2：重用通胀 93%+、入职科员标重用）：
   * 不再只看目标岗位绝对含量，要看相对来源座位的含量差——县委书记
   * 提副市长是常规晋升（历练/重用看常委与否），科员晋四主是职级
   * 晋升（历练），只有含量明显跃升才标重用。s 缺省时退回绝对口径。 */
  OF.signalOf = function (c, s) {
    if (!c) return 'edge';
    var t = c.type || '';
    if (t === 'idle' && (c.lv || 0) < 11) return 'edge';
    if (t === 'demote') return 'edge';
    if ((c.lv || 0) <= 1 || c.kind === 'staff' || c.kind === 'clerk')
      return t === 'promote' ? 'train' : 'level';
    var DP = ST.cfg.deptprofiles;
    var lineW = (DP && DP.tierWeight) ? DP.tierWeight(c.line) : 0.45;
    var core = typeof c.core === 'number' ? c.core : 0.70;
    var v = Math.min((lineW + core) / 2, 0.88);
    if ((c.standing || c.highConfig) && c.band !== 'central') v = Math.max(v, 0.92);
    if ((c.hats || []).indexOf('政议局委员') >= 0) v = Math.max(v, 0.92);
    var srcV = null;
    if (s && s.post) {
      var sp = s.post;
      var sLineW = (DP && DP.tierWeight) ? DP.tierWeight(sp.line) : 0.45;
      var sCore = typeof sp.core === 'number' ? sp.core : 0.70;
      srcV = (sLineW + sCore) / 2;
      if (sp.standing || sp.kind === 'chief') srcV = 0.82;
      if (sp.kind === 'staff' || sp.kind === 'clerk') srcV = Math.min(srcV, 0.35);
    }
    var delta = srcV == null ? null : v - srcV;
    var SIG = (ST.cfg.score && ST.cfg.score.signal) || {};
    var reuseDelta = SIG.reuseDelta != null ? SIG.reuseDelta : 0.08;
    if (t === 'promote') {
      if (delta != null) return delta >= reuseDelta ? 'reuse' : delta >= (SIG.trainFloor != null ? SIG.trainFloor : -0.18) ? 'train' : 'level';
      return v >= 0.82 ? 'reuse' : 'train';
    }
    if (t === 'reuse') {
      if (delta != null) return delta >= reuseDelta ? 'reuse' : delta >= -0.05 ? 'train' : 'level';
      return v >= 0.82 ? 'reuse' : (v >= 0.50 ? 'train' : 'level');
    }
    if (t === 'rotate') {
      if (delta != null) return delta >= 0.12 ? 'reuse' : delta >= -0.12 ? 'level' : 'edge';
      return v >= 0.85 ? 'reuse' : 'level';
    }
    return v >= 0.82 ? 'reuse' : (v >= 0.50 ? 'train' : 'level');
  };
  OF.signalName = function (sig) { return SIG_NAME[sig] || ''; };

  /* 择岗候选分管字段：候选数据自带 areas/portfolio/dutyText，视图不必
   * 再猜；副职按候选机关现算分管，正职/非领导为空（主持全面/执行事务）。 */
  OF.decorateCandidate = function (s, c) {
    if (!c) return c;
    var PP = ST.svc.postpath;
    if (!c.line && ST.svc.entry && ST.svc.entry.lineOf)
      c.line = ST.svc.entry.lineOf(c.deptName || (c.org && c.org.top) || '') || c.line;
    if ((!c.clusters || !c.clusters.length) && PP && PP.lineClusters && c.line)
      c.clusters = (PP.lineClusters(c.line) || []).slice();
    if (c.areas && c.areas.length)
      c.areas = c.areas.map(function (x) {
        return String(x).replace(/^分管/, '');
      }).filter(Boolean);
    var duty = '';
    if (c.areas && c.areas.length) duty = c.areas.join('、');
    else if (PP && PP.dutyText) {
      try {
        duty = PP.dutyText({ seed: s && s.seed, lv: c.lv, post: c }, c) || '';
      } catch (e) { duty = ''; }
    }
    if (duty && (!c.areas || !c.areas.length))
      c.areas = duty.split('、').map(function (x) {
        return x.replace(/^分管/, '');
      }).filter(Boolean);
    c.portfolio = (duty || '').replace(/^分管/, '');
    c.dutyText = c.portfolio;
    return c;
  };
  /* 候选池展示序：按所在地/层级/机关/职务稳定排序，不按内部含量
   * 降序泄漏岗位好坏——好坏由玩家自己判断。 */
  OF.candidateOrder = function (a, b) {
    var BAND = { town: 0, county: 1, city: 2, province: 3, central: 4 };
    function key(c) {
      return [BAND[c.band] != null ? BAND[c.band] : 9,
        c.prov || '', c.city || '', c.county || '', c.town || '',
        c.deptName || (c.org && c.org.top) || '', c.title || '',
        c.seat || ''].join('|');
    }
    var ka = key(a), kb = key(b);
    return ka < kb ? -1 : ka > kb ? 1 : 0;
  };

  /* 党委主官 → 同级政府主官 的烂活拦截（2026-11-25 #295 用户红线）。
   * 书记（委员会书记/主席）与市长/县长/省长/镇长同 band 同 lv 同为 chief，
   * 但机关不同（委员会 vs 人民政府），sameAsCur 不拦，重用/轮岗池的 gov 席
   * 按 titleAt(band,lv) 生成政府主官，于是出现「市委书记重用去当市长」——
   * 现实中书记是本级最高党务主官，平调去当政府主官是降含金量的烂活。
   * 判定：来源是党委口 chief（书记/主席）且候选是同 band 同 lv 的政府主官
   * （GOV_CHIEF）→ 拦截。反向（市长→书记）是正常重用路径，不拦。 */
  OF.chiefToGovChief = function (s, c) {
    if (!s || !s.post || !c) return false;
    var p = s.post;
    if ((p.sys || '') !== 'party') return false;
    if ((p.kind || '') !== 'chief') return false;
    if (!/^(?:书记|主席)$/.test(String(p.title || ''))) return false;
    if (!ST.cfg.posts.GOV_CHIEF.test(String(c.title || ''))) return false;
    if (c.band !== p.band) return false;
    if ((c.lv || 0) !== (s.lv || 0)) return false;
    return true;
  };

  /* 来源座位识别（审计 P1：来源座位路径表）——同职级不同座位，
   * 晋升/平级去向完全不同：县长以副市长为主、县委书记常委口更重、
   * 部委处长以部内晋升为主、省委书记进中央席。 */
  OF.sourceSeat = function (s) {
    var p = (s && s.post) || {}, C = ST.cfg.posts;
    var band = p.band || 'county', title = String(p.title || '');
    var sys = OF.srcSys(s);
    var isGovChief = !!(C.GOV_CHIEF && C.GOV_CHIEF.test(title));
    var isPartyChief = sys === 'party' && title === '书记' &&
      C.isCommitteeOrgan && C.isCommitteeOrgan(p);
    if ((band === 'county' || band === 'city') && p.kind === 'chief' &&
        (isGovChief || isPartyChief))
      return { key: band + (isPartyChief ? 'Sec' : 'Mayor'), band: band,
        party: isPartyChief, chief: true };
    if (band === 'province' && p.kind === 'chief' && (isGovChief || isPartyChief))
      return { key: isPartyChief ? 'provSec' : 'provMayor', band: band,
        party: isPartyChief, chief: true };
    if (band === 'central' && (p.kind === 'inner' || p.kind === 'deputy') &&
        (s.lv || 0) >= 5 && (s.lv || 0) <= 6)
      return { key: 'ministryDivision', band: band, party: false, chief: false };
    return null;
  };

  /* 择岗理由按来源座位→目标座位写，不再全是「按目标职级任职」 */
  OF.reasonFor = function (s, c, type) {
    var p = (s && s.post) || {};
    var src = (p.deptName || '') + (p.title || '现职');
    var dst = (c.deptName || '') + (c.title || '');
    if (c.highConfig)
      return c.highConfig.seat === 'standing'
        ? '常委席空缺考察胜出，入常并兼任下级书记'
        : '政府副职兼下级书记，统筹属地与分管领域';
    if (type === 'promote') {
      if ((c.lv || 0) <= 1) return '职级晋升，仍在本机关履职';
      if (c.internal) return '本机关内部晋升，业务延续';
      return src + '任满考察通过，提任' + dst;
    }
    if (type === 'reuse') {
      if (c.title === p.title && (c.county !== p.county || c.city !== p.city))
        return '异地交流任职，换地区历练';
      return '平级调整到更重要岗位：' + dst;
    }
    if (type === 'rotate') {
      if (c.title === p.title && (c.county !== p.county || c.city !== p.city))
        return '异地交流轮岗';
      return '交流轮岗到' + dst + '，拓宽履历';
    }
    if (type === 'idle') return '转任闲职安置';
    if (type === 'demote') return '按处分/考核决定降级任职';
    return c.transitionReason || '按任职条件安排';
  };

  /* tag 真实化：tag 必须与候选实际座位一致，不许异地同职标
   * 「进入常委会/转任要害部门」造假。 */
  OF.truthfulTag = function (s, c, type) {
    var p = (s && s.post) || {}, tag = c.tag || '';
    var sameTitleAlien = c.title === p.title &&
      (c.county !== p.county || c.city !== p.city || c.prov !== p.prov);
    if (sameTitleAlien && type !== 'promote') return '异地交流任职';
    if (/进入.*常委会/.test(tag) && !c.standing && !c.highConfig) return '转任系统口';
    if (/转任要害部门/.test(tag) && (c.core || 0) < 0.85) return '平级调整';
    if (/升任常务副职/.test(tag) && c.kind !== 'exec') return '平级调整';
    return tag;
  };

  function pickCore(rng) {
    var r = rng.next(), acc = 0;
    for (var i = 0; i < CORES.length; i++) {
      acc += CORE_W[i];
      if (r <= acc) return CORES[i];
    }
    return CORES[CORES.length - 1];
  }

  function pickWeighted(rng, items) {
    var tot = 0, i;
    for (i = 0; i < items.length; i++) tot += (items[i].w || 0);
    var r = rng.next() * tot;
    for (i = 0; i < items.length; i++) { r -= (items[i].w || 0); if (r <= 0) return items[i]; }
    return items[items.length - 1];
  }

  /* 系统机关岗位（党委/人大/法检监/纪委）按真实建制阶梯生成（P.sysPosts）：
   * dept 为机关短名（「县委组织部」「市委政策研究室」）。返回 null 表示该 (band, lv)
   * 下此机关无对应系统岗位——调用方据此改走政府阶梯或换岗，避免出现
   * 「县委组织部副县长」「市委政策研究室副局长」这类政府职务名污染系统机关。 */
  function sysOrgCandidate(s, rng, o) {
    var PP = ST.svc.postpath;
    var C = ST.cfg.posts;
    var sys = C.postSys ? C.postSys({ deptName: o.dept }) : 'gov';
    if (sys === 'gov' || sys === 'police') return null;
    var entries = PP.sysPostsOfDept(o.band, o.lv, o.dept);
    if (!entries.length) return null;
    var e = rng.pick(entries);
    return PP.sysCandidate(s, rng, {
      band: o.band, lv: o.lv, entry: e, core: o.core, circle: o.circle, tag: o.tag,
      /* coreOverride 透传：闲职（明升暗降）显式低 core 经此传给 sysCandidate（#304） */
      coreOverride: o.coreOverride
    });
  }

  /* --------------------------------------------------------------------------
   * 系统口候选（委员会 / 民代会 / 法检监 / 纪委）
   * ----------------------------------------------------------------------------
   * 用户 2026-11-08 裁定：这些岗位在主路径（晋升、轮岗）里也要出现，不能整局只在
   * 政府与公安两个口子里打转。权重按现实分量排：党委最重、民代会次之，
   * 法院/检察院再次，监察委员会与纪委因其正职多由纪委书记、政法委书记兼任而略低。
   * 岗位本身由 P.sysPosts 按「层级 × 建制职级」给出，故与 6.5 规则①（严格高一职级）
   * 天然吻合——命中哪一层级哪一职级，就是那个职级的合法岗位。
   * ------------------------------------------------------------------------ */
  /* --------------------------------------------------------------------------
   * 四大口（用户 2026-11-08 口径）：政府 60 / 委员会 20 / 民代会 8 / 法检 12
   * ----------------------------------------------------------------------------
   * 委员会口含纪律检查委员会与监察委员会（合署办公）；公安属政府组成部门，算政府口。
   * 三个候选池（晋升、重用、轮岗）都按这张表分口，池子大小见 OF.CAP。
   * SYS_W 只管口内各系统之间的相对权重，不影响口与口的比例。
   * ------------------------------------------------------------------------ */
  var SYS_W = {
    party: 1.00, peoplecongress: 0.70, court: 0.45,
    procuratorate: 0.45, supervisory: 0.30, disc: 0.40
  };
  function POOL_W() {
    return (ST.cfg.posts && ST.cfg.posts.POOL_W) ||
      { gov: 0.50, party: 0.30, npc: 0.08, legal: 0.12 };
  }
  function clsOf(sys) {
    var P = ST.cfg.posts;
    return (P && P.poolClass) ? P.poolClass(sys) : 'gov';
  }
  /* 池子规模（用户 2026-11-08：晋升 8 岗、重用 6 岗、轮岗 4 岗；
   * 2026-11-09 补定：闲职 2、降级 1——降级也是调动，玩家择 1 岗）。
   * 2026-12-08：数值统一取自 move.slots（单一真源），不再在这里另写一份。 */
  var MS = (ST.cfg.move && ST.cfg.move.slots) || {};
  OF.CAP = {
    promote: MS.promote || 8, reuse: MS.reuse || 6, rotate: MS.rotate || 4,
    idle: MS.promoteIdle || 2, demote: MS.demote || 1
  };

  /* --------------------------------------------------------------------------
   * 调动岗位的来源口亲和（2026-11-16 用户：跨系统流动要贴合现实）
   * ----------------------------------------------------------------------------
   * 现实干部管理里，跨系统交流不是均匀随机：
   *   · 政法口（公安/法检/司法行政/政法委/纪检监察）干部以**系统内交流**为主
   *     （公检法重要岗位异地交流轮岗是明文制度），跨到发改、财政、民政这类
   *     政府部门的基本都先有地方主官/班子成员经历，直接跨的很少；
   *   · 党委口干部跨政府口较常见（组织/宣传干部转任政府要职），法检方向少；
   *   · 民代会与党委、政府之间是常规交流通道；
   *   · 政府口部门间交流最自由，但「科长直接进常委会」也只是少数。
   * 落地三件事：
   *   ① 五口配额按来源口动态化（poolWFor），系统内目标口加权；
   *   ② 政法来源的政府口候选钉政法系统部门池（lawDeptPool），任过政府
   *      主官/班子成员才按小概率放开全部门；
   *   ③ 「进常委会」的党委部门正职（组织部/宣传部/统战部/政法委员会/秘书长，
   *      standing=true）对未进过班子的来源按 15% 低频保留（sysPool 内）。
   * ------------------------------------------------------------------------ */
  function postDeptName(p) {
    return (p && (p.deptName || (p.org && (p.org.top || p.org.deptName)))) || '';
  }
  /* 来源岗位的系统归属（post.sys 优先，缺失按机关名现算） */
  OF.srcSys = function (s) {
    var p = (s && s.post) || {}, C = ST.cfg.posts;
    return p.sys || (C.postSys ? C.postSys({ title: p.title, deptName: postDeptName(p) }) : 'gov');
  };
  /* 来源是否政法口：公安/法院/检察院/监察委员会/纪委 + 司法行政 + 政法委（政法委员会） */
  OF.isLawSrc = function (s) {
    var sys = OF.srcSys(s);
    if (sys === 'police' || sys === 'court' || sys === 'procuratorate' ||
        sys === 'supervisory' || sys === 'disc') return true;
    return /司法局|司法厅|司法部|政法部|政法委员会|政法委/.test(postDeptName(s && s.post));
  };
  /* 来源细分：police（公安）/ legal（法检）/ disc（纪监）/ zhengwei（政法委）/ party / npc / gov */
  OF.srcClass = function (s) {
    var sys = OF.srcSys(s);
    if (sys === 'police') return 'police';
    if (sys === 'court' || sys === 'procuratorate') return 'legal';
    if (sys === 'disc' || sys === 'supervisory') return 'disc';
    /* 政法委（政法委员会）单列：政法口内跨系统流动的专门通道（2026-11-22 用户裁定）——
     * 政法委与公检法同属政法口，相互流动是现实常规路径，与组织/宣传/统战等党委部门区分 */
    if (sys === 'party' && /政法委员会|政法部/.test(postDeptName(s && s.post))) return 'zhengwei';
    if (sys === 'party') return 'party';
    if (sys === 'peoplecongress') return 'npc';
    /* 司法局/政法委归政法口，按最贴近的子口处理 */
    if (OF.isLawSrc(s)) return 'police';
    return 'gov';
  };
  /* 职位细分 → 五口配额，复用 F2.1 单一映射。 */
  OF.poolKeyOf = function (sys) {
    return ST.cfg.posts.poolClass(sys);
  };
  /* 任过一级政府主官或政府班子成员（县长/镇长正职、副县长等副职都算——
   * 现实里副县长转任财政局长等政府部门正职是常规路径）。当前岗 + postHis。 */
  OF.hadGovBoardExp = function (s) {
    var C = ST.cfg.posts;
    if (!C || !C.GOV_CHIEF) return false;
    /* 班子经历含常委：政法委书记是常委（与专职副书记同属班子），
     * 进过班子即可出政法口（2026-12-30 wang 纠正）。 */
    function boardTitle(t, p) {
      return C.GOV_CHIEF.test(t) || C.GOV_DEPUTY.test(t) ||
        (p && (p.standing || p.highConfig)) ||
        /政法委员会书记|政法委书记|专职副书记/.test(t);
    }
    var t0 = (s && s.post && s.post.title) || '';
    if (boardTitle(t0, s && s.post)) return true;
    var h = (s && s.postHis) || [];
    for (var i = 0; i < h.length; i++) {
      if (boardTitle(h[i].title || '', h[i])) return true;
    }
    return false;
  };
  /* 按来源口的五口配额（gov/party/legal/disc/npc，真源 F2.1；2026-12-06 批次2
   * 拆出 disc 口）。数字是贴合现实的方向性设计值：系统内目标口加重、跨系统压低。
   * 相对旧四口表，每行只从 party/legal 切一小份给 disc（纪委+监察委员会单列），
   * 其余键保持原值，尽量少扰动既有候选分布；每行总和仍与旧表一致。
   * 政府来源 legal 0.04（2026-11-18 用户：政府口一般不轻易跨法检——法检领导
   * 需司法职业资格，政府局长平调法检是罕见安排，不再强制保席）。
   *
   * 政法口内跨系统通道（2026-11-22 用户裁定）：政法委（政法委员会）与公检法
   * 同属政法口，相互流动是现实常规路径——
   *   · 政法委来源单列 zhengwei：party 口为主（本系统），legal 0.20
   *     （政法委干部转公检法是常规安排），disc 0.07（转纪委亦常见）；
   *   · 公检法来源（police/legal）的 party/disc 保留：公安/法检干部转任
   *     政法委书记/副书记或纪委副书记是现实常见路径。 */
  /* 2026-12-15 用户口径：民大岗位只作退休前落点——晋升/重用/轮岗三池
   * 剔除 npc 口（npc 权重归 0，poolWFor 过滤零权键，三池共用一处生效）。
   * 民大岗位只出现在边缘化平调、退休安置、健康差安置与「明升暗降」
   * 闲职落点（idle 池不走 poolWFor，不受影响）。npc 来源行同样归 0：
   * 民大任职者的晋升/重用/轮岗候选也只出其他口岗位。 */
  var SRC_POOL_W = {
    gov:      { gov: 0.50, party: 0.25, npc: 0, legal: 0.04, disc: 0.05 },
    party:   { gov: 0.35, party: 0.38, npc: 0, legal: 0.15, disc: 0.07 },
    zhengwei: { gov: 0.30, party: 0.38, npc: 0, legal: 0.20, disc: 0.07 },
    npc:      { gov: 0.35, party: 0.25, npc: 0, legal: 0.15, disc: 0.05 },
    police:  { gov: 0.35, party: 0.15, npc: 0, legal: 0.35, disc: 0.10 },
    legal:   { gov: 0.15, party: 0.15, npc: 0, legal: 0.55, disc: 0.10 },
    disc:     { gov: 0.10, party: 0.45, npc: 0, legal: 0.10, disc: 0.30 }
  };
  OF.poolWFor = function (s) {
    var W = Object.assign({}, SRC_POOL_W[OF.srcClass(s)] || SRC_POOL_W.gov);
    /* 2026-12-30 wang 定：政法体系优先政法内择岗、其次委员会
     * 系统，不用部门白名单限制；没进过班子时政府口权重压低，
     * 进过班子（公安正职高配/政法委书记/司法晋升兼公安局长等）
     * 即可出政法口，政府口权重恢复。 */
    if (OF.isLawSrc(s) && !OF.hadGovBoardExp(s)) W.gov = Math.min(W.gov, 0.05);
    /* 零权键过滤：quota 的余额抽取对 r=0 键存在空区间边界（rng.next() 恰为
     * 边界值时可能硬命中零权岗，先例见 sysPool 地方主任占位项注释），
     * 直接从键集中剔除最稳妥。三池共用本函数，一处改动全覆盖。 */
    var out = {};
    Object.keys(W).forEach(function (k) { if (W[k] > 0) out[k] = W[k]; });
    return out;
  };
  /* 政法来源政府口部门池：不设白名单限制（2026-12-30 wang 定），
   * 优先顺序靠 poolWFor 权重实现，此处返回全部门池。 */
  OF.lawDeptPool = function (band, cls) {
    return OF.bandDeptPool(band);
  };

  /* 绑定岗位的法定格位（2026-11-18 用户纠错：公安局长与政府副职绑定——
   * GRADE_SPEC.REQUIRES.police.county = 副县长兼公安局局长 lv4；县委常委兼
   * 组织/宣传/统战/政法委书记也是 lv4）。来源职级低于该格位时，重用/轮岗池
   * 不得把该机关的 chief 岗塞进候选——lv3 县局局长重用出「县公安局局长」
   * 是越级任命硬伤。无绑定前置的机关返回 0（恒放行）。 */
  OF.boundLv = function (band, deptName, sys) {
    var P = ST.cfg.posts;
    if (!P || !P.boundReqOf) return 0;
    var req = P.boundReqOf({ band: band, kind: 'chief', sys: sys, deptName: deptName });
    return req ? (req.lv || 0) : 0;
  };
  /* 按来源职级过滤部门池：剔掉「chief 岗绑定格位 > 来源职级」的机关。
   * 单一真源在 P.deptPoolFit（candidate 的全部门池兜底也走同一过滤）。 */
  OF.deptPoolFit = function (band, pool, lv) {
    var P = ST.cfg.posts;
    if (P && P.deptPoolFit) return P.deptPoolFit(band, pool, lv);
    return (pool || []).filter(function (d) { return OF.boundLv(band, d) <= lv; });
  };

  /* 部门名归一化「线根」（2026-11-16 用户：调动维度要有条线之间）：
   * 剥离辖区/党委前缀与局/厅/委员会/部等建制后缀，得到可跨层级比较的根。
   *  '随云县公安局'→'公安'，'省公安厅'→'公安'，'随云县委组织部'→'组织'，
   *  '随云县发展改革委员会'→'发展改革'，'随云县人民政府'→'人民政府'（无匹配）。
   * post 提供真实辖区名（随云县/潮阳市等）用于先剥地名；列表里的短名
   * （县公安局/省公安厅）再剥通用行政前缀。 */
  OF.deptRoot = function (name, post) {
    var n = String(name || '');
    if (post) ['prov', 'city', 'county', 'town'].forEach(function (k) {
      if (post[k]) n = n.split(post[k]).join('');
    });
    n = n.replace(/^(?:省|市|县|区|旗|镇|乡|盟|自治州|自治县|委)+/, '');
    n = n.replace(/(?:局|厅|委员会|办公室|部|办|所|中心|总队|支队|大队)+$/, '');
    return n.length >= 2 ? n : '';
  };
  /* 两根是否同线：全等，或一方（≥3字）包含另一方（自然资源 ⊂ 自然资源和规划） */
  OF.deptLineMatch = function (a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    if (a.length >= 3 && b.indexOf(a) >= 0) return true;
    if (b.length >= 3 && a.indexOf(b) >= 0) return true;
    return false;
  };
  /* 某层级的政府部门短名全表（county/city/province），national 用 orgs.ministry。
   * 党委部门不进政府表（组织/宣传等走系统口 sysPool）。 */
  OF.bandDeptPool = function (band) {
    var CT = ST.content || {};
    return band === 'central' ? ((CT.orgs && CT.orgs.ministry) || [])
      : (typeof CT.deptOf === 'function' ? (CT.deptOf(band) || []) : []);
  };

  /* 流动池的层级（band）按**来源干部管理权限**锁（2026-12-12 晋升链路审计 A2）。
   * BAND_POOL 回答的是「这个职级全国有哪些层级设岗」，不是「这个干部能流到哪」——
   * 直接拿它当候选 band 配额，会让县乡科员/二主重用出省、部委二主下县乡。
   * 现实口径：科员/四主/二主职级晋升不跨科室，科级流动锁本级管理域
   * （县乡岗锁县、市直岗锁市、省直岗锁省、部委岗锁部）；处级锁市（县域内统筹）；
   * 厅级锁省（跨省交流是中组部组织的少数动作，不进常规池）；副省部以上（lv9+）
   * 中管，全国流动。lv7-8 保留 BAND_POOL（省管为主 + 少量中管，副厅长提部委
   * 司长等现实存在）。 */
  /* 中央/省直条线干部正式交流到地方（2026-12-20 wang 裁定：不要挂职）。
   * 处级（副处 lv5）以上才打开下行通道；科级及以下仍锁本级管理域，
   * 乡镇科员上行到省/中央继续由下方原锁拦截。重复 band 是候选权重：
   * 能落地方班子的层级（县 lv5/6、市 lv7/8）权重高，只落地方部门
   * 局长的层级（市 lv6、省 lv8）权重低但保留。部委处长到县委书记/
   * 县长是同职级正式任职，不按 band 数机械判成跨三级。 */
  OF.downExchange = function (s, lv) {
    var src = (s.post && s.post.band) || 'county';
    var srcLv = (s && typeof s.lv === 'number') ? s.lv : lv;
    if ((src !== 'central' && src !== 'province') || srcLv < 5 || lv < 5 || lv > 8)
      return null;
    var bands = src === 'central'
      ? (lv === 5 ? ['central', 'central', 'central', 'province', 'county', 'county', 'city']
        : lv === 6 ? ['central', 'central', 'central', 'province', 'county', 'county', 'city']
        : lv === 7 ? ['central', 'central', 'central', 'central', 'province', 'city']
        : ['central', 'central', 'province', 'city', 'city'])
      : (lv === 5 ? ['province', 'province', 'province', 'county', 'county', 'city']
        : lv === 6 ? ['province', 'province', 'province', 'county', 'county', 'city']
        : lv === 7 ? ['province', 'province', 'province', 'province', 'city', 'central']
        : ['province', 'province', 'city', 'city', 'central', 'central']);
    var rank = { town: 0, county: 1, city: 2, province: 3, central: 4 };
    return { srcBand: src, srcLv: srcLv, targetLv: lv, bands: bands,
      localBands: bands.filter(function (b, i) {
        return rank[b] < rank[src] && bands.indexOf(b) === i;
      }) };
  };
  OF.moveBands = function (s, lv) {
    var PP = ST.svc.postpath;
    var src = (s.post && s.post.band) || 'county';
    if (lv >= 9) return PP.bandPool(lv);            /* 中管：全国 */
    var down = OF.downExchange(s, lv);
    if (down) return down.bands.slice();
    if (src === 'central') return ['central'];      /* 部委科级及以下不出部委 */
    if (lv <= 2) return [src];                      /* 科员/四主/二主锁本级管理域 */
    if (lv <= 4) {
      /* 科级（副科/正科）：县乡岗锁县，市直/省直岗锁本级 */
      return (src === 'county' || src === 'town') ? ['county', 'town'] : [src];
    }
    if (lv <= 6) {
      /* 处级：市管——县乡与市直岗在市域内统筹；省直来源已由正式交流通道处理 */
      if (src === 'county' || src === 'town' || src === 'city') return ['county', 'city'];
      return [src];
    }
    return PP.bandPool(lv);                          /* lv7-8 厅级：省管 + 少量中管 */
  };

  /* 某层级上与 srcDeptName 同线的部门短名池（上移席的同线偏好池）。
   * 用户 2026-11-16：晋升不限于同业务的科室/厅局——本池只作偏好，
   * 不作硬性限定。 */
  OF.lineDeptPool = function (band, srcDeptName, post) {
    var root = OF.deptRoot(srcDeptName, post);
    if (!root) return [];
    var out = [];
    OF.bandDeptPool(band).forEach(function (d) {
      var r = OF.deptRoot(d);
      if (r && OF.deptLineMatch(r, root)) out.push(d);
    });
    return out;
  };

  /* 按五口比例把 n 个席位分下去：先取整，余额按小数部分做无放回加权抽
   * （最大余额法），长期比例精确等于 W，不会像「逐席独立掷」那样
   * 被保底逻辑拉偏，也不会出现整批全是政府口。W 缺省用全局 POOL_W。
   * Wboost（2026-11-22 用户口径）：某系统口**连续多批缺席**时临时抬高其权重，
   * 让久未出现的口在本批有机会冒头——但只「抬概率」不「强制占位」，
   * 偶尔缺席仍是自然分布（用户「各个系统都有机会从事，不是强制」）。
   * 久缺计数由 OF.trackSysPity 在成池后维护，本函数只读不算，不碰 rng 流，
   * 回归测试的确定性锚不受影响。 */
  OF.quota = function (n, rng, W, Wboost) {
    W = W || POOL_W();
    /* 生效权重 = 基础权重 × 久缺抬升（缺省 1，即不抬升）。 */
    var Weff = {};
    Object.keys(W).forEach(function (k) {
      Weff[k] = (W[k] || 0) * (Wboost && Wboost[k] ? Wboost[k] : 1);
    });
    var weightTotal = Object.keys(Weff).reduce(function (total, k) { return total + Weff[k]; }, 0) || 1;
    var keys = Object.keys(Weff), base = {}, rem = [], sum = 0;
    keys.forEach(function (k) {
      var exact = Weff[k] / weightTotal * n;
      base[k] = Math.floor(exact + 1e-9);
      rem.push({ k: k, r: exact - base[k] });
      sum += base[k];
    });
    var left = n - sum, guard = 0;
    while (left > 0 && rem.length && guard++ < 32) {
      var tot = 0;
      rem.forEach(function (x) { tot += x.r; });
      if (tot <= 0) { base[rem[0].k]++; left--; continue; }
      var r = rng.next() * tot, idx = 0;
      for (; idx < rem.length - 1; idx++) { r -= rem[idx].r; if (r <= 0) break; }
      base[rem[idx].k]++;
      rem.splice(idx, 1);
      left--;
    }
    return base;
  };

  /* 久缺保底（2026-11-22 用户口径「各个系统都有机会从事，不是强制」）：
   * 每个系统口（gov/party/legal/disc/npc，F2.1 五口）记录**连续未进池**的批次数。成池后调用，
   * 实际出现的口清零，缺席的口 +1。下一次成池前据此算权重抬升：连续缺席达
   * PITY_START 批后开始抬，每多缺席一批再抬一档，封顶 PITY_CAP 倍。
   * 效果——小权重口（如 8% 的民大）大多数批次按自然分布出现（约半数批次有），
   * 只有**连着五六批都没影**时才被强制拉回来，既不消失也不每批强行占位。
   * 纯计数、不碰 rng，回归测试确定性不受影响；状态不存在时（探针直调 build）
   * 退化为不抬升（自然分布）。 */
  var PITY_START = 3, PITY_STEP = 0.5, PITY_CAP = 3;
  OF.sysPityOf = function (s) {
    return (s && s._sysPity) || null;
  };
  OF.boostForPity = function (s, W) {
    var p = OF.sysPityOf(s), out = {};
    if (!p) return out;
    Object.keys(W || {}).forEach(function (k) {
      var miss = p[k] || 0;
      if (miss >= PITY_START) {
        out[k] = Math.min(PITY_CAP, 1 + (miss - PITY_START + 1) * PITY_STEP);
      }
    });
    return out;
  };
  /* 成池后：按本批**实际出现**的系统口更新久缺计数。sysList 为本批候选的
   * 系统口集合（如 {'gov','party'}），未出现的口累加，出现的清零。 */
  OF.trackSysPity = function (s, sysList) {
    if (!s) return;
    var p = (s._sysPity = s._sysPity || {});
    ['gov', 'party', 'legal', 'disc', 'npc'].forEach(function (k) {
      if (sysList && sysList[k]) p[k] = 0;
      else p[k] = (p[k] || 0) + 1;
    });
  };

  /* 该职级在各层级上的系统口岗位全表（bandPool 的重复项自带层级权重）。
   * cls 给定时只留该口的岗位（gov 口不走这里，走 PP.candidate）。 */
  /* 党委班子正副职称谓（书记/副书记，中央层为主席/副主席）。
   * 这些岗位本身就是常委会成员岗位（orgMembership.committee=true）。 */
  var BOARD_TITLE = /^(?:书记|副书记|主席|副主席)$/;

  /* 候选是否带「常委会身份」（入常岗，2026-11-16 用户：常委各系统都有，
   * 按身份取岗、不按来源系统设卡）：党委常委兼部门正职（standing）、
   * 委员会本身的书记/副书记（党委口）、纪委书记（纪委正职入常；副书记
   * 不入常，不在此列）。人大/法检监按建制不入常（orgMembership 口径）。 */
  OF.isCmtPoolEntry = function (p) {
    if (!p) return false;
    if (p.standing) return true;
    if (p.sys === 'party' && BOARD_TITLE.test(p.title || '')) return true;
    if (p.sys === 'disc' && p.title === '书记') return true;
    return false;
  };

  /* 闲职判定：政策研究室、人大各工委/主席团办、文史/参事类——
   * 这些岗位是「退居二线/明升暗降」的落点（idle 池专用），不该在
   * 晋升/重用这类「更重要平台」的池子里反复出现（用户 2026-11-20）。 */
  function isIdleDept(dept) {
    return /政策研究室|法制工作委员会|主席团办公室|文史|参事/.test(String(dept || ''));
  }
  OF.isIdlePost = function (post) {
    /* 2026-12-15 用户裁定：副国级（lv11）及以上不存在闲职——lv11 全国民大
     * 常委会副主任（副国级）、lv12 常委会主任（正国级）是实职建制，不判
     * 闲职、不算边缘化；lv10 及以下的地方民大副主任仍按闲职口径。 */
    if (!post || (post.lv || 0) >= 11) return false;
    return post.sys === 'peoplecongress' || isIdleDept(post.dept || post.deptName);
  };
  OF.sysPool = function (s, lv, cls, opts) {
    var PP = ST.svc.postpath, C = ST.cfg.posts;
    if (!C.sysPosts) return [];
    /* 入常门槛（现实干部管理惯例，2026-11-14 用户提示按现实核实）：副市长直接
     * 重用为市委副书记现实罕见——一般先「入常」（进班子任常委兼部门正职、
     * 升任常务副职、转任纪委书记等），再提副书记/书记。故来源未入常
     * （orgMembership.committee=false）时，党委班子正副职不进候选池；
     * 党委工作部门正职（组织部长/政法委书记等）本身就是入常路径，不受此限。
     * 覆盖晋升/重用/轮岗三池（都经 sysOffer→sysPool 取岗）。 */
    var srcCmt = !!(s && s.post && ST.svc.appoint && ST.svc.appoint.orgMembership &&
      ST.svc.appoint.orgMembership(null, s.post).committee);
    /* 「进常委会」低频（2026-11-16 用户：科长直接进常委的也有，但很少）：
     * 来源未进班子（srcCmt）且不是政府班子成员（副县长转任常委是常规路径，
     * 不降频）时，standing 的党委部门正职（组织/宣传/统战/政法委书记、秘书长）
     * 按 10% 保留（2026-11-22 从 15% 下调：party 口配额 20%→30% 后同门多出
     * 站立岗，15% 会把「未入常局长直进常委」顶到 26%，贴住 25% 红线；10% 与
     * 新配额脱钩，恢复「低频」本意）。用独立子流掷骰（同岗同骰，不扰动主候选流）。
     *
     * 政法口来源例外（2026-11-22 用户裁定：政法口内跨系统是常规路径）：
     * 公检法/政法委干部转任政法委书记（standing 岗）是现实常见安排
     * （公安局长转政法委书记尤为普遍），对政法口来源把 standing 低频提到 30%，
     * 与「低频」本意不冲突——政法口来源本身是少数，且这正是专门通道的落地。 */
    var srcBoard = !!(s && s.post && C.GOV_CHIEF &&
      (C.GOV_CHIEF.test(s.post.title || '') || C.GOV_DEPUTY.test(s.post.title || '')));
    var srcLawCls = OF.isLawSrc(s) ? OF.srcClass(s) : null;
    var standGateP = srcLawCls ? 0.30 : 0.10;
    var out = [], seen = {};
    PP.bandPool(lv).forEach(function (b) {
      var ps = C.sysPosts(b, lv);
      for (var i = 0; i < ps.length; i++) {
        var e = ps[i];
        if (cls && clsOf(e.sys) !== cls) continue;
        /* BOARD_TITLE 拦截「党委班子正副职」（书记/副书记/主席/副主席）——未入常来源
         * 不能直接当委员会正副职。但政法委书记（2026-11-22 改建制称谓后 title 也是
         * 「书记」）是党委工作部门正职、standing=true，本身就是入常路径，不应被此闸
         * 拦死——否则永远走不到下面的 standing 低频闸门，政法口转政法委书记的专门
         * 通道会被彻底堵死。故加 !e.standing 豁免：standing=true 的党委工作部门正职
         * 放行到 standing 闸门，委员会正副职与政法委副书记（standing=false）仍拦截。 */
        /* 正式交流下地方的班子席位本身就是入常任命：部委/省厅处长到
         * 县委书记、县委常委、市委常委不要求先在本系统入常，否则
         * wang 批准的条线→地方通道会被入常门槛整体堵死。只豁免
         * 来源层级以下的地方班子岗，不放宽同级/上行书记席。 */
        var downTeam = !!(opts && opts.downExchange && opts.srcBand &&
          (C.BAND_RANK[b] || 0) < (C.BAND_RANK[opts.srcBand] || 0) &&
          (e.standing || (BOARD_TITLE.test(e.title) && C.isCommitteeOrgan && C.isCommitteeOrgan(e)) ||
           e.sys === 'disc' && e.title === '书记' ||
           C.GOV_CHIEF.test(e.title) || C.GOV_DEPUTY.test(e.title)));
        if (!downTeam && !srcCmt && e.sys === 'party' && BOARD_TITLE.test(e.title) && !e.standing) continue;
        if (!downTeam && !srcCmt && !srcBoard && e.standing && e.sys === 'party') {
          var gRng = ST.svc.rng.at((s.seed != null ? s.seed : 1) ^ 0x51b7, 'standing-gate|' + b + '|' + e.dept + '|' + e.title + '|' + (s._offerSeq || 0));
          if (gRng.next() >= standGateP) continue;
        }
        var k = [b,e.sys,e.dept,e.title,e.unit,e.seat].join('|');
        if (seen[k]) continue;
        seen[k] = 1;
        out.push(Object.assign({}, e, { w: SYS_W[e.sys] || 0.30 }));
      }
    });
    /* 地方党委主官兼任本级民大常委会主任（用户 2026-11-19：现实省委书记兼省人大
     * 主任）。sysPosts 在县/市/省三级把「书记」与「人大主任」列成两个独立岗，
     * 同批候选里双双出现等于同一顶帽子拆开卖。书记岗的头衔已自带兼任
     * （postpath.fullTitle 的 congress 段），这里去掉同层级独立主任席。
     * 中央层不在此列（全国民大主任由政议局常委兼，非地方书记兼任）。 */
    /* 地方民大常委会主任一律不单独出候选（2026-11-19/20 用户两次裁定）：
     * 地方主任由本级委员会书记兼任，是同一顶帽子的两种表述；书记岗的
     * fullTitle 已自带 congress 段。sysPosts 仍保留主任岗供文书/建制使用，
     * 但候选池永远剔除——旧逻辑只在「同批恰好有书记岗」时剔除，bandPool
     * 未覆盖该 band 时主任就会单独漏出。中央层不剔除（全国民大主任另由
     * 政议局常委兼任，不属地方书记兼任口径）。 */
    /* 不改池长度、只把权重归零——promote 判定依赖 sysPool 的池大小与 rng 流，
     * 物理剔除会让闲职健康回升者的晋升掷骰错位（effecttest 守护）。 */
    out.forEach(function (p) {
      var isLocalCongress = p.band !== 'central' && p.sys === 'peoplecongress' &&
        p.kind === 'chief' && (p.title === '主任' || p.title === '主席');
      if (isLocalCongress) {
        /* 不物理删（池大小与 rng 流是晋升判定的依赖，见上），也不把 w 归零
         * （全零权池时 pickWeighted 的 r=0 会硬返回这个零权岗，实测每个 seed
         * 都漏出主任/主席——用户 2026-11-22 截图）。改为占位项：保留 w 参与抽签、
         * 打 vacant 标记，sysOffer 抽中后改走同池合法岗（见 sysOffer）。 */
        p.w = SYS_W.peoplecongress || 0.70;
        p.vacant = true;
      }
    });
    return out;
  };

  OF.sysOffer = function (s, rng, o) {
    var PP = ST.svc.postpath;
    var pool = OF.sysPool(s, o.lv, o.cls,
      o.downExchange ? { downExchange: true, srcBand: o.srcBand } : null);
    /* 晋升/重用/轮岗是「更重要平台」，闲职部门（政策研究室/人大工委）
     * 只留给 idle 明升暗降池——用户 2026-11-20：晋升重用老出闲职不合理。 */
    if (o.excludeIdle) {
      pool = pool.filter(function (p) { return !OF.isIdlePost(p); });
    }
    if (o.sysList) {
      pool = pool.filter(function (p) { return o.sysList.indexOf(p.sys) >= 0; });
    }
    /* 高层级下地方：按系统口分别允许（用户 2026-11-22 现实口径修正）：
     *   gov/公安  → 政府正副职 + 派出所所长/副职兼公安局长（剔部门局长）
     *   party     → 书记/副书记/常委 + 政府副职（常委不是唯一去向）
     *   disc      → 下级纪委书记
     *   法检      → 法院/检察院正副职（省高院→基层副院长/副检察长常见）
     *   npc       → 现实无「人大→地方」常规路径（多为地方→人大），全部剔除
     * 过滤后仍有岗才生效；某口下地方无合法岗时 return null 让 gov 补足。 */
    if (o.downChief && o.srcBand) {
      var PC = ST.cfg.posts || {};
      var srcRank = (PC.BAND_RANK && PC.BAND_RANK[o.srcBand]) || 0;
      var chiefPool = pool.filter(function (p) {
        if ((PC.BAND_RANK && PC.BAND_RANK[p.band] || 0) >= srcRank) return true;
        var t = String(p.title || '');
        var isGovPost = !!(PC.GOV_CHIEF && PC.GOV_CHIEF.test(t)) ||
                        !!(PC.GOV_DEPUTY && PC.GOV_DEPUTY.test(t));
        if (p.sys === 'gov' || p.sys === 'police') {
          return isGovPost || /派出所所长/.test(t);
        }
        if (p.sys === 'party') return !!p.standing || /书记$|常委/.test(t) || isGovPost;
        if (p.sys === 'disc') return /书记/.test(t);
        if (p.sys === 'court' || p.sys === 'procuratorate') {
          return /^(?:常务)?(?:副院长|副检察长|院长|检察长)$/.test(t) ||
                 /政法委书记|常委/.test(t) || !!p.standing;
        }
        if (p.sys === 'peoplecongress' || p.sys === 'npc') return false;
        return false;
      });
      if (chiefPool.length) pool = chiefPool;
      else return null;   /* 该口下地方无合法岗，不拿空转副职凑数 */
    }
    /* 正式交流下地方的系统口再收紧：只留地方班子、法检正职与
     * 低权重部门局长；常务副部长/纪委副书记/法检常务副职这类
     * 地方部门副职不占交流席，避免“下地方”落成部门副职。 */
    if (o.downExchange && o.srcBand) {
      var PC3 = ST.cfg.posts || {}, srcRank3 = (PC3.BAND_RANK && PC3.BAND_RANK[o.srcBand]) || 0;
      var strictPool = pool.filter(function (p) {
        if (((PC3.BAND_RANK && PC3.BAND_RANK[p.band]) || 0) >= srcRank3) return true;
        var t3 = String(p.title || '');
        var team3 = !!p.standing || (BOARD_TITLE.test(t3) && PC3.isCommitteeOrgan && PC3.isCommitteeOrgan(p)) ||
          (p.sys === 'disc' && t3 === '书记') ||
          !!(PC3.GOV_CHIEF && PC3.GOV_CHIEF.test(t3)) ||
          !!(PC3.GOV_DEPUTY && PC3.GOV_DEPUTY.test(t3));
        if (team3) return true;
        if ((p.sys === 'court' || p.sys === 'procuratorate') && p.kind === 'chief') return true;
        if ((p.sys === 'gov' || p.sys === 'police') && p.kind === 'chief') return true;
        return false;
      });
      if (strictPool.length) pool = strictPool;
      else return null;
    }
    /* 内设出身的干部跨层级机会少（m22027），系统口候选也压在同层级里 */
    if (o.band) {
      pool = pool.filter(function (p) { return p.band === o.band; });
    }
    /* 流动池管理权限锁（2026-12-12 审计 A2）：系统口候选同样不得越管理域——
     * 县里科员的系统口重用不该冒出省纪委/部委岗。o.bands 为允许 band 白名单，
     * 与 o.band（单 band 钉死）可叠加。 */
    if (o.bands) {
      pool = pool.filter(function (p) { return o.bands.indexOf(p.band) >= 0; });
    }
    /* 只留「进班子」岗位：党委班子正副职（书记/副书记，已按入常门槛过滤）
     * 与 standing 的党委部门正职（组织部/宣传部/统战部/政法委员会/秘书长）。
     * 供重用池「进入委员会常委会」专席取岗。 */
    if (o.standingOnly) {
      pool = pool.filter(OF.isCmtPoolEntry);
    }
    /* 副书记来源不回常委（2026-12-09 用户）：副书记是班子第二/三把手，重用/
     * 轮岗不得推「常委兼部长/秘书长/政法委书记/纪委书记」——那是降序使用，
     * 不是重用。副书记本人（异地平级交流）与上级纪委副书记保留。 */
    if (o.noCmtChief) {
      var noCmtC = pool.filter(function (p) { return !(p.standing && p.kind === 'chief'); });
      if (noCmtC.length) pool = noCmtC;
    }
    /* 入常来源的党委席加权副书记（2026-12-09 用户：常委→副书记是现实主线——
     * 组织部长/常务副市长/秘书长接副书记，副县长→县委副书记同理。副书记与
     * 常委同职级、属平级重用，此前与同池常委岗均权，市委常委池里副书记仅
     * ~3%，被省厅岗稀释。只加权本级（secBand）副书记，上级纪委副书记等
     * 晋升岗不挤占。掷骰流不变（pickWeighted 一次消费）。 */
    if (o.secBoost > 1) {
      pool = pool.map(function (p) {
        if (p.sys === 'party' && p.title === '副书记' &&
            (!o.secBand || p.band === o.secBand)) {
          return Object.assign({}, p, { w: (p.w || 0.30) * o.secBoost });
        }
        return p;
      });
    }
    /* 正式交流权重：地方班子岗高权重，地方部门/系统副职低权重保留。
     * downChief 已剔除多数下行部门岗；这里再把书记/常委/政府正副职
     * 抬高，避免系统口下地方只剩法检副职或非常委部门正职。 */
    if (o.downExchange && o.srcBand) {
      var PC2 = ST.cfg.posts || {}, srcRank2 = (PC2.BAND_RANK && PC2.BAND_RANK[o.srcBand]) || 0;
      pool = pool.map(function (p) {
        if (((PC2.BAND_RANK && PC2.BAND_RANK[p.band]) || 0) >= srcRank2) return p;
        var t2 = String(p.title || '');
        var team = !!p.standing || (BOARD_TITLE.test(t2) && PC2.isCommitteeOrgan && PC2.isCommitteeOrgan(p)) ||
          (p.sys === 'disc' && t2 === '书记') ||
          !!(PC2.GOV_CHIEF && PC2.GOV_CHIEF.test(t2)) ||
          !!(PC2.GOV_DEPUTY && PC2.GOV_DEPUTY.test(t2));
        return Object.assign({}, p, { w: (p.w || 0.30) * (team ? 2.2 : 0.20) });
      });
    }
    if (o.used) {
      pool = pool.filter(function (p) { return !o.used[p.band + '|' + p.dept + '|' + p.title]; });
    }
    if (!pool.length) return null;
    var pick = pickWeighted(rng, pool);
    if (pick.vacant) return null;   /* 地方人大主任/乡镇人大主席已按兼任口径剔除，占位项不产岗 */
    /* 核心圈 circle 确定值（2026-11-25 #304）：不再按系统粗估
     * （party 0.75 / peoplecongress 0.45 / disc 0.60 / 其他 0.50），
     * 改走 PP.circleOf 按入常/组委会身份确定性赋值（兼任取最高）。
     * o.circle 显式指定时仍优先（调用方设计意图）。 */
    var circle = o.circle != null ? o.circle
      : PP.circleOf({ band: pick.band, kind: pick.kind, title: pick.title,
        sys: pick.sys, dept: pick.dept, standing: pick.standing });
    /* 异地交流（2026-11-17 用户，联网核实《干部任用条例》第51条、《党政领导干部
     * 交流工作规定》第6条：纪检监察、组织、公安、法检正职新提拔一般应易地交流；
     * 市县纪委书记/组织部长/法检两长/公安局长异地交流全覆盖常态化）。系统口
     * 重用候选按系统掷跨区：政法/纪委 0.65、党委部门 0.45、其他 0.25；异地时
     * 辖区按经济档择向（同 PP.candidate 的 developed 口径——部长平调同为
     * 含量相当的重用）。掷骰走独立子流，不扰动主候选流。 */
    /* 异地交流分档（2026-11-18 用户：常务副职/部门正职本市有岗就不必跨市——
     * 现实异地交流全覆盖的是正职：纪委书记/法院院长/检察长/公安局长；
     * 常务副职、副职、党委部门正职以本市本省为主。二次下调：正职
     * 法检监 0.55/其他 0.40，非正职 0.15——整体异地含量再降一档）。 */
    var isTopJob = pick.standing ||
      /^(书记|院长|检察长|院长|主席)$/.test(String(pick.title || ''));
    var lawSys = (pick.sys === 'disc' || pick.sys === 'court' ||
      pick.sys === 'procuratorate' || pick.sys === 'police');
    var moveP = isTopJob ? (lawSys ? 0.55 : 0.40) : 0.15;
    /* 科级及以下（lv≤3）系统口交流同样「大部分留本县」（2026-11-18 用户：
     * 县直干部跨县交流是少数）——异地率对齐政府口 crossPR 上限 0.20 */
    if ((o.lv || 0) <= 3) moveP = Math.min(moveP, 0.20);
    var mv = o.rePlaces;
    /* o.noMove：调用方显式要求留原地（2026-11-18 下派乡镇席——县内部门→本县乡镇
     * 是基层履历重用的主通道，不吃系统口异地交流骰）。 */
    if (!mv && !o.noMove) {
      var mRng = ST.svc.rng.at((s.seed != null ? s.seed : 1) ^ 0x51d3,
        'sys-move|' + pick.band + '|' + pick.sys + '|' + pick.dept + '|' + pick.title +
        '|' + (s._offerSeq || 0));
      mv = mRng.next() < moveP;
    }
    return PP.sysCandidate(s, rng, {
      band: pick.band, lv: o.lv, entry: pick,
      core: o.core, circle: circle, tag: o.tag || '',
      /* coreOverride 透传：闲职等设计显式低 core（明升暗降）经此传给 sysCandidate，
       * 其余岗 sysCandidate 忽略 core 改用 PP.deptCore 部门查表（2026-11-25 #304）。 */
      coreOverride: o.coreOverride,
      rePlaces: mv || undefined, developed: true
    });
  };

  /* 要害部门（6.6）：委员会组织部/政法委员会/办公厅；政府发改/财政/公安 */
  var KEY_DEPTS = {
    central: ['发展改革委员会', '财政部', '公安部', '技术发展部', '中央组织部', '中央办公厅'],
    province: ['省发展改革委员会', '省财政厅', '省公安厅', '省委组织部', '省委办公厅'],
    city: ['市发展改革委员会', '市财政局', '市公安局', '市委组织部', '市委办公室'],
    county: ['县发展改革委员会', '县财政局', '县公安局', '县委组织部', '县委办公室'],
    town: []
  };

  /* 候选去重键：按岗位居级截断辖区（dedupe 与晋升池 top-up 补足共用） */
  function dupKey(c) {
    var place = c.band === 'central' ? ''
      : c.band === 'province' ? String(c.prov || '')
      : c.band === 'city' ? (String(c.prov || '') + '|' + String(c.city || ''))
      : (String(c.prov || '') + '|' + String(c.city || '') + '|' + String(c.county || ''));
    if (c.band === 'town') place += '|' + String(c.town || '');
    /* 内设机构（司/处/科）纳入去重键：同一部门不同司局的同名职务是真岗位
     * （农业农村部种植业管理司副科长 vs 财务司副科长），不能判重。
     * 2026-11-22 用户口径「低层级本部门晋升为主」需要本部门多席，
     * 旧键只看 org.top 会把不同司局的岗误剔。
     * 注意：这与 sameAsCur 的假调动判定不同——后者有意忽略内设机构
     * （「只换称谓不算调动」），两者职责不同。 */
    var inner = (c.org && (c.org.mid || c.org.sec)) || '';
    return [c.band, c.body || '', c.org.top, inner, c.title, place].join('|');
  }

  function dedupe(list, s) {
    var seen = {}, jw = {}, out = [], dutySeen = {};
    list.forEach(function (c) {
      /* 去重键要含辖区，否则「同名的副县长」会被当成重复而漏岗。
       * 辖区按岗位居级截断：city 岗比到市（county/town 是住居地噪声——
       * 「市公安局常务副局长」内部晋升席与政府口席曾因随机 county 不同
       * 各留一份，2026-11-18 用户实测）；town 仅乡镇层级参与。 */
      var k = dupKey(c);
      if (seen[k]) return;
      /* 纪委监委合署（2026-11-22 按现实重构）：同一人两块牌子的岗位同批只出一席——
       * 正职组「纪委书记↔主任」、普通副职组「纪委副书记↔副主任」（同一人双帽，
       * 现实副书记一律兼监委副主任，无光杆副书记、无独立副主任）。
       * exec「纪委第一副书记↔第一副主任」是独立的资深副职，不并入普通副职组，
       * 可与普通副职（副书记/副主任）同批并存（＝班子里的第一副书记 + 其他副书记）。 */
      if (c.sys === 'disc' || c.sys === 'supervisory') {
        var gk = null;
        if (c.kind === 'chief') gk = 'jwC|' + (c.band || '');
        else if (c.kind === 'deputy') gk = 'jwE|' + (c.band || '');
        if (gk) {
          if (jw[gk]) return;
          jw[gk] = 1;
        }
      }
      /* 同机关+同职务的副职分管去重（2026-11-20 实测：同批出现两个
       * 「望江县人民政府副县长（分管文化旅游、农业农村）」——分管领域
       * 由 dutyText 按 seed+band+lv 派生，同机关同职务必然撞车。
       * 这里用 PP.dutyText 现算分管串，同键只留一席；不同机关/不同职务
       * 不受影响（两个县的副县长分管相同是合法的）。 */
      if (c.kind === 'deputy' && ST.svc.postpath && ST.svc.postpath.dutyText) {
        try {
          var duty = ST.svc.postpath.dutyText({ post: c, seed: s && s.seed != null ? s.seed : 0 }, c);
          var orgKey = String((c.org && c.org.top) || c.deptName || '');
          var dk = orgKey + '|' + c.title + '|' + duty;
          if (duty && dutySeen[dk]) return;
          if (duty) dutySeen[dk] = 1;
        } catch (e) { /* 去重失败不阻断出池 */ }
      }
      seen[k] = 1;
      out.push(c);
    });
    return out;
  }

  /* --------------------------------------------------------------------------
   * 来源座位路径表（审计 P1）：县长/县委书记/市长/市委书记/部委处长
   * 的晋升与平级去向按座位路径出池，不再靠五口配额+层级池撞运气。
   * 县长以副市长为主、委员会常委口为辅；县委书记常委口明显更重；
   * 部委处长以部内晋升为主，下地方班子是少数席。平级主官不再全是
   * 异地同职——市直部门正职、省厅处长等真实平级去向入池（office
   * 主官平级闸门在 offers 侧以 pathSeat 标记绕过，见 apply）。
   * ------------------------------------------------------------------------ */
  OF.pathPool = function (s, type, rng) {
    var PP = ST.svc.postpath, C = ST.cfg.posts;
    var seat = OF.sourceSeat(s);
    if (!seat) return null;
    var lv = s.lv || 0, p = s.post || {};
    var isChiefPath = seat.chief && (seat.band === 'county' || seat.band === 'city');
    var isMinistry = seat.key === 'ministryDivision';
    if (!isChiefPath && !isMinistry) return null;
    if (['promote', 'reuse', 'rotate'].indexOf(type) < 0) return null;
    var upBand = seat.band === 'county' ? 'city' : 'province';
    var to = type === 'promote' ? lv + 1 + (s._skipLevel ? 1 : 0) : lv;
    var cap = type === 'promote' ? (OF.CAP.promote || 8)
      : type === 'reuse' ? (OF.CAP.reuse || 6) : (OF.CAP.rotate || 4);

    function govDeputy(band, tlv, cmtP) {
      var exec = rng.next() < 0.25;
      var c = PP.candidate(s, rng, { band: band, lv: tlv,
        kind: exec ? 'exec' : 'deputy', core: pickCore(rng),
        cmtKeep: cmtP, execSys: 'gov', rePlaces: rng.next() < 0.5,
        vary: 'path' + Math.floor(rng.next() * 1e6) });
      return c;
    }
    function standingSeat(band, tlv) {
      return OF.sysOffer(s, rng, { lv: tlv, bands: [band], standingOnly: true,
        excludeIdle: true, core: pickCore(rng) });
    }
    function deptSeat(band, tlv, kind) {
      var pool = OF.deptPoolFit(band, OF.bandDeptPool(band), tlv);
      return PP.candidate(s, rng, { band: band, lv: tlv, kind: kind,
        core: pickCore(rng), deptPool: pool.length ? pool : undefined,
        rePlaces: rng.next() < 0.4, vary: 'path' + Math.floor(rng.next() * 1e6) });
    }
    function partySeat(band, tlv) {
      return OF.sysOffer(s, rng, { lv: tlv, cls: 'party', bands: [band],
        excludeIdle: true, core: pickCore(rng) });
    }
    function legalSeat(band, tlv) {
      return OF.sysOffer(s, rng, { lv: tlv, cls: 'legal', bands: [band],
        excludeIdle: true, core: pickCore(rng) });
    }
    function localChief(band, tlv, party) {
      if (party) return OF.sysOffer(s, rng, { lv: tlv, cls: 'party',
        bands: [band], standingOnly: true, excludeIdle: true,
        rePlaces: true, core: pickCore(rng) });
      var gc = PP.candidate(s, rng, { band: band, lv: tlv, kind: 'chief',
        dept: '人民政府', core: 1, rePlaces: true,
        vary: 'path' + Math.floor(rng.next() * 1e6) });
      if (gc) { gc.standing = true; gc.circle = 1; }
      return gc;
    }
    function ministrySeat(tlv, kind) {
      var own = rng.next() < 0.7;
      return PP.candidate(s, rng, { band: 'central', lv: tlv, kind: kind,
        core: pickCore(rng),
        dept: own ? (p.deptName || (p.org && p.org.top)) : undefined,
        deptPool: own ? undefined : OF.bandDeptPool('central'),
        vary: 'path' + Math.floor(rng.next() * 1e6) });
    }

    var TABLES = {
      chiefPromoteMayor: [['vice', 34], ['standing', 16], ['provDep', 22],
        ['centralDep', 10], ['legal', 8], ['partyUpDep', 10]],
      chiefPromoteSec: [['vice', 26], ['standing', 34], ['provDep', 16],
        ['centralDep', 8], ['legal', 8], ['partyUpDep', 8]],
      chiefSkip: [['provChief', 40], ['centralChief', 25], ['partyProvExec', 20],
        ['legalUp', 15]],
      chiefReuse: [['alienSec', 22], ['alienMayor', 18], ['cityDeptChief', 24],
        ['provInner', 20], ['partyCity', 16]],
      chiefRotate: [['alienSame', 30], ['cityDeptChief', 26], ['provInner', 24],
        ['partyCity', 20]],
      ministryPromote: [['ministryDep', 45], ['provDep', 15], ['standingCity', 15],
        ['viceMayor', 15], ['legalCity', 10]],
      ministryReuse: [['ministryInner', 45], ['provInner', 15], ['cityDeptChief', 15],
        ['countyChief', 12], ['discCity', 13]],
      ministryRotate: [['ministryInner', 55], ['provInner', 15], ['cityDeptChief', 15],
        ['countyChief', 5], ['discCity', 10]]
    };
    var tableKey;
    var PP_CFG = (ST.cfg.move && ST.cfg.move.pathPools && ST.cfg.move.pathPools.cmtViceP) || {};
    var cmtP = seat.party ? (PP_CFG.partyChief != null ? PP_CFG.partyChief : 0.65)
      : (PP_CFG.govChief != null ? PP_CFG.govChief : 0.35);
    if (isMinistry) tableKey = type === 'promote' ? 'ministryPromote'
      : type === 'reuse' ? 'ministryReuse' : 'ministryRotate';
    else if (type === 'promote')
      tableKey = s._skipLevel ? 'chiefSkip'
        : seat.party ? 'chiefPromoteSec' : 'chiefPromoteMayor';
    else tableKey = type === 'reuse' ? 'chiefReuse' : 'chiefRotate';
    var table = TABLES[tableKey];

    function gen(slot) {
      var c = null, tag = '';
      if (slot === 'vice') { c = govDeputy(upBand, to, cmtP); tag = '提任政府副职'; }
      else if (slot === 'standing') { c = standingSeat(upBand, to); tag = '进入上级常委会'; }
      else if (slot === 'provDep') {
        c = seat.band === 'county' ? deptSeat('province', to, 'deputy')
          : ministrySeat(to, 'deputy');
        tag = seat.band === 'county' ? '提任省直副职' : '提任部委副职';
      }
      else if (slot === 'partyUpDep') { c = partySeat(upBand === 'city' ? 'province' : 'central', to); tag = '提任委员会部门副职'; }
      else if (slot === 'centralDep') { c = ministrySeat(to, 'deputy'); tag = '提任部委副职'; }
      else if (slot === 'legal') { c = legalSeat(upBand, to); tag = '提任法检正职'; }
      else if (slot === 'provChief') { c = deptSeat('province', to, 'chief'); tag = '破格提任省直正职'; }
      else if (slot === 'centralChief') { c = ministrySeat(to, 'inner'); tag = '破格提任部委司局正职'; }
      else if (slot === 'partyProvExec') { c = partySeat('province', to); tag = '破格提任省委部门副职'; }
      else if (slot === 'legalUp') { c = legalSeat('province', to); tag = '破格提任法检副职'; }
      else if (slot === 'alienSec') { c = localChief(seat.band, lv, true); tag = '异地交流任职'; }
      else if (slot === 'alienMayor') {
        c = seat.party ? deptSeat(upBand, lv, 'chief') : localChief(seat.band, lv, false);
        tag = seat.party ? '转任市直部门正职' : '异地交流任职';
        if (seat.party && c) c.pathSeat = true;
      }
      else if (slot === 'alienSame') {
        c = localChief(seat.band, lv, seat.party); tag = '异地交流任职';
      }
      else if (slot === 'cityDeptChief') {
        var deptBand = isMinistry ? 'city' : upBand;
        c = deptSeat(deptBand, lv, 'chief');
        tag = deptBand === 'city' ? '转任市直部门正职' : '转任省直部门正职';
        if (c && isChiefPath) c.pathSeat = true;
      }
      else if (slot === 'provInner') {
        c = deptSeat(isMinistry || seat.band === 'county' ? 'province' : 'central',
          lv, 'inner');
        tag = isMinistry || seat.band === 'county' ? '转任省厅处长' : '转任部委司长';
        if (c && isChiefPath) c.pathSeat = true;
      }
      else if (slot === 'partyCity') {
        c = partySeat(upBand, lv); tag = '转任委员会部门正职';
        if (c && isChiefPath) c.pathSeat = true;
      }
      else if (slot === 'ministryDep') { c = ministrySeat(to, 'deputy'); tag = '部内晋升'; }
      else if (slot === 'ministryInner') { c = ministrySeat(lv, 'inner'); tag = '部内交流'; }
      else if (slot === 'standingCity') { c = standingSeat('city', to); tag = '交流到地方班子'; }
      else if (slot === 'viceMayor') { c = govDeputy('city', to, PP_CFG.ministry != null ? PP_CFG.ministry : 0.25); tag = '交流到地方班子'; }
      else if (slot === 'legalCity') { c = legalSeat('city', to); tag = '交流到地方法检'; }
      else if (slot === 'countyChief') {
        c = rng.next() < 0.6 ? localChief('county', lv, true)
          : localChief('county', lv, false);
        tag = '正式交流到地方任职';
      }
      else if (slot === 'discCity') {
        c = OF.sysOffer(s, rng, { lv: lv, cls: 'disc', bands: ['city'],
          excludeIdle: true, core: pickCore(rng) });
        tag = '交流到地方纪检系统';
      }
      if (c) { c.type = type; c.tag = tag; }
      return c;
    }

    var list = [], guard = 0, countyChiefN = 0, seenPath = {};
    while (list.length < cap && guard++ < cap * 30) {
      var tot = 0, i;
      for (i = 0; i < table.length; i++) tot += table[i][1];
      var r = rng.next() * tot, slot = table[table.length - 1][0];
      for (i = 0; i < table.length; i++) {
        r -= table[i][1];
        if (r <= 0) { slot = table[i][0]; break; }
      }
      if (slot === 'countyChief' && countyChiefN >= 1) continue;
      var c = gen(slot);
      if (!c || c.lv !== to) continue;
      if (OF.chiefToGovChief(s, c)) continue;
      if (type !== 'promote' && c.title === p.title &&
          c.county === p.county && c.city === p.city && c.band === p.band &&
          (c.org && c.org.top) === (p.org && p.org.top) &&
          !(c.band === 'central' && c.org &&
            (c.org.mid !== (p.org && p.org.mid) || c.org.sec !== (p.org && p.org.sec))))
        continue;
      /* 路径池内部去重按完整座位键：同部不同司的副司长是真岗位，
       * 不能被通用 dedupe 的分管去重吞掉。 */
      var pk = [c.band, c.deptName, c.org && c.org.top, c.org && c.org.mid,
        c.title, c.prov, c.city, c.county].join('|');
      if (seenPath[pk]) continue;
      if (!c.pathSeat && ST.svc.office &&
          !ST.svc.office.assess(s, c, type).ok) continue;
      seenPath[pk] = 1;
      list.push(c);
      if (slot === 'countyChief') countyChiefN++;
    }
    return list.length ? list : null;
  };

  /* --------------------------------------------------------------------------
   * 生成推荐池
   *   type: promote / reuse / idle / rotate / demote
   * ------------------------------------------------------------------------ */
  OF.build = function (s, type) {
    /* 择岗批次号（同 _reuseSeq 先例）：standing-gate/sys-move/
     * place-clash 三处独立子流旧键不带批次，同一岗位每批同骰——
     * 入常低频岗要么永远在池要么永远不在、异地交流恒定、撞名
     * 换名序列恒定。批次号在 build 入口递增，同批多次
     * sysPool/sysOffer 调用共用，下一批重掷。 */
    s._offerSeq = (s._offerSeq || 0) + 1;
    var PP = ST.svc.postpath;
    var rng = ST.svc.rng.stream(s, 'offer');
    var C = ST.cfg.posts;
    var lv = s.lv || 0;
    var list = [], i, band, kind, cand, pool;

    if (type === 'promote' && lv >= 12) return [];
    if (type === 'promote' && lv >= 10) return ST.svc.promote.seniorAppointments(s);
    if (lv >= 11 && ['reuse','rotate','marginal'].indexOf(type) >= 0)
      return OF.centralTransfer(s, type);
    /* 2026-12-15 用户裁定：副国级（lv11）及以上不存在闲职——lv11 的 idle 触发
     * 无闲职落点，返回空池，到龄正常退休，不产生「退居二线·民大常委会」形态
     * （lv12 主任为正国级实职，同理）。_idleLvUp（明升暗降）分支见下一行。 */
    if (type === 'idle' && lv >= 11 && !s._idleLvUp) return [];
    if (type === 'idle' && lv >= 10 && s._idleLvUp) return [];

    /* 职级晋升单候选分支：科员→四主、市以上四主→二主是「职级晋升」，不是职务晋升；
     * 只给一个「本部门职级晋升」。主任科员是职级、不是领导职务
     * （2019 职务与职级并行后无「副主任科员」）。
     * （2026-12-12 回退：新建制部委 lv2→3 副科长、lv3→4 科长是内设领导职务，
     * 走下方通用晋升池；moveBands 的 central 锁保证候选不出部委。）
     * 县乡档 lv2 是股长——内设实职岗位，不是职级（用户 2026-12-13 纠正）：
     * 四主升二主在县乡档落回通用晋升池择岗（本机关股长席 + 跨部门股长），
     * 不该自动原地当股长；破格落到实职档（股长/副科）同样走池。 */
    var p0 = s.post || {};
    var b0 = p0.band || 'county';
    var toLv0 = Math.min(((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1, lv + 1 + (s._skipLevel ? 1 : 0));
    var t0 = PP.titleAt(b0, toLv0);
    var rankOnly = toLv0 <= 1 || PP.kindAt(b0, toLv0, t0) === 'clerk';
    var pathList = OF.pathPool(s, type, rng);
    if (pathList && pathList.length) {
      list = pathList;
    } else if (type === 'promote' && lv <= 1 && rankOnly) {
      /* 职务名按层级职务表：lv1 各级都是四级主任科员；
       * 市以上 lv2 才是「二级主任科员」纯职级。 */
      list = [{
        band: b0, lv: toLv0,
        kind: toLv0 <= 1 ? 'clerk' : PP.kindAt(b0, toLv0, t0),
        title: t0,
        depth: p0.depth || ((C.DEPTH[b0] || {})[toLv0] || 1),
        core: (typeof p0.core === 'number' ? p0.core : 0.70),
        circle: 0, sys: p0.sys || 'gov',
        prov: p0.prov, city: p0.city, county: p0.county, town: p0.town,
        org: p0.org || { top: p0.deptName || '', mid: '', sec: '', sub: '' },
        deptName: p0.deptName || (p0.org && p0.org.top) || '',
        tag: '本部门职级晋升', type: 'promote'
      }];
    } else if (type === 'promote') {
      /* 破格提拔（s._skipLevel，P0637）时目标职级高两级；否则高一级 */
      var to = Math.min(((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1, lv + 1 + (s._skipLevel ? 1 : 0));
      /* A4 冷岗翻身：二线部门（core≤0.20）任满一届且绩效合格以上 → 候选 8→10 */
      var MC = ST.cfg.move;
      var coldTo = (MC && MC.coldRevive && MC.coldRevive.slotsTo) || 10;
      var isColdRevive = false;
      if (MC && MC.coldRevive && MC.coldRevive.enabled) {
        var thr = (MC.coldRevive.coreMax != null ? MC.coldRevive.coreMax : 0.20);
        var lim = ST.svc.promote ? ST.svc.promote.tenureLimit(s) : 5;
        /* 非领导免于强制轮换；冷岗扶持仍需任满部门周期，不能把豁免的0当作已届满。 */
        if (!lim) lim = MC.tenure && MC.tenure.deptYears || 3;
        var tenureE = ST.rt && ST.rt.engine;
        var coldYears = tenureE && tenureE.getTenure ? tenureE.getTenure(s, 'post') : (s.postYears || 0);
        isColdRevive = (s.post.core || 0) <= thr &&
          (coldYears >= lim) &&
          ((s.perf && s.perf.band) || 'pass') !== 'fail';
      }
      var capN = isColdRevive ? coldTo : ((OF.CAP && OF.CAP.promote) || 8);
      /* 流动池按来源管理权限锁（2026-12-12 审计 A2）：候选 band 不再直接取
       * BAND_POOL（那是「全国设岗表」），县乡科级不出县、部委不出部、
       * 处级锁市、厅级锁省。own 席的 bandOkOwn 仍查 BAND_POOL（建制真源）。 */
      pool = OF.moveBands(s, to);
      /* 用户 m18906③：晋升必须有一个「原单位晋升」选项——不能全是跨部门的。
       * 若当前层级在目标职级的层级池内，就先给一个留在本机关/内设的竞争岗位
       * （org/dept 沿用当前岗位），再补跨部门候选。 */
      var own = null;
      var curBand = (s.post && s.post.band) || 'county';
      /* 用 TITLE 原表判断该层级是否真设有这个职级（titleAt 会回退上一档，不能用来判）。
       * 用户 m20348：内部晋升 = 大体系不变——在中央发改委晋升后还在中央发改委，
       * 从中央发改委到某某市发改委，那不叫内部晋升。所以内部候选必须同时满足
       * 同层级、同辖区、同机关（dept 不变）；且晋升候选里至少要有一个。
       * 2026-11-20：政府副职内部晋升（科长→副县长）挂本级人民政府，不是
       * 原部门——atGovOwn 需含 deputy，否则下一行把 org.top 覆回住建局，
       * 出现「副县长挂住建局」。但玩家在业务局（民政局副局长）升副县长
       * 并非内部晋升（跨机关），仍走同机关逻辑（m20348 D3 守护）。 */
      var rawTitle = (C.TITLE && C.TITLE[curBand]) ? C.TITLE[curBand][to] : null;
      /* 层级合法性（2026-12-09 用户「市委常委重用池出没入常副县长」连带排查）：
       * TITLE 表每层给满 12 档（county lv6 也写着「副市长」），但 BAND_POOL 才是
       * 「该职级可在哪些层级任职」的真源——BAND_POOL[6] 没有 county，县级不设
       * 副厅级岗位。只查 TITLE 会让县委书记的「内部晋升」席产出「副市长@本县
       * 人民政府」这种建制外岗位。own 席要求 BAND_POOL[to] 真含 curBand。 */
      var bandOkOwn = !!(C.BAND_POOL[to] && C.BAND_POOL[to][curBand]);
      if (rawTitle && bandOkOwn) {
        try {
          var ownKind = PP.kindAt(curBand, to, rawTitle);
          var atGovOwn = (ownKind === 'chief' && C.GOV_CHIEF.test(rawTitle)) ||
                         ((ownKind === 'exec' || ownKind === 'deputy') && C.GOV_DEPUTY.test(rawTitle));
          own = PP.candidate(s, rng, {
            band: curBand, lv: to, kind: ownKind,
            core: Math.min(1, (s.post.core || 0.70) + 0.05),
            /* circle 不沿用旧岗位值：内部晋升到更高层级新岗位，circle 由新岗位
             * 身份经 PP.circleOf 确定性赋值（2026-11-25 #304 用户口径）。 */
            dept: atGovOwn ? undefined
              : ((s.post && (s.post.deptName || (s.post.org && s.post.org.top))) || undefined)
          });
          /* 同处室：内设机构也不变，才算「大体系不变」 */
          if (own && !atGovOwn && s.post && s.post.org && own.org) {
            if (s.post.org.top) own.org.top = s.post.org.top;
            if (s.post.org.mid) own.org.mid = s.post.org.mid;
            if (s.post.org.sec && (own.depth || 1) >= 3) own.org.sec = s.post.org.sec;
            own.deptName = s.post.deptName || own.deptName;
          }
          if (own) own.internal = true;
        } catch (oe) { own = null; }
      }
      /* 「本机关内部晋升」不产出一级政府正职：县长/市长是辖区岗位，不是
       * 政府机关内部的职级台阶——副县长 own→「县长」（随云县人民政府内部
       * 晋升县长）就是这么漏出来的。主官正职台阶闸门（2026-11-16）：
       * 副县长→县长须经县委常委（或转市直部门正职/省厅处长后再回任）。
       * 国家层豁免：总理人选在现实与游戏设定里都来自副总理池，政议局常委
       * 身份随任命授予（postpath REQUIRES gate=false），不设前置。 */
      if (own && own.band !== 'central' && ownKind === 'chief' &&
          C.GOV_CHIEF.test(rawTitle)) own = null;
      if (own && OF.isIdlePost(own)) own = null;
      if (own) { own.tag = '本机关内部晋升'; list = dedupe([own].concat(list), s); }
      /* 用户 m22027：部门内设处室（部内设司/厅内设处/局内设科）的干部，
       * 「想去地方任职机会还是比较少」——现实里央地交流是小规模、
       * 有计划的（中组部 2010 年组织 66 名、2016 年新一轮 54 名中央司局级
       * 干部到地方任职，占中央部委司局级干部总量不到 1%～2%/年），
       * 绝大多数在部内逐级晋升。所以对内设机构出身的人，跨层级/跨条块
       * 候选压到「整批里至多 1 个，且只有约 12% 的批次会出现」。
       * 判据：机构深度 ≥2（内设一级/二级）或当前就是内设机构负责人。 */
      var innerBorn = !!((s.post && ((s.post.depth || 1) >= 2 || s.post.kind === 'inner')));
      /* 处级以上中央/省直干部正式交流下地方是组织安排，不再套
       * 内设出身 12% 跨层级上限；仍只给政府口一个跨层级席，避免
       * 晋升池整体变成地方池。科级及以下不进 downExchange。 */
      var downPromote = OF.downExchange(s, to);
      var crossLeft = downPromote ? 1 :
        innerBorn ? (rng.next() < 0.12 ? 1 : 0) : 99;
      /* 席位分配：晋升池 8 岗，按五口 POOL_W（48/30/12/10/0）配额抽，
       * 每个权重非零的口至少留 1 席——8% 的人大若逐席独立抽，单批里有近三成
       * 一个都不出现，玩家会以为这口根本没开。
       * 内设出身（局内科室干部）跨条块机会少：政府 3 席 + 系统口 1 席，且系统口
       * 只给党委／纪委／民代会、同层级——「财政局预算科长直接当法院院长」不现实。 */
      /* 席位分配：统一按五口配额（最大余额法），普通出身与内设出身
       * 用同一张配额表——内设出身不剥夺系统口席位，只是把跨层级/跨条块限制在
       * 同辖区（见下方 sysOffer 的 band 约束），避免「财政局科长直接当法院院长」
       * 这类跨区硬跳，却不致于让委员会/法检/民大在择岗池里彻底消失
       * （用户 2026-11-11：委员会/法检的档位职位含金量不比政府差，占比要贴合 POOL_W）。
       * 2026-11-16：配额表按**来源口**取（poolWFor）——政法/纪检等系统性强的口，
       * 候选以本系统为主，跨系统目标口压低。 */
      var lawCls = OF.isLawSrc(s) ? OF.srcClass(s) : null;
      /* 任过政府主官/班子成员的政法干部，小概率放开到全部政府部门 */
      var lawWide = !!lawCls && OF.hadGovBoardExp(s) && rng.next() < 0.30;
      /* 地方主官正职台阶闸门（2026-11-16 用户口径，联网核实）：普通副县长
       * 直接提拔县长「可能性几乎为零」——须先转县委常委（组织/宣传/政法/
       * 县委办），或转市直部门正职/省厅处长后再回任；公安局副局长等
       * 专业系统干部也不直接晋升地方主官（现实里系统内异地交流更常见）。
       * 故来源未入常（orgMembership.committee=false）时，晋升候选不出现
       * 一级政府正职（镇长/县长/市长/省长），换层级重抽；入常后（县委常委、
       * 政法委书记等）晋升县长照常出现。 */
      var srcCmtGov = !!(ST.svc.appoint && ST.svc.appoint.orgMembership &&
        ST.svc.appoint.orgMembership(null, s.post || {}).committee);
      var srcSysG = OF.srcSys(s);
      /* 久缺保底：连续多批未进池的系统口临时抬权（只抬概率不强制，2026-11-22 用户口径） */
      var q = OF.quota(capN, rng, OF.poolWFor(s), OF.boostForPity(s, OF.poolWFor(s)));
      var slots = [];
      Object.keys(q).forEach(function (cl) {
        for (var j = 0; j < q[cl]; j++) slots.push(cl);
      });
      /* 极端情况（该职级系统口岗位一个都抽不到）至少留一席系统口 */
      if (slots.length && slots.every(function (x) { return x === 'gov'; })) {
        slots[slots.length - 1] = 'party';
      }
      /* 地方人大主任/乡镇人大主席已按「委员会书记兼任」口径剔除（占位项不产岗）。
       * 若某 (band,lv) 的 npc 口只剩这类占位、无合法岗，把该 npc 席让给政府口，
       * 否则闲职健康回升者会因 npc 席塌陷而整批晋升候选为空（effecttest 守护）。 */
      var npcPool = OF.sysPool(s, to, 'npc');
      if (npcPool && npcPool.length && npcPool.every(function (p) { return p.vacant; })) {
        for (var ni = 0; ni < slots.length; ni++) if (slots[ni] === 'npc') slots[ni] = 'gov';
      }
      /* 内部晋升（m18906③）占一席：从 gov 配额里腾出一席，避免把 gov 比例顶高 */
      if (own) {
        var gi = slots.lastIndexOf('gov');
        if (gi >= 0) slots.splice(gi, 1);
        slots.unshift('own');
      }
      /* 条线上移占一席（2026-11-16 用户：调动维度要有条线之间——县发改副局长
       * →市发展改革委员会这类同线晋升不能全靠随机撞，此前政府来源命中率仅~12%）。
       * 按部门名归一的「线根」在更高层级部门表里配同线部门池；政法来源已有
       * lawDeptPool 覆盖（公安/司法行政），不重复占席。 */
      var srcRoot = (!lawCls && s.post) ?
        OF.deptRoot(s.post.deptName || (s.post.org && s.post.org.top) || '', s.post) : '';
      var higherBands = [];
      if (srcRoot) {
        pool.forEach(function (b) {
          if ((C.BAND_RANK[b] || 0) > (C.BAND_RANK[curBand] || 0) &&
              higherBands.indexOf(b) < 0) higherBands.push(b);
        });
        /* 只要有更高层级部门表即开「上移」席；是否同线在取岗时再定
         * （晋升不一定留在同业务，用户 2026-11-16）。 */
        /* 条线上移席（2026-11-16）：低层级（to≤3）让位本部门晋升——
         * 用户 2026-11-22「低层级以本部门为主」，lineup 会把一个 gov 席
         * 改成跨层级上移，挤占本部门席（县直 lv1→2 本部门仅 38%）。
         * 处级以上才开上移席（那时本部门优先口径已不适用）。 */
        var hasUp = to >= 4 && higherBands.length > 0 && OF.bandDeptPool(higherBands[0]).length > 0;
        if (hasUp) {
          var li2 = slots.lastIndexOf('gov');
          if (li2 >= 0) slots[li2] = 'lineup';
        }
      }
      /* 政府口候选：6.5 规则①，职级恒为 lv+1。force=必须换辖区（补位去重用）。
       * deptPoolOverride：条线上移席位钉同线部门池（2026-11-16）。 */
      var localCount = 0;   /* 低层级已产出的本部门席数（上限 6，见 govCand） */
      var govCand = function (attempt, force, deptPoolOverride, bandOverride) {
        /* 低层级本部门优先（用户 2026-11-22：县直/市直/省直/部委在部门副职
         * 以下/处级以下以本部门晋升为主，8 席约 6 席本部门，其余借调/下乡）。
         * 用产出计数器保证「本部门恰好约 6 席」——attempt 序号会被 lineup/
         * 系统口席消耗，不能直接当席次。本部门席钉来源部门，内设司局由
         * candidate 随机（不同司局是真岗位，dupKey 已纳入 org.mid 区分）。 */
        var aimLower = to <= 3;
        var srcDeptLow = (s.post && (s.post.deptName || (s.post.org && s.post.org.top))) || '';
        var localLow = aimLower && !force && !deptPoolOverride && pool.indexOf(curBand) >= 0 &&
          localCount < 6 && srcDeptLow && !OF.isIdlePost(s.post) && !lawWide;
        if (localLow) localCount++;
        var cross = true;
        if (innerBorn && crossLeft <= 0 && pool.indexOf(curBand) >= 0) cross = false;
        var validOverride = bandOverride && pool.indexOf(bandOverride) >= 0 && (cross || bandOverride === curBand);
        if (bandOverride && !validOverride) return null;
        var bd = validOverride ? bandOverride : localLow ? curBand :
          (cross ? pool[Math.floor(rng.next() * pool.length)] : curBand);
        var kd = PP.kindAt(bd, to);
        /* 主官正职台阶闸门：未入常来源的晋升候选不出一级政府正职
         * （副县长→县长须经县委常委；公安副局长→镇长/县长禁止）。
         * 换层级重抽几次，全部撞墙才放弃该席（外层 top-up 会补）。
         * 国家层豁免：副总理→总理是现实常规路径（常委身份随任命授予），
         * 且国家层岗位本就极少，不豁免会把终局择岗压到 1 个。 */
        var guard = 0;
        var downGovChief = function (b) {
          return !!(downPromote && downPromote.localBands.indexOf(b) >= 0);
        };
        while (!srcCmtGov && !downGovChief(bd) && cross && !bandOverride && bd !== 'central' && kd === 'chief' &&
               C.GOV_CHIEF.test(PP.titleAt(bd, to)) && guard++ < 6) {
          bd = pool[Math.floor(rng.next() * pool.length)];
          kd = PP.kindAt(bd, to);
        }
        if (!srcCmtGov && !downGovChief(bd) && bd !== 'central' && kd === 'chief' &&
            C.GOV_CHIEF.test(PP.titleAt(bd, to))) return null;
        if (innerBorn && bd !== curBand) crossLeft--;
        /* 岗位类型档由职级阶梯天然决定：副局长/副县长等副职档 kindAt 即为 deputy，
         * 局长/县长等正职档为 chief。不再把部门正职人为降成「副职」——局长这一档
         * 在阶梯上没有副职名号（副局长是低一档的职级），硬降会产出「kind=deputy
         * 却顶着局长头衔」的错配候选，落地成「经××人民政府研究决定：任××局长」
         * 的越权文书（政府组成部门正职须经本级党委提名→民大常委会决定任命，
         * 2026-11-16 用户对照《地方组织法》核实）。
         * 一级政府主官（县长/市长/省长/总理）同理保持 chief——副职名号是副县长，
         * 不会顶着「县长」的头衔去坐一个局。 */
        /* 其中一部分是「常务副职」（3.3.7）：只在该层级真设常务时才成立，
         * 县局/市局、乡镇这一类由 PP.candidate 里的 P.execGate 再挡一次。
         * 公安系统正职由政府副职兼任＝高配，设常务副局长/常务副厅长——
         * canExec 按**来源系统**判（市公安局副局长→常务副局长是现实路径）。 */
        /* canExec 按落点判：落点是政府副职就按 gov 判常务资格，
         * 县委书记来源也能抽到常务副市长（此前按来源 party 判死）。 */
        var execSysTarget = C.GOV_DEPUTY.test(PP.titleAt(bd, to)) ? 'gov' : srcSysG;
        if (kd === 'deputy' && PP.canExec && PP.canExec(bd, execSysTarget, to) && rng.next() < 0.30) kd = 'exec';
        /* 破格跨度闸门：县主官破格不得直达市长（跨两级主官），
         * 落点收在省直正职/部委司局/上级副职一档。 */
        if (s._skipLevel && kd === 'chief' && C.GOV_CHIEF.test(PP.titleAt(bd, to)) &&
            (C.BAND_RANK[bd] || 0) >= (C.BAND_RANK[curBand] || 0) + 2) return null;
        var cOpt = {
          band: bd, lv: to, kind: kd, core: pickCore(rng),
          /* 入常来源晋升副职保留常委身份（县长晋升市委常委兼副市长，2026-12-09） */
          /* 常委副职概率化：入常来源提政府副职不必然带常委帽，
           * 书记来源概率高于政府主官来源（路径表口径）。 */
          cmtKeep: (srcCmtGov && kd === 'deputy')
            ? (OF.sourceSeat(s) && OF.sourceSeat(s).party ? 0.65 : 0.40) : undefined,
          /* 低层级本部门席：钉来源部门（不同司局由 candidate 随机生成），
           * 不换辖区、不跨部门——这是「本部门晋升为主」的落地。 */
          dept: localLow ? srcDeptLow : undefined,
          /* 不传 sys：候选 sys 必须跟随**目标机关**真实归属（县长=gov、
           * 公安局=police，见 PP.candidate），按来源写 sys 会让「组织部长
           * 来源的县长候选」挂 party 标签、任命文书走错程序。
           * execSys 只供 exec 预检：公安来源的副职候选可开常务副局长。 */
          execSys: execSysTarget,
          /* 异地辖区（2026-11-18 用户口径）：过去 kd==='chief' 一刀切强制异地，
           * 把「县住建局长→外县住建局长」这类部门正职晋升全赶到外县——现实里
           * 县级及以下岗位变化大部分在原地区，副处级之后才逐步跨地区交流。
           * 现改为：一级政府主官（县长/市长/镇长）仍强制换辖区（同层级候选
           * 撞同一辖区的硬保护），其余岗位按目标职级掷异地概率——
           * 科级 15%、处级 35%、厅级以上 55%（2026-11-18 二次下调）。 */
          rePlaces: (function () {
            var dice = force ? true
              : ((kd === 'chief' && C.GOV_CHIEF.test(PP.titleAt(bd, to))) ? true
                : (rng.next() < (to >= 6 ? 0.55 : (to >= 4 ? 0.35 : 0.15))));
            return localLow ? false : dice;   /* 照常掷骰保持 rng 流，本部门席不异地 */
          })(),
          /* 同批次多个政府口候选各自掷「政府秘书长」骰（2026-11-14） */
          vary: attempt
        };
        /* 政法来源：政府口候选钉政法系统部门池（公安+司法行政/司法行政）——
         * 「公安局副局长候选里冒出发改委主任」这类跨系统硬跳不出现。任过
         * 政府主官/班子成员（lawWide）才放开全部门。主官岗（县长/副县长）
         * 不受部门池影响（org 挂本级政府）。 */
        if (deptPoolOverride && deptPoolOverride.length) cOpt.deptPool = deptPoolOverride;
        else if (lawCls && !lawWide) cOpt.deptPool = OF.lawDeptPool(bd, lawCls);
        var cd = PP.candidate(s, rng, cOpt);
        cd.type = 'promote';
        /* 低层级非本部门席 = 现实流动（用户 2026-11-22：8 席里约 2 席
         * 「被其他部门借调走」或「下乡三支一扶/基层锻炼」）。永久转岗语义
         * （用户裁定），只是标签不同——换 band 到乡镇=基层锻炼，
         * 同 band 换部门=借调转正。打 tag 供 UI 与文书识别。 */
        if (aimLower && !localLow && !deptPoolOverride && !force) {
          if (bd === 'town') cd.tag = '基层锻炼';
          else if (bd === curBand) cd.tag = '借调';
        }
        return cd;
      };

      var usedK = {};
      list.forEach(function (c) { usedK[c.band + '|' + (c.org && c.org.top) + '|' + c.title] = 1; });
      /* 系统口候选：优先抽本类；本类抽空时轮询其它系统口，最后才回退政府，
       * 确保「选不到委员会岗位」不会变成「多一个政府岗位」——系统口席位必须真正
       * 落在系统口（用户 2026-11-11）。 */
      var SYS_FALLBACK = ['party', 'legal', 'disc', 'npc'];
      var attemptN = 0;
      function sysPick(cls) {
        var order = [cls].concat(SYS_FALLBACK.filter(function (x) { return x !== cls; }));
        for (var oi = 0; oi < order.length; oi++) {
          var oc = order[oi];
          /* 系统口岗位放开跨层级（现实里纪检/司法干部常跨区调配），但保留类型约束；
           * 政府岗仍按 innerBorn 的 crossLeft 限制留在本地（央地交流少）。
           * 此前把系统口也锁死在 curBand，导致乡镇/县内系统岗池太薄、几乎全回退政府，
           * 委员会/法检在择岗池里几乎消失（用户 2026-11-11：其含金量不比政府差）。 */
          var sl = innerBorn
            ? (oc === 'party' ? ['party', 'committee']
              : oc === 'disc' ? ['disc', 'supervisory']
              : oc === 'npc' ? ['peoplecongress']
              : ['court', 'procuratorate'])
            : null;
          var c = OF.sysOffer(s, rng, {
            lv: to, core: pickCore(rng), used: usedK, cls: oc, excludeIdle: true,
            /* 内设出身（局内科室干部）的央地交流少（m22027）：系统口候选也压在同层级，
             * 不放行跨层级——否则「财政局科长直接当外市法院院长」既不合现实，也把
             * boardtest H（内设出身跨层级≤20%）冲到 100%。处级以上中央/省直
             * 正式交流是例外：系统口可落地方班子，并按 downChief 过滤。 */
            band: (innerBorn && !downPromote ? curBand : null), sysList: sl,
            /* 系统口候选同走管理权限锁（2026-12-12 审计 A2） */
            bands: pool,
            downChief: !!downPromote, downExchange: !!downPromote,
            srcBand: downPromote ? downPromote.srcBand : undefined
          });
          if (c) {
            var k = c.band + '|' + (c.org && c.org.top) + '|' + c.title;
            if (usedK[k]) continue;
            usedK[k] = 1;
            return c;
          }
        }
        return null;
      }
      slots.forEach(function (cl) {
        if (cl === 'own') { list.push(own); var ok = own.band + '|' + (own.org && own.org.top) + '|' + own.title; usedK[ok] = 1; return; }
        var got = null;
        if (cl === 'lineup') {
          /* 上移席：在更高层级里抽一个 band。掷中同线部门池时标「条线上移」，
           * 否则在全部政府部门里抽、标「跨层级上移」——晋升不一定留在
           * 同业务的科室/厅局（用户 2026-11-16）。 */
          var lb = higherBands[Math.floor(rng.next() * higherBands.length)];
          var sl2 = lb ? OF.lineDeptPool(lb,
            s.post.deptName || (s.post.org && s.post.org.top) || '', s.post) : [];
          var fl2 = lb ? OF.bandDeptPool(lb) : [];
          var up2 = (sl2.length && fl2.length && rng.next() < 0.5) ? sl2
            : (fl2.length ? fl2 : sl2);
          if (up2.length) {
            got = govCand(attemptN++, false, up2, lb);
            if (got) got.tag = (up2 === sl2) ? '条线上移' : '跨层级上移';
          }
          if (!got) got = govCand(attemptN++);
        } else if (cl === 'gov') {
          got = govCand(attemptN++);
        } else {
          got = sysPick(cl);
          if (!got) got = govCand(attemptN++);   /* 绝对兜底：系统口实在无岗才补政府 */
        }
        if (!got) return;
        got.type = 'promote';
        if (cl === 'lineup') { if (!got.tag) got.tag = '条线上移'; }
        else if (cl !== 'gov') got.tag = '跨条块·系统口';
        list.push(got);
      });
      list = dedupe(list, s).slice(0, capN);
      /* 先剔除建制职级不符的席位再补足；否则最后校验会把已经“满额”的池删少。 */
      if (ST.svc.office) list = list.filter(function (c) { return ST.svc.office.assess(s, c, type).ok; });
      /* 补足：系统口席位（如低职级本层级没有 court/proc 岗位）回退政府后，
       * 生成的政府候选可能与既有政府岗撞重被 dedupe 去掉，导致不足 capN
       * （syspooltest 实测 lv3/5/6/7 出现 7≠8）。这里再生成不重复候选填满，
       * 避免「晋升池永远少一岗」。top-up 仍走 govCand，inner-born 受 crossLeft
       * 约束、不会借机抬高跨层级率。 */
      function addPromotion(c) {
        if (!c || ST.svc.office && !ST.svc.office.assess(s, c, type).ok) return;
        c.type = 'promote';
        list = dedupe(list.concat(c), s);
      }
      for (var topGuard = 0; list.length < capN && topGuard < 48; topGuard++) {
        addPromotion(govCand(attemptN++));
      }
      /* The real unit list can make the first department's random pool very
       * small. Walk eligible agencies explicitly before trying new regions. */
      if (list.length < capN) {
        var fillBands = Array.from(new Set(pool));
        if (fillBands.indexOf(curBand) >= 0) {
          fillBands = [curBand].concat(fillBands.filter(function (b) { return b !== curBand; }));
        }
        fillBands.forEach(function (b) {
          var ds = lawCls && !lawWide ? OF.lawDeptPool(b, lawCls) : OF.bandDeptPool(b);
          if (PP.kindAt(b, to) === 'chief' && C.deptPoolFit) ds = C.deptPoolFit(b, ds, to);
          for (var di = 0; list.length < capN && di < ds.length; di++) {
            var x = govCand(attemptN++, false, [ds[di]], b);
            if (x && b === curBand && to <= 3) x.tag = '借调';
            addPromotion(x);
          }
        });
      }
      if (isColdRevive) list.coldRevive = true;
    } else if (type === 'reuse') {
      /* 6.6 五类重用向。「升任常务副职」只有在真设常务的层级才成立：
       * 政府常务副职（县/市/省的副县长/副市长/副省长、部委常务副部长）由
       * P.execGate 按 band 判，市局、县局、乡镇不设常务，故不能凭职级硬开。 */
      var bandNow = (s.post && s.post.band) || 'county';
      var srcSysR = OF.srcSys(s);
      /* 副书记来源判定（2026-12-09 用户）：现任是委员会本级副书记（班子第二/
       * 三把手）。其重用/轮岗不得回普通常委（常委兼部长/秘书长/政法委书记/
       * 纪委书记）——降序使用；gov 副职也不再带常委身份，「升任常务副职」席
       * 同关（副书记→常务副职是降序，不是升任）。副书记的现实去向：异地
       * 副书记（平级交流）、上级正副职（晋升向），本级政府正职（县长/市长，
       * 晋升向）。须先于 hasExec 定义（常务席按它关）。 */
      var srcIsSec = (function () {
        var p = s.post || {};
        if (String(p.title || '') !== '副书记' || (p.kind || '') !== 'deputy') return false;
        var sys = OF.srcSys(s);
        if (sys !== 'party' && sys !== 'committee') return false;
        var d = postDeptName(p), cl = C.cmtLabel ? C.cmtLabel(p.band) : '';
        return !!(cl && d && d.indexOf(cl) >= 0 &&
          !(C.PARTY_DEPTS || []).some(function (pd) { return d.indexOf(pd.name) >= 0; }));
      })();
      /* 「升任常务副职」按**落点系统**判可设（2026-12-09 用户主线审查修正）：
       * 该席的落点是政府本级副职（常务副县长/副市长/副省长）或公安系统
       * 常务副局长——能否设常务由落点机关的编制口径定，不是来源系统。
       * 旧写法按来源系统判，市委常委（party）被 party 机关「不设常务」
       * 挡死，出不了常务副市长——现实里「常委→常务副市长」是常规重用
       * 路径（常务副的落点是政府副职）。公安来源保留 police 口径
       * （市公安局副局长→常务副局长）；其余来源落点都是政府副职，按 gov 判。
       * 副书记来源不开此席（2026-12-09 用户）：副书记→常务副职是降序使用。 */
      var hasExec = !srcIsSec &&
        (PP.canExec ? PP.canExec(bandNow, srcSysR === 'police' ? 'police' : 'gov', lv)
          : ([4, 6, 8, 10].indexOf(lv) >= 0));
      /* exec 席的候选生成同口径（2026-12-09 用户主线审查）：mkR 里 execSys
       * 原样传来源系统，市委常委的常务预检仍被 party 机关「不设常务」退回
       * 普通副职——席开了、候选出不来。落点系统统一：公安来源落公安常务，
       * 其余来源落政府常务（常务副县长/副市长/副省长）。 */
      var execSysR = srcSysR === 'police' ? 'police' : 'gov';
      var kinds = [
        /* circle 不在此硬编码（2026-11-25 #304）：重用向的含金量由落到具体
         * 岗位后 PP.circleOf 按入常/组委会身份确定性赋值，设计意图硬编码
         * （如「升任常务副职」1.00）会与新口径冲突。core 仍为设计意图值。 */
        hasExec ? { tag: '升任常务副职', kind: 'exec', core: 0.70 }
                : { tag: '转任要害部门', kind: 'deputy', core: 1.00 },
        { tag: '进入委员会常委会', kind: 'deputy', core: 0.70 },
        { tag: '转任要害部门', kind: 'deputy', core: 1.00 },
        { tag: '转任更重要平台', kind: 'deputy', core: 0.70, rePlaces: true },
        { tag: '条块互换', kind: 'deputy', core: 0.45, rePlaces: true },
        /* 下派乡镇（2026-11-18 用户：基层履历被看重——县住建局长→镇镇长、
         * 发改委主任→乡党委书记、部门副职→副镇长，都是常规重用路径，此前
         * 被异地重抽+层级池整体冲掉）。仅科级（lv≤3）开放：副处级以上不再
         * 落乡镇（BAND_POOL 无合法岗位）。乡镇正副职与镇委员会书记见 toTown 分支。
         * 部委来源不开此席（2026-12-12 审计 A2）：部委干部下基层是挂职锻炼
         * （临时安排），不是重用任职——重用池不出部委（KIND_SEQ 处按来源关）。 */
        { tag: '下派乡镇', kind: 'chief', core: 0.45, toTown: true }
      ];
      /* 平级重用池 6 岗：6 席**全部**按五口 POOL_W（48/30/12/10/0）配额抽。
       * 抽到政府口的席位轮流套 6.6 的四类重用向（常务副职／进班子／要害部门／上平台／
       * 条块互换），抽到系统口的就是「转任系统口」——县长转人大主任、副县长转法院院长
       * 都是常规安排。此前前 4 席先塞政府口、末 2 席才抽四口，政府口实测占到 81%，
       * 与 60% 差太远。 */
      var capR = (OF.CAP && OF.CAP.reuse) || 6;
      s._reuseSeq = (s._reuseSeq || 0) + 1;   /* 重用向抽样批号（见 gov 席 ksRng） */
      var govKinds = kinds;
      /* 政府口席位轮转序：常务/要害 → 要害 → 更重要平台（跨地区）→ 条块互换。
       * 此前按 gIdx%5 顺转，而政府口通常只分到 2~3 席，跨地区的两类几乎轮不到
       * （实测「转任更重要平台」仅 2~21%、「条块互换」≈0）。
       * 2026-11-17：改为每席独立随机抽（独立子流，不扰动主候选流）——四类
       * 重用向都有机会出现，符合现实重用去向的多样性。
       * 2026-11-18 用户：加强条线-地方的交流——「条块互换」提权到与「要害
       * 部门」并列（部门副职↔地方政府办/ other 条线部门是常规交流路径）。 */
      var KIND_SEQ = [0, 2, 3, 4, 4];
      /* 科级开放「下派乡镇」席；部委来源不开（2026-12-12 审计 A2：部委干部
       * 下基层是挂职锻炼，不是重用任职——重用池不出部委） */
      if (lv <= 3 && bandNow !== 'central') KIND_SEQ = [0, 2, 3, 4, 4, 5];
      /* 重用池也按来源口取配额与部门亲和（同晋升池，2026-11-16） */
      var lawClsR = OF.isLawSrc(s) ? OF.srcClass(s) : null;
      var lawWideR = !!lawClsR && OF.hadGovBoardExp(s) && rng.next() < 0.30;
      /* 来源入常判定（2026-12-09 用户：入常干部重用不掉帽子）——已入常来源的
       * 政府副职候选强制带常委身份（市委常委→常委兼副市长、县委常委→常委兼
       * 县副县长），不再出「未入常的普通副职」。 */
      var srcCmtR = !!(ST.svc.appoint && ST.svc.appoint.orgMembership &&
        ST.svc.appoint.orgMembership(null, s.post || {}).committee);
      /* 主官来源判定（2026-12-09 用户主线审查）：现任是政府正职主官（县长/市长/
       * 省长/镇长）或委员会本级书记/主席。主官跨地区平调落「异地部门正职」是
       * 边缘化安排——现实里县委书记跨市交流是进常委班子（晋升向）或异地任
       * 主官，跨市当外市局长不是重用。三类平调席（转任要害部门/转任更重要
       * 平台/条块互换）的异地 chief 席强制改本地（见 gov 席 bR 处）；本地
       * chief 保留（现实过渡安排）。异地政府主官已被 chiefToGovChief 拦截
       * （书记→同级政府主官），此处只需压部门正职。 */
      var srcIsChief = (function () {
        var p = s.post || {};
        if ((p.kind || '') !== 'chief') return false;
        var t = String(p.title || '');
        if (C.GOV_CHIEF && C.GOV_CHIEF.test(t)) return true;
        var sys = OF.srcSys(s);
        if ((sys === 'party' || sys === 'committee') && (t === '书记' || t === '主席') && C.cmtLabel) {
          var d = postDeptName(p), cl = C.cmtLabel(p.band);
          if (cl && d && d.indexOf(cl) >= 0 &&
              !(C.PARTY_DEPTS || []).some(function (pd) { return d.indexOf(pd.name) >= 0; })) return true;
        }
        return false;
      })();
      /* 与现任同地同机关同职级的候选是「假调动」（只换称谓/头衔），不占席——
       * 副县长重用池曾出现「副县长@随云县人民政府」自己顶自己、发改主任
       * 重用池出现「主任@县发展改革委员会」。同机关**异地**是常规重用
       * （用户 2026-11-16：可以考虑异地更发达地方的本部门），不在此列。 */
      var sameAsCur = function (c) {
        var p = s.post || {};
        /* 常务降普通副职（exec→deputy）：title 去常务前缀相同视为同岗候选
         * （2026-11-25 用户：重用池把现任常务岗再出一遍，剥掉常务前缀的普通
         * 副职是假调动，不因 kind 不同放行）。须先于 standing 豁免判定——
         * 候选副职掷出 standing 也只是副职掷骰，不是「追加常委身份」的真重用。 */
        var execDown = p.kind === 'exec' && (c.kind || '') === 'deputy' &&
          String(c.title || '').replace(/^常务/, '') === String(p.title || '').replace(/^常务/, '');
        /* 入常重用豁免（用户 2026-11-17 例：副市长→市委常委兼副市长，分管领域
         * 不变）：候选新带常委身份（standing）而现任不带、且候选头衔体现新身份
         * （title 与现任不同）时，同岗同地也是真重用。头衔与现任完全相同的
         * （如「副县长」候选仅 standing 掷骰不同）不豁免——那是同岗换掷骰，
         * 不是追加常委身份（2026-11-25 用户：重用池把现任岗再出一遍）。
         * execDown（常务降普通副职）不豁免——那是降级，standing 只是副职掷骰。 */
        if (!execDown && c.standing && !p.standing && String(c.title || '') !== String(p.title || '')) return false;
        var topC = (c.org && c.org.top) || '', topP = p.deptName || (p.org && p.org.top) || '';
        if ((c.lv || 0) !== (s.lv || 0)) return false;
        if (!execDown && (c.kind || '') !== (p.kind || '')) return false;
        /* 机关名全等 = 同地同机关，优先于辖区字段判定。政府主官 org.top 已含
         * 辖区（「石鼓市人民政府」），异地重抽只改 prov/county 字段、机关名仍
         * 与现任全等时，不能因字段异地漏判同岗（2026-11-25 用户石鼓市长实例：
         * 候选 city=石鼓市 但 prov/county 被重抽，sameAsCur 误判异地放行）。 */
        if (topC && topC === topP) {
          /* 部委内设岗（2026-12-12 管理权限口径）：部委无辖区可换，机关名恒同——
           * 同部委但司局/处室/科不同是真实的部内流动，不算假调动 */
          if (c.band === 'central' || p.band === 'central') {
            var orgC = c.org || {}, orgP = p.org || {};
            if ((orgC.mid || '') !== (orgP.mid || '') ||
                (orgC.sec || '') !== (orgP.sec || '') ||
                (orgC.sub || '') !== (orgP.sub || '')) return false;
          }
          return true;
        }
        /* 乡镇主官互斥（用户 2026-11-18 截图：镇委书记的重用池又出了「条块互换·
         * 镇长@本镇人民政府」）。镇委书记与镇长是同一乡镇班子的两顶正职帽子，
         * 头衔甚至串成「委员会副书记、政府组委会书记、镇长」——同辖区同职级
         * 同为 chief、机关又是本镇政府/镇委员会时视为同岗，不能当重用去向。
         * 县级及以上不套此规：县委办主任↔县局局长是合法条块互换。 */
        if ((c.band === 'town' || p.band === 'town') && (c.kind || '') === 'chief' && (p.kind || '') === 'chief') {
          var chiefOrg = /人民政府$|委员会$|工委$/;
          if (chiefOrg.test(topC) && chiefOrg.test(topP)) {
            var spT = c.prov === p.prov && c.city === p.city && c.county === p.county;
            if ((c.band === 'town' || p.band === 'town') && c.town && p.town) spT = spT && c.town === p.town;
            if (spT) return true;
          }
        }
        var samePlace = c.prov === p.prov && c.city === p.city && c.county === p.county;
        /* 乡镇级才看 town；county 及以上候选的 town 只是住居地噪声
         * （玩家 post 可能没有 town 字段，不能因它漏判同地） */
        if (samePlace && (c.band === 'town' || p.band === 'town') && c.town && p.town) {
          samePlace = c.town === p.town;
        }
        if (!samePlace) return false;
        /* 委员会本级短名 vs 全称（「市委」vs「临州市委员会」）：同地同头衔、
         * 双方机关都是本级委员会本身时是同一顶帽子（2026-12-09：市委副书记
         * 重用池出自己——sysPosts 的 dept 是 cmtLabel 短名，与玩家 post 的
         * 全称 deptName 对不上，deptRoot 对纯委员会名双双归空，
         * deptLineMatch 判不出）。政法委副书记等党委工作部门含部门名，
         * 不被误判（PARTY_DEPTS 排除）。 */
        if ((c.title || '') === (p.title || '') && C.cmtLabel) {
          var clS = C.cmtLabel(c.band || p.band);
          if (clS) {
            var isCmtOrg = function (n) {
              n = String(n || '');
              return n.indexOf(clS) >= 0 &&
                !(C.PARTY_DEPTS || []).some(function (pd) { return n.indexOf(pd.name) >= 0; });
            };
            if (isCmtOrg(topC) && isCmtOrg(topP)) return true;
          }
        }
        return OF.deptLineMatch(OF.deptRoot(topC, c), OF.deptRoot(topP, p));
      };
      var qR = OF.quota(capR, rng, OF.poolWFor(s), OF.boostForPity(s, OF.poolWFor(s))), seqR = [];
      Object.keys(qR).forEach(function (cl) {
        for (var j = 0; j < qR[cl]; j++) seqR.push(cl);
      });
      if (seqR.every(function (x) { return x === 'gov'; })) seqR[seqR.length - 1] = 'party';
      /* 「进入委员会常委会」专席（2026-11-16 用户：副县长→县委常委兼部长是
       * 平级正路，不能靠「转任系统口」碰运气）。按**是否带常委会身份**取岗、
       * 不按来源系统设卡：本级党委常委兼部门正职（组织/宣传/统战/政法委书记）、
       * 纪委书记，已入常者另见书记/副书记——入常门槛统一由 sysPool 把关。
       * 来源未到班子级（科长/局长）时本级无此岗，该席自动回落政府口。
       * 副书记来源不开此席（2026-12-09 用户）：已在常委会内，「进常委会」
       * 不成立，回常委岗又是降序——该席直接留政府口。 */
      if (seqR.indexOf('gov') >= 0 && !srcIsSec) {
        var stAvail = OF.sysPool(s, lv).some(function (p) {
          return p.band === bandNow && OF.isCmtPoolEntry(p);
        });
        if (stAvail) seqR[seqR.indexOf('gov')] = 'standing';
      }
      var usedKeyR = {};
      var gIdx = 0, sysR = 0;
      for (i = 0; i < seqR.length; i++) {
        var clR = seqR[i];
        var cR = null;
        if (clR === 'standing') {
          cR = OF.sysOffer(s, rng, { lv: lv, band: bandNow, standingOnly: true, core: pickCore(rng),
            /* 入常来源的专席同样加权本级副书记（常委→副书记是主线，2026-12-09） */
            secBoost: srcCmtR ? 4 : undefined, secBand: bandNow });
          if (cR) { cR.tag = '进入委员会常委会'; }
          else { seqR[i] = 'gov'; clR = 'gov'; }   /* 兜底：该席转普通政府口 */
        }
        if (clR === 'gov') {
          /* kind-seq 子流带批次号：旧 tag 只含 lv+gIdx，rng.at 对同一 gIdx 每批
           * 重放同一序列——重用向变成「固定模式」（部分来源永远抽不到下派
           * 乡镇席）。s._reuseSeq 每次组池 +1，让每批重洗（2026-11-18）。 */
          var ksRng = ST.svc.rng.at((s.seed != null ? s.seed : 1) ^ 0x3c6f,
            'kind-seq|' + lv + '|' + gIdx + '|' + (s._reuseSeq || 0));
          var kR = govKinds[KIND_SEQ[Math.floor(ksRng.next() * KIND_SEQ.length)]];
          gIdx++;
          /* 重用向要真的换平台：辖区与机关都变，否则就是原地不动。
           * 异地概率按层级（2026-11-18 用户口径：县级及以下重用大部分留本县，
           * 副处级之后才逐步跨地区交流；「A 地部门副职→B 地部门副职」要少）。
           * 2026-11-18 二次下调：整体异地含量再降一档（厅级 0.60/处级 0.35/科级 0.20）。 */
          var crossPR = lv >= 6 ? 0.60 : (lv >= 4 ? 0.35 : 0.20);
          var doMove = kR.rePlaces ? (rng.next() < crossPR) : false;
          /* 下派乡镇席（kR.toTown，2026-11-18 用户：基层履历被看重——县住建局长→
           * 镇镇长、发改委主任→乡党委书记、部门副职→副镇长都是常规重用路径）。
           * 一半出镇委员会书记（党委口 sysOffer），一半出镇长/副镇长（政府口）；
           * 本县为主（85%），少数跨县交流。lv≥4 无乡镇合法岗位，KIND_SEQ 已关。 */
          if (kR.toTown) {
            var ttMove = rng.next() < 0.15;
            if (rng.next() < 0.5) {
              cR = OF.sysOffer(s, rng, { lv: lv, cls: 'party', band: 'town', core: kR.core, circle: kR.circle, noMove: !ttMove });
              if (cR) cR.tag = kR.tag;
            }
            if (!cR) {
              cR = PP.candidate(s, rng, {
                band: 'town', lv: lv, kind: PP.kindAt('town', lv, PP.titleAt('town', lv)),
                circle: kR.circle, core: kR.core, rePlaces: ttMove || undefined, vary: 'r' + i
              });
              if (cR) cR.tag = kR.tag;
            }
          } else {
          /* 流动池按来源管理权限锁（2026-12-12 审计 A2）：重用候选不再直接取
           * BAND_POOL——县乡科级不出县、部委不出部、处级锁市、省直留省直。 */
          var bR = kR.rePlaces ? (doMove ? OF.moveBands(s, lv)[Math.floor(rng.next() * OF.moveBands(s, lv).length)] : bandNow) : bandNow;
          /* 主官来源的异地部门正职压制（2026-12-09 用户主线审查，见 srcIsChief）：
           * 县委书记重用池曾 14% 出「异地市局局长」——跨市当外市局长是边缘化，
           * 不是重用。主官来源的三类平调席掷出异地且落点是 chief（部门正职）
           * 时强制改本地；inner（省厅处长）与 deputy 席不动。掷骰照常消耗，
           * 不扰动候选流。 */
          var kindR0 = kR.kind === 'exec' ? 'exec' : PP.kindAt(bR, lv, PP.titleAt(bR, lv));
          if (doMove && srcIsChief && kindR0 === 'chief' &&
              (kR.tag === '转任要害部门' || kR.tag === '转任更重要平台' || kR.tag === '条块互换')) {
            doMove = false;
            bR = bandNow;
          }
          /* 「转任要害部门」的部门池按来源口亲和，**不排除本部门**——
           * 异地（更发达地方）的本部门也是常规重用路径（用户 2026-11-16）。
           * 同地同机关只换称谓的假调动由下方 sameAsCur 强制异地重抽剔除。
           * 绑定前置部门按来源职级过滤（lv3 局长不得被推县公安局局长）。 */
          var keyPool = OF.deptPoolFit(bR,
            lawClsR && !lawWideR ? OF.lawDeptPool(bR, lawClsR) : (KEY_DEPTS[bR] || []), lv);
          var keyR = null;
          for (var ki = 0; ki < keyPool.length; ki++) {
            var kd2 = keyPool[(i + ki) % keyPool.length];
            if (!usedKeyR[kd2]) { keyR = kd2; break; }
          }
          if (!keyR) keyR = keyPool[i % Math.max(1, keyPool.length)];
          if (keyR) usedKeyR[keyR] = 1;
          /* 平级重用的岗位身份按目标层级阶梯取，不能硬编码 deputy——
           * 正职平级转任要害部门仍是正职（县发改主任→县财政局长），硬编码 deputy
           * 会产出「kind=deputy 却顶着局长头衔」的错配候选，落地成「经××人民政府
           * 研究决定：任××局长」的越权文书（政府组成部门正职须经本级党委提名→
           * 民大常委会决定任命，2026-11-16 用户对照《地方组织法》核实）。 */
          var kindR = kR.kind === 'exec' ? 'exec' : PP.kindAt(bR, lv, PP.titleAt(bR, lv));
          var mkR = function (vy, forceMove) {
            /* chief 岗的部门池按来源职级剔绑定前置岗（副县长兼公安局长 lv4、
             * 常委兼部长 lv4——lv3 来源重用池不得出现，2026-11-18）。
             * exec 席（升任常务副职）落本系统机关，不受 chief 绑定表约束——
             * 市公安局副局长→常务副局长是现实路径，公安局不能被滤掉。 */
            /* 专业口不轻易跨（2026-11-18 用户）：政法/纪检来源的政府席一律钉
             * 政法系统部门池（公安/司法行政），「转任要害部门」席不再豁免——
             * 公安副局长「转任要害部门」出在发改/财政是跨口硬跳。任过政府
             * 主官/班子成员（lawWideR）才放开全部门。 */
            var dpR = (lawClsR && !lawWideR)
              ? OF.lawDeptPool(bR, lawClsR) : OF.bandDeptPool(bR);
            if (kindR === 'chief') dpR = OF.deptPoolFit(bR, dpR, lv);
            return PP.candidate(s, rng, {
              band: bR, lv: lv, kind: kindR, circle: kR.circle, core: kR.core,
              execSys: execSysR,
              /* 入常来源的政府副职候选强制带常委身份（不掉帽子，2026-12-09）；
               * 副书记来源除外——回常委级副职是降序使用，20% 入常掷骰同关
               * （noCmt，2026-12-09 用户） */
              cmtKeep: srcCmtR && !srcIsSec && kindR === 'deputy' || undefined,
              noCmt: srcIsSec || undefined,
              dept: kR.tag === '转任要害部门' ? keyR : undefined,
              deptPool: dpR.length ? dpR : undefined,
              rePlaces: forceMove || doMove || undefined,
              /* 异地重用择向更发达地方（用户 2026-11-16）——只用于「含量相当」的
               * 平调（条块互换、异地要害部门同岗重用）；含量提升的重用（升任常务、
               * 转任更重要平台）不按地区压制：发达县县长去欠发达县任县委书记
               * 也是重用，含量更高更说明是重用（用户 2026-11-17）。 */
              developed: doMove && (kR.tag === '条块互换' || kR.tag === '转任要害部门') || undefined,
              vary: vy
            });
          };
          cR = mkR('r' + i);
          }
          /* 假调动强制异地重抽：同职级同名机关（含跨省重名县，屏幕上仍是
           * 本单位）或同地同线根机关（只换称谓）都算。异地同部门是常规
           * 重用路径（用户 2026-11-16）；仍失败则弃席，由补足循环填真岗。 */
          var topCurR = s.post ? (s.post.deptName || (s.post.org && s.post.org.top) || '') : '';
          var isFakeR = function (c) {
            if (!c) return false;
            var p = s.post || {};
            /* 常务降普通副职（exec→deputy）：title 去常务前缀相同视为同岗（同 sameAsCur）。
             * 须先于 standing 豁免判定——候选副职掷出 standing 也只是副职掷骰。 */
            var execDownR = p.kind === 'exec' && (c.kind || '') === 'deputy' &&
              String(c.title || '').replace(/^常务/, '') === String(p.title || '').replace(/^常务/, '');
            /* 入常重用豁免（同 sameAsCur）：仅候选头衔体现新身份（title 与现任
             * 不同）时才豁免，同头衔仅 standing 掷骰不同不豁免；execDown 不豁免。 */
            if (!execDownR && c.standing && !p.standing && String(c.title || '') !== String(p.title || '')) return false;
            if ((c.lv || 0) !== (s.lv || 0)) return false;
            if (!execDownR && (c.kind || '') !== (p.kind || '')) return false;
            var topC = (c.org && c.org.top) || '';
            if (topC && topC === topCurR) {
              /* 部委内设岗：同部委不同司局/处室/科是真实部内流动（同 sameAsCur） */
              if (c.band === 'central' || p.band === 'central') {
                var orgC2 = c.org || {}, orgP2 = p.org || {};
                if ((orgC2.mid || '') !== (orgP2.mid || '') ||
                    (orgC2.sec || '') !== (orgP2.sec || '') ||
                    (orgC2.sub || '') !== (orgP2.sub || '')) return false;
              }
              return true;
            }
            return sameAsCur(c);
          };
          var fk = 0;
          /* 下派乡镇席不走 mkR 重抽（其生成参数在 toTown 分支内）；撞假调动
           * （玩家已是同镇同职）直接弃席，由补足循环填真岗。 */
          while (cR && !kR.toTown && isFakeR(cR) && fk++ < 5) cR = mkR('r' + i + 'f' + fk, true);
          if (cR && !kR.toTown && isFakeR(cR)) cR = null;
          if (cR && kR.toTown && isFakeR(cR)) cR = null;
          if (cR) cR.tag = kR.tag;
        } else if (clR !== 'standing') {
          /* 高层级下地方只去主官岗（见 sysOffer.downChief） */
          var srcBandR = (s.post && s.post.band) || bandNow;
          /* 副书记来源不回常委（noCmtChief，2026-12-09 用户）；入常来源加权
           * 本级副书记（常委→副书记是主线，secBoost）。 */
          var downReuse = OF.downExchange(s, lv);
          cR = OF.sysOffer(s, rng, { lv: lv, cls: clR, core: pickCore(rng),
            excludeIdle: true, downChief: true, downExchange: !!downReuse, srcBand: srcBandR,
            /* 系统口候选同走管理权限锁（2026-12-12 审计 A2）：县里科员的
             * 系统口重用不得冒出省/部委岗 */
            bands: OF.moveBands(s, lv),
            noCmtChief: srcIsSec || undefined,
            secBoost: srcCmtR ? 4 : undefined, secBand: bandNow });
          var sy2 = 0;
          while (cR && sameAsCur(cR) && sy2++ < 5) {
            cR = OF.sysOffer(s, rng, { lv: lv, cls: clR, core: pickCore(rng),
              rePlaces: true, excludeIdle: true, downChief: true,
              downExchange: !!downReuse, srcBand: srcBandR,
              bands: OF.moveBands(s, lv),
              noCmtChief: srcIsSec || undefined,
              secBoost: srcCmtR ? 4 : undefined, secBand: bandNow });
          }
          if (cR) { cR.tag = cR.band === 'town' ? '下派乡镇' : '转任系统口'; sysR++; }
        }
        if (!cR || sameAsCur(cR) || OF.chiefToGovChief(s, cR)) continue;   /* 假调动/书记→政府主官不占席，弃席由补足循环填真岗 */
        cR.type = 'reuse';
        list.push(cR);
        list = dedupe(list, s);
      }
      if (!sysR && list.length) {
        var downFallbackR = OF.downExchange(s, lv);
        var scR = OF.sysOffer(s, rng, { lv: lv, bands: OF.moveBands(s, lv),
          excludeIdle: true, downChief: !!downFallbackR,
          downExchange: !!downFallbackR,
          srcBand: downFallbackR ? downFallbackR.srcBand : undefined });
        if (scR && !sameAsCur(scR)) { scR.type = 'reuse'; scR.tag = '转任系统口'; list[list.length - 1] = scR; }
      }
      list = dedupe(list, s).slice(0, capR);
      /* 6.5 T21：平级重用固定岗数。两个「转任要害部门」若抽到同一机关会被去重掉，
       * 会少一岗，这里补足。 */
      for (i = 0; list.length < capR && i < 20; i++) {
        /* 补足循环同口径走管理权限锁（2026-12-12 审计 A2/A3：此前的
         * `bp[(i+1)%bp.length]` 无来源域过滤，是跨 band 污染最大来源） */
        var bp = OF.moveBands(s, lv);
        var bT = bp[(i + 1) % bp.length];
        var dpT = OF.deptPoolFit(bT,
          (lawClsR && !lawWideR) ? OF.lawDeptPool(bT, lawClsR) : OF.bandDeptPool(bT), lv);
        /* 补足岗同属「转任更重要平台」，主官来源的异地 chief 同口径压制
         * （2026-12-09 用户主线审查，见 srcIsChief 与 gov 席 bR 处）——
         * 此前补足循环无压制，县委书记池 14% 异地局长大半从这里漏出。 */
        var mvT = rng.next() < crossPR;
        if (mvT && srcIsChief &&
            PP.kindAt(bT, lv, PP.titleAt(bT, lv)) === 'chief') mvT = false;
        var cT = PP.candidate(s, rng, {
          band: bT, lv: lv, kind: PP.kindAt(bT, lv, PP.titleAt(bT, lv)),
          /* 补足岗同属「转任更重要平台」（含量提升）：辖区按层级掷骰异地，
           * 不再无条件强制（2026-12-09 用户：异地比例过高）。
           * 入常来源副职保留常委身份（不掉帽子，同主循环口径）。 */
          core: pickCore(rng), rePlaces: mvT, vary: 'rt' + i,
          cmtKeep: srcCmtR && !srcIsSec || undefined,
          noCmt: srcIsSec || undefined,
          deptPool: dpT.length ? dpT : undefined
        });
        if (!cT || sameAsCur(cT) || OF.chiefToGovChief(s, cT)) continue;   /* 补足也不得推当前岗或书记→政府主官（与主循环同口径） */
        cT.type = 'reuse';
        cT.tag = '转任更重要平台';
        list.push(cT);
        list = dedupe(list, s);
      }
    } else if (type === 'idle') {
      /* m16562③：明升暗降——由 engine.js 的退休/健康特判触发时（s._idleLvUp=true），
       * 候选闲职的职级要跟着升一级（明升），落点仍是闲职（暗降）。
       * 常规「平调闲职」（任期届满／临退休未晋升／健康失能）则职级不变。
       * 注意：这里必须用 _idleLvUp 而不是 _nearRetirePlacing —— 后者只表达「为什么退二线」，
       * 曾经的写法会让临退休平调、健康平调也被上抬一级，与「职级不变」的口径冲突。 */
      var lvIdle = s._idleLvUp ? Math.min(12, lv + 1 + (s._skipLevel ? 1 : 0)) : lv;
      /* 2026-12-15 用户裁定：副国级（lv11）及以上不存在闲职——破格提拔叠加
       * 明升暗降时落点职级可能算到 lv11，无合法闲职落点，返回空池走
       * directPromote 兜底（正常晋升，不产生闲职形态）。 */
      if (lvIdle >= 11) return [];
      var capI = (OF.CAP && OF.CAP.idle) || 2;
      for (i = 0; i < capI; i++) {
        cand = PP.idleCandidate(s, rng, { lv: lvIdle, slot: i });
        if (!cand) continue;
        cand.type = 'idle';
        cand.tag = s._idleLvUp
          ? ('明升暗降·' + (s._nearRetirePlacing || '') + '·闲职')
          : (s._nearRetirePlacing ? ('退居二线·' + s._nearRetirePlacing + '·闲职') : '闲职');
        list.push(cand);
      }
    } else if (type === 'rotate') {
      var b3 = (s.post && s.post.band) || 'county';
      /* 交流轮岗池 4 岗（用户 2026-11-08）：现实里党委、人大、法检监与政府部门
       * 之间定期互调（6.7 跨条块交流），故四席都按五口 POOL_W 配额抽；
       * 一个系统口都没抽到时保底换一席，否则玩家在整局里可能一直轮不到系统口。 */
      var capT = (OF.CAP && OF.CAP.rotate) || 4, sysT = 0;
      /* 轮岗池也按来源口取配额与部门亲和（2026-11-16） */
      var lawClsT = OF.isLawSrc(s) ? OF.srcClass(s) : null;
      var lawWideT = !!lawClsT && OF.hadGovBoardExp(s) && rng.next() < 0.30;
      /* 来源入常判定（2026-12-09：入常干部轮岗不掉帽子，同重用池口径） */
      var srcCmtT = !!(ST.svc.appoint && ST.svc.appoint.orgMembership &&
        ST.svc.appoint.orgMembership(null, s.post || {}).committee);
      /* 副书记来源判定（2026-12-09 用户，同重用池 srcIsSec 口径）：
       * 轮岗同样不得回普通常委，gov 副职不再带常委身份。 */
      var srcIsSecT = (function () {
        var p = s.post || {};
        if (String(p.title || '') !== '副书记' || (p.kind || '') !== 'deputy') return false;
        var sys = OF.srcSys(s);
        if (sys !== 'party' && sys !== 'committee') return false;
        var d = postDeptName(p), cl = C.cmtLabel ? C.cmtLabel(p.band) : '';
        return !!(cl && d && d.indexOf(cl) >= 0 &&
          !(C.PARTY_DEPTS || []).some(function (pd) { return d.indexOf(pd.name) >= 0; }));
      })();
      var qT = OF.quota(capT, rng, OF.poolWFor(s), OF.boostForPity(s, OF.poolWFor(s))), seqT = [];
      Object.keys(qT).forEach(function (cl) {
        for (var j = 0; j < qT[cl]; j++) seqT.push(cl);
      });
      if (seqT.every(function (x) { return x === 'gov'; })) seqT[seqT.length - 1] = 'party';
      /* 政法系统内「下放锻炼」（用户 2026-11-16 例：市公安局副科下放乡镇任
       * 派出所所长）：公安来源、科级及以下，轮岗池给一席镇派出所所长（平级
       * 下放，职级不变）。现实依据：新提任派出所所长实行系统内异地交流任职，
       * 年轻干警下派基层派出所锻炼是常规安排。 */
      /* M0 1c：副科旧 lv2 → 新 lv3，下放门槛随新职级平移为 lv<=3。 */
      if (lawClsT === 'police' && lv <= 3) {
        var cDown = PP.candidate(s, rng, {
          band: 'town', lv: lv, kind: 'chief', title: '派出所所长',
          sys: 'police', core: 0.45, circle: 0.50, rePlaces: true, vary: 'down'
        });
        cDown.type = 'rotate';
        cDown.tag = '交流轮岗·下放派出所';
        list.push(cDown);
      }
      for (i = 0; i < seqT.length; i++) {
        var clT = seqT[i];
        var cT3 = null;
        /* 轮岗异地掷骰（2026-12-09 用户：异地比例过高——此前 gov 席无条件
         * rePlaces 强制异地，4 席全外县/外市，把整体异地率顶到 40%+。现实里
         * 交流轮岗以本地区内跨部门为主，异地是少数：科级 0.10、处级 0.25、
         * 厅级以上 0.40，与晋升/重用的分档口径对齐）。 */
        var crossT = lv >= 6 ? 0.40 : (lv >= 4 ? 0.25 : 0.10);
        /* 审计 A4（2026-12-12）：内设出身（科室干部/职级岗）的轮岗以**本机关内
         * 换科室**为主——现实里科员/二主轮岗很少跨机关。约 3/4 的政府口轮岗席
         * 钉来源机关（org.mid/sec 照常重抽＝换科室），跨机关是少数。
         * 领导职务（局长/副局长等 depth1）不在此列，照常跨机关交流。 */
        var innerBornT = !!(s.post && ((s.post.depth || 1) >= 2 ||
          ['inner', 'staff', 'clerk'].indexOf(s.post.kind) >= 0));
        var pinDeptT = innerBornT && rng.next() < 0.75 ?
          (s.post.deptName || (s.post.org && s.post.org.top)) : undefined;
        if (clT === 'gov') {
          var dpT3 = OF.deptPoolFit(b3,
            (lawClsT && !lawWideT) ? OF.lawDeptPool(b3, lawClsT) : OF.bandDeptPool(b3), lv);
          cT3 = PP.candidate(s, rng, {
            band: b3, lv: lv, core: 0.45, rePlaces: rng.next() < crossT, vary: 't' + i,
            /* 入常来源轮岗副职保留常委身份（不掉帽子，2026-12-09）；
             * 副书记来源除外——回常委级副职是降序使用，掷骰同关（2026-12-09 用户） */
            cmtKeep: srcCmtT && !srcIsSecT || undefined,
            noCmt: srcIsSecT || undefined,
            dept: pinDeptT,
            deptPool: dpT3.length ? dpT3 : undefined
          });
          cT3.type = 'rotate';
          cT3.tag = '交流轮岗';
        } else {
          var downRotate = OF.downExchange(s, lv);
          cT3 = OF.sysOffer(s, rng, { lv: lv, cls: clT, core: pickCore(rng), excludeIdle: true,
            /* 系统口轮岗同走管理权限锁（2026-12-12 审计 A2）；
             * 处级以上中央/省直正式交流下地方只落班子/主官岗。 */
            bands: OF.moveBands(s, lv),
            downChief: !!downRotate, downExchange: !!downRotate,
            srcBand: downRotate ? downRotate.srcBand : undefined,
            noCmtChief: srcIsSecT || undefined });
          if (cT3) {
            cT3.type = 'rotate';
            cT3.tag = '交流轮岗·系统口';
            sysT++;
          }
        }
        if (!cT3 || OF.chiefToGovChief(s, cT3)) continue;   /* 书记→政府主官不占轮岗席 */
        list.push(cT3);
        list = dedupe(list, s);
      }
      /* 撞车（同层级同机关同职务）被去重掉时用政府口补足 4 岗 */
      for (i = 0; list.length < capT && i < 40; i++) {
        var dpTf = OF.deptPoolFit(b3,
          (lawClsT && !lawWideT) ? OF.lawDeptPool(b3, lawClsT) : OF.bandDeptPool(b3), lv);
        /* 补足席异地同轮岗主循环口径（掷骰，不再强制，2026-12-09） */
        var cTf = PP.candidate(s, rng, {
          band: b3, lv: lv, core: 0.45, rePlaces: rng.next() < crossT, vary: 'tf' + i,
          /* 补足席同主循环：入常来源副职保留常委身份（2026-12-09）；
           * 副书记来源除外（降序使用，掷骰同关，2026-12-09 用户）；
           * 内设出身钉本机关同主循环口径（2026-12-12 审计 A4） */
          cmtKeep: srcCmtT && !srcIsSecT || undefined,
          noCmt: srcIsSecT || undefined,
          dept: pinDeptT,
          deptPool: dpTf.length ? dpTf : undefined
        });
        if (!cTf || OF.chiefToGovChief(s, cTf)) continue;   /* 补足也不得出书记→政府主官 */
        cTf.type = 'rotate';
        cTf.tag = '交流轮岗';
        list.push(cTf);
        list = dedupe(list, s);
      }
      if (!sysT && list.length) {
        var downFallbackT = OF.downExchange(s, lv);
        var scT = OF.sysOffer(s, rng, { lv: lv, bands: OF.moveBands(s, lv),
          excludeIdle: true, downChief: !!downFallbackT,
          downExchange: !!downFallbackT,
          srcBand: downFallbackT ? downFallbackT.srcBand : undefined });
        if (scT) { scT.type = 'rotate'; scT.tag = '交流轮岗·系统口'; list[list.length - 1] = scT; }
      }
    } else if (type === 'demote') {
      var dl = ST.cfg.ranks.demoteLevel(lv, ST.cfg.powers.demote.steps);
      var b4 = PP.bandPool(dl)[Math.floor(rng.next() * PP.bandPool(dl).length)];
      /* noSecretary：降级落点不应出现「市政府秘书长」这类组成人员正职（2026-11-14） */
      cand = dl === 11 ? PP.sysCandidate(s,rng,{ band:'central', lv:dl, entry:rng.pick(C.centralSeats(dl)) }) :
        PP.candidate(s, rng, { band: b4, lv: dl, core: 0.45, noSecretary: true });
      cand.type = 'demote';
      cand.tag = '降级';
      list.push(cand);
    }

    /* 所有生成、替换、补位路径最终必须通过相同资格闸门。 */
    if (ST.svc.office) {
      var O = ST.svc.office;
      list = list.filter(function (c) {
        if (c.pathSeat) return true;   /* 主官平级路径席：offers 侧绕过主官闸门 */
        var result = O.assess(s, c, type);
        return result.ok;
      });
      if (type === 'reuse' || type === 'rotate') {
        var targetN = (OF.CAP && OF.CAP[type]) || (type === 'reuse' ? 6 : 4);
        /* 来源岗位（repair 分支三与枚举补足共用）：按任职身份交流＝同机关同职务换辖区 */
        var srcPost = s.post || {};
        var srcDept = (srcPost.org && srcPost.org.top) || srcPost.deptName;
        var srcPlace = srcPost.band === 'province' ? srcPost.prov : srcPost.band === 'city' ? srcPost.city :
          srcPost.band === 'county' ? srcPost.county : srcPost.town;
        if (srcPlace && srcDept && srcDept.indexOf(srcPlace) === 0) srcDept = srcDept.slice(srcPlace.length);
        var srcEntry = { dept: srcDept,
          title: srcPost.title, kind: srcPost.kind, sys: srcPost.sys, standing: srcPost.standing };
        for (var repair = 0; list.length < targetN && repair < 120; repair++) {
          var replacement;
          if (repair % 3 === 0) {
            /* 补位系统口同样走管理权限锁：此前无 bands 过滤，
             * 部委/省直科级重用池会漏出地方岗，乡镇也可能漏出上级岗。 */
            var downRepair = OF.downExchange(s, lv);
            replacement = OF.sysOffer(s, rng, { lv: lv, excludeIdle: true,
              bands: OF.moveBands(s, lv), downChief: !!downRepair,
              downExchange: !!downRepair,
              srcBand: downRepair ? downRepair.srcBand : undefined });
          }
          else if (repair % 3 === 1) replacement = PP.candidate(s, rng, {
            /* 补位同口径走管理权限锁（2026-12-12 审计 A2）；
             * 内设出身（轮岗以本机关换科室为主，审计 A4）补位也钉来源机关 */
            band: OF.moveBands(s, lv)[Math.floor(rng.next() * OF.moveBands(s, lv).length)],
            lv: lv, rePlaces: true, developed: true, noSecretary: false,
            dept: (type === 'rotate' && pinDeptT) || undefined
          });
          else {
            replacement = PP.sysCandidate(s, rng, { band: srcPost.band, lv: lv,
              entry: srcEntry,
              rePlaces: true, developed: true, placeSalt: '|repair|' + repair });
            if (replacement) {
              replacement.org = Object.assign({}, srcPost.org, { top: replacement.org.top });
              replacement.line = srcPost.line || replacement.line;
              replacement.clusters = (srcPost.clusters || replacement.clusters).slice();
            }
          }
          if (!replacement) continue;
          replacement.type = type;
          var assessment = O.assess(s, replacement, type);
          if (!assessment.ok) continue;
          replacement.transitionReason = assessment.reason;
          replacement.tag = '按任职身份交流';
          if (!list.some(function (c) { return O.describe(s, c).key === O.describe(s, replacement).key; }))
            list.push(replacement);
        }
        /* 枚举补足（2026-12-12 管理权限口径）：锁市/锁省收窄了候选地理空间，
         * developed 加权抽会整批漏掉低档辖区，随机 repair 补不满 6/4 席
         * （如副书记重用池只剩同市 7 个县名可去）。末段按来源层级的辖区名册
         * 穷举未用键，逐个按「按任职身份交流」口径合成候选——抽象空间
         * 足够（≥targetN）时池必满，空间不足时自然以名册为上限。 */
        if (list.length < targetN) {
          var Nm = ST.content.names;
          /* 中央层无辖区维度（机关名即全部），枚举补足不适用 */
          var placePool = srcPost.band === 'central' ? [] :
            srcPost.band === 'province' ? Nm.prov : srcPost.band === 'city' ? Nm.city :
            srcPost.band === 'county' ? Nm.county : Nm.town;
          for (var pi = 0; pi < placePool.length && list.length < targetN; pi++) {
            var pName = placePool[pi];
            if (pName === srcPlace) continue;   /* 同地同职，assess 也必拒 */
            var sweep = PP.sysCandidate(s, rng, { band: srcPost.band, lv: lv,
              entry: srcEntry,
              place: srcPost.band === 'province' ? { prov: pName }
                : srcPost.band === 'city' ? { city: pName }
                : srcPost.band === 'county' ? { county: pName } : { town: pName } });
            if (!sweep) continue;
            sweep.org = Object.assign({}, srcPost.org, { top: sweep.org.top });
            sweep.line = srcPost.line || sweep.line;
            sweep.clusters = (srcPost.clusters || sweep.clusters).slice();
            sweep.type = type;
            var sweepA = O.assess(s, sweep, type);
            if (!sweepA.ok) continue;
            sweep.transitionReason = sweepA.reason;
            sweep.tag = '按任职身份交流';
            if (!list.some(function (c) { return O.describe(s, c).key === O.describe(s, sweep).key; }))
              list.push(sweep);
          }
        }
      }
    }

    /* A4 冷岗·轮岗向核心加权：玩家当前在冷岗（core≤阈值）时，重用/轮岗候选
     * 的 pv × rotateCoreBias（默认 1.2），引导「换出去」而不是原地等晋升。 */
    var biasCold = false;
    if (MC && MC.coldRevive && MC.coldRevive.enabled && (type === 'reuse' || type === 'rotate')) {
      var thr2 = (MC.coldRevive.coreMax != null ? MC.coldRevive.coreMax : 0.20);
      biasCold = (s.post.core || 0) <= thr2;
    }
    var rotBias = biasCold ? (MC.coldRevive.rotateCoreBias != null ? MC.coldRevive.rotateCoreBias : 1.2) : 1;

    list.forEach(function (c) {
      c.tag = OF.truthfulTag(s, c, type);
      c.transitionReason = OF.reasonFor(s, c, type);
      var r = OF.pvOf(c);
      c.pv = rotBias !== 1 ? Math.min(1, Math.round(r.pv * rotBias * 100) / 100) : r.pv;
      c.pvParts = r.parts;
      c.coreName = OF.coreName(c.core);
      /* signal：目标岗位的培养价值/变动信号四档，独立于 pv、不进 pv，
       * 仅作候选的判定属性 + 显示标注（用户 2026-11-25 拍板）。 */
      c.signal = OF.signalOf(c, s);
    });

    /* 6.5 规则①：晋升类必须严格高一职级（破格提拔 s._skipLevel 时为高两级） */
    var toLv = Math.min(((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1, lv + 1 + (s._skipLevel ? 1 : 0));
    if (type === 'promote') list = list.filter(function (c) { return c.lv === toLv && !OF.isIdlePost(c); });
    list.forEach(function (c) { OF.decorateCandidate(s, c); });
    /* 展示序不按内部含量排（见 candidateOrder），避免排序本身泄漏好坏 */
    list.sort(OF.candidateOrder);

    /* 批内辖区专名避让（2026-11-26 用户截图：晋升/重用批出两个「东岭市人民政府市长」
     * ——两个候选分属不同省，抽名对不同的省算出**同名市/县**，dupKey 含省判为不同岗
     * 都留下，但显示串只到本级名，玩家看到两个同名市长/局长）。同 band 撞本级专名
     * （市/县/镇）就换名重抽（PP.avoidPlaceClash，独立子流不扰动主候选流，同步
     * org.top/deptName）。不剔席——所以 offertest 的 8 岗/promote 职级过滤不受影响，
     * 只是撞名的那个换成本批未用的市/县名。 */
    if (PP.avoidPlaceClash) {
      var usedPl = {}, plRng = ST.svc.rng.at((s.seed != null ? s.seed : 1) ^ 0x51a7e, 'place-clash|' + type + '|' + lv + '|' + (s._offerSeq || 0));
      if (type === 'reuse' || type === 'rotate') {
        /* 玩家现职也占一个显示身份位（键与 avoidPlaceClash 内部一致） */
        var curKey = PP.placeClashKey(s.post);
        if (curKey) usedPl[curKey] = 1;
      }
      list.forEach(function (c) {
        PP.avoidPlaceClash(c, usedPl, plRng);
        var k = PP.placeClashKey(c);
        if (k) usedPl[k] = 1;
      });
    }
    if (ST.svc.office) list = list.filter(function (c) {
      return c.pathSeat || ST.svc.office.assess(s, c, type).ok;
    });

    /* 久缺保底（2026-11-22 用户「各系统都有机会从事，不是强制」）：本批成池后
     * 按**实际出现**的系统口更新久缺计数。只统计走五口配额的三池（晋升/重用/轮岗），
     * 单岗降级/闲职不属配额分配，不计。候选 sys 归一为五口（gov/party/legal/disc/npc）。 */
    if (type === 'promote' || type === 'reuse' || type === 'rotate') {
      var appeared = {};
      list.forEach(function (c) {
        var sy = OF.poolKeyOf ? OF.poolKeyOf(c.sys) : c.sys;
        if (sy) appeared[sy] = 1;
      });
      OF.trackSysPity(s, appeared);
    }
    if (type === 'promote' && isColdRevive) list.coldRevive = true;
    return list;
  };

  /* 高层补缺席位来自现有建制表。用独立年度子流和独立辖区起点，不从玩家换岗后的
   * 推荐池临时补一个，也不推进推荐池随机数或久缺计数。 */
  OF.seniorSeat = function (s, year, legacy) {
    var PP = ST.svc.postpath, C = ST.cfg.posts, R = ST.svc.rng, to = s.lv + 1;
    var rng = R.at(s.seed, 'senior-seat|' + year + '|' + to), bands = PP.bandPool(to);
    if (!bands.length) return null;
    var world = { seed: R.derive(s.seed, 'senior-place|' + year + '|' + to), post: {} };
    var baseline = { lv: s.lv, post: {}, date: { y: year, m: 1 } };
    for (var i = 0; i < 8; i++) {
      var band = rng.pick(bands), entries = C.sysPosts(band, to);
      var seat = entries.length && rng.next() < 0.48 ? PP.sysCandidate(world, rng, {
        band: band, lv: to, entry: rng.pick(entries)
      }) : PP.candidate(world, rng, { band: band, lv: to, sys: 'gov', noSecretary: true });
      if (!seat || !legacy && OF.isIdlePost(seat) || !ST.svc.office.assess(baseline, seat, 'promote').ok) continue;
      var pv = OF.pvOf(seat);
      seat.type = 'promote'; seat.tag = '实缺任命';
      seat.pv = pv.pv; seat.pvParts = pv.parts;
      seat.coreName = OF.coreName(seat.core); seat.signal = OF.signalOf(seat);
      OF.decorateCandidate(s, seat);
      return seat;
    }
    return null;
  };

  function centralPool(s, year, type, grades, actor, legacy) {
    var PP = ST.svc.postpath, C = ST.cfg.posts, R = ST.svc.rng;
    var rng = R.at(s.seed, 'central-vacancies|' + year + '|' + type + '|' + grades.join(','));
    var world = { seed: s.seed, post: {} }, cap = ST.cfg.move.slots.senior;
    var rows = [];
    grades.forEach(function (lv) { rows = rows.concat(C.centralSeats(lv)); });
    if (type === 'reuse' || type === 'rotate') rows = rows.filter(function (row) {
      return row.sys !== 'peoplecongress' || row.lv >= 12;
    });
    /* 主席席空缺门（审计 P1：lv12 交流池主席必现）：主席不是常规
     * 交流席，只有空缺轮次（约 15%）才进池，其余轮次只交流常委席。 */
    if ((type === 'reuse' || type === 'rotate') && grades.indexOf(13) >= 0 &&
        rng.next() >= ((ST.cfg.move.pathPools && ST.cfg.move.pathPools.chairmanVacancyP) != null ? ST.cfg.move.pathPools.chairmanVacancyP : 0.15)) {
      rows = rows.filter(function (row) { return row.lv !== 13; });
    }
    /* 加权抽席（审计 P1：民大副主任强制席 33.9%、临江 3.9%、委员帽
     * 47.5%）：删首席强制民大，按来源座位加权——省委书记进中央以
     * 临江入局/副总理/中央部门正职为主，民大副主任是低频落点。 */
    var srcSeat = OF.sourceSeat(s && s.post && s.post.title ? s : actor);
    function rowWeight(row) {
      var hats = row.hats || [];
      var w = 1;
      if (row.pinnedProv) w = 3.2;                              /* 临江入局 */
      else if (row.sys === 'peoplecongress') w = 0.35;          /* 民大副主任低频 */
      else if (hats.indexOf('政议局委员') >= 0) w = 1.6;        /* 委员帽席 */
      else if (hats.indexOf('政务委员') >= 0) w = 1.1;
      if (srcSeat && srcSeat.key === 'provSec' && row.pinnedProv) w *= 1.4;
      if (srcSeat && srcSeat.key === 'provMayor' && row.title === '副总理') w *= 1.4;
      return w;
    }
    var out = [];
    while (rows.length && out.length < cap) {
      var tot = 0, i;
      for (i = 0; i < rows.length; i++) tot += rowWeight(rows[i]);
      var r = rng.next() * tot, idx = rows.length - 1;
      for (i = 0; i < rows.length; i++) {
        r -= rowWeight(rows[i]);
        if (r <= 0) { idx = i; break; }
      }
      var entry = rows.splice(idx, 1)[0];
      var c = PP.sysCandidate(world, rng, { band: entry.band || 'central', lv: entry.lv, entry: entry });
      if (!c || !ST.svc.office.assess(actor, c, type).ok) continue;
      var rating = OF.pvOf(c);
      c.type = type === 'promote' && !legacy && OF.isIdlePost(c) ? 'idle' : type;
      c.tag = type === 'promote' ? '实缺任命' : '中央席位交流';
      c.transitionReason = OF.reasonFor(s && s.post && s.post.title ? s : actor, c, type);
      c.pv = rating.pv; c.pvParts = rating.parts; c.coreName = OF.coreName(c.core);
      c.signal = OF.signalOf(c, s && s.post && s.post.title ? s : actor);
      OF.decorateCandidate(s, c);
      out.push(c);
    }
    return out;
  }
  OF.seniorSeats = function (s, year, legacy) {
    if (s.lv < 10) {
      var single = OF.seniorSeat(s, year, legacy);
      if (!single) return [];
      if (legacy) return [single];
      var R = ST.svc.rng, world = { seed: R.derive(s.seed, 'senior-idle-place|' + year + '|' + s.lv), post: {} };
      var idle = ST.svc.postpath.idleCandidate(world, R.at(s.seed, 'senior-idle|' + year + '|' + s.lv),
        { lv: s.lv + 1, slot: 0 });
      if (!idle) return [];
      idle.type = 'idle'; idle.tag = '实缺任命·闲职';
      idle.seat = 'idle|' + year + '|' + s.lv + '|' + idle.band + '|' + idle.deptName + '|' + idle.title;
      var rating = OF.pvOf(idle);
      idle.pv = rating.pv; idle.pvParts = rating.parts; idle.coreName = OF.coreName(idle.core);
      idle.signal = OF.signalOf(idle);
      OF.decorateCandidate(s, idle);
      return [single, idle];
    }
    if (s.lv > 11) return [];
    return centralPool(s, year, 'promote', [s.lv + 1],
      { lv:s.lv, post:{}, attrs:{ health:100 }, date:{ y:year, m:1 } }, legacy);
  };
  OF.centralTransfer = function (s, type) {
    return centralPool(s, s.date.y, type, s.lv >= 12 ? [12,13] : [11], s);
  };

  /* ---- 高配/中央判定呈现数据（2026-12-20 残留清理）----
   * 候选含常委高配席（highConfig.seat==='standing'）或中央席
   * （band==='central' 或 lv>=11，含临江省书记高配入局席）时，调用
   * promote 的判定函数，把对手名+职务、双方评分、胜负结论与落选
   * 安抚文案挂到 pendingOffer.contest，供择岗浮层与日志呈现。
   * 判定结论是真的：落选的常委/副职高配席从本轮候选池移除（席位
   * 已由胜出者补缺），其余去向仍可选择；不再出现「落选仍可任命」
   * 的假结论。中央实缺池已通过补缺考察，不在此重复判定。
   * 副职高配（兼副市长/副省长）不是常委席空缺，不套用常委考察
   * 判定，但同样呈现下级书记之间的考察竞争（对手+评分），
   * 文案不把政府副职写成入常。
   * 幂等：contest 已挂则直接返回，重复打开浮层不重复判定/记账；
   * 引擎直建的 senior pendingOffer 与旧存档由视图层打开时补挂。 */
  function contestPlayerTitle(s) {
    var p = s.post || {}, dept = p.deptName || '', title = p.title || '现职';
    /* 「随门省人民政府省长」收成「随门省省长」：政府机关名尾巴不进称谓。 */
    if (/人民政府$/.test(dept)) dept = dept.replace(/人民政府$/, '');
    if (dept && title.indexOf(dept) !== 0 && dept.indexOf(title) < 0)
      return dept + title;
    return title;
  }
  /* 考察呈现定性化：不裸露评分数字，写排序与综合评价档 */
  function contestRowsText(rows) {
    var sorted = rows.slice().sort(function (a, b) { return b.score - a.score; });
    return sorted.map(function (r, i) {
      var grade = i === 0 ? '综合评价居首' : i === 1 ? '综合评价靠前' : '综合评价居后';
      return r.name + '（' + r.title + '）考察排序第' + (i + 1) + '，' + grade;
    }).join('；');
  }
  /* 点选即生效，不承诺公示时限；只写真实程序：选定后下发任命。 */
  var PROCEDURE_LINE = '任命按程序办理，选定后下发任命通知并生效。';
  var OFFER_FOOT = '选定一岗后任命生效；其余岗位随本轮择岗结束，不留待下一轮。';
  /* 补缺/高配判定结果快照：成功失败都写，供视图回看；不含精确分。 */
  function recordContestInspection(s, contest) {
    var PR = ST.svc.promote;
    if (!PR || !PR.recordInspection || !contest || !contest.items ||
        !contest.items.length || contest._inspectionRecorded) return;
    contest._inspectionRecorded = true;
    var item = contest.items[0];
    var rows = (item.candidates || []).slice().sort(function (a, b) {
      return (b.score || 0) - (a.score || 0);
    });
    var rank = null;
    rows.forEach(function (r, i) { if (r.player) rank = i + 1; });
    PR.recordInspection(s, {
      ok: !!item.playerWon, senior: true, seat: item.seat || null,
      rank: rank, total: rows.length || null, slots: 1,
      candidates: rows,
      reason: item.outcome || item.comfort || ''
    });
  }
  OF.attachContest = function (s, pend) {
    if (!s || !pend || !Array.isArray(pend.list) || !pend.list.length) return null;
    pend.list.forEach(function (c) { OF.decorateCandidate(s, c); });
    if (!pend.footText) pend.footText = OFFER_FOOT;
    if (!pend.note) pend.note = OFFER_FOOT;
    if (pend.contest) {
      recordContestInspection(s, pend.contest);
      return pend.contest;
    }
    var PR = ST.svc.promote;
    if (!PR) return null;
    var items = [], removeIdx = {};
    try {
      /* 常委高配席：按 band 分组（市委常委/省委常委各判一次） */
      var standingIdx = {}, deputyIdx = [];
      pend.list.forEach(function (c, i) {
        if (!c.highConfig) return;
        if (c.highConfig.seat === 'standing' &&
            (c.band === 'city' || c.band === 'province'))
          (standingIdx[c.band] = standingIdx[c.band] || []).push(i);
        else if (c.highConfig.seat === 'deputy') deputyIdx.push(i);
      });
      Object.keys(standingIdx).forEach(function (band) {
        if (!PR.judgeStandingContest) return;
        var r = PR.judgeStandingContest(s, band);
        var rows = r.candidates.map(function (c) {
          return { name: c.name, title: c.title, lv: c.lv,
            player: !!c.player, score: c.score };
        });
        var inContest = rows.some(function (c) { return c.player; });
        var comfort = r.playerWon ? null : inContest
          ? '组织谈话说明：本次' + (band === 'province' ? '省委' : '市委') +
            '常委席位已由胜出者补缺，你保持现职；本轮其余去向仍可选择。'
          : '组织已就该常委席位考察结果谈话说明；该席已由胜出者补缺，本轮其余去向仍可选择。';
        if (!r.playerWon) standingIdx[band].forEach(function (ix) { removeIdx[ix] = 1; });
        var lines = [r.seat + '考察：' + contestRowsText(rows) + '。', r.outcome + '。'];
        if (comfort) lines.push(comfort);
        items.push({ kind: 'standing', band: band, seat: r.seat,
          candidateIdx: standingIdx[band], candidates: rows,
          winner: r.winner, winnerName: r.winnerName,
          playerWon: !!r.playerWon, playerInContest: inContest,
          promotion: r.promotion || null, outcome: r.outcome,
          comfort: comfort, lines: lines });
      });
      if (deputyIdx.length) {
        var dc = pend.list[deputyIdx[0]];
        var viceName = dc.band === 'province' ? '副省长' : '副市长';
        var localName = dc.highConfig.localBand === 'city' ? '市委书记' : '县委书记';
        /* 副职高配同样呈现考察判定：对手名+双方评分+胜负结论，
         * 与常委高配一致，不再只有安排说明。 */
        var dr = PR.judgeDeputyHighConfig
          ? PR.judgeDeputyHighConfig(s, dc.band) : null;
        if (dr) {
          var dRows = dr.candidates.map(function (c) {
            return { name: c.name, title: c.title, lv: c.lv,
              player: !!c.player, score: c.score };
          });
          var dComfort = dr.playerWon ? null
            : '组织谈话说明：本次' + viceName + '兼' + localName +
              '席位已由胜出者补缺，你保持现职；本轮其余去向仍可选择。';
          if (!dr.playerWon) deputyIdx.forEach(function (ix) { removeIdx[ix] = 1; });
          var dLines2 = [viceName + '兼' + localName + '考察：' +
            contestRowsText(dRows) + '。', dr.outcome + '。'];
          if (dComfort) dLines2.push(dComfort);
          items.push({ kind: 'highConfig-deputy', seat: dr.seat,
            candidateIdx: deputyIdx, candidates: dRows,
            winnerName: dr.winnerName, playerWon: !!dr.playerWon,
            playerInContest: true, promotion: dr.promotion || null,
            outcome: dr.outcome, comfort: dComfort, lines: dLines2 });
        } else {
          var dLines = ['副职高配安排：' + viceName + '兼' + localName +
            '，组织考察已按程序进行，选定后下发任命。'];
          items.push({ kind: 'highConfig-deputy', seat: viceName + '兼' + localName,
            candidateIdx: deputyIdx, candidates: [], winnerName: null,
            playerWon: null, playerInContest: true, outcome: dLines[0],
            comfort: null, lines: dLines });
        }
      }
      /* 中央席：按目标职级分组（lv11 委员档/政务委员等副国级席位、
       * lv12 政议局常委、lv13 中央委员会主席），每档判一次。
       * lv11 席位含政务委员主身份岗位，呈现用「中央副国级席位」
       * 统称，不把公安部部长、政务院秘书长写成政议局委员。 */
      var centralIdx = {};
      /* 中央实缺池（seniorYear）已通过补缺考察、中央同级交流不是
       * 晋升竞争——都不在此虚构第二轮判定。 */
      if (pend.seniorYear == null && pend.type === 'promote') {
        pend.list.forEach(function (c, i) {
          if (c.band === 'central' || c.lv >= 11)
            (centralIdx[c.lv] = centralIdx[c.lv] || []).push(i);
        });
      }
      var centralSpec = { 11: ['member', '中央副国级席位'],
        12: ['standing', '政议局常委席位'], 13: ['chairman', '中央委员会主席'] };
      Object.keys(centralIdx).forEach(function (lvKey) {
        var spec = centralSpec[lvKey];
        if (!spec || !PR.judgeCentralContest) return;
        var r = PR.judgeCentralContest(s, spec[0]);
        var seatLabel = spec[1];
        var rows = r.candidates.map(function (c) {
          return { name: c.name,
            title: c.player ? contestPlayerTitle(s) : c.title,
            lv: c.lv, player: !!c.player, score: c.score };
        });
        var winnerRow = rows.filter(function (c) {
          return c.name === r.winnerName; })[0] || rows[0];
        var comfort = r.playerWon ? null
          : '组织谈话说明：本次中央席位已由排序在前者补缺，你保持现职；' +
            '本轮其余去向仍可选择。';
        if (!r.playerWon) centralIdx[lvKey].forEach(function (ix) { removeIdx[ix] = 1; });
        var lines = ['中央席位考察（' + seatLabel + '）：' +
          contestRowsText(rows) + '。'];
        lines.push(r.playerWon
          ? '考察排序第一，' + seatLabel + '由你补缺，任命按程序下发。'
          : winnerRow.name + '（' + winnerRow.title + '）排序在前补缺' +
            seatLabel + '。');
        if (comfort) lines.push(comfort);
        items.push({ kind: 'central', target: spec[0], seat: seatLabel,
          candidateIdx: centralIdx[lvKey], candidates: rows,
          winnerName: r.winnerName, playerWon: !!r.playerWon,
          playerInContest: true,
          outcome: lines[1], comfort: comfort, lines: lines });
      });
    } catch (e) {
      /* 呈现数据生成失败不阻断择岗，浮层照常打开。 */
      return null;
    }
    if (!items.length) return null;
    items.forEach(function (it) { it.lines.push(PROCEDURE_LINE); });
    /* 落选席移除并重映射 candidateIdx（视图按新下标标注） */
    var removeKeys = Object.keys(removeIdx);
    if (removeKeys.length) {
      var kept = [], remap = {};
      pend.list.forEach(function (c, i) {
        if (removeIdx[i]) { c.contestLost = true; return; }
        remap[i] = kept.length;
        kept.push(c);
      });
      pend.list = kept;
      items.forEach(function (it) {
        it.candidateIdx = (it.candidateIdx || [])
          .filter(function (ix) { return remap[ix] != null; })
          .map(function (ix) { return remap[ix]; });
      });
    }
    var first = items[0];
    pend.contest = { items: items,
      lines: items.reduce(function (a, it) { return a.concat(it.lines); }, []),
      kind: first.kind, seat: first.seat, candidates: first.candidates,
      winnerName: first.winnerName, playerWon: first.playerWon,
      outcome: first.outcome,
      comfort: (items.filter(function (it) { return it.comfort; })[0] || {}).comfort || null };
    recordContestInspection(s, pend.contest);
    return pend.contest;
  };

  OF.makePending = function (s, type) {
    if (type === 'promote' && ST.svc.promote.requiresVacancy(s.lv)) return null;
    var list = OF.build(s, type);
    /* 破格提拔按高两级生成；该级没有合法候选时退回常规的一级晋升。 */
    if (!list.length && type === 'promote' && s._skipLevel) {
      s._skipLevel = false;
      list = OF.build(s, type);
    }
    s._skipLevel = false;
    if (!list.length) return null;
    s.pendingOffer = { type: type, list: list, y: s.date.y, m: s.date.m, payOnAppointment: true,
      targetLv: type === 'promote' || type === 'idle' ? list[0].lv : null };
    /* 高配/中央判定：落选席已从池中移除；池被删空则本轮无任命。 */
    OF.attachContest(s, s.pendingOffer);
    if (!s.pendingOffer.list.length) { s.pendingOffer = null; return null; }
    s.pendingOffer.procedure = PROCEDURE_LINE;
    s.pendingOffer.footText = OFFER_FOOT;
    s.pendingOffer.note = OFFER_FOOT;
    return s.pendingOffer;
  };

  /* --------------------------------------------------------------------------
   * 落定：把候选岗位写进状态（相当于任命生效）
   * ------------------------------------------------------------------------ */
  OF.apply = function (s, idx) {
    var pend = s.pendingOffer;
    if (!pend || pend.consumed) return null;   /* 已消费候选池不可重武装（P1） */
    var c = pend.list[idx];
    if (!c) return null;
    if (c.contestLost) { OF.lastError = '该席位考察未胜出，已由胜出者补缺'; return null; }
    if (pend.seniorYear != null) {
      var seat = ST.svc.promote.seniorAppointments(s, pend.placement).find(function (item) {
        return item.seat === c.seat;
      });
      if (!seat || pend.seniorYear !== s.date.y ||
          ['lv', 'band', 'sys', 'kind', 'title', 'deptName', 'prov', 'standing'].some(function (k) {
            return seat[k] !== c[k];
          }) || !c.org || seat.org.top !== c.org.top) {
        OF.lastError = '待任岗位与本年度考察通过的空缺不符';
        return null;
      }
      c = seat;  /* 任命一律取原定席位，不能替换为其他岗位或修改薪资所用字段。 */
    }
    if (s.lv >= 11 && ['reuse','rotate','marginal','idle'].indexOf(pend.type) >= 0) {
      var transfer = pend.type === 'idle' ? OF.build(s, 'idle') : OF.centralTransfer(s, pend.type);
      var exact = transfer.find(function (item) { return item.seat === c.seat; });
      if (!exact) { OF.lastError = '所选岗位不属于本年度的同级调动席位'; return null; }
      c = exact;
    }
    var from = s.lv;
    /* 旧待选存档也要复核；拒绝时工资、履历、项目和事件全部保持原状。 */
    if (ST.svc.office && !c.pathSeat) {
      var assessmentState = pend.targetLv === s.lv + 2
        ? Object.assign({}, s, { _skipLevel: true }) : s;
      var checked = ST.svc.office.assess(assessmentState, c, pend.type);
      if (!checked.ok) { OF.lastError = checked.reason; return null; }
    }
    OF.lastError = '';
    if (ST.svc.office) ST.svc.office.recordPost(s, false);

    /* P0664 岗位履历：换岗即把旧岗记入 postHis（基层正职任职记录用） */
    var oldP = s.post || {};
    if (oldP.kind && oldP.title) {
      (s.postHis = s.postHis || []).push({
        y: s.date.y, lv: from, band: oldP.band, kind: oldP.kind,
        title: oldP.title, dept: oldP.deptName,
        chief: oldP.kind === 'chief'
      });
      if (s.postHis.length > 40) s.postHis.shift();
    }

    /* 降级 = 免去原职 + 任新职两种公文（用户 2026-11-09 定做免职通知模板）：
     * 落地改岗前先抓旧岗快照，归档时旧职出免职通知、新职出任职通知，
     * 且免职在前、任职在后，与实际公文流转顺序一致。 */
    var oldSnap = null;
    if (pend.type === 'demote' && oldP && oldP.kind && oldP.title) {
      oldSnap = {
        lv: from, kind: oldP.kind, band: oldP.band, sys: oldP.sys || 'gov',
        title: oldP.title, deptName: oldP.deptName, org: oldP.org, display: oldP.title,
        prov: oldP.prov, city: oldP.city, county: oldP.county, town: oldP.town,
        type: 'demote'
      };
    }
    /* 同级重用/晋升的旧职参照（2026-11-14 用户补充场景）：任命文书要结合当事人
     * 现职——进班子重用（副市长→市委常委兼副市长）不重复提名/任命现职；
     * 已有身份不重复写（省委副书记升省长，A₁ 不再写「任省委副书记」）；
     * 跨地区调任由上级党委直接决定发文。只挂在候选 c.prev 上供 appointPack
     * 参考正文；免职通知仍只管降级（oldSnap），普通调动旧职随任职文件
     * 「原任职务按有关规定办理」带过，不发免职红头。 */
    if ((pend.type === 'reuse' || pend.type === 'promote') && oldP && oldP.kind && oldP.title) {
      c.prev = {
        lv: from, kind: oldP.kind, band: oldP.band, sys: oldP.sys || 'gov',
        title: oldP.title, deptName: oldP.deptName, org: oldP.org, display: oldP.title,
        prov: oldP.prov, city: oldP.city, county: oldP.county, town: oldP.town,
        standing: oldP.standing
      };
    }

    var prevDoc = { kind: '任免', title: '任 ' + c.title };
    var oldBand = (s.post && s.post.band) || '';
    /* 交接快照认账（唯一口径）：换岗落地前先快照旧座位项目
     * 责任份额/积压/风险/关系，政绩分期核验跟人；项目实体跟部门
     * 由 advanceProjects 继任推进，不决定政绩权益。 */
    if (ST.svc.matterCore && ST.svc.matterCore.noteTransfer)
      ST.svc.matterCore.noteTransfer(s, c, pend.type);
    /* 旧座位未办必办随交接移交继任者（择岗高于必办，调走不管旧事）：
     * 落岗即摘除堵门并记交接账，不堵新座位进月。 */
    var requiredHanded = (ST.svc.matterCore &&
      ST.svc.matterCore.handoverRequiredOnTransfer)
      ? ST.svc.matterCore.handoverRequiredOnTransfer(s, c) : [];
    s.post = {
      band: c.band, lv: c.lv, kind: c.kind, title: c.title, depth: c.depth,
      core: c.core, circle: c.circle, sys: c.sys || 'gov',
      /* 含量分级随任职落地：政绩产出按当前岗位 signal 计，
       * 不只留在择岗浮层与 lastOffer。 */
      signal: c.signal || OF.signalOf(Object.assign({}, c, { type: pend.type })),
      pv: typeof c.pv === 'number' ? c.pv : OF.pvOf(c).pv,
      base: c.base || c.title,
      prov: c.prov, city: c.city, county: c.county, town: c.town,
      org: Object.assign({}, c.org), deptName: c.deptName,
      seat: c.seat || null, seatNo: c.seatNo || null, hats: (c.hats || []).slice(),
      areas: (c.areas || []).slice(),
      portfolio: c.portfolio || c.dutyText || '',
      dutyText: c.dutyText || c.portfolio || '',
      highConfig: c.highConfig || null,
      lineOrg: c.lineOrg || (c.org && c.org.top) || c.deptName,
      requires: c.requires || (ST.cfg.posts.boundReqOf && ST.cfg.posts.boundReqOf(c)),
      /* 闲职标记只描述当前任职去向；晋升仍独立评估六项条件。 */
      idle: c.type === 'idle'
    };
    /* 常委副县长标记透传（用户 2026-11-17）：orgMembership/roles/入常门槛按它识别
     * 「县委常委兼副县长」，转任时随旧岗快照（c.prev.standing）防重复任命。 */
    if (c.standing) s.post.standing = true;
    /* 系统里另有 postKind 字段名的地方做兼容 */
    s.lv = c.lv;
    /* 「常务」身份落到头衔上（层级不支持时自动退回普通副职） */
    var PPx = ST.svc.postpath;
    if (PPx && PPx.fixExec) { PPx.fixExec(s); s.post.postKind = s.post.kind; }
    /* 年限归零（用户 m02945）：层级真的变了（晋升/降级）→ 层级年限与岗位年限
     * 同时归零；同层级调动（重用/轮岗/闲职）→ 只归零岗位年限。 */
    /* 平级调动（重用/轮岗）不抹掉在现职级等待的修正，等待资历跟人
     * 走；只有层级真的变了（晋升/降级）才重新计算（2026-12-22 调速，
     * 原口径重用清零使组织重用反而拖慢晋升）。 */
    var rankChanged = ST.cfg.ranks.careerLevel(s.lv) !== ST.cfg.ranks.careerLevel(from);
    if (rankChanged) s.stayFix = 0;
    /* 调动换座位：人物好感按旧班子人名记账，留着会串到新座位
     * 同名/同职人物身上，落地即清。名册由 panel 按身份同步，
     * 同地保留生成人名、玩家/班子席位换当前真源。 */
    s.peopleFavor = {};
    var ENG = ST.rt && ST.rt.engine;
    if (ENG && ENG.stampTenure) ENG.stampTenure(s, rankChanged ? 'rank' : 'post');
    else { s.lvYears = 0; s.postYears = 0; }

    var PP = ST.svc.postpath;
    /* 分管领域随新岗走（2026-11-16 用户实测：择岗落地后分管仍显示旧职/入场
     * 时的口子——s.post 此前不写 line/clusters，dutyText 一路回落到 s.entry.line）。
     * 候选自带 line/clusters（PP.candidate/sysCandidate 都带）；缺省按新机关名现算。 */
    s.post.line = c.line ||
      ((ST.svc.entry && ST.svc.entry.lineOf) ? ST.svc.entry.lineOf(c.deptName || (c.org && c.org.top) || '') : '') || 'gov';
    /* 委员会本级书记/副书记落岗条线 party-lead（候选 line 误记 gov 时纠正） */
    if ((c.sys === 'party' || s.post.sys === 'party') &&
        /^(?:副)?书记$/.test(String(c.title || '')) &&
        ST.cfg.posts.isCommitteeOrgan &&
        ST.cfg.posts.isCommitteeOrgan({ dept: (c.org && c.org.top) || c.deptName, band: c.band }))
      s.post.line = 'party-lead';
    if (c.highConfig) s.post.line = 'party-lead';
    s.post.clusters = (c.clusters && c.clusters.length) ? c.clusters.slice()
      : (PP.lineClusters(s.post.line) || ['office_affairs']).slice();
    /* 科室配比池：轮岗/调动落地重抽一套，同条线时要求与原岗不同。 */
    if (ST.cfg.secRatio) ST.cfg.secRatio.assign(s, c.org || s.post.org, oldP.ratioMix);
    var disp = PP.display(s);
    pend.consumed = true;   /* 消费戳：残留层闭包里的旧 pend 不得再落任命 */
    s.pendingOffer = null;
    if (pend.reason === '培训期考核不合格，转岗后继续培训' && s.perfPlan) {
      s.perfPlan.waitingOffer = false;
      s.perfPlan.sinceMonth = s.stats.months;
      s.perfPlan.y = s.date.y;
    }
    /* 临时标记只对这一次择岗有效，落地即清；否则下一次普通平调闲职
     * 会被误当成「明升暗降」而上抬一级。 */
    delete s._nearRetirePlacing;
    delete s._idleLvUp;

    /* 项目实体跟部门（归属口径）：择岗落地 = 真正换部门，原部门项目
     * 由继任者继续推进（advanceProjects 折减速度/责任份额），政绩权益
     * 以落地前 matter-core 快照认账为准（分期核验跟人，2026-12-20
     * 双口径合并）。无 project.onTransfer 钩子（旧空操作已删）。 */

    /* 换了辖区/层级 → 面板基本面按新本级重取（3.4.3）。同辖区内调动保留既有值。 */
    if (ST.rt && ST.rt.engine && ST.rt.engine.reinitPanels &&
        (oldBand !== c.band || (ST.svc.project &&
          ST.svc.project.jurisdictionOf(oldP) !== ST.svc.project.jurisdictionOf(s.post)))) {
      ST.rt.engine.reinitPanels(s, true);
    }
    /* 岗位变动 → 人脉名单全量换血（2026-12-09 用户口径：与僚属派生式对齐，
     * 换岗即整批换新名字新职务；旧版只换落马者）。 */
    if (ST.svc.people && ST.svc.people.refreshAll) ST.svc.people.refreshAll(s);
    else if (ST.svc.people && ST.svc.people.refreshFallen) ST.svc.people.refreshFallen(s);

    /* 薪酬锚点（m03583）：band 变了（如 town→city）必须按新手下重算 base，否则
     * `s.pay.base` 还停在旧 band 的 4000，月薪永远跟新岗位不对齐。
     * 用户 m18906④：跨部门调动不按中心队层级基数重算，而是「新月薪 = 原月薪 × 调动系数」
     * （目的地层级 × 经济档定系数，钳在 60%~120%）。 */
    if (ST.svc.salary && oldBand !== c.band && ST.svc.salary.relocate) {
      ST.svc.salary.relocate(s, c.band, ST.svc.rng.stream(s, 'pay'));
    } else if (ST.svc.salary && oldBand !== c.band && ST.svc.salary.init) {
      ST.svc.salary.init(s, ST.svc.rng.stream(s, 'pay'));
    }
    /* 旧版待择岗存档已在 tryPromote 时涨过基数；缺此标记时沿用既有基数，
     * 防止升级版本后再涨一次。新提拔统一在任命时计薪。 */
    if (pend.payOnAppointment && rankChanged && s.lv > from && ST.svc.salary && ST.svc.salary.updateBaseOnPromo) {
      ST.svc.salary.updateBaseOnPromo(s, s.lv);
    }

    /* 降级减薪（用户 2026-11-09 定口径：月薪按新职级重算）：按层级系数比例折减
     * 基数并清职务变动加成，落地当月生效。跨 band 降级先走 relocate（调动系数管
     * 层级/地区差），再按职级比例叠加（降级折减管职级差，两不重复计）。 */
    if (pend.type === 'demote' && ST.svc.salary && ST.svc.salary.onDemote) {
      ST.svc.salary.onDemote(s, from, c.lv);
    }

    /* 事件更新机制（用户 2026-11-14）：调动落地 = 结果「变化」，下方
     * refreshEvents 按新职位/地区/级别重投当月议程（monthlySupply 按新
     * profile 签名重建议程）。放在 reinitPanels 与薪酬重算之后，保证
     * 新议程取值用新岗位语境。 */

    /* 用户 2026-11-17：确认就职后**当月事件整体刷新**——新地区/新职务/新部门/
     * 新级别的事立刻上台，不再「把旧岗位的当月事件办完、等下月才换」。
     * 做法（entry.resyncLine 同款）：池已按新岗重建，这里把当月清单整组重灌；
     * 已办结凭据（me.done，自足记录、不依赖池实例）保留拼回，未办的旧岗事件
     * 随旧池作废、不记搁置代价（人都调走了，旧事不该再挂账）；
     * 审查顺延的突发（_deferredIncidents）指向旧池 uid，一并作废——
     * 新岗位的突发由 dueIncident 按月正常判定。 */
    if (ST.rt && ST.rt.engine && ST.rt.engine.refreshEvents) {
      var meOld = s.monthEvents;
      var keptDone = (meOld && meOld.done) ? meOld.done.slice() : [];
      s._deferredIncidents = null;
      s.monthEvents = null;
      try { ST.rt.engine.refreshEvents(s); } catch (re) { }
      if (keptDone.length && s.monthEvents) {
        s.monthEvents.done = keptDone.concat(s.monthEvents.done || []);
      }
    }

    /* 降级不标薪酬加成：markPostChange 只有 promote/reuse 两档正向加成，
     * 降级若误标 reuse 等于「被降级反而涨薪」（2026-11-09）。 */
    if (ST.svc.salary && pend.type !== 'demote')
      ST.svc.salary.markPostChange(s, rankChanged && s.lv > from ? 'promote' : pend.type);
    /* 归档摘要只写具体职位，不泄露 pv/coreName 等内部含量指标 */
    prevDoc.summary = disp;
    prevDoc.from = from;
    prevDoc.to = s.lv;
    /* 履历时间必须盖当前局内年月，否则归档里全部渲染成「1年1月」 */
    prevDoc.y = s.date.y;
    prevDoc.m = s.date.m;
    s.docs = s.docs || [];
    s.docs.push(prevDoc);
    /* 红头文件归档（用户 2026-11-09 定规：晋升、重用、轮岗不管谁发起，玩家都
     * 要择岗；不管因为什么发生的调动，职务一变就要有红头文件）。
     * 原先归档挂在视图层「确认·就任」按钮——只覆盖玩家手动点选这一条路，
     * 跑批 resolvePending / 宿主自动流程落岗就只剩白文。现在挪到服务层落地处：
     * 所有落岗路径都从这里生成并入档，视图层只负责展示、不再重复归档。 */
    /* 免职红头（旧职）：处分类降级里「免」的那一半——免职通知与任职通知
     * 是两种公文（2026-11-09 定做免职模板），先归档免职、再归档任职。 */
    if (oldSnap && ST.svc.appoint && ST.svc.appoint.dismissPack) {
      try {
        var dpack = ST.svc.appoint.dismissPack(s, oldSnap, { reason: pend.type });
        (dpack && dpack.files ? dpack.files : []).forEach(function (f) {
          s.docs.push({
            y: s.date.y, m: s.date.m, kind: dpack.kind || '免职',
            title: f.docTitle, no: f.docNo,
            org: f.org || '', body: f.body || '', dateText: f.dateText || '',
            to: f.to || '', label: f.label || '', type: f.type || '',
            seal: f.seal || '',
            summary: f.org + ' · ' + f.docTitle,
            text: f.org + '　' + f.docNo + '　' + (f.body || '')
          });
        });
      } catch (de) { /* 生成失败不阻断落岗，白文 prevDoc 兜底 */ }
    }
    var pack = null;
    if (ST.svc.appoint && ST.svc.appoint.appointPack) {
      try {
        pack = ST.svc.appoint.appointPack(s, c, pend.type);
        (pack && pack.files ? pack.files : []).forEach(function (f) {
          s.docs.push({
            y: s.date.y, m: s.date.m, kind: '任免',
            title: f.docTitle, no: f.docNo,
            org: f.org || '', body: f.body || '', dateText: f.dateText || '',
            to: f.to || '', label: f.label || '', type: f.type || '',
            seal: f.seal || '',
            summary: f.org + ' · ' + f.docTitle,
            text: f.org + '　' + f.docNo + '　' + (f.body || '')
          });
        });
      } catch (e) { pack = null; }   /* 生成失败不阻断落岗，白文 prevDoc 兜底 */
    }
    s.lastOffer = { type: pend.type, tag: c.tag || '', pv: c.pv, text: disp };
    if (ST.svc.office) ST.svc.office.recordPost(s, true);
    return { post: s.post, display: disp, offer: c, type: pend.type, pack: pack,
      requiredHanded: requiredHanded };
  };

  OF.label = function (type) {
    return {
      promote: '晋升·择岗', reuse: '平级重用·择岗', idle: '转任闲职',
      rotate: '交流轮岗', demote: '降级安排'
    }[type] || '择岗';
  };

  ST.svc = ST.svc || {};
  ST.svc.offers = OF;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
