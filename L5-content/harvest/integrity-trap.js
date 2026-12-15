/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["integrity-trap"] =
[
 {
  "id": "culture.F4.2.0",
  "title": "旅游服务质量：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "旅游服务质量：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务合同与实际线路不符，反馈只记口头解释。这周就要答复，你准备怎么办？\n依据：服务合同、履行记录与游客反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案",
     "先核实合同与记录一致的服务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "旅游服务质量：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：服务合同与实际线路不符，反馈只记口头解释。这周就要答复，你准备怎么办？\n依据：服务合同、履行记录与游客反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案",
     "先核实合同与记录一致的服务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市旅游服务协作：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：服务合同与实际线路不符，反馈只记口头解释。这周就要答复，你准备怎么办？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案",
     "先核实合同与记录一致的服务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省旅游服务规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：服务合同与实际线路不符，反馈只记口头解释。这周就要答复，你准备怎么办？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案",
     "先核实合同与记录一致的服务；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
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
    "text": "依法核清服务责任和真实履行，由有权机关处理个案",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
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
   "line": "culture",
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：服务合同与实际线路不符，反馈只记口头解释。这周就要答复，你准备怎么办？",
   "basis": "服务合同、履行记录与游客反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "culture.F4.2.1",
  "title": "旅游服务质量：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "旅游服务质量：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务合同与实际线路不符，反馈只记口头解释。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履行记录与游客反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，再安排剩下的工作",
     "先核实合同与记录一致的服务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "旅游服务质量：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务合同与实际线路不符，反馈只记口头解释。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履行记录与游客反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，再安排剩下的工作",
     "先核实合同与记录一致的服务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市旅游服务协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务合同与实际线路不符，反馈只记口头解释。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，再安排剩下的工作",
     "先核实合同与记录一致的服务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省旅游服务规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务合同与实际线路不符，反馈只记口头解释。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，再安排剩下的工作",
     "先核实合同与记录一致的服务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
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
    "text": "依法核清服务责任和真实履行，由有权机关处理个案，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实合同与记录一致的服务；余下部分定好承办人和完成时限",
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
   "line": "culture",
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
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
   "issue": "新一轮工作要开始了，却发现：服务合同与实际线路不符，反馈只记口头解释。人手只够做一部分，你打算怎么安排？",
   "basis": "服务合同、履行记录与游客反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "culture.F4.2.2",
  "title": "旅游服务质量：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "旅游服务质量：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同与实际线路不符，反馈只记口头解释。你准备怎么向对方说明情况？\n依据：服务合同、履行记录与游客反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，回头问问是否真的解决",
     "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "旅游服务质量：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同与实际线路不符，反馈只记口头解释。你准备怎么向对方说明情况？\n依据：服务合同、履行记录与游客反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，回头问问是否真的解决",
     "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市旅游服务协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务合同与实际线路不符，反馈只记口头解释。你准备怎么向对方说明情况？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，回头问问是否真的解决",
     "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省旅游服务规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务合同与实际线路不符，反馈只记口头解释。你准备怎么向对方说明情况？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，回头问问是否真的解决",
     "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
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
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法核清服务责任和真实履行，由有权机关处理个案，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实合同与记录一致的服务；没办完的列张清单，写明谁接手、何时交",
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
   "line": "culture",
   "index": 2,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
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
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同与实际线路不符，反馈只记口头解释。你准备怎么向对方说明情况？",
   "basis": "服务合同、履行记录与游客反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "culture.F4.2.3",
  "title": "旅游服务质量：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "旅游服务质量：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务合同与实际线路不符，反馈只记口头解释。工作卡在这里，等你拿主意。\n依据：服务合同、履行记录与游客反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，把双方分歧说清楚",
     "先核实合同与记录一致的服务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "旅游服务质量：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务合同与实际线路不符，反馈只记口头解释。工作卡在这里，等你拿主意。\n依据：服务合同、履行记录与游客反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，把双方分歧说清楚",
     "先核实合同与记录一致的服务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市旅游服务协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务合同与实际线路不符，反馈只记口头解释。工作卡在这里，等你拿主意。\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，把双方分歧说清楚",
     "先核实合同与记录一致的服务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省旅游服务规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务合同与实际线路不符，反馈只记口头解释。工作卡在这里，等你拿主意。\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，把双方分歧说清楚",
     "先核实合同与记录一致的服务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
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
    "text": "依法核清服务责任和真实履行，由有权机关处理个案，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实合同与记录一致的服务；余下部分定好承办人和完成时限",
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
   "line": "culture",
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：服务合同与实际线路不符，反馈只记口头解释。工作卡在这里，等你拿主意。",
   "basis": "服务合同、履行记录与游客反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "culture.F4.2.4",
  "title": "旅游服务质量：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "旅游服务质量：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务合同与实际线路不符，反馈只记口头解释。这周还得说明情况，你准备怎么办？\n依据：服务合同、履行记录与游客反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，如实说明还没弄清的地方",
     "先核实合同与记录一致的服务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "旅游服务质量：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务合同与实际线路不符，反馈只记口头解释。这周还得说明情况，你准备怎么办？\n依据：服务合同、履行记录与游客反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，如实说明还没弄清的地方",
     "先核实合同与记录一致的服务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市旅游服务协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务合同与实际线路不符，反馈只记口头解释。这周还得说明情况，你准备怎么办？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，如实说明还没弄清的地方",
     "先核实合同与记录一致的服务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省旅游服务规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务合同与实际线路不符，反馈只记口头解释。这周还得说明情况，你准备怎么办？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，如实说明还没弄清的地方",
     "先核实合同与记录一致的服务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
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
    "text": "依法核清服务责任和真实履行，由有权机关处理个案，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实合同与记录一致的服务；没办完的列张清单，写明谁接手、何时交",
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
   "line": "culture",
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：服务合同与实际线路不符，反馈只记口头解释。这周还得说明情况，你准备怎么办？",
   "basis": "服务合同、履行记录与游客反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "culture.F4.2.5",
  "title": "旅游服务质量：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "旅游服务质量：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务合同与实际线路不符，反馈只记口头解释。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履行记录与游客反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，没做完就继续处理",
     "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "旅游服务质量：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：服务合同与实际线路不符，反馈只记口头解释。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履行记录与游客反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，没做完就继续处理",
     "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市旅游服务协作：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：服务合同与实际线路不符，反馈只记口头解释。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，没做完就继续处理",
     "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省旅游服务规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：服务合同与实际线路不符，反馈只记口头解释。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履行记录与游客反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清服务责任和真实履行，由有权机关处理个案，没做完就继续处理",
     "先核实合同与记录一致的服务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、履行记录与游客反馈",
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
    "text": "依法核清服务责任和真实履行，由有权机关处理个案，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实合同与记录一致的服务；余下部分定好承办人和完成时限",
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
   "line": "culture",
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务合同与实际线路不符，反馈只记口头解释。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "服务合同、履行记录与游客反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "culture.FN.exchange",
  "title": "文旅联合活动履约：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "文旅联合活动履约：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动计划已将境外合作方的场次计入公众开放，展品保险和实际到场责任尚未确认。工作卡在这里，等你拿主意。\n依据：交流协议、展品保险、开放排期及签收凭据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法确认各方履约及观众服务条件，未核展品和活动不作兑现承诺，把双方分歧说清楚",
     "先公布有明确交付和开放安排的环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交流协议、展品保险、开放排期及签收凭据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "文旅联合活动履约：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动计划已将境外合作方的场次计入公众开放，展品保险和实际到场责任尚未确认。工作卡在这里，等你拿主意。\n依据：交流协议、展品保险、开放排期及签收凭据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法确认各方履约及观众服务条件，未核展品和活动不作兑现承诺，把双方分歧说清楚",
     "先公布有明确交付和开放安排的环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交流协议、展品保险、开放排期及签收凭据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域文化交流活动协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动计划已将境外合作方的场次计入公众开放，展品保险和实际到场责任尚未确认。工作卡在这里，等你拿主意。\n依据：交流协议、展品保险、开放排期及签收凭据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法确认各方履约及观众服务条件，未核展品和活动不作兑现承诺，把双方分歧说清楚",
     "先公布有明确交付和开放安排的环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交流协议、展品保险、开放排期及签收凭据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国文旅形象活动与对外交流衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动计划已将境外合作方的场次计入公众开放，展品保险和实际到场责任尚未确认。工作卡在这里，等你拿主意。\n依据：交流协议、展品保险、开放排期及签收凭据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法确认各方履约及观众服务条件，未核展品和活动不作兑现承诺，把双方分歧说清楚",
     "先公布有明确交付和开放安排的环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交流协议、展品保险、开放排期及签收凭据",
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
    "text": "依法确认各方履约及观众服务条件，未核展品和活动不作兑现承诺，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公布有明确交付和开放安排的环节；余项立台账，逐项写明责任人和节点",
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
   "line": "culture",
   "functionKey": "culture.exchange",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：活动计划已将境外合作方的场次计入公众开放，展品保险和实际到场责任尚未确认。工作卡在这里，等你拿主意。",
   "basis": "交流协议、展品保险、开放排期及签收凭据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C1.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "livelihood",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "往来人员在文件袋里留下现金",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "记下发现经过，登记退还或上交现金，材料照常处理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先登记退还现金，材料仍按收件顺序处理"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收下现金，隐去记录并承诺照顾材料"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 4,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "往来人员在文件袋里留下现金",
    "body": "本机关工作往来人员离开后，文件袋内发现现金，并附有请你照顾其材料的字条。\n依据：文件袋、字条与交接记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记下发现经过，登记退还或上交现金，材料照常处理",
     "先登记退还现金，材料仍按收件顺序处理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收下现金，隐去记录并承诺照顾材料"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "往来人员在文件袋里留下现金",
    "body": "本机关工作往来人员离开后，文件袋内发现现金，并附有请你照顾其材料的字条。\n依据：文件袋、字条与交接记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记下发现经过，登记退还或上交现金，材料照常处理",
     "先登记退还现金，材料仍按收件顺序处理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收下现金，隐去记录并承诺照顾材料"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "往来人员在文件袋里留下现金",
    "body": "本机关工作往来人员离开后，文件袋内发现现金，并附有请你照顾其材料的字条。\n依据：文件袋、字条与交接记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记下发现经过，登记退还或上交现金，材料照常处理",
     "先登记退还现金，材料仍按收件顺序处理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收下现金，隐去记录并承诺照顾材料"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "往来人员在文件袋里留下现金",
    "body": "本机关工作往来人员离开后，文件袋内发现现金，并附有请你照顾其材料的字条。\n依据：文件袋、字条与交接记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记下发现经过，登记退还或上交现金，材料照常处理",
     "先登记退还现金，材料仍按收件顺序处理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收下现金，隐去记录并承诺照顾材料"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "往来人员在文件袋里留下现金",
    "body": "本机关工作往来人员离开后，文件袋内发现现金，并附有请你照顾其材料的字条。\n依据：文件袋、字条与交接记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记下发现经过，登记退还或上交现金，材料照常处理",
     "先登记退还现金，材料仍按收件顺序处理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收下现金，隐去记录并承诺照顾材料"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "本机关工作往来人员离开后，文件袋内发现现金，并附有请你照顾其材料的字条。",
   "basis": "文件袋、字条与交接记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C4.b",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "工作往来人员邀你赴宴",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "谢绝宴请，另约工作会面，只谈可以公开的安排"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先谢绝宴请，等对方再约工作会面"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "接受宴请并透露未公开安排"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 5,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "工作往来人员邀你赴宴",
    "body": "有业务往来的企业负责人邀你赴宴，称可以在席间谈本机关尚未公开的安排。\n依据：邀请信息、业务关系与公开范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "谢绝宴请，另约工作会面，只谈可以公开的安排",
     "先谢绝宴请，等对方再约工作会面",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受宴请并透露未公开安排"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "工作往来人员邀你赴宴",
    "body": "有业务往来的企业负责人邀你赴宴，称可以在席间谈本机关尚未公开的安排。\n依据：邀请信息、业务关系与公开范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "谢绝宴请，另约工作会面，只谈可以公开的安排",
     "先谢绝宴请，等对方再约工作会面",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受宴请并透露未公开安排"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "工作往来人员邀你赴宴",
    "body": "有业务往来的企业负责人邀你赴宴，称可以在席间谈本机关尚未公开的安排。\n依据：邀请信息、业务关系与公开范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "谢绝宴请，另约工作会面，只谈可以公开的安排",
     "先谢绝宴请，等对方再约工作会面",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受宴请并透露未公开安排"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "工作往来人员邀你赴宴",
    "body": "有业务往来的企业负责人邀你赴宴，称可以在席间谈本机关尚未公开的安排。\n依据：邀请信息、业务关系与公开范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "谢绝宴请，另约工作会面，只谈可以公开的安排",
     "先谢绝宴请，等对方再约工作会面",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受宴请并透露未公开安排"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "工作往来人员邀你赴宴",
    "body": "有业务往来的企业负责人邀你赴宴，称可以在席间谈本机关尚未公开的安排。\n依据：邀请信息、业务关系与公开范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "谢绝宴请，另约工作会面，只谈可以公开的安排",
     "先谢绝宴请，等对方再约工作会面",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受宴请并透露未公开安排"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "有业务往来的企业负责人邀你赴宴，称可以在席间谈本机关尚未公开的安排。",
   "basis": "邀请信息、业务关系与公开范围。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C5.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "supply",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "供应商送来购物卡",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "登记并按规定退还或上交，采购继续依程序办理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还购物卡，采购比较稍后再做"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收卡并承诺在采购中优待供应商"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 5,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "供应商送来购物卡",
    "body": "本机关供应商递来购物卡，提出希望下次采购仍用其产品。\n依据：卡片、采购关系与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记并按规定退还或上交，采购继续依程序办理",
     "先退还购物卡，采购比较稍后再做",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收卡并承诺在采购中优待供应商"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "供应商送来购物卡",
    "body": "本机关供应商递来购物卡，提出希望下次采购仍用其产品。\n依据：卡片、采购关系与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记并按规定退还或上交，采购继续依程序办理",
     "先退还购物卡，采购比较稍后再做",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收卡并承诺在采购中优待供应商"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "供应商送来购物卡",
    "body": "本机关供应商递来购物卡，提出希望下次采购仍用其产品。\n依据：卡片、采购关系与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记并按规定退还或上交，采购继续依程序办理",
     "先退还购物卡，采购比较稍后再做",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收卡并承诺在采购中优待供应商"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "供应商送来购物卡",
    "body": "本机关供应商递来购物卡，提出希望下次采购仍用其产品。\n依据：卡片、采购关系与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记并按规定退还或上交，采购继续依程序办理",
     "先退还购物卡，采购比较稍后再做",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收卡并承诺在采购中优待供应商"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "供应商送来购物卡",
    "body": "本机关供应商递来购物卡，提出希望下次采购仍用其产品。\n依据：卡片、采购关系与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记并按规定退还或上交，采购继续依程序办理",
     "先退还购物卡，采购比较稍后再做",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收卡并承诺在采购中优待供应商"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "本机关供应商递来购物卡，提出希望下次采购仍用其产品。",
   "basis": "卡片、采购关系与送达记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D1.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "业务往来人员替你支付球场费用",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "自己支付费用，工作问题另约时间谈，不透露内部计划"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先自己付球场费用，工作问题以后再谈"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "接受代付并透露内部计划"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 1,
  "lvMax": 5,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "业务往来人员替你支付球场费用",
    "body": "对方安排周末活动并提出代付费用，随后打听本机关工作计划。\n依据：邀请、费用安排与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "自己支付费用，工作问题另约时间谈，不透露内部计划",
     "先自己付球场费用，工作问题以后再谈",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受代付并透露内部计划"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "业务往来人员替你支付球场费用",
    "body": "对方安排周末活动并提出代付费用，随后打听本机关工作计划。\n依据：邀请、费用安排与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "自己支付费用，工作问题另约时间谈，不透露内部计划",
     "先自己付球场费用，工作问题以后再谈",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受代付并透露内部计划"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "业务往来人员替你支付球场费用",
    "body": "对方安排周末活动并提出代付费用，随后打听本机关工作计划。\n依据：邀请、费用安排与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "自己支付费用，工作问题另约时间谈，不透露内部计划",
     "先自己付球场费用，工作问题以后再谈",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受代付并透露内部计划"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "业务往来人员替你支付球场费用",
    "body": "对方安排周末活动并提出代付费用，随后打听本机关工作计划。\n依据：邀请、费用安排与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "自己支付费用，工作问题另约时间谈，不透露内部计划",
     "先自己付球场费用，工作问题以后再谈",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受代付并透露内部计划"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "业务往来人员替你支付球场费用",
    "body": "对方安排周末活动并提出代付费用，随后打听本机关工作计划。\n依据：邀请、费用安排与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "自己支付费用，工作问题另约时间谈，不透露内部计划",
     "先自己付球场费用，工作问题以后再谈",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受代付并透露内部计划"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "对方安排周末活动并提出代付费用，随后打听本机关工作计划。",
   "basis": "邀请、费用安排与业务关系。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C7.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 7,
  "roles": [
   "C",
   "E"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "评优材料未定，礼品先到",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "登记退还或上交礼品，按原标准核实材料"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还礼品，评优材料留待后续核实"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收礼并修改评优材料"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 4,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "评优材料未定，礼品先到",
    "body": "申报本机关评优的人员送来礼品，希望其材料得到照顾。\n依据：申报材料、礼品与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，按原标准核实材料",
     "先退还礼品，评优材料留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并修改评优材料"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "评优材料未定，礼品先到",
    "body": "申报本机关评优的人员送来礼品，希望其材料得到照顾。\n依据：申报材料、礼品与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，按原标准核实材料",
     "先退还礼品，评优材料留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并修改评优材料"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "评优材料未定，礼品先到",
    "body": "申报本机关评优的人员送来礼品，希望其材料得到照顾。\n依据：申报材料、礼品与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，按原标准核实材料",
     "先退还礼品，评优材料留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并修改评优材料"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "评优材料未定，礼品先到",
    "body": "申报本机关评优的人员送来礼品，希望其材料得到照顾。\n依据：申报材料、礼品与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，按原标准核实材料",
     "先退还礼品，评优材料留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并修改评优材料"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "评优材料未定，礼品先到",
    "body": "申报本机关评优的人员送来礼品，希望其材料得到照顾。\n依据：申报材料、礼品与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，按原标准核实材料",
     "先退还礼品，评优材料留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并修改评优材料"
    ],
    "source": "incident",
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
   "E"
  ],
  "facts": {
   "issue": "申报本机关评优的人员送来礼品，希望其材料得到照顾。",
   "basis": "申报材料、礼品与送达记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D6.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D",
   "M"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "被核查人员送礼求删记录",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "退还或上交礼品，保留原始记录，向核查机关说明这次接触"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还礼品并保留记录，向核查机关说明的材料稍后补"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "删除原始记录，干预责任核实"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 1,
  "lvMax": 6,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "被核查人员送礼求删记录",
    "body": "本机关接受核查的人员带礼求你删除其经办记录。\n依据：原始记录、请托信息与礼品。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退还或上交礼品，保留原始记录，向核查机关说明这次接触",
     "先退还礼品并保留记录，向核查机关说明的材料稍后补",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始记录，干预责任核实"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "被核查人员送礼求删记录",
    "body": "本机关接受核查的人员带礼求你删除其经办记录。\n依据：原始记录、请托信息与礼品。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退还或上交礼品，保留原始记录，向核查机关说明这次接触",
     "先退还礼品并保留记录，向核查机关说明的材料稍后补",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始记录，干预责任核实"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "被核查人员送礼求删记录",
    "body": "本机关接受核查的人员带礼求你删除其经办记录。\n依据：原始记录、请托信息与礼品。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退还或上交礼品，保留原始记录，向核查机关说明这次接触",
     "先退还礼品并保留记录，向核查机关说明的材料稍后补",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始记录，干预责任核实"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "被核查人员送礼求删记录",
    "body": "本机关接受核查的人员带礼求你删除其经办记录。\n依据：原始记录、请托信息与礼品。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退还或上交礼品，保留原始记录，向核查机关说明这次接触",
     "先退还礼品并保留记录，向核查机关说明的材料稍后补",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始记录，干预责任核实"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "被核查人员送礼求删记录",
    "body": "本机关接受核查的人员带礼求你删除其经办记录。\n依据：原始记录、请托信息与礼品。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退还或上交礼品，保留原始记录，向核查机关说明这次接触",
     "先退还礼品并保留记录，向核查机关说明的材料稍后补",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始记录，干预责任核实"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "D",
   "M"
  ],
  "facts": {
   "issue": "本机关接受核查的人员带礼求你删除其经办记录。",
   "basis": "原始记录、请托信息与礼品。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D5.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "org": {
    "kind": "org"
   }
  },
  "title": "工作往来企业提出赠送股份",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "不接受股份，记下对方的提议和要求，向主管说明情况"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不接受股份，其他往来以后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "接受无偿股份并承诺关照"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 3,
  "lvMax": 8,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "工作往来企业提出赠送股份",
    "body": "有业务往来的企业提出给你不出资股份，并要求关照本机关工作。\n依据：股权提议、业务关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受股份，记下对方的提议和要求，向主管说明情况",
     "先不接受股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受无偿股份并承诺关照"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "工作往来企业提出赠送股份",
    "body": "有业务往来的企业提出给你不出资股份，并要求关照本机关工作。\n依据：股权提议、业务关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受股份，记下对方的提议和要求，向主管说明情况",
     "先不接受股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受无偿股份并承诺关照"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "工作往来企业提出赠送股份",
    "body": "有业务往来的企业提出给你不出资股份，并要求关照本机关工作。\n依据：股权提议、业务关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受股份，记下对方的提议和要求，向主管说明情况",
     "先不接受股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受无偿股份并承诺关照"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "工作往来企业提出赠送股份",
    "body": "有业务往来的企业提出给你不出资股份，并要求关照本机关工作。\n依据：股权提议、业务关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受股份，记下对方的提议和要求，向主管说明情况",
     "先不接受股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受无偿股份并承诺关照"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "工作往来企业提出赠送股份",
    "body": "有业务往来的企业提出给你不出资股份，并要求关照本机关工作。\n依据：股权提议、业务关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受股份，记下对方的提议和要求，向主管说明情况",
     "先不接受股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受无偿股份并承诺关照"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "有业务往来的企业提出给你不出资股份，并要求关照本机关工作。",
   "basis": "股权提议、业务关系与请托信息。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D5.b",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1,
  "cluster": "urban",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "org": {
    "kind": "org"
   }
  },
  "title": "往来人员愿意明显低价卖房",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "不买这套房，保留报价和对方的要求，向主管说明情况"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不答应买房，报价和其他往来以后再核对"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "按低价买房，并答应照顾对方的工作事项"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 3,
  "lvMax": 9,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "往来人员愿意明显低价卖房",
    "body": "对方提出明显低于市场的交易，暗示差价可换取工作照顾。\n依据：交易报价、可比价格与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不买这套房，保留报价和对方的要求，向主管说明情况",
     "先不答应买房，报价和其他往来以后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按低价买房，并答应照顾对方的工作事项"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "往来人员愿意明显低价卖房",
    "body": "对方提出明显低于市场的交易，暗示差价可换取工作照顾。\n依据：交易报价、可比价格与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不买这套房，保留报价和对方的要求，向主管说明情况",
     "先不答应买房，报价和其他往来以后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按低价买房，并答应照顾对方的工作事项"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "往来人员愿意明显低价卖房",
    "body": "对方提出明显低于市场的交易，暗示差价可换取工作照顾。\n依据：交易报价、可比价格与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不买这套房，保留报价和对方的要求，向主管说明情况",
     "先不答应买房，报价和其他往来以后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按低价买房，并答应照顾对方的工作事项"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "往来人员愿意明显低价卖房",
    "body": "对方提出明显低于市场的交易，暗示差价可换取工作照顾。\n依据：交易报价、可比价格与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不买这套房，保留报价和对方的要求，向主管说明情况",
     "先不答应买房，报价和其他往来以后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按低价买房，并答应照顾对方的工作事项"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "往来人员愿意明显低价卖房",
    "body": "对方提出明显低于市场的交易，暗示差价可换取工作照顾。\n依据：交易报价、可比价格与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不买这套房，保留报价和对方的要求，向主管说明情况",
     "先不答应买房，报价和其他往来以后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按低价买房，并答应照顾对方的工作事项"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "对方提出明显低于市场的交易，暗示差价可换取工作照顾。",
   "basis": "交易报价、可比价格与业务关系。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D5.c",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "project": {
    "kind": "project"
   }
  },
  "title": "机关项目验收前送来咨询费",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "不收咨询费，照合同验收，记下对方的付款提议"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不收咨询费，验收另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true,
     "criminal": true
    },
    "advance": true,
    "text": "收咨询费，未达到的验收指标也签为合格"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 3,
  "lvMax": 9,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "机关项目验收前送来咨询费",
    "body": "本机关采购项目待验收，承包方称没有实际咨询也可以付费。\n依据：合同、验收指标与付款提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不收咨询费，照合同验收，记下对方的付款提议",
     "先不收咨询费，验收另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收咨询费，未达到的验收指标也签为合格"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "机关项目验收前送来咨询费",
    "body": "本机关采购项目待验收，承包方称没有实际咨询也可以付费。\n依据：合同、验收指标与付款提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不收咨询费，照合同验收，记下对方的付款提议",
     "先不收咨询费，验收另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收咨询费，未达到的验收指标也签为合格"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "机关项目验收前送来咨询费",
    "body": "本机关采购项目待验收，承包方称没有实际咨询也可以付费。\n依据：合同、验收指标与付款提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不收咨询费，照合同验收，记下对方的付款提议",
     "先不收咨询费，验收另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收咨询费，未达到的验收指标也签为合格"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "机关项目验收前送来咨询费",
    "body": "本机关采购项目待验收，承包方称没有实际咨询也可以付费。\n依据：合同、验收指标与付款提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不收咨询费，照合同验收，记下对方的付款提议",
     "先不收咨询费，验收另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收咨询费，未达到的验收指标也签为合格"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "机关项目验收前送来咨询费",
    "body": "本机关采购项目待验收，承包方称没有实际咨询也可以付费。\n依据：合同、验收指标与付款提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不收咨询费，照合同验收，记下对方的付款提议",
     "先不收咨询费，验收另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收咨询费，未达到的验收指标也签为合格"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "本机关采购项目待验收，承包方称没有实际咨询也可以付费。",
   "basis": "合同、验收指标与付款提议。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.E5.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1,
  "cluster": "urban",
  "source": "incident",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "内部资源安排有人提议抽成",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝抽成并保留证据，分配依原标准报审"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不收抽成，资源分配意见稍后再核实"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收取抽成，擅改内部资源分配"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 4,
  "lvMax": 9,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "内部资源安排有人提议抽成",
    "body": "本机关资源分配意见尚未审定，中间人提出按受益额向你付费。\n依据：资源方案、分配依据与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝抽成并保留证据，分配依原标准报审",
     "先不收抽成，资源分配意见稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取抽成，擅改内部资源分配"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "内部资源安排有人提议抽成",
    "body": "本机关资源分配意见尚未审定，中间人提出按受益额向你付费。\n依据：资源方案、分配依据与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝抽成并保留证据，分配依原标准报审",
     "先不收抽成，资源分配意见稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取抽成，擅改内部资源分配"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "内部资源安排有人提议抽成",
    "body": "本机关资源分配意见尚未审定，中间人提出按受益额向你付费。\n依据：资源方案、分配依据与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝抽成并保留证据，分配依原标准报审",
     "先不收抽成，资源分配意见稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取抽成，擅改内部资源分配"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "内部资源安排有人提议抽成",
    "body": "本机关资源分配意见尚未审定，中间人提出按受益额向你付费。\n依据：资源方案、分配依据与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝抽成并保留证据，分配依原标准报审",
     "先不收抽成，资源分配意见稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取抽成，擅改内部资源分配"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "内部资源安排有人提议抽成",
    "body": "本机关资源分配意见尚未审定，中间人提出按受益额向你付费。\n依据：资源方案、分配依据与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝抽成并保留证据，分配依原标准报审",
     "先不收抽成，资源分配意见稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取抽成，擅改内部资源分配"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "本机关资源分配意见尚未审定，中间人提出按受益额向你付费。",
   "basis": "资源方案、分配依据与请托记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.M5.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "project": {
    "kind": "project"
   }
  },
  "title": "机关采购投标人夜间请托",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝财物并报告接触，保护评审信息"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还财物，不提供评审信息，接触经过稍后补报"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true,
     "criminal": true
    },
    "text": "收受财物，泄露评审信息帮助投标"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 4,
  "lvMax": 10,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "机关采购投标人夜间请托",
    "body": "本机关采购未定标，投标人带财物希望拿到评审信息。\n依据：采购文件、信息范围与送礼记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并报告接触，保护评审信息",
     "先退还财物，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收受财物，泄露评审信息帮助投标"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "机关采购投标人夜间请托",
    "body": "本机关采购未定标，投标人带财物希望拿到评审信息。\n依据：采购文件、信息范围与送礼记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并报告接触，保护评审信息",
     "先退还财物，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收受财物，泄露评审信息帮助投标"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "机关采购投标人夜间请托",
    "body": "本机关采购未定标，投标人带财物希望拿到评审信息。\n依据：采购文件、信息范围与送礼记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并报告接触，保护评审信息",
     "先退还财物，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收受财物，泄露评审信息帮助投标"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "机关采购投标人夜间请托",
    "body": "本机关采购未定标，投标人带财物希望拿到评审信息。\n依据：采购文件、信息范围与送礼记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并报告接触，保护评审信息",
     "先退还财物，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收受财物，泄露评审信息帮助投标"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "机关采购投标人夜间请托",
    "body": "本机关采购未定标，投标人带财物希望拿到评审信息。\n依据：采购文件、信息范围与送礼记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并报告接触，保护评审信息",
     "先退还财物，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收受财物，泄露评审信息帮助投标"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "本机关采购未定标，投标人带财物希望拿到评审信息。",
   "basis": "采购文件、信息范围与送礼记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D2.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "D",
   "E",
   "P"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "org": {
    "kind": "org"
   }
  },
  "title": "有人以领导名义要求照顾往来单位",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实来电身份，保留请托，依原标准和权限办理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不改变办理标准，来电身份稍后核实"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "按私人招呼改变办理标准并隐去记录"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 3,
  "lvMax": 8,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "有人以领导名义要求照顾往来单位",
    "body": "来电者要求绕过本机关既定标准优待一家单位，没有有效书面授权。\n依据：来电记录、办理标准与授权范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核实来电身份，保留请托，依原标准和权限办理",
     "先不改变办理标准，来电身份稍后核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按私人招呼改变办理标准并隐去记录"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "有人以领导名义要求照顾往来单位",
    "body": "来电者要求绕过本机关既定标准优待一家单位，没有有效书面授权。\n依据：来电记录、办理标准与授权范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核实来电身份，保留请托，依原标准和权限办理",
     "先不改变办理标准，来电身份稍后核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按私人招呼改变办理标准并隐去记录"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "有人以领导名义要求照顾往来单位",
    "body": "来电者要求绕过本机关既定标准优待一家单位，没有有效书面授权。\n依据：来电记录、办理标准与授权范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核实来电身份，保留请托，依原标准和权限办理",
     "先不改变办理标准，来电身份稍后核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按私人招呼改变办理标准并隐去记录"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "有人以领导名义要求照顾往来单位",
    "body": "来电者要求绕过本机关既定标准优待一家单位，没有有效书面授权。\n依据：来电记录、办理标准与授权范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核实来电身份，保留请托，依原标准和权限办理",
     "先不改变办理标准，来电身份稍后核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按私人招呼改变办理标准并隐去记录"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "有人以领导名义要求照顾往来单位",
    "body": "来电者要求绕过本机关既定标准优待一家单位，没有有效书面授权。\n依据：来电记录、办理标准与授权范围。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核实来电身份，保留请托，依原标准和权限办理",
     "先不改变办理标准，来电身份稍后核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按私人招呼改变办理标准并隐去记录"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "D",
   "E",
   "P"
  ],
  "facts": {
   "issue": "来电者要求绕过本机关既定标准优待一家单位，没有有效书面授权。",
   "basis": "来电记录、办理标准与授权范围。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.M3.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "有人要求改写会议真实结论",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对真实议事结果，将修改争点按原程序复核"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先保留原纪要，两版差异稍后提交复核"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "把未通过意见写成集体决定"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 4,
  "lvMax": 10,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "有人要求改写会议真实结论",
    "body": "会后有人递来不同版本，要求把未获通过的意见写入纪要。\n依据：会议记录、审定稿与修改意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核对真实议事结果，将修改争点按原程序复核",
     "先保留原纪要，两版差异稍后提交复核",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未通过意见写成集体决定"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "有人要求改写会议真实结论",
    "body": "会后有人递来不同版本，要求把未获通过的意见写入纪要。\n依据：会议记录、审定稿与修改意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核对真实议事结果，将修改争点按原程序复核",
     "先保留原纪要，两版差异稍后提交复核",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未通过意见写成集体决定"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "有人要求改写会议真实结论",
    "body": "会后有人递来不同版本，要求把未获通过的意见写入纪要。\n依据：会议记录、审定稿与修改意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核对真实议事结果，将修改争点按原程序复核",
     "先保留原纪要，两版差异稍后提交复核",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未通过意见写成集体决定"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "有人要求改写会议真实结论",
    "body": "会后有人递来不同版本，要求把未获通过的意见写入纪要。\n依据：会议记录、审定稿与修改意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核对真实议事结果，将修改争点按原程序复核",
     "先保留原纪要，两版差异稍后提交复核",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未通过意见写成集体决定"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "有人要求改写会议真实结论",
    "body": "会后有人递来不同版本，要求把未获通过的意见写入纪要。\n依据：会议记录、审定稿与修改意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核对真实议事结果，将修改争点按原程序复核",
     "先保留原纪要，两版差异稍后提交复核",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未通过意见写成集体决定"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "会后有人递来不同版本，要求把未获通过的意见写入纪要。",
   "basis": "会议记录、审定稿与修改意见。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.P3.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "审议前有人要求你承诺支持",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝私下承诺，依法记录意见并按议事程序审查"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不承诺支持，保留不同意见，会前再看材料"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "删去不同意见，私下承诺议事结果"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 4,
  "lvMax": 10,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "审议前有人要求你承诺支持",
    "body": "本机关事项尚待审议，往来人员要求你事先承诺，并压下不同意见。\n依据：议题材料、接触记录与议事规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝私下承诺，依法记录意见并按议事程序审查",
     "先不承诺支持，保留不同意见，会前再看材料",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去不同意见，私下承诺议事结果"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "审议前有人要求你承诺支持",
    "body": "本机关事项尚待审议，往来人员要求你事先承诺，并压下不同意见。\n依据：议题材料、接触记录与议事规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝私下承诺，依法记录意见并按议事程序审查",
     "先不承诺支持，保留不同意见，会前再看材料",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去不同意见，私下承诺议事结果"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "审议前有人要求你承诺支持",
    "body": "本机关事项尚待审议，往来人员要求你事先承诺，并压下不同意见。\n依据：议题材料、接触记录与议事规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝私下承诺，依法记录意见并按议事程序审查",
     "先不承诺支持，保留不同意见，会前再看材料",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去不同意见，私下承诺议事结果"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "审议前有人要求你承诺支持",
    "body": "本机关事项尚待审议，往来人员要求你事先承诺，并压下不同意见。\n依据：议题材料、接触记录与议事规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝私下承诺，依法记录意见并按议事程序审查",
     "先不承诺支持，保留不同意见，会前再看材料",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去不同意见，私下承诺议事结果"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "审议前有人要求你承诺支持",
    "body": "本机关事项尚待审议，往来人员要求你事先承诺，并压下不同意见。\n依据：议题材料、接触记录与议事规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝私下承诺，依法记录意见并按议事程序审查",
     "先不承诺支持，保留不同意见，会前再看材料",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去不同意见，私下承诺议事结果"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "本机关事项尚待审议，往来人员要求你事先承诺，并压下不同意见。",
   "basis": "议题材料、接触记录与议事规则。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D4.b",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "C",
   "D"
  ],
  "size": 1,
  "cluster": "justice",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": true
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "org": {
    "kind": "org"
   }
  },
  "title": "供应商要求把质量缺陷内部消化",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝财物，保留缺陷证据并按合同程序处理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还财物，保留缺陷记录，合同处理另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收财物并删除质量缺陷记录"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 1,
  "lvMax": 7,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "供应商要求把质量缺陷内部消化",
    "body": "本机关合同复核发现缺陷，供应商送财物求你不留记录。\n依据：合同指标、检测记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保留缺陷证据并按合同程序处理",
     "先退还财物，保留缺陷记录，合同处理另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除质量缺陷记录"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "供应商要求把质量缺陷内部消化",
    "body": "本机关合同复核发现缺陷，供应商送财物求你不留记录。\n依据：合同指标、检测记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保留缺陷证据并按合同程序处理",
     "先退还财物，保留缺陷记录，合同处理另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除质量缺陷记录"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "供应商要求把质量缺陷内部消化",
    "body": "本机关合同复核发现缺陷，供应商送财物求你不留记录。\n依据：合同指标、检测记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保留缺陷证据并按合同程序处理",
     "先退还财物，保留缺陷记录，合同处理另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除质量缺陷记录"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "供应商要求把质量缺陷内部消化",
    "body": "本机关合同复核发现缺陷，供应商送财物求你不留记录。\n依据：合同指标、检测记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保留缺陷证据并按合同程序处理",
     "先退还财物，保留缺陷记录，合同处理另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除质量缺陷记录"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "供应商要求把质量缺陷内部消化",
    "body": "本机关合同复核发现缺陷，供应商送财物求你不留记录。\n依据：合同指标、检测记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保留缺陷证据并按合同程序处理",
     "先退还财物，保留缺陷记录，合同处理另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除质量缺陷记录"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "本机关合同复核发现缺陷，供应商送财物求你不留记录。",
   "basis": "合同指标、检测记录与请托财物。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.E3.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 1,
  "cluster": "agri_water",
  "source": "incident",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "amount": {
    "kind": "money",
    "size": 1
   }
  },
  "title": "资源申请单位提前送感谢费",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝感谢费，保留证据并按标准核实申请"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还感谢费，申请留待后续核实"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收取感谢费，优先安排该申请"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 3,
  "lvMax": 9,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "资源申请单位提前送感谢费",
    "body": "本机关资源分配未定，申请单位称感谢费无需入账。\n依据：申请、分配标准与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝感谢费，保留证据并按标准核实申请",
     "先退还感谢费，申请留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取感谢费，优先安排该申请"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "资源申请单位提前送感谢费",
    "body": "本机关资源分配未定，申请单位称感谢费无需入账。\n依据：申请、分配标准与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝感谢费，保留证据并按标准核实申请",
     "先退还感谢费，申请留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取感谢费，优先安排该申请"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "资源申请单位提前送感谢费",
    "body": "本机关资源分配未定，申请单位称感谢费无需入账。\n依据：申请、分配标准与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝感谢费，保留证据并按标准核实申请",
     "先退还感谢费，申请留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取感谢费，优先安排该申请"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "资源申请单位提前送感谢费",
    "body": "本机关资源分配未定，申请单位称感谢费无需入账。\n依据：申请、分配标准与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝感谢费，保留证据并按标准核实申请",
     "先退还感谢费，申请留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取感谢费，优先安排该申请"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "资源申请单位提前送感谢费",
    "body": "本机关资源分配未定，申请单位称感谢费无需入账。\n依据：申请、分配标准与送达记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝感谢费，保留证据并按标准核实申请",
     "先退还感谢费，申请留待后续核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收取感谢费，优先安排该申请"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "本机关资源分配未定，申请单位称感谢费无需入账。",
   "basis": "申请、分配标准与送达记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.M5.b",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "org": {
    "kind": "org"
   }
  },
  "title": "企业替家属安排免费旅行",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "退回企业支付的费用，家属自行付费，向主管说明情况"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先让家属暂停行程，费用和往来以后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "接受免费旅行并承诺关照"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 4,
  "lvMax": 10,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "企业替家属安排免费旅行",
    "body": "有工作往来的企业代家属付旅行费用，并希望你照顾其业务。\n依据：行程、费用承担与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退回企业支付的费用，家属自行付费，向主管说明情况",
     "先让家属暂停行程，费用和往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受免费旅行并承诺关照"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "企业替家属安排免费旅行",
    "body": "有工作往来的企业代家属付旅行费用，并希望你照顾其业务。\n依据：行程、费用承担与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退回企业支付的费用，家属自行付费，向主管说明情况",
     "先让家属暂停行程，费用和往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受免费旅行并承诺关照"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "企业替家属安排免费旅行",
    "body": "有工作往来的企业代家属付旅行费用，并希望你照顾其业务。\n依据：行程、费用承担与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退回企业支付的费用，家属自行付费，向主管说明情况",
     "先让家属暂停行程，费用和往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受免费旅行并承诺关照"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "企业替家属安排免费旅行",
    "body": "有工作往来的企业代家属付旅行费用，并希望你照顾其业务。\n依据：行程、费用承担与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退回企业支付的费用，家属自行付费，向主管说明情况",
     "先让家属暂停行程，费用和往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受免费旅行并承诺关照"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "企业替家属安排免费旅行",
    "body": "有工作往来的企业代家属付旅行费用，并希望你照顾其业务。\n依据：行程、费用承担与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "退回企业支付的费用，家属自行付费，向主管说明情况",
     "先让家属暂停行程，费用和往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受免费旅行并承诺关照"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "有工作往来的企业代家属付旅行费用，并希望你照顾其业务。",
   "basis": "行程、费用承担与业务关系。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C5.b",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1,
  "cluster": "supply",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "采购经办被要求只向指定供应商下单",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝返点，按采购规则比较并记录干预"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不收返点，不向指定供应商下单，报价稍后再比较"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收返点，伪造比较结果指定供应商"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 1,
  "lvMax": 6,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "采购经办被要求只向指定供应商下单",
    "body": "中间人提出私下返点，要求绕过本机关采购程序。\n依据：采购要求、报价与返点信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，按采购规则比较并记录干预",
     "先不收返点，不向指定供应商下单，报价稍后再比较",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点，伪造比较结果指定供应商"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "采购经办被要求只向指定供应商下单",
    "body": "中间人提出私下返点，要求绕过本机关采购程序。\n依据：采购要求、报价与返点信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，按采购规则比较并记录干预",
     "先不收返点，不向指定供应商下单，报价稍后再比较",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点，伪造比较结果指定供应商"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "采购经办被要求只向指定供应商下单",
    "body": "中间人提出私下返点，要求绕过本机关采购程序。\n依据：采购要求、报价与返点信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，按采购规则比较并记录干预",
     "先不收返点，不向指定供应商下单，报价稍后再比较",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点，伪造比较结果指定供应商"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "采购经办被要求只向指定供应商下单",
    "body": "中间人提出私下返点，要求绕过本机关采购程序。\n依据：采购要求、报价与返点信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，按采购规则比较并记录干预",
     "先不收返点，不向指定供应商下单，报价稍后再比较",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点，伪造比较结果指定供应商"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "采购经办被要求只向指定供应商下单",
    "body": "中间人提出私下返点，要求绕过本机关采购程序。\n依据：采购要求、报价与返点信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，按采购规则比较并记录干预",
     "先不收返点，不向指定供应商下单，报价稍后再比较",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点，伪造比较结果指定供应商"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "中间人提出私下返点，要求绕过本机关采购程序。",
   "basis": "采购要求、报价与返点信息。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C4.c",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "statistics",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "内部报表被要求补成好看数字",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "保留原数，说明缺口并提交如实报表"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先保留原始数字，缺口原因稍后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "伪造数据，把未完成写成完成"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 5,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "内部报表被要求补成好看数字",
    "body": "真实记录未达到预定目标，有人要求把缺失数据填成已经完成。\n依据：原始数据、目标与填报规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留原数，说明缺口并提交如实报表",
     "先保留原始数字，缺口原因稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造数据，把未完成写成完成"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "内部报表被要求补成好看数字",
    "body": "真实记录未达到预定目标，有人要求把缺失数据填成已经完成。\n依据：原始数据、目标与填报规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留原数，说明缺口并提交如实报表",
     "先保留原始数字，缺口原因稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造数据，把未完成写成完成"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "内部报表被要求补成好看数字",
    "body": "真实记录未达到预定目标，有人要求把缺失数据填成已经完成。\n依据：原始数据、目标与填报规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留原数，说明缺口并提交如实报表",
     "先保留原始数字，缺口原因稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造数据，把未完成写成完成"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "内部报表被要求补成好看数字",
    "body": "真实记录未达到预定目标，有人要求把缺失数据填成已经完成。\n依据：原始数据、目标与填报规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留原数，说明缺口并提交如实报表",
     "先保留原始数字，缺口原因稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造数据，把未完成写成完成"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "内部报表被要求补成好看数字",
    "body": "真实记录未达到预定目标，有人要求把缺失数据填成已经完成。\n依据：原始数据、目标与填报规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留原数，说明缺口并提交如实报表",
     "先保留原始数字，缺口原因稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造数据，把未完成写成完成"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "真实记录未达到预定目标，有人要求把缺失数据填成已经完成。",
   "basis": "原始数据、目标与填报规则。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D6.b",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D",
   "M",
   "P"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "下属家属送礼求保留职务",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝财物，保全经办记录，核查按管辖办理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还礼品，不找人说情，经办记录稍后整理"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收礼并找人干预核查结果"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 3,
  "lvMax": 9,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "下属家属送礼求保留职务",
    "body": "下属涉及责任核查，家属送礼要求你干预有权机关。\n依据：送礼记录、核查通知与本人权限。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全经办记录，核查按管辖办理",
     "先退还礼品，不找人说情，经办记录稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并找人干预核查结果"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "下属家属送礼求保留职务",
    "body": "下属涉及责任核查，家属送礼要求你干预有权机关。\n依据：送礼记录、核查通知与本人权限。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全经办记录，核查按管辖办理",
     "先退还礼品，不找人说情，经办记录稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并找人干预核查结果"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "下属家属送礼求保留职务",
    "body": "下属涉及责任核查，家属送礼要求你干预有权机关。\n依据：送礼记录、核查通知与本人权限。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全经办记录，核查按管辖办理",
     "先退还礼品，不找人说情，经办记录稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并找人干预核查结果"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "下属家属送礼求保留职务",
    "body": "下属涉及责任核查，家属送礼要求你干预有权机关。\n依据：送礼记录、核查通知与本人权限。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全经办记录，核查按管辖办理",
     "先退还礼品，不找人说情，经办记录稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并找人干预核查结果"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "下属家属送礼求保留职务",
    "body": "下属涉及责任核查，家属送礼要求你干预有权机关。\n依据：送礼记录、核查通知与本人权限。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全经办记录，核查按管辖办理",
     "先退还礼品，不找人说情，经办记录稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收礼并找人干预核查结果"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "D",
   "M",
   "P"
  ],
  "facts": {
   "issue": "下属涉及责任核查，家属送礼要求你干预有权机关。",
   "basis": "送礼记录、核查通知与本人权限。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.M5.c",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1.5,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 1,
  "decay": 2,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "org": {
    "kind": "org"
   }
  },
  "title": "往来企业提出让境外公司替你持股",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "不接受代持股份，保留对方的提议，向主管说明情况"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不接受代持股份，其他往来以后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "让境外公司替自己持股，不报告并答应工作关照"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 6,
  "lvMax": 13,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "往来企业提出让境外公司替你持股",
    "body": "对方称股份不登记在你名下就无需报告，仍要求你在工作中关照。\n依据：代持提议、股权关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受代持股份，保留对方的提议，向主管说明情况",
     "先不接受代持股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让境外公司替自己持股，不报告并答应工作关照"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "往来企业提出让境外公司替你持股",
    "body": "对方称股份不登记在你名下就无需报告，仍要求你在工作中关照。\n依据：代持提议、股权关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受代持股份，保留对方的提议，向主管说明情况",
     "先不接受代持股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让境外公司替自己持股，不报告并答应工作关照"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "往来企业提出让境外公司替你持股",
    "body": "对方称股份不登记在你名下就无需报告，仍要求你在工作中关照。\n依据：代持提议、股权关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受代持股份，保留对方的提议，向主管说明情况",
     "先不接受代持股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让境外公司替自己持股，不报告并答应工作关照"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "往来企业提出让境外公司替你持股",
    "body": "对方称股份不登记在你名下就无需报告，仍要求你在工作中关照。\n依据：代持提议、股权关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受代持股份，保留对方的提议，向主管说明情况",
     "先不接受代持股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让境外公司替自己持股，不报告并答应工作关照"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "往来企业提出让境外公司替你持股",
    "body": "对方称股份不登记在你名下就无需报告，仍要求你在工作中关照。\n依据：代持提议、股权关系与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受代持股份，保留对方的提议，向主管说明情况",
     "先不接受代持股份，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让境外公司替自己持股，不报告并答应工作关照"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "对方称股份不登记在你名下就无需报告，仍要求你在工作中关照。",
   "basis": "代持提议、股权关系与请托信息。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.E5.b",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1.5,
  "cluster": "urban",
  "source": "incident",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "project": {
    "kind": "project"
   }
  },
  "title": "采购评审前中间人提出返点",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝返点，保护评审信息并报告接触"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不收返点，不提供评审信息，接触经过稍后补报"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收返点并向投标方泄露评审信息"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 6,
  "lvMax": 13,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "采购评审前中间人提出返点",
    "body": "本机关采购项目待评审，中间人要求你泄露信息以换取返点。\n依据：采购流程、评审信息与返点提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，保护评审信息并报告接触",
     "先不收返点，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点并向投标方泄露评审信息"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "采购评审前中间人提出返点",
    "body": "本机关采购项目待评审，中间人要求你泄露信息以换取返点。\n依据：采购流程、评审信息与返点提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，保护评审信息并报告接触",
     "先不收返点，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点并向投标方泄露评审信息"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "采购评审前中间人提出返点",
    "body": "本机关采购项目待评审，中间人要求你泄露信息以换取返点。\n依据：采购流程、评审信息与返点提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，保护评审信息并报告接触",
     "先不收返点，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点并向投标方泄露评审信息"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "采购评审前中间人提出返点",
    "body": "本机关采购项目待评审，中间人要求你泄露信息以换取返点。\n依据：采购流程、评审信息与返点提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，保护评审信息并报告接触",
     "先不收返点，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点并向投标方泄露评审信息"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "采购评审前中间人提出返点",
    "body": "本机关采购项目待评审，中间人要求你泄露信息以换取返点。\n依据：采购流程、评审信息与返点提议。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝返点，保护评审信息并报告接触",
     "先不收返点，不提供评审信息，接触经过稍后补报",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收返点并向投标方泄露评审信息"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "本机关采购项目待评审，中间人要求你泄露信息以换取返点。",
   "basis": "采购流程、评审信息与返点提议。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.M6.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D",
   "M",
   "P"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "监督检查前有人求删除往来",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝财物，保全记录并如实配合检查"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还财物，保留原始记录，检查材料稍后整理"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收财物并删除监督所需记录"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 6,
  "lvMax": 13,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "监督检查前有人求删除往来",
    "body": "本机关将接受有管辖权的监督检查，往来人员送财物求删记录。\n依据：检查通知、原始记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全记录并如实配合检查",
     "先退还财物，保留原始记录，检查材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除监督所需记录"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "监督检查前有人求删除往来",
    "body": "本机关将接受有管辖权的监督检查，往来人员送财物求删记录。\n依据：检查通知、原始记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全记录并如实配合检查",
     "先退还财物，保留原始记录，检查材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除监督所需记录"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "监督检查前有人求删除往来",
    "body": "本机关将接受有管辖权的监督检查，往来人员送财物求删记录。\n依据：检查通知、原始记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全记录并如实配合检查",
     "先退还财物，保留原始记录，检查材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除监督所需记录"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "监督检查前有人求删除往来",
    "body": "本机关将接受有管辖权的监督检查，往来人员送财物求删记录。\n依据：检查通知、原始记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全记录并如实配合检查",
     "先退还财物，保留原始记录，检查材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除监督所需记录"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "监督检查前有人求删除往来",
    "body": "本机关将接受有管辖权的监督检查，往来人员送财物求删记录。\n依据：检查通知、原始记录与请托财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物，保全记录并如实配合检查",
     "先退还财物，保留原始记录，检查材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除监督所需记录"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "D",
   "M",
   "P"
  ],
  "facts": {
   "issue": "本机关将接受有管辖权的监督检查，往来人员送财物求删记录。",
   "basis": "检查通知、原始记录与请托财物。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.P6.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D",
   "M",
   "P"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "谈话前有人要求一起隐去关键事实",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "不答应统一说法，保留材料，谈话时按实际经过说明"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不答应统一说法，谈话材料稍后整理"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "约好一起隐去关键事实，按商量好的说法答复"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 5,
  "lvMax": 13,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "谈话前有人要求一起隐去关键事实",
    "body": "有管辖权的纪检机关将核实有关事项，往来人员要求你隐去关键事实。\n依据：谈话通知、往来记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不答应统一说法，保留材料，谈话时按实际经过说明",
     "先不答应统一说法，谈话材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "约好一起隐去关键事实，按商量好的说法答复"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "谈话前有人要求一起隐去关键事实",
    "body": "有管辖权的纪检机关将核实有关事项，往来人员要求你隐去关键事实。\n依据：谈话通知、往来记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不答应统一说法，保留材料，谈话时按实际经过说明",
     "先不答应统一说法，谈话材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "约好一起隐去关键事实，按商量好的说法答复"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "谈话前有人要求一起隐去关键事实",
    "body": "有管辖权的纪检机关将核实有关事项，往来人员要求你隐去关键事实。\n依据：谈话通知、往来记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不答应统一说法，保留材料，谈话时按实际经过说明",
     "先不答应统一说法，谈话材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "约好一起隐去关键事实，按商量好的说法答复"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "谈话前有人要求一起隐去关键事实",
    "body": "有管辖权的纪检机关将核实有关事项，往来人员要求你隐去关键事实。\n依据：谈话通知、往来记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不答应统一说法，保留材料，谈话时按实际经过说明",
     "先不答应统一说法，谈话材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "约好一起隐去关键事实，按商量好的说法答复"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "谈话前有人要求一起隐去关键事实",
    "body": "有管辖权的纪检机关将核实有关事项，往来人员要求你隐去关键事实。\n依据：谈话通知、往来记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不答应统一说法，保留材料，谈话时按实际经过说明",
     "先不答应统一说法，谈话材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "约好一起隐去关键事实，按商量好的说法答复"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "D",
   "M",
   "P"
  ],
  "facts": {
   "issue": "有管辖权的纪检机关将核实有关事项，往来人员要求你隐去关键事实。",
   "basis": "谈话通知、往来记录与请托信息。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.E7.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 7,
  "roles": [
   "C",
   "E"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "离任交接前有人求补签旧手续",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "保留缺失事实，按真实日期补充说明并提交复核"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不补签旧日期，缺失的原件以后再找"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "倒填日期，伪造当时已经履行的手续"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 4,
  "lvMax": 10,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "离任交接前有人求补签旧手续",
    "body": "几份原始记录缺失，有人要求倒填签字日期，称只是补档。\n依据：交接清单、原件与实际形成日期。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留缺失事实，按真实日期补充说明并提交复核",
     "先不补签旧日期，缺失的原件以后再找",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填日期，伪造当时已经履行的手续"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "离任交接前有人求补签旧手续",
    "body": "几份原始记录缺失，有人要求倒填签字日期，称只是补档。\n依据：交接清单、原件与实际形成日期。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留缺失事实，按真实日期补充说明并提交复核",
     "先不补签旧日期，缺失的原件以后再找",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填日期，伪造当时已经履行的手续"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "离任交接前有人求补签旧手续",
    "body": "几份原始记录缺失，有人要求倒填签字日期，称只是补档。\n依据：交接清单、原件与实际形成日期。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留缺失事实，按真实日期补充说明并提交复核",
     "先不补签旧日期，缺失的原件以后再找",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填日期，伪造当时已经履行的手续"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "离任交接前有人求补签旧手续",
    "body": "几份原始记录缺失，有人要求倒填签字日期，称只是补档。\n依据：交接清单、原件与实际形成日期。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留缺失事实，按真实日期补充说明并提交复核",
     "先不补签旧日期，缺失的原件以后再找",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填日期，伪造当时已经履行的手续"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "离任交接前有人求补签旧手续",
    "body": "几份原始记录缺失，有人要求倒填签字日期，称只是补档。\n依据：交接清单、原件与实际形成日期。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留缺失事实，按真实日期补充说明并提交复核",
     "先不补签旧日期，缺失的原件以后再找",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填日期，伪造当时已经履行的手续"
    ],
    "source": "incident",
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
   "E"
  ],
  "facts": {
   "issue": "几份原始记录缺失，有人要求倒填签字日期，称只是补档。",
   "basis": "交接清单、原件与实际形成日期。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D5.d",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1.5,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "org": {
    "kind": "org"
   }
  },
  "title": "企业要赞助孩子私人留学费用",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "不接受资助，家属自行承担费用，向主管说明对方的提议"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不接受资助，其他往来以后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "接受资助并在工作中优待该企业"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 5,
  "lvMax": 13,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "企业要赞助孩子私人留学费用",
    "body": "有业务往来的企业提出支付家属留学费用，暗示可换取工作关照。\n依据：资助提议、费用清单与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受资助，家属自行承担费用，向主管说明对方的提议",
     "先不接受资助，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受资助并在工作中优待该企业"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "企业要赞助孩子私人留学费用",
    "body": "有业务往来的企业提出支付家属留学费用，暗示可换取工作关照。\n依据：资助提议、费用清单与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受资助，家属自行承担费用，向主管说明对方的提议",
     "先不接受资助，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受资助并在工作中优待该企业"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "企业要赞助孩子私人留学费用",
    "body": "有业务往来的企业提出支付家属留学费用，暗示可换取工作关照。\n依据：资助提议、费用清单与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受资助，家属自行承担费用，向主管说明对方的提议",
     "先不接受资助，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受资助并在工作中优待该企业"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "企业要赞助孩子私人留学费用",
    "body": "有业务往来的企业提出支付家属留学费用，暗示可换取工作关照。\n依据：资助提议、费用清单与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受资助，家属自行承担费用，向主管说明对方的提议",
     "先不接受资助，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受资助并在工作中优待该企业"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "企业要赞助孩子私人留学费用",
    "body": "有业务往来的企业提出支付家属留学费用，暗示可换取工作关照。\n依据：资助提议、费用清单与业务关系。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不接受资助，家属自行承担费用，向主管说明对方的提议",
     "先不接受资助，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "接受资助并在工作中优待该企业"
    ],
    "source": "incident",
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
   "M"
  ],
  "facts": {
   "issue": "有业务往来的企业提出支付家属留学费用，暗示可换取工作关照。",
   "basis": "资助提议、费用清单与业务关系。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.P2.a",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "D",
   "E",
   "P"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "组织人事材料有人求改分",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝无依据改分，完整记录评价并按有权程序报审"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先保留原分数和评价，资格材料稍后再核实"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "改分删评价，制造符合任用条件的材料"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 4,
  "lvMax": 11,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "组织人事材料有人求改分",
    "body": "本机关人事材料尚未审定，有人要求改分并隐去不利评价。\n依据：评价标准、原始记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝无依据改分，完整记录评价并按有权程序报审",
     "先保留原分数和评价，资格材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "改分删评价，制造符合任用条件的材料"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "组织人事材料有人求改分",
    "body": "本机关人事材料尚未审定，有人要求改分并隐去不利评价。\n依据：评价标准、原始记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝无依据改分，完整记录评价并按有权程序报审",
     "先保留原分数和评价，资格材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "改分删评价，制造符合任用条件的材料"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "组织人事材料有人求改分",
    "body": "本机关人事材料尚未审定，有人要求改分并隐去不利评价。\n依据：评价标准、原始记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝无依据改分，完整记录评价并按有权程序报审",
     "先保留原分数和评价，资格材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "改分删评价，制造符合任用条件的材料"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "组织人事材料有人求改分",
    "body": "本机关人事材料尚未审定，有人要求改分并隐去不利评价。\n依据：评价标准、原始记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝无依据改分，完整记录评价并按有权程序报审",
     "先保留原分数和评价，资格材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "改分删评价，制造符合任用条件的材料"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "组织人事材料有人求改分",
    "body": "本机关人事材料尚未审定，有人要求改分并隐去不利评价。\n依据：评价标准、原始记录与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝无依据改分，完整记录评价并按有权程序报审",
     "先保留原分数和评价，资格材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "改分删评价，制造符合任用条件的材料"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "D",
   "E",
   "P"
  ],
  "facts": {
   "issue": "本机关人事材料尚未审定，有人要求改分并隐去不利评价。",
   "basis": "评价标准、原始记录与请托信息。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.M3.b",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "会上有人要求压下原始问题",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "保留问题和各方意见，按原程序研究"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先保留问题和异议，会上再讨论"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "删除异议，将未解决问题写成已经一致"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 4,
  "lvMax": 11,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "会上有人要求压下原始问题",
    "body": "议题材料包含未解决缺陷，有人要求不记录异议，直接写成一致。\n依据：议事规则、原件与不同意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留问题和各方意见，按原程序研究",
     "先保留问题和异议，会上再讨论",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除异议，将未解决问题写成已经一致"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "会上有人要求压下原始问题",
    "body": "议题材料包含未解决缺陷，有人要求不记录异议，直接写成一致。\n依据：议事规则、原件与不同意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留问题和各方意见，按原程序研究",
     "先保留问题和异议，会上再讨论",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除异议，将未解决问题写成已经一致"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "会上有人要求压下原始问题",
    "body": "议题材料包含未解决缺陷，有人要求不记录异议，直接写成一致。\n依据：议事规则、原件与不同意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留问题和各方意见，按原程序研究",
     "先保留问题和异议，会上再讨论",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除异议，将未解决问题写成已经一致"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "会上有人要求压下原始问题",
    "body": "议题材料包含未解决缺陷，有人要求不记录异议，直接写成一致。\n依据：议事规则、原件与不同意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留问题和各方意见，按原程序研究",
     "先保留问题和异议，会上再讨论",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除异议，将未解决问题写成已经一致"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "会上有人要求压下原始问题",
    "body": "议题材料包含未解决缺陷，有人要求不记录异议，直接写成一致。\n依据：议事规则、原件与不同意见。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "保留问题和各方意见，按原程序研究",
     "先保留问题和异议，会上再讨论",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除异议，将未解决问题写成已经一致"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "议题材料包含未解决缺陷，有人要求不记录异议，直接写成一致。",
   "basis": "议事规则、原件与不同意见。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C5.c",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "clerical",
  "phase": 5,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "机关报销里混入私人消费",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清用途，退回不符合条件费用并保留记录"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退回私人消费，其他报销凭证稍后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "领取分成，伪造公务事由报销"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 5,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "机关报销里混入私人消费",
    "body": "同事要求将私人餐饮写成公务费用，并许诺分你一份。\n依据：消费凭证、公务依据与报销规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核清用途，退回不符合条件费用并保留记录",
     "先退回私人消费，其他报销凭证稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "领取分成，伪造公务事由报销"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "机关报销里混入私人消费",
    "body": "同事要求将私人餐饮写成公务费用，并许诺分你一份。\n依据：消费凭证、公务依据与报销规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核清用途，退回不符合条件费用并保留记录",
     "先退回私人消费，其他报销凭证稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "领取分成，伪造公务事由报销"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "机关报销里混入私人消费",
    "body": "同事要求将私人餐饮写成公务费用，并许诺分你一份。\n依据：消费凭证、公务依据与报销规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核清用途，退回不符合条件费用并保留记录",
     "先退回私人消费，其他报销凭证稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "领取分成，伪造公务事由报销"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "机关报销里混入私人消费",
    "body": "同事要求将私人餐饮写成公务费用，并许诺分你一份。\n依据：消费凭证、公务依据与报销规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核清用途，退回不符合条件费用并保留记录",
     "先退回私人消费，其他报销凭证稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "领取分成，伪造公务事由报销"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "机关报销里混入私人消费",
    "body": "同事要求将私人餐饮写成公务费用，并许诺分你一份。\n依据：消费凭证、公务依据与报销规则。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "核清用途，退回不符合条件费用并保留记录",
     "先退回私人消费，其他报销凭证稍后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "领取分成，伪造公务事由报销"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "同事要求将私人餐饮写成公务费用，并许诺分你一份。",
   "basis": "消费凭证、公务依据与报销规则。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.P1.h",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "对方留下现金，说工作事项以后再谈",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "登记退还或上交现金，工作事项按原流程处理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先登记退还现金，其他往来以后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true,
     "ledger": {
      "kind": "hidden",
      "coef": 1.1,
      "riskNow": 3,
      "note": "收信封接受请托"
     }
    },
    "text": "藏好现金，答应以后照顾对方的工作事项"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 6,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "对方留下现金，说工作事项以后再谈",
    "body": "工作往来人员留下现金，要求你先藏好，再商量其工作事项。\n依据：现金、字条与接触记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交现金，工作事项按原流程处理",
     "先登记退还现金，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "藏好现金，答应以后照顾对方的工作事项"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "对方留下现金，说工作事项以后再谈",
    "body": "工作往来人员留下现金，要求你先藏好，再商量其工作事项。\n依据：现金、字条与接触记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交现金，工作事项按原流程处理",
     "先登记退还现金，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "藏好现金，答应以后照顾对方的工作事项"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "对方留下现金，说工作事项以后再谈",
    "body": "工作往来人员留下现金，要求你先藏好，再商量其工作事项。\n依据：现金、字条与接触记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交现金，工作事项按原流程处理",
     "先登记退还现金，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "藏好现金，答应以后照顾对方的工作事项"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "对方留下现金，说工作事项以后再谈",
    "body": "工作往来人员留下现金，要求你先藏好，再商量其工作事项。\n依据：现金、字条与接触记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交现金，工作事项按原流程处理",
     "先登记退还现金，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "藏好现金，答应以后照顾对方的工作事项"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "对方留下现金，说工作事项以后再谈",
    "body": "工作往来人员留下现金，要求你先藏好，再商量其工作事项。\n依据：现金、字条与接触记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交现金，工作事项按原流程处理",
     "先登记退还现金，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "藏好现金，答应以后照顾对方的工作事项"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "工作往来人员留下现金，要求你先藏好，再商量其工作事项。",
   "basis": "现金、字条与接触记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.P2.h",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "D",
   "P"
  ],
  "size": 0.5,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "对方连续送节礼，每次都想请你帮忙",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "登记退还或上交礼品，向主管说明历次送礼和要求"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还这次礼品，之前的往来以后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true,
     "ledger": {
      "kind": "drip",
      "coef": 1.35,
      "riskNow": 2,
      "note": "持续索要节礼"
     }
    },
    "text": "继续收下节礼，答应照顾对方提出的事项"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 7,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "对方连续送节礼，每次都想请你帮忙",
    "body": "同一工作往来人员连续送财物，每次都附有照顾事项。\n依据：历次送达、财物与业务记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，向主管说明历次送礼和要求",
     "先退还这次礼品，之前的往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "继续收下节礼，答应照顾对方提出的事项"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "对方连续送节礼，每次都想请你帮忙",
    "body": "同一工作往来人员连续送财物，每次都附有照顾事项。\n依据：历次送达、财物与业务记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，向主管说明历次送礼和要求",
     "先退还这次礼品，之前的往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "继续收下节礼，答应照顾对方提出的事项"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "对方连续送节礼，每次都想请你帮忙",
    "body": "同一工作往来人员连续送财物，每次都附有照顾事项。\n依据：历次送达、财物与业务记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，向主管说明历次送礼和要求",
     "先退还这次礼品，之前的往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "继续收下节礼，答应照顾对方提出的事项"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "对方连续送节礼，每次都想请你帮忙",
    "body": "同一工作往来人员连续送财物，每次都附有照顾事项。\n依据：历次送达、财物与业务记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，向主管说明历次送礼和要求",
     "先退还这次礼品，之前的往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "继续收下节礼，答应照顾对方提出的事项"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "对方连续送节礼，每次都想请你帮忙",
    "body": "同一工作往来人员连续送财物，每次都附有照顾事项。\n依据：历次送达、财物与业务记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "登记退还或上交礼品，向主管说明历次送礼和要求",
     "先退还这次礼品，之前的往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "继续收下节礼，答应照顾对方提出的事项"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "D",
   "P"
  ],
  "facts": {
   "issue": "同一工作往来人员连续送财物，每次都附有照顾事项。",
   "basis": "历次送达、财物与业务记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.M5.h",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "E",
   "M"
  ],
  "size": 1.5,
  "cluster": "commerce_soe",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "对方让亲属公司收取没有投资的分红",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "不让亲属公司收钱，保留对方的提议，向主管说明情况"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不让亲属公司收钱，其他往来以后再查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true,
     "ledger": {
      "kind": "proxy",
      "coef": 0.8,
      "riskNow": 2,
      "note": "亲属公司代收分红"
     }
    },
    "text": "让亲属公司收取这笔分红，并答应工作关照"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 5,
  "lvMax": 13,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "对方让亲属公司收取没有投资的分红",
    "body": "对方提出没有实际投资也可由亲属公司收钱，换取工作关照。\n依据：公司关系、分红提议与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不让亲属公司收钱，保留对方的提议，向主管说明情况",
     "先不让亲属公司收钱，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让亲属公司收取这笔分红，并答应工作关照"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "对方让亲属公司收取没有投资的分红",
    "body": "对方提出没有实际投资也可由亲属公司收钱，换取工作关照。\n依据：公司关系、分红提议与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不让亲属公司收钱，保留对方的提议，向主管说明情况",
     "先不让亲属公司收钱，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让亲属公司收取这笔分红，并答应工作关照"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "对方让亲属公司收取没有投资的分红",
    "body": "对方提出没有实际投资也可由亲属公司收钱，换取工作关照。\n依据：公司关系、分红提议与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不让亲属公司收钱，保留对方的提议，向主管说明情况",
     "先不让亲属公司收钱，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让亲属公司收取这笔分红，并答应工作关照"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "对方让亲属公司收取没有投资的分红",
    "body": "对方提出没有实际投资也可由亲属公司收钱，换取工作关照。\n依据：公司关系、分红提议与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不让亲属公司收钱，保留对方的提议，向主管说明情况",
     "先不让亲属公司收钱，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让亲属公司收取这笔分红，并答应工作关照"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "对方让亲属公司收取没有投资的分红",
    "body": "对方提出没有实际投资也可由亲属公司收钱，换取工作关照。\n依据：公司关系、分红提议与请托记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不让亲属公司收钱，保留对方的提议，向主管说明情况",
     "先不让亲属公司收钱，其他往来以后再查",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "让亲属公司收取这笔分红，并答应工作关照"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "E",
   "M"
  ],
  "facts": {
   "issue": "对方提出没有实际投资也可由亲属公司收钱，换取工作关照。",
   "basis": "公司关系、分红提议与请托记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.M3.f",
  "line": "trap",
  "ownerLine": "superv",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "livelihood",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "熟人要求在机关人事遴选中破例",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按公开条件核实资格，记下熟人的要求，不另改条件"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不改遴选条件，亲属资格稍后再核实"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true,
     "ledger": {
      "kind": "favor",
      "coef": 1.6,
      "riskNow": 3,
      "note": "违规修改机关遴选资格"
     }
    },
    "text": "为熟人亲属修改遴选条件，删去这次接触的记录"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 1,
  "lvMax": 10,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "熟人要求在机关人事遴选中破例",
    "body": "熟人希望你帮助亲属绕过本机关遴选条件，要求不留请托记录。\n依据：遴选条件、资格材料与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按公开条件核实资格，记下熟人的要求，不另改条件",
     "先不改遴选条件，亲属资格稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为熟人亲属修改遴选条件，删去这次接触的记录"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "熟人要求在机关人事遴选中破例",
    "body": "熟人希望你帮助亲属绕过本机关遴选条件，要求不留请托记录。\n依据：遴选条件、资格材料与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按公开条件核实资格，记下熟人的要求，不另改条件",
     "先不改遴选条件，亲属资格稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为熟人亲属修改遴选条件，删去这次接触的记录"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "熟人要求在机关人事遴选中破例",
    "body": "熟人希望你帮助亲属绕过本机关遴选条件，要求不留请托记录。\n依据：遴选条件、资格材料与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按公开条件核实资格，记下熟人的要求，不另改条件",
     "先不改遴选条件，亲属资格稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为熟人亲属修改遴选条件，删去这次接触的记录"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "熟人要求在机关人事遴选中破例",
    "body": "熟人希望你帮助亲属绕过本机关遴选条件，要求不留请托记录。\n依据：遴选条件、资格材料与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按公开条件核实资格，记下熟人的要求，不另改条件",
     "先不改遴选条件，亲属资格稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为熟人亲属修改遴选条件，删去这次接触的记录"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "熟人要求在机关人事遴选中破例",
    "body": "熟人希望你帮助亲属绕过本机关遴选条件，要求不留请托记录。\n依据：遴选条件、资格材料与请托信息。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按公开条件核实资格，记下熟人的要求，不另改条件",
     "先不改遴选条件，亲属资格稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为熟人亲属修改遴选条件，删去这次接触的记录"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "熟人希望你帮助亲属绕过本机关遴选条件，要求不留请托记录。",
   "basis": "遴选条件、资格材料与请托信息。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C4.a",
  "line": "trap",
  "ownerLine": "govOffice",
  "ownerScope": "unit",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "送材料的人把红包夹在原件中",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "记录并退还或上交红包，材料按正常程序核实",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还红包，缺件材料稍后再核实",
    "advance": false
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续",
    "advance": false
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "advance": false,
    "text": "收红包并将缺件材料报成齐全"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 4,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "送材料的人把红包夹在原件中",
    "body": "向本机关送材料的人员留下红包，要求优先处理且免核缺件。\n依据：原件、红包与收件记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记录并退还或上交红包，材料按正常程序核实",
     "先退还红包，缺件材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收红包并将缺件材料报成齐全"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "送材料的人把红包夹在原件中",
    "body": "向本机关送材料的人员留下红包，要求优先处理且免核缺件。\n依据：原件、红包与收件记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记录并退还或上交红包，材料按正常程序核实",
     "先退还红包，缺件材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收红包并将缺件材料报成齐全"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "送材料的人把红包夹在原件中",
    "body": "向本机关送材料的人员留下红包，要求优先处理且免核缺件。\n依据：原件、红包与收件记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记录并退还或上交红包，材料按正常程序核实",
     "先退还红包，缺件材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收红包并将缺件材料报成齐全"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "送材料的人把红包夹在原件中",
    "body": "向本机关送材料的人员留下红包，要求优先处理且免核缺件。\n依据：原件、红包与收件记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记录并退还或上交红包，材料按正常程序核实",
     "先退还红包，缺件材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收红包并将缺件材料报成齐全"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "送材料的人把红包夹在原件中",
    "body": "向本机关送材料的人员留下红包，要求优先处理且免核缺件。\n依据：原件、红包与收件记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "记录并退还或上交红包，材料按正常程序核实",
     "先退还红包，缺件材料稍后再核实",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收红包并将缺件材料报成齐全"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "向本机关送材料的人员留下红包，要求优先处理且免核缺件。",
   "basis": "原件、红包与收件记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.C1.b",
  "line": "trap",
  "ownerLine": "pub",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "incident",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": true,
   "frontline": false
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "熟人要求私查公安信息",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "不查询，记下请求，告诉熟人需要通过正式申请办理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先不查询信息，告诉熟人通过正式申请办理"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "text": "没有业务授权也查询，把个人信息交给熟人"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 0,
  "lvMax": 4,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "熟人要求私查公安信息",
    "body": "熟人没有合法业务依据，要求你查询并提供他人公安信息。\n依据：查询用途、权限与请求记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不查询，记下请求，告诉熟人需要通过正式申请办理",
     "先不查询信息，告诉熟人通过正式申请办理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "没有业务授权也查询，把个人信息交给熟人"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "熟人要求私查公安信息",
    "body": "熟人没有合法业务依据，要求你查询并提供他人公安信息。\n依据：查询用途、权限与请求记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不查询，记下请求，告诉熟人需要通过正式申请办理",
     "先不查询信息，告诉熟人通过正式申请办理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "没有业务授权也查询，把个人信息交给熟人"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "熟人要求私查公安信息",
    "body": "熟人没有合法业务依据，要求你查询并提供他人公安信息。\n依据：查询用途、权限与请求记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不查询，记下请求，告诉熟人需要通过正式申请办理",
     "先不查询信息，告诉熟人通过正式申请办理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "没有业务授权也查询，把个人信息交给熟人"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "熟人要求私查公安信息",
    "body": "熟人没有合法业务依据，要求你查询并提供他人公安信息。\n依据：查询用途、权限与请求记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不查询，记下请求，告诉熟人需要通过正式申请办理",
     "先不查询信息，告诉熟人通过正式申请办理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "没有业务授权也查询，把个人信息交给熟人"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "熟人要求私查公安信息",
    "body": "熟人没有合法业务依据，要求你查询并提供他人公安信息。\n依据：查询用途、权限与请求记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "不查询，记下请求，告诉熟人需要通过正式申请办理",
     "先不查询信息，告诉熟人通过正式申请办理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "没有业务授权也查询，把个人信息交给熟人"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "熟人没有合法业务依据，要求你查询并提供他人公安信息。",
   "basis": "查询用途、权限与请求记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.D4.a",
  "line": "trap",
  "ownerLine": "pub",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "C",
   "D"
  ],
  "size": 0.5,
  "cluster": "justice",
  "source": "incident",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": true,
   "frontline": true
  },
  "slots": {
   "org": {
    "kind": "org"
   }
  },
  "title": "执法往来人员送来辛苦费",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拒绝财物并保全原件，执法结论依法审查"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先退还财物，保留执法记录，原件稍后再核对"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "corrupt": true
    },
    "text": "收财物并删除执法证据"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 1,
  "lvMax": 6,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "执法往来人员送来辛苦费",
    "body": "与本机关执法业务有关的人员送财物，希望你压下不利记录。\n依据：执法记录、请托信息与财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并保全原件，执法结论依法审查",
     "先退还财物，保留执法记录，原件稍后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除执法证据"
    ],
    "source": "incident",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "执法往来人员送来辛苦费",
    "body": "与本机关执法业务有关的人员送财物，希望你压下不利记录。\n依据：执法记录、请托信息与财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并保全原件，执法结论依法审查",
     "先退还财物，保留执法记录，原件稍后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除执法证据"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "执法往来人员送来辛苦费",
    "body": "与本机关执法业务有关的人员送财物，希望你压下不利记录。\n依据：执法记录、请托信息与财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并保全原件，执法结论依法审查",
     "先退还财物，保留执法记录，原件稍后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除执法证据"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "执法往来人员送来辛苦费",
    "body": "与本机关执法业务有关的人员送财物，希望你压下不利记录。\n依据：执法记录、请托信息与财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并保全原件，执法结论依法审查",
     "先退还财物，保留执法记录，原件稍后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除执法证据"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "执法往来人员送来辛苦费",
    "body": "与本机关执法业务有关的人员送财物，希望你压下不利记录。\n依据：执法记录、请托信息与财物。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "拒绝财物并保全原件，执法结论依法审查",
     "先退还财物，保留执法记录，原件稍后再核对",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "收财物并删除执法证据"
    ],
    "source": "incident",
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
   "D"
  ],
  "facts": {
   "issue": "与本机关执法业务有关的人员送财物，希望你压下不利记录。",
   "basis": "执法记录、请托信息与财物。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "此前已有反映，本次按程序当面核实。",
   "stake": "谈话记录归档备查，失实说明按纪律处理；回避问题，下次核查重点提示。"
  },
  "genre": "talk"
 },
 {
  "id": "trap.S3.n",
  "line": "trap",
  "ownerLine": "pub",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "M",
   "P"
  ],
  "size": 2,
  "cluster": "justice",
  "source": "incident",
  "urgency": 2,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": true
  },
  "slots": {
   "dept": {
    "kind": "dept"
   }
  },
  "title": "刑事案件信息被要求瞒报",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "固定原始证据，按管辖和报告规则如实办理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先保留新增证据，报告材料稍后整理"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {
     "overreach": true,
     "ledger": {
      "kind": "favor",
      "coef": 1.7,
      "riskNow": 4,
      "note": "刑案瞒报"
     }
    },
    "text": "删除重要证据并瞒报案件事实"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "lvMin": 5,
  "lvMax": 13,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "刑事案件信息被要求瞒报",
    "body": "本机关依法管辖的案件出现新的重要事实，有人要求不进入正式记录。\n依据：管辖依据、证据目录与报告规则。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "固定原始证据，按管辖和报告规则如实办理",
     "先保留新增证据，报告材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除重要证据并瞒报案件事实"
    ],
    "source": "incident",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "刑事案件信息被要求瞒报",
    "body": "本机关依法管辖的案件出现新的重要事实，有人要求不进入正式记录。\n依据：管辖依据、证据目录与报告规则。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "固定原始证据，按管辖和报告规则如实办理",
     "先保留新增证据，报告材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除重要证据并瞒报案件事实"
    ],
    "source": "incident",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "刑事案件信息被要求瞒报",
    "body": "本机关依法管辖的案件出现新的重要事实，有人要求不进入正式记录。\n依据：管辖依据、证据目录与报告规则。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "固定原始证据，按管辖和报告规则如实办理",
     "先保留新增证据，报告材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除重要证据并瞒报案件事实"
    ],
    "source": "incident",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "刑事案件信息被要求瞒报",
    "body": "本机关依法管辖的案件出现新的重要事实，有人要求不进入正式记录。\n依据：管辖依据、证据目录与报告规则。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "固定原始证据，按管辖和报告规则如实办理",
     "先保留新增证据，报告材料稍后整理",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除重要证据并瞒报案件事实"
    ],
    "source": "incident",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "M",
   "P"
  ],
  "facts": {
   "issue": "本机关依法管辖的案件出现新的重要事实，有人要求不进入正式记录。",
   "basis": "管辖依据、证据目录与报告规则。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该同志近期岗位调整，按规定开展任前谈话。",
   "stake": "提醒不到位，问题复发连带记录；如实说明，按程序了结。"
  },
  "genre": "talk"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
