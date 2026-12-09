/* ============================================================
 * 部门事务清单（3.5.3.2 W 池「事务域」的落地形态）v2 —— 联网扩容版
 * 四条线共 110 条，依据真实部门职责（政府办/发改/财政/公安）。
 * ============================================================ */
(function (root) {
  'use strict';
  var ST = root.ST = root.ST || {};
  var C = ST.content = ST.content || {};

  /* 文案中的协作单位从与职位相同的机构表取，退役机构不再从槽位回流。 */
  var I = ST.cfg.institutions, P = ST.cfg.posts;
  var PEERS = { town:I.town.concat(Object.keys(I.dispatch).map(function (k) {
    return I.dispatch[k];
  }), ['民众代表大会主席团']) };
  [['county','县'],['city','市'],['province','省'],['central','']].forEach(function (row) {
    var band = row[0], prefix = row[1];
    var offices = I.pool(band,true).map(function (name) { return prefix + name; })
      .concat(['办公室','组织部','宣传部','统一战线工作部','政法委员会','政策研究室','网信办']
        .map(function (name) { return P.partyDeptLabel(band,name); }),
        [prefix + P.sysOrgan('court',band), prefix + P.sysOrgan('procuratorate',band),
          prefix + (prefix ? '监察院' : '国家监察院'),
          (prefix || '中央') + '纪律检查委员会', (prefix || '全国') + '民众代表大会常务委员会']);
    PEERS[band] = Array.from(new Set(offices));
  });
  var UPPER = { town: 'county', county: 'city', city: 'province', province: 'central', central: 'central' };

  /* ④ 用户 m08530：跨部门事件必须合理——工程建造不能跨到卫健委。
   * cluster → 部门关键词映射：外部协作部门从 PEERS 里按事件所属领域簇过滤，
   * 抽不到同簇部门时才回退全池（宁缺不串味）。 */
  var CLUSTER_DEPTS = {
    agri_water: ['农业农村', '农业', '水利', '自然资源', '林业', '生态环境'],
    transport: ['交通', '公路', '运输'],
    commerce_soe: ['发展改革', '发改委', '财政', '国资', '金融', '税务', '经济'],
    /* 2026-11-25 tech 簇子串陷阱修复：「科技」不命中「科学技术局」（科学技术≠科技连续
     * 子串），「发改」不命中「发展和改革委员会」全称；裸词「发展」反而把「体育事业发展
     * 中心」「发展和改革委员会」一起捞进来。改用全称词；「经济」保留——县以上无部门含
     * 此词，镇级由经济发展办公室兼管科技事务（现实口径）。 */
    tech: ['技术发展', '发展改革', '发改委', '经济发展'],
    /* 「医保」是子串陷阱——「医疗保障局」不含连续片段「医保」，须用全称。 */
    livelihood: ['卫健', '民政', '教体', '教工委', '体育', '卫生', '社会保障', '教育', '社会事务'],
    /* 2026-11-25 用户裁定①：纪检/监察院也是平行系统，政法领域联动（司法巡察、
     * 政法系统违纪查处、府院联动）应能抽出纪委与监察院。 */
    justice: ['司法', '公安', '派出所', '政法', '法院', '检察', '纪律检查', '监察院', '信访'],
    culture: ['文旅', '文化', '旅游', '宣传'],
    /* 「城管」是子串陷阱——「城市管理局」不含连续片段「城管」，须用全称。 */
    urban: ['住建', '自然资源', '城市管理', '园林', '建设', '规划'],
    supply: ['供销'],
    archive: ['档案', '史志', '机要'],
    /* 2026-11-25 退役事件泛滥修复：去掉过宽的裸词「事务」——它会把「退役军人事务局/厅/部」
     * 误命中为机关事务类协作部门（实测各级 74/88 次退役命中来自此），导致镇长/总理都收到
     * 「退役军人事务局某人不岗」「来电三天没人接」。机关事务本口已有「机关事务/机关后勤/
     * 政办/办公/后勤」五个精确词，足以命中真正的机关事务服务中心/办公室。 */
    office_affairs: ['机关事务', '机关后勤', '政办', '办公', '后勤'],
    statistics: ['数统', '数据统计', '审计']
  };

  C.matters = {
    gov: [
      { code: 'G01', name: '公文核稿', kind: 'draft', slots: ['subject'] },
      { code: 'G02', name: '起草通知/方案', kind: 'draft', slots: ['subject', 'external'] },
      { code: 'G03', name: '会议筹备', kind: 'draft', slots: ['subject', 'days'] },
      { code: 'G04', name: '会议纪要与落实', kind: 'draft', slots: ['subject', 'external'] },
      { code: 'G05', name: '领导日程安排', kind: 'coordinate', slots: ['days'] },
      { code: 'G06', name: '接待与保障', kind: 'coordinate', slots: ['money', 'days'] },
      { code: 'G07', name: '值班与排班', kind: 'coordinate', slots: [] },
      { code: 'G08', name: '督查督办', kind: 'inspect', slots: ['subject', 'external'] },
      { code: 'G09', name: '整改销号', kind: 'inspect', slots: ['subject', 'deadline'] },
      { code: 'G10', name: '数据台账核对', kind: 'report', slots: ['external', 'days'] },
      { code: 'G11', name: '数据报送', kind: 'report', slots: ['external', 'deadline'] },
      { code: 'G12', name: '政府信息公开', kind: 'report', slots: ['subject'] },
      { code: 'G13', name: '政策文件解读', kind: 'draft', slots: ['subject'] },
      { code: 'G14', name: '信访事项转办', kind: 'dispute', slots: ['person', 'external'] },
      { code: 'G15', name: '建议提案办理', kind: 'dispute', slots: ['subject', 'days'] },
      { code: 'G16', name: '档案与保密检查', kind: 'inspect', slots: ['subject'] },
      { code: 'G17', name: '突发事件处置', kind: 'emergency', slots: ['subject', 'external'] },
      { code: 'G18', name: '应急预案演练', kind: 'coordinate', slots: ['external', 'days'] },
      { code: 'G19', name: '印章使用审批', kind: 'inspect', slots: [] },
      { code: 'G20', name: '公务用车调度', kind: 'coordinate', slots: [] },
      { code: 'G21', name: '机关政治学习', kind: 'coordinate', slots: ['money'] },
      { code: 'G22', name: '办公用品采购', kind: 'budget', slots: ['money'] },
      { code: 'G23', name: '经验做法总结', kind: 'draft', slots: ['subject'] },
      { code: 'G24', name: '跨部门协调', kind: 'coordinate', slots: ['subject', 'external'] },
      { code: 'G25', name: '群众诉求答复', kind: 'dispute', slots: ['person', 'deadline'] },
      { code: 'G26', name: '调研安排', kind: 'coordinate', slots: ['external', 'days'] },
      { code: 'G27', name: '年度目标考核', kind: 'inspect', slots: ['external'] },
      { code: 'G28', name: '政务舆情应对', kind: 'emergency', slots: ['subject', 'days'] }
    ],
    dev: [
      { code: 'D01', name: '五年规划编制', kind: 'draft', slots: ['subject', 'external'] },
      { code: 'D02', name: '年度计划下达', kind: 'draft', slots: ['subject'] },
      { code: 'D03', name: '专项规划衔接', kind: 'coordinate', slots: ['external'] },
      { code: 'D04', name: '项目审批', kind: 'inspect', slots: ['subject', 'external'] },
      { code: 'D05', name: '项目核准备案', kind: 'inspect', slots: ['subject'] },
      { code: 'D06', name: '概算调整', kind: 'budget', slots: ['money', 'external'] },
      { code: 'D07', name: '招标方案审核', kind: 'inspect', slots: ['money', 'days'] },
      { code: 'D08', name: '投资计划下达', kind: 'budget', slots: ['money', 'external'] },
      { code: 'D09', name: '项目进度调度', kind: 'coordinate', slots: ['subject', 'deadline'] },
      { code: 'D10', name: '竣工验收', kind: 'inspect', slots: ['subject', 'external'] },
      { code: 'D11', name: '价格监测预警', kind: 'report', slots: ['subject'] },
      { code: 'D12', name: '收费标准核定', kind: 'inspect', slots: ['money', 'external'] },
      { code: 'D13', name: '节能审查', kind: 'inspect', slots: ['subject', 'external'] },
      { code: 'D14', name: '双碳考核', kind: 'report', slots: ['external'] },
      { code: 'D15', name: '电力与能源保供', kind: 'emergency', slots: ['external', 'subject'] },
      { code: 'D16', name: '信用修复', kind: 'dispute', slots: ['person'] },
      { code: 'D17', name: '营商环境评价', kind: 'report', slots: ['external'] },
      { code: 'D18', name: '失信问题治理', kind: 'inspect', slots: ['external', 'person'] },
      { code: 'D19', name: '要素保障协调', kind: 'coordinate', slots: ['external', 'subject'] },
      { code: 'D20', name: '产业目录执行', kind: 'inspect', slots: ['subject'] },
      { code: 'D21', name: '开发区考核', kind: 'report', slots: ['external'] },
      { code: 'D22', name: '储备粮管理', kind: 'inspect', slots: ['money', 'external'] },
      { code: 'D23', name: '应急物资保供', kind: 'emergency', slots: ['money', 'days'] },
      { code: 'D24', name: '经济运行分析', kind: 'report', slots: ['external', 'deadline'] },
      { code: 'D25', name: '对口支援协调', kind: 'coordinate', slots: ['money', 'external'] },
      { code: 'D26', name: '统计数据会审', kind: 'report', slots: ['external', 'days'] }
    ],
    fin: [
      { code: 'F01', name: '预算编制', kind: 'budget', slots: ['subject', 'external', 'deadline'] },
      { code: 'F02', name: '预算调整', kind: 'budget', slots: ['money', 'external'] },
      { code: 'F03', name: '部门预算审核', kind: 'inspect', slots: ['money', 'external'] },
      { code: 'F04', name: '预算公开', kind: 'report', slots: ['deadline'] },
      { code: 'F05', name: '资金拨付', kind: 'budget', slots: ['money', 'external'] },
      { code: 'F06', name: '用款计划审核', kind: 'budget', slots: ['money'] },
      { code: 'F07', name: '国库集中支付', kind: 'budget', slots: ['money', 'external'] },
      { code: 'F08', name: '国库对账', kind: 'report', slots: ['external', 'days'] },
      { code: 'F09', name: '非税收入稽查', kind: 'inspect', slots: ['money', 'external'] },
      { code: 'F10', name: '票据管理检查', kind: 'inspect', slots: ['money'] },
      { code: 'F11', name: '土地出让金核算', kind: 'budget', slots: ['money', 'external'] },
      { code: 'F12', name: '财政监督检查', kind: 'inspect', slots: ['external', 'money'] },
      { code: 'F13', name: '审计配合', kind: 'inspect', slots: ['external', 'days'] },
      { code: 'F14', name: '绩效评价', kind: 'report', slots: ['subject', 'money'] },
      { code: 'F15', name: '专项资金清理', kind: 'inspect', slots: ['money', 'external'] },
      { code: 'F16', name: '债务限额申报', kind: 'budget', slots: ['money', 'external'] },
      { code: 'F17', name: '债券发行准备', kind: 'budget', slots: ['money', 'deadline'] },
      { code: 'F18', name: '化债方案', kind: 'draft', slots: ['money', 'external'] },
      { code: 'F19', name: '融资平台监管', kind: 'inspect', slots: ['money', 'external'] },
      { code: 'F20', name: '国有资产盘点', kind: 'inspect', slots: ['money'] },
      { code: 'F21', name: '公物仓调剂', kind: 'coordinate', slots: ['money'] },
      { code: 'F22', name: '政府采购计划', kind: 'inspect', slots: ['money', 'external'] },
      { code: 'F23', name: '采购方式审批', kind: 'inspect', slots: ['money'] },
      { code: 'F24', name: '采购质疑投诉', kind: 'dispute', slots: ['person', 'money'] },
      { code: 'F25', name: '惠民补贴发放', kind: 'budget', slots: ['money', 'person'] },
      { code: 'F26', name: '社保资金审核', kind: 'budget', slots: ['money', 'external'] },
      { code: 'F27', name: '涉农资金整合', kind: 'coordinate', slots: ['money', 'external'] },
      { code: 'F28', name: '三保与库款保障', kind: 'emergency', slots: ['money', 'deadline'] }
    ],
    pub: [
      { code: 'P01', name: '案件办理', kind: 'inspect', slots: ['subject', 'deadline'] },
      { code: 'P02', name: '案卷评查', kind: 'inspect', slots: ['subject', 'external'] },
      { code: 'P03', name: '追逃布控', kind: 'emergency', slots: ['person', 'days'] },
      { code: 'P04', name: '治安重点整治', kind: 'inspect', slots: ['subject', 'external'] },
      { code: 'P05', name: '特种行业检查', kind: 'inspect', slots: ['external', 'place'] },
      { code: 'P06', name: '危爆物品管控', kind: 'inspect', slots: ['place', 'days'] },
      { code: 'P07', name: '交通秩序整治', kind: 'coordinate', slots: ['place', 'days'] },
      { code: 'P08', name: '事故处理', kind: 'dispute', slots: ['person', 'deadline'] },
      { code: 'P09', name: '车驾管业务', kind: 'report', slots: ['subject'] },
      { code: 'P10', name: '出入境管理', kind: 'report', slots: ['person'] },
      { code: 'P11', name: '网络安全检查', kind: 'inspect', slots: ['external', 'place'] },
      { code: 'P12', name: '等级保护测评', kind: 'inspect', slots: ['external', 'days'] },
      { code: 'P13', name: '禁毒专项行动', kind: 'emergency', slots: ['person', 'days'] },
      { code: 'P14', name: '反恐演练', kind: 'coordinate', slots: ['place', 'days'] },
      { code: 'P15', name: '执法监督', kind: 'inspect', slots: ['subject', 'person'] },
      { code: 'P16', name: '案件审核', kind: 'inspect', slots: ['subject', 'deadline'] },
      { code: 'P17', name: '行政复议', kind: 'dispute', slots: ['person', 'deadline'] },
      { code: 'P18', name: '监所检查', kind: 'inspect', slots: ['place', 'external'] },
      { code: 'P19', name: '留置看护勤务', kind: 'coordinate', slots: ['person', 'days'] },
      { code: 'P20', name: '警务督察', kind: 'inspect', slots: ['person'] },
      { code: 'P21', name: '作风整顿', kind: 'draft', slots: ['subject'] },
      { code: 'P22', name: '投诉核查', kind: 'dispute', slots: ['person', 'deadline'] },
      { code: 'P23', name: '装备采购', kind: 'budget', slots: ['money', 'external'] },
      { code: 'P24', name: '办案经费管理', kind: 'budget', slots: ['money'] },
      { code: 'P25', name: '所队建设改造', kind: 'budget', slots: ['money', 'place'] },
      { code: 'P26', name: '与检法监衔接', kind: 'coordinate', slots: ['external', 'person'] },
      { code: 'P27', name: '警务舆情应对', kind: 'emergency', slots: ['subject', 'days'] },
      { code: 'P28', name: '大型活动安保', kind: 'coordinate', slots: ['external', 'days', 'money'] }
    ]
  };

  /* ④ 用户 m08530：跨部门要合理。pickExternal 支持 cluster 参数——
   * 事件带 cluster 时，先从 PEERS 里筛同领域簇的部门；抽空才回退全池。 */
  C.pickExternal = function (rng, band, selfName, cluster) {
    var peerBand = rng.next() < 0.20 ? (UPPER[band] || band) : band;
    var all = (PEERS[peerBand] || PEERS.county).filter(function (n) {
      return !selfName || n.indexOf(selfName) < 0;
    });
    if (!all.length) all = PEERS.county.slice();
    /* 有 cluster 时按领域簇筛；筛不到就返回泛称，绝不回退全池随机
     * （用户 m12979：内部资产管理摸底盘绝不能配「镇司法所」）。 */
    if (cluster && CLUSTER_DEPTS[cluster] && CLUSTER_DEPTS[cluster].length) {
      var kw = CLUSTER_DEPTS[cluster];
      var same = all.filter(function (n) {
        for (var i = 0; i < kw.length; i++) if (n.indexOf(kw[i]) >= 0) return true;
        return false;
      });
      if (same.length) return { name: same[rng.int(same.length)], band: peerBand, same: true };
      return { name: '相关单位', band: peerBand, same: false };
    }
    return { name: all[rng.int(all.length)], band: peerBand };
  };

  C.PEERS = PEERS;
  C.CLUSTER_DEPTS = CLUSTER_DEPTS;   /* 供 _dev/_optfit.js 审计对口关系 */
})(typeof window !== 'undefined' ? window : global);
