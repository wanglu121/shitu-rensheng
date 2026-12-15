/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["clerical"] =
[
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
  ],
  "facts": {
   "issue": "{project}申请付款，送审清单与合同计量范围不一致。监理签字不能证明所有款项均满足支付条件；本机关须分开已核实、争议和未取得合法预算依据的部分。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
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
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "对照申报、财务和发票原件核实期间差异，拟成如实核验件报主管，再向市级税务机关反馈"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "分列已核数据与待核差额，先报来源完整的部分，其余明确补证期限"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保存原始对照与疑点，请主管核定核验范围和口径后报送"
   },
   {
    "act": "push",
    "mods": {},
    "text": "抹平差额并删除原件，向市级税务机关虚报全部一致"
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
   "issue": "市级税务机关要求本县核实重点税源。账面和申报数不一致，涉及期间与交易归属尚未查清。本机关在{days}内如实报送已核事实与待核项，不把数据疑点直接当成违法结论。",
   "basis": "",
   "rule": "",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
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
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对工程进度和监理记录，提出分批付款计划，报主管审定"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先报已核实且材料齐全的标段，其余等报告补签后再报"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "退回缺签字的报告，等监理确认和负责人审定再提付款意见"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "没核工程进度就替监理签报告并申请放款，验收以后再做"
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
   "issue": "两个标段的{amount}尚未支付，验量与监理记录缺签字。本机关需要核实已完成且满足支付条件的工作，未核部分保留补证期限，不把项目单位垫资当作合法付款依据。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "officenew.C4.dispatch",
  "source": "own",
  "cluster": "office_affairs",
  "title": "用印台收到了没有签发页的通知",
  "opts": [
   {
    "act": "verify",
    "text": "补核签发与会签记录，统一正文附件版本后依规定用印",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办已签发的独立通知，其余留待下一批次，说明延期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记送印件和授权缺口，退回承办部门核签",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用上一批通知的签发页复印装订后用印",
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
   "issue": "承办单位出具的邮件只证明已核稿，没有签发人批准，附件还含另一机关意见。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "officenew.C4.lookup",
  "source": "people",
  "cluster": "office_affairs",
  "title": "家属申请查阅归档材料，只拿到扫描件首页",
  "opts": [
   {
    "act": "verify",
    "text": "核实查阅资格，遮蔽无关信息并提供足以核对日期的摘录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提供日期证明，全文摘录依规定另审，说明取件时间",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记申请范围与依据，请档案主管核定可查范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用电话把整页内容报给申请人，事后不登记",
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
   "issue": "卷宗可查，但涉及同一页上其他人的信息；家属需要核对当年的迁出时间。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "dutypersonnelnew.C4.departure",
  "source": "own",
  "cluster": "office_affairs",
  "title": "短期借调结束，交接表上少了两项保密权限",
  "opts": [
   {
    "act": "verify",
    "text": "核清人事通知、归档及授权名单，安排两个单位逐项签收交接",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先撤涉密授权，普通业务账号按在办件情况分批改归属",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记交接遗漏，报人事分管确认谁接手在办事项",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把借调延长期写进系统，保留原权限不用重新办",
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
  ],
  "facts": {
   "issue": "借调人员按时报到原机关，新旧科室都觉得对方会办理权限注销。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "dutyofficenew.C4.return",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "归档移交期间有人急需调阅两份原件",
  "opts": [
   {
    "act": "verify",
    "text": "共同开箱按目录核验，依法办理临时调阅并做好复封回执",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提供可核认证的副本，原件待正式签收后调阅",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保全封箱清单和申请凭证，请档案责任人决定流程",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "直接让借阅人取走原件，移交单仍写箱内完整",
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
   "issue": "业务部门已封箱，档案室尚未逐件签收，原件丢失责任难认。",
   "basis": "",
   "rule": "",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.1.0",
  "title": "机关档案交接：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关档案交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：电子目录有记录但原卷缺失。这周就要答复，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关档案交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：电子目录有记录但原卷缺失。这周就要答复，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关档案交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：电子目录有记录但原卷缺失。这周就要答复，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关档案交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：电子目录有记录但原卷缺失。这周就要答复，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关档案交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：电子目录有记录但原卷缺失。这周就要答复，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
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
    "text": "追索缺卷并分项签收，不凭目录确认收到原件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接收原件和目录吻合的卷宗；剩下的分期推进，每期定死时限",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本机关有关承办环节送来的两份资料对不上：电子目录有记录但原卷缺失。这周就要答复，你准备怎么办？",
   "basis": "档案目录、调阅记录与移交清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.1.1",
  "title": "机关档案交接：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关档案交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：电子目录有记录但原卷缺失。人手只够做一部分，你打算怎么安排？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，再安排剩下的工作",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关档案交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：电子目录有记录但原卷缺失。人手只够做一部分，你打算怎么安排？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，再安排剩下的工作",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关档案交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：电子目录有记录但原卷缺失。人手只够做一部分，你打算怎么安排？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，再安排剩下的工作",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关档案交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：电子目录有记录但原卷缺失。人手只够做一部分，你打算怎么安排？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，再安排剩下的工作",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关档案交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：电子目录有记录但原卷缺失。人手只够做一部分，你打算怎么安排？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，再安排剩下的工作",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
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
    "text": "追索缺卷并分项签收，不凭目录确认收到原件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接收原件和目录吻合的卷宗；余项立台账，逐项写明责任人和节点",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：电子目录有记录但原卷缺失。人手只够做一部分，你打算怎么安排？",
   "basis": "档案目录、调阅记录与移交清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.1.3",
  "title": "机关档案交接：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关档案交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：电子目录有记录但原卷缺失。工作卡在这里，等你拿主意。\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，把双方分歧说清楚",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关档案交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：电子目录有记录但原卷缺失。工作卡在这里，等你拿主意。\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，把双方分歧说清楚",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关档案交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：电子目录有记录但原卷缺失。工作卡在这里，等你拿主意。\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，把双方分歧说清楚",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关档案交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：电子目录有记录但原卷缺失。工作卡在这里，等你拿主意。\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，把双方分歧说清楚",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关档案交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：电子目录有记录但原卷缺失。工作卡在这里，等你拿主意。\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，把双方分歧说清楚",
     "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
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
    "text": "追索缺卷并分项签收，不凭目录确认收到原件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接收原件和目录吻合的卷宗；余项立台账，逐项写明责任人和节点",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：电子目录有记录但原卷缺失。工作卡在这里，等你拿主意。",
   "basis": "档案目录、调阅记录与移交清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.1.4",
  "title": "机关档案交接：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关档案交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：电子目录有记录但原卷缺失。这周还得说明情况，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，如实说明还没弄清的地方",
     "先接收原件和目录吻合的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关档案交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：电子目录有记录但原卷缺失。这周还得说明情况，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，如实说明还没弄清的地方",
     "先接收原件和目录吻合的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关档案交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：电子目录有记录但原卷缺失。这周还得说明情况，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，如实说明还没弄清的地方",
     "先接收原件和目录吻合的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关档案交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：电子目录有记录但原卷缺失。这周还得说明情况，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，如实说明还没弄清的地方",
     "先接收原件和目录吻合的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关档案交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：电子目录有记录但原卷缺失。这周还得说明情况，你准备怎么办？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，如实说明还没弄清的地方",
     "先接收原件和目录吻合的卷宗；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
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
    "text": "追索缺卷并分项签收，不凭目录确认收到原件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接收原件和目录吻合的卷宗；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：电子目录有记录但原卷缺失。这周还得说明情况，你准备怎么办？",
   "basis": "档案目录、调阅记录与移交清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.1.5",
  "title": "机关档案交接：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关档案交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：电子目录有记录但原卷缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，没做完就继续处理",
     "先接收原件和目录吻合的卷宗；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关档案交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：电子目录有记录但原卷缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，没做完就继续处理",
     "先接收原件和目录吻合的卷宗；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关档案交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：电子目录有记录但原卷缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，没做完就继续处理",
     "先接收原件和目录吻合的卷宗；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关档案交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：电子目录有记录但原卷缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，没做完就继续处理",
     "先接收原件和目录吻合的卷宗；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关档案交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：电子目录有记录但原卷缺失。有人建议先算完成、以后再补，你会怎么选？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，没做完就继续处理",
     "先接收原件和目录吻合的卷宗；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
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
    "text": "追索缺卷并分项签收，不凭目录确认收到原件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接收原件和目录吻合的卷宗；没办完的列张清单，写明谁接手、何时交",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本机关有关承办环节说事情已经办完，你却发现：电子目录有记录但原卷缺失。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "档案目录、调阅记录与移交清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "office.FN.classified-incident",
  "title": "涉密材料误发线索核查：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "涉密材料误发线索核查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：一份误发报告依据的是收件端截图，材料是否实际外传尚未核明。这周还得说明情况，你准备怎么办？\n依据：有效密级、授权和流转记录、报告回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "先依法保全和报告，核对责任与程序，事实认定和处分由有权机关办理，如实说明还没弄清的地方",
     "先限制无关账号继续访问并记录影响；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效密级、授权和流转记录、报告回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "涉密材料误发线索核查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：一份误发报告依据的是收件端截图，材料是否实际外传尚未核明。这周还得说明情况，你准备怎么办？\n依据：有效密级、授权和流转记录、报告回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "先依法保全和报告，核对责任与程序，事实认定和处分由有权机关办理，如实说明还没弄清的地方",
     "先限制无关账号继续访问并记录影响；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效密级、授权和流转记录、报告回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域保密事件程序监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：一份误发报告依据的是收件端截图，材料是否实际外传尚未核明。这周还得说明情况，你准备怎么办？\n依据：有效密级、授权和流转记录、报告回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "先依法保全和报告，核对责任与程序，事实认定和处分由有权机关办理，如实说明还没弄清的地方",
     "先限制无关账号继续访问并记录影响；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效密级、授权和流转记录、报告回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国保密行政检查与处置评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：一份误发报告依据的是收件端截图，材料是否实际外传尚未核明。这周还得说明情况，你准备怎么办？\n依据：有效密级、授权和流转记录、报告回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "先依法保全和报告，核对责任与程序，事实认定和处分由有权机关办理，如实说明还没弄清的地方",
     "先限制无关账号继续访问并记录影响；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效密级、授权和流转记录、报告回执",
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
    "text": "先依法保全和报告，核对责任与程序，事实认定和处分由有权机关办理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先限制无关账号继续访问并记录影响；剩下的分期推进，每期定死时限",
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
   "functionKey": "office.classified-incident",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：一份误发报告依据的是收件端截图，材料是否实际外传尚未核明。这周还得说明情况，你准备怎么办？",
   "basis": "有效密级、授权和流转记录、报告回执。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "org.F4.6.0",
  "line": "org",
  "ownerLine": "org",
  "title": "公务员招录核验：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公务员招录核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：招录把资格初审当成政审，档案与经历未核。这周就要答复，你准备怎么办？\n依据：招录材料、档案审核与经历佐证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格",
     "先核清档案与佐证完整的报考者；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公务员招录核验：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：招录把资格初审当成政审，档案与经历未核。这周就要答复，你准备怎么办？\n依据：招录材料、档案审核与经历佐证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格",
     "先核清档案与佐证完整的报考者；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域招录工作监督：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：招录把资格初审当成政审，档案与经历未核。这周就要答复，你准备怎么办？\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格",
     "先核清档案与佐证完整的报考者；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公务员招录规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：招录把资格初审当成政审，档案与经历未核。这周就要答复，你准备怎么办？\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格",
     "先核清档案与佐证完整的报考者；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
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
    "text": "按审核规则核清经历，依法取消不符资格",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：招录把资格初审当成政审，档案与经历未核。这周就要答复，你准备怎么办？",
   "basis": "招录材料、档案审核与经历佐证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "org.F4.6.1",
  "line": "org",
  "ownerLine": "org",
  "title": "公务员招录核验：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公务员招录核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：招录把资格初审当成政审，档案与经历未核。人手只够做一部分，你打算怎么安排？\n依据：招录材料、档案审核与经历佐证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，再安排剩下的工作",
     "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公务员招录核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：招录把资格初审当成政审，档案与经历未核。人手只够做一部分，你打算怎么安排？\n依据：招录材料、档案审核与经历佐证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，再安排剩下的工作",
     "先核清档案与佐证完整的报考者；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域招录工作监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：招录把资格初审当成政审，档案与经历未核。人手只够做一部分，你打算怎么安排？\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，再安排剩下的工作",
     "先核清档案与佐证完整的报考者；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公务员招录规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：招录把资格初审当成政审，档案与经历未核。人手只够做一部分，你打算怎么安排？\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，再安排剩下的工作",
     "先核清档案与佐证完整的报考者；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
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
    "text": "按审核规则核清经历，依法取消不符资格，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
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
   "line": "org",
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
   "issue": "新一轮工作要开始了，却发现：招录把资格初审当成政审，档案与经历未核。人手只够做一部分，你打算怎么安排？",
   "basis": "招录材料、档案审核与经历佐证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "org.F4.6.3",
  "line": "org",
  "ownerLine": "org",
  "title": "公务员招录核验：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公务员招录核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：招录把资格初审当成政审，档案与经历未核。工作卡在这里，等你拿主意。\n依据：招录材料、档案审核与经历佐证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，把双方分歧说清楚",
     "先核清档案与佐证完整的报考者；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公务员招录核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：招录把资格初审当成政审，档案与经历未核。工作卡在这里，等你拿主意。\n依据：招录材料、档案审核与经历佐证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，把双方分歧说清楚",
     "先核清档案与佐证完整的报考者；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域招录工作监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：招录把资格初审当成政审，档案与经历未核。工作卡在这里，等你拿主意。\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，把双方分歧说清楚",
     "先核清档案与佐证完整的报考者；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国公务员招录规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：招录把资格初审当成政审，档案与经历未核。工作卡在这里，等你拿主意。\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，把双方分歧说清楚",
     "先核清档案与佐证完整的报考者；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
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
    "text": "按审核规则核清经历，依法取消不符资格，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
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
   "line": "org",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：招录把资格初审当成政审，档案与经历未核。工作卡在这里，等你拿主意。",
   "basis": "招录材料、档案审核与经历佐证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "org.F4.6.4",
  "line": "org",
  "ownerLine": "org",
  "title": "公务员招录核验：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "公务员招录核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：招录把资格初审当成政审，档案与经历未核。这周还得说明情况，你准备怎么办？\n依据：招录材料、档案审核与经历佐证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，如实说明还没弄清的地方",
     "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公务员招录核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：招录把资格初审当成政审，档案与经历未核。这周还得说明情况，你准备怎么办？\n依据：招录材料、档案审核与经历佐证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，如实说明还没弄清的地方",
     "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域招录工作监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：招录把资格初审当成政审，档案与经历未核。这周还得说明情况，你准备怎么办？\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，如实说明还没弄清的地方",
     "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国公务员招录规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：招录把资格初审当成政审，档案与经历未核。这周还得说明情况，你准备怎么办？\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，如实说明还没弄清的地方",
     "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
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
    "text": "按审核规则核清经历，依法取消不符资格，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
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
   "line": "org",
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
   "C@party.staff",
   "C@party.inner",
   "D@party",
   "E@party",
   "M@party",
   "P@party"
  ],
  "vbuild": "daily",
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：招录把资格初审当成政审，档案与经历未核。这周还得说明情况，你准备怎么办？",
   "basis": "招录材料、档案审核与经历佐证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "org.F4.6.5",
  "line": "org",
  "ownerLine": "org",
  "title": "公务员招录核验：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "公务员招录核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：招录把资格初审当成政审，档案与经历未核。有人建议先算完成、以后再补，你会怎么选？\n依据：招录材料、档案审核与经历佐证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，没做完就继续处理",
     "先核清档案与佐证完整的报考者；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公务员招录核验：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：招录把资格初审当成政审，档案与经历未核。有人建议先算完成、以后再补，你会怎么选？\n依据：招录材料、档案审核与经历佐证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，没做完就继续处理",
     "先核清档案与佐证完整的报考者；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域招录工作监督：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：招录把资格初审当成政审，档案与经历未核。有人建议先算完成、以后再补，你会怎么选？\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，没做完就继续处理",
     "先核清档案与佐证完整的报考者；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国公务员招录规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：招录把资格初审当成政审，档案与经历未核。有人建议先算完成、以后再补，你会怎么选？\n依据：招录材料、档案审核与经历佐证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按审核规则核清经历，依法取消不符资格，没做完就继续处理",
     "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "招录材料、档案审核与经历佐证",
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
    "text": "按审核规则核清经历，依法取消不符资格，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清档案与佐证完整的报考者；没办完的列张清单，写明谁接手、何时交",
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
   "line": "org",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：招录把资格初审当成政审，档案与经历未核。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "招录材料、档案审核与经历佐证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.14.0",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关档案数字化外包监管：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关档案数字化外包监管：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：监管把协议签订当成数据安全，涉密载体未管。这周就要答复，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密",
     "先核清载体与台账一致的外包环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关档案数字化外包监管：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：监管把协议签订当成数据安全，涉密载体未管。这周就要答复，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密",
     "先核清载体与台账一致的外包环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关档案数字化外包监管：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：监管把协议签订当成数据安全，涉密载体未管。这周就要答复，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密",
     "先核清载体与台账一致的外包环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级档案外包监管：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：监管把协议签订当成数据安全，涉密载体未管。这周就要答复，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密",
     "先核清载体与台账一致的外包环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关档案外包管理规范：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：监管把协议签订当成数据安全，涉密载体未管。这周就要答复，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密",
     "先核清载体与台账一致的外包环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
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
    "text": "按载体核清安全管理，防止泄密",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 14,
   "kind": 0,
   "internal": true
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
  "vbuild": "daily",
  "functionOnly": true,
  "facts": {
   "issue": "本机关有关承办环节送来的两份资料对不上：监管把协议签订当成数据安全，涉密载体未管。这周就要答复，你准备怎么办？",
   "basis": "外包协议、保密协议与载体台账。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.14.1",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关档案数字化外包监管：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关档案数字化外包监管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监管把协议签订当成数据安全，涉密载体未管。人手只够做一部分，你打算怎么安排？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，再安排剩下的工作",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关档案数字化外包监管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监管把协议签订当成数据安全，涉密载体未管。人手只够做一部分，你打算怎么安排？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，再安排剩下的工作",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关档案数字化外包监管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监管把协议签订当成数据安全，涉密载体未管。人手只够做一部分，你打算怎么安排？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，再安排剩下的工作",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级档案外包监管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监管把协议签订当成数据安全，涉密载体未管。人手只够做一部分，你打算怎么安排？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，再安排剩下的工作",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关档案外包管理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监管把协议签订当成数据安全，涉密载体未管。人手只够做一部分，你打算怎么安排？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，再安排剩下的工作",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "外包协议、保密协议与载体台账",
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
    "text": "按载体核清安全管理，防止泄密，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 14,
   "kind": 1,
   "internal": true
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
  "vbuild": "daily",
  "functionOnly": true,
  "crossMonthRoot": true,
  "facts": {
   "issue": "新一轮工作要开始了，却发现：监管把协议签订当成数据安全，涉密载体未管。人手只够做一部分，你打算怎么安排？",
   "basis": "外包协议、保密协议与载体台账。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.14.2",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关档案数字化外包监管：事情还没解决",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关档案数字化外包监管：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监管把协议签订当成数据安全，涉密载体未管。你准备怎么向对方说明情况？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，回头问问是否真的解决",
     "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关档案数字化外包监管：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监管把协议签订当成数据安全，涉密载体未管。你准备怎么向对方说明情况？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，回头问问是否真的解决",
     "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关档案数字化外包监管：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监管把协议签订当成数据安全，涉密载体未管。你准备怎么向对方说明情况？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，回头问问是否真的解决",
     "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级档案外包监管：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：监管把协议签订当成数据安全，涉密载体未管。你准备怎么向对方说明情况？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，回头问问是否真的解决",
     "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关档案外包管理规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：监管把协议签订当成数据安全，涉密载体未管。你准备怎么向对方说明情况？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，回头问问是否真的解决",
     "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "外包协议、保密协议与载体台账",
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
    "text": "按载体核清安全管理，防止泄密，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 14,
   "kind": 2,
   "internal": true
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
  "vbuild": "daily",
  "functionOnly": true,
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监管把协议签订当成数据安全，涉密载体未管。你准备怎么向对方说明情况？",
   "basis": "外包协议、保密协议与载体台账。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.14.3",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关档案数字化外包监管：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关档案数字化外包监管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监管把协议签订当成数据安全，涉密载体未管。工作卡在这里，等你拿主意。\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，把双方分歧说清楚",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关档案数字化外包监管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监管把协议签订当成数据安全，涉密载体未管。工作卡在这里，等你拿主意。\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，把双方分歧说清楚",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关档案数字化外包监管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监管把协议签订当成数据安全，涉密载体未管。工作卡在这里，等你拿主意。\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，把双方分歧说清楚",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级档案外包监管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监管把协议签订当成数据安全，涉密载体未管。工作卡在这里，等你拿主意。\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，把双方分歧说清楚",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关档案外包管理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监管把协议签订当成数据安全，涉密载体未管。工作卡在这里，等你拿主意。\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，把双方分歧说清楚",
     "先核清载体与台账一致的外包环节；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "外包协议、保密协议与载体台账",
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
    "text": "按载体核清安全管理，防止泄密，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 14,
   "kind": 3,
   "internal": true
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
  "vbuild": "daily",
  "functionOnly": true,
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：监管把协议签订当成数据安全，涉密载体未管。工作卡在这里，等你拿主意。",
   "basis": "外包协议、保密协议与载体台账。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.14.4",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关档案数字化外包监管：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关档案数字化外包监管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监管把协议签订当成数据安全，涉密载体未管。这周还得说明情况，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，如实说明还没弄清的地方",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关档案数字化外包监管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监管把协议签订当成数据安全，涉密载体未管。这周还得说明情况，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，如实说明还没弄清的地方",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关档案数字化外包监管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监管把协议签订当成数据安全，涉密载体未管。这周还得说明情况，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，如实说明还没弄清的地方",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级档案外包监管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监管把协议签订当成数据安全，涉密载体未管。这周还得说明情况，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，如实说明还没弄清的地方",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关档案外包管理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监管把协议签订当成数据安全，涉密载体未管。这周还得说明情况，你准备怎么办？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，如实说明还没弄清的地方",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "外包协议、保密协议与载体台账",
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
    "text": "按载体核清安全管理，防止泄密，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 14,
   "kind": 4,
   "internal": true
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
  "vbuild": "daily",
  "functionOnly": true,
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：监管把协议签订当成数据安全，涉密载体未管。这周还得说明情况，你准备怎么办？",
   "basis": "外包协议、保密协议与载体台账。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.14.5",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关档案数字化外包监管：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关档案数字化外包监管：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：监管把协议签订当成数据安全，涉密载体未管。有人建议先算完成、以后再补，你会怎么选？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，没做完就继续处理",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关档案数字化外包监管：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：监管把协议签订当成数据安全，涉密载体未管。有人建议先算完成、以后再补，你会怎么选？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，没做完就继续处理",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关档案数字化外包监管：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：监管把协议签订当成数据安全，涉密载体未管。有人建议先算完成、以后再补，你会怎么选？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，没做完就继续处理",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级档案外包监管：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：监管把协议签订当成数据安全，涉密载体未管。有人建议先算完成、以后再补，你会怎么选？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，没做完就继续处理",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "外包协议、保密协议与载体台账",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关档案外包管理规范：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：监管把协议签订当成数据安全，涉密载体未管。有人建议先算完成、以后再补，你会怎么选？\n依据：外包协议、保密协议与载体台账。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按载体核清安全管理，防止泄密，没做完就继续处理",
     "先核清载体与台账一致的外包环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "外包协议、保密协议与载体台账",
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
    "text": "按载体核清安全管理，防止泄密，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清载体与台账一致的外包环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 14,
   "kind": 5,
   "internal": true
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
  "vbuild": "daily",
  "functionOnly": true,
  "crossMonthRoot": true,
  "facts": {
   "issue": "本机关有关承办环节说事情已经办完，你却发现：监管把协议签订当成数据安全，涉密载体未管。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "外包协议、保密协议与载体台账。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
