/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["project-card"] =
[
 {
  "id": "project.reserve.county",
  "title": "应急储备轮换工程：检修仓容与轮换时间相撞",
  "bandScenes": {
   "county": {
    "title": "应急储备轮换工程：检修仓容与轮换时间相撞",
    "body": "本机关拟实施应急储备轮换工程，检修仓容与轮换时间相撞。需要核对仓容实测、检修计划和出入库合同。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "扣除不可用仓容，核定临时存储与合法资金后批准轮换范围",
     "仅批准仓容与资金已核实的批次，其余待检修复验",
     "保留仓容实测、检修计划和出入库合同和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把在修仓容计作可用，按全部轮换批准"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "扣除不可用仓容，核定临时存储与合法资金后批准轮换范围",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "reserve",
     "name": "应急储备轮换工程",
     "cluster": "commerce_soe",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "仅批准仓容与资金已核实的批次，其余待检修复验",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "reserve",
     "name": "应急储备轮换工程",
     "cluster": "commerce_soe",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留仓容实测、检修计划和出入库合同和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把在修仓容计作可用，按全部轮换批准",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "reserve",
  "coreKey": "project.reserve",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "crossLine": true,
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
   "issue": "本机关拟实施应急储备轮换工程，检修仓容与轮换时间相撞。需要核对仓容实测、检修计划和出入库合同。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.reserve.city",
  "title": "市域储备仓网改造：检修仓容与轮换时间相撞",
  "bandScenes": {
   "city": {
    "title": "市域储备仓网改造：检修仓容与轮换时间相撞",
    "body": "本机关拟实施市域储备仓网改造，检修仓容与轮换时间相撞。需要核对仓容实测、检修计划和出入库合同。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "扣除不可用仓容，核定临时存储与合法资金后批准轮换范围",
     "仅批准仓容与资金已核实的批次，其余待检修复验",
     "保留仓容实测、检修计划和出入库合同和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把在修仓容计作可用，按全部轮换批准"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "扣除不可用仓容，核定临时存储与合法资金后批准轮换范围",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "reserve",
     "name": "市域储备仓网改造",
     "cluster": "commerce_soe",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "仅批准仓容与资金已核实的批次，其余待检修复验",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "reserve",
     "name": "市域储备仓网改造",
     "cluster": "commerce_soe",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留仓容实测、检修计划和出入库合同和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把在修仓容计作可用，按全部轮换批准",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "reserve",
  "coreKey": "project.reserve",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "crossLine": true,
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
   "issue": "本机关拟实施市域储备仓网改造，检修仓容与轮换时间相撞。需要核对仓容实测、检修计划和出入库合同。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.reserve.province",
  "title": "省级储备联动计划：检修仓容与轮换时间相撞",
  "bandScenes": {
   "province": {
    "title": "省级储备联动计划：检修仓容与轮换时间相撞",
    "body": "本机关拟实施省级储备联动计划，检修仓容与轮换时间相撞。需要核对仓容实测、检修计划和出入库合同。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "扣除不可用仓容，核定临时存储与合法资金后批准轮换范围",
     "仅批准仓容与资金已核实的批次，其余待检修复验",
     "保留仓容实测、检修计划和出入库合同和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把在修仓容计作可用，按全部轮换批准"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "扣除不可用仓容，核定临时存储与合法资金后批准轮换范围",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "reserve",
     "name": "省级储备联动计划",
     "cluster": "commerce_soe",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "仅批准仓容与资金已核实的批次，其余待检修复验",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "reserve",
     "name": "省级储备联动计划",
     "cluster": "commerce_soe",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留仓容实测、检修计划和出入库合同和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把在修仓容计作可用，按全部轮换批准",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "reserve",
  "coreKey": "project.reserve",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "crossLine": true,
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
   "issue": "本机关拟实施省级储备联动计划，检修仓容与轮换时间相撞。需要核对仓容实测、检修计划和出入库合同。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.reserve.central",
  "title": "国家储备跨省轮换试点：检修仓容与轮换时间相撞",
  "bandScenes": {
   "central": {
    "title": "国家储备跨省轮换试点：检修仓容与轮换时间相撞",
    "body": "本机关拟实施国家储备跨省轮换试点，检修仓容与轮换时间相撞。需要核对仓容实测、检修计划和出入库合同。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "扣除不可用仓容，核定临时存储与合法资金后批准轮换范围",
     "仅批准仓容与资金已核实的批次，其余待检修复验",
     "保留仓容实测、检修计划和出入库合同和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把在修仓容计作可用，按全部轮换批准"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "扣除不可用仓容，核定临时存储与合法资金后批准轮换范围",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "reserve",
     "name": "国家储备跨省轮换试点",
     "cluster": "commerce_soe",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "仅批准仓容与资金已核实的批次，其余待检修复验",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "reserve",
     "name": "国家储备跨省轮换试点",
     "cluster": "commerce_soe",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留仓容实测、检修计划和出入库合同和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把在修仓容计作可用，按全部轮换批准",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "reserve",
  "coreKey": "project.reserve",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "crossLine": true,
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
   "issue": "本机关拟实施国家储备跨省轮换试点，检修仓容与轮换时间相撞。需要核对仓容实测、检修计划和出入库合同。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.industry.county",
  "title": "产业公共服务平台：平台需求与设备采购表不匹配",
  "bandScenes": {
   "county": {
    "title": "产业公共服务平台：平台需求与设备采购表不匹配",
    "body": "本机关拟实施产业公共服务平台，平台需求与设备采购表不匹配。需要核对企业预约、设备利用测算和预算依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无需求设备，核定开放服务及资金条件后批准",
     "批准有持续需求的独立服务模块，其他设备暂缓",
     "保留企业预约、设备利用测算和预算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按供应商整包清单批准，隐去无需求设备"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "剔除无需求设备，核定开放服务及资金条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "industry",
     "name": "产业公共服务平台",
     "cluster": "commerce_soe",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准有持续需求的独立服务模块，其他设备暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "industry",
     "name": "产业公共服务平台",
     "cluster": "commerce_soe",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留企业预约、设备利用测算和预算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按供应商整包清单批准，隐去无需求设备",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "industry",
  "coreKey": "project.industry",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "crossLine": true,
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
   "issue": "本机关拟实施产业公共服务平台，平台需求与设备采购表不匹配。需要核对企业预约、设备利用测算和预算依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.industry.city",
  "title": "市域产业协同平台：平台需求与设备采购表不匹配",
  "bandScenes": {
   "city": {
    "title": "市域产业协同平台：平台需求与设备采购表不匹配",
    "body": "本机关拟实施市域产业协同平台，平台需求与设备采购表不匹配。需要核对企业预约、设备利用测算和预算依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无需求设备，核定开放服务及资金条件后批准",
     "批准有持续需求的独立服务模块，其他设备暂缓",
     "保留企业预约、设备利用测算和预算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按供应商整包清单批准，隐去无需求设备"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "剔除无需求设备，核定开放服务及资金条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "industry",
     "name": "市域产业协同平台",
     "cluster": "commerce_soe",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准有持续需求的独立服务模块，其他设备暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "industry",
     "name": "市域产业协同平台",
     "cluster": "commerce_soe",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留企业预约、设备利用测算和预算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按供应商整包清单批准，隐去无需求设备",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "industry",
  "coreKey": "project.industry",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "crossLine": true,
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
   "issue": "本机关拟实施市域产业协同平台，平台需求与设备采购表不匹配。需要核对企业预约、设备利用测算和预算依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.industry.province",
  "title": "省级产业中试支持计划：平台需求与设备采购表不匹配",
  "bandScenes": {
   "province": {
    "title": "省级产业中试支持计划：平台需求与设备采购表不匹配",
    "body": "本机关拟实施省级产业中试支持计划，平台需求与设备采购表不匹配。需要核对企业预约、设备利用测算和预算依据。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无需求设备，核定开放服务及资金条件后批准",
     "批准有持续需求的独立服务模块，其他设备暂缓",
     "保留企业预约、设备利用测算和预算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按供应商整包清单批准，隐去无需求设备"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "剔除无需求设备，核定开放服务及资金条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "industry",
     "name": "省级产业中试支持计划",
     "cluster": "commerce_soe",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准有持续需求的独立服务模块，其他设备暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "industry",
     "name": "省级产业中试支持计划",
     "cluster": "commerce_soe",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留企业预约、设备利用测算和预算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按供应商整包清单批准，隐去无需求设备",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "industry",
  "coreKey": "project.industry",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "crossLine": true,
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
   "issue": "本机关拟实施省级产业中试支持计划，平台需求与设备采购表不匹配。需要核对企业预约、设备利用测算和预算依据。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.industry.central",
  "title": "跨省产业中试协作试点：平台需求与设备采购表不匹配",
  "bandScenes": {
   "central": {
    "title": "跨省产业中试协作试点：平台需求与设备采购表不匹配",
    "body": "本机关拟实施跨省产业中试协作试点，平台需求与设备采购表不匹配。需要核对企业预约、设备利用测算和预算依据。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无需求设备，核定开放服务及资金条件后批准",
     "批准有持续需求的独立服务模块，其他设备暂缓",
     "保留企业预约、设备利用测算和预算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按供应商整包清单批准，隐去无需求设备"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "剔除无需求设备，核定开放服务及资金条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "industry",
     "name": "跨省产业中试协作试点",
     "cluster": "commerce_soe",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准有持续需求的独立服务模块，其他设备暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "industry",
     "name": "跨省产业中试协作试点",
     "cluster": "commerce_soe",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留企业预约、设备利用测算和预算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按供应商整包清单批准，隐去无需求设备",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "industry",
  "coreKey": "project.industry",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省产业中试协作试点，平台需求与设备采购表不匹配。需要核对企业预约、设备利用测算和预算依据。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.access.county",
  "title": "公共服务无障碍改造：改造清单只列入口，没有完整服务动线",
  "bandScenes": {
   "county": {
    "title": "公共服务无障碍改造：改造清单只列入口，没有完整服务动线",
    "body": "本机关拟实施公共服务无障碍改造，改造清单只列入口，没有完整服务动线。需要核对现场测量、使用者试走和预算审查。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定取号、交件、通行全过程及资金后批准改造",
     "批准可独立形成完整动线的部分，其他点位另审",
     "保留现场测量、使用者试走和预算审查和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按标志数量批准，省略不可达的办理环节"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定取号、交件、通行全过程及资金后批准改造",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "access",
     "name": "公共服务无障碍改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准可独立形成完整动线的部分，其他点位另审",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "access",
     "name": "公共服务无障碍改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留现场测量、使用者试走和预算审查和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按标志数量批准，省略不可达的办理环节",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "access",
  "coreKey": "project.access",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "issue": "本机关拟实施公共服务无障碍改造，改造清单只列入口，没有完整服务动线。需要核对现场测量、使用者试走和预算审查。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.access.city",
  "title": "市域公共服务通达工程：改造清单只列入口，没有完整服务动线",
  "bandScenes": {
   "city": {
    "title": "市域公共服务通达工程：改造清单只列入口，没有完整服务动线",
    "body": "本机关拟实施市域公共服务通达工程，改造清单只列入口，没有完整服务动线。需要核对现场测量、使用者试走和预算审查。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定取号、交件、通行全过程及资金后批准改造",
     "批准可独立形成完整动线的部分，其他点位另审",
     "保留现场测量、使用者试走和预算审查和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按标志数量批准，省略不可达的办理环节"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定取号、交件、通行全过程及资金后批准改造",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "access",
     "name": "市域公共服务通达工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准可独立形成完整动线的部分，其他点位另审",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "access",
     "name": "市域公共服务通达工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留现场测量、使用者试走和预算审查和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按标志数量批准，省略不可达的办理环节",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "access",
  "coreKey": "project.access",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "issue": "本机关拟实施市域公共服务通达工程，改造清单只列入口，没有完整服务动线。需要核对现场测量、使用者试走和预算审查。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.access.province",
  "title": "省级无障碍服务提升计划：改造清单只列入口，没有完整服务动线",
  "bandScenes": {
   "province": {
    "title": "省级无障碍服务提升计划：改造清单只列入口，没有完整服务动线",
    "body": "本机关拟实施省级无障碍服务提升计划，改造清单只列入口，没有完整服务动线。需要核对现场测量、使用者试走和预算审查。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定取号、交件、通行全过程及资金后批准改造",
     "批准可独立形成完整动线的部分，其他点位另审",
     "保留现场测量、使用者试走和预算审查和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按标志数量批准，省略不可达的办理环节"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定取号、交件、通行全过程及资金后批准改造",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "access",
     "name": "省级无障碍服务提升计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准可独立形成完整动线的部分，其他点位另审",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "access",
     "name": "省级无障碍服务提升计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留现场测量、使用者试走和预算审查和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按标志数量批准，省略不可达的办理环节",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "access",
  "coreKey": "project.access",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "issue": "本机关拟实施省级无障碍服务提升计划，改造清单只列入口，没有完整服务动线。需要核对现场测量、使用者试走和预算审查。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.access.central",
  "title": "全国公共服务无障碍示范计划：改造清单只列入口，没有完整服务动线",
  "bandScenes": {
   "central": {
    "title": "全国公共服务无障碍示范计划：改造清单只列入口，没有完整服务动线",
    "body": "本机关拟实施全国公共服务无障碍示范计划，改造清单只列入口，没有完整服务动线。需要核对现场测量、使用者试走和预算审查。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定取号、交件、通行全过程及资金后批准改造",
     "批准可独立形成完整动线的部分，其他点位另审",
     "保留现场测量、使用者试走和预算审查和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按标志数量批准，省略不可达的办理环节"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定取号、交件、通行全过程及资金后批准改造",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "access",
     "name": "全国公共服务无障碍示范计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准可独立形成完整动线的部分，其他点位另审",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "access",
     "name": "全国公共服务无障碍示范计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留现场测量、使用者试走和预算审查和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按标志数量批准，省略不可达的办理环节",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "access",
  "coreKey": "project.access",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "issue": "本机关拟实施全国公共服务无障碍示范计划，改造清单只列入口，没有完整服务动线。需要核对现场测量、使用者试走和预算审查。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.backup.county",
  "title": "应急信息备援改造：系统采购没有覆盖断网报送",
  "bandScenes": {
   "county": {
    "title": "应急信息备援改造：系统采购没有覆盖断网报送",
    "body": "本机关拟实施应急信息备援改造，系统采购没有覆盖断网报送。需要核对断网测试、报送责任和采购边界。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定人工备援与技术接口，资金合法后批准实施",
     "批准关键信息链路，非紧急接口另行复核",
     "保留断网测试、报送责任和采购边界和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按在线演示批准，略去断网场景"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定人工备援与技术接口，资金合法后批准实施",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "backup",
     "name": "应急信息备援改造",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准关键信息链路，非紧急接口另行复核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "backup",
     "name": "应急信息备援改造",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留断网测试、报送责任和采购边界和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按在线演示批准，略去断网场景",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "backup",
  "coreKey": "project.backup",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "issue": "本机关拟实施应急信息备援改造，系统采购没有覆盖断网报送。需要核对断网测试、报送责任和采购边界。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.backup.city",
  "title": "市域应急信息联通工程：系统采购没有覆盖断网报送",
  "bandScenes": {
   "city": {
    "title": "市域应急信息联通工程：系统采购没有覆盖断网报送",
    "body": "本机关拟实施市域应急信息联通工程，系统采购没有覆盖断网报送。需要核对断网测试、报送责任和采购边界。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定人工备援与技术接口，资金合法后批准实施",
     "批准关键信息链路，非紧急接口另行复核",
     "保留断网测试、报送责任和采购边界和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按在线演示批准，略去断网场景"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定人工备援与技术接口，资金合法后批准实施",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "backup",
     "name": "市域应急信息联通工程",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准关键信息链路，非紧急接口另行复核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "backup",
     "name": "市域应急信息联通工程",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留断网测试、报送责任和采购边界和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按在线演示批准，略去断网场景",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "backup",
  "coreKey": "project.backup",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "issue": "本机关拟实施市域应急信息联通工程，系统采购没有覆盖断网报送。需要核对断网测试、报送责任和采购边界。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.backup.province",
  "title": "省域应急信息协同计划：系统采购没有覆盖断网报送",
  "bandScenes": {
   "province": {
    "title": "省域应急信息协同计划：系统采购没有覆盖断网报送",
    "body": "本机关拟实施省域应急信息协同计划，系统采购没有覆盖断网报送。需要核对断网测试、报送责任和采购边界。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定人工备援与技术接口，资金合法后批准实施",
     "批准关键信息链路，非紧急接口另行复核",
     "保留断网测试、报送责任和采购边界和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按在线演示批准，略去断网场景"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定人工备援与技术接口，资金合法后批准实施",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "backup",
     "name": "省域应急信息协同计划",
     "cluster": "office_affairs",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准关键信息链路，非紧急接口另行复核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "backup",
     "name": "省域应急信息协同计划",
     "cluster": "office_affairs",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留断网测试、报送责任和采购边界和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按在线演示批准，略去断网场景",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "backup",
  "coreKey": "project.backup",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "issue": "本机关拟实施省域应急信息协同计划，系统采购没有覆盖断网报送。需要核对断网测试、报送责任和采购边界。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.backup.central",
  "title": "跨省应急信息备援试点：系统采购没有覆盖断网报送",
  "bandScenes": {
   "central": {
    "title": "跨省应急信息备援试点：系统采购没有覆盖断网报送",
    "body": "本机关拟实施跨省应急信息备援试点，系统采购没有覆盖断网报送。需要核对断网测试、报送责任和采购边界。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定人工备援与技术接口，资金合法后批准实施",
     "批准关键信息链路，非紧急接口另行复核",
     "保留断网测试、报送责任和采购边界和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按在线演示批准，略去断网场景"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定人工备援与技术接口，资金合法后批准实施",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "backup",
     "name": "跨省应急信息备援试点",
     "cluster": "office_affairs",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准关键信息链路，非紧急接口另行复核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "backup",
     "name": "跨省应急信息备援试点",
     "cluster": "office_affairs",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留断网测试、报送责任和采购边界和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按在线演示批准，略去断网场景",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "backup",
  "coreKey": "project.backup",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省应急信息备援试点，系统采购没有覆盖断网报送。需要核对断网测试、报送责任和采购边界。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.school.county",
  "title": "薄弱学校教学改造：设备投入挤占了师资培训费用",
  "bandScenes": {
   "county": {
    "title": "薄弱学校教学改造：设备投入挤占了师资培训费用",
    "body": "本机关拟实施薄弱学校教学改造，设备投入挤占了师资培训费用。需要核对教学需求、师资安排和预算结构。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定设备与培训完整成本，手续齐备后批准",
     "批准具备教师与维护保障的课程模块，其余暂缓",
     "保留教学需求、师资安排和预算结构和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "只保采购金额，把培训费用记成已落实"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定设备与培训完整成本，手续齐备后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "school",
     "name": "薄弱学校教学改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准具备教师与维护保障的课程模块，其余暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "school",
     "name": "薄弱学校教学改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留教学需求、师资安排和预算结构和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "只保采购金额，把培训费用记成已落实",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "school",
  "coreKey": "project.school",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "crossLine": true,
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
   "issue": "本机关拟实施薄弱学校教学改造，设备投入挤占了师资培训费用。需要核对教学需求、师资安排和预算结构。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.school.city",
  "title": "市域教育资源共享工程：设备投入挤占了师资培训费用",
  "bandScenes": {
   "city": {
    "title": "市域教育资源共享工程：设备投入挤占了师资培训费用",
    "body": "本机关拟实施市域教育资源共享工程，设备投入挤占了师资培训费用。需要核对教学需求、师资安排和预算结构。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定设备与培训完整成本，手续齐备后批准",
     "批准具备教师与维护保障的课程模块，其余暂缓",
     "保留教学需求、师资安排和预算结构和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "只保采购金额，把培训费用记成已落实"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定设备与培训完整成本，手续齐备后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "school",
     "name": "市域教育资源共享工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准具备教师与维护保障的课程模块，其余暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "school",
     "name": "市域教育资源共享工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留教学需求、师资安排和预算结构和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "只保采购金额，把培训费用记成已落实",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "school",
  "coreKey": "project.school",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "crossLine": true,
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
   "issue": "本机关拟实施市域教育资源共享工程，设备投入挤占了师资培训费用。需要核对教学需求、师资安排和预算结构。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.school.province",
  "title": "省级教学资源均衡计划：设备投入挤占了师资培训费用",
  "bandScenes": {
   "province": {
    "title": "省级教学资源均衡计划：设备投入挤占了师资培训费用",
    "body": "本机关拟实施省级教学资源均衡计划，设备投入挤占了师资培训费用。需要核对教学需求、师资安排和预算结构。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定设备与培训完整成本，手续齐备后批准",
     "批准具备教师与维护保障的课程模块，其余暂缓",
     "保留教学需求、师资安排和预算结构和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "只保采购金额，把培训费用记成已落实"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定设备与培训完整成本，手续齐备后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "school",
     "name": "省级教学资源均衡计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准具备教师与维护保障的课程模块，其余暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "school",
     "name": "省级教学资源均衡计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留教学需求、师资安排和预算结构和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "只保采购金额，把培训费用记成已落实",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "school",
  "coreKey": "project.school",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "crossLine": true,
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
   "issue": "本机关拟实施省级教学资源均衡计划，设备投入挤占了师资培训费用。需要核对教学需求、师资安排和预算结构。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.school.central",
  "title": "跨省优质教学资源协作试点：设备投入挤占了师资培训费用",
  "bandScenes": {
   "central": {
    "title": "跨省优质教学资源协作试点：设备投入挤占了师资培训费用",
    "body": "本机关拟实施跨省优质教学资源协作试点，设备投入挤占了师资培训费用。需要核对教学需求、师资安排和预算结构。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定设备与培训完整成本，手续齐备后批准",
     "批准具备教师与维护保障的课程模块，其余暂缓",
     "保留教学需求、师资安排和预算结构和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "只保采购金额，把培训费用记成已落实"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定设备与培训完整成本，手续齐备后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "school",
     "name": "跨省优质教学资源协作试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准具备教师与维护保障的课程模块，其余暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "school",
     "name": "跨省优质教学资源协作试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留教学需求、师资安排和预算结构和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "只保采购金额，把培训费用记成已落实",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "school",
  "coreKey": "project.school",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省优质教学资源协作试点，设备投入挤占了师资培训费用。需要核对教学需求、师资安排和预算结构。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.lab.county",
  "title": "教学实验室安全改造：实验室改造遗漏废弃物处置",
  "bandScenes": {
   "county": {
    "title": "教学实验室安全改造：实验室改造遗漏废弃物处置",
    "body": "本机关拟实施教学实验室安全改造，实验室改造遗漏废弃物处置。需要核对实验目录、废弃物量和处置协议。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定通风、储存及处置完整条件后批准",
     "批准处置条件已落实实验室，其余维持原限制",
     "保留实验目录、废弃物量和处置协议和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "以设备安全代替全流程安全条件"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定通风、储存及处置完整条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "lab",
     "name": "教学实验室安全改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准处置条件已落实实验室，其余维持原限制",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "lab",
     "name": "教学实验室安全改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留实验目录、废弃物量和处置协议和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "以设备安全代替全流程安全条件",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "lab",
  "coreKey": "project.lab",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "crossLine": true,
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
   "issue": "本机关拟实施教学实验室安全改造，实验室改造遗漏废弃物处置。需要核对实验目录、废弃物量和处置协议。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.lab.city",
  "title": "市域教学实验安全工程：实验室改造遗漏废弃物处置",
  "bandScenes": {
   "city": {
    "title": "市域教学实验安全工程：实验室改造遗漏废弃物处置",
    "body": "本机关拟实施市域教学实验安全工程，实验室改造遗漏废弃物处置。需要核对实验目录、废弃物量和处置协议。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定通风、储存及处置完整条件后批准",
     "批准处置条件已落实实验室，其余维持原限制",
     "保留实验目录、废弃物量和处置协议和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "以设备安全代替全流程安全条件"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定通风、储存及处置完整条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "lab",
     "name": "市域教学实验安全工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准处置条件已落实实验室，其余维持原限制",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "lab",
     "name": "市域教学实验安全工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留实验目录、废弃物量和处置协议和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "以设备安全代替全流程安全条件",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "lab",
  "coreKey": "project.lab",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "crossLine": true,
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
   "issue": "本机关拟实施市域教学实验安全工程，实验室改造遗漏废弃物处置。需要核对实验目录、废弃物量和处置协议。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.lab.province",
  "title": "省级实验教学保障计划：实验室改造遗漏废弃物处置",
  "bandScenes": {
   "province": {
    "title": "省级实验教学保障计划：实验室改造遗漏废弃物处置",
    "body": "本机关拟实施省级实验教学保障计划，实验室改造遗漏废弃物处置。需要核对实验目录、废弃物量和处置协议。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定通风、储存及处置完整条件后批准",
     "批准处置条件已落实实验室，其余维持原限制",
     "保留实验目录、废弃物量和处置协议和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "以设备安全代替全流程安全条件"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定通风、储存及处置完整条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "lab",
     "name": "省级实验教学保障计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准处置条件已落实实验室，其余维持原限制",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "lab",
     "name": "省级实验教学保障计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留实验目录、废弃物量和处置协议和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "以设备安全代替全流程安全条件",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "lab",
  "coreKey": "project.lab",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "crossLine": true,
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
   "issue": "本机关拟实施省级实验教学保障计划，实验室改造遗漏废弃物处置。需要核对实验目录、废弃物量和处置协议。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.lab.central",
  "title": "实验教学安全标准验证试点：实验室改造遗漏废弃物处置",
  "bandScenes": {
   "central": {
    "title": "实验教学安全标准验证试点：实验室改造遗漏废弃物处置",
    "body": "本机关拟实施实验教学安全标准验证试点，实验室改造遗漏废弃物处置。需要核对实验目录、废弃物量和处置协议。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定通风、储存及处置完整条件后批准",
     "批准处置条件已落实实验室，其余维持原限制",
     "保留实验目录、废弃物量和处置协议和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "以设备安全代替全流程安全条件"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定通风、储存及处置完整条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "lab",
     "name": "实验教学安全标准验证试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准处置条件已落实实验室，其余维持原限制",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "lab",
     "name": "实验教学安全标准验证试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留实验目录、废弃物量和处置协议和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "以设备安全代替全流程安全条件",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "lab",
  "coreKey": "project.lab",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "edu",
  "ownerLine": "edu",
  "crossLine": true,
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
   "issue": "本机关拟实施实验教学安全标准验证试点，实验室改造遗漏废弃物处置。需要核对实验目录、废弃物量和处置协议。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.referral.county",
  "title": "医疗转诊联通工程：转诊平台资金表未计入持续值守",
  "bandScenes": {
   "county": {
    "title": "医疗转诊联通工程：转诊平台资金表未计入持续值守",
    "body": "本机关拟实施医疗转诊联通工程，转诊平台资金表未计入持续值守。需要核对值班需求、转诊容量和合法经费。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定值守与数据授权条件后批准联通",
     "批准值守与权限齐备的专科，其余维持现渠道",
     "保留值班需求、转诊容量和合法经费和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按软件采购额批准，把值守空缺写成已安排"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定值守与数据授权条件后批准联通",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "referral",
     "name": "医疗转诊联通工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准值守与权限齐备的专科，其余维持现渠道",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "referral",
     "name": "医疗转诊联通工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留值班需求、转诊容量和合法经费和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按软件采购额批准，把值守空缺写成已安排",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "referral",
  "coreKey": "project.referral",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "crossLine": true,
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
   "issue": "本机关拟实施医疗转诊联通工程，转诊平台资金表未计入持续值守。需要核对值班需求、转诊容量和合法经费。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.referral.city",
  "title": "市域分级诊疗联通：转诊平台资金表未计入持续值守",
  "bandScenes": {
   "city": {
    "title": "市域分级诊疗联通：转诊平台资金表未计入持续值守",
    "body": "本机关拟实施市域分级诊疗联通，转诊平台资金表未计入持续值守。需要核对值班需求、转诊容量和合法经费。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定值守与数据授权条件后批准联通",
     "批准值守与权限齐备的专科，其余维持现渠道",
     "保留值班需求、转诊容量和合法经费和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按软件采购额批准，把值守空缺写成已安排"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定值守与数据授权条件后批准联通",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "referral",
     "name": "市域分级诊疗联通",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准值守与权限齐备的专科，其余维持现渠道",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "referral",
     "name": "市域分级诊疗联通",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留值班需求、转诊容量和合法经费和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按软件采购额批准，把值守空缺写成已安排",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "referral",
  "coreKey": "project.referral",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "crossLine": true,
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
   "issue": "本机关拟实施市域分级诊疗联通，转诊平台资金表未计入持续值守。需要核对值班需求、转诊容量和合法经费。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.referral.province",
  "title": "省级医疗转诊协同计划：转诊平台资金表未计入持续值守",
  "bandScenes": {
   "province": {
    "title": "省级医疗转诊协同计划：转诊平台资金表未计入持续值守",
    "body": "本机关拟实施省级医疗转诊协同计划，转诊平台资金表未计入持续值守。需要核对值班需求、转诊容量和合法经费。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定值守与数据授权条件后批准联通",
     "批准值守与权限齐备的专科，其余维持现渠道",
     "保留值班需求、转诊容量和合法经费和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按软件采购额批准，把值守空缺写成已安排"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定值守与数据授权条件后批准联通",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "referral",
     "name": "省级医疗转诊协同计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准值守与权限齐备的专科，其余维持现渠道",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "referral",
     "name": "省级医疗转诊协同计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留值班需求、转诊容量和合法经费和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按软件采购额批准，把值守空缺写成已安排",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "referral",
  "coreKey": "project.referral",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "crossLine": true,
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
   "issue": "本机关拟实施省级医疗转诊协同计划，转诊平台资金表未计入持续值守。需要核对值班需求、转诊容量和合法经费。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.referral.central",
  "title": "跨省医疗转诊协作试点：转诊平台资金表未计入持续值守",
  "bandScenes": {
   "central": {
    "title": "跨省医疗转诊协作试点：转诊平台资金表未计入持续值守",
    "body": "本机关拟实施跨省医疗转诊协作试点，转诊平台资金表未计入持续值守。需要核对值班需求、转诊容量和合法经费。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定值守与数据授权条件后批准联通",
     "批准值守与权限齐备的专科，其余维持现渠道",
     "保留值班需求、转诊容量和合法经费和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按软件采购额批准，把值守空缺写成已安排"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定值守与数据授权条件后批准联通",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "referral",
     "name": "跨省医疗转诊协作试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准值守与权限齐备的专科，其余维持现渠道",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "referral",
     "name": "跨省医疗转诊协作试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留值班需求、转诊容量和合法经费和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按软件采购额批准，把值守空缺写成已安排",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "referral",
  "coreKey": "project.referral",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省医疗转诊协作试点，转诊平台资金表未计入持续值守。需要核对值班需求、转诊容量和合法经费。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.coldchain.county",
  "title": "医疗冷链保障工程：冷库容量足够，断电续航不足",
  "bandScenes": {
   "county": {
    "title": "医疗冷链保障工程：冷库容量足够，断电续航不足",
    "body": "本机关拟实施医疗冷链保障工程，冷库容量足够，断电续航不足。需要核对负载测算、备用电源和采购预算。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定全负载备援与合法资金后批准改造",
     "批准能独立满足续航的冷库，其余暂不纳入",
     "保留负载测算、备用电源和采购预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按名义容量批准，不披露续航缺口"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定全负载备援与合法资金后批准改造",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "coldchain",
     "name": "医疗冷链保障工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准能独立满足续航的冷库，其余暂不纳入",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "coldchain",
     "name": "医疗冷链保障工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留负载测算、备用电源和采购预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按名义容量批准，不披露续航缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "coldchain",
  "coreKey": "project.coldchain",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "crossLine": true,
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
   "issue": "本机关拟实施医疗冷链保障工程，冷库容量足够，断电续航不足。需要核对负载测算、备用电源和采购预算。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.coldchain.city",
  "title": "市域医用冷链改造：冷库容量足够，断电续航不足",
  "bandScenes": {
   "city": {
    "title": "市域医用冷链改造：冷库容量足够，断电续航不足",
    "body": "本机关拟实施市域医用冷链改造，冷库容量足够，断电续航不足。需要核对负载测算、备用电源和采购预算。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定全负载备援与合法资金后批准改造",
     "批准能独立满足续航的冷库，其余暂不纳入",
     "保留负载测算、备用电源和采购预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按名义容量批准，不披露续航缺口"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定全负载备援与合法资金后批准改造",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "coldchain",
     "name": "市域医用冷链改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准能独立满足续航的冷库，其余暂不纳入",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "coldchain",
     "name": "市域医用冷链改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留负载测算、备用电源和采购预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按名义容量批准，不披露续航缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "coldchain",
  "coreKey": "project.coldchain",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "crossLine": true,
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
   "issue": "本机关拟实施市域医用冷链改造，冷库容量足够，断电续航不足。需要核对负载测算、备用电源和采购预算。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.coldchain.province",
  "title": "省级医疗冷链保障计划：冷库容量足够，断电续航不足",
  "bandScenes": {
   "province": {
    "title": "省级医疗冷链保障计划：冷库容量足够，断电续航不足",
    "body": "本机关拟实施省级医疗冷链保障计划，冷库容量足够，断电续航不足。需要核对负载测算、备用电源和采购预算。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定全负载备援与合法资金后批准改造",
     "批准能独立满足续航的冷库，其余暂不纳入",
     "保留负载测算、备用电源和采购预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按名义容量批准，不披露续航缺口"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定全负载备援与合法资金后批准改造",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "coldchain",
     "name": "省级医疗冷链保障计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准能独立满足续航的冷库，其余暂不纳入",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "coldchain",
     "name": "省级医疗冷链保障计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留负载测算、备用电源和采购预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按名义容量批准，不披露续航缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "coldchain",
  "coreKey": "project.coldchain",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "crossLine": true,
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
   "issue": "本机关拟实施省级医疗冷链保障计划，冷库容量足够，断电续航不足。需要核对负载测算、备用电源和采购预算。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.coldchain.central",
  "title": "跨省医用冷链协作试点：冷库容量足够，断电续航不足",
  "bandScenes": {
   "central": {
    "title": "跨省医用冷链协作试点：冷库容量足够，断电续航不足",
    "body": "本机关拟实施跨省医用冷链协作试点，冷库容量足够，断电续航不足。需要核对负载测算、备用电源和采购预算。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定全负载备援与合法资金后批准改造",
     "批准能独立满足续航的冷库，其余暂不纳入",
     "保留负载测算、备用电源和采购预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按名义容量批准，不披露续航缺口"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定全负载备援与合法资金后批准改造",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "coldchain",
     "name": "跨省医用冷链协作试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准能独立满足续航的冷库，其余暂不纳入",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "coldchain",
     "name": "跨省医用冷链协作试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留负载测算、备用电源和采购预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按名义容量批准，不披露续航缺口",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "coldchain",
  "coreKey": "project.coldchain",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "health",
  "ownerLine": "health",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省医用冷链协作试点，冷库容量足够，断电续航不足。需要核对负载测算、备用电源和采购预算。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.housing-renew.county",
  "title": "老旧住宅公共设施改造：改造方案没有明确公共部分产权",
  "bandScenes": {
   "county": {
    "title": "老旧住宅公共设施改造：改造方案没有明确公共部分产权",
    "body": "本机关拟实施老旧住宅公共设施改造，改造方案没有明确公共部分产权。需要核对权属材料、业主意见和资金证明。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清权属、合法意见及资金后批准本职责内范围",
     "批准无争议且能独立使用的公共部分，其他部分待核",
     "保留权属材料、业主意见和资金证明和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把部分同意写成全体同意，整包批准"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核清权属、合法意见及资金后批准本职责内范围",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "housing-renew",
     "name": "老旧住宅公共设施改造",
     "cluster": "urban",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准无争议且能独立使用的公共部分，其他部分待核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "housing-renew",
     "name": "老旧住宅公共设施改造",
     "cluster": "urban",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留权属材料、业主意见和资金证明和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把部分同意写成全体同意，整包批准",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "urban",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "housing-renew",
  "coreKey": "project.housing-renew",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
  "crossLine": true,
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
   "issue": "本机关拟实施老旧住宅公共设施改造，改造方案没有明确公共部分产权。需要核对权属材料、业主意见和资金证明。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.housing-renew.city",
  "title": "市域老旧片区配套改造：改造方案没有明确公共部分产权",
  "bandScenes": {
   "city": {
    "title": "市域老旧片区配套改造：改造方案没有明确公共部分产权",
    "body": "本机关拟实施市域老旧片区配套改造，改造方案没有明确公共部分产权。需要核对权属材料、业主意见和资金证明。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清权属、合法意见及资金后批准本职责内范围",
     "批准无争议且能独立使用的公共部分，其他部分待核",
     "保留权属材料、业主意见和资金证明和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把部分同意写成全体同意，整包批准"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核清权属、合法意见及资金后批准本职责内范围",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "housing-renew",
     "name": "市域老旧片区配套改造",
     "cluster": "urban",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准无争议且能独立使用的公共部分，其他部分待核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "housing-renew",
     "name": "市域老旧片区配套改造",
     "cluster": "urban",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留权属材料、业主意见和资金证明和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把部分同意写成全体同意，整包批准",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "urban",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "housing-renew",
  "coreKey": "project.housing-renew",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
  "crossLine": true,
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
   "issue": "本机关拟实施市域老旧片区配套改造，改造方案没有明确公共部分产权。需要核对权属材料、业主意见和资金证明。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.housing-renew.province",
  "title": "省级老旧片区更新支持计划：改造方案没有明确公共部分产权",
  "bandScenes": {
   "province": {
    "title": "省级老旧片区更新支持计划：改造方案没有明确公共部分产权",
    "body": "本机关拟实施省级老旧片区更新支持计划，改造方案没有明确公共部分产权。需要核对权属材料、业主意见和资金证明。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清权属、合法意见及资金后批准本职责内范围",
     "批准无争议且能独立使用的公共部分，其他部分待核",
     "保留权属材料、业主意见和资金证明和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把部分同意写成全体同意，整包批准"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核清权属、合法意见及资金后批准本职责内范围",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "housing-renew",
     "name": "省级老旧片区更新支持计划",
     "cluster": "urban",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准无争议且能独立使用的公共部分，其他部分待核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "housing-renew",
     "name": "省级老旧片区更新支持计划",
     "cluster": "urban",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留权属材料、业主意见和资金证明和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把部分同意写成全体同意，整包批准",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "urban",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "housing-renew",
  "coreKey": "project.housing-renew",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
  "crossLine": true,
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
   "issue": "本机关拟实施省级老旧片区更新支持计划，改造方案没有明确公共部分产权。需要核对权属材料、业主意见和资金证明。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.housing-renew.central",
  "title": "城镇更新实施路径验证试点：改造方案没有明确公共部分产权",
  "bandScenes": {
   "central": {
    "title": "城镇更新实施路径验证试点：改造方案没有明确公共部分产权",
    "body": "本机关拟实施城镇更新实施路径验证试点，改造方案没有明确公共部分产权。需要核对权属材料、业主意见和资金证明。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清权属、合法意见及资金后批准本职责内范围",
     "批准无争议且能独立使用的公共部分，其他部分待核",
     "保留权属材料、业主意见和资金证明和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把部分同意写成全体同意，整包批准"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核清权属、合法意见及资金后批准本职责内范围",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "housing-renew",
     "name": "城镇更新实施路径验证试点",
     "cluster": "urban",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准无争议且能独立使用的公共部分，其他部分待核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "housing-renew",
     "name": "城镇更新实施路径验证试点",
     "cluster": "urban",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留权属材料、业主意见和资金证明和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把部分同意写成全体同意，整包批准",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "urban",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "housing-renew",
  "coreKey": "project.housing-renew",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
  "crossLine": true,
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
   "issue": "本机关拟实施城镇更新实施路径验证试点，改造方案没有明确公共部分产权。需要核对权属材料、业主意见和资金证明。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.rental.county",
  "title": "保障房维修提升工程：维修计划只算空置房没有覆盖在租房",
  "bandScenes": {
   "county": {
    "title": "保障房维修提升工程：维修计划只算空置房没有覆盖在租房",
    "body": "本机关拟实施保障房维修提升工程，维修计划只算空置房没有覆盖在租房。需要核对入住台账、故障记录和维修预算。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定在租维修及临时居住保障后批准",
     "批准安全风险高且替代安排齐备批次",
     "保留入住台账、故障记录和维修预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按空房进度批准全部维修，隐去在租户"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定在租维修及临时居住保障后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "rental",
     "name": "保障房维修提升工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准安全风险高且替代安排齐备批次",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "rental",
     "name": "保障房维修提升工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留入住台账、故障记录和维修预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按空房进度批准全部维修，隐去在租户",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "rental",
  "coreKey": "project.rental",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
  "crossLine": true,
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
   "issue": "本机关拟实施保障房维修提升工程，维修计划只算空置房没有覆盖在租房。需要核对入住台账、故障记录和维修预算。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.rental.city",
  "title": "市域保障房运营改造：维修计划只算空置房没有覆盖在租房",
  "bandScenes": {
   "city": {
    "title": "市域保障房运营改造：维修计划只算空置房没有覆盖在租房",
    "body": "本机关拟实施市域保障房运营改造，维修计划只算空置房没有覆盖在租房。需要核对入住台账、故障记录和维修预算。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定在租维修及临时居住保障后批准",
     "批准安全风险高且替代安排齐备批次",
     "保留入住台账、故障记录和维修预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按空房进度批准全部维修，隐去在租户"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定在租维修及临时居住保障后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "rental",
     "name": "市域保障房运营改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准安全风险高且替代安排齐备批次",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "rental",
     "name": "市域保障房运营改造",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留入住台账、故障记录和维修预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按空房进度批准全部维修，隐去在租户",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "rental",
  "coreKey": "project.rental",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
  "crossLine": true,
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
   "issue": "本机关拟实施市域保障房运营改造，维修计划只算空置房没有覆盖在租房。需要核对入住台账、故障记录和维修预算。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.rental.province",
  "title": "省级保障房服务提升计划：维修计划只算空置房没有覆盖在租房",
  "bandScenes": {
   "province": {
    "title": "省级保障房服务提升计划：维修计划只算空置房没有覆盖在租房",
    "body": "本机关拟实施省级保障房服务提升计划，维修计划只算空置房没有覆盖在租房。需要核对入住台账、故障记录和维修预算。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定在租维修及临时居住保障后批准",
     "批准安全风险高且替代安排齐备批次",
     "保留入住台账、故障记录和维修预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按空房进度批准全部维修，隐去在租户"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定在租维修及临时居住保障后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "rental",
     "name": "省级保障房服务提升计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准安全风险高且替代安排齐备批次",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "rental",
     "name": "省级保障房服务提升计划",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留入住台账、故障记录和维修预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按空房进度批准全部维修，隐去在租户",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "rental",
  "coreKey": "project.rental",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
  "crossLine": true,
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
   "issue": "本机关拟实施省级保障房服务提升计划，维修计划只算空置房没有覆盖在租房。需要核对入住台账、故障记录和维修预算。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.rental.central",
  "title": "保障住房运营保障试点：维修计划只算空置房没有覆盖在租房",
  "bandScenes": {
   "central": {
    "title": "保障住房运营保障试点：维修计划只算空置房没有覆盖在租房",
    "body": "本机关拟实施保障住房运营保障试点，维修计划只算空置房没有覆盖在租房。需要核对入住台账、故障记录和维修预算。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定在租维修及临时居住保障后批准",
     "批准安全风险高且替代安排齐备批次",
     "保留入住台账、故障记录和维修预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按空房进度批准全部维修，隐去在租户"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定在租维修及临时居住保障后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "rental",
     "name": "保障住房运营保障试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准安全风险高且替代安排齐备批次",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "rental",
     "name": "保障住房运营保障试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留入住台账、故障记录和维修预算和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按空房进度批准全部维修，隐去在租户",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "rental",
  "coreKey": "project.rental",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
  "crossLine": true,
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
   "issue": "本机关拟实施保障住房运营保障试点，维修计划只算空置房没有覆盖在租房。需要核对入住台账、故障记录和维修预算。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.transit.county",
  "title": "公交接驳改造工程：接驳方案与真实换乘时段不一致",
  "bandScenes": {
   "county": {
    "title": "公交接驳改造工程：接驳方案与真实换乘时段不一致",
    "body": "本机关拟实施公交接驳改造工程，接驳方案与真实换乘时段不一致。需要核对客流观测、班次表和运营资金。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定真实客流及持续运营成本后批准",
     "批准高需求且资金齐备时段，其他时段暂缓",
     "保留客流观测、班次表和运营资金和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "以全天客流批准高峰方案，隐去时段差异"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定真实客流及持续运营成本后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "transit",
     "name": "公交接驳改造工程",
     "cluster": "transport",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准高需求且资金齐备时段，其他时段暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "transit",
     "name": "公交接驳改造工程",
     "cluster": "transport",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留客流观测、班次表和运营资金和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "以全天客流批准高峰方案，隐去时段差异",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "transit",
  "coreKey": "project.transit",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
  "crossLine": true,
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
   "issue": "本机关拟实施公交接驳改造工程，接驳方案与真实换乘时段不一致。需要核对客流观测、班次表和运营资金。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.transit.city",
  "title": "市域公交换乘优化：接驳方案与真实换乘时段不一致",
  "bandScenes": {
   "city": {
    "title": "市域公交换乘优化：接驳方案与真实换乘时段不一致",
    "body": "本机关拟实施市域公交换乘优化，接驳方案与真实换乘时段不一致。需要核对客流观测、班次表和运营资金。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定真实客流及持续运营成本后批准",
     "批准高需求且资金齐备时段，其他时段暂缓",
     "保留客流观测、班次表和运营资金和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "以全天客流批准高峰方案，隐去时段差异"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定真实客流及持续运营成本后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "transit",
     "name": "市域公交换乘优化",
     "cluster": "transport",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准高需求且资金齐备时段，其他时段暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "transit",
     "name": "市域公交换乘优化",
     "cluster": "transport",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留客流观测、班次表和运营资金和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "以全天客流批准高峰方案，隐去时段差异",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "transit",
  "coreKey": "project.transit",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
  "crossLine": true,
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
   "issue": "本机关拟实施市域公交换乘优化，接驳方案与真实换乘时段不一致。需要核对客流观测、班次表和运营资金。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.transit.province",
  "title": "省级公共交通衔接计划：接驳方案与真实换乘时段不一致",
  "bandScenes": {
   "province": {
    "title": "省级公共交通衔接计划：接驳方案与真实换乘时段不一致",
    "body": "本机关拟实施省级公共交通衔接计划，接驳方案与真实换乘时段不一致。需要核对客流观测、班次表和运营资金。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定真实客流及持续运营成本后批准",
     "批准高需求且资金齐备时段，其他时段暂缓",
     "保留客流观测、班次表和运营资金和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "以全天客流批准高峰方案，隐去时段差异"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定真实客流及持续运营成本后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "transit",
     "name": "省级公共交通衔接计划",
     "cluster": "transport",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准高需求且资金齐备时段，其他时段暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "transit",
     "name": "省级公共交通衔接计划",
     "cluster": "transport",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留客流观测、班次表和运营资金和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "以全天客流批准高峰方案，隐去时段差异",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "transit",
  "coreKey": "project.transit",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
  "crossLine": true,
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
   "issue": "本机关拟实施省级公共交通衔接计划，接驳方案与真实换乘时段不一致。需要核对客流观测、班次表和运营资金。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.transit.central",
  "title": "跨省客运衔接验证试点：接驳方案与真实换乘时段不一致",
  "bandScenes": {
   "central": {
    "title": "跨省客运衔接验证试点：接驳方案与真实换乘时段不一致",
    "body": "本机关拟实施跨省客运衔接验证试点，接驳方案与真实换乘时段不一致。需要核对客流观测、班次表和运营资金。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定真实客流及持续运营成本后批准",
     "批准高需求且资金齐备时段，其他时段暂缓",
     "保留客流观测、班次表和运营资金和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "以全天客流批准高峰方案，隐去时段差异"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定真实客流及持续运营成本后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "transit",
     "name": "跨省客运衔接验证试点",
     "cluster": "transport",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准高需求且资金齐备时段，其他时段暂缓",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "transit",
     "name": "跨省客运衔接验证试点",
     "cluster": "transport",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留客流观测、班次表和运营资金和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "以全天客流批准高峰方案，隐去时段差异",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "transit",
  "coreKey": "project.transit",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省客运衔接验证试点，接驳方案与真实换乘时段不一致。需要核对客流观测、班次表和运营资金。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.bridge.county",
  "title": "危桥安全改造：维修等级与最新承载检测矛盾",
  "bandScenes": {
   "county": {
    "title": "危桥安全改造：维修等级与最新承载检测矛盾",
    "body": "本机关拟实施危桥安全改造，维修等级与最新承载检测矛盾。需要核对承载检测、交通荷载和概算依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "重核维修范围与合法交通组织后批准",
     "批准证据齐备独立桥段，其他桥段继续限载",
     "保留承载检测、交通荷载和概算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "沿用旧等级批准，隐去新承载结果"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "重核维修范围与合法交通组织后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "bridge",
     "name": "危桥安全改造",
     "cluster": "transport",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准证据齐备独立桥段，其他桥段继续限载",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "bridge",
     "name": "危桥安全改造",
     "cluster": "transport",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留承载检测、交通荷载和概算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "沿用旧等级批准，隐去新承载结果",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "bridge",
  "coreKey": "project.bridge",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
  "crossLine": true,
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
   "issue": "本机关拟实施危桥安全改造，维修等级与最新承载检测矛盾。需要核对承载检测、交通荷载和概算依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.bridge.city",
  "title": "市域桥梁安全提升：维修等级与最新承载检测矛盾",
  "bandScenes": {
   "city": {
    "title": "市域桥梁安全提升：维修等级与最新承载检测矛盾",
    "body": "本机关拟实施市域桥梁安全提升，维修等级与最新承载检测矛盾。需要核对承载检测、交通荷载和概算依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "重核维修范围与合法交通组织后批准",
     "批准证据齐备独立桥段，其他桥段继续限载",
     "保留承载检测、交通荷载和概算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "沿用旧等级批准，隐去新承载结果"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "重核维修范围与合法交通组织后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "bridge",
     "name": "市域桥梁安全提升",
     "cluster": "transport",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准证据齐备独立桥段，其他桥段继续限载",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "bridge",
     "name": "市域桥梁安全提升",
     "cluster": "transport",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留承载检测、交通荷载和概算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "沿用旧等级批准，隐去新承载结果",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "bridge",
  "coreKey": "project.bridge",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
  "crossLine": true,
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
   "issue": "本机关拟实施市域桥梁安全提升，维修等级与最新承载检测矛盾。需要核对承载检测、交通荷载和概算依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.bridge.province",
  "title": "省级桥梁风险治理计划：维修等级与最新承载检测矛盾",
  "bandScenes": {
   "province": {
    "title": "省级桥梁风险治理计划：维修等级与最新承载检测矛盾",
    "body": "本机关拟实施省级桥梁风险治理计划，维修等级与最新承载检测矛盾。需要核对承载检测、交通荷载和概算依据。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "重核维修范围与合法交通组织后批准",
     "批准证据齐备独立桥段，其他桥段继续限载",
     "保留承载检测、交通荷载和概算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "沿用旧等级批准，隐去新承载结果"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "重核维修范围与合法交通组织后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "bridge",
     "name": "省级桥梁风险治理计划",
     "cluster": "transport",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准证据齐备独立桥段，其他桥段继续限载",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "bridge",
     "name": "省级桥梁风险治理计划",
     "cluster": "transport",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留承载检测、交通荷载和概算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "沿用旧等级批准，隐去新承载结果",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "bridge",
  "coreKey": "project.bridge",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
  "crossLine": true,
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
   "issue": "本机关拟实施省级桥梁风险治理计划，维修等级与最新承载检测矛盾。需要核对承载检测、交通荷载和概算依据。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.bridge.central",
  "title": "重大桥梁监测协作试点：维修等级与最新承载检测矛盾",
  "bandScenes": {
   "central": {
    "title": "重大桥梁监测协作试点：维修等级与最新承载检测矛盾",
    "body": "本机关拟实施重大桥梁监测协作试点，维修等级与最新承载检测矛盾。需要核对承载检测、交通荷载和概算依据。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "重核维修范围与合法交通组织后批准",
     "批准证据齐备独立桥段，其他桥段继续限载",
     "保留承载检测、交通荷载和概算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "沿用旧等级批准，隐去新承载结果"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "重核维修范围与合法交通组织后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "bridge",
     "name": "重大桥梁监测协作试点",
     "cluster": "transport",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准证据齐备独立桥段，其他桥段继续限载",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "bridge",
     "name": "重大桥梁监测协作试点",
     "cluster": "transport",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留承载检测、交通荷载和概算依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "沿用旧等级批准，隐去新承载结果",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "bridge",
  "coreKey": "project.bridge",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
  "crossLine": true,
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
   "issue": "本机关拟实施重大桥梁监测协作试点，维修等级与最新承载检测矛盾。需要核对承载检测、交通荷载和概算依据。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.water-network.county",
  "title": "供水管网漏损治理：设计供水量未扣除枯水期生态约束",
  "bandScenes": {
   "county": {
    "title": "供水管网漏损治理：设计供水量未扣除枯水期生态约束",
    "body": "本机关拟实施供水管网漏损治理，设计供水量未扣除枯水期生态约束。需要核对最低来水、生态底线和用水需求。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按枯水约束核定范围，资金和许可齐备后批准",
     "批准最低来水下可保障区域，余项待复核",
     "保留最低来水、生态底线和用水需求和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用年均来水批准全年供水承诺"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按枯水约束核定范围，资金和许可齐备后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "water-network",
     "name": "供水管网漏损治理",
     "cluster": "agri_water",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准最低来水下可保障区域，余项待复核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "water-network",
     "name": "供水管网漏损治理",
     "cluster": "agri_water",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留最低来水、生态底线和用水需求和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用年均来水批准全年供水承诺",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "water-network",
  "coreKey": "project.water-network",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "crossLine": true,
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
   "issue": "本机关拟实施供水管网漏损治理，设计供水量未扣除枯水期生态约束。需要核对最低来水、生态底线和用水需求。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.water-network.city",
  "title": "市域供水互济改造：设计供水量未扣除枯水期生态约束",
  "bandScenes": {
   "city": {
    "title": "市域供水互济改造：设计供水量未扣除枯水期生态约束",
    "body": "本机关拟实施市域供水互济改造，设计供水量未扣除枯水期生态约束。需要核对最低来水、生态底线和用水需求。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按枯水约束核定范围，资金和许可齐备后批准",
     "批准最低来水下可保障区域，余项待复核",
     "保留最低来水、生态底线和用水需求和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用年均来水批准全年供水承诺"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按枯水约束核定范围，资金和许可齐备后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "water-network",
     "name": "市域供水互济改造",
     "cluster": "agri_water",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准最低来水下可保障区域，余项待复核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "water-network",
     "name": "市域供水互济改造",
     "cluster": "agri_water",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留最低来水、生态底线和用水需求和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用年均来水批准全年供水承诺",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "water-network",
  "coreKey": "project.water-network",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "crossLine": true,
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
   "issue": "本机关拟实施市域供水互济改造，设计供水量未扣除枯水期生态约束。需要核对最低来水、生态底线和用水需求。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.water-network.province",
  "title": "省级水资源互济计划：设计供水量未扣除枯水期生态约束",
  "bandScenes": {
   "province": {
    "title": "省级水资源互济计划：设计供水量未扣除枯水期生态约束",
    "body": "本机关拟实施省级水资源互济计划，设计供水量未扣除枯水期生态约束。需要核对最低来水、生态底线和用水需求。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按枯水约束核定范围，资金和许可齐备后批准",
     "批准最低来水下可保障区域，余项待复核",
     "保留最低来水、生态底线和用水需求和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用年均来水批准全年供水承诺"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按枯水约束核定范围，资金和许可齐备后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "water-network",
     "name": "省级水资源互济计划",
     "cluster": "agri_water",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准最低来水下可保障区域，余项待复核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "water-network",
     "name": "省级水资源互济计划",
     "cluster": "agri_water",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留最低来水、生态底线和用水需求和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用年均来水批准全年供水承诺",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "water-network",
  "coreKey": "project.water-network",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "crossLine": true,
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
   "issue": "本机关拟实施省级水资源互济计划，设计供水量未扣除枯水期生态约束。需要核对最低来水、生态底线和用水需求。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.water-network.central",
  "title": "跨省供水应急协作试点：设计供水量未扣除枯水期生态约束",
  "bandScenes": {
   "central": {
    "title": "跨省供水应急协作试点：设计供水量未扣除枯水期生态约束",
    "body": "本机关拟实施跨省供水应急协作试点，设计供水量未扣除枯水期生态约束。需要核对最低来水、生态底线和用水需求。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按枯水约束核定范围，资金和许可齐备后批准",
     "批准最低来水下可保障区域，余项待复核",
     "保留最低来水、生态底线和用水需求和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用年均来水批准全年供水承诺"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按枯水约束核定范围，资金和许可齐备后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "water-network",
     "name": "跨省供水应急协作试点",
     "cluster": "agri_water",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准最低来水下可保障区域，余项待复核",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "water-network",
     "name": "跨省供水应急协作试点",
     "cluster": "agri_water",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留最低来水、生态底线和用水需求和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用年均来水批准全年供水承诺",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "water-network",
  "coreKey": "project.water-network",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省供水应急协作试点，设计供水量未扣除枯水期生态约束。需要核对最低来水、生态底线和用水需求。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.flood.county",
  "title": "防洪排涝能力提升：泵站设计未计入外河高水位",
  "bandScenes": {
   "county": {
    "title": "防洪排涝能力提升：泵站设计未计入外河高水位",
    "body": "本机关拟实施防洪排涝能力提升，泵站设计未计入外河高水位。需要核对洪水过程、扬程测试和资金依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "复核高水位排涝能力与合法前置后批准",
     "批准高水位条件下能独立发挥作用部分",
     "保留洪水过程、扬程测试和资金依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用低水位试机批准全部防洪能力"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "复核高水位排涝能力与合法前置后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "flood",
     "name": "防洪排涝能力提升",
     "cluster": "agri_water",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准高水位条件下能独立发挥作用部分",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "flood",
     "name": "防洪排涝能力提升",
     "cluster": "agri_water",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留洪水过程、扬程测试和资金依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用低水位试机批准全部防洪能力",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "flood",
  "coreKey": "project.flood",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "crossLine": true,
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
   "issue": "本机关拟实施防洪排涝能力提升，泵站设计未计入外河高水位。需要核对洪水过程、扬程测试和资金依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.flood.city",
  "title": "市域防洪排涝联动改造：泵站设计未计入外河高水位",
  "bandScenes": {
   "city": {
    "title": "市域防洪排涝联动改造：泵站设计未计入外河高水位",
    "body": "本机关拟实施市域防洪排涝联动改造，泵站设计未计入外河高水位。需要核对洪水过程、扬程测试和资金依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "复核高水位排涝能力与合法前置后批准",
     "批准高水位条件下能独立发挥作用部分",
     "保留洪水过程、扬程测试和资金依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用低水位试机批准全部防洪能力"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "复核高水位排涝能力与合法前置后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "flood",
     "name": "市域防洪排涝联动改造",
     "cluster": "agri_water",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准高水位条件下能独立发挥作用部分",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "flood",
     "name": "市域防洪排涝联动改造",
     "cluster": "agri_water",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留洪水过程、扬程测试和资金依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用低水位试机批准全部防洪能力",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "flood",
  "coreKey": "project.flood",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "crossLine": true,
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
   "issue": "本机关拟实施市域防洪排涝联动改造，泵站设计未计入外河高水位。需要核对洪水过程、扬程测试和资金依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.flood.province",
  "title": "省级流域防洪支持计划：泵站设计未计入外河高水位",
  "bandScenes": {
   "province": {
    "title": "省级流域防洪支持计划：泵站设计未计入外河高水位",
    "body": "本机关拟实施省级流域防洪支持计划，泵站设计未计入外河高水位。需要核对洪水过程、扬程测试和资金依据。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "复核高水位排涝能力与合法前置后批准",
     "批准高水位条件下能独立发挥作用部分",
     "保留洪水过程、扬程测试和资金依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用低水位试机批准全部防洪能力"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "复核高水位排涝能力与合法前置后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "flood",
     "name": "省级流域防洪支持计划",
     "cluster": "agri_water",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准高水位条件下能独立发挥作用部分",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "flood",
     "name": "省级流域防洪支持计划",
     "cluster": "agri_water",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留洪水过程、扬程测试和资金依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用低水位试机批准全部防洪能力",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "flood",
  "coreKey": "project.flood",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "crossLine": true,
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
   "issue": "本机关拟实施省级流域防洪支持计划，泵站设计未计入外河高水位。需要核对洪水过程、扬程测试和资金依据。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.flood.central",
  "title": "跨省流域防洪协作试点：泵站设计未计入外河高水位",
  "bandScenes": {
   "central": {
    "title": "跨省流域防洪协作试点：泵站设计未计入外河高水位",
    "body": "本机关拟实施跨省流域防洪协作试点，泵站设计未计入外河高水位。需要核对洪水过程、扬程测试和资金依据。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "复核高水位排涝能力与合法前置后批准",
     "批准高水位条件下能独立发挥作用部分",
     "保留洪水过程、扬程测试和资金依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用低水位试机批准全部防洪能力"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "复核高水位排涝能力与合法前置后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "flood",
     "name": "跨省流域防洪协作试点",
     "cluster": "agri_water",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准高水位条件下能独立发挥作用部分",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "flood",
     "name": "跨省流域防洪协作试点",
     "cluster": "agri_water",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留洪水过程、扬程测试和资金依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用低水位试机批准全部防洪能力",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "flood",
  "coreKey": "project.flood",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省流域防洪协作试点，泵站设计未计入外河高水位。需要核对洪水过程、扬程测试和资金依据。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.library.county",
  "title": "公共阅读服务改造：资源采购没有取得持续传播授权",
  "bandScenes": {
   "county": {
    "title": "公共阅读服务改造：资源采购没有取得持续传播授权",
    "body": "本机关拟实施公共阅读服务改造，资源采购没有取得持续传播授权。需要核对版权协议、真实需求和经费来源。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定合法授权与运营条件后批准",
     "批准授权完整资源，其他资源继续协商",
     "保留版权协议、真实需求和经费来源和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把购买副本写成取得传播权"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定合法授权与运营条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "library",
     "name": "公共阅读服务改造",
     "cluster": "culture",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准授权完整资源，其他资源继续协商",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "library",
     "name": "公共阅读服务改造",
     "cluster": "culture",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留版权协议、真实需求和经费来源和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把购买副本写成取得传播权",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "library",
  "coreKey": "project.library",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
  "crossLine": true,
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
   "issue": "本机关拟实施公共阅读服务改造，资源采购没有取得持续传播授权。需要核对版权协议、真实需求和经费来源。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.library.city",
  "title": "市域公共阅读共享工程：资源采购没有取得持续传播授权",
  "bandScenes": {
   "city": {
    "title": "市域公共阅读共享工程：资源采购没有取得持续传播授权",
    "body": "本机关拟实施市域公共阅读共享工程，资源采购没有取得持续传播授权。需要核对版权协议、真实需求和经费来源。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定合法授权与运营条件后批准",
     "批准授权完整资源，其他资源继续协商",
     "保留版权协议、真实需求和经费来源和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把购买副本写成取得传播权"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定合法授权与运营条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "library",
     "name": "市域公共阅读共享工程",
     "cluster": "culture",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准授权完整资源，其他资源继续协商",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "library",
     "name": "市域公共阅读共享工程",
     "cluster": "culture",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留版权协议、真实需求和经费来源和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把购买副本写成取得传播权",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "library",
  "coreKey": "project.library",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
  "crossLine": true,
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
   "issue": "本机关拟实施市域公共阅读共享工程，资源采购没有取得持续传播授权。需要核对版权协议、真实需求和经费来源。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.library.province",
  "title": "省级公共文化资源共享计划：资源采购没有取得持续传播授权",
  "bandScenes": {
   "province": {
    "title": "省级公共文化资源共享计划：资源采购没有取得持续传播授权",
    "body": "本机关拟实施省级公共文化资源共享计划，资源采购没有取得持续传播授权。需要核对版权协议、真实需求和经费来源。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定合法授权与运营条件后批准",
     "批准授权完整资源，其他资源继续协商",
     "保留版权协议、真实需求和经费来源和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把购买副本写成取得传播权"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定合法授权与运营条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "library",
     "name": "省级公共文化资源共享计划",
     "cluster": "culture",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准授权完整资源，其他资源继续协商",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "library",
     "name": "省级公共文化资源共享计划",
     "cluster": "culture",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留版权协议、真实需求和经费来源和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把购买副本写成取得传播权",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "library",
  "coreKey": "project.library",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
  "crossLine": true,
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
   "issue": "本机关拟实施省级公共文化资源共享计划，资源采购没有取得持续传播授权。需要核对版权协议、真实需求和经费来源。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.library.central",
  "title": "跨省公共文化资源协作试点：资源采购没有取得持续传播授权",
  "bandScenes": {
   "central": {
    "title": "跨省公共文化资源协作试点：资源采购没有取得持续传播授权",
    "body": "本机关拟实施跨省公共文化资源协作试点，资源采购没有取得持续传播授权。需要核对版权协议、真实需求和经费来源。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定合法授权与运营条件后批准",
     "批准授权完整资源，其他资源继续协商",
     "保留版权协议、真实需求和经费来源和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把购买副本写成取得传播权"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定合法授权与运营条件后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "library",
     "name": "跨省公共文化资源协作试点",
     "cluster": "culture",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准授权完整资源，其他资源继续协商",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "library",
     "name": "跨省公共文化资源协作试点",
     "cluster": "culture",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留版权协议、真实需求和经费来源和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把购买副本写成取得传播权",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "library",
  "coreKey": "project.library",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省公共文化资源协作试点，资源采购没有取得持续传播授权。需要核对版权协议、真实需求和经费来源。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.heritage.county",
  "title": "文物预防保护工程：监测设备布置会改变保护对象环境",
  "bandScenes": {
   "county": {
    "title": "文物预防保护工程：监测设备布置会改变保护对象环境",
    "body": "本机关拟实施文物预防保护工程，监测设备布置会改变保护对象环境。需要核对保护评估、设备方案和审批依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "复核最小干预及合法许可后批准",
     "批准无损且条件齐备监测点，其余重新论证",
     "保留保护评估、设备方案和审批依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用技术评审替代保护许可批准全部布点"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "复核最小干预及合法许可后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "heritage",
     "name": "文物预防保护工程",
     "cluster": "culture",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准无损且条件齐备监测点，其余重新论证",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "heritage",
     "name": "文物预防保护工程",
     "cluster": "culture",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留保护评估、设备方案和审批依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用技术评审替代保护许可批准全部布点",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "heritage",
  "coreKey": "project.heritage",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
  "crossLine": true,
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
   "issue": "本机关拟实施文物预防保护工程，监测设备布置会改变保护对象环境。需要核对保护评估、设备方案和审批依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.heritage.city",
  "title": "市域文物风险监测改造：监测设备布置会改变保护对象环境",
  "bandScenes": {
   "city": {
    "title": "市域文物风险监测改造：监测设备布置会改变保护对象环境",
    "body": "本机关拟实施市域文物风险监测改造，监测设备布置会改变保护对象环境。需要核对保护评估、设备方案和审批依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "复核最小干预及合法许可后批准",
     "批准无损且条件齐备监测点，其余重新论证",
     "保留保护评估、设备方案和审批依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用技术评审替代保护许可批准全部布点"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "复核最小干预及合法许可后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "heritage",
     "name": "市域文物风险监测改造",
     "cluster": "culture",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准无损且条件齐备监测点，其余重新论证",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "heritage",
     "name": "市域文物风险监测改造",
     "cluster": "culture",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留保护评估、设备方案和审批依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用技术评审替代保护许可批准全部布点",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "heritage",
  "coreKey": "project.heritage",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
  "crossLine": true,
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
   "issue": "本机关拟实施市域文物风险监测改造，监测设备布置会改变保护对象环境。需要核对保护评估、设备方案和审批依据。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "项目已列入年度计划，本月进入关键节点。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 },
 {
  "id": "project.heritage.province",
  "title": "省级文物预防保护计划：监测设备布置会改变保护对象环境",
  "bandScenes": {
   "province": {
    "title": "省级文物预防保护计划：监测设备布置会改变保护对象环境",
    "body": "本机关拟实施省级文物预防保护计划，监测设备布置会改变保护对象环境。需要核对保护评估、设备方案和审批依据。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "复核最小干预及合法许可后批准",
     "批准无损且条件齐备监测点，其余重新论证",
     "保留保护评估、设备方案和审批依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用技术评审替代保护许可批准全部布点"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "复核最小干预及合法许可后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "heritage",
     "name": "省级文物预防保护计划",
     "cluster": "culture",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准无损且条件齐备监测点，其余重新论证",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "heritage",
     "name": "省级文物预防保护计划",
     "cluster": "culture",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留保护评估、设备方案和审批依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用技术评审替代保护许可批准全部布点",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "heritage",
  "coreKey": "project.heritage",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
  "crossLine": true,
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
   "issue": "本机关拟实施省级文物预防保护计划，监测设备布置会改变保护对象环境。需要核对保护评估、设备方案和审批依据。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "节点延误，年度计划顺延；资金挪用，审计必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.heritage.central",
  "title": "跨省文物保护技术验证试点：监测设备布置会改变保护对象环境",
  "bandScenes": {
   "central": {
    "title": "跨省文物保护技术验证试点：监测设备布置会改变保护对象环境",
    "body": "本机关拟实施跨省文物保护技术验证试点，监测设备布置会改变保护对象环境。需要核对保护评估、设备方案和审批依据。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "复核最小干预及合法许可后批准",
     "批准无损且条件齐备监测点，其余重新论证",
     "保留保护评估、设备方案和审批依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "用技术评审替代保护许可批准全部布点"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "复核最小干预及合法许可后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "heritage",
     "name": "跨省文物保护技术验证试点",
     "cluster": "culture",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准无损且条件齐备监测点，其余重新论证",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "heritage",
     "name": "跨省文物保护技术验证试点",
     "cluster": "culture",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留保护评估、设备方案和审批依据和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "用技术评审替代保护许可批准全部布点",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "heritage",
  "coreKey": "project.heritage",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "culture",
  "ownerLine": "culture",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省文物保护技术验证试点，监测设备布置会改变保护对象环境。需要核对保护评估、设备方案和审批依据。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "前期手续基本齐备，尚有事项未办结。",
   "stake": "进度虚报，简报留痕；质量把关不严，验收不予通过。"
  },
  "genre": "brief"
 }
,
{
  "id": "project.special-campaign.county",
  "title": "重点领域专项斗争：线索台账只列了已办结的旧案",
  "bandScenes": {
   "county": {
    "title": "重点领域专项斗争：线索台账只列了已办结的旧案",
    "body": "本机关拟实施重点领域专项斗争，线索台账只列了已办结的旧案。需要核对线索来源、核查记录和移交清单。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐条核对线索来源与核查记录，核定整治范围后批准",
     "批准线索完整的整治条目，其余退回补充核查",
     "保留线索来源、核查记录和移交清单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把旧案结案数写成新战果，隐去未核查线索"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐条核对线索来源与核查记录，核定整治范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "special-campaign",
     "name": "重点领域专项斗争",
     "cluster": "justice",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准线索完整的整治条目，其余退回补充核查",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "special-campaign",
     "name": "重点领域专项斗争",
     "cluster": "justice",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留线索来源、核查记录和移交清单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把旧案结案数写成新战果，隐去未核查线索",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "special-campaign",
  "coreKey": "project.special-campaign",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施重点领域专项斗争，线索台账只列了已办结的旧案。需要核对线索来源、核查记录和移交清单。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "线索台账已移交，本月进入部署节点。",
   "stake": "战果虚报，简报留痕；线索积压，督办必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.inspection-join.county",
  "title": "巡察反馈事项整改：调阅清单里有材料不在本机关保存",
  "bandScenes": {
   "county": {
    "title": "巡察反馈事项整改：调阅清单里有材料不在本机关保存",
    "body": "本机关拟实施巡察反馈事项整改，调阅清单里有材料不在本机关保存。需要核对调阅清单、档案目录和借阅登记。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对保存权限，按清单移交或出具说明",
     "先移交保存完整的材料，缺失项书面说明",
     "保留调阅清单、档案目录和借阅登记和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把缺失材料写成已移交，补造目录应付调阅"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核对保存权限，按清单移交或出具说明",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "inspection-join",
     "name": "巡察反馈事项整改",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "先移交保存完整的材料，缺失项书面说明",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "inspection-join",
     "name": "巡察反馈事项整改",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留调阅清单、档案目录和借阅登记和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把缺失材料写成已移交，补造目录应付调阅",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "inspection-join",
  "coreKey": "project.inspection-join",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "superv",
  "ownerLine": "superv",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施巡察反馈事项整改，调阅清单里有材料不在本机关保存。需要核对调阅清单、档案目录和借阅登记。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "巡察组进驻通知已收到，本月进入准备节点。",
   "stake": "材料口径不实，巡视反馈必查；整改虚销号，回访必核。"
  },
  "genre": "brief"
 },
 {
  "id": "project.party-building.county",
  "title": "基层组织建设载体：活动方案只有次数要求没有内容设计",
  "bandScenes": {
   "county": {
    "title": "基层组织建设载体：活动方案只有次数要求没有内容设计",
    "body": "本机关拟实施基层组织建设载体，活动方案只有次数要求没有内容设计。需要核对方案文本、经费预算和参训名单。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核定内容设计与经费来源后批准",
     "批准内容完整的活动，其余重新设计",
     "保留方案文本、经费预算和参训名单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按次数凑活动，把开会写成全覆盖培训"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定内容设计与经费来源后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "party-building",
     "name": "基层组织建设载体",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准内容完整的活动，其余重新设计",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "party-building",
     "name": "基层组织建设载体",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留方案文本、经费预算和参训名单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按次数凑活动，把开会写成全覆盖培训",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "party-building",
  "coreKey": "project.party-building",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施基层组织建设载体，活动方案只有次数要求没有内容设计。需要核对方案文本、经费预算和参训名单。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "年度组织建设安排已下达，本月进入启动节点。",
   "stake": "活动凑数留痕，考核必查；记录失实，倒查责任。"
  },
  "genre": "brief"
 },
 {
  "id": "project.livelihood.county",
  "title": "民生实事办理工程：实事清单按往年项目照抄，征集意见未吸纳",
  "bandScenes": {
   "county": {
    "title": "民生实事办理工程：实事清单按往年项目照抄，征集意见未吸纳",
    "body": "本机关拟实施民生实事办理工程，实事清单按往年项目照抄，征集意见未吸纳。需要核对征集记录、清单依据和资金安排。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按征集意见重核清单，资金落实后批准",
     "先办意见集中的事项，其余重新征集",
     "保留征集记录、清单依据和资金安排和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "沿用旧清单，把征集程序写成已完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按征集意见重核清单，资金落实后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "livelihood",
     "name": "民生实事办理工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "先办意见集中的事项，其余重新征集",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "livelihood",
     "name": "民生实事办理工程",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留征集记录、清单依据和资金安排和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "沿用旧清单，把征集程序写成已完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "livelihood",
  "coreKey": "project.livelihood",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施民生实事办理工程，实事清单按往年项目照抄，征集意见未吸纳。需要核对征集记录、清单依据和资金安排。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "民生实事清单已公布，本月进入办理节点。",
   "stake": "进度虚报，群众看得见；管护落空，设施白建。"
  },
  "genre": "brief"
 },
 {
  "id": "project.special-campaign.city",
  "title": "市域专项斗争联动：线索台账只列了已办结的旧案",
  "bandScenes": {
   "city": {
    "title": "市域专项斗争联动：线索台账只列了已办结的旧案",
    "body": "本机关拟实施市域专项斗争联动，线索台账只列了已办结的旧案。需要核对线索来源、核查记录和移交清单。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐条核对线索来源与核查记录，核定整治范围后批准",
     "批准线索完整的整治条目，其余退回补充核查",
     "保留线索来源、核查记录和移交清单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把旧案结案数写成新战果，隐去未核查线索"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐条核对线索来源与核查记录，核定整治范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "special-campaign",
     "name": "市域专项斗争联动",
     "cluster": "justice",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准线索完整的整治条目，其余退回补充核查",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "special-campaign",
     "name": "市域专项斗争联动",
     "cluster": "justice",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留线索来源、核查记录和移交清单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把旧案结案数写成新战果，隐去未核查线索",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "special-campaign",
  "coreKey": "project.special-campaign",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施市域专项斗争联动，线索台账只列了已办结的旧案。需要核对线索来源、核查记录和移交清单。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "线索台账已移交，本月进入部署节点。",
   "stake": "战果虚报，简报留痕；线索积压，督办必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.inspection-join.city",
  "title": "市域巡察配合联动：调阅清单里有材料不在本机关保存",
  "bandScenes": {
   "city": {
    "title": "市域巡察配合联动：调阅清单里有材料不在本机关保存",
    "body": "本机关拟实施市域巡察配合联动，调阅清单里有材料不在本机关保存。需要核对调阅清单、档案目录和借阅登记。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对保存权限，按清单移交或出具说明",
     "先移交保存完整的材料，缺失项书面说明",
     "保留调阅清单、档案目录和借阅登记和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把缺失材料写成已移交，补造目录应付调阅"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核对保存权限，按清单移交或出具说明",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "inspection-join",
     "name": "市域巡察配合联动",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "先移交保存完整的材料，缺失项书面说明",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "inspection-join",
     "name": "市域巡察配合联动",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留调阅清单、档案目录和借阅登记和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把缺失材料写成已移交，补造目录应付调阅",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "inspection-join",
  "coreKey": "project.inspection-join",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "superv",
  "ownerLine": "superv",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施市域巡察配合联动，调阅清单里有材料不在本机关保存。需要核对调阅清单、档案目录和借阅登记。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "巡察组进驻通知已收到，本月进入准备节点。",
   "stake": "材料口径不实，巡视反馈必查；整改虚销号，回访必核。"
  },
  "genre": "brief"
 },
 {
  "id": "project.party-building.city",
  "title": "市域组织建设联动：活动方案只有次数要求没有内容设计",
  "bandScenes": {
   "city": {
    "title": "市域组织建设联动：活动方案只有次数要求没有内容设计",
    "body": "本机关拟实施市域组织建设联动，活动方案只有次数要求没有内容设计。需要核对方案文本、经费预算和参训名单。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核定内容设计与经费来源后批准",
     "批准内容完整的活动，其余重新设计",
     "保留方案文本、经费预算和参训名单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按次数凑活动，把开会写成全覆盖培训"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定内容设计与经费来源后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "party-building",
     "name": "市域组织建设联动",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准内容完整的活动，其余重新设计",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "party-building",
     "name": "市域组织建设联动",
     "cluster": "office_affairs",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留方案文本、经费预算和参训名单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按次数凑活动，把开会写成全覆盖培训",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "party-building",
  "coreKey": "project.party-building",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施市域组织建设联动，活动方案只有次数要求没有内容设计。需要核对方案文本、经费预算和参训名单。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "年度组织建设安排已下达，本月进入启动节点。",
   "stake": "活动凑数留痕，考核必查；记录失实，倒查责任。"
  },
  "genre": "brief"
 },
 {
  "id": "project.livelihood.city",
  "title": "市域民生实事联动：实事清单按往年项目照抄，征集意见未吸纳",
  "bandScenes": {
   "city": {
    "title": "市域民生实事联动：实事清单按往年项目照抄，征集意见未吸纳",
    "body": "本机关拟实施市域民生实事联动，实事清单按往年项目照抄，征集意见未吸纳。需要核对征集记录、清单依据和资金安排。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按征集意见重核清单，资金落实后批准",
     "先办意见集中的事项，其余重新征集",
     "保留征集记录、清单依据和资金安排和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "沿用旧清单，把征集程序写成已完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按征集意见重核清单，资金落实后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "livelihood",
     "name": "市域民生实事联动",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "先办意见集中的事项，其余重新征集",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "livelihood",
     "name": "市域民生实事联动",
     "cluster": "livelihood",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留征集记录、清单依据和资金安排和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "沿用旧清单，把征集程序写成已完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "livelihood",
  "coreKey": "project.livelihood",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施市域民生实事联动，实事清单按往年项目照抄，征集意见未吸纳。需要核对征集记录、清单依据和资金安排。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "民生实事清单已公布，本月进入办理节点。",
   "stake": "进度虚报，群众看得见；管护落空，设施白建。"
  },
  "genre": "brief"
 },
 {
  "id": "project.special-campaign.province",
  "title": "省级专项斗争督导：线索台账只列了已办结的旧案",
  "bandScenes": {
   "province": {
    "title": "省级专项斗争督导：线索台账只列了已办结的旧案",
    "body": "本机关拟实施省级专项斗争督导，线索台账只列了已办结的旧案。需要核对线索来源、核查记录和移交清单。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐条核对线索来源与核查记录，核定整治范围后批准",
     "批准线索完整的整治条目，其余退回补充核查",
     "保留线索来源、核查记录和移交清单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把旧案结案数写成新战果，隐去未核查线索"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐条核对线索来源与核查记录，核定整治范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "special-campaign",
     "name": "省级专项斗争督导",
     "cluster": "justice",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准线索完整的整治条目，其余退回补充核查",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "special-campaign",
     "name": "省级专项斗争督导",
     "cluster": "justice",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留线索来源、核查记录和移交清单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把旧案结案数写成新战果，隐去未核查线索",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "special-campaign",
  "coreKey": "project.special-campaign",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施省级专项斗争督导，线索台账只列了已办结的旧案。需要核对线索来源、核查记录和移交清单。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "线索台账已移交，本月进入部署节点。",
   "stake": "战果虚报，简报留痕；线索积压，督办必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.inspection-join.province",
  "title": "省级巡视配合督导：调阅清单里有材料不在本机关保存",
  "bandScenes": {
   "province": {
    "title": "省级巡视配合督导：调阅清单里有材料不在本机关保存",
    "body": "本机关拟实施省级巡视配合督导，调阅清单里有材料不在本机关保存。需要核对调阅清单、档案目录和借阅登记。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对保存权限，按清单移交或出具说明",
     "先移交保存完整的材料，缺失项书面说明",
     "保留调阅清单、档案目录和借阅登记和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把缺失材料写成已移交，补造目录应付调阅"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核对保存权限，按清单移交或出具说明",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "inspection-join",
     "name": "省级巡视配合督导",
     "cluster": "office_affairs",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "先移交保存完整的材料，缺失项书面说明",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "inspection-join",
     "name": "省级巡视配合督导",
     "cluster": "office_affairs",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留调阅清单、档案目录和借阅登记和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把缺失材料写成已移交，补造目录应付调阅",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "inspection-join",
  "coreKey": "project.inspection-join",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "superv",
  "ownerLine": "superv",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施省级巡视配合督导，调阅清单里有材料不在本机关保存。需要核对调阅清单、档案目录和借阅登记。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "巡察组进驻通知已收到，本月进入准备节点。",
   "stake": "材料口径不实，巡视反馈必查；整改虚销号，回访必核。"
  },
  "genre": "brief"
 },
 {
  "id": "project.party-building.province",
  "title": "省级组织建设督导：活动方案只有次数要求没有内容设计",
  "bandScenes": {
   "province": {
    "title": "省级组织建设督导：活动方案只有次数要求没有内容设计",
    "body": "本机关拟实施省级组织建设督导，活动方案只有次数要求没有内容设计。需要核对方案文本、经费预算和参训名单。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核定内容设计与经费来源后批准",
     "批准内容完整的活动，其余重新设计",
     "保留方案文本、经费预算和参训名单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按次数凑活动，把开会写成全覆盖培训"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定内容设计与经费来源后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "party-building",
     "name": "省级组织建设督导",
     "cluster": "office_affairs",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准内容完整的活动，其余重新设计",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "party-building",
     "name": "省级组织建设督导",
     "cluster": "office_affairs",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留方案文本、经费预算和参训名单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按次数凑活动，把开会写成全覆盖培训",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "party-building",
  "coreKey": "project.party-building",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施省级组织建设督导，活动方案只有次数要求没有内容设计。需要核对方案文本、经费预算和参训名单。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "年度组织建设安排已下达，本月进入启动节点。",
   "stake": "活动凑数留痕，考核必查；记录失实，倒查责任。"
  },
  "genre": "brief"
 },
 {
  "id": "project.livelihood.province",
  "title": "省级民生实事督导：实事清单按往年项目照抄，征集意见未吸纳",
  "bandScenes": {
   "province": {
    "title": "省级民生实事督导：实事清单按往年项目照抄，征集意见未吸纳",
    "body": "本机关拟实施省级民生实事督导，实事清单按往年项目照抄，征集意见未吸纳。需要核对征集记录、清单依据和资金安排。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按征集意见重核清单，资金落实后批准",
     "先办意见集中的事项，其余重新征集",
     "保留征集记录、清单依据和资金安排和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "沿用旧清单，把征集程序写成已完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按征集意见重核清单，资金落实后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "livelihood",
     "name": "省级民生实事督导",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "先办意见集中的事项，其余重新征集",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "livelihood",
     "name": "省级民生实事督导",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留征集记录、清单依据和资金安排和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "沿用旧清单，把征集程序写成已完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "livelihood",
  "coreKey": "project.livelihood",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施省级民生实事督导，实事清单按往年项目照抄，征集意见未吸纳。需要核对征集记录、清单依据和资金安排。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "民生实事清单已公布，本月进入办理节点。",
   "stake": "进度虚报，群众看得见；管护落空，设施白建。"
  },
  "genre": "brief"
 },
 {
  "id": "project.special-campaign.central",
  "title": "跨省专项斗争协作试点：线索台账只列了已办结的旧案",
  "bandScenes": {
   "central": {
    "title": "跨省专项斗争协作试点：线索台账只列了已办结的旧案",
    "body": "本机关拟实施跨省专项斗争协作试点，线索台账只列了已办结的旧案。需要核对线索来源、核查记录和移交清单。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐条核对线索来源与核查记录，核定整治范围后批准",
     "批准线索完整的整治条目，其余退回补充核查",
     "保留线索来源、核查记录和移交清单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把旧案结案数写成新战果，隐去未核查线索"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐条核对线索来源与核查记录，核定整治范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "special-campaign",
     "name": "跨省专项斗争协作试点",
     "cluster": "justice",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准线索完整的整治条目，其余退回补充核查",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "special-campaign",
     "name": "跨省专项斗争协作试点",
     "cluster": "justice",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留线索来源、核查记录和移交清单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把旧案结案数写成新战果，隐去未核查线索",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "special-campaign",
  "coreKey": "project.special-campaign",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "polaff",
  "ownerLine": "polaff",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施跨省专项斗争协作试点，线索台账只列了已办结的旧案。需要核对线索来源、核查记录和移交清单。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "线索台账已移交，本月进入部署节点。",
   "stake": "战果虚报，简报留痕；线索积压，督办必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.inspection-join.central",
  "title": "跨区域巡视协作试点：调阅清单里有材料不在本机关保存",
  "bandScenes": {
   "central": {
    "title": "跨区域巡视协作试点：调阅清单里有材料不在本机关保存",
    "body": "本机关拟实施跨区域巡视协作试点，调阅清单里有材料不在本机关保存。需要核对调阅清单、档案目录和借阅登记。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对保存权限，按清单移交或出具说明",
     "先移交保存完整的材料，缺失项书面说明",
     "保留调阅清单、档案目录和借阅登记和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把缺失材料写成已移交，补造目录应付调阅"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核对保存权限，按清单移交或出具说明",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "inspection-join",
     "name": "跨区域巡视协作试点",
     "cluster": "office_affairs",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "先移交保存完整的材料，缺失项书面说明",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "inspection-join",
     "name": "跨区域巡视协作试点",
     "cluster": "office_affairs",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留调阅清单、档案目录和借阅登记和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把缺失材料写成已移交，补造目录应付调阅",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "inspection-join",
  "coreKey": "project.inspection-join",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "superv",
  "ownerLine": "superv",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施跨区域巡视协作试点，调阅清单里有材料不在本机关保存。需要核对调阅清单、档案目录和借阅登记。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "巡察组进驻通知已收到，本月进入准备节点。",
   "stake": "材料口径不实，巡视反馈必查；整改虚销号，回访必核。"
  },
  "genre": "brief"
 },
 {
  "id": "project.party-building.central",
  "title": "跨省组织建设协作试点：活动方案只有次数要求没有内容设计",
  "bandScenes": {
   "central": {
    "title": "跨省组织建设协作试点：活动方案只有次数要求没有内容设计",
    "body": "本机关拟实施跨省组织建设协作试点，活动方案只有次数要求没有内容设计。需要核对方案文本、经费预算和参训名单。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核定内容设计与经费来源后批准",
     "批准内容完整的活动，其余重新设计",
     "保留方案文本、经费预算和参训名单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "按次数凑活动，把开会写成全覆盖培训"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "核定内容设计与经费来源后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "party-building",
     "name": "跨省组织建设协作试点",
     "cluster": "office_affairs",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准内容完整的活动，其余重新设计",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "party-building",
     "name": "跨省组织建设协作试点",
     "cluster": "office_affairs",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留方案文本、经费预算和参训名单和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "按次数凑活动，把开会写成全覆盖培训",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "office_affairs",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "party-building",
  "coreKey": "project.party-building",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施跨省组织建设协作试点，活动方案只有次数要求没有内容设计。需要核对方案文本、经费预算和参训名单。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "年度组织建设安排已下达，本月进入启动节点。",
   "stake": "活动凑数留痕，考核必查；记录失实，倒查责任。"
  },
  "genre": "brief"
 },
 {
  "id": "project.livelihood.central",
  "title": "跨省民生实事协作试点：实事清单按往年项目照抄，征集意见未吸纳",
  "bandScenes": {
   "central": {
    "title": "跨省民生实事协作试点：实事清单按往年项目照抄，征集意见未吸纳",
    "body": "本机关拟实施跨省民生实事协作试点，实事清单按往年项目照抄，征集意见未吸纳。需要核对征集记录、清单依据和资金安排。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按征集意见重核清单，资金落实后批准",
     "先办意见集中的事项，其余重新征集",
     "保留征集记录、清单依据和资金安排和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "沿用旧清单，把征集程序写成已完成"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "按征集意见重核清单，资金落实后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "livelihood",
     "name": "跨省民生实事协作试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "先办意见集中的事项，其余重新征集",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "livelihood",
     "name": "跨省民生实事协作试点",
     "cluster": "livelihood",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留征集记录、清单依据和资金安排和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "沿用旧清单，把征集程序写成已完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "livelihood",
  "coreKey": "project.livelihood",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "gov",
  "ownerLine": "gov",
  "crossLine": true,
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
   "C@party.staff",
   "C@party.inner",
   "C@disc.staff",
   "C@disc.inner",
   "D@gov",
   "E@gov",
   "M@gov",
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "本机关拟实施跨省民生实事协作试点，实事清单按往年项目照抄，征集意见未吸纳。需要核对征集记录、清单依据和资金安排。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "民生实事清单已公布，本月进入办理节点。",
   "stake": "进度虚报，群众看得见；管护落空，设施白建。"
  },
  "genre": "brief"
 },
 {
  "id": "project.execution.county",
  "title": "执行攻坚专项：终本案件台账与实际到位对不上",
  "bandScenes": {
   "county": {
    "title": "执行攻坚专项：终本案件台账与实际到位对不上",
    "body": "本机关拟实施执行攻坚专项，终本案件台账与实际到位对不上。需要核对执行台账、财产线索查控记录和案款发放凭证。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐案核对执行台账与案款发放凭证，核定攻坚范围后批准",
     "批准财产线索清晰的攻坚条目，其余退回补充查控",
     "保留执行台账、查控记录和发放凭证和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把终本案件写成实际执结，隐去未到位案款"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐案核对执行台账与案款发放凭证，核定攻坚范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "execution",
     "name": "执行攻坚专项",
     "cluster": "justice",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准财产线索清晰的攻坚条目，其余退回补充查控",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "execution",
     "name": "执行攻坚专项",
     "cluster": "justice",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留执行台账、查控记录和发放凭证和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把终本案件写成实际执结，隐去未到位案款",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "execution",
  "coreKey": "project.execution",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "crossLine": true,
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
   "issue": "本机关拟实施执行攻坚专项，终本案件台账与实际到位对不上。需要核对执行台账、财产线索查控记录和案款发放凭证。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "执行台账已移交，本月进入攻坚节点。",
   "stake": "执结虚报，当事人看得见；案款滞留，督查必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.execution.city",
  "title": "市域执行联动攻坚：终本案件台账与实际到位对不上",
  "bandScenes": {
   "city": {
    "title": "市域执行联动攻坚：终本案件台账与实际到位对不上",
    "body": "本机关拟实施市域执行联动攻坚，终本案件台账与实际到位对不上。需要核对执行台账、财产线索查控记录和案款发放凭证。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐案核对执行台账与案款发放凭证，核定攻坚范围后批准",
     "批准财产线索清晰的攻坚条目，其余退回补充查控",
     "保留执行台账、查控记录和发放凭证和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把终本案件写成实际执结，隐去未到位案款"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐案核对执行台账与案款发放凭证，核定攻坚范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "execution",
     "name": "市域执行联动攻坚",
     "cluster": "justice",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准财产线索清晰的攻坚条目，其余退回补充查控",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "execution",
     "name": "市域执行联动攻坚",
     "cluster": "justice",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留执行台账、查控记录和发放凭证和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把终本案件写成实际执结，隐去未到位案款",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "execution",
  "coreKey": "project.execution",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "crossLine": true,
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
   "issue": "本机关拟实施市域执行联动攻坚，终本案件台账与实际到位对不上。需要核对执行台账、财产线索查控记录和案款发放凭证。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "执行台账已移交，本月进入攻坚节点。",
   "stake": "执结虚报，当事人看得见；案款滞留，督查必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.execution.province",
  "title": "省级执行督导专项：终本案件台账与实际到位对不上",
  "bandScenes": {
   "province": {
    "title": "省级执行督导专项：终本案件台账与实际到位对不上",
    "body": "本机关拟实施省级执行督导专项，终本案件台账与实际到位对不上。需要核对执行台账、财产线索查控记录和案款发放凭证。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐案核对执行台账与案款发放凭证，核定攻坚范围后批准",
     "批准财产线索清晰的攻坚条目，其余退回补充查控",
     "保留执行台账、查控记录和发放凭证和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把终本案件写成实际执结，隐去未到位案款"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐案核对执行台账与案款发放凭证，核定攻坚范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "execution",
     "name": "省级执行督导专项",
     "cluster": "justice",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准财产线索清晰的攻坚条目，其余退回补充查控",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "execution",
     "name": "省级执行督导专项",
     "cluster": "justice",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留执行台账、查控记录和发放凭证和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把终本案件写成实际执结，隐去未到位案款",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "execution",
  "coreKey": "project.execution",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "crossLine": true,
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
   "issue": "本机关拟实施省级执行督导专项，终本案件台账与实际到位对不上。需要核对执行台账、财产线索查控记录和案款发放凭证。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "执行台账已移交，本月进入攻坚节点。",
   "stake": "执结虚报，当事人看得见；案款滞留，督查必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.execution.central",
  "title": "跨省执行协作试点：终本案件台账与实际到位对不上",
  "bandScenes": {
   "central": {
    "title": "跨省执行协作试点：终本案件台账与实际到位对不上",
    "body": "本机关拟实施跨省执行协作试点，终本案件台账与实际到位对不上。需要核对执行台账、财产线索查控记录和案款发放凭证。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐案核对执行台账与案款发放凭证，核定攻坚范围后批准",
     "批准财产线索清晰的攻坚条目，其余退回补充查控",
     "保留执行台账、查控记录和发放凭证和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把终本案件写成实际执结，隐去未到位案款"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐案核对执行台账与案款发放凭证，核定攻坚范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "execution",
     "name": "跨省执行协作试点",
     "cluster": "justice",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准财产线索清晰的攻坚条目，其余退回补充查控",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "execution",
     "name": "跨省执行协作试点",
     "cluster": "justice",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留执行台账、查控记录和发放凭证和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把终本案件写成实际执结，隐去未到位案款",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "execution",
  "coreKey": "project.execution",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "court",
  "ownerLine": "court",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省执行协作试点，终本案件台账与实际到位对不上。需要核对执行台账、财产线索查控记录和案款发放凭证。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "执行台账已移交，本月进入攻坚节点。",
   "stake": "执结虚报，当事人看得见；案款滞留，督查必查。"
  },
  "genre": "brief"
 },
 {
  "id": "project.public-interest.county",
  "title": "公益诉讼专项：诉前检察建议发出后没有跟进核实",
  "bandScenes": {
   "county": {
    "title": "公益诉讼专项：诉前检察建议发出后没有跟进核实",
    "body": "本机关拟实施公益诉讼专项，诉前检察建议发出后没有跟进核实。需要核对建议文书、行政机关回复和整改现场核查记录。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐件核对建议文书与回复整改记录，核定跟进范围后批准",
     "批准整改佐证完整的建议条目，其余退回补充核查",
     "保留建议文书、回复记录和核查记录和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把回复函写成整改到位，隐去未核实现场"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "county"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐件核对建议文书与回复整改记录，核定跟进范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "public-interest",
     "name": "公益诉讼专项",
     "cluster": "justice",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准整改佐证完整的建议条目，其余退回补充核查",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "public-interest",
     "name": "公益诉讼专项",
     "cluster": "justice",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留建议文书、回复记录和核查记录和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把回复函写成整改到位，隐去未核实现场",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "public-interest",
  "coreKey": "project.public-interest",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "crossLine": true,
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
   "issue": "本机关拟实施公益诉讼专项，诉前检察建议发出后没有跟进核实。需要核对建议文书、行政机关回复和整改现场核查记录。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "诉前建议台账已移交，本月进入跟进节点。",
   "stake": "整改虚报，公共利益受损；建议空转，监督失灵留痕。"
  },
  "genre": "brief"
 },
 {
  "id": "project.public-interest.city",
  "title": "市域公益诉讼联动：诉前检察建议发出后没有跟进核实",
  "bandScenes": {
   "city": {
    "title": "市域公益诉讼联动：诉前检察建议发出后没有跟进核实",
    "body": "本机关拟实施市域公益诉讼联动，诉前检察建议发出后没有跟进核实。需要核对建议文书、行政机关回复和整改现场核查记录。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐件核对建议文书与回复整改记录，核定跟进范围后批准",
     "批准整改佐证完整的建议条目，其余退回补充核查",
     "保留建议文书、回复记录和核查记录和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把回复函写成整改到位，隐去未核实现场"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "city"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐件核对建议文书与回复整改记录，核定跟进范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "public-interest",
     "name": "市域公益诉讼联动",
     "cluster": "justice",
     "size": 1.5,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准整改佐证完整的建议条目，其余退回补充核查",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "public-interest",
     "name": "市域公益诉讼联动",
     "cluster": "justice",
     "size": 1.5,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留建议文书、回复记录和核查记录和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把回复函写成整改到位，隐去未核实现场",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "public-interest",
  "coreKey": "project.public-interest",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "crossLine": true,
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
   "issue": "本机关拟实施市域公益诉讼联动，诉前检察建议发出后没有跟进核实。需要核对建议文书、行政机关回复和整改现场核查记录。本机关只决定自身职责内的实施范围，专业许可和预算调整分别由有权机关依法办理。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
   "basis": "",
   "rule": "",
   "origin": "诉前建议台账已移交，本月进入跟进节点。",
   "stake": "整改虚报，公共利益受损；建议空转，监督失灵留痕。"
  },
  "genre": "brief"
 },
 {
  "id": "project.public-interest.province",
  "title": "省级公益诉讼督导专项：诉前检察建议发出后没有跟进核实",
  "bandScenes": {
   "province": {
    "title": "省级公益诉讼督导专项：诉前检察建议发出后没有跟进核实",
    "body": "本机关拟实施省级公益诉讼督导专项，诉前检察建议发出后没有跟进核实。需要核对建议文书、行政机关回复和整改现场核查记录。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐件核对建议文书与回复整改记录，核定跟进范围后批准",
     "批准整改佐证完整的建议条目，其余退回补充核查",
     "保留建议文书、回复记录和核查记录和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把回复函写成整改到位，隐去未核实现场"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   }
  },
  "bandGate": [
   "province"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐件核对建议文书与回复整改记录，核定跟进范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "public-interest",
     "name": "省级公益诉讼督导专项",
     "cluster": "justice",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准整改佐证完整的建议条目，其余退回补充核查",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "public-interest",
     "name": "省级公益诉讼督导专项",
     "cluster": "justice",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留建议文书、回复记录和核查记录和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把回复函写成整改到位，隐去未核实现场",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "public-interest",
  "coreKey": "project.public-interest",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "crossLine": true,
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
   "issue": "本机关拟实施省级公益诉讼督导专项，诉前检察建议发出后没有跟进核实。需要核对建议文书、行政机关回复和整改现场核查记录。本级负责计划、支持条件及试点协作，地方实施通过市级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "basis": "",
   "rule": "",
   "origin": "诉前建议台账已移交，本月进入跟进节点。",
   "stake": "整改虚报，公共利益受损；建议空转，监督失灵留痕。"
  },
  "genre": "brief"
 },
 {
  "id": "project.public-interest.central",
  "title": "跨省公益诉讼协作试点：诉前检察建议发出后没有跟进核实",
  "bandScenes": {
   "central": {
    "title": "跨省公益诉讼协作试点：诉前检察建议发出后没有跟进核实",
    "body": "本机关拟实施跨省公益诉讼协作试点，诉前检察建议发出后没有跟进核实。需要核对建议文书、行政机关回复和整改现场核查记录。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐件核对建议文书与回复整改记录，核定跟进范围后批准",
     "批准整改佐证完整的建议条目，其余退回补充核查",
     "保留建议文书、回复记录和核查记录和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
     "把回复函写成整改到位，隐去未核实现场"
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
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "逐件核对建议文书与回复整改记录，核定跟进范围后批准",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "public-interest",
     "name": "跨省公益诉讼协作试点",
     "cluster": "justice",
     "size": 2,
     "next": "verified"
    }
   },
   {
    "act": "condition",
    "text": "批准整改佐证完整的建议条目，其余退回补充核查",
    "mods": {},
    "startProject": {
     "approved": true,
     "typeKey": "public-interest",
     "name": "跨省公益诉讼协作试点",
     "cluster": "justice",
     "size": 2,
     "next": "staged"
    }
   },
   {
    "act": "defer",
    "text": "保留建议文书、回复记录和核查记录和不同意见，提交有权环节复核，未获确认部分保持待核，不提前宣布阶段完成",
    "mods": {},
    "startProject": null
   },
   {
    "act": "push",
    "text": "把回复函写成整改到位，隐去未核实现场",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    },
    "startProject": null
   }
  ],
  "slots": {},
  "cluster": "justice",
  "source": "own",
  "scope": "external",
  "affair": "supervisory",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "projectType": "public-interest",
  "coreKey": "project.public-interest",
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "proc",
  "ownerLine": "proc",
  "crossLine": true,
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
   "issue": "本机关拟实施跨省公益诉讼协作试点，诉前检察建议发出后没有跟进核实。需要核对建议文书、行政机关回复和整改现场核查记录。本级负责计划、支持条件及试点协作，地方实施通过省级对接；不代替地方项目单位取得工程许可或组织现场施工。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
   "basis": "",
   "rule": "",
   "origin": "诉前建议台账已移交，本月进入跟进节点。",
   "stake": "整改虚报，公共利益受损；建议空转，监督失灵留痕。"
  },
  "genre": "brief"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
