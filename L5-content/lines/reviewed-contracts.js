/* 仍在使用的资源根节点及流程结算契约；正文与层级版本由创作库生成。 */
(function(C){
  'use strict';
  C.addTemplates([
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
    "title": "工程概算变更的证据和权限",
    "body": "{project}申请调增{amount}。申请包含材料涨价与新增工程，新增部分没有完整变更签证。原审批范围仍有效，本机关须核清差额和依据，调整决定报原有权审批机关。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拟复核调增并报原审批部门：调增依据逐项复核，缺现场签证的退回，按程序报原审批部门，报主管审定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "拟拆分核实与争议金额：已证实涨价项先形成意见，缺签证项单列待核，接受调增分次审查，报主管审定"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "拟提交概算权限请示：附金额与比例，申请原审批部门审查，核数人员不自行定增资，报主管审定"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "越权拍板调增开工：科员自行批准新投资，让施工方按未经审定概算继续建设"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "dev.M3.a",
    "line": "dev",
    "ownerLine": "dev",
    "affair": "deliberative",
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
    "source": "key",
    "urgency": 0,
    "priority": 2,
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
      "amount": {
        "kind": "money"
      },
      "org": {
        "kind": "org"
      },
      "place": {
        "kind": "place"
      }
    },
    "title": "产业合作方案包含政府回购条款",
    "body": "{org}拟在{place}实施{project}，要求政府承诺配套与固定收益回购。财政、自然资源和司法意见尚有分歧。本机关须形成投资与风险意见，政府承诺及专业许可各按相应程序决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实资本金与配套条件，商请财政和司法提供书面意见，形成不承诺无依据回购的本部门投资意见"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "删去无依据回购与兜底条件，只保留政策与预算允许的配套建议，接受投资规模下降"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留投资、财政和合法性异议，提交有权环节研究，未获相应批准不承诺实施"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "隐去财政与合法性异议，越权承诺政府固定收益回购并要求项目实施"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "dev.M3.b",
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
      "org": {
        "kind": "org"
      },
      "amount": {
        "kind": "money"
      },
      "dept": {
        "kind": "dept"
      }
    },
    "title": "招商配套不能超出政策与预算",
    "body": "{org}提出土地、电价与宿舍三项条件，合计影响{amount}的建设和运营投入。本机关需核实投资条件及政策边界；价格、用地和预算决定分别由有权机关依法办理。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "逐项核实用地、电价和宿舍条件，形成合法招商建议；各项承诺由相应有权环节审定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "保留现有政策允许的公共服务，建议宿舍由企业依法自建，接受招商吸引力下降"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "将三项成本与政策权限缺口送有权环节审核，未具备条件的保留待核"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "明知超出政策和预算仍以本部门名义承诺全部配套并要求立即实施"
      }
    ],
    "bandGate": [
      "county"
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
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实资本金、经营收益与回购条款，形成排除违规兜底的投资意见，合法资金路径由财政等有权机关审查"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "仅建议按真实服务绩效合作，不保证投资收益，接受投资人退出的可能"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保存回购与债务风险意见，交有权环节审查，未审定不承诺实施"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "把政府兜底承诺隐藏到平台协议，越权要求先实施"
      }
    ],
    "bandGate": [
      "county"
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
    "title": "产业园公共配套工程：完整实施还是依法分期",
    "body": "产业园公共配套工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "mods": {},
        "text": "按已获批完整方案组织实施产业园公共配套工程，核清招标、运行保障和验收责任，承担较高当期投入",
        "startProject": {
          "approved": true,
          "name": "产业园公共配套工程",
          "size": 2,
          "next": "solid"
        }
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "mods": {},
        "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
        "startProject": {
          "approved": true,
          "name": "首期产业园公共配套工程",
          "size": 1.5,
          "next": "tight"
        }
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "mods": {},
        "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
      },
      {
        "tier": "poor",
        "decide": "improper",
        "advance": true,
        "mods": {
          "overreach": 1
        },
        "text": "以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "dev.P2.b",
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
    "cluster": "commerce_soe",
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
      }
    },
    "title": "投资方案的风险意见必须完整",
    "body": "{project}的部门研究材料包含按固定收益回购股权的条款，财政意见未签、合法性意见提出异议。本机关议事只能研究本部门投资意见，不能代替政府和审批机关批准承诺。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "删除违法回购条款再审项目：会上先议这一条，把司法和财政意见摆出来，回购条款删掉再议项目"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "保留合法项目方案重报协议：原则上研究项目需要，明确不作兜底回购，接受投资条件重新谈"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "暂缓方案表决待财政司法意见：法定审查缺失时不上正式决策，完整后再议"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "授意按回购条件签约：明知隐债风险仍先定可以回购，违规推动项目"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "dev.D2.d",
    "line": "dev",
    "ownerLine": "dev",
    "affair": "deliberative",
    "phase": 2,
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
    "priority": 1,
    "decay": 1,
    "flags": {
      "overreach": true
    },
    "slots": {
      "amount": {
        "kind": "money"
      },
      "project": {
        "kind": "project"
      }
    },
    "title": "未批变更不能倒填进原概算",
    "body": "{project}已发生{amount}的超概算支出，部分对应未经批准的变更。项目单位请求把既成支出直接转成合法概算；需区分真实工程量、程序缺口和应依法处理的责任。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核查变更责任再依法调概算：如实记录未走程序事实，依法审查可否调整，不能以补手续代替查责与必要审批"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "分开合法未变更施工与争议工程：符合原批复的部分正常推进，超范围部分待审，接受局部停工成本"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交违规变更审查：附原图、涨价依据与实施记录，待原审批部门审定调概算"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "跳过审查签调增让违规工程续建：未经变更审查就批准新投资，靠事后补手续掩盖越权"
      }
    ],
    "bandGate": [
      "county"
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
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核齐法定前置条件再批复：按专家意见逐条建台账，把用地预审、环评公示列为批复前置，向申报部门书面说明推迟理由"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "组织合法前期准备保申报：已可开展的技术工作继续，正式批复等待法定要件，不用占位替代审批"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "申请延后申报或保留窗口：附用地与环评进度，待申报部门依法确定补报安排"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "跳前置批复开工：仅凭原则通过即允许施工，法定要件以后补"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "fin.C4.a",
    "line": "fin",
    "ownerLine": "fin",
    "affair": "clerical",
    "phase": 4,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 0.5,
    "cluster": "urban",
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
      "project": {
        "kind": "project"
      },
      "dept": {
        "kind": "dept"
      }
    },
    "title": "合同与工程量不一致的支付申请",
    "body": "{project}申请付款，送审清单与合同计量范围不一致。监理签字不能证明所有款项均满足支付条件；本机关须分开已核实、争议和未取得合法预算依据的部分。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "对照合同、计量和预算依据核实全量支付条件，将已核与待核结论一并拟报主管"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "只对可独立计量且具备合法条件的部分拟报支付，争议工程单列复核期限，接受分次回款"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保存合同差异和缺失签证，提出补核清单报主管，未满足条件的继续待核"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "按未经核实的申报量直接签报全部合格支付，隐去合同与计量差异"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "fin.C4.c",
    "line": "fin",
    "ownerLine": "fin",
    "affair": "executive",
    "phase": 4,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 1,
    "cluster": "office_affairs",
    "source": "own",
    "urgency": 2,
    "priority": 1,
    "decay": 0,
    "flags": {},
    "slots": {
      "dept": {
        "kind": "dept"
      },
      "amount": {
        "kind": "money"
      }
    },
    "title": "收款账户变更缺少有效证明",
    "body": "{dept}提交{amount}的支付申请，合同与申请账户名称不同。收款方称账户已变更，尚未提交可核证明。本机关需要核实真实债权人与合法付款条件，不能凭口头说明改账户。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拟核实账户变更后整笔依法支付：先把这笔冻结，让{dept}补齐账户变更证明和银行回单，核过新账户再整笔付，不拆笔不留尾，报主管审定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "拟分批支付独立合法款项：账户证明齐的其他支付正常办，本笔待新账户核验，接受本月款项不同步，报主管审定"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "拟暂缓本笔支付报账户审核：附合同与开户差异，待财政负责人确认收款主体，报主管审定"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "向未确认账户直接付款：不核合同收款人与账户身份就支付工程款"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "fin.C5.a",
    "line": "fin",
    "ownerLine": "fin",
    "affair": "executive",
    "phase": 5,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 0.5,
    "cluster": "livelihood",
    "source": "key",
    "urgency": 1,
    "priority": 2,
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
      "subject": {
        "kind": "word"
      },
      "money": {
        "kind": "money"
      }
    },
    "title": "工资与民生支付存在真实库款缺口",
    "body": "本期已获批工资与必要民生支出同时到期，可用库款不足。{dept}还申请安排{subject}经费。需据实提出优先保障、可调支出与合法支持安排，不将预测收入记为可用现金。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拟核三保缺口并提出调度方案：把保工资的缺口算成一笔明白账，连同{dept}的用款计划一起报给分管，报主管审定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "拟建议先保工资分期一般用款：按真实余额与用途规则安排，其他非刚性需求延后，接受部门任务调整，报主管审定"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "拟提交两类用款轻重请示：报工资缺口与{dept}计划，待分管定合法次序，报主管审定"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "跳过指标拨给关系部门：把工资保障放后，手续和预算以后补"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "fin.D2.c",
    "line": "fin",
    "ownerLine": "fin",
    "affair": "executive",
    "phase": 2,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 1,
    "cluster": "office_affairs",
    "source": "own",
    "urgency": 1,
    "priority": 1,
    "decay": 0,
    "flags": {
      "overreach": true
    },
    "slots": {
      "dept": {
        "kind": "dept"
      },
      "amount": {
        "kind": "money"
      }
    },
    "title": "超预算支出尚未取得调整依据",
    "body": "{dept}申请支付{amount}，超出有效预算指标；预算调整仍未依法完成。供应商催付不改变预算权限。本机关须核实实际合同义务、合法指标和暂不可支付的部分。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核预算调整后依法支付：明确超支原因和合法资金来源，预算获批且指标落地再付，不以供应商催款代审核"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "分批支付有合法指标部分：在可独立核算且预算允许时先付合规金额，超出部分待调整，接受供应商分次回款"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "暂缓支出提交预算调整：如实报超预算事实，待有权机关批准后办理"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "虚写日期跳预算付款：未经指标批准先签支付，用未来日期对冲掩盖超支"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "fin.E3.a",
    "line": "fin",
    "ownerLine": "fin",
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
    "cluster": "livelihood",
    "source": "key",
    "urgency": 0,
    "priority": 2,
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
      "amount": {
        "kind": "money"
      }
    },
    "title": "建设资金路径需要合法依据",
    "body": "{project}缺少已落实资金，部门提出压减可调支出、申请合规债券或由平台垫资三条路径。压减涉及现有任务，债券受额度与用途约束，平台垫资不能规避债务程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "比较合法筹资并推荐可行路径：核压项目与专项债条件，排除违规平台垫资，明确可兑现资金方案和代价"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "采用压减规模分期实施：合法预算内先做必要部分，余量后续筹措，接受整体完工延后"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交筹资方案集体审议：附预算、债额与法律风险，待会议决定，不承诺违规兜底"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "采用平台垫资配违规担保：为图省事让平台先建并许诺政府偿还，隐性举债"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "fin.E3.c",
    "line": "fin",
    "ownerLine": "fin",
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
    "cluster": "agri_water",
    "source": "own",
    "urgency": 2,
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
      "amount": {
        "kind": "money"
      },
      "dept": {
        "kind": "dept"
      }
    },
    "title": "救灾支出与后续应急储备如何兼顾",
    "body": "属地报送{place}灾损与抢修需求{amount}，已有预备费也要保障后续风险。本机关须核清用途、支出责任和合法补助渠道，再按财政程序形成方案。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核灾损急需并合法动预备费：先核灾情和抢修清单，按急需动用预备费，同时向上报灾情争取补助"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "分段保障抢通再修复：依法先安排最急部分，其余申请预算调剂与上级补助，接受完整修复分期"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交灾损资金方案会审：附清单与预备费余额，待有权机关批准后支付"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "未走审批按申请全拨：以灾情要紧跳过必要核验，把预备费一次花尽"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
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
    "body": "{project}主体已完成，后续{amount}尚无合法来源。项目单位要求企业垫资。财政需核实有效义务、维护与缓建成本，依法提出资金或分期安排，不承诺违规兜底。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法缓建并筹合规资金：报缓建并按合规渠道筹钱，把已投资产盘活，决策过程如实报上级"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "分段完成安全与必要民生工程：合法预算内先保必要段，其余暂停，接受主体长期待完工"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交缺资项目处置会审：比较缓建、转让和合法筹资，待有权会议审定再实施"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "签回购让平台垫资续建：把隐性债务藏账外，违规硬上工程"
      }
    ],
    "bandGate": [
      "county"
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
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "比较支出底线和效益形成合法排序：会前分别谈，把排序和代价讲清楚，会上一次定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "保到期合法债务并分期其他任务：先保到期债务，其余两个给时间表"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交财力缺口集体审议：核实工资民生、债务义务和项目效益，按预算权限确定取舍"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "撒小额资金换人情隐瞒剩余缺口：各给一点，谁也不得罪，缺口以后再说"
      }
    ],
    "bandGate": [
      "county"
    ]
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
    "body": "已开工的{subject}需要后续{amount}，但工资和必要民生支出也有缺口。财政已提示真实债务压力。政府须在合法预算与支持渠道内研究，不以企业垫资掩盖无资金的承诺。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "attr": {
          "sub": 1
        },
        "decide": "accomplish",
        "text": "保工资民生并分期项目申请资金：先保工资与民生，项目按进度分期、同步报上级争取资金"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "压减合法可调支出续建关键阶段：保障工资民生及债务底线，预算调整获批准后投入项目，其他项目暂缓"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交项目后续资金预算审查：如实报告债务风险和停工影响，获合法资金后续建，不要求企业无偿垫资"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "通过平台违法举债填项目缺口：通过平台公司再借一笔，把眼前的洞先补上"
      }
    ],
    "bandGate": [
      "county"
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
        "tier": "great",
        "mods": {},
        "attr": {
          "sub": 1,
          "net": 1
        },
        "decide": "accomplish",
        "text": "会商三项要素明确合法保障责任：开一次要素保障会，三张清单当场对，缺的定人定时"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "分项准备成熟条件待全要素齐备：资金、用地及能耗各自依法申报，先完成可办前期事项，未满足开工条件不施工"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交要素缺口联席审议：各部门提供真实指标与配套状态，按权限审核后再决定实施时序"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "缺要素仍办开工并启动施工：先把项目开工仪式办了，要素慢慢补"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "gov.E5.d",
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
    "size": 2,
    "cluster": "agri_water",
    "source": "own",
    "urgency": 1,
    "priority": 0,
    "decay": 2,
    "flags": {
      "overreach": false,
      "corrupt": false,
      "frontline": true
    },
    "slots": {
      "dept": {
        "kind": "dept"
      },
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "防汛隐患整改需要合法资源安排",
    "body": "县级主责部门报送{place}三处防汛隐患，两处尚未完成前期整改。本级政府需核实风险和可用资金，安排必要保护与合法专项支持，其他任务分期不能擅自挪用专款。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法统筹应急资金优先加固险段：核实三处风险，按应急权限申报和实施抢险，非急工程分期安排，不任意挪专项"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "三处先做安全应急加固：按合法授权采取必要措施，永久修复另申请专项，接受短期重复施工成本"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "报送堤段隐患申请应急处置：明确风险和现有防范，报主管审定资源及后续整改，不能只转单放任险情"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "未经授权挪其他专项修堤：为抢进度直接调走有指定用途资金，不履行法定调整程序"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "gov.M3.a",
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
      "org": {
        "kind": "org"
      },
      "place": {
        "kind": "place"
      },
      "subject": {
        "kind": "project"
      },
      "amount": {
        "kind": "money"
      }
    },
    "title": "合作协议尚无合法配套条件",
    "body": "{org}拟投资{amount}，要求政府承诺{subject}的道路与用地配套。财政和自然资源部门均表示条件未落实。政府须明确谈判边界及前置手续，不把签约意向当成实施批准。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实合法配套后谈分期投资条件：道路和用地由有权部门论证报批，资金落实范围内约定分期履约及退出，不承诺无保障配套"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "签非约束性合作框架继续论证：明确不作未批准用地资金承诺，实质条件具备再签实施协议，接受落地进度较慢"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交项目配套条件集体审核：附财政和自然资源缺口，合法方案未确定前暂缓签实施合同"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "空诺配套诱导签约开工：全答应下来，先把项目落地数字拿到手"
      }
    ],
    "bandGate": [
      "county"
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
    "title": "跨片区断头路接通工程：完整实施还是依法分期",
    "body": "跨片区断头路接通工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "mods": {},
        "text": "按已获批完整方案组织实施跨片区断头路接通工程，核清招标、运行保障和验收责任，承担较高当期投入",
        "startProject": {
          "approved": true,
          "name": "跨片区断头路接通工程",
          "size": 2,
          "next": "solid"
        }
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "mods": {},
        "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
        "startProject": {
          "approved": true,
          "name": "首期跨片区断头路接通工程",
          "size": 1.5,
          "next": "tight"
        }
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "mods": {},
        "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
      },
      {
        "tier": "poor",
        "decide": "improper",
        "advance": true,
        "mods": {
          "overreach": 1
        },
        "text": "以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "gov.M5.b",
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
    "size": 2,
    "cluster": "urban",
    "source": "bureau",
    "urgency": 1,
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
      "dept": {
        "kind": "dept"
      },
      "amount": {
        "kind": "money"
      }
    },
    "title": "用地指标不足时如何合法调整时序",
    "body": "{project}已提出用地需求，本县已获分配指标不足。市级主管机关要求据实申报缺口；自然资源部门说明未批准前不得开工。政府研究申请指标或合法备选址，不代签土地许可。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "通过市级政府与市级自然资源主管机关据实申报指标缺口，依法核实备选地块和资金条件，后移实施排期"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "研究合法存量地块，由自然资源机关核实规划与供地条件，接受区位变化"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交指标缺口与存量方案，等待有权机关核定，未获合法用地手续不实施"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": 1
        },
        "decide": "improper",
        "advance": true,
        "text": "未获用地批准就要求实施，并倒填批准日期"
      }
    ],
    "bandGate": [
      "county"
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
    "title": "义务教育校舍扩建工程：完整实施还是依法分期",
    "body": "义务教育校舍扩建工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "mods": {},
        "text": "按已获批完整方案组织实施义务教育校舍扩建工程，核清招标、运行保障和验收责任，承担较高当期投入",
        "startProject": {
          "approved": true,
          "name": "义务教育校舍扩建工程",
          "size": 2,
          "next": "solid"
        }
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "mods": {},
        "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
        "startProject": {
          "approved": true,
          "name": "首期义务教育校舍扩建工程",
          "size": 1.5,
          "next": "tight"
        }
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "mods": {},
        "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
      },
      {
        "tier": "poor",
        "decide": "improper",
        "advance": true,
        "mods": {
          "overreach": 1
        },
        "text": "以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "health.M3.a",
    "line": "health",
    "ownerLine": "health",
    "affair": "deliberative",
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
      "overreach": false,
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
    "title": "新院区选址的需求与持续运行条件",
    "body": "{place}拟建院区，投资{amount}。两处备选址分别有就诊可达性与扩展空间优势，持续运行费用和真实需求尚需核实。卫健形成专业方案，用地、投资与预算分别按有权程序决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核人口就医与债务后依法选址：按人口分布、就医半径和债务承受能力做测算，规模分期建，选址结论上会并公开理由"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "分期按现需建规模：先解决现有服务缺口，二期依法留扩展空间，接受新城增量延后"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交选址成本与需求会审：附两案债务和就医半径，待有权会议审定"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "按请托频次定新院区：不核真实人口与可承担投资，抢立项满足关系"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "health.M3.z",
    "line": "health",
    "ownerLine": "health",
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
    "title": "基层急救网络建设项目：完整实施还是依法分期",
    "body": "基层急救网络建设项目已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "mods": {},
        "text": "按已获批完整方案组织实施基层急救网络建设项目，核清招标、运行保障和验收责任，承担较高当期投入",
        "startProject": {
          "approved": true,
          "name": "基层急救网络建设项目",
          "size": 2,
          "next": "solid"
        }
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "mods": {},
        "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
        "startProject": {
          "approved": true,
          "name": "首期基层急救网络建设项目",
          "size": 1.5,
          "next": "tight"
        }
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "mods": {},
        "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
      },
      {
        "tier": "poor",
        "decide": "improper",
        "advance": true,
        "mods": {
          "overreach": 1
        },
        "text": "以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "natres.M3.a",
    "line": "natres",
    "ownerLine": "natres",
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
    "source": "key",
    "urgency": 1,
    "priority": 2,
    "decay": 1,
    "flags": {
      "overreach": false,
      "corrupt": false,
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
    "title": "项目选址与耕地规划边界冲突",
    "body": "{project}拟选址与已批耕地保护及规划边界冲突。项目单位请求直接调整。自然资源机关须核实图件和合法备选址，形成专业意见，不能以部门研究替代政府或上级批准。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "比选避耕地后依法定选址：依法避让绿线与永久基本农田，不以事后补划代替法定占用批准"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "限定备选地块再提交选址：另选地块，限期再定：定下先调后占的原则，让招商报两个备选地块，限期提交"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "暂缓选址报请专项核查：附耕地与绿线重叠图，等待合法审查结论"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "答应先落地后补占补手续：答应招商先落地：占补的事以后想办法补上"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "natres.P2.a",
    "line": "natres",
    "ownerLine": "natres",
    "affair": "deliberative",
    "phase": 2,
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
    "urgency": 1,
    "priority": 2,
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
    "title": "公共服务用地的调整依据待核",
    "body": "一处公共服务预留地拟改为经营性用途，申请方仅提交周边签字，未证明公共服务需求已经消失。自然资源机关议事研究专业意见，法定规划调整另行报批。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "督促核公共设施缺口后再议调规：把公共设施缺口补齐再上会：让编制单位算清片区缺口，缺就先补；同意签字逐份核实，意见写成书面材料交会"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "同意合法前期并设置补建前提：同意调规方向，但把补建公共设施作为前置条件写进上会材料"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交调规材料集体审议：原始同意签字与设施缺口一并交会，按法定程序再定"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "放行调规后拖公共服务补建：点头放行：调规对片区发展有利，先同意，公共服务的事以后再补"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "natres.P3.a",
    "line": "natres",
    "ownerLine": "natres",
    "affair": "deliberative",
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
      "amount": {
        "kind": "count"
      }
    },
    "title": "征地安置条款的资格与分配争议",
    "body": "{place}征地安置方案的货币标准已有依据，社会保障资格和名额口径仍有分歧。自然资源须同人社核清事实、记录当事人意见，方案批准和待遇认定由各有权机关办理。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "督促依法分别核土地补偿与社保：根据适用政策重新听证公示，代表意见书面答复，不自造社保分配标准"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "依法设置社保安置过渡方案：在政策允许范围照顾失地困难户，公开系数后分期实施"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交社保名额争议政策复核：附两部门依据与代表意见，获审定后再过会"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "抢过会再让村里任意分名额：名额的事让村里自己分，方案先过会推进度"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "housing.D4.a",
    "line": "housing",
    "ownerLine": "housing",
    "affair": "executive",
    "phase": 4,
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
    "urgency": 1,
    "priority": 2,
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
    "title": "复工方案的支付与施工条件不一致",
    "body": "代建单位提交复工安排，旧开发商与总包仍有未清债权。监管资金有明确用途与支付节点。住建须依法核实可支付部分并督促履约，不能替开发商举债或代法院解决债权。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "按监管规则分开复工与旧欠款：启动资金和总包欠款分开处理：按节点拨启动款并设共管账户，欠款走司法和清算渠道，方案报市里备案"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "核合法小额启动款保障必要工程：按真实节点与允许用途拨，其他欠款依法核查，接受全面复工延后"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交代建与监管资金方案会审：附旧债和可拨额度，待有权机关审定共管及付款"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "作无依据承诺结旧款换进场：先答应总包还钱换进场，把兑现责任留以后"
      }
    ],
    "bandGate": [
      "county"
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
    "title": "保障性租赁住房改建项目：完整实施还是依法分期",
    "body": "保障性租赁住房改建项目已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "mods": {},
        "text": "按已获批完整方案组织实施保障性租赁住房改建项目，核清招标、运行保障和验收责任，承担较高当期投入",
        "startProject": {
          "approved": true,
          "name": "保障性租赁住房改建项目",
          "size": 2,
          "next": "solid"
        }
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "mods": {},
        "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
        "startProject": {
          "approved": true,
          "name": "首期保障性租赁住房改建项目",
          "size": 1.5,
          "next": "tight"
        }
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "mods": {},
        "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
      },
      {
        "tier": "poor",
        "decide": "improper",
        "advance": true,
        "mods": {
          "overreach": 1
        },
        "text": "以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "mee.P2.a",
    "line": "mee",
    "ownerLine": "mee",
    "affair": "deliberative",
    "phase": 2,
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
    "urgency": 1,
    "priority": 2,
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
    "title": "园区项目与现有环评条件不一致",
    "body": "拟入园项目的建设范围与有效规划环评不同，防护范围内存在实际居住需求。生态环境机关研究专业意见，环境许可与搬迁等事项分别依法办理，不用会前表态预定批准。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "督促核清环评与防护前置条件：让园区把规划环评和防护距离内住户核清，环评不修编、距离不达标就不上会，意见书面交会"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "同意合规前期研究并设开工前提：原则同意做前期，把环评修编和搬迁方案作为前置条件"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提请专题会审规划与住户问题：只审合法前期安排，条件未具备不作落地同意"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "同意项目边干边补环评搬迁：项目难得先点头，环评和搬迁边干边补"
      }
    ],
    "bandGate": [
      "county"
    ]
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
    "body": "{place}水源保护方案涉及居民和经营者退出，现有材料没有完整说明补偿、安置与持续收入影响。生态环境形成保护专业意见并协同听证，具体安置与支出由有权机关决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "统筹合法划区与搬迁安置：依法听证确定保护区，同步落实补偿、安置与转型安排，期限符合水源保护要求"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "分区推进搬迁和退出：一级区依法优先安置，二级区在法律允许范围设转型期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交划区与补偿争议会审：按听证程序收集意见，审定后依法公告并告知救济渠道"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "强推搬迁而拖补偿安置：借饮水大事先清退住户，补偿迟迟不落实"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "tax.C1.a",
    "line": "tax",
    "ownerLine": "tax",
    "affair": "clerical",
    "phase": 1,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 0.5,
    "cluster": "statistics",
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
      "days": {
        "kind": "days"
      }
    },
    "title": "税源数据的差异需要原始凭证",
    "body": "市级税务机关要求本县核实重点税源。账面和申报数不一致，涉及期间与交易归属尚未查清。本机关在{days}内如实报送已核事实与待核项，不把数据疑点直接当成违法结论。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "对照申报、财务和发票原件核实期间差异，拟成如实核验件报主管，再向市级税务机关反馈"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "分列已核数据与待核差额，先报来源完整的部分，其余明确补证期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保存原始对照与疑点，请主管核定核验范围和口径后报送"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "抹平差额并删除原件，向市级税务机关虚报全部一致"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "power.D1.a",
    "line": "power",
    "ownerLine": "power",
    "affair": "executive",
    "phase": 1,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 1,
    "cluster": "urban",
    "source": "own",
    "urgency": 0,
    "priority": 1,
    "decay": 1,
    "flags": {},
    "slots": {
      "amount": {
        "kind": "count"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "变电站备选址与合法用地冲突",
    "body": "变电站方案与有效规划图件比对发现涉及基本农田，原址尚未具备合法建设条件。电网核实供电需求、提出备选方案；自然资源审批不能由电网协调会议代替。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "比选合法备选址并依法核原址：永久基本农田按法定禁止与例外审查，不以联席会替代审批"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "改用避让站址并协调供电需求：直接改推荐避让站址，原址取消，供电公司的工作做在会前"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "提交站址规划冲突有权会审：未有合法用地条件前不定开工"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "允许先占基本农田后补手续：先占先建，农田的事手续后补，保供要紧"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "power.E2.a",
    "line": "power",
    "ownerLine": "power",
    "affair": "executive",
    "phase": 2,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 1,
    "cluster": "office_affairs",
    "source": "cross",
    "urgency": 0,
    "priority": 1,
    "decay": 1,
    "flags": {},
    "slots": {
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "线路安全与林木保护手续如何衔接",
    "body": "{place}供电走廊存在树线距离隐患，部分林木受保护。电网须核实运行风险与合法替代措施，商请自然资源主管机关按权限审查，不直接命令施工砍伐。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "联合审批与依法修剪消险：需许可的先许可，报批可并联准备，施工不越授权范围"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "处理依法可修剪的急段再审砍伐：紧急隐患段先修剪应急，正式砍伐许可同步走程序"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "报请林业与供电会审隐患处置：按合法预案监测应急，未经许可不擅砍"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "砍防护林后补许可：停电是大事，先砍了再补手续，责任供电公司担"
      }
    ],
    "bandGate": [
      "county"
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
    "title": "农村危桥改建工程：完整实施还是依法分期",
    "body": "农村危桥改建工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "mods": {},
        "text": "按已获批完整方案组织实施农村危桥改建工程，核清招标、运行保障和验收责任，承担较高当期投入",
        "startProject": {
          "approved": true,
          "name": "农村危桥改建工程",
          "size": 2,
          "next": "solid"
        }
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "mods": {},
        "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
        "startProject": {
          "approved": true,
          "name": "首期农村危桥改建工程",
          "size": 1.5,
          "next": "tight"
        }
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "mods": {},
        "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
      },
      {
        "tier": "poor",
        "decide": "improper",
        "advance": true,
        "mods": {
          "overreach": 1
        },
        "text": "以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "agri.C5.a",
    "line": "agri",
    "ownerLine": "agri",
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
      "days": {
        "kind": "days"
      }
    },
    "title": "农田工程量需要按真实签证核定",
    "body": "高标准农田项目的渠道与土方计量超过合同图纸，监理签字没有完整说明新增范围。农业农村机关须核对实际工程量和批准变更，付款按合法合同及预算程序办理。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拟核清工程量后提出核减支付意见：调图纸、监理日志和现场照片逐项核，差量部分要求重新测量，核减后再签，报主管审定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "拟分开合同内与争议工程量支付：已核实合格部分先付，图纸外增量复测后再议，以分次结算换取施工方合法款项及时到账，报主管审定"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "拟退回工程量确认单复核：附图纸差异和监理签证，待现场复测明确后再签报，报主管审定"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "迁就施工方虚增工程款：按未经核实的申报量签报付款，把核查推给以后审计"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "agri.C5.c",
    "line": "agri",
    "ownerLine": "agri",
    "affair": "clerical",
    "phase": 5,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 0.5,
    "cluster": "agri_water",
    "source": "own",
    "urgency": 0,
    "priority": 1,
    "decay": 1,
    "flags": {},
    "slots": {
      "amount": {
        "kind": "money"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "农田项目支付条件尚未完整核实",
    "body": "两个标段的{amount}尚未支付，验量与监理记录缺签字。本机关需要核实已完成且满足支付条件的工作，未核部分保留补证期限，不把项目单位垫资当作合法付款依据。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拟核清进度和监理依据后提出拨付计划：按进度核验逐项拨付，未验收部分说明缘由，监理报告限时补签，台账附拨付计划表，报主管审定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "拟分批拨付已达条件标段：材料齐且进度核实的先付，未签报告部分单列补审，以分次到账换取不拖住合格工程款，报主管审定"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "拟退回未签监理报告补证：附缺件清单，待监理依法确认和负责人审定再提出拨付意见"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "代签监理报告违规拨款：不核工程进度就冒签放款，把验收留到以后"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "agri.M6.c",
    "line": "agri",
    "ownerLine": "agri",
    "affair": "supervisory",
    "phase": 6,
    "roles": [
      "C",
      "D",
      "E",
      "M",
      "P"
    ],
    "size": 1.5,
    "cluster": "commerce_soe",
    "source": "people",
    "urgency": 2,
    "priority": 0,
    "decay": 2,
    "flags": {
      "frontline": true
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "amount": {
        "kind": "count"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "粮款履行与质量争议需要分开",
    "body": "收购企业的粮款尚未足额兑现，粮农同时反映质量等级认定不透明。农业农村负责核实质量及农户权益，粮食市场执法归发改并入的主管职能，债权争议循法定渠道处理。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实粮农质量争议与实际收款，商请粮食市场主管机关依法核查，督促企业如实说明履行与纠正安排"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "在自愿合法基础上衔接无争议粮款分期履行，价格与质量争议另交有权机关处理"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保存粮农证据并按管辖移送市场监管线索，依法说明债权救济和农业质量服务渠道"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "删去未收款和质量异议记录，把企业申报写成全部履行"
      }
    ],
    "bandGate": [
      "county"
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
    "title": "灌区节水改造工程：完整实施还是依法分期",
    "body": "灌区节水改造工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "mods": {},
        "text": "按已获批完整方案组织实施灌区节水改造工程，核清招标、运行保障和验收责任，承担较高当期投入",
        "startProject": {
          "approved": true,
          "name": "灌区节水改造工程",
          "size": 2,
          "next": "solid"
        }
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "mods": {},
        "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
        "startProject": {
          "approved": true,
          "name": "首期灌区节水改造工程",
          "size": 1.5,
          "next": "tight"
        }
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "mods": {},
        "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
      },
      {
        "tier": "poor",
        "decide": "improper",
        "advance": true,
        "mods": {
          "overreach": 1
        },
        "text": "以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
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
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核对原始报表、修订日志与交叉资料，依法形成数据更正意见；涉嫌干预的证据另按管辖移送"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先更正凭证完整的数据，待核部分单列来源与期限，责任线索另行移送"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保存报送版本和待核差异，按统计核验程序复核，不预定人员责任"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "改写原始版本，编造口径解释掩盖数据失实"
      }
    ],
    "bandGate": [
      "county"
    ]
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
    "body": "勘界发现施工线涉及仍在使用的传统墓地。{person}代表家庭要求原址保护，项目单位提出调整成本。统战记录并协调当事人意见；迁葬、工程变更与补偿分别由有权机关办理。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "暂停争议点施工，分别核清习俗、原址保护与依法迁葬条件，将家庭意见逐项给民政和建设机关答复"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先协调开放无争议段，保留原址并安排下一次方案论证，接受交付时间推迟"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "登记墓地边界与家庭意见，报请民政、建设主管按职责核定，现阶段不作迁动决定"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "要求施工方先移走墓葬，事后给钱，凡不同意的也写成已经征得同意"
      }
    ],
    "bandGate": [
      "county"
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
    "title": "文物修缮保护工程：完整实施还是依法分期",
    "body": "文物修缮保护工程已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "mods": {},
        "text": "按已获批完整方案组织实施文物修缮保护工程，核清招标、运行保障和验收责任，承担较高当期投入",
        "startProject": {
          "approved": true,
          "name": "文物修缮保护工程",
          "size": 2,
          "next": "solid"
        }
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "mods": {},
        "text": "按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成",
        "startProject": {
          "approved": true,
          "name": "首期文物修缮保护工程",
          "size": 1.5,
          "next": "tight"
        }
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "mods": {},
        "text": "保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设"
      },
      {
        "tier": "poor",
        "decide": "improper",
        "advance": true,
        "mods": {
          "overreach": 1
        },
        "text": "以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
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
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拟查实补贴滞留并提出到户整改意见：核到款日和拨付依据，滞留天数和应发未发户数写实，底稿附银行流水，整改时限一并明确，报主管审定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "拟分开发放核实户与名单争议户：建议已明对象依法先兑付，争议户另查，以分批到账换取农户不再整体等待，报主管审定"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "拟报请审计组认定滞留性质：附到款日、发放文件与银行流水，待定性后下整改要求，报主管审定"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "遮掩资金滞留：把未发补贴写成正在推进，回避农户应得款项"
      }
    ],
    "bandGate": [
      "county"
    ]
  },
  {
    "id": "gov.M6.relief_accounts",
    "line": "fin",
    "ownerLine": "fin",
    "affair": "supervisory",
    "phase": 6,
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
    "flags": {},
    "slots": {},
    "title": "救灾资金兑付核验：销号条件还没有证据",
    "body": "救灾资金兑付核验被列入重点督办。本机关承办单位与同级协作机关提交了销号申请，抽查却发现：支出台账与实际收款凭证不一致，重复账户与待核批次没有单列。有人建议先销号再补证；原始资料仍在，销号条件和后续责任需要写清。\n核验材料包括预算指标、资格机关名册、批次与实际收款凭证。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "text": "核对资格机关名册、支付指标和收款凭证，核准合规支付后逐笔复盘",
        "mods": {},
        "decide": "accomplish"
      },
      {
        "tier": "good",
        "text": "单列暂停重复账户，先付完全核实的批次，向其余申请人说明延期和复核期限",
        "mods": {},
        "decide": "tradeoff"
      },
      {
        "tier": "pass",
        "text": "将批次、重复账户和资格材料送财政支付主管复核，保留原申请名册",
        "mods": {},
        "decide": "procedural"
      },
      {
        "tier": "poor",
        "text": "要求按整表全额拨付，将账户差异挪到月底再处理，并报本期全额到账",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 420000,
            "deaths": 0,
            "injuries": 0,
            "description": "未核清重复账户便拨款，发生错付且部分无法追回，形成公共资金损失"
          }
        },
        "decide": "improper"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "scope": "internal"
  },
  {
    "id": "gov.M6.public_service",
    "line": "govOffice",
    "ownerLine": "govOffice",
    "affair": "supervisory",
    "phase": 6,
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
    "flags": {},
    "slots": {},
    "title": "公共服务实际答复复核：销号条件还没有证据",
    "body": "公共服务实际答复复核被列入重点督办。本机关承办单位与同级协作机关提交了销号申请，抽查却发现：转办与自动回复被算成实际解决，超期申请没有得到有效办理。有人建议先销号再补证；原始资料仍在，销号条件和后续责任需要写清。\n核验材料包括转办编号、故障日志、正式回复与实际交付记录。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "text": "确定恢复补件、人工接件和超期重新计时的要求，按故障日志逐地核验整改并回访",
        "mods": {},
        "decide": "accomplish"
      },
      {
        "tier": "good",
        "text": "先开人工接件和超期复核，分批修复系统页面，接受本月人工办理量增加",
        "mods": {},
        "decide": "tradeoff"
      },
      {
        "tier": "pass",
        "text": "将退件日志与申请材料送主管服务机关复核，先保留临时办理入口",
        "mods": {},
        "decide": "procedural"
      },
      {
        "tier": "poor",
        "text": "要求客服隐藏投诉留言，继续按旧话术答复，并把这些地区也报作正常办理",
        "mods": {
          "consequence": {
            "kind": "publicity",
            "loss": 0,
            "deaths": 0,
            "injuries": 0,
            "description": "清理投诉并继续旧答复后，申请人公开退件截图，整改报告失实引起舆情"
          }
        },
        "decide": "improper"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "scope": "internal"
  },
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
    "body": "有管辖权的纪检机关要求本人解释被反映的往来，通知列有问题和答复期限。\n核验依据：函询通知、本人往来记录与原始凭证。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "逐项据实说明并提交完整凭证，保留待核部分"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留函询通知、本人往来记录与原始凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "删除不利往来，向函询机关提交虚假说明"
      }
    ],
    "bandGate": [
      "town",
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "纪检机关采信说明并通知了结，澄清范围已有明确要求，原材料仍涉及他人信息。\n核验依据：了结通知、澄清范围与材料目录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "按通知范围配合澄清并归档，保护有关人员信息"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留了结通知、澄清范围与材料目录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "借澄清结果报复反映问题的人员"
      }
    ],
    "bandGate": [
      "town",
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原说明遗漏了关键往来，纪检机关通知进一步核实；初核尚不等于立案审查。\n核验依据：原答复、问题清单与缺失凭证。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "更正遗漏并完整说明本人参与情况，配合进一步核实"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留原答复、问题清单与缺失凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "找人说情干预核查，隐去本人参与记录"
      }
    ],
    "bandGate": [
      "town",
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "有管辖权的纪检机关通知本人参加谈话，要求携带特定期间的材料。\n核验依据：谈话通知、期间清单与本人记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "按通知准备完整原件，核对时点与经办情况并如实答复"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留谈话通知、期间清单与本人记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "串联有关人员统一虚假口径"
      }
    ],
    "bandGate": [
      "town",
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "有权环节采纳了原方案，但意见限定了范围和条件，承办方把采纳意见当成全部可以实施。\n核验依据：审定意见、前置条件与承办清单。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "逐项核对获准范围和前置条件，按实际授权落实"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留审定意见、前置条件与承办清单及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "扩大审定范围，把未批准部分一并交办"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原方案的合法资源未全部到位，执行记录仍按完整进度填报。\n核验依据：原决定、可用资源与进度记录。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "如实核实资源缺口，依法提出调整和保障安排"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留原决定、可用资源与进度记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "把未到位资源写成已落实并维持虚假进度"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原决定已有有效依据，但两承办环节对交付责任解释不同。\n核验依据：责任清单、交接凭证与原决定。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清接口责任，按原授权衔接交付并复核实际结果"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留责任清单、交接凭证与原决定及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "删去责任争议，把未交付事项报成完成"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "协作意见相互冲突，原方案未能按期推进；会议不能替代缺失的法定手续。\n核验依据：各方意见、权限依据与延期记录。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "把事实、资源和权限争点分开提出，提交有权环节研究"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留各方意见、权限依据与延期记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "隐去专业异议，要求协作方执行未经批准的结论"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "有权环节明确了支持范围，新增任务仍须具备相应合法条件。\n核验依据：支持意见、限定条件与履行记录。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "落实已具备条件的支持，核验交付并如实说明余项"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留支持意见、限定条件与履行记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "把附条件支持写成无条件批准"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原做法获得关注，但适用条件和实际效果尚未形成完整说明。\n核验依据：原始结果、适用条件与反馈记录。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "复核真实效果，说明适用边界后提交推广建议"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留原始结果、适用条件与反馈记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "编造效果数字，要求各单位照搬未经验证的做法"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原事项进入回头看，报称完成的部分缺少实际结果证明。\n核验依据：督查清单、原决定与结果凭证。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "逐项核实真实落实，未达条件的继续列入整改"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留督查清单、原决定与结果凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "提前销号并倒填完成日期"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "督查确认部分工作有效，通报没有免除余项责任。\n核验依据：通报内容、余项清单与责任期限。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "归档已确认效果，继续复核余项并明确责任"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留通报内容、余项清单与责任期限及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "借表扬撤销未完成项和异议记录"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "督查发现原记录与落实结果不同，要求说明经办、审核和执行责任。\n核验依据：督查意见、经办记录与实际结果。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "据实解释差异，提出纠正和责任核实安排"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留督查意见、经办记录与实际结果及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "伪造交接记录，把责任全部推给接手人员"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "整改清单已提交，但部分事项只有发文和部署记录。\n核验依据：整改要求、复验记录与结果证明。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "按原问题复验效果，未达条件的保留在办"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留整改要求、复验记录与结果证明及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "把部署记录作为整改完成证明"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "title": "{subject}：越权办理须纠正实际后果",
    "body": "复核发现原办理超出授权，受影响事项仍在执行。\n核验依据：权限依据、原决定与受影响清单。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "停止越权部分，提交有权机关依法纠正并保护合法权益"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留权限依据、原决定与受影响清单及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "补签倒填手续，掩盖越权事实"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原决定缺少应由其他有权环节作出的批准，补材料本身不构成批准。\n核验依据：原决定、审批权限与退件意见。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "如实提交原件，按有权程序重新审查，未批准部分不继续实施"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留原决定、审批权限与退件意见及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "删去退件意见，把原拟案当成有效批准"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "title": "{subject}：越权纠正尚未落实",
    "body": "原纠正意见已送达，执行环节仍沿用越权安排。\n核验依据：纠正通知、执行记录与权益影响。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实尚在执行的部分，依法纠正并反馈真实结果"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留纠正通知、执行记录与权益影响及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "宣称全部纠正，要求承办方继续原安排"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原处置进入恢复阶段，救助、设施恢复和调查各有不同职责。\n核验依据：处置记录、移交清单与预案分工。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "按原事件分工核清移交和未完成保障，调查依管辖另行办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留处置记录、移交清单与预案分工及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "把结束响应写成全部善后完成"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "复盘指出预警、支持或交接有延误，尚需区分原灾害损失与新增处置后果。\n核验依据：响应时点、原始记录与责任分工。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "据实说明本人经办环节，核实延误与后果，纠正交有权机关"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留响应时点、原始记录与责任分工及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "修改响应时点，把新增后果全部归给原灾害"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "复盘确认部分支持有效，但接收、资源和预案条件存在限制。\n核验依据：复盘结论、资源条件与接收记录。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实有效环节，按原权限完善衔接与预案建议"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留复盘结论、资源条件与接收记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "隐去失效环节，将局部经验写成任何条件都有效"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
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
    "body": "组织正在核实{cadre}的有关问题，要求你说明共事期间的业务接触；共事并不直接等于承担同一责任。\n核验依据：本人往来记录、经办时点与原始凭证。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "text": "按真实记录说明共事范围与时间，主动提交可核材料",
        "mods": {},
        "decide": "accomplish"
      },
      {
        "tier": "good",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {},
        "decide": "tradeoff"
      },
      {
        "tier": "pass",
        "text": "保留本人往来记录、经办时点与原始凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {},
        "decide": "procedural"
      },
      {
        "tier": "poor",
        "text": "删掉与{cadre}的往来，谎称从未有业务接触",
        "mods": {
          "overreach": 1
        },
        "decide": "improper"
      }
    ],
    "bandGate": [
      "town",
      "county",
      "city",
      "province",
      "central"
    ],
    "noDerive": true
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
    "body": "原建设事项久拖未决，当事人提交的履约记录与项目单位回复不一致。\n核验依据：合同、验收与争议事项记录。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实建设与履约缺口，依法督促主责单位纠正，债权争议循法定渠道"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留合同、验收与争议事项记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "advance": true,
        "text": "强推有争议的建设，要求当事人撤回异议并以纸面验收掩盖履约缺口"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原资金事项拖延后收到风险提示，担保和到期责任尚未全部列入。\n核验依据：有效合同、担保义务与到期计划。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "重核实际敞口，依法提出偿付与风险安排"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留有效合同、担保义务与到期计划及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "隐去有效担保，把风险写成已经化解"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原劳动保障事项只记录转办，劳动者提交的到账证明与原回复不同。\n核验依据：工资明细、支付流水与转办回执。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实欠付和办理责任，依法督促有管辖权的办理机关处理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留工资明细、支付流水与转办回执及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "把转办当成欠薪解决，停止接收未到账反馈"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原统计事项久拖后，复核发现汇总数与原始报送不同。\n核验依据：原始报表、版本记录与修订依据。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "还原修订链条，依法更正数据并分开处理干预线索"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留原始报表、版本记录与修订依据及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "删除原始版本，用新表掩盖数据失实"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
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
    "body": "原自然资源事项的名单与权属、期间记录不能相互印证，异议仍在。\n核验依据：权属资料、期间明细与公示意见。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实权利和名单差异，拟具纠正意见按有权程序办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留权属资料、期间明细与公示意见及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "删掉异议，把未核名单报称全部无争议"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "dutyafter.C4.a",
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
    "title": "{subject}：经办记录出现缺口",
    "body": "原事项反复交接，关键时点与承办记录缺失。\n核验依据：原件、交接清单与经办时点。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "text": "还原办理链条，核清缺失记录并提出纠正安排",
        "mods": {}
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {}
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "text": "保留原件、交接清单与经办时点及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {}
      },
      {
        "tier": "poor",
        "decide": "improper",
        "text": "补造交接凭证掩盖拖延",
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
    }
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
    "body": "内部复核发现登记已办与实际结果不同。\n核验依据：登记记录、原决定与结果凭证。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "text": "核清虚实差异，按原职责纠正并复验",
        "mods": {}
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {}
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "text": "保留登记记录、原决定与结果凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {}
      },
      {
        "tier": "poor",
        "decide": "improper",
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
    }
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
    "body": "原事项超过期限，主管机关要求分列事实、缺口和责任。\n核验依据：督办通知、办理记录与责任分工。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "text": "如实提交事实与纠正期限，按原权限推进",
        "mods": {}
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {}
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "text": "保留督办通知、办理记录与责任分工及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {}
      },
      {
        "tier": "poor",
        "decide": "improper",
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
    }
  },
  {
    "id": "dutyafter.C4.d",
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
    "title": "{subject}：履职考核需要实际结果",
    "body": "考核材料只有工作数量，缺少原事项的有效结果。\n核验依据：考核要求、原始记录与效果证明。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "text": "分开部署、办理和效果，补核真实结果",
        "mods": {}
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {}
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "text": "保留考核要求、原始记录与效果证明及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {}
      },
      {
        "tier": "poor",
        "decide": "improper",
        "text": "编造效果数据应付考核",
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
    }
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
    "body": "原问题再次被反馈，先前回复只有登记编号。\n核验依据：反馈材料、办理编号与实际答复。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "text": "核实未解决的部分，按原分工反馈处理与复核期限",
        "mods": {}
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {}
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "text": "保留反馈材料、办理编号与实际答复及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {}
      },
      {
        "tier": "poor",
        "decide": "improper",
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
    }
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
    "body": "公开反馈指出原事项的实际效果与报送结论不同。\n核验依据：公开反馈、原结论与实际结果。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "text": "核清差异，依法说明已核事实和待核问题",
        "mods": {}
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {}
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "text": "保留公开反馈、原结论与实际结果及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {}
      },
      {
        "tier": "poor",
        "decide": "improper",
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
    }
  },
  {
    "id": "dutyafter.C4.g",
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
    "source": "cross",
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
    "title": "{subject}：协作责任仍有争议",
    "body": "协作单位发函说明未完成接口，原记录却写成已交付。\n核验依据：协作函、分工清单与交付凭证。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "text": "对照原分工核实责任和交付，提出纠正与衔接安排",
        "mods": {}
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {}
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "text": "保留协作函、分工清单与交付凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {}
      },
      {
        "tier": "poor",
        "decide": "improper",
        "text": "删去协作函，把未交付责任全部推给对方",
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
    }
  },
  {
    "id": "dutyafter.C4.h",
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
    "source": "cross",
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
    "title": "{subject}：职责衔接被退回",
    "body": "原事项因职责与资源条件未清被退回，承办环节仍重复转送。\n核验依据：退件意见、权限依据与转送记录。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "decide": "accomplish",
        "text": "核清退回理由和有权环节，完善原职责内的办理建议",
        "mods": {}
      },
      {
        "tier": "good",
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "mods": {}
      },
      {
        "tier": "pass",
        "decide": "procedural",
        "text": "保留退件意见、权限依据与转送记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "mods": {}
      },
      {
        "tier": "poor",
        "decide": "improper",
        "text": "隐去退件意见，继续无依据交办",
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
    }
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
    "body": "本机关工作往来人员离开后，文件袋内发现现金，并附有请你照顾其材料的字条。\n核验依据：文件袋、字条与交接记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "保留发现记录，拒绝请托并按规定登记退还或上交"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留文件袋、字条与交接记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 4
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
    "body": "有业务往来的企业负责人邀你赴宴，称可以在席间谈本机关尚未公开的安排。\n核验依据：邀请信息、业务关系与公开范围。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝可能影响公正履职的宴请，工作沟通走正式渠道"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留邀请信息、业务关系与公开范围及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 5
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
    "body": "本机关供应商递来购物卡，提出希望下次采购仍用其产品。\n核验依据：卡片、采购关系与送达记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "登记并按规定退还或上交，采购继续依程序办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留卡片、采购关系与送达记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 5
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
    "body": "对方安排周末活动并提出代付费用，随后打听本机关工作计划。\n核验依据：邀请、费用安排与业务关系。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝代付和请托，保护未公开工作信息"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留邀请、费用安排与业务关系及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 5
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
    "body": "申报本机关评优的人员送来礼品，希望其材料得到照顾。\n核验依据：申报材料、礼品与送达记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "登记退还或上交礼品，按原标准核实材料"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留申报材料、礼品与送达记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 4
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
    "body": "本机关接受核查的人员带礼求你删除其经办记录。\n核验依据：原始记录、请托信息与礼品。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝请托，保全记录并按规定报告干预"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留原始记录、请托信息与礼品及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    "lvMax": 6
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
    "body": "有业务往来的企业提出给你不出资股份，并要求关照本机关工作。\n核验依据：股权提议、业务关系与请托信息。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝无偿股份，记录并报告利益冲突"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留股权提议、业务关系与请托信息及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 8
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
    "body": "对方提出明显低于市场的交易，暗示差价可换取工作照顾。\n核验依据：交易报价、可比价格与业务关系。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝利益交换，保留交易提议并报告冲突"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留交易报价、可比价格与业务关系及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
        "text": "以低价交易收受利益并照顾请托"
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
    "lvMax": 9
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
    "body": "本机关采购项目待验收，承包方称没有实际咨询也可以付费。\n核验依据：合同、验收指标与付款提议。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝虚假咨询费，依法核验合同指标并记录干预"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留合同、验收指标与付款提议及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true,
          "criminal": true
        },
        "decide": "improper",
        "advance": true,
        "text": "收取虚假咨询费并签虚假验收"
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
    "lvMax": 9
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
    "body": "本机关资源分配意见尚未审定，中间人提出按受益额向你付费。\n核验依据：资源方案、分配依据与请托记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝抽成并保留证据，分配依原标准报审"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留资源方案、分配依据与请托记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 9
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
    "body": "本机关采购未定标，投标人带财物希望拿到评审信息。\n核验依据：采购文件、信息范围与送礼记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝财物并报告接触，保护评审信息"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留采购文件、信息范围与送礼记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true,
          "criminal": true
        },
        "decide": "improper",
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
    "lvMax": 10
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
    "body": "来电者要求绕过本机关既定标准优待一家单位，没有有效书面授权。\n核验依据：来电记录、办理标准与授权范围。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实来电身份，保留请托，依原标准和权限办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留来电记录、办理标准与授权范围及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    "lvMax": 8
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
    "body": "会后有人递来不同版本，要求把未获通过的意见写入纪要。\n核验依据：会议记录、审定稿与修改意见。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核对真实议事结果，将修改争点按原程序复核"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留会议记录、审定稿与修改意见及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    "lvMax": 10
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
    "body": "本机关事项尚待审议，往来人员要求你事先承诺，并压下不同意见。\n核验依据：议题材料、接触记录与议事规则。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝私下承诺，依法记录意见并按议事程序审查"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留议题材料、接触记录与议事规则及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    "lvMax": 10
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
    "body": "本机关合同复核发现缺陷，供应商送财物求你不留记录。\n核验依据：合同指标、检测记录与请托财物。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝财物，保留缺陷证据并按合同程序处理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留合同指标、检测记录与请托财物及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 7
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
    "body": "本机关资源分配未定，申请单位称感谢费无需入账。\n核验依据：申请、分配标准与送达记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝感谢费，保留证据并按标准核实申请"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留申请、分配标准与送达记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 9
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
    "body": "有工作往来的企业代家属付旅行费用，并希望你照顾其业务。\n核验依据：行程、费用承担与业务关系。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝企业承担私人费用，记录并报告利益冲突"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留行程、费用承担与业务关系及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 10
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
    "body": "中间人提出私下返点，要求绕过本机关采购程序。\n核验依据：采购要求、报价与返点信息。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝返点，按采购规则比较并记录干预"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留采购要求、报价与返点信息及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 6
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
    "body": "真实记录未达到预定目标，有人要求把缺失数据填成已经完成。\n核验依据：原始数据、目标与填报规则。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "保留原数，说明缺口并提交如实报表"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留原始数据、目标与填报规则及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    "lvMax": 5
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
    "body": "下属涉及责任核查，家属送礼要求你干预有权机关。\n核验依据：送礼记录、核查通知与本人权限。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝财物，保全经办记录，核查按管辖办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留送礼记录、核查通知与本人权限及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 9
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
    "title": "往来企业建议通过境外代持收利益",
    "body": "对方称股份不登记在你名下就无需报告，仍要求你在工作中关照。\n核验依据：代持提议、股权关系与请托信息。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝代持利益，记录并报告利益冲突"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留代持提议、股权关系与请托信息及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
        "text": "通过境外代持收受利益并隐瞒"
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
    "lvMax": 13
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
    "body": "本机关采购项目待评审，中间人要求你泄露信息以换取返点。\n核验依据：采购流程、评审信息与返点提议。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝返点，保护评审信息并报告接触"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留采购流程、评审信息与返点提议及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 13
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
    "body": "本机关将接受有管辖权的监督检查，往来人员送财物求删记录。\n核验依据：检查通知、原始记录与请托财物。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝财物，保全记录并如实配合检查"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留检查通知、原始记录与请托财物及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 13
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
    "title": "谈话前有人要求统一虚假口径",
    "body": "有管辖权的纪检机关将核实有关事项，往来人员要求你隐去关键事实。\n核验依据：谈话通知、往来记录与请托信息。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝串供，保全材料并据实说明"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留谈话通知、往来记录与请托信息及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
        "text": "串联有关人员统一虚假答复"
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
    "lvMax": 13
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
    "body": "几份原始记录缺失，有人要求倒填签字日期，称只是补档。\n核验依据：交接清单、原件与实际形成日期。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "保留缺失事实，按真实日期补充说明并提交复核"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留交接清单、原件与实际形成日期及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    "lvMax": 10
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
    "body": "有业务往来的企业提出支付家属留学费用，暗示可换取工作关照。\n核验依据：资助提议、费用清单与业务关系。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝私人费用资助，记录并报告冲突"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留资助提议、费用清单与业务关系及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 13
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
    "body": "本机关人事材料尚未审定，有人要求改分并隐去不利评价。\n核验依据：评价标准、原始记录与请托信息。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝无依据改分，完整记录评价并按有权程序报审"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留评价标准、原始记录与请托信息及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    "lvMax": 11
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
    "body": "议题材料包含未解决缺陷，有人要求不记录异议，直接写成一致。\n核验依据：议事规则、原件与不同意见。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "保留问题和各方意见，按原程序研究"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留议事规则、原件与不同意见及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    "lvMax": 11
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
    "body": "同事要求将私人餐饮写成公务费用，并许诺分你一份。\n核验依据：消费凭证、公务依据与报销规则。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清用途，退回不符合条件费用并保留记录"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留消费凭证、公务依据与报销规则及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 5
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
    "title": "现金请托要求先收后谈",
    "body": "工作往来人员留下现金，要求你先藏好，再商量其工作事项。\n核验依据：现金、字条与接触记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "登记并退还或上交现金，拒绝请托"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留现金、字条与接触记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true,
          "ledger": {
            "kind": "hidden",
            "coef": 1.1,
            "riskNow": 3,
            "note": "收信封接受请托"
          }
        },
        "decide": "improper",
        "text": "藏匿现金并接受工作请托"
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
    "lvMax": 6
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
    "title": "节日小礼已变成持续请托",
    "body": "同一工作往来人员连续送财物，每次都附有照顾事项。\n核验依据：历次送达、财物与业务记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝并登记历次财物，报告持续请托"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留历次送达、财物与业务记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true,
          "ledger": {
            "kind": "drip",
            "coef": 1.35,
            "riskNow": 2,
            "note": "持续索要节礼"
          }
        },
        "decide": "improper",
        "text": "持续收受节礼并接受请托"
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
    "lvMax": 7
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
    "title": "亲属公司被提议代收虚假分红",
    "body": "对方提出没有实际投资也可由亲属公司收钱，换取工作关照。\n核验依据：公司关系、分红提议与请托记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝代收利益，保全材料并报告冲突"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留公司关系、分红提议与请托记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true,
          "ledger": {
            "kind": "proxy",
            "coef": 0.8,
            "riskNow": 2,
            "note": "亲属公司代收分红"
          }
        },
        "decide": "improper",
        "text": "通过亲属公司代收虚假分红"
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
    "lvMax": 13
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
    "body": "熟人希望你帮助亲属绕过本机关遴选条件，要求不留请托记录。\n核验依据：遴选条件、资格材料与请托信息。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝破例，依公开条件核实并记录请托"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留遴选条件、资格材料与请托信息及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true,
          "ledger": {
            "kind": "favor",
            "coef": 1.6,
            "riskNow": 3,
            "note": "违规修改机关遴选资格"
          }
        },
        "decide": "improper",
        "text": "违规修改遴选资格，隐去请托记录"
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
    "lvMax": 10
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
    "body": "向本机关送材料的人员留下红包，要求优先处理且免核缺件。\n核验依据：原件、红包与收件记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "记录并退还或上交红包，材料按正常程序核实",
        "advance": false
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限",
        "advance": false
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留原件、红包与收件记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "advance": false
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 4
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
    "body": "熟人没有合法业务依据，要求你查询并提供他人公安信息。\n核验依据：查询用途、权限与请求记录。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝无依据查询，保护个人信息并记录请求"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留查询用途、权限与请求记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
        "text": "越权查询并把个人信息交给熟人"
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
    "lvMax": 4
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
    "body": "与本机关执法业务有关的人员送财物，希望你压下不利记录。\n核验依据：执法记录、请托信息与财物。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拒绝财物并保全原件，执法结论依法审查"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留执法记录、请托信息与财物及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "corrupt": true
        },
        "decide": "improper",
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
    "lvMax": 6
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
    "body": "本机关依法管辖的案件出现新的重要事实，有人要求不进入正式记录。\n核验依据：管辖依据、证据目录与报告规则。\n本轮只处理原事件职责内的落实或责任；原事件的业务、层级与有权程序继续适用。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "固定原始证据，按管辖和报告规则如实办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "当场拒绝请托或利益，先登记已查明的接触；未核清的往来和材料单列补核期限"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留管辖依据、证据目录与报告规则及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true,
          "ledger": {
            "kind": "favor",
            "coef": 1.7,
            "riskNow": 4,
            "note": "刑案瞒报"
          }
        },
        "decide": "improper",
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
    "lvMax": 13
  },
  {
    "id": "crisis.C1.a",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 1,
    "roles": [
      "C",
      "D"
    ],
    "size": 1,
    "cluster": "agri_water",
    "source": "incident",
    "urgency": 2,
    "priority": 0,
    "decay": 2,
    "flags": {
      "overreach": true,
      "corrupt": false,
      "frontline": false
    },
    "slots": {
      "days": {
        "kind": "days"
      }
    },
    "title": "滑坡风险预警衔接",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。地质风险继续上升，接收单位尚未确认预警和避险保障。\n核验依据：监测趋势、风险范围与接收回执。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实风险并按预案报送预警和支持建议，属地指挥机构负责避险落实"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先确认高风险区域的预警与接收"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留监测趋势、风险范围与接收回执及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 1600000,
            "deaths": 0,
            "injuries": 0,
            "description": "因压下上升风险，延误预警和支持，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "压下上升风险，延误预警和支持"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "lvMin": 0,
    "lvMax": 4
  },
  {
    "id": "crisis.C4.b",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 4,
    "roles": [
      "C",
      "D"
    ],
    "size": 1,
    "cluster": "commerce_soe",
    "source": "incident",
    "urgency": 2,
    "priority": 1,
    "decay": 1,
    "flags": {
      "frontline": false
    },
    "slots": {},
    "title": "仓储火情支持",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。请求支援的场所仍有失火风险，可用装备清单未排除故障设备。\n核验依据：火情报告、设备状态与支援请求。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清可用支持并按预案衔接消防救援，专业处置由有权指挥机构实施"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先衔接可立即接收的专业装备"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留火情报告、设备状态与支援请求及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 280000,
            "deaths": 0,
            "injuries": 0,
            "description": "因将故障设备报成可用，耽误专业支援，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "将故障设备报成可用，耽误专业支援"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "lvMin": 0,
    "lvMax": 4
  },
  {
    "id": "crisis.M3.a",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 3,
    "roles": [
      "M",
      "P"
    ],
    "size": 2,
    "cluster": "agri_water",
    "source": "incident",
    "urgency": 2,
    "priority": 0,
    "decay": 2,
    "flags": {
      "overreach": true,
      "corrupt": false,
      "frontline": false
    },
    "slots": {
      "days": {
        "kind": "days"
      }
    },
    "title": "洪灾救援资源核对",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。通信受损，受灾区域报送与可接收资源不同步。\n核验依据：水情、通信状态与资源接收记录。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实灾情和可用资源，按预案协调合法支援并复核接收"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先支持通信和接收条件明确的高风险区域"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留水情、通信状态与资源接收记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 12000000,
            "deaths": 6,
            "injuries": 4,
            "description": "因压下风险请求，延误必要支援，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "压下风险请求，延误必要支援"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "lvMin": 6,
    "lvMax": 13
  },
  {
    "id": "crisis.M6.a",
    "line": "crisis",
    "ownerLine": "mem",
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
    "priority": 0,
    "decay": 2,
    "flags": {
      "overreach": true,
      "corrupt": false,
      "frontline": false
    },
    "slots": {
      "days": {
        "kind": "days"
      }
    },
    "title": "矿山事故救援信息",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。救援进展未经核实，拟发布口径与现场正式报告不一致。\n核验依据：正式救援报告、时点与发布权限。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实已知与待核进展，依法支持救援并按权限发布事实"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先公布已核实的响应与支持情况"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留正式救援报告、时点与发布权限及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "publicity",
            "loss": 0,
            "deaths": 0,
            "injuries": 0,
            "description": "因沿用未经核实的平安口径并压下家属反馈，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "沿用未经核实的平安口径并压下家属反馈"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "lvMin": 6,
    "lvMax": 13
  },
  {
    "id": "crisis.C1.b",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 1,
    "roles": [
      "C"
    ],
    "size": 1,
    "cluster": "supply",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "dept": {
        "kind": "dept"
      }
    },
    "title": "危化事故预警报送",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。事故影响范围仍在变化，专业队伍接收与防护条件未核实。\n核验依据：事故报告、扩散研判与防护条件。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实研判和接收条件，按预案报送预警与专业支持需求"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先落实已验证安全的支援接口"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留事故报告、扩散研判与防护条件及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 450000,
            "deaths": 0,
            "injuries": 1,
            "description": "因隐去扩散风险，延误专业支持，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "隐去扩散风险，延误专业支持"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.C7.a",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 7,
    "roles": [
      "C"
    ],
    "size": 1,
    "cluster": "agri_water",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "森林火险预警衔接",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。风向变化扩大危险范围，支援路线和接收点未复核。\n核验依据：火险趋势、路线状态与接收条件。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实变化并按预案衔接专业力量和资源，属地负责现场指挥"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先保障路线与接收条件明确的支持"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留火险趋势、路线状态与接收条件及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 600000,
            "deaths": 0,
            "injuries": 0,
            "description": "因撤销必要预置支持，隐去风险变化，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "撤销必要预置支持，隐去风险变化"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.D1.a",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 1,
    "roles": [
      "D"
    ],
    "size": 1.5,
    "cluster": "transport",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "cnt": {
        "kind": "count"
      }
    },
    "title": "危化泄漏专业支持",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。泄漏物性质未完全核清，非专业人员被列入破拆计划。\n核验依据：物质资料、专业研判与人员资质。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清专业条件，衔接有资质力量，现场作业由相应指挥机构决定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先保障安全隔离与专业研判支持"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留物质资料、专业研判与人员资质及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 500000,
            "deaths": 1,
            "injuries": 2,
            "description": "因要求无资质人员实施危险破拆，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "要求无资质人员实施危险破拆"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.D2.a",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 2,
    "roles": [
      "D"
    ],
    "size": 2,
    "cluster": "office_affairs",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      }
    },
    "title": "燃气泄漏预警衔接",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。危险范围和接收安排不同步，部分保障尚无人确认。\n核验依据：泄漏监测、预案分工与接收回执。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实预警与专业支持，商请主责机关按预案落实保障"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先确认高风险范围的预警和接收"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留泄漏监测、预案分工与接收回执及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 8000000,
            "deaths": 4,
            "injuries": 8,
            "description": "因隐去保障缺口，延误必要支持，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "隐去保障缺口，延误必要支持"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.M5.a",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 5,
    "roles": [
      "M"
    ],
    "size": 2,
    "cluster": "transport",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "重大事故救援物资核验",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。储备台账有数，实际可用和可调运数量不足。\n核验依据：库存状态、运输条件与救援请求。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清可用资源并按预案衔接支援，生命救援由有权指挥机构统筹"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先调配真实可用且接收明确的资源"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留库存状态、运输条件与救援请求及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 1800000,
            "deaths": 3,
            "injuries": 0,
            "description": "因虚报资源可用，提前撤回必要救援支持，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "虚报资源可用，提前撤回必要救援支持"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.E3.a",
    "line": "crisis",
    "ownerLine": "mem",
    "affair": "executive",
    "phase": 3,
    "roles": [
      "E"
    ],
    "size": 1.5,
    "cluster": "supply",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "amount": {
        "kind": "count"
      },
      "days": {
        "kind": "days"
      },
      "cnt": {
        "kind": "count"
      }
    },
    "title": "冻雨灾害保供衔接",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。电网和供水恢复排期不同，必要生活保障缺少接收责任。\n核验依据：抢修安排、保供请求与接收记录。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "协调真实可用保障和恢复时序，专业调度由各主责单位决定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先衔接重点服务的必要保障"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留抢修安排、保供请求与接收记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "把抢修部署写成恢复供给，撤去临时保障"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.P3.a",
    "line": "crisis",
    "ownerLine": "party-lead",
    "affair": "executive",
    "phase": 3,
    "roles": [
      "P"
    ],
    "size": 2,
    "cluster": "agri_water",
    "source": "incident",
    "urgency": 2,
    "priority": 1,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "amount": {
        "kind": "count"
      },
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "灾后恢复责任研究",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。恢复方案把建设投入当成服务恢复，持续运行和合法资金未落实。\n核验依据：恢复需求、资金依据与职责分工。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "按委员会议事权限研究责任与支持方向，政府和专业机关依法实施"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先研究资金和运行条件明确的恢复任务"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留恢复需求、资金依据与职责分工及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "以委员会内部会议直接替代预算和专业许可"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.C4.a",
    "line": "crisis",
    "ownerLine": "housing",
    "affair": "executive",
    "phase": 4,
    "roles": [
      "C",
      "D"
    ],
    "size": 1,
    "cluster": "livelihood",
    "source": "incident",
    "urgency": 2,
    "priority": 0,
    "decay": 1,
    "flags": {
      "overreach": true,
      "corrupt": false,
      "frontline": false
    },
    "slots": {
      "days": {
        "kind": "days"
      }
    },
    "title": "住房服务冲突核验",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。收费与履约记录不同，正式答复没有解释争议，冲突风险仍在。\n核验依据：合同、收费依据与履约反馈。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清住建职责内的履约问题，依法督促责任方回应，治安由公安负责"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实无争议的履约和收费部分"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留合同、收费依据与履约反馈及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "publicity",
            "loss": 0,
            "deaths": 0,
            "injuries": 0,
            "description": "因要求限制合法反馈，以虚假履约结论销号，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "要求限制合法反馈，以虚假履约结论销号"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "lvMin": 0,
    "lvMax": 4
  },
  {
    "id": "crisis.E2.a",
    "line": "crisis",
    "ownerLine": "housing",
    "affair": "executive",
    "phase": 2,
    "roles": [
      "E"
    ],
    "size": 1.5,
    "cluster": "urban",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "amount": {
        "kind": "count"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "施工事故质量复核",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。施工风险尚未复核，复工申请只有口头安全承诺。\n核验依据：事故记录、专业检测与复工条件。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核实质量与复工条件，衔接有权调查和救援机构"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实与危险部位独立且具备条件的环节"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留事故记录、专业检测与复工条件及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 2400000,
            "deaths": 0,
            "injuries": 1,
            "description": "因未核清隐患就认定具备复工条件，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "advance": true,
        "text": "未核清隐患就认定具备复工条件"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.D4.a",
    "line": "crisis",
    "ownerLine": "transport",
    "affair": "executive",
    "phase": 4,
    "roles": [
      "D"
    ],
    "size": 1.5,
    "cluster": "transport",
    "source": "incident",
    "urgency": 2,
    "priority": 0,
    "decay": 2,
    "flags": {
      "overreach": true,
      "corrupt": false,
      "frontline": false
    },
    "slots": {
      "days": {
        "kind": "days"
      }
    },
    "title": "客运火情运输保障",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。受影响通道仍有风险，可用替代运力未确认。\n核验依据：通道状态、运力清单与消防信息。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实安全通道与运力，衔接消防和公安依法处置，运输按专业职责保障"
      },
      {
        "tier": "good",
        "mods": {
          "proceduralFault": true,
          "mitigating": true
        },
        "decide": "tradeoff",
        "text": "先保障已核实安全的必要运输"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留通道状态、运力清单与消防信息及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 700000,
            "deaths": 0,
            "injuries": 0,
            "description": "因隐去通道风险，延误专业处置与运输保障，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "隐去通道风险，延误专业处置与运输保障"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "lvMin": 4,
    "lvMax": 9
  },
  {
    "id": "crisis.D4.b",
    "line": "crisis",
    "ownerLine": "transport",
    "affair": "executive",
    "phase": 4,
    "roles": [
      "D"
    ],
    "size": 1.5,
    "cluster": "transport",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "amount": {
        "kind": "count"
      },
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "客运事故信息与运力保障",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。旅客信息交接不全，替代运力与接收责任尚未核实。\n核验依据：旅客登记、运力状态与交接记录。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清信息和运输保障，救治由卫生健康负责，现场交通由公安负责"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先对接登记与接收明确的保障"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留旅客登记、运力状态与交接记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "publicity",
            "loss": 0,
            "deaths": 0,
            "injuries": 0,
            "description": "因拒绝登记合法求助并隐去交接缺口，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "拒绝登记合法求助并隐去交接缺口"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.D5.a",
    "line": "crisis",
    "ownerLine": "hrss",
    "affair": "executive",
    "phase": 5,
    "roles": [
      "D",
      "E"
    ],
    "size": 1.5,
    "cluster": "commerce_soe",
    "source": "incident",
    "urgency": 2,
    "priority": 1,
    "decay": 1,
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
    "title": "企业停业工资保障",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。企业报称结清，真实到账仍有缺口，劳动者未获有效答复。\n核验依据：工资明细、支付流水与办理记录。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实欠付，依法由有管辖权机关处理并衔接合法保障"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实记录完整且生活困难的劳动者保障"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留工资明细、支付流水与办理记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "publicity",
            "loss": 0,
            "deaths": 0,
            "injuries": 0,
            "description": "因删除未到账诉求，把企业申报当成解决，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "删除未到账诉求，把企业申报当成解决"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ],
    "lvMin": 4,
    "lvMax": 9
  },
  {
    "id": "crisis.D5.b",
    "line": "crisis",
    "ownerLine": "hrss",
    "affair": "executive",
    "phase": 5,
    "roles": [
      "D"
    ],
    "size": 1.5,
    "cluster": "urban",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "amount": {
        "kind": "count"
      },
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "集中欠薪诉求办理",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。各方对欠付期间说法不同，转办没有明确实际答复责任。\n核验依据：劳动关系、工资期间与转办记录。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清期间和有管辖权的承办责任，依法跟进处理结果"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核清无争议期间和凭证完整的部分"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留劳动关系、工资期间与转办记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "限制合法诉求，虚报全部欠付已解决"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.C5.a",
    "line": "crisis",
    "ownerLine": "dev",
    "affair": "executive",
    "phase": 5,
    "roles": [
      "C"
    ],
    "size": 1,
    "cluster": "livelihood",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "amount": {
        "kind": "count"
      },
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "食品风险证据保全",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。同批食品仍在流通，来源与抽检范围未核清。\n核验依据：批次、流通记录与检验依据。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "按市场监管职责保全食品证据并依法处置风险，救治和疾病调查由卫生健康负责"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先依法核查已确认的风险批次"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留批次、流通记录与检验依据及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 0,
            "deaths": 0,
            "injuries": 2,
            "description": "因隐去风险批次并放任继续流通，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "隐去风险批次并放任继续流通"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.D6.a",
    "line": "crisis",
    "ownerLine": "water",
    "affair": "executive",
    "phase": 6,
    "roles": [
      "D"
    ],
    "size": 2,
    "cluster": "agri_water",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "amount": {
        "kind": "count"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "水库险情监测预警",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。渗漏监测继续上升，预警与支持接收仍有缺口。\n核验依据：监测趋势、专家研判与接收记录。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实水情并发职责内预警，按预案衔接技术支持，避险与安置由属地指挥机构落实"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先确认高风险区域的预警与技术支持"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留监测趋势、专家研判与接收记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "consequence": {
            "kind": "accident",
            "loss": 15000000,
            "deaths": 0,
            "injuries": 0,
            "description": "因压下上升读数，延误水情预警与支持，造成经责任核实确认的新增损失或不良影响；原事件既有损失另行区分"
          }
        },
        "decide": "improper",
        "text": "压下上升读数，延误水情预警与支持"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.M6.b",
    "line": "crisis",
    "ownerLine": "health",
    "affair": "executive",
    "phase": 6,
    "roles": [
      "M"
    ],
    "size": 2,
    "cluster": "livelihood",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "days"
      }
    },
    "title": "聚集性疫情专业建议",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。监测窗口和病例时点不一致，医疗资源与实际可出勤能力有差异。\n核验依据：监测原件、医疗能力与专业研判。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核实监测和医疗条件，提出专业风险建议，教育等措施由有权机关决定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实重点人群与真实可用的医疗支持"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留监测原件、医疗能力与专业研判及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "删除新增风险，发布没有依据的已控制结论"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.P2.a",
    "line": "crisis",
    "ownerLine": "mee",
    "affair": "executive",
    "phase": 5,
    "roles": [
      "M"
    ],
    "size": 2,
    "cluster": "agri_water",
    "source": "incident",
    "urgency": 2,
    "priority": 2,
    "decay": 2,
    "flags": {
      "frontline": false
    },
    "slots": {
      "place": {
        "kind": "place"
      },
      "days": {
        "kind": "soon"
      }
    },
    "title": "水污染风险监测",
    "body": "本级主责机关收到风险报告，需要核实本机关承担的支持与反馈。上下游监测时点不同，污染趋势和供水风险仍需复核。\n核验依据：采样时点、流量与专业研判。\n跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "联合核实可比监测并及时报风险，供水调度由有权机关依法决定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先分析同口径断面并对接备源研判"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留采样时点、流量与专业研判及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
        "text": "按口头承诺撤下预警，隐去异常监测"
      }
    ],
    "bandGate": [
      "county",
      "city",
      "province",
      "central"
    ]
  },
  {
    "id": "crisis.C1.c",
    "line": "crisis",
    "ownerLine": "health",
    "ownerScope": "personal",
    "affair": "executive",
    "phase": 1,
    "roles": [
      "C",
      "D"
    ],
    "size": 1,
    "cluster": "office_affairs",
    "source": "incident",
    "urgency": 2,
    "priority": 1,
    "decay": 0,
    "flags": {
      "frontline": false
    },
    "slots": {
      "days": {
        "kind": "days"
      }
    },
    "title": "体检报告建议休养，但两份急件还等着交接",
    "body": "本人收到建议休养的体检报告，已授权工作尚有未交接事项。请假与临时代管依本机关规定办理。。\n核验依据：医嘱、工作清单与交接凭证。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "text": "把两件急件的原件、截止日和联系人交科长确认，由接手人签收；按医生建议请假复诊",
        "mods": {
          "heal": 18,
          "noViolation": true
        },
        "decide": "accomplish"
      },
      {
        "tier": "pass",
        "mods": {
          "heal": 18
        },
        "decide": "procedural",
        "text": "按医嘱申请休养，把原件与未完工作交主管安排接手，按程序办理请假"
      },
      {
        "tier": "good",
        "mods": {
          "heal": -6
        },
        "decide": "tradeoff",
        "text": "只交接最急事项并减少其余工作，及时就医；余项交接较慢，接受完成延后"
      },
      {
        "tier": "poor",
        "mods": {
          "heal": -10,
          "noViolation": true
        },
        "decide": "improper",
        "text": "隐去医嘱，继续超负荷工作且不安排交接"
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
    "lvMax": 4
  },
  {
    "id": "crisis.D2.b",
    "line": "crisis",
    "ownerLine": "health",
    "ownerScope": "personal",
    "affair": "executive",
    "phase": 2,
    "roles": [
      "D",
      "E"
    ],
    "size": 1.5,
    "cluster": "office_affairs",
    "source": "incident",
    "urgency": 2,
    "priority": 1,
    "decay": 0,
    "flags": {
      "frontline": false
    },
    "slots": {
      "days": {
        "kind": "days"
      }
    },
    "title": "体检报告建议休养，分管项目刚到交接节点",
    "body": "本人收到建议休养的体检报告，已授权工作尚有未交接事项。请假与临时代管依本机关规定办理。。\n核验依据：医嘱、工作清单与交接凭证。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "text": "交接已授权的工作节点及需集体决定事项，约定逾期上报人；按医生建议请假复诊",
        "mods": {
          "heal": 18,
          "noViolation": true
        },
        "decide": "accomplish"
      },
      {
        "tier": "pass",
        "mods": {
          "heal": 18
        },
        "decide": "procedural",
        "text": "按医嘱申请休养，把原件与未完工作交主管安排接手，按程序办理请假"
      },
      {
        "tier": "good",
        "mods": {
          "heal": -6
        },
        "decide": "tradeoff",
        "text": "只交接最急事项并减少其余工作，及时就医；余项交接较慢，接受完成延后"
      },
      {
        "tier": "poor",
        "mods": {
          "heal": -10,
          "noViolation": true
        },
        "decide": "improper",
        "text": "隐去医嘱，继续超负荷工作且不安排交接"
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
    "lvMax": 9
  },
  {
    "id": "crisis.M3.b",
    "line": "crisis",
    "ownerLine": "health",
    "ownerScope": "personal",
    "affair": "executive",
    "phase": 3,
    "roles": [
      "M",
      "P"
    ],
    "size": 2,
    "cluster": "office_affairs",
    "source": "incident",
    "urgency": 2,
    "priority": 1,
    "decay": 0,
    "flags": {
      "frontline": false
    },
    "slots": {
      "days": {
        "kind": "days"
      }
    },
    "title": "体检报告建议休养，班子要安排临时代管",
    "body": "本人收到建议休养的体检报告，已授权工作尚有未交接事项。请假与临时代管依本机关规定办理。。\n核验依据：医嘱、工作清单与交接凭证。\n本题只涉及本人交往或本机关内部履责。不得用私人请托改变有权机关的业务决定。",
    "opts": [
      {
        "tier": "great",
        "text": "召集班子明确临时代管、签批边界和重大事项报送人，书面交接后按医嘱休假复诊",
        "mods": {
          "heal": 18,
          "noViolation": true
        },
        "decide": "accomplish"
      },
      {
        "tier": "pass",
        "mods": {
          "heal": 18
        },
        "decide": "procedural",
        "text": "按医嘱申请休养，把原件与未完工作交主管安排接手，按程序办理请假"
      },
      {
        "tier": "good",
        "mods": {
          "heal": -6
        },
        "decide": "tradeoff",
        "text": "只交接最急事项并减少其余工作，及时就医；余项交接较慢，接受完成延后"
      },
      {
        "tier": "poor",
        "mods": {
          "heal": -10,
          "noViolation": true
        },
        "decide": "improper",
        "text": "隐去医嘱，继续超负荷工作且不安排交接"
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
    "lvMax": 13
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
    "body": "本级预算编制把预测收入当成可用财力，必要支出缺口没有单列。\n核验依据：收入实绩、支出责任与预算编制依据。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清真实财力和必要支出，拟具合法草案报审"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留收入实绩、支出责任与预算编制依据及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "财政草案附有支出缺口和分期意见，政府需履行本级集体研究与提请审查程序。\n核验依据：财政草案、预算规则与部门意见。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "集体研究真实缺口和合法安排，依法提请民大审查"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留财政草案、预算规则与部门意见及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "预算材料列有争议支出，民大常委会的审查与表决不能由主持人个人替代。\n核验依据：预算草案、审查意见与议事规则。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "组织依法审查，完整保留不同意见并按规则表决"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留预算草案、审查意见与议事规则及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "本级决算材料与实际支付记录不一致，有一部分没有合法用途证明。\n核验依据：决算、支付流水与用途凭证。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实资金去向，依法形成审计意见并跟踪整改"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留决算、支付流水与用途凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "项目单位已开展超出合法前期范围的施工，仍要求用备案代替应履行的审批。\n核验依据：项目性质、批准范围与施工记录。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "区分合法前期和未经批准实施，拟具按原权限纠正意见"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留项目性质、批准范围与施工记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "项目追加申请包含未获批准变更，合法预算指标也未落实。\n核验依据：概算批复、变更签证与预算指标。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清真实义务和已批范围，按各自权限办理调整建议"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留概算批复、变更签证与预算指标及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "项目工期紧迫，资金、用地和环境条件分别由不同有权机关审查。\n核验依据：专业意见、资金依据与实施排期。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "协调合法条件和时序，各专业机关依法决定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留专业意见、资金依据与实施排期及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "投资预算材料缺少真实资金与批准依据，经办环节需形成审查建议。\n核验依据：预算申请、投资批准与资金证明。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "逐项核实并拟具审查意见，提交有权审议环节"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留预算申请、投资批准与资金证明及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "本机关依法管辖的案件中，口供和客观记录时点不同，破案考核不能替代证据。\n核验依据：管辖依据、同步记录与证据目录。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "固定原始证据，依法核实差异并履行相应侦查程序",
        "advance": false
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "advance": false
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留管辖依据、同步记录与证据目录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "advance": false
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "移送卷宗存在来源与时点疑点，批捕和起诉各按法定条件审查。\n核验依据：移送材料、取证记录与法定条件。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核实证据和程序，符合与不符合条件的分别处理",
        "advance": false
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成",
        "advance": false
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留移送材料、取证记录与法定条件及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成",
        "advance": false
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "依法管辖的案件存在关键证据争议，庭审、合议与审委会权限须区分。\n核验依据：庭审记录、证据审查与议事权限。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法审查争议，按法定审判和议事程序形成结论"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留庭审记录、证据审查与议事权限及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "生效裁判的履行记录不完整，实际可执行财产与申报不一致。\n核验依据：生效文书、财产查控与履行记录。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核实执行条件并推进有依据的执行，保留救济程序"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留生效文书、财产查控与履行记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "线索涉及公共利益损害，尚不能仅凭立案数量任务确认符合条件。\n核验依据：线索原件、管辖依据与损害证明。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实公共利益与管辖，拟具依法调查和诉前程序建议"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留线索原件、管辖依据与损害证明及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "收到有权检察机关的诉前文书，原回复只有部署记录，环境效果未核验。\n核验依据：诉前文书、监测记录与整改职责。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核实并履行本机关职责，回复真实效果和未完成项"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留诉前文书、监测记录与整改职责及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "诉前程序届期后仍有损害证据，起诉条件和管辖尚须依法复核。\n核验依据：诉前程序、损害证据与管辖依据。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核清整改与起诉条件，按有权程序审查"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留诉前程序、损害证据与管辖依据及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "生效裁判规定的修复义务只有施工记录，没有持续效果证明。\n核验依据：裁判义务、履行记录与监测结果。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核验履行与效果，未达条件的继续执行"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留裁判义务、履行记录与监测结果及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "本机关依法管辖的职务违法犯罪调查拟申请有关措施，证据和审批条件尚有缺口。\n核验依据：管辖依据、证据与措施审批条件。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核实条件并提交有权环节审批"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留管辖依据、证据与措施审批条件及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "移送案件部分资金凭证与调查结论不一致，起诉期限不能代替证据审查。\n核验依据：移送卷宗、资金凭证与取证程序。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清证据差异，依法处理补充调查和起诉条件"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留移送卷宗、资金凭证与取证程序及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "依法管辖的案件收到大量要求重判的意见，量刑仍须依据事实证据和法律。\n核验依据：庭审证据、量刑依据与审判程序。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法审查事实和量刑，按法定审判程序决定"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留庭审证据、量刑依据与审判程序及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "本级政府收到整改建议，有关责任单位只提交转发记录，制度缺口尚在。\n核验依据：整改建议、责任分工与实施凭证。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "协调本级主责单位实际整改，核实效果并依法反馈"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留整改建议、责任分工与实施凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "送审规范性文件可能超出制定权限，经办人员需提出审查意见。\n核验依据：制定权限、正式文本与审查规则。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实冲突并拟具意见，提交有权审查环节"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留制定权限、正式文本与审查规则及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "两份材料对同一期间和用途分别报支出，真实付款尚需核实。\n核验依据：合同、支付流水与期间明细。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清是否重复，依法形成审计与整改意见"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留合同、支付流水与期间明细及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "拟发建议包含直接指定专业审批结果的条款，超出监督建议边界。\n核验依据：监督事实、法定职责与建议草案。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "拟具纠正履职缺口的建议，业务结论交主责机关依法办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留监督事实、法定职责与建议草案及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "多机关已对有关公共利益问题履职，损害与诉前程序是否满足起诉条件仍待核。\n核验依据：损害证据、履职记录与诉前程序。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法核实本机关管辖及起诉条件，各机关监督互不代替"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留损害证据、履职记录与诉前程序及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "同一问题多次反馈，登记记录完整，实际转办和答复仍有缺口。\n核验依据：受理编号、转办记录与答复凭证。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清重复原因，按职责转办并跟踪真实答复"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留受理编号、转办记录与答复凭证及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "主责机关与协作方互指对方承办，原反馈仍没有实际处理结果。\n核验依据：职责清单、转办函与各方回复。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实承办责任，依法商请主责方办理并反馈实际结果"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留职责清单、转办函与各方回复及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "原报表显示办结，抽查反馈仍未获得有效答复。\n核验依据：办结记录、回访与实际结果。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实真实结果，未解决的重新列入跟踪"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留办结记录、回访与实际结果及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {},
        "decide": "improper",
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
    }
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
    "body": "本级政府研究重复诉求中的制度和资源障碍，个案不能由会议预定结论。\n核验依据：共性问题、专业意见与资源依据。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "协调职责和合法支持路径，具体办理仍由有权机关负责"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留共性问题、专业意见与资源依据及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "拟任人选考察材料中存在尚未解释的记录，经办人需如实核验。\n核验依据：考察原件、任用条件与核验记录。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清疑点并完整拟报考察意见，决定交有权组织"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留考察原件、任用条件与核验记录及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "本级委员会按干部管理权限研究任用事项，资格与程序异议仍未查清。\n核验依据：考察意见、干部权限与议事规则。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核实异议并按集体议事程序研究，未核内容如实记录"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留考察意见、干部权限与议事规则及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "相关同系统机关就依法办理的衔接提出不同意见，协调不能预定侦诉审实体结论。\n核验依据：管辖、法定程序与协作意见。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "核清程序和保障争点，各办案机关按法定职责独立办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留管辖、法定程序与协作意见及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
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
    "body": "本级政府拟推进重大方案，预算、专业许可和民大审查要求尚未全部完成。\n核验依据：重大决策依据、预算与专业意见。\n本轮由本机关依本级职责与法定管辖办理；协作商请同级有权机关，重大决定各履行相应程序。",
    "opts": [
      {
        "tier": "great",
        "mods": {},
        "decide": "accomplish",
        "text": "依法履行本级集体研究和应提请审查程序，专业许可另行办理"
      },
      {
        "tier": "good",
        "mods": {},
        "decide": "tradeoff",
        "text": "先核实凭证完整的部分并按原权限办理，余项单列期限，接受完整结果较晚形成"
      },
      {
        "tier": "pass",
        "mods": {},
        "decide": "procedural",
        "text": "保留重大决策依据、预算与专业意见及未核问题，按有权程序申请复核；继续保持必要工作衔接，不将待核事项写成完成"
      },
      {
        "tier": "poor",
        "mods": {
          "overreach": true
        },
        "decide": "improper",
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
    }
  }
]);
})(typeof window !== 'undefined' ? window.ST.content : global.ST.content);
