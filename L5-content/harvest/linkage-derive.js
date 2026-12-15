/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["linkage-derive"] =
[
 {
  "id": "drv.C5.b",
  "line": "derive",
  "ownerLine": "superv",
  "ownerScope": "personal",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M"
  ],
  "size": 1,
  "cluster": "justice",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "cadre": {
    "kind": "cadre"
   }
  },
  "title": "与{cadre}共事的往来需要本人说明",
  "opts": [
   {
    "act": "verify",
    "text": "按真实记录说明共事范围与时间，主动提交可核材料",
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
    "text": "删掉与{cadre}的往来，谎称从未有业务接触",
    "mods": {
     "overreach": 1
    }
   }
  ],
  "bandGate": [
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "noDerive": true,
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "town": {
    "title": "与{cadre}共事的往来需要本人说明",
    "body": "组织正在核实{cadre}的有关问题，要求你说明共事期间的业务接触；共事并不直接等于承担同一责任。\n依据：本人往来记录、经办时点与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按真实记录说明共事范围与时间，主动提交可核材料",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉与{cadre}的往来，谎称从未有业务接触"
    ],
    "source": "bureau",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ]
   },
   "county": {
    "title": "与{cadre}共事的往来需要本人说明",
    "body": "组织正在核实{cadre}的有关问题，要求你说明共事期间的业务接触；共事并不直接等于承担同一责任。\n依据：本人往来记录、经办时点与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按真实记录说明共事范围与时间，主动提交可核材料",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉与{cadre}的往来，谎称从未有业务接触"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "与{cadre}共事的往来需要本人说明",
    "body": "组织正在核实{cadre}的有关问题，要求你说明共事期间的业务接触；共事并不直接等于承担同一责任。\n依据：本人往来记录、经办时点与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按真实记录说明共事范围与时间，主动提交可核材料",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉与{cadre}的往来，谎称从未有业务接触"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "与{cadre}共事的往来需要本人说明",
    "body": "组织正在核实{cadre}的有关问题，要求你说明共事期间的业务接触；共事并不直接等于承担同一责任。\n依据：本人往来记录、经办时点与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按真实记录说明共事范围与时间，主动提交可核材料",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉与{cadre}的往来，谎称从未有业务接触"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "与{cadre}共事的往来需要本人说明",
    "body": "组织正在核实{cadre}的有关问题，要求你说明共事期间的业务接触；共事并不直接等于承担同一责任。\n依据：本人往来记录、经办时点与原始凭证。\n边界：仅办本人交往或内部履责，不以私人请托改变业务决定。",
    "actions": [
     "按真实记录说明共事范围与时间，主动提交可核材料",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉与{cadre}的往来，谎称从未有业务接触"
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
   "M"
  ],
  "facts": {
   "issue": "组织正在核实{cadre}的有关问题，要求你说明共事期间的业务接触；共事并不直接等于承担同一责任。",
   "basis": "本人往来记录、经办时点与原始凭证。",
   "rule": "仅办本人交往或内部履责，不以私人请托改变业务决定。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "drv2.D5.b",
  "line": "derive",
  "ownerLine": "housing",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "D"
  ],
  "size": 1,
  "cluster": "agri_water",
  "source": "people",
  "urgency": 2,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   }
  },
  "title": "建设争议中的实际履约仍未核清",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实建设与履约缺口，依法督促主责单位纠正，债权争议循法定渠道"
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
    "text": "强推有争议的建设，要求当事人撤回异议并以纸面验收掩盖履约缺口"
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
    "title": "建设争议中的实际履约仍未核清",
    "body": "原建设事项久拖未决，当事人提交的履约记录与项目单位回复不一致。\n依据：合同、验收与争议事项记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实建设与履约缺口，依法督促主责单位纠正，债权争议循法定渠道",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "强推有争议的建设，要求当事人撤回异议并以纸面验收掩盖履约缺口"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "建设争议中的实际履约仍未核清",
    "body": "原建设事项久拖未决，当事人提交的履约记录与项目单位回复不一致。\n依据：合同、验收与争议事项记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实建设与履约缺口，依法督促主责单位纠正，债权争议循法定渠道",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "强推有争议的建设，要求当事人撤回异议并以纸面验收掩盖履约缺口"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "建设争议中的实际履约仍未核清",
    "body": "原建设事项久拖未决，当事人提交的履约记录与项目单位回复不一致。\n依据：合同、验收与争议事项记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实建设与履约缺口，依法督促主责单位纠正，债权争议循法定渠道",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "强推有争议的建设，要求当事人撤回异议并以纸面验收掩盖履约缺口"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "建设争议中的实际履约仍未核清",
    "body": "原建设事项久拖未决，当事人提交的履约记录与项目单位回复不一致。\n依据：合同、验收与争议事项记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实建设与履约缺口，依法督促主责单位纠正，债权争议循法定渠道",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "强推有争议的建设，要求当事人撤回异议并以纸面验收掩盖履约缺口"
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
   "D"
  ],
  "facts": {
   "issue": "原建设事项久拖未决，当事人提交的履约记录与项目单位回复不一致。",
   "basis": "合同、验收与争议事项记录。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "drv2.E4.a",
  "line": "derive",
  "ownerLine": "fin",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E"
  ],
  "size": 1.5,
  "cluster": "commerce_soe",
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
   "money": {
    "kind": "money",
    "min": 200,
    "max": 6000
   }
  },
  "title": "财政风险提示后的有效义务需要重核",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "重核实际敞口，依法提出偿付与风险安排"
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
    "text": "隐去有效担保，把风险写成已经化解"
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
    "title": "财政风险提示后的有效义务需要重核",
    "body": "原资金事项拖延后收到风险提示，担保和到期责任尚未全部列入。\n依据：有效合同、担保义务与到期计划。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "重核实际敞口，依法提出偿付与风险安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去有效担保，把风险写成已经化解"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "财政风险提示后的有效义务需要重核",
    "body": "原资金事项拖延后收到风险提示，担保和到期责任尚未全部列入。\n依据：有效合同、担保义务与到期计划。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "重核实际敞口，依法提出偿付与风险安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去有效担保，把风险写成已经化解"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "财政风险提示后的有效义务需要重核",
    "body": "原资金事项拖延后收到风险提示，担保和到期责任尚未全部列入。\n依据：有效合同、担保义务与到期计划。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "重核实际敞口，依法提出偿付与风险安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去有效担保，把风险写成已经化解"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "财政风险提示后的有效义务需要重核",
    "body": "原资金事项拖延后收到风险提示，担保和到期责任尚未全部列入。\n依据：有效合同、担保义务与到期计划。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "重核实际敞口，依法提出偿付与风险安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去有效担保，把风险写成已经化解"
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
   "E"
  ],
  "facts": {
   "issue": "原资金事项拖延后收到风险提示，担保和到期责任尚未全部列入。",
   "basis": "有效合同、担保义务与到期计划。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "drv2.E6.a",
  "line": "derive",
  "ownerLine": "hrss",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "E",
   "M"
  ],
  "size": 1.5,
  "cluster": "livelihood",
  "source": "people",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   }
  },
  "title": "工资履行缺口仍未得到实际答复",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实欠付和办理责任，依法督促有管辖权的办理机关处理"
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
    "text": "把转办当成欠薪解决，停止接收未到账反馈"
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
    "title": "工资履行缺口仍未得到实际答复",
    "body": "原劳动保障事项只记录转办，劳动者提交的到账证明与原回复不同。\n依据：工资明细、支付流水与转办回执。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实欠付和办理责任，依法督促有管辖权的办理机关处理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把转办当成欠薪解决，停止接收未到账反馈"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "工资履行缺口仍未得到实际答复",
    "body": "原劳动保障事项只记录转办，劳动者提交的到账证明与原回复不同。\n依据：工资明细、支付流水与转办回执。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实欠付和办理责任，依法督促有管辖权的办理机关处理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把转办当成欠薪解决，停止接收未到账反馈"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "工资履行缺口仍未得到实际答复",
    "body": "原劳动保障事项只记录转办，劳动者提交的到账证明与原回复不同。\n依据：工资明细、支付流水与转办回执。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实欠付和办理责任，依法督促有管辖权的办理机关处理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把转办当成欠薪解决，停止接收未到账反馈"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "工资履行缺口仍未得到实际答复",
    "body": "原劳动保障事项只记录转办，劳动者提交的到账证明与原回复不同。\n依据：工资明细、支付流水与转办回执。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实欠付和办理责任，依法督促有管辖权的办理机关处理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把转办当成欠薪解决，停止接收未到账反馈"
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
   "E",
   "M"
  ],
  "facts": {
   "issue": "原劳动保障事项只记录转办，劳动者提交的到账证明与原回复不同。",
   "basis": "工资明细、支付流水与转办回执。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "drv2.E7.b",
  "line": "derive",
  "ownerLine": "data",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "E",
   "M"
  ],
  "size": 1.5,
  "cluster": "statistics",
  "source": "own",
  "urgency": 1,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   }
  },
  "title": "统计复核要求说明数据修订链条",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "还原修订链条，依法更正数据并分开处理干预线索"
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
    "text": "删除原始版本，用新表掩盖数据失实"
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
    "title": "统计复核要求说明数据修订链条",
    "body": "原统计事项久拖后，复核发现汇总数与原始报送不同。\n依据：原始报表、版本记录与修订依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "还原修订链条，依法更正数据并分开处理干预线索",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始版本，用新表掩盖数据失实"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "统计复核要求说明数据修订链条",
    "body": "原统计事项久拖后，复核发现汇总数与原始报送不同。\n依据：原始报表、版本记录与修订依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "还原修订链条，依法更正数据并分开处理干预线索",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始版本，用新表掩盖数据失实"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "统计复核要求说明数据修订链条",
    "body": "原统计事项久拖后，复核发现汇总数与原始报送不同。\n依据：原始报表、版本记录与修订依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "还原修订链条，依法更正数据并分开处理干预线索",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始版本，用新表掩盖数据失实"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "统计复核要求说明数据修订链条",
    "body": "原统计事项久拖后，复核发现汇总数与原始报送不同。\n依据：原始报表、版本记录与修订依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "还原修订链条，依法更正数据并分开处理干预线索",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除原始版本，用新表掩盖数据失实"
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
   "M"
  ],
  "facts": {
   "issue": "原统计事项久拖后，复核发现汇总数与原始报送不同。",
   "basis": "原始报表、版本记录与修订依据。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "drv2.C7.a",
  "line": "derive",
  "ownerLine": "natres",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C"
  ],
  "size": 0.5,
  "cluster": "agri_water",
  "source": "people",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   }
  },
  "title": "权益名单的异议尚未得到核实",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实权利和名单差异，拟具纠正意见按有权程序办理"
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
    "text": "删掉异议，把未核名单报称全部无争议"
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
    "title": "权益名单的异议尚未得到核实",
    "body": "原自然资源事项的名单与权属、期间记录不能相互印证，异议仍在。\n依据：权属资料、期间明细与公示意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实权利和名单差异，拟具纠正意见按有权程序办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉异议，把未核名单报称全部无争议"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "权益名单的异议尚未得到核实",
    "body": "原自然资源事项的名单与权属、期间记录不能相互印证，异议仍在。\n依据：权属资料、期间明细与公示意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实权利和名单差异，拟具纠正意见按有权程序办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉异议，把未核名单报称全部无争议"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "权益名单的异议尚未得到核实",
    "body": "原自然资源事项的名单与权属、期间记录不能相互印证，异议仍在。\n依据：权属资料、期间明细与公示意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实权利和名单差异，拟具纠正意见按有权程序办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉异议，把未核名单报称全部无争议"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "权益名单的异议尚未得到核实",
    "body": "原自然资源事项的名单与权属、期间记录不能相互印证，异议仍在。\n依据：权属资料、期间明细与公示意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实权利和名单差异，拟具纠正意见按有权程序办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删掉异议，把未核名单报称全部无争议"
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
   "C"
  ],
  "facts": {
   "issue": "原自然资源事项的名单与权属、期间记录不能相互印证，异议仍在。",
   "basis": "权属资料、期间明细与公示意见。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.bud1",
  "line": "link",
  "ownerLine": "fin",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 0,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "money": {
    "kind": "money"
   },
   "dept": {
    "kind": "dept"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "预算草案中的真实收支缺口",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清真实财力和必要支出，拟具合法草案报审"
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
    "text": "编造收入平衡预算"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 12,
    "pan": {
     "debt": 15
    }
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "health": -1
   },
   "great": {
    "pol": 8,
    "rep": 3,
    "health": -2,
    "pan": {
     "budget": 10,
     "debt": -10
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "预算草案中的真实收支缺口",
    "body": "本级预算编制把预测收入当成可用财力，必要支出缺口没有单列。\n依据：收入实绩、支出责任与预算编制依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清真实财力和必要支出，拟具合法草案报审",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "编造收入平衡预算"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "预算草案中的真实收支缺口",
    "body": "本级预算编制把预测收入当成可用财力，必要支出缺口没有单列。\n依据：收入实绩、支出责任与预算编制依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清真实财力和必要支出，拟具合法草案报审",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "编造收入平衡预算"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "预算草案中的真实收支缺口",
    "body": "本级预算编制把预测收入当成可用财力，必要支出缺口没有单列。\n依据：收入实绩、支出责任与预算编制依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清真实财力和必要支出，拟具合法草案报审",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "编造收入平衡预算"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "预算草案中的真实收支缺口",
    "body": "本级预算编制把预测收入当成可用财力，必要支出缺口没有单列。\n依据：收入实绩、支出责任与预算编制依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清真实财力和必要支出，拟具合法草案报审",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "编造收入平衡预算"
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
   "C"
  ],
  "facts": {
   "issue": "本级预算编制把预测收入当成可用财力，必要支出缺口没有单列。",
   "basis": "收入实绩、支出责任与预算编制依据。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.bud2",
  "line": "link",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "M"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "soon"
   },
   "money": {
    "kind": "money"
   },
   "word": {
    "kind": "word"
   }
  },
  "title": "预算草案提请审查前的政府研究",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "集体研究真实缺口和合法安排，依法提请民大审查"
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
    "text": "隐去缺口，未经法定程序直接执行新预算"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 8
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "health": -1
   },
   "great": {
    "pol": 8,
    "rep": 2,
    "health": -2,
    "pan": {
     "budget": 8
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "预算草案提请审查前的政府研究",
    "body": "财政草案附有支出缺口和分期意见，政府需履行本级集体研究与提请审查程序。\n依据：财政草案、预算规则与部门意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "集体研究真实缺口和合法安排，依法提请民大审查",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去缺口，未经法定程序直接执行新预算"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "预算草案提请审查前的政府研究",
    "body": "财政草案附有支出缺口和分期意见，政府需履行本级集体研究与提请审查程序。\n依据：财政草案、预算规则与部门意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "集体研究真实缺口和合法安排，依法提请民大审查",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去缺口，未经法定程序直接执行新预算"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "预算草案提请审查前的政府研究",
    "body": "财政草案附有支出缺口和分期意见，政府需履行本级集体研究与提请审查程序。\n依据：财政草案、预算规则与部门意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "集体研究真实缺口和合法安排，依法提请民大审查",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去缺口，未经法定程序直接执行新预算"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "预算草案提请审查前的政府研究",
    "body": "财政草案附有支出缺口和分期意见，政府需履行本级集体研究与提请审查程序。\n依据：财政草案、预算规则与部门意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "集体研究真实缺口和合法安排，依法提请民大审查",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去缺口，未经法定程序直接执行新预算"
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
   "M"
  ],
  "facts": {
   "issue": "财政草案附有支出缺口和分期意见，政府需履行本级集体研究与提请审查程序。",
   "basis": "财政草案、预算规则与部门意见。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.bud3",
  "line": "link",
  "ownerLine": "npc",
  "affair": "deliberative",
  "phase": 3,
  "roles": [
   "M"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "word": {
    "kind": "word",
    "words": [
     "市政道路改造",
     "老旧小区更新",
     "教育均衡发展",
     "医疗卫生服务",
     "乡村振兴示范",
     "生态环保工程",
     "产业园区配套",
     "防洪排涝设施"
    ]
   },
   "money": {
    "kind": "money"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "预算审查意见与表决各有程序",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "组织依法审查，完整保留不同意见并按规则表决"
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
    "mods": {
     "overreach": true
    },
    "text": "以主持人意见替代集体表决"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "health": -1
   },
   "great": {
    "pol": 8,
    "rep": 3,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "预算审查意见与表决各有程序",
    "body": "预算材料列有争议支出，民大常委会的审查与表决不能由主持人个人替代。\n依据：预算草案、审查意见与议事规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "组织依法审查，完整保留不同意见并按规则表决",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以主持人意见替代集体表决"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "预算审查意见与表决各有程序",
    "body": "预算材料列有争议支出，民大常委会的审查与表决不能由主持人个人替代。\n依据：预算草案、审查意见与议事规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "组织依法审查，完整保留不同意见并按规则表决",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以主持人意见替代集体表决"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "预算审查意见与表决各有程序",
    "body": "预算材料列有争议支出，民大常委会的审查与表决不能由主持人个人替代。\n依据：预算草案、审查意见与议事规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "组织依法审查，完整保留不同意见并按规则表决",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以主持人意见替代集体表决"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "预算审查意见与表决各有程序",
    "body": "预算材料列有争议支出，民大常委会的审查与表决不能由主持人个人替代。\n依据：预算草案、审查意见与议事规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "组织依法审查，完整保留不同意见并按规则表决",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以主持人意见替代集体表决"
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
   "M"
  ],
  "facts": {
   "issue": "预算材料列有争议支出，民大常委会的审查与表决不能由主持人个人替代。",
   "basis": "预算草案、审查意见与议事规则。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.bud4",
  "line": "link",
  "ownerLine": "audit",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D"
  ],
  "size": 1.5,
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
   "dept": {
    "kind": "dept"
   },
   "money": {
    "kind": "money"
   },
   "word": {
    "kind": "word"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "决算执行中的资金去向不明",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实资金去向，依法形成审计意见并跟踪整改"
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
    "text": "删去异常支付，签虚假审计结论"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 8
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 2,
    "health": -2,
    "pan": {
     "budget": 8
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "决算执行中的资金去向不明",
    "body": "本级决算材料与实际支付记录不一致，有一部分没有合法用途证明。\n依据：决算、支付流水与用途凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实资金去向，依法形成审计意见并跟踪整改",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去异常支付，签虚假审计结论"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "决算执行中的资金去向不明",
    "body": "本级决算材料与实际支付记录不一致，有一部分没有合法用途证明。\n依据：决算、支付流水与用途凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实资金去向，依法形成审计意见并跟踪整改",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去异常支付，签虚假审计结论"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "决算执行中的资金去向不明",
    "body": "本级决算材料与实际支付记录不一致，有一部分没有合法用途证明。\n依据：决算、支付流水与用途凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实资金去向，依法形成审计意见并跟踪整改",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去异常支付，签虚假审计结论"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "决算执行中的资金去向不明",
    "body": "本级决算材料与实际支付记录不一致，有一部分没有合法用途证明。\n依据：决算、支付流水与用途凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实资金去向，依法形成审计意见并跟踪整改",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去异常支付，签虚假审计结论"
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
   "D"
  ],
  "facts": {
   "issue": "本级决算材料与实际支付记录不一致，有一部分没有合法用途证明。",
   "basis": "决算、支付流水与用途凭证。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.inv1",
  "line": "link",
  "ownerLine": "dev",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C",
   "D"
  ],
  "size": 1.5,
  "cluster": "urban",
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
   "money": {
    "kind": "money"
   },
   "days": {
    "kind": "days"
   },
   "dept": {
    "kind": "dept"
   },
   "place": {
    "kind": "place"
   },
   "word": {
    "kind": "word"
   }
  },
  "title": "政府投资前置程序尚未完成",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "区分合法前期和未经批准实施，拟具按原权限纠正意见"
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
    "text": "倒填批准日期，为先建后批制造手续"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 12
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "health": -2,
    "pan": {
     "gdp": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "政府投资前置程序尚未完成",
    "body": "项目单位已开展超出合法前期范围的施工，仍要求用备案代替应履行的审批。\n依据：项目性质、批准范围与施工记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "区分合法前期和未经批准实施，拟具按原权限纠正意见",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填批准日期，为先建后批制造手续"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "政府投资前置程序尚未完成",
    "body": "项目单位已开展超出合法前期范围的施工，仍要求用备案代替应履行的审批。\n依据：项目性质、批准范围与施工记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "区分合法前期和未经批准实施，拟具按原权限纠正意见",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填批准日期，为先建后批制造手续"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "政府投资前置程序尚未完成",
    "body": "项目单位已开展超出合法前期范围的施工，仍要求用备案代替应履行的审批。\n依据：项目性质、批准范围与施工记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "区分合法前期和未经批准实施，拟具按原权限纠正意见",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填批准日期，为先建后批制造手续"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "政府投资前置程序尚未完成",
    "body": "项目单位已开展超出合法前期范围的施工，仍要求用备案代替应履行的审批。\n依据：项目性质、批准范围与施工记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "区分合法前期和未经批准实施，拟具按原权限纠正意见",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "倒填批准日期，为先建后批制造手续"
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
   "C",
   "D"
  ],
  "facts": {
   "issue": "项目单位已开展超出合法前期范围的施工，仍要求用备案代替应履行的审批。",
   "basis": "项目性质、批准范围与施工记录。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.inv2",
  "line": "link",
  "ownerLine": "fin",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "D"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "money": {
    "kind": "money"
   },
   "days": {
    "kind": "days"
   },
   "dept": {
    "kind": "dept"
   },
   "place": {
    "kind": "place"
   },
   "word": {
    "kind": "word"
   }
  },
  "title": "概算调整与预算安排不能相互替代",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清真实义务和已批范围，按各自权限办理调整建议"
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
    "mods": {
     "overreach": true
    },
    "advance": true,
    "text": "用付款决定替代概算调整批准"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 12
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "health": -2,
    "pan": {
     "budget": 8
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "概算调整与预算安排不能相互替代",
    "body": "项目追加申请包含未获批准变更，合法预算指标也未落实。\n依据：概算批复、变更签证与预算指标。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清真实义务和已批范围，按各自权限办理调整建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "用付款决定替代概算调整批准"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "概算调整与预算安排不能相互替代",
    "body": "项目追加申请包含未获批准变更，合法预算指标也未落实。\n依据：概算批复、变更签证与预算指标。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清真实义务和已批范围，按各自权限办理调整建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "用付款决定替代概算调整批准"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "概算调整与预算安排不能相互替代",
    "body": "项目追加申请包含未获批准变更，合法预算指标也未落实。\n依据：概算批复、变更签证与预算指标。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清真实义务和已批范围，按各自权限办理调整建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "用付款决定替代概算调整批准"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "概算调整与预算安排不能相互替代",
    "body": "项目追加申请包含未获批准变更，合法预算指标也未落实。\n依据：概算批复、变更签证与预算指标。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清真实义务和已批范围，按各自权限办理调整建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "用付款决定替代概算调整批准"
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
   "D"
  ],
  "facts": {
   "issue": "项目追加申请包含未获批准变更，合法预算指标也未落实。",
   "basis": "概算批复、变更签证与预算指标。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.inv3",
  "line": "link",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "E"
  ],
  "size": 1.5,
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
   "days": {
    "kind": "days"
   },
   "dept": {
    "kind": "dept"
   },
   "place": {
    "kind": "place"
   },
   "word": {
    "kind": "word"
   }
  },
  "title": "政府协调会议遇到前置条件缺口",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "协调合法条件和时序，各专业机关依法决定"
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
    "text": "以协调会议直接替代专业许可并启动施工"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "health": -2,
    "pan": {
     "gdp": 6,
     "budget": 6
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "政府协调会议遇到前置条件缺口",
    "body": "项目工期紧迫，资金、用地和环境条件分别由不同有权机关审查。\n依据：专业意见、资金依据与实施排期。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调合法条件和时序，各专业机关依法决定",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以协调会议直接替代专业许可并启动施工"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "政府协调会议遇到前置条件缺口",
    "body": "项目工期紧迫，资金、用地和环境条件分别由不同有权机关审查。\n依据：专业意见、资金依据与实施排期。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调合法条件和时序，各专业机关依法决定",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以协调会议直接替代专业许可并启动施工"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "政府协调会议遇到前置条件缺口",
    "body": "项目工期紧迫，资金、用地和环境条件分别由不同有权机关审查。\n依据：专业意见、资金依据与实施排期。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调合法条件和时序，各专业机关依法决定",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以协调会议直接替代专业许可并启动施工"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "政府协调会议遇到前置条件缺口",
    "body": "项目工期紧迫，资金、用地和环境条件分别由不同有权机关审查。\n依据：专业意见、资金依据与实施排期。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调合法条件和时序，各专业机关依法决定",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以协调会议直接替代专业许可并启动施工"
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
   "E"
  ],
  "facts": {
   "issue": "项目工期紧迫，资金、用地和环境条件分别由不同有权机关审查。",
   "basis": "专业意见、资金依据与实施排期。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.inv4",
  "line": "link",
  "ownerLine": "npc",
  "affair": "executive",
  "phase": 7,
  "roles": [
   "C"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 1,
  "priority": 1,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "money": {
    "kind": "money"
   },
   "dept": {
    "kind": "dept"
   },
   "word": {
    "kind": "word",
    "words": [
     "市政道路改造",
     "老旧小区更新",
     "教育均衡发展",
     "医疗卫生服务",
     "乡村振兴示范",
     "生态环保工程",
     "产业园区配套",
     "防洪排涝设施"
    ]
   }
  },
  "title": "民大投资预算审查仍需原件",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "逐项核实并拟具审查意见，提交有权审议环节"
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
    "mods": {
     "overreach": true
    },
    "text": "经办人员擅自签作已批准投资"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "health": -1
   },
   "great": {
    "pol": 8,
    "rep": 2,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "民大投资预算审查仍需原件",
    "body": "投资预算材料缺少真实资金与批准依据，经办环节需形成审查建议。\n依据：预算申请、投资批准与资金证明。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "逐项核实并拟具审查意见，提交有权审议环节",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "经办人员擅自签作已批准投资"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "民大投资预算审查仍需原件",
    "body": "投资预算材料缺少真实资金与批准依据，经办环节需形成审查建议。\n依据：预算申请、投资批准与资金证明。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "逐项核实并拟具审查意见，提交有权审议环节",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "经办人员擅自签作已批准投资"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "民大投资预算审查仍需原件",
    "body": "投资预算材料缺少真实资金与批准依据，经办环节需形成审查建议。\n依据：预算申请、投资批准与资金证明。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "逐项核实并拟具审查意见，提交有权审议环节",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "经办人员擅自签作已批准投资"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "民大投资预算审查仍需原件",
    "body": "投资预算材料缺少真实资金与批准依据，经办环节需形成审查建议。\n依据：预算申请、投资批准与资金证明。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "逐项核实并拟具审查意见，提交有权审议环节",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "经办人员擅自签作已批准投资"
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
   "C"
  ],
  "facts": {
   "issue": "投资预算材料缺少真实资金与批准依据，经办环节需形成审查建议。",
   "basis": "预算申请、投资批准与资金证明。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.cri1",
  "line": "link",
  "ownerLine": "pub",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "D"
  ],
  "size": 2,
  "cluster": "justice",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": true
  },
  "slots": {
   "place": {
    "kind": "place"
   },
   "dept": {
    "kind": "dept"
   },
   "word": {
    "kind": "word"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "刑事侦查中的时间线与证据缺口",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "固定原始证据，依法核实差异并履行相应侦查程序",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间",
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
     "overreach": true
    },
    "advance": false,
    "text": "以强迫手段获取口供，删去不利客观记录"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "刑事侦查中的时间线与证据缺口",
    "body": "本机关依法管辖的案件中，口供和客观记录时点不同，破案考核不能替代证据。\n依据：管辖依据、同步记录与证据目录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "固定原始证据，依法核实差异并履行相应侦查程序",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以强迫手段获取口供，删去不利客观记录"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "刑事侦查中的时间线与证据缺口",
    "body": "本机关依法管辖的案件中，口供和客观记录时点不同，破案考核不能替代证据。\n依据：管辖依据、同步记录与证据目录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "固定原始证据，依法核实差异并履行相应侦查程序",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以强迫手段获取口供，删去不利客观记录"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "刑事侦查中的时间线与证据缺口",
    "body": "本机关依法管辖的案件中，口供和客观记录时点不同，破案考核不能替代证据。\n依据：管辖依据、同步记录与证据目录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "固定原始证据，依法核实差异并履行相应侦查程序",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以强迫手段获取口供，删去不利客观记录"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "刑事侦查中的时间线与证据缺口",
    "body": "本机关依法管辖的案件中，口供和客观记录时点不同，破案考核不能替代证据。\n依据：管辖依据、同步记录与证据目录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "固定原始证据，依法核实差异并履行相应侦查程序",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以强迫手段获取口供，删去不利客观记录"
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
   "D"
  ],
  "facts": {
   "issue": "本机关依法管辖的案件中，口供和客观记录时点不同，破案考核不能替代证据。",
   "basis": "管辖依据、同步记录与证据目录。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.cri2",
  "line": "link",
  "ownerLine": "proc",
  "affair": "executive",
  "phase": 7,
  "roles": [
   "E"
  ],
  "size": 1.5,
  "cluster": "justice",
  "source": "own",
  "urgency": 1,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "person": {
    "kind": "person"
   },
   "word": {
    "kind": "word"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "批捕公诉审查要核实证据合法性",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法核实证据和程序，符合与不符合条件的分别处理",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先做已经查清的部分，剩下的另约时间",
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
    "mods": {},
    "advance": false,
    "text": "跳过合法性审查，为数量任务直接认定符合条件"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 8
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 4,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "批捕公诉审查要核实证据合法性",
    "body": "移送卷宗存在来源与时点疑点，批捕和起诉各按法定条件审查。\n依据：移送材料、取证记录与法定条件。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实证据和程序，符合与不符合条件的分别处理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "跳过合法性审查，为数量任务直接认定符合条件"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "批捕公诉审查要核实证据合法性",
    "body": "移送卷宗存在来源与时点疑点，批捕和起诉各按法定条件审查。\n依据：移送材料、取证记录与法定条件。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实证据和程序，符合与不符合条件的分别处理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "跳过合法性审查，为数量任务直接认定符合条件"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "批捕公诉审查要核实证据合法性",
    "body": "移送卷宗存在来源与时点疑点，批捕和起诉各按法定条件审查。\n依据：移送材料、取证记录与法定条件。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实证据和程序，符合与不符合条件的分别处理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "跳过合法性审查，为数量任务直接认定符合条件"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "批捕公诉审查要核实证据合法性",
    "body": "移送卷宗存在来源与时点疑点，批捕和起诉各按法定条件审查。\n依据：移送材料、取证记录与法定条件。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实证据和程序，符合与不符合条件的分别处理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "跳过合法性审查，为数量任务直接认定符合条件"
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
   "E"
  ],
  "facts": {
   "issue": "移送卷宗存在来源与时点疑点，批捕和起诉各按法定条件审查。",
   "basis": "移送材料、取证记录与法定条件。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.cri3",
  "line": "link",
  "ownerLine": "court",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "M"
  ],
  "size": 1.5,
  "cluster": "justice",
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
   "cnt": {
    "kind": "count"
   },
   "word": {
    "kind": "word"
   },
   "place": {
    "kind": "place"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "审判议事不能预定案件结论",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法审查争议，按法定审判和议事程序形成结论"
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
    "text": "以个人表态替代合议和法定程序"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 8,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 5,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "审判议事不能预定案件结论",
    "body": "依法管辖的案件存在关键证据争议，庭审、合议与审委会权限须区分。\n依据：庭审记录、证据审查与议事权限。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法审查争议，按法定审判和议事程序形成结论",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以个人表态替代合议和法定程序"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "审判议事不能预定案件结论",
    "body": "依法管辖的案件存在关键证据争议，庭审、合议与审委会权限须区分。\n依据：庭审记录、证据审查与议事权限。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法审查争议，按法定审判和议事程序形成结论",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以个人表态替代合议和法定程序"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "审判议事不能预定案件结论",
    "body": "依法管辖的案件存在关键证据争议，庭审、合议与审委会权限须区分。\n依据：庭审记录、证据审查与议事权限。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法审查争议，按法定审判和议事程序形成结论",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以个人表态替代合议和法定程序"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "审判议事不能预定案件结论",
    "body": "依法管辖的案件存在关键证据争议，庭审、合议与审委会权限须区分。\n依据：庭审记录、证据审查与议事权限。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法审查争议，按法定审判和议事程序形成结论",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以个人表态替代合议和法定程序"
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
   "M"
  ],
  "facts": {
   "issue": "依法管辖的案件存在关键证据争议，庭审、合议与审委会权限须区分。",
   "basis": "庭审记录、证据审查与议事权限。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.cri4",
  "line": "link",
  "ownerLine": "court",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D"
  ],
  "size": 1,
  "cluster": "justice",
  "source": "people",
  "urgency": 2,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": true
  },
  "slots": {
   "person": {
    "kind": "person"
   },
   "money": {
    "kind": "money"
   },
   "days": {
    "kind": "days"
   },
   "word": {
    "kind": "word"
   }
  },
  "title": "生效裁判履行仍有执行缺口",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法核实执行条件并推进有依据的执行，保留救济程序"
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
    "text": "虚报执行到位并删除未履行记录"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 8
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "rep": 1,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 6
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "生效裁判履行仍有执行缺口",
    "body": "生效裁判的履行记录不完整，实际可执行财产与申报不一致。\n依据：生效文书、财产查控与履行记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实执行条件并推进有依据的执行，保留救济程序",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "虚报执行到位并删除未履行记录"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "生效裁判履行仍有执行缺口",
    "body": "生效裁判的履行记录不完整，实际可执行财产与申报不一致。\n依据：生效文书、财产查控与履行记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实执行条件并推进有依据的执行，保留救济程序",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "虚报执行到位并删除未履行记录"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "生效裁判履行仍有执行缺口",
    "body": "生效裁判的履行记录不完整，实际可执行财产与申报不一致。\n依据：生效文书、财产查控与履行记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实执行条件并推进有依据的执行，保留救济程序",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "虚报执行到位并删除未履行记录"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "生效裁判履行仍有执行缺口",
    "body": "生效裁判的履行记录不完整，实际可执行财产与申报不一致。\n依据：生效文书、财产查控与履行记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实执行条件并推进有依据的执行，保留救济程序",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "虚报执行到位并删除未履行记录"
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
   "D"
  ],
  "facts": {
   "issue": "生效裁判的履行记录不完整，实际可执行财产与申报不一致。",
   "basis": "生效文书、财产查控与履行记录。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.pil1",
  "line": "link",
  "ownerLine": "proc",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C"
  ],
  "size": 1,
  "cluster": "justice",
  "source": "own",
  "urgency": 1,
  "priority": 1,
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
   "word": {
    "kind": "word"
   },
   "dept": {
    "kind": "dept"
   }
  },
  "title": "公益诉讼线索需要管辖与事实依据",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实公共利益与管辖，拟具依法调查和诉前程序建议"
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
    "text": "为补立案数编造公共利益损害"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1
   },
   "pass": {
    "pol": 2
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 3,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "公益诉讼线索需要管辖与事实依据",
    "body": "线索涉及公共利益损害，尚不能仅凭立案数量任务确认符合条件。\n依据：线索原件、管辖依据与损害证明。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实公共利益与管辖，拟具依法调查和诉前程序建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为补立案数编造公共利益损害"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "公益诉讼线索需要管辖与事实依据",
    "body": "线索涉及公共利益损害，尚不能仅凭立案数量任务确认符合条件。\n依据：线索原件、管辖依据与损害证明。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实公共利益与管辖，拟具依法调查和诉前程序建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为补立案数编造公共利益损害"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "公益诉讼线索需要管辖与事实依据",
    "body": "线索涉及公共利益损害，尚不能仅凭立案数量任务确认符合条件。\n依据：线索原件、管辖依据与损害证明。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实公共利益与管辖，拟具依法调查和诉前程序建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为补立案数编造公共利益损害"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "公益诉讼线索需要管辖与事实依据",
    "body": "线索涉及公共利益损害，尚不能仅凭立案数量任务确认符合条件。\n依据：线索原件、管辖依据与损害证明。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实公共利益与管辖，拟具依法调查和诉前程序建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "为补立案数编造公共利益损害"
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
   "C"
  ],
  "facts": {
   "issue": "线索涉及公共利益损害，尚不能仅凭立案数量任务确认符合条件。",
   "basis": "线索原件、管辖依据与损害证明。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.pil2",
  "line": "link",
  "ownerLine": "mee",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "D"
  ],
  "size": 1.5,
  "cluster": "agri_water",
  "source": "own",
  "urgency": 1,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": true
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "place": {
    "kind": "place"
   }
  },
  "title": "生态环境履职整改缺少效果证明",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法核实并履行本机关职责，回复真实效果和未完成项"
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
    "text": "用发文代替履职，虚报环境已达标"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "rep": -3,
    "pan": {
     "env": -15
    }
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "health": -1,
    "pan": {
     "gdp": -5,
     "env": 6
    }
   },
   "great": {
    "pol": 8,
    "health": -2,
    "pan": {
     "env": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "生态环境履职整改缺少效果证明",
    "body": "收到有权检察机关的诉前文书，原回复只有部署记录，环境效果未核验。\n依据：诉前文书、监测记录与整改职责。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实并履行本机关职责，回复真实效果和未完成项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "用发文代替履职，虚报环境已达标"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "生态环境履职整改缺少效果证明",
    "body": "收到有权检察机关的诉前文书，原回复只有部署记录，环境效果未核验。\n依据：诉前文书、监测记录与整改职责。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实并履行本机关职责，回复真实效果和未完成项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "用发文代替履职，虚报环境已达标"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "生态环境履职整改缺少效果证明",
    "body": "收到有权检察机关的诉前文书，原回复只有部署记录，环境效果未核验。\n依据：诉前文书、监测记录与整改职责。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实并履行本机关职责，回复真实效果和未完成项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "用发文代替履职，虚报环境已达标"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "生态环境履职整改缺少效果证明",
    "body": "收到有权检察机关的诉前文书，原回复只有部署记录，环境效果未核验。\n依据：诉前文书、监测记录与整改职责。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实并履行本机关职责，回复真实效果和未完成项",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "用发文代替履职，虚报环境已达标"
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
   "D"
  ],
  "facts": {
   "issue": "收到有权检察机关的诉前文书，原回复只有部署记录，环境效果未核验。",
   "basis": "诉前文书、监测记录与整改职责。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.pil3",
  "line": "link",
  "ownerLine": "proc",
  "affair": "executive",
  "phase": 7,
  "roles": [
   "E"
  ],
  "size": 1.5,
  "cluster": "justice",
  "source": "own",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "word": {
    "kind": "word"
   },
   "dept": {
    "kind": "dept"
   }
  },
  "title": "诉前整改无效后的起诉审查",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法核清整改与起诉条件，按有权程序审查"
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
    "text": "省去诉前核验，编造届期未履职事实"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "health": -2,
    "pan": {
     "env": 10
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "诉前整改无效后的起诉审查",
    "body": "诉前程序届期后仍有损害证据，起诉条件和管辖尚须依法复核。\n依据：诉前程序、损害证据与管辖依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核清整改与起诉条件，按有权程序审查",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "省去诉前核验，编造届期未履职事实"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "诉前整改无效后的起诉审查",
    "body": "诉前程序届期后仍有损害证据，起诉条件和管辖尚须依法复核。\n依据：诉前程序、损害证据与管辖依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核清整改与起诉条件，按有权程序审查",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "省去诉前核验，编造届期未履职事实"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "诉前整改无效后的起诉审查",
    "body": "诉前程序届期后仍有损害证据，起诉条件和管辖尚须依法复核。\n依据：诉前程序、损害证据与管辖依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核清整改与起诉条件，按有权程序审查",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "省去诉前核验，编造届期未履职事实"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "诉前整改无效后的起诉审查",
    "body": "诉前程序届期后仍有损害证据，起诉条件和管辖尚须依法复核。\n依据：诉前程序、损害证据与管辖依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核清整改与起诉条件，按有权程序审查",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "省去诉前核验，编造届期未履职事实"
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
   "E"
  ],
  "facts": {
   "issue": "诉前程序届期后仍有损害证据，起诉条件和管辖尚须依法复核。",
   "basis": "诉前程序、损害证据与管辖依据。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.pil4",
  "line": "link",
  "ownerLine": "court",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "M"
  ],
  "size": 1.5,
  "cluster": "justice",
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
   "days": {
    "kind": "days"
   },
   "word": {
    "kind": "word"
   }
  },
  "title": "公益裁判的修复义务尚未落实",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法核验履行与效果，未达条件的继续执行"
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
    "mods": {
     "overreach": true
    },
    "text": "未核效果就写成裁判全部履行"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "health": -2,
    "pan": {
     "env": 8
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "公益裁判的修复义务尚未落实",
    "body": "生效裁判规定的修复义务只有施工记录，没有持续效果证明。\n依据：裁判义务、履行记录与监测结果。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核验履行与效果，未达条件的继续执行",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "未核效果就写成裁判全部履行"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "公益裁判的修复义务尚未落实",
    "body": "生效裁判规定的修复义务只有施工记录，没有持续效果证明。\n依据：裁判义务、履行记录与监测结果。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核验履行与效果，未达条件的继续执行",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "未核效果就写成裁判全部履行"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "公益裁判的修复义务尚未落实",
    "body": "生效裁判规定的修复义务只有施工记录，没有持续效果证明。\n依据：裁判义务、履行记录与监测结果。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核验履行与效果，未达条件的继续执行",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "未核效果就写成裁判全部履行"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "公益裁判的修复义务尚未落实",
    "body": "生效裁判规定的修复义务只有施工记录，没有持续效果证明。\n依据：裁判义务、履行记录与监测结果。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核验履行与效果，未达条件的继续执行",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "未核效果就写成裁判全部履行"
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
   "M"
  ],
  "facts": {
   "issue": "生效裁判规定的修复义务只有施工记录，没有持续效果证明。",
   "basis": "裁判义务、履行记录与监测结果。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.jsd1",
  "line": "link",
  "ownerLine": "superv",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "D"
  ],
  "size": 2,
  "cluster": "justice",
  "source": "own",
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
   },
   "person": {
    "kind": "person"
   },
   "money": {
    "kind": "money"
   }
  },
  "title": "监察措施申请需要法定条件",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法核实条件并提交有权环节审批"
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
    "mods": {
     "overreach": true
    },
    "text": "未经批准使用措施并倒填手续"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 24
   },
   "pass": {
    "pol": 2
   },
   "good": {
    "pol": 6,
    "risk": -3,
    "health": -1
   },
   "great": {
    "pol": 11,
    "rep": 5,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "监察措施申请需要法定条件",
    "body": "本机关依法管辖的职务违法犯罪调查拟申请有关措施，证据和审批条件尚有缺口。\n依据：管辖依据、证据与措施审批条件。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实条件并提交有权环节审批",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "未经批准使用措施并倒填手续"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "监察措施申请需要法定条件",
    "body": "本机关依法管辖的职务违法犯罪调查拟申请有关措施，证据和审批条件尚有缺口。\n依据：管辖依据、证据与措施审批条件。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实条件并提交有权环节审批",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "未经批准使用措施并倒填手续"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "监察措施申请需要法定条件",
    "body": "本机关依法管辖的职务违法犯罪调查拟申请有关措施，证据和审批条件尚有缺口。\n依据：管辖依据、证据与措施审批条件。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实条件并提交有权环节审批",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "未经批准使用措施并倒填手续"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "监察措施申请需要法定条件",
    "body": "本机关依法管辖的职务违法犯罪调查拟申请有关措施，证据和审批条件尚有缺口。\n依据：管辖依据、证据与措施审批条件。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实条件并提交有权环节审批",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "未经批准使用措施并倒填手续"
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
   "D"
  ],
  "facts": {
   "issue": "本机关依法管辖的职务违法犯罪调查拟申请有关措施，证据和审批条件尚有缺口。",
   "basis": "管辖依据、证据与措施审批条件。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.jsd2",
  "line": "link",
  "ownerLine": "proc",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "E"
  ],
  "size": 1.5,
  "cluster": "justice",
  "source": "own",
  "urgency": 1,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "person": {
    "kind": "person"
   },
   "money": {
    "kind": "money"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "职务犯罪移送材料有凭证差异",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清证据差异，依法处理补充调查和起诉条件"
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
    "text": "删除不一致凭证，直接认定起诉条件齐全"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 4,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "职务犯罪移送材料有凭证差异",
    "body": "移送案件部分资金凭证与调查结论不一致，起诉期限不能代替证据审查。\n依据：移送卷宗、资金凭证与取证程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清证据差异，依法处理补充调查和起诉条件",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不一致凭证，直接认定起诉条件齐全"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "职务犯罪移送材料有凭证差异",
    "body": "移送案件部分资金凭证与调查结论不一致，起诉期限不能代替证据审查。\n依据：移送卷宗、资金凭证与取证程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清证据差异，依法处理补充调查和起诉条件",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不一致凭证，直接认定起诉条件齐全"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "职务犯罪移送材料有凭证差异",
    "body": "移送案件部分资金凭证与调查结论不一致，起诉期限不能代替证据审查。\n依据：移送卷宗、资金凭证与取证程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清证据差异，依法处理补充调查和起诉条件",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不一致凭证，直接认定起诉条件齐全"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "职务犯罪移送材料有凭证差异",
    "body": "移送案件部分资金凭证与调查结论不一致，起诉期限不能代替证据审查。\n依据：移送卷宗、资金凭证与取证程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清证据差异，依法处理补充调查和起诉条件",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不一致凭证，直接认定起诉条件齐全"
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
   "E"
  ],
  "facts": {
   "issue": "移送案件部分资金凭证与调查结论不一致，起诉期限不能代替证据审查。",
   "basis": "移送卷宗、资金凭证与取证程序。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.jsd3",
  "line": "link",
  "ownerLine": "court",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "M"
  ],
  "size": 1.5,
  "cluster": "justice",
  "source": "own",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "person": {
    "kind": "person"
   },
   "word": {
    "kind": "word"
   },
   "dept": {
    "kind": "dept"
   }
  },
  "title": "职务犯罪审判受到外部意见影响",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法审查事实和量刑，按法定审判程序决定"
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
    "text": "按舆论声量预定量刑并删去不同审查意见"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 4,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "职务犯罪审判受到外部意见影响",
    "body": "依法管辖的案件收到大量要求重判的意见，量刑仍须依据事实证据和法律。\n依据：庭审证据、量刑依据与审判程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法审查事实和量刑，按法定审判程序决定",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按舆论声量预定量刑并删去不同审查意见"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "职务犯罪审判受到外部意见影响",
    "body": "依法管辖的案件收到大量要求重判的意见，量刑仍须依据事实证据和法律。\n依据：庭审证据、量刑依据与审判程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法审查事实和量刑，按法定审判程序决定",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按舆论声量预定量刑并删去不同审查意见"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "职务犯罪审判受到外部意见影响",
    "body": "依法管辖的案件收到大量要求重判的意见，量刑仍须依据事实证据和法律。\n依据：庭审证据、量刑依据与审判程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法审查事实和量刑，按法定审判程序决定",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按舆论声量预定量刑并删去不同审查意见"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "职务犯罪审判受到外部意见影响",
    "body": "依法管辖的案件收到大量要求重判的意见，量刑仍须依据事实证据和法律。\n依据：庭审证据、量刑依据与审判程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法审查事实和量刑，按法定审判程序决定",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "按舆论声量预定量刑并删去不同审查意见"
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
   "M"
  ],
  "facts": {
   "issue": "依法管辖的案件收到大量要求重判的意见，量刑仍须依据事实证据和法律。",
   "basis": "庭审证据、量刑依据与审判程序。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.jsd4",
  "line": "link",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 1,
  "priority": 2,
  "decay": 1,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "dept": {
    "kind": "dept"
   },
   "word": {
    "kind": "word"
   }
  },
  "title": "以案促改只有转发，缺少实际落实",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "协调本级主责单位实际整改，核实效果并依法反馈"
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
    "text": "把转发文件写成全部整改完成"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 3,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "以案促改只有转发，缺少实际落实",
    "body": "本级政府收到整改建议，有关责任单位只提交转发记录，制度缺口尚在。\n依据：整改建议、责任分工与实施凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调本级主责单位实际整改，核实效果并依法反馈",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把转发文件写成全部整改完成"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "以案促改只有转发，缺少实际落实",
    "body": "本级政府收到整改建议，有关责任单位只提交转发记录，制度缺口尚在。\n依据：整改建议、责任分工与实施凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调本级主责单位实际整改，核实效果并依法反馈",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把转发文件写成全部整改完成"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "以案促改只有转发，缺少实际落实",
    "body": "本级政府收到整改建议，有关责任单位只提交转发记录，制度缺口尚在。\n依据：整改建议、责任分工与实施凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调本级主责单位实际整改，核实效果并依法反馈",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把转发文件写成全部整改完成"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "以案促改只有转发，缺少实际落实",
    "body": "本级政府收到整改建议，有关责任单位只提交转发记录，制度缺口尚在。\n依据：整改建议、责任分工与实施凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调本级主责单位实际整改，核实效果并依法反馈",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把转发文件写成全部整改完成"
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
   "D"
  ],
  "facts": {
   "issue": "本级政府收到整改建议，有关责任单位只提交转发记录，制度缺口尚在。",
   "basis": "整改建议、责任分工与实施凭证。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.sup1",
  "line": "link",
  "ownerLine": "npc",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "C"
  ],
  "size": 1,
  "cluster": "office_affairs",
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
   "dept": {
    "kind": "dept"
   },
   "word": {
    "kind": "word"
   }
  },
  "title": "备案审查材料中的权限冲突",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实冲突并拟具意见，提交有权审查环节"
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
    "mods": {
     "overreach": true
    },
    "text": "经办人员自行宣布文件无效"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 8
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 2,
    "health": -2,
    "risk": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "备案审查材料中的权限冲突",
    "body": "送审规范性文件可能超出制定权限，经办人员需提出审查意见。\n依据：制定权限、正式文本与审查规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实冲突并拟具意见，提交有权审查环节",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "经办人员自行宣布文件无效"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "备案审查材料中的权限冲突",
    "body": "送审规范性文件可能超出制定权限，经办人员需提出审查意见。\n依据：制定权限、正式文本与审查规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实冲突并拟具意见，提交有权审查环节",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "经办人员自行宣布文件无效"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "备案审查材料中的权限冲突",
    "body": "送审规范性文件可能超出制定权限，经办人员需提出审查意见。\n依据：制定权限、正式文本与审查规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实冲突并拟具意见，提交有权审查环节",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "经办人员自行宣布文件无效"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "备案审查材料中的权限冲突",
    "body": "送审规范性文件可能超出制定权限，经办人员需提出审查意见。\n依据：制定权限、正式文本与审查规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实冲突并拟具意见，提交有权审查环节",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "经办人员自行宣布文件无效"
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
   "C"
  ],
  "facts": {
   "issue": "送审规范性文件可能超出制定权限，经办人员需提出审查意见。",
   "basis": "制定权限、正式文本与审查规则。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.sup2",
  "line": "link",
  "ownerLine": "audit",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "D"
  ],
  "size": 1,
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
   "dept": {
    "kind": "dept"
   },
   "word": {
    "kind": "word"
   },
   "money": {
    "kind": "money"
   }
  },
  "title": "审计材料出现重复列支",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清是否重复，依法形成审计与整改意见"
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
    "text": "将重复列支隐去，签无问题结论"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 8
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 2,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "审计材料出现重复列支",
    "body": "两份材料对同一期间和用途分别报支出，真实付款尚需核实。\n依据：合同、支付流水与期间明细。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清是否重复，依法形成审计与整改意见",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "将重复列支隐去，签无问题结论"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "审计材料出现重复列支",
    "body": "两份材料对同一期间和用途分别报支出，真实付款尚需核实。\n依据：合同、支付流水与期间明细。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清是否重复，依法形成审计与整改意见",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "将重复列支隐去，签无问题结论"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "审计材料出现重复列支",
    "body": "两份材料对同一期间和用途分别报支出，真实付款尚需核实。\n依据：合同、支付流水与期间明细。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清是否重复，依法形成审计与整改意见",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "将重复列支隐去，签无问题结论"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "审计材料出现重复列支",
    "body": "两份材料对同一期间和用途分别报支出，真实付款尚需核实。\n依据：合同、支付流水与期间明细。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清是否重复，依法形成审计与整改意见",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "将重复列支隐去，签无问题结论"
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
   "D"
  ],
  "facts": {
   "issue": "两份材料对同一期间和用途分别报支出，真实付款尚需核实。",
   "basis": "合同、支付流水与期间明细。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.sup3",
  "line": "link",
  "ownerLine": "superv",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "own",
  "urgency": 1,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "word": {
    "kind": "word"
   },
   "place": {
    "kind": "place"
   },
   "dept": {
    "kind": "dept"
   }
  },
  "title": "监察建议不能替其他机关决定业务",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "拟具纠正履职缺口的建议，业务结论交主责机关依法办理"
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
    "mods": {
     "overreach": true
    },
    "text": "借监察建议直接指定专业审批结果"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 8
   },
   "pass": {
    "pol": 2
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 2,
    "health": -2,
    "risk": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "监察建议不能替其他机关决定业务",
    "body": "拟发建议包含直接指定专业审批结果的条款，超出监督建议边界。\n依据：监督事实、法定职责与建议草案。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "拟具纠正履职缺口的建议，业务结论交主责机关依法办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借监察建议直接指定专业审批结果"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "监察建议不能替其他机关决定业务",
    "body": "拟发建议包含直接指定专业审批结果的条款，超出监督建议边界。\n依据：监督事实、法定职责与建议草案。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "拟具纠正履职缺口的建议，业务结论交主责机关依法办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借监察建议直接指定专业审批结果"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "监察建议不能替其他机关决定业务",
    "body": "拟发建议包含直接指定专业审批结果的条款，超出监督建议边界。\n依据：监督事实、法定职责与建议草案。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "拟具纠正履职缺口的建议，业务结论交主责机关依法办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借监察建议直接指定专业审批结果"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "监察建议不能替其他机关决定业务",
    "body": "拟发建议包含直接指定专业审批结果的条款，超出监督建议边界。\n依据：监督事实、法定职责与建议草案。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "拟具纠正履职缺口的建议，业务结论交主责机关依法办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "借监察建议直接指定专业审批结果"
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
   "C"
  ],
  "facts": {
   "issue": "拟发建议包含直接指定专业审批结果的条款，超出监督建议边界。",
   "basis": "监督事实、法定职责与建议草案。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.sup4",
  "line": "link",
  "ownerLine": "proc",
  "affair": "executive",
  "phase": 7,
  "roles": [
   "E"
  ],
  "size": 1.5,
  "cluster": "justice",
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
   "word": {
    "kind": "word"
   },
   "dept": {
    "kind": "dept"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "多机关监督后的公益起诉条件",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法核实本机关管辖及起诉条件，各机关监督互不代替"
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
    "text": "把其他机关监督结论直接当成本机关起诉证据"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 8
   },
   "pass": {
    "pol": 2
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "env": 8
    }
   },
   "great": {
    "pol": 9,
    "rep": 3,
    "health": -2,
    "pan": {
     "env": 15
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "多机关监督后的公益起诉条件",
    "body": "多机关已对有关公共利益问题履职，损害与诉前程序是否满足起诉条件仍待核。\n依据：损害证据、履职记录与诉前程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实本机关管辖及起诉条件，各机关监督互不代替",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把其他机关监督结论直接当成本机关起诉证据"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "多机关监督后的公益起诉条件",
    "body": "多机关已对有关公共利益问题履职，损害与诉前程序是否满足起诉条件仍待核。\n依据：损害证据、履职记录与诉前程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实本机关管辖及起诉条件，各机关监督互不代替",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把其他机关监督结论直接当成本机关起诉证据"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "多机关监督后的公益起诉条件",
    "body": "多机关已对有关公共利益问题履职，损害与诉前程序是否满足起诉条件仍待核。\n依据：损害证据、履职记录与诉前程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实本机关管辖及起诉条件，各机关监督互不代替",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把其他机关监督结论直接当成本机关起诉证据"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "多机关监督后的公益起诉条件",
    "body": "多机关已对有关公共利益问题履职，损害与诉前程序是否满足起诉条件仍待核。\n依据：损害证据、履职记录与诉前程序。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实本机关管辖及起诉条件，各机关监督互不代替",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把其他机关监督结论直接当成本机关起诉证据"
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
   "E"
  ],
  "facts": {
   "issue": "多机关已对有关公共利益问题履职，损害与诉前程序是否满足起诉条件仍待核。",
   "basis": "损害证据、履职记录与诉前程序。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.pet1",
  "line": "link",
  "ownerLine": "govOffice",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C"
  ],
  "size": 1,
  "cluster": "livelihood",
  "source": "people",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "person": {
    "kind": "person"
   },
   "word": {
    "kind": "word"
   },
   "place": {
    "kind": "place"
   }
  },
  "title": "重复诉求不能只记受理次数",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清重复原因，按职责转办并跟踪真实答复"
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
    "text": "删除重复反馈，把登记数当成解决数"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 8
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "health": -1
   },
   "great": {
    "pol": 8,
    "rep": 4,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "重复诉求不能只记受理次数",
    "body": "同一问题多次反馈，登记记录完整，实际转办和答复仍有缺口。\n依据：受理编号、转办记录与答复凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清重复原因，按职责转办并跟踪真实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除重复反馈，把登记数当成解决数"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "重复诉求不能只记受理次数",
    "body": "同一问题多次反馈，登记记录完整，实际转办和答复仍有缺口。\n依据：受理编号、转办记录与答复凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清重复原因，按职责转办并跟踪真实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除重复反馈，把登记数当成解决数"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "重复诉求不能只记受理次数",
    "body": "同一问题多次反馈，登记记录完整，实际转办和答复仍有缺口。\n依据：受理编号、转办记录与答复凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清重复原因，按职责转办并跟踪真实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除重复反馈，把登记数当成解决数"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "重复诉求不能只记受理次数",
    "body": "同一问题多次反馈，登记记录完整，实际转办和答复仍有缺口。\n依据：受理编号、转办记录与答复凭证。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清重复原因，按职责转办并跟踪真实答复",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除重复反馈，把登记数当成解决数"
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
   "C"
  ],
  "facts": {
   "issue": "同一问题多次反馈，登记记录完整，实际转办和答复仍有缺口。",
   "basis": "受理编号、转办记录与答复凭证。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.pet2",
  "line": "link",
  "ownerLine": "govOffice",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "D"
  ],
  "size": 1,
  "cluster": "livelihood",
  "source": "people",
  "urgency": 2,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": true
  },
  "slots": {
   "place": {
    "kind": "place"
   },
   "word": {
    "kind": "word"
   },
   "dept": {
    "kind": "dept"
   }
  },
  "title": "诉求协作中的承办责任尚未落实",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实承办责任，依法商请主责方办理并反馈实际结果"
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
    "text": "直接替专业机关作业务结论以虚假销号"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 8,
    "rep": -4
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "rep": 3,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 8
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "诉求协作中的承办责任尚未落实",
    "body": "主责机关与协作方互指对方承办，原反馈仍没有实际处理结果。\n依据：职责清单、转办函与各方回复。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实承办责任，依法商请主责方办理并反馈实际结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "直接替专业机关作业务结论以虚假销号"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "诉求协作中的承办责任尚未落实",
    "body": "主责机关与协作方互指对方承办，原反馈仍没有实际处理结果。\n依据：职责清单、转办函与各方回复。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实承办责任，依法商请主责方办理并反馈实际结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "直接替专业机关作业务结论以虚假销号"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "诉求协作中的承办责任尚未落实",
    "body": "主责机关与协作方互指对方承办，原反馈仍没有实际处理结果。\n依据：职责清单、转办函与各方回复。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实承办责任，依法商请主责方办理并反馈实际结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "直接替专业机关作业务结论以虚假销号"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "诉求协作中的承办责任尚未落实",
    "body": "主责机关与协作方互指对方承办，原反馈仍没有实际处理结果。\n依据：职责清单、转办函与各方回复。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实承办责任，依法商请主责方办理并反馈实际结果",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "直接替专业机关作业务结论以虚假销号"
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
   "D"
  ],
  "facts": {
   "issue": "主责机关与协作方互指对方承办，原反馈仍没有实际处理结果。",
   "basis": "职责清单、转办函与各方回复。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.pet3",
  "line": "link",
  "ownerLine": "govOffice",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D"
  ],
  "size": 1,
  "cluster": "livelihood",
  "source": "people",
  "urgency": 0,
  "priority": 0,
  "decay": 0,
  "flags": {
   "overreach": false,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "cnt": {
    "kind": "count"
   },
   "days": {
    "kind": "days"
   },
   "word": {
    "kind": "word"
   },
   "person": {
    "kind": "person"
   }
  },
  "title": "回访显示纸面办结与实际不同",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实真实结果，未解决的重新列入跟踪"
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
    "text": "以未接电话认定满意，维持虚假办结"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 8
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "health": -1
   },
   "great": {
    "pol": 8,
    "rep": 4,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "回访显示纸面办结与实际不同",
    "body": "原报表显示办结，抽查反馈仍未获得有效答复。\n依据：办结记录、回访与实际结果。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实真实结果，未解决的重新列入跟踪",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以未接电话认定满意，维持虚假办结"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "回访显示纸面办结与实际不同",
    "body": "原报表显示办结，抽查反馈仍未获得有效答复。\n依据：办结记录、回访与实际结果。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实真实结果，未解决的重新列入跟踪",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以未接电话认定满意，维持虚假办结"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "回访显示纸面办结与实际不同",
    "body": "原报表显示办结，抽查反馈仍未获得有效答复。\n依据：办结记录、回访与实际结果。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实真实结果，未解决的重新列入跟踪",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以未接电话认定满意，维持虚假办结"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "回访显示纸面办结与实际不同",
    "body": "原报表显示办结，抽查反馈仍未获得有效答复。\n依据：办结记录、回访与实际结果。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实真实结果，未解决的重新列入跟踪",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以未接电话认定满意，维持虚假办结"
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
   "D"
  ],
  "facts": {
   "issue": "原报表显示办结，抽查反馈仍未获得有效答复。",
   "basis": "办结记录、回访与实际结果。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.pet4",
  "line": "link",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "M"
  ],
  "size": 1,
  "cluster": "livelihood",
  "source": "own",
  "urgency": 0,
  "priority": 2,
  "decay": 2,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "cnt": {
    "kind": "count"
   },
   "word": {
    "kind": "word"
   },
   "days": {
    "kind": "days"
   },
   "dept": {
    "kind": "dept"
   }
  },
  "title": "政府协调共性诉求仍须合法路径",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "协调职责和合法支持路径，具体办理仍由有权机关负责"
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
    "mods": {
     "overreach": true
    },
    "text": "限制合法反馈，并以会议指令强定个案结论"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 8,
    "pan": {
     "pop": -8
    }
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 3,
    "health": -2,
    "pan": {
     "pop": 10
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "政府协调共性诉求仍须合法路径",
    "body": "本级政府研究重复诉求中的制度和资源障碍，个案不能由会议预定结论。\n依据：共性问题、专业意见与资源依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调职责和合法支持路径，具体办理仍由有权机关负责",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "限制合法反馈，并以会议指令强定个案结论"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "政府协调共性诉求仍须合法路径",
    "body": "本级政府研究重复诉求中的制度和资源障碍，个案不能由会议预定结论。\n依据：共性问题、专业意见与资源依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调职责和合法支持路径，具体办理仍由有权机关负责",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "限制合法反馈，并以会议指令强定个案结论"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "政府协调共性诉求仍须合法路径",
    "body": "本级政府研究重复诉求中的制度和资源障碍，个案不能由会议预定结论。\n依据：共性问题、专业意见与资源依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调职责和合法支持路径，具体办理仍由有权机关负责",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "限制合法反馈，并以会议指令强定个案结论"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "政府协调共性诉求仍须合法路径",
    "body": "本级政府研究重复诉求中的制度和资源障碍，个案不能由会议预定结论。\n依据：共性问题、专业意见与资源依据。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "协调职责和合法支持路径，具体办理仍由有权机关负责",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "限制合法反馈，并以会议指令强定个案结论"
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
   "M"
  ],
  "facts": {
   "issue": "本级政府研究重复诉求中的制度和资源障碍，个案不能由会议预定结论。",
   "basis": "共性问题、专业意见与资源依据。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.cmn1",
  "line": "link",
  "ownerLine": "org",
  "affair": "executive",
  "phase": 1,
  "roles": [
   "C"
  ],
  "size": 1,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 0,
  "priority": 1,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "person": {
    "kind": "person"
   },
   "dept": {
    "kind": "dept"
   },
   "money": {
    "kind": "money"
   }
  },
  "title": "干部考察不能隐去不利材料",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清疑点并完整拟报考察意见，决定交有权组织"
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
    "mods": {
     "overreach": true
    },
    "text": "删除不利记录，制造全部符合条件的材料"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -1,
    "risk": 10,
    "sub": -2
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "sub": 1
   },
   "great": {
    "pol": 8,
    "sub": 2,
    "risk": -2,
    "health": -1
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "干部考察不能隐去不利材料",
    "body": "拟任人选考察材料中存在尚未解释的记录，经办人需如实核验。\n依据：考察原件、任用条件与核验记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清疑点并完整拟报考察意见，决定交有权组织",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利记录，制造全部符合条件的材料"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "干部考察不能隐去不利材料",
    "body": "拟任人选考察材料中存在尚未解释的记录，经办人需如实核验。\n依据：考察原件、任用条件与核验记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清疑点并完整拟报考察意见，决定交有权组织",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利记录，制造全部符合条件的材料"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "干部考察不能隐去不利材料",
    "body": "拟任人选考察材料中存在尚未解释的记录，经办人需如实核验。\n依据：考察原件、任用条件与核验记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清疑点并完整拟报考察意见，决定交有权组织",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利记录，制造全部符合条件的材料"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "干部考察不能隐去不利材料",
    "body": "拟任人选考察材料中存在尚未解释的记录，经办人需如实核验。\n依据：考察原件、任用条件与核验记录。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清疑点并完整拟报考察意见，决定交有权组织",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删除不利记录，制造全部符合条件的材料"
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
   "C"
  ],
  "facts": {
   "issue": "拟任人选考察材料中存在尚未解释的记录，经办人需如实核验。",
   "basis": "考察原件、任用条件与核验记录。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.cmn2",
  "line": "link",
  "ownerLine": "party-lead",
  "affair": "supervisory",
  "phase": 3,
  "roles": [
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "cross",
  "urgency": 0,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "person": {
    "kind": "person"
   },
   "dept": {
    "kind": "dept"
   },
   "money": {
    "kind": "money"
   }
  },
  "title": "委员会议事中的任用意见仍有分歧",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实异议并按集体议事程序研究，未核内容如实记录"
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
    "mods": {
     "overreach": true
    },
    "text": "以个人指令替代集体议事并压下异议"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "sub": -2
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "health": -1
   },
   "great": {
    "pol": 8,
    "rep": 2,
    "sub": 2,
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "委员会议事中的任用意见仍有分歧",
    "body": "本级委员会按干部管理权限研究任用事项，资格与程序异议仍未查清。\n依据：考察意见、干部权限与议事规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实异议并按集体议事程序研究，未核内容如实记录",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以个人指令替代集体议事并压下异议"
    ],
    "source": "cross",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "委员会议事中的任用意见仍有分歧",
    "body": "本级委员会按干部管理权限研究任用事项，资格与程序异议仍未查清。\n依据：考察意见、干部权限与议事规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实异议并按集体议事程序研究，未核内容如实记录",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以个人指令替代集体议事并压下异议"
    ],
    "source": "cross",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "委员会议事中的任用意见仍有分歧",
    "body": "本级委员会按干部管理权限研究任用事项，资格与程序异议仍未查清。\n依据：考察意见、干部权限与议事规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实异议并按集体议事程序研究，未核内容如实记录",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以个人指令替代集体议事并压下异议"
    ],
    "source": "cross",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "委员会议事中的任用意见仍有分歧",
    "body": "本级委员会按干部管理权限研究任用事项，资格与程序异议仍未查清。\n依据：考察意见、干部权限与议事规则。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实异议并按集体议事程序研究，未核内容如实记录",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以个人指令替代集体议事并压下异议"
    ],
    "source": "cross",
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
   "M",
   "P"
  ],
  "facts": {
   "issue": "本级委员会按干部管理权限研究任用事项，资格与程序异议仍未查清。",
   "basis": "考察意见、干部权限与议事规则。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.cmn3",
  "line": "link",
  "ownerLine": "polaff",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "D"
  ],
  "size": 1.5,
  "cluster": "justice",
  "source": "cross",
  "urgency": 1,
  "priority": 1,
  "decay": 2,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "days": {
    "kind": "days"
   },
   "place": {
    "kind": "place"
   }
  },
  "title": "政法协作只能协调程序与保障",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核清程序和保障争点，各办案机关按法定职责独立办理"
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
    "mods": {
     "overreach": true
    },
    "text": "在协调会上直接指定案件实体结论"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "pan": {
     "pop": -6
    }
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "pan": {
     "pop": 5
    },
    "health": -1
   },
   "great": {
    "pol": 9,
    "rep": 3,
    "pan": {
     "pop": 10
    },
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "政法协作只能协调程序与保障",
    "body": "相关同系统机关就依法办理的衔接提出不同意见，协调不能预定侦诉审实体结论。\n依据：管辖、法定程序与协作意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清程序和保障争点，各办案机关按法定职责独立办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "在协调会上直接指定案件实体结论"
    ],
    "source": "cross",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "政法协作只能协调程序与保障",
    "body": "相关同系统机关就依法办理的衔接提出不同意见，协调不能预定侦诉审实体结论。\n依据：管辖、法定程序与协作意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清程序和保障争点，各办案机关按法定职责独立办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "在协调会上直接指定案件实体结论"
    ],
    "source": "cross",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "政法协作只能协调程序与保障",
    "body": "相关同系统机关就依法办理的衔接提出不同意见，协调不能预定侦诉审实体结论。\n依据：管辖、法定程序与协作意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清程序和保障争点，各办案机关按法定职责独立办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "在协调会上直接指定案件实体结论"
    ],
    "source": "cross",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "政法协作只能协调程序与保障",
    "body": "相关同系统机关就依法办理的衔接提出不同意见，协调不能预定侦诉审实体结论。\n依据：管辖、法定程序与协作意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核清程序和保障争点，各办案机关按法定职责独立办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "在协调会上直接指定案件实体结论"
    ],
    "source": "cross",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "D"
  ],
  "facts": {
   "issue": "相关同系统机关就依法办理的衔接提出不同意见，协调不能预定侦诉审实体结论。",
   "basis": "管辖、法定程序与协作意见。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.cmn4",
  "line": "link",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "M"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "cross",
  "urgency": 1,
  "priority": 2,
  "decay": 0,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {
   "place": {
    "kind": "place"
   },
   "money": {
    "kind": "money"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "重大方案提请审查与实施各有前置条件",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法履行本级集体研究和应提请审查程序，专业许可另行办理"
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
    "mods": {
     "overreach": true
    },
    "advance": true,
    "text": "先指令全面实施，再倒填审查和批准"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "pan": {
     "pop": -8,
     "gdp": 6
    }
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 4,
    "pan": {
     "gdp": 5
    },
    "health": -1
   },
   "great": {
    "pol": 8,
    "rep": 3,
    "pan": {
     "gdp": 8,
     "pop": 6
    },
    "health": -2
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "重大方案提请审查与实施各有前置条件",
    "body": "本级政府拟推进重大方案，预算、专业许可和民大审查要求尚未全部完成。\n依据：重大决策依据、预算与专业意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法履行本级集体研究和应提请审查程序，专业许可另行办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "先指令全面实施，再倒填审查和批准"
    ],
    "source": "cross",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "重大方案提请审查与实施各有前置条件",
    "body": "本级政府拟推进重大方案，预算、专业许可和民大审查要求尚未全部完成。\n依据：重大决策依据、预算与专业意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法履行本级集体研究和应提请审查程序，专业许可另行办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "先指令全面实施，再倒填审查和批准"
    ],
    "source": "cross",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "重大方案提请审查与实施各有前置条件",
    "body": "本级政府拟推进重大方案，预算、专业许可和民大审查要求尚未全部完成。\n依据：重大决策依据、预算与专业意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法履行本级集体研究和应提请审查程序，专业许可另行办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "先指令全面实施，再倒填审查和批准"
    ],
    "source": "cross",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "重大方案提请审查与实施各有前置条件",
    "body": "本级政府拟推进重大方案，预算、专业许可和民大审查要求尚未全部完成。\n依据：重大决策依据、预算与专业意见。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法履行本级集体研究和应提请审查程序，专业许可另行办理",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "先指令全面实施，再倒填审查和批准"
    ],
    "source": "cross",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
    ]
   }
  },
  "vbuild": "special",
  "vkeys": [
   "M"
  ],
  "facts": {
   "issue": "本级政府拟推进重大方案，预算、专业许可和民大审查要求尚未全部完成。",
   "basis": "重大决策依据、预算与专业意见。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
{
 "id": "drv3.C4.a",
 "line": "derive",
 "ownerLine": "dev",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "tech",
 "source": "own",
 "urgency": 1,
 "priority": 1,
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
  "money": {
   "kind": "money"
  }
 },
 "title": "{project}的资金计划因批文拖延需要重新申报",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "核清批文卡在哪个环节，按申报口径重新报送并附进度说明"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先报已具备条件的部分，其余待批文齐备再报"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {
    "overreach": 1
   },
   "text": "先开工后补手续，把批文拖延写成财政部门压件"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "{project}的立项批文久拖未下达，{money}的资金计划无法启动，财政部门来函限期重新申报，逾期额度另行安排。",
  "basis": "立项批文办理记录、资金申报口径与年度投资计划。",
  "rule": "批文权限在发展改革口径，拨付进度在财政口径；接口事项以函件往来衔接，不得以催办代替审批，不得越权安排资金。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.D4.a",
 "line": "derive",
 "ownerLine": "gov",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "agri_water",
 "source": "people",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": false,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "project": {
   "kind": "project"
  },
  "days": {
   "kind": "days"
  }
 },
 "title": "{project}拖未开工，督办通知要求限期报送计划",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "对照督办单逐项核清卡点，按时报送进度安排和责任分工"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先报已明确的部分，卡点问题另附说明请求衔接"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {},
   "text": "把进度写成已经开工，先应付这轮督办"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "{project}列入重点民生清单后久拖未动，发展改革部门下达督办通知，要求{days}内报送进度安排和责任分工。",
  "basis": "督办单、民生事项清单与前期安排记录。",
  "rule": "督办由发展改革口径发起、本口径按条线报送；报送内容以核实为准，不得以文件来回代替实际进度。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.E4.a",
 "line": "derive",
 "ownerLine": "edu",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "livelihood",
 "source": "people",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": true,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "project": {
   "kind": "project"
  }
 },
 "title": "{project}的施工许可过期，住建部门叫停待整",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "核清许可过期原因，按报建口径重新申报并安排停工期间的安全巡查"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先补齐已明确的要件，争议部分报请负责人协调"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {
    "overreach": 1
   },
   "text": "让施工队先干着，把许可过期写成住建部门未及时告知"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "{project}久拖未开工，施工许可已过有效期，住建部门函告停止施工，要求重新报建并补齐要件。",
  "basis": "施工许可、报建要件与停工通知。",
  "rule": "许可与报建在住建口径，办学与安全巡查在教育口径；停工期间看护由本口径负责，不得未报先建。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.M4.a",
 "line": "derive",
 "ownerLine": "transport",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "transport",
 "source": "own",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": false,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "money": {
   "kind": "money"
  }
 },
 "title": "农村公路配套资金未落实，{money}额度被核减排队",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "核清资金缺口和项目排序，按申报口径重新报送并附配套方案"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先报条件成熟路段，其余纳入下一年度盘子"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {},
   "text": "虚报配套资金到位，把缺口写成已安排"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "农村公路项目配套资金久未落实，财政部门来函将{money}年度额度核减调出，要求重新排队申报并说明原因。",
  "basis": "配套资金安排、项目排序与核减函件。",
  "rule": "额度分配在财政口径，项目排序申报在交通口径；重新申报按年度盘子排队，不得拆借挪用其他科目垫付。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.C5.a",
 "line": "derive",
 "ownerLine": "water",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "agri_water",
 "source": "people",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": false,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "days": {
   "kind": "days"
  }
 },
 "title": "河道治理段清障拖未完成，应急部门要求限期度汛",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "组织清障收尾，按度汛口径报送方案并留检查记录"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先完成主河道段清障，支流段列入下一批"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {},
   "text": "把清障台账写成已完成，检查组来了再临时补"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "河道治理段清障久拖未完成，汛期临近，应急管理部门按预案口径要求{days}内完成清障并报送度汛方案。",
  "basis": "治理段进度台账、度汛预案与清障要求。",
  "rule": "度汛调度在应急口径，治理段实施在水利口径；清障进度按条线报送，不得以汛期未到为由继续搁置。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.D5.a",
 "line": "derive",
 "ownerLine": "mca",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "livelihood",
 "source": "people",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": false,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "money": {
   "kind": "money"
  }
 },
 "title": "救助资金发放积压，审计调阅{money}台账",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "逐户核清滞留名单和原因，报送补发安排和时限"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先补发已核清的名单，存疑户另册说明"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {},
   "text": "把台账改成已发放，把滞留写成系统故障"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "救助资金发放积压数月，审计部门调阅{money}发放台账，要求说明滞留原因和补发安排。",
  "basis": "发放台账、滞留名单与补发安排。",
  "rule": "资金审计在审计口径，名单核定与发放在本口径；说明以台账实数为准，不得先改账再应付调阅。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.E5.a",
 "line": "derive",
 "ownerLine": "health",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "livelihood",
 "source": "own",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": false,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "money": {
   "kind": "money"
  }
 },
 "title": "基层诊疗设备采购拖延，{money}专项资金停拨",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "核清采购卡点，按绩效口径重新申报并明确到货时限"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先完成已到货部分验收，其余调整采购方式报审"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {},
   "text": "把设备写成已采购，验收材料回头再补"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "基层诊疗设备采购久拖未完成，财政部门暂停{money}专项资金拨付，要求重新申报绩效目标。",
  "basis": "采购进度、绩效目标申报与停拨通知。",
  "rule": "资金拨付与绩效评价在财政口径，采购实施在本口径；重新申报按绩效口径填报，不得挪用资金先垫其他开支。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.M5.a",
 "line": "derive",
 "ownerLine": "agri",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "agri_water",
 "source": "own",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": true,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "project": {
   "kind": "project"
  }
 },
 "title": "{project}地块未按期落地，占补指标被冻结",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "逐图斑核清落地差异，按核定口径重新报送调整方案"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先报已落地地块，未落地部分另报调整"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {
    "overreach": 1
   },
   "text": "把未落地地块写成已验收，指标核销先斩后奏"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "{project}地块久拖未按图斑落地，自然资源部门冻结相关占补指标，要求重新核定地块并报送调整方案。",
  "basis": "图斑台账、落地进度与指标核定记录。",
  "rule": "占补指标核定在自然资源口径，项目实施在本口径；调整方案按核定口径报送，不得未核先占。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.C6.a",
 "line": "derive",
 "ownerLine": "mem",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "agri_water",
 "source": "own",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": false,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "project": {
   "kind": "project"
  }
 },
 "title": "{project}久拖未建，项目被调出年度盘子",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "核清停滞原因，按申报口径重新报送并附分步实施安排"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先报应急调用部分，土建部分重新排期"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {},
   "text": "把储备库写成已建成，账面先平过去再说"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "{project}久拖未开工，发展改革部门将其调出年度投资盘子，要求说明原因并重新申报。",
  "basis": "储备库建设进度、年度投资安排与调出通知。",
  "rule": "年度盘子在发展改革口径，储备建设在本口径；重新申报附分步实施安排，不得先建后报。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
},
{
 "id": "drv3.D6.a",
 "line": "derive",
 "ownerLine": "audit",
 "affair": "executive",
 "phase": 4,
 "roles": [
  "C",
  "D",
  "E",
  "M"
 ],
 "size": 1,
 "cluster": "statistics",
 "source": "own",
 "urgency": 1,
 "priority": 1,
 "decay": 0,
 "flags": {
  "overreach": false,
  "corrupt": false,
  "frontline": false
 },
 "slots": {
  "days": {
   "kind": "days"
  }
 },
 "title": "审计整改逾期未报，考核材料被挂起待补",
 "opts": [
  {
   "act": "verify",
   "mods": {},
   "text": "逐项核清整改进度，按报送口径按时报送并附佐证"
  },
  {
   "act": "condition",
   "mods": {},
   "text": "先报已完成事项，未完成事项报请延期并说明"
  },
  {
   "act": "defer",
   "mods": {},
   "text": "带上原件和没弄清的问题，请负责人看看，手头工作继续"
  },
  {
   "act": "push",
   "mods": {},
   "text": "把整改报告写成全部完成，佐证材料后补"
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
 "vbuild": "special",
 "vkeys": [
  "C",
  "D",
  "E",
  "M"
 ],
 "facts": {
  "issue": "审计整改事项逾期未报送，组织部门将整改情况挂起待补，要求{days}内报送整改结果并说明责任。",
  "basis": "整改台账、报送时限与挂起通知。",
  "rule": "整改结果运用在组织口径，整改实施与报送在本口径；报送以核实为准，不得以报告漂亮代替实际整改。",
  "origin": "该事项由前一事件派生，沿用原办理层级。",
  "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
 },
 "genre": "source"
}
,
{
  "id": "lk.spc1",
  "line": "link",
  "ownerLine": "polaff",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "D"
  ],
  "size": 2,
  "cluster": "justice",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {},
  "title": "专项斗争部署：线索台账与协同分工",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "逐条核对线索来源与核查记录，按单位明确协同分工后部署",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先部署线索完整的整治条目，其余退回补充核查",
    "advance": false
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上台账和没核完的线索，请负责人看看，手头工作继续",
    "advance": false
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "advance": false,
    "text": "把旧案结案数写成新战果，压着未核查线索不报"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "专项斗争部署：线索台账与协同分工",
    "body": "专项斗争部署在即，线索台账只列了已办结的旧案，协同分工没有落到单位。\n依据：线索移交清单、核查记录与协同分工方案。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "逐条核对线索来源与核查记录，按单位明确协同分工后部署",
     "先部署线索完整的整治条目，其余退回补充核查",
     "带上台账和没核完的线索，请负责人看看，手头工作继续",
     "把旧案结案数写成新战果，压着未核查线索不报"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "专项斗争部署：线索台账与协同分工",
    "body": "专项斗争部署在即，线索台账只列了已办结的旧案，协同分工没有落到单位。\n依据：线索移交清单、核查记录与协同分工方案。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "逐条核对线索来源与核查记录，按单位明确协同分工后部署",
     "先部署线索完整的整治条目，其余退回补充核查",
     "带上台账和没核完的线索，请负责人看看，手头工作继续",
     "把旧案结案数写成新战果，压着未核查线索不报"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "专项斗争部署：线索台账与协同分工",
    "body": "专项斗争部署在即，线索台账只列了已办结的旧案，协同分工没有落到单位。\n依据：线索移交清单、核查记录与协同分工方案。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "逐条核对线索来源与核查记录，按单位明确协同分工后部署",
     "先部署线索完整的整治条目，其余退回补充核查",
     "带上台账和没核完的线索，请负责人看看，手头工作继续",
     "把旧案结案数写成新战果，压着未核查线索不报"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "专项斗争部署：线索台账与协同分工",
    "body": "专项斗争部署在即，线索台账只列了已办结的旧案，协同分工没有落到单位。\n依据：线索移交清单、核查记录与协同分工方案。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "逐条核对线索来源与核查记录，按单位明确协同分工后部署",
     "先部署线索完整的整治条目，其余退回补充核查",
     "带上台账和没核完的线索，请负责人看看，手头工作继续",
     "把旧案结案数写成新战果，压着未核查线索不报"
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
   "D"
  ],
  "facts": {
   "issue": "专项斗争部署在即，线索台账只列了已办结的旧案，协同分工没有落到单位。",
   "basis": "线索移交清单、核查记录与协同分工方案。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.spc2",
  "line": "link",
  "ownerLine": "pub",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "D"
  ],
  "size": 1.5,
  "cluster": "justice",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {},
  "title": "集中整治攻坚：移交协作与战果口径",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实协作分工与统计口径，按阶段安排推进整治",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先整治证据齐备事项，协作事项限期补齐",
    "advance": false
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上整治台账和没核完的事项，请负责人看看，手头工作继续",
    "advance": false
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "advance": false,
    "text": "删去协作函件，把未办结事项写成已整治"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "集中整治攻坚：移交协作与战果口径",
    "body": "集中整治清单漏掉了移交协作事项，战果统计把自查与核查混在一起。\n依据：整治台账、协作函件与阶段安排。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实协作分工与统计口径，按阶段安排推进整治",
     "先整治证据齐备事项，协作事项限期补齐",
     "带上整治台账和没核完的事项，请负责人看看，手头工作继续",
     "删去协作函件，把未办结事项写成已整治"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "集中整治攻坚：移交协作与战果口径",
    "body": "集中整治清单漏掉了移交协作事项，战果统计把自查与核查混在一起。\n依据：整治台账、协作函件与阶段安排。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实协作分工与统计口径，按阶段安排推进整治",
     "先整治证据齐备事项，协作事项限期补齐",
     "带上整治台账和没核完的事项，请负责人看看，手头工作继续",
     "删去协作函件，把未办结事项写成已整治"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "集中整治攻坚：移交协作与战果口径",
    "body": "集中整治清单漏掉了移交协作事项，战果统计把自查与核查混在一起。\n依据：整治台账、协作函件与阶段安排。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实协作分工与统计口径，按阶段安排推进整治",
     "先整治证据齐备事项，协作事项限期补齐",
     "带上整治台账和没核完的事项，请负责人看看，手头工作继续",
     "删去协作函件，把未办结事项写成已整治"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "集中整治攻坚：移交协作与战果口径",
    "body": "集中整治清单漏掉了移交协作事项，战果统计把自查与核查混在一起。\n依据：整治台账、协作函件与阶段安排。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实协作分工与统计口径，按阶段安排推进整治",
     "先整治证据齐备事项，协作事项限期补齐",
     "带上整治台账和没核完的事项，请负责人看看，手头工作继续",
     "删去协作函件，把未办结事项写成已整治"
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
   "D"
  ],
  "facts": {
   "issue": "集中整治清单漏掉了移交协作事项，战果统计把自查与核查混在一起。",
   "basis": "整治台账、协作函件与阶段安排。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.spc3",
  "line": "link",
  "ownerLine": "proc",
  "affair": "executive",
  "phase": 7,
  "roles": [
   "E"
  ],
  "size": 1.5,
  "cluster": "justice",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {},
  "title": "专项斗争移送把关：证据与口径审查",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "依法核实证据与统计口径，符合与不符合条件的分别处理",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先审查已经查清的部分，疑点材料退回补正",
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
     "overreach": true
    },
    "advance": false,
    "text": "以通报口径代替证据审查，把存疑战果写入移送材料"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "专项斗争移送把关：证据与口径审查",
    "body": "移送材料存在口径不一，个别战果缺少原始案卷支撑。\n依据：原始案卷、核查记录与统计口径。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实证据与统计口径，符合与不符合条件的分别处理",
     "先审查已经查清的部分，疑点材料退回补正",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以通报口径代替证据审查，把存疑战果写入移送材料"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "专项斗争移送把关：证据与口径审查",
    "body": "移送材料存在口径不一，个别战果缺少原始案卷支撑。\n依据：原始案卷、核查记录与统计口径。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实证据与统计口径，符合与不符合条件的分别处理",
     "先审查已经查清的部分，疑点材料退回补正",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以通报口径代替证据审查，把存疑战果写入移送材料"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "专项斗争移送把关：证据与口径审查",
    "body": "移送材料存在口径不一，个别战果缺少原始案卷支撑。\n依据：原始案卷、核查记录与统计口径。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实证据与统计口径，符合与不符合条件的分别处理",
     "先审查已经查清的部分，疑点材料退回补正",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以通报口径代替证据审查，把存疑战果写入移送材料"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "专项斗争移送把关：证据与口径审查",
    "body": "移送材料存在口径不一，个别战果缺少原始案卷支撑。\n依据：原始案卷、核查记录与统计口径。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "依法核实证据与统计口径，符合与不符合条件的分别处理",
     "先审查已经查清的部分，疑点材料退回补正",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "以通报口径代替证据审查，把存疑战果写入移送材料"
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
   "E"
  ],
  "facts": {
   "issue": "移送材料存在口径不一，个别战果缺少原始案卷支撑。",
   "basis": "原始案卷、核查记录与统计口径。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.spc4",
  "line": "link",
  "ownerLine": "court",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "M"
  ],
  "size": 1.5,
  "cluster": "justice",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {},
  "title": "专项斗争案件审理：事实认定与舆论压力",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按卷宗与庭审记录独立认定事实，依法量刑",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先审理事实清楚部分，疑难问题提交审判委员会",
    "advance": false
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上卷宗和疑难问题，请负责人看看，审限内继续",
    "advance": false
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "advance": false,
    "text": "迎合舆论加重量刑，删去有利被告的情节认定"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "专项斗争案件审理：事实认定与舆论压力",
    "body": "专项斗争案件社会关注度高，事实认定与舆论期待存在落差。\n依据：卷宗、庭审记录与量刑规范。\n边界：案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按卷宗与庭审记录独立认定事实，依法量刑",
     "先审理事实清楚部分，疑难问题提交审判委员会",
     "带上卷宗和疑难问题，请负责人看看，审限内继续",
     "迎合舆论加重量刑，删去有利被告的情节认定"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "专项斗争案件审理：事实认定与舆论压力",
    "body": "专项斗争案件社会关注度高，事实认定与舆论期待存在落差。\n依据：卷宗、庭审记录与量刑规范。\n边界：案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按卷宗与庭审记录独立认定事实，依法量刑",
     "先审理事实清楚部分，疑难问题提交审判委员会",
     "带上卷宗和疑难问题，请负责人看看，审限内继续",
     "迎合舆论加重量刑，删去有利被告的情节认定"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "专项斗争案件审理：事实认定与舆论压力",
    "body": "专项斗争案件社会关注度高，事实认定与舆论期待存在落差。\n依据：卷宗、庭审记录与量刑规范。\n边界：案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按卷宗与庭审记录独立认定事实，依法量刑",
     "先审理事实清楚部分，疑难问题提交审判委员会",
     "带上卷宗和疑难问题，请负责人看看，审限内继续",
     "迎合舆论加重量刑，删去有利被告的情节认定"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "专项斗争案件审理：事实认定与舆论压力",
    "body": "专项斗争案件社会关注度高，事实认定与舆论期待存在落差。\n依据：卷宗、庭审记录与量刑规范。\n边界：案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按卷宗与庭审记录独立认定事实，依法量刑",
     "先审理事实清楚部分，疑难问题提交审判委员会",
     "带上卷宗和疑难问题，请负责人看看，审限内继续",
     "迎合舆论加重量刑，删去有利被告的情节认定"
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
   "M"
  ],
  "facts": {
   "issue": "专项斗争案件社会关注度高，事实认定与舆论期待存在落差。",
   "basis": "卷宗、庭审记录与量刑规范。",
   "rule": "案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.insp1",
  "line": "link",
  "ownerLine": "superv",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "D"
  ],
  "size": 2,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {},
  "title": "巡察进驻准备：调阅清单与材料口径",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对保存权限，按清单移交或出具书面说明",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先移交保存完整的材料，缺失项书面说明",
    "advance": false
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上清单和没核完的目录，请负责人看看，手头工作继续",
    "advance": false
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "advance": false,
    "text": "把缺失材料写成已移交，补造目录应付调阅"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "巡察进驻准备：调阅清单与材料口径",
    "body": "巡察进驻在即，调阅清单里有材料不在本机关保存。\n依据：调阅清单、档案目录与借阅登记。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核对保存权限，按清单移交或出具书面说明",
     "先移交保存完整的材料，缺失项书面说明",
     "带上清单和没核完的目录，请负责人看看，手头工作继续",
     "把缺失材料写成已移交，补造目录应付调阅"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "巡察进驻准备：调阅清单与材料口径",
    "body": "巡察进驻在即，调阅清单里有材料不在本机关保存。\n依据：调阅清单、档案目录与借阅登记。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核对保存权限，按清单移交或出具书面说明",
     "先移交保存完整的材料，缺失项书面说明",
     "带上清单和没核完的目录，请负责人看看，手头工作继续",
     "把缺失材料写成已移交，补造目录应付调阅"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "巡察进驻准备：调阅清单与材料口径",
    "body": "巡察进驻在即，调阅清单里有材料不在本机关保存。\n依据：调阅清单、档案目录与借阅登记。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核对保存权限，按清单移交或出具书面说明",
     "先移交保存完整的材料，缺失项书面说明",
     "带上清单和没核完的目录，请负责人看看，手头工作继续",
     "把缺失材料写成已移交，补造目录应付调阅"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "巡察进驻准备：调阅清单与材料口径",
    "body": "巡察进驻在即，调阅清单里有材料不在本机关保存。\n依据：调阅清单、档案目录与借阅登记。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核对保存权限，按清单移交或出具书面说明",
     "先移交保存完整的材料，缺失项书面说明",
     "带上清单和没核完的目录，请负责人看看，手头工作继续",
     "把缺失材料写成已移交，补造目录应付调阅"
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
   "D"
  ],
  "facts": {
   "issue": "巡察进驻在即，调阅清单里有材料不在本机关保存。",
   "basis": "调阅清单、档案目录与借阅登记。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.insp2",
  "line": "link",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 4,
  "roles": [
   "M"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {},
  "title": "巡察情况说明：原始记录与汇报口径",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按原始记录更正说明并经手人确认后报送",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先说明已核实部分，疑点记录单独标注",
    "advance": false
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上原始记录和没核完的疑点，请负责人看看，手头工作继续",
    "advance": false
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "advance": false,
    "text": "按汇报需要改写记录，隐去与说明不一致处"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "巡察情况说明：原始记录与汇报口径",
    "body": "巡察组指出情况说明与原始记录口径不一，整改要求已经下达。\n依据：原始记录、经办说明与签批痕迹。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "按原始记录更正说明并经手人确认后报送",
     "先说明已核实部分，疑点记录单独标注",
     "带上原始记录和没核完的疑点，请负责人看看，手头工作继续",
     "按汇报需要改写记录，隐去与说明不一致处"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "巡察情况说明：原始记录与汇报口径",
    "body": "巡察组指出情况说明与原始记录口径不一，整改要求已经下达。\n依据：原始记录、经办说明与签批痕迹。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "按原始记录更正说明并经手人确认后报送",
     "先说明已核实部分，疑点记录单独标注",
     "带上原始记录和没核完的疑点，请负责人看看，手头工作继续",
     "按汇报需要改写记录，隐去与说明不一致处"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "巡察情况说明：原始记录与汇报口径",
    "body": "巡察组指出情况说明与原始记录口径不一，整改要求已经下达。\n依据：原始记录、经办说明与签批痕迹。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "按原始记录更正说明并经手人确认后报送",
     "先说明已核实部分，疑点记录单独标注",
     "带上原始记录和没核完的疑点，请负责人看看，手头工作继续",
     "按汇报需要改写记录，隐去与说明不一致处"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "巡察情况说明：原始记录与汇报口径",
    "body": "巡察组指出情况说明与原始记录口径不一，整改要求已经下达。\n依据：原始记录、经办说明与签批痕迹。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "按原始记录更正说明并经手人确认后报送",
     "先说明已核实部分，疑点记录单独标注",
     "带上原始记录和没核完的疑点，请负责人看看，手头工作继续",
     "按汇报需要改写记录，隐去与说明不一致处"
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
   "M"
  ],
  "facts": {
   "issue": "巡察组指出情况说明与原始记录口径不一，整改要求已经下达。",
   "basis": "原始记录、经办说明与签批痕迹。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.insp3",
  "line": "link",
  "ownerLine": "org",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {},
  "title": "巡察整改销号：佐证与台账核对",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "逐项核对佐证后按实际进度销号",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先销号佐证完整事项，其余保留整改",
    "advance": false
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上台账和没核完的佐证，请负责人看看，手头工作继续",
    "advance": false
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "advance": false,
    "text": "复制模板佐证，把未整改事项全部销号"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "巡察整改销号：佐证与台账核对",
    "body": "整改台账把正在推进的事项写成已完成，销号申请已经报来。\n依据：整改通知、佐证材料与销号申请。\n边界：整改结果运用在组织口径，报送以核实为准，不得以报告漂亮代替实际整改。",
    "actions": [
     "逐项核对佐证后按实际进度销号",
     "先销号佐证完整事项，其余保留整改",
     "带上台账和没核完的佐证，请负责人看看，手头工作继续",
     "复制模板佐证，把未整改事项全部销号"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "巡察整改销号：佐证与台账核对",
    "body": "整改台账把正在推进的事项写成已完成，销号申请已经报来。\n依据：整改通知、佐证材料与销号申请。\n边界：整改结果运用在组织口径，报送以核实为准，不得以报告漂亮代替实际整改。",
    "actions": [
     "逐项核对佐证后按实际进度销号",
     "先销号佐证完整事项，其余保留整改",
     "带上台账和没核完的佐证，请负责人看看，手头工作继续",
     "复制模板佐证，把未整改事项全部销号"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "巡察整改销号：佐证与台账核对",
    "body": "整改台账把正在推进的事项写成已完成，销号申请已经报来。\n依据：整改通知、佐证材料与销号申请。\n边界：整改结果运用在组织口径，报送以核实为准，不得以报告漂亮代替实际整改。",
    "actions": [
     "逐项核对佐证后按实际进度销号",
     "先销号佐证完整事项，其余保留整改",
     "带上台账和没核完的佐证，请负责人看看，手头工作继续",
     "复制模板佐证，把未整改事项全部销号"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "巡察整改销号：佐证与台账核对",
    "body": "整改台账把正在推进的事项写成已完成，销号申请已经报来。\n依据：整改通知、佐证材料与销号申请。\n边界：整改结果运用在组织口径，报送以核实为准，不得以报告漂亮代替实际整改。",
    "actions": [
     "逐项核对佐证后按实际进度销号",
     "先销号佐证完整事项，其余保留整改",
     "带上台账和没核完的佐证，请负责人看看，手头工作继续",
     "复制模板佐证，把未整改事项全部销号"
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
   "C"
  ],
  "facts": {
   "issue": "整改台账把正在推进的事项写成已完成，销号申请已经报来。",
   "basis": "整改通知、佐证材料与销号申请。",
   "rule": "整改结果运用在组织口径，报送以核实为准，不得以报告漂亮代替实际整改。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 },
 {
  "id": "lk.insp4",
  "line": "link",
  "ownerLine": "superv",
  "affair": "executive",
  "phase": 6,
  "roles": [
   "D"
  ],
  "size": 1.5,
  "cluster": "office_affairs",
  "source": "bureau",
  "urgency": 0,
  "priority": 0,
  "decay": 1,
  "flags": {
   "overreach": true,
   "corrupt": false,
   "frontline": false
  },
  "slots": {},
  "title": "巡察回访评估：措施落地与销号复核",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实未落地原因并重新明确责任后评估",
    "advance": false
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先巩固已落地措施，未落地项重新排期",
    "advance": false
   },
   {
    "act": "defer",
    "mods": {},
    "text": "带上回访记录和没核完的措施，请负责人看看，手头工作继续",
    "advance": false
   },
   {
    "act": "push",
    "mods": {
     "overreach": true
    },
    "advance": false,
    "text": "把回访记录改成满意评价，注销未落地事项"
   }
  ],
  "bandGate": [
   "county",
   "city",
   "province",
   "central"
  ],
  "chainDelta": {
   "poor": {
    "pol": -2,
    "risk": 12,
    "rep": -3
   },
   "pass": {
    "pol": 1
   },
   "good": {
    "pol": 5,
    "health": -1,
    "pan": {
     "pop": 6
    }
   },
   "great": {
    "pol": 10,
    "rep": 4,
    "health": -2,
    "pan": {
     "pop": 12
    }
   }
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "巡察回访评估：措施落地与销号复核",
    "body": "回访发现部分整改措施没有落地，销号台账与实际进度对不上。\n依据：回访记录、措施清单与责任分工。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实未落地原因并重新明确责任后评估",
     "先巩固已落地措施，未落地项重新排期",
     "带上回访记录和没核完的措施，请负责人看看，手头工作继续",
     "把回访记录改成满意评价，注销未落地事项"
    ],
    "source": "bureau",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "巡察回访评估：措施落地与销号复核",
    "body": "回访发现部分整改措施没有落地，销号台账与实际进度对不上。\n依据：回访记录、措施清单与责任分工。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实未落地原因并重新明确责任后评估",
     "先巩固已落地措施，未落地项重新排期",
     "带上回访记录和没核完的措施，请负责人看看，手头工作继续",
     "把回访记录改成满意评价，注销未落地事项"
    ],
    "source": "bureau",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "巡察回访评估：措施落地与销号复核",
    "body": "回访发现部分整改措施没有落地，销号台账与实际进度对不上。\n依据：回访记录、措施清单与责任分工。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实未落地原因并重新明确责任后评估",
     "先巩固已落地措施，未落地项重新排期",
     "带上回访记录和没核完的措施，请负责人看看，手头工作继续",
     "把回访记录改成满意评价，注销未落地事项"
    ],
    "source": "bureau",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "巡察回访评估：措施落地与销号复核",
    "body": "回访发现部分整改措施没有落地，销号台账与实际进度对不上。\n依据：回访记录、措施清单与责任分工。\n边界：按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
    "actions": [
     "核实未落地原因并重新明确责任后评估",
     "先巩固已落地措施，未落地项重新排期",
     "带上回访记录和没核完的措施，请负责人看看，手头工作继续",
     "把回访记录改成满意评价，注销未落地事项"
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
   "D"
  ],
  "facts": {
   "issue": "回访发现部分整改措施没有落地，销号台账与实际进度对不上。",
   "basis": "回访记录、措施清单与责任分工。",
   "rule": "按本级职责和法定管辖办理；协作商请同级，重大决定按程序。",
   "origin": "该事项由前一事件派生，沿用原办理层级。",
   "stake": "处置结果回写原事件档案；越权办理，原层级机关纠正。"
  },
  "genre": "source"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
