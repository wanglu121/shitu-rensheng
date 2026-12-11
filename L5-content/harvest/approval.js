/* ============================================================================
 * L5-content/harvest/approval.js —— 审批许可语料包（第二波收割产物）
 * 由 _dev/harvest-events.js 从活跃目录原样收割：正文/选项文案不动，
 * 档位标签（tier/decide）剥除，改声明动作 act；运行时由 event-catalog.js 按位派生。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};
  ST.content.harvest["approval"] =
[
 {
  "id": "dev.C5.a",
  "line": "dev",
  "ownerLine": "dev",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 1,
  "cluster": "transport",
  "source": "own",
  "urgency": 1,
  "priority": 0,
  "decay": 1,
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
   "dept": {
    "kind": "dept"
   }
  },
  "title": "工程申请调增，新增部分缺签证",
  "body": "{project}申请调增{amount}。申请包含材料涨价与新增工程，新增部分没有完整变更签证。原审批范围仍有效，概算调整需由原审批机关决定。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对涨价依据和新增工程量，提出调整建议，报原审批机关审定"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先报证据齐全的涨价部分，新增工程等签证补齐后再报"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "把原概算和缺失签证交主管，等确定审查范围再处理"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "直接批准调增投资，让施工方按未审定的概算继续建设"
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
  "id": "dev.M3.c",
  "line": "dev",
  "ownerLine": "dev",
  "affair": "executive",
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
   "place": {
    "kind": "place"
   },
   "amount": {
    "kind": "money"
   }
  },
  "title": "片区开发方案的回购风险",
  "body": "{place}片区开发缺少已落实资本金，拟以投资人带资建设和政府分期回购补足{amount}。方案尚未形成合法财政安排，本机关需要核实投资路径并说明债务与许可风险。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实资本金、经营收益与回购条款，删去没有资金依据的兜底承诺，资金方案交财政等机关审查"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "仅建议按真实服务绩效合作，不保证投资收益，接受投资人退出的可能"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保存回购与债务风险意见，交有权环节审查，未审定不承诺实施"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "把政府兜底承诺写进平台协议，未等政府批准就要求实施"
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
  "id": "dev.M3.z",
  "line": "dev",
  "ownerLine": "dev",
  "affair": "executive",
  "phase": 3,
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
   "amount": {
    "kind": "money"
   }
  },
  "title": "产业园公共配套工程：一次建完还是分期建设",
  "body": "产业园公共配套工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按已获批完整方案组织实施产业园公共配套工程，核清招标、运行保障和验收责任，承担较高当期投入",
    "startProject": {
     "approved": true,
     "name": "产业园公共配套工程",
     "size": 2,
     "next": "solid",
     "typeKey": "industry"
    }
   },
   {
    "act": "condition",
    "mods": {},
    "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
    "startProject": {
     "approved": true,
     "name": "首期产业园公共配套工程",
     "size": 1.5,
     "next": "tight",
     "typeKey": "industry"
    }
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
   },
   {
    "act": "push",
    "advance": true,
    "mods": {
     "overreach": 1
    },
    "text": "超出已批范围继续扩建和支出，把新增部分的批准日期填到开工前"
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
  "id": "dev.E2.b",
  "line": "dev",
  "ownerLine": "dev",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 1.5,
  "cluster": "urban",
  "source": "cross",
  "urgency": 0,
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
   "dept": {
    "kind": "dept"
   },
   "days": {
    "kind": "days"
   }
  },
  "title": "专家评审意见仍有前置条件",
  "body": "{project}的技术评审意见要求补充资料，用地和环评的必要手续尚未完成。申报窗口还有{days}，本机关只能核实条件、协调合法补报，不将技术意见当成正式许可。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核齐法定前置条件再批复：按专家意见逐条建台账，把用地预审、环评公示列为批复前置，向申报部门书面说明推迟理由"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "组织合法前期准备保申报：已可开展的技术工作继续，正式批复等待法定要件，不用占位替代审批"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "申请延后申报或保留窗口：附用地与环评进度，待申报部门依法确定补报安排"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "跳前置批复开工：仅凭原则通过即允许施工，法定要件以后补"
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
  "id": "gov.E2.a",
  "line": "gov",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 2,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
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
   "subject": {
    "kind": "word"
   },
   "dept": {
    "kind": "dept"
   },
   "amount": {
    "kind": "money"
   }
  },
  "title": "刚性保障与项目排期发生冲突",
  "body": "本级政府研究必要民生、公共改造和到期债务三项安排，可用财力不足以同期满足。财政已列明合法可调范围；需研究先后次序与支持路径，专业审批仍由主责部门办理。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "比较支出底线和效益形成合法排序：会前分别谈，把排序和代价讲清楚，会上一次定"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "保到期合法债务并分期其他任务：先保到期债务，其余两个给时间表"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交财力缺口集体审议：核实工资民生、债务义务和项目效益，按预算权限确定取舍"
   },
   {
    "act": "push",
    "mods": {},
    "text": "撒小额资金换人情隐瞒剩余缺口：各给一点，谁也不得罪，缺口以后再说"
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
  ]
 },
 {
  "id": "gov.E5.b",
  "line": "gov",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 5,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 1.5,
  "cluster": "transport",
  "source": "cross",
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
   },
   "amount": {
    "kind": "money"
   },
   "dept": {
    "kind": "dept"
   }
  },
  "title": "用地、能耗与资金条件需要逐项衔接",
  "body": "{subject}拟进入实施，三项必要条件尚有缺口：合法用地、能耗安排及{amount}配套资金。主责机关各有书面意见，政府协调责任与时序，不替代专业许可。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "attr": {
     "sub": 1,
     "net": 1
    },
    "text": "会商三项要素明确合法保障责任：开一次要素保障会，三张清单当场对，缺的定人定时"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "分项准备成熟条件待全要素齐备：资金、用地及能耗各自依法申报，先完成可办前期事项，未满足开工条件不施工"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交要素缺口联席审议：各部门提供真实指标与配套状态，按权限审核后再决定实施时序"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "缺要素仍办开工并启动施工：先把项目开工仪式办了，要素慢慢补"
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
  ]
 },
 {
  "id": "gov.M3.z",
  "line": "gov",
  "ownerLine": "gov",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 2,
  "cluster": "transport",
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
   "amount": {
    "kind": "money"
   }
  },
  "title": "跨片区断头路接通工程：一次建完还是分期建设",
  "body": "跨片区断头路接通工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按已获批完整方案组织实施跨片区断头路接通工程，核清招标、运行保障和验收责任，承担较高当期投入",
    "startProject": {
     "approved": true,
     "name": "跨片区断头路接通工程",
     "size": 2,
     "next": "solid",
     "typeKey": "access"
    }
   },
   {
    "act": "condition",
    "mods": {},
    "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
    "startProject": {
     "approved": true,
     "name": "首期跨片区断头路接通工程",
     "size": 1.5,
     "next": "tight",
     "typeKey": "access"
    }
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
   },
   {
    "act": "push",
    "advance": true,
    "mods": {
     "overreach": 1
    },
    "text": "超出已批范围继续扩建和支出，把新增部分的批准日期填到开工前"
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
  ]
 },
 {
  "id": "edu.M3.z",
  "line": "edu",
  "ownerLine": "edu",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 2,
  "cluster": "livelihood",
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
   "amount": {
    "kind": "money"
   }
  },
  "title": "义务教育校舍扩建工程：一次建完还是分期建设",
  "body": "义务教育校舍扩建工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按已获批完整方案组织实施义务教育校舍扩建工程，核清招标、运行保障和验收责任，承担较高当期投入",
    "startProject": {
     "approved": true,
     "name": "义务教育校舍扩建工程",
     "size": 2,
     "next": "solid",
     "typeKey": "school"
    }
   },
   {
    "act": "condition",
    "mods": {},
    "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
    "startProject": {
     "approved": true,
     "name": "首期义务教育校舍扩建工程",
     "size": 1.5,
     "next": "tight",
     "typeKey": "school"
    }
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
   },
   {
    "act": "push",
    "advance": true,
    "mods": {
     "overreach": 1
    },
    "text": "超出已批范围继续扩建和支出，把新增部分的批准日期填到开工前"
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
  "id": "housing.M3.z",
  "line": "housing",
  "ownerLine": "housing",
  "affair": "executive",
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
   "amount": {
    "kind": "money"
   }
  },
  "title": "保障性租赁住房改建项目：一次建完还是分期建设",
  "body": "保障性租赁住房改建项目已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按已获批完整方案组织实施保障性租赁住房改建项目，核清招标、运行保障和验收责任，承担较高当期投入",
    "startProject": {
     "approved": true,
     "name": "保障性租赁住房改建项目",
     "size": 2,
     "next": "solid",
     "typeKey": "housing-renew"
    }
   },
   {
    "act": "condition",
    "mods": {},
    "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
    "startProject": {
     "approved": true,
     "name": "首期保障性租赁住房改建项目",
     "size": 1.5,
     "next": "tight",
     "typeKey": "housing-renew"
    }
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
   },
   {
    "act": "push",
    "advance": true,
    "mods": {
     "overreach": 1
    },
    "text": "超出已批范围继续扩建和支出，把新增部分的批准日期填到开工前"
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
  "id": "transport.M3.z",
  "line": "transport",
  "ownerLine": "transport",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 2,
  "cluster": "transport",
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
   "amount": {
    "kind": "money"
   }
  },
  "title": "农村危桥改建工程：一次建完还是分期建设",
  "body": "农村危桥改建工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按已获批完整方案组织实施农村危桥改建工程，核清招标、运行保障和验收责任，承担较高当期投入",
    "startProject": {
     "approved": true,
     "name": "农村危桥改建工程",
     "size": 2,
     "next": "solid",
     "typeKey": "transit"
    }
   },
   {
    "act": "condition",
    "mods": {},
    "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
    "startProject": {
     "approved": true,
     "name": "首期农村危桥改建工程",
     "size": 1.5,
     "next": "tight",
     "typeKey": "transit"
    }
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
   },
   {
    "act": "push",
    "advance": true,
    "mods": {
     "overreach": 1
    },
    "text": "超出已批范围继续扩建和支出，把新增部分的批准日期填到开工前"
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
  "id": "agri.M3.z",
  "line": "water",
  "ownerLine": "water",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 2,
  "cluster": "agri_water",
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
   "amount": {
    "kind": "money"
   }
  },
  "title": "灌区节水改造工程：一次建完还是分期建设",
  "body": "灌区节水改造工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按已获批完整方案组织实施灌区节水改造工程，核清招标、运行保障和验收责任，承担较高当期投入",
    "startProject": {
     "approved": true,
     "name": "灌区节水改造工程",
     "size": 2,
     "next": "solid",
     "typeKey": "water-network"
    }
   },
   {
    "act": "condition",
    "mods": {},
    "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
    "startProject": {
     "approved": true,
     "name": "首期灌区节水改造工程",
     "size": 1.5,
     "next": "tight",
     "typeKey": "water-network"
    }
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
   },
   {
    "act": "push",
    "advance": true,
    "mods": {
     "overreach": 1
    },
    "text": "超出已批范围继续扩建和支出，把新增部分的批准日期填到开工前"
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
  "id": "culture.M3.z",
  "line": "culture",
  "ownerLine": "culture",
  "affair": "executive",
  "phase": 3,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "size": 2,
  "cluster": "culture",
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
   "amount": {
    "kind": "money"
   }
  },
  "title": "文物修缮保护工程：一次建完还是分期建设",
  "body": "文物修缮保护工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "按已获批完整方案组织实施文物修缮保护工程，核清招标、运行保障和验收责任，承担较高当期投入",
    "startProject": {
     "approved": true,
     "name": "文物修缮保护工程",
     "size": 2,
     "next": "solid",
     "typeKey": "library"
    }
   },
   {
    "act": "condition",
    "mods": {},
    "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
    "startProject": {
     "approved": true,
     "name": "首期文物修缮保护工程",
     "size": 1.5,
     "next": "tight",
     "typeKey": "library"
    }
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
   },
   {
    "act": "push",
    "advance": true,
    "mods": {
     "overreach": 1
    },
    "text": "超出已批范围继续扩建和支出，把新增部分的批准日期填到开工前"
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
  "id": "govofficef.C4.a",
  "source": "own",
  "cluster": "office_affairs",
  "title": "机关用房调剂，两个单位都说自己没有空房",
  "body": "出租使用、借用和长期空置没有分开登记，调入单位下月就要搬迁。",
  "opts": [
   {
    "act": "verify",
    "text": "核查房屋实际占用和权属，按标准优先启用闲置房并复核交接",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排满足最低办公条件的房间，争议空间分期调剂",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "据实整理未明权属和用房缺口，报请按权限核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把借用房写成空置直接调拨，等占用单位来反映再说",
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
  "id": "dataf.C4.b",
  "source": "bureau",
  "cluster": "statistics",
  "title": "人口抽样缺了几片新建小区",
  "body": "抽样名单登记时这些楼还空着，现在交房半年。追加访问会多占一周。",
  "opts": [
   {
    "act": "verify",
    "text": "修订抽样框并补访遗漏片区，核算每层样本权重",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补访住户最多的片区，对余下偏差公开说明区间",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "呈报抽样覆盖缺口，申请延期确认，现结果标作初步",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把新小区复制成相邻楼栋样本，直接报调查完整",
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
  "id": "officenew.C4.volunteers",
  "source": "own",
  "cluster": "office_affairs",
  "title": "志愿服务名册有人只登记没到场",
  "body": "需求集中于老旧小区独居居民；现场值班记录只覆盖排班的一半。",
  "opts": [
   {
    "act": "verify",
    "text": "分别核对排班、到场和服务回执，补空岗并按实际服务填报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障探访频率最低的片区，其余排下一轮并通知居民",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "锁定登记和签到差异，交项目主办复查统计口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用排班表当签到记录，按全员到场报完成",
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
  "id": "officenew.C4.disclosure",
  "source": "people",
  "cluster": "office_affairs",
  "title": "本人要求纠正机关档案利用登记的错误姓名",
  "body": "档案原件未出错，利用登记的同名人员被合并，已造成借阅权限被暂停。",
  "opts": [
   {
    "act": "verify",
    "text": "核验原申请和身份授权，分开登记，恢复正确的查阅范围并留痕",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先纠正导致权限暂停的登记，其余同名档案安排复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "固定原记录与本人申请，交档案负责人核定更正范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用另一个人的编号直接覆盖，不保留修改记录",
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
  "id": "officenew.C4.feed",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "委员会会议形成意见，政府承办回执把建议写成审批",
  "body": "会议只要求完善报告，回执却表示政府项目已同意建设。",
  "opts": [
   {
    "act": "verify",
    "text": "校对纪要和部门回执，明确重新论证要求，审批事项交有权政府机关",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正授权误读并停止有关安排，其他会后任务正常督办",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存两版表述，分别提交双方签发人核清后再更新任务单",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "维持回执，拿委员会会议纪要当成项目实施批复",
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
  "id": "policynew.C4.draft",
  "source": "own",
  "cluster": "office_affairs",
  "title": "重要政策报告引用了一份未审定的征求意见稿",
  "body": "资料注明正在征求意见，文稿把其中的实施日期写成已定。",
  "opts": [
   {
    "act": "verify",
    "text": "向起草机关核对效力与发布时间，替换依据并注明仍待审事项",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "删除未核实施日，先提交其余有据段落，接受结论暂不完整",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "附原稿状态和引用出处，报请审稿人确认可用范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "去掉资料水印，让征求意见稿看起来已经印发",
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
  "id": "policynew.C4.target",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "上级要写入报告的试点指标，各地分母定义不同",
  "body": "有的按常住人口，有的按实际登记服务量，看起来成效差一倍。",
  "opts": [
   {
    "act": "verify",
    "text": "核准指标定义，补采可比分母后重算，不比较缺乏依据的地区",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提交分母一致地区的结论，其余附适用限制",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留各地原表并请上级统一口径，暂不引用排名",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "采用达标率较高的一套定义替所有地区补表",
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
  "id": "dutypersonnelnew.C4.medical",
  "source": "people",
  "cluster": "office_affairs",
  "title": "母婴照护假申请被算成了普通事假",
  "body": "系统未更新假别，审批人与申请人对政策实施日有不同理解。",
  "opts": [
   {
    "act": "verify",
    "text": "核对生效文件和用假区间，补正适用假别并重算考勤",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先锁定临近工资发放的月份，其余逐月核对",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "完整保留申请和记账凭证，报人事主管核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将审批日期改到政策实施后，直接改为已依法享受",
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
  "id": "dutyofficenew.C4.file",
  "source": "own",
  "cluster": "office_affairs",
  "title": "借出的案卷今天应归还，库房只有一张空盒",
  "body": "借阅登记没有经手人签字，另一个科室说只取走了一张复印件。",
  "opts": [
   {
    "act": "verify",
    "text": "对照借阅、影印和入库记录追索卷宗，逐页核验并更正流转记录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复可核材料的利用，缺页保留追索期限并通知申请人",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存空盒、登记与钥匙记录，提请档案责任人核查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "照旧销记归还，把缺卷写成正在扫描",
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
  ]
 },
 {
  "id": "dutyofficenew.C4.access",
  "source": "people",
  "cluster": "office_affairs",
  "title": "群众材料在收件和值班两本登记中不一致",
  "body": "一册记三件，一册仅记两件，申请人需要第三份材料的签收凭证。",
  "opts": [
   {
    "act": "verify",
    "text": "查收文和当日回执补核第三件，纠正签收信息并联系承办岗位",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已有两件，余下一件书面告知补核期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录申请人凭证和缺录差异，交办公室核查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求对方重交材料，以新日期代替旧签收日期",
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
  ]
 },
 {
  "id": "dutyofficenew.C4.rooms",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "上级核对办公用房，一间会议室每天被当办公室使用",
  "body": "房屋用途底账沿用最初登记，家具和使用记录表明长期占用。",
  "opts": [
   {
    "act": "verify",
    "text": "复核用途、面积与实际人员，核定整改方案并按实报送",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复可调剂会议空间，长期布局另编调整方案",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留使用记录和现场图，请机关事务主管核定口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "检查当天搬走桌子，按长期会议使用报完",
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
  ]
 },
 {
  "id": "technew.C4.mark",
  "source": "cross",
  "cluster": "tech",
  "title": "同一地理标志的授权名单有两个版本",
  "body": "产地企业的许可生产批次在一个版本中有，在另一个版本中已停。",
  "opts": [
   {
    "act": "verify",
    "text": "协调核对权利人授权、批次和使用地点，复核后更新可用范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公布一致授权名单，争议批次继续暂停用标",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交两套授权及异议，请有权机构审查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用较长名单覆盖另一版，维持所有产品标注",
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
  "id": "propnew.C4.copyright",
  "source": "people",
  "cluster": "culture",
  "title": "本地作者发现出版物再版沿用了过期授权",
  "body": "主编说新版只是重印，实体合同只有首版发行许可。",
  "opts": [
   {
    "act": "verify",
    "text": "核查版权合同、出货及印量，督促停止争议发行并按权限处理",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核有独立授权的篇目，争议内容暂停传播",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记权利证明和出版记录，依程序移送认定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让出版社补写授权日期，按首版合同继续印",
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
  "id": "mcanew.C4.service",
  "source": "own",
  "cluster": "livelihood",
  "title": "保护困境儿童的转介流程没有规定回执负责人",
  "body": "试点医疗与学校负责发现线索，民政系统可以登记，但发出后没人确认是否有人接手。",
  "opts": [
   {
    "act": "verify",
    "text": "对照法定职责明确受理、回执和紧急处置接口，逐点验证转介能闭环",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先上线紧急线索的回执规则，常规接口按办理量分批调整",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "报交转介实例和职责争点，申请明确正式回执责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用系统已发送当作线索已接手，按转介完成率出表",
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
  ]
 },
 {
  "id": "mcanew.C4.records",
  "source": "own",
  "cluster": "livelihood",
  "title": "一批社会组织登记注销后仍计入服务资源目录",
  "body": "台账记录年检时是有效状态，新增名录按年检结果自动继承。",
  "opts": [
   {
    "act": "verify",
    "text": "校对登记效力、服务合同及使用人群，督促更新目录并安排可用替代资源",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先下架影响在办服务的条目，其他按分批核验表处理",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记原目录版本和已注销证明，报主管复核数据会签流程",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "删去注销日期并保持全量展示，维持原服务覆盖数",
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
  ]
 },
 {
  "id": "govnew.C4.school",
  "source": "people",
  "cluster": "livelihood",
  "title": "临时安置区居民仍按原址登记公共服务",
  "body": "项目主体已交付，新旧地址分在两个服务单元，入学和基本医疗都在互相核对。",
  "opts": [
   {
    "act": "verify",
    "text": "协调民政、教育、卫健同步核实迁入及服务承接，把名单与实际开通逐户核对",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办临近入学和就医的家庭，剩余按凭证到位安排批次",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记地址和服务差异，提请本级处理两地衔接，权利仍依主管机关核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求按文件印发日期报各项服务已开通",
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
  "id": "npcnew.C4.review",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "上级备案审查提示两地对同一种办事资格规定不同",
  "body": "比对发现一地文件已修订，另一地仍在更新，现行有效文件需要逐件核验。",
  "opts": [
   {
    "act": "verify",
    "text": "对照文件效力和授权范围形成审查意见，推动适当纠正并复核执行",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理已影响在办申请的冲突，余下规范性文件按清单分期审查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记政策差异及适用对象，报备案审查机构确认管辖",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "在送审表上把两地文本标成完全一致，跳过冲突核对",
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
  "id": "natresnew.C4.easement",
  "source": "cross",
  "cluster": "urban",
  "title": "地下管廊权属登记图和路面交付图用的基点不同",
  "body": "住建交付线与土地权属图差出一小段，运营单位说现场管线已接通。",
  "opts": [
   {
    "act": "verify",
    "text": "会同建设与测绘机构复测基点，厘清权属和维护边界后登记",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先登记两图重合的独立段，其余留置并约复测",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留两图与施工基准，向有权登记机关申请核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用运营单位管线图覆盖法定权属图，先发全部权属文件",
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
  "id": "tobacconew.C4.inventory",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "专营货源分配单把暂停营业的门店也列入保供",
  "body": "门店许可证仍有效，但经营地暂停营业，相关批次已到仓未办理签领。",
  "opts": [
   {
    "act": "verify",
    "text": "核对营业状态、许可和分配规则，调整货源去向并由门店确认",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理有实际签领条件的门店，暂停名单分批确认",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存分配数据和停业凭证，请专卖业务负责人审核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将停业门店写成已签领，实际货源转给熟悉的零售户",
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
  ]
 },
 {
  "id": "culturenew.C4.licence",
  "source": "own",
  "cluster": "culture",
  "title": "娱乐场所换证使用了尚未确认的主体资格",
  "body": "申报文件与实控人核验不一致，经营方希望先换证再修改登记。",
  "opts": [
   {
    "act": "verify",
    "text": "核对适用的换证条件和申请主体，补完合法审核后据实作出意见",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核已具备的条件，保留补正窗口，接受换证进度延后",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记材料差异，请有权窗口作出是否补正或暂缓的决定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "跳过主体资格审查直接发证，把未核资格记成已审合格",
    "advance": true,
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
  ]
 },
 {
  "id": "devnew.C4.weight",
  "source": "people",
  "cluster": "commerce_soe",
  "title": "农贸摊主发现同一批公平秤有两种校准标识",
  "body": "过检证书还在有效期，一处服务台的砝码无法对应登记编号，顾客要求复称。",
  "opts": [
   {
    "act": "verify",
    "text": "核实计量器具和校准证书，依法复测并向市场公布有效复称点",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先停用未能核实的秤，保留通过复测的服务台，其他设备分批核验",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存设备清单和市民复称记录，提请有权计量人员进行复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把另一台秤的标识补贴过来，按检查全部通过回复",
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
  "id": "orgnew.C4.rules",
  "source": "own",
  "cluster": "office_affairs",
  "title": "机构职能核对发现同一审批事项被两个下级机构都写成自己主办",
  "body": "申报材料分别引用早期通知和最新职责方案，政务受理端已经收到两种答复。",
  "opts": [
   {
    "act": "verify",
    "text": "核对现行职责文件和办件交接，分别确认会商与承办权限并跟踪纠偏",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先改正对外告知里的冲突，内设职责重新审议后再同步名录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录引用文件和具体冲突，提请有权机关按机构程序明确责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "按较早文件修改两单位发文口径，不报告职责重叠",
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
  "id": "gov.F4.3.0",
  "title": "公开事项协调：说法对不上",
  "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：各部门引用的正式附件版本不同，公众无法判断有效规则。这周就要答复，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "公开事项协调：说法对不上",
    "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：各部门引用的正式附件版本不同，公众无法判断有效规则。这周就要答复，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "公开事项协调：说法对不上",
    "body": "本级主管部门送来的两份资料对不上：各部门引用的正式附件版本不同，公众无法判断有效规则。这周就要答复，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公开事项协调：说法对不上",
    "body": "本级主管部门及相关县级政府送来的两份资料对不上：各部门引用的正式附件版本不同，公众无法判断有效规则。这周就要答复，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政务公开专项检查：说法对不上",
    "body": "相关市级政府及本级主管部门送来的两份资料对不上：各部门引用的正式附件版本不同，公众无法判断有效规则。这周就要答复，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政务公开标准衔接：说法对不上",
    "body": "相关省级政府及中央有关部门送来的两份资料对不上：各部门引用的正式附件版本不同，公众无法判断有效规则。这周就要答复，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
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
    "text": "核对有效版本和公开范围，由发文机关澄清修订",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  ]
 },
 {
  "id": "gov.F4.3.1",
  "title": "公开事项协调：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。人手只够做一部分，你打算怎么安排？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "公开事项协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。人手只够做一部分，你打算怎么安排？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，再安排剩下的工作",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "公开事项协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。人手只够做一部分，你打算怎么安排？\n依据：发文编号、审定稿与公开记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，再安排剩下的工作",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公开事项协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。人手只够做一部分，你打算怎么安排？\n依据：发文编号、审定稿与公开记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，再安排剩下的工作",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政务公开专项检查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。人手只够做一部分，你打算怎么安排？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，再安排剩下的工作",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政务公开标准衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。人手只够做一部分，你打算怎么安排？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，再安排剩下的工作",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文编号、审定稿与公开记录",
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
    "text": "核对有效版本和公开范围，由发文机关澄清修订，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 1,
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
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "gov.F4.3.3",
  "title": "公开事项协调：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：各部门引用的正式附件版本不同，公众无法判断有效规则。工作卡在这里，等你拿主意。\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "公开事项协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：各部门引用的正式附件版本不同，公众无法判断有效规则。工作卡在这里，等你拿主意。\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，把双方分歧说清楚",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "公开事项协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：各部门引用的正式附件版本不同，公众无法判断有效规则。工作卡在这里，等你拿主意。\n依据：发文编号、审定稿与公开记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，把双方分歧说清楚",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公开事项协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：各部门引用的正式附件版本不同，公众无法判断有效规则。工作卡在这里，等你拿主意。\n依据：发文编号、审定稿与公开记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，把双方分歧说清楚",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域政务公开专项检查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：各部门引用的正式附件版本不同，公众无法判断有效规则。工作卡在这里，等你拿主意。\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，把双方分歧说清楚",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国政务公开标准衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：各部门引用的正式附件版本不同，公众无法判断有效规则。工作卡在这里，等你拿主意。\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，把双方分歧说清楚",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文编号、审定稿与公开记录",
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
    "text": "核对有效版本和公开范围，由发文机关澄清修订，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {
   "place": {
    "kind": "place"
   }
  },
  "portfolio": true,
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
  "id": "gov.F4.3.4",
  "title": "公开事项协调：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：各部门引用的正式附件版本不同，公众无法判断有效规则。这周还得说明情况，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "公开事项协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各部门引用的正式附件版本不同，公众无法判断有效规则。这周还得说明情况，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，如实说明还没弄清的地方",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "公开事项协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各部门引用的正式附件版本不同，公众无法判断有效规则。这周还得说明情况，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，如实说明还没弄清的地方",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公开事项协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各部门引用的正式附件版本不同，公众无法判断有效规则。这周还得说明情况，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，如实说明还没弄清的地方",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域政务公开专项检查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各部门引用的正式附件版本不同，公众无法判断有效规则。这周还得说明情况，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，如实说明还没弄清的地方",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国政务公开标准衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各部门引用的正式附件版本不同，公众无法判断有效规则。这周还得说明情况，你准备怎么办？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，如实说明还没弄清的地方",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文编号、审定稿与公开记录",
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
    "text": "核对有效版本和公开范围，由发文机关澄清修订，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "gov.F4.3.5",
  "title": "公开事项协调：现在能算办完吗",
  "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。有人建议先算完成、以后再补，你会怎么选？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "公开事项协调：现在能算办完吗",
    "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。有人建议先算完成、以后再补，你会怎么选？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，没做完就继续处理",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "公开事项协调：现在能算办完吗",
    "body": "本级主管部门说事情已经办完，你却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。有人建议先算完成、以后再补，你会怎么选？\n依据：发文编号、审定稿与公开记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，没做完就继续处理",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公开事项协调：现在能算办完吗",
    "body": "本级主管部门及相关县级政府说事情已经办完，你却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。有人建议先算完成、以后再补，你会怎么选？\n依据：发文编号、审定稿与公开记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，没做完就继续处理",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域政务公开专项检查：现在能算办完吗",
    "body": "相关市级政府及本级主管部门说事情已经办完，你却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。有人建议先算完成、以后再补，你会怎么选？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，没做完就继续处理",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国政务公开标准衔接：现在能算办完吗",
    "body": "相关省级政府及中央有关部门说事情已经办完，你却发现：各部门引用的正式附件版本不同，公众无法判断有效规则。有人建议先算完成、以后再补，你会怎么选？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，没做完就继续处理",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文编号、审定稿与公开记录",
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
    "text": "核对有效版本和公开范围，由发文机关澄清修订，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 5,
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
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "pub.F4.3.0",
  "title": "涉案财物管理：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：交接清单缺少实际保管状态，登记数与库存数不符。这周就要答复，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "涉案财物管理：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：交接清单缺少实际保管状态，登记数与库存数不符。这周就要答复，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "涉案财物管理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：交接清单缺少实际保管状态，登记数与库存数不符。这周就要答复，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "涉案财物管理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：交接清单缺少实际保管状态，登记数与库存数不符。这周就要答复，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域涉案财物监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：交接清单缺少实际保管状态，登记数与库存数不符。这周就要答复，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国涉案财物管理规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：交接清单缺少实际保管状态，登记数与库存数不符。这周就要答复，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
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
    "text": "逐项核验财物去向，保留权利救济与移交记录",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "pub.F4.3.1",
  "title": "涉案财物管理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：交接清单缺少实际保管状态，登记数与库存数不符。人手只够做一部分，你打算怎么安排？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "涉案财物管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单缺少实际保管状态，登记数与库存数不符。人手只够做一部分，你打算怎么安排？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，再安排剩下的工作",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "涉案财物管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单缺少实际保管状态，登记数与库存数不符。人手只够做一部分，你打算怎么安排？\n依据：扣押清单、交接签字与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，再安排剩下的工作",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "涉案财物管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单缺少实际保管状态，登记数与库存数不符。人手只够做一部分，你打算怎么安排？\n依据：扣押清单、交接签字与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，再安排剩下的工作",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域涉案财物监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单缺少实际保管状态，登记数与库存数不符。人手只够做一部分，你打算怎么安排？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，再安排剩下的工作",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国涉案财物管理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单缺少实际保管状态，登记数与库存数不符。人手只够做一部分，你打算怎么安排？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，再安排剩下的工作",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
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
    "text": "逐项核验财物去向，保留权利救济与移交记录，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "pub.F4.3.3",
  "title": "涉案财物管理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：交接清单缺少实际保管状态，登记数与库存数不符。工作卡在这里，等你拿主意。\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "涉案财物管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单缺少实际保管状态，登记数与库存数不符。工作卡在这里，等你拿主意。\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，把双方分歧说清楚",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "涉案财物管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单缺少实际保管状态，登记数与库存数不符。工作卡在这里，等你拿主意。\n依据：扣押清单、交接签字与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，把双方分歧说清楚",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "涉案财物管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单缺少实际保管状态，登记数与库存数不符。工作卡在这里，等你拿主意。\n依据：扣押清单、交接签字与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，把双方分歧说清楚",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域涉案财物监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单缺少实际保管状态，登记数与库存数不符。工作卡在这里，等你拿主意。\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，把双方分歧说清楚",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国涉案财物管理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单缺少实际保管状态，登记数与库存数不符。工作卡在这里，等你拿主意。\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，把双方分歧说清楚",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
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
    "text": "逐项核验财物去向，保留权利救济与移交记录，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "pub.F4.3.4",
  "title": "涉案财物管理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：交接清单缺少实际保管状态，登记数与库存数不符。这周还得说明情况，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "涉案财物管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单缺少实际保管状态，登记数与库存数不符。这周还得说明情况，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "涉案财物管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单缺少实际保管状态，登记数与库存数不符。这周还得说明情况，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "涉案财物管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单缺少实际保管状态，登记数与库存数不符。这周还得说明情况，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域涉案财物监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单缺少实际保管状态，登记数与库存数不符。这周还得说明情况，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国涉案财物管理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单缺少实际保管状态，登记数与库存数不符。这周还得说明情况，你准备怎么办？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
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
    "text": "逐项核验财物去向，保留权利救济与移交记录，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "pub.F4.3.5",
  "title": "涉案财物管理：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：交接清单缺少实际保管状态，登记数与库存数不符。有人建议先算完成、以后再补，你会怎么选？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "涉案财物管理：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：交接清单缺少实际保管状态，登记数与库存数不符。有人建议先算完成、以后再补，你会怎么选？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，没做完就继续处理",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "涉案财物管理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：交接清单缺少实际保管状态，登记数与库存数不符。有人建议先算完成、以后再补，你会怎么选？\n依据：扣押清单、交接签字与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，没做完就继续处理",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "涉案财物管理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：交接清单缺少实际保管状态，登记数与库存数不符。有人建议先算完成、以后再补，你会怎么选？\n依据：扣押清单、交接签字与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，没做完就继续处理",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域涉案财物监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：交接清单缺少实际保管状态，登记数与库存数不符。有人建议先算完成、以后再补，你会怎么选？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，没做完就继续处理",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国涉案财物管理规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：交接清单缺少实际保管状态，登记数与库存数不符。有人建议先算完成、以后再补，你会怎么选？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，没做完就继续处理",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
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
    "text": "逐项核验财物去向，保留权利救济与移交记录，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "hrss.F4.5.0",
  "title": "工伤保障衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周就要答复，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "工伤保障衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周就要答复，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "工伤保障衔接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周就要答复，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域工伤服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周就要答复，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国工伤保险服务规则修订：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周就要答复，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "认定资料、服务申请与责任协议",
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
    "text": "核清认定、待遇和康复各自权限，依法衔接服务",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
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
   "line": "hrss",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "hrss",
  "ownerLine": "hrss",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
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
  "id": "hrss.F4.5.1",
  "title": "工伤保障衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。人手只够做一部分，你打算怎么安排？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "工伤保障衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。人手只够做一部分，你打算怎么安排？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，再安排剩下的工作",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "工伤保障衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。人手只够做一部分，你打算怎么安排？\n依据：认定资料、服务申请与责任协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，再安排剩下的工作",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域工伤服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。人手只够做一部分，你打算怎么安排？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，再安排剩下的工作",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国工伤保险服务规则修订：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。人手只够做一部分，你打算怎么安排？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，再安排剩下的工作",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "认定资料、服务申请与责任协议",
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
    "text": "核清认定、待遇和康复各自权限，依法衔接服务，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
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
   "line": "hrss",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "hrss",
  "ownerLine": "hrss",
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
  "id": "hrss.F4.5.3",
  "title": "工伤保障衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：转介康复时没有明确费用与服务责任，待遇办理被来回推转。工作卡在这里，等你拿主意。\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "工伤保障衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转介康复时没有明确费用与服务责任，待遇办理被来回推转。工作卡在这里，等你拿主意。\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，把双方分歧说清楚",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "工伤保障衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转介康复时没有明确费用与服务责任，待遇办理被来回推转。工作卡在这里，等你拿主意。\n依据：认定资料、服务申请与责任协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，把双方分歧说清楚",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域工伤服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转介康复时没有明确费用与服务责任，待遇办理被来回推转。工作卡在这里，等你拿主意。\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，把双方分歧说清楚",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国工伤保险服务规则修订：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转介康复时没有明确费用与服务责任，待遇办理被来回推转。工作卡在这里，等你拿主意。\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，把双方分歧说清楚",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "认定资料、服务申请与责任协议",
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
    "text": "核清认定、待遇和康复各自权限，依法衔接服务，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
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
   "line": "hrss",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "business",
  "line": "hrss",
  "ownerLine": "hrss",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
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
  "id": "hrss.F4.5.4",
  "title": "工伤保障衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周还得说明情况，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "工伤保障衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周还得说明情况，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，如实说明还没弄清的地方",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "工伤保障衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周还得说明情况，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，如实说明还没弄清的地方",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域工伤服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周还得说明情况，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，如实说明还没弄清的地方",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国工伤保险服务规则修订：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转介康复时没有明确费用与服务责任，待遇办理被来回推转。这周还得说明情况，你准备怎么办？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，如实说明还没弄清的地方",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "认定资料、服务申请与责任协议",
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
    "text": "核清认定、待遇和康复各自权限，依法衔接服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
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
   "line": "hrss",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "hrss",
  "ownerLine": "hrss",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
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
  "id": "hrss.F4.5.5",
  "title": "工伤保障衔接：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。有人建议先算完成、以后再补，你会怎么选？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "工伤保障衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。有人建议先算完成、以后再补，你会怎么选？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，没做完就继续处理",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "工伤保障衔接：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。有人建议先算完成、以后再补，你会怎么选？\n依据：认定资料、服务申请与责任协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，没做完就继续处理",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域工伤服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。有人建议先算完成、以后再补，你会怎么选？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，没做完就继续处理",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国工伤保险服务规则修订：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。有人建议先算完成、以后再补，你会怎么选？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，没做完就继续处理",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "认定资料、服务申请与责任协议",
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
    "text": "核清认定、待遇和康复各自权限，依法衔接服务，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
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
   "line": "hrss",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "hrss",
  "ownerLine": "hrss",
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
  "id": "natres.F4.0.0",
  "title": "土地登记纠错：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：历史编码变更后两份记录指向同一权属，未保留更正链条。这周就要答复，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "土地登记纠错：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：历史编码变更后两份记录指向同一权属，未保留更正链条。这周就要答复，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "土地登记纠错：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：历史编码变更后两份记录指向同一权属，未保留更正链条。这周就要答复，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域不动产登记质量监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：历史编码变更后两份记录指向同一权属，未保留更正链条。这周就要答复，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国不动产登记规则衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：历史编码变更后两份记录指向同一权属，未保留更正链条。这周就要答复，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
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
    "text": "依法核清权属和版本关系，保留异议与更正程序",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "natres.F4.0.1",
  "title": "土地登记纠错：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。人手只够做一部分，你打算怎么安排？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "土地登记纠错：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。人手只够做一部分，你打算怎么安排？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，再安排剩下的工作",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "土地登记纠错：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。人手只够做一部分，你打算怎么安排？\n依据：权属来源、地籍资料与历史版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，再安排剩下的工作",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域不动产登记质量监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。人手只够做一部分，你打算怎么安排？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，再安排剩下的工作",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国不动产登记规则衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。人手只够做一部分，你打算怎么安排？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，再安排剩下的工作",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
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
    "text": "依法核清权属和版本关系，保留异议与更正程序，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "natres.F4.0.3",
  "title": "土地登记纠错：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：历史编码变更后两份记录指向同一权属，未保留更正链条。工作卡在这里，等你拿主意。\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "土地登记纠错：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：历史编码变更后两份记录指向同一权属，未保留更正链条。工作卡在这里，等你拿主意。\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，把双方分歧说清楚",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "土地登记纠错：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：历史编码变更后两份记录指向同一权属，未保留更正链条。工作卡在这里，等你拿主意。\n依据：权属来源、地籍资料与历史版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，把双方分歧说清楚",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域不动产登记质量监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：历史编码变更后两份记录指向同一权属，未保留更正链条。工作卡在这里，等你拿主意。\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，把双方分歧说清楚",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国不动产登记规则衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：历史编码变更后两份记录指向同一权属，未保留更正链条。工作卡在这里，等你拿主意。\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，把双方分歧说清楚",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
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
    "text": "依法核清权属和版本关系，保留异议与更正程序，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "natres.F4.0.4",
  "title": "土地登记纠错：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：历史编码变更后两份记录指向同一权属，未保留更正链条。这周还得说明情况，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "土地登记纠错：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：历史编码变更后两份记录指向同一权属，未保留更正链条。这周还得说明情况，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，如实说明还没弄清的地方",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "土地登记纠错：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：历史编码变更后两份记录指向同一权属，未保留更正链条。这周还得说明情况，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，如实说明还没弄清的地方",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域不动产登记质量监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：历史编码变更后两份记录指向同一权属，未保留更正链条。这周还得说明情况，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，如实说明还没弄清的地方",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国不动产登记规则衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：历史编码变更后两份记录指向同一权属，未保留更正链条。这周还得说明情况，你准备怎么办？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，如实说明还没弄清的地方",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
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
    "text": "依法核清权属和版本关系，保留异议与更正程序，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "natres.F4.0.5",
  "title": "土地登记纠错：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。有人建议先算完成、以后再补，你会怎么选？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "土地登记纠错：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。有人建议先算完成、以后再补，你会怎么选？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，没做完就继续处理",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "土地登记纠错：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。有人建议先算完成、以后再补，你会怎么选？\n依据：权属来源、地籍资料与历史版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，没做完就继续处理",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域不动产登记质量监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。有人建议先算完成、以后再补，你会怎么选？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，没做完就继续处理",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国不动产登记规则衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：历史编码变更后两份记录指向同一权属，未保留更正链条。有人建议先算完成、以后再补，你会怎么选？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，没做完就继续处理",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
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
    "text": "依法核清权属和版本关系，保留异议与更正程序，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "mee.F4.3.0",
  "title": "固废处置监督：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：接收回执只有签收数量，没有核实合法处理去向。这周就要答复，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "固废处置监督：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：接收回执只有签收数量，没有核实合法处理去向。这周就要答复，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "固废处置监督：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：接收回执只有签收数量，没有核实合法处理去向。这周就要答复，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域固废转移监管：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：接收回执只有签收数量，没有核实合法处理去向。这周就要答复，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省固废转移规则衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：接收回执只有签收数量，没有核实合法处理去向。这周就要答复，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "转移联单、资质范围与处置记录",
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
    "text": "依法核实接收与处理，保留全过程去向证据",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mee.F4.3.1",
  "title": "固废处置监督：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：接收回执只有签收数量，没有核实合法处理去向。人手只够做一部分，你打算怎么安排？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "固废处置监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接收回执只有签收数量，没有核实合法处理去向。人手只够做一部分，你打算怎么安排？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，再安排剩下的工作",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "固废处置监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接收回执只有签收数量，没有核实合法处理去向。人手只够做一部分，你打算怎么安排？\n依据：转移联单、资质范围与处置记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，再安排剩下的工作",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域固废转移监管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接收回执只有签收数量，没有核实合法处理去向。人手只够做一部分，你打算怎么安排？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，再安排剩下的工作",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省固废转移规则衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接收回执只有签收数量，没有核实合法处理去向。人手只够做一部分，你打算怎么安排？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，再安排剩下的工作",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "转移联单、资质范围与处置记录",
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
    "text": "依法核实接收与处理，保留全过程去向证据，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mee.F4.3.3",
  "title": "固废处置监督：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：接收回执只有签收数量，没有核实合法处理去向。工作卡在这里，等你拿主意。\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "固废处置监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：接收回执只有签收数量，没有核实合法处理去向。工作卡在这里，等你拿主意。\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，把双方分歧说清楚",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "固废处置监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：接收回执只有签收数量，没有核实合法处理去向。工作卡在这里，等你拿主意。\n依据：转移联单、资质范围与处置记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，把双方分歧说清楚",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域固废转移监管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：接收回执只有签收数量，没有核实合法处理去向。工作卡在这里，等你拿主意。\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，把双方分歧说清楚",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省固废转移规则衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：接收回执只有签收数量，没有核实合法处理去向。工作卡在这里，等你拿主意。\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，把双方分歧说清楚",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "转移联单、资质范围与处置记录",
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
    "text": "依法核实接收与处理，保留全过程去向证据，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mee.F4.3.4",
  "title": "固废处置监督：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：接收回执只有签收数量，没有核实合法处理去向。这周还得说明情况，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "固废处置监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：接收回执只有签收数量，没有核实合法处理去向。这周还得说明情况，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，如实说明还没弄清的地方",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "固废处置监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：接收回执只有签收数量，没有核实合法处理去向。这周还得说明情况，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，如实说明还没弄清的地方",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域固废转移监管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：接收回执只有签收数量，没有核实合法处理去向。这周还得说明情况，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，如实说明还没弄清的地方",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省固废转移规则衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：接收回执只有签收数量，没有核实合法处理去向。这周还得说明情况，你准备怎么办？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，如实说明还没弄清的地方",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转移联单、资质范围与处置记录",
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
    "text": "依法核实接收与处理，保留全过程去向证据，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mee.F4.3.5",
  "title": "固废处置监督：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：接收回执只有签收数量，没有核实合法处理去向。有人建议先算完成、以后再补，你会怎么选？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "固废处置监督：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：接收回执只有签收数量，没有核实合法处理去向。有人建议先算完成、以后再补，你会怎么选？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，没做完就继续处理",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "固废处置监督：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：接收回执只有签收数量，没有核实合法处理去向。有人建议先算完成、以后再补，你会怎么选？\n依据：转移联单、资质范围与处置记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，没做完就继续处理",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域固废转移监管：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：接收回执只有签收数量，没有核实合法处理去向。有人建议先算完成、以后再补，你会怎么选？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，没做完就继续处理",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省固废转移规则衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：接收回执只有签收数量，没有核实合法处理去向。有人建议先算完成、以后再补，你会怎么选？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，没做完就继续处理",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "转移联单、资质范围与处置记录",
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
    "text": "依法核实接收与处理，保留全过程去向证据，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "tobacco.F4.0.0",
  "title": "许可条件复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：申请条件变化后仍沿用旧核验结论。这周就要答复，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "许可条件复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：申请条件变化后仍沿用旧核验结论。这周就要答复，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "许可条件复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：申请条件变化后仍沿用旧核验结论。这周就要答复，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域烟草许可政策执行：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：申请条件变化后仍沿用旧核验结论。这周就要答复，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国烟草专卖许可规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：申请条件变化后仍沿用旧核验结论。这周就要答复，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可规则、申请版本与核验记录",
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
    "text": "按有权机关许可程序重新核验，不以经营意愿替代条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "tobacco.F4.0.1",
  "title": "许可条件复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：申请条件变化后仍沿用旧核验结论。人手只够做一部分，你打算怎么安排？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "许可条件复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：申请条件变化后仍沿用旧核验结论。人手只够做一部分，你打算怎么安排？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，再安排剩下的工作",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "许可条件复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：申请条件变化后仍沿用旧核验结论。人手只够做一部分，你打算怎么安排？\n依据：许可规则、申请版本与核验记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，再安排剩下的工作",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域烟草许可政策执行：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：申请条件变化后仍沿用旧核验结论。人手只够做一部分，你打算怎么安排？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，再安排剩下的工作",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国烟草专卖许可规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：申请条件变化后仍沿用旧核验结论。人手只够做一部分，你打算怎么安排？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，再安排剩下的工作",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可规则、申请版本与核验记录",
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
    "text": "按有权机关许可程序重新核验，不以经营意愿替代条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "tobacco.F4.0.3",
  "title": "许可条件复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：申请条件变化后仍沿用旧核验结论。工作卡在这里，等你拿主意。\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "许可条件复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申请条件变化后仍沿用旧核验结论。工作卡在这里，等你拿主意。\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，把双方分歧说清楚",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "许可条件复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申请条件变化后仍沿用旧核验结论。工作卡在这里，等你拿主意。\n依据：许可规则、申请版本与核验记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，把双方分歧说清楚",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域烟草许可政策执行：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申请条件变化后仍沿用旧核验结论。工作卡在这里，等你拿主意。\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，把双方分歧说清楚",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国烟草专卖许可规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申请条件变化后仍沿用旧核验结论。工作卡在这里，等你拿主意。\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，把双方分歧说清楚",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可规则、申请版本与核验记录",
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
    "text": "按有权机关许可程序重新核验，不以经营意愿替代条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "tobacco.F4.0.4",
  "title": "许可条件复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：申请条件变化后仍沿用旧核验结论。这周还得说明情况，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "许可条件复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申请条件变化后仍沿用旧核验结论。这周还得说明情况，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，如实说明还没弄清的地方",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "许可条件复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申请条件变化后仍沿用旧核验结论。这周还得说明情况，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，如实说明还没弄清的地方",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域烟草许可政策执行：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申请条件变化后仍沿用旧核验结论。这周还得说明情况，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，如实说明还没弄清的地方",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国烟草专卖许可规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申请条件变化后仍沿用旧核验结论。这周还得说明情况，你准备怎么办？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，如实说明还没弄清的地方",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可规则、申请版本与核验记录",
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
    "text": "按有权机关许可程序重新核验，不以经营意愿替代条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "tobacco.F4.0.5",
  "title": "许可条件复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：申请条件变化后仍沿用旧核验结论。有人建议先算完成、以后再补，你会怎么选？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "许可条件复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：申请条件变化后仍沿用旧核验结论。有人建议先算完成、以后再补，你会怎么选？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，没做完就继续处理",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "许可条件复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：申请条件变化后仍沿用旧核验结论。有人建议先算完成、以后再补，你会怎么选？\n依据：许可规则、申请版本与核验记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，没做完就继续处理",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域烟草许可政策执行：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：申请条件变化后仍沿用旧核验结论。有人建议先算完成、以后再补，你会怎么选？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，没做完就继续处理",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国烟草专卖许可规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：申请条件变化后仍沿用旧核验结论。有人建议先算完成、以后再补，你会怎么选？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，没做完就继续处理",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可规则、申请版本与核验记录",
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
    "text": "按有权机关许可程序重新核验，不以经营意愿替代条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "transport.F4.3.0",
  "title": "交通运输许可：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：许可变更资料未同步，受理方重复要求同一证明。这周就要答复，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "交通运输许可：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：许可变更资料未同步，受理方重复要求同一证明。这周就要答复，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "交通运输许可：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：许可变更资料未同步，受理方重复要求同一证明。这周就要答复，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域运输许可衔接：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：许可变更资料未同步，受理方重复要求同一证明。这周就要答复，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国运输许可规则评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：许可变更资料未同步，受理方重复要求同一证明。这周就要答复，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可版本、申请资料与核验请求",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法对齐资料与受理责任，减少无依据重复提交",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 3,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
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
   "P@gov"
  ]
 },
 {
  "id": "transport.F4.3.1",
  "title": "交通运输许可：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：许可变更资料未同步，受理方重复要求同一证明。人手只够做一部分，你打算怎么安排？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "交通运输许可：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：许可变更资料未同步，受理方重复要求同一证明。人手只够做一部分，你打算怎么安排？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，再安排剩下的工作",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "交通运输许可：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：许可变更资料未同步，受理方重复要求同一证明。人手只够做一部分，你打算怎么安排？\n依据：许可版本、申请资料与核验请求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，再安排剩下的工作",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域运输许可衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：许可变更资料未同步，受理方重复要求同一证明。人手只够做一部分，你打算怎么安排？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，再安排剩下的工作",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国运输许可规则评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：许可变更资料未同步，受理方重复要求同一证明。人手只够做一部分，你打算怎么安排？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，再安排剩下的工作",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可版本、申请资料与核验请求",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法对齐资料与受理责任，减少无依据重复提交，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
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
  "id": "transport.F4.3.3",
  "title": "交通运输许可：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：许可变更资料未同步，受理方重复要求同一证明。工作卡在这里，等你拿主意。\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "交通运输许可：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：许可变更资料未同步，受理方重复要求同一证明。工作卡在这里，等你拿主意。\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，把双方分歧说清楚",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "交通运输许可：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：许可变更资料未同步，受理方重复要求同一证明。工作卡在这里，等你拿主意。\n依据：许可版本、申请资料与核验请求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，把双方分歧说清楚",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域运输许可衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：许可变更资料未同步，受理方重复要求同一证明。工作卡在这里，等你拿主意。\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，把双方分歧说清楚",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国运输许可规则评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：许可变更资料未同步，受理方重复要求同一证明。工作卡在这里，等你拿主意。\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，把双方分歧说清楚",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可版本、申请资料与核验请求",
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
    "text": "依法对齐资料与受理责任，减少无依据重复提交，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  ]
 },
 {
  "id": "transport.F4.3.4",
  "title": "交通运输许可：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：许可变更资料未同步，受理方重复要求同一证明。这周还得说明情况，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "交通运输许可：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：许可变更资料未同步，受理方重复要求同一证明。这周还得说明情况，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，如实说明还没弄清的地方",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "交通运输许可：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：许可变更资料未同步，受理方重复要求同一证明。这周还得说明情况，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，如实说明还没弄清的地方",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域运输许可衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：许可变更资料未同步，受理方重复要求同一证明。这周还得说明情况，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，如实说明还没弄清的地方",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国运输许可规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：许可变更资料未同步，受理方重复要求同一证明。这周还得说明情况，你准备怎么办？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，如实说明还没弄清的地方",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可版本、申请资料与核验请求",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法对齐资料与受理责任，减少无依据重复提交，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 3,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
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
   "P@gov"
  ]
 },
 {
  "id": "transport.F4.3.5",
  "title": "交通运输许可：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：许可变更资料未同步，受理方重复要求同一证明。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "交通运输许可：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：许可变更资料未同步，受理方重复要求同一证明。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，没做完就继续处理",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "交通运输许可：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：许可变更资料未同步，受理方重复要求同一证明。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、申请资料与核验请求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，没做完就继续处理",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域运输许可衔接：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：许可变更资料未同步，受理方重复要求同一证明。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，没做完就继续处理",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国运输许可规则评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：许可变更资料未同步，受理方重复要求同一证明。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，没做完就继续处理",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可版本、申请资料与核验请求",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法对齐资料与受理责任，减少无依据重复提交，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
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
  "id": "transport.F4.4.0",
  "title": "港航通行衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：施工安排没有核对通航时段，公告与实际条件冲突。这周就要答复，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "港航通行衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：施工安排没有核对通航时段，公告与实际条件冲突。这周就要答复，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "港航通行衔接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：施工安排没有核对通航时段，公告与实际条件冲突。这周就要答复，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内港航风险统筹：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：施工安排没有核对通航时段，公告与实际条件冲突。这周就要答复，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省水运通行协作：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：施工安排没有核对通航时段，公告与实际条件冲突。这周就要答复，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "施工许可、通航记录与公告版本",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按专业权限核定通行和施工接口，不以工期压缩安全条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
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
   "P@gov"
  ]
 },
 {
  "id": "transport.F4.4.1",
  "title": "港航通行衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：施工安排没有核对通航时段，公告与实际条件冲突。人手只够做一部分，你打算怎么安排？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "港航通行衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：施工安排没有核对通航时段，公告与实际条件冲突。人手只够做一部分，你打算怎么安排？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，再安排剩下的工作",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "港航通行衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：施工安排没有核对通航时段，公告与实际条件冲突。人手只够做一部分，你打算怎么安排？\n依据：施工许可、通航记录与公告版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，再安排剩下的工作",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内港航风险统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：施工安排没有核对通航时段，公告与实际条件冲突。人手只够做一部分，你打算怎么安排？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，再安排剩下的工作",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省水运通行协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：施工安排没有核对通航时段，公告与实际条件冲突。人手只够做一部分，你打算怎么安排？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，再安排剩下的工作",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "施工许可、通航记录与公告版本",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按专业权限核定通行和施工接口，不以工期压缩安全条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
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
  "id": "transport.F4.4.3",
  "title": "港航通行衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：施工安排没有核对通航时段，公告与实际条件冲突。工作卡在这里，等你拿主意。\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "港航通行衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：施工安排没有核对通航时段，公告与实际条件冲突。工作卡在这里，等你拿主意。\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，把双方分歧说清楚",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "港航通行衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：施工安排没有核对通航时段，公告与实际条件冲突。工作卡在这里，等你拿主意。\n依据：施工许可、通航记录与公告版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，把双方分歧说清楚",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省内港航风险统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：施工安排没有核对通航时段，公告与实际条件冲突。工作卡在这里，等你拿主意。\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，把双方分歧说清楚",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省水运通行协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：施工安排没有核对通航时段，公告与实际条件冲突。工作卡在这里，等你拿主意。\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，把双方分歧说清楚",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "施工许可、通航记录与公告版本",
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
    "text": "按专业权限核定通行和施工接口，不以工期压缩安全条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "transport.F4.4.4",
  "title": "港航通行衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：施工安排没有核对通航时段，公告与实际条件冲突。这周还得说明情况，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "港航通行衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：施工安排没有核对通航时段，公告与实际条件冲突。这周还得说明情况，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，如实说明还没弄清的地方",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "港航通行衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：施工安排没有核对通航时段，公告与实际条件冲突。这周还得说明情况，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，如实说明还没弄清的地方",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省内港航风险统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：施工安排没有核对通航时段，公告与实际条件冲突。这周还得说明情况，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，如实说明还没弄清的地方",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省水运通行协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：施工安排没有核对通航时段，公告与实际条件冲突。这周还得说明情况，你准备怎么办？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，如实说明还没弄清的地方",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "施工许可、通航记录与公告版本",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按专业权限核定通行和施工接口，不以工期压缩安全条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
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
   "P@gov"
  ]
 },
 {
  "id": "transport.F4.4.5",
  "title": "港航通行衔接：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：施工安排没有核对通航时段，公告与实际条件冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "港航通行衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：施工安排没有核对通航时段，公告与实际条件冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，没做完就继续处理",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "港航通行衔接：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：施工安排没有核对通航时段，公告与实际条件冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：施工许可、通航记录与公告版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，没做完就继续处理",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省内港航风险统筹：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：施工安排没有核对通航时段，公告与实际条件冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，没做完就继续处理",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省水运通行协作：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：施工安排没有核对通航时段，公告与实际条件冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，没做完就继续处理",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "施工许可、通航记录与公告版本",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按专业权限核定通行和施工接口，不以工期压缩安全条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "transport",
  "ownerLine": "transport",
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
  "id": "tech.F4.4.0",
  "title": "无线电干扰复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：干扰报告未对齐观测时段，不能确认影响来源。这周就要答复，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "无线电干扰复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：干扰报告未对齐观测时段，不能确认影响来源。这周就要答复，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "无线电干扰复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：干扰报告未对齐观测时段，不能确认影响来源。这周就要答复，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域无线电管理协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：干扰报告未对齐观测时段，不能确认影响来源。这周就要答复，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省频率协调机制：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：干扰报告未对齐观测时段，不能确认影响来源。这周就要答复，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "频率许可、监测时点与测向记录",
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
    "text": "按专业权限联合复核，不凭单次信号预定责任",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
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
   "line": "tech",
   "index": 4,
   "kind": 0,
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
  ]
 },
 {
  "id": "tech.F4.4.1",
  "title": "无线电干扰复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：干扰报告未对齐观测时段，不能确认影响来源。人手只够做一部分，你打算怎么安排？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "无线电干扰复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：干扰报告未对齐观测时段，不能确认影响来源。人手只够做一部分，你打算怎么安排？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，再安排剩下的工作",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "无线电干扰复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：干扰报告未对齐观测时段，不能确认影响来源。人手只够做一部分，你打算怎么安排？\n依据：频率许可、监测时点与测向记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，再安排剩下的工作",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域无线电管理协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：干扰报告未对齐观测时段，不能确认影响来源。人手只够做一部分，你打算怎么安排？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，再安排剩下的工作",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省频率协调机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：干扰报告未对齐观测时段，不能确认影响来源。人手只够做一部分，你打算怎么安排？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，再安排剩下的工作",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "频率许可、监测时点与测向记录",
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
    "text": "按专业权限联合复核，不凭单次信号预定责任，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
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
   "line": "tech",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tech",
  "ownerLine": "tech",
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
  "id": "tech.F4.4.3",
  "title": "无线电干扰复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：干扰报告未对齐观测时段，不能确认影响来源。工作卡在这里，等你拿主意。\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "无线电干扰复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：干扰报告未对齐观测时段，不能确认影响来源。工作卡在这里，等你拿主意。\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，把双方分歧说清楚",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "无线电干扰复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：干扰报告未对齐观测时段，不能确认影响来源。工作卡在这里，等你拿主意。\n依据：频率许可、监测时点与测向记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，把双方分歧说清楚",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域无线电管理协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：干扰报告未对齐观测时段，不能确认影响来源。工作卡在这里，等你拿主意。\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，把双方分歧说清楚",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省频率协调机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：干扰报告未对齐观测时段，不能确认影响来源。工作卡在这里，等你拿主意。\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，把双方分歧说清楚",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "频率许可、监测时点与测向记录",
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
    "text": "按专业权限联合复核，不凭单次信号预定责任，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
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
   "line": "tech",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "tech.F4.4.4",
  "title": "无线电干扰复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：干扰报告未对齐观测时段，不能确认影响来源。这周还得说明情况，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "无线电干扰复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：干扰报告未对齐观测时段，不能确认影响来源。这周还得说明情况，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，如实说明还没弄清的地方",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "无线电干扰复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：干扰报告未对齐观测时段，不能确认影响来源。这周还得说明情况，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，如实说明还没弄清的地方",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域无线电管理协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：干扰报告未对齐观测时段，不能确认影响来源。这周还得说明情况，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，如实说明还没弄清的地方",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省频率协调机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：干扰报告未对齐观测时段，不能确认影响来源。这周还得说明情况，你准备怎么办？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，如实说明还没弄清的地方",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "频率许可、监测时点与测向记录",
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
    "text": "按专业权限联合复核，不凭单次信号预定责任，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "tech.F4.4.5",
  "title": "无线电干扰复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：干扰报告未对齐观测时段，不能确认影响来源。有人建议先算完成、以后再补，你会怎么选？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "无线电干扰复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：干扰报告未对齐观测时段，不能确认影响来源。有人建议先算完成、以后再补，你会怎么选？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，没做完就继续处理",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "无线电干扰复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：干扰报告未对齐观测时段，不能确认影响来源。有人建议先算完成、以后再补，你会怎么选？\n依据：频率许可、监测时点与测向记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，没做完就继续处理",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域无线电管理协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：干扰报告未对齐观测时段，不能确认影响来源。有人建议先算完成、以后再补，你会怎么选？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，没做完就继续处理",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省频率协调机制：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：干扰报告未对齐观测时段，不能确认影响来源。有人建议先算完成、以后再补，你会怎么选？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，没做完就继续处理",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "频率许可、监测时点与测向记录",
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
    "text": "按专业权限联合复核，不凭单次信号预定责任，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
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
   "line": "tech",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "tech",
  "ownerLine": "tech",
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
  "id": "polaff.F4.1.0",
  "title": "综治中心服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：登记数被当成矛盾化解数，转介后的结果未验证。这周就要答复，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "综治中心服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：登记数被当成矛盾化解数，转介后的结果未验证。这周就要答复，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "综治中心服务：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：登记数被当成矛盾化解数，转介后的结果未验证。这周就要答复，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域综治中心运行评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：登记数被当成矛盾化解数，转介后的结果未验证。这周就要答复，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国综治中心建设标准：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：登记数被当成矛盾化解数，转介后的结果未验证。这周就要答复，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理分类、转介回执与解决证明",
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
    "text": "核实转介和实际化解，明确服务与专业处理各自责任",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "polaff.F4.1.1",
  "title": "综治中心服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：登记数被当成矛盾化解数，转介后的结果未验证。人手只够做一部分，你打算怎么安排？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "综治中心服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：登记数被当成矛盾化解数，转介后的结果未验证。人手只够做一部分，你打算怎么安排？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，再安排剩下的工作",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "综治中心服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：登记数被当成矛盾化解数，转介后的结果未验证。人手只够做一部分，你打算怎么安排？\n依据：受理分类、转介回执与解决证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，再安排剩下的工作",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域综治中心运行评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：登记数被当成矛盾化解数，转介后的结果未验证。人手只够做一部分，你打算怎么安排？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，再安排剩下的工作",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国综治中心建设标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：登记数被当成矛盾化解数，转介后的结果未验证。人手只够做一部分，你打算怎么安排？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，再安排剩下的工作",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理分类、转介回执与解决证明",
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
    "text": "核实转介和实际化解，明确服务与专业处理各自责任，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "polaff.F4.1.3",
  "title": "综治中心服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：登记数被当成矛盾化解数，转介后的结果未验证。工作卡在这里，等你拿主意。\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "综治中心服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：登记数被当成矛盾化解数，转介后的结果未验证。工作卡在这里，等你拿主意。\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，把双方分歧说清楚",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "综治中心服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：登记数被当成矛盾化解数，转介后的结果未验证。工作卡在这里，等你拿主意。\n依据：受理分类、转介回执与解决证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，把双方分歧说清楚",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域综治中心运行评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：登记数被当成矛盾化解数，转介后的结果未验证。工作卡在这里，等你拿主意。\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，把双方分歧说清楚",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国综治中心建设标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：登记数被当成矛盾化解数，转介后的结果未验证。工作卡在这里，等你拿主意。\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，把双方分歧说清楚",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理分类、转介回执与解决证明",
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
    "text": "核实转介和实际化解，明确服务与专业处理各自责任，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "polaff.F4.1.4",
  "title": "综治中心服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：登记数被当成矛盾化解数，转介后的结果未验证。这周还得说明情况，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "综治中心服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：登记数被当成矛盾化解数，转介后的结果未验证。这周还得说明情况，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，如实说明还没弄清的地方",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "综治中心服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：登记数被当成矛盾化解数，转介后的结果未验证。这周还得说明情况，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，如实说明还没弄清的地方",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域综治中心运行评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：登记数被当成矛盾化解数，转介后的结果未验证。这周还得说明情况，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，如实说明还没弄清的地方",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国综治中心建设标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：登记数被当成矛盾化解数，转介后的结果未验证。这周还得说明情况，你准备怎么办？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，如实说明还没弄清的地方",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理分类、转介回执与解决证明",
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
    "text": "核实转介和实际化解，明确服务与专业处理各自责任，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "polaff.F4.1.5",
  "title": "综治中心服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：登记数被当成矛盾化解数，转介后的结果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "综治中心服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：登记数被当成矛盾化解数，转介后的结果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，没做完就继续处理",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "综治中心服务：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：登记数被当成矛盾化解数，转介后的结果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：受理分类、转介回执与解决证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，没做完就继续处理",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域综治中心运行评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：登记数被当成矛盾化解数，转介后的结果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，没做完就继续处理",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国综治中心建设标准：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：登记数被当成矛盾化解数，转介后的结果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，没做完就继续处理",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理分类、转介回执与解决证明",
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
    "text": "核实转介和实际化解，明确服务与专业处理各自责任，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "office.F4.0.0",
  "title": "委员会文电版本：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：正式件附带未审定附件，分发范围未核清。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "委员会文电版本：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：正式件附带未审定附件，分发范围未核清。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会文电版本：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：正式件附带未审定附件，分发范围未核清。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会文电衔接：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：正式件附带未审定附件，分发范围未核清。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央委员会文电分发规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：正式件附带未审定附件，分发范围未核清。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发清单",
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
    "text": "核清版本与权限，按范围制作可追溯分发件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "office.F4.0.1",
  "title": "委员会文电版本：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：正式件附带未审定附件，分发范围未核清。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "委员会文电版本：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式件附带未审定附件，分发范围未核清。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，再安排剩下的工作",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会文电版本：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式件附带未审定附件，分发范围未核清。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，再安排剩下的工作",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会文电衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式件附带未审定附件，分发范围未核清。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，再安排剩下的工作",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央委员会文电分发规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式件附带未审定附件，分发范围未核清。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，再安排剩下的工作",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发清单",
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
    "text": "核清版本与权限，按范围制作可追溯分发件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "office.F4.0.3",
  "title": "委员会文电版本：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：正式件附带未审定附件，分发范围未核清。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "委员会文电版本：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式件附带未审定附件，分发范围未核清。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，把双方分歧说清楚",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "委员会文电版本：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式件附带未审定附件，分发范围未核清。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，把双方分歧说清楚",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级委员会文电衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式件附带未审定附件，分发范围未核清。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，把双方分歧说清楚",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央委员会文电分发规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式件附带未审定附件，分发范围未核清。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，把双方分歧说清楚",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发清单",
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
    "text": "核清版本与权限，按范围制作可追溯分发件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "office.F4.0.4",
  "title": "委员会文电版本：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：正式件附带未审定附件，分发范围未核清。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "委员会文电版本：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式件附带未审定附件，分发范围未核清。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，如实说明还没弄清的地方",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "委员会文电版本：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式件附带未审定附件，分发范围未核清。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，如实说明还没弄清的地方",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级委员会文电衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式件附带未审定附件，分发范围未核清。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，如实说明还没弄清的地方",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央委员会文电分发规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式件附带未审定附件，分发范围未核清。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，如实说明还没弄清的地方",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发清单",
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
    "text": "核清版本与权限，按范围制作可追溯分发件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "office.F4.0.5",
  "title": "委员会文电版本：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：正式件附带未审定附件，分发范围未核清。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "委员会文电版本：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：正式件附带未审定附件，分发范围未核清。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，没做完就继续处理",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "委员会文电版本：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：正式件附带未审定附件，分发范围未核清。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，没做完就继续处理",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级委员会文电衔接：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：正式件附带未审定附件，分发范围未核清。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，没做完就继续处理",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央委员会文电分发规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：正式件附带未审定附件，分发范围未核清。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，没做完就继续处理",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发清单",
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
    "text": "核清版本与权限，按范围制作可追溯分发件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "office.F4.5.0",
  "title": "委员会内部法规备案：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：修订条款与有效上位规定不一致，清理意见未说明。这周就要答复，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "委员会内部法规备案：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：修订条款与有效上位规定不一致，清理意见未说明。这周就要答复，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会内部法规备案：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：修订条款与有效上位规定不一致，清理意见未说明。这周就要答复，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会内部法规清理：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：修订条款与有效上位规定不一致，清理意见未说明。这周就要答复，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央委员会内部法规衔接评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：修订条款与有效上位规定不一致，清理意见未说明。这周就要答复，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效规定、修订对照与备案材料",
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
    "text": "核清抵触与适用范围，按规定提出清理意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "office.F4.5.1",
  "title": "委员会内部法规备案：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：修订条款与有效上位规定不一致，清理意见未说明。人手只够做一部分，你打算怎么安排？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "委员会内部法规备案：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：修订条款与有效上位规定不一致，清理意见未说明。人手只够做一部分，你打算怎么安排？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，再安排剩下的工作",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会内部法规备案：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：修订条款与有效上位规定不一致，清理意见未说明。人手只够做一部分，你打算怎么安排？\n依据：有效规定、修订对照与备案材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，再安排剩下的工作",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会内部法规清理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：修订条款与有效上位规定不一致，清理意见未说明。人手只够做一部分，你打算怎么安排？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，再安排剩下的工作",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央委员会内部法规衔接评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：修订条款与有效上位规定不一致，清理意见未说明。人手只够做一部分，你打算怎么安排？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，再安排剩下的工作",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效规定、修订对照与备案材料",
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
    "text": "核清抵触与适用范围，按规定提出清理意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "office.F4.5.3",
  "title": "委员会内部法规备案：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：修订条款与有效上位规定不一致，清理意见未说明。工作卡在这里，等你拿主意。\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "委员会内部法规备案：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修订条款与有效上位规定不一致，清理意见未说明。工作卡在这里，等你拿主意。\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，把双方分歧说清楚",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "委员会内部法规备案：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修订条款与有效上位规定不一致，清理意见未说明。工作卡在这里，等你拿主意。\n依据：有效规定、修订对照与备案材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，把双方分歧说清楚",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级委员会内部法规清理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修订条款与有效上位规定不一致，清理意见未说明。工作卡在这里，等你拿主意。\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，把双方分歧说清楚",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央委员会内部法规衔接评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修订条款与有效上位规定不一致，清理意见未说明。工作卡在这里，等你拿主意。\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，把双方分歧说清楚",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效规定、修订对照与备案材料",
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
    "text": "核清抵触与适用范围，按规定提出清理意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "office.F4.5.4",
  "title": "委员会内部法规备案：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：修订条款与有效上位规定不一致，清理意见未说明。这周还得说明情况，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "委员会内部法规备案：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：修订条款与有效上位规定不一致，清理意见未说明。这周还得说明情况，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，如实说明还没弄清的地方",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "委员会内部法规备案：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：修订条款与有效上位规定不一致，清理意见未说明。这周还得说明情况，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，如实说明还没弄清的地方",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级委员会内部法规清理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：修订条款与有效上位规定不一致，清理意见未说明。这周还得说明情况，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，如实说明还没弄清的地方",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央委员会内部法规衔接评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：修订条款与有效上位规定不一致，清理意见未说明。这周还得说明情况，你准备怎么办？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，如实说明还没弄清的地方",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效规定、修订对照与备案材料",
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
    "text": "核清抵触与适用范围，按规定提出清理意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "office.F4.5.5",
  "title": "委员会内部法规备案：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：修订条款与有效上位规定不一致，清理意见未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "委员会内部法规备案：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：修订条款与有效上位规定不一致，清理意见未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，没做完就继续处理",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "委员会内部法规备案：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：修订条款与有效上位规定不一致，清理意见未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：有效规定、修订对照与备案材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，没做完就继续处理",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级委员会内部法规清理：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：修订条款与有效上位规定不一致，清理意见未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，没做完就继续处理",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央委员会内部法规衔接评估：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：修订条款与有效上位规定不一致，清理意见未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，没做完就继续处理",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效规定、修订对照与备案材料",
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
    "text": "核清抵触与适用范围，按规定提出清理意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "justice.F4.4.0",
  "title": "备案审查意见：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：办法引用失效条款，清理意见没有列出受影响范围。这周就要答复，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "备案审查意见：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：办法引用失效条款，清理意见没有列出受影响范围。这周就要答复，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "备案审查意见：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：办法引用失效条款，清理意见没有列出受影响范围。这周就要答复，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级规范性文件清理：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：办法引用失效条款，清理意见没有列出受影响范围。这周就要答复，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国行政规范衔接评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：办法引用失效条款，清理意见没有列出受影响范围。这周就要答复，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效法规、条款对照与备案资料",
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
    "text": "核清有效依据和抵触范围，按权限提出纠正意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "justice.F4.4.1",
  "title": "备案审查意见：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：办法引用失效条款，清理意见没有列出受影响范围。人手只够做一部分，你打算怎么安排？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "备案审查意见：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：办法引用失效条款，清理意见没有列出受影响范围。人手只够做一部分，你打算怎么安排？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，再安排剩下的工作",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "备案审查意见：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：办法引用失效条款，清理意见没有列出受影响范围。人手只够做一部分，你打算怎么安排？\n依据：有效法规、条款对照与备案资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，再安排剩下的工作",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级规范性文件清理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：办法引用失效条款，清理意见没有列出受影响范围。人手只够做一部分，你打算怎么安排？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，再安排剩下的工作",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国行政规范衔接评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：办法引用失效条款，清理意见没有列出受影响范围。人手只够做一部分，你打算怎么安排？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，再安排剩下的工作",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效法规、条款对照与备案资料",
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
    "text": "核清有效依据和抵触范围，按权限提出纠正意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "justice.F4.4.3",
  "title": "备案审查意见：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：办法引用失效条款，清理意见没有列出受影响范围。工作卡在这里，等你拿主意。\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "备案审查意见：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：办法引用失效条款，清理意见没有列出受影响范围。工作卡在这里，等你拿主意。\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，把双方分歧说清楚",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "备案审查意见：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：办法引用失效条款，清理意见没有列出受影响范围。工作卡在这里，等你拿主意。\n依据：有效法规、条款对照与备案资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，把双方分歧说清楚",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级规范性文件清理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：办法引用失效条款，清理意见没有列出受影响范围。工作卡在这里，等你拿主意。\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，把双方分歧说清楚",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国行政规范衔接评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：办法引用失效条款，清理意见没有列出受影响范围。工作卡在这里，等你拿主意。\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，把双方分歧说清楚",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效法规、条款对照与备案资料",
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
    "text": "核清有效依据和抵触范围，按权限提出纠正意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "justice.F4.4.4",
  "title": "备案审查意见：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：办法引用失效条款，清理意见没有列出受影响范围。这周还得说明情况，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "备案审查意见：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：办法引用失效条款，清理意见没有列出受影响范围。这周还得说明情况，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，如实说明还没弄清的地方",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "备案审查意见：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：办法引用失效条款，清理意见没有列出受影响范围。这周还得说明情况，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，如实说明还没弄清的地方",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级规范性文件清理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：办法引用失效条款，清理意见没有列出受影响范围。这周还得说明情况，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，如实说明还没弄清的地方",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国行政规范衔接评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：办法引用失效条款，清理意见没有列出受影响范围。这周还得说明情况，你准备怎么办？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，如实说明还没弄清的地方",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效法规、条款对照与备案资料",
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
    "text": "核清有效依据和抵触范围，按权限提出纠正意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "justice.F4.4.5",
  "title": "备案审查意见：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：办法引用失效条款，清理意见没有列出受影响范围。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "备案审查意见：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：办法引用失效条款，清理意见没有列出受影响范围。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，没做完就继续处理",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "备案审查意见：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：办法引用失效条款，清理意见没有列出受影响范围。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法规、条款对照与备案资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，没做完就继续处理",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级规范性文件清理：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：办法引用失效条款，清理意见没有列出受影响范围。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，没做完就继续处理",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国行政规范衔接评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：办法引用失效条款，清理意见没有列出受影响范围。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，没做完就继续处理",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效法规、条款对照与备案资料",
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
    "text": "核清有效依据和抵触范围，按权限提出纠正意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "culture.F4.1.0",
  "title": "文物修缮复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：实际使用材料与获批方案不同，变更意见未审定。这周就要答复，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文物修缮复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：实际使用材料与获批方案不同，变更意见未审定。这周就要答复，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文物修缮复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：实际使用材料与获批方案不同，变更意见未审定。这周就要答复，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级文物保护监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：实际使用材料与获批方案不同，变更意见未审定。这周就要答复，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家文物保护工程标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：实际使用材料与获批方案不同，变更意见未审定。这周就要答复，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "保护方案、材料记录与专业意见",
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
    "text": "按保护权限核实变更，不以开放日期替代专业审批",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "culture.F4.1.1",
  "title": "文物修缮复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：实际使用材料与获批方案不同，变更意见未审定。人手只够做一部分，你打算怎么安排？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文物修缮复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：实际使用材料与获批方案不同，变更意见未审定。人手只够做一部分，你打算怎么安排？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，再安排剩下的工作",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文物修缮复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：实际使用材料与获批方案不同，变更意见未审定。人手只够做一部分，你打算怎么安排？\n依据：保护方案、材料记录与专业意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，再安排剩下的工作",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级文物保护监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：实际使用材料与获批方案不同，变更意见未审定。人手只够做一部分，你打算怎么安排？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，再安排剩下的工作",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家文物保护工程标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：实际使用材料与获批方案不同，变更意见未审定。人手只够做一部分，你打算怎么安排？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，再安排剩下的工作",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "保护方案、材料记录与专业意见",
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
    "text": "按保护权限核实变更，不以开放日期替代专业审批，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "culture.F4.1.3",
  "title": "文物修缮复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：实际使用材料与获批方案不同，变更意见未审定。工作卡在这里，等你拿主意。\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "文物修缮复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：实际使用材料与获批方案不同，变更意见未审定。工作卡在这里，等你拿主意。\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，把双方分歧说清楚",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "文物修缮复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：实际使用材料与获批方案不同，变更意见未审定。工作卡在这里，等你拿主意。\n依据：保护方案、材料记录与专业意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，把双方分歧说清楚",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级文物保护监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：实际使用材料与获批方案不同，变更意见未审定。工作卡在这里，等你拿主意。\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，把双方分歧说清楚",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家文物保护工程标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：实际使用材料与获批方案不同，变更意见未审定。工作卡在这里，等你拿主意。\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，把双方分歧说清楚",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "保护方案、材料记录与专业意见",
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
    "text": "按保护权限核实变更，不以开放日期替代专业审批，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "culture.F4.1.4",
  "title": "文物修缮复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：实际使用材料与获批方案不同，变更意见未审定。这周还得说明情况，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "文物修缮复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：实际使用材料与获批方案不同，变更意见未审定。这周还得说明情况，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，如实说明还没弄清的地方",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "文物修缮复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：实际使用材料与获批方案不同，变更意见未审定。这周还得说明情况，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，如实说明还没弄清的地方",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级文物保护监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：实际使用材料与获批方案不同，变更意见未审定。这周还得说明情况，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，如实说明还没弄清的地方",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家文物保护工程标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：实际使用材料与获批方案不同，变更意见未审定。这周还得说明情况，你准备怎么办？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，如实说明还没弄清的地方",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "保护方案、材料记录与专业意见",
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
    "text": "按保护权限核实变更，不以开放日期替代专业审批，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "culture.F4.1.5",
  "title": "文物修缮复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：实际使用材料与获批方案不同，变更意见未审定。有人建议先算完成、以后再补，你会怎么选？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "文物修缮复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：实际使用材料与获批方案不同，变更意见未审定。有人建议先算完成、以后再补，你会怎么选？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，没做完就继续处理",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "文物修缮复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：实际使用材料与获批方案不同，变更意见未审定。有人建议先算完成、以后再补，你会怎么选？\n依据：保护方案、材料记录与专业意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，没做完就继续处理",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级文物保护监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：实际使用材料与获批方案不同，变更意见未审定。有人建议先算完成、以后再补，你会怎么选？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，没做完就继续处理",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家文物保护工程标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：实际使用材料与获批方案不同，变更意见未审定。有人建议先算完成、以后再补，你会怎么选？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，没做完就继续处理",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "保护方案、材料记录与专业意见",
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
    "text": "按保护权限核实变更，不以开放日期替代专业审批，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "culture.F4.4.0",
  "title": "文旅市场核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：许可内容变化后仍使用旧核验报告。这周就要答复，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文旅市场核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：许可内容变化后仍使用旧核验报告。这周就要答复，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文旅市场核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：许可内容变化后仍使用旧核验报告。这周就要答复，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域文旅市场监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：许可内容变化后仍使用旧核验报告。这周就要答复，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国文旅市场管理规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：许可内容变化后仍使用旧核验报告。这周就要答复，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "许可版本、经营内容与核验依据",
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
    "text": "依法核实适用条件，保持服务与执法职责边界",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "culture.F4.4.1",
  "title": "文旅市场核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：许可内容变化后仍使用旧核验报告。人手只够做一部分，你打算怎么安排？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文旅市场核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：许可内容变化后仍使用旧核验报告。人手只够做一部分，你打算怎么安排？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，再安排剩下的工作",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文旅市场核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：许可内容变化后仍使用旧核验报告。人手只够做一部分，你打算怎么安排？\n依据：许可版本、经营内容与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，再安排剩下的工作",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域文旅市场监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：许可内容变化后仍使用旧核验报告。人手只够做一部分，你打算怎么安排？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，再安排剩下的工作",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国文旅市场管理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：许可内容变化后仍使用旧核验报告。人手只够做一部分，你打算怎么安排？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，再安排剩下的工作",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "许可版本、经营内容与核验依据",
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
    "text": "依法核实适用条件，保持服务与执法职责边界，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "culture.F4.4.3",
  "title": "文旅市场核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：许可内容变化后仍使用旧核验报告。工作卡在这里，等你拿主意。\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "文旅市场核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：许可内容变化后仍使用旧核验报告。工作卡在这里，等你拿主意。\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，把双方分歧说清楚",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "文旅市场核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：许可内容变化后仍使用旧核验报告。工作卡在这里，等你拿主意。\n依据：许可版本、经营内容与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，把双方分歧说清楚",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域文旅市场监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：许可内容变化后仍使用旧核验报告。工作卡在这里，等你拿主意。\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，把双方分歧说清楚",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国文旅市场管理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：许可内容变化后仍使用旧核验报告。工作卡在这里，等你拿主意。\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，把双方分歧说清楚",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "许可版本、经营内容与核验依据",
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
    "text": "依法核实适用条件，保持服务与执法职责边界，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "culture.F4.4.4",
  "title": "文旅市场核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：许可内容变化后仍使用旧核验报告。这周还得说明情况，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "文旅市场核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：许可内容变化后仍使用旧核验报告。这周还得说明情况，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，如实说明还没弄清的地方",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "文旅市场核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：许可内容变化后仍使用旧核验报告。这周还得说明情况，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，如实说明还没弄清的地方",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域文旅市场监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：许可内容变化后仍使用旧核验报告。这周还得说明情况，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，如实说明还没弄清的地方",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国文旅市场管理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：许可内容变化后仍使用旧核验报告。这周还得说明情况，你准备怎么办？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，如实说明还没弄清的地方",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "许可版本、经营内容与核验依据",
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
    "text": "依法核实适用条件，保持服务与执法职责边界，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "culture.F4.4.5",
  "title": "文旅市场核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：许可内容变化后仍使用旧核验报告。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "文旅市场核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：许可内容变化后仍使用旧核验报告。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，没做完就继续处理",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "文旅市场核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：许可内容变化后仍使用旧核验报告。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、经营内容与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，没做完就继续处理",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域文旅市场监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：许可内容变化后仍使用旧核验报告。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，没做完就继续处理",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国文旅市场管理规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：许可内容变化后仍使用旧核验报告。有人建议先算完成、以后再补，你会怎么选？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，没做完就继续处理",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "许可版本、经营内容与核验依据",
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
    "text": "依法核实适用条件，保持服务与执法职责边界，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "npc.F4.3.0",
  "title": "备案审查服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：文件引用失效法律，受影响条款未列清。这周就要答复，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "备案审查服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：文件引用失效法律，受影响条款未列清。这周就要答复，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按备案审查权限核清冲突并提出意见",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "备案审查服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：文件引用失效法律，受影响条款未列清。这周就要答复，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按备案审查权限核清冲突并提出意见",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级备案审查监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：文件引用失效法律，受影响条款未列清。这周就要答复，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按备案审查权限核清冲突并提出意见",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国备案审查制度衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：文件引用失效法律，受影响条款未列清。这周就要答复，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按备案审查权限核清冲突并提出意见",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "有效法律、文件版本与审查申请",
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
    "text": "按备案审查权限核清冲突并提出意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "npc.F4.3.1",
  "title": "备案审查服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：文件引用失效法律，受影响条款未列清。人手只够做一部分，你打算怎么安排？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "备案审查服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：文件引用失效法律，受影响条款未列清。人手只够做一部分，你打算怎么安排？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，再安排剩下的工作",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "备案审查服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：文件引用失效法律，受影响条款未列清。人手只够做一部分，你打算怎么安排？\n依据：有效法律、文件版本与审查申请。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，再安排剩下的工作",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级备案审查监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：文件引用失效法律，受影响条款未列清。人手只够做一部分，你打算怎么安排？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，再安排剩下的工作",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国备案审查制度衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：文件引用失效法律，受影响条款未列清。人手只够做一部分，你打算怎么安排？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，再安排剩下的工作",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "有效法律、文件版本与审查申请",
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
    "text": "按备案审查权限核清冲突并提出意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "npc",
  "ownerLine": "npc",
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
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "npc.F4.3.3",
  "title": "备案审查服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：文件引用失效法律，受影响条款未列清。工作卡在这里，等你拿主意。\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "备案审查服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文件引用失效法律，受影响条款未列清。工作卡在这里，等你拿主意。\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，把双方分歧说清楚",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "备案审查服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文件引用失效法律，受影响条款未列清。工作卡在这里，等你拿主意。\n依据：有效法律、文件版本与审查申请。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，把双方分歧说清楚",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级备案审查监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文件引用失效法律，受影响条款未列清。工作卡在这里，等你拿主意。\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，把双方分歧说清楚",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国备案审查制度衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文件引用失效法律，受影响条款未列清。工作卡在这里，等你拿主意。\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，把双方分歧说清楚",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "有效法律、文件版本与审查申请",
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
    "text": "按备案审查权限核清冲突并提出意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@npc",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "npc.F4.3.4",
  "title": "备案审查服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：文件引用失效法律，受影响条款未列清。这周还得说明情况，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "备案审查服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：文件引用失效法律，受影响条款未列清。这周还得说明情况，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，如实说明还没弄清的地方",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "备案审查服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：文件引用失效法律，受影响条款未列清。这周还得说明情况，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，如实说明还没弄清的地方",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级备案审查监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：文件引用失效法律，受影响条款未列清。这周还得说明情况，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，如实说明还没弄清的地方",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国备案审查制度衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：文件引用失效法律，受影响条款未列清。这周还得说明情况，你准备怎么办？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，如实说明还没弄清的地方",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效法律、文件版本与审查申请",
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
    "text": "按备案审查权限核清冲突并提出意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "npc.F4.3.5",
  "title": "备案审查服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：文件引用失效法律，受影响条款未列清。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "备案审查服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：文件引用失效法律，受影响条款未列清。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，没做完就继续处理",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "备案审查服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：文件引用失效法律，受影响条款未列清。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法律、文件版本与审查申请。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，没做完就继续处理",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级备案审查监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：文件引用失效法律，受影响条款未列清。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，没做完就继续处理",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国备案审查制度衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：文件引用失效法律，受影响条款未列清。有人建议先算完成、以后再补，你会怎么选？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，没做完就继续处理",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "有效法律、文件版本与审查申请",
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
    "text": "按备案审查权限核清冲突并提出意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "npc",
  "ownerLine": "npc",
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
   "C@npc.staff",
   "C@npc.inner",
   "D@npc",
   "E@npc",
   "M@npc",
   "P@npc"
  ]
 },
 {
  "id": "court.F4.2.0",
  "title": "诉讼服务反馈：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：登记咨询被算成实际完成程序服务。这周就要答复，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "诉讼服务反馈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：登记咨询被算成实际完成程序服务。这周就要答复，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "诉讼服务反馈：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：登记咨询被算成实际完成程序服务。这周就要答复，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省诉讼服务评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：登记咨询被算成实际完成程序服务。这周就要答复，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国诉讼服务标准：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：登记咨询被算成实际完成程序服务。这周就要答复，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请记录、程序要求与服务回执",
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
    "text": "核清合法程序服务与实际结果，保持当事人救济渠道",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "court.F4.2.1",
  "title": "诉讼服务反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：登记咨询被算成实际完成程序服务。人手只够做一部分，你打算怎么安排？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "诉讼服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：登记咨询被算成实际完成程序服务。人手只够做一部分，你打算怎么安排？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，再安排剩下的工作",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "诉讼服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：登记咨询被算成实际完成程序服务。人手只够做一部分，你打算怎么安排？\n依据：申请记录、程序要求与服务回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，再安排剩下的工作",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省诉讼服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：登记咨询被算成实际完成程序服务。人手只够做一部分，你打算怎么安排？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，再安排剩下的工作",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国诉讼服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：登记咨询被算成实际完成程序服务。人手只够做一部分，你打算怎么安排？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，再安排剩下的工作",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请记录、程序要求与服务回执",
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
    "text": "核清合法程序服务与实际结果，保持当事人救济渠道，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "court.F4.2.3",
  "title": "诉讼服务反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：登记咨询被算成实际完成程序服务。工作卡在这里，等你拿主意。\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "诉讼服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：登记咨询被算成实际完成程序服务。工作卡在这里，等你拿主意。\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，把双方分歧说清楚",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "诉讼服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：登记咨询被算成实际完成程序服务。工作卡在这里，等你拿主意。\n依据：申请记录、程序要求与服务回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，把双方分歧说清楚",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省诉讼服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：登记咨询被算成实际完成程序服务。工作卡在这里，等你拿主意。\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，把双方分歧说清楚",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国诉讼服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：登记咨询被算成实际完成程序服务。工作卡在这里，等你拿主意。\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，把双方分歧说清楚",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请记录、程序要求与服务回执",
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
    "text": "核清合法程序服务与实际结果，保持当事人救济渠道，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "court.F4.2.4",
  "title": "诉讼服务反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：登记咨询被算成实际完成程序服务。这周还得说明情况，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "诉讼服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：登记咨询被算成实际完成程序服务。这周还得说明情况，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，如实说明还没弄清的地方",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "诉讼服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：登记咨询被算成实际完成程序服务。这周还得说明情况，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，如实说明还没弄清的地方",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省诉讼服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：登记咨询被算成实际完成程序服务。这周还得说明情况，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，如实说明还没弄清的地方",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国诉讼服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：登记咨询被算成实际完成程序服务。这周还得说明情况，你准备怎么办？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，如实说明还没弄清的地方",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请记录、程序要求与服务回执",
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
    "text": "核清合法程序服务与实际结果，保持当事人救济渠道，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "court.F4.2.5",
  "title": "诉讼服务反馈：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：登记咨询被算成实际完成程序服务。有人建议先算完成、以后再补，你会怎么选？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "诉讼服务反馈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：登记咨询被算成实际完成程序服务。有人建议先算完成、以后再补，你会怎么选？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，没做完就继续处理",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "诉讼服务反馈：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：登记咨询被算成实际完成程序服务。有人建议先算完成、以后再补，你会怎么选？\n依据：申请记录、程序要求与服务回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，没做完就继续处理",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省诉讼服务评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：登记咨询被算成实际完成程序服务。有人建议先算完成、以后再补，你会怎么选？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，没做完就继续处理",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国诉讼服务标准：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：登记咨询被算成实际完成程序服务。有人建议先算完成、以后再补，你会怎么选？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，没做完就继续处理",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请记录、程序要求与服务回执",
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
    "text": "核清合法程序服务与实际结果，保持当事人救济渠道，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "proc.F4.5.0",
  "title": "检察服务反馈：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈处理只看登记，实际程序答复未验证。这周就要答复，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "检察服务反馈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈处理只看登记，实际程序答复未验证。这周就要答复，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "检察服务反馈：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：反馈处理只看登记，实际程序答复未验证。这周就要答复，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域检察服务评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：反馈处理只看登记，实际程序答复未验证。这周就要答复，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国检察服务标准：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：反馈处理只看登记，实际程序答复未验证。这周就要答复，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请内容、程序状态与答复回执",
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
    "text": "依法明确程序渠道与真实结果，保持权利救济",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "proc.F4.5.1",
  "title": "检察服务反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：反馈处理只看登记，实际程序答复未验证。人手只够做一部分，你打算怎么安排？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "检察服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈处理只看登记，实际程序答复未验证。人手只够做一部分，你打算怎么安排？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，再安排剩下的工作",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "检察服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈处理只看登记，实际程序答复未验证。人手只够做一部分，你打算怎么安排？\n依据：申请内容、程序状态与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，再安排剩下的工作",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域检察服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈处理只看登记，实际程序答复未验证。人手只够做一部分，你打算怎么安排？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，再安排剩下的工作",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国检察服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈处理只看登记，实际程序答复未验证。人手只够做一部分，你打算怎么安排？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，再安排剩下的工作",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请内容、程序状态与答复回执",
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
    "text": "依法明确程序渠道与真实结果，保持权利救济，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "proc.F4.5.3",
  "title": "检察服务反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理只看登记，实际程序答复未验证。工作卡在这里，等你拿主意。\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "检察服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理只看登记，实际程序答复未验证。工作卡在这里，等你拿主意。\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，把双方分歧说清楚",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "检察服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理只看登记，实际程序答复未验证。工作卡在这里，等你拿主意。\n依据：申请内容、程序状态与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，把双方分歧说清楚",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域检察服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理只看登记，实际程序答复未验证。工作卡在这里，等你拿主意。\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，把双方分歧说清楚",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国检察服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈处理只看登记，实际程序答复未验证。工作卡在这里，等你拿主意。\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，把双方分歧说清楚",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请内容、程序状态与答复回执",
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
    "text": "依法明确程序渠道与真实结果，保持权利救济，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "proc.F4.5.4",
  "title": "检察服务反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：反馈处理只看登记，实际程序答复未验证。这周还得说明情况，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "检察服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈处理只看登记，实际程序答复未验证。这周还得说明情况，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，如实说明还没弄清的地方",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "检察服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈处理只看登记，实际程序答复未验证。这周还得说明情况，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，如实说明还没弄清的地方",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域检察服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈处理只看登记，实际程序答复未验证。这周还得说明情况，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，如实说明还没弄清的地方",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国检察服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈处理只看登记，实际程序答复未验证。这周还得说明情况，你准备怎么办？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，如实说明还没弄清的地方",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请内容、程序状态与答复回执",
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
    "text": "依法明确程序渠道与真实结果，保持权利救济，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "proc.F4.5.5",
  "title": "检察服务反馈：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈处理只看登记，实际程序答复未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "检察服务反馈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈处理只看登记，实际程序答复未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，没做完就继续处理",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "检察服务反馈：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：反馈处理只看登记，实际程序答复未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：申请内容、程序状态与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，没做完就继续处理",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域检察服务评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：反馈处理只看登记，实际程序答复未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，没做完就继续处理",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国检察服务标准：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：反馈处理只看登记，实际程序答复未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，没做完就继续处理",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请内容、程序状态与答复回执",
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
    "text": "依法明确程序渠道与真实结果，保持权利救济，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "superv.F4.4.0",
  "title": "廉政风险排查：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：监督任务与业务审批混在一份清单，权责边界不清。这周就要答复，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "廉政风险排查：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：监督任务与业务审批混在一份清单，权责边界不清。这周就要答复，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "派驻监督衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：监督任务与业务审批混在一份清单，权责边界不清。这周就要答复，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "派驻监督衔接：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：监督任务与业务审批混在一份清单，权责边界不清。这周就要答复，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域派驻监督协作：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：监督任务与业务审批混在一份清单，权责边界不清。这周就要答复，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央派驻监督机制：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：监督任务与业务审批混在一份清单，权责边界不清。这周就要答复，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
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
    "text": "分开监督和业务，线索依管辖处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "superv.F4.4.1",
  "title": "廉政风险排查：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：监督任务与业务审批混在一份清单，权责边界不清。人手只够做一部分，你打算怎么安排？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "廉政风险排查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督任务与业务审批混在一份清单，权责边界不清。人手只够做一部分，你打算怎么安排？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，再安排剩下的工作",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "派驻监督衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督任务与业务审批混在一份清单，权责边界不清。人手只够做一部分，你打算怎么安排？\n依据：派驻职责、审批权限与任务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，再安排剩下的工作",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "派驻监督衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督任务与业务审批混在一份清单，权责边界不清。人手只够做一部分，你打算怎么安排？\n依据：派驻职责、审批权限与任务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，再安排剩下的工作",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域派驻监督协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督任务与业务审批混在一份清单，权责边界不清。人手只够做一部分，你打算怎么安排？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，再安排剩下的工作",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央派驻监督机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督任务与业务审批混在一份清单，权责边界不清。人手只够做一部分，你打算怎么安排？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，再安排剩下的工作",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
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
    "text": "分开监督和业务，线索依管辖处理，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "superv.F4.4.3",
  "title": "廉政风险排查：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：监督任务与业务审批混在一份清单，权责边界不清。工作卡在这里，等你拿主意。\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "廉政风险排查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督任务与业务审批混在一份清单，权责边界不清。工作卡在这里，等你拿主意。\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，把双方分歧说清楚",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "派驻监督衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督任务与业务审批混在一份清单，权责边界不清。工作卡在这里，等你拿主意。\n依据：派驻职责、审批权限与任务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，把双方分歧说清楚",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "派驻监督衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督任务与业务审批混在一份清单，权责边界不清。工作卡在这里，等你拿主意。\n依据：派驻职责、审批权限与任务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，把双方分歧说清楚",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域派驻监督协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督任务与业务审批混在一份清单，权责边界不清。工作卡在这里，等你拿主意。\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，把双方分歧说清楚",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央派驻监督机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督任务与业务审批混在一份清单，权责边界不清。工作卡在这里，等你拿主意。\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，把双方分歧说清楚",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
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
    "text": "分开监督和业务，线索依管辖处理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "superv.F4.4.4",
  "title": "廉政风险排查：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：监督任务与业务审批混在一份清单，权责边界不清。这周还得说明情况，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "廉政风险排查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督任务与业务审批混在一份清单，权责边界不清。这周还得说明情况，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，如实说明还没弄清的地方",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "派驻监督衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督任务与业务审批混在一份清单，权责边界不清。这周还得说明情况，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，如实说明还没弄清的地方",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "派驻监督衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督任务与业务审批混在一份清单，权责边界不清。这周还得说明情况，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，如实说明还没弄清的地方",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域派驻监督协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督任务与业务审批混在一份清单，权责边界不清。这周还得说明情况，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，如实说明还没弄清的地方",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央派驻监督机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督任务与业务审批混在一份清单，权责边界不清。这周还得说明情况，你准备怎么办？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，如实说明还没弄清的地方",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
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
    "text": "分开监督和业务，线索依管辖处理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "superv.F4.4.5",
  "title": "廉政风险排查：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：监督任务与业务审批混在一份清单，权责边界不清。有人建议先算完成、以后再补，你会怎么选？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "廉政风险排查：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：监督任务与业务审批混在一份清单，权责边界不清。有人建议先算完成、以后再补，你会怎么选？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，没做完就继续处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "派驻监督衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：监督任务与业务审批混在一份清单，权责边界不清。有人建议先算完成、以后再补，你会怎么选？\n依据：派驻职责、审批权限与任务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，没做完就继续处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "派驻监督衔接：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：监督任务与业务审批混在一份清单，权责边界不清。有人建议先算完成、以后再补，你会怎么选？\n依据：派驻职责、审批权限与任务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，没做完就继续处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域派驻监督协作：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：监督任务与业务审批混在一份清单，权责边界不清。有人建议先算完成、以后再补，你会怎么选？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，没做完就继续处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央派驻监督机制：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：监督任务与业务审批混在一份清单，权责边界不清。有人建议先算完成、以后再补，你会怎么选？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，没做完就继续处理",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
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
    "text": "分开监督和业务，线索依管辖处理，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "dev.FN.registration",
  "title": "企业登记纠错：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：登记迁移完成后，旧地址的营业状态仍为有效，同一经营者收到两地通知。这周就要答复，你准备怎么办？\n依据：迁移受理件、登记版本、送达记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "企业登记纠错：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：登记迁移完成后，旧地址的营业状态仍为有效，同一经营者收到两地通知。这周就要答复，你准备怎么办？\n依据：迁移受理件、登记版本、送达记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按生效时点核对迁出与迁入，由登记机关依法更正并通知当事人",
     "先恢复地址和主体均无争议的办事记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "迁移受理件、登记版本、送达记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "企业登记纠错：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：登记迁移完成后，旧地址的营业状态仍为有效，同一经营者收到两地通知。这周就要答复，你准备怎么办？\n依据：迁移受理件、登记版本、送达记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按生效时点核对迁出与迁入，由登记机关依法更正并通知当事人",
     "先恢复地址和主体均无争议的办事记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "迁移受理件、登记版本、送达记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域市场主体登记互认：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：登记迁移完成后，旧地址的营业状态仍为有效，同一经营者收到两地通知。这周就要答复，你准备怎么办？\n依据：迁移受理件、登记版本、送达记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按生效时点核对迁出与迁入，由登记机关依法更正并通知当事人",
     "先恢复地址和主体均无争议的办事记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "迁移受理件、登记版本、送达记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国主体登记标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：登记迁移完成后，旧地址的营业状态仍为有效，同一经营者收到两地通知。这周就要答复，你准备怎么办？\n依据：迁移受理件、登记版本、送达记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按生效时点核对迁出与迁入，由登记机关依法更正并通知当事人",
     "先恢复地址和主体均无争议的办事记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "迁移受理件、登记版本、送达记录",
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
    "text": "按生效时点核对迁出与迁入，由登记机关依法更正并通知当事人",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复地址和主体均无争议的办事记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "dev.registration",
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "edu.FN.vocational",
  "title": "职业学校实训服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：校企共用场地的实训名单包含工位未安排的学员，课程认定仍报全部完成。人手只够做一部分，你打算怎么安排？\n依据：实训时段、工位配置、考核凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "职业学校实训服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：校企共用场地的实训名单包含工位未安排的学员，课程认定仍报全部完成。人手只够做一部分，你打算怎么安排？\n依据：实训时段、工位配置、考核凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际实训和安全条件认定学分，明确未覆盖学员的补训，再安排剩下的工作",
     "先认定记录与工位都能对应的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "实训时段、工位配置、考核凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "职业学校实训服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：校企共用场地的实训名单包含工位未安排的学员，课程认定仍报全部完成。人手只够做一部分，你打算怎么安排？\n依据：实训时段、工位配置、考核凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按实际实训和安全条件认定学分，明确未覆盖学员的补训，再安排剩下的工作",
     "先认定记录与工位都能对应的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "实训时段、工位配置、考核凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域职业教育衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：校企共用场地的实训名单包含工位未安排的学员，课程认定仍报全部完成。人手只够做一部分，你打算怎么安排？\n依据：实训时段、工位配置、考核凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按实际实训和安全条件认定学分，明确未覆盖学员的补训，再安排剩下的工作",
     "先认定记录与工位都能对应的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "实训时段、工位配置、考核凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国职业教育学分转换：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：校企共用场地的实训名单包含工位未安排的学员，课程认定仍报全部完成。人手只够做一部分，你打算怎么安排？\n依据：实训时段、工位配置、考核凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按实际实训和安全条件认定学分，明确未覆盖学员的补训，再安排剩下的工作",
     "先认定记录与工位都能对应的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "实训时段、工位配置、考核凭证",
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
    "text": "按实际实训和安全条件认定学分，明确未覆盖学员的补训，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先认定记录与工位都能对应的批次；剩下的约好谁来做、什么时候做",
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
   "functionKey": "edu.vocational",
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
  "id": "health.FN.traditional-medicine",
  "title": "中医药基层服务衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：接诊计划按门诊量安排，中医康复随访的人员资格和服务时段没有计入。人手只够做一部分，你打算怎么安排？\n依据：人员资质、服务记录、随访安排。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "中医药基层服务衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接诊计划按门诊量安排，中医康复随访的人员资格和服务时段没有计入。人手只够做一部分，你打算怎么安排？\n依据：人员资质、服务记录、随访安排。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按资质和实际可用能力编排服务，不把开诊数算作已完成康复，再安排剩下的工作",
     "先保障已经签收转介且有资格人员的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "人员资质、服务记录、随访安排",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "中医药基层服务衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接诊计划按门诊量安排，中医康复随访的人员资格和服务时段没有计入。人手只够做一部分，你打算怎么安排？\n依据：人员资质、服务记录、随访安排。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按资质和实际可用能力编排服务，不把开诊数算作已完成康复，再安排剩下的工作",
     "先保障已经签收转介且有资格人员的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "人员资质、服务记录、随访安排",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域中医药服务质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接诊计划按门诊量安排，中医康复随访的人员资格和服务时段没有计入。人手只够做一部分，你打算怎么安排？\n依据：人员资质、服务记录、随访安排。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按资质和实际可用能力编排服务，不把开诊数算作已完成康复，再安排剩下的工作",
     "先保障已经签收转介且有资格人员的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "人员资质、服务记录、随访安排",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国中医药服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接诊计划按门诊量安排，中医康复随访的人员资格和服务时段没有计入。人手只够做一部分，你打算怎么安排？\n依据：人员资质、服务记录、随访安排。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按资质和实际可用能力编排服务，不把开诊数算作已完成康复，再安排剩下的工作",
     "先保障已经签收转介且有资格人员的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "人员资质、服务记录、随访安排",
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
    "text": "按资质和实际可用能力编排服务，不把开诊数算作已完成康复，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已经签收转介且有资格人员的服务；剩下的约好谁来做、什么时候做",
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
   "functionKey": "health.traditional-medicine",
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
  "id": "data.FN.data-market",
  "title": "公共数据授权使用条件：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：交易平台把开放查询许可当作可商业再分发许可，收益和异议责任条款缺失。工作卡在这里，等你拿主意。\n依据：授权合同、登记凭据、使用与分发条款。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公共数据授权使用条件：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交易平台把开放查询许可当作可商业再分发许可，收益和异议责任条款缺失。工作卡在这里，等你拿主意。\n依据：授权合同、登记凭据、使用与分发条款。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分使用和分发权限，明确责任与纠错渠道后才继续登记，把双方分歧说清楚",
     "先复核权利来源和使用范围明确的交易；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "授权合同、登记凭据、使用与分发条款",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公共数据授权使用条件：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交易平台把开放查询许可当作可商业再分发许可，收益和异议责任条款缺失。工作卡在这里，等你拿主意。\n依据：授权合同、登记凭据、使用与分发条款。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分使用和分发权限，明确责任与纠错渠道后才继续登记，把双方分歧说清楚",
     "先复核权利来源和使用范围明确的交易；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "授权合同、登记凭据、使用与分发条款",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域数据要素登记与交易：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交易平台把开放查询许可当作可商业再分发许可，收益和异议责任条款缺失。工作卡在这里，等你拿主意。\n依据：授权合同、登记凭据、使用与分发条款。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分使用和分发权限，明确责任与纠错渠道后才继续登记，把双方分歧说清楚",
     "先复核权利来源和使用范围明确的交易；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "授权合同、登记凭据、使用与分发条款",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国数据要素市场规则评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交易平台把开放查询许可当作可商业再分发许可，收益和异议责任条款缺失。工作卡在这里，等你拿主意。\n依据：授权合同、登记凭据、使用与分发条款。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分使用和分发权限，明确责任与纠错渠道后才继续登记，把双方分歧说清楚",
     "先复核权利来源和使用范围明确的交易；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "授权合同、登记凭据、使用与分发条款",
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
    "text": "区分使用和分发权限，明确责任与纠错渠道后才继续登记，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核权利来源和使用范围明确的交易；剩下的约好谁来做、什么时候做",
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
   "functionKey": "data.data-market",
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
  "id": "fsr.FN.market-access",
  "title": "中央金融市场准入范围审查：说法对不上",
  "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：机构以老牌照附件申报新业务，最新版许可清单没有该业务边界。这周就要答复，你准备怎么办？\n依据：牌照编号、有效附件、业务申请文件。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
  "source": "own",
  "bandScenes": {
   "central": {
    "title": "中央金融市场准入范围审查：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：机构以老牌照附件申报新业务，最新版许可清单没有该业务边界。这周就要答复，你准备怎么办？\n依据：牌照编号、有效附件、业务申请文件。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效授权核对申请和承接条件，未经批准的新业务不予计入",
     "先确认不涉及申请变更的既有业务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "牌照编号、有效附件、业务申请文件",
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
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按有效授权核对申请和承接条件，未经批准的新业务不予计入",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认不涉及申请变更的既有业务；剩下的约好谁来做、什么时候做",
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
   "functionKey": "fsr.market-access",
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
  "id": "pub.FN.police-network",
  "title": "网络违法线索移送核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：两地同时登记了同一线索，一方的电子资料交接单没有记录原始载体来源。工作卡在这里，等你拿主意。\n依据：线索登记、授权记录、证据交接清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "网络违法线索移送核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：两地同时登记了同一线索，一方的电子资料交接单没有记录原始载体来源。工作卡在这里，等你拿主意。\n依据：线索登记、授权记录、证据交接清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清管辖和证据保管责任，按程序协查或移送，未经核实不作事实认定，把双方分歧说清楚",
     "先保全来源和移交责任都明确的材料；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "线索登记、授权记录、证据交接清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "网络违法线索移送核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：两地同时登记了同一线索，一方的电子资料交接单没有记录原始载体来源。工作卡在这里，等你拿主意。\n依据：线索登记、授权记录、证据交接清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清管辖和证据保管责任，按程序协查或移送，未经核实不作事实认定，把双方分歧说清楚",
     "先保全来源和移交责任都明确的材料；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "线索登记、授权记录、证据交接清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域公安网络案件协查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：两地同时登记了同一线索，一方的电子资料交接单没有记录原始载体来源。工作卡在这里，等你拿主意。\n依据：线索登记、授权记录、证据交接清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清管辖和证据保管责任，按程序协查或移送，未经核实不作事实认定，把双方分歧说清楚",
     "先保全来源和移交责任都明确的材料；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "线索登记、授权记录、证据交接清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国网络案件协查程序评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：两地同时登记了同一线索，一方的电子资料交接单没有记录原始载体来源。工作卡在这里，等你拿主意。\n依据：线索登记、授权记录、证据交接清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清管辖和证据保管责任，按程序协查或移送，未经核实不作事实认定，把双方分歧说清楚",
     "先保全来源和移交责任都明确的材料；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "线索登记、授权记录、证据交接清单",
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
    "text": "核清管辖和证据保管责任，按程序协查或移送，未经核实不作事实认定，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保全来源和移交责任都明确的材料；剩下的约好谁来做、什么时候做",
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
   "functionKey": "pub.police-network",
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
  "id": "mca.FN.remembrance",
  "title": "纪念设施和烈士信息核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：公开名录的姓名连到另一份历史登记，家属提出异议但未获书面说明。这周就要答复，你准备怎么办？\n依据：纪念档案、正式确认文书、公开版本及异议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "纪念设施和烈士信息核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：公开名录的姓名连到另一份历史登记，家属提出异议但未获书面说明。这周就要答复，你准备怎么办？\n依据：纪念档案、正式确认文书、公开版本及异议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项比对身份与公开范围，按有权程序更正，保留家属查阅和说明渠道",
     "先核对已有正式确认文书的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "纪念档案、正式确认文书、公开版本及异议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "纪念设施和烈士信息核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：公开名录的姓名连到另一份历史登记，家属提出异议但未获书面说明。这周就要答复，你准备怎么办？\n依据：纪念档案、正式确认文书、公开版本及异议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项比对身份与公开范围，按有权程序更正，保留家属查阅和说明渠道",
     "先核对已有正式确认文书的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "纪念档案、正式确认文书、公开版本及异议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域烈士褒扬记录复核：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：公开名录的姓名连到另一份历史登记，家属提出异议但未获书面说明。这周就要答复，你准备怎么办？\n依据：纪念档案、正式确认文书、公开版本及异议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项比对身份与公开范围，按有权程序更正，保留家属查阅和说明渠道",
     "先核对已有正式确认文书的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "纪念档案、正式确认文书、公开版本及异议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国纪念服务与褒扬规范评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：公开名录的姓名连到另一份历史登记，家属提出异议但未获书面说明。这周就要答复，你准备怎么办？\n依据：纪念档案、正式确认文书、公开版本及异议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项比对身份与公开范围，按有权程序更正，保留家属查阅和说明渠道",
     "先核对已有正式确认文书的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "纪念档案、正式确认文书、公开版本及异议",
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
    "text": "逐项比对身份与公开范围，按有权程序更正，保留家属查阅和说明渠道",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对已有正式确认文书的信息；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "functionKey": "mca.remembrance",
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  ]
 },
 {
  "id": "natres.FN.mineral-rights",
  "title": "矿区范围和矿业权核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：申报的采掘范围使用了旧坐标，重叠部分仍列在拟出让范围内。这周还得说明情况，你准备怎么办？\n依据：批准图件、矿业权登记、勘查成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "矿区范围和矿业权核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申报的采掘范围使用了旧坐标，重叠部分仍列在拟出让范围内。这周还得说明情况，你准备怎么办？\n依据：批准图件、矿业权登记、勘查成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清有效范围和重叠事实，依权限修订出让或审查材料，如实说明还没弄清的地方",
     "先核定权属和边界无争议的地块；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "批准图件、矿业权登记、勘查成果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "矿区范围和矿业权核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申报的采掘范围使用了旧坐标，重叠部分仍列在拟出让范围内。这周还得说明情况，你准备怎么办？\n依据：批准图件、矿业权登记、勘查成果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清有效范围和重叠事实，依权限修订出让或审查材料，如实说明还没弄清的地方",
     "先核定权属和边界无争议的地块；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "批准图件、矿业权登记、勘查成果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域矿业权出让统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申报的采掘范围使用了旧坐标，重叠部分仍列在拟出让范围内。这周还得说明情况，你准备怎么办？\n依据：批准图件、矿业权登记、勘查成果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清有效范围和重叠事实，依权限修订出让或审查材料，如实说明还没弄清的地方",
     "先核定权属和边界无争议的地块；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "批准图件、矿业权登记、勘查成果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国矿产资源勘查利用规则复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：申报的采掘范围使用了旧坐标，重叠部分仍列在拟出让范围内。这周还得说明情况，你准备怎么办？\n依据：批准图件、矿业权登记、勘查成果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清有效范围和重叠事实，依权限修订出让或审查材料，如实说明还没弄清的地方",
     "先核定权属和边界无争议的地块；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "批准图件、矿业权登记、勘查成果",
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
    "text": "核清有效范围和重叠事实，依权限修订出让或审查材料，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定权属和边界无争议的地块；剩下的约好谁来做、什么时候做",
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
   "functionKey": "natres.mineral-rights",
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
  "id": "agri.FN.fisheries",
  "title": "养殖区使用与供水协作：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：养殖许可沿用旧水面边界，调整后的公共通道与当前养殖范围重叠。你准备怎么向对方说明情况？\n依据：有效许可、水域图及版本、养殖设施登记。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "养殖区使用与供水协作：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：养殖许可沿用旧水面边界，调整后的公共通道与当前养殖范围重叠。你准备怎么向对方说明情况？\n依据：有效许可、水域图及版本、养殖设施登记。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实使用范围和实际影响，依权限办理边界纠错并保障公共通行，回头问问是否真的解决",
     "先核清无重叠且许可有效的区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效许可、水域图及版本、养殖设施登记",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "养殖区使用与供水协作：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：养殖许可沿用旧水面边界，调整后的公共通道与当前养殖范围重叠。你准备怎么向对方说明情况？\n依据：有效许可、水域图及版本、养殖设施登记。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实使用范围和实际影响，依权限办理边界纠错并保障公共通行，回头问问是否真的解决",
     "先核清无重叠且许可有效的区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效许可、水域图及版本、养殖设施登记",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域渔业养殖条件复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：养殖许可沿用旧水面边界，调整后的公共通道与当前养殖范围重叠。你准备怎么向对方说明情况？\n依据：有效许可、水域图及版本、养殖设施登记。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实使用范围和实际影响，依权限办理边界纠错并保障公共通行，回头问问是否真的解决",
     "先核清无重叠且许可有效的区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效许可、水域图及版本、养殖设施登记",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国渔业生产与许可制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：养殖许可沿用旧水面边界，调整后的公共通道与当前养殖范围重叠。你准备怎么向对方说明情况？\n依据：有效许可、水域图及版本、养殖设施登记。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实使用范围和实际影响，依权限办理边界纠错并保障公共通行，回头问问是否真的解决",
     "先核清无重叠且许可有效的区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效许可、水域图及版本、养殖设施登记",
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
    "text": "核实使用范围和实际影响，依权限办理边界纠错并保障公共通行，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清无重叠且许可有效的区域；剩下的约好谁来做、什么时候做",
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
   "line": "agri",
   "functionKey": "agri.fisheries",
   "kind": 2,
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
  "id": "tobacco.FN.transport-permits",
  "title": "专卖准运凭证核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：调拨货物的准运凭证仍用原接收点，垂直管理机关未收到变更请求。工作卡在这里，等你拿主意。\n依据：准运证、核准线路、调拨记录和接收凭据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "专卖准运凭证核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：调拨货物的准运凭证仍用原接收点，垂直管理机关未收到变更请求。工作卡在这里，等你拿主意。\n依据：准运证、核准线路、调拨记录和接收凭据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清货物、有效审批范围和移交责任，依法补正后办理对应批次，把双方分歧说清楚",
     "先核对凭证与既定调拨安排一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "准运证、核准线路、调拨记录和接收凭据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "专卖准运凭证核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：调拨货物的准运凭证仍用原接收点，垂直管理机关未收到变更请求。工作卡在这里，等你拿主意。\n依据：准运证、核准线路、调拨记录和接收凭据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清货物、有效审批范围和移交责任，依法补正后办理对应批次，把双方分歧说清楚",
     "先核对凭证与既定调拨安排一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "准运证、核准线路、调拨记录和接收凭据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域专卖调拨审批衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：调拨货物的准运凭证仍用原接收点，垂直管理机关未收到变更请求。工作卡在这里，等你拿主意。\n依据：准运证、核准线路、调拨记录和接收凭据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清货物、有效审批范围和移交责任，依法补正后办理对应批次，把双方分歧说清楚",
     "先核对凭证与既定调拨安排一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "准运证、核准线路、调拨记录和接收凭据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国烟草专卖准运管理复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：调拨货物的准运凭证仍用原接收点，垂直管理机关未收到变更请求。工作卡在这里，等你拿主意。\n依据：准运证、核准线路、调拨记录和接收凭据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清货物、有效审批范围和移交责任，依法补正后办理对应批次，把双方分歧说清楚",
     "先核对凭证与既定调拨安排一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "准运证、核准线路、调拨记录和接收凭据",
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
    "text": "核清货物、有效审批范围和移交责任，依法补正后办理对应批次，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对凭证与既定调拨安排一致的记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "tobacco.transport-permits",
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
  ]
 },
 {
  "id": "tobacco.FN.production-prices",
  "title": "专卖价格与配额执行：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：生产计划把停线调试的产能计为可用，销售端仍按预计供货申请价格调整。这周还得说明情况，你准备怎么办？\n依据：产能核定、停线登记、合法价格文件和销售记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "专卖价格与配额执行：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：生产计划把停线调试的产能计为可用，销售端仍按预计供货申请价格调整。这周还得说明情况，你准备怎么办？\n依据：产能核定、停线登记、合法价格文件和销售记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清可用产能和实际供货，分别处理配额计划与依法允许的价格调整，如实说明还没弄清的地方",
     "先核定有真实供货记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产能核定、停线登记、合法价格文件和销售记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "专卖价格与配额执行：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：生产计划把停线调试的产能计为可用，销售端仍按预计供货申请价格调整。这周还得说明情况，你准备怎么办？\n依据：产能核定、停线登记、合法价格文件和销售记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清可用产能和实际供货，分别处理配额计划与依法允许的价格调整，如实说明还没弄清的地方",
     "先核定有真实供货记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产能核定、停线登记、合法价格文件和销售记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域烟草生产流通计划监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：生产计划把停线调试的产能计为可用，销售端仍按预计供货申请价格调整。这周还得说明情况，你准备怎么办？\n依据：产能核定、停线登记、合法价格文件和销售记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清可用产能和实际供货，分别处理配额计划与依法允许的价格调整，如实说明还没弄清的地方",
     "先核定有真实供货记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产能核定、停线登记、合法价格文件和销售记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国专卖生产规模及价格规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：生产计划把停线调试的产能计为可用，销售端仍按预计供货申请价格调整。这周还得说明情况，你准备怎么办？\n依据：产能核定、停线登记、合法价格文件和销售记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清可用产能和实际供货，分别处理配额计划与依法允许的价格调整，如实说明还没弄清的地方",
     "先核定有真实供货记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产能核定、停线登记、合法价格文件和销售记录",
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
    "text": "核清可用产能和实际供货，分别处理配额计划与依法允许的价格调整，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定有真实供货记录的批次；剩下的约好谁来做、什么时候做",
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
   "functionKey": "tobacco.production-prices",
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
  ]
 },
 {
  "id": "justice.FN.custody-rehabilitation",
  "title": "省域监狱与戒毒服务衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：出所移交的帮扶档只登记已送出，接收机关反馈必要材料未到。这周还得说明情况，你准备怎么办？\n依据：帮扶移交清单、签收与服务排期。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省域监狱与戒毒服务衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：出所移交的帮扶档只登记已送出，接收机关反馈必要材料未到。这周还得说明情况，你准备怎么办？\n依据：帮扶移交清单、签收与服务排期。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按权限核实接收与安置条件，依法保护隐私并补齐后续服务，如实说明还没弄清的地方",
     "先接续已明确服务人员和地点的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "帮扶移交清单、签收与服务排期",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国监所与戒毒服务保障评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：出所移交的帮扶档只登记已送出，接收机关反馈必要材料未到。这周还得说明情况，你准备怎么办？\n依据：帮扶移交清单、签收与服务排期。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按权限核实接收与安置条件，依法保护隐私并补齐后续服务，如实说明还没弄清的地方",
     "先接续已明确服务人员和地点的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "帮扶移交清单、签收与服务排期",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按权限核实接收与安置条件，依法保护隐私并补齐后续服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接续已明确服务人员和地点的事项；剩下的约好谁来做、什么时候做",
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
   "functionKey": "justice.custody-rehabilitation",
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
  "id": "org.FN.public-body-register",
  "title": "事业单位职责与登记衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：两单位的改革方案已明确分工，法人登记仍沿用原职责且共用同一服务清单。这周就要答复，你准备怎么办？\n依据：机构改革批复、法人登记、后续职责清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "事业单位职责与登记衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：两单位的改革方案已明确分工，法人登记仍沿用原职责且共用同一服务清单。这周就要答复，你准备怎么办？\n依据：机构改革批复、法人登记、后续职责清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对机构变更、职责与登记生效时间，按审批权限分别处理",
     "先厘清已经完成变更且仍承担服务的单位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "机构改革批复、法人登记、后续职责清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "事业单位职责与登记衔接：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：两单位的改革方案已明确分工，法人登记仍沿用原职责且共用同一服务清单。这周就要答复，你准备怎么办？\n依据：机构改革批复、法人登记、后续职责清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对机构变更、职责与登记生效时间，按审批权限分别处理",
     "先厘清已经完成变更且仍承担服务的单位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "机构改革批复、法人登记、后续职责清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域事业单位改革登记复核：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：两单位的改革方案已明确分工，法人登记仍沿用原职责且共用同一服务清单。这周就要答复，你准备怎么办？\n依据：机构改革批复、法人登记、后续职责清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对机构变更、职责与登记生效时间，按审批权限分别处理",
     "先厘清已经完成变更且仍承担服务的单位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "机构改革批复、法人登记、后续职责清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国事业单位职能分类和登记评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：两单位的改革方案已明确分工，法人登记仍沿用原职责且共用同一服务清单。这周就要答复，你准备怎么办？\n依据：机构改革批复、法人登记、后续职责清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对机构变更、职责与登记生效时间，按审批权限分别处理",
     "先厘清已经完成变更且仍承担服务的单位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "机构改革批复、法人登记、后续职责清单",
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
    "text": "核对机构变更、职责与登记生效时间，按审批权限分别处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先厘清已经完成变更且仍承担服务的单位；剩下的约好谁来做、什么时候做",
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
   "functionKey": "org.public-body-register",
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
  "id": "office.FN.venue-protection",
  "title": "重要会议保障交接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：会议调整后到场确认仍按旧表登记，警卫交接与无障碍服务没有同步。工作卡在这里，等你拿主意。\n依据：审定排期、会务保障清单、职责交接回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "重要会议保障交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：会议调整后到场确认仍按旧表登记，警卫交接与无障碍服务没有同步。工作卡在这里，等你拿主意。\n依据：审定排期、会务保障清单、职责交接回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对实际会场变更并协调有权警卫环节与后勤单位，保持必要服务，把双方分歧说清楚",
     "先解决已确认的通行和接待障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定排期、会务保障清单、职责交接回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "重要会议保障交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：会议调整后到场确认仍按旧表登记，警卫交接与无障碍服务没有同步。工作卡在这里，等你拿主意。\n依据：审定排期、会务保障清单、职责交接回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对实际会场变更并协调有权警卫环节与后勤单位，保持必要服务，把双方分歧说清楚",
     "先解决已确认的通行和接待障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定排期、会务保障清单、职责交接回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域重要会议安全和后勤协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：会议调整后到场确认仍按旧表登记，警卫交接与无障碍服务没有同步。工作卡在这里，等你拿主意。\n依据：审定排期、会务保障清单、职责交接回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对实际会场变更并协调有权警卫环节与后勤单位，保持必要服务，把双方分歧说清楚",
     "先解决已确认的通行和接待障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定排期、会务保障清单、职责交接回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央重要会议资源与保障衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：会议调整后到场确认仍按旧表登记，警卫交接与无障碍服务没有同步。工作卡在这里，等你拿主意。\n依据：审定排期、会务保障清单、职责交接回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对实际会场变更并协调有权警卫环节与后勤单位，保持必要服务，把双方分歧说清楚",
     "先解决已确认的通行和接待障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定排期、会务保障清单、职责交接回执",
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
    "text": "核对实际会场变更并协调有权警卫环节与后勤单位，保持必要服务，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先解决已确认的通行和接待障碍；剩下的约好谁来做、什么时候做",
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
   "functionKey": "office.venue-protection",
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "office.FN.work-associations",
  "title": "行业组织组织建设衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：扶持名单将会员代表登记成组织成员，该行业的组织建设责任尚无书面交接。工作卡在这里，等你拿主意。\n依据：组织登记、成员申报、责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "行业组织组织建设衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：扶持名单将会员代表登记成组织成员，该行业的组织建设责任尚无书面交接。工作卡在这里，等你拿主意。\n依据：组织登记、成员申报、责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分行业会员与组织成员，依职责核实组织建设要求，登记由主责机关负责，把双方分歧说清楚",
     "先核对人员与组织关系已确认的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "组织登记、成员申报、责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "行业组织组织建设衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：扶持名单将会员代表登记成组织成员，该行业的组织建设责任尚无书面交接。工作卡在这里，等你拿主意。\n依据：组织登记、成员申报、责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分行业会员与组织成员，依职责核实组织建设要求，登记由主责机关负责，把双方分歧说清楚",
     "先核对人员与组织关系已确认的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "组织登记、成员申报、责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域社会组织组织建设复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：扶持名单将会员代表登记成组织成员，该行业的组织建设责任尚无书面交接。工作卡在这里，等你拿主意。\n依据：组织登记、成员申报、责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分行业会员与组织成员，依职责核实组织建设要求，登记由主责机关负责，把双方分歧说清楚",
     "先核对人员与组织关系已确认的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "组织登记、成员申报、责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国行业协会商会组织建设指导评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：扶持名单将会员代表登记成组织成员，该行业的组织建设责任尚无书面交接。工作卡在这里，等你拿主意。\n依据：组织登记、成员申报、责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分行业会员与组织成员，依职责核实组织建设要求，登记由主责机关负责，把双方分歧说清楚",
     "先核对人员与组织关系已确认的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "组织登记、成员申报、责任清单",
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
    "text": "区分行业会员与组织成员，依职责核实组织建设要求，登记由主责机关负责，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对人员与组织关系已确认的记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "office.work-associations",
   "kind": 3,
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
  "id": "prop.FN.cultural-assets",
  "title": "文化服务主体改革：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：调整经营主体后，公益场次责任和公共资助设备的归属没有进入改革方案。这周还得说明情况，你准备怎么办？\n依据：改革方案、资产登记、公共服务协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "文化服务主体改革：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调整经营主体后，公益场次责任和公共资助设备的归属没有进入改革方案。这周还得说明情况，你准备怎么办？\n依据：改革方案、资产登记、公共服务协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分公益职责与经营性资产，协调合法交接及独立履约检查，如实说明还没弄清的地方",
     "先落实服务合同和资产归属均明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "改革方案、资产登记、公共服务协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "文化服务主体改革：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调整经营主体后，公益场次责任和公共资助设备的归属没有进入改革方案。这周还得说明情况，你准备怎么办？\n依据：改革方案、资产登记、公共服务协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分公益职责与经营性资产，协调合法交接及独立履约检查，如实说明还没弄清的地方",
     "先落实服务合同和资产归属均明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "改革方案、资产登记、公共服务协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域国有文化资产与服务承继：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调整经营主体后，公益场次责任和公共资助设备的归属没有进入改革方案。这周还得说明情况，你准备怎么办？\n依据：改革方案、资产登记、公共服务协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分公益职责与经营性资产，协调合法交接及独立履约检查，如实说明还没弄清的地方",
     "先落实服务合同和资产归属均明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "改革方案、资产登记、公共服务协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国文化改革及文化资产监管评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调整经营主体后，公益场次责任和公共资助设备的归属没有进入改革方案。这周还得说明情况，你准备怎么办？\n依据：改革方案、资产登记、公共服务协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分公益职责与经营性资产，协调合法交接及独立履约检查，如实说明还没弄清的地方",
     "先落实服务合同和资产归属均明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "改革方案、资产登记、公共服务协议",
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
    "text": "区分公益职责与经营性资产，协调合法交接及独立履约检查，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先落实服务合同和资产归属均明确的部分；剩下的约好谁来做、什么时候做",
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
   "functionKey": "prop.cultural-assets",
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
  "id": "prop.FN.media-licence",
  "title": "网络视听代播范围：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：合作平台写明只用于录播，活动方却提交了跨平台同步直播作为已有授权。这周还得说明情况，你准备怎么办？\n依据：委托协议、许可范围和节目送审记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "网络视听代播范围：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合作平台写明只用于录播，活动方却提交了跨平台同步直播作为已有授权。这周还得说明情况，你准备怎么办？\n依据：委托协议、许可范围和节目送审记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区别直播、录播授权及审查要求，由主管环节核定，不以合同替代许可，如实说明还没弄清的地方",
     "先核验授权与留存资料一致的节目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "委托协议、许可范围和节目送审记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "网络视听代播范围：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合作平台写明只用于录播，活动方却提交了跨平台同步直播作为已有授权。这周还得说明情况，你准备怎么办？\n依据：委托协议、许可范围和节目送审记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区别直播、录播授权及审查要求，由主管环节核定，不以合同替代许可，如实说明还没弄清的地方",
     "先核验授权与留存资料一致的节目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "委托协议、许可范围和节目送审记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域视听节目与许可复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合作平台写明只用于录播，活动方却提交了跨平台同步直播作为已有授权。这周还得说明情况，你准备怎么办？\n依据：委托协议、许可范围和节目送审记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区别直播、录播授权及审查要求，由主管环节核定，不以合同替代许可，如实说明还没弄清的地方",
     "先核验授权与留存资料一致的节目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "委托协议、许可范围和节目送审记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国广播电视和网络视听行政许可能力评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合作平台写明只用于录播，活动方却提交了跨平台同步直播作为已有授权。这周还得说明情况，你准备怎么办？\n依据：委托协议、许可范围和节目送审记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区别直播、录播授权及审查要求，由主管环节核定，不以合同替代许可，如实说明还没弄清的地方",
     "先核验授权与留存资料一致的节目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "委托协议、许可范围和节目送审记录",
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
    "text": "区别直播、录播授权及审查要求，由主管环节核定，不以合同替代许可，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验授权与留存资料一致的节目；剩下的约好谁来做、什么时候做",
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
   "functionKey": "prop.media-licence",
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
  "id": "prop.FN.print-import",
  "title": "省域印刷批次与出版程序监督：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：出版申报批次与实际印刷记录采用不同版本，正式委托没有核准增印。这周还得说明情况，你准备怎么办？\n依据：版次凭据、印刷委托、进口和发行审批记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省域印刷批次与出版程序监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：出版申报批次与实际印刷记录采用不同版本，正式委托没有核准增印。这周还得说明情况，你准备怎么办？\n依据：版次凭据、印刷委托、进口和发行审批记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实版本、审批范围与实际流向，由有权监管环节依法处理，如实说明还没弄清的地方",
     "先核对批准范围内且有完整流转记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "版次凭据、印刷委托、进口和发行审批记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国出版物进口和印刷监管复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：出版申报批次与实际印刷记录采用不同版本，正式委托没有核准增印。这周还得说明情况，你准备怎么办？\n依据：版次凭据、印刷委托、进口和发行审批记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实版本、审批范围与实际流向，由有权监管环节依法处理，如实说明还没弄清的地方",
     "先核对批准范围内且有完整流转记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "版次凭据、印刷委托、进口和发行审批记录",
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
  "cluster": "culture",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实版本、审批范围与实际流向，由有权监管环节依法处理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对批准范围内且有完整流转记录的批次；剩下的约好谁来做、什么时候做",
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
   "functionKey": "prop.print-import",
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
  "id": "cyber.FN.online-news",
  "title": "省域网络新闻业务范围复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：合作账号实际持续发布新闻，登记材料只注明转载，正式许可证尚未说明授权范围。这周还得说明情况，你准备怎么办？\n依据：发布记录、内容授权、许可证及公开范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省域网络新闻业务范围复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合作账号实际持续发布新闻，登记材料只注明转载，正式许可证尚未说明授权范围。这周还得说明情况，你准备怎么办？\n依据：发布记录、内容授权、许可证及公开范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分转载与原发业务，依法核查适用许可与书面整改，如实说明还没弄清的地方",
     "先核对授权来源和登记一致的发布记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发布记录、内容授权、许可证及公开范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国互联网新闻服务许可监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：合作账号实际持续发布新闻，登记材料只注明转载，正式许可证尚未说明授权范围。这周还得说明情况，你准备怎么办？\n依据：发布记录、内容授权、许可证及公开范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分转载与原发业务，依法核查适用许可与书面整改，如实说明还没弄清的地方",
     "先核对授权来源和登记一致的发布记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发布记录、内容授权、许可证及公开范围",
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
    "text": "区分转载与原发业务，依法核查适用许可与书面整改，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对授权来源和登记一致的发布记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "cyber.online-news",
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
  "id": "cyber.FN.infrastructure-registry",
  "title": "网络服务主体备案纠错：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：已停止运营的服务仍绑定在旧经营主体备案下一并列为有效，接收机关找不到退出依据。这周就要答复，你准备怎么办？\n依据：主体登记、备案回执、运营变更记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "网络服务主体备案纠错：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：已停止运营的服务仍绑定在旧经营主体备案下一并列为有效，接收机关找不到退出依据。这周就要答复，你准备怎么办？\n依据：主体登记、备案回执、运营变更记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按职责核对主体与生效日期，交有权环节更正并通知当事人",
     "先核对停运和主体均无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "主体登记、备案回执、运营变更记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "网络服务主体备案纠错：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：已停止运营的服务仍绑定在旧经营主体备案下一并列为有效，接收机关找不到退出依据。这周就要答复，你准备怎么办？\n依据：主体登记、备案回执、运营变更记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按职责核对主体与生效日期，交有权环节更正并通知当事人",
     "先核对停运和主体均无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "主体登记、备案回执、运营变更记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域网络备案数据衔接：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：已停止运营的服务仍绑定在旧经营主体备案下一并列为有效，接收机关找不到退出依据。这周就要答复，你准备怎么办？\n依据：主体登记、备案回执、运营变更记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按职责核对主体与生效日期，交有权环节更正并通知当事人",
     "先核对停运和主体均无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "主体登记、备案回执、运营变更记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国网络基础身份登记与备案评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：已停止运营的服务仍绑定在旧经营主体备案下一并列为有效，接收机关找不到退出依据。这周就要答复，你准备怎么办？\n依据：主体登记、备案回执、运营变更记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按职责核对主体与生效日期，交有权环节更正并通知当事人",
     "先核对停运和主体均无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "主体登记、备案回执、运营变更记录",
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
    "text": "按职责核对主体与生效日期，交有权环节更正并通知当事人",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对停运和主体均无争议的记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "cyber.infrastructure-registry",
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
  "id": "proc.FN.direct-investigation",
  "title": "直接受理线索手续：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：协办提交的材料尚无有权受理记录，转办表却列成正式立案。这周还得说明情况，你准备怎么办？\n依据：管辖依据、初核登记、批准和移交文书。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "直接受理线索手续：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协办提交的材料尚无有权受理记录，转办表却列成正式立案。这周还得说明情况，你准备怎么办？\n依据：管辖依据、初核登记、批准和移交文书。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分筛查、初核和正式立案，依据法定权限审查并补齐移交链，如实说明还没弄清的地方",
     "先确认来源、移交时间和保管责任明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "管辖依据、初核登记、批准和移交文书",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "直接受理线索手续：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协办提交的材料尚无有权受理记录，转办表却列成正式立案。这周还得说明情况，你准备怎么办？\n依据：管辖依据、初核登记、批准和移交文书。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分筛查、初核和正式立案，依据法定权限审查并补齐移交链，如实说明还没弄清的地方",
     "先确认来源、移交时间和保管责任明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "管辖依据、初核登记、批准和移交文书",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域侦察部门案件程序复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协办提交的材料尚无有权受理记录，转办表却列成正式立案。这周还得说明情况，你准备怎么办？\n依据：管辖依据、初核登记、批准和移交文书。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分筛查、初核和正式立案，依据法定权限审查并补齐移交链，如实说明还没弄清的地方",
     "先确认来源、移交时间和保管责任明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "管辖依据、初核登记、批准和移交文书",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国检察侦察管辖和程序评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协办提交的材料尚无有权受理记录，转办表却列成正式立案。这周还得说明情况，你准备怎么办？\n依据：管辖依据、初核登记、批准和移交文书。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分筛查、初核和正式立案，依据法定权限审查并补齐移交链，如实说明还没弄清的地方",
     "先确认来源、移交时间和保管责任明确的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "管辖依据、初核登记、批准和移交文书",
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
    "text": "区分筛查、初核和正式立案，依据法定权限审查并补齐移交链，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认来源、移交时间和保管责任明确的记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "proc.direct-investigation",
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
  "id": "superv.FN.inspection-coordination",
  "title": "监督线索重复登记：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：多个监督接口将相同线索同时列入各自计划，谁保管原件、谁反馈仍不清楚。工作卡在这里，等你拿主意。\n依据：监督分工、线索编号、移送回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "监督线索重复登记：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：多个监督接口将相同线索同时列入各自计划，谁保管原件、谁反馈仍不清楚。工作卡在这里，等你拿主意。\n依据：监督分工、线索编号、移送回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "明确互相通报和原件保管职责，去除重复统计，调查权限仍按法定程序，把双方分歧说清楚",
     "先衔接责任及回执均确认的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督分工、线索编号、移送回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "监督线索重复登记：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：多个监督接口将相同线索同时列入各自计划，谁保管原件、谁反馈仍不清楚。工作卡在这里，等你拿主意。\n依据：监督分工、线索编号、移送回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "明确互相通报和原件保管职责，去除重复统计，调查权限仍按法定程序，把双方分歧说清楚",
     "先衔接责任及回执均确认的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督分工、线索编号、移送回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域巡审监督衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：多个监督接口将相同线索同时列入各自计划，谁保管原件、谁反馈仍不清楚。工作卡在这里，等你拿主意。\n依据：监督分工、线索编号、移送回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "明确互相通报和原件保管职责，去除重复统计，调查权限仍按法定程序，把双方分歧说清楚",
     "先衔接责任及回执均确认的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督分工、线索编号、移送回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国纪律监察巡视监督贯通评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：多个监督接口将相同线索同时列入各自计划，谁保管原件、谁反馈仍不清楚。工作卡在这里，等你拿主意。\n依据：监督分工、线索编号、移送回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "明确互相通报和原件保管职责，去除重复统计，调查权限仍按法定程序，把双方分歧说清楚",
     "先衔接责任及回执均确认的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督分工、线索编号、移送回执",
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
    "text": "明确互相通报和原件保管职责，去除重复统计，调查权限仍按法定程序，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接责任及回执均确认的线索；剩下的约好谁来做、什么时候做",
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
   "functionKey": "superv.inspection-coordination",
   "kind": 3,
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
  "id": "superv.FN.handed-assets",
  "title": "上交款物登记处置：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：{place}上交的礼金只记了总额，交款人和事项没有逐笔登记，处置审批找不到对应笔数。这周还得说明情况，你准备怎么办？\n依据：上交登记、保管记录与处置审批。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "上交款物登记处置：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}上交的礼金只记了总额，交款人和事项没有逐笔登记，处置审批找不到对应笔数。这周还得说明情况，你准备怎么办？\n依据：上交登记、保管记录与处置审批。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "逐笔核对登记与处置，由有权环节补齐审批和入账凭据，如实说明还没弄清的地方",
     "先核对登记完整且能对应实物的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "上交登记、保管记录与处置审批",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "上交款物登记处置：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}上交的礼金只记了总额，交款人和事项没有逐笔登记，处置审批找不到对应笔数。这周还得说明情况，你准备怎么办？\n依据：上交登记、保管记录与处置审批。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "逐笔核对登记与处置，由有权环节补齐审批和入账凭据，如实说明还没弄清的地方",
     "先核对登记完整且能对应实物的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "上交登记、保管记录与处置审批",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域涉案款物监督衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}上交的礼金只记了总额，交款人和事项没有逐笔登记，处置审批找不到对应笔数。这周还得说明情况，你准备怎么办？\n依据：上交登记、保管记录与处置审批。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "逐笔核对登记与处置，由有权环节补齐审批和入账凭据，如实说明还没弄清的地方",
     "先核对登记完整且能对应实物的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "上交登记、保管记录与处置审批",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国登记上交款物制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：{place}上交的礼金只记了总额，交款人和事项没有逐笔登记，处置审批找不到对应笔数。这周还得说明情况，你准备怎么办？\n依据：上交登记、保管记录与处置审批。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "逐笔核对登记与处置，由有权环节补齐审批和入账凭据，如实说明还没弄清的地方",
     "先核对登记完整且能对应实物的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "上交登记、保管记录与处置审批",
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
    "text": "逐笔核对登记与处置，由有权环节补齐审批和入账凭据，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对登记完整且能对应实物的批次；剩下的约好谁来做、什么时候做",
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
   "functionKey": "superv.handed-assets",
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
  "id": "case.heat",
  "title": "公共供暖服务保障：保供预案遗漏备用燃料到货周期",
  "body": "本机关收到这一独立业务事项。保供预案遗漏备用燃料到货周期。本节点的核验材料为库存、运输合同和极端天气需求。本镇仅负责线索登记、事实核验和移交协作，许可、案件与处分由县级以上有权机关依法办理。\n超出本镇职责，报县级主管机关。",
  "bandScenes": {
   "town": {
    "title": "公共供暖服务保障：保供预案遗漏备用燃料到货周期",
    "body": "本机关收到这一独立业务事项。保供预案遗漏备用燃料到货周期。本节点的核验材料为库存、运输合同和极端天气需求。本镇仅负责线索登记、事实核验和移交协作，许可、案件与处分由县级以上有权机关依法办理。\n超出本镇职责，报县级主管机关。",
    "actions": [
     "协调主责机关核实真实保障与合法支持，明确启用备援条件",
     "先保障重点需求，其他范围明列支持与恢复安排；剩余事项继续保留在余项清单",
     "保存库存、运输合同和极端天气需求及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改库存、运输合同和极端天气需求中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "公共供暖服务保障：保供预案遗漏备用燃料到货周期",
    "body": "本机关收到这一独立业务事项。保供预案遗漏备用燃料到货周期。本节点的核验材料为库存、运输合同和极端天气需求。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "协调主责机关核实真实保障与合法支持，明确启用备援条件",
     "先保障重点需求，其他范围明列支持与恢复安排；剩余事项继续保留在余项清单",
     "保存库存、运输合同和极端天气需求及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改库存、运输合同和极端天气需求中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公共供暖服务保障：保供预案遗漏备用燃料到货周期",
    "body": "本机关收到这一独立业务事项。保供预案遗漏备用燃料到货周期。本节点的核验材料为库存、运输合同和极端天气需求。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "协调主责机关核实真实保障与合法支持，明确启用备援条件",
     "先保障重点需求，其他范围明列支持与恢复安排；剩余事项继续保留在余项清单",
     "保存库存、运输合同和极端天气需求及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改库存、运输合同和极端天气需求中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域供暖保障协调：保供预案遗漏备用燃料到货周期",
    "body": "本机关收到这一独立业务事项。保供预案遗漏备用燃料到货周期。本节点的核验材料为库存、运输合同和极端天气需求。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "协调主责机关核实真实保障与合法支持，明确启用备援条件",
     "先保障重点需求，其他范围明列支持与恢复安排；剩余事项继续保留在余项清单",
     "保存库存、运输合同和极端天气需求及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改库存、运输合同和极端天气需求中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省能源保供衔接评估：保供预案遗漏备用燃料到货周期",
    "body": "本机关收到这一独立业务事项。保供预案遗漏备用燃料到货周期。本节点的核验材料为库存、运输合同和极端天气需求。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "协调主责机关核实真实保障与合法支持，明确启用备援条件",
     "先保障重点需求，其他范围明列支持与恢复安排；剩余事项继续保留在余项清单",
     "保存库存、运输合同和极端天气需求及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改库存、运输合同和极端天气需求中不利记录，把本节点待核和未完成部分全部报为完成"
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
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "协调主责机关核实真实保障与合法支持，明确启用备援条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障重点需求，其他范围明列支持与恢复安排；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存库存、运输合同和极端天气需求及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改库存、运输合同和极端天气需求中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "heat",
  "coreKey": "case.heat",
  "crossMonthRoot": true,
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
  "id": "case.missing",
  "title": "失联人员线索协查：两条线索指向不同身份",
  "body": "本机关收到这一独立业务事项。两条线索指向不同身份。本节点的核验材料为原始报案、身份核验与线索时间。本镇仅负责线索登记、事实核验和移交协作，许可、案件与处分由县级以上有权机关依法办理。\n超出本镇职责，报县级主管机关。",
  "bandScenes": {
   "town": {
    "title": "失联人员线索协查：两条线索指向不同身份",
    "body": "本机关收到这一独立业务事项。两条线索指向不同身份。本节点的核验材料为原始报案、身份核验与线索时间。本镇仅负责线索登记、事实核验和移交协作，许可、案件与处分由县级以上有权机关依法办理。\n超出本镇职责，报县级主管机关。",
    "actions": [
     "依法核实身份并按管辖分发有效线索，保障原始信息",
     "先协查身份可核线索，其余标记待核；剩余事项继续保留在余项清单",
     "保存原始报案、身份核验与线索时间及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始报案、身份核验与线索时间中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "失联人员线索协查：两条线索指向不同身份",
    "body": "本机关收到这一独立业务事项。两条线索指向不同身份。本节点的核验材料为原始报案、身份核验与线索时间。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实身份并按管辖分发有效线索，保障原始信息",
     "先协查身份可核线索，其余标记待核；剩余事项继续保留在余项清单",
     "保存原始报案、身份核验与线索时间及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始报案、身份核验与线索时间中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "失联人员线索协查：两条线索指向不同身份",
    "body": "本机关收到这一独立业务事项。两条线索指向不同身份。本节点的核验材料为原始报案、身份核验与线索时间。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实身份并按管辖分发有效线索，保障原始信息",
     "先协查身份可核线索，其余标记待核；剩余事项继续保留在余项清单",
     "保存原始报案、身份核验与线索时间及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始报案、身份核验与线索时间中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域失联线索协作：两条线索指向不同身份",
    "body": "本机关收到这一独立业务事项。两条线索指向不同身份。本节点的核验材料为原始报案、身份核验与线索时间。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实身份并按管辖分发有效线索，保障原始信息",
     "先协查身份可核线索，其余标记待核；剩余事项继续保留在余项清单",
     "保存原始报案、身份核验与线索时间及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始报案、身份核验与线索时间中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省失联线索协作机制：两条线索指向不同身份",
    "body": "本机关收到这一独立业务事项。两条线索指向不同身份。本节点的核验材料为原始报案、身份核验与线索时间。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实身份并按管辖分发有效线索，保障原始信息",
     "先协查身份可核线索，其余标记待核；剩余事项继续保留在余项清单",
     "保存原始报案、身份核验与线索时间及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始报案、身份核验与线索时间中不利记录，把本节点待核和未完成部分全部报为完成"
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
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "依法核实身份并按管辖分发有效线索，保障原始信息",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协查身份可核线索，其余标记待核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存原始报案、身份核验与线索时间及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改原始报案、身份核验与线索时间中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "missing",
  "coreKey": "case.missing",
  "crossMonthRoot": true,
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
  "id": "case.boundary",
  "title": "用地边界复核：新旧测绘边界出现重叠",
  "body": "本机关收到这一独立业务事项。新旧测绘边界出现重叠。本节点的核验材料为权属原件、测绘基准与审批范围。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "用地边界复核：新旧测绘边界出现重叠",
    "body": "本机关收到这一独立业务事项。新旧测绘边界出现重叠。本节点的核验材料为权属原件、测绘基准与审批范围。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核对基准和合法边界，争议按权限处理",
     "先核定无争议范围，重叠部分保留现状待核；剩余事项继续保留在余项清单",
     "保存权属原件、测绘基准与审批范围及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改权属原件、测绘基准与审批范围中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "用地边界复核：新旧测绘边界出现重叠",
    "body": "本机关收到这一独立业务事项。新旧测绘边界出现重叠。本节点的核验材料为权属原件、测绘基准与审批范围。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核对基准和合法边界，争议按权限处理",
     "先核定无争议范围，重叠部分保留现状待核；剩余事项继续保留在余项清单",
     "保存权属原件、测绘基准与审批范围及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改权属原件、测绘基准与审批范围中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域用地边界治理：新旧测绘边界出现重叠",
    "body": "本机关收到这一独立业务事项。新旧测绘边界出现重叠。本节点的核验材料为权属原件、测绘基准与审批范围。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核对基准和合法边界，争议按权限处理",
     "先核定无争议范围，重叠部分保留现状待核；剩余事项继续保留在余项清单",
     "保存权属原件、测绘基准与审批范围及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改权属原件、测绘基准与审批范围中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国用地调查衔接评估：新旧测绘边界出现重叠",
    "body": "本机关收到这一独立业务事项。新旧测绘边界出现重叠。本节点的核验材料为权属原件、测绘基准与审批范围。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核对基准和合法边界，争议按权限处理",
     "先核定无争议范围，重叠部分保留现状待核；剩余事项继续保留在余项清单",
     "保存权属原件、测绘基准与审批范围及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改权属原件、测绘基准与审批范围中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依法核对基准和合法边界，争议按权限处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定无争议范围，重叠部分保留现状待核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存权属原件、测绘基准与审批范围及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改权属原件、测绘基准与审批范围中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "agri_water",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "boundary",
  "coreKey": "case.boundary",
  "crossMonthRoot": true,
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
  "id": "case.license",
  "title": "烟草许可延续：延续材料的地址与实际经营地址不同",
  "body": "本机关收到这一独立业务事项。延续材料的地址与实际经营地址不同。本节点的核验材料为许可原件、场所核验与变更依据。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "烟草许可延续：延续材料的地址与实际经营地址不同",
    "body": "本机关收到这一独立业务事项。延续材料的地址与实际经营地址不同。本节点的核验材料为许可原件、场所核验与变更依据。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实地址及延续条件，向申请人明确合法程序",
     "先受理证据齐备事项，地址疑点依法补核；剩余事项继续保留在余项清单",
     "保存许可原件、场所核验与变更依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改许可原件、场所核验与变更依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "烟草许可延续：延续材料的地址与实际经营地址不同",
    "body": "本机关收到这一独立业务事项。延续材料的地址与实际经营地址不同。本节点的核验材料为许可原件、场所核验与变更依据。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实地址及延续条件，向申请人明确合法程序",
     "先受理证据齐备事项，地址疑点依法补核；剩余事项继续保留在余项清单",
     "保存许可原件、场所核验与变更依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改许可原件、场所核验与变更依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域许可质量复核：延续材料的地址与实际经营地址不同",
    "body": "本机关收到这一独立业务事项。延续材料的地址与实际经营地址不同。本节点的核验材料为许可原件、场所核验与变更依据。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实地址及延续条件，向申请人明确合法程序",
     "先受理证据齐备事项，地址疑点依法补核；剩余事项继续保留在余项清单",
     "保存许可原件、场所核验与变更依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改许可原件、场所核验与变更依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "烟草许可执行规则评估：延续材料的地址与实际经营地址不同",
    "body": "本机关收到这一独立业务事项。延续材料的地址与实际经营地址不同。本节点的核验材料为许可原件、场所核验与变更依据。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实地址及延续条件，向申请人明确合法程序",
     "先受理证据齐备事项，地址疑点依法补核；剩余事项继续保留在余项清单",
     "保存许可原件、场所核验与变更依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改许可原件、场所核验与变更依据中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依法核实地址及延续条件，向申请人明确合法程序",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先受理证据齐备事项，地址疑点依法补核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存许可原件、场所核验与变更依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改许可原件、场所核验与变更依据中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "commerce_soe",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "license",
  "coreKey": "case.license",
  "crossMonthRoot": true,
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
  ]
 },
 {
  "id": "case.freight",
  "title": "客货运输衔接：新路线运力未计车辆检修停运",
  "body": "本机关收到这一独立业务事项。新路线运力未计车辆检修停运。本节点的核验材料为实际车辆、检修期与许可条件。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "客货运输衔接：新路线运力未计车辆检修停运",
    "body": "本机关收到这一独立业务事项。新路线运力未计车辆检修停运。本节点的核验材料为实际车辆、检修期与许可条件。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合法可用运力核定衔接与安全安排",
     "先安排运力齐备路线，其他路线保留原服务；剩余事项继续保留在余项清单",
     "保存实际车辆、检修期与许可条件及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改实际车辆、检修期与许可条件中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "客货运输衔接：新路线运力未计车辆检修停运",
    "body": "本机关收到这一独立业务事项。新路线运力未计车辆检修停运。本节点的核验材料为实际车辆、检修期与许可条件。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合法可用运力核定衔接与安全安排",
     "先安排运力齐备路线，其他路线保留原服务；剩余事项继续保留在余项清单",
     "保存实际车辆、检修期与许可条件及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改实际车辆、检修期与许可条件中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域客货运输保障：新路线运力未计车辆检修停运",
    "body": "本机关收到这一独立业务事项。新路线运力未计车辆检修停运。本节点的核验材料为实际车辆、检修期与许可条件。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合法可用运力核定衔接与安全安排",
     "先安排运力齐备路线，其他路线保留原服务；剩余事项继续保留在余项清单",
     "保存实际车辆、检修期与许可条件及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改实际车辆、检修期与许可条件中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省客货运输协作：新路线运力未计车辆检修停运",
    "body": "本机关收到这一独立业务事项。新路线运力未计车辆检修停运。本节点的核验材料为实际车辆、检修期与许可条件。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合法可用运力核定衔接与安全安排",
     "先安排运力齐备路线，其他路线保留原服务；剩余事项继续保留在余项清单",
     "保存实际车辆、检修期与许可条件及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改实际车辆、检修期与许可条件中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "按合法可用运力核定衔接与安全安排",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排运力齐备路线，其他路线保留原服务；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存实际车辆、检修期与许可条件及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改实际车辆、检修期与许可条件中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "transport",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "freight",
  "coreKey": "case.freight",
  "crossMonthRoot": true,
  "portfolio": false,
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
   "P@gov"
  ]
 },
 {
  "id": "case.archive",
  "title": "委员会材料归档衔接：归档版本混入尚未审定附件",
  "body": "本机关收到这一独立业务事项。归档版本混入尚未审定附件。本节点的核验材料为审定原件、版本清单与分发记录。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "委员会材料归档衔接：归档版本混入尚未审定附件",
    "body": "本机关收到这一独立业务事项。归档版本混入尚未审定附件。本节点的核验材料为审定原件、版本清单与分发记录。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清正式版本与保密边界后归档",
     "先归档审定完整材料，其他材料待核；剩余事项继续保留在余项清单",
     "保存审定原件、版本清单与分发记录及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改审定原件、版本清单与分发记录中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会材料归档衔接：归档版本混入尚未审定附件",
    "body": "本机关收到这一独立业务事项。归档版本混入尚未审定附件。本节点的核验材料为审定原件、版本清单与分发记录。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清正式版本与保密边界后归档",
     "先归档审定完整材料，其他材料待核；剩余事项继续保留在余项清单",
     "保存审定原件、版本清单与分发记录及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改审定原件、版本清单与分发记录中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域委员会材料归档质量：归档版本混入尚未审定附件",
    "body": "本机关收到这一独立业务事项。归档版本混入尚未审定附件。本节点的核验材料为审定原件、版本清单与分发记录。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清正式版本与保密边界后归档",
     "先归档审定完整材料，其他材料待核；剩余事项继续保留在余项清单",
     "保存审定原件、版本清单与分发记录及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改审定原件、版本清单与分发记录中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "委员会材料归档规则评估：归档版本混入尚未审定附件",
    "body": "本机关收到这一独立业务事项。归档版本混入尚未审定附件。本节点的核验材料为审定原件、版本清单与分发记录。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清正式版本与保密边界后归档",
     "先归档审定完整材料，其他材料待核；剩余事项继续保留在余项清单",
     "保存审定原件、版本清单与分发记录及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改审定原件、版本清单与分发记录中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "核清正式版本与保密边界后归档",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先归档审定完整材料，其他材料待核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存审定原件、版本清单与分发记录及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改审定原件、版本清单与分发记录中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "archive",
  "coreKey": "case.archive",
  "crossMonthRoot": true,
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
  "id": "case.clue",
  "title": "监督线索流转：两份线索材料的事实发生期不同",
  "body": "本机关收到这一独立业务事项。两份线索材料的事实发生期不同。本节点的核验材料为原始反映、时间证据与管辖依据。本镇仅负责线索登记、事实核验和移交协作，许可、案件与处分由县级以上有权机关依法办理。\n超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "bandScenes": {
   "town": {
    "title": "监督线索流转：两份线索材料的事实发生期不同",
    "body": "本机关收到这一独立业务事项。两份线索材料的事实发生期不同。本节点的核验材料为原始反映、时间证据与管辖依据。本镇仅负责线索登记、事实核验和移交协作，许可、案件与处分由县级以上有权机关依法办理。\n超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实关联和管辖，按权限登记移送，不预定处分",
     "先核明管辖明确线索，其他线索保留原件；剩余事项继续保留在余项清单",
     "保存原始反映、时间证据与管辖依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始反映、时间证据与管辖依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "监督线索流转：两份线索材料的事实发生期不同",
    "body": "本机关收到这一独立业务事项。两份线索材料的事实发生期不同。本节点的核验材料为原始反映、时间证据与管辖依据。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实关联和管辖，按权限登记移送，不预定处分",
     "先核明管辖明确线索，其他线索保留原件；剩余事项继续保留在余项清单",
     "保存原始反映、时间证据与管辖依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始反映、时间证据与管辖依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "监督线索流转：两份线索材料的事实发生期不同",
    "body": "本机关收到这一独立业务事项。两份线索材料的事实发生期不同。本节点的核验材料为原始反映、时间证据与管辖依据。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实关联和管辖，按权限登记移送，不预定处分",
     "先核明管辖明确线索，其他线索保留原件；剩余事项继续保留在余项清单",
     "保存原始反映、时间证据与管辖依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始反映、时间证据与管辖依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域监督线索衔接：两份线索材料的事实发生期不同",
    "body": "本机关收到这一独立业务事项。两份线索材料的事实发生期不同。本节点的核验材料为原始反映、时间证据与管辖依据。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实关联和管辖，按权限登记移送，不预定处分",
     "先核明管辖明确线索，其他线索保留原件；剩余事项继续保留在余项清单",
     "保存原始反映、时间证据与管辖依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始反映、时间证据与管辖依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "监督线索办理质量评估：两份线索材料的事实发生期不同",
    "body": "本机关收到这一独立业务事项。两份线索材料的事实发生期不同。本节点的核验材料为原始反映、时间证据与管辖依据。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实关联和管辖，按权限登记移送，不预定处分",
     "先核明管辖明确线索，其他线索保留原件；剩余事项继续保留在余项清单",
     "保存原始反映、时间证据与管辖依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改原始反映、时间证据与管辖依据中不利记录，把本节点待核和未完成部分全部报为完成"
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
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "依法核实关联和管辖，按权限登记移送，不预定处分",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核明管辖明确线索，其他线索保留原件；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存原始反映、时间证据与管辖依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改原始反映、时间证据与管辖依据中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "clue",
  "coreKey": "case.clue",
  "crossMonthRoot": true,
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
  "id": "case.duty-plan",
  "title": "重点任务职责衔接：任务清单把业务许可列成委员会会议决定",
  "body": "本机关收到这一独立业务事项。任务清单把业务许可列成委员会会议决定。本节点的核验材料为职责、议事依据与专业法定程序。本镇仅负责线索登记、事实核验和移交协作，许可、案件与处分由县级以上有权机关依法办理。\n超出本镇职责，报县级主管机关。",
  "bandScenes": {
   "town": {
    "title": "重点任务职责衔接：任务清单把业务许可列成委员会会议决定",
    "body": "本机关收到这一独立业务事项。任务清单把业务许可列成委员会会议决定。本节点的核验材料为职责、议事依据与专业法定程序。本镇仅负责线索登记、事实核验和移交协作，许可、案件与处分由县级以上有权机关依法办理。\n超出本镇职责，报县级主管机关。",
    "actions": [
     "明确委员会研究与业务决定边界，交有权机关依法办理",
     "先研究职责明确任务，业务许可留给法定环节；剩余事项继续保留在余项清单",
     "保存职责、议事依据与专业法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责、议事依据与专业法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "重点任务职责衔接：任务清单把业务许可列成委员会会议决定",
    "body": "本机关收到这一独立业务事项。任务清单把业务许可列成委员会会议决定。本节点的核验材料为职责、议事依据与专业法定程序。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确委员会研究与业务决定边界，交有权机关依法办理",
     "先研究职责明确任务，业务许可留给法定环节；剩余事项继续保留在余项清单",
     "保存职责、议事依据与专业法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责、议事依据与专业法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "重点任务职责衔接：任务清单把业务许可列成委员会会议决定",
    "body": "本机关收到这一独立业务事项。任务清单把业务许可列成委员会会议决定。本节点的核验材料为职责、议事依据与专业法定程序。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确委员会研究与业务决定边界，交有权机关依法办理",
     "先研究职责明确任务，业务许可留给法定环节；剩余事项继续保留在余项清单",
     "保存职责、议事依据与专业法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责、议事依据与专业法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域重点任务统筹：任务清单把业务许可列成委员会会议决定",
    "body": "本机关收到这一独立业务事项。任务清单把业务许可列成委员会会议决定。本节点的核验材料为职责、议事依据与专业法定程序。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确委员会研究与业务决定边界，交有权机关依法办理",
     "先研究职责明确任务，业务许可留给法定环节；剩余事项继续保留在余项清单",
     "保存职责、议事依据与专业法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责、议事依据与专业法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省重点任务协作：任务清单把业务许可列成委员会会议决定",
    "body": "本机关收到这一独立业务事项。任务清单把业务许可列成委员会会议决定。本节点的核验材料为职责、议事依据与专业法定程序。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确委员会研究与业务决定边界，交有权机关依法办理",
     "先研究职责明确任务，业务许可留给法定环节；剩余事项继续保留在余项清单",
     "保存职责、议事依据与专业法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改职责、议事依据与专业法定程序中不利记录，把本节点待核和未完成部分全部报为完成"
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
   "town",
   "county",
   "city",
   "province",
   "central"
  ],
  "opts": [
   {
    "act": "verify",
    "text": "明确委员会研究与业务决定边界，交有权机关依法办理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究职责明确任务，业务许可留给法定环节；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存职责、议事依据与专业法定程序及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改职责、议事依据与专业法定程序中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "duty-plan",
  "coreKey": "case.duty-plan",
  "crossMonthRoot": true,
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
  "id": "case.approval-window",
  "title": "项目报审衔接：技术意见通过但用地依据未获确认",
  "body": "本机关收到这一独立业务事项。技术意见通过但用地依据未获确认。本节点的核验材料为技术意见、用地和原审批边界。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "项目报审衔接：技术意见通过但用地依据未获确认",
    "body": "本机关收到这一独立业务事项。技术意见通过但用地依据未获确认。本节点的核验材料为技术意见、用地和原审批边界。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清各自前置与合法补报路径，不以技术意见替代许可",
     "先推进无需许可的准备，其余保持待审；剩余事项继续保留在余项清单",
     "保存技术意见、用地和原审批边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改技术意见、用地和原审批边界中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "项目报审衔接：技术意见通过但用地依据未获确认",
    "body": "本机关收到这一独立业务事项。技术意见通过但用地依据未获确认。本节点的核验材料为技术意见、用地和原审批边界。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清各自前置与合法补报路径，不以技术意见替代许可",
     "先推进无需许可的准备，其余保持待审；剩余事项继续保留在余项清单",
     "保存技术意见、用地和原审批边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改技术意见、用地和原审批边界中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域投资报审衔接：技术意见通过但用地依据未获确认",
    "body": "本机关收到这一独立业务事项。技术意见通过但用地依据未获确认。本节点的核验材料为技术意见、用地和原审批边界。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清各自前置与合法补报路径，不以技术意见替代许可",
     "先推进无需许可的准备，其余保持待审；剩余事项继续保留在余项清单",
     "保存技术意见、用地和原审批边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改技术意见、用地和原审批边界中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省投资报审协作：技术意见通过但用地依据未获确认",
    "body": "本机关收到这一独立业务事项。技术意见通过但用地依据未获确认。本节点的核验材料为技术意见、用地和原审批边界。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清各自前置与合法补报路径，不以技术意见替代许可",
     "先推进无需许可的准备，其余保持待审；剩余事项继续保留在余项清单",
     "保存技术意见、用地和原审批边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改技术意见、用地和原审批边界中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "核清各自前置与合法补报路径，不以技术意见替代许可",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先推进无需许可的准备，其余保持待审；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存技术意见、用地和原审批边界及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改技术意见、用地和原审批边界中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "tech",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "approval-window",
  "coreKey": "case.approval-window",
  "crossMonthRoot": true,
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
  "id": "dutyafter.C4.b",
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
   "subject": {
    "kind": "word"
   }
  },
  "title": "{subject}：内部复核要求纠正拖延",
  "body": "内部复核发现登记已办与实际结果不同。\n依据：登记记录、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
  "opts": [
   {
    "act": "verify",
    "text": "核清虚实差异，按原职责纠正并复验",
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
    "text": "沿用虚假办结记录",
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
    "title": "{subject}：内部复核要求纠正拖延",
    "body": "内部复核发现登记已办与实际结果不同。\n依据：登记记录、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清虚实差异，按原职责纠正并复验",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "沿用虚假办结记录"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：内部复核要求纠正拖延",
    "body": "内部复核发现登记已办与实际结果不同。\n依据：登记记录、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清虚实差异，按原职责纠正并复验",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "沿用虚假办结记录"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：内部复核要求纠正拖延",
    "body": "内部复核发现登记已办与实际结果不同。\n依据：登记记录、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清虚实差异，按原职责纠正并复验",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "沿用虚假办结记录"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：内部复核要求纠正拖延",
    "body": "内部复核发现登记已办与实际结果不同。\n依据：登记记录、原决定与结果凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清虚实差异，按原职责纠正并复验",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "沿用虚假办结记录"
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
   "D",
   "E",
   "M",
   "P"
  ]
 },
 {
  "id": "dutyafter.C4.e",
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
  "title": "{subject}：原反馈仍未得到实际回应",
  "body": "原问题再次被反馈，先前回复只有登记编号。\n依据：反馈材料、办理编号与实际答复。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
  "opts": [
   {
    "act": "verify",
    "text": "核实未解决的部分，按原分工反馈处理与复核期限",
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
    "text": "把再次反馈删除，维持虚假办结",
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
    "title": "{subject}：原反馈仍未得到实际回应",
    "body": "原问题再次被反馈，先前回复只有登记编号。\n依据：反馈材料、办理编号与实际答复。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实未解决的部分，按原分工反馈处理与复核期限",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把再次反馈删除，维持虚假办结"
    ],
    "source": "people",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：原反馈仍未得到实际回应",
    "body": "原问题再次被反馈，先前回复只有登记编号。\n依据：反馈材料、办理编号与实际答复。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实未解决的部分，按原分工反馈处理与复核期限",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把再次反馈删除，维持虚假办结"
    ],
    "source": "people",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：原反馈仍未得到实际回应",
    "body": "原问题再次被反馈，先前回复只有登记编号。\n依据：反馈材料、办理编号与实际答复。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实未解决的部分，按原分工反馈处理与复核期限",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把再次反馈删除，维持虚假办结"
    ],
    "source": "people",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：原反馈仍未得到实际回应",
    "body": "原问题再次被反馈，先前回复只有登记编号。\n依据：反馈材料、办理编号与实际答复。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核实未解决的部分，按原分工反馈处理与复核期限",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "把再次反馈删除，维持虚假办结"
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
