/* ============================================================================
 * L2-services / org-roster.js —— 一方名册图谱与主动人事（2026-12-25 wang 定稿）
 * ----------------------------------------------------------------------------
 * 一方取消地方/部门/人物固定三段，按座位出段、tab 切换：
 *  - 地方盘子：只有常委与政府正副职（乡镇/街道只书记、镇长/主任、副书记）。
 *  - 全地区名册 + 候选人池：只有五人小组（书记、政府正职、专职副书记、
 *    组织部长、纪委书记；中央不同：只有政议局5常委——主席、总理、
 *    全国民大常委会主任、中央纪委书记、中央办公厅主任）。
 *    中央发起权分层（2026-12-29 wang 修正）：5常委全名册+候选人池；
 *    政议局委员按分管线、列席副国级按本系统、正部级按本单位、
 *    副部级按分管内设，可发起调换/免职/提拔，一律挂政议局
 *    常委会讨论表决，通过才生效。地方同理逐级推广（2026-12-29
 *    wang）：省/市/县五人小组可发起调动本级正副职级干部
 *    （正厅/副厅、正处/副处、正科/副科），其他常委只可发起
 *    调动副职级干部（副厅/副处/副科）；乡镇/街道书记、镇长/
 *    主任、副书记可发起正副股级，其他委员只副股级。都只发起，
 *    一律上本级常委会（镇委会/街道工委）表决。名册按六系统 tab，
 *    每系统班子置顶、部门逐个列卡，点部门展开全部正副职。
 *  - 其余座位：所在班子 + 自己管理范围（分管展示 3 个，具名内设只挑 3 个；
 *    科员同事含自己处级及以下 4 人、厅/部级 6 人）。
 * 副职配比（部门条线，系统班子按文档定员不在此列）：
 *  股级一正一副；科/处级单独部门一正四副、内设一正三副；
 *  厅/部级一正六副，内设厅级（司）一正四副。
 * 每人展示能力、好感度、派系（本土派/改革派：本地成长为本土，
 * 外地调入为改革；玩家同理）。空缺只在部门卡写明，不列空缺行。
 * 主动人事：人物（含候选人）点开只有调换、免职、提拔三按钮；
 * 调换拉同级空缺、提拔拉高一级空缺、免职直接生成会议事项，
 * 表决通过才生效；中央/省级每人每月可发起两次且不占会议名额，
 * 市/县/乡镇/街道每人每月一次。各系统班子成员只有
 * 调换（免职/提拔是上级权限）；常委只有普通常委可调换，县长与
 * 专职副书记无调动按钮；五人小组只有书记、县长可调换常委，
 * 其余三人只能调动非常委。部门主官对本单位内设正副职三按钮，
 * 经单位会议表决。图谱状态落 core.org.rosterByKey，任命写回同一账。
 *
 * 辖区班子（2026-12-25 wang 批准扩展，样本包第 17 件）：一个地方
 * 5 个辖区（县管乡镇街道、市管县区、省管地市），点入展示六系统
 * 班子；民大/法院/检察院/监察委员会为上级任命系统，只看不调。
 * 五人小组可调辖区书记与政府正职（调换/免职/提拔三按钮，
 * 按本级月发起上限，
 * 走常委会表决，复用 initiate 同一通道）；五人小组外只看不调。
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
      return inner ? 1 : 4;              /* 股级内设一正一副；县级部门科级一正四副 */
    if (band === 'city') return inner ? 3 : 4;   /* 科级内设三副；处级部门四副 */
    if (band === 'province') return inner ? 3 : 6; /* 处级内设三副；厅级六副 */
    if (band === 'central') return inner ? 4 : 6;  /* 司四副；部级六副 */
    return inner ? 1 : 4;
  };
  /* 民大工委/专委会是科级内设（县/市一正三副），不按股级。 */
  function npcInnerQuota(band) {
    return band === 'central' ? 4 : 3;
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
      OR.fiveRoles(band).indexOf(playerRole) >= 0;
    /* 临江书记 band=province、role=linjiang：中央层只是委员、不进
     * 中央五人（人事发起权不变），但他是临江省委书记，省候选池
     * 须可见，否则空缺状态件无候选恒断供（2026-12-29 重复率
     * 模拟 116/180 根因之二）。只放候选池可见，不放大发起权。 */
    var candidateVisible = five ||
      (band === 'province' && playerRole === 'linjiang');
    var standing = !!(post.standing || profile.standing ||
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
        teamList = organTeam(sys, '主任', '副主任', band === 'central' ? 4 : 3,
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
        var sec = { name: sec0.name, duty: sec0.duty,
          unit: band === 'county' ? String(sec0.unit).replace(/科$/, '股')
            : sec0.unit,
          title: { county: '股长', city: '科长', province: '处长',
            central: '司长', town: '主任', street: '主任' }[band] || sec0.title };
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
    /* 科员同事：含自己处级及以下 4 人、厅/部级 6 人。 */
    var colleagues = [];
    if (deptRoster && deptRoster.innerStaff) {
      var total = (band === 'province' || band === 'central') ? 6 : 4;
      var staffNames = deptRoster.innerStaff.filter(function (m) {
        return /科员$/.test(m.title || '');
      });
      for (var ci = 0; ci < total - 1; ci++) {
        var sm = staffNames[ci];
        colleagues.push(person('staff:' + ci,
          sm ? sm.name : genName('staff' + ci),
          sm ? sm.title : '科员', deptName, ownUnit ? ownUnit.system : 'gov',
          30, 'staff', {}));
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

    /* ---- 辖区班子：5 个辖区 × 六系统（县管乡镇街道、市管县区、
     * 省管地市；乡镇街道与中央无下级辖区）。书记 tier75、政府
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
        /* 上级任命系统：民大（书记兼任）、法院、检察院、
         * 监察委员会（纪委书记兼任），只看不调。 */
        var npcTeam = [jp('npcHead', T.npcHead, name + T.npc, 'npc', 70,
          'jur-team', secretary)];
        var npcViceCount = territorialChild ? 2 : 3;
        for (var ni = 0; ni < npcViceCount; ni++)
          npcTeam.push(jp('npcVice' + ni, T.npcVice, name + T.npc, 'npc',
            60, 'jur-team'));
        function organTeam(sysKey, orgName, headTitle, viceTitle,
                           viceCount, mirrorHead) {
          var team = [jp(sysKey + 'Head', headTitle, name + orgName,
            sysKey, 65, 'jur-team', mirrorHead)];
          for (var vi2 = 0; vi2 < viceCount; vi2++)
            team.push(jp(sysKey + 'Vice' + vi2, viceTitle, name + orgName,
              sysKey, 55, 'jur-team'));
          return team;
        }
        var courtTeam = organTeam('court', T.court, T.courtHead,
          T.courtVice, territorialChild ? 1 : 4, null);
        var procTeam = organTeam('proc', T.proc, T.procHead, T.procVice,
          territorialChild ? 1 : 4, null);
        var supervTeam = organTeam('superv', T.supervOrg, T.supervHead,
          T.supervVice, territorialChild ? 1 : 4, supervP);
        var jurSystems = [
          { key: 'committee', label: '委员会', name: name + T.committee,
            team: committeeTeam },
          { key: 'gov', label: '政府', name: name + T.gov, team: govTeam },
          { key: 'npc', label: '民大', name: name + T.npc, team: npcTeam },
          { key: 'court', label: '法院', name: name + T.court,
            team: courtTeam },
          { key: 'proc', label: '检察院', name: name + T.proc,
            team: procTeam },
          { key: 'superv', label: '监委', name: name + T.supervOrg,
            team: supervTeam }
        ];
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
    var initiatorScope = five ? 'all'
      : centralBureau ? 'vice-minister'
      : centralAttendee ? 'system'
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
    if (five && band === 'central' || centralBureau) {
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
          if (centralBureau) scopePersonIds[vm.id] = 1;
        }
      }
    }

    /* 临江书记在省级视图，中央副部级不在省名册内，补中央层
     * 副部长名册供委员发起范围（其余委员在中央视图已有真名册）。 */
    var centralViceMinisters = [];
    if (centralBureau && band !== 'central') {
      var cvmUnits = ['财政部','发展改革委员会','工业和信息化部','农业农村部',
        '卫生健康委员会','教育和体育工作委员会','交通运输部','自然资源部'];
      cvmUnits.forEach(function (un, i) {
        var cp = person('centralvm:' + i, genName('centralVM|' + i),
          '副部长', un, 'gov', 60, 'deputy', {});
        cp.rankLevel = '副部'; cp.centralViceMinister = true;
        centralViceMinisters.push(cp);
        scopePersonIds[cp.id] = 1;
      });
    }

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
      innerUnits: innerUnits, dispatched: dispatched,
      colleagues: colleagues, candidates: candidates,
      managedUnits: managedUnits, scopeUnits: scopeUnits,
      localViceMinisters: localViceMinisters,
      centralViceMinisters: centralViceMinisters,
      scopePersonIds: scopePersonIds, factionCounts: factionCounts,
      vacancyCount: vacancyCount, jurisdictions: jurisdictions,
      player: { role: playerRole, title: title, deptName: deptName,
        five: five, standing: standing, govMember: govMember,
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
    colleagues.forEach(indexPerson);
    candidates.forEach(indexPerson);
    localViceMinisters.forEach(indexPerson);
    centralViceMinisters.forEach(indexPerson);
    if (dispatched) indexPerson(dispatched);
    jurisdictions.forEach(function (j) {
      j.systems.forEach(function (sys) { sys.team.forEach(indexPerson); });
    });
    return view;
  };

  /* ---- 主动人事权限 ---- */
  var NO_BUTTON_ROLES = ['secretary', 'head', 'chairman', 'premier', 'npcChair', 'superv', 'office', 'deputySec'];
  OR.actionsFor = function (view, p) {
    if (!p || p.isPlayer || p.vacant) return [];
    var player = view.player;
    if (view.band === 'central' && player.five)
      return ['transfer', 'dismiss', 'promote'];
    if (p.slot === 'dispatched' || p.slot === 'staff') return [];
    /* 辖区：只有书记与政府正职可调，且只有五人小组可调；
     * 六系统其余班子成员（含上级任命系统）只看不调。 */
    if (p.slot === 'jur-chief')
      return player.five ? ['transfer', 'dismiss', 'promote'] : [];
    if (p.slot === 'jur-team') return [];
    /* 中央分层：5常委全盘；委员/列席/正副部级只在发起范围内
     * 三按钮，统一上政议局常委会；范围外与内设/科员无按钮。 */
    if ((view.band === 'central' || player.centralBureau) && !player.five) {
      if (!player.centralInitiator) return [];
      if (p.slot !== 'chief' && p.slot !== 'deputy' &&
          !(player.centralBureau && p.slot === 'team')) return [];
      return view.scopePersonIds && view.scopePersonIds[p.id]
        ? ['transfer', 'dismiss', 'promote'] : [];
    }
    /* 乡镇/街道只可决定内设几办几中心正副职；纪委、派出所、
     * 执法队、班子与村社区均不在主动人事决定范围。 */
    if (view.band === 'town' || view.band === 'street') {
      if (!p.townInnerUnit ||
          (p.slot !== 'chief' && p.slot !== 'deputy')) return [];
      if (player.townCore) return ['transfer', 'dismiss', 'promote'];
      if (player.localInitiator && p.rankLevel === '副股')
        return ['transfer', 'dismiss', 'promote'];
      return [];
    }
    /* 其他常委：只发起调动副职级干部，上会表决。 */
    if (player.localInitiator) {
      if (!player.localRank || p.rankLevel !== player.localRank[1] ||
          p.standing) return [];
      return ['transfer', 'dismiss', 'promote'];
    }
    if (player.five) {
      if (p.slot === 'team') {
        /* 班子只有调换；县长/专职副书记（及书记本人）无按钮；
         * 只有书记、县长可调换常委，其余三人只能调动非常委。 */
        if (NO_BUTTON_ROLES.indexOf(p.role) >= 0) return [];
        var canMoveStanding = ['secretary', 'head', 'chairman', 'premier']
          .indexOf(player.role) >= 0;
        if (p.standing && !canMoveStanding) return [];
        return ['transfer'];
      }
      if (p.slot === 'chief' || p.slot === 'deputy' ||
          p.slot === 'candidate') {
        var canStanding = ['secretary', 'head', 'chairman', 'premier']
          .indexOf(player.role) >= 0;
        /* 非常委对象：五人均可动（部门正副职本身非常委，
         * 兼常委的主官在班子段按班子口径，这里不重复放行）。 */
        if (p.standing && !canStanding) return [];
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
    if (view.player.localInitiator) {
      /* 副职级空缺（调换落点）+ 正职级空缺（提拔落点）。 */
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
    if (!view.player.five) return [];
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
    return OR.vacantSlots(view).concat(OR.termFullTargets(view))
      .filter(function (t) {
        if (t.id === p.id) return false;
        return action === 'transfer' ? t.tier === p.tier
          : t.tier > p.tier && t.tier <= p.tier + 15;
      });
  };

  var ACTION_NAME = { transfer: '调换', dismiss: '免职', promote: '提拔' };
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
    var toPost = target ? target.unit + target.title : null;
    var topicTitle = ACTION_NAME[action] + p.name +
      (toPost ? '任' + toPost : '');
    var body = '你主动发起人事议题：' + p.name + '，现为' + fromPost +
      '，能力' + p.ability + '，好感度' + p.favor + '，' + p.faction + '。' +
      (action === 'dismiss'
        ? '拟免去其现职，岗位空出后另行考察补缺。'
        : '拟' + ACTION_NAME[action] + '到' + toPost +
          (target.termFull ? '，该岗位现任任满待调整。'
            : '，该岗位现为空缺。')) +
      '议题挂' + meetingName + '表决，通过才生效，未过则维持原状。';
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
      title: meetingName + '：' + ACTION_NAME[action] + p.name +
        (target ? '任' + target.title : ''),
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
      outcome: '主动发起' + ACTION_NAME[action] + '，挂' + meetingName + '表决' });
    return { ok: true, matter: matter,
      msg: '会议多一个事项：' + topicTitle + '，挂' + meetingName +
        '表决。本月还可发起' +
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
      via: '主动' + ACTION_NAME[spec.action] + '，会议表决通过',
      fit: p.ability, integrityRisk: 8, verified: false,
      action: spec.action };
    core.org.appointments = core.org.appointments || [];
    core.org.appointments.push(appt);
    if (spec.action !== 'dismiss' && MC && MC.scheduleConsequence)
      MC.scheduleConsequence(core, { originMatterId: matter.id,
        kind: 'org-appointment-verify', dueMonth: month + 6,
        payload: { orgVerify: { appointmentId: appt.id } } });
    core.org.log.push({ month: month, post: spec.vacancy.post,
      name: p.name, outcome: '主动' + ACTION_NAME[spec.action] +
        '表决通过' + (spec.action === 'dismiss' ? '，岗位空出' : '，到任') });
    matter.org.outcome = spec.action === 'dismiss' ? 'dismissed' : 'appointed';
    matter.org.appointedName = p.name;
    return appt;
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
