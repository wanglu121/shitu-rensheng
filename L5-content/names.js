/* ============================================================================
 * L5-content / names.js —— 命名池（姓氏、名、地名、机构名骨架）
 * ----------------------------------------------------------------------------
 * 用途：所有事件文本里的 {人名}{地名}{机构} 槽位都从这里取，保证同一局内前后一致。
 * M0 只放最小可用的姓氏/名字池与地名骨架；M5 铺内容时按 3.5.3.2 扩到全量。
 * 说明：地名一律虚构（避免与真实行政区对号），规格 3.5.2 要求「每局虚构地名」。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var C = ST.content = ST.content || {};

  /* 统一实体生成器供给（wang 2026-12-19）：姓氏/名/地名池不再是
   * 固定几个名字——人名组合空间数百万，地名每层级 512 个组合名。
   * 临江省是经济大省高配专属省，不入普通生成池（entitygen 禁用干），
   * 临江只在高配语境（posts.js pinnedProv）出现。 */
  var E = ST.svc && ST.svc.entity;
  if (!E && typeof require === 'function') {
    /* Node 直载（systemtest 等不走 index.html 顺序）时自带生成器 */
    try { require('../L2-services/entitygen.js'); E = ST.svc.entity; } catch (e) { /* 浏览器走 script 顺序 */ }
  }
  C.names = {
    _src: '3.5.2 命名池（每局虚构，统一实体生成器供给）',

    surnames: E.pools.surnames.slice(),
    given1: E.pools.given1.slice(),
    given2: E.pools.given2.slice(),

    prov: E.poolSupply('prov', 512),
    city: E.poolSupply('city', 512),
    county: E.poolSupply('county', 512),

    /* 省直部门 / 市直部门 / 县直部门 名称骨架 */
    provinceDept: ['省人民政府办公厅', '省发展改革委员会', '省财政厅', '省技术发展厅',
                   '省金融资产监督管理委员会', '省税务局', '省公安厅', '省民政厅',
                   '省司法厅', '省人力资源和社会保障厅', '省卫生健康委员会',
                   '省教育和体育工作委员会', '省文化和旅游厅', '省应急管理厅',
                   '省住房和城乡建设厅', '省交通运输厅', '省农业农村厅', '省水利厅',
                   '省自然资源厅', '省生态环境厅', '省审计厅', '省数据统计局'],
    cityDept: ['市人民政府办公室', '市发展改革委员会', '市财政局', '市技术发展局',
               '市金融资产监督管理委员会', '市税务局', '市公安局', '市民政局',
               '市司法局', '市人力资源和社会保障局', '市卫生健康委员会',
               '市教体局', '市文化和旅游局', '市应急管理局',
               '市住房和城乡建设局', '市交通运输局', '市农业农村局', '市水利局',
               '市自然资源局', '市生态环境局', '市审计局', '市数据统计局'],
    countyDept: ['县人民政府办公室', '县发展改革委员会', '县财政局', '县技术发展局',
                 '县金融资产监督管理局', '县税务局', '县公安局', '县民政局',
                 '县司法局', '县人力资源和社会保障局', '县卫生健康委员会',
                 '县教体局', '县文化和旅游局', '县应急管理局',
                 '县住房和城乡建设局', '县交通运输局', '县农业农村局', '县水利局',
                 '县自然资源局', '县生态环境局', '县审计局', '县数据统计局'],

    /* 乡镇内设站所与村居（3.3.8：乡镇不设业务局，只设站所/中心）——
     * 乡镇口的 {dept}{place} 槽位从这里取，绝不上溯到县直部门（用户 m07406②） */
    /* 乡镇只有 7 内设机构 + 派出所（2026-12-30 wang 定，
     * 无司法所/自然资源所/卫生院/中心学校座位）。 */
    townDept: ['镇经济发展办公室', '镇社会事务办公室', '镇综合治理办公室',
               '镇平安建设办公室', '镇综合行政执法队', '镇农业农村服务中心',
               '镇便民服务中心', '镇派出所'],
    village: E.poolSupply('village', 512),
    community: E.poolSupply('community', 512),
    street: E.poolSupply('street', 512),

    /* 企业名骨架（招商事件用） */
    corp: ['宏远实业', '恒达控股', '联创建材', '中泰物流', '鑫源能源', '博远科技',
           '天成纺织', '华信电子', '润达食品', '金桥集团'],

    /* 产业类型（招商/项目链用） */
    sector: ['装备制造', '新能源', '新材料', '现代物流', '精细化工', '电子信息',
             '农产品加工', '生物医药', '纺织服装', '文旅康养'],

    /* 本机关内部单位（机关事务/内务类事件的承办对象，用户 m12979）。
     * 这类事只能落在自己单位的科室、中心、下属事业单位，
     * 绝不能抽成外部委办局（「内部资产管理摸底盘」配「镇司法所」就是这么错的）。 */
    unit: ['办公室', '综合科', '财务科', '资产管理科', '后勤服务中心', '人事科',
           '督查科', '信息中心', '机关委员会办公室', '下属事业单位'],
    /* 下属企事业单位（用户 m15062）：城投、自来水、公交这类「本单位管的公司」，
     * 与 {dept}（外部协作/对口）和 {unit}（本单位科室）都不是一回事。 */
    subunit: ['城投公司', '自来水公司', '公交集团', '文旅集团', '交投公司', '水务集团',
              '环卫公司', '供热公司', '粮油储备公司', '设计院', '检测中心', '国有资产经营公司']
  };

  /* 按层级取部门名（轮岗/边缘化/换单位时用）；band: town/county/city/province/national
   * 乡镇不设业务局（3.3.8），只用镇属站所——否则乡镇科员会收到「县财政局」这种
   * 越级的协作方（用户 m07406②）。 */
  C.deptOf = function (band) {
    var n = C.names;
    if (band === 'province' || band === 'central') return n.provinceDept;
    if (band === 'city') return n.cityDept;
    if (band === 'town') return n.townDept;
    return n.countyDept;
  };

  /* 随机取一个与当前不同的部门 */
  C.pickDept = function (rng, band, exclude) {
    var list = C.deptOf(band) || [];
    var pool = list.filter(function (d) { return d !== exclude; });
    if (!pool.length) pool = list;
    return rng.pick(pool) || exclude || '县人民政府办公室';
  };

  /* 人名生成统一走实体生成器（签名兼容旧调用） */
  C.personName = function (rng) { return E.personName(rng); };
  C.names.fgiven1 = E.pools.fgiven1.slice();
  C.names.fgiven2 = E.pools.fgiven2.slice();
  C.femaleName = function (rng) { return E.femaleName(rng); };
  /* 子女名随父姓（用户 2026-11-20「一家四口四个姓」纠偏） */
  C.childName = function (rng, surname, female) {
    return E.childName(rng, surname, female);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
