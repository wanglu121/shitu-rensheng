/* 会议是同一事务的办理程序。预览不改状态、不耗名额；决议随原案保存。 */
(function (ST) {
  'use strict';
  var M = ST.svc.meeting = {};
  function C() { return ST.cfg.meetings; }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function now(s) { return ST.svc.pool.monthIndex(s); }
  M.date = function (at) { return {y:Math.floor((at-1)/12),m:(at-1)%12+1}; };
  M.name = function (s, type) {
    var p = s.post || {}, b = p.band || 'county';
    if (b === 'central') return type === 'party' ? '政议局会议' : '政务院常务会';
    var place = p[{ town:'town', county:'county', city:'city', province:'prov' }[b]] || '本级';
    return type === 'party' ? place.replace(/[省市县区镇乡]$/, '') + ST.cfg.posts.cmtLabel(b) +
      (b === 'town' ? '会议' : '常委会') : place + '政府常务会议';
  };
  /* 帽子来自实际岗位、建制和明确兼任，不从 M/E 或高职级反推。 */
  M.identities = function (s) {
    var id = ST.svc.office.describe(s), p = s.post || {}, P = ST.cfg.posts;
    var central = P.centralPost(p), hats = central ? central.hats : p.hats || [];
    var title = String(p.title || ''), partyChief = id.committee &&
      (id.kind === 'chief' || id.kind === 'chair');
    var cabinet = id.govHead || id.band === 'central' && !!central &&
      /^(总理|副总理|政务委员|政务院秘书长)$/.test(central.title);
    var govChief = cabinet && (central ? central.title === '总理' : id.kind === 'chief');
    var bureau = partyChief || hats.some(function (h) { return /^政议局(?:常委|委员)$/.test(h); });
    var party = id.band === 'central' ? bureau : partyChief || id.committee &&
      /^(副书记|常委|常务委员会委员)$/.test(title) || id.standing || govChief ||
      hats.some(function (h) { return /(?:委员会|委)(?:副书记|常委)$/.test(h); });
    var gov = cabinet || id.sys === 'gov' && !!P.isGovSecretary &&
      P.isGovSecretary({ title:title, band:id.band });
    return { party:!!party, gov:!!gov, partyChief:!!partyChief, govChief:!!govChief,
      partyDeputy:!!govChief && id.band !== 'central', office:id };
  };
  M.access = function (s, type, target) {
    target = target || {};
    var hats = M.identities(s), id = hats.office;
    var jurisdiction = ST.svc.project.jurisdictionOf(s.post);
    if (target.band && target.band !== id.band ||
        target.jurisdiction && target.jurisdiction !== jurisdiction)
      return { role:'none', vote:false, chair:false, label:'无本级参议身份' };
    var member = type === 'party' ? hats.party : hats.gov;
    var chair = type === 'party' ? hats.partyChief : hats.govChief;
    var related = id.committee || id.govHead || !target.line || target.line === id.line ||
      (target.assists || []).indexOf(id.line) >= 0;
    return { role:chair ? 'chair' : member ? 'member' : related ? 'observer' : 'none',
      vote:type === 'party' && member, chair:chair,
      label:chair ? '主持' : member ? type === 'party' && hats.partyDeputy ? '参议·委员会副书记' : '参议'
        : related ? '列席汇报' : '无相关列席身份' };
  };
  /* 模板级 affair 索引（惰性建）：实例级 affair 会被视角变体覆盖，不能作闸。 */
  var tplAffairIndex = null, tplAffairList = null;
  function tplAffairOf(id) {
    var all = ST.content.templates;
    if (tplAffairList !== all) {
      tplAffairIndex = {};
      all.forEach(function (t) { tplAffairIndex[t.id] = t.affair || ''; });
      tplAffairList = all;
    }
    return tplAffairIndex[id] || '';
  }
  M.route = function (s, item, ins) {
    if (!C() || item && (item.incident || item.chain || item.follow || item.link || item.person) ||
        ins.scope === 'internal') return '';
    var id = ST.svc.office.describe(s);
    /* 路由取用：配置表是逐模板覆盖（低置信归类的议事内容、政府单会例外），
     * 表空时按类型声明的 session 取默认（第三波：deliberation 声明 both）。
     * 类型回退只认模板级 affair=deliberative 的审议事务——deliberation 类型组里
     * 另有 38 张办会筹备类（executive，拟稿端内容）不进会议程序，留待重归类。 */
    var route = C().routes[ins.tplId] || '';
    if (!route && tplAffairOf(ins.tplId) === 'deliberative') {
      var typeKey = ST.content.eventTypeOf ? ST.content.eventTypeOf(ins.tplId) : '';
      var tdef = typeKey && ST.content.eventTypes ? ST.content.eventTypes[typeKey] : null;
      var session = tdef && ST.svc.mattertype.get(tdef.key).session;
      route = session === 'both' || session === 'party' || session === 'gov' ? session : '';
    }
    /* 已创作的重大议事主题初始方案；落实、复核主题仍走原办理程序。 */
    var f = /^(party-lead|gov)\.F4\.(\d)\.[01]$/.exec(ins.tplId);
    if (f && id.leader && (ins.size >= 1.5 || id.committee || id.govHead))
      route = f[1] === 'party-lead' ? (f[2] === '0' || f[2] === '4' ? 'both' : 'party') :
        f[2] === '2' ? 'both' : ['0','1','5'].indexOf(f[2]) >= 0 ? 'gov' : '';
    if (!route) return '';
    var types = route === 'both' ? ['party','gov'] : [route];
    var target = { line:ins.ownerLine || ins.line };
    return types.some(function (t) { return M.access(s,t,target).role !== 'none'; }) ? route : '';
  };
  function roster(s, type, access, uid) {
    var hats = M.identities(s), p = s.post, central = p.band === 'central';
    var centralPost = central && ST.cfg.posts.centralPost(p);
    var chief = central ? '总理' : ({ province:'省长', city:'市长', county:'县长', town:'镇长' }[p.band] || '政府主官');
    var partyRows = [
      ['书记', 'direction'], [chief + '·委员会副书记', 'execution'], ['专职副书记', 'coordination'],
      ['组织工作常委', 'evidence'], ['纪律工作常委', 'law'],
      ['分管经济常委', 'resources'], ['分管民生常委', 'coverage']
    ];
    if (central) partyRows = [
      ['中央委员会主席','direction'], ['总理·政议局常委','execution'], ['民大主任·政议局常委','law'],
      ['纪律委员会书记·政议局常委','evidence'], ['政议局委员·经济','resources'],
      ['政议局委员·民生','coverage'], ['政议局委员·委员会事务','coordination']
    ];
    var govRows = [[chief,'direction'], ['常务副职','resources'], ['分管副职','execution'],
      ['其他副职','coverage'], ['政府秘书长','coordination']];
    if (central) govRows = [['总理','direction'],['副总理','resources'],['副总理','execution'],
      ['政务委员','coverage'],['政务院秘书长','coordination']];
    var rows = type === 'party' ? partyRows : govRows;
    var me = access.chair ? 0 : access.role !== 'member' ? -1 : type === 'party' ?
      hats.partyDeputy ? 1 : hats.office.committee ? 2 : hats.office.line === 'org' ? 3 :
        ['disc','supervisory'].indexOf(hats.office.sys) >= 0 ? 4 : 5 :
      ST.cfg.posts.isGovSecretary({title:p.title,band:p.band}) || /秘书长$/.test(p.title) ? 4 :
        /政务委员/.test(p.title) ? 3 : hats.office.kind === 'exec' ? 1 : 2;
    if (central && type === 'party' && !access.chair && access.role === 'member') {
      var title = ST.cfg.posts.centralPost(p);
      me = hats.govChief ? 1 : title && title.sys === 'peoplecongress' ? 2 :
        title && title.sys === 'disc' ? 3 : 6;
    }
    var rng = ST.svc.rng.at(s.seed, 'meeting-members:' + ST.svc.project.jurisdictionOf(p) + ':' + type);
    var result = rows.map(function (row, n) {
      var title = n !== me || access.chair || type === 'party' && hats.partyDeputy ? row[0] :
        type === 'gov' ? p.title : central ? centralPost ? ST.cfg.posts.centralPostTitle(centralPost) +
          '·' + ((centralPost.hats || []).filter(function (h) { return /^政议局/.test(h); })[0] || '政议局委员') : p.title :
          hats.office.committee ? p.title :
          hats.office.govHead ? p.title + '·委员会常委' : hats.office.dept + p.title + '·委员会常委';
      return { key:type + ':' + n, title:title, concern:row[1], chair:n === 0,
        member:true, me:n === me, name:n === me ? s.name || '你' : ST.content.personName(rng) };
    });
    if (access.role === 'observer') result.push({ key:type + ':report', title:hats.office.title,
      concern:'evidence', member:false, me:true, name:s.name || '你' });
    if (type === 'gov') ['财政部门','合法性审查部门'].forEach(function (name, n) {
      result.push({ key:type + ':adviser:' + n, title:name, concern:n ? 'law' : 'resources',
        member:false, me:false, name:ST.content.personName(rng) });
    });
    /* 书记始终最后发言；政府先听取讨论意见，再由行政首长作决定。 */
    return result.filter(function (r) { return !r.chair; }).concat(result.filter(function (r) { return r.chair; }));
  }
  function opinion(row, context, opt, action) {
    var hard = context.hard, pressure = context.pressure, load = context.load;
    var position = 'support', reason = '方案范围与责任清单相符，建议按期复报实际结果。';
    if (row.concern === 'evidence') {
      reason = '核对原始论证与不同意见，实施范围须与核验结论一致。';
      if (hard.evidence) { position = 'defer'; reason = '关键原始材料仍缺失，补证前不能确认整体范围。'; }
    } else if (row.concern === 'law') {
      reason = '法定权限、审批与会议决议分别留痕，按有权机关程序办理。';
      if (hard.permission || opt.decide === 'improper') {
        position = opt.decide === 'improper' ? 'reject' : 'defer';
        reason = '必要授权尚未具备，会议意见不能替代法定批准。';
      }
    } else if (row.concern === 'resources') {
      reason = '核对财力、同期承诺和在建任务，明确本期资源来源。';
      if (pressure + load >= 0.72) {
        position = pressure >= 0.95 ? 'defer' : 'modify';
        reason = '本期财力和承接能力不足，须收缩范围并单列余项。';
      }
    } else if (row.concern === 'execution' || row.concern === 'coordination') {
      reason = '落实单位须明确接口、责任人和反馈期限。';
      if (context.quality < 55 && action.approach !== 'coordinate') {
        position = 'modify'; reason = '论证和交接接口不足，建议先明确责任并调整安排。';
      }
    } else if (row.concern === 'coverage') {
      reason = action.approach === 'phased' ? '首期覆盖会缩小，余项不能写成整体办结。' :
        '须保障重点对象，核验覆盖情况和未解决诉求。';
    }
    if (row.me) {
      position = action.position;
      reason = row.member ? '本人保留所选意见，并承担对应决策与落实责任。' :
        '本人汇报拟案与材料，只列席说明，不参与表决或决定。';
    }
    return Object.assign(row, { position:position, reason:reason });
  }
  M.preview = function (s, item, ins, opt, action) {
    var route = M.route(s,item,ins);
    if (!route) return null;
    action = Object.assign({ approach:'original', position:opt.decide === 'tradeoff' ? 'modify' :
      opt.decide === 'procedural' ? 'defer' : opt.decide === 'improper' ? 'reject' : 'support' }, action || {});
    if (!C().approaches[action.approach] || !C().positions[action.position] ||
        action.final && ['adopt','modify','defer','reject'].indexOf(action.final) < 0) return null;
    var id = ST.svc.office.describe(s), owner = ST.svc.project.scopeOf(s.post);
    var resource = ST.svc.decision.resources(s,owner,action.except);
    var facts = ins.values && ins.values.caseFacts || {};
    var p = opt.policy && ST.cfg.decisionPlay.plans[opt.policy.plan];
    var factor = action.approach === 'phased' || opt.decide === 'tradeoff' ? 0.6 : 1;
    /* 拟稿实情（第三波）：审议类事务进会前先看承办端材料成色。
     * 材料烂（band=bad）与证据缺失同样构成硬条件不足——会上暂缓/否决时
     * 能点名是拟稿质量问题，追责能追到拟稿工序。 */
    var draft = ST.svc.mattertype && ST.svc.mattertype.draftOf ?
      ST.svc.mattertype.draftOf(s, ins, opt) : null;
    var context = { pressure:resource.pressure, load:(p ? p.load : 0.4) * ins.size * factor * 0.09,
      quality:(s.attrs.sub || 0) * 0.65 + (s.attrs.rep || 0) * 0.35,
      hard:{ evidence:(!!facts.evidence && facts.evidence !== 'complete') ||
          !!(draft && draft.band === 'bad'),
        permission:!!facts.scope && facts.scope !== 'independent',
        resource:facts.resource === 'unavailable' } };
    // 人脉只帮助会前协调，不进入表决质量、材料和财力硬条件。
    var types = route === 'both' ? ['party','gov'] : [route], prerequisite = true;
    var sessions = types.map(function (type) {
      var access = M.access(s,type,{line:ins.ownerLine || ins.line});
      var rows = roster(s,type,access,ins.uid).map(function (r) { return opinion(r,context,opt,action); });
      var votes = rows.filter(function (r) { return r.member; });
      var support = votes.filter(function (r) { return r.position === 'support'; }).length;
      var modify = votes.filter(function (r) { return r.position === 'modify'; }).length;
      var rejected = votes.filter(function (r) { return r.position === 'reject'; }).length;
      var blocked = context.hard.evidence || context.hard.permission || context.hard.resource ||
        context.pressure >= 0.95;
      var result = opt.decide === 'improper' || rejected > votes.length / 2 ? 'rejected' :
        !prerequisite || blocked || context.quality < 35 || opt.decide === 'procedural' ? 'deferred' :
        type === 'party' && support + modify <= votes.length / 2 ? 'deferred' :
        modify > 0 || factor < 1 || context.pressure + context.load >= 0.72 ? 'modified' : 'adopted';
      if (type === 'gov') {
        var final = access.chair ? action.final || (action.position === 'reject' ? 'reject' :
          action.position === 'defer' ? 'defer' : action.position === 'modify' ? 'modify' : 'adopt') :
          result === 'modified' ? 'modify' : result === 'deferred' ? 'defer' :
            result === 'rejected' ? 'reject' : 'adopt';
        if (final === 'reject') result = 'rejected';
        else if (final === 'defer') result = 'deferred';
        else if (final === 'modify' && !blocked && prerequisite && result !== 'rejected') result = 'modified';
        // 行政首长决定可保留不同意见；硬条件不足不能强行批准。
      }
      if (type === 'party') prerequisite = ['adopted','modified'].indexOf(result) >= 0;
      return { id:'session:' + now(s) + ':' + ST.svc.project.jurisdictionOf(s.post) + ':' + type,
        type:type, name:M.name(s,type), access:access, members:rows, result:result,
        rule:type === 'party' ? '集体研究、过半数同意；书记末位表态' : '集体讨论；行政首长负责并作出决定',
        votes:type === 'party' ? { support:support, modify:modify, reject:rejected, total:votes.length } : null,
        note:!prerequisite && type === 'gov' ? '须先完成委员会重大方向研究，政府不提前批准实施' :
          type === 'party' && route === 'both' ? '只研究方向、统筹和责任；具体实施仍由政府依法审议' :
            '决议不代替法定审批，实际成果待落实核验' };
    });
    var result = sessions.some(function (v) { return v.result === 'rejected'; }) ? 'rejected' :
      sessions.some(function (v) { return v.result === 'deferred'; }) ? 'deferred' :
      sessions.some(function (v) { return v.result === 'modified'; }) ? 'modified' : 'adopted';
    var authority = M.identities(s).partyChief ? 'party-chief' :
      M.identities(s).govChief ? 'gov-chief' :
        sessions.some(function (v) { return v.access.role === 'member'; }) ? 'member' : 'observer';
    return { v:1, id:'agenda:' + ins.uid, band:id.band, jurisdiction:ST.svc.project.jurisdictionOf(s.post),
      route:route, createdAt:now(s), title:ins.title, action:action, result:result, sessions:sessions,
      resource:resource, context:context, factor:result === 'modified' ? Math.min(0.6,factor) : factor,
      draft:draft,
      responsibility:copy(C().responsibilities[authority]), authority:authority,
      proposal:{ ins:copy(ins), opt:copy(opt) }, rounds:[] };
  };
  M.summary = function (meeting) {
    return meeting.sessions.map(function (v) { return v.name + '：' + C().results[v.result]; }).join('；');
  };
  M.credit = function (s, c, amount) {
    if (!c.meeting || c.meeting.credited) return;
    c.meeting.credited = true;
    c.meeting.implementation = c.status;
    c.meeting.credit = { at:now(s), pol:amount, responsibility:copy(c.meeting.responsibility),
      note:'按本人实际职责记一次；多重兼任不叠加领取' };
  };
  M.canReview = function (s, c) {
    return c.meeting && c.status === 'meetingDeferred' &&
      c.ownerScope === ST.svc.project.scopeOf(s.post);
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
