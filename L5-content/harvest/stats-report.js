/* ============================================================================
 * L5-content/harvest/stats-report.js —— 统计报送语料包（第二波收割产物）
 * 由 _dev/harvest-events.js 从活跃目录原样收割：正文/选项文案不动，
 * 档位标签（tier/decide）剥除，改声明动作 act；运行时由 event-catalog.js 按位派生。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};
  ST.content.harvest["stats-report"] =
[
 {
  "id": "dev.P6.a",
  "line": "data",
  "ownerLine": "data",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 1,
  "cluster": "statistics",
  "source": "bureau",
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "place": {
    "kind": "place"
   },
   "subject": {
    "kind": "word"
   }
  },
  "title": "统计增速差异与干预线索分开核查",
  "body": "{place}的{subject}增速与原始报表和交叉校验资料不一致。数据统计机关先核清统计口径与修订记录，涉嫌干预的线索另按管辖移送，不用责任推断替代数据核验。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对原始报表、修订日志与交叉资料，依法形成数据更正意见；涉嫌干预的证据另按管辖移送"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先更正凭证完整的数据，待核部分单列来源与期限，责任线索另行移送"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保存报送版本和待核差异，按统计核验程序复核，不预定人员责任"
   },
   {
    "act": "push",
    "mods": {},
    "text": "改写原始版本，编造口径解释掩盖数据失实"
   }
  ],
  "bandGate": [
   "county"
  ],
  "version": 4,
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "govofficef.C4.j",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "公共机构报了节能成绩，电表读数却缺半个月",
  "body": "设备停运和计量故障的时间分不开，汇总材料把缺测期直接计成零使用。",
  "opts": [
   {
    "act": "verify",
    "text": "核对停运与抄表档案，补测或报告缺口，并按可比期比较",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公布可核时段，缺测期暂不计入节能考核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "标注数据缺口并请技术人员校验计量原因",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "沿用缺测为零的算法，按全年全部达到报送",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "govOffice",
  "ownerLine": "govOffice",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "waterf.C4.e",
  "source": "cross",
  "cluster": "agri_water",
  "title": "上下游对一次试放水的观测口径不一致",
  "body": "上游记录开闸时刻，下游记录过境流量。生态补水试行方案需要决定下一轮安排。",
  "opts": [
   {
    "act": "verify",
    "text": "对齐时间戳和断面位置，用水位与流量过程核实到水情况",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "用两个都有记录的断面完成小范围试放，延后扩大",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交不同口径的链条说明，请流域调度单位核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把开闸量直接算成下游到水量，按足额生态补水发布结果",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "waterf.C4.i",
  "source": "own",
  "cluster": "agri_water",
  "title": "新取水点影响了枯水期流量核算",
  "body": "拟用水单位按年均供给量测算，影响断面在冬末已有几次低水位。",
  "opts": [
   {
    "act": "verify",
    "text": "用枯水期实测和生态最低流量重核取水范围并提出监测约束",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "缩小试取水量并锁定枯水期限供量，待完整观测后再评估",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "列明断面观测缺口，请主管按法定条件复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "只提交年均数字，隐去枯水月的短缺记录",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "dataf.C4.a",
  "source": "own",
  "cluster": "statistics",
  "title": "工业报表出现同一批企业两次",
  "body": "一家企业迁移登记，旧地址和新地址都填了本季度产值。两地都等着拿这批数据编简报。",
  "opts": [
   {
    "act": "verify",
    "text": "按统一代码、经营发生地和期间逐户对照，保留调整前后明细",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核掉已确认的重复户，其余列暂估并标明修订日期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "锁定两版原始报表，请统计业务负责人核定跨区归属",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "保留两地都认可的数字，同时计入两处增长",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "dataf.C4.c",
  "source": "cross",
  "cluster": "statistics",
  "title": "政务数据共享申请把辅助字段也列进去了",
  "body": "申请方要核验就学资格，表中还搭载通讯录、详细病历和家庭成员完整证件号。",
  "opts": [
   {
    "act": "verify",
    "text": "逐项核定共享依据和必要字段，用验证结果替代整表并建立访问审计",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先试跑无敏感字段的脱敏样本，延后接入需要会签的字段",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记超范围字段，等待授权依据明确后再接通接口",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "为缩短接入工期按原表整库开通，不保存终端访问记录",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "dataf.C4.e",
  "source": "own",
  "cluster": "statistics",
  "title": "数据目录标成实时，接口一直在返上月记录",
  "body": "三个协作系统把目录的实时标识当成决策依据，技术方说月底才会统一校正。",
  "opts": [
   {
    "act": "verify",
    "text": "比对更新时间与调用日志，修订目录时效标识并逐家回执",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先改关键查询场景并停用过期结果，其他接口分批修订",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将时效争议登记并提示调用方暂勿据此决定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "维持实时标签，把接口返回的时间改成当天",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "dataf.C4.g",
  "source": "own",
  "cluster": "statistics",
  "title": "固定资产投资增量大半来自一次口径变更",
  "body": "汇总表把上期未入表的项目集中纳入本期，使用者容易误判为新开工加速。",
  "opts": [
   {
    "act": "verify",
    "text": "区分新增与范围变更，提供同口径对照和修订说明",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公布不受变更影响的指标，延后涉及历史补核的分项",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留差异底表，提请核定跨期计算方式",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把新增入表全算成当期新增长并删去范围说明",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "dataf.C4.h",
  "source": "own",
  "cluster": "statistics",
  "title": "审批系统和统计底表的地区代码不一致",
  "body": "调整区划后两个旧代码未停用，新增项目可能落入已撤销的统计单元。",
  "opts": [
   {
    "act": "verify",
    "text": "逐条映射区划变动，核对涉及项目并设置版本验证规则",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修订新增记录，存量按现有报告周期滚动校对",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "标注编码不一致，按正式区划版本申请批量复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把未知代码全部归到同一个区，出表前不再保留原值",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "dataf.C4.j",
  "source": "bureau",
  "cluster": "statistics",
  "title": "调查回访只覆盖了填报最快的企业",
  "body": "复核报告显示高一致率，但晚报与更正多的样本没有被抽查。",
  "opts": [
   {
    "act": "verify",
    "text": "按填报模式分层重抽，核查更正记录并重算一致率",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补查数据差异最大的样本，报告注明不是整库结论",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存抽样规则和覆盖限制，提请重新核定复核规模",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "保持原来的样本和结论，删去填报速度对抽样的影响说明",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "dataf.C4.l",
  "source": "own",
  "cluster": "statistics",
  "title": "{place}统计年鉴的历史序列被覆盖",
  "body": "工作底表误用了最新行政区划，不少旧年度的原始分项已被移动到新代码下。",
  "opts": [
   {
    "act": "verify",
    "text": "根据每年区划版本恢复原序列，另制可比表并发布修订对照",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复待出版表格，其他历史表按原快照分批修复",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "固定本次错误版本，暂停替换并申请读取历史底表",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把最新区划倒填到旧年，删除版本差异说明",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "dataf.C4.m",
  "source": "own",
  "cluster": "statistics",
  "title": "普查回传的离线补录和主表出现两套时间",
  "body": "技术日志的上传时点正常，原始访查表日期却落在不同调查窗口。",
  "opts": [
   {
    "act": "verify",
    "text": "比对访查日期和离线记录，区分迟报与补录并重算审核范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认原始记录完整的样本，其余单列待复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存两套时点及导出批次，报请核定最终统计窗口",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "批量把访查日改成上传日，绕开超期校验",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "dataf.C4.n",
  "source": "cross",
  "cluster": "statistics",
  "title": "两个部门发布的{place}就业增量差了一倍",
  "body": "一套按参保登记地计数，另一套按调查对象居住地加权，发布会共用同一标题。",
  "opts": [
   {
    "act": "verify",
    "text": "协调核对抽样范围和登记定义，保留不同指标并注明适用场景",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布口径清楚的分项，联合通稿按对照结果更新",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留两方底表，请发布单位核定指标与引用规则",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "挑较高的一套写进联合通稿，两种口径统一标作新增就业",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "dataf.C4.o",
  "source": "people",
  "cluster": "statistics",
  "title": "居民填报后发现家庭成员被串到隔壁门牌",
  "body": "纠错窗口快关闭，基层登记员说不确定是门牌变更还是系统合并问题。",
  "opts": [
   {
    "act": "verify",
    "text": "核对变更前门牌与访查凭证，依程序纠正关联并反馈当事人",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先冻结受影响住户的汇总记录，按证据齐备顺序复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记差错和证据缺口，请调查负责人保留纠错通道",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "直接把两户合成一个样本，沿用当前成员名单结案",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "dataf.C4.p",
  "source": "people",
  "cluster": "statistics",
  "title": "无障碍地图的开放数据里还有已撤掉的服务点",
  "body": "使用者按地图去了两个地方都没找到设施，维护单位按年才交一次清单。",
  "opts": [
   {
    "act": "verify",
    "text": "核实撤销时点和责任单位，撤下失效位置并提供反馈回执",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先标为待核实并列出现有可用渠道，连同其余点位分批巡查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记错误定位和群众反馈，请目录责任单位复查开放时效",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "保留全部点位，用本批发布日代替设施实地核验日期",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fsrf.C4.h",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "国企担保余额在合并报表里突然下了台阶",
  "body": "两笔关联担保在内部报表抵消，但受益方仍握有有效合同。",
  "opts": [
   {
    "act": "verify",
    "text": "核对担保合同、到期日和责任主体，按实际敞口提交监督意见",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先揭示大额未解除担保，小额逐笔确认并设置补核期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提醒企业不得按账面抵消认定解除，申请外部函证",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把未解除的合同按内部抵消一并销号",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "officenew.C4.society",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "基层治理报表的议事覆盖率把重复签到也计算进去了",
  "body": "一个社区轮流开四次会，同一批人被当作四批参与者。",
  "opts": [
   {
    "act": "verify",
    "text": "核对会议原件和去重名单，分开统计议事次数和实际参与覆盖",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先重报有完整签到的区域，缺资料区域说明范围另补核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交两套算法及差异，报请按既定口径复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将签到次数除以居民人数，继续报覆盖率已达标",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "office",
  "ownerLine": "office",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policynew.C4.baseline",
  "source": "own",
  "cluster": "office_affairs",
  "title": "共同富裕调研底表换了比较基准",
  "body": "新基准改善了趋势图，但不能与会议报告的历史数据直接连线。",
  "opts": [
   {
    "act": "verify",
    "text": "核清基准差异并同时列可比序列和不可比项目，按证据写政策建议",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先用可比的几年报趋势，较早年度留到附录专门解释",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留两版底表，提请确认报告统一的比较口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "删去基准说明，把两条序列接成一条漂亮曲线",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policynew.C4.minutes",
  "source": "own",
  "cluster": "office_affairs",
  "title": "两版改革文件对过渡期持不同口径",
  "body": "一版按新老合同签订日分界，一版按履行日分界，会影响既有服务。",
  "opts": [
   {
    "act": "verify",
    "text": "分别测算两种分界的受影响群体，提出衔接条款并送审",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布有共同结论的部分，暂不确定争议期间的处理",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把两版源文件和案例送法制及发文机关会审",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "直接删去衔接条款，按已有的一版公布",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policynew.C4.daycare",
  "source": "people",
  "cluster": "office_affairs",
  "title": "受访家长说政策测算只统计了在园人数",
  "body": "名单里没有排队中途退出的家庭，开学时空位与实际排队量同时上升。",
  "opts": [
   {
    "act": "verify",
    "text": "对照登记、撤回和入园时间，补算退出原因和潜在需求",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先说明已验证的候补规模，退出部分列待核并设置回访期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留不同来源名册，请主管确认是否可以作为政策依据",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用当前在园数替代需求数，宣称没有托育缺口",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policynew.C4.impact",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "两个起草单位对企业负担的测算相差很大",
  "body": "一个只算缴费，一个把送检和等待时间都考虑进去。联合论证必须选择可说明的口径。",
  "opts": [
   {
    "act": "verify",
    "text": "统一列出直接成本、时间成本和适用对象，两套模型按可比对象复算",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对有相同工艺的企业估算，特殊行业另开论证",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "收齐模型和样本要求会审，送审前不虚列统一结论",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把两个数平均后写进正文，删除两边测算说明",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policynew.C4.speech",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "一份讲话稿把准备开展的改革写成已经上线",
  "body": "主管部门仍在等待法制审核，试点机关则希望发布后先开预约。",
  "opts": [
   {
    "act": "verify",
    "text": "核对报批状态、试点范围和风险，按真实阶段修改稿件并统一解释",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布不涉上线日期的原则说明，日程随后按批准状态更新",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "请主管和法制机关会签，研判前暂停引用该段",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "沿用已上线表述，让试点机关先按讲话开放办理",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "partyleadnew.C4.observe",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "上级调阅基层组织设置与实际运转情况",
  "body": "有三处长期分设办公，名册却按合并后的口径报，任务无法找到责任主体。",
  "opts": [
   {
    "act": "verify",
    "text": "按实际组织关系核实，督促组织部门提出纠正安排并依法复报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正责任不清的点位，剩余按已落实证据分期提交",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留两套名册向上级报告差异，申请明确核查口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "照批准设立的材料填报实际运转，隐去分设情况",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "dutypersonnelnew.C4.overtime",
  "source": "own",
  "cluster": "office_affairs",
  "title": "值守补休表里同一天既有休假也有加班",
  "body": "系统汇总只按总工时，单位有人提出年底再统一补记。",
  "opts": [
   {
    "act": "verify",
    "text": "核对原排班、考勤和补休记录，逐人确认更正及通知",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理已拿到签到凭证的人员，争议另定核查期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "锁定两个来源的记录，交人事负责人核定补休依据",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "删去加班异常，把补休直接标成已执行",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "internal",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-personnel",
  "ownerLine": "org",
  "version": 4,
  "ownerScope": "unit",
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc",
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "dutypersonnelnew.C4.grades",
  "source": "own",
  "cluster": "office_affairs",
  "title": "同岗位两套年度考核标准",
  "body": "更换考核表时旧口径尚未停用，有的科室仍按旧表打分。",
  "opts": [
   {
    "act": "verify",
    "text": "核对施行日期与岗位责任，按有效口径统一重报并给出异议窗口",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先审核无争议的个人材料，异议科室延后定档",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "附两版表及受影响名单送考核组织确认，暂不发布结果",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "挑能让优秀比例达标的表，合并两批结果",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "internal",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-personnel",
  "ownerLine": "org",
  "version": 4,
  "ownerScope": "unit",
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc",
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "technew.C4.transfer",
  "source": "own",
  "cluster": "tech",
  "title": "技术转让验收报告只有展示记录，没有独立生产记录",
  "body": "企业称试用效果稳定，研发方提交的工艺数据仍取自实验室，不足以证明已经投产。",
  "opts": [
   {
    "act": "verify",
    "text": "核对合同的验收条件和实用范围，督促补足试产与独立使用证据",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已完成的技术交付，转化效果另行组织复核，接受兑现延后",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存演示、试产和正式投产凭证，报主管明确验收范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把演示视频当作实用记录，按成果已转化完成奖补审核",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tech",
  "ownerLine": "tech",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "propnew.C4.schedule",
  "source": "cross",
  "cluster": "culture",
  "title": "联合直播的公共事件简报少了一家主管机关核实",
  "body": "媒体准备同步发布；主管机关只确认了进度，拟稿却出现责任认定。",
  "opts": [
   {
    "act": "verify",
    "text": "对齐各方已核事实和发布权限，补上调查结论的边界后再同步推送",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布已核进度和咨询渠道，责任相关内容待核后另发",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留双方底稿，将口径分歧交发布负责人确认",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "以发布时点临近为由，把未核认定直接放进直播字幕",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "unitednew.C4.advice",
  "source": "own",
  "cluster": "office_affairs",
  "title": "听取宗教界意见的汇总材料漏掉了管理时间争议",
  "body": "记录中明确有不同意见，文稿把听取过意见写成全部同意。",
  "opts": [
   {
    "act": "verify",
    "text": "逐项比对原会议记录和修改理由，分别保留意见与已解决争点",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提交有共识部分，争议时段留给后续依法协商",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "固定原记录报送有权审查者，意见未明部分不认定为共识",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "只保留一致条目，宣传各方已同意所有安排",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "devnew.C4.review",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "投资库的一个改造项目被算作两笔新开工",
  "body": "同一工地先获改造备案，随后配套单独列成本，进度汇总把两笔重复累计。",
  "opts": [
   {
    "act": "verify",
    "text": "核对立项范围和开工实绩，拆分独立工程及重复记录，重做投资汇总",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正有现场记录的项目，未核条目列暂计并明确修订期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留备案版本和原报表，报投资主管核定统计边界",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "两个名称都按新增录入，压下重复登记的日志",
    "advance": false,
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "affair": "executive",
  "scope": "external",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "bandGate": [
   "county"
  ],
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "pub.F4.5.0",
  "title": "警务服务反馈：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：反馈统计只有接听率，没有记录实际转办和答复。这周就要答复，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "警务服务反馈：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：反馈统计只有接听率，没有记录实际转办和答复。这周就要答复，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "警务服务反馈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈统计只有接听率，没有记录实际转办和答复。这周就要答复，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "警务服务反馈：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：反馈统计只有接听率，没有记录实际转办和答复。这周就要答复，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省警务服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：反馈统计只有接听率，没有记录实际转办和答复。这周就要答复，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国警务服务规范修订：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：反馈统计只有接听率，没有记录实际转办和答复。这周就要答复，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价接收和办理，核查未获实际答复的共性问题",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "pub",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "pub",
  "ownerLine": "pub",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "pub.F4.5.1",
  "title": "警务服务反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：反馈统计只有接听率，没有记录实际转办和答复。人手只够做一部分，你打算怎么安排？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "警务服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈统计只有接听率，没有记录实际转办和答复。人手只够做一部分，你打算怎么安排？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，再安排剩下的工作",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "警务服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈统计只有接听率，没有记录实际转办和答复。人手只够做一部分，你打算怎么安排？\n依据：接听日志、转办编号与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，再安排剩下的工作",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "警务服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈统计只有接听率，没有记录实际转办和答复。人手只够做一部分，你打算怎么安排？\n依据：接听日志、转办编号与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，再安排剩下的工作",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省警务服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈统计只有接听率，没有记录实际转办和答复。人手只够做一部分，你打算怎么安排？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，再安排剩下的工作",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国警务服务规范修订：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈统计只有接听率，没有记录实际转办和答复。人手只够做一部分，你打算怎么安排？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，再安排剩下的工作",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价接收和办理，核查未获实际答复的共性问题，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "pub",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "pub",
  "ownerLine": "pub",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "pub.F4.5.3",
  "title": "警务服务反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：反馈统计只有接听率，没有记录实际转办和答复。工作卡在这里，等你拿主意。\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "警务服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈统计只有接听率，没有记录实际转办和答复。工作卡在这里，等你拿主意。\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，把双方分歧说清楚",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "警务服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈统计只有接听率，没有记录实际转办和答复。工作卡在这里，等你拿主意。\n依据：接听日志、转办编号与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，把双方分歧说清楚",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "警务服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈统计只有接听率，没有记录实际转办和答复。工作卡在这里，等你拿主意。\n依据：接听日志、转办编号与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，把双方分歧说清楚",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省警务服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈统计只有接听率，没有记录实际转办和答复。工作卡在这里，等你拿主意。\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，把双方分歧说清楚",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国警务服务规范修订：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈统计只有接听率，没有记录实际转办和答复。工作卡在这里，等你拿主意。\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，把双方分歧说清楚",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价接收和办理，核查未获实际答复的共性问题，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "pub",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "pub",
  "ownerLine": "pub",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "pub.F4.5.4",
  "title": "警务服务反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：反馈统计只有接听率，没有记录实际转办和答复。这周还得说明情况，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "警务服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈统计只有接听率，没有记录实际转办和答复。这周还得说明情况，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，如实说明还没弄清的地方",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "警务服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈统计只有接听率，没有记录实际转办和答复。这周还得说明情况，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，如实说明还没弄清的地方",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "警务服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈统计只有接听率，没有记录实际转办和答复。这周还得说明情况，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，如实说明还没弄清的地方",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省警务服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈统计只有接听率，没有记录实际转办和答复。这周还得说明情况，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，如实说明还没弄清的地方",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国警务服务规范修订：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈统计只有接听率，没有记录实际转办和答复。这周还得说明情况，你准备怎么办？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，如实说明还没弄清的地方",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价接收和办理，核查未获实际答复的共性问题，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "pub",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "pub",
  "ownerLine": "pub",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "pub.F4.5.5",
  "title": "警务服务反馈：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：反馈统计只有接听率，没有记录实际转办和答复。有人建议先算完成、以后再补，你会怎么选？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "警务服务反馈：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：反馈统计只有接听率，没有记录实际转办和答复。有人建议先算完成、以后再补，你会怎么选？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，没做完就继续处理",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "警务服务反馈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈统计只有接听率，没有记录实际转办和答复。有人建议先算完成、以后再补，你会怎么选？\n依据：接听日志、转办编号与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，没做完就继续处理",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "警务服务反馈：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：反馈统计只有接听率，没有记录实际转办和答复。有人建议先算完成、以后再补，你会怎么选？\n依据：接听日志、转办编号与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，没做完就继续处理",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省警务服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：反馈统计只有接听率，没有记录实际转办和答复。有人建议先算完成、以后再补，你会怎么选？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，没做完就继续处理",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国警务服务规范修订：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：反馈统计只有接听率，没有记录实际转办和答复。有人建议先算完成、以后再补，你会怎么选？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，没做完就继续处理",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价接收和办理，核查未获实际答复的共性问题，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "pub",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "pub",
  "ownerLine": "pub",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "health.F4.0.0",
  "title": "医疗质量复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周就要答复，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "医疗质量复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周就要答复，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "医疗质量复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周就要答复，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省医疗质量评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周就要答复，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国医疗质量标准修订：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周就要答复，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实完整服务链条，按专业程序提出改进意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "health",
   "index": 0,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "health.F4.0.1",
  "title": "医疗质量复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。人手只够做一部分，你打算怎么安排？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "医疗质量复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。人手只够做一部分，你打算怎么安排？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，再安排剩下的工作",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "医疗质量复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。人手只够做一部分，你打算怎么安排？\n依据：病历、转诊记录与质量指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，再安排剩下的工作",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省医疗质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。人手只够做一部分，你打算怎么安排？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，再安排剩下的工作",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国医疗质量标准修订：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。人手只够做一部分，你打算怎么安排？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，再安排剩下的工作",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实完整服务链条，按专业程序提出改进意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "health",
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "health.F4.0.3",
  "title": "医疗质量复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：质量报表遗漏转诊后发生的问题，结果只取本院记录。工作卡在这里，等你拿主意。\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "医疗质量复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：质量报表遗漏转诊后发生的问题，结果只取本院记录。工作卡在这里，等你拿主意。\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，把双方分歧说清楚",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "医疗质量复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：质量报表遗漏转诊后发生的问题，结果只取本院记录。工作卡在这里，等你拿主意。\n依据：病历、转诊记录与质量指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，把双方分歧说清楚",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省医疗质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：质量报表遗漏转诊后发生的问题，结果只取本院记录。工作卡在这里，等你拿主意。\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，把双方分歧说清楚",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国医疗质量标准修订：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：质量报表遗漏转诊后发生的问题，结果只取本院记录。工作卡在这里，等你拿主意。\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，把双方分歧说清楚",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实完整服务链条，按专业程序提出改进意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "health",
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "health.F4.0.4",
  "title": "医疗质量复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周还得说明情况，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "医疗质量复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周还得说明情况，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，如实说明还没弄清的地方",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "医疗质量复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周还得说明情况，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，如实说明还没弄清的地方",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省医疗质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周还得说明情况，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，如实说明还没弄清的地方",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国医疗质量标准修订：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：质量报表遗漏转诊后发生的问题，结果只取本院记录。这周还得说明情况，你准备怎么办？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，如实说明还没弄清的地方",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实完整服务链条，按专业程序提出改进意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "health",
   "index": 0,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "health.F4.0.5",
  "title": "医疗质量复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。有人建议先算完成、以后再补，你会怎么选？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "医疗质量复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。有人建议先算完成、以后再补，你会怎么选？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，没做完就继续处理",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "医疗质量复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。有人建议先算完成、以后再补，你会怎么选？\n依据：病历、转诊记录与质量指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，没做完就继续处理",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省医疗质量评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。有人建议先算完成、以后再补，你会怎么选？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，没做完就继续处理",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国医疗质量标准修订：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。有人建议先算完成、以后再补，你会怎么选？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，没做完就继续处理",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实完整服务链条，按专业程序提出改进意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "health",
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "natres.F4.4.0",
  "title": "林草资源管理：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：资源报表把修复计划记成已恢复面积。这周就要答复，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "林草资源管理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：资源报表把修复计划记成已恢复面积。这周就要答复，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "林草资源管理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：资源报表把修复计划记成已恢复面积。这周就要答复，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域林草资源监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：资源报表把修复计划记成已恢复面积。这周就要答复，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国林草资源保护制度评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：资源报表把修复计划记成已恢复面积。这周就要答复，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别记录计划、实施与恢复效果，依法复核验收条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "natres",
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "natres",
  "ownerLine": "natres",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "natres.F4.4.1",
  "title": "林草资源管理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：资源报表把修复计划记成已恢复面积。人手只够做一部分，你打算怎么安排？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "林草资源管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资源报表把修复计划记成已恢复面积。人手只够做一部分，你打算怎么安排？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，再安排剩下的工作",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "林草资源管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资源报表把修复计划记成已恢复面积。人手只够做一部分，你打算怎么安排？\n依据：资源底图、实施记录与效果监测。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，再安排剩下的工作",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域林草资源监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资源报表把修复计划记成已恢复面积。人手只够做一部分，你打算怎么安排？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，再安排剩下的工作",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国林草资源保护制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资源报表把修复计划记成已恢复面积。人手只够做一部分，你打算怎么安排？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，再安排剩下的工作",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别记录计划、实施与恢复效果，依法复核验收条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "natres",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "natres",
  "ownerLine": "natres",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "natres.F4.4.3",
  "title": "林草资源管理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：资源报表把修复计划记成已恢复面积。工作卡在这里，等你拿主意。\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "林草资源管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资源报表把修复计划记成已恢复面积。工作卡在这里，等你拿主意。\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，把双方分歧说清楚",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "林草资源管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资源报表把修复计划记成已恢复面积。工作卡在这里，等你拿主意。\n依据：资源底图、实施记录与效果监测。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，把双方分歧说清楚",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域林草资源监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资源报表把修复计划记成已恢复面积。工作卡在这里，等你拿主意。\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，把双方分歧说清楚",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国林草资源保护制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资源报表把修复计划记成已恢复面积。工作卡在这里，等你拿主意。\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，把双方分歧说清楚",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别记录计划、实施与恢复效果，依法复核验收条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "natres",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "natres",
  "ownerLine": "natres",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "natres.F4.4.4",
  "title": "林草资源管理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：资源报表把修复计划记成已恢复面积。这周还得说明情况，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "林草资源管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资源报表把修复计划记成已恢复面积。这周还得说明情况，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，如实说明还没弄清的地方",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "林草资源管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资源报表把修复计划记成已恢复面积。这周还得说明情况，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，如实说明还没弄清的地方",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域林草资源监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资源报表把修复计划记成已恢复面积。这周还得说明情况，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，如实说明还没弄清的地方",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国林草资源保护制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资源报表把修复计划记成已恢复面积。这周还得说明情况，你准备怎么办？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，如实说明还没弄清的地方",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别记录计划、实施与恢复效果，依法复核验收条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "natres",
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "natres",
  "ownerLine": "natres",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "natres.F4.4.5",
  "title": "林草资源管理：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：资源报表把修复计划记成已恢复面积。有人建议先算完成、以后再补，你会怎么选？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "林草资源管理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：资源报表把修复计划记成已恢复面积。有人建议先算完成、以后再补，你会怎么选？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，没做完就继续处理",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "林草资源管理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：资源报表把修复计划记成已恢复面积。有人建议先算完成、以后再补，你会怎么选？\n依据：资源底图、实施记录与效果监测。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，没做完就继续处理",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域林草资源监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：资源报表把修复计划记成已恢复面积。有人建议先算完成、以后再补，你会怎么选？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，没做完就继续处理",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国林草资源保护制度评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：资源报表把修复计划记成已恢复面积。有人建议先算完成、以后再补，你会怎么选？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，没做完就继续处理",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别记录计划、实施与恢复效果，依法复核验收条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "natres",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "natres",
  "ownerLine": "natres",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.F4.0.0",
  "title": "排污许可核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：排放统计缺失停测时段，报告将缺测值当成零排放。这周就要答复，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "排污许可核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：排放统计缺失停测时段，报告将缺测值当成零排放。这周就要答复，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "排污许可核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：排放统计缺失停测时段，报告将缺测值当成零排放。这周就要答复，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省排污许可执行监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：排放统计缺失停测时段，报告将缺测值当成零排放。这周就要答复，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国排污许可标准评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：排放统计缺失停测时段，报告将缺测值当成零排放。这周就要答复，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开缺测和真实排放，依法复核达标与整改条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 0,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.F4.0.1",
  "title": "排污许可核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：排放统计缺失停测时段，报告将缺测值当成零排放。人手只够做一部分，你打算怎么安排？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "排污许可核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：排放统计缺失停测时段，报告将缺测值当成零排放。人手只够做一部分，你打算怎么安排？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，再安排剩下的工作",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "排污许可核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：排放统计缺失停测时段，报告将缺测值当成零排放。人手只够做一部分，你打算怎么安排？\n依据：许可条件、监测日志与生产记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，再安排剩下的工作",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省排污许可执行监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：排放统计缺失停测时段，报告将缺测值当成零排放。人手只够做一部分，你打算怎么安排？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，再安排剩下的工作",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国排污许可标准评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：排放统计缺失停测时段，报告将缺测值当成零排放。人手只够做一部分，你打算怎么安排？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，再安排剩下的工作",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开缺测和真实排放，依法复核达标与整改条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.F4.0.3",
  "title": "排污许可核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：排放统计缺失停测时段，报告将缺测值当成零排放。工作卡在这里，等你拿主意。\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "排污许可核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：排放统计缺失停测时段，报告将缺测值当成零排放。工作卡在这里，等你拿主意。\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，把双方分歧说清楚",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "排污许可核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：排放统计缺失停测时段，报告将缺测值当成零排放。工作卡在这里，等你拿主意。\n依据：许可条件、监测日志与生产记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，把双方分歧说清楚",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省排污许可执行监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：排放统计缺失停测时段，报告将缺测值当成零排放。工作卡在这里，等你拿主意。\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，把双方分歧说清楚",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国排污许可标准评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：排放统计缺失停测时段，报告将缺测值当成零排放。工作卡在这里，等你拿主意。\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，把双方分歧说清楚",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开缺测和真实排放，依法复核达标与整改条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "mee.F4.0.4",
  "title": "排污许可核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：排放统计缺失停测时段，报告将缺测值当成零排放。这周还得说明情况，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "排污许可核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：排放统计缺失停测时段，报告将缺测值当成零排放。这周还得说明情况，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，如实说明还没弄清的地方",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "排污许可核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：排放统计缺失停测时段，报告将缺测值当成零排放。这周还得说明情况，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，如实说明还没弄清的地方",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省排污许可执行监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：排放统计缺失停测时段，报告将缺测值当成零排放。这周还得说明情况，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，如实说明还没弄清的地方",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国排污许可标准评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：排放统计缺失停测时段，报告将缺测值当成零排放。这周还得说明情况，你准备怎么办？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，如实说明还没弄清的地方",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开缺测和真实排放，依法复核达标与整改条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 0,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.F4.0.5",
  "title": "排污许可核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：排放统计缺失停测时段，报告将缺测值当成零排放。有人建议先算完成、以后再补，你会怎么选？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "排污许可核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：排放统计缺失停测时段，报告将缺测值当成零排放。有人建议先算完成、以后再补，你会怎么选？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，没做完就继续处理",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "排污许可核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：排放统计缺失停测时段，报告将缺测值当成零排放。有人建议先算完成、以后再补，你会怎么选？\n依据：许可条件、监测日志与生产记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，没做完就继续处理",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省排污许可执行监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：排放统计缺失停测时段，报告将缺测值当成零排放。有人建议先算完成、以后再补，你会怎么选？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，没做完就继续处理",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国排污许可标准评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：排放统计缺失停测时段，报告将缺测值当成零排放。有人建议先算完成、以后再补，你会怎么选？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，没做完就继续处理",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开缺测和真实排放，依法复核达标与整改条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.F4.1.0",
  "title": "水污染治理：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：上下游采样时点不同，汇总结论无法判断污染变化。这周就要答复，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "水污染治理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：上下游采样时点不同，汇总结论无法判断污染变化。这周就要答复，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "水污染治理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：上下游采样时点不同，汇总结论无法判断污染变化。这周就要答复，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市流域水质协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：上下游采样时点不同，汇总结论无法判断污染变化。这周就要答复，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省流域污染联防联控：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：上下游采样时点不同，汇总结论无法判断污染变化。这周就要答复，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐可比条件并联合复测，不凭单次数据预定责任",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 1,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.F4.1.1",
  "title": "水污染治理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：上下游采样时点不同，汇总结论无法判断污染变化。人手只够做一部分，你打算怎么安排？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "水污染治理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：上下游采样时点不同，汇总结论无法判断污染变化。人手只够做一部分，你打算怎么安排？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，再安排剩下的工作",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "水污染治理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：上下游采样时点不同，汇总结论无法判断污染变化。人手只够做一部分，你打算怎么安排？\n依据：采样时点、断面与流量记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，再安排剩下的工作",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市流域水质协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：上下游采样时点不同，汇总结论无法判断污染变化。人手只够做一部分，你打算怎么安排？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，再安排剩下的工作",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省流域污染联防联控：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：上下游采样时点不同，汇总结论无法判断污染变化。人手只够做一部分，你打算怎么安排？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，再安排剩下的工作",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐可比条件并联合复测，不凭单次数据预定责任，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.F4.1.3",
  "title": "水污染治理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：上下游采样时点不同，汇总结论无法判断污染变化。工作卡在这里，等你拿主意。\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "水污染治理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：上下游采样时点不同，汇总结论无法判断污染变化。工作卡在这里，等你拿主意。\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，把双方分歧说清楚",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "水污染治理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：上下游采样时点不同，汇总结论无法判断污染变化。工作卡在这里，等你拿主意。\n依据：采样时点、断面与流量记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，把双方分歧说清楚",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市流域水质协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：上下游采样时点不同，汇总结论无法判断污染变化。工作卡在这里，等你拿主意。\n依据：采样时点、断面与流量记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，把双方分歧说清楚",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省流域污染联防联控：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：上下游采样时点不同，汇总结论无法判断污染变化。工作卡在这里，等你拿主意。\n依据：采样时点、断面与流量记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，把双方分歧说清楚",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐可比条件并联合复测，不凭单次数据预定责任，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 1,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "mee.F4.1.4",
  "title": "水污染治理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：上下游采样时点不同，汇总结论无法判断污染变化。这周还得说明情况，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "水污染治理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上下游采样时点不同，汇总结论无法判断污染变化。这周还得说明情况，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，如实说明还没弄清的地方",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "水污染治理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上下游采样时点不同，汇总结论无法判断污染变化。这周还得说明情况，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，如实说明还没弄清的地方",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市流域水质协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上下游采样时点不同，汇总结论无法判断污染变化。这周还得说明情况，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，如实说明还没弄清的地方",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省流域污染联防联控：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上下游采样时点不同，汇总结论无法判断污染变化。这周还得说明情况，你准备怎么办？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，如实说明还没弄清的地方",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐可比条件并联合复测，不凭单次数据预定责任，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 1,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.F4.1.5",
  "title": "水污染治理：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：上下游采样时点不同，汇总结论无法判断污染变化。有人建议先算完成、以后再补，你会怎么选？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "水污染治理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：上下游采样时点不同，汇总结论无法判断污染变化。有人建议先算完成、以后再补，你会怎么选？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，没做完就继续处理",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "水污染治理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：上下游采样时点不同，汇总结论无法判断污染变化。有人建议先算完成、以后再补，你会怎么选？\n依据：采样时点、断面与流量记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，没做完就继续处理",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市流域水质协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：上下游采样时点不同，汇总结论无法判断污染变化。有人建议先算完成、以后再补，你会怎么选？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，没做完就继续处理",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省流域污染联防联控：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：上下游采样时点不同，汇总结论无法判断污染变化。有人建议先算完成、以后再补，你会怎么选？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，没做完就继续处理",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐可比条件并联合复测，不凭单次数据预定责任，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.2.0",
  "title": "税收优惠审核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：申报证明的适用期间不一致，统计直接算为符合条件。这周就要答复，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "税收优惠审核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：申报证明的适用期间不一致，统计直接算为符合条件。这周就要答复，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "税收优惠审核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：申报证明的适用期间不一致，统计直接算为符合条件。这周就要答复，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内优惠政策执行检查：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：申报证明的适用期间不一致，统计直接算为符合条件。这周就要答复，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国税收优惠执行口径：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：申报证明的适用期间不一致，统计直接算为符合条件。这周就要答复，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按适用规则核实条件，不以统计任务扩大优惠范围",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.2.1",
  "title": "税收优惠审核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：申报证明的适用期间不一致，统计直接算为符合条件。人手只够做一部分，你打算怎么安排？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "税收优惠审核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：申报证明的适用期间不一致，统计直接算为符合条件。人手只够做一部分，你打算怎么安排？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，再安排剩下的工作",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "税收优惠审核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：申报证明的适用期间不一致，统计直接算为符合条件。人手只够做一部分，你打算怎么安排？\n依据：政策期间、申报资料与审核记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，再安排剩下的工作",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内优惠政策执行检查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：申报证明的适用期间不一致，统计直接算为符合条件。人手只够做一部分，你打算怎么安排？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，再安排剩下的工作",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国税收优惠执行口径：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：申报证明的适用期间不一致，统计直接算为符合条件。人手只够做一部分，你打算怎么安排？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，再安排剩下的工作",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按适用规则核实条件，不以统计任务扩大优惠范围，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.2.2",
  "title": "税收优惠审核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申报证明的适用期间不一致，统计直接算为符合条件。你准备怎么向对方说明情况？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "税收优惠审核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申报证明的适用期间不一致，统计直接算为符合条件。你准备怎么向对方说明情况？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，回头问问是否真的解决",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "税收优惠审核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申报证明的适用期间不一致，统计直接算为符合条件。你准备怎么向对方说明情况？\n依据：政策期间、申报资料与审核记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，回头问问是否真的解决",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省内优惠政策执行检查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：申报证明的适用期间不一致，统计直接算为符合条件。你准备怎么向对方说明情况？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，回头问问是否真的解决",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国税收优惠执行口径：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：申报证明的适用期间不一致，统计直接算为符合条件。你准备怎么向对方说明情况？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，回头问问是否真的解决",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按适用规则核实条件，不以统计任务扩大优惠范围，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "有回复就算解决，不再理会对方的追问",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 2,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.2.3",
  "title": "税收优惠审核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：申报证明的适用期间不一致，统计直接算为符合条件。工作卡在这里，等你拿主意。\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "税收优惠审核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申报证明的适用期间不一致，统计直接算为符合条件。工作卡在这里，等你拿主意。\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，把双方分歧说清楚",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "税收优惠审核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申报证明的适用期间不一致，统计直接算为符合条件。工作卡在这里，等你拿主意。\n依据：政策期间、申报资料与审核记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，把双方分歧说清楚",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省内优惠政策执行检查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申报证明的适用期间不一致，统计直接算为符合条件。工作卡在这里，等你拿主意。\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，把双方分歧说清楚",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国税收优惠执行口径：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申报证明的适用期间不一致，统计直接算为符合条件。工作卡在这里，等你拿主意。\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，把双方分歧说清楚",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按适用规则核实条件，不以统计任务扩大优惠范围，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "tax.F4.2.4",
  "title": "税收优惠审核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：申报证明的适用期间不一致，统计直接算为符合条件。这周还得说明情况，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "税收优惠审核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申报证明的适用期间不一致，统计直接算为符合条件。这周还得说明情况，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，如实说明还没弄清的地方",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "税收优惠审核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申报证明的适用期间不一致，统计直接算为符合条件。这周还得说明情况，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，如实说明还没弄清的地方",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省内优惠政策执行检查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申报证明的适用期间不一致，统计直接算为符合条件。这周还得说明情况，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，如实说明还没弄清的地方",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国税收优惠执行口径：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申报证明的适用期间不一致，统计直接算为符合条件。这周还得说明情况，你准备怎么办？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，如实说明还没弄清的地方",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按适用规则核实条件，不以统计任务扩大优惠范围，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.2.5",
  "title": "税收优惠审核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：申报证明的适用期间不一致，统计直接算为符合条件。有人建议先算完成、以后再补，你会怎么选？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "税收优惠审核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：申报证明的适用期间不一致，统计直接算为符合条件。有人建议先算完成、以后再补，你会怎么选？\n依据：政策期间、申报资料与审核记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，没做完就继续处理",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "税收优惠审核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：申报证明的适用期间不一致，统计直接算为符合条件。有人建议先算完成、以后再补，你会怎么选？\n依据：政策期间、申报资料与审核记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，没做完就继续处理",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省内优惠政策执行检查：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：申报证明的适用期间不一致，统计直接算为符合条件。有人建议先算完成、以后再补，你会怎么选？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，没做完就继续处理",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国税收优惠执行口径：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：申报证明的适用期间不一致，统计直接算为符合条件。有人建议先算完成、以后再补，你会怎么选？\n依据：政策期间、申报资料与审核记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按适用规则核实条件，不以统计任务扩大优惠范围，没做完就继续处理",
     "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策期间、申报资料与审核记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按适用规则核实条件，不以统计任务扩大优惠范围，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与资料齐备的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.3.0",
  "title": "税收风险协查：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：风险提示把行业均值差异直接当作违法事实。这周就要答复，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "税收风险协查：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：风险提示把行业均值差异直接当作违法事实。这周就要答复，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分风险线索和证据，依法开展协查",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "税收风险协查：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：风险提示把行业均值差异直接当作违法事实。这周就要答复，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分风险线索和证据，依法开展协查",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市税收风险协作：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：风险提示把行业均值差异直接当作违法事实。这周就要答复，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分风险线索和证据，依法开展协查",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省税收风险协查规则：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：风险提示把行业均值差异直接当作违法事实。这周就要答复，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分风险线索和证据，依法开展协查",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分风险线索和证据，依法开展协查",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 3,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.3.1",
  "title": "税收风险协查：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：风险提示把行业均值差异直接当作违法事实。人手只够做一部分，你打算怎么安排？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "税收风险协查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：风险提示把行业均值差异直接当作违法事实。人手只够做一部分，你打算怎么安排？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分风险线索和证据，依法开展协查，再安排剩下的工作",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "税收风险协查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：风险提示把行业均值差异直接当作违法事实。人手只够做一部分，你打算怎么安排？\n依据：交易记录、行业口径与风险依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分风险线索和证据，依法开展协查，再安排剩下的工作",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市税收风险协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：风险提示把行业均值差异直接当作违法事实。人手只够做一部分，你打算怎么安排？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分风险线索和证据，依法开展协查，再安排剩下的工作",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省税收风险协查规则：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：风险提示把行业均值差异直接当作违法事实。人手只够做一部分，你打算怎么安排？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分风险线索和证据，依法开展协查，再安排剩下的工作",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分风险线索和证据，依法开展协查，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.3.3",
  "title": "税收风险协查：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：风险提示把行业均值差异直接当作违法事实。工作卡在这里，等你拿主意。\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "税收风险协查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：风险提示把行业均值差异直接当作违法事实。工作卡在这里，等你拿主意。\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分风险线索和证据，依法开展协查，把双方分歧说清楚",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "税收风险协查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：风险提示把行业均值差异直接当作违法事实。工作卡在这里，等你拿主意。\n依据：交易记录、行业口径与风险依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分风险线索和证据，依法开展协查，把双方分歧说清楚",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市税收风险协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：风险提示把行业均值差异直接当作违法事实。工作卡在这里，等你拿主意。\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分风险线索和证据，依法开展协查，把双方分歧说清楚",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省税收风险协查规则：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：风险提示把行业均值差异直接当作违法事实。工作卡在这里，等你拿主意。\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分风险线索和证据，依法开展协查，把双方分歧说清楚",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分风险线索和证据，依法开展协查，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "tax.F4.3.4",
  "title": "税收风险协查：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：风险提示把行业均值差异直接当作违法事实。这周还得说明情况，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "税收风险协查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：风险提示把行业均值差异直接当作违法事实。这周还得说明情况，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分风险线索和证据，依法开展协查，如实说明还没弄清的地方",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "税收风险协查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：风险提示把行业均值差异直接当作违法事实。这周还得说明情况，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分风险线索和证据，依法开展协查，如实说明还没弄清的地方",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市税收风险协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：风险提示把行业均值差异直接当作违法事实。这周还得说明情况，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分风险线索和证据，依法开展协查，如实说明还没弄清的地方",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省税收风险协查规则：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：风险提示把行业均值差异直接当作违法事实。这周还得说明情况，你准备怎么办？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分风险线索和证据，依法开展协查，如实说明还没弄清的地方",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分风险线索和证据，依法开展协查，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 3,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.F4.3.5",
  "title": "税收风险协查：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：风险提示把行业均值差异直接当作违法事实。有人建议先算完成、以后再补，你会怎么选？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "税收风险协查：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：风险提示把行业均值差异直接当作违法事实。有人建议先算完成、以后再补，你会怎么选？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分风险线索和证据，依法开展协查，没做完就继续处理",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "税收风险协查：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：风险提示把行业均值差异直接当作违法事实。有人建议先算完成、以后再补，你会怎么选？\n依据：交易记录、行业口径与风险依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分风险线索和证据，依法开展协查，没做完就继续处理",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市税收风险协作：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：风险提示把行业均值差异直接当作违法事实。有人建议先算完成、以后再补，你会怎么选？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分风险线索和证据，依法开展协查，没做完就继续处理",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省税收风险协查规则：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：风险提示把行业均值差异直接当作违法事实。有人建议先算完成、以后再补，你会怎么选？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分风险线索和证据，依法开展协查，没做完就继续处理",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分风险线索和证据，依法开展协查，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.4.0",
  "title": "国企考核评价：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：一次性资产处置所得被计成持续经营盈利。这周就要答复，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企考核评价：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：一次性资产处置所得被计成持续经营盈利。这周就要答复，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企考核评价：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：一次性资产处置所得被计成持续经营盈利。这周就要答复，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省属企业考核标准：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：一次性资产处置所得被计成持续经营盈利。这周就要答复，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央企业经营考核规则：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：一次性资产处置所得被计成持续经营盈利。这周就要答复，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开一次性收益与经营效果，按规则核定考核建议",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.4.1",
  "title": "国企考核评价：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：一次性资产处置所得被计成持续经营盈利。人手只够做一部分，你打算怎么安排？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企考核评价：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：一次性资产处置所得被计成持续经营盈利。人手只够做一部分，你打算怎么安排？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，再安排剩下的工作",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企考核评价：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：一次性资产处置所得被计成持续经营盈利。人手只够做一部分，你打算怎么安排？\n依据：财务报表、收益来源与服务指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，再安排剩下的工作",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省属企业考核标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：一次性资产处置所得被计成持续经营盈利。人手只够做一部分，你打算怎么安排？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，再安排剩下的工作",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央企业经营考核规则：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：一次性资产处置所得被计成持续经营盈利。人手只够做一部分，你打算怎么安排？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，再安排剩下的工作",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开一次性收益与经营效果，按规则核定考核建议，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.4.3",
  "title": "国企考核评价：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：一次性资产处置所得被计成持续经营盈利。工作卡在这里，等你拿主意。\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "国企考核评价：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：一次性资产处置所得被计成持续经营盈利。工作卡在这里，等你拿主意。\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，把双方分歧说清楚",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "国企考核评价：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：一次性资产处置所得被计成持续经营盈利。工作卡在这里，等你拿主意。\n依据：财务报表、收益来源与服务指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，把双方分歧说清楚",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省属企业考核标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：一次性资产处置所得被计成持续经营盈利。工作卡在这里，等你拿主意。\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，把双方分歧说清楚",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央企业经营考核规则：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：一次性资产处置所得被计成持续经营盈利。工作卡在这里，等你拿主意。\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，把双方分歧说清楚",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开一次性收益与经营效果，按规则核定考核建议，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fsr.F4.4.4",
  "title": "国企考核评价：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：一次性资产处置所得被计成持续经营盈利。这周还得说明情况，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "国企考核评价：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：一次性资产处置所得被计成持续经营盈利。这周还得说明情况，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，如实说明还没弄清的地方",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "国企考核评价：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：一次性资产处置所得被计成持续经营盈利。这周还得说明情况，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，如实说明还没弄清的地方",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省属企业考核标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：一次性资产处置所得被计成持续经营盈利。这周还得说明情况，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，如实说明还没弄清的地方",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央企业经营考核规则：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：一次性资产处置所得被计成持续经营盈利。这周还得说明情况，你准备怎么办？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，如实说明还没弄清的地方",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开一次性收益与经营效果，按规则核定考核建议，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.4.5",
  "title": "国企考核评价：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：一次性资产处置所得被计成持续经营盈利。有人建议先算完成、以后再补，你会怎么选？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "国企考核评价：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：一次性资产处置所得被计成持续经营盈利。有人建议先算完成、以后再补，你会怎么选？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，没做完就继续处理",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "国企考核评价：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：一次性资产处置所得被计成持续经营盈利。有人建议先算完成、以后再补，你会怎么选？\n依据：财务报表、收益来源与服务指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，没做完就继续处理",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省属企业考核标准：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：一次性资产处置所得被计成持续经营盈利。有人建议先算完成、以后再补，你会怎么选？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，没做完就继续处理",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央企业经营考核规则：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：一次性资产处置所得被计成持续经营盈利。有人建议先算完成、以后再补，你会怎么选？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，没做完就继续处理",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开一次性收益与经营效果，按规则核定考核建议，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.5.0",
  "title": "国企担保核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：内部抵消未解除合同义务，风险汇总低估实际敞口。这周就要答复，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企担保核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：内部抵消未解除合同义务，风险汇总低估实际敞口。这周就要答复，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企担保核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：内部抵消未解除合同义务，风险汇总低估实际敞口。这周就要答复，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域国企担保风险监测：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：内部抵消未解除合同义务，风险汇总低估实际敞口。这周就要答复，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国金融机构与国企风险协同：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：内部抵消未解除合同义务，风险汇总低估实际敞口。这周就要答复，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按有效法律义务核实风险，金融监管仅由中央有权机关承担",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.5.1",
  "title": "国企担保核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。人手只够做一部分，你打算怎么安排？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企担保核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。人手只够做一部分，你打算怎么安排？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，再安排剩下的工作",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企担保核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。人手只够做一部分，你打算怎么安排？\n依据：担保合同、解除证明与合并报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，再安排剩下的工作",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域国企担保风险监测：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。人手只够做一部分，你打算怎么安排？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，再安排剩下的工作",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国金融机构与国企风险协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。人手只够做一部分，你打算怎么安排？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，再安排剩下的工作",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按有效法律义务核实风险，金融监管仅由中央有权机关承担，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.5.2",
  "title": "国企担保核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：内部抵消未解除合同义务，风险汇总低估实际敞口。你准备怎么向对方说明情况？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国企担保核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：内部抵消未解除合同义务，风险汇总低估实际敞口。你准备怎么向对方说明情况？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，回头问问是否真的解决",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国企担保核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：内部抵消未解除合同义务，风险汇总低估实际敞口。你准备怎么向对方说明情况？\n依据：担保合同、解除证明与合并报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，回头问问是否真的解决",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域国企担保风险监测：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：内部抵消未解除合同义务，风险汇总低估实际敞口。你准备怎么向对方说明情况？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，回头问问是否真的解决",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国金融机构与国企风险协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：内部抵消未解除合同义务，风险汇总低估实际敞口。你准备怎么向对方说明情况？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，回头问问是否真的解决",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按有效法律义务核实风险，金融监管仅由中央有权机关承担，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "有回复就算解决，不再理会对方的追问",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 5,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.5.3",
  "title": "国企担保核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：内部抵消未解除合同义务，风险汇总低估实际敞口。工作卡在这里，等你拿主意。\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "国企担保核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：内部抵消未解除合同义务，风险汇总低估实际敞口。工作卡在这里，等你拿主意。\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，把双方分歧说清楚",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "国企担保核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：内部抵消未解除合同义务，风险汇总低估实际敞口。工作卡在这里，等你拿主意。\n依据：担保合同、解除证明与合并报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，把双方分歧说清楚",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域国企担保风险监测：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：内部抵消未解除合同义务，风险汇总低估实际敞口。工作卡在这里，等你拿主意。\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，把双方分歧说清楚",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国金融机构与国企风险协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：内部抵消未解除合同义务，风险汇总低估实际敞口。工作卡在这里，等你拿主意。\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，把双方分歧说清楚",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按有效法律义务核实风险，金融监管仅由中央有权机关承担，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fsr.F4.5.4",
  "title": "国企担保核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：内部抵消未解除合同义务，风险汇总低估实际敞口。这周还得说明情况，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "国企担保核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：内部抵消未解除合同义务，风险汇总低估实际敞口。这周还得说明情况，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，如实说明还没弄清的地方",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "国企担保核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：内部抵消未解除合同义务，风险汇总低估实际敞口。这周还得说明情况，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，如实说明还没弄清的地方",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域国企担保风险监测：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：内部抵消未解除合同义务，风险汇总低估实际敞口。这周还得说明情况，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，如实说明还没弄清的地方",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国金融机构与国企风险协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：内部抵消未解除合同义务，风险汇总低估实际敞口。这周还得说明情况，你准备怎么办？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，如实说明还没弄清的地方",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按有效法律义务核实风险，金融监管仅由中央有权机关承担，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fsr.F4.5.5",
  "title": "国企担保核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。有人建议先算完成、以后再补，你会怎么选？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "国企担保核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。有人建议先算完成、以后再补，你会怎么选？\n依据：担保合同、解除证明与合并报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，没做完就继续处理",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "国企担保核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。有人建议先算完成、以后再补，你会怎么选？\n依据：担保合同、解除证明与合并报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，没做完就继续处理",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域国企担保风险监测：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。有人建议先算完成、以后再补，你会怎么选？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，没做完就继续处理",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国金融机构与国企风险协同：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：内部抵消未解除合同义务，风险汇总低估实际敞口。有人建议先算完成、以后再补，你会怎么选？\n依据：担保合同、解除证明与合并报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效法律义务核实风险，金融监管仅由中央有权机关承担，没做完就继续处理",
     "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "担保合同、解除证明与合并报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按有效法律义务核实风险，金融监管仅由中央有权机关承担，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先揭示已经核清的大额未解除义务；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "power.F4.4.0",
  "title": "停电信息反馈：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：恢复统计只看总线路，部分末端用户仍未恢复。这周就要答复，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "停电信息反馈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：恢复统计只看总线路，部分末端用户仍未恢复。这周就要答复，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "停电信息反馈：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：恢复统计只看总线路，部分末端用户仍未恢复。这周就要答复，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域供电服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：恢复统计只看总线路，部分末端用户仍未恢复。这周就要答复，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国供电服务标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：恢复统计只看总线路，部分末端用户仍未恢复。这周就要答复，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "supply",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分线路恢复与用户恢复，公开真实进度",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "power",
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "power",
  "ownerLine": "power",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "power.F4.4.1",
  "title": "停电信息反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：恢复统计只看总线路，部分末端用户仍未恢复。人手只够做一部分，你打算怎么安排？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "停电信息反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：恢复统计只看总线路，部分末端用户仍未恢复。人手只够做一部分，你打算怎么安排？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，再安排剩下的工作",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "停电信息反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：恢复统计只看总线路，部分末端用户仍未恢复。人手只够做一部分，你打算怎么安排？\n依据：调度记录、末端反馈与服务时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，再安排剩下的工作",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域供电服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：恢复统计只看总线路，部分末端用户仍未恢复。人手只够做一部分，你打算怎么安排？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，再安排剩下的工作",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国供电服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：恢复统计只看总线路，部分末端用户仍未恢复。人手只够做一部分，你打算怎么安排？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，再安排剩下的工作",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "supply",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分线路恢复与用户恢复，公开真实进度，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "power",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "power",
  "ownerLine": "power",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "power.F4.4.3",
  "title": "停电信息反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：恢复统计只看总线路，部分末端用户仍未恢复。工作卡在这里，等你拿主意。\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "停电信息反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：恢复统计只看总线路，部分末端用户仍未恢复。工作卡在这里，等你拿主意。\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，把双方分歧说清楚",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "停电信息反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：恢复统计只看总线路，部分末端用户仍未恢复。工作卡在这里，等你拿主意。\n依据：调度记录、末端反馈与服务时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，把双方分歧说清楚",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域供电服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：恢复统计只看总线路，部分末端用户仍未恢复。工作卡在这里，等你拿主意。\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，把双方分歧说清楚",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国供电服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：恢复统计只看总线路，部分末端用户仍未恢复。工作卡在这里，等你拿主意。\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，把双方分歧说清楚",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "supply",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分线路恢复与用户恢复，公开真实进度，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "power",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "power",
  "ownerLine": "power",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "power.F4.4.4",
  "title": "停电信息反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：恢复统计只看总线路，部分末端用户仍未恢复。这周还得说明情况，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "停电信息反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：恢复统计只看总线路，部分末端用户仍未恢复。这周还得说明情况，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，如实说明还没弄清的地方",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "停电信息反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：恢复统计只看总线路，部分末端用户仍未恢复。这周还得说明情况，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，如实说明还没弄清的地方",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域供电服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：恢复统计只看总线路，部分末端用户仍未恢复。这周还得说明情况，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，如实说明还没弄清的地方",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国供电服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：恢复统计只看总线路，部分末端用户仍未恢复。这周还得说明情况，你准备怎么办？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，如实说明还没弄清的地方",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "supply",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分线路恢复与用户恢复，公开真实进度，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "power",
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "power",
  "ownerLine": "power",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "power.F4.4.5",
  "title": "停电信息反馈：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：恢复统计只看总线路，部分末端用户仍未恢复。有人建议先算完成、以后再补，你会怎么选？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "停电信息反馈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：恢复统计只看总线路，部分末端用户仍未恢复。有人建议先算完成、以后再补，你会怎么选？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，没做完就继续处理",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "停电信息反馈：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：恢复统计只看总线路，部分末端用户仍未恢复。有人建议先算完成、以后再补，你会怎么选？\n依据：调度记录、末端反馈与服务时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，没做完就继续处理",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域供电服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：恢复统计只看总线路，部分末端用户仍未恢复。有人建议先算完成、以后再补，你会怎么选？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，没做完就继续处理",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国供电服务标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：恢复统计只看总线路，部分末端用户仍未恢复。有人建议先算完成、以后再补，你会怎么选？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，没做完就继续处理",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "supply",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分线路恢复与用户恢复，公开真实进度，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "power",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "power",
  "ownerLine": "power",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.0.0",
  "title": "统计报表核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一经营主体迁移后在两个地址重复入表。这周就要答复，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "统计报表核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一经营主体迁移后在两个地址重复入表。这周就要答复，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "统计报表核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：同一经营主体迁移后在两个地址重复入表。这周就要答复，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域统计质量监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：同一经营主体迁移后在两个地址重复入表。这周就要答复，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国统计调查口径修订：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：同一经营主体迁移后在两个地址重复入表。这周就要答复，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按统计规则核清归属，保留更正链条并修订重复数据",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 0,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.0.1",
  "title": "统计报表核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：同一经营主体迁移后在两个地址重复入表。人手只够做一部分，你打算怎么安排？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "统计报表核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一经营主体迁移后在两个地址重复入表。人手只够做一部分，你打算怎么安排？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，再安排剩下的工作",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "统计报表核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一经营主体迁移后在两个地址重复入表。人手只够做一部分，你打算怎么安排？\n依据：统一代码、经营期间与原始报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，再安排剩下的工作",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域统计质量监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一经营主体迁移后在两个地址重复入表。人手只够做一部分，你打算怎么安排？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，再安排剩下的工作",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国统计调查口径修订：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一经营主体迁移后在两个地址重复入表。人手只够做一部分，你打算怎么安排？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，再安排剩下的工作",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按统计规则核清归属，保留更正链条并修订重复数据，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.0.2",
  "title": "统计报表核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一经营主体迁移后在两个地址重复入表。你准备怎么向对方说明情况？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "统计报表核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一经营主体迁移后在两个地址重复入表。你准备怎么向对方说明情况？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，回头问问是否真的解决",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "统计报表核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一经营主体迁移后在两个地址重复入表。你准备怎么向对方说明情况？\n依据：统一代码、经营期间与原始报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，回头问问是否真的解决",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域统计质量监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一经营主体迁移后在两个地址重复入表。你准备怎么向对方说明情况？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，回头问问是否真的解决",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国统计调查口径修订：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一经营主体迁移后在两个地址重复入表。你准备怎么向对方说明情况？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，回头问问是否真的解决",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按统计规则核清归属，保留更正链条并修订重复数据，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "有回复就算解决，不再理会对方的追问",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 0,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.0.3",
  "title": "统计报表核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同一经营主体迁移后在两个地址重复入表。工作卡在这里，等你拿主意。\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "统计报表核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一经营主体迁移后在两个地址重复入表。工作卡在这里，等你拿主意。\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，把双方分歧说清楚",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "统计报表核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一经营主体迁移后在两个地址重复入表。工作卡在这里，等你拿主意。\n依据：统一代码、经营期间与原始报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，把双方分歧说清楚",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域统计质量监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一经营主体迁移后在两个地址重复入表。工作卡在这里，等你拿主意。\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，把双方分歧说清楚",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国统计调查口径修订：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一经营主体迁移后在两个地址重复入表。工作卡在这里，等你拿主意。\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，把双方分歧说清楚",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按统计规则核清归属，保留更正链条并修订重复数据，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "data.F4.0.4",
  "title": "统计报表核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：同一经营主体迁移后在两个地址重复入表。这周还得说明情况，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "统计报表核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一经营主体迁移后在两个地址重复入表。这周还得说明情况，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，如实说明还没弄清的地方",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "统计报表核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一经营主体迁移后在两个地址重复入表。这周还得说明情况，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，如实说明还没弄清的地方",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域统计质量监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一经营主体迁移后在两个地址重复入表。这周还得说明情况，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，如实说明还没弄清的地方",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国统计调查口径修订：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一经营主体迁移后在两个地址重复入表。这周还得说明情况，你准备怎么办？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，如实说明还没弄清的地方",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按统计规则核清归属，保留更正链条并修订重复数据，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 0,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.0.5",
  "title": "统计报表核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一经营主体迁移后在两个地址重复入表。有人建议先算完成、以后再补，你会怎么选？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "统计报表核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一经营主体迁移后在两个地址重复入表。有人建议先算完成、以后再补，你会怎么选？\n依据：统一代码、经营期间与原始报表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，没做完就继续处理",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "统计报表核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：同一经营主体迁移后在两个地址重复入表。有人建议先算完成、以后再补，你会怎么选？\n依据：统一代码、经营期间与原始报表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，没做完就继续处理",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域统计质量监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：同一经营主体迁移后在两个地址重复入表。有人建议先算完成、以后再补，你会怎么选？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，没做完就继续处理",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国统计调查口径修订：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：同一经营主体迁移后在两个地址重复入表。有人建议先算完成、以后再补，你会怎么选？\n依据：统一代码、经营期间与原始报表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按统计规则核清归属，保留更正链条并修订重复数据，没做完就继续处理",
     "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "统一代码、经营期间与原始报表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按统计规则核清归属，保留更正链条并修订重复数据，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正代码与期间已经核清的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.1.0",
  "title": "调查样本更新：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：抽样框没有覆盖新进入的调查对象。这周就要答复，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "调查样本更新：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：抽样框没有覆盖新进入的调查对象。这周就要答复，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "调查样本更新：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：抽样框没有覆盖新进入的调查对象。这周就要答复，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省调查样本评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：抽样框没有覆盖新进入的调查对象。这周就要答复，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国统计调查制度评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：抽样框没有覆盖新进入的调查对象。这周就要答复，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法补足覆盖并重算权重，说明现有结果的限制",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 1,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.1.1",
  "title": "调查样本更新：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：抽样框没有覆盖新进入的调查对象。人手只够做一部分，你打算怎么安排？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "调查样本更新：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：抽样框没有覆盖新进入的调查对象。人手只够做一部分，你打算怎么安排？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，再安排剩下的工作",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "调查样本更新：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：抽样框没有覆盖新进入的调查对象。人手只够做一部分，你打算怎么安排？\n依据：样本版本、总体变化与抽样规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，再安排剩下的工作",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省调查样本评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：抽样框没有覆盖新进入的调查对象。人手只够做一部分，你打算怎么安排？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，再安排剩下的工作",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国统计调查制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：抽样框没有覆盖新进入的调查对象。人手只够做一部分，你打算怎么安排？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，再安排剩下的工作",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法补足覆盖并重算权重，说明现有结果的限制，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.1.3",
  "title": "调查样本更新：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：抽样框没有覆盖新进入的调查对象。工作卡在这里，等你拿主意。\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "调查样本更新：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：抽样框没有覆盖新进入的调查对象。工作卡在这里，等你拿主意。\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，把双方分歧说清楚",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "调查样本更新：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：抽样框没有覆盖新进入的调查对象。工作卡在这里，等你拿主意。\n依据：样本版本、总体变化与抽样规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，把双方分歧说清楚",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省调查样本评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：抽样框没有覆盖新进入的调查对象。工作卡在这里，等你拿主意。\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，把双方分歧说清楚",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国统计调查制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：抽样框没有覆盖新进入的调查对象。工作卡在这里，等你拿主意。\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，把双方分歧说清楚",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法补足覆盖并重算权重，说明现有结果的限制，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 1,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "data.F4.1.4",
  "title": "调查样本更新：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：抽样框没有覆盖新进入的调查对象。这周还得说明情况，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "调查样本更新：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：抽样框没有覆盖新进入的调查对象。这周还得说明情况，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，如实说明还没弄清的地方",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "调查样本更新：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：抽样框没有覆盖新进入的调查对象。这周还得说明情况，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，如实说明还没弄清的地方",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省调查样本评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：抽样框没有覆盖新进入的调查对象。这周还得说明情况，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，如实说明还没弄清的地方",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国统计调查制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：抽样框没有覆盖新进入的调查对象。这周还得说明情况，你准备怎么办？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，如实说明还没弄清的地方",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法补足覆盖并重算权重，说明现有结果的限制，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 1,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.1.5",
  "title": "调查样本更新：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：抽样框没有覆盖新进入的调查对象。有人建议先算完成、以后再补，你会怎么选？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "调查样本更新：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：抽样框没有覆盖新进入的调查对象。有人建议先算完成、以后再补，你会怎么选？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，没做完就继续处理",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "调查样本更新：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：抽样框没有覆盖新进入的调查对象。有人建议先算完成、以后再补，你会怎么选？\n依据：样本版本、总体变化与抽样规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，没做完就继续处理",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省调查样本评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：抽样框没有覆盖新进入的调查对象。有人建议先算完成、以后再补，你会怎么选？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，没做完就继续处理",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国统计调查制度评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：抽样框没有覆盖新进入的调查对象。有人建议先算完成、以后再补，你会怎么选？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，没做完就继续处理",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法补足覆盖并重算权重，说明现有结果的限制，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.2.0",
  "title": "数据共享权限：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：共享请求包含超出业务必要范围的敏感字段。这周就要答复，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据共享权限：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：共享请求包含超出业务必要范围的敏感字段。这周就要答复，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据共享权限：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：共享请求包含超出业务必要范围的敏感字段。这周就要答复，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据共享协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：共享请求包含超出业务必要范围的敏感字段。这周就要答复，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共数据共享规则：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：共享请求包含超出业务必要范围的敏感字段。这周就要答复，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按最小必要范围核定共享，保留授权和审计记录",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.2.1",
  "title": "数据共享权限：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：共享请求包含超出业务必要范围的敏感字段。人手只够做一部分，你打算怎么安排？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据共享权限：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享请求包含超出业务必要范围的敏感字段。人手只够做一部分，你打算怎么安排？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，再安排剩下的工作",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据共享权限：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享请求包含超出业务必要范围的敏感字段。人手只够做一部分，你打算怎么安排？\n依据：共享依据、字段目录与调用日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，再安排剩下的工作",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据共享协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享请求包含超出业务必要范围的敏感字段。人手只够做一部分，你打算怎么安排？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，再安排剩下的工作",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共数据共享规则：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享请求包含超出业务必要范围的敏感字段。人手只够做一部分，你打算怎么安排？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，再安排剩下的工作",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按最小必要范围核定共享，保留授权和审计记录，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.2.3",
  "title": "数据共享权限：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：共享请求包含超出业务必要范围的敏感字段。工作卡在这里，等你拿主意。\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "数据共享权限：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享请求包含超出业务必要范围的敏感字段。工作卡在这里，等你拿主意。\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，把双方分歧说清楚",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "数据共享权限：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享请求包含超出业务必要范围的敏感字段。工作卡在这里，等你拿主意。\n依据：共享依据、字段目录与调用日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，把双方分歧说清楚",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域数据共享协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享请求包含超出业务必要范围的敏感字段。工作卡在这里，等你拿主意。\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，把双方分歧说清楚",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国公共数据共享规则：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享请求包含超出业务必要范围的敏感字段。工作卡在这里，等你拿主意。\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，把双方分歧说清楚",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按最小必要范围核定共享，保留授权和审计记录，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "data.F4.2.4",
  "title": "数据共享权限：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：共享请求包含超出业务必要范围的敏感字段。这周还得说明情况，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "数据共享权限：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享请求包含超出业务必要范围的敏感字段。这周还得说明情况，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，如实说明还没弄清的地方",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "数据共享权限：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享请求包含超出业务必要范围的敏感字段。这周还得说明情况，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，如实说明还没弄清的地方",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域数据共享协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享请求包含超出业务必要范围的敏感字段。这周还得说明情况，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，如实说明还没弄清的地方",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国公共数据共享规则：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享请求包含超出业务必要范围的敏感字段。这周还得说明情况，你准备怎么办？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，如实说明还没弄清的地方",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按最小必要范围核定共享，保留授权和审计记录，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.2.5",
  "title": "数据共享权限：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：共享请求包含超出业务必要范围的敏感字段。有人建议先算完成、以后再补，你会怎么选？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "数据共享权限：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：共享请求包含超出业务必要范围的敏感字段。有人建议先算完成、以后再补，你会怎么选？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，没做完就继续处理",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "数据共享权限：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：共享请求包含超出业务必要范围的敏感字段。有人建议先算完成、以后再补，你会怎么选？\n依据：共享依据、字段目录与调用日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，没做完就继续处理",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域数据共享协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：共享请求包含超出业务必要范围的敏感字段。有人建议先算完成、以后再补，你会怎么选？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，没做完就继续处理",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国公共数据共享规则：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：共享请求包含超出业务必要范围的敏感字段。有人建议先算完成、以后再补，你会怎么选？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，没做完就继续处理",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按最小必要范围核定共享，保留授权和审计记录，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.3.0",
  "title": "数据目录维护：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：目录标为实时，接口实际返回历史批次。这周就要答复，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据目录维护：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：目录标为实时，接口实际返回历史批次。这周就要答复，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据目录维护：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：目录标为实时，接口实际返回历史批次。这周就要答复，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省数据资源目录治理：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：目录标为实时，接口实际返回历史批次。这周就要答复，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家公共数据目录标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：目录标为实时，接口实际返回历史批次。这周就要答复，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐目录时效和真实数据，告知调用方结果适用范围",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 3,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.3.1",
  "title": "数据目录维护：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：目录标为实时，接口实际返回历史批次。人手只够做一部分，你打算怎么安排？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据目录维护：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：目录标为实时，接口实际返回历史批次。人手只够做一部分，你打算怎么安排？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，再安排剩下的工作",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据目录维护：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：目录标为实时，接口实际返回历史批次。人手只够做一部分，你打算怎么安排？\n依据：更新时点、批次编码与接口日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，再安排剩下的工作",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省数据资源目录治理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：目录标为实时，接口实际返回历史批次。人手只够做一部分，你打算怎么安排？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，再安排剩下的工作",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家公共数据目录标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：目录标为实时，接口实际返回历史批次。人手只够做一部分，你打算怎么安排？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，再安排剩下的工作",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐目录时效和真实数据，告知调用方结果适用范围，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.3.3",
  "title": "数据目录维护：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：目录标为实时，接口实际返回历史批次。工作卡在这里，等你拿主意。\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "数据目录维护：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：目录标为实时，接口实际返回历史批次。工作卡在这里，等你拿主意。\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，把双方分歧说清楚",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "数据目录维护：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：目录标为实时，接口实际返回历史批次。工作卡在这里，等你拿主意。\n依据：更新时点、批次编码与接口日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，把双方分歧说清楚",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省数据资源目录治理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：目录标为实时，接口实际返回历史批次。工作卡在这里，等你拿主意。\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，把双方分歧说清楚",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家公共数据目录标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：目录标为实时，接口实际返回历史批次。工作卡在这里，等你拿主意。\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，把双方分歧说清楚",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐目录时效和真实数据，告知调用方结果适用范围，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "data.F4.3.4",
  "title": "数据目录维护：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：目录标为实时，接口实际返回历史批次。这周还得说明情况，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "数据目录维护：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：目录标为实时，接口实际返回历史批次。这周还得说明情况，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，如实说明还没弄清的地方",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "数据目录维护：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：目录标为实时，接口实际返回历史批次。这周还得说明情况，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，如实说明还没弄清的地方",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省数据资源目录治理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：目录标为实时，接口实际返回历史批次。这周还得说明情况，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，如实说明还没弄清的地方",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家公共数据目录标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：目录标为实时，接口实际返回历史批次。这周还得说明情况，你准备怎么办？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，如实说明还没弄清的地方",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐目录时效和真实数据，告知调用方结果适用范围，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 3,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.3.5",
  "title": "数据目录维护：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：目录标为实时，接口实际返回历史批次。有人建议先算完成、以后再补，你会怎么选？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "数据目录维护：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：目录标为实时，接口实际返回历史批次。有人建议先算完成、以后再补，你会怎么选？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，没做完就继续处理",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "数据目录维护：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：目录标为实时，接口实际返回历史批次。有人建议先算完成、以后再补，你会怎么选？\n依据：更新时点、批次编码与接口日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，没做完就继续处理",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省数据资源目录治理：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：目录标为实时，接口实际返回历史批次。有人建议先算完成、以后再补，你会怎么选？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，没做完就继续处理",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家公共数据目录标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：目录标为实时，接口实际返回历史批次。有人建议先算完成、以后再补，你会怎么选？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，没做完就继续处理",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐目录时效和真实数据，告知调用方结果适用范围，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.4.0",
  "title": "对外数据发布：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：口径变更没有给出可比序列，公众容易误读增长。这周就要答复，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "对外数据发布：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：口径变更没有给出可比序列，公众容易误读增长。这周就要答复，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "对外数据发布：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：口径变更没有给出可比序列，公众容易误读增长。这周就要答复，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据发布质量评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：口径变更没有给出可比序列，公众容易误读增长。这周就要答复，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国统计发布规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：口径变更没有给出可比序列，公众容易误读增长。这周就要答复，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开新增和范围变化，公开可比结果与修订说明",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.4.1",
  "title": "对外数据发布：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：口径变更没有给出可比序列，公众容易误读增长。人手只够做一部分，你打算怎么安排？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "对外数据发布：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：口径变更没有给出可比序列，公众容易误读增长。人手只够做一部分，你打算怎么安排？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，再安排剩下的工作",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "对外数据发布：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：口径变更没有给出可比序列，公众容易误读增长。人手只够做一部分，你打算怎么安排？\n依据：口径版本、历史序列与发布依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，再安排剩下的工作",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据发布质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：口径变更没有给出可比序列，公众容易误读增长。人手只够做一部分，你打算怎么安排？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，再安排剩下的工作",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国统计发布规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：口径变更没有给出可比序列，公众容易误读增长。人手只够做一部分，你打算怎么安排？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，再安排剩下的工作",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开新增和范围变化，公开可比结果与修订说明，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.4.2",
  "title": "对外数据发布：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：口径变更没有给出可比序列，公众容易误读增长。你准备怎么向对方说明情况？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "对外数据发布：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：口径变更没有给出可比序列，公众容易误读增长。你准备怎么向对方说明情况？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，回头问问是否真的解决",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "对外数据发布：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：口径变更没有给出可比序列，公众容易误读增长。你准备怎么向对方说明情况？\n依据：口径版本、历史序列与发布依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，回头问问是否真的解决",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域数据发布质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：口径变更没有给出可比序列，公众容易误读增长。你准备怎么向对方说明情况？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，回头问问是否真的解决",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国统计发布规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：口径变更没有给出可比序列，公众容易误读增长。你准备怎么向对方说明情况？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，回头问问是否真的解决",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开新增和范围变化，公开可比结果与修订说明，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "有回复就算解决，不再理会对方的追问",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 4,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.4.3",
  "title": "对外数据发布：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：口径变更没有给出可比序列，公众容易误读增长。工作卡在这里，等你拿主意。\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "对外数据发布：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：口径变更没有给出可比序列，公众容易误读增长。工作卡在这里，等你拿主意。\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，把双方分歧说清楚",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "对外数据发布：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：口径变更没有给出可比序列，公众容易误读增长。工作卡在这里，等你拿主意。\n依据：口径版本、历史序列与发布依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，把双方分歧说清楚",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域数据发布质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：口径变更没有给出可比序列，公众容易误读增长。工作卡在这里，等你拿主意。\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，把双方分歧说清楚",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国统计发布规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：口径变更没有给出可比序列，公众容易误读增长。工作卡在这里，等你拿主意。\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，把双方分歧说清楚",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开新增和范围变化，公开可比结果与修订说明，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "data.F4.4.4",
  "title": "对外数据发布：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：口径变更没有给出可比序列，公众容易误读增长。这周还得说明情况，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "对外数据发布：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：口径变更没有给出可比序列，公众容易误读增长。这周还得说明情况，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，如实说明还没弄清的地方",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "对外数据发布：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：口径变更没有给出可比序列，公众容易误读增长。这周还得说明情况，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，如实说明还没弄清的地方",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域数据发布质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：口径变更没有给出可比序列，公众容易误读增长。这周还得说明情况，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，如实说明还没弄清的地方",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国统计发布规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：口径变更没有给出可比序列，公众容易误读增长。这周还得说明情况，你准备怎么办？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，如实说明还没弄清的地方",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开新增和范围变化，公开可比结果与修订说明，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.4.5",
  "title": "对外数据发布：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：口径变更没有给出可比序列，公众容易误读增长。有人建议先算完成、以后再补，你会怎么选？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "对外数据发布：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：口径变更没有给出可比序列，公众容易误读增长。有人建议先算完成、以后再补，你会怎么选？\n依据：口径版本、历史序列与发布依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，没做完就继续处理",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "对外数据发布：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：口径变更没有给出可比序列，公众容易误读增长。有人建议先算完成、以后再补，你会怎么选？\n依据：口径版本、历史序列与发布依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，没做完就继续处理",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域数据发布质量评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：口径变更没有给出可比序列，公众容易误读增长。有人建议先算完成、以后再补，你会怎么选？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，没做完就继续处理",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国统计发布规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：口径变更没有给出可比序列，公众容易误读增长。有人建议先算完成、以后再补，你会怎么选？\n依据：口径版本、历史序列与发布依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开新增和范围变化，公开可比结果与修订说明，没做完就继续处理",
     "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "口径版本、历史序列与发布依据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开新增和范围变化，公开可比结果与修订说明，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布同口径可核实的指标；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.5.0",
  "title": "开放数据保护：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：小样本分组可反推单个对象，开放评估未覆盖此风险。这周就要答复，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "开放数据保护：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：小样本分组可反推单个对象，开放评估未覆盖此风险。这周就要答复，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "开放数据保护：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：小样本分组可反推单个对象，开放评估未覆盖此风险。这周就要答复，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域公共数据开放审查：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：小样本分组可反推单个对象，开放评估未覆盖此风险。这周就要答复，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共数据开放标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：小样本分组可反推单个对象，开放评估未覆盖此风险。这周就要答复，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "合并稀疏分组并核验反推风险，按权限审查后开放",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.5.1",
  "title": "开放数据保护：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。人手只够做一部分，你打算怎么安排？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "开放数据保护：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。人手只够做一部分，你打算怎么安排？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，再安排剩下的工作",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "开放数据保护：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。人手只够做一部分，你打算怎么安排？\n依据：分组规则、识别风险与公开范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，再安排剩下的工作",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域公共数据开放审查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。人手只够做一部分，你打算怎么安排？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，再安排剩下的工作",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共数据开放标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。人手只够做一部分，你打算怎么安排？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，再安排剩下的工作",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "合并稀疏分组并核验反推风险，按权限审查后开放，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.5.3",
  "title": "开放数据保护：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：小样本分组可反推单个对象，开放评估未覆盖此风险。工作卡在这里，等你拿主意。\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "开放数据保护：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：小样本分组可反推单个对象，开放评估未覆盖此风险。工作卡在这里，等你拿主意。\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，把双方分歧说清楚",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "开放数据保护：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：小样本分组可反推单个对象，开放评估未覆盖此风险。工作卡在这里，等你拿主意。\n依据：分组规则、识别风险与公开范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，把双方分歧说清楚",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域公共数据开放审查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：小样本分组可反推单个对象，开放评估未覆盖此风险。工作卡在这里，等你拿主意。\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，把双方分歧说清楚",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国公共数据开放标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：小样本分组可反推单个对象，开放评估未覆盖此风险。工作卡在这里，等你拿主意。\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，把双方分歧说清楚",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "合并稀疏分组并核验反推风险，按权限审查后开放，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "data.F4.5.4",
  "title": "开放数据保护：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：小样本分组可反推单个对象，开放评估未覆盖此风险。这周还得说明情况，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "开放数据保护：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：小样本分组可反推单个对象，开放评估未覆盖此风险。这周还得说明情况，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，如实说明还没弄清的地方",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "开放数据保护：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：小样本分组可反推单个对象，开放评估未覆盖此风险。这周还得说明情况，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，如实说明还没弄清的地方",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域公共数据开放审查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：小样本分组可反推单个对象，开放评估未覆盖此风险。这周还得说明情况，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，如实说明还没弄清的地方",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国公共数据开放标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：小样本分组可反推单个对象，开放评估未覆盖此风险。这周还得说明情况，你准备怎么办？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，如实说明还没弄清的地方",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "合并稀疏分组并核验反推风险，按权限审查后开放，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.F4.5.5",
  "title": "开放数据保护：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。有人建议先算完成、以后再补，你会怎么选？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "开放数据保护：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。有人建议先算完成、以后再补，你会怎么选？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，没做完就继续处理",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "开放数据保护：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。有人建议先算完成、以后再补，你会怎么选？\n依据：分组规则、识别风险与公开范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，没做完就继续处理",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域公共数据开放审查：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。有人建议先算完成、以后再补，你会怎么选？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，没做完就继续处理",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国公共数据开放标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：小样本分组可反推单个对象，开放评估未覆盖此风险。有人建议先算完成、以后再补，你会怎么选？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，没做完就继续处理",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "合并稀疏分组并核验反推风险，按权限审查后开放，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "govOffice.F4.5.0",
  "title": "值班信息衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：发送日志有记录，但接收与转办节点未签收。这周就要答复，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "值班信息衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：发送日志有记录，但接收与转办节点未签收。这周就要答复，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "值班信息衔接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：发送日志有记录，但接收与转办节点未签收。这周就要答复，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市重大信息报送衔接：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：发送日志有记录，但接收与转办节点未签收。这周就要答复，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家重大信息报送机制：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：发送日志有记录，但接收与转办节点未签收。这周就要答复，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核验真实送达与处置链条，恢复必要备援联系",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足关键接收节点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "govOffice",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "line": "govOffice",
  "ownerLine": "govOffice",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "govOffice.F4.5.1",
  "title": "值班信息衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：发送日志有记录，但接收与转办节点未签收。人手只够做一部分，你打算怎么安排？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "值班信息衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志有记录，但接收与转办节点未签收。人手只够做一部分，你打算怎么安排？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，再安排剩下的工作",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "值班信息衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志有记录，但接收与转办节点未签收。人手只够做一部分，你打算怎么安排？\n依据：发送时点、接收回执与转办职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，再安排剩下的工作",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市重大信息报送衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志有记录，但接收与转办节点未签收。人手只够做一部分，你打算怎么安排？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，再安排剩下的工作",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家重大信息报送机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志有记录，但接收与转办节点未签收。人手只够做一部分，你打算怎么安排？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，再安排剩下的工作",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核验真实送达与处置链条，恢复必要备援联系，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足关键接收节点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "govOffice",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "line": "govOffice",
  "ownerLine": "govOffice",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "govOffice.F4.5.3",
  "title": "值班信息衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：发送日志有记录，但接收与转办节点未签收。工作卡在这里，等你拿主意。\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "值班信息衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志有记录，但接收与转办节点未签收。工作卡在这里，等你拿主意。\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，把双方分歧说清楚",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "值班信息衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志有记录，但接收与转办节点未签收。工作卡在这里，等你拿主意。\n依据：发送时点、接收回执与转办职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，把双方分歧说清楚",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市重大信息报送衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志有记录，但接收与转办节点未签收。工作卡在这里，等你拿主意。\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，把双方分歧说清楚",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家重大信息报送机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志有记录，但接收与转办节点未签收。工作卡在这里，等你拿主意。\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，把双方分歧说清楚",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核验真实送达与处置链条，恢复必要备援联系，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足关键接收节点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "govOffice",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "office",
  "line": "govOffice",
  "ownerLine": "govOffice",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "govOffice.F4.5.4",
  "title": "值班信息衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：发送日志有记录，但接收与转办节点未签收。这周还得说明情况，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "值班信息衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志有记录，但接收与转办节点未签收。这周还得说明情况，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，如实说明还没弄清的地方",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "值班信息衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志有记录，但接收与转办节点未签收。这周还得说明情况，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，如实说明还没弄清的地方",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市重大信息报送衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志有记录，但接收与转办节点未签收。这周还得说明情况，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，如实说明还没弄清的地方",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家重大信息报送机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志有记录，但接收与转办节点未签收。这周还得说明情况，你准备怎么办？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，如实说明还没弄清的地方",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核验真实送达与处置链条，恢复必要备援联系，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足关键接收节点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "govOffice",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "line": "govOffice",
  "ownerLine": "govOffice",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "govOffice.F4.5.5",
  "title": "值班信息衔接：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发送日志有记录，但接收与转办节点未签收。有人建议先算完成、以后再补，你会怎么选？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "值班信息衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发送日志有记录，但接收与转办节点未签收。有人建议先算完成、以后再补，你会怎么选？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，没做完就继续处理",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "值班信息衔接：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：发送日志有记录，但接收与转办节点未签收。有人建议先算完成、以后再补，你会怎么选？\n依据：发送时点、接收回执与转办职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，没做完就继续处理",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市重大信息报送衔接：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：发送日志有记录，但接收与转办节点未签收。有人建议先算完成、以后再补，你会怎么选？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，没做完就继续处理",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家重大信息报送机制：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：发送日志有记录，但接收与转办节点未签收。有人建议先算完成、以后再补，你会怎么选？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，没做完就继续处理",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核验真实送达与处置链条，恢复必要备援联系，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足关键接收节点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "govOffice",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "line": "govOffice",
  "ownerLine": "govOffice",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "org.F4.1.0",
  "title": "机构编制核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：实有人数与获批编制口径不同，报告未说明差异。这周就要答复，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "机构编制核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：实有人数与获批编制口径不同，报告未说明差异。这周就要答复，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "机构编制核验：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：实有人数与获批编制口径不同，报告未说明差异。这周就要答复，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域机构编制监督：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：实有人数与获批编制口径不同，报告未说明差异。这周就要答复，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机构编制规则评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：实有人数与获批编制口径不同，报告未说明差异。这周就要答复，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按批准口径核实差异，依法提出纠正与核定意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "org",
   "index": 1,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "org.F4.1.1",
  "title": "机构编制核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：实有人数与获批编制口径不同，报告未说明差异。人手只够做一部分，你打算怎么安排？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "机构编制核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：实有人数与获批编制口径不同，报告未说明差异。人手只够做一部分，你打算怎么安排？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，再安排剩下的工作",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "机构编制核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：实有人数与获批编制口径不同，报告未说明差异。人手只够做一部分，你打算怎么安排？\n依据：编制批复、实名信息与岗位清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，再安排剩下的工作",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域机构编制监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：实有人数与获批编制口径不同，报告未说明差异。人手只够做一部分，你打算怎么安排？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，再安排剩下的工作",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机构编制规则评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：实有人数与获批编制口径不同，报告未说明差异。人手只够做一部分，你打算怎么安排？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，再安排剩下的工作",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按批准口径核实差异，依法提出纠正与核定意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "org",
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "org.F4.1.3",
  "title": "机构编制核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：实有人数与获批编制口径不同，报告未说明差异。工作卡在这里，等你拿主意。\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "机构编制核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：实有人数与获批编制口径不同，报告未说明差异。工作卡在这里，等你拿主意。\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，把双方分歧说清楚",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机构编制核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：实有人数与获批编制口径不同，报告未说明差异。工作卡在这里，等你拿主意。\n依据：编制批复、实名信息与岗位清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，把双方分歧说清楚",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域机构编制监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：实有人数与获批编制口径不同，报告未说明差异。工作卡在这里，等你拿主意。\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，把双方分歧说清楚",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机构编制规则评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：实有人数与获批编制口径不同，报告未说明差异。工作卡在这里，等你拿主意。\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，把双方分歧说清楚",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按批准口径核实差异，依法提出纠正与核定意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "org",
   "index": 1,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "org.F4.1.4",
  "title": "机构编制核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：实有人数与获批编制口径不同，报告未说明差异。这周还得说明情况，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "机构编制核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：实有人数与获批编制口径不同，报告未说明差异。这周还得说明情况，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，如实说明还没弄清的地方",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机构编制核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：实有人数与获批编制口径不同，报告未说明差异。这周还得说明情况，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，如实说明还没弄清的地方",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域机构编制监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：实有人数与获批编制口径不同，报告未说明差异。这周还得说明情况，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，如实说明还没弄清的地方",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机构编制规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：实有人数与获批编制口径不同，报告未说明差异。这周还得说明情况，你准备怎么办？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，如实说明还没弄清的地方",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按批准口径核实差异，依法提出纠正与核定意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "org",
   "index": 1,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "org.F4.1.5",
  "title": "机构编制核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：实有人数与获批编制口径不同，报告未说明差异。有人建议先算完成、以后再补，你会怎么选？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "机构编制核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：实有人数与获批编制口径不同，报告未说明差异。有人建议先算完成、以后再补，你会怎么选？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，没做完就继续处理",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "机构编制核验：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：实有人数与获批编制口径不同，报告未说明差异。有人建议先算完成、以后再补，你会怎么选？\n依据：编制批复、实名信息与岗位清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，没做完就继续处理",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域机构编制监督：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：实有人数与获批编制口径不同，报告未说明差异。有人建议先算完成、以后再补，你会怎么选？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，没做完就继续处理",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机构编制规则评估：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：实有人数与获批编制口径不同，报告未说明差异。有人建议先算完成、以后再补，你会怎么选？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，没做完就继续处理",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按批准口径核实差异，依法提出纠正与核定意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "org",
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.F4.0.0",
  "title": "新闻发布事实复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：发布稿将业务部门的初步判断写成确定事实。这周就要答复，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "新闻发布事实复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：发布稿将业务部门的初步判断写成确定事实。这周就要答复，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "新闻发布事实复核：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：发布稿将业务部门的初步判断写成确定事实。这周就要答复，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域新闻发布衔接：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：发布稿将业务部门的初步判断写成确定事实。这周就要答复，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国重大信息发布机制：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：发布稿将业务部门的初步判断写成确定事实。这周就要答复，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "由主责机关核定事实，宣传负责准确表达和发布衔接",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 0,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.F4.0.1",
  "title": "新闻发布事实复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：发布稿将业务部门的初步判断写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "新闻发布事实复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发布稿将业务部门的初步判断写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，再安排剩下的工作",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "新闻发布事实复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发布稿将业务部门的初步判断写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：业务核实稿、发布版本与证据状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，再安排剩下的工作",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域新闻发布衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发布稿将业务部门的初步判断写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，再安排剩下的工作",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国重大信息发布机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发布稿将业务部门的初步判断写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，再安排剩下的工作",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "由主责机关核定事实，宣传负责准确表达和发布衔接，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.F4.0.3",
  "title": "新闻发布事实复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：发布稿将业务部门的初步判断写成确定事实。工作卡在这里，等你拿主意。\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "新闻发布事实复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发布稿将业务部门的初步判断写成确定事实。工作卡在这里，等你拿主意。\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，把双方分歧说清楚",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "新闻发布事实复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发布稿将业务部门的初步判断写成确定事实。工作卡在这里，等你拿主意。\n依据：业务核实稿、发布版本与证据状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，把双方分歧说清楚",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域新闻发布衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发布稿将业务部门的初步判断写成确定事实。工作卡在这里，等你拿主意。\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，把双方分歧说清楚",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国重大信息发布机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发布稿将业务部门的初步判断写成确定事实。工作卡在这里，等你拿主意。\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，把双方分歧说清楚",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "由主责机关核定事实，宣传负责准确表达和发布衔接，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "prop.F4.0.4",
  "title": "新闻发布事实复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：发布稿将业务部门的初步判断写成确定事实。这周还得说明情况，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "新闻发布事实复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发布稿将业务部门的初步判断写成确定事实。这周还得说明情况，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，如实说明还没弄清的地方",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "新闻发布事实复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发布稿将业务部门的初步判断写成确定事实。这周还得说明情况，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，如实说明还没弄清的地方",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域新闻发布衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发布稿将业务部门的初步判断写成确定事实。这周还得说明情况，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，如实说明还没弄清的地方",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国重大信息发布机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发布稿将业务部门的初步判断写成确定事实。这周还得说明情况，你准备怎么办？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，如实说明还没弄清的地方",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "由主责机关核定事实，宣传负责准确表达和发布衔接，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 0,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.F4.0.5",
  "title": "新闻发布事实复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发布稿将业务部门的初步判断写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "新闻发布事实复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发布稿将业务部门的初步判断写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，没做完就继续处理",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "新闻发布事实复核：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：发布稿将业务部门的初步判断写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：业务核实稿、发布版本与证据状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，没做完就继续处理",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域新闻发布衔接：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：发布稿将业务部门的初步判断写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，没做完就继续处理",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国重大信息发布机制：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：发布稿将业务部门的初步判断写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，没做完就继续处理",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "由主责机关核定事实，宣传负责准确表达和发布衔接，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.F4.1.0",
  "title": "理论学习服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：学习覆盖统计把重复参与算成新增覆盖。这周就要答复，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "理论学习服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：学习覆盖统计把重复参与算成新增覆盖。这周就要答复，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "理论学习服务：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：学习覆盖统计把重复参与算成新增覆盖。这周就要答复，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省理论学习质量评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：学习覆盖统计把重复参与算成新增覆盖。这周就要答复，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国理论宣传服务评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：学习覆盖统计把重复参与算成新增覆盖。这周就要答复，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开人数与人次，核实服务效果后改进安排",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 1,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.F4.1.1",
  "title": "理论学习服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：学习覆盖统计把重复参与算成新增覆盖。人手只够做一部分，你打算怎么安排？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "理论学习服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：学习覆盖统计把重复参与算成新增覆盖。人手只够做一部分，你打算怎么安排？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，再安排剩下的工作",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "理论学习服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：学习覆盖统计把重复参与算成新增覆盖。人手只够做一部分，你打算怎么安排？\n依据：参与记录、课程内容与学习反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，再安排剩下的工作",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省理论学习质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：学习覆盖统计把重复参与算成新增覆盖。人手只够做一部分，你打算怎么安排？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，再安排剩下的工作",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国理论宣传服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：学习覆盖统计把重复参与算成新增覆盖。人手只够做一部分，你打算怎么安排？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，再安排剩下的工作",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开人数与人次，核实服务效果后改进安排，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.F4.1.3",
  "title": "理论学习服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：学习覆盖统计把重复参与算成新增覆盖。工作卡在这里，等你拿主意。\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "理论学习服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：学习覆盖统计把重复参与算成新增覆盖。工作卡在这里，等你拿主意。\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，把双方分歧说清楚",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "理论学习服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：学习覆盖统计把重复参与算成新增覆盖。工作卡在这里，等你拿主意。\n依据：参与记录、课程内容与学习反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，把双方分歧说清楚",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省理论学习质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：学习覆盖统计把重复参与算成新增覆盖。工作卡在这里，等你拿主意。\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，把双方分歧说清楚",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国理论宣传服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：学习覆盖统计把重复参与算成新增覆盖。工作卡在这里，等你拿主意。\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，把双方分歧说清楚",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开人数与人次，核实服务效果后改进安排，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 1,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "prop.F4.1.4",
  "title": "理论学习服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：学习覆盖统计把重复参与算成新增覆盖。这周还得说明情况，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "理论学习服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：学习覆盖统计把重复参与算成新增覆盖。这周还得说明情况，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，如实说明还没弄清的地方",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "理论学习服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：学习覆盖统计把重复参与算成新增覆盖。这周还得说明情况，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，如实说明还没弄清的地方",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省理论学习质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：学习覆盖统计把重复参与算成新增覆盖。这周还得说明情况，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，如实说明还没弄清的地方",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国理论宣传服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：学习覆盖统计把重复参与算成新增覆盖。这周还得说明情况，你准备怎么办？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，如实说明还没弄清的地方",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开人数与人次，核实服务效果后改进安排，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 1,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.F4.1.5",
  "title": "理论学习服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：学习覆盖统计把重复参与算成新增覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "理论学习服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：学习覆盖统计把重复参与算成新增覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，没做完就继续处理",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "理论学习服务：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：学习覆盖统计把重复参与算成新增覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：参与记录、课程内容与学习反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，没做完就继续处理",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省理论学习质量评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：学习覆盖统计把重复参与算成新增覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，没做完就继续处理",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国理论宣传服务评估：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：学习覆盖统计把重复参与算成新增覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，没做完就继续处理",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开人数与人次，核实服务效果后改进安排，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.2.0",
  "title": "平安建设指标：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：考核只取报送数量，重复统计和真实风险未分开。这周就要答复，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "平安建设指标：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：考核只取报送数量，重复统计和真实风险未分开。这周就要答复，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "平安建设指标：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：考核只取报送数量，重复统计和真实风险未分开。这周就要答复，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省平安建设评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：考核只取报送数量，重复统计和真实风险未分开。这周就要答复，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国平安建设评价标准：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：考核只取报送数量，重复统计和真实风险未分开。这周就要答复，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "校正重复与口径，按实际风险提出评价建议",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.2.1",
  "title": "平安建设指标：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：考核只取报送数量，重复统计和真实风险未分开。人手只够做一部分，你打算怎么安排？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "平安建设指标：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：考核只取报送数量，重复统计和真实风险未分开。人手只够做一部分，你打算怎么安排？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，再安排剩下的工作",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "平安建设指标：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：考核只取报送数量，重复统计和真实风险未分开。人手只够做一部分，你打算怎么安排？\n依据：指标定义、风险记录与核验样本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，再安排剩下的工作",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省平安建设评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：考核只取报送数量，重复统计和真实风险未分开。人手只够做一部分，你打算怎么安排？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，再安排剩下的工作",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国平安建设评价标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：考核只取报送数量，重复统计和真实风险未分开。人手只够做一部分，你打算怎么安排？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，再安排剩下的工作",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "校正重复与口径，按实际风险提出评价建议，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.2.2",
  "title": "平安建设指标：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：考核只取报送数量，重复统计和真实风险未分开。你准备怎么向对方说明情况？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "平安建设指标：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：考核只取报送数量，重复统计和真实风险未分开。你准备怎么向对方说明情况？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，回头问问是否真的解决",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "平安建设指标：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：考核只取报送数量，重复统计和真实风险未分开。你准备怎么向对方说明情况？\n依据：指标定义、风险记录与核验样本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，回头问问是否真的解决",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省平安建设评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：考核只取报送数量，重复统计和真实风险未分开。你准备怎么向对方说明情况？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，回头问问是否真的解决",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国平安建设评价标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：考核只取报送数量，重复统计和真实风险未分开。你准备怎么向对方说明情况？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，回头问问是否真的解决",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "校正重复与口径，按实际风险提出评价建议，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "有回复就算解决，不再理会对方的追问",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 2,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.2.3",
  "title": "平安建设指标：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：考核只取报送数量，重复统计和真实风险未分开。工作卡在这里，等你拿主意。\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "平安建设指标：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：考核只取报送数量，重复统计和真实风险未分开。工作卡在这里，等你拿主意。\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，把双方分歧说清楚",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "平安建设指标：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：考核只取报送数量，重复统计和真实风险未分开。工作卡在这里，等你拿主意。\n依据：指标定义、风险记录与核验样本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，把双方分歧说清楚",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省平安建设评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：考核只取报送数量，重复统计和真实风险未分开。工作卡在这里，等你拿主意。\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，把双方分歧说清楚",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国平安建设评价标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：考核只取报送数量，重复统计和真实风险未分开。工作卡在这里，等你拿主意。\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，把双方分歧说清楚",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "校正重复与口径，按实际风险提出评价建议，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "polaff.F4.2.4",
  "title": "平安建设指标：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：考核只取报送数量，重复统计和真实风险未分开。这周还得说明情况，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "平安建设指标：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：考核只取报送数量，重复统计和真实风险未分开。这周还得说明情况，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，如实说明还没弄清的地方",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "平安建设指标：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：考核只取报送数量，重复统计和真实风险未分开。这周还得说明情况，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，如实说明还没弄清的地方",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省平安建设评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：考核只取报送数量，重复统计和真实风险未分开。这周还得说明情况，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，如实说明还没弄清的地方",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国平安建设评价标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：考核只取报送数量，重复统计和真实风险未分开。这周还得说明情况，你准备怎么办？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，如实说明还没弄清的地方",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "校正重复与口径，按实际风险提出评价建议，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.2.5",
  "title": "平安建设指标：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：考核只取报送数量，重复统计和真实风险未分开。有人建议先算完成、以后再补，你会怎么选？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "平安建设指标：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：考核只取报送数量，重复统计和真实风险未分开。有人建议先算完成、以后再补，你会怎么选？\n依据：指标定义、风险记录与核验样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，没做完就继续处理",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "平安建设指标：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：考核只取报送数量，重复统计和真实风险未分开。有人建议先算完成、以后再补，你会怎么选？\n依据：指标定义、风险记录与核验样本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，没做完就继续处理",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省平安建设评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：考核只取报送数量，重复统计和真实风险未分开。有人建议先算完成、以后再补，你会怎么选？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，没做完就继续处理",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国平安建设评价标准：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：考核只取报送数量，重复统计和真实风险未分开。有人建议先算完成、以后再补，你会怎么选？\n依据：指标定义、风险记录与核验样本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "校正重复与口径，按实际风险提出评价建议，没做完就继续处理",
     "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "指标定义、风险记录与核验样本",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "校正重复与口径，按实际风险提出评价建议，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源和指标一致的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.5.0",
  "title": "政法队伍教育：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：教育完成统计只有签到，纪律与履职问题未反馈。这周就要答复，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政法队伍教育：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：教育完成统计只有签到，纪律与履职问题未反馈。这周就要答复，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政法队伍教育：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：教育完成统计只有签到，纪律与履职问题未反馈。这周就要答复，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省政法教育质量评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：教育完成统计只有签到，纪律与履职问题未反馈。这周就要答复，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政法队伍建设制度：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：教育完成统计只有签到，纪律与履职问题未反馈。这周就要答复，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价参训和改进结果，问题依管辖交有权机关",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.5.1",
  "title": "政法队伍教育：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：教育完成统计只有签到，纪律与履职问题未反馈。人手只够做一部分，你打算怎么安排？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政法队伍教育：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：教育完成统计只有签到，纪律与履职问题未反馈。人手只够做一部分，你打算怎么安排？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，再安排剩下的工作",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政法队伍教育：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：教育完成统计只有签到，纪律与履职问题未反馈。人手只够做一部分，你打算怎么安排？\n依据：培训记录、履职反馈与组织职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，再安排剩下的工作",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省政法教育质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：教育完成统计只有签到，纪律与履职问题未反馈。人手只够做一部分，你打算怎么安排？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，再安排剩下的工作",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政法队伍建设制度：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：教育完成统计只有签到，纪律与履职问题未反馈。人手只够做一部分，你打算怎么安排？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，再安排剩下的工作",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价参训和改进结果，问题依管辖交有权机关，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.5.3",
  "title": "政法队伍教育：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：教育完成统计只有签到，纪律与履职问题未反馈。工作卡在这里，等你拿主意。\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政法队伍教育：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：教育完成统计只有签到，纪律与履职问题未反馈。工作卡在这里，等你拿主意。\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，把双方分歧说清楚",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政法队伍教育：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：教育完成统计只有签到，纪律与履职问题未反馈。工作卡在这里，等你拿主意。\n依据：培训记录、履职反馈与组织职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，把双方分歧说清楚",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省政法教育质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：教育完成统计只有签到，纪律与履职问题未反馈。工作卡在这里，等你拿主意。\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，把双方分歧说清楚",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国政法队伍建设制度：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：教育完成统计只有签到，纪律与履职问题未反馈。工作卡在这里，等你拿主意。\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，把双方分歧说清楚",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价参训和改进结果，问题依管辖交有权机关，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "polaff.F4.5.4",
  "title": "政法队伍教育：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：教育完成统计只有签到，纪律与履职问题未反馈。这周还得说明情况，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政法队伍教育：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：教育完成统计只有签到，纪律与履职问题未反馈。这周还得说明情况，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，如实说明还没弄清的地方",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政法队伍教育：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：教育完成统计只有签到，纪律与履职问题未反馈。这周还得说明情况，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，如实说明还没弄清的地方",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省政法教育质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：教育完成统计只有签到，纪律与履职问题未反馈。这周还得说明情况，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，如实说明还没弄清的地方",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国政法队伍建设制度：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：教育完成统计只有签到，纪律与履职问题未反馈。这周还得说明情况，你准备怎么办？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，如实说明还没弄清的地方",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价参训和改进结果，问题依管辖交有权机关，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "polaff.F4.5.5",
  "title": "政法队伍教育：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：教育完成统计只有签到，纪律与履职问题未反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政法队伍教育：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：教育完成统计只有签到，纪律与履职问题未反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，没做完就继续处理",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政法队伍教育：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：教育完成统计只有签到，纪律与履职问题未反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、履职反馈与组织职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，没做完就继续处理",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省政法教育质量评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：教育完成统计只有签到，纪律与履职问题未反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，没做完就继续处理",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国政法队伍建设制度：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：教育完成统计只有签到，纪律与履职问题未反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，没做完就继续处理",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价参训和改进结果，问题依管辖交有权机关，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "polaff",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.F4.3.0",
  "title": "数据安全协同：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：数据流转记录没有标明接收责任和授权期限。这周就要答复，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据安全协同：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：数据流转记录没有标明接收责任和授权期限。这周就要答复，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据安全协同：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：数据流转记录没有标明接收责任和授权期限。这周就要答复，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据安全风险评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：数据流转记录没有标明接收责任和授权期限。这周就要答复，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省数据安全协作机制：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：数据流转记录没有标明接收责任和授权期限。这周就要答复，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按职责核实安全与权限，不代替业务机关扩张数据用途",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 3,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.F4.3.1",
  "title": "数据安全协同：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：数据流转记录没有标明接收责任和授权期限。人手只够做一部分，你打算怎么安排？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据安全协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：数据流转记录没有标明接收责任和授权期限。人手只够做一部分，你打算怎么安排？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，再安排剩下的工作",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据安全协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：数据流转记录没有标明接收责任和授权期限。人手只够做一部分，你打算怎么安排？\n依据：分类分级、授权资料与流转日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，再安排剩下的工作",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据安全风险评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：数据流转记录没有标明接收责任和授权期限。人手只够做一部分，你打算怎么安排？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，再安排剩下的工作",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省数据安全协作机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：数据流转记录没有标明接收责任和授权期限。人手只够做一部分，你打算怎么安排？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，再安排剩下的工作",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按职责核实安全与权限，不代替业务机关扩张数据用途，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.F4.3.3",
  "title": "数据安全协同：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：数据流转记录没有标明接收责任和授权期限。工作卡在这里，等你拿主意。\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "数据安全协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：数据流转记录没有标明接收责任和授权期限。工作卡在这里，等你拿主意。\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，把双方分歧说清楚",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "数据安全协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：数据流转记录没有标明接收责任和授权期限。工作卡在这里，等你拿主意。\n依据：分类分级、授权资料与流转日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，把双方分歧说清楚",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域数据安全风险评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：数据流转记录没有标明接收责任和授权期限。工作卡在这里，等你拿主意。\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，把双方分歧说清楚",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省数据安全协作机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：数据流转记录没有标明接收责任和授权期限。工作卡在这里，等你拿主意。\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，把双方分歧说清楚",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按职责核实安全与权限，不代替业务机关扩张数据用途，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "cyber.F4.3.4",
  "title": "数据安全协同：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：数据流转记录没有标明接收责任和授权期限。这周还得说明情况，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "数据安全协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：数据流转记录没有标明接收责任和授权期限。这周还得说明情况，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，如实说明还没弄清的地方",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "数据安全协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：数据流转记录没有标明接收责任和授权期限。这周还得说明情况，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，如实说明还没弄清的地方",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域数据安全风险评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：数据流转记录没有标明接收责任和授权期限。这周还得说明情况，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，如实说明还没弄清的地方",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省数据安全协作机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：数据流转记录没有标明接收责任和授权期限。这周还得说明情况，你准备怎么办？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，如实说明还没弄清的地方",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按职责核实安全与权限，不代替业务机关扩张数据用途，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 3,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.F4.3.5",
  "title": "数据安全协同：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：数据流转记录没有标明接收责任和授权期限。有人建议先算完成、以后再补，你会怎么选？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "数据安全协同：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：数据流转记录没有标明接收责任和授权期限。有人建议先算完成、以后再补，你会怎么选？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，没做完就继续处理",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "数据安全协同：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：数据流转记录没有标明接收责任和授权期限。有人建议先算完成、以后再补，你会怎么选？\n依据：分类分级、授权资料与流转日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，没做完就继续处理",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域数据安全风险评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：数据流转记录没有标明接收责任和授权期限。有人建议先算完成、以后再补，你会怎么选？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，没做完就继续处理",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省数据安全协作机制：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：数据流转记录没有标明接收责任和授权期限。有人建议先算完成、以后再补，你会怎么选？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，没做完就继续处理",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按职责核实安全与权限，不代替业务机关扩张数据用途，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.F4.5.0",
  "title": "网络服务反馈：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈处理统计以自动回复代替实际解决。这周就要答复，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "网络服务反馈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈处理统计以自动回复代替实际解决。这周就要答复，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开接收和解决，核清共性权益障碍",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "网络服务反馈：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：反馈处理统计以自动回复代替实际解决。这周就要答复，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开接收和解决，核清共性权益障碍",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省网络服务质量评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：反馈处理统计以自动回复代替实际解决。这周就要答复，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开接收和解决，核清共性权益障碍",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国网络权益服务规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：反馈处理统计以自动回复代替实际解决。这周就要答复，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开接收和解决，核清共性权益障碍",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开接收和解决，核清共性权益障碍",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.F4.5.1",
  "title": "网络服务反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：反馈处理统计以自动回复代替实际解决。人手只够做一部分，你打算怎么安排？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "网络服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈处理统计以自动回复代替实际解决。人手只够做一部分，你打算怎么安排？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，再安排剩下的工作",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "网络服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈处理统计以自动回复代替实际解决。人手只够做一部分，你打算怎么安排？\n依据：反馈编号、处理记录与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，再安排剩下的工作",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省网络服务质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈处理统计以自动回复代替实际解决。人手只够做一部分，你打算怎么安排？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，再安排剩下的工作",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国网络权益服务规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈处理统计以自动回复代替实际解决。人手只够做一部分，你打算怎么安排？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，再安排剩下的工作",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开接收和解决，核清共性权益障碍，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.F4.5.3",
  "title": "网络服务反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理统计以自动回复代替实际解决。工作卡在这里，等你拿主意。\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "网络服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理统计以自动回复代替实际解决。工作卡在这里，等你拿主意。\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，把双方分歧说清楚",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "网络服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理统计以自动回复代替实际解决。工作卡在这里，等你拿主意。\n依据：反馈编号、处理记录与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，把双方分歧说清楚",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省网络服务质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理统计以自动回复代替实际解决。工作卡在这里，等你拿主意。\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，把双方分歧说清楚",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国网络权益服务规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理统计以自动回复代替实际解决。工作卡在这里，等你拿主意。\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，把双方分歧说清楚",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开接收和解决，核清共性权益障碍，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "cyber.F4.5.4",
  "title": "网络服务反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：反馈处理统计以自动回复代替实际解决。这周还得说明情况，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "网络服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈处理统计以自动回复代替实际解决。这周还得说明情况，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，如实说明还没弄清的地方",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "网络服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈处理统计以自动回复代替实际解决。这周还得说明情况，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，如实说明还没弄清的地方",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省网络服务质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈处理统计以自动回复代替实际解决。这周还得说明情况，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，如实说明还没弄清的地方",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国网络权益服务规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈处理统计以自动回复代替实际解决。这周还得说明情况，你准备怎么办？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，如实说明还没弄清的地方",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开接收和解决，核清共性权益障碍，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.F4.5.5",
  "title": "网络服务反馈：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈处理统计以自动回复代替实际解决。有人建议先算完成、以后再补，你会怎么选？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "网络服务反馈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈处理统计以自动回复代替实际解决。有人建议先算完成、以后再补，你会怎么选？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，没做完就继续处理",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "网络服务反馈：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：反馈处理统计以自动回复代替实际解决。有人建议先算完成、以后再补，你会怎么选？\n依据：反馈编号、处理记录与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，没做完就继续处理",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省网络服务质量评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：反馈处理统计以自动回复代替实际解决。有人建议先算完成、以后再补，你会怎么选？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，没做完就继续处理",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国网络权益服务规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：反馈处理统计以自动回复代替实际解决。有人建议先算完成、以后再补，你会怎么选？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，没做完就继续处理",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开接收和解决，核清共性权益障碍，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policy.F4.2.0",
  "title": "政策效果评估：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同期口径变化被当成政策效果。这周就要答复，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策效果评估：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同期口径变化被当成政策效果。这周就要答复，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策效果评估：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：同期口径变化被当成政策效果。这周就要答复，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级政策实施评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：同期口径变化被当成政策效果。这周就要答复，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政策实施效果评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：同期口径变化被当成政策效果。这周就要答复，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分口径和真实效果，保留假设与不确定性",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "policy",
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policy.F4.2.1",
  "title": "政策效果评估：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：同期口径变化被当成政策效果。人手只够做一部分，你打算怎么安排？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策效果评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同期口径变化被当成政策效果。人手只够做一部分，你打算怎么安排？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，再安排剩下的工作",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策效果评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同期口径变化被当成政策效果。人手只够做一部分，你打算怎么安排？\n依据：政策时点、可比数据与外部变化。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，再安排剩下的工作",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级政策实施评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同期口径变化被当成政策效果。人手只够做一部分，你打算怎么安排？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，再安排剩下的工作",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政策实施效果评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同期口径变化被当成政策效果。人手只够做一部分，你打算怎么安排？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，再安排剩下的工作",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分口径和真实效果，保留假设与不确定性，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "policy",
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policy.F4.2.2",
  "title": "政策效果评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同期口径变化被当成政策效果。你准备怎么向对方说明情况？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政策效果评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同期口径变化被当成政策效果。你准备怎么向对方说明情况？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，回头问问是否真的解决",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政策效果评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同期口径变化被当成政策效果。你准备怎么向对方说明情况？\n依据：政策时点、可比数据与外部变化。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，回头问问是否真的解决",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级政策实施评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同期口径变化被当成政策效果。你准备怎么向对方说明情况？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，回头问问是否真的解决",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国政策实施效果评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同期口径变化被当成政策效果。你准备怎么向对方说明情况？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，回头问问是否真的解决",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分口径和真实效果，保留假设与不确定性，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "有回复就算解决，不再理会对方的追问",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "policy",
   "index": 2,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policy.F4.2.3",
  "title": "政策效果评估：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同期口径变化被当成政策效果。工作卡在这里，等你拿主意。\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政策效果评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同期口径变化被当成政策效果。工作卡在这里，等你拿主意。\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，把双方分歧说清楚",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政策效果评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同期口径变化被当成政策效果。工作卡在这里，等你拿主意。\n依据：政策时点、可比数据与外部变化。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，把双方分歧说清楚",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级政策实施评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同期口径变化被当成政策效果。工作卡在这里，等你拿主意。\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，把双方分歧说清楚",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国政策实施效果评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同期口径变化被当成政策效果。工作卡在这里，等你拿主意。\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，把双方分歧说清楚",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分口径和真实效果，保留假设与不确定性，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "policy",
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "policy.F4.2.4",
  "title": "政策效果评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：同期口径变化被当成政策效果。这周还得说明情况，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政策效果评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同期口径变化被当成政策效果。这周还得说明情况，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，如实说明还没弄清的地方",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政策效果评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同期口径变化被当成政策效果。这周还得说明情况，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，如实说明还没弄清的地方",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级政策实施评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同期口径变化被当成政策效果。这周还得说明情况，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，如实说明还没弄清的地方",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国政策实施效果评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同期口径变化被当成政策效果。这周还得说明情况，你准备怎么办？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，如实说明还没弄清的地方",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分口径和真实效果，保留假设与不确定性，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "policy",
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "policy.F4.2.5",
  "title": "政策效果评估：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同期口径变化被当成政策效果。有人建议先算完成、以后再补，你会怎么选？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政策效果评估：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同期口径变化被当成政策效果。有人建议先算完成、以后再补，你会怎么选？\n依据：政策时点、可比数据与外部变化。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，没做完就继续处理",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政策效果评估：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：同期口径变化被当成政策效果。有人建议先算完成、以后再补，你会怎么选？\n依据：政策时点、可比数据与外部变化。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，没做完就继续处理",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级政策实施评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：同期口径变化被当成政策效果。有人建议先算完成、以后再补，你会怎么选？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，没做完就继续处理",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国政策实施效果评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：同期口径变化被当成政策效果。有人建议先算完成、以后再补，你会怎么选？\n依据：政策时点、可比数据与外部变化。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分口径和真实效果，保留假设与不确定性，没做完就继续处理",
     "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策时点、可比数据与外部变化",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分口径和真实效果，保留假设与不确定性，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价同口径可比较的结果；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "policy",
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "audit.F4.5.0",
  "title": "数据审计质量：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：模型异常被直接当成违法事实，原始记录未核实。这周就要答复，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据审计质量：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：模型异常被直接当成违法事实，原始记录未核实。这周就要答复，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据审计质量：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：模型异常被直接当成违法事实，原始记录未核实。这周就要答复，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级数据审计协作：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：模型异常被直接当成违法事实，原始记录未核实。这周就要答复，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国数据审计方法评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：模型异常被直接当成违法事实，原始记录未核实。这周就要答复，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分疑点与证据，依法核实后形成审计结论",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "audit",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "audit",
  "ownerLine": "audit",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "audit.F4.5.1",
  "title": "数据审计质量：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：模型异常被直接当成违法事实，原始记录未核实。人手只够做一部分，你打算怎么安排？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据审计质量：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：模型异常被直接当成违法事实，原始记录未核实。人手只够做一部分，你打算怎么安排？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，再安排剩下的工作",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据审计质量：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：模型异常被直接当成违法事实，原始记录未核实。人手只够做一部分，你打算怎么安排？\n依据：模型条件、数据来源与原始凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，再安排剩下的工作",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级数据审计协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：模型异常被直接当成违法事实，原始记录未核实。人手只够做一部分，你打算怎么安排？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，再安排剩下的工作",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国数据审计方法评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：模型异常被直接当成违法事实，原始记录未核实。人手只够做一部分，你打算怎么安排？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，再安排剩下的工作",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分疑点与证据，依法核实后形成审计结论，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "audit",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "audit",
  "ownerLine": "audit",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "audit.F4.5.3",
  "title": "数据审计质量：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：模型异常被直接当成违法事实，原始记录未核实。工作卡在这里，等你拿主意。\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "数据审计质量：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：模型异常被直接当成违法事实，原始记录未核实。工作卡在这里，等你拿主意。\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，把双方分歧说清楚",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "数据审计质量：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：模型异常被直接当成违法事实，原始记录未核实。工作卡在这里，等你拿主意。\n依据：模型条件、数据来源与原始凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，把双方分歧说清楚",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级数据审计协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：模型异常被直接当成违法事实，原始记录未核实。工作卡在这里，等你拿主意。\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，把双方分歧说清楚",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国数据审计方法评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：模型异常被直接当成违法事实，原始记录未核实。工作卡在这里，等你拿主意。\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，把双方分歧说清楚",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分疑点与证据，依法核实后形成审计结论，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "audit",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "audit",
  "ownerLine": "audit",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "audit.F4.5.4",
  "title": "数据审计质量：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：模型异常被直接当成违法事实，原始记录未核实。这周还得说明情况，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "数据审计质量：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：模型异常被直接当成违法事实，原始记录未核实。这周还得说明情况，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，如实说明还没弄清的地方",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "数据审计质量：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：模型异常被直接当成违法事实，原始记录未核实。这周还得说明情况，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，如实说明还没弄清的地方",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级数据审计协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：模型异常被直接当成违法事实，原始记录未核实。这周还得说明情况，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，如实说明还没弄清的地方",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国数据审计方法评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：模型异常被直接当成违法事实，原始记录未核实。这周还得说明情况，你准备怎么办？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，如实说明还没弄清的地方",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分疑点与证据，依法核实后形成审计结论，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "audit",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "audit",
  "ownerLine": "audit",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "audit.F4.5.5",
  "title": "数据审计质量：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：模型异常被直接当成违法事实，原始记录未核实。有人建议先算完成、以后再补，你会怎么选？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "数据审计质量：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：模型异常被直接当成违法事实，原始记录未核实。有人建议先算完成、以后再补，你会怎么选？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，没做完就继续处理",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "数据审计质量：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：模型异常被直接当成违法事实，原始记录未核实。有人建议先算完成、以后再补，你会怎么选？\n依据：模型条件、数据来源与原始凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，没做完就继续处理",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级数据审计协作：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：模型异常被直接当成违法事实，原始记录未核实。有人建议先算完成、以后再补，你会怎么选？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，没做完就继续处理",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国数据审计方法评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：模型异常被直接当成违法事实，原始记录未核实。有人建议先算完成、以后再补，你会怎么选？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，没做完就继续处理",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分疑点与证据，依法核实后形成审计结论，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "audit",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "audit",
  "ownerLine": "audit",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "court.F4.4.0",
  "title": "审判数据质量：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：移送与恢复程序被重复计成新增结案。这周就要答复，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "审判数据质量：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：移送与恢复程序被重复计成新增结案。这周就要答复，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "审判数据质量：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：移送与恢复程序被重复计成新增结案。这周就要答复，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域审判管理评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：移送与恢复程序被重复计成新增结案。这周就要答复，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国审判统计标准：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：移送与恢复程序被重复计成新增结案。这周就要答复，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序校正统计，不为指标改变个案结论",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "court",
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "court.F4.4.1",
  "title": "审判数据质量：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：移送与恢复程序被重复计成新增结案。人手只够做一部分，你打算怎么安排？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "审判数据质量：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移送与恢复程序被重复计成新增结案。人手只够做一部分，你打算怎么安排？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，再安排剩下的工作",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "审判数据质量：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移送与恢复程序被重复计成新增结案。人手只够做一部分，你打算怎么安排？\n依据：案件编号、程序状态与统计口径。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，再安排剩下的工作",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域审判管理评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移送与恢复程序被重复计成新增结案。人手只够做一部分，你打算怎么安排？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，再安排剩下的工作",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国审判统计标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移送与恢复程序被重复计成新增结案。人手只够做一部分，你打算怎么安排？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，再安排剩下的工作",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序校正统计，不为指标改变个案结论，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "court",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "court.F4.4.2",
  "title": "审判数据质量：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移送与恢复程序被重复计成新增结案。你准备怎么向对方说明情况？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "审判数据质量：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移送与恢复程序被重复计成新增结案。你准备怎么向对方说明情况？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，回头问问是否真的解决",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "审判数据质量：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移送与恢复程序被重复计成新增结案。你准备怎么向对方说明情况？\n依据：案件编号、程序状态与统计口径。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，回头问问是否真的解决",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域审判管理评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：移送与恢复程序被重复计成新增结案。你准备怎么向对方说明情况？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，回头问问是否真的解决",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国审判统计标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：移送与恢复程序被重复计成新增结案。你准备怎么向对方说明情况？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，回头问问是否真的解决",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序校正统计，不为指标改变个案结论，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "有回复就算解决，不再理会对方的追问",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "court",
   "index": 4,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "court.F4.4.3",
  "title": "审判数据质量：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：移送与恢复程序被重复计成新增结案。工作卡在这里，等你拿主意。\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "审判数据质量：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移送与恢复程序被重复计成新增结案。工作卡在这里，等你拿主意。\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，把双方分歧说清楚",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "审判数据质量：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移送与恢复程序被重复计成新增结案。工作卡在这里，等你拿主意。\n依据：案件编号、程序状态与统计口径。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，把双方分歧说清楚",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域审判管理评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移送与恢复程序被重复计成新增结案。工作卡在这里，等你拿主意。\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，把双方分歧说清楚",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国审判统计标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移送与恢复程序被重复计成新增结案。工作卡在这里，等你拿主意。\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，把双方分歧说清楚",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序校正统计，不为指标改变个案结论，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "court",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "court.F4.4.4",
  "title": "审判数据质量：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：移送与恢复程序被重复计成新增结案。这周还得说明情况，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "审判数据质量：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移送与恢复程序被重复计成新增结案。这周还得说明情况，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，如实说明还没弄清的地方",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "审判数据质量：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移送与恢复程序被重复计成新增结案。这周还得说明情况，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，如实说明还没弄清的地方",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域审判管理评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移送与恢复程序被重复计成新增结案。这周还得说明情况，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，如实说明还没弄清的地方",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国审判统计标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移送与恢复程序被重复计成新增结案。这周还得说明情况，你准备怎么办？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，如实说明还没弄清的地方",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序校正统计，不为指标改变个案结论，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "court",
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "court.F4.4.5",
  "title": "审判数据质量：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：移送与恢复程序被重复计成新增结案。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "审判数据质量：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：移送与恢复程序被重复计成新增结案。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、程序状态与统计口径。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，没做完就继续处理",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "审判数据质量：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：移送与恢复程序被重复计成新增结案。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、程序状态与统计口径。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，没做完就继续处理",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域审判管理评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：移送与恢复程序被重复计成新增结案。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，没做完就继续处理",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国审判统计标准：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：移送与恢复程序被重复计成新增结案。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、程序状态与统计口径。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序校正统计，不为指标改变个案结论，没做完就继续处理",
     "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案件编号、程序状态与统计口径",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序校正统计，不为指标改变个案结论，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与状态一致的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "court",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "proc.F4.4.0",
  "title": "检察案件数据：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一案件阶段转换被重复计成新增案件。这周就要答复，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "检察案件数据：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一案件阶段转换被重复计成新增案件。这周就要答复，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "检察案件数据：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：同一案件阶段转换被重复计成新增案件。这周就要答复，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省检察数据监督：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：同一案件阶段转换被重复计成新增案件。这周就要答复，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国检察统计规则：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：同一案件阶段转换被重复计成新增案件。这周就要答复，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序状态校正数据，不以数量改变办案结论",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "proc",
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "proc.F4.4.1",
  "title": "检察案件数据：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：同一案件阶段转换被重复计成新增案件。人手只够做一部分，你打算怎么安排？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "检察案件数据：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一案件阶段转换被重复计成新增案件。人手只够做一部分，你打算怎么安排？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，再安排剩下的工作",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "检察案件数据：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一案件阶段转换被重复计成新增案件。人手只够做一部分，你打算怎么安排？\n依据：案件编号、阶段记录与统计规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，再安排剩下的工作",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省检察数据监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一案件阶段转换被重复计成新增案件。人手只够做一部分，你打算怎么安排？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，再安排剩下的工作",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国检察统计规则：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一案件阶段转换被重复计成新增案件。人手只够做一部分，你打算怎么安排？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，再安排剩下的工作",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序状态校正数据，不以数量改变办案结论，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "proc",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "proc.F4.4.2",
  "title": "检察案件数据：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一案件阶段转换被重复计成新增案件。你准备怎么向对方说明情况？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "检察案件数据：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一案件阶段转换被重复计成新增案件。你准备怎么向对方说明情况？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，回头问问是否真的解决",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "检察案件数据：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一案件阶段转换被重复计成新增案件。你准备怎么向对方说明情况？\n依据：案件编号、阶段记录与统计规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，回头问问是否真的解决",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省检察数据监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一案件阶段转换被重复计成新增案件。你准备怎么向对方说明情况？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，回头问问是否真的解决",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国检察统计规则：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一案件阶段转换被重复计成新增案件。你准备怎么向对方说明情况？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，回头问问是否真的解决",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序状态校正数据，不以数量改变办案结论，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "有回复就算解决，不再理会对方的追问",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "proc",
   "index": 4,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "proc.F4.4.3",
  "title": "检察案件数据：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同一案件阶段转换被重复计成新增案件。工作卡在这里，等你拿主意。\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "检察案件数据：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一案件阶段转换被重复计成新增案件。工作卡在这里，等你拿主意。\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，把双方分歧说清楚",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "检察案件数据：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一案件阶段转换被重复计成新增案件。工作卡在这里，等你拿主意。\n依据：案件编号、阶段记录与统计规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，把双方分歧说清楚",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省检察数据监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一案件阶段转换被重复计成新增案件。工作卡在这里，等你拿主意。\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，把双方分歧说清楚",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国检察统计规则：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一案件阶段转换被重复计成新增案件。工作卡在这里，等你拿主意。\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，把双方分歧说清楚",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序状态校正数据，不以数量改变办案结论，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "proc",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "proc.F4.4.4",
  "title": "检察案件数据：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：同一案件阶段转换被重复计成新增案件。这周还得说明情况，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "检察案件数据：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一案件阶段转换被重复计成新增案件。这周还得说明情况，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，如实说明还没弄清的地方",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "检察案件数据：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一案件阶段转换被重复计成新增案件。这周还得说明情况，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，如实说明还没弄清的地方",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省检察数据监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一案件阶段转换被重复计成新增案件。这周还得说明情况，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，如实说明还没弄清的地方",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国检察统计规则：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一案件阶段转换被重复计成新增案件。这周还得说明情况，你准备怎么办？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，如实说明还没弄清的地方",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序状态校正数据，不以数量改变办案结论，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "proc",
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "proc.F4.4.5",
  "title": "检察案件数据：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一案件阶段转换被重复计成新增案件。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "检察案件数据：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一案件阶段转换被重复计成新增案件。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、阶段记录与统计规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，没做完就继续处理",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "检察案件数据：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：同一案件阶段转换被重复计成新增案件。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、阶段记录与统计规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，没做完就继续处理",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省检察数据监督：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：同一案件阶段转换被重复计成新增案件。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，没做完就继续处理",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国检察统计规则：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：同一案件阶段转换被重复计成新增案件。有人建议先算完成、以后再补，你会怎么选？\n依据：案件编号、阶段记录与统计规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按真实程序状态校正数据，不以数量改变办案结论，没做完就继续处理",
     "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案件编号、阶段记录与统计规则",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按真实程序状态校正数据，不以数量改变办案结论，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正编号与阶段明确的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "proc",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ]
 },
 {
  "id": "duty-personnel.F4.5.0",
  "title": "机关人事数据权限：说法对不上",
  "body": "本机关有关承办环节送来的两份资料对不上：共享名单包含与接收用途无关的个人字段。这周就要答复，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关人事数据权限：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：共享名单包含与接收用途无关的个人字段。这周就要答复，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关人事数据权限：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：共享名单包含与接收用途无关的个人字段。这周就要答复，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关人事数据权限：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：共享名单包含与接收用途无关的个人字段。这周就要答复，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关人事数据权限：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：共享名单包含与接收用途无关的个人字段。这周就要答复，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关人事数据权限：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：共享名单包含与接收用途无关的个人字段。这周就要答复，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "internal",
  "opts": [
   {
    "act": "verify",
    "text": "按必要范围提供本机关资料，保留授权与审计",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "duty-personnel",
   "index": 5,
   "kind": 0,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-personnel",
  "ownerLine": "org",
  "version": 4,
  "ownerScope": "unit",
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc",
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "duty-personnel.F4.5.1",
  "title": "机关人事数据权限：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：共享名单包含与接收用途无关的个人字段。人手只够做一部分，你打算怎么安排？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关人事数据权限：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享名单包含与接收用途无关的个人字段。人手只够做一部分，你打算怎么安排？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，再安排剩下的工作",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关人事数据权限：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享名单包含与接收用途无关的个人字段。人手只够做一部分，你打算怎么安排？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，再安排剩下的工作",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关人事数据权限：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享名单包含与接收用途无关的个人字段。人手只够做一部分，你打算怎么安排？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，再安排剩下的工作",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关人事数据权限：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享名单包含与接收用途无关的个人字段。人手只够做一部分，你打算怎么安排？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，再安排剩下的工作",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关人事数据权限：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：共享名单包含与接收用途无关的个人字段。人手只够做一部分，你打算怎么安排？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，再安排剩下的工作",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "internal",
  "opts": [
   {
    "act": "verify",
    "text": "按必要范围提供本机关资料，保留授权与审计，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "duty-personnel",
   "index": 5,
   "kind": 1,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-personnel",
  "ownerLine": "org",
  "version": 4,
  "ownerScope": "unit",
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc",
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "duty-personnel.F4.5.3",
  "title": "机关人事数据权限：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：共享名单包含与接收用途无关的个人字段。工作卡在这里，等你拿主意。\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关人事数据权限：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享名单包含与接收用途无关的个人字段。工作卡在这里，等你拿主意。\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，把双方分歧说清楚",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关人事数据权限：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享名单包含与接收用途无关的个人字段。工作卡在这里，等你拿主意。\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，把双方分歧说清楚",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关人事数据权限：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享名单包含与接收用途无关的个人字段。工作卡在这里，等你拿主意。\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，把双方分歧说清楚",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关人事数据权限：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享名单包含与接收用途无关的个人字段。工作卡在这里，等你拿主意。\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，把双方分歧说清楚",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关人事数据权限：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：共享名单包含与接收用途无关的个人字段。工作卡在这里，等你拿主意。\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，把双方分歧说清楚",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "internal",
  "opts": [
   {
    "act": "verify",
    "text": "按必要范围提供本机关资料，保留授权与审计，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "duty-personnel",
   "index": 5,
   "kind": 3,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-personnel",
  "ownerLine": "org",
  "version": 4,
  "ownerScope": "unit",
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc",
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "duty-personnel.F4.5.4",
  "title": "机关人事数据权限：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：共享名单包含与接收用途无关的个人字段。这周还得说明情况，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关人事数据权限：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享名单包含与接收用途无关的个人字段。这周还得说明情况，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，如实说明还没弄清的地方",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关人事数据权限：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享名单包含与接收用途无关的个人字段。这周还得说明情况，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，如实说明还没弄清的地方",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关人事数据权限：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享名单包含与接收用途无关的个人字段。这周还得说明情况，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，如实说明还没弄清的地方",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关人事数据权限：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享名单包含与接收用途无关的个人字段。这周还得说明情况，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，如实说明还没弄清的地方",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关人事数据权限：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：共享名单包含与接收用途无关的个人字段。这周还得说明情况，你准备怎么办？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，如实说明还没弄清的地方",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "internal",
  "opts": [
   {
    "act": "verify",
    "text": "按必要范围提供本机关资料，保留授权与审计，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "duty-personnel",
   "index": 5,
   "kind": 4,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-personnel",
  "ownerLine": "org",
  "version": 4,
  "ownerScope": "unit",
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc",
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "duty-personnel.F4.5.5",
  "title": "机关人事数据权限：现在能算办完吗",
  "body": "本机关有关承办环节说事情已经办完，你却发现：共享名单包含与接收用途无关的个人字段。有人建议先算完成、以后再补，你会怎么选？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关人事数据权限：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：共享名单包含与接收用途无关的个人字段。有人建议先算完成、以后再补，你会怎么选？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，没做完就继续处理",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关人事数据权限：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：共享名单包含与接收用途无关的个人字段。有人建议先算完成、以后再补，你会怎么选？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，没做完就继续处理",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关人事数据权限：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：共享名单包含与接收用途无关的个人字段。有人建议先算完成、以后再补，你会怎么选？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，没做完就继续处理",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关人事数据权限：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：共享名单包含与接收用途无关的个人字段。有人建议先算完成、以后再补，你会怎么选？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，没做完就继续处理",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关人事数据权限：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：共享名单包含与接收用途无关的个人字段。有人建议先算完成、以后再补，你会怎么选？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，没做完就继续处理",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ],
    "source": "key"
   }
  },
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "internal",
  "opts": [
   {
    "act": "verify",
    "text": "按必要范围提供本机关资料，保留授权与审计，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "先算办完，再把补材料的日期写到前面",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "duty-personnel",
   "index": 5,
   "kind": 5,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-personnel",
  "ownerLine": "org",
  "version": 4,
  "ownerScope": "unit",
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc",
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "dev.FN.digital-coordination",
  "title": "数字设施项目职责衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：两个建设计划同时申报同一公共算力机房，统计共享与设备购置责任也混在一起。工作卡在这里，等你拿主意。\n依据：投资论证、设施使用协议、分工清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "数字设施项目职责衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：两个建设计划同时申报同一公共算力机房，统计共享与设备购置责任也混在一起。工作卡在这里，等你拿主意。\n依据：投资论证、设施使用协议、分工清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐投资归口和使用边界，数据目录与授权由数统及相关主管部门分别办理，把双方分歧说清楚",
     "先核对无需重复建设的共享部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "投资论证、设施使用协议、分工清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "数字设施项目职责衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：两个建设计划同时申报同一公共算力机房，统计共享与设备购置责任也混在一起。工作卡在这里，等你拿主意。\n依据：投资论证、设施使用协议、分工清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐投资归口和使用边界，数据目录与授权由数统及相关主管部门分别办理，把双方分歧说清楚",
     "先核对无需重复建设的共享部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "投资论证、设施使用协议、分工清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级数字基础设施投资衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：两个建设计划同时申报同一公共算力机房，统计共享与设备购置责任也混在一起。工作卡在这里，等你拿主意。\n依据：投资论证、设施使用协议、分工清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐投资归口和使用边界，数据目录与授权由数统及相关主管部门分别办理，把双方分歧说清楚",
     "先核对无需重复建设的共享部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "投资论证、设施使用协议、分工清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国数字设施统筹与项目边界：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：两个建设计划同时申报同一公共算力机房，统计共享与设备购置责任也混在一起。工作卡在这里，等你拿主意。\n依据：投资论证、设施使用协议、分工清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐投资归口和使用边界，数据目录与授权由数统及相关主管部门分别办理，把双方分歧说清楚",
     "先核对无需重复建设的共享部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "投资论证、设施使用协议、分工清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对齐投资归口和使用边界，数据目录与授权由数统及相关主管部门分别办理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对无需重复建设的共享部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "dev",
   "functionKey": "dev.digital-coordination",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "edu.FN.competitive-sport",
  "title": "青少年赛事资格核查：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：赛事名单用了报名年龄，赛历换季后两组队伍适用的参赛年龄口径不同。人手只够做一部分，你打算怎么安排？\n依据：竞赛规程、资格审核件、赛历。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "青少年赛事资格核查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：赛事名单用了报名年龄，赛历换季后两组队伍适用的参赛年龄口径不同。人手只够做一部分，你打算怎么安排？\n依据：竞赛规程、资格审核件、赛历。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按正确赛季复核分组，保留训练与参赛申诉通道，再安排剩下的工作",
     "先确认资格没有变化的组别；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "竞赛规程、资格审核件、赛历",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "青少年赛事资格核查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：赛事名单用了报名年龄，赛历换季后两组队伍适用的参赛年龄口径不同。人手只够做一部分，你打算怎么安排？\n依据：竞赛规程、资格审核件、赛历。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按正确赛季复核分组，保留训练与参赛申诉通道，再安排剩下的工作",
     "先确认资格没有变化的组别；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "竞赛规程、资格审核件、赛历",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级竞赛和梯队衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：赛事名单用了报名年龄，赛历换季后两组队伍适用的参赛年龄口径不同。人手只够做一部分，你打算怎么安排？\n依据：竞赛规程、资格审核件、赛历。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按正确赛季复核分组，保留训练与参赛申诉通道，再安排剩下的工作",
     "先确认资格没有变化的组别；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "竞赛规程、资格审核件、赛历",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国竞技体育梯队建设评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：赛事名单用了报名年龄，赛历换季后两组队伍适用的参赛年龄口径不同。人手只够做一部分，你打算怎么安排？\n依据：竞赛规程、资格审核件、赛历。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按正确赛季复核分组，保留训练与参赛申诉通道，再安排剩下的工作",
     "先确认资格没有变化的组别；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "竞赛规程、资格审核件、赛历",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按正确赛季复核分组，保留训练与参赛申诉通道，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认资格没有变化的组别；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "edu",
   "functionKey": "edu.competitive-sport",
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.FN.economic-accounts",
  "title": "地区生产总值核算复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：平台订单用流水代替增加值，同一笔服务费同时落入生产方和代理方行业值。这周还得说明情况，你准备怎么办？\n依据：单位产出底表、中间投入与代理结算单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "地区生产总值核算复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：平台订单用流水代替增加值，同一笔服务费同时落入生产方和代理方行业值。这周还得说明情况，你准备怎么办？\n依据：单位产出底表、中间投入与代理结算单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分营业额和增加值，重算影响项并公开口径修订，如实说明还没弄清的地方",
     "先发布经确认可比较的行业小计；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "单位产出底表、中间投入与代理结算单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "地区生产总值核算复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：平台订单用流水代替增加值，同一笔服务费同时落入生产方和代理方行业值。这周还得说明情况，你准备怎么办？\n依据：单位产出底表、中间投入与代理结算单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分营业额和增加值，重算影响项并公开口径修订，如实说明还没弄清的地方",
     "先发布经确认可比较的行业小计；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "单位产出底表、中间投入与代理结算单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域行业增加值衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：平台订单用流水代替增加值，同一笔服务费同时落入生产方和代理方行业值。这周还得说明情况，你准备怎么办？\n依据：单位产出底表、中间投入与代理结算单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分营业额和增加值，重算影响项并公开口径修订，如实说明还没弄清的地方",
     "先发布经确认可比较的行业小计；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "单位产出底表、中间投入与代理结算单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国经济核算方法复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：平台订单用流水代替增加值，同一笔服务费同时落入生产方和代理方行业值。这周还得说明情况，你准备怎么办？\n依据：单位产出底表、中间投入与代理结算单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分营业额和增加值，重算影响项并公开口径修订，如实说明还没弄清的地方",
     "先发布经确认可比较的行业小计；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "单位产出底表、中间投入与代理结算单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分营业额和增加值，重算影响项并公开口径修订，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布经确认可比较的行业小计；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "functionKey": "data.economic-accounts",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.FN.statistical-supervision",
  "title": "报表异常监督核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：基层人员接到把未填单位按上一期数据补齐的要求，缺少相应记录和制度依据。这周还得说明情况，你准备怎么办？\n依据：统计制度、原报表、修改日志和书面指示。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "报表异常监督核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：基层人员接到把未填单位按上一期数据补齐的要求，缺少相应记录和制度依据。这周还得说明情况，你准备怎么办？\n依据：统计制度、原报表、修改日志和书面指示。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "保存原报及更正链，按职责核实并移送有权执法环节，不把异常自动定性为造假，如实说明还没弄清的地方",
     "先更正原始依据明确的差异并保全待核记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "统计制度、原报表、修改日志和书面指示",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "报表异常监督核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：基层人员接到把未填单位按上一期数据补齐的要求，缺少相应记录和制度依据。这周还得说明情况，你准备怎么办？\n依据：统计制度、原报表、修改日志和书面指示。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "保存原报及更正链，按职责核实并移送有权执法环节，不把异常自动定性为造假，如实说明还没弄清的地方",
     "先更正原始依据明确的差异并保全待核记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "统计制度、原报表、修改日志和书面指示",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域统计执法抽查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：基层人员接到把未填单位按上一期数据补齐的要求，缺少相应记录和制度依据。这周还得说明情况，你准备怎么办？\n依据：统计制度、原报表、修改日志和书面指示。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "保存原报及更正链，按职责核实并移送有权执法环节，不把异常自动定性为造假，如实说明还没弄清的地方",
     "先更正原始依据明确的差异并保全待核记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "统计制度、原报表、修改日志和书面指示",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国统计督察反馈复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：基层人员接到把未填单位按上一期数据补齐的要求，缺少相应记录和制度依据。这周还得说明情况，你准备怎么办？\n依据：统计制度、原报表、修改日志和书面指示。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "保存原报及更正链，按职责核实并移送有权执法环节，不把异常自动定性为造假，如实说明还没弄清的地方",
     "先更正原始依据明确的差异并保全待核记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "统计制度、原报表、修改日志和书面指示",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "保存原报及更正链，按职责核实并移送有权执法环节，不把异常自动定性为造假，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正原始依据明确的差异并保全待核记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "functionKey": "data.statistical-supervision",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.FN.digital-infrastructure",
  "title": "数据基础设施服务覆盖：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：计算服务的总容量包含已承诺保留的容量，偏远服务点因此拿不到计划资源。人手只够做一部分，你打算怎么安排？\n依据：服务订用单、实际可用容量、覆盖清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据基础设施服务覆盖：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：计算服务的总容量包含已承诺保留的容量，偏远服务点因此拿不到计划资源。人手只够做一部分，你打算怎么安排？\n依据：服务订用单、实际可用容量、覆盖清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际可分配额度测算服务可达性，与投资归口协调补充方案，再安排剩下的工作",
     "先保障已有合法预约的基本公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务订用单、实际可用容量、覆盖清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据基础设施服务覆盖：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：计算服务的总容量包含已承诺保留的容量，偏远服务点因此拿不到计划资源。人手只够做一部分，你打算怎么安排？\n依据：服务订用单、实际可用容量、覆盖清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按实际可分配额度测算服务可达性，与投资归口协调补充方案，再安排剩下的工作",
     "先保障已有合法预约的基本公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务订用单、实际可用容量、覆盖清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数字基础设施使用评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：计算服务的总容量包含已承诺保留的容量，偏远服务点因此拿不到计划资源。人手只够做一部分，你打算怎么安排？\n依据：服务订用单、实际可用容量、覆盖清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按实际可分配额度测算服务可达性，与投资归口协调补充方案，再安排剩下的工作",
     "先保障已有合法预约的基本公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务订用单、实际可用容量、覆盖清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国数字经济和数字社会基础设施评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：计算服务的总容量包含已承诺保留的容量，偏远服务点因此拿不到计划资源。人手只够做一部分，你打算怎么安排？\n依据：服务订用单、实际可用容量、覆盖清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按实际可分配额度测算服务可达性，与投资归口协调补充方案，再安排剩下的工作",
     "先保障已有合法预约的基本公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务订用单、实际可用容量、覆盖清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按实际可分配额度测算服务可达性，与投资归口协调补充方案，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已有合法预约的基本公共服务；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "把没做的也算完成，不说明人手和时间缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "functionKey": "data.digital-infrastructure",
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "crossMonthRoot": true,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "data.FN.cross-border-data",
  "title": "省域数据跨境服务衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：合作申请列出的数据用途到期后仍涉及再转交，实际接收方没有明确删除义务。工作卡在这里，等你拿主意。\n依据：用途申明、接收责任协议、合规审查状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "cross",
  "bandScenes": {
   "province": {
    "title": "省域数据跨境服务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：合作申请列出的数据用途到期后仍涉及再转交，实际接收方没有明确删除义务。工作卡在这里，等你拿主意。\n依据：用途申明、接收责任协议、合规审查状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按职责核查利用条件，安全和跨境审批由有权机关处理，待核内容不予交付，把双方分歧说清楚",
     "先核对可在境内合法处理且不涉及额外授权的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "用途申明、接收责任协议、合规审查状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国数据跨境利用制度衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：合作申请列出的数据用途到期后仍涉及再转交，实际接收方没有明确删除义务。工作卡在这里，等你拿主意。\n依据：用途申明、接收责任协议、合规审查状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按职责核查利用条件，安全和跨境审批由有权机关处理，待核内容不予交付，把双方分歧说清楚",
     "先核对可在境内合法处理且不涉及额外授权的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "用途申明、接收责任协议、合规审查状态",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按职责核查利用条件，安全和跨境审批由有权机关处理，待核内容不予交付，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对可在境内合法处理且不涉及额外授权的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "data",
   "functionKey": "data.cross-border-data",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fsr.FN.bank",
  "title": "中央银行业与金融控股并表监管复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：集团报送将同一笔跨机构担保同时作为两家机构的可用增信，合并风险未抵销。这周还得说明情况，你准备怎么办？\n依据：并表范围、担保文件、报送底表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
  "source": "bureau",
  "bandScenes": {
   "central": {
    "title": "中央银行业与金融控股并表监管复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：集团报送将同一笔跨机构担保同时作为两家机构的可用增信，合并风险未抵销。这周还得说明情况，你准备怎么办？\n依据：并表范围、担保文件、报送底表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核清合并范围与风险敞口，按审慎程序形成整改要求，如实说明还没弄清的地方",
     "先确认期限与归属都清楚的承诺；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "并表范围、担保文件、报送底表",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "central"
  ],
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "逐项核清合并范围与风险敞口，按审慎程序形成整改要求，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认期限与归属都清楚的承诺；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fsr",
   "functionKey": "fsr.bank",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fsr",
  "ownerLine": "fsr",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "fin.FN.accounting",
  "title": "决算会计口径纠错：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：会计报告把受托代管款确认成自有收入，跨期更正没有报送使用方。这周还得说明情况，你准备怎么办？\n依据：会计凭证、委托协议、财务报表更正记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "决算会计口径纠错：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：会计报告把受托代管款确认成自有收入，跨期更正没有报送使用方。这周还得说明情况，你准备怎么办？\n依据：会计凭证、委托协议、财务报表更正记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按会计制度拆分资金归属，保留调整分录和重报通知，如实说明还没弄清的地方",
     "先核实具有独立明细账的代管项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "会计凭证、委托协议、财务报表更正记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "决算会计口径纠错：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：会计报告把受托代管款确认成自有收入，跨期更正没有报送使用方。这周还得说明情况，你准备怎么办？\n依据：会计凭证、委托协议、财务报表更正记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按会计制度拆分资金归属，保留调整分录和重报通知，如实说明还没弄清的地方",
     "先核实具有独立明细账的代管项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "会计凭证、委托协议、财务报表更正记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域会计监督抽查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：会计报告把受托代管款确认成自有收入，跨期更正没有报送使用方。这周还得说明情况，你准备怎么办？\n依据：会计凭证、委托协议、财务报表更正记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按会计制度拆分资金归属，保留调整分录和重报通知，如实说明还没弄清的地方",
     "先核实具有独立明细账的代管项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "会计凭证、委托协议、财务报表更正记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国会计制度执行评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：会计报告把受托代管款确认成自有收入，跨期更正没有报送使用方。这周还得说明情况，你准备怎么办？\n依据：会计凭证、委托协议、财务报表更正记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按会计制度拆分资金归属，保留调整分录和重报通知，如实说明还没弄清的地方",
     "先核实具有独立明细账的代管项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "会计凭证、委托协议、财务报表更正记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按会计制度拆分资金归属，保留调整分录和重报通知，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实具有独立明细账的代管项目；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "fin",
   "functionKey": "fin.accounting",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "mee.FN.eco-guidance",
  "title": "生态恢复效果核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：保护成效材料只统计绿化面积，原生态用地的连通性恢复未核实。这周还得说明情况，你准备怎么办？\n依据：保护要求、前后对比记录、生态监测证据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "生态恢复效果核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：保护成效材料只统计绿化面积，原生态用地的连通性恢复未核实。这周还得说明情况，你准备怎么办？\n依据：保护要求、前后对比记录、生态监测证据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按保护目标复核恢复效果和后续监督要求，土地确权仍由主责机关办理，如实说明还没弄清的地方",
     "先核实能与原保护目标对应的措施；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "保护要求、前后对比记录、生态监测证据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "生态恢复效果核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：保护成效材料只统计绿化面积，原生态用地的连通性恢复未核实。这周还得说明情况，你准备怎么办？\n依据：保护要求、前后对比记录、生态监测证据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按保护目标复核恢复效果和后续监督要求，土地确权仍由主责机关办理，如实说明还没弄清的地方",
     "先核实能与原保护目标对应的措施；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "保护要求、前后对比记录、生态监测证据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域生态保护标准执行：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：保护成效材料只统计绿化面积，原生态用地的连通性恢复未核实。这周还得说明情况，你准备怎么办？\n依据：保护要求、前后对比记录、生态监测证据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按保护目标复核恢复效果和后续监督要求，土地确权仍由主责机关办理，如实说明还没弄清的地方",
     "先核实能与原保护目标对应的措施；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "保护要求、前后对比记录、生态监测证据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国生态修复监督与保护标准复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：保护成效材料只统计绿化面积，原生态用地的连通性恢复未核实。这周还得说明情况，你准备怎么办？\n依据：保护要求、前后对比记录、生态监测证据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按保护目标复核恢复效果和后续监督要求，土地确权仍由主责机关办理，如实说明还没弄清的地方",
     "先核实能与原保护目标对应的措施；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "保护要求、前后对比记录、生态监测证据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按保护目标复核恢复效果和后续监督要求，土地确权仍由主责机关办理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实能与原保护目标对应的措施；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "mee",
   "functionKey": "mee.eco-guidance",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mee",
  "ownerLine": "mee",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "agri.FN.rural-services",
  "title": "村庄公共设施管护：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：项目报表只报建成的服务点，付费维护合同没有约定偏远片区的服务频次。工作卡在这里，等你拿主意。\n依据：受益清单、运维合同、服务回访。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "村庄公共设施管护：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：项目报表只报建成的服务点，付费维护合同没有约定偏远片区的服务频次。工作卡在这里，等你拿主意。\n依据：受益清单、运维合同、服务回访。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对照实际运行与农村服务需要，协调落实责任主体和频次，把双方分歧说清楚",
     "先修复服务责任已经明晰的缺口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受益清单、运维合同、服务回访",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "村庄公共设施管护：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：项目报表只报建成的服务点，付费维护合同没有约定偏远片区的服务频次。工作卡在这里，等你拿主意。\n依据：受益清单、运维合同、服务回访。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对照实际运行与农村服务需要，协调落实责任主体和频次，把双方分歧说清楚",
     "先修复服务责任已经明晰的缺口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受益清单、运维合同、服务回访",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域农村社会事业衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：项目报表只报建成的服务点，付费维护合同没有约定偏远片区的服务频次。工作卡在这里，等你拿主意。\n依据：受益清单、运维合同、服务回访。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对照实际运行与农村服务需要，协调落实责任主体和频次，把双方分歧说清楚",
     "先修复服务责任已经明晰的缺口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受益清单、运维合同、服务回访",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国农村公共服务和乡村治理评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：项目报表只报建成的服务点，付费维护合同没有约定偏远片区的服务频次。工作卡在这里，等你拿主意。\n依据：受益清单、运维合同、服务回访。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对照实际运行与农村服务需要，协调落实责任主体和频次，把双方分歧说清楚",
     "先修复服务责任已经明晰的缺口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受益清单、运维合同、服务回访",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "对照实际运行与农村服务需要，协调落实责任主体和频次，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修复服务责任已经明晰的缺口；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "agri",
   "functionKey": "agri.rural-services",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "agri",
  "ownerLine": "agri",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "agri.FN.animal-health",
  "title": "养殖场动物防疫记录：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：批次报表把外购和自繁动物合为一批，出入场证明对不上。这周还得说明情况，你准备怎么办？\n依据：动物登记、防疫服务记录、调运证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "养殖场动物防疫记录：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：批次报表把外购和自繁动物合为一批，出入场证明对不上。这周还得说明情况，你准备怎么办？\n依据：动物登记、防疫服务记录、调运证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按批次核实身份与服务记录，检疫结论由有权人员依法作出，如实说明还没弄清的地方",
     "先核实记录一致且有证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "动物登记、防疫服务记录、调运证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "养殖场动物防疫记录：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：批次报表把外购和自繁动物合为一批，出入场证明对不上。这周还得说明情况，你准备怎么办？\n依据：动物登记、防疫服务记录、调运证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按批次核实身份与服务记录，检疫结论由有权人员依法作出，如实说明还没弄清的地方",
     "先核实记录一致且有证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "动物登记、防疫服务记录、调运证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域动物防疫服务复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：批次报表把外购和自繁动物合为一批，出入场证明对不上。这周还得说明情况，你准备怎么办？\n依据：动物登记、防疫服务记录、调运证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按批次核实身份与服务记录，检疫结论由有权人员依法作出，如实说明还没弄清的地方",
     "先核实记录一致且有证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "动物登记、防疫服务记录、调运证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国畜牧防疫管理评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：批次报表把外购和自繁动物合为一批，出入场证明对不上。这周还得说明情况，你准备怎么办？\n依据：动物登记、防疫服务记录、调运证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按批次核实身份与服务记录，检疫结论由有权人员依法作出，如实说明还没弄清的地方",
     "先核实记录一致且有证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "动物登记、防疫服务记录、调运证明",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按批次核实身份与服务记录，检疫结论由有权人员依法作出，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实记录一致且有证明的批次；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "agri",
   "functionKey": "agri.animal-health",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "agri",
  "ownerLine": "agri",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "tax.FN.tax-rules",
  "title": "电子征管口径差异：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：规则更新后旧期间申报仍被应用新扣除口径，系统没有保存更正前记录。这周还得说明情况，你准备怎么办？\n依据：有效规则及生效日、申报回执、修改日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "电子征管口径差异：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：规则更新后旧期间申报仍被应用新扣除口径，系统没有保存更正前记录。这周还得说明情况，你准备怎么办？\n依据：有效规则及生效日、申报回执、修改日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依据适用期间复核系统口径，恢复更正记录并依法通知受影响纳税人，如实说明还没弄清的地方",
     "先复核规则适用时点和申报凭据一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效规则及生效日、申报回执、修改日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "电子征管口径差异：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：规则更新后旧期间申报仍被应用新扣除口径，系统没有保存更正前记录。这周还得说明情况，你准备怎么办？\n依据：有效规则及生效日、申报回执、修改日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依据适用期间复核系统口径，恢复更正记录并依法通知受影响纳税人，如实说明还没弄清的地方",
     "先复核规则适用时点和申报凭据一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效规则及生效日、申报回执、修改日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域税费征管信息复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：规则更新后旧期间申报仍被应用新扣除口径，系统没有保存更正前记录。这周还得说明情况，你准备怎么办？\n依据：有效规则及生效日、申报回执、修改日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依据适用期间复核系统口径，恢复更正记录并依法通知受影响纳税人，如实说明还没弄清的地方",
     "先复核规则适用时点和申报凭据一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效规则及生效日、申报回执、修改日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国税收征管制度和信息系统评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：规则更新后旧期间申报仍被应用新扣除口径，系统没有保存更正前记录。这周还得说明情况，你准备怎么办？\n依据：有效规则及生效日、申报回执、修改日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依据适用期间复核系统口径，恢复更正记录并依法通知受影响纳税人，如实说明还没弄清的地方",
     "先复核规则适用时点和申报凭据一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效规则及生效日、申报回执、修改日志",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依据适用期间复核系统口径，恢复更正记录并依法通知受影响纳税人，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核规则适用时点和申报凭据一致的记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "tax",
   "functionKey": "tax.tax-rules",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tax",
  "ownerLine": "tax",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "prop.FN.responsibility",
  "title": "重点宣传事项责任复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：各单位将下发通知次数作成效，但事实核验和纠错责任无人认领。这周还得说明情况，你准备怎么办？\n依据：职责清单、已发布内容、纠错申请及反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "重点宣传事项责任复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各单位将下发通知次数作成效，但事实核验和纠错责任无人认领。这周还得说明情况，你准备怎么办？\n依据：职责清单、已发布内容、纠错申请及反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核定发布责任与业务事实核验责任，确保纠错过程可追溯，如实说明还没弄清的地方",
     "先补齐已查实问题的说明和责任归口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "职责清单、已发布内容、纠错申请及反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "重点宣传事项责任复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各单位将下发通知次数作成效，但事实核验和纠错责任无人认领。这周还得说明情况，你准备怎么办？\n依据：职责清单、已发布内容、纠错申请及反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核定发布责任与业务事实核验责任，确保纠错过程可追溯，如实说明还没弄清的地方",
     "先补齐已查实问题的说明和责任归口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "职责清单、已发布内容、纠错申请及反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域宣传工作责任评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各单位将下发通知次数作成效，但事实核验和纠错责任无人认领。这周还得说明情况，你准备怎么办？\n依据：职责清单、已发布内容、纠错申请及反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核定发布责任与业务事实核验责任，确保纠错过程可追溯，如实说明还没弄清的地方",
     "先补齐已查实问题的说明和责任归口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "职责清单、已发布内容、纠错申请及反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国宣传规划与责任制评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各单位将下发通知次数作成效，但事实核验和纠错责任无人认领。这周还得说明情况，你准备怎么办？\n依据：职责清单、已发布内容、纠错申请及反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核定发布责任与业务事实核验责任，确保纠错过程可追溯，如实说明还没弄清的地方",
     "先补齐已查实问题的说明和责任归口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "职责清单、已发布内容、纠错申请及反馈",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别核定发布责任与业务事实核验责任，确保纠错过程可追溯，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补齐已查实问题的说明和责任归口；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "functionKey": "prop.responsibility",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.FN.online-publicity",
  "title": "公共信息全媒体发布：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同一项政策被剪成两版短片，一版删去过渡期，平台反馈收到的生效日期不一致。工作卡在这里，等你拿主意。\n依据：已批准发布稿、短片版本、纠错回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公共信息全媒体发布：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一项政策被剪成两版短片，一版删去过渡期，平台反馈收到的生效日期不一致。工作卡在这里，等你拿主意。\n依据：已批准发布稿、短片版本、纠错回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依据原文同步释疑及更正，事实判定由原主责单位复核，把双方分歧说清楚",
     "先纠正确认错引且影响办事的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "已批准发布稿、短片版本、纠错回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公共信息全媒体发布：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一项政策被剪成两版短片，一版删去过渡期，平台反馈收到的生效日期不一致。工作卡在这里，等你拿主意。\n依据：已批准发布稿、短片版本、纠错回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依据原文同步释疑及更正，事实判定由原主责单位复核，把双方分歧说清楚",
     "先纠正确认错引且影响办事的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "已批准发布稿、短片版本、纠错回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域新媒体宣传融合衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一项政策被剪成两版短片，一版删去过渡期，平台反馈收到的生效日期不一致。工作卡在这里，等你拿主意。\n依据：已批准发布稿、短片版本、纠错回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依据原文同步释疑及更正，事实判定由原主责单位复核，把双方分歧说清楚",
     "先纠正确认错引且影响办事的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "已批准发布稿、短片版本、纠错回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国公共宣传新媒体协同评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一项政策被剪成两版短片，一版删去过渡期，平台反馈收到的生效日期不一致。工作卡在这里，等你拿主意。\n依据：已批准发布稿、短片版本、纠错回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依据原文同步释疑及更正，事实判定由原主责单位复核，把双方分歧说清楚",
     "先纠正确认错引且影响办事的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "已批准发布稿、短片版本、纠错回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依据原文同步释疑及更正，事实判定由原主责单位复核，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先纠正确认错引且影响办事的内容；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "functionKey": "prop.online-publicity",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "prop.FN.external-publicity",
  "title": "省域对外传播信息协调：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：外语稿将尚待核实的地方试点推广为通行政策，发稿和事实确认程序没有对接。工作卡在这里，等你拿主意。\n依据：中外文版本、授权发布范围和核验回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "cross",
  "bandScenes": {
   "province": {
    "title": "省域对外传播信息协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：外语稿将尚待核实的地方试点推广为通行政策，发稿和事实确认程序没有对接。工作卡在这里，等你拿主意。\n依据：中外文版本、授权发布范围和核验回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "和事实主责部门核对表述和适用边界，改正不实外译并更新公开材料，把双方分歧说清楚",
     "先更正经核实的时点与政策范围；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "中外文版本、授权发布范围和核验回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国对外宣传发布与事实确认：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：外语稿将尚待核实的地方试点推广为通行政策，发稿和事实确认程序没有对接。工作卡在这里，等你拿主意。\n依据：中外文版本、授权发布范围和核验回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "和事实主责部门核对表述和适用边界，改正不实外译并更新公开材料，把双方分歧说清楚",
     "先更正经核实的时点与政策范围；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "中外文版本、授权发布范围和核验回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "province",
   "central"
  ],
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "和事实主责部门核对表述和适用边界，改正不实外译并更新公开材料，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正经核实的时点与政策范围；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "prop",
   "functionKey": "prop.external-publicity",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.FN.digital-culture",
  "title": "公共网络文化服务协作：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：文化传播活动宣称支持辅助阅读，实际内容只对部分用户开启无障碍入口。工作卡在这里，等你拿主意。\n依据：服务承诺、可访问性反馈、发布安排。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公共网络文化服务协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文化传播活动宣称支持辅助阅读，实际内容只对部分用户开启无障碍入口。工作卡在这里，等你拿主意。\n依据：服务承诺、可访问性反馈、发布安排。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实公共服务是否实际覆盖，协调发布单位补齐方案，不代替文化专业审查，把双方分歧说清楚",
     "先修复经过核实的可访问性缺口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务承诺、可访问性反馈、发布安排",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公共网络文化服务协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文化传播活动宣称支持辅助阅读，实际内容只对部分用户开启无障碍入口。工作卡在这里，等你拿主意。\n依据：服务承诺、可访问性反馈、发布安排。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实公共服务是否实际覆盖，协调发布单位补齐方案，不代替文化专业审查，把双方分歧说清楚",
     "先修复经过核实的可访问性缺口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务承诺、可访问性反馈、发布安排",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域数字文化传播评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文化传播活动宣称支持辅助阅读，实际内容只对部分用户开启无障碍入口。工作卡在这里，等你拿主意。\n依据：服务承诺、可访问性反馈、发布安排。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实公共服务是否实际覆盖，协调发布单位补齐方案，不代替文化专业审查，把双方分歧说清楚",
     "先修复经过核实的可访问性缺口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务承诺、可访问性反馈、发布安排",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国网上宣传与网络文化服务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文化传播活动宣称支持辅助阅读，实际内容只对部分用户开启无障碍入口。工作卡在这里，等你拿主意。\n依据：服务承诺、可访问性反馈、发布安排。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实公共服务是否实际覆盖，协调发布单位补齐方案，不代替文化专业审查，把双方分歧说清楚",
     "先修复经过核实的可访问性缺口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务承诺、可访问性反馈、发布安排",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实公共服务是否实际覆盖，协调发布单位补齐方案，不代替文化专业审查，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修复经过核实的可访问性缺口；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用一方说法，删去另一方意见，记录为双方同意",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "functionKey": "cyber.digital-culture",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "cyber.FN.cyber-review",
  "title": "省域信息化项目安全衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：平台扩大服务范围后仍引用上线前的审查意见，新增收集的数据范围未写入授权。这周还得说明情况，你准备怎么办？\n依据：系统业务范围、审查批件、变更和数据清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省域信息化项目安全衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：平台扩大服务范围后仍引用上线前的审查意见，新增收集的数据范围未写入授权。这周还得说明情况，你准备怎么办？\n依据：系统业务范围、审查批件、变更和数据清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分核原审查适用范围与新增影响，依权限补审未覆盖部分，如实说明还没弄清的地方",
     "先核验未发生变化的服务范围；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "系统业务范围、审查批件、变更和数据清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国网络安全审查和信息化统筹复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：平台扩大服务范围后仍引用上线前的审查意见，新增收集的数据范围未写入授权。这周还得说明情况，你准备怎么办？\n依据：系统业务范围、审查批件、变更和数据清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分核原审查适用范围与新增影响，依权限补审未覆盖部分，如实说明还没弄清的地方",
     "先核验未发生变化的服务范围；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "系统业务范围、审查批件、变更和数据清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "province",
   "central"
  ],
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分核原审查适用范围与新增影响，依权限补审未覆盖部分，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验未发生变化的服务范围；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "cyber",
   "functionKey": "cyber.cyber-review",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "cyber",
  "ownerLine": "cyber",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "npc.FN.mandate",
  "title": "代表资格材料核对：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：补选资格报送把待核的身份说明写成了审查结论，异议已提交但没有列入会议清单。这周就要答复，你准备怎么办？\n依据：资格依据、补选记录、异议登记和会议程序。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "代表资格材料核对：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：补选资格报送把待核的身份说明写成了审查结论，异议已提交但没有列入会议清单。这周就要答复，你准备怎么办？\n依据：资格依据、补选记录、异议登记和会议程序。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法查明资格事实及程序缺口，审查意见与正式决定区分留存",
     "先核验没有异议且原始凭据完整的资格记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资格依据、补选记录、异议登记和会议程序",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "代表资格材料核对：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：补选资格报送把待核的身份说明写成了审查结论，异议已提交但没有列入会议清单。这周就要答复，你准备怎么办？\n依据：资格依据、补选记录、异议登记和会议程序。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法查明资格事实及程序缺口，审查意见与正式决定区分留存",
     "先核验没有异议且原始凭据完整的资格记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资格依据、补选记录、异议登记和会议程序",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级代表资格程序复核：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：补选资格报送把待核的身份说明写成了审查结论，异议已提交但没有列入会议清单。这周就要答复，你准备怎么办？\n依据：资格依据、补选记录、异议登记和会议程序。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法查明资格事实及程序缺口，审查意见与正式决定区分留存",
     "先核验没有异议且原始凭据完整的资格记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资格依据、补选记录、异议登记和会议程序",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国代表资格材料与程序审查：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：补选资格报送把待核的身份说明写成了审查结论，异议已提交但没有列入会议清单。这周就要答复，你准备怎么办？\n依据：资格依据、补选记录、异议登记和会议程序。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法查明资格事实及程序缺口，审查意见与正式决定区分留存",
     "先核验没有异议且原始凭据完整的资格记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资格依据、补选记录、异议登记和会议程序",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法查明资格事实及程序缺口，审查意见与正式决定区分留存",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验没有异议且原始凭据完整的资格记录；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删掉对不上的记录，按汇总表答复已经没有问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "npc",
   "functionKey": "npc.mandate",
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "npc",
  "ownerLine": "npc",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "npc.FN.judicial-work",
  "title": "监察司法履职报告审阅：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：报告把已受理申请算成已办结，审查建议中又夹有对个案实体的指示。这周还得说明情况，你准备怎么办？\n依据：职责清单、年度办理数据、监督建议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "监察司法履职报告审阅：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告把已受理申请算成已办结，审查建议中又夹有对个案实体的指示。这周还得说明情况，你准备怎么办？\n依据：职责清单、年度办理数据、监督建议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核明办理进度并依法提出监督意见，不介入由有权机关决定的个案，如实说明还没弄清的地方",
     "先确认统计口径与办理回执对应的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "职责清单、年度办理数据、监督建议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "监察司法履职报告审阅：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告把已受理申请算成已办结，审查建议中又夹有对个案实体的指示。这周还得说明情况，你准备怎么办？\n依据：职责清单、年度办理数据、监督建议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核明办理进度并依法提出监督意见，不介入由有权机关决定的个案，如实说明还没弄清的地方",
     "先确认统计口径与办理回执对应的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "职责清单、年度办理数据、监督建议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级监察和司法专项监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告把已受理申请算成已办结，审查建议中又夹有对个案实体的指示。这周还得说明情况，你准备怎么办？\n依据：职责清单、年度办理数据、监督建议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核明办理进度并依法提出监督意见，不介入由有权机关决定的个案，如实说明还没弄清的地方",
     "先确认统计口径与办理回执对应的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "职责清单、年度办理数据、监督建议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国监察和司法履职监督评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告把已受理申请算成已办结，审查建议中又夹有对个案实体的指示。这周还得说明情况，你准备怎么办？\n依据：职责清单、年度办理数据、监督建议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核明办理进度并依法提出监督意见，不介入由有权机关决定的个案，如实说明还没弄清的地方",
     "先确认统计口径与办理回执对应的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "职责清单、年度办理数据、监督建议",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核明办理进度并依法提出监督意见，不介入由有权机关决定的个案，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认统计口径与办理回执对应的部分；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "npc",
   "functionKey": "npc.judicial-work",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "npc",
  "ownerLine": "npc",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "npc.FN.conservation",
  "title": "环境治理成效专题审阅：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：汇报只写治理措施已下达，资源保护绩效没有提供复测和责任单位反馈。这周还得说明情况，你准备怎么办？\n依据：治理任务、监测数据、责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "环境治理成效专题审阅：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇报只写治理措施已下达，资源保护绩效没有提供复测和责任单位反馈。这周还得说明情况，你准备怎么办？\n依据：治理任务、监测数据、责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "查明措施与实际效果，形成专题监督意见，整改由相应主管部门办理，如实说明还没弄清的地方",
     "先核实能回溯到原始监测的点位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "治理任务、监测数据、责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "环境治理成效专题审阅：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇报只写治理措施已下达，资源保护绩效没有提供复测和责任单位反馈。这周还得说明情况，你准备怎么办？\n依据：治理任务、监测数据、责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "查明措施与实际效果，形成专题监督意见，整改由相应主管部门办理，如实说明还没弄清的地方",
     "先核实能回溯到原始监测的点位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "治理任务、监测数据、责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级资源保护执法检查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇报只写治理措施已下达，资源保护绩效没有提供复测和责任单位反馈。这周还得说明情况，你准备怎么办？\n依据：治理任务、监测数据、责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "查明措施与实际效果，形成专题监督意见，整改由相应主管部门办理，如实说明还没弄清的地方",
     "先核实能回溯到原始监测的点位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "治理任务、监测数据、责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国环境与资源保护制度监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇报只写治理措施已下达，资源保护绩效没有提供复测和责任单位反馈。这周还得说明情况，你准备怎么办？\n依据：治理任务、监测数据、责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "查明措施与实际效果，形成专题监督意见，整改由相应主管部门办理，如实说明还没弄清的地方",
     "先核实能回溯到原始监测的点位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "治理任务、监测数据、责任清单",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "查明措施与实际效果，形成专题监督意见，整改由相应主管部门办理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实能回溯到原始监测的点位；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "npc",
   "functionKey": "npc.conservation",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "npc",
  "ownerLine": "npc",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "npc.FN.rural",
  "title": "乡村服务计划执行监督：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：上报的农业服务覆盖只统计受助单位，分散农户实际获得服务的比例没有说明。这周还得说明情况，你准备怎么办？\n依据：计划指标、受益记录、入户反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "乡村服务计划执行监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报的农业服务覆盖只统计受助单位，分散农户实际获得服务的比例没有说明。这周还得说明情况，你准备怎么办？\n依据：计划指标、受益记录、入户反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对受益边界并提出专题审议意见，具体农户资格交有权机关，如实说明还没弄清的地方",
     "先核实覆盖去向明确的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划指标、受益记录、入户反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "乡村服务计划执行监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报的农业服务覆盖只统计受助单位，分散农户实际获得服务的比例没有说明。这周还得说明情况，你准备怎么办？\n依据：计划指标、受益记录、入户反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对受益边界并提出专题审议意见，具体农户资格交有权机关，如实说明还没弄清的地方",
     "先核实覆盖去向明确的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划指标、受益记录、入户反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级农业农村专项监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报的农业服务覆盖只统计受助单位，分散农户实际获得服务的比例没有说明。这周还得说明情况，你准备怎么办？\n依据：计划指标、受益记录、入户反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对受益边界并提出专题审议意见，具体农户资格交有权机关，如实说明还没弄清的地方",
     "先核实覆盖去向明确的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划指标、受益记录、入户反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国农业与农村政策执行监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报的农业服务覆盖只统计受助单位，分散农户实际获得服务的比例没有说明。这周还得说明情况，你准备怎么办？\n依据：计划指标、受益记录、入户反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对受益边界并提出专题审议意见，具体农户资格交有权机关，如实说明还没弄清的地方",
     "先核实覆盖去向明确的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划指标、受益记录、入户反馈",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核对受益边界并提出专题审议意见，具体农户资格交有权机关，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实覆盖去向明确的项目；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "npc",
   "functionKey": "npc.rural",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "npc",
  "ownerLine": "npc",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "superv.FN.education",
  "title": "纪律教育和履责记录：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：汇总将教育提醒和正式处理都算成同档处分，事实和人员权利意见没有分列。这周还得说明情况，你准备怎么办？\n依据：教育提醒记录、处理决定、有效规则与回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "纪律教育和履责记录：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇总将教育提醒和正式处理都算成同档处分，事实和人员权利意见没有分列。这周还得说明情况，你准备怎么办？\n依据：教育提醒记录、处理决定、有效规则与回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分清教育、监督与正式处分，按权限形成分类意见，不以考核推定处理，如实说明还没弄清的地方",
     "先更正监督记录中已经确认的分类差异；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "教育提醒记录、处理决定、有效规则与回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "纪律教育和履责记录：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇总将教育提醒和正式处理都算成同档处分，事实和人员权利意见没有分列。这周还得说明情况，你准备怎么办？\n依据：教育提醒记录、处理决定、有效规则与回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分清教育、监督与正式处分，按权限形成分类意见，不以考核推定处理，如实说明还没弄清的地方",
     "先更正监督记录中已经确认的分类差异；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "教育提醒记录、处理决定、有效规则与回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域纪律教育和监督处理复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇总将教育提醒和正式处理都算成同档处分，事实和人员权利意见没有分列。这周还得说明情况，你准备怎么办？\n依据：教育提醒记录、处理决定、有效规则与回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分清教育、监督与正式处分，按权限形成分类意见，不以考核推定处理，如实说明还没弄清的地方",
     "先更正监督记录中已经确认的分类差异；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "教育提醒记录、处理决定、有效规则与回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国监督执纪分类与纪法教育评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇总将教育提醒和正式处理都算成同档处分，事实和人员权利意见没有分列。这周还得说明情况，你准备怎么办？\n依据：教育提醒记录、处理决定、有效规则与回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分清教育、监督与正式处分，按权限形成分类意见，不以考核推定处理，如实说明还没弄清的地方",
     "先更正监督记录中已经确认的分类差异；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "教育提醒记录、处理决定、有效规则与回执",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分清教育、监督与正式处分，按权限形成分类意见，不以考核推定处理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正监督记录中已经确认的分类差异；剩下的约好谁来做、什么时候做",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把原件和不同意见交给能作决定的人，先等回复",
    "mods": {}
   },
   {
    "act": "push",
    "text": "照搬上次结果，不写新发现的问题",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "factFill": {
   "line": "superv",
   "functionKey": "superv.education",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "superv",
  "ownerLine": "superv",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc"
  ]
 },
 {
  "id": "case.permission",
  "title": "数据授权续接：新应用申请沿用原应用整库权限",
  "body": "本机关收到这一独立业务事项。新应用申请沿用原应用整库权限。本节点的核验材料为法律依据、字段用途与授权期限。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "数据授权续接：新应用申请沿用原应用整库权限",
    "body": "本机关收到这一独立业务事项。新应用申请沿用原应用整库权限。本节点的核验材料为法律依据、字段用途与授权期限。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按最小必要范围核定合法授权及审计",
     "先接通无敏感且依据明确字段，其他字段待审；剩余事项继续保留在余项清单",
     "保存法律依据、字段用途与授权期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改法律依据、字段用途与授权期限中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据授权续接：新应用申请沿用原应用整库权限",
    "body": "本机关收到这一独立业务事项。新应用申请沿用原应用整库权限。本节点的核验材料为法律依据、字段用途与授权期限。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按最小必要范围核定合法授权及审计",
     "先接通无敏感且依据明确字段，其他字段待审；剩余事项继续保留在余项清单",
     "保存法律依据、字段用途与授权期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改法律依据、字段用途与授权期限中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据授权治理：新应用申请沿用原应用整库权限",
    "body": "本机关收到这一独立业务事项。新应用申请沿用原应用整库权限。本节点的核验材料为法律依据、字段用途与授权期限。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按最小必要范围核定合法授权及审计",
     "先接通无敏感且依据明确字段，其他字段待审；剩余事项继续保留在余项清单",
     "保存法律依据、字段用途与授权期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改法律依据、字段用途与授权期限中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省数据共享权限衔接：新应用申请沿用原应用整库权限",
    "body": "本机关收到这一独立业务事项。新应用申请沿用原应用整库权限。本节点的核验材料为法律依据、字段用途与授权期限。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按最小必要范围核定合法授权及审计",
     "先接通无敏感且依据明确字段，其他字段待审；剩余事项继续保留在余项清单",
     "保存法律依据、字段用途与授权期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改法律依据、字段用途与授权期限中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按最小必要范围核定合法授权及审计",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接通无敏感且依据明确字段，其他字段待审；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存法律依据、字段用途与授权期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改法律依据、字段用途与授权期限中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "statistics",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "permission",
  "coreKey": "case.permission",
  "crossMonthRoot": true,
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "data",
  "ownerLine": "data",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ]
 },
 {
  "id": "case.consult",
  "title": "界别意见协商：协商汇总未保留少数不同意见",
  "body": "本机关收到这一独立业务事项。协商汇总未保留少数不同意见。本节点的核验材料为原始建议、参与范围与授权边界。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "界别意见协商：协商汇总未保留少数不同意见",
    "body": "本机关收到这一独立业务事项。协商汇总未保留少数不同意见。本节点的核验材料为原始建议、参与范围与授权边界。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实整理共识与分歧，依法交主责单位研究",
     "先提交有共识部分，不同意见继续协商；剩余事项继续保留在余项清单",
     "保存原始建议、参与范围与授权边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始建议、参与范围与授权边界中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "界别意见协商：协商汇总未保留少数不同意见",
    "body": "本机关收到这一独立业务事项。协商汇总未保留少数不同意见。本节点的核验材料为原始建议、参与范围与授权边界。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实整理共识与分歧，依法交主责单位研究",
     "先提交有共识部分，不同意见继续协商；剩余事项继续保留在余项清单",
     "保存原始建议、参与范围与授权边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始建议、参与范围与授权边界中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域界别意见协同：协商汇总未保留少数不同意见",
    "body": "本机关收到这一独立业务事项。协商汇总未保留少数不同意见。本节点的核验材料为原始建议、参与范围与授权边界。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实整理共识与分歧，依法交主责单位研究",
     "先提交有共识部分，不同意见继续协商；剩余事项继续保留在余项清单",
     "保存原始建议、参与范围与授权边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始建议、参与范围与授权边界中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国界别意见协商评估：协商汇总未保留少数不同意见",
    "body": "本机关收到这一独立业务事项。协商汇总未保留少数不同意见。本节点的核验材料为原始建议、参与范围与授权边界。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实整理共识与分歧，依法交主责单位研究",
     "先提交有共识部分，不同意见继续协商；剩余事项继续保留在余项清单",
     "保存原始建议、参与范围与授权边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始建议、参与范围与授权边界中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "如实整理共识与分歧，依法交主责单位研究",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提交有共识部分，不同意见继续协商；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存原始建议、参与范围与授权边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改原始建议、参与范围与授权边界中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "consult",
  "coreKey": "case.consult",
  "crossMonthRoot": true,
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "vbuild": "daily",
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ]
 },
 {
  "id": "dutyafter.C4.f",
  "line": "derive",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "supervisory",
  "phase": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "people",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：公开反馈与原进度不符",
  "body": "公开反馈指出原事项的实际效果与报送结论不同。\n依据：公开反馈、原结论与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
  "opts": [
   {
    "act": "verify",
    "text": "核清差异，依法说明已核事实和待核问题",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先做已经查清的部分，剩下的另约时间",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续",
    "mods": {}
   },
   {
    "act": "push",
    "text": "压下反馈，用旧结论代替核查",
    "mods": {
     "overreach": true
    }
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "responsibility": {
   "consequence": true
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：公开反馈与原进度不符",
    "body": "公开反馈指出原事项的实际效果与报送结论不同。\n依据：公开反馈、原结论与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清差异，依法说明已核事实和待核问题",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "压下反馈，用旧结论代替核查"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：公开反馈与原进度不符",
    "body": "公开反馈指出原事项的实际效果与报送结论不同。\n依据：公开反馈、原结论与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清差异，依法说明已核事实和待核问题",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "压下反馈，用旧结论代替核查"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：公开反馈与原进度不符",
    "body": "公开反馈指出原事项的实际效果与报送结论不同。\n依据：公开反馈、原结论与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清差异，依法说明已核事实和待核问题",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "压下反馈，用旧结论代替核查"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：公开反馈与原进度不符",
    "body": "公开反馈指出原事项的实际效果与报送结论不同。\n依据：公开反馈、原结论与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清差异，依法说明已核事实和待核问题",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "压下反馈，用旧结论代替核查"
    ],
    "source": "people",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ]
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
