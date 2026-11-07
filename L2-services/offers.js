/* ============================================================================
 * L2-services / offers.js —— 6.5 去向推荐池 + 6.6 重用向
 * ----------------------------------------------------------------------------
 * 规格（6.5 T21）：
 *   正常晋升            6 岗  可升高一职级的合法岗位池（含跨条块，见 6.6）
 *   晋升·临近退休/健康差  2 岗  闲职池：民代会机关及专门委员会、政策研究室等
 *   平级重用            4 岗  核心岗池（见 6.6 五类重用向）
 *   平级轮岗            1 岗  随机同级、含金量相近
 *   降级                1 岗  系统默认降一级
 * 6.5 规则：
 *   ① 「所推各岗均为与玩家现职级相匹配（晋升类为高一职级）的合法职位，
 *      职级标注严格取自 3.3.7，不得臆造」
 *   ② 含金量 = 部门核心度 × 地区档位 × 是否领导职，量化为 pv（6.10）
 *   ③ 未选者不消耗、留池；选定并确认即生成任命通知（3.6）
 *   ⑥ 机关与地区节点须在落点确定前先行物化
 * ========================================================================== */
(function (ST) {
  'use strict';

  var OF = {};
  function CFG() { return ST.cfg.score.pv; }
  function half2(v) { return Math.round(v * 100) / 100; }

  var LEVEL = { national: 1.00, province: 0.85, city: 0.65, county: 0.45, town: 0.30 };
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

  function pickCore(rng) {
    var r = rng.next(), acc = 0;
    for (var i = 0; i < CORES.length; i++) {
      acc += CORE_W[i];
      if (r <= acc) return CORES[i];
    }
    return CORES[CORES.length - 1];
  }

  /* 要害部门（6.6）：委员会组织部/政法部/办公厅；政府发改/财政/公安 */
  var KEY_DEPTS = {
    national: ['发展改革委员会', '财政部', '公安部', '商务部', '组织部', '办公厅'],
    province: ['省发展改革委员会', '省财政厅', '省公安厅', '省委组织部', '省委办公厅'],
    city: ['市发展改革委员会', '市财政局', '市公安局', '市委组织部', '市委办公室'],
    county: ['县发展改革委员会', '县财政局', '县公安局', '县委组织部', '县委办公室'],
    town: []
  };

  /* 闲职池：民代会机关及专门委员会、政策研究室 */
  var IDLE_DEPTS = {
    national: ['政策研究室', '民众代表大会法制工作委员会'],
    province: ['省委政策研究室', '省民众代表大会法制工作委员会'],
    city: ['市委政策研究室', '市民众代表大会法制工作委员会'],
    county: ['县委政策研究室', '县民众代表大会法制工作委员会'],
    town: ['镇民众代表大会主席团办公室']
  };

  function dedupe(list) {
    var seen = {}, out = [];
    list.forEach(function (c) {
      /* 去重键要含辖区，否则「同名的副县长」会被当成重复而漏岗 */
      var k = [c.band, c.body || '', c.org.top, c.title,
               c.prov, c.city, c.county, c.town].join('|');
      if (seen[k]) return;
      seen[k] = 1;
      out.push(c);
    });
    return out;
  }

  /* --------------------------------------------------------------------------
   * 生成推荐池
   *   type: promote / reuse / idle / rotate / demote
   * ------------------------------------------------------------------------ */
  OF.build = function (s, type) {
    var PP = ST.svc.postpath;
    var rng = ST.svc.rng.stream(s, 'offer');
    var C = ST.cfg.posts;
    var lv = s.lv || 0;
    var list = [], i, band, kind, cand, pool;

    if (type === 'promote' && lv === 0) {
      /* ⑦ 科员→主任科员是「职级晋升」，不是职务晋升：基本就在本部门本机关，
       * 既不该推跨部门岗位，也没有平台可比。只给一个「本部门主任科员」。
       * 主任科员是职级、不是领导职务（2019 职务与职级并行后无「副主任科员」）。 */
      var p0 = s.post || {};
      var b0 = p0.band || 'county';
      list = [{
        band: b0, lv: 1, kind: 'clerk', title: PP.titleAt(b0, 1),
        depth: p0.depth || ((C.DEPTH[b0] || {})[1] || 1),
        core: (typeof p0.core === 'number' ? p0.core : 0.70),
        circle: 0, sys: p0.sys || 'gov',
        prov: p0.prov, city: p0.city, county: p0.county, town: p0.town,
        org: p0.org || { top: p0.deptName || '', mid: '', sec: '', sub: '' },
        deptName: p0.deptName || (p0.org && p0.org.top) || '',
        tag: '本部门职级晋升', type: 'promote'
      }];
    } else if (type === 'promote') {
      var to = Math.min(((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1, lv + 1);
      /* A4 冷岗翻身：二线部门（core≤0.20）任满一届且绩效合格以上 → 候选 6→8 */
      var MC = ST.cfg.move, coldTo = 8;
      var isColdRevive = false;
      if (MC && MC.coldRevive && MC.coldRevive.enabled) {
        var thr = (MC.coldRevive.coreMax != null ? MC.coldRevive.coreMax : 0.20);
        var lim = ST.svc.promote ? ST.svc.promote.tenureLimit(s) : 5;
        isColdRevive = (s.post.core || 0) <= thr &&
          ((s.postYears || 0) >= lim) &&
          ((s.perf && s.perf.band) || 'pass') !== 'fail';
      }
      var capN = isColdRevive ? coldTo : 6;
      pool = PP.bandPool(to);
      /* 用户 m18906③：晋升必须有一个「原单位晋升」选项——不能全是跨部门的。
       * 若当前层级在目标职级的层级池内，就先给一个留在本机关/内设的竞争岗位
       * （org/dept 沿用当前岗位），再补跨部门候选。 */
      var own = null;
      var curBand = (s.post && s.post.band) || 'county';
      /* 用户 m20348：内部晋升 = 大体系不变——在中央发改委晋升后还在中央发改委，
       * 从中央发改委到某某市发改委，那不叫内部晋升。所以内部候选必须同时满足
       * 同层级、同辖区、同机关（dept 不变）；且晋升候选里至少要有一个。
       * 用 TITLE 原表判断该层级是否真设有这个职级（titleAt 会回退上一档，不能用来判）。 */
      var rawTitle = (C.TITLE && C.TITLE[curBand]) ? C.TITLE[curBand][to] : null;
      if (rawTitle) {
        try {
          var ownKind = PP.kindAt(curBand, to, rawTitle);
          var atGovOwn = (ownKind === 'chief' && C.GOV_CHIEF.test(rawTitle)) ||
                         (ownKind === 'exec' && C.GOV_DEPUTY.test(rawTitle));
          own = PP.candidate(s, rng, {
            band: curBand, lv: to, kind: ownKind,
            core: Math.min(1, (s.post.core || 0.70) + 0.05),
            circle: (s.post.circle || 0.50),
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
      if (own) { own.tag = '本机关内部晋升'; list = dedupe([own].concat(list)); }
      /* 用户 m22027：部门内设处室（部内设司/厅内设处/局内设科）的干部，
       * 「想去地方任职机会还是比较少」——现实里央地交流是小规模、
       * 有计划的（中组部 2010 年组织 66 名、2016 年新一轮 54 名中央司局级
       * 干部到地方任职，占中央部委司局级干部总量不到 1%～2%/年），
       * 绝大多数在部内逐级晋升。所以对内设机构出身的人，跨层级/跨条块
       * 候选压到「整批里至多 1 个，且只有约 12% 的批次会出现」。
       * 判据：机构深度 ≥2（内设一级/二级）或当前就是内设机构负责人。 */
      var innerBorn = !!((s.post && ((s.post.depth || 1) >= 2 || s.post.kind === 'inner')));
      var crossLeft = innerBorn ? (rng.next() < 0.12 ? 1 : 0) : 99;
      /* 6.5 规则①：必须凑满 capN 岗；去重后不足就换辖区再抽 */
      for (i = 0; i < 200 && list.length < capN; i++) {
        var cross = true;
        if (innerBorn && crossLeft <= 0) cross = false;
        band = cross ? pool[Math.floor(rng.next() * pool.length)] : curBand;
        if (innerBorn && band !== curBand) crossLeft--;
        kind = PP.kindAt(band, to);
        /* 岗位类型按 6.10 的岗位类型档分配：正职少、副职多 */
        if (kind === 'chief' && rng.next() > 0.45) kind = 'deputy';
        /* 其中一部分是「常务副职」（3.3.7）：只在该层级真设常务时才成立，
         * 县局/市局、乡镇这一类由 PP.candidate 里的 P.execGate 再挡一次。 */
        if (kind === 'deputy' && PP.canExec && PP.canExec(band, 'gov', to) && rng.next() < 0.30) kind = 'exec';
        cand = PP.candidate(s, rng, {
          band: band, lv: to, kind: kind, core: pickCore(rng),
          /* 政府主官必须换辖区，否则会出现三个「县长·同一个县」 */
          rePlaces: (kind === 'chief') ? true : (i > 12 && rng.next() < 0.6)
        });
        cand.type = 'promote';
        list.push(cand);
        list = dedupe(list);
        /* 内设出身：同层级候选凑满即停，不硬凑上限 */
        if (innerBorn && list.length >= 3) break;
      }
      list = dedupe(list).slice(0, capN);
      if (isColdRevive) list.coldRevive = true;
    } else if (type === 'reuse') {
      /* 6.6 五类重用向。「升任常务副职」只有在真设常务的层级才成立：
       * 政府常务副职（县/市/省的副县长/副市长/副省长、部委常务副部长）由
       * P.execGate 按 band 判，市局、县局、乡镇不设常务，故不能凭职级硬开。 */
      var bandNow = (s.post && s.post.band) || 'county';
      var hasExec = PP.canExec ? PP.canExec(bandNow, 'gov', lv) : ([4, 6, 8, 10].indexOf(lv) >= 0);
      var kinds = [
        hasExec ? { tag: '升任常务副职', kind: 'exec', circle: 1.00, core: 0.70 }
                : { tag: '转任要害部门', kind: 'deputy', circle: 0.70, core: 1.00 },
        { tag: '进入委员会常委会', kind: 'deputy', circle: 1.00, core: 0.70 },
        { tag: '转任要害部门', kind: 'deputy', circle: 0.70, core: 1.00 },
        { tag: '转任更重要平台', kind: 'deputy', circle: 0.50, core: 0.70, rePlaces: true },
        { tag: '条块互换', kind: 'deputy', circle: 0.50, core: 0.45, rePlaces: true }
      ];
      var bandNow = (s.post && s.post.band) || 'county';
      kinds.forEach(function (k, idx) {
        if (list.length >= 4) return;
        /* 重用向要真的换平台：辖区与机关都变，否则就是原地不动 */
        var b = k.rePlaces ? (PP.bandPool(lv)[idx % PP.bandPool(lv).length]) : bandNow;
        var key = (KEY_DEPTS[b] || [])[idx % Math.max(1, (KEY_DEPTS[b] || []).length)];
        cand = PP.candidate(s, rng, {
          band: b, lv: lv, kind: k.kind, circle: k.circle, core: k.core,
          dept: k.tag === '转任要害部门' ? key : undefined
        });
        cand.type = 'reuse';
        cand.tag = k.tag;
        list.push(cand);
      });
      list = dedupe(list).slice(0, 4);
    } else if (type === 'idle') {
      var b2 = (s.post && s.post.band) || 'county';
      var idep = IDLE_DEPTS[b2] || [];
      /* m16562③：明升暗降——由 engine.js 的退休/健康特判触发时（s._nearRetirePlacing），
       * 候选闲职的职级要跟着升一级（明升），落点仍是闲职（暗降）。
       * 常规 marginal→idle（平调闲职）则职级不变。 */
      var lvIdle = s._nearRetirePlacing ? Math.min(((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1, lv + 1) : lv;
      for (i = 0; i < 2; i++) {
        cand = PP.candidate(s, rng, {
          band: b2, lv: lvIdle, kind: 'inner', circle: 0, core: 0.20,
          dept: idep[i % Math.max(1, idep.length)]
        });
        cand.type = 'idle';
        cand.tag = s._nearRetirePlacing ? ('明升暗降·' + s._nearRetirePlacing + '·闲职') : '闲职';
        list.push(cand);
      }
    } else if (type === 'rotate') {
      var b3 = (s.post && s.post.band) || 'county';
      cand = PP.candidate(s, rng, { band: b3, lv: lv, core: 0.45, rePlaces: true });
      cand.type = 'rotate';
      cand.tag = '交流轮岗';
      list.push(cand);
    } else if (type === 'demote') {
      var dl = Math.max(0, lv - 1);
      var b4 = PP.bandPool(dl)[Math.floor(rng.next() * PP.bandPool(dl).length)];
      cand = PP.candidate(s, rng, { band: b4, lv: dl, core: 0.45 });
      cand.type = 'demote';
      cand.tag = '降级';
      list.push(cand);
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
      var r = OF.pvOf(c);
      c.pv = rotBias !== 1 ? Math.min(1, Math.round(r.pv * rotBias * 100) / 100) : r.pv;
      c.pvParts = r.parts;
      c.coreName = OF.coreName(c.core);
    });

    /* 6.5 规则①：晋升类必须严格高一职级 */
    if (type === 'promote') list = list.filter(function (c) { return c.lv === lv + 1; });
    /* 含金量从高到低排，玩家一眼看出哪个是「要害」 */
    list.sort(function (a, b) { return b.pv - a.pv; });
    return list;
  };

  OF.makePending = function (s, type) {
    var list = OF.build(s, type);
    if (!list.length) return null;
    s.pendingOffer = { type: type, list: list, y: s.date.y, m: s.date.m };
    return s.pendingOffer;
  };

  /* --------------------------------------------------------------------------
   * 落定：把候选岗位写进状态（相当于任命生效）
   * ------------------------------------------------------------------------ */
  OF.apply = function (s, idx) {
    var pend = s.pendingOffer;
    if (!pend) return null;
    var c = pend.list[idx];
    if (!c) return null;
    var from = s.lv;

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

    var prevDoc = { kind: '任免', title: '任 ' + c.title };
    var oldBand = (s.post && s.post.band) || '';
    s.post = {
      band: c.band, kind: c.kind, title: c.title, depth: c.depth,
      core: c.core, circle: c.circle, sys: c.sys || 'gov',
      base: c.base || c.title,
      prov: c.prov, city: c.city, county: c.county, town: c.town,
      org: c.org, deptName: c.deptName
    };
    /* 系统里另有 postKind 字段名的地方做兼容 */
    s.lv = c.lv;
    /* 「常务」身份落到头衔上（层级不支持时自动退回普通副职） */
    var PPx = ST.svc.postpath;
    if (PPx && PPx.fixExec) { PPx.fixExec(s); s.post.postKind = s.post.kind; }
    if (ST.svc.gen && ST.svc.gen.purge) ST.svc.gen.purge(s);   // 职级变了，旧池净化
    /* 年限归零（用户 m02945）：层级真的变了（晋升/降级）→ 层级年限与岗位年限
     * 同时归零；同层级调动（重用/轮岗/闲职）→ 只归零岗位年限。 */
    s.stayFix = 0;
    var ENG = ST.rt && ST.rt.engine;
    if (ENG && ENG.stampTenure) ENG.stampTenure(s, (s.lv !== from) ? 'rank' : 'post');
    else { s.lvYears = 0; s.postYears = 0; }

    var PP = ST.svc.postpath;
    var disp = PP.display(s);
    s.pendingOffer = null;

    /* 换了辖区/层级 → 面板基本面按新本级重取（3.4.3）。同辖区内调动保留既有值。 */
    if (ST.rt && ST.rt.engine && ST.rt.engine.reinitPanels && oldBand !== c.band) {
      ST.rt.engine.reinitPanels(s, true);
    }

    /* 薪酬锚点（m03583）：band 变了（如 town→city）必须按新手下重算 base，否则
     * `s.pay.base` 还停在旧 band 的 4000，月薪永远跟新岗位不对齐。
     * 用户 m18906④：跨部门调动不按中心队层级基数重算，而是「新月薪 = 原月薪 × 调动系数」
     * （目的地层级 × 经济档定系数，钳在 60%~120%）。 */
    if (ST.svc.salary && oldBand !== c.band && ST.svc.salary.relocate) {
      ST.svc.salary.relocate(s, c.band, ST.svc.rng.stream(s, 'pay'));
    } else if (ST.svc.salary && oldBand !== c.band && ST.svc.salary.init) {
      ST.svc.salary.init(s, ST.svc.rng.stream(s, 'pay'));
    }

    /* 用户 m18906② 同批问题：调换**层级**时 `purge` 只清了旧部门模板，
     * 本月已摊开的事件还没跟着换——部委下到乡镇，当月仍是那批部委事务。
     * 层级一变就把本月整组重灌；已处理过就先不动（下月自然换），
     * 免得把已选走的凭据也换掉。 */
    if (oldBand !== c.band && ST.rt && ST.rt.engine && ST.rt.engine.refreshEvents) {
      var me = s.monthEvents;
      var settled = (me && me.done) ? me.done.length : 0;
      var live = (me && me.items) ? me.items.filter(function (x) { return x; }).length : 0;
      var isEmpty = !me || !me.items || (settled === 0 && live === 0);
      if (isEmpty) { try { ST.rt.engine.refreshEvents(s); } catch (re) { } }
    }

    if (ST.svc.salary) ST.svc.salary.markPostChange(s, c.type === 'promote' ? 'promote' : 'reuse');
    /* ⑦ 晋升文书只写具体职位，不写 pv / 部门核心度这类「含量」 */
    prevDoc.summary = pend.type === 'promote' ? disp : (disp + '（' + OF.coreName(c.core) + '部门，pv ' + c.pv + '）');
    prevDoc.from = from;
    prevDoc.to = s.lv;
    /* 履历时间必须盖当前局内年月，否则归档里全部渲染成「1年1月」 */
    prevDoc.y = s.date.y;
    prevDoc.m = s.date.m;
    if (s.docs) s.docs.push(prevDoc);
    s.lastOffer = { type: pend.type, tag: c.tag || '', pv: c.pv, text: disp };
    return { post: s.post, display: disp, offer: c, type: pend.type };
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
