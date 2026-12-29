/* 事务核心拆分文件：座位约束/旧模板种子适配/种子供给 [MC-07]~[MC-08]。
 * 与 matter-core.js 同属 MC 命名空间，私有符号经 MC._i（下文 I）共享；
 * 加载顺序见 index.html（原 [MC] 区块序），勿单独调序。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};
  /* ===== [MC-07] 座位约束与旧模板种子适配 ===== */
  /* ---- 第4步：座位约束与旧模板种子适配 ----
   * 旧模板只提供 seedId/line/topic/conflict/actorsHint/projectHint/scale。
   * tier/decide/mods/startProject/旧选项骨架一律不进入新核心；选项、动词、
   * 资源、期限、紧急度、影响和结算效果由 seatProfile 与冲突规模生成。
   * 县民政8个种子是新核心手工种子，其策略效果作为 curated hint 保留，
   * 但仍必须通过同一座位禁区与升级门槛校验。 */
  /* 定额全办（2026-12-25 wang 定，取代几选几）：科员 4 件；
   * 内设/部门正副职 6 件+1 会议；各系统班子成员 6 件+2 会议。
   * 中央 4 件事务+4 次会议只给副国级及以上干部（wang 同日
   * 纠正：说的是副国及以上，不是中央基层；中央部委科员/内设/
   * 副部长/部长仍按老规矩 4+0、6+1、6+1）。中央专属状态池
   * 质量口径不变，部委座位仍走中央池（matter-state-slot.js）。
   * inbox=事项+会议总格，quota=inbox（全部亲自办，无亲办挑选、
   * 无滑走交办/暂缓；拖延只能是件内选项）。必办/突发/审查/
   * 择岗在定额外。attention 字段保留为定额兼容口径。 */
  MC.PICK_SPECS = {
    staff: { tier: 'staff', matters: 4, meetings: 0, inbox: 4, quota: 4 },
    leader: { tier: 'leader', matters: 6, meetings: 1, inbox: 7, quota: 7 },
    team: { tier: 'team', matters: 6, meetings: 2, inbox: 8, quota: 8 },
    'vice-national': { tier: 'team', central: true, viceNational: true,
      matters: 4, meetings: 4, inbox: 8, quota: 8 }
  };
  /* 旧键别名（外部测试/旧档引用不崩，口径已是定额）。 */
  MC.PICK_SPECS['inner-deputy'] = MC.PICK_SPECS.leader;
  MC.PICK_SPECS.chief = MC.PICK_SPECS.leader;
  MC.PICK_SPECS['team-chief'] = MC.PICK_SPECS.team;
  MC.PICK_SPECS['central-team'] = MC.PICK_SPECS['vice-national'];
  /* 副国及以上判定：职级 lv≥11（副国11/正国12/主席13）、
   * 中央席位角色（主席/总理/副总理/政务委员/委员部长/两高/
   * 民大正副主任/监察委员会主任等 centralRoleOf 枚举）、政议局常委/
   * 委员与政务委员帽子。部委正副职（部长正部 lv10、副部长
   * lv9、司长及以下）一律不算。临江书记2026-12-29 wang定版
   * 套副国4+4（政议局委员席），不再排除。 */
  MC.isViceNationalProfile = function (profile) {
    profile = profile || {};
    if (profile.kind === 'staff' || profile.kind === 'clerk' ||
        profile.kind === 'inner' || profile.scope === 'staff' ||
        profile.scope === 'inner' || profile.seat === 'staff')
      return false;
    if (profile.teamRole === 'linjiang' ||
        (profile.gaopei && profile.gaopei.key === 'centralLinjiang'))
      return true;
    if (profile.gaopei) return false;
    var role = profile.teamRole ||
      (MC.centralRoleOf ? MC.centralRoleOf(profile) : null);
    /* 只认中央席位角色枚举，地方 teamRole（secretary/secGen 等）
     * 不是副国。 */
    if ((profile.band === 'central' || profile.affairBand === 'central') &&
        role && /^(chairman|premier|npcChair|superv|office|vp[1-4]|org|prop|united|polaff|npcVice[2-4]?|linjiang|supervVice|govSecGen|police|court|proc)$/.test(role))
      return true;
    var lv = Math.max(profile.lv || 0, profile.careerLv || 0,
      profile.baseLv || 0);
    if (lv >= 11) return true;
    if (/副国级|正国级/.test(profile.rank || '')) return true;
    var hats = (profile.hats || []).join(' ');
    if (/政务委员|政议局常委|政议局委员/.test(hats)) return true;
    if (profile.band === 'central' || profile.affairBand === 'central')
      return /中央委员会主席|政议局常委|政议局委员兼|政务委员|副总理|全国民大常委会(?:主任|副主任)|中央纪委书记|中央纪委第一副书记|国家监察委员会主任|最高人民法院院长|最高人民检察院检察长|政务院秘书长/.test(profile.title || '') ||
        /^(?:政务院)?总理$/.test(profile.title || '');
    return false;
  };
  MC.quotaForProfile = function (profile) {
    profile = profile || {};
    var seat = profile.seat || '';
    if (MC.isViceNationalProfile(profile))
      return MC.PICK_SPECS['vice-national'];
    if (seat === 'staff' || profile.kind === 'staff' ||
        profile.kind === 'clerk' || profile.scope === 'staff')
      return MC.PICK_SPECS.staff;
    var team = profile.standing || profile.teamRole || profile.gaopei ||
      profile.scope === 'committee' || profile.scope === 'government' ||
      /^(party-chief|party-deputy|gov-chief|gov-deputy|gov-exec|standing-member|territorial-chief)$/.test(seat) ||
      (seat === 'territorial-deputy' && profile.kind !== 'inner') ||
      (MC.isLeadershipProfile && profile.title && MC.isLeadershipProfile(profile));
    return team ? MC.PICK_SPECS.team : MC.PICK_SPECS.leader;
  };
  MC.pickSpecForSeat = function (seat) {
    return MC.quotaForProfile({ seat: seat || '' });
  };
  I.seatProfile = function seatProfile(spec) {
    spec.lines = spec.lines || (spec.line ? [spec.line] : []);
    spec.resources = spec.resources || [];
    spec.verbs = spec.verbs || [];
    spec.forbidden = spec.forbidden || [];
    spec.escalationThreshold = spec.escalationThreshold || { minScale: 1, requiresAny: [] };
    /* 几选几（2026-12-21 wang 定稿）：科员 5 选 3、内设/副职 6 选 3、
     * 主官 6 选 4、班子正职 8 选 4。亲办按件计、大事占 1 件后果
     * 放大；会议沟通/圆融占 1 件、硬推/暂缓不占、未办自动缺席；
     * 超额仅突发可透支并扣健康。座位归类：
     * staff=科员；party/gov-chief=班子正职；其余 *-chief（含属地/
     * 部门/专线主官）=主官；内设与一切副职（含常务/常委成员/班子
     * 副职）=内设/副职。attention 字段保留为亲办额度兼容口径。 */
    var pick = MC.quotaForProfile(spec);
    spec.pickTier = pick.tier;
    spec.pickQuota = pick.quota;
    spec.matterQuota = pick.matters;
    spec.meetingQuota = pick.meetings;
    spec.attention = pick.quota;
    spec.inboxSize = pick.inbox;
    spec.returnCap = Math.floor(spec.inboxSize * 0.34);
    if (!spec.freshSeedCap) spec.freshSeedCap = Math.max(1, spec.inboxSize - spec.returnCap);
    return spec;
  }
  MC.SEAT_PROFILES = {
    'county-mca-chief': I.seatProfile({ id: 'county-mca-chief', title: '县民政局长', rank: '正科级',
      platform: 'department', system: 'gov', seat: 'department-chief', band: 'county', affairBand: 'county',
      line: 'mca', scope: 'department', jurisdiction: '全县民政条线',
      resources: ['民政专项资金', '救助与安置名额', '养老机构监管', '基层治理规则'],
      verbs: ['定名单', '调资金', '管机构', '定规则', '督办', '协调', '请示'],
      forbidden: ['管干部任免', '办纪律案件', '实施他线项目', '替社区街道处理日常个案', '直接核定社区收费', '决定社区书记人选'],
      escalationThreshold: { minScale: 3, requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk'] },
      attention: 3, crossLineRole: '核受益人' }),
    'county-head': I.seatProfile({ id: 'county-head', title: '县长', rank: '正处级',
      platform: 'territorial', system: 'gov', seat: 'gov-chief', band: 'county', affairBand: 'county',
      line: 'gov', lines: ['*'], scope: 'government', jurisdiction: '全县政府工作',
      resources: ['县级财政统筹', '政府部门分工', '重大项目推进', '属地协调'],
      verbs: ['统筹资金', '分配任务', '决定实施', '协调部门', '督办', '请示'],
      forbidden: ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
      escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'major-project', 'fiscal-risk', 'collective-complaint'] },
      attention: 4, crossLineRole: '统筹实施' }),
    'county-party-secretary': I.seatProfile({ id: 'county-party-secretary', title: '县委书记', rank: '正处级',
      platform: 'territorial', system: 'party', seat: 'party-chief', band: 'county', affairBand: 'county',
      line: 'party-lead', lines: ['*'], scope: 'committee', jurisdiction: '全县方向与干部队伍',
      resources: ['委员会常会议事', '干部任免建议与决定程序', '班子分工', '政治动员'],
      verbs: ['定方向', '管干部', '主持议事', '压实责任', '督办', '协调'],
      forbidden: ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'],
      escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'cadre', 'major-risk', 'direction'] },
      attention: 4, crossLineRole: '定方向并压实责任' }),
    'city-bureau-chief': I.seatProfile({ id: 'city-bureau-chief', title: '市局长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'department-chief', band: 'city', affairBand: 'city',
      line: 'mca', scope: 'department', jurisdiction: '全市民政条线',
      resources: ['市级条线资金分配', '区县考核口径', '市级试点', '督查通报'],
      verbs: ['分资金', '定口径', '压区县', '督查', '协调', '请示'],
      forbidden: ['直接决定一户待遇', '调动全市财政', '管区县干部任免', '实施他线项目'],
      escalationThreshold: { minScale: 4, requiresAny: ['cross-county', 'city-rule', 'city-funding', 'major-institution-risk'] },
      attention: 3, crossLineRole: '核受益范围与基层承接' }),
    'discipline-deputy': I.seatProfile({ id: 'discipline-deputy', title: '纪委副书记', rank: '正处级',
      platform: 'department', system: 'discipline', seat: 'discipline-deputy', band: 'city', affairBand: 'city',
      line: 'superv', scope: 'department', jurisdiction: '监督执纪与线索处置',
      resources: ['问题线索', '初核力量', '谈话函询', '纪律审查建议'],
      verbs: ['筛线索', '初核', '谈话函询', '提出处置建议', '督办整改'],
      forbidden: ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
      escalationThreshold: { minScale: 3, requiresAny: ['clue', 'discipline-risk', 'major-case'] },
      attention: 3, crossLineRole: '查责任线索' }),
    'provincial-division-chief': I.seatProfile({ id: 'provincial-division-chief', title: '省厅处长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'inner-chief', band: 'province', affairBand: 'province',
      line: 'mca', scope: 'inner', jurisdiction: '省厅分管业务处室',
      resources: ['政策草案', '资金分配建议', '试点方案', '督查清单'],
      verbs: ['拟政策口径', '提分配建议', '选试点建议', '督查', '请示', '协调'],
      forbidden: ['最终批准资金', '直接指挥县级个案', '决定市县干部', '替代厅长拍板'],
      escalationThreshold: { minScale: 3, requiresAny: ['province-rule', 'cross-city', 'policy'] },
      attention: 2, crossLineRole: '拟接口口径' }),
    'ministry-division-chief': I.seatProfile({ id: 'ministry-division-chief', title: '部委处长', rank: '正处级',
      platform: 'department', system: 'gov', seat: 'inner-chief', band: 'central', affairBand: 'central',
      line: 'mca', scope: 'inner', jurisdiction: '部委分管业务处室',
      resources: ['制度框架草案', '全国试点建议', '标准草案', '部省协调'],
      verbs: ['拟制度框架', '提试点建议', '拟标准', '协调部省', '请示'],
      forbidden: ['直接给县拨款', '指挥地方人事', '决定一户待遇', '替代部长拍板'],
      escalationThreshold: { minScale: 3, requiresAny: ['national-rule', 'cross-province', 'system-reform'] },
      attention: 2, crossLineRole: '拟全国接口标准' }),
    'street-director': I.seatProfile({ id: 'street-director', title: '街道主任', rank: '正科级',
      platform: 'street', system: 'gov', seat: 'territorial-chief', band: 'street', affairBand: 'town',
      line: 'gov', lines: ['*'], scope: 'territorial', jurisdiction: '街道辖区与社区',
      resources: ['社区网格', '属地协调', '救助初审', '物业与居民议事协调'],
      verbs: ['现场处置', '协调社区', '初审上报', '督办物业', '请示县级部门'],
      forbidden: ['定县级规则', '调县级专项资金', '决定救助待遇', '管干部任免'],
      escalationThreshold: { minScale: 1, requiresAny: [] },
      attention: 3, crossLineRole: '属地协调与初审' })
  };

  /* 座位对齐设定文档与岗位生成代码（docs/GLOBAL-SYSTEM-DESIGN.md、
   * L0-config/posts.js 建制表、deptprofiles 条线总册、office.describe）：
   * sys 五系统 + postSys 细分（disc/supervisory/court/procuratorate/police/
   * peoplecongress/party/gov）、orgClass 机关类、standing 入常、requires
   * 绑定兼任、boardSeat 组委会席位、条线 duties 共同决定座位约束，
   * 不只靠 8 个手写 profile。 */
  I.lineProfile = function lineProfile(line) {
    var DP = ST.cfg && ST.cfg.deptprofiles;
    return DP && DP.byId ? DP.byId(line) : null;
  }
  /* 真实落岗席位判定（审计阻断1）：sysCandidate 落岗只有裸标题
   * （主席/总理/主任/副总理/副主任/院长/书记/部长）+ seat/seatNo/
   * hats/highConfig。席位真源是这组字段：centralSeats 的 seat 形如
   * 'sys|dept|title|n'，副总理/民大副主任靠 seatNo 分席，第一席
   * 民大副主任靠 hats 政议局委员与 2/3/4 席区分，监察委员会主任靠
   * sys=supervisory+hats 中央纪委第一副书记与中纪委书记区分。
   * 输入可以是 office.describe 结果或已 enrich 的 profile。 */
  I.postSeatOf = function postSeatOf(x) {
    if (!x) return null;
    var seat = x.postSeat || x.seat;
    if (!seat || typeof seat !== 'string') return null;
    return (seat.indexOf('|') >= 0 || /^high-(county|city)-(standing|deputy)$/.test(seat) ||
      seat === 'province-linjiang-chief' || /^town-(economy|society)$/.test(seat) ||
      seat === 'central-org-retirees') ? seat : null;
  }
  MC.postSeatOf = I.postSeatOf;
  I.centralRoleOf = function centralRoleOf(x) {
    if (!x) return null;
    var seat = I.postSeatOf(x), parts = seat ? seat.split('|') : [];
    var sys = parts[0] || x.sys || x.system || '';
    var dept = parts[1] || x.dept || '';
    var title = parts[2] || x.title || '';
    var no = x.seatNo != null ? x.seatNo : (parts[3] ? Number(parts[3]) : null);
    var hats = x.hats || [];
    if (seat === 'province-linjiang-chief') return 'linjiang';
    if (x.band === 'province' && x.prov === '临江省' &&
        hats.indexOf('政议局委员') >= 0 && title === '书记') return 'linjiang';
    if (x.band !== 'central' && !(parts.length >= 3)) return null;
    if (sys === 'party' && dept === '中央委员会' && title === '主席') return 'chairman';
    if (sys === 'gov' && dept === '政务院' && title === '总理') return 'premier';
    if (sys === 'gov' && title === '副总理')
      return 'vp' + (no >= 1 && no <= 4 ? no : 1);
    /* 中央民大工委会/专委会正副职（dept含工作委员会/专门委员会）
     * 是内设座位，不是常委会主任/副主任席（2026-12-28民大516
     * 入源实测：工委主任曾被认成npcChair）。常委会席dept以
     * 常务委员会结尾；无dept的旧档输入维持原判定。 */
    var npcInnerDept = /工作委员会|专门委员会/.test(dept) &&
      !/常务委员会$/.test(dept);
    if (sys === 'peoplecongress' && title === '主任' && !npcInnerDept)
      return 'npcChair';
    if (sys === 'peoplecongress' && title === '副主任' && !npcInnerDept) {
      if (no === 1 || hats.indexOf('政议局委员') >= 0) return 'npcVice';
      return 'npcVice' + (no >= 2 && no <= 4 ? no : 2);
    }
    if (sys === 'disc' && title === '书记') return 'superv';
    if ((sys === 'supervisory' && title === '主任') ||
        hats.indexOf('中央纪委第一副书记') >= 0)
      return 'supervVice';
    if (sys === 'party' && dept === '中央办公厅' && title === '主任') return 'office';
    if (sys === 'party' && dept === '中央组织部' && title === '部长') return 'org';
    if (sys === 'party' && dept === '中央宣传部' && title === '部长') return 'prop';
    if (sys === 'party' && dept === '中央统一战线工作部' && title === '部长') return 'united';
    if (sys === 'party' && dept === '中央政法委员会' && title === '书记') return 'polaff';
    if (title === '政务院秘书长' ||
        (hats.indexOf('政务委员') >= 0 && /政务院办公厅/.test(dept))) return 'govSecGen';
    if (sys === 'police' && title === '公安部部长') return 'police';
    if (sys === 'court' && title === '院长') return 'court';
    if (sys === 'procuratorate' && title === '检察长') return 'proc';
    return null;
  }
  MC.centralRoleOf = I.centralRoleOf;
  /* 中央席位玩家可见全称（与 teamRoleDefs 名册 title 同口径）。 */
  I.CENTRAL_ROLE_TITLE = {
    chairman: '中央委员会主席', premier: '政议局常委兼总理',
    npcChair: '政议局常委兼全国民大常委会主任',
    superv: '政议局常委兼中央纪委书记',
    office: '政议局常委兼中央办公厅主任',
    vp1: '政议局委员兼副总理', vp2: '政议局委员兼副总理',
    vp3: '政议局委员兼副总理', vp4: '政议局委员兼副总理',
    org: '政议局委员兼中央组织部部长', prop: '政议局委员兼中央宣传部部长',
    united: '政议局委员兼中央统战部部长', polaff: '政议局委员兼中央政法委书记',
    npcVice: '政议局委员兼全国民大常委会副主任',
    npcVice2: '全国民大常委会副主任', npcVice3: '全国民大常委会副主任',
    npcVice4: '全国民大常委会副主任',
    linjiang: '政议局委员兼临江省委书记',
    supervVice: '中央纪委第一副书记兼国家监察委员会主任',
    govSecGen: '政务委员、政务院组委会成员兼政务院秘书长',
    police: '政务委员、政务院组委会成员兼公安部组委会书记、部长',
    court: '最高人民法院院长', proc: '最高人民检察院检察长'
  };
  MC.CENTRAL_ROLE_TITLE = I.CENTRAL_ROLE_TITLE;
  I.enrichSeatProfile = function enrichSeatProfile(profile, id) {
    if (!profile || !id) return profile;
    profile = I.clone(profile);
    var P = ST.cfg && ST.cfg.posts;
    var lp = I.lineProfile(profile.line || id.line);
    profile.sys = id.sys || profile.system;
    profile.system = profile.sys;
    profile.dept = id.dept || profile.dept || null;
    profile.title = id.title || profile.title;
    profile.standing = !!id.standing;
    profile.requires = id.requires ? I.clone(id.requires) : null;
    profile.committee = !!id.committee; profile.govHead = !!id.govHead;
    profile.core = typeof id.core === 'number' ? id.core : profile.core;
    profile.circle = typeof id.circle === 'number' ? id.circle : profile.circle;
    profile.signal = id.signal || profile.signal || null;
    profile.pv = typeof id.pv === 'number' ? id.pv : profile.pv;
    profile.idle = !!id.idle;
    profile.authority = id.authority || null;
    profile.duty = id.duty || null;
    /* 双重身份识别要保留岗位包信息：组织委员/副镇长分工/两办主任
     * 只看 sys+kind 会被压成泛化副职，班子角色就认不出来。 */
    profile.teamRole = id.teamRole || profile.teamRole || null;
    profile.portfolioLines = id.portfolioLines ? I.clone(id.portfolioLines) : profile.portfolioLines || null;
    profile.portfolio = id.portfolio || profile.portfolio || null;
    profile.areas = id.areas ? I.clone(id.areas) : profile.areas || null;
    profile.hats = id.hats ? I.clone(id.hats) : profile.hats || null;
    profile.gaopei = id.gaopei ? I.clone(id.gaopei) : profile.gaopei || null;
    profile.teamScenario = id.teamScenario ? I.clone(id.teamScenario) : profile.teamScenario || null;
    /* 真实落岗身份包（审计阻断1）：seat/seatNo/highConfig/deptName
     * 从 describe 透传进 profile，playerTeamRole/gaopeiFor 优先按
     * 席位判定；裸标题同步规范化为玩家可见全称（副总理第2席仍是
     * 政议局委员兼副总理，席位区分靠 teamRole=vp2 不靠标题）。 */
    profile.kind = id.kind || profile.kind || null;
    /* 内设机构名透传：乡镇社会事务办公室科员/主任与经济发展办等同为
     * 属地座位，场景库原型判定靠 inner 区分（matter-scene.js）。 */
    profile.inner = id.inner || profile.inner || null;
    profile.platformType = id.platformType || profile.platformType || null;
    profile.postSeat = I.postSeatOf(id) || profile.postSeat || null;
    profile.seatNo = id.seatNo != null ? id.seatNo :
      (profile.seatNo != null ? profile.seatNo : null);
    profile.highConfig = id.highConfig ? I.clone(id.highConfig) :
      (profile.highConfig || null);
    profile.deptName = id.deptName || profile.deptName || profile.dept || null;
    profile.prov = id.prov || profile.prov || null;
    var placeOverride = null;
    var centralRole = I.centralRoleOf(Object.assign({}, id,
      { postSeat: profile.postSeat, seatNo: profile.seatNo, hats: profile.hats }));
    if (centralRole) {
      profile.teamRole = centralRole;
      profile.title = I.CENTRAL_ROLE_TITLE[centralRole] || profile.title;
      if (centralRole === 'linjiang') {
        profile.gaopei = { key: 'centralLinjiang', place: '临江省' };
        placeOverride = '临江省';
      }
    } else if (profile.highConfig && profile.highConfig.localBand) {
      var hcLocal = profile.highConfig.localBand;
      var hcKey = hcLocal === 'county' ?
        (profile.highConfig.seat === 'standing' ? 'cityStandingCounty' : 'cityViceCounty') :
        (profile.highConfig.seat === 'standing' ? 'provStandingCity' : 'provViceCity');
      var hcPlace = hcLocal === 'county' ? id.county : id.city;
      var hcUpper = hcKey === 'cityStandingCounty' ? '市委常委' :
        hcKey === 'cityViceCounty' ? '副市长' :
        hcKey === 'provStandingCity' ? '省委常委' : '副省长';
      profile.gaopei = { key: hcKey, place: hcPlace || null };
      if (hcPlace) {
        profile.title = hcUpper + '兼' + hcPlace + '委书记';
        placeOverride = hcPlace;
      }
    } else if (id.band === 'town' && id.sys === 'disc' && id.title === '书记') {
      profile.title = '镇纪委书记';
    } else if (id.band === 'town' && id.sys === 'police' && id.title === '所长') {
      profile.title = '派出所所长';
    } else if ((id.band === 'city' || id.band === 'province') &&
        id.title === '秘书长' && id.line === 'office') {
      /* 市/省委秘书长是常委席（secGen），不是办公厅主任（office）：
       * dept 形如临湖市委秘书长，标题规范化为市委/省委秘书长。 */
      profile.title = (id.band === 'city' ? '市委' : '省委') + '秘书长';
      profile.teamRole = 'secGen';
    }
    /* 属地是座位的一部分：同级平调换县/市/省，座位标识随属地变，
     * 旧属地未结事项移交继任者；生涯已用账在 core 上不随座位重置。
     * 高配属地按下级辖区（县委书记的属地是县，不是上级市）。 */
    profile.place = placeOverride || id.place || id.placeName || profile.place ||
      (id.band === 'province' ? id.prov : id.band === 'city' ? id.city :
       id.band === 'town' ? id.town : id.county) || null;
    /* 旧属地残留清零：新座位 band 与 place 后缀不符（升中央还
     * 挂旧县名）即丢弃，中央非临江属地为空，供给按全国口径。 */
    var effBand = id.platform === 'street' || id.platformType === 'street' ? 'street' :
      id.platform === 'township' || id.platformType === 'township' ? 'town' : id.band;
    var bandSuffix = { town: /[镇乡]$/, street: /街道$/, county: /[县区]$/,
      city: /市$/, province: /省$/ }[effBand];
    if (id.band === 'central' && profile.place !== '临江省') profile.place = null;
    else if (profile.place && bandSuffix && !bandSuffix.test(profile.place) &&
        !placeOverride) profile.place = null;
    if (profile.place && profile.id.indexOf('-place-') < 0)
      profile.id = profile.id + '-place-' + profile.place;
    profile.portfolioPlan = id.portfolioPlan ? I.clone(id.portfolioPlan) : profile.portfolioPlan || null;
    if (profile.teamScenario && profile.teamScenario.gaopeiKey)
      profile.id = profile.id + '-scenario-' + profile.teamScenario.gaopeiKey;
    if (profile.gaopei || /市委常委.*县委书记|副市长.*县委书记|省委常委.*市委书记|副省长.*市委书记|临江省委书记/.test(profile.title || ''))
      profile.id = profile.id + '-gaopei';
    if (P) {
      try { profile.orgClass = P.orgClassOf({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, deptName: id.dept }); } catch (e) {}
      try { profile.sysClass = P.sysOf({ title: id.title, deptName: id.dept, sys: id.sys }); } catch (e) {}
      try { profile.boardSeat = P.boardSeat({ kind: id.kind, title: id.title, band: id.band, sys: id.sys, deptName: id.dept }); } catch (e) {}
      try { profile.topChief = P.isTopChief({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, dept: id.dept }); } catch (e) {}
      try { var g = P.gradeOf({ band: id.band, kind: id.kind, title: id.title, sys: id.sys, deptName: id.dept });
        if (g) { profile.baseLv = g.baseLv; profile.careerLv = g.careerLv; } } catch (e) {}
    }
    /* 职级口径对设定文档（F8/F9/F10）：书记 lv 按 BAND_LEAD
     * （县6/市8/省10），政府副职 lv7/lv9（入常与否同级，入常是
     * 政治地位不是升格）；高配是晋升，lv 实打实提升一格
     * （县委书记6→7、市委书记8→9），覆盖 gradeOf 对兼任标题的
     * 误判，晋升账记在 profile.promotion。 */
    var BAND_LEAD_LV = { town: 4, county: 6, city: 8, province: 10, central: 12 };
    var RANK_BY_LV = { 6: '正处级', 7: '副厅级', 8: '正厅级', 9: '副省部级', 10: '正省部级', 11: '副国级', 12: '正国级', 13: '正国级' };
    var gaopeiLv = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    if (gaopeiLv) {
      profile.baseLv = gaopeiLv.fromLv;
      profile.careerLv = gaopeiLv.toLv;
      profile.lv = gaopeiLv.toLv;
      profile.rank = gaopeiLv.toRank;
      profile.standing = !!gaopeiLv.standing;
      profile.promotion = I.clone(gaopeiLv.promotion);
    } else if (typeof id.lv === 'number' && id.lv > 0 && id.deptName) {
      /* 真实落岗职级是真源（describe 透传 s.lv/post.lv），不再按
       * 标题猜 lv11/lv12；合成座位输入无 lv 时走下面的标题口径。 */
      profile.baseLv = id.lv; profile.careerLv = id.lv; profile.lv = id.lv;
      if (RANK_BY_LV[id.lv]) profile.rank = RANK_BY_LV[id.lv];
      if (centralRole && ['chairman','premier','npcChair','superv','office']
          .indexOf(centralRole) >= 0) profile.standing = true;
    } else if (id.band === 'central' && /中央委员会主席/.test(profile.title || '')) {
      /* 主席 lv13 与常委 lv12 同为正国级，分工与决策权重不同，
       * 无晋升关系（F11）；lv 只记座位权重，不作晋升格。 */
      profile.baseLv = 13; profile.careerLv = 13; profile.lv = 13; profile.rank = '正国级';
    } else if (id.band === 'central' &&
        /政议局常委|总理|全国民大常委会主任|中央纪委书记|中央办公厅主任/.test(profile.title || '') &&
        !/副总理|副主任|第一副书记/.test(profile.title || '')) {
      profile.baseLv = 12; profile.careerLv = 12; profile.lv = 12; profile.rank = '正国级';
      profile.standing = true;
    } else if (id.band === 'central' && centralRole) {
      /* 政议局委员与其余 lv11 中央席位（监察委员会主任、政务院
       * 秘书长、公安部长、两高主官、民大副主任）均为副国级。 */
      profile.baseLv = 11; profile.careerLv = 11; profile.lv = 11; profile.rank = '副国级';
    } else if (id.band === 'central') {
      /* 中央部委不是副国：部长正部 lv10、副部长 lv9、司长 lv8
       * 及以下按 gradeOf/kind 落 lv，4+4 定额只认副国及以上，
       * 不能把部委座位一律标 lv11。 */
      var centralKindLv = { chief: 10, chair: 10, exec: 9, deputy: 9,
        inner: 8, staff: 1, clerk: 1 }[id.kind] || 8;
      profile.lv = profile.careerLv || profile.baseLv || centralKindLv;
      profile.baseLv = profile.baseLv || profile.lv;
      profile.careerLv = profile.careerLv || profile.lv;
      profile.rank = { 10: '正部级', 9: '副部级', 8: '正厅级',
        7: '副厅级' }[profile.lv] || profile.rank;
    } else if (id.scope === 'committee' && (id.kind === 'chief' || id.kind === 'chair') &&
        BAND_LEAD_LV[id.band]) {
      profile.baseLv = BAND_LEAD_LV[id.band];
      profile.careerLv = BAND_LEAD_LV[id.band];
      profile.lv = BAND_LEAD_LV[id.band];
      if (RANK_BY_LV[profile.lv]) profile.rank = RANK_BY_LV[profile.lv];
    } else if (id.scope === 'government' && (id.kind === 'deputy' || id.kind === 'exec') &&
        BAND_LEAD_LV[id.band]) {
      profile.baseLv = BAND_LEAD_LV[id.band] - 1;
      profile.careerLv = BAND_LEAD_LV[id.band] - 1;
      profile.lv = BAND_LEAD_LV[id.band] - 1;
      if (RANK_BY_LV[profile.lv]) profile.rank = RANK_BY_LV[profile.lv];
    }
    if (lp) {
      profile.lineName = lp.name; profile.lineDuties = lp.duties;
      if (profile.jurisdiction && profile.jurisdiction.indexOf(id.line) >= 0)
        profile.jurisdiction = profile.jurisdiction.replace(id.line, lp.name);
      if (lp.duties && profile.resources.indexOf(lp.duties) < 0)
        profile.resources = profile.resources.concat([lp.duties]);
    }
    var toolboxProfile = MC.LINE_PROFILES && MC.LINE_PROFILES[profile.line || id.line];
    if (toolboxProfile) {
      var tb = toolboxProfile.toolbox;
      profile.lineName = toolboxProfile.name;
      profile.toolbox = I.clone(tb);
      profile.evaluation = tb.evaluation; profile.redlines = I.clone(tb.redlines);
      profile.opponents = I.clone(tb.opponents); profile.crossLineRole = tb.crossLineRole;
      tb.resources.forEach(function (r) { if (profile.resources.indexOf(r) < 0) profile.resources.unshift(r); });
      var seatKind = profile.seat || '';
      profile.verbs = I.clone(seatKind === 'staff' ? tb.staffVerbs :
        seatKind === 'inner-chief' || /-inner$/.test(seatKind) ? tb.innerVerbs :
        /deputy|exec/.test(seatKind) ? tb.deputyVerbs : tb.chiefVerbs);
      if (profile.band === 'city') profile.verbs = profile.verbs.map(function (v) {
        if (profile.sys !== 'gov') return v;
        return v.replace(/^定/, '分').replace('调资金', '分资金').replace('定名单', '定区县名单口径')
          .replace('定预算盘子', '分区县预算盘子').replace('定合法性口径', '定全市合法性口径');
      }).concat(['压区县', '督查通报']);
      if (profile.band === 'province') profile.verbs = profile.verbs.map(function (v) {
        if (/^请示/.test(v)) return '报领导请示';
        var core = v.replace(/^拟/, '').replace(/^定|^调|^管|^审|^控|^压/, '').replace(/口径$/, '');
        return (/chief$/.test(seatKind) ? '定省级' : '拟省级') + core + '口径';
      }).concat(['选试点市县', '督查', profile.sys === 'gov' ? '报厅领导' : '报领导']);
      if (profile.band === 'central') profile.verbs = profile.verbs.map(function (v) {
        if (/^请示/.test(v)) return '报领导请示';
        var core = v.replace(/^拟/, '').replace(/^定|^调|^管|^审|^控|^压/, '').replace(/规则$/, '');
        return (/chief$/.test(seatKind) ? '定全国' : '拟全国') + core + '规则';
      }).concat(['选试点省份', profile.sys === 'gov' ? '协调部省' : '协调中央地方',
        profile.sys === 'gov' ? '报部领导' : '报领导']);
      tb.redlines.forEach(function (r) {
        var forbidden = '触碰红线：' + r;
        if (profile.forbidden.indexOf(forbidden) < 0) profile.forbidden.push(forbidden);
      });
      if (profile.band === 'city') profile.jurisdiction = '全市' + toolboxProfile.name + '条线：' + (profile.sys === 'gov' ? '分区县资源、定执行口径、压考核责任' : '定区县执行口径、压考核责任');
      if (profile.band === 'province') profile.jurisdiction = '全省' + toolboxProfile.name + '条线：' + (profile.sys === 'gov' ? '拟分配公式、试点和督查口径' : '拟省级口径、试点和督查标准');
      if (profile.band === 'central') profile.jurisdiction = '全国' + toolboxProfile.name + '制度：拟规则、接口和试点省份';
    }
    if (profile.standing) {
      /* 入常不再加亲办额度：几选几按座位档定死（主官 6 选 4、
       * 副职 6 选 3），常委身份的差异走会议/班子供给。 */
      if (profile.resources.indexOf('常会议事席位') < 0) profile.resources.push('常会议事席位');
    }
    if (profile.requires && profile.requires.post)
      profile.resources.push('绑定兼任：' + profile.requires.post);
    return I.seatProfile(profile);
  }
  MC.enrichSeatProfile = I.enrichSeatProfile;
  I.specialSeatProfile = function specialSeatProfile(id) {
    var bandName = { town: '乡镇', street: '街道', county: '县级', city: '市级', province: '省级', central: '中央' }[id.band] || id.band;
    var kind = id.kind || 'staff', title = id.title || '';
    function mk(seat, verbs, forbidden, resources, attention, crossRole, lines) {
      return I.enrichSeatProfile(I.seatProfile({
        id: id.band + '-' + (id.line || id.sys) + '-' + seat, title: title || seat,
        rank: kind === 'chief' || kind === 'chair' ? '正职' : kind === 'exec' ? '常务副职' :
          kind === 'deputy' ? '副职' : kind === 'inner' ? '内设负责人' : '科员级',
        platform: id.territorial ? (id.platformType || 'township') : 'department',
        system: id.sys || 'gov', seat: seat, band: id.band,
        affairBand: id.affairBand || id.band, line: id.line, lines: lines || [id.line],
        scope: id.scope || 'department',
        jurisdiction: bandName + (id.dept || '') + '职责范围',
        resources: resources, verbs: verbs, forbidden: forbidden,
        escalationThreshold: { minScale: kind === 'staff' || kind === 'clerk' ? 1 :
          kind === 'inner' || kind === 'deputy' || kind === 'exec' ? 2 : 3,
          requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding',
            'major-institution-risk', 'clue', 'discipline-risk', 'major-case', 'county-wide'] },
        attention: attention, crossLineRole: crossRole }), id);
    }
    if (id.sys === 'disc' || id.sys === 'supervisory' || id.line === 'superv') {
      if (kind === 'chief') return mk('discipline-chief',
        ['定处置方向', '主持议事', '批准初核', '督办整改', '协调委员会'],
        ['替代主管部门定业务政策', '调拨业务资金', '实施业务项目', '绕过集体议事单独定处分'],
        ['问题线索', '监督执纪力量', '谈话函询', '纪律审查建议'], 4, '查责任线索');
      if (kind === 'inner') return mk('discipline-inner',
        ['核查线索', '谈话函询', '提出处置建议', '督办整改', '请示'],
        ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
        ['监察室核查力量', '问题线索', '证据材料'], 2, '查责任线索');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '核对证据', '拟稿', '汇报', '留痕', '请示'],
        ['决定处分', '承诺处置结果', '对外拍板', '实施业务项目'],
        ['线索台账', '核查记录'], 2, '查责任线索');
      return mk('discipline-deputy',
        ['筛线索', '初核', '谈话函询', '提出处置建议', '督办整改'],
        ['单独决定处分', '实施业务项目', '调拨业务资金', '替代主管部门定政策'],
        ['问题线索', '初核力量', '谈话函询', '纪律审查建议'], 3, '查责任线索');
    }
    if (id.sys === 'court' || id.line === 'court') {
      if (kind === 'chief') return mk('court-chief',
        ['主持审判委员会', '司法行政管理', '督办审判质效', '协调委员会政府'],
        ['干预个案裁判', '替代合议庭决定', '调拨财政资金', '管干部任免'],
        ['审判委员会', '审判管理', '司法行政'], 3, '审合法性');
      if (kind === 'inner') return mk('court-inner',
        ['组织庭审', '把关裁判文书', '拟审理方案', '请示审判委员会'],
        ['替代合议庭决定', '干预其他法官个案', '对外承诺裁判结果'],
        ['合议庭', '审判团队'], 2, '审合法性');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['审理辅助', '记录', '核对证据', '汇报', '留痕'],
        ['独立裁判', '承诺裁判结果', '对外拍板'],
        ['案件材料', '庭审记录'], 2, '审合法性');
      return mk('court-deputy',
        ['分管审判业务', '督办审判质效', '协调', '请示院长'],
        ['干预个案裁判', '替代合议庭决定', '管干部任免'],
        ['分管审判庭', '审判管理'], 3, '审合法性');
    }
    if (id.sys === 'procuratorate' || id.line === 'proc') {
      if (kind === 'chief') return mk('procuratorate-chief',
        ['主持检察委员会', '决定检察事项', '法律监督', '协调委员会政府'],
        ['替代法院裁判', '调拨财政资金', '管干部任免', '干预侦查个案细节'],
        ['检察委员会', '法律监督', '公益诉讼'], 3, '审合法性');
      if (kind === 'inner') return mk('procuratorate-inner',
        ['组织办案', '把关检察文书', '拟处理意见', '请示检察委员会'],
        ['替代检察委员会决定', '承诺处理结果', '对外拍板'],
        ['办案组', '检察业务'], 2, '审合法性');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['办案辅助', '核对证据', '拟稿', '汇报', '留痕'],
        ['独立决定检察事项', '承诺处理结果', '对外拍板'],
        ['案件材料', '检察记录'], 2, '审合法性');
      return mk('procuratorate-deputy',
        ['分管检察业务', '督办办案质效', '协调', '请示检察长'],
        ['替代法院裁判', '管干部任免', '单独决定重大检察事项'],
        ['分管检察部门', '法律监督'], 3, '审合法性');
    }
    if (id.sys === 'peoplecongress' || id.line === 'npc') {
      if (kind === 'chief' || kind === 'chair') return mk('npc-chief',
        ['主持常务委员会', '监督政府工作', '任免程序', '协调委员会'],
        ['替代政府实施项目', '直接拨付财政资金', '干预个案裁判', '替代委员会定方向'],
        ['常务委员会会议', '执法检查', '代表议案建议'], 3, '监督与任免程序');
      if (kind === 'inner') return mk('npc-inner',
        ['组织调研', '拟监督方案', '把关文稿', '请示常委会'],
        ['替代常委会决定', '直接拨款', '实施政府项目'],
        ['专门委员会', '调研材料'], 2, '监督与任免程序');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '拟稿', '汇报', '留痕', '请示'],
        ['决定监督结论', '承诺任免结果', '对外拍板'],
        ['代表联络', '会议材料'], 2, '监督与任免程序');
      return mk('npc-deputy',
        ['分管监督工作', '组织执法检查', '协调', '请示主任'],
        ['替代政府实施项目', '直接拨款', '干预个案裁判'],
        ['分管专门委员会', '执法检查'], 3, '监督与任免程序');
    }
    if (id.sys === 'police' || id.line === 'pub') {
      if (kind === 'chief') return mk('police-chief',
        ['指挥警务', '治安处置', '督办案件', '协调政府'],
        ['替代法院裁判', '替代检察决定', '管干部任免', '绕过预算程序拨款'],
        ['警力调度', '治安管理', '刑事侦查'], 4, '治安与侦查处置');
      if (kind === 'inner') return mk('police-inner',
        ['组织侦查', '现场处置', '拟行动方案', '请示局领导'],
        ['替代法院裁判', '承诺案件结果', '对外拍板'],
        ['支队警力', '案件材料'], 2, '治安与侦查处置');
      if (kind === 'staff' || kind === 'clerk') return mk('staff',
        ['查清', '现场处置', '记录', '汇报', '留痕'],
        ['决定案件定性', '承诺处理结果', '对外拍板'],
        ['警情记录', '执法记录'], 2, '治安与侦查处置');
      return mk('police-deputy',
        ['分管警务', '督办案件', '协调', '请示局长'],
        ['替代法院裁判', '管干部任免', '单独决定重大警务行动'],
        ['分管警种', '治安管理'], 3, '治安与侦查处置');
    }
    if (id.sys === 'party' && id.scope !== 'committee') {
      var partyVerbs = {
        org: ['管干部程序', '组织考核', '提出任免建议', '督办组织建设'],
        prop: ['定宣传口径', '组织宣传', '舆情研判', '督办意识形态'],
        united: ['协调统战对象', '凝聚共识', '提出政策建议', '督办落实'],
        polaff: ['协调政法单位', '督办平安建设', '提出政法建议', '协调委员会'],
        office: ['统筹文电', '督办落实', '协调会议', '服务委员会决策'],
        policy: ['拟政策建议', '调研论证', '提出改革方案', '请示委员会'],
        cyber: ['网信监管', '舆情处置', '协调平台', '督办整改']
      }[id.line] || ['协调', '督办', '提方案', '请示委员会'];
      var partyForbidden = ['替代政府实施项目', '直接拨付财政资金', '干预个案裁判', '替代纪委办案'];
      if (kind === 'chief' || kind === 'chair')
        return mk('party-dept-chief', partyVerbs, partyForbidden,
          ['委员会工作部门职能', '常会议事接口', '督查督办'], 3, '协调委员会工作');
      if (kind === 'inner')
        return mk('party-dept-inner', ['分活', '把关', '拟方案', '督办', '请示'],
          partyForbidden.concat(['替代部长拍板']), ['内设科室', '业务把关'], 2, '协调委员会工作');
      if (kind === 'staff' || kind === 'clerk')
        return mk('staff', ['查清', '拟稿', '汇报', '留痕', '请示'],
          partyForbidden.concat(['对外拍板', '承诺人事结果']), ['承办材料', '请示报告'], 2, '协调委员会工作');
      return mk('party-dept-deputy', ['协调分管领域', '督办', '提方案', '请示部长'],
        partyForbidden.concat(['替代部长全局拍板']), ['分管业务', '协调会议'], 3, '协调委员会工作');
    }
    if (id.scope === 'committee' && /常委/.test(title) && kind !== 'chief' && kind !== 'chair') {
      return mk('standing-member',
        ['参与常会议事', '分管督办', '协调班子', '压实责任'],
        ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪'],
        ['常会议事席位', '分管领域'], 4, '定方向并压实责任', ['*']);
    }
    if (id.scope === 'committee' && (kind === 'deputy' || kind === 'exec')) {
      return mk('party-deputy',
        ['群团协调', '组织建设', '审核分管议题', '督办落实'],
        ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'],
        ['群团协调', '组织建设', '常会议事席位'], 4, '定方向并压实责任', ['*']);
    }
    if (id.scope === 'government' && kind === 'exec') {
      return mk('gov-exec',
        ['统筹财政', '协调部门', '督办重大项目', '请示主要领导'],
        ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
        ['财政统筹', '政府常务会议', '部门分工'], 4, '统筹实施', ['*']);
    }
    return null;
  }
  MC.specialSeatProfile = I.specialSeatProfile;

  I.crossRoleForLine = function crossRoleForLine(line, band, seat) {
    if (line === 'fin') return band === 'central' ? '拟转移支付规则与全国资金接口' :
      band === 'province' ? '拟分配公式与绩效口径' :
      band === 'city' ? '审区县资金分配与配套比例' : '审预算来源与拨付条件';
    if (line === 'justice') return band === 'central' ? '拟全国合法性审查规则接口' :
      band === 'province' ? '拟合法性审查与执法监督口径' : '审合法性与执法边界';
    if (line === 'mca') return band === 'central' ? '拟救助养老全国接口标准' :
      band === 'province' ? '拟受益范围与基层承接口径' : '核受益范围与基层承接';
    if (line === 'org') return band === 'central' ? '拟全国干部工作规则接口' :
      band === 'province' ? '拟干部考核与编制口径' : '核干部程序、编制职数与考核责任';
    if (line === 'prop') return band === 'central' ? '拟全国宣传口径与阵地规则' :
      band === 'province' ? '拟省级宣传口径与阵地标准' : '定宣传口径与阵地边界';
    if (line === 'polaff') return band === 'central' ? '拟全国政法协调规则接口' :
      band === 'province' ? '拟省级平安建设与政法协调口径' : '协调政法单位与平安建设责任';
    if (line === 'office') return band === 'central' ? '拟全国委员会办公督查保密档案规则接口' :
      band === 'province' ? '拟省级文会督查与保密档案口径' : '核文稿会议程序、督办节点与保密档案边界';
    if (line === 'gov') return band === 'central' ? '拟全国政府统筹与重大事项接口' :
      band === 'province' ? '拟省级资源分配与市县统筹口径' : '定牵头部门、统筹资源与逾期责任';
    if (line === 'govOffice') return band === 'central' ? '拟全国政务运转公开与机关事务规则接口' :
      band === 'province' ? '拟省级政务督办公开口径' : '核政务运转程序、督办节点与公开信访边界';
    if (line === 'audit') return band === 'central' ? '拟全国审计监督与整改规则接口' :
      band === 'province' ? '拟省级审计计划与整改口径' :
      band === 'city' ? '分区县审计项目与整改盘子' : '审预算执行、资金绩效与整改证据';
    if (line === 'water') return band === 'central' ? '拟全国防洪供水与河湖采砂规则接口' :
      band === 'province' ? '拟省级水量调度与河湖治理口径' :
      band === 'city' ? '分区县防汛供水与采砂执法盘子' : '核防洪供水灌溉与河湖采砂承接';
    if (line === 'united') return band === 'central' ? '拟全国统战协商与民族宗教规则接口' :
      band === 'province' ? '拟省级代表人士与民族宗教口径' :
      band === 'city' ? '分区县统战协商与联谊服务盘子' : '核社会各界人士协商、民族宗教与民营经济联谊承接';
    if (line === 'policy') return band === 'central' ? '拟全国决策咨询与改革评估规则接口' :
      band === 'province' ? '拟省级重大调研与改革论证口径' :
      band === 'city' ? '分区县调研课题与改革试点盘子' : '核调研数据、改革方案与决策咨询证据';
    if (line === 'superv') return '查责任线索';
    if (line === 'dev') return band === 'central' ? '拟全国规划投资市场能源规则接口' :
      band === 'province' ? '拟省级投资市场能源分配口径' : '核规划项目投资边界、市场秩序与能源价格风险';
    if (line === 'tech') return band === 'central' ? '拟全国产业科技与知识产权规则接口' :
      band === 'province' ? '拟省级技改高新与科技项目口径' : '核产业技改、科技项目真实性与知识产权边界';
    if (line === 'fsr') return band === 'central' ? '拟全国金融监管与国有资产规则接口' :
      band === 'province' ? '拟省级金融风险与国资监管口径' : '核金融风险、国企债务与国有资产处置边界';
    if (line === 'tax') return band === 'central' ? '拟全国税收征管与退税规则接口' :
      band === 'province' ? '拟省级征管稽查与优惠口径' : '核税收政策、发票链条与企业真实经营边界';
    if (line === 'tobacco') return band === 'central' ? '拟全国烟草专卖与货源配给规则接口' :
      band === 'province' ? '拟省级专卖许可与市场整顿口径' : '核专卖许可、货源配给与零售市场秩序边界';
    if (line === 'mem') return band === 'central' ? '拟全国安全生产与应急救援规则接口' :
      band === 'province' ? '拟省级隐患治理与物资调拨口径' :
      band === 'city' ? '分区县隐患治理与救援布防盘子' : '核安全风险、隐患整改与应急承接';
    if (line === 'housing') return band === 'central' ? '拟全国房地产与城乡建设规则接口' :
      band === 'province' ? '拟省级保交房与建筑质量口径' :
      band === 'city' ? '分区县保交房改造与城管执法盘子' : '核建设安全、预售资金与属地承接';
    if (line === 'transport') return band === 'central' ? '拟全国交通运输与治超规则接口' :
      band === 'province' ? '拟省级公路养护与运输市场口径' :
      band === 'city' ? '分区县公路养护与客运货运盘子' : '核道路通行、运输承接与治超责任';
    if (line === 'agri') return band === 'central' ? '拟全国粮食生产与农村改革规则接口' :
      band === 'province' ? '拟省级粮食农田与集体资产口径' :
      band === 'city' ? '分区县粮食补贴与农田建设盘子' : '核粮食生产、耕地保护与集体承接';
    if (line === 'health') return band === 'central' ? '拟全国医保基金与公共卫生规则接口' :
      band === 'province' ? '拟省级医保结算与疾控监测口径' :
      band === 'city' ? '分区县医疗床位与医保基金盘子' : '核医疗承接、医保基金与疫情报告边界';
    if (line === 'hrss') return band === 'central' ? '拟全国社保待遇与就业规则接口' :
      band === 'province' ? '拟省级社保基金与职称评聘口径' :
      band === 'city' ? '分区县就业岗位与社保待遇盘子' : '核就业社保待遇、欠薪与劳动关系边界';
    if (line === 'pub') return band === 'central' ? '拟全国治安防控与执法规范规则接口' :
      band === 'province' ? '拟省级治安防控与案件侦查口径' :
      band === 'city' ? '分区县警力防控与重大案件盘子' : '核治安风险、案件证据与执法承接';
    if (line === 'culture') return band === 'central' ? '拟全国文物保护与文旅市场规则接口' :
      band === 'province' ? '拟省级文物修缮与景区承载口径' :
      band === 'city' ? '分区县文旅资源与市场秩序盘子' : '核文物保护、景区承载与宣传真实性边界';
    if (line === 'court') return band === 'central' ? '拟全国审判执行与司法公开规则接口' :
      band === 'province' ? '拟省级审判质效与执行攻坚口径' :
      band === 'city' ? '分区县审判执行与涉诉信访盘子' : '依法审判执行并守程序边界';
    if (line === 'proc') return band === 'central' ? '拟全国批捕起诉与法律监督规则接口' :
      band === 'province' ? '拟省级法律监督与公益诉讼口径' :
      band === 'city' ? '分区县批捕起诉与公益诉讼盘子' : '依法批捕起诉与法律监督';
    if (line === 'cyber') return band === 'central' ? '拟全国网络舆情平台与数据安全规则接口' :
      band === 'province' ? '拟省级舆情转办与平台治理口径' :
      band === 'city' ? '分区县舆情处置与平台整改盘子' : '核舆情事实、平台责任与数据安全边界';
    if (line === 'edu') return band === 'central' ? '拟全国学位教师与体育青年规则接口' :
      band === 'province' ? '拟省级招生教师与校园安全口径' :
      band === 'city' ? '分区县学位教师与体育青年盘子' : '核学位教师校园安全与体育青年承接';
    if (line === 'power') return band === 'central' ? '拟全国供电可靠性与业扩接电规则接口' :
      band === 'province' ? '拟省级负荷调度与农网改造口径' :
      band === 'city' ? '分区县保供电与业扩接电盘子' : '核供电容量、接电时限与保电承接';
    if (line === 'data') return band === 'central' ? '拟全国统计调查与数据共享规则接口' :
      band === 'province' ? '拟省级普查调查与数据质量口径' :
      band === 'city' ? '分区县普查样本与直报核查盘子' : '核统计口径、数据质量与共享授权边界';
    if (line === 'natres') return band === 'central' ? '拟全国土地矿产与不动产登记规则接口' :
      band === 'province' ? '拟省级用地指标与耕地保护口径' :
      band === 'city' ? '分区县供地指标与登记化解盘子' : '核用地指标、耕地占补与规划用途边界';
    if (line === 'mee') return band === 'central' ? '拟全国环评许可与污染防治规则接口' :
      band === 'province' ? '拟省级总量指标与督察整改口径' :
      band === 'city' ? '分区县污染治理与环评许可盘子' : '核环评准入、排污许可与污染治理承接';
    if (line === 'npc') return band === 'central' ? '拟全国监督审查与代表工作规则接口' :
      band === 'province' ? '拟省级执法检查与预算审查口径' :
      band === 'city' ? '分区县监督议题与议案建议盘子' : '核监督程序、预算审查与代表议案建议承接';
    return seat === 'inner-chief' ? '拟接口口径' : '协调接口';
  }
  MC.crossRoleForLine = I.crossRoleForLine;
  MC.seatProfileFor = function (input) {
    if (!input) return MC.SEAT_PROFILES['county-mca-chief'];
    if (typeof input === 'string') return MC.SEAT_PROFILES[input] || null;
    if (input.seat && input.verbs && input.forbidden) {
      /* 已成形座位档案：浅拷贝+数组切片即可（seatProfile 只改
       * 标量与默认字段），深克隆含 toolbox 是供给干跑热路径大头；
       * toolbox/嵌套对象只读共享，调用方不得原地改。 */
      var shallow = Object.assign({}, input);
      ['lines','resources','verbs','forbidden','areas','hats',
       'portfolioLines'].forEach(function (k) {
        if (Array.isArray(shallow[k])) shallow[k] = shallow[k].slice();
      });
      return I.seatProfile(shallow);
    }
    if (input.id && MC.SEAT_PROFILES[input.id]) return MC.SEAT_PROFILES[input.id];
    if (input.seatProfileId && MC.SEAT_PROFILES[input.seatProfileId]) return MC.SEAT_PROFILES[input.seatProfileId];
    var id = input.line && input.band && input.kind ? input : null;
    if (!id && input.post && ST.svc.office) id = ST.svc.office.describe(input);
    if (id) {
      /* 镇纪委书记/派出所所长/街道纪工委/街道民大工委是班子成员
       * 兼专线主官，不是属地主官（审计阻断1）：territorial 平台
       * 只决定班子层级，座位约束走各自专线 profile。 */
      if ((id.territorial || id.platformType === 'street' || id.platformType === 'township') &&
          ['disc','supervisory','police','peoplecongress','court','procuratorate']
            .indexOf(id.sys) >= 0) {
        var terrSpecial = I.specialSeatProfile(id);
        if (terrSpecial) return terrSpecial;
      }
      if ((id.territorial || id.platformType === 'street' || id.platformType === 'township') &&
          id.scope !== 'department') {
        var terrChief0 = id.kind === 'chief' || id.kind === 'chair';
        var terrStaff = id.kind === 'staff' || id.kind === 'clerk';
        return I.enrichSeatProfile(I.seatProfile({ id: 'territorial-' + (id.platformType || 'township') + '-' + id.band + '-' + id.kind + '-' + (id.sys || 'gov'),
          title: id.title || '属地岗位', rank: terrChief0 ? '正科级' : terrStaff ? '科员级' : '副科级',
          platform: id.platformType || 'township', system: id.sys || 'gov',
          seat: terrChief0 ? 'territorial-chief' : terrStaff ? 'staff' : 'territorial-deputy',
          band: id.platformType === 'street' ? 'street' : id.band, affairBand: 'town',
          line: 'gov', lines: ['*'], scope: id.scope || 'territorial',
          jurisdiction: id.platformType === 'street' ? '街道辖区、社区与网格' : '乡镇辖区、村与集镇',
          resources: id.platformType === 'street' ?
            ['社区网格', '物业协调', '救助初审', '辖区单位协调', '上报县级部门'] :
            ['村干部队伍', '镇财政与项目', '土地与集镇建设', '信访调解', '县级考核对接'],
          verbs: terrChief0 ? (id.sys === 'party' ? ['定方向', '管干部', '主持会议', '压实责任', '督办'] :
              ['定盘子', '分任务', '现场指挥', '协调部门', '督办']) :
            terrStaff ? ['查清', '初审', '汇报', '留痕', '请示'] : ['分片包村', '督办', '协调', '上报'],
          forbidden: id.platformType === 'street' ?
            ['定县级规则', '调县级专项资金', '决定救助待遇', '直接执法处罚'] :
            ['定县级规则', '决定县级干部任免', '绕过预算拨款', '替代村级自治决策'],
          escalationThreshold: { minScale: 1, requiresAny: [] },
          attention: terrChief0 ? 3 : 2, crossLineRole: '属地协调与初审' }), id);
      }
      var special = I.specialSeatProfile(id);
      if (special) return special;
      if (id.platformType === 'street' && id.kind === 'chief') return I.enrichSeatProfile(MC.SEAT_PROFILES['street-director'], id);
      if (id.line === 'mca' && id.band === 'county' && id.kind === 'chief' && id.scope === 'department')
        return I.enrichSeatProfile(MC.SEAT_PROFILES['county-mca-chief'], id);
      if (id.scope === 'government' && id.kind === 'chief' && id.band === 'county') return I.enrichSeatProfile(MC.SEAT_PROFILES['county-head'], id);
      if (id.scope === 'committee' && id.kind === 'chief' && id.band === 'county') return I.enrichSeatProfile(MC.SEAT_PROFILES['county-party-secretary'], id);
      if (id.line === 'superv' && (id.kind === 'deputy' || id.kind === 'exec')) return I.enrichSeatProfile(MC.SEAT_PROFILES['discipline-deputy'], id);
      if (id.band === 'city' && id.kind === 'chief' && id.scope === 'department') {
        var city = I.clone(MC.SEAT_PROFILES['city-bureau-chief']);
        city.line = id.line; city.lines = [id.line]; city.jurisdiction = '全市' + id.line + '条线'; city.crossLineRole = I.crossRoleForLine(id.line, 'city', 'department-chief');
        return I.enrichSeatProfile(I.seatProfile(city), id);
      }
      if (id.band === 'province' && id.scope === 'inner') {
        var prov = I.clone(MC.SEAT_PROFILES['provincial-division-chief']);
        prov.line = id.line; prov.lines = [id.line]; prov.crossLineRole = I.crossRoleForLine(id.line, 'province', 'inner-chief'); return I.enrichSeatProfile(I.seatProfile(prov), id);
      }
      if (id.band === 'central' && id.scope === 'inner') {
        var central = I.clone(MC.SEAT_PROFILES['ministry-division-chief']);
        central.line = id.line; central.lines = [id.line]; central.crossLineRole = I.crossRoleForLine(id.line, 'central', 'inner-chief'); return I.enrichSeatProfile(I.seatProfile(central), id);
      }
      /* 第5步：通用座位——副职/内设/科员/属地/政府与委员会班子都生成座位约束，
       * 不再只有县民政局长有 profile。attention 决定月度议程容量。 */
      var bandName = { town: '乡镇', street: '街道', county: '县级', city: '市级', province: '省级', central: '中央' }[id.band] || id.band;
      var crossRole = I.crossRoleForLine(id.line, id.band, id.kind === 'inner' ? 'inner-chief' : 'department-chief');
      if (id.territorial || id.platformType === 'street' || id.platformType === 'township') {
        var terrChief = id.kind === 'chief' || id.kind === 'chair';
        return I.enrichSeatProfile(I.seatProfile({ id: 'territorial-' + id.band + '-' + id.kind, title: id.title || '属地岗位',
          rank: terrChief ? '正科级' : '科员级', platform: id.platformType || 'township', system: id.sys || 'gov',
          seat: terrChief ? 'territorial-chief' : id.kind === 'staff' || id.kind === 'clerk' ? 'staff' : 'territorial-deputy',
          band: id.band, affairBand: 'town', line: 'gov', lines: ['*'], scope: id.scope || 'territorial',
          jurisdiction: '属地辖区与社区（' + bandName + '）',
          resources: ['社区网格', '属地协调', '救助初审', '居民议事协调'],
          verbs: terrChief ? ['现场处置', '协调社区', '初审上报', '督办物业', '请示县级部门'] :
            id.kind === 'staff' || id.kind === 'clerk' ? ['查清', '初审', '汇报', '留痕', '请示'] :
            ['分片协调', '督办社区', '初审上报', '请示'],
          forbidden: ['定县级规则', '调县级专项资金', '决定救助待遇', '管干部任免', '实施他线项目'],
          escalationThreshold: { minScale: 1, requiresAny: [] },
          attention: terrChief ? 3 : 2, crossLineRole: '属地协调与初审' }), id);
      }
      if (id.scope === 'committee' || id.scope === 'government') {
        var isParty = id.scope === 'committee';
        return I.enrichSeatProfile(I.seatProfile({ id: (isParty ? 'party' : 'gov') + '-' + id.band + '-' + id.kind,
          title: id.title || (isParty ? '委员会领导' : '政府领导'), rank: '领导班子',
          platform: 'territorial', system: id.sys || (isParty ? 'party' : 'gov'),
          seat: isParty ? (id.kind === 'chief' || id.kind === 'chair' ? 'party-chief' : 'party-deputy') :
            (id.kind === 'chief' ? 'gov-chief' : 'gov-deputy'),
          band: id.band, affairBand: id.affairBand || id.band, line: isParty ? 'party-lead' : 'gov',
          lines: ['*'], scope: id.scope, jurisdiction: bandName + (isParty ? '方向与干部队伍' : '政府工作'),
          resources: isParty ? ['委员会议事', '干部工作程序', '班子分工', '政治动员'] :
            ['财政统筹', '部门分工', '重大项目推进', '属地协调'],
          verbs: isParty ? ['定方向', '管干部', '主持议事', '压实责任', '督办', '协调'] :
            ['统筹资金', '分配任务', '决定实施', '协调部门', '督办', '请示'],
          forbidden: isParty ? ['直接拨付财政资金', '替代政府实施项目', '办纪律案件定性量纪', '直接核定具体待遇名单'] :
            ['直接决定干部任免', '办纪律案件', '替代委员会定方向', '绕过预算程序拨款'],
          escalationThreshold: { minScale: 3, requiresAny: ['county-wide', 'major-project', 'fiscal-risk', 'collective-complaint', 'cadre', 'major-risk', 'direction'] },
          attention: id.kind === 'chief' || id.kind === 'chair' ? 4 : 3,
          crossLineRole: isParty ? '定方向并压实责任' : '统筹实施' }), id);
      }
      if (id.kind === 'staff' || id.kind === 'clerk' || id.scope === 'staff') {
        return I.enrichSeatProfile(I.seatProfile({ id: id.band + '-' + id.line + '-staff', title: id.title || '科员',
          rank: '科员级', platform: 'department', system: id.sys || 'gov', seat: 'staff',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'staff',
          jurisdiction: bandName + id.line + '条线承办环节',
          resources: ['承办台账', '核查记录', '请示报告'],
          verbs: ['查清', '核对', '拟稿', '汇报', '留痕', '请示'],
          forbidden: ['决定待遇', '调动资金', '承诺名额', '对外拍板', '管干部任免', '实施他线项目'],
          escalationThreshold: { minScale: 1, requiresAny: [] }, attention: 2, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'inner' || id.scope === 'inner') {
        return I.enrichSeatProfile(I.seatProfile({ id: id.band + '-' + id.line + '-inner', title: id.title || '内设负责人',
          rank: '内设负责人', platform: 'department', system: id.sys || 'gov', seat: 'inner-chief',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'inner',
          jurisdiction: bandName + id.line + '条线内设科室',
          resources: ['科室分工', '业务把关', '方案草案', '督查清单'],
          verbs: id.band === 'central' ? ['拟制度框架', '提试点建议', '拟标准', '协调部省', '请示'] :
            id.band === 'province' ? ['拟政策口径', '提分配建议', '选试点建议', '督查', '请示', '协调'] :
            ['分活', '把关', '拟方案', '督办', '请示', '协调'],
          forbidden: ['最终拍板', '跨部门调钱', '决定干部任免', '替代主官决定', '实施他线项目'],
          escalationThreshold: { minScale: id.band === 'county' || id.band === 'town' ? 2 : 3,
            requiresAny: ['province-rule', 'cross-city', 'policy', 'national-rule', 'cross-province', 'system-reform', 'county-rule'] },
          attention: 2, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'deputy' || id.kind === 'exec') {
        return I.enrichSeatProfile(I.seatProfile({ id: id.band + '-' + id.line + '-deputy', title: id.title || '部门副职',
          rank: '副职', platform: 'department', system: id.sys || 'gov', seat: 'department-deputy',
          band: id.band, affairBand: id.affairBand || id.band, line: id.line, scope: 'department',
          jurisdiction: bandName + id.line + '条线分管领域',
          resources: ['分管业务', '协调会议', '督办通报', '方案建议'],
          verbs: ['协调', '督办', '提方案', '分管处置', '请示', '汇报'],
          forbidden: ['替代主官全局拍板', '管干部任免', '办纪律案件', '实施他线项目', '绕过主官调钱'],
          escalationThreshold: { minScale: 2, requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk'] },
          attention: 3, crossLineRole: crossRole }), id);
      }
      if (id.kind === 'chief' && id.scope === 'department') {
        return I.enrichSeatProfile(I.seatProfile({ id: id.band + '-' + id.line + '-chief', title: id.title || '部门主官',
          rank: id.band === 'county' ? '正科级' : '正处级', platform: 'department', system: id.sys || 'gov',
          seat: 'department-chief', band: id.band, affairBand: id.affairBand || id.band, line: id.line,
          scope: 'department', jurisdiction: id.band + '级' + id.line + '条线',
          resources: ['资金与名额', '机构监管', '规则执行'],
          verbs: ['定方案', '调资源', '督办', '协调', '请示'],
          forbidden: ['管干部任免', '办纪律案件', '实施他线项目', '替基层处理日常个案'],
          escalationThreshold: { minScale: id.band === 'county' ? 3 : 4,
            requiresAny: ['cross-township', 'collective-complaint', 'county-rule', 'county-funding', 'major-institution-risk', 'cross-county', 'city-rule', 'city-funding'] },
          attention: 3,
          crossLineRole: crossRole }), id);
      }
    }
    if (input.line && input.band && (!input.kind || !input.scope)) {
      return MC.seatProfileFor({ line: input.line, band: input.band, kind: input.kind || 'chief',
        scope: input.scope || 'department', sys: input.system || input.sys || 'gov', title: input.title });
    }
    return null;
  };

  I.MCA_SEED_META = {
    'care-night': { scale: 3, flags: ['major-institution-risk', 'collective-complaint'], projectId: 'mca-care' },
    'relief-list': { scale: 3, flags: ['county-rule', 'county-funding'], projectId: 'mca-relief' },
    'community-rule': { scale: 3, flags: ['cross-township', 'collective-complaint', 'county-rule'], projectId: 'mca-community' },
    'funding': { scale: 4, flags: ['county-funding'], projectId: 'mca-care' },
    'funeral-fee': { scale: 3, flags: ['collective-complaint', 'major-institution-risk'], projectId: 'mca-community' },
    'veteran-post': { scale: 3, flags: ['county-rule'], projectId: 'mca-relief' },
    'shelter-rain': { scale: 4, flags: ['cross-township', 'major-institution-risk'], projectId: 'mca-community' },
    'adoption-backlog': { scale: 3, flags: ['cross-township', 'county-rule'], projectId: 'mca-relief' }
  };
  /* 填充文本不进入新 Matter 正文：占位符、职责样板、材料份数/工作日/原件缺页/
   * 台账销号等伪具体填充句整句剔除，只留冲突本身。 */
  I.FILLER_RE = /原件|缺页|个工作日|份材料|销号|台账|依据：|边界：|职责：|催办|不同意见交给|只决定自身职责|跨机关事项商请|专业许可和预算调整|主责机关收到风险报告|支持与反馈|按县级分工衔接/;
  I.cleanSeedText = function cleanSeedText(text) {
    var cleaned = String(text || '')
      .replace(/\{[^}]+\}/g, '有关方面')
      .replace(/本机关拟实施/g, '有关项目拟实施')
      .replace(/本机关承办单位与同级协作机关/g, '承办单位')
      .replace(/本机关/g, '局里')
      .replace(/职责：[^。\n]*(。|\n|$)/g, '');
    cleaned = cleaned.split(/(?<=[。；\n])/).filter(function (sentence) {
      return sentence.trim() && !I.FILLER_RE.test(sentence);
    }).join('');
    return cleaned.replace(/\s+/g, ' ').trim();
  }
  MC.cleanSeedText = I.cleanSeedText;
  I.projectForSeed = function projectForSeed(line, text) {
    if (!MC.LINE_PROFILES || !MC.LINE_PROFILES[line]) return null;
    var rules = {
      mca: [[/养老|照护|床位|护理/, 'mca-care'], [/救助|低保|特困|残疾|儿童|妇女|退役|慈善|收养|婚姻/, 'mca-relief'],
        [/社区|基层|议事|社会组织|殡葬|区划|地名|福彩/, 'mca-community']],
      justice: [[/复议|应诉|诉讼|合法性|执法|规范性文件|备案|法治政府/, 'justice-reconsideration'],
        [/法律援助|公共法律|调解|律师|公证|鉴定|普法/, 'justice-legal-service'],
        [/社区矫正|安置帮教|戒毒|出所|监狱/, 'justice-corrections']],
      fin: [[/债务|债券|融资|担保|展期/, 'fin-debt'],
        [/国库|库款|支付|采购|非税|票据|应急支出/, 'fin-treasury'],
        [/预算|绩效|决算|资产|社保基金|转移支付|财政出资|会计/, 'fin-budget']],
      org: [[/编制|职数|机构|增编|超编|混编/, 'org-establishment'],
        [/考核|基层组织|组织经费|软弱涣散|提醒函询/, 'org-evaluation'],
        [/干部|任免|考察|提拔|公务员|招录|调配|档案|人才|轮岗|培训|挂职|个人有关事项/, 'org-cadre']],
      prop: [[/出版|版权|盗版|广播|电视|播出|发行/, 'prop-publishing'],
        [/意识形态|文化|精品|基层文化|阵地责任/, 'prop-culture'],
        [/舆情|宣传|新闻|发布|谣言|自媒体|对外|应急信息/, 'prop-public-opinion']],
      polaff: [[/队伍|教育整顿|执法司法|衔接|监督协调|重大疑难案件/, 'polaff-team'],
        [/维稳|群体性|政治安全|应急|治安综合/, 'polaff-stability'],
        [/平安|信访|矛盾|治安|网格|扫黑|未成年人|调解体系/, 'polaff-safety']],
      office: [[/社会工作|志愿|社会组织|基层治理|基层减负/, 'office-social'],
        [/督查|督办|保密|档案|批示件|销号/, 'office-supervision'],
        [/文稿|会议|日程|用印|值守|信息报送|纪要/, 'office-service']],
      gov: [[/财政|资金|债务|土地|能耗|安全|应急|资产|担保/, 'gov-risk'],
        [/民生|教育|医疗|养老|救助|住房|就业/, 'gov-livelihood'],
        [/项目|招商|改革|营商|跨部门|交办|统筹|协调/, 'gov-coordination']],
      govOffice: [[/信访|公开|热线|督办|工单/, 'govOffice-supervision'],
        [/机关事务|用房|车辆|接待|窗口|保障/, 'govOffice-service'],
        [/会议|公文|值守|信息|日程|运转/, 'govOffice-operation']],
      dev: [[/能源|价格|粮|储备|保供|必需品/, 'dev-energy'],
        [/商务|外贸|外资|消费|市场|经营主体|食品|药品|特种设备|信用/, 'dev-market'],
        [/规划|项目|投资|审批|核准|备案|产能|产业/, 'dev-planning']],
      tech: [[/知识产权|专利|侵权|商标|版权|无线电|频率|台站/, 'tech-ip'],
        [/科技|科研|成果|高新|创新平台|研发/, 'tech-innovation'],
        [/技改|产业|专精特新|中小企业|工业互联网|清欠/, 'tech-industry']],
      fsr: [[/资产|产权|资本收益|盘活|处置|清查/, 'fsr-assets'],
        [/国企|国有企业|僵尸|负责人考核|混改|重组/, 'fsr-soe'],
        [/金融|集资|担保|小贷|风险处置/, 'fsr-risk']],
      tax: [[/稽查|虚开|发票|偷逃|骗税|注销清算/, 'tax-compliance'],
        [/退税|优惠|减税|个税|信用|纳税服务/, 'tax-service'],
        [/征收|税源|欠税|社保费|组织收入/, 'tax-collection']],
      tobacco: [[/烟叶|烟农|种植|收购/, 'tobacco-leaf'],
        [/假烟|走私|货源|配给|非法流通|价格|市场检查/, 'tobacco-market'],
        [/许可|零售户|档位|未成年人|无证经营/, 'tobacco-monopoly']],
      mem: [[/物资|储备|救援|消防|值班|信息报告|队伍/, 'mem-rescue'],
        [/防汛|防灾|避险|转移|地质灾害|森林防火|预案|演练|救灾/, 'mem-disaster'],
        [/安全生产|隐患|事故|危化|矿山|执法|停产|危险源/, 'mem-safety']],
      housing: [[/老旧小区|市政|供水|燃气|物业|维修资金|道路桥梁/, 'housing-renewal'],
        [/建筑|施工|质量|城管|占道|违法建设|违建/, 'housing-quality'],
        [/房地产|预售|烂尾|保交房|保障性住房|楼盘|业主/, 'housing-delivery']],
      transport: [[/客运|公交|班线|站场|乘客|农村出行/, 'transport-passenger'],
        [/货运|治超|超限|超载|非法营运|危险货物|营运许可/, 'transport-freight'],
        [/公路|道路|桥梁|养护|路政|农村公路/, 'transport-road']],
      agri: [[/宅基地|集体|建房|人居环境|发包/, 'agri-collective'],
        [/农机|农产品|质量安全|动物防疫|畜禽|养殖/, 'agri-quality'],
        [/粮食|农田|耕地|补贴|种子|化肥|农资|种植/, 'agri-grain']],
      court: [[/执行|案款|查封|冻结|被执行人|保全/, 'court-enforcement'],
        [/立案|诉讼服务|调解|信访|申诉|司法救助|陪审/, 'court-access'],
        [/审判|裁判|庭审|审限|合议庭|文书|上诉|发改/, 'court-trial']],
      proc: [[/公益诉讼|未成年|未检|司法救助|控告申诉/, 'proc-public'],
        [/监督|立案监督|侦查活动|审判监督|抗诉|刑罚执行|社区矫正/, 'proc-supervision'],
        [/批捕|逮捕|起诉|公诉|羁押|证据|退回补充侦查/, 'proc-prosecution']],
      cyber: [[/数据|个人信息|网络安全|信息化|政务数据/, 'cyber-data'],
        [/平台|自媒体|网站|账号|未成年人网络|备案/, 'cyber-platform'],
        [/舆情|谣言|删帖|网络暴力|辟谣|舆论/, 'cyber-opinion']],
      audit: [[/整改|销号|回头看|成果运用|问责建议|审计计划/, 'audit-rectification'],
        [/经济责任|责任定性|重大决策|线索移送|取证|异议/, 'audit-responsibility'],
        [/预算|专项资金|政府投资|超概算|采购|资产处置|结转结余/, 'audit-budget']],
      water: [[/采砂|岸线|行洪|生态流量|小水电|水土保持|河湖/, 'water-river'],
        [/供水|饮水|灌溉|水源|取水|水费|维修养护/, 'water-supply'],
        [/防洪|防汛|水库|泄洪|山洪|堤防|险情|物资队伍/, 'water-flood']],
      united: [[/民族|宗教|互嵌|信教|少数民族/, 'united-ethnic'],
        [/民营|商会|新的社会阶层|侨务|企业座谈/, 'united-economy'],
        [/社会各界|各界协商团体|无团体|政治安排|代表人士|培训梯队/, 'united-representation']],
      policy: [[/文稿|智库|政策解读|保密|研究成果|讲话/, 'policy-writing'],
        [/改革|试点|政策跟踪|意见征求|可行性/, 'policy-reform'],
        [/调研|课题|样本|数据核验|报告呈报|决策咨询/, 'policy-research']],
      edu: [[/体育|赛事|场馆|青年|青少年|心理健康/, 'edu-sports-youth'],
        [/教师|校园|安全|欺凌|食品|校车|职业教育|实习|编制|职称/, 'edu-teachers'],
        [/招生|学位|入学|学籍|幼儿园|民办|校外培训|划片/, 'edu-seats']],
      superv: [[/巡察|整改|问责|廉政教育|权力运行监督/, 'superv-inspection'],
        [/立案|留置|审查调查|打听案情|说情|案件审理|定性量纪/, 'superv-cases'],
        [/线索|初核|谈话函询|移送/, 'superv-clues']]
    }[line] || [];
    for (var i = 0; i < rules.length; i++) if (rules[i][0].test(text)) return rules[i][1];
    if (line === 'office') {
      var officeHash = 0; for (var oi = 0; oi < text.length; oi++) officeHash += text.charCodeAt(oi);
      return ['office-service','office-supervision','office-social'][officeHash % 3];
    }
    if (['audit','water','united','policy'].indexOf(line) >= 0) {
      var lineHash = 0; for (var li = 0; li < text.length; li++) lineHash += text.charCodeAt(li);
      return MC.LINE_PROFILES[line].projects[lineHash % MC.LINE_PROFILES[line].projects.length].id;
    }
    return MC.LINE_PROFILES[line].projects[0].id;
  }
  MC.projectForSeed = I.projectForSeed;
  MC.extractSeed = function (input) {
    input = input || {};
    var meta = I.MCA_SEED_META[input.id] || {};
    var curated = !!I.MCA_SEED_META[input.id] || !!input.curated;
    if (input.line && MC.LINE_PROFILES && MC.LINE_PROFILES[input.line] && input.context) curated = true;
    var facts = input.facts || {};
    var scale = input.scale || meta.scale;
    if (!scale) {
      if (input.projectType || input.crossLine) scale = 3;
      else if ((input.size || 0) >= 2 || (input.priority || 0) >= 2) scale = 4;
      else if ((input.size || 0) >= 1.5 || (input.phase || 0) >= 6 || input.source === 'key') scale = 3;
      else if ((input.size || 0) >= 1 || (input.phase || 0) >= 5) scale = 2;
      else scale = 1;
    }
    var topicText = I.cleanSeedText(input.topic || input.title || '未命名主题');
    var conflictText = I.cleanSeedText(input.conflict || facts.issue || input.body || input.title || '');
    var derivedFlags = I.clone(input.escalationFlags || meta.flags || []);
    if (!derivedFlags.length) {
      /* 升级标记从种子文本推导，不再 scale>=3 就全标记放行。 */
      var flagText = topicText + ' ' + conflictText;
      function flagIf(re, flag) { if (re.test(flagText)) derivedFlags.push(flag); }
      flagIf(/集体|群众投诉|信访|多人|联名/, 'collective-complaint');
      flagIf(/资金|预算|财政|拨付|经费|债务|库款|采购/, 'county-funding');
      flagIf(/资金|预算|财政|拨付|经费|债务|库款|采购/, 'city-funding');
      flagIf(/规则|口径|制度|标准|办法|规范性文件|备案审查/, 'county-rule');
      flagIf(/规则|口径|制度|标准|办法|规范性文件|备案审查/, 'city-rule');
      flagIf(/规则|口径|制度|标准|办法|规范性文件|备案审查/, 'province-rule');
      flagIf(/全国|跨省|部省|转移支付/, 'national-rule');
      flagIf(/跨省|省际/, 'cross-province');
      flagIf(/改革|试点|制度框架/, 'system-reform');
      flagIf(/机构|学校|医院|养老院|安全|事故|隐患|危桥|消防/, 'major-institution-risk');
      flagIf(/全县|多个乡镇|跨乡镇|各乡镇|街道.*矛盾|区县/, 'cross-township');
      flagIf(/全市|各区县|跨县|区县.*分配/, 'cross-county');
      flagIf(/全省|各市|跨市|市县.*分配/, 'cross-city');
      flagIf(/全县|县级|重大项目|财政风险|稳定|信访/, 'county-wide');
      flagIf(/重大项目|工程|产业园|投资|建设/, 'major-project');
      flagIf(/财政风险|债务|库款缺口|工资.*缺口/, 'fiscal-risk');
      flagIf(/线索|违规|纪律|处分|问责/, 'clue');
      flagIf(/线索|违规|纪律|处分|问责/, 'discipline-risk');
      flagIf(/干部|任免|班子|人事/, 'cadre');
      flagIf(/方向|改革|重大风险|稳定/, 'direction');
      flagIf(/政策|口径|标准|规则/, 'policy');
      if (scale >= 4 && !derivedFlags.length) derivedFlags.push('major-project');
    }
    var archetype = topicText.indexOf('：') >= 0 ? topicText.split('：').slice(1).join('：') :
      /已经办完|能算办完|算完成/.test(conflictText) ? '完成认定' :
      /谈不拢|分歧|争议/.test(conflictText) ? '双方分歧' :
      /对不上|不一致|口径/.test(conflictText) ? '说法对不上' :
      /先做|优先|排序/.test(conflictText) ? '先后排序' :
      /还没解决|积压|逾期/.test(conflictText) ? '久拖未决' :
      /查出|发现.*问题|隐患/.test(conflictText) ? '查出问题' : topicText.slice(0, 12);
    return {
      seedId: input.seedId || input.id || 'seed',
      line: input.ownerLine || input.line || (curated ? 'mca' : 'unknown'),
      context: I.clone(input.context || null), domain: input.context && input.context.domain || null,
      topic: topicText,
      conflict: conflictText,
      archetype: archetype,
      actorsHint: I.clone(input.actorsHint || (input.slots ? Object.keys(input.slots) : [])),
      projectHint: input.projectHint || input.projectType || meta.projectId || null,
      projectId: input.projectId || meta.projectId ||
        I.projectForSeed(input.ownerLine || input.line || (curated ? 'mca' : 'unknown'), topicText + ' ' + conflictText),
      crossLine: !!input.crossLine, projState: input.projState || null, projFamily: input.projFamily || null,
      genre: input.genre || null, affair: input.affair || null, cluster: input.cluster || null,
      bandGate: I.clone(input.bandGate || []), sourceKind: input.source || null,
      scale: scale,
      escalationFlags: derivedFlags,
      weight: input.weight || (scale >= 4 ? 3 : scale >= 3 ? 2 : 1),
      curated: curated,
      curatedOptions: curated ? I.clone(input.curatedOptions || input.options || []) : [],
      proposedOptions: I.clone(input.proposedOptions || []),
      ignoredLegacy: {
        optionCount: (input.opts || []).length,
        tiers: (input.opts || []).map(function (o) { return o.tier || null; }).filter(Boolean),
        decides: (input.opts || []).map(function (o) { return o.decide || null; }).filter(Boolean),
        hasStartProject: (input.opts || []).some(function (o) { return !!o.startProject; })
      }
    };
  };
  I.forbiddenHit = function forbiddenHit(profile, label) {
    var text = String(label || '');
    return profile.forbidden.filter(function (rule) {
      var key = rule.replace(/^(直接|替代|替|绕过)/, '');
      return text.indexOf(rule) >= 0 || (key.length >= 4 && text.indexOf(key) >= 0) ||
        (/核定.*收费/.test(text) && /核定社区收费/.test(rule)) ||
        (/任免|调整.*干部|决定.*人选/.test(text) && /干部任免|决定社区书记人选/.test(rule)) ||
        (/实施.*项目|拟实施/.test(text) && /实施他线项目|替代政府实施项目/.test(rule)) ||
        (/拨付|拨款/.test(text) && /拨付财政资金|最终批准资金|直接给县拨款/.test(rule));
    })[0] || null;
  }
  I.fallbackVerb = function fallbackVerb(profile) {
    var preferred = ['请示', '协调', '督办', '提出处置建议', '提分配建议', '初审上报', '压实责任'];
    for (var i = 0; i < preferred.length; i++) {
      if (profile.verbs.some(function (v) { return v.indexOf(preferred[i]) >= 0; })) return preferred[i];
    }
    return profile.verbs[profile.verbs.length - 1] || '协调';
  }
  I.seedObject = function seedObject(seed) {
    var topic = String(seed.topic || seed.title || '这件事').replace(/^有关方面：/, '');
    var object = topic.split('：')[0].split('，')[0].trim();
    if (['这件事', '有关方面', '未命名事项', ''].indexOf(object) >= 0) {
      var conflict = String(seed.conflict || '');
      object = /土方/.test(conflict) ? '土方计量' :
        conflict.split(/[，。；]/)[0].replace(/^(应急抢修和永久修复由不同项目承担|对方又来反映|新一轮工作要开始了)/, '')
          .slice(0, 14) || '辖区事项';
    }
    return object.length > 22 ? object.slice(0, 22) : object;
  }
  I.stickingPoint = function stickingPoint(seed) {
    var text = String(seed.conflict || '').replace(/有关方面/g, '承办单位').replace(/有人/g, '承办单位').replace(/合作双方/g, '承办单位与基层单位');
    var m = text.match(/把([^，。；]{2,18})当成([^，。；]{2,18})/);
    if (m) return m[1] + '与' + m[2] + '口径不一致';
    var clauses = text.split(/[。；]/).map(function (x) { return x.trim(); }).filter(Boolean);
    var hit = clauses.filter(function (x) {
      return /未|不一致|对不上|缺口|积压|逾期|投诉|争议|谈不拢|矛盾|隐患|不足|拖欠|错发/.test(x);
    })[0];
    if (hit) {
      hit = hit.replace(/^.*?(?:新资料却显示|却发现|发现)：/, '')
        .replace(/^本来准备[^，]*，/, '').replace(/，?你会怎么选.*$/, '')
        .replace(/，?你准备.*$/, '').replace(/，?工作卡在这里.*$/, '');
      if (hit.indexOf('：') >= 0) hit = hit.split('：').slice(1).join('：');
      if (hit.length > 30) {
        var cut = hit.slice(0, 30);
        var comma = Math.max(cut.lastIndexOf('，'), cut.lastIndexOf('、'));
        hit = comma >= 12 ? cut.slice(0, comma) : cut;
      }
      return hit;
    }
    return { '完成认定': '完成标准与实际落实不一致', '双方分歧': '双方责任分工谈不拢',
      '说法对不上': '各方说法互相矛盾', '先后排序': '先后顺序和资源分配未定',
      '久拖未决': '积压原因和责任人未定', '查出问题': '查出的问题由谁整改未定' }[seed.archetype] ||
      '责任分工和完成期限未定';
  }
  I.opponentFor = function opponentFor(profile, seed, crossLineRole, coordinationRole) {
    if (crossLineRole) return '项目主责部门';
    if (coordinationRole && /属地|分片/.test(coordinationRole)) return '社区、物业与辖区单位';
    if (coordinationRole) return '牵头部门与财政部门';
    if (profile.seat === 'staff') return '基层承办单位';
    if (profile.seat === 'inner-chief' || /-inner$/.test(profile.seat)) return '下级报送单位';
    return { fin: '申请资金的预算单位', justice: '执法单位与当事人', mca: '基层经办单位与服务机构',
      audit: '被审计单位', superv: '被审查对象与关系人', org: '申请增编部门', prop: '业务部门与违规传播主体', polaff: '推诿责任的政法单位', dev: '违规项目与市场经营主体', housing: '建设与施工单位',
      health: '医疗机构与定点医药机构', edu: '学校与家长', transport: '承运与施工单位', water: '用水与施工单位',
      agri: '村集体与经营主体', court: '当事人与被执行人', proc: '侦查审判机关与关系人', cyber: '平台企业与造谣账号', mee: '排污企业', mem: '生产经营单位', pub: '涉事单位与群众', united: '要求违规安排的关系人', policy: '要求迎合结论的业务部门',
      hrss: '用人单位', power: '要求插队接电与窃电违规用电户', data: '虚报直报企业与干预统计部门', natres: '违法占地与要求违规批地单位', npc: '敷衍议案建议与干预代表履职关系人', office: '要求插队上会与督办推诿单位',
      gov: '争资源与推诿责任的部门', govOffice: '信访公开推诿与占用机关资产单位' }[profile.line] || '承办单位与受影响方';
  }
  I.resourceFor = function resourceFor(profile, seed) {
    if (profile.platform === 'street' || profile.platform === 'township' ||
        /^territorial-/.test(profile.seat)) return '社区网格与属地协调席位';
    if (profile.seat === 'gov-chief' || profile.seat === 'gov-exec') return '县级统筹资金与部门分工';
    if (profile.seat === 'party-chief') return '常会议事与班子分工';
    if (profile.seat === 'staff') return '核查记录与请示通道';
    if (profile.line === 'fin') return profile.band === 'central' ? '转移支付规则与全国资金接口' :
      profile.band === 'province' ? '省级分配公式与绩效口径' :
      profile.band === 'city' ? '市级区县分配盘子' : '县级预算盘子与库款';
    if (profile.line === 'justice') return '合法性意见与执法监督权';
    if (profile.line === 'mca') return profile.band === 'county' ? '救助名额与民政专项资金' : '条线资金分配与基层承接口径';
    if (profile.line === 'audit') return profile.band === 'central' ? '全国审计监督与整改规则接口' :
      profile.band === 'province' ? '省级审计计划与整改口径' :
      profile.band === 'city' ? '市级审计项目区县盘子' : '审计取证报告审定与整改督办权';
    if (profile.line === 'water') return profile.band === 'central' ? '全国防洪供水与河湖采砂规则接口' :
      profile.band === 'province' ? '省级水量调度与河湖治理口径' :
      profile.band === 'city' ? '市级防汛供水采砂区县盘子' : '水库调度供水灌溉与河湖采砂执法权';
    if (profile.line === 'united') return profile.band === 'central' ? '全国统战协商与民族宗教规则接口' :
      profile.band === 'province' ? '省级代表人士与民族宗教口径' :
      profile.band === 'city' ? '市级统战协商联谊区县盘子' : '社会各界人士协商民族宗教与民营经济联谊权';
    if (profile.line === 'policy') return profile.band === 'central' ? '全国决策咨询与改革评估规则接口' :
      profile.band === 'province' ? '省级重大调研与改革论证口径' :
      profile.band === 'city' ? '市级调研课题改革试点区县盘子' : '重大调研改革论证与重要文稿起草权';
    if (profile.line === 'power') return profile.band === 'central' ? '全国供电可靠性与业扩接电规则接口' :
      profile.band === 'province' ? '省级负荷调度与农网改造口径' :
      profile.band === 'city' ? '市级保供电业扩接电区县盘子' : '供电调度业扩接电与故障抢修力量';
    if (profile.line === 'data') return profile.band === 'central' ? '全国统计调查与数据共享规则接口' :
      profile.band === 'province' ? '省级普查调查与数据质量口径' :
      profile.band === 'city' ? '市级普查样本直报核查区县盘子' : '统计调查普查组织与数据核查执法权';
    if (profile.line === 'natres') return profile.band === 'central' ? '全国土地矿产与不动产登记规则接口' :
      profile.band === 'province' ? '省级用地指标与耕地保护口径' :
      profile.band === 'city' ? '市级供地指标登记化解区县盘子' : '用地指标土地出让与不动产登记发证权';
    if (profile.line === 'mee') return profile.band === 'central' ? '全国环评许可与污染防治规则接口' :
      profile.band === 'province' ? '省级总量指标与督察整改口径' :
      profile.band === 'city' ? '市级污染治理环评许可区县盘子' : '环评审批排污许可与环境执法处罚权';
    if (profile.line === 'npc') return profile.band === 'central' ? '全国监督审查与代表工作规则接口' :
      profile.band === 'province' ? '省级执法检查与预算审查口径' :
      profile.band === 'city' ? '市级监督议题议案建议区县盘子' : '执法检查预算审查与议案建议督办权';
    if (profile.line === 'superv') return '问题线索与审查调查力量';
    if (profile.line === 'org') return profile.band === 'central' ? '全国干部工作规则接口' :
      profile.band === 'province' ? '省级干部考核与编制口径' :
      profile.band === 'city' ? '市级干部梯队与区县编制盘子' : '干部考察程序与编制职数';
    if (profile.line === 'prop') return profile.band === 'central' ? '全国宣传口径与阵地规则' :
      profile.band === 'province' ? '省级宣传口径与阵地标准' :
      profile.band === 'city' ? '市级宣传阵地与区县口径' : '宣传口径与出版广电阵地';
    if (profile.line === 'polaff') return profile.band === 'central' ? '全国政法协调规则接口' :
      profile.band === 'province' ? '省级平安建设与政法协调口径' :
      profile.band === 'city' ? '市级平安建设与区县协调' : '政法协调程序与平安考核';
    if (profile.line === 'office') return profile.band === 'central' ? '全国委员会办公与保密档案规则接口' :
      profile.band === 'province' ? '省级督查保密档案口径' : profile.band === 'city' ? '市级文会督办与区县口径' : '文稿会议程序与督查保密档案';
    if (profile.line === 'gov') return profile.band === 'central' ? '全国政府统筹与重大事项接口' :
      profile.band === 'province' ? '省级资源分配与市县统筹口径' : profile.band === 'city' ? '市级区县资源与任务统筹' : '县级统筹财力与跨部门分工';
    if (profile.line === 'govOffice') return profile.band === 'central' ? '全国政务运转公开与机关事务规则接口' :
      profile.band === 'province' ? '省级政务督办公开口径' : profile.band === 'city' ? '市级政务运转与区县督办' : '政府会议公文督办与机关事务保障';
    if (profile.line === 'dev') return profile.band === 'central' ? '全国规划投资市场能源规则接口' :
      profile.band === 'province' ? '省级投资市场能源分配口径' : profile.band === 'city' ? '市级项目市场能源区县盘子' : '规划项目审批与市场能源调度';
    if (profile.line === 'tech') return profile.band === 'central' ? '全国产业科技与知识产权规则接口' :
      profile.band === 'province' ? '省级技改高新与科技项目口径' :
      profile.band === 'city' ? '市级产业科技区县盘子' : '产业技改与科技项目核验权';
    if (profile.line === 'fsr') return profile.band === 'central' ? '全国金融监管与国有资产规则接口' :
      profile.band === 'province' ? '省级金融风险与国资监管口径' :
      profile.band === 'city' ? '市级金融国资区县盘子' : '金融风险与国有资产处置审核权';
    if (profile.line === 'tax') return profile.band === 'central' ? '全国税收征管与退税规则接口' :
      profile.band === 'province' ? '省级征管稽查与优惠口径' :
      profile.band === 'city' ? '市级税收征管区县盘子' : '税收征管稽查与退税审核权';
    if (profile.line === 'tobacco') return profile.band === 'central' ? '全国烟草专卖与货源配给规则接口' :
      profile.band === 'province' ? '省级专卖许可与市场整顿口径' :
      profile.band === 'city' ? '市级专卖市场区县盘子' : '烟草专卖许可与货源配给权';
    if (profile.line === 'health') return profile.band === 'central' ? '全国医保基金与公共卫生规则接口' :
      profile.band === 'province' ? '省级医保结算与疾控监测口径' :
      profile.band === 'city' ? '市级医疗床位与医保基金区县盘子' : '医院床位医护调度与医保基金监管权';
    if (profile.line === 'hrss') return profile.band === 'central' ? '全国社保待遇与就业规则接口' :
      profile.band === 'province' ? '省级社保基金与职称评聘口径' :
      profile.band === 'city' ? '市级就业岗位与社保待遇区县盘子' : '社保基金待遇核定与劳动监察权';
    if (profile.line === 'pub') return profile.band === 'central' ? '全国治安防控与执法规范规则接口' :
      profile.band === 'province' ? '省级治安防控与案件侦查口径' :
      profile.band === 'city' ? '市级警力防控与重大案件区县盘子' : '警力调度与刑事侦查治安执法权';
    if (profile.line === 'culture') return profile.band === 'central' ? '全国文物保护与文旅市场规则接口' :
      profile.band === 'province' ? '省级文物修缮与景区承载口径' :
      profile.band === 'city' ? '市级文旅资源与市场秩序区县盘子' : '文物保护审批与旅游市场执法权';
    if (profile.line === 'mem') return profile.band === 'central' ? '全国安全生产与应急救援规则接口' :
      profile.band === 'province' ? '省级隐患治理与物资调拨口径' :
      profile.band === 'city' ? '市级隐患治理与救援布防盘子' : '安全生产执法与应急物资调拨权';
    if (profile.line === 'housing') return profile.band === 'central' ? '全国房地产与城乡建设规则接口' :
      profile.band === 'province' ? '省级保交房与建筑质量口径' :
      profile.band === 'city' ? '市级保交房改造与城管执法盘子' : '预售资金监管与建筑质量城管执法权';
    if (profile.line === 'transport') return profile.band === 'central' ? '全国交通运输与治超规则接口' :
      profile.band === 'province' ? '省级公路养护与运输市场口径' :
      profile.band === 'city' ? '市级公路养护与客运货运盘子' : '公路养护与运输许可治超执法权';
    if (profile.line === 'agri') return profile.band === 'central' ? '全国粮食生产与农村改革规则接口' :
      profile.band === 'province' ? '省级粮食农田与集体资产口径' :
      profile.band === 'city' ? '市级粮食补贴与农田建设盘子' : '粮食补贴核定与宅基地集体资产监管权';
    if (profile.line === 'court') return profile.band === 'central' ? '全国审判执行与司法公开规则接口' :
      profile.band === 'province' ? '省级审判质效与执行攻坚口径' :
      profile.band === 'city' ? '市级审判执行区县盘子' : '审判委员会合议庭与执行查控案款权';
    if (profile.line === 'proc') return profile.band === 'central' ? '全国批捕起诉与法律监督规则接口' :
      profile.band === 'province' ? '省级法律监督与公益诉讼口径' :
      profile.band === 'city' ? '市级批捕起诉区县盘子' : '批捕起诉决定与法律监督公益诉讼权';
    if (profile.line === 'cyber') return profile.band === 'central' ? '全国网络舆情平台与数据安全规则接口' :
      profile.band === 'province' ? '省级舆情转办与平台治理口径' :
      profile.band === 'city' ? '市级舆情平台区县盘子' : '舆情巡查转办与平台约谈数据安全统筹权';
    if (profile.line === 'edu') return profile.band === 'central' ? '全国学位教师与体育青年规则接口' :
      profile.band === 'province' ? '省级招生教师与校园安全口径' :
      profile.band === 'city' ? '市级学位教师区县盘子' : '学位招生教师编制与校园安全体育青年统筹权';
    if (profile.seat === 'inner-chief' || /-inner$/.test(profile.seat)) return '方案草案与督查清单';
    return (profile.resources && profile.resources[0]) || '督办权';
  }
  /* 具体称谓：县委书记就书记、县长就县长、局长部长主任按实际岗位，
   * 玩家文本不用主官/副职/本座位这类框架称谓。 */
  I.chiefTitleOf = function chiefTitleOf(profile) {
    if (!profile) return '局长';
    if (profile.seat === 'party-chief') return '书记';
    if (profile.seat === 'gov-chief' || profile.line === 'gov')
      return { county: '县长', city: '市长', province: '省长', central: '总理' }[profile.band] || '县长';
    if (['org','prop','united'].indexOf(profile.line) >= 0) return '部长';
    if (['polaff','superv'].indexOf(profile.line) >= 0) return '书记';
    if (profile.line === 'court') return '院长';
    if (profile.line === 'proc') return '检察长';
    if (['office','govOffice','policy','cyber','dev','health','npc'].indexOf(profile.line) >= 0) return '主任';
    if (profile.line === 'fsr') return profile.band === 'county' ? '局长' : '主任';
    if (profile.line === 'edu') return profile.band === 'province' ? '主任'
      : profile.band === 'central' ? '部长' : '局长';
    if (profile.line === 'audit' && profile.band === 'central') return '审计长';
    if (['tax','tobacco','data'].indexOf(profile.line) >= 0) return '局长';
    if (profile.line === 'power') return '总经理';
    if (profile.band === 'province') return '厅长';
    if (profile.band === 'central') return '部长';
    return '局长';
  }
  MC.chiefTitleOf = I.chiefTitleOf;
  /* 市/省条线专属决策对象：每条线在市局长/省厅长层级管的盘子、口径、
   * 督查各是什么，写死到条线权力工具，不再用「区县盘子怎么分/
   * 省级口径和试点市县怎么定」一类层级变换后缀糊所有条线。 */
  I.BAND_LINE_NOUNS = {
    mca: ['救助养老资金名额', '救助认定与机构监管口径', '错保漏保抽查'],
    justice: ['法律援助与复议力量', '合法性审查与执法监督口径', '行政败诉案件复盘'],
    fin: ['转移支付与预算盘子', '预算编制与债务限额口径', '财政运行监测'],
    org: ['编制职数与干部名额', '选拔任用与考核口径', '选人用人专项检查'],
    prop: ['宣传经费与阵地资源', '新闻发布与出版审读口径', '舆情处置复盘'],
    polaff: ['政法专项经费', '平安建设考核口径', '重大案件协调督办'],
    superv: ['巡视巡察力量', '监督执纪问责口径', '线索处置抽查'],
    office: ['督查督办事项', '会议议程与文件运转口径', '领导批示办理抽查'],
    gov: ['重大项目与民生资金', '政府工作排序与考核口径', '政府督查通报'],
    govOffice: ['政务督办工单', '信访与政务公开口径', '积案化解抽查'],
    dev: ['项目审批与产业资金', '产业布局与市场监管口径', '重大项目进度督查'],
    tech: ['技改与科技资金', '企业认定与知识产权口径', '技改项目验收抽查'],
    fsr: ['国资与金融风险处置资源', '国企考核与金融监管口径', '债务风险排查'],
    tax: ['税收征管力量', '税收政策执行口径', '欠税清缴督查'],
    tobacco: ['专卖许可证与零售户布局', '专卖执法口径', '市场净化检查'],
    health: ['医保基金与床位资源', '医保支付与医疗监管口径', '医保基金监管抽查'],
    hrss: ['就业社保资金', '社保待遇与劳动监察口径', '欠薪治理督查'],
    pub: ['警力与治安防控资源', '执法办案与治安考核口径', '积案攻坚督查'],
    culture: ['文旅资金与景区资源', '文化市场与旅游执法口径', '景区安全检查'],
    mem: ['应急物资与救援力量', '安全生产执法口径', '重大隐患整改复查'],
    housing: ['保障房与改造资金', '预售监管与物业口径', '保交房进度督查'],
    transport: ['交通建设资金', '治超与运输监管口径', '危桥隐患排查'],
    agri: ['涉农补贴与高标准农田', '补贴核定与耕地保护口径', '惠农资金抽查'],
    court: ['审判执行力量', '立案审判执行口径', '执行积案清理'],
    proc: ['检察监督力量', '批捕起诉与公益诉讼口径', '法律监督案件抽查'],
    cyber: ['网信执法与平台治理资源', '舆情转办与数据安全口径', '平台整改复查'],
    edu: ['学位教师与教育资金', '招生与校园安全口径', '学位供给督查'],
    audit: ['审计项目与审计力量', '审计整改与结果运用口径', '整改销号抽查'],
    water: ['水利建设资金与水量指标', '防汛调度与河湖管护口径', '堤防隐患排查'],
    united: ['统战工作资源', '协商安排与民族宗教口径', '政策落实走访'],
    policy: ['调研课题与智库资源', '改革方案论证口径', '成果转化跟踪'],
    power: ['电网投资与接电容量', '业扩报装与有序用电口径', '停电投诉复盘'],
    data: ['数据与统计力量', '统计调查与数据共享口径', '数据质量抽查'],
    natres: ['用地指标与土地出让', '耕地保护与规划审批口径', '违法用地整改'],
    mee: ['环保资金与排污指标', '排污许可与执法口径', '突出环境问题整改'],
    npc: ['议案建议办理资源', '监督议题与代表工作口径', '议案办理抽查']
  };
  I.bandLineNouns = function bandLineNouns(profile) {
    return I.BAND_LINE_NOUNS[profile.line] || ['专项资金与名额', '业务执行口径', '督查抽查'];
  }
  MC.bandLineNouns = I.bandLineNouns;
  /* 市/省条线事项的标题决策对象与正文首句：按条线盘子/口径/督查与
   * 冲突类型生成，同一条线不同种子换问法，区县/市县是排序对象。 */
  I.bandLineFrame = function bandLineFrame(profile, seed, ctx, type) {
    /* 跨线种子（seed.line 与座位线不同）标题后半只围绕本事项对象，
     * 不贴座位线的盘子名词（财政的转移支付贴到采购争议上）。 */
    if (seed.line && seed.line !== profile.line) {
      var unit0 = profile.band === 'central' ? '省份' : profile.band === 'province' ? '市县' : '区县';
      var O0 = I.shortNounText(ctx.object, 12);
      var h0 = Math.floor(I.hash((seed.seedId || seed.topic) + '|' + profile.band) * 100000);
      var crossShorts = {
        money: [O0 + '的钱先保哪一项', '各' + unit0 + O0 + '缺口谁先补', O0 + '排序谁先谁后',
          '哪个' + unit0 + '的' + O0 + '先压减', O0 + '增量投向哪个' + unit0, '困难' + unit0 + '的' + O0 + '保到什么程度'],
        people: [O0 + '名额先给哪个' + unit0, '各' + unit0 + O0 + '名单排序谁在前',
          '哪个' + unit0 + '的' + O0 + '先扩面', O0 + '在' + unit0 + '间怎么轮候',
          '困难' + unit0 + '的' + O0 + '先补哪一批', O0 + '名额怎么调'],
        safety: ['哪个' + unit0 + '先停产整改', O0 + '先查哪个' + unit0,
          O0 + '隐患在哪个' + unit0 + '先清零', '各' + unit0 + '整改时限怎么分档',
          '哪个' + unit0 + '的' + O0 + '要挂牌督办', O0 + '不合格的' + unit0 + '怎么处置'],
        project: [O0 + '先在哪个' + unit0 + '开工', '各' + unit0 + O0 + '批次怎么排',
          O0 + '先投哪个' + unit0, '哪个' + unit0 + '的' + O0 + '先验收',
          O0 + '在' + unit0 + '间怎么分工不重复', '进度落后的' + unit0 + '怎么督办'],
        personnel: [O0 + '在各' + unit0 + '怎么调剂', O0 + '先在哪个' + unit0 + '试行',
          '哪个' + unit0 + '的班子先调整', O0 + '发现的问题怎么整改',
          '各' + unit0 + '考核结果怎么运用', O0 + '增量给哪个' + unit0],
        rule: [O0 + '先在哪个' + unit0 + '试点', '各' + unit0 + '执行' + O0 + '的过渡期多长',
          O0 + '的例外情形谁来审批', O0 + '怎么修订',
          '哪个' + unit0 + '先按新口径考核', O0 + '与考核怎么挂钩'],
        general: [O0 + '先督哪个' + unit0, O0 + '在各' + unit0 + '怎么排批次',
          O0 + '先向哪个' + unit0 + '倾斜', O0 + '在哪个' + unit0 + '先落地',
          '哪个' + unit0 + '的' + O0 + '先整改', O0 + '结果怎么与考核挂钩']
      };
      var list0 = crossShorts[type] || crossShorts.general;
      ctx.decisionShort = list0[h0 % list0.length];
      ctx.bodyLead = ['各' + unit0 + '都来争' + O0 + '，排序不定，下面就停摆。',
        unit0 + '报上来的' + O0 + '账对不上，要先定。',
        O0 + '口径不定，各' + unit0 + '各行其是，投诉已经上来了。',
        O0 + '结果摆在桌上，末位' + unit0 + '等着说法。',
        O0 + '就这么多，' + unit0 + '之间多分少分要说清理由。',
        '先试点还是全域推开，' + unit0 + '意见对立，等你拍板。'][Math.floor(h0 / 6) % 6];
      ctx.decisionObject = O0 + '在各' + unit0 + '之间的排序、口径和责任';
      return ctx;
    }
    var nouns = I.bandLineNouns(profile);
    var pool = nouns[0], rule = nouns[1], check = nouns[2];
    var unit = profile.band === 'central' ? '省份' : profile.band === 'province' ? '市县' : '区县';
    var chief = I.chiefTitleOf(profile);
    var h = Math.floor(I.hash((seed.seedId || seed.topic) + '|' + profile.band + '|' + profile.line) * 100000);
    var O = I.shortNounText(ctx.object, 12);
    var shorts = {
      money: [pool + '先保哪个' + unit, '各' + unit + '的' + pool + '缺口谁先补',
        pool + '排序：急难' + unit + '先行还是平均分', '哪个' + unit + '的' + pool + '先压减',
        pool + '增量投向哪个' + unit, '困难' + unit + '的' + pool + '保到什么程度'],
      people: [O + '名额先给哪个' + unit, '各' + unit + O + '名单排序谁在前',
        '哪个' + unit + '的' + O + '先扩面', O + '在' + unit + '间怎么轮候',
        '困难' + unit + '的' + O + '先补哪一批', check + '后' + O + '名额怎么调'],
      safety: ['哪个' + unit + '先停产整改', check + '先查哪个' + unit,
        O + '隐患在哪个' + unit + '先清零', '各' + unit + '整改时限怎么分档',
        '哪个' + unit + '的' + O + '要挂牌督办', check + '不合格的' + unit + '怎么处置'],
      project: [O + '先在哪个' + unit + '开工', '各' + unit + O + '批次怎么排',
        pool + '先投哪个' + unit + '的' + O, '哪个' + unit + '的' + O + '先验收',
        O + '在' + unit + '间怎么分工不重复', '进度落后的' + unit + '怎么督办'],
      personnel: [pool + '在各' + unit + '怎么调剂', rule + '先在哪个' + unit + '试行',
        '哪个' + unit + '的班子先调整', check + '发现的问题怎么整改',
        '各' + unit + '考核结果怎么运用', pool + '增量给哪个' + unit],
      rule: [rule + '先在哪个' + unit + '试点', '各' + unit + '执行' + rule + '的过渡期多长',
        rule + '的例外情形谁来审批', check + '后' + rule + '怎么修订',
        '哪个' + unit + '先按新' + rule + '考核', rule + '与' + pool + '怎么挂钩'],
      general: [check + '先督哪个' + unit, O + '在各' + unit + '怎么排批次',
        pool + '先向哪个' + unit + '倾斜', rule + '在哪个' + unit + '先落地',
        '哪个' + unit + '的' + O + '先整改', check + '结果怎么与考核挂钩']
    };
    var list = shorts[type] || shorts.general;
    ctx.decisionShort = list[h % list.length];
    var leads = [
      '各' + unit + '都来争' + pool + '，排序不定，下面就停摆。',
      unit + '报上来的' + O + '账对不上，' + check + '要先定。',
      rule + '不定，各' + unit + '各行其是，投诉已经上来了。',
      check + '结果摆在' + chief + '桌上，末位' + unit + '等着说法。',
      pool + '就这么多，' + unit + '之间多分少分要说清理由。',
      '先试点还是全域推开，' + unit + '意见对立，等' + chief + '拍板。'
    ];
    ctx.bodyLead = leads[Math.floor(h / 6) % leads.length];
    ctx.decisionObject = O + '在各' + unit + '之间的' + pool + '排序、' + rule + '和' + check + '责任';
    ctx.bandNouns = nouns;
    return ctx;
  }
  I.decisionFrame = function decisionFrame(profile, seed, ctx) {
    var text = seed.topic + ' ' + seed.conflict;
    var type = /资金|预算|财政|拨付|经费|债务|库款|采购|收费|补贴/.test(text) ? 'money' :
      /救助|养老|群众|居民|村民|低保|残疾|儿童|安置|就业|医保|社保/.test(text) ? 'people' :
      /安全|事故|隐患|消防|防汛|危桥|食品|药品/.test(text) ? 'safety' :
      /项目|工程|建设|产业|道路|桥梁|供水/.test(text) ? 'project' :
      /干部|任免|班子|人事|职数/.test(text) ? 'personnel' :
      /规则|口径|制度|标准|办法|规范性文件|备案/.test(text) ? 'rule' : 'general';
    ctx.type = type;
    if (ctx.coordinationRole && /属地初审/.test(ctx.coordinationRole)) {
      ctx.decisionShort = type === 'safety' ? '先核隐患点位、哪些情况上报主管' : type === 'people' ? '先核名单情况、哪些疑点上报主管' : type === 'money' ? '先核资金来源、哪些情况上报主管' : '先核事实、哪些疑点上报主管';
      ctx.decisionObject = ctx.object + '的真实情况、初审结论和必须上报主管的疑点';
      ctx.bodyLead = '你先核清情况，疑点报主管定。';
    } else if (ctx.coordinationRole && /属地协调|分片协调/.test(ctx.coordinationRole)) {
      ctx.decisionShort = type === 'safety' ? '现场先停什么、部门如何接手整改' : type === 'people' ? '居民诉求先办哪部分、部门如何接手' : type === 'money' ? '属地先垫哪部分、县级资金如何接手' : '社区、物业和县级部门各承担哪一段';
      ctx.decisionObject = ctx.object + '中社区、物业、辖区单位和县级部门的责任分段';
      ctx.bodyLead = (profile.platform === 'street' || profile.band === 'street' ? '街道' :
        profile.platform === 'township' || profile.band === 'town' ? '镇里' : '属地') +
        '先把现场和诉求分清，县级部门该接的要接走。';
    } else if (ctx.coordinationRole && /统筹/.test(ctx.coordinationRole)) {
      var coordBand = { town: '乡镇', street: '街道', county: '县级', city: '市级', province: '省级', central: '全国' }[profile.band] || '县级';
      var coordNouns = I.bandLineNouns(profile);
      ctx.decisionShort = type === 'money' ? coordBand + '财政保哪一项、压哪一项' :
        '哪个部门牵头' + I.shortNounText(ctx.object, 10) + '、谁担逾期责任';
      ctx.decisionObject = ctx.object + '的牵头部门、' + coordNouns[0] + '分配和逾期责任';
      ctx.bodyLead = ['单个部门定不了，牵头和逾期责任要一次定清。',
        '几个部门互相等对方先动，' + coordNouns[2] + '已经催了两次。',
        '牵头部门不定，' + coordNouns[0] + '就落不了地。'][I.seedHash(seed) % 3];
    } else if (ctx.coordinationRole) {
      var coordNouns2 = I.bandLineNouns(profile);
      var coordUnit = profile.band === 'province' ? '市县' : profile.band === 'city' ? '区县' : '乡镇街道';
      ctx.decisionShort = [I.shortNounText(ctx.object, 10) + '督办节点怎么定',
        coordNouns2[2] + '先查哪个' + coordUnit,
        I.shortNounText(ctx.object, 10) + '责任人名单谁来定',
        coordUnit + '的' + I.shortNounText(ctx.object, 10) + '进度怎么核'][I.seedHash(seed) % 4];
      ctx.decisionObject = ctx.object + '的责任人、' + coordNouns2[2] + '节点和汇报口径';
      ctx.bodyLead = ['督办盯节点和责任人，不替主责部门办。',
        coordNouns2[2] + '催了两次，' + coordUnit + '进度报得对不上。',
        '责任人不定，' + I.shortNounText(ctx.object, 10) + '就一直挂着。',
        '主责部门说条件不够，' + coordUnit + '等着督办结论。'][Math.floor(I.seedHash(seed) / 4) % 4];
    } else if (profile.band === 'central' || profile.band === 'province' || profile.band === 'city') {
      /* 中央条线同市省具体化：盘子/口径/督查按条线写死，
       * 排序对象是省份，不再缀全国规则一类层级变换后缀。 */
      I.bandLineFrame(profile, seed, ctx, type);
    } else if (profile.seat === 'staff') {
      ctx.decisionShort = '查清事实后请主管定口径';
      ctx.decisionObject = ctx.object + '的事实、证据和需要主管拍板的疑点';
      ctx.bodyLead = '你核清事实、提建议，名额资金不能先承诺。';
    } else if (profile.seat === 'inner-chief' || /-inner$/.test(profile.seat)) {
      ctx.decisionShort = '本科室把关，报' + I.chiefTitleOf(profile) + '审定';
      ctx.decisionObject = ctx.object + '的本科室把关结论和报机关领导审定的方案';
      ctx.bodyLead = '本科室先把关，方案报' + I.chiefTitleOf(profile) + '审定。';
    } else if (profile.seat === 'gov-exec' || profile.seat === 'gov-deputy') {
      var govChiefTitle = { county: '县长', city: '市长', province: '省长', central: '总理' }[profile.band] || '县长';
      ctx.decisionShort = '分管先统筹，报' + govChiefTitle + '定全局';
      ctx.decisionObject = ctx.object + '的分管统筹方案';
      ctx.bodyLead = '分管范围内先统筹，全局取舍报' + govChiefTitle + '定。';
    } else if (profile.seat === 'department-deputy' || /-deputy$/.test(profile.seat)) {
      ctx.decisionShort = '分管先处置，报' + I.chiefTitleOf(profile) + '定全局';
      ctx.decisionObject = ctx.object + '的分管处置方案';
      ctx.bodyLead = '分管范围内先处置，全局取舍报' + I.chiefTitleOf(profile) + '定。';
    } else {
      ctx.decisionShort = type === 'money' ? '保哪一项、压哪一项' :
        type === 'people' ? '名单和名额按什么顺序定' :
        type === 'safety' ? '先停什么、谁负责整改' :
        type === 'personnel' ? '人选和程序怎么定' :
        type === 'rule' ? '口径怎么定、谁来执行' :
        type === 'project' ? '先上哪一段、谁负责' : '方案和责任人怎么定';
      ctx.decisionObject = ctx.object + '的方案、资源分配和责任人';
      ctx.bodyLead = '';
    }
    return ctx;
  }
  I.contextFor = function contextFor(profile, seed, crossLineRole, coordinationRole) {
    var seedCtx = seed.context || {};
    var ctx = {
      object: seedCtx.object || I.seedObject(seed), sticking: seedCtx.sticking || I.stickingPoint(seed),
      opponent: crossLineRole || coordinationRole ? I.opponentFor(profile, seed, crossLineRole, coordinationRole) :
        seedCtx.opponent || I.opponentFor(profile, seed, crossLineRole, coordinationRole),
      resource: profile.band === 'county' && seedCtx.resource ? seedCtx.resource : I.resourceFor(profile, seed),
      actor: seedCtx.actor || null, domain: seedCtx.domain || seed.domain || null,
      evaluation: seedCtx.evaluation || profile.evaluation || null,
      redline: seedCtx.redline || null, returnInfo: seedCtx.returnInfo || null,
      deadlineText: seedCtx.deadlineText || (seed.scale >= 4 ? '本月底前' : seed.scale >= 3 ? '下月上会前' : '本月内'),
      crossLineRole: crossLineRole || null, coordinationRole: coordinationRole || null
    };
    return I.decisionFrame(profile, seed, ctx);
  }
  I.generatedEffects = function generatedEffects(strategy, scale, crossLineRole, seedOrMatter, profile) {
    var base = {
      robust: { perf: 84 + scale, trust: 2, team: 1, rep: 3, risk: -2 },
      aggressive: { perf: 76 + scale, trust: 2, team: -2, rep: -1, risk: 4 },
      harmonious: { perf: 72 + scale, trust: 0, team: 3, rep: 1, risk: 1 },
      delay: { perf: 42, trust: -3, team: -1, rep: -4, risk: 6 }
    }[strategy];
    var text = seedOrMatter ? String(seedOrMatter.topic || seedOrMatter.title || '') + ' ' +
      String(seedOrMatter.conflict || seedOrMatter.body || '') : '';
    if (/资金|预算|财政|拨付|债务|库款|采购/.test(text)) {
      if (strategy === 'robust') { base.team -= 1; base.risk -= 1; }
      if (strategy === 'aggressive') { base.trust += 1; base.team -= 1; base.risk += 2; }
      if (strategy === 'harmonious') { base.risk -= 1; }
    }
    if (/救助|养老|群众|居民|村民|低保|残疾|儿童|安置/.test(text)) {
      if (strategy === 'robust') { base.rep += 2; base.trust += 1; }
      if (strategy === 'aggressive') { base.rep -= 3; }
      if (strategy === 'delay') { base.rep -= 2; }
    }
    if (/安全|事故|隐患|消防|防汛|危桥/.test(text)) {
      if (strategy === 'robust') base.risk -= 2;
      if (strategy === 'delay') base.risk += 3;
    }
    if (crossLineRole) {
      if (strategy === 'robust') { base.perf += 2; base.risk -= 1; }
      if (strategy === 'aggressive') { base.team -= 1; base.risk += 2; }
    }
    var projectId = seedOrMatter && (seedOrMatter.projectId ||
      seedOrMatter.context && seedOrMatter.context.projectId);
    if (projectId && !crossLineRole) {
      base.project = {
        robust: { progress: 2, quality: 9, legitimacy: 7, support: 5, cost: 5, debt: 1, momentum: 6 },
        aggressive: { progress: 7, quality: -5, legitimacy: -8, support: -7, debt: 10, risk: 11, momentum: 8 },
        harmonious: { progress: 1, quality: 2, legitimacy: 2, support: 4, cost: 2, momentum: 3 },
        delay: { progress: -2, quality: -5, legitimacy: -5, support: -6, risk: 7, momentum: -8 }
      }[strategy];
      base.project.id = projectId;
    }
    return base;
  }

  I.seedHash = function seedHash(seed) {
    var h = 0, id = String((seed && (seed.seedId || seed.topic)) || '');
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return h;
  }
  /* 旧种子选项按冲突形态分结构：完成认定看核验、资金看排队、名单看公示、
   * 安全看停复工、分歧看责任划分……同一形态再按种子分三种取舍呈现
   * （核验/责任/公开等不同代价轴），不再共用一套骨架靠换名词区分。 */
  I.LINE_TOOL = { mca:'救助名额', justice:'合法性意见', fin:'预算盘子', org:'编制职数',
    prop:'宣传口径', polaff:'平安考核', superv:'线索核查', office:'督查清单', gov:'县级统筹',
    govOffice:'督办工单', dev:'项目审批', tech:'技改核验', fsr:'国资审核', tax:'征管稽查',
    tobacco:'专卖许可', health:'医保结算', hrss:'社保待遇', pub:'警力调度', culture:'旅游执法',
    mem:'安全执法', housing:'预售监管', transport:'治超执法', agri:'补贴核定', court:'执行查控',
    proc:'法律监督', cyber:'平台约谈', edu:'学位名额', audit:'审计取证', water:'水量调度',
    united:'协商安排', policy:'调研论证', power:'业扩接电', data:'数据核查', natres:'用地指标',
    mee:'排污许可', npc:'议案督办' };
  I.legacyForm = function legacyForm(seed, ctx) {
    var text = String(seed.topic || '') + ' ' + String(seed.conflict || '');
    if (/隐患|事故|停产|消防|危桥|泄漏|爆炸/.test(text)) return 'safety';
    if (/投诉|信访|联名|公开质疑|舆情|上访/.test(text)) return 'public';
    if (/已经办完|算完成|报了完成|能算办完|先算完成|已办结/.test(text)) return 'completion';
    if (/名单|名额|资格|排队|学位|床位|公示/.test(text)) return 'roster';
    if (/资金|预算|拨付|经费|债务|库款|采购|拖欠.*款|缺口/.test(text)) return 'money';
    if (/积压|逾期|久拖|未办结|长期未/.test(text)) return 'backlog';
    if (/谈不拢|分歧|争议|推诿|责任不清|互相扯皮/.test(text)) return 'dispute';
    if (/排序|先后|优先|批次|插队|顺序/.test(text)) return 'sequence';
    if (/规则|口径|制度|标准|办法|规范性文件|备案/.test(text)) return 'rule';
    if (/查出|不一致|对不上|未核|造假|虚报/.test(text)) return 'verify';
    return 'general';
  }
  MC.legacyForm = I.legacyForm;
  /* 法检纪旧种子同样按冲突形态分结构，动词只用座位权限内的程序动作：
   * 法院立案/审判/执行/再审，检察批捕/起诉/监督/公益诉讼，
   * 纪委线索/初核/立案/留置/问责；不写干预个案结果的选项。 */
  I.SEAT_FORM_LABELS = {
    court: {
      completion: [['逐案核审限与结案质量，{O}据实报结','通报虚假结案，追究承办法官责任','先结证据齐的案件，余下挂账督办','先按结案上报，案卷以后再补'],
        ['抽查{O}案卷，裁判文书齐全才结案','退回虚报结案，限{DL}重新审理','已宣判的先结，未送达的限期送达','维持原结案数，等上级评查']],
      backlog: [['专班清{O}积案，逐案定开庭日','约谈拖延法官，逾期通报','先清超审限最久一批','继续排队，等法官补齐'],
        ['{O}积案清单上墙，逐案办结','暂停新分案，全力清旧案','按难易分批，简案先清零','维持现状，等集中清理']],
      dispute: [['合议庭定{O}争议焦点，{DL}开庭','对推诿庭室通报并重新分案','先调解无争议部分，争议依法裁判','等当事人自行协商'],
        ['审判委员会讨论{O}法律适用','压实承办法官审限责任','诉前调解与立案登记并行','暂缓排期，等证据补齐']],
      public: [['公开{O}审判流程和办结时限','查处虚假诉讼，再回应诉求','先办最集中诉求，余下逐件答复','先不回应，等热度过去'],
        ['院长接访{O}当事人并公开答复','严查缠访闹访，诉求依法处理','约谈各方，先解决能办的','只发情况说明，不承诺结果']],
      money: [['案款逐笔核对，{O}按序发放','冻结涉案账户，先保执行到位','分期执行，申请人同意再分批','暂缓发放，等案款到账'],
        ['{DL}排定{O}执行顺序并公示','查封拍卖涉案财产保执行','保一半执行款，余款继续查控','先拖欠案款，保账面平衡']],
      verify: [['逐案评查{O}，再定处置','暂停{O}结案，查清问题再办','边评查边审理，先办无疑点案','等评查报告齐了再说'],
        ['案卷与庭审记录对不上就退回重审','造假虚报的通报并追责','疑点挂账，其余先行审理','先按报送数据上报']],
      general: [['依法立案审理{O}，{DL}见结果','限期审结{O}，逾期约谈承办法官','先调解后裁判，分步化解','暂缓排期，等证据补齐'],
        ['{DL}定{O}合议庭和审限节点','执行查控先行，限{P}{DL}履行','分阶段审理，先保最急部分','维持现状，下月再议'],
        ['再审审查{O}，符合条件才启动','集中执行攻坚，余案让路','协调各方共同承担','等上级法院指导意见']]
    },
    proc: {
      completion: [['逐案核{O}办结质量，属实才结案','通报虚假办结，追究承办检察官','先结证据齐的，余下挂账督办','先按办结上报，卷宗以后再补'],
        ['抽查{O}卷宗，决定文书齐全才认定','退回虚报办结，限{DL}重新审查','已决定的先结，未决定的限期办','维持原办结数，等上级评查']],
      backlog: [['专班清{O}积压，逐案定审查期限','约谈拖延承办人，逾期通报','先清羁押期限最紧一批','继续排队，等人手补齐'],
        ['{O}积压清单公开，逐案办结','暂停新受理，全力清旧案','按难易分批，简单件先清零','维持现状，等集中清理']],
      dispute: [['定{O}证据标准，{DL}作出决定','对推诿部门发检察建议','先办无争议部分，争议上检委会','等侦查机关补证后再定'],
        ['检委会讨论{O}法律适用','压实承办检察官审查责任','退回补充侦查与自行补证并行','暂缓决定，等证据补齐']],
      public: [['公开{O}审查结果和办结时限','先查不实信息，再回应诉求','先办最集中诉求，余下逐件答复','先不回应，等热度过去'],
        ['检察长接访{O}申诉人并公开答复','严查虚假申诉，诉求依法处理','约谈各方，先解决能办的','只发情况说明，不承诺结果']],
      money: [['涉案款物逐笔核对，{O}依法处置','冻结涉案资金，先保追赃挽损','分期追缴，责任人同意再分批','暂缓处置，等资金到账'],
        ['{DL}排定{O}追缴顺序并公示','查封涉案财产保追赃','保一半挽损，余款继续追缴','先拖欠处置，保账面平衡']],
      verify: [['逐案核清{O}证据，再定处置','暂停{O}决定，查清问题再办','边审查边补证，先办无疑点部分','等核查报告齐了再说'],
        ['卷宗与证据对不上就退回补侦','造假虚报的通报并追责','疑点挂账，其余先行审查','先按报送数据上报']],
      general: [['依法审查{O}，{DL}作出决定','扩大法律监督，限{P}{DL}整改','沟通补证后再决定','暂缓决定，等证据补齐'],
        ['{DL}定{O}批捕起诉审查节点','公益诉讼先行，限{P}{DL}整改','分阶段审查，先保最急部分','维持现状，下月再议'],
        ['抗诉审查{O}，符合条件才提出','集中监督攻坚，余事让路','协调各方共同承担','等上级检察院指导意见']]
    },
    superv: {
      completion: [['逐件核{O}整改实效，属实才认定','通报虚假整改，追究经办人','先办结已整改到位的，余下挂账督办','先按整改完成上报，材料以后再补'],
        ['抽查{O}整改现场，证据齐全才认定','退回虚报整改，限{DL}重新整改','已落实的先办结，未落实的限期办','维持原办结，等巡察回头看']],
      backlog: [['专班清{O}线索积压，逐件定处置期限','约谈拖延承办人，逾期通报','先清积压最久一批','继续排队，等人手补齐'],
        ['{O}线索清单上墙，逐件办结','暂停新受理，全力清旧线索','按难易分批，简单件先清零','维持现状，等集中清理']],
      dispute: [['划清{O}责任，{DL}各担一段','定牵头室组，逾期约谈{P}','先办无争议部分，争议上会定','等上级纪委协调后再定'],
        ['当面定{O}分工，写进会议纪要','压实主责单位，其余配合','各让一步，先保运转不停','维持现状，谁都不先动']],
      public: [['公开{O}核查结果和办结时限','先查不实举报，再回应诉求','先办最集中诉求，余下逐件答复','先不回应，等热度过去'],
        ['书记接访{O}反映人并公开答复','严查诬告陷害，诉求依法处理','约谈各方，先解决能办的','只发情况说明，不承诺结果']],
      money: [['涉案资金逐笔核对，{O}依法追缴','冻结涉案账户，先保挽回损失','分期追缴，责任人同意再分批','暂缓追缴，等资金到账'],
        ['{DL}排定{O}追缴顺序并通报','查封涉案财产保追缴','保一半挽损，余款继续追缴','先拖欠处置，保账面平衡']],
      verify: [['初核{O}线索，查清后提处置建议','立案审查调查，谈话函询{P}','督促{P}自查整改，纪委跟踪核验','暂存线索，继续观察'],
        ['逐项核清{O}，再定处置','暂停{O}，查清问题再办','边核边办，先办无疑点部分','等核查报告齐了再说']],
      general: [['初核{O}线索，{DL}提处置建议','立案审查，限{P}{DL}说明情况','督促自查整改，跟踪核验','暂存线索，继续观察'],
        ['{DL}定{O}核查节点和责任人','问责先行，限{P}{DL}整改','分阶段核查，先保最急部分','维持现状，下月再议'],
        ['巡察回头看{O}，整改不到位不办结','集中核查攻坚，余事让路','协调各方共同承担','等上级纪委指导意见']]
    }
  };
  I.seatFormLabels = function seatFormLabels(seatKind, profile, seed, ctx, O, P) {
    var form = I.legacyForm(seed, ctx);
    var table = I.SEAT_FORM_LABELS[seatKind];
    var variants = table[form] || table.general;
    /* 语义守卫：起诉/批捕事项不套抗诉审查，再审变体只给再审事项。 */
    variants = variants.filter(function (v) {
      var joinedV = v.join('|');
      if (/抗诉审查/.test(joinedV) && !/抗诉|裁判|判决/.test(O)) return false;
      if (/再审审查/.test(joinedV) && !/再审|申诉/.test(O)) return false;
      if (/公益诉讼先行/.test(joinedV) && !/公益|环境|食品|药品/.test(O)) return false;
      return true;
    });
    if (!variants.length) variants = table.general;
    var picked = variants[I.seedHash(seed) % variants.length];
    var labels = {};
    ['robust','aggressive','harmonious','delay'].forEach(function (st, i) {
      labels[st] = picked[i].replace(/\{O\}/g, O).replace(/\{P\}/g, P)
        .replace(/\{DL\}/g, ctx.deadlineText);
    });
    Object.keys(labels).forEach(function (k) {
      if (O && labels[k].indexOf(O) < 0 && (!P || labels[k].indexOf(P) < 0))
        labels[k] = O + '，' + labels[k];
    });
    Object.keys(labels).forEach(function (k) {
      labels[k] = labels[k].replace(/(初核|依法审查|依法立案审理|立案审查)\1/g, '$1')
        .replace(/线索线索/g, '线索');
    });
    return labels;
  }
  I.FORM_LABELS = {
    completion: [
      ['不核不算：{DL}核实{O}再认定','退回完成报告，追责经办人','先认已核实部分，余下挂账整改','先按完成上报，缺口以后再补'],
      ['现场复核{O}，属实才结案','完成报告作废，限{DL}重新申报','已落实的先结，未落实的限期办','口头认定完成，材料以后补'],
      ['核查结果公开，{O}据实认定','通报假完成，扣减相关考核','分两批认定，先结证据齐的','维持原认定，等上级抽查'],
      ['逐项对账{O}，差一项不结案','冻结相关拨付，核清再恢复','先结无差错部分，差错项限期纠','按原报告认定，差错下轮纠'],
      ['请审计抽查{O}完成情况','问责虚报经办人，重新核报','单位自查自纠，县里复验','等审计进点时再核'],
      ['受益人回访确认后认定{O}','取消虚假完成，扣回相关资金','回访满意的先认，其余整改','先认定，投诉来了再处理']],
    money: [
      ['保刚性支出，{O}按轻重排队','冻结非刚性项目，先保{O}','分期拨付，单位自筹一部分','暂缓拨付，等财力好转'],
      ['{DL}排定{O}拨付顺序并公开','砍掉低效项目，资金全压{O}','保一半进度，余款下月再议','先拖欠应付款，保账面平衡'],
      ['用{T}保{O}，压一般性开支','举债也要保{O}进度','各项目等比例压减','等上级转移支付到账再定']],
    roster: [
      ['公示复核后定{O}名单','清退不合格，追回已发待遇','先保最困难一批，其余排队公示','名单先不定，等核查结果'],
      ['逐户核对{O}资格，停错补漏','先批量停发，申诉后再恢复','基层先自查，县里抽查公示','维持原名单，等审计口径'],
      ['公开评分排序，{DL}定{O}名单','取消插队名额，违规的清退','急难先行，余下按序轮候','暂缓公示，先内部协调']],
    safety: [
      ['先停高风险点，验收后复工','全面停产整顿，{DL}复查','限产运行，专人盯守隐患点','继续运行观察，等检查通知'],
      ['逐点排查{O}，隐患不过夜','查封涉事场所，追责负责人','先整改最危险部位，其余限期','发提醒函，等单位自查'],
      ['停用问题设施，替代方案同步上','停业整顿，整改不到位不复工','边运行边整改，每日报告','等专项检查时一并处理']],
    public: [
      ['公开{O}核查结果和办结时限','先查不实信息，再回应诉求','先办最集中诉求，余下逐件答复','先不回应，等热度过去'],
      ['{DL}当面答复{O}投诉人并公开','严查造谣账号，诉求另行处理','约谈各方，先解决能办的','只发情况说明，不承诺时限'],
      ['逐件核实{O}投诉，属实就整改公开','通报处理结果，追责失职人员','先退费补偿，再谈责任划分','压住舆情，等风头过了再办']],
    backlog: [
      ['专班清{O}积压，逐件办结到{DL}','约谈拖延单位，逾期问责','先清积压最久一批','继续排队，等人手补齐'],
      ['{O}积压清单公开，逐件定办结日','暂停新受理，全力清旧账','按难易分批，简单件先清零','维持现状，等下轮集中清理'],
      ['增派人手清{O}，每日报进度','拖延最久的先问责再清理','基层分片包干，县里督办','先登记造册，办结以后再说']],
    dispute: [
      ['划清{O}各方责任，{DL}各担一段','定牵头单位，逾期约谈{P}','先办无争议部分，争议上会定','等上级协调后再定'],
      ['当面定{O}分工，写进会议纪要','压实主责单位，其余配合','各让一步，先保运转不停','维持现状，谁都不先动'],
      ['用{T}定责任，争议项单独裁','通报推诿单位，限期接手','分担成本，先办急难部分','请上级出面协调，暂缓推进'],
      ['{DL}定{O}牵头和配合清单','推诿的先问责再分工','争议项单独议，无争议先办','等各方意见统一再定'],
      ['按职责清单划分{O}责任','限{P}{DL}接手并报告','各担一段成本，先保运转','暂缓划分，维持现状'],
      ['现场办公定{O}分工','通报扯皮单位，限期整改','先解决急难部分，责任后算','请上级协调，暂缓推进']],
    sequence: [
      ['公开排序标准，{O}按序推进','重点优先，其余项目先叫停','分批轮换，急难的先行','维持原顺序，不再调整'],
      ['{DL}定{O}批次名单并公示','取消插队，违规的排到最后','第一批保急难，第二批保覆盖','批次先不定，等资源到位'],
      ['按轻重缓急排队，插队不受理','集中资源先攻最难一批','各片区轮流推进，不落下谁','谁催得急先办谁']],
    rule: [
      ['定{O}新口径，设过渡期再执行','{DL}起一律按新口径办','新老划断，存量分步消化','暂缓定口径，继续个案处理'],
      ['{O}口径公开征求意见后定稿','旧口径立即作废，违规追责','先试点新口径，再全面推开','等上级细则出台再定'],
      ['用{T}统一口径，例外要审批','强推新规，不适应者自行调整','保留存量权益，增量按新规','只发指导意见，不定硬口径']],
    verify: [
      ['逐项核清{O}，再定处置','暂停{O}，查清问题再办','边核边办，先办无疑点部分','等核查报告齐了再说'],
      ['抽查记录与现场，对不上就退回','造假虚报的通报并追责','疑点挂账，其余先行办理','先按报送数据上报'],
      ['第三方复核{O}，结果公开','冻结相关资金，核清再解冻','单位自查自报，县里抽验','维持原结论，不再复核'],
      ['用{T}核{O}，疑点逐个核清','限{P}{DL}说明不一致原因','先办记录齐的部分，疑点另册','等上级核查口径再定'],
      ['现场核对{O}，记录与实物一致才过','通报数据造假，扣减考核','自查自纠后县里复验','维持原数据，投诉来了再核'],
      ['{DL}核清{O}差错并公开','冻结相关资格，核清再恢复','差错项限期纠，其余先行','暂缓核查，下月集中办']],
    general: [
      ['用{T}定{O}，{DL}见结果','强推{O}，逾期约谈{P}','与{P}分担，先办急难部分','暂缓{O}，观察一段时间'],
      ['{DL}定{O}牵头人和办结标准','限{P}{DL}整改，每日督办','分阶段推进，先保最急部分','等条件成熟再启动'],
      ['先试点{O}，见效再扩面','集中力量攻坚，余事让路','协调各方共同承担','维持现状，下月再议'],
      ['{DL}定{O}处置方案并公示','限{P}{DL}拿出整改结果','先办群众最急部分，余下排队','暂缓处置，等情况明朗'],
      ['逐项推进{O}，每周报进度','通报拖延单位，逾期问责','基层先行，县里督办','维持现状，观察一个月'],
      ['用{T}保{O}运转，缺口另行筹措','集中攻坚{O}，其余事项让路','分片推进，不落下急难户','等资源到位再启动']]
  };
  I.formLabels = function formLabels(profile, seed, ctx, O, P) {
    var form = I.legacyForm(seed, ctx);
    var variants = I.FORM_LABELS[form] || I.FORM_LABELS.general;
    var picked = variants[I.seedHash(seed) % variants.length];
    var tool = I.LINE_TOOL[profile.line] || '督办权';
    var labels = {};
    ['robust','aggressive','harmonious','delay'].forEach(function (st, i) {
      labels[st] = picked[i].replace(/\{O\}/g, O).replace(/\{P\}/g, P)
        .replace(/\{DL\}/g, ctx.deadlineText).replace(/\{T\}/g, tool);
    });
    var joined = Object.keys(labels).map(function (k) { return labels[k]; }).join('|');
    /* 模板中 128/180 条标签不带决策对象，跨事项原文重复（选项
     * 重复根源之一）：无对象/对手的标签话题前置本事项对象。 */
    Object.keys(labels).forEach(function (k) {
      if (O && labels[k].indexOf(O) < 0 && (!P || labels[k].indexOf(P) < 0))
        labels[k] = O + '，' + labels[k];
    });
    joined = Object.keys(labels).map(function (k) { return labels[k]; }).join('|');
    if (P && P !== '承办单位与受影响方' && joined.indexOf(P) < 0) labels.aggressive = labels.aggressive + '，约谈' + P;
    if (joined.indexOf(ctx.deadlineText) < 0)
      labels.robust = ctx.deadlineText + labels.robust;
    return labels;
  }
  I.generatedOptions = function generatedOptions(profile, seed, crossLineRole, coordinationRole, ctx) {
    /* 选项只写动作和取舍，短句；不复述资源、评价指标和红线口号。 */
    ctx = ctx || I.contextFor(profile, seed, crossLineRole, coordinationRole);
    var chief = profile.seat === 'gov-exec' || profile.seat === 'gov-deputy' ?
      ({ county: '县长', city: '市长', province: '省长', central: '总理' }[profile.band] || '县长') :
      I.chiefTitleOf(profile), labels;
    function short(x, n) { x = String(x || ''); return x.length > n ? x.slice(0, n) : x; }
    var O = I.shortNounText(ctx.object, 12);
    var P = String(ctx.opponent || '');
    if (P === '承办单位与受影响方') P = '承办单位';
    if (P.length > 10) {
      var tail = P.replace(/^.*的/, '');
      P = tail.length >= 4 ? tail : short(P, 10);
    }
    if (crossLineRole) {
      labels = {
        robust: '只审' + (I.LINE_TOOL[profile.line] || '本部门') + '这一环，' + ctx.deadlineText + '出意见',
        aggressive: O + '不合规部分退回，限' + ctx.deadlineText + '整改',
        harmonious: '先审' + O + '无争议部分，争议列补件清单',
        delay: '等主责部门补齐' + O + '依据再审' };
    } else if (/^discipline-/.test(profile.seat)) {
      labels = I.seatFormLabels('superv', profile, seed, ctx, O, P);
    } else if (/^court-/.test(profile.seat)) {
      labels = I.seatFormLabels('court', profile, seed, ctx, O, P);
    } else if (/^procuratorate-/.test(profile.seat)) {
      labels = I.seatFormLabels('proc', profile, seed, ctx, O, P);
    } else if (profile.seat === 'staff') {
      /* 科员选项带卡点/对手/诉求方：只带对象时同领域隔月重抽
       * 四句原文全同（2026-12-21 审计科员跨月重复 19-21%）。 */
      var S0 = I.shortNounText(ctx.sticking, 10);
      var A0 = I.shortNounText(ctx.actor, 10);
      labels = {
        robust: '查清' + O + '卡点（' + S0 + '），请主管定口径',
        aggressive: '先核' + O + '疑点，' + P + '同步请示',
        harmonious: '补齐' + O + '情况答复' + (A0 || '诉求方') + '，不先承诺',
        delay: '登记' + O + '在办，' + S0 + '报主管等口径' };
    } else if (profile.seat === 'inner-chief' || /-inner$/.test(profile.seat)) {
      var S1 = I.shortNounText(ctx.sticking, 10);
      labels = {
        robust: '拟' + O + '方案解' + S1 + '，报' + chief + '审定',
        aggressive: '先办本科室环节，限' + P + ctx.deadlineText + '补依据',
        harmonious: '征求' + P + '意见后分步试点' + O,
        delay: '暂缓拟' + O + '稿，等' + P + '数据补齐' };
    } else {
      /* 县主官/副职/市省部/统筹座位共用形态结构，座位差异由标题决策对象、
       * 正文与下面的层级落点体现，不再各有一套换名词骨架。 */
      labels = I.formLabels(profile, seed, ctx, O, P);
      if (coordinationRole && /属地/.test(coordinationRole)) {
        labels.robust = '现场协调：' + labels.robust;
        labels.delay = '继续观察' + O + '，请县级部门定口径';
      } else if (coordinationRole && /统筹|督办|定方向/.test(coordinationRole)) {
        labels.robust = labels.robust + '，' + ['定牵头部门与逾期责任', '牵头名单公示，逾期通报',
          '按' + I.bandLineNouns(profile)[2] + '节点销账', '责任人名单报主要领导'][I.seedHash(seed) % 4];
      } else if (/-deputy$/.test(profile.seat) || profile.seat === 'gov-exec' || profile.seat === 'gov-deputy') {
        labels.robust = '分管先办，' + labels.robust;
        labels.harmonious = labels.harmonious + '，全局报' + chief + '定';
      } else if (profile.band === 'city' || profile.band === 'province' || profile.band === 'central') {
        /* 市/省/中央选项落点按条线盘子/口径/督查轮换，不再每件同一句尾巴。 */
        var bn = I.bandLineNouns(profile);
        var unit = profile.band === 'central' ? '省份' : profile.band === 'province' ? '市县' : '区县';
        var pick = function (arr, salt) {
          return arr[Math.floor(I.hash((seed.seedId || seed.topic) + '|' + profile.band + '|' + salt) * arr.length)];
        };
        labels.robust = labels.robust + '，' + pick([
          '各' + unit + '名单公示后执行', '先保急难' + unit + '，余下排队',
          '考核结果与' + bn[0] + '挂钩', bn[2] + '结果通报各' + unit,
          '困难' + unit + '单独核定', '按' + bn[1] + '逐' + unit + '验收'], 'robust');
        labels.aggressive = labels.aggressive + '，' + pick([
          '末位' + unit + '约谈', bn[2] + '不合格的' + unit + '扣减' + bn[0],
          '进度落后的' + unit + '通报', '插队争' + bn[0] + '的取消资格',
          '逾期' + unit + '负责人会上说明', '虚报进度的' + unit + '取消增量'], 'aggressive');
        labels.harmonious = labels.harmonious + '，' + pick([
          '先选两个' + unit + '试点', '困难' + unit + '过渡期延长',
          '分两批扩面，先保覆盖', '各' + unit + '轮流推进',
          '先保困难' + unit + '，其余排队公示', '试点' + unit + '先行，经验再推广'], 'harmonious');
      }
    /* 卡点写在正文里，选项不再统一缀「先解卡点」尾巴。 */
    }
    return ['robust', 'aggressive', 'harmonious', 'delay'].map(function (strategy) {
      return { label: labels[strategy], strategy: strategy, verb: profile.verbs[0],
        effects: I.generatedEffects(strategy, seed.scale, crossLineRole, seed, profile) };
    });
  }
  I.adaptOptions = function adaptOptions(profile, seed, crossLineRole, coordinationRole, ctx, audit) {
    var countyChiefCurated = seed.curated && seed.line === profile.line && profile.band === 'county' &&
      ['department-chief','party-dept-chief','discipline-chief','gov-chief','police-chief','court-chief','procuratorate-chief','npc-chief'].indexOf(profile.seat) >= 0 && !crossLineRole && !coordinationRole;
    var source = countyChiefCurated && seed.curatedOptions.length ? seed.curatedOptions :
      seed.proposedOptions.length ? seed.proposedOptions : null;
    if (!source) return I.generatedOptions(profile, seed, crossLineRole, coordinationRole, ctx);
    return source.map(function (option) {
      var label = option.label || option.text || '';
      var hit = I.forbiddenHit(profile, label);
      var effects = I.clone(option.effects || I.generatedEffects(option.strategy || 'robust', seed.scale, crossLineRole, seed, profile));
      if (effects.project && effects.project.id)
        effects.project.id = MC.projectIdForBand(effects.project.id, profile.band);
      delete effects.achievement; delete effects.achievementKind;
      if (hit) {
        /* 越权改写按策略分化：同一句改写曾让 robust/aggressive 两选项全同。 */
        var rwTail = { robust: '，自己督办接口并核结果',
          aggressive: '，限期回报，逾期通报',
          harmonious: '，先办无争议部分',
          delay: '，等有权部门口径再动' }[option.strategy || 'robust'];
        var rewritten = I.fallbackVerb(profile) + '有权部门处理' +
          I.shortNounText(ctx.object, 12) + rwTail;
        audit.rewrites.push({ from: label, to: rewritten, forbidden: hit });
        label = rewritten;
      }
      return { label: label, strategy: option.strategy || 'robust', verb: hit ? I.fallbackVerb(profile) : profile.verbs[0],
        effects: effects, rewritten: !!hit };
    });
  }
  I.TERRITORIAL_LINES = ['gov','govOffice','mca','housing','health','edu','transport','water','agri',
    'mee','mem','pub','justice','culture','hrss','natres','org','prop','cyber','data','tech','dev','fin'];
  I.LOCAL_KEYWORDS = /村|社区|居民|村民|群众|物业|停车|网格|信访|救助|养老|低保|残疾|儿童|学校|医院|道路|桥梁|河道|防汛|消防|安全|环境|垃圾|市场|商户|土地|宅基地|农田|纠纷|调解|治安|反诈|就业|医保|社保|住房|危房|供水|公交|食品|殡葬|婚姻|退役|安置|应急|储备|热线|工单/;
  I.COORDINATION_LINES = ['gov','govOffice','dev','fin','mca','housing','health','edu','transport','water',
    'agri','mee','mem','pub','justice','culture','hrss','natres','office','data','tech'];
  I.MAJOR_KEYWORDS = /财政|预算|资金|资格|名单|债务|库款|项目|工程|产业|招商|稳定|信访|安全|事故|防汛|救灾|民生|学校|医院|道路|供水|环境|土地|住房|就业|救助|养老|干部|班子|改革|重大|全县|全市|全省/;
  I.coordinationRoleFor = function coordinationRoleFor(profile, seed) {
    var seat = profile.seat || '';
    var territorial = profile.platform === 'street' || profile.platform === 'township' ||
      /^territorial-/.test(seat) || (seat === 'staff' && profile.line === 'gov' && profile.band === 'town');
    var text = seed.topic + ' ' + seed.conflict;
    if (territorial) {
      if (I.TERRITORIAL_LINES.indexOf(seed.line) < 0) return null;
      if (!I.LOCAL_KEYWORDS.test(text)) return null;
      if (/机关职数|机构编制|机要文件|宣传阵地|涉案资金冻结|公益诉讼|诉前文书|检察机关|工业技术改造|境外公司|代持股/.test(text)) return null;
      if (profile.platform === 'street' &&
          /农田|渔业|河道采砂|渡口渡船|农村集体|养殖区/.test(text) &&
          !/社区|居民|物业|供水|防汛/.test(text)) return null;
      if (seat === 'staff' && seed.scale > 3) return null;
      if (seat === 'territorial-chief' && seed.scale > 4) return null;
      return seat === 'staff' ? '属地初审与上报' :
        seat === 'territorial-deputy' ? '分片协调与督办' : '属地协调与初审';
    }
    var coordinationSeat = ['gov-chief','party-chief','gov-deputy','party-deputy','gov-exec','standing-member']
      .indexOf(seat) >= 0 || profile.lines.indexOf('*') >= 0;
    if (!coordinationSeat) return null;
    if (I.COORDINATION_LINES.indexOf(seed.line) < 0 &&
        !(profile.seat === 'party-chief' && ['org','prop','united','polaff'].indexOf(seed.line) >= 0)) return null;
    if (/机关车辆|组织部谈话|年报核验|政策解读|政务云|专题调研|机要文件|宣传阵地|机构编制/.test(text)) return null;
    if (seed.scale < 2 || !I.MAJOR_KEYWORDS.test(text)) return null;
    if (/现在能算办完吗/.test(text) && seed.scale < 4) return null;
    return seat === 'gov-chief' ? ({ county: '县级统筹', city: '市级统筹', province: '省级统筹', central: '全国统筹' }[profile.band] || '本级统筹') :
      seat === 'party-chief' ? '定方向并压实责任' : '分管督办';
  }
  /* 每条线真正管的事的关键词：旧种子进本线供给前先过语义关，
   * 文本里没有本线权力对象的，不许靠换名词硬套进来。 */
  I.LINE_KEYWORDS = {
    mca: /救助|养老|社区|群众|受益|安置|残疾|儿童|慈善|低保|特困|居民|救灾|殡葬|婚姻|收养|退役|社会组织|福彩|区划|地名|妇女/,
    justice: /复议|应诉|诉讼|合法性|执法|合同|调解|矫正|安置帮教|处罚|规范性文件|法律援助|律师|公证|鉴定|普法|戒毒|法治/,
    fin: /资金|预算|经费|拨付|采购|债务|补贴|库款|国库|决算|绩效|资产|转移支付|非税|票据|会计|财政/,
    org: /干部|任免|班子|编制|职数|考核|公务员|人事|基层组织|人才|考察|招录|调配|档案|培训|挂职|轮岗/,
    prop: /宣传|舆情|新闻|出版|版权|广播|电视|意识形态|文化阵地|谣言|自媒体|发行|播出/,
    polaff: /政法|平安|信访|矛盾|治安|维稳|案件协调|执法司法|扫黑|网格|群体性|政治安全/,
    superv: /线索|初核|立案|留置|审查调查|谈话函询|巡察|问责|纪律|处分|廉政|打听案情|说情/,
    office: /文稿|会议|督查|督办|保密|档案|社会工作|志愿|批示|日程|用印|值守|纪要|基层减负/,
    gov: /重大|统筹|跨部门|财政|土地|能耗|民生|安全|项目|改革|招商|营商|交办|协调/,
    govOffice: /政务|会议|公文|督办|信访|公开|热线|机关事务|用房|车辆|接待|窗口|工单/,
    dev: /规划|项目|投资|立项|产业|商务|市场|药品|能源|储备|价格|审批|核准|产能|外贸|消费|信用|特种设备|食品/,
    tech: /科技|科研|成果|高新|创新|研发|技改|产业|专精特新|中小企业|工业互联网|知识产权|专利|商标|无线电/,
    fsr: /金融|集资|担保|小贷|国企|国有|资产|产权|资本收益|盘活|僵尸|混改|重组|风险处置/,
    tax: /税务|税收|征管|稽查|发票|虚开|偷逃|骗税|退税|优惠|减税|个税|欠税|税源|纳税/,
    tobacco: /烟草|烟叶|烟农|零售户|专卖|假烟|走私|货源|配给|许可|无证经营/,
    health: /医疗|医院|床位|医护|医保|疾控|疫情|公共卫生|生育|中医药|卫生监督|定点|结算|骗保/,
    hrss: /社保|社会保险|养老金|就业|培训补贴|劳动|欠薪|仲裁|事业单位|职称|人事档案|待遇/,
    pub: /治安|刑侦|案件|警力|反诈|户籍|交管|出入境|执法|涉案|稳定|派出所|拘留/,
    culture: /文化|旅游|景区|文物|非遗|演出|公共文化|旅行社|导游|博物馆|图书馆/,
    mem: /安全|事故|隐患|应急|消防|救援|防汛|防灾|危化|矿山|停产|物资|预案|演练|救灾/,
    housing: /住房|房地产|预售|烂尾|保交房|老旧小区|市政|建筑|施工|物业|城管|违建|维修资金|供水|燃气/,
    transport: /道路|公路|客运|货运|公交|治超|超限|超载|营运|桥梁|出行|班线|站场|路政|养护/,
    agri: /粮食|农田|耕地|补贴|宅基地|集体|农机|农产品|农村|养殖|种子|化肥|村集体|人居环境/,
    court: /诉讼|审判|执行|立案|裁判|保全|案款|庭审|审限|合议庭|上诉|司法救助|陪审/,
    proc: /批捕|逮捕|起诉|公诉|监督|公益诉讼|羁押|证据|未成年|申诉|抗诉|刑罚执行/,
    cyber: /舆情|网络|谣言|数据安全|个人信息|自媒体|删帖|平台|账号|网站|备案/,
    edu: /教育|学校|学生|教师|学位|招生|校园|体育|青年|幼儿园|校外培训|学籍|校车|赛事/,
    audit: /审计|整改|经济责任|线索移送|取证|预算执行|专项资金|超概算|结转结余|回头看/,
    water: /防洪|防汛|水库|供水|灌溉|河湖|采砂|堤防|饮水|山洪|泄洪|取水|水费|岸线/,
    united: /社会各界|各界协商|民族|宗教|民营|商会|新的社会阶层|侨务|代表人士|政治安排/,
    policy: /调研|课题|改革方案|试点|文稿|智库|决策咨询|政策跟踪|样本|论证|讲话/,
    power: /供电|电网|停电|业扩|接电|抢修|线损|负荷|窃电|农网|变压器|线路/,
    data: /统计|普查|调查|数据质量|直报|样本|数据共享|微观数据|造假|催数/,
    natres: /土地|用地|耕地|矿产|规划|不动产|登记|出让|占地|批地|发证|楼盘/,
    mee: /环境|污染|环评|排污|监测|督察|生态|排放|企业.*整改|空气|水质|土壤/,
    npc: /代表|议案|建议|监督|任免|预算审查|执法检查|履职|常委会|审议/
  };
  I.crossRelevant = function crossRelevant(profile, seed) {
    var text = seed.topic + ' ' + seed.conflict;
    if (profile.line === 'superv') return /责任|违规|纪律|投诉|资金|问责/.test(text);
    var keywords = I.LINE_KEYWORDS[profile.line];
    if (keywords) return keywords.test(text);
    var duties = String(profile.lineDuties || '');
    return duties.split(/[、与和]/).some(function (word) {
      return word.length >= 2 && text.indexOf(word.slice(0, 2)) >= 0;
    });
  }
  /* 通用工程/资金骨架只在真有工程资金语境的线成立；政研、组织等线
   * 出现施工索赔、资金方时间表就是换名词硬套，直接拒绝。 */
  I.GENERIC_SKELETON_RE = /资金方|施工方|索赔函|窝工|社会资本方|变更签证|停待损失|协同单位问衔接|受益群众代表第二次|演示数据顶了实测|测算与实际两张皮/;
  I.SKELETON_OK_LINES = ['housing','transport','water','dev','gov','agri','mem','natres','mee','power','edu','health','fsr','tech'];
  MC.legacySemanticOk = function (profile, seed) {
    if (seed.curated) return true;
    /* 项目状态克隆骨架（每线一份副本）本靠项目状态闸门触发，
     * 新核心有项目节点与处置回报承接，不再当新鲜事项硬套各线。 */
    if (seed.projState) return false;
    /* 试点协作类种子正文是框架说明（本级负责/不代替地方/逐级衔接），
     * 不是玩家事项，不进旧种子展示。 */
    if (/本级负责|不代替地方|逐级衔接|不向某县/.test(seed.topic + seed.conflict)) return false;
    var text = seed.topic + ' ' + seed.conflict;
    if (I.GENERIC_SKELETON_RE.test(text) && I.SKELETON_OK_LINES.indexOf(profile.line) < 0) return false;
    var keywords = I.LINE_KEYWORDS[profile.line];
    if (!keywords) return true;
    return keywords.test(text);
  };
  MC.seedSupplyClass = function (profile, input) {
    var seed = input && input.seedId && input.topic ? input : MC.extractSeed(input);
    if (profile.line === seed.line && profile.platform !== 'street' && profile.platform !== 'township' &&
        !/^territorial-/.test(profile.seat || ''))
      return MC.legacySemanticOk(profile, seed) ? 'own' : 'reject';
    if (profile.lines.indexOf(seed.line) >= 0)
      return MC.legacySemanticOk(profile, seed) ? 'own' : 'reject';
    if (I.coordinationRoleFor(profile, seed)) return 'coordination';
    var isProjectSeed = !!(seed.projectHint || seed.crossLine);
    var disciplineClue = profile.line === 'superv' && seed.escalationFlags.some(function (f) {
      return ['clue', 'discipline-risk', 'major-case'].indexOf(f) >= 0;
    });
    if ((isProjectSeed || disciplineClue) && I.crossRelevant(profile, seed)) return 'cross';
    return 'reject';
  };
  MC.adaptSeed = function (core, input, seatInput, opts) {
    opts = opts || {};
    var profile = MC.seatProfileFor(seatInput);
    if (!profile) return { ok: false, disposition: 'rejected', error: 'seat-profile-not-found' };
    var seed = MC.extractSeed(input);
    var audit = { rewrites: [], filtered: [], ignoredLegacy: seed.ignoredLegacy, crossLineRole: null,
      coordinationRole: null, supplyClass: null,
      legacyForbiddenOptions: (input && input.opts || []).filter(function (o) {
        return !!I.forbiddenHit(profile, o.text || o.label || '');
      }).length };
    var supplyClass = MC.seedSupplyClass(profile, seed);
    audit.supplyClass = supplyClass;
    if (supplyClass === 'reject') {
      audit.filtered.push({ reason: 'outside-jurisdiction-or-irrelevant', seedLine: seed.line, seatLine: profile.line });
      return { ok: true, disposition: 'rejected', seed: seed, seatProfile: profile, audit: audit, matter: null };
    }
    var coordinationRole = supplyClass === 'coordination' ? I.coordinationRoleFor(profile, seed) : null;
    var crossLineRole = supplyClass === 'cross' ? profile.crossLineRole : null;
    audit.coordinationRole = coordinationRole;
    audit.crossLineRole = crossLineRole;
    var threshold = profile.escalationThreshold;
    var flagHit = seed.escalationFlags.some(function (f) { return threshold.requiresAny.indexOf(f) >= 0; });
    var singleCase = /单个|一户|一个社区|单个社区|一户家庭/.test(seed.topic + seed.conflict) &&
      !/集体|多个|跨|全县|全市/.test(seed.topic + seed.conflict);
    var aggregate = !!(opts.allowAggregate && supplyClass === 'own' && seed.scale < 2 && !singleCase);
    var meetsThreshold;
    if (supplyClass === 'own') {
      /* 本线 scale1 个案默认下沉；供给压力下，多起同类基层上报可聚合为
       * 批量口径事项进议程，而不是靠回报复用或堆手写卡填箱。 */
      meetsThreshold = (seed.scale >= 2 || aggregate) && !singleCase;
      if (profile.seat === 'staff' || profile.platform === 'street' || profile.platform === 'township')
        meetsThreshold = seed.scale >= threshold.minScale;
    } else if (supplyClass === 'cross') {
      meetsThreshold = seed.scale >= 3;
    } else {
      meetsThreshold = (seed.scale >= threshold.minScale || opts.allowAggregate) &&
        (!threshold.requiresAny.length || flagHit || opts.allowAggregate);
    }
    var disposition = meetsThreshold ? 'agenda' : 'routine-downward';
    var ctx = I.contextFor(profile, seed, crossLineRole, coordinationRole);
    if (aggregate) { ctx.aggregate = true;
      ctx.decisionShort = [I.bandLineNouns(profile)[2] + '后统一' + I.shortNounText(ctx.object, 10) + '口径',
        I.shortNounText(ctx.object, 10) + '同类问题先办哪一批',
        '各片区' + I.shortNounText(ctx.object, 10) + '按什么顺序清'][I.seedHash(seed) % 3];
      ctx.decisionObject = ctx.object + '的批量处理口径、基层承接和例外情形';
      ctx.bodyLead = [ctx.object + '同类问题，基层已多起上报。',
        '多个乡镇街道都报了' + ctx.object + '同类情况。',
        ctx.object + '不是孤例，近月基层已多起反映。',
        '基层窗口反复接到' + ctx.object + '同类诉求。',
        ctx.object + '同类诉求在几个片区重复出现。',
        '乡镇街道汇总：' + ctx.object + '问题不止一起。'][I.seedHash(seed) % 6] + ctx.bodyLead; }
    if (seed.projectId) ctx.projectId = MC.projectIdForBand(seed.projectId, profile.band);
    var options = I.adaptOptions(profile, seed, crossLineRole, coordinationRole, ctx, audit);
    var countyChiefCurated = seed.curated && seed.line === profile.line && profile.band === 'county' &&
      ['department-chief','party-dept-chief','discipline-chief','gov-chief','police-chief','court-chief','procuratorate-chief','npc-chief'].indexOf(profile.seat) >= 0 && !crossLineRole && !coordinationRole;
    var title = countyChiefCurated ? seed.topic :
      ctx.object + '：' + (crossLineRole || ctx.decisionShort);
    var conflict = seed.conflict
      .replace(/本级政府/g, { county: '县政府', city: '市政府', province: '省政府', central: '国务院' }[profile.band] || '县政府')
      .replace(/本级/g, { town: '乡镇级', street: '街道级', county: '县级', city: '市级', province: '省级', central: '国家级' }[profile.band] || '县级')
      .replace(/报送有关方面/g, '报送了')
      .replace(/需求有关方面/g, '需求')
      .replace(/进点有关方面/g, '进点后')
      .replace(/有关方面/g, '承办单位')
      .replace(/有人建议/g, '承办单位建议')
      .replace(/有人/g, '承办单位')
      .replace(/承办环节/g, '承办单位')
      .replace(/承办机构/g, '承办单位')
      .replace(/合作双方/g, '承办单位与基层单位');
    /* 旧模板正文句式按种子分化：完成认定、催办问句、期限尾巴不再全线同一句。 */
    if (!countyChiefCurated) {
      var bh = I.seedHash(seed);
      conflict = conflict
        .replace(/[^。；]*?说事情已经办完，你却发现：/,
          ['报上来说已办结，核查却发现：','记录上已办结，现场却发现：',
           '承办方称已落实，复核却发现：','汇报里说办完了，抽查却发现：',
           '完成报告已交，逐项对账却发现：','经办方说都办妥了，回访却发现：',
           '清单显示已完成，实地看却发现：','上报材料齐全，核验却发现：',
           '记录上已办结，走访却发现：','结案报告已批，群众却反映：',
           '系统里显示办结，实地核对却发现：','验收表已签字，现场却发现：'][bh % 12])
        .replace(/承办单位建议先算完成、以后再补，你会怎么选？/,
          ['经办方想先结案、后补手续。','对方提出先报完成，缺口以后再补。',
           '承办方希望先过关，问题留到下轮。','经办人劝你先认定，整改慢慢来。',
           '承办方请求先过考核，整改随后跟上。','对方说先报上去，缺口他们慢慢补。',
           '经办单位希望先认定完成，问题内部消化。','承办方提出先结案，遗留问题另行处理。',
           '经办方说先办结，尾巴他们自己收。','对方请求先过节点，整改随后补齐。',
           '承办方希望先认定，缺口下月补上。','经办人说先报完成，别耽误考核。'][Math.floor(bh / 12) % 12])
        .replace(/对方又来反映，事情并没有像上次回复说的那样解决/,
          ['反映人又找上门，说上次答复的问题还在','群众再次反映，上次回复的整改没落地',
           '对方拿着旧答复来问：问题为何还在','反映人第二次来，问题仍未解决',
           '群众拿着答复函追问整改结果','对方说上次承诺的至今没兑现',
           '反映人再次上门，要求给明确说法','群众反映：答复说办了，现场没变化'][Math.floor(bh / 12) % 8])
        .replace(/局里收到这一独立业务事项。?/, '')
        .replace(/工作卡在这里，等你拿主意。?/, '卡点就在这里。')
        .replace(/(你会怎么选|你准备怎么办|你打算怎么安排|你准备怎么向对方说明情况)？/g, '');
    }
    var body = countyChiefCurated ? seed.conflict :
      (ctx.bodyLead ? ctx.bodyLead : '') + conflict +
      (/期限|本月底|下月|月底前|天内/.test(conflict) ? '' :
        (function () {
          var dl = ctx.deadlineText, tool = I.LINE_TOOL[profile.line] || '督办';
          var opp = String(ctx.opponent || '承办单位');
          if (opp.length > 10) { var t2 = opp.replace(/^.*的/, ''); opp = t2.length >= 2 ? t2 : opp.slice(0, 10); }
          var tails = [dl + '要定。', '期限' + dl + '。', dl + '拿出结论。', dl + '定下来。',
            '最迟' + dl + '定下来。', dl + '，' + tool + '口径要定。',
            opp + '等着答复，' + dl + '定。', dl + '要给' + opp + '明确说法。',
            '拖过期限，责任就落到你头上。', dl + '拍板，逾期通报。',
            '节点卡死了，' + dl + '不能再拖。', dl + '定方案、定责任人。',
            opp + '已催了两次，' + dl + '答复。', dl + '拿出处置意见。',
            '考核节点在' + dl + '，先定再说。', dl + '定下来，' + opp + '好执行。',
            dl + '定不下来，按拖延记。', dl + '要见结果。'];
          return tails[Math.floor(I.seedHash(seed) / 64) % tails.length];
        })());
    var actors = [
      { role: 'responsible-seat', name: profile.title },
      { role: 'affected-group', name: seed.actorsHint.length ? seed.actorsHint.join('、') : ctx.opponent },
      { role: crossLineRole ? 'lead-department' : 'counterparty', name: crossLineRole ? '项目主责部门' : ctx.opponent }
    ];
    if (seed.projectId) actors.push({ role: 'project', name: seed.projectId });
    var spec = {
      seedId: seed.seedId, title: title, body: body,
      source: opts.source || (seed.curated ? 'curated-seed-adapter' : 'legacy-seed-adapter'),
      kind: disposition === 'agenda' ? 'matter' : 'routine',
      seat: { profileId: profile.id, platform: profile.platform, system: profile.system, seat: profile.seat,
        band: profile.band, affairBand: profile.affairBand, line: profile.line, scope: profile.scope,
        jurisdiction: profile.jurisdiction, verbs: I.clone(profile.verbs), forbidden: I.clone(profile.forbidden) },
      seatProfileId: profile.id,
      /* 干跑 spec 只供冷却/构成判定，不深克隆座位档案。 */
      seatProfile: opts.dryRun ? profile : I.clone(profile),
      seedLine: seed.line, topic: seed.topic, conflict: seed.conflict,
      projectId: ctx.projectId || null, lineProfile: MC.LINE_PROFILES && MC.LINE_PROFILES[profile.line] ? {
        id: profile.line, name: MC.LINE_PROFILES[profile.line].name,
        evaluation: profile.evaluation, redlines: I.clone(profile.redlines || []),
        opponents: I.clone(profile.opponents || []), crossLineRole: profile.crossLineRole } : null,
      disposition: disposition, context: ctx,
      conflictKey: seed.line + '|' + (seed.archetype || seed.topic.slice(0, 12)),
      skeletonKey: profile.seat + '|' + (seed.genre || 'matter') + '|' + (seed.archetype || 'general'),
      adapter: { crossLineRole: crossLineRole, coordinationRole: coordinationRole, supplyClass: supplyClass, aggregate: aggregate, form: seed.curated ? (seed.context && seed.context.form || null) : I.legacyForm(seed, ctx),
        rewrites: audit.rewrites, filtered: audit.filtered,
        ignoredLegacy: audit.ignoredLegacy, scale: seed.scale, escalationFlags: seed.escalationFlags,
        threshold: I.clone(threshold), generatedOptions: !seed.curated },
      actors: actors,
      resources: { attention: disposition === 'agenda' ? (seed.weight >= 3 || seed.scale >= 4 ? 2 : 1) : 0, weight: seed.weight,
        seatResources: I.clone(profile.resources) },
      deadlineMonth: Math.max(1, core.month || 1) + (seed.scale >= 4 ? 1 : 2),
      urgency: disposition === 'agenda' ? I.clamp(48 + seed.scale * 9, 0, 100) : 20,
      impact: I.clamp(35 + seed.scale * 13, 0, 100),
      weight: seed.weight, options: options,
      attentionCost: disposition === 'agenda' ? (seed.weight >= 3 || seed.scale >= 4 ? 2 : 1) : 0,
      inboxSourceKind: 'fresh-seed',
      routine: disposition === 'agenda' ? null : { anomaly: false, downward: true,
        reason: '低于' + profile.title + '升级门槛，转日常监测或下级处理' }
    };
    var matter = null;
    if (!opts.dryRun) {
      matter = MC.createMatter(core, spec);
      matter.context = I.clone(ctx);
      if (disposition !== 'agenda') MC.settleRoutine(core, matter);
    }
    return { ok: true, disposition: disposition, seed: seed, seatProfile: profile,
      audit: audit, matter: matter, spec: spec };
  };
  MC.auditSeedAdapter = function (templates, seatInput) {
    var core = { month: 1, matters: [], matterSeq: 0, consequences: [], routineLog: [],
      ledgers: MC.newLedgers(), perfYear: { weighted: 0, weight: 0, items: [] },
      ledgerEntries: [], achievementLedger: [], riskLedger: [], projects: [] };
    var stats = { total: 0, agenda: 0, routineDownward: 0, rejected: 0, crossLineRole: 0, coordinationRole: 0,
      ignoredTierOptions: 0, ignoredStartProject: 0, rewrites: 0, filtered: 0,
      legacyForbiddenOptions: 0 };
    (templates || []).forEach(function (template) {
      var result = MC.adaptSeed(core, template, seatInput, { dryRun: true });
      stats.total += 1;
      if (result.disposition === 'agenda') stats.agenda += 1;
      else if (result.disposition === 'routine-downward') stats.routineDownward += 1;
      else stats.rejected += 1;
      if (result.audit && result.audit.crossLineRole) stats.crossLineRole += 1;
      if (result.audit && result.audit.coordinationRole) stats.coordinationRole += 1;
      if (result.audit && result.audit.ignoredLegacy) {
        stats.ignoredTierOptions += result.audit.ignoredLegacy.tiers.length;
        if (result.audit.ignoredLegacy.hasStartProject) stats.ignoredStartProject += 1;
      }
      stats.rewrites += result.audit ? result.audit.rewrites.length : 0;
      stats.filtered += result.audit ? result.audit.filtered.length : 0;
      stats.legacyForbiddenOptions += result.audit ? result.audit.legacyForbiddenOptions || 0 : 0;
    });
    return stats;
  };
  MC.seedToMatter = function (core, seed, source) {
    var result = MC.adaptSeed(core, seed, 'county-mca-chief', { source: source || 'mca-seed' });
    return result.matter;
  };
  I.openMatters = function openMatters(core) {
    return core.matters.filter(function (m) {
      if (m.source === 'routine-briefing' || m.kind === 'project') return false;
      if (m.kind === 'routine' && !(m.routine && m.routine.anomaly)) return false;
      return ['inbox','active','escalated','awaiting_authorization'].indexOf(m.status) >= 0;
    });
  }
  /* ===== [MC-08] 月度议程主路径：属地画像/生涯已用账/种子供给 ===== */
  /* ---- 第5步：新 Matter 议程成为月度供给主路径 ----
   * 种子来自旧模板池，但只经 adaptSeed 进入：本线优先，跨线项目只生成本座位
   * 角色事项；抽取带重复账本冷却（seed 24月 / conflict 6月 / skeleton 2月，
   * 冷却内严格跳过，放宽轮次才允许 skeleton 与 conflict 复演，seed 永不短期复演）。 */
  MC.COOLDOWN = { seed: 24, conflict: 6, skeleton: 2, domain: 6, optionGroup: 12 };
  /* ---- 属地画像（段A补充，wang 2026-12-19）----
   * 每个县/市/省/乡镇街道有差异化画像：产业结构、财政底子、债务、
   * 积压、班子凝聚、强项短板、历史包袱。画像由属地名+层级确定性
   * 生成（同属地稳定、不同属地不同），影响事项抽取亲和、正文并发
   * 因素与选项后果幅度，不是只换地名。临江固定为经济大省高配画像。 */
  I.PLACE_ARCHETYPES = [
    { key: 'park-industry', industry: '园区制造与招商项目', fiscal: '财政中游、靠园区税收', debt: '平台债务偏高',
      backlog: '园区配套欠账待清', strength: '招商与园区运转', weakness: '民生补短板慢',
      baggage: '平台债务与园区配套欠账', fiscalStress: 62, debtStress: 78, backlogLevel: 58, cohesion: 58, industryHeat: 80 },
    { key: 'agri-county', industry: '粮食与农产品加工', fiscal: '财政自给弱、靠转移支付', debt: '乡村债务分散',
      backlog: '涉农补贴与水利积案多', strength: '农业与水利底子', weakness: '财政自给与人才',
      baggage: '乡村债务与水利欠账', fiscalStress: 80, debtStress: 55, backlogLevel: 72, cohesion: 62, industryHeat: 45 },
    { key: 'resource', industry: '矿产能源与存量化工', fiscal: '财力较强但随价格波动', debt: '转型投入压着债务',
      backlog: '生态修复与职工安置积压', strength: '财力与工业基础', weakness: '产业转型慢',
      baggage: '矿山修复与职工安置', fiscalStress: 45, debtStress: 60, backlogLevel: 75, cohesion: 50, industryHeat: 66 },
    { key: 'culture-tourism', industry: '文旅与商贸服务', fiscal: '财政中游、旺季收入集中', debt: '景区投入回收慢',
      backlog: '旅游秩序与商户纠纷积压', strength: '品牌与服务业', weakness: '淡旺季波动与秩序',
      baggage: '景区投入回收与商户纠纷', fiscalStress: 58, debtStress: 52, backlogLevel: 55, cohesion: 60, industryHeat: 70 },
    { key: 'suburban', industry: '物流与都市农业', fiscal: '财政中强、土地收入占比高', debt: '征迁补偿尾巴长',
      backlog: '征迁信访与集体资产积案', strength: '区位与物流', weakness: '征迁与集体资产处置',
      baggage: '征地补偿尾巴与集体资产纠纷', fiscalStress: 55, debtStress: 72, backlogLevel: 82, cohesion: 48, industryHeat: 74 },
    { key: 'mountain-eco', industry: '生态农业与林业', fiscal: '财政弱、保运转靠上级', debt: '债务低但项目配套难',
      backlog: '地质灾害点与搬迁积压', strength: '生态与社会稳定', weakness: '交通与人才外流',
      baggage: '灾害点治理与搬迁安置', fiscalStress: 84, debtStress: 35, backlogLevel: 60, cohesion: 68, industryHeat: 38 },
    { key: 'old-industrial', industry: '装备制造与化工存量', fiscal: '财政中弱、社保支出重', debt: '国企与平台债务叠加',
      backlog: '改制遗留与社保欠账积压', strength: '产业工人与技改基础', weakness: '国企改制遗留问题',
      baggage: '厂办大集体与社保欠账', fiscalStress: 74, debtStress: 82, backlogLevel: 85, cohesion: 44, industryHeat: 58 },
    { key: 'coastal', industry: '外贸与港口物流', fiscal: '财政较强、外贸波动传导快', debt: '港口与园区投入债务中',
      backlog: '海岸生态与渔业转型积压', strength: '开放与营商环境', weakness: '用地紧张与用工成本',
      baggage: '海岸生态修复与渔业转型', fiscalStress: 40, debtStress: 50, backlogLevel: 48, cohesion: 64, industryHeat: 86 },
    { key: 'border', industry: '边贸与畜牧养殖', fiscal: '财政弱、转移支付占比高', debt: '债务低、基建欠账多',
      backlog: '边境村寨公共服务积压', strength: '稳定与边贸通道', weakness: '基础设施与医疗教育',
      baggage: '边境村寨公共服务欠账', fiscalStress: 82, debtStress: 32, backlogLevel: 64, cohesion: 70, industryHeat: 42 },
    { key: 'innovation', industry: '科创与数字经济', fiscal: '财政强、人才投入大', debt: '人才房与园区用地债务中',
      backlog: '学位与人才房分配积压', strength: '人才与创新生态', weakness: '房价与学位紧张',
      baggage: '人才房分配与园区用地纠纷', fiscalStress: 36, debtStress: 48, backlogLevel: 42, cohesion: 66, industryHeat: 90 }
  ];
  I.DEFAULT_PLACE = { town: '临湖镇', street: '临湖街道', county: '临湖县',
    city: '临湖市', province: '临湖省', central: '全国' };
  /* seed 可选第三参（或 profile.seed）：中央属地恒为「全国」（临江
   * 除外），jitter 只哈希属地名会让中央画像每局全同，故中央 jitter
   * 键带局种子；地方画像由属地名区分，不加种子（同名属地跨局同
   * 画像是属地性格，不是重复）。旧调用方不传 seed 时中央回落旧
   * 恒定值，签名兼容。种子 0 合法，用 != null 判断不吞。 */
  MC.placeProfileFor = function (profileOrPlace, band, seed) {
    var gameSeed = seed != null ? seed
      : (profileOrPlace && typeof profileOrPlace === 'object' &&
          profileOrPlace.seed != null ? profileOrPlace.seed : null);
    var place = null, b = band || 'county';
    if (profileOrPlace && typeof profileOrPlace === 'object') {
      place = profileOrPlace.place || null;
      b = profileOrPlace.band || b;
      if (profileOrPlace.platform === 'street') b = 'street';
      else if (profileOrPlace.platform === 'township') b = 'town';
    } else if (typeof profileOrPlace === 'string') place = profileOrPlace;
    /* 属地层级一致性（wang 2026-12-22：部委座位残留旧县名，
     * 日历事项拼出「松湾县民大会议」）：place 后缀与 band 不符
     * 即旧座位残留，丢弃回落本级默认属地；中央除临江高配外
     * 属地恒为全国。高配下级辖区（市常委兼县委书记 place=县、
     * band=city）由 gaopei 标记放行。 */
    var placeSuffix = { town: /[镇乡]$/, street: /街道$/, county: /[县区]$/,
      city: /市$/, province: /省$/ }[b];
    var gaopeiPlace = profileOrPlace && typeof profileOrPlace === 'object' &&
      profileOrPlace.gaopei && profileOrPlace.gaopei.place === place;
    if (b === 'central') {
      if (place !== '临江省') place = '全国';
    } else if (place && placeSuffix && !placeSuffix.test(place) && !gaopeiPlace) {
      place = null;
    }
    if (!place) place = I.DEFAULT_PLACE[b] || '临湖县';
    var arch;
    if (place.indexOf('临江') >= 0) {
      /* 临江专属经济大省高配：画像固定，不进普通属地池轮换。 */
      arch = I.PLACE_ARCHETYPES[9];
    } else {
      arch = I.PLACE_ARCHETYPES[Math.floor(I.hash(place + '|' + b + '|place-arch') * I.PLACE_ARCHETYPES.length)];
    }
    function jitter(salt, base) {
      /* 种子放键首：FNV 末位小差（seed:0 vs seed:1）哈希差极小，
       * jitter 取整后五轴全同；放前面让后续字符充分混合。 */
      var jitterKey = (b === 'central' && gameSeed != null
        ? 'seed:' + gameSeed + '|' : '') + place + '|' + salt;
      return I.clamp(Math.round(base + (I.hash(jitterKey) - 0.5) * 16), 5, 97);
    }
    return { place: place, band: b, archetype: arch.key, industry: arch.industry,
      fiscal: arch.fiscal, debt: arch.debt, backlog: arch.backlog,
      strength: arch.strength, weakness: arch.weakness, baggage: arch.baggage,
      fiscalStress: jitter('fiscal', arch.fiscalStress),
      debtStress: jitter('debt', arch.debtStress),
      backlogLevel: jitter('backlog', arch.backlogLevel),
      cohesion: jitter('cohesion', arch.cohesion),
      industryHeat: jitter('industry', arch.industryHeat) };
  };
  /* 属地变体落点：选项/正文里的下级地名走生成器+生涯账，同属地
   * 固定8个、换属地新名（旧固定落点表跨属地全重复）。镇街直接用
   * 村/社区干部实体的单位名，人地对应。 */
  MC.variantPlacesFor = function (core, profile) {
    var kind = I.teamKind(profile);
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    if ((kind === 'town' || kind === 'street') && MC.grassrootsCadresFor) {
      var roster = MC.grassrootsCadresFor(core, profile);
      if (roster) return roster.cadres.map(function (c) { return c.unit; });
    }
    var level = kind === 'city' ? 'county' : kind === 'province' ? 'city' :
      kind === 'central' ? 'prov' : 'town';
    var out = [];
    for (var i = 0; i < 8; i++) {
      out.push(ST.svc.entity
        ? ST.svc.entity.claimPlace(core, level, 'variant|' + pp.place + '|' + i)
        : pp.place);
    }
    return out;
  };
  /* 画像并发因素：同一处境在不同属地卡点不同。按事项类别选相关轴，
   * 只在该轴压力高时出现，避免每件正文都缀同一句画像尾巴。 */
  I.PLACE_CLAUSES = {
    debt: ['{place}平台债务余额压着财政，新增承诺都要先算还款来源',
      '{place}到期债务排到下半年，银行已经来摸底两次',
      '{place}债务率在同级靠前，上级约谈的口径还没过'],
    fiscal: ['{place}保工资保运转已吃紧，追加支出要先砍一般性开支',
      '{place}财政自给率低，转移支付晚到一个月就影响拨付',
      '{place}今年收入进度落后序时，盘子比年初预算更紧'],
    backlog: ['前任留下的积案还有十几件，{baggage}最难啃',
      '{place}积压事项清单上月刚被上级点名，再拖要通报',
      '历史包袱里{baggage}还没清，群众盯着新班子表态'],
    industry: ['{industry}是{place}的饭碗，龙头企业订单正赶工期',
      '{place}靠{industry}吃饭，停工停产的影响会被放大',
      '{industry}几家重点企业都在等政府口径，拖久了要外迁'],
    team: ['{place}班子磨合未顺，几个成员对分工还有意见',
      '{place}班子凝聚力偏弱，会上表态和会后执行常打折',
      '{place}干部队伍观望情绪重，新官上任三把火都盯着'],
    weakness: ['{place}短板在{weakness}，上级考核年年扣分',
      '{weakness}是{place}的老大难，群众反映最集中']
  };
  I.placeClause = function placeClause(pp, kindKey, variant) {
    if (!pp) return null;
    var axis = null;
    var k = String(kindKey || '');
    if (/fiscal|debt|budget|money|finance/.test(k)) axis = pp.debtStress >= 65 ? 'debt' : 'fiscal';
    else if (/supervision|backlog|petition|audit|inspection|accountability/.test(k)) axis = 'backlog';
    else if (/project|investor|land|industry|direction|emergency/.test(k)) axis = 'industry';
    else if (/member|unity|agenda|personnel|cadre/.test(k)) axis = pp.cohesion <= 55 ? 'team' : null;
    else if (/livelihood|public|stability/.test(k)) axis = 'weakness';
    if (!axis) {
      /* 无直接相关轴时按最高压力轴低频出现，画像仍能被玩家感知。 */
      var axes = [['debt', pp.debtStress], ['fiscal', pp.fiscalStress],
        ['backlog', pp.backlogLevel], ['industry', pp.industryHeat]];
      axes.sort(function (a, b2) { return b2[1] - a[1]; });
      if (axes[0][1] < 70 || (variant || 0) % 3 !== 0) return null;
      axis = axes[0][0];
    }
    var pool = I.PLACE_CLAUSES[axis];
    var text = pool[Math.abs(variant || 0) % pool.length];
    return { axis: axis, text: text.replace(/\{place\}/g, pp.place)
      .replace(/\{baggage\}/g, pp.baggage).replace(/\{industry\}/g, pp.industry)
      .replace(/\{weakness\}/g, pp.weakness) };
  }
  MC.placeClause = I.placeClause;
  /* 画像对选项后果的影响：债务/积压重的属地，拖延与强推的风险代价
   * 更高；班子凝聚弱时强推伤班子更重；产业热时稳健推进绩效略高。
   * 幅度小（±1~2），不改晋升参数、不动政绩来源。 */
  I.applyPlaceEffects = function applyPlaceEffects(matter, pp) {
    if (!matter || !pp || matter.placeAdjusted) return matter;
    matter.placeAdjusted = true;
    matter.place = pp.place;
    (matter.options || []).forEach(function (o) {
      if (!o.effects) return;
      if (o.strategy === 'delay') o.effects.risk = (o.effects.risk || 0) +
        (pp.debtStress >= 70 || pp.backlogLevel >= 75 ? 2 : pp.backlogLevel >= 60 ? 1 : 0);
      if (o.strategy === 'aggressive') {
        o.effects.risk = (o.effects.risk || 0) + (pp.debtStress >= 75 ? 1 : 0);
        o.effects.team = (o.effects.team || 0) - (pp.cohesion <= 50 ? 1 : 0);
      }
      if (o.strategy === 'robust' && typeof o.effects.perf === 'number')
        o.effects.perf += pp.industryHeat >= 80 ? 2 : pp.fiscalStress >= 80 ? -1 : 0;
    });
    return matter;
  }
  MC.applyPlaceEffects = I.applyPlaceEffects;
  /* 画像抽取亲和：债务/财政压力高→财政债务类事项更常出现；
   * 积压高→督查信访审计类；产业热→项目招商用地类；凝聚弱→班子人事类。 */
  I.placeAffinity = function placeAffinity(pp, kindKey) {
    if (!pp) return 0;
    var k = String(kindKey || ''), score = 0;
    if (/fiscal|debt|budget|money/.test(k)) score += (pp.debtStress + pp.fiscalStress - 110) / 30;
    if (/supervision|backlog|petition|audit|inspection|accountability|public/.test(k))
      score += (pp.backlogLevel - 55) / 25;
    if (/project|investor|land|industry|direction/.test(k)) score += (pp.industryHeat - 55) / 25;
    if (/member|unity|agenda|personnel|cadre/.test(k)) score += (58 - pp.cohesion) / 20;
    return score;
  }
  MC.placeAffinity = I.placeAffinity;

  /* ---- 生涯级已用账（段A补充）----
   * 重复控制按生涯算不按座位算：处境 kind/议题/种子/选项组/形态的
   * 已用次数与最近月份记在 core.careerUsed，跨座位、跨属地继承；
   * 同级平调换属地、地方→部门→地方、部门之间打转都不重置。
   * 已用衰减：久远的使用权重半衰（半衰期36个月），近期重复罚最重，
   * 保证长生涯不把池子锁死、短期不原样复演。 */
  I.careerUsed = function careerUsed(core) {
    var used = core.careerUsed;
    if (used && used.seed && used.kind && used.topic &&
        used.optionGroup && used.form) return used;
    core.careerUsed = used || { seed: {}, kind: {}, topic: {}, optionGroup: {}, form: {} };
    ['seed','kind','topic','optionGroup','form'].forEach(function (k) {
      core.careerUsed[k] = core.careerUsed[k] || {}; });
    return core.careerUsed;
  }
  MC.careerUsed = I.careerUsed;
  I.matterKindKey = function matterKindKey(m) {
    if (!m) return 'other';
    if (m.meeting && m.meeting.topic) return 'meeting:' + (m.meeting.topic.domain || '') + ':' + (m.meeting.topic.meeting || '');
    if (m.escalation && m.escalation.trigger) return 'real-escalation:' + m.escalation.trigger;
    if (m.context && m.context.form) return 'curated:' + m.context.form;
    if (m.team && m.team.kind) return (m.source || 'team') + ':' + m.team.kind;
    return m.inboxSourceKind || m.source || 'other';
  }
  MC.matterKindKey = I.matterKindKey;
  I.matterTopicKey = function matterTopicKey(m) {
    if (!m) return '';
    if (m.meeting && m.meeting.topic) return '议题:' + m.meeting.topic.title;
    var obj = (m.context && m.context.object) || m.topic || '';
    var form = (m.adapter && m.adapter.form) || (m.context && m.context.form) ||
      (m.team && m.team.kind) || '';
    return (m.seedLine || m.portfolioLine || '') + '|' + (obj || m.title) + (form ? ':' + form : '');
  }
  MC.matterTopicKey = I.matterTopicKey;
  I.careerRecord = function careerRecord(core, table, key) {
    if (!key) return;
    var used = I.careerUsed(core), month = Math.max(1, core.month || 1);
    var entry = used[table][key] || (used[table][key] = { count: 0, last: 0 });
    entry.count += 1; entry.last = month;
  }
  I.careerPenalty = function careerPenalty(core, table, key) {
    if (!key) return 0;
    var entry = I.careerUsed(core)[table][key];
    if (!entry || !entry.count) return 0;
    var month = Math.max(1, core.month || 1);
    var age = Math.max(0, month - (entry.last || 0));
    var decayed = entry.count * Math.pow(0.5, age / 36);
    var recency = age < 6 ? (6 - age) * 0.8 : age < 12 ? (12 - age) * 0.25 : 0;
    return decayed * 2 + recency;
  }
  MC.careerPenalty = I.careerPenalty;
  I.careerCount = function careerCount(core, table, key) {
    var entry = key && I.careerUsed(core)[table][key];
    return entry ? entry.count : 0;
  }
  MC.careerCount = I.careerCount;
  /* 按生涯已用账选下一件：已用越多/越近罚分越高，画像亲和加分，
   * 哈希只做同分 tiebreak（不含月份/座位，平调不重洗池子）。 */
  I.pickCareer = function pickCareer(core, items, keyFn, opts) {
    opts = opts || {};
    var best = null, bestScore = Infinity, bestKeys = null;
    (items || []).forEach(function (item, idx) {
      if (opts.exclude && opts.exclude(item)) return;
      var keys = keyFn(item) || {};
      if (typeof keys === 'string') keys = { kind: keys };
      var score = I.careerPenalty(core, 'kind', keys.kind) * (opts.kindWeight == null ? 1 : opts.kindWeight) +
        I.careerPenalty(core, 'topic', keys.topic) * (opts.topicWeight == null ? 1.4 : opts.topicWeight) +
        I.careerPenalty(core, 'seed', keys.seed) * 2 +
        I.careerPenalty(core, 'form', keys.form);
      if (opts.affinityFn) score -= opts.affinityFn(item);
      /* 属地种子进 tiebreak：同座位不同属地的新生涯抽取顺序不同，
       * 不是只换地名；生涯账罚分仍主导，平调不重洗已用池。 */
      score += I.hash((core.seed != null ? core.seed : 20261218) + '|career-pick|' +
        (opts.placeSeed ? opts.placeSeed + '|' : '') +
        (keys.seed || keys.topic || keys.kind || idx)) * (opts.placeSeed ? 0.5 : 0.05);
      if (score < bestScore) { bestScore = score; best = item; bestKeys = keys; }
    });
    /* 选定即记账：抽取键与事项记录键不完全一致的池子（基层对象/
     * 形态、移交线、成员、形态）靠这里让罚分真正长起来。 */
    if (best && opts.record && bestKeys) {
      I.careerRecord(core, 'kind', bestKeys.kind);
      I.careerRecord(core, 'topic', bestKeys.topic);
      I.careerRecord(core, 'seed', bestKeys.seed);
      I.careerRecord(core, 'form', bestKeys.form);
    }
    return best;
  }
  MC.pickCareer = I.pickCareer;
  I.recordRepetition = function recordRepetition(core, matter) {
    if (!matter || matter._repRecorded) return;
    matter._repRecorded = true;
    core.repetition = core.repetition || { seed: {}, conflict: {}, skeleton: {}, domain: {} };
    core.repetition.seed = core.repetition.seed || {};
    core.repetition.conflict = core.repetition.conflict || {};
    core.repetition.skeleton = core.repetition.skeleton || {};
    core.repetition.domain = core.repetition.domain || {};
    core.repetition.optionGroup = core.repetition.optionGroup || {};
    var month = Math.max(1, core.month || 1);
    if (matter.seedId) core.repetition.seed[matter.seedId] = month;
    if (matter.context && matter.context.domain)
      core.repetition.domain[(matter.seedLine || '') + '|' + matter.context.domain] = month;
    if (matter.conflictKey) core.repetition.conflict[matter.conflictKey] = month;
    if (matter.skeletonKey) core.repetition.skeleton[matter.skeletonKey] = month;
    if (matter.options && matter.options.length)
      core.repetition.optionGroup[matter.options.map(function (o) { return o.label; }).join('|')] = month;
    /* 生涯已用账：所有进箱事项都记，跨座位继承。 */
    I.careerRecord(core, 'seed', matter.seedId);
    I.careerRecord(core, 'kind', I.matterKindKey(matter));
    I.careerRecord(core, 'topic', I.matterTopicKey(matter));
    if (matter.adapter && matter.adapter.form) I.careerRecord(core, 'form', matter.adapter.form);
    else if (matter.context && matter.context.form) I.careerRecord(core, 'form', matter.context.form);
    /* optionGroup 不进生涯账：无任何 careerPenalty('optionGroup') 读者，
     * 选项组重复只由 repetition.optionGroup 的 12 个月冷却控制；生涯账
     * 里以整组选项原文为键只写不读，300 个月占 140KB 且无上限增长。
     * 存量由 archiveCore 清空。 */
  }
  MC.recordRepetition = I.recordRepetition;
  I.cooldownHit = function cooldownHit(core, spec) {
    spec = spec || {};
    var month = Math.max(1, core.month || 1), rep = core.repetition || {};
    function recent(table, key, span) {
      var last = key && table && table[key];
      return last != null && month - last < span;
    }
    var domainKey = spec.context && spec.context.domain ?
      (spec.seedLine || '') + '|' + spec.context.domain : null;
    return {
      seed: recent(rep.seed, spec.seedId, MC.COOLDOWN.seed),
      conflict: recent(rep.conflict, spec.conflictKey, MC.COOLDOWN.conflict),
      skeleton: recent(rep.skeleton, spec.skeletonKey, MC.COOLDOWN.skeleton),
      domain: recent(rep.domain, domainKey, MC.COOLDOWN.domain),
      optionGroup: !!(spec.options && spec.options.length &&
        recent(rep.optionGroup, spec.options.map(function (o) { return o.label; }).join('|'),
          MC.COOLDOWN.optionGroup))
    };
  }
  MC.cooldownHit = I.cooldownHit;
  MC.isReturnMatter = function (m) {
    return !!m && ((m.returnCount || 0) > 0 || m.followUpPending ||
      m.inboxSourceKind === 'disposition-return' || m.inboxSourceKind === 'consequence');
  };
  I.coordinationProfile = function coordinationProfile(profile) {
    return profile && (profile.lines.indexOf('*') >= 0 || /^territorial-/.test(profile.seat || '') ||
      ['gov-chief','party-chief','gov-deputy','party-deputy','gov-exec','standing-member'].indexOf(profile.seat) >= 0);
  }
  MC.ensureSeedSupply = function (core, profile, state, opts) {
    opts = opts || {};
    var month = Math.max(1, core.month || 1);
    profile = profile || MC.seatProfileFor(core.seatProfileId) || MC.SEAT_PROFILES['county-mca-chief'];
    var supplyKey = month + '|' + profile.id + '|' + (profile.standing ? 'standing' : 'plain') +
      '|' + (profile.teamRole || '') + '|' + (profile.line || '');
    if (core.supplyKey === supplyKey) return [];
    core.supplyKey = supplyKey; core.supplyMonth = month; core.supplyProfileId = profile.id;
    var created = [], openSeedIds = {};
    core.matters.filter(function (m) { return ['closed','failed'].indexOf(m.status) < 0 && m.source !== 'routine-briefing'; })
      .forEach(function (m) { openSeedIds[m.seedId] = true; });
    /* 任职切换后旧座位未结事项不占新座位新鲜预算。 */
    var open = I.openMatters(core).filter(function (m) {
      return !m.interrupt && !m.sudden &&
        (!m.seatProfileId || m.seatProfileId === profile.id);
    });
    var returnOpen = open.filter(MC.isReturnMatter).length;
    var nonReturnOpen = open.length - returnOpen;
    var inboxSize = profile.inboxSize || 6;
    var returnCap = profile.returnCap == null ? Math.floor(inboxSize * 0.34) : profile.returnCap;
    /* 回报只占收件箱上限约三分之一，其余位置用新鲜事项填满；
     * 不再用注意力数限制新鲜供给、靠回报复用凑数。 */
    var freshBudget = Math.max(0, inboxSize - nonReturnOpen - Math.min(returnOpen, returnCap));
    /* 双重身份座位给条线供给封顶，留出班子/交叉位置，不靠事后挤箱。 */
    if (typeof opts.freshCap === 'number') freshBudget = Math.min(freshBudget, Math.max(0, opts.freshCap));
    var archetypeCounts = {}, objectCounts = {};
    /* 对象互斥跨供给源：已在箱/未结事项的对象不再新造同对象事项
     * （状态回报件与条线新件同对象时交办标签全同，2026-12-21 审计）。
     * 键用与处置标签相同的短对象口径。 */
    open.forEach(function (m) {
      if (m.context && m.context.object)
        objectCounts[I.shortNounText(m.context.object, 12)] = 1;
    });
    /* 同月选项组互斥跨供给源：与在箱事项四句全同的种子不再新造
     * （cyber 月6两件同域种子选项全同，装箱去重挡掉一件致 5/6；
     * 供给侧跳过续扫池子补 distinct 件，装箱只作最后兜底）。 */
    function optionGroupKeyOf(options) {
      return (options || []).map(function (o) {
        return I.shortOptionLabel(o.label || '');
      }).join('|');
    }
    var openOptionGroups = {};
    open.forEach(function (m) {
      var og = optionGroupKeyOf(MC.optionsForMatter(m));
      if (og) openOptionGroups[og] = true;
    });
    var ppSeed = MC.placeProfileFor(profile, null, core && core.seed);
    function accept(matter, seed) {
      if (!matter) return false;
      if (opts.identityClass) {
        matter.identityClass = opts.identityClass;
        matter.dualRole = opts.dualRole || matter.dualRole || null;
        matter.portfolioLine = matter.seedLine || profile.line;
      }
      I.applyPlaceEffects(matter, ppSeed);
      created.push(matter); openSeedIds[matter.seedId] = true;
      if (seed && seed.archetype) archetypeCounts[seed.archetype] = (archetypeCounts[seed.archetype] || 0) + 1;
      if (matter.context && matter.context.object)
        objectCounts[I.shortNounText(matter.context.object, 12)] =
          (objectCounts[I.shortNounText(matter.context.object, 12)] || 0) + 1;
      var madeOg = optionGroupKeyOf(matter.options);
      if (madeOg) openOptionGroups[madeOg] = true;
      I.recordRepetition(core, matter);
      return true;
    }
    var govCoordinationCurated = profile.line === 'gov' &&
      ['gov-chief','gov-deputy','gov-exec'].indexOf(profile.seat) >= 0;
    var curatedFormCounts = {};
    function altLineProfile(line) {
      var sys = ['org','prop','polaff','office','cyber','united','policy'].indexOf(line) >= 0 ? 'party' :
        line === 'superv' ? 'disc' : line === 'court' ? 'court' :
        line === 'proc' ? 'procuratorate' : line === 'npc' ? 'peoplecongress' :
        line === 'pub' ? 'police' : 'gov';
      var alt = I.clone(profile);
      alt.line = line; alt.lines = [line]; alt.seat = 'department-chief';
      alt.scope = 'department'; alt.standing = false;
      return I.enrichSeatProfile(alt, { line: line, band: profile.band, kind: 'chief',
        scope: 'department', sys: sys, title: profile.title, place: profile.place });
    }
    function fillCurated(cap, relaxDomain, lineOverride) {
      var fillLine = lineOverride || profile.line;
      var fillProfile = lineOverride ? altLineProfile(lineOverride) : profile;
      if (!(MC.LINE_PROFILES && MC.LINE_PROFILES[fillLine] &&
          (lineOverride || !I.coordinationProfile(profile) || govCoordinationCurated || opts.identityClass === 'line'))) return;
      /* 专线处境按生涯已用账排序（种子/议题/形态罚分-画像亲和），
       * 平调换属地、部门打转回原线都不重洗专线池。 */
      function curatedScore(c) {
        var form = c.context && c.context.form;
        var obj = c.context && c.context.object;
        return I.careerPenalty(core, 'seed', c.id) * 2 +
          I.careerPenalty(core, 'topic', fillLine + '|' + obj + (form ? ':' + form : '')) * 1.4 +
          I.careerPenalty(core, 'form', form) -
          I.placeAffinity(ppSeed, form === 'scarcity' || form === 'deadline' ? 'fiscal' :
            form === 'public' ? 'petition' : form === 'audit-return' || form === 'capacity' ? 'supervision' : form) +
          I.hash((core.seed != null ? core.seed : 20261218) + '|curated|' + ppSeed.place + '|' + c.id) * 0.3;
      }
      /* 评分先算后排：比较器里反复算罚分曾是供给热路径大头。 */
      var curatedPool = (fillLine === 'mca' ? I.MCA_MATTERS.concat(MC.lineMatters('mca')) :
        MC.lineMatters(fillLine)).map(function (c) {
          return { c: c, score: curatedScore(c) };
        }).sort(function (a, b) { return a.score - b.score; })
        .map(function (x) { return x.c; });
      /* relax 时第三遍只守种子冷却：形态/对象/选项组冷却放行，
       * 供给少的线不因形态配额把收件箱留空。 */
      for (var pass = 0; pass < (relaxDomain ? 3 : 2) && created.length < cap; pass++) {
      for (var i = 0; i < curatedPool.length && created.length < cap; i++) {
        var curated = curatedPool[i];
        if (openSeedIds[curated.id]) continue;
        var formKey = curated.context && curated.context.form;
        if (pass === 0 && formKey && curatedFormCounts[formKey]) continue;
        /* 冷却预过滤（与 dryHit 同口径）：种子/同域冷却内的候选
         * 不必干跑 adaptSeed，整池扫描时省下大半干跑。 */
        var repNow = core.repetition || {};
        var lastSeedAt = repNow.seed && repNow.seed[curated.id];
        if (lastSeedAt != null && month - lastSeedAt < MC.COOLDOWN.seed &&
            !(pass >= 2 && month - lastSeedAt >= 12)) continue;
        var domainKey0 = curated.context && curated.context.domain ?
          fillLine + '|' + curated.context.domain : null;
        var lastDomainAt = domainKey0 && repNow.domain && repNow.domain[domainKey0];
        if (lastDomainAt != null && month - lastDomainAt < MC.COOLDOWN.domain &&
            !(relaxDomain && pass >= 1)) continue;
        var dry = MC.adaptSeed(core, curated, fillProfile, { dryRun: true });
        var dryHit = I.cooldownHit(core, dry.spec);
        if (dry.disposition !== 'agenda') continue;
        if (dryHit.seed) {
          /* 兜底遍允许12个月前用过的专线种子复用（生涯账仍排
           * 在未用种子之后），供给薄的线不留空箱。 */
          var lastSeedUse = core.repetition && core.repetition.seed &&
            core.repetition.seed[curated.id];
          if (!(pass >= 2 && lastSeedUse != null && month - lastSeedUse >= 12)) continue;
        }
        if (dryHit.optionGroup && pass < 2) continue;
        /* 与在箱/已造事项选项组全同：所有遍次都跳过续扫，不靠
         * relax 放行同月重复选项（满箱由续扫 distinct 种子保证）。 */
        if (openOptionGroups[optionGroupKeyOf(dry.spec.options)]) continue;
        if (dryHit.domain && !(relaxDomain && pass >= 1)) continue;
        if (dry.spec.context && dry.spec.context.object &&
            objectCounts[I.shortNounText(dry.spec.context.object, 12)] &&
            pass < 2) continue;
        var curatedMade = MC.adaptSeed(core, curated, fillProfile, { source: fillLine + '-seed' });
        if (lineOverride && curatedMade.matter) {
          /* 移交口条线种子真实承载：身份仍是 line、座位仍是玩家，
           * portfolioLine 落移交线，不再靠交叉事项挂名。 */
          curatedMade.matter.transferredLine = true;
          curatedMade.matter.seatProfileId = profile.id;
          curatedMade.matter.portfolioLine = fillLine;
        }
        if (accept(curatedMade.matter, curatedMade.seed)) {
          core.supplyLog.push({ month: month, profileId: profile.id, seedId: curated.id,
            seedLine: curatedMade.seed.line, supplyClass: curatedMade.audit.supplyClass,
            crossLineRole: curatedMade.audit.crossLineRole,
            coordinationRole: curatedMade.audit.coordinationRole,
            conflictKey: curatedMade.matter.conflictKey, skeletonKey: curatedMade.matter.skeletonKey,
            fresh: true, curated: true });
          if (formKey) curatedFormCounts[formKey] = (curatedFormCounts[formKey] || 0) + 1;
        }
      }
      }
    }
    /* 接手移交口的副职：line 供给每月先给移交线留1件条线种子，
     * 移交线按生涯账轮换；其余位置给原分管口与旧种子。 */
    var transferredLines = (opts.transferredLines || []).filter(function (l) {
      return l && l !== profile.line && MC.LINE_PROFILES && MC.LINE_PROFILES[l]; });
    function fillTransferred() {
      /* 只剩1个新鲜条线槽时也先给移交线：回报/非条线占满其余条线槽的
       * 月份，移交口不能整月消失（原分管口有回报与交叉事项在场）。 */
      if (!transferredLines.length || freshBudget < 1) return;
      if (created.some(function (m) { return m.transferredLine; })) return;
      var tLine = I.pickCareer(core, transferredLines, function (l) {
        return { kind: 'transferred-line:' + l, topic: 'transferred-line|' + l }; }, { record: true });
      fillCurated(Math.min(freshBudget, created.length + 1), false, tLine);
    }
    fillTransferred();
    /* 方案A（2026-12-20 wang定）：旧种子系统全删，条线池填满新鲜预算，
     * 不再给旧种子留位；不足时 relax 补箱（种子冷却12月后可复用）。 */
    fillCurated(freshBudget, false);
    if (created.length < freshBudget) { fillTransferred(); fillCurated(freshBudget, true); }
    return created;
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
