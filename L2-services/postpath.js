/* ============================================================================
 * L2-services / postpath.js —— 岗位生成器 + 职务头衔串接器
 * ----------------------------------------------------------------------------
 * 依据（用户 m02686「罚你再去读文档」）：
 *   3.3    五级与阶梯：科（股）→ 处（科）→ 司（局、厅）
 *   3.3.7  领导职务与级别总表：职级标注严格取自此表，不得臆造
 *   3.3.8  职务头衔生成格式：①委员会 ②组委会 ③行政，段内「、」段间「，」
 *   6.5    晋升换层级 + 岗位池；6.7 跨条块交流
 *   3.5.5  世界树：机关与地名须在落点前物化，且同种子可复现
 *
 * 只做三件事：
 *   ① 由「层级 × 职级 × 系统」生成合法岗位（单位、内设机构、职务名、kind）
 *   ② 把岗位串成 3.3.8 规定的完整职务头衔
 *   ③ 晋升时按 6.5 重定层级（band）与辖区，而不是终身待在一个县
 * ========================================================================== */
(function (ST) {
  'use strict';

  var PP = {};
  function CFG() { return ST.cfg.posts; }

  /* ---------------- 一、层级 × 职级 → 职务名（3.3 阶梯） ---------------- */
  PP.titleOf = function (s) {
    return PP.titleAt((s.post && s.post.band) || 'county', s.lv || 0);
  };

  PP.titleAt = function (band, lv) {
    var C = CFG();
    var row = C.TITLE[band] || C.TITLE.county;
    var NL = (ST.cfg.ranks && ST.cfg.ranks.count) || 14;
    var t = row[Math.max(0, Math.min(NL - 1, lv))];
    if (t) return t;
    for (var i = lv - 1; i >= 0; i--) if (row[i]) return row[i];
    return '科员';
  };

  /* 单位主官 / 副职 / 内设负责人 / 非领导
   * title 可选：传入时按该职务名判，否则按 band+lv 查表（常务副职靠 title 才能认出来） */
  PP.kindAt = function (band, lv, title) {
    if (lv <= 1 && !/^常务/.test(title || '')) return 'staff';
    var t = title || PP.titleAt(band, lv);
    /* 职级序列（职务与职级并行）：主任科员均为职级、非领导职务
     * （2026-12-12 回退：新建制部委 lv3/lv4 是副科长/科长，不走此档） */
    if (/级主任科员$/.test(t)) return 'clerk';
    /* 常务副职：头衔带「常务」前缀（3.3.7 常务副职高配半级） */
    if (/^常务/.test(t)) return 'exec';
    /* 用户 m23556/m23734：政议局设常委四名（委员会中央主席兼国家元首 / 政务院总理 / 民大常委会主任 / 纪律委员会书记）与委员 */
    if (/^政议局常委$/.test(t)) return 'exec';
    if (/^民大常委会主任$/.test(t)) return 'chief';
    if (/^民大常委会副主任$/.test(t)) return 'deputy';
    if (/^政议局委员$/.test(t)) return 'deputy';
    /* 单位本级正职（一级政府主官或部门主官；national 政务院组成人员：政务委员／政务院秘书长亦为副国级正职；
     * 地方各级政府秘书长/办公室主任同为本级政府组成人员正职格位——市政府秘书长＝正处级，2026-11-14） */
    if (/^(局长|厅长|部长|县长|市长|省长|总理|镇长|政务委员|政务院秘书长|省政府副秘书长兼办公厅主任|市政府秘书长兼办公室主任|县政府办公室主任|省政府秘书长|市政府秘书长|副秘书长兼办公厅主任|总经理|负责人)$/.test(t)) return 'chief';
    /* 党委／纪委本级的书记是正职，副书记与常委是副职——都不是「内设机构负责人」
     * （m24110；此前「副书记」会落到末尾的 inner，被误当内设职位）。 */
    if (/^书记$|^纪委书记$|^委员会书记$/.test(t)) return 'chief';
    if (/^副书记$|^常委$|^常务委员会委员$/.test(t)) return 'deputy';
    /* 单位本级副职（法检监/民大常委会的副职也算，见 P.EXEC_BASE） */
    if (/^(副县长|副市长|副省长|副总理|副局长|副厅长|副部长|副镇长|副院长|副检察长|副院长|副主任|副主席|副总经理)$/.test(t)) return 'deputy';
    /* 内设机构正职：司长/处长/科长/股长（3.3 阶梯里属「内设」，不是单位主官） */
    return 'inner';
  };

  /* 该层级/系统能不能设常务副职，以及该层级的法定职务名是否可加「常务」
   * （门槛表在 L0-config/posts.js 的 P.execGate，见用户 m08530 补充设定） */
  PP.canExec = function (band, sys, lv) {
    var C = CFG();
    var t = PP.titleAt(band, lv);
    return C.execGate(band, sys || 'gov', t);
  };

  /* 把 s.post 的「常务」身份落实成头衔：能设就加前缀，不能设就退回普通副职。
   * post.base 永远保存法定职务名（副县长），post.title 才是显示名（常务副县长）。 */
  PP.fixExec = function (s) {
    var C = CFG();
    var p = s.post || {};
    var band = p.band || 'county';
    var legal = p.base || PP.titleAt(band, s.lv || 0);
    p.base = legal;
    if (p.kind !== 'exec') { p.title = legal; return p.kind; }
    if (!C.execGate(band, p.sys || 'gov', legal, p.deptName || (p.org && p.org.top) || '')) {
      p.kind = /^副/.test(legal) ? 'deputy' : PP.kindAt(band, s.lv, legal);
      p.title = legal;
      return p.kind;
    }
    p.title = C.execName(legal);
    p.kind = 'exec';
    return 'exec';
  };

  /* 地名 → 经济档（T1 发达／T2 中等／T3 欠发达）。世界是程序化地名，没有
   * 逐地经济数据，用与 worldtree/worldaxis 同族的 FNV-1a 从地名派生稳定档位，
   * 分布对齐 econ.sampleWeight（T1 0.2／T2 0.5／T3 0.3）。同地名恒同档，跨端一致。 */
  PP.placeTier = function (name) {
    var n = String(name || '');
    if (!n) return 'T2';
    var h = 0x811c9dc5;
    for (var i = 0; i < n.length; i++) {
      h ^= n.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    var u = h / 4294967296;               /* [0,1) */
    return u < 0.2 ? 'T1' : u < 0.7 ? 'T2' : 'T3';
  };
  /* 异地重用择向「更发达地方」（用户 2026-11-16）：按经济档加权抽地名——
   * 档位越高权重越大，且严格高于现任地档位时再乘 4（落实「更发达」）。
   * curTier 缺省时只按档位权重。 */
  var TIER_RANK = { T3: 1, T2: 2, T1: 3 };
  var TIER_SCORE = { T3: 1, T2: 2, T1: 4 };
  PP.pickDeveloped = function (rng, names, curTier) {
    var list = names || [];
    if (!list.length) return undefined;
    var curR = TIER_RANK[curTier] || 0;
    var ws = [], tot = 0, i;
    for (i = 0; i < list.length; i++) {
      var t = PP.placeTier(list[i]);
      var w = TIER_SCORE[t] || 1;
      if (curR && (TIER_RANK[t] || 0) > curR) w *= 4;
      ws.push(w); tot += w;
    }
    var r = rng.next() * tot;
    for (i = 0; i < list.length; i++) { r -= ws[i]; if (r <= 0) return list[i]; }
    return list[list.length - 1];
  };

  /* 部门全称（用户 m20348）：「市发展改革委员会」这种「层级字 + 部门名」
   * 拼出来的双市字样是错的，读起来像「市市监督管理局」。要写成全称
   * 「随云市发展改革委员会」，用玩家真实的辖区名替换掉开头的层级字。 */
  PP.deptFull = function (s, name, band, place) {
    var str = String(name || '');
    if (!str) return str;
    var p = (s && s.post) || {};
    var b = band || p.band || 'county';
    if (b === 'central') return str;          /* 中央用部委法定全名，不加辖区 */
    var placeName = place || (b === 'province' ? p.prov : b === 'city' ? p.city
      : b === 'county' ? p.county : p.town) || '';
    if (!placeName) return str;
    /* 已经带真实辖区名的原样返回 */
    if (str.indexOf(placeName) === 0 && str.length > placeName.length) return str;
    var token = { province: '省', city: '市', county: '县', town: '镇' }[b] || '';
    var base = str;
    if (token && base.charAt(0) === token) base = base.slice(1);
    /* 县辖区在城区也叫「区局」，另留一个兜底层级字 */
    else if (base.charAt(0) === '区') base = base.slice(1);
    if (!base) return str;
    return placeName + base;
  };

  /* 批内辖区专名避让（2026-11-26 用户截图：晋升/重用批出两个「东岭市人民政府市长」
   * ——两个候选分属不同省，抽名对不同的省算出**同名市**，dupKey 含省判为不同岗都留下，
   * 但显示串只到本级名，玩家看到两个同名市长；同理晋升批两个「南岭县局局长」）。
   * 同 band 撞**本级显示专名**（city band 避市名、county 避县名、town 避镇名、
   * province 避省名）时换一个未用的重抽，并同步 org.top / deptName（政府口机关名
   * 带辖区）。用 placeRng 独立子流，不扰动主候选流。返回是否改过。
   * 不同市的同名县若不在同一 band 不算撞（显示带市前缀可区分）；此处只按同 band 去重。 */
  /* 批内显示身份键：band+本级地名+机关全名+职务。只有玩家在界面上看到的
   * 完整身份全同（两个「东岭市人民政府市长」）才算撞名；同县不同机关
   * （南岭县财政局的股长 vs 南岭县公安局的队长）显示可区分，不算撞。
   * offers.js 标 usedPl 必须用同一键，两处口径不一致会导致避让失效或过度。 */
  PP.placeClashKey = function (c) {
    if (!c || !c.band || c.band === 'central') return null;
    var fld = c.band === 'province' ? 'prov' : c.band === 'city' ? 'city'
      : c.band === 'county' ? 'county' : 'town';
    if (!c[fld]) return null;
    return c.band + '|' + c[fld] + '|' + ((c.org && c.org.top) || '') + '|'
      + ((c.org && c.org.mid) || '') + '|' + (c.title || '');
  };

  PP.avoidPlaceClash = function (c, used, placeRng) {
    if (!c || !c.band || c.band === 'central') return false;
    var N = ST.content.names;
    var band = c.band;
    var pool = band === 'province' ? N.prov : band === 'city' ? N.city
      : band === 'county' ? N.county : N.town;
    if (!pool || !pool.length) return false;
    var fld = band === 'province' ? 'prov' : band === 'city' ? 'city'
      : band === 'county' ? 'county' : 'town';
    var key = PP.placeClashKey(c);
    if (!c[fld] || !key || !used[key]) return false;   /* 未撞，原样 */
    var old = c[fld];
    var orgTop0 = (c.org && c.org.top) || '';
    /* 换名时机关名/部门名里嵌的辖区一起换（东岭市人民政府→新名市人民政府），
     * 试名也按换名后的完整显示身份判键，避免换出来的名字又撞上本批别人。 */
    var fixWith = function (s, nu) {
      s = String(s || '');
      return (s.indexOf(old) === 0) ? nu + s.slice(old.length) : s;
    };
    var free = pool.filter(function (n) {
      return !used[band + '|' + n + '|' + fixWith(orgTop0, n) + '|'
        + ((c.org && c.org.mid) || '') + '|' + (c.title || '')];
    });
    if (!free.length) return false;                    /* 池尽，保留原名 */
    var nu = placeRng.pick(free);
    c[fld] = nu;
    if (c.org && c.org.top) c.org.top = fixWith(c.org.top, nu);
    if (c.deptName) c.deptName = fixWith(c.deptName, nu);
    return true;
  };

  /* 单位名（isFull 缺省补全为辖区全称；3.3.8 组委会挂在「本机关」上） */
  PP.unitFull = function (s, name, c) {
    var band = (c && c.band) || (s.post && s.post.band) || 'county';
    var place = c ? (band === 'province' ? c.prov : band === 'city' ? c.city
      : band === 'county' ? c.county : c.town) : null;
    return PP.deptFull(c ? { post: c, seed: s.seed } : s, name, band, place);
  };

  /* 3.3.8 规则二：组委会挂在「本机关」上，内设负责人挂单位、单位主官挂政府 */
  /* 组委会（＝组委会）组成人员名单：3–7 人，副省部级以上不超过 9 人（条例十四条）。
   * 结构按现实班子：书记（主任）＝行政正职；副书记（副主任）＝常务副职；委员＝
   * 其余副职 + 派驻本单位的纪检监察组组长（条例十四条明列）+ 必要时重要内设机构
   * 或下属单位成员主要负责人（少数）。用户 m22520 要求「按现实组委会设计」。 */
  PP.boardRoster = function (s) {
    var C = CFG();
    var p = s.post || {};
    var band = p.band || 'county';
    var quota = C.boardQuota ? C.boardQuota(band) : 7;
    var seat = C.boardSeat ? C.boardSeat({
      kind: p.kind, title: p.title, band: band, sys: p.sys,
      deptName: p.deptName || (p.org && p.org.top) || ''
    }) : null;
    var org = PP.boardOrg(s);
    var rng = ST.svc.rng.at(seedOf(s) ^ 0x5bd1, 'board|' + band + '|' + org + '|' +
      Math.round(s.lv || 0) + '|' + (p.kind || ''));
    var mk = function () { return ST.content.personName(rng); };
    /* 组委会书记＝本机关一把手。一级政府（政务院/人民政府）的书记是总理/省长/
     * 市长/县长/镇长；政府秘书长/办公室主任虽进本级组委会（成员席位），但不是
     * 一把手，不任书记——名单里书记由本级政府正职担任，玩家以成员入列
     * （2026-11-14，「进班子不进级别」）。 */
    var isSec = C.isGovSecretary ? C.isGovSecretary({ title: p.title, band: band }) : false;
    var seats;
    if (isSec) {
      seats = [
        { role: '书记', name: mk() },
        { role: '副书记', name: mk() },
        { role: '成员', name: (s.name || '该同志'), me: true, note: '秘书长（进班子不进级别）' }
      ];
    } else {
      seats = [{ role: '书记', name: (s.name || '该同志'), me: true }];
      /* 一名副主任（常务副职）；书记空缺时由上级指定其主持日常工作（第二十一条） */
      if (p.kind === 'exec' || p.kind === 'chief' || p.kind === 'deputy') {
        seats.push({ role: '副书记', name: mk(), me: p.kind === 'exec' });
      }
    }
    seats.push({ role: '成员', name: mk(), note: '派驻纪检监察组组长' });
    var want = Math.min(quota, Math.max(3, (p.kind === 'chief' ? 4 : 3) + 1));
    while (seats.length < want) seats.push({ role: '成员', name: mk() });
    return {
      org: org,
      approver: C.boardApprover ? C.boardApprover(band, PP.nearName(s)) : '',
      quota: quota,
      cap: quota,
      seat: seat,
      seats: seats.slice(0, quota),
      total: Math.min(seats.length, quota)
    };
  };

  PP.boardOrg = function (s) {
    var C = CFG();
    var p = s.post || {};
    var kind = p.kind || PP.kindAt(p.band, s.lv);
    var t = p.title || '';
    var sys = p.sys || 'gov';
    if (C.GOV_CHIEF.test(t) || C.GOV_DEPUTY.test(t)) return PP.govName(s);
    /* 政议局是委员会的核心机构，委员会系统不设组委会（用户 m22897），
     * 所以政议局常委/委员没有 ②段。 */
    /* 公安/法院/检察院：本机关就是该系统机关，不能挂到随机业务局上
     * （用户 m20849：组委会＝现实组委会，挂的是「本机关」）。
     * 纪委/监察委员会不在此列——纪委监委是委员会机构，不设组委会
     * （boardSeat 已裁定返回 null，2026-11-20 用户口径），②段恒空。 */
    if (sys === 'peoplecongress') return PP.nearName(s) + '民大常委会';
    if (sys === 'police' || sys === 'court' || sys === 'procuratorate') {
      var organ = (C.organInTitle && C.organInTitle(t, sys)) ||
        (C.sysOrgan && C.sysOrgan(sys, p.band)) ||
        (p.org && p.org.top) || '';
      if (organ) return PP.unitFull(s, organ);
    }
    return PP.unitFull(s, (p.org && p.org.top) || '') || PP.govName(s);
  };

  /* ---------------- 二、岗位生成（单位 + 内设机构） ---------------- */
  PP.assignUnits = function (post, lv, rng, prefer) {
    var I = ST.cfg.institutions, org = post.org;
    if (!I || !org) return;
    var path = I.pickPath(rng, post.band, org.top, lv, post.kind, prefer);
    Object.assign(org, path);
    post.depth = 1 + [path.mid, path.sec, path.sub].filter(Boolean).length;
    if (post.kind === 'inner') {
      var unit = path.sub || path.sec || path.mid;
      if (unit) post.title = I.unitTitle(unit, /^副/.test(post.title));
      else {
        post.kind = 'clerk';
        post.title = lv === 2 ? '二级主任科员' : '非领导干部';
      }
    }
  };

  PP.genPost = function (s, band, rng, o) {
    o = o || {};
    var N = ST.content.names, O = ST.content.orgs;
    var lv = s.lv || 0;
    var C = CFG();
    var depth = (C.DEPTH[band] || {})[lv] || 1;
    var post = s.post || (s.post = {});

    post.band = band;
    post.kind = PP.kindAt(band, lv);
    post.title = PP.titleAt(band, lv);
    post.base = post.title;
    post.sys = post.sys || 'gov';

    /* 辖区链：省→市→县→乡镇。
     * 3.5.5 世界树：地名不落盘，由「全局种子 + 世界路径」现算，
     * 只把玩家自己的岗位节点写进存档。 */
    if (ST.svc.worldtree && (!post.prov || o.rePlaces)) {
      var c = ST.svc.worldtree.chain(s.seed, band, s.wtTick || 0);
      post.prov = c.prov; post.city = c.city; post.county = c.county; post.town = c.town;
    } else {
      post.prov = post.prov || rng.pick(N.prov);
      post.city = post.city || rng.pick(N.city);
      post.county = post.county || rng.pick(N.county);
      post.town = post.town || rng.pick(N.town);
    }

    /* 内设单位名按职务单位后缀挑（用户 2026-11-22 补充）：
     * 通用内设阶梯岗（处长/科长/股长）要落带对应后缀的单位——处长落「X处」、
     * 科长落「X科」。内设池里混了「办公室」（一把手按现实是主任，不是处长/科长），
     * 被通用阶梯岗抽中会错配出「办公室处」「办公室科」。故按 title 的单位后缀过滤，
     * 过滤后为空（如全部不匹配）再退回随机，保证不产空单位。 */
    var pickUnit = function (opts, t) {
      var tt = String(t || '');
      if (!/(长|主任)$/.test(tt)) return rng.pick(opts);
      var m = /(司|处|科|股|庭|室)/.exec(tt);
      if (!m) return rng.pick(opts);
      var hit = opts.filter(function (x) {
        return new RegExp(m[1] + '$').test(String(x));
      });
      return hit.length ? rng.pick(hit) : rng.pick(opts);
    };
    var org = { top: '', mid: '', sec: '', sub: '' };
    if (band === 'central') {
      org.top = rng.pick(O.ministry);
      /* #296（用户「厅局司下面处科直接拼接」）：部委本级领导（lv≥9 副部长/部长）
       * 不挂司局——司局名只属于司局本级及以下岗位（lv≤8 司长/副司长/处长/科长…，
       * 司长是司局正职、内设机构不进班子），否则拼出「民政部执法监督局·部长」。
       * 注意：真闸门在 institutions.pickPath 的 max.central=8（下方 assignUnits 会
       * 用 pickPath 结果覆盖此处的 org），此行仅作同口径落值、保持注释与行为一致
       * （2026-12-12 修正：原 lv≥8 注释误伤司长，且曾把此死代码误当真闸门）。 */
      var midPick = rng.pick(O.bureau);
      org.mid = (lv <= 8) ? midPick : '';
      /* 司（depth1）→处室（depth2）→科（depth3）逐级生成内设单位名：
       * 处长/副处长(depth2)要落具体处室、科长/副科长(depth3)再落科。
       * 旧逻辑只在 depth>=3 才生成处室名，导致处长拿不到处室名，
       * 文书/显示把「社会司」+「处」硬拼成「社会司处」（用户截图 bug）。 */
      if (depth >= 2) org.sec = pickUnit(O.division, post.title);
      if (depth >= 3) org.sub = pickUnit(O.section, post.title);
    } else if (band === 'province') {
      org.top = rng.pick(N.provinceDept);
      /* #296：省厅阶梯「厅→处→科」逐级落全——处长/副处长落处室名；
       * 科长/副科长落「处室名＋科名」两级（不再只拼到处名，出现「综合处·科长」
       * 这类处科错配）；科员/主任科员落处室名；厅长/副厅长（机关本级）不挂内设。 */
      var pUs = PP.unitSuf(post.title);
      var pMid = pickUnit(O.provSection, pUs === '科' ? '处长' : post.title);
      if (pUs === '处') org.mid = pMid;
      else if (pUs === '科') { org.mid = pMid; org.sec = pickUnit(O.section, post.title); }
      else if (depth >= 2) org.mid = pMid;
    } else if (band === 'city') {
      org.top = rng.pick(N.cityDept);
      if (depth >= 2) org.mid = pickUnit(O.citySection, post.title);
    } else if (band === 'county') {
      org.top = rng.pick(N.countyDept);
      if (depth >= 2) org.mid = pickUnit(O.countySection, post.title);
    } else {
      /* 3.3 P0103：乡镇不设业务局，由政府统一调度 */
      org.top = post.town + '人民政府';
      org.mid = rng.pick(O.townSection);
    }
    post.org = org;
    /* 部门全称：市发展改革委员会 → 随云市发展改革委员会（用户 m20348） */
    post.deptName = PP.deptFull(s, org.top, band);
    post.depth = depth;
    PP.assignUnits(post, lv, rng, org);
    /* 条线随部门走：模板只推本部门口的事 */
    if (ST.svc.entry) post.line = ST.svc.entry.lineOf(org.top || post.deptName || '');
    /* 副职分管领域（用户 m19446）：分管从所属条线的 clusters 中取口子，
     * 事件池后面按这个人次（clusters）对同 topic 模板加权。 */
    post.clusters = (PP.lineClusters(post.line) || ['office_affairs']).slice();
    /* 科室配比池：落岗时从本条线配比池抽一套存进岗位档（要求与旧岗不同）；
     * 老档无此字段不迁移，由 secRatio.mixOf 运行时补抽。 */
    if (ST.cfg.secRatio) ST.cfg.secRatio.assign(s, org, null);
    return post;
  };

  /* ---------------- 三、3.3.8 头衔串接 ---------------- */
  /* 委员会名称（用户 m23458）：地方＝××省委/市委/县委/镇委员会；中央＝委员会中央。
   * 街道办事处一级的委员会（用户 m23734）一律简作「街道工委」。 */
  PP.cmtOrg = function (s) {
    var p = (s && s.post) || {}, band = p.band || 'county';
    if (band === 'central') return '中央委员会';
    var near = PP.nearName(s);
    var street = '';
    String(p.deptName || (p.org && p.org.top) || '').replace(/^(.{1,6}?街道)/, function (m, g) { street = g; });
    if (street) return street + '工委';   /* 用户 m23734：街道一级的委员会简称「街道工委」 */
    var bare = near.replace(/(省|市|县|区|镇|乡)$/, '');
    var map0 = { province: '省委', city: '市委', county: '县委', town: '镇委员会' };
    return bare + (map0[band] || '县委');
  };

  PP.nearName = function (s) {
    var p = s.post || {}, band = p.band || 'county';
    if (band === 'central') return '全国';
    if (band === 'province') return p.prov || '本省';
    if (band === 'city') return p.city || '本市';
    if (band === 'town') return p.town || '本镇';
    return p.county || '本县';
  };

  /* 上级委员会机关名（跨级高配用）：市委书记→上级为省→「××省委」；
   * 县委书记→上级为市→「××市委」；其余层级无上级常委下兼，返回 null。 */
  PP.parentCmtOrg = function (s) {
    var p = s.post || {}, band = p.band || 'county';
    var parentBand = band === 'city' ? 'province' : (band === 'county' ? 'city' : null);
    if (!parentBand) return null;
    var near = parentBand === 'province' ? (p.prov || '本省') : (p.city || '本市');
    var bare = String(near).replace(/(省|市|县|区|镇|乡)$/, '');
    return bare + (parentBand === 'province' ? '省委' : '市委');
  };

  /* 跨级高配唯一口径（2026-12-20 双口径合并）：高配只来自
   * post.highConfig——常委席空缺考察胜出晋升入常、副职高配、
   * 临江经济大省高配，职级实打实提升并落账。旧版按属地档位
   * 概率打的高配标签已删除，不再与 matter-core 场景语义双重
   * 描述同一座位；无 highConfig 即非常规高配座位。 */
  PP.highConfigSecretary = function (s) {
    var p = s.post || {}, band = p.band || 'county';
    if (!p.highConfig) return null;
    var land = band === 'city' ? p.city : p.prov;
    var seat = p.highConfig.seat;
    return { seat: seat === 'standing' ? '常委' : '政府副职', label: land +
      (seat === 'standing' ? '委常委' : band === 'city' ? '副市长' : '副省长') };
  };

  /* 高配级别即个人职级（晋升已落账），显示层不再取席位级高者。 */
  PP.highConfigLv = function (s) {
    return (s.post && s.post.highConfig) ? s.lv : null;
  };

  PP.govName = function (s) {
    var p = s.post || {}, band = p.band || 'county';
    var C = CFG();
    if (band === 'town') return (p.town || '') + C.GOV_NAME.town;
    if (band === 'county') return (p.county || '') + C.GOV_NAME.county;
    if (band === 'city') return (p.city || '') + C.GOV_NAME.city;
    if (band === 'province') return (p.prov || '') + C.GOV_NAME.province;
    return C.GOV_NAME.central;
  };

  /* 局种子：0 合法，!= null 判断不被 || 吞成兜底 1。 */
  function seedOf(s) { return s && s.seed != null ? s.seed : 1; }
  /* 属地键：分管/board 等确定性派生带属地，同职级同部门换个
   * 县/市不再整套同分管同人名；同岗属地恒定，显示不漂。 */
  function placeKeyOf(post) {
    post = post || {};
    return [post.prov || '', post.city || '', post.county || '',
      post.town || ''].join('/');
  }

  function stablePick(seed, mod) {
    var h = 2166136261, str = String(seed);
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return ((h >>> 8) % mod) / mod;
  }

  /* ---------------- 副职分管领域（现实治理口径，用户 m19446） ----------------
   * 现实里地方副职、部门副职都有「分管领域」，挂勾的是所在条线的业务口子：
   *   副市长分管工业、信息化、商务、安全生产 / 分管农业农村、乡村振兴、水务；
   *   县局副局长分管安全生产、执业文秘、财务审计、信访维稳……
   * 游戏里因此给副职头衔后加「（分管××）」，并要求事件池的事发跟分管业务强相关。
   * 先按该条线的 clusters 聚合出一个分管领域、最多两个口子。 */
  var DUTY_BY_CLUSTER = {
    agri_water: ['农业农村', '水利'],
    supply: ['粮食保供', '供销'],
    office_affairs: ['机关事务', '综合运转'],
    statistics: ['统计核算', '经济运行监测'],
    commerce_soe: ['商务流通', '市场监管'],
    justice: ['治安政法', '依法行政'],
    culture: ['文化旅游', '宣传思想'],
    urban: ['城乡建设', '自然资源规划'],
    livelihood: ['民生保障', '卫生健康'],
    tech: ['科技创新', '产业转型升级'],
    transport: ['交通运输', '安全生产'],
    archive: ['档案史志', '机要']
  };

  /* 各条线的业务簇基（与各 L5-content/lines/*.js 的 clusters 同源，保证分管领域与事件池簇一致） */
  var LINE_CLUSTERS = {
    gov: ['office_affairs', 'statistics'], dev: ['statistics', 'commerce_soe', 'office_affairs'],
    fin: ['statistics', 'office_affairs'], pub: ['justice', 'urban', 'livelihood'],
    edu: ['livelihood'], dept: ['office_affairs', 'urban', 'livelihood'],
    mca: ['livelihood', 'office_affairs'], hrss: ['livelihood', 'office_affairs'],
    health: ['livelihood'], natres: ['urban'], housing: ['urban'],
    mee: ['urban', 'transport'], mem: ['transport', 'urban', 'livelihood'],
    tax: ['statistics', 'commerce_soe'],
    tobacco: ['commerce_soe'], fsr: ['commerce_soe', 'statistics'],
    power: ['tech', 'commerce_soe'], transport: ['transport', 'urban'],
    agri: ['agri_water', 'supply', 'office_affairs'],
    tech: ['tech', 'commerce_soe'], govOffice: ['office_affairs', 'statistics'],
    data: ['statistics', 'office_affairs'], water: ['agri_water', 'transport'], org: ['office_affairs'], prop: ['culture', 'livelihood'],
    polaff: ['justice', 'livelihood', 'urban'], united: ['livelihood', 'commerce_soe'],
    cyber: ['tech', 'office_affairs', 'statistics'], office: ['office_affairs', 'statistics'],
    policy: ['office_affairs', 'statistics'], justice: ['justice'], culture: ['culture'],
    audit: ['statistics', 'commerce_soe', 'office_affairs'], npc: ['office_affairs', 'justice'],
    court: ['justice'], proc: ['justice'], superv: ['office_affairs'],
    healthc: ['livelihood'], land: ['urban', 'statistics'], agri2: ['agri_water', 'supply']
  };

  /* 某条线的业务簇基（与 L5-content/lines/*.js 的 clusters 同源，共 12 个域） */
  PP.lineClusters = function (line) {
    return LINE_CLUSTERS[line] || null;
  };

  /* 该岗位的分管口子（候），候只用 stablePick，保证同种子可复现、且不写玩家状态 */
  PP.dutyOf = function (s, c) {
    var p = s.post || {};
    var line = (c && c.line) || p.line || (s.entry && s.entry.line) || 'gov';
    var clusters = c && c.clusters ? c.clusters.slice() : (LINE_CLUSTERS[line] || ['office_affairs']);
    var picks = [];
    for (var i = 0; i < clusters.length && picks.length < 2; i++) {
      var keys = DUTY_BY_CLUSTER[clusters[i]];
      if (!keys) continue;
      var j = Math.floor(stablePick(String(s.seed) + ':' + line + ':' +
        placeKeyOf(c || p) + ':' +
        ((c && (c.deptName || (c.org && c.org.top))) ||
          p.deptName || (p.org && p.org.top) || '') + ':' + i,
        keys.length) * keys.length);
      if (picks.indexOf(keys[j]) < 0) picks.push(keys[j]);
    }
    return picks.length ? picks : ['机关事务'];
  };

  PP.govAreas = function (s, p) {
    var I = ST.cfg.institutions, C = CFG();
    var title = p.title || '', band = p.band;
    var assignments = I.fields(band), names = Object.keys(assignments);
    if (!names.length) return [];
    if (C.postSys(p) === 'police') return ['政法公安'];
    if (!C.GOV_DEPUTY.test(title)) return [];
    if (/^常务/.test(title)) return assignments[names[0]].slice();
    var portfolio = names.slice(1).filter(function (n) { return !/公安/.test(n); });
    if (!portfolio.length) return [];
    var land = band === 'county' ? p.county : band === 'city' ? p.city : p.prov;
    var ix = Math.floor(stablePick([s.seed,band,land,p.seat || title].join('|'), portfolio.length) * portfolio.length);
    return assignments[portfolio[ix]].slice();
  };

  /* 国务院领导（副总理级）的分管表述（用户 m22031）：
   * 现实里副总理是「协助总理分管某方面」，不写「分管经济运行监测」这种司局
   * 粒度的小口径。取 2 个方面的组合，按种子确定性抽取。
   * 口径参考国务院领导分工惯例：发展改革与财政金融 / 工业交通与安全生产 /
   * 农业农村与水利 / 教育科技文化卫生 / 商贸与对外开放 / 政法与社会治理。 */
  var NATIONAL_ASSIST = [
    '发展改革', '财政金融', '工业交通', '安全生产', '农业农村', '水利建设',
    '教育科技', '文化卫生', '商贸流通', '对外开放', '政法维稳', '社会治理',
    '人力资源', '民政保障', '自然资源', '生态环境'
  ];
  PP.nationalAssist = function (s, c, n) {
    var band = (c && c.band) || (s.post && s.post.band) || 'central';
    var lvNow = (c && c.lv != null) ? c.lv : (s.lv || 0);
    var seed = String(s.seed) + ':' + band + ':' + lvNow + ':assist:' +
      ((c && c.title) || '') + ':' + ((c && c.deptName) || '');
    var pool = NATIONAL_ASSIST.slice(), picks = [];
    n = n || 2;
    for (var i = 0; i < n && pool.length; i++) {
      var j = Math.floor(stablePick(seed + ':' + i, pool.length) * pool.length);
      picks.push(pool.splice(j, 1)[0]);
    }
    return picks;
  };

  /* 【用户 m20205】只有「副职（非常务）」才挂分管领域：
   *   正职 = 主持全面工作 → 不写；常务副职 = 分管日常工作 → 不写；
   *   的领导科员/主任科员等非领导职务只执行事务 → 更不写。
   *   即只有 ordinary deputy（副局长/副局长等）带「（分管XX、YY）」。 */
  PP.dutyText = function (s, c) {
    var p = s.post || {};
    if ((c || p).areas && (c || p).areas.length) return (c || p).areas.join('、');
    var kind = (c && c.kind) != null ? c.kind : (p.kind || '');
    if (kind !== 'deputy') return '';            /* 仅副职（非常务） */
    /* 委员会系统副职（政议局委员等）：不写「协助总理分管」这种政府口分管
     * ——委员会系统的分工是按委员会职能，不是政府业务分工。
     * 党委机关副职也有分工（用户 2026-11-14：不能有的带分管有的不带），
     * 只是内容按党委机关职能，不按政府业务口。 */
    var cSys = (c && (c.sys || c.system)) || p.sys || 'gov';
    if (/^(committee|party)$/.test(cSys)) {
      if (CFG().isCommitteeOrgan(c || p) && String((c && c.title) || p.title) === '副书记')
        return '组织群团协调、组织建设';
      var dn = String(p.deptName || (p.org && p.org.top) || (c && c.deptName) || '');
      var PARTY_DUTY = [
        { re: /组织部/,           d: ['干部管理', '组织建设', '人才工作', '组织成员教育'] },
        { re: /宣传部/,           d: ['理论武装', '新闻宣传', '文化文艺', '精神文明'] },
        { re: /统战|统一战线/,     d: ['统战联络', '民族宗教', '非公经济', '青年联络'] },
        { re: /政法/,             d: ['政法协调', '社会治理', '执法监督', '平安建设'] },
        { re: /政策研究室|研究室/, d: ['政策调研', '文稿起草', '决策服务'] },
        { re: /网信|网络安全/,     d: ['网络管理', '舆情处置', '信息化推进'] },
        { re: /办公室|办公厅/,     d: ['文秘机要', '督查督办', '综合协调', '后勤保障'] },
        { re: /秘书长/,           d: ['机关运转', '综合协调', '督查督办'] }
      ];
      for (var pi = 0; pi < PARTY_DUTY.length; pi++) {
        if (PARTY_DUTY[pi].re.test(dn)) {
          var pdd = PARTY_DUTY[pi].d;
          var pr = ST.svc.rng.at(seedOf(s) ^ 0x6a21, 'party-duty|' + dn + '|' +
            placeKeyOf(c || p) + '|' + (s.lv || 0) + '|' + (p.title || ''));
          var k1 = pr.int(pdd.length), k2 = (k1 + 1 + pr.int(pdd.length - 1)) % pdd.length;
          return pdd[k1] + '、' + pdd[k2];
        }
      }
      return '综合协调、文秘机要';   /* 党委机关兜底分工 */
    }
    /* 公安系统有固定分工（治安/刑侦/交通/法制），不从通用业务簇抽——
     * 否则会出现「副局长（分管商务流通）」这种明显不对的分工 */
    if ((p.sys || 'gov') === 'police') {
      var pd = ['治安管理', '刑事侦查', '交通管理', '法制监督'];
      var rp = ST.svc.rng.at(seedOf(s) ^ 0x77e1, 'police-duty|' +
        placeKeyOf(c || p) + '|' + (s.lv || 0) + '|' + (p.title || ''));
      var i1 = rp.int(pd.length), i2 = (i1 + 1 + rp.int(pd.length - 1)) % pd.length;
      return pd[i1] + '、' + pd[i2];
    }
    /* 法检监也有固定分工（不是政府业务口）：法院副院长分管审判/执行/立案，
     * 检察院副检察长分管公诉/侦查监督，监察委员会副主任分管监督检查/审查调查。 */
    var sysD = ST.cfg.posts && ST.cfg.posts.postSys ? ST.cfg.posts.postSys({ title: p.title, deptName: p.deptName || (p.org && p.org.top) })
      : (p.sys || 'gov');
    var SYS_DUTY = {
      court: ['民事审判', '刑事审判', '执行工作', '立案信访'],
      procuratorate: ['公诉', '侦查监督', '民事行政检察', '案件管理'],
      supervisory: ['监督检查', '审查调查', '案件审理', '廉政教育'],
      disc: ['监督检查', '审查调查', '案件审理', '廉政教育'],
      peoplecongress: ['法制工作', '财政经济', '教科文卫', '选举任免']
    };
    if (SYS_DUTY[sysD]) {
      var sd = SYS_DUTY[sysD];
      var rd = ST.svc.rng.at(seedOf(s) ^ 0x5a11, 'sys-duty|' + sysD + '|' +
        placeKeyOf(c || p) + '|' + (s.lv || 0) + '|' + (p.title || ''));
      var j1 = rd.int(sd.length), j2 = (j1 + 1 + rd.int(sd.length - 1)) % sd.length;
      return sd[j1] + '、' + sd[j2];
    }
    var band = (c && c.band) || p.band || 'county';
    var lvNow = (c && c.lv != null) ? c.lv : (s.lv || 0);
    /* 国务院领导（副总理级）：写「协助总理分管××、××」（用户 m22031），
     * 不再空着，也不写司局粒度的小口径。副部长及以下照常写「分管」。 */
    if (band === 'central' && lvNow >= 10) {
      var a = PP.nationalAssist(s, { band: band, lv: lvNow,
        title: (c && c.title) || p.title || '',
        deptName: (c && c.deptName) || p.deptName || '' }, 2);
      return a.length ? ('协助总理分管' + a.join('、')) : '';
    }
    /* 政府领导班子副职（副县长/副市长/副省长/副镇长，2026-11-16 用户订正）：
     * 分管是「条线口」，一个口子覆盖若干部门——不能拿机关事务/统计核算这类
     * 科室粒度的口子应付（那是部门内设股室的活）。政法综治口默认不派给普通
     * 副职——分管政法的通常是兼任公安局长的那位（公安岗 sys=police 走上面的
     * 固定分工），与本口径一致。 */
    var Pc = ST.cfg.posts;
    if (band !== 'central' && Pc && Pc.GOV_DEPUTY &&
        Pc.GOV_DEPUTY.test(String((c && c.title) || p.title || ''))) {
      var LD = ['农业农村', '水利建设', '工业经济', '商务流通', '财政国资', '教育科技',
        '卫生健康', '城乡建设', '自然资源', '交通运输', '文化旅游', '生态环境',
        '应急管理', '民政人社', '统计发改', '市场监管'];
      var ls = String(s.seed) + ':lead:' + band + ':' + lvNow + ':' +
        placeKeyOf(c || p) + ':' + ((c && c.title) || p.title || '');
      var l1 = Math.floor(stablePick(ls + ':a', LD.length) * LD.length);
      var l2raw = Math.floor(stablePick(ls + ':b', LD.length - 1) * (LD.length - 1));
      var l2 = l2raw >= l1 ? l2raw + 1 : l2raw;   /* 与 l1 不同的第二个口子 */
      return '分管' + LD[l1] + '、' + LD[l2];
    }
    /* 政府工作部门副职（副局长/副厅长等）：先按部门给对口分管（民政局副局长
     * 不该冒出「卫生健康」这种隔壁部门的口子），未收录的部门回落到条线簇口子。 */
    var dnGov = String((c && c.deptName) || p.deptName || (p.org && p.org.top) || '');
    if (dnGov) {
      var DEPT_DUTY = [
        { re: /民政局/, d: ['社会救助', '养老服务', '社会组织', '殡葬管理'] },
        { re: /人社|人力资源/, d: ['就业创业', '社会保险', '劳动关系', '人才服务'] },
        { re: /卫生健康/, d: ['公共卫生', '医政药政', '老龄健康', '医保衔接'] },
        { re: /教育和体育|教体|教工委/, d: ['基础教育', '职业教育', '校园安全', '体育场馆开放'] },
        { re: /财政/, d: ['预算执行', '国库支付', '政府债务', '国资管理'] },
        { re: /发展改革|发改/, d: ['项目投资', '经济运行', '价格管理', '商务流通', '市场监管'] },
        { re: /自然资源/, d: ['国土空间规划', '耕地保护', '不动产登记', '地灾防治'] },
        { re: /住房和城乡建设|住建/, d: ['市政建设', '房地产市场监管', '保障性住房', '村镇建设'] },
        { re: /交通运输/, d: ['公路养护', '运输市场监管', '治超治限', '港航管理'] },
        { re: /农业农村/, d: ['乡村振兴', '粮食生产', '动物防疫', '农村改革'] },
        { re: /生态环境/, d: ['污染防治', '环境监测', '环评审批', '生态保护'] },
        { re: /应急管理/, d: ['安全生产', '防灾减灾', '消防协调', '森林防火'] },
        { re: /文化旅游/, d: ['公共文化', '旅游市场', '文物保护', '非遗传承'] },
        { re: /司法局/, d: ['人民调解', '普法宣传', '社区矫正', '法律援助'] },
        { re: /审计/, d: ['财政审计', '经济责任审计', '投资审计'] },
        { re: /数据统计|数统/, d: ['经济普查', '统计执法', '数据共享', '运行监测'] },
        { re: /水务|水利/, d: ['防汛抗旱', '河湖管理', '农村饮水', '水利工程'] },
        { re: /人民政府办公室|人民政府办公厅|政务院办公厅/, d: ['督查督办', '信访积案化解', '政务公开', '机关事务'] },
        { re: /技术发展/, d: ['产业技改', '科技项目', '知识产权', '中小企业服务'] },
        { re: /乡村振兴/, d: ['衔接资金', '防返贫监测', '驻村帮扶'] },
      ];
      for (var di = 0; di < DEPT_DUTY.length; di++) {
        if (DEPT_DUTY[di].re.test(dnGov)) {
          var dd = DEPT_DUTY[di].d;
          var rd = ST.svc.rng.at(seedOf(s) ^ 0x3d17, 'dept-duty|' + dnGov + '|' +
            placeKeyOf(c || p) + '|' + lvNow + '|' + ((c && c.title) || p.title || ''));
          var d1 = rd.int(dd.length), d2 = (d1 + 1 + rd.int(dd.length - 1)) % dd.length;
          return '分管' + dd[d1] + '、' + dd[d2];
        }
      }
    }
    var line = (c && c.line) || p.line;
    if (!line) {
      /* 旧存档兼容：岗位没记过条线时按现任机关现算，不再回落到入场时的旧条线
       * （否则换岗后分管领域一直停在旧职级的口子上——2026-11-16 用户实测）。 */
      var lnDept = String(p.deptName || (p.org && p.org.top) || '');
      line = (lnDept && ST.svc.entry && ST.svc.entry.lineOf) ? ST.svc.entry.lineOf(lnDept) : '';
      if (!line) line = (s.entry && s.entry.line) || 'gov';
    }
    var clusters = (c && c.clusters) || LINE_CLUSTERS[line] || ['office_affairs'];
    var d = PP.dutyOf(s, { line: line, clusters: clusters });
    return d.length ? '分管' + d.join('、') : '';
  };

  /* 政府口副职：副镇长/副县长/副市长/副厅长/副部长/副省长/副局长——
   * 3.3.2 只有这一支副职才可能进委员会常委会（3.3.7 P0136：公安正副职一律不进）。 */
  PP.govDeputy = /^(副镇长|副乡长|副县长|副市长|副省长|副厅长|副部长|副总理|副局长|副主任|副主席)$/;

  /* ①段委员会系统职务牌子（3.3.2/3.3.8）。
   * 地方（用户示例）：「南岭乡委员会常委会常委」——批次名沿用 nearName（南岭乡）。
   * 中央（用户 m23556）：委员会常委 → 政议局常委；其余进入者 → 政议局委员。
   *   一把手是主席、副主席（对应政治局常委），其余进入者称政议局委员。
   * 这样才不会拼出「全国委员会常委会常委」这种跨层级的怪头衔。 */
  PP.committeePost = function (s, kind, title) {
    var p = s.post || {}, band = p.band || 'county';
    var t = title || p.title || '';
    if (band === 'central') {
      if (/^(主席|副主席)$/.test(t)) return '政议局' + t;
      /* 用户 m22263：主席/副主席此前没有入口。席位由 P.politburoSeat 决定——
       * 总理（lv11）为政议局当然副主席，核心圈≥0.60 者任委员会中央主席。 */
      var P0 = CFG();
      var lvN = (s.lv != null) ? s.lv : (p.lv || 0);
      var seat = P0.politburoSeat
        ? P0.politburoSeat({ band: band, lv: lvN, circle: (typeof p.circle === 'number' ? p.circle : 0.5), title: t,
            dept: (p.deptName || (p.org && p.org.top) || '') })
        : null;
      if (seat === '常委') return '政议局常委';
      return '政议局委员';
    }
    /* 用户 m23556：委员会＝「××省委/市委/县委/镇委员会」，常委会身份＝副书记/常委。
     * 规格 3.3.2：政府主官由同级委员会**副书记**兼任；常务副职由**常委**兼任。 */
    var C0 = CFG();
    var cm = PP.cmtOrg(s);
    if (C0.GOV_CHIEF && C0.GOV_CHIEF.test(t)) return cm + '副书记';
    /* 党委本级副职的决策身份就是「副书记」，不是「常委」（2026-11-08） */
    if (/^副书记$/.test(t)) return cm + '副书记';
    return cm + '常委';
  };

  PP.roles = function (s) {
    var p = s.post || {};
    var kind = p.kind || PP.kindAt(p.band, s.lv);
    var band = p.band || 'county';
    var C = CFG();
    var out = { committee: null, board: null, admin: p.title };
    var centralSeat = C.centralPost && C.centralPost(p);
    if (centralSeat) {
      var hats = centralSeat.hats, specified = hats.find(function (h) { return /^政议局/.test(h); });
      var additional = hats.filter(function (h) { return h !== specified; });
      var duty0 = centralSeat.title === '副总理' ? PP.dutyText(s) : '';
      out.committee = specified || null;
      out.board = centralSeat.boards.join('，') || null;
      out.admin = [C.centralPostTitle(centralSeat) + (duty0 ? '（' + duty0 + '）' : '')].concat(additional).join('，');
      return out;
    }

    /* 系统归属（2026-11-08）：系统口岗位进候选池后，三段身份必须按系统分开算——
     *   · 民大常委会主任是同级正职，**不进**委员会常委会（没有「人大常委会主任兼县委常委」）；
     *   · 纪委书记由同级委员会常委兼任，①段记「××县委常委」；纪委副书记不是常委；
     *   · 党委工作部门正职由常委兼任，①段必为常委（不是掷骰子）。
     * p.sys 在存档里恒为 'gov'，故一律按名称推断（同 appoint 的 sysOf）。 */
    var Ps = ST.cfg.posts;
    var sysNow = (Ps && Ps.postSys) ? Ps.postSys({
      title: p.title, deptName: p.deptName || (p.org && p.org.top), sys: p.sys
    }) : (p.sys || 'gov');

    /* 纪委岗位的行政职务名要写全（用户 2026-11-14：候选行「××委员会常委，书记」
     * 会被读成党委书记）。纪委系统的书记/副书记在 ③段一律写「纪委书记／纪委副书记」，
     * 与党委本级书记区分开；①段常委身份照旧（纪委书记由同级委员会常委兼任）。
     * 只改显示名，不动 p.title（任命文书、存档、职级判定仍用原职务名）。 */
    var dispTitle = String(p.title || '');
    if (sysNow === 'disc' && /^副?书记$/.test(dispTitle)) dispTitle = '纪委' + dispTitle;
    /* 政府序列委员会部门（发改委/卫健委等）显示名兜底：存档若落了「局长」，
     * 这里也按真源改「主任」——根治「发改委组委会书记、局长」错显。
     * 注意组委会书记（党组）保留，只改行政职务名。 */
    if (C.isGovCommitteeOrg && C.isGovCommitteeOrg(p.deptName || (p.org && p.org.top) || '')) {
      dispTitle = C.govCommitteeTitle(dispTitle);
    }
    out.admin = dispTitle;

    /* ①段常委：正职、常务副职与副职中的一席进决策班子
     * （3.3.2「副省(市/县/镇)长，其中一人担任同级委员会常委会常委」；
     * 公安正副职一律不进委员会常委会，3.3.7 P0136）。
     * 中央层面门槛更高（用户 m20331「有级别差呢」）：政议局＝政治局，
     * 进入者是副国级以上，正部级（lv9）以下不进。 */
    var lvNow = (s.lv != null) ? s.lv : (p.lv || 0);
    var nationalOk = band !== 'central' || lvNow >= 10;
    /* 民代会：地方人大常委会主任是同级正职，不进委员会常委会；中央层（全国民大
     * 常委会主任）是政议局常委，故国家层不排除。纪委只有正职（书记）以常委身份进班子。 */
    var committeeOk = !(sysNow === 'peoplecongress' && band !== 'central') &&
      !(sysNow === 'disc' && kind !== 'chief');
    if (nationalOk && committeeOk && (kind === 'chief' || kind === 'exec' ||
        (kind === 'deputy' && PP.govDeputy.test(p.title)))) {
      /* 3.3.7：公安、法院、检察院正副职一律不进委员会常委会（只进组委会）；
       * 监察委员会因与纪律委员会合署，其正职按常委担任，故不在此列。 */
      if (!/^(police|court|procuratorate)$/.test(sysNow)) {
        var isGovChief = C.CHIEF.test(p.title);
        /* 任期锚 lastMoveMonth 入键：旧键只有种子+层级+职级，
         * 同层级每一任副职入常骰恒同（要么每任都入常要么永不）。
         * 锚在任期内恒定，显示不漂；换岗新任期重掷。 */
        var depTap = stablePick(s.seed + ':' + band + ':' + s.lv +
          ':' + placeKeyOf(p) + ':' +
          (p.deptName || (p.org && p.org.top) || '') +
          ':term' + (s.lastMoveMonth || 0) +
          (kind === 'deputy' ? ':dep' : ':chi'), 100);
        var want;
        /* 纪委书记由同级委员会常委兼任——不掷骰子；
         * 党委工作部门正职：只有「常委兼任」的部门（组织/宣传/统战/政法委员会）才是常委，
         * 非常委部门（办公室/政策研究室/网信办）正职只是部门正职，不进常委会
         * （2026-11-11：避免「市委政策研究室主任」被误标为市委常委）。 */
        /* 政府秘书长/办公室主任（2026-11-14）：只进本级政府组委会（②段），
         * 不进党委常委会（①段）——现实里政府秘书长是政府党组成员，
         * 不是同级党委常委。 */
        if (ST.cfg.posts.isGovSecretary && ST.cfg.posts.isGovSecretary({ title: p.title, band: band })) want = false;
        /* 省政府副秘书长兼办公厅主任（2026-11-14）：政府中层复合岗，不进党委常委会
         * （办公厅主任进的是办公厅组委会并任书记，不是同级党委常委）。 */
        else if (ST.cfg.posts.isGovDeputySec && ST.cfg.posts.isGovDeputySec({ title: p.title, band: band })) want = false;
        else if (sysNow === 'disc' && kind === 'chief' && band !== 'central') want = dispTitle !== '纪工委书记';
        /* 院长＝纪委书记（合署同一人），同为常委会成员 → ①段常委 */
        else if (sysNow === 'supervisory' && kind === 'chief' && band !== 'central') want = true;
        else if (sysNow === 'party' && kind === 'chief' && band !== 'central') {
          want = Ps.isStandingPartyDept(p.deptName || (p.org && p.org.top) || '', band);
        }
        else if (band === 'central') {
          /* 副国级以上（副总理/总理）是政议局当然成员，不掷骰子；
           * 正部级（lv9 部长）already 被 nationalOk 挡住。
           * 但政务委员／国务委员不是政治局委员（政议局委员）——2026-11-24 用户：
           * 现实国务委员不一定是政治局委员，副总理才是。故政务委员/国务委员不进
           * ①段政议局（副总理仍进）。 */
          want = lvNow >= 10 && !/政务委员|国务委员/.test(String(p.title || ''));
        } else if (kind === 'exec') want = (sysNow === 'gov');
        /* 副职只有少数进常委会（用户 m19446，现实：政府副职一般只有常务副 + 个别进入）；
         * 党委部门常务副职（常务副部长/常务副主任）由高配部长兼任、本身不进常委会。
         * 常委副县长（2026-11-17）：候选/岗位带 standing 标记的政府副职必进；
         * 旧存档无标记时回落到原确定性掷骰（20%），保持既有显示不跳变。 */
        else if (kind === 'deputy' && PP.govDeputy.test(p.title)) {
          want = (p.standing != null) ? !!p.standing : (depTap < 0.20);
        }
        /* 兜底（走到这里的只剩 chief 正职）：
         *   · 政府本级正职（县长/市长/省长/镇长）→ 入常（3.3.2）；
         *   · 政府组成部门正职（发改/卫健主任、教体局长、委员会主任）→ **不入常**。
         * 旧的 `|| depTap < 40` 让部门正职有 40% 概率随机戴上「县委常委」帽子——
         * 既越级（县委常委是副处 lv4，部门正职才正科 lv3）也不合现实（常委不兼
         * 政府部门正职）。党委工作部门正职由常委兼任已在上面 sysNow==='party'
         * 分支处理，与此互斥（用户 2026-11-18：晋升正科池出一堆县委常委）。 */
        else want = isGovChief;
        if (want) out.committee = PP.committeePost(s, kind, p.title);
      }
    }
    /* 用户 m23556：地方民大常委会主任由**本级委员会书记兼任**（镇到省）。
     * 书记本人 ①段 记「××省委书记」，主任作为平级另一顶职务另起一段并到 ③段前面；
     * 因两者平级，串接时不写「兼任」字样（用户 2026-11-19 口径）。
     * 2026-11-08：只对委员会本级书记成立——纪委书记的头衔也是「书记」，
     * 但他是常委、不兼人大主任，此前会被误写成「××县委书记」。 */
    /* 用户 2026-11-19 口径：地方党委书记与同级民大常委会主任是**平级**两顶
     * 职务，现实表述「省委书记、省人大常委会主任」并列即可，不写「兼任」——
     * 「兼任」留给上兼下（市委常委兼组织部长、副县长兼公安局长）。
     * 中央层不在此列（全国民大主任由政议局常委兼）。 */
    if (band !== 'central' && sysNow === 'party' && kind === 'chief' && /^书记$/.test(String(p.title || ''))) {
      /* 只有**本级委员会**书记（县委/市委/省委书记）才兼民大主任、①段记本级书记。
       * 党委工作部门书记（政法委书记，dept 含部门名如「政法委员会」）是常委兼部门正职，
       * ①段应是常委（committeePost 的 cm+'常委'）、不兼民大主任——不能被这里覆盖成本级
       * 书记（2026-11-24 用户：地方政法委书记①段被误判成县委书记、还多了民大主任）。 */
      var deptL = String(p.deptName || (p.org && p.org.top) || '');
      var isWorkDeptSec = (Ps.PARTY_DEPTS || []).some(function (pd) { return deptL.indexOf(pd.name) >= 0; });
      if (!isWorkDeptSec) {
        var cmc = PP.cmtOrg(s);
        var hc = PP.highConfigSecretary(s);
        out.committee = hc ? (hc.label + '、' + cmc + '书记') : (cmc + '书记');
        out.congress = PP.nearName(s) + '民大常委会主任';
      }
    }
    /* ②段组委会（＝现实组委会，席位规则见 L0-config/posts.js 的 P.boardSeat，
     * 依据《组委会工作条例》第十四条 + 用户 m20849）：
     *   正职＝主任（书记）；常务副职＝副主任（副书记）；其余副职＝委员（成员）；
     *   秘书长/办公厅（室）主任/政治部主任/纪检组长/总师＝委员（例外进班子）；
     *   内设机构（司/处/科/股）正副职一律无席位——内设机构不设组委会，
     *   民政部婚姻登记司司长不是民政部组委会成员，本作一致。 */
    var bo = PP.boardOrg(s);
    var P0 = ST.cfg.posts;
    var seat = P0.boardSeat
      ? P0.boardSeat({
        kind: kind, title: p.title, band: band, sys: p.sys || 'gov',
        /* deptName 必须一起传：纪委的识别靠机关名（纪律检查委员会），
         * 只给 title（书记）判不出来，会误发「纪委组委会」文书。 */
        deptName: p.deptName || (p.org && p.org.top) || ''
      })
      : (P0.boardOf ? P0.boardOf(kind) : null);
    if (seat) out.board = bo + '组委会' + seat;

    /* ③段行政：副职带「分管领域」标注（用户 m20205：只有副职才分管；正职主持全面、常务管日常都不签）。*/
    var duty = PP.dutyText(s);
    if (/政议局常委/.test(p.title) || /中央委员会主席|委员会中央主席/.test(String(p.title || ''))) {
      /* 用户 m23556：政议局设四名常委，分别兼任国家元首 / 政务院总理 /
       * 民大常委会主任 / 纪律委员会书记；其余进入者为委员。 */
      /* 四名常委分别担纲：委员会中央主席（国家元首）/ 政务院总理 /
       * 民大常委会主任 / 纪律委员会书记。
       * 用户 2026-11-19 口径：平级的两顶职务并列表述即可，不写「兼」——
       * 正如现实中总书记、国家主席并列，不加「兼任」字样。
       * 任命文书仍按 doc.js 规则「职务分记、绝不合为一句」，那是文书层，
       * 与此处主页职务串互不影响。 */
      out.admin = /中央委员会主席|委员会中央主席|国家元首/.test(String(p.title || ''))
        ? '中央委员会主席，国家元首'
        : p.title;
    } else if (kind === 'deputy') {
      out.admin = dispTitle + (duty ? ('（' + duty + '）') : '');
    } else if (/^副(局长|厅长|部长|司长|镇长|处长|科长|股长)$/.test(p.title)) {
      var rk = ST.cfg.ranks.byLv(s.lv);
      out.admin = dispTitle + '（' + ((rk && rk.name) || '') + '）';
    }
    /* ③段是「行政职务」：若与 ①段决策身份完全相同（政议局常委既是 ①段又是职务），
     * 不再重复一遍——委员会机构不设组委会，也没有第二顶帽子（用户 m22897）。 */
    if (out.admin && out.committee && out.admin === out.committee) out.admin = null;
    /* 地方委员会书记：①段已是「××委员会书记」，③段不再重复同一顶帽子 */
    if (out.committee && /书记$/.test(out.committee) && out.admin && /书记$/.test(out.admin)) out.admin = null;

    /* 纪委监委合署显示（2026-11-22 按现实 + 用户裁定重构）：
     * 现实（中央纪委国家监委网站）监委主任由纪委书记兼、**副主任一律由纪委副书记兼**，
     * 无「常务副主任」，也没有「不兼监委副主任的副书记」或「不是副书记的监委副主任」。
     * 故只有两种形态，全部双帽：
     * ①「县委常委，县纪委书记，监察委员会主任」——正职（同一人两块牌子）；
     * ②「县纪委第一副书记，监察委员会第一副主任」——资深副职（exec 档，分管日常工作）；
     * ③「县纪委副书记，监察委员会副主任」——普通副书记/副主任（deputy 档，一律双帽）。
     * 取消旧「20% 光杆副书记」「独立副主任（不是副书记）」两种反现实形态。
     * 纪委监委是委员会机构，不设组委会（②段恒空，boardSeat 已裁定）。 */
    var jwSys = (sysNow === 'disc' || sysNow === 'supervisory');
    if (jwSys && band !== 'central' && band !== 'town' && out.admin) {
      var jwName = PP.nearName(s);
      if (kind === 'chief' && dispTitle !== '纪工委书记') {
        out.admin = jwName + '纪委书记，' + jwName + '监察委员会主任';
      } else if (kind === 'exec' && sysNow === 'supervisory') {
        out.admin = jwName + '纪委第一副书记，' + jwName + '监察委员会第一副主任';
      } else if (kind === 'deputy') {
        /* 普通副书记＝监委副主任，disc/supervisory 两侧同一人，一律双帽 */
        out.admin = jwName + '纪委副书记，' + jwName + '监察委员会副主任';
      }
    }
    if (band === 'town' && sysNow === 'party' && kind === 'chief') out.congress = PP.nearName(s) + '民代会主席';
    if (p.hats && p.hats.length) {
      p.hats.forEach(function (hat) {
        var rendered = [out.committee, out.congress, out.board, out.admin].join('，');
        if (rendered.indexOf(hat) >= 0) return;
        if (/^政议局/.test(hat)) {
          /* 政议局帽与①段既有常委身份并存（2026-12-15 政议局扩编：临江省书记
           * 高配入局——「政议局委员」与「省委书记」两段都要在）：帽子占①段，
           * 原①段身份移到③段职务前，不丢头衔。 */
          if (out.committee && out.committee !== hat)
            out.admin = (!out.admin || out.committee.slice(-out.admin.length) === out.admin)
              ? out.committee
              : [out.admin, out.committee].filter(Boolean).join('，');
          out.committee = hat;
        }
        else out.admin = [out.admin, hat].filter(Boolean).join('，');
      });
    }
    if (p.highConfig) {
      out.committee = PP.highConfigSecretary(s).label + '，' + p.deptName + '书记';
      out.congress = null; out.admin = null;
    }
    return out;
  };

  /* ---------------- 四、职务身份与地区禀赋说明（m18906①） ----------------
   * 「只说了副镇长，就职时才知道还有常委、组委会两个身份」——三段身份必须
   * 在选职位/看岗位时一次性讲全；且常委副与普通副的含金量差异不得糊掉。 */
  PP.qualifier = function (s) {
    var p = s.post || {}, kind = p.kind || 'inner', t = p.title || '';
    if (CFG().isCommitteeOrgan(p) && t === '副书记')
      return '专职副书记（协助书记、协调组织与群团工作）';
    if (kind === 'chief') {
      /* 政府秘书长/办公室主任：政府组成人员、进本级组委会，但级别不变（2026-11-14） */
      var Cq = ST.cfg.posts;
      if (Cq.isGovSecretary && Cq.isGovSecretary({ title: t, band: p.band }))
        return '本级政府秘书长兼办公室主任（进组委会，级别不变）';
      if (Cq.isGovDeputySec && Cq.isGovDeputySec({ title: t, band: p.band }))
        return '省政府副秘书长兼办公厅主任（办公厅正职、政府中层，兼办公厅组委会书记）';
      return '本机关正职（一班人马之首）';
    }
    if (kind === 'exec') return '常务副职（主持日常工作，副职中排名在前）';
    if (kind === 'deputy') return /副/.test(t) ? '副职（非常务）' : '副职';
    if (kind === 'clerk' || kind === 'staff') return '非领导职务（仅职级，不含领导岗位）';
    if (kind === 'inner') {
      /* 内设机构正职要能一眼看出实权在哪个口子（3.3 阶梯：司/处/科/股） */
      var tt = t || PP.titleAt(p.band || 'county', (s.lv || 0));
      if (/^(司长|处长|科长|股长)$/.test(tt)) return '内设机构正职（局内业务口实权岗位）';
      return '内设机构负责人';
    }
    return '';
  };

  /* 3.3.8 三段身份拆成 UI 可逐行渲染的结构 */
  PP.identities = function (s) {
    var r = PP.roles(s);
    return {
      committee: r.committee || '',
      board: r.board || '',
      admin: r.admin || '',
      congress: r.congress || '',
      qualifier: PP.qualifier(s),
      full: PP.fullTitle(s)
    };
  };

  /* 平台层级名（2.2 五档起点） */
  PP.bandLabel = function (band) {
    return { town: '乡镇', county: '县直（含街道）', city: '市直', province: '省直', central: '中央部委' }[band] || '';
  };

  /* 经济档中文（3.1.2） */
  PP.tierLabel = function (tier) {
    return { T1: '发达', T2: '平稳', T3: '欠发达' }[tier] || '';
  };

  /* 地域风味中文（P0178 六风味，与地名语素同源） */
  PP.flavorLabel = function (key) {
    var M = { coastal: '滨海港埠', plains: '平原粮区', hills: '山地丘陵',
      river: '江河水乡', grassland: '草原牧区', oldind: '工矿老城' };
    return M[key] || '';
  };

  PP.flavorOf = function (seed, band) {
    if (ST.svc.worldaxis && ST.svc.worldaxis.derive) {
      try { return ST.svc.worldaxis.derive(seed, band || 'county', 'T2').flavor; } catch (e) { }
    }
    return null;
  };

  /* 地区名串 → 经济档：不消耗随机流，同名字同档（保"同种子可复现"） */
  PP.tierOfPlace = function (place) {
    var h = 2166136261, str = String(place || '');
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    var r = (h >>> 8) % 100;
    return r < 20 ? 'T1' : (r < 80 ? 'T2' : 'T3');
  };

  /* 辖区短报：辖区 + 平台 + 经济档 + 地域风味（3.1.2 / P0178） */
  PP.placeBrief = function (s) {
    var p = s.post || {}, place = PP.placePath(s), bits = [];
    var bl = PP.bandLabel(p.band);
    if (place) bits.push(place);
    if (bl) bits.push(bl);
    var tier = (s.pay && s.pay.region) || '';
    var fav = (s.worldAxis && s.worldAxis.flavor) || PP.flavorOf(s.seed, p.band);
    var ft = PP.flavorLabel(fav);
    var parts = [];
    if (tier) parts.push('经济' + PP.tierLabel(tier));
    if (ft) parts.push(ft);
    if (!parts.length) return bits.join(' · ');
    return bits.join(' · ') + '（' + parts.join('，') + '）';
  };

  /* 候选辖区短报：不消耗随机流，同（种子，平台，地名）同结果 */
  PP.candPlaceBrief = function (s, c) {
    var probe = { post: c, lv: c.lv, seed: s.seed };
    var place = PP.placePath(probe);
    var p = c.band || 'county';
    var tier = PP.tierOfPlace(place || c.deptName || p);
    var ft = PP.flavorLabel(PP.flavorOf(s.seed, p));
    var bits = [];
    if (place) bits.push(place);
    var bl = PP.bandLabel(p);
    if (bl) bits.push(bl);
    return bits.join(' · ') + '（经济' + PP.tierLabel(tier) + (ft ? ' · ' + ft : '') + '）';
  };

  /* 地方风土描述（开局选职位用，用户 m18907）：
   * 「地区」里一句话把该地的经济状况与地域特色讲清楚——沿海经济发达、
   * 西部重工业强市之类，不能只给个「T2·平原粮区」。 */
  PP.placeFlavor = function (s, c) {
    var p = (c && c.band) ? c : (s.post || {});
    var band = p.band || 'county';
    /* 中央不写风土（用户 m20315）：在部委上班说「沿海/山区」没有意义 */
    if (band === 'central') return '';
    var fav = (s.worldAxis && s.worldAxis.flavor) || PP.flavorOf(s.seed, band);
    var ft = PP.flavorLabel(fav);
    /* 用词要和岗位所在层级一致（用户 m20315）：在随云县民政局就是「随云县…」，
     * 在岳湾省发展改革委员会就是「岳湾省…」，不能拿省的风土去说一个县。 */
    var subj = band === 'province' ? (p.prov || '')
      : band === 'city' ? (p.city || '')
        : band === 'county' ? (p.county || '')
          : (p.town || '');
    if (!subj) subj = PP.placePath({ post: p, seed: s.seed }) || '';
    /* 经济档以「工资地区档」为单一真源（用户 2026-11-18：工资按 1.3 发达算、
     * 风味却写欠发达的矛盾）。s.pay.region 同时驱动工资系数与 worldAxis 成因轴，
     * 风味描述必须跟它走；候选岗尚未定薪（无 s.pay.region 可用）时才回落到地名哈希。 */
    var tier = (s.pay && s.pay.region) ? s.pay.region
      : PP.tierOfPlace(subj || p.deptName || band);
    var tierLine = tier === 'T1' ? '经济发达' : (tier === 'T3' ? '经济欠发达' : '经济平稳');
    var M = {
      coastal: '沿海开放早，商贸与港口物流活跃，外资外贸日盛',
      plains: '一马平川，粮棉油与种粮大县密集，人口稠密',
      hills: '山多地少，靠林果、茶桑和劳务输出撑起家计',
      river: '水网密布、码头林立，船运、水产与商贸市镇连成片',
      grassland: '地广人稀，畜牧与边贸是这里的支柱',
      oldind: '早年工业基地，厂矿曾包办社会，正逢转型阵痛'
    };
    return subj + '地处' + (ft || '普通地带') + '，' + tierLine + '：' + (M[fav] || '区位一般，以传统产业为主') + '。';
  };

  PP.fullTitle = function (s) {
    var r = PP.roles(s);
    var segs = [];
    if (r.committee) segs.push([r.committee]);
    /* 地方党委主官兼任本级民大常委会主任（用户 2026-11-19：参考现实省委书记
     * 兼省人大常委会主任）。roles() 早已算出 congress，但旧版 fullTitle 漏拼，
     * 导致玩家在职务行/文书里都看不到这顶帽子——在此接入真实头衔串。 */
    if (r.congress) segs.push([r.congress]);
    var gov = [];
    if (r.board) gov.push(r.board);
    if (r.admin) gov.push(r.admin);
    if (gov.length) segs.push(gov);
    return segs.map(function (g) { return g.join('、'); }).join('，');
  };

  /* 主页职务行显示用（用户 2026-11-18 截图：长头衔被省略号截断）。
   * 与 fullTitle 同三段口径，但去掉每段里的地名专名（青坪镇→镇、河县→县、安平市→市…），
   * 因为紧邻的「岗位」行已给出辖区全称，职务行里重复一遍纯属占位。
   * 只动显示层：任命文书 / 候选行 / 存档仍用带地名的 fullTitle，本函数不落盘。
   * 层级词（省/市/县/区/镇/乡/街道）保留——它是职务实体的一部分（镇长/县长之别）。 */
  PP.heroTitle = function (s) {
    var p = (s && s.post) || {};
    var kind = p.kind || 'inner';
    var base = (kind === 'exec' || kind === 'chief')
      ? PP.fullTitle(s)
      : (PP.shortTitle ? PP.shortTitle(s) : (p.title || ''));
    if (!base) return '';
    var out = String(base);
    [p.prov, p.city, p.county, p.town].forEach(function (place) {
      if (!place) return;
      var m = String(place).match(/^(.*?)(省|市|县|区|镇|乡|街道)$/);
      if (m && m[1]) out = out.split(String(place)).join(m[2]);
    });
    return out;
  };

  PP.shortTitle = function (s) {
    var t = (s.post && s.post.title) || PP.titleOf(s);
    /* 政府委员会部门显示兜底（同 fullTitle，根治存档旧「局长」错显） */
    var p = s.post || {};
    var C = CFG();
    if (C.isGovCommitteeOrg && C.isGovCommitteeOrg(p.deptName || (p.org && p.org.top) || '')) {
      t = C.govCommitteeTitle(t);
    }
    /* 股长（m15059）：主任科员兼任本部门内设股长，职级显示不变、头衔带出 */
    if (s.post && s.post.guizhang) return s.post.guizhang + '股长（' + t + '）';
    /* 副职带分管领域（用户 m19446：副职头衔后括号写「分管XX」） */
    var duty = PP.dutyText(s);
    return duty ? (t + '（' + duty + '）') : t;
  };

  /* 部门核心度（pv 第二因子 core）确定值（2026-11-25 #304 用户裁定）：
   * 取代旧的随机 pickCore——政法委书记/组织部长这些常委级岗曾被掷成 0.45/0.2、
   * 普通局长被掷成 1.0，含金量算错。现按「机关本身分量」确定性取档：
   *   ① 党委会本级（县委/市委/省委/镇委员会/委员会中央本身）：1.00——党委会是
   *      核心中的核心（deptprofiles 无此条线，按机关名特判，dept===cmtLabel）。
   *   ② 其余机关按 deptprofiles 四档查表（coreWeightOf，绕开事件路由重映射）：
   *      组织/宣传/统战/政法/办公厅/纪委/发改/财政/公安/法院/检察/监察=1.00；
   *      民政/卫健/市监/审计等=0.70；税务/金融监管=0.45；政策研究室=0.25。
   * isTopChief（政府正职主官 + 委员会本级书记/主席）由 candidate/sysCandidate
   * 在调用本函数前先行强制 1.00。dept 用机关名（org.top 或 sysPosts 的 e.dept）。 */
  PP.deptCore = function (dept, band) {
    var C = ST.cfg.posts, DP = ST.cfg.deptprofiles;
    var d = String(dept || '');
    if (!d) return 0.45;
    /* 党委会本级机关本身：核心中的核心。dept 可能是短名（县委）或带辖区全称
     * （随云县委）——用 cmtLabel 判定「机关名以本级委员会名结尾且不含工作部门
     * 后缀（组织部/政法委等）」。coreWeightOf 对纯委员会名会回落 minor，这里先行拦下。 */
    if (C.cmtLabel && band && C.postSys && C.postSys({ deptName: d }) === 'party') {
      var cl = C.cmtLabel(band);
      if (cl && d.indexOf(cl) >= 0) {
        /* 排除党委工作部门：随云县委政法委员会/县委组织部都含「县委」，但它们是
         * 工作部门，core 由 deptprofiles 条线（polaff/org）定，不走本特判。 */
        var workDept = (C.PARTY_DEPTS || []).some(function (pd) { return d.indexOf(pd.name) >= 0; });
        if (!workDept) return 1.00;
      }
    }
    return (DP && DP.coreWeightOf) ? DP.coreWeightOf(d) : 0.70;
  };

  /* 核心圈 circle 确定值（2026-11-25 #304 用户完整拍板）：按岗位决策层级确定性
   * 赋值，取代旧随机/默认 0.50。**兼任多职按最高值计算**（用户口径）。
   * 档位梯度（用户 2026-11-25 最终口径）：
   *   书记/市长（政府正职主官）        → 1.00
   *   常委会专职副书记（委员会副职）    → 0.90
   *   普通常委（其余入常者）            → 0.80
   *   政府副职(不入常)/民大常委会副职/法院/监察委员会/检察院正职 → 0.70
   *   秘书长/办公厅（室）主任           → 0.65
   *   政府部门正职/民大工委正职/法院常务副/检察院常务副/监察委员会副职/委员会部门常务副 → 0.60
   *   政府部门副职/民大工委副职/法院普通副职/检察院普通副职/监察委员会下设室/委员会普通副职 → 0.50
   *   无席位（内设/非领导）            → 0.00
   * 入常判定走 gradeOf 权威派生（committee 类 → true、绑定常委 → true），不直接
   * 读 o.standing——sysPosts 对委员会书记/副书记的 standing 字段不完整（会错算
   * 成不入常），必须用 gradeOf 单一真源。o.standing 仅补充政府副职入常（govCmt
   * 掷骰）等 gradeOf 覆盖不到的显式标记。
   * o: { band, kind, title, sys, dept/deptName, org?, standing? } */
  PP.circleOf = function (o) {
    o = o || {};
    var C = ST.cfg.posts;
    var kind = o.kind || '';
    var title = String(o.title || '');
    var sys = o.sys || '';
    var dept = String(o.deptName || o.dept || (o.org && o.org.top) || '');
    var band = o.band;

    /* 权威入常判定：gradeOf 派生（committee 类、绑定常委 → true） */
    var standing = false;
    if (C.gradeOf) {
      var g = C.gradeOf({
        band: band, kind: kind, sys: sys, title: title,
        deptName: dept, org: o.org
      });
      if (g && g.standing) standing = true;
    }
    if (o.standing) standing = true;   /* 政府副职入常 govCmt 等显式标记 */
    /* 政府常务副职入常（用户口径）：常务副市长/副县长等是常委，走常委档 0.8 */
    if (sys === 'gov' && kind === 'exec' &&
        C.GOV_DEPUTY && C.GOV_DEPUTY.test(title)) standing = true;

    /* 用 Math.max 收集所有身份取最高（兼任多职按最高值，用户口径） */
    var v = 0;

    /* ① 书记/主席 + 政府正职主官 → 1.00 */
    if (C.isTopChief && C.isTopChief({
      band: band, kind: kind, title: title, sys: sys, dept: dept
    })) v = Math.max(v, 1.00);

    /* ② 入常：专职副书记 0.9，普通常委 0.8 */
    if (standing) {
      /* 专职副书记：委员会本级副职（书记的副手），sys=party 且 dept 是委员会本级 */
      if (sys === 'party' && kind === 'deputy' &&
          C.isCommitteeOrgan({ dept: dept, band: band })) v = Math.max(v, 0.90);
      else v = Math.max(v, 0.80);
    }

    /* ③ 不入常身份（用户 2026-11-25 完整拍板档位） */
    /* 法检正职（法院/检察院/监察委员会正职）→ 0.70 */
    if ((sys === 'court' || sys === 'procuratorate' || sys === 'supervisory') &&
        kind === 'chief') v = Math.max(v, 0.70);
    /* 政府副职（不入常）→ 0.70
     * org 须是本级人民政府/政务院（非业务局），title 须匹配 GOV_DEPUTY */
    if (sys === 'gov' && (kind === 'deputy' || kind === 'exec') &&
        C.GOV_DEPUTY && C.GOV_DEPUTY.test(title) &&
        /政务院|人民政府$/.test(dept)) v = Math.max(v, 0.70);
    /* 民大常委会副职 → 0.70（区别于民大工委副职 0.50：dept 是常务委员会/主席团） */
    if (sys === 'peoplecongress' && kind === 'deputy' &&
        /常务委员会|主席团/.test(dept)) v = Math.max(v, 0.70);

    /* 秘书长/办公厅（室）主任 → 0.65 */
    if (/秘书长|办公厅主任|办公室主任/.test(title)) v = Math.max(v, 0.65);

    /* 监察委员会副职 → 0.60（用户口径：区别于法院/检察院普通副职 0.50） */
    if (sys === 'supervisory' && kind === 'deputy') v = Math.max(v, 0.60);
    /* 常务副职（不入常）：公法检常务副、委员会部门常务副、政府条线部门
     * 常务副 → 0.60（政府本级常务副职已在上面判为入常走 0.8，不会落此处） */
    if (kind === 'exec') v = Math.max(v, 0.60);
    /* 正职（政府部门/委员会部门/民大工委正职）→ 0.60 */
    if (kind === 'chief') v = Math.max(v, 0.60);

    /* 副职（政府部门/委员会部门/民大工委副职/法院/检察院普通副职/
     * 监察委员会下设室/委员会普通副职）→ 0.50 */
    if (kind === 'deputy') v = Math.max(v, 0.50);

    /* 兼任取最高（用户口径）：title 含政府副职名但 sys 非 gov，
     * 如公安局局长兼副县长——公安正职本身 0.6，兼任政府副职 0.7，取 0.7。
     * 不要求 dept 是人民政府：兼任的政府副职是名义身份，机关挂业务局。 */
    if (C.GOV_DEPUTY && C.GOV_DEPUTY.test(title) && sys !== 'gov') {
      v = Math.max(v, 0.70);
    }

    /* 无席位（内设机构/非领导/委员会系统不设组委会）→ 0.00（默认） */
    return v;
  };

  /* 生成一个「候选岗位」但不改动玩家状态 —— 6.5 推 6 岗、6.6 推 4 岗要用 */
  PP.candidate = function (s, rng, o) {
    var N = ST.content.names, O = ST.content.orgs;
    var C = CFG();
    var band = o.band, lv = o.lv;
    var kind = o.kind || PP.kindAt(band, lv);
    /* o.title：调用方显式指定职务名（公安系统内下放的「派出所所长」这类
     * 政府阶梯里没有的岗位名）。仍走下方系统称谓/常务/绑定等派生逻辑。 */
    var title = o.title || PP.titleAt(band, lv);
    /* 常务副职：只有副职名号才谈得上常务；层级、系统不支持的门槛（市局、县局、
     * 乡镇、县区级委员会部门）直接退回普通副职，不会出现「常务副局长（市局）」。
     * o.execSys：exec 预检用的系统语境（公安/法检监设常务、政府条线部门不设），
     * 与候选最终 sys 标签解耦——标签在下方按目标机关真实归属（sysI）落定。 */
    if (kind === 'exec' || o.exec) {
      if (C.execGate(band, o.execSys || o.sys || 'gov', title, o.deptName || o.dept || '')) { kind = 'exec'; }
      /* 门槛不过就退回该职务名本来的身份（不能保留 exec——否则「常务镇长」） */
      else kind = /^副/.test(title) ? 'deputy' : PP.kindAt(band, lv, title);
    }
    /* v0.41：政议局常委本身就是副主席，「常务」前缀只用于政府/部门常务副职 */
    if (kind === 'exec' && !/^政议局/.test(title)) title = C.execName(title);
    /* 3.3.1（用户 m22775）：中央顶层是**职务分记**而不是新开职级——
     *   委员会系统正职（全国委员会中央主席）＝政议局常委，兼国家元首；
     *   政务院正职＝总理，由政议局常委兼任。
     * 所以同一个 lv11，走委员会口给「国家元首」（政议局常委兼），走政府口仍是「总理」。 */
    if (band === 'central' && lv === 13 && /^(committee|party)$/.test(o.sys || 'gov')) {
      title = '中央委员会主席';
      kind = 'chief';
    }
    /* national 副国级格位（lv10）：由 GRADE_SPEC.REQUIRES 单一真源派生，不硬编码职务名。
     *   · 副总理：职位本身副国级，无绑定（保持默认 title/kind）
     *   · 政务委员：绑定关系里的「前置职务」本身（＝国务委员）
     *   · 由政务委员兼任的本职岗位（公安部部长／政务院秘书长）：职位本身正部级 lv9，
     *     因「必须同时是政务委员」这一任职资格前置，晋升格位为 lv10（用户 2026-11-13）。
     *     本职带机关名 → deptName/lineOf 仍按实质任职机关，事务不随兼任头衔切换
     *     （panel.concurrentRule='substantiveOnly'）。 */
    var bindReq = null, bindDept = null;
    if (!o.title && band === 'central' && lv === 11 && (o.sys || 'gov') === 'gov') {
      var GS = C.GRADE_SPEC, bound = [];
      if (GS && GS.REQUIRES) {
        Object.keys(GS.REQUIRES).forEach(function (k) {
          var r = GS.REQUIRES[k] && GS.REQUIRES[k].central;
          if (r && r.post === '政务委员' && r.title) bound.push(r);
        });
      }
      var ghr = rng.next();
      if (ghr < 0.50) { /* 副总理：无绑定 */ }
      else if (ghr < 0.80) { title = '政务委员'; kind = 'chief'; }
      else if (bound.length) {
        var br = bound[Math.floor(rng.next() * bound.length)];
        /* 任职资格前置落到玩法层（GRADE_SPEC.REQUIRES.gate）：
         * 绑定本职（公安部部长／政务院秘书长）只有在玩家**已持有前置职务**
         * 时才能成为候选。未持有 → 先给前置职务「政务委员」本身，之后才有
         * 机会兼任本职。依据 T21 i19「第一顶已有完整任命，仅追加第二顶」。
         * 党内身份前置（常委/政议局委员）gate=false，随任命同时授予，不设门槛。 */
        var heldReq = String((s.post && s.post.title) || '');
        var holdsReq = !!(br.post && heldReq.indexOf(br.post) >= 0);
        if (br.gate && !holdsReq) {
          title = br.post; kind = 'chief'; bindDept = null;
        } else {
          title = br.title; kind = 'chief'; bindDept = br.dept; bindReq = br;
        }
      } else { title = '政务院秘书长'; kind = 'chief'; }
    }
    /* 各级政府秘书长/办公室主任（2026-11-14 用户裁定 + 联网核实）：
     *   省＝省政府秘书长(lv7，与副秘书长兼办公厅主任分设)、
     *   市＝市政府秘书长兼办公室主任(lv5，一份决定同写两职)、
     *   县＝县政府办公室主任(lv3)；
     *   乡镇不设；中央为政务院秘书长（上方 lv10 分支，由政务委员兼任）。
     * 候选池按小概率出这类岗位：进本级政府组委会（党组）成员、「进班子不进级别」，
     * 级别仍按本级政府序列（正厅/正处/正科），不按政府副职抬级。
     * 掷骰用一次性独立子流（rng.at），不消耗主候选流的随机数——否则会整体
     * 打乱既有批次的岗位序列与回归期望。o.vary 区分同批次多个候选，
     * o.noSecretary 供降级池等语境显式关闭。 */
    var govSec = null, depSec = null;
    /* o.dept 被调用方钉死时（「本机关内部晋升」槽位，m18906③）不掷这两类岗：
     * 秘书长挂本级政府、副秘书长兼办公厅主任挂省政府办公厅，机关按建制固定，
     * 与「留在本机关」的语义互斥——否则会被内部晋升的机关覆盖成
     * 「民政厅办公厅主任」这类硬伤（2026-11-14 端到端探针实测）。 */
    if (!o.noSecretary && !o.dept && band !== 'town' && band !== 'central' &&
        (kind === 'chief' || kind === 'deputy') && (o.sys || o.system || 'gov') === 'gov' &&
        C.govSecretaryOf && C.isGovSecretary) {
      var secRow = C.govSecretaryOf(band);
      if (secRow && lv === secRow.lv) {
        var secRng = ST.svc.rng.at(seedOf(s) ^ 0x9e37, 'govsec|' + band + '|' + lv + '|' + (o.vary || 0));
        if (secRng.next() < 0.12) govSec = secRow;
      }
      /* 省级中层复合岗：省政府副秘书长兼办公厅主任（2026-11-14 用户补题）。
       * 现实里省政府设若干副秘书长，其一兼办公厅主任；秘书长与办公厅主任分设。
       * 与秘书长同格位（lv7）二选一：先掷秘书长，未中再掷本岗。独立子流掷骰，
       * 不消耗主候选流随机数。 */
      if (!govSec && band === 'province' && C.govDeputySecOf) {
        var dsRow = C.govDeputySecOf(band);
        if (dsRow && lv === dsRow.lv) {
          var dsRng = ST.svc.rng.at(seedOf(s) ^ 0x5bf0, 'depsec|' + band + '|' + lv + '|' + (o.vary || 0));
          if (dsRng.next() < 0.10) depSec = dsRow;
        }
      }
    }
    if (govSec) { title = govSec.title; kind = 'chief'; }
    else if (depSec) { title = depSec.title; kind = 'chief'; }
    var isGovHigh = (band === 'central' && (title === '政务委员' || title === '政务院秘书长')) || !!govSec;
    var depth = (C.DEPTH[band] || {})[lv] || 1;
    var base = s.post || {};

    /* 辖区：同层级沿用当前链（调岗不换地方），换层级时在上级辖区下重抽 */
    var prov = base.prov || rng.pick(N.prov);
    var city = base.city || rng.pick(N.city);
    var county = base.county || rng.pick(N.county);
    var town = base.town || rng.pick(N.town);
    if (o.rePlaces) {
      /* 异地择向更发达地方（o.developed，用户 2026-11-16）：对应当前层级的
       * 辖区名按经济档加权抽，其余辖区名仍平抽（与既有行为一致）。
       * 流动范围=管理权限（2026-12-12 用户：厅长跨省平调都少见，按现实设计）——
       * 科级（lv2-4）锁本级管理域：县乡岗锁县（县内跨部门/跨镇正常）、市直岗锁市；
       * 处级（lv5-6）锁市（市管，县域内统筹）；厅级（lv7-8）锁省（省管，同省跨市正常，
       * 跨省交流是中组部组织的少数动作，不进常规池）；副省部以上（lv9+）中管，全国流动。 */
      var crossProv = lv >= 9;
      var curTier = o.developed ? PP.placeTier(base.county || base.city || base.prov || '') : null;
      /* developed 择向不得越过管理权限锁：省级岗 lv<9 时省名仍沿用现职 */
      prov = (crossProv && o.developed && band === 'province') ? PP.pickDeveloped(rng, N.prov, curTier)
        : crossProv ? rng.pick(N.prov) : (base.prov || rng.pick(N.prov));
      /* 辖区链一致性：上级辖区换了，下级辖区必须跟着换——否则出现
       * 「南岛省·临湖市」这类市不属该省、县不属该市的错位拼盘。 */
      var provChanged = prov !== base.prov;
      city = (lv >= 7 || provChanged) ? ((o.developed && band === 'city') ? PP.pickDeveloped(rng, N.city, curTier) : rng.pick(N.city))
        : (base.city || rng.pick(N.city));
      var cityChanged = city !== base.city;
      county = (lv >= 5 || cityChanged) ? ((o.developed && band === 'county') ? PP.pickDeveloped(rng, N.county, curTier) : rng.pick(N.county))
        : (base.county || rng.pick(N.county));
      town = (o.developed && band === 'town') ? PP.pickDeveloped(rng, N.town, curTier) : rng.pick(N.town);
    }
    /* o.place：调用方显式指定辖区（repair 枚举补足用，2026-12-12）——
     * 覆盖随机重抽/沿用结果，保证「名册里还有没用过的辖区就一定补得上」：
     * 管理权限锁收窄地理空间后，加权抽可能整批漏掉低档县，随机补位不满员。 */
    if (o.place) {
      if (o.place.prov) prov = o.place.prov;
      if (o.place.city) city = o.place.city;
      if (o.place.county) county = o.place.county;
      if (o.place.town) town = o.place.town;
    }

    var org = { top: '', mid: '', sec: '', sub: '' };
    /* 兼任本职的机关名由 GRADE_SPEC.REQUIRES 给出，保证事务归口按实质任职。 */
    /* 部门抽取统一过绑定闸：chief 候选的部门池按目标格位（o.lv）剔除
     * REQUIRES 前置岗——副县长兼公安局长 lv4、常委兼部长 lv4，lv3 来源的
     * 晋升/重用池不得出现「局长@县公安局」（2026-11-18 全面审计）。
     * o.dept 钉死（本机关内部晋升槽）不过滤；过滤后池空则回落原池。 */
    var deptPick = function (pool) {
      var p = pool;
      if (kind === 'chief' && o.lv != null && C.deptPoolFit && p && p.length) {
        p = C.deptPoolFit(band, p, o.lv);
      }
      return (p && p.length) ? rng.pick(p) : rng.pick(pool);
    };
    /* o.deptPool：调用方给定的部门候选池（来源口亲和，2026-11-16）——
     * 未钉死 o.dept 时从池里抽，替代「全部门随机」，避免政法干部的候选
     * 里冒出发改/财政这类跨系统岗位。 */
    var dept = o.dept || bindDept ||
      (o.deptPool && o.deptPool.length ? deptPick(o.deptPool) : null);
    /* 副秘书长兼办公厅主任挂**省政府办公厅**（政府工作机关），不挂本级政府——
     * 任命程序由此分流：办公厅主任顶走 A₁p+B₂（省长提请、常委会决定任命），
     * 副秘书长顶走 C（省政府任免），组委会（党组）挂办公厅（2026-11-14）。 */
    if (depSec) dept = depSec.dept;
    /* 公安/法院/检察院岗位：本机关是系统机关（公安局/人民法院/人民检察院），
     * 不参与业务局随机池——否则会出现「法院院长」挂「农业农村局组委会」这种硬伤。 */
    var cSys = o.sys || o.system || 'gov';
    /* 公安建制纠正（2026-11-18 用户测试题：市公安局副局长晋升池出「局长@市
     * 公安局 lv5」）：公安正职由同级政府副职兼任＝高配（REQUIRES.police），
     * 来源职级够不到正职格位时，本系统同格位岗位是「常务副职」——lv4 市局
     * 副局长升 lv5 落「常务副局长」，不得出「局长」（局长=副市长兼任 lv6）。
     * 按目标机关名判定（候选调用方多不传 o.sys，晋升池政府席 cSys 恒为 gov）。 */
    if (kind === 'chief' && band !== 'town' && lv >= 1 && C.gradeOf &&
        /公安局|公安厅|公安部|派出所/.test(dept || '')) {
      var gPol = C.gradeOf({ band: band, kind: 'chief', orgClass: 'police' });
      var depBase = PP.titleAt(band, lv - 1);   /* 常务副职的法定名=低一格副职（副局长） */
      if (gPol && lv < gPol.careerLv && C.isExecBase(depBase) &&
          C.execGate(band, 'police', depBase, o.deptName || dept || '')) {
        kind = 'exec';
        /* M0 1c 方案A：优先取 SYSTEM_OVERRIDE 专名（如中央公安
         * 「常务副部长(正部长级)」），无专名才回落通用 execName 拼法。 */
        title = (C.systemTitle ? C.systemTitle('police', band, 'exec') : null) || C.execName(depBase);
      }
    }
    if (!dept && (cSys === 'police' || cSys === 'court' || cSys === 'procuratorate') && C.sysOrgan) {
      dept = C.organInTitle(title, cSys) || C.sysOrgan(cSys, band);
    }
    /* 委员会系统正副职（委员会中央主席、纪律委员会书记、民大常委会主任、政议局委员等）：
     * 挂在「委员会中央」上，不挂业务局——否则出现「委员会中央主席挂发展改革委员会」 */
    if (!dept && /^(committee|party)$/.test(cSys) && /委员会|政议局|纪律委员会|民大常委会/.test(title)) {
      dept = band === 'central' ? '中央委员会' : C.cmtOrg ? C.cmtOrg({ post: { band: band }, seed: s.seed }) : null;
    }
    /* 政府主官／政府副职（含常务副，副县长/副市长/副省长/副镇长）挂在政府本级，
     * 不挂某个局——否则出现「副县长挂发展改革委员会」这类单位错配（用户 2026-11-16）；
     * 政府秘书长/办公室主任同挂本级政府（2026-11-14）。 */
    var atGov = !!govSec ||
                (kind === 'chief' && C.GOV_CHIEF.test(title)) ||
                ((kind === 'exec' || kind === 'deputy') && C.GOV_DEPUTY.test(title));
    if (atGov && band !== 'central') dept = null;
    /* 内设单位名按职务单位后缀挑（同 genPost）：通用内设阶梯岗（处长/科长/股长）
     * 只落带对应后缀的单位，避免抽到「办公室」错配成「办公室处/科」。 */
    var pickUnit = function (opts, t) {
      var tt = String(t || '');
      if (!/(长|主任)$/.test(tt)) return rng.pick(opts);
      var m = /(司|处|科|股|庭|室)/.exec(tt);
      if (!m) return rng.pick(opts);
      var hit = opts.filter(function (x) { return new RegExp(m[1] + '$').test(String(x)); });
      return hit.length ? rng.pick(hit) : rng.pick(opts);
    };
    if (band === 'central') {
      /* 委员会系统正副职挂在「委员会中央」 */
      if (/^(committee|party)$/.test(cSys) && /委员会|政议局|纪律委员会|民大常委会/.test(title)) {
        org.top = '中央委员会';
      } else {
        /* 管理权限锁（2026-12-12 用户：部委科员不能跨部调动）——部委内设岗的
         * 「本级管理域」是本部委：来源也是部委（base.band==='central'）且
         * lv<9（副部长以上中管）时机关沿用现职部委，部内跨司局/跨处室
         * 照常重抽（org.mid/sec/sub 不锁）；「转任要害部门」席与部门池抽出的
         * 跨部委名一律压回本部委（要害部门在部内，跨部委不进常规池）。
         * 来源不是部委（跨条块调入）时部委名照常抽取。 */
        var srcMin = (base.band === 'central' && lv < 9) ?
          ((base.org && base.org.top) || base.deptName || '') : '';
        if (srcMin && O.ministry.indexOf(srcMin) >= 0) {
          dept = srcMin;
          org.top = dept;
        } else {
          org.top = dept || deptPick(O.ministry);
        }
      }
      /* #296：部委本级领导（lv≥9）不挂司局——真闸门在 institutions.pickPath
       * 的 max.central=8（下方 assignUnits 会覆盖此处 org），此行仅同口径落值 */
      var midPick = rng.pick(O.bureau);
      org.mid = (lv <= 8) ? midPick : '';
      /* 同 genPost：处长落处室名、科长再落科名，避免「社会司处」硬拼；
       * 处室/科按职务后缀挑（处长落「X处」、科长落「X科」），不落「办公室」。 */
      if (depth >= 2) org.sec = pickUnit(O.division, title);
      if (depth >= 3) org.sub = pickUnit(O.section, title);
    } else if (band === 'province') {
      org.top = dept || deptPick(N.provinceDept);
      /* #296：省厅阶梯「厅→处→科」逐级落全（同 genPost）——处长落处室名、
       * 科长落「处室名＋科名」，科员落处室名，厅长/副厅长不挂内设。 */
      var cUs = PP.unitSuf(title);
      var cMid = pickUnit(O.provSection, cUs === '科' ? '处长' : title);
      if (cUs === '处') org.mid = cMid;
      else if (cUs === '科') { org.mid = cMid; org.sec = pickUnit(O.section, title); }
      else if (depth >= 2) org.mid = cMid;
    } else if (band === 'city') {
      org.top = dept || deptPick(N.cityDept);
      if (depth >= 2) org.mid = pickUnit(O.citySection, title);
    } else if (band === 'county') {
      org.top = dept || deptPick(N.countyDept);
      if (depth >= 2) org.mid = pickUnit(O.countySection, title);
    } else {
      /* 乡镇：指定了机关（o.dept/deptPool，如镇派出所）就挂站所本级，
       * 否则挂乡镇人民政府；站所无内设机构。 */
      org.top = dept || ((o.townName || town) + '人民政府');
      org.mid = dept ? '' : rng.pick(O.townSection);
    }
    /* 政府主官：单位就是本级政府。
     * 中央层（总理/副总理）同样挂在政务院上——此前 `band !== 'national'` 把它排除了，
     * 结果出现「民政部 · 总理」「生态环境部 · 副总理」这种岗位。 */
    if (atGov || (band === 'central' && (C.GOV_CHIEF.test(title) || C.GOV_DEPUTY.test(title) || isGovHigh))) {
      if (band === 'central') { org.top = C.GOV_NAME.central; org.mid = ''; }
      else {
        org.top = (band === 'town' ? town : band === 'county' ? county : band === 'city' ? city : prov) + C.GOV_NAME[band];
        org.mid = '';
      }
    }

    /* 条线随部门走（同 genPost）：candidate 同样带 clusters，供候选屏的分管领域与
     * 上任后的事件池联动用。 */
    var cLine = (ST.svc.entry && ST.svc.entry.lineOf) ? ST.svc.entry.lineOf(org.top || '') : (o.line || 'gov');

    /* 系统机关（党委/人大/法检监/纪委）岗位：职务名按该系统真实建制（3.3.7），
     * 职级与岗位天然对齐，不沿用政府阶梯的「局长/副县长」，也不把内设岗硬套「主任」：
     *   · 领导职务（chief/exec/deputy）：从 P.sysPosts(band, lv) 取「机关名匹配且类别
     *     匹配」的条目——其 lv 即本职位建制级（县委组织部部长＝副处级、市委政策研究室
     *     主任＝正处级…），不会出现「正科级的主任」「副厅级的镇长」这类级别错配；
     *   · 内设/非领导职务：沿用本级阶梯通用职级名（科员/副科长/科长/副处长/处长/
     *     副司长/司长），不再硬套「主任」，避免低级别干部顶着单位正职头衔。
     * （旧逻辑把任何级别的党委/人大内设岗都叫「主任」，是「副科级主任」错配的根源。） */
    var sysI = C.postSys ? C.postSys({ title: title, deptName: org.top || '' }) : 'gov';
    if (sysI !== 'gov' && sysI !== 'police') {
      var lead = null;
      if (kind === 'chief' || kind === 'deputy' || kind === 'exec') {
        var wantK = (kind === 'deputy' || kind === 'exec') ? 'deputy' : 'chief';
        /* 系统机关建制格位与政府阶梯不同档（县法院院长=副处 lv4、市检察院
         * 检察长=副厅 lv6，而政府阶梯 lv3/lv5 是局长档）：先按目标格位精确
         * 匹配；未命中时按该系统全部建制格位就近对齐 lv 并取条目职务名——
         * 杜绝「局长@法院」「厅长@检察院」这类政府阶梯名漏进系统机关
         * （2026-11-18 全面审计发现的高频错配）。对齐后 lv 若与晋升过滤
         * （lv+1）不符会被外层自然淘汰，不会产生跳级候选。 */
        var lvTry = kind === 'exec' ? [lv, lv - 1, lv + 1, lv - 2, lv + 2] : [lv, lv + 1, lv - 1, lv + 2, lv - 2];
        for (var ti = 0; ti < lvTry.length && !lead; ti++) {
          if (lvTry[ti] < 0) continue;
          var spx = C.sysPosts(band, lvTry[ti]) || [];
          for (var sxi = 0; sxi < spx.length; sxi++) {
            var ex = spx[sxi];
            if (ex.sys !== sysI) continue;
            /* exec 候选优先匹配建制「常务副职」条目（常务副院长/常务副检察长），
             * 无 exec 条目（党委工作部门）再退普通副职——由落定层 fixExec 加「常务」 */
            if (kind === 'exec') {
              if (ex.kind !== 'exec' && ex.kind !== 'deputy') continue;
            } else if (ex.kind !== wantK) continue;
            /* 部门名匹配：sysPosts 里是短名（县委办公室），org.top 可能是带辖区的
             * 全称（随云县委办公室，内部晋升沿用玩家现机关名）。两个方向都要认，
             * 否则「县委办副主任」会匹配失败、回落成政府阶梯的「副局长」。 */
            var dMatch = ex.dept === org.top || (ex.dept && org.top &&
              (org.top.indexOf(ex.dept) >= 0 || ex.dept.indexOf(org.top) >= 0));
            if (dMatch) { lead = ex; break; }
          }
        }
      }
      if (lead) {
        lv = lead.lv;   /* 职级对齐建制格位（如法院院长 lv4 ≠ 政府阶梯局长档 lv3） */
        title = lead.title;
        kind = (o.kind === 'exec') ? 'exec' : lead.kind;
        /* 常务副职门槛按机关复核（部门名此时已定）：县区委办不设常务副主任等
         * （P.execGate 第 4 参 dept，用户 2026-11-14）。不过门槛退回普通副职。 */
        if (kind === 'exec' && C.execGate && !C.execGate(band, sysI, title, org.top || '')) kind = 'deputy';
      }
      /* 未命中系统领导职务（多为内设/非领导岗）：保留 band 阶梯 title，不强行改主任 */
    }

    /* 政府序列的「委员会」建制（发展改革/卫生健康等，2026-11-16 用户订正）：
     * 正职称「主任」、副职称「副主任」，不沿用政府阶梯的「局长/厅长/部长」。
     * 2026-11-20：不再依赖 sysI——sysOf 见「委员会」易误判为 party，
     * 导致「发改委局长」漏改；政府序列委员会按部门名直接判定。
     * 排除党委口（组织部/宣传部/统战部/政法委员会/纪律检查委员会）与人大/法检。 */
    /* 2026-11-22 改用 posts.js 真源（文书/候选/显示共用，根治发改委局长） */
    if (kind !== 'inner' && C.isGovCommitteeOrg && C.isGovCommitteeOrg(org.top || '')) {
      title = C.govCommitteeTitle(title);
    }
    /* 电网公司制称谓（F6.4 两档）：正职总经理、副手副总经理，不套政府
     * 阶梯局长/副局长——通用 candidate 路径在此收口（sysCandidate 路径
     * 由 sysPosts 条目直接给称谓）。烟草局长/副局长与阶梯名一致、不动。 */
    if ((kind === 'chief' || kind === 'deputy') && C.postTitleOf &&
        ST.cfg.institutions.leaderOnly(org.top || '')) {
      title = C.postTitleOf({ sys: 'gov', deptName: org.top || '', title: title, kind: kind }) || title;
    }

    /* 内设机构头衔按单位类型（用户 2026-11-14）：「市教体局办公室」的正副职
     * 叫主任／副主任，不叫科长／副科长——单位名叫「办公室」就不该套「科」的
     * 职务名。职级仍按阶梯（副科级等）不变，只换职务名。 */
    if (depth >= 2 && org.mid && /办公室$/.test(org.mid) &&
        /^(副)?(?:科长|处长|股长|主任)$/.test(title)) {
      title = (title.charAt(0) === '副' ? '副主任' : '主任');
    }

    /* 常务副职格位与门槛复核（2026-11-18 全面审计）：exec 的建制格位=正职格位
     * -1，与候选 lv 不符（如 lv2 来源重用池出「常务副局长@县公安局」——其格位
     * 是 lv3）时降回普通副职；目标机关不设常务（政府条线部门/县区委办/人大等）
     * 也一并降级并剥掉「常务」前缀——907 行预检按**来源系统**放行，这里按
     * **目标机关**最终把关。 */
    if (kind === 'exec') {
      var baseX = String(title).replace(/^常务/, '');
      var gE = (C.gradeOf && sysI !== 'gov') ? C.gradeOf({ band: band, kind: 'exec',
        sys: sysI, title: baseX, deptName: org.top || '' }) : null;
      var lvOk = !gE || gE.careerLv === lv;
      if (lvOk && C.execGate) lvOk = !!C.execGate(band, sysI, baseX, org.top || '');
      if (!lvOk) { kind = 'deputy'; title = baseX; }
    }

    /* 常委副县长/常委副市长（用户 2026-11-17：政府一般有 2-3 人入常——正职、
     * 常务副、分管重要领域的副职）：政府副职按 20% 概率以常委身份出现。
     * 独立子流掷骰，不扰动主候选 rng 流；标记走 c.standing，
     * orgMembership（入常门槛/文书）、PP.roles（显示串接）统一读它。
     * 掷骰 tag 带调用计数器（s._cmtSeq 递增）：同一 vary 的不同候选、同一
     * 岗位的不同批次各自独立掷骰——固定 tag 会让重用池同 seed 批间恒同骰，
     * 「副市长→常委副市长」这类入常重用在部分 seed 下永不出现（2026-11-17）。
     * 乡镇不设常委会、国家层另有门槛（lv>=10），均不掷。 */
    var govCmt = false;
    if ((kind === 'deputy' || kind === 'exec') && sysI === 'gov' && C.GOV_DEPUTY && C.GOV_DEPUTY.test(title) &&
        (band === 'county' || band === 'city' || band === 'province')) {
      s._cmtSeq = (s._cmtSeq || 0) + 1;
      var gcRng = ST.svc.rng.at(seedOf(s) ^ 0x9e37, 'gov-cmt|' + band + '|' + (o.vary || '') + '|' + s._cmtSeq);
      /* cmtKeep（2026-12-09 用户：入常干部重用不掉帽子）：来源已入常时，政府副职
       * 候选强制带常委身份（市委常委→常委兼副市长、县委常委→常委兼副县长），
       * 不再按 20% 独立掷骰出「未入常的普通副职」——常委平级重用掉出常委会
       * 是明显的使用降格。掷骰照常执行（保持 rng 流稳定），仅覆盖结果。
       * exec（常务副县长/副市长/副省长）现实必入常（正职、常务副、分管要务
       * 副职是常委三来源），恒带常委身份，不掷 20%。 */
      var gcRoll = gcRng.next();
      /* o.noCmt（2026-12-09 用户：副书记来源不回常委）：副书记已是班子第二/
       * 三把手，候选政府副职再带常委身份是降序使用——20% 入常掷骰对副书记
       * 来源不生效（掷骰照常执行保持 rng 流稳定，仅覆盖结果）。 */
      govCmt = kind === 'exec' ? true : o.noCmt ? false :
        (typeof o.cmtKeep === 'number' ? gcRoll < o.cmtKeep
          : o.cmtKeep ? true : gcRoll < 0.20);
    }
    /* 政府主官/副职的机关终检（2026-11-20 实测：本机关内部晋升席的副县长
     * org.top 停在「县住房和城乡建设局」，而 lineOrg 已是「县人民政府」——
     * 两个字段不一致，候选行把副县长挂到住建局；更早的 atGov 修正被后续
     * 钉死部门路径覆盖。这里以 lineOrg 为权威统一收口，任何政府正副职
     * 的 org.top 都必须是本级人民政府，不挂业务局。 */
    if ((kind === 'chief' || kind === 'exec' || kind === 'deputy') &&
        ((C.GOV_CHIEF && C.GOV_CHIEF.test(title)) || (C.GOV_DEPUTY && C.GOV_DEPUTY.test(title)))) {
      /* 国家层政府正副职（总理/副总理）机关就是「政务院」，不带辖区名——
       * 此前三元表达式在 national 落到 prov 分支，拼成「{省}政务院」（副总理
       * 被挂到「中州省政务院」的根源，2026-11-24 用户截图）。与 1213 行 atGov
       * 分支口径对齐：national 用 GOV_NAME.national，不加省名。 */
      var govTop = band === 'central' ? C.GOV_NAME.central
        : (band === 'town' ? town : band === 'county' ? county : band === 'city' ? city : prov) + C.GOV_NAME[band];
      if (org.top !== govTop) { org.top = govTop; org.mid = ''; }
    }
    if (sysI === 'party' && /^(?:副)?书记$/.test(String(title).replace(/^常务/, '')) &&
        C.isCommitteeOrgan && C.isCommitteeOrgan({ dept: org.top, band: band }))
      cLine = 'party-lead';
    var drafted = { band: band, org: org, title: title, kind: kind };
    PP.assignUnits(drafted, lv, rng, org);
    /* 电网/烟草只总经理＋副手两档（F6.4）：chief/deputy 放行，内设/科员/
     * 常务副职一律不出（不设内设、不设常务，科员不直入）。 */
    if (ST.cfg.institutions.leaderOnly(org.top) && kind !== 'chief' && kind !== 'deputy') return null;
    title = drafted.title;
    kind = drafted.kind;
    depth = drafted.depth;
    var ret = {
      band: band, lv: lv, kind: kind, title: title,
      /* base 是「法定职务名」。政府口 exec 用职级表法定名（副县长）以便 fixExec 加
       * 「常务」；公安 exec（常务副局长）的法定名是低一格的「副局长」；其余系统口
       * （已改写称谓）一律以改写后的 title 为 base，否则落定后 fixExec 会用政府
       * 阶梯名（县长）把系统称谓（主任）顶回来。 */
      base: (kind === 'exec' && sysI === 'police') ? PP.titleAt(band, Math.max(0, lv - 1))
        : (kind === 'exec' && sysI === 'gov') ? PP.titleAt(band, lv) : title,
      depth: depth,
      /* 部门核心度 core（pv 第二因子）确定值（2026-11-25 #304 用户裁定）：
       * 取代旧随机 pickCore——按机关本身分量取档。优先级：
       *   ① 一把手主官（政府正职主官 + 委员会本级书记/主席）恒 1.00；
       *   ② coreOverride（设计意图显式低值，如闲职/明升暗降 0.20）；
       *   ③ 其余按部门四档查表 PP.deptCore（政法委/组织/发改=1.0、民政/卫健=0.7、
       *      政策研究室=0.25…），不再随机。
       * 判定用改写后的 title + 实质机关 org.top。 */
      core: (C.isTopChief && C.isTopChief({ band: band, kind: kind, title: title,
              sys: sysI, dept: org.top })) ? 1.00
        : (typeof o.coreOverride === 'number') ? o.coreOverride
        : PP.deptCore(org.top, band),
      circle: (typeof o.circle === 'number') ? o.circle
        : (kind === 'staff' ? 0 : PP.circleOf({
          band: band, kind: kind, title: title, sys: sysI,
          dept: org.top, standing: govCmt
        })),
      /* sys 跟随机关真实归属：县委办公室是党委机关（sysOf 认出 party），
       * 不能因为走了政府阶梯生成就把 sys 记成 gov——否则分管、任命程序
       * 都会按政府口走（县委办副局长被写成县政府任免的根源）。 */
      sys: (sysI && sysI !== 'gov') ? sysI : (o.sys || 'gov'),
      prov: prov, city: city, county: county, town: town,
      org: org,
      /* 候选行/任命文书都读 deptName：这里就给全称，避免「市发展改革委员会」（m20348） */
      deptName: PP.deptFull({ post: { band: band, prov: prov, city: city, county: county, town: town }, seed: s.seed },
        org.top, band, band === 'province' ? prov : band === 'city' ? city : band === 'county' ? county : town),
      line: cLine,
      clusters: (PP.lineClusters(cLine) || ['office_affairs']).slice(),
      /* 一等兼任数据：任职资格前置（公安部长须由政务委员兼任、组织部长须由常委兼任）。
       * lineOrg 恒为实质任职机关，条线/分管/事件池按它走，不随兼任头衔切换。 */
      requires: bindReq || (C.concurrentOf ? C.concurrentOf({
        band: band, kind: kind, sys: cSys, title: title, deptName: org.top || '' }) : null),
      lineOrg: org.top || '',
      tag: o.tag || ''
    };
    /* 显式写 standing 布尔：候选一律带该字段，PP.roles 走显式分支——否则无字段
     * 会被当旧档再掷一次 20% 回落，入常率复合成 ~36%（m20669test B1 越界），
     * 且乡镇副镇长（不掷骰）也会被回落掷骰错标常委。真正旧档仍无此字段、照旧回落。 */
    ret.standing = !!govCmt;
    ret.areas = PP.govAreas(s, ret);
    /* 返回前再收口一次（2026-11-20）：本机关内部晋升席的 dept 钉死路径可能在
     * ret 构造后又被 offers 侧重建 org，故直接以 ret 自身字段为准校验。 */
    if (ret && (kind === 'chief' || kind === 'exec' || kind === 'deputy') &&
        ((C.GOV_CHIEF && C.GOV_CHIEF.test(ret.title)) || (C.GOV_DEPUTY && C.GOV_DEPUTY.test(ret.title)))) {
      var govTop2 = band === 'central' ? C.GOV_NAME.central
        : (band === 'town' ? town : band === 'county' ? county : band === 'city' ? city : prov) + C.GOV_NAME[band];
      if (ret.org && ret.org.top !== govTop2) { ret.org.top = govTop2; ret.org.mid = ''; }
      ret.lineOrg = govTop2;
    }
    return ret;
  };

  /* 给定机关短名（如「县委组织部」「市委政策研究室」），返回 P.sysPosts(band, lv)
   * 中匹配该机关的全部条目。用于把党委/人大等系统机关岗位走真实建制阶梯，
   * 避免政府阶梯名（局长/副县长）污染系统机关，并保证职级天然对齐。 */
  PP.sysPostsOfDept = function (band, lv, shortDept) {
    var C = CFG();
    if (!C.sysPosts || !shortDept) return [];
    return (C.sysPosts(band, lv) || []).filter(function (e) {
      return (e.dept === shortDept) || (e.dept.indexOf(shortDept) >= 0);
    });
  };

  /* 生成一个「系统口候选岗位」（委员会/民代会/法检监/纪委），不改动玩家状态。
   * 与 PP.candidate 的区别：职称不取职级表的政府职称（局长/副县长），而取该系统
   * 真实称谓（书记/副书记/部长/主任/院长/检察长/院长），职级按建制套算
   * （L0-config/posts.js 的 P.sysPosts）。appoint.js 的 sysOf 据部门名认出系统，
   * 于是自动走党内程序（A₁/A₁′）、民代会选举（B₁）、民大常委会任命（B₂）。 */
  PP.sysCandidate = function (s, rng, o) {
    var C = CFG(), N = ST.content.names;
    if (!C.sysPosts) return null;
    var band = o.band, lv = o.lv;
    var e = o.entry;
    var posts;
    if (e) {
      posts = [e];
    } else {
      posts = C.sysPosts(band, lv);
      if (o.sys) posts = posts.filter(function (x) { return x.sys === o.sys; });
      if (o.shortDept) posts = posts.filter(function (x) {
        return (x.dept === o.shortDept) || (x.dept.indexOf(o.shortDept) >= 0);
      });
      if (o.dept) posts = posts.filter(function (x) { return x.dept === o.dept; });
      if (o.title) posts = posts.filter(function (x) { return x.title === o.title; });
    }
    if (!posts.length) return null;
    e = rng.pick(posts);
    var base = s.post || {};
    /* provExclude（2026-12-15 政议局扩编）：通用省书记席不落临江省——初始
     * 辖区与 rePlaces 异地辖区两处都按排除表取池；来源辖区在排除表内时
     * （玩家就在该省）改从池内重抽。 */
    var provPool0 = (e.provExclude && e.provExclude.length) ?
      N.prov.filter(function (pn) { return e.provExclude.indexOf(pn) < 0; }) : N.prov;
    var prov = (base.prov && provPool0.indexOf(base.prov) >= 0) ? base.prov
      : rng.pick(provPool0);
    /* 省被重抽（排除表/名册外）时市县跟着重抽，避免辖区错位拼盘 */
    var provRedrawn = prov !== base.prov;
    var city = provRedrawn ? rng.pick(N.city) : (base.city || rng.pick(N.city));
    var county = provRedrawn ? rng.pick(N.county) : (base.county || rng.pick(N.county));
    var town = base.town || rng.pick(N.town);
    if (o.rePlaces) {
      /* 异地辖区（独立子流，不扰动主候选流）：o.developed 时当前层级辖区名
       * 按经济档择向更发达（同 PP.candidate 的 rePlaces+developed 口径）。
       * 流动范围=管理权限（同 PP.candidate 口径，2026-12-12 用户）：科级锁管理域、
       * 处级锁市、厅级锁省，副省部以上（lv9+）才全国流动。 */
      var pRng = ST.svc.rng.at(seedOf(s) ^ 0x27d4, 'sys-place|' + band + '|' + e.dept +
        '|' + e.title + '|' + placeKeyOf(base) + '|batch' + (s._offerSeq || 0) +
        (o.placeSalt || ''));
      var curTierS = o.developed ? PP.placeTier(base.county || base.city || base.prov || '') : null;
      var lvS = o.lv || 0;
      var crossProvS = lvS >= 9;
      /* provExclude（2026-12-15 政议局扩编）：建制席排除特定省（临江省书记
       * 高配 lv11 由 centralSeats 单列，通用省书记席不再落该省）。 */
      var provPool = (e.provExclude && e.provExclude.length) ?
        N.prov.filter(function (pn) { return e.provExclude.indexOf(pn) < 0; }) : N.prov;
      /* developed 择向不得越过管理权限锁（同 PP.candidate 口径） */
      prov = (crossProvS && o.developed && band === 'province') ? PP.pickDeveloped(pRng, provPool, curTierS)
        : crossProvS ? pRng.pick(provPool) : (base.prov || pRng.pick(provPool));
      var provChangedS = prov !== base.prov;
      city = (lvS >= 7 || provChangedS) ? ((o.developed && band === 'city') ? PP.pickDeveloped(pRng, N.city, curTierS) : pRng.pick(N.city))
        : (base.city || pRng.pick(N.city));
      var cityChangedS = city !== base.city;
      county = (lvS >= 5 || cityChangedS) ? ((o.developed && band === 'county') ? PP.pickDeveloped(pRng, N.county, curTierS) : pRng.pick(N.county))
        : (base.county || pRng.pick(N.county));
      town = (o.developed && band === 'town') ? PP.pickDeveloped(pRng, N.town, curTierS) : pRng.pick(N.town);
    }
    /* o.place 显式辖区覆盖（同 PP.candidate 口径，repair 枚举补足用） */
    if (o.place) {
      if (o.place.prov) prov = o.place.prov;
      if (o.place.city) city = o.place.city;
      if (o.place.county) county = o.place.county;
      if (o.place.town) town = o.place.town;
    }
    /* pinnedProv（2026-12-15 政议局扩编）：钉死辖区的建制席（临江省书记
     * 高配 lv11 入局，作为中央层建制照常存在，不随玩家所在省变化）。 */
    if (e.pinnedProv) prov = e.pinnedProv;
    var place = band === 'province' ? prov : band === 'city' ? city
      : band === 'county' ? county : band === 'town' ? town : '';
    var effectiveBand = e.highConfig ? e.highConfig.localBand : band;
    if (e.highConfig) place = effectiveBand === 'county' ? county : city;
    var deptName = PP.deptFull(
      { post: { band: band, prov: prov, city: city, county: county, town: town }, seed: s.seed },
      e.dept, effectiveBand, place);
    var line = (ST.svc.entry && ST.svc.entry.lineOf) ? ST.svc.entry.lineOf(e.dept) : 'gov';
    /* 委员会本级书记/副书记（含高配兼下级书记）落岗条线是 party-lead，
     * 不是 gov——lineOf(县委) 回落 gov 会让书记岗按政府口出事。 */
    if (e.sys === 'party' && C.isCommitteeOrgan && C.isCommitteeOrgan(e) &&
        /^(?:副)?书记$|^主席$/.test(String(e.title || ''))) line = 'party-lead';
    return {
      band: band, lv: lv, kind: e.kind, title: e.title, base: e.title,
      seat: e.seat || (e.unit ? [band, e.dept, e.unit, e.title].join('|') : null),
      seatNo: e.seatNo || null, hats: e.hats || [], areas: e.areas || [],
      highConfig: e.highConfig || null,
      /* 系统口候选都是单位本级领导班子，不是内设机构（depth=1） */
      depth: e.unit ? 2 : 1,
      /* 部门核心度 core 确定值（2026-11-25 #304）：①一把手主官（委员会本级书记/
       * 主席 dept===cmtLabel）恒 1.00；②coreOverride（设计意图低值）；③按部门四档
       * 查表 PP.deptCore（政法委/组织/纪委=1.0、民大=0.7、政策研究室=0.25…），
       * 取代旧随机 pickCore。政法委书记等党委工作部门正职 dept 是复合机关名，按
       * 其条线（polaff 等）定档，不会被误抬成一把手。 */
      core: (C.isTopChief && C.isTopChief({ band: band, kind: e.kind, title: e.title,
              sys: e.sys, dept: e.dept })) ? 1.00
        : (typeof o.coreOverride === 'number') ? o.coreOverride
        : PP.deptCore(e.dept, band),
      circle: (typeof o.circle === 'number') ? o.circle
        : PP.circleOf({ band: band, kind: e.kind, title: e.title,
          sys: e.sys, dept: e.dept, standing: e.standing }),
      sys: e.sys,
      prov: prov, city: city, county: county, town: town,
      org: { top: e.dept, mid: e.unit || '', sec: '', sub: '' },
      deptName: deptName,
      line: line,
      clusters: (PP.lineClusters(line) || ['office_affairs']).slice(),
      standing: !!e.standing,
      /* 一等兼任数据（与 PP.candidate 同一张 GRADE_SPEC.REQUIRES 表） */
      requires: (C.concurrentOf ? C.concurrentOf({
        band: band, kind: e.kind, sys: e.sys, title: e.title, deptName: e.dept }) : null),
      lineOrg: e.dept,
      tag: o.tag || ''
    };
  };

  /* 闲职须有对应建制；无领导岗位时保留职级、承担非领导职责。
   * 政策研究室只在有该职级主任/副主任的层级落领导岗，民大工委未配置
   * 领导建制，不能借用政府职称或民大常委会领导格位。 */
  PP.idleCandidate = function (s, rng, o) {
    var C = CFG(), lv = o.lv, current = (s.post && s.post.band) || 'county';
    /* 2026-12-15 用户裁定：副国级（lv11）及以上不存在闲职——原 lv>=11 分支
     * （centralSeats 过滤 peoplecongress 作「退居二线」落点）已随 build/
     * directPromote 的 lv>=11 门槛成为死代码，一并移除。调用方保证 lv<=10。 */
    var bands = PP.bandPool(lv).filter(function (b, i, all) { return all.indexOf(b) === i; });
    if (bands.indexOf(current) >= 0) bands = [current].concat(bands.filter(function (b) { return b !== current; }));
    if (!bands.length) return null;
    var npcDepts = {
      central: '政策研究室', province: '省民众代表大会法制工作委员会',
      city: '市民众代表大会法制工作委员会', county: '县民众代表大会法制工作委员会',
      town: '镇民众代表大会主席团办公室'
    };
    /* 处级及以上优先民大常委会及内设工委的真实建制；低职级先找政策研究室。
     * 只有一个对应职位时，第二席使用异地同职，避免两项实际是同一岗位。 */
    if (lv >= 5) {
      var congress = [];
      for (var n = 0; n < bands.length; n++) {
        congress = congress.concat(C.sysPosts(bands[n], lv).filter(function (p) {
          return p.sys === 'peoplecongress' && (p.kind === 'deputy' || p.kind === 'inner' ||
            /专门委员会|工作委员会/.test(p.dept || ''));
        }));
      }
      congress.sort(function (a, b) { return Number(b.kind === 'deputy') - Number(a.kind === 'deputy'); });
      /* 2026-12-23 修（引擎重写带来的回归）：专门委员会纳入候选后，中央层只剩
       * 一席（如全国民众代表大会专门委员会主任委员）。中央岗位不显示辖区，
       * 「异地同职」不成立——两席会退化成同一个岗位，闲职等于空转。
       * 这一席改走下面的通用落点，保证两席是不同岗位。 */
      var loneCentral = congress.length === 1 && congress[0].band === 'central';
      if (congress.length && !(loneCentral && o.slot)) {
        var row = congress[(o.slot || 0) % congress.length];
        return PP.sysCandidate(s, rng, {
          band: row.band, lv: lv, entry: row, rePlaces: !!o.slot, placeSalt: 'idle-' + (o.slot || 0)
        });
      }
    }
    if (!o.slot) {
      for (var i = 0; i < bands.length; i++) {
        var dept = C.partyDeptLabel(bands[i], '政策研究室');
        var posts = PP.sysPostsOfDept(bands[i], lv, dept);
        if (posts.length) return PP.sysCandidate(s, rng, {
          band: bands[i], lv: lv, entry: rng.pick(posts), coreOverride: 0.20, circle: 0
        });
      }
    }
    var band = !o.slot && bands[0] === 'town' && bands.length > 1 ? bands[1] : bands[0];
    var name = o.slot ? npcDepts[band] : C.partyDeptLabel(band, '政策研究室');
    /* 乡镇不设党委政策研究室，非领导安置落民大主席团办公室。 */
    if (band === 'town') name = npcDepts.town;
    return PP.sysCandidate(s, rng, { band: band, lv: lv, coreOverride: 0.20, circle: 0,
      entry: { dept: name, title: lv <= 1 ? ST.cfg.ranks.byLv(lv).name : '非领导干部',
        kind: 'staff', sys: o.slot || band === 'town' ? 'peoplecongress' : 'party' } });
  };

  /* 政府本级正副职只能挂政府本级；复合兼任称谓由各自建制另行处理。 */
  PP.invalidGovOffice = function (p) {
    var C = CFG(), title = String(p && p.title || '');
    if (!C.GOV_CHIEF.test(title) && !C.GOV_DEPUTY.test(title)) return false;
    var dept = String(p && ((p.org && p.org.top) || p.lineOrg || p.deptName) || '');
    return !/^(?:政务院|.*人民政府)$/.test(dept);
  };

  /* 候选岗位完整说明（不写回 s）
   * return { place, org, ft, full, qualifier, flavor, title, kind }
   *   ft      = 3.3.8 完整串（①段常委，②段组委会、③段行政）
   *   full    = 候选岗的主持/全部头衔，允许各段缺项
   * 用户 m19442：晋升/平调候选屏也不能只 write「副镇长」——把职务身份按 3.3.8 三段串起来。 */
  PP.candSummary = function (s, c) {
    var probe = {
      post: c, lv: (c.lv == null ? (s && s.lv) : c.lv), seed: s.seed,
      rankSystem: 'foundation',
      date: { y: c.y || '' },
      entry: { line: (c.line || (s.entry && s.entry.line)) || '' },
      worldAxis: s.worldAxis,
      postpath: PP, date2: { y: (s && s.date && s.date.y) || "" }
    };
    var r = PP.roles(probe);
    var title = PP.shortTitle(probe);
    /* 候选行「部门串」= place + org。国家层党委工作部门（中央组织部/中央政法委）
     * 全名自带「中央」，placePath(national) 又恒为「中央」，直接拼会出「中央中央
     * 组织部」（2026-11-24 用户截图）。仅对 place 恰为「中央」且 org 也以「中央」
     * 开头的场合去重，省/市/县不受影响（那里 place 是辖区名、org 是「辖区+部门」）。 */
    var placeS = PP.placePath(probe) || '';
    var orgS = PP.orgPath(probe);
    /* 高配席的实质机关在下级辖区（副市长兼县委书记的机关是县委），
     * orgPath 按 band=city 拼会出「白海市县委」；候选行改用 deptName。 */
    if (c.highConfig && c.deptName) orgS = c.deptName;
    if (placeS === '中央' && orgS && orgS.indexOf('中央') === 0) placeS = '';
    return {
      place: placeS,
      org: orgS,
      placeFull: (placeS ? placeS + ' ' : '') + orgS,
      ft: PP.fullTitle(probe),
      qualifier: PP.qualifier(probe),
      duty: PP.dutyText(probe, probe.post || {}),
      flavor: PP.placeFlavor(probe),
      title: title,
      kind: (c.kind || ''),
      roles: r,
      /* 给候选行用的主标题：三段齐全时用 fullTitle，缺段时回落到 titleAt。
       * 用户 2026-11-26 截图：候选行只出「副部长」「副主任」，缺机构名——
       * fullTitle 的③段 admin 只是纯职务（roles.admin=p.title），机构在 orgPath
       * 里没拼进主标题。此处把机构名前置到③段职务前（市委办公厅+副主任=
       * 市委办公厅副主任）；①②段（常委/人大常委会）本就自带辖区机关名不重复。
       * 国家层 org 自带「中央」时 placeS 已去重为空，此处 org 原样前置。 */
      main: (function () {
        var ft = PP.fullTitle(probe);
        var numbered = c.seatNo ? '（第' + c.seatNo + '席）' : '';
        if (CFG().centralPost && CFG().centralPost(c)) return ft + numbered;
        var org = orgS || '';
        var adm = r.admin || '';
        if (ft && adm && org && org.slice(-adm.length) !== adm &&
            adm.indexOf(org) !== 0 && ft.indexOf(org + adm) < 0) {
          /* 把③段纯职务替换成「机构＋职务」；①②段原样保留 */
          ft = ft.replace(adm, org + adm);
          return ft + numbered;
        }
        return ft || PP.titleAt(c.band, (c.lv == null ? s.lv : c.lv));
      })(),
      ax: s.worldAxis
    };
  };

  /* 候选岗位的一行显示串：place·org——fullTitle */
  PP.candText = function (s, c) {
    var a = PP.candSummary(s, c);
    return a.place + (a.org ? ('·' + a.org) : '') + '——' + a.main;
  };

  /* ---------------- 四、晋升换层级（6.5 / 6.7） ---------------- */
  PP.bandPool = function (lv) {
    var C = CFG();
    var pool = C.BAND_POOL[lv] || C.BAND_POOL[(ST.cfg.ranks && ST.cfg.ranks.count ? ST.cfg.ranks.count - 1 : 13)];
    var list = [];
    Object.keys(pool).forEach(function (b) {
      for (var i = 0; i < pool[b]; i++) list.push(b);
    });
    return list;
  };

  PP.sameBandOk = function (s, band) {
    return PP.bandPool(s.lv || 0).indexOf(band) >= 0;
  };

  PP.reband = function (s, rng, forceChange) {
    var cur = s.post && s.post.band;
    var pool = PP.bandPool(s.lv || 0);
    var pick = cur;
    if (forceChange || !cur || !PP.sameBandOk(s, cur)) {
      pick = pool[Math.floor(rng.next() * pool.length)];
    }
    if (pick !== cur) {
      /* 换层级就是换世界节点：世界树 tick 前进一步，辖区按新路径重算 */
      if (ST.svc.worldtree) ST.svc.worldtree.tick(s);
      PP.genPost(s, pick, rng, { rePlaces: !!ST.svc.worldtree });
    }
    return pick;
  };

  /* ---------------- 五、初始化与刷新 ---------------- */
  PP.init = function (s, rng) {
    var lv = s.lv || 0;
    /* 层级由职级决定（6.5）：lv≥4 不该还蹲在县里初始化 */
    var pool = PP.bandPool(lv);
    var band = (s.post && s.post.band) || pool[0] || 'county';
    if (lv >= 4 && !PP.sameBandOk(s, band)) band = pool[Math.floor(rng.next() * pool.length)];
    PP.genPost(s, band, rng);
    PP.refresh(s, false);
    return s.post;
  };

  PP.refresh = function (s, rnew) {
    var rng = ST.svc.rng.stream(s, 'post');
    var band = (s.post && s.post.band) || 'county';
    if (rnew || !s.post.org) PP.init(s, rng);
    s.post.band = band;
    /* 系统口岗位（委员会/民代会/法检监/纪委）的职务名不在职级表里——职级表只有
     * 政府职称（县长/局长/副县长…），照表重算会把「院长」改成「副县长」、
     * 把「县委书记」改成「县长」。凡当前职名已是系统称谓的，一律保留，只重算机构深度。 */
    var sys = (CFG().postSys ? CFG().postSys(s.post) : 'gov');
    var C = CFG();
    /* 修复旧闲职档的“市长@政策研究室”：不改变职级、辖区或历史任命。
     * 本机关存在对应建制时恢复真实称谓，否则明确为保留职级的非领导干部。 */
    if (s.post.idle && PP.invalidGovOffice(s.post)) {
      var top = String(s.post.org.top || '');
      var matches = (C.sysPosts(band, s.lv) || []).filter(function (e) {
        return e.dept === top || top.slice(-e.dept.length) === e.dept;
      });
      var real = matches[0], p = s.post;
      p.title = p.base = real ? real.title : s.lv <= 1 ? ST.cfg.ranks.byLv(s.lv).name : '非领导干部';
      p.kind = real ? real.kind : 'staff';
      p.postKind = p.kind; p.sys = sys; p.core = 0.20; p.circle = 0; p.standing = false; p.requires = null;
      p.org = { top: top, mid: '', sec: '', sub: '' }; p.lineOrg = top; p.depth = 1;
      p.line = ST.svc.entry ? ST.svc.entry.lineOf(top) : p.line;
      p.clusters = (PP.lineClusters(p.line) || ['office_affairs']).slice();
      if (s.monthEvents) delete s.monthEvents.officeVersion;
    }
    var sysTitle = /书记|院长|检察长|主任|部长|主任|主席|委员|庭长|秘书长|常委|副书记|副主席|副委员长/.test(String(s.post.title || ''));
    /* 绑定体系自定义职务名（政务委员／政务院秘书长／公安部部长…）不在职级表里，
     * 必须保留：否则玩家落定或读档后「政务委员」被重算成政府阶梯名，
     * 玩法层的任职资格前置（是否已持有前置职务）就读不到了。 */
    var boundTitle = (C.isBoundTitle ? C.isBoundTitle(s.post.title) : false) ||
      (C.appointmentParts ? C.appointmentParts(s.post).length > 1 : false);
    /* 政府秘书长/办公室主任（2026-11-14）：职务名不在职级表里，照表重算会把
     * 「市政府秘书长」改回「局长」，一并保留。 */
    /* M0 1c 方案A：系统专名（含公安括注式 exec）须保留，不当政府阶梯名重算。
     * 此前 police 被 keep 首项排除，中央「常务副部长(正部长级)」落定后
     * 被重算成「部长」——专名定义了却落不到岗位。 */
    var sysOverridden = C.isSystemTitle ? C.isSystemTitle(s.post.title, sys) : false;
    var keep = ((sys !== 'gov' && sys !== 'police') && sysTitle) || boundTitle ||
      (s.post.idle && ['staff', 'clerk'].indexOf(s.post.kind) >= 0 &&
        /^(?:非领导干部|科员|[四二]级主任科员)$/.test(s.post.title)) ||
      sysOverridden ||
      (C.isGovSecretary ? C.isGovSecretary(s.post) : false);
    if (!keep && (!s.post.title || s.post.lv !== s.lv)) {
      s.post.kind = PP.kindAt(band, s.lv || 0);
      s.post.title = PP.titleAt(band, s.lv || 0);
      s.post.base = s.post.title;
    }
    s.post.lv = s.lv;
    if (!s.post.depth) s.post.depth = (CFG().DEPTH[band] || {})[s.lv || 0] || 1;
    return s.post;
  };

  /* ---------------- 六、显示 ---------------- */
  PP.placePath = function (s) {
    var p = s.post || {}, band = p.band || 'county';
    if (band === 'central') return '中央';
    if (band === 'province') return p.prov || '';
    if (band === 'city') return [p.prov, p.city].filter(Boolean).join('·');
    if (band === 'town') return [p.prov, p.city, p.county, p.town].filter(Boolean).join('·');
    return [p.prov, p.city, p.county].filter(Boolean).join('·');
  };

  /* 职务对应的内设单位级后缀：司长→司、处长→处、科长→科、股长→股、
   * 庭长→庭、主任→室（办公室）。非「长/主任」类（科员/主任科员）返回 ''。 */
  PP.unitSuf = function (title) {
    var tt = String(title || '');
    if (!/(长|主任)$/.test(tt)) return '';
    var m = /(司|处|科|股|庭|室)/.exec(tt);
    return m ? m[1] : '';
  };

  PP.orgPath = function (s) {
    var p = s.post || {}, o = p.org || {};
    var top = PP.deptFull(s, o.top, p.band);
    var chain = [top, o.mid, o.sec, o.sub].filter(Boolean);
    /* 取到与职务匹配的那一级内设单位为止（处长取到处室、科长取到科）：
     * 旧逻辑按 depth 截断，处长(depth2)会把刚生成的处室名 slice 掉，
     * 显示仍缺处室名。找不到匹配后缀（如「执法监督局」配「司长」）就取全链。 */
    var suf = PP.unitSuf(p.title);
    if (suf) {
      var idx = -1;
      for (var i = chain.length - 1; i >= 0; i--) {
        if (new RegExp(suf + '$').test(chain[i])) { idx = i; break; }
      }
      if (idx >= 0) return chain.slice(0, idx + 1).join('');
    }
    return chain.join('');
  };

  /* 辖区 + 机关全称拼接（用户 2026-12-13 截图：岗位行与档案履历都出现
   * 「临江省 临江省金融资产监督管理委员会…」——辖区名重复两遍）。
   * 根因：机关法定全称的首段已由 deptFull 拼上本级辖区名（「省…委」→「临江省…委」），
   * placePath 又是从省到本级的完整路径，两段直接拼就重复。
   * 判据：当 org 以本级辖区名开头时，从 place 路径里剥掉本级那一段（上级辖区保留）；
   * 机关全称的首段照常显示——它是机关法定名的一部分，不能删。
   * 中央层天然适用：place='中央'、org='中央组织部…'，剥掉后 place 为空只剩机关全称。
   * 若 org 不以本级名开头（如「中央　外交部」这类机关名自带上级而非本级），原样保留两段。
   * 返回 { place, org, text }，text 用全角空格连接，与岗位行既有排版一致。 */
  PP.joinPlaceOrg = function (s) {
    var place = PP.placePath(s) || '';
    var org = PP.orgPath(s) || '';
    var p = (s && s.post) || {};
    var band = p.band || 'county';
    var own = band === 'central' ? '中央' : (band === 'province' ? p.prov
      : band === 'city' ? p.city : band === 'county' ? p.county : p.town) || '';
    var parts = place ? place.split('·') : [];
    if (own && parts.length && parts[parts.length - 1] === own && org.indexOf(own) === 0) {
      parts.pop();
      place = parts.join('·');
    }
    return { place: place, org: org, text: place ? (place + '　' + org) : org };
  };

  PP.display = function (s) {
    var C = CFG();
    var place = PP.placePath(s);
    var title = PP.shortTitle(s);
    if (C.CHIEF.test(title)) return place + ' · ' + title;
    var org = PP.orgPath(s);
    return place + ' ' + (org || (s.post && s.post.deptName) || '') + ' · ' + title;
  };

  PP.unitLabel = function (s) {
    var o = (s.post && s.post.org) || {};
    var raw = o.top || (s.post && s.post.deptName) || '';
    return PP.deptFull(s, raw, (s.post && s.post.band) || 'county') || raw;
  };

  ST.svc = ST.svc || {};
  ST.svc.postpath = PP;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
