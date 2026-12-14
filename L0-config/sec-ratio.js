/* 科室配比池（用户口径：不同科室只是配比不一样，不是硬过滤）。
 * 玩家科室（post.org 最深内设单位）此前对月度供给零影响——条线级 t.cluster
 * 没有科室区分度，真正的题材区分在 sectorScenarios 的场景 index 上。
 * 本模块做三件事：
 *   1. 科室名 → 场景域：从 institution-data 的科室名取词，在条线场景文本
 *      （topics+defect）里找命中；推不出的科室（综合科、办公室这类通用名）
 *      回落 null，运行时按均匀处理。
 *   2. 配比池：每条线按可推导的科室域出若干套配比模板（每域一套焦点 +
 *      一套均衡），入职/轮岗时抽一套存进岗位档 post.ratioMix；
 *      要求与当前不同；老档不迁移，字段缺失时运行时补抽。
 *   3. 取向系数 coefOf：本职题材抬高、其余按抽中的配比摊、层级越高越平
 *      （衰减分档）。只乘权重，不做任何资格判断——与来源配额 4:1:1:2、
 *      冷却、角色闸门全部正交，不碰 supply.RULES 与 inst.authorized。
 * 抽取用 rng.at 派生独立子流（seed + 场合键），不推进任何既有 stream，
 * 既有回归的随机流不受扰动。 */
