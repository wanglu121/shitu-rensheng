/* ============================================================================
 * L2-services / org-roster.js —— 一方名册图谱与主动人事（2026-12-25 wang 定稿）
 * ----------------------------------------------------------------------------
 * 一方取消地方/部门/人物固定三段，按座位出段、tab 切换：
 *  - 地方盘子：只有常委与政府正副职（乡镇/街道只书记、镇长/主任、副书记）。
 *  - 全地区名册 + 候选人池：只有五人小组（书记、政府正职、专职副书记、
 *    组织部长、纪委书记；中央不同：只有政议局5常委——主席、总理、
 *    全国民大常委会主任、中央纪委书记、中央办公厅主任）。
 *    中央人事权（2026-12-29 wang 定版）：普通副国级（政议局
 *    委员、列席）无人事发起权；非常委调动由5常委决定，5常委
 *    全名册+候选人池三按钮。部长/副部长只管本单位/分管内设。
 *    地方同理逐级推广（2026-12-29
 *    wang）：省/市/县五人小组可发起调动本级正副职级干部
 *    （正厅/副厅、正处/副处、正科/副科），其他常委只可发起
 *    调动副职级干部（副厅/副处/副科）；乡镇/街道书记、镇长/
 *    主任、副书记可发起正副股级，其他委员只副股级。都只发起，
 *    一律上本级常委会（镇委会/街道工委）表决。名册按六系统 tab，
 *    每系统班子置顶、部门逐个列卡，点部门展开全部正副职。
 *  - 其余座位：所在班子 + 自己管理范围（分管展示 3 个，具名内设只挑 3 个；
 *    科员同事含自己处级及以下 4 人、厅/部级 6 人）。
 * 副职配比（部门条线，系统班子按文档定员不在此列）：
 *  股级单位不分单独/内设，一正零副（2026-12-30 wang 定：
 *  股级不设副职）；科/处级独立单位一正四副、内设一正两副；
 *  厅/部级独立单位一正六副，内设司级一正四副。
 *  例外：监察室、派出所可设副职（一正一副）。
 * 每人展示能力、好感度、派系（本土派/改革派：本地成长为本土，
 * 外地调入为改革；玩家同理）。空缺只在部门卡写明，不列空缺行。
 * 主动人事（2026-12-29 wang 人事权限定版）：五人小组自主决定
 * 本级正职级及以下干部调换/免职/提拔（县正科、市正处、省正厅、
 * 乡镇街道正股及以下），跨到上一级副职（县副处、市副厅、省副部、
 * 乡镇街道副科）只能推荐：推荐提拔为该级、推荐调入常委会、
 * 推荐免去该级干部，本级会议表决推荐意见，报上级审批、批复才
 * 生效。三人小组（书记、政府正职、专职副书记）额外可调整其他
 * 常委分工。按钮按人分：五人对自主范围三按钮；三人看其他常委
 * 调换/免职（推荐）+调分工，五人中组织/纪委与非五人看常委无
 * 按钮；其他常委对副职级只有调换/免职两按钮（提拔正职级是
 * 五人权限）；部门主官对本单位内设正副职三按钮。中央/省级每人
 * 每月可发起两次且不占会议名额，市/县/乡镇/街道每月一次。
 * 图谱状态落 core.org.rosterByKey，任命写回同一账。
 *
 * 辖区班子（2026-12-25 wang 批准扩展，样本包第 17 件）：一个地方
 * 5 个辖区（县管乡镇街道、市管县区、省管地市），点入展示班子；
 * 镇级辖区（乡镇/街道）只展示委员会/工委会一套班子，不展示
 * 六套（2026-12-29 wang 定版）；县区/地市辖区六系统，民大/法院/
 * 检察院/监察委员会为上级任命系统，只看不调。
 * 五人小组可调辖区书记与政府正职（自主范围三按钮，提拔到本级
 * 班子副职/常委为推荐上报；按本级月发起上限，走常委会表决，
 * 复用 initiate 同一通道）；五人小组外只看不调。
 * 辖区确定性生成（种子+本级属地），人物三指标同口径，空缺/任满
 * 落 rosterByKey 持久化；人口/财政收入按权重分摊本级 panels，
 * 收入增速随书记与政府正职能力、空缺增减，任命写回后自动重算。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var OR = ST.svc.orgRoster = {};
  var MC = ST.svc.matterCore;

  function hash(str) {
    var h = 2166136261;
    str = String(str);
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 100000) / 100000;
  }
  OR.hash = hash;

  /* 副职配比：band 决定单位级别，inner 为内设单位。 */
  OR.deputyQuota = function (band, inner) {
    if (band === 'town' || band === 'street' || band === 'county')
      return inner ? 0 : 4;              /* 股级不设副职；县级部门科级一正四副 */
    if (band === 'city') return inner ? 2 : 4;   /* 科级内设两副；处级部门四副 */
    if (band === 'province') return inner ? 2 : 6; /* 处级内设两副；厅级六副 */
    if (band === 'central') return inner ? 4 : 6;  /* 司四副；部级六副 */
    return inner ? 0 : 4;
  };
  /* 民大工委/专委会级别随层级：县内设科级、市内设处级、
   * 省内设厅级、全国部级；民大内设单位统一一正四副
   * （2026-12-30 wang 定）。 */
  function npcInnerQuota(band) {
    return 4;
  }

  var FIVE_ROLES = ['secretary', 'head', 'deputySec', 'org', 'superv'];
  var CENTRAL_FIVE = ['chairman', 'premier', 'npcChair', 'superv', 'office'];
  /* 政议局委员10席（常委5席之外）：发起范围=中央和地方副部级干部。 */
  var CENTRAL_BUREAU = ['vp1', 'vp2', 'vp3', 'vp4', 'org', 'prop',
    'united', 'polaff', 'npcVice', 'linjiang'];
  /* 列席副国级8席：发起范围=本系统。 */
  var CENTRAL_ATTENDEE = ['supervVice', 'govSecGen', 'police', 'court',
    'proc', 'npcVice2', 'npcVice3', 'npcVice4'];
  OR.fiveRoles = function (band) {
    return band === 'central' ? CENTRAL_FIVE : FIVE_ROLES;
  };
  var THREE_ROLES = ['secretary', 'head', 'deputySec'];
  OR.threeRoles = THREE_ROLES.slice();
  /* 自主/推荐分界：ceilRank 及以下五人自主，aboveRank 只能推荐
   * 上报 superior 审批。中央五常委全盘自主，无推荐层。 */
  OR.authorityFor = function (band) {
    return {
      county: { ceilRank: '正科', aboveRank: '副处', superior: '市委' },
      city: { ceilRank: '正处', aboveRank: '副厅', superior: '省委' },
      province: { ceilRank: '正厅', aboveRank: '副部', superior: '中央' },
      town: { ceilRank: '正股', aboveRank: '副科', superior: '县委' },
      street: { ceilRank: '正股', aboveRank: '副科', superior: '县委' },
      central: { ceilRank: '正部', aboveRank: '副国', superior: null }
    }[band] || { ceilRank: '正科', aboveRank: '副处', superior: '市委' };
  };
  /* 是否推荐上报：对象或落点跨过自主分界（班子副职 tier85、
   * 常委 tier90；辖区书记 tier75 仍在自主范围）。调分工是三人
   * 小组本级权限，不上报。 */
  OR.isRecommend = function (view, p, action, target) {
    if (!view || view.band === 'central' || action === 'division')
      return false;
    if (action === 'dismiss')
      return !!(p && (p.slot === 'team' || p.tier >= 85 ||
        p.rankLevel === OR.authorityFor(view.band).aboveRank));
    return !!(target && (target.slot === 'team' || target.tier >= 85));
  };

  function coreOf(s) {
    if (!s.core2) s.core2 = {};
    return s.core2;
  }
  function rosterState(s, key) {
    var core = coreOf(s);
    if (MC && MC.orgState) MC.orgState(core);
    core.org = core.org || {};
    core.org.rosterByKey = core.org.rosterByKey || {};
    var st = core.org.rosterByKey[key];
    if (!st) {
      var arrivedFromElsewhere = Object.keys(core.org.rosterByKey).length > 0;
      st = core.org.rosterByKey[key] = {
        key: key, overrides: {}, vacant: {}, termFull: {},
        candidates: null,
        seeded: false, jurSeeded: false, initiatedKey: null,
        initiatedCount: 0,
        playerFaction: arrivedFromElsewhere ? '改革派' : '本土派'
      };
    }
    st.overrides = st.overrides || {};
    st.vacant = st.vacant || {};
    st.termFull = st.termFull || {};
    return st;
  }
  OR.rosterState = rosterState;

  function monthKey(s) {
    if (s.date && s.date.y != null) return s.date.y + '-' + s.date.m;
    var core = coreOf(s);
    return 'm' + Math.max(1, core.month || 1);
  }
  OR.monthKey = monthKey;

  /* 局种子：0 是合法种子，不得被 || 吞成兜底 1（种子 0 与种子 1
   * 两局名册会整套相同）。 */
  function seedOf(s) { return s.seed != null ? s.seed : 1; }

  function indicators(s, slotId, base) {
    var h1 = hash(seedOf(s) + '|orgRoster|ability|' + slotId);
    var h2 = hash(seedOf(s) + '|orgRoster|favor|' + slotId);
    var h3 = hash(seedOf(s) + '|orgRoster|faction|' + slotId);
    return {
      ability: Math.round(46 + h1 * 50),
      favor: base && typeof base.favor === 'number' ? base.favor
        : Math.round(26 + h2 * 68),
      faction: h3 < 0.55 ? '本土派' : '改革派',
      origin: h3 < 0.55 ? '本地成长' : '外地调入'
    };
  }

  /* 主入口：构建一方视图模型。UI 只读 view，不再自己拼名册。 */
  OR.build = function (s) {
    var PN = ST.svc.panel;
    var core = coreOf(s);
    var post = s.post || {};
    var profile = core.seatProfile || {};
    var region = PN && PN.regionInfo ? PN.regionInfo(s)
      : { band: post.band || 'county', prefix: '', place: '' };
    var band = region.band, prefix = region.prefix || '';
    /* 名册键带局种子：中央 prefix 恒空、旧键恒为「|central」，候选
     * 能力/好感与空缺种子只哈希 key → 每局全同；地方同名属地跨局
     * 也整套重复。种子一局恒定，同局多次 build 仍同键同结果。
     * 种子放末段，applyAppointmentToRoster 按 parts[0]/[1] 对
     * 属地/层级的解析不受影响。 */
    var key = prefix + '|' + band + '|' + seedOf(s);
    var st = rosterState(s, key);
    var team = PN && PN.validTeam ? PN.validTeam(s) : [];
    var playerMember = team.filter(function (m) { return m.isPlayer; })[0] || null;
    var playerRole = (playerMember && playerMember.role) ||
      (MC && MC.playerTeamRole ? MC.playerTeamRole(profile) : null) ||
      profile.teamRole || null;
    if (!playerMember && playerRole) {
      playerMember = team.filter(function (m) {
        return m.role === playerRole;
      })[0] || null;
      if (playerMember) playerMember.isPlayer = true;
    }
    var five = band !== 'town' && band !== 'street' &&
      (OR.fiveRoles(band).indexOf(playerRole) >= 0 ||
       (band === 'province' && playerRole === 'linjiang'));
    /* 临江书记 band=province、role=linjiang：中央层是普通副国级
     * 无人事权，但在临江是省委书记，按省三人小组/五人小组行使
     * 省级人事权（自主正厅及以下、推荐副部）。 */
    var candidateVisible = five ||
      (band === 'province' && playerRole === 'linjiang');
    var standing = !!(post.standing || profile.standing ||
      (band === 'province' && playerRole === 'linjiang') ||
      (playerMember && (playerMember.standing || playerMember.bureau)));
    var govMember = !!(playerMember && playerMember.govMember) ||
      playerRole === 'head' || playerRole === 'premier' ||
      /^(exec|viceStanding|viceAgri|viceSocial|viceUrban|policeVice|vp\d)$/.test(playerRole || '');
    var territorial = band === 'town' || band === 'street';
    var showPlace = territorial
      ? ['secretary', 'head', 'deputySec'].indexOf(playerRole) >= 0
      : standing || govMember;
    var title = String(post.title || profile.title || '');
    var deptName = String(post.deptName || profile.deptName || profile.dept || '');
    var kind = post.kind || profile.kind || '';
    var seat = profile.seat || '';
    var isStaff = kind === 'staff' || kind === 'clerk' || seat === 'staff' ||
      /科员$/.test(title);
    var isInner = kind === 'inner' || seat === 'inner-chief' ||
      seat === 'inner-deputy' || /^(副)?(股长|科长|处长|司长|庭长)$/.test(title);
    var isInnerDeputy = isInner && /^副/.test(title);
    var isChief = kind === 'chief' || kind === 'chair' ||
      /chief$/.test(seat) && seat !== 'inner-chief';
    var isDeputy = !isStaff && !isInner && !isChief &&
      (kind === 'deputy' || kind === 'exec' || /deputy|exec/.test(seat) ||
       /^副/.test(title));

    function genName(tag) {
      var EG = ST.svc.entity;
      if (EG && EG.nameAt) {
        try { return EG.nameAt(seedOf(s), 'orgRoster|' + key + '|' + tag); }
        catch (e) {}
      }
      return '待任命';
    }
    /* 人物工厂：slotId 是图谱节点键，override/vacant 按它写回。 */
    function person(slotId, name, ptitle, unit, system, tier, slot, extra) {
      extra = extra || {};
      var ov = st.overrides[slotId];
      var ind = indicators(s, key + '|' + slotId, extra);
      var p = {
        id: slotId, name: name, title: ptitle, unit: unit, system: system,
        tier: tier, slot: slot, role: extra.role || null,
        standing: !!extra.standing, govMember: !!extra.govMember,
        isPlayer: !!extra.isPlayer, portfolio: extra.portfolio || '',
        lineId: extra.lineId || null,
        ability: ind.ability, favor: ind.favor,
        faction: ind.faction, origin: ind.origin,
        vacant: !!st.vacant[slotId],
        termFull: !!st.termFull[slotId],
        jurId: extra.jurId || null, jurName: extra.jurName || null
      };
      /* 兼任席位（书记兼民大主任、纪委书记兼监察委员会主任）与本人
       * 同名同指标，不另生一个同名人。 */
      if (extra.mirror) {
        p.name = extra.mirror.name;
        p.ability = extra.mirror.ability;
        p.favor = extra.mirror.favor;
        p.faction = extra.mirror.faction;
        p.origin = extra.mirror.origin;
        p.vacant = extra.mirror.vacant;
        p.termFull = extra.mirror.termFull;
      }
      if (ov) {
        if (ov.name) p.name = ov.name;
        if (typeof ov.ability === 'number') p.ability = ov.ability;
        /* 班子成员好感真源是 core.team relation（favor=52+relation，
         * 见 teamPersons）；override 里的旧 favor 快照不得冻结它，
         * 否则表决未过写一次 -8 后关系再怎么变面板都不动。 */
        if (typeof ov.favor === 'number' &&
            !(slot === 'team' && typeof extra.favor === 'number'))
          p.favor = ov.favor;
        if (ov.faction) p.faction = ov.faction;
        if (ov.origin) p.origin = ov.origin;
        if (ov.note) p.note = ov.note;
      }
      if (p.isPlayer) {
        p.name = s.name || p.name || '你';
        p.faction = st.playerFaction;
        p.origin = st.playerFaction === '本土派' ? '本地成长' : '外地调入';
        p.vacant = false;
      }
      return p;
    }

    /* ---- 系统班子 ---- */
    function teamPersons(sysKey) {
      var members = [];
      if (sysKey === 'committee') {
        members = team.filter(function (m) {
          return territorial ? m.party && m.standing
            : band === 'central' ? (m.bureau || m.standing)
            : m.standing;
        });
      } else if (sysKey === 'gov') {
        members = team.filter(function (m) { return m.govMember; });
      }
      return members.map(function (m) {
        var tier = ['secretary', 'head', 'chairman', 'premier'].indexOf(m.role) >= 0 ? 100
          : m.role === 'deputySec' ? 95
          : (m.standing || m.bureau) ? 90 : 85;
        return person('team:' + m.role, m.name, m.title,
          sysKey === 'gov' ? prefix + (band === 'central' ? '政务院' : '人民政府')
            : prefix + '委员会',
          sysKey, tier, 'team', {
            role: m.role, standing: !!(m.standing || m.bureau),
            govMember: !!m.govMember, isPlayer: !!m.isPlayer,
            portfolio: m.portfolio || '',
            favor: typeof m.relation === 'number'
              ? Math.max(5, Math.min(98, Math.round(52 + m.relation))) : null
          });
      });
    }
    function organTeam(sys, headTitle, deputyTitle, deputyCount, playerHere) {
      var out = [person('syshead:' + sys.key, sys.head.name,
        sys.head.title || headTitle, sys.name, sys.key, 90, 'team', {
          isPlayer: !!sys.head.isPlayer, standing: sys.key === 'superv'
        })];
      for (var i = 0; i < deputyCount; i++) {
        var isP = playerHere && i === 0;
        var sd = person('sysdep:' + sys.key + ':' + i,
          isP ? (s.name || '你') : genName(sys.key + 'Vice' + i),
          deputyTitle, sys.name, sys.key, 85, 'team', { isPlayer: isP });
        sd.rankLevel = { province: '副厅', city: '副处', county: '副科',
          central: '副部' }[band] || null;
        if (band === 'central') sd.tier = 60;
        out.push(sd);
      }
      return out;
    }

    /* ---- 单位卡（部门逐个，正副职全列） ---- */
    function deputyTitleFor(unitName, chiefTitle, system) {
      if (/纪律检查委员会$|纪委$|纪工委$/.test(unitName)) return '副书记';
      if (/政法委员会$/.test(unitName)) return '副书记';
      if (/派出所$/.test(unitName)) return '副所长';
      if (PN && PN.deputyTitleOf) return PN.deputyTitleOf(chiefTitle);
      return '副' + chiefTitle;
    }
    function unitCard(d, system) {
      var inner = /^inner:/.test(d.lineId || '') ||
        territorial;
      var quota = system === 'npc' && inner ? npcInnerQuota(band)
        : /(监察室|派出所)$/.test(d.dept) ? 1
        : territorial ? 0
        : OR.deputyQuota(band, inner);
      /* 电力/烟草：副职低一档、无内设，配比仍按部门条线（wang 未另定人数）。 */
      var depTitle = deputyTitleFor(d.dept, d.chief.title, system);
      var chiefTier = inner ? 50 : 70;
      var chief = person('unit:' + d.lineId + ':chief', d.chief.name,
        d.chief.title, d.dept, system, chiefTier, 'chief', {
          isPlayer: !!d.chief.isPlayer, lineId: d.lineId,
          note: d.chief.note || null
        });
      if (d.chief.src === 'vacant') chief.vacant = true;
      chief.rankLevel = territorial ? '正股' : inner ? null :
        { province: '正厅', city: '正处', county: '正科',
          central: '正部' }[band] || null;
      chief.townInnerUnit = territorial &&
        /(办公室|服务中心|中心)$/.test(d.dept);
      var deputies = [];
      for (var i = 0; i < quota; i++) {
        var dep = person('unit:' + d.lineId + ':dep' + i,
          genName(d.lineId + '|dep' + i), depTitle, d.dept, system,
          inner ? 40 : 60, 'deputy', { lineId: d.lineId });
        dep.rankLevel = territorial ? '副股' : !inner ?
          { province: '副厅', city: '副处', county: '副科',
            central: '副部' }[band] || null : null;
        dep.townInnerUnit = territorial &&
          /(办公室|服务中心|中心)$/.test(d.dept);
        deputies.push(dep);
      }
      return finishUnit({ id: 'unit:' + d.lineId, name: d.dept,
        system: system, lineId: d.lineId, inner: inner, quota: quota,
        chief: chief, deputies: deputies });
    }
    function finishUnit(u) {
      u.chiefVacant = !!(u.chief && u.chief.vacant);
      u.deputyVacant = u.deputies.filter(function (p) { return p.vacant; }).length;
      u.deputyCount = u.deputies.length - u.deputyVacant;
      return u;
    }

    var roster = PN && PN.systemRoster ? PN.systemRoster(s) : { systems: [] };
    var systems = roster.systems.map(function (sys) {
      var teamList;
      if (sys.key === 'committee' || sys.key === 'gov') teamList = teamPersons(sys.key);
      else if (sys.key === 'npc')
        teamList = organTeam(sys, '主任', '副主任', 4,
          /民大/.test(deptName) && isDeputy);
      else if (sys.key === 'court')
        teamList = organTeam(sys, '院长', '副院长', OR.deputyQuota(band, false),
          /人民法院$/.test(deptName) && isDeputy);
      else if (sys.key === 'proc')
        teamList = organTeam(sys, '检察长', '副检察长', OR.deputyQuota(band, false),
          /人民检察院$/.test(deptName) && isDeputy);
      else if (sys.key === 'superv')
        teamList = organTeam(sys, '主任', '副主任', OR.deputyQuota(band, false),
          /监察委员会$/.test(deptName) && isDeputy);
      else teamList = [];
      var units = sys.depts.filter(function (d) {
        /* 乡镇/街道系统行里混着班子席位行（副书记兼政法委员等），
         * 不是单位，不进部门列表（班子段已展示）。 */
        if (territorial && (d.dept === sys.name ||
            /(村委会|居委会|村|社区)$/.test(d.dept) ||
            /委员|副镇长|副主任（分管/.test(d.chief.title || ''))) return false;
        return true;
      }).map(function (d) { return unitCard(d, sys.key); });
      return { key: sys.key, name: sys.name, head: sys.head,
        team: teamList, units: units };
    });

    /* ---- 本单位与内设（具名只挑 3 个展示） ---- */
    var deptRoster = PN && PN.deptRoster && deptName ? PN.deptRoster(s) : null;
    var ownUnit = null;
    systems.forEach(function (sys) {
      sys.units.forEach(function (u) {
        if (!ownUnit && (u.name === deptName ||
            (deptRoster && u.name === deptRoster.dept))) ownUnit = u;
      });
    });
    if (!ownUnit && deptRoster) {
      var ownQuota = OR.deputyQuota(band, false);
      var ownDepTitle = deputyTitleFor(deptRoster.dept,
        deptRoster.chief.title, 'gov');
      var ownDeps = [];
      for (var oi = 0; oi < ownQuota; oi++) {
        var exist = (deptRoster.deputies || [])[oi];
        ownDeps.push(person('unit:own:dep' + oi,
          exist && oi < 2 ? exist.name : genName('own|dep' + oi),
          ownDepTitle, deptRoster.dept, 'gov', 60, 'deputy', {}));
      }
      ownUnit = finishUnit({ id: 'unit:own', name: deptRoster.dept,
        system: 'gov', lineId: null, inner: false, quota: ownQuota,
        chief: person('unit:own:chief', deptRoster.chief.name,
          deptRoster.chief.title, deptRoster.dept, 'gov', 70, 'chief',
          { isPlayer: !!deptRoster.chief.isPlayer }),
        deputies: ownDeps });
    }
    var innerUnits = [];
    if (deptRoster && deptRoster.sections) {
      innerUnits = deptRoster.sections.slice(0, 3).map(function (sec0, idx) {
        var org0 = post.org || {};
        var leaderUnit = idx === 0 && org0.mid ? org0.mid : sec0.unit;
        var sec = { name: sec0.name, duty: sec0.duty,
          unit: band === 'county' ? String(leaderUnit).replace(/科$/, '股')
            : leaderUnit,
          title: band === 'central'
            ? (/局$/.test(leaderUnit) ? '局长' : /室$/.test(leaderUnit) ? '主任'
              : /部$/.test(leaderUnit) ? '部长' : '司长')
            : { county: '股长', city: '科长', province: '处长',
              town: '主任', street: '主任' }[band] || sec0.title };
        if (/人民法院$/.test(deptName)) sec.title = '庭长';
        var q = OR.deputyQuota(band, true);
        var deps = [];
        for (var i = 0; i < q; i++) {
          var nm = idx === 0 && deptRoster.innerStaff && deptRoster.innerStaff[0]
            && i === 0 ? deptRoster.innerStaff[0].name
            : genName('inner|' + sec.unit + '|dep' + i);
          deps.push(person('inner:' + sec.unit + ':dep' + i, nm,
            '副' + sec.title, sec.unit, ownUnit ? ownUnit.system : 'gov',
            40, 'deputy', {}));
        }
        return finishUnit({ id: 'inner:' + sec.unit, name: sec.unit,
          system: ownUnit ? ownUnit.system : 'gov', lineId: null,
          inner: true, quota: q,
          chief: person('inner:' + sec.unit + ':chief', sec.name, sec.title,
            sec.unit, ownUnit ? ownUnit.system : 'gov', 50, 'chief', {}),
          deputies: deps });
      });
    }
    /* 派驻组长：驻在部门正副职班子段，标派驻监督，永不标下属。 */
    var dispatched = null;
    if (deptRoster && deptRoster.dispatched &&
        !/监察委员会|纪律检查委员会|纪工委/.test(deptName)) {
      dispatched = person('dispatched:' + (ownUnit ? ownUnit.id : deptName),
        deptRoster.dispatched.name, '派驻纪检监察组组长',
        deptRoster.dept, 'superv', 65, 'dispatched', {});
      dispatched.relLabel = '派驻监督 · 班子成员';
    }
    /* 科员所在科（wang 2026-12-29）：只展示所在科科长/副科长+同事，
     * 不展示司长/处长。中央司-处-科、省处-科、市科、县股、乡镇办，
     * 同事与本人 unit 写具体司处科全链，不只写部/厅名。 */
    var orgChain = post.org || {};
    var staffUnitName = band === 'central'
      ? [orgChain.mid, orgChain.sec, orgChain.sub].filter(Boolean).join('')
      : band === 'province'
        ? [orgChain.mid, orgChain.sec].filter(Boolean).join('')
        : (orgChain.mid || '');
    if (!staffUnitName && deptRoster && deptRoster.sections &&
        deptRoster.sections[0])
      staffUnitName = String(deptRoster.sections[0].unit || '');
    if (band === 'county') staffUnitName = staffUnitName.replace(/科$/, '股');
    if (!staffUnitName) staffUnitName = deptName;
    var staffChiefTitle = band === 'county' ? '股长'
      : (band === 'town' || band === 'street') ? '主任' : '科长';
    if (/人民法院$/.test(deptName)) staffChiefTitle = '庭长';
    var staffUnit = null;
    if (isStaff && deptRoster && deptRoster.sections && deptRoster.sections[0]) {
      var sq = band === 'county' || band === 'town' || band === 'street'
        ? 1 : 3;
      var sdeps = [];
      for (var si = 0; si < sq; si++) {
        sdeps.push(person('staffunit:' + staffUnitName + ':dep' + si,
          genName('staffunit|' + staffUnitName + '|dep' + si),
          '副' + staffChiefTitle, staffUnitName,
          ownUnit ? ownUnit.system : 'gov', 40, 'deputy', {}));
      }
      staffUnit = finishUnit({ id: 'staffunit:' + staffUnitName,
        name: staffUnitName, system: ownUnit ? ownUnit.system : 'gov',
        lineId: null, inner: true, quota: sq,
        chief: person('staffunit:' + staffUnitName + ':chief',
          genName('staffunit|' + staffUnitName + '|chief'),
          staffChiefTitle, staffUnitName,
          ownUnit ? ownUnit.system : 'gov', 50, 'chief', {}),
        deputies: sdeps });
    }
    /* 科员同事：含自己处级及以下 4 人、厅/部级 6 人。
     * 称谓按设定 lv0 科员/lv1 四级主任科员/lv2 二级主任科员，
     * 无一级/二级科员，旧档称谓在此纠正。 */
    var colleagues = [];
    if (deptRoster && deptRoster.innerStaff) {
      var total = (band === 'province' || band === 'central') ? 6 : 4;
      var staffNames = deptRoster.innerStaff.filter(function (m) {
        return /科员$/.test(m.title || '');
      });
      var staffTitles = ['四级主任科员', '科员', '科员',
        '四级主任科员', '科员'];
      for (var ci = 0; ci < total - 1; ci++) {
        var sm = staffNames[ci];
        colleagues.push(person('staff:' + ci,
          sm ? sm.name : genName('staff' + ci),
          staffTitles[ci] || '科员', staffUnitName,
          ownUnit ? ownUnit.system : 'gov', 30, 'staff', {}));
      }
    }

    /* ---- 候选人池（只五人可见，视图层把关；中央即5常委） ---- */
    if (!st.candidates) {
      var levelNames = { county: ['正科', '副科'], city: ['正处', '副处'],
        province: ['正厅', '副厅'], central: ['正部', '副部'],
        town: ['正股', '副股'], street: ['正股', '副股'] }[band] ||
        ['正科', '副科'];
      var localCurrents = ['乡镇书记', '部门副职', '内设负责人',
        '乡镇镇长', '部门副职', '业务骨干'];
      var extCurrents = ['邻近地区同职级干部', '上级机关处室负责人',
        '邻近地区部门副职', '上级机关业务骨干', '交流干部'];
      st.candidates = [];
      for (var li = 0; li < 6; li++) {
        var lTier = li < 3 ? 70 : 60;
        st.candidates.push({ id: 'cand:local:' + li,
          name: genName('cand|local|' + li), pool: 'local',
          level: lTier === 70 ? levelNames[0] : levelNames[1], tier: lTier,
          current: localCurrents[li],
          ability: Math.round(52 + hash(key + '|candA|local|' + li) * 44),
          favor: Math.round(38 + hash(key + '|candF|local|' + li) * 56),
          faction: '本土派', origin: '本地成长' });
      }
      for (var ei = 0; ei < 5; ei++) {
        var eTier = ei < 3 ? 70 : 60;
        st.candidates.push({ id: 'cand:external:' + ei,
          name: genName('cand|external|' + ei), pool: 'external',
          level: eTier === 70 ? levelNames[0] : levelNames[1], tier: eTier,
          current: extCurrents[ei],
          ability: Math.round(52 + hash(key + '|candA|external|' + ei) * 44),
          favor: Math.round(30 + hash(key + '|candF|external|' + ei) * 52),
          faction: '改革派', origin: '外地调入' });
      }
    }
    var candidates = !candidateVisible ? [] : st.candidates.map(function (c) {
      return { id: c.id, name: c.name, title: c.level + '候选人',
        unit: c.pool === 'local' ? '本地候选' : '外地候选',
        system: 'candidate', tier: c.tier, slot: 'candidate',
        pool: c.pool, level: c.level, current: c.current,
        ability: c.ability, favor: c.favor, faction: c.faction,
        origin: c.origin, isPlayer: false, vacant: false };
    });

    /* ---- 辖区班子：5 个辖区（县管乡镇街道、市管县区、省管地市；
     * 乡镇街道与中央无下级辖区）。镇级辖区只一套委员会/工委会
     * 班子，县区/地市辖区六系统。书记 tier75、政府
     * 正职 tier70：政府正职提拔到书记岗、书记提拔到本级政府
     * 副职任满岗，调换走同级空缺/任满岗，三按钮都有真目标。 ---- */
    var jurisdictions = [];
    (function buildJurisdictions() {
      var childTypes = band === 'county' ? ['town', 'street']
        : band === 'city' ? ['county', 'district']
        : band === 'province' ? ['city'] : null;
      if (!childTypes) return;
      var EG = ST.svc.entity;
      /* 类型构成确定性：县 1–2 街道其余镇，市 2–3 区其余县。 */
      var types = [];
      if (childTypes.length === 1) types = ['city', 'city', 'city', 'city', 'city'];
      else {
        var altCount = band === 'county'
          ? 1 + Math.floor(hash(key + '|jurAlt') * 2)
          : 2 + Math.floor(hash(key + '|jurAlt') * 2);
        var order = [0, 1, 2, 3, 4].sort(function (a, b) {
          return hash(key + '|jurType|' + a) - hash(key + '|jurType|' + b);
        });
        for (var ti = 0; ti < 5; ti++)
          types.push(order.indexOf(ti) < altCount
            ? childTypes[1] : childTypes[0]);
      }
      /* 辖区名确定性取地名池，5 个互不重名、不与本级属地同干。 */
      var parentStem = prefix.replace(/(省|市|县|区|镇|街道)$/, '');
      var usedStems = {};
      if (parentStem) usedStems[parentStem] = 1;
      function jurName(type, idx) {
        var level = type === 'district' ? 'county' : type;
        for (var attempt = 0; attempt < 60; attempt++) {
          var nm = EG && EG.placeAt
            ? EG.placeAt(seedOf(s), level,
                'orgRoster|' + key + '|jur|' + idx, attempt)
            : '辖区' + (idx + 1) + '镇';
          if (type === 'district') nm = nm.replace(/县$/, '区');
          var stem = nm.replace(/(省|市|县|区|镇|街道)$/, '');
          if (!usedStems[stem]) { usedStems[stem] = 1; return nm; }
        }
        return '辖区' + (idx + 1);
      }
      var names = types.map(function (t, i) { return jurName(t, i); });

      /* 初始空缺/任满种子（样本包第 17 件口径）：一辖区政府正职
       * 空缺、一辖区书记任满、一辖区政府正职任满；另本级一名
       * 政府副职任满（书记提拔的落点）。只种一次，落 st 持久化。 */
      if (!st.jurSeeded) {
        st.jurSeeded = true;
        var pickIdx = function (tag, exclude) {
          var base = Math.floor(hash(key + '|' + tag) * 5) % 5;
          for (var k = 0; k < 5; k++) {
            var idx = (base + k) % 5;
            if (exclude.indexOf(idx) < 0) return idx;
          }
          return base;
        };
        var vacHead = pickIdx('jurVacHead', []);
        var termSec = pickIdx('jurTermSec', [vacHead]);
        var termHead = pickIdx('jurTermHead', [vacHead, termSec]);
        st.vacant['jur:' + vacHead + ':head'] = true;
        st.termFull['jur:' + termSec + ':secretary'] = true;
        st.termFull['jur:' + termHead + ':head'] = true;
        var viceRoles = ['policeVice', 'viceAgri', 'viceSocial', 'viceUrban']
          .filter(function (r) { return r !== playerRole; });
        var viceRole = viceRoles[Math.floor(
          hash(key + '|jurTermVice') * viceRoles.length) % viceRoles.length];
        if (viceRole) st.termFull['team:' + viceRole] = true;
      }
      /* 本级政府副职任满当场反映到本次 view 的班子人物上。 */
      systems.forEach(function (sys) {
        sys.team.forEach(function (p) {
          if (st.termFull[p.id]) p.termFull = true;
        });
      });

      var TITLES = {
        town: { sec: '镇委书记', head: '镇长', vice: '副镇长',
          deputySec: '镇委副书记', superv: '镇纪委书记',
          committee: '委员会', gov: '人民政府',
          npc: '民代会主席团', npcHead: '主席', npcVice: '副主席',
          court: '派出法庭', courtHead: '庭长', courtVice: '副庭长',
          proc: '检察室', procHead: '主任', procVice: '副主任',
          supervOrg: '监察室', supervHead: '主任', supervVice: '副主任',
          typeLabel: '乡镇' },
        street: { sec: '工委书记', head: '主任', vice: '副主任',
          deputySec: '工委副书记', superv: '纪工委书记',
          committee: '工委会', gov: '办事处',
          npc: '民大工委', npcHead: '主任', npcVice: '副主任',
          court: '派出法庭', courtHead: '庭长', courtVice: '副庭长',
          proc: '检察室', procHead: '主任', procVice: '副主任',
          supervOrg: '监察室', supervHead: '主任', supervVice: '副主任',
          typeLabel: '街道' },
        county: { sec: '县委书记', head: '县长', vice: '副县长',
          deputySec: '县委副书记', superv: '县纪委书记', party: '县委',
          committee: '委员会', gov: '人民政府',
          npc: '民大常委会', npcHead: '主任', npcVice: '副主任',
          court: '人民法院', courtHead: '院长', courtVice: '副院长',
          proc: '人民检察院', procHead: '检察长', procVice: '副检察长',
          supervOrg: '监察委员会', supervHead: '主任', supervVice: '副主任',
          typeLabel: '县' },
        district: { sec: '区委书记', head: '区长', vice: '副区长',
          deputySec: '区委副书记', superv: '区纪委书记', party: '区委',
          committee: '委员会', gov: '人民政府',
          npc: '民大常委会', npcHead: '主任', npcVice: '副主任',
          court: '人民法院', courtHead: '院长', courtVice: '副院长',
          proc: '人民检察院', procHead: '检察长', procVice: '副检察长',
          supervOrg: '监察委员会', supervHead: '主任', supervVice: '副主任',
          typeLabel: '区' },
        city: { sec: '市委书记', head: '市长', vice: '副市长',
          deputySec: '市委副书记', superv: '市纪委书记', party: '市委',
          committee: '委员会', gov: '人民政府',
          npc: '民大常委会', npcHead: '主任', npcVice: '副主任',
          court: '人民法院', courtHead: '院长', courtVice: '副院长',
          proc: '人民检察院', procHead: '检察长', procVice: '副检察长',
          supervOrg: '监察委员会', supervHead: '主任', supervVice: '副主任',
          typeLabel: '市' }
      };

      /* 人口/财政按权重分摊本级 panels（合计即本级盘子），
       * panels 缺项时按层级常规模板，仍与本级口径同源展示。 */
      var panels = s.panels || {};
      var parentPop = typeof panels.pop === 'number' && panels.pop > 0
        ? panels.pop : { county: 55, city: 320, province: 4200 }[band];
      var parentBudget = typeof panels.budget === 'number' && panels.budget > 0
        ? panels.budget : { county: 18, city: 180, province: 2600 }[band];
      var parentIncome = typeof panels.income === 'number' && panels.income > 0
        ? panels.income : { county: 3.4, city: 4.6, province: 4.2 }[band];
      var popW = [], budgetW = [], popSum = 0, budgetSum = 0;
      for (var wi = 0; wi < 5; wi++) {
        var w = 0.55 + hash(key + '|jurPopW|' + wi) * 1.1;
        var bw = w * (0.7 + hash(key + '|jurBudgetW|' + wi) * 0.6);
        popW.push(w); budgetW.push(bw); popSum += w; budgetSum += bw;
      }
      function round1(v) { return Math.round(v * 10) / 10; }

      jurisdictions = names.map(function (name, idx) {
        var type = types[idx], T = TITLES[type];
        var jurId = 'jur:' + idx;
        var territorialChild = type === 'town' || type === 'street';
        function jp(role, title, unit, system, tier, slot, mirror) {
          return person(jurId + ':' + role,
            genName('jur|' + idx + '|' + role), title, unit, system,
            tier, slot, { role: role, jurId: jurId, jurName: name,
              mirror: mirror || null });
        }
        var secretary = jp('secretary', T.sec, name, 'committee', 75,
          'jur-chief');
        var head = jp('head', T.head, name, 'gov', 70, 'jur-chief');
        var deputySec = jp('deputySec', T.deputySec, name + T.committee,
          'committee', 65, 'jur-team');
        var supervP = jp('superv', T.superv, name + T.committee,
          'committee', 65, 'jur-team');
        var committeeTeam, govTeam;
        if (territorialChild) {
          var exec = jp('exec', T.vice, name + T.gov, 'gov', 60, 'jur-team');
          var viceSocial = jp('viceSocial', T.vice, name + T.gov, 'gov',
            60, 'jur-team');
          committeeTeam = [secretary, head, deputySec, exec, viceSocial,
            jp('org', '组织委员兼宣传委员', name + T.committee,
              'committee', 60, 'jur-team'),
            jp('united', type === 'town' ? '统战委员兼武装部长' : '统战委员',
              name + T.committee, 'committee', 60, 'jur-team'),
            supervP,
            jp('police', '派出所所长', name + '派出所',
              'committee', 60, 'jur-team')];
          govTeam = [head, exec, viceSocial];
        } else {
          var exec2 = jp('exec', '常务' + T.vice, name + T.gov, 'gov',
            65, 'jur-team');
          var viceStanding = jp('viceStanding', T.vice, name + T.gov,
            'gov', 65, 'jur-team');
          committeeTeam = [secretary, head, deputySec,
            jp('org', T.party + '组织部部长', name + T.committee,
              'committee', 65, 'jur-team'),
            supervP, exec2,
            jp('prop', T.party + '宣传部部长', name + T.committee,
              'committee', 65, 'jur-team'),
            jp('united', T.party + '统战部部长', name + T.committee,
              'committee', 65, 'jur-team'),
            viceStanding];
          if (type === 'city')
            committeeTeam.push(jp('secGen', '市委秘书长',
              name + T.committee, 'committee', 65, 'jur-team'));
          govTeam = [head, exec2, viceStanding,
            jp('policeVice', T.vice, name + T.gov, 'gov', 60, 'jur-team'),
            jp('viceAgri', T.vice, name + T.gov, 'gov', 60, 'jur-team'),
            jp('viceSocial', T.vice, name + T.gov, 'gov', 60, 'jur-team'),
            jp('viceUrban', T.vice, name + T.gov, 'gov', 60, 'jur-team')];
        }
        /* 镇级辖区只展示委员会/工委会一套班子（班子 9 人已含
         * 政府正副职），不生成政府/民大/法院/检察院/监委五套；
         * 县区/地市辖区六系统，上级任命系统只看不调。 */
        var jurSystems = [
          { key: 'committee',
            label: type === 'street' ? '工委会' : '委员会',
            name: name + T.committee, team: committeeTeam }
        ];
        if (!territorialChild) {
          var npcTeam = [jp('npcHead', T.npcHead, name + T.npc, 'npc', 70,
            'jur-team', secretary)];
          for (var ni = 0; ni < 3; ni++)
            npcTeam.push(jp('npcVice' + ni, T.npcVice, name + T.npc, 'npc',
              60, 'jur-team'));
          var organTeam = function (sysKey, orgName, headTitle, viceTitle,
                             viceCount, mirrorHead) {
            var team = [jp(sysKey + 'Head', headTitle, name + orgName,
              sysKey, 65, 'jur-team', mirrorHead)];
            for (var vi2 = 0; vi2 < viceCount; vi2++)
              team.push(jp(sysKey + 'Vice' + vi2, viceTitle, name + orgName,
                sysKey, 55, 'jur-team'));
            return team;
          };
          jurSystems.push(
            { key: 'gov', label: '政府', name: name + T.gov,
              team: govTeam },
            { key: 'npc', label: '民大', name: name + T.npc,
              team: npcTeam },
            { key: 'court', label: '法院', name: name + T.court,
              team: organTeam('court', T.court, T.courtHead,
                T.courtVice, 4, null) },
            { key: 'proc', label: '检察院', name: name + T.proc,
              team: organTeam('proc', T.proc, T.procHead, T.procVice,
                4, null) },
            { key: 'superv', label: '监委', name: name + T.supervOrg,
              team: organTeam('superv', T.supervOrg, T.supervHead,
                T.supervVice, 4, supervP) });
        }
        /* 财政联动：增速由底子 + 书记/政府正职能力 - 空缺拖累，
         * 任命或免职写回后下一次 build 自动重算。 */
        var chiefAbility = [];
        if (!secretary.vacant) chiefAbility.push(secretary.ability);
        if (!head.vacant) chiefAbility.push(head.ability);
        var avgAbility = chiefAbility.length
          ? chiefAbility.reduce(function (a, b) { return a + b; }, 0) /
            chiefAbility.length : 50;
        var growth = -0.8 + hash(key + '|jurGrowth|' + idx) * 5.2 +
          (avgAbility - 65) * 0.07 -
          (secretary.vacant ? 1.6 : 0) - (head.vacant ? 1.6 : 0) -
          (secretary.termFull || head.termFull ? 0.3 : 0);
        /* 事件决策写回的辖区增速调整（adjustJurisdiction 落账，
         * 按月衰减 15%，封顶 ±3 个百分点）：辖区指标不再只是
         * 能力/空缺的静态派生，玩家办的事真能挪动它。 */
        var jurAdj = (st.jurAdjust || {})[jurId];
        var jurAdjEff = 0;
        if (jurAdj && typeof jurAdj.growth === 'number') {
          var elapsed = Math.max(0,
            Math.max(1, core.month || 1) - (jurAdj.month || 1));
          jurAdjEff = Math.max(-3, Math.min(3,
            jurAdj.growth * Math.pow(0.85, elapsed)));
          growth += jurAdjEff;
        }
        return {
          id: jurId, name: name, type: type, typeLabel: T.typeLabel,
          secretary: secretary, head: head, systems: jurSystems,
          pop: round1(parentPop * popW[idx] / popSum),
          popShare: round1(popW[idx] / popSum * 100),
          budget: round1(parentBudget * budgetW[idx] / budgetSum),
          budgetShare: round1(budgetW[idx] / budgetSum * 100),
          income: round1(parentIncome *
            (0.72 + hash(key + '|jurIncome|' + idx) * 0.56)),
          incomeGrowth: round1(growth),
          growthAdjust: round1(jurAdjEff),
          vacantCount: (secretary.vacant ? 1 : 0) + (head.vacant ? 1 : 0),
          termFullCount: (secretary.termFull ? 1 : 0) +
            (head.termFull ? 1 : 0)
        };
      });
    })();

    /* ---- 初始空缺种子：1 正职 + 3 副职 + 本单位内设副职 1 ---- */
    if (!st.seeded) {
      st.seeded = true;
      var govSys = systems.filter(function (x) { return x.key === 'gov'; })[0];
      var eligible = (govSys ? govSys.units : []).filter(function (u) {
        return !u.inner && u.chief && !u.chief.isPlayer &&
          ['pub', 'govOffice'].indexOf(u.lineId) < 0 &&
          (!ownUnit || u.id !== ownUnit.id);
      });
      if (eligible.length) {
        var pick = eligible[Math.floor(hash(key + '|seedChiefVac') *
          eligible.length) % eligible.length];
        st.vacant[pick.chief.id] = true;
      }
      var depSlots = [];
      systems.forEach(function (sys) {
        sys.units.forEach(function (u) {
          if (!u.inner) u.deputies.forEach(function (p) {
            if (!p.isPlayer) depSlots.push(p.id);
          });
        });
      });
      for (var vi = 0; vi < 3 && depSlots.length; vi++) {
        var idx2 = Math.floor(hash(key + '|seedDepVac|' + vi) *
          depSlots.length) % depSlots.length;
        st.vacant[depSlots[idx2]] = true;
        depSlots.splice(idx2, 1);
      }
      if (innerUnits.length && innerUnits[0].deputies.length)
        st.vacant[innerUnits[0].deputies[0].id] = true;
      /* 种子空缺当场反映到本次 view（person 已建，补标并重算单位计数）。 */
      systems.forEach(function (sys) {
        sys.units.forEach(function (u) {
          if (u.chief && st.vacant[u.chief.id]) u.chief.vacant = true;
          u.deputies.forEach(function (p) {
            if (st.vacant[p.id]) p.vacant = true;
          });
          finishUnit(u);
        });
      });
      innerUnits.forEach(function (u) {
        u.deputies.forEach(function (p) {
          if (st.vacant[p.id]) p.vacant = true;
        });
        finishUnit(u);
      });
    }

    /* ---- 分管范围（展示 3 个） ---- */
    var managedUnits = [];
    if (isDeputy && !playerRole) managedUnits = innerUnits.slice(0, 3);
    else if (playerMember && playerMember.lines) {
      var lines = playerMember.lines.filter(function (l) {
        return l && l !== '*' && l !== 'gov' && l !== 'party-lead';
      });
      systems.forEach(function (sys) {
        sys.units.forEach(function (u) {
          if (lines.indexOf(u.lineId) >= 0) managedUnits.push(u);
        });
      });
      managedUnits = managedUnits.slice(0, 3);
    }

    /* ---- 地方发起权分层：五人正副职级、其他常委只副职级 ---- */
    var localRank = { province: ['正厅', '副厅'], city: ['正处', '副处'],
      county: ['正科', '副科'], town: ['正股', '副股'],
      street: ['正股', '副股'] }[band] || null;
    var townCore = territorial &&
      ['secretary', 'head', 'deputySec'].indexOf(playerRole) >= 0;
    var localInitiator = !five && !!localRank &&
      (territorial ? standing && !townCore : standing);
    var localScope = five || townCore ? 'all'
      : localInitiator ? 'deputy-rank' : null;

    /* ---- 中央发起权分层 ---- */
    var centralBureau = (band === 'central' || playerRole === 'linjiang') &&
      CENTRAL_BUREAU.indexOf(playerRole) >= 0;
    var centralAttendee = band === 'central' &&
      CENTRAL_ATTENDEE.indexOf(playerRole) >= 0;
    var viceMinister = band === 'central' && !playerRole &&
      (isChief || isDeputy);
    /* 普通副国级（委员/列席）无人事发起权；非常委调动五常委决定。
     * 部长/副部长（正部/副部，非副国）只管本单位/分管内设。 */
    var initiatorScope = five && band === 'central' ? 'all'
      : viceMinister ? (isChief ? 'unit' : 'inner') : null;
    var playerLines = playerMember && playerMember.lines
      ? playerMember.lines.filter(function (l) { return l && l !== 'gov'; })
      : [];
    var scopeUnits = [];
    if (initiatorScope === 'vice-minister') {
      systems.forEach(function (sys) {
        sys.units.forEach(function (u) { if (!u.inner) scopeUnits.push(u); });
      });
    } else if (initiatorScope === 'system') {
      systems.forEach(function (sys) {
        sys.units.forEach(function (u) {
          if (playerRole === 'linjiang' ||
              playerLines.indexOf(u.lineId) >= 0 ||
              playerLines.indexOf('*') >= 0) scopeUnits.push(u);
        });
      });
      if (ownUnit && scopeUnits.indexOf(ownUnit) < 0) scopeUnits.push(ownUnit);
    } else if (initiatorScope === 'unit') {
      if (ownUnit) scopeUnits.push(ownUnit);
      scopeUnits = scopeUnits.concat(innerUnits);
    } else if (initiatorScope === 'inner') {
      scopeUnits = innerUnits.slice();
    }
    var scopePersonIds = {};
    if (initiatorScope === 'vice-minister') {
      systems.forEach(function (sys) {
        sys.team.forEach(function (pp) {
          if (pp.rankLevel === '副部') scopePersonIds[pp.id] = 1;
        });
      });
    }
    scopeUnits.forEach(function (u) {
      /* 正部级本单位：只动副职与内设，不动自己同级正职（本人即正职，
       * ownUnit.chief 为玩家或同名正职时 actionsFor 已拦 isPlayer，
       * 这里再排除 chief 槽位防动同单位正职）。 */
      if (initiatorScope !== 'vice-minister' &&
          !(initiatorScope === 'unit' && u === ownUnit) && u.chief)
        scopePersonIds[u.chief.id] = 1;
      u.deputies.forEach(function (pp) {
        if (initiatorScope !== 'vice-minister' || pp.rankLevel === '副部')
          scopePersonIds[pp.id] = 1;
      });
    });

    /* 地方副部级干部：中央常委/委员名册补地方层（省委副书记、
     * 常务副省长、纪委书记、组织部长等均为副部级）。确定性生成
     * 8省×2岗，委员可发起、常委全员范围含之。 */
    var localViceMinisters = [];
    if (five && band === 'central') {
      var EG2 = ST.svc.entity;
      var vmRoles = [['省委副书记', '委员会'], ['常务副省长', '人民政府'],
        ['省纪委书记', '委员会'], ['省委组织部部长', '委员会']];
      for (var vmi = 0; vmi < 8; vmi++) {
        var prov = EG2 && EG2.placeAt
          ? EG2.placeAt(seedOf(s), 'province', 'orgRoster|localVM|' + vmi, 0)
          : '某省';
        for (var vmj = 0; vmj < 2; vmj++) {
          var vr = vmRoles[(vmi * 2 + vmj) % vmRoles.length];
          var vm = person('localvm:' + vmi + ':' + vmj,
            genName('localVM|' + vmi + '|' + vmj), vr[0],
            prov + vr[1], 'committee', 60, 'deputy', {});
          vm.rankLevel = '副部'; vm.localViceMinister = true;
          localViceMinisters.push(vm);
        }
      }
    }

    var centralViceMinisters = [];

    /* ---- 一方人事页座位关系（2026-12-29 wang 类比定版） ----
     * 通则：分管上级 + 同级副职 + 下属；正职（部门/内设）只看
     * 分管自己的上级副职 + 本单位副职，不看上级正职、不看下属
     * 下属（科长不展示科员、处长看分管副司长和其他副处长、
     * 中央内设局长看分管副主任和其他副局长）；副职看分管上级、
     * 正职、其他副职和自己分管的下属（副科长看分管副处长、
     * 科长、其他副科长和下属；副厅长看分管副省长、厅长和
     * 其他副厅长）；班子副职另加书记（副县长看书记、县长、
     * 其他副县长和分管部门局长；政法委书记看书记、县长、
     * 其他常委和分管的公安/法院/检察/司法正职）。五人小组
     * 全名册口径不变，不走此段。 */
    var seatSections = [];
    (function buildSeatSections() {
      if (five) return;
      var playerLine = profile.line ||
        (ownUnit && ownUnit.lineId) ||
        (playerMember && playerMember.lines && playerMember.lines[0]) || '';
      function rel(p, label) {
        if (!p) return null;
        var c = {};
        Object.keys(p).forEach(function (k) { c[k] = p[k]; });
        c.relLabel = label;
        return c;
      }
      function selfP(unitName) {
        var ind = indicators(s, key + '|player', {});
        return { id: 'player', name: s.name || '你', title: title,
          unit: unitName || deptName, system: 'gov', tier: 50,
          slot: 'player', ability: ind.ability, favor: ind.favor,
          faction: st.playerFaction,
          origin: st.playerFaction === '本土派' ? '本地成长' : '外地调入',
          isPlayer: true, vacant: false, relLabel: '本人' };
      }
      function sysTeamOf(k) {
        var sys = systems.filter(function (x) { return x.key === k; })[0];
        return sys ? sys.team : [];
      }
      function teamByRole(role) {
        var all = sysTeamOf('committee').concat(sysTeamOf('gov'));
        return all.filter(function (p) { return p.role === role; })[0] || null;
      }
      var BAND_TITLES = {
        county: ['县委书记', '县长', '副县长', '县委副书记'],
        city: ['市委书记', '市长', '副市长', '市委副书记'],
        province: ['省委书记', '省长', '副省长', '省委副书记'],
        central: ['中央委员会主席', '总理', '副总理', '中央委员会副书记'],
        town: ['镇委书记', '镇长', '副镇长', '镇委副书记'],
        street: ['工委书记', '主任', '副主任', '工委副书记']
      };
      var BT = BAND_TITLES[band] || BAND_TITLES.county;
      /* 分管上级：班子真人优先（按分工条线找政府副职），
       * 部门座位班子未生成时按名册口径确定性生成真人节点。 */
      function supervisor() {
        var partyLines = ['org', 'prop', 'united', 'polaff', 'office',
          'policy', 'cyber'];
        var role = null, t = null, unit = null;
        if (playerLine === 'audit') { role = 'head'; t = BT[1]; }
        else if (['pub', 'justice', 'court', 'proc'].indexOf(playerLine) >= 0) {
          role = 'deputySec'; t = BT[3];
        } else if (partyLines.indexOf(playerLine) >= 0) {
          role = 'deputySec'; t = BT[3];
        } else if (playerLine === 'superv' || playerLine === 'npc' ||
                 /监察委员会$|民大/.test(deptName)) {
          /* 监察委员会主任由纪委书记兼、民大主任由书记兼：
           * 正职即分管领导，不另列同一人。 */
          return null;
        }
        if (role) {
          var found = teamByRole(role);
          if (found) return rel(found, '分管领导');
          unit = prefix + '委员会';
        } else {
          var govDeps = (team || []).filter(function (m) {
            return m.govMember && m.role !== 'head' && m.role !== 'premier' &&
              (m.lines || []).indexOf(playerLine) >= 0;
          });
          if (govDeps.length) {
            var gp = teamByRole(govDeps[0].role);
            if (gp) return rel(gp, '分管领导');
          }
          t = BT[2];
          unit = prefix + (band === 'central' ? '政务院' : '人民政府');
        }
        return rel(person('supervisor:' + band + ':' + (role || playerLine),
          genName('supervisor|' + band + '|' + (role || playerLine)),
          t, unit, 'gov', 85, 'team', {}), '分管领导');
      }
      function managedChiefs() {
        var out = [], seenId = {};
        managedUnits.forEach(function (u) {
          if (ownUnit && u.id === ownUnit.id) return;
          /* 本单位本身不算分管部门（政法委书记分管公安/法院/
           * 检察/司法，不含政法委员会自己）。 */
          if (u.name === deptName || title.indexOf(u.name) >= 0 ||
              deptName.indexOf(u.name) >= 0 ||
              title.indexOf(u.name.replace(/委员会$/, '委')) >= 0) return;
          if (u.chief && !seenId[u.chief.id]) {
            seenId[u.chief.id] = 1;
            out.push(rel(u.chief, '分管部门'));
          }
        });
        /* 政法委书记分管公安、法院、检察、司法四正职（法院/检察
         * 不在条线分工表内，按系统班子正职补齐）。 */
        if (playerRole === 'deputySec' || playerRole === 'polaff' ||
            playerLine === 'polaff' || /政法委/.test(title)) {
          ['court', 'proc'].forEach(function (k) {
            var headP = sysTeamOf(k)[0];
            if (headP && !seenId[headP.id]) {
              seenId[headP.id] = 1;
              out.push(rel(headP, '分管部门'));
            }
          });
        }
        return out;
      }
      function dedupe(list) {
        var seenId = {}, out = [];
        list.forEach(function (p) {
          if (!p) return;
          var k = p.isPlayer ? 'player' : p.id;
          if (seenId[k]) return;
          seenId[k] = 1; out.push(p);
        });
        return out;
      }
      function section(name, people) {
        people = dedupe(people);
        if (people.length) seatSections.push({ title: name, people: people });
      }
      /* 机构数据里的真实处/科名（构造本级以下单位名用）。 */
      function institutionSubNames(level) {
        var data = ST.cfg && ST.cfg.institutionData &&
          ST.cfg.institutionData.units;
        var byLine = data && data[band] && data[band][playerLine];
        if (!byLine) return [];
        var topKeys = Object.keys(byLine);
        var topKey = topKeys.filter(function (k) {
          return innerUnits[0] && innerUnits[0].name === k;
        })[0] || topKeys[0];
        var mid = byLine[topKey];
        if (Array.isArray(mid)) return mid;
        if (!mid || typeof mid !== 'object') return [];
        if (level === 1 && band === 'central') return Object.keys(mid);
        var firstMid = mid[Object.keys(mid)[0]];
        if (Array.isArray(firstMid)) return firstMid;
        return [];
      }

      if (isStaff) {
        var su = staffUnit || innerUnits[0];
        var staffPeople = [];
        if (su) {
          staffPeople.push(rel(su.chief, '直属领导'));
          su.deputies.forEach(function (p) {
            staffPeople.push(rel(p, '直属领导'));
          });
        }
        staffPeople.push(selfP(staffUnitName));
        colleagues.forEach(function (p) {
          var c = rel(p, '同事'); c.unit = staffUnitName;
          staffPeople.push(c);
        });
        section(band === 'county' ? '所在股'
          : territorial ? '所在办公室' : '所在科', staffPeople);
        return;
      }

      if (isInner) {
        var titleBase = title.replace(/^副/, '');
        var topUnit = innerUnits[0] || null;
        var level = 0;
        if (band === 'province' && titleBase === '科长') level = 1;
        else if (band === 'central' && titleBase === '处长') level = 1;
        else if (band === 'central' && titleBase === '科长') level = 2;
        var ownInner = topUnit, parentDeputy = null;
        if (level === 0) {
          parentDeputy = ownUnit && ownUnit.deputies[0]
            ? rel(ownUnit.deputies[0], '分管领导') : null;
        } else {
          var chain = band === 'central'
            ? [orgChain.mid, orgChain.sec, orgChain.sub].slice(0, level + 1)
            : [orgChain.mid, orgChain.sec];
          var unitName = chain.filter(Boolean).join('');
          if (!unitName || chain.filter(Boolean).length < level + 1) {
            var subs = institutionSubNames(level);
            unitName = (topUnit ? topUnit.name : deptName) +
              (subs[0] || (level === 1 && band === 'central' ? '业务处'
                : '业务科'));
          }
          var q = 3, deps = [];
          for (var di = 0; di < q; di++)
            deps.push(person('inner2:' + unitName + ':dep' + di,
              genName('inner2|' + unitName + '|dep' + di),
              '副' + titleBase, unitName,
              ownUnit ? ownUnit.system : 'gov', 40, 'deputy', {}));
          ownInner = finishUnit({ id: 'inner2:' + unitName, name: unitName,
            system: ownUnit ? ownUnit.system : 'gov', lineId: null,
            inner: true, quota: q,
            chief: person('inner2:' + unitName + ':chief',
              genName('inner2|' + unitName + '|chief'), titleBase, unitName,
              ownUnit ? ownUnit.system : 'gov', 50, 'chief', {}),
            deputies: deps });
          if (level === 1) {
            parentDeputy = topUnit && topUnit.deputies[0]
              ? rel(topUnit.deputies[0], '分管领导') : null;
          } else {
            parentDeputy = rel(person('inner2:' + unitName + ':parentDep',
              genName('inner2|' + unitName + '|parentDep'), '副处长',
              [orgChain.mid, orgChain.sec].filter(Boolean).join('') ||
                (topUnit ? topUnit.name : deptName),
              ownUnit ? ownUnit.system : 'gov', 45, 'deputy', {}),
              '分管领导');
          }
        }
        if (!ownInner) return;
        /* 老干部机构正职由组织部副职兼任（县常务副部长兼股长、
         * 中央副部长兼局长）：正职即分管领导，不另列两个人。 */
        var concurrentOldCadre = /老干部/.test(ownInner.name) && level === 0;
        var chiefP = rel(ownInner.chief, '正职');
        if (concurrentOldCadre) {
          chiefP.title = band === 'central' ? '副部长，兼老干部局局长'
            : band === 'county' ? '常务副部长，兼老干部股股长'
            : chiefP.title;
          chiefP.unit = deptName;
          chiefP.relLabel = '分管领导兼正职';
          parentDeputy = null;
        }
        var depPeople = ownInner.deputies.map(function (p) {
          var c = rel(p, '同级副职');
          if (c.title !== '副' + titleBase) c.title = '副' + titleBase;
          c.unit = ownInner.name;
          return c;
        });
        /* 老干部机构副职不止一人（县级股配比一副会把其他副局长
         * 挤没）：补足到其他副职 2 人。 */
        if (concurrentOldCadre && isInnerDeputy) {
          while (depPeople.length < 3) {
            depPeople.push(rel(person(
              'inner2:' + ownInner.name + ':depX' + depPeople.length,
              genName('inner2|' + ownInner.name + '|depX' + depPeople.length),
              '副' + titleBase, ownInner.name,
              ownUnit ? ownUnit.system : 'gov', 40, 'deputy', {}),
              '同级副职'));
          }
        }
        var innerPeople = [];
        if (parentDeputy) innerPeople.push(parentDeputy);
        if (isInnerDeputy) {
          innerPeople.push(chiefP);
          /* 本人占一个副职席位，其余才是其他副职。 */
          innerPeople = innerPeople.concat(depPeople.slice(1));
          innerPeople.push(selfP(ownInner.name));
        } else {
          innerPeople.push(selfP(ownInner.name));
          innerPeople = innerPeople.concat(depPeople);
        }
        section('所在' + (titleBase.replace(/长$/, '') || '单位'),
          innerPeople);
        if (isInnerDeputy) {
          var subs2 = [];
          if (titleBase === '科长' || titleBase === '股长' ||
              (territorial && titleBase === '主任') ||
              (concurrentOldCadre && band !== 'central' &&
               band !== 'province')) {
            colleagues.slice(0, 3).forEach(function (p) {
              var c = rel(p, '分管下属'); c.unit = ownInner.name;
              subs2.push(c);
            });
          } else {
            var subTitle = titleBase === '处长' ? '科长' : '处长';
            var subNames = institutionSubNames(level + 1);
            for (var si2 = 0; si2 < 3; si2++) {
              var subUnit = ownInner.name + (subNames[si2] ||
                ((subTitle === '科长' ? '业务' : '业务') +
                 ['一', '二', '三'][si2] +
                 (subTitle === '科长' ? '科' : '处')));
              subs2.push(rel(person('inner2:' + subUnit + ':chief',
                genName('inner2|' + subUnit + '|chief'), subTitle, subUnit,
                ownUnit ? ownUnit.system : 'gov', 40, 'chief', {}),
                '分管下属'));
            }
          }
          section('我分管的下属', subs2);
        }
        return;
      }

      if (playerRole || standing || govMember || territorial) {
        /* 班子成员（非五人）：书记 + 政府正职 + 其他常委/政府副职
         * + 分管部门正职；部门正职兼常委另列本部门副职。 */
        var committee = sysTeamOf('committee'), gov = sysTeamOf('gov');
        var people = [];
        var secretaryP = teamByRole('secretary') || teamByRole('chairman');
        var headP2 = teamByRole('head') || teamByRole('premier');
        if (secretaryP && playerRole !== 'secretary' &&
            playerRole !== 'chairman')
          people.push(rel(secretaryP, band === 'central' ? '主席' : '书记'));
        if (headP2 && playerRole !== 'head' && playerRole !== 'premier') {
          var headC = rel(headP2, band === 'central' ? '总理' : '政府正职');
          headC.unit = prefix +
            (band === 'central' ? '政务院' : '人民政府');
          people.push(headC);
        }
        if (standing || centralBureau) {
          committee.forEach(function (p) {
            if (p.isPlayer || p.role === 'secretary' || p.role === 'head' ||
                p.role === 'chairman' || p.role === 'premier') return;
            people.push(rel(p, band === 'central'
              ? (CENTRAL_FIVE.indexOf(p.role) >= 0 ? '常委' : '委员')
              : '常委'));
          });
        }
        if (govMember) {
          gov.forEach(function (p) {
            if (p.isPlayer || p.role === 'head' || p.role === 'premier')
              return;
            people.push(rel(p, '政府班子'));
          });
        }
        if (!people.some(function (p) { return p.isPlayer; }) &&
            playerMember) {
          var selfTeam = committee.concat(gov).filter(function (p) {
            return p.isPlayer;
          })[0];
          people.push(selfTeam ? rel(selfTeam, '本人') : selfP(deptName));
        }
        section(standing || centralBureau ? '常委会班子' : '政府班子',
          people);
        if (territorial) {
          var govSys2 = systems.filter(function (x) {
            return x.key === 'gov';
          })[0];
          section('我分管的办公室', (govSys2 ? govSys2.units : [])
            .filter(function (u) {
              return /(办公室|服务中心|中心)$/.test(u.name);
            }).slice(0, 3).map(function (u) {
              return rel(u.chief, '分管办公室');
            }));
        } else {
          section('我分管的部门', managedChiefs());
        }
        if (isChief && ownUnit && ownUnit.name === deptName &&
            ownUnit.chief && ownUnit.chief.title !== title &&
            !govMember && !territorial) {
          section('本部门副职', ownUnit.deputies.map(function (p) {
            return rel(p, '本部门副职');
          }));
        }
        return;
      }

      /* 部门/法检民大监察正副职：分管上级 + 正职/副职 + 下属。 */
      var organKey = /人民法院$/.test(deptName) ? 'court'
        : /人民检察院$/.test(deptName) ? 'proc'
        : /监察委员会$/.test(deptName) ? 'superv'
        : /民大/.test(deptName) ? 'npc' : null;
      var organTeam2 = organKey ? sysTeamOf(organKey) : [];
      var isOrganSeat = organTeam2.length && ownUnit &&
        systems.filter(function (x) { return x.key === organKey; })[0]
          .units.indexOf(ownUnit) < 0;
      var unitChief = isOrganSeat ? organTeam2[0]
        : ownUnit ? ownUnit.chief : null;
      var unitDeps = isOrganSeat ? organTeam2.slice(1)
        : ownUnit ? ownUnit.deputies : [];
      var deptPeople = [supervisor()];
      if (isDeputy) {
        if (unitChief) deptPeople.push(rel(unitChief, '正职'));
        unitDeps.slice(1).forEach(function (p) {
          deptPeople.push(rel(p, '同级副职'));
        });
        deptPeople.push(selfP(deptName));
      } else {
        deptPeople.push(selfP(deptName));
        unitDeps.forEach(function (p) {
          deptPeople.push(rel(p, '同级副职'));
        });
      }
      if (dispatched) deptPeople.push(rel(dispatched, dispatched.relLabel));
      section('单位班子', deptPeople);
      if (isDeputy) {
        section('我分管的科室', innerUnits.slice(0, 3).map(function (u) {
          return rel(u.chief, '分管科室');
        }));
      }
    })();

    /* 派系格局：名册正副职 + 班子，去重计数。 */
    var seen = {}, factionCounts = { '本土派': 0, '改革派': 0 };
    systems.forEach(function (sys) {
      sys.team.concat(sys.units.reduce(function (a, u) {
        return a.concat(u.chief && !u.chief.vacant ? [u.chief] : [],
          u.deputies.filter(function (p) { return !p.vacant; }));
      }, [])).forEach(function (p) {
        if (!p || p.isPlayer || seen[p.name]) return;
        seen[p.name] = 1;
        if (factionCounts[p.faction] != null) factionCounts[p.faction]++;
      });
    });
    var vacancyCount = 0;
    systems.forEach(function (sys) {
      sys.units.forEach(function (u) {
        vacancyCount += (u.chiefVacant ? 1 : 0) + u.deputyVacant;
      });
    });
    jurisdictions.forEach(function (j) { vacancyCount += j.vacantCount; });

    var view = {
      band: band, prefix: prefix, place: region.place, key: key,
      state: st, systems: systems, ownUnit: ownUnit,
      innerUnits: innerUnits, staffUnit: staffUnit, dispatched: dispatched,
      colleagues: colleagues, candidates: candidates,
      managedUnits: managedUnits, scopeUnits: scopeUnits,
      seatSections: seatSections,
      localViceMinisters: localViceMinisters,
      centralViceMinisters: centralViceMinisters,
      scopePersonIds: scopePersonIds, factionCounts: factionCounts,
      vacancyCount: vacancyCount, jurisdictions: jurisdictions,
      player: { role: playerRole, title: title, deptName: deptName,
        unit: isStaff ? staffUnitName : deptName,
        ability: indicators(s, key + '|player', {}).ability,
        favor: indicators(s, key + '|player', {}).favor,
        five: five, standing: standing, govMember: govMember,
        three: band !== 'central' &&
          (THREE_ROLES.indexOf(playerRole) >= 0 ||
           (band === 'province' && playerRole === 'linjiang')),
        authority: OR.authorityFor(band),
        centralBureau: centralBureau, centralAttendee: centralAttendee,
        viceMinister: viceMinister, initiatorScope: initiatorScope,
        centralInitiator: !five && !!initiatorScope,
        localInitiator: localInitiator, localScope: localScope,
        townCore: townCore, localRank: localRank,
        showPlace: showPlace, isStaff: isStaff, isInner: isInner,
        isInnerDeputy: isInnerDeputy, isChief: isChief, isDeputy: isDeputy,
        faction: st.playerFaction, member: playerMember },
      initiateLimit: (band === 'central' || band === 'province') ? 2 : 1,
      initiatedCount: st.initiatedKey === monthKey(s)
        ? (st.initiatedCount || 1) : 0,
      initiatedRemaining: Math.max(0,
        ((band === 'central' || band === 'province') ? 2 : 1) -
        (st.initiatedKey === monthKey(s) ? (st.initiatedCount || 1) : 0)),
      initiatedThisMonth: (st.initiatedKey === monthKey(s)
        ? (st.initiatedCount || 1) : 0) >=
        ((band === 'central' || band === 'province') ? 2 : 1),
      monthKey: monthKey(s)
    };
    view.peopleById = {};
    function indexPerson(p) { if (p && p.id) view.peopleById[p.id] = p; }
    systems.forEach(function (sys) {
      sys.team.forEach(indexPerson);
      sys.units.forEach(function (u) {
        indexPerson(u.chief); u.deputies.forEach(indexPerson);
      });
    });
    innerUnits.forEach(function (u) {
      indexPerson(u.chief); u.deputies.forEach(indexPerson);
    });
    if (ownUnit) {
      indexPerson(ownUnit.chief); ownUnit.deputies.forEach(indexPerson);
    }
    if (staffUnit) {
      indexPerson(staffUnit.chief);
      staffUnit.deputies.forEach(indexPerson);
    }
    colleagues.forEach(indexPerson);
    seatSections.forEach(function (sec) {
      sec.people.forEach(function (p) {
        if (p && !p.isPlayer) indexPerson(p);
      });
    });
    candidates.forEach(indexPerson);
    localViceMinisters.forEach(indexPerson);
    centralViceMinisters.forEach(indexPerson);
    if (dispatched) indexPerson(dispatched);
    jurisdictions.forEach(function (j) {
      j.systems.forEach(function (sys) { sys.team.forEach(indexPerson); });
    });
    return view;
  };

  /* ---- 主动人事权限（2026-12-29 wang 定版） ----
   * 三按钮：五人对自主范围（正职级及以下：部门正副职、辖区
   * 书记/政府正职、候选人）、乡镇街道核心对几办几中心正副职、
   * 部门主官对本单位内设正副职、中央分层范围内。
   * 两按钮（调换/免职）：三人小组看其他常委与政府副职（推荐
   * 上报，另加调分工）；五人看上一级副职级部门干部（推荐）；
   * 其他常委/乡镇其他委员看副职级干部（自主，提拔正职级归五人）。
   * 无按钮：组织/纪委（五人非三人）看常委、非五人看常委、
   * 书记/政府正职/专职副书记本人（上级管理）、上级任命系统。 */
  var NO_BUTTON_ROLES = ['secretary', 'head', 'chairman', 'premier', 'npcChair', 'office', 'deputySec'];
  OR.actionsFor = function (view, p) {
    if (!p || p.isPlayer || p.vacant) return [];
    var player = view.player;
    if (view.band === 'central' && player.five)
      return ['transfer', 'dismiss', 'promote'];
    if (p.slot === 'dispatched' || p.slot === 'staff') return [];
    /* 辖区：五人小组三按钮（提拔到本级班子为推荐上报）；
     * 六系统其余班子成员（含上级任命系统）只看不调。 */
    if (p.slot === 'jur-chief')
      return player.five ? ['transfer', 'dismiss', 'promote'] : [];
    if (p.slot === 'jur-team') return [];
    /* 中央：普通副国级（委员/列席）无人事权，无按钮；部长/
     * 副部长只在本人单位/分管内设范围内三按钮。 */
    if ((view.band === 'central' || player.centralBureau) && !player.five) {
      if (!player.centralInitiator) return [];
      if (p.slot !== 'chief' && p.slot !== 'deputy') return [];
      return view.scopePersonIds && view.scopePersonIds[p.id]
        ? ['transfer', 'dismiss', 'promote'] : [];
    }
    /* 乡镇/街道：核心三人（书记、镇长/主任、副书记）自主决定
     * 几办几中心正副职三按钮；看其他委员调换/免职（推荐县委
     * 审批）+调分工。其他委员看委员无按钮，对几办几中心副职
     * 只有调换/免职。纪委、派出所、执法队、村社区不在范围。 */
    if (view.band === 'town' || view.band === 'street') {
      if (p.slot === 'team') {
        if (!player.three || !p.standing ||
            NO_BUTTON_ROLES.indexOf(p.role) >= 0) return [];
        return ['transfer', 'dismiss', 'division'];
      }
      if (!p.townInnerUnit ||
          (p.slot !== 'chief' && p.slot !== 'deputy')) return [];
      if (player.townCore) return ['transfer', 'dismiss', 'promote'];
      if (player.localInitiator && p.rankLevel === '副股')
        return ['transfer', 'dismiss'];
      return [];
    }
    /* 其他常委：只发起调动副职级干部，调换/免职两按钮；
     * 提拔到正职级是五人小组权限，常委本人无按钮。 */
    if (player.localInitiator) {
      if (!player.localRank || p.rankLevel !== player.localRank[1] ||
          p.standing || p.slot === 'team') return [];
      return ['transfer', 'dismiss'];
    }
    if (player.five) {
      if (p.slot === 'team') {
        if (NO_BUTTON_ROLES.indexOf(p.role) >= 0) return [];
        /* 其他常委：只有三人小组有调换/免职（推荐上报）+调分工；
         * 组织部长、纪委书记看常委无按钮。 */
        if (p.standing)
          return player.three ? ['transfer', 'dismiss', 'division'] : [];
        /* 政府副职（非常委）：五人推荐调换/免职，无提拔、无调分工。 */
        if (p.govMember) return ['transfer', 'dismiss'];
        return [];
      }
      if (p.slot === 'chief' || p.slot === 'deputy' ||
          p.slot === 'candidate') {
        if (p.standing)
          return player.three ? ['transfer', 'dismiss', 'division'] : [];
        /* 上一级副职级部门干部：五人只能推荐调换/免职。 */
        if (p.rankLevel === player.authority.aboveRank)
          return ['transfer', 'dismiss'];
        return ['transfer', 'dismiss', 'promote'];
      }
      return [];
    }
    /* 部门主官：本单位内设正副职三按钮，单位会议表决。 */
    if (player.isChief && !player.role &&
        (p.id.indexOf('inner:') === 0)) {
      return ['transfer', 'dismiss', 'promote'];
    }
    return [];
  };

  /* 空缺岗位池：调换同级、提拔高一级。 */
  OR.vacantSlots = function (view) {
    var out = [];
    function addUnit(u) {
      if (u.chief && u.chief.vacant)
        out.push({ id: u.chief.id, unit: u.name, title: u.chief.title,
          tier: u.chief.tier, slot: 'chief', lineId: u.lineId,
          system: u.system, label: u.name + u.chief.title + '（正职空缺）' });
      u.deputies.forEach(function (p) {
        if (p.vacant) out.push({ id: p.id, unit: u.name, title: p.title,
          tier: p.tier, slot: 'deputy', lineId: u.lineId,
          system: u.system, label: u.name + p.title + '（副职空缺）' });
      });
    }
    if (view.player.five || view.band === 'town' || view.band === 'street') {
      view.systems.forEach(function (sys) {
        sys.units.forEach(function (u) {
          if ((view.band === 'town' || view.band === 'street') &&
              !/(办公室|服务中心|中心)$/.test(u.name)) return;
          addUnit(u);
        });
      });
    }
    if (view.player.five) {
      /* 辖区书记/政府正职空缺进同一空缺池（调换/提拔落点）。 */
      (view.jurisdictions || []).forEach(function (j) {
        [j.secretary, j.head].forEach(function (p) {
          if (p && p.vacant) out.push({ id: p.id, unit: j.name,
            title: p.title, tier: p.tier, slot: 'jur-chief',
            lineId: null, system: p.system, jurId: j.id,
            jurBand: j.type,
            label: j.name + p.title + '（正职空缺）' });
        });
      });
      /* 本级班子空缺（免职/调动后出现）同池。 */
      view.systems.forEach(function (sys) {
        sys.team.forEach(function (p) {
          if (p.vacant) out.push({ id: p.id, unit: p.unit,
            title: p.title, tier: p.tier, slot: 'team', lineId: null,
            system: sys.key,
            label: p.unit + p.title + '（副职空缺）' });
        });
      });
    }
    if (view.player.townCore) {
      /* 乡镇街道委员空缺（核心三人推荐调换落点）。 */
      view.systems.forEach(function (sys) {
        sys.team.forEach(function (pp) {
          if (pp.vacant && pp.standing &&
              NO_BUTTON_ROLES.indexOf(pp.role) < 0)
            out.push({ id: pp.id, unit: pp.unit, title: pp.title,
              tier: pp.tier, slot: 'team', lineId: null,
              system: sys.key, label: pp.unit + pp.title + '（委员空缺）' });
        });
      });
    }
    if (view.player.localInitiator) {
      /* 副职级空缺（调换落点；其他常委无提拔，正职级空缺不进其落点）。 */
      view.systems.forEach(function (sys) {
        sys.units.forEach(function (u) {
          if ((view.band === 'town' || view.band === 'street')
              ? /(办公室|服务中心|中心)$/.test(u.name) : !u.inner)
            addUnit(u);
        });
        sys.team.forEach(function (pp) {
          if (pp.vacant && pp.rankLevel === view.player.localRank[1])
            out.push({ id: pp.id, unit: pp.unit, title: pp.title,
              tier: pp.tier, slot: 'team', lineId: null,
              system: sys.key, label: pp.unit + pp.title + '（副职空缺）' });
        });
      });
    }
    if (view.player.centralInitiator) {
      (view.scopeUnits || []).forEach(addUnit);
      if (view.player.centralBureau)
        (view.localViceMinisters || []).forEach(function (pp) {
          if (pp.vacant) out.push({ id: pp.id, unit: pp.unit,
            title: pp.title, tier: pp.tier, slot: 'deputy',
            lineId: null, system: pp.system,
            label: pp.unit + pp.title + '（副职空缺）' });
        });
    }
    if (view.band !== 'central' && view.player.isChief && !view.player.role) {
      view.innerUnits.forEach(addUnit);
      if (view.ownUnit) addUnit(view.ownUnit);
    }
    var seen = {};
    return out.filter(function (x) {
      if (seen[x.id]) return false;
      seen[x.id] = 1; return true;
    });
  };
  /* 任满待调整岗：现任任满，调换/提拔可落（表决通过后现任进
   * 候选池待安排）。只进 targetsFor，不进 vacantSlots 空缺池，
   * 免得空缺事项把任满岗当真空缺提名。 */
  OR.termFullTargets = function (view) {
    if (!view.player.five && !view.player.townCore) return [];
    var out = [];
    function add(p, unit, jurBand) {
      if (!p || !p.termFull || p.vacant || p.isPlayer) return;
      out.push({ id: p.id, unit: unit, title: p.title, tier: p.tier,
        slot: p.slot, lineId: null, system: p.system,
        jurId: p.jurId || null, jurBand: jurBand || null, termFull: true,
        label: unit + p.title + '（任满待调整）',
        incumbent: { name: p.name, ability: p.ability, favor: p.favor,
          faction: p.faction, origin: p.origin, tier: p.tier,
          slot: p.slot } });
    }
    (view.jurisdictions || []).forEach(function (j) {
      add(j.secretary, j.name, j.type);
      add(j.head, j.name, j.type);
    });
    view.systems.forEach(function (sys) {
      sys.team.forEach(function (p) { add(p, p.unit, null); });
    });
    return out;
  };
  OR.targetsFor = function (view, p, action) {
    if (action === 'dismiss') return [];
    if (action === 'division') {
      /* 调分工落点：与另一名其他常委互换分工（不含三人小组本人）。 */
      var out = [], seen = {};
      view.systems.forEach(function (sys) {
        sys.team.forEach(function (pp) {
          if (!pp.standing || !pp.role || pp.isPlayer || pp.vacant ||
              pp.id === p.id || seen[pp.id] ||
              NO_BUTTON_ROLES.indexOf(pp.role) >= 0) return;
          seen[pp.id] = 1;
          out.push({ id: pp.id, unit: pp.unit, title: pp.title,
            tier: pp.tier, slot: 'team', role: pp.role, name: pp.name,
            portfolio: pp.portfolio || '',
            label: '与' + pp.title + pp.name + '互换分工' +
              (pp.portfolio ? '（' + pp.portfolio + '）' : '') });
        });
      });
      return out;
    }
    return OR.vacantSlots(view).concat(OR.termFullTargets(view))
      .filter(function (t) {
        if (t.id === p.id) return false;
        if (action === 'transfer')
          return t.tier === p.tier ||
            (p.slot === 'team' && t.slot === 'team' && t.tier >= 85);
        /* 提拔：高一级自主落点；正职级干部提拔到本级班子副职/
         * 常委（tier85/90）是推荐上报落点，副职级不许跳级进班子。 */
        return (t.tier > p.tier && t.tier <= p.tier + 15) ||
          (view.player.five && p.tier >= 70 && t.slot === 'team' &&
           t.tier >= 85);
      }).map(function (t) {
        var c = {};
        Object.keys(t).forEach(function (k) { c[k] = t[k]; });
        c.recommend = OR.isRecommend(view, p, action, t);
        if (c.recommend && c.label.indexOf('推荐上报') < 0)
          c.label += '（推荐上报' +
            OR.authorityFor(view.band).superior + '审批）';
        return c;
      });
  };

  var ACTION_NAME = { transfer: '调换', dismiss: '免职', promote: '提拔',
    division: '调整分工' };
  OR.ACTION_NAME = ACTION_NAME;

  /* 发起主动人事：生成会议事项（会议里多一个事项）；中央/省级
   * 每人每月两次且不占会议名额，市/县/乡镇/街道每月一次。
   * 表决在事件页会议里走既有姿态，afterOrgMeeting 写回图谱。 */
  OR.initiate = function (s, personId, action, targetId) {
    var view = OR.build(s);
    var p = view.peopleById[personId];
    if (!p) return { ok: false, msg: '这个人不在当前名册里。' };
    if (OR.actionsFor(view, p).indexOf(action) < 0)
      return { ok: false, msg: '这个人不在你的调动权限内。' };
    if (view.initiatedRemaining <= 0)
      return { ok: false, msg: '本月主动发起人事已达上限（每月' +
        view.initiateLimit + '次）。' };
    var target = null;
    if (action !== 'dismiss') {
      target = OR.targetsFor(view, p, action).filter(function (t) {
        return t.id === targetId;
      })[0] || null;
      if (!target) return { ok: false,
        msg: action === 'transfer' ? '没有同级空缺岗位可调换。'
          : action === 'division' ? '没有可互换分工的其他常委。'
          : '没有高一级空缺岗位可提拔。' };
    }
    var core = coreOf(s);
    var profile = core.seatProfile || {};
    var unitMeeting = !view.player.five && !view.player.centralInitiator &&
      !view.player.localInitiator && !view.player.townCore;
    var meetingName = unitMeeting
      ? (/部长$/.test(view.player.title) ? '部务会'
        : /厅长$/.test(view.player.title) ? '厅长办公会'
        : /院长$/.test(view.player.title) ? '院长办公会'
        : /主任$/.test(view.player.title) ? '主任办公会' : '局长办公会')
      : view.band === 'town' ? '镇委会会议'
      : view.band === 'street' ? '街道工委会议'
      : (view.band === 'central' || view.player.centralInitiator)
        ? '政议局常委会会议'
      : (view.band === 'county' ? '县委' : view.band === 'city' ? '市委' : '省委') +
        '常委会会议';
    var fromPost = p.slot === 'candidate'
      ? p.level + '候选人（现任' + p.current + '）'
      : p.unit + p.title;
    var recommend = OR.isRecommend(view, p, action, target);
    var superior = view.player.authority.superior;
    var toPost = action === 'division' ? null
      : target ? target.unit + target.title : null;
    var topicTitle = action === 'division'
      ? '调整常委分工：' + p.name + '与' + target.title + target.name +
        '互换分工'
      : (recommend ? '推荐' : '') + ACTION_NAME[action] + p.name +
        (toPost ? '任' + toPost : '');
    var body = '你主动发起人事议题：' + p.name + '，现为' + fromPost +
      (p.portfolio ? '，分工：' + p.portfolio : '') +
      '，能力' + p.ability + '，好感度' + p.favor + '，' + p.faction + '。' +
      (action === 'division'
        ? '拟与' + target.title + target.name + '互换分工' +
          (target.portfolio ? '（对方分工：' + target.portfolio + '）' : '') +
          '，常委分工调整是三人小组本级权限。'
        : action === 'dismiss'
        ? '拟' + (recommend ? '推荐' + superior + '免去其现职'
            : '免去其现职') + '，岗位空出后另行考察补缺。'
        : '拟' + (recommend ? '推荐' : '') + ACTION_NAME[action] + '到' +
          toPost + (target.termFull ? '，该岗位现任任满待调整。'
            : '，该岗位现为空缺。')) +
      (recommend
        ? '这已超出本级自主决定范围（' + view.player.authority.ceilRank +
          '及以下）：议题挂' + meetingName + '表决的是推荐意见，通过后' +
          '报' + superior + '审批，批复前不生效，未批则维持原状。'
        : '议题挂' + meetingName + '表决，通过才生效，未过则维持原状。');
    var orgSpec = {
      seq: (core.org.seq = (core.org.seq || 0) + 1),
      tier: view.player.five || view.player.centralInitiator ||
          view.player.localInitiator || view.player.townCore
        ? 'chief' : 'dept-chief',
      initiatorTier: view.player.five || view.player.townCore ? 'standing'
        : view.player.localInitiator ? 'standing-deputy-rank'
        : view.player.centralBureau ? 'bureau'
        : view.player.centralAttendee ? 'attendee'
        : view.player.viceMinister ? 'vice-minister' : 'local',
      action: action, rosterKey: view.key,
      recommend: recommend, superior: superior,
      ceilRank: view.player.authority.ceilRank,
      aboveRank: view.player.authority.aboveRank,
      targetRole: target && target.role ? target.role : null,
      targetName: target && target.name ? target.name : null,
      targetPortfolio: target && target.portfolio ? target.portfolio : null,
      person: { id: p.id, name: p.name, title: p.title, unit: p.unit,
        tier: p.tier, slot: p.slot, role: p.role || null,
        ability: p.ability, favor: p.favor, faction: p.faction,
        origin: p.origin, pool: p.pool || null, level: p.level || null,
        current: p.current || null },
      fromSlot: p.slot === 'candidate' ? null : p.id,
      toSlot: target ? target.id : null,
      targetIncumbent: target && target.incumbent ? target.incumbent : null,
      vacancy: { post: toPost || fromPost,
        dept: target ? target.unit : p.unit,
        title: target ? target.title : p.title,
        lineId: target ? target.lineId : p.lineId,
        band: target && target.jurBand ? target.jurBand : view.band,
        place: target && target.jurId ? target.unit : view.place },
      candidates: [{ id: p.id, name: p.name, origin: p.origin,
        current: p.current || fromPost, fit: p.ability,
        integrityRisk: 8 }],
      createdMonth: Math.max(1, core.month || 1),
      initiatedBy: view.player.role || view.player.title
    };
    var options = [
      { label: '会前逐个沟通，吸收意见后上会', strategy: 'robust',
        orgCandidateId: p.id,
        effects: { perf: 84, perfWeight: 0.3, trust: 1, team: 1, rep: 0, risk: -1 } },
      { label: '不沟通，直接上会表决', strategy: 'aggressive',
        orgCandidateId: p.id,
        effects: { perf: 74, perfWeight: 0.3, trust: 1, team: -2, rep: 0, risk: 2 } },
      { label: '先专题协调，缩小争议再上会', strategy: 'harmonious',
        orgCandidateId: p.id,
        effects: { perf: 80, perfWeight: 0.3, trust: 0, team: 2, rep: 0, risk: -1 } },
      { label: '暂缓上会，材料补齐再议', strategy: 'delay',
        orgCandidateId: null,
        effects: { perf: 54, perfWeight: 0.3, trust: -1, team: 0, rep: 0, risk: 2 } }
    ];
    if (!MC || !MC.createMatter)
      return { ok: false, msg: '会议事项生成不可用。' };
    if (!unitMeeting && MC.ensureTeam) MC.ensureTeam(core, profile);
    var matter = MC.createMatter(core, {
      seedId: 'org-active-' + orgSpec.seq + '-' + view.monthKey,
      title: meetingName + '：' + topicTitle,
      body: body,
      source: 'team-meeting', identityClass: unitMeeting ? 'line' : 'team',
      kind: 'matter', status: 'active', weight: 2, urgency: 90, impact: 78,
      seatProfileId: profile.id || null,
      seat: { line: profile.line, band: view.band,
        kind: profile.kind || 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'org-meeting',
      deadlineMonth: Math.max(1, core.month || 1) + 1,
      inboxMonth: Math.max(1, core.month || 1),
      createdMonth: Math.max(1, core.month || 1),
      place: view.place || null,
      actors: [{ role: 'org-dept', name: '组织部' }],
      context: { object: topicTitle, opponent: '组织部',
        resource: '会议议程', sticking: '人事调整酝酿未统一',
        deadlineText: '本月内', decisionObject: '表决是否通过' },
      team: { kind: 'meeting', memberRole: unitMeeting ? null : 'org' },
      meeting: { name: meetingName, unit: unitMeeting,
        quotaExempt: view.band === 'central' || view.band === 'province',
        topic: { key: 'org-active-' + orgSpec.seq, title: topicTitle,
          domain: 'personnel', meeting: unitMeeting ? 'unit' : 'party',
          risk: 58, quality: (p.ability - 65) / 35,
          proposerRole: unitMeeting ? null : 'org' },
        result: null, votes: null, proposer: null },
      org: orgSpec, options: options
    });
    view.state.initiatedCount = view.initiatedCount + 1;
    view.state.initiatedKey = view.monthKey;
    core.org.log = core.org.log || [];
    core.org.log.push({ month: Math.max(1, core.month || 1),
      post: toPost || fromPost, name: p.name,
      outcome: '主动发起' + topicTitle + '，挂' + meetingName + '表决' });
    return { ok: true, matter: matter, recommend: recommend,
      msg: '会议多一个事项：' + topicTitle + '，挂' + meetingName +
        (recommend ? '表决推荐意见，通过后报' + superior + '审批。'
          : '表决。') + '本月还可发起' +
        Math.max(0, view.initiatedRemaining - 1) + '次。' };
  };

  /* 表决后写回（matter-org afterOrgMeeting 分支调用）。 */
  OR.applyAction = function (core, matter, outcome) {
    var spec = matter.org;
    var p = spec.person;
    core.org = core.org || {};
    core.org.rosterByKey = core.org.rosterByKey || {};
    var st = core.org.rosterByKey[spec.rosterKey];
    if (!st) return null;
    st.overrides = st.overrides || {};
    st.vacant = st.vacant || {};
    st.termFull = st.termFull || {};
    var month = Math.max(1, core.month || 1);
    if (outcome !== 'adopted' && outcome !== 'modified') {
      /* 未过：维持原状，好感受损。班子成员走 relation 真源，
       * 其余落 override（person() 对班子忽略 override favor）。 */
      if (p.slot === 'team' && p.role && MC && MC.adjustRelation) {
        MC.adjustRelation(core, p.role, -8,
          '主动' + ACTION_NAME[spec.action] + '表决未过', matter);
      } else if (spec.fromSlot) {
        var ov0 = st.overrides[spec.fromSlot] || {};
        ov0.name = p.name; ov0.ability = p.ability;
        ov0.favor = Math.max(0, p.favor - 8);
        ov0.faction = p.faction; ov0.origin = p.origin;
        st.overrides[spec.fromSlot] = ov0;
      } else if (p.slot === 'candidate') {
        OR.adjustFavor(core, spec.rosterKey, p, -8,
          '主动' + ACTION_NAME[spec.action] + '表决未过', matter);
      }
      core.org.log.push({ month: month, post: spec.vacancy.post,
        name: p.name, outcome: '主动' + ACTION_NAME[spec.action] +
          '表决未过，维持原状' });
      matter.org.outcome = outcome;
      matter.org.appointedName = null;
      return null;
    }
    /* 推荐上报：本级表决通过只是推荐意见，不生效；报上级审批，
     * 一到两个月后批复（decideRecommend），批了才走下面写回。 */
    if (spec.recommend && !spec.approved) {
      var due = month + (hash('orgRecommend|' + spec.seq) < 0.5 ? 1 : 2);
      spec.recommendMonth = month; spec.approvalDueMonth = due;
      if (MC && MC.scheduleConsequence)
        MC.scheduleConsequence(core, { originMatterId: matter.id,
          kind: 'org-recommend-approval', dueMonth: due,
          payload: { orgRecommend: { matterId: matter.id } } });
      core.org.log.push({ month: month, post: spec.vacancy.post,
        name: p.name, outcome: '推荐意见表决通过，已报' +
          (spec.superior || '上级') + '审批，批复前不生效' });
      matter.org.outcome = 'recommended';
      matter.org.appointedName = null;
      return { name: p.name, recommended: true, superior: spec.superior,
        dueMonth: due };
    }
    if (spec.action === 'division') {
      /* 调分工：与目标常委互换分工/条线/口块，写回 core.team
       * 真源，一方名册 portfolio 随之变；关系各扣一点。 */
      var members = core.team && core.team.members || [];
      var a = members.filter(function (m) { return m.role === p.role; })[0];
      var b = members.filter(function (m) {
        return m.role === spec.targetRole; })[0];
      if (a && b) {
        ['portfolio', 'lines', 'portfolioBlocks'].forEach(function (k) {
          var tmp = a[k]; a[k] = b[k]; b[k] = tmp;
        });
        a.portfolioAdjustedMonth = month;
        b.portfolioAdjustedMonth = month;
      }
      [spec.fromSlot, spec.toSlot].forEach(function (slotId) {
        if (!slotId) return;
        var ov = st.overrides[slotId] || {};
        ov.note = '分工已调整（' + month + '月）';
        st.overrides[slotId] = ov;
      });
      if (MC && MC.adjustRelation) {
        MC.adjustRelation(core, p.role, -2, '常委分工调整', matter);
        if (spec.targetRole)
          MC.adjustRelation(core, spec.targetRole, -2,
            '常委分工调整', matter);
      }
      core.org.log.push({ month: month, post: spec.vacancy.post,
        name: p.name, outcome: '分工调整表决通过，与' +
          (spec.targetName || '其他常委') + '互换分工' });
      matter.org.outcome = 'division-adjusted';
      matter.org.appointedName = p.name;
      return { name: p.name, division: true };
    }
    var favorAfter = Math.min(100, p.favor +
      (spec.action === 'promote' ? 6 : spec.action === 'transfer' ? 2 : 0));
    if (spec.action === 'dismiss') {
      if (spec.fromSlot) {
        st.vacant[spec.fromSlot] = true;
        delete st.overrides[spec.fromSlot];
        delete st.termFull[spec.fromSlot];
      }
      if (p.slot === 'candidate') {
        st.candidates = (st.candidates || []).filter(function (c) {
          return c.id !== p.id;
        });
      } else if (p.slot === 'chief' || p.slot === 'deputy' ||
                 p.slot === 'jur-chief') {
        /* 免职去向：降档进本地候选池待安排，不凭空消失。 */
        st.candidates = st.candidates || [];
        st.candidates.push({ id: 'cand:dismissed:' + spec.seq,
          name: p.name, pool: 'local',
          level: p.slot === 'chief' ? '副职档' : '内设档',
          tier: p.tier - 10, current: '免职待安排',
          ability: p.ability, favor: Math.max(10, p.favor - 15),
          faction: p.faction, origin: p.origin });
      }
    } else {
      /* 调换/提拔：人到目标空缺，原岗位空出（班子兼任调换不空原席）。 */
      st.overrides[spec.toSlot] = { name: p.name, ability: p.ability,
        favor: favorAfter, faction: p.faction, origin: p.origin,
        note: '现任 · ' + ACTION_NAME[spec.action] + '到任' };
      delete st.vacant[spec.toSlot];
      delete st.termFull[spec.toSlot];
      /* 任满岗现任交接后进候选池待安排，不凭空消失。 */
      if (spec.targetIncumbent && spec.targetIncumbent.name !== p.name) {
        var inc = spec.targetIncumbent;
        st.candidates = st.candidates || [];
        st.candidates.push({ id: 'cand:termfull:' + spec.seq,
          name: inc.name, pool: 'local', level: '待安排档',
          tier: Math.max(40, (inc.tier || 70) - 10),
          current: '任满交接待安排', ability: inc.ability,
          favor: Math.max(10, (inc.favor || 50) - 5),
          faction: inc.faction, origin: inc.origin });
      }
      if (p.slot === 'candidate') {
        st.candidates = (st.candidates || []).filter(function (c) {
          return c.id !== p.id;
        });
      } else if (spec.fromSlot && p.slot !== 'team') {
        st.vacant[spec.fromSlot] = true;
        delete st.overrides[spec.fromSlot];
        delete st.termFull[spec.fromSlot];
      }
    }
    var appt = { id: 'appt-active-' + spec.seq, post: spec.vacancy.post,
      dept: spec.vacancy.dept, title: spec.vacancy.title,
      lineId: spec.vacancy.lineId, band: spec.vacancy.band,
      place: spec.vacancy.place, name: p.name, origin: p.origin,
      from: p.unit + p.title, month: month,
      via: spec.recommend ? '本级推荐，' + (spec.superior || '上级') +
        '批复同意' : '主动' + ACTION_NAME[spec.action] + '，会议表决通过',
      fit: p.ability, integrityRisk: 8, verified: false,
      action: spec.action };
    core.org.appointments = core.org.appointments || [];
    core.org.appointments.push(appt);
    if (spec.action !== 'dismiss' && MC && MC.scheduleConsequence)
      MC.scheduleConsequence(core, { originMatterId: matter.id,
        kind: 'org-appointment-verify', dueMonth: month + 6,
        payload: { orgVerify: { appointmentId: appt.id } } });
    core.org.log.push({ month: month, post: spec.vacancy.post,
      name: p.name, outcome: (spec.recommend
        ? (spec.superior || '上级') + '批复同意推荐'
        : '主动' + ACTION_NAME[spec.action] + '表决通过') +
        (spec.action === 'dismiss' ? '，岗位空出' : '，到任') });
    matter.org.outcome = spec.action === 'dismiss' ? 'dismissed' : 'appointed';
    matter.org.appointedName = p.name;
    return appt;
  };

  /* 上级批复推荐（后果到期调用）：批复率随人选能力与本级
   * 推荐成色，确定性哈希同局可复现；批了才真正调动/免职/提拔，
   * 未批维持原状、好感受损。 */
  OR.decideRecommend = function (core, matterId) {
    var matter = MC && MC.findMatter ? MC.findMatter(core, matterId) : null;
    if (!matter || !matter.org || !matter.org.recommend ||
        matter.org.approved || matter.org.outcome !== 'recommended')
      return null;
    var spec = matter.org, p = spec.person;
    var month = Math.max(1, core.month || 1);
    var chance = Math.max(0.45, Math.min(0.9,
      0.55 + ((p.ability || 65) - 65) / 100));
    var approved = hash((core.seed || 0) + '|orgRecommend|' + spec.seq) <
      chance;
    core.org = core.org || {}; core.org.log = core.org.log || [];
    core.resultLog = core.resultLog || [];
    if (!approved) {
      spec.outcome = 'recommend-rejected';
      matter.org.outcome = 'recommend-rejected';
      if (p.slot === 'team' && p.role && MC.adjustRelation)
        MC.adjustRelation(core, p.role, -5,
          '推荐未获' + (spec.superior || '上级') + '批复', matter);
      core.org.log.push({ month: month, post: spec.vacancy.post,
        name: p.name, outcome: (spec.superior || '上级') +
          '未批复推荐，维持原状' });
      core.resultLog.push({ month: month, matterId: matter.id,
        seedId: matter.seedId, title: matter.title,
        outcome: 'org-recommend-rejected',
        label: (spec.superior || '上级') + '未批复：' + p.name + '维持原职',
        detail: '本级推荐意见未获批复，人事维持原状。' });
      return { approved: false, name: p.name };
    }
    spec.approved = true; spec.approvedMonth = month;
    var appt = OR.applyAction(core, matter, 'adopted');
    core.resultLog.push({ month: month, matterId: matter.id,
      seedId: matter.seedId, title: matter.title,
      outcome: 'org-recommend-approved',
      label: (spec.superior || '上级') + '批复同意：' +
        (spec.action === 'dismiss' ? p.name + '免职，' +
          spec.vacancy.post + '空出' : p.name + '任' + spec.vacancy.post),
      detail: '本级推荐经上级批复同意，现已生效。' });
    return { approved: true, name: p.name, appointment: appt };
  };

  /* ---- 事件联动写回（2026-12-29 人物/辖区/考核联动审计） ----
   * 场景事件里具名的真人（班子/部门正副职/内设/候选人）定案后
   * 好感真写回名册：班子走 core.team relation（面板 favor=
   * 52+relation 同源），候选人写 st.candidates，其余写 override
   * （保留姓名/能力/派系快照，基数取当前 override 优先于事件
   * 生成时快照，防跨月旧件覆盖新账）。personRef 至少带
   * {id,name,slot,role,favor,ability,faction,origin}。 */
  OR.adjustFavor = function (core, rosterKey, personRef, delta,
      reason, matter) {
    if (!core || !personRef || !personRef.id || !delta) return null;
    var month = Math.max(1, core.month || 1);
    if (personRef.slot === 'team' && personRef.role &&
        MC && MC.adjustRelation) {
      var m = MC.adjustRelation(core, personRef.role, delta,
        reason || '', matter || null);
      return m ? { id: personRef.id, name: m.name,
        favor: Math.max(5, Math.min(98, Math.round(52 + m.relation))),
        delta: delta } : null;
    }
    core.org = core.org || {};
    core.org.rosterByKey = core.org.rosterByKey || {};
    var st = rosterKey ? core.org.rosterByKey[rosterKey] : null;
    if (!st) {
      var keys = Object.keys(core.org.rosterByKey);
      if (keys.length === 1) st = core.org.rosterByKey[keys[0]];
    }
    if (!st) return null;
    st.overrides = st.overrides || {};
    var before, after;
    if (personRef.slot === 'candidate' ||
        /^cand[:\-]/.test(personRef.id)) {
      var cand = (st.candidates || []).filter(function (c) {
        return c.id === personRef.id;
      })[0];
      if (!cand) return null;
      before = typeof cand.favor === 'number' ? cand.favor : 50;
      after = Math.max(0, Math.min(100, Math.round(before + delta)));
      cand.favor = after;
    } else {
      var ov = st.overrides[personRef.id] || {};
      before = typeof ov.favor === 'number' ? ov.favor
        : typeof personRef.favor === 'number' ? personRef.favor : 50;
      after = Math.max(0, Math.min(100, Math.round(before + delta)));
      ov.name = personRef.name || ov.name;
      if (typeof personRef.ability === 'number')
        ov.ability = personRef.ability;
      if (personRef.faction) ov.faction = personRef.faction;
      if (personRef.origin) ov.origin = personRef.origin;
      ov.favor = after;
      st.overrides[personRef.id] = ov;
    }
    st.favorLog = st.favorLog || [];
    st.favorLog.push({ month: month, id: personRef.id,
      name: personRef.name || '', delta: after - before,
      favor: after, reason: reason || '',
      matterId: matter && matter.id || null });
    if (st.favorLog.length > 240) st.favorLog.splice(0, 60);
    return { id: personRef.id, name: personRef.name,
      favor: after, delta: after - before };
  };

  /* 辖区指标写回：事件决策调整该辖区收入增速（个百分点，
   * 累计封顶 ±3、build 时按月衰减），一方辖区卡与后续事件
   * 取值同源。 */
  OR.adjustJurisdiction = function (core, rosterKey, jurId,
      deltaGrowth, source, matter) {
    if (!core || !jurId || !deltaGrowth) return null;
    core.org = core.org || {};
    core.org.rosterByKey = core.org.rosterByKey || {};
    var st = rosterKey ? core.org.rosterByKey[rosterKey] : null;
    if (!st) {
      var keys = Object.keys(core.org.rosterByKey);
      if (keys.length === 1) st = core.org.rosterByKey[keys[0]];
    }
    if (!st) return null;
    st.jurAdjust = st.jurAdjust || {};
    var month = Math.max(1, core.month || 1);
    var cur = st.jurAdjust[jurId];
    var base = 0;
    if (cur && typeof cur.growth === 'number')
      base = cur.growth *
        Math.pow(0.85, Math.max(0, month - (cur.month || month)));
    var next = Math.max(-3, Math.min(3, base + deltaGrowth));
    st.jurAdjust[jurId] = { growth: Math.round(next * 100) / 100,
      month: month, source: source || '',
      matterId: matter && matter.id || null };
    return st.jurAdjust[jurId];
  };

  /* 空缺任命写回名册槽位（matter-org appointmentWriteback 调用）：
   * 此前任命只进 org.appointments 日志，一方名册仍显示旧人/
   * 空缺。按 vacancy.lineId+title 映射 unit 槽位（副职优先落
   * 已标空缺的 dep 槽），内设落 inner 槽（单位名对不上的内设
   * 仍记 override，build 具名三科室命中时显示）。候选人若在
   * 候选池中，任命后移出池子。返回落槽 id 或 null。 */
  OR.applyAppointmentToRoster = function (core, vacancy, cand) {
    if (!core || !vacancy || !cand || !cand.name) return null;
    core.org = core.org || {};
    core.org.rosterByKey = core.org.rosterByKey || {};
    var keys = Object.keys(core.org.rosterByKey);
    if (!keys.length) return null;
    /* 属地键形如「青山县|county」：按 vacancy.place/band 对齐，
     * 对不上且只有一账时用唯一账（同 adjustFavor 口径）。 */
    var st = null;
    keys.forEach(function (k) {
      var parts = k.split('|');
      if (vacancy.band && parts[1] === vacancy.band &&
          (!vacancy.place || parts[0].indexOf(
            String(vacancy.place).replace(/(省|市|县|区|镇|街道)$/, '')) >= 0))
        st = core.org.rosterByKey[k];
    });
    if (!st && keys.length === 1) st = core.org.rosterByKey[keys[0]];
    if (!st) return null;
    st.overrides = st.overrides || {};
    st.vacant = st.vacant || {};
    st.termFull = st.termFull || {};
    var title = String(vacancy.title || '');
    var slotId = null;
    if (vacancy.lineId && !/^gen:/.test(vacancy.lineId)) {
      if (/^副/.test(title)) {
        var vacantDeps = Object.keys(st.vacant).filter(function (id) {
          return id.indexOf('unit:' + vacancy.lineId + ':dep') === 0;
        }).sort();
        slotId = vacantDeps[0] || ('unit:' + vacancy.lineId + ':dep0');
      } else slotId = 'unit:' + vacancy.lineId + ':chief';
    } else if (vacancy.lineId && /^gen:/.test(vacancy.lineId)) {
      slotId = 'unit:' + vacancy.lineId + ':chief';
    } else if (vacancy.post && title) {
      var unitName = String(vacancy.post).slice(0,
        String(vacancy.post).length - title.length);
      /* post=部门+内设+职务，内设单位名取部门名之后一段；
       * 对不上具名科室时 override 仍留账不丢。 */
      var dept = String(vacancy.dept || '');
      var innerUnit = dept && unitName.indexOf(dept) === 0
        ? unitName.slice(dept.length) : unitName;
      if (innerUnit) slotId = 'inner:' + innerUnit + ':chief';
    }
    if (!slotId) return null;
    st.overrides[slotId] = { name: cand.name,
      ability: typeof cand.fit === 'number' ? cand.fit
        : typeof cand.ability === 'number' ? cand.ability : 65,
      favor: typeof cand.favor === 'number' ? cand.favor : 55,
      faction: cand.faction ||
        (cand.origin === '上级机关下派' || cand.origin === '交流干部'
          ? '改革派' : '本土派'),
      origin: cand.origin || '',
      note: '现任 · 任命到任' };
    delete st.vacant[slotId];
    delete st.termFull[slotId];
    if (Array.isArray(st.candidates))
      st.candidates = st.candidates.filter(function (c) {
        return c.id !== cand.id && c.name !== cand.name;
      });
    return slotId;
  };
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST || {}));
