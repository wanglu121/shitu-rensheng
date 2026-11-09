/* ============================================================================
 * L2-services/instantiate.js —— 模板 → 事件实例（M2-2）
 * ----------------------------------------------------------------------------
 * 一张模板（语义）＋ 当前局面（state）＝ 一个具体事件实例。
 *
 * 三条硬规矩：
 *   1. **确定性**：同一 (seed, uid, 模板) 必得同一实例，不落盘也能重建。
 *      随机全部来自 ST.svc.rng.at(state.seed, 'fill:' + uid) 这一条派生流。
 *   2. **不落盘**：调用方只存 {uid, tplId}，实例现算（DEV-PLAN §5）。
 *   3. **数值由这里算**：模板只给档位，Δ 按「档位基线 × S × 部门核心度」合成，
 *      再套 3.5.4 硬上限（settle.attrCap）与保护线（settle.guard）。
 *
 * 角色位怎么定（m01401 裁定）：role 由 **岗位类型 postKind** 唯一决定；
 *   职级 lv 只决定「能开哪些阶段」（slot.stageGate）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var I = {};

  /* ---- 岗位类型 → 角色位 ---- */
  var KIND2ROLE = { staff: 'C', clerk: 'C', deputy: 'D', exec: 'E', chief: 'M', chair: 'P' };
  I.KIND2ROLE = KIND2ROLE;

  I.roleOf = function (s) {
    var kind = (s && s.post && s.post.kind) || 'staff';
    return KIND2ROLE[kind] || 'C';
  };

  /* ---- 职级 → 可触及阶段（slot.stageGate）---- */
  I.gateOf = function (lv) {
    var g = ST.cfg.slot.stageGate || [];
    for (var i = 0; i < g.length; i++) {
      if (lv >= g[i].lvMin && lv <= g[i].lvMax) return g[i].stages.slice();
    }
    return [4];
  };

  /* ---- 当前局面能出哪些模板（角色位 ∩ 阶段闸门）---- */
  /* 玩家所在条线：模板只推「本部门口」的事（用户 m06307 + P0325）。
   *   gov → 地方主官/政府办公室/办公厅/政研室/乡镇一级的综合运转
   *   edu/dev/fin/pub → 已铺内容的具名条线
   *   dept → 具名但未铺内容的条线，以及未具名/冷门部门（通用部门事务，
   *          部门内业务居多、跨部门次之，不含明确条线业务） */
  I.LINE_ID = { '教育': 'edu', '发展改革': 'dev', '财政': 'fin', '公安': 'pub' };
  /* 只依赖 deptName+band（纯字符串），缓存 —— 每月 pushable/draw 会对整池重复调用 */
  var lineOfCache = {};
  I.lineOf = function (s) {
    var post = (s && s.post) || {};
    var d = post.deptName || (post.org && post.org.top) || '';
    var band = post.band || (post.org && post.org.band) || '';
    var ck = band + '|' + d;
    if (Object.prototype.hasOwnProperty.call(lineOfCache, ck)) return lineOfCache[ck];
    var r = (function () {
    /* 乡镇一级不区分具体业务 → 综合（用户原话） */
    if (band === 'town') return 'gov';
    var P = ST.cfg && ST.cfg.panel;
    if (P && P.lineKeyOfDept) return P.lineKeyOfDept(d);
    var canon = (P && P.lineOfDept) ? P.lineOfDept(d) : null;
    if (canon) return I.LINE_ID[canon] || 'dept';
    if (/发展改革|发改/.test(d)) return 'dev';
    if (/财政/.test(d)) return 'fin';
    if (/公安/.test(d)) return 'pub';
    return 'dept';
    })();
    lineOfCache[ck] = r;
    return r;
  };

  I.pickable = function (s, list) {
    var role = I.roleOf(s), gate = I.gateOf(s.lv || 0);
    var pool = list || (ST.content && ST.content.templates) || [];
    var line = I.lineOf(s);
    var band = I.bandOf(s);
    /* 基层视角词：bandFix 只收敛机关层级词（省里/市里/县里），收敛不了辖区词——
     * 含这些词的模板视角钉死在乡镇层，硬投给中央玩家会出现
     * 「乡级排查变省级排查」的放大语感（用户 2026-11-10：越级观感）。 */
    var GRASS = /乡镇|各乡|各村|村里|村委会|村医|村口|田埂|乡里|村干部|驻村干部|乡镇政府|镇里/;
    var base = pool.filter(function (t) {
      if ((t.roles || []).indexOf(role) < 0) return false;
      if (gate.indexOf(t.phase) < 0) return false;
      if (band === 'national' &&
          GRASS.test(String(t.title || '') + String(t.body || ''))) return false;
      return true;
    });
    /* 联动链专属卡（link 线）永不进日常池：只由 L2-services/linkage.js
     * 按链投放（3.5.16）。G.instances 按 tplId 直建，不走这里。 */
    pool = pool.filter(function (t) { return (t.line || '') !== 'link'; });
    var mine = base.filter(function (t) { return (t.line || 'gov') === line; });
    /* 用户 2026-11-10：**取消冷门条线退通用模板的降级逻辑**——
     * 各部门的事件均由自己条线的模板生成（本线薄就扩容内容，不靠借别线的
     * 「收文/会务」撑数）；本线为空就空，绝不再把 dept/gov 通用事务塞给
     * 专业部门。唯一例外是 xsys 跨系统线（白名单）：跨系统协作事件
     * （委员会↔政府、民大↔政府、民大↔法检监、政府↔法检监、委员会↔法检监）
     * 对所有条线玩家开放——这件事本来就跨系统，不算「穿错制服」。 */
    var xs = base.filter(function (t) { return (t.line || '') === 'xsys'; });
    if (xs.length) {
      var seenX = {};
      mine.forEach(function (t) { seenX[t.id] = 1; });
      mine = mine.concat(xs.filter(function (t) { return !seenX[t.id]; }));
    }
    return mine;
  };

  /* ---- 突发事件池（3.5.1 第 2 类，与日常事务池分开）----
   * 用户 m14452 + m02079 口径：**突发通道双轨**——
   * ① trap 线（围猎）：考验底线，让人违纪甚至违法；
   * ② crisis 线（危机处置）：考验应变，自然灾害/社会热点/责任事故，
   *    必须保持「突然 + 大压力」的独特性（用户 m02079），不得回退成日常事务。
   * 原来散在各条线里、被写成 source:'incident' 的正常业务（拨款卡手续、汛情、事故问责）
   * 已全部改回 source:'bureau' 回归日常池。
   *
   * 突发不分条线（局长和科员都会遇上），但按职级分档：
   * 科员收的是烟酒红包，厅级收的是干股代持——用 lvMin / lvMax 卡住。
   * 角色位不参与过滤（行贿的人不看你是 C 还是 M）。 */
  I.incidentPool = function (s) {
    var all = (ST.content && ST.content.templates) || [];
    var lv = s.lv || 0;
    return all.filter(function (t) {
      if (t.source !== 'incident') return false;
      var l = t.line || 'gov';
      if (l !== 'trap' && l !== 'crisis') return false;
      if (typeof t.lvMin === 'number' && lv < t.lvMin) return false;
      if (typeof t.lvMax === 'number' && lv > t.lvMax) return false;
      return true;
    });
  };

  /* 突发事件池里的本线优先项：双轨突发不绑条线，统一返回空，
   * 让 G.dueIncident 直接走全池（保留这个函数是为了不破坏既有调用方）。 */
  I.incidentMine = function () { return []; };

  /* ---- 部门核心度系数（3.5.4：核心1.00/重要0.70/一般0.45/二线0.20）---- */
  I.coreCoef = function (s) {
    var c = (s && s.post && typeof s.post.core === 'number') ? s.post.core : 0.70;
    return c > 1 ? 1 : (c < 0.2 ? 0.2 : c);
  };

  /* ---- 金额：levelBase × panelCoef × S，再按量级取整并格式化为中文量级 ---- */
  I.money = function (s, rng, size, kindKey) {
    var SC = ST.cfg.scale;
    if (typeof size !== 'number' || !isFinite(size)) size = 1;   // 模板没写 size 时按「中」处理
    var band = (s.post && s.post.band) || 'county';
    /* m15063：中央档不再降为省档，量级走 levelBase.national */
    /* 小事件（办公、装备、差旅）用零星支出档，别拿项目投资量级套。
     * 判据：size≤0.5，或主题落在机关事务簇（采购/办公/接待都是小额）。 */
    var petty = size <= 0.5 || (kindKey === 'petty');
    var key = petty ? 'petty' : 'govInvest';
    var range = (SC.levelBase[key] || SC.levelBase.govInvest)[band] || [1000, 30000];
    var base = Math.round(range[0] + rng.next() * (range[1] - range[0]));
    var coef = (SC.panelCoef && SC.panelCoef[s.pay && s.pay.region]) || SC.panelCoef.T2 || 1;
    /* 部门口的事件不按「辖区政府投资」量级走：一个市教育局的事，钱是局里的钱，
     * 不是全市基建盘子。政府综合线（gov）保持原量级，其余条线压到 18%。
     * 用户 m05689 ⑥：市级单位动辄几十亿明显不合理。 */
    var line = I.lineOf(s);
    var deptF = (line !== 'gov' && !petty) ? 0.12 : 1;
    var v = base * coef * size * deptF;              // 万元
    /* 兜底封顶：政府综合线不超辖区当年财力的 1.2%；部门口不超本部门能支配的量级。
     * 部门口按 0.4% 卡（市教育局一年预算约辖区财力 18%，单件事不该吃掉一大块）。 */
    var budgetYi = (s.panels && typeof s.panels.budget === 'number') ? s.panels.budget : 0;
    var capWan = budgetYi * 10000 * (line !== 'gov' ? 0.004 : 0.030);
    if (capWan > 0 && v > capWan) v = capWan;
    /* 小额按千元取整，大额按十万元取整——都避免 1237 万这种假精确 */
    var unit = petty ? 0.1 : 10;
    v = Math.round(v / unit) * unit;
    if (!isFinite(v) || v <= 0) v = petty ? 0.05 : 100;         // 兜底：小额至少 500 元
    return { wan: v, text: I.fmtWan(v) };
  };

  I.fmtWan = function (wan) {
    var v = Math.abs(wan), sign = wan < 0 ? '−' : '';
    if (v >= 10000) {
      var yi = v / 10000;
      var t = yi >= 100 ? Math.round(yi) : Math.round(yi * 10) / 10;
      return sign + t + '亿元';
    }
    if (v >= 1000) return sign + Math.round(v / 100) * 100 + '万元';
    if (v >= 100) return sign + Math.round(v) + '万元';
    if (v >= 1) return sign + (Math.round(v * 10) / 10) + '万元';
    return sign + Math.round(v * 10000) + '元';
  };

  /* ---- 工作日 ---- */
  I.days = function (s, rng, size) {
    var SC = ST.cfg.scale;
    var band = (s.post && s.post.band) || 'county';
    var r = (SC.levelBase.days || {})[band] || [5, 20];
    var v = Math.round(r[0] + rng.next() * (r[1] - r[0]));
    return Math.max(3, Math.round(v * Math.max(0.6, size)));
  };

  /* ---- 人名：关键人物优先，其次普通命名池 ---- */
  I.person = function (s, rng) {
    var ks = (s.people || []).filter(function (p) { return p && p.alive !== false; });
    if (ks.length && rng.chance(0.55)) return rng.pick(ks).name;
    return ST.content.personName(rng);
  };

  /* ---- 填一个槽位 ---- */
  I.fillSlot = function (s, rng, kind, meta, size, cluster) {
    var SL = ST.cfg.slot;
    switch (kind) {
      case 'word': {
        var cl = null, arr = SL.clusters || [];
        for (var i = 0; i < arr.length; i++) if (arr[i].key === (meta && meta.cluster)) cl = arr[i];
        if (!cl) cl = arr[Math.floor(rng.next() * arr.length)];
        /* 地方风味语料（用户 2026-11-10）：word 槽生成时结合地区风味取词——
         * flavorWords[flavor][cluster] 命中才启用（契合条线的事件天然说地方话），
         * 未命中走原簇词表。不新增条线、不改出池权重。 */
        var fw = (ST.content.flavorWords && s.worldAxis && s.worldAxis.flavor)
          ? ST.content.flavorWords[s.worldAxis.flavor] : null;
        var fwl = (fw && meta && meta.cluster) ? fw[meta.cluster] : null;
        if (fwl && fwl.length) return rng.pick(fwl);
        return rng.pick(cl.words || ['专项事务']);
      }
      case 'external': {
        /* 外部协作部门：真实部门名，按玩家所在层级取（同级 80% / 上级对口 20%），
         * 排除本机关，避免「县财政局找县财政局」。
         * ④ 用户 m08530：跨部门必须合理——事件带 cluster 时，从 PEERS 里按领域簇
         * 筛同口部门（工程→住建/发改/交通/自然资源），抽不到才回退全池。 */
        var pb = (s.post && s.post.band) || 'county';
        var me = (s.post && s.post.deptName) || '';
        if (ST.content.pickExternal) return ST.content.pickExternal(rng, pb, me, cluster).name;
        return '上级对口部门';
      }
      case 'dept':
        /* {dept} 在模板里语义是「协作/对口方」，不是本机关自己。
         * 改为真实同级/上级部门名（排除本机关）→ 同一模板 × 16 个部门 = 16 种事务（用户 m03320 的核心）
         * ④ 同样带 cluster 过滤（用户 m08530）。 */
        if (ST.content.pickExternal) return ST.content.pickExternal(rng, (s.post && s.post.band) || 'county', (s.post && s.post.deptName) || '', cluster).name;
        return ST.content.pickDept(rng, (s.post && s.post.band) || 'county');
      case 'subunit': {
        /* 下属企事业单位（用户 m15062）：城投、自来水、公交这类。
         * 「下属单位来人盖章」原来只能写死「下属单位一名同志」，现在能落到具体一家。 */
        return rng.pick(ST.content.names.subunit || ['城投公司', '自来水公司', '公交集团']);
      }
      case 'unit': {
        /* 本机关内部单位（科室/中心/下属事业单位）。
         * 用户 m12979：机关事务类事项的对象是自己单位的科室，不是外部委办局
         * —— 「内部资产管理摸底盘」原来配出「到镇司法所实地走一趟」。 */
        return rng.pick(ST.content.names.unit || ['办公室', '财务科', '资产管理科', '后勤服务中心',
          '人事科', '信息中心', '督查科', '下属事业单位']);
      }
      case 'org':
        return rng.pick(ST.content.names.corp) || '宏远实业';
      case 'person':
        return I.person(s, rng);
      case 'cadre':
        return I.person(s, rng);
      case 'place': {
        /* 地名一律是玩家自己的辖区（用户 m12812：「邻县的作用是警示自己自查自纠的，
         * 不是用来给邻县办事的」）。玩家手上的活只能落在自己管的地方。
         * 事件里出现别的地名只有一种合法情形：当警示参照 —— 用 refplace 槽。 */
        var pb2 = (s.post && s.post.band) || 'county';
        var p = s.post || {};
        var own = pb2 === 'town' ? (p.town || '澄江镇')
          : pb2 === 'city' ? (p.city || '临水市')
          : (pb2 === 'province' || pb2 === 'national') ? (p.prov || '岳湾省')
          : (p.county || '随云县');
        if (pb2 === 'town' && rng.chance(0.45)) return own + '某村';
        return own;
      }
      case 'refplace': {
        /* 只作参照：邻县××被通报了、邻市××出了事，我们据此自查自纠。
         * 永不等于本辖区，也永远不该出现在「你去把这个事办了」的位置上。 */
        var pb3 = (s.post && s.post.band) || 'county';
        var p3 = s.post || {};
        var ownNames = [p3.town, p3.county, p3.city, p3.prov].filter(function (x) { return !!x; });
        var pool3, prefix3;
        if (pb3 === 'town' || pb3 === 'county') {
          pool3 = (ST.content.names.county || []).slice();
          prefix3 = '邻县';
        } else if (pb3 === 'city') {
          pool3 = (ST.content.names.city || []).slice();
          prefix3 = '邻市';
        } else {
          pool3 = (ST.content.names.prov || []).slice();
          prefix3 = '邻省';
        }
        pool3 = pool3.filter(function (n) { return ownNames.indexOf(n) < 0; });
        return prefix3 + (pool3.length ? rng.pick(pool3) : '河东');
      }
      case 'money': {
        /* 机关事务簇（采购/办公/接待/装备）一律按小额算 */
        var base = (meta && meta.base) || (cluster === 'office_affairs' ? 'petty' : null);
        return I.money(s, rng, size, base).text;
      }
      case 'days':
        return I.days(s, rng, size) + '个工作日';
      case 'date': {
        /* 3.5.11 date 槽：落在当月或下月的某个自然日（突发与节点都要有日期感） */
        var dm = (s.date && s.date.m) || 6;
        var dd = rng.int ? rng.int(1, 28) : (1 + Math.floor(rng.next() * 28));
        var md = dm + (rng.next() < 0.5 ? 0 : 1);
        if (md > 12) md -= 12;
        return md + '月' + dd + '日';
      }
      case 'project': {
        /* 项目名要贴本部门口：教育局不能出现「装备制造项目」（用户 m05689 ②） */
        var PRJ = {
          edu: ['新建学校', '学校改扩建', '义务教育薄弱环节改造', '学前教育扩容',
                '智慧校园', '校园安全提升', '产教融合实训基地'],
          fin: ['财政专项资金', '预算绩效评价', '政府投资项目'],
          dev: ['重点建设', '基础设施补短板', '产业园区配套'],
          pub: ['平安建设', '智慧警务', '基层派出所建设', '道路交通安全']
        };
        var pl = PRJ[I.lineOf(s)];
        if (pl) return rng.pick(pl) + '项目';
        return (s.chains && s.chains[0] && s.chains[0].name) ||
               (rng.pick(ST.content.names.sector) || '产业') + '项目';
      }
      default:
        return '';
    }
  };

  /* ---- 把 {key} 替换成具体值 ---- */
  I.render = function (str, vals) {
    return String(str || '').replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, function (m0, k) {
      return vals[k] != null ? vals[k] : m0;
    });
  };

  /* 日常事件的政绩折算系数。
   * 口径（用户 m01593）：日常事件主要产生「绩效」，不产生多少「政绩」；
   * 政绩的主体来自 3.5.17 项目链的阶段性结算（tpl.polFull = true 的模板不折）。
   * ⚠ 0.004 是 M2 阶段的调平起点（使「一直做好事」到正厅时政绩≈60，对上 Bz 厅级 100），M2-7 接上项目链后按 Bz 重标定。 */
  /* 日常事件不再给政绩：政绩只来自 3.5.17 项目链阶段结算（用户 m01593/m04928 口径） */
  I.DAILY_POL = 0;

  /* ---- 合成一个选项的结算 Δ ----
   * 档位基线（S=1.0）× S × 部门核心度，再套 3.5.4 单次硬上限。
   * health 在配置里是「耗损量（正数＝扣）」，这里转成 UI 口径的负数。 */
  I.optDelta = function (s, tier, size, mods, tpl) {
    /* 联动链专属四档Δ（3.5.17 表逐格给出的数值）：有 chainDelta 就整体取代
     * 通用基准（数值仍按 ×S 缩放，health 只向下，面板走 d.pan 千分比）。 */
    var cd = tpl && tpl.chainDelta && tpl.chainDelta[tier];
    if (cd) {
      var kk = size;
      var SEc = ST.cfg.settle, Ac = SEc.attrDelta[tier] || SEc.attrDelta.pass;
      var dc = {
        rep: (cd.rep || 0) * kk, sub: (cd.sub || 0) * kk, net: (cd.net || 0) * kk,
        /* 链环一样要记廉政风险：项目上的「签字放行」比日常公文重得多。
         * 风险按 size 累积（不乘 coreCoef）——它是账，不是能力。 */
        risk: (typeof Ac.risk === 'number' ? Ac.risk : 0) * kk,
        health: -Math.abs((cd.health || 0) * kk),
        pol: (cd.pol || 0) * size,          /* 链环是正事，不乘日常折算 */
        review: cd.risk || 0                /* 链环自带的即时审查风险（3.5.17 表） */
      };
      if (cd.pan) dc.pan = cd.pan;
      /* 链环若没写专属面板Δ，仍按条线取向走通用档位面板 */
      var EFc = ST.cfg.effect;
      if (!cd.pan && EFc && EFc.clusterPanel) {
        dc.panW = EFc.clusterPanel[(tpl && tpl.cluster) || ''] || (EFc.clusterDefault || null);
        dc.panSize = size;
      }
      /* 行为性质（m17568）：链环事件同样标 nature */
      if (mods && mods.corrupt) dc.nature = 'integrity';
      else if (mods && mods.overreach) dc.nature = 'style';
      else dc.nature = 'duty';
      if (mods && mods.overreach) { dc.review += 5; if (dc.pol > -1) dc.pol = -1; }
      if (mods && mods.corrupt && EFc && EFc.risk) dc.risk += EFc.risk.corruptHit;
      var Gc = (ST.cfg.settle && ST.cfg.settle.guard) || {};
      var atc = s.attrs || {};
      if (atc.health + dc.health < (Gc.healthMin || 10)) dc.health = (Gc.healthMin || 10) - atc.health;
      ['rep', 'sub', 'net'].forEach(function (k2) {
        if (atc[k2] + dc[k2] < (Gc.attrMin || 5)) dc[k2] = (Gc.attrMin || 5) - atc[k2];
        dc[k2] = Math.round(dc[k2] * 10) / 10;
      });
      dc.pol = Math.round(dc.pol * 100) / 100;
      dc.risk = Math.round(dc.risk * 10) / 10;
      dc.review = Math.round(dc.review * 10) / 10;
      return dc;
    }
    var SE = ST.cfg.settle, A = SE.attrDelta[tier] || SE.attrDelta.pass;
    var k = size * I.coreCoef(s), CAP = SE.attrCap || {}, d = {};
    d.rep = A.rep * k;
    d.sub = A.sub * k;
    d.net = A.net * k;
    /* 廉政风险（2026-11-08）：累积型，按 size 记账、不乘 coreCoef。
     * coreCoef 是「部门核心度」（约 0.17），乘上去一件杂事只记 0.08 分，
     * 一年 36 件也涨不到 3 点 —— 风险就成了摆设。它是账，不是能力。 */
    d.risk = (typeof A.risk === 'number' ? A.risk : 0) * size;
    d.health = -Math.abs(A.health * k);

    /* ---- 来源加成（2026-11-08）：同样的档位，办不同来源的事代价不同 ----
     * 「上级交办办漂亮了涨人脉、本线较真先得罪下属、民生办实了涨口碑」，
     * 这一层让卡片上的来源标签不只是装饰，而是玩家可以据以判断的量。 */
    var EF = ST.cfg.effect;
    var SB = EF && EF.srcAttr && tpl && EF.srcAttr[tpl.source];
    if (SB && SB[tier]) {
      /* 重要度分侧乘（用户 2026-11-11）：头等重要的事办漂亮收益放大、办砸更疼。
       * 只乘 sub/net/rep 这三根「办事方式」轴；risk/health 是底线账，
       * 不随重要度缩放（重点事也不能少记风险）。 */
      var TG = EF.tag;
      var pri = (tpl && typeof tpl.priority === 'number') ? tpl.priority : 0;
      var mGain = (TG && TG.priGain) ? TG.priGain[pri] : 1;
      var mLoss = (TG && TG.priLoss) ? TG.priLoss[pri] : 1;
      Object.keys(SB[tier]).forEach(function (kk) {
        if (typeof d[kk] !== 'number') d[kk] = 0;
        var v = SB[tier][kk] * k;
        if (kk === 'sub' || kk === 'net' || kk === 'rep') v *= (v > 0 ? mGain : mLoss);
        d[kk] += v;
      });
    }

    /* ---- 条线面板取向（2026-11-08）：不同条线推不同的指标 ----
     * 招商推 GDP 与财政、农水改环境、交通抬债务；办得越实，方向越明显。
     * apply.delta 会用 d.panW 乘 panelDelta，乘 size 放大/缩小。 */
    var CP = EF && EF.clusterPanel;
    if (CP) {
      d.panW = CP[(tpl && tpl.cluster) || ''] || (EF.clusterDefault || null);
      d.panSize = size;
    }

    /* 政绩不乘 panelCoef（见 b25）；日常事件再乘折算系数 */
    d.pol = A.pol * size * (tpl && tpl.polFull ? 1 : I.DAILY_POL);
    d.review = A.review * Math.max(0.6, size);
    /* 事件规模随 Δ 一起下传：绩效记账要按规模加权（办要事 ≠ 办杂事），
     * 否则「6 件挑 3 件」在数值上毫无差别。apply.delta 会读 d.size。 */
    d.size = size;

    /* 行为性质标记（m17568 定档算式）：涉腐→廉政类、越权→作风类、常规事件风险→勤职类 */
    if (mods && mods.corrupt) d.nature = 'integrity';
    else if (mods && mods.overreach) d.nature = 'style';
    else d.nature = 'duty';

    /* 规则位覆盖（3.5.14 结算四步的第四步） */
    if (mods && mods.overreach) { d.review += 5; if (d.pol > -1) d.pol = -1; }
    if (mods && mods.corrupt) {
      d.net += 2;
      d.review += 12;
      /* 收下就是收下：廉政风险直接跳一大截，不乘 k（这一档与「办事方式」无关，是底线问题） */
      if (EF && EF.risk) d.risk += EF.risk.corruptHit;
      /* 3.1 / 3.5.2：接了这一档，钱就留在手里（金额按职级与事件大小给） */
      if (ST.svc.asset && ST.svc.asset.corruptWan) d.illegal = ST.svc.asset.corruptWan(s, size);
    }
    /* m15065 围猎中间态（先收后退/小额多次/代收挂靠/违规请托/热点拖延）：
     * 当时不爆——当场只留低风险，挂进 s.trapLedger，由引擎逐年扫描翻旧账。 */
    if (mods && mods.ledger) {
      var lg = mods.ledger;
      if (mods.corrupt) d.review -= 12 - (typeof lg.riskNow === 'number' ? lg.riskNow : 3);
      else d.review += (typeof lg.riskNow === 'number' ? lg.riskNow : 2);
      if (EF && EF.risk) d.risk += EF.risk.ledgerHit;
      d.ledger = { kind: lg.kind || 'hidden', coef: typeof lg.coef === 'number' ? lg.coef : 1, note: lg.note || '' };
    }

    /* 3.5.4 单次硬上限 + 保护线 */
    var capOf = function (key, v) {
      var lim = CAP[key];
      if (typeof lim === 'number') v = Math.max(-lim, Math.min(lim, v));
      return v;
    };
    d.rep = capOf('rep', d.rep);
    d.sub = capOf('sub', d.sub);
    d.net = capOf('net', d.net);
    /* 风险单次上限 12；下限只截到「不把已有的账抹掉」的程度（负值＝较真把事摆平） */
    d.risk = capOf('risk', d.risk);
    d.health = Math.max(-(typeof CAP.health === 'number' ? CAP.health : 3), Math.min(0, d.health));
    var G = SE.guard || {};
    var attrs = s.attrs || {};
    if (attrs.health + d.health < (G.healthMin || 10)) d.health = (G.healthMin || 10) - attrs.health;
    ['rep', 'sub', 'net'].forEach(function (kk) {
      if (attrs[kk] + d[kk] < (G.attrMin || 5)) d[kk] = (G.attrMin || 5) - attrs[kk];
    });
    /* 收敛小数，避免 1.7999999 这种 */
    ['rep', 'sub', 'net', 'risk', 'health'].forEach(function (kk) {
      d[kk] = Math.round(d[kk] * 10) / 10;
    });
    /* 内务事件：不产生政绩，面板也只在 apply 里按 15% 计 */
    if (tpl && tpl.scope === 'internal') { d.pol = 0; d.internal = true; }
    d.pol = Math.round(d.pol * 100) / 100;
    d.review = Math.round(d.review * 10) / 10;
    return d;
  };

  /* ---- 维度收敛：把模板里写的上级层级词改成本级的上级（用户 m07406②）----
   * 乡镇的直接上级是县，不是市；模板写「市里」是模板作者按县/市级写的，
   * 实例化时按本级改掉，避免「镇政府科员收到市里下达的事务」这种越级语料。
   * 方向铁律（用户 2026-11-10）：上级对我＝下发、我对上级＝上报、同级＝转交；
   * 每一档（乡镇/县区/市/省/中央）都要过这一关：
   *   · 省／直辖：模板的「省里（上级机关）」落成中央——「上报中央」「中央下发」方向自洽；
   *   · 中央：本级之上没有机关，模板的「省里（上级）」落成部里（本部门领导层），
   *     原来的下级词整体上移（乡/县→省、市→部、辖区→全国），方向词（上报/下发）原样保留，
     *     方向自然严谨，绝不出现「中央财政部还上报省里」这种倒挂。 */
  I.bandFix = function (text, band) {
    if (!text) return text;
    var rules = {
      town: [['省里', '县里'], ['省级', '县级'], ['省政府', '县政府'], ['省督查', '县督查'],
             ['部委', '县里'], ['中央', '县里'],
             ['市里', '县里'], ['市级', '县级'], ['全市', '全县'], ['各县', '各乡'], ['市督查', '县督查'], ['市政府', '县政府'], ['市里要', '县里要']],
      county: [['省里', '市里'], ['省级', '市级'], ['全省', '全市'], ['各省', '各县'], ['省政府', '市政府'], ['省里要', '市里要'],
               ['部委', '市里'], ['中央', '市里'], ['国家', '市里']],
      city: [['部委', '省里'], ['国家', '省里'], ['中央', '省里']],
      province: [['省里', '中央'], ['省级', '中央级'], ['省政府', '政务院'], ['省督查', '政务院督查']],
      national: [
        /* 上级词：中央部委的上级是政务院（架构正式名，posts.js GOV_NAME.national）——
         * 「上报部里」= 向自身/部内上报，越位；正确去向是政务院（用户 2026-11-10 纠正）。 */
        ['省里', '政务院'], ['省级', '国家级'], ['省政府', '政务院'], ['省督查', '政务院督查'],
        ['市里', '政务院'], ['市级', '国家级'], ['市政府', '政务院'], ['市督查', '政务院督查'],
        /* 下级词：角色坍缩到直接下级（省）；辖区词坍缩到全国。
         * 「各乡镇填表、县里汇总」→「各省填表、省里汇总」——执行层与汇总层同步升一级。 */
        ['各县', '各省'], ['各乡镇', '各省'], ['各乡', '各省'], ['各市', '各省'],
        ['县里', '省里'], ['县级', '省级'], ['县政府', '省政府'], ['县督查', '省督查'], ['全县', '全国']
      ]
    }[band];
    if (!rules) return text;
    var out = String(text);
    rules.forEach(function (r) { if (out.indexOf(r[0]) >= 0) out = out.split(r[0]).join(r[1]); });
    return out;
  };
  I.bandOf = function (s) { return (s && s.post && s.post.band) || 'county'; };

  /* ---- 主函数：模板 + 局面 + uid → 实例 ----
   * uid 由调用方给（形如 't7'），同 uid 必得同实例。 */
  I.build = function (tpl, s, uid) {
    var rng = ST.svc.rng.at(s.seed, 'fill:' + uid);
    var size = tpl.size || 1.0;
    var slots = tpl.slots || {};
    var vals = {}, k;
    var band = I.bandOf(s);

    for (k in slots) if (Object.prototype.hasOwnProperty.call(slots, k)) {
      var meta = slots[k] || {};
      if (meta.kind === 'word' && !meta.cluster) meta = { kind: 'word', cluster: tpl.cluster };
      vals[k] = I.fillSlot(s, rng, meta.kind, meta, size, tpl.cluster);
    }

    var inst = {
      uid: uid,
      tplId: tpl.id,
      line: tpl.line,
      role: I.roleOf(s),
      phase: tpl.phase,
      size: size,
      cluster: tpl.cluster,
      source: tpl.source || 'bureau',
      decay: !!tpl.decay,
      /* 属性标签三件套（用户 2026-11-11）：视图徽章与搁置/办理机制都从实例读。
       * decay 布尔字段保留兼容（= decayLvl≥1），数值档在 decayLvl。 */
      decayLvl: (typeof tpl.decay === 'number') ? tpl.decay : (tpl.decay ? 1 : 0),
      urgency: (typeof tpl.urgency === 'number') ? tpl.urgency : 0,
      priority: (typeof tpl.priority === 'number') ? tpl.priority : 0,
      key: !!tpl.key,
      flags: tpl.flags || {},
      title: I.bandFix(I.render(tpl.title, vals), band),
      body: I.bandFix(I.render(tpl.body, vals), band),
      tags: [tpl.cluster],
      values: vals,
      opts: (tpl.opts || []).map(function (o) {
        return {
          tier: o.tier,
          text: I.bandFix(I.render(o.text, vals), band),
          mods: o.mods || {},
          d: I.optDelta(s, o.tier, size, o.mods, tpl)
        };
      })
    };
    inst.bodyFull = inst.title + '｜' + inst.body;
    return inst;
  };

  /* ---- 只填槽、不渲染文本：补池算指纹用（性能）----
   * 与 build 同一 rng 流（'fill:'+uid）、同一 fillSlot 序列，
   * 故返回的 vals 与 build 里 inst.values 完全一致——指纹不能有任何歧义。 */
  I.slotVals = function (tpl, s, uid) {
    var rng = ST.svc.rng.at(s.seed, 'fill:' + uid);
    var size = tpl.size || 1.0;
    var slots = tpl.slots || {};
    var vals = {}, k;
    for (k in slots) if (Object.prototype.hasOwnProperty.call(slots, k)) {
      var meta = slots[k] || {};
      if (meta.kind === 'word' && !meta.cluster) meta = { kind: 'word', cluster: tpl.cluster };
      vals[k] = I.fillSlot(s, rng, meta.kind, meta, size, tpl.cluster);
    }
    return vals;
  };

  /* ---- 批量：给一批模板分配 uid 并实例化 ---- */
  I.buildMany = function (tpls, s, uidPrefix) {
    return tpls.map(function (t, i) {
      return I.build(t, s, (uidPrefix || 'i') + i);
    });
  };

  ST.svc = ST.svc || {};
  ST.svc.inst = I;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
