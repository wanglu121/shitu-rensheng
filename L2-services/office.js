/* 岗位身份、任职变动和履职记录的共同边界。读取旧档不改写岗位。 */
(function (ST) {
  'use strict';
  var O = {}, BAND = { town: 0, county: 1, city: 2, province: 3, central: 4 }, identities = new WeakMap();
  function cfg() { return ST.cfg.posts; }
  function place(p) {
    var fields = ['prov', 'city', 'county', 'town'];
    return fields.slice(0, 4 - (BAND[p.band] || 0)).map(function (k) { return p[k] || ''; }).join('|');
  }
  O.describe = function (s, candidate) {
    var p = candidate || (s && s.post) || {}, C = cfg();
    var lv = candidate ? p.lv : s && s.lv;
    if (typeof lv !== 'number') lv = typeof p.lv === 'number' ? p.lv : 0;
    var stamp = [lv, p.band, p.platformType, p.sys, p.title, p.kind, p.dept, p.deptName, p.lineOrg, p.orgClass, p.line, p.standing,
      p.core, p.circle, p.signal, p.pv, p.idle,
      p.prov, p.city, p.county, p.town, p.org && p.org.top, p.org && p.org.mid, p.org && p.org.sec, p.org && p.org.sub,
      p.seat, p.seatNo, Array.isArray(p.hats) ? p.hats.join(',') : '',
      Array.isArray(p.areas) ? p.areas.join(',') : '',
      p.highConfig && p.highConfig.localBand, p.highConfig && p.highConfig.seat].join('|');
    var cached = identities.get(p);
    if (cached && cached.stamp === stamp) return cached.value;
    var sys = C.postSys(p), band = p.band || 'county', title = String(p.title || '');
    var org = p.org || {}, dept = String(org.top || p.lineOrg || p.deptName || '');
    var kind = p.kind || 'staff';
    /* 街道办保留县级行政层级（职级/入职/晋升池），玩法平台单独按乡镇街道属地处理。 */
    var platformType = p.platformType || (/街道/.test(dept) ? 'street' : band === 'town' ? 'township' : 'department');
    var territorial = platformType === 'street' || platformType === 'township';
    var affairBand = territorial ? 'town' : band;
    var committee = (sys === 'party' || sys === 'committee') && (C.isCommitteeOrgan(p) ||
      platformType === 'street' && /^(书记|副书记)$/.test(title) ||
      band === 'central' && /^(政议局常委|政议局委员|中央委员会主席)$/.test(title));
    var govHead = (!!(C.GOV_CHIEF.test(title) || C.GOV_DEPUTY.test(title)) ||
      platformType === 'street' && sys === 'gov' && ['chief', 'exec', 'deputy'].indexOf(kind) >= 0) &&
      !(ST.svc.postpath && ST.svc.postpath.invalidGovOffice(p));
    var grade = C.gradeOf(p), req = C.boundReqOf(p);
    var standing = !!p.standing || !!(grade && grade.standing) ||
      (sys === 'gov' && govHead && kind === 'exec');
    var scope = committee ? 'committee' : govHead ? 'government' :
      kind === 'staff' || kind === 'clerk' ? 'staff' : kind === 'inner' ? 'inner' :
      territorial ? 'territorial' : 'department';
    var canonicalLine = ST.svc.entry && ST.svc.entry.lineOf(dept);
    var line = p.line || canonicalLine || 'dept';
    if (territorial && sys === 'gov') line = 'gov';
    var DP0 = ST.cfg.deptprofiles;
    if (canonicalLine && (!DP0 || !DP0.isNamed || !DP0.isNamed(line) ||
        ['disc','govOffice','tech','data','water','fsr'].indexOf(line) >= 0))
      line = canonicalLine;
    /* 旧档曾把党委办记作gov；身份读取纠正路由，不改写玩家岗位或已办记录。 */
    if ((sys === 'party' || sys === 'committee') &&
        (canonicalLine === 'office' || canonicalLine === 'policy')) line = canonicalLine;
    if (committee) line = 'party-lead';
    var units = [org.mid, org.sec, org.sub].filter(Boolean), inner = units.join('·');
    var personnelUnit = /^(?:机关委员会|(?:离退休)?人员管理|人事(?:教育|管理|劳动|教育培训)?|机关组织建设|教育培训|干部人事)(?:司|局|处|科|股|室)?$/;
    var officeUnit = /^(?:办公室|机关事务|行政后勤|后勤保障|文秘|文电|机要|综合事务|综合)(?:司|局|处|科|股|室)?$/;
    // 组织部的干部工作、两办的文电档案、数统局的综合统计都是本线业务。
    var unitSupport = (line !== 'org' && units.some(function (u) { return personnelUnit.test(u); })) ? 'personnel' :
      (['office','govOffice','policy'].indexOf(line) < 0 && units.some(function (u) { return officeUnit.test(u); })) ? 'office' : '';
    var authority = committee ? (kind === 'chief' || kind === 'chair' ? 'party-chief' : 'party-deputy') :
      scope === 'government' ? (kind === 'chief' ? 'gov-chief' : kind === 'exec' ? 'gov-exec' : 'gov-deputy') :
      scope === 'staff' ? 'prepare' : scope === 'inner' ? 'unit-review' :
      kind === 'chief' ? 'department-chief' : kind === 'exec' ? 'department-exec' : 'department-deputy';
    var role = ({ staff: 'C', clerk: 'C', inner: 'C', deputy: 'D', exec: 'E', chief: 'M', chair: 'P' })[kind] || 'C';
    var duty = committee ? (authority === 'party-chief' ? '统筹重大方向与部署、主持集体议事、协调班子并督促落实' :
      '协助书记协调组织与群团工作、审核分管议题、督办落实') :
      scope === 'staff' ? '承办材料核验与程序办理，提交有权负责人审定' :
      scope === 'inner' ? '组织本科室办理、复核业务材料，重大事项报机关班子' :
      scope === 'government' ? (platformType === 'street' ?
        (kind === 'chief' ? '主持街道办事处工作，统筹辖区社区服务、综合治理与属地协调' :
          '按街道班子分工协调社区与属地事项，重大事项提交集体决策') :
        authority === 'gov-chief' ? '主持政府工作，依法审定行政方案、统筹资源并组织实施；以委员会副书记身份参与本级委员会议事' :
        '按班子分工协调分管部门，重大事项提交政府集体决策') :
      kind === 'chief' ? '主持本机关业务，依法决定职责范围内事项' :
        '审核分管业务，组织落实机关班子决定';
    var areas = p.areas && p.areas.length ? p.areas : ST.svc.postpath && ST.svc.postpath.govAreas(s || {}, p) || [];
    /* 岗位含金量随身份走：择岗落地的 signal/core 是真源；入职岗
     * 与旧档缺字段时按条线档位+部门核心度现算，不回写岗位。 */
    var DP = ST.cfg.deptprofiles;
    var postCore = typeof p.core === 'number' ? p.core :
      (DP && DP.coreWeightOf ? DP.coreWeightOf(dept) : 0.70);
    var lineW = DP && DP.tierWeight ? DP.tierWeight(line) : 0.45;
    var contentValue = (lineW + postCore) / 2;
    if (committee || govHead || standing) contentValue = Math.max(contentValue, 0.85);
    var signal = p.idle ? 'edge' :
      ['reuse', 'train', 'level', 'edge'].indexOf(p.signal) >= 0 ? p.signal :
      contentValue >= 0.70 ? 'reuse' : contentValue >= 0.45 ? 'train' : 'level';
    var value = { lv: lv, band: band, affairBand: affairBand, platformType: platformType, territorial: territorial,
      core: postCore, circle: typeof p.circle === 'number' ? p.circle : 0,
      signal: signal, pv: typeof p.pv === 'number' ? p.pv : null, idle: !!p.idle,
      sys: sys, kind: kind, title: title, dept: dept, inner: inner, areas:areas,
      /* 真实落岗身份包透传（纵向收官审计阻断1）：sysCandidate 的裸标题
       * （主席/副总理/副主任/院长/书记）本身分不出席位，seat/seatNo/
       * hats/highConfig 才是席位真源，下游 seatProfileFor/playerTeamRole
       * 必须优先按这些字段判定，不再靠标题反推。deptName 供简报与
       * 非条线文本用真实机关名，不再泛称局机关/中央机关。 */
      seat: p.seat || null, seatNo: p.seatNo == null ? null : p.seatNo,
      hats: Array.isArray(p.hats) ? p.hats.slice() : [],
      highConfig: p.highConfig ? { localBand: p.highConfig.localBand || null,
        seat: p.highConfig.seat || null } : null,
      deptName: p.deptName || dept,
      committee: committee, govHead: govHead, standing: standing, requires: req, scope: scope,
      line: line, unitSupport: unitSupport, role: role, authority: authority, duty: duty,
      leader: ['staff', 'clerk'].indexOf(kind) < 0,
      jurisdiction: band === 'central' ? 'central' : place(Object.assign({}, p, { band: band })),
      prov: p.prov || null, city: p.city || null, county: p.county || null, town: p.town || null,
      place: band === 'central' ? null : platformType === 'street' ? (p.town || p.county || null) :
        band === 'province' ? (p.prov || null) : band === 'city' ? (p.city || null) :
        band === 'town' ? (p.town || null) : (p.county || null),
      key: [band, place(Object.assign({}, p, { band: band })), dept, inner, title, lv, standing, p.seat || ''].join('|') };
    identities.set(p, { stamp: stamp, value: value });
    return value;
  };
  O.sameOffice = function (a, b) {
    /* 内设科室不同即视为不同任职地（2026-12-12 审计 A4 推广）：此前只对中央层
     * 开这道口（部内跨司局/处室/科室是真实流动）；县乡科员/二主轮岗以本机关
     * 内换科室为主，同机关跨科室同样是真实任职变动，全层级统一口径。 */
    if ((a.inner || '') !== (b.inner || '')) return false;
    return a.band === b.band && a.jurisdiction === b.jurisdiction &&
      (a.committee && b.committee || a.dept === b.dept ||
        a.dept.replace(/^[省市县区镇]/, '') === b.dept.replace(/^[省市县区镇]/, ''));
  };
  O.assess = function (s, c, type) {
    if (!c || typeof c.lv !== 'number' || !c.title || !c.org) return { ok: false, reason: '岗位信息不完整' };
    var a = O.describe(s), b = O.describe(s, c), C = cfg();
    if (s.over) return { ok: false, reason: '本局已结束，不能任命' };
    if (type === 'promote' || type === 'reuse' || b.lv > a.lv) {
      if (ST.svc.punish && ST.svc.punish.frozen(s))
        return { ok: false, reason: '处分期内不得提拔或重用' };
      if (s.perf && s.perf.band === 'fail')
        return { ok: false, reason: '绩效不合格，暂缓提拔或重用' };
      if (s.perfPlan) return { ok: false, reason: '培训尚未期满考核，暂缓提拔或重用' };
    }
    var lateral = type === 'reuse' || type === 'rotate' || type === 'marginal';
    var sameRank = lateral && a.lv >= 12 && b.lv >= 12;
    var expected = type === 'promote' ? a.lv + 1 + (s._skipLevel ? 1 : 0) :
      type === 'demote' ? ST.cfg.ranks.demoteLevel(a.lv, ST.cfg.powers.demote.steps) : a.lv;
    if (type === 'promote' && (a.lv >= 12 || expected > 12) ||
        type !== 'idle' && !sameRank && b.lv !== expected) return { ok: false, reason: '目标职级与变动类型不符' };
    var sameIdleRank = type === 'idle' && ST.cfg.ranks.careerLevel(a.lv) === ST.cfg.ranks.careerLevel(b.lv);
    if (type === 'idle' && b.lv >= 11 &&
        (!C.centralPost(c) || b.sys !== 'peoplecongress'))
      return { ok:false, reason:'高层闲职安置须使用真实民大常委会席位' };
    if (type === 'idle' && !sameIdleRank && b.lv !== a.lv + 1 + (s._skipLevel ? 1 : 0))
      return { ok: false, reason: '闲职安置只保留职级或按通过的晋升升一级' };
    if (ST.svc.postpath && ST.svc.postpath.invalidGovOffice(c))
      return { ok: false, reason: '政府本级职务不能挂在其他机关' };
    if (b.lv <= 1 && b.leader) return { ok: false, reason: '科员和主任科员职级不任领导职务' };
    if (b.band === 'town' && ['court', 'procuratorate', 'supervisory'].indexOf(b.sys) >= 0 &&
        ['chief', 'exec', 'deputy'].indexOf(b.kind) >= 0)
      return { ok: false, reason: '乡镇不设法检监院级领导岗位' };
    var grade = C.gradeOf(c);
    if (b.lv < 11 && grade && ['chief', 'exec', 'deputy'].indexOf(b.kind) >= 0 &&
        grade.careerLv !== b.lv) return { ok: false, reason: '职务与机关建制职级不符' };
    if (lateral && a.lv >= 11 && c.seat) {
      if (s.post.seat === c.seat || !s.post.seat && a.title === b.title && O.sameOffice(a, b))
        return { ok:false, reason:'已在该席位任职' };
      return { ok:true, reason: sameRank ? '正国级常委分工调整' : '副国级同级交流' };
    }
    if (type === 'reuse' || type === 'rotate') {
      var same = O.sameOffice(a, b);
      var newIdentity = !a.standing && b.standing || a.kind !== 'exec' && b.kind === 'exec';
      if (same && a.title.replace(/^常务/, '') === b.title.replace(/^常务/, '') && !newIdentity)
        return { ok: false, reason: '同地同职，没有实际任职变动' };
      if (a.committee && /^(书记|主席)$/.test(a.title) && b.govHead && a.band === b.band)
        return { ok: false, reason: '委员会主官转同级政府主官不属于重用或常规轮岗' };
      if (a.committee && a.title === '副书记' &&
          !(b.committee && (b.title === '副书记' || b.kind === 'chief')))
        return { ok: false, reason: '专职副书记不能按重用或轮岗降为普通副职、常委或部门岗位' };
      /* 地方主官转普通部门岗位只禁同级/下级机关（市长→本市局长是降序）；
       * 转上级机关部门正职（市长→省厅长、县长→市局长）是常规平级上调，
       * 路径表 chiefReuse 本就如此组池（pathSeat），assess 不得与之矛盾
       * （2026-12-29 career-balance 多种子择岗候选被此条误拒）。 */
      if ((a.committee && a.kind === 'chief' || a.govHead && a.kind === 'chief') &&
          BAND[b.band] <= BAND[a.band] &&
          !(b.committee && b.kind === 'chief' || b.govHead && b.kind === 'chief'))
        return { ok: false, reason: '地方主官不能以重用或轮岗转为同级普通部门岗位' };
      if (a.standing && !b.standing && BAND[b.band] <= BAND[a.band])
        return { ok: false, reason: '常委身份不能在重用或轮岗中无故丢失' };
      if (type === 'reuse') {
        var weights = { staff: 0, clerk: 0, inner: 1, deputy: 2, exec: 3, chief: 4, chair: 5 };
        if (!a.committee && !a.govHead && !b.committee && !b.govHead &&
            BAND[b.band] <= BAND[a.band] && weights[b.kind] < weights[a.kind])
          return { ok: false, reason: '重用不能降低本机关领导职责' };
        var PP = ST.svc.postpath;
        var ac = PP.circleOf(Object.assign({}, s.post, { lv: a.lv }));
        var bc = PP.circleOf(c);
        if (BAND[b.band] <= BAND[a.band] && bc + 0.001 < ac)
          return { ok: false, reason: '重用不能降低同级决策身份' };
      }
      return { ok: true, reason: newIdentity ? '增加常委或常务职责' :
        b.committee && !a.committee ? '转入委员会领导岗位' :
        BAND[b.band] > BAND[a.band] ? '转到更高层级机关承担业务' :
        !same && a.dept === b.dept ? '保留主责身份，赴异地交流任职' :
        '保持职级与任职身份，调整职责或任职地区' };
    }
    return { ok: true, reason: type === 'promote' ? '按目标职级任职' :
      type === 'demote' ? '免去原职，按降低后的职级任职' : '按闲职安置规则任职' };
  };
  /* 履历读取教育、任职与处分；办事流水仍供事件责任与后续使用。 */
  function resumeMonth(r) { return ((r.y || 1) - 1) * 12 + (r.m || 1) - 1; }
  function resumeDate(n) { return { y: Math.floor(n / 12) + 1, m: n % 12 + 1 }; }
  function conciseTitle(t) {
    return String(t || '').replace(/（(?:分管|协助)[^）]*）/g, '').trim();
  }
  function resumePost(s) {
    var PP = ST.svc.postpath, p = s.post || {}, roles = PP && PP.roles ? PP.roles(s) : {};
    /* 辖区 + 机关全称去重复（用户 2026-12-13 截图：档案履历出现
     * 「在临江省 临江省金融资产监督管理委员会…担任…」）。统一走 postpath 的
     * joinPlaceOrg，与岗位行同口径；无新函数时回落到旧拼接保证兼容。 */
    var loc = PP && PP.joinPlaceOrg ? PP.joinPlaceOrg(s)
      : { place: PP && PP.placePath ? PP.placePath(s) : p.place,
          org: PP && PP.orgPath ? PP.orgPath(s) : p.deptName };
    var location = [loc.place, loc.org].filter(Boolean).join(' ');
    var admin = p.guizhang && PP && PP.shortTitle ? PP.shortTitle(s) : roles.admin || p.title;
    var title = conciseTitle([roles.committee, roles.congress, roles.board, admin].filter(Boolean).join('，'));
    return { y: s.date.y, m: s.date.m, location: location, position: p.title || '',
      title: title, key: location + '|' + title };
  }
  function compactPosts(rows, now) {
    var out = [];
    rows.filter(function (r) {
      return r && r.title && r.y >= 1 && r.m >= 1 && r.m <= 12 && resumeMonth(r) <= now;
    }).map(function (r) { return Object.assign({}, r); })
      .sort(function (a, b) { return resumeMonth(a) - resumeMonth(b); })
      .forEach(function (r) {
        var last = out[out.length - 1];
        r.key = r.key || r.location + '|' + r.title;
        /* 月份是履历的最小粒度，同月多次调整显示最终任职。 */
        if (last && resumeMonth(last) === resumeMonth(r)) out.pop();
        last = out[out.length - 1];
        if (!last || last.key !== r.key) out.push(r);
      });
    return out;
  }
  function legacyPosts(s) {
    var rows = [];
    (s.docs || []).forEach(function (d) {
      if (d.kind !== '任免' || !/^任\s/.test(d.title || '') || !d.summary) return;
      var text = String(d.summary).replace(/（[^（）]*部门，pv [^（）]*）$/, '');
      var split = text.lastIndexOf(' · ');
      if (split < 0) return;
      var title = conciseTitle(text.slice(split + 3));
      rows.push({ y: d.y || 1, m: d.m || 1, location: text.slice(0, split).trim(),
        position: title.replace(/（[^）]*）/g, ''), title: title });
    });
    rows.sort(function (a, b) { return resumeMonth(a) - resumeMonth(b); });
    if (rows.length && resumeMonth(rows[0]) > 0) {
      var old = (s.postHis || [])[0], firstMove = resumeMonth(rows[0]);
      /* postHis只保留最近40岗；被截掉的首岗不能当作入职机关。 */
      if (old && old.y !== rows[0].y) old = null;
      var firstEvent = (s.cvLog || []).filter(function (c) {
        return c.ownerPlace && resumeMonth(c) < firstMove;
      })[0];
      var dept = old && old.dept || s.entry && s.entry.dept;
      var title0 = old && old.title || (s.docs || []).some(function (d) {
        return d.kind === '任免' && d.from === 0;
      }) && '科员';
      if (dept && title0) rows.unshift({ y: 1, m: 1,
        location: [firstEvent && firstEvent.ownerPlace, dept].filter(Boolean).join(' '),
        position: title0, title: title0 });
    }
    return rows;
  }
  function postStarts(s, changed) {
    var stored = Array.isArray(s.careerPosts) && s.careerPosts.length;
    var rows = compactPosts(stored ? s.careerPosts : legacyPosts(s), resumeMonth(s.date));
    var current = resumePost(s), last = rows[rows.length - 1];
    var since = Number.isFinite(s.lastMoveMonth) ? Math.max(0, s.lastMoveMonth) : 0;
    since = Math.min(since, resumeMonth(s.date));
    if (last && (last.key === current.key || !stored && last.location === current.location &&
        last.position === current.position)) {
      current.y = last.y; current.m = last.m;
      rows[rows.length - 1] = current;
    } else {
      var at = changed ? resumeMonth(s.date) : Math.max(since, last ? resumeMonth(last) : 0);
      Object.assign(current, resumeDate(at));
      rows.push(current);
    }
    return compactPosts(rows, resumeMonth(s.date));
  }
  /* 任职时保存独立快照，历史地区、机关和身份不随现岗改变。 */
  O.recordPost = function (s, changed) { s.careerPosts = postStarts(s, changed); };
  O.resume = function (s) {
    var starts = postStarts(s, false), rows = [], punishSeen = {};
    /* 教育履历：档内只有学历档位（无学校/专业/毕业年月），按入职年首列一条，
     * 不虚构院校；老档无 education 字段回落本科（与 state/ranks 口径一致）。 */
    var eduName = { bachelor: '本科毕业', master: '硕士研究生毕业',
      doctor: '博士研究生毕业' }[s.education] || '本科毕业';
    rows.push({ y: 1, m: 1, kind: '教育', title: eduName, body: '' });
    starts.forEach(function (p, i) {
      var next = starts[i + 1], end = next ? { y: next.y, m: next.m } :
        s.over ? { y: s.date.y, m: s.date.m } : null;
      rows.push({ y: p.y, m: p.m, end: end, active: !next && !s.over, kind: '任职',
        title: (p.location ? '在' + p.location : '') + '担任' + p.title, body: '' });
    });
    function penalty(p) {
      var name = p.name || p.title || '', key = resumeMonth(p) + '|' + name;
      if (!name || punishSeen[key]) return;
      punishSeen[key] = true;
      rows.push({ y: p.y || 1, m: p.m || 1, kind: '处分',
        title: '受到' + name + (/处分$/.test(name) ? '' : '处分'), body: p.note || p.summary || '' });
    }
    (s.punish || []).forEach(penalty);
    /* 兼容只有处分文书或审查结论的旧档；同一次处分不重复显示。 */
    (s.docs || []).forEach(function (d) {
      if (d.kind === '处分' && /^(警告|记过|记大过|撤职|开除)$/.test(d.title || '')) penalty(d);
    });
    (s.reviewLog || []).forEach(function (r) {
      if (r.outcome && r.outcome !== 'none') penalty(r);
    });
    return rows.sort(function (a, b) {
      return Number(!!a.active) - Number(!!b.active) || resumeMonth(a) - resumeMonth(b) ||
        Number(a.kind !== '教育') - Number(b.kind !== '教育');
    });
  };
  O.stats = function (s, year) {
    var id = O.describe(s), rows = (s.dutyLedger || []).filter(function (r) {
      return r.y === (year || s.date.y) && r.office === id.key;
    });
    var out = { count: rows.length, accomplish: 0, procedural: 0, tradeoff: 0, improper: 0, follow: 0, project: 0 };
    rows.forEach(function (r) {
      if (Object.prototype.hasOwnProperty.call(out, r.decide)) out[r.decide]++;
      if (r.follow) out.follow++;
      if (r.project) out.project++;
    });
    return out;
  };
  O.note = function (s, ins, rec) {
    var id = O.describe(s);
    s.dutyLedger = s.dutyLedger || [];
    if (s.dutyLedger.some(function (r) { return r.uid === rec.uid; })) return;
    s.dutyLedger.push({ uid: rec.uid, y: s.date.y, m: s.date.m, office: id.key,
      authority: id.authority, line: id.line, decide: rec.decide,
      follow: !!ins.follow, project: !!(rec.startProject || rec.projectId) });
    /* 最近五年记录供面板；完整选择档案仍在 cvLog 中。 */
    s.dutyLedger = s.dutyLedger.filter(function (r) { return r.y >= s.date.y - 4; });
  };
  /* 后续和恶化关乎原决定；按当前职责处理这一环，不借原模板的行政权限。 */
  O.consequence = function (s, tpl, personal, originOwner) {
    var id = O.describe(s), copy = Object.assign({}, ST.svc.inst.effectiveTpl(tpl,s)), texts;
    copy.variants = null; copy.roles = [id.role];
    copy.phase = id.role === 'C' || id.role === 'D' ? 4 : 5;
    copy.size = id.role === 'C' ? 0.5 : id.role === 'D' ? 1 : Math.max(1.5, copy.size || 1.5);
    copy.affair = id.role === 'C' ? 'executive' : 'supervisory';
    copy.responsibility = { line: id.committee ? 'party-lead' : id.unitSupport ? 'duty-' + id.unitSupport : id.line };
    if (copy.ownerScope === 'case') copy.ownerLine = originOwner || id.line;
    if (personal) texts = [
      '提交本人经办的完整记录与责任说明，配合有权机关核查，业务纠正交原单位按权限处理',
      '先说明已核清的本人参与事实，待核部分列明补证期限，接受责任核查范围扩大',
      '登记待核材料并申请核定本人责任，不代替原单位作业务决定',
      '隐去本人参与记录，把原决定责任推给接手人员'
    ];
    else if (id.committee) texts = [
      id.authority === 'party-chief' ? '主持集体研究整改责任，核对原决定与落实证据，督促有权机关纠正问题，不代替行政审批和个案办案' :
        '组织分管部门核对原决定与落实证据，提交整改和责任建议请委员会研究，按决定督促有权机关落实',
      '将已查清和待核责任分开提出整改建议，待核事项限期补证，接受本期整改范围缩减',
      '保留原决定与待核证据，按权限提交责任说明，未核实的落实情况不写成完成',
      '删去原决定中的关键记录，要求下属把未落实事项报成已经完成'
    ];
    else if (id.role === 'C') texts = [
      id.scope === 'staff' ? '核实原件与落实记录，拟具纠正建议报主管审定，按授权办理本人承办环节' :
        '组织科室复核原件与落实记录，提出纠正方案报机关审定，按授权督促经办环节落实',
      '先核实已具备证据的部分，缺口列明补核期限报主管，接受本期办理范围缩减',
      '保存原件与疑点清单报主管审定，未获授权前不代替机关作决定',
      '隐去原决定与缺口，未经授权直接报称已经落实'
    ];
    else texts = [
      id.kind === 'chief' ? '组织机关核对原决定与履行证据，按法定职责形成纠正安排，权限外事项交有权机关，独立办案依法进行' :
        '审核分管落实记录，按授权组织纠正经查明的问题，重大变更提交机关班子决定',
      '按授权处理事实已明部分，待核事项单列期限和责任，接受本期落实范围缩减',
      '保留原决定和待核事实，按权限提交责任与整改建议，未核实部分不宣称完成',
      '删改原决定掩盖未落实事项，要求下属按照纸面进度报完成'
    ];
    copy.opts = (copy.opts || []).map(function (o) {
      var key = o.decide || ST.svc.inst.decisionKey(o.tier, o);
      var idx = ['accomplish', 'tradeoff', 'procedural', 'improper'].indexOf(key);
      if (!personal && !id.committee && tpl.version >= 3) {
        /* 权限说明不再逐项追加（2026-12-13 用户纠偏：三个选项同一句
         * 「；你核对原始依据并报主管，单位决定按权限审定」重复三遍，
         * 经办前缀「拟办报主管：」更是同义反复）。权限边界由正文职责行
         * 交代，选项只留各自的实质动作。 */
        return Object.assign({}, o, { text:o.text.replace(/[。；]+$/, ''), startProject:null });
      }
      return Object.assign({}, o, { text: texts[idx >= 0 ? idx : 2], startProject: null });
    });
    /* 职责行只保留一份（2026-12-13 用户纠偏：后续卡职责行同义反复）：
     * 后续环节已按岗位追加「职责：…」时不再重复通用版。 */
    var bodyOut = String(copy.body || '');
    if (bodyOut.indexOf('职责：') < 0) bodyOut += '\n本轮职责：' + id.duty + '。';
    copy.body = bodyOut;
    return copy;
  };
  ST.svc.office = O;
})(typeof window !== 'undefined' ? window.ST : global.ST);
