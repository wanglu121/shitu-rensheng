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
  /* 专有词表（2026-12-28 wang 定：部门/条线匹配不用正则）：
   * line id 枚举 + 部门名 -> line 显式映射。词条为机关专名/短名，
   * 含合并职能旧名（只作识别，不生成独立线）；匹配取最长命中词条，
   * 地名/辖区前缀不影响（「随云县民政局」「潮阳市委组织部」）。
   * 新增部门名只往表里加词条，不写模式。 */
  I.LINE_IDS = ['gov','govOffice','dev','edu','tech','health','data','fsr',
    'fin','pub','natres','mca','justice','hrss','mee','water','housing',
    'transport','agri','culture','mem','audit','tax','tobacco','power',
    'office','org','prop','united','polaff','cyber','policy','superv',
    'court','proc','npc'];
  var DEPT_VOCAB = {
    gov: ['人民政府','政务院','镇政府','乡政府','街道办事处'],
    govOffice: ['人民政府办公室','人民政府办公厅','政务院办公厅','政府办公室',
      '政府办公厅','人民政府秘书长','政务院秘书长','信访局','信访办公室',
      '机关事务管理局','机关事务管理中心'],
    dev: ['发展改革委员会','发展和改革委员会','发改委','商务局','商务厅',
      '商务部','市场监督管理局','市场监督管理厅','市场监督管理总局','市场管理局'],
    edu: ['教育和体育工作委员会','教育和体育局','教体局','教体厅','教工委',
      '教育局','教育厅','教育部','体育局','体育厅'],
    tech: ['技术发展局','技术发展厅','技术发展部','工业和信息化局',
      '工业和信息化厅','工业和信息化部','工信局','工信厅','工信部',
      '科学技术局','科学技术厅','科学技术部','知识产权局'],
    health: ['卫生健康委员会','卫健委','医疗保障局','医保局'],
    data: ['数据统计局','数统局','统计局','统计事务中心','数据局'],
    fsr: ['金融资产监督管理局','金融资产监督管理委员会','金融监督管理总局',
      '金融监督管理局','金融监管局','国有资产监督管理委员会','国资委'],
    fin: ['财政局','财政厅','财政部'],
    pub: ['公安局','公安厅','公安部','派出所'],
    natres: ['自然资源局','自然资源厅','自然资源部','自然资源和规划局',
      '林业局','林草局'],
    mca: ['民政局','民政厅','民政部','退役军人事务局','退役军人事务厅',
      '退役军人事务部'],
    justice: ['司法局','司法厅','司法部'],
    hrss: ['人力资源和社会保障局','人力资源和社会保障厅',
      '人力资源和社会保障部','人社局','人社厅'],
    mee: ['生态环境局','生态环境厅','生态环境部','环保局','环保厅'],
    water: ['水利局','水利厅','水利部'],
    housing: ['住房和城乡建设局','住房和城乡建设厅','住房和城乡建设部',
      '住建局','住建厅','住建部'],
    transport: ['交通运输局','交通运输厅','交通运输部','交通局','交通厅'],
    agri: ['农业农村局','农业农村厅','农业农村部'],
    culture: ['文化和旅游局','文化和旅游厅','文旅局','文旅厅','文旅部','文物局'],
    mem: ['应急管理局','应急管理厅','应急管理部','应急局','应急厅',
      '消防救援局','消防救援总队','消防救援支队','矿山安全监察局'],
    audit: ['审计局','审计厅','审计署'],
    tax: ['税务局','税务总局','税务分局','税务所'],
    tobacco: ['烟草专卖局','烟草公司'],
    power: ['供电公司','电网公司','国家电网','电力公司','供电局'],
    office: ['委员会办公厅','委员会办公室','中央办公厅','省委办公厅',
      '市委办公厅','省委办公室','市委办公室','县委办公室','镇委员会办公室',
      '委员会秘书长','省委秘书长','市委秘书长','档案局','档案馆','机关工委',
      '社会工作部','保密局','街道工委会'],
    org: ['组织部','编制委员会办公室','机构编制委员会办公室','老干部局'],
    prop: ['宣传部','广播电视局','广电局','广电总局','新闻出版署','版权局'],
    united: ['统一战线工作部','统战部','民族宗教事务局','民族宗教事务委员会'],
    polaff: ['政法委员会','政法委'],
    cyber: ['网络安全和信息化委员会办公室','网信办'],
    policy: ['政策研究室','政研室'],
    superv: ['纪律检查委员会','纪律委员会','纪委','监察委员会','监察室',
      '工委会纪工委','纪工委'],
    court: ['人民法院','人民法庭'],
    proc: ['人民检察院','检察室'],
    npc: ['民众代表大会常务委员会','民众代表大会','民代会','民大常委会',
      '工委会民大工委','民大工委','民大']
  };
  /* 乡镇/街道内设单位归政府综合（座位池接管，此处只定条线归属）。 */
  I.town.concat(I.streetUnits).forEach(function (n) {
    if (DEPT_VOCAB.gov.indexOf(n) < 0) DEPT_VOCAB.gov.push(n);
  });
  /* 词条按长度降序预排：最长命中胜出（「人民政府办公室」不被
   * 「人民政府」吞、「网络安全和信息化委员会办公室」不被
   * 「委员会办公室」吞、「编制委员会办公室」不被「委员会办公室」吞）。 */
  var VOCAB_ENTRIES = [];
  Object.keys(DEPT_VOCAB).forEach(function (line) {
    DEPT_VOCAB[line].forEach(function (name) {
      VOCAB_ENTRIES.push({ name: name, line: line });
    });
  });
  VOCAB_ENTRIES.sort(function (a, b) { return b.name.length - a.name.length; });
  I.deptVocab = DEPT_VOCAB;
  I.lineOf = function (name) {
    var n = String(name || '').split(' ').join('').split('\u3000').join('');
    if (!n) return null;
    for (var i = 0; i < VOCAB_ENTRIES.length; i++)
      if (n.indexOf(VOCAB_ENTRIES[i].name) >= 0) return VOCAB_ENTRIES[i].line;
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
    if (band === 'town') return String(name || '').slice(-4) === '人民政府' ? I.town : [];
    if (String(name || '').indexOf('街道') >= 0) return String(name || '').slice(-3) === '办事处' ? I.streetUnits : [];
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
    if (['court','proc','superv','npc'].indexOf(line) >= 0 && kind !== 'staff' && kind !== 'clerk') return result;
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
    var u = String(unit || '');
    var t = (u.indexOf('支队') >= 0 || u.indexOf('大队') >= 0 ||
      u.slice(-3) === '执法队') ? '队长' :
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
