/* ============================================================================
 * L0-config / ranks.js —— 十二级职级、最低任职年限链、退休年龄
 * _src: 3.2 等级设定（P0079–P0083）；T24 晋升年限链（11 行）；T25 退休年龄
 * ----------------------------------------------------------------------------
 * 说明：
 *   · lv 为内部序号 0..13：0=科员 … 11=正国家级（总理）；12/13 为 v0.41 新增的\n   *    政议局常委级 / 委员会中央主席级（用户 m22626：主席/副主席要有入口）。
 *   · minYears 表示「在本级任职满多少年才可晋升下一级」，lv=11 无下一级，取 null。
 *   · retireAge 为「本级退休年龄」：到达该年龄仍未晋升更高职级者本局结束（3.2 退休截断）。
 *   · preRetire 为退休倒计时起始年龄（退休前一年），该级此后不再核发新的晋升节点。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var LIST = [
    { lv: 0,  id: 'clerk',      name: '科员',     short: '科员',   minYears: 1,  retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 1,  id: 'chiefclerk', name: '主任科员', short: '主科',   minYears: 2,  retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 2,  id: 'depsec',     name: '副科级',   short: '副科',   minYears: 3,  retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 3,  id: 'sec',        name: '正科级',   short: '正科',   minYears: 4,  retireAge: 60, preRetire: 59, band: 'county' },
    { lv: 4,  id: 'depdiv',     name: '副处级',   short: '副处',   minYears: 4,  retireAge: 60, preRetire: 59, band: 'city' },
    { lv: 5,  id: 'div',        name: '正处级',   short: '正处',   minYears: 6,  retireAge: 60, preRetire: 59, band: 'city' },
    { lv: 6,  id: 'depbureau',  name: '副厅级',   short: '副厅',   minYears: 4,  retireAge: 60, preRetire: 59, band: 'province' },
    { lv: 7,  id: 'bureau',     name: '正厅级',   short: '正厅',   minYears: 3,  retireAge: 60, preRetire: 59, band: 'province' },
    { lv: 8,  id: 'depprov',    name: '副省部级', short: '副省',   minYears: 3,  retireAge: 63, preRetire: 62, band: 'national' },
    { lv: 9,  id: 'prov',       name: '正省部级', short: '正省',   minYears: 3,  retireAge: 65, preRetire: 64, band: 'national' },
    { lv: 10, id: 'depnation',  name: '副国家级', short: '副国',   minYears: 5,  retireAge: 70, preRetire: 69, band: 'national' },
    { lv: 11, id: 'nation',     name: '正国家级', short: '正国',   minYears: null, retireAge: 75, preRetire: 74, band: 'national' }
  ];
  /* 用户 m22775：职级就十二级。委员会中央主席/副主席**不是职级**，而是 lv11/lv10 上的
   * 职务（3.3.1：主席为最高正国家级、副主席正国家级、政议局委员副国家级，均为职务分记）。
   * 所以这里不再开新级，主席/副主席由职务名承载。 */
  LIST[11].minYears = null;

  ST.cfg.ranks = {
    _src: '3.2 等级设定 P0079–P0083；T24/T25',

    list: LIST,
    count: LIST.length,
    startAge: 22,

    /* 学历 → 起始年龄（DESIGN-PERSON「学历与起始年龄」2026-11-27；M0 批次1b）。
     * 取代单一 startAge22；晋升年限链核算（22 岁入职 39 年到正国）按所选学历起算年龄顺延。
     * startAge 保留为默认（老档无 education 字段时回落 22）。学历本身不带属性影响。 */
    educationStartAge: { bachelor: 22, master: 24, doctor: 27 },

    /* 3.2 晋升年限链（按 lv 索引；最后一项 null） */
    minYearsChain: [1, 2, 3, 4, 4, 6, 4, 3, 3, 3, 5, null],

    /* 退休年龄分档（3.2 正文）：厅局级及以下 60（含厅长）／副省 63／正省 65／副国 70／正国 75 */
    retireRule: { belowBureau: 60, depprov: 63, prov: 65, depnation: 70, nation: 75 },

    /* 三个层级的称谓映射（3.3.x 串接口径，供 postTitle 用；M3 再扩） */
    bandLabel: { county: '县处级及以下', city: '地厅级', province: '省部级', national: '国家级' }
  };

  /* 取某级的定义（数据访问器，无业务逻辑） */
  ST.cfg.ranks.byLv = function (lv) {
    return LIST[lv] || null;
  };
  ST.cfg.ranks.byId = function (id) {
    for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i];
    return null;
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.ranks = function () {
    var U = ST.cfg.util, e = [], i, r;
    e = e.concat(U.len(LIST, 12, '职级表'));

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

    /* 3.2：最快路径 22 岁入职逐级卡点 → 升到正国级时的年龄，应早于 75 岁上限 */
    var age = ST.cfg.ranks.startAge, total = 0, lv;
    for (lv = 0; lv < 11; lv++) {
      var y = LIST[lv].minYears;
      if (typeof y !== 'number') { e.push('lv=' + lv + ' 缺少年限，链路断点'); break; }
      total += y; age += y;
      if (age > LIST[lv].retireAge) e.push('按最低年限 lv=' + lv + ' 升迁年龄 ' + age + ' 已超过本级退休 ' + LIST[lv].retireAge);
    }
    if (age !== 60) e.push('按最低年限卡点应为 60 岁到正国级（3.2 正文），实算 ' + age + ' 岁（累计 ' + total + ' 年）');
    if (age > LIST[11].retireAge) e.push('最短路径 ' + age + ' 岁超过正国级退休 ' + LIST[11].retireAge);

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
