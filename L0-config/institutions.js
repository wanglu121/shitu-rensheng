/* F4–F11: names, paths and functional lines shared by entry, appointments and events. */
(function (ST) {
  'use strict';
  var I = {}, D = ST.cfg.institutionData;
  var B = ['county', 'city', 'province', 'central'];
  function row(local, province, central) { return [local, local, province, central]; }
  I.gov = {
    govOffice: ['人民政府办公室','人民政府办公室','人民政府办公厅','政务院办公厅'],
    dev: row('发展改革委员会','发展改革委员会','发展改革委员会'),
    edu: row('教体局','教育和体育工作委员会','教育和体育工作委员会'),
    tech: row('技术发展局','技术发展厅','技术发展部'),
    health: row('卫生健康委员会','卫生健康委员会','卫生健康委员会'),
    data: row('数据统计局','数据统计局','数据统计局'),
    fsr: ['金融资产监督管理局','金融资产监督管理委员会','金融资产监督管理委员会','金融资产监督管理委员会'],
    fin: row('财政局','财政厅','财政部'), pub: row('公安局','公安厅','公安部'),
    natres: row('自然资源局','自然资源厅','自然资源部'),
    mca: row('民政局','民政厅','民政部'), justice: row('司法局','司法厅','司法部'),
    hrss: row('人力资源和社会保障局','人力资源和社会保障厅','人力资源和社会保障部'),
    mee: row('生态环境局','生态环境厅','生态环境部'),
    water: row('水利局','水利厅','水利部'),
    housing: row('住房和城乡建设局','住房和城乡建设厅','住房和城乡建设部'),
    transport: row('交通运输局','交通运输厅','交通运输部'),
    agri: row('农业农村局','农业农村厅','农业农村部'),
    culture: row('文化和旅游局','文化和旅游厅','文旅部'),
    mem: row('应急管理局','应急管理厅','应急管理部'),
    audit: row('审计局','审计厅','审计署'), tax: row('税务局','税务局','税务总局'),
    tobacco: row('烟草专卖局','烟草专卖局','烟草专卖局'),
    power: row('供电公司','电网公司','国家电网')
  };
  I.town = ['经济发展办公室','社会事务办公室','综合治理办公室','平安建设办公室',
    '便民服务中心','综合行政执法队','农业农村服务中心'];
  I.dispatch = { court: '人民法庭', procuratorate: '检察室', supervisory: '监察室', police: '派出所' };
  I.street = { party: '工委会', gov: '办事处', peoplecongress: '民大工委' };
  /* 街道四办一队（F5补充，2026-12-23 wang批准）：综合治理=党政+党建、
   * 社会事务=民政社区物业、平安建设=综治网格、城市管理=街道核心口。 */
  I.streetUnits = ['综合治理办公室','社会事务办公室','平安建设办公室','城市管理办公室','综合行政执法队'];
  var aliases = {
    dev: /发改委|发展改革|商务[局部厅]|市场(?:监督)?管理/,
    govOffice: /人民政府(?:办公室|办公厅|秘书长)|政府[办办公厅]|政务院(?:办公厅|秘书长)|信访局|机关事务管理局/,
    tech: /技术发展|工业和信息化|工信[局厅部]|科学技术[部局厅]|知识产权局/,
    health: /卫健委|卫生健康|医疗保障|医保局/,
    edu: /教育和体育|教育[局厅部]|教体[局厅]|教工委|体育[局厅]/,
    data: /数据统计|数统局|统计[局事务中心]|数据局/,
    fsr: /金融资产|金融监督管理|金融监管局|国有资产监督|国资委/,
    office: /(?:省委|市委|县委|镇委员会|委员会|中央)(?:办公厅|办公室)|(?:省委|市委|中央委员会|委员会中央)秘书长|档案[局馆]|机关工委|社会工作部|保密局/,
    org: /组织部|编制委员会办公室|老干部局/,
    prop: /宣传部|广电[局总]|新闻出版署|版权局/,
    united: /统一战线工作部|统战部|民族宗教事务/,
    polaff: /政法委员会|政法委/,
    cyber: /网信办/,
    policy: /政策研究室|政研室/,
    pub: /公安[局部厅]|派出所/,
    mca: /民政[局部厅]|退役军人事务/,
    natres: /自然资源|林业局|林草局/,
    hrss: /人力资源和社会保障|人社[局厅]/,
    mee: /生态环境|环保[局厅]/,
    housing: /住房和城乡建设|住建[局部厅]/,
    culture: /文化和旅游|文旅[局厅部]|文物局/,
    water: /水利[局厅部]/,
    mem: /应急管理|应急[局厅]|消防救援|矿山安全监察/,
    power: /供电公司|(?:国家)?电网/,
    tobacco: /烟草/,
    court: /人民法[院庭]/, proc: /检察[院室]/,
    superv: /纪律检查委员会|纪律委员会|纪委|监察委员会|监察室|纪工委/,
    npc: /民众代表大会|民代会|民大工委/,
    fin: /财政[局厅部]/, audit: /审计[局厅署]/, tax: /税务[局总]/,
    justice: /司法[局厅部]/, transport: /交通运输/, agri: /农业农村/
  };
  var keys = Object.keys(aliases);
  I.lineOf = function (name) {
    var n = String(name || '');
    // The same suffix can be part of a business unit's name, so match the parent office first.
    if (aliases.office.test(n)) return 'office';
    if (aliases.govOffice.test(n)) return 'govOffice';
    for (var i = 0; i < keys.length; i++) if (aliases[keys[i]].test(n)) return keys[i];
    if (/街道工委会/.test(n)) return 'office';
    if (/街道办事处|人民政府$|^政务院$/.test(n) || I.town.indexOf(n) >= 0 || I.streetUnits.indexOf(n) >= 0) return 'gov';
    return null;
  };
  I.pool = function (band, leaders) {
    var i = B.indexOf(band);
    if (i < 0) return [];
    return Object.keys(I.gov).filter(function (k) { return leaders || k !== 'tobacco' && k !== 'power'; })
      .map(function (k) { return I.gov[k][i]; });
  };
  /* 电网/烟草不设内设机构（F6.4 差异条，2026-12-23 wang 裁定补副手保职级
   * 连贯）：整机构只出负责人＋副手两档（正职 L-2、副手 L-3），不生成
   * 股/科/处/司岗，科员亦不直入（pool(band,false) 排除，见上）。 */
  I.leaderOnly = function (name) { return ['power','tobacco'].indexOf(I.lineOf(name)) >= 0; };
  I.nameOf = function (line, band) {
    return I.gov[line] && I.gov[line][B.indexOf(band)] || '';
  };
  I.units = function (name, band) {
    var key = I.lineOf(name);
    if (band === 'town') return /人民政府$/.test(name) ? I.town : [];
    if (/街道/.test(name)) return /办事处$/.test(name) ? I.streetUnits : [];
    if (key === 'court') return ['立案庭','刑事审判庭','民生审判庭','审判监督庭','执行局',
      band === 'county' || band === 'city' ? '办公室' : '办公厅'];
    if (key === 'proc') return ['民事检察','刑事检察','侦察'].map(function (x) { return x + (band === 'central' ? '厅' : '局'); })
      .concat(band === 'central' ? '办公厅' : '办公室');
    /* 监察委员会6室（F6.3）：派驻纪检监察组挂驻各部门，不是监察委员会内设。 */
    if (key === 'superv') return ['综合办公室','案件监督管理室','信访室','监督检察室','案件审理室','审查调查室'];
    /* 民大3工委会+6专委会县/市/省/中央各级一致（F6.3）；只到工委/专委会
     * 主任副主任层作退休落点，不补内设梯队（wang 2026-12-23）。 */
    if (key === 'npc') return ['代表工作委员会','法制工作委员会','预算工作委员会',
      '宪法和法律委员会','监察和司法委员会','财政经济委员会','环境与资源保护委员会','农业与农村委员会','社会建设委员会'];
    return (D.units[band] || {})[key] || [];
  };
  I.pickPath = function (rng, band, name, lv, kind, prefer) {
    var data = I.units(name, band), isFlat = Array.isArray(data);
    var fields = ['mid','sec','sub'], result = { mid:'', sec:'', sub:'' };
    var max = { town:2, county:2, city:4, province:6, central:8 }[band];
    var line = I.lineOf(name);
    if (/^(court|proc|superv|npc)$/.test(line || '') && kind !== 'staff' && kind !== 'clerk') return result;
    if (lv > max || (band === 'town' && kind !== 'staff' && kind !== 'clerk' && lv > 2)) return result;
    /* 设定内设到科（wang 2026-12-22 裁定按设定）：中央司-处-科，
     * 科员直系领导为科长。 */
    var depth = band === 'central' ? (lv <= 4 ? 3 : lv <= 6 ? 2 : 1) :
      band === 'province' && lv <= 4 ? 2 : 1;
    for (var i = 0; i < depth && data; i++) {
      var all = Array.isArray(data) ? data : Object.keys(data);
      if (lv === 2 && band === 'county' && line === 'org' && kind === 'inner') all = all.filter(function (n) { return n !== '老干部股'; });
      if (lv === 8 && band === 'central' && line === 'org' && i === 0) all = all.filter(function (n) { return n !== '老干部局'; });
      if (!all.length) break;
      var n = prefer && all.indexOf(prefer[fields[i]]) >= 0 ? prefer[fields[i]] : rng.pick(all);
      result[fields[i]] = n;
      data = isFlat || Array.isArray(data) ? null : data[n];
    }
    return result;
  };
  I.unitTitle = function (unit, deputy) {
    var t = /支队|大队|执法队$/.test(unit) ? '队长' :
      ({ 股:'股长', 科:'科长', 处:'处长', 司:'司长', 局:'局长', 庭:'庭长', 厅:'厅长', 所:'所长' })[String(unit).slice(-1)] || '主任';
    return (deputy ? '副' : '') + t;
  };
  var fieldKey = { govOffice:'政府办公室', dev:'发改委', fin:'财政局', pub:'公安局', justice:'司法局',
    mca:'民政局', hrss:'人社局', mee:'生态环境局', housing:'住建局', natres:'自然资源局',
    audit:'审计局', data:'数统局', fsr:'金融资产局', tax:'税务局', transport:'交通运输局', mem:'应急管理局',
    agri:'农业农村局', water:'水利局', tobacco:'烟草', edu:'教体局', tech:'技术发展部', culture:'文旅局', health:'卫健委' };
  I.fields = function (band) { return D.fields.assignments[band] || {}; };
  I.fieldOf = function (line) { return D.fields.deptToField[fieldKey[line]] || ''; };
  ST.cfg.institutions = I;
})(typeof window !== 'undefined' ? window.ST : global.ST);
