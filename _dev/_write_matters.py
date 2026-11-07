# -*- coding: utf-8 -*-
import io
content = u'''/* ============================================================
 * 部门事务清单（3.5.3.2 W 池「事务域」的落地形态）v2 —— 联网扩容版
 * 四条线共 110 条，依据真实部门职责（政府办/发改/财政/公安）。
 * ============================================================ */
(function (root) {
  'use strict';
  var ST = root.ST = root.ST || {};
  var C = ST.content = ST.content || {};

  var PEERS = {
    town: ['镇政府党政办', '镇财政所', '镇派出所', '镇司法所', '镇农业服务中心', '镇便民服务中心'],
    county: ['县财政局', '县发展和改革委员会', '县统计局', '县审计局', '县生态环境局',
             '县自然资源和规划局', '县农业农村局', '县卫生健康委员会', '县市场监督管理局',
             '县住房和城乡建设局', '县交通运输局', '县教育局', '县民政局', '县应急管理局',
             '县医疗保障局', '县税务局'],
    city: ['市财政局', '市发展和改革委员会', '市统计局', '市审计局', '市生态环境局',
           '市自然资源和规划局', '市农业农村局', '市卫生健康委员会', '市市场监督管理局',
           '市住房和城乡建设局', '市交通运输局', '市教育局', '市民政局', '市应急管理局',
           '市医疗保障局', '市税务局'],
    province: ['省财政厅', '省发展和改革委员会', '省统计局', '省审计厅', '省生态环境厅',
               '省自然资源厅', '省农业农村厅', '省卫生健康委员会', '省市场监督管理局',
               '省住房和城乡建设厅', '省交通运输厅', '省教育厅', '省民政厅', '省应急管理厅',
               '省医疗保障局', '省税务局'],
    national: ['财政部', '国家发展和改革委员会', '国家统计局', '审计署', '生态环境部',
               '自然资源部', '农业农村部', '国家卫生健康委员会', '国家市场监督管理总局',
               '住房和城乡建设部', '交通运输部', '教育部', '民政部', '应急管理部',
               '国家医疗保障局', '国家税务总局']
  };
  var UPPER = { town: 'county', county: 'city', city: 'province', province: 'national', national: 'national' };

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
      { code: 'G21', name: '机关党建活动', kind: 'coordinate', slots: ['money'] },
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

  C.pickExternal = function (rng, band, selfName) {
    var peerBand = rng.next() < 0.20 ? (UPPER[band] || band) : band;
    var pool = (PEERS[peerBand] || PEERS.county).filter(function (n) {
      return !selfName || n.indexOf(selfName) < 0;
    });
    if (!pool.length) pool = PEERS.county;
    return { name: pool[rng.int(pool.length)], band: peerBand };
  };

  C.PEERS = PEERS;
})(typeof window !== 'undefined' ? window : global);
'''
io.open('L5-content/matters.js', 'w', encoding='utf-8').write(content)
print('written, chars=', len(content))
