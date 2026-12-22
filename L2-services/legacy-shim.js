/* ============================================================================
 * L2-services / legacy-shim.js —— 旧引擎退役后保留的活面（方案A，2026-12-20）
 * ----------------------------------------------------------------------------
 * 旧供给引擎（supply/pool/linkage/business-flow/apply/decision/generate/
 * instantiate/template/project/leader/mattertype/meeting）已全删；此处只留
 * 新核心与视图仍在读的函数：会议身份、项目辖区、条线判定、来源标签。
 * 无调用方的旧桩（decision/pool/meeting 路由预览/project 实体查询/
 * content.templates 空壳）已删，门禁断言其不存在。供给入口 gen 由
 * matter-core 尾部直接建立。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.svc = ST.svc || {};
  ST.content = ST.content || {};

  /* ---- project 活面：辖区/范围（career/engine/offers/save 在读）---- */
  var P = ST.svc.project = {};
  P.jurisdictionOf = function (post) {
    post = post || {};
    var band = post.band || 'county';
    var fields = band === 'central' ? []
      : band === 'province' ? ['prov'] : band === 'city' ? ['prov', 'city']
      : band === 'town' ? ['prov', 'city', 'county', 'town'] : ['prov', 'city', 'county'];
    var names = fields.map(function (k) { return post[k] || ''; });
    return JSON.stringify([band].concat(names.some(Boolean) ? names : [post.place || '']));
  };
  P.scopeOf = function (post) {
    post = post || {};
    return JSON.stringify([P.jurisdictionOf(post), post.sys || 'gov', post.deptName || '']);
  };
  /* 项目移交无钩子（2026-12-22 R3 删空操作 onTransfer）：离任快照认账
   * 走 matter-core noteTransfer/detectSeatSwitch，离任项目由继任者
   * 推进、本人按折减责任份额核验走 advanceProjects——都是真实行为，
   * 不需要 project 层再挂一个空调用。 */

  /* ---- meeting 活面：会议名/身份/参议资格（matter-core 授权程序在读）---- */
  var M = ST.svc.meeting = {};
  M.name = function (s, type) {
    var p = s.post || {}, b = p.band || 'county';
    if (b === 'central') return type === 'party' ? '政议局会议' : '政务院常务会';
    var place = p[{ town: 'town', county: 'county', city: 'city', province: 'prov' }[b]] || '本级';
    return type === 'party' ? place.replace(/[省市县区镇乡]$/, '') + ST.cfg.posts.cmtLabel(b) +
      (b === 'town' ? '会议' : '常委会') : place + '政府常务会议';
  };
  M.identities = function (s) {
    var id = ST.svc.office.describe(s), p = s.post || {}, Pc = ST.cfg.posts;
    var central = Pc.centralPost(p), hats = central ? central.hats : p.hats || [];
    var title = String(p.title || ''), partyChief = id.committee &&
      (id.kind === 'chief' || id.kind === 'chair');
    var cabinet = id.govHead || id.band === 'central' && !!central &&
      /^(总理|副总理|政务委员|政务院秘书长)$/.test(central.title);
    var govChief = cabinet && (central ? central.title === '总理' : id.kind === 'chief');
    var bureau = partyChief || hats.some(function (h) { return /^政议局(?:常委|委员)$/.test(h); });
    var party = id.band === 'central' ? bureau : partyChief || id.committee &&
      /^(副书记|常委|常务委员会委员)$/.test(title) || id.standing || govChief ||
      hats.some(function (h) { return /(?:委员会|委)(?:副书记|常委)$/.test(h); });
    var gov = cabinet || id.sys === 'gov' && !!Pc.isGovSecretary &&
      Pc.isGovSecretary({ title: title, band: id.band });
    return { party: !!party, gov: !!gov, partyChief: !!partyChief, govChief: !!govChief,
      partyDeputy: !!govChief && id.band !== 'central', office: id };
  };
  M.access = function (s, type, target) {
    target = target || {};
    var hats = M.identities(s), id = hats.office;
    var jurisdiction = P.jurisdictionOf(s.post);
    if (target.band && target.band !== id.band ||
        target.jurisdiction && target.jurisdiction !== jurisdiction)
      return { role: 'none', vote: false, chair: false, label: '无本级参议身份' };
    var member = type === 'party' ? hats.party : hats.gov;
    var chair = type === 'party' ? hats.partyChief : hats.govChief;
    var related = id.committee || id.govHead || !target.line || target.line === id.line ||
      (target.assists || []).indexOf(id.line) >= 0;
    return { role: chair ? 'chair' : member ? 'member' : related ? 'observer' : 'none',
      vote: type === 'party' && member, chair: chair,
      label: chair ? '主持' : member ? type === 'party' && hats.partyDeputy ? '参议·委员会副书记' : '参议'
        : related ? '列席汇报' : '无相关列席身份' };
  };
  /* ---- inst 活面：条线判定（entry/app 调试在读）---- */
  var I = ST.svc.inst = {};
  I.lineOf = function (s, pid) {
    if (ST.svc.office) {
      var identity = pid || ST.svc.office.describe(s);
      if (identity.committee) return 'party-lead';
      if (identity.unitSupport) return 'duty-' + identity.unitSupport;
      return identity.line;
    }
    return 'dept';
  };

  /* ---- template 活面：来源标签（view-events/lines 在读）---- */
  var T = ST.svc.template = {};
  T.SOURCE_META = {
    bureau:   { name: '上级交办', cls: 'src-bureau' },
    own:      { name: '本部门事务', cls: 'src-own' },
    people:   { name: '民生诉求', cls: 'src-people' },
    cross:    { name: '跨部门转交', cls: 'src-cross' },
    incident: { name: '突发事件', cls: 'src-incident' },
    derive:   { name: '久拖恶化', cls: 'src-derive' },
    follow:   { name: '办结后续', cls: 'src-derive' },
    key:      { name: '重点事项', cls: 'src-key' }
  };

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
