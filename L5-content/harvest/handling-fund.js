/* ============================================================================
 * L5-content/harvest/handling-fund.js —— 承办核验·资金语料包（第二波收割产物）
 * 由 _dev/harvest-events.js 从活跃目录原样收割：正文/选项文案不动，
 * 档位标签（tier/decide）剥除，改声明动作 act；运行时由 event-catalog.js 按位派生。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};
  ST.content.harvest["handling-fund"] =
[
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
  "title": "企业提出土地、电价和宿舍配套条件",
  "body": "{org}提出土地、电价与宿舍三项条件，合计影响{amount}的建设和运营投入。现有政策和预算能支持多少还需核实，三项安排分别由对应机关决定。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "逐项核实用地、电价和宿舍条件，形成合法招商建议；各项承诺由相应有权环节审定"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "保留现有政策允许的公共服务，建议宿舍由企业依法自建，接受招商吸引力下降"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "将三项成本与政策权限缺口送有权环节审核，未具备条件的保留待核"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "明知超出政策和预算仍以本部门名义承诺全部配套并要求立即实施"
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
    "act": "verify",
    "mods": {},
    "text": "拟核实账户变更后整笔依法支付：先把这笔冻结，让{dept}补齐账户变更证明和银行回单，核过新账户再整笔付，不拆笔不留尾，报主管审定"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "拟分批支付独立合法款项：账户证明齐的其他支付正常办，本笔待新账户核验，接受本月款项不同步，报主管审定"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "拟暂缓本笔支付报账户审核：附合同与开户差异，待财政负责人确认收款主体，报主管审定"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "向未确认账户直接付款：不核合同收款人与账户身份就支付工程款"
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
    "act": "verify",
    "mods": {},
    "text": "拟核三保缺口并提出调度方案：把保工资的缺口算成一笔明白账，连同{dept}的用款计划一起报给分管，报主管审定"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "拟建议先保工资分期一般用款：按真实余额与用途规则安排，其他非刚性需求延后，接受部门任务调整，报主管审定"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "拟提交两类用款轻重请示：报工资缺口与{dept}计划，待分管定合法次序，报主管审定"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "跳过指标拨给关系部门：把工资保障放后，手续和预算以后补"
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
    "act": "verify",
    "mods": {},
    "text": "核预算调整后依法支付：明确超支原因和合法资金来源，预算获批且指标落地再付，不以供应商催款代审核"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "分批支付有合法指标部分：在可独立核算且预算允许时先付合规金额，超出部分待调整，接受供应商分次回款"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "暂缓支出提交预算调整：如实报超预算事实，待有权机关批准后办理"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "虚写日期跳预算付款：未经指标批准先签支付，用未来日期对冲掩盖超支"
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
  "title": "建设资金不足，三种筹资方案待选",
  "body": "{project}缺少已落实资金，部门提出压减可调支出、申请债券或由平台垫资三条路径。压减会影响现有任务，债券有额度与用途限制，平台垫资涉及政府偿还安排。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对可调支出与债券额度，提出能落实资金的方案，说明受影响的任务"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先保障必要投入，其他工程分期，另申请符合用途的资金"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交预算、债券额度和平台方案，由会议审议，暂不承诺偿还"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "让平台先垫资建设，承诺政府偿还，不把这笔偿还列入债务安排"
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
    "act": "verify",
    "mods": {},
    "text": "按监管规则分开复工与旧欠款：启动资金和总包欠款分开处理：按节点拨启动款并设共管账户，欠款走司法和清算渠道，方案报市里备案"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "核合法小额启动款保障必要工程：按真实节点与允许用途拨，其他欠款依法核查，接受全面复工延后"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交代建与监管资金方案会审：附旧债和可拨额度，待有权机关审定共管及付款"
   },
   {
    "act": "push",
    "mods": {},
    "text": "作无依据承诺结旧款换进场：先答应总包还钱换进场，把兑现责任留以后"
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
  "id": "gov.M6.relief_accounts",
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "phase": 6,
  "title": "救灾资金兑付核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：支出台账与实际收款凭证不一致，重复账户与待核批次没有单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算指标、资格机关名册、批次与实际收款凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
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
    "text": "核对资格机关名册、支付指标和收款凭证，核准合规支付后逐笔复盘",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "单列暂停重复账户，先付完全核实的批次，向其余申请人说明延期和复核期限",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将批次、重复账户和资格材料送财政支付主管复核，保留原申请名册",
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求按整表全额拨付，将账户差异挪到月底再处理，并报本期全额到账",
    "mods": {
     "consequence": {
      "kind": "accident",
      "loss": 420000,
      "deaths": 0,
      "injuries": 0,
      "description": "未核清重复账户便拨款，发生错付且部分无法追回，形成公共资金损失"
     }
    }
   }
  ],
  "line": "fin",
  "version": 4,
  "bandScenes": {
   "county": {
    "title": "救灾资金兑付核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：支出台账与实际收款凭证不一致，重复账户与待核批次没有单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算指标、资格机关名册、批次与实际收款凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实本机关支出和监督职责内的差异，资格由主责机关核定，实际支付按相应权限办理，没做完就继续处理",
     "先核实批次和凭证完整的部分，重复与待核部分保留复验期限；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算指标、资格机关名册、批次与实际收款凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "救灾资金兑付核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：支出台账与实际收款凭证不一致，重复账户与待核批次没有单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算指标、资格机关名册、批次与实际收款凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实本机关支出和监督职责内的差异，资格由主责机关核定，实际支付按相应权限办理，没做完就继续处理",
     "先核实批次和凭证完整的部分，重复与待核部分保留复验期限；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算指标、资格机关名册、批次与实际收款凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级救灾补助落实复核：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：支出台账与实际收款凭证不一致，重复账户与待核批次没有单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算指标、资格机关名册、批次与实际收款凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实本机关支出和监督职责内的差异，资格由主责机关核定，实际支付按相应权限办理，没做完就继续处理",
     "先核实批次和凭证完整的部分，重复与待核部分保留复验期限；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算指标、资格机关名册、批次与实际收款凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央救灾补助资金绩效复核：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：支出台账与实际收款凭证不一致，重复账户与待核批次没有单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算指标、资格机关名册、批次与实际收款凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实本机关支出和监督职责内的差异，资格由主责机关核定，实际支付按相应权限办理，没做完就继续处理",
     "先核实批次和凭证完整的部分，重复与待核部分保留复验期限；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算指标、资格机关名册、批次与实际收款凭证",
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
  "ownerLine": "fin",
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
  "id": "fin.C4.y",
  "source": "own",
  "cluster": "livelihood",
  "title": "基层运转保障要跨月接续，已到资金与缺口得分清",
  "body": "基层报来未来三个月的法定运转支出。已下达预算和已到账资金能够保障近期必要任务，后两个月仍有待核缺口。新增开支可以暂缓，法定保障不能虚报落实。",
  "opts": [
   {
    "act": "verify",
    "text": "核清法定保障与到账资金，按合法预算形成三个月衔接安排，逐月对账，缺口如实报请协调",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保本月必要支出，后两个月按到账条件分期安排，列明未落实资金与协调期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交法定支出、预算和资金差异报请核定，未到资金不写成已经落实",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "挪用其他专项并虚报保障到位，把未到账资金列为可用，要求基层先垫支",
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
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "finnew.C4.meal",
  "source": "people",
  "cluster": "livelihood",
  "title": "助餐项目的补助结算没有找到实际收到款的凭证",
  "body": "服务方说按月垫付；申请凭证写了已付款，承担服务的机构账户上没收到。",
  "opts": [
   {
    "act": "verify",
    "text": "核对预算指标、合规单据与银行记录，按规定办理并向服务单位反馈进度",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办单据与账户均验证的账，其他逐项确认，接受部分结算推迟",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记到账差异，报请支付主管核验收款方，不替代财务审批",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把申请表上的已付勾选当到账，销掉待付金额",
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
  "id": "finnew.C4.refund",
  "source": "people",
  "cluster": "livelihood",
  "title": "小供应商反映政府采购履约保证金超期未退",
  "body": "采购单位回执称已发起退款，供应商举证银行账号从未变更。",
  "opts": [
   {
    "act": "verify",
    "text": "对照履约验收、退还条件和资金到账，督促责任方依法退还并书面反馈",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核无争议款项，尚欠凭证的部分按约定补核，说明时限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留采购单位回执和银行记录，提请有权机关确认退款责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让采购单位把发起截图写成到账凭证，按退还完毕关件",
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
  "id": "finnew.C4.rent",
  "source": "people",
  "cluster": "livelihood",
  "title": "受助家庭称财政补贴金额比公示少一笔",
  "body": "申请已按原标准核过，支付明细把调整前后的标准放在同一张表。",
  "opts": [
   {
    "act": "verify",
    "text": "与主管部门核对资格、适用期间和拨付记录，形成差额核验及更正清单",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核按期到期的补贴，争议标准单独复核并告知",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记政策期间和付讫差异，送有权单位核定标准",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "以统一说明掩盖欠付，要求申请人不再查询",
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
  "id": "finnew.C4.grant",
  "source": "people",
  "cluster": "livelihood",
  "title": "受补助学生收到学校通知，到账日期却一直没变",
  "body": "学校审批在前，资金申报有一批重传；名单中若干账号仍处于待校验状态。",
  "opts": [
   {
    "act": "verify",
    "text": "核对批次、账户和预算执行进度，列清已付未付并落实合规支付",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先付凭证齐全者，账号待核人员保留原资格并反馈期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "冻结争议批次，提请主管确认资金指标和账户校验要求",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把待校验账号标记支付完成，要求学校先垫",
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
  "id": "finnew.C4.forecast",
  "source": "cross",
  "cluster": "livelihood",
  "title": "两项惠民业务共用一笔配套预算",
  "body": "两个主管部门各提交了全额需求，支付时点与业务覆盖部分重合。",
  "opts": [
   {
    "act": "verify",
    "text": "会签对象、政策权限和支出测算，剔除重复后按法定程序调整指标",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障刚性到期支出，未决项目分期排入调整计划",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "列清重复对象和已承诺金额，请有权机关明确定稿",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "同一笔指标同时给两部门承诺，等支出时再压一边",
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
  "id": "finnew.C4.deadline",
  "source": "own",
  "cluster": "livelihood",
  "title": "两个结算批次在年底共用一个可用额度",
  "body": "第二批拨款计划尚未根据第一批实际支出更新，单位催按原全额确认。",
  "opts": [
   {
    "act": "verify",
    "text": "复核两批付款资格和实际占用，按真实可用指标编支付清单并对账",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先支付已经到期且依据齐全部分，其他调剂计划按权限另报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存预算余额和两批申请，提请财政负责人重新确认指标",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "先给两批都出具额度确认，把未实际落实部分拖到关账再处理",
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
  "id": "govofficef.C4.g",
  "source": "own",
  "cluster": "office_affairs",
  "title": "采购合同的两项节能指标没有验收证据",
  "body": "设备已经部署，供应商希望连同尚未测得的节电费用一次付清。",
  "opts": [
   {
    "act": "verify",
    "text": "核对采购合同和设备记录，按实际达标情况办理验收与支付",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "支付可独立验收的部分，缺证部分约定复测时间",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记载实测缺口，请采购管理方复核付款条件",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "照投标承诺填写实测结果，办理一次性支付",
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
  ]
 },
 {
  "id": "govofficef.C4.i",
  "source": "own",
  "cluster": "office_affairs",
  "title": "同一项督办任务有三个办结日期",
  "body": "承办单位按文件印发、经费到账和现场交付分别报了三个时间。",
  "opts": [
   {
    "act": "verify",
    "text": "按公开承诺和实际交付逐项核验，分别标记各节点状态",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公布已经落实的部分，交付尚未完成的明确核验期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "收齐三套凭证请主管核定办结口径，保留在办状态",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "取三日期中最早一项作为完成时间并撤销后续核验",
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "waterf.C4.f",
  "source": "own",
  "cluster": "agri_water",
  "title": "老堤的渗水位置变了，维修范围得重画",
  "body": "以往只维修上游护坡，这次检查在下游背水面发现集中湿斑，工期与经费都有限。",
  "opts": [
   {
    "act": "verify",
    "text": "比对渗水点和历史断面，核查堤身险情后调整优先加固段",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对风险最高区段布设监测并维护，延后外观修整",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将险情照片、监测间隔和未核数据报请专业研判",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "继续沿用老方案，把新增湿斑从巡检附件删除",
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
  "id": "dataf.C4.d",
  "source": "people",
  "cluster": "statistics",
  "title": "同一企业每月收到两家单位的同类调查",
  "body": "企业说两张表表头不同，但都在填职工人数和实际工资。两边都要求本周答复。",
  "opts": [
   {
    "act": "verify",
    "text": "比对法定调查目录和填报口径，协调允许复用的字段并告知企业",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先合并重复频次最高的字段，统计周期特殊部分暂保留",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记重复填报和部门职责，请负责调查审批的单位核对",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "直接用旧表复制所有本月字段，再回复企业已撤销调查",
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
  "id": "dataf.C4.i",
  "source": "own",
  "cluster": "statistics",
  "title": "共享授权结束后，三个服务账号还在调接口",
  "body": "其中两家说服务未迁移完毕，业务方也无法解释第三家的调用情况。",
  "opts": [
   {
    "act": "verify",
    "text": "核对授权、调用清单及迁移时间，撤除过期权限并安排合法续接",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先关闭来历不明的账号，其余按最小权限短期重审",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留日志并告知业务方授权到期，申请主管重新核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把三家账号移到公共权限组，避免出现调用失败",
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
  "id": "fsrf.C4.a",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "两家国企报送的同一处仓库都写在自己账上",
  "body": "旧交割单未写清权属转移时点，两家企业拟把仓库同时列入年度资产申报。",
  "opts": [
   {
    "act": "verify",
    "text": "调交割凭证和权属登记，划清资产责任并督促两边同期更正",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对争议仓库单列并暂停处置，明确联合盘点期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留两份账与交割材料，申请出资人核定权属",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "双边继续列账，用内部抵消的表述掩盖重复资产",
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
  "id": "fsrf.C4.b",
  "source": "bureau",
  "cluster": "commerce_soe",
  "title": "国资底账漏掉了几处在租资产",
  "body": "企业只报自用物业，长期出租部分也由其经营管理。监督统计即将封表。",
  "opts": [
   {
    "act": "verify",
    "text": "匹配产权、合同及租金台账，核清基本状态和收益后更正",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补有权证的物业，抵押及争议状态单附说明并限定补核期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录少报范围并报告复核，保留原始报送版本",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "只汇总已报资产，回复主管部门已完成全量盘点",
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
  "id": "fsrf.C4.c",
  "source": "people",
  "cluster": "commerce_soe",
  "title": "供暖国企重组后，用户担心旧押金无人承接",
  "body": "吸收合并材料只列资产和债务总额，服务合同的履约移交没有单列。",
  "opts": [
   {
    "act": "verify",
    "text": "核对用户合同及未退押金，与企业确认承继责任并要求公示",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先锁定可核用户款项和应急联络，复杂争议另附办理时间",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存两家企业回复与群众诉求，请出资人审查重组附件",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "按合并时点一律冲掉旧押金，从新公司用户档案删去原编号",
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
  "id": "fsrf.C4.e",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "企业负责人任期考核只报了到账利润",
  "body": "年报夹有一次性土地资产处置所得，核心服务中断和维护积欠未入考核表。",
  "opts": [
   {
    "act": "verify",
    "text": "区分经营收益和一次性事项，核验服务表现并按规则提交考核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先形成已核指标和减项清单，待维护成本复核后定档",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "标注经审和未经审事项，报请出资人补核考核口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把未经核实的一次性处置写进经常性盈利，按满额结算奖励",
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
  "id": "fsrf.C4.j",
  "source": "bureau",
  "cluster": "commerce_soe",
  "title": "企业改革方案将两处服务站合并",
  "body": "节约预算有账可查，但服务距离变长，合同约定的覆盖时间可能达不到。",
  "opts": [
   {
    "act": "verify",
    "text": "将节约额与服务距离一起测算，保留必要站点与验证计划",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先试并低频站点，先行保留远端服务时间并按月核对",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "把服务达标疑点报请出资人核定，未核前不改变服务",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "只上报节约金额，把新增服务空白从附件删掉",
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
  "id": "fsrf.C4.k",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "国企子公司连续三年不分红，分配方案没有债务说明",
  "body": "企业提出用全部利润扩建，董事会材料没有说明已承诺项目和到期负债。",
  "opts": [
   {
    "act": "verify",
    "text": "复核现金流、章程和获批投资，按出资人程序核定分配方案",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "暂按无争议可分配部分提出方案，展期事项待财务复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存董事会报告和账面数据，报请出资人核实投向",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把未批准项目一律记为在建，免除应履行的收益申报",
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
  "id": "fsrf.C4.l",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "国企收购完成后，评估报告还在用旧产能",
  "body": "交割清单已经核签，账面的产能利用率仍包含去年停运的生产线。",
  "opts": [
   {
    "act": "verify",
    "text": "按评估基准和生产记录核查重大变化，依法复核估值与合同责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先落实无争议的交割保障，争议价款按约定留置",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留盘点与评估差异，提请出资人按权限复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让生产方补写一张运行证明，继续按旧产能确认溢价",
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
  "id": "fsrf.C4.m",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "同类设备从三家国企进了同一个维修框架",
  "body": "价格能降，但三家企业各自承担的采购责任和保修记录没有拆分。",
  "opts": [
   {
    "act": "verify",
    "text": "核对采购授权和合同标的，约定分账、质量责任及退出条件",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先共享非采购的检修资源，合同采购继续按原授权执行",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录责任分界与履约疑点，请出资人核对联合采购条件",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "先用一家企业名义统一下单，再把价款平均分给三家",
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
  "id": "fsrf.C4.n",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "企业从股权退出后仍替原参股公司承担运维",
  "body": "交接协议只写了交割日，原合同的值守、备件和赔偿责任没人负责。",
  "opts": [
   {
    "act": "verify",
    "text": "核对章程、合同期限与交割条款，依法明确各方后续责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障必要值守，争议费用单列并限定过渡期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "留存支出和交割凭证，报请出资人审定责任划分",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把大额备件算成已退出公司的临时借用，账外继续供给",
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
  "id": "fsrf.C4.o",
  "source": "cross",
  "cluster": "commerce_soe",
  "title": "{place}拟把国企管护的停车场移交街道",
  "body": "服务设施可以移交，公共资产和企业在建支出的处理规则不同。",
  "opts": [
   {
    "act": "verify",
    "text": "协调街道、财政和企业分别确认证照、运维责任及处置授权",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先签短期管护协议，资产仍按现有权属登记并分别核对",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将未明产权和服务中断风险报送会商，保留在管状态",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "按公共设施一并划出，要求企业自行冲销全部账面价值",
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
  "id": "fsrf.C4.p",
  "source": "people",
  "cluster": "commerce_soe",
  "title": "企业撤掉{place}的服务网点，统一电话也无法办销户",
  "body": "大多数业务迁到线上，但旧合同须提交纸质凭证，用户来回跑了几趟。",
  "opts": [
   {
    "act": "verify",
    "text": "核查服务承诺和在办件，督促企业设置代收或上门核验并回访",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先启用限期流动服务和集中代办，长效网点方案另审",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录具体在办件，请服务主管与企业确认弥补安排",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把网上咨询回访写成销户完成，停止接收纸质凭证",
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
  "id": "fsrf.C4.r",
  "source": "people",
  "cluster": "commerce_soe",
  "title": "一批商户在国企出租的市场找不到合法收款方",
  "body": "旧运营方停收租金，新运营方的合同还没有到生效日，现场已收到催缴通知。",
  "opts": [
   {
    "act": "verify",
    "text": "督促经营企业明确交割时点和收款账户，向商户逐户说明并留凭",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先暂缓争议期催缴，保留临时服务，待账款核明后统一通知",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记双重催缴与未生效合同，提请明确运营和收款责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让新运营方按口头约定提前收费，月底再补签合同",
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
  "id": "officenew.C4.drills",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "保密检查抽到离岗账号仍能打开传阅件",
  "body": "交接清单签过字，系统导出的权限名单却没有标离岗时间。",
  "opts": [
   {
    "act": "verify",
    "text": "逐一核对在岗与文电权限，清除过期授权并核查调阅记录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先停用离岗和无法核对的授权，其余按影响范围分批复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保全访问记录，向保密主管报告授权差异待处置",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用在岗人员的姓名改写离岗账号，维持原访问权限",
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
  "id": "officenew.C4.retain",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "两个部门说同一套历史征收档案都归对方保管",
  "body": "旧机构已撤销；一个部门收到了台账，另一个部门只接收了库房钥匙。",
  "opts": [
   {
    "act": "verify",
    "text": "协调查清移交链条，确认全宗保管人、查阅入口和遗失调查分工",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先登记并封存已找到的卷盒，其他部分按借阅记录补追",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交原移交协议和空缺清单，报档案主管明确接收责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把台账接收当作实物交割，让两个单位各自签已交清",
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
  "id": "policynew.C4.registry",
  "source": "own",
  "cluster": "office_affairs",
  "title": "走访样本里没有一户未申请服务的家庭",
  "body": "调研目标是查群众不申请的原因，现有名单全来自已获服务台账。",
  "opts": [
   {
    "act": "verify",
    "text": "从常住名单补找未申请样本，分组访查并报告漏访情况",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "用已获服务者结果先写流程短板，原因部分延期补访",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "暂停形成原因判断，记录抽样偏差并报请修订样本",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把已经享受服务者的回答写成未申请家庭的意见",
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
  "id": "partyleadnew.C4.agenda",
  "source": "own",
  "cluster": "office_affairs",
  "title": "会中临时增加一项尚未征询部门意见的议题",
  "body": "原定议程只讨论流程；新增方案已涉及资金和实施范围。",
  "opts": [
   {
    "act": "verify",
    "text": "确认哪些事项可讨论，要求补充分歧和法定依据，完整议题另按程序审议",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究不牵涉资源的原则，重大变更延后一轮，接受启动推迟",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录新增议题和材料缺口，送办公室核定后续议程",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "当作原议题补充口头通过，不发材料也不记录不同意见",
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
  "id": "partyleadnew.C4.public",
  "source": "people",
  "cluster": "office_affairs",
  "title": "基层群众对志愿服务台账的服务时间有异议",
  "body": "台账显示双休日两天都开放，受访家庭只在其中一天见过值班人。",
  "opts": [
   {
    "act": "verify",
    "text": "督促负责机关核准排班和签到，调整服务时段并公开后续核验结果",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复缺岗严重时段，其他站点分期复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将意见与排班记录移交负责机关核定，不先宣称已达标",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求群众签回访满意，按原台账报服务无缺口",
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
  "id": "dutypersonnelnew.C4.records",
  "source": "own",
  "cluster": "office_affairs",
  "title": "档案中的任职起算月比报到月早一个月",
  "body": "任命决定、实际到岗回执和工资手续三个日期各不相同。",
  "opts": [
   {
    "act": "verify",
    "text": "分别核对文件生效、履职及待遇起算依据，按程序更正个人记录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先固定能核的任命和报到日，待遇月份待薪资凭证齐全再定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存原档和差异证明，向有权人事机关请示起算口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "挑较早的日子覆盖三项，帮其提早达到年限",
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
  "id": "dutypersonnelnew.C4.leave",
  "source": "own",
  "cluster": "office_affairs",
  "title": "一个长期病假期满但返岗证明未入个人档案",
  "body": "同事说已经正常上班，工资和排班仍按暂离管理走。",
  "opts": [
   {
    "act": "verify",
    "text": "核对医生意见、正式返岗手续及排班，按日同步更新待遇与权限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排适宜工作并复核过渡期记录，正式调整待遇待凭证齐",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记返岗与病假记录差异，报人事负责人决定权限恢复",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用口头到岗代替书面凭证，倒填返岗日期",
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
  "id": "dutyofficenew.C4.seal",
  "source": "own",
  "cluster": "office_affairs",
  "title": "印章台账的申请单位和正文签发人不一致",
  "body": "业务处提交的是修改后的文稿，签发流程留的是修改前的一版。",
  "opts": [
   {
    "act": "verify",
    "text": "核对定稿和对应签发人，办理有权签批版本并记录撤回旧稿",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理同批已验证的件，改稿退回另核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存两版材料，报机关办公室负责人确定用印依据",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "库里找一张旧授权截图，先盖再补日期",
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
  "id": "dutyofficenew.C4.invoices",
  "source": "own",
  "cluster": "office_affairs",
  "title": "办公用品的收货数量比结算单少一箱",
  "body": "仓库签收的是整单，独立分拣记录显示少一箱，供应商催结。",
  "opts": [
   {
    "act": "verify",
    "text": "对照交货、库存与合同，完成数量复点后据实报结算",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先审核已确认交付部分，剩余留待供应商补发或核减",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "附原始单据和缺货记录报采购负责人核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用另一笔订单的存货填本单缺口并支付全额",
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
  "id": "dutyofficenew.C4.tracking",
  "source": "own",
  "cluster": "office_affairs",
  "title": "机关催办台账把待会签写成了完成",
  "body": "承办科室提交了申请，最后一个会签环节还在审查附件。",
  "opts": [
   {
    "act": "verify",
    "text": "校核实际流转和期限，恢复待签状态并安排对下一环的到期提醒",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办不依赖该签批的部分，争议附件另核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留原回执与流转状态，请主管确认延期或补办",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "以收文时间当办结日，删去后续待签任务",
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
  "id": "dutyofficenew.C4.sharing",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "同楼办公的两个单位都说设备维护合同不归自己",
  "body": "共享打印设备停机多日，采购一方只买设备，使用一方没接到服务条款。",
  "opts": [
   {
    "act": "verify",
    "text": "核对合同和资产交接清单，确认维修责任、经费和恢复时限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先共享一台可用设备，故障机的长期责任另行会签",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存双方合同和使用记录，请资产管理负责人确定主办",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让承办人员私下购买配件，用另一批采购报销",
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
  "id": "mcanew.C4.donors",
  "source": "own",
  "cluster": "livelihood",
  "title": "慈善项目公开账把已承诺的物资写成已签收",
  "body": "募集机构提供了捐赠协议，接收方的入库单只涵盖一部分。",
  "opts": [
   {
    "act": "verify",
    "text": "核对捐赠协议、交付与实际入库，督促更新披露并说明未到账安排",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公布确认入库的物资，未交付单列预计时间和核验方式",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "固定两份凭证和披露时间，请有权机构核定结项条件",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用捐赠协议替代接收证明，公开称物资已全部发放",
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
  "id": "mcanew.C4.certificate",
  "source": "own",
  "cluster": "livelihood",
  "title": "两地持证康复服务清单都显示本期承担同一对象",
  "body": "移动后户籍资料没有同步，原服务记录仍被计入补贴两次。",
  "opts": [
   {
    "act": "verify",
    "text": "分别核对身份、居住、服务发生和发放月份，确认承接及独立支付记录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先给正在服务的机构核实本期资格，历史重复款专项复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录两套清单与申请凭证，报请核定服务与补贴承接日期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把服务次数字段调整为两地共享，继续发两份相同补贴",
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
  "id": "govnew.C4.shuttle",
  "source": "people",
  "cluster": "livelihood",
  "title": "两地共同出资的通勤车取消了末班",
  "body": "两个地区都认为补贴该由对方续付。夜班居民说最后一班是唯一能接上的交通。",
  "opts": [
   {
    "act": "verify",
    "text": "统筹两地主管单位核清协议、客流和费用，形成共担方案并回访末班实际恢复情况",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "协调试保夜班高需求的两天，余日安排替代，接受服务暂不全覆盖",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存乘车与投诉记录，请主管单位会商重定责任和时间",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让部门只改线路公示，答复居民末班已经恢复",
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
  "id": "govnew.C4.contracts",
  "source": "own",
  "cluster": "office_affairs",
  "title": "政府合并采购前，各部门写出了不同交付标准",
  "body": "设备可以共用，维护功能却与三个服务单位的公开承诺不一致。",
  "opts": [
   {
    "act": "verify",
    "text": "核对各单位法定服务与合同标准，协调改成可独立验收的共同清单",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先采购已有共识的部分，需专门设备的单位后续单列",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "按原方案记录争点，提请有权机关会商采购方式",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "以最低交付标准覆盖全部单位，对外保留原服务承诺",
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
  "id": "agrinew.C4.leases",
  "source": "own",
  "cluster": "agri_water",
  "title": "集体经济账把耕地经营权流转和租仓库合报",
  "body": "村集体分别订了两份合同，验收和收款各有时点，收益将按统一比例分配。",
  "opts": [
   {
    "act": "verify",
    "text": "核实合同和收入性质，分别登记并核对应分配对象",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已经验收和回款的部分，剩余收益暂缓分配",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "送原合同和异议记录，请主管复核承包与集体财产界限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用仓库租赁补齐经营权收益缺额，维持原分配表",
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
  "id": "agrinew.C4.seed",
  "source": "own",
  "cluster": "agri_water",
  "title": "农机作业补助一块地上出现两批工时",
  "body": "两个服务组织各上传同一地点的作业记录，其中一方更换过机器。",
  "opts": [
   {
    "act": "verify",
    "text": "按作业类别、轨迹及农户回执核对重复，依实际工作量形成认定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先审核可区分的作业片段，重叠时段单列复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存记录和申报日期，报请核定合规补贴口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把一批工时改到相邻田块，两个申报一并通过",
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
  "id": "auditnew.C4.school",
  "source": "people",
  "cluster": "office_affairs",
  "title": "家长举证助学资金公示与逐人收款不一致",
  "body": "学校调整过名单，审计已拿到底表，但收款回执没有分到各期。",
  "opts": [
   {
    "act": "verify",
    "text": "核对公示、审批、资金流水与收款，形成对实际受益的审计意见",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核无争议部分，其他以书面回函及现场复查佐证",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存家长材料，待有权机构核实权限与抽查范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用学校审批单替代实际到账证据，销掉异常",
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
  "id": "auditnew.C4.loan",
  "source": "people",
  "cluster": "office_affairs",
  "title": "老小区商户找到了改造款拨付清单，现场仍是断头",
  "body": "账面把一项拆成两段全部核销，竣工材料只有前段照片。",
  "opts": [
   {
    "act": "verify",
    "text": "核对合同、工程记录及支付，确认已完段和在建段的资金责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先查有足够独立证据的支付，剩余段安排复测后补报告",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记缺证范围和照片时点，向有权审计机关报告疑点",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把另一段的照片复制到附件，两段都报已完成",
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
  "id": "npcnew.C4.term",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "年度监督计划被要求补充预算执行跟踪",
  "body": "既定议程有一次专题询问，目前材料只覆盖年初预算，没有执行差异。",
  "opts": [
   {
    "act": "verify",
    "text": "核对执行事项与法定监督范围，加列可验证的询问项目和答复时限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先审重点民生项目的预算活动，其他列计划下一次跟踪",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记数据缺口，报有权机关决定延期或新增议程",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把原批复预算充作执行材料，照常完成年度跟踪",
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
  "id": "supervnew.C4.supervision",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "上级要求抽查处分决定送达，两个回执不是同一笔",
  "body": "一份签了家属，一份没有日期，单位已按较早的时间执行工资变化。",
  "opts": [
   {
    "act": "verify",
    "text": "逐人核对合法送达、决定生效和执行月份，更正已查明的差额",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理证据齐全的送达与待遇，存疑部分设复核期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记两版回执报有权部门核定，不提前认定生效日期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "按较早回执认定全部控制期已经开始",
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
  "id": "polaffnew.C4.aid",
  "source": "own",
  "cluster": "justice",
  "title": "政法救助会商把资格初审误写成资金承诺",
  "body": "各机关各自依法审查，宣传用汇总台账却已把未办案件列为已兑付。",
  "opts": [
   {
    "act": "verify",
    "text": "核对各机关的受理、审查、兑现口径，组织修正回执并督促期限内答复",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先告知已核案件的进度，资料不全的单列且不得宣称完成",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将两套工作状态送主管会商，个案仍由有权单位按程序审查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "统一把进入会商的申请当作已兑付，忽略尚未审批情况",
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
  "id": "devnew.C4.shopping",
  "source": "people",
  "cluster": "commerce_soe",
  "title": "消费者发现商场明示的优惠必须另买一项服务",
  "body": "商户说额外服务属于渠道规则，价签上没有写，现收到多笔具体结算凭证。",
  "opts": [
   {
    "act": "verify",
    "text": "核对价签、支付原件和活动规则，依法督促更正及处理既有争议",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先改已查明的折扣标示，其余商户分批抽查，保留投诉受理",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将票据、发布时间和商户解释提交有权市场监管环节",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让商场补贴一张说明，回复事发时已明示所有条件",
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
  "id": "taxnew.C4.notice",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "电子缴税回执记录和生效票据时间不一致",
  "body": "平台显示已推送，部分纳税人的账上没有收到申报确认。",
  "opts": [
   {
    "act": "verify",
    "text": "核验推送、签收及账务回执，区分未通知与未申报，并纠正提醒期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正临近到期纳税人的告知，其余按批次复查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记推送差异和影响范围，请主管核定有效告知时间",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将推送时间统一当作已确认，直接认定未及时申报",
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
  "id": "fin.F4.0.0",
  "title": "民生支出支付计划：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周就要答复，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民生支出支付计划：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周就要答复，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民生支出支付计划：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周就要答复，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级转移支付分配：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周就要答复，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央转移支付规则评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周就要答复，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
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
    "text": "分开可用财力和预测收入，依法编制保障与缺口安排",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 0,
   "kind": 0,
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
  "id": "fin.F4.0.1",
  "title": "民生支出支付计划：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。人手只够做一部分，你打算怎么安排？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民生支出支付计划：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。人手只够做一部分，你打算怎么安排？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，再安排剩下的工作",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民生支出支付计划：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。人手只够做一部分，你打算怎么安排？\n依据：预算批复、收入实绩与支出责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，再安排剩下的工作",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级转移支付分配：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。人手只够做一部分，你打算怎么安排？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，再安排剩下的工作",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央转移支付规则评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。人手只够做一部分，你打算怎么安排？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，再安排剩下的工作",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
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
    "text": "分开可用财力和预测收入，依法编制保障与缺口安排，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.0.2",
  "title": "民生支出支付计划：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。你准备怎么向对方说明情况？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "民生支出支付计划：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。你准备怎么向对方说明情况？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，回头问问是否真的解决",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "民生支出支付计划：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。你准备怎么向对方说明情况？\n依据：预算批复、收入实绩与支出责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，回头问问是否真的解决",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级转移支付分配：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。你准备怎么向对方说明情况？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，回头问问是否真的解决",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央转移支付规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。你准备怎么向对方说明情况？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，回头问问是否真的解决",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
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
    "text": "分开可用财力和预测收入，依法编制保障与缺口安排，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 0,
   "kind": 2,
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
  "id": "fin.F4.0.3",
  "title": "民生支出支付计划：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。工作卡在这里，等你拿主意。\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "民生支出支付计划：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。工作卡在这里，等你拿主意。\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，把双方分歧说清楚",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "民生支出支付计划：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。工作卡在这里，等你拿主意。\n依据：预算批复、收入实绩与支出责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，把双方分歧说清楚",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级转移支付分配：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。工作卡在这里，等你拿主意。\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，把双方分歧说清楚",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央转移支付规则评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。工作卡在这里，等你拿主意。\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，把双方分歧说清楚",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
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
    "text": "分开可用财力和预测收入，依法编制保障与缺口安排，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fin.F4.0.4",
  "title": "民生支出支付计划：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周还得说明情况，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "民生支出支付计划：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周还得说明情况，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，如实说明还没弄清的地方",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "民生支出支付计划：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周还得说明情况，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，如实说明还没弄清的地方",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级转移支付分配：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周还得说明情况，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，如实说明还没弄清的地方",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央转移支付规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。这周还得说明情况，你准备怎么办？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，如实说明还没弄清的地方",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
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
    "text": "分开可用财力和预测收入，依法编制保障与缺口安排，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "fin.F4.0.5",
  "title": "民生支出支付计划：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "民生支出支付计划：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算批复、收入实绩与支出责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，没做完就继续处理",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "民生支出支付计划：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算批复、收入实绩与支出责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，没做完就继续处理",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级转移支付分配：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，没做完就继续处理",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央转移支付规则评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：测算把暂估收入当作已可支配财力，刚性支出缺口未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：预算批复、收入实绩与支出责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开可用财力和预测收入，依法编制保障与缺口安排，没做完就继续处理",
     "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算批复、收入实绩与支出责任清单",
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
    "text": "分开可用财力和预测收入，依法编制保障与缺口安排，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已纳入预算的时间敏感支出；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.1.0",
  "title": "采购合同验收支付：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：以到货签收代替功能验收，采购方和使用方意见未对齐。这周就要答复，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "采购合同验收支付：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：以到货签收代替功能验收，采购方和使用方意见未对齐。这周就要答复，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "采购合同验收支付：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：以到货签收代替功能验收，采购方和使用方意见未对齐。这周就要答复，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政府采购监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：以到货签收代替功能验收，采购方和使用方意见未对齐。这周就要答复，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政府采购制度修订：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：以到货签收代替功能验收，采购方和使用方意见未对齐。这周就要答复，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合同指标、测试记录与验收签字",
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
    "text": "按合同核验独立功能和付款条件，未验部分不得写为合格",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 1,
   "kind": 0,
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
  "id": "fin.F4.1.1",
  "title": "采购合同验收支付：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。人手只够做一部分，你打算怎么安排？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "采购合同验收支付：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。人手只够做一部分，你打算怎么安排？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，再安排剩下的工作",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "采购合同验收支付：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。人手只够做一部分，你打算怎么安排？\n依据：合同指标、测试记录与验收签字。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，再安排剩下的工作",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政府采购监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。人手只够做一部分，你打算怎么安排？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，再安排剩下的工作",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政府采购制度修订：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。人手只够做一部分，你打算怎么安排？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，再安排剩下的工作",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合同指标、测试记录与验收签字",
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
    "text": "按合同核验独立功能和付款条件，未验部分不得写为合格，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.1.2",
  "title": "采购合同验收支付：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：以到货签收代替功能验收，采购方和使用方意见未对齐。你准备怎么向对方说明情况？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "采购合同验收支付：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：以到货签收代替功能验收，采购方和使用方意见未对齐。你准备怎么向对方说明情况？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，回头问问是否真的解决",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "采购合同验收支付：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：以到货签收代替功能验收，采购方和使用方意见未对齐。你准备怎么向对方说明情况？\n依据：合同指标、测试记录与验收签字。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，回头问问是否真的解决",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域政府采购监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：以到货签收代替功能验收，采购方和使用方意见未对齐。你准备怎么向对方说明情况？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，回头问问是否真的解决",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国政府采购制度修订：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：以到货签收代替功能验收，采购方和使用方意见未对齐。你准备怎么向对方说明情况？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，回头问问是否真的解决",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同指标、测试记录与验收签字",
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
    "text": "按合同核验独立功能和付款条件，未验部分不得写为合格，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 1,
   "kind": 2,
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
  "id": "fin.F4.1.3",
  "title": "采购合同验收支付：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：以到货签收代替功能验收，采购方和使用方意见未对齐。工作卡在这里，等你拿主意。\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "采购合同验收支付：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：以到货签收代替功能验收，采购方和使用方意见未对齐。工作卡在这里，等你拿主意。\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，把双方分歧说清楚",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "采购合同验收支付：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：以到货签收代替功能验收，采购方和使用方意见未对齐。工作卡在这里，等你拿主意。\n依据：合同指标、测试记录与验收签字。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，把双方分歧说清楚",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域政府采购监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：以到货签收代替功能验收，采购方和使用方意见未对齐。工作卡在这里，等你拿主意。\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，把双方分歧说清楚",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国政府采购制度修订：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：以到货签收代替功能验收，采购方和使用方意见未对齐。工作卡在这里，等你拿主意。\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，把双方分歧说清楚",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合同指标、测试记录与验收签字",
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
    "text": "按合同核验独立功能和付款条件，未验部分不得写为合格，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 1,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fin.F4.1.4",
  "title": "采购合同验收支付：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：以到货签收代替功能验收，采购方和使用方意见未对齐。这周还得说明情况，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "采购合同验收支付：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：以到货签收代替功能验收，采购方和使用方意见未对齐。这周还得说明情况，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，如实说明还没弄清的地方",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "采购合同验收支付：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：以到货签收代替功能验收，采购方和使用方意见未对齐。这周还得说明情况，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，如实说明还没弄清的地方",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域政府采购监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：以到货签收代替功能验收，采购方和使用方意见未对齐。这周还得说明情况，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，如实说明还没弄清的地方",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国政府采购制度修订：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：以到货签收代替功能验收，采购方和使用方意见未对齐。这周还得说明情况，你准备怎么办？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，如实说明还没弄清的地方",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合同指标、测试记录与验收签字",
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
    "text": "按合同核验独立功能和付款条件，未验部分不得写为合格，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "fin.F4.1.5",
  "title": "采购合同验收支付：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。有人建议先算完成、以后再补，你会怎么选？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "采购合同验收支付：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。有人建议先算完成、以后再补，你会怎么选？\n依据：合同指标、测试记录与验收签字。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，没做完就继续处理",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "采购合同验收支付：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。有人建议先算完成、以后再补，你会怎么选？\n依据：合同指标、测试记录与验收签字。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，没做完就继续处理",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域政府采购监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。有人建议先算完成、以后再补，你会怎么选？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，没做完就继续处理",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合同指标、测试记录与验收签字",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国政府采购制度修订：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：以到货签收代替功能验收，采购方和使用方意见未对齐。有人建议先算完成、以后再补，你会怎么选？\n依据：合同指标、测试记录与验收签字。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核验独立功能和付款条件，未验部分不得写为合格，没做完就继续处理",
     "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合同指标、测试记录与验收签字",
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
    "text": "按合同核验独立功能和付款条件，未验部分不得写为合格，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实可独立验收的设备；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.2.0",
  "title": "预算绩效目标复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：目标只写发放数量，实际服务效果没有可核指标。这周就要答复，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "预算绩效目标复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：目标只写发放数量，实际服务效果没有可核指标。这周就要答复，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "预算绩效目标复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：目标只写发放数量，实际服务效果没有可核指标。这周就要答复，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省专项资金绩效评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：目标只写发放数量，实际服务效果没有可核指标。这周就要答复，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央专项资金绩效标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：目标只写发放数量，实际服务效果没有可核指标。这周就要答复，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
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
    "text": "补充效果指标并核实结果，不把支出进度当成项目成效",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 2,
   "kind": 0,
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
  "id": "fin.F4.2.1",
  "title": "预算绩效目标复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：目标只写发放数量，实际服务效果没有可核指标。人手只够做一部分，你打算怎么安排？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "预算绩效目标复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：目标只写发放数量，实际服务效果没有可核指标。人手只够做一部分，你打算怎么安排？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，再安排剩下的工作",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "预算绩效目标复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：目标只写发放数量，实际服务效果没有可核指标。人手只够做一部分，你打算怎么安排？\n依据：绩效目标、服务记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，再安排剩下的工作",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省专项资金绩效评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：目标只写发放数量，实际服务效果没有可核指标。人手只够做一部分，你打算怎么安排？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，再安排剩下的工作",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央专项资金绩效标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：目标只写发放数量，实际服务效果没有可核指标。人手只够做一部分，你打算怎么安排？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，再安排剩下的工作",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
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
    "text": "补充效果指标并核实结果，不把支出进度当成项目成效，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.2.2",
  "title": "预算绩效目标复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：目标只写发放数量，实际服务效果没有可核指标。你准备怎么向对方说明情况？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "预算绩效目标复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：目标只写发放数量，实际服务效果没有可核指标。你准备怎么向对方说明情况？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，回头问问是否真的解决",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "预算绩效目标复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：目标只写发放数量，实际服务效果没有可核指标。你准备怎么向对方说明情况？\n依据：绩效目标、服务记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，回头问问是否真的解决",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省专项资金绩效评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：目标只写发放数量，实际服务效果没有可核指标。你准备怎么向对方说明情况？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，回头问问是否真的解决",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央专项资金绩效标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：目标只写发放数量，实际服务效果没有可核指标。你准备怎么向对方说明情况？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，回头问问是否真的解决",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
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
    "text": "补充效果指标并核实结果，不把支出进度当成项目成效，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 2,
   "kind": 2,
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
  "id": "fin.F4.2.3",
  "title": "预算绩效目标复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：目标只写发放数量，实际服务效果没有可核指标。工作卡在这里，等你拿主意。\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "预算绩效目标复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：目标只写发放数量，实际服务效果没有可核指标。工作卡在这里，等你拿主意。\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，把双方分歧说清楚",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "预算绩效目标复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：目标只写发放数量，实际服务效果没有可核指标。工作卡在这里，等你拿主意。\n依据：绩效目标、服务记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，把双方分歧说清楚",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省专项资金绩效评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：目标只写发放数量，实际服务效果没有可核指标。工作卡在这里，等你拿主意。\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，把双方分歧说清楚",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央专项资金绩效标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：目标只写发放数量，实际服务效果没有可核指标。工作卡在这里，等你拿主意。\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，把双方分歧说清楚",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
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
    "text": "补充效果指标并核实结果，不把支出进度当成项目成效，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fin.F4.2.4",
  "title": "预算绩效目标复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：目标只写发放数量，实际服务效果没有可核指标。这周还得说明情况，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "预算绩效目标复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：目标只写发放数量，实际服务效果没有可核指标。这周还得说明情况，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，如实说明还没弄清的地方",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "预算绩效目标复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：目标只写发放数量，实际服务效果没有可核指标。这周还得说明情况，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，如实说明还没弄清的地方",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省专项资金绩效评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：目标只写发放数量，实际服务效果没有可核指标。这周还得说明情况，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，如实说明还没弄清的地方",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央专项资金绩效标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：目标只写发放数量，实际服务效果没有可核指标。这周还得说明情况，你准备怎么办？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，如实说明还没弄清的地方",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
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
    "text": "补充效果指标并核实结果，不把支出进度当成项目成效，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "fin.F4.2.5",
  "title": "预算绩效目标复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：目标只写发放数量，实际服务效果没有可核指标。有人建议先算完成、以后再补，你会怎么选？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "预算绩效目标复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：目标只写发放数量，实际服务效果没有可核指标。有人建议先算完成、以后再补，你会怎么选？\n依据：绩效目标、服务记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，没做完就继续处理",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "预算绩效目标复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：目标只写发放数量，实际服务效果没有可核指标。有人建议先算完成、以后再补，你会怎么选？\n依据：绩效目标、服务记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，没做完就继续处理",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省专项资金绩效评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：目标只写发放数量，实际服务效果没有可核指标。有人建议先算完成、以后再补，你会怎么选？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，没做完就继续处理",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央专项资金绩效标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：目标只写发放数量，实际服务效果没有可核指标。有人建议先算完成、以后再补，你会怎么选？\n依据：绩效目标、服务记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补充效果指标并核实结果，不把支出进度当成项目成效，没做完就继续处理",
     "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "绩效目标、服务记录与受益反馈",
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
    "text": "补充效果指标并核实结果，不把支出进度当成项目成效，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价服务记录完整的项目；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.3.0",
  "title": "债务到期安排：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：风险表遗漏了尚未解除的有效担保义务。这周就要答复，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "债务到期安排：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：风险表遗漏了尚未解除的有效担保义务。这周就要答复，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "债务到期安排：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：风险表遗漏了尚未解除的有效担保义务。这周就要答复，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域债务风险统筹：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：风险表遗漏了尚未解除的有效担保义务。这周就要答复，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国地方债务风险监测：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：风险表遗漏了尚未解除的有效担保义务。这周就要答复，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "债务合同、担保函与到期计划",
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
    "text": "按有效义务重算敞口，依法明确偿付安排和风险提示",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 3,
   "kind": 0,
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
  "id": "fin.F4.3.1",
  "title": "债务到期安排：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：风险表遗漏了尚未解除的有效担保义务。人手只够做一部分，你打算怎么安排？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "债务到期安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：风险表遗漏了尚未解除的有效担保义务。人手只够做一部分，你打算怎么安排？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，再安排剩下的工作",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "债务到期安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：风险表遗漏了尚未解除的有效担保义务。人手只够做一部分，你打算怎么安排？\n依据：债务合同、担保函与到期计划。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，再安排剩下的工作",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域债务风险统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：风险表遗漏了尚未解除的有效担保义务。人手只够做一部分，你打算怎么安排？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，再安排剩下的工作",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国地方债务风险监测：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：风险表遗漏了尚未解除的有效担保义务。人手只够做一部分，你打算怎么安排？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，再安排剩下的工作",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "债务合同、担保函与到期计划",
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
    "text": "按有效义务重算敞口，依法明确偿付安排和风险提示，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.3.2",
  "title": "债务到期安排：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：风险表遗漏了尚未解除的有效担保义务。你准备怎么向对方说明情况？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "债务到期安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：风险表遗漏了尚未解除的有效担保义务。你准备怎么向对方说明情况？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，回头问问是否真的解决",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "债务到期安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：风险表遗漏了尚未解除的有效担保义务。你准备怎么向对方说明情况？\n依据：债务合同、担保函与到期计划。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，回头问问是否真的解决",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域债务风险统筹：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：风险表遗漏了尚未解除的有效担保义务。你准备怎么向对方说明情况？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，回头问问是否真的解决",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国地方债务风险监测：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：风险表遗漏了尚未解除的有效担保义务。你准备怎么向对方说明情况？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，回头问问是否真的解决",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "债务合同、担保函与到期计划",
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
    "text": "按有效义务重算敞口，依法明确偿付安排和风险提示，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 3,
   "kind": 2,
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
  "id": "fin.F4.3.3",
  "title": "债务到期安排：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：风险表遗漏了尚未解除的有效担保义务。工作卡在这里，等你拿主意。\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "债务到期安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：风险表遗漏了尚未解除的有效担保义务。工作卡在这里，等你拿主意。\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，把双方分歧说清楚",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "债务到期安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：风险表遗漏了尚未解除的有效担保义务。工作卡在这里，等你拿主意。\n依据：债务合同、担保函与到期计划。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，把双方分歧说清楚",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域债务风险统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：风险表遗漏了尚未解除的有效担保义务。工作卡在这里，等你拿主意。\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，把双方分歧说清楚",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国地方债务风险监测：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：风险表遗漏了尚未解除的有效担保义务。工作卡在这里，等你拿主意。\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，把双方分歧说清楚",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "债务合同、担保函与到期计划",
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
    "text": "按有效义务重算敞口，依法明确偿付安排和风险提示，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fin.F4.3.4",
  "title": "债务到期安排：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：风险表遗漏了尚未解除的有效担保义务。这周还得说明情况，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "债务到期安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：风险表遗漏了尚未解除的有效担保义务。这周还得说明情况，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，如实说明还没弄清的地方",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "债务到期安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：风险表遗漏了尚未解除的有效担保义务。这周还得说明情况，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，如实说明还没弄清的地方",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域债务风险统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：风险表遗漏了尚未解除的有效担保义务。这周还得说明情况，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，如实说明还没弄清的地方",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国地方债务风险监测：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：风险表遗漏了尚未解除的有效担保义务。这周还得说明情况，你准备怎么办？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，如实说明还没弄清的地方",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "债务合同、担保函与到期计划",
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
    "text": "按有效义务重算敞口，依法明确偿付安排和风险提示，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "fin.F4.3.5",
  "title": "债务到期安排：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：风险表遗漏了尚未解除的有效担保义务。有人建议先算完成、以后再补，你会怎么选？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "债务到期安排：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：风险表遗漏了尚未解除的有效担保义务。有人建议先算完成、以后再补，你会怎么选？\n依据：债务合同、担保函与到期计划。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，没做完就继续处理",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "债务到期安排：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：风险表遗漏了尚未解除的有效担保义务。有人建议先算完成、以后再补，你会怎么选？\n依据：债务合同、担保函与到期计划。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，没做完就继续处理",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域债务风险统筹：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：风险表遗漏了尚未解除的有效担保义务。有人建议先算完成、以后再补，你会怎么选？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，没做完就继续处理",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "债务合同、担保函与到期计划",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国地方债务风险监测：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：风险表遗漏了尚未解除的有效担保义务。有人建议先算完成、以后再补，你会怎么选？\n依据：债务合同、担保函与到期计划。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有效义务重算敞口，依法明确偿付安排和风险提示，没做完就继续处理",
     "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "债务合同、担保函与到期计划",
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
    "text": "按有效义务重算敞口，依法明确偿付安排和风险提示，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已能函证的大额义务；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.4.0",
  "title": "行政事业资产盘点：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：长期借用资产在出借和接收两方均报为自有。这周就要答复，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "行政事业资产盘点：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：长期借用资产在出借和接收两方均报为自有。这周就要答复，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "行政事业资产盘点：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：长期借用资产在出借和接收两方均报为自有。这周就要答复，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级公共资产配置监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：长期借用资产在出借和接收两方均报为自有。这周就要答复，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国行政事业资产制度评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：长期借用资产在出借和接收两方均报为自有。这周就要答复，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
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
    "text": "分开所有权和使用责任，保留借用记录并更正重复列账",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 4,
   "kind": 0,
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
  "id": "fin.F4.4.1",
  "title": "行政事业资产盘点：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：长期借用资产在出借和接收两方均报为自有。人手只够做一部分，你打算怎么安排？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "行政事业资产盘点：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：长期借用资产在出借和接收两方均报为自有。人手只够做一部分，你打算怎么安排？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，再安排剩下的工作",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "行政事业资产盘点：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：长期借用资产在出借和接收两方均报为自有。人手只够做一部分，你打算怎么安排？\n依据：资产卡片、借用协议与产权资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，再安排剩下的工作",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级公共资产配置监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：长期借用资产在出借和接收两方均报为自有。人手只够做一部分，你打算怎么安排？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，再安排剩下的工作",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国行政事业资产制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：长期借用资产在出借和接收两方均报为自有。人手只够做一部分，你打算怎么安排？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，再安排剩下的工作",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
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
    "text": "分开所有权和使用责任，保留借用记录并更正重复列账，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.4.3",
  "title": "行政事业资产盘点：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：长期借用资产在出借和接收两方均报为自有。工作卡在这里，等你拿主意。\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "行政事业资产盘点：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：长期借用资产在出借和接收两方均报为自有。工作卡在这里，等你拿主意。\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，把双方分歧说清楚",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "行政事业资产盘点：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：长期借用资产在出借和接收两方均报为自有。工作卡在这里，等你拿主意。\n依据：资产卡片、借用协议与产权资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，把双方分歧说清楚",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级公共资产配置监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：长期借用资产在出借和接收两方均报为自有。工作卡在这里，等你拿主意。\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，把双方分歧说清楚",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国行政事业资产制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：长期借用资产在出借和接收两方均报为自有。工作卡在这里，等你拿主意。\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，把双方分歧说清楚",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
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
    "text": "分开所有权和使用责任，保留借用记录并更正重复列账，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fin.F4.4.4",
  "title": "行政事业资产盘点：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：长期借用资产在出借和接收两方均报为自有。这周还得说明情况，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "行政事业资产盘点：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：长期借用资产在出借和接收两方均报为自有。这周还得说明情况，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，如实说明还没弄清的地方",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "行政事业资产盘点：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：长期借用资产在出借和接收两方均报为自有。这周还得说明情况，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，如实说明还没弄清的地方",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级公共资产配置监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：长期借用资产在出借和接收两方均报为自有。这周还得说明情况，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，如实说明还没弄清的地方",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国行政事业资产制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：长期借用资产在出借和接收两方均报为自有。这周还得说明情况，你准备怎么办？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，如实说明还没弄清的地方",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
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
    "text": "分开所有权和使用责任，保留借用记录并更正重复列账，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "fin.F4.4.5",
  "title": "行政事业资产盘点：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：长期借用资产在出借和接收两方均报为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "行政事业资产盘点：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：长期借用资产在出借和接收两方均报为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，没做完就继续处理",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "行政事业资产盘点：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：长期借用资产在出借和接收两方均报为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：资产卡片、借用协议与产权资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，没做完就继续处理",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级公共资产配置监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：长期借用资产在出借和接收两方均报为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，没做完就继续处理",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国行政事业资产制度评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：长期借用资产在出借和接收两方均报为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，没做完就继续处理",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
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
    "text": "分开所有权和使用责任，保留借用记录并更正重复列账，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.5.0",
  "title": "社保资金财政补助：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一受益期间在不同补助渠道重复申报。这周就要答复，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社保资金财政补助：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一受益期间在不同补助渠道重复申报。这周就要答复，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社保资金财政补助：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：同一受益期间在不同补助渠道重复申报。这周就要答复，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域社会保障支出统筹：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：同一受益期间在不同补助渠道重复申报。这周就要答复，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央社会保障财政政策评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：同一受益期间在不同补助渠道重复申报。这周就要答复，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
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
    "text": "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 5,
   "kind": 0,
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
  "id": "fin.F4.5.1",
  "title": "社保资金财政补助：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：同一受益期间在不同补助渠道重复申报。人手只够做一部分，你打算怎么安排？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社保资金财政补助：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一受益期间在不同补助渠道重复申报。人手只够做一部分，你打算怎么安排？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，再安排剩下的工作",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社保资金财政补助：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一受益期间在不同补助渠道重复申报。人手只够做一部分，你打算怎么安排？\n依据：补助规则、期间编码与资金申请明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，再安排剩下的工作",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域社会保障支出统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一受益期间在不同补助渠道重复申报。人手只够做一部分，你打算怎么安排？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，再安排剩下的工作",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央社会保障财政政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一受益期间在不同补助渠道重复申报。人手只够做一部分，你打算怎么安排？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，再安排剩下的工作",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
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
    "text": "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "fin.F4.5.2",
  "title": "社保资金财政补助：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一受益期间在不同补助渠道重复申报。你准备怎么向对方说明情况？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "社保资金财政补助：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一受益期间在不同补助渠道重复申报。你准备怎么向对方说明情况？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，回头问问是否真的解决",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "社保资金财政补助：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一受益期间在不同补助渠道重复申报。你准备怎么向对方说明情况？\n依据：补助规则、期间编码与资金申请明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，回头问问是否真的解决",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域社会保障支出统筹：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一受益期间在不同补助渠道重复申报。你准备怎么向对方说明情况？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，回头问问是否真的解决",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央社会保障财政政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一受益期间在不同补助渠道重复申报。你准备怎么向对方说明情况？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，回头问问是否真的解决",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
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
    "text": "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 5,
   "kind": 2,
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
  "id": "fin.F4.5.3",
  "title": "社保资金财政补助：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同一受益期间在不同补助渠道重复申报。工作卡在这里，等你拿主意。\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "社保资金财政补助：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一受益期间在不同补助渠道重复申报。工作卡在这里，等你拿主意。\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，把双方分歧说清楚",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "社保资金财政补助：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一受益期间在不同补助渠道重复申报。工作卡在这里，等你拿主意。\n依据：补助规则、期间编码与资金申请明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，把双方分歧说清楚",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域社会保障支出统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一受益期间在不同补助渠道重复申报。工作卡在这里，等你拿主意。\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，把双方分歧说清楚",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央社会保障财政政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一受益期间在不同补助渠道重复申报。工作卡在这里，等你拿主意。\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，把双方分歧说清楚",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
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
    "text": "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "fin.F4.5.4",
  "title": "社保资金财政补助：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：同一受益期间在不同补助渠道重复申报。这周还得说明情况，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "社保资金财政补助：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一受益期间在不同补助渠道重复申报。这周还得说明情况，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，如实说明还没弄清的地方",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "社保资金财政补助：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一受益期间在不同补助渠道重复申报。这周还得说明情况，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，如实说明还没弄清的地方",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域社会保障支出统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一受益期间在不同补助渠道重复申报。这周还得说明情况，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，如实说明还没弄清的地方",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央社会保障财政政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一受益期间在不同补助渠道重复申报。这周还得说明情况，你准备怎么办？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，如实说明还没弄清的地方",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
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
    "text": "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "fin.F4.5.5",
  "title": "社保资金财政补助：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一受益期间在不同补助渠道重复申报。有人建议先算完成、以后再补，你会怎么选？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "社保资金财政补助：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一受益期间在不同补助渠道重复申报。有人建议先算完成、以后再补，你会怎么选？\n依据：补助规则、期间编码与资金申请明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，没做完就继续处理",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "社保资金财政补助：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：同一受益期间在不同补助渠道重复申报。有人建议先算完成、以后再补，你会怎么选？\n依据：补助规则、期间编码与资金申请明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，没做完就继续处理",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域社会保障支出统筹：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：同一受益期间在不同补助渠道重复申报。有人建议先算完成、以后再补，你会怎么选？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，没做完就继续处理",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央社会保障财政政策评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：同一受益期间在不同补助渠道重复申报。有人建议先算完成、以后再补，你会怎么选？\n依据：补助规则、期间编码与资金申请明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，没做完就继续处理",
     "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "补助规则、期间编码与资金申请明细",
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
    "text": "核对期间与用途边界，依法扣除重复申请并说明覆盖缺口，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定无重复且证据完整的补助；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "fin",
  "ownerLine": "fin",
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
  "id": "gov.F4.0.0",
  "title": "公共服务联办：说法对不上",
  "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：责任清单只写牵头单位，交付环节和经费责任无人确认。这周就要答复，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "公共服务联办：说法对不上",
    "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：责任清单只写牵头单位，交付环节和经费责任无人确认。这周就要答复，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "公共服务联办：说法对不上",
    "body": "本级主管部门送来的两份资料对不上：责任清单只写牵头单位，交付环节和经费责任无人确认。这周就要答复，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公共服务联办：说法对不上",
    "body": "本级主管部门及相关县级政府送来的两份资料对不上：责任清单只写牵头单位，交付环节和经费责任无人确认。这周就要答复，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域基本公共服务统筹：说法对不上",
    "body": "相关市级政府及本级主管部门送来的两份资料对不上：责任清单只写牵头单位，交付环节和经费责任无人确认。这周就要答复，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国基本公共服务政策协调：说法对不上",
    "body": "相关省级政府及中央有关部门送来的两份资料对不上：责任清单只写牵头单位，交付环节和经费责任无人确认。这周就要答复，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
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
    "text": "明确主办协办与交付节点，各专业事项由主管机关依法决定",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "gov.F4.0.1",
  "title": "公共服务联办：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。人手只够做一部分，你打算怎么安排？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "公共服务联办：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。人手只够做一部分，你打算怎么安排？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，再安排剩下的工作",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "公共服务联办：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。人手只够做一部分，你打算怎么安排？\n依据：部门职责、预算安排与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，再安排剩下的工作",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公共服务联办：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。人手只够做一部分，你打算怎么安排？\n依据：部门职责、预算安排与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，再安排剩下的工作",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域基本公共服务统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。人手只够做一部分，你打算怎么安排？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，再安排剩下的工作",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国基本公共服务政策协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。人手只够做一部分，你打算怎么安排？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，再安排剩下的工作",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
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
    "text": "明确主办协办与交付节点，各专业事项由主管机关依法决定，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "gov.F4.0.2",
  "title": "公共服务联办：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：责任清单只写牵头单位，交付环节和经费责任无人确认。你准备怎么向对方说明情况？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "公共服务联办：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：责任清单只写牵头单位，交付环节和经费责任无人确认。你准备怎么向对方说明情况？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，回头问问是否真的解决",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "公共服务联办：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：责任清单只写牵头单位，交付环节和经费责任无人确认。你准备怎么向对方说明情况？\n依据：部门职责、预算安排与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，回头问问是否真的解决",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "公共服务联办：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：责任清单只写牵头单位，交付环节和经费责任无人确认。你准备怎么向对方说明情况？\n依据：部门职责、预算安排与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，回头问问是否真的解决",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域基本公共服务统筹：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：责任清单只写牵头单位，交付环节和经费责任无人确认。你准备怎么向对方说明情况？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，回头问问是否真的解决",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国基本公共服务政策协调：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：责任清单只写牵头单位，交付环节和经费责任无人确认。你准备怎么向对方说明情况？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，回头问问是否真的解决",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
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
    "text": "明确主办协办与交付节点，各专业事项由主管机关依法决定，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 2,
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
  "id": "gov.F4.0.3",
  "title": "公共服务联办：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：责任清单只写牵头单位，交付环节和经费责任无人确认。工作卡在这里，等你拿主意。\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "公共服务联办：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：责任清单只写牵头单位，交付环节和经费责任无人确认。工作卡在这里，等你拿主意。\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，把双方分歧说清楚",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "公共服务联办：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：责任清单只写牵头单位，交付环节和经费责任无人确认。工作卡在这里，等你拿主意。\n依据：部门职责、预算安排与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，把双方分歧说清楚",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公共服务联办：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：责任清单只写牵头单位，交付环节和经费责任无人确认。工作卡在这里，等你拿主意。\n依据：部门职责、预算安排与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，把双方分歧说清楚",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域基本公共服务统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：责任清单只写牵头单位，交付环节和经费责任无人确认。工作卡在这里，等你拿主意。\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，把双方分歧说清楚",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国基本公共服务政策协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：责任清单只写牵头单位，交付环节和经费责任无人确认。工作卡在这里，等你拿主意。\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，把双方分歧说清楚",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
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
    "text": "明确主办协办与交付节点，各专业事项由主管机关依法决定，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "gov.F4.0.4",
  "title": "公共服务联办：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：责任清单只写牵头单位，交付环节和经费责任无人确认。这周还得说明情况，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "公共服务联办：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：责任清单只写牵头单位，交付环节和经费责任无人确认。这周还得说明情况，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，如实说明还没弄清的地方",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "公共服务联办：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：责任清单只写牵头单位，交付环节和经费责任无人确认。这周还得说明情况，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，如实说明还没弄清的地方",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公共服务联办：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：责任清单只写牵头单位，交付环节和经费责任无人确认。这周还得说明情况，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，如实说明还没弄清的地方",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域基本公共服务统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：责任清单只写牵头单位，交付环节和经费责任无人确认。这周还得说明情况，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，如实说明还没弄清的地方",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国基本公共服务政策协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：责任清单只写牵头单位，交付环节和经费责任无人确认。这周还得说明情况，你准备怎么办？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，如实说明还没弄清的地方",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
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
    "text": "明确主办协办与交付节点，各专业事项由主管机关依法决定，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "gov.F4.0.5",
  "title": "公共服务联办：现在能算办完吗",
  "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。有人建议先算完成、以后再补，你会怎么选？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "公共服务联办：现在能算办完吗",
    "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。有人建议先算完成、以后再补，你会怎么选？\n依据：部门职责、预算安排与服务承诺。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，没做完就继续处理",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "公共服务联办：现在能算办完吗",
    "body": "本级主管部门说事情已经办完，你却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。有人建议先算完成、以后再补，你会怎么选？\n依据：部门职责、预算安排与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，没做完就继续处理",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公共服务联办：现在能算办完吗",
    "body": "本级主管部门及相关县级政府说事情已经办完，你却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。有人建议先算完成、以后再补，你会怎么选？\n依据：部门职责、预算安排与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，没做完就继续处理",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域基本公共服务统筹：现在能算办完吗",
    "body": "相关市级政府及本级主管部门说事情已经办完，你却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。有人建议先算完成、以后再补，你会怎么选？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，没做完就继续处理",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国基本公共服务政策协调：现在能算办完吗",
    "body": "相关省级政府及中央有关部门说事情已经办完，你却发现：责任清单只写牵头单位，交付环节和经费责任无人确认。有人建议先算完成、以后再补，你会怎么选？\n依据：部门职责、预算安排与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确主办协办与交付节点，各专业事项由主管机关依法决定，没做完就继续处理",
     "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "部门职责、预算安排与服务承诺",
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
    "text": "明确主办协办与交付节点，各专业事项由主管机关依法决定，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接无需新增审批的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "pub.F4.4.0",
  "title": "反诈线索协查：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：协查材料将未经核实的关联账户写成确定涉案账户。这周就要答复，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "反诈线索协查：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：协查材料将未经核实的关联账户写成确定涉案账户。这周就要答复，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "反诈线索协查：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：协查材料将未经核实的关联账户写成确定涉案账户。这周就要答复，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "反诈线索协查：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：协查材料将未经核实的关联账户写成确定涉案账户。这周就要答复，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市反诈协作：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：协查材料将未经核实的关联账户写成确定涉案账户。这周就要答复，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省反诈协查机制：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：协查材料将未经核实的关联账户写成确定涉案账户。这周就要答复，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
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
    "text": "区分线索与证据，依法请求协查，不扩大无依据的处置范围",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "pub.F4.4.1",
  "title": "反诈线索协查：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：协查材料将未经核实的关联账户写成确定涉案账户。人手只够做一部分，你打算怎么安排？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "反诈线索协查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协查材料将未经核实的关联账户写成确定涉案账户。人手只够做一部分，你打算怎么安排？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，再安排剩下的工作",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "反诈线索协查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协查材料将未经核实的关联账户写成确定涉案账户。人手只够做一部分，你打算怎么安排？\n依据：交易时间、协查依据与账户关联证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，再安排剩下的工作",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "反诈线索协查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协查材料将未经核实的关联账户写成确定涉案账户。人手只够做一部分，你打算怎么安排？\n依据：交易时间、协查依据与账户关联证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，再安排剩下的工作",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市反诈协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协查材料将未经核实的关联账户写成确定涉案账户。人手只够做一部分，你打算怎么安排？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，再安排剩下的工作",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省反诈协查机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协查材料将未经核实的关联账户写成确定涉案账户。人手只够做一部分，你打算怎么安排？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，再安排剩下的工作",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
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
    "text": "区分线索与证据，依法请求协查，不扩大无依据的处置范围，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "pub.F4.4.3",
  "title": "反诈线索协查：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：协查材料将未经核实的关联账户写成确定涉案账户。工作卡在这里，等你拿主意。\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "反诈线索协查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协查材料将未经核实的关联账户写成确定涉案账户。工作卡在这里，等你拿主意。\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，把双方分歧说清楚",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "反诈线索协查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协查材料将未经核实的关联账户写成确定涉案账户。工作卡在这里，等你拿主意。\n依据：交易时间、协查依据与账户关联证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，把双方分歧说清楚",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "反诈线索协查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协查材料将未经核实的关联账户写成确定涉案账户。工作卡在这里，等你拿主意。\n依据：交易时间、协查依据与账户关联证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，把双方分歧说清楚",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市反诈协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协查材料将未经核实的关联账户写成确定涉案账户。工作卡在这里，等你拿主意。\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，把双方分歧说清楚",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省反诈协查机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协查材料将未经核实的关联账户写成确定涉案账户。工作卡在这里，等你拿主意。\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，把双方分歧说清楚",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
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
    "text": "区分线索与证据，依法请求协查，不扩大无依据的处置范围，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "pub.F4.4.4",
  "title": "反诈线索协查：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：协查材料将未经核实的关联账户写成确定涉案账户。这周还得说明情况，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "反诈线索协查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协查材料将未经核实的关联账户写成确定涉案账户。这周还得说明情况，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，如实说明还没弄清的地方",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "反诈线索协查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协查材料将未经核实的关联账户写成确定涉案账户。这周还得说明情况，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，如实说明还没弄清的地方",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "反诈线索协查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协查材料将未经核实的关联账户写成确定涉案账户。这周还得说明情况，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，如实说明还没弄清的地方",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市反诈协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协查材料将未经核实的关联账户写成确定涉案账户。这周还得说明情况，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，如实说明还没弄清的地方",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省反诈协查机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协查材料将未经核实的关联账户写成确定涉案账户。这周还得说明情况，你准备怎么办？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，如实说明还没弄清的地方",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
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
    "text": "区分线索与证据，依法请求协查，不扩大无依据的处置范围，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "pub.F4.4.5",
  "title": "反诈线索协查：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：协查材料将未经核实的关联账户写成确定涉案账户。有人建议先算完成、以后再补，你会怎么选？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "反诈线索协查：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：协查材料将未经核实的关联账户写成确定涉案账户。有人建议先算完成、以后再补，你会怎么选？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，没做完就继续处理",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "反诈线索协查：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：协查材料将未经核实的关联账户写成确定涉案账户。有人建议先算完成、以后再补，你会怎么选？\n依据：交易时间、协查依据与账户关联证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，没做完就继续处理",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "反诈线索协查：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：协查材料将未经核实的关联账户写成确定涉案账户。有人建议先算完成、以后再补，你会怎么选？\n依据：交易时间、协查依据与账户关联证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，没做完就继续处理",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市反诈协作：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：协查材料将未经核实的关联账户写成确定涉案账户。有人建议先算完成、以后再补，你会怎么选？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，没做完就继续处理",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省反诈协查机制：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：协查材料将未经核实的关联账户写成确定涉案账户。有人建议先算完成、以后再补，你会怎么选？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，没做完就继续处理",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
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
    "text": "区分线索与证据，依法请求协查，不扩大无依据的处置范围，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "mca.F4.1.0",
  "title": "养老服务履约：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务合同写明夜间照护，记录只覆盖白天。这周就要答复，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "养老服务履约：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务合同写明夜间照护，记录只覆盖白天。这周就要答复，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "养老服务履约：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：服务合同写明夜间照护，记录只覆盖白天。这周就要答复，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域养老服务质量监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：服务合同写明夜间照护，记录只覆盖白天。这周就要答复，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国养老服务标准评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：服务合同写明夜间照护，记录只覆盖白天。这周就要答复，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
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
    "text": "核实夜间照护缺口，要求运营方补足承诺并复查",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "mca.F4.1.1",
  "title": "养老服务履约：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：服务合同写明夜间照护，记录只覆盖白天。人手只够做一部分，你打算怎么安排？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "养老服务履约：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务合同写明夜间照护，记录只覆盖白天。人手只够做一部分，你打算怎么安排？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，再安排剩下的工作",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "养老服务履约：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务合同写明夜间照护，记录只覆盖白天。人手只够做一部分，你打算怎么安排？\n依据：服务合同、值守记录与服务对象反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，再安排剩下的工作",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域养老服务质量监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务合同写明夜间照护，记录只覆盖白天。人手只够做一部分，你打算怎么安排？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，再安排剩下的工作",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国养老服务标准评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务合同写明夜间照护，记录只覆盖白天。人手只够做一部分，你打算怎么安排？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，再安排剩下的工作",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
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
    "text": "核实夜间照护缺口，要求运营方补足承诺并复查，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mca",
  "ownerLine": "mca",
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
  "id": "mca.F4.1.3",
  "title": "养老服务履约：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：服务合同写明夜间照护，记录只覆盖白天。工作卡在这里，等你拿主意。\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "养老服务履约：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务合同写明夜间照护，记录只覆盖白天。工作卡在这里，等你拿主意。\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，把双方分歧说清楚",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "养老服务履约：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务合同写明夜间照护，记录只覆盖白天。工作卡在这里，等你拿主意。\n依据：服务合同、值守记录与服务对象反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，把双方分歧说清楚",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域养老服务质量监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务合同写明夜间照护，记录只覆盖白天。工作卡在这里，等你拿主意。\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，把双方分歧说清楚",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国养老服务标准评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务合同写明夜间照护，记录只覆盖白天。工作卡在这里，等你拿主意。\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，把双方分歧说清楚",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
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
    "text": "核实夜间照护缺口，要求运营方补足承诺并复查，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  ]
 },
 {
  "id": "mca.F4.1.4",
  "title": "养老服务履约：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：服务合同写明夜间照护，记录只覆盖白天。这周还得说明情况，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "养老服务履约：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务合同写明夜间照护，记录只覆盖白天。这周还得说明情况，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，如实说明还没弄清的地方",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "养老服务履约：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务合同写明夜间照护，记录只覆盖白天。这周还得说明情况，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，如实说明还没弄清的地方",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域养老服务质量监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务合同写明夜间照护，记录只覆盖白天。这周还得说明情况，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，如实说明还没弄清的地方",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国养老服务标准评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务合同写明夜间照护，记录只覆盖白天。这周还得说明情况，你准备怎么办？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，如实说明还没弄清的地方",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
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
    "text": "核实夜间照护缺口，要求运营方补足承诺并复查，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "index": 1,
   "kind": 4,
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
  "id": "mca.F4.1.5",
  "title": "养老服务履约：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务合同写明夜间照护，记录只覆盖白天。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "养老服务履约：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务合同写明夜间照护，记录只覆盖白天。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，没做完就继续处理",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "养老服务履约：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：服务合同写明夜间照护，记录只覆盖白天。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、值守记录与服务对象反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，没做完就继续处理",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域养老服务质量监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：服务合同写明夜间照护，记录只覆盖白天。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，没做完就继续处理",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国养老服务标准评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：服务合同写明夜间照护，记录只覆盖白天。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，没做完就继续处理",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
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
    "text": "核实夜间照护缺口，要求运营方补足承诺并复查，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mca",
  "ownerLine": "mca",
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
  "id": "mca.F4.4.0",
  "title": "社会组织年报核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：公益项目支出与募集用途不符，报告只列总支出。这周就要答复，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社会组织年报核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：公益项目支出与募集用途不符，报告只列总支出。这周就要答复，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社会组织年报核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：公益项目支出与募集用途不符，报告只列总支出。这周就要答复，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省社会组织监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：公益项目支出与募集用途不符，报告只列总支出。这周就要答复，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会组织年报规则评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：公益项目支出与募集用途不符，报告只列总支出。这周就要答复，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "募集说明、项目账与受益记录",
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
    "text": "区分合规用途和争议支出，依法提出核查和整改意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "mca.F4.4.1",
  "title": "社会组织年报核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：公益项目支出与募集用途不符，报告只列总支出。人手只够做一部分，你打算怎么安排？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社会组织年报核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公益项目支出与募集用途不符，报告只列总支出。人手只够做一部分，你打算怎么安排？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，再安排剩下的工作",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社会组织年报核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公益项目支出与募集用途不符，报告只列总支出。人手只够做一部分，你打算怎么安排？\n依据：募集说明、项目账与受益记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，再安排剩下的工作",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省社会组织监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公益项目支出与募集用途不符，报告只列总支出。人手只够做一部分，你打算怎么安排？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，再安排剩下的工作",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会组织年报规则评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公益项目支出与募集用途不符，报告只列总支出。人手只够做一部分，你打算怎么安排？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，再安排剩下的工作",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "募集说明、项目账与受益记录",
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
    "text": "区分合规用途和争议支出，依法提出核查和整改意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mca",
  "ownerLine": "mca",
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
  "id": "mca.F4.4.3",
  "title": "社会组织年报核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：公益项目支出与募集用途不符，报告只列总支出。工作卡在这里，等你拿主意。\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "社会组织年报核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公益项目支出与募集用途不符，报告只列总支出。工作卡在这里，等你拿主意。\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，把双方分歧说清楚",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "社会组织年报核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公益项目支出与募集用途不符，报告只列总支出。工作卡在这里，等你拿主意。\n依据：募集说明、项目账与受益记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，把双方分歧说清楚",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省社会组织监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公益项目支出与募集用途不符，报告只列总支出。工作卡在这里，等你拿主意。\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，把双方分歧说清楚",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国社会组织年报规则评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公益项目支出与募集用途不符，报告只列总支出。工作卡在这里，等你拿主意。\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，把双方分歧说清楚",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "募集说明、项目账与受益记录",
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
    "text": "区分合规用途和争议支出，依法提出核查和整改意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "mca.F4.4.4",
  "title": "社会组织年报核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：公益项目支出与募集用途不符，报告只列总支出。这周还得说明情况，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "社会组织年报核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公益项目支出与募集用途不符，报告只列总支出。这周还得说明情况，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，如实说明还没弄清的地方",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "社会组织年报核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公益项目支出与募集用途不符，报告只列总支出。这周还得说明情况，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，如实说明还没弄清的地方",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省社会组织监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公益项目支出与募集用途不符，报告只列总支出。这周还得说明情况，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，如实说明还没弄清的地方",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社会组织年报规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公益项目支出与募集用途不符，报告只列总支出。这周还得说明情况，你准备怎么办？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，如实说明还没弄清的地方",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "募集说明、项目账与受益记录",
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
    "text": "区分合规用途和争议支出，依法提出核查和整改意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "index": 4,
   "kind": 4,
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
  "id": "mca.F4.4.5",
  "title": "社会组织年报核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：公益项目支出与募集用途不符，报告只列总支出。有人建议先算完成、以后再补，你会怎么选？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "社会组织年报核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：公益项目支出与募集用途不符，报告只列总支出。有人建议先算完成、以后再补，你会怎么选？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，没做完就继续处理",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "社会组织年报核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：公益项目支出与募集用途不符，报告只列总支出。有人建议先算完成、以后再补，你会怎么选？\n依据：募集说明、项目账与受益记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，没做完就继续处理",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省社会组织监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：公益项目支出与募集用途不符，报告只列总支出。有人建议先算完成、以后再补，你会怎么选？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，没做完就继续处理",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国社会组织年报规则评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：公益项目支出与募集用途不符，报告只列总支出。有人建议先算完成、以后再补，你会怎么选？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，没做完就继续处理",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "募集说明、项目账与受益记录",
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
    "text": "区分合规用途和争议支出，依法提出核查和整改意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mca",
  "ownerLine": "mca",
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
  "id": "hrss.F4.0.0",
  "title": "工资支付监督：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：总额报表看似结清，部分劳动者的支付凭证缺失。这周就要答复，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "工资支付监督：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：总额报表看似结清，部分劳动者的支付凭证缺失。这周就要答复，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "工资支付监督：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：总额报表看似结清，部分劳动者的支付凭证缺失。这周就要答复，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域欠薪治理评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：总额报表看似结清，部分劳动者的支付凭证缺失。这周就要答复，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国工资支付保障规则衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：总额报表看似结清，部分劳动者的支付凭证缺失。这周就要答复，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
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
    "text": "区分企业申报和实际到账，依法由劳动保障机关处理欠付",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "hrss.F4.0.1",
  "title": "工资支付监督：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：总额报表看似结清，部分劳动者的支付凭证缺失。人手只够做一部分，你打算怎么安排？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "工资支付监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：总额报表看似结清，部分劳动者的支付凭证缺失。人手只够做一部分，你打算怎么安排？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，再安排剩下的工作",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "工资支付监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：总额报表看似结清，部分劳动者的支付凭证缺失。人手只够做一部分，你打算怎么安排？\n依据：劳动关系、工资明细与支付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，再安排剩下的工作",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域欠薪治理评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：总额报表看似结清，部分劳动者的支付凭证缺失。人手只够做一部分，你打算怎么安排？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，再安排剩下的工作",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国工资支付保障规则衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：总额报表看似结清，部分劳动者的支付凭证缺失。人手只够做一部分，你打算怎么安排？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，再安排剩下的工作",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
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
    "text": "区分企业申报和实际到账，依法由劳动保障机关处理欠付，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "hrss.F4.0.2",
  "title": "工资支付监督：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：总额报表看似结清，部分劳动者的支付凭证缺失。你准备怎么向对方说明情况？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "工资支付监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：总额报表看似结清，部分劳动者的支付凭证缺失。你准备怎么向对方说明情况？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，回头问问是否真的解决",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "工资支付监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：总额报表看似结清，部分劳动者的支付凭证缺失。你准备怎么向对方说明情况？\n依据：劳动关系、工资明细与支付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，回头问问是否真的解决",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域欠薪治理评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：总额报表看似结清，部分劳动者的支付凭证缺失。你准备怎么向对方说明情况？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，回头问问是否真的解决",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国工资支付保障规则衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：总额报表看似结清，部分劳动者的支付凭证缺失。你准备怎么向对方说明情况？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，回头问问是否真的解决",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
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
    "text": "区分企业申报和实际到账，依法由劳动保障机关处理欠付，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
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
   "line": "hrss",
   "index": 0,
   "kind": 2,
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
  "id": "hrss.F4.0.3",
  "title": "工资支付监督：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：总额报表看似结清，部分劳动者的支付凭证缺失。工作卡在这里，等你拿主意。\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "工资支付监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：总额报表看似结清，部分劳动者的支付凭证缺失。工作卡在这里，等你拿主意。\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，把双方分歧说清楚",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "工资支付监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：总额报表看似结清，部分劳动者的支付凭证缺失。工作卡在这里，等你拿主意。\n依据：劳动关系、工资明细与支付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，把双方分歧说清楚",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域欠薪治理评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：总额报表看似结清，部分劳动者的支付凭证缺失。工作卡在这里，等你拿主意。\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，把双方分歧说清楚",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国工资支付保障规则衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：总额报表看似结清，部分劳动者的支付凭证缺失。工作卡在这里，等你拿主意。\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，把双方分歧说清楚",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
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
    "text": "区分企业申报和实际到账，依法由劳动保障机关处理欠付，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "hrss.F4.0.4",
  "title": "工资支付监督：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：总额报表看似结清，部分劳动者的支付凭证缺失。这周还得说明情况，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "工资支付监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：总额报表看似结清，部分劳动者的支付凭证缺失。这周还得说明情况，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，如实说明还没弄清的地方",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "工资支付监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：总额报表看似结清，部分劳动者的支付凭证缺失。这周还得说明情况，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，如实说明还没弄清的地方",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域欠薪治理评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：总额报表看似结清，部分劳动者的支付凭证缺失。这周还得说明情况，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，如实说明还没弄清的地方",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国工资支付保障规则衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：总额报表看似结清，部分劳动者的支付凭证缺失。这周还得说明情况，你准备怎么办？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，如实说明还没弄清的地方",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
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
    "text": "区分企业申报和实际到账，依法由劳动保障机关处理欠付，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "hrss.F4.0.5",
  "title": "工资支付监督：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：总额报表看似结清，部分劳动者的支付凭证缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "工资支付监督：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：总额报表看似结清，部分劳动者的支付凭证缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：劳动关系、工资明细与支付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，没做完就继续处理",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "工资支付监督：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：总额报表看似结清，部分劳动者的支付凭证缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：劳动关系、工资明细与支付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，没做完就继续处理",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域欠薪治理评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：总额报表看似结清，部分劳动者的支付凭证缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，没做完就继续处理",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国工资支付保障规则衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：总额报表看似结清，部分劳动者的支付凭证缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：劳动关系、工资明细与支付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分企业申报和实际到账，依法由劳动保障机关处理欠付，没做完就继续处理",
     "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "劳动关系、工资明细与支付流水",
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
    "text": "区分企业申报和实际到账，依法由劳动保障机关处理欠付，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有完整工资与流水证明的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "hrss.F4.1.0",
  "title": "社保关系转移：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周就要答复，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社保关系转移：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周就要答复，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社保关系转移：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周就要答复，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内社保转移协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周就要答复，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社保关系转移制度完善：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周就要答复，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "缴费期间、转移函与账户记录",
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
    "text": "核对期间和责任，依法续接账户并保留纠错渠道",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "hrss.F4.1.1",
  "title": "社保关系转移：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。人手只够做一部分，你打算怎么安排？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社保关系转移：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。人手只够做一部分，你打算怎么安排？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，再安排剩下的工作",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社保关系转移：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。人手只够做一部分，你打算怎么安排？\n依据：缴费期间、转移函与账户记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，再安排剩下的工作",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内社保转移协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。人手只够做一部分，你打算怎么安排？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，再安排剩下的工作",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社保关系转移制度完善：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。人手只够做一部分，你打算怎么安排？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，再安排剩下的工作",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "缴费期间、转移函与账户记录",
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
    "text": "核对期间和责任，依法续接账户并保留纠错渠道，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "hrss.F4.1.3",
  "title": "社保关系转移：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：接收时间与原账户记账期间不一致，部分缴费尚未衔接。工作卡在这里，等你拿主意。\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "社保关系转移：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：接收时间与原账户记账期间不一致，部分缴费尚未衔接。工作卡在这里，等你拿主意。\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，把双方分歧说清楚",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "社保关系转移：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：接收时间与原账户记账期间不一致，部分缴费尚未衔接。工作卡在这里，等你拿主意。\n依据：缴费期间、转移函与账户记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，把双方分歧说清楚",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省内社保转移协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：接收时间与原账户记账期间不一致，部分缴费尚未衔接。工作卡在这里，等你拿主意。\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，把双方分歧说清楚",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国社保关系转移制度完善：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：接收时间与原账户记账期间不一致，部分缴费尚未衔接。工作卡在这里，等你拿主意。\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，把双方分歧说清楚",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "缴费期间、转移函与账户记录",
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
    "text": "核对期间和责任，依法续接账户并保留纠错渠道，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "hrss.F4.1.4",
  "title": "社保关系转移：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周还得说明情况，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "社保关系转移：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周还得说明情况，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，如实说明还没弄清的地方",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "社保关系转移：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周还得说明情况，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，如实说明还没弄清的地方",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省内社保转移协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周还得说明情况，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，如实说明还没弄清的地方",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社保关系转移制度完善：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：接收时间与原账户记账期间不一致，部分缴费尚未衔接。这周还得说明情况，你准备怎么办？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，如实说明还没弄清的地方",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "缴费期间、转移函与账户记录",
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
    "text": "核对期间和责任，依法续接账户并保留纠错渠道，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "hrss.F4.1.5",
  "title": "社保关系转移：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。有人建议先算完成、以后再补，你会怎么选？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "社保关系转移：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。有人建议先算完成、以后再补，你会怎么选？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，没做完就继续处理",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "社保关系转移：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。有人建议先算完成、以后再补，你会怎么选？\n依据：缴费期间、转移函与账户记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，没做完就继续处理",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省内社保转移协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。有人建议先算完成、以后再补，你会怎么选？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，没做完就继续处理",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国社保关系转移制度完善：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。有人建议先算完成、以后再补，你会怎么选？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，没做完就继续处理",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "缴费期间、转移函与账户记录",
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
    "text": "核对期间和责任，依法续接账户并保留纠错渠道，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "hrss.F4.2.0",
  "title": "就业培训项目：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：结业人数被当成就业人数，后续就业证明未核验。这周就要答复，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "就业培训项目：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：结业人数被当成就业人数，后续就业证明未核验。这周就要答复，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "就业培训项目：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：结业人数被当成就业人数，后续就业证明未核验。这周就要答复，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省就业培训绩效评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：结业人数被当成就业人数，后续就业证明未核验。这周就要答复，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国就业培训补贴政策评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：结业人数被当成就业人数，后续就业证明未核验。这周就要答复，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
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
    "text": "区分培训和就业效果，依法核实补贴条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "hrss.F4.2.1",
  "title": "就业培训项目：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：结业人数被当成就业人数，后续就业证明未核验。人手只够做一部分，你打算怎么安排？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "就业培训项目：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：结业人数被当成就业人数，后续就业证明未核验。人手只够做一部分，你打算怎么安排？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，再安排剩下的工作",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "就业培训项目：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：结业人数被当成就业人数，后续就业证明未核验。人手只够做一部分，你打算怎么安排？\n依据：培训记录、劳动合同与回访凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，再安排剩下的工作",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省就业培训绩效评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：结业人数被当成就业人数，后续就业证明未核验。人手只够做一部分，你打算怎么安排？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，再安排剩下的工作",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国就业培训补贴政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：结业人数被当成就业人数，后续就业证明未核验。人手只够做一部分，你打算怎么安排？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，再安排剩下的工作",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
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
    "text": "区分培训和就业效果，依法核实补贴条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "hrss.F4.2.2",
  "title": "就业培训项目：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：结业人数被当成就业人数，后续就业证明未核验。你准备怎么向对方说明情况？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "就业培训项目：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：结业人数被当成就业人数，后续就业证明未核验。你准备怎么向对方说明情况？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，回头问问是否真的解决",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "就业培训项目：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：结业人数被当成就业人数，后续就业证明未核验。你准备怎么向对方说明情况？\n依据：培训记录、劳动合同与回访凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，回头问问是否真的解决",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省就业培训绩效评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：结业人数被当成就业人数，后续就业证明未核验。你准备怎么向对方说明情况？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，回头问问是否真的解决",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国就业培训补贴政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：结业人数被当成就业人数，后续就业证明未核验。你准备怎么向对方说明情况？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，回头问问是否真的解决",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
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
    "text": "区分培训和就业效果，依法核实补贴条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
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
   "line": "hrss",
   "index": 2,
   "kind": 2,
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
  "id": "hrss.F4.2.3",
  "title": "就业培训项目：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：结业人数被当成就业人数，后续就业证明未核验。工作卡在这里，等你拿主意。\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "就业培训项目：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：结业人数被当成就业人数，后续就业证明未核验。工作卡在这里，等你拿主意。\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，把双方分歧说清楚",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "就业培训项目：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：结业人数被当成就业人数，后续就业证明未核验。工作卡在这里，等你拿主意。\n依据：培训记录、劳动合同与回访凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，把双方分歧说清楚",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省就业培训绩效评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：结业人数被当成就业人数，后续就业证明未核验。工作卡在这里，等你拿主意。\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，把双方分歧说清楚",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国就业培训补贴政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：结业人数被当成就业人数，后续就业证明未核验。工作卡在这里，等你拿主意。\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，把双方分歧说清楚",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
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
    "text": "区分培训和就业效果，依法核实补贴条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "hrss.F4.2.4",
  "title": "就业培训项目：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：结业人数被当成就业人数，后续就业证明未核验。这周还得说明情况，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "就业培训项目：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：结业人数被当成就业人数，后续就业证明未核验。这周还得说明情况，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，如实说明还没弄清的地方",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "就业培训项目：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：结业人数被当成就业人数，后续就业证明未核验。这周还得说明情况，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，如实说明还没弄清的地方",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省就业培训绩效评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：结业人数被当成就业人数，后续就业证明未核验。这周还得说明情况，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，如实说明还没弄清的地方",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国就业培训补贴政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：结业人数被当成就业人数，后续就业证明未核验。这周还得说明情况，你准备怎么办？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，如实说明还没弄清的地方",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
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
    "text": "区分培训和就业效果，依法核实补贴条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "hrss.F4.2.5",
  "title": "就业培训项目：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：结业人数被当成就业人数，后续就业证明未核验。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "就业培训项目：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：结业人数被当成就业人数，后续就业证明未核验。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、劳动合同与回访凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，没做完就继续处理",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "就业培训项目：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：结业人数被当成就业人数，后续就业证明未核验。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、劳动合同与回访凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，没做完就继续处理",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省就业培训绩效评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：结业人数被当成就业人数，后续就业证明未核验。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，没做完就继续处理",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国就业培训补贴政策评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：结业人数被当成就业人数，后续就业证明未核验。有人建议先算完成、以后再补，你会怎么选？\n依据：培训记录、劳动合同与回访凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分培训和就业效果，依法核实补贴条件，没做完就继续处理",
     "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "培训记录、劳动合同与回访凭证",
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
    "text": "区分培训和就业效果，依法核实补贴条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有真实就业证明的批次；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "health.F4.1.0",
  "title": "医保结算核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：结算系统把重复上传算成新增服务，费用与实际项目不符。这周就要答复，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "医保结算核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：结算系统把重复上传算成新增服务，费用与实际项目不符。这周就要答复，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "医保结算核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：结算系统把重复上传算成新增服务，费用与实际项目不符。这周就要答复，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内医保结算协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：结算系统把重复上传算成新增服务，费用与实际项目不符。这周就要答复，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国医保结算规则衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：结算系统把重复上传算成新增服务，费用与实际项目不符。这周就要答复，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务项目、上传批次与结算明细",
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
    "text": "剔除重复记录，依法区分真实服务和不符合条件费用",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "health.F4.1.1",
  "title": "医保结算核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。人手只够做一部分，你打算怎么安排？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "医保结算核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。人手只够做一部分，你打算怎么安排？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，再安排剩下的工作",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "医保结算核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。人手只够做一部分，你打算怎么安排？\n依据：服务项目、上传批次与结算明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，再安排剩下的工作",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内医保结算协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。人手只够做一部分，你打算怎么安排？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，再安排剩下的工作",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国医保结算规则衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。人手只够做一部分，你打算怎么安排？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，再安排剩下的工作",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务项目、上传批次与结算明细",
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
    "text": "剔除重复记录，依法区分真实服务和不符合条件费用，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "health.F4.1.3",
  "title": "医保结算核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：结算系统把重复上传算成新增服务，费用与实际项目不符。工作卡在这里，等你拿主意。\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "医保结算核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：结算系统把重复上传算成新增服务，费用与实际项目不符。工作卡在这里，等你拿主意。\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，把双方分歧说清楚",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "医保结算核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：结算系统把重复上传算成新增服务，费用与实际项目不符。工作卡在这里，等你拿主意。\n依据：服务项目、上传批次与结算明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，把双方分歧说清楚",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省内医保结算协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：结算系统把重复上传算成新增服务，费用与实际项目不符。工作卡在这里，等你拿主意。\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，把双方分歧说清楚",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国医保结算规则衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：结算系统把重复上传算成新增服务，费用与实际项目不符。工作卡在这里，等你拿主意。\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，把双方分歧说清楚",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务项目、上传批次与结算明细",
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
    "text": "剔除重复记录，依法区分真实服务和不符合条件费用，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "health.F4.1.4",
  "title": "医保结算核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：结算系统把重复上传算成新增服务，费用与实际项目不符。这周还得说明情况，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "医保结算核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：结算系统把重复上传算成新增服务，费用与实际项目不符。这周还得说明情况，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，如实说明还没弄清的地方",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "医保结算核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：结算系统把重复上传算成新增服务，费用与实际项目不符。这周还得说明情况，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，如实说明还没弄清的地方",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省内医保结算协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：结算系统把重复上传算成新增服务，费用与实际项目不符。这周还得说明情况，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，如实说明还没弄清的地方",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国医保结算规则衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：结算系统把重复上传算成新增服务，费用与实际项目不符。这周还得说明情况，你准备怎么办？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，如实说明还没弄清的地方",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务项目、上传批次与结算明细",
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
    "text": "剔除重复记录，依法区分真实服务和不符合条件费用，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "health.F4.1.5",
  "title": "医保结算核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。有人建议先算完成、以后再补，你会怎么选？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "医保结算核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。有人建议先算完成、以后再补，你会怎么选？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，没做完就继续处理",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "医保结算核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。有人建议先算完成、以后再补，你会怎么选？\n依据：服务项目、上传批次与结算明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，没做完就继续处理",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省内医保结算协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。有人建议先算完成、以后再补，你会怎么选？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，没做完就继续处理",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国医保结算规则衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：结算系统把重复上传算成新增服务，费用与实际项目不符。有人建议先算完成、以后再补，你会怎么选？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，没做完就继续处理",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务项目、上传批次与结算明细",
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
    "text": "剔除重复记录，依法区分真实服务和不符合条件费用，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "housing.F4.0.0",
  "title": "预售资金监督：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：付款申请没有对应实际工程节点，监管账户与进度不一致。这周就要答复，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "预售资金监督：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：付款申请没有对应实际工程节点，监管账户与进度不一致。这周就要答复，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "预售资金监督：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：付款申请没有对应实际工程节点，监管账户与进度不一致。这周就要答复，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域预售资金监管评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：付款申请没有对应实际工程节点，监管账户与进度不一致。这周就要答复，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国预售资金监管规则：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：付款申请没有对应实际工程节点，监管账户与进度不一致。这周就要答复，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "工程验证、监管协议与账户流水",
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
    "text": "依法核实支付节点和用途，保护合法项目与购房权益",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "housing",
   "index": 0,
   "kind": 0,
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
  "id": "housing.F4.0.1",
  "title": "预售资金监督：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。人手只够做一部分，你打算怎么安排？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "预售资金监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。人手只够做一部分，你打算怎么安排？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，再安排剩下的工作",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "预售资金监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。人手只够做一部分，你打算怎么安排？\n依据：工程验证、监管协议与账户流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，再安排剩下的工作",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域预售资金监管评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。人手只够做一部分，你打算怎么安排？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，再安排剩下的工作",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国预售资金监管规则：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。人手只够做一部分，你打算怎么安排？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，再安排剩下的工作",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "工程验证、监管协议与账户流水",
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
    "text": "依法核实支付节点和用途，保护合法项目与购房权益，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "housing",
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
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
  "id": "housing.F4.0.2",
  "title": "预售资金监督：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：付款申请没有对应实际工程节点，监管账户与进度不一致。你准备怎么向对方说明情况？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "预售资金监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：付款申请没有对应实际工程节点，监管账户与进度不一致。你准备怎么向对方说明情况？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，回头问问是否真的解决",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "预售资金监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：付款申请没有对应实际工程节点，监管账户与进度不一致。你准备怎么向对方说明情况？\n依据：工程验证、监管协议与账户流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，回头问问是否真的解决",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域预售资金监管评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：付款申请没有对应实际工程节点，监管账户与进度不一致。你准备怎么向对方说明情况？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，回头问问是否真的解决",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国预售资金监管规则：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：付款申请没有对应实际工程节点，监管账户与进度不一致。你准备怎么向对方说明情况？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，回头问问是否真的解决",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "工程验证、监管协议与账户流水",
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
    "text": "依法核实支付节点和用途，保护合法项目与购房权益，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "housing",
   "index": 0,
   "kind": 2,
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
  "id": "housing.F4.0.3",
  "title": "预售资金监督：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：付款申请没有对应实际工程节点，监管账户与进度不一致。工作卡在这里，等你拿主意。\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "预售资金监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：付款申请没有对应实际工程节点，监管账户与进度不一致。工作卡在这里，等你拿主意。\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，把双方分歧说清楚",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "预售资金监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：付款申请没有对应实际工程节点，监管账户与进度不一致。工作卡在这里，等你拿主意。\n依据：工程验证、监管协议与账户流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，把双方分歧说清楚",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域预售资金监管评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：付款申请没有对应实际工程节点，监管账户与进度不一致。工作卡在这里，等你拿主意。\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，把双方分歧说清楚",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国预售资金监管规则：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：付款申请没有对应实际工程节点，监管账户与进度不一致。工作卡在这里，等你拿主意。\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，把双方分歧说清楚",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "工程验证、监管协议与账户流水",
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
    "text": "依法核实支付节点和用途，保护合法项目与购房权益，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "housing",
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "housing.F4.0.4",
  "title": "预售资金监督：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：付款申请没有对应实际工程节点，监管账户与进度不一致。这周还得说明情况，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "预售资金监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：付款申请没有对应实际工程节点，监管账户与进度不一致。这周还得说明情况，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，如实说明还没弄清的地方",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "预售资金监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：付款申请没有对应实际工程节点，监管账户与进度不一致。这周还得说明情况，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，如实说明还没弄清的地方",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域预售资金监管评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：付款申请没有对应实际工程节点，监管账户与进度不一致。这周还得说明情况，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，如实说明还没弄清的地方",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国预售资金监管规则：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：付款申请没有对应实际工程节点，监管账户与进度不一致。这周还得说明情况，你准备怎么办？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，如实说明还没弄清的地方",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "工程验证、监管协议与账户流水",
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
    "text": "依法核实支付节点和用途，保护合法项目与购房权益，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "housing.F4.0.5",
  "title": "预售资金监督：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "预售资金监督：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：工程验证、监管协议与账户流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，没做完就继续处理",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "预售资金监督：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：工程验证、监管协议与账户流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，没做完就继续处理",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域预售资金监管评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，没做完就继续处理",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "工程验证、监管协议与账户流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国预售资金监管规则：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：付款申请没有对应实际工程节点，监管账户与进度不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：工程验证、监管协议与账户流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实支付节点和用途，保护合法项目与购房权益，没做完就继续处理",
     "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "工程验证、监管协议与账户流水",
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
    "text": "依法核实支付节点和用途，保护合法项目与购房权益，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验节点与用途均明确的申请；剩下的约好谁来做、什么时候做",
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
   "line": "housing",
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "housing",
  "ownerLine": "housing",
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
  "id": "tax.F4.0.0",
  "title": "税费退付核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：重复提交的申请被计成两个独立退付事项。这周就要答复，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "税费退付核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：重复提交的申请被计成两个独立退付事项。这周就要答复，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "税费退付核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：重复提交的申请被计成两个独立退付事项。这周就要答复，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域退付质量评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：重复提交的申请被计成两个独立退付事项。这周就要答复，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国税费退付规则修订：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：重复提交的申请被计成两个独立退付事项。这周就要答复，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申报编号、期间与退付流水",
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
    "text": "核对期间和实际退付，依法处理重复记录",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "tax.F4.0.1",
  "title": "税费退付核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：重复提交的申请被计成两个独立退付事项。人手只够做一部分，你打算怎么安排？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "税费退付核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：重复提交的申请被计成两个独立退付事项。人手只够做一部分，你打算怎么安排？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，再安排剩下的工作",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "税费退付核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：重复提交的申请被计成两个独立退付事项。人手只够做一部分，你打算怎么安排？\n依据：申报编号、期间与退付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，再安排剩下的工作",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域退付质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：重复提交的申请被计成两个独立退付事项。人手只够做一部分，你打算怎么安排？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，再安排剩下的工作",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国税费退付规则修订：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：重复提交的申请被计成两个独立退付事项。人手只够做一部分，你打算怎么安排？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，再安排剩下的工作",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申报编号、期间与退付流水",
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
    "text": "核对期间和实际退付，依法处理重复记录，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "tax.F4.0.3",
  "title": "税费退付核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：重复提交的申请被计成两个独立退付事项。工作卡在这里，等你拿主意。\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "税费退付核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：重复提交的申请被计成两个独立退付事项。工作卡在这里，等你拿主意。\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，把双方分歧说清楚",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "税费退付核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：重复提交的申请被计成两个独立退付事项。工作卡在这里，等你拿主意。\n依据：申报编号、期间与退付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，把双方分歧说清楚",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域退付质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：重复提交的申请被计成两个独立退付事项。工作卡在这里，等你拿主意。\n依据：申报编号、期间与退付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，把双方分歧说清楚",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国税费退付规则修订：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：重复提交的申请被计成两个独立退付事项。工作卡在这里，等你拿主意。\n依据：申报编号、期间与退付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，把双方分歧说清楚",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报编号、期间与退付流水",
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
    "text": "核对期间和实际退付，依法处理重复记录，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "tax.F4.0.4",
  "title": "税费退付核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：重复提交的申请被计成两个独立退付事项。这周还得说明情况，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "税费退付核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：重复提交的申请被计成两个独立退付事项。这周还得说明情况，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，如实说明还没弄清的地方",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "税费退付核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：重复提交的申请被计成两个独立退付事项。这周还得说明情况，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，如实说明还没弄清的地方",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域退付质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：重复提交的申请被计成两个独立退付事项。这周还得说明情况，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，如实说明还没弄清的地方",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国税费退付规则修订：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：重复提交的申请被计成两个独立退付事项。这周还得说明情况，你准备怎么办？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，如实说明还没弄清的地方",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申报编号、期间与退付流水",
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
    "text": "核对期间和实际退付，依法处理重复记录，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "tax.F4.0.5",
  "title": "税费退付核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：重复提交的申请被计成两个独立退付事项。有人建议先算完成、以后再补，你会怎么选？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "税费退付核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：重复提交的申请被计成两个独立退付事项。有人建议先算完成、以后再补，你会怎么选？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，没做完就继续处理",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "税费退付核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：重复提交的申请被计成两个独立退付事项。有人建议先算完成、以后再补，你会怎么选？\n依据：申报编号、期间与退付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，没做完就继续处理",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域退付质量评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：重复提交的申请被计成两个独立退付事项。有人建议先算完成、以后再补，你会怎么选？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，没做完就继续处理",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国税费退付规则修订：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：重复提交的申请被计成两个独立退付事项。有人建议先算完成、以后再补，你会怎么选？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，没做完就继续处理",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申报编号、期间与退付流水",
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
    "text": "核对期间和实际退付，依法处理重复记录，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "tax.F4.4.0",
  "title": "社保费划转：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：到账期间与接收方账户期间不同，差额未解释。这周就要答复，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社保费划转：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：到账期间与接收方账户期间不同，差额未解释。这周就要答复，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社保费划转：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：到账期间与接收方账户期间不同，差额未解释。这周就要答复，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内社保费数据衔接：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：到账期间与接收方账户期间不同，差额未解释。这周就要答复，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社保费征收衔接规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：到账期间与接收方账户期间不同，差额未解释。这周就要答复，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "征收流水、划转批次与账户期间",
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
    "text": "对齐期间和批次，依法确认到账与待对账部分",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tax.F4.4.1",
  "title": "社保费划转：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：到账期间与接收方账户期间不同，差额未解释。人手只够做一部分，你打算怎么安排？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社保费划转：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：到账期间与接收方账户期间不同，差额未解释。人手只够做一部分，你打算怎么安排？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，再安排剩下的工作",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社保费划转：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：到账期间与接收方账户期间不同，差额未解释。人手只够做一部分，你打算怎么安排？\n依据：征收流水、划转批次与账户期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，再安排剩下的工作",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内社保费数据衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：到账期间与接收方账户期间不同，差额未解释。人手只够做一部分，你打算怎么安排？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，再安排剩下的工作",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社保费征收衔接规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：到账期间与接收方账户期间不同，差额未解释。人手只够做一部分，你打算怎么安排？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，再安排剩下的工作",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "征收流水、划转批次与账户期间",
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
    "text": "对齐期间和批次，依法确认到账与待对账部分，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tax.F4.4.2",
  "title": "社保费划转：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：到账期间与接收方账户期间不同，差额未解释。你准备怎么向对方说明情况？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "社保费划转：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：到账期间与接收方账户期间不同，差额未解释。你准备怎么向对方说明情况？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，回头问问是否真的解决",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "社保费划转：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：到账期间与接收方账户期间不同，差额未解释。你准备怎么向对方说明情况？\n依据：征收流水、划转批次与账户期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，回头问问是否真的解决",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省内社保费数据衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：到账期间与接收方账户期间不同，差额未解释。你准备怎么向对方说明情况？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，回头问问是否真的解决",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国社保费征收衔接规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：到账期间与接收方账户期间不同，差额未解释。你准备怎么向对方说明情况？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，回头问问是否真的解决",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "征收流水、划转批次与账户期间",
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
    "text": "对齐期间和批次，依法确认到账与待对账部分，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tax.F4.4.3",
  "title": "社保费划转：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：到账期间与接收方账户期间不同，差额未解释。工作卡在这里，等你拿主意。\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "社保费划转：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：到账期间与接收方账户期间不同，差额未解释。工作卡在这里，等你拿主意。\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，把双方分歧说清楚",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "社保费划转：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：到账期间与接收方账户期间不同，差额未解释。工作卡在这里，等你拿主意。\n依据：征收流水、划转批次与账户期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，把双方分歧说清楚",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省内社保费数据衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：到账期间与接收方账户期间不同，差额未解释。工作卡在这里，等你拿主意。\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，把双方分歧说清楚",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国社保费征收衔接规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：到账期间与接收方账户期间不同，差额未解释。工作卡在这里，等你拿主意。\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，把双方分歧说清楚",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "征收流水、划转批次与账户期间",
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
    "text": "对齐期间和批次，依法确认到账与待对账部分，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tax.F4.4.4",
  "title": "社保费划转：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：到账期间与接收方账户期间不同，差额未解释。这周还得说明情况，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "社保费划转：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：到账期间与接收方账户期间不同，差额未解释。这周还得说明情况，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，如实说明还没弄清的地方",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "社保费划转：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：到账期间与接收方账户期间不同，差额未解释。这周还得说明情况，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，如实说明还没弄清的地方",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省内社保费数据衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：到账期间与接收方账户期间不同，差额未解释。这周还得说明情况，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，如实说明还没弄清的地方",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社保费征收衔接规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：到账期间与接收方账户期间不同，差额未解释。这周还得说明情况，你准备怎么办？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，如实说明还没弄清的地方",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "征收流水、划转批次与账户期间",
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
    "text": "对齐期间和批次，依法确认到账与待对账部分，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tax.F4.4.5",
  "title": "社保费划转：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：到账期间与接收方账户期间不同，差额未解释。有人建议先算完成、以后再补，你会怎么选？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "社保费划转：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：到账期间与接收方账户期间不同，差额未解释。有人建议先算完成、以后再补，你会怎么选？\n依据：征收流水、划转批次与账户期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，没做完就继续处理",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "社保费划转：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：到账期间与接收方账户期间不同，差额未解释。有人建议先算完成、以后再补，你会怎么选？\n依据：征收流水、划转批次与账户期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，没做完就继续处理",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省内社保费数据衔接：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：到账期间与接收方账户期间不同，差额未解释。有人建议先算完成、以后再补，你会怎么选？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，没做完就继续处理",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "征收流水、划转批次与账户期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国社保费征收衔接规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：到账期间与接收方账户期间不同，差额未解释。有人建议先算完成、以后再补，你会怎么选？\n依据：征收流水、划转批次与账户期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐期间和批次，依法确认到账与待对账部分，没做完就继续处理",
     "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "征收流水、划转批次与账户期间",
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
    "text": "对齐期间和批次，依法确认到账与待对账部分，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对齐批次与期间一致的记录；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "fsr.F4.0.0",
  "title": "国企资产权属核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一资产在转出和接收企业均列为自有。这周就要答复，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企资产权属核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一资产在转出和接收企业均列为自有。这周就要答复，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企资产权属核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：同一资产在转出和接收企业均列为自有。这周就要答复，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级国资权属监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：同一资产在转出和接收企业均列为自有。这周就要答复，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央企业资产权属监督：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：同一资产在转出和接收企业均列为自有。这周就要答复，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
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
    "text": "按出资人权限核清权属和交割时点，督促更正重复列账",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "fsr.F4.0.1",
  "title": "国企资产权属核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：同一资产在转出和接收企业均列为自有。人手只够做一部分，你打算怎么安排？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企资产权属核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一资产在转出和接收企业均列为自有。人手只够做一部分，你打算怎么安排？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，再安排剩下的工作",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企资产权属核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一资产在转出和接收企业均列为自有。人手只够做一部分，你打算怎么安排？\n依据：权属凭证、交割协议与资产卡片。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，再安排剩下的工作",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级国资权属监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一资产在转出和接收企业均列为自有。人手只够做一部分，你打算怎么安排？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，再安排剩下的工作",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央企业资产权属监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一资产在转出和接收企业均列为自有。人手只够做一部分，你打算怎么安排？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，再安排剩下的工作",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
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
    "text": "按出资人权限核清权属和交割时点，督促更正重复列账，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "fsr.F4.0.3",
  "title": "国企资产权属核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同一资产在转出和接收企业均列为自有。工作卡在这里，等你拿主意。\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "国企资产权属核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一资产在转出和接收企业均列为自有。工作卡在这里，等你拿主意。\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，把双方分歧说清楚",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "国企资产权属核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一资产在转出和接收企业均列为自有。工作卡在这里，等你拿主意。\n依据：权属凭证、交割协议与资产卡片。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，把双方分歧说清楚",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级国资权属监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一资产在转出和接收企业均列为自有。工作卡在这里，等你拿主意。\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，把双方分歧说清楚",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央企业资产权属监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一资产在转出和接收企业均列为自有。工作卡在这里，等你拿主意。\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，把双方分歧说清楚",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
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
    "text": "按出资人权限核清权属和交割时点，督促更正重复列账，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "fsr.F4.0.4",
  "title": "国企资产权属核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：同一资产在转出和接收企业均列为自有。这周还得说明情况，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "国企资产权属核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一资产在转出和接收企业均列为自有。这周还得说明情况，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，如实说明还没弄清的地方",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "国企资产权属核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一资产在转出和接收企业均列为自有。这周还得说明情况，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，如实说明还没弄清的地方",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级国资权属监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一资产在转出和接收企业均列为自有。这周还得说明情况，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，如实说明还没弄清的地方",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央企业资产权属监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一资产在转出和接收企业均列为自有。这周还得说明情况，你准备怎么办？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，如实说明还没弄清的地方",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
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
    "text": "按出资人权限核清权属和交割时点，督促更正重复列账，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "fsr.F4.0.5",
  "title": "国企资产权属核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一资产在转出和接收企业均列为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "国企资产权属核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一资产在转出和接收企业均列为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，没做完就继续处理",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "国企资产权属核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：同一资产在转出和接收企业均列为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：权属凭证、交割协议与资产卡片。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，没做完就继续处理",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级国资权属监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：同一资产在转出和接收企业均列为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，没做完就继续处理",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央企业资产权属监督：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：同一资产在转出和接收企业均列为自有。有人建议先算完成、以后再补，你会怎么选？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，没做完就继续处理",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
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
    "text": "按出资人权限核清权属和交割时点，督促更正重复列账，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "fsr.F4.2.0",
  "title": "国企公共服务承继：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：重组方案只列总资产，没有明确旧服务合同的承继。这周就要答复，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企公共服务承继：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：重组方案只列总资产，没有明确旧服务合同的承继。这周就要答复，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企公共服务承继：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：重组方案只列总资产，没有明确旧服务合同的承继。这周就要答复，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省属公共服务企业改革评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：重组方案只列总资产，没有明确旧服务合同的承继。这周就要答复，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央企业公共服务承继规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：重组方案只列总资产，没有明确旧服务合同的承继。这周就要答复，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、重组条款与履行记录",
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
    "text": "督促企业明确承继责任，不由监管机关代替企业履约",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "fsr.F4.2.1",
  "title": "国企公共服务承继：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：重组方案只列总资产，没有明确旧服务合同的承继。人手只够做一部分，你打算怎么安排？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企公共服务承继：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：重组方案只列总资产，没有明确旧服务合同的承继。人手只够做一部分，你打算怎么安排？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，再安排剩下的工作",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企公共服务承继：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：重组方案只列总资产，没有明确旧服务合同的承继。人手只够做一部分，你打算怎么安排？\n依据：服务合同、重组条款与履行记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，再安排剩下的工作",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省属公共服务企业改革评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：重组方案只列总资产，没有明确旧服务合同的承继。人手只够做一部分，你打算怎么安排？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，再安排剩下的工作",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央企业公共服务承继规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：重组方案只列总资产，没有明确旧服务合同的承继。人手只够做一部分，你打算怎么安排？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，再安排剩下的工作",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、重组条款与履行记录",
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
    "text": "督促企业明确承继责任，不由监管机关代替企业履约，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "fsr.F4.2.2",
  "title": "国企公共服务承继：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：重组方案只列总资产，没有明确旧服务合同的承继。你准备怎么向对方说明情况？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国企公共服务承继：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：重组方案只列总资产，没有明确旧服务合同的承继。你准备怎么向对方说明情况？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，回头问问是否真的解决",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国企公共服务承继：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：重组方案只列总资产，没有明确旧服务合同的承继。你准备怎么向对方说明情况？\n依据：服务合同、重组条款与履行记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，回头问问是否真的解决",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省属公共服务企业改革评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：重组方案只列总资产，没有明确旧服务合同的承继。你准备怎么向对方说明情况？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，回头问问是否真的解决",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央企业公共服务承继规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：重组方案只列总资产，没有明确旧服务合同的承继。你准备怎么向对方说明情况？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，回头问问是否真的解决",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、重组条款与履行记录",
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
    "text": "督促企业明确承继责任，不由监管机关代替企业履约，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "fsr.F4.2.3",
  "title": "国企公共服务承继：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：重组方案只列总资产，没有明确旧服务合同的承继。工作卡在这里，等你拿主意。\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "国企公共服务承继：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：重组方案只列总资产，没有明确旧服务合同的承继。工作卡在这里，等你拿主意。\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，把双方分歧说清楚",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "国企公共服务承继：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：重组方案只列总资产，没有明确旧服务合同的承继。工作卡在这里，等你拿主意。\n依据：服务合同、重组条款与履行记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，把双方分歧说清楚",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省属公共服务企业改革评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：重组方案只列总资产，没有明确旧服务合同的承继。工作卡在这里，等你拿主意。\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，把双方分歧说清楚",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央企业公共服务承继规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：重组方案只列总资产，没有明确旧服务合同的承继。工作卡在这里，等你拿主意。\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，把双方分歧说清楚",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、重组条款与履行记录",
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
    "text": "督促企业明确承继责任，不由监管机关代替企业履约，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "fsr.F4.2.4",
  "title": "国企公共服务承继：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：重组方案只列总资产，没有明确旧服务合同的承继。这周还得说明情况，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "国企公共服务承继：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：重组方案只列总资产，没有明确旧服务合同的承继。这周还得说明情况，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，如实说明还没弄清的地方",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "国企公共服务承继：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：重组方案只列总资产，没有明确旧服务合同的承继。这周还得说明情况，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，如实说明还没弄清的地方",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省属公共服务企业改革评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：重组方案只列总资产，没有明确旧服务合同的承继。这周还得说明情况，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，如实说明还没弄清的地方",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央企业公共服务承继规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：重组方案只列总资产，没有明确旧服务合同的承继。这周还得说明情况，你准备怎么办？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，如实说明还没弄清的地方",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、重组条款与履行记录",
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
    "text": "督促企业明确承继责任，不由监管机关代替企业履约，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "fsr.F4.2.5",
  "title": "国企公共服务承继：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：重组方案只列总资产，没有明确旧服务合同的承继。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "国企公共服务承继：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：重组方案只列总资产，没有明确旧服务合同的承继。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、重组条款与履行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，没做完就继续处理",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "国企公共服务承继：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：重组方案只列总资产，没有明确旧服务合同的承继。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、重组条款与履行记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，没做完就继续处理",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省属公共服务企业改革评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：重组方案只列总资产，没有明确旧服务合同的承继。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，没做完就继续处理",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、重组条款与履行记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央企业公共服务承继规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：重组方案只列总资产，没有明确旧服务合同的承继。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、重组条款与履行记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "督促企业明确承继责任，不由监管机关代替企业履约，没做完就继续处理",
     "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、重组条款与履行记录",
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
    "text": "督促企业明确承继责任，不由监管机关代替企业履约，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障承继责任无争议的必要服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "power.F4.3.0",
  "title": "电网工程采购：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：验收只取到货照片，没有验证合同中的功能。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "电网工程采购：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：验收只取到货照片，没有验证合同中的功能。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "电网工程采购：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：验收只取到货照片，没有验证合同中的功能。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级电网工程监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：验收只取到货照片，没有验证合同中的功能。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家电网工程采购规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：验收只取到货照片，没有验证合同中的功能。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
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
    "text": "按合同核实功能与付款条件，未验部分不作合格结论",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "power.F4.3.1",
  "title": "电网工程采购：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：验收只取到货照片，没有验证合同中的功能。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "电网工程采购：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：验收只取到货照片，没有验证合同中的功能。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，再安排剩下的工作",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "电网工程采购：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：验收只取到货照片，没有验证合同中的功能。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与交接凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，再安排剩下的工作",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级电网工程监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：验收只取到货照片，没有验证合同中的功能。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，再安排剩下的工作",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家电网工程采购规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：验收只取到货照片，没有验证合同中的功能。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，再安排剩下的工作",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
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
    "text": "按合同核实功能与付款条件，未验部分不作合格结论，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "power.F4.3.2",
  "title": "电网工程采购：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：验收只取到货照片，没有验证合同中的功能。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "电网工程采购：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：验收只取到货照片，没有验证合同中的功能。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，回头问问是否真的解决",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "电网工程采购：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：验收只取到货照片，没有验证合同中的功能。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与交接凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，回头问问是否真的解决",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级电网工程监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：验收只取到货照片，没有验证合同中的功能。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，回头问问是否真的解决",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家电网工程采购规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：验收只取到货照片，没有验证合同中的功能。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，回头问问是否真的解决",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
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
  "cluster": "supply",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "按合同核实功能与付款条件，未验部分不作合格结论，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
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
   "line": "power",
   "index": 3,
   "kind": 2,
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
  "id": "power.F4.3.3",
  "title": "电网工程采购：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：验收只取到货照片，没有验证合同中的功能。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "电网工程采购：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：验收只取到货照片，没有验证合同中的功能。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，把双方分歧说清楚",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "电网工程采购：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：验收只取到货照片，没有验证合同中的功能。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与交接凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，把双方分歧说清楚",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级电网工程监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：验收只取到货照片，没有验证合同中的功能。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，把双方分歧说清楚",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家电网工程采购规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：验收只取到货照片，没有验证合同中的功能。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，把双方分歧说清楚",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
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
    "text": "按合同核实功能与付款条件，未验部分不作合格结论，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "power.F4.3.4",
  "title": "电网工程采购：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：验收只取到货照片，没有验证合同中的功能。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "电网工程采购：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：验收只取到货照片，没有验证合同中的功能。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，如实说明还没弄清的地方",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "电网工程采购：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：验收只取到货照片，没有验证合同中的功能。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，如实说明还没弄清的地方",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级电网工程监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：验收只取到货照片，没有验证合同中的功能。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，如实说明还没弄清的地方",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家电网工程采购规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：验收只取到货照片，没有验证合同中的功能。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，如实说明还没弄清的地方",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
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
    "text": "按合同核实功能与付款条件，未验部分不作合格结论，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "power.F4.3.5",
  "title": "电网工程采购：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：验收只取到货照片，没有验证合同中的功能。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "电网工程采购：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：验收只取到货照片，没有验证合同中的功能。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与交接凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，没做完就继续处理",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "电网工程采购：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：验收只取到货照片，没有验证合同中的功能。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与交接凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，没做完就继续处理",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级电网工程监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：验收只取到货照片，没有验证合同中的功能。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，没做完就继续处理",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家电网工程采购规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：验收只取到货照片，没有验证合同中的功能。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与交接凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实功能与付款条件，未验部分不作合格结论，没做完就继续处理",
     "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与交接凭证",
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
    "text": "按合同核实功能与付款条件，未验部分不作合格结论，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立验证的设备；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "agri.F4.3.0",
  "title": "农机社会化服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：可服务能力包含尚未检修的机具。这周就要答复，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "农机社会化服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：可服务能力包含尚未检修的机具。这周就要答复，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "农机社会化服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：可服务能力包含尚未检修的机具。这周就要答复，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域农业服务保障：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：可服务能力包含尚未检修的机具。这周就要答复，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省农机作业协作：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：可服务能力包含尚未检修的机具。这周就要答复，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "机具状态、合同范围与调度记录",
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
    "text": "核实有效能力和服务责任，依法衔接替代资源",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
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
   "line": "agri",
   "index": 3,
   "kind": 0,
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
  "id": "agri.F4.3.1",
  "title": "农机社会化服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：可服务能力包含尚未检修的机具。人手只够做一部分，你打算怎么安排？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "农机社会化服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：可服务能力包含尚未检修的机具。人手只够做一部分，你打算怎么安排？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，再安排剩下的工作",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "农机社会化服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：可服务能力包含尚未检修的机具。人手只够做一部分，你打算怎么安排？\n依据：机具状态、合同范围与调度记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，再安排剩下的工作",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域农业服务保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：可服务能力包含尚未检修的机具。人手只够做一部分，你打算怎么安排？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，再安排剩下的工作",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省农机作业协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：可服务能力包含尚未检修的机具。人手只够做一部分，你打算怎么安排？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，再安排剩下的工作",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "机具状态、合同范围与调度记录",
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
    "text": "核实有效能力和服务责任，依法衔接替代资源，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  ]
 },
 {
  "id": "agri.F4.3.3",
  "title": "农机社会化服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：可服务能力包含尚未检修的机具。工作卡在这里，等你拿主意。\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "农机社会化服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：可服务能力包含尚未检修的机具。工作卡在这里，等你拿主意。\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，把双方分歧说清楚",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "农机社会化服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：可服务能力包含尚未检修的机具。工作卡在这里，等你拿主意。\n依据：机具状态、合同范围与调度记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，把双方分歧说清楚",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域农业服务保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：可服务能力包含尚未检修的机具。工作卡在这里，等你拿主意。\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，把双方分歧说清楚",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省农机作业协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：可服务能力包含尚未检修的机具。工作卡在这里，等你拿主意。\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，把双方分歧说清楚",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "机具状态、合同范围与调度记录",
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
    "text": "核实有效能力和服务责任，依法衔接替代资源，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "agri.F4.3.4",
  "title": "农机社会化服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：可服务能力包含尚未检修的机具。这周还得说明情况，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "农机社会化服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：可服务能力包含尚未检修的机具。这周还得说明情况，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，如实说明还没弄清的地方",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "农机社会化服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：可服务能力包含尚未检修的机具。这周还得说明情况，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，如实说明还没弄清的地方",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域农业服务保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：可服务能力包含尚未检修的机具。这周还得说明情况，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，如实说明还没弄清的地方",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省农机作业协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：可服务能力包含尚未检修的机具。这周还得说明情况，你准备怎么办？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，如实说明还没弄清的地方",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "机具状态、合同范围与调度记录",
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
    "text": "核实有效能力和服务责任，依法衔接替代资源，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "agri.F4.3.5",
  "title": "农机社会化服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：可服务能力包含尚未检修的机具。有人建议先算完成、以后再补，你会怎么选？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "农机社会化服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：可服务能力包含尚未检修的机具。有人建议先算完成、以后再补，你会怎么选？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，没做完就继续处理",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "农机社会化服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：可服务能力包含尚未检修的机具。有人建议先算完成、以后再补，你会怎么选？\n依据：机具状态、合同范围与调度记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，没做完就继续处理",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域农业服务保障：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：可服务能力包含尚未检修的机具。有人建议先算完成、以后再补，你会怎么选？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，没做完就继续处理",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省农机作业协作：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：可服务能力包含尚未检修的机具。有人建议先算完成、以后再补，你会怎么选？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，没做完就继续处理",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "机具状态、合同范围与调度记录",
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
    "text": "核实有效能力和服务责任，依法衔接替代资源，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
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
   "line": "agri",
   "index": 3,
   "kind": 5,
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
  ]
 },
 {
  "id": "agri.F4.4.0",
  "title": "帮扶资产管理：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：资产已移交但收益和维护责任没有落实。这周就要答复，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "帮扶资产管理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：资产已移交但收益和维护责任没有落实。这周就要答复，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "帮扶资产管理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：资产已移交但收益和维护责任没有落实。这周就要答复，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域乡村帮扶资产监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：资产已移交但收益和维护责任没有落实。这周就要答复，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国帮扶资产管理制度：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：资产已移交但收益和维护责任没有落实。这周就要答复，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "产权资料、移交协议与收益台账",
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
    "text": "划清管护和收益责任，不以移交文件代替持续运营",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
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
   "line": "agri",
   "index": 4,
   "kind": 0,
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
  "id": "agri.F4.4.1",
  "title": "帮扶资产管理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：资产已移交但收益和维护责任没有落实。人手只够做一部分，你打算怎么安排？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "帮扶资产管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资产已移交但收益和维护责任没有落实。人手只够做一部分，你打算怎么安排？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，再安排剩下的工作",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "帮扶资产管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资产已移交但收益和维护责任没有落实。人手只够做一部分，你打算怎么安排？\n依据：产权资料、移交协议与收益台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，再安排剩下的工作",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域乡村帮扶资产监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资产已移交但收益和维护责任没有落实。人手只够做一部分，你打算怎么安排？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，再安排剩下的工作",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国帮扶资产管理制度：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资产已移交但收益和维护责任没有落实。人手只够做一部分，你打算怎么安排？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，再安排剩下的工作",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "产权资料、移交协议与收益台账",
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
    "text": "划清管护和收益责任，不以移交文件代替持续运营，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "agri.F4.4.2",
  "title": "帮扶资产管理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资产已移交但收益和维护责任没有落实。你准备怎么向对方说明情况？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "帮扶资产管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资产已移交但收益和维护责任没有落实。你准备怎么向对方说明情况？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，回头问问是否真的解决",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "帮扶资产管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资产已移交但收益和维护责任没有落实。你准备怎么向对方说明情况？\n依据：产权资料、移交协议与收益台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，回头问问是否真的解决",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域乡村帮扶资产监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：资产已移交但收益和维护责任没有落实。你准备怎么向对方说明情况？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，回头问问是否真的解决",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国帮扶资产管理制度：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：资产已移交但收益和维护责任没有落实。你准备怎么向对方说明情况？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，回头问问是否真的解决",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "产权资料、移交协议与收益台账",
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
    "text": "划清管护和收益责任，不以移交文件代替持续运营，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "agri.F4.4.3",
  "title": "帮扶资产管理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：资产已移交但收益和维护责任没有落实。工作卡在这里，等你拿主意。\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "帮扶资产管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资产已移交但收益和维护责任没有落实。工作卡在这里，等你拿主意。\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，把双方分歧说清楚",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "帮扶资产管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资产已移交但收益和维护责任没有落实。工作卡在这里，等你拿主意。\n依据：产权资料、移交协议与收益台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，把双方分歧说清楚",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域乡村帮扶资产监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资产已移交但收益和维护责任没有落实。工作卡在这里，等你拿主意。\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，把双方分歧说清楚",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国帮扶资产管理制度：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资产已移交但收益和维护责任没有落实。工作卡在这里，等你拿主意。\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，把双方分歧说清楚",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产权资料、移交协议与收益台账",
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
    "text": "划清管护和收益责任，不以移交文件代替持续运营，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "agri.F4.4.4",
  "title": "帮扶资产管理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：资产已移交但收益和维护责任没有落实。这周还得说明情况，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "帮扶资产管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资产已移交但收益和维护责任没有落实。这周还得说明情况，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，如实说明还没弄清的地方",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "帮扶资产管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资产已移交但收益和维护责任没有落实。这周还得说明情况，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，如实说明还没弄清的地方",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域乡村帮扶资产监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资产已移交但收益和维护责任没有落实。这周还得说明情况，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，如实说明还没弄清的地方",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国帮扶资产管理制度：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资产已移交但收益和维护责任没有落实。这周还得说明情况，你准备怎么办？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，如实说明还没弄清的地方",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产权资料、移交协议与收益台账",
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
    "text": "划清管护和收益责任，不以移交文件代替持续运营，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "agri.F4.4.5",
  "title": "帮扶资产管理：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：资产已移交但收益和维护责任没有落实。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "帮扶资产管理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：资产已移交但收益和维护责任没有落实。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、移交协议与收益台账。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，没做完就继续处理",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "帮扶资产管理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：资产已移交但收益和维护责任没有落实。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、移交协议与收益台账。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，没做完就继续处理",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域乡村帮扶资产监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：资产已移交但收益和维护责任没有落实。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，没做完就继续处理",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "产权资料、移交协议与收益台账",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国帮扶资产管理制度：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：资产已移交但收益和维护责任没有落实。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、移交协议与收益台账。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "划清管护和收益责任，不以移交文件代替持续运营，没做完就继续处理",
     "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "产权资料、移交协议与收益台账",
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
    "text": "划清管护和收益责任，不以移交文件代替持续运营，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清权属与运营责任明确的资产；剩下的约好谁来做、什么时候做",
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
   "line": "agri",
   "index": 4,
   "kind": 5,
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
  ]
 },
 {
  "id": "govOffice.F4.4.0",
  "title": "公务保障合同：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：履约记录缺关键服务时段，付款依据只有签收页。这周就要答复，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公务保障合同：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：履约记录缺关键服务时段，付款依据只有签收页。这周就要答复，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公务保障合同：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：履约记录缺关键服务时段，付款依据只有签收页。这周就要答复，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关服务保障监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：履约记录缺关键服务时段，付款依据只有签收页。这周就要答复，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关服务保障规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：履约记录缺关键服务时段，付款依据只有签收页。这周就要答复，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、履约日志与验收记录",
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
    "text": "按合同核实服务与支付条件，缺证部分不确认完成",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "govOffice.F4.4.1",
  "title": "公务保障合同：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：履约记录缺关键服务时段，付款依据只有签收页。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公务保障合同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：履约记录缺关键服务时段，付款依据只有签收页。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，再安排剩下的工作",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公务保障合同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：履约记录缺关键服务时段，付款依据只有签收页。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履约日志与验收记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，再安排剩下的工作",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关服务保障监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：履约记录缺关键服务时段，付款依据只有签收页。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，再安排剩下的工作",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关服务保障规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：履约记录缺关键服务时段，付款依据只有签收页。人手只够做一部分，你打算怎么安排？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，再安排剩下的工作",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、履约日志与验收记录",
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
    "text": "按合同核实服务与支付条件，缺证部分不确认完成，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "govOffice.F4.4.3",
  "title": "公务保障合同：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：履约记录缺关键服务时段，付款依据只有签收页。工作卡在这里，等你拿主意。\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公务保障合同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：履约记录缺关键服务时段，付款依据只有签收页。工作卡在这里，等你拿主意。\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，把双方分歧说清楚",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公务保障合同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：履约记录缺关键服务时段，付款依据只有签收页。工作卡在这里，等你拿主意。\n依据：服务合同、履约日志与验收记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，把双方分歧说清楚",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关服务保障监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：履约记录缺关键服务时段，付款依据只有签收页。工作卡在这里，等你拿主意。\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，把双方分歧说清楚",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关服务保障规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：履约记录缺关键服务时段，付款依据只有签收页。工作卡在这里，等你拿主意。\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，把双方分歧说清楚",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、履约日志与验收记录",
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
    "text": "按合同核实服务与支付条件，缺证部分不确认完成，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "govOffice.F4.4.4",
  "title": "公务保障合同：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：履约记录缺关键服务时段，付款依据只有签收页。这周还得说明情况，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "公务保障合同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：履约记录缺关键服务时段，付款依据只有签收页。这周还得说明情况，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，如实说明还没弄清的地方",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公务保障合同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：履约记录缺关键服务时段，付款依据只有签收页。这周还得说明情况，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，如实说明还没弄清的地方",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关服务保障监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：履约记录缺关键服务时段，付款依据只有签收页。这周还得说明情况，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，如实说明还没弄清的地方",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关服务保障规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：履约记录缺关键服务时段，付款依据只有签收页。这周还得说明情况，你准备怎么办？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，如实说明还没弄清的地方",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、履约日志与验收记录",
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
    "text": "按合同核实服务与支付条件，缺证部分不确认完成，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "govOffice.F4.4.5",
  "title": "公务保障合同：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：履约记录缺关键服务时段，付款依据只有签收页。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "公务保障合同：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：履约记录缺关键服务时段，付款依据只有签收页。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，没做完就继续处理",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公务保障合同：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：履约记录缺关键服务时段，付款依据只有签收页。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履约日志与验收记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，没做完就继续处理",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关服务保障监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：履约记录缺关键服务时段，付款依据只有签收页。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，没做完就继续处理",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关服务保障规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：履约记录缺关键服务时段，付款依据只有签收页。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，没做完就继续处理",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、履约日志与验收记录",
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
    "text": "按合同核实服务与支付条件，缺证部分不确认完成，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "cyber.F4.1.0",
  "title": "网络安全保障：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：防护报告只列部署数量，关键恢复测试没有完成。这周就要答复，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "网络安全保障：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：防护报告只列部署数量，关键恢复测试没有完成。这周就要答复，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "网络安全保障：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：防护报告只列部署数量，关键恢复测试没有完成。这周就要答复，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域网络安全协作：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：防护报告只列部署数量，关键恢复测试没有完成。这周就要答复，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省网络安全保障机制：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：防护报告只列部署数量，关键恢复测试没有完成。这周就要答复，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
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
    "text": "核实防护和恢复能力，按职责衔接整改",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "cyber.F4.1.1",
  "title": "网络安全保障：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：防护报告只列部署数量，关键恢复测试没有完成。人手只够做一部分，你打算怎么安排？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "网络安全保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：防护报告只列部署数量，关键恢复测试没有完成。人手只够做一部分，你打算怎么安排？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，再安排剩下的工作",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "网络安全保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：防护报告只列部署数量，关键恢复测试没有完成。人手只够做一部分，你打算怎么安排？\n依据：资产目录、恢复测试与风险清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，再安排剩下的工作",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域网络安全协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：防护报告只列部署数量，关键恢复测试没有完成。人手只够做一部分，你打算怎么安排？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，再安排剩下的工作",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省网络安全保障机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：防护报告只列部署数量，关键恢复测试没有完成。人手只够做一部分，你打算怎么安排？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，再安排剩下的工作",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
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
    "text": "核实防护和恢复能力，按职责衔接整改，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "cyber.F4.1.3",
  "title": "网络安全保障：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：防护报告只列部署数量，关键恢复测试没有完成。工作卡在这里，等你拿主意。\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "网络安全保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：防护报告只列部署数量，关键恢复测试没有完成。工作卡在这里，等你拿主意。\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，把双方分歧说清楚",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "网络安全保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：防护报告只列部署数量，关键恢复测试没有完成。工作卡在这里，等你拿主意。\n依据：资产目录、恢复测试与风险清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，把双方分歧说清楚",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域网络安全协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：防护报告只列部署数量，关键恢复测试没有完成。工作卡在这里，等你拿主意。\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，把双方分歧说清楚",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省网络安全保障机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：防护报告只列部署数量，关键恢复测试没有完成。工作卡在这里，等你拿主意。\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，把双方分歧说清楚",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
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
    "text": "核实防护和恢复能力，按职责衔接整改，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "cyber.F4.1.4",
  "title": "网络安全保障：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：防护报告只列部署数量，关键恢复测试没有完成。这周还得说明情况，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "网络安全保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：防护报告只列部署数量，关键恢复测试没有完成。这周还得说明情况，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，如实说明还没弄清的地方",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "网络安全保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：防护报告只列部署数量，关键恢复测试没有完成。这周还得说明情况，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，如实说明还没弄清的地方",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域网络安全协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：防护报告只列部署数量，关键恢复测试没有完成。这周还得说明情况，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，如实说明还没弄清的地方",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省网络安全保障机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：防护报告只列部署数量，关键恢复测试没有完成。这周还得说明情况，你准备怎么办？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，如实说明还没弄清的地方",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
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
    "text": "核实防护和恢复能力，按职责衔接整改，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "cyber.F4.1.5",
  "title": "网络安全保障：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：防护报告只列部署数量，关键恢复测试没有完成。有人建议先算完成、以后再补，你会怎么选？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "网络安全保障：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：防护报告只列部署数量，关键恢复测试没有完成。有人建议先算完成、以后再补，你会怎么选？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，没做完就继续处理",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "网络安全保障：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：防护报告只列部署数量，关键恢复测试没有完成。有人建议先算完成、以后再补，你会怎么选？\n依据：资产目录、恢复测试与风险清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，没做完就继续处理",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域网络安全协作：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：防护报告只列部署数量，关键恢复测试没有完成。有人建议先算完成、以后再补，你会怎么选？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，没做完就继续处理",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省网络安全保障机制：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：防护报告只列部署数量，关键恢复测试没有完成。有人建议先算完成、以后再补，你会怎么选？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，没做完就继续处理",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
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
    "text": "核实防护和恢复能力，按职责衔接整改，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "culture.F4.5.0",
  "title": "文化扶持资金效果：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：投入统计没有区分在建和已形成服务的成果。这周就要答复，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文化扶持资金效果：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：投入统计没有区分在建和已形成服务的成果。这周就要答复，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文化扶持资金效果：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：投入统计没有区分在建和已形成服务的成果。这周就要答复，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级文化产业评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：投入统计没有区分在建和已形成服务的成果。这周就要答复，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家文化产业扶持标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：投入统计没有区分在建和已形成服务的成果。这周就要答复，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "项目合同、建设记录与服务证明",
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
    "text": "分开投入和实际效果，按规则提出评价意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "culture.F4.5.1",
  "title": "文化扶持资金效果：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：投入统计没有区分在建和已形成服务的成果。人手只够做一部分，你打算怎么安排？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文化扶持资金效果：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投入统计没有区分在建和已形成服务的成果。人手只够做一部分，你打算怎么安排？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，再安排剩下的工作",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文化扶持资金效果：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投入统计没有区分在建和已形成服务的成果。人手只够做一部分，你打算怎么安排？\n依据：项目合同、建设记录与服务证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，再安排剩下的工作",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级文化产业评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投入统计没有区分在建和已形成服务的成果。人手只够做一部分，你打算怎么安排？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，再安排剩下的工作",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家文化产业扶持标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投入统计没有区分在建和已形成服务的成果。人手只够做一部分，你打算怎么安排？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，再安排剩下的工作",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "项目合同、建设记录与服务证明",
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
    "text": "分开投入和实际效果，按规则提出评价意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "culture.F4.5.2",
  "title": "文化扶持资金效果：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投入统计没有区分在建和已形成服务的成果。你准备怎么向对方说明情况？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "文化扶持资金效果：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投入统计没有区分在建和已形成服务的成果。你准备怎么向对方说明情况？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，回头问问是否真的解决",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "文化扶持资金效果：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投入统计没有区分在建和已形成服务的成果。你准备怎么向对方说明情况？\n依据：项目合同、建设记录与服务证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，回头问问是否真的解决",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级文化产业评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投入统计没有区分在建和已形成服务的成果。你准备怎么向对方说明情况？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，回头问问是否真的解决",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家文化产业扶持标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投入统计没有区分在建和已形成服务的成果。你准备怎么向对方说明情况？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，回头问问是否真的解决",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "项目合同、建设记录与服务证明",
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
    "text": "分开投入和实际效果，按规则提出评价意见，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  ]
 },
 {
  "id": "culture.F4.5.3",
  "title": "文化扶持资金效果：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：投入统计没有区分在建和已形成服务的成果。工作卡在这里，等你拿主意。\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "文化扶持资金效果：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投入统计没有区分在建和已形成服务的成果。工作卡在这里，等你拿主意。\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，把双方分歧说清楚",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "文化扶持资金效果：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投入统计没有区分在建和已形成服务的成果。工作卡在这里，等你拿主意。\n依据：项目合同、建设记录与服务证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，把双方分歧说清楚",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级文化产业评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投入统计没有区分在建和已形成服务的成果。工作卡在这里，等你拿主意。\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，把双方分歧说清楚",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家文化产业扶持标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投入统计没有区分在建和已形成服务的成果。工作卡在这里，等你拿主意。\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，把双方分歧说清楚",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "项目合同、建设记录与服务证明",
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
    "text": "分开投入和实际效果，按规则提出评价意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "culture.F4.5.4",
  "title": "文化扶持资金效果：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：投入统计没有区分在建和已形成服务的成果。这周还得说明情况，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "文化扶持资金效果：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投入统计没有区分在建和已形成服务的成果。这周还得说明情况，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，如实说明还没弄清的地方",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "文化扶持资金效果：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投入统计没有区分在建和已形成服务的成果。这周还得说明情况，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，如实说明还没弄清的地方",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级文化产业评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投入统计没有区分在建和已形成服务的成果。这周还得说明情况，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，如实说明还没弄清的地方",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家文化产业扶持标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投入统计没有区分在建和已形成服务的成果。这周还得说明情况，你准备怎么办？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，如实说明还没弄清的地方",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "项目合同、建设记录与服务证明",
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
    "text": "分开投入和实际效果，按规则提出评价意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "culture.F4.5.5",
  "title": "文化扶持资金效果：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：投入统计没有区分在建和已形成服务的成果。有人建议先算完成、以后再补，你会怎么选？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "文化扶持资金效果：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：投入统计没有区分在建和已形成服务的成果。有人建议先算完成、以后再补，你会怎么选？\n依据：项目合同、建设记录与服务证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，没做完就继续处理",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "文化扶持资金效果：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：投入统计没有区分在建和已形成服务的成果。有人建议先算完成、以后再补，你会怎么选？\n依据：项目合同、建设记录与服务证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，没做完就继续处理",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级文化产业评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：投入统计没有区分在建和已形成服务的成果。有人建议先算完成、以后再补，你会怎么选？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，没做完就继续处理",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "项目合同、建设记录与服务证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家文化产业扶持标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：投入统计没有区分在建和已形成服务的成果。有人建议先算完成、以后再补，你会怎么选？\n依据：项目合同、建设记录与服务证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开投入和实际效果，按规则提出评价意见，没做完就继续处理",
     "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "项目合同、建设记录与服务证明",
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
    "text": "分开投入和实际效果，按规则提出评价意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已有服务证明的成果；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "audit.F4.0.0",
  "title": "财政支出审计：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一支出在两个项目重复列账。这周就要答复，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "财政支出审计：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一支出在两个项目重复列账。这周就要答复，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "财政支出审计：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：同一支出在两个项目重复列账。这周就要答复，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级财政运行审计：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：同一支出在两个项目重复列账。这周就要答复，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央财政与转移支付审计：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：同一支出在两个项目重复列账。这周就要答复，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算依据、支付流水与项目边界",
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
    "text": "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "audit.F4.0.1",
  "title": "财政支出审计：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：同一支出在两个项目重复列账。人手只够做一部分，你打算怎么安排？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "财政支出审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一支出在两个项目重复列账。人手只够做一部分，你打算怎么安排？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，再安排剩下的工作",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "财政支出审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一支出在两个项目重复列账。人手只够做一部分，你打算怎么安排？\n依据：预算依据、支付流水与项目边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，再安排剩下的工作",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级财政运行审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一支出在两个项目重复列账。人手只够做一部分，你打算怎么安排？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，再安排剩下的工作",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央财政与转移支付审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一支出在两个项目重复列账。人手只够做一部分，你打算怎么安排？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，再安排剩下的工作",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算依据、支付流水与项目边界",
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
    "text": "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "audit.F4.0.2",
  "title": "财政支出审计：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一支出在两个项目重复列账。你准备怎么向对方说明情况？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "财政支出审计：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一支出在两个项目重复列账。你准备怎么向对方说明情况？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，回头问问是否真的解决",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "财政支出审计：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一支出在两个项目重复列账。你准备怎么向对方说明情况？\n依据：预算依据、支付流水与项目边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，回头问问是否真的解决",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级财政运行审计：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一支出在两个项目重复列账。你准备怎么向对方说明情况？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，回头问问是否真的解决",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央财政与转移支付审计：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一支出在两个项目重复列账。你准备怎么向对方说明情况？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，回头问问是否真的解决",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算依据、支付流水与项目边界",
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
    "text": "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 2,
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
  "id": "audit.F4.0.3",
  "title": "财政支出审计：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同一支出在两个项目重复列账。工作卡在这里，等你拿主意。\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "财政支出审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一支出在两个项目重复列账。工作卡在这里，等你拿主意。\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，把双方分歧说清楚",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "财政支出审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一支出在两个项目重复列账。工作卡在这里，等你拿主意。\n依据：预算依据、支付流水与项目边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，把双方分歧说清楚",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级财政运行审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一支出在两个项目重复列账。工作卡在这里，等你拿主意。\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，把双方分歧说清楚",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央财政与转移支付审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一支出在两个项目重复列账。工作卡在这里，等你拿主意。\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，把双方分歧说清楚",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算依据、支付流水与项目边界",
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
    "text": "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "audit.F4.0.4",
  "title": "财政支出审计：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：同一支出在两个项目重复列账。这周还得说明情况，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "财政支出审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一支出在两个项目重复列账。这周还得说明情况，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，如实说明还没弄清的地方",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "财政支出审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一支出在两个项目重复列账。这周还得说明情况，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，如实说明还没弄清的地方",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级财政运行审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一支出在两个项目重复列账。这周还得说明情况，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，如实说明还没弄清的地方",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央财政与转移支付审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一支出在两个项目重复列账。这周还得说明情况，你准备怎么办？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，如实说明还没弄清的地方",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算依据、支付流水与项目边界",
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
    "text": "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "audit.F4.0.5",
  "title": "财政支出审计：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一支出在两个项目重复列账。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "财政支出审计：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一支出在两个项目重复列账。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、支付流水与项目边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，没做完就继续处理",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "财政支出审计：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：同一支出在两个项目重复列账。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、支付流水与项目边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，没做完就继续处理",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级财政运行审计：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：同一支出在两个项目重复列账。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，没做完就继续处理",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算依据、支付流水与项目边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央财政与转移支付审计：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：同一支出在两个项目重复列账。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、支付流水与项目边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，没做完就继续处理",
     "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算依据、支付流水与项目边界",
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
    "text": "查明真实支出与责任，依法出具审计意见，不代替付款机关拨款，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清流水和用途明确的支出；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "audit.F4.1.0",
  "title": "经济责任审计：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：报告把任期前后事项混算，责任时段未区分。这周就要答复，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "经济责任审计：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：报告把任期前后事项混算，责任时段未区分。这周就要答复，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "经济责任审计：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：报告把任期前后事项混算，责任时段未区分。这周就要答复，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域领导经济责任审计：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：报告把任期前后事项混算，责任时段未区分。这周就要答复，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央管理单位经济责任审计：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：报告把任期前后事项混算，责任时段未区分。这周就要答复，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任职时点、决策记录与支付期间",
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
    "text": "依法区分责任时段和参与事实，证据不足不预定个人责任",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "audit.F4.1.1",
  "title": "经济责任审计：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：报告把任期前后事项混算，责任时段未区分。人手只够做一部分，你打算怎么安排？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "经济责任审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告把任期前后事项混算，责任时段未区分。人手只够做一部分，你打算怎么安排？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，再安排剩下的工作",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "经济责任审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告把任期前后事项混算，责任时段未区分。人手只够做一部分，你打算怎么安排？\n依据：任职时点、决策记录与支付期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，再安排剩下的工作",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域领导经济责任审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告把任期前后事项混算，责任时段未区分。人手只够做一部分，你打算怎么安排？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，再安排剩下的工作",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央管理单位经济责任审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告把任期前后事项混算，责任时段未区分。人手只够做一部分，你打算怎么安排？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，再安排剩下的工作",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任职时点、决策记录与支付期间",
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
    "text": "依法区分责任时段和参与事实，证据不足不预定个人责任，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "audit.F4.1.3",
  "title": "经济责任审计：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：报告把任期前后事项混算，责任时段未区分。工作卡在这里，等你拿主意。\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "经济责任审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告把任期前后事项混算，责任时段未区分。工作卡在这里，等你拿主意。\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，把双方分歧说清楚",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "经济责任审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告把任期前后事项混算，责任时段未区分。工作卡在这里，等你拿主意。\n依据：任职时点、决策记录与支付期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，把双方分歧说清楚",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域领导经济责任审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告把任期前后事项混算，责任时段未区分。工作卡在这里，等你拿主意。\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，把双方分歧说清楚",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央管理单位经济责任审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告把任期前后事项混算，责任时段未区分。工作卡在这里，等你拿主意。\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，把双方分歧说清楚",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任职时点、决策记录与支付期间",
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
    "text": "依法区分责任时段和参与事实，证据不足不预定个人责任，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "audit.F4.1.4",
  "title": "经济责任审计：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：报告把任期前后事项混算，责任时段未区分。这周还得说明情况，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "经济责任审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告把任期前后事项混算，责任时段未区分。这周还得说明情况，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，如实说明还没弄清的地方",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "经济责任审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告把任期前后事项混算，责任时段未区分。这周还得说明情况，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，如实说明还没弄清的地方",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域领导经济责任审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告把任期前后事项混算，责任时段未区分。这周还得说明情况，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，如实说明还没弄清的地方",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央管理单位经济责任审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告把任期前后事项混算，责任时段未区分。这周还得说明情况，你准备怎么办？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，如实说明还没弄清的地方",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任职时点、决策记录与支付期间",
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
    "text": "依法区分责任时段和参与事实，证据不足不预定个人责任，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "audit.F4.1.5",
  "title": "经济责任审计：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：报告把任期前后事项混算，责任时段未区分。有人建议先算完成、以后再补，你会怎么选？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "经济责任审计：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：报告把任期前后事项混算，责任时段未区分。有人建议先算完成、以后再补，你会怎么选？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，没做完就继续处理",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "经济责任审计：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：报告把任期前后事项混算，责任时段未区分。有人建议先算完成、以后再补，你会怎么选？\n依据：任职时点、决策记录与支付期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，没做完就继续处理",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域领导经济责任审计：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：报告把任期前后事项混算，责任时段未区分。有人建议先算完成、以后再补，你会怎么选？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，没做完就继续处理",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央管理单位经济责任审计：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：报告把任期前后事项混算，责任时段未区分。有人建议先算完成、以后再补，你会怎么选？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，没做完就继续处理",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任职时点、决策记录与支付期间",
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
    "text": "依法区分责任时段和参与事实，证据不足不预定个人责任，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "audit.F4.2.0",
  "title": "投资项目审计：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：变更签证缺少实际计量证明。这周就要答复，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "投资项目审计：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：变更签证缺少实际计量证明。这周就要答复，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "投资项目审计：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：变更签证缺少实际计量证明。这周就要答复，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级重大投资审计：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：变更签证缺少实际计量证明。这周就要答复，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家重大投资项目审计：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：变更签证缺少实际计量证明。这周就要答复，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "合同范围、变更记录与计量依据",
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
    "text": "核实工程量和支付依据，按审计权限提出纠正意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "audit.F4.2.1",
  "title": "投资项目审计：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：变更签证缺少实际计量证明。人手只够做一部分，你打算怎么安排？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "投资项目审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：变更签证缺少实际计量证明。人手只够做一部分，你打算怎么安排？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，再安排剩下的工作",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "投资项目审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：变更签证缺少实际计量证明。人手只够做一部分，你打算怎么安排？\n依据：合同范围、变更记录与计量依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，再安排剩下的工作",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级重大投资审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：变更签证缺少实际计量证明。人手只够做一部分，你打算怎么安排？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，再安排剩下的工作",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家重大投资项目审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：变更签证缺少实际计量证明。人手只够做一部分，你打算怎么安排？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，再安排剩下的工作",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "合同范围、变更记录与计量依据",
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
    "text": "核实工程量和支付依据，按审计权限提出纠正意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "audit.F4.2.3",
  "title": "投资项目审计：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：变更签证缺少实际计量证明。工作卡在这里，等你拿主意。\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "投资项目审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：变更签证缺少实际计量证明。工作卡在这里，等你拿主意。\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，把双方分歧说清楚",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "投资项目审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：变更签证缺少实际计量证明。工作卡在这里，等你拿主意。\n依据：合同范围、变更记录与计量依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，把双方分歧说清楚",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级重大投资审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：变更签证缺少实际计量证明。工作卡在这里，等你拿主意。\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，把双方分歧说清楚",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家重大投资项目审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：变更签证缺少实际计量证明。工作卡在这里，等你拿主意。\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，把双方分歧说清楚",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "合同范围、变更记录与计量依据",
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
    "text": "核实工程量和支付依据，按审计权限提出纠正意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "audit.F4.2.4",
  "title": "投资项目审计：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：变更签证缺少实际计量证明。这周还得说明情况，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "投资项目审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：变更签证缺少实际计量证明。这周还得说明情况，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，如实说明还没弄清的地方",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "投资项目审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：变更签证缺少实际计量证明。这周还得说明情况，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，如实说明还没弄清的地方",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级重大投资审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：变更签证缺少实际计量证明。这周还得说明情况，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，如实说明还没弄清的地方",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家重大投资项目审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：变更签证缺少实际计量证明。这周还得说明情况，你准备怎么办？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，如实说明还没弄清的地方",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合同范围、变更记录与计量依据",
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
    "text": "核实工程量和支付依据，按审计权限提出纠正意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "audit.F4.2.5",
  "title": "投资项目审计：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：变更签证缺少实际计量证明。有人建议先算完成、以后再补，你会怎么选？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "投资项目审计：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：变更签证缺少实际计量证明。有人建议先算完成、以后再补，你会怎么选？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，没做完就继续处理",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "投资项目审计：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：变更签证缺少实际计量证明。有人建议先算完成、以后再补，你会怎么选？\n依据：合同范围、变更记录与计量依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，没做完就继续处理",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级重大投资审计：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：变更签证缺少实际计量证明。有人建议先算完成、以后再补，你会怎么选？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，没做完就继续处理",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家重大投资项目审计：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：变更签证缺少实际计量证明。有人建议先算完成、以后再补，你会怎么选？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，没做完就继续处理",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "合同范围、变更记录与计量依据",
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
    "text": "核实工程量和支付依据，按审计权限提出纠正意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "audit.F4.3.0",
  "title": "国有资产审计：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：账面处置记录没有对应实际交割。这周就要答复，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国有资产审计：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：账面处置记录没有对应实际交割。这周就要答复，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国有资产审计：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：账面处置记录没有对应实际交割。这周就要答复，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省属单位资产审计：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：账面处置记录没有对应实际交割。这周就要答复，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央单位国有资产审计：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：账面处置记录没有对应实际交割。这周就要答复，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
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
    "text": "核清资产去向与程序，依法提出审计意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "audit.F4.3.1",
  "title": "国有资产审计：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：账面处置记录没有对应实际交割。人手只够做一部分，你打算怎么安排？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国有资产审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：账面处置记录没有对应实际交割。人手只够做一部分，你打算怎么安排？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，再安排剩下的工作",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国有资产审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：账面处置记录没有对应实际交割。人手只够做一部分，你打算怎么安排？\n依据：产权资料、处置批准与交割凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，再安排剩下的工作",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省属单位资产审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：账面处置记录没有对应实际交割。人手只够做一部分，你打算怎么安排？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，再安排剩下的工作",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央单位国有资产审计：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：账面处置记录没有对应实际交割。人手只够做一部分，你打算怎么安排？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，再安排剩下的工作",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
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
    "text": "核清资产去向与程序，依法提出审计意见，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "audit.F4.3.2",
  "title": "国有资产审计：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：账面处置记录没有对应实际交割。你准备怎么向对方说明情况？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国有资产审计：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：账面处置记录没有对应实际交割。你准备怎么向对方说明情况？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，回头问问是否真的解决",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国有资产审计：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：账面处置记录没有对应实际交割。你准备怎么向对方说明情况？\n依据：产权资料、处置批准与交割凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，回头问问是否真的解决",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省属单位资产审计：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：账面处置记录没有对应实际交割。你准备怎么向对方说明情况？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，回头问问是否真的解决",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央单位国有资产审计：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：账面处置记录没有对应实际交割。你准备怎么向对方说明情况？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，回头问问是否真的解决",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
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
    "text": "核清资产去向与程序，依法提出审计意见，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 2,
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
  "id": "audit.F4.3.3",
  "title": "国有资产审计：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：账面处置记录没有对应实际交割。工作卡在这里，等你拿主意。\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "国有资产审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：账面处置记录没有对应实际交割。工作卡在这里，等你拿主意。\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，把双方分歧说清楚",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "国有资产审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：账面处置记录没有对应实际交割。工作卡在这里，等你拿主意。\n依据：产权资料、处置批准与交割凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，把双方分歧说清楚",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省属单位资产审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：账面处置记录没有对应实际交割。工作卡在这里，等你拿主意。\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，把双方分歧说清楚",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央单位国有资产审计：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：账面处置记录没有对应实际交割。工作卡在这里，等你拿主意。\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，把双方分歧说清楚",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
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
    "text": "核清资产去向与程序，依法提出审计意见，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "audit.F4.3.4",
  "title": "国有资产审计：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：账面处置记录没有对应实际交割。这周还得说明情况，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "国有资产审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：账面处置记录没有对应实际交割。这周还得说明情况，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，如实说明还没弄清的地方",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "国有资产审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：账面处置记录没有对应实际交割。这周还得说明情况，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，如实说明还没弄清的地方",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省属单位资产审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：账面处置记录没有对应实际交割。这周还得说明情况，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，如实说明还没弄清的地方",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央单位国有资产审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：账面处置记录没有对应实际交割。这周还得说明情况，你准备怎么办？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，如实说明还没弄清的地方",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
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
    "text": "核清资产去向与程序，依法提出审计意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "audit.F4.3.5",
  "title": "国有资产审计：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：账面处置记录没有对应实际交割。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "国有资产审计：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：账面处置记录没有对应实际交割。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、处置批准与交割凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，没做完就继续处理",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "国有资产审计：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：账面处置记录没有对应实际交割。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、处置批准与交割凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，没做完就继续处理",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省属单位资产审计：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：账面处置记录没有对应实际交割。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，没做完就继续处理",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央单位国有资产审计：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：账面处置记录没有对应实际交割。有人建议先算完成、以后再补，你会怎么选？\n依据：产权资料、处置批准与交割凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清资产去向与程序，依法提出审计意见，没做完就继续处理",
     "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "产权资料、处置批准与交割凭证",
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
    "text": "核清资产去向与程序，依法提出审计意见，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认资料与交割一致的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "npc.F4.0.0",
  "title": "预算审查服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：材料遗漏支出依据，准备稿替代表达表决意见。这周就要答复，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "预算审查服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：材料遗漏支出依据，准备稿替代表达表决意见。这周就要答复，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "预算审查服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：材料遗漏支出依据，准备稿替代表达表决意见。这周就要答复，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级预算审查监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：材料遗漏支出依据，准备稿替代表达表决意见。这周就要答复，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国预算审查监督规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：材料遗漏支出依据，准备稿替代表达表决意见。这周就要答复，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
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
    "text": "完整提供审查事实和问题，审议与表决依各自程序",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "npc.F4.0.1",
  "title": "预算审查服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：材料遗漏支出依据，准备稿替代表达表决意见。人手只够做一部分，你打算怎么安排？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "预算审查服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：材料遗漏支出依据，准备稿替代表达表决意见。人手只够做一部分，你打算怎么安排？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，再安排剩下的工作",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "预算审查服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：材料遗漏支出依据，准备稿替代表达表决意见。人手只够做一部分，你打算怎么安排？\n依据：预算依据、绩效目标与送审材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，再安排剩下的工作",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级预算审查监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：材料遗漏支出依据，准备稿替代表达表决意见。人手只够做一部分，你打算怎么安排？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，再安排剩下的工作",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国预算审查监督规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：材料遗漏支出依据，准备稿替代表达表决意见。人手只够做一部分，你打算怎么安排？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，再安排剩下的工作",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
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
    "text": "完整提供审查事实和问题，审议与表决依各自程序，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "npc.F4.0.3",
  "title": "预算审查服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：材料遗漏支出依据，准备稿替代表达表决意见。工作卡在这里，等你拿主意。\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "预算审查服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：材料遗漏支出依据，准备稿替代表达表决意见。工作卡在这里，等你拿主意。\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，把双方分歧说清楚",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "预算审查服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：材料遗漏支出依据，准备稿替代表达表决意见。工作卡在这里，等你拿主意。\n依据：预算依据、绩效目标与送审材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，把双方分歧说清楚",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级预算审查监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：材料遗漏支出依据，准备稿替代表达表决意见。工作卡在这里，等你拿主意。\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，把双方分歧说清楚",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国预算审查监督规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：材料遗漏支出依据，准备稿替代表达表决意见。工作卡在这里，等你拿主意。\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，把双方分歧说清楚",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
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
    "text": "完整提供审查事实和问题，审议与表决依各自程序，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "npc.F4.0.4",
  "title": "预算审查服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：材料遗漏支出依据，准备稿替代表达表决意见。这周还得说明情况，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "预算审查服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：材料遗漏支出依据，准备稿替代表达表决意见。这周还得说明情况，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，如实说明还没弄清的地方",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "预算审查服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：材料遗漏支出依据，准备稿替代表达表决意见。这周还得说明情况，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，如实说明还没弄清的地方",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级预算审查监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：材料遗漏支出依据，准备稿替代表达表决意见。这周还得说明情况，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，如实说明还没弄清的地方",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国预算审查监督规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：材料遗漏支出依据，准备稿替代表达表决意见。这周还得说明情况，你准备怎么办？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，如实说明还没弄清的地方",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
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
    "text": "完整提供审查事实和问题，审议与表决依各自程序，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "npc.F4.0.5",
  "title": "预算审查服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：材料遗漏支出依据，准备稿替代表达表决意见。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "预算审查服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：材料遗漏支出依据，准备稿替代表达表决意见。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，没做完就继续处理",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "预算审查服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：材料遗漏支出依据，准备稿替代表达表决意见。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、绩效目标与送审材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，没做完就继续处理",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级预算审查监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：材料遗漏支出依据，准备稿替代表达表决意见。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，没做完就继续处理",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国预算审查监督规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：材料遗漏支出依据，准备稿替代表达表决意见。有人建议先算完成、以后再补，你会怎么选？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，没做完就继续处理",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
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
    "text": "完整提供审查事实和问题，审议与表决依各自程序，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "court.F4.1.0",
  "title": "执行财物管理：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：财物交接缺少实际去向，到账与分配记录不符。这周就要答复，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "执行财物管理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：财物交接缺少实际去向，到账与分配记录不符。这周就要答复，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "执行财物管理：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：财物交接缺少实际去向，到账与分配记录不符。这周就要答复，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域执行财物监督：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：财物交接缺少实际去向，到账与分配记录不符。这周就要答复，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国执行财物管理规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：财物交接缺少实际去向，到账与分配记录不符。这周就要答复，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执行依据、交接清单与资金流水",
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
    "text": "依执行程序核实去向和权利，不以结案考核替代真实履行",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "court.F4.1.1",
  "title": "执行财物管理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：财物交接缺少实际去向，到账与分配记录不符。人手只够做一部分，你打算怎么安排？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "执行财物管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：财物交接缺少实际去向，到账与分配记录不符。人手只够做一部分，你打算怎么安排？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，再安排剩下的工作",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "执行财物管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：财物交接缺少实际去向，到账与分配记录不符。人手只够做一部分，你打算怎么安排？\n依据：执行依据、交接清单与资金流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，再安排剩下的工作",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域执行财物监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：财物交接缺少实际去向，到账与分配记录不符。人手只够做一部分，你打算怎么安排？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，再安排剩下的工作",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国执行财物管理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：财物交接缺少实际去向，到账与分配记录不符。人手只够做一部分，你打算怎么安排？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，再安排剩下的工作",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执行依据、交接清单与资金流水",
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
    "text": "依执行程序核实去向和权利，不以结案考核替代真实履行，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "court.F4.1.2",
  "title": "执行财物管理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：财物交接缺少实际去向，到账与分配记录不符。你准备怎么向对方说明情况？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "执行财物管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：财物交接缺少实际去向，到账与分配记录不符。你准备怎么向对方说明情况？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，回头问问是否真的解决",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "执行财物管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：财物交接缺少实际去向，到账与分配记录不符。你准备怎么向对方说明情况？\n依据：执行依据、交接清单与资金流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，回头问问是否真的解决",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域执行财物监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：财物交接缺少实际去向，到账与分配记录不符。你准备怎么向对方说明情况？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，回头问问是否真的解决",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国执行财物管理规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：财物交接缺少实际去向，到账与分配记录不符。你准备怎么向对方说明情况？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，回头问问是否真的解决",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执行依据、交接清单与资金流水",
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
    "text": "依执行程序核实去向和权利，不以结案考核替代真实履行，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "court.F4.1.3",
  "title": "执行财物管理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：财物交接缺少实际去向，到账与分配记录不符。工作卡在这里，等你拿主意。\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "执行财物管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：财物交接缺少实际去向，到账与分配记录不符。工作卡在这里，等你拿主意。\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，把双方分歧说清楚",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "执行财物管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：财物交接缺少实际去向，到账与分配记录不符。工作卡在这里，等你拿主意。\n依据：执行依据、交接清单与资金流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，把双方分歧说清楚",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域执行财物监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：财物交接缺少实际去向，到账与分配记录不符。工作卡在这里，等你拿主意。\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，把双方分歧说清楚",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国执行财物管理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：财物交接缺少实际去向，到账与分配记录不符。工作卡在这里，等你拿主意。\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，把双方分歧说清楚",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执行依据、交接清单与资金流水",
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
    "text": "依执行程序核实去向和权利，不以结案考核替代真实履行，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "court.F4.1.4",
  "title": "执行财物管理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：财物交接缺少实际去向，到账与分配记录不符。这周还得说明情况，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "执行财物管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：财物交接缺少实际去向，到账与分配记录不符。这周还得说明情况，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，如实说明还没弄清的地方",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "执行财物管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：财物交接缺少实际去向，到账与分配记录不符。这周还得说明情况，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，如实说明还没弄清的地方",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域执行财物监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：财物交接缺少实际去向，到账与分配记录不符。这周还得说明情况，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，如实说明还没弄清的地方",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国执行财物管理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：财物交接缺少实际去向，到账与分配记录不符。这周还得说明情况，你准备怎么办？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，如实说明还没弄清的地方",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执行依据、交接清单与资金流水",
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
    "text": "依执行程序核实去向和权利，不以结案考核替代真实履行，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "court.F4.1.5",
  "title": "执行财物管理：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：财物交接缺少实际去向，到账与分配记录不符。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "执行财物管理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：财物交接缺少实际去向，到账与分配记录不符。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、交接清单与资金流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，没做完就继续处理",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "执行财物管理：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：财物交接缺少实际去向，到账与分配记录不符。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、交接清单与资金流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，没做完就继续处理",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域执行财物监督：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：财物交接缺少实际去向，到账与分配记录不符。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，没做完就继续处理",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执行依据、交接清单与资金流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国执行财物管理规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：财物交接缺少实际去向，到账与分配记录不符。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、交接清单与资金流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行程序核实去向和权利，不以结案考核替代真实履行，没做完就继续处理",
     "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执行依据、交接清单与资金流水",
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
    "text": "依执行程序核实去向和权利，不以结案考核替代真实履行，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与流水一致的财物；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "duty-personnel.F4.4.0",
  "title": "机关待遇服务：说法对不上",
  "body": "本机关有关承办环节送来的两份资料对不上：待遇期间与任职生效日不一致。这周就要答复，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关待遇服务：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：待遇期间与任职生效日不一致。这周就要答复，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关待遇服务：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：待遇期间与任职生效日不一致。这周就要答复，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关待遇服务：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：待遇期间与任职生效日不一致。这周就要答复，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关待遇服务：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：待遇期间与任职生效日不一致。这周就要答复，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关待遇服务：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：待遇期间与任职生效日不一致。这周就要答复，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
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
    "text": "按规定核清期间与服务责任，不擅自改变待遇",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "duty-personnel.F4.4.1",
  "title": "机关待遇服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：待遇期间与任职生效日不一致。人手只够做一部分，你打算怎么安排？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关待遇服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：待遇期间与任职生效日不一致。人手只够做一部分，你打算怎么安排？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，再安排剩下的工作",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关待遇服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：待遇期间与任职生效日不一致。人手只够做一部分，你打算怎么安排？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，再安排剩下的工作",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关待遇服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：待遇期间与任职生效日不一致。人手只够做一部分，你打算怎么安排？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，再安排剩下的工作",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关待遇服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：待遇期间与任职生效日不一致。人手只够做一部分，你打算怎么安排？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，再安排剩下的工作",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关待遇服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：待遇期间与任职生效日不一致。人手只够做一部分，你打算怎么安排？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，再安排剩下的工作",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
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
    "text": "按规定核清期间与服务责任，不擅自改变待遇，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "duty-personnel.F4.4.3",
  "title": "机关待遇服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：待遇期间与任职生效日不一致。工作卡在这里，等你拿主意。\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关待遇服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：待遇期间与任职生效日不一致。工作卡在这里，等你拿主意。\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，把双方分歧说清楚",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关待遇服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：待遇期间与任职生效日不一致。工作卡在这里，等你拿主意。\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，把双方分歧说清楚",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关待遇服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：待遇期间与任职生效日不一致。工作卡在这里，等你拿主意。\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，把双方分歧说清楚",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关待遇服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：待遇期间与任职生效日不一致。工作卡在这里，等你拿主意。\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，把双方分歧说清楚",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关待遇服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：待遇期间与任职生效日不一致。工作卡在这里，等你拿主意。\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，把双方分歧说清楚",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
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
    "text": "按规定核清期间与服务责任，不擅自改变待遇，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "duty-personnel.F4.4.4",
  "title": "机关待遇服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：待遇期间与任职生效日不一致。这周还得说明情况，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关待遇服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：待遇期间与任职生效日不一致。这周还得说明情况，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，如实说明还没弄清的地方",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关待遇服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：待遇期间与任职生效日不一致。这周还得说明情况，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，如实说明还没弄清的地方",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关待遇服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：待遇期间与任职生效日不一致。这周还得说明情况，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，如实说明还没弄清的地方",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关待遇服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：待遇期间与任职生效日不一致。这周还得说明情况，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，如实说明还没弄清的地方",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关待遇服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：待遇期间与任职生效日不一致。这周还得说明情况，你准备怎么办？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，如实说明还没弄清的地方",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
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
    "text": "按规定核清期间与服务责任，不擅自改变待遇，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "duty-personnel.F4.4.5",
  "title": "机关待遇服务：现在能算办完吗",
  "body": "本机关有关承办环节说事情已经办完，你却发现：待遇期间与任职生效日不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关待遇服务：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：待遇期间与任职生效日不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，没做完就继续处理",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关待遇服务：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：待遇期间与任职生效日不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，没做完就继续处理",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关待遇服务：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：待遇期间与任职生效日不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，没做完就继续处理",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关待遇服务：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：待遇期间与任职生效日不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，没做完就继续处理",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关待遇服务：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：待遇期间与任职生效日不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，没做完就继续处理",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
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
    "text": "按规定核清期间与服务责任，不擅自改变待遇，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "duty-office.F4.3.0",
  "title": "机关保障采购：说法对不上",
  "body": "本机关有关承办环节送来的两份资料对不上：设备到货没有实际功能验收。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关保障采购：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：设备到货没有实际功能验收。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关保障采购：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：设备到货没有实际功能验收。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关保障采购：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：设备到货没有实际功能验收。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关保障采购：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：设备到货没有实际功能验收。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关保障采购：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：设备到货没有实际功能验收。这周就要答复，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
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
    "text": "按本机关合同核验功能，支付须按相应程序",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 3,
   "kind": 0,
   "internal": true
  },
  "slots": {},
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
  "id": "duty-office.F4.3.1",
  "title": "机关保障采购：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：设备到货没有实际功能验收。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关保障采购：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：设备到货没有实际功能验收。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，再安排剩下的工作",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关保障采购：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：设备到货没有实际功能验收。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，再安排剩下的工作",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关保障采购：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：设备到货没有实际功能验收。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，再安排剩下的工作",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关保障采购：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：设备到货没有实际功能验收。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，再安排剩下的工作",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关保障采购：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：设备到货没有实际功能验收。人手只够做一部分，你打算怎么安排？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，再安排剩下的工作",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "采购合同、测试记录与付款条件",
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
    "text": "按本机关合同核验功能，支付须按相应程序，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 3,
   "kind": 1,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-office",
  "ownerLine": "office",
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
  "id": "duty-office.F4.3.2",
  "title": "机关保障采购：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：设备到货没有实际功能验收。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关保障采购：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：设备到货没有实际功能验收。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，回头问问是否真的解决",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关保障采购：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：设备到货没有实际功能验收。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，回头问问是否真的解决",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关保障采购：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：设备到货没有实际功能验收。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，回头问问是否真的解决",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关保障采购：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：设备到货没有实际功能验收。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，回头问问是否真的解决",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关保障采购：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：设备到货没有实际功能验收。你准备怎么向对方说明情况？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，回头问问是否真的解决",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "central",
    "sceneScale": "unit",
    "targetBands": [
     "central"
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
  "scope": "internal",
  "opts": [
   {
    "act": "verify",
    "text": "按本机关合同核验功能，支付须按相应程序，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 3,
   "kind": 2,
   "internal": true
  },
  "slots": {},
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
  "id": "duty-office.F4.3.3",
  "title": "机关保障采购：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：设备到货没有实际功能验收。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关保障采购：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：设备到货没有实际功能验收。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，把双方分歧说清楚",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关保障采购：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：设备到货没有实际功能验收。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，把双方分歧说清楚",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关保障采购：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：设备到货没有实际功能验收。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，把双方分歧说清楚",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关保障采购：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：设备到货没有实际功能验收。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，把双方分歧说清楚",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关保障采购：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：设备到货没有实际功能验收。工作卡在这里，等你拿主意。\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，把双方分歧说清楚",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "采购合同、测试记录与付款条件",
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
    "text": "按本机关合同核验功能，支付须按相应程序，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 3,
   "kind": 3,
   "internal": true
  },
  "slots": {},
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
  "id": "duty-office.F4.3.4",
  "title": "机关保障采购：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：设备到货没有实际功能验收。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关保障采购：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：设备到货没有实际功能验收。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，如实说明还没弄清的地方",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关保障采购：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：设备到货没有实际功能验收。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，如实说明还没弄清的地方",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关保障采购：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：设备到货没有实际功能验收。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，如实说明还没弄清的地方",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关保障采购：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：设备到货没有实际功能验收。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，如实说明还没弄清的地方",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关保障采购：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：设备到货没有实际功能验收。这周还得说明情况，你准备怎么办？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，如实说明还没弄清的地方",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "采购合同、测试记录与付款条件",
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
    "text": "按本机关合同核验功能，支付须按相应程序，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 3,
   "kind": 4,
   "internal": true
  },
  "slots": {},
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
  "id": "duty-office.F4.3.5",
  "title": "机关保障采购：现在能算办完吗",
  "body": "本机关有关承办环节说事情已经办完，你却发现：设备到货没有实际功能验收。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关保障采购：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：设备到货没有实际功能验收。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，没做完就继续处理",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关保障采购：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：设备到货没有实际功能验收。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，没做完就继续处理",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关保障采购：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：设备到货没有实际功能验收。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，没做完就继续处理",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关保障采购：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：设备到货没有实际功能验收。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，没做完就继续处理",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与付款条件",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关保障采购：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：设备到货没有实际功能验收。有人建议先算完成、以后再补，你会怎么选？\n依据：采购合同、测试记录与付款条件。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关合同核验功能，支付须按相应程序，没做完就继续处理",
     "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "采购合同、测试记录与付款条件",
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
    "text": "按本机关合同核验功能，支付须按相应程序，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验收可独立测试的设备；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 3,
   "kind": 5,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-office",
  "ownerLine": "office",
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
  "id": "duty-office.F4.4.0",
  "title": "机关服务反馈：说法对不上",
  "body": "本机关有关承办环节送来的两份资料对不上：服务工单关闭后问题仍未解决。这周就要答复，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关服务反馈：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：服务工单关闭后问题仍未解决。这周就要答复，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关服务反馈：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：服务工单关闭后问题仍未解决。这周就要答复，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关服务反馈：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：服务工单关闭后问题仍未解决。这周就要答复，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关服务反馈：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：服务工单关闭后问题仍未解决。这周就要答复，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关服务反馈：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：服务工单关闭后问题仍未解决。这周就要答复，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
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
    "text": "核验真实履行，明确保障单位的纠正与复查责任",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 4,
   "kind": 0,
   "internal": true
  },
  "slots": {},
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
  "id": "duty-office.F4.4.1",
  "title": "机关服务反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：服务工单关闭后问题仍未解决。人手只够做一部分，你打算怎么安排？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务工单关闭后问题仍未解决。人手只够做一部分，你打算怎么安排？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，再安排剩下的工作",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务工单关闭后问题仍未解决。人手只够做一部分，你打算怎么安排？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，再安排剩下的工作",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务工单关闭后问题仍未解决。人手只够做一部分，你打算怎么安排？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，再安排剩下的工作",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务工单关闭后问题仍未解决。人手只够做一部分，你打算怎么安排？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，再安排剩下的工作",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务工单关闭后问题仍未解决。人手只够做一部分，你打算怎么安排？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，再安排剩下的工作",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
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
    "text": "核验真实履行，明确保障单位的纠正与复查责任，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 4,
   "kind": 1,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-office",
  "ownerLine": "office",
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
  "id": "duty-office.F4.4.3",
  "title": "机关服务反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：服务工单关闭后问题仍未解决。工作卡在这里，等你拿主意。\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务工单关闭后问题仍未解决。工作卡在这里，等你拿主意。\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，把双方分歧说清楚",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务工单关闭后问题仍未解决。工作卡在这里，等你拿主意。\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，把双方分歧说清楚",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务工单关闭后问题仍未解决。工作卡在这里，等你拿主意。\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，把双方分歧说清楚",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务工单关闭后问题仍未解决。工作卡在这里，等你拿主意。\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，把双方分歧说清楚",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务工单关闭后问题仍未解决。工作卡在这里，等你拿主意。\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，把双方分歧说清楚",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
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
    "text": "核验真实履行，明确保障单位的纠正与复查责任，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 4,
   "kind": 3,
   "internal": true
  },
  "slots": {},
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
  "id": "duty-office.F4.4.4",
  "title": "机关服务反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：服务工单关闭后问题仍未解决。这周还得说明情况，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务工单关闭后问题仍未解决。这周还得说明情况，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，如实说明还没弄清的地方",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务工单关闭后问题仍未解决。这周还得说明情况，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，如实说明还没弄清的地方",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务工单关闭后问题仍未解决。这周还得说明情况，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，如实说明还没弄清的地方",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务工单关闭后问题仍未解决。这周还得说明情况，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，如实说明还没弄清的地方",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务工单关闭后问题仍未解决。这周还得说明情况，你准备怎么办？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，如实说明还没弄清的地方",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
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
    "text": "核验真实履行，明确保障单位的纠正与复查责任，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 4,
   "kind": 4,
   "internal": true
  },
  "slots": {},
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
  "id": "duty-office.F4.4.5",
  "title": "机关服务反馈：现在能算办完吗",
  "body": "本机关有关承办环节说事情已经办完，你却发现：服务工单关闭后问题仍未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关服务反馈：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：服务工单关闭后问题仍未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，没做完就继续处理",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关服务反馈：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：服务工单关闭后问题仍未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，没做完就继续处理",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关服务反馈：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：服务工单关闭后问题仍未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，没做完就继续处理",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关服务反馈：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：服务工单关闭后问题仍未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，没做完就继续处理",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关服务反馈：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：服务工单关闭后问题仍未解决。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，没做完就继续处理",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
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
    "text": "核验真实履行，明确保障单位的纠正与复查责任，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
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
   "line": "duty-office",
   "index": 4,
   "kind": 5,
   "internal": true
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "functionOnly": true,
  "line": "duty-office",
  "ownerLine": "office",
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
  "id": "dev.FN.trade-remedy",
  "title": "外贸贸易救济证据协调：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：申报批次把退货和转口一并计为本国产品销量，损害结论因此失真。工作卡在这里，等你拿主意。\n依据：产销底账、报关与退货记录、行业反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "cross",
  "bandScenes": {
   "province": {
    "title": "外贸贸易救济证据协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申报批次把退货和转口一并计为本国产品销量，损害结论因此失真。工作卡在这里，等你拿主意。\n依据：产销底账、报关与退货记录、行业反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分国内销售和回流货物，按层级办理证据送审或依法组织贸易救济程序，把双方分歧说清楚",
     "先核对有独立报关与销售凭证的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产销底账、报关与退货记录、行业反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "对外贸易救济审查与磋商：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：申报批次把退货和转口一并计为本国产品销量，损害结论因此失真。工作卡在这里，等你拿主意。\n依据：产销底账、报关与退货记录、行业反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分国内销售和回流货物，按层级办理证据送审或依法组织贸易救济程序，把双方分歧说清楚",
     "先核对有独立报关与销售凭证的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "产销底账、报关与退货记录、行业反馈",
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
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分国内销售和回流货物，按层级办理证据送审或依法组织贸易救济程序，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对有独立报关与销售凭证的批次；剩下的约好谁来做、什么时候做",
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
   "functionKey": "dev.trade-remedy",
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
  "id": "dev.FN.energy-planning",
  "title": "重要设施能源保障条件：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：拟增保供容量把同一储备气源同时承诺给两处互为备用的设施。工作卡在这里，等你拿主意。\n依据：供应合同、容量约束、调度优先清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "重要设施能源保障条件：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：拟增保供容量把同一储备气源同时承诺给两处互为备用的设施。工作卡在这里，等你拿主意。\n依据：供应合同、容量约束、调度优先清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "修订可承诺容量和中断顺序，调度由有权能源运行单位负责，把双方分歧说清楚",
     "先落实具有独立保障来源的需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "供应合同、容量约束、调度优先清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "重要设施能源保障条件：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：拟增保供容量把同一储备气源同时承诺给两处互为备用的设施。工作卡在这里，等你拿主意。\n依据：供应合同、容量约束、调度优先清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "修订可承诺容量和中断顺序，调度由有权能源运行单位负责，把双方分歧说清楚",
     "先落实具有独立保障来源的需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "供应合同、容量约束、调度优先清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域能源供应规划衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：拟增保供容量把同一储备气源同时承诺给两处互为备用的设施。工作卡在这里，等你拿主意。\n依据：供应合同、容量约束、调度优先清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "修订可承诺容量和中断顺序，调度由有权能源运行单位负责，把双方分歧说清楚",
     "先落实具有独立保障来源的需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "供应合同、容量约束、调度优先清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国能源规划与保供机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：拟增保供容量把同一储备气源同时承诺给两处互为备用的设施。工作卡在这里，等你拿主意。\n依据：供应合同、容量约束、调度优先清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "修订可承诺容量和中断顺序，调度由有权能源运行单位负责，把双方分歧说清楚",
     "先落实具有独立保障来源的需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "供应合同、容量约束、调度优先清单",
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
    "text": "修订可承诺容量和中断顺序，调度由有权能源运行单位负责，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先落实具有独立保障来源的需求；剩下的约好谁来做、什么时候做",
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
   "functionKey": "dev.energy-planning",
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
  "id": "edu.FN.university-research",
  "title": "省属高校科研经费与教学衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：同一研究成果已报多个项目，各校未说明共同贡献是否有独立过程凭据。这周还得说明情况，你准备怎么办？\n依据：验收材料、贡献声明、原始成果清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省属高校科研经费与教学衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一研究成果已报多个项目，各校未说明共同贡献是否有独立过程凭据。这周还得说明情况，你准备怎么办？\n依据：验收材料、贡献声明、原始成果清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分共用成果和独立进展，由有权评审环节据实核定，如实说明还没弄清的地方",
     "先核对归属与过程均清楚的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "验收材料、贡献声明、原始成果清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国高等教育科研项目评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一研究成果已报多个项目，各校未说明共同贡献是否有独立过程凭据。这周还得说明情况，你准备怎么办？\n依据：验收材料、贡献声明、原始成果清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分共用成果和独立进展，由有权评审环节据实核定，如实说明还没弄清的地方",
     "先核对归属与过程均清楚的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "验收材料、贡献声明、原始成果清单",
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
  "cluster": "livelihood",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分共用成果和独立进展，由有权评审环节据实核定，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对归属与过程均清楚的成果；剩下的约好谁来做、什么时候做",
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
   "functionKey": "edu.university-research",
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
  "id": "edu.FN.sports-industry",
  "title": "体育场馆运营收益复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：运营方把赛事商业收入和受公益金支持的免费服务合报，支出用途无法逐项核实。这周还得说明情况，你准备怎么办？\n依据：运营合同、公益金用途清单、服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "体育场馆运营收益复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：运营方把赛事商业收入和受公益金支持的免费服务合报，支出用途无法逐项核实。这周还得说明情况，你准备怎么办？\n依据：运营合同、公益金用途清单、服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "拆分商业和公益支出，核查公开承诺的实际服务，如实说明还没弄清的地方",
     "先复核用途明确且服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "运营合同、公益金用途清单、服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "体育场馆运营收益复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：运营方把赛事商业收入和受公益金支持的免费服务合报，支出用途无法逐项核实。这周还得说明情况，你准备怎么办？\n依据：运营合同、公益金用途清单、服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "拆分商业和公益支出，核查公开承诺的实际服务，如实说明还没弄清的地方",
     "先复核用途明确且服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "运营合同、公益金用途清单、服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级体育彩票公益金使用复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：运营方把赛事商业收入和受公益金支持的免费服务合报，支出用途无法逐项核实。这周还得说明情况，你准备怎么办？\n依据：运营合同、公益金用途清单、服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "拆分商业和公益支出，核查公开承诺的实际服务，如实说明还没弄清的地方",
     "先复核用途明确且服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "运营合同、公益金用途清单、服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国体育产业与体彩公益资金评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：运营方把赛事商业收入和受公益金支持的免费服务合报，支出用途无法逐项核实。这周还得说明情况，你准备怎么办？\n依据：运营合同、公益金用途清单、服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "拆分商业和公益支出，核查公开承诺的实际服务，如实说明还没弄清的地方",
     "先复核用途明确且服务记录完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "运营合同、公益金用途清单、服务记录",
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
    "text": "拆分商业和公益支出，核查公开承诺的实际服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核用途明确且服务记录完整的项目；剩下的约好谁来做、什么时候做",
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
   "functionKey": "edu.sports-industry",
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
  "id": "tech.FN.industry-associations",
  "title": "协会共用检测服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协会把非会员企业的服务申请排除在政府购买的公共检测项目之外。你准备怎么向对方说明情况？\n依据：采购服务范围、企业报名单、协会收费说明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "协会共用检测服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协会把非会员企业的服务申请排除在政府购买的公共检测项目之外。你准备怎么向对方说明情况？\n依据：采购服务范围、企业报名单、协会收费说明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分会员增值服务与公开服务义务，协调恢复被漏受理的申请，回头问问是否真的解决",
     "先恢复资格已确认企业的预约；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购服务范围、企业报名单、协会收费说明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "协会共用检测服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协会把非会员企业的服务申请排除在政府购买的公共检测项目之外。你准备怎么向对方说明情况？\n依据：采购服务范围、企业报名单、协会收费说明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分会员增值服务与公开服务义务，协调恢复被漏受理的申请，回头问问是否真的解决",
     "先恢复资格已确认企业的预约；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购服务范围、企业报名单、协会收费说明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域商会公共服务协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：协会把非会员企业的服务申请排除在政府购买的公共检测项目之外。你准备怎么向对方说明情况？\n依据：采购服务范围、企业报名单、协会收费说明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分会员增值服务与公开服务义务，协调恢复被漏受理的申请，回头问问是否真的解决",
     "先恢复资格已确认企业的预约；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购服务范围、企业报名单、协会收费说明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国行业组织企业公共服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：协会把非会员企业的服务申请排除在政府购买的公共检测项目之外。你准备怎么向对方说明情况？\n依据：采购服务范围、企业报名单、协会收费说明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分会员增值服务与公开服务义务，协调恢复被漏受理的申请，回头问问是否真的解决",
     "先恢复资格已确认企业的预约；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采购服务范围、企业报名单、协会收费说明",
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
    "text": "区分会员增值服务与公开服务义务，协调恢复被漏受理的申请，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复资格已确认企业的预约；剩下的约好谁来做、什么时候做",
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
   "line": "tech",
   "functionKey": "tech.industry-associations",
   "kind": 2,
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
  "id": "tech.FN.defense-industry",
  "title": "省域国防科工项目合规复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：跨机构移交的项目把退库仪器列为在用资产，账面成本被两个任务同时申报。这周还得说明情况，你准备怎么办？\n依据：资产交接单、项目预算和审计意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省域国防科工项目合规复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：跨机构移交的项目把退库仪器列为在用资产，账面成本被两个任务同时申报。这周还得说明情况，你准备怎么办？\n依据：资产交接单、项目预算和审计意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "在授权范围核对归属和成本，超出保密范围的资料交有权环节封存审查，如实说明还没弄清的地方",
     "先核清有独立编号且无需查涉密内容的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产交接单、项目预算和审计意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央国防科工项目管理复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：跨机构移交的项目把退库仪器列为在用资产，账面成本被两个任务同时申报。这周还得说明情况，你准备怎么办？\n依据：资产交接单、项目预算和审计意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "在授权范围核对归属和成本，超出保密范围的资料交有权环节封存审查，如实说明还没弄清的地方",
     "先核清有独立编号且无需查涉密内容的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资产交接单、项目预算和审计意见",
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
    "text": "在授权范围核对归属和成本，超出保密范围的资料交有权环节封存审查，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有独立编号且无需查涉密内容的资产；剩下的约好谁来做、什么时候做",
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
   "functionKey": "tech.defense-industry",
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
  "id": "health.FN.insurance-fund",
  "title": "定点机构履约复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：服务机构按协议申报门诊慢病管理费，但约定的定期随访和处方核验未发生。这周还得说明情况，你准备怎么办？\n依据：定点协议、服务明细、定位到期的随访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "定点机构履约复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务机构按协议申报门诊慢病管理费，但约定的定期随访和处方核验未发生。这周还得说明情况，你准备怎么办？\n依据：定点协议、服务明细、定位到期的随访记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对实际服务和付款记录，把未提供服务的款项交医保主管处理，如实说明还没弄清的地方",
     "先核实有完整服务明细的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "定点协议、服务明细、定位到期的随访记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "定点机构履约复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务机构按协议申报门诊慢病管理费，但约定的定期随访和处方核验未发生。这周还得说明情况，你准备怎么办？\n依据：定点协议、服务明细、定位到期的随访记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对实际服务和付款记录，把未提供服务的款项交医保主管处理，如实说明还没弄清的地方",
     "先核实有完整服务明细的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "定点协议、服务明细、定位到期的随访记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域医保基金监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务机构按协议申报门诊慢病管理费，但约定的定期随访和处方核验未发生。这周还得说明情况，你准备怎么办？\n依据：定点协议、服务明细、定位到期的随访记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对实际服务和付款记录，把未提供服务的款项交医保主管处理，如实说明还没弄清的地方",
     "先核实有完整服务明细的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "定点协议、服务明细、定位到期的随访记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国医保基金监管规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务机构按协议申报门诊慢病管理费，但约定的定期随访和处方核验未发生。这周还得说明情况，你准备怎么办？\n依据：定点协议、服务明细、定位到期的随访记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对实际服务和付款记录，把未提供服务的款项交医保主管处理，如实说明还没弄清的地方",
     "先核实有完整服务明细的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "定点协议、服务明细、定位到期的随访记录",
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
    "text": "核对实际服务和付款记录，把未提供服务的款项交医保主管处理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实有完整服务明细的批次；剩下的约好谁来做、什么时候做",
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
   "functionKey": "health.insurance-fund",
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
  "id": "health.FN.insurance-benefits",
  "title": "生育待遇与医疗救助续接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：生育费用已纳入保险结算，困难家庭另行申请医疗救助时原结算费用也进了救助申请。你准备怎么向对方说明情况？\n依据：参保身份、费用分割单、救助资格与支付凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "生育待遇与医疗救助续接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：生育费用已纳入保险结算，困难家庭另行申请医疗救助时原结算费用也进了救助申请。你准备怎么向对方说明情况？\n依据：参保身份、费用分割单、救助资格与支付凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按不同待遇项目核验支付范围并告知合法叠加条件及救济渠道，回头问问是否真的解决",
     "先办理资格和支付范围无争议的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参保身份、费用分割单、救助资格与支付凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "生育待遇与医疗救助续接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：生育费用已纳入保险结算，困难家庭另行申请医疗救助时原结算费用也进了救助申请。你准备怎么向对方说明情况？\n依据：参保身份、费用分割单、救助资格与支付凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按不同待遇项目核验支付范围并告知合法叠加条件及救济渠道，回头问问是否真的解决",
     "先办理资格和支付范围无争议的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参保身份、费用分割单、救助资格与支付凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域居民待遇衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：生育费用已纳入保险结算，困难家庭另行申请医疗救助时原结算费用也进了救助申请。你准备怎么向对方说明情况？\n依据：参保身份、费用分割单、救助资格与支付凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按不同待遇项目核验支付范围并告知合法叠加条件及救济渠道，回头问问是否真的解决",
     "先办理资格和支付范围无争议的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参保身份、费用分割单、救助资格与支付凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国生育保险与医疗救助制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：生育费用已纳入保险结算，困难家庭另行申请医疗救助时原结算费用也进了救助申请。你准备怎么向对方说明情况？\n依据：参保身份、费用分割单、救助资格与支付凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按不同待遇项目核验支付范围并告知合法叠加条件及救济渠道，回头问问是否真的解决",
     "先办理资格和支付范围无争议的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参保身份、费用分割单、救助资格与支付凭证",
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
    "text": "按不同待遇项目核验支付范围并告知合法叠加条件及救济渠道，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理资格和支付范围无争议的申请；剩下的约好谁来做、什么时候做",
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
   "functionKey": "health.insurance-benefits",
   "kind": 2,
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
  "id": "health.FN.medicines-catalog",
  "title": "中选耗材验收与支付：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：采购合同改了耗材规格，医疗机构仍用旧目录编码和高一档的支付标准申报。工作卡在这里，等你拿主意。\n依据：中选价格、型号目录、采购和结算凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "中选耗材验收与支付：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：采购合同改了耗材规格，医疗机构仍用旧目录编码和高一档的支付标准申报。工作卡在这里，等你拿主意。\n依据：中选价格、型号目录、采购和结算凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际规格与支付条件，依法调整编码和招采履约记录，把双方分歧说清楚",
     "先对齐规格一致且有验收记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "中选价格、型号目录、采购和结算凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "中选耗材验收与支付：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：采购合同改了耗材规格，医疗机构仍用旧目录编码和高一档的支付标准申报。工作卡在这里，等你拿主意。\n依据：中选价格、型号目录、采购和结算凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际规格与支付条件，依法调整编码和招采履约记录，把双方分歧说清楚",
     "先对齐规格一致且有验收记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "中选价格、型号目录、采购和结算凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级药耗招采和医保支付衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：采购合同改了耗材规格，医疗机构仍用旧目录编码和高一档的支付标准申报。工作卡在这里，等你拿主意。\n依据：中选价格、型号目录、采购和结算凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际规格与支付条件，依法调整编码和招采履约记录，把双方分歧说清楚",
     "先对齐规格一致且有验收记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "中选价格、型号目录、采购和结算凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国医保目录与药耗支付评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：采购合同改了耗材规格，医疗机构仍用旧目录编码和高一档的支付标准申报。工作卡在这里，等你拿主意。\n依据：中选价格、型号目录、采购和结算凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际规格与支付条件，依法调整编码和招采履约记录，把双方分歧说清楚",
     "先对齐规格一致且有验收记录的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "中选价格、型号目录、采购和结算凭证",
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
    "text": "核实实际规格与支付条件，依法调整编码和招采履约记录，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先对齐规格一致且有验收记录的批次；剩下的约好谁来做、什么时候做",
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
   "functionKey": "health.medicines-catalog",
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
  "id": "fsr.FN.securities",
  "title": "全国证券期货与基金披露复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：产品披露把无确定承诺的期末报价写成已实现收益，持有人收到的两版说明也不同。这周还得说明情况，你准备怎么办？\n依据：有效披露稿、成交对账、持有人通知记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
  "source": "bureau",
  "bandScenes": {
   "central": {
    "title": "全国证券期货与基金披露复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：产品披露把无确定承诺的期末报价写成已实现收益，持有人收到的两版说明也不同。这周还得说明情况，你准备怎么办？\n依据：有效披露稿、成交对账、持有人通知记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分估值与已实现结果，依法审查披露差异并要求纠正，如实说明还没弄清的地方",
     "先核对具有实际成交凭证的收益项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效披露稿、成交对账、持有人通知记录",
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
    "text": "区分估值与已实现结果，依法审查披露差异并要求纠正，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对具有实际成交凭证的收益项；剩下的约好谁来做、什么时候做",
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
   "functionKey": "fsr.securities",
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
  "id": "fsr.FN.risk-disposal",
  "title": "中央金融风险处置协调：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：处置安排只列资产移交规模，支付服务和客户信息接收责任尚未落实。工作卡在这里，等你拿主意。\n依据：权责协议、到期义务、服务连续性方案。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
  "source": "cross",
  "bandScenes": {
   "central": {
    "title": "中央金融风险处置协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：处置安排只列资产移交规模，支付服务和客户信息接收责任尚未落实。工作卡在这里，等你拿主意。\n依据：权责协议、到期义务、服务连续性方案。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "协调有权处置机关与接收机构，设置履约核验和客户告知节点，把双方分歧说清楚",
     "先协调证据齐备且可合法续接的基本服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权责协议、到期义务、服务连续性方案",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "cross"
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
    "text": "协调有权处置机关与接收机构，设置履约核验和客户告知节点，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调证据齐备且可合法续接的基本服务；剩下的约好谁来做、什么时候做",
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
   "functionKey": "fsr.risk-disposal",
   "kind": 3,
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
  "id": "govOffice.FN.reception",
  "title": "公务接待与周转用房：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：周转用房使用记录把公务短住写成常态配给，住宿结算又计入接待经费。人手只够做一部分，你打算怎么安排？\n依据：审批单、入住凭据、支出及服务协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公务接待与周转用房：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：周转用房使用记录把公务短住写成常态配给，住宿结算又计入接待经费。人手只够做一部分，你打算怎么安排？\n依据：审批单、入住凭据、支出及服务协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开保障对象和公务接待用途，核实重复付款并纠正占用期限，再安排剩下的工作",
     "先核对应按期退房且记录齐全的使用人；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审批单、入住凭据、支出及服务协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公务接待与周转用房：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：周转用房使用记录把公务短住写成常态配给，住宿结算又计入接待经费。人手只够做一部分，你打算怎么安排？\n依据：审批单、入住凭据、支出及服务协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开保障对象和公务接待用途，核实重复付款并纠正占用期限，再安排剩下的工作",
     "先核对应按期退房且记录齐全的使用人；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审批单、入住凭据、支出及服务协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域驻外联络服务履约：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：周转用房使用记录把公务短住写成常态配给，住宿结算又计入接待经费。人手只够做一部分，你打算怎么安排？\n依据：审批单、入住凭据、支出及服务协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开保障对象和公务接待用途，核实重复付款并纠正占用期限，再安排剩下的工作",
     "先核对应按期退房且记录齐全的使用人；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审批单、入住凭据、支出及服务协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央驻外联络与周转保障复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：周转用房使用记录把公务短住写成常态配给，住宿结算又计入接待经费。人手只够做一部分，你打算怎么安排？\n依据：审批单、入住凭据、支出及服务协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开保障对象和公务接待用途，核实重复付款并纠正占用期限，再安排剩下的工作",
     "先核对应按期退房且记录齐全的使用人；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审批单、入住凭据、支出及服务协议",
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
    "text": "分开保障对象和公务接待用途，核实重复付款并纠正占用期限，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对应按期退房且记录齐全的使用人；剩下的约好谁来做、什么时候做",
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
   "functionKey": "govOffice.reception",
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
  "id": "fin.FN.non-tax",
  "title": "非税缴款和退付核对：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一笔收费在两个收缴渠道同时生成票据，退款将冲减尚无实际缴款的批次。这周就要答复，你准备怎么办？\n依据：非税目录、票据编号、入库和退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "非税缴款和退付核对：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一笔收费在两个收缴渠道同时生成票据，退款将冲减尚无实际缴款的批次。这周就要答复，你准备怎么办？\n依据：非税目录、票据编号、入库和退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际缴款查重，依法审定退付范围并更正相关记录",
     "先办理票款对应且无重复的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "非税目录、票据编号、入库和退付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "非税缴款和退付核对：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：同一笔收费在两个收缴渠道同时生成票据，退款将冲减尚无实际缴款的批次。这周就要答复，你准备怎么办？\n依据：非税目录、票据编号、入库和退付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按实际缴款查重，依法审定退付范围并更正相关记录",
     "先办理票款对应且无重复的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "非税目录、票据编号、入库和退付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级非税收入监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：同一笔收费在两个收缴渠道同时生成票据，退款将冲减尚无实际缴款的批次。这周就要答复，你准备怎么办？\n依据：非税目录、票据编号、入库和退付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按实际缴款查重，依法审定退付范围并更正相关记录",
     "先办理票款对应且无重复的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "非税目录、票据编号、入库和退付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国非税收入规范评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：同一笔收费在两个收缴渠道同时生成票据，退款将冲减尚无实际缴款的批次。这周就要答复，你准备怎么办？\n依据：非税目录、票据编号、入库和退付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按实际缴款查重，依法审定退付范围并更正相关记录",
     "先办理票款对应且无重复的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "非税目录、票据编号、入库和退付流水",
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
    "text": "按实际缴款查重，依法审定退付范围并更正相关记录",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理票款对应且无重复的项目；剩下的约好谁来做、什么时候做",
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
   "line": "fin",
   "functionKey": "fin.non-tax",
   "kind": 0,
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
  "id": "fin.FN.financial-capital",
  "title": "省级财政出资权益评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：出资账把尚未兑现的股利列入可提取预算资金，经营主体未给出合法分配决议。这周还得说明情况，你准备怎么办？\n依据：出资凭证、股东决议与分配安排。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省级财政出资权益评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：出资账把尚未兑现的股利列入可提取预算资金，经营主体未给出合法分配决议。这周还得说明情况，你准备怎么办？\n依据：出资凭证、股东决议与分配安排。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分权益和可用财政资金，按出资权审核，不代替行业审慎监管，如实说明还没弄清的地方",
     "先核实已到账、有合法分配决议的收益；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "出资凭证、股东决议与分配安排",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央财政金融资本出资权益管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：出资账把尚未兑现的股利列入可提取预算资金，经营主体未给出合法分配决议。这周还得说明情况，你准备怎么办？\n依据：出资凭证、股东决议与分配安排。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分权益和可用财政资金，按出资权审核，不代替行业审慎监管，如实说明还没弄清的地方",
     "先核实已到账、有合法分配决议的收益；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "出资凭证、股东决议与分配安排",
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
  "cluster": "commerce_soe",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分权益和可用财政资金，按出资权审核，不代替行业审慎监管，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已到账、有合法分配决议的收益；剩下的约好谁来做、什么时候做",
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
   "functionKey": "fin.financial-capital",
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
  "id": "pub.FN.drug-control",
  "title": "禁毒服务转介回访：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：协作部门把发出的转介通知当成服务已完成，接收单位没有签收记录。这周还得说明情况，你准备怎么办？\n依据：转介凭证、接收台账、依法可共享的回访信息。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "禁毒服务转介回访：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协作部门把发出的转介通知当成服务已完成，接收单位没有签收记录。这周还得说明情况，你准备怎么办？\n依据：转介凭证、接收台账、依法可共享的回访信息。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "清点尚未接受服务的转介，补齐接收确认并限制无关信息共享，如实说明还没弄清的地方",
     "先续接能核对身份和接收条件的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转介凭证、接收台账、依法可共享的回访信息",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "禁毒服务转介回访：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协作部门把发出的转介通知当成服务已完成，接收单位没有签收记录。这周还得说明情况，你准备怎么办？\n依据：转介凭证、接收台账、依法可共享的回访信息。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "清点尚未接受服务的转介，补齐接收确认并限制无关信息共享，如实说明还没弄清的地方",
     "先续接能核对身份和接收条件的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转介凭证、接收台账、依法可共享的回访信息",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域禁毒协同服务复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协作部门把发出的转介通知当成服务已完成，接收单位没有签收记录。这周还得说明情况，你准备怎么办？\n依据：转介凭证、接收台账、依法可共享的回访信息。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "清点尚未接受服务的转介，补齐接收确认并限制无关信息共享，如实说明还没弄清的地方",
     "先续接能核对身份和接收条件的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转介凭证、接收台账、依法可共享的回访信息",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国禁毒服务衔接制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协作部门把发出的转介通知当成服务已完成，接收单位没有签收记录。这周还得说明情况，你准备怎么办？\n依据：转介凭证、接收台账、依法可共享的回访信息。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "清点尚未接受服务的转介，补齐接收确认并限制无关信息共享，如实说明还没弄清的地方",
     "先续接能核对身份和接收条件的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转介凭证、接收台账、依法可共享的回访信息",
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
    "text": "清点尚未接受服务的转介，补齐接收确认并限制无关信息共享，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接能核对身份和接收条件的服务；剩下的约好谁来做、什么时候做",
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
   "functionKey": "pub.drug-control",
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
  "id": "mca.FN.funeral",
  "title": "惠民殡葬项目核对：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同列有减免项目，实际票据仍把该项目列入套餐收费。你准备怎么向对方说明情况？\n依据：服务目录、票据、减免资格与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "惠民殡葬项目核对：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同列有减免项目，实际票据仍把该项目列入套餐收费。你准备怎么向对方说明情况？\n依据：服务目录、票据、减免资格与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "比对收费项与法定减免，由主管环节纠正并书面解释争议，回头问问是否真的解决",
     "先核实减免资格和付款记录齐备的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务目录、票据、减免资格与服务回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "惠民殡葬项目核对：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同列有减免项目，实际票据仍把该项目列入套餐收费。你准备怎么向对方说明情况？\n依据：服务目录、票据、减免资格与服务回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "比对收费项与法定减免，由主管环节纠正并书面解释争议，回头问问是否真的解决",
     "先核实减免资格和付款记录齐备的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务目录、票据、减免资格与服务回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域殡葬公共服务监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务合同列有减免项目，实际票据仍把该项目列入套餐收费。你准备怎么向对方说明情况？\n依据：服务目录、票据、减免资格与服务回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "比对收费项与法定减免，由主管环节纠正并书面解释争议，回头问问是否真的解决",
     "先核实减免资格和付款记录齐备的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务目录、票据、减免资格与服务回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国惠民殡葬制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务合同列有减免项目，实际票据仍把该项目列入套餐收费。你准备怎么向对方说明情况？\n依据：服务目录、票据、减免资格与服务回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "比对收费项与法定减免，由主管环节纠正并书面解释争议，回头问问是否真的解决",
     "先核实减免资格和付款记录齐备的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务目录、票据、减免资格与服务回执",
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
    "text": "比对收费项与法定减免，由主管环节纠正并书面解释争议，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实减免资格和付款记录齐备的费用；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "functionKey": "mca.funeral",
   "kind": 2,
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
  "id": "mca.FN.lottery",
  "title": "福彩公益资助服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：资助公示以彩票销量代替实际可用公益金，两项支出共用同一服务凭据。这周还得说明情况，你准备怎么办？\n依据：公益金预算、拨付回执、独立项目履约记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "福彩公益资助服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资助公示以彩票销量代替实际可用公益金，两项支出共用同一服务凭据。这周还得说明情况，你准备怎么办？\n依据：公益金预算、拨付回执、独立项目履约记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实可用公益金及项目受益，按用途纠正重复支出，如实说明还没弄清的地方",
     "先复核用途和回执都独立的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公益金预算、拨付回执、独立项目履约记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "福彩公益资助服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资助公示以彩票销量代替实际可用公益金，两项支出共用同一服务凭据。这周还得说明情况，你准备怎么办？\n依据：公益金预算、拨付回执、独立项目履约记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实可用公益金及项目受益，按用途纠正重复支出，如实说明还没弄清的地方",
     "先复核用途和回执都独立的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公益金预算、拨付回执、独立项目履约记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域福彩公益金用途监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资助公示以彩票销量代替实际可用公益金，两项支出共用同一服务凭据。这周还得说明情况，你准备怎么办？\n依据：公益金预算、拨付回执、独立项目履约记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实可用公益金及项目受益，按用途纠正重复支出，如实说明还没弄清的地方",
     "先复核用途和回执都独立的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公益金预算、拨付回执、独立项目履约记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国福彩公益金使用评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资助公示以彩票销量代替实际可用公益金，两项支出共用同一服务凭据。这周还得说明情况，你准备怎么办？\n依据：公益金预算、拨付回执、独立项目履约记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实可用公益金及项目受益，按用途纠正重复支出，如实说明还没弄清的地方",
     "先复核用途和回执都独立的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公益金预算、拨付回执、独立项目履约记录",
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
    "text": "核实可用公益金及项目受益，按用途纠正重复支出，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核用途和回执都独立的服务；剩下的约好谁来做、什么时候做",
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
   "line": "mca",
   "functionKey": "mca.lottery",
   "kind": 4,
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
  "id": "hrss.FN.public-personnel",
  "title": "事业单位聘用待遇核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：岗位变更通知与聘用合同的生效日不同，补发工资清单仍按旧岗位计算。这周还得说明情况，你准备怎么办？\n依据：聘用合同、岗位批准件、工资期间与送达记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "事业单位聘用待遇核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：岗位变更通知与聘用合同的生效日不同，补发工资清单仍按旧岗位计算。这周还得说明情况，你准备怎么办？\n依据：聘用合同、岗位批准件、工资期间与送达记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对实际生效时间及工资依据，按人事权限纠正并告知受影响人员，如实说明还没弄清的地方",
     "先核定合同与生效日期无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "聘用合同、岗位批准件、工资期间与送达记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "事业单位聘用待遇核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：岗位变更通知与聘用合同的生效日不同，补发工资清单仍按旧岗位计算。这周还得说明情况，你准备怎么办？\n依据：聘用合同、岗位批准件、工资期间与送达记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对实际生效时间及工资依据，按人事权限纠正并告知受影响人员，如实说明还没弄清的地方",
     "先核定合同与生效日期无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "聘用合同、岗位批准件、工资期间与送达记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域事业人员岗位与待遇监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：岗位变更通知与聘用合同的生效日不同，补发工资清单仍按旧岗位计算。这周还得说明情况，你准备怎么办？\n依据：聘用合同、岗位批准件、工资期间与送达记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对实际生效时间及工资依据，按人事权限纠正并告知受影响人员，如实说明还没弄清的地方",
     "先核定合同与生效日期无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "聘用合同、岗位批准件、工资期间与送达记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国事业单位岗位聘用规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：岗位变更通知与聘用合同的生效日不同，补发工资清单仍按旧岗位计算。这周还得说明情况，你准备怎么办？\n依据：聘用合同、岗位批准件、工资期间与送达记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对实际生效时间及工资依据，按人事权限纠正并告知受影响人员，如实说明还没弄清的地方",
     "先核定合同与生效日期无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "聘用合同、岗位批准件、工资期间与送达记录",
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
    "text": "核对实际生效时间及工资依据，按人事权限纠正并告知受影响人员，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定合同与生效日期无争议的记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "hrss.public-personnel",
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
  "id": "hrss.FN.collective-agreements",
  "title": "企业集体合同履约核查：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：修订稿只保留企业方的签收记录，职工协商代表对轮班补偿提出的异议未入卷。工作卡在这里，等你拿主意。\n依据：协商纪要、集体合同版本、职工意见凭据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "企业集体合同履约核查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修订稿只保留企业方的签收记录，职工协商代表对轮班补偿提出的异议未入卷。工作卡在这里，等你拿主意。\n依据：协商纪要、集体合同版本、职工意见凭据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实协商程序以及原合同继续生效的条款，依法协调履约和争议处理，把双方分歧说清楚",
     "先保障已到期且无争议的权益；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协商纪要、集体合同版本、职工意见凭据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "企业集体合同履约核查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修订稿只保留企业方的签收记录，职工协商代表对轮班补偿提出的异议未入卷。工作卡在这里，等你拿主意。\n依据：协商纪要、集体合同版本、职工意见凭据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实协商程序以及原合同继续生效的条款，依法协调履约和争议处理，把双方分歧说清楚",
     "先保障已到期且无争议的权益；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协商纪要、集体合同版本、职工意见凭据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域劳动集体协商衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修订稿只保留企业方的签收记录，职工协商代表对轮班补偿提出的异议未入卷。工作卡在这里，等你拿主意。\n依据：协商纪要、集体合同版本、职工意见凭据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实协商程序以及原合同继续生效的条款，依法协调履约和争议处理，把双方分歧说清楚",
     "先保障已到期且无争议的权益；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协商纪要、集体合同版本、职工意见凭据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国职工权益与集体协商规则评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：修订稿只保留企业方的签收记录，职工协商代表对轮班补偿提出的异议未入卷。工作卡在这里，等你拿主意。\n依据：协商纪要、集体合同版本、职工意见凭据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实协商程序以及原合同继续生效的条款，依法协调履约和争议处理，把双方分歧说清楚",
     "先保障已到期且无争议的权益；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协商纪要、集体合同版本、职工意见凭据",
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
    "text": "核实协商程序以及原合同继续生效的条款，依法协调履约和争议处理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已到期且无争议的权益；剩下的约好谁来做、什么时候做",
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
   "functionKey": "hrss.collective-agreements",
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
  "id": "hrss.FN.unemployment-benefit",
  "title": "失业待遇申领续接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：短期试工被登记为正式就业，待遇系统停止支付后没有给当事人书面说明。你准备怎么向对方说明情况？\n依据：就业登记、劳动关系凭据、待遇决定及送达记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "失业待遇申领续接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：短期试工被登记为正式就业，待遇系统停止支付后没有给当事人书面说明。你准备怎么向对方说明情况？\n依据：就业登记、劳动关系凭据、待遇决定及送达记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依规则核对就业状态和待遇期间，依法恢复或调整待遇并告知异议渠道，回头问问是否真的解决",
     "先纠正确认无正式就业记录的异常停发；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "就业登记、劳动关系凭据、待遇决定及送达记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "失业待遇申领续接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：短期试工被登记为正式就业，待遇系统停止支付后没有给当事人书面说明。你准备怎么向对方说明情况？\n依据：就业登记、劳动关系凭据、待遇决定及送达记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依规则核对就业状态和待遇期间，依法恢复或调整待遇并告知异议渠道，回头问问是否真的解决",
     "先纠正确认无正式就业记录的异常停发；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "就业登记、劳动关系凭据、待遇决定及送达记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域失业保险与就业服务衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：短期试工被登记为正式就业，待遇系统停止支付后没有给当事人书面说明。你准备怎么向对方说明情况？\n依据：就业登记、劳动关系凭据、待遇决定及送达记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依规则核对就业状态和待遇期间，依法恢复或调整待遇并告知异议渠道，回头问问是否真的解决",
     "先纠正确认无正式就业记录的异常停发；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "就业登记、劳动关系凭据、待遇决定及送达记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国失业保险待遇规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：短期试工被登记为正式就业，待遇系统停止支付后没有给当事人书面说明。你准备怎么向对方说明情况？\n依据：就业登记、劳动关系凭据、待遇决定及送达记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依规则核对就业状态和待遇期间，依法恢复或调整待遇并告知异议渠道，回头问问是否真的解决",
     "先纠正确认无正式就业记录的异常停发；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "就业登记、劳动关系凭据、待遇决定及送达记录",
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
    "text": "依规则核对就业状态和待遇期间，依法恢复或调整待遇并告知异议渠道，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先纠正确认无正式就业记录的异常停发；剩下的约好谁来做、什么时候做",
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
   "line": "hrss",
   "functionKey": "hrss.unemployment-benefit",
   "kind": 2,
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
  "id": "hrss.FN.social-insurance-fund",
  "title": "社会保险待遇支付稽核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：跨地区续领时两边都保留同一月份的应付款，原经办机构未出具止付回执。这周还得说明情况，你准备怎么办？\n依据：参保关系、待遇核定记录、已付流水和停付回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "社会保险待遇支付稽核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：跨地区续领时两边都保留同一月份的应付款，原经办机构未出具止付回执。这周还得说明情况，你准备怎么办？\n依据：参保关系、待遇核定记录、已付流水和停付回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开确认应付与实付，依法核对重复期和待遇连续性，如实说明还没弄清的地方",
     "先处理能区分归属且不会造成待遇中断的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "参保关系、待遇核定记录、已付流水和停付回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "社会保险待遇支付稽核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：跨地区续领时两边都保留同一月份的应付款，原经办机构未出具止付回执。这周还得说明情况，你准备怎么办？\n依据：参保关系、待遇核定记录、已付流水和停付回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开确认应付与实付，依法核对重复期和待遇连续性，如实说明还没弄清的地方",
     "先处理能区分归属且不会造成待遇中断的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "参保关系、待遇核定记录、已付流水和停付回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域社保基金风险核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：跨地区续领时两边都保留同一月份的应付款，原经办机构未出具止付回执。这周还得说明情况，你准备怎么办？\n依据：参保关系、待遇核定记录、已付流水和停付回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开确认应付与实付，依法核对重复期和待遇连续性，如实说明还没弄清的地方",
     "先处理能区分归属且不会造成待遇中断的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "参保关系、待遇核定记录、已付流水和停付回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社保基金经办监督评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：跨地区续领时两边都保留同一月份的应付款，原经办机构未出具止付回执。这周还得说明情况，你准备怎么办？\n依据：参保关系、待遇核定记录、已付流水和停付回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开确认应付与实付，依法核对重复期和待遇连续性，如实说明还没弄清的地方",
     "先处理能区分归属且不会造成待遇中断的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "参保关系、待遇核定记录、已付流水和停付回执",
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
    "text": "分开确认应付与实付，依法核对重复期和待遇连续性，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理能区分归属且不会造成待遇中断的记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "hrss.social-insurance-fund",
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
  "id": "agri.FN.rural-industries",
  "title": "乡村产业联农服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：企业把签订采购意向的农户全计为获得稳定收益，尚未有实际回款凭证。这周还得说明情况，你准备怎么办？\n依据：合作协议、采购交付、回款与农户反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "乡村产业联农服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：企业把签订采购意向的农户全计为获得稳定收益，尚未有实际回款凭证。这周还得说明情况，你准备怎么办？\n依据：合作协议、采购交付、回款与农户反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别统计意向、实际交易和农户收益，核实承诺未兑现的责任，如实说明还没弄清的地方",
     "先复核已有交易与付款证明的农户；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合作协议、采购交付、回款与农户反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "乡村产业联农服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：企业把签订采购意向的农户全计为获得稳定收益，尚未有实际回款凭证。这周还得说明情况，你准备怎么办？\n依据：合作协议、采购交付、回款与农户反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别统计意向、实际交易和农户收益，核实承诺未兑现的责任，如实说明还没弄清的地方",
     "先复核已有交易与付款证明的农户；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合作协议、采购交付、回款与农户反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域乡村产业扶持效果：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：企业把签订采购意向的农户全计为获得稳定收益，尚未有实际回款凭证。这周还得说明情况，你准备怎么办？\n依据：合作协议、采购交付、回款与农户反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别统计意向、实际交易和农户收益，核实承诺未兑现的责任，如实说明还没弄清的地方",
     "先复核已有交易与付款证明的农户；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合作协议、采购交付、回款与农户反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国乡村产业发展和受益结果评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：企业把签订采购意向的农户全计为获得稳定收益，尚未有实际回款凭证。这周还得说明情况，你准备怎么办？\n依据：合作协议、采购交付、回款与农户反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别统计意向、实际交易和农户收益，核实承诺未兑现的责任，如实说明还没弄清的地方",
     "先复核已有交易与付款证明的农户；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "合作协议、采购交付、回款与农户反馈",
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
    "text": "分别统计意向、实际交易和农户收益，核实承诺未兑现的责任，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有交易与付款证明的农户；剩下的约好谁来做、什么时候做",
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
   "functionKey": "agri.rural-industries",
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
  "id": "audit.FN.natural-assets",
  "title": "自然资源资产离任核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：任期报告把长期形成的损耗都归入本届，原始记录没分清起始状态和任内变动。这周还得说明情况，你准备怎么办？\n依据：自然资源底账、任期节点、监测和交接记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "自然资源资产离任核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任期报告把长期形成的损耗都归入本届，原始记录没分清起始状态和任内变动。这周还得说明情况，你准备怎么办？\n依据：自然资源底账、任期节点、监测和交接记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开期初、任内变化与依法应履职责，按证据形成审计意见，如实说明还没弄清的地方",
     "先核对任期和变动记录可对应的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "自然资源底账、任期节点、监测和交接记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "自然资源资产离任核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任期报告把长期形成的损耗都归入本届，原始记录没分清起始状态和任内变动。这周还得说明情况，你准备怎么办？\n依据：自然资源底账、任期节点、监测和交接记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开期初、任内变化与依法应履职责，按证据形成审计意见，如实说明还没弄清的地方",
     "先核对任期和变动记录可对应的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "自然资源底账、任期节点、监测和交接记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域自然资源经责审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任期报告把长期形成的损耗都归入本届，原始记录没分清起始状态和任内变动。这周还得说明情况，你准备怎么办？\n依据：自然资源底账、任期节点、监测和交接记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开期初、任内变化与依法应履职责，按证据形成审计意见，如实说明还没弄清的地方",
     "先核对任期和变动记录可对应的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "自然资源底账、任期节点、监测和交接记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国自然资源资产审计准则复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任期报告把长期形成的损耗都归入本届，原始记录没分清起始状态和任内变动。这周还得说明情况，你准备怎么办？\n依据：自然资源底账、任期节点、监测和交接记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开期初、任内变化与依法应履职责，按证据形成审计意见，如实说明还没弄清的地方",
     "先核对任期和变动记录可对应的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "自然资源底账、任期节点、监测和交接记录",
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
    "text": "分开期初、任内变化与依法应履职责，按证据形成审计意见，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对任期和变动记录可对应的部分；剩下的约好谁来做、什么时候做",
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
   "functionKey": "audit.natural-assets",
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
  "id": "audit.FN.financial-audit",
  "title": "省域金融专项资金审计：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：政策资金拨出后直接计为惠及主体，实收流水与合同覆盖的对象不一致。这周还得说明情况，你准备怎么办？\n依据：资金拨付名册、机构报表、到账凭据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省域金融专项资金审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：政策资金拨出后直接计为惠及主体，实收流水与合同覆盖的对象不一致。这周还得说明情况，你准备怎么办？\n依据：资金拨付名册、机构报表、到账凭据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核查政策资金实际流向，形成审计证据和整改建议，审慎监管由相应机关处理，如实说明还没弄清的地方",
     "先核清流向与收款对象明确的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资金拨付名册、机构报表、到账凭据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国金融政策与金融机构审计：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：政策资金拨出后直接计为惠及主体，实收流水与合同覆盖的对象不一致。这周还得说明情况，你准备怎么办？\n依据：资金拨付名册、机构报表、到账凭据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核查政策资金实际流向，形成审计证据和整改建议，审慎监管由相应机关处理，如实说明还没弄清的地方",
     "先核清流向与收款对象明确的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资金拨付名册、机构报表、到账凭据",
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
  "cluster": "statistics",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核查政策资金实际流向，形成审计证据和整改建议，审慎监管由相应机关处理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清流向与收款对象明确的批次；剩下的约好谁来做、什么时候做",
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
   "functionKey": "audit.financial-audit",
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
  "id": "power.FN.energy-services",
  "title": "用户综合能源服务核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：节能服务按预计降耗结算，客户提供的实际使用情况未按相同口径计量。你准备怎么向对方说明情况？\n依据：服务合同、可比期计量、设备运行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "用户综合能源服务核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：节能服务按预计降耗结算，客户提供的实际使用情况未按相同口径计量。你准备怎么向对方说明情况？\n依据：服务合同、可比期计量、设备运行记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际降耗与服务边界，依合同更正结算并保留复核，回头问问是否真的解决",
     "先核实具备同口径计量的服务期；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、可比期计量、设备运行记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "用户综合能源服务核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：节能服务按预计降耗结算，客户提供的实际使用情况未按相同口径计量。你准备怎么向对方说明情况？\n依据：服务合同、可比期计量、设备运行记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际降耗与服务边界，依合同更正结算并保留复核，回头问问是否真的解决",
     "先核实具备同口径计量的服务期；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、可比期计量、设备运行记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域综合能源服务监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：节能服务按预计降耗结算，客户提供的实际使用情况未按相同口径计量。你准备怎么向对方说明情况？\n依据：服务合同、可比期计量、设备运行记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际降耗与服务边界，依合同更正结算并保留复核，回头问问是否真的解决",
     "先核实具备同口径计量的服务期；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、可比期计量、设备运行记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国综合能源服务合同评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：节能服务按预计降耗结算，客户提供的实际使用情况未按相同口径计量。你准备怎么向对方说明情况？\n依据：服务合同、可比期计量、设备运行记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际降耗与服务边界，依合同更正结算并保留复核，回头问问是否真的解决",
     "先核实具备同口径计量的服务期；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、可比期计量、设备运行记录",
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
  "cluster": "supply",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实实际降耗与服务边界，依合同更正结算并保留复核，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实具备同口径计量的服务期；剩下的约好谁来做、什么时候做",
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
   "line": "power",
   "functionKey": "power.energy-services",
   "kind": 2,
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
  "id": "npc.FN.social-development",
  "title": "社会保障服务专题审阅：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：报告以发出电子通知数作为取得待遇的人数，线下服务没有分项。这周还得说明情况，你准备怎么办？\n依据：服务对象范围、送达和实收凭证、年度目标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "社会保障服务专题审阅：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告以发出电子通知数作为取得待遇的人数，线下服务没有分项。这周还得说明情况，你准备怎么办？\n依据：服务对象范围、送达和实收凭证、年度目标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际服务受益形成监督建议，具体待遇仍依法由责任部门办理，如实说明还没弄清的地方",
     "先核对已有明确到账和服务回执的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务对象范围、送达和实收凭证、年度目标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "社会保障服务专题审阅：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告以发出电子通知数作为取得待遇的人数，线下服务没有分项。这周还得说明情况，你准备怎么办？\n依据：服务对象范围、送达和实收凭证、年度目标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按实际服务受益形成监督建议，具体待遇仍依法由责任部门办理，如实说明还没弄清的地方",
     "先核对已有明确到账和服务回执的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务对象范围、送达和实收凭证、年度目标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级社会建设履职监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告以发出电子通知数作为取得待遇的人数，线下服务没有分项。这周还得说明情况，你准备怎么办？\n依据：服务对象范围、送达和实收凭证、年度目标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按实际服务受益形成监督建议，具体待遇仍依法由责任部门办理，如实说明还没弄清的地方",
     "先核对已有明确到账和服务回执的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务对象范围、送达和实收凭证、年度目标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社会建设政策落实评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告以发出电子通知数作为取得待遇的人数，线下服务没有分项。这周还得说明情况，你准备怎么办？\n依据：服务对象范围、送达和实收凭证、年度目标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按实际服务受益形成监督建议，具体待遇仍依法由责任部门办理，如实说明还没弄清的地方",
     "先核对已有明确到账和服务回执的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务对象范围、送达和实收凭证、年度目标",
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
    "text": "按实际服务受益形成监督建议，具体待遇仍依法由责任部门办理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对已有明确到账和服务回执的部分；剩下的约好谁来做、什么时候做",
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
   "functionKey": "npc.social-development",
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
  "id": "case.grain",
  "title": "粮食轮换保供：轮换报价没计临时运输",
  "body": "本机关收到这一独立业务事项。轮换报价没计临时运输。本节点的核验材料为轮换合同、实际仓容与运输报价。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "粮食轮换保供：轮换报价没计临时运输",
    "body": "本机关收到这一独立业务事项。轮换报价没计临时运输。本节点的核验材料为轮换合同、实际仓容与运输报价。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核算完整轮换成本和最低保障，形成合法批次安排",
     "先安排运力与资金齐备批次，保留其余原库存；剩余事项继续保留在余项清单",
     "保存轮换合同、实际仓容与运输报价及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改轮换合同、实际仓容与运输报价中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "粮食轮换保供：轮换报价没计临时运输",
    "body": "本机关收到这一独立业务事项。轮换报价没计临时运输。本节点的核验材料为轮换合同、实际仓容与运输报价。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核算完整轮换成本和最低保障，形成合法批次安排",
     "先安排运力与资金齐备批次，保留其余原库存；剩余事项继续保留在余项清单",
     "保存轮换合同、实际仓容与运输报价及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改轮换合同、实际仓容与运输报价中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域粮食轮换协调：轮换报价没计临时运输",
    "body": "本机关收到这一独立业务事项。轮换报价没计临时运输。本节点的核验材料为轮换合同、实际仓容与运输报价。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核算完整轮换成本和最低保障，形成合法批次安排",
     "先安排运力与资金齐备批次，保留其余原库存；剩余事项继续保留在余项清单",
     "保存轮换合同、实际仓容与运输报价及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改轮换合同、实际仓容与运输报价中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省粮食轮换保供：轮换报价没计临时运输",
    "body": "本机关收到这一独立业务事项。轮换报价没计临时运输。本节点的核验材料为轮换合同、实际仓容与运输报价。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核算完整轮换成本和最低保障，形成合法批次安排",
     "先安排运力与资金齐备批次，保留其余原库存；剩余事项继续保留在余项清单",
     "保存轮换合同、实际仓容与运输报价及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改轮换合同、实际仓容与运输报价中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "核算完整轮换成本和最低保障，形成合法批次安排",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排运力与资金齐备批次，保留其余原库存；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存轮换合同、实际仓容与运输报价及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改轮换合同、实际仓容与运输报价中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "grain",
  "coreKey": "case.grain",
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
  "id": "case.arrears",
  "title": "合同欠款清理：清单将争议合同全计作到期欠款",
  "body": "本机关收到这一独立业务事项。清单将争议合同全计作到期欠款。本节点的核验材料为合同期限、预算依据与债权确认。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "合同欠款清理：清单将争议合同全计作到期欠款",
    "body": "本机关收到这一独立业务事项。清单将争议合同全计作到期欠款。本节点的核验材料为合同期限、预算依据与债权确认。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分合法到期义务、争议及未到期款项，形成合规清理计划",
     "先纳入证据齐备到期义务，其余设置复核期限；剩余事项继续保留在余项清单",
     "保存合同期限、预算依据与债权确认及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改合同期限、预算依据与债权确认中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "合同欠款清理：清单将争议合同全计作到期欠款",
    "body": "本机关收到这一独立业务事项。清单将争议合同全计作到期欠款。本节点的核验材料为合同期限、预算依据与债权确认。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分合法到期义务、争议及未到期款项，形成合规清理计划",
     "先纳入证据齐备到期义务，其余设置复核期限；剩余事项继续保留在余项清单",
     "保存合同期限、预算依据与债权确认及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改合同期限、预算依据与债权确认中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域财政欠款治理：清单将争议合同全计作到期欠款",
    "body": "本机关收到这一独立业务事项。清单将争议合同全计作到期欠款。本节点的核验材料为合同期限、预算依据与债权确认。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分合法到期义务、争议及未到期款项，形成合规清理计划",
     "先纳入证据齐备到期义务，其余设置复核期限；剩余事项继续保留在余项清单",
     "保存合同期限、预算依据与债权确认及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改合同期限、预算依据与债权确认中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "财政支出履约规则评估：清单将争议合同全计作到期欠款",
    "body": "本机关收到这一独立业务事项。清单将争议合同全计作到期欠款。本节点的核验材料为合同期限、预算依据与债权确认。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分合法到期义务、争议及未到期款项，形成合规清理计划",
     "先纳入证据齐备到期义务，其余设置复核期限；剩余事项继续保留在余项清单",
     "保存合同期限、预算依据与债权确认及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改合同期限、预算依据与债权确认中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "区分合法到期义务、争议及未到期款项，形成合规清理计划",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先纳入证据齐备到期义务，其余设置复核期限；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存合同期限、预算依据与债权确认及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改合同期限、预算依据与债权确认中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "arrears",
  "coreKey": "case.arrears",
  "crossMonthRoot": true,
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
  "id": "case.lift",
  "title": "电梯更新衔接：更新方案未明确产权和维保责任",
  "body": "本机关收到这一独立业务事项。更新方案未明确产权和维保责任。本节点的核验材料为产权、业主程序与维保合同。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "电梯更新衔接：更新方案未明确产权和维保责任",
    "body": "本机关收到这一独立业务事项。更新方案未明确产权和维保责任。本节点的核验材料为产权、业主程序与维保合同。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依权限核清合法意见和责任，形成安全过渡安排",
     "先安排责任清楚设备，其他设备依法补核；剩余事项继续保留在余项清单",
     "保存产权、业主程序与维保合同及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改产权、业主程序与维保合同中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "电梯更新衔接：更新方案未明确产权和维保责任",
    "body": "本机关收到这一独立业务事项。更新方案未明确产权和维保责任。本节点的核验材料为产权、业主程序与维保合同。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依权限核清合法意见和责任，形成安全过渡安排",
     "先安排责任清楚设备，其他设备依法补核；剩余事项继续保留在余项清单",
     "保存产权、业主程序与维保合同及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改产权、业主程序与维保合同中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域住宅设备更新保障：更新方案未明确产权和维保责任",
    "body": "本机关收到这一独立业务事项。更新方案未明确产权和维保责任。本节点的核验材料为产权、业主程序与维保合同。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依权限核清合法意见和责任，形成安全过渡安排",
     "先安排责任清楚设备，其他设备依法补核；剩余事项继续保留在余项清单",
     "保存产权、业主程序与维保合同及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改产权、业主程序与维保合同中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "住宅设备更新政策评估：更新方案未明确产权和维保责任",
    "body": "本机关收到这一独立业务事项。更新方案未明确产权和维保责任。本节点的核验材料为产权、业主程序与维保合同。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依权限核清合法意见和责任，形成安全过渡安排",
     "先安排责任清楚设备，其他设备依法补核；剩余事项继续保留在余项清单",
     "保存产权、业主程序与维保合同及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改产权、业主程序与维保合同中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依权限核清合法意见和责任，形成安全过渡安排",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排责任清楚设备，其他设备依法补核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存产权、业主程序与维保合同及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改产权、业主程序与维保合同中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "urban",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "lift",
  "coreKey": "case.lift",
  "crossMonthRoot": true,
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
  "id": "case.shelter",
  "title": "避险场所保障：场所容量未扣除封闭区域",
  "body": "本机关收到这一独立业务事项。场所容量未扣除封闭区域。本节点的核验材料为现场可用面积、通道与物资台账。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "避险场所保障：场所容量未扣除封闭区域",
    "body": "本机关收到这一独立业务事项。场所容量未扣除封闭区域。本节点的核验材料为现场可用面积、通道与物资台账。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实可用容量核定避险安排和替代场所",
     "先落实安全可用区域，其余保留替代安排；剩余事项继续保留在余项清单",
     "保存现场可用面积、通道与物资台账及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改现场可用面积、通道与物资台账中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "避险场所保障：场所容量未扣除封闭区域",
    "body": "本机关收到这一独立业务事项。场所容量未扣除封闭区域。本节点的核验材料为现场可用面积、通道与物资台账。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实可用容量核定避险安排和替代场所",
     "先落实安全可用区域，其余保留替代安排；剩余事项继续保留在余项清单",
     "保存现场可用面积、通道与物资台账及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改现场可用面积、通道与物资台账中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域避险能力复核：场所容量未扣除封闭区域",
    "body": "本机关收到这一独立业务事项。场所容量未扣除封闭区域。本节点的核验材料为现场可用面积、通道与物资台账。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实可用容量核定避险安排和替代场所",
     "先落实安全可用区域，其余保留替代安排；剩余事项继续保留在余项清单",
     "保存现场可用面积、通道与物资台账及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改现场可用面积、通道与物资台账中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省应急避险协作评估：场所容量未扣除封闭区域",
    "body": "本机关收到这一独立业务事项。场所容量未扣除封闭区域。本节点的核验材料为现场可用面积、通道与物资台账。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实可用容量核定避险安排和替代场所",
     "先落实安全可用区域，其余保留替代安排；剩余事项继续保留在余项清单",
     "保存现场可用面积、通道与物资台账及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改现场可用面积、通道与物资台账中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "按真实可用容量核定避险安排和替代场所",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先落实安全可用区域，其余保留替代安排；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存现场可用面积、通道与物资台账及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改现场可用面积、通道与物资台账中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "shelter",
  "coreKey": "case.shelter",
  "crossMonthRoot": true,
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "mem",
  "ownerLine": "mem",
  "version": 4,
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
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
  "id": "case.guarantee",
  "title": "国企担保风险处置：担保清单漏掉了续期合同",
  "body": "本机关收到这一独立业务事项。担保清单漏掉了续期合同。本节点的核验材料为合同、董事会授权与债权函证。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "国企担保风险处置：担保清单漏掉了续期合同",
    "body": "本机关收到这一独立业务事项。担保清单漏掉了续期合同。本节点的核验材料为合同、董事会授权与债权函证。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依出资人职责核清实际敞口和合法授权，形成监督意见",
     "先揭示已核担保，续期疑点单列函证；剩余事项继续保留在余项清单",
     "保存合同、董事会授权与债权函证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改合同、董事会授权与债权函证中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企担保风险处置：担保清单漏掉了续期合同",
    "body": "本机关收到这一独立业务事项。担保清单漏掉了续期合同。本节点的核验材料为合同、董事会授权与债权函证。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依出资人职责核清实际敞口和合法授权，形成监督意见",
     "先揭示已核担保，续期疑点单列函证；剩余事项继续保留在余项清单",
     "保存合同、董事会授权与债权函证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改合同、董事会授权与债权函证中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域国企担保监管：担保清单漏掉了续期合同",
    "body": "本机关收到这一独立业务事项。担保清单漏掉了续期合同。本节点的核验材料为合同、董事会授权与债权函证。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依出资人职责核清实际敞口和合法授权，形成监督意见",
     "先揭示已核担保，续期疑点单列函证；剩余事项继续保留在余项清单",
     "保存合同、董事会授权与债权函证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改合同、董事会授权与债权函证中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国有资产担保监管评估：担保清单漏掉了续期合同",
    "body": "本机关收到这一独立业务事项。担保清单漏掉了续期合同。本节点的核验材料为合同、董事会授权与债权函证。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依出资人职责核清实际敞口和合法授权，形成监督意见",
     "先揭示已核担保，续期疑点单列函证；剩余事项继续保留在余项清单",
     "保存合同、董事会授权与债权函证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改合同、董事会授权与债权函证中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依出资人职责核清实际敞口和合法授权，形成监督意见",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先揭示已核担保，续期疑点单列函证；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存合同、董事会授权与债权函证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改合同、董事会授权与债权函证中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "guarantee",
  "coreKey": "case.guarantee",
  "crossMonthRoot": true,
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
  "id": "case.rectify",
  "title": "审计整改追踪：整改方案将追回与账面调整混用",
  "body": "本机关收到这一独立业务事项。整改方案将追回与账面调整混用。本节点的核验材料为审计问题、资金原件与整改责任。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "审计整改追踪：整改方案将追回与账面调整混用",
    "body": "本机关收到这一独立业务事项。整改方案将追回与账面调整混用。本节点的核验材料为审计问题、资金原件与整改责任。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核定追回、调整和制度整改要求，不预设责任结论",
     "先安排事实明确整改，争议部分继续复核；剩余事项继续保留在余项清单",
     "保存审计问题、资金原件与整改责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改审计问题、资金原件与整改责任中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "审计整改追踪：整改方案将追回与账面调整混用",
    "body": "本机关收到这一独立业务事项。整改方案将追回与账面调整混用。本节点的核验材料为审计问题、资金原件与整改责任。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核定追回、调整和制度整改要求，不预设责任结论",
     "先安排事实明确整改，争议部分继续复核；剩余事项继续保留在余项清单",
     "保存审计问题、资金原件与整改责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改审计问题、资金原件与整改责任中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域审计整改复核：整改方案将追回与账面调整混用",
    "body": "本机关收到这一独立业务事项。整改方案将追回与账面调整混用。本节点的核验材料为审计问题、资金原件与整改责任。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核定追回、调整和制度整改要求，不预设责任结论",
     "先安排事实明确整改，争议部分继续复核；剩余事项继续保留在余项清单",
     "保存审计问题、资金原件与整改责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改审计问题、资金原件与整改责任中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "审计整改执行机制评估：整改方案将追回与账面调整混用",
    "body": "本机关收到这一独立业务事项。整改方案将追回与账面调整混用。本节点的核验材料为审计问题、资金原件与整改责任。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核定追回、调整和制度整改要求，不预设责任结论",
     "先安排事实明确整改，争议部分继续复核；剩余事项继续保留在余项清单",
     "保存审计问题、资金原件与整改责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改审计问题、资金原件与整改责任中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "分别核定追回、调整和制度整改要求，不预设责任结论",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排事实明确整改，争议部分继续复核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存审计问题、资金原件与整改责任及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改审计问题、资金原件与整改责任中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "rectify",
  "coreKey": "case.rectify",
  "crossMonthRoot": true,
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
  "id": "case.supplies",
  "title": "机关物资交接：交接表把借用设备写成自有",
  "body": "本机关收到这一独立业务事项。交接表把借用设备写成自有。本节点的核验材料为本机关资产、借用协议与实物。\n仅办本机关资料、组织与保障；业务决定交有权机关。",
  "bandScenes": {
   "town": {
    "title": "机关物资交接：交接表把借用设备写成自有",
    "body": "本机关收到这一独立业务事项。交接表把借用设备写成自有。本节点的核验材料为本机关资产、借用协议与实物。\n仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关资产和合法使用边界，形成真实交接",
     "先交接无争议物资，借用部分另核；剩余事项继续保留在余项清单",
     "保存本机关资产、借用协议与实物及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改本机关资产、借用协议与实物中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关物资交接：交接表把借用设备写成自有",
    "body": "本机关收到这一独立业务事项。交接表把借用设备写成自有。本节点的核验材料为本机关资产、借用协议与实物。\n仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关资产和合法使用边界，形成真实交接",
     "先交接无争议物资，借用部分另核；剩余事项继续保留在余项清单",
     "保存本机关资产、借用协议与实物及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改本机关资产、借用协议与实物中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关物资交接：交接表把借用设备写成自有",
    "body": "本机关收到这一独立业务事项。交接表把借用设备写成自有。本节点的核验材料为本机关资产、借用协议与实物。\n仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关资产和合法使用边界，形成真实交接",
     "先交接无争议物资，借用部分另核；剩余事项继续保留在余项清单",
     "保存本机关资产、借用协议与实物及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改本机关资产、借用协议与实物中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "机关物资交接：交接表把借用设备写成自有",
    "body": "本机关收到这一独立业务事项。交接表把借用设备写成自有。本节点的核验材料为本机关资产、借用协议与实物。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关资产和合法使用边界，形成真实交接",
     "先交接无争议物资，借用部分另核；剩余事项继续保留在余项清单",
     "保存本机关资产、借用协议与实物及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改本机关资产、借用协议与实物中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "机关物资交接：交接表把借用设备写成自有",
    "body": "本机关收到这一独立业务事项。交接表把借用设备写成自有。本节点的核验材料为本机关资产、借用协议与实物。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关资产和合法使用边界，形成真实交接",
     "先交接无争议物资，借用部分另核；剩余事项继续保留在余项清单",
     "保存本机关资产、借用协议与实物及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改本机关资产、借用协议与实物中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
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
  "opts": [
   {
    "act": "verify",
    "text": "核清本机关资产和合法使用边界，形成真实交接",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先交接无争议物资，借用部分另核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存本机关资产、借用协议与实物及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改本机关资产、借用协议与实物中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "scope": "internal",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "supplies",
  "coreKey": "case.supplies",
  "crossMonthRoot": true,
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
  "id": "case.energy",
  "title": "公共机构节能合同：节能基准没有扣除长期停用楼层",
  "body": "本机关收到这一独立业务事项。节能基准没有扣除长期停用楼层。本节点的核验材料为历史能耗、使用面积与合同基准。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "公共机构节能合同：节能基准没有扣除长期停用楼层",
    "body": "本机关收到这一独立业务事项。节能基准没有扣除长期停用楼层。本节点的核验材料为历史能耗、使用面积与合同基准。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实可比基准及合法付款条件，不承诺虚假节能",
     "先核定稳定使用楼层，其他楼层待复核；剩余事项继续保留在余项清单",
     "保存历史能耗、使用面积与合同基准及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改历史能耗、使用面积与合同基准中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公共机构节能合同：节能基准没有扣除长期停用楼层",
    "body": "本机关收到这一独立业务事项。节能基准没有扣除长期停用楼层。本节点的核验材料为历史能耗、使用面积与合同基准。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实可比基准及合法付款条件，不承诺虚假节能",
     "先核定稳定使用楼层，其他楼层待复核；剩余事项继续保留在余项清单",
     "保存历史能耗、使用面积与合同基准及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改历史能耗、使用面积与合同基准中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域公共机构节能复核：节能基准没有扣除长期停用楼层",
    "body": "本机关收到这一独立业务事项。节能基准没有扣除长期停用楼层。本节点的核验材料为历史能耗、使用面积与合同基准。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实可比基准及合法付款条件，不承诺虚假节能",
     "先核定稳定使用楼层，其他楼层待复核；剩余事项继续保留在余项清单",
     "保存历史能耗、使用面积与合同基准及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改历史能耗、使用面积与合同基准中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "公共机构节能绩效规则评估：节能基准没有扣除长期停用楼层",
    "body": "本机关收到这一独立业务事项。节能基准没有扣除长期停用楼层。本节点的核验材料为历史能耗、使用面积与合同基准。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实可比基准及合法付款条件，不承诺虚假节能",
     "先核定稳定使用楼层，其他楼层待复核；剩余事项继续保留在余项清单",
     "保存历史能耗、使用面积与合同基准及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改历史能耗、使用面积与合同基准中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "核实可比基准及合法付款条件，不承诺虚假节能",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定稳定使用楼层，其他楼层待复核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存历史能耗、使用面积与合同基准及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改历史能耗、使用面积与合同基准中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "energy",
  "coreKey": "case.energy",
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
    "act": "verify",
    "mods": {},
    "text": "对照合同、计量和预算依据核实全量支付条件，将已核与待核结论一并拟报主管"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "只对可独立计量且具备合法条件的部分拟报支付，争议工程单列复核期限，接受分次回款"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保存合同差异和缺失签证，提出补核清单报主管，未满足条件的继续待核"
   },
   {
    "act": "push",
    "mods": {},
    "text": "按未经核实的申报量直接签报全部合格支付，隐去合同与计量差异"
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
    "act": "verify",
    "mods": {},
    "text": "核灾损急需并合法动预备费：先核灾情和抢修清单，按急需动用预备费，同时向上报灾情争取补助"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "分段保障抢通再修复：依法先安排最急部分，其余申请预算调剂与上级补助，接受完整修复分期"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交灾损资金方案会审：附清单与预备费余额，待有权机关批准后支付"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "未走审批按申请全拨：以灾情要紧跳过必要核验，把预备费一次花尽"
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
  "body": "{project}主体已完成，后续{amount}尚无落实的资金来源。项目单位要求企业垫资，后续付款、维护费用和缓建成本还需核实。",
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
  ]
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
