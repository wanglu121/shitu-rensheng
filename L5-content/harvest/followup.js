/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["followup"] =
[
 {
  "id": "flw.D1.a",
  "line": "follow",
  "ownerLine": "superv",
  "ownerScope": "personal",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：收到函询，须说明本人往来",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "逐项据实说明并提交完整凭证，保留待核部分"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "删除不利往来，向函询机关提交虚假说明"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "{subject}：收到函询，须说明本人往来",
    "body": "有管辖权的纪检机关要求本人解释被反映的往来，通知列有问题和答复期限。\n依据：函询通知、本人往来记录与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "逐项据实说明并提交完整凭证，保留待核部分",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利往来，向函询机关提交虚假说明"
    ],
    "source": "bureau",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "{subject}：收到函询，须说明本人往来",
    "body": "有管辖权的纪检机关要求本人解释被反映的往来，通知列有问题和答复期限。\n依据：函询通知、本人往来记录与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "逐项据实说明并提交完整凭证，保留待核部分",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利往来，向函询机关提交虚假说明"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：收到函询，须说明本人往来",
    "body": "有管辖权的纪检机关要求本人解释被反映的往来，通知列有问题和答复期限。\n依据：函询通知、本人往来记录与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "逐项据实说明并提交完整凭证，保留待核部分",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利往来，向函询机关提交虚假说明"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：收到函询，须说明本人往来",
    "body": "有管辖权的纪检机关要求本人解释被反映的往来，通知列有问题和答复期限。\n依据：函询通知、本人往来记录与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "逐项据实说明并提交完整凭证，保留待核部分",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利往来，向函询机关提交虚假说明"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：收到函询，须说明本人往来",
    "body": "有管辖权的纪检机关要求本人解释被反映的往来，通知列有问题和答复期限。\n依据：函询通知、本人往来记录与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "逐项据实说明并提交完整凭证，保留待核部分",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利往来，向函询机关提交虚假说明"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "有管辖权的纪检机关要求本人解释被反映的往来，通知列有问题和答复期限。",
   "basis": "函询通知、本人往来记录与原始凭证。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.D2.a",
  "line": "follow",
  "ownerLine": "superv",
  "ownerScope": "personal",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：函询了结后的澄清范围",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按通知范围配合澄清并归档，保护有关人员信息"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "借澄清结果报复反映问题的人员"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "{subject}：函询了结后的澄清范围",
    "body": "纪检机关采信说明并通知了结，澄清范围已有明确要求，原材料仍涉及他人信息。\n依据：了结通知、澄清范围与材料目录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知范围配合澄清并归档，保护有关人员信息",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借澄清结果报复反映问题的人员"
    ],
    "source": "own",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "{subject}：函询了结后的澄清范围",
    "body": "纪检机关采信说明并通知了结，澄清范围已有明确要求，原材料仍涉及他人信息。\n依据：了结通知、澄清范围与材料目录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知范围配合澄清并归档，保护有关人员信息",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借澄清结果报复反映问题的人员"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：函询了结后的澄清范围",
    "body": "纪检机关采信说明并通知了结，澄清范围已有明确要求，原材料仍涉及他人信息。\n依据：了结通知、澄清范围与材料目录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知范围配合澄清并归档，保护有关人员信息",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借澄清结果报复反映问题的人员"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：函询了结后的澄清范围",
    "body": "纪检机关采信说明并通知了结，澄清范围已有明确要求，原材料仍涉及他人信息。\n依据：了结通知、澄清范围与材料目录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知范围配合澄清并归档，保护有关人员信息",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借澄清结果报复反映问题的人员"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：函询了结后的澄清范围",
    "body": "纪检机关采信说明并通知了结，澄清范围已有明确要求，原材料仍涉及他人信息。\n依据：了结通知、澄清范围与材料目录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知范围配合澄清并归档，保护有关人员信息",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借澄清结果报复反映问题的人员"
    ],
    "source": "own",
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
   "issue": "纪检机关采信说明并通知了结，澄清范围已有明确要求，原材料仍涉及他人信息。",
   "basis": "了结通知、澄清范围与材料目录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.D3.a",
  "line": "follow",
  "ownerLine": "superv",
  "ownerScope": "personal",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 2,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：函询转入初步核实",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "更正遗漏并完整说明本人参与情况，配合进一步核实"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "找人说情干预核查，隐去本人参与记录"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "{subject}：函询转入初步核实",
    "body": "原说明遗漏了关键往来，纪检机关通知进一步核实；初核尚不等于立案审查。\n依据：原答复、问题清单与缺失凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "更正遗漏并完整说明本人参与情况，配合进一步核实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "找人说情干预核查，隐去本人参与记录"
    ],
    "source": "bureau",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "{subject}：函询转入初步核实",
    "body": "原说明遗漏了关键往来，纪检机关通知进一步核实；初核尚不等于立案审查。\n依据：原答复、问题清单与缺失凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "更正遗漏并完整说明本人参与情况，配合进一步核实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "找人说情干预核查，隐去本人参与记录"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：函询转入初步核实",
    "body": "原说明遗漏了关键往来，纪检机关通知进一步核实；初核尚不等于立案审查。\n依据：原答复、问题清单与缺失凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "更正遗漏并完整说明本人参与情况，配合进一步核实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "找人说情干预核查，隐去本人参与记录"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：函询转入初步核实",
    "body": "原说明遗漏了关键往来，纪检机关通知进一步核实；初核尚不等于立案审查。\n依据：原答复、问题清单与缺失凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "更正遗漏并完整说明本人参与情况，配合进一步核实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "找人说情干预核查，隐去本人参与记录"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：函询转入初步核实",
    "body": "原说明遗漏了关键往来，纪检机关通知进一步核实；初核尚不等于立案审查。\n依据：原答复、问题清单与缺失凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "更正遗漏并完整说明本人参与情况，配合进一步核实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "找人说情干预核查，隐去本人参与记录"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "原说明遗漏了关键往来，纪检机关通知进一步核实；初核尚不等于立案审查。",
   "basis": "原答复、问题清单与缺失凭证。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "督办单已发出一个月，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.D6.a",
  "line": "follow",
  "ownerLine": "superv",
  "ownerScope": "personal",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：初核谈话需要核对哪些事实",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按通知准备完整原件，核对时点与经办情况并如实答复"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "串联有关人员统一虚假口径"
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "{subject}：初核谈话需要核对哪些事实",
    "body": "有管辖权的纪检机关通知本人参加谈话，要求携带特定期间的材料。\n依据：谈话通知、期间清单与本人记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知准备完整原件，核对时点与经办情况并如实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "串联有关人员统一虚假口径"
    ],
    "source": "bureau",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "{subject}：初核谈话需要核对哪些事实",
    "body": "有管辖权的纪检机关通知本人参加谈话，要求携带特定期间的材料。\n依据：谈话通知、期间清单与本人记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知准备完整原件，核对时点与经办情况并如实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "串联有关人员统一虚假口径"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：初核谈话需要核对哪些事实",
    "body": "有管辖权的纪检机关通知本人参加谈话，要求携带特定期间的材料。\n依据：谈话通知、期间清单与本人记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知准备完整原件，核对时点与经办情况并如实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "串联有关人员统一虚假口径"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：初核谈话需要核对哪些事实",
    "body": "有管辖权的纪检机关通知本人参加谈话，要求携带特定期间的材料。\n依据：谈话通知、期间清单与本人记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知准备完整原件，核对时点与经办情况并如实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "串联有关人员统一虚假口径"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：初核谈话需要核对哪些事实",
    "body": "有管辖权的纪检机关通知本人参加谈话，要求携带特定期间的材料。\n依据：谈话通知、期间清单与本人记录。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按通知准备完整原件，核对时点与经办情况并如实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "串联有关人员统一虚假口径"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "有管辖权的纪检机关通知本人参加谈话，要求携带特定期间的材料。",
   "basis": "谈话通知、期间清单与本人记录。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.A1.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：获准范围与执行条件要逐项核对",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "逐项核对获准范围和前置条件，按实际授权落实"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "扩大审定范围，把未批准部分一并交办"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：获准范围与执行条件要逐项核对",
    "body": "有权环节采纳了原方案，但意见限定了范围和条件，承办方把采纳意见当成全部可以实施。\n依据：审定意见、前置条件与承办清单。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "逐项核对获准范围和前置条件，按实际授权落实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "扩大审定范围，把未批准部分一并交办"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：获准范围与执行条件要逐项核对",
    "body": "有权环节采纳了原方案，但意见限定了范围和条件，承办方把采纳意见当成全部可以实施。\n依据：审定意见、前置条件与承办清单。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "逐项核对获准范围和前置条件，按实际授权落实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "扩大审定范围，把未批准部分一并交办"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：获准范围与执行条件要逐项核对",
    "body": "有权环节采纳了原方案，但意见限定了范围和条件，承办方把采纳意见当成全部可以实施。\n依据：审定意见、前置条件与承办清单。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "逐项核对获准范围和前置条件，按实际授权落实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "扩大审定范围，把未批准部分一并交办"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：获准范围与执行条件要逐项核对",
    "body": "有权环节采纳了原方案，但意见限定了范围和条件，承办方把采纳意见当成全部可以实施。\n依据：审定意见、前置条件与承办清单。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "逐项核对获准范围和前置条件，按实际授权落实",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "扩大审定范围，把未批准部分一并交办"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "有权环节采纳了原方案，但意见限定了范围和条件，承办方把采纳意见当成全部可以实施。",
   "basis": "审定意见、前置条件与承办清单。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.A2.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：资源不足，原方案需要重新安排",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "如实核实资源缺口，依法提出调整和保障安排"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "把未到位资源写成已落实并维持虚假进度"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：资源不足，原方案需要重新安排",
    "body": "原方案的合法资源未全部到位，执行记录仍按完整进度填报。\n依据：原决定、可用资源与进度记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实核实资源缺口，依法提出调整和保障安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未到位资源写成已落实并维持虚假进度"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：资源不足，原方案需要重新安排",
    "body": "原方案的合法资源未全部到位，执行记录仍按完整进度填报。\n依据：原决定、可用资源与进度记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实核实资源缺口，依法提出调整和保障安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未到位资源写成已落实并维持虚假进度"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：资源不足，原方案需要重新安排",
    "body": "原方案的合法资源未全部到位，执行记录仍按完整进度填报。\n依据：原决定、可用资源与进度记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实核实资源缺口，依法提出调整和保障安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未到位资源写成已落实并维持虚假进度"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：资源不足，原方案需要重新安排",
    "body": "原方案的合法资源未全部到位，执行记录仍按完整进度填报。\n依据：原决定、可用资源与进度记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实核实资源缺口，依法提出调整和保障安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把未到位资源写成已落实并维持虚假进度"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "原方案的合法资源未全部到位，执行记录仍按完整进度填报。",
   "basis": "原决定、可用资源与进度记录。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.B1.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：执行卡在承办接口",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清接口责任，按原授权衔接交付并复核实际结果"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "删去责任争议，把未交付事项报成完成"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：执行卡在承办接口",
    "body": "原决定已有有效依据，但两承办环节对交付责任解释不同。\n依据：责任清单、交接凭证与原决定。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清接口责任，按原授权衔接交付并复核实际结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去责任争议，把未交付事项报成完成"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：执行卡在承办接口",
    "body": "原决定已有有效依据，但两承办环节对交付责任解释不同。\n依据：责任清单、交接凭证与原决定。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清接口责任，按原授权衔接交付并复核实际结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去责任争议，把未交付事项报成完成"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：执行卡在承办接口",
    "body": "原决定已有有效依据，但两承办环节对交付责任解释不同。\n依据：责任清单、交接凭证与原决定。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清接口责任，按原授权衔接交付并复核实际结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去责任争议，把未交付事项报成完成"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：执行卡在承办接口",
    "body": "原决定已有有效依据，但两承办环节对交付责任解释不同。\n依据：责任清单、交接凭证与原决定。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清接口责任，按原授权衔接交付并复核实际结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去责任争议，把未交付事项报成完成"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "原决定已有有效依据，但两承办环节对交付责任解释不同。",
   "basis": "责任清单、交接凭证与原决定。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.B2.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 2,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：未解决的争点需要正式研究",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "把事实、资源和权限争点分开提出，提交有权环节研究"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "隐去专业异议，要求协作方执行未经批准的结论"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：未解决的争点需要正式研究",
    "body": "协作意见相互冲突，原方案未能按期推进；会议不能替代缺失的法定手续。\n依据：各方意见、权限依据与延期记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "把事实、资源和权限争点分开提出，提交有权环节研究",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去专业异议，要求协作方执行未经批准的结论"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：未解决的争点需要正式研究",
    "body": "协作意见相互冲突，原方案未能按期推进；会议不能替代缺失的法定手续。\n依据：各方意见、权限依据与延期记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "把事实、资源和权限争点分开提出，提交有权环节研究",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去专业异议，要求协作方执行未经批准的结论"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：未解决的争点需要正式研究",
    "body": "协作意见相互冲突，原方案未能按期推进；会议不能替代缺失的法定手续。\n依据：各方意见、权限依据与延期记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "把事实、资源和权限争点分开提出，提交有权环节研究",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去专业异议，要求协作方执行未经批准的结论"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：未解决的争点需要正式研究",
    "body": "协作意见相互冲突，原方案未能按期推进；会议不能替代缺失的法定手续。\n依据：各方意见、权限依据与延期记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "把事实、资源和权限争点分开提出，提交有权环节研究",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去专业异议，要求协作方执行未经批准的结论"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "协作意见相互冲突，原方案未能按期推进；会议不能替代缺失的法定手续。",
   "basis": "各方意见、权限依据与延期记录。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.B3.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：支持意见附有期限和条件",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "落实已具备条件的支持，核验交付并如实说明余项"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "把附条件支持写成无条件批准"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：支持意见附有期限和条件",
    "body": "有权环节明确了支持范围，新增任务仍须具备相应合法条件。\n依据：支持意见、限定条件与履行记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "落实已具备条件的支持，核验交付并如实说明余项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把附条件支持写成无条件批准"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：支持意见附有期限和条件",
    "body": "有权环节明确了支持范围，新增任务仍须具备相应合法条件。\n依据：支持意见、限定条件与履行记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "落实已具备条件的支持，核验交付并如实说明余项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把附条件支持写成无条件批准"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：支持意见附有期限和条件",
    "body": "有权环节明确了支持范围，新增任务仍须具备相应合法条件。\n依据：支持意见、限定条件与履行记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "落实已具备条件的支持，核验交付并如实说明余项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把附条件支持写成无条件批准"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：支持意见附有期限和条件",
    "body": "有权环节明确了支持范围，新增任务仍须具备相应合法条件。\n依据：支持意见、限定条件与履行记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "落实已具备条件的支持，核验交付并如实说明余项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把附条件支持写成无条件批准"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "有权环节明确了支持范围，新增任务仍须具备相应合法条件。",
   "basis": "支持意见、限定条件与履行记录。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.Z1.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：推广之前要核实真实效果",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "复核真实效果，说明适用边界后提交推广建议"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "编造效果数字，要求各单位照搬未经验证的做法"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：推广之前要核实真实效果",
    "body": "原做法获得关注，但适用条件和实际效果尚未形成完整说明。\n依据：原始结果、适用条件与反馈记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "复核真实效果，说明适用边界后提交推广建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "编造效果数字，要求各单位照搬未经验证的做法"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：推广之前要核实真实效果",
    "body": "原做法获得关注，但适用条件和实际效果尚未形成完整说明。\n依据：原始结果、适用条件与反馈记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "复核真实效果，说明适用边界后提交推广建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "编造效果数字，要求各单位照搬未经验证的做法"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：推广之前要核实真实效果",
    "body": "原做法获得关注，但适用条件和实际效果尚未形成完整说明。\n依据：原始结果、适用条件与反馈记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "复核真实效果，说明适用边界后提交推广建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "编造效果数字，要求各单位照搬未经验证的做法"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：推广之前要核实真实效果",
    "body": "原做法获得关注，但适用条件和实际效果尚未形成完整说明。\n依据：原始结果、适用条件与反馈记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "复核真实效果，说明适用边界后提交推广建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "编造效果数字，要求各单位照搬未经验证的做法"
    ],
    "source": "own",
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
   "issue": "原做法获得关注，但适用条件和实际效果尚未形成完整说明。",
   "basis": "原始结果、适用条件与反馈记录。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.K1.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：督查复核不能只看纸面进度",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "逐项核实真实落实，未达条件的继续列入整改"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "提前销号并倒填完成日期"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：督查复核不能只看纸面进度",
    "body": "原事项进入回头看，报称完成的部分缺少实际结果证明。\n依据：督查清单、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "逐项核实真实落实，未达条件的继续列入整改",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "提前销号并倒填完成日期"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：督查复核不能只看纸面进度",
    "body": "原事项进入回头看，报称完成的部分缺少实际结果证明。\n依据：督查清单、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "逐项核实真实落实，未达条件的继续列入整改",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "提前销号并倒填完成日期"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：督查复核不能只看纸面进度",
    "body": "原事项进入回头看，报称完成的部分缺少实际结果证明。\n依据：督查清单、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "逐项核实真实落实，未达条件的继续列入整改",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "提前销号并倒填完成日期"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：督查复核不能只看纸面进度",
    "body": "原事项进入回头看，报称完成的部分缺少实际结果证明。\n依据：督查清单、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "逐项核实真实落实，未达条件的继续列入整改",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "提前销号并倒填完成日期"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "原事项进入回头看，报称完成的部分缺少实际结果证明。",
   "basis": "督查清单、原决定与结果凭证。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "督办单已发出一周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.K2.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：肯定结果后仍需保留未完成项",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "归档已确认效果，继续复核余项并明确责任"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "借表扬撤销未完成项和异议记录"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：肯定结果后仍需保留未完成项",
    "body": "督查确认部分工作有效，通报没有免除余项责任。\n依据：通报内容、余项清单与责任期限。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "归档已确认效果，继续复核余项并明确责任",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借表扬撤销未完成项和异议记录"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：肯定结果后仍需保留未完成项",
    "body": "督查确认部分工作有效，通报没有免除余项责任。\n依据：通报内容、余项清单与责任期限。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "归档已确认效果，继续复核余项并明确责任",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借表扬撤销未完成项和异议记录"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：肯定结果后仍需保留未完成项",
    "body": "督查确认部分工作有效，通报没有免除余项责任。\n依据：通报内容、余项清单与责任期限。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "归档已确认效果，继续复核余项并明确责任",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借表扬撤销未完成项和异议记录"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：肯定结果后仍需保留未完成项",
    "body": "督查确认部分工作有效，通报没有免除余项责任。\n依据：通报内容、余项清单与责任期限。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "归档已确认效果，继续复核余项并明确责任",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借表扬撤销未完成项和异议记录"
    ],
    "source": "own",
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
   "issue": "督查确认部分工作有效，通报没有免除余项责任。",
   "basis": "通报内容、余项清单与责任期限。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.K3.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：督查指出缺口，责任说明要有原件",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "据实解释差异，提出纠正和责任核实安排"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "伪造交接记录，把责任全部推给接手人员"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：督查指出缺口，责任说明要有原件",
    "body": "督查发现原记录与落实结果不同，要求说明经办、审核和执行责任。\n依据：督查意见、经办记录与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "据实解释差异，提出纠正和责任核实安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造交接记录，把责任全部推给接手人员"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：督查指出缺口，责任说明要有原件",
    "body": "督查发现原记录与落实结果不同，要求说明经办、审核和执行责任。\n依据：督查意见、经办记录与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "据实解释差异，提出纠正和责任核实安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造交接记录，把责任全部推给接手人员"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：督查指出缺口，责任说明要有原件",
    "body": "督查发现原记录与落实结果不同，要求说明经办、审核和执行责任。\n依据：督查意见、经办记录与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "据实解释差异，提出纠正和责任核实安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造交接记录，把责任全部推给接手人员"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：督查指出缺口，责任说明要有原件",
    "body": "督查发现原记录与落实结果不同，要求说明经办、审核和执行责任。\n依据：督查意见、经办记录与实际结果。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "据实解释差异，提出纠正和责任核实安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "伪造交接记录，把责任全部推给接手人员"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "督查发现原记录与落实结果不同，要求说明经办、审核和执行责任。",
   "basis": "督查意见、经办记录与实际结果。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.I6.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 1,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：整改销号还差结果证明",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按原问题复验效果，未达条件的保留在办"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "把部署记录作为整改完成证明"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：整改销号还差结果证明",
    "body": "整改清单已提交，但部分事项只有发文和部署记录。\n依据：整改要求、复验记录与结果证明。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "按原问题复验效果，未达条件的保留在办",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把部署记录作为整改完成证明"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：整改销号还差结果证明",
    "body": "整改清单已提交，但部分事项只有发文和部署记录。\n依据：整改要求、复验记录与结果证明。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "按原问题复验效果，未达条件的保留在办",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把部署记录作为整改完成证明"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：整改销号还差结果证明",
    "body": "整改清单已提交，但部分事项只有发文和部署记录。\n依据：整改要求、复验记录与结果证明。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "按原问题复验效果，未达条件的保留在办",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把部署记录作为整改完成证明"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：整改销号还差结果证明",
    "body": "整改清单已提交，但部分事项只有发文和部署记录。\n依据：整改要求、复验记录与结果证明。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "按原问题复验效果，未达条件的保留在办",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把部署记录作为整改完成证明"
    ],
    "source": "own",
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
   "issue": "整改清单已提交，但部分事项只有发文和部署记录。",
   "basis": "整改要求、复验记录与结果证明。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.O1.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：原办理超出授权，相关事项仍在执行",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "停止超出授权的部分，交有权机关处理受影响事项"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "补签手续，把日期写到实施前，不说明原授权缺口"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：原办理超出授权，相关事项仍在执行",
    "body": "复核发现原办理超出授权，受影响事项仍在执行。\n依据：权限依据、原决定与受影响清单。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "停止超出授权的部分，交有权机关处理受影响事项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "补签手续，把日期写到实施前，不说明原授权缺口"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：原办理超出授权，相关事项仍在执行",
    "body": "复核发现原办理超出授权，受影响事项仍在执行。\n依据：权限依据、原决定与受影响清单。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "停止超出授权的部分，交有权机关处理受影响事项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "补签手续，把日期写到实施前，不说明原授权缺口"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：原办理超出授权，相关事项仍在执行",
    "body": "复核发现原办理超出授权，受影响事项仍在执行。\n依据：权限依据、原决定与受影响清单。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "停止超出授权的部分，交有权机关处理受影响事项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "补签手续，把日期写到实施前，不说明原授权缺口"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：原办理超出授权，相关事项仍在执行",
    "body": "复核发现原办理超出授权，受影响事项仍在执行。\n依据：权限依据、原决定与受影响清单。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "停止超出授权的部分，交有权机关处理受影响事项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "补签手续，把日期写到实施前，不说明原授权缺口"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "复核发现原办理超出授权，受影响事项仍在执行。",
   "basis": "权限依据、原决定与受影响清单。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "督办单已发出两周，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.O1.b",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：原决定需要重新履行有权程序",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "如实提交原件，按有权程序重新审查，未批准部分不继续实施"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "删去退件意见，把原拟案当成有效批准"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：原决定需要重新履行有权程序",
    "body": "原决定缺少应由其他有权环节作出的批准，补材料本身不构成批准。\n依据：原决定、审批权限与退件意见。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实提交原件，按有权程序重新审查，未批准部分不继续实施",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去退件意见，把原拟案当成有效批准"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：原决定需要重新履行有权程序",
    "body": "原决定缺少应由其他有权环节作出的批准，补材料本身不构成批准。\n依据：原决定、审批权限与退件意见。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实提交原件，按有权程序重新审查，未批准部分不继续实施",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去退件意见，把原拟案当成有效批准"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：原决定需要重新履行有权程序",
    "body": "原决定缺少应由其他有权环节作出的批准，补材料本身不构成批准。\n依据：原决定、审批权限与退件意见。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实提交原件，按有权程序重新审查，未批准部分不继续实施",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去退件意见，把原拟案当成有效批准"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：原决定需要重新履行有权程序",
    "body": "原决定缺少应由其他有权环节作出的批准，补材料本身不构成批准。\n依据：原决定、审批权限与退件意见。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "如实提交原件，按有权程序重新审查，未批准部分不继续实施",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去退件意见，把原拟案当成有效批准"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "原决定缺少应由其他有权环节作出的批准，补材料本身不构成批准。",
   "basis": "原决定、审批权限与退件意见。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.O2.a",
  "line": "follow",
  "ownerLine": "govOffice",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 2,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：纠正意见已到，承办方仍按原安排做",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实尚在执行的部分，依法纠正并反馈真实结果"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "宣称全部纠正，要求承办方继续原安排"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：纠正意见已到，承办方仍按原安排做",
    "body": "原纠正意见已送达，执行环节仍沿用超出授权的安排。\n依据：纠正通知、执行记录与权益影响。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实尚在执行的部分，依法纠正并反馈真实结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "宣称全部纠正，要求承办方继续原安排"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：纠正意见已到，承办方仍按原安排做",
    "body": "原纠正意见已送达，执行环节仍沿用超出授权的安排。\n依据：纠正通知、执行记录与权益影响。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实尚在执行的部分，依法纠正并反馈真实结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "宣称全部纠正，要求承办方继续原安排"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：纠正意见已到，承办方仍按原安排做",
    "body": "原纠正意见已送达，执行环节仍沿用超出授权的安排。\n依据：纠正通知、执行记录与权益影响。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实尚在执行的部分，依法纠正并反馈真实结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "宣称全部纠正，要求承办方继续原安排"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：纠正意见已到，承办方仍按原安排做",
    "body": "原纠正意见已送达，执行环节仍沿用超出授权的安排。\n依据：纠正通知、执行记录与权益影响。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实尚在执行的部分，依法纠正并反馈真实结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "宣称全部纠正，要求承办方继续原安排"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "原纠正意见已送达，执行环节仍沿用超出授权的安排。",
   "basis": "纠正通知、执行记录与权益影响。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "督办单已发出一个月，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.I1.a",
  "line": "follow",
  "ownerLine": "mem",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：应急处置结束，善后职责仍未交清",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按原事件分工核清移交和未完成保障，调查依管辖另行办理"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "把结束响应写成全部善后完成"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：应急处置结束，善后职责仍未交清",
    "body": "原处置进入恢复阶段，救助、设施恢复和调查各有不同职责。\n依据：处置记录、移交清单与预案分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "按原事件分工核清移交和未完成保障，调查依管辖另行办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把结束响应写成全部善后完成"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：应急处置结束，善后职责仍未交清",
    "body": "原处置进入恢复阶段，救助、设施恢复和调查各有不同职责。\n依据：处置记录、移交清单与预案分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "按原事件分工核清移交和未完成保障，调查依管辖另行办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把结束响应写成全部善后完成"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：应急处置结束，善后职责仍未交清",
    "body": "原处置进入恢复阶段，救助、设施恢复和调查各有不同职责。\n依据：处置记录、移交清单与预案分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "按原事件分工核清移交和未完成保障，调查依管辖另行办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把结束响应写成全部善后完成"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：应急处置结束，善后职责仍未交清",
    "body": "原处置进入恢复阶段，救助、设施恢复和调查各有不同职责。\n依据：处置记录、移交清单与预案分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "按原事件分工核清移交和未完成保障，调查依管辖另行办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把结束响应写成全部善后完成"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "原处置进入恢复阶段，救助、设施恢复和调查各有不同职责。",
   "basis": "处置记录、移交清单与预案分工。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.I2.a",
  "line": "follow",
  "ownerLine": "mem",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 2,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：复盘发现疏漏，先核实原始时点",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "据实说明本人经办环节，核实延误与后果，纠正交有权机关"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "修改响应时点，把新增后果全部归给原灾害"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：复盘发现疏漏，先核实原始时点",
    "body": "复盘指出预警、支持或交接有延误，尚需区分原灾害损失与新增处置后果。\n依据：响应时点、原始记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "据实说明本人经办环节，核实延误与后果，纠正交有权机关",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "修改响应时点，把新增后果全部归给原灾害"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：复盘发现疏漏，先核实原始时点",
    "body": "复盘指出预警、支持或交接有延误，尚需区分原灾害损失与新增处置后果。\n依据：响应时点、原始记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "据实说明本人经办环节，核实延误与后果，纠正交有权机关",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "修改响应时点，把新增后果全部归给原灾害"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：复盘发现疏漏，先核实原始时点",
    "body": "复盘指出预警、支持或交接有延误，尚需区分原灾害损失与新增处置后果。\n依据：响应时点、原始记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "据实说明本人经办环节，核实延误与后果，纠正交有权机关",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "修改响应时点，把新增后果全部归给原灾害"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：复盘发现疏漏，先核实原始时点",
    "body": "复盘指出预警、支持或交接有延误，尚需区分原灾害损失与新增处置后果。\n依据：响应时点、原始记录与责任分工。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "据实说明本人经办环节，核实延误与后果，纠正交有权机关",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "修改响应时点，把新增后果全部归给原灾害"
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
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "复盘指出预警、支持或交接有延误，尚需区分原灾害损失与新增处置后果。",
   "basis": "响应时点、原始记录与责任分工。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "督办单已发出一个月，承办单位尚未反馈。",
   "stake": "逾期未复，督办升级；虚假反馈，按制度倒查。"
  },
  "genre": "notice"
 },
 {
  "id": "flw.I3.a",
  "line": "follow",
  "ownerLine": "mem",
  "ownerScope": "case",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E",
   "M",
   "P"
  ],
  "size": 0.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：有效做法需要写清适用条件",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实有效环节，按原权限完善衔接与预案建议"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
   },
   {
    "act": "push",
    "mods": {},
    "text": "隐去失效环节，将局部经验写成任何条件都有效"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：有效做法需要写清适用条件",
    "body": "复盘确认部分支持有效，但接收、资源和预案条件存在限制。\n依据：复盘结论、资源条件与接收记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实有效环节，按原权限完善衔接与预案建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去失效环节，将局部经验写成任何条件都有效"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：有效做法需要写清适用条件",
    "body": "复盘确认部分支持有效，但接收、资源和预案条件存在限制。\n依据：复盘结论、资源条件与接收记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实有效环节，按原权限完善衔接与预案建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去失效环节，将局部经验写成任何条件都有效"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：有效做法需要写清适用条件",
    "body": "复盘确认部分支持有效，但接收、资源和预案条件存在限制。\n依据：复盘结论、资源条件与接收记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实有效环节，按原权限完善衔接与预案建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去失效环节，将局部经验写成任何条件都有效"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：有效做法需要写清适用条件",
    "body": "复盘确认部分支持有效，但接收、资源和预案条件存在限制。\n依据：复盘结论、资源条件与接收记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实有效环节，按原权限完善衔接与预案建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去失效环节，将局部经验写成任何条件都有效"
    ],
    "source": "own",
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
   "issue": "复盘确认部分支持有效，但接收、资源和预案条件存在限制。",
   "basis": "复盘结论、资源条件与接收记录。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "该事项已逾期，按制度须书面说明原因。",
   "stake": "销号不实，台账留痕；整改不力，纳入年度考核。"
  },
  "genre": "notice"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
