/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["window-service"] =
[
 {
  "id": "fin.M3.b",
  "line": "fin",
  "ownerLine": "fin",
  "affair": "service",
  "phase": 3,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 2,
  "cluster": "urban",
  "source": "key",
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "project": {
    "kind": "project"
   },
   "amount": {
    "kind": "money"
   },
   "org": {
    "kind": "org"
   }
  },
  "title": "已建工程后续资金未落实",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对后续付款和维护费用，按现有预算提出资金安排"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先保障维护和已到期付款，其余工程等资金到位再做"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交付款义务和资金缺口，请会议研究，暂不承诺企业垫资"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "签回购协议让平台垫资续建，不把偿还义务记入账内"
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
  ],
  "facts": {
   "issue": "{project}主体已完成，后续{amount}尚无落实的资金来源。项目单位要求企业垫资，后续付款、维护费用和缓建成本还需核实。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.E5.a",
  "line": "gov",
  "ownerLine": "gov",
  "affair": "service",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 2,
  "cluster": "commerce_soe",
  "source": "own",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   },
   "org": {
    "kind": "org"
   },
   "amount": {
    "kind": "money"
   }
  },
  "title": "民生保障与续建投入如何衔接",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "attr": {
     "sub": 1
    },
    "text": "保工资民生并分期项目申请资金：先保工资与民生，项目按进度分期、同步报上级争取资金"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "压减合法可调支出续建关键阶段：保障工资民生及债务底线，预算调整获批准后投入项目，其他项目暂缓"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交项目后续资金预算审查：如实报告债务风险和停工影响，获合法资金后续建，不要求企业无偿垫资"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "通过平台违法举债填项目缺口：通过平台公司再借一笔，把眼前的洞先补上"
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "已开工的{subject}需要后续{amount}，但工资和必要民生支出也有缺口。财政已提示真实债务压力。政府须在合法预算与支持渠道内研究，不以企业垫资掩盖无资金的承诺。",
   "basis": "",
   "rule": "",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "mee.P3.a",
  "line": "mee",
  "ownerLine": "mee",
  "affair": "service",
  "phase": 3,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 1.5,
  "cluster": "agri_water",
  "source": "people",
  "urgency": 1,
  "priority": 1,
  "decay": 2,
  "flags": {},
  "slots": {
   "amount": {
    "kind": "count"
   },
   "place": {
    "kind": "place"
   }
  },
  "title": "保护区调整需要核实权益与保障",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "统筹合法划区与搬迁安置：依法听证确定保护区，同步落实补偿、安置与转型安排，期限符合水源保护要求"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "分区推进搬迁和退出：一级区依法优先安置，二级区在法律允许范围设转型期限"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交划区与补偿争议会审：按听证程序收集意见，审定后依法公告并告知救济渠道"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "强推搬迁而拖补偿安置：借饮水大事先清退住户，补偿迟迟不落实"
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
  ],
  "facts": {
   "issue": "{place}水源保护方案涉及居民和经营者退出，现有材料没有完整说明补偿、安置与持续收入影响。生态环境形成保护专业意见并协同听证，具体安置与支出由有权机关决定。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "united.M3.b",
  "line": "united",
  "ownerLine": "united",
  "affair": "service",
  "phase": 3,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 1.5,
  "cluster": "urban",
  "source": "people",
  "urgency": 1,
  "priority": 1,
  "decay": 2,
  "flags": {},
  "slots": {
   "place": {
    "kind": "place"
   },
   "person": {
    "kind": "person"
   }
  },
  "title": "工程边界与民族习俗意见需要协调",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "暂停争议点施工，分别核清习俗、原址保护与依法迁葬条件，将家庭意见逐项给民政和建设机关答复"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先协调开放无争议段，保留原址并安排下一次方案论证，接受交付时间推迟"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "登记墓地边界与家庭意见，报请民政、建设主管按职责核定，现阶段不作迁动决定"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "要求施工方先移走墓葬，事后给钱，凡不同意的也写成已经征得同意"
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "facts": {
   "issue": "勘界发现施工线涉及仍在使用的传统墓地。{person}代表家庭要求原址保护，项目单位提出调整成本。统战记录并协调当事人意见；迁葬、工程变更与补偿分别由有权机关办理。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.M6.public_service",
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 6,
  "title": "公共服务实际答复复核：现在能算办完吗",
  "scope": "internal",
  "source": "people",
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "affair": "supervisory",
  "size": 1.5,
  "cluster": "office_affairs",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "slots": {},
  "flags": {},
  "opts": [
   {
    "act": "verify",
    "text": "确定恢复补件、人工接件和超期重新计时的要求，按故障日志逐地核验整改并回访",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先开人工接件和超期复核，分批修复系统页面，接受本月人工办理量增加",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将退件日志与申请材料送主管服务机关复核，先保留临时办理入口",
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求客服隐藏投诉留言，继续按旧话术答复，并把这些地区也报作正常办理",
    "mods": {
     "consequence": {
      "kind": "publicity",
      "loss": 0,
      "deaths": 0,
      "injuries": 0,
      "description": "清理投诉并继续旧答复后，申请人公开退件截图，整改报告失实引起舆情"
     }
    }
   }
  ],
  "line": "govOffice",
  "version": 4,
  "bandScenes": {
   "county": {
    "title": "公共服务实际答复复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转办与自动回复被算成实际解决，超期申请没有得到有效办理。有人建议先算完成、以后再补，你会怎么选？\n依据：转办编号、故障日志、正式回复与实际交付记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实共性服务障碍，商请主责机关恢复合法办理与真实答复，专业结论仍由主责机关作出，没做完就继续处理",
     "先衔接职责清楚的服务恢复，其他缺口保留责任和复核期限；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "转办编号、故障日志、正式回复与实际交付记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公共服务实际答复复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：转办与自动回复被算成实际解决，超期申请没有得到有效办理。有人建议先算完成、以后再补，你会怎么选？\n依据：转办编号、故障日志、正式回复与实际交付记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实共性服务障碍，商请主责机关恢复合法办理与真实答复，专业结论仍由主责机关作出，没做完就继续处理",
     "先衔接职责清楚的服务恢复，其他缺口保留责任和复核期限；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "转办编号、故障日志、正式回复与实际交付记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域政务服务协同复核：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：转办与自动回复被算成实际解决，超期申请没有得到有效办理。有人建议先算完成、以后再补，你会怎么选？\n依据：转办编号、故障日志、正式回复与实际交付记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实共性服务障碍，商请主责机关恢复合法办理与真实答复，专业结论仍由主责机关作出，没做完就继续处理",
     "先衔接职责清楚的服务恢复，其他缺口保留责任和复核期限；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "转办编号、故障日志、正式回复与实际交付记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国政务服务标准执行复核：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：转办与自动回复被算成实际解决，超期申请没有得到有效办理。有人建议先算完成、以后再补，你会怎么选？\n依据：转办编号、故障日志、正式回复与实际交付记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实共性服务障碍，商请主责机关恢复合法办理与真实答复，专业结论仍由主责机关作出，没做完就继续处理",
     "先衔接职责清楚的服务恢复，其他缺口保留责任和复核期限；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "转办编号、故障日志、正式回复与实际交付记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "key"
   }
  },
  "authoredScenarios": true,
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "ownerLine": "govOffice",
  "vbuild": "daily",
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转办与自动回复被算成实际解决，超期申请没有得到有效办理。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "转办编号、故障日志、正式回复与实际交付记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "govofficef.C4.f",
  "source": "people",
  "cluster": "office_affairs",
  "title": "开通无障碍窗口后，轮椅仍到不了柜台",
  "opts": [
   {
    "act": "verify",
    "text": "按实际动线复核取号、交件及等候空间，排定改造和试用回访",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排可进入的低位临时窗口，其他事项分批迁移",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记现场缺陷和服务影响，请大厅管理方明确整改责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "沿用验收照片宣布无障碍服务已落地，不重新测量动线",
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
  ],
  "facts": {
   "issue": "大厅新增了标志，但取号和过道空间仍沿用原来的排布。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "govofficef.C4.l",
  "source": "people",
  "cluster": "office_affairs",
  "title": "{place}的政务服务点搬走了，预约消息仍发旧地址",
  "opts": [
   {
    "act": "verify",
    "text": "核对地址发布链路，统一更新渠道并为误跑群众补约",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先关闭旧点预约并安排现场引导，各端信息分批核实",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记受影响预约和错误渠道，限时转办并告诉群众当前安排",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将已到旧址的预约记作爽约，按系统显示的预约率结案",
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
  ],
  "facts": {
   "issue": "线上地图改过一次，短信、公告栏和预约二维码却没有一起更新。",
   "basis": "",
   "rule": "",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "dataf.C4.f",
  "source": "people",
  "cluster": "statistics",
  "title": "对外公报的小样本分组能认出单户",
  "opts": [
   {
    "act": "verify",
    "text": "重新聚合稀疏分组并检查可反推情况，公布口径及覆盖范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "保留总量公报，暂时不公开稀疏组并接受可比性下降",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "暂缓公示有识别风险部分，请数据保护人员复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "按原分组公开，并把原始表作为方便复核的附件",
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
  ],
  "facts": {
   "issue": "公众需要了解服务分布，但底表拆到最细分组后，有两个分组只有一家机构。",
   "basis": "",
   "rule": "",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "dataf.C4.k",
  "source": "own",
  "cluster": "statistics",
  "title": "服务业样本企业停业后，平台仍自动沿用上期值",
  "opts": [
   {
    "act": "verify",
    "text": "比对停业时点、填报历史和估算规则，按程序替换样本并留痕",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正有歇业证明的样本，暂估其余并标明修订节点",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "标记所有沿用值并保存日志，请调查负责人复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把沿用值转成正式实报，统计时略去停业标记",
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
  ],
  "facts": {
   "issue": "这批记录没有缺失提示。模板沿用值会直接进入本期行业估算。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "fsrf.C4.g",
  "source": "people",
  "cluster": "commerce_soe",
  "title": "公共服务企业压缩成本后，停掉了夜间热线",
  "opts": [
   {
    "act": "verify",
    "text": "核对服务合同、实际接听和维修时效，督促恢复承诺的服务",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复夜间事故班组，非紧急热线安排回访并定期评估",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录服务缺口，转企业及监管职责部门复核，保留用户反馈",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用白天接听率替代夜班统计，认定服务没有缩水",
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
  ],
  "facts": {
   "issue": "企业承诺夜间有事故值守，但用户需多次转接才能联系上维修人员。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "dutyofficenew.C4.parking",
  "source": "people",
  "cluster": "office_affairs",
  "title": "办事人说预约专用车位总被内部车辆占用",
  "opts": [
   {
    "act": "verify",
    "text": "清点预约时段和车辆停放，区分服务位并及时通知相关驾驶人员",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先在高峰时段留足预约位，非高峰期试行共用",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记反馈与使用记录，请机关事务负责人核定分配",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "在门口挂预约标志但继续内部占用，按已整改答复",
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
  "line": "duty-office",
  "ownerLine": "office",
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
  ],
  "facts": {
   "issue": "办公室公布了办事预约位，日常公车调度表却默认把它算成机动位。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "mcanew.C4.eligibility",
  "source": "own",
  "cluster": "livelihood",
  "title": "异地养老服务试点的对象规则和接收材料没有同步",
  "opts": [
   {
    "act": "verify",
    "text": "核对现行接收规则、核验流程与各地告知，督促同步调整并回访已退件家庭",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复异地核验已具备的地区，其他沿用临时协查并限期补上",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "报送新旧依据和实际退件清单，申请主管核定过渡安排",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让接收方仍按旧表操作，对外报新规则已全面执行",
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
  "line": "mca",
  "ownerLine": "mca",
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
  ],
  "facts": {
   "issue": "接收方按旧规不收少一项证明的长者；新批复允许跨地核验，两个地区都已收到批复。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "unitednew.C4.youth",
  "source": "own",
  "cluster": "office_affairs",
  "title": "各界青年联络计划里两类群体只派了一名代表",
  "opts": [
   {
    "act": "verify",
    "text": "按不同界别补充联络，核实代表实际能传达的需求并留反馈渠道",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先联系本轮确有调查资料的界别，其余下一期补访",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留候选来源和覆盖缺口，提请按代表条件复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用一名往届代表名义替其余界别确认意见",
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
  ],
  "facts": {
   "issue": "拟参与人员有社区服务者和新行业从业人员，现用名单全取自上次集中活动。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.1.0",
  "title": "户籍业务衔接：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "户籍业务衔接：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周就要答复，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交",
     "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "户籍业务衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周就要答复，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交",
     "先办理无需异地补证的事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "户籍业务衔接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周就要答复，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交",
     "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内户籍服务协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周就要答复，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交",
     "先办理无需异地补证的事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国户籍服务规则衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周就要答复，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交",
     "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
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
    "text": "明确核验和反馈责任，依法减少重复提交",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理无需异地补证的事项；剩下的分期推进，每期定死时限",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周就要答复，你准备怎么办？",
   "basis": "受理凭证、核验请求与反馈记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.1.1",
  "title": "户籍业务衔接：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "户籍业务衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。人手只够做一部分，你打算怎么安排？\n依据：受理凭证、核验请求与反馈记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，再安排剩下的工作",
     "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "户籍业务衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。人手只够做一部分，你打算怎么安排？\n依据：受理凭证、核验请求与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，再安排剩下的工作",
     "先办理无需异地补证的事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "户籍业务衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。人手只够做一部分，你打算怎么安排？\n依据：受理凭证、核验请求与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，再安排剩下的工作",
     "先办理无需异地补证的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内户籍服务协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。人手只够做一部分，你打算怎么安排？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，再安排剩下的工作",
     "先办理无需异地补证的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国户籍服务规则衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。人手只够做一部分，你打算怎么安排？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，再安排剩下的工作",
     "先办理无需异地补证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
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
    "text": "明确核验和反馈责任，依法减少重复提交，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。人手只够做一部分，你打算怎么安排？",
   "basis": "受理凭证、核验请求与反馈记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.1.3",
  "title": "户籍业务衔接：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "户籍业务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：异地核验未明确反馈期限，申请人被重复要求提交相同材料。工作卡在这里，等你拿主意。\n依据：受理凭证、核验请求与反馈记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，把双方分歧说清楚",
     "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "户籍业务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：异地核验未明确反馈期限，申请人被重复要求提交相同材料。工作卡在这里，等你拿主意。\n依据：受理凭证、核验请求与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，把双方分歧说清楚",
     "先办理无需异地补证的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "户籍业务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：异地核验未明确反馈期限，申请人被重复要求提交相同材料。工作卡在这里，等你拿主意。\n依据：受理凭证、核验请求与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，把双方分歧说清楚",
     "先办理无需异地补证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省内户籍服务协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：异地核验未明确反馈期限，申请人被重复要求提交相同材料。工作卡在这里，等你拿主意。\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，把双方分歧说清楚",
     "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国户籍服务规则衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：异地核验未明确反馈期限，申请人被重复要求提交相同材料。工作卡在这里，等你拿主意。\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，把双方分歧说清楚",
     "先办理无需异地补证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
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
    "text": "明确核验和反馈责任，依法减少重复提交，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：异地核验未明确反馈期限，申请人被重复要求提交相同材料。工作卡在这里，等你拿主意。",
   "basis": "受理凭证、核验请求与反馈记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.1.4",
  "title": "户籍业务衔接：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "户籍业务衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周还得说明情况，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，如实说明还没弄清的地方",
     "先办理无需异地补证的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "户籍业务衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周还得说明情况，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，如实说明还没弄清的地方",
     "先办理无需异地补证的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "户籍业务衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周还得说明情况，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，如实说明还没弄清的地方",
     "先办理无需异地补证的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省内户籍服务协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周还得说明情况，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，如实说明还没弄清的地方",
     "先办理无需异地补证的事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国户籍服务规则衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周还得说明情况，你准备怎么办？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，如实说明还没弄清的地方",
     "先办理无需异地补证的事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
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
    "text": "明确核验和反馈责任，依法减少重复提交，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：异地核验未明确反馈期限，申请人被重复要求提交相同材料。这周还得说明情况，你准备怎么办？",
   "basis": "受理凭证、核验请求与反馈记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.1.5",
  "title": "户籍业务衔接：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "户籍业务衔接：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。有人建议先算完成、以后再补，你会怎么选？\n依据：受理凭证、核验请求与反馈记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，没做完就继续处理",
     "先办理无需异地补证的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "户籍业务衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。有人建议先算完成、以后再补，你会怎么选？\n依据：受理凭证、核验请求与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，没做完就继续处理",
     "先办理无需异地补证的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "户籍业务衔接：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。有人建议先算完成、以后再补，你会怎么选？\n依据：受理凭证、核验请求与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，没做完就继续处理",
     "先办理无需异地补证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省内户籍服务协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。有人建议先算完成、以后再补，你会怎么选？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，没做完就继续处理",
     "先办理无需异地补证的事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国户籍服务规则衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。有人建议先算完成、以后再补，你会怎么选？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，没做完就继续处理",
     "先办理无需异地补证的事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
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
    "text": "明确核验和反馈责任，依法减少重复提交，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理无需异地补证的事项；余项立台账，逐项写明责任人和节点",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "受理凭证、核验请求与反馈记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "tobacco.F4.2.0",
  "title": "货源服务安排：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "货源服务安排：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：需求测算包含重复订货，真实供应缺口未明确。这周就要答复，你准备怎么办？\n依据：订单编号、供货记录与需求期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则",
     "先安排需求和供应均可验证的部分；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "货源服务安排：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：需求测算包含重复订货，真实供应缺口未明确。这周就要答复，你准备怎么办？\n依据：订单编号、供货记录与需求期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则",
     "先安排需求和供应均可验证的部分；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级货源组织：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：需求测算包含重复订货，真实供应缺口未明确。这周就要答复，你准备怎么办？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则",
     "先安排需求和供应均可验证的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国烟草货源供需衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：需求测算包含重复订货，真实供应缺口未明确。这周就要答复，你准备怎么办？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则",
     "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "订单编号、供货记录与需求期间",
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
    "text": "按真实需求组织合法供应，公开服务规则",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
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
   "line": "tobacco",
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tobacco",
  "ownerLine": "tobacco",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：需求测算包含重复订货，真实供应缺口未明确。这周就要答复，你准备怎么办？",
   "basis": "订单编号、供货记录与需求期间。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "tobacco.F4.2.1",
  "title": "货源服务安排：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "货源服务安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：需求测算包含重复订货，真实供应缺口未明确。人手只够做一部分，你打算怎么安排？\n依据：订单编号、供货记录与需求期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，再安排剩下的工作",
     "先安排需求和供应均可验证的部分；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "货源服务安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：需求测算包含重复订货，真实供应缺口未明确。人手只够做一部分，你打算怎么安排？\n依据：订单编号、供货记录与需求期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，再安排剩下的工作",
     "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级货源组织：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：需求测算包含重复订货，真实供应缺口未明确。人手只够做一部分，你打算怎么安排？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，再安排剩下的工作",
     "先安排需求和供应均可验证的部分；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国烟草货源供需衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：需求测算包含重复订货，真实供应缺口未明确。人手只够做一部分，你打算怎么安排？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，再安排剩下的工作",
     "先安排需求和供应均可验证的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "订单编号、供货记录与需求期间",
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
    "text": "按真实需求组织合法供应，公开服务规则，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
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
   "line": "tobacco",
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tobacco",
  "ownerLine": "tobacco",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：需求测算包含重复订货，真实供应缺口未明确。人手只够做一部分，你打算怎么安排？",
   "basis": "订单编号、供货记录与需求期间。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "tobacco.F4.2.3",
  "title": "货源服务安排：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "货源服务安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：需求测算包含重复订货，真实供应缺口未明确。工作卡在这里，等你拿主意。\n依据：订单编号、供货记录与需求期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，把双方分歧说清楚",
     "先安排需求和供应均可验证的部分；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "货源服务安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：需求测算包含重复订货，真实供应缺口未明确。工作卡在这里，等你拿主意。\n依据：订单编号、供货记录与需求期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，把双方分歧说清楚",
     "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级货源组织：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：需求测算包含重复订货，真实供应缺口未明确。工作卡在这里，等你拿主意。\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，把双方分歧说清楚",
     "先安排需求和供应均可验证的部分；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国烟草货源供需衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：需求测算包含重复订货，真实供应缺口未明确。工作卡在这里，等你拿主意。\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，把双方分歧说清楚",
     "先安排需求和供应均可验证的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "订单编号、供货记录与需求期间",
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
    "text": "按真实需求组织合法供应，公开服务规则，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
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
   "line": "tobacco",
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tobacco",
  "ownerLine": "tobacco",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：需求测算包含重复订货，真实供应缺口未明确。工作卡在这里，等你拿主意。",
   "basis": "订单编号、供货记录与需求期间。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "tobacco.F4.2.4",
  "title": "货源服务安排：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "货源服务安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：需求测算包含重复订货，真实供应缺口未明确。这周还得说明情况，你准备怎么办？\n依据：订单编号、供货记录与需求期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，如实说明还没弄清的地方",
     "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "货源服务安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：需求测算包含重复订货，真实供应缺口未明确。这周还得说明情况，你准备怎么办？\n依据：订单编号、供货记录与需求期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，如实说明还没弄清的地方",
     "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级货源组织：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：需求测算包含重复订货，真实供应缺口未明确。这周还得说明情况，你准备怎么办？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，如实说明还没弄清的地方",
     "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国烟草货源供需衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：需求测算包含重复订货，真实供应缺口未明确。这周还得说明情况，你准备怎么办？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，如实说明还没弄清的地方",
     "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "订单编号、供货记录与需求期间",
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
    "text": "按真实需求组织合法供应，公开服务规则，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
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
   "line": "tobacco",
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tobacco",
  "ownerLine": "tobacco",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：需求测算包含重复订货，真实供应缺口未明确。这周还得说明情况，你准备怎么办？",
   "basis": "订单编号、供货记录与需求期间。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "tobacco.F4.2.5",
  "title": "货源服务安排：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "货源服务安排：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：需求测算包含重复订货，真实供应缺口未明确。有人建议先算完成、以后再补，你会怎么选？\n依据：订单编号、供货记录与需求期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，没做完就继续处理",
     "先安排需求和供应均可验证的部分；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "货源服务安排：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：需求测算包含重复订货，真实供应缺口未明确。有人建议先算完成、以后再补，你会怎么选？\n依据：订单编号、供货记录与需求期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，没做完就继续处理",
     "先安排需求和供应均可验证的部分；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级货源组织：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：需求测算包含重复订货，真实供应缺口未明确。有人建议先算完成、以后再补，你会怎么选？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，没做完就继续处理",
     "先安排需求和供应均可验证的部分；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国烟草货源供需衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：需求测算包含重复订货，真实供应缺口未明确。有人建议先算完成、以后再补，你会怎么选？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，没做完就继续处理",
     "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "订单编号、供货记录与需求期间",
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
    "text": "按真实需求组织合法供应，公开服务规则，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排需求和供应均可验证的部分；余下部分定好承办人和完成时限",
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
   "line": "tobacco",
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tobacco",
  "ownerLine": "tobacco",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：需求测算包含重复订货，真实供应缺口未明确。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "订单编号、供货记录与需求期间。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "united.F4.5.0",
  "title": "青年交流服务：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "青年交流服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：活动安排未明确接收责任，反馈只有报名数。这周就要答复，你准备怎么办？\n依据：接收协议、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果",
     "先安排接收与保障完整的活动；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "青年交流服务：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：活动安排未明确接收责任，反馈只有报名数。这周就要答复，你准备怎么办？\n依据：接收协议、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果",
     "先安排接收与保障完整的活动；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省青年统战服务：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：活动安排未明确接收责任，反馈只有报名数。这周就要答复，你准备怎么办？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果",
     "先安排接收与保障完整的活动；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国青年联络交流机制：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：活动安排未明确接收责任，反馈只有报名数。这周就要答复，你准备怎么办？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果",
     "先安排接收与保障完整的活动；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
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
    "text": "核实保障与服务，不把报名等同实际交流效果",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排接收与保障完整的活动；剩下的分期推进，每期定死时限",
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
   "line": "united",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：活动安排未明确接收责任，反馈只有报名数。这周就要答复，你准备怎么办？",
   "basis": "接收协议、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "united.F4.5.1",
  "title": "青年交流服务：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "青年交流服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动安排未明确接收责任，反馈只有报名数。人手只够做一部分，你打算怎么安排？\n依据：接收协议、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，再安排剩下的工作",
     "先安排接收与保障完整的活动；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "青年交流服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动安排未明确接收责任，反馈只有报名数。人手只够做一部分，你打算怎么安排？\n依据：接收协议、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，再安排剩下的工作",
     "先安排接收与保障完整的活动；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省青年统战服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动安排未明确接收责任，反馈只有报名数。人手只够做一部分，你打算怎么安排？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，再安排剩下的工作",
     "先安排接收与保障完整的活动；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国青年联络交流机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动安排未明确接收责任，反馈只有报名数。人手只够做一部分，你打算怎么安排？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，再安排剩下的工作",
     "先安排接收与保障完整的活动；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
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
    "text": "核实保障与服务，不把报名等同实际交流效果，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排接收与保障完整的活动；没办完的列张清单，写明谁接手、何时交",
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
   "line": "united",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：活动安排未明确接收责任，反馈只有报名数。人手只够做一部分，你打算怎么安排？",
   "basis": "接收协议、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "united.F4.5.3",
  "title": "青年交流服务：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "青年交流服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动安排未明确接收责任，反馈只有报名数。工作卡在这里，等你拿主意。\n依据：接收协议、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，把双方分歧说清楚",
     "先安排接收与保障完整的活动；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "青年交流服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动安排未明确接收责任，反馈只有报名数。工作卡在这里，等你拿主意。\n依据：接收协议、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，把双方分歧说清楚",
     "先安排接收与保障完整的活动；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省青年统战服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动安排未明确接收责任，反馈只有报名数。工作卡在这里，等你拿主意。\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，把双方分歧说清楚",
     "先安排接收与保障完整的活动；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国青年联络交流机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动安排未明确接收责任，反馈只有报名数。工作卡在这里，等你拿主意。\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，把双方分歧说清楚",
     "先安排接收与保障完整的活动；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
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
    "text": "核实保障与服务，不把报名等同实际交流效果，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排接收与保障完整的活动；没办完的列张清单，写明谁接手、何时交",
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
   "line": "united",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：活动安排未明确接收责任，反馈只有报名数。工作卡在这里，等你拿主意。",
   "basis": "接收协议、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "united.F4.5.4",
  "title": "青年交流服务：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "青年交流服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动安排未明确接收责任，反馈只有报名数。这周还得说明情况，你准备怎么办？\n依据：接收协议、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，如实说明还没弄清的地方",
     "先安排接收与保障完整的活动；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "青年交流服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动安排未明确接收责任，反馈只有报名数。这周还得说明情况，你准备怎么办？\n依据：接收协议、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，如实说明还没弄清的地方",
     "先安排接收与保障完整的活动；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省青年统战服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动安排未明确接收责任，反馈只有报名数。这周还得说明情况，你准备怎么办？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，如实说明还没弄清的地方",
     "先安排接收与保障完整的活动；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国青年联络交流机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动安排未明确接收责任，反馈只有报名数。这周还得说明情况，你准备怎么办？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，如实说明还没弄清的地方",
     "先安排接收与保障完整的活动；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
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
    "text": "核实保障与服务，不把报名等同实际交流效果，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排接收与保障完整的活动；剩余事项排好先后，责任落到具体的人",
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
   "line": "united",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：活动安排未明确接收责任，反馈只有报名数。这周还得说明情况，你准备怎么办？",
   "basis": "接收协议、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "united.F4.5.5",
  "title": "青年交流服务：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "青年交流服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：活动安排未明确接收责任，反馈只有报名数。有人建议先算完成、以后再补，你会怎么选？\n依据：接收协议、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，没做完就继续处理",
     "先安排接收与保障完整的活动；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "青年交流服务：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：活动安排未明确接收责任，反馈只有报名数。有人建议先算完成、以后再补，你会怎么选？\n依据：接收协议、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，没做完就继续处理",
     "先安排接收与保障完整的活动；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省青年统战服务：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：活动安排未明确接收责任，反馈只有报名数。有人建议先算完成、以后再补，你会怎么选？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，没做完就继续处理",
     "先安排接收与保障完整的活动；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国青年联络交流机制：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：活动安排未明确接收责任，反馈只有报名数。有人建议先算完成、以后再补，你会怎么选？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，没做完就继续处理",
     "先安排接收与保障完整的活动；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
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
    "text": "核实保障与服务，不把报名等同实际交流效果，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排接收与保障完整的活动；没办完的列张清单，写明谁接手、何时交",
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
   "line": "united",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：活动安排未明确接收责任，反馈只有报名数。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "接收协议、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "justice.F4.5.0",
  "title": "普法服务效果：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "普法服务效果：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：宣传数量未反映公众能否获得准确办事与救济信息。这周就要答复，你准备怎么办？\n依据：宣传版本、服务反馈与有效规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果",
     "先修订规则已明确的服务信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "普法服务效果：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：宣传数量未反映公众能否获得准确办事与救济信息。这周就要答复，你准备怎么办？\n依据：宣传版本、服务反馈与有效规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果",
     "先修订规则已明确的服务信息；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省法治宣传评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：宣传数量未反映公众能否获得准确办事与救济信息。这周就要答复，你准备怎么办？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果",
     "先修订规则已明确的服务信息；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国普法服务制度：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：宣传数量未反映公众能否获得准确办事与救济信息。这周就要答复，你准备怎么办？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果",
     "先修订规则已明确的服务信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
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
    "text": "核实准确性和可用性，不以发放数量替代服务效果",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修订规则已明确的服务信息；剩余事项排好先后，责任落到具体的人",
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
   "line": "justice",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "justice",
  "ownerLine": "justice",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：宣传数量未反映公众能否获得准确办事与救济信息。这周就要答复，你准备怎么办？",
   "basis": "宣传版本、服务反馈与有效规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "justice.F4.5.1",
  "title": "普法服务效果：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "普法服务效果：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：宣传数量未反映公众能否获得准确办事与救济信息。人手只够做一部分，你打算怎么安排？\n依据：宣传版本、服务反馈与有效规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，再安排剩下的工作",
     "先修订规则已明确的服务信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "普法服务效果：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：宣传数量未反映公众能否获得准确办事与救济信息。人手只够做一部分，你打算怎么安排？\n依据：宣传版本、服务反馈与有效规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，再安排剩下的工作",
     "先修订规则已明确的服务信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省法治宣传评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：宣传数量未反映公众能否获得准确办事与救济信息。人手只够做一部分，你打算怎么安排？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，再安排剩下的工作",
     "先修订规则已明确的服务信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国普法服务制度：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：宣传数量未反映公众能否获得准确办事与救济信息。人手只够做一部分，你打算怎么安排？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，再安排剩下的工作",
     "先修订规则已明确的服务信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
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
    "text": "核实准确性和可用性，不以发放数量替代服务效果，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修订规则已明确的服务信息；余下部分定好承办人和完成时限",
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
   "line": "justice",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "justice",
  "ownerLine": "justice",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：宣传数量未反映公众能否获得准确办事与救济信息。人手只够做一部分，你打算怎么安排？",
   "basis": "宣传版本、服务反馈与有效规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "justice.F4.5.2",
  "title": "普法服务效果：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "普法服务效果：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：宣传数量未反映公众能否获得准确办事与救济信息。你准备怎么向对方说明情况？\n依据：宣传版本、服务反馈与有效规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，回头问问是否真的解决",
     "先修订规则已明确的服务信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "普法服务效果：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：宣传数量未反映公众能否获得准确办事与救济信息。你准备怎么向对方说明情况？\n依据：宣传版本、服务反馈与有效规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，回头问问是否真的解决",
     "先修订规则已明确的服务信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省法治宣传评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：宣传数量未反映公众能否获得准确办事与救济信息。你准备怎么向对方说明情况？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，回头问问是否真的解决",
     "先修订规则已明确的服务信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国普法服务制度：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：宣传数量未反映公众能否获得准确办事与救济信息。你准备怎么向对方说明情况？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，回头问问是否真的解决",
     "先修订规则已明确的服务信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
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
    "text": "核实准确性和可用性，不以发放数量替代服务效果，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修订规则已明确的服务信息；没办完的列张清单，写明谁接手、何时交",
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
   "line": "justice",
   "index": 5,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "justice",
  "ownerLine": "justice",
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
  ],
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：宣传数量未反映公众能否获得准确办事与救济信息。你准备怎么向对方说明情况？",
   "basis": "宣传版本、服务反馈与有效规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "justice.F4.5.3",
  "title": "普法服务效果：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "普法服务效果：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：宣传数量未反映公众能否获得准确办事与救济信息。工作卡在这里，等你拿主意。\n依据：宣传版本、服务反馈与有效规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，把双方分歧说清楚",
     "先修订规则已明确的服务信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "普法服务效果：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：宣传数量未反映公众能否获得准确办事与救济信息。工作卡在这里，等你拿主意。\n依据：宣传版本、服务反馈与有效规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，把双方分歧说清楚",
     "先修订规则已明确的服务信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省法治宣传评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：宣传数量未反映公众能否获得准确办事与救济信息。工作卡在这里，等你拿主意。\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，把双方分歧说清楚",
     "先修订规则已明确的服务信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国普法服务制度：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：宣传数量未反映公众能否获得准确办事与救济信息。工作卡在这里，等你拿主意。\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，把双方分歧说清楚",
     "先修订规则已明确的服务信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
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
    "text": "核实准确性和可用性，不以发放数量替代服务效果，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修订规则已明确的服务信息；余下部分定好承办人和完成时限",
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
   "line": "justice",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "justice",
  "ownerLine": "justice",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：宣传数量未反映公众能否获得准确办事与救济信息。工作卡在这里，等你拿主意。",
   "basis": "宣传版本、服务反馈与有效规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "justice.F4.5.4",
  "title": "普法服务效果：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "普法服务效果：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：宣传数量未反映公众能否获得准确办事与救济信息。这周还得说明情况，你准备怎么办？\n依据：宣传版本、服务反馈与有效规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，如实说明还没弄清的地方",
     "先修订规则已明确的服务信息；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "普法服务效果：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：宣传数量未反映公众能否获得准确办事与救济信息。这周还得说明情况，你准备怎么办？\n依据：宣传版本、服务反馈与有效规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，如实说明还没弄清的地方",
     "先修订规则已明确的服务信息；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省法治宣传评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：宣传数量未反映公众能否获得准确办事与救济信息。这周还得说明情况，你准备怎么办？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，如实说明还没弄清的地方",
     "先修订规则已明确的服务信息；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国普法服务制度：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：宣传数量未反映公众能否获得准确办事与救济信息。这周还得说明情况，你准备怎么办？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，如实说明还没弄清的地方",
     "先修订规则已明确的服务信息；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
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
    "text": "核实准确性和可用性，不以发放数量替代服务效果，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修订规则已明确的服务信息；没办完的列张清单，写明谁接手、何时交",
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
   "line": "justice",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "justice",
  "ownerLine": "justice",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：宣传数量未反映公众能否获得准确办事与救济信息。这周还得说明情况，你准备怎么办？",
   "basis": "宣传版本、服务反馈与有效规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "justice.F4.5.5",
  "title": "普法服务效果：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "普法服务效果：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：宣传数量未反映公众能否获得准确办事与救济信息。有人建议先算完成、以后再补，你会怎么选？\n依据：宣传版本、服务反馈与有效规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，没做完就继续处理",
     "先修订规则已明确的服务信息；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "普法服务效果：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：宣传数量未反映公众能否获得准确办事与救济信息。有人建议先算完成、以后再补，你会怎么选？\n依据：宣传版本、服务反馈与有效规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，没做完就继续处理",
     "先修订规则已明确的服务信息；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省法治宣传评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：宣传数量未反映公众能否获得准确办事与救济信息。有人建议先算完成、以后再补，你会怎么选？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，没做完就继续处理",
     "先修订规则已明确的服务信息；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国普法服务制度：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：宣传数量未反映公众能否获得准确办事与救济信息。有人建议先算完成、以后再补，你会怎么选？\n依据：宣传版本、服务反馈与有效规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实准确性和可用性，不以发放数量替代服务效果，没做完就继续处理",
     "先修订规则已明确的服务信息；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "宣传版本、服务反馈与有效规则",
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
    "text": "核实准确性和可用性，不以发放数量替代服务效果，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修订规则已明确的服务信息；余下部分定好承办人和完成时限",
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
   "line": "justice",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "justice",
  "ownerLine": "justice",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：宣传数量未反映公众能否获得准确办事与救济信息。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "宣传版本、服务反馈与有效规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "tech.FN.trademark",
  "title": "商标服务申请凭证：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "商标服务申请凭证：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：企业申请跨境品牌保护时提交国内授权，但商品类别和适用期间不一致。这周还得说明情况，你准备怎么办？\n依据：注册证明、授权范围、涉外申请记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清授权和适用规则，按权限转商标审查或涉外服务环节，如实说明还没弄清的地方",
     "先核对明确在授权范围内的商品；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "注册证明、授权范围、涉外申请记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "商标服务申请凭证：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：企业申请跨境品牌保护时提交国内授权，但商品类别和适用期间不一致。这周还得说明情况，你准备怎么办？\n依据：注册证明、授权范围、涉外申请记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清授权和适用规则，按权限转商标审查或涉外服务环节，如实说明还没弄清的地方",
     "先核对明确在授权范围内的商品；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "注册证明、授权范围、涉外申请记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域知识产权协作窗口：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：企业申请跨境品牌保护时提交国内授权，但商品类别和适用期间不一致。这周还得说明情况，你准备怎么办？\n依据：注册证明、授权范围、涉外申请记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清授权和适用规则，按权限转商标审查或涉外服务环节，如实说明还没弄清的地方",
     "先核对明确在授权范围内的商品；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "注册证明、授权范围、涉外申请记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国商标审查与涉外知识产权协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：企业申请跨境品牌保护时提交国内授权，但商品类别和适用期间不一致。这周还得说明情况，你准备怎么办？\n依据：注册证明、授权范围、涉外申请记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清授权和适用规则，按权限转商标审查或涉外服务环节，如实说明还没弄清的地方",
     "先核对明确在授权范围内的商品；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "注册证明、授权范围、涉外申请记录",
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
    "text": "核清授权和适用规则，按权限转商标审查或涉外服务环节，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对明确在授权范围内的商品；剩余事项排好先后，责任落到具体的人",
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
   "line": "tech",
   "functionKey": "tech.trademark",
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：企业申请跨境品牌保护时提交国内授权，但商品类别和适用期间不一致。这周还得说明情况，你准备怎么办？",
   "basis": "注册证明、授权范围、涉外申请记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.FN.immigration",
  "title": "出入境证件补件服务：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "出入境证件补件服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：电子受理记录已到另一地，窗口仍要求申请人携带原件重来。你准备怎么向对方说明情况？\n依据：受理回执、原件核验记录、材料互认目录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按权限确认互认或补证事项，由有权机构办理证件，反馈具体缺件，回头问问是否真的解决",
     "先回复可用已核材料办理的申请；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理回执、原件核验记录、材料互认目录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "出入境证件补件服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：电子受理记录已到另一地，窗口仍要求申请人携带原件重来。你准备怎么向对方说明情况？\n依据：受理回执、原件核验记录、材料互认目录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按权限确认互认或补证事项，由有权机构办理证件，反馈具体缺件，回头问问是否真的解决",
     "先回复可用已核材料办理的申请；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理回执、原件核验记录、材料互认目录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域出入境材料核验协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：电子受理记录已到另一地，窗口仍要求申请人携带原件重来。你准备怎么向对方说明情况？\n依据：受理回执、原件核验记录、材料互认目录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按权限确认互认或补证事项，由有权机构办理证件，反馈具体缺件，回头问问是否真的解决",
     "先回复可用已核材料办理的申请；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理回执、原件核验记录、材料互认目录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国移民服务与出入境证件规则复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：电子受理记录已到另一地，窗口仍要求申请人携带原件重来。你准备怎么向对方说明情况？\n依据：受理回执、原件核验记录、材料互认目录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按权限确认互认或补证事项，由有权机构办理证件，反馈具体缺件，回头问问是否真的解决",
     "先回复可用已核材料办理的申请；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理回执、原件核验记录、材料互认目录",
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
    "text": "按权限确认互认或补证事项，由有权机构办理证件，反馈具体缺件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复可用已核材料办理的申请；剩余事项排好先后，责任落到具体的人",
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
   "line": "pub",
   "functionKey": "pub.immigration",
   "kind": 2,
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
  ],
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：电子受理记录已到另一地，窗口仍要求申请人携带原件重来。你准备怎么向对方说明情况？",
   "basis": "受理回执、原件核验记录、材料互认目录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "mca.FN.divisions",
  "title": "地名编码和公共服务地址：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "地名编码和公共服务地址：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：使用新地名的地址已加入地名库，医疗和邮递目录仍按旧编码识别。工作卡在这里，等你拿主意。\n依据：地名批准件、历史映射、公共服务接口回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核准生效日期与映射关系，协调并行查询以保障服务连续，把双方分歧说清楚",
     "先修复地名已生效且地址无争议的服务项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "地名批准件、历史映射、公共服务接口回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "地名编码和公共服务地址：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：使用新地名的地址已加入地名库，医疗和邮递目录仍按旧编码识别。工作卡在这里，等你拿主意。\n依据：地名批准件、历史映射、公共服务接口回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核准生效日期与映射关系，协调并行查询以保障服务连续，把双方分歧说清楚",
     "先修复地名已生效且地址无争议的服务项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "地名批准件、历史映射、公共服务接口回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域行政区划地名衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：使用新地名的地址已加入地名库，医疗和邮递目录仍按旧编码识别。工作卡在这里，等你拿主意。\n依据：地名批准件、历史映射、公共服务接口回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核准生效日期与映射关系，协调并行查询以保障服务连续，把双方分歧说清楚",
     "先修复地名已生效且地址无争议的服务项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "地名批准件、历史映射、公共服务接口回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国地名信息与区划服务规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：使用新地名的地址已加入地名库，医疗和邮递目录仍按旧编码识别。工作卡在这里，等你拿主意。\n依据：地名批准件、历史映射、公共服务接口回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核准生效日期与映射关系，协调并行查询以保障服务连续，把双方分歧说清楚",
     "先修复地名已生效且地址无争议的服务项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "地名批准件、历史映射、公共服务接口回执",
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
    "text": "核准生效日期与映射关系，协调并行查询以保障服务连续，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修复地名已生效且地址无争议的服务项；余下部分定好承办人和完成时限",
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
   "line": "mca",
   "functionKey": "mca.divisions",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mca",
  "ownerLine": "mca",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：使用新地名的地址已加入地名库，医疗和邮递目录仍按旧编码识别。工作卡在这里，等你拿主意。",
   "basis": "地名批准件、历史映射、公共服务接口回执。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "mca.FN.veterans-continuity",
  "title": "退役人员服务衔接：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "退役人员服务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交表把安置接收当作职业服务已经交付，部分军休人员仍无接收服务点。工作卡在这里，等你拿主意。\n依据：移交签收、服务计划、本人反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分列安置、军休保障和实际职业服务，与有权单位确认接收责任，把双方分歧说清楚",
     "先续接接收条件已确认的服务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "移交签收、服务计划、本人反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "退役人员服务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交表把安置接收当作职业服务已经交付，部分军休人员仍无接收服务点。工作卡在这里，等你拿主意。\n依据：移交签收、服务计划、本人反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分列安置、军休保障和实际职业服务，与有权单位确认接收责任，把双方分歧说清楚",
     "先续接接收条件已确认的服务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "移交签收、服务计划、本人反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域退役军人就业和军休服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交表把安置接收当作职业服务已经交付，部分军休人员仍无接收服务点。工作卡在这里，等你拿主意。\n依据：移交签收、服务计划、本人反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分列安置、军休保障和实际职业服务，与有权单位确认接收责任，把双方分歧说清楚",
     "先续接接收条件已确认的服务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "移交签收、服务计划、本人反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国退役人员权益保障与服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交表把安置接收当作职业服务已经交付，部分军休人员仍无接收服务点。工作卡在这里，等你拿主意。\n依据：移交签收、服务计划、本人反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分列安置、军休保障和实际职业服务，与有权单位确认接收责任，把双方分歧说清楚",
     "先续接接收条件已确认的服务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "移交签收、服务计划、本人反馈",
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
    "text": "分列安置、军休保障和实际职业服务，与有权单位确认接收责任，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接接收条件已确认的服务；剩下的分期推进，每期定死时限",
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
   "line": "mca",
   "functionKey": "mca.veterans-continuity",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mca",
  "ownerLine": "mca",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：移交表把安置接收当作职业服务已经交付，部分军休人员仍无接收服务点。工作卡在这里，等你拿主意。",
   "basis": "移交签收、服务计划、本人反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "agri.FN.crop-production",
  "title": "粮食生产季农技排期：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "粮食生产季农技排期：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：生产安排按统一播期预约社会化服务，早播地块和晚熟品种的实际时间冲突。人手只够做一部分，你打算怎么安排？\n依据：品种农时计划、耕作记录、服务排期。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按分片需求调整服务顺序，留出后续复查和补种协调窗口，再安排剩下的工作",
     "先保障农时已确认且服务条件具备的区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "品种农时计划、耕作记录、服务排期",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "粮食生产季农技排期：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：生产安排按统一播期预约社会化服务，早播地块和晚熟品种的实际时间冲突。人手只够做一部分，你打算怎么安排？\n依据：品种农时计划、耕作记录、服务排期。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按分片需求调整服务顺序，留出后续复查和补种协调窗口，再安排剩下的工作",
     "先保障农时已确认且服务条件具备的区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "品种农时计划、耕作记录、服务排期",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域种植业生产服务协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：生产安排按统一播期预约社会化服务，早播地块和晚熟品种的实际时间冲突。人手只够做一部分，你打算怎么安排？\n依据：品种农时计划、耕作记录、服务排期。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按分片需求调整服务顺序，留出后续复查和补种协调窗口，再安排剩下的工作",
     "先保障农时已确认且服务条件具备的区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "品种农时计划、耕作记录、服务排期",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国种植业生产服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：生产安排按统一播期预约社会化服务，早播地块和晚熟品种的实际时间冲突。人手只够做一部分，你打算怎么安排？\n依据：品种农时计划、耕作记录、服务排期。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按分片需求调整服务顺序，留出后续复查和补种协调窗口，再安排剩下的工作",
     "先保障农时已确认且服务条件具备的区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "品种农时计划、耕作记录、服务排期",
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
    "text": "按分片需求调整服务顺序，留出后续复查和补种协调窗口，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障农时已确认且服务条件具备的区域；余下部分定好承办人和完成时限",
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
   "line": "agri",
   "functionKey": "agri.crop-production",
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "agri",
  "ownerLine": "agri",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：生产安排按统一播期预约社会化服务，早播地块和晚熟品种的实际时间冲突。人手只够做一部分，你打算怎么安排？",
   "basis": "品种农时计划、耕作记录、服务排期。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "transport.FN.integration",
  "title": "货运换装窗口协调：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "货运换装窗口协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转运平台把铁路到达时刻记为可立即提货，车辆和港口排班因此连续错位。工作卡在这里，等你拿主意。\n依据：车船排程、换装能力、场站服务协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际换装条件重编接续计划，由各运输主管环节确认运行权限，把双方分歧说清楚",
     "先对齐无需改造即可执行的接续时窗；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "车船排程、换装能力、场站服务协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "货运换装窗口协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转运平台把铁路到达时刻记为可立即提货，车辆和港口排班因此连续错位。工作卡在这里，等你拿主意。\n依据：车船排程、换装能力、场站服务协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按实际换装条件重编接续计划，由各运输主管环节确认运行权限，把双方分歧说清楚",
     "先对齐无需改造即可执行的接续时窗；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "车船排程、换装能力、场站服务协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域综合运输接驳规划：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转运平台把铁路到达时刻记为可立即提货，车辆和港口排班因此连续错位。工作卡在这里，等你拿主意。\n依据：车船排程、换装能力、场站服务协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按实际换装条件重编接续计划，由各运输主管环节确认运行权限，把双方分歧说清楚",
     "先对齐无需改造即可执行的接续时窗；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "车船排程、换装能力、场站服务协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国多式联运政策衔接评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转运平台把铁路到达时刻记为可立即提货，车辆和港口排班因此连续错位。工作卡在这里，等你拿主意。\n依据：车船排程、换装能力、场站服务协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按实际换装条件重编接续计划，由各运输主管环节确认运行权限，把双方分歧说清楚",
     "先对齐无需改造即可执行的接续时窗；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "车船排程、换装能力、场站服务协议",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按实际换装条件重编接续计划，由各运输主管环节确认运行权限，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对齐无需改造即可执行的接续时窗；没办完的列张清单，写明谁接手、何时交",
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
   "line": "transport",
   "functionKey": "transport.integration",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：转运平台把铁路到达时刻记为可立即提货，车辆和港口排班因此连续错位。工作卡在这里，等你拿主意。",
   "basis": "车船排程、换装能力、场站服务协议。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "tax.FN.large-business",
  "title": "集团涉税业务分工：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "集团涉税业务分工：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：集团资料把关联企业的同一收入重复列入两份风险自查，属地意见没有交叉核对。工作卡在这里，等你拿主意。\n依据：申报范围、交易及关联关系记录、属地书面意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "协调主管机关核对收入归属，以依法可核的申报和合同为依据，把双方分歧说清楚",
     "先核对原始记录完整且管辖一致的项目；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报范围、交易及关联关系记录、属地书面意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "集团涉税业务分工：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：集团资料把关联企业的同一收入重复列入两份风险自查，属地意见没有交叉核对。工作卡在这里，等你拿主意。\n依据：申报范围、交易及关联关系记录、属地书面意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "协调主管机关核对收入归属，以依法可核的申报和合同为依据，把双方分歧说清楚",
     "先核对原始记录完整且管辖一致的项目；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报范围、交易及关联关系记录、属地书面意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域大企业税收管理衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：集团资料把关联企业的同一收入重复列入两份风险自查，属地意见没有交叉核对。工作卡在这里，等你拿主意。\n依据：申报范围、交易及关联关系记录、属地书面意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "协调主管机关核对收入归属，以依法可核的申报和合同为依据，把双方分歧说清楚",
     "先核对原始记录完整且管辖一致的项目；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报范围、交易及关联关系记录、属地书面意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国大企业集团征管协作评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：集团资料把关联企业的同一收入重复列入两份风险自查，属地意见没有交叉核对。工作卡在这里，等你拿主意。\n依据：申报范围、交易及关联关系记录、属地书面意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "协调主管机关核对收入归属，以依法可核的申报和合同为依据，把双方分歧说清楚",
     "先核对原始记录完整且管辖一致的项目；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报范围、交易及关联关系记录、属地书面意见",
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
    "text": "协调主管机关核对收入归属，以依法可核的申报和合同为依据，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对原始记录完整且管辖一致的项目；没办完的列张清单，写明谁接手、何时交",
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
   "functionKey": "tax.large-business",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：集团资料把关联企业的同一收入重复列入两份风险自查，属地意见没有交叉核对。工作卡在这里，等你拿主意。",
   "basis": "申报范围、交易及关联关系记录、属地书面意见。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "united.FN.religious-exchange",
  "title": "省域宗教团体院校交流衔接：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "province": {
    "title": "省域宗教团体院校交流衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交流邀请名单与团体内部同意人数不一致，服务承诺没有有效联系人确认。工作卡在这里，等你拿主意。\n依据：组织同意记录、活动授权范围、接待协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "尊重自愿和合法活动，按授权核对交流服务条件，外事程序交有权环节，把双方分歧说清楚",
     "先协调条件明确的公开交流服务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "组织同意记录、活动授权范围、接待协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国宗教团体教育与外事服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交流邀请名单与团体内部同意人数不一致，服务承诺没有有效联系人确认。工作卡在这里，等你拿主意。\n依据：组织同意记录、活动授权范围、接待协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "尊重自愿和合法活动，按授权核对交流服务条件，外事程序交有权环节，把双方分歧说清楚",
     "先协调条件明确的公开交流服务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "组织同意记录、活动授权范围、接待协议",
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
    "text": "尊重自愿和合法活动，按授权核对交流服务条件，外事程序交有权环节，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调条件明确的公开交流服务；余项立台账，逐项写明责任人和节点",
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
   "line": "united",
   "functionKey": "united.religious-exchange",
   "kind": 3,
   "internal": false
  },
  "slots": {},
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：交流邀请名单与团体内部同意人数不一致，服务承诺没有有效联系人确认。工作卡在这里，等你拿主意。",
   "basis": "组织同意记录、活动授权范围、接待协议。",
   "rule": "地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.FN.hotline-service",
  "title": "政务热线工单办理：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "政务热线工单办理：说法对不上",
    "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：{place}便民服务中心说材料齐了当场能办，热线答复却要求先回村开证明，两边各执一套口径。这周就要答复，你准备怎么办？\n依据：热线工单台账、答复录音与回访记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核对工单流转与实际办理环节，把办结口径统一到有权办理的单位",
     "先回访答复口径已经一致的工单；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "热线工单台账、答复录音与回访记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "town"
  ],
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核对工单流转与实际办理环节，把办结口径统一到有权办理的单位",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访答复口径已经一致的工单；剩下的分期推进，每期定死时限",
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
   "line": "gov",
   "functionKey": "gov.hotline-service",
   "kind": 0,
   "internal": false
  },
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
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
  ],
  "facts": {
   "issue": "镇内有关办、中心和县级主责部门送来的两份资料对不上：{place}便民服务中心说材料齐了当场能办，热线答复却要求先回村开证明，两边各执一套口径。这周就要答复，你准备怎么办？",
   "basis": "热线工单台账、答复录音与回访记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "case.care",
  "title": "困难老人照护衔接：照护名单没有扣除迁出对象",
  "bandScenes": {
   "county": {
    "title": "困难老人照护衔接：照护名单没有扣除迁出对象",
    "body": "本机关收到这一独立业务事项。照护名单没有扣除迁出对象。本节点的核验材料为身份、居住变动和服务授权。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依政策核清资格与当前服务责任，形成告知及衔接清单",
     "先安排资格与责任齐备对象，其余保留临时联系；剩余事项继续保留在余项清单",
     "保存身份、居住变动和服务授权及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改身份、居住变动和服务授权中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "困难老人照护衔接：照护名单没有扣除迁出对象",
    "body": "本机关收到这一独立业务事项。照护名单没有扣除迁出对象。本节点的核验材料为身份、居住变动和服务授权。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依政策核清资格与当前服务责任，形成告知及衔接清单",
     "先安排资格与责任齐备对象，其余保留临时联系；剩余事项继续保留在余项清单",
     "保存身份、居住变动和服务授权及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改身份、居住变动和服务授权中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域困难老人照护保障：照护名单没有扣除迁出对象",
    "body": "本机关收到这一独立业务事项。照护名单没有扣除迁出对象。本节点的核验材料为身份、居住变动和服务授权。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依政策核清资格与当前服务责任，形成告知及衔接清单",
     "先安排资格与责任齐备对象，其余保留临时联系；剩余事项继续保留在余项清单",
     "保存身份、居住变动和服务授权及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改身份、居住变动和服务授权中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "养老照护衔接制度评估：照护名单没有扣除迁出对象",
    "body": "本机关收到这一独立业务事项。照护名单没有扣除迁出对象。本节点的核验材料为身份、居住变动和服务授权。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依政策核清资格与当前服务责任，形成告知及衔接清单",
     "先安排资格与责任齐备对象，其余保留临时联系；剩余事项继续保留在余项清单",
     "保存身份、居住变动和服务授权及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改身份、居住变动和服务授权中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依政策核清资格与当前服务责任，形成告知及衔接清单",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排资格与责任齐备对象，其余保留临时联系；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存身份、居住变动和服务授权及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改身份、居住变动和服务授权中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "care",
  "coreKey": "case.care",
  "crossMonthRoot": true,
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mca",
  "ownerLine": "mca",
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
  ],
  "facts": {
   "issue": "本机关收到这一独立业务事项。照护名单没有扣除迁出对象。本节点的核验材料为身份、居住变动和服务授权。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "case.handoff",
  "title": "服务迁移衔接：服务迁移清单没有线上预约入口",
  "bandScenes": {
   "county": {
    "title": "服务迁移衔接：服务迁移清单没有线上预约入口",
    "body": "本机关收到这一独立业务事项。服务迁移清单没有线上预约入口。本节点的核验材料为渠道版本、预约记录与签收责任。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清全渠道迁移并落实告知和补约",
     "先迁移有完整告知渠道，其余保留原办理；剩余事项继续保留在余项清单",
     "保存渠道版本、预约记录与签收责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改渠道版本、预约记录与签收责任中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "服务迁移衔接：服务迁移清单没有线上预约入口",
    "body": "本机关收到这一独立业务事项。服务迁移清单没有线上预约入口。本节点的核验材料为渠道版本、预约记录与签收责任。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清全渠道迁移并落实告知和补约",
     "先迁移有完整告知渠道，其余保留原办理；剩余事项继续保留在余项清单",
     "保存渠道版本、预约记录与签收责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改渠道版本、预约记录与签收责任中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政务服务迁移复核：服务迁移清单没有线上预约入口",
    "body": "本机关收到这一独立业务事项。服务迁移清单没有线上预约入口。本节点的核验材料为渠道版本、预约记录与签收责任。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清全渠道迁移并落实告知和补约",
     "先迁移有完整告知渠道，其余保留原办理；剩余事项继续保留在余项清单",
     "保存渠道版本、预约记录与签收责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改渠道版本、预约记录与签收责任中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省政务服务接口衔接：服务迁移清单没有线上预约入口",
    "body": "本机关收到这一独立业务事项。服务迁移清单没有线上预约入口。本节点的核验材料为渠道版本、预约记录与签收责任。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清全渠道迁移并落实告知和补约",
     "先迁移有完整告知渠道，其余保留原办理；剩余事项继续保留在余项清单",
     "保存渠道版本、预约记录与签收责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改渠道版本、预约记录与签收责任中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "核清全渠道迁移并落实告知和补约",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先迁移有完整告知渠道，其余保留原办理；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存渠道版本、预约记录与签收责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改渠道版本、预约记录与签收责任中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "handoff",
  "coreKey": "case.handoff",
  "crossMonthRoot": true,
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
  ],
  "facts": {
   "issue": "本机关收到这一独立业务事项。服务迁移清单没有线上预约入口。本节点的核验材料为渠道版本、预约记录与签收责任。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "case.coordination",
  "title": "政法服务衔接：协作流程把业务协调当作个案结论",
  "bandScenes": {
   "county": {
    "title": "政法服务衔接：协作流程把业务协调当作个案结论",
    "body": "本机关收到这一独立业务事项。协作流程把业务协调当作个案结论。本节点的核验材料为职责清单、协作协议与法定程序。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "纠正替代实体决定条款，明确各机关法定办理与协调边界",
     "先衔接程序明确事项，争议条款提交研究；剩余事项继续保留在余项清单",
     "保存职责清单、协作协议与法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责清单、协作协议与法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政法服务衔接：协作流程把业务协调当作个案结论",
    "body": "本机关收到这一独立业务事项。协作流程把业务协调当作个案结论。本节点的核验材料为职责清单、协作协议与法定程序。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "纠正替代实体决定条款，明确各机关法定办理与协调边界",
     "先衔接程序明确事项，争议条款提交研究；剩余事项继续保留在余项清单",
     "保存职责清单、协作协议与法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责清单、协作协议与法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政法服务协作：协作流程把业务协调当作个案结论",
    "body": "本机关收到这一独立业务事项。协作流程把业务协调当作个案结论。本节点的核验材料为职责清单、协作协议与法定程序。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "纠正替代实体决定条款，明确各机关法定办理与协调边界",
     "先衔接程序明确事项，争议条款提交研究；剩余事项继续保留在余项清单",
     "保存职责清单、协作协议与法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责清单、协作协议与法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省政法服务衔接评估：协作流程把业务协调当作个案结论",
    "body": "本机关收到这一独立业务事项。协作流程把业务协调当作个案结论。本节点的核验材料为职责清单、协作协议与法定程序。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "纠正替代实体决定条款，明确各机关法定办理与协调边界",
     "先衔接程序明确事项，争议条款提交研究；剩余事项继续保留在余项清单",
     "保存职责清单、协作协议与法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责清单、协作协议与法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "纠正替代实体决定条款，明确各机关法定办理与协调边界",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接程序明确事项，争议条款提交研究；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存职责清单、协作协议与法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改职责清单、协作协议与法定程序中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "coordination",
  "coreKey": "case.coordination",
  "crossMonthRoot": true,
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
  ],
  "facts": {
   "issue": "本机关收到这一独立业务事项。协作流程把业务协调当作个案结论。本节点的核验材料为职责清单、协作协议与法定程序。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "basis": "",
   "rule": "",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "dev.F4.7.0",
  "line": "dev",
  "ownerLine": "dev",
  "title": "定价成本监审：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "定价成本监审：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：成本监审把与定价服务无关的费用计入定价成本。这周就要答复，你准备怎么办？\n依据：费用凭证、服务边界与监审规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无关费用，按监审口径核定成本",
     "先核清凭证与服务对应完整的费用；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "定价成本监审：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：成本监审把与定价服务无关的费用计入定价成本。这周就要答复，你准备怎么办？\n依据：费用凭证、服务边界与监审规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无关费用，按监审口径核定成本",
     "先核清凭证与服务对应完整的费用；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域定价成本监审复核：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：成本监审把与定价服务无关的费用计入定价成本。这周就要答复，你准备怎么办？\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无关费用，按监审口径核定成本",
     "先核清凭证与服务对应完整的费用；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国定价成本监审规则：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：成本监审把与定价服务无关的费用计入定价成本。这周就要答复，你准备怎么办？\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无关费用，按监审口径核定成本",
     "先核清凭证与服务对应完整的费用；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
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
    "text": "剔除无关费用，按监审口径核定成本",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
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
   "line": "dev",
   "index": 7,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：成本监审把与定价服务无关的费用计入定价成本。这周就要答复，你准备怎么办？",
   "basis": "费用凭证、服务边界与监审规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "dev.F4.7.1",
  "line": "dev",
  "ownerLine": "dev",
  "title": "定价成本监审：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "定价成本监审：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成本监审把与定价服务无关的费用计入定价成本。人手只够做一部分，你打算怎么安排？\n依据：费用凭证、服务边界与监审规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，再安排剩下的工作",
     "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "定价成本监审：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成本监审把与定价服务无关的费用计入定价成本。人手只够做一部分，你打算怎么安排？\n依据：费用凭证、服务边界与监审规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，再安排剩下的工作",
     "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域定价成本监审复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成本监审把与定价服务无关的费用计入定价成本。人手只够做一部分，你打算怎么安排？\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，再安排剩下的工作",
     "先核清凭证与服务对应完整的费用；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国定价成本监审规则：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成本监审把与定价服务无关的费用计入定价成本。人手只够做一部分，你打算怎么安排？\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，再安排剩下的工作",
     "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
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
    "text": "剔除无关费用，按监审口径核定成本，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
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
   "line": "dev",
   "index": 7,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：成本监审把与定价服务无关的费用计入定价成本。人手只够做一部分，你打算怎么安排？",
   "basis": "费用凭证、服务边界与监审规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "dev.F4.7.3",
  "line": "dev",
  "ownerLine": "dev",
  "title": "定价成本监审：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "定价成本监审：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成本监审把与定价服务无关的费用计入定价成本。工作卡在这里，等你拿主意。\n依据：费用凭证、服务边界与监审规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，把双方分歧说清楚",
     "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "定价成本监审：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成本监审把与定价服务无关的费用计入定价成本。工作卡在这里，等你拿主意。\n依据：费用凭证、服务边界与监审规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，把双方分歧说清楚",
     "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域定价成本监审复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成本监审把与定价服务无关的费用计入定价成本。工作卡在这里，等你拿主意。\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，把双方分歧说清楚",
     "先核清凭证与服务对应完整的费用；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国定价成本监审规则：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成本监审把与定价服务无关的费用计入定价成本。工作卡在这里，等你拿主意。\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，把双方分歧说清楚",
     "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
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
    "text": "剔除无关费用，按监审口径核定成本，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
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
   "index": 7,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": true,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：成本监审把与定价服务无关的费用计入定价成本。工作卡在这里，等你拿主意。",
   "basis": "费用凭证、服务边界与监审规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "dev.F4.7.4",
  "line": "dev",
  "ownerLine": "dev",
  "title": "定价成本监审：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "定价成本监审：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成本监审把与定价服务无关的费用计入定价成本。这周还得说明情况，你准备怎么办？\n依据：费用凭证、服务边界与监审规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，如实说明还没弄清的地方",
     "先核清凭证与服务对应完整的费用；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "定价成本监审：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成本监审把与定价服务无关的费用计入定价成本。这周还得说明情况，你准备怎么办？\n依据：费用凭证、服务边界与监审规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，如实说明还没弄清的地方",
     "先核清凭证与服务对应完整的费用；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域定价成本监审复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成本监审把与定价服务无关的费用计入定价成本。这周还得说明情况，你准备怎么办？\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，如实说明还没弄清的地方",
     "先核清凭证与服务对应完整的费用；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国定价成本监审规则：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成本监审把与定价服务无关的费用计入定价成本。这周还得说明情况，你准备怎么办？\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，如实说明还没弄清的地方",
     "先核清凭证与服务对应完整的费用；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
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
    "text": "剔除无关费用，按监审口径核定成本，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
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
   "line": "dev",
   "index": 7,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：成本监审把与定价服务无关的费用计入定价成本。这周还得说明情况，你准备怎么办？",
   "basis": "费用凭证、服务边界与监审规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "dev.F4.7.5",
  "line": "dev",
  "ownerLine": "dev",
  "title": "定价成本监审：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "定价成本监审：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：成本监审把与定价服务无关的费用计入定价成本。有人建议先算完成、以后再补，你会怎么选？\n依据：费用凭证、服务边界与监审规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，没做完就继续处理",
     "先核清凭证与服务对应完整的费用；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "定价成本监审：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：成本监审把与定价服务无关的费用计入定价成本。有人建议先算完成、以后再补，你会怎么选？\n依据：费用凭证、服务边界与监审规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，没做完就继续处理",
     "先核清凭证与服务对应完整的费用；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域定价成本监审复核：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：成本监审把与定价服务无关的费用计入定价成本。有人建议先算完成、以后再补，你会怎么选？\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，没做完就继续处理",
     "先核清凭证与服务对应完整的费用；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国定价成本监审规则：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：成本监审把与定价服务无关的费用计入定价成本。有人建议先算完成、以后再补，你会怎么选？\n依据：费用凭证、服务边界与监审规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无关费用，按监审口径核定成本，没做完就继续处理",
     "先核清凭证与服务对应完整的费用；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "费用凭证、服务边界与监审规则",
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
    "text": "剔除无关费用，按监审口径核定成本，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清凭证与服务对应完整的费用；余下部分定好承办人和完成时限",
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
   "line": "dev",
   "index": 7,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：成本监审把与定价服务无关的费用计入定价成本。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "费用凭证、服务边界与监审规则。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.F4.6.0",
  "line": "gov",
  "ownerLine": "gov",
  "title": "政务服务进驻核验：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "政务服务进驻核验：说法对不上",
    "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周就要答复，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度",
     "先公开已实际运行的进驻事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "政务服务进驻核验：说法对不上",
    "body": "本级主管部门送来的两份资料对不上：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周就要答复，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度",
     "先公开已实际运行的进驻事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政务服务进驻核验：说法对不上",
    "body": "本级主管部门及相关县级政府送来的两份资料对不上：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周就要答复，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度",
     "先公开已实际运行的进驻事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政务服务进驻评估：说法对不上",
    "body": "相关市级政府及本级主管部门送来的两份资料对不上：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周就要答复，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度",
     "先公开已实际运行的进驻事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政务服务标准衔接：说法对不上",
    "body": "相关省级政府及中央有关部门送来的两份资料对不上：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周就要答复，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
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
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核清实际进驻与承接责任，按清单公开真实进度",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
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
   "line": "gov",
   "index": 6,
   "kind": 0,
   "internal": false
  },
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "镇内有关办、中心和县级主责部门送来的两份资料对不上：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周就要答复，你准备怎么办？",
   "basis": "进驻清单、窗口开设记录与叫号数据。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.F4.6.1",
  "line": "gov",
  "ownerLine": "gov",
  "title": "政务服务进驻核验：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "政务服务进驻核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。人手只够做一部分，你打算怎么安排？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，再安排剩下的工作",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "政务服务进驻核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。人手只够做一部分，你打算怎么安排？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，再安排剩下的工作",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政务服务进驻核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。人手只够做一部分，你打算怎么安排？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，再安排剩下的工作",
     "先公开已实际运行的进驻事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政务服务进驻评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。人手只够做一部分，你打算怎么安排？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，再安排剩下的工作",
     "先公开已实际运行的进驻事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政务服务标准衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。人手只够做一部分，你打算怎么安排？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，再安排剩下的工作",
     "先公开已实际运行的进驻事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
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
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核清实际进驻与承接责任，按清单公开真实进度，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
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
   "line": "gov",
   "index": 6,
   "kind": 1,
   "internal": false
  },
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。人手只够做一部分，你打算怎么安排？",
   "basis": "进驻清单、窗口开设记录与叫号数据。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.F4.6.2",
  "line": "gov",
  "ownerLine": "gov",
  "title": "政务服务进驻核验：事情还没解决",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "政务服务进驻核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。你准备怎么向对方说明情况？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，回头问问是否真的解决",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "政务服务进驻核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。你准备怎么向对方说明情况？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，回头问问是否真的解决",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政务服务进驻核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。你准备怎么向对方说明情况？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，回头问问是否真的解决",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域政务服务进驻评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。你准备怎么向对方说明情况？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，回头问问是否真的解决",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国政务服务标准衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。你准备怎么向对方说明情况？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，回头问问是否真的解决",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "town",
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
    "text": "核清实际进驻与承接责任，按清单公开真实进度，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公开已实际运行的进驻事项；没办完的列张清单，写明谁接手、何时交",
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
   "line": "gov",
   "index": 6,
   "kind": 2,
   "internal": false
  },
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。你准备怎么向对方说明情况？",
   "basis": "进驻清单、窗口开设记录与叫号数据。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.F4.6.3",
  "line": "gov",
  "ownerLine": "gov",
  "title": "政务服务进驻核验：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "政务服务进驻核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。工作卡在这里，等你拿主意。\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，把双方分歧说清楚",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "政务服务进驻核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。工作卡在这里，等你拿主意。\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，把双方分歧说清楚",
     "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政务服务进驻核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。工作卡在这里，等你拿主意。\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，把双方分歧说清楚",
     "先公开已实际运行的进驻事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域政务服务进驻评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。工作卡在这里，等你拿主意。\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，把双方分歧说清楚",
     "先公开已实际运行的进驻事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国政务服务标准衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。工作卡在这里，等你拿主意。\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，把双方分歧说清楚",
     "先公开已实际运行的进驻事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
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
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核清实际进驻与承接责任，按清单公开真实进度，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公开已实际运行的进驻事项；未完成部分约好交接时间和经办人",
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
   "line": "gov",
   "index": 6,
   "kind": 3,
   "internal": false
  },
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": true,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。工作卡在这里，等你拿主意。",
   "basis": "进驻清单、窗口开设记录与叫号数据。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.F4.6.4",
  "line": "gov",
  "ownerLine": "gov",
  "title": "政务服务进驻核验：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "政务服务进驻核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周还得说明情况，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，如实说明还没弄清的地方",
     "先公开已实际运行的进驻事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "政务服务进驻核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周还得说明情况，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，如实说明还没弄清的地方",
     "先公开已实际运行的进驻事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政务服务进驻核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周还得说明情况，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，如实说明还没弄清的地方",
     "先公开已实际运行的进驻事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域政务服务进驻评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周还得说明情况，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，如实说明还没弄清的地方",
     "先公开已实际运行的进驻事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国政务服务标准衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周还得说明情况，你准备怎么办？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，如实说明还没弄清的地方",
     "先公开已实际运行的进驻事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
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
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核清实际进驻与承接责任，按清单公开真实进度，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公开已实际运行的进驻事项；没办完的列张清单，写明谁接手、何时交",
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
   "line": "gov",
   "index": 6,
   "kind": 4,
   "internal": false
  },
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。这周还得说明情况，你准备怎么办？",
   "basis": "进驻清单、窗口开设记录与叫号数据。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "gov.F4.6.5",
  "line": "gov",
  "ownerLine": "gov",
  "title": "政务服务进驻核验：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "政务服务进驻核验：现在能算办完吗",
    "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。有人建议先算完成、以后再补，你会怎么选？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，没做完就继续处理",
     "先公开已实际运行的进驻事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "政务服务进驻核验：现在能算办完吗",
    "body": "本级主管部门说事情已经办完，你却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。有人建议先算完成、以后再补，你会怎么选？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，没做完就继续处理",
     "先公开已实际运行的进驻事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政务服务进驻核验：现在能算办完吗",
    "body": "本级主管部门及相关县级政府说事情已经办完，你却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。有人建议先算完成、以后再补，你会怎么选？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，没做完就继续处理",
     "先公开已实际运行的进驻事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域政务服务进驻评估：现在能算办完吗",
    "body": "相关市级政府及本级主管部门说事情已经办完，你却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。有人建议先算完成、以后再补，你会怎么选？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，没做完就继续处理",
     "先公开已实际运行的进驻事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国政务服务标准衔接：现在能算办完吗",
    "body": "相关省级政府及中央有关部门说事情已经办完，你却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。有人建议先算完成、以后再补，你会怎么选？\n依据：进驻清单、窗口开设记录与叫号数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清实际进驻与承接责任，按清单公开真实进度，没做完就继续处理",
     "先公开已实际运行的进驻事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "进驻清单、窗口开设记录与叫号数据",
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
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核清实际进驻与承接责任，按清单公开真实进度，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公开已实际运行的进驻事项；余下部分定好承办人和完成时限",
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
   "line": "gov",
   "index": 6,
   "kind": 5,
   "internal": false
  },
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：{place}政务大厅挂着进驻名单，实际窗口还没开，事项仍回原单位办。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "进驻清单、窗口开设记录与叫号数据。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.8.0",
  "line": "pub",
  "ownerLine": "pub",
  "title": "户政窗口服务：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "户政窗口服务：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：窗口告知只讲材料清单，异地办理的实际时限未说明。这周就要答复，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限",
     "先优化咨询量最大的业务口径；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "户政窗口服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：窗口告知只讲材料清单，异地办理的实际时限未说明。这周就要答复，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限",
     "先优化咨询量最大的业务口径；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "户政窗口服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：窗口告知只讲材料清单，异地办理的实际时限未说明。这周就要答复，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限",
     "先优化咨询量最大的业务口径；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域户政服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：窗口告知只讲材料清单，异地办理的实际时限未说明。这周就要答复，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限",
     "先优化咨询量最大的业务口径；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国户政服务标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：窗口告知只讲材料清单，异地办理的实际时限未说明。这周就要答复，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限",
     "先优化咨询量最大的业务口径；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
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
    "text": "按服务标准核实告知与办结，公开真实时限",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先优化咨询量最大的业务口径；余项立台账，逐项写明责任人和节点",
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
   "index": 8,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：窗口告知只讲材料清单，异地办理的实际时限未说明。这周就要答复，你准备怎么办？",
   "basis": "办理记录、告知口径与办结时限。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.8.1",
  "line": "pub",
  "ownerLine": "pub",
  "title": "户政窗口服务：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "户政窗口服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。人手只够做一部分，你打算怎么安排？\n依据：办理记录、告知口径与办结时限。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，再安排剩下的工作",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "户政窗口服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。人手只够做一部分，你打算怎么安排？\n依据：办理记录、告知口径与办结时限。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，再安排剩下的工作",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "户政窗口服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。人手只够做一部分，你打算怎么安排？\n依据：办理记录、告知口径与办结时限。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，再安排剩下的工作",
     "先优化咨询量最大的业务口径；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域户政服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。人手只够做一部分，你打算怎么安排？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，再安排剩下的工作",
     "先优化咨询量最大的业务口径；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国户政服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。人手只够做一部分，你打算怎么安排？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，再安排剩下的工作",
     "先优化咨询量最大的业务口径；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "办理记录、告知口径与办结时限",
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
    "text": "按服务标准核实告知与办结，公开真实时限，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先优化咨询量最大的业务口径；余项立台账，逐项写明责任人和节点",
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
   "index": 8,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。人手只够做一部分，你打算怎么安排？",
   "basis": "办理记录、告知口径与办结时限。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.8.2",
  "line": "pub",
  "ownerLine": "pub",
  "title": "户政窗口服务：事情还没解决",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "户政窗口服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：窗口告知只讲材料清单，异地办理的实际时限未说明。你准备怎么向对方说明情况？\n依据：办理记录、告知口径与办结时限。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，回头问问是否真的解决",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "户政窗口服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：窗口告知只讲材料清单，异地办理的实际时限未说明。你准备怎么向对方说明情况？\n依据：办理记录、告知口径与办结时限。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，回头问问是否真的解决",
     "先优化咨询量最大的业务口径；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "户政窗口服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：窗口告知只讲材料清单，异地办理的实际时限未说明。你准备怎么向对方说明情况？\n依据：办理记录、告知口径与办结时限。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，回头问问是否真的解决",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域户政服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：窗口告知只讲材料清单，异地办理的实际时限未说明。你准备怎么向对方说明情况？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，回头问问是否真的解决",
     "先优化咨询量最大的业务口径；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国户政服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：窗口告知只讲材料清单，异地办理的实际时限未说明。你准备怎么向对方说明情况？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，回头问问是否真的解决",
     "先优化咨询量最大的业务口径；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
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
    "text": "按服务标准核实告知与办结，公开真实时限，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先优化咨询量最大的业务口径；余下部分定好承办人和完成时限",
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
   "line": "pub",
   "index": 8,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：窗口告知只讲材料清单，异地办理的实际时限未说明。你准备怎么向对方说明情况？",
   "basis": "办理记录、告知口径与办结时限。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.8.3",
  "line": "pub",
  "ownerLine": "pub",
  "title": "户政窗口服务：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "户政窗口服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：窗口告知只讲材料清单，异地办理的实际时限未说明。工作卡在这里，等你拿主意。\n依据：办理记录、告知口径与办结时限。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，把双方分歧说清楚",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "户政窗口服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：窗口告知只讲材料清单，异地办理的实际时限未说明。工作卡在这里，等你拿主意。\n依据：办理记录、告知口径与办结时限。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，把双方分歧说清楚",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "户政窗口服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：窗口告知只讲材料清单，异地办理的实际时限未说明。工作卡在这里，等你拿主意。\n依据：办理记录、告知口径与办结时限。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，把双方分歧说清楚",
     "先优化咨询量最大的业务口径；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域户政服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：窗口告知只讲材料清单，异地办理的实际时限未说明。工作卡在这里，等你拿主意。\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，把双方分歧说清楚",
     "先优化咨询量最大的业务口径；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国户政服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：窗口告知只讲材料清单，异地办理的实际时限未说明。工作卡在这里，等你拿主意。\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，把双方分歧说清楚",
     "先优化咨询量最大的业务口径；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "办理记录、告知口径与办结时限",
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
    "text": "按服务标准核实告知与办结，公开真实时限，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先优化咨询量最大的业务口径；余项立台账，逐项写明责任人和节点",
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
   "index": 8,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": true,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：窗口告知只讲材料清单，异地办理的实际时限未说明。工作卡在这里，等你拿主意。",
   "basis": "办理记录、告知口径与办结时限。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.8.4",
  "line": "pub",
  "ownerLine": "pub",
  "title": "户政窗口服务：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "户政窗口服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：窗口告知只讲材料清单，异地办理的实际时限未说明。这周还得说明情况，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，如实说明还没弄清的地方",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "户政窗口服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：窗口告知只讲材料清单，异地办理的实际时限未说明。这周还得说明情况，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，如实说明还没弄清的地方",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "户政窗口服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：窗口告知只讲材料清单，异地办理的实际时限未说明。这周还得说明情况，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，如实说明还没弄清的地方",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域户政服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：窗口告知只讲材料清单，异地办理的实际时限未说明。这周还得说明情况，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，如实说明还没弄清的地方",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国户政服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：窗口告知只讲材料清单，异地办理的实际时限未说明。这周还得说明情况，你准备怎么办？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，如实说明还没弄清的地方",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "办理记录、告知口径与办结时限",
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
    "text": "按服务标准核实告知与办结，公开真实时限，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先优化咨询量最大的业务口径；余下部分定好承办人和完成时限",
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
   "index": 8,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：窗口告知只讲材料清单，异地办理的实际时限未说明。这周还得说明情况，你准备怎么办？",
   "basis": "办理记录、告知口径与办结时限。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "pub.F4.8.5",
  "line": "pub",
  "ownerLine": "pub",
  "title": "户政窗口服务：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "户政窗口服务：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：办理记录、告知口径与办结时限。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，没做完就继续处理",
     "先优化咨询量最大的业务口径；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "户政窗口服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：办理记录、告知口径与办结时限。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，没做完就继续处理",
     "先优化咨询量最大的业务口径；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "户政窗口服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：办理记录、告知口径与办结时限。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，没做完就继续处理",
     "先优化咨询量最大的业务口径；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域户政服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，没做完就继续处理",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "办理记录、告知口径与办结时限",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国户政服务标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：办理记录、告知口径与办结时限。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务标准核实告知与办结，公开真实时限，没做完就继续处理",
     "先优化咨询量最大的业务口径；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "办理记录、告知口径与办结时限",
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
    "text": "按服务标准核实告知与办结，公开真实时限，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先优化咨询量最大的业务口径；余项立台账，逐项写明责任人和节点",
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
   "index": 8,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：窗口告知只讲材料清单，异地办理的实际时限未说明。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "办理记录、告知口径与办结时限。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "health.F4.14.0",
  "line": "health",
  "ownerLine": "health",
  "title": "心理健康服务：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "心理健康服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：心理热线只统计接听数，危机干预的实际处置未记录。这周就要答复，你准备怎么办？\n依据：热线记录、干预台账与转介凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实干预与转介结果，完善服务链条",
     "先回访转介记录完整的服务对象；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "心理健康服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：心理热线只统计接听数，危机干预的实际处置未记录。这周就要答复，你准备怎么办？\n依据：热线记录、干预台账与转介凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实干预与转介结果，完善服务链条",
     "先回访转介记录完整的服务对象；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域心理服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：心理热线只统计接听数，危机干预的实际处置未记录。这周就要答复，你准备怎么办？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实干预与转介结果，完善服务链条",
     "先回访转介记录完整的服务对象；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会心理服务规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：心理热线只统计接听数，危机干预的实际处置未记录。这周就要答复，你准备怎么办？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实干预与转介结果，完善服务链条",
     "先回访转介记录完整的服务对象；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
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
    "text": "核实干预与转介结果，完善服务链条",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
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
   "index": 14,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：心理热线只统计接听数，危机干预的实际处置未记录。这周就要答复，你准备怎么办？",
   "basis": "热线记录、干预台账与转介凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "health.F4.14.1",
  "line": "health",
  "ownerLine": "health",
  "title": "心理健康服务：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "心理健康服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：心理热线只统计接听数，危机干预的实际处置未记录。人手只够做一部分，你打算怎么安排？\n依据：热线记录、干预台账与转介凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实干预与转介结果，完善服务链条，再安排剩下的工作",
     "先回访转介记录完整的服务对象；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "心理健康服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：心理热线只统计接听数，危机干预的实际处置未记录。人手只够做一部分，你打算怎么安排？\n依据：热线记录、干预台账与转介凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实干预与转介结果，完善服务链条，再安排剩下的工作",
     "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域心理服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：心理热线只统计接听数，危机干预的实际处置未记录。人手只够做一部分，你打算怎么安排？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实干预与转介结果，完善服务链条，再安排剩下的工作",
     "先回访转介记录完整的服务对象；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会心理服务规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：心理热线只统计接听数，危机干预的实际处置未记录。人手只够做一部分，你打算怎么安排？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实干预与转介结果，完善服务链条，再安排剩下的工作",
     "先回访转介记录完整的服务对象；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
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
    "text": "核实干预与转介结果，完善服务链条，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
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
   "index": 14,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：心理热线只统计接听数，危机干预的实际处置未记录。人手只够做一部分，你打算怎么安排？",
   "basis": "热线记录、干预台账与转介凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "health.F4.14.2",
  "line": "health",
  "ownerLine": "health",
  "title": "心理健康服务：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "心理健康服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：心理热线只统计接听数，危机干预的实际处置未记录。你准备怎么向对方说明情况？\n依据：热线记录、干预台账与转介凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实干预与转介结果，完善服务链条，回头问问是否真的解决",
     "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "心理健康服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：心理热线只统计接听数，危机干预的实际处置未记录。你准备怎么向对方说明情况？\n依据：热线记录、干预台账与转介凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实干预与转介结果，完善服务链条，回头问问是否真的解决",
     "先回访转介记录完整的服务对象；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域心理服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：心理热线只统计接听数，危机干预的实际处置未记录。你准备怎么向对方说明情况？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实干预与转介结果，完善服务链条，回头问问是否真的解决",
     "先回访转介记录完整的服务对象；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国社会心理服务规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：心理热线只统计接听数，危机干预的实际处置未记录。你准备怎么向对方说明情况？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实干预与转介结果，完善服务链条，回头问问是否真的解决",
     "先回访转介记录完整的服务对象；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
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
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实干预与转介结果，完善服务链条，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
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
   "line": "health",
   "index": 14,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：心理热线只统计接听数，危机干预的实际处置未记录。你准备怎么向对方说明情况？",
   "basis": "热线记录、干预台账与转介凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "health.F4.14.3",
  "line": "health",
  "ownerLine": "health",
  "title": "心理健康服务：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "心理健康服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：心理热线只统计接听数，危机干预的实际处置未记录。工作卡在这里，等你拿主意。\n依据：热线记录、干预台账与转介凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实干预与转介结果，完善服务链条，把双方分歧说清楚",
     "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "心理健康服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：心理热线只统计接听数，危机干预的实际处置未记录。工作卡在这里，等你拿主意。\n依据：热线记录、干预台账与转介凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实干预与转介结果，完善服务链条，把双方分歧说清楚",
     "先回访转介记录完整的服务对象；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域心理服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：心理热线只统计接听数，危机干预的实际处置未记录。工作卡在这里，等你拿主意。\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实干预与转介结果，完善服务链条，把双方分歧说清楚",
     "先回访转介记录完整的服务对象；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国社会心理服务规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：心理热线只统计接听数，危机干预的实际处置未记录。工作卡在这里，等你拿主意。\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实干预与转介结果，完善服务链条，把双方分歧说清楚",
     "先回访转介记录完整的服务对象；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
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
    "text": "核实干预与转介结果，完善服务链条，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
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
   "index": 14,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": true,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：心理热线只统计接听数，危机干预的实际处置未记录。工作卡在这里，等你拿主意。",
   "basis": "热线记录、干预台账与转介凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 },
 {
  "id": "health.F4.14.4",
  "line": "health",
  "ownerLine": "health",
  "title": "心理健康服务：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "心理健康服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：心理热线只统计接听数，危机干预的实际处置未记录。这周还得说明情况，你准备怎么办？\n依据：热线记录、干预台账与转介凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实干预与转介结果，完善服务链条，如实说明还没弄清的地方",
     "先回访转介记录完整的服务对象；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "心理健康服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：心理热线只统计接听数，危机干预的实际处置未记录。这周还得说明情况，你准备怎么办？\n依据：热线记录、干预台账与转介凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实干预与转介结果，完善服务链条，如实说明还没弄清的地方",
     "先回访转介记录完整的服务对象；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域心理服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：心理热线只统计接听数，危机干预的实际处置未记录。这周还得说明情况，你准备怎么办？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实干预与转介结果，完善服务链条，如实说明还没弄清的地方",
     "先回访转介记录完整的服务对象；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社会心理服务规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：心理热线只统计接听数，危机干预的实际处置未记录。这周还得说明情况，你准备怎么办？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实干预与转介结果，完善服务链条，如实说明还没弄清的地方",
     "先回访转介记录完整的服务对象；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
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
    "text": "核实干预与转介结果，完善服务链条，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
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
   "index": 14,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：心理热线只统计接听数，危机干预的实际处置未记录。这周还得说明情况，你准备怎么办？",
   "basis": "热线记录、干预台账与转介凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "诉求工单已流转两个环节，群众催办一次。",
   "stake": "超期未办，工单自动亮灯；答复敷衍，群众可再次投诉。"
  },
  "genre": "ticket"
 },
 {
  "id": "health.F4.14.5",
  "line": "health",
  "ownerLine": "health",
  "title": "心理健康服务：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "心理健康服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：心理热线只统计接听数，危机干预的实际处置未记录。有人建议先算完成、以后再补，你会怎么选？\n依据：热线记录、干预台账与转介凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实干预与转介结果，完善服务链条，没做完就继续处理",
     "先回访转介记录完整的服务对象；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "心理健康服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：心理热线只统计接听数，危机干预的实际处置未记录。有人建议先算完成、以后再补，你会怎么选？\n依据：热线记录、干预台账与转介凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实干预与转介结果，完善服务链条，没做完就继续处理",
     "先回访转介记录完整的服务对象；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域心理服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：心理热线只统计接听数，危机干预的实际处置未记录。有人建议先算完成、以后再补，你会怎么选？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实干预与转介结果，完善服务链条，没做完就继续处理",
     "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国社会心理服务规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：心理热线只统计接听数，危机干预的实际处置未记录。有人建议先算完成、以后再补，你会怎么选？\n依据：热线记录、干预台账与转介凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实干预与转介结果，完善服务链条，没做完就继续处理",
     "先回访转介记录完整的服务对象；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "热线记录、干预台账与转介凭证",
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
    "text": "核实干预与转介结果，完善服务链条，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访转介记录完整的服务对象；余下部分定好承办人和完成时限",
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
   "index": 14,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 4,
  "size": 0.5,
  "version": 4,
  "achievement": "business",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@gov.staff",
   "C@gov.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：心理热线只统计接听数，危机干预的实际处置未记录。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "热线记录、干预台账与转介凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "工单临近办理期限，系统已自动预警。",
   "stake": "推诿扯皮，流转记录在案；办结不实，回访核实。"
  },
  "genre": "ticket"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
