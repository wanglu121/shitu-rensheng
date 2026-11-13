/* ============================================================================
 * L2-services / people.js —— 3.1.3 关键人物（具名关系人）
 * ----------------------------------------------------------------------------
 * 规格（youhua P0074）：
 *   · 关键人物 3~5 名，固定字段：姓名 / 机关职务 / 关系类型 / 是否在位；
 *   · 姓名与职务由世界树同源派生，同种子可复现；
 *   · 个别人物落马后推出关联事件选项；
 *   · 不做好感度，不引入第二套关系数值（m16562⑥「你来完善」）。
 * 2026-11-14 重构（用户截图反馈「不能你都副市长，僚属还在科员、副科长；
 *   人脉职位要肯定比自己高——要么协作单位领导，要么本单位领导」）：
 *   · **相对偏移模型**：人物不再存绝对职级，存 off（相对玩家 s.lv 的档位偏移），
 *     显示职级 = clamp(s.lv + off)、职务串现算——玩家一升职，名单同步上移，
 *     从构造上杜绝「职位变动不同步」。
 *   · 人脉（superior/colleague/mentor/friend）恒高于玩家（off≥1，低职级玩家
 *     至少够到领导职务 lv2）；僚属（subordinate）是手下办事的人（off≤-1），
 *     随玩家水涨船高；原 P0078「上级可降为下属」按用户新口径废止。
 *   · 旧档兼容：无 off 的老记录按 rel 兜底重推，不崩档。
 * 用法：
 *   PE.init(s)    开局建 3~5 名（挂 engine.newRun）
 *   PE.tick(s)    每年自然变动（挂 engine.yearEnd；晋升同步由显示层现算，不依赖 tick）
 *   消费点        instantiate.js I.person 先 55% 取 s.people 中 alive 者（已有）
 * 数据形状：s.people = [{ rel, label, name, off, band, post, alive, fallen }]
 * ========================================================================== */
