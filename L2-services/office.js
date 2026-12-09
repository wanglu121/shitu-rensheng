/* 岗位身份、任职变动和履职记录的共同边界。读取旧档不改写岗位。 */
(function (ST) {
  'use strict';
  var O = {}, BAND = { town: 0, county: 1, city: 2, province: 3, national: 4 }, identities = new WeakMap();
  function cfg() { return ST.cfg.posts; }
  function place(p) {
    var fields = ['prov', 'city', 'county', 'town'];
    return fields.slice(0, 4 - (BAND[p.band] || 0)).map(function (k) { return p[k] || ''; }).join('|');
  }
  O.describe = function (s, candidate) {
    var p = candidate || (s && s.post) || {}, C = cfg();
    var lv = candidate ? p.lv : s && s.lv;
    if (typeof lv !== 'number') lv = typeof p.lv === 'number' ? p.lv : 0;
    var stamp = [lv, p.band, p.sys, p.title, p.kind, p.dept, p.deptName, p.lineOrg, p.orgClass, p.line, p.standing,
      p.prov, p.city, p.county, p.town, p.org && p.org.top, p.org && p.org.mid, p.org && p.org.sec, p.org && p.org.sub].join('|');
    var cached = identities.get(p);
    if (cached && cached.stamp === stamp) return cached.value;
    var sys = C.sysOf(p), band = p.band || 'county', title = String(p.title || '');
    var org = p.org || {}, dept = String(org.top || p.lineOrg || p.deptName || '');
    var committee = (sys === 'party' || sys === 'committee') && (C.isCommitteeOrgan(p) ||
      band === 'national' && /^(政议局常委|政议局委员|委员会中央主席)$/.test(title));
    var govHead = !!(C.GOV_CHIEF.test(title) || C.GOV_DEPUTY.test(title)) &&
      !(ST.svc.postpath && ST.svc.postpath.invalidGovOffice(p));
    var kind = p.kind || 'staff';
    var grade = C.gradeOf(p), req = C.boundReqOf(p);
    var standing = !!p.standing || !!(grade && grade.standing) ||
      (sys === 'gov' && govHead && kind === 'exec');
    var scope = committee ? 'committee' : govHead ? 'government' :
      kind === 'staff' || kind === 'clerk' ? 'staff' : kind === 'inner' ? 'inner' : 'department';
    var canonicalLine = ST.svc.entry && ST.svc.entry.lineOf(dept);
    var line = p.line || canonicalLine || 'dept';
    /* 旧档曾把党委办记作gov；身份读取纠正路由，不改写玩家岗位或已办记录。 */
    if ((sys === 'party' || sys === 'committee') &&
        (canonicalLine === 'office' || canonicalLine === 'policy')) line = canonicalLine;
    if (committee) line = 'party-lead';
    var inner = [org.mid, org.sec, org.sub].filter(Boolean).join('·');
    var unitSupport = /人事|干部|组织|党建|机关党委/.test(inner) ? 'personnel' :
      /办公室|综合|文秘|机要|档案|后勤/.test(inner) ? 'office' : '';
    var authority = committee ? (kind === 'chief' || kind === 'chair' ? 'party-chief' : 'party-deputy') :
      scope === 'government' ? (kind === 'chief' ? 'gov-chief' : kind === 'exec' ? 'gov-exec' : 'gov-deputy') :
      scope === 'staff' ? 'prepare' : scope === 'inner' ? 'unit-review' :
      kind === 'chief' ? 'department-chief' : kind === 'exec' ? 'department-exec' : 'department-deputy';
    var role = ({ staff: 'C', clerk: 'C', inner: 'C', deputy: 'D', exec: 'E', chief: 'M', chair: 'P' })[kind] || 'C';
    var duty = committee ? (authority === 'party-chief' ? '主持党内议事、统筹干部和组织工作、督促班子履责' :
      '协助书记协调党群工作、审核分管议题、督办落实') :
      scope === 'staff' ? '承办材料核验与程序办理，提交有权负责人审定' :
      scope === 'inner' ? '组织本科室办理、复核业务材料，重大事项报机关班子' :
      scope === 'government' ? (authority === 'gov-chief' ? '主持政府工作，依法统筹辖区行政事务' :
        '按班子分工协调分管部门，重大事项提交政府集体决策') :
      kind === 'chief' ? '主持本机关业务，依法决定职责范围内事项' :
        '审核分管业务，组织落实机关班子决定';
    var value = { lv: lv, band: band, sys: sys, kind: kind, title: title, dept: dept, inner: inner,
      committee: committee, govHead: govHead, standing: standing, requires: req, scope: scope,
      line: line, unitSupport: unitSupport, role: role, authority: authority, duty: duty,
      leader: ['staff', 'clerk'].indexOf(kind) < 0,
      jurisdiction: band === 'national' ? 'national' : place(Object.assign({}, p, { band: band })),
      key: [band, place(Object.assign({}, p, { band: band })), dept, inner, title, lv, standing].join('|') };
    identities.set(p, { stamp: stamp, value: value });
    return value;
  };
  O.sameOffice = function (a, b) {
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
    var expected = type === 'promote' ? Math.min(ST.cfg.ranks.count - 1, a.lv + 1 + (s._skipLevel ? 1 : 0)) :
      type === 'demote' ? Math.max(0, a.lv - 1) : a.lv;
    if (type !== 'idle' && b.lv !== expected) return { ok: false, reason: '目标职级与变动类型不符' };
    if (type === 'idle' && b.lv !== a.lv && b.lv !== Math.min(ST.cfg.ranks.count - 1, a.lv + 1))
      return { ok: false, reason: '闲职安置只保留职级或按通过的晋升升一级' };
    if (ST.svc.postpath && ST.svc.postpath.invalidGovOffice(c))
      return { ok: false, reason: '政府本级职务不能挂在其他机关' };
    if (b.lv <= 1 && b.leader) return { ok: false, reason: '科员和主任科员职级不任领导职务' };
    if (b.band === 'town' && ['court', 'procuratorate', 'supervisory'].indexOf(b.sys) >= 0 &&
        ['chief', 'exec', 'deputy'].indexOf(b.kind) >= 0)
      return { ok: false, reason: '乡镇不设法检监院级领导岗位' };
    var grade = C.gradeOf(c);
    if (b.lv < 12 && grade && ['chief', 'exec', 'deputy'].indexOf(b.kind) >= 0 &&
        grade.careerLv !== b.lv) return { ok: false, reason: '职务与机关建制职级不符' };
    if (type === 'reuse' || type === 'rotate') {
      var same = O.sameOffice(a, b);
      var newIdentity = !a.standing && b.standing || a.kind !== 'exec' && b.kind === 'exec';
      if (same && a.title.replace(/^常务/, '') === b.title.replace(/^常务/, '') && !newIdentity)
        return { ok: false, reason: '同地同职，没有实际任职变动' };
      if (a.committee && /^(书记|主席)$/.test(a.title) && b.govHead && a.band === b.band)
        return { ok: false, reason: '党委主官转同级政府主官不属于重用或常规轮岗' };
      if (a.committee && a.title === '副书记' &&
          !(b.committee && (b.title === '副书记' || b.kind === 'chief')))
        return { ok: false, reason: '专职副书记不能按重用或轮岗降为普通副职、常委或部门岗位' };
      if ((a.committee && a.kind === 'chief' || a.govHead && a.kind === 'chief') &&
          !(b.committee && b.kind === 'chief' || b.govHead && b.kind === 'chief'))
        return { ok: false, reason: '地方主官不能以重用或轮岗转为普通部门岗位' };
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
        b.committee && !a.committee ? '转入党委领导岗位' :
        BAND[b.band] > BAND[a.band] ? '转到更高层级机关承担业务' :
        !same && a.dept === b.dept ? '保留主责身份，赴异地交流任职' :
        '保持职级与任职身份，调整职责或任职地区' };
    }
    return { ok: true, reason: type === 'promote' ? '按目标职级任职' :
      type === 'demote' ? '免去原职，按降低后的职级任职' : '按闲职安置规则任职' };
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
  O.consequence = function (s, tpl, personal) {
    var id = O.describe(s), copy = Object.assign({}, tpl), texts;
    copy.variants = null; copy.roles = [id.role];
    copy.phase = id.role === 'C' || id.role === 'D' ? 4 : 5;
    copy.size = id.role === 'C' ? 0.5 : id.role === 'D' ? 1 : Math.max(1.5, copy.size || 1.5);
    copy.affair = id.role === 'C' ? 'executive' : 'supervisory';
    copy.responsibility = { line: id.committee ? 'party-lead' : id.unitSupport ? 'duty-' + id.unitSupport : id.line };
    if (personal) texts = [
      '提交本人经办的完整记录与责任说明，配合有权机关核查，业务纠正交原单位按权限处理',
      '先说明已核清的本人参与事实，待核部分列明补证期限，接受责任核查范围扩大',
      '登记待核材料并申请核定本人责任，不代替原单位作业务决定',
      '隐去本人参与记录，把原决定责任推给接手人员'
    ];
    else if (id.committee) texts = [
      id.authority === 'party-chief' ? '主持集体研究整改责任，核对原决定与落实证据，督促有权机关纠正问题，不代替行政审批和个案办案' :
        '组织分管部门核对原决定与落实证据，提交整改和责任建议请党委研究，按决定督促有权机关落实',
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
    copy.opts = (tpl.opts || []).map(function (o) {
      var key = o.decide || ST.svc.inst.decisionKey(o.tier, o);
      var idx = ['accomplish', 'tradeoff', 'procedural', 'improper'].indexOf(key);
      return Object.assign({}, o, { text: texts[idx >= 0 ? idx : 2], startProject: null });
    });
    copy.body = String(copy.body || '') + '\n本轮职责：' + id.duty + '。';
    return copy;
  };
  ST.svc.office = O;
})(typeof window !== 'undefined' ? window.ST : global.ST);
