/* ============================================================================
 * L2-services / people.js —— 3.1.3 关键人物（具名关系人）
 * ----------------------------------------------------------------------------
 * 规格（youhua P0074）：
 *   · 关键人物固定字段：姓名 / 机关职务 / 关系类型 / 是否在位；
 *   · 姓名与职务由世界树同源派生，同种子可复现；
 *   · 个别人物落马后推出关联事件选项；
 *   · 不做好感度，不引入第二套关系数值（m16562⑥「你来完善」）。
 * 2026-11-14 重构（用户截图反馈「不能你都副市长，僚属还在科员、副科长；
 *   人脉职位要肯定比自己高」）：**相对偏移模型**——人物存 off（相对玩家
 *   s.lv 的档位偏移），显示职级 = clamp(s.lv + off)、职务串现算，玩家一升职
 *   名单同步上移，从构造上杜绝「职位变动不同步」。
 * 2026-11-17 再重构（用户口径：僚属=同级合作的同事+直管的部门；人脉=级别
 *   高于自己且有师生/同门/亲戚/同乡等关系纽带的上级——副县长的人脉一般是
 *   县长、县委书记、市局局长等；「协作」这种非纽带标注作废）：
 *   · **人脉（位置在你之上）**：
 *       - leader 直属领导：同班子正职——政府正职（县长/市长/省长）必有，
 *         党委正职（县委书记/市委书记/省委书记）70%（off=+1，党口职务串
 *         走 partyOrgOf，不经政府职级表）；
 *       - 纽带上级 1~3：师生(mentor)/同门(tongmen)/同乡(tongxiang)/
 *         旧友(friend)/亲戚(kin) 洗牌取——职务=上级机关部门正职（band 上浮
 *         一级，off=+1~+2），部门按玩家分管条线对口选（副县长分管治安政法
 *         → 市公安局局长）。
 *   · **僚属（同班子与直管口子）**：
 *       - 同僚（peer，off=0）：同班子其他副职（副县长们）；
 *       - 直管（direct，off=-1）：分管部门的正职局长——部门按 s.post.clusters
 *         （分管领域簇）映射到对应机关池（justice→公安局、urban→自然资源
 *         和规划局/住建局…），同批不重复、缺簇时全池兜底。
 *   · 旧档兼容：无 off 的老记录按 rel 兜底重推；rel='superior'→leader、
 *     'colleague'→friend（「上级/协作」旧标注随映射消失），不崩档。
 * 用法：
 *   PE.init(s)    开局建名单（挂 engine.newRun）
 *   PE.tick(s)    每年自然变动（挂 engine.yearEnd；晋升同步由显示层现算，不依赖 tick）
 *   消费点        instantiate.js I.person 先 55% 取 s.people 中 alive 者（已有）
 * 数据形状：s.people = [{ rel, label, name, off, band, role, deptKeys, post, alive, fallen }]
 * ========================================================================== */
