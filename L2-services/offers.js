/* ============================================================================
 * L2-services / offers.js —— 6.5 去向推荐池 + 6.6 重用向
 * ----------------------------------------------------------------------------
 * 池子规模（用户 2026-11-09 定规：任何调动都玩家择岗，只分可选多少）：
 *   正常晋升            8 岗  可升高一职级的合法岗位池（含跨条块，见 6.6）
 *   晋升·临近退休/健康差  2 岗  闲职池：民代会机关及专门委员会、政策研究室等
 *   平级重用            6 岗  核心岗池（见 6.6 五类重用向）
 *   平级轮岗            4 岗  四口比例抽，含系统口保底
 *   降级                1 岗  降一级，择 1（处分/绩效降级都走这里）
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
    var sys = C.sysOf ? C.sysOf({ deptName: o.dept }) : 'gov';
    if (sys === 'gov' || sys === 'police') return null;
    var entries = PP.sysPostsOfDept(o.band, o.lv, o.dept);
    if (!entries.length) return null;
    var e = rng.pick(entries);
    return PP.sysCandidate(s, rng, {
      band: o.band, lv: o.lv, entry: e, core: o.core, circle: o.circle, tag: o.tag
    });
  }

  /* --------------------------------------------------------------------------
   * 系统口候选（委员会 / 民代会 / 法检监 / 纪委）
   * ----------------------------------------------------------------------------
   * 用户 2026-11-08 裁定：这些岗位在主路径（晋升、轮岗）里也要出现，不能整局只在
   * 政府与公安两个口子里打转。权重按现实分量排：党委最重、民代会次之，
   * 法院/检察院再次，监察院与纪委因其正职多由纪委书记、政法委书记兼任而略低。
   * 岗位本身由 P.sysPosts 按「层级 × 建制职级」给出，故与 6.5 规则①（严格高一职级）
   * 天然吻合——命中哪一层级哪一职级，就是那个职级的合法岗位。
   * ------------------------------------------------------------------------ */
  /* --------------------------------------------------------------------------
   * 四大口（用户 2026-11-08 口径）：政府 60 / 委员会 20 / 民代会 8 / 法检 12
   * ----------------------------------------------------------------------------
   * 委员会口含纪律检查委员会与监察院（合署办公）；公安属政府组成部门，算政府口。
   * 三个候选池（晋升、重用、轮岗）都按这张表分口，池子大小见 OF.CAP。
   * SYS_W 只管口内各系统之间的相对权重，不影响口与口的比例。
   * ------------------------------------------------------------------------ */
  var SYS_W = {
    party: 1.00, peoplecongress: 0.70, court: 0.45,
    procuratorate: 0.45, supervisory: 0.30, disc: 0.40
  };
  function POOL_W() {
    return (ST.cfg.posts && ST.cfg.posts.POOL_W) ||
      { gov: 0.60, party: 0.20, npc: 0.08, legal: 0.12 };
  }
  function clsOf(sys) {
    var P = ST.cfg.posts;
    return (P && P.poolClass) ? P.poolClass(sys) : 'gov';
  }
  /* 池子规模（用户 2026-11-08：晋升 8 岗、重用 6 岗、轮岗 4 岗；
   * 2026-11-09 补定：闲职 2、降级 1——降级也是调动，玩家择 1 岗） */
  OF.CAP = { promote: 8, reuse: 6, rotate: 4, idle: 2, demote: 1 };

  /* 按四口比例把 n 个席位分下去：先取整，余额按小数部分做无放回加权抽
   * （最大余额法），长期比例精确等于 P.POOL_W，不会像「逐席独立掷」那样
   * 被保底逻辑拉偏，也不会出现整批全是政府口。 */
  OF.quota = function (n, rng) {
    var W = POOL_W(), keys = Object.keys(W), base = {}, rem = [], sum = 0;
    keys.forEach(function (k) {
      var exact = W[k] * n;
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
    /* 小池保障：权重≥0.05 的系统口若在 n 较小的池里被最大余额法挤到 0 席
     * （4 席轮岗池里 8% 的民大必为 0、6 席重用池里也常被挤掉），强制给 1 席以保证
     * 「各系统都偶尔出现」，从席位最多的口（通常是政府）扣 1 席。n≥8 的主晋升池各
     * 口本就有席，不受影响（用户 2026-11-11：调动择岗里委员会/法检/民大都要出现，
     * 不能整局轮不到系统口）。 */
    if (n >= 4) {
      keys.forEach(function (k) {
        if (W[k] >= 0.05 && base[k] === 0) {
          var donor = null, maxv = -1;
          keys.forEach(function (d) { if (base[d] > maxv) { maxv = base[d]; donor = d; } });
          if (donor && base[donor] > 0) { base[donor]--; base[k]++; }
        }
      });
    }
    return base;
  };

  /* 该职级在各层级上的系统口岗位全表（bandPool 的重复项自带层级权重）。
   * cls 给定时只留该口的岗位（gov 口不走这里，走 PP.candidate）。 */
  /* 党委班子正副职称谓（书记/副书记，中央层为主席/副主席）。
   * 这些岗位本身就是常委会成员岗位（orgMembership.committee=true）。 */
  var BOARD_TITLE = /^(?:书记|副书记|主席|副主席)$/;

  OF.sysPool = function (s, lv, cls) {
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
    var out = [], seen = {};
    PP.bandPool(lv).forEach(function (b) {
      var ps = C.sysPosts(b, lv);
      for (var i = 0; i < ps.length; i++) {
        var e = ps[i];
        if (cls && cls !== 'gov' && clsOf(e.sys) !== cls) continue;
        if (!srcCmt && e.sys === 'party' && BOARD_TITLE.test(e.title)) continue;
        var k = b + '|' + e.sys + '|' + e.dept + '|' + e.title;
        if (seen[k]) continue;
        seen[k] = 1;
        out.push({ band: b, sys: e.sys, dept: e.dept, title: e.title, w: SYS_W[e.sys] || 0.30 });
      }
    });
    return out;
  };

  OF.sysOffer = function (s, rng, o) {
    var PP = ST.svc.postpath;
    var pool = OF.sysPool(s, o.lv, o.cls);
    if (o.sysList) {
      pool = pool.filter(function (p) { return o.sysList.indexOf(p.sys) >= 0; });
    }
    /* 内设出身的干部跨层级机会少（m22027），系统口候选也压在同层级里 */
    if (o.band) {
      pool = pool.filter(function (p) { return p.band === o.band; });
    }
    if (o.used) {
      pool = pool.filter(function (p) { return !o.used[p.band + '|' + p.dept + '|' + p.title]; });
    }
    if (!pool.length) return null;
    var pick = pickWeighted(rng, pool);
    /* 核心圈：党委岗位天然靠核心，人大偏程序性，法检监居中 */
    var circle = o.circle != null ? o.circle
      : (pick.sys === 'party' ? 0.75 : pick.sys === 'peoplecongress' ? 0.45
        : pick.sys === 'disc' ? 0.60 : 0.50);
    return PP.sysCandidate(s, rng, {
      band: pick.band, lv: o.lv, sys: pick.sys, dept: pick.dept, title: pick.title,
      core: o.core, circle: circle, tag: o.tag || ''
    });
  };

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
      /* A4 冷岗翻身：二线部门（core≤0.20）任满一届且绩效合格以上 → 候选 8→10 */
      var MC = ST.cfg.move;
      var coldTo = (MC && MC.coldRevive && MC.coldRevive.slotsTo) || 10;
      var isColdRevive = false;
      if (MC && MC.coldRevive && MC.coldRevive.enabled) {
        var thr = (MC.coldRevive.coreMax != null ? MC.coldRevive.coreMax : 0.20);
        var lim = ST.svc.promote ? ST.svc.promote.tenureLimit(s) : 5;
        isColdRevive = (s.post.core || 0) <= thr &&
          ((s.postYears || 0) >= lim) &&
          ((s.perf && s.perf.band) || 'pass') !== 'fail';
      }
      var capN = isColdRevive ? coldTo : ((OF.CAP && OF.CAP.promote) || 8);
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
      /* 席位分配（用户 2026-11-08）：晋升池 8 岗，按四口 60/20/8/12 逐席抽，
       * 每个权重非零的口至少留 1 席——8% 的人大若逐席独立抽，单批里有近三成
       * 一个都不出现，玩家会以为这口根本没开。
       * 内设出身（局内科室干部）跨条块机会少：政府 3 席 + 系统口 1 席，且系统口
       * 只给党委／纪委／民代会、同层级——「财政局预算科长直接当法院院长」不现实。 */
      /* 席位分配：统一按四口 POOL_W 配额（最大余额法），普通出身与内设出身
       * 用同一张配额表——内设出身不剥夺系统口席位，只是把跨层级/跨条块限制在
       * 同辖区（见下方 sysOffer 的 band 约束），避免「财政局科长直接当法院院长」
       * 这类跨区硬跳，却不致于让委员会/法检/民大在择岗池里彻底消失
       * （用户 2026-11-11：委员会/法检的档位职位含金量不比政府差，占比要贴合 POOL_W）。 */
      var q = OF.quota(capN, rng);
      var slots = [];
      Object.keys(q).forEach(function (cl) {
        for (var j = 0; j < q[cl]; j++) slots.push(cl);
      });
      /* 极端情况（该职级系统口岗位一个都抽不到）至少留一席系统口 */
      if (slots.length && slots.every(function (x) { return x === 'gov'; })) {
        slots[slots.length - 1] = 'party';
      }
      /* 内部晋升（m18906③）占一席：从 gov 配额里腾出一席，避免把 gov 比例顶高 */
      if (own) {
        var gi = slots.lastIndexOf('gov');
        if (gi >= 0) slots.splice(gi, 1);
        slots.unshift('own');
      }
      /* 政府口候选：6.5 规则①，职级恒为 lv+1。force=必须换辖区（补位去重用） */
      var govCand = function (attempt, force) {
        var cross = true;
        if (innerBorn && crossLeft <= 0) cross = false;
        var bd = cross ? pool[Math.floor(rng.next() * pool.length)] : curBand;
        if (innerBorn && bd !== curBand) crossLeft--;
        var kd = PP.kindAt(bd, to);
        /* 岗位类型档由职级阶梯天然决定：副局长/副县长等副职档 kindAt 即为 deputy，
         * 局长/县长等正职档为 chief。不再把部门正职人为降成「副职」——局长这一档
         * 在阶梯上没有副职名号（副局长是低一档的职级），硬降会产出「kind=deputy
         * 却顶着局长头衔」的错配候选，落地成「经××人民政府研究决定：任××局长」
         * 的越权文书（政府组成部门正职须经本级党委提名→民大常委会决定任命，
         * 2026-11-16 用户对照《地方组织法》核实）。
         * 一级政府主官（县长/市长/省长/总理）同理保持 chief——副职名号是副县长，
         * 不会顶着「县长」的头衔去坐一个局。 */
        /* 其中一部分是「常务副职」（3.3.7）：只在该层级真设常务时才成立，
         * 县局/市局、乡镇这一类由 PP.candidate 里的 P.execGate 再挡一次。 */
        if (kd === 'deputy' && PP.canExec && PP.canExec(bd, 'gov', to) && rng.next() < 0.30) kd = 'exec';
        var cd = PP.candidate(s, rng, {
          band: bd, lv: to, kind: kd, core: pickCore(rng),
          /* 政府主官必须换辖区，否则会出现三个「县长·同一个县」 */
          rePlaces: force ? true : ((kd === 'chief') ? true : (attempt > 12 && rng.next() < 0.6)),
          /* 同批次多个政府口候选各自掷「政府秘书长」骰（2026-11-14） */
          vary: attempt
        });
        cd.type = 'promote';
        return cd;
      };

      var usedK = {};
      list.forEach(function (c) { usedK[c.band + '|' + (c.org && c.org.top) + '|' + c.title] = 1; });
      /* 系统口候选：优先抽本类；本类抽空时轮询其它系统口，最后才回退政府，
       * 确保「选不到委员会岗位」不会变成「多一个政府岗位」——系统口席位必须真正
       * 落在系统口（用户 2026-11-11）。 */
      var SYS_FALLBACK = ['party', 'npc', 'legal'];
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
            ? (oc === 'party' ? ['party', 'disc']
              : oc === 'npc' ? ['peoplecongress']
              : ['court', 'procuratorate'])
            : null;
          var c = OF.sysOffer(s, rng, {
            lv: to, core: pickCore(rng), used: usedK, cls: oc,
            /* 内设出身（局内科室干部）的央地交流少（m22027）：系统口候选也压在同层级，
             * 不放行跨层级——否则「财政局科长直接当外市法院院长」既不合现实，也把
             * boardtest H（内设出身跨层级≤20%）冲到 100%。非内设出身才放开跨层级。 */
            band: (innerBorn ? curBand : null), sysList: sl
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
        if (cl === 'gov') {
          got = govCand(attemptN++);
        } else {
          got = sysPick(cl);
          if (!got) got = govCand(attemptN++);   /* 绝对兜底：系统口实在无岗才补政府 */
        }
        if (!got) return;
        got.type = 'promote';
        if (cl !== 'gov') got.tag = '跨条块·系统口';
        list.push(got);
      });
      list = dedupe(list).slice(0, capN);
      /* 补足：系统口席位（如低职级本层级没有 court/proc 岗位）回退政府后，
       * 生成的政府候选可能与既有政府岗撞重被 dedupe 去掉，导致不足 capN
       * （syspooltest 实测 lv3/5/6/7 出现 7≠8）。这里再生成不重复候选填满，
       * 避免「晋升池永远少一岗」。top-up 仍走 govCand，inner-born 受 crossLeft
       * 约束、不会借机抬高跨层级率。 */
      var topGuard = 0;
      while (list.length < capN && topGuard++ < 48) {
        var tc = govCand(topGuard);
        if (!tc) break;
        var tk = [tc.band, tc.org && tc.org.top, tc.title,
          tc.prov, tc.city, tc.county, tc.town].join('|');
        if (usedK[tk]) continue;
        if (list.some(function (c) {
          return c.band === tc.band && (c.org && c.org.top) === (tc.org && tc.org.top) &&
            c.title === tc.title && c.prov === tc.prov && c.city === tc.city &&
            c.county === tc.county && c.town === tc.town;
        })) continue;
        usedK[tk] = 1; tc.type = 'promote'; list.push(tc);
      }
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
      /* 平级重用池 6 岗（用户 2026-11-08）：6 席**全部**按四口 60/20/8/12 逐席抽。
       * 抽到政府口的席位轮流套 6.6 的四类重用向（常务副职／进班子／要害部门／上平台／
       * 条块互换），抽到系统口的就是「转任系统口」——县长转人大主任、副县长转法院院长
       * 都是常规安排。此前前 4 席先塞政府口、末 2 席才抽四口，政府口实测占到 81%，
       * 与 60% 差太远。 */
      var capR = (OF.CAP && OF.CAP.reuse) || 6;
      var govKinds = kinds;
      var qR = OF.quota(capR, rng), seqR = [];
      Object.keys(qR).forEach(function (cl) {
        for (var j = 0; j < qR[cl]; j++) seqR.push(cl);
      });
      if (seqR.every(function (x) { return x === 'gov'; })) seqR[seqR.length - 1] = 'party';
      var gIdx = 0, sysR = 0;
      for (i = 0; i < seqR.length; i++) {
        var clR = seqR[i];
        var cR = null;
        if (clR === 'gov') {
          var kR = govKinds[gIdx++ % govKinds.length];
          /* 重用向要真的换平台：辖区与机关都变，否则就是原地不动 */
          var bR = kR.rePlaces ? (PP.bandPool(lv)[i % PP.bandPool(lv).length]) : bandNow;
          var keyR = (KEY_DEPTS[bR] || [])[i % Math.max(1, (KEY_DEPTS[bR] || []).length)];
          /* 平级重用的岗位身份按目标层级阶梯取，不能硬编码 deputy——
           * 局长平级转任要害部门仍是正职（县发改局长→县财政局长），硬编码 deputy
           * 会产出「kind=deputy 却顶着局长头衔」的错配候选，落地成「经××人民政府
           * 研究决定：任××局长」的越权文书（政府组成部门正职须经本级党委提名→
           * 民大常委会决定任命，2026-11-16 用户对照《地方组织法》核实）。 */
          var kindR = kR.kind === 'exec' ? 'exec' : PP.kindAt(bR, lv, PP.titleAt(bR, lv));
          cR = PP.candidate(s, rng, {
            band: bR, lv: lv, kind: kindR, circle: kR.circle, core: kR.core,
            dept: kR.tag === '转任要害部门' ? keyR : undefined,
            vary: 'r' + i
          });
          cR.tag = kR.tag;
        } else {
          cR = OF.sysOffer(s, rng, { lv: lv, cls: clR, core: pickCore(rng) });
          if (cR) { cR.tag = '转任系统口'; sysR++; }
        }
        if (!cR) continue;
        cR.type = 'reuse';
        list.push(cR);
        list = dedupe(list);
      }
      if (!sysR && list.length) {
        var scR = OF.sysOffer(s, rng, { lv: lv });
        if (scR) { scR.type = 'reuse'; scR.tag = '转任系统口'; list[list.length - 1] = scR; }
      }
      list = dedupe(list).slice(0, capR);
      /* 6.5 T21：平级重用固定岗数。两个「转任要害部门」若抽到同一机关会被去重掉，
       * 会少一岗，这里补足。 */
      for (i = 0; list.length < capR && i < 20; i++) {
        var bp = PP.bandPool(lv);
        var bT = bp[(i + 1) % bp.length];
        var cT = PP.candidate(s, rng, {
          band: bT, lv: lv, kind: PP.kindAt(bT, lv, PP.titleAt(bT, lv)),
          core: pickCore(rng), rePlaces: true, vary: 'rt' + i
        });
        cT.type = 'reuse';
        cT.tag = '转任更重要平台';
        list.push(cT);
        list = dedupe(list);
      }
    } else if (type === 'idle') {
      var b2 = (s.post && s.post.band) || 'county';
      var idep = IDLE_DEPTS[b2] || [];
      /* m16562③：明升暗降——由 engine.js 的退休/健康特判触发时（s._idleLvUp=true），
       * 候选闲职的职级要跟着升一级（明升），落点仍是闲职（暗降）。
       * 常规「平调闲职」（任期届满／临退休未晋升／健康失能）则职级不变。
       * 注意：这里必须用 _idleLvUp 而不是 _nearRetirePlacing —— 后者只表达「为什么退二线」，
       * 曾经的写法会让临退休平调、健康平调也被上抬一级，与「职级不变」的口径冲突。 */
      var lvIdle = s._idleLvUp ? Math.min(((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1, lv + 1) : lv;
      var capI = (OF.CAP && OF.CAP.idle) || 2;
      for (i = 0; i < capI; i++) {
        var idepI = idep[i % Math.max(1, idep.length)];
        /* 系统机关（政策研究室/民大常委会法制工委）按真实建制阶梯生成
         * （副主任/主任），避免出现「县委政策研究室副局长」这类政府职务名污染；
         * 该 (band, lv) 下机关无对应系统岗位时回退普通闲职。 */
        cand = sysOrgCandidate(s, rng, { band: b2, lv: lvIdle, dept: idepI, core: 0.20, circle: 0 })
          || PP.candidate(s, rng, {
            band: b2, lv: lvIdle, kind: 'inner', circle: 0, core: 0.20, dept: idepI
          });
        cand.type = 'idle';
        cand.tag = s._idleLvUp
          ? ('明升暗降·' + (s._nearRetirePlacing || '') + '·闲职')
          : (s._nearRetirePlacing ? ('退居二线·' + s._nearRetirePlacing + '·闲职') : '闲职');
        list.push(cand);
      }
    } else if (type === 'rotate') {
      var b3 = (s.post && s.post.band) || 'county';
      /* 交流轮岗池 4 岗（用户 2026-11-08）：现实里党委、人大、法检监与政府部门
       * 之间定期互调（6.7 跨条块交流），故四席都按四口 60/20/8/12 抽；
       * 一个系统口都没抽到时保底换一席，否则玩家在整局里可能一直轮不到系统口。 */
      var capT = (OF.CAP && OF.CAP.rotate) || 4, sysT = 0;
      var qT = OF.quota(capT, rng), seqT = [];
      Object.keys(qT).forEach(function (cl) {
        for (var j = 0; j < qT[cl]; j++) seqT.push(cl);
      });
      if (seqT.every(function (x) { return x === 'gov'; })) seqT[seqT.length - 1] = 'party';
      for (i = 0; i < seqT.length; i++) {
        var clT = seqT[i];
        var cT3 = null;
        if (clT === 'gov') {
          cT3 = PP.candidate(s, rng, { band: b3, lv: lv, core: 0.45, rePlaces: true, vary: 't' + i });
          cT3.type = 'rotate';
          cT3.tag = '交流轮岗';
        } else {
          cT3 = OF.sysOffer(s, rng, { lv: lv, cls: clT, core: pickCore(rng) });
          if (cT3) {
            cT3.type = 'rotate';
            cT3.tag = '交流轮岗·系统口';
            sysT++;
          }
        }
        if (!cT3) continue;
        list.push(cT3);
        list = dedupe(list);
      }
      /* 撞车（同层级同机关同职务）被去重掉时用政府口补足 4 岗 */
      for (i = 0; list.length < capT && i < 40; i++) {
        var cTf = PP.candidate(s, rng, { band: b3, lv: lv, core: 0.45, rePlaces: true, vary: 'tf' + i });
        cTf.type = 'rotate';
        cTf.tag = '交流轮岗';
        list.push(cTf);
        list = dedupe(list);
      }
      if (!sysT && list.length) {
        var scT = OF.sysOffer(s, rng, { lv: lv });
        if (scT) { scT.type = 'rotate'; scT.tag = '交流轮岗·系统口'; list[list.length - 1] = scT; }
      }
    } else if (type === 'demote') {
      var dl = Math.max(0, lv - 1);
      var b4 = PP.bandPool(dl)[Math.floor(rng.next() * PP.bandPool(dl).length)];
      /* noSecretary：降级落点不应出现「市政府秘书长」这类组成人员正职（2026-11-14） */
      cand = PP.candidate(s, rng, { band: b4, lv: dl, core: 0.45, noSecretary: true });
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
        prov: oldP.prov, city: oldP.city, county: oldP.county, town: oldP.town
      };
    }

    var prevDoc = { kind: '任免', title: '任 ' + c.title };
    var oldBand = (s.post && s.post.band) || '';
    s.post = {
      band: c.band, kind: c.kind, title: c.title, depth: c.depth,
      core: c.core, circle: c.circle, sys: c.sys || 'gov',
      base: c.base || c.title,
      prov: c.prov, city: c.city, county: c.county, town: c.town,
      org: c.org, deptName: c.deptName,
      /* 闲职务标记（2026-11-09）：闲职不是「临时岗位」，而是一条状态——
       * 在岗期间晋升概率折减（promote.prob）、不再参与轮岗与重用（flatRules）。
       * 换到任何实职即自动为 false。 */
      idle: c.type === 'idle'
    };
    /* 系统里另有 postKind 字段名的地方做兼容 */
    s.lv = c.lv;
    /* 「常务」身份落到头衔上（层级不支持时自动退回普通副职） */
    var PPx = ST.svc.postpath;
    if (PPx && PPx.fixExec) { PPx.fixExec(s); s.post.postKind = s.post.kind; }
    /* 年限归零（用户 m02945）：层级真的变了（晋升/降级）→ 层级年限与岗位年限
     * 同时归零；同层级调动（重用/轮岗/闲职）→ 只归零岗位年限。 */
    s.stayFix = 0;
    var ENG = ST.rt && ST.rt.engine;
    if (ENG && ENG.stampTenure) ENG.stampTenure(s, (s.lv !== from) ? 'rank' : 'post');
    else { s.lvYears = 0; s.postYears = 0; }

    var PP = ST.svc.postpath;
    /* 分管领域随新岗走（2026-11-16 用户实测：择岗落地后分管仍显示旧职/入场
     * 时的口子——s.post 此前不写 line/clusters，dutyText 一路回落到 s.entry.line）。
     * 候选自带 line/clusters（PP.candidate/sysCandidate 都带）；缺省按新机关名现算。 */
    s.post.line = c.line ||
      ((ST.svc.entry && ST.svc.entry.lineOf) ? ST.svc.entry.lineOf(c.deptName || (c.org && c.org.top) || '') : '') || 'gov';
    s.post.clusters = (c.clusters && c.clusters.length) ? c.clusters.slice()
      : (PP.lineClusters(s.post.line) || ['office_affairs']).slice();
    var disp = PP.display(s);
    s.pendingOffer = null;
    /* 临时标记只对这一次择岗有效，落地即清；否则下一次普通平调闲职
     * 会被误当成「明升暗降」而上抬一级。 */
    delete s._nearRetirePlacing;
    delete s._idleLvUp;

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

    /* 降级减薪（用户 2026-11-09 定口径：月薪按新职级重算）：按层级系数比例折减
     * 基数并清职务变动加成，落地当月生效。跨 band 降级先走 relocate（调动系数管
     * 层级/地区差），再按职级比例叠加（降级折减管职级差，两不重复计）。 */
    if (pend.type === 'demote' && ST.svc.salary && ST.svc.salary.onDemote) {
      ST.svc.salary.onDemote(s, from, c.lv);
    }

    /* 事件更新机制（用户 2026-11-14）：调动落地 = 结果「变化」——清空当前事件池，
     * 按新职位/地区/级别重新生成 1 年实例。放在 reinitPanels（辖区/层级面板重取）
     * 与薪酬重算之后，保证新实例的槽位取值用新岗位语境。
     * 本月已摊开的事件不动（在办凭据不换，下月 refreshEvents 自然整组重灌）；
     * 本月尚空则由下方层级变化分支立即重投放。 */
    if (ST.svc.gen && ST.svc.gen.ensureYear) ST.svc.gen.ensureYear(s, true);
    else if (ST.svc.gen && ST.svc.gen.purge) ST.svc.gen.purge(s);   // 旧版兜底：仅按条线净化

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

    /* 降级不标薪酬加成：markPostChange 只有 promote/reuse 两档正向加成，
     * 降级若误标 reuse 等于「被降级反而涨薪」（2026-11-09）。 */
    if (ST.svc.salary && pend.type !== 'demote')
      ST.svc.salary.markPostChange(s, pend.type === 'promote' ? 'promote' : 'reuse');
    /* ⑦ 晋升文书只写具体职位，不写 pv / 部门核心度这类「含量」 */
    prevDoc.summary = pend.type === 'promote' ? disp : (disp + '（' + OF.coreName(c.core) + '部门，pv ' + c.pv + '）');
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
            summary: f.org + ' · ' + f.docTitle,
            text: f.org + '　' + f.docNo + '　' + (f.body || '')
          });
        });
      } catch (e) { pack = null; }   /* 生成失败不阻断落岗，白文 prevDoc 兜底 */
    }
    s.lastOffer = { type: pend.type, tag: c.tag || '', pv: c.pv, text: disp };
    return { post: s.post, display: disp, offer: c, type: pend.type, pack: pack };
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
