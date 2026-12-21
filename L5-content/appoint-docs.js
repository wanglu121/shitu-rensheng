/* =====================================================================
 * L5-content/appoint-docs.js  —— 任命与调动文件体系（3.6 / 3.6.2 / 3.6.3 / 3.6.6）
 *
 * 第二阶段拆线第三块（2026-12-11 用户拍板「任命文件也纳入」）：本模块整体
 * 属于「发文主体 + 拼装规则 + 字段模板」的文书语料，自 L2-services/appoint.js
 * 原样迁入内容层；L2-services/appoint.js 只留兼容外壳，仍按 ST.svc.appoint
 * 暴露给引擎/视图。行为逐字不变（回归 50/50 验收）。
 *
 * 玩家每一次官职变动，按「发文主体 + 拼装规则 + 字段模板」自动生成一序列
 * 正式任命文件，自上而下在「任免通知」框内呈阅（【文件一】…【文件四】）。
 * 全部架空机构；同一职位多套程序时按 委员会→民代会→政府→上级批准 组合。
 *
 * 六类发文主体与措辞红线（3.6.1 P0517）：
 *   A₀ 本级组委会·建议（只「建议/报请」，绝不「决定」）
 *   A₁ 上级委员会·决定（行政职务只「提名为…人选」）
 *   A₁′ 本级委员会·决定（委员会部门职务）
 *   B₁/B₂ 民代会·选举 / 民大常委会·决定任命（只写法定职务）
 *   C 政府·任免分工（「常务」只在此出现）
 *   D 上级批准
 *   P₁/P₂ 国家级选举/决定（正/副国家级专用，3.6.6）
 * ===================================================================== */
