/* ============================================================================
 * L5-content/harvest/supervision.js —— 督查督办语料包（第二波收割产物）
 * 由 _dev/harvest-events.js 从活跃目录原样收割：正文/选项文案不动，
 * 档位标签（tier/decide）剥除，改声明动作 act；运行时由 event-catalog.js 按位派生。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};
  ST.content.harvest["supervision"] =
[
 {
  "id": "audit.C4.c",
  "line": "audit",
  "ownerLine": "audit",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "commerce_soe",
  "source": "own",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {},
  "slots": {
   "money": {
    "kind": "money"
   },
   "dept": {
    "kind": "dept"
   }
  },
  "title": "已拨补贴仍未形成实际兑付",
  "body": "{money}补贴已拨到{dept}下属单位，审计核实尚未按规定形成实际兑付。名单资格仍有缺口。审计须查明资金去向、责任和整改，不能代付款机关拨款或凭承诺销号。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拟查实补贴滞留并提出到户整改意见：核到款日和拨付依据，滞留天数和应发未发户数写实，底稿附银行流水，整改时限一并明确，报主管审定"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "拟分开发放核实户与名单争议户：建议已明对象依法先兑付，争议户另查，以分批到账换取农户不再整体等待，报主管审定"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "拟报请审计组认定滞留性质：附到款日、发放文件与银行流水，待定性后下整改要求，报主管审定"
   },
   {
    "act": "push",
    "mods": {},
    "text": "遮掩资金滞留：把未发补贴写成正在推进，回避农户应得款项"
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
  "id": "officenew.C4.inspection",
  "source": "own",
  "cluster": "office_affairs",
  "title": "一项委员会督办被写了两次销号",
  "body": "第一次依据发文，第二次依据现场整改。两条销号的整改范围并不相同。",
  "opts": [
   {
    "act": "verify",
    "text": "核验现场范围、交办清单和回报证据，保留两个节点并按实物整改逐项销号",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核准已复查的事项，剩余继续上月台账并约定现场核验",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存两次销号回执，请督办负责人核定办结条件",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "取第一份发文作全部完成凭证，删除现场回执",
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
  "id": "officenew.C4.minutes",
  "source": "own",
  "cluster": "office_affairs",
  "title": "会议录音有保留意见，纪要只写一致同意",
  "body": "两成员赞成试点，其中一人明确反对立即全面推广。督办单位准备按全文推广。",
  "opts": [
   {
    "act": "verify",
    "text": "复听录音、核对表决范围，补记保留意见并按审签流程更正",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发只涉试点的任务摘要，正式纪要核毕再印发",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将录音与稿件送主持人复核，暂缓发布推广任务",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把试点和全面推广写成同一决议催办",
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
  "id": "officenew.C4.returns",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "上级督办抽查中，执行依据指向已经废止的文件",
  "body": "承办单位今年更新了措施，去年台账的核验链接被整批复用。",
  "opts": [
   {
    "act": "verify",
    "text": "对照有效文件和实际措施，要求逐条重核并反馈核验结果",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先换下涉及资格和期限的错误依据，余项分批核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "标明同时有效和失效的清单，报请确认整改范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "只修改网页标题，保留废止条款作为已核证据",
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
  "id": "partyleadnew.C4.feedback",
  "source": "own",
  "cluster": "office_affairs",
  "title": "监督检查整改清单把移交当成整改完成",
  "body": "涉法程序问题已送主管部门，原单位还没形成纠正方案。",
  "opts": [
   {
    "act": "verify",
    "text": "核查移交回执与本机关应改内容，明确复核节点，委员会议事不代办个案",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认本机关已纠正部分，个案责任交有权机关后续有据反馈",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将程序争点和移交凭证交监督机关核查，保持整改未完成",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用移交编号统一标记整改完成，撤下落实检查",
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
  "id": "partyleadnew.C4.check",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "巡视整改要求说明三件事有没有反复",
  "body": "上次材料报了制度建成，抽查发现两个原问题在另一单位再现。",
  "opts": [
   {
    "act": "verify",
    "text": "组织逐项对照整改要求和复发证据，明确主责并如实向上级报送",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验已有证据的复发点，未核部分如实保留待看",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交原整改报告和线索，报请监督机关按管辖核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把复发问题写成不同类别，按原制度已建成继续销号",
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
  "id": "edu.F4.2.0",
  "title": "教育督导整改：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：督导只看整改照片，服务与安全条件没有复测。这周就要答复，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：督导只看整改照片，服务与安全条件没有复测。这周就要答复，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "教育督导整改：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：督导只看整改照片，服务与安全条件没有复测。这周就要答复，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域教育督导复核：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：督导只看整改照片，服务与安全条件没有复测。这周就要答复，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家教育督导指标修订：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：督导只看整改照片，服务与安全条件没有复测。这周就要答复，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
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
    "text": "按原问题检验效果，由责任单位完成实际整改",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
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
   "line": "edu",
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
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
  "id": "edu.F4.2.1",
  "title": "教育督导整改：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：督导只看整改照片，服务与安全条件没有复测。人手只够做一部分，你打算怎么安排？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：督导只看整改照片，服务与安全条件没有复测。人手只够做一部分，你打算怎么安排？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，再安排剩下的工作",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "教育督导整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：督导只看整改照片，服务与安全条件没有复测。人手只够做一部分，你打算怎么安排？\n依据：督导意见、复测记录与学校反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，再安排剩下的工作",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域教育督导复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：督导只看整改照片，服务与安全条件没有复测。人手只够做一部分，你打算怎么安排？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，再安排剩下的工作",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家教育督导指标修订：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：督导只看整改照片，服务与安全条件没有复测。人手只够做一部分，你打算怎么安排？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，再安排剩下的工作",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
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
    "text": "按原问题检验效果，由责任单位完成实际整改，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "edu.F4.2.3",
  "title": "教育督导整改：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：督导只看整改照片，服务与安全条件没有复测。工作卡在这里，等你拿主意。\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：督导只看整改照片，服务与安全条件没有复测。工作卡在这里，等你拿主意。\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，把双方分歧说清楚",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "教育督导整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：督导只看整改照片，服务与安全条件没有复测。工作卡在这里，等你拿主意。\n依据：督导意见、复测记录与学校反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，把双方分歧说清楚",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域教育督导复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：督导只看整改照片，服务与安全条件没有复测。工作卡在这里，等你拿主意。\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，把双方分歧说清楚",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家教育督导指标修订：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：督导只看整改照片，服务与安全条件没有复测。工作卡在这里，等你拿主意。\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，把双方分歧说清楚",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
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
    "text": "按原问题检验效果，由责任单位完成实际整改，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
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
   "line": "edu",
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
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
  "id": "edu.F4.2.4",
  "title": "教育督导整改：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：督导只看整改照片，服务与安全条件没有复测。这周还得说明情况，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：督导只看整改照片，服务与安全条件没有复测。这周还得说明情况，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，如实说明还没弄清的地方",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "教育督导整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：督导只看整改照片，服务与安全条件没有复测。这周还得说明情况，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，如实说明还没弄清的地方",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域教育督导复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：督导只看整改照片，服务与安全条件没有复测。这周还得说明情况，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，如实说明还没弄清的地方",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家教育督导指标修订：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：督导只看整改照片，服务与安全条件没有复测。这周还得说明情况，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，如实说明还没弄清的地方",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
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
    "text": "按原问题检验效果，由责任单位完成实际整改，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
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
   "line": "edu",
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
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
  "id": "edu.F4.2.5",
  "title": "教育督导整改：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：督导只看整改照片，服务与安全条件没有复测。有人建议先算完成、以后再补，你会怎么选？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：督导只看整改照片，服务与安全条件没有复测。有人建议先算完成、以后再补，你会怎么选？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，没做完就继续处理",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "教育督导整改：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：督导只看整改照片，服务与安全条件没有复测。有人建议先算完成、以后再补，你会怎么选？\n依据：督导意见、复测记录与学校反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，没做完就继续处理",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域教育督导复核：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：督导只看整改照片，服务与安全条件没有复测。有人建议先算完成、以后再补，你会怎么选？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，没做完就继续处理",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家教育督导指标修订：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：督导只看整改照片，服务与安全条件没有复测。有人建议先算完成、以后再补，你会怎么选？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，没做完就继续处理",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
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
    "text": "按原问题检验效果，由责任单位完成实际整改，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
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
   "line": "edu",
   "index": 2,
   "kind": 5,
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
  "id": "mee.F4.5.0",
  "title": "督察整改复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：销号依据只有发文，没有验证环境效果。这周就要答复，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：销号依据只有发文，没有验证环境效果。这周就要答复，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "督察整改复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：销号依据只有发文，没有验证环境效果。这周就要答复，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域环保整改评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：销号依据只有发文，没有验证环境效果。这周就要答复，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家生态环境整改标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：销号依据只有发文，没有验证环境效果。这周就要答复，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改要求、监测结果与责任清单",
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
    "text": "按原问题核验实际效果，未达条件继续整改",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "mee.F4.5.1",
  "title": "督察整改复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：销号依据只有发文，没有验证环境效果。人手只够做一部分，你打算怎么安排？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：销号依据只有发文，没有验证环境效果。人手只够做一部分，你打算怎么安排？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，再安排剩下的工作",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "督察整改复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：销号依据只有发文，没有验证环境效果。人手只够做一部分，你打算怎么安排？\n依据：整改要求、监测结果与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，再安排剩下的工作",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域环保整改评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：销号依据只有发文，没有验证环境效果。人手只够做一部分，你打算怎么安排？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，再安排剩下的工作",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家生态环境整改标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：销号依据只有发文，没有验证环境效果。人手只够做一部分，你打算怎么安排？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，再安排剩下的工作",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改要求、监测结果与责任清单",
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
    "text": "按原问题核验实际效果，未达条件继续整改，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "mee.F4.5.2",
  "title": "督察整改复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：销号依据只有发文，没有验证环境效果。你准备怎么向对方说明情况？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：销号依据只有发文，没有验证环境效果。你准备怎么向对方说明情况？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，回头问问是否真的解决",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "督察整改复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：销号依据只有发文，没有验证环境效果。你准备怎么向对方说明情况？\n依据：整改要求、监测结果与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，回头问问是否真的解决",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域环保整改评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：销号依据只有发文，没有验证环境效果。你准备怎么向对方说明情况？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，回头问问是否真的解决",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家生态环境整改标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：销号依据只有发文，没有验证环境效果。你准备怎么向对方说明情况？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，回头问问是否真的解决",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改要求、监测结果与责任清单",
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
  "cluster": "urban",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按原问题核验实际效果，未达条件继续整改，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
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
   "line": "mee",
   "index": 5,
   "kind": 2,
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
  "id": "mee.F4.5.3",
  "title": "督察整改复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：销号依据只有发文，没有验证环境效果。工作卡在这里，等你拿主意。\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：销号依据只有发文，没有验证环境效果。工作卡在这里，等你拿主意。\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，把双方分歧说清楚",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "督察整改复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：销号依据只有发文，没有验证环境效果。工作卡在这里，等你拿主意。\n依据：整改要求、监测结果与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，把双方分歧说清楚",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域环保整改评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：销号依据只有发文，没有验证环境效果。工作卡在这里，等你拿主意。\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，把双方分歧说清楚",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家生态环境整改标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：销号依据只有发文，没有验证环境效果。工作卡在这里，等你拿主意。\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，把双方分歧说清楚",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改要求、监测结果与责任清单",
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
    "text": "按原问题核验实际效果，未达条件继续整改，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "mee.F4.5.4",
  "title": "督察整改复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：销号依据只有发文，没有验证环境效果。这周还得说明情况，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销号依据只有发文，没有验证环境效果。这周还得说明情况，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，如实说明还没弄清的地方",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "督察整改复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销号依据只有发文，没有验证环境效果。这周还得说明情况，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，如实说明还没弄清的地方",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域环保整改评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销号依据只有发文，没有验证环境效果。这周还得说明情况，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，如实说明还没弄清的地方",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家生态环境整改标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销号依据只有发文，没有验证环境效果。这周还得说明情况，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，如实说明还没弄清的地方",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改要求、监测结果与责任清单",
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
    "text": "按原问题核验实际效果，未达条件继续整改，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "mee.F4.5.5",
  "title": "督察整改复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：销号依据只有发文，没有验证环境效果。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：销号依据只有发文，没有验证环境效果。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，没做完就继续处理",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "督察整改复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：销号依据只有发文，没有验证环境效果。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、监测结果与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，没做完就继续处理",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域环保整改评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：销号依据只有发文，没有验证环境效果。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，没做完就继续处理",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改要求、监测结果与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家生态环境整改标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：销号依据只有发文，没有验证环境效果。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、监测结果与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，没做完就继续处理",
     "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改要求、监测结果与责任清单",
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
    "text": "按原问题核验实际效果，未达条件继续整改，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠监测的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "govOffice.F4.1.0",
  "title": "政府督办回报：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：发文日期被当作实际交付日期。这周就要答复，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：发文日期被当作实际交付日期。这周就要答复，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政府督办回报：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：发文日期被当作实际交付日期。这周就要答复，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级重大任务督查：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：发文日期被当作实际交付日期。这周就要答复，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家重大任务落实督查：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：发文日期被当作实际交付日期。这周就要答复，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务清单、交付证明与回访记录",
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
    "text": "分开部署和交付，按真实结果提出督办意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.1.1",
  "title": "政府督办回报：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：发文日期被当作实际交付日期。人手只够做一部分，你打算怎么安排？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发文日期被当作实际交付日期。人手只够做一部分，你打算怎么安排？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，再安排剩下的工作",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政府督办回报：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发文日期被当作实际交付日期。人手只够做一部分，你打算怎么安排？\n依据：任务清单、交付证明与回访记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，再安排剩下的工作",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级重大任务督查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发文日期被当作实际交付日期。人手只够做一部分，你打算怎么安排？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，再安排剩下的工作",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家重大任务落实督查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发文日期被当作实际交付日期。人手只够做一部分，你打算怎么安排？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，再安排剩下的工作",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务清单、交付证明与回访记录",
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
    "text": "分开部署和交付，按真实结果提出督办意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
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
  ]
 },
 {
  "id": "govOffice.F4.1.2",
  "title": "政府督办回报：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发文日期被当作实际交付日期。你准备怎么向对方说明情况？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发文日期被当作实际交付日期。你准备怎么向对方说明情况？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，回头问问是否真的解决",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政府督办回报：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发文日期被当作实际交付日期。你准备怎么向对方说明情况？\n依据：任务清单、交付证明与回访记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，回头问问是否真的解决",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级重大任务督查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发文日期被当作实际交付日期。你准备怎么向对方说明情况？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，回头问问是否真的解决",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家重大任务落实督查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发文日期被当作实际交付日期。你准备怎么向对方说明情况？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，回头问问是否真的解决",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务清单、交付证明与回访记录",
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
    "text": "分开部署和交付，按真实结果提出督办意见，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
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
   "line": "govOffice",
   "index": 1,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.1.3",
  "title": "政府督办回报：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：发文日期被当作实际交付日期。工作卡在这里，等你拿主意。\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发文日期被当作实际交付日期。工作卡在这里，等你拿主意。\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，把双方分歧说清楚",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政府督办回报：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发文日期被当作实际交付日期。工作卡在这里，等你拿主意。\n依据：任务清单、交付证明与回访记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，把双方分歧说清楚",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级重大任务督查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发文日期被当作实际交付日期。工作卡在这里，等你拿主意。\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，把双方分歧说清楚",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家重大任务落实督查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发文日期被当作实际交付日期。工作卡在这里，等你拿主意。\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，把双方分歧说清楚",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务清单、交付证明与回访记录",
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
    "text": "分开部署和交付，按真实结果提出督办意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
   "kind": 3,
   "internal": false
  },
  "slots": {},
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
  ]
 },
 {
  "id": "govOffice.F4.1.4",
  "title": "政府督办回报：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：发文日期被当作实际交付日期。这周还得说明情况，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发文日期被当作实际交付日期。这周还得说明情况，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，如实说明还没弄清的地方",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政府督办回报：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发文日期被当作实际交付日期。这周还得说明情况，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，如实说明还没弄清的地方",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级重大任务督查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发文日期被当作实际交付日期。这周还得说明情况，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，如实说明还没弄清的地方",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家重大任务落实督查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发文日期被当作实际交付日期。这周还得说明情况，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，如实说明还没弄清的地方",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务清单、交付证明与回访记录",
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
    "text": "分开部署和交付，按真实结果提出督办意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.1.5",
  "title": "政府督办回报：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发文日期被当作实际交付日期。有人建议先算完成、以后再补，你会怎么选？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发文日期被当作实际交付日期。有人建议先算完成、以后再补，你会怎么选？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，没做完就继续处理",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政府督办回报：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：发文日期被当作实际交付日期。有人建议先算完成、以后再补，你会怎么选？\n依据：任务清单、交付证明与回访记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，没做完就继续处理",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级重大任务督查：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：发文日期被当作实际交付日期。有人建议先算完成、以后再补，你会怎么选？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，没做完就继续处理",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务清单、交付证明与回访记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家重大任务落实督查：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：发文日期被当作实际交付日期。有人建议先算完成、以后再补，你会怎么选？\n依据：任务清单、交付证明与回访记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，没做完就继续处理",
     "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务清单、交付证明与回访记录",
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
    "text": "分开部署和交付，按真实结果提出督办意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有可靠交付证明的任务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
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
  ]
 },
 {
  "id": "cyber.F4.4.0",
  "title": "平台整改复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：整改只提交界面截图，后台处理规则没有验证。这周就要答复，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：整改只提交界面截图，后台处理规则没有验证。这周就要答复，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "平台整改复核：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：整改只提交界面截图，后台处理规则没有验证。这周就要答复，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域平台合规整改：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：整改只提交界面截图，后台处理规则没有验证。这周就要答复，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国平台治理制度评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：整改只提交界面截图，后台处理规则没有验证。这周就要答复，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改要求、规则版本与测试记录",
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
    "text": "核实真实规则和效果，依法保留复核依据",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "cyber.F4.4.1",
  "title": "平台整改复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：整改只提交界面截图，后台处理规则没有验证。人手只够做一部分，你打算怎么安排？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改只提交界面截图，后台处理规则没有验证。人手只够做一部分，你打算怎么安排？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，再安排剩下的工作",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "平台整改复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改只提交界面截图，后台处理规则没有验证。人手只够做一部分，你打算怎么安排？\n依据：整改要求、规则版本与测试记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，再安排剩下的工作",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域平台合规整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改只提交界面截图，后台处理规则没有验证。人手只够做一部分，你打算怎么安排？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，再安排剩下的工作",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国平台治理制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改只提交界面截图，后台处理规则没有验证。人手只够做一部分，你打算怎么安排？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，再安排剩下的工作",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改要求、规则版本与测试记录",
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
    "text": "核实真实规则和效果，依法保留复核依据，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "cyber.F4.4.3",
  "title": "平台整改复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：整改只提交界面截图，后台处理规则没有验证。工作卡在这里，等你拿主意。\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改只提交界面截图，后台处理规则没有验证。工作卡在这里，等你拿主意。\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，把双方分歧说清楚",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "平台整改复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改只提交界面截图，后台处理规则没有验证。工作卡在这里，等你拿主意。\n依据：整改要求、规则版本与测试记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，把双方分歧说清楚",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域平台合规整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改只提交界面截图，后台处理规则没有验证。工作卡在这里，等你拿主意。\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，把双方分歧说清楚",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国平台治理制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改只提交界面截图，后台处理规则没有验证。工作卡在这里，等你拿主意。\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，把双方分歧说清楚",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改要求、规则版本与测试记录",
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
    "text": "核实真实规则和效果，依法保留复核依据，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "cyber.F4.4.4",
  "title": "平台整改复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：整改只提交界面截图，后台处理规则没有验证。这周还得说明情况，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改只提交界面截图，后台处理规则没有验证。这周还得说明情况，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，如实说明还没弄清的地方",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "平台整改复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改只提交界面截图，后台处理规则没有验证。这周还得说明情况，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，如实说明还没弄清的地方",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域平台合规整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改只提交界面截图，后台处理规则没有验证。这周还得说明情况，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，如实说明还没弄清的地方",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国平台治理制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改只提交界面截图，后台处理规则没有验证。这周还得说明情况，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，如实说明还没弄清的地方",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改要求、规则版本与测试记录",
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
    "text": "核实真实规则和效果，依法保留复核依据，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "cyber.F4.4.5",
  "title": "平台整改复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改只提交界面截图，后台处理规则没有验证。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改只提交界面截图，后台处理规则没有验证。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，没做完就继续处理",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "平台整改复核：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：整改只提交界面截图，后台处理规则没有验证。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、规则版本与测试记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，没做完就继续处理",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域平台合规整改：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：整改只提交界面截图，后台处理规则没有验证。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，没做完就继续处理",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国平台治理制度评估：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：整改只提交界面截图，后台处理规则没有验证。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，没做完就继续处理",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改要求、规则版本与测试记录",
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
    "text": "核实真实规则和效果，依法保留复核依据，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "office.F4.1.0",
  "title": "委员会督办回报：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：任务报送数被当成落实数，实际效果没有证明。这周就要答复，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：任务报送数被当成落实数，实际效果没有证明。这周就要答复，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会督办回报：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：任务报送数被当成落实数，实际效果没有证明。这周就要答复，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会决策督查：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：任务报送数被当成落实数，实际效果没有证明。这周就要答复，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央重大决策落实督查：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：任务报送数被当成落实数，实际效果没有证明。这周就要答复，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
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
    "text": "区分部署和结果，要求责任单位据实核验",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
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
   "line": "office",
   "index": 1,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "office.F4.1.1",
  "title": "委员会督办回报：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：任务报送数被当成落实数，实际效果没有证明。人手只够做一部分，你打算怎么安排？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务报送数被当成落实数，实际效果没有证明。人手只够做一部分，你打算怎么安排？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，再安排剩下的工作",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会督办回报：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务报送数被当成落实数，实际效果没有证明。人手只够做一部分，你打算怎么安排？\n依据：决策清单、落实证据与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，再安排剩下的工作",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会决策督查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务报送数被当成落实数，实际效果没有证明。人手只够做一部分，你打算怎么安排？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，再安排剩下的工作",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央重大决策落实督查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务报送数被当成落实数，实际效果没有证明。人手只够做一部分，你打算怎么安排？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，再安排剩下的工作",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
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
    "text": "区分部署和结果，要求责任单位据实核验，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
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
   "line": "office",
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "office",
  "ownerLine": "office",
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
  "id": "office.F4.1.2",
  "title": "委员会督办回报：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务报送数被当成落实数，实际效果没有证明。你准备怎么向对方说明情况？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务报送数被当成落实数，实际效果没有证明。你准备怎么向对方说明情况？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，回头问问是否真的解决",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "委员会督办回报：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务报送数被当成落实数，实际效果没有证明。你准备怎么向对方说明情况？\n依据：决策清单、落实证据与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，回头问问是否真的解决",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级委员会决策督查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：任务报送数被当成落实数，实际效果没有证明。你准备怎么向对方说明情况？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，回头问问是否真的解决",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央重大决策落实督查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：任务报送数被当成落实数，实际效果没有证明。你准备怎么向对方说明情况？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，回头问问是否真的解决",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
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
    "text": "区分部署和结果，要求责任单位据实核验，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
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
   "line": "office",
   "index": 1,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "office.F4.1.3",
  "title": "委员会督办回报：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：任务报送数被当成落实数，实际效果没有证明。工作卡在这里，等你拿主意。\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务报送数被当成落实数，实际效果没有证明。工作卡在这里，等你拿主意。\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，把双方分歧说清楚",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "委员会督办回报：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务报送数被当成落实数，实际效果没有证明。工作卡在这里，等你拿主意。\n依据：决策清单、落实证据与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，把双方分歧说清楚",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级委员会决策督查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务报送数被当成落实数，实际效果没有证明。工作卡在这里，等你拿主意。\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，把双方分歧说清楚",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央重大决策落实督查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务报送数被当成落实数，实际效果没有证明。工作卡在这里，等你拿主意。\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，把双方分歧说清楚",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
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
    "text": "区分部署和结果，要求责任单位据实核验，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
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
   "line": "office",
   "index": 1,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "office.F4.1.4",
  "title": "委员会督办回报：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：任务报送数被当成落实数，实际效果没有证明。这周还得说明情况，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务报送数被当成落实数，实际效果没有证明。这周还得说明情况，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，如实说明还没弄清的地方",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "委员会督办回报：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务报送数被当成落实数，实际效果没有证明。这周还得说明情况，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，如实说明还没弄清的地方",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级委员会决策督查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务报送数被当成落实数，实际效果没有证明。这周还得说明情况，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，如实说明还没弄清的地方",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央重大决策落实督查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务报送数被当成落实数，实际效果没有证明。这周还得说明情况，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，如实说明还没弄清的地方",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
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
    "text": "区分部署和结果，要求责任单位据实核验，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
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
   "line": "office",
   "index": 1,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "office.F4.1.5",
  "title": "委员会督办回报：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：任务报送数被当成落实数，实际效果没有证明。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：任务报送数被当成落实数，实际效果没有证明。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，没做完就继续处理",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "委员会督办回报：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：任务报送数被当成落实数，实际效果没有证明。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、落实证据与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，没做完就继续处理",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级委员会决策督查：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：任务报送数被当成落实数，实际效果没有证明。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，没做完就继续处理",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央重大决策落实督查：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：任务报送数被当成落实数，实际效果没有证明。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、落实证据与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，没做完就继续处理",
     "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、落实证据与反馈记录",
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
    "text": "区分部署和结果，要求责任单位据实核验，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有可靠落实证据的任务；剩下的约好谁来做、什么时候做",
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
   "line": "office",
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "office",
  "ownerLine": "office",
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
  "id": "justice.F4.1.0",
  "title": "行政执法监督：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：执法统计将移送数当成实际纠正数。这周就要答复，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：执法统计将移送数当成实际纠正数。这周就要答复，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "行政执法监督：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：执法统计将移送数当成实际纠正数。这周就要答复，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域行政执法协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：执法统计将移送数当成实际纠正数。这周就要答复，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国行政执法监督规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：执法统计将移送数当成实际纠正数。这周就要答复，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执法依据、移送回执与整改证明",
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
    "text": "核实合法履职和实际纠正，专业决定由有权机关作出",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "justice.F4.1.1",
  "title": "行政执法监督：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：执法统计将移送数当成实际纠正数。人手只够做一部分，你打算怎么安排？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执法统计将移送数当成实际纠正数。人手只够做一部分，你打算怎么安排？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，再安排剩下的工作",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "行政执法监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执法统计将移送数当成实际纠正数。人手只够做一部分，你打算怎么安排？\n依据：执法依据、移送回执与整改证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，再安排剩下的工作",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域行政执法协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执法统计将移送数当成实际纠正数。人手只够做一部分，你打算怎么安排？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，再安排剩下的工作",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国行政执法监督规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执法统计将移送数当成实际纠正数。人手只够做一部分，你打算怎么安排？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，再安排剩下的工作",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执法依据、移送回执与整改证明",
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
    "text": "核实合法履职和实际纠正，专业决定由有权机关作出，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "justice.F4.1.3",
  "title": "行政执法监督：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：执法统计将移送数当成实际纠正数。工作卡在这里，等你拿主意。\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执法统计将移送数当成实际纠正数。工作卡在这里，等你拿主意。\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，把双方分歧说清楚",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "行政执法监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执法统计将移送数当成实际纠正数。工作卡在这里，等你拿主意。\n依据：执法依据、移送回执与整改证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，把双方分歧说清楚",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域行政执法协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执法统计将移送数当成实际纠正数。工作卡在这里，等你拿主意。\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，把双方分歧说清楚",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国行政执法监督规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执法统计将移送数当成实际纠正数。工作卡在这里，等你拿主意。\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，把双方分歧说清楚",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执法依据、移送回执与整改证明",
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
    "text": "核实合法履职和实际纠正，专业决定由有权机关作出，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "justice.F4.1.4",
  "title": "行政执法监督：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：执法统计将移送数当成实际纠正数。这周还得说明情况，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执法统计将移送数当成实际纠正数。这周还得说明情况，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，如实说明还没弄清的地方",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "行政执法监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执法统计将移送数当成实际纠正数。这周还得说明情况，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，如实说明还没弄清的地方",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域行政执法协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执法统计将移送数当成实际纠正数。这周还得说明情况，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，如实说明还没弄清的地方",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国行政执法监督规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执法统计将移送数当成实际纠正数。这周还得说明情况，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，如实说明还没弄清的地方",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执法依据、移送回执与整改证明",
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
    "text": "核实合法履职和实际纠正，专业决定由有权机关作出，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "justice.F4.1.5",
  "title": "行政执法监督：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：执法统计将移送数当成实际纠正数。有人建议先算完成、以后再补，你会怎么选？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：执法统计将移送数当成实际纠正数。有人建议先算完成、以后再补，你会怎么选？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，没做完就继续处理",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "行政执法监督：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：执法统计将移送数当成实际纠正数。有人建议先算完成、以后再补，你会怎么选？\n依据：执法依据、移送回执与整改证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，没做完就继续处理",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域行政执法协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：执法统计将移送数当成实际纠正数。有人建议先算完成、以后再补，你会怎么选？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，没做完就继续处理",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国行政执法监督规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：执法统计将移送数当成实际纠正数。有人建议先算完成、以后再补，你会怎么选？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，没做完就继续处理",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执法依据、移送回执与整改证明",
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
    "text": "核实合法履职和实际纠正，专业决定由有权机关作出，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "audit.F4.4.0",
  "title": "整改效果复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：整改报告以制度发文代替实际追回或纠正。这周就要答复，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：整改报告以制度发文代替实际追回或纠正。这周就要答复，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "整改效果复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：整改报告以制度发文代替实际追回或纠正。这周就要答复，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题验证整改，不凭发文销号",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域审计整改监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：整改报告以制度发文代替实际追回或纠正。这周就要答复，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题验证整改，不凭发文销号",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国审计整改标准评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：整改报告以制度发文代替实际追回或纠正。这周就要答复，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题验证整改，不凭发文销号",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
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
    "text": "按原问题验证整改，不凭发文销号",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "audit.F4.4.1",
  "title": "整改效果复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：整改报告以制度发文代替实际追回或纠正。人手只够做一部分，你打算怎么安排？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告以制度发文代替实际追回或纠正。人手只够做一部分，你打算怎么安排？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，再安排剩下的工作",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "整改效果复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告以制度发文代替实际追回或纠正。人手只够做一部分，你打算怎么安排？\n依据：审计问题、纠正流水与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题验证整改，不凭发文销号，再安排剩下的工作",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域审计整改监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告以制度发文代替实际追回或纠正。人手只够做一部分，你打算怎么安排？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题验证整改，不凭发文销号，再安排剩下的工作",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国审计整改标准评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告以制度发文代替实际追回或纠正。人手只够做一部分，你打算怎么安排？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题验证整改，不凭发文销号，再安排剩下的工作",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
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
    "text": "按原问题验证整改，不凭发文销号，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "audit.F4.4.3",
  "title": "整改效果复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：整改报告以制度发文代替实际追回或纠正。工作卡在这里，等你拿主意。\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告以制度发文代替实际追回或纠正。工作卡在这里，等你拿主意。\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，把双方分歧说清楚",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "整改效果复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告以制度发文代替实际追回或纠正。工作卡在这里，等你拿主意。\n依据：审计问题、纠正流水与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题验证整改，不凭发文销号，把双方分歧说清楚",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域审计整改监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告以制度发文代替实际追回或纠正。工作卡在这里，等你拿主意。\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题验证整改，不凭发文销号，把双方分歧说清楚",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国审计整改标准评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告以制度发文代替实际追回或纠正。工作卡在这里，等你拿主意。\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题验证整改，不凭发文销号，把双方分歧说清楚",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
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
    "text": "按原问题验证整改，不凭发文销号，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "audit.F4.4.4",
  "title": "整改效果复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：整改报告以制度发文代替实际追回或纠正。这周还得说明情况，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告以制度发文代替实际追回或纠正。这周还得说明情况，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，如实说明还没弄清的地方",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "整改效果复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告以制度发文代替实际追回或纠正。这周还得说明情况，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题验证整改，不凭发文销号，如实说明还没弄清的地方",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域审计整改监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告以制度发文代替实际追回或纠正。这周还得说明情况，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题验证整改，不凭发文销号，如实说明还没弄清的地方",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国审计整改标准评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告以制度发文代替实际追回或纠正。这周还得说明情况，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题验证整改，不凭发文销号，如实说明还没弄清的地方",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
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
    "text": "按原问题验证整改，不凭发文销号，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "audit.F4.4.5",
  "title": "整改效果复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改报告以制度发文代替实际追回或纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改报告以制度发文代替实际追回或纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，没做完就继续处理",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "整改效果复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：整改报告以制度发文代替实际追回或纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：审计问题、纠正流水与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题验证整改，不凭发文销号，没做完就继续处理",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域审计整改监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：整改报告以制度发文代替实际追回或纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题验证整改，不凭发文销号，没做完就继续处理",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国审计整改标准评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：整改报告以制度发文代替实际追回或纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题验证整改，不凭发文销号，没做完就继续处理",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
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
    "text": "按原问题验证整改，不凭发文销号，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "superv.F4.3.0",
  "title": "整改监督反馈：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：收文与发文被当成整改，原风险仍未验证。这周就要答复，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：收文与发文被当成整改，原风险仍未验证。这周就要答复，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "监察建议落实：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：收文与发文被当成整改，原风险仍未验证。这周就要答复，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "监察建议落实：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：收文与发文被当成整改，原风险仍未验证。这周就要答复，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域监察建议监督：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：收文与发文被当成整改，原风险仍未验证。这周就要答复，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央监察建议制度评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：收文与发文被当成整改，原风险仍未验证。这周就要答复，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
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
    "text": "核实实际效果，建议不代替驻在机关业务决定",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "index": 3,
   "kind": 0,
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
  "id": "superv.F4.3.1",
  "title": "整改监督反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：收文与发文被当成整改，原风险仍未验证。人手只够做一部分，你打算怎么安排？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：收文与发文被当成整改，原风险仍未验证。人手只够做一部分，你打算怎么安排？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，再安排剩下的工作",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "监察建议落实：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：收文与发文被当成整改，原风险仍未验证。人手只够做一部分，你打算怎么安排？\n依据：建议问题、整改证据与职责边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，再安排剩下的工作",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "监察建议落实：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：收文与发文被当成整改，原风险仍未验证。人手只够做一部分，你打算怎么安排？\n依据：建议问题、整改证据与职责边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，再安排剩下的工作",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域监察建议监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：收文与发文被当成整改，原风险仍未验证。人手只够做一部分，你打算怎么安排？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，再安排剩下的工作",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央监察建议制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：收文与发文被当成整改，原风险仍未验证。人手只够做一部分，你打算怎么安排？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，再安排剩下的工作",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议问题、整改证据与职责边界",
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
    "text": "核实实际效果，建议不代替驻在机关业务决定，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "superv",
  "ownerLine": "superv",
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
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc"
  ]
 },
 {
  "id": "superv.F4.3.3",
  "title": "整改监督反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：收文与发文被当成整改，原风险仍未验证。工作卡在这里，等你拿主意。\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：收文与发文被当成整改，原风险仍未验证。工作卡在这里，等你拿主意。\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，把双方分歧说清楚",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "监察建议落实：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：收文与发文被当成整改，原风险仍未验证。工作卡在这里，等你拿主意。\n依据：建议问题、整改证据与职责边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，把双方分歧说清楚",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "监察建议落实：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：收文与发文被当成整改，原风险仍未验证。工作卡在这里，等你拿主意。\n依据：建议问题、整改证据与职责边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，把双方分歧说清楚",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域监察建议监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：收文与发文被当成整改，原风险仍未验证。工作卡在这里，等你拿主意。\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，把双方分歧说清楚",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央监察建议制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：收文与发文被当成整改，原风险仍未验证。工作卡在这里，等你拿主意。\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，把双方分歧说清楚",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议问题、整改证据与职责边界",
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
    "text": "核实实际效果，建议不代替驻在机关业务决定，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@disc",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "superv.F4.3.4",
  "title": "整改监督反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：收文与发文被当成整改，原风险仍未验证。这周还得说明情况，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：收文与发文被当成整改，原风险仍未验证。这周还得说明情况，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，如实说明还没弄清的地方",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "监察建议落实：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：收文与发文被当成整改，原风险仍未验证。这周还得说明情况，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，如实说明还没弄清的地方",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "监察建议落实：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：收文与发文被当成整改，原风险仍未验证。这周还得说明情况，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，如实说明还没弄清的地方",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域监察建议监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：收文与发文被当成整改，原风险仍未验证。这周还得说明情况，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，如实说明还没弄清的地方",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央监察建议制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：收文与发文被当成整改，原风险仍未验证。这周还得说明情况，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，如实说明还没弄清的地方",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议问题、整改证据与职责边界",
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
    "text": "核实实际效果，建议不代替驻在机关业务决定，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "superv.F4.3.5",
  "title": "整改监督反馈：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：收文与发文被当成整改，原风险仍未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：收文与发文被当成整改，原风险仍未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，没做完就继续处理",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "监察建议落实：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：收文与发文被当成整改，原风险仍未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：建议问题、整改证据与职责边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，没做完就继续处理",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "监察建议落实：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：收文与发文被当成整改，原风险仍未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：建议问题、整改证据与职责边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，没做完就继续处理",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域监察建议监督：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：收文与发文被当成整改，原风险仍未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，没做完就继续处理",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央监察建议制度评估：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：收文与发文被当成整改，原风险仍未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，没做完就继续处理",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议问题、整改证据与职责边界",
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
    "text": "核实实际效果，建议不代替驻在机关业务决定，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "superv",
  "ownerLine": "superv",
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
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc"
  ]
 },
 {
  "id": "housing.FN.rural-buildings",
  "title": "农房安全复查分级：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：上报安全住房名单沿用了入户登记结果，雨后专业复查记录未纳入分级。这周还得说明情况，你准备怎么办？\n依据：住户登记、专业鉴定、整改和回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "农房安全复查分级：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报安全住房名单沿用了入户登记结果，雨后专业复查记录未纳入分级。这周还得说明情况，你准备怎么办？\n依据：住户登记、专业鉴定、整改和回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际鉴定校正风险等级，协调责任单位落实维修和复验，如实说明还没弄清的地方",
     "先复核有专业记录并且居住需求紧迫的住房；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "住户登记、专业鉴定、整改和回访记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "农房安全复查分级：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报安全住房名单沿用了入户登记结果，雨后专业复查记录未纳入分级。这周还得说明情况，你准备怎么办？\n依据：住户登记、专业鉴定、整改和回访记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按实际鉴定校正风险等级，协调责任单位落实维修和复验，如实说明还没弄清的地方",
     "先复核有专业记录并且居住需求紧迫的住房；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "住户登记、专业鉴定、整改和回访记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域村镇建设与农房质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报安全住房名单沿用了入户登记结果，雨后专业复查记录未纳入分级。这周还得说明情况，你准备怎么办？\n依据：住户登记、专业鉴定、整改和回访记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按实际鉴定校正风险等级，协调责任单位落实维修和复验，如实说明还没弄清的地方",
     "先复核有专业记录并且居住需求紧迫的住房；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "住户登记、专业鉴定、整改和回访记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国村镇建设和农房安全标准复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报安全住房名单沿用了入户登记结果，雨后专业复查记录未纳入分级。这周还得说明情况，你准备怎么办？\n依据：住户登记、专业鉴定、整改和回访记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按实际鉴定校正风险等级，协调责任单位落实维修和复验，如实说明还没弄清的地方",
     "先复核有专业记录并且居住需求紧迫的住房；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "住户登记、专业鉴定、整改和回访记录",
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
    "text": "按实际鉴定校正风险等级，协调责任单位落实维修和复验，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有专业记录并且居住需求紧迫的住房；剩下的约好谁来做、什么时候做",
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
   "line": "housing",
   "functionKey": "housing.rural-buildings",
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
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
  "id": "proc.FN.case-review",
  "title": "案件质量评查：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：{place}评查把文书齐备当成质量合格，一份起诉书的证据目录与卷宗页码对不上，评查表写了无问题。这周还得说明情况，你准备怎么办？\n依据：评查表、流程监控记录与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "案件质量评查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}评查把文书齐备当成质量合格，一份起诉书的证据目录与卷宗页码对不上，评查表写了无问题。这周还得说明情况，你准备怎么办？\n依据：评查表、流程监控记录与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评查标准逐项复核，由案管环节补齐流程预警和整改登记，如实说明还没弄清的地方",
     "先复核有完整评查记录可查的案件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查表、流程监控记录与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "案件质量评查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}评查把文书齐备当成质量合格，一份起诉书的证据目录与卷宗页码对不上，评查表写了无问题。这周还得说明情况，你准备怎么办？\n依据：评查表、流程监控记录与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评查标准逐项复核，由案管环节补齐流程预警和整改登记，如实说明还没弄清的地方",
     "先复核有完整评查记录可查的案件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查表、流程监控记录与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域案件质量评查衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}评查把文书齐备当成质量合格，一份起诉书的证据目录与卷宗页码对不上，评查表写了无问题。这周还得说明情况，你准备怎么办？\n依据：评查表、流程监控记录与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评查标准逐项复核，由案管环节补齐流程预警和整改登记，如实说明还没弄清的地方",
     "先复核有完整评查记录可查的案件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查表、流程监控记录与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国案件评查规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}评查把文书齐备当成质量合格，一份起诉书的证据目录与卷宗页码对不上，评查表写了无问题。这周还得说明情况，你准备怎么办？\n依据：评查表、流程监控记录与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评查标准逐项复核，由案管环节补齐流程预警和整改登记，如实说明还没弄清的地方",
     "先复核有完整评查记录可查的案件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查表、流程监控记录与整改台账",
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
    "text": "按评查标准逐项复核，由案管环节补齐流程预警和整改登记，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有完整评查记录可查的案件；剩下的约好谁来做、什么时候做",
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
   "functionKey": "proc.case-review",
   "kind": 4,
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
  "id": "gov.FN.supervision-ledger",
  "title": "督查督办与台账销号：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：{place}督办单上的道路养护事项已经销号，路面坑槽还在，养护记录的施工日期却排在销号之后。这周还得说明情况，你准备怎么办？\n依据：督办单、销号台账与实地核验记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "督查督办与台账销号：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}督办单上的道路养护事项已经销号，路面坑槽还在，养护记录的施工日期却排在销号之后。这周还得说明情况，你准备怎么办？\n依据：督办单、销号台账与实地核验记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按实地核验结果重新认定销号事项，未落实的退回承办单位并明确时限，如实说明还没弄清的地方",
     "先复核有实地记录可查的销号事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "督办单、销号台账与实地核验记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   }
  },
  "bandGate": [
   "town"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按实地核验结果重新认定销号事项，未落实的退回承办单位并明确时限，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有实地记录可查的销号事项；剩下的约好谁来做、什么时候做",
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
   "functionKey": "gov.supervision-ledger",
   "kind": 4,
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
  ]
 },
 {
  "id": "dutyafter.C4.c",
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
  "source": "bureau",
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
  "title": "{subject}：主管机关限期督办",
  "body": "原事项超过期限，主管机关要求分列事实、缺口和责任。\n依据：督办通知、办理记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
  "opts": [
   {
    "act": "verify",
    "text": "如实提交事实与纠正期限，按原权限推进",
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
    "text": "隐去超期事项，报称全部完成",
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
    "title": "{subject}：主管机关限期督办",
    "body": "原事项超过期限，主管机关要求分列事实、缺口和责任。\n依据：督办通知、办理记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实提交事实与纠正期限，按原权限推进",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去超期事项，报称全部完成"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：主管机关限期督办",
    "body": "原事项超过期限，主管机关要求分列事实、缺口和责任。\n依据：督办通知、办理记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实提交事实与纠正期限，按原权限推进",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去超期事项，报称全部完成"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：主管机关限期督办",
    "body": "原事项超过期限，主管机关要求分列事实、缺口和责任。\n依据：督办通知、办理记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实提交事实与纠正期限，按原权限推进",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去超期事项，报称全部完成"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：主管机关限期督办",
    "body": "原事项超过期限，主管机关要求分列事实、缺口和责任。\n依据：督办通知、办理记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实提交事实与纠正期限，按原权限推进",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去超期事项，报称全部完成"
    ],
    "source": "bureau",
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
