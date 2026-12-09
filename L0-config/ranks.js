/* ============================================================================
 * L0-config / ranks.js —— 十三级职级、最低任职年限链、退休年龄
 * _src: 3.2 等级设定（P0079–P0083）；T24 晋升年限链（11 行）；T25 退休年龄
 * ----------------------------------------------------------------------------
 * 说明：
 *   · lv 为内部序号 0..13：0=科员、11=副国家级、12/13=正国家级（13 为主席席位）。
 *   · minYears 表示「在本级任职满多少年才可晋升下一级」，lv=11 无下一级，取 null。
 *   · retireAge 为「本级退休年龄」：到达该年龄仍未晋升更高职级者本局结束（3.2 退休截断）。
 *   · preRetire 为退休倒计时起始年龄（退休前一年），该级此后不再核发新的晋升节点。
 * ========================================================================== */
(function (ST) {
  'use strict';

  /* M0 批次1c：全体系 13+1 级（DESIGN-FOUNDATION 第20行 + 晋升年限链节）。
   * 新体系在「主任科员」与「副科」之间插入两档（四级主任科员 lv1 / 二级主任科员 lv2），
   * 其余各档从旧编号全体后移一位。lv12 与 lv13 同为「正国级」、无晋升关系、只是分工
   * （主席 = lv13，正国但非晋升链产物）。id 采用新语义命名；旧 id（depsec/sec/div…）已退役。 */
  var LIST = [
    { lv: 0,  id: 'clerk',        name: '科员',           short: '科员',   minYears: 2, retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 1,  id: 'chiefclerk4',  name: '四级主任科员',   short: '四主',   minYears: 2, retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 2,  id: 'chiefclerk2',  name: '二级主任科员',   short: '二主',   minYears: 1, retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 3,  id: 'depsec',      name: '副科级',         short: '副科',   minYears: 2, retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 4,  id: 'sec',         name: '正科级',         short: '正科',   minYears: 3, retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 5,  id: 'depdiv',      name: '副处级',         short: '副处',   minYears: 3, retireAge: 60, preRetire: 59, band: 'city' },
    { lv: 6,  id: 'div',        name: '正处级',         short: '正处',   minYears: 5, retireAge: 60, preRetire: 59, band: 'city' },
    { lv: 7,  id: 'depbureau',   name: '副厅级',         short: '副厅',   minYears: 3, retireAge: 60, preRetire: 59, band: 'province' },
    { lv: 8,  id: 'bureau',      name: '正厅级',         short: '正厅',   minYears: 5, retireAge: 60, preRetire: 59, band: 'province' },
    { lv: 9,  id: 'depprov',     name: '副省部级',       short: '副省',   minYears: 3, retireAge: 63, preRetire: 62, band: 'central' },
    { lv: 10, id: 'prov',       name: '正省部级',       short: '正省',   minYears: 5, retireAge: 66, preRetire: 65, band: 'central' },
    { lv: 11, id: 'depnation',  name: '副国家级',       short: '副国',   minYears: 5, retireAge: 70, preRetire: 69, band: 'central' },
    { lv: 12, id: 'nation',     name: '正国家级',       short: '正国',   minYears: null, retireAge: 75, preRetire: 74, band: 'central' },
    { lv: 13, id: 'chair',      name: '正国家级·主席', short: '主席', minYears: null, retireAge: 75, preRetire: 74, band: 'central' }
  ];
  /* 用户 2026-11-27：lv12 与 lv13 都是正国级、无晋升关系、只是分工关系；
   * 晋升链终点是 lv12，lv13（委员会主席）不由年限晋升产生。 */
  LIST[12].minYears = null;
  LIST[13].minYears = null;

  ST.cfg.ranks = {
    _src: '3.2 等级设定 P0079–P0083；T24/T25',

    list: LIST,
    count: LIST.length,
    startAge: 22,

    /* 学历 → 起始年龄（DESIGN-PERSON；M0 批次1b，2026-12-06 定级补齐）。
     * startAge 保留为默认（老档无 education 字段时回落 22）。 */
    educationStartAge: { bachelor: 22, master: 24, doctor: 27 },

    /* 学历 → 起始职级（DESIGN-PERSON 2026-12-06）：本科科员 lv0 / 硕士四主 lv1 / 博士二主 lv2。
     * 补偿多读书的时间：到正国年龄 61/61/62（不定级则博士 66）。老档无 education 回落 lv0。 */
    educationStartLv: { bachelor: 0, master: 1, doctor: 2 },

    /* 晋升年限链（M0 1c，DESIGN-FOUNDATION「晋升年限链」节；按 lv 索引，lv12/13 封顶 null）。
     * 取代旧 12 级 [1,2,3,4,4,6,4,3,3,3,5,null]。2/2/1 的设计意图见 FOUNDATION：
     * 四级主任科员不是能力不够是没位置，故县乡设股长（二级主任科员）给位置，二级满1年提副科是等职数。 */
    minYearsChain: [2, 2, 1, 2, 3, 3, 5, 3, 5, 3, 5, 5, null, null],

    /* 退休年龄分档（DESIGN-FOUNDATION「退休年龄」节）：正厅及以下 60／副部 63／正部 66（旧 65→新 66）／副国 70／正国 75 */
    retireRule: { belowBureau: 60, depprov: 63, prov: 66, depnation: 70, nation: 75 },

    /* 三个层级的称谓映射（3.3.x 串接口径，供 postTitle 用；M3 再扩） */
    bandLabel: { county: '县处级及以下', city: '地厅级', province: '省部级', central: '国家级' }
  };

  /* 取某级的定义（数据访问器，无业务逻辑） */
  ST.cfg.ranks.byLv = function (lv) {
    return LIST[lv] || null;
  };
  /* 最高级的两个序号区分岗位，处分、晋升年限和计薪共用同一级。 */
  ST.cfg.ranks.careerLevel = function (lv) { return Math.min(12, Math.max(0, lv || 0)); };
  ST.cfg.ranks.demoteLevel = function (lv, steps) {
    return Math.max(0, ST.cfg.ranks.careerLevel(lv) - (steps || 1));
  };
  ST.cfg.ranks.byId = function (id) {
    for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i];
    return null;
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.ranks = function () {
    var U = ST.cfg.util, e = [], i, r;
    e = e.concat(U.len(LIST, 14, '职级表'));

    for (i = 0; i < LIST.length; i++) {
      r = LIST[i];
      if (r.lv !== i) e.push('第 ' + i + ' 项 lv 应为 ' + i + '，实为 ' + r.lv);
      if (!r.name) e.push('lv=' + i + ' 缺少名称');
      if (r.minYears !== ST.cfg.ranks.minYearsChain[i]) {
        e.push('lv=' + i + ' minYears=' + r.minYears + ' 与年限链 ' + ST.cfg.ranks.minYearsChain[i] + ' 不一致');
      }
      if (typeof r.retireAge !== 'number') e.push('lv=' + i + ' 缺少退休年龄');
      if (r.preRetire !== r.retireAge - 1) e.push('lv=' + i + ' preRetire 应为 retireAge-1');
    }

    /* 逐级卡点年龄链：每级按 minYears 累加，守两条真护栏——
     *   ① 每级升迁年龄不超本级退休；② 最短路径不超正国退休。
     * 旧版有 `age !== 61` 硬编码快照（22 入职+39 年），定级后三学历到顶 61/61/62，
     * 必然失效且逻辑冗余（年龄是算出来的结果，不需钉死）——2026-12-06 删除。 */
    var total = 0, lv;
    for (lv = 0; lv < 12; lv++) {
      var y = LIST[lv].minYears;
      if (typeof y !== 'number') { e.push('lv=' + lv + ' 缺少年限，链路断点'); break; }
      total += y;
    }
    var ea0 = ST.cfg.ranks.educationStartAge || {};
    var elv = ST.cfg.ranks.educationStartLv || {};
    ['bachelor', 'master', 'doctor'].forEach(function (ed) {
      var startAge = ea0[ed], startLv = elv[ed];
      if (typeof startAge !== 'number' || typeof startLv !== 'number') {
        e.push('学历 ' + ed + ' 缺起始年龄或起始职级'); return;
      }
      var age = startAge, i, y;
      for (i = startLv; i < 12; i++) {
        y = LIST[i].minYears;
        if (typeof y !== 'number') { e.push('学历 ' + ed + ' 年限链断点 lv=' + i); break; }
        age += y;
        if (age > LIST[i].retireAge) {
          e.push('学历 ' + ed + ' 按最低年限 lv=' + i + ' 升迁年龄 ' + age + ' 超本级退休 ' + LIST[i].retireAge);
        }
      }
      if (age > LIST[12].retireAge) {
        e.push('学历 ' + ed + ' 最短路径 ' + age + ' 岁超过正国退休 ' + LIST[12].retireAge);
      }
    });
    /* lv12 与 lv13 同为正国级、均无晋升（minYears=null） */
    if (LIST[12].minYears !== null || LIST[13].minYears !== null) e.push('lv12/lv13 应封顶 minYears=null');

    /* 退休年龄逐级不减 */
    for (i = 1; i < LIST.length; i++) {
      if (LIST[i].retireAge < LIST[i - 1].retireAge) e.push('lv=' + i + ' 退休年龄低于上一级');
    }
    /* 学历→起始年龄（DESIGN-PERSON）：本科22/硕士24/博士27 */
    var ea = ST.cfg.ranks.educationStartAge;
    if (!ea || ea.bachelor !== 22 || ea.master !== 24 || ea.doctor !== 27) {
      e.push('educationStartAge 应为 本科22/硕士24/博士27');
    }
    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