(function () {
  'use strict';

  var AP = {};

  /* 真实纪年（用户 2026-11-11）：唯一真源在 L0-config/calendar.js。
   * 入职第 1 年 = 2026 年 1 月；文书年份、届次、文号哈希全从这里取，
   * 不再各写一份 2026。老档无 baseYear → 回落 2026，读档年份不跳。 */
  var CAL = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.calendar) || null;
  AP.BASE_YEAR = CAL ? CAL.BASE_YEAR : 2026;
  AP.baseOf = function (s) { return CAL && CAL.baseOf ? CAL.baseOf(s) : AP.BASE_YEAR; };
  AP.yearOf = function (s) {
    if (CAL && CAL.yearOf) return CAL.yearOf(s);
    return AP.BASE_YEAR + ((s.date && s.date.y ? s.date.y : 1) - 1);
  };

  /* 发文主体元数据：简称 / 文号模板 / 章印
   * m15061 用户规则新增：E₁ 部门自任（内设处/科/股/司局），文号用「地+条线字」
   * m22947 按真实公文校准（联网取证）：
   *   · 公文文号不带「第」，格式为「机关代字〔年份〕序号号」（如 教任〔2025〕61号）；
   *   · 内部任免用「委任/组委会/组」代字，政府任免用「政任」，部委内设用「×组/×务」；
   *   · E₁ 政府口＝组委会（组委会）发文 →「×组」，委员会口＝部务会议 →「×务」。 */
  AP.BODY = {
    A0:  { name: '本级组委会·建议',      docNo: '{地}委组〔{y}〕{n}号', seal: '组委会（签章）' },
    A1:  { name: '上级委员会·决定',      docNo: '{上地}委任〔{y}〕{n}号',  seal: '委员会（印章）' },
    A1p: { name: '本级委员会·决定',      docNo: '{地}委任〔{y}〕{n}号',    seal: '委员会（印章）' },
    B1:  { name: '民代会·选举',          docNo: '{地}民大〔{y}〕{n}号',  seal: '民众代表大会' },
    B2:  { name: '民大常委会·决定任命', docNo: '{地}民大常〔{y}〕{n}号', seal: '民众代表大会常委会' },
    C:   { name: '政府·任免',            docNo: '{地}政任〔{y}〕{n}号',    seal: '行政首长（签章）' },
    D:   { name: '上级批准',             docNo: '{上地}民大常〔{y}〕{n}号', seal: '民众代表大会常委会' },
    E1:  { name: '部门·任免',            docNo: '{部}组〔{y}〕{n}号',      seal: '部门（印章）' },
    P1:  { name: '全国委员会·选举',      docNo: '委发〔{y}〕{n}号（选举公告）', seal: '全国委员会' },
    P2:  { name: '国家选举与决定',       docNo: '第{届}届全国民代会第{次}次会议公告', seal: '全国民众代表大会' },
    P2d: { name: '元首令·公布任免',      docNo: '元首令〔{y}〕{n}号', seal: '国家元首（签署）' }
  };

  /* ---------------- 地点与身份 ---------------- */
  function bandOf(s) { return (s.post && s.post.band) || 'county'; }
  /* 候选岗位可能换辖区（晋升到市/省），地名按候选 band 取，缺省回落到现任（m15060） */
  function bandOfC(s, c) { return (c && c.band) || bandOf(s); }

  /* 高配席（市委常委/副市长兼县委书记、省委常委/副省长兼市委书记）：
   * 候选 band 是上级层级，实质机关在下级辖区。文书必须按两顶职务分别
   * 行文——常委/副职归上级、书记归下级、民大主任归下级民代会，
   * 不能按 band 把人写成上级委员会书记/上级民大主任（错座假结论）。 */
  function highInfo(s, c) {
    if (!c || !c.highConfig) return null;
    var localBand = c.highConfig.localBand;
    var st = candState(s, c);
    var localPlace = AP.place(st, false, localBand);
    var upperPlace = AP.place(st, false, c.band);
    return { seat: c.highConfig.seat, localBand: localBand, upperBand: c.band,
      localPlace: localPlace, upperPlace: upperPlace,
      localCmt: cmtNameAt(localBand, localPlace),
      upperCmt: cmtNameAt(c.band, upperPlace),
      viceTitle: c.band === 'province' ? '副省长' : '副市长' };
  }
  /* 临江高配入局席：省委书记兼政议局委员（hats 带政议局委员） */
  function isLinjiangSeat(c) {
    return !!(c && c.band === 'province' && (c.lv || 0) >= 11 &&
      (c.hats || []).indexOf('政议局委员') >= 0);
  }

  /* 本级 / 上级 地名（按候选层级上推；bandOpt 可显式指定候选 band） */
  AP.place = function (s, up, bandOpt) {
    var p = s.post || {}, band = bandOpt || bandOf(s), self, upper;
    if (band === 'central') { self = '中央'; upper = '全国'; }
    else if (band === 'province') { self = p.prov || '本省'; upper = '中央'; }
    else if (band === 'city') { self = p.city || '本市'; upper = p.prov || '上级'; }
    else if (band === 'county') { self = p.county || '本县'; upper = p.city || '上级'; }
    else { self = p.town || '本镇'; upper = p.county || '上级'; }
    return up ? upper : self;
  };

  /* 部门全称（用户 m20348）：文书中不能出现「市发展改革委员会」这种双市字样，
   * 一律写成「随云市发展改革委员会」。 */
  AP.deptFull = function (s, name, band) {
    var PP = ST.svc.postpath;
    if (!PP || !PP.deptFull) return name || '';
    var b = band || bandOf(s);
    var p = (s && s.post) || {};
    return PP.deptFull({ post: p, seed: s.seed }, name, b,
      b === 'province' ? p.prov : b === 'city' ? p.city : b === 'county' ? p.county : p.town);
  };

  /* 发文机关全称（红头抬头）。m15061：中央级 C=政务院、B₁/B₂=全国民代会/民大常委会、
   * A1p=中央委员会；E₁=部门本身（内设处科室自任）。 */
  AP.orgName = function (s, type, c) {
    var band = bandOfC(s, c);
    var cs = candState(s, c);
    var self = AP.place(cs, false, band), upper = AP.place(cs, true, band);
    var hiOrg = highInfo(s, c);
    if (hiOrg && type === 'B1') return hiOrg.localPlace + '民众代表大会';
    if (hiOrg && type === 'B2') return hiOrg.upperPlace + '民大常委会';
    var central = band === 'central';
    var C = ST.cfg && ST.cfg.posts;
    if (C && C.centralPost && C.centralPost(c) && (type === 'A1' || type === 'P1'))
      return '中央委员会';
    var dept = AP.deptFull(s, (c && c.deptName) || (s.post && s.post.deptName) || '本机关', band) || '本机关';
    switch (type) {
      case 'A0':  return self + '组委会';   /* 3.6 文件 A₀ = 本级组委会·建议（文号〔…〕委组〔…〕），此处不动 */
      case 'A1': {
        var upBand = (band === 'city') ? 'province' : (band === 'county') ? 'city' : (band === 'town') ? 'county' : 'central';
        return cmtNameAt(upBand, upper);
      }
      case 'A1p': return central ? '委员会中央' : cmtNameAt(band, self);
      case 'B1':  return central ? '全国民众代表大会' : self + '民众代表大会';
      case 'B2':  return central ? '全国民大常委会' : self + '民大常委会';
      case 'C':   return central ? '政务院' : self + '人民政府';
      /* m23090：检察长选出后的「批准」由上一级民大常委会作出——
       * 省级与中央层的批准机关都是全国民大常委会（「最高人民检察院检察长提请」） */
      case 'D':   return (central || band === 'province') ? '全国民大常委会' : upper + '民大常委会';
      case 'E1': {
        /* 非领导职级：地方层由本级委员会组织部行文任命职级（rankApprover）。 */
        var apprOrg = isRankOnly(c) ? rankApprover(s, c, band) : null;
        if (apprOrg) return apprOrg.org;
        /* 公安/法院/检察院内部职务：发文机关是本系统机关（公安厅/公安局/人民法院…），
         * 不是完整内设单位名（如「河西省公安厅禁毒总队一支队」），也不是人民政府。 */
        var syE = postSys(c);
        /* 内设/下属单位（支队/大队/中队/派出所）的干部，由**直接上级单位**发文：
         * 副支队长 → ××总队；总队长/科长 → 本机关（m24009）。 */
        if (syE === 'police' && isUnitPost(c)) return innerParent(s, c, band);
        if (syE === 'police' || syE === 'court' || syE === 'procuratorate') {
          var PoE = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
          var organE = PoE && PoE.sysOrgan ? PoE.sysOrgan(syE, band) : null;
          if (organE) return AP.deptFull(s, organE, band);
        }
        return dept;
      }
      case 'P1':  return postSys(c) === 'disc' ? '委员会中央' : '全国委员会';
      case 'P2':  return '全国民众代表大会';
      case 'P2d': return '国家元首';
      default:    return self + '委员会';
    }
  };

  /* 组织部身份：是否进组委会 / 是否进委员会常委会（3.6.4 P0531）
   * 组委会席位统一由 L0-config/posts.js 的 P.boardSeat 判（依据《组委会工作条例》
   * 第十四条 + 用户 m20849）：正职主任 / 常务副主任 / 其余副职委员 / 内设机构
   * 正副职无席位 / 委员会系统部门不设组委会。
   * 委员会常委会：公安、法院、检察院正副职不进（3.3.7）；监察院与纪律委员会合署，
   * 其正职按常委担任。 */
  function orgMembership(s, c) {
    var kind = c.kind;
    var sys = postSys(c);
    var P = (ST.cfg && ST.cfg.posts) || null;
    if (c.highConfig) {
      /* 常委高配进上级常委会；副职高配（副市长兼县委书记）不进上级常委会 */
      return { board: false, committee: c.highConfig.seat === 'standing', seat: null };
    }
    var centralPost = P && P.centralPost && P.centralPost(c);
    if (centralPost) {
      var boardName = centralPost.boards[0] || '';
      return { board:!!boardName, committee:centralPost.standing,
        seat:boardName ? (boardName.slice(-2) === '书记' ? '主任' : '委员') : null };
    }
    var seat = P && P.boardSeat
      ? P.boardSeat({
        kind: kind, title: c.title, band: c.band, sys: sys,
        deptName: c.deptName || '', org: c.org || null
      })
      : (kind === 'chief' || kind === 'exec' || kind === 'deputy');
    var board = !!seat;
    /* 常委会（党委常委会）身份按现实收窄：只有**党委正副职**、**政府正副职**
     * 与纪委书记进常委会。政府组成部门正职（局长/厅长）不进常委会——过去
     * 一律给「任××县委常委」，属于越身份（3.6.4 身份规则）。
     * 公安、法院、检察院、监察院、民代会、政议局、群团均不进。 */
    var bareT = String(c.title || '').replace(/^常务/, '');
    var isGovLead = !!(P && P.CHIEF && P.CHIEF.test(bareT));
    /* 委员会常委会身份（2026-11-13 体系重构）：党委正副职（书记/副书记）、党委常委
     * 兼任部门的正职（组织/宣传/统战/政法委员会、县区/乡镇党委办、市省党委秘书长）、
     * 纪委书记、政府正职与常务副职进常委会；党委部门常务副职（常务副部长/常务副主任）
     * 由高配部长兼任、本身不进常委会。 */
    var isPartySec = (sys === 'party') && /^(副)?书记$/.test(bareT);
    var isPartyStandingChief = (sys === 'party') && (kind === 'chief') && isStandingDept(c);
    var isGovLeader = (sys === 'gov') && isGovLead && (kind === 'chief' || kind === 'exec');
    /* 常委副县长/常委副市长（用户 2026-11-17：政府一般有 2-3 人入常——正职、
     * 常务副、分管重要领域的副职）：以常委身份任职的政府副职（候选/岗位带
     * standing 标记）进常委会，与 PP.roles 的显示口径一致。 */
    var isGovCmtDeputy = (sys === 'gov') && (kind === 'deputy') && !!(c.standing || c.cmt);
    var committee = isPartySec || isPartyStandingChief || (sys === 'disc' && kind === 'chief') || isGovLeader || isGovCmtDeputy;
    return { board: board, committee: committee, seat: seat };
  }
  AP.orgMembership = orgMembership;

  /* ---- 同级重用/调任的旧职参照（2026-11-14 用户补充场景） ----
   * offers.apply 把旧岗快照挂在 c.prev 上，任命文书据此区分三类情形：
   *  · 同机关同职务（samePostAsPrev）：进班子重用（副市长→市委常委兼副市长），
   *    职务已在任、人大任命仍有效——不重复提名/表决，只发上级批准进常委会一份；
   *  · 跨地区调任（crossRegion）：人未到任，新辖区党委无从「研究决定」，
   *    常委与政府党组（组委会）职务由上级党委会议直接决定发文；
   *  · 已有身份不重复写（省委副书记升省长，A₁ 不再写「任省委副书记」）。 */
  function samePostAsPrev(c) {
    if (!c || !c.prev) return false;
    var p = c.prev;
    return p.title === c.title && (p.deptName || '') === (c.deptName || '') &&
      (p.band || '') === (c.band || '');
  }
  function crossRegion(c, s) {
    if (!c || !c.prev) return false;
    var p = c.prev, np = (s && s.post) || {};
    return (p.band || '') !== (np.band || '') || (p.prov || '') !== (np.prov || '') ||
      (p.city || '') !== (np.city || '') || (p.county || '') !== (np.county || '') ||
      (p.town || '') !== (np.town || '');
  }
  /* 旧职带来的委员会常委会帽子（如「江南省委副书记」），供 A₁ 去重 */
  function prevCmtHat(c) {
    if (!c || !c.prev) return '';
    var pv = c.prev;
    if (!orgMembership(null, pv).committee) return '';
    var band = pv.band || 'county';
    var selfP = AP.place({ post: pv }, false, band);
    var t = String(pv.title || '').replace(/^常务/, '');
    var role;
    if (postSys(pv) === 'party' && /^(副)?书记$/.test(t)) role = t.charAt(0) === '副' ? '副书记' : '书记';
    else role = cmtRole(pv);
    return cmtNameAt(band, selfP) + role;
  }

  /* 组委会职务名（席位名直接来自 P.boardSeat，避免两处口径不一致） */
  function boardRole(c) {
    var P = (ST.cfg && ST.cfg.posts) || null;
    if (P && P.boardSeat) {
      var seat = P.boardSeat({
        kind: c.kind, title: c.title, band: c.band, sys: c.sys || 'gov',
        deptName: c.deptName || (c.org && c.org.top) || ''
      });
      if (seat) return seat;
    }
    if (c.kind === 'chief') return '主任';
    if (c.kind === 'exec') return '常务副主任';
    return '委员';
  }

  /* 法定职务（B₁/B₂ 只写法定职务，不写「常务」） */
  function legalTitle(c) {
    var t = (c.title || '').replace(/^常务/, '').replace(/（兼）$/, '');
    /* 职位名本身带机关名（「法院院长」「检察院副检察长」「监察院院长」）时，
     * 文书前缀已经写了机关全称，必须去重——否则出现「××人民法院法院院长」。 */
    t = t.replace(/^(人民法院|法院)/, '').replace(/^(人民检察院|检察院)/, '').replace(/^(监察院|监察委员会)/, '');
    if (!t) t = (c.title || '').replace(/^常务/, '');
    /* 纪委岗位：通用职称（副厅长/副局长…）在文书里改写成纪委建制称谓
     * （书记／副书记／常委／室主任），否则会写出「纪律检查委员会副厅长」这种
     * 现实中不存在的职务（m24110）。已写明纪委称谓的不动。 */
    if (isDisc(c)) {
      var Pd = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
      var mapped = (Pd && Pd.disciplineTitle) ? Pd.disciplineTitle(c) : null;
      if (mapped) return mapped;
    }
    /* 其它系统的通用职称改写：职级表给的是政府职称（局长/副局长/厅长…），
     * 落在党委／民代会／政议局／法检监／群团岗位上要换成该系统真实称谓
     * （县委组织部局长→部长、民大常委会局长→主任、法院局长→院长）。
     * 只改**文书用名**，不改游戏内显示与存档。 */
    var Pm = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    /* 政府秘书长/办公室主任（2026-11-14）：职务名自带层级字（「市政府秘书长」），
     * 文书的机关全称由 postName/dept 拼（随云市人民政府），这里只保留岗位词，
     * 避免拼出「随云市人民政府市政府秘书长」这类重复。
     * 合并岗（2026-11-14 用户裁定「秘书长兼办公室主任不拆开」）：保留完整
     * 兼职串「秘书长兼办公室主任」，只去层级/政府前缀。 */
    if (Pm && Pm.isGovSecretary && Pm.isGovSecretary({ title: t, band: c.band })) {
      if (/兼/.test(t)) return t.replace(/^(?:省|市|县)?(?:政府)?/, '');
      var mSec = /(?:省|市|县)?(?:政府)?(秘书长|办公室主任)$/.exec(t);
      if (mSec) return mSec[1];
    }
    var sysMapped = (Pm && Pm.postTitleOf) ? Pm.postTitleOf(c) : null;
    if (sysMapped) return sysMapped;
    return t;
  }

  /* 法检机关名：中央层是「最高人民法院／最高人民检察院」，不带辖区前缀 */
  function legalOrgan(self, central, sys) {
    if (sys === 'court') return central ? '最高人民法院' : self + '人民法院';
    if (sys === 'procuratorate') return central ? '最高人民检察院' : self + '人民检察院';
    if (sys === 'supervisory') return central ? '国家监察院' : self + '监察院';
    return self;
  }

  /* 法检岗位的全称（m23090）：文书中不能只写「××县副检察长」，要写
   * 「××县人民检察院副检察长」；检察长的正职名按现实写作「检察长」。 */
  function legalPostName(self, c, central) {
    var sys = postSys(c), t = legalTitle(c);
    var organ = legalOrgan(self, central, sys);
    /* 党委／人大：机关本身没有公检法那样的法定简称，必须写机关全称——
     * 党委用「××县委组织部」，人大用「××县民大常委会」（只写辖区名会成「随云县主任」）。 */
    if (sys === 'peoplecongress') {
      /* 专门委员会／工作委员会领导（民众代表大会农业农村委员会、法制工作委员会主任）：
       * 任职机关就是委员会本身，文书要写机关全称；只有常委会序列（民大常委会主任/副主任）
       * 才用「民大常委会」短称——此前一律拼「self+民大常委会+t」，等于把
       * 「云中市民众代表大会农业农村委员会主任」的任职机关整个换成了常委会
       * （2026-11-09 用户手搓三案测试发现）。 */
      var dpc = String((c && c.deptName) || '');
      if (dpc && dpc.indexOf('常委会') < 0 && /委员会$/.test(dpc)) return dpc + t;
      return self + '民大常委会' + t;
    }
    if (sys === 'party') return orgTitle(partyOrgan({ post: c }, c, (c && c.band) || 'county', self), t);
    if (sys === 'court') {
      var isChief = /院长/.test(t) && !/副/.test(t);
      return organ + (isChief ? '院长' : t);
    }
    if (sys === 'procuratorate') {
      if (/^副?检察长$/.test(t) || /^检察院长$/.test(t)) {
        return organ + (/^副/.test(t) ? '副检察长' : '检察长');
      }
      return organ + t;
    }
    return organ + t;
  }

  /* 提请人（现实口径）：政府组成人员由本级政府正职提请民大常委会决定任命；
   * 法院/检察院的审判、检察人员由本院院长／检察长提请任免。 */
  /* 中央层级的行文辖区名是「全国」（「中央」只用于发文机关如中央委员会） */
  function pkPlace(self, central) { return central ? '全国' : self; }

  function petitionerOf(self, band, c) {
    var central = band === 'central';
    var sys = postSys(c);
    if (sys === 'court') return legalOrgan(self, central, sys) + '院长';
    if (sys === 'procuratorate') return legalOrgan(self, central, sys) + '检察长';
    if (sys === 'supervisory') return legalOrgan(self, central, sys) + '院长';
    /* 民大常委会工作机构负责人（法制工作委员会主任等）：由主任会议提请常委会任免，
     * 不是政府正职提名——此前统一落到「××人民政府市长」，把人大机关干部写成
     * 政府提名，程序主体不对（2026-11-09 用户测试发现）。 */
    if (sys === 'peoplecongress') {
      return (central ? '全国' : self) + '民大常委会主任会议';
    }
    /* 中央层提请人是「政务院总理」，不是现实专名「中央人民政府总理」
     * （架空命名红线：现实机构全称不得写入游戏文本）。 */
    if (central) {
      var Pn = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
      return ((Pn && Pn.GOV_NAME && Pn.GOV_NAME.central) || '政务院') + '总理';
    }
    var chief = band === 'province' ? '省长'
      : band === 'city' ? '市长' : band === 'county' ? '县长' : '镇长';
    return self + '人民政府' + chief;
  }

  /* 职级名 */
  /* 委员会身份（用户 m23458）：地方＝××省委/市委/县委/镇委员会；中央＝委员会中央。
   * 常委会身份：政府主官＝副书记（3.3.2 兼任），其余进班子的＝常委。 */
  function cmtNameAt(band, place) {
    if (band === 'central') return '委员会中央';
    var bare = String(place || '').replace(/(省|市|县|区|镇|乡)$/, '');
    var map0 = { province: '省委', city: '市委', county: '县委', town: '镇委员会' };
    return (bare || '本') + (map0[band] || '县委');
  }

  /* 党委机关全称：「××县委组织部」「××市委办公厅」——
   * 部门库里只存「组织部」「委员会办公厅」，直接拼辖区会成「随云县组织部」
   * （县里没有「县组织部」，只有「县委组织部」），故统一用党委名打头。 */
  function partyOrgan(s, c, band, self) {
    var raw = String((c && c.deptName) || (s.post && s.post.deptName) || '');
    var bare = raw;
    ['prov', 'city', 'county', 'town'].forEach(function (k) {
      var v = s.post && s.post[k];
      if (v && bare.indexOf(v) === 0) bare = bare.slice(v.length);
    });
    bare = bare.replace(/^(省|市|县|区|镇)/, '');
    /* 部门名里已带党委前缀的（「县委组织部」→ 剥剩「组织部」）要再去掉「委员会/委」，
     * 否则会拼出「随云县委委组织部」。 */
    if (/^委员会/.test(bare)) bare = bare.replace(/^委员会/, '');
    else if (/^委(?!员)/.test(bare)) bare = bare.replace(/^委/, '');
    /* 中央层：cmtNameAt 已是「委员会中央」，部门短名又带「中央」（中央办公室），
     * 不去重会拼成「委员会中央中央办公室」。 */
    if (band === 'central' && /^中央/.test(bare)) bare = bare.slice(2);
    if (!bare) return cmtNameAt(band, self);
    return cmtNameAt(band, self) + bare;
  }

  /* 党委工作部门中由**党委常委**兼任正职的条线（组织、宣传、统战、政法）：
   * 只有这几家的正职要上级党委批准进常委会，其余部门（办公厅、政研室、网信办）
   * 的正职由本级党委直接任免，一份文件即可。 */
  function isStandingDept(c) {
    var d = String((c && c.deptName) || (c && c.org && (c.org.top || c.org.deptName)) || '');
    var P0 = (ST.cfg && ST.cfg.posts) || null;
    /* 秘书长本人入常（市/省/中央，partyDeptStanding 的 /秘书长/ 分支口径）：
     * 秘书长岗位的机关是办公厅，而办公厅主任不入常（2026-11-14 裁定）——
     * 判定必须按岗位名（秘书长）而不是机关名（办公厅），否则市委秘书长
     * 被判成不入常，重用池按未入常口径出普通副职（2026-12-09 用户实测）。 */
    var tSd = String((c && c.title) || '').replace(/^常务/, '');
    if (tSd === '秘书长') {
      var bSd = (c && c.band) || 'county';
      return bSd === 'city' || bSd === 'province' || bSd === 'central';
    }
    if (!P0 || !P0.isStandingPartyDept) return /组织部|宣传部|统战部|统一战线工作部|政法部|政法委员会/.test(d);
    return P0.isStandingPartyDept(d, (c && c.band) || 'county');
  }
  /* 上级党委名（「潮阳市委」而不是「潮阳市委员会」）：先把层级跳到上一级再取名 */
  function upCmtName(band, upper, central) {
    if (central) return '委员会中央';
    var up = { province: 'central', city: 'province', county: 'city', town: 'county' }[band] || 'central';
    return cmtNameAt(up, upper);
  }
  /* 上级党委的行文表述：中央一级不写「常委会」（「委员会中央会议」），
   * 地方一级写「××市委常委会会议」。省级的上级就是中央，故也要排除。 */
  function upCmtTxt(band, upper, central) {
    var nm = upCmtName(band, upper, central);
    return (central || band === 'province') ? nm : (nm + '常委会');
  }

  function cmtOrg(s) {
    var p = (s && s.post) || {}, band = p.band || 'county';
    if (band === 'central') return '委员会中央';
    var place = (band === 'province') ? p.prov : (band === 'city') ? p.city
      : (band === 'county') ? p.county : p.town;
    var bare = String(place || '').replace(/(省|市|县|区|镇|乡)$/, '');
    var map0 = { province: '省委', city: '市委', county: '县委', town: '镇委员会' };
    return (bare || '本') + (map0[band] || '县委');
  }
  function cmtRole(c) {
    var P = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    var t = (c && c.title) || '';
    if (P && P.GOV_CHIEF && P.GOV_CHIEF.test(t)) return '副书记';
    return '常委';
  }

  /* 文书里标注的职级＝**岗位建制职级**，不是「这个人原来的职级」（m24009）。
   * 内设/下属单位岗位（支队长/副支队长/科长/处长…）按建制套算：
   *   支队＝科级 ⇒ 支队长正科、副支队长副科；
   * 其它岗位仍取岗位职级 c.lv。 */
  function rankName(c) {
    var R = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.ranks) ? ST.cfg.ranks : null;
    if (!R || !R.byLv) return '';
    var PoR = (ST.cfg && ST.cfg.posts) || null;
    var seat = PoR && PoR.listedPost && PoR.listedPost(c);
    var grade = seat ? seat.lv : null;
    if (grade == null && PoR && PoR.innerGrade && PoR.isInnerUnit && PoR.isInnerUnit(c))
      grade = PoR.innerGrade(c);
    /* 纪委岗位按建制套算职级（省纪委副书记＝正厅级），不沿用调用方传入的 lv（m24110） */
    if (grade == null && PoR && PoR.disciplineGrade) grade = PoR.disciplineGrade(c);
    /* 党委／民代会／政议局／监察院／群团按各自建制套算（县委组织部部长＝副处级、
     * 县民大常委会主任＝正处级、县总工会主席＝副处级），不沿用玩家原职级。 */
    if (grade == null && PoR && PoR.sysGrade) grade = PoR.sysGrade(c);
    var r = R.byLv(grade == null ? c.lv : grade);
    return r ? r.name : '';
  }

  /* 机关名 + 法定职务名拼接：职务名已被机关名尾部包含时不再拼一次。
   * 例：sysPosts 的党委秘书长 dept 为「市委秘书长」，职务名本身也叫「秘书长」，
   * 直接拼会成「潮阳市委秘书长秘书长」（审计 DUPWORD）。只去**整词**重复——
   * org 恰以 title 结尾才去重，单字尾（局/部/委＋局长/部长）不会误伤。 */
  function orgTitle(org, title) {
    org = String(org || ''); title = String(title || '');
    if (!title || org.slice(-title.length) === title) return org;
    /* 机关尾部词与职务名开头重复（2026-11-22：「潮阳市委办公厅」＋
     * 「办公厅主任」→「…办公厅办公厅主任」）。剥掉职务名里重复的机关词，
     * 保留一个。复合岗「副秘书长兼办公厅主任」的机关词在「兼」后，
     * 也要就地剥一次。 */
    var tailM = /(办公室|办公厅)$/.exec(org);
    if (tailM) {
      var w = tailM[1];
      if (title.indexOf(w) === 0) title = title.slice(w.length);
      else {
        var afterJian = new RegExp('(兼)' + w + '(?=主任$)');
        if (afterJian.test(title)) title = title.replace(afterJian, '$1');
      }
    }
    return org + title;
  }

  /* 部门全名 + 职务名拼接前的「机关词去重」（2026-11-14 考题校准）：
   *  · 职务名已含机关全称（「政务院秘书长」「公安部部长」）时直接用职务名，
   *    否则成「政务院政务院秘书长」；
   *  · 部门全名以多字尾「办公室／办公厅」结尾、职务名又以同一词开头
   *    （东岭市人民政府办公室＋办公室主任）时剥去重复词，否则成
   *    「办公室办公室主任」叠词病句；
   *  · 部门全名含「人民政府」时，职务名前缀「市政府／县政府／省政府」
   *    与之同义重复（东岭市人民政府＋市政府副秘书长），剥去该前缀，
   *    否则成「人民政府市政府副秘书长」病句。
   * 只处理多字机关词；单字尾（局/部/委）绝不能去重，否则「局长」会被削成「长」。 */
  function joinDeptLegal(d, t) {
    d = String(d || ''); t = String(t || '');
    if (t.indexOf(d) === 0) return t;
    if (/人民政府/.test(d)) {
      var mGov = /^(?:政务院|人民政府|[省市区县乡镇盟]政府|政府)/.exec(t);
      if (mGov) t = t.slice(mGov[0].length) || t;
    }
    var tailM = /(办公室|办公厅)$/.exec(d);
    if (tailM && t.indexOf(tailM[1]) === 0) t = t.slice(tailM[1].length) || t;
    return orgTitle(d, t);
  }

  /* 部门全名 + 职务名：公安系统职务名（公安局局长／公安厅厅长）已含机关字，
   * 与部门全名（随云县公安局／江南省公安厅）尾部机关重复，须去掉职务名里
   * 重复的「公安＋机关」前缀，否则会出现「随云县公安局公安局局长」这种硬伤。 */
  function postName(st, c, band) {
    var d = AP.deptFull(st, (c && c.deptName) || (st.post && st.post.deptName) || '本机关', band) || '本机关';
    var t = legalTitle(c);
    /* 复合职务（「副县长兼公安局局长」）本身已含层级与机关，不能再拼部门全名，
     * 否则成「随云县公安局副县长兼公安局局长」这类把机关塞进副县长前面的病句。
     * 只补辖区名 → 「随云县副县长兼公安局局长」。
     * 例外：政府合并岗「秘书长兼办公室主任」（2026-11-14 用户裁定）是本级政府
     * 的一个建制岗，走常规「部门全名＋职务名」拼接 → 「东岭市人民政府秘书长兼
     * 办公室主任」；不能落进这里写成「东岭市秘书长兼办公室主任」。 */
    var PoN = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    var isGovSecT = !!(PoN && PoN.isGovSecretary &&
      PoN.isGovSecretary({ title: (c && c.title) || '', band: (c && c.band) || band }));
    if (/兼/.test(t) && !isGovSecT) return (AP.place(st, false, band) || '') + t;
    if (postSys(c) === 'police') {
      /* 「公安部部长」这类职务名自带机关全称，别拼成「公安部公安部部长」。 */
      var m = /^(公安(?:部|厅|局)?)/.exec(t);
      if (m && m[0] && d.indexOf(m[0]) === d.length - m[0].length) t = t.slice(m[0].length);
    }
    return joinDeptLegal(d, t);
  }

  /* 内设/下属单位（总队/支队/大队/中队/派出所）：不是本机关领导班子，干部由
   * 本单位或**直接上级单位**任免（m24009）。 */
  function isUnitPost(c) {
    var t = String((c && c.title) || '');
    var mid = String((c && c.org && c.org.mid) || '');
    var dept = String((c && c.deptName) || '');
    return /总队|支队|大队|中队|派出所/.test(t) ||
      /总队|支队|大队|中队/.test(mid) || /总队|支队|大队|中队/.test(dept);
  }

  /* 纪律检查委员会（纪委）：党的纪律监督专责机关，与监察院合署一体履职（m24110）。
   * 不走政府任免、不进人大、不设党组——见 L0-config/posts.js 的 P.isDiscipline 注释。 */
  function isDisc(c) {
    var Pd = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    return !!(Pd && Pd.isDiscipline && Pd.isDiscipline(c || {}));
  }

  /* 纪委机关全称：部门名已写「××纪律检查委员会」的照用；只写「纪委」「纪律委员会」
   * 或裸「纪律检查委员会」的，补成「××纪律检查委员会」。 */
  function discOrgan(s, c, band) {
    var raw = String((c && c.deptName) || (c && c.org && (c.org.top || c.org.deptName))
      || (s.post && s.post.deptName) || '纪律检查委员会');
    var d = AP.deptFull(s, raw, band) || raw;
    if (/纪律委员会$/.test(d)) return d.replace(/纪律委员会$/, '纪律检查委员会');
    if (/纪委$/.test(d)) return d.replace(/纪委$/, '纪律检查委员会');
    if (/纪律检查委员会$/.test(d)) return d;
    return d + '纪律检查委员会';
  }

  /* 直接上级单位全称：副支队长（支队归总队管）→「××省公安厅禁毒总队」；
   * 总队长/科长/处长（本单位即本机关内设）→ 本机关。 */
  function innerParent(s, c, band) {
    var dept = AP.deptFull(s, (c && c.deptName) || (s.post && s.post.deptName) || '', band) || '本机关';
    var mid = String((c && c.org && c.org.mid) || '');
    var t = String((c && c.title) || '');
    var chain = mid.match(/[^]*?(?:总队|支队|大队|中队)/g) || [];
    var want = /支队/.test(t) ? '支队' : /总队/.test(t) ? '总队'
      : /大队/.test(t) ? '大队' : /中队/.test(t) ? '中队' : '';
    var idx = -1, i;
    for (i = 0; i < chain.length; i++) if (want && chain[i].slice(-2) === want) idx = i;
    /* 只写「队长/支队长」未点明建制时，按最内层单位算（副队长＝副支队长） */
    if (!want && /队长$/.test(t) && chain.length) idx = chain.length - 1;
    var before = (idx >= 0) ? chain.slice(0, idx) : chain;
    return dept + before.join('');
  }

  /* 内设单位的会议口径：机关内设/下属单位**没有党组（组委会）**，
   * 其干部任免用行政领导会议（队务会/局务会/厅务会）研究决定（m24009）。 */
  function adminMeeting(org) {
    var o = String(org || '');
    if (/派出所|总队|支队|大队|中队/.test(o)) return '队务会';
    if (/公安局$/.test(o)) return '局务会';
    if (/公安厅$/.test(o)) return '厅务会';
    return '组委会';
  }

  /* 委员会（党委）口机关的行政领导会议名：按机关全称尾字取
   * （组织部→部务会议、办公厅→厅务会议、老干部局→局务会议、
   *  政策研究室→室务会议……），此前一律「部务会议」，会出现
   *  「××政策研究局部务会议」这类机关与会议名对不上的拼接（2026-11-09）。 */
  function meetOf(org) {
    var o = String(org || '');
    if (/厅$/.test(o)) return '厅务会议';
    if (/局$/.test(o)) return '局务会议';
    if (/室$/.test(o)) return '室务会议';
    if (/委$/.test(o)) return '委务会议';
    if (/办$/.test(o)) return '办务会议';
    return '部务会议';
  }

  /* ---------------- 文号（确定性） ---------------- */
  function hash32(str) {
    var h = 2166136261 >>> 0, i, ch;
    for (i = 0; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h ^= ch;
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }

  /* 文号机关代字：去掉行政后缀（望江县 → 望江、临水市 → 临水、澄江镇 → 澄江） */
  function shortPlace(p) { return String(p || '').replace(/(镇|县|市|省)$/, '') || p; }

  /* 部门文号代字（E₁ 部门自任）：剥掉辖区前缀与机构后缀（望江县教体局 → 望江教体） */
  /* 党委口机关的现实代字（中组部「组通字」、省委政研室「×研」）：
   * 按机关尾名映射单字代字；此前「委员会组织部老干部局」被整个剥进文号，
   * 出来「汉东委员会组织部老干部任〔年〕n号」这种长串不成体（2026-11-09）。 */
  var PARTY_CODE = [
    ['组织部', '组'], ['宣传部', '宣'], ['统一战线工作部', '统'], ['统战部', '统'],
    ['政法委员会', '政'], ['政法部', '政'], ['办公厅', '厅'], ['办公室', '办'],
    ['政策研究室', '研'], ['研究室', '研'], ['老干部局', '老干'], ['网信办', '网']
  ];
  /* ---- 非领导职级（科员／主任科员）的审批行文主体 ----
   * 现实：地方层由本级委员会组织部部务会议研究审批、组织部行文任命职级
   *   （《公务员职务与职级并行规定》第 20 条授权省级细化；陵川县、绿春县方案）；
   *   中央层按该条第 20 条前半段，由本机关党组（党委）及组织人事部门审批、
   *   本机关行文，故返回 null 走原来的「本机关自任」。
   * 本作：组织部是委员会下设工作部门（P.PARTY_DEPT／PARTY_DEPTS／org 线），
   *   不是外部系统；会议名沿用本作「部务会议」，文号代字沿用 PARTY_CODE 的「组」。 */
  function rankApprover(s, c, band) {
    /* 免职／辞退／处分是「解除任用关系」，不是职级晋升，仍由本机关行文。
     * dismissPack 在 st 上打标，避免 orgName / docNo / body 三处误判。 */
    if (s && s._dismissPack) return null;
    var b = band || bandOfC(s, c);
    if (b === 'central') return null;
    var Po = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    if (!Po || !Po.partyDeptLabel) return null;
    /* 乡镇不设组织部：乡镇机关公务员的职级由县级组织部门管理，
     * 否则会拼出「澄江镇委员会组织部」这种不存在的机关。 */
    var orgBand = (b === 'town') ? 'county' : b;
    var label = Po.partyDeptLabel(orgBand, '组织部');       /* 县委组织部／市委组织部 */
    var org = AP.deptFull(s, label, orgBand) || label;      /* 望江县委组织部 */
    return { org: org, meet: '部务会议', code: shortPlace(AP.place(s, false, orgBand)) + '组' };
  }
  function isRankOnly(c) { return !!(c && (c.kind === 'staff' || c.kind === 'clerk')); }

  function deptCode(s, c) {
    /* 非领导职级（职级晋升通知）由组织部行文，代字用「×组」，
     * 不是任职机关的「×财政」「×教育」。 */
    var apprCode = isRankOnly(c) ? rankApprover(s, c) : null;
    if (apprCode) return apprCode.code;
    var syD = postSys(c);
    var dept;
    /* 纪委：文号代字用「×纪」（现实如「北原纪〔2026〕n号」），不用党组「组」字 */
    if (isDisc(c)) return shortPlace(AP.place(s, false, bandOfC(s, c))) + '纪';
    if (syD === 'police' || syD === 'court' || syD === 'procuratorate') {
      /* 公安/法检内部职务：代字用本系统机关名（公安厅），不是完整内设单位名 */
      var PoD = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
      dept = (PoD && PoD.sysOrgan) ? PoD.sysOrgan(syD, bandOfC(s, c)) : String((c && c.deptName) || (s.post && s.post.deptName) || '');
    } else {
      dept = String((c && c.deptName) || (s.post && s.post.deptName) || '');
    }
    ['prov', 'city', 'county', 'town'].forEach(function (k) {
      var v = s.post && s.post[k];
      if (v && dept.indexOf(v) === 0) dept = dept.slice(v.length);
    });
    /* 党委口：先按机关尾名查单字代字表 */
    if (syD === 'party') {
      for (var pi = 0; pi < PARTY_CODE.length; pi++) {
        var pk = PARTY_CODE[pi][0];
        if (dept.slice(-pk.length) === pk) {
          return shortPlace(AP.place(s, false, bandOfC(s, c))) + PARTY_CODE[pi][1];
        }
      }
    }
    var core = dept.replace(/^(人民)?政府$/, '').replace(/(委员会|办公室)$/g, '')
      .replace(/(局|厅|部|署|委|院|办)$/, '');
    if (!core) core = '政';
    return shortPlace(AP.place(s, false, bandOfC(s, c))) + core;
  }

  function docNo(s, type, seq, c, salt) {
    var m = AP.BODY[type] || AP.BODY.A1;
    var y = AP.yearOf(s);
    var mm = (s.date && s.date.m) || 1;
    /* salt：任免共用同一代字序列（现实里「×政任〔年〕n号」既发任职也发免职），
     * 但同一机关的两份文件序号不能撞——免职文书加盐进哈希，序号独立取值。 */
    var h = hash32([s.seed || 0, type, y, mm, seq, s.stats && s.stats.appointSeq || 0, salt || ''].join('|'));
    var n = 1 + (h % 68);
    var jie = (AP.yearOf(s) - AP.baseOf(s)) % 5 + 1;
    var ci = (mm % 4) + 1;
    var tpl = m.docNo;
    /* E₁ 的代字按系统分口（m22947 联网校准）：政府口＝组委会（组委会）→「×组」，
     * 委员会口＝部务会议 →「×务」。这样文号与发文机关口径一致。 */
    if (type === 'E1') {
      var sy = postSys(c);
      /* 职级晋升由组织部行文：文号「×组任〔年〕n号」，与红头机关一致。 */
      if (isRankOnly(c) && rankApprover(s, c)) {
        tpl = '{部}任〔{y}〕{n}号';
      } else if (isDisc(c)) {
        /* 纪委是党的工作机关，不设党组：文号用「×纪〔年〕n号」，不加「组」字 */
        tpl = '{部}〔{y}〕{n}号';
      } else {
        /* 公安内设/下属单位的干部任免走行政会议（队务会/局务会），文号不用党组「组」字 */
        var adminE = (sy === 'police' && isUnitPost(c));
        tpl = ((sy === 'committee' || sy === 'party' || adminE) ? '{部}任〔{y}〕{n}号' : '{部}组〔{y}〕{n}号');
      }
    }
    var bnd0 = bandOfC(s, c);
    var pSelf = (bnd0 === 'central') ? '全国' : shortPlace(AP.place(s, false, bnd0));
    var pUp = (bnd0 === 'central') ? '全国' : shortPlace(AP.place(s, true, bnd0));
    /* D（检察长选举结果报批）的发文机关是上一级民大常委会（省级与中央层为全国），
     * 代字必须跟着发文机关走——县级检察院的批准文号是「石鼓民大常〔年〕n号」，
     * 不能写成「全国民大常」，否则文号与红头机关对不上（2026-11-08 修正）。 */
    if (type === 'D' && (bnd0 === 'central' || bnd0 === 'province')) pUp = '全国';
    var hiNo = highInfo(s, c);
    if (hiNo && type === 'B1') pSelf = shortPlace(hiNo.localPlace);
    return tpl
      .replace(/\{上地\}/g, pUp)
      .replace(/\{地\}/g, pSelf)
      .replace(/\{部\}/g, deptCode(s, c))
      .replace(/\{y\}/g, String(y))
      .replace(/\{n\}/g, String(n))
      .replace(/\{届\}/g, String(jie))
      .replace(/\{次\}/g, String(ci));
  }
  AP.docNo = docNo;

  /* E₁（部门自任）公共拼装：机关全称 / 内设科室名 / 行政会议名。
   * 任职（bodyOf E1）与免职（dismissBodyOf E1）两处共用，抽出来免得改一处忘一处。
   * deptFallback 是调用方外层已算好的部门全称（bodyOf 里有，免职侧没有就传 undefined）。 */
  function e1Parts(s, c, band, deptFallback) {
    var deptC = AP.deptFull(s, (c && c.deptName) || deptFallback ||
      (s.post && s.post.deptName) || '本机关', band) ||
      (c && c.deptName) || deptFallback || '本机关';
    var sysC = postSys(c);
    var isCommittee = (sysC === 'committee' || sysC === 'party');
    /* 内设机构名：机关内设单位成链（司→处→科…），取到与职务后缀匹配的那一级为止。
     * 「社会司」+「综合处」+「处长」→「社会司综合处处长」，司长取到司、科长取到科。
     * 旧逻辑只用 org.mid 且在缺后缀时把后缀硬叠上去——部委处长因处室名
     * （org.sec）没参与拼接，被拼成「社会司处副处长」（用户截图 bug）。 */
    var og = c.org || {};
    var chain = [og.mid, og.sec, og.sub].filter(Boolean);
    var uSuf = function (t) {
      var tt = String(t || '');
      /* 只有「长」类与「主任」类职务才需要给内设单位名补「科/股/处…」后缀；
       * 「科员」「主任科员」这类职级名里的「科」不是单位后缀——此前会被
       * 错误拼进 mid（「计划股」+「科员」→「计划股科科员」）。任职侧非领导
       * 分支只打职级名（晋升为科员）没踩到，免职侧要打职务全称才暴露
       * （2026-11-09 免职模板回归发现）。 */
      if (!/(长|主任)$/.test(tt)) return '';
      var m = /(科|处|庭|司|股|室)/.exec(tt);
      return m ? m[1] : '';
    };
    var suf = uSuf(c.title || '');
    var midRaw = '';
    if (suf && chain.length) {
      var uIdx = -1;
      for (var ui = chain.length - 1; ui >= 0; ui--) {
        if (new RegExp(suf + '$').test(chain[ui])) { uIdx = ui; break; }
      }
      if (uIdx >= 0) midRaw = chain.slice(0, uIdx + 1).join('');
      else {
        /* 无匹配后缀的内设名（如「治安管理」配「科长」、「执法监督局」配「司长」）：
         * 取最外级并在缺后缀时补上，保留旧逻辑的补后缀能力。 */
        midRaw = String(chain[0]);
        if (!(new RegExp(suf + '$')).test(midRaw)) midRaw += suf;
      }
    } else if (chain.length) {
      midRaw = String(chain[0]);   /* 非长/主任类（科员等）沿用 org.mid，不补后缀 */
    }
    var innerName = midRaw + (c.title || '');
    /* 用户 2026-11-09 股长用例：title 本身已从 mid 写起（mid=综合股、
     * title=综合股股长）时直接拼接会叠成「综合股综合股股长」，
     * title 以 mid 开头就只留 title 一份。 */
    if (midRaw && (c.title || '').indexOf(midRaw) === 0) innerName = c.title || '';
    /* 部门名与内设科室名衔接去重（2026-11-09 用户测试「老干部局综合科科长」发现）：
     * deptName 已含「老干部局」而 mid 又从「老干部局」写起时，直接拼接会出现
     * 「组织部老干部局老干部局综合科科长」。取 deptC 尾部与 innerName 头部的
     * 最长公共衔接段（≥2 字）剪掉，只留一份。 */
    var ov, ovMax = 0, ovN = Math.min(deptC.length, innerName.length), k;
    for (k = 2; k <= ovN; k++) {
      if (deptC.slice(-k) === innerName.slice(0, k)) ovMax = k;
    }
    if (ovMax >= 2) innerName = innerName.slice(ovMax);
    /* 内设/下属单位（支队/大队/中队/派出所）由直接上级单位以其行政领导会议
     * （队务会/局务会/厅务会）研究决定——内设机构不设党组，不能写「组委会」（m24009）。 */
    var isUnitC = (sysC === 'police' && isUnitPost(c));
    /* 非领导职级：由本级委员会组织部审批行文（地方层），详见 rankApprover。
     * 中央层返回 null，仍走本机关自任。 */
    var approver = isRankOnly(c) ? rankApprover(s, c, band) : null;
    var orgC = approver ? approver.org : (isUnitC ? innerParent(s, c, band) : deptC);
    /* 纪委不设党组（组委会），机关内部职务由委务会议决定（m24110）。
     * 其余领导职务沿用本作既有会议命名：政府口＝组委会、委员会口＝部务/
     * 厅务/局务/室务会议、民大口＝主任会议。命名层不动，只换程序主体。 */
    var meetC = approver ? approver.meet
      : (isUnitC ? adminMeeting(orgC)
        : (isDisc(c) ? '委务会议'
          : (isCommittee ? meetOf(orgC)
            : (sysC === 'peoplecongress' ? '主任会议' : '组委会'))));
    return { deptC: deptC, inner: innerName, orgC: orgC, meetC: meetC,
             rankApproved: !!approver, isCommittee: isCommittee, isUnitC: isUnitC };
  }

  /* ---------------- 正文生成（3.6.3 字段模板） ---------------- */
  function bodyOf(s, type, c) {
    var name = s.name || '该同志';
    var band = bandOfC(s, c);
    var central = band === 'central';
    var self = AP.place(s, false, band);
    var upper = AP.place(s, true, band);
    var y = AP.yearOf(s);
    var m = (s.date && s.date.m) || 1;
    var d = 15;
    var date = y + '年' + m + '月' + d + '日';
    var jie = (y - AP.baseOf(s)) % 5 + 1;
    var ci = (m % 4) + 1;
    var org = orgMembership(s, c);
    var post = c.title || c.display || '';
    var legal = legalTitle(c);
    var rank = rankName(c);
    var dept = AP.deptFull(s, (c && c.deptName) || (s.post && s.post.deptName) || '本机关', band);
    var rankTail = rank ? '（' + rank + '）' : '';
    /* 文书层的两条共用事实，均从 GRADE_SPEC 单一真源读，不各分支硬编码：
     *  · reqB = 绑定兼任（任职资格前置）；bindTail 用于在正文写明双重身份。
     *  · isElective = 宪法第 62 条「选举」类职务；其余为「根据总理提名决定人选」类。
     *    宪法第 62 条：全国人大**选举**最高人民法院院长、最高检检察长；
     *    **根据总理提名决定**副总理、国务委员、各部部长、秘书长人选。
     *    宪法第 80 条：元首令只**任免**政务院组成人员，选举类不由元首令任免。 */
    var PoB = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    var f11 = PoB && PoB.centralPost && PoB.centralPost(c);
    var reqB = (PoB && PoB.concurrentOf) ? PoB.concurrentOf(c) : null;
    /* 多重任命分解读单一真源 P.appointmentParts：凡含多顶由不同系统任命的职务，
     * 每顶各发一份文书；不在同一句里写「兼任××」。
     * 拆分数据源只有 GRADE_SPEC.REQUIRES 与职务名里的「兼」，覆盖全部岗位，
     * 不针对某个具体职位做特判。 */
    var partsB = (PoB && PoB.appointmentParts) ? PoB.appointmentParts({
      band: band, kind: c.kind, sys: postSys(c), title: post,
      deptName: (c && c.deptName) || (c.org && c.org.top) || ''
    }) : [{ role: 'own', post: post }];
    var prePartB = null, ownPartB = null;
    partsB.forEach(function (p) { if (p.role === 'pre') prePartB = p; else ownPartB = p; });
    var isDualLocal = !!prePartB && !!prePartB.elect && band !== 'central';
    var sysNat = postSys(c);
    var isElective = /court|procuratorate|supervisory|peoplecongress|committee|party/.test(sysNat);
    var natPostName = /court|procuratorate|supervisory/.test(sysNat)
      ? legalPostName(pkPlace(self, central), c, central) : post;
    if (f11) natPostName = f11.lv === 13 ? '国家元首' : PoB.centralPostTitle(f11);
    /* 宪法第 62 条：总理人选由「国家元首提名」；副总理、政务委员、各部部长、
     * 秘书长由「政务院总理提名」。不可一律写「总理提名」（总理不能提名自己）。 */
    var nominator = /^总理$/.test(String(post).replace(/^常务/, '')) ? '国家元首' : '政务院总理';
    var hi = highInfo(s, c);
    if (hi) {
      if (type === 'A1' && hi.seat === 'standing')
        return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' + name +
          '同志任' + hi.upperCmt + '常委。原任职务按有关规定办理。';
      if (type === 'A1' && hi.seat === 'deputy')
        return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' + name +
          '同志任' + hi.localCmt + '书记，提名为' + hi.upperPlace + hi.viceTitle +
          '人选。原任职务按有关规定办理。';
      if (type === 'A1p')
        return '经' + date + hi.upperCmt + '常委会会议研究决定：' + name + '同志任' +
          hi.localCmt + '书记。原任职务按有关规定办理。';
      if (type === 'B1')
        return '（根据' + hi.localPlace + '第' + jie + '届民众代表大会主席团提名，' +
          hi.localPlace + '第' + jie + '届民众代表大会第' + ci + '次会议' + date +
          '通过）选举：' + name + '为' + hi.localPlace + '民大常委会主任。';
      if (type === 'B2')
        return '（根据' + hi.upperPlace + '人民政府' +
          (hi.upperBand === 'province' ? '省长' : '市长') + '提请，' + hi.upperPlace +
          '民大常委会第' + jie + '届第' + ci + '次会议' + date + '通过）决定任命：' +
          name + '为' + hi.upperPlace + hi.viceTitle + '。';
    }

    switch (type) {
      case 'A0':
        return '经' + date + self + '组委会会议研究，建议' + name + '同志任' + self +
          '组委会' + boardRole(c) + (org.committee ? '，任' + cmtNameAt(band, self) + cmtRole(c) : '') +
          '，报请' + upper + '审批。';

      case 'A1': {
        if (f11 && (f11.sys === 'party' || f11.sys === 'disc'))
          return '经中央委员会研究决定：' + name + '同志任' + PoB.centralPostTitle(f11) + rankTail +
            '。原任职务按有关规定办理。';
        /* 纪委：上级党委（中央）决定任命，正文只写本级纪委机关全称与建制职级，
         * 不出现「组委会建议」「提名人大人选」等政府/人大口径（m24110）。 */
        if (isDisc(c)) {
          return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' +
            name + '同志任' + discOrgan(s, c, band) + legalTitle(c) + rankTail +
            '。原任职务按有关规定办理。';
        }
        /* 党委／政议局／群团／法检监：A₁ 都是**上级党委的研究决定**，
         * 正文只写党内决定与拟任职务，不写「组委会建议」「民大人选」这类政府口径。
         *  · 党委正副职、工作部门正副职：直接「任」；
         *  · 法检监、政议局、群团：最终还须经民大选举／章程选举，
         *    所以只写「提名…为…候选人（人选）」，不写「任」。 */
        /* 同级重用·进班子（职务不变，如副市长→市委常委兼副市长）：
         * 只发上级党委批准进常委会一份，不重复提名/任命现职。 */
        if (c.type === 'reuse' && samePostAsPrev(c) && postSys(c) === 'gov') {
          return '经' + date + upCmtName(band, upper, central) + '批准，' + name + '同志任' +
            cmtNameAt(band, self) + (band === 'town' ? '委员' : '委员、常委') + '。';
        }
        /* 跨地区调任常务副职（A市常务副市长→B市常务副市长）：上级党委会议直接
         * 决定两顶（常委＋组委会副书记），新辖区党委不经「研究决定」。 */
        if (c.type === 'reuse' && c.kind === 'exec' && crossRegion(c, s) &&
            PoB && PoB.GOV_DEPUTY && PoB.GOV_DEPUTY.test(String(post))) {
          return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' + name + '同志任' +
            cmtNameAt(band, self) + '委员、常委，' + self + '人民政府组委会副书记。原任职务按有关规定办理。';
        }
        var syA1 = postSys(c);
        /* 政法委书记等「书记」称谓的常委部门正职不是党委正职，走下方 isStandingDept 分支 */
        var isSecA1 = /^(副)?书记$/.test(String(post).replace(/^常务/, '')) && !isStandingDept(c);
        if (syA1 === 'party') {
          /* 书记/副书记：上级党委直接任免（本级那份只作全会通过） */
          if (isSecA1) {
            /* 现实「下管一级」（2026-11-14 用户结合现实校准）：副书记是上级党委
             * 管理的干部，任免由上级常委会研究决定，本级常委会只研究任用方向、
             * 不发任职文书。调动/晋升任免（promote/reuse）只发上级一份；
             * 空降（当事人非本级委员/常委）时一份文补齐「委员、常委」身份——
             * 现实写法「经省委研究决定：××同志任市委委员、常委、副书记」。 */
            var needCmt = (c.type === 'reuse' || c.type === 'promote') && c.prev &&
              !orgMembership(null, c.prev).committee;
            /* 临江入局席：政议局委员与省委书记两顶职务同文并列，不漏帽 */
            var hatPrefix = isLinjiangSeat(c) ? '政议局委员、' : '';
            return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' + name + '同志任' +
              hatPrefix + cmtNameAt(band, self) + (needCmt ? '委员、常委、' : '') + legal + rankTail + '。原任职务按有关规定办理。';
          }
          /* 党委常委兼任的部门正职：这一份只明确**党内身份**（进常委会），
           * 部门职务由本级党委那一份任免，避免两份文件重复同一句话。 */
          if (isStandingDept(c)) {
            return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' + name +
              '同志任' + cmtNameAt(band, self) + '常委。原任职务按有关规定办理。';
          }
          return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' + name + '同志任' +
            orgTitle(partyOrgan(s, c, band, self), legal) + rankTail + '。原任职务按有关规定办理。';
        }
        if (syA1 === 'court' || syA1 === 'procuratorate' || syA1 === 'supervisory') {
          return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：提名' + name + '同志为' +
            legalOrgan(self, central, syA1) + legal + '候选人。原任职务按有关规定办理。';
        }
        /* m23404：政府正职一律由本级民代会全会选举，不再有「代理」提名口径。
         * 「委员会常委/副书记」分句只在确实进常委会时输出（org.committee）；
         * 公安/法检正职及普通政府副职按身份规则不进常委会，只写党组（组委会）席位与提名，
         * 避免出现「任××委员会常委」这类越身份红线（3.6.4 身份规则）。 */
        /* 政府口 A₁（上级党委提名文件）——现实写法是「上级党委常委会研究决定 +
         * 提名…为…候选人（人选）」，不写「同意××组委会建议」：
         *  · 政府正职：同时明确党内身份（县委副书记），再提名为县长候选人；
         *  · 政府副职/公安局长：只提名为人选，任免权在本级民大常委会（B₂）。 */
        var hats = [];
        if (org.committee) {
          /* 已有身份不重复写（如省委副书记升省长）：新帽子与旧职帽子相同则不再列 */
          var hatNew = cmtNameAt(band, self) + cmtRole(c);
          if (hatNew !== prevCmtHat(c)) hats.push(hatNew);
        }
        var isGovChiefA1 = !!(ST.cfg && ST.cfg.posts && ST.cfg.posts.GOV_CHIEF &&
          ST.cfg.posts.GOV_CHIEF.test(String(post).replace(/^常务/, '')));
        if (isGovChiefA1) {
          return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' +
            (hats.length ? (name + '同志任' + hats.join('、') + '，') : '') +
            '提名为' + self + legal + '候选人。原任职务按有关规定办理。';
        }
        /* 公安局长兼政府副职：legalTitle 对「局长」只返回职级名，旧写法会拼成
         * 「提名××为河东县人选」，漏掉机关全称。补成「河东县公安局局长」。 */
        /* 副县长兼公安局长：A₁ 只提名「副县长」这一选举职务的候选人，
         * 局长职务由行政首长提请民大常委会决定任命（B₂），不得混进 A₁。 */
        var depTitle = (prePartB && prePartB.elect) ? [prePartB.post]
          : /副(?:县长|市长|省长|镇长)/.exec(String(post));
        var a1Target = depTitle ? (self + depTitle[0])
          : /兼/.test(String(post)) ? (self + post)
          : (syA1 === 'police' && /局长$/.test(String(post))) ? (dept + post) : (self + legal);
        /* 常委副县长（用户 2026-11-17）：A₁ 与政府正职同款——先写「任××县委常委」
         * 帽（hats，org.committee 时非空），再提名为副县长人选；普通副县长无帽。 */
        return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' +
          (hats.length ? (name + '同志任' + hats.join('、') + '，') : '') +
          '提名' + name + '同志为' + a1Target + '人选。原任职务按有关规定办理。';
      }

      case 'A1p':
        /* 纪委：同级党委全会通过（《党章》第45条「由同级党的委员会通过」）——
         * 正文以选举＋通过并列，明确不是党委单方任命（m24110）。 */
        if (isDisc(c)) {
          /* 现实程序：纪委全会选举 → 同级党委全会通过 → 报上级党委批准。
           * A₁ 是上级党委的批准/决定文件（在前），A₁′ 是同级党委依此公布的通过结果。 */
          return '根据' + upCmtName(band, upper, central) + '决定，经' + self +
            '纪律检查委员会全体会议选举、' + cmtNameAt(band, self) + '全体会议通过：' + name + '同志任' +
            discOrgan(s, c, band) + legalTitle(c) + rankTail + '。';
        }
        /* 政府进班子常务副职（常务副县长/副市长/副省长）：上级党委批准进常委会
         * 与本级党委任政府党组（组委会）副书记合并为一份党委文件，两段式——
         * 「2026年1月15日潮阳市委批准，××同志任县委委员、常委；经县委研究决定，
         * ××同志任县人民政府组委会副书记」。上级批准段不加「经」——通知由
         * 本级党委发出（2026-11-14 用户定稿）；日期仍紧跟在首句开头，
         * 与全库其他文书「日期在动作词前」的惯例一致。
         * 副县长这一选举职务另由民大常委会决定任命（B₂），政府分工再发 C。 */
        if (c.kind === 'exec' && PoB && PoB.GOV_DEPUTY && PoB.GOV_DEPUTY.test(String(post))) {
          return date + upCmtName(band, upper, central) + '批准，' + name + '同志任' +
            cmtNameAt(band, self) + (band === 'town' ? '委员' : '委员、常委') +
            '；经' + cmtNameAt(band, self) + '研究决定，' + name + '同志任' +
            self + '人民政府组委会副书记。原任职务按有关规定办理。';
        }
        /* 党委／群团：本级党委这一份分两种口径——
         *  · 书记/副书记：上级党委决定后，由本级党委全会通过（党内选举/通过程序）；
         *  · 工作部门正副职、群团领导：本级党委常委会会议研究决定。 */
        var syA1p = postSys(c);
        if (syA1p === 'party') {
          /* 同 A₁：政法委书记等「书记」称谓的常委部门正职不走党委正职全会通过口径 */
          var isSecP = /^(副)?书记$/.test(String(post).replace(/^常务/, '')) && !isStandingDept(c);
          var ptA1p = isSecP ? (cmtNameAt(band, self) + legal) : orgTitle(partyOrgan(s, c, band, self), legal);
          if (isSecP) {
            return '根据' + upCmtName(band, upper, central) + '决定，经' +
              cmtNameAt(band, self) + '全体会议通过：' + name + '同志任' + ptA1p + rankTail + '。';
          }
          /* 常委兼任部门正职：本级这一份也要写明常委身份，不能只写部长 */
          var standingPrefix = isStandingDept(c)
            ? (cmtNameAt(band, self) + '常委，兼任') : '';
          return '经' + date + cmtNameAt(band, self) + '常委会会议研究决定：' + name + '同志任' +
            standingPrefix + ptA1p + rankTail + '。原任职务按有关规定办理。';
        }
        if (central) return '经' + date + '中央委员会（政议局主持日常工作）会议研究决定：任' + name +
          '同志为' + joinDeptLegal(dept, legal) + rankTail + '。原任职务按有关规定免去。';
        /* 政府秘书长/办公室主任（2026-11-14）：进本级政府组委会（党组）成员——
         * 党组成员由本级党委任免，故 A₁′ 里先写「任组委会成员」，再提名秘书长
         * 人选；秘书长职务本身由行政首长提请、本级民大常委会决定任命（B₂），
         * 组委会成员身份并入本份，不另发 GB。「进班子不进级别」：级别按
         * 本级政府序列标注，不写政府副职。 */
        if (PoB && PoB.isGovSecretary && PoB.isGovSecretary({ title: String(post), band: band })) {
          return '经' + date + cmtNameAt(band, self) + '常委会会议研究决定：' + name + '同志任' +
            self + '人民政府组委会成员，提名任' + joinDeptLegal(dept, legal) + rankTail + '。';
        }
        /* 政府组成部门正职：本级党委常委会研究提名，再由政府正职提请民大常委会决定任命。
         * 这一份只写「提名…任…」，不写「任命」——决定任命权在民大常委会（B₂）。 */
        return '经' + date + cmtNameAt(band, self) + '常委会' + '会议研究决定：提名' + name +
          '同志任' + joinDeptLegal(dept, legal) + rankTail + '。';

      case 'B1': {
        /* m23090：民代会选举由**大会主席团提名**（不是组委会提请），法检岗位写全称。
         * 专门委员会组成人员（农业农村委员会主任等）由大会**表决通过名单**，
         * 措辞是「通过」不是「选举」——「选举」只用于政府／法院／检察院正职
         * （2026-11-09 用户手搓测试发现）。 */
        var dB1 = String((c && c.deptName) || '');
        var isCmtPass = postSys(c) === 'peoplecongress' &&
          dB1.indexOf('常委会') < 0 && /委员会$/.test(dB1);
        /* 地方组织法第 8 条：政府副职（副县长/副市长/副省长）由**本级人大选举**。
         * 「副县长兼公安局局长」里只有副县长这一顶走选举，局长另走 B₂ 决定任命。 */
        if (isDualLocal) {
          var elected = prePartB && prePartB.elect ? (self + prePartB.post) : (self + '政府副职');
          return '（根据' + pkPlace(self, central) + '第' + jie + '届民众代表大会主席团提名，' +
            pkPlace(self, central) + '第' + jie + '届民众代表大会第' + ci +
            '次会议' + date + '通过）选举：' + name + '为' + elected + '。';
        }
    /* 地方委员会书记兼民大常委会主任（#294）：B₁ 是民大主任的选举文书，
     * 当选职务是民大常委会主任（本级民代会选举产生），不是书记——书记走 A₁/A₁′
     * 党委程序，与民大主任选举职务分记、各发各的文（2026-11-24 用户拍板）。 */
    if (postSys(c) === 'party' && c.kind === 'chief' && /^书记$/.test(String(c.title || '')) && !central) {
      return '（根据' + pkPlace(self, central) + '第' + jie + '届民众代表大会主席团提名，' +
        pkPlace(self, central) + '第' + jie + '届民众代表大会第' + ci +
        '次会议' + date + '通过）选举：' + name + '为' + self + '民大常委会主任。';
    }
    return '（根据' + pkPlace(self, central) + '第' + jie + '届民众代表大会主席团提名，' +
      pkPlace(self, central) + '第' + jie + '届民众代表大会第' + ci +
      '次会议' + date + '通过）' + (isCmtPass ? '通过：' : '选举：') + name + '为' +
      legalPostName(self, c, central) + '。';
      }

      case 'B2': {
        /* m23090：**提请人**要写对——
         *  · 法院审判人员：由本院院长提请民大常委会任免；
         *  · 检察院检察人员（含副检察长、检察员）：由本院检察长提请民大常委会任免；
         *  · 政府组成人员：由本级政府正职（县长/市长/省长/总理）提请决定任命。 */
        var pl = pkPlace(self, central);
        var pet = petitionerOf(self, band, c);
        var syB2 = postSys(c);
        var isLegal = /court|procuratorate|supervisory/.test(syB2);
        /* 都江堰《任免、决定任免、批准任免用语辨析》：
         *  ·「决定任免」用于行政首长提名的政府组成人员（秘书长/厅长/局长/委员会主任）；
         *  ·「任免」用于监察委主任提名、法院院长/检察长提名，以及主任会议提名的
         *    本级民大常委会办事工作机构负责人；
         *  ·「批准任免」专用于下一级检察院检察长（本作走 D 类单独文件）。 */
        var b2Verb = (isLegal || syB2 === 'peoplecongress') ? '任免' : '决定任命';
        /* 多重任命岗位：B₂ 只决定任命「本职」这一顶，前置职务已在 B₁／P₂ 产生。
         * 用只含本职的临时候选拼机关全称（「随云县公安局局长」），避免把两顶
         * 职务揉进一份民大常委会决定任命文件。 */
        var cOwn = c;
        if (isDualLocal && ownPartB) {
          cOwn = { kind: c.kind, lv: c.lv, title: ownPartB.post, display: ownPartB.post,
            band: c.band, deptName: c.deptName, sys: c.sys, org: c.org };
        }
        var b2Target = isLegal
          ? legalPostName(pkPlace(self, central), c, central)
          : postName(candState(s, cOwn), cOwn, band);
        return '（根据' + pet + '提请，' + pl + '民大常委会第' + jie + '届第' + ci +
          '次会议' + date + '通过）' + b2Verb + '：' + name + '为' + b2Target + '。';
      }

      case 'C':
        var P2 = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
        var t2 = (c.title || '').replace(/^常务/, '');
        var isGov = P2 && P2.CHIEF ? P2.CHIEF.test(t2) : false;
        /* 非领导职务（科员/主任科员）：只写职级本身，不能写成「XX镇人民政府主任科员」
         * 这种把职级当职务的病句（用户 m07406⑤：文件要和职位职务关联对）。 */
        var nonLead = c.kind === 'staff' || c.kind === 'clerk';
        var target = nonLead ? (rank || t2 || '职务')
          : isGov ? (self + '人民政府' + t2) : postName(s, c, band);
        var tail = '';
        if (c.kind === 'exec' || /^常务/.test(c.title || '')) {
          /* 进班子常务副职：C 是政府分工文件——「分管本级人民政府日常工作」；
           * 部门常务副职仍写「主持日常工作」。（「明确…为常务副职」措辞保留） */
          var cExecLead = !!(P2 && P2.GOV_DEPUTY && P2.GOV_DEPUTY.test(String(c.title || '')));
          tail += '，明确' + name + '同志为常务副职，' +
            (cExecLead ? ('分管' + self + '人民政府日常工作') : '主持日常工作');
        }
        tail += nonLead ? '。原职级自然免去。' : '，免去原任职务。';
        /* 非领导职务（职级）由本级机关直接任免：不经常务会议程序，也不加职级括号后缀，
         * 否则会出现「任主任科员（主任科员）」这种重复。 */
        /* 地方组织法第 8 条 / 第 44 条（2022 修订第 50 条）：政府组成部门正职
         * 由本级民大常委会**根据政府正职提名决定任免**，政府只能据该决定发
         * 任职通知，不能写「经人民政府研究决定：任…」（把任免权写成政府自任）。
         * 政府组成部门副职、非领导职级才是政府自任（U2），仍用「研究决定」。 */
        var byNpc = !nonLead && c.kind === 'chief' && !isGov &&
          /^(gov|police)$/.test(postSys(c));
        var leadC = byNpc
          ? (isDualLocal
              ? '依据' + self + '民众代表大会选举结果及' + self + '民大常委会的决定，现就任职事项通知如下：'
              : '依据' + self + '民大常委会的决定，现就任职事项通知如下：')
          : '经' + self + '人民政府研究决定：';
        return leadC + name + '同志任' + target + (nonLead ? '' : rankTail) + tail;

      case 'D':
        /* m23090：检察长选举结果报上一级民大常委会批准，由**上一级检察院检察长提请** */
        return '（根据' + (central || band === 'province' ? '最高人民检察院检察长'
          : upper + '人民检察院检察长') + '提请，' +
          (central || band === 'province' ? '全国民大常委会' : upper + '民大常委会') +
          '第' + jie + '届第' + ci + '次会议' + date + '通过）批准：' + name + '任' +
          legalPostName(pkPlace(self, central), c, central) + '。';

      case 'E1': {
        /* 部门自任（m15061）：部委内部职位 / 部门内处科室正副职 / 委员会内设科室。
         * 本级政府自任（U2：乡镇政府科员/主任科员由乡镇政府任命）。
         * 用户 m22740：内部任命统一口径——
         *   政府系统（含法院/检察院/监察院）→「经××部门组委会研究决定」
         *   委员会系统                      →「经××部务会议研究决定」
         * 组委会＝组委会（v0.40 口径），所以政府口不再写「局务会议」。
         * 机关全称/内设科室名/会议名拼装已抽到 e1Parts（免职通知 E₁ 同一套拼法）。 */
        var ep = e1Parts(s, c, band, dept);
        var deptC = ep.deptC, innerName = ep.inner, orgC = ep.orgC;
        var rt = rankTail || '';
        var rm = /（([^）]*)）/.exec(rt);
        if (rm && innerName.indexOf(rm[1]) >= 0) rt = '';
        var isNonLead = (c.kind === 'staff' || c.kind === 'clerk');
        var eTail = isNonLead ? '。原职级自然免去。' : '，免去原任职务。';
        /* 「研究审批」只用于组织部按职级晋升程序审批行文的地方层；
         * 中央层按《公务员职务与职级并行规定》第 20 条由本机关自任，仍写「研究决定」。 */
        var lead = '经' + orgC + ep.meetC +
          (ep.rankApproved ? '研究审批：' : '研究决定：');
        /* m22947 按真实公文校准（对照教育和体育工作委员会组委会、同德县委任免通知）：
         *  · 领导职务：『××同志任××市公安局治安管理科科长。』『免去：』另起一段；
         *  · 非领导职务：2019 年职务与职级并行后，科员/主任科员是**职级**，
         *    写『××同志晋升为主任科员』，不写『任××同志为主任科员』。 */
        if (isNonLead) return lead + name + '同志晋升为' + (rank || innerName) + '。';
        /* c.addon（2026-11-09 股长用例）：就地加挂的虚线任命（部门自任股长），
         * 原本没有领导职务可免，公文不写「免去」段，只写「任」。 */
        if (c.addon) return lead + name + '同志任' + deptC + innerName + rt + '。';
        return lead + name + '同志任' + deptC + innerName + rt + '。\n免去：\n　　' + name + '同志原任职务。';
      }

      case 'P1':
        if (f11) {
          var partyHat = f11.hats.find(function (h) { return /^政议局|^中央纪委第一副书记/.test(h); });
          if (partyHat) return name + '同志经中央委员会确认，任' + partyHat + '。';
          return name + '同志经中央委员会选举，当选' + PoB.centralPostTitle(f11) + '。';
        }
        /* 副总理：政议局委员是副国级当然委员（随副总理当然获得，非选举产生），
         * 措辞用「确认」不用「等额选举当选」——对齐现实「中央政治局委员」的
         * 身份确认语义（2026-11-24 用户拍板 #293）。 */
        if (central && postSys(c) === 'gov' && /副总理/.test(String(c.title || ''))) {
          return name + '同志经全国委员会第' + jie + '届第一次全体会议确认，为政议局委员。';
        }
        return name + '同志经全国委员会第' + jie + '届第一次全体会议等额选举，当选' + legal +
          '。（选举产生／当选／通过）';

      case 'P2':
        /* 宪法第 62 条区分「选举」与「根据总理提名决定人选」，此前一律写「当选」，
         * 把政务院组成人员写成了选举产生（现实错误）。doc.js P₂ verbs 本就同时
         * 列了「选举」与「根据……提名，决定……」，此处对齐规格。 */
        if (isElective) {
          return name + '同志经第' + jie + '届全国民众代表大会第' + ci +
            '次会议选举，当选' + natPostName + '。';
        }
        return '根据' + nominator + '的提名，第' + jie + '届全国民众代表大会第' + ci +
          '次会议决定任命' + name + '同志为' + (reqB ? reqB.post : natPostName) + '。';

      case 'P2d':
        /* 宪法第 80 条：元首令的任免对象只限政务院组成人员。选举类职务只由
         * 大会公告选举结果，不得写成「元首令任免」（保留两段序列，只改措辞）。 */
        if (isElective) {
          return '第' + jie + '届全国民众代表大会第' + ci + '次会议选举' + name +
            '同志为' + natPostName + '，选举结果由大会公告，国家元首签署元首令予以公布。';
        }
        return '第' + jie + '届全国民众代表大会第' + ci + '次会议根据' + nominator + '的提名，决定任命' +
          name + '同志为' + (reqB ? reqB.post : natPostName) + '，由国家元首签署元首令公布。';

      default:
        return '经研究决定：任' + name + '同志为' + post + '。';
    }
  }

  /* 岗位细分系统（8 值内部标签）：任命程序按细分决定文书序列/发文机关/提请人，
   * 统一由 L0-config/posts.js 的 P.postSys 从部门名/职务名推断（F2.1 绞杀式迁移：
   * sysOf 已收敛为 5 值身份分类，细分标签迁到 postSys）。
   * 不能直接用 c.sys——游戏数据里它几乎恒为 'gov'，会把党委、法检、监察、人大
   * 职位全部当成政府部门，发出「××县人民政府任××县委组织部部长」这类越权文件。 */
  function postSys(c) {
    var P = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    if (P && P.postSys) return P.postSys(c || {});
    return (c && (c.sys || c.system)) || 'gov';
  }

  /* ---------------- 3.6.2 决策表：目标岗位 → 文件序列（m15061 用户规则版） ---------------- */


  AP.sequence = function (s, c, from) {
    var kind = c.kind, lv = c.lv;
    var sys = postSys(c);
    var band = c.band || bandOf(s);
    var central = band === 'central';
    var legal = sys === 'court' || sys === 'procuratorate' || sys === 'supervisory';
    var POSTS = ST.cfg && ST.cfg.posts;
    if (c.highConfig) {
      return c.highConfig.seat === 'standing'
        ? { seq: ['A1', 'A1p', 'B1'], note: '常委高配兼下级书记：上级委员会决定任常委 → 本级委员会决定任下级书记 → 下级民代会选举民大常委会主任，职务分记' }
        : { seq: ['A1', 'B2', 'B1'], note: '副职高配兼下级书记：上级委员会决定任下级书记并提名政府副职人选 → 上级民大常委会决定任命副职 → 下级民代会选举民大常委会主任，职务分记' };
    }
    var seat = POSTS && POSTS.centralPost && POSTS.centralPost(c);
    if (seat) {
      var partyHat = seat.hats.some(function (h) { return /^政议局|^中央纪委第一副书记/.test(h); });
      if (seat.lv === 13) return { seq:['P1','P2'], note:'中央委员会主席、国家元首分别行文' };
      if (sys === 'party' || sys === 'disc')
        return { seq:partyHat ? ['P1','A1'] : ['A1'], note:'委员会内部身份与机关任职按席位分别行文' };
      if (partyHat) return { seq:sys === 'gov' ? ['P1','P2','P2d'] : ['P1','P2'],
        note:'先确认委员会内部身份，再按国家机关任职程序行文' };
    }

    /* 3.6.6 国家级公告（B4：P₂ 双段＝会议公告＋元首令；主席兼元首两段分记）
     * 例外：中央委员会**工作部门**（中央组织部/宣传部/统战部/政法委员会/办公厅…）的
     * 书记、副书记是党职，不是政务院组成人员——它们由委员会中央任命（A₁′），
     * 不进全国民代会、不发元首令。故落到下面的 party 分支处理。 */
    var partyDeptPost = (sys === 'party' || sys === 'committee') &&
      /部长|副部长|主任|副主任/.test(String(c.title || ''));
    if (central && lv >= 10 && !partyDeptPost) {
      var PoG = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
      var reqNat = (PoG && PoG.concurrentOf) ? PoG.concurrentOf(c) : null;
      /* 宪法第 62/80 条：全国人大**选举**的职务只发大会公告 P₂，不发元首令
       * （元首令只任免政务院组成人员）。正国家级主席兼元首亦同：委员会段 P₁
       * ＋国家段 P₂，职务分记，不另发 P₂d。 */
      if (lv >= 11 && (sys === 'committee' || sys === 'party')) {
        return { seq: ['P1', 'P2'], note: '委员会中央主席兼国家元首：P₁ 委员会段＋P₂ 国家段，职务分记；选举类不发元首令（宪法第80条）' };
      }
      var electiveNat = /court|procuratorate|supervisory|peoplecongress|committee|party/.test(sys);
      /* —— 双重任命（不是「一句话写两个头衔」）——
       * 现实链条（公安部 2012 任免公告、宪法 62/67 条）：
       *   ① 前置职务「政务委员」：政务院总理提名 → 全国民代会决定任命 → 元首令公布（P₂＋P₂d）；
       *   ② 本职「公安部部长／政务院秘书长」：提名为人选，提请**全国民大常委会**
       *      履行法律程序决定任命（B₂；宪法第 67 条闭会期间由常委会决定部长/秘书长人选）；
       *   ③ 党内组委会职务：经**委员会中央批准**（GB，见 boardPack）。
       * 两顶职务各走各的程序、各发各的文，不在同一句里写「兼任」。
       * 若玩家已持有前置职务 → 按 T21 i19「第一顶已有完整任命，仅追加第二顶」，只发 B₂。 */
      if (reqNat) {
        var heldNat = String((s.post && s.post.title) || '');
        var alreadyNat = heldNat.indexOf(reqNat.post) >= 0;
        return {
          seq: alreadyNat ? ['B2'] : ['P2', 'P2d', 'B2'],
          requires: reqNat,
          note: '双重任命：' + reqNat.post + '（政务院提名→全国民代会决定→元首令公布）与' +
            String(c.title || '') + '（提请全国民大常委会决定任命）分别行文；委员会内部组委会职务经委员会中央批准' +
            (alreadyNat ? '；第一顶已在任，仅追加第二顶（T21 i19）' : '')
        };
      }
      /* 副总理（副国级，lv10）：roles①段是政议局委员（副国级当然委员，对应现实
       * 中央政治局委员），但 title='副总理' 不含「兼」、无绑定，appointmentParts
       * 只拆出本职。现实副总理任命＝「中央政治局委员，政务院党组成员，副总理」三段，
       * 故补一份政议局委员党职文书（P₁ 全国委员会全体会议确认），与本职 P₂/P₂d
       * 职务分记（2026-11-24 用户拍板贴现实）。副总理是当然委员（postpath.js lv>=10
       * 不掷骰），P₁ 措辞用「确认」不用「选举当选」。 */
      var isVicePremier = sys === 'gov' && kind === 'deputy' && lv >= 10 &&
        PoG && PoG.GOV_DEPUTY && PoG.GOV_DEPUTY.test(String(c.title || ''));
      if (isVicePremier) {
        return {
          seq: ['P1', 'P2', 'P2d'],
          note: '副总理：政议局委员（全国委员会全体会议确认，副国级当然委员）→ 政务院总理提名＋全国民代会决定任命（P₂）→ 元首令公布（P₂d），委员会职务与政府职务分别行文'
        };
      }
      return {
        seq: electiveNat ? ['P2'] : ['P2', 'P2d'],
        note: electiveNat
          ? '选举类职务：全国民代会选举结果公告，不发元首令（宪法第 62/80 条）'
          : '决定类职务：根据提名→全国民代会决定→元首令公布（宪法第 62/80 条）'
      };
    }
    /* 国家级委员会正职（主席/副主席/纪律委员会书记/政议局委员）：全国委员会全体会议选举产生（m17520③）。
     * m23038：这一条必须限定 national——省级正职（省长 lv9）也落在 lv9，不能被吞成 P₁。
     * 2026-11-08：再限定为**正职**（或本身就是主席/副主席/纪委书记/政议局委员）——
     * 中央组织部副部长（副部级，lv9）属于党的工作部门副职，由委员会中央任命，不选举。
     * 2026-11-14 用户裁定：本作**没有定期召开全会的机制**，任期简化为同岗任职年限
     * （不是五年一选举）。文书里的「全体会议选举/通过」只是程序性措辞，不构成玩法
     * 门槛——任何任命都不因「全会未召开」而受阻；选举/换届只作事务模板题材
     * （事件），不是主线。P₁ 轨道保持现状，不改任命制。 */
    if (lv === 9 && central && (sys === 'committee' || sys === 'party' || sys === 'peoplecongress') &&
        (kind === 'chief' || /主席|副主席|纪律委员会书记|政议局委员/.test(String(c.title || '')))) {
      return { seq: ['P1'], note: '国家级委员会正职（主席/副主席/纪律委员会书记/政议局委员）：全国委员会全体会议选举产生' };
    }

    /* 内设处/科/股/司局职位（含 m15060 里被误判的「副科长」）：本部门自任 E₁。
     * 委员会部门不设组委会；内设科室由部务会决定（m15061）。
     * 例外（2026-11-09 用户测试发现）：party／peoplecongress 机关的「单位正副职」
     * （政策研究室主任、法制工作委员会主任——postpath 对这两口的内设岗统一叫
     * 「主任」）不是科室，按本文件自己的注释口径：党委机关负责人由本级党委任免
     * （A₁′）、人大工作机构负责人由本级民大常委会任免（B₂），放行到系统分支。 */
    var isUnitHeadInner = (sys === 'party' || sys === 'peoplecongress') &&
      /^(副)?主任$/.test(String(c.title || '')) && band !== 'town';
    if (kind === 'inner' && !isUnitHeadInner) {
      /* m23038：法院庭长、审判员、检察员、监察官虽是「内设/业务岗」，但按现实
       * 由院长（检察长）提请本级民大常委会任免（B₂），不是本机关自任。 */
      if (legal && /庭长|副庭长|审判长|审判员|检察员|监察官/.test(c.title || ''))
        return { seq: ['B2'], note: '审判/检察业务岗：由院长（检察长）提请本级民大常委会任免' };
      if (sys === 'committee') return { seq: ['E1'], note: '委员会部门内设科室：部务会决定，部门自任' };
      return { seq: ['E1'], note: '部门内处科室职位：本部门任免通知自任（不发上级文号）' };
    }

    /* 纪律检查委员会（纪委）：党的纪律监督专责机关，不是政府组成部门，也不设党组。
     * 《党章》第四十五条 / 《纪律检查委员会工作条例》第十六条：纪委全体会议选举
     * 常委会委员和书记、副书记，由同级党的委员会通过，报上级党的委员会批准；
     * 闭会期间上级党委可直接调动、任免书记、副书记。
     * 本作落为「上级党委决定（A₁）→ 同级党委全会通过（A₁′）」两级；
     * 不进人大（B₁/B₂）、不走政府任免（C）、不发党组文书（GB）。 */
    var PoDsc = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    if (PoDsc && PoDsc.isDiscipline && PoDsc.isDiscipline(c) &&
        (kind === 'chief' || kind === 'deputy' || kind === 'exec')) {
      /* 纪委内设机构（室／处／科）正副职：只是机关内部职位，由本机关办公会自任（E₁），
       * 不走纪委正副职的「上级党委决定＋同级党委通过」程序。 */
      if (/^(副)?(室主任|处长|科长|股长)$/.test(String(c.title || ''))) {
        return { seq: ['E1'], note: '纪委内设机构（室/处/科）正副职：本机关办公会自任（E₁），纪委不设组委会' };
      }
      if (central) return { seq: ['P1'], note: '中央纪律检查委员会正副职：全国委员会全体会议选举（P₁）' };
      return {
        seq: ['A1', 'A1p'],
        note: '纪委正副职：上级委员会决定 → 同级委员会全会通过（《委员会组织章程》第45条、《纪律检查委员会工作条例》第16条）；' +
          '纪委是委员会的工作机关，不设组委会、不进人大、不走政府任免'
      };
    }

    /* 内设机构/下属单位**主官与副职**（总队长/支队长/大队长/科长/处长/派出所所长…）：
     * 不论候选对象的 kind 被记成 chief 还是 deputy，都只是本机关（或其直接上级单位）
     * 的内设职位，由该机关按干部管理权限自任（E₁）——既不经人大、也不经上级党委，
     * 更不产生党组（组委会）文书（m24009：《党组工作条例》内设机构不设党组）。 */
    var PoI = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    if (PoI && PoI.isInnerUnit && PoI.isInnerUnit(c) && (kind === 'chief' || kind === 'deputy' || kind === 'exec')) {
      if (sys === 'committee') return { seq: ['E1'], note: '委员会内设机构职位：部务会决定，本部门自任（E₁）' };
      return { seq: ['E1'], note: '内设机构/下属单位职务：由本机关（或直接上级单位）按干部管理权限任免（E₁），不经人大与上级委员会' };
    }

    /* 部门内处/科室副职（副处长/副科长/副主任/副股长…）与公安内部单位副职
     * （副支队长/副大队长/副中队长/副队长/副总队长）：均为本机关/本系统内部职务，
     * 由所在机关（厅/局/委/办）自任 E₁（m15061），不经常委/人大/上级党委程序。
     * 组成部门副职（副局长/副厅长/副部长等）不在此列，走政府任免 C。 */
    if (kind === 'deputy' && sys !== 'peoplecongress' && sys !== 'supervisory' && sys !== 'party' &&
        /副(?:支队长|大队长|中队长|总队长|队长|科长|股长|主任|处长)/.test(c.title || '')) {
      if (sys === 'committee') return { seq: ['E1'], note: '委员会内设科室副职：部务会决定，部门自任' };
      if (sys === 'police') return { seq: ['E1'], note: '公安内部单位副职（副支队长/副队长等）：由本级公安机关（厅/局）自任' };
      return { seq: ['E1'], note: '部门内处科室副职：本部门任免通知自任' };
    }

    /* 中央级（m15061）：法检监正职→全国民代会选举；法检监副职/部长/全国民大常委会正副职→民大常委会任命；
     * 组委会成员与委员会部门正副职→委员会中央；副部长→政务院；部委内部职位→部委自任。 */
    if (central) {
      if (legal && kind === 'chief') return { seq: ['B1'], note: '中央法检监正职：全国民众代表大会选举' };
      if (legal) return { seq: ['B2'], note: '中央法检监副职：全国民大常委会任命' };
      /* 委员会中央的工作部门（中央组织部/宣传部/统战部/办公厅…）：党职，由委员会中央
       * 任命（A₁′）——不是政务院组成人员，不走政务院、不进全国民代会（2026-11-08）。
       * 主席/副主席在此前的 lv≥10 分支已走 P₁/P₂。 */
      if (sys === 'committee' || sys === 'party') return { seq: ['A1p'], note: '委员会中央各部门正副职：委员会中央任命（政议局主持日常工作）' };
      if (sys === 'peoplecongress') return { seq: ['B1'], note: '全国民大常委会正副职：全国民众代表大会选举' };
      var PN = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
      if (kind === 'chief' && PN && PN.GOV_CHIEF ? PN.GOV_CHIEF.test(c.title || '') : false)
        return { seq: ['B1'], note: '中央政府正副职：全国民众代表大会选举' };
      /* m23038：部长由政务院总理提名、全国民众代表大会决定（现实：总理提名、全国人大决定） */
      if (kind === 'chief') return { seq: ['P2', 'P2d'], note: '部长（政务院组成部门正职）：总理提名 → 全国民众代表大会决定，元首令公布' };
      if (kind === 'staff' || kind === 'clerk') return { seq: ['E1'], note: '部委非领导职位：部委自行任命' };
      return { seq: ['C'], note: '副部长：政务院任命' };
    }

    /* 法检监（m15061 改）：正职 上级委员会提名 → 当地民大常委会表决任命；副职 当地委员会常委会批准任命。
     * 旧「民代会选举 B₁＋上级批准 D」序列按用户规则收敛为民大常委会表决。 */
    if (legal) {
      /* 非领导职级（科员／主任科员／书记员／司法行政人员）不属民大常委会任免范围。
       * 依据：《人民法院组织法》第 43 条只把副院长、审判委员会委员、庭长、
       * 副庭长、审判员列为「由院长提请本级民大常委会任免」；第 45～50 条把
       * 法官助理、书记员、司法警察、司法技术人员列为分类管理人员，由本机关管理。
       * 《公务员职务与职级并行规定》第 20 条：职级晋升由本机关党组（党委）及其
       * 组织（人事）部门审批；第 25 条：晋升职级不改变工作职位和领导指挥关系。
       * 故 staff／clerk 一律 E₁，本机关按职级晋升程序行文，不写「提请民大常委会」。 */
      if (kind === 'staff' || kind === 'clerk') {
        return { seq: ['E1'], note: '法检监非领导职级：由本级委员会组织部按职级晋升程序审批行文（E₁），不属民大常委会任免范围' };
      }
      /* m23038 对照现实：法院院长、检察长均由本级民众代表大会选举；
       * 检察长选出后还须报上一级检察院提请该级民大常委会批准（D 类）。 */
      if (kind === 'chief') {
        /* m 对齐 T21 第 9/11 行：法检正职由本级委员会提名（A₁）→ 本级民众代表大会选举（B₁）；
         * 检察长选出后还须报上一级民大常委会批准（D）；
         * 院长（与纪委合署）由本级民代会选举，选出后报上一级备案（不发 D）。 */
        if (sys === 'procuratorate') return { seq: ['A1', 'B1', 'D'], note: '检察长：上级委员会提名 → 本级民众代表大会选举 → 报上级民大常委会批准' };
        if (sys === 'supervisory') return { seq: ['A1', 'B1'], note: '院长：上级委员会提名 → 本级民众代表大会选举（与纪律委员会合署）' };
        return { seq: ['A1', 'B1'], note: '法院院长：上级委员会提名 → 本级民众代表大会选举' };
      }
      if (/庭长|副庭长|审判长|审判员|检察员|监察官/.test(c.title || ''))
        return { seq: ['B2'], note: '审判/检察业务岗：由院长（检察长）提请本级民大常委会任免' };
      return { seq: ['B2'], note: '地方法检监副职：本级民大常委会任免' };
    }

    /* 委员会系统（m15061/m17520③）：
     * 内部部门正职/副职 → 委员会任命（A₁′）；
     * 内设科室 → 部务会议自任（E₁，上面已分）；
     * 主席/副主席/纪律委员会书记/政议局委员 → 全国委员会全体会议选举（P₁）；
     * 兼任政府职务的 → 民大常委会/全国民大任命（B₂）。 */
    if (sys === 'committee') {
      if (kind === 'chief' && /主席|副主席|纪律委员会书记|政议局委员/.test(c.title || '')) {
        return { seq: ['P1'], note: '委员会中央主席/副主席/纪律委员会书记/政议局委员：全国委员会全体会议选举产生' };
      }
      if (kind === 'exec') {
        return { seq: ['A1p', 'B2'], note: '委员会兼任政府职务：经民大常委会/全国民大任命（B₂）' };
      }
      /* m 对齐 T21 第 7 行：委员会工作部门正职（部长）由上级委员会批准任常委（A₁），
       * 再由本级委员会决定任部长（A₁′）；实践中合并为一份联合任命通知。副部长不进常委会，仅 A₁′。 */
      if (kind === 'chief') return { seq: ['A1', 'A1p'], note: '委员会工作部门正职（部长）：上级委员会批准任常委 → 本级委员会决定任部长（A₁→A₁′ 联合任命）' };
      return { seq: ['A1p'], note: '委员会内部部门副职（副部长）：委员会任命（A₁′）' };
    }

    /* 委员会（党委）系统——党的机关，任免一律走党内程序：
     * 不进人大（B₁/B₂）、不走政府任免（C）、也不发党组文书（GB，党委本身即党的机关）。
     * 现实口径：
     *  · 本级党委书记／副书记：上级党委决定（A₁）→ 本级党委全会通过（A₁′）；
     *  · 工作部门正职（组织部长／宣传部长／统战部长／政法委员会书记／办公厅主任）：
     *    上级党委批准进常委会（A₁）→ 本级党委决定任职（A₁′）；
     *  · 工作部门副职（副部长／副主任）：本级党委决定（A₁′）；
     *  · 内设科室（科／处／股）：本机关自任（E₁，已在前面分走）。 */
    if (sys === 'party') {
      var barePT = String(c.title || '').replace(/^常务/, '');
      /* 非领导职级（科员／主任科员）＝职级，不是领导职务，不走党委常委会任免。
       * 现实依据（2026-11-10 联网核实）：
       *   · 陵川县职务职级并行：「一级至四级主任科员职级由县委组织部部务会议
       *     酝酿，县委组织部组织实施和审批」；
       *   · 绿春县方案：「其他干部，经单位党委（党组）研究审核后，报县委组织部
       *     部务会议研究审批，由县委组织部行文任命职级」；
       *   · 《公务员职务与职级并行规定》第二十条：职级晋升由本机关党组（党委）
       *     及其组织（人事）部门审批。
       * 即：常委会管领导职务任免，组织部部务会管职级晋升，两者不是一回事。
       * 本作有组织部（委员会下设工作部门：P.PARTY_DEPT／PARTY_DEPTS／org 线），
       * 故地方层落到 E₁ 时由本级委员会组织部部务会议研究审批、组织部行文，
       * 正文用「晋升为〈职级〉」；中央层按第 20 条由本机关自任（rankApprover）。
       * 注意：不要因为正文里出现「常委会会议」就以为与 E₁ 的「部务会议」矛盾。 */
      if (kind === 'staff' || kind === 'clerk')
        return { seq: ['E1'], note: '委员会机关非领导职级：由本级委员会组织部部务会议研究审批、行文任命职级（E₁），不由委员会常委会决定' };
      /* 书记与副书记同口径：上级党委决定（A₁）→ 本级党委全会通过（A₁′）。
       * 注意政法委书记等「书记」称谓的工作部门正职不是党委正职——
       * isStandingDept 的部门先走下方部门分支，防止「任××市委书记」误写。
       * 但凡属调动/晋升任免（promote/reuse），按现实「下管一级」：副书记由上级
       * 委员会研究决定任免，本级只研究任用方向——只发上级一份，无本级后续文书
       * （2026-11-14 用户结合现实校准，如市委常委兼政法委书记 → 市委副书记）。 */
      if (/^(副)?书记$/.test(barePT) && !isStandingDept(c)) {
        if (c.type === 'reuse' || c.type === 'promote') {
          /* 地方正职书记兼民大主任（#294）：即使党委程序下管一级（本级不发党委任免文书），
           * 民大主任仍是本级民代会选举职务，独立发 B₁（选举程序与党委任免并行，职务分记）。 */
          var localChiefSecR = !central && kind === 'chief' && /^书记$/.test(String(c.title || ''));
          return { seq: localChiefSecR ? ['A1', 'B1'] : ['A1'], note: localChiefSecR
            ? '上级管理的委员会正职兼民大主任：上级委员会决定书记（A₁），本级民代会选举民大常委会主任（B₁），委员会职务与选举职务分别行文'
            : '上级管理的委员会副职：本级只研究任用方向，具体职务由上级委员会决定，只发上级一份（无本级后续文书）' };
        }
        /* 地方正职书记兼民大常委会主任（postpath.js:734 roles 双帽）：民大主任由本级
         * 民众代表大会选举（B₁），与书记（上级党委决定 A₁→本级全会通过 A₁′）是两套
         * 程序、两份文书，职务分记（2026-11-24 用户拍板贴现实）。
         * 中央层书记不兼民大主任（全国民大主任由政议局常委兼，postpath.js:733），
         * 副书记不兼民大主任（postpath.js:728 纪委书记是常委不兼人大主任）。 */
        var localChiefSec = !central && kind === 'chief' && /^书记$/.test(String(c.title || ''));
        return { seq: localChiefSec ? ['A1', 'A1p', 'B1'] : ['A1', 'A1p'], note: localChiefSec
          ? '地方委员会书记兼民大常委会主任：上级委员会决定书记（A₁）→本级委员会全会通过（A₁′）→本级民代会选举民大常委会主任（B₁），委员会职务与选举职务分别行文'
          : '委员会正副职：上级委员会决定 → 本级委员会全会通过' };
      }
      if (kind === 'chief') {
        /* 已是本级委员会常委的人（市委副书记/常委）兼任组织部部长、政法委书记等
         * 常委部门正职：常委身份已在，不需上级再批准进常委会——本级党委研究决定
         * 兼任即可，只发本级一份（A₁′）（2026-11-14 用户结合现实校准：本级要发文）。 */
        if (isStandingDept(c) && (c.type === 'reuse' || c.type === 'promote') &&
            c.prev && c.prev.band === band && orgMembership(null, c.prev).committee) {
          return { seq: ['A1p'], note: '常委兼任部门正职（已有常委身份）：本级委员会研究决定兼任，只发本级一份' };
        }
        if (isStandingDept(c))
          return { seq: ['A1', 'A1p'], note: '委员会常委兼任部门正职：上级委员会批准进常委会 → 本级委员会决定任职' };
        return { seq: ['A1p'], note: '委员会工作部门正职：本级委员会决定任职（非常委兼任部门）' };
      }
      if (kind === 'exec')
        return { seq: ['A1p'], note: '委员会工作部门常务副职：本级委员会决定' };
      if (kind === 'inner' && /^(副)?主任$/.test(barePT))
        return { seq: ['A1p'], note: '委员会工作部门负责人（政策研究室/办公厅等非常委兼任单位）：本级委员会决定任职' };
      return { seq: ['A1p'], note: '委员会工作部门副职：本级委员会决定（委员会内部任免，不进人大、不走政府）' };
    }

    /* 民大常委会（民众代表大会常设机关＝民大常委会）：
     *  · 主任／副主任／秘书长／委员：本级民代会选举（大会主席团提名）；
     *  · 专门委员会主任委员／副主任委员：本级民代会表决通过（同 B₁ 口径）；
     *  · 机关内设机构（办公厅／工作委员会）负责人：本级民大常委会任免。 */
    if (sys === 'peoplecongress') {
      if (kind === 'chief' || kind === 'deputy' || kind === 'exec')
        return { seq: ['B1'], note: '民大常委会正副职／专门委员会主任委员：本级民众代表大会选举（专门委员会为大会表决通过）' };
      if (kind === 'staff' || kind === 'clerk')
        return { seq: ['E1'], note: '民大机关非领导职务：本机关任免' };
      return { seq: ['B2'], note: '民大机关内设机构负责人：本级民大常委会任免' };
    }

    /* 非领导职务（科员 / 主任科员）：本级机关自任（乡镇的由乡镇政府发文，m15059）。 */
    if (kind === 'staff' || kind === 'clerk') {
      return { seq: ['E1'], note: '非领导职务（职级）：本部门/单位直接任免通知自任' };
    }

    /* 政府序列（m15061）：政府正副职→上级提名＋当地民大常委会表决；
     * 组成部门正职→本级委员会提名＋民大常委会表决；组成部门副职→当地政府自行任命。 */
    var P = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    var isGovChief = P && P.GOV_CHIEF ? P.GOV_CHIEF.test(c.title || '') : false;

    /* m23038 全链路校准：政府正职由**本级民众代表大会选举**产生（不是民大常委会表决），
     * 上级委员会只提名为候选人——对应现实的「省委提名、省人代会选举」。 */
    if (kind === 'chief' && isGovChief) {
      return { seq: ['A1', 'B1'], note: '政府正职：上级委员会提名为候选人 → 本级民众代表大会选举' };
    }
    /* m23350：政府组成部门的副职（含公安常务副局长）不进人大，由本级政府任免（C）；
     * 法检监副职在上面的 legal 分支已走民大常委会任免（B₂）。 */
    if (kind === 'exec' && sys === 'police') return { seq: ['C'], note: '公安常务副职：本级政府任免（行政）＋ 委员会任组委会副书记（内部）' };
    if (kind === 'deputy' && sys === 'police') return { seq: ['C'], note: '公安副职：本级政府任免（行政）＋ 委员会任组委会委员（内部）' };
    /* m 对齐 T21 第 15 行：公安局长由同级政府副职兼任，路径为
     * 上级委员会提名（A₁）→ 本级民大常委会决定任命（B₂）→ 政府明确分工（C）。
     * 公安部部长（national）不在此列，由国家级分支走 P₂。 */
    if (kind === 'chief' && sys === 'police') {
      /* 地方组织法第 8 条 / 第 44 条：政府副职由本级人大**选举**（B₁），
       * 政府组成部门正职由行政首长提请本级民大常委会**决定任命**（B₂）。
       * 「副县长兼公安局局长」是两顶职务、两条程序，不能只发 B₂ 一份。 */
      var PoParts = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
      var partsS = (PoParts && PoParts.appointmentParts) ? PoParts.appointmentParts({
        band: band, kind: kind, sys: sys, title: c.title,
        deptName: c.deptName || (c.org && c.org.top) || ''
      }) : [{ role: 'own', post: String(c.title || '') }];
      /* 凡多重任命岗位（parts>1）且前置职务由本级人大选举，均拆出 B₁，
       * 不只针对「副县长兼公安局长」这一个特例。 */
      var dualPol = partsS.length > 1 && band !== 'central' &&
        !!(partsS[0].elect || /副(?:县长|市长|省长|镇长)/.test(partsS[0].post));
      return {
        seq: dualPol ? ['A1', 'B1', 'B2', 'C'] : ['A1', 'B2', 'C'],
        note: dualPol
          ? '副县长兼公安局长：上级委员会提名 → 本级民大选举副县长（B₁）→ 民大常委会决定任命局长（B₂）→ 政府任职通知（C）'
          : '公安局长：上级委员会提名 → 民大常委会决定任命 → 政府明确分工（C）'
      };
    }
    /* 政府常务副职分两路（2026-11-14 用户实测校准）：
     *  · 进班子（常务副县长/副市长/副省长，GOV_DEPUTY 命中）：上级党委批准任常委
     *    与本级党委任组委会（党组）副书记合并为一份党委任命（A₁′），
     *    副县长这一选举职务由民大常委会决定任命（B₂），政府再明确常务分工（C）。
     *    不再发 A₀（组委会建议）与 GB（组委会文书并入 A₁′）。
     *  · 部门常务副职（常务副局长/副部长/副厅长）：同部门副职，本级政府任免（C），
     *    不进人大；组委会（党组）身份另发 GB。 */
    if (kind === 'exec') {
      var isExecLead = !!(P && P.GOV_DEPUTY && P.GOV_DEPUTY.test(String(c.title || '')));
      if (isExecLead) {
        /* 跨地区调任（A市常务副市长→B市常务副市长）：人未到任，新辖区党委无从
         * 「研究决定」，常委与组委会职务由上级党委会议直接决定（A₁），B₂/C 由新辖区走。 */
        var crossExec = c.type === 'reuse' && crossRegion(c, s);
        return crossExec
          ? { seq: ['A1', 'B2', 'C'], note: '跨地区调任常务副职：上级委员会直接决定任常委、组委会副书记 → 新辖区民大常委会任命 → 政府明确常务分工' }
          : { seq: ['A1p', 'B2', 'C'], note: '政府常务副职（进班子）：本级委员会合并任命（经上级委员会批准任常委＋任组委会副书记）→ 民大常委会任命 → 政府明确常务分工' };
      }
      return { seq: ['C'], note: '部门常务副职：本级政府任免（同部门副职，不进人大）' };
    }
    if (kind === 'chief') return { seq: ['A1p', 'B2'], note: '政府组成部门正职：本级委员会提名 → 民大常委会表决任命' };
    /* 副职分支：先区分「政府领导班子副职」与「政府组成部门副职」——二者任免主体完全不同。
     *  · 副县长/副市长/副省长/副镇长（政府副职，进班子）：由本级民大常委会个别任免（B₂），上级委员会提名（A₁）；
     *  · 副局长/副厅长/副部长/委员会副主任等（部门副职）：由本级人民政府直接任免（C），**不需人大、不需上级党委**。
     *  判据用标题（P.GOV_DEPUTY）而非 sys：真实职位数据 sys 统一为 'gov'，不能用已废弃的 'gov-dept' 区分。
     *  依据《地方各级人民代表大会和地方各级人民政府组织法》：政府正副职由人大选举／闭会期间民大常委会
     *        个别任免；秘书长、厅长、局长、委员会主任、科长由正职提请民大常委会决定任免；部门副职由本级政府任免。 */
    /* 同级重用·进班子（2026-11-14 用户补充）：现职即目标职务（同机关同职务），
     * 重用只是加委员会常委会身份——职务已由民大常委会任命在任，不重复提名/表决，
     * 只发上级委员会批准进常委会一份（A₁）。 */
    if (c.type === 'reuse' && kind === 'deputy' && sys === 'gov' && samePostAsPrev(c)) {
      return { seq: ['A1'], note: '进班子重用：职务延续，上级委员会批准进委员会常委会（A₁），不重复任命现职' };
    }
    if (kind === 'deputy') {
      var isGovLeadDeputy = (P && P.GOV_DEPUTY && P.GOV_DEPUTY.test(c.title || ''));
      if (isGovLeadDeputy) return { seq: ['A1', 'B2'], note: '政府副职（副县长/副市长等）：上级委员会提名 → 当地民大常委会表决任命' };
      return { seq: ['C'], note: '政府组成部门副职（副局长/副厅长/副部长等）：本级人民政府任免通知自任，不需人大/上级委员会' };
    }

    if (c.type === 'promote' || c.type === 'reuse') {
      return { seq: ['A1', 'B2'], note: '晋升/重用：上级决定 → 民大常委会任命' };
    }
    return { seq: ['C'], note: '平级调动：政府任免通知' };
  };

  /* 措辞红线校验（3.6.1）：返回违规说明或 null */
  AP.checkRedline = function (type, body) {
    if (type === 'A0' && /决定/.test(body)) return 'A₀ 只能建议/报请，不得出现「决定」';
    if ((type === 'A1' || type === 'A1p') && /决定任命/.test(body)) return 'A 类行政职务只「提名为…人选」，不得「决定任命」';
    if ((type === 'B1' || type === 'B2') && /常务(?!委员)/.test(body)) return 'B 类只写法定职务，「常务」只出现在 C';
    if (type === 'A1' && /决定任命为(县长|副市长|市长|省长|局长)/.test(body)) return 'A₁ 出现「决定任命为县长」= 越权';
    if ((type === 'P1') && /(提名|决定任命|批准)/.test(body)) return 'P₁ 委员会文件只写「选举／当选」，不得出现提名/决定任命/批准';
    /* 宪法第 62 条：国家级职务分「选举」与「根据提名决定人选」两类。
     * 旧红线一律禁「提名/决定任命」，与 doc.js P₂ verbs（已列「根据……提名，
     * 决定……」）自相矛盾，也把政务院组成人员误写成选举产生。现按类校验：
     *  · 决定类（政务院组成人员）：须写「根据…的提名…决定任命」；
     *  · 选举类（法检监正职、委员会职务）：只写「选举/当选」。 */
    if (type === 'P2' || type === 'P2d') {
      var isDecided = /根据(国家元首|政务院总理)的提名/.test(body);
      if (isDecided && !/决定任命/.test(body))
        return 'P₂ 决定类须写「根据…的提名…决定任命」（宪法第 62 条）';
      if (!isDecided && /(提名|决定任命|批准)/.test(body))
        return 'P₂ 选举类只写「选举/当选/通过」，不得出现提名/决定任命/批准';
    }
    if (type === 'P2d' && !/元首令/.test(body)) return '元首令段必须出现「元首令」字样（P0542）';
    return null;
  };

  /* 文件题名 */
  AP.docTitle = function (s, type, c) {
    var nm = s.name || '该同志';
    /* m22947：非领导职务（科员/主任科员）2019 年后是**职级**，
     * 文书标题按真实写法是「关于××同志职级晋升的通知」，不是「任职」。 */
    var nonLead = (c && (c.kind === 'staff' || c.kind === 'clerk'));
    switch (type) {
      case 'A0':  return '关于' + nm + '同志任职建议的报告';
      case 'A1':  return '关于' + nm + '同志任职的通知';
      case 'A1p': return '关于' + nm + '同志任职的通知';
      case 'B1':  return '选举结果公告';
      /* m23090：民大常委会对法院/检察院人员是「任免」，对政府组成人员才是「决定任命」 */
      case 'B2':  return (/court|procuratorate|supervisory/.test(postSys(c || {}))
        ? '关于任免' : '关于决定任命') + nm + '同志职务的通知';
      case 'C':   return '关于' + nm + '等同志任免的通知';
      case 'D':   return '关于' + nm + '同志任职的批复';
      case 'E1':  return nonLead ? ('关于' + nm + '同志职级晋升的通知') : ('关于' + nm + '同志任职的通知');
      case 'P1':  return '选举公告';
      case 'P2':  return '选举与决定公告';
      case 'P2d': return '元首令';
      default:    return '关于' + nm + '同志任职的通知';
    }
  };

  /* ---------------- 主入口 ---------------- */
  /* 主送机关（真实公文正文前一行，m22947 联网校准）：
   *   部门内部任免 →「机关各科室、各直属单位：」
   *   政府任免     →「各乡镇人民政府，县政府各部门：」
   *   委员会任免   →「各乡镇委员会，县委各部委，县政府各部门：」
   *   人代会公告   → 无主送（公告体） */
  AP.toLine = function (s, type, c) {
    var band = bandOfC(s, c);
    var self = AP.place(s, false, band), upper = AP.place(s, true, band);
    var central = band === 'central';
    /* 主送机关按**发文层级**映射，不能一律套 county 口径（审计 TOLINE）：
     * county＝各乡镇/县委；city＝各县（市、区）/市委；province＝各市（州）/省委；
     * town＝各村（居）/镇党委；national＝全国委员会/政务院。 */
    var toA1p = {
      county:   '各乡镇委员会，县委各部委，' + self + '人民政府各部门：',
      city:     '各县（市、区）委员会，市委各部委，市政府各部门：',
      province: '各市（州）委员会，省委各部委，省政府各部门：',
      town:     '各村（居）委员会，镇委员会各室：',
      central: '全国委员会各组成部门：'
    };
    var toC = {
      county:   '各乡镇人民政府，' + self + '人民政府各部门：',
      city:     '各县（市、区）人民政府，市政府各部门：',
      province: '各市（州）人民政府，省政府各部门：',
      town:     '各村（居）民委员会，镇属各站所：',
      central: '政务院各部门：'
    };
    switch (type) {
      case 'E1':  return '机关各科室、各直属单位：';
      case 'C':   return toC[band] || toC.county;
      /* 党委称谓统一走 cmtNameAt/upCmtName 规范简称（审计 CMTNAME），
       * 不再手写 self/upper + '委员会'（避免「随云县委员会：」）。 */
      case 'A0':  return upCmtName(band, upper, central) + '：';
      case 'A1':  return (isDisc(c) || postSys(c) === 'party')
        ? (cmtNameAt(band, self) + '：') : (self + '民大常委会：');
      case 'A1p':
        if (isDisc(c)) {
          var subL = { province: '各市（州）', city: '各县（市、区）', county: '各乡镇', town: '各行政村（社区）' }[band] || '各下级';
          return subL + '委员会，' + self + '纪律检查委员会各室：';
        }
        return toA1p[band] || toA1p.county;
      case 'D':   return (band === 'central' || band === 'province') ? '全国民大常委会：' : upper + '民大常委会：';
      default:    return '';
    }
  };

  AP.build = function (s, c, from) {
    var seq = AP.sequence(s, c, from);
    var y = AP.yearOf(s);
    var m = (s.date && s.date.m) || 1;
    var labelSet = ['一', '二', '三', '四', '五'];
    var files = seq.seq.map(function (type, i) {
      var body = bodyOf(candState(s, c), type, c);
      return {
        label: seq.seq.length > 1 ? ('【文件' + labelSet[i] + '】') : '【任命文件】',
        type: type,
        org: AP.orgName(s, type, c),
        docTitle: AP.docTitle(s, type, c),
        docNo: docNo(candState(s, c), type, i, c),
        to: AP.toLine(candState(s, c), type, c),
        seal: AP.BODY[type].seal,
        body: body,
        red: AP.checkRedline(type, body),
        dateText: y + '年' + m + '月15日'
      };
    });
    return {
      title: '任 ' + legalTitle(c),
      note: seq.note,
      display: AP.deptFull(s, c.display || (s.post && s.post.deptName) || '',
        (c && c.band) || (s.post && s.post.band) || 'county') || '',
      files: files
    };
  };

  /* --------------------------------------------------------------------------
   * 组委会（＝组委会）任免文书（用户 m22520：含任免，按现实组委会设计）
   * ----------------------------------------------------------------------------
   * 依据《组委会工作条例》：第十五条「组委会成员的任免一般由批准设立组委会
   * 的组委会织决定」、第十二条「组委会的设立由中央委员会或者本级地方委员会审批」，所以
   * 这份文书**不是**政府／民大／民大常委会发的，发文机关是批准设立它的委员会。
   * 红线（与 3.6.1 同理）：内部文书不得写「人民政府」「人民代表大会」「选举」
   * 「常务会议」「决定任命」——干部管理只写「研究决定：××同志任……」。 */
  /* 把「候选岗位」拼成临时状态，供组委会相关函数用。
   * 不这么做的话 boardOrg/place 会读到玩家**当前**岗位（晋升刚受理时新职尚未落地），
   * 组委会就会挂到旧单位上，文号与批准机关也跟着错（用户 m22520）。 */
  function candState(s, c) {
    c = c || {};
    var post = {};
    var src = (s && s.post) || {};
    Object.keys(src).forEach(function (k) { post[k] = src[k]; });
    post.band = c.band || bandOf(s);
    post.kind = c.kind || post.kind || 'chief';
    post.title = c.title || c.display || post.title || '';
    post.sys = c.sys || c.system || post.sys || 'gov';
    /* 降级/免职等场景传入的是**旧岗位**快照（offers.apply 在落地前抓取）：
     * 辖区字段必须跟着快照走，不能沿用落地后的新岗位——否则免职通知
     * 会被拼到新辖区的机关头上（文号、地名全错）。 */
    ['prov', 'city', 'county', 'town'].forEach(function (k) {
      if (c[k] != null) post[k] = c[k];
    });
    if (c.lv != null) post.lv = c.lv;
    if (c.dept || c.deptName) {
      post.deptName = c.dept || c.deptName;
      /* 给了新单位就把 org.top 一起换掉，否则组委会还挂在旧单位上（m23184 实测踩到） */
      if (!c.org) {
        var o0 = {};
        ((src && src.org) ? Object.keys(src.org) : []).forEach(function (k) { o0[k] = src.org[k]; });
        o0.top = post.deptName;
        post.org = o0;
      }
    }
    if (c.org) post.org = c.org;
    var st = Object.create(s || {});
    st.post = post;
    if (c.lv != null) st.lv = c.lv;
    return st;
  }
  AP.candState = candState;

  AP.boardDocNo = function (s, c) {
    var band = (c && c.band) || bandOf(s);
    var st = candState(s, c);
    var self = AP.place(st, false, band);
    var y = AP.yearOf(s);
    var n = 8 + (hash32(String((s.seed || 1) + '|board|' + y + '|' + ((c && c.title) || ''))) % 40);
    if (band === 'central') return '中委任〔' + y + '〕' + n + '号';
    return shortPlace(self) + '委任〔' + y + '〕' + n + '号';
  };

  AP.boardDoc = function (s, c) {
    var P = ST.cfg && ST.cfg.posts;
    if (!P || !P.boardSeat) return null;
    var f11 = P.centralPost && P.centralPost(c);
    if (f11) {
      if (!f11.boards.length) return null;
      var name = s.name || '该同志', org0 = '中央委员会';
      return { label:'【文件附】', type:'GB', org:org0, docNo:AP.boardDocNo(s,c),
        docTitle:'关于' + name + '同志组委会任职的通知', seal:'委员会（印章）', red:null,
        body:'经' + org0 + '批准：\n' + f11.boards.map(function (b) {
          return '　　' + name + '同志任' + b + '。';
        }).join('\n'),
        dateText:AP.yearOf(s) + '年' + ((s.date && s.date.m) || 1) + '月15日' };
    }
    /* 纪委是党的工作机关，本身不设党组（《党组工作条例》第二、七条）——
     * 正副职都不发 GB 文书（m24110）。此处必须前置判，因为 boardSeat 只拿到
     * kind/title/band，拿不到部门名，单靠称谓认不出「纪委」。 */
    if (isDisc(c)) return null;
    /* 党委机关、监察院（与纪委合署）不设党组——正副职都不发 GB 文书。 */
    if (/^(party|supervisory)$/.test(postSys(c || {}))) return null;
    /* 民大常委会：**机关内设机构**不设党组；常委会**领导班子**（主任/副主任/
     * 常务副主任）本身设党组——《党组工作条例》第七条「县级以上民大常委会设
     * 党组」。跨系统调任（如副省长→省民大常委会党组成员、副主任）须有党组
     * 席位文书（用户 2026-11-14）。national 层民大常委会主任由政议局常委兼任，
     * 沿用既有裁定不发党组文书（toptest C8）。 */
    if (postSys(c || {}) === 'peoplecongress') {
      var pcBand = (c && c.band) || bandOf(s);
      if (pcBand === 'central' || !/^(chief|deputy|exec)$/.test(String((c && c.kind) || ''))) return null;
    }
    /* 政府进班子常务副职（常务副县长/副市长/副省长）：组委会（党组）副书记身份
     * 已并入本级党委的合并任命文书（A₁′），不再单独发 GB（2026-11-14 用户校准）。 */
    if ((c && c.kind) === 'exec' && P.GOV_DEPUTY &&
        P.GOV_DEPUTY.test(String((c && c.title) || ''))) return null;
    /* 政府秘书长/办公室主任（2026-11-14）：组委会（党组）成员身份已并入本级
     * 党委任命文书（A₁′「任××人民政府组委会成员，提名任秘书长」）——
     * 「进班子不进级别」，不另发 GB。 */
    if (P.isGovSecretary && P.isGovSecretary({
      title: String((c && c.title) || ''),
      band: (c && c.band) || bandOf(s)
    })) return null;
    /* 同级重用·进班子：职务与组委会席位均延续，不重复发组委会文书 */
    if ((c && c.type) === 'reuse' && samePostAsPrev(c)) return null;
    var band = (c && c.band) || bandOf(s);
    var sys = postSys(c || {});
    var seat = P.boardSeat({
      kind: (c && c.kind) || 'chief', title: (c && c.title) || '', band: band, sys: sys,
      deptName: (c && c.deptName) || '', org: (c && c.org) || null
    });
    if (!seat) return null;
    var st = candState(s, c);
    var org = (ST.svc && ST.svc.postpath && ST.svc.postpath.boardOrg)
      ? ST.svc.postpath.boardOrg(st) : '';
    if (!org) org = AP.deptFull(st, (c && c.display) || '', band) || '本单位';
    var self = AP.place(st, false, band);
    var approver = P.boardApprover ? P.boardApprover(band, self) : (self + '委员会');
    var nm = s.name || '该同志';
    var quota = P.boardQuota ? P.boardQuota(band) : 7;
    /* 组委会（组委会）职务的内部身份：主任＝书记、副主任＝副书记、委员＝委员。
     * 现实文书就写「任××部组委会书记」，所以两顶帽子要同时出现（m23184）。 */
    var partyRole = seat === '主任' ? '书记' : (seat === '副主任' ? '副书记' : '委员');
    var seatText = seat;
    /* 现实口径（2026-11-13 核对公安部/央视/央广任免公告）：
     * 「经中共中央批准，××同志任公安部党委书记」「中央组织部有关负责同志宣布
     *   中央决定：××同志任公安部党委书记」，且「国务委员、政务院党组成员、
     *   公安部部长、党委书记」是分列的几顶职务。所以党内这一份写「批准」，
     *   不写「研究决定」；绑定兼任者还要并列写出上级机关的组委会成员身份。 */
    var reqGB = (P.concurrentOf) ? P.concurrentOf(c) : null;
    var hatLines = '';
    if (reqGB && reqGB.hats && reqGB.hats.length) {
      reqGB.hats.forEach(function (h) {
        if (/组委会(?:成员|书记|副书记)$/.test(h) && h.indexOf(org + '组委会') === 0) return;
        hatLines += '　　' + nm + '同志任' + h + '；\n';
      });
    }
    var body = '经' + approver + (band === 'central' ? '批准' : '研究决定') + '：\n' +
      hatLines +
      '　　' + nm + '同志任' + org + '组委会' + seatText + '；\n' +
      '　　' + org + '组委会由' + approver + '批准设立，由' + quota + '人以内组成，' + nm + '同志' +
      (seat === '主任' ? '主持组委会全面工作。' : '在组委会中按分工履行职责。') + '\n' +
      '　　组委会会议一般每月召开一次，讨论干部任免事项须三分之二以上成员到会。';
    return {
      label: '【文件附】',
      type: 'GB',
      org: approver,
      docTitle: '关于' + nm + '同志任' + org + '组委会' + seatText + '的通知',
      docNo: AP.boardDocNo(s, c),
      seal: '委员会（印章）',
      body: body,
      red: AP.checkBoardRedline(body, org, approver),
      dateText: AP.yearOf(s) + '年' + ((s.date && s.date.m) || 1) + '月15日'
    };
  };

  /* 派驻纪检监察组组长（m23184）：**不由本单位组委会任命**，由派出它的上级
   * 纪律检查委员会（架空：××纪律委员会）任命并派驻，组长参加组委会会议
   * （条例第十四条把「派驻本单位的纪检监察组组长」列为组委会其他成员来源）。 */
  AP.disciplineDoc = function (s, c) {
    var P = ST.cfg && ST.cfg.posts;
    var band = (c && c.band) || bandOf(s);
    var self = AP.place(s, false, band);
    var up = (band === 'central') ? '中央' : AP.place(s, true, band);
    var st = candState(s, c);
    var org = (ST.svc && ST.svc.postpath && ST.svc.postpath.boardOrg)
      ? ST.svc.postpath.boardOrg(st) : (AP.deptFull(st, (c && c.display) || '', band) || '本单位');
    var approver = (band === 'central') ? '中央纪律检查委员会' : (self + '纪律检查委员会');
    var nm = (c && c.supervisorName) || ST.content.personName(ST.svc.rng.at(s.seed || 1, 'jw|' + org));
    var y = AP.yearOf(s);
    var n = 3 + (hash32(String((s.seed || 1) + '|jw|' + y + '|' + org)) % 40);
    var body = '经' + approver + '研究决定：\n' +
      '　　' + nm + '同志任' + approver + '派驻' + org + '纪检监察组组长；\n' +
      '　　该同志作为驻在单位组委会成员，参加组委会会议，履行监督职责。';
    var code = (band === 'central') ? '中纪' : shortPlace(self) + '纪';
    return {
      label: '【文件附】', type: 'JW', org: approver,
      docTitle: '关于' + nm + '同志任' + org + '纪检监察组组长的通知',
      docNo: code + '任〔' + y + '〕' + n + '号',
      seal: '纪律检查委员会（印章）',
      to: org + '：',
      body: body,
      red: null,
      dateText: y + '年' + ((s.date && s.date.m) || 1) + '月15日'
    };
  };

  AP.checkBoardRedline = function (body, org, approver) {
    /* 被任命单位本身可能就是政府（「××县人民政府组委会」），这在现实里正是
     * 「××县人民政府组委会」，不算违规；要拦的是**发文机关／程序**用错口径。 */
    var t = String(body || '');
    if (org) t = t.split(org).join('');
    if (/人民代表大会|民大|选举|常务会议/.test(t)) {
      return '组委会（组委会）文书不得出现民大/选举/常务会议等政府或权力机关程序';
    }
    if (/决定任命/.test(t)) return '内部文书只写「研究决定：××同志任……」，不写「决定任命」';
    if (!/研究决定/.test(t)) {
      /* 国家级 GB 按设计（boardPack，m23184）写「经委员会中央批准」——发文机关
       * 就是委员会中央本身，不是本级委员会会议，故「批准」为合法措辞，不能误报
       * 缺「研究决定」。其它层级仍严格要求「经××委员会研究决定」。 */
      if (approver === '委员会中央' && /批准/.test(t)) return null;
      return '组委会任免须写明「经××委员会研究决定」';
    }
    return null;
  };

  /* 多顶复合岗（2026-11-14 考题校准）：按职务逐顶走完整任命流水，再按
   * 「党委提名(A₁/A₁p) → 民大(B₁选举/B₂决定任命) → 政府任免(C) → 本机关(E₁)」
   * 的法定顺序合并去重；组委会（党组）席位按**原岗位**只附一份 GB。
   * 各顶归各自实质机关：前置顶若是「副秘书长」这类政府本级职务而岗位挂在
   * 政府办，剥掉办公室后缀归本级政府（副秘书长不是办公室机关班子成员）。 */
  var MULTI_ORDER = { A1: 0, A1p: 1, B1: 2, B2: 3, C: 4, E1: 5, D: 6, P1: 7, P2: 8, P2d: 9 };
  function mergeMultiPack(s, c, from, parts) {
    var files = [], seen = {}, notes = [];
    var bandM = (c && c.band) || bandOf(s);
    parts.forEach(function (pt) {
      var sub = {};
      Object.keys(c).forEach(function (k) { sub[k] = c[k]; });
      sub.title = pt.post;
      sub.display = pt.post;
      var dn = String(sub.deptName || '');
      if (pt.role === 'pre' && /(?:办公室|办公厅)$/.test(dn)) {
        /* 前置顶归**本级政府**——副秘书长不是办公厅（室）机关的职务。政府口直接
         * 重建本级政府全称（××人民政府／政务院，辖区取候选岗自身），防止
         * 「中州省政府省政府副秘书长」这类双层辖区病句（2026-11-14 省级考题：
         * 省级 deptName 剥掉「办公厅」后只剩「省政府」，拼不全称）。 */
        if (postSys(sub) === 'gov') {
          sub.deptName = bandM === 'central'
            ? '政务院'
            : AP.place(candState(s, c), false, bandM) + '人民政府';
        } else {
          sub.deptName = dn.replace(/(?:办公室|办公厅)$/, '');
        }
        if (sub.org) sub.org = { mid: '', top: sub.deptName };
      }
      sub.kind = /副/.test(pt.post) ? 'deputy'
        : /(?:主任|局长|部长|厅长|院长|检察长|院长|主席|书记|秘书长|县长|市长|省长|镇长|总理)$/.test(String(pt.post).replace(/^常务/, '')) ? 'chief' : c.kind;
      var one = AP.appointPack(s, sub, from);   /* 单职务递归，不再含「兼」 */
      if (one && one.note) notes.push(pt.post + '：' + one.note);
      ((one && one.files) || []).forEach(function (f) {
        if (f.type === 'GB') return;            /* 组委会文书按原岗位统一附 */
        var key = f.type + '|' + f.body;
        if (seen[key]) return;
        seen[key] = 1;
        files.push(f);
      });
    });
    files.sort(function (a, b) {
      var oa = MULTI_ORDER[a.type] != null ? MULTI_ORDER[a.type] : 9;
      var ob = MULTI_ORDER[b.type] != null ? MULTI_ORDER[b.type] : 9;
      return oa - ob;
    });
    var CN = ['一', '二', '三', '四', '五', '六'];
    files.forEach(function (f, i) {
      f.label = files.length > 1 ? ('【文件' + (CN[i] || '附') + '】') : '【任命文件】';
    });
    var bd = AP.boardDoc(s, c);
    if (bd) {
      bd.label = '【文件' + (CN[files.length] || '附') + '】';
      files.push(bd);
    }
    return {
      title: '任 ' + legalTitle(c),
      note: '多重任命岗位（' + parts.map(function (p) { return p.post; }).join('＋') +
        '），各顶按任免主体分别行文' + (notes.length ? '；' + notes.join('；') : ''),
      display: AP.deptFull(s, c.display || (s.post && s.post.deptName) || '',
        (c && c.band) || (s.post && s.post.band) || 'county') || '',
      files: files,
      board: bd,
      kind: '任免',
      dateText: AP.yearOf(s) + '年' + ((s.date && s.date.m) || 1) + '月'
    };
  }

  AP.appointPack = function (s, c, from) {
    /* 多重任命（用户 2026-11-13 裁定：一岗多顶职务、任免主体不同的，逐顶单独行文）。
     * 绑定兼任（副县长兼公安局局长，REQUIRES 表，parts[0].gate 有值）已有专用
     * A₁+B₁+B₂+C 四联，不在此重复；这里只处理职务名自带「兼」的普通复合岗——
     * 如「市政府副秘书长兼办公室主任」：
     *   副秘书长（政府序列中层，非选举职务）→ C 本级人民政府研究决定任免；
     *   办公室主任（政府组成部门正职）→ A₁p 本级党委提名 → B₂ 民大常委会决定任命。
     * 例外：政府「秘书长兼办公室主任」（2026-11-14 用户裁定合并岗）是**一个建制岗**，
     * 两顶职务任免主体相同（本级党委 → 本级民大常委会），不拆分——与现实一致，
     * 一份民大常委会决定同写两职（衡阳/永州：「秘书长、市人民政府办公室主任」）。 */
    var PoM = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    if (PoM && PoM.appointmentParts && /兼/.test(String(c.title || '')) &&
        !(PoM.isGovSecretary && PoM.isGovSecretary({ title: c.title, band: (c && c.band) || bandOf(s) }))) {
      var partsM = PoM.appointmentParts({ band: (c && c.band) || bandOf(s), kind: c.kind,
        sys: c.sys, title: c.title, deptName: c.deptName || (c.org && c.org.top) || '' });
      if (partsM.length > 1 && partsM[0].gate === undefined) {
        return mergeMultiPack(s, c, from, partsM);
      }
    }
    var pack = AP.build(s, c, from);
    pack.kind = '任免';
    pack.procedure = '任命按程序办理，选定后下发任命通知并生效。';
    pack.note = (pack.note ? pack.note + '；' : '') + pack.procedure;
    pack.dateText = AP.yearOf(s) + '年' + ((s.date && s.date.m) || 1) + '月';
    /* 新岗位在组委会里有席位时，另附一份内部任免文书（组委会任免由批准的
     * 组委会织决定，与政府/民大常委会那几份不是一回事） */
    var bd = AP.boardDoc(s, c);
    if (bd) {
      var CN = ['一', '二', '三', '四', '五', '六'];
      bd.label = '【文件' + (CN[pack.files.length] || '附') + '】';
      pack.board = bd;
      pack.files = pack.files.concat([bd]);
      pack.note = (pack.note ? pack.note + '；' : '') + '另附组委会（组委会）任免，由批准设立的委员会发文';
    }
    return pack;
  };

  /* =====================================================================
   * 免职通知模板（用户 2026-11-09 定做）
   * ----------------------------------------------------------------------------
   * 免职通知和任职通知是两种公文：处分类职务变化——绩效/处分降级、劝退、
   * 撤职、开除——里「免」的那一半，任职模板套不上（A/B/C/E 讲的都是「任」）。
   * 口径与现实对齐：
   *   · 任免共用同一代字序列（「×政任〔年〕n号」既发任职通知也发免职通知），
   *     发文机关沿用任职决策表（3.6.2）同一张表——谁来任，就由谁免；
   *   · A₀（建议报告）、D（选举结果批准）、P₂d（元首令公布）三类程序性文书
   *     不参与免职；
   *   · B₁（大会选举产生职务）的免职按现实发生在大会闭会期间——由民大常委会
   *     决定免去，统一落 B₂ 口径；
   *   · 免职决定须经民大常委会作出的职务（keep 里含 B₂），党委文件只
   *     「提名免去」，「决定免去」写在常委会那一份——与任职侧
   *     「提名任 / 决定任命」两分口径对偶；
   *   · 撤职/开除走《处分决定》体（单份、由有权机关作出），劝退走
   *     《辞退决定》体（单份、由本机关作出）——不排任职那套文件序列。
   * ===================================================================== */

  /* 被免职务全称：党委/人大/法检监写机关全称+法定职务（legalPostName 一套），
   * 纪委写 discOrgan，政府主官写「××人民政府××长」，其余写部门全称+职务。 */
  function postTextOf(st, c, band) {
    var central = band === 'central';
    var self = AP.place(st, false, band);
    var sys = postSys(c);
    if (sys === 'party' || sys === 'peoplecongress' || sys === 'court' ||
      sys === 'procuratorate' || sys === 'supervisory') return legalPostName(self, c, central);
    if (isDisc(c)) return discOrgan(st, c, band) + legalTitle(c);
    var P = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    var t = String((c && c.title) || '').replace(/^常务/, '');
    if (P && P.CHIEF && P.CHIEF.test(t)) return self + '人民政府' + legalTitle(c);
    return postName(st, c, band);
  }

  function dismissBodyOf(st, type, c, opts, viaB2) {
    opts = opts || {};
    var name = st.name || '该同志';
    var band = bandOfC(st, c);
    var central = band === 'central';
    var self = AP.place(st, false, band);
    var upper = AP.place(st, true, band);
    var y = AP.yearOf(st);
    var m = (st.date && st.date.m) || 1;
    var date = y + '年' + m + '月15日';
    /* dismissBodyOf 的状态叫 st（candState），不是 s */
    var jie = (y - AP.baseOf(st)) % 5 + 1;
    var ci = (m % 4) + 1;
    var sys = postSys(c);
    var legal = legalTitle(c);
    var post = postTextOf(st, c, band);

    /* 撤职/开除：单份《处分决定》体 */
    if (opts.penalty === 'dismiss') {
      return '经' + AP.orgName(st, type, c) + '研究决定：给予' + name + '同志撤职处分，免去其' + post + '。';
    }
    if (opts.penalty === 'expel') {
      return '经' + AP.orgName(st, type, c) + '研究决定：给予' + name + '同志开除处分，解除其任用关系。' +
        (opts.transfer ? '其涉嫌违法问题移送司法机关依法处理。' : '');
    }
    /* 劝退：单份《辞退决定》体（本机关作出，走 E₁ 的机关/会议口径） */
    if (opts.quit) {
      var epq = e1Parts(st, c, band);
      return '经' + epq.orgC + epq.meetC + '研究决定：' + name + '同志连续两个年度考核不合格，' +
        '经离岗培训、转岗培训后考核仍不合格，按规定予以辞退，自' + date + '起解除任用关系。';
    }

    switch (type) {
      case 'A1': {
        /* 纪委/党内职务：上级党委直接免；法检监按法定程序提议免；
         * 须经常委会决定的（viaB2）只「提名免去」，与任职侧「提名任」对偶。 */
        if (isDisc(c)) {
          return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：免去' + name + '同志' +
            discOrgan(st, c, band) + legal + '职务。';
        }
        if (sys === 'party') {
          var isSecA = /^(副)?书记$/.test(String(c.title || '').replace(/^常务/, ''));
          return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：免去' + name + '同志' +
            (isSecA ? (cmtNameAt(band, self) + legal) : orgTitle(partyOrgan(st, c, band, self), legal)) + '职务。';
        }
        if (sys === 'court' || sys === 'procuratorate' || sys === 'supervisory') {
          return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：提议免去' + name + '同志' +
            post + '职务，按法定程序办理。';
        }
        return '经' + date + upCmtTxt(band, upper, central) + '会议研究决定：' +
          (viaB2
            ? ('提名免去' + name + '同志' + post + '职务，按法定程序办理。')
            : ('免去' + name + '同志' + post + '职务。'));
      }

      case 'A1p': {
        if (isDisc(c)) {
          return '根据' + upCmtName(band, upper, central) + '决定，经' + cmtNameAt(band, self) +
            '全体会议通过：免去' + name + '同志' + discOrgan(st, c, band) + legal + '职务。';
        }
        if (sys === 'party') {
          var isSecP = /^(副)?书记$/.test(String(c.title || '').replace(/^常务/, ''));
          if (isSecP) {
            return '根据' + upCmtName(band, upper, central) + '决定，经' +
              cmtNameAt(band, self) + '全体会议通过：免去' + name + '同志' +
              cmtNameAt(band, self) + legal + '职务。';
          }
          return '经' + date + cmtNameAt(band, self) + '常委会' + '会议研究决定：免去' + name + '同志' +
            orgTitle(partyOrgan(st, c, band, self), legal) + '职务。';
        }
        if (central && sys === 'committee') {
          return '经' + date + '中央委员会（政议局主持日常工作）会议研究决定：免去' + name + '同志' +
            post + '职务。';
        }
        if (viaB2) {
          return '经' + date + cmtNameAt(band, self) + '常委会' + '会议研究决定：提名免去' + name +
            '同志' + post + '职务，按法定程序办理。';
        }
        return '经' + date + cmtNameAt(band, self) + '常委会' + '会议研究决定：免去' + name + '同志' +
          post + '职务。';
      }

      case 'B2': {
        var pl = pkPlace(self, central);
        var pet = petitionerOf(self, band, c);
        return '（根据' + pet + '提请，' + pl + '民大常委会第' + jie + '届第' + ci + '次会议' + date +
          '通过）决定免去：' + name + '的' + post + '。';
      }

      case 'C': {
        var Pc = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
        var tc = String(c.title || '').replace(/^常务/, '');
        var isGovC = Pc && Pc.CHIEF ? Pc.CHIEF.test(tc) : false;
        var target = isGovC ? (self + '人民政府' + legal) : post;
        return '经' + self + '人民政府研究决定：免去' + name + '同志' + target + '。';
      }

      case 'E1': {
        var ep2 = e1Parts(st, c, band);
        return '经' + ep2.orgC + ep2.meetC + '研究决定：免去' +
          name + '同志' + ep2.deptC + ep2.inner + '职务。';
      }

      case 'P1':
        return '经全国委员会第' + jie + '届全体会议决定：免去' + name + '同志' + legal + '职务。';

      case 'P2':
        return '第' + jie + '届全国民众代表大会第' + ci + '次会议决定：免去' + name + '同志' +
          (c.title || '') + '职务。';

      default:
        return '经研究决定：免去' + name + '同志' + post + '职务。';
    }
  }

  AP.dismissTitle = function (s, c, opts) {
    var nm = s.name || '该同志';
    opts = opts || {};
    if (opts.penalty === 'expel') return '关于给予' + nm + '同志开除处分的决定';
    if (opts.penalty === 'dismiss') return '关于给予' + nm + '同志撤职处分的决定';
    if (opts.quit) return '关于辞退' + nm + '同志的决定';
    return '关于免去' + nm + '同志职务的通知';
  };

  /* 主入口：s = 玩家状态（改岗前抓取），c = 旧岗位快照（lv/kind/band/sys/title/
   * deptName/org/prov/city/county/town，engine.postSnap 生成），opts 见上。
   * 返回结构与 appointPack 同形（files[] 内含 org/docTitle/docNo/to/seal/body/red/dateText）。 */
  AP.dismissPack = function (s, c, opts) {
    opts = opts || {};
    var st = candState(s, c);
    st._dismissPack = true;   /* 非晋升场景：不套用职级晋升的组织部审批主体 */
    var seq = AP.sequence(st, c, 'dismiss');
    var keep = [];
    (seq && seq.seq ? seq.seq : []).forEach(function (t) {
      if (t === 'A0' || t === 'D' || t === 'P2d') return;   /* 程序性文书不参与免职 */
      var t2 = (t === 'B1') ? 'B2' : t;                       /* 大会选举职务：闭会期间由民大常委会决定免去 */
      if (keep.indexOf(t2) < 0) keep.push(t2);
    });
    /* 撤职/开除/劝退：单份决定书，不排文件序列 */
    if (opts.penalty || opts.quit) keep = keep.slice(0, 1);
    if (!keep.length) keep = ['C'];
    var viaB2 = keep.indexOf('B2') >= 0 && !(opts.penalty || opts.quit);
    var y = AP.yearOf(s);
    var m = (s.date && s.date.m) || 1;
    var date = y + '年' + m + '月15日';
    var CN = ['一', '二', '三', '四', '五'];
    var files = keep.map(function (type, i) {
      var body = dismissBodyOf(st, type, c, opts, viaB2);
      return {
        label: (opts.penalty || opts.quit)
          ? '【免职文件】'
          : (keep.length > 1 ? ('【免职文件' + (CN[i] || (i + 1)) + '】') : '【免职文件】'),
        type: type,
        org: AP.orgName(st, type, c),
        docTitle: AP.dismissTitle(s, c, opts),
        docNo: docNo(st, type, i, c, '免职'),
        to: AP.toLine(st, type, c),
        seal: AP.BODY[type].seal,
        body: body,
        red: AP.checkRedline(type, body),
        dateText: date
      };
    });
    return {
      title: '免 ' + ((c && c.title) || '原职'),
      note: seq && seq.note,
      kind: opts.quit ? '辞退' : (opts.penalty ? '处分' : '免职'),
      dateText: y + '年' + m + '月',
      files: files
    };
  };

  /* ---------------- Node 环境导出 ---------------- */
  if (typeof module !== 'undefined' && module.exports) module.exports = AP;
  var _root = (typeof globalThis !== 'undefined') ? globalThis : ((typeof window !== 'undefined') ? window : global);
  _root.ST = _root.ST || {};
  _root.ST.content = _root.ST.content || {};
  _root.ST.content.appointDocs = AP;
})();