(function (ST) {
  'use strict';

  var PE = {};
  function LVMAX() { return ((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1; }

  var REL_LABEL = {
    leader: '领导', mentor: '师生', tongmen: '同门', tongxiang: '同乡',
    friend: '旧友', kin: '亲戚', subordinate: '僚属'
  };
  /* 旧档关系映射：superior=上级→直属领导；colleague=协作→旧友；subordinate=僚属
   * →旧友（2026-11-17 僚属改派生式 PE.peers，旧档老部下按旧友保留） */
  var LEGACY_REL = { superior: 'leader', colleague: 'friend', subordinate: 'friend' };

  /* 分管领域簇 → 直管/对口部门的机关池匹配子串（names.js 部门池内匹配）。
   * 池里没有的口子（文旅/档案等）自然回落全池兜底。 */
  var CLUSTER_DEPT = {
    justice: ['公安'],
    urban: ['自然资源', '住房'],
    livelihood: ['卫生健康', '民政', '教育'],
    statistics: ['发展改革', '财政'],
    commerce_soe: ['市场监督'],
    agri_water: ['农业农村'],
    supply: ['农业农村'],
    transport: ['交通运输'],
    tech: ['发展改革'],
    culture: ['旅游'],
    office_affairs: [],
    archive: []
  };

  /* 辖区 → 政府名（与 postpath.govName 同一口径，但不依赖玩家状态） */
  function govOf(band, p) {
    var C = ST.cfg.posts;
    if (band === 'central') return C.GOV_NAME.central;
    if (band === 'province') return (p.prov || '') + C.GOV_NAME.province;
    if (band === 'city') return (p.city || '') + C.GOV_NAME.city;
    if (band === 'county') return (p.county || '') + C.GOV_NAME.county;
    return (p.town || '') + C.GOV_NAME.town;
  }

  /* 同辖区党委机关名（与 PP.cmtOrg 同一口径，但按指定 band 拼） */
  function partyOrgOf(band, s) {
    var p = (s && s.post) || {};
    if (band === 'central') return '委员会中央';
    var near = band === 'province' ? (p.prov || '') : band === 'city' ? (p.city || '')
      : band === 'county' ? (p.county || '') : (p.town || '');
    var bare = String(near).replace(/(省|市|县|区|镇|乡)$/, '');
    var map0 = { province: '省委', city: '市委', county: '县委', town: '镇委员会' };
    return bare + (map0[band] || '县委');
  }

  /* 取 band 的部门名池 */
  function deptPool(band) {
    var N = ST.content.names, O = ST.content.orgs;
    if (band === 'central') return O.ministry;
    if (band === 'province') return N.provinceDept;
    if (band === 'city') return N.cityDept;
    if (band === 'county') return N.countyDept;
    if (band === 'town') return N.townDept;
    return null;
  }

  function upBand(band) {
    return { town: 'county', county: 'city', city: 'province', province: 'central', central: 'central' }[band] || band;
  }

  /* band 的职级表在该档没有职务时逐级上浮（县表 lv8 起为 null → 升到市/省表） */
  function fitBand(band, lv) {
    var T = ST.cfg.posts.TITLE, guard = 0;
    while (band !== 'central' && !(T[band] && T[band][lv]) && guard++ < 4) band = upBand(band);
    return band;
  }

  /* 确定性部门挑选取代 rng：describe 每次现算职务串，部门不能每次重掷。
   * FNV-1a（与工程内 h32 同族），对（姓名,层级）稳定。 */
  function hashStr(key) {
    var h = 2166136261;
    var str = String(key);
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function deptFor(name, band) {
    var pool = deptPool(band);
    if (!pool || !pool.length) return '';
    return pool[hashStr(name + '|' + band) % pool.length] || '';
  }

  /* 按分管簇映射挑部门：先取簇对口部门（排除已用），不够再全池兜底。
   * 返回部门全名（带县/市/省前缀），同批不重复。仅在生成期使用——
   * 显示期职务必须稳定，不允许每次 describe 重掷。 */
  function deptForKeys(keys, band, name, used) {
    var pool = deptPool(band) || [];
    var matches = [];
    (keys || []).forEach(function (k) {
      if (!k) return;
      pool.forEach(function (d) { if (d.indexOf(k) >= 0 && matches.indexOf(d) < 0) matches.push(d); });
    });
    var free = matches.filter(function (d) { return !used[d]; });
    if (!free.length) free = pool.filter(function (d) { return !used[d]; });
    if (!free.length) free = pool.length ? pool : [''];
    var pick = free[hashStr(name + '|' + band) % free.length];
    used[pick] = 1;
    return pick;
  }

  /* 显示期：按人物生成时定下的部门（p.dept）对齐当前层级机关池——
   * 玩家从县升到市，僚属的「县公安局」同步成「市公安局」。 */
  function deptOf(p, band) {
    if (!p.dept) return deptFor(p.name, band);
    var bare = String(p.dept).replace(/^(?:省|市|县|区|镇|乡)/, '');
    var pool = deptPool(band) || [];
    for (var i = 0; i < pool.length; i++) {
      if (pool[i].indexOf(bare) >= 0) return pool[i];
    }
    return pool.length ? pool[hashStr(bare + '|' + band) % pool.length] : p.dept;
  }

  /* 党委工作部门匹配：市/省党委办叫「办公厅」（复合岗口径，2026-11-20），
   * 其余按部门短名子串匹配。县委办/市委办/组织部/宣传部…统一走这里。 */
  function matchPartyDept(deptName) {
    var d0 = String(deptName || '');
    return (ST.cfg.posts.PARTY_DEPTS || []).filter(function (d) {
      if (d.name === '办公室') return d0.indexOf('办公室') >= 0 || d0.indexOf('办公厅') >= 0;
      return d0.indexOf(d.name) >= 0;
    })[0] || null;
  }

  /* 玩家分管簇 → 部门池匹配子串（生成时定死在人物上，任职延续不随换岗漂移） */
  function pickDeptKeys(clusters) {
    var keys = [];
    (clusters || []).forEach(function (c) {
      var m = CLUSTER_DEPT[c];
      if (m && m.length) m.forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); });
    });
    return keys;
  }

  /* 旧档兜底：老记录没有 off，按关系类型重推相对位置 */
  function legacyOff(p) {
    if (p.rel === 'subordinate') return -1;
    return 1;   /* 2026-11-18：亲戚也是高职纽带（亲朋中的高级干部），不再 off=0 */
  }

  /* 显示职级 = 玩家当前职级 + 相对偏移（同步的根基） */
  function lvOf(p, s) {
    var off = (typeof p.off === 'number') ? p.off : legacyOff(p);
    return Math.max(0, Math.min(LVMAX(), (s.lv || 0) + off));
  }

  /* 政府正副职名 → 应归属的层级（county 表 lv6 也列了「副市长」，
   * 直接拿存档 band 渲染会出「县人民政府副市长」——按职务名纠偏） */
  var GOV_BAND = [
    [/^(?:常务)?副?镇长$/, 'town'],
    [/^(?:常务)?副?县长$/, 'county'],
    [/^(?:常务)?副?市长$/, 'city'],
    [/^(?:常务)?副?省长$/, 'province'],
    [/^(?:常务)?副?(?:总理|政务委员)$/, 'central']
  ];

  /* 统一称谓闸门（2026-11-26 用户截图：僚属「县发展改革委员会局长」、人脉
   * 「人民法院局长」——委员会正副职称主任/副主任、法院院长/副院长、检察院
   * 检察长/副检察长，不套政府阶梯的局长/副局长）。真源＝posts.postTitleOf
   * （单一真源，候选/文书/UI 共用），此处只补 people.js 漏走这道闸的三处：
   *   · postOf 各分支拼「部门＋titleAt」后过闸（发改主任、法院局长→院长）；
   *   · PE.peers 同僚/直管拼串后过闸。
   * postTitleOf 对已是本系统称谓（院长/主任/书记…）返回 null，幂等、不误改。 */
  function postT(title, deptName, s) {
    var C = ST.cfg.posts;
    if (!C.postTitleOf) return title;
    var fixed = C.postTitleOf({
      title: title,
      deptName: deptName || '',
      org: (s && s.post && s.post.org) || null
    });
    return fixed || title;
  }

  function institutionalHead(s, band, sys, dept) {
    var C = ST.cfg.posts, PP = ST.svc.postpath, first = null;
    for (var lv = 13; lv >= 0; lv--) {
      var rows = C.sysPosts(band, lv);
      for (var i = 0; i < rows.length; i++) {
        var x = rows[i];
        if (x.sys !== sys || ['chief','chair'].indexOf(x.kind) < 0) continue;
        if (!first) first = x;
        if (dept && (dept === x.dept || dept.endsWith(x.dept)))
          return PP.deptFull(s, x.dept, band) + x.title;
      }
      if (!dept && first) break;
    }
    if (first) return PP.deptFull(s, first.dept, band) + first.title;
    // F4：地方民大主任由本级委员会书记兼任，职位表只列主岗。
    if (sys === 'peoplecongress' && band !== 'town' && band !== 'central')
      return PP.deptFull(s, '民众代表大会常务委员会', band) + '主任';
    return '';
  }

  /* 拼关系人的「机关职务」显示串。全部由当前玩家状态现算——升职即同步。
   * 僚属（subordinate）是玩家自己班子里的人，跟随玩家当前层级；
   * 人脉保留各自建制的层级（-fitBand 兜底越界）。 */
  function postOf(p, s) {
    var C = ST.cfg.posts;
    var PP = ST.svc.postpath;
    var lv = lvOf(p, s);
    var curBand = (s.post && s.post.band) || 'county';
    /* 2026-11-18：亲戚＝亲朋中任高级干部者，按普通高职纽带现算职务，
     * 不再显示「（家眷）」（旧档仍兼容下方 post 快照）。 */
    /* 直属领导·本机关正职（部门副职/科员的上级）：如民政部副部长→民政部部长、
     * 县教体局副局长→县教体局局长、县委办副主任→县委办主任。部门名随玩家现机关。 */
    if (p.role === 'lead-same') {
      var sp = s.post || {};
      var sd = sp.deptName || (sp.org && sp.org.top) || '';
      /* 党委委员会机关（县委/市委本身，非工作部门）的「本机关正职」＝书记，
       * 不套政府职级表（2026-12-09：县委副书记的直属领导应是县委书记，
       * 不是「河东县人民政府县长」）。工作部门（政法委等）仍走原逻辑。 */
      if (C.isCommitteeOrgan({ deptName: sd }) && !matchPartyDept(sd) &&
          C.postSys && C.postSys({ deptName: sd, title: sp.title }) === 'party') {
        return partyOrgOf(curBand, s) + '书记';
      }
      var ownSys = C.postSys(sp);
      if (['court', 'procuratorate', 'supervisory', 'disc', 'police', 'peoplecongress'].indexOf(ownSys) >= 0) {
        var head = institutionalHead(s, curBand, ownSys, sd);
        if (head) return head;
      }
      /* 部门副职→本部门正职（副局长 lv2→局长 lv3）用玩家职级 +1；
       * 科员/主任科员无固定部门正职档，才保底到 BAND_LEAD-2（县局长档）。 */
      var slv = (s.lv || 0) >= 2 ? ((s.lv || 0) + 1)
        : Math.max(0, ((C.GRADE_SPEC && C.GRADE_SPEC.BAND_LEAD &&
          C.GRADE_SPEC.BAND_LEAD[curBand]) || 3) - 2);
      var st = PP.titleAt(curBand, slv) || '';
      var pd = matchPartyDept(sd);
      if (pd) {
        /* 党委办公厅（室）正职（2026-11-20 复合岗口径）：市/省由副秘书长兼任，
         * 直属领导显示「××市委副秘书长兼办公厅主任」；县/乡镇仍「××委办主任」。 */
        if (pd.name === '办公室' && (curBand === 'city' || curBand === 'province')) {
          return partyOrgOf(curBand, sp) + '副秘书长兼办公厅主任';
        }
        return postT(sd + pd.chief, sd, s);   /* 党委部门：县委办公室主任/组织部长 */
      }
      if (C.GOV_CHIEF.test(st) || C.GOV_DEPUTY.test(st)) return govOf(curBand, sp) + st;
      return postT(sd + st, sd, s);              /* 政府部门：教体局局长 → 过闸（发改→主任） */
    }
    /* 直属领导·本级政府分管副职（部门正职的上级）：省民政厅厅长→分管民政的
     * 副省长、市民政局局长→分管民政的副市长——同为**本级**政府副职档，
     * 不是上浮一级（上浮会变成「厅长→副总理」，错）。 */
    if (p.role === 'lead-up') {
      var current = ST.svc.office && ST.svc.office.describe(s);
      if (current && ['court', 'procuratorate', 'supervisory', 'disc', 'peoplecongress'].indexOf(current.sys) >= 0) {
        var nextBand = upBand(curBand);
        var superior = institutionalHead(s, nextBand, current.sys);
        if (superior) return superior;
      }
      var ub = curBand;
      var BLu = (C.GRADE_SPEC && C.GRADE_SPEC.BAND_LEAD) || {};
      var govDepLv = Math.max(0, (BLu[ub] || 5) - 1);   /* 本级政府副职档 */
      var ut = PP.titleAt(ub, govDepLv) || '';
      if (!C.GOV_DEPUTY.test(ut)) ut = PP.titleAt(ub, Math.max(0, govDepLv - 1)) || '';
      return govOf(ub, s.post || {}) + ut;
    }
    /* 直属领导·上级党委书记（镇委书记→县委书记、县委书记→市委书记）：
     * 党口职务串走 partyOrgOf，不经政府职级表（2026-12-09 新增 role）。 */
    if (p.role === 'chief-party-up') {
      return partyOrgOf(upBand(curBand), s) + '书记';
    }
    /* 直属领导·党委正职（县委书记/市委书记/省委书记）：党口不走政府职级表 */
    if (p.role === 'chief-party') {
      return partyOrgOf(fitBand(curBand, lv), s) + '书记';
    }
    /* 直属领导·党委秘书长（2026-11-20 用户纠错）：市委办主任的直属领导是
     * 市委秘书长（由市委常委兼任），不是市委书记——办公室主任服务秘书长。
     * 本级职务，不按纽带越界上浮。 */
    if (p.role === 'chief-sec') {
      return partyOrgOf(curBand, s) + '秘书长';
    }
    /* 直属领导·政府正职（县长/市长/省长）跟随玩家当前辖区（同班子）；
     * 低职级玩家（科员）的直属领导保底到本层级正职档（BAND_LEAD）——
     * 科员的人脉是市长/县长，不是「主任科员」。 */
    var baseBand = (p.role === 'chief-gov' || p.rel === 'subordinate')
      ? curBand
      : (p.band || curBand);
    if (p.role === 'chief-gov') {
      var BL = (C.GRADE_SPEC && C.GRADE_SPEC.BAND_LEAD) || null;
      lv = Math.max(lv, (BL && BL[baseBand]) || lv);
    }
    var band = fitBand(baseBand, lv);
    var title = PP.titleAt(band, lv);
    if (C.GOV_CHIEF.test(title) || C.GOV_DEPUTY.test(title)) {
      for (var i = 0; i < GOV_BAND.length; i++) {
        if (GOV_BAND[i][0].test(title)) { band = GOV_BAND[i][1]; break; }
      }
      return govOf(band, s.post || {}) + title;
    }
    if (band === 'town') return govOf('town', s.post || {}) + title;
    /* 直管部门负责人与对口上级部门正职：生成时定死的部门对齐当前层级 */
    if (p.role === 'direct' || p.role === 'bureau') {
      return postT(deptOf(p, band) + title, deptOf(p, band), s);
    }
    return postT(deptFor(p.name, band) + title, deptFor(p.name, band), s);
  }

  /* _used 去重账本要跟着人物存档（同批直管不同部门），但不能进存档 JSON——
   * 挂在人物对象上序列化无害（幂等），直接用人物级对象即可。 */

  /* 开局：按种子流建名单（人脉：直属领导+纽带上级；僚属：同僚+直管）。
   * 随机流按 peopleGen 代次派生（2026-12-09 换岗换血）：旧档无 peopleGen
   * 时流不变，兼容原名单。 */
  PE.init = function (s) {
    var rng = ST.svc.rng.at(s.seed, 'people' + (s.peopleGen ? '|' + s.peopleGen : ''));
    var C = ST.cfg.posts;
    s.lastPeopleYear = -1;
    var band = (s.post && s.post.band) || 'county';
    var clusters = (s.post && s.post.clusters && s.post.clusters.length)
      ? s.post.clusters : ['office_affairs'];
    var deptKeys = pickDeptKeys(clusters);
    var used = {};
    var usedDepts = {};          /* 同批人物的部门不重复（按部门全名记账） */
    var people = [];

    var nmSeq = 0;
    function nm() {
      /* 人脉名走实体生成器+生涯账：换岗换血不与生涯已见重名。
       * 仍按旧口径抽一次 rng（弃用），保后续随机流序列不变。 */
      ST.content.personName(rng);
      var n = ST.svc.entity
        ? ST.svc.entity.claimPerson(s, 'people|' + (s.peopleGen || 0) + '|' + (nmSeq++))
        : ST.content.personName(rng);
      used[n] = 1;
      return n;
    }
    function shuffle(a) {
      for (var i = a.length - 1; i > 0; i--) {
        var j = rng.int(i + 1);
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    /* ---- 人脉 ①：直属领导（按真实上下级关系，用户 2026-11-18）----
     *   · 政府班子正副职（县长/副县长…）→ 政府正职 + 党委书记（同班子）；
     *   · 部门正职（民政部副部长? 不——部长；省民政厅厅长）→ 上级分管副职
     *     （分管民政的副省长/副市长）；
     *   · 部门副职/科员 → 本机关正职（民政部副部长→民政部部长）。
     * 「上级发起不受年限」此处无关——这是关系网，不是调动。 */
    var p0 = s.post || {};
    var t0 = String(p0.title || '');
    var k0 = p0.kind || 'staff';
    var govBoard = !!(C.GOV_CHIEF && C.GOV_CHIEF.test(t0)) ||
      !!(C.GOV_DEPUTY && C.GOV_DEPUTY.test(t0));
    var sd0 = p0.deptName || (p0.org && p0.org.top) || '';
    var partyDept = !!matchPartyDept(sd0);
    var deptChief = (k0 === 'chief' && !govBoard);
    function addLeader(role, rel, off) {
      var q = { rel: rel, label: REL_LABEL[rel], name: nm(), role: role,
        off: off, band: band, alive: true };
      q.post = postOf(q, s);
      people.push(q);
    }
    if (partyDept && deptChief) {
      /* 党委工作部门正职的直属领导分两类（2026-11-20 用户纠错）：
       *   · 办公室系统（市委办/省委办主任）→ 本级党委**秘书长**
       *     （现实：市委办主任服务市委秘书长，秘书长由市委常委担任）；
       *     县/乡镇不设秘书长（2026-11-14 裁定），县委办主任直属领导是
       *     本级党委书记；
       *   · 组织部/宣传部/统战部/政法委等（正职常由常委兼任）→ 本级党委书记。 */
      var isPartyOffice = /办公室|办公厅/.test(sd0) &&
        (band === 'city' || band === 'province' || band === 'central');
      addLeader(isPartyOffice ? 'chief-sec' : 'chief-party', 'leader', 1);
    } else if (deptChief) {
      /* 党委委员会机关正职（镇委书记/县委书记——部门是委员会本身，不匹配
       * 工作部门表）：直属领导＝上级党委书记（2026-12-09：镇委书记的领导
       * 不再出「青坪镇人民政府副镇长」）。 */
      if (C.isCommitteeOrgan({ deptName: sd0 }) && /书记$/.test(t0) &&
          C.postSys && C.postSys({ deptName: sd0, title: t0 }) === 'party') {
        addLeader('chief-party-up', 'leader', 1);
      } else {
        /* 政府组成部门正职（民政厅长/教体局长）→ 本级政府分管副职 */
        addLeader('lead-up', 'leader', 1);
      }
    } else if (govBoard) {
      addLeader('chief-gov', 'leader', 1);
      if (rng.chance(0.7)) addLeader('chief-party', 'leader', 1);
    } else {
      addLeader('lead-same', 'leader', 1);
      /* 委员会机关副职（县委副书记）的 lead-same 已是本机关正职（书记），
       * 不再重复掷党委书记（2026-12-09） */
      var isCmtSub = C.isCommitteeOrgan({ deptName: sd0 }) && !matchPartyDept(sd0) &&
        C.postSys && C.postSys({ deptName: sd0, title: t0 }) === 'party';
      if (!isCmtSub && rng.chance(0.5)) addLeader('chief-party', 'leader', 1);
    }

    /* ---- 人脉 ②：纽带上级 1~3（师生/同门/同乡/旧友/亲朋）——
     * 用户口径：有这些关系的人职务可不固定、职级更高即可；
     * 「亲戚」= 亲朋中有人任高级干部（不是把家眷当人脉），一样给高职、标签为亲戚。 */
    var bonds = shuffle(['mentor', 'tongmen', 'tongxiang', 'friend', 'kin']).slice(0, 1 + rng.int(3));
    var usedDeptsB = {};         /* 纽带批内部门去重 */
    var usedTitlesB = {};        /* 纽带批内职务名去重（2026-11-24 用户截图：
                                  * 同乡+同门都 off=+2 → 都到 lv11 → 出现两个「总理」，
                                  * 全国正职只能有一人，岗位名不得重复） */
    bonds.forEach(function (rel) {
      var p = { rel: rel, label: REL_LABEL[rel], name: nm(), alive: true };
      p.role = 'bureau';
      p.off = 1 + rng.int(2);          /* +1~+2：上级机关部门正职档，职级必高于玩家 */
      /* 职级下限（2026-12-09 用户「人脉职位要肯定比自己高」）：低职级玩家的
       * 纽带至少到部门正职档（lv3 局长级），不再出「市××局主任科员」 */
      if ((s.lv || 0) + p.off < 3) p.off = 3 - (s.lv || 0) + rng.int(2);
      p.band = upBand(band);
      /* 岗位唯一性：先解出实际 (band, lv) 的职务名，若批内已有人同名（尤其
       * 都顶到「总理」「省长」这类唯一正职），换一档 off 重解；仍撞顶时降
       * 半档兜底，绝不出两个同名正职。 */
      var b2 = fitBand(p.band, Math.max(0, Math.min(LVMAX(), (s.lv || 0) + p.off)));
      var l2 = Math.max(0, Math.min(LVMAX(), (s.lv || 0) + p.off));
      var t2 = C.TITLE[b2] ? C.TITLE[b2][l2] : null;
      if (usedTitlesB[t2 || '']) {
        for (var d = 1; d <= 2 && usedTitlesB[t2 || '']; d++) {
          var lo = Math.max(1, p.off - d);
          var bl = fitBand(p.band, Math.max(0, Math.min(LVMAX(), (s.lv || 0) + lo)));
          var ll = Math.max(0, Math.min(LVMAX(), (s.lv || 0) + lo));
          var tl = C.TITLE[bl] ? C.TITLE[bl][ll] : null;
          if (!usedTitlesB[tl || '']) { p.off = lo; t2 = tl; }
        }
      }
      usedTitlesB[t2 || ''] = 1;
      p.dept = deptForKeys(deptKeys, p.band, p.name, usedDeptsB);
      p.post = postOf(p, s);
      people.push(p);
    });

    /* 僚属（同班子同事+分管部门负责人）改为按当前岗位派生（PE.peers）：
     * 建制职务固定——副县长升县长后，县财政局局长还是局长，不会跟着变成
     * 县长；玩家换岗（尤其跨层级调动）名单自动换血。不进 s.people 持久化。 */

    s.people = people;
    return people;
  };

  /* ---- 僚属名单（派生式，2026-11-17 用户口径）----
   * 僚属 = 同级合作的同事（同班子其他副职/同机关同级）+ 直管的部门负责人。
   * 以副县长为例：同县其他几位副县长 + 分管的局局长（公安局/自然资源局…）。
   * 职务按建制固定取（部门正职=该层级 BAND_LEAD-2 档），不随玩家升职上移；
   * 名字与部门按（种子, 岗位）派生——同岗位稳定，换岗自动换血。
   * 返回 [{ rel:'subordinate', label:'僚属', name, post, alive:true }]，仅供展示。 */
  PE.peers = function (s) {
    var C = ST.cfg.posts;
    var PP = ST.svc.postpath;
    var p = s.post || {};
    var band = p.band || 'county';
    var title0 = String(p.title || '');
    var isChief = !!(C.GOV_CHIEF && C.GOV_CHIEF.test(title0)) ||
      /* 党委主官（县委书记/市委书记…）：虽非政府职务，但在本级班子中居首，
       * 同僚应取政府条线的副职（县长/副县长），不能把「县委」当机关名
       * 直接拼出「县委县长」——2026-11-20 用户截图。
       * 2026-12-09 排除副书记：「县委副书记」也以书记结尾，误判成主官后
       * 同僚取低一档，出「委员会局长」怪串。 */
      (C.isCommitteeOrgan(p) && /^(书记|主席)$/.test(title0));
    var isGovBoard = isChief || !!(C.GOV_DEPUTY && C.GOV_DEPUTY.test(title0));
    var clusters = (p.clusters && p.clusters.length) ? p.clusters : ['office_affairs'];
    var deptKeys = pickDeptKeys(clusters);
    var usedDepts = {};
    /* 名字流绑**完整岗位标识**（band+deptName+title+lv）——岗位一变动，名字和职务
     * 一起重新生成（2026-11-24 用户：只要岗位发生变动，人名和职务都要重新生成）。
     * 同岗位稳定（两次调用一致），换岗即换一批全新的人，不会出现「同一个名字从
     * 财政局长变成公安局长」。 */
    var postKey = band + '|' + String(p.deptName || (p.org && p.org.top) || '') + '|' +
      title0 + '|' + (s.lv || 0);
    var rng = ST.svc.rng.at((s.seed || 1) ^ 0x5eed, 'peers|' + postKey);
    var usedNames = {};
    var nmSeq = 0;
    function nm() {
      ST.content.personName(rng);
      var n = ST.svc.entity
        ? ST.svc.entity.claimPerson(s, 'peers|' + postKey + '|' + (nmSeq++))
        : ST.content.personName(rng);
      usedNames[n] = 1;
      return n;
    }
    var deptName = p.deptName || (p.org && p.org.top) || '';
    var isPureGov = !deptName || /人民政府$/.test(deptName);
    /* 党委工作部门（办公室/组织部/宣传部…）有自己的正副职称谓（主任/副主任、
     * 部长/副部长），不套政府职级表的「局长/副局长」（用户 2026-11-18 截图：
     * 县委办主任的僚属写成「县委办公室副局长」——办公室副职应叫副主任）。
     * 主官（正职＝玩家本人）不进僚属，同僚只取副职档。 */
    var pDept = matchPartyDept(deptName);
    var isPartyDept = !!pDept && !!pDept.deputy;
    /* 系统机关（人大/法院/检察院/监察委员会/纪委）：僚属称谓必须按本系统建制取，
     * 不能套政府阶梯的「县长/局长」（用户 2026-11-22 截图：县人大主任的僚属
     * 全是「望江县民众代表大会常务委员会县长/副县长」——机关名对、职务名错）。
     * 真源用 posts.SYS_POST / postTitleOf，不另建词表。 */
    var sysOrg = (function () {
      var sys = C.postSys ? C.postSys({ deptName: deptName, title: title0 }) : '';
      if (!sys || sys === 'gov' || sys === 'police' || sys === 'party') return null;
      return sys;
    })();
    /* 党委委员会机关本身（县委/市委/镇委员会，非工作部门）：正职书记、
     * 副职副书记，不套政府职级表（2026-12-09：县委副书记的同僚不再出
     * 「委员会副县长」这类怪串）。 */
    var isCmtOrgan = !isPartyDept && C.isCommitteeOrgan(p) &&
      C.postSys && C.postSys({ deptName: deptName, title: title0 }) === 'party';
    /* 政府部门正职（局长/厅长，非政府班子）：同僚取跨部门同级正职，
     * 不再本部门重复生成一个正职（2026-12-09：县财政局局长的同僚出
     * 两个「河东县财政局局长」——玩家本人就是局长）。 */
    var isDeptChief = (p.kind === 'chief') && !isGovBoard && !isPartyDept && !isCmtOrgan;
    function peerTitle(lv, chiefOk) {
      if (isPartyDept) {
        /* 党委部门正副职：低于/等于玩家档取 deputy，主官档才用 chief（不进僚属） */
        return chiefOk ? pDept.chief : pDept.deputy;
      }
      if (isCmtOrgan) {
        /* 委员会机关的副职＝副书记（县委副书记的同僚是另一位副书记） */
        return '副书记';
      }
      var govTitle = PP.titleAt(band, lv);
      if (sysOrg && C.postTitleOf) {
        /* 僚属恒为本机关副职（同班子其他副职 / 分管部门副职），主官档不进僚属。
         * 故不论 govTitle 是正是副，系统称谓一律取 deputy。 */
        var sysTitle = C.postTitleOf({ sys: sysOrg, deptName: deptName, kind: 'deputy' });
        if (sysTitle) return sysTitle;
      }
      return govTitle;
    }
    var peerLv = Math.max(0, (s.lv || 0) - (isChief ? 1 : 0));
    var out = [];
    var i;

    /* 同僚：同级合作的同事——同班子其他副职（政府班子成员）或同机关同级。
     * 党委工作部门：同僚＝本机关副职（副主任/副部长），不重复玩家正职。
     * 部门正职：同僚＝跨部门同级正职（其他局局长），不落在本部门。 */
    var nPeer = 1 + rng.int(2);        /* 1~2 */
    if (isDeptChief) usedDepts[deptName] = 1;
    for (i = 0; i < nPeer; i++) {
      var t = peerTitle(peerLv, false);
      var post;
      if (isPartyDept) {
        post = deptName + t;           /* 县委办公室副主任 */
      } else if (isDeptChief) {
        post = deptForKeys(deptKeys, band, nm(), usedDepts) + t;   /* 跨部门同级正职 */
      } else if (isGovBoard && (C.GOV_DEPUTY.test(t) || C.GOV_CHIEF.test(t))) {
        post = govOf(band, p) + t;     /* 同班子副职：随云县人民政府副县长 */
      } else if (!isPureGov) {
        post = postT(deptName + t, deptName, s);   /* 同机关同级：市××局的另一位副局长/科长 */
      } else {
        var pdd = deptForKeys(deptKeys, band, nm(), usedDepts);
        post = postT(pdd + t, pdd, s);             /* 过闸：委员会部门局长→主任 */
      }
      out.push({ rel: 'subordinate', label: REL_LABEL.subordinate, name: nm(), post: post, alive: true });
    }

    /* 直管：分管/主管部门的负责人——部门正职档（县局长 lv3/市局长 lv5/省厅长 lv7）。
     * 班子成员分管对口部门；部门干部直管本部门下一层（副局长管科长们）；
     * 科员/办事员没有下属，僚属就是同机关的同事们。 */
    var nDirect = 0;
    var dl = 0;
    var BL = (C.GRADE_SPEC && C.GRADE_SPEC.BAND_LEAD) || {};
    if (isGovBoard) {
      dl = Math.max(0, (BL[band] || 5) - 2);
      nDirect = 2 + rng.int(2);        /* 2~3 */
    } else if ((s.lv || 0) >= 2) {
      dl = (s.lv || 0) - 1;
      nDirect = 2 + rng.int(2);
    }
    for (i = 0; i < nDirect; i++) {
      /* 直管也走同一称谓闸门：系统机关按本系统副职称，不套政府「局长/副县长」
       * （2026-11-22 用户截图：人大主任直管也是「常务委员会副县长」）。 */
      var dt = (isPartyDept || isCmtOrgan) ? '' : (peerTitle(dl, false) || '');
      var dpost;
      if (isCmtOrgan && band !== 'town') {
        /* 委员会机关（县委/市委）的直管＝党委工作部门负责人（县委副书记
         * 分管党群口：组织部部长、政法委书记…），不再出「委员会副书记」
         * 同档怪串（2026-12-09）。 */
        var pds = (C.PARTY_DEPTS || []).filter(function (d) { return d.name !== '秘书长'; });
        var pdn = null, g2 = 0;
        do {
          pdn = pds.length ? pds[hashStr(nm() + '|cmt|' + band) % pds.length] : null;
        } while (pdn && usedDepts[pdn.name] && g2++ < 6);
        if (pdn) usedDepts[pdn.name] = 1;
        dpost = pdn ? ((C.partyDeptLabel ? C.partyDeptLabel(band, pdn.name) : deptName + pdn.name) + pdn.chief)
                    : (deptName + '办公室负责人');
      } else if (isPartyDept && band !== 'town') {
        /* 党委工作部门的直管＝本机关内设科室负责人（县委办综合股、组织干部股…），
         * 不再生成第二个「副主任」（那是同僚档），也不套政府的「副局长」。 */
        var secs = (ST.content.orgs && (ST.content.orgs[band + 'Section'] ||
          ST.content.orgs.countySection)) || [];
        var sec = secs.length ? secs[hashStr(nm() + '|sec|' + band) % secs.length] : '';
        dpost = (sec && sec !== '办公室') ? (deptName + sec + '负责人') : (deptName + '办公室负责人');
      } else if (band === 'town') {
        /* 乡镇不设业务局：直管=站所/中心负责人 */
        var tp = deptPool('town') || [];
        var td = tp.length ? tp[hashStr(nm() + '|town') % tp.length] : '';
        dpost = td + '负责人';
      } else if (isGovBoard) {
        var ddd = deptForKeys(deptKeys, band, nm(), usedDepts);
        dpost = postT(ddd + dt, ddd, s);           /* 过闸：委员会部门局长→主任 */
      } else {
        var ddd2 = (deptName || deptForKeys(deptKeys, band, nm(), usedDepts));
        /* 本机关领导的直管是内设负责人；不能再复制几个同机关副局长。 */
        var sections = (ST.content.orgs && (ST.content.orgs[band + 'Section'] || ST.content.orgs.countySection)) || [];
        var section = sections.length ? sections[(i + hashStr(postKey)) % sections.length] : '业务科室';
        dpost = ddd2 + section + '负责人';
      }
      out.push({ rel: 'subordinate', label: REL_LABEL.subordinate, name: nm(), post: dpost, alive: true });
    }
    /* 没有直管时补足同僚（科员身边的同事们），名单不至于太薄 */
    if (!nDirect) {
      var nMate = 2 + rng.int(2);
      for (i = 0; i < nMate; i++) {
      var mt = PP.titleAt(band, peerLv) || '';
      var mb = isPureGov ? '' : deptName;
      out.push({ rel: 'subordinate', label: REL_LABEL.subordinate, name: nm(),
        post: mb ? postT(mb + mt, mb, s) : (mb + mt), alive: true });
      }
    }
    return out;
  };

  /* 每年自然变动：
   *   纽带上级（师生/同门/同乡/旧友）—— 25% 高升（off+1，可能换高层级）；
   *   直属领导与僚属 —— 职务随玩家现算，不另掷（落马仍掷）；
   *   落马 —— 低概率（2%~4%，按显示职级计），alive=false + fallen 记档。
   * 晋升同步不在这里做：describe 现算，玩家一升职名单立即跟上。 */
  PE.tick = function (s) {
    if (!s.people || !s.people.length) return;
    if (s.lastPeopleYear === s.date.y) return;   /* 同年只掷一次 */
    s.lastPeopleYear = s.date.y;
    var rng = ST.svc.rng.at(s.seed, 'people|' + s.date.y);

    s.people.forEach(function (p) {
      if (!p.alive) return;
      p.rel = LEGACY_REL[p.rel] || p.rel;
      p.label = REL_LABEL[p.rel] || p.label;

      if (p.rel === 'mentor' || p.rel === 'tongmen' || p.rel === 'tongxiang' || p.rel === 'friend') {
        if (rng.chance(0.25)) {
          p.off = Math.min(3, (typeof p.off === 'number' ? p.off : 1) + 1);
          if (p.band !== 'central' && rng.chance(0.3)) p.band = upBand(p.band);
          p.promotedFirst = true;
        }
      }

      /* 落马按显示职级掷；落马后不再变动（亲戚也是高职纽带，一并参与） */
      var dlv = lvOf(p, s);
      if (dlv >= 3 && !s.peopleFallenDone) {
        var fc = 0.02 + (dlv >= 7 ? 0.02 : dlv >= 5 ? 0.01 : 0);
        if (rng.chance(fc)) {
          p.alive = false;
          p.fallen = true;
          p.fallenYear = s.date.y;
          s.peopleFallenDone = true;      /* 一局最多一名关系人落马，事件只推一次 */
          /* 关联事件（3.1.3）：推一条指名到人的落马衍生事件 */
          if (ST.svc.gen && ST.svc.gen.fallenHook) ST.svc.gen.fallenHook(s, p);
        }
      }
      p.post = postOf(p, s);   /* 刷新缓存（engine 落马日志读） */
    });
  };

  /* 岗位变动换血（2026-11-20 用户口径）：被牵连/落马的熟人先置灰显示，
   * 下次岗位变动后名单出新人——新名字、新职务（关系类型与职级档保留，
   * 现算职务见 postOf）。僚属本就是派生式（换岗自动换血），灰名单随之失效。 */
  PE.refreshFallen = function (s) {
    if (!s.people || !s.people.length) { s.implicatedPeer = null; return; }
    var rng = ST.svc.rng.at(s.seed, 'people-refresh|' + ((s.date && s.date.y) || 0));
    var used = {};
    s.people.forEach(function (p) { if (p && p.alive && p.name) used[p.name] = 1; });
    var refreshSeq = 0;
    s.people.forEach(function (p) {
      if (!p || !p.fallen) return;
      ST.content.personName(rng);
      var n = ST.svc.entity
        ? ST.svc.entity.claimPerson(s, 'people-refresh|' +
            ((s.date && s.date.y) || 0) + '|' + (refreshSeq++))
        : ST.content.personName(rng);
      used[n] = 1;
      p.name = n;
      p.alive = true;
      p.fallen = false;
      p.post = null;          /* 让 postOf 按新人现算职务 */
    });
    s.implicatedPeer = null;
  };

  /* 岗位变动全量换血（2026-12-09 用户口径，与僚属派生式对齐）：人脉名单
   * 整批重新生成——新名字、新职务、新纽带。init 随机流按 peopleGen 代次
   * 派生，旧档（无 peopleGen）流不变。 */
  PE.refreshAll = function (s) {
    s.peopleGen = (s.peopleGen || 0) + 1;
    s.peopleFallenDone = false;
    s.implicatedPeer = null;
    PE.init(s);
  };

  /* 同位回避（用户 2026-11-18 截图）：关系人职务按玩家**当前**状态现算，
   * 玩家升到「关系人所在岗位」时会撞车——自己已是镇委书记，人脉里还挂着
   * 一个同名的「书记·领导」；自己已是县委办主任，人脉里还有同名主任。
   * 旧档 off=0 的关系人尤其容易撞。撞车的领导一律上移到玩家之上：
   *   · 党委正职（书记）→ 上一级党委书记；
   *   · 其余（部门正职/政府正职）→ 本级党委书记；
   *   · 目标若已被同名关系人占用，再上移一档，避免堆同一顶帽子。
   * 只动显示串，不改存档里的 off/role，升职同步机制保持原样。 */
  function avoidSamePost(p, s, out, allPosts) {
    var sp = s.post || {};
    var PP = ST.svc.postpath;
    var band = sp.band || 'county';
    var title = String(sp.title || '');
    var dept = String(sp.deptName || '');
    var myFull = (PP && PP.fullTitle) ? PP.fullTitle(s) : '';
    if (out !== (dept + title) && out !== myFull) return out;   /* 未撞车，原样 */
    var target;
    if (/书记$/.test(title) && /委员会|工委/.test(dept)) {
      target = partyOrgOf(upBand(band), s) + '书记';
      if (allPosts.indexOf(target) >= 0) target = partyOrgOf(upBand(upBand(band)), s) + '书记';
    } else {
      target = partyOrgOf(band, s) + '书记';
      if (allPosts.indexOf(target) >= 0) target = partyOrgOf(upBand(band), s) + '书记';
    }
    return target;
  }

  /* 唯一正职撞车让位：把「××人民政府市长」这类政府正职升一级辖区重算
   * （市长→省长），「××委书记」党委正职升一级辖区（市委书记→省委书记）。
   * 供 describe 关系人职务互斥用——同名唯一正职全国/全区只能一人。 */
  function bumpBandPost(post, s) {
    var str = String(post || '');
    /* 政府正职：取职务名，按 GOV_BAND 找当前层，升一级辖区拼同职务 */
    for (var i = 0; i < GOV_BAND.length; i++) {
      var m = str.match(new RegExp('^(.*)' + GOV_BAND[i][0].source + '$'));
      if (!m) continue;
      var cur = GOV_BAND[i][1];
      var up = upBand(cur);
      if (up === cur) return null;            /* 已顶到中央，无法再升 */
      /* 上移一级辖区后，职务名换成该层级的同档正职（市长→省长） */
      var chiefTitle = String(GOV_BAND[i][0].source).replace(/\^\(\?:常务\)\?副\?|\$/g, '');
      var PP = ST.svc.postpath;
      var BL = (ST.cfg.posts.GRADE_SPEC && ST.cfg.posts.GRADE_SPEC.BAND_LEAD) || {};
      var t = PP.titleAt(up, BL[up] || 0);
      return t ? (govOf(up, s.post || {}) + t) : null;
    }
    /* 党委正职（书记）：升一级辖区 */
    if (/书记$/.test(str)) {
      var b = (s.post && s.post.band) || 'county';
      return partyOrgOf(upBand(b), s) + '书记';
    }
    return null;
  }

  /* 改派到同级部门正职（2026-11-26 用户口径「改法A」）：撞唯一正职时，
   * 同级有几十条线部门，先换一条空部门当局长（同级平移、不越级）。确定性哈希在
   * **空闲**部门里选，同批不重复、同岗稳定不重掷。
   * 关键①：拼串走 govOf(band,s.post)+d+职务（与 postOf chief-gov 分支 285 行同格式），
   *   直接和 seen 里的完整串比对——之前用裸串比对格式对不上，已占部门被重复选中。
   * 关键②：过闸（postTitleOf）的 title 必须传**纯职务名**，不能传「部门+职务」完整串
   *   ——govCommitteeTitle 正则 ^(常务)?(副)?(?:局长|厅长|部长)$ 只认纯名，传完整串匹配
   *   失败（委员会局长改不成主任）。故先 postT('局长', d) 得纯名（委员会→主任），再拼。 */
  function freeDeptChief(name, band, s, seen) {
    var pool = deptPool(band) || [];
    var gov = govOf(band, s.post || {});
    function fullOf(d) {
      var t = postT('局长', d, s) || '局长';      /* 委员会部门→主任，其余→局长 */
      return gov + d + t;
    }
    var free = pool.filter(function (d) { return seen.indexOf(fullOf(d)) < 0; });
    if (!free.length) return '';
    return fullOf(free[hashStr(name + '|' + band + '|dept') % free.length]);
  }

  /* 同级换地名（2026-11-26 用户口径：部门也顶满就随机换个地名，不升辖区）：
   * 职务串前缀是本级辖区地名（如「随云市人民政府市长」），撞唯一正职且同级部门
   * 也全被占时，从本级地名池换一个空闲地名拼同职务（随云市…市长→潮阳市…市长），
   * 同级平移不越级。national 无上级地名池不换。确定性哈希选空闲地名。
   * 前缀格式：地名+GOV_NAME[band]+职务（与 govOf 72-75 行同口径），换名时用正则
   * 剥掉旧地名只留「人民政府市长」，避免出现「临江市随云市…」双地名。 */
  function swapPlace(name, band, oldPost, seen) {
    var N = ST.content.names, C = ST.cfg.posts;
    if (band === 'central' || !C.GOV_NAME) return '';
    var pool = band === 'province' ? N.prov : band === 'city' ? N.city
      : band === 'county' ? N.county : N.town;
    var gov = C.GOV_NAME[band] || '';
    if (!pool || !pool.length || !gov) return '';
    var str = String(oldPost || '');
    var cur = null;                            /* 现职务串里的本级地名 */
    pool.forEach(function (pl) { if (cur === null && str.indexOf(pl) >= 0) cur = pl; });
    if (!cur) return '';
    var tail = str.replace(cur, '');           /* 剥掉旧地名 →「人民政府市长」 */
    var free = pool.filter(function (pl) {
      return pl !== cur && seen.indexOf(pl + tail) < 0;
    });
    if (!free.length) return '';
    var nu = free[hashStr(name + '|' + band + '|place') % free.length];
    return nu + tail;                          /* 随云市人民政府市长→潮阳市人民政府市长 */
  }

  /* 档案页展示：姓名 / 职务 / 关系 / 是否在位。
   * 职务串按玩家**当前**职级现算并写回缓存——职位变动即时同步。 */
  PE.describe = function (s) {
    if (!s.people || !s.people.length) return [];
    var C = ST.cfg.posts;
    /* 先算一遍全部职务，供同位回避查重（目标是唯一的一顶帽子） */
    var raw = s.people.map(function (p) {
      p.rel = LEGACY_REL[p.rel] || p.rel;
      return { name: p.name, post: postOf(p, s), rel: p.rel, p: p };
    });
    var allPosts = raw.map(function (r) { return r.post; });
    /* 关系人职务互斥（2026-11-26 用户截图：人脉出三个「市人民政府市长」）：
     * 旧档多位关系人经 fitBand/GOV_BAND 现算后堆到同一顶**唯一正职帽**
     * （市长/省长/县长/书记…全区只能有一人）。按序扫描，同名唯一正职首个
     * 保留、后续撞车的升一级辖区重算（市长→省长），仍撞再升，最多两级。
     * 只动显示串，不改存档 off/role（升职同步机制不变）。 */
    var seen = [];
    return raw.map(function (r) {
      var p = r.p;
      /* 任何关系人与玩家完全同名都不合理（截图：书记/主任），不限「领导」关系。
       * 回避后的新目标也记入 allPosts，避免两位关系人都被改成同一顶帽子。 */
      var escaped = avoidSamePost(p, s, r.post, allPosts);
      if (escaped !== r.post) { r.post = escaped; allPosts.push(escaped); }
      /* 唯一正职互斥：政府正职（GOV_CHIEF 命中）或党委书记，全区只能一人 */
      var bare = String(r.post || '').replace(/.*人民政府|.*委员会/, '');
      var isUniq = (C.GOV_CHIEF && C.GOV_CHIEF.test(bare)) || /书记$/.test(bare);
      if (isUniq && seen.indexOf(r.post) >= 0) {
        /* 改法A + 同级换地名（2026-11-26 用户）：撞唯一正职时依次尝试——
         * ① 换同级**部门局长**（几十条线、同级平移不越级）；
         * ② 部门也全被占 → 同级**换地名**（随云市市长→潮阳市市长，不升辖区）；
         * ③ 两者都满（极端：小 band 部门/地名池小）→ 才沿辖区升一级（市长→省长）。
         * 辖区顶到中央只有一顶帽，放首选极易「顶到头没帽戴」；同级分流命中率高。 */
        var band = (s.post && s.post.band) || 'county';
        var bumped = freeDeptChief(p.name, band, s, seen);
        if (!bumped) bumped = swapPlace(p.name, band, r.post, seen);
        if (!bumped) {
          var up = r.post, guard = 0;
          while (guard++ < 2) {
            up = bumpBandPost(up, s);
            if (!up || seen.indexOf(up) < 0) { bumped = up || ''; break; }
          }
        }
        if (bumped && seen.indexOf(bumped) < 0) r.post = bumped;
        /* 部门/地名/辖区全占满（极端小池），保留原职务兜底 */
      }
      seen.push(r.post);
      p.post = r.post;                      /* 写回缓存，保持与旧逻辑一致 */
      p.label = REL_LABEL[r.rel] || p.label;
      return {
        name: r.name,
        post: r.post || '—',
        rel: p.label || r.rel,
        relKey: r.rel,
        alive: !!p.alive,
        fallen: p.fallen ? p.fallenYear : null
      };
    });
  };

  ST.svc = ST.svc || {};
  ST.svc.people = PE;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