(function (ST) {
  'use strict';
  var R = ST.cfg.secRatio = {};
  var BANDS = ['county', 'city', 'province', 'central'];
  var SUFFIX = /(股|科|处|司|局|室|中心|办公室|委员会|队|庭|馆|组)$/;

  /* ---- 一、科室名 → 场景域 --------------------------------------------
   * 匹配逐级放宽：科室名全名 → 长词窗（自长到短）→ 双字窗；同一窗长内
   * 取全部命中的并集（「民族宗教股」同时命中民族与宗教两组场景）。
   * 全不中回落 null——调用方按均匀处理，不做任何排除。 */
  var domainCache = {};
  function sceneTexts(line) {
    var scenes = ST.content.sectorScenarios[line];
    return scenes ? scenes.map(function (sc) { return sc.topics.join('|') + '|' + sc.defect; }) : null;
  }
  function hitsIn(texts, kw) {
    var r = [];
    texts.forEach(function (tx, i) { if (tx.indexOf(kw) >= 0) r.push(i); });
    return r;
  }
  R.domainOf = function (line, unit) {
    var key = line + '|' + unit;
    if (domainCache[key] !== undefined) return domainCache[key];
    var out = null, texts = sceneTexts(line);
    if (texts && unit) {
      var core = String(unit).replace(SUFFIX, '') || String(unit);
      var d = hitsIn(texts, core);
      for (var L = core.length - 1; L >= 2 && !d.length; L--) {
        for (var i = 0; i + L <= core.length; i++) {
          hitsIn(texts, core.slice(i, i + L)).forEach(function (x) {
            if (d.indexOf(x) < 0) d.push(x);
          });
        }
      }
      if (d.length) out = d;
    }
    domainCache[key] = out || null;
    return out || null;
  };

  /* ---- 二、配比池：每条线按科室域出配比模板 ----------------------------
   * 每个可推导的科室域一套（该域为焦点），外加一套均衡（无焦点）；
   * 域最多取 4 套，加均衡共 2–5 套。域推不出的条线只有均衡套——
   * 抽取退化为恒等，行为与旧版一致。 */
  var poolCache = {};
  function unitNames(node, acc) {
    if (Array.isArray(node)) { node.forEach(function (n) { acc.push(n); }); return; }
    if (node && typeof node === 'object') {
      Object.keys(node).forEach(function (k) { acc.push(k); unitNames(node[k], acc); });
    }
  }
  R.poolOf = function (line) {
    if (poolCache[line]) return poolCache[line];
    var out = [];
    if (ST.content.sectorScenarios[line]) {
      var seen = {};
      BANDS.forEach(function (band) {
        var units = (ST.cfg.institutionData.units[band] || {})[line];
        if (!units) return;
        var acc = [];
        unitNames(units, acc);
        acc.forEach(function (u) {
          if (out.length >= 4) return;
          var d = R.domainOf(line, u);
          if (!d) return;
          var k = d.join(',');
          if (seen[k]) return;
          seen[k] = 1;
          out.push({ id: line + '.d' + out.length, focus: d.slice() });
        });
      });
    }
    out.push({ id: line + '.bal', focus: [] });
    poolCache[line] = out;
    return out;
  };

  /* 抽一套：与当前不同（池里只有一套时不重抽）。occasion 区分入职/轮岗/补抽。 */
  R.draw = function (s, line, prevId, occasion) {
    var pool = R.poolOf(line);
    var rng = ST.svc.rng.at(s.seed, 'ratiomix:' + line + ':' + (occasion || 'x'));
    var pick = pool[rng.int(pool.length)], guard = 0;
    while (pool.length > 1 && pick.id === prevId && guard++ < 8)
      pick = pool[rng.int(pool.length)];
    return { line: line, id: pick.id, focus: pick.focus.slice() };
  };

  /* 岗位档落值：genPost（入职/初始化/换层级）与择岗落地调用。
   * prev 是旧岗的 ratioMix——同条线时重抽要求与它不同。 */
  R.assign = function (s, org, prev) {
    var post = s.post;
    if (!post || !post.line) return null;
    var o = org || post.org || {};
    var occ = [o.top, o.mid, o.sec, o.sub].join('|');
    post.ratioMix = R.draw(s, post.line, prev && prev.line === post.line ? prev.id : null, occ);
    return post.ratioMix;
  };

  /* 老档不迁移：字段缺失（或条线对不上）时运行时补抽，落进岗位档。 */
  R.mixOf = function (s) {
    var post = s && s.post;
    if (!post || !post.line) return null;
    if (!post.ratioMix || post.ratioMix.line !== post.line) R.assign(s, post.org, null);
    return post.ratioMix;
  };

  /* ---- 三、层级衰减分档：lv 越高配比越平 ------------------------------
   * 科员/科级（lv≤4）配比全开；处级收敛；厅级以上基本拉平——
   * 层级越高管的面越宽，科室取向该让位给全局视野。 */
  var ATT = [{ max: 2, w: 1 }, { max: 4, w: 0.7 }, { max: 6, w: 0.45 }, { max: Infinity, w: 0.25 }];
  R.attOf = function (lv) {
    for (var i = 0; i < ATT.length; i++) if (lv <= ATT[i].max) return ATT[i].w;
    return 1;
  };

  /* ---- 四、取向系数 -----------------------------------------------------
   * 本职题材（科室场景域内）×OWN_BOOST；其余按抽中的配比摊：焦点内
   * ×FOCUS_W、焦点外 ×REST_W。总系数 = 1 + att×(base−1)，att→0 时恒为 1。
   * 非 factFill 模板、跨条线模板、职能键模板一律系数 1（不参与科室取向）。 */
  R.OWN_BOOST = 4.5;
  R.FOCUS_W = 1.4;
  R.REST_W = 0.45;
  function secName(post) {
    var o = post.org || {};
    return o.sub || o.sec || o.mid || '';
  }
  /* 本职判定：模板带场景 index、条线与岗位一致、且 index 落在科室场景域内。
   * 命中返回场景 index，否则 -1（供出池加权与池内同场景上限放宽共用）。 */
  R.ownIdxOf = function (s, t) {
    var post = s && s.post;
    if (!post || !post.line || !t || !t.factFill) return -1;
    var ff = t.factFill;
    if (ff.functionKey || ff.line !== post.line) return -1;
    var own = R.domainOf(post.line, secName(post));
    return own && own.indexOf(ff.index) >= 0 ? ff.index : -1;
  };
  R.coefOf = function (s, t) {
    var post = s && s.post;
    if (!post || !post.line || !t || !t.factFill) return 1;
    var ff = t.factFill;
    if (ff.functionKey || ff.line !== post.line) return 1;
    var att = R.attOf(s.lv || 0);
    if (att <= 0) return 1;
    var base;
    if (R.ownIdxOf(s, t) >= 0) base = R.OWN_BOOST;
    else {
      var mix = R.mixOf(s);
      base = mix && mix.focus.indexOf(ff.index) >= 0 ? R.FOCUS_W : R.REST_W;
    }
    return 1 + att * (base - 1);
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