(function (ST) {
  'use strict';

  var PE = {};
  function LVMAX() { return ((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1; }

  var REL_LABEL = {
    superior: '上级', colleague: '协作', mentor: '师长', friend: '旧友',
    subordinate: '僚属', kin: '亲属'
  };

  /* 辖区 → 政府名（与 postpath.govName 同一口径，但不依赖玩家状态） */
  function govOf(band, p) {
    var C = ST.cfg.posts;
    if (band === 'national') return C.GOV_NAME.national;
    if (band === 'province') return (p.prov || '') + C.GOV_NAME.province;
    if (band === 'city') return (p.city || '') + C.GOV_NAME.city;
    if (band === 'county') return (p.county || '') + C.GOV_NAME.county;
    return (p.town || '') + C.GOV_NAME.town;
  }

  /* 取 band 的部门名池 */
  function deptPool(band) {
    var N = ST.content.names, O = ST.content.orgs;
    if (band === 'national') return O.ministry;
    if (band === 'province') return N.provinceDept;
    if (band === 'city') return N.cityDept;
    if (band === 'county') return N.countyDept;
    return null;
  }

  function upBand(band) {
    return { town: 'county', county: 'city', city: 'province', province: 'national', national: 'national' }[band] || band;
  }

  /* band 的职级表在该档没有职务时逐级上浮（县表 lv8 起为 null → 升到市/省表） */
  function fitBand(band, lv) {
    var T = ST.cfg.posts.TITLE, guard = 0;
    while (band !== 'national' && !(T[band] && T[band][lv]) && guard++ < 4) band = upBand(band);
    return band;
  }

  /* 确定性部门挑选取代 rng：describe 每次现算职务串，部门不能每次重掷。
   * FNV-1a（与工程内 h32 同族），对（姓名,层级）稳定。 */
  function deptFor(name, band) {
    var pool = deptPool(band);
    if (!pool || !pool.length) return '';
    var key = String(name) + '|' + String(band);
    var h = 2166136261;
    for (var i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return pool[h % pool.length] || '';
  }

  /* 旧档兜底：老记录没有 off，按关系类型重推相对位置 */
  function legacyOff(p) {
    if (p.rel === 'subordinate') return -1;
    if (p.rel === 'kin') return 0;
    return 1;
  }

  /* 显示职级 = 玩家当前职级 + 相对偏移（同步的根基） */
  function lvOf(p, s) {
    var off = (typeof p.off === 'number') ? p.off : legacyOff(p);
    return Math.max(0, Math.min(LVMAX(), (s.lv || 0) + off));
  }

  /* 领导职务从 lv2 起（科员/主任科员是非领导职务）：低职级玩家的人脉
   * 至少要够到 lv2，否则出现「科员的人脉还是科员」（用户 2026-11-14）。 */
  function leadOff(s, rng) {
    var need = Math.max(1, 2 - (s.lv || 0));
    return need + rng.int(2);
  }

  /* 政府正副职名 → 应归属的层级（county 表 lv6 也列了「副市长」，
   * 直接拿存档 band 渲染会出「县人民政府副市长」——按职务名纠偏） */
  var GOV_BAND = [
    [/^(?:常务)?副?镇长$/, 'town'],
    [/^(?:常务)?副?县长$/, 'county'],
    [/^(?:常务)?副?市长$/, 'city'],
    [/^(?:常务)?副?省长$/, 'province'],
    [/^(?:常务)?副?(?:总理|政务委员)$/, 'national']
  ];

  /* 拼关系人的「机关职务」显示串：政府正副职带辖区、其余带部门。
   * 全部由当前玩家状态现算——升职即同步。
   * 僚属（subordinate）是玩家自己口子里的人，跟随玩家当前层级；
   * 人脉保留各自建制的层级（-fitBand 兜底越界）。 */
  function postOf(p, s) {
    var C = ST.cfg.posts;
    var PP = ST.svc.postpath;
    var lv = lvOf(p, s);
    var baseBand = (p.rel === 'subordinate')
      ? ((s.post && s.post.band) || 'county')
      : (p.band || 'county');
    var band = fitBand(baseBand, lv);
    var title = PP.titleAt(band, lv);
    if (C.GOV_CHIEF.test(title) || C.GOV_DEPUTY.test(title)) {
      for (var i = 0; i < GOV_BAND.length; i++) {
        if (GOV_BAND[i][0].test(title)) { band = GOV_BAND[i][1]; break; }
      }
      return govOf(band, s.post || {}) + title;
    }
    if (band === 'town') return govOf('town', s.post || {}) + title;
    return deptFor(p.name, band) + title;
  }

  /* 开局：按种子流建 3~5 名具名关系人 */
  PE.init = function (s) {
    var rng = ST.svc.rng.at(s.seed, 'people');
    s.lastPeopleYear = -1;
    var band = s.post.band || 'county';
    var count = 3 + rng.int(3);           /* 3~5 */
    var used = {};
    var people = [];

    /* 关系构成：上级（本单位/上级机关领导）与协作单位领导必有；
     * 其余从 僚属/师长/亲属/旧友 抽（洗牌）。 */
    var rels = ['superior', 'colleague'];
    var extras = ['subordinate', 'mentor', 'kin', 'friend'];
    for (var i = extras.length - 1; i > 0; i--) {
      var j = rng.int(i + 1);
      var t = extras[i]; extras[i] = extras[j]; extras[j] = t;
    }
    for (i = 0; i < Math.min(count - 2, 3); i++) rels.push(extras[i]);

    rels.forEach(function (rel) {
      var p = { rel: rel, label: REL_LABEL[rel], alive: true, fallen: false };
      var nm = ST.content.personName(rng);
      var guard = 0;
      while (used[nm] && guard++ < 9) nm = ST.content.personName(rng);
      used[nm] = 1;
      p.name = nm;
      p.band = band;

      if (rel === 'superior') {
        p.off = leadOff(s, rng);
        if (rng.chance(0.5) && band !== 'national') p.band = upBand(band);
      } else if (rel === 'colleague' || rel === 'friend') {
        p.off = leadOff(s, rng);
      } else if (rel === 'mentor') {
        p.off = leadOff(s, rng) + 1;      /* 师长再高一档 */
        p.band = upBand(band);
      } else if (rel === 'subordinate') {
        p.off = -1 - rng.int(2);          /* 手下：低 1~2 档 */
      } else if (rel === 'kin') {
        p.post = '（家眷）';
      }
      if (rel !== 'kin') p.post = postOf(p, s);
      people.push(p);
    });

    s.people = people;
    return people;
  };

  /* 每年自然变动：
   *   协作/旧友 —— 25% 高升（off+1，可能换高层级）；
   *   僚属 —— 15% 提拔一档（off 上限 -1：手下不越过玩家）；
   *   师长 —— 10% 再晋一档；
   *   上级 —— 不再因玩家反超而降级（相对偏移模型天然恒高于玩家）；
   *   落马 —— 低概率（2%~4%，按显示职级计），alive=false + fallen 记档。
   * 晋升同步不在这里做：describe 现算，玩家一升职名单立即跟上。 */
  PE.tick = function (s) {
    if (!s.people || !s.people.length) return;
    if (s.lastPeopleYear === s.date.y) return;   /* 同年只掷一次 */
    s.lastPeopleYear = s.date.y;
    var rng = ST.svc.rng.at(s.seed, 'people|' + s.date.y);

    s.people.forEach(function (p) {
      if (!p.alive) return;
      p.label = REL_LABEL[p.rel] || p.label;

      if (p.rel === 'colleague' || p.rel === 'friend') {
        if (rng.chance(0.25)) {
          p.off = Math.min(3, (typeof p.off === 'number' ? p.off : 1) + 1);
          if (p.band !== 'national' && rng.chance(0.3)) p.band = upBand(p.band);
          p.promotedFirst = true;
        }
      } else if (p.rel === 'subordinate') {
        if (rng.chance(0.15)) p.off = Math.min(-1, (typeof p.off === 'number' ? p.off : -1) + 1);
      } else if (p.rel === 'mentor') {
        if (rng.chance(0.10)) p.off = Math.min(4, (typeof p.off === 'number' ? p.off : 2) + 1);
      }

      /* 落马按显示职级掷；落马后不再变动 */
      var dlv = lvOf(p, s);
      if (p.rel !== 'kin' && dlv >= 3 && !s.peopleFallenDone) {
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
      if (p.rel !== 'kin') p.post = postOf(p, s);   /* 刷新缓存（engine 落马日志读） */
    });
  };

  /* 档案页展示：姓名 / 职务 / 关系 / 是否在位。
   * 职务串按玩家**当前**职级现算并写回缓存——职位变动即时同步。 */
  PE.describe = function (s) {
    if (!s.people || !s.people.length) return [];
    return s.people.map(function (p) {
      if (p.rel !== 'kin') p.post = postOf(p, s);
      p.label = REL_LABEL[p.rel] || p.label;
      return {
        name: p.name,
        post: p.post || (p.rel === 'kin' ? '（家眷）' : '—'),
        rel: p.label || p.rel,
        relKey: p.rel,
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
