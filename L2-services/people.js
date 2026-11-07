/* ============================================================================
 * L2-services / people.js —— 3.1.3 关键人物（具名关系人）
 * ----------------------------------------------------------------------------
 * 规格（youhua P0074）：
 *   · 关键人物 3~5 名，固定字段：姓名 / 机关职务 / 关系类型 / 是否在位；
 *   · 姓名与职务由世界树同源派生，同种子可复现；
 *   · P0078：随玩家晋升与调动自然变动——原上级可能变同级/下级，
 *     原同僚可能先行晋升；个别人物落马后推出关联事件选项；
 *   · 不做好感度，不引入第二套关系数值（m16562⑥「你来完善」）。
 * 用法：
 *   PE.init(s)    开局建 3~5 名（挂 engine.newRun）
 *   PE.tick(s)    每年/换岗后自然变动（挂 engine.yearEnd）
 *   消费点        instantiate.js I.person 先 55% 取 s.people 中 alive 者（已有）
 * 数据形状：s.people = [{ rel, label, name, post, band, lv, alive, fallen }]
 * ========================================================================== */
(function (ST) {
  'use strict';

  var PE = {};
  function LVMAX() { return ((ST.cfg.ranks && ST.cfg.ranks.count) || 14) - 1; }

  var REL_LABEL = { superior: '上级', colleague: '同僚', subordinate: '下属', mentor: '师长', kin: '亲属' };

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

  /* 拼一个关系人的「机关职务」显示串（简化：政府正副职带辖区、部门职务带部门） */
  function postOf(band, lv, rng, p) {
    var C = ST.cfg.posts;
    var PP = ST.svc.postpath;
    var title = PP.titleAt(band, lv);
    if (C.GOV_CHIEF.test(title) || C.GOV_DEPUTY.test(title)) {
      return govOf(band, p) + title;
    }
    if (band === 'town') return govOf('town', p) + title;
    var pool = deptPool(band);
    if (pool && pool.length) return rng.pick(pool) + title;
    return title;
  }

  function upBand(band) {
    return { town: 'county', county: 'city', city: 'province', province: 'national', national: 'national' }[band] || band;
  }

  /* 开局：按种子流建 3~5 名具名关系人 */
  PE.init = function (s) {
    var rng = ST.svc.rng.at(s.seed, 'people');
    s.lastPeopleYear = -1;
    var N = ST.content.names;
    var band = s.post.band || 'county';
    var lv = s.lv || 0;
    var count = 3 + rng.int(3);           /* 3~5 */
    var used = {};
    var p0 = s.post || {};
    var people = [];

    /* 关系构成：上级/同僚必有；其余从 下属/师长/亲属 抽 (count-2) 个（洗牌） */
    var rels = ['superior', 'colleague'];
    var extras = ['subordinate', 'mentor', 'kin'];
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

      var band2 = band, lv2 = lv;
      if (rel === 'superior') {
        /* 上级：50% 高一个层级（同职级或高一级）、50% 同层级高一级 */
        if (rng.chance(0.5) && band !== 'national') {
          band2 = upBand(band);
          lv2 = lv + (rng.chance(0.5) ? 1 : 0);
        } else {
          lv2 = Math.min(LVMAX(), lv + 1);
        }
      } else if (rel === 'colleague') {
        /* 同僚：同层级同职级、不同部门 */
      } else if (rel === 'subordinate') {
        if (lv > 0) lv2 = Math.max(0, lv - 1);
      } else if (rel === 'mentor') {
        band2 = upBand(band);
        lv2 = Math.min(LVMAX(), lv + 2);
      } else if (rel === 'kin') {
        p.post = '（家眷）';
      }
      p.band = band2;
      p.lv = lv2;
      if (rel !== 'kin') p.post = postOf(band2, lv2, rng, p0);
      people.push(p);
    });

    s.people = people;
    return people;
  };

  /* 每年（或换岗后）自然变动（P0078）：
   *   上级 —— 玩家职级追上/超过后关系降为同僚/下属；
   *   同僚 —— 25% 先行晋升（可能换高层级），且重算相对位置；
   *   下属 —— 15% 晋升一级；师长 —— 10% 再晋一级；
   *   落马 —— 低概率（2%~4%，高层级更高），alive=false + fallen 记档；
   *   亲属 —— 不变。 */
  PE.tick = function (s) {
    if (!s.people || !s.people.length) return;
    if (s.lastPeopleYear === s.date.y) return;   /* 同年只掷一次（换岗同年不重复） */
    s.lastPeopleYear = s.date.y;
    var rng = ST.svc.rng.at(s.seed, 'people|' + s.date.y);
    var band = s.post.band || 'county';
    var lv = s.lv || 0;
    var p0 = s.post || {};

    s.people.forEach(function (p) {
      if (!p.alive) return;

      if (p.rel === 'superior') {
        /* 玩家职级与辖区上移后，重判相对位置（P0078「原上级可能变同级/下级」） */
        var cr = p.lv - lv;
        var nr = cr > 1 ? 'superior' : (cr === 1 ? 'colleague' : 'subordinate');
        if (nr !== p.rel) {
          p.rel = nr; p.label = REL_LABEL[nr];
          p.post = postOf(p.band, p.lv, rng, p0);
        }
      } else if (p.rel === 'colleague') {
        if (rng.chance(0.25)) {
          p.lv = Math.min(LVMAX(), p.lv + 1);
          if (p.band !== 'national' && rng.chance(0.3)) p.band = upBand(p.band);
          p.promotedFirst = true;
          p.post = postOf(p.band, p.lv, rng, p0);
        }
      } else if (p.rel === 'subordinate' && rng.chance(0.15)) {
        p.lv = Math.min(LVMAX(), p.lv + 1);
        p.post = postOf(p.band, p.lv, rng, p0);
      } else if (p.rel === 'mentor' && rng.chance(0.10)) {
        p.lv = Math.min(LVMAX(), p.lv + 1);
        p.post = postOf(p.band, p.lv, rng, p0);
      }

      /* 落马：低概率、高层级更高；落马后不再变动 */
      if (p.rel !== 'kin' && p.lv >= 3 && !s.peopleFallenDone) {
        var fc = 0.02 + (p.lv >= 7 ? 0.02 : p.lv >= 5 ? 0.01 : 0);
        if (rng.chance(fc)) {
          p.alive = false;
          p.fallen = true;
          p.fallenYear = s.date.y;
          s.peopleFallenDone = true;      /* 一局最多一名关系人落马，事件只推一次 */
          /* 关联事件（3.1.3）：推一条指名到人的落马衍生事件 */
          if (ST.svc.gen && ST.svc.gen.fallenHook) ST.svc.gen.fallenHook(s, p);
        }
      }
    });
  };

  /* 档案页展示：姓名 / 职务 / 关系 / 是否在位 */
  PE.describe = function (s) {
    if (!s.people || !s.people.length) return [];
    return s.people.map(function (p) {
      return {
        name: p.name,
        post: p.post || (p.rel === 'kin' ? '（家眷）' : '—'),
        rel: p.label || p.rel,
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
