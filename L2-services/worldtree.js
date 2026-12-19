/* ============================================================================
 * L2-services / worldtree.js —— 3.5.5 世界树（按需物化，只落盘被改动节点）
 * ----------------------------------------------------------------------------
 * 规格（3.5.5 P0226）：
 *   · 命名池按「全局种子 + 世界路径」派生，不预先铺满整棵树；
 *   · 按需物化：只生成玩家抵达层级及其上下缓冲；
 *   · 仅被改动过的节点写入存档；
 *   · 同种子可复现；地名风格由上级节点地域风味种子牵引。
 *
 * 做法：节点名 = hash(seed, 世界路径) 取模池子。**纯函数，不落盘**。
 * 于是「存档里只存玩家自己的岗位」，其余地名随时可重算，且一定一致。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var WT = {};

  /* FNV-1a：与 rng.js 同一套哈希，保证跨端一致 */
  function hash32(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h >>> 0;
  }

  /* 从池子里按「种子 + 路径」稳定取一个 */
  WT.pick = function (seed, path, pool) {
    if (!pool || !pool.length) return '';
    var h = hash32(String(seed >>> 0) + '|' + path);
    return pool[h % pool.length];
  };

  /* 地域风味：由上级节点决定下级节点的取词起点，同省的城市名会挨着出现 */
  WT.flavour = function (seed, path) {
    return hash32(String(seed >>> 0) + '|fl|' + path) >>> 0;
  };

  /* 一条辖区链：省 → 市 → 县 → 乡镇。tick 用于换地方（晋升/调动时递增） */
  WT.chain = function (seed, band, tick) {
    var N = ST.content.names;
    var E = ST.svc.entity;
    tick = tick || 0;
    /* 统一实体生成器：tick 单射映射——同种子同层级换 tick（换地方）
     * 必出新名，不与生涯已用属地重名；同 tick 复现同一条辖区链。
     * 链内四级名干互不相同（撞干时该级偏移半池重映射，仍确定性）。 */
    var usedStems = {};
    function level(pool, salt) {
      var name = E.chainFromPool(seed + '|' + salt, pool, tick, 0);
      var stem = E.stemOf(name);
      var guard = 0;
      while (usedStems[stem] && guard < 8) {
        guard += 1;
        name = E.chainFromPool(seed + '|' + salt, pool, tick, guard * 61);
        stem = E.stemOf(name);
      }
      usedStems[stem] = 1;
      return name;
    }
    return { prov: level(N.prov, 'prov'), city: level(N.city, 'city'),
      county: level(N.county, 'county'), town: level(N.town, 'town') };
  };

  /* 已物化的节点：直接放进 state（只有玩家自己的岗位这一处） */
  WT.materialize = function (s, band, tick) {
    var c = WT.chain(s.seed, band || 'county', tick || 0);
    var p = s.post || {};
    p.prov = c.prov; p.city = c.city; p.county = c.county; p.town = c.town;
    s.wtTick = tick || 0;
    return p;
  };

  WT.tick = function (s) {
    s.wtTick = ((s.wtTick === undefined ? 0 : s.wtTick) + 1) >>> 0;
    return s.wtTick;
  };

  ST.svc.worldtree = WT;
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
