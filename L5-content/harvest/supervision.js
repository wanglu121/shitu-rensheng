/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["supervision"] =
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
  ],
  "facts": {
   "issue": "{money}补贴已拨到{dept}下属单位，审计核实尚未按规定形成实际兑付。名单资格仍有缺口。审计须查明资金去向、责任和整改，不能代付款机关拨款或凭承诺销号。",
   "basis": "",
   "rule": "",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "officenew.C4.inspection",
  "source": "own",
  "cluster": "office_affairs",
  "title": "一项委员会督办被写了两次销号",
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
  ],
  "facts": {
   "issue": "第一次依据发文，第二次依据现场整改。两条销号的整改范围并不相同。",
   "basis": "",
   "rule": "",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "officenew.C4.minutes",
  "source": "own",
  "cluster": "office_affairs",
  "title": "会议录音有保留意见，纪要只写一致同意",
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
  ],
  "facts": {
   "issue": "两成员赞成试点，其中一人明确反对立即全面推广。督办单位准备按全文推广。",
   "basis": "",
   "rule": "",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "officenew.C4.returns",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "上级督办抽查中，执行依据指向已经废止的文件",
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
  ],
  "facts": {
   "issue": "承办单位今年更新了措施，去年台账的核验链接被整批复用。",
   "basis": "",
   "rule": "",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "partyleadnew.C4.feedback",
  "source": "own",
  "cluster": "office_affairs",
  "title": "监督检查整改清单把移交当成整改完成",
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
  ],
  "facts": {
   "issue": "涉法程序问题已送主管部门，原单位还没形成纠正方案。",
   "basis": "",
   "rule": "",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "partyleadnew.C4.check",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "巡视整改要求说明三件事有没有反复",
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
  ],
  "facts": {
   "issue": "上次材料报了制度建成，抽查发现两个原问题在另一单位再现。",
   "basis": "",
   "rule": "",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "edu.F4.2.0",
  "title": "教育督导整改：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：督导只看整改照片，服务与安全条件没有复测。这周就要答复，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改",
     "先复核风险最高且可验证的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核风险最高且可验证的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核风险最高且可验证的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：督导只看整改照片，服务与安全条件没有复测。这周就要答复，你准备怎么办？",
   "basis": "督导意见、复测记录与学校反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "edu.F4.2.1",
  "title": "教育督导整改：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：督导只看整改照片，服务与安全条件没有复测。人手只够做一部分，你打算怎么安排？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，再安排剩下的工作",
     "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核风险最高且可验证的事项；剩下的分期推进，每期定死时限",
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
     "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核风险最高且可验证的事项；剩余事项排好先后，责任落到具体的人",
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
    "text": "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：督导只看整改照片，服务与安全条件没有复测。人手只够做一部分，你打算怎么安排？",
   "basis": "督导意见、复测记录与学校反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "edu.F4.2.3",
  "title": "教育督导整改：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：督导只看整改照片，服务与安全条件没有复测。工作卡在这里，等你拿主意。\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，把双方分歧说清楚",
     "先复核风险最高且可验证的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核风险最高且可验证的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核风险最高且可验证的事项；余下部分定好承办人和完成时限",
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
    "text": "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：督导只看整改照片，服务与安全条件没有复测。工作卡在这里，等你拿主意。",
   "basis": "督导意见、复测记录与学校反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "edu.F4.2.4",
  "title": "教育督导整改：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：督导只看整改照片，服务与安全条件没有复测。这周还得说明情况，你准备怎么办？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，如实说明还没弄清的地方",
     "先复核风险最高且可验证的事项；未完成部分约好交接时间和经办人",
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
     "先复核风险最高且可验证的事项；未完成部分约好交接时间和经办人",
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
     "先复核风险最高且可验证的事项；未完成部分约好交接时间和经办人",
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
     "先复核风险最高且可验证的事项；未完成部分约好交接时间和经办人",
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
    "text": "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：督导只看整改照片，服务与安全条件没有复测。这周还得说明情况，你准备怎么办？",
   "basis": "督导意见、复测记录与学校反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "edu.F4.2.5",
  "title": "教育督导整改：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：督导只看整改照片，服务与安全条件没有复测。有人建议先算完成、以后再补，你会怎么选？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，没做完就继续处理",
     "先复核风险最高且可验证的事项；未完成部分约好交接时间和经办人",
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
     "先复核风险最高且可验证的事项；余下部分定好承办人和完成时限",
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
     "先复核风险最高且可验证的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核风险最高且可验证的事项；剩下的分期推进，每期定死时限",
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
    "text": "先复核风险最高且可验证的事项；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：督导只看整改照片，服务与安全条件没有复测。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "督导意见、复测记录与学校反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.5.0",
  "title": "督察整改复核：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：销号依据只有发文，没有验证环境效果。这周就要答复，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改",
     "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有可靠监测的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠监测的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有可靠监测的事项；余下部分定好承办人和完成时限",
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
    "text": "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：销号依据只有发文，没有验证环境效果。这周就要答复，你准备怎么办？",
   "basis": "整改要求、监测结果与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.5.1",
  "title": "督察整改复核：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：销号依据只有发文，没有验证环境效果。人手只够做一部分，你打算怎么安排？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，再安排剩下的工作",
     "先复核已有可靠监测的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核已有可靠监测的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核已有可靠监测的事项；余下部分定好承办人和完成时限",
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
     "先复核已有可靠监测的事项；余项立台账，逐项写明责任人和节点",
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
    "text": "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：销号依据只有发文，没有验证环境效果。人手只够做一部分，你打算怎么安排？",
   "basis": "整改要求、监测结果与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.5.2",
  "title": "督察整改复核：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：销号依据只有发文，没有验证环境效果。你准备怎么向对方说明情况？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，回头问问是否真的解决",
     "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有可靠监测的事项；未完成部分约好交接时间和经办人",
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
     "先复核已有可靠监测的事项；余下部分定好承办人和完成时限",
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
     "先复核已有可靠监测的事项；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先复核已有可靠监测的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：销号依据只有发文，没有验证环境效果。你准备怎么向对方说明情况？",
   "basis": "整改要求、监测结果与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.5.3",
  "title": "督察整改复核：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：销号依据只有发文，没有验证环境效果。工作卡在这里，等你拿主意。\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，把双方分歧说清楚",
     "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有可靠监测的事项；未完成部分约好交接时间和经办人",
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
     "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
    "text": "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：销号依据只有发文，没有验证环境效果。工作卡在这里，等你拿主意。",
   "basis": "整改要求、监测结果与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.5.4",
  "title": "督察整改复核：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销号依据只有发文，没有验证环境效果。这周还得说明情况，你准备怎么办？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，如实说明还没弄清的地方",
     "先复核已有可靠监测的事项；未完成部分约好交接时间和经办人",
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
     "先复核已有可靠监测的事项；余下部分定好承办人和完成时限",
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
     "先复核已有可靠监测的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠监测的事项；余项立台账，逐项写明责任人和节点",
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
    "text": "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：销号依据只有发文，没有验证环境效果。这周还得说明情况，你准备怎么办？",
   "basis": "整改要求、监测结果与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.5.5",
  "title": "督察整改复核：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "督察整改复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：销号依据只有发文，没有验证环境效果。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、监测结果与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题核验实际效果，未达条件继续整改，没做完就继续处理",
     "先复核已有可靠监测的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠监测的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠监测的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有可靠监测的事项；剩余事项排好先后，责任落到具体的人",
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
    "text": "先复核已有可靠监测的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：销号依据只有发文，没有验证环境效果。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "整改要求、监测结果与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "govOffice.F4.1.0",
  "title": "政府督办回报：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：发文日期被当作实际交付日期。这周就要答复，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见",
     "先核实有可靠交付证明的任务；余项立台账，逐项写明责任人和节点",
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
     "先核实有可靠交付证明的任务；未完成部分约好交接时间和经办人",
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
     "先核实有可靠交付证明的任务；未完成部分约好交接时间和经办人",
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
     "先核实有可靠交付证明的任务；剩下的分期推进，每期定死时限",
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
    "text": "先核实有可靠交付证明的任务；剩下的分期推进，每期定死时限",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：发文日期被当作实际交付日期。这周就要答复，你准备怎么办？",
   "basis": "任务清单、交付证明与回访记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "govOffice.F4.1.1",
  "title": "政府督办回报：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发文日期被当作实际交付日期。人手只够做一部分，你打算怎么安排？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，再安排剩下的工作",
     "先核实有可靠交付证明的任务；剩余事项排好先后，责任落到具体的人",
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
     "先核实有可靠交付证明的任务；剩下的分期推进，每期定死时限",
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
     "先核实有可靠交付证明的任务；没办完的列张清单，写明谁接手、何时交",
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
     "先核实有可靠交付证明的任务；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先核实有可靠交付证明的任务；余下部分定好承办人和完成时限",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：发文日期被当作实际交付日期。人手只够做一部分，你打算怎么安排？",
   "basis": "任务清单、交付证明与回访记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "govOffice.F4.1.2",
  "title": "政府督办回报：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发文日期被当作实际交付日期。你准备怎么向对方说明情况？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，回头问问是否真的解决",
     "先核实有可靠交付证明的任务；余下部分定好承办人和完成时限",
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
     "先核实有可靠交付证明的任务；剩余事项排好先后，责任落到具体的人",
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
     "先核实有可靠交付证明的任务；余下部分定好承办人和完成时限",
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
     "先核实有可靠交付证明的任务；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先核实有可靠交付证明的任务；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发文日期被当作实际交付日期。你准备怎么向对方说明情况？",
   "basis": "任务清单、交付证明与回访记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "govOffice.F4.1.3",
  "title": "政府督办回报：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发文日期被当作实际交付日期。工作卡在这里，等你拿主意。\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，把双方分歧说清楚",
     "先核实有可靠交付证明的任务；剩余事项排好先后，责任落到具体的人",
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
     "先核实有可靠交付证明的任务；剩下的分期推进，每期定死时限",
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
     "先核实有可靠交付证明的任务；没办完的列张清单，写明谁接手、何时交",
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
     "先核实有可靠交付证明的任务；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先核实有可靠交付证明的任务；余下部分定好承办人和完成时限",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：发文日期被当作实际交付日期。工作卡在这里，等你拿主意。",
   "basis": "任务清单、交付证明与回访记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "govOffice.F4.1.4",
  "title": "政府督办回报：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发文日期被当作实际交付日期。这周还得说明情况，你准备怎么办？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，如实说明还没弄清的地方",
     "先核实有可靠交付证明的任务；剩余事项排好先后，责任落到具体的人",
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
     "先核实有可靠交付证明的任务；剩余事项排好先后，责任落到具体的人",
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
     "先核实有可靠交付证明的任务；剩余事项排好先后，责任落到具体的人",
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
     "先核实有可靠交付证明的任务；剩余事项排好先后，责任落到具体的人",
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
    "text": "先核实有可靠交付证明的任务；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：发文日期被当作实际交付日期。这周还得说明情况，你准备怎么办？",
   "basis": "任务清单、交付证明与回访记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "govOffice.F4.1.5",
  "title": "政府督办回报：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政府督办回报：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发文日期被当作实际交付日期。有人建议先算完成、以后再补，你会怎么选？\n依据：任务清单、交付证明与回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署和交付，按真实结果提出督办意见，没做完就继续处理",
     "先核实有可靠交付证明的任务；余项立台账，逐项写明责任人和节点",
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
     "先核实有可靠交付证明的任务；余下部分定好承办人和完成时限",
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
     "先核实有可靠交付证明的任务；未完成部分约好交接时间和经办人",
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
     "先核实有可靠交付证明的任务；剩余事项排好先后，责任落到具体的人",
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
    "text": "先核实有可靠交付证明的任务；余下部分定好承办人和完成时限",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发文日期被当作实际交付日期。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "任务清单、交付证明与回访记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "cyber.F4.4.0",
  "title": "平台整改复核：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：整改只提交界面截图，后台处理规则没有验证。这周就要答复，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据",
     "先复测风险最高且可验证的功能；剩下的分期推进，每期定死时限",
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
     "先复测风险最高且可验证的功能；剩余事项排好先后，责任落到具体的人",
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
     "先复测风险最高且可验证的功能；剩余事项排好先后，责任落到具体的人",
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
     "先复测风险最高且可验证的功能；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：整改只提交界面截图，后台处理规则没有验证。这周就要答复，你准备怎么办？",
   "basis": "整改要求、规则版本与测试记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "cyber.F4.4.1",
  "title": "平台整改复核：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改只提交界面截图，后台处理规则没有验证。人手只够做一部分，你打算怎么安排？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，再安排剩下的工作",
     "先复测风险最高且可验证的功能；剩余事项排好先后，责任落到具体的人",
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
     "先复测风险最高且可验证的功能；剩下的分期推进，每期定死时限",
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
     "先复测风险最高且可验证的功能；没办完的列张清单，写明谁接手、何时交",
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
     "先复测风险最高且可验证的功能；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：整改只提交界面截图，后台处理规则没有验证。人手只够做一部分，你打算怎么安排？",
   "basis": "整改要求、规则版本与测试记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "cyber.F4.4.3",
  "title": "平台整改复核：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改只提交界面截图，后台处理规则没有验证。工作卡在这里，等你拿主意。\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，把双方分歧说清楚",
     "先复测风险最高且可验证的功能；余下部分定好承办人和完成时限",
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
     "先复测风险最高且可验证的功能；没办完的列张清单，写明谁接手、何时交",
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
     "先复测风险最高且可验证的功能；余项立台账，逐项写明责任人和节点",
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
     "先复测风险最高且可验证的功能；余项立台账，逐项写明责任人和节点",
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
    "text": "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：整改只提交界面截图，后台处理规则没有验证。工作卡在这里，等你拿主意。",
   "basis": "整改要求、规则版本与测试记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "cyber.F4.4.4",
  "title": "平台整改复核：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改只提交界面截图，后台处理规则没有验证。这周还得说明情况，你准备怎么办？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，如实说明还没弄清的地方",
     "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
     "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
     "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
     "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
    "text": "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：整改只提交界面截图，后台处理规则没有验证。这周还得说明情况，你准备怎么办？",
   "basis": "整改要求、规则版本与测试记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "cyber.F4.4.5",
  "title": "平台整改复核：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改只提交界面截图，后台处理规则没有验证。有人建议先算完成、以后再补，你会怎么选？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，没做完就继续处理",
     "先复测风险最高且可验证的功能；余项立台账，逐项写明责任人和节点",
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
     "先复测风险最高且可验证的功能；余下部分定好承办人和完成时限",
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
     "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
     "先复测风险最高且可验证的功能；剩余事项排好先后，责任落到具体的人",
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
    "text": "先复测风险最高且可验证的功能；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改只提交界面截图，后台处理规则没有验证。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "整改要求、规则版本与测试记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.1.0",
  "title": "委员会督办回报：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：任务报送数被当成落实数，实际效果没有证明。这周就要答复，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验",
     "先复核已有可靠落实证据的任务；余项立台账，逐项写明责任人和节点",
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
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠落实证据的任务；剩下的分期推进，每期定死时限",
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
    "text": "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：任务报送数被当成落实数，实际效果没有证明。这周就要答复，你准备怎么办？",
   "basis": "决策清单、落实证据与反馈记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.1.1",
  "title": "委员会督办回报：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务报送数被当成落实数，实际效果没有证明。人手只够做一部分，你打算怎么安排？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，再安排剩下的工作",
     "先复核已有可靠落实证据的任务；余下部分定好承办人和完成时限",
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
     "先复核已有可靠落实证据的任务；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有可靠落实证据的任务；余项立台账，逐项写明责任人和节点",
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
     "先复核已有可靠落实证据的任务；余项立台账，逐项写明责任人和节点",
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
    "text": "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：任务报送数被当成落实数，实际效果没有证明。人手只够做一部分，你打算怎么安排？",
   "basis": "决策清单、落实证据与反馈记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.1.2",
  "title": "委员会督办回报：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务报送数被当成落实数，实际效果没有证明。你准备怎么向对方说明情况？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，回头问问是否真的解决",
     "先复核已有可靠落实证据的任务；未完成部分约好交接时间和经办人",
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
     "先复核已有可靠落实证据的任务；余下部分定好承办人和完成时限",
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
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠落实证据的任务；剩下的分期推进，每期定死时限",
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
    "text": "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
  ],
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务报送数被当成落实数，实际效果没有证明。你准备怎么向对方说明情况？",
   "basis": "决策清单、落实证据与反馈记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.1.3",
  "title": "委员会督办回报：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务报送数被当成落实数，实际效果没有证明。工作卡在这里，等你拿主意。\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，把双方分歧说清楚",
     "先复核已有可靠落实证据的任务；未完成部分约好交接时间和经办人",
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
     "先复核已有可靠落实证据的任务；余项立台账，逐项写明责任人和节点",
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
     "先复核已有可靠落实证据的任务；剩下的分期推进，每期定死时限",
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
     "先复核已有可靠落实证据的任务；剩下的分期推进，每期定死时限",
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
    "text": "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：任务报送数被当成落实数，实际效果没有证明。工作卡在这里，等你拿主意。",
   "basis": "决策清单、落实证据与反馈记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.1.4",
  "title": "委员会督办回报：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务报送数被当成落实数，实际效果没有证明。这周还得说明情况，你准备怎么办？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，如实说明还没弄清的地方",
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
    "text": "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：任务报送数被当成落实数，实际效果没有证明。这周还得说明情况，你准备怎么办？",
   "basis": "决策清单、落实证据与反馈记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.1.5",
  "title": "委员会督办回报：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "委员会督办回报：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：任务报送数被当成落实数，实际效果没有证明。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、落实证据与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分部署和结果，要求责任单位据实核验，没做完就继续处理",
     "先复核已有可靠落实证据的任务；剩下的分期推进，每期定死时限",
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
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有可靠落实证据的任务；余下部分定好承办人和完成时限",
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
    "text": "先复核已有可靠落实证据的任务；剩余事项排好先后，责任落到具体的人",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：任务报送数被当成落实数，实际效果没有证明。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "决策清单、落实证据与反馈记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.1.0",
  "title": "行政执法监督：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：执法统计将移送数当成实际纠正数。这周就要答复，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出",
     "先复核已有纠正证明的事项；余下部分定好承办人和完成时限",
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
     "先复核已有纠正证明的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有纠正证明的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有纠正证明的事项；未完成部分约好交接时间和经办人",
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
    "text": "先复核已有纠正证明的事项；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：执法统计将移送数当成实际纠正数。这周就要答复，你准备怎么办？",
   "basis": "执法依据、移送回执与整改证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.1.1",
  "title": "行政执法监督：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执法统计将移送数当成实际纠正数。人手只够做一部分，你打算怎么安排？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，再安排剩下的工作",
     "先复核已有纠正证明的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有纠正证明的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有纠正证明的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有纠正证明的事项；剩下的分期推进，每期定死时限",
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
    "text": "先复核已有纠正证明的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：执法统计将移送数当成实际纠正数。人手只够做一部分，你打算怎么安排？",
   "basis": "执法依据、移送回执与整改证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.1.3",
  "title": "行政执法监督：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执法统计将移送数当成实际纠正数。工作卡在这里，等你拿主意。\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，把双方分歧说清楚",
     "先复核已有纠正证明的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有纠正证明的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有纠正证明的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有纠正证明的事项；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先复核已有纠正证明的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：执法统计将移送数当成实际纠正数。工作卡在这里，等你拿主意。",
   "basis": "执法依据、移送回执与整改证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.1.4",
  "title": "行政执法监督：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执法统计将移送数当成实际纠正数。这周还得说明情况，你准备怎么办？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，如实说明还没弄清的地方",
     "先复核已有纠正证明的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核已有纠正证明的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核已有纠正证明的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核已有纠正证明的事项；余项立台账，逐项写明责任人和节点",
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
    "text": "先复核已有纠正证明的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：执法统计将移送数当成实际纠正数。这周还得说明情况，你准备怎么办？",
   "basis": "执法依据、移送回执与整改证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.1.5",
  "title": "行政执法监督：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：执法统计将移送数当成实际纠正数。有人建议先算完成、以后再补，你会怎么选？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，没做完就继续处理",
     "先复核已有纠正证明的事项；余下部分定好承办人和完成时限",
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
     "先复核已有纠正证明的事项；余下部分定好承办人和完成时限",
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
     "先复核已有纠正证明的事项；余下部分定好承办人和完成时限",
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
     "先复核已有纠正证明的事项；余下部分定好承办人和完成时限",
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
    "text": "先复核已有纠正证明的事项；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：执法统计将移送数当成实际纠正数。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "执法依据、移送回执与整改证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.4.0",
  "title": "整改效果复核：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：整改报告以制度发文代替实际追回或纠正。这周就要答复，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号",
     "先复核已有真实纠正证据的事项；余下部分定好承办人和完成时限",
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
     "先复核已有真实纠正证据的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有真实纠正证据的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有真实纠正证据的事项；余项立台账，逐项写明责任人和节点",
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
    "text": "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：整改报告以制度发文代替实际追回或纠正。这周就要答复，你准备怎么办？",
   "basis": "审计问题、纠正流水与效果证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.4.1",
  "title": "整改效果复核：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告以制度发文代替实际追回或纠正。人手只够做一部分，你打算怎么安排？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，再安排剩下的工作",
     "先复核已有真实纠正证据的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有真实纠正证据的事项；余下部分定好承办人和完成时限",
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
     "先复核已有真实纠正证据的事项；剩下的分期推进，每期定死时限",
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
     "先复核已有真实纠正证据的事项；剩余事项排好先后，责任落到具体的人",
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
    "text": "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：整改报告以制度发文代替实际追回或纠正。人手只够做一部分，你打算怎么安排？",
   "basis": "审计问题、纠正流水与效果证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.4.3",
  "title": "整改效果复核：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告以制度发文代替实际追回或纠正。工作卡在这里，等你拿主意。\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，把双方分歧说清楚",
     "先复核已有真实纠正证据的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
     "先复核已有真实纠正证据的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有真实纠正证据的事项；余下部分定好承办人和完成时限",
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
    "text": "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：整改报告以制度发文代替实际追回或纠正。工作卡在这里，等你拿主意。",
   "basis": "审计问题、纠正流水与效果证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.4.4",
  "title": "整改效果复核：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告以制度发文代替实际追回或纠正。这周还得说明情况，你准备怎么办？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，如实说明还没弄清的地方",
     "先复核已有真实纠正证据的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有真实纠正证据的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核已有真实纠正证据的事项；余下部分定好承办人和完成时限",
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
     "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
    "text": "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：整改报告以制度发文代替实际追回或纠正。这周还得说明情况，你准备怎么办？",
   "basis": "审计问题、纠正流水与效果证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.4.5",
  "title": "整改效果复核：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改报告以制度发文代替实际追回或纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，没做完就继续处理",
     "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
     "先复核已有真实纠正证据的事项；没办完的列张清单，写明谁接手、何时交",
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
     "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
     "先复核已有真实纠正证据的事项；剩下的分期推进，每期定死时限",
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
    "text": "先复核已有真实纠正证据的事项；未完成部分约好交接时间和经办人",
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改报告以制度发文代替实际追回或纠正。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "审计问题、纠正流水与效果证明。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.3.0",
  "title": "整改监督反馈：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：收文与发文被当成整改，原风险仍未验证。这周就要答复，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定",
     "先复核有真实整改证据的事项；剩下的分期推进，每期定死时限",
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
     "先复核有真实整改证据的事项；剩下的分期推进，每期定死时限",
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
     "先复核有真实整改证据的事项；剩下的分期推进，每期定死时限",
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
     "先复核有真实整改证据的事项；剩下的分期推进，每期定死时限",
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
     "先复核有真实整改证据的事项；剩下的分期推进，每期定死时限",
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
    "text": "先复核有真实整改证据的事项；剩余事项排好先后，责任落到具体的人",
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
  ],
  "facts": {
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：收文与发文被当成整改，原风险仍未验证。这周就要答复，你准备怎么办？",
   "basis": "建议问题、整改证据与职责边界。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.3.1",
  "title": "整改监督反馈：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：收文与发文被当成整改，原风险仍未验证。人手只够做一部分，你打算怎么安排？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，再安排剩下的工作",
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
    "text": "先复核有真实整改证据的事项；余下部分定好承办人和完成时限",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：收文与发文被当成整改，原风险仍未验证。人手只够做一部分，你打算怎么安排？",
   "basis": "建议问题、整改证据与职责边界。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.3.3",
  "title": "整改监督反馈：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：收文与发文被当成整改，原风险仍未验证。工作卡在这里，等你拿主意。\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，把双方分歧说清楚",
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
     "先复核有真实整改证据的事项；余项立台账，逐项写明责任人和节点",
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
    "text": "先复核有真实整改证据的事项；余下部分定好承办人和完成时限",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：收文与发文被当成整改，原风险仍未验证。工作卡在这里，等你拿主意。",
   "basis": "建议问题、整改证据与职责边界。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.3.4",
  "title": "整改监督反馈：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：收文与发文被当成整改，原风险仍未验证。这周还得说明情况，你准备怎么办？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，如实说明还没弄清的地方",
     "先复核有真实整改证据的事项；未完成部分约好交接时间和经办人",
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
     "先复核有真实整改证据的事项；未完成部分约好交接时间和经办人",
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
     "先复核有真实整改证据的事项；未完成部分约好交接时间和经办人",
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
     "先复核有真实整改证据的事项；未完成部分约好交接时间和经办人",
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
     "先复核有真实整改证据的事项；未完成部分约好交接时间和经办人",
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
    "text": "先复核有真实整改证据的事项；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：收文与发文被当成整改，原风险仍未验证。这周还得说明情况，你准备怎么办？",
   "basis": "建议问题、整改证据与职责边界。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.3.5",
  "title": "整改监督反馈：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：收文与发文被当成整改，原风险仍未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，没做完就继续处理",
     "先复核有真实整改证据的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核有真实整改证据的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核有真实整改证据的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核有真实整改证据的事项；剩余事项排好先后，责任落到具体的人",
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
     "先复核有真实整改证据的事项；剩余事项排好先后，责任落到具体的人",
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
    "text": "先复核有真实整改证据的事项；余下部分定好承办人和完成时限",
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
  ],
  "facts": {
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：收文与发文被当成整改，原风险仍未验证。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "建议问题、整改证据与职责边界。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "housing.FN.rural-buildings",
  "title": "农房安全复查分级：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "农房安全复查分级：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：上报安全住房名单沿用了入户登记结果，雨后专业复查记录未纳入分级。这周还得说明情况，你准备怎么办？\n依据：住户登记、专业鉴定、整改和回访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际鉴定校正风险等级，协调责任单位落实维修和复验，如实说明还没弄清的地方",
     "先复核有专业记录并且居住需求紧迫的住房；剩余事项排好先后，责任落到具体的人",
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
     "先复核有专业记录并且居住需求紧迫的住房；剩余事项排好先后，责任落到具体的人",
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
     "先复核有专业记录并且居住需求紧迫的住房；剩余事项排好先后，责任落到具体的人",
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
     "先复核有专业记录并且居住需求紧迫的住房；剩余事项排好先后，责任落到具体的人",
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
    "text": "先复核有专业记录并且居住需求紧迫的住房；剩下的分期推进，每期定死时限",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：上报安全住房名单沿用了入户登记结果，雨后专业复查记录未纳入分级。这周还得说明情况，你准备怎么办？",
   "basis": "住户登记、专业鉴定、整改和回访记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.FN.case-review",
  "title": "案件质量评查：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "案件质量评查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}评查把文书齐备当成质量合格，一份起诉书的证据目录与卷宗页码对不上，评查表写了无问题。这周还得说明情况，你准备怎么办？\n依据：评查表、流程监控记录与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评查标准逐项复核，由案管环节补齐流程预警和整改登记，如实说明还没弄清的地方",
     "先复核有完整评查记录可查的案件；剩余事项排好先后，责任落到具体的人",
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
     "先复核有完整评查记录可查的案件；剩余事项排好先后，责任落到具体的人",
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
     "先复核有完整评查记录可查的案件；剩余事项排好先后，责任落到具体的人",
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
     "先复核有完整评查记录可查的案件；剩余事项排好先后，责任落到具体的人",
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
    "text": "先复核有完整评查记录可查的案件；没办完的列张清单，写明谁接手、何时交",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：{place}评查把文书齐备当成质量合格，一份起诉书的证据目录与卷宗页码对不上，评查表写了无问题。这周还得说明情况，你准备怎么办？",
   "basis": "评查表、流程监控记录与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "gov.FN.supervision-ledger",
  "title": "督查督办与台账销号：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "督查督办与台账销号：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}督办单上的道路养护事项已经销号，路面坑槽还在，养护记录的施工日期却排在销号之后。这周还得说明情况，你准备怎么办？\n依据：督办单、销号台账与实地核验记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按实地核验结果重新认定销号事项，未落实的退回承办单位并明确时限，如实说明还没弄清的地方",
     "先复核有实地记录可查的销号事项；没办完的列张清单，写明谁接手、何时交",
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
    "text": "先复核有实地记录可查的销号事项；余项立台账，逐项写明责任人和节点",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：{place}督办单上的道路养护事项已经销号，路面坑槽还在，养护记录的施工日期却排在销号之后。这周还得说明情况，你准备怎么办？",
   "basis": "督办单、销号台账与实地核验记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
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
  ],
  "facts": {
   "issue": "原事项超过期限，主管机关要求分列事实、缺口和责任。",
   "basis": "督办通知、办理记录与责任分工。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "dev.F4.12.0",
  "line": "dev",
  "ownerLine": "dev",
  "title": "信用修复核验：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "信用修复核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：修复申请把承诺提交当成整改完成，纠正证明未核。这周就要答复，你准备怎么办？\n依据：处罚决定、纠正证明与修复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际纠正，依法按程序办理修复",
     "先受理纠正证明完整的申请；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "信用修复核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：修复申请把承诺提交当成整改完成，纠正证明未核。这周就要答复，你准备怎么办？\n依据：处罚决定、纠正证明与修复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际纠正，依法按程序办理修复",
     "先受理纠正证明完整的申请；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域信用修复服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：修复申请把承诺提交当成整改完成，纠正证明未核。这周就要答复，你准备怎么办？\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际纠正，依法按程序办理修复",
     "先受理纠正证明完整的申请；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国信用修复规则衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：修复申请把承诺提交当成整改完成，纠正证明未核。这周就要答复，你准备怎么办？\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际纠正，依法按程序办理修复",
     "先受理纠正证明完整的申请；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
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
    "text": "核实实际纠正，依法按程序办理修复",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先受理纠正证明完整的申请；没办完的列张清单，写明谁接手、何时交",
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
   "index": 12,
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：修复申请把承诺提交当成整改完成，纠正证明未核。这周就要答复，你准备怎么办？",
   "basis": "处罚决定、纠正证明与修复记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "dev.F4.12.1",
  "line": "dev",
  "ownerLine": "dev",
  "title": "信用修复核验：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "信用修复核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：修复申请把承诺提交当成整改完成，纠正证明未核。人手只够做一部分，你打算怎么安排？\n依据：处罚决定、纠正证明与修复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，再安排剩下的工作",
     "先受理纠正证明完整的申请；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "信用修复核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：修复申请把承诺提交当成整改完成，纠正证明未核。人手只够做一部分，你打算怎么安排？\n依据：处罚决定、纠正证明与修复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，再安排剩下的工作",
     "先受理纠正证明完整的申请；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域信用修复服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：修复申请把承诺提交当成整改完成，纠正证明未核。人手只够做一部分，你打算怎么安排？\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，再安排剩下的工作",
     "先受理纠正证明完整的申请；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国信用修复规则衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：修复申请把承诺提交当成整改完成，纠正证明未核。人手只够做一部分，你打算怎么安排？\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，再安排剩下的工作",
     "先受理纠正证明完整的申请；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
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
    "text": "核实实际纠正，依法按程序办理修复，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先受理纠正证明完整的申请；余项立台账，逐项写明责任人和节点",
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
   "index": 12,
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
   "issue": "新一轮工作要开始了，却发现：修复申请把承诺提交当成整改完成，纠正证明未核。人手只够做一部分，你打算怎么安排？",
   "basis": "处罚决定、纠正证明与修复记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "dev.F4.12.3",
  "line": "dev",
  "ownerLine": "dev",
  "title": "信用修复核验：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "信用修复核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修复申请把承诺提交当成整改完成，纠正证明未核。工作卡在这里，等你拿主意。\n依据：处罚决定、纠正证明与修复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，把双方分歧说清楚",
     "先受理纠正证明完整的申请；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "信用修复核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修复申请把承诺提交当成整改完成，纠正证明未核。工作卡在这里，等你拿主意。\n依据：处罚决定、纠正证明与修复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，把双方分歧说清楚",
     "先受理纠正证明完整的申请；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域信用修复服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修复申请把承诺提交当成整改完成，纠正证明未核。工作卡在这里，等你拿主意。\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，把双方分歧说清楚",
     "先受理纠正证明完整的申请；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国信用修复规则衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修复申请把承诺提交当成整改完成，纠正证明未核。工作卡在这里，等你拿主意。\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，把双方分歧说清楚",
     "先受理纠正证明完整的申请；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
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
    "text": "核实实际纠正，依法按程序办理修复，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先受理纠正证明完整的申请；余项立台账，逐项写明责任人和节点",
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
   "index": 12,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：修复申请把承诺提交当成整改完成，纠正证明未核。工作卡在这里，等你拿主意。",
   "basis": "处罚决定、纠正证明与修复记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "dev.F4.12.4",
  "line": "dev",
  "ownerLine": "dev",
  "title": "信用修复核验：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "信用修复核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：修复申请把承诺提交当成整改完成，纠正证明未核。这周还得说明情况，你准备怎么办？\n依据：处罚决定、纠正证明与修复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，如实说明还没弄清的地方",
     "先受理纠正证明完整的申请；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "信用修复核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：修复申请把承诺提交当成整改完成，纠正证明未核。这周还得说明情况，你准备怎么办？\n依据：处罚决定、纠正证明与修复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，如实说明还没弄清的地方",
     "先受理纠正证明完整的申请；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域信用修复服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：修复申请把承诺提交当成整改完成，纠正证明未核。这周还得说明情况，你准备怎么办？\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，如实说明还没弄清的地方",
     "先受理纠正证明完整的申请；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国信用修复规则衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：修复申请把承诺提交当成整改完成，纠正证明未核。这周还得说明情况，你准备怎么办？\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，如实说明还没弄清的地方",
     "先受理纠正证明完整的申请；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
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
    "text": "核实实际纠正，依法按程序办理修复，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先受理纠正证明完整的申请；余项立台账，逐项写明责任人和节点",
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
   "index": 12,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：修复申请把承诺提交当成整改完成，纠正证明未核。这周还得说明情况，你准备怎么办？",
   "basis": "处罚决定、纠正证明与修复记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "dev.F4.12.5",
  "line": "dev",
  "ownerLine": "dev",
  "title": "信用修复核验：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "信用修复核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：修复申请把承诺提交当成整改完成，纠正证明未核。有人建议先算完成、以后再补，你会怎么选？\n依据：处罚决定、纠正证明与修复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，没做完就继续处理",
     "先受理纠正证明完整的申请；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "信用修复核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：修复申请把承诺提交当成整改完成，纠正证明未核。有人建议先算完成、以后再补，你会怎么选？\n依据：处罚决定、纠正证明与修复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，没做完就继续处理",
     "先受理纠正证明完整的申请；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域信用修复服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：修复申请把承诺提交当成整改完成，纠正证明未核。有人建议先算完成、以后再补，你会怎么选？\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，没做完就继续处理",
     "先受理纠正证明完整的申请；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国信用修复规则衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：修复申请把承诺提交当成整改完成，纠正证明未核。有人建议先算完成、以后再补，你会怎么选？\n依据：处罚决定、纠正证明与修复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际纠正，依法按程序办理修复，没做完就继续处理",
     "先受理纠正证明完整的申请；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "处罚决定、纠正证明与修复记录",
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
    "text": "核实实际纠正，依法按程序办理修复，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先受理纠正证明完整的申请；剩余事项排好先后，责任落到具体的人",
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
   "index": 12,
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：修复申请把承诺提交当成整改完成，纠正证明未核。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "处罚决定、纠正证明与修复记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "pub.F4.6.0",
  "line": "pub",
  "ownerLine": "pub",
  "title": "案卷评查整改：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "案卷评查整改：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周就要答复，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账",
     "先复核问题明确且已补证的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "案卷评查整改：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周就要答复，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账",
     "先复核问题明确且已补证的卷宗；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "案卷评查整改：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周就要答复，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账",
     "先复核问题明确且已补证的卷宗；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域案卷评查监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周就要答复，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账",
     "先复核问题明确且已补证的卷宗；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国执法办案标准评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周就要答复，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账",
     "先复核问题明确且已补证的卷宗；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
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
    "text": "按原问题逐项复核，未纠正的继续挂账",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核问题明确且已补证的卷宗；剩余事项排好先后，责任落到具体的人",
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
   "index": 6,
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
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周就要答复，你准备怎么办？",
   "basis": "评查问题、整改报告与卷宗复核。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "pub.F4.6.1",
  "line": "pub",
  "ownerLine": "pub",
  "title": "案卷评查整改：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "案卷评查整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。人手只够做一部分，你打算怎么安排？\n依据：评查问题、整改报告与卷宗复核。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，再安排剩下的工作",
     "先复核问题明确且已补证的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "案卷评查整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。人手只够做一部分，你打算怎么安排？\n依据：评查问题、整改报告与卷宗复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，再安排剩下的工作",
     "先复核问题明确且已补证的卷宗；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "案卷评查整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。人手只够做一部分，你打算怎么安排？\n依据：评查问题、整改报告与卷宗复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，再安排剩下的工作",
     "先复核问题明确且已补证的卷宗；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域案卷评查监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。人手只够做一部分，你打算怎么安排？\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，再安排剩下的工作",
     "先复核问题明确且已补证的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国执法办案标准评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。人手只够做一部分，你打算怎么安排？\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，再安排剩下的工作",
     "先复核问题明确且已补证的卷宗；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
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
    "text": "按原问题逐项复核，未纠正的继续挂账，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核问题明确且已补证的卷宗；剩余事项排好先后，责任落到具体的人",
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
   "index": 6,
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
   "issue": "新一轮工作要开始了，却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。人手只够做一部分，你打算怎么安排？",
   "basis": "评查问题、整改报告与卷宗复核。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "pub.F4.6.3",
  "line": "pub",
  "ownerLine": "pub",
  "title": "案卷评查整改：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "案卷评查整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评查发现的问题卷宗照抄原文整改，实质问题未纠正。工作卡在这里，等你拿主意。\n依据：评查问题、整改报告与卷宗复核。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，把双方分歧说清楚",
     "先复核问题明确且已补证的卷宗；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "案卷评查整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评查发现的问题卷宗照抄原文整改，实质问题未纠正。工作卡在这里，等你拿主意。\n依据：评查问题、整改报告与卷宗复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，把双方分歧说清楚",
     "先复核问题明确且已补证的卷宗；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "案卷评查整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评查发现的问题卷宗照抄原文整改，实质问题未纠正。工作卡在这里，等你拿主意。\n依据：评查问题、整改报告与卷宗复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，把双方分歧说清楚",
     "先复核问题明确且已补证的卷宗；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域案卷评查监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评查发现的问题卷宗照抄原文整改，实质问题未纠正。工作卡在这里，等你拿主意。\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，把双方分歧说清楚",
     "先复核问题明确且已补证的卷宗；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国执法办案标准评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评查发现的问题卷宗照抄原文整改，实质问题未纠正。工作卡在这里，等你拿主意。\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，把双方分歧说清楚",
     "先复核问题明确且已补证的卷宗；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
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
    "text": "按原问题逐项复核，未纠正的继续挂账，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核问题明确且已补证的卷宗；剩余事项排好先后，责任落到具体的人",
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
   "index": 6,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：评查发现的问题卷宗照抄原文整改，实质问题未纠正。工作卡在这里，等你拿主意。",
   "basis": "评查问题、整改报告与卷宗复核。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "pub.F4.6.4",
  "line": "pub",
  "ownerLine": "pub",
  "title": "案卷评查整改：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "案卷评查整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周还得说明情况，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，如实说明还没弄清的地方",
     "先复核问题明确且已补证的卷宗；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "案卷评查整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周还得说明情况，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，如实说明还没弄清的地方",
     "先复核问题明确且已补证的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "案卷评查整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周还得说明情况，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，如实说明还没弄清的地方",
     "先复核问题明确且已补证的卷宗；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域案卷评查监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周还得说明情况，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，如实说明还没弄清的地方",
     "先复核问题明确且已补证的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国执法办案标准评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周还得说明情况，你准备怎么办？\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，如实说明还没弄清的地方",
     "先复核问题明确且已补证的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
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
    "text": "按原问题逐项复核，未纠正的继续挂账，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核问题明确且已补证的卷宗；剩余事项排好先后，责任落到具体的人",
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
   "index": 6,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：评查发现的问题卷宗照抄原文整改，实质问题未纠正。这周还得说明情况，你准备怎么办？",
   "basis": "评查问题、整改报告与卷宗复核。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "pub.F4.6.5",
  "line": "pub",
  "ownerLine": "pub",
  "title": "案卷评查整改：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "案卷评查整改：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：评查问题、整改报告与卷宗复核。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，没做完就继续处理",
     "先复核问题明确且已补证的卷宗；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "案卷评查整改：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：评查问题、整改报告与卷宗复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，没做完就继续处理",
     "先复核问题明确且已补证的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "案卷评查整改：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：评查问题、整改报告与卷宗复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，没做完就继续处理",
     "先复核问题明确且已补证的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域案卷评查监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，没做完就继续处理",
     "先复核问题明确且已补证的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国执法办案标准评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：评查问题、整改报告与卷宗复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题逐项复核，未纠正的继续挂账，没做完就继续处理",
     "先复核问题明确且已补证的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评查问题、整改报告与卷宗复核",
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
    "text": "按原问题逐项复核，未纠正的继续挂账，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核问题明确且已补证的卷宗；剩余事项排好先后，责任落到具体的人",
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
   "index": 6,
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
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：评查发现的问题卷宗照抄原文整改，实质问题未纠正。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "评查问题、整改报告与卷宗复核。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "health.F4.13.0",
  "line": "health",
  "ownerLine": "health",
  "title": "中医药服务能力：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "中医药服务能力：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：中医馆挂牌率达标，实际服务量与人员配备未核。这周就要答复，你准备怎么办？\n依据：建设台账、服务量与人员配备。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务能力核实建设成效，补齐人员",
     "先核清服务与配备记录完整的机构；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "中医药服务能力：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：中医馆挂牌率达标，实际服务量与人员配备未核。这周就要答复，你准备怎么办？\n依据：建设台账、服务量与人员配备。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务能力核实建设成效，补齐人员",
     "先核清服务与配备记录完整的机构；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省中医药服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：中医馆挂牌率达标，实际服务量与人员配备未核。这周就要答复，你准备怎么办？\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务能力核实建设成效，补齐人员",
     "先核清服务与配备记录完整的机构；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国中医药发展规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：中医馆挂牌率达标，实际服务量与人员配备未核。这周就要答复，你准备怎么办？\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务能力核实建设成效，补齐人员",
     "先核清服务与配备记录完整的机构；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建设台账、服务量与人员配备",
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
    "text": "按服务能力核实建设成效，补齐人员",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清服务与配备记录完整的机构；余项立台账，逐项写明责任人和节点",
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
   "index": 13,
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：中医馆挂牌率达标，实际服务量与人员配备未核。这周就要答复，你准备怎么办？",
   "basis": "建设台账、服务量与人员配备。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "health.F4.13.1",
  "line": "health",
  "ownerLine": "health",
  "title": "中医药服务能力：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "中医药服务能力：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：中医馆挂牌率达标，实际服务量与人员配备未核。人手只够做一部分，你打算怎么安排？\n依据：建设台账、服务量与人员配备。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，再安排剩下的工作",
     "先核清服务与配备记录完整的机构；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "中医药服务能力：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：中医馆挂牌率达标，实际服务量与人员配备未核。人手只够做一部分，你打算怎么安排？\n依据：建设台账、服务量与人员配备。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，再安排剩下的工作",
     "先核清服务与配备记录完整的机构；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省中医药服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：中医馆挂牌率达标，实际服务量与人员配备未核。人手只够做一部分，你打算怎么安排？\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，再安排剩下的工作",
     "先核清服务与配备记录完整的机构；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国中医药发展规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：中医馆挂牌率达标，实际服务量与人员配备未核。人手只够做一部分，你打算怎么安排？\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，再安排剩下的工作",
     "先核清服务与配备记录完整的机构；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建设台账、服务量与人员配备",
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
    "text": "按服务能力核实建设成效，补齐人员，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清服务与配备记录完整的机构；余项立台账，逐项写明责任人和节点",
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
   "index": 13,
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
   "issue": "新一轮工作要开始了，却发现：中医馆挂牌率达标，实际服务量与人员配备未核。人手只够做一部分，你打算怎么安排？",
   "basis": "建设台账、服务量与人员配备。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "health.F4.13.3",
  "line": "health",
  "ownerLine": "health",
  "title": "中医药服务能力：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "中医药服务能力：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：中医馆挂牌率达标，实际服务量与人员配备未核。工作卡在这里，等你拿主意。\n依据：建设台账、服务量与人员配备。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，把双方分歧说清楚",
     "先核清服务与配备记录完整的机构；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "中医药服务能力：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：中医馆挂牌率达标，实际服务量与人员配备未核。工作卡在这里，等你拿主意。\n依据：建设台账、服务量与人员配备。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，把双方分歧说清楚",
     "先核清服务与配备记录完整的机构；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省中医药服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：中医馆挂牌率达标，实际服务量与人员配备未核。工作卡在这里，等你拿主意。\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，把双方分歧说清楚",
     "先核清服务与配备记录完整的机构；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国中医药发展规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：中医馆挂牌率达标，实际服务量与人员配备未核。工作卡在这里，等你拿主意。\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，把双方分歧说清楚",
     "先核清服务与配备记录完整的机构；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建设台账、服务量与人员配备",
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
    "text": "按服务能力核实建设成效，补齐人员，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清服务与配备记录完整的机构；余项立台账，逐项写明责任人和节点",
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
   "index": 13,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：中医馆挂牌率达标，实际服务量与人员配备未核。工作卡在这里，等你拿主意。",
   "basis": "建设台账、服务量与人员配备。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "health.F4.13.4",
  "line": "health",
  "ownerLine": "health",
  "title": "中医药服务能力：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "中医药服务能力：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：中医馆挂牌率达标，实际服务量与人员配备未核。这周还得说明情况，你准备怎么办？\n依据：建设台账、服务量与人员配备。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，如实说明还没弄清的地方",
     "先核清服务与配备记录完整的机构；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "中医药服务能力：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：中医馆挂牌率达标，实际服务量与人员配备未核。这周还得说明情况，你准备怎么办？\n依据：建设台账、服务量与人员配备。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，如实说明还没弄清的地方",
     "先核清服务与配备记录完整的机构；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省中医药服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：中医馆挂牌率达标，实际服务量与人员配备未核。这周还得说明情况，你准备怎么办？\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，如实说明还没弄清的地方",
     "先核清服务与配备记录完整的机构；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国中医药发展规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：中医馆挂牌率达标，实际服务量与人员配备未核。这周还得说明情况，你准备怎么办？\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，如实说明还没弄清的地方",
     "先核清服务与配备记录完整的机构；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建设台账、服务量与人员配备",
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
    "text": "按服务能力核实建设成效，补齐人员，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清服务与配备记录完整的机构；余项立台账，逐项写明责任人和节点",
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
   "index": 13,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：中医馆挂牌率达标，实际服务量与人员配备未核。这周还得说明情况，你准备怎么办？",
   "basis": "建设台账、服务量与人员配备。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "health.F4.13.5",
  "line": "health",
  "ownerLine": "health",
  "title": "中医药服务能力：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "中医药服务能力：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：中医馆挂牌率达标，实际服务量与人员配备未核。有人建议先算完成、以后再补，你会怎么选？\n依据：建设台账、服务量与人员配备。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，没做完就继续处理",
     "先核清服务与配备记录完整的机构；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "中医药服务能力：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：中医馆挂牌率达标，实际服务量与人员配备未核。有人建议先算完成、以后再补，你会怎么选？\n依据：建设台账、服务量与人员配备。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，没做完就继续处理",
     "先核清服务与配备记录完整的机构；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省中医药服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：中医馆挂牌率达标，实际服务量与人员配备未核。有人建议先算完成、以后再补，你会怎么选？\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，没做完就继续处理",
     "先核清服务与配备记录完整的机构；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建设台账、服务量与人员配备",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国中医药发展规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：中医馆挂牌率达标，实际服务量与人员配备未核。有人建议先算完成、以后再补，你会怎么选？\n依据：建设台账、服务量与人员配备。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按服务能力核实建设成效，补齐人员，没做完就继续处理",
     "先核清服务与配备记录完整的机构；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建设台账、服务量与人员配备",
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
    "text": "按服务能力核实建设成效，补齐人员，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清服务与配备记录完整的机构；余项立台账，逐项写明责任人和节点",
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
   "index": 13,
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：中医馆挂牌率达标，实际服务量与人员配备未核。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "建设台账、服务量与人员配备。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "natres.F4.8.0",
  "line": "natres",
  "ownerLine": "natres",
  "title": "矿产督察整改：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "矿产督察整改：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：整改报告附治理照片，实际修复面积未实测。这周就要答复，你准备怎么办？\n依据：整改方案、治理记录与实测面积。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改",
     "先验收照片与实测一致的治理区；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "矿产督察整改：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：整改报告附治理照片，实际修复面积未实测。这周就要答复，你准备怎么办？\n依据：整改方案、治理记录与实测面积。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改",
     "先验收照片与实测一致的治理区；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域矿产督察整改评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：整改报告附治理照片，实际修复面积未实测。这周就要答复，你准备怎么办？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改",
     "先验收照片与实测一致的治理区；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国矿产督察规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：整改报告附治理照片，实际修复面积未实测。这周就要答复，你准备怎么办？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改",
     "先验收照片与实测一致的治理区；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、治理记录与实测面积",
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
    "text": "按修复方案实测面积，未完成的继续整改",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：整改报告附治理照片，实际修复面积未实测。这周就要答复，你准备怎么办？",
   "basis": "整改方案、治理记录与实测面积。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "natres.F4.8.1",
  "line": "natres",
  "ownerLine": "natres",
  "title": "矿产督察整改：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "矿产督察整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告附治理照片，实际修复面积未实测。人手只够做一部分，你打算怎么安排？\n依据：整改方案、治理记录与实测面积。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，再安排剩下的工作",
     "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "矿产督察整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告附治理照片，实际修复面积未实测。人手只够做一部分，你打算怎么安排？\n依据：整改方案、治理记录与实测面积。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，再安排剩下的工作",
     "先验收照片与实测一致的治理区；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域矿产督察整改评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告附治理照片，实际修复面积未实测。人手只够做一部分，你打算怎么安排？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，再安排剩下的工作",
     "先验收照片与实测一致的治理区；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国矿产督察规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：整改报告附治理照片，实际修复面积未实测。人手只够做一部分，你打算怎么安排？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，再安排剩下的工作",
     "先验收照片与实测一致的治理区；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、治理记录与实测面积",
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
    "text": "按修复方案实测面积，未完成的继续整改，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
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
   "issue": "新一轮工作要开始了，却发现：整改报告附治理照片，实际修复面积未实测。人手只够做一部分，你打算怎么安排？",
   "basis": "整改方案、治理记录与实测面积。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "natres.F4.8.2",
  "line": "natres",
  "ownerLine": "natres",
  "title": "矿产督察整改：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "矿产督察整改：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改报告附治理照片，实际修复面积未实测。你准备怎么向对方说明情况？\n依据：整改方案、治理记录与实测面积。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，回头问问是否真的解决",
     "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "矿产督察整改：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改报告附治理照片，实际修复面积未实测。你准备怎么向对方说明情况？\n依据：整改方案、治理记录与实测面积。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，回头问问是否真的解决",
     "先验收照片与实测一致的治理区；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域矿产督察整改评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：整改报告附治理照片，实际修复面积未实测。你准备怎么向对方说明情况？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，回头问问是否真的解决",
     "先验收照片与实测一致的治理区；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国矿产督察规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：整改报告附治理照片，实际修复面积未实测。你准备怎么向对方说明情况？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，回头问问是否真的解决",
     "先验收照片与实测一致的治理区；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、治理记录与实测面积",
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
  "cluster": "agri_water",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按修复方案实测面积，未完成的继续整改，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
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
   "line": "natres",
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
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改报告附治理照片，实际修复面积未实测。你准备怎么向对方说明情况？",
   "basis": "整改方案、治理记录与实测面积。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "natres.F4.8.3",
  "line": "natres",
  "ownerLine": "natres",
  "title": "矿产督察整改：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "矿产督察整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告附治理照片，实际修复面积未实测。工作卡在这里，等你拿主意。\n依据：整改方案、治理记录与实测面积。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，把双方分歧说清楚",
     "先验收照片与实测一致的治理区；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "矿产督察整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告附治理照片，实际修复面积未实测。工作卡在这里，等你拿主意。\n依据：整改方案、治理记录与实测面积。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，把双方分歧说清楚",
     "先验收照片与实测一致的治理区；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域矿产督察整改评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告附治理照片，实际修复面积未实测。工作卡在这里，等你拿主意。\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，把双方分歧说清楚",
     "先验收照片与实测一致的治理区；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国矿产督察规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：整改报告附治理照片，实际修复面积未实测。工作卡在这里，等你拿主意。\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，把双方分歧说清楚",
     "先验收照片与实测一致的治理区；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、治理记录与实测面积",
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
    "text": "按修复方案实测面积，未完成的继续整改，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：整改报告附治理照片，实际修复面积未实测。工作卡在这里，等你拿主意。",
   "basis": "整改方案、治理记录与实测面积。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "natres.F4.8.4",
  "line": "natres",
  "ownerLine": "natres",
  "title": "矿产督察整改：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "矿产督察整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告附治理照片，实际修复面积未实测。这周还得说明情况，你准备怎么办？\n依据：整改方案、治理记录与实测面积。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，如实说明还没弄清的地方",
     "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "矿产督察整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告附治理照片，实际修复面积未实测。这周还得说明情况，你准备怎么办？\n依据：整改方案、治理记录与实测面积。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，如实说明还没弄清的地方",
     "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域矿产督察整改评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告附治理照片，实际修复面积未实测。这周还得说明情况，你准备怎么办？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，如实说明还没弄清的地方",
     "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国矿产督察规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：整改报告附治理照片，实际修复面积未实测。这周还得说明情况，你准备怎么办？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，如实说明还没弄清的地方",
     "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、治理记录与实测面积",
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
    "text": "按修复方案实测面积，未完成的继续整改，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：整改报告附治理照片，实际修复面积未实测。这周还得说明情况，你准备怎么办？",
   "basis": "整改方案、治理记录与实测面积。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "natres.F4.8.5",
  "line": "natres",
  "ownerLine": "natres",
  "title": "矿产督察整改：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "矿产督察整改：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改报告附治理照片，实际修复面积未实测。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、治理记录与实测面积。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，没做完就继续处理",
     "先验收照片与实测一致的治理区；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "矿产督察整改：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：整改报告附治理照片，实际修复面积未实测。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、治理记录与实测面积。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，没做完就继续处理",
     "先验收照片与实测一致的治理区；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域矿产督察整改评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：整改报告附治理照片，实际修复面积未实测。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，没做完就继续处理",
     "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、治理记录与实测面积",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国矿产督察规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：整改报告附治理照片，实际修复面积未实测。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、治理记录与实测面积。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按修复方案实测面积，未完成的继续整改，没做完就继续处理",
     "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、治理记录与实测面积",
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
    "text": "按修复方案实测面积，未完成的继续整改，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收照片与实测一致的治理区；没办完的列张清单，写明谁接手、何时交",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：整改报告附治理照片，实际修复面积未实测。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "整改方案、治理记录与实测面积。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.13.0",
  "line": "mee",
  "ownerLine": "mee",
  "title": "自然保护地监管：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "自然保护地监管：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周就要答复，你准备怎么办？\n依据：销号台账、遥感图斑与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "自然保护地监管：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周就要答复，你准备怎么办？\n依据：销号台账、遥感图斑与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域保护地监督评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周就要答复，你准备怎么办？\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国自然保护地规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周就要答复，你准备怎么办？\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办",
     "先复核销号依据与现状一致的区域；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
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
    "text": "按现场核实销号质量，反弹的重新挂牌督办",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核销号依据与现状一致的区域；剩下的分期推进，每期定死时限",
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
   "index": 13,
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周就要答复，你准备怎么办？",
   "basis": "销号台账、遥感图斑与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.13.1",
  "line": "mee",
  "ownerLine": "mee",
  "title": "自然保护地监管：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "自然保护地监管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。人手只够做一部分，你打算怎么安排？\n依据：销号台账、遥感图斑与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，再安排剩下的工作",
     "先复核销号依据与现状一致的区域；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "自然保护地监管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。人手只够做一部分，你打算怎么安排？\n依据：销号台账、遥感图斑与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，再安排剩下的工作",
     "先复核销号依据与现状一致的区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域保护地监督评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。人手只够做一部分，你打算怎么安排？\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，再安排剩下的工作",
     "先复核销号依据与现状一致的区域；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国自然保护地规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。人手只够做一部分，你打算怎么安排？\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，再安排剩下的工作",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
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
    "text": "按现场核实销号质量，反弹的重新挂牌督办，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核销号依据与现状一致的区域；剩下的分期推进，每期定死时限",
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
   "index": 13,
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
   "issue": "新一轮工作要开始了，却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。人手只够做一部分，你打算怎么安排？",
   "basis": "销号台账、遥感图斑与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.13.3",
  "line": "mee",
  "ownerLine": "mee",
  "title": "自然保护地监管：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "自然保护地监管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：遥感问题图斑销号后实地反弹，跟踪机制缺失。工作卡在这里，等你拿主意。\n依据：销号台账、遥感图斑与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，把双方分歧说清楚",
     "先复核销号依据与现状一致的区域；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "自然保护地监管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：遥感问题图斑销号后实地反弹，跟踪机制缺失。工作卡在这里，等你拿主意。\n依据：销号台账、遥感图斑与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，把双方分歧说清楚",
     "先复核销号依据与现状一致的区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域保护地监督评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：遥感问题图斑销号后实地反弹，跟踪机制缺失。工作卡在这里，等你拿主意。\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，把双方分歧说清楚",
     "先复核销号依据与现状一致的区域；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国自然保护地规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：遥感问题图斑销号后实地反弹，跟踪机制缺失。工作卡在这里，等你拿主意。\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，把双方分歧说清楚",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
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
    "text": "按现场核实销号质量，反弹的重新挂牌督办，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核销号依据与现状一致的区域；剩下的分期推进，每期定死时限",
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
   "index": 13,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：遥感问题图斑销号后实地反弹，跟踪机制缺失。工作卡在这里，等你拿主意。",
   "basis": "销号台账、遥感图斑与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.13.4",
  "line": "mee",
  "ownerLine": "mee",
  "title": "自然保护地监管：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "自然保护地监管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周还得说明情况，你准备怎么办？\n依据：销号台账、遥感图斑与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，如实说明还没弄清的地方",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "自然保护地监管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周还得说明情况，你准备怎么办？\n依据：销号台账、遥感图斑与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，如实说明还没弄清的地方",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域保护地监督评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周还得说明情况，你准备怎么办？\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，如实说明还没弄清的地方",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国自然保护地规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周还得说明情况，你准备怎么办？\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，如实说明还没弄清的地方",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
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
    "text": "按现场核实销号质量，反弹的重新挂牌督办，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核销号依据与现状一致的区域；剩下的分期推进，每期定死时限",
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
   "index": 13,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：遥感问题图斑销号后实地反弹，跟踪机制缺失。这周还得说明情况，你准备怎么办？",
   "basis": "销号台账、遥感图斑与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "mee.F4.13.5",
  "line": "mee",
  "ownerLine": "mee",
  "title": "自然保护地监管：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "自然保护地监管：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：销号台账、遥感图斑与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，没做完就继续处理",
     "先复核销号依据与现状一致的区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "自然保护地监管：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：销号台账、遥感图斑与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，没做完就继续处理",
     "先复核销号依据与现状一致的区域；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域保护地监督评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，没做完就继续处理",
     "先复核销号依据与现状一致的区域；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国自然保护地规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：销号台账、遥感图斑与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按现场核实销号质量，反弹的重新挂牌督办，没做完就继续处理",
     "先复核销号依据与现状一致的区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "销号台账、遥感图斑与现场核查",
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
    "text": "按现场核实销号质量，反弹的重新挂牌督办，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核销号依据与现状一致的区域；剩下的分期推进，每期定死时限",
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
   "index": 13,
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：遥感问题图斑销号后实地反弹，跟踪机制缺失。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "销号台账、遥感图斑与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "water.F4.8.0",
  "line": "water",
  "ownerLine": "water",
  "title": "河湖长制落实：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "河湖长制落实：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：巡河把打卡次数当成问题发现，四乱整治未核。这周就要答复，你准备怎么办？\n依据：巡河记录、问题台账与整治销号。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问题整治核验履职，未整治的督办",
     "先督办问题明确且可对照的点位；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "河湖长制落实：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：巡河把打卡次数当成问题发现，四乱整治未核。这周就要答复，你准备怎么办？\n依据：巡河记录、问题台账与整治销号。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问题整治核验履职，未整治的督办",
     "先督办问题明确且可对照的点位；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域河湖长制评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：巡河把打卡次数当成问题发现，四乱整治未核。这周就要答复，你准备怎么办？\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问题整治核验履职，未整治的督办",
     "先督办问题明确且可对照的点位；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国河湖长制工作规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：巡河把打卡次数当成问题发现，四乱整治未核。这周就要答复，你准备怎么办？\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问题整治核验履职，未整治的督办",
     "先督办问题明确且可对照的点位；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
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
    "text": "按问题整治核验履职，未整治的督办",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先督办问题明确且可对照的点位；剩下的分期推进，每期定死时限",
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
   "line": "water",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：巡河把打卡次数当成问题发现，四乱整治未核。这周就要答复，你准备怎么办？",
   "basis": "巡河记录、问题台账与整治销号。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "water.F4.8.1",
  "line": "water",
  "ownerLine": "water",
  "title": "河湖长制落实：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "河湖长制落实：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：巡河把打卡次数当成问题发现，四乱整治未核。人手只够做一部分，你打算怎么安排？\n依据：巡河记录、问题台账与整治销号。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问题整治核验履职，未整治的督办，再安排剩下的工作",
     "先督办问题明确且可对照的点位；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "河湖长制落实：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：巡河把打卡次数当成问题发现，四乱整治未核。人手只够做一部分，你打算怎么安排？\n依据：巡河记录、问题台账与整治销号。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问题整治核验履职，未整治的督办，再安排剩下的工作",
     "先督办问题明确且可对照的点位；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域河湖长制评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：巡河把打卡次数当成问题发现，四乱整治未核。人手只够做一部分，你打算怎么安排？\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问题整治核验履职，未整治的督办，再安排剩下的工作",
     "先督办问题明确且可对照的点位；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国河湖长制工作规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：巡河把打卡次数当成问题发现，四乱整治未核。人手只够做一部分，你打算怎么安排？\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问题整治核验履职，未整治的督办，再安排剩下的工作",
     "先督办问题明确且可对照的点位；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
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
    "text": "按问题整治核验履职，未整治的督办，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先督办问题明确且可对照的点位；剩下的分期推进，每期定死时限",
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
   "line": "water",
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
   "issue": "新一轮工作要开始了，却发现：巡河把打卡次数当成问题发现，四乱整治未核。人手只够做一部分，你打算怎么安排？",
   "basis": "巡河记录、问题台账与整治销号。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "water.F4.8.3",
  "line": "water",
  "ownerLine": "water",
  "title": "河湖长制落实：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "河湖长制落实：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：巡河把打卡次数当成问题发现，四乱整治未核。工作卡在这里，等你拿主意。\n依据：巡河记录、问题台账与整治销号。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问题整治核验履职，未整治的督办，把双方分歧说清楚",
     "先督办问题明确且可对照的点位；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "河湖长制落实：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：巡河把打卡次数当成问题发现，四乱整治未核。工作卡在这里，等你拿主意。\n依据：巡河记录、问题台账与整治销号。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问题整治核验履职，未整治的督办，把双方分歧说清楚",
     "先督办问题明确且可对照的点位；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域河湖长制评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：巡河把打卡次数当成问题发现，四乱整治未核。工作卡在这里，等你拿主意。\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问题整治核验履职，未整治的督办，把双方分歧说清楚",
     "先督办问题明确且可对照的点位；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国河湖长制工作规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：巡河把打卡次数当成问题发现，四乱整治未核。工作卡在这里，等你拿主意。\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问题整治核验履职，未整治的督办，把双方分歧说清楚",
     "先督办问题明确且可对照的点位；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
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
    "text": "按问题整治核验履职，未整治的督办，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先督办问题明确且可对照的点位；剩下的分期推进，每期定死时限",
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
   "line": "water",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：巡河把打卡次数当成问题发现，四乱整治未核。工作卡在这里，等你拿主意。",
   "basis": "巡河记录、问题台账与整治销号。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "water.F4.8.4",
  "line": "water",
  "ownerLine": "water",
  "title": "河湖长制落实：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "河湖长制落实：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：巡河把打卡次数当成问题发现，四乱整治未核。这周还得说明情况，你准备怎么办？\n依据：巡河记录、问题台账与整治销号。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问题整治核验履职，未整治的督办，如实说明还没弄清的地方",
     "先督办问题明确且可对照的点位；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "河湖长制落实：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：巡河把打卡次数当成问题发现，四乱整治未核。这周还得说明情况，你准备怎么办？\n依据：巡河记录、问题台账与整治销号。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问题整治核验履职，未整治的督办，如实说明还没弄清的地方",
     "先督办问题明确且可对照的点位；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域河湖长制评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：巡河把打卡次数当成问题发现，四乱整治未核。这周还得说明情况，你准备怎么办？\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问题整治核验履职，未整治的督办，如实说明还没弄清的地方",
     "先督办问题明确且可对照的点位；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国河湖长制工作规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：巡河把打卡次数当成问题发现，四乱整治未核。这周还得说明情况，你准备怎么办？\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问题整治核验履职，未整治的督办，如实说明还没弄清的地方",
     "先督办问题明确且可对照的点位；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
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
    "text": "按问题整治核验履职，未整治的督办，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先督办问题明确且可对照的点位；剩下的分期推进，每期定死时限",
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
   "line": "water",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：巡河把打卡次数当成问题发现，四乱整治未核。这周还得说明情况，你准备怎么办？",
   "basis": "巡河记录、问题台账与整治销号。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "water.F4.8.5",
  "line": "water",
  "ownerLine": "water",
  "title": "河湖长制落实：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "河湖长制落实：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：巡河把打卡次数当成问题发现，四乱整治未核。有人建议先算完成、以后再补，你会怎么选？\n依据：巡河记录、问题台账与整治销号。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问题整治核验履职，未整治的督办，没做完就继续处理",
     "先督办问题明确且可对照的点位；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "河湖长制落实：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：巡河把打卡次数当成问题发现，四乱整治未核。有人建议先算完成、以后再补，你会怎么选？\n依据：巡河记录、问题台账与整治销号。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问题整治核验履职，未整治的督办，没做完就继续处理",
     "先督办问题明确且可对照的点位；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域河湖长制评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：巡河把打卡次数当成问题发现，四乱整治未核。有人建议先算完成、以后再补，你会怎么选？\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问题整治核验履职，未整治的督办，没做完就继续处理",
     "先督办问题明确且可对照的点位；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国河湖长制工作规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：巡河把打卡次数当成问题发现，四乱整治未核。有人建议先算完成、以后再补，你会怎么选？\n依据：巡河记录、问题台账与整治销号。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问题整治核验履职，未整治的督办，没做完就继续处理",
     "先督办问题明确且可对照的点位；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "巡河记录、问题台账与整治销号",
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
    "text": "按问题整治核验履职，未整治的督办，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先督办问题明确且可对照的点位；剩下的分期推进，每期定死时限",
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
   "line": "water",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：巡河把打卡次数当成问题发现，四乱整治未核。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "巡河记录、问题台账与整治销号。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "data.F4.14.0",
  "line": "data",
  "ownerLine": "data",
  "title": "数据安全事件处置：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据安全事件处置：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：事件把止损当成处置完成，溯源整改未做。这周就要答复，你准备怎么办？\n依据：事件报告、溯源记录与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按溯源核清原因，依法报告和整改",
     "先整改原因明确且可验证的漏洞；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据安全事件处置：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：事件把止损当成处置完成，溯源整改未做。这周就要答复，你准备怎么办？\n依据：事件报告、溯源记录与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按溯源核清原因，依法报告和整改",
     "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据安全事件评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：事件把止损当成处置完成，溯源整改未做。这周就要答复，你准备怎么办？\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按溯源核清原因，依法报告和整改",
     "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国数据安全事件规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：事件把止损当成处置完成，溯源整改未做。这周就要答复，你准备怎么办？\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按溯源核清原因，依法报告和整改",
     "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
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
    "text": "按溯源核清原因，依法报告和整改",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：事件把止损当成处置完成，溯源整改未做。这周就要答复，你准备怎么办？",
   "basis": "事件报告、溯源记录与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "data.F4.14.1",
  "line": "data",
  "ownerLine": "data",
  "title": "数据安全事件处置：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "数据安全事件处置：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：事件把止损当成处置完成，溯源整改未做。人手只够做一部分，你打算怎么安排？\n依据：事件报告、溯源记录与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按溯源核清原因，依法报告和整改，再安排剩下的工作",
     "先整改原因明确且可验证的漏洞；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "数据安全事件处置：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：事件把止损当成处置完成，溯源整改未做。人手只够做一部分，你打算怎么安排？\n依据：事件报告、溯源记录与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按溯源核清原因，依法报告和整改，再安排剩下的工作",
     "先整改原因明确且可验证的漏洞；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域数据安全事件评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：事件把止损当成处置完成，溯源整改未做。人手只够做一部分，你打算怎么安排？\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按溯源核清原因，依法报告和整改，再安排剩下的工作",
     "先整改原因明确且可验证的漏洞；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国数据安全事件规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：事件把止损当成处置完成，溯源整改未做。人手只够做一部分，你打算怎么安排？\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按溯源核清原因，依法报告和整改，再安排剩下的工作",
     "先整改原因明确且可验证的漏洞；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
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
    "text": "按溯源核清原因，依法报告和整改，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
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
   "issue": "新一轮工作要开始了，却发现：事件把止损当成处置完成，溯源整改未做。人手只够做一部分，你打算怎么安排？",
   "basis": "事件报告、溯源记录与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "data.F4.14.3",
  "line": "data",
  "ownerLine": "data",
  "title": "数据安全事件处置：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "数据安全事件处置：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：事件把止损当成处置完成，溯源整改未做。工作卡在这里，等你拿主意。\n依据：事件报告、溯源记录与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按溯源核清原因，依法报告和整改，把双方分歧说清楚",
     "先整改原因明确且可验证的漏洞；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "数据安全事件处置：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：事件把止损当成处置完成，溯源整改未做。工作卡在这里，等你拿主意。\n依据：事件报告、溯源记录与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按溯源核清原因，依法报告和整改，把双方分歧说清楚",
     "先整改原因明确且可验证的漏洞；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域数据安全事件评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：事件把止损当成处置完成，溯源整改未做。工作卡在这里，等你拿主意。\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按溯源核清原因，依法报告和整改，把双方分歧说清楚",
     "先整改原因明确且可验证的漏洞；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国数据安全事件规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：事件把止损当成处置完成，溯源整改未做。工作卡在这里，等你拿主意。\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按溯源核清原因，依法报告和整改，把双方分歧说清楚",
     "先整改原因明确且可验证的漏洞；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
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
    "text": "按溯源核清原因，依法报告和整改，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：事件把止损当成处置完成，溯源整改未做。工作卡在这里，等你拿主意。",
   "basis": "事件报告、溯源记录与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "data.F4.14.4",
  "line": "data",
  "ownerLine": "data",
  "title": "数据安全事件处置：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "数据安全事件处置：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：事件把止损当成处置完成，溯源整改未做。这周还得说明情况，你准备怎么办？\n依据：事件报告、溯源记录与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按溯源核清原因，依法报告和整改，如实说明还没弄清的地方",
     "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "数据安全事件处置：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：事件把止损当成处置完成，溯源整改未做。这周还得说明情况，你准备怎么办？\n依据：事件报告、溯源记录与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按溯源核清原因，依法报告和整改，如实说明还没弄清的地方",
     "先整改原因明确且可验证的漏洞；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域数据安全事件评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：事件把止损当成处置完成，溯源整改未做。这周还得说明情况，你准备怎么办？\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按溯源核清原因，依法报告和整改，如实说明还没弄清的地方",
     "先整改原因明确且可验证的漏洞；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国数据安全事件规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：事件把止损当成处置完成，溯源整改未做。这周还得说明情况，你准备怎么办？\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按溯源核清原因，依法报告和整改，如实说明还没弄清的地方",
     "先整改原因明确且可验证的漏洞；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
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
    "text": "按溯源核清原因，依法报告和整改，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：事件把止损当成处置完成，溯源整改未做。这周还得说明情况，你准备怎么办？",
   "basis": "事件报告、溯源记录与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "data.F4.14.5",
  "line": "data",
  "ownerLine": "data",
  "title": "数据安全事件处置：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "数据安全事件处置：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：事件把止损当成处置完成，溯源整改未做。有人建议先算完成、以后再补，你会怎么选？\n依据：事件报告、溯源记录与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按溯源核清原因，依法报告和整改，没做完就继续处理",
     "先整改原因明确且可验证的漏洞；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "数据安全事件处置：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：事件把止损当成处置完成，溯源整改未做。有人建议先算完成、以后再补，你会怎么选？\n依据：事件报告、溯源记录与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按溯源核清原因，依法报告和整改，没做完就继续处理",
     "先整改原因明确且可验证的漏洞；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域数据安全事件评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：事件把止损当成处置完成，溯源整改未做。有人建议先算完成、以后再补，你会怎么选？\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按溯源核清原因，依法报告和整改，没做完就继续处理",
     "先整改原因明确且可验证的漏洞；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国数据安全事件规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：事件把止损当成处置完成，溯源整改未做。有人建议先算完成、以后再补，你会怎么选？\n依据：事件报告、溯源记录与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按溯源核清原因，依法报告和整改，没做完就继续处理",
     "先整改原因明确且可验证的漏洞；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "事件报告、溯源记录与整改台账",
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
    "text": "按溯源核清原因，依法报告和整改，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改原因明确且可验证的漏洞；余下部分定好承办人和完成时限",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：事件把止损当成处置完成，溯源整改未做。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "事件报告、溯源记录与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "prop.F4.10.0",
  "line": "prop",
  "ownerLine": "prop",
  "title": "舆情监测处置：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "舆情监测处置：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：处置把关注下降当成化解，源头问题未解决。这周就要答复，你准备怎么办？\n依据：舆情记录、回应措施与源头整改。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按源头整改核清处置，如实回应",
     "先整改源头明确且可解决的问题；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "舆情监测处置：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：处置把关注下降当成化解，源头问题未解决。这周就要答复，你准备怎么办？\n依据：舆情记录、回应措施与源头整改。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按源头整改核清处置，如实回应",
     "先整改源头明确且可解决的问题；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域舆情处置评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：处置把关注下降当成化解，源头问题未解决。这周就要答复，你准备怎么办？\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按源头整改核清处置，如实回应",
     "先整改源头明确且可解决的问题；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国舆情应对规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：处置把关注下降当成化解，源头问题未解决。这周就要答复，你准备怎么办？\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按源头整改核清处置，如实回应",
     "先整改源头明确且可解决的问题；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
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
    "text": "按源头整改核清处置，如实回应",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改源头明确且可解决的问题；没办完的列张清单，写明谁接手、何时交",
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
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：处置把关注下降当成化解，源头问题未解决。这周就要答复，你准备怎么办？",
   "basis": "舆情记录、回应措施与源头整改。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "prop.F4.10.1",
  "line": "prop",
  "ownerLine": "prop",
  "title": "舆情监测处置：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "舆情监测处置：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：处置把关注下降当成化解，源头问题未解决。人手只够做一部分，你打算怎么安排？\n依据：舆情记录、回应措施与源头整改。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按源头整改核清处置，如实回应，再安排剩下的工作",
     "先整改源头明确且可解决的问题；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "舆情监测处置：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：处置把关注下降当成化解，源头问题未解决。人手只够做一部分，你打算怎么安排？\n依据：舆情记录、回应措施与源头整改。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按源头整改核清处置，如实回应，再安排剩下的工作",
     "先整改源头明确且可解决的问题；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域舆情处置评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：处置把关注下降当成化解，源头问题未解决。人手只够做一部分，你打算怎么安排？\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按源头整改核清处置，如实回应，再安排剩下的工作",
     "先整改源头明确且可解决的问题；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国舆情应对规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：处置把关注下降当成化解，源头问题未解决。人手只够做一部分，你打算怎么安排？\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按源头整改核清处置，如实回应，再安排剩下的工作",
     "先整改源头明确且可解决的问题；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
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
    "text": "按源头整改核清处置，如实回应，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改源头明确且可解决的问题；没办完的列张清单，写明谁接手、何时交",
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
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：处置把关注下降当成化解，源头问题未解决。人手只够做一部分，你打算怎么安排？",
   "basis": "舆情记录、回应措施与源头整改。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "prop.F4.10.3",
  "line": "prop",
  "ownerLine": "prop",
  "title": "舆情监测处置：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "舆情监测处置：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：处置把关注下降当成化解，源头问题未解决。工作卡在这里，等你拿主意。\n依据：舆情记录、回应措施与源头整改。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按源头整改核清处置，如实回应，把双方分歧说清楚",
     "先整改源头明确且可解决的问题；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "舆情监测处置：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：处置把关注下降当成化解，源头问题未解决。工作卡在这里，等你拿主意。\n依据：舆情记录、回应措施与源头整改。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按源头整改核清处置，如实回应，把双方分歧说清楚",
     "先整改源头明确且可解决的问题；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域舆情处置评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：处置把关注下降当成化解，源头问题未解决。工作卡在这里，等你拿主意。\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按源头整改核清处置，如实回应，把双方分歧说清楚",
     "先整改源头明确且可解决的问题；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国舆情应对规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：处置把关注下降当成化解，源头问题未解决。工作卡在这里，等你拿主意。\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按源头整改核清处置，如实回应，把双方分歧说清楚",
     "先整改源头明确且可解决的问题；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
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
    "text": "按源头整改核清处置，如实回应，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改源头明确且可解决的问题；没办完的列张清单，写明谁接手、何时交",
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
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：处置把关注下降当成化解，源头问题未解决。工作卡在这里，等你拿主意。",
   "basis": "舆情记录、回应措施与源头整改。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "prop.F4.10.4",
  "line": "prop",
  "ownerLine": "prop",
  "title": "舆情监测处置：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "舆情监测处置：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：处置把关注下降当成化解，源头问题未解决。这周还得说明情况，你准备怎么办？\n依据：舆情记录、回应措施与源头整改。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按源头整改核清处置，如实回应，如实说明还没弄清的地方",
     "先整改源头明确且可解决的问题；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "舆情监测处置：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：处置把关注下降当成化解，源头问题未解决。这周还得说明情况，你准备怎么办？\n依据：舆情记录、回应措施与源头整改。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按源头整改核清处置，如实回应，如实说明还没弄清的地方",
     "先整改源头明确且可解决的问题；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域舆情处置评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：处置把关注下降当成化解，源头问题未解决。这周还得说明情况，你准备怎么办？\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按源头整改核清处置，如实回应，如实说明还没弄清的地方",
     "先整改源头明确且可解决的问题；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国舆情应对规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：处置把关注下降当成化解，源头问题未解决。这周还得说明情况，你准备怎么办？\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按源头整改核清处置，如实回应，如实说明还没弄清的地方",
     "先整改源头明确且可解决的问题；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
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
    "text": "按源头整改核清处置，如实回应，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改源头明确且可解决的问题；没办完的列张清单，写明谁接手、何时交",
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
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：处置把关注下降当成化解，源头问题未解决。这周还得说明情况，你准备怎么办？",
   "basis": "舆情记录、回应措施与源头整改。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "prop.F4.10.5",
  "line": "prop",
  "ownerLine": "prop",
  "title": "舆情监测处置：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "舆情监测处置：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：处置把关注下降当成化解，源头问题未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：舆情记录、回应措施与源头整改。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按源头整改核清处置，如实回应，没做完就继续处理",
     "先整改源头明确且可解决的问题；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "舆情监测处置：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：处置把关注下降当成化解，源头问题未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：舆情记录、回应措施与源头整改。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按源头整改核清处置，如实回应，没做完就继续处理",
     "先整改源头明确且可解决的问题；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域舆情处置评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：处置把关注下降当成化解，源头问题未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按源头整改核清处置，如实回应，没做完就继续处理",
     "先整改源头明确且可解决的问题；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国舆情应对规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：处置把关注下降当成化解，源头问题未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：舆情记录、回应措施与源头整改。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按源头整改核清处置，如实回应，没做完就继续处理",
     "先整改源头明确且可解决的问题；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "舆情记录、回应措施与源头整改",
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
    "text": "按源头整改核清处置，如实回应，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改源头明确且可解决的问题；没办完的列张清单，写明谁接手、何时交",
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
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：处置把关注下降当成化解，源头问题未解决。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "舆情记录、回应措施与源头整改。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "polaff.F4.13.0",
  "line": "polaff",
  "ownerLine": "polaff",
  "title": "平安市场创建：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "平安市场创建：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：创建把挂牌当成达标，日常防范措施未核。这周就要答复，你准备怎么办？\n依据：创建台账、防范措施与案件数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查",
     "先复查案件数据完整的市场；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "平安市场创建：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：创建把挂牌当成达标，日常防范措施未核。这周就要答复，你准备怎么办？\n依据：创建台账、防范措施与案件数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查",
     "先复查案件数据完整的市场；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省平安市场评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：创建把挂牌当成达标，日常防范措施未核。这周就要答复，你准备怎么办？\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查",
     "先复查案件数据完整的市场；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国平安创建规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：创建把挂牌当成达标，日常防范措施未核。这周就要答复，你准备怎么办？\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查",
     "先复查案件数据完整的市场；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "创建台账、防范措施与案件数据",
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
    "text": "按案件核清防范效果，动态复查",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查案件数据完整的市场；余项立台账，逐项写明责任人和节点",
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
   "index": 13,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：创建把挂牌当成达标，日常防范措施未核。这周就要答复，你准备怎么办？",
   "basis": "创建台账、防范措施与案件数据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "polaff.F4.13.1",
  "line": "polaff",
  "ownerLine": "polaff",
  "title": "平安市场创建：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "平安市场创建：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：创建把挂牌当成达标，日常防范措施未核。人手只够做一部分，你打算怎么安排？\n依据：创建台账、防范措施与案件数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，再安排剩下的工作",
     "先复查案件数据完整的市场；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "平安市场创建：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：创建把挂牌当成达标，日常防范措施未核。人手只够做一部分，你打算怎么安排？\n依据：创建台账、防范措施与案件数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，再安排剩下的工作",
     "先复查案件数据完整的市场；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省平安市场评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：创建把挂牌当成达标，日常防范措施未核。人手只够做一部分，你打算怎么安排？\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，再安排剩下的工作",
     "先复查案件数据完整的市场；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国平安创建规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：创建把挂牌当成达标，日常防范措施未核。人手只够做一部分，你打算怎么安排？\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，再安排剩下的工作",
     "先复查案件数据完整的市场；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "创建台账、防范措施与案件数据",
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
    "text": "按案件核清防范效果，动态复查，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查案件数据完整的市场；余下部分定好承办人和完成时限",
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
   "index": 13,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：创建把挂牌当成达标，日常防范措施未核。人手只够做一部分，你打算怎么安排？",
   "basis": "创建台账、防范措施与案件数据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "polaff.F4.13.3",
  "line": "polaff",
  "ownerLine": "polaff",
  "title": "平安市场创建：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "平安市场创建：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：创建把挂牌当成达标，日常防范措施未核。工作卡在这里，等你拿主意。\n依据：创建台账、防范措施与案件数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，把双方分歧说清楚",
     "先复查案件数据完整的市场；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "平安市场创建：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：创建把挂牌当成达标，日常防范措施未核。工作卡在这里，等你拿主意。\n依据：创建台账、防范措施与案件数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，把双方分歧说清楚",
     "先复查案件数据完整的市场；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省平安市场评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：创建把挂牌当成达标，日常防范措施未核。工作卡在这里，等你拿主意。\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，把双方分歧说清楚",
     "先复查案件数据完整的市场；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国平安创建规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：创建把挂牌当成达标，日常防范措施未核。工作卡在这里，等你拿主意。\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，把双方分歧说清楚",
     "先复查案件数据完整的市场；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "创建台账、防范措施与案件数据",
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
    "text": "按案件核清防范效果，动态复查，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查案件数据完整的市场；余下部分定好承办人和完成时限",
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
   "index": 13,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：创建把挂牌当成达标，日常防范措施未核。工作卡在这里，等你拿主意。",
   "basis": "创建台账、防范措施与案件数据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "polaff.F4.13.4",
  "line": "polaff",
  "ownerLine": "polaff",
  "title": "平安市场创建：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "平安市场创建：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：创建把挂牌当成达标，日常防范措施未核。这周还得说明情况，你准备怎么办？\n依据：创建台账、防范措施与案件数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，如实说明还没弄清的地方",
     "先复查案件数据完整的市场；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "平安市场创建：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：创建把挂牌当成达标，日常防范措施未核。这周还得说明情况，你准备怎么办？\n依据：创建台账、防范措施与案件数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，如实说明还没弄清的地方",
     "先复查案件数据完整的市场；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省平安市场评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：创建把挂牌当成达标，日常防范措施未核。这周还得说明情况，你准备怎么办？\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，如实说明还没弄清的地方",
     "先复查案件数据完整的市场；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国平安创建规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：创建把挂牌当成达标，日常防范措施未核。这周还得说明情况，你准备怎么办？\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，如实说明还没弄清的地方",
     "先复查案件数据完整的市场；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "创建台账、防范措施与案件数据",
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
    "text": "按案件核清防范效果，动态复查，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查案件数据完整的市场；余下部分定好承办人和完成时限",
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
   "index": 13,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：创建把挂牌当成达标，日常防范措施未核。这周还得说明情况，你准备怎么办？",
   "basis": "创建台账、防范措施与案件数据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "polaff.F4.13.5",
  "line": "polaff",
  "ownerLine": "polaff",
  "title": "平安市场创建：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "平安市场创建：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：创建把挂牌当成达标，日常防范措施未核。有人建议先算完成、以后再补，你会怎么选？\n依据：创建台账、防范措施与案件数据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，没做完就继续处理",
     "先复查案件数据完整的市场；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "平安市场创建：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：创建把挂牌当成达标，日常防范措施未核。有人建议先算完成、以后再补，你会怎么选？\n依据：创建台账、防范措施与案件数据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，没做完就继续处理",
     "先复查案件数据完整的市场；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省平安市场评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：创建把挂牌当成达标，日常防范措施未核。有人建议先算完成、以后再补，你会怎么选？\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，没做完就继续处理",
     "先复查案件数据完整的市场；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "创建台账、防范措施与案件数据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国平安创建规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：创建把挂牌当成达标，日常防范措施未核。有人建议先算完成、以后再补，你会怎么选？\n依据：创建台账、防范措施与案件数据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按案件核清防范效果，动态复查，没做完就继续处理",
     "先复查案件数据完整的市场；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "创建台账、防范措施与案件数据",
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
    "text": "按案件核清防范效果，动态复查，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查案件数据完整的市场；没办完的列张清单，写明谁接手、何时交",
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
   "index": 13,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：创建把挂牌当成达标，日常防范措施未核。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "创建台账、防范措施与案件数据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "united.F4.12.0",
  "line": "united",
  "ownerLine": "united",
  "title": "新的社会阶层实践创新：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "新的社会阶层实践创新：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：创新把基地挂牌当成活动开展，常态化项目缺失。这周就要答复，你准备怎么办？\n依据：基地台账、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按活动核清运行，培育常态项目",
     "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "新的社会阶层实践创新：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：创新把基地挂牌当成活动开展，常态化项目缺失。这周就要答复，你准备怎么办？\n依据：基地台账、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按活动核清运行，培育常态项目",
     "先培育参与记录完整的活动品牌；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域新阶层实践评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：创新把基地挂牌当成活动开展，常态化项目缺失。这周就要答复，你准备怎么办？\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按活动核清运行，培育常态项目",
     "先培育参与记录完整的活动品牌；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国新的社会阶层实践规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：创新把基地挂牌当成活动开展，常态化项目缺失。这周就要答复，你准备怎么办？\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按活动核清运行，培育常态项目",
     "先培育参与记录完整的活动品牌；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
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
    "text": "按活动核清运行，培育常态项目",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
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
   "index": 12,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：创新把基地挂牌当成活动开展，常态化项目缺失。这周就要答复，你准备怎么办？",
   "basis": "基地台账、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "united.F4.12.1",
  "line": "united",
  "ownerLine": "united",
  "title": "新的社会阶层实践创新：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "新的社会阶层实践创新：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：创新把基地挂牌当成活动开展，常态化项目缺失。人手只够做一部分，你打算怎么安排？\n依据：基地台账、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按活动核清运行，培育常态项目，再安排剩下的工作",
     "先培育参与记录完整的活动品牌；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "新的社会阶层实践创新：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：创新把基地挂牌当成活动开展，常态化项目缺失。人手只够做一部分，你打算怎么安排？\n依据：基地台账、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按活动核清运行，培育常态项目，再安排剩下的工作",
     "先培育参与记录完整的活动品牌；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域新阶层实践评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：创新把基地挂牌当成活动开展，常态化项目缺失。人手只够做一部分，你打算怎么安排？\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按活动核清运行，培育常态项目，再安排剩下的工作",
     "先培育参与记录完整的活动品牌；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国新的社会阶层实践规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：创新把基地挂牌当成活动开展，常态化项目缺失。人手只够做一部分，你打算怎么安排？\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按活动核清运行，培育常态项目，再安排剩下的工作",
     "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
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
    "text": "按活动核清运行，培育常态项目，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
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
   "index": 12,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：创新把基地挂牌当成活动开展，常态化项目缺失。人手只够做一部分，你打算怎么安排？",
   "basis": "基地台账、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "united.F4.12.3",
  "line": "united",
  "ownerLine": "united",
  "title": "新的社会阶层实践创新：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "新的社会阶层实践创新：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：创新把基地挂牌当成活动开展，常态化项目缺失。工作卡在这里，等你拿主意。\n依据：基地台账、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按活动核清运行，培育常态项目，把双方分歧说清楚",
     "先培育参与记录完整的活动品牌；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "新的社会阶层实践创新：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：创新把基地挂牌当成活动开展，常态化项目缺失。工作卡在这里，等你拿主意。\n依据：基地台账、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按活动核清运行，培育常态项目，把双方分歧说清楚",
     "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域新阶层实践评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：创新把基地挂牌当成活动开展，常态化项目缺失。工作卡在这里，等你拿主意。\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按活动核清运行，培育常态项目，把双方分歧说清楚",
     "先培育参与记录完整的活动品牌；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国新的社会阶层实践规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：创新把基地挂牌当成活动开展，常态化项目缺失。工作卡在这里，等你拿主意。\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按活动核清运行，培育常态项目，把双方分歧说清楚",
     "先培育参与记录完整的活动品牌；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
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
    "text": "按活动核清运行，培育常态项目，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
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
   "index": 12,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：创新把基地挂牌当成活动开展，常态化项目缺失。工作卡在这里，等你拿主意。",
   "basis": "基地台账、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "united.F4.12.4",
  "line": "united",
  "ownerLine": "united",
  "title": "新的社会阶层实践创新：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "新的社会阶层实践创新：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：创新把基地挂牌当成活动开展，常态化项目缺失。这周还得说明情况，你准备怎么办？\n依据：基地台账、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按活动核清运行，培育常态项目，如实说明还没弄清的地方",
     "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "新的社会阶层实践创新：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：创新把基地挂牌当成活动开展，常态化项目缺失。这周还得说明情况，你准备怎么办？\n依据：基地台账、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按活动核清运行，培育常态项目，如实说明还没弄清的地方",
     "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域新阶层实践评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：创新把基地挂牌当成活动开展，常态化项目缺失。这周还得说明情况，你准备怎么办？\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按活动核清运行，培育常态项目，如实说明还没弄清的地方",
     "先培育参与记录完整的活动品牌；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国新的社会阶层实践规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：创新把基地挂牌当成活动开展，常态化项目缺失。这周还得说明情况，你准备怎么办？\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按活动核清运行，培育常态项目，如实说明还没弄清的地方",
     "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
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
    "text": "按活动核清运行，培育常态项目，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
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
   "index": 12,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：创新把基地挂牌当成活动开展，常态化项目缺失。这周还得说明情况，你准备怎么办？",
   "basis": "基地台账、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "united.F4.12.5",
  "line": "united",
  "ownerLine": "united",
  "title": "新的社会阶层实践创新：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "新的社会阶层实践创新：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：创新把基地挂牌当成活动开展，常态化项目缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：基地台账、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按活动核清运行，培育常态项目，没做完就继续处理",
     "先培育参与记录完整的活动品牌；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "新的社会阶层实践创新：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：创新把基地挂牌当成活动开展，常态化项目缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：基地台账、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按活动核清运行，培育常态项目，没做完就继续处理",
     "先培育参与记录完整的活动品牌；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域新阶层实践评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：创新把基地挂牌当成活动开展，常态化项目缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按活动核清运行，培育常态项目，没做完就继续处理",
     "先培育参与记录完整的活动品牌；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国新的社会阶层实践规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：创新把基地挂牌当成活动开展，常态化项目缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：基地台账、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按活动核清运行，培育常态项目，没做完就继续处理",
     "先培育参与记录完整的活动品牌；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "基地台账、活动记录与参与反馈",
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
    "text": "按活动核清运行，培育常态项目，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先培育参与记录完整的活动品牌；余项立台账，逐项写明责任人和节点",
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
   "index": 12,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：创新把基地挂牌当成活动开展，常态化项目缺失。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "基地台账、活动记录与参与反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.8.0",
  "line": "office",
  "ownerLine": "office",
  "title": "督查督办立项：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "督查督办立项：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：立项把任务分解当成督查启动，跟踪问效未开展。这周就要答复，你准备怎么办？\n依据：立项台账、跟踪记录与问效报告。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问效核清督查实效，防止空转",
     "先问效证据完整且临近节点的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "督查督办立项：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：立项把任务分解当成督查启动，跟踪问效未开展。这周就要答复，你准备怎么办？\n依据：立项台账、跟踪记录与问效报告。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问效核清督查实效，防止空转",
     "先问效证据完整且临近节点的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域督查立项评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：立项把任务分解当成督查启动，跟踪问效未开展。这周就要答复，你准备怎么办？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问效核清督查实效，防止空转",
     "先问效证据完整且临近节点的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国督查工作规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：立项把任务分解当成督查启动，跟踪问效未开展。这周就要答复，你准备怎么办？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问效核清督查实效，防止空转",
     "先问效证据完整且临近节点的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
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
    "text": "按问效核清督查实效，防止空转",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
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
  "achievement": "office",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：立项把任务分解当成督查启动，跟踪问效未开展。这周就要答复，你准备怎么办？",
   "basis": "立项台账、跟踪记录与问效报告。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.8.1",
  "line": "office",
  "ownerLine": "office",
  "title": "督查督办立项：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "督查督办立项：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：立项把任务分解当成督查启动，跟踪问效未开展。人手只够做一部分，你打算怎么安排？\n依据：立项台账、跟踪记录与问效报告。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问效核清督查实效，防止空转，再安排剩下的工作",
     "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "督查督办立项：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：立项把任务分解当成督查启动，跟踪问效未开展。人手只够做一部分，你打算怎么安排？\n依据：立项台账、跟踪记录与问效报告。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问效核清督查实效，防止空转，再安排剩下的工作",
     "先问效证据完整且临近节点的任务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域督查立项评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：立项把任务分解当成督查启动，跟踪问效未开展。人手只够做一部分，你打算怎么安排？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问效核清督查实效，防止空转，再安排剩下的工作",
     "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国督查工作规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：立项把任务分解当成督查启动，跟踪问效未开展。人手只够做一部分，你打算怎么安排？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问效核清督查实效，防止空转，再安排剩下的工作",
     "先问效证据完整且临近节点的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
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
    "text": "按问效核清督查实效，防止空转，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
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
  "achievement": "office",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：立项把任务分解当成督查启动，跟踪问效未开展。人手只够做一部分，你打算怎么安排？",
   "basis": "立项台账、跟踪记录与问效报告。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.8.2",
  "line": "office",
  "ownerLine": "office",
  "title": "督查督办立项：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "督查督办立项：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：立项把任务分解当成督查启动，跟踪问效未开展。你准备怎么向对方说明情况？\n依据：立项台账、跟踪记录与问效报告。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问效核清督查实效，防止空转，回头问问是否真的解决",
     "先问效证据完整且临近节点的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "督查督办立项：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：立项把任务分解当成督查启动，跟踪问效未开展。你准备怎么向对方说明情况？\n依据：立项台账、跟踪记录与问效报告。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问效核清督查实效，防止空转，回头问问是否真的解决",
     "先问效证据完整且临近节点的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域督查立项评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：立项把任务分解当成督查启动，跟踪问效未开展。你准备怎么向对方说明情况？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问效核清督查实效，防止空转，回头问问是否真的解决",
     "先问效证据完整且临近节点的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国督查工作规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：立项把任务分解当成督查启动，跟踪问效未开展。你准备怎么向对方说明情况？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问效核清督查实效，防止空转，回头问问是否真的解决",
     "先问效证据完整且临近节点的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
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
    "text": "按问效核清督查实效，防止空转，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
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
  "achievement": "office",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：立项把任务分解当成督查启动，跟踪问效未开展。你准备怎么向对方说明情况？",
   "basis": "立项台账、跟踪记录与问效报告。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.8.3",
  "line": "office",
  "ownerLine": "office",
  "title": "督查督办立项：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "督查督办立项：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：立项把任务分解当成督查启动，跟踪问效未开展。工作卡在这里，等你拿主意。\n依据：立项台账、跟踪记录与问效报告。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问效核清督查实效，防止空转，把双方分歧说清楚",
     "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "督查督办立项：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：立项把任务分解当成督查启动，跟踪问效未开展。工作卡在这里，等你拿主意。\n依据：立项台账、跟踪记录与问效报告。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问效核清督查实效，防止空转，把双方分歧说清楚",
     "先问效证据完整且临近节点的任务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域督查立项评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：立项把任务分解当成督查启动，跟踪问效未开展。工作卡在这里，等你拿主意。\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问效核清督查实效，防止空转，把双方分歧说清楚",
     "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国督查工作规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：立项把任务分解当成督查启动，跟踪问效未开展。工作卡在这里，等你拿主意。\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问效核清督查实效，防止空转，把双方分歧说清楚",
     "先问效证据完整且临近节点的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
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
    "text": "按问效核清督查实效，防止空转，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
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
  "achievement": "office",
  "foundationDaily": true,
  "portfolio": true,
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
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：立项把任务分解当成督查启动，跟踪问效未开展。工作卡在这里，等你拿主意。",
   "basis": "立项台账、跟踪记录与问效报告。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.8.4",
  "line": "office",
  "ownerLine": "office",
  "title": "督查督办立项：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "督查督办立项：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：立项把任务分解当成督查启动，跟踪问效未开展。这周还得说明情况，你准备怎么办？\n依据：立项台账、跟踪记录与问效报告。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问效核清督查实效，防止空转，如实说明还没弄清的地方",
     "先问效证据完整且临近节点的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "督查督办立项：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：立项把任务分解当成督查启动，跟踪问效未开展。这周还得说明情况，你准备怎么办？\n依据：立项台账、跟踪记录与问效报告。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问效核清督查实效，防止空转，如实说明还没弄清的地方",
     "先问效证据完整且临近节点的任务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域督查立项评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：立项把任务分解当成督查启动，跟踪问效未开展。这周还得说明情况，你准备怎么办？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问效核清督查实效，防止空转，如实说明还没弄清的地方",
     "先问效证据完整且临近节点的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国督查工作规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：立项把任务分解当成督查启动，跟踪问效未开展。这周还得说明情况，你准备怎么办？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问效核清督查实效，防止空转，如实说明还没弄清的地方",
     "先问效证据完整且临近节点的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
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
    "text": "按问效核清督查实效，防止空转，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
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
  "achievement": "office",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：立项把任务分解当成督查启动，跟踪问效未开展。这周还得说明情况，你准备怎么办？",
   "basis": "立项台账、跟踪记录与问效报告。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "office.F4.8.5",
  "line": "office",
  "ownerLine": "office",
  "title": "督查督办立项：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "督查督办立项：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：立项把任务分解当成督查启动，跟踪问效未开展。有人建议先算完成、以后再补，你会怎么选？\n依据：立项台账、跟踪记录与问效报告。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按问效核清督查实效，防止空转，没做完就继续处理",
     "先问效证据完整且临近节点的任务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "督查督办立项：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：立项把任务分解当成督查启动，跟踪问效未开展。有人建议先算完成、以后再补，你会怎么选？\n依据：立项台账、跟踪记录与问效报告。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按问效核清督查实效，防止空转，没做完就继续处理",
     "先问效证据完整且临近节点的任务；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域督查立项评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：立项把任务分解当成督查启动，跟踪问效未开展。有人建议先算完成、以后再补，你会怎么选？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按问效核清督查实效，防止空转，没做完就继续处理",
     "先问效证据完整且临近节点的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国督查工作规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：立项把任务分解当成督查启动，跟踪问效未开展。有人建议先算完成、以后再补，你会怎么选？\n依据：立项台账、跟踪记录与问效报告。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按问效核清督查实效，防止空转，没做完就继续处理",
     "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "立项台账、跟踪记录与问效报告",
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
    "text": "按问效核清督查实效，防止空转，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先问效证据完整且临近节点的任务；余下部分定好承办人和完成时限",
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
  "achievement": "office",
  "foundationDaily": true,
  "portfolio": false,
  "vkeys": [
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：立项把任务分解当成督查启动，跟踪问效未开展。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "立项台账、跟踪记录与问效报告。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.7.0",
  "line": "justice",
  "ownerLine": "justice",
  "title": "行政复议应诉：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "行政复议应诉：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：应诉把答辩提交当成履职，败诉整改未落实。这周就要答复，你准备怎么办？\n依据：答辩材料、败诉案件与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按败诉原因落实整改，源头规范执法",
     "先整改败诉原因明确且可规范的执法环节；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "行政复议应诉：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：应诉把答辩提交当成履职，败诉整改未落实。这周就要答复，你准备怎么办？\n依据：答辩材料、败诉案件与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按败诉原因落实整改，源头规范执法",
     "先整改败诉原因明确且可规范的执法环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省复议应诉评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：应诉把答辩提交当成履职，败诉整改未落实。这周就要答复，你准备怎么办？\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按败诉原因落实整改，源头规范执法",
     "先整改败诉原因明确且可规范的执法环节；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国行政复议应诉规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：应诉把答辩提交当成履职，败诉整改未落实。这周就要答复，你准备怎么办？\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按败诉原因落实整改，源头规范执法",
     "先整改败诉原因明确且可规范的执法环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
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
    "text": "按败诉原因落实整改，源头规范执法",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改败诉原因明确且可规范的执法环节；剩余事项排好先后，责任落到具体的人",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：应诉把答辩提交当成履职，败诉整改未落实。这周就要答复，你准备怎么办？",
   "basis": "答辩材料、败诉案件与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.7.1",
  "line": "justice",
  "ownerLine": "justice",
  "title": "行政复议应诉：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "行政复议应诉：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：应诉把答辩提交当成履职，败诉整改未落实。人手只够做一部分，你打算怎么安排？\n依据：答辩材料、败诉案件与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，再安排剩下的工作",
     "先整改败诉原因明确且可规范的执法环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "行政复议应诉：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：应诉把答辩提交当成履职，败诉整改未落实。人手只够做一部分，你打算怎么安排？\n依据：答辩材料、败诉案件与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，再安排剩下的工作",
     "先整改败诉原因明确且可规范的执法环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省复议应诉评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：应诉把答辩提交当成履职，败诉整改未落实。人手只够做一部分，你打算怎么安排？\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，再安排剩下的工作",
     "先整改败诉原因明确且可规范的执法环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国行政复议应诉规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：应诉把答辩提交当成履职，败诉整改未落实。人手只够做一部分，你打算怎么安排？\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，再安排剩下的工作",
     "先整改败诉原因明确且可规范的执法环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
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
    "text": "按败诉原因落实整改，源头规范执法，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改败诉原因明确且可规范的执法环节；剩余事项排好先后，责任落到具体的人",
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
   "issue": "新一轮工作要开始了，却发现：应诉把答辩提交当成履职，败诉整改未落实。人手只够做一部分，你打算怎么安排？",
   "basis": "答辩材料、败诉案件与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.7.3",
  "line": "justice",
  "ownerLine": "justice",
  "title": "行政复议应诉：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "行政复议应诉：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：应诉把答辩提交当成履职，败诉整改未落实。工作卡在这里，等你拿主意。\n依据：答辩材料、败诉案件与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，把双方分歧说清楚",
     "先整改败诉原因明确且可规范的执法环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "行政复议应诉：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：应诉把答辩提交当成履职，败诉整改未落实。工作卡在这里，等你拿主意。\n依据：答辩材料、败诉案件与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，把双方分歧说清楚",
     "先整改败诉原因明确且可规范的执法环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省复议应诉评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：应诉把答辩提交当成履职，败诉整改未落实。工作卡在这里，等你拿主意。\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，把双方分歧说清楚",
     "先整改败诉原因明确且可规范的执法环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国行政复议应诉规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：应诉把答辩提交当成履职，败诉整改未落实。工作卡在这里，等你拿主意。\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，把双方分歧说清楚",
     "先整改败诉原因明确且可规范的执法环节；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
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
    "text": "按败诉原因落实整改，源头规范执法，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改败诉原因明确且可规范的执法环节；剩余事项排好先后，责任落到具体的人",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：应诉把答辩提交当成履职，败诉整改未落实。工作卡在这里，等你拿主意。",
   "basis": "答辩材料、败诉案件与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.7.4",
  "line": "justice",
  "ownerLine": "justice",
  "title": "行政复议应诉：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "行政复议应诉：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：应诉把答辩提交当成履职，败诉整改未落实。这周还得说明情况，你准备怎么办？\n依据：答辩材料、败诉案件与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，如实说明还没弄清的地方",
     "先整改败诉原因明确且可规范的执法环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "行政复议应诉：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：应诉把答辩提交当成履职，败诉整改未落实。这周还得说明情况，你准备怎么办？\n依据：答辩材料、败诉案件与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，如实说明还没弄清的地方",
     "先整改败诉原因明确且可规范的执法环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省复议应诉评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：应诉把答辩提交当成履职，败诉整改未落实。这周还得说明情况，你准备怎么办？\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，如实说明还没弄清的地方",
     "先整改败诉原因明确且可规范的执法环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国行政复议应诉规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：应诉把答辩提交当成履职，败诉整改未落实。这周还得说明情况，你准备怎么办？\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，如实说明还没弄清的地方",
     "先整改败诉原因明确且可规范的执法环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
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
    "text": "按败诉原因落实整改，源头规范执法，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改败诉原因明确且可规范的执法环节；剩余事项排好先后，责任落到具体的人",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：应诉把答辩提交当成履职，败诉整改未落实。这周还得说明情况，你准备怎么办？",
   "basis": "答辩材料、败诉案件与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "justice.F4.7.5",
  "line": "justice",
  "ownerLine": "justice",
  "title": "行政复议应诉：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "行政复议应诉：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：应诉把答辩提交当成履职，败诉整改未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：答辩材料、败诉案件与整改台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，没做完就继续处理",
     "先整改败诉原因明确且可规范的执法环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "行政复议应诉：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：应诉把答辩提交当成履职，败诉整改未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：答辩材料、败诉案件与整改台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，没做完就继续处理",
     "先整改败诉原因明确且可规范的执法环节；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省复议应诉评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：应诉把答辩提交当成履职，败诉整改未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，没做完就继续处理",
     "先整改败诉原因明确且可规范的执法环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国行政复议应诉规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：应诉把答辩提交当成履职，败诉整改未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：答辩材料、败诉案件与整改台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按败诉原因落实整改，源头规范执法，没做完就继续处理",
     "先整改败诉原因明确且可规范的执法环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "答辩材料、败诉案件与整改台账",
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
    "text": "按败诉原因落实整改，源头规范执法，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整改败诉原因明确且可规范的执法环节；剩余事项排好先后，责任落到具体的人",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：应诉把答辩提交当成履职，败诉整改未落实。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "答辩材料、败诉案件与整改台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.10.0",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改约谈：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "审计整改约谈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：约谈把表态承诺当成整改，后续跟踪未安排。这周就要答复，你准备怎么办？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按跟踪核清整改落实，未改的移交",
     "先跟踪承诺明确且可验证的事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "审计整改约谈：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：约谈把表态承诺当成整改，后续跟踪未安排。这周就要答复，你准备怎么办？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按跟踪核清整改落实，未改的移交",
     "先跟踪承诺明确且可验证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域审计整改约谈：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：约谈把表态承诺当成整改，后续跟踪未安排。这周就要答复，你准备怎么办？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按跟踪核清整改落实，未改的移交",
     "先跟踪承诺明确且可验证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国审计整改约谈规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：约谈把表态承诺当成整改，后续跟踪未安排。这周就要答复，你准备怎么办？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按跟踪核清整改落实，未改的移交",
     "先跟踪承诺明确且可验证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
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
    "text": "按跟踪核清整改落实，未改的移交",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：约谈把表态承诺当成整改，后续跟踪未安排。这周就要答复，你准备怎么办？",
   "basis": "约谈记录、整改承诺与跟踪台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.10.1",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改约谈：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "审计整改约谈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：约谈把表态承诺当成整改，后续跟踪未安排。人手只够做一部分，你打算怎么安排？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，再安排剩下的工作",
     "先跟踪承诺明确且可验证的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "审计整改约谈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：约谈把表态承诺当成整改，后续跟踪未安排。人手只够做一部分，你打算怎么安排？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，再安排剩下的工作",
     "先跟踪承诺明确且可验证的事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域审计整改约谈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：约谈把表态承诺当成整改，后续跟踪未安排。人手只够做一部分，你打算怎么安排？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，再安排剩下的工作",
     "先跟踪承诺明确且可验证的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国审计整改约谈规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：约谈把表态承诺当成整改，后续跟踪未安排。人手只够做一部分，你打算怎么安排？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，再安排剩下的工作",
     "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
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
    "text": "按跟踪核清整改落实，未改的移交，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "issue": "新一轮工作要开始了，却发现：约谈把表态承诺当成整改，后续跟踪未安排。人手只够做一部分，你打算怎么安排？",
   "basis": "约谈记录、整改承诺与跟踪台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.10.2",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改约谈：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "审计整改约谈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：约谈把表态承诺当成整改，后续跟踪未安排。你准备怎么向对方说明情况？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，回头问问是否真的解决",
     "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "审计整改约谈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：约谈把表态承诺当成整改，后续跟踪未安排。你准备怎么向对方说明情况？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，回头问问是否真的解决",
     "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域审计整改约谈：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：约谈把表态承诺当成整改，后续跟踪未安排。你准备怎么向对方说明情况？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，回头问问是否真的解决",
     "先跟踪承诺明确且可验证的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国审计整改约谈规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：约谈把表态承诺当成整改，后续跟踪未安排。你准备怎么向对方说明情况？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，回头问问是否真的解决",
     "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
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
    "text": "按跟踪核清整改落实，未改的移交，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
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
   "line": "audit",
   "index": 10,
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
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：约谈把表态承诺当成整改，后续跟踪未安排。你准备怎么向对方说明情况？",
   "basis": "约谈记录、整改承诺与跟踪台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.10.3",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改约谈：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "审计整改约谈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：约谈把表态承诺当成整改，后续跟踪未安排。工作卡在这里，等你拿主意。\n依据：约谈记录、整改承诺与跟踪台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，把双方分歧说清楚",
     "先跟踪承诺明确且可验证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "审计整改约谈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：约谈把表态承诺当成整改，后续跟踪未安排。工作卡在这里，等你拿主意。\n依据：约谈记录、整改承诺与跟踪台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，把双方分歧说清楚",
     "先跟踪承诺明确且可验证的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域审计整改约谈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：约谈把表态承诺当成整改，后续跟踪未安排。工作卡在这里，等你拿主意。\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，把双方分歧说清楚",
     "先跟踪承诺明确且可验证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国审计整改约谈规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：约谈把表态承诺当成整改，后续跟踪未安排。工作卡在这里，等你拿主意。\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，把双方分歧说清楚",
     "先跟踪承诺明确且可验证的事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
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
    "text": "按跟踪核清整改落实，未改的移交，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：约谈把表态承诺当成整改，后续跟踪未安排。工作卡在这里，等你拿主意。",
   "basis": "约谈记录、整改承诺与跟踪台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.10.4",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改约谈：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "审计整改约谈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：约谈把表态承诺当成整改，后续跟踪未安排。这周还得说明情况，你准备怎么办？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，如实说明还没弄清的地方",
     "先跟踪承诺明确且可验证的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "审计整改约谈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：约谈把表态承诺当成整改，后续跟踪未安排。这周还得说明情况，你准备怎么办？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，如实说明还没弄清的地方",
     "先跟踪承诺明确且可验证的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域审计整改约谈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：约谈把表态承诺当成整改，后续跟踪未安排。这周还得说明情况，你准备怎么办？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，如实说明还没弄清的地方",
     "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国审计整改约谈规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：约谈把表态承诺当成整改，后续跟踪未安排。这周还得说明情况，你准备怎么办？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，如实说明还没弄清的地方",
     "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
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
    "text": "按跟踪核清整改落实，未改的移交，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：约谈把表态承诺当成整改，后续跟踪未安排。这周还得说明情况，你准备怎么办？",
   "basis": "约谈记录、整改承诺与跟踪台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.10.5",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改约谈：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "审计整改约谈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：约谈把表态承诺当成整改，后续跟踪未安排。有人建议先算完成、以后再补，你会怎么选？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，没做完就继续处理",
     "先跟踪承诺明确且可验证的事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "审计整改约谈：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：约谈把表态承诺当成整改，后续跟踪未安排。有人建议先算完成、以后再补，你会怎么选？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，没做完就继续处理",
     "先跟踪承诺明确且可验证的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域审计整改约谈：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：约谈把表态承诺当成整改，后续跟踪未安排。有人建议先算完成、以后再补，你会怎么选？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，没做完就继续处理",
     "先跟踪承诺明确且可验证的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国审计整改约谈规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：约谈把表态承诺当成整改，后续跟踪未安排。有人建议先算完成、以后再补，你会怎么选？\n依据：约谈记录、整改承诺与跟踪台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按跟踪核清整改落实，未改的移交，没做完就继续处理",
     "先跟踪承诺明确且可验证的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "约谈记录、整改承诺与跟踪台账",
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
    "text": "按跟踪核清整改落实，未改的移交，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪承诺明确且可验证的事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：约谈把表态承诺当成整改，后续跟踪未安排。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "约谈记录、整改承诺与跟踪台账。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.14.0",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改台账管理：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "审计整改台账管理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：台账把销号申请当成整改完成，佐证材料未审。这周就要答复，你准备怎么办？\n依据：销号申请、佐证材料与现场复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号",
     "先复核佐证完整且可现场验证的销号；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "审计整改台账管理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：台账把销号申请当成整改完成，佐证材料未审。这周就要答复，你准备怎么办？\n依据：销号申请、佐证材料与现场复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号",
     "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域整改台账评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：台账把销号申请当成整改完成，佐证材料未审。这周就要答复，你准备怎么办？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号",
     "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国审计整改管理规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：台账把销号申请当成整改完成，佐证材料未审。这周就要答复，你准备怎么办？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号",
     "先复核佐证完整且可现场验证的销号；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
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
    "text": "按佐证核清整改真实，不予虚假销号",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：台账把销号申请当成整改完成，佐证材料未审。这周就要答复，你准备怎么办？",
   "basis": "销号申请、佐证材料与现场复核。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.14.1",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改台账管理：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "审计整改台账管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：台账把销号申请当成整改完成，佐证材料未审。人手只够做一部分，你打算怎么安排？\n依据：销号申请、佐证材料与现场复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，再安排剩下的工作",
     "先复核佐证完整且可现场验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "审计整改台账管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：台账把销号申请当成整改完成，佐证材料未审。人手只够做一部分，你打算怎么安排？\n依据：销号申请、佐证材料与现场复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，再安排剩下的工作",
     "先复核佐证完整且可现场验证的销号；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域整改台账评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：台账把销号申请当成整改完成，佐证材料未审。人手只够做一部分，你打算怎么安排？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，再安排剩下的工作",
     "先复核佐证完整且可现场验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国审计整改管理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：台账把销号申请当成整改完成，佐证材料未审。人手只够做一部分，你打算怎么安排？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，再安排剩下的工作",
     "先复核佐证完整且可现场验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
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
    "text": "按佐证核清整改真实，不予虚假销号，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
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
   "issue": "新一轮工作要开始了，却发现：台账把销号申请当成整改完成，佐证材料未审。人手只够做一部分，你打算怎么安排？",
   "basis": "销号申请、佐证材料与现场复核。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.14.2",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改台账管理：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "审计整改台账管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：台账把销号申请当成整改完成，佐证材料未审。你准备怎么向对方说明情况？\n依据：销号申请、佐证材料与现场复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，回头问问是否真的解决",
     "先复核佐证完整且可现场验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "审计整改台账管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：台账把销号申请当成整改完成，佐证材料未审。你准备怎么向对方说明情况？\n依据：销号申请、佐证材料与现场复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，回头问问是否真的解决",
     "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域整改台账评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：台账把销号申请当成整改完成，佐证材料未审。你准备怎么向对方说明情况？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，回头问问是否真的解决",
     "先复核佐证完整且可现场验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国审计整改管理规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：台账把销号申请当成整改完成，佐证材料未审。你准备怎么向对方说明情况？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，回头问问是否真的解决",
     "先复核佐证完整且可现场验证的销号；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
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
    "text": "按佐证核清整改真实，不予虚假销号，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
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
   "line": "audit",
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
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：台账把销号申请当成整改完成，佐证材料未审。你准备怎么向对方说明情况？",
   "basis": "销号申请、佐证材料与现场复核。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.14.3",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改台账管理：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "审计整改台账管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：台账把销号申请当成整改完成，佐证材料未审。工作卡在这里，等你拿主意。\n依据：销号申请、佐证材料与现场复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，把双方分歧说清楚",
     "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "审计整改台账管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：台账把销号申请当成整改完成，佐证材料未审。工作卡在这里，等你拿主意。\n依据：销号申请、佐证材料与现场复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，把双方分歧说清楚",
     "先复核佐证完整且可现场验证的销号；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域整改台账评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：台账把销号申请当成整改完成，佐证材料未审。工作卡在这里，等你拿主意。\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，把双方分歧说清楚",
     "先复核佐证完整且可现场验证的销号；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国审计整改管理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：台账把销号申请当成整改完成，佐证材料未审。工作卡在这里，等你拿主意。\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，把双方分歧说清楚",
     "先复核佐证完整且可现场验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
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
    "text": "按佐证核清整改真实，不予虚假销号，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：台账把销号申请当成整改完成，佐证材料未审。工作卡在这里，等你拿主意。",
   "basis": "销号申请、佐证材料与现场复核。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.14.4",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改台账管理：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "审计整改台账管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：台账把销号申请当成整改完成，佐证材料未审。这周还得说明情况，你准备怎么办？\n依据：销号申请、佐证材料与现场复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，如实说明还没弄清的地方",
     "先复核佐证完整且可现场验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "审计整改台账管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：台账把销号申请当成整改完成，佐证材料未审。这周还得说明情况，你准备怎么办？\n依据：销号申请、佐证材料与现场复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，如实说明还没弄清的地方",
     "先复核佐证完整且可现场验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域整改台账评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：台账把销号申请当成整改完成，佐证材料未审。这周还得说明情况，你准备怎么办？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，如实说明还没弄清的地方",
     "先复核佐证完整且可现场验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国审计整改管理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：台账把销号申请当成整改完成，佐证材料未审。这周还得说明情况，你准备怎么办？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，如实说明还没弄清的地方",
     "先复核佐证完整且可现场验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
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
    "text": "按佐证核清整改真实，不予虚假销号，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：台账把销号申请当成整改完成，佐证材料未审。这周还得说明情况，你准备怎么办？",
   "basis": "销号申请、佐证材料与现场复核。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "audit.F4.14.5",
  "line": "audit",
  "ownerLine": "audit",
  "title": "审计整改台账管理：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "审计整改台账管理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：台账把销号申请当成整改完成，佐证材料未审。有人建议先算完成、以后再补，你会怎么选？\n依据：销号申请、佐证材料与现场复核。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，没做完就继续处理",
     "先复核佐证完整且可现场验证的销号；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "审计整改台账管理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：台账把销号申请当成整改完成，佐证材料未审。有人建议先算完成、以后再补，你会怎么选？\n依据：销号申请、佐证材料与现场复核。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，没做完就继续处理",
     "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域整改台账评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：台账把销号申请当成整改完成，佐证材料未审。有人建议先算完成、以后再补，你会怎么选？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，没做完就继续处理",
     "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国审计整改管理规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：台账把销号申请当成整改完成，佐证材料未审。有人建议先算完成、以后再补，你会怎么选？\n依据：销号申请、佐证材料与现场复核。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按佐证核清整改真实，不予虚假销号，没做完就继续处理",
     "先复核佐证完整且可现场验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "销号申请、佐证材料与现场复核",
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
    "text": "按佐证核清整改真实，不予虚假销号，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核佐证完整且可现场验证的销号；未完成部分约好交接时间和经办人",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：台账把销号申请当成整改完成，佐证材料未审。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "销号申请、佐证材料与现场复核。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "npc.F4.6.0",
  "line": "npc",
  "ownerLine": "npc",
  "title": "代表联络站运行：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "代表联络站运行：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：联络站把挂牌建成当成发挥作用，接待记录缺失。这周就要答复，你准备怎么办？\n依据：建设台账、接待记录与意见办理。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按接待核清运行实效，规范登记",
     "先规范接待记录完整且诉求集中的站点；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "代表联络站运行：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：联络站把挂牌建成当成发挥作用，接待记录缺失。这周就要答复，你准备怎么办？\n依据：建设台账、接待记录与意见办理。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按接待核清运行实效，规范登记",
     "先规范接待记录完整且诉求集中的站点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域代表联络站评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：联络站把挂牌建成当成发挥作用，接待记录缺失。这周就要答复，你准备怎么办？\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按接待核清运行实效，规范登记",
     "先规范接待记录完整且诉求集中的站点；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国代表联络站规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：联络站把挂牌建成当成发挥作用，接待记录缺失。这周就要答复，你准备怎么办？\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按接待核清运行实效，规范登记",
     "先规范接待记录完整且诉求集中的站点；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建设台账、接待记录与意见办理",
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
    "text": "按接待核清运行实效，规范登记",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先规范接待记录完整且诉求集中的站点；余项立台账，逐项写明责任人和节点",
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
   "index": 6,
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
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：联络站把挂牌建成当成发挥作用，接待记录缺失。这周就要答复，你准备怎么办？",
   "basis": "建设台账、接待记录与意见办理。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "npc.F4.6.1",
  "line": "npc",
  "ownerLine": "npc",
  "title": "代表联络站运行：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "代表联络站运行：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。人手只够做一部分，你打算怎么安排？\n依据：建设台账、接待记录与意见办理。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按接待核清运行实效，规范登记，再安排剩下的工作",
     "先规范接待记录完整且诉求集中的站点；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "代表联络站运行：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。人手只够做一部分，你打算怎么安排？\n依据：建设台账、接待记录与意见办理。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按接待核清运行实效，规范登记，再安排剩下的工作",
     "先规范接待记录完整且诉求集中的站点；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域代表联络站评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。人手只够做一部分，你打算怎么安排？\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按接待核清运行实效，规范登记，再安排剩下的工作",
     "先规范接待记录完整且诉求集中的站点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国代表联络站规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。人手只够做一部分，你打算怎么安排？\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按接待核清运行实效，规范登记，再安排剩下的工作",
     "先规范接待记录完整且诉求集中的站点；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建设台账、接待记录与意见办理",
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
    "text": "按接待核清运行实效，规范登记，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先规范接待记录完整且诉求集中的站点；余项立台账，逐项写明责任人和节点",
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
   "line": "npc",
   "index": 6,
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
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。人手只够做一部分，你打算怎么安排？",
   "basis": "建设台账、接待记录与意见办理。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "npc.F4.6.3",
  "line": "npc",
  "ownerLine": "npc",
  "title": "代表联络站运行：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "代表联络站运行：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联络站把挂牌建成当成发挥作用，接待记录缺失。工作卡在这里，等你拿主意。\n依据：建设台账、接待记录与意见办理。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按接待核清运行实效，规范登记，把双方分歧说清楚",
     "先规范接待记录完整且诉求集中的站点；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "代表联络站运行：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联络站把挂牌建成当成发挥作用，接待记录缺失。工作卡在这里，等你拿主意。\n依据：建设台账、接待记录与意见办理。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按接待核清运行实效，规范登记，把双方分歧说清楚",
     "先规范接待记录完整且诉求集中的站点；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域代表联络站评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联络站把挂牌建成当成发挥作用，接待记录缺失。工作卡在这里，等你拿主意。\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按接待核清运行实效，规范登记，把双方分歧说清楚",
     "先规范接待记录完整且诉求集中的站点；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国代表联络站规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联络站把挂牌建成当成发挥作用，接待记录缺失。工作卡在这里，等你拿主意。\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按接待核清运行实效，规范登记，把双方分歧说清楚",
     "先规范接待记录完整且诉求集中的站点；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建设台账、接待记录与意见办理",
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
    "text": "按接待核清运行实效，规范登记，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先规范接待记录完整且诉求集中的站点；余项立台账，逐项写明责任人和节点",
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
   "line": "npc",
   "index": 6,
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
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：联络站把挂牌建成当成发挥作用，接待记录缺失。工作卡在这里，等你拿主意。",
   "basis": "建设台账、接待记录与意见办理。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "npc.F4.6.4",
  "line": "npc",
  "ownerLine": "npc",
  "title": "代表联络站运行：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "代表联络站运行：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联络站把挂牌建成当成发挥作用，接待记录缺失。这周还得说明情况，你准备怎么办？\n依据：建设台账、接待记录与意见办理。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按接待核清运行实效，规范登记，如实说明还没弄清的地方",
     "先规范接待记录完整且诉求集中的站点；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "代表联络站运行：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联络站把挂牌建成当成发挥作用，接待记录缺失。这周还得说明情况，你准备怎么办？\n依据：建设台账、接待记录与意见办理。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按接待核清运行实效，规范登记，如实说明还没弄清的地方",
     "先规范接待记录完整且诉求集中的站点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域代表联络站评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联络站把挂牌建成当成发挥作用，接待记录缺失。这周还得说明情况，你准备怎么办？\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按接待核清运行实效，规范登记，如实说明还没弄清的地方",
     "先规范接待记录完整且诉求集中的站点；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国代表联络站规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联络站把挂牌建成当成发挥作用，接待记录缺失。这周还得说明情况，你准备怎么办？\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按接待核清运行实效，规范登记，如实说明还没弄清的地方",
     "先规范接待记录完整且诉求集中的站点；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建设台账、接待记录与意见办理",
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
    "text": "按接待核清运行实效，规范登记，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先规范接待记录完整且诉求集中的站点；余项立台账，逐项写明责任人和节点",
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
   "index": 6,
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
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：联络站把挂牌建成当成发挥作用，接待记录缺失。这周还得说明情况，你准备怎么办？",
   "basis": "建设台账、接待记录与意见办理。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "npc.F4.6.5",
  "line": "npc",
  "ownerLine": "npc",
  "title": "代表联络站运行：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "代表联络站运行：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：建设台账、接待记录与意见办理。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按接待核清运行实效，规范登记，没做完就继续处理",
     "先规范接待记录完整且诉求集中的站点；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "代表联络站运行：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：建设台账、接待记录与意见办理。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按接待核清运行实效，规范登记，没做完就继续处理",
     "先规范接待记录完整且诉求集中的站点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域代表联络站评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按接待核清运行实效，规范登记，没做完就继续处理",
     "先规范接待记录完整且诉求集中的站点；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建设台账、接待记录与意见办理",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国代表联络站规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：建设台账、接待记录与意见办理。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按接待核清运行实效，规范登记，没做完就继续处理",
     "先规范接待记录完整且诉求集中的站点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建设台账、接待记录与意见办理",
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
    "text": "按接待核清运行实效，规范登记，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先规范接待记录完整且诉求集中的站点；余项立台账，逐项写明责任人和节点",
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
   "line": "npc",
   "index": 6,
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
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：联络站把挂牌建成当成发挥作用，接待记录缺失。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "建设台账、接待记录与意见办理。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.8.0",
  "line": "proc",
  "ownerLine": "proc",
  "title": "检察建议落实回访：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "检察建议落实回访：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：回访把收到回复当成落实，整改实效未核。这周就要答复，你准备怎么办？\n依据：回复文书、整改台账与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进",
     "先核查整改明确且可现场验证的建议；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "检察建议落实回访：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：回访把收到回复当成落实，整改实效未核。这周就要答复，你准备怎么办？\n依据：回复文书、整改台账与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进",
     "先核查整改明确且可现场验证的建议；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域检察建议回访：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：回访把收到回复当成落实，整改实效未核。这周就要答复，你准备怎么办？\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进",
     "先核查整改明确且可现场验证的建议；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国检察建议工作规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：回访把收到回复当成落实，整改实效未核。这周就要答复，你准备怎么办？\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进",
     "先核查整改明确且可现场验证的建议；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "回复文书、整改台账与现场核查",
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
    "text": "按核查核清整改实效，持续跟进",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查整改明确且可现场验证的建议；余项立台账，逐项写明责任人和节点",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：回访把收到回复当成落实，整改实效未核。这周就要答复，你准备怎么办？",
   "basis": "回复文书、整改台账与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.8.1",
  "line": "proc",
  "ownerLine": "proc",
  "title": "检察建议落实回访：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "检察建议落实回访：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：回访把收到回复当成落实，整改实效未核。人手只够做一部分，你打算怎么安排？\n依据：回复文书、整改台账与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，再安排剩下的工作",
     "先核查整改明确且可现场验证的建议；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "检察建议落实回访：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：回访把收到回复当成落实，整改实效未核。人手只够做一部分，你打算怎么安排？\n依据：回复文书、整改台账与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，再安排剩下的工作",
     "先核查整改明确且可现场验证的建议；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域检察建议回访：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：回访把收到回复当成落实，整改实效未核。人手只够做一部分，你打算怎么安排？\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，再安排剩下的工作",
     "先核查整改明确且可现场验证的建议；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国检察建议工作规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：回访把收到回复当成落实，整改实效未核。人手只够做一部分，你打算怎么安排？\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，再安排剩下的工作",
     "先核查整改明确且可现场验证的建议；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "回复文书、整改台账与现场核查",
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
    "text": "按核查核清整改实效，持续跟进，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查整改明确且可现场验证的建议；余项立台账，逐项写明责任人和节点",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：回访把收到回复当成落实，整改实效未核。人手只够做一部分，你打算怎么安排？",
   "basis": "回复文书、整改台账与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.8.3",
  "line": "proc",
  "ownerLine": "proc",
  "title": "检察建议落实回访：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "检察建议落实回访：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：回访把收到回复当成落实，整改实效未核。工作卡在这里，等你拿主意。\n依据：回复文书、整改台账与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，把双方分歧说清楚",
     "先核查整改明确且可现场验证的建议；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "检察建议落实回访：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：回访把收到回复当成落实，整改实效未核。工作卡在这里，等你拿主意。\n依据：回复文书、整改台账与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，把双方分歧说清楚",
     "先核查整改明确且可现场验证的建议；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域检察建议回访：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：回访把收到回复当成落实，整改实效未核。工作卡在这里，等你拿主意。\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，把双方分歧说清楚",
     "先核查整改明确且可现场验证的建议；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国检察建议工作规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：回访把收到回复当成落实，整改实效未核。工作卡在这里，等你拿主意。\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，把双方分歧说清楚",
     "先核查整改明确且可现场验证的建议；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "回复文书、整改台账与现场核查",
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
    "text": "按核查核清整改实效，持续跟进，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查整改明确且可现场验证的建议；余项立台账，逐项写明责任人和节点",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：回访把收到回复当成落实，整改实效未核。工作卡在这里，等你拿主意。",
   "basis": "回复文书、整改台账与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.8.4",
  "line": "proc",
  "ownerLine": "proc",
  "title": "检察建议落实回访：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "检察建议落实回访：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：回访把收到回复当成落实，整改实效未核。这周还得说明情况，你准备怎么办？\n依据：回复文书、整改台账与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，如实说明还没弄清的地方",
     "先核查整改明确且可现场验证的建议；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "检察建议落实回访：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：回访把收到回复当成落实，整改实效未核。这周还得说明情况，你准备怎么办？\n依据：回复文书、整改台账与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，如实说明还没弄清的地方",
     "先核查整改明确且可现场验证的建议；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域检察建议回访：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：回访把收到回复当成落实，整改实效未核。这周还得说明情况，你准备怎么办？\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，如实说明还没弄清的地方",
     "先核查整改明确且可现场验证的建议；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国检察建议工作规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：回访把收到回复当成落实，整改实效未核。这周还得说明情况，你准备怎么办？\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，如实说明还没弄清的地方",
     "先核查整改明确且可现场验证的建议；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "回复文书、整改台账与现场核查",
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
    "text": "按核查核清整改实效，持续跟进，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查整改明确且可现场验证的建议；余项立台账，逐项写明责任人和节点",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：回访把收到回复当成落实，整改实效未核。这周还得说明情况，你准备怎么办？",
   "basis": "回复文书、整改台账与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.8.5",
  "line": "proc",
  "ownerLine": "proc",
  "title": "检察建议落实回访：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "检察建议落实回访：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：回访把收到回复当成落实，整改实效未核。有人建议先算完成、以后再补，你会怎么选？\n依据：回复文书、整改台账与现场核查。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，没做完就继续处理",
     "先核查整改明确且可现场验证的建议；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "检察建议落实回访：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：回访把收到回复当成落实，整改实效未核。有人建议先算完成、以后再补，你会怎么选？\n依据：回复文书、整改台账与现场核查。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，没做完就继续处理",
     "先核查整改明确且可现场验证的建议；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域检察建议回访：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：回访把收到回复当成落实，整改实效未核。有人建议先算完成、以后再补，你会怎么选？\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，没做完就继续处理",
     "先核查整改明确且可现场验证的建议；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "回复文书、整改台账与现场核查",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国检察建议工作规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：回访把收到回复当成落实，整改实效未核。有人建议先算完成、以后再补，你会怎么选？\n依据：回复文书、整改台账与现场核查。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按核查核清整改实效，持续跟进，没做完就继续处理",
     "先核查整改明确且可现场验证的建议；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "回复文书、整改台账与现场核查",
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
    "text": "按核查核清整改实效，持续跟进，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查整改明确且可现场验证的建议；余项立台账，逐项写明责任人和节点",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：回访把收到回复当成落实，整改实效未核。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "回复文书、整改台账与现场核查。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.10.0",
  "line": "proc",
  "ownerLine": "proc",
  "title": "公益诉讼磋商结案：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公益诉讼磋商结案：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：磋商把承诺整改当成结案，生态修复未验收。这周就要答复，你准备怎么办？\n依据：磋商记录、修复方案与验收凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉",
     "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公益诉讼磋商结案：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：磋商把承诺整改当成结案，生态修复未验收。这周就要答复，你准备怎么办？\n依据：磋商记录、修复方案与验收凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉",
     "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域公益诉讼磋商：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：磋商把承诺整改当成结案，生态修复未验收。这周就要答复，你准备怎么办？\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉",
     "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公益诉讼办案规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：磋商把承诺整改当成结案，生态修复未验收。这周就要答复，你准备怎么办？\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉",
     "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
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
    "text": "按验收核清修复实效，未成的起诉",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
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
   "index": 10,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：磋商把承诺整改当成结案，生态修复未验收。这周就要答复，你准备怎么办？",
   "basis": "磋商记录、修复方案与验收凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.10.1",
  "line": "proc",
  "ownerLine": "proc",
  "title": "公益诉讼磋商结案：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公益诉讼磋商结案：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：磋商把承诺整改当成结案，生态修复未验收。人手只够做一部分，你打算怎么安排？\n依据：磋商记录、修复方案与验收凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，再安排剩下的工作",
     "先验收修复明确且可对照的受损区域；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公益诉讼磋商结案：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：磋商把承诺整改当成结案，生态修复未验收。人手只够做一部分，你打算怎么安排？\n依据：磋商记录、修复方案与验收凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，再安排剩下的工作",
     "先验收修复明确且可对照的受损区域；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域公益诉讼磋商：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：磋商把承诺整改当成结案，生态修复未验收。人手只够做一部分，你打算怎么安排？\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，再安排剩下的工作",
     "先验收修复明确且可对照的受损区域；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公益诉讼办案规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：磋商把承诺整改当成结案，生态修复未验收。人手只够做一部分，你打算怎么安排？\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，再安排剩下的工作",
     "先验收修复明确且可对照的受损区域；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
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
    "text": "按验收核清修复实效，未成的起诉，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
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
   "index": 10,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：磋商把承诺整改当成结案，生态修复未验收。人手只够做一部分，你打算怎么安排？",
   "basis": "磋商记录、修复方案与验收凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.10.3",
  "line": "proc",
  "ownerLine": "proc",
  "title": "公益诉讼磋商结案：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公益诉讼磋商结案：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：磋商把承诺整改当成结案，生态修复未验收。工作卡在这里，等你拿主意。\n依据：磋商记录、修复方案与验收凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，把双方分歧说清楚",
     "先验收修复明确且可对照的受损区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公益诉讼磋商结案：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：磋商把承诺整改当成结案，生态修复未验收。工作卡在这里，等你拿主意。\n依据：磋商记录、修复方案与验收凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，把双方分歧说清楚",
     "先验收修复明确且可对照的受损区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域公益诉讼磋商：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：磋商把承诺整改当成结案，生态修复未验收。工作卡在这里，等你拿主意。\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，把双方分歧说清楚",
     "先验收修复明确且可对照的受损区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国公益诉讼办案规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：磋商把承诺整改当成结案，生态修复未验收。工作卡在这里，等你拿主意。\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，把双方分歧说清楚",
     "先验收修复明确且可对照的受损区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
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
    "text": "按验收核清修复实效，未成的起诉，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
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
   "index": 10,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：磋商把承诺整改当成结案，生态修复未验收。工作卡在这里，等你拿主意。",
   "basis": "磋商记录、修复方案与验收凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.10.4",
  "line": "proc",
  "ownerLine": "proc",
  "title": "公益诉讼磋商结案：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "公益诉讼磋商结案：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：磋商把承诺整改当成结案，生态修复未验收。这周还得说明情况，你准备怎么办？\n依据：磋商记录、修复方案与验收凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，如实说明还没弄清的地方",
     "先验收修复明确且可对照的受损区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公益诉讼磋商结案：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：磋商把承诺整改当成结案，生态修复未验收。这周还得说明情况，你准备怎么办？\n依据：磋商记录、修复方案与验收凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，如实说明还没弄清的地方",
     "先验收修复明确且可对照的受损区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域公益诉讼磋商：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：磋商把承诺整改当成结案，生态修复未验收。这周还得说明情况，你准备怎么办？\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，如实说明还没弄清的地方",
     "先验收修复明确且可对照的受损区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国公益诉讼办案规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：磋商把承诺整改当成结案，生态修复未验收。这周还得说明情况，你准备怎么办？\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，如实说明还没弄清的地方",
     "先验收修复明确且可对照的受损区域；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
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
    "text": "按验收核清修复实效，未成的起诉，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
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
   "index": 10,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：磋商把承诺整改当成结案，生态修复未验收。这周还得说明情况，你准备怎么办？",
   "basis": "磋商记录、修复方案与验收凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.10.5",
  "line": "proc",
  "ownerLine": "proc",
  "title": "公益诉讼磋商结案：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "公益诉讼磋商结案：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：磋商把承诺整改当成结案，生态修复未验收。有人建议先算完成、以后再补，你会怎么选？\n依据：磋商记录、修复方案与验收凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，没做完就继续处理",
     "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公益诉讼磋商结案：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：磋商把承诺整改当成结案，生态修复未验收。有人建议先算完成、以后再补，你会怎么选？\n依据：磋商记录、修复方案与验收凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，没做完就继续处理",
     "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域公益诉讼磋商：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：磋商把承诺整改当成结案，生态修复未验收。有人建议先算完成、以后再补，你会怎么选？\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，没做完就继续处理",
     "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国公益诉讼办案规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：磋商把承诺整改当成结案，生态修复未验收。有人建议先算完成、以后再补，你会怎么选？\n依据：磋商记录、修复方案与验收凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按验收核清修复实效，未成的起诉，没做完就继续处理",
     "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "磋商记录、修复方案与验收凭证",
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
    "text": "按验收核清修复实效，未成的起诉，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收修复明确且可对照的受损区域；剩余事项排好先后，责任落到具体的人",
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
   "index": 10,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：磋商把承诺整改当成结案，生态修复未验收。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "磋商记录、修复方案与验收凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.12.0",
  "line": "proc",
  "ownerLine": "proc",
  "title": "刑事执行检察监督：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "刑事执行检察监督：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：监督把纠正通知当成纠正到位，违法情形未复查。这周就要答复，你准备怎么办？\n依据：纠正文书、复查记录与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督",
     "先复查违法情形明确且可对照的监管环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "刑事执行检察监督：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：监督把纠正通知当成纠正到位，违法情形未复查。这周就要答复，你准备怎么办？\n依据：纠正文书、复查记录与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督",
     "先复查违法情形明确且可对照的监管环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域刑执监督评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：监督把纠正通知当成纠正到位，违法情形未复查。这周就要答复，你准备怎么办？\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督",
     "先复查违法情形明确且可对照的监管环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国刑事执行检察规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：监督把纠正通知当成纠正到位，违法情形未复查。这周就要答复，你准备怎么办？\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督",
     "先复查违法情形明确且可对照的监管环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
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
    "text": "按复查核清纠正实效，持续监督",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查违法情形明确且可对照的监管环节；余下部分定好承办人和完成时限",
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
   "index": 12,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：监督把纠正通知当成纠正到位，违法情形未复查。这周就要答复，你准备怎么办？",
   "basis": "纠正文书、复查记录与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.12.1",
  "line": "proc",
  "ownerLine": "proc",
  "title": "刑事执行检察监督：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "刑事执行检察监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督把纠正通知当成纠正到位，违法情形未复查。人手只够做一部分，你打算怎么安排？\n依据：纠正文书、复查记录与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，再安排剩下的工作",
     "先复查违法情形明确且可对照的监管环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "刑事执行检察监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督把纠正通知当成纠正到位，违法情形未复查。人手只够做一部分，你打算怎么安排？\n依据：纠正文书、复查记录与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，再安排剩下的工作",
     "先复查违法情形明确且可对照的监管环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域刑执监督评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督把纠正通知当成纠正到位，违法情形未复查。人手只够做一部分，你打算怎么安排？\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，再安排剩下的工作",
     "先复查违法情形明确且可对照的监管环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国刑事执行检察规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督把纠正通知当成纠正到位，违法情形未复查。人手只够做一部分，你打算怎么安排？\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，再安排剩下的工作",
     "先复查违法情形明确且可对照的监管环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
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
    "text": "按复查核清纠正实效，持续监督，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查违法情形明确且可对照的监管环节；余下部分定好承办人和完成时限",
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
   "index": 12,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：监督把纠正通知当成纠正到位，违法情形未复查。人手只够做一部分，你打算怎么安排？",
   "basis": "纠正文书、复查记录与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.12.3",
  "line": "proc",
  "ownerLine": "proc",
  "title": "刑事执行检察监督：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "刑事执行检察监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督把纠正通知当成纠正到位，违法情形未复查。工作卡在这里，等你拿主意。\n依据：纠正文书、复查记录与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，把双方分歧说清楚",
     "先复查违法情形明确且可对照的监管环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "刑事执行检察监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督把纠正通知当成纠正到位，违法情形未复查。工作卡在这里，等你拿主意。\n依据：纠正文书、复查记录与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，把双方分歧说清楚",
     "先复查违法情形明确且可对照的监管环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域刑执监督评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督把纠正通知当成纠正到位，违法情形未复查。工作卡在这里，等你拿主意。\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，把双方分歧说清楚",
     "先复查违法情形明确且可对照的监管环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国刑事执行检察规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督把纠正通知当成纠正到位，违法情形未复查。工作卡在这里，等你拿主意。\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，把双方分歧说清楚",
     "先复查违法情形明确且可对照的监管环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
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
    "text": "按复查核清纠正实效，持续监督，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查违法情形明确且可对照的监管环节；余下部分定好承办人和完成时限",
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
   "index": 12,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：监督把纠正通知当成纠正到位，违法情形未复查。工作卡在这里，等你拿主意。",
   "basis": "纠正文书、复查记录与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.12.4",
  "line": "proc",
  "ownerLine": "proc",
  "title": "刑事执行检察监督：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "刑事执行检察监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督把纠正通知当成纠正到位，违法情形未复查。这周还得说明情况，你准备怎么办？\n依据：纠正文书、复查记录与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，如实说明还没弄清的地方",
     "先复查违法情形明确且可对照的监管环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "刑事执行检察监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督把纠正通知当成纠正到位，违法情形未复查。这周还得说明情况，你准备怎么办？\n依据：纠正文书、复查记录与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，如实说明还没弄清的地方",
     "先复查违法情形明确且可对照的监管环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域刑执监督评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督把纠正通知当成纠正到位，违法情形未复查。这周还得说明情况，你准备怎么办？\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，如实说明还没弄清的地方",
     "先复查违法情形明确且可对照的监管环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国刑事执行检察规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督把纠正通知当成纠正到位，违法情形未复查。这周还得说明情况，你准备怎么办？\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，如实说明还没弄清的地方",
     "先复查违法情形明确且可对照的监管环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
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
    "text": "按复查核清纠正实效，持续监督，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查违法情形明确且可对照的监管环节；余下部分定好承办人和完成时限",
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
   "index": 12,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：监督把纠正通知当成纠正到位，违法情形未复查。这周还得说明情况，你准备怎么办？",
   "basis": "纠正文书、复查记录与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.12.5",
  "line": "proc",
  "ownerLine": "proc",
  "title": "刑事执行检察监督：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "刑事执行检察监督：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：监督把纠正通知当成纠正到位，违法情形未复查。有人建议先算完成、以后再补，你会怎么选？\n依据：纠正文书、复查记录与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，没做完就继续处理",
     "先复查违法情形明确且可对照的监管环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "刑事执行检察监督：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：监督把纠正通知当成纠正到位，违法情形未复查。有人建议先算完成、以后再补，你会怎么选？\n依据：纠正文书、复查记录与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，没做完就继续处理",
     "先复查违法情形明确且可对照的监管环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域刑执监督评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：监督把纠正通知当成纠正到位，违法情形未复查。有人建议先算完成、以后再补，你会怎么选？\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，没做完就继续处理",
     "先复查违法情形明确且可对照的监管环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国刑事执行检察规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：监督把纠正通知当成纠正到位，违法情形未复查。有人建议先算完成、以后再补，你会怎么选？\n依据：纠正文书、复查记录与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按复查核清纠正实效，持续监督，没做完就继续处理",
     "先复查违法情形明确且可对照的监管环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "纠正文书、复查记录与整改凭证",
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
    "text": "按复查核清纠正实效，持续监督，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复查违法情形明确且可对照的监管环节；余下部分定好承办人和完成时限",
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
   "index": 12,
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：监督把纠正通知当成纠正到位，违法情形未复查。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "纠正文书、复查记录与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.14.0",
  "line": "proc",
  "ownerLine": "proc",
  "title": "涉案企业合规整改：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "涉案企业合规整改：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：合规把承诺书当成整改，第三方评估未开展。这周就要答复，你准备怎么办？\n依据：合规承诺、评估报告与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理",
     "先评估整改明确且可验证的合规事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "涉案企业合规整改：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：合规把承诺书当成整改，第三方评估未开展。这周就要答复，你准备怎么办？\n依据：合规承诺、评估报告与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理",
     "先评估整改明确且可验证的合规事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域涉案企业合规评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：合规把承诺书当成整改，第三方评估未开展。这周就要答复，你准备怎么办？\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理",
     "先评估整改明确且可验证的合规事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国涉案企业合规改革规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：合规把承诺书当成整改，第三方评估未开展。这周就要答复，你准备怎么办？\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理",
     "先评估整改明确且可验证的合规事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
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
    "text": "按评估核清整改实效，依法处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估整改明确且可验证的合规事项；未完成部分约好交接时间和经办人",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：合规把承诺书当成整改，第三方评估未开展。这周就要答复，你准备怎么办？",
   "basis": "合规承诺、评估报告与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.14.1",
  "line": "proc",
  "ownerLine": "proc",
  "title": "涉案企业合规整改：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "涉案企业合规整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：合规把承诺书当成整改，第三方评估未开展。人手只够做一部分，你打算怎么安排？\n依据：合规承诺、评估报告与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，再安排剩下的工作",
     "先评估整改明确且可验证的合规事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "涉案企业合规整改：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：合规把承诺书当成整改，第三方评估未开展。人手只够做一部分，你打算怎么安排？\n依据：合规承诺、评估报告与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，再安排剩下的工作",
     "先评估整改明确且可验证的合规事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域涉案企业合规评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：合规把承诺书当成整改，第三方评估未开展。人手只够做一部分，你打算怎么安排？\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，再安排剩下的工作",
     "先评估整改明确且可验证的合规事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国涉案企业合规改革规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：合规把承诺书当成整改，第三方评估未开展。人手只够做一部分，你打算怎么安排？\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，再安排剩下的工作",
     "先评估整改明确且可验证的合规事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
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
    "text": "按评估核清整改实效，依法处理，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估整改明确且可验证的合规事项；未完成部分约好交接时间和经办人",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：合规把承诺书当成整改，第三方评估未开展。人手只够做一部分，你打算怎么安排？",
   "basis": "合规承诺、评估报告与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.14.3",
  "line": "proc",
  "ownerLine": "proc",
  "title": "涉案企业合规整改：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "涉案企业合规整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：合规把承诺书当成整改，第三方评估未开展。工作卡在这里，等你拿主意。\n依据：合规承诺、评估报告与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，把双方分歧说清楚",
     "先评估整改明确且可验证的合规事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "涉案企业合规整改：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：合规把承诺书当成整改，第三方评估未开展。工作卡在这里，等你拿主意。\n依据：合规承诺、评估报告与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，把双方分歧说清楚",
     "先评估整改明确且可验证的合规事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域涉案企业合规评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：合规把承诺书当成整改，第三方评估未开展。工作卡在这里，等你拿主意。\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，把双方分歧说清楚",
     "先评估整改明确且可验证的合规事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国涉案企业合规改革规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：合规把承诺书当成整改，第三方评估未开展。工作卡在这里，等你拿主意。\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，把双方分歧说清楚",
     "先评估整改明确且可验证的合规事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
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
    "text": "按评估核清整改实效，依法处理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估整改明确且可验证的合规事项；未完成部分约好交接时间和经办人",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：合规把承诺书当成整改，第三方评估未开展。工作卡在这里，等你拿主意。",
   "basis": "合规承诺、评估报告与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.14.4",
  "line": "proc",
  "ownerLine": "proc",
  "title": "涉案企业合规整改：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "涉案企业合规整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合规把承诺书当成整改，第三方评估未开展。这周还得说明情况，你准备怎么办？\n依据：合规承诺、评估报告与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，如实说明还没弄清的地方",
     "先评估整改明确且可验证的合规事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "涉案企业合规整改：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合规把承诺书当成整改，第三方评估未开展。这周还得说明情况，你准备怎么办？\n依据：合规承诺、评估报告与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，如实说明还没弄清的地方",
     "先评估整改明确且可验证的合规事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域涉案企业合规评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合规把承诺书当成整改，第三方评估未开展。这周还得说明情况，你准备怎么办？\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，如实说明还没弄清的地方",
     "先评估整改明确且可验证的合规事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国涉案企业合规改革规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合规把承诺书当成整改，第三方评估未开展。这周还得说明情况，你准备怎么办？\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，如实说明还没弄清的地方",
     "先评估整改明确且可验证的合规事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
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
    "text": "按评估核清整改实效，依法处理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估整改明确且可验证的合规事项；未完成部分约好交接时间和经办人",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：合规把承诺书当成整改，第三方评估未开展。这周还得说明情况，你准备怎么办？",
   "basis": "合规承诺、评估报告与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "proc.F4.14.5",
  "line": "proc",
  "ownerLine": "proc",
  "title": "涉案企业合规整改：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "涉案企业合规整改：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：合规把承诺书当成整改，第三方评估未开展。有人建议先算完成、以后再补，你会怎么选？\n依据：合规承诺、评估报告与整改凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，没做完就继续处理",
     "先评估整改明确且可验证的合规事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "涉案企业合规整改：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：合规把承诺书当成整改，第三方评估未开展。有人建议先算完成、以后再补，你会怎么选？\n依据：合规承诺、评估报告与整改凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，没做完就继续处理",
     "先评估整改明确且可验证的合规事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域涉案企业合规评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：合规把承诺书当成整改，第三方评估未开展。有人建议先算完成、以后再补，你会怎么选？\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，没做完就继续处理",
     "先评估整改明确且可验证的合规事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国涉案企业合规改革规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：合规把承诺书当成整改，第三方评估未开展。有人建议先算完成、以后再补，你会怎么选？\n依据：合规承诺、评估报告与整改凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按评估核清整改实效，依法处理，没做完就继续处理",
     "先评估整改明确且可验证的合规事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合规承诺、评估报告与整改凭证",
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
    "text": "按评估核清整改实效，依法处理，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估整改明确且可验证的合规事项；未完成部分约好交接时间和经办人",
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
   "C@legal.staff",
   "C@legal.inner",
   "D@legal",
   "E@legal",
   "M@legal",
   "P@legal"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：合规把承诺书当成整改，第三方评估未开展。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "合规承诺、评估报告与整改凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.10.0",
  "line": "superv",
  "ownerLine": "superv",
  "title": "以案促改跟踪：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "以案促改跟踪：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：促改把通报曝光当成整改，制度漏洞未堵。这周就要答复，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效",
     "先跟踪制度明确且可执行的整改事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "以案促改跟踪：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：促改把通报曝光当成整改，制度漏洞未堵。这周就要答复，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效",
     "先跟踪制度明确且可执行的整改事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "以案促改跟踪：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：促改把通报曝光当成整改，制度漏洞未堵。这周就要答复，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效",
     "先跟踪制度明确且可执行的整改事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域以案促改评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：促改把通报曝光当成整改，制度漏洞未堵。这周就要答复，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效",
     "先跟踪制度明确且可执行的整改事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国以案促改工作规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：促改把通报曝光当成整改，制度漏洞未堵。这周就要答复，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效",
     "先跟踪制度明确且可执行的整改事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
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
    "text": "按执行核清促改实效，跟踪问效",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：促改把通报曝光当成整改，制度漏洞未堵。这周就要答复，你准备怎么办？",
   "basis": "通报材料、制度修订与执行台账。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.10.1",
  "line": "superv",
  "ownerLine": "superv",
  "title": "以案促改跟踪：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "以案促改跟踪：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：促改把通报曝光当成整改，制度漏洞未堵。人手只够做一部分，你打算怎么安排？\n依据：通报材料、制度修订与执行台账。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，再安排剩下的工作",
     "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "以案促改跟踪：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：促改把通报曝光当成整改，制度漏洞未堵。人手只够做一部分，你打算怎么安排？\n依据：通报材料、制度修订与执行台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，再安排剩下的工作",
     "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "以案促改跟踪：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：促改把通报曝光当成整改，制度漏洞未堵。人手只够做一部分，你打算怎么安排？\n依据：通报材料、制度修订与执行台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，再安排剩下的工作",
     "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域以案促改评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：促改把通报曝光当成整改，制度漏洞未堵。人手只够做一部分，你打算怎么安排？\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，再安排剩下的工作",
     "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国以案促改工作规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：促改把通报曝光当成整改，制度漏洞未堵。人手只够做一部分，你打算怎么安排？\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，再安排剩下的工作",
     "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "通报材料、制度修订与执行台账",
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
    "text": "按执行核清促改实效，跟踪问效，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：促改把通报曝光当成整改，制度漏洞未堵。人手只够做一部分，你打算怎么安排？",
   "basis": "通报材料、制度修订与执行台账。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.10.3",
  "line": "superv",
  "ownerLine": "superv",
  "title": "以案促改跟踪：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "以案促改跟踪：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：促改把通报曝光当成整改，制度漏洞未堵。工作卡在这里，等你拿主意。\n依据：通报材料、制度修订与执行台账。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，把双方分歧说清楚",
     "先跟踪制度明确且可执行的整改事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "以案促改跟踪：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：促改把通报曝光当成整改，制度漏洞未堵。工作卡在这里，等你拿主意。\n依据：通报材料、制度修订与执行台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，把双方分歧说清楚",
     "先跟踪制度明确且可执行的整改事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "以案促改跟踪：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：促改把通报曝光当成整改，制度漏洞未堵。工作卡在这里，等你拿主意。\n依据：通报材料、制度修订与执行台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，把双方分歧说清楚",
     "先跟踪制度明确且可执行的整改事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域以案促改评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：促改把通报曝光当成整改，制度漏洞未堵。工作卡在这里，等你拿主意。\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，把双方分歧说清楚",
     "先跟踪制度明确且可执行的整改事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国以案促改工作规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：促改把通报曝光当成整改，制度漏洞未堵。工作卡在这里，等你拿主意。\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，把双方分歧说清楚",
     "先跟踪制度明确且可执行的整改事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通报材料、制度修订与执行台账",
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
    "text": "按执行核清促改实效，跟踪问效，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：促改把通报曝光当成整改，制度漏洞未堵。工作卡在这里，等你拿主意。",
   "basis": "通报材料、制度修订与执行台账。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.10.4",
  "line": "superv",
  "ownerLine": "superv",
  "title": "以案促改跟踪：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "以案促改跟踪：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：促改把通报曝光当成整改，制度漏洞未堵。这周还得说明情况，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，如实说明还没弄清的地方",
     "先跟踪制度明确且可执行的整改事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "以案促改跟踪：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：促改把通报曝光当成整改，制度漏洞未堵。这周还得说明情况，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，如实说明还没弄清的地方",
     "先跟踪制度明确且可执行的整改事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "以案促改跟踪：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：促改把通报曝光当成整改，制度漏洞未堵。这周还得说明情况，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，如实说明还没弄清的地方",
     "先跟踪制度明确且可执行的整改事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域以案促改评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：促改把通报曝光当成整改，制度漏洞未堵。这周还得说明情况，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，如实说明还没弄清的地方",
     "先跟踪制度明确且可执行的整改事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国以案促改工作规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：促改把通报曝光当成整改，制度漏洞未堵。这周还得说明情况，你准备怎么办？\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，如实说明还没弄清的地方",
     "先跟踪制度明确且可执行的整改事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "通报材料、制度修订与执行台账",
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
    "text": "按执行核清促改实效，跟踪问效，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：促改把通报曝光当成整改，制度漏洞未堵。这周还得说明情况，你准备怎么办？",
   "basis": "通报材料、制度修订与执行台账。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "superv.F4.10.5",
  "line": "superv",
  "ownerLine": "superv",
  "title": "以案促改跟踪：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "以案促改跟踪：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：促改把通报曝光当成整改，制度漏洞未堵。有人建议先算完成、以后再补，你会怎么选？\n依据：通报材料、制度修订与执行台账。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，没做完就继续处理",
     "先跟踪制度明确且可执行的整改事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "以案促改跟踪：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：促改把通报曝光当成整改，制度漏洞未堵。有人建议先算完成、以后再补，你会怎么选？\n依据：通报材料、制度修订与执行台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，没做完就继续处理",
     "先跟踪制度明确且可执行的整改事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "以案促改跟踪：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：促改把通报曝光当成整改，制度漏洞未堵。有人建议先算完成、以后再补，你会怎么选？\n依据：通报材料、制度修订与执行台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，没做完就继续处理",
     "先跟踪制度明确且可执行的整改事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域以案促改评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：促改把通报曝光当成整改，制度漏洞未堵。有人建议先算完成、以后再补，你会怎么选？\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，没做完就继续处理",
     "先跟踪制度明确且可执行的整改事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "通报材料、制度修订与执行台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国以案促改工作规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：促改把通报曝光当成整改，制度漏洞未堵。有人建议先算完成、以后再补，你会怎么选？\n依据：通报材料、制度修订与执行台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按执行核清促改实效，跟踪问效，没做完就继续处理",
     "先跟踪制度明确且可执行的整改事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "通报材料、制度修订与执行台账",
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
    "text": "按执行核清促改实效，跟踪问效，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先跟踪制度明确且可执行的整改事项；剩下的分期推进，每期定死时限",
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
   "index": 10,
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
   "C@disc.staff",
   "C@disc.inner",
   "D@disc",
   "E@disc",
   "M@disc",
   "P@disc"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：促改把通报曝光当成整改，制度漏洞未堵。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "通报材料、制度修订与执行台账。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.10.0",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "督查检查考核统筹：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "督查检查考核统筹：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：统筹把计划管理当成减负，实际多头重复未减。这周就要答复，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按开展核清重复检查，合并归并",
     "先归并重复明确且可合并的检查事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "督查检查考核统筹：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：统筹把计划管理当成减负，实际多头重复未减。这周就要答复，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按开展核清重复检查，合并归并",
     "先归并重复明确且可合并的检查事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "督查检查考核统筹：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：统筹把计划管理当成减负，实际多头重复未减。这周就要答复，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按开展核清重复检查，合并归并",
     "先归并重复明确且可合并的检查事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级督查考核统筹：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：统筹把计划管理当成减负，实际多头重复未减。这周就要答复，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按开展核清重复检查，合并归并",
     "先归并重复明确且可合并的检查事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国督查检查考核管理规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：统筹把计划管理当成减负，实际多头重复未减。这周就要答复，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按开展核清重复检查，合并归并",
     "先归并重复明确且可合并的检查事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按开展核清重复检查，合并归并",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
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
   "line": "party-lead",
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：统筹把计划管理当成减负，实际多头重复未减。这周就要答复，你准备怎么办？",
   "basis": "计划清单、实际开展与合并记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.10.1",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "督查检查考核统筹：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "督查检查考核统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把计划管理当成减负，实际多头重复未减。人手只够做一部分，你打算怎么安排？\n依据：计划清单、实际开展与合并记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按开展核清重复检查，合并归并，再安排剩下的工作",
     "先归并重复明确且可合并的检查事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "督查检查考核统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把计划管理当成减负，实际多头重复未减。人手只够做一部分，你打算怎么安排？\n依据：计划清单、实际开展与合并记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按开展核清重复检查，合并归并，再安排剩下的工作",
     "先归并重复明确且可合并的检查事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "督查检查考核统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把计划管理当成减负，实际多头重复未减。人手只够做一部分，你打算怎么安排？\n依据：计划清单、实际开展与合并记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按开展核清重复检查，合并归并，再安排剩下的工作",
     "先归并重复明确且可合并的检查事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级督查考核统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把计划管理当成减负，实际多头重复未减。人手只够做一部分，你打算怎么安排？\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按开展核清重复检查，合并归并，再安排剩下的工作",
     "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国督查检查考核管理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把计划管理当成减负，实际多头重复未减。人手只够做一部分，你打算怎么安排？\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按开展核清重复检查，合并归并，再安排剩下的工作",
     "先归并重复明确且可合并的检查事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "计划清单、实际开展与合并记录",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按开展核清重复检查，合并归并，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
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
   "line": "party-lead",
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：统筹把计划管理当成减负，实际多头重复未减。人手只够做一部分，你打算怎么安排？",
   "basis": "计划清单、实际开展与合并记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.10.3",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "督查检查考核统筹：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "督查检查考核统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把计划管理当成减负，实际多头重复未减。工作卡在这里，等你拿主意。\n依据：计划清单、实际开展与合并记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按开展核清重复检查，合并归并，把双方分歧说清楚",
     "先归并重复明确且可合并的检查事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "督查检查考核统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把计划管理当成减负，实际多头重复未减。工作卡在这里，等你拿主意。\n依据：计划清单、实际开展与合并记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按开展核清重复检查，合并归并，把双方分歧说清楚",
     "先归并重复明确且可合并的检查事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "督查检查考核统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把计划管理当成减负，实际多头重复未减。工作卡在这里，等你拿主意。\n依据：计划清单、实际开展与合并记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按开展核清重复检查，合并归并，把双方分歧说清楚",
     "先归并重复明确且可合并的检查事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级督查考核统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把计划管理当成减负，实际多头重复未减。工作卡在这里，等你拿主意。\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按开展核清重复检查，合并归并，把双方分歧说清楚",
     "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国督查检查考核管理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把计划管理当成减负，实际多头重复未减。工作卡在这里，等你拿主意。\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按开展核清重复检查，合并归并，把双方分歧说清楚",
     "先归并重复明确且可合并的检查事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "计划清单、实际开展与合并记录",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按开展核清重复检查，合并归并，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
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
   "line": "party-lead",
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：统筹把计划管理当成减负，实际多头重复未减。工作卡在这里，等你拿主意。",
   "basis": "计划清单、实际开展与合并记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.10.4",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "督查检查考核统筹：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "督查检查考核统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把计划管理当成减负，实际多头重复未减。这周还得说明情况，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按开展核清重复检查，合并归并，如实说明还没弄清的地方",
     "先归并重复明确且可合并的检查事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "督查检查考核统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把计划管理当成减负，实际多头重复未减。这周还得说明情况，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按开展核清重复检查，合并归并，如实说明还没弄清的地方",
     "先归并重复明确且可合并的检查事项；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "督查检查考核统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把计划管理当成减负，实际多头重复未减。这周还得说明情况，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按开展核清重复检查，合并归并，如实说明还没弄清的地方",
     "先归并重复明确且可合并的检查事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级督查考核统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把计划管理当成减负，实际多头重复未减。这周还得说明情况，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按开展核清重复检查，合并归并，如实说明还没弄清的地方",
     "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国督查检查考核管理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把计划管理当成减负，实际多头重复未减。这周还得说明情况，你准备怎么办？\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按开展核清重复检查，合并归并，如实说明还没弄清的地方",
     "先归并重复明确且可合并的检查事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "计划清单、实际开展与合并记录",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按开展核清重复检查，合并归并，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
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
   "line": "party-lead",
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：统筹把计划管理当成减负，实际多头重复未减。这周还得说明情况，你准备怎么办？",
   "basis": "计划清单、实际开展与合并记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.10.5",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "督查检查考核统筹：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "督查检查考核统筹：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：统筹把计划管理当成减负，实际多头重复未减。有人建议先算完成、以后再补，你会怎么选？\n依据：计划清单、实际开展与合并记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按开展核清重复检查，合并归并，没做完就继续处理",
     "先归并重复明确且可合并的检查事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "督查检查考核统筹：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：统筹把计划管理当成减负，实际多头重复未减。有人建议先算完成、以后再补，你会怎么选？\n依据：计划清单、实际开展与合并记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按开展核清重复检查，合并归并，没做完就继续处理",
     "先归并重复明确且可合并的检查事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "督查检查考核统筹：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：统筹把计划管理当成减负，实际多头重复未减。有人建议先算完成、以后再补，你会怎么选？\n依据：计划清单、实际开展与合并记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按开展核清重复检查，合并归并，没做完就继续处理",
     "先归并重复明确且可合并的检查事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级督查考核统筹：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：统筹把计划管理当成减负，实际多头重复未减。有人建议先算完成、以后再补，你会怎么选？\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按开展核清重复检查，合并归并，没做完就继续处理",
     "先归并重复明确且可合并的检查事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "计划清单、实际开展与合并记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国督查检查考核管理规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：统筹把计划管理当成减负，实际多头重复未减。有人建议先算完成、以后再补，你会怎么选？\n依据：计划清单、实际开展与合并记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按开展核清重复检查，合并归并，没做完就继续处理",
     "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "计划清单、实际开展与合并记录",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按开展核清重复检查，合并归并，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先归并重复明确且可合并的检查事项；剩下的分期推进，每期定死时限",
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
   "line": "party-lead",
   "index": 10,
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：统筹把计划管理当成减负，实际多头重复未减。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "计划清单、实际开展与合并记录。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.14.0",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "巡视巡察整改统筹：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "巡视巡察整改统筹：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：统筹把整改方案当成整改完成，销号质量未审。这周就要答复，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按核验核清整改质量，防止纸面整改",
     "先核验整改事项明确且可实地验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "巡视巡察整改统筹：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：统筹把整改方案当成整改完成，销号质量未审。这周就要答复，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按核验核清整改质量，防止纸面整改",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "巡视巡察整改统筹：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：统筹把整改方案当成整改完成，销号质量未审。这周就要答复，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按核验核清整改质量，防止纸面整改",
     "先核验整改事项明确且可实地验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级巡视整改统筹：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：统筹把整改方案当成整改完成，销号质量未审。这周就要答复，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按核验核清整改质量，防止纸面整改",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国巡视整改和成果运用规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：统筹把整改方案当成整改完成，销号质量未审。这周就要答复，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按核验核清整改质量，防止纸面整改",
     "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按核验核清整改质量，防止纸面整改",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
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
   "line": "party-lead",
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：统筹把整改方案当成整改完成，销号质量未审。这周就要答复，你准备怎么办？",
   "basis": "整改方案、销号材料与实地核验。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.14.1",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "巡视巡察整改统筹：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "巡视巡察整改统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把整改方案当成整改完成，销号质量未审。人手只够做一部分，你打算怎么安排？\n依据：整改方案、销号材料与实地核验。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，再安排剩下的工作",
     "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "巡视巡察整改统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把整改方案当成整改完成，销号质量未审。人手只够做一部分，你打算怎么安排？\n依据：整改方案、销号材料与实地核验。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，再安排剩下的工作",
     "先核验整改事项明确且可实地验证的销号；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "巡视巡察整改统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把整改方案当成整改完成，销号质量未审。人手只够做一部分，你打算怎么安排？\n依据：整改方案、销号材料与实地核验。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，再安排剩下的工作",
     "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级巡视整改统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把整改方案当成整改完成，销号质量未审。人手只够做一部分，你打算怎么安排？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，再安排剩下的工作",
     "先核验整改事项明确且可实地验证的销号；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国巡视整改和成果运用规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：统筹把整改方案当成整改完成，销号质量未审。人手只够做一部分，你打算怎么安排？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，再安排剩下的工作",
     "先核验整改事项明确且可实地验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "整改方案、销号材料与实地核验",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按核验核清整改质量，防止纸面整改，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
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
   "line": "party-lead",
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：统筹把整改方案当成整改完成，销号质量未审。人手只够做一部分，你打算怎么安排？",
   "basis": "整改方案、销号材料与实地核验。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.14.2",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "巡视巡察整改统筹：事情还没解决",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "巡视巡察整改统筹：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：统筹把整改方案当成整改完成，销号质量未审。你准备怎么向对方说明情况？\n依据：整改方案、销号材料与实地核验。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，回头问问是否真的解决",
     "先核验整改事项明确且可实地验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "巡视巡察整改统筹：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：统筹把整改方案当成整改完成，销号质量未审。你准备怎么向对方说明情况？\n依据：整改方案、销号材料与实地核验。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，回头问问是否真的解决",
     "先核验整改事项明确且可实地验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "巡视巡察整改统筹：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：统筹把整改方案当成整改完成，销号质量未审。你准备怎么向对方说明情况？\n依据：整改方案、销号材料与实地核验。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，回头问问是否真的解决",
     "先核验整改事项明确且可实地验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级巡视整改统筹：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：统筹把整改方案当成整改完成，销号质量未审。你准备怎么向对方说明情况？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，回头问问是否真的解决",
     "先核验整改事项明确且可实地验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国巡视整改和成果运用规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：统筹把整改方案当成整改完成，销号质量未审。你准备怎么向对方说明情况？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，回头问问是否真的解决",
     "先核验整改事项明确且可实地验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改方案、销号材料与实地核验",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按核验核清整改质量，防止纸面整改，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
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
   "line": "party-lead",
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：统筹把整改方案当成整改完成，销号质量未审。你准备怎么向对方说明情况？",
   "basis": "整改方案、销号材料与实地核验。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.14.3",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "巡视巡察整改统筹：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "巡视巡察整改统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把整改方案当成整改完成，销号质量未审。工作卡在这里，等你拿主意。\n依据：整改方案、销号材料与实地核验。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，把双方分歧说清楚",
     "先核验整改事项明确且可实地验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "巡视巡察整改统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把整改方案当成整改完成，销号质量未审。工作卡在这里，等你拿主意。\n依据：整改方案、销号材料与实地核验。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，把双方分歧说清楚",
     "先核验整改事项明确且可实地验证的销号；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "巡视巡察整改统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把整改方案当成整改完成，销号质量未审。工作卡在这里，等你拿主意。\n依据：整改方案、销号材料与实地核验。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，把双方分歧说清楚",
     "先核验整改事项明确且可实地验证的销号；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级巡视整改统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把整改方案当成整改完成，销号质量未审。工作卡在这里，等你拿主意。\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，把双方分歧说清楚",
     "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国巡视整改和成果运用规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：统筹把整改方案当成整改完成，销号质量未审。工作卡在这里，等你拿主意。\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，把双方分歧说清楚",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "整改方案、销号材料与实地核验",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按核验核清整改质量，防止纸面整改，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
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
   "line": "party-lead",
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：统筹把整改方案当成整改完成，销号质量未审。工作卡在这里，等你拿主意。",
   "basis": "整改方案、销号材料与实地核验。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.14.4",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "巡视巡察整改统筹：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "巡视巡察整改统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把整改方案当成整改完成，销号质量未审。这周还得说明情况，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，如实说明还没弄清的地方",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "巡视巡察整改统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把整改方案当成整改完成，销号质量未审。这周还得说明情况，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，如实说明还没弄清的地方",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "巡视巡察整改统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把整改方案当成整改完成，销号质量未审。这周还得说明情况，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，如实说明还没弄清的地方",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级巡视整改统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把整改方案当成整改完成，销号质量未审。这周还得说明情况，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，如实说明还没弄清的地方",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国巡视整改和成果运用规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：统筹把整改方案当成整改完成，销号质量未审。这周还得说明情况，你准备怎么办？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，如实说明还没弄清的地方",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "整改方案、销号材料与实地核验",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按核验核清整改质量，防止纸面整改，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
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
   "line": "party-lead",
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：统筹把整改方案当成整改完成，销号质量未审。这周还得说明情况，你准备怎么办？",
   "basis": "整改方案、销号材料与实地核验。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "party-lead.F4.14.5",
  "line": "party-lead",
  "ownerLine": "party-lead",
  "title": "巡视巡察整改统筹：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "巡视巡察整改统筹：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：统筹把整改方案当成整改完成，销号质量未审。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、销号材料与实地核验。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，没做完就继续处理",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "巡视巡察整改统筹：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：统筹把整改方案当成整改完成，销号质量未审。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、销号材料与实地核验。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，没做完就继续处理",
     "先核验整改事项明确且可实地验证的销号；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "巡视巡察整改统筹：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：统筹把整改方案当成整改完成，销号质量未审。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、销号材料与实地核验。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，没做完就继续处理",
     "先核验整改事项明确且可实地验证的销号；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级巡视整改统筹：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：统筹把整改方案当成整改完成，销号质量未审。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，没做完就继续处理",
     "先核验整改事项明确且可实地验证的销号；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、销号材料与实地核验",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国巡视整改和成果运用规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：统筹把整改方案当成整改完成，销号质量未审。有人建议先算完成、以后再补，你会怎么选？\n依据：整改方案、销号材料与实地核验。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按核验核清整改质量，防止纸面整改，没做完就继续处理",
     "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "整改方案、销号材料与实地核验",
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
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按核验核清整改质量，防止纸面整改，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验整改事项明确且可实地验证的销号；余项立台账，逐项写明责任人和节点",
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
   "line": "party-lead",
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "crossMonthRoot": true,
  "facts": {
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：统筹把整改方案当成整改完成，销号质量未审。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "整改方案、销号材料与实地核验。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
