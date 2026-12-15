/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["handling-doc"] =
[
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
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实合法配套后谈分期投资条件：道路和用地由有权部门论证报批，资金落实范围内约定分期履约及退出，不承诺无保障配套"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "签非约束性合作框架继续论证：明确不作未批准用地资金承诺，实质条件具备再签实施协议，接受落地进度较慢"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交项目配套条件集体审核：附财政和自然资源缺口，合法方案未确定前暂缓签实施合同"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "空诺配套诱导签约开工：全答应下来，先把项目落地数字拿到手"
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
  ],
  "facts": {
   "issue": "{org}拟投资{amount}，要求政府承诺{subject}的道路与用地配套。财政和自然资源部门均表示条件未落实。政府须明确谈判边界及前置手续，不把签约意向当成实施批准。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "govofficef.C4.c",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "公开答复的两个附件互相矛盾",
  "opts": [
   {
    "act": "verify",
    "text": "向发文单位核对正式编号、审定日期和公开范围，更新并注明差异",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先公开无争议的正式材料，附件复核后再发布",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记附件来源，提请业务负责人确认并告知延期原因",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "保留先收到的那一版，对外说两个附件只是排版不同",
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
  ],
  "facts": {
   "issue": "业务单位各认可一版，上网后公众可能把草案中的旧版本当成正式文件。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "govofficef.C4.d",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "机关车辆调度表和公务用车记录对不上",
  "opts": [
   {
    "act": "verify",
    "text": "比对用车申请、行程和维修时间，逐项纠偏并明确审批责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实在途公务和保障车辆，异常记录留待书面复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存冲突记录，报请车辆主管核定是否合规使用",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将维修时段的公务记录挪到同一日期另一个时段",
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
  ],
  "facts": {
   "issue": "一辆车连报两场跨城公务，又有一次维修入场记录。",
   "basis": "",
   "rule": "",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "govofficef.C4.h",
  "source": "own",
  "cluster": "office_affairs",
  "title": "值班电话连着三次没接到夜间信息",
  "opts": [
   {
    "act": "verify",
    "text": "复核来电、交接和转办时点，设置异常值班备份和反馈要求",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复高优事项的备用联系人，其他链路分时校验",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留来电记录和响应空档，请相关单位逐一补充说明",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把已拨未接的号码标记成已回应，不再通知责任单位",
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
  ],
  "facts": {
   "issue": "值班表有交接签字，转办系统缺值班附件，无法确认信息哪里没送达。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "govofficef.C4.m",
  "source": "own",
  "cluster": "office_affairs",
  "title": "多部门联办通告缺了一个附件的隐私审查",
  "opts": [
   {
    "act": "verify",
    "text": "向发文单位核对公开范围和敏感字段，移除无关信息后再发布",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发办理条件与公开咨询方式，附表复核后补登",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留待公开版本并报审，不扩大外发范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "沿用内部传阅稿公开，以公开时限紧为由跳过审查",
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
  ],
  "facts": {
   "issue": "附件可以解释办理条件，但附表里有个人联系电话和证件尾号。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "waterf.C4.o",
  "source": "people",
  "cluster": "agri_water",
  "title": "水库调度改了，{place}的渡口还按旧时段发船",
  "opts": [
   {
    "act": "verify",
    "text": "核实调度公告送达链条，协调渡运单位复核时段并更新提示",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先暂停受影响时段并公布替代通行安排，待重新验核确认",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "报告时段冲突和旅客反馈，提请调度和渡运单位会签",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用原来的会签日期发布新时段，维持渡口公告不变",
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "新放水时段已经发给用水单位，渡口公告却告诉村民旧的通行时间。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "dataf.C4.q",
  "source": "bureau",
  "cluster": "statistics",
  "title": "上级要求核实{place}调查项目的拒访率",
  "opts": [
   {
    "act": "verify",
    "text": "分别复核访查记录和回拨证据，按调查规范拆分类别后重报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先查清争议比例最高的片区，未复核区域单列进度",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交混用口径的证据，申请复核原访查记录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把不能核实的记录全部归为无效地址，直接压低拒访率",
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
  ],
  "facts": {
   "issue": "上报名册将无人应答、明确拒访和地址错误都放进了同一栏。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "fsrf.C4.i",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "国企清退闲置土地，欠缴费用还没对齐",
  "opts": [
   {
    "act": "verify",
    "text": "逐项核查欠费、权属及承接方案，按批准范围完成交接",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先交接无争议资产，地块附条件暂存并保留运营安排",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录争议和历史费用，报请明确承接责任后办理",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用无欠费模板签交割单，要求接收方事后自行核补",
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
  ],
  "facts": {
   "issue": "拟接收方愿意接手地块，原经营方认为历史费用也由其承担，交割条款未写清。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "officenew.C4.branch",
  "source": "own",
  "cluster": "office_affairs",
  "title": "机关组织生活应回避的人出现在测评名单",
  "opts": [
   {
    "act": "verify",
    "text": "核对组织关系和名单基准日，清理错位名单并重做受影响环节",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理无争议单位的测评，争议人员单列等待核实",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记原名单和组织关系材料，提请机关组织工作负责人确认",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把借调人员编进需要的人数，代填未取得的测评票",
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
   "issue": "一名工作人员借调已结束，系统名单仍从上一个批次自动复制。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "officenew.C4.document",
  "source": "own",
  "cluster": "office_affairs",
  "title": "急件同一发文字号出现两个签发版本",
  "opts": [
   {
    "act": "verify",
    "text": "比对签发、流转和传阅记录，按正式程序撤回错版并逐家确认收讫",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先下发停止执行争议日期的通知，其他不涉日期部分继续",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存两个版本与发送名单，交签发机关核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "挑一份较新的改时间，沿用旧签发页直接发新版",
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
   "issue": "两个文件只差一条实施时间，业务机关各自称手上的才是最后版。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "officenew.C4.suggestion",
  "source": "people",
  "cluster": "office_affairs",
  "title": "居民的三条社区治理建议被归成同一条",
  "opts": [
   {
    "act": "verify",
    "text": "分事项登记三条建议，交相应责任方反馈并向居民逐条回访",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复已核实的清运，另外两项写明承办主体和期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记原件与转办差异，申请厘清主办及协办职责",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将回复复制给其余两条，按三条办结登记",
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
   "issue": "平台回函只答了垃圾清运，夜间照明和居民议事点两条仍无回应。",
   "basis": "",
   "rule": "",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "policynew.C4.evidence",
  "source": "own",
  "cluster": "office_affairs",
  "title": "试点报喜材料有结论，没有纳入和退出记录",
  "opts": [
   {
    "act": "verify",
    "text": "恢复初始点位与退出理由，用两套分母解释政策效果和代价",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核已复访点，报告注明覆盖范围，剩余范围另补材料",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "呈报样本变动证据，申请重新核定效果章节",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "按新名单重算，删去退出的点位和原样本表",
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
  ],
  "facts": {
   "issue": "一个试点把失败点位移出名册，结果区间明显抬高。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "policynew.C4.macro",
  "source": "own",
  "cluster": "office_affairs",
  "title": "重点行业季度回升靠一笔年末结转订单",
  "opts": [
   {
    "act": "verify",
    "text": "结合订单、交付和实际增加值口径拆分增量，修改形势判断",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发不受结转影响行业的简报，重点行业补核后更新",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存企业凭证，向统计机关求证口径再报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把全部结转额算当季交付，写成行业普遍转好",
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
  ],
  "facts": {
   "issue": "简报按份额增长作结论，来源企业说明实际交付不在本季。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "partyleadnew.C4.nominate",
  "source": "own",
  "cluster": "office_affairs",
  "title": "考察名单少了书面回避记录",
  "opts": [
   {
    "act": "verify",
    "text": "核实关联并记录回避，听取完整考察意见后按权限组织集体研究",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究事实完备的岗位，涉及回避的岗位延后，接受短期空缺",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "退回请组织部补齐回避和考察记录，暂缓讨论该人选",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把回避人员留在表决名单，以举手共识代替记录",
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
   "issue": "组织部提交两个合格人选，一名班子成员与其中一人有近亲关系。会期可顺延。",
   "basis": "",
   "rule": "",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "partyleadnew.C4.branch",
  "source": "own",
  "cluster": "office_affairs",
  "title": "一个行业组织拟成立基层组织，出资方要求指定负责人",
  "opts": [
   {
    "act": "verify",
    "text": "按组织关系和选任规则公开提出人选，记录回避并督促规范召开会议",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先解决组织关系接转，准备就绪后再选任，暂由上级联系",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "报请组织部门核定设置和选任条件，再确定会期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "直接采用出资方名单，事后补填选任程序",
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
   "issue": "会员结构复杂，部分成员外派，出资人希望由财务负责人直接兼任。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "partyleadnew.C4.court",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "政法协调会上有人提出为未审案件统一结论",
  "opts": [
   {
    "act": "verify",
    "text": "只协调送达、管辖衔接及履职保障，明确不同意见不转化为裁判指令",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理已明的材料流转，其他争点由办案机关独立依法处理，会议延期复盘",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录越权建议并交有权机关复核，保留会议与办案程序的边界",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把建议刑期写进协调纪要，用考核要求办案机关执行",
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
   "issue": "案件实体有争议，跨部门能处理的是文书送达和材料流转障碍。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "dutypersonnelnew.C4.roster",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "上级抽查年度优秀名额，发现跨科室重复上报",
  "opts": [
   {
    "act": "verify",
    "text": "按当期岗位及考核规则校验名单，清理重复并公开更正程序",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核准无争议结果，跨科室名单留档待核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将兼职依据和原表报考核机关统一口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把重复姓名写成两个简称，维持优秀总数",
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
   "issue": "同一人在两个科室有兼职，两边各自按工作量列了优秀。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "dutyofficenew.C4.schedule",
  "source": "own",
  "cluster": "office_affairs",
  "title": "机关值班表排到了一名已经调离的同事",
  "opts": [
   {
    "act": "verify",
    "text": "核对联系人、备班规则和调动记录，重排并核验接通",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先覆盖周末紧急时段，其他班次再征询替代人员",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "固定未填班次及调动通知，请分管落实临时代班",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把调离者留在表内，让实际值班人私下代接",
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
   "issue": "紧急联系号仍会拨到本人，双休日只剩一人，部门调整通知早已印发。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "dutyofficenew.C4.replies",
  "source": "people",
  "cluster": "office_affairs",
  "title": "来件人收到机关回函，附件清单和实际附件不一致",
  "opts": [
   {
    "act": "verify",
    "text": "核对签发及附件公开范围，补送可提供材料并留回执",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先明确正文有效和附件待核，合规附件分开补送",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记送达遗漏，交发文部门检查附件及权限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把附件栏删了再补一个新回执，掩盖第一次漏发",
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
   "issue": "电子回执说附两份核验件，下载只能得到正文。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "dutyofficenew.C4.fuel",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "公务用车抽查发现加油票对应的是维保期间",
  "opts": [
   {
    "act": "verify",
    "text": "核对派车、维修及报销号，查实车辆和路线后纠正凭证",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核有完整单据的派车，其余单列复查时限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存票据与维修记录，按权限移送异常",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "改开一份日期匹配的行程单，保留所有报销",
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
   "issue": "同一车牌当时停在维修厂，司机说可能是替代用车的票。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "technew.C4.patent",
  "source": "own",
  "cluster": "tech",
  "title": "同一技术成果用两份申请报了两次奖励",
  "opts": [
   {
    "act": "verify",
    "text": "核对权属、奖励条件与应用记录，分开确认授权和转化，保留剔重说明",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先审有独立转化凭证项目，重合项等原始数据核对再议",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "固定两套申请和时间，报科技主管认定适用规则",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用不同项目名拆单，两份奖励照发",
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
  ],
  "facts": {
   "issue": "第一份是专利授权，第二份是应用示范，两个申报文本使用了同一份试验记录。",
   "basis": "",
   "rule": "",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "mcanew.C4.veterans",
  "source": "people",
  "cluster": "livelihood",
  "title": "退役人员安置材料转来时漏了服役年限证明",
  "opts": [
   {
    "act": "verify",
    "text": "协调档案所在单位补调证明，核清年限、安置条件及送达状态后答复",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先落实证据齐全的安置事项，缺证部分保留复核窗口",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记去向表和缺件范围，按优抚安置程序报审",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将退役年限填为统一值，按系统显示把本批全标为已安置",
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
  ],
  "facts": {
   "issue": "拟接收单位只拿到去向表，安置资格审核即将截止。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "npcnew.C4.witness",
  "source": "people",
  "cluster": "office_affairs",
  "title": "代表收到回访通知才知道原建议被当做重复件合并",
  "opts": [
   {
    "act": "verify",
    "text": "逐项核对建议对象和责任归属，恢复独立办理与回访记录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排一地已有依据的回复，另一地要求按件补核并告知期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保全两件原始材料，请有权工作机构核定分办意见",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "维持重复件结论，提交同一回复证明两地问题都已解决",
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
  ],
  "facts": {
   "issue": "两个建议措辞类似，原件涉及的两个承办地区并不相同。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "supervnew.C4.transfer",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "审理与执行部门收到版本不同的处分决定",
  "opts": [
   {
    "act": "verify",
    "text": "双方对照文号和印发时间，回收旧件并核对实际执行范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先纠正涉及职务和工资的在办事项，存量逐批复查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留新旧两份文书，向审理负责人申请核验生效内容",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "删去审理修订记录，照旧版执行并签回执",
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
  ],
  "facts": {
   "issue": "审理卷保留了更正文号，执行事由表只收到旧版附件。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "natresnew.C4.forest",
  "source": "cross",
  "cluster": "urban",
  "title": "林地修复范围与水库管理岸线有部分重叠",
  "opts": [
   {
    "act": "verify",
    "text": "核对林地边界、水库岸线和实际管护，将面积与责任分列会签",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认各自独立区，重叠区先共同管护，权属另行核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "附两套图和协议请主管确认，暂时不计为新增修复面积",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "两边都保留全段面积，按主管机关分别验收",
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
  ],
  "facts": {
   "issue": "两机关都把同一段山坡写成各自的完成面积，修复责任并未协商。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "natresnew.C4.projection",
  "source": "own",
  "cluster": "urban",
  "title": "地籍成果更新后，有一批边界点偏到了邻宗",
  "opts": [
   {
    "act": "verify",
    "text": "核验边界点、测绘基准和原始证据，恢复正确数据并留版本记录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理在办登记涉及的图斑，其他分批核对",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留两版底图和受影响范围，请测绘主管复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用最新外观图直接覆盖宗地坐标，隐去版本差异",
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
  ],
  "facts": {
   "issue": "复核报告发现测绘底图版本不同，尚未影响已经发证的坐标原件。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "polaffnew.C4.notices",
  "source": "own",
  "cluster": "justice",
  "title": "政法协同工作台同一件移送事项显示三个处理状态",
  "opts": [
   {
    "act": "verify",
    "text": "组织各政法单位对照移送规则和回执，厘清程序节点和纠偏责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先改动影响期限的节点，历史记录分批补核，保持各案的独立决定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存正式回执与异常记录，报请按权限裁定衔接规则",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把收件一律标作结案，按协同指标已完成上报",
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
  ],
  "facts": {
   "issue": "部门分别按收件、核查、办结填记录，协调清单没区分哪一步应由哪方完成。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "orgnew.C4.survey",
  "source": "own",
  "cluster": "office_affairs",
  "title": "各下级部门上报基层组织重新配备却没有成员意见",
  "opts": [
   {
    "act": "verify",
    "text": "核查组织关系和会议意见，督促补齐形成过程并复核实际承接责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认不影响组织关系的调整，争议点后续专门听取意见",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留变动前后两版名册，提请组织部门确认议事程序",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "以最后版名册代替成员意见，报前置程序已经完整",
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
  ],
  "facts": {
   "issue": "组织架构调整已经报完，资料只留了最终表，没有表明听取哪些岗位建议。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "courtnew.C4.serviceproof",
  "source": "bureau",
  "cluster": "justice",
  "title": "上级评查发现部分送达回证没有写明收件人关系",
  "opts": [
   {
    "act": "verify",
    "text": "逐件核验签收身份和有效送达，依法重新办理受影响件并报告进度",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先查最近到期的救济事项，其余分批核对并暂停错误计时",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保全签收原件和流程记录，报有权审查人核定送达效力",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用系统已签收状态认定各件均送达，不核当事人",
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
  ],
  "facts": {
   "issue": "系统里有签收时间，纸质原件只留一个签名。复核影响当事人是否仍在异议期。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "courtnew.C4.aid",
  "source": "bureau",
  "cluster": "justice",
  "title": "上级抽查司法救助回访，只看到证明都已填写",
  "opts": [
   {
    "act": "verify",
    "text": "核验申请、审定与送达各环节，分清已批准和已确认送达并据实报告",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先追未收书面答复的申请，余额核验分批补报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留回访缺口和通知凭证，提请核定办理记录",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求工作人员代填收到答复，统一按回访完成登记",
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
  ],
  "facts": {
   "issue": "本批案件的申请核验完成时间不同，部分申请尚未收到正式回复。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "taxnew.C4.credits",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "合并申报时同一笔进项凭证出现两条抵扣记录",
  "opts": [
   {
    "act": "verify",
    "text": "核对重组生效日、凭证及实际业务归属，按税法更正重复申报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核已有归属证据的凭证，争议项继续保留待核标记",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "固定申报批次和重组凭证，报请征管部门核定适用口径",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让两条抵扣都先入账，等年度清算再找补",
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
  ],
  "facts": {
   "issue": "申报主体已有变化，两条记录分别来自旧主体与新主体的归集表。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "tobacco.F4.1.0",
  "title": "专卖物品保管：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "专卖物品保管：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：查获物品交接数与库存数不一致。这周就要答复，你准备怎么办？\n依据：清单编号、交接凭证与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录",
     "先核清编号与库存吻合的批次；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "专卖物品保管：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：查获物品交接数与库存数不一致。这周就要答复，你准备怎么办？\n依据：清单编号、交接凭证与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录",
     "先核清编号与库存吻合的批次；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内专卖物品管理监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：查获物品交接数与库存数不一致。这周就要答复，你准备怎么办？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录",
     "先核清编号与库存吻合的批次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国专卖物品管理制度：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：查获物品交接数与库存数不一致。这周就要答复，你准备怎么办？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录",
     "先核清编号与库存吻合的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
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
    "text": "逐项核验去向，依法保留处理和救济记录",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的批次；余下部分定好承办人和完成时限",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：查获物品交接数与库存数不一致。这周就要答复，你准备怎么办？",
   "basis": "清单编号、交接凭证与库存记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "tobacco.F4.1.1",
  "title": "专卖物品保管：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "专卖物品保管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：查获物品交接数与库存数不一致。人手只够做一部分，你打算怎么安排？\n依据：清单编号、交接凭证与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，再安排剩下的工作",
     "先核清编号与库存吻合的批次；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "专卖物品保管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：查获物品交接数与库存数不一致。人手只够做一部分，你打算怎么安排？\n依据：清单编号、交接凭证与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，再安排剩下的工作",
     "先核清编号与库存吻合的批次；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省内专卖物品管理监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：查获物品交接数与库存数不一致。人手只够做一部分，你打算怎么安排？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，再安排剩下的工作",
     "先核清编号与库存吻合的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国专卖物品管理制度：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：查获物品交接数与库存数不一致。人手只够做一部分，你打算怎么安排？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，再安排剩下的工作",
     "先核清编号与库存吻合的批次；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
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
    "text": "逐项核验去向，依法保留处理和救济记录，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的批次；余项立台账，逐项写明责任人和节点",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：查获物品交接数与库存数不一致。人手只够做一部分，你打算怎么安排？",
   "basis": "清单编号、交接凭证与库存记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "tobacco.F4.1.3",
  "title": "专卖物品保管：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "专卖物品保管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：查获物品交接数与库存数不一致。工作卡在这里，等你拿主意。\n依据：清单编号、交接凭证与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，把双方分歧说清楚",
     "先核清编号与库存吻合的批次；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "专卖物品保管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：查获物品交接数与库存数不一致。工作卡在这里，等你拿主意。\n依据：清单编号、交接凭证与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，把双方分歧说清楚",
     "先核清编号与库存吻合的批次；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省内专卖物品管理监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：查获物品交接数与库存数不一致。工作卡在这里，等你拿主意。\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，把双方分歧说清楚",
     "先核清编号与库存吻合的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国专卖物品管理制度：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：查获物品交接数与库存数不一致。工作卡在这里，等你拿主意。\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，把双方分歧说清楚",
     "先核清编号与库存吻合的批次；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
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
    "text": "逐项核验去向，依法保留处理和救济记录，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的批次；余项立台账，逐项写明责任人和节点",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：查获物品交接数与库存数不一致。工作卡在这里，等你拿主意。",
   "basis": "清单编号、交接凭证与库存记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "tobacco.F4.1.4",
  "title": "专卖物品保管：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "专卖物品保管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：查获物品交接数与库存数不一致。这周还得说明情况，你准备怎么办？\n依据：清单编号、交接凭证与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的批次；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "专卖物品保管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：查获物品交接数与库存数不一致。这周还得说明情况，你准备怎么办？\n依据：清单编号、交接凭证与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的批次；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省内专卖物品管理监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：查获物品交接数与库存数不一致。这周还得说明情况，你准备怎么办？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国专卖物品管理制度：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：查获物品交接数与库存数不一致。这周还得说明情况，你准备怎么办？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，如实说明还没弄清的地方",
     "先核清编号与库存吻合的批次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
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
    "text": "逐项核验去向，依法保留处理和救济记录，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的批次；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：查获物品交接数与库存数不一致。这周还得说明情况，你准备怎么办？",
   "basis": "清单编号、交接凭证与库存记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "tobacco.F4.1.5",
  "title": "专卖物品保管：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "专卖物品保管：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：查获物品交接数与库存数不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：清单编号、交接凭证与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，没做完就继续处理",
     "先核清编号与库存吻合的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "专卖物品保管：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：查获物品交接数与库存数不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：清单编号、交接凭证与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，没做完就继续处理",
     "先核清编号与库存吻合的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省内专卖物品管理监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：查获物品交接数与库存数不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，没做完就继续处理",
     "先核清编号与库存吻合的批次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国专卖物品管理制度：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：查获物品交接数与库存数不一致。有人建议先算完成、以后再补，你会怎么选？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，没做完就继续处理",
     "先核清编号与库存吻合的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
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
    "text": "逐项核验去向，依法保留处理和救济记录，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的批次；没办完的列张清单，写明谁接手、何时交",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：查获物品交接数与库存数不一致。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "清单编号、交接凭证与库存记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "water.F4.0.0",
  "title": "灌区取水安排：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "灌区取水安排：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：算水量时忘了枯水期，实际能供的水比答应的少。这周就要答复，你准备怎么办？\n依据：取水条件、实测流量与时段需求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水",
     "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "灌区取水安排：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：算水量时忘了枯水期，实际能供的水比答应的少。这周就要答复，你准备怎么办？\n依据：取水条件、实测流量与时段需求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市水资源调配：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：算水量时忘了枯水期，实际能供的水比答应的少。这周就要答复，你准备怎么办？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水",
     "先安排水量和需求已经弄清的时段；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省水资源配置协作：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：算水量时忘了枯水期，实际能供的水比答应的少。这周就要答复，你准备怎么办？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水",
     "先安排水量和需求已经弄清的时段；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "取水条件、实测流量与时段需求",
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
    "text": "重新算清能供多少水，在调度权限内安排，保住生态和必要用水",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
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
   "index": 0,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：算水量时忘了枯水期，实际能供的水比答应的少。这周就要答复，你准备怎么办？",
   "basis": "取水条件、实测流量与时段需求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "water.F4.0.1",
  "title": "灌区取水安排：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "灌区取水安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：算水量时忘了枯水期，实际能供的水比答应的少。人手只够做一部分，你打算怎么安排？\n依据：取水条件、实测流量与时段需求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，再安排剩下的工作",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "灌区取水安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：算水量时忘了枯水期，实际能供的水比答应的少。人手只够做一部分，你打算怎么安排？\n依据：取水条件、实测流量与时段需求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，再安排剩下的工作",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市水资源调配：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：算水量时忘了枯水期，实际能供的水比答应的少。人手只够做一部分，你打算怎么安排？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，再安排剩下的工作",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省水资源配置协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：算水量时忘了枯水期，实际能供的水比答应的少。人手只够做一部分，你打算怎么安排？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，再安排剩下的工作",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "取水条件、实测流量与时段需求",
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
    "text": "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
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
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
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
   "issue": "新一轮工作要开始了，却发现：算水量时忘了枯水期，实际能供的水比答应的少。人手只够做一部分，你打算怎么安排？",
   "basis": "取水条件、实测流量与时段需求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "water.F4.0.3",
  "title": "灌区取水安排：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "灌区取水安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：算水量时忘了枯水期，实际能供的水比答应的少。工作卡在这里，等你拿主意。\n依据：取水条件、实测流量与时段需求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，把双方分歧说清楚",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "灌区取水安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：算水量时忘了枯水期，实际能供的水比答应的少。工作卡在这里，等你拿主意。\n依据：取水条件、实测流量与时段需求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，把双方分歧说清楚",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市水资源调配：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：算水量时忘了枯水期，实际能供的水比答应的少。工作卡在这里，等你拿主意。\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，把双方分歧说清楚",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省水资源配置协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：算水量时忘了枯水期，实际能供的水比答应的少。工作卡在这里，等你拿主意。\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，把双方分歧说清楚",
     "先安排水量和需求已经弄清的时段；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "取水条件、实测流量与时段需求",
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
    "text": "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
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
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：算水量时忘了枯水期，实际能供的水比答应的少。工作卡在这里，等你拿主意。",
   "basis": "取水条件、实测流量与时段需求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "water.F4.0.4",
  "title": "灌区取水安排：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "灌区取水安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：算水量时忘了枯水期，实际能供的水比答应的少。这周还得说明情况，你准备怎么办？\n依据：取水条件、实测流量与时段需求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，如实说明还没弄清的地方",
     "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "灌区取水安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：算水量时忘了枯水期，实际能供的水比答应的少。这周还得说明情况，你准备怎么办？\n依据：取水条件、实测流量与时段需求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，如实说明还没弄清的地方",
     "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市水资源调配：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：算水量时忘了枯水期，实际能供的水比答应的少。这周还得说明情况，你准备怎么办？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，如实说明还没弄清的地方",
     "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省水资源配置协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：算水量时忘了枯水期，实际能供的水比答应的少。这周还得说明情况，你准备怎么办？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，如实说明还没弄清的地方",
     "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "取水条件、实测流量与时段需求",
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
    "text": "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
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
   "index": 0,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：算水量时忘了枯水期，实际能供的水比答应的少。这周还得说明情况，你准备怎么办？",
   "basis": "取水条件、实测流量与时段需求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "water.F4.0.5",
  "title": "灌区取水安排：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "灌区取水安排：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：算水量时忘了枯水期，实际能供的水比答应的少。有人建议先算完成、以后再补，你会怎么选？\n依据：取水条件、实测流量与时段需求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，没做完就继续处理",
     "先安排水量和需求已经弄清的时段；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "灌区取水安排：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：算水量时忘了枯水期，实际能供的水比答应的少。有人建议先算完成、以后再补，你会怎么选？\n依据：取水条件、实测流量与时段需求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，没做完就继续处理",
     "先安排水量和需求已经弄清的时段；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市水资源调配：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：算水量时忘了枯水期，实际能供的水比答应的少。有人建议先算完成、以后再补，你会怎么选？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，没做完就继续处理",
     "先安排水量和需求已经弄清的时段；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省水资源配置协作：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：算水量时忘了枯水期，实际能供的水比答应的少。有人建议先算完成、以后再补，你会怎么选？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，没做完就继续处理",
     "先安排水量和需求已经弄清的时段；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "取水条件、实测流量与时段需求",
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
    "text": "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排水量和需求已经弄清的时段；余下部分定好承办人和完成时限",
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
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "water",
  "ownerLine": "water",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：算水量时忘了枯水期，实际能供的水比答应的少。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "取水条件、实测流量与时段需求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "cyber.F4.0.0",
  "title": "网络信息核验：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "网络信息核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：未经核实的线索被写成确认事实，来源状态不清。这周就要答复，你准备怎么办？\n依据：原始链接、核实回函与传播时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项",
     "先核实来源与状态明确的信息；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "网络信息核验：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：未经核实的线索被写成确认事实，来源状态不清。这周就要答复，你准备怎么办？\n依据：原始链接、核实回函与传播时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项",
     "先核实来源与状态明确的信息；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省网络信息协同：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：未经核实的线索被写成确认事实，来源状态不清。这周就要答复，你准备怎么办？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项",
     "先核实来源与状态明确的信息；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国网络信息治理规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：未经核实的线索被写成确认事实，来源状态不清。这周就要答复，你准备怎么办？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项",
     "先核实来源与状态明确的信息；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始链接、核实回函与传播时点",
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
    "text": "由主责机关核定事实，网信依法处理职责内事项",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源与状态明确的信息；未完成部分约好交接时间和经办人",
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
   "index": 0,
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：未经核实的线索被写成确认事实，来源状态不清。这周就要答复，你准备怎么办？",
   "basis": "原始链接、核实回函与传播时点。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "cyber.F4.0.1",
  "title": "网络信息核验：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "网络信息核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：未经核实的线索被写成确认事实，来源状态不清。人手只够做一部分，你打算怎么安排？\n依据：原始链接、核实回函与传播时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，再安排剩下的工作",
     "先核实来源与状态明确的信息；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "网络信息核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：未经核实的线索被写成确认事实，来源状态不清。人手只够做一部分，你打算怎么安排？\n依据：原始链接、核实回函与传播时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，再安排剩下的工作",
     "先核实来源与状态明确的信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省网络信息协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：未经核实的线索被写成确认事实，来源状态不清。人手只够做一部分，你打算怎么安排？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，再安排剩下的工作",
     "先核实来源与状态明确的信息；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国网络信息治理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：未经核实的线索被写成确认事实，来源状态不清。人手只够做一部分，你打算怎么安排？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，再安排剩下的工作",
     "先核实来源与状态明确的信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始链接、核实回函与传播时点",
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
    "text": "由主责机关核定事实，网信依法处理职责内事项，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源与状态明确的信息；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
   "issue": "新一轮工作要开始了，却发现：未经核实的线索被写成确认事实，来源状态不清。人手只够做一部分，你打算怎么安排？",
   "basis": "原始链接、核实回函与传播时点。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "cyber.F4.0.3",
  "title": "网络信息核验：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "网络信息核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：未经核实的线索被写成确认事实，来源状态不清。工作卡在这里，等你拿主意。\n依据：原始链接、核实回函与传播时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，把双方分歧说清楚",
     "先核实来源与状态明确的信息；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "网络信息核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：未经核实的线索被写成确认事实，来源状态不清。工作卡在这里，等你拿主意。\n依据：原始链接、核实回函与传播时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，把双方分歧说清楚",
     "先核实来源与状态明确的信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省网络信息协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：未经核实的线索被写成确认事实，来源状态不清。工作卡在这里，等你拿主意。\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，把双方分歧说清楚",
     "先核实来源与状态明确的信息；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国网络信息治理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：未经核实的线索被写成确认事实，来源状态不清。工作卡在这里，等你拿主意。\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，把双方分歧说清楚",
     "先核实来源与状态明确的信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始链接、核实回函与传播时点",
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
    "text": "由主责机关核定事实，网信依法处理职责内事项，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源与状态明确的信息；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：未经核实的线索被写成确认事实，来源状态不清。工作卡在这里，等你拿主意。",
   "basis": "原始链接、核实回函与传播时点。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "cyber.F4.0.4",
  "title": "网络信息核验：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "网络信息核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：未经核实的线索被写成确认事实，来源状态不清。这周还得说明情况，你准备怎么办？\n依据：原始链接、核实回函与传播时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，如实说明还没弄清的地方",
     "先核实来源与状态明确的信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "网络信息核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：未经核实的线索被写成确认事实，来源状态不清。这周还得说明情况，你准备怎么办？\n依据：原始链接、核实回函与传播时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，如实说明还没弄清的地方",
     "先核实来源与状态明确的信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省网络信息协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：未经核实的线索被写成确认事实，来源状态不清。这周还得说明情况，你准备怎么办？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，如实说明还没弄清的地方",
     "先核实来源与状态明确的信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国网络信息治理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：未经核实的线索被写成确认事实，来源状态不清。这周还得说明情况，你准备怎么办？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，如实说明还没弄清的地方",
     "先核实来源与状态明确的信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始链接、核实回函与传播时点",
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
    "text": "由主责机关核定事实，网信依法处理职责内事项，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源与状态明确的信息；剩余事项排好先后，责任落到具体的人",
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
   "index": 0,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：未经核实的线索被写成确认事实，来源状态不清。这周还得说明情况，你准备怎么办？",
   "basis": "原始链接、核实回函与传播时点。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "cyber.F4.0.5",
  "title": "网络信息核验：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "网络信息核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：未经核实的线索被写成确认事实，来源状态不清。有人建议先算完成、以后再补，你会怎么选？\n依据：原始链接、核实回函与传播时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，没做完就继续处理",
     "先核实来源与状态明确的信息；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "网络信息核验：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：未经核实的线索被写成确认事实，来源状态不清。有人建议先算完成、以后再补，你会怎么选？\n依据：原始链接、核实回函与传播时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，没做完就继续处理",
     "先核实来源与状态明确的信息；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省网络信息协同：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：未经核实的线索被写成确认事实，来源状态不清。有人建议先算完成、以后再补，你会怎么选？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，没做完就继续处理",
     "先核实来源与状态明确的信息；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国网络信息治理规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：未经核实的线索被写成确认事实，来源状态不清。有人建议先算完成、以后再补，你会怎么选？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，没做完就继续处理",
     "先核实来源与状态明确的信息；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始链接、核实回函与传播时点",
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
    "text": "由主责机关核定事实，网信依法处理职责内事项，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源与状态明确的信息；没办完的列张清单，写明谁接手、何时交",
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
   "index": 0,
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：未经核实的线索被写成确认事实，来源状态不清。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "原始链接、核实回函与传播时点。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "office.F4.3.0",
  "title": "机要传输保障：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "机要传输保障：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：发送成功被当成接收成功，签收与备援链路未验证。这周就要答复，你准备怎么办？\n依据：传输日志、签收记录与保障预案。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援",
     "先核验时间敏感的接收节点；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "机要传输保障：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：发送成功被当成接收成功，签收与备援链路未验证。这周就要答复，你准备怎么办？\n依据：传输日志、签收记录与保障预案。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援",
     "先核验时间敏感的接收节点；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机要链路保障：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：发送成功被当成接收成功，签收与备援链路未验证。这周就要答复，你准备怎么办？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援",
     "先核验时间敏感的接收节点；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机要传输规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：发送成功被当成接收成功，签收与备援链路未验证。这周就要答复，你准备怎么办？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援",
     "先核验时间敏感的接收节点；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "传输日志、签收记录与保障预案",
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
    "text": "核实真实送达和授权范围，按规程恢复备援",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时间敏感的接收节点；剩余事项排好先后，责任落到具体的人",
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
   "index": 3,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：发送成功被当成接收成功，签收与备援链路未验证。这周就要答复，你准备怎么办？",
   "basis": "传输日志、签收记录与保障预案。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "office.F4.3.1",
  "title": "机要传输保障：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "机要传输保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送成功被当成接收成功，签收与备援链路未验证。人手只够做一部分，你打算怎么安排？\n依据：传输日志、签收记录与保障预案。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，再安排剩下的工作",
     "先核验时间敏感的接收节点；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "机要传输保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送成功被当成接收成功，签收与备援链路未验证。人手只够做一部分，你打算怎么安排？\n依据：传输日志、签收记录与保障预案。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，再安排剩下的工作",
     "先核验时间敏感的接收节点；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机要链路保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送成功被当成接收成功，签收与备援链路未验证。人手只够做一部分，你打算怎么安排？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，再安排剩下的工作",
     "先核验时间敏感的接收节点；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机要传输规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送成功被当成接收成功，签收与备援链路未验证。人手只够做一部分，你打算怎么安排？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，再安排剩下的工作",
     "先核验时间敏感的接收节点；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "传输日志、签收记录与保障预案",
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
    "text": "核实真实送达和授权范围，按规程恢复备援，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时间敏感的接收节点；剩余事项排好先后，责任落到具体的人",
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
   "index": 3,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：发送成功被当成接收成功，签收与备援链路未验证。人手只够做一部分，你打算怎么安排？",
   "basis": "传输日志、签收记录与保障预案。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "office.F4.3.3",
  "title": "机要传输保障：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "机要传输保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送成功被当成接收成功，签收与备援链路未验证。工作卡在这里，等你拿主意。\n依据：传输日志、签收记录与保障预案。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，把双方分歧说清楚",
     "先核验时间敏感的接收节点；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机要传输保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送成功被当成接收成功，签收与备援链路未验证。工作卡在这里，等你拿主意。\n依据：传输日志、签收记录与保障预案。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，把双方分歧说清楚",
     "先核验时间敏感的接收节点；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机要链路保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送成功被当成接收成功，签收与备援链路未验证。工作卡在这里，等你拿主意。\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，把双方分歧说清楚",
     "先核验时间敏感的接收节点；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机要传输规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送成功被当成接收成功，签收与备援链路未验证。工作卡在这里，等你拿主意。\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，把双方分歧说清楚",
     "先核验时间敏感的接收节点；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "传输日志、签收记录与保障预案",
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
    "text": "核实真实送达和授权范围，按规程恢复备援，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时间敏感的接收节点；剩余事项排好先后，责任落到具体的人",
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
   "index": 3,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：发送成功被当成接收成功，签收与备援链路未验证。工作卡在这里，等你拿主意。",
   "basis": "传输日志、签收记录与保障预案。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "office.F4.3.4",
  "title": "机要传输保障：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "机要传输保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送成功被当成接收成功，签收与备援链路未验证。这周还得说明情况，你准备怎么办？\n依据：传输日志、签收记录与保障预案。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，如实说明还没弄清的地方",
     "先核验时间敏感的接收节点；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机要传输保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送成功被当成接收成功，签收与备援链路未验证。这周还得说明情况，你准备怎么办？\n依据：传输日志、签收记录与保障预案。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，如实说明还没弄清的地方",
     "先核验时间敏感的接收节点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机要链路保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送成功被当成接收成功，签收与备援链路未验证。这周还得说明情况，你准备怎么办？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，如实说明还没弄清的地方",
     "先核验时间敏感的接收节点；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机要传输规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送成功被当成接收成功，签收与备援链路未验证。这周还得说明情况，你准备怎么办？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，如实说明还没弄清的地方",
     "先核验时间敏感的接收节点；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "传输日志、签收记录与保障预案",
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
    "text": "核实真实送达和授权范围，按规程恢复备援，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时间敏感的接收节点；未完成部分约好交接时间和经办人",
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
   "index": 3,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：发送成功被当成接收成功，签收与备援链路未验证。这周还得说明情况，你准备怎么办？",
   "basis": "传输日志、签收记录与保障预案。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "office.F4.3.5",
  "title": "机要传输保障：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "机要传输保障：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发送成功被当成接收成功，签收与备援链路未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：传输日志、签收记录与保障预案。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，没做完就继续处理",
     "先核验时间敏感的接收节点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "机要传输保障：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：发送成功被当成接收成功，签收与备援链路未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：传输日志、签收记录与保障预案。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，没做完就继续处理",
     "先核验时间敏感的接收节点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机要链路保障：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：发送成功被当成接收成功，签收与备援链路未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，没做完就继续处理",
     "先核验时间敏感的接收节点；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机要传输规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：发送成功被当成接收成功，签收与备援链路未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，没做完就继续处理",
     "先核验时间敏感的接收节点；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "传输日志、签收记录与保障预案",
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
    "text": "核实真实送达和授权范围，按规程恢复备援，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时间敏感的接收节点；余项立台账，逐项写明责任人和节点",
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
   "index": 3,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：发送成功被当成接收成功，签收与备援链路未验证。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "传输日志、签收记录与保障预案。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "justice.F4.3.0",
  "title": "社区矫正衔接：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社区矫正衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：移交材料没有标明监督期间，接收记录存在空档。这周就要答复，你准备怎么办？\n依据：执行依据、期间与移交回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社区矫正衔接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：移交材料没有标明监督期间，接收记录存在空档。这周就要答复，你准备怎么办？\n依据：执行依据、期间与移交回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件",
     "先核清期间和接收责任完整的记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域社区矫正监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：移交材料没有标明监督期间，接收记录存在空档。这周就要答复，你准备怎么办？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件",
     "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社区矫正管理制度：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：移交材料没有标明监督期间，接收记录存在空档。这周就要答复，你准备怎么办？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件",
     "先核清期间和接收责任完整的记录；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "执行依据、期间与移交回执",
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
    "text": "按法定职责核实衔接，不自行变更刑罚与执行条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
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
   "index": 3,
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：移交材料没有标明监督期间，接收记录存在空档。这周就要答复，你准备怎么办？",
   "basis": "执行依据、期间与移交回执。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "justice.F4.3.1",
  "title": "社区矫正衔接：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社区矫正衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交材料没有标明监督期间，接收记录存在空档。人手只够做一部分，你打算怎么安排？\n依据：执行依据、期间与移交回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，再安排剩下的工作",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社区矫正衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交材料没有标明监督期间，接收记录存在空档。人手只够做一部分，你打算怎么安排？\n依据：执行依据、期间与移交回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，再安排剩下的工作",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域社区矫正监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交材料没有标明监督期间，接收记录存在空档。人手只够做一部分，你打算怎么安排？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，再安排剩下的工作",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社区矫正管理制度：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交材料没有标明监督期间，接收记录存在空档。人手只够做一部分，你打算怎么安排？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，再安排剩下的工作",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "执行依据、期间与移交回执",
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
    "text": "按法定职责核实衔接，不自行变更刑罚与执行条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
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
   "index": 3,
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
   "issue": "新一轮工作要开始了，却发现：移交材料没有标明监督期间，接收记录存在空档。人手只够做一部分，你打算怎么安排？",
   "basis": "执行依据、期间与移交回执。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "justice.F4.3.3",
  "title": "社区矫正衔接：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "社区矫正衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交材料没有标明监督期间，接收记录存在空档。工作卡在这里，等你拿主意。\n依据：执行依据、期间与移交回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，把双方分歧说清楚",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "社区矫正衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交材料没有标明监督期间，接收记录存在空档。工作卡在这里，等你拿主意。\n依据：执行依据、期间与移交回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，把双方分歧说清楚",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域社区矫正监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交材料没有标明监督期间，接收记录存在空档。工作卡在这里，等你拿主意。\n依据：执行依据、期间与移交回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，把双方分歧说清楚",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国社区矫正管理制度：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交材料没有标明监督期间，接收记录存在空档。工作卡在这里，等你拿主意。\n依据：执行依据、期间与移交回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，把双方分歧说清楚",
     "先核清期间和接收责任完整的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "执行依据、期间与移交回执",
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
    "text": "按法定职责核实衔接，不自行变更刑罚与执行条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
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
   "index": 3,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：移交材料没有标明监督期间，接收记录存在空档。工作卡在这里，等你拿主意。",
   "basis": "执行依据、期间与移交回执。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "justice.F4.3.4",
  "title": "社区矫正衔接：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "社区矫正衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交材料没有标明监督期间，接收记录存在空档。这周还得说明情况，你准备怎么办？\n依据：执行依据、期间与移交回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，如实说明还没弄清的地方",
     "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "社区矫正衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交材料没有标明监督期间，接收记录存在空档。这周还得说明情况，你准备怎么办？\n依据：执行依据、期间与移交回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，如实说明还没弄清的地方",
     "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域社区矫正监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交材料没有标明监督期间，接收记录存在空档。这周还得说明情况，你准备怎么办？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，如实说明还没弄清的地方",
     "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社区矫正管理制度：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交材料没有标明监督期间，接收记录存在空档。这周还得说明情况，你准备怎么办？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，如实说明还没弄清的地方",
     "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执行依据、期间与移交回执",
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
    "text": "按法定职责核实衔接，不自行变更刑罚与执行条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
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
   "index": 3,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：移交材料没有标明监督期间，接收记录存在空档。这周还得说明情况，你准备怎么办？",
   "basis": "执行依据、期间与移交回执。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "justice.F4.3.5",
  "title": "社区矫正衔接：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "社区矫正衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：移交材料没有标明监督期间，接收记录存在空档。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、期间与移交回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，没做完就继续处理",
     "先核清期间和接收责任完整的记录；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "社区矫正衔接：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：移交材料没有标明监督期间，接收记录存在空档。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、期间与移交回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，没做完就继续处理",
     "先核清期间和接收责任完整的记录；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域社区矫正监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：移交材料没有标明监督期间，接收记录存在空档。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，没做完就继续处理",
     "先核清期间和接收责任完整的记录；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国社区矫正管理制度：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：移交材料没有标明监督期间，接收记录存在空档。有人建议先算完成、以后再补，你会怎么选？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，没做完就继续处理",
     "先核清期间和接收责任完整的记录；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "执行依据、期间与移交回执",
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
    "text": "按法定职责核实衔接，不自行变更刑罚与执行条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清期间和接收责任完整的记录；余项立台账，逐项写明责任人和节点",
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
   "index": 3,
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：移交材料没有标明监督期间，接收记录存在空档。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "执行依据、期间与移交回执。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.1.0",
  "title": "侦查监督衔接：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "侦查监督衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：监督回函只称补正，没有证明具体程序问题已纠正。这周就要答复，你准备怎么办？\n依据：监督意见、补正记录与程序凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职",
     "先核清已有补正证明的环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "侦查监督衔接：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：监督回函只称补正，没有证明具体程序问题已纠正。这周就要答复，你准备怎么办？\n依据：监督意见、补正记录与程序凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职",
     "先核清已有补正证明的环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域侦查监督协作：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：监督回函只称补正，没有证明具体程序问题已纠正。这周就要答复，你准备怎么办？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职",
     "先核清已有补正证明的环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国侦查监督程序规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：监督回函只称补正，没有证明具体程序问题已纠正。这周就要答复，你准备怎么办？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职",
     "先核清已有补正证明的环节；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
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
    "text": "依法核实实际纠正，不用协调代替侦查机关履职",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已有补正证明的环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：监督回函只称补正，没有证明具体程序问题已纠正。这周就要答复，你准备怎么办？",
   "basis": "监督意见、补正记录与程序凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.1.1",
  "title": "侦查监督衔接：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "侦查监督衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督回函只称补正，没有证明具体程序问题已纠正。人手只够做一部分，你打算怎么安排？\n依据：监督意见、补正记录与程序凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，再安排剩下的工作",
     "先核清已有补正证明的环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "侦查监督衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督回函只称补正，没有证明具体程序问题已纠正。人手只够做一部分，你打算怎么安排？\n依据：监督意见、补正记录与程序凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，再安排剩下的工作",
     "先核清已有补正证明的环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域侦查监督协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督回函只称补正，没有证明具体程序问题已纠正。人手只够做一部分，你打算怎么安排？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，再安排剩下的工作",
     "先核清已有补正证明的环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国侦查监督程序规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：监督回函只称补正，没有证明具体程序问题已纠正。人手只够做一部分，你打算怎么安排？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，再安排剩下的工作",
     "先核清已有补正证明的环节；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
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
    "text": "依法核实实际纠正，不用协调代替侦查机关履职，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已有补正证明的环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：监督回函只称补正，没有证明具体程序问题已纠正。人手只够做一部分，你打算怎么安排？",
   "basis": "监督意见、补正记录与程序凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.1.3",
  "title": "侦查监督衔接：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "侦查监督衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督回函只称补正，没有证明具体程序问题已纠正。工作卡在这里，等你拿主意。\n依据：监督意见、补正记录与程序凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，把双方分歧说清楚",
     "先核清已有补正证明的环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "侦查监督衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督回函只称补正，没有证明具体程序问题已纠正。工作卡在这里，等你拿主意。\n依据：监督意见、补正记录与程序凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，把双方分歧说清楚",
     "先核清已有补正证明的环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域侦查监督协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督回函只称补正，没有证明具体程序问题已纠正。工作卡在这里，等你拿主意。\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，把双方分歧说清楚",
     "先核清已有补正证明的环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国侦查监督程序规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：监督回函只称补正，没有证明具体程序问题已纠正。工作卡在这里，等你拿主意。\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，把双方分歧说清楚",
     "先核清已有补正证明的环节；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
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
    "text": "依法核实实际纠正，不用协调代替侦查机关履职，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已有补正证明的环节；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：监督回函只称补正，没有证明具体程序问题已纠正。工作卡在这里，等你拿主意。",
   "basis": "监督意见、补正记录与程序凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.1.4",
  "title": "侦查监督衔接：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "侦查监督衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督回函只称补正，没有证明具体程序问题已纠正。这周还得说明情况，你准备怎么办？\n依据：监督意见、补正记录与程序凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，如实说明还没弄清的地方",
     "先核清已有补正证明的环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "侦查监督衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督回函只称补正，没有证明具体程序问题已纠正。这周还得说明情况，你准备怎么办？\n依据：监督意见、补正记录与程序凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，如实说明还没弄清的地方",
     "先核清已有补正证明的环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域侦查监督协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督回函只称补正，没有证明具体程序问题已纠正。这周还得说明情况，你准备怎么办？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，如实说明还没弄清的地方",
     "先核清已有补正证明的环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国侦查监督程序规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：监督回函只称补正，没有证明具体程序问题已纠正。这周还得说明情况，你准备怎么办？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，如实说明还没弄清的地方",
     "先核清已有补正证明的环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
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
    "text": "依法核实实际纠正，不用协调代替侦查机关履职，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已有补正证明的环节；未完成部分约好交接时间和经办人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：监督回函只称补正，没有证明具体程序问题已纠正。这周还得说明情况，你准备怎么办？",
   "basis": "监督意见、补正记录与程序凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.1.5",
  "title": "侦查监督衔接：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "侦查监督衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：监督回函只称补正，没有证明具体程序问题已纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：监督意见、补正记录与程序凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，没做完就继续处理",
     "先核清已有补正证明的环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "侦查监督衔接：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：监督回函只称补正，没有证明具体程序问题已纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：监督意见、补正记录与程序凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，没做完就继续处理",
     "先核清已有补正证明的环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域侦查监督协作：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：监督回函只称补正，没有证明具体程序问题已纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，没做完就继续处理",
     "先核清已有补正证明的环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国侦查监督程序规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：监督回函只称补正，没有证明具体程序问题已纠正。有人建议先算完成、以后再补，你会怎么选？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，没做完就继续处理",
     "先核清已有补正证明的环节；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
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
    "text": "依法核实实际纠正，不用协调代替侦查机关履职，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已有补正证明的环节；余项立台账，逐项写明责任人和节点",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：监督回函只称补正，没有证明具体程序问题已纠正。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "监督意见、补正记录与程序凭证。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.2.0",
  "title": "公益诉讼线索：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公益诉讼线索：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：线索照片与侵害期间不一致，履职事实尚未核明。这周就要答复，你准备怎么办？\n依据：线索来源、侵害记录与职责依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论",
     "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公益诉讼线索：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：线索照片与侵害期间不一致，履职事实尚未核明。这周就要答复，你准备怎么办？\n依据：线索来源、侵害记录与职责依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论",
     "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市公益诉讼协作：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：线索照片与侵害期间不一致，履职事实尚未核明。这周就要答复，你准备怎么办？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论",
     "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省公益诉讼协作规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：线索照片与侵害期间不一致，履职事实尚未核明。这周就要答复，你准备怎么办？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论",
     "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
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
    "text": "依法查明公益侵害和履职情况，不为立案指标预定结论",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源与期间清楚的线索；未完成部分约好交接时间和经办人",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：线索照片与侵害期间不一致，履职事实尚未核明。这周就要答复，你准备怎么办？",
   "basis": "线索来源、侵害记录与职责依据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.2.1",
  "title": "公益诉讼线索：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公益诉讼线索：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索照片与侵害期间不一致，履职事实尚未核明。人手只够做一部分，你打算怎么安排？\n依据：线索来源、侵害记录与职责依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，再安排剩下的工作",
     "先核查来源与期间清楚的线索；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公益诉讼线索：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索照片与侵害期间不一致，履职事实尚未核明。人手只够做一部分，你打算怎么安排？\n依据：线索来源、侵害记录与职责依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，再安排剩下的工作",
     "先核查来源与期间清楚的线索；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市公益诉讼协作：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索照片与侵害期间不一致，履职事实尚未核明。人手只够做一部分，你打算怎么安排？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，再安排剩下的工作",
     "先核查来源与期间清楚的线索；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省公益诉讼协作规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索照片与侵害期间不一致，履职事实尚未核明。人手只够做一部分，你打算怎么安排？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，再安排剩下的工作",
     "先核查来源与期间清楚的线索；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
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
    "text": "依法查明公益侵害和履职情况，不为立案指标预定结论，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：线索照片与侵害期间不一致，履职事实尚未核明。人手只够做一部分，你打算怎么安排？",
   "basis": "线索来源、侵害记录与职责依据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.2.3",
  "title": "公益诉讼线索：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公益诉讼线索：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索照片与侵害期间不一致，履职事实尚未核明。工作卡在这里，等你拿主意。\n依据：线索来源、侵害记录与职责依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，把双方分歧说清楚",
     "先核查来源与期间清楚的线索；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公益诉讼线索：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索照片与侵害期间不一致，履职事实尚未核明。工作卡在这里，等你拿主意。\n依据：线索来源、侵害记录与职责依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，把双方分歧说清楚",
     "先核查来源与期间清楚的线索；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市公益诉讼协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索照片与侵害期间不一致，履职事实尚未核明。工作卡在这里，等你拿主意。\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，把双方分歧说清楚",
     "先核查来源与期间清楚的线索；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省公益诉讼协作规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索照片与侵害期间不一致，履职事实尚未核明。工作卡在这里，等你拿主意。\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，把双方分歧说清楚",
     "先核查来源与期间清楚的线索；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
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
    "text": "依法查明公益侵害和履职情况，不为立案指标预定结论，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：线索照片与侵害期间不一致，履职事实尚未核明。工作卡在这里，等你拿主意。",
   "basis": "线索来源、侵害记录与职责依据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.2.4",
  "title": "公益诉讼线索：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "公益诉讼线索：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索照片与侵害期间不一致，履职事实尚未核明。这周还得说明情况，你准备怎么办？\n依据：线索来源、侵害记录与职责依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，如实说明还没弄清的地方",
     "先核查来源与期间清楚的线索；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公益诉讼线索：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索照片与侵害期间不一致，履职事实尚未核明。这周还得说明情况，你准备怎么办？\n依据：线索来源、侵害记录与职责依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，如实说明还没弄清的地方",
     "先核查来源与期间清楚的线索；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市公益诉讼协作：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索照片与侵害期间不一致，履职事实尚未核明。这周还得说明情况，你准备怎么办？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，如实说明还没弄清的地方",
     "先核查来源与期间清楚的线索；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省公益诉讼协作规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索照片与侵害期间不一致，履职事实尚未核明。这周还得说明情况，你准备怎么办？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，如实说明还没弄清的地方",
     "先核查来源与期间清楚的线索；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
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
    "text": "依法查明公益侵害和履职情况，不为立案指标预定结论，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源与期间清楚的线索；剩下的分期推进，每期定死时限",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：线索照片与侵害期间不一致，履职事实尚未核明。这周还得说明情况，你准备怎么办？",
   "basis": "线索来源、侵害记录与职责依据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "proc.F4.2.5",
  "title": "公益诉讼线索：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "公益诉讼线索：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：线索照片与侵害期间不一致，履职事实尚未核明。有人建议先算完成、以后再补，你会怎么选？\n依据：线索来源、侵害记录与职责依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，没做完就继续处理",
     "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公益诉讼线索：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：线索照片与侵害期间不一致，履职事实尚未核明。有人建议先算完成、以后再补，你会怎么选？\n依据：线索来源、侵害记录与职责依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，没做完就继续处理",
     "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市公益诉讼协作：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：线索照片与侵害期间不一致，履职事实尚未核明。有人建议先算完成、以后再补，你会怎么选？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，没做完就继续处理",
     "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省公益诉讼协作规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：线索照片与侵害期间不一致，履职事实尚未核明。有人建议先算完成、以后再补，你会怎么选？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，没做完就继续处理",
     "先核查来源与期间清楚的线索；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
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
    "text": "依法查明公益侵害和履职情况，不为立案指标预定结论，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源与期间清楚的线索；未完成部分约好交接时间和经办人",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：线索照片与侵害期间不一致，履职事实尚未核明。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "线索来源、侵害记录与职责依据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "superv.F4.5.0",
  "title": "监督资料保管：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "监督资料保管：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：移交清单与实际保管状态不符。这周就要答复，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录",
     "先核清编号与去向完整的财物；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "涉案财物复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：移交清单与实际保管状态不符。这周就要答复，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录",
     "先核清编号与去向完整的财物；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "涉案财物复核：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：移交清单与实际保管状态不符。这周就要答复，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录",
     "先核清编号与去向完整的财物；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域纪检监察财物监督：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：移交清单与实际保管状态不符。这周就要答复，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录",
     "先核清编号与去向完整的财物；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央涉案财物管理规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：移交清单与实际保管状态不符。这周就要答复，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录",
     "先核清编号与去向完整的财物；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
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
    "text": "依法核实去向与程序，保留权利和责任记录",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与去向完整的财物；没办完的列张清单，写明谁接手、何时交",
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
   "index": 5,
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
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：移交清单与实际保管状态不符。这周就要答复，你准备怎么办？",
   "basis": "财物清单、保管记录与处理依据。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "superv.F4.5.1",
  "title": "监督资料保管：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "监督资料保管：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交清单与实际保管状态不符。人手只够做一部分，你打算怎么安排？\n依据：财物清单、保管记录与处理依据。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，再安排剩下的工作",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "涉案财物复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交清单与实际保管状态不符。人手只够做一部分，你打算怎么安排？\n依据：财物清单、保管记录与处理依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，再安排剩下的工作",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "涉案财物复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交清单与实际保管状态不符。人手只够做一部分，你打算怎么安排？\n依据：财物清单、保管记录与处理依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，再安排剩下的工作",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域纪检监察财物监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交清单与实际保管状态不符。人手只够做一部分，你打算怎么安排？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，再安排剩下的工作",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央涉案财物管理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交清单与实际保管状态不符。人手只够做一部分，你打算怎么安排？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，再安排剩下的工作",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "财物清单、保管记录与处理依据",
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
    "text": "依法核实去向与程序，保留权利和责任记录，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与去向完整的财物；余下部分定好承办人和完成时限",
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
   "index": 5,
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
   "issue": "新一轮工作要开始了，却发现：移交清单与实际保管状态不符。人手只够做一部分，你打算怎么安排？",
   "basis": "财物清单、保管记录与处理依据。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "superv.F4.5.3",
  "title": "监督资料保管：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "监督资料保管：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交清单与实际保管状态不符。工作卡在这里，等你拿主意。\n依据：财物清单、保管记录与处理依据。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，把双方分歧说清楚",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "涉案财物复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交清单与实际保管状态不符。工作卡在这里，等你拿主意。\n依据：财物清单、保管记录与处理依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，把双方分歧说清楚",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "涉案财物复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交清单与实际保管状态不符。工作卡在这里，等你拿主意。\n依据：财物清单、保管记录与处理依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，把双方分歧说清楚",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域纪检监察财物监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交清单与实际保管状态不符。工作卡在这里，等你拿主意。\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，把双方分歧说清楚",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央涉案财物管理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交清单与实际保管状态不符。工作卡在这里，等你拿主意。\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，把双方分歧说清楚",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "财物清单、保管记录与处理依据",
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
    "text": "依法核实去向与程序，保留权利和责任记录，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与去向完整的财物；余下部分定好承办人和完成时限",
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
   "index": 5,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：移交清单与实际保管状态不符。工作卡在这里，等你拿主意。",
   "basis": "财物清单、保管记录与处理依据。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "superv.F4.5.4",
  "title": "监督资料保管：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "监督资料保管：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交清单与实际保管状态不符。这周还得说明情况，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，如实说明还没弄清的地方",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "涉案财物复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交清单与实际保管状态不符。这周还得说明情况，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，如实说明还没弄清的地方",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "涉案财物复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交清单与实际保管状态不符。这周还得说明情况，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，如实说明还没弄清的地方",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域纪检监察财物监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交清单与实际保管状态不符。这周还得说明情况，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，如实说明还没弄清的地方",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央涉案财物管理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交清单与实际保管状态不符。这周还得说明情况，你准备怎么办？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，如实说明还没弄清的地方",
     "先核清编号与去向完整的财物；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "财物清单、保管记录与处理依据",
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
    "text": "依法核实去向与程序，保留权利和责任记录，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与去向完整的财物；没办完的列张清单，写明谁接手、何时交",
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
   "index": 5,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：移交清单与实际保管状态不符。这周还得说明情况，你准备怎么办？",
   "basis": "财物清单、保管记录与处理依据。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "superv.F4.5.5",
  "title": "监督资料保管：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "监督资料保管：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：移交清单与实际保管状态不符。有人建议先算完成、以后再补，你会怎么选？\n依据：财物清单、保管记录与处理依据。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，没做完就继续处理",
     "先核清编号与去向完整的财物；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "涉案财物复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：移交清单与实际保管状态不符。有人建议先算完成、以后再补，你会怎么选？\n依据：财物清单、保管记录与处理依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，没做完就继续处理",
     "先核清编号与去向完整的财物；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "涉案财物复核：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：移交清单与实际保管状态不符。有人建议先算完成、以后再补，你会怎么选？\n依据：财物清单、保管记录与处理依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，没做完就继续处理",
     "先核清编号与去向完整的财物；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域纪检监察财物监督：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：移交清单与实际保管状态不符。有人建议先算完成、以后再补，你会怎么选？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，没做完就继续处理",
     "先核清编号与去向完整的财物；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央涉案财物管理规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：移交清单与实际保管状态不符。有人建议先算完成、以后再补，你会怎么选？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，没做完就继续处理",
     "先核清编号与去向完整的财物；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "财物清单、保管记录与处理依据",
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
    "text": "依法核实去向与程序，保留权利和责任记录，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与去向完整的财物；余下部分定好承办人和完成时限",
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
   "index": 5,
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
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：移交清单与实际保管状态不符。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "财物清单、保管记录与处理依据。",
   "rule": "超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-personnel.F4.2.0",
  "title": "机关岗位交接：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关岗位交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：交接清单未明确未完成任务与接手责任。这周就要答复，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定",
     "先交接期限与责任明确的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关岗位交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：交接清单未明确未完成任务与接手责任。这周就要答复，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定",
     "先交接期限与责任明确的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关岗位交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：交接清单未明确未完成任务与接手责任。这周就要答复，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定",
     "先交接期限与责任明确的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关岗位交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：交接清单未明确未完成任务与接手责任。这周就要答复，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定",
     "先交接期限与责任明确的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关岗位交接：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：交接清单未明确未完成任务与接手责任。这周就要答复，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定",
     "先交接期限与责任明确的任务；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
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
    "text": "核清本机关接续责任，不替代业务单位作决定",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "本机关有关承办环节送来的两份资料对不上：交接清单未明确未完成任务与接手责任。这周就要答复，你准备怎么办？",
   "basis": "任务原件、办理状态与交接签字。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-personnel.F4.2.1",
  "title": "机关岗位交接：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关岗位交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单未明确未完成任务与接手责任。人手只够做一部分，你打算怎么安排？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，再安排剩下的工作",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关岗位交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单未明确未完成任务与接手责任。人手只够做一部分，你打算怎么安排？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，再安排剩下的工作",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关岗位交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单未明确未完成任务与接手责任。人手只够做一部分，你打算怎么安排？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，再安排剩下的工作",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关岗位交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单未明确未完成任务与接手责任。人手只够做一部分，你打算怎么安排？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，再安排剩下的工作",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关岗位交接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接清单未明确未完成任务与接手责任。人手只够做一部分，你打算怎么安排？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，再安排剩下的工作",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "任务原件、办理状态与交接签字",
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
    "text": "核清本机关接续责任，不替代业务单位作决定，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先交接期限与责任明确的任务；剩下的分期推进，每期定死时限",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：交接清单未明确未完成任务与接手责任。人手只够做一部分，你打算怎么安排？",
   "basis": "任务原件、办理状态与交接签字。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-personnel.F4.2.3",
  "title": "机关岗位交接：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关岗位交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单未明确未完成任务与接手责任。工作卡在这里，等你拿主意。\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，把双方分歧说清楚",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关岗位交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单未明确未完成任务与接手责任。工作卡在这里，等你拿主意。\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，把双方分歧说清楚",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关岗位交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单未明确未完成任务与接手责任。工作卡在这里，等你拿主意。\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，把双方分歧说清楚",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关岗位交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单未明确未完成任务与接手责任。工作卡在这里，等你拿主意。\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，把双方分歧说清楚",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关岗位交接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接清单未明确未完成任务与接手责任。工作卡在这里，等你拿主意。\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，把双方分歧说清楚",
     "先交接期限与责任明确的任务；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "任务原件、办理状态与交接签字",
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
    "text": "核清本机关接续责任，不替代业务单位作决定，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先交接期限与责任明确的任务；剩下的分期推进，每期定死时限",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：交接清单未明确未完成任务与接手责任。工作卡在这里，等你拿主意。",
   "basis": "任务原件、办理状态与交接签字。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-personnel.F4.2.4",
  "title": "机关岗位交接：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关岗位交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单未明确未完成任务与接手责任。这周还得说明情况，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，如实说明还没弄清的地方",
     "先交接期限与责任明确的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关岗位交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单未明确未完成任务与接手责任。这周还得说明情况，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，如实说明还没弄清的地方",
     "先交接期限与责任明确的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关岗位交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单未明确未完成任务与接手责任。这周还得说明情况，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，如实说明还没弄清的地方",
     "先交接期限与责任明确的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关岗位交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单未明确未完成任务与接手责任。这周还得说明情况，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，如实说明还没弄清的地方",
     "先交接期限与责任明确的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关岗位交接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接清单未明确未完成任务与接手责任。这周还得说明情况，你准备怎么办？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，如实说明还没弄清的地方",
     "先交接期限与责任明确的任务；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "任务原件、办理状态与交接签字",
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
    "text": "核清本机关接续责任，不替代业务单位作决定，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先交接期限与责任明确的任务；未完成部分约好交接时间和经办人",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：交接清单未明确未完成任务与接手责任。这周还得说明情况，你准备怎么办？",
   "basis": "任务原件、办理状态与交接签字。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-personnel.F4.2.5",
  "title": "机关岗位交接：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关岗位交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：交接清单未明确未完成任务与接手责任。有人建议先算完成、以后再补，你会怎么选？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，没做完就继续处理",
     "先交接期限与责任明确的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关岗位交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：交接清单未明确未完成任务与接手责任。有人建议先算完成、以后再补，你会怎么选？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，没做完就继续处理",
     "先交接期限与责任明确的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关岗位交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：交接清单未明确未完成任务与接手责任。有人建议先算完成、以后再补，你会怎么选？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，没做完就继续处理",
     "先交接期限与责任明确的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关岗位交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：交接清单未明确未完成任务与接手责任。有人建议先算完成、以后再补，你会怎么选？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，没做完就继续处理",
     "先交接期限与责任明确的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关岗位交接：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：交接清单未明确未完成任务与接手责任。有人建议先算完成、以后再补，你会怎么选？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，没做完就继续处理",
     "先交接期限与责任明确的任务；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "任务原件、办理状态与交接签字",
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
    "text": "核清本机关接续责任，不替代业务单位作决定，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先交接期限与责任明确的任务；剩下的分期推进，每期定死时限",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "本机关有关承办环节说事情已经办完，你却发现：交接清单未明确未完成任务与接手责任。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "任务原件、办理状态与交接签字。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.0.0",
  "title": "机关文电签收：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关文电签收：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：发送日志没有实际接收回执。这周就要答复，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收",
     "先补足时间敏感的签收；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关文电签收：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：发送日志没有实际接收回执。这周就要答复，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收",
     "先补足时间敏感的签收；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关文电签收：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：发送日志没有实际接收回执。这周就要答复，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收",
     "先补足时间敏感的签收；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关文电签收：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：发送日志没有实际接收回执。这周就要答复，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收",
     "先补足时间敏感的签收；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关文电签收：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：发送日志没有实际接收回执。这周就要答复，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收",
     "先补足时间敏感的签收；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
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
    "text": "核清本机关送达与备援，不以发送替代签收",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足时间敏感的签收；剩下的分期推进，每期定死时限",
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
   "index": 0,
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
   "issue": "本机关有关承办环节送来的两份资料对不上：发送日志没有实际接收回执。这周就要答复，你准备怎么办？",
   "basis": "发文目录、传输日志与签收记录。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.0.1",
  "title": "机关文电签收：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关文电签收：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志没有实际接收回执。人手只够做一部分，你打算怎么安排？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，再安排剩下的工作",
     "先补足时间敏感的签收；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关文电签收：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志没有实际接收回执。人手只够做一部分，你打算怎么安排？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，再安排剩下的工作",
     "先补足时间敏感的签收；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关文电签收：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志没有实际接收回执。人手只够做一部分，你打算怎么安排？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，再安排剩下的工作",
     "先补足时间敏感的签收；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关文电签收：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志没有实际接收回执。人手只够做一部分，你打算怎么安排？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，再安排剩下的工作",
     "先补足时间敏感的签收；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关文电签收：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：发送日志没有实际接收回执。人手只够做一部分，你打算怎么安排？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，再安排剩下的工作",
     "先补足时间敏感的签收；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "发文目录、传输日志与签收记录",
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
    "text": "核清本机关送达与备援，不以发送替代签收，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足时间敏感的签收；没办完的列张清单，写明谁接手、何时交",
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
   "index": 0,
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
   "issue": "新一轮工作要开始了，却发现：发送日志没有实际接收回执。人手只够做一部分，你打算怎么安排？",
   "basis": "发文目录、传输日志与签收记录。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.0.3",
  "title": "机关文电签收：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关文电签收：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志没有实际接收回执。工作卡在这里，等你拿主意。\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，把双方分歧说清楚",
     "先补足时间敏感的签收；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关文电签收：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志没有实际接收回执。工作卡在这里，等你拿主意。\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，把双方分歧说清楚",
     "先补足时间敏感的签收；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关文电签收：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志没有实际接收回执。工作卡在这里，等你拿主意。\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，把双方分歧说清楚",
     "先补足时间敏感的签收；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关文电签收：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志没有实际接收回执。工作卡在这里，等你拿主意。\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，把双方分歧说清楚",
     "先补足时间敏感的签收；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关文电签收：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：发送日志没有实际接收回执。工作卡在这里，等你拿主意。\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，把双方分歧说清楚",
     "先补足时间敏感的签收；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "发文目录、传输日志与签收记录",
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
    "text": "核清本机关送达与备援，不以发送替代签收，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足时间敏感的签收；剩下的分期推进，每期定死时限",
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
   "index": 0,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：发送日志没有实际接收回执。工作卡在这里，等你拿主意。",
   "basis": "发文目录、传输日志与签收记录。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.0.4",
  "title": "机关文电签收：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关文电签收：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志没有实际接收回执。这周还得说明情况，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，如实说明还没弄清的地方",
     "先补足时间敏感的签收；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关文电签收：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志没有实际接收回执。这周还得说明情况，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，如实说明还没弄清的地方",
     "先补足时间敏感的签收；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关文电签收：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志没有实际接收回执。这周还得说明情况，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，如实说明还没弄清的地方",
     "先补足时间敏感的签收；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关文电签收：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志没有实际接收回执。这周还得说明情况，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，如实说明还没弄清的地方",
     "先补足时间敏感的签收；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关文电签收：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：发送日志没有实际接收回执。这周还得说明情况，你准备怎么办？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，如实说明还没弄清的地方",
     "先补足时间敏感的签收；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "发文目录、传输日志与签收记录",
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
    "text": "核清本机关送达与备援，不以发送替代签收，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足时间敏感的签收；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：发送日志没有实际接收回执。这周还得说明情况，你准备怎么办？",
   "basis": "发文目录、传输日志与签收记录。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.0.5",
  "title": "机关文电签收：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关文电签收：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：发送日志没有实际接收回执。有人建议先算完成、以后再补，你会怎么选？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，没做完就继续处理",
     "先补足时间敏感的签收；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关文电签收：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：发送日志没有实际接收回执。有人建议先算完成、以后再补，你会怎么选？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，没做完就继续处理",
     "先补足时间敏感的签收；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关文电签收：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：发送日志没有实际接收回执。有人建议先算完成、以后再补，你会怎么选？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，没做完就继续处理",
     "先补足时间敏感的签收；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关文电签收：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：发送日志没有实际接收回执。有人建议先算完成、以后再补，你会怎么选？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，没做完就继续处理",
     "先补足时间敏感的签收；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关文电签收：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：发送日志没有实际接收回执。有人建议先算完成、以后再补，你会怎么选？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，没做完就继续处理",
     "先补足时间敏感的签收；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "发文目录、传输日志与签收记录",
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
    "text": "核清本机关送达与备援，不以发送替代签收，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足时间敏感的签收；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
   "issue": "本机关有关承办环节说事情已经办完，你却发现：发送日志没有实际接收回执。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "发文目录、传输日志与签收记录。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.5.0",
  "title": "机关信息公开审查：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关信息公开审查：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：公开件带有超出公开范围的个人信息。这周就要答复，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围",
     "先发布范围与依据明确的内容；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关信息公开审查：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：公开件带有超出公开范围的个人信息。这周就要答复，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围",
     "先发布范围与依据明确的内容；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关信息公开审查：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：公开件带有超出公开范围的个人信息。这周就要答复，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围",
     "先发布范围与依据明确的内容；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关信息公开审查：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：公开件带有超出公开范围的个人信息。这周就要答复，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围",
     "先发布范围与依据明确的内容；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关信息公开审查：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：公开件带有超出公开范围的个人信息。这周就要答复，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围",
     "先发布范围与依据明确的内容；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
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
    "text": "按本机关公开权限审查，不扩大对外发布范围",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布范围与依据明确的内容；剩下的分期推进，每期定死时限",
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
   "index": 5,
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
   "issue": "本机关有关承办环节送来的两份资料对不上：公开件带有超出公开范围的个人信息。这周就要答复，你准备怎么办？",
   "basis": "公开依据、版本资料与敏感字段。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.5.1",
  "title": "机关信息公开审查：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关信息公开审查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公开件带有超出公开范围的个人信息。人手只够做一部分，你打算怎么安排？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，再安排剩下的工作",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关信息公开审查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公开件带有超出公开范围的个人信息。人手只够做一部分，你打算怎么安排？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，再安排剩下的工作",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关信息公开审查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公开件带有超出公开范围的个人信息。人手只够做一部分，你打算怎么安排？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，再安排剩下的工作",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关信息公开审查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公开件带有超出公开范围的个人信息。人手只够做一部分，你打算怎么安排？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，再安排剩下的工作",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关信息公开审查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：公开件带有超出公开范围的个人信息。人手只够做一部分，你打算怎么安排？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，再安排剩下的工作",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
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
    "text": "按本机关公开权限审查，不扩大对外发布范围，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布范围与依据明确的内容；剩下的分期推进，每期定死时限",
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
   "index": 5,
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
   "issue": "新一轮工作要开始了，却发现：公开件带有超出公开范围的个人信息。人手只够做一部分，你打算怎么安排？",
   "basis": "公开依据、版本资料与敏感字段。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.5.3",
  "title": "机关信息公开审查：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关信息公开审查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公开件带有超出公开范围的个人信息。工作卡在这里，等你拿主意。\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，把双方分歧说清楚",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关信息公开审查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公开件带有超出公开范围的个人信息。工作卡在这里，等你拿主意。\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，把双方分歧说清楚",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关信息公开审查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公开件带有超出公开范围的个人信息。工作卡在这里，等你拿主意。\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，把双方分歧说清楚",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关信息公开审查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公开件带有超出公开范围的个人信息。工作卡在这里，等你拿主意。\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，把双方分歧说清楚",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关信息公开审查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：公开件带有超出公开范围的个人信息。工作卡在这里，等你拿主意。\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，把双方分歧说清楚",
     "先发布范围与依据明确的内容；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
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
    "text": "按本机关公开权限审查，不扩大对外发布范围，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布范围与依据明确的内容；剩下的分期推进，每期定死时限",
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
   "index": 5,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：公开件带有超出公开范围的个人信息。工作卡在这里，等你拿主意。",
   "basis": "公开依据、版本资料与敏感字段。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.5.4",
  "title": "机关信息公开审查：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关信息公开审查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公开件带有超出公开范围的个人信息。这周还得说明情况，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，如实说明还没弄清的地方",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关信息公开审查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公开件带有超出公开范围的个人信息。这周还得说明情况，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，如实说明还没弄清的地方",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关信息公开审查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公开件带有超出公开范围的个人信息。这周还得说明情况，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，如实说明还没弄清的地方",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关信息公开审查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公开件带有超出公开范围的个人信息。这周还得说明情况，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，如实说明还没弄清的地方",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关信息公开审查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：公开件带有超出公开范围的个人信息。这周还得说明情况，你准备怎么办？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，如实说明还没弄清的地方",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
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
    "text": "按本机关公开权限审查，不扩大对外发布范围，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布范围与依据明确的内容；余下部分定好承办人和完成时限",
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
   "index": 5,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：公开件带有超出公开范围的个人信息。这周还得说明情况，你准备怎么办？",
   "basis": "公开依据、版本资料与敏感字段。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.5.5",
  "title": "机关信息公开审查：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关信息公开审查：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：公开件带有超出公开范围的个人信息。有人建议先算完成、以后再补，你会怎么选？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，没做完就继续处理",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关信息公开审查：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：公开件带有超出公开范围的个人信息。有人建议先算完成、以后再补，你会怎么选？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，没做完就继续处理",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关信息公开审查：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：公开件带有超出公开范围的个人信息。有人建议先算完成、以后再补，你会怎么选？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，没做完就继续处理",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关信息公开审查：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：公开件带有超出公开范围的个人信息。有人建议先算完成、以后再补，你会怎么选？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，没做完就继续处理",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关信息公开审查：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：公开件带有超出公开范围的个人信息。有人建议先算完成、以后再补，你会怎么选？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，没做完就继续处理",
     "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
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
    "text": "按本机关公开权限审查，不扩大对外发布范围，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布范围与依据明确的内容；余项立台账，逐项写明责任人和节点",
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
   "index": 5,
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
   "issue": "本机关有关承办环节说事情已经办完，你却发现：公开件带有超出公开范围的个人信息。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "公开依据、版本资料与敏感字段。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "dev.FN.standards",
  "title": "产品认证适用范围：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "产品认证适用范围：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销售文件引用了一张有效证书，实际标注范围却包括证书未覆盖的规格。这周还得说明情况，你准备怎么办？\n依据：证书附件、实际规格、适用标准。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "比对认证范围和实际标注，组织纠正超范围使用并依法留复核渠道，如实说明还没弄清的地方",
     "先核实证书与销售规格一致的产品；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "证书附件、实际规格、适用标准",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "产品认证适用范围：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销售文件引用了一张有效证书，实际标注范围却包括证书未覆盖的规格。这周还得说明情况，你准备怎么办？\n依据：证书附件、实际规格、适用标准。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "比对认证范围和实际标注，组织纠正超范围使用并依法留复核渠道，如实说明还没弄清的地方",
     "先核实证书与销售规格一致的产品；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "证书附件、实际规格、适用标准",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域认证监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销售文件引用了一张有效证书，实际标注范围却包括证书未覆盖的规格。这周还得说明情况，你准备怎么办？\n依据：证书附件、实际规格、适用标准。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "比对认证范围和实际标注，组织纠正超范围使用并依法留复核渠道，如实说明还没弄清的地方",
     "先核实证书与销售规格一致的产品；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "证书附件、实际规格、适用标准",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国标准与认证认可规则复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：销售文件引用了一张有效证书，实际标注范围却包括证书未覆盖的规格。这周还得说明情况，你准备怎么办？\n依据：证书附件、实际规格、适用标准。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "比对认证范围和实际标注，组织纠正超范围使用并依法留复核渠道，如实说明还没弄清的地方",
     "先核实证书与销售规格一致的产品；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "证书附件、实际规格、适用标准",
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
    "text": "比对认证范围和实际标注，组织纠正超范围使用并依法留复核渠道，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实证书与销售规格一致的产品；余下部分定好承办人和完成时限",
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
   "functionKey": "dev.standards",
   "kind": 4,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：销售文件引用了一张有效证书，实际标注范围却包括证书未覆盖的规格。这周还得说明情况，你准备怎么办？",
   "basis": "证书附件、实际规格、适用标准。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "edu.FN.credential",
  "title": "学生学籍转接：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "学生学籍转接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转学档把曾用学号写成新生号，课程记录未完整进入毕业审查。这周就要答复，你准备怎么办？\n依据：学籍变更证明、课程成绩册、审核权限表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "恢复两段学籍的可追溯关系，由学校及主管机关依规复核毕业资格",
     "先核验没有重复号的记录；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "学籍变更证明、课程成绩册、审核权限表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "学生学籍转接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：转学档把曾用学号写成新生号，课程记录未完整进入毕业审查。这周就要答复，你准备怎么办？\n依据：学籍变更证明、课程成绩册、审核权限表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "恢复两段学籍的可追溯关系，由学校及主管机关依规复核毕业资格",
     "先核验没有重复号的记录；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "学籍变更证明、课程成绩册、审核权限表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域学籍学历互认：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：转学档把曾用学号写成新生号，课程记录未完整进入毕业审查。这周就要答复，你准备怎么办？\n依据：学籍变更证明、课程成绩册、审核权限表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "恢复两段学籍的可追溯关系，由学校及主管机关依规复核毕业资格",
     "先核验没有重复号的记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "学籍变更证明、课程成绩册、审核权限表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国学历认证服务规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：转学档把曾用学号写成新生号，课程记录未完整进入毕业审查。这周就要答复，你准备怎么办？\n依据：学籍变更证明、课程成绩册、审核权限表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "恢复两段学籍的可追溯关系，由学校及主管机关依规复核毕业资格",
     "先核验没有重复号的记录；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "学籍变更证明、课程成绩册、审核权限表",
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
    "text": "恢复两段学籍的可追溯关系，由学校及主管机关依规复核毕业资格",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验没有重复号的记录；剩下的分期推进，每期定死时限",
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
   "functionKey": "edu.credential",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：转学档把曾用学号写成新生号，课程记录未完整进入毕业审查。这周就要答复，你准备怎么办？",
   "basis": "学籍变更证明、课程成绩册、审核权限表。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "edu.FN.anti-doping",
  "title": "省级竞赛检测程序复核：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "province": {
    "title": "省级竞赛检测程序复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：样本交接单有签名但缺少到达时间，复核申请也没有向运动员送达回执。这周还得说明情况，你准备怎么办？\n依据：检测委托、保管交接记录、告知文件。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "固定交接事实，由有权机构按程序复核并保障申诉，不以材料缺口预判结论，如实说明还没弄清的地方",
     "先补齐书面告知与原件保管记录；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "检测委托、保管交接记录、告知文件",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国反兴奋剂程序评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：样本交接单有签名但缺少到达时间，复核申请也没有向运动员送达回执。这周还得说明情况，你准备怎么办？\n依据：检测委托、保管交接记录、告知文件。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "固定交接事实，由有权机构按程序复核并保障申诉，不以材料缺口预判结论，如实说明还没弄清的地方",
     "先补齐书面告知与原件保管记录；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "检测委托、保管交接记录、告知文件",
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
    "text": "固定交接事实，由有权机构按程序复核并保障申诉，不以材料缺口预判结论，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补齐书面告知与原件保管记录；没办完的列张清单，写明谁接手、何时交",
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
   "functionKey": "edu.anti-doping",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：样本交接单有签名但缺少到达时间，复核申请也没有向运动员送达回执。这周还得说明情况，你准备怎么办？",
   "basis": "检测委托、保管交接记录、告知文件。",
   "rule": "地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "tech.FN.science-literacy",
  "title": "社区科普活动效果：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "社区科普活动效果：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：青年科普报告只列报名和展板数量，乡村场次未验证能否实际参与。人手只够做一部分，你打算怎么安排？\n依据：活动签到、可达性记录、参与者反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际服务对象评估科普成效，并补足体验与咨询渠道，再安排剩下的工作",
     "先完成已经验证服务条件的场次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "活动签到、可达性记录、参与者反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "社区科普活动效果：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：青年科普报告只列报名和展板数量，乡村场次未验证能否实际参与。人手只够做一部分，你打算怎么安排？\n依据：活动签到、可达性记录、参与者反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按实际服务对象评估科普成效，并补足体验与咨询渠道，再安排剩下的工作",
     "先完成已经验证服务条件的场次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "活动签到、可达性记录、参与者反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域科普与学术交流计划：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：青年科普报告只列报名和展板数量，乡村场次未验证能否实际参与。人手只够做一部分，你打算怎么安排？\n依据：活动签到、可达性记录、参与者反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按实际服务对象评估科普成效，并补足体验与咨询渠道，再安排剩下的工作",
     "先完成已经验证服务条件的场次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "活动签到、可达性记录、参与者反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国科学素质与科技咨询评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：青年科普报告只列报名和展板数量，乡村场次未验证能否实际参与。人手只够做一部分，你打算怎么安排？\n依据：活动签到、可达性记录、参与者反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按实际服务对象评估科普成效，并补足体验与咨询渠道，再安排剩下的工作",
     "先完成已经验证服务条件的场次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "活动签到、可达性记录、参与者反馈",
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
    "text": "按实际服务对象评估科普成效，并补足体验与咨询渠道，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先完成已经验证服务条件的场次；没办完的列张清单，写明谁接手、何时交",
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
   "functionKey": "tech.science-literacy",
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：青年科普报告只列报名和展板数量，乡村场次未验证能否实际参与。人手只够做一部分，你打算怎么安排？",
   "basis": "活动签到、可达性记录、参与者反馈。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "pub.FN.detention",
  "title": "监所在押人员医疗衔接：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "监所在押人员医疗衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转送就医只记录车辆发出时间，接收病历和告知记录没有回传。这周还得说明情况，你准备怎么办？\n依据：转送记录、签收凭据、医疗处理与告知记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "固定实际交接过程，复核必要医疗及权利保障，向有权限的监督机关据实反馈，如实说明还没弄清的地方",
     "先核实已有正式签收的转送事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转送记录、签收凭据、医疗处理与告知记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "监所在押人员医疗衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转送就医只记录车辆发出时间，接收病历和告知记录没有回传。这周还得说明情况，你准备怎么办？\n依据：转送记录、签收凭据、医疗处理与告知记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "固定实际交接过程，复核必要医疗及权利保障，向有权限的监督机关据实反馈，如实说明还没弄清的地方",
     "先核实已有正式签收的转送事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转送记录、签收凭据、医疗处理与告知记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域监所保障复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转送就医只记录车辆发出时间，接收病历和告知记录没有回传。这周还得说明情况，你准备怎么办？\n依据：转送记录、签收凭据、医疗处理与告知记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "固定实际交接过程，复核必要医疗及权利保障，向有权限的监督机关据实反馈，如实说明还没弄清的地方",
     "先核实已有正式签收的转送事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转送记录、签收凭据、医疗处理与告知记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国监管场所服务与程序评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转送就医只记录车辆发出时间，接收病历和告知记录没有回传。这周还得说明情况，你准备怎么办？\n依据：转送记录、签收凭据、医疗处理与告知记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "固定实际交接过程，复核必要医疗及权利保障，向有权限的监督机关据实反馈，如实说明还没弄清的地方",
     "先核实已有正式签收的转送事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "转送记录、签收凭据、医疗处理与告知记录",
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
    "text": "固定实际交接过程，复核必要医疗及权利保障，向有权限的监督机关据实反馈，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已有正式签收的转送事项；没办完的列张清单，写明谁接手、何时交",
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
   "functionKey": "pub.detention",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：转送就医只记录车辆发出时间，接收病历和告知记录没有回传。这周还得说明情况，你准备怎么办？",
   "basis": "转送记录、签收凭据、医疗处理与告知记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "pub.FN.police-personnel",
  "title": "民警轮训与在岗保障：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "民警轮训与在岗保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：轮训计划列入了仍承担当期值守的人员，各单位对临时接替责任说法不一。这周还得说明情况，你准备怎么办？\n依据：执勤排班、训练名额、岗位交接责任单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐训练与实际值守，按政治工作和人事权限核定轮训安排，如实说明还没弄清的地方",
     "先落实岗位已经交接的参训人员；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执勤排班、训练名额、岗位交接责任单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "民警轮训与在岗保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：轮训计划列入了仍承担当期值守的人员，各单位对临时接替责任说法不一。这周还得说明情况，你准备怎么办？\n依据：执勤排班、训练名额、岗位交接责任单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐训练与实际值守，按政治工作和人事权限核定轮训安排，如实说明还没弄清的地方",
     "先落实岗位已经交接的参训人员；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执勤排班、训练名额、岗位交接责任单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域警务队伍训练复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：轮训计划列入了仍承担当期值守的人员，各单位对临时接替责任说法不一。这周还得说明情况，你准备怎么办？\n依据：执勤排班、训练名额、岗位交接责任单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐训练与实际值守，按政治工作和人事权限核定轮训安排，如实说明还没弄清的地方",
     "先落实岗位已经交接的参训人员；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执勤排班、训练名额、岗位交接责任单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国公安队伍履职保障评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：轮训计划列入了仍承担当期值守的人员，各单位对临时接替责任说法不一。这周还得说明情况，你准备怎么办？\n依据：执勤排班、训练名额、岗位交接责任单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐训练与实际值守，按政治工作和人事权限核定轮训安排，如实说明还没弄清的地方",
     "先落实岗位已经交接的参训人员；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "执勤排班、训练名额、岗位交接责任单",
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
    "text": "对齐训练与实际值守，按政治工作和人事权限核定轮训安排，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先落实岗位已经交接的参训人员；没办完的列张清单，写明谁接手、何时交",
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
   "functionKey": "pub.police-personnel",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：轮训计划列入了仍承担当期值守的人员，各单位对临时接替责任说法不一。这周还得说明情况，你准备怎么办？",
   "basis": "执勤排班、训练名额、岗位交接责任单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "hrss.FN.worker-support",
  "title": "职工帮扶及推荐程序复核：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "职工帮扶及推荐程序复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：推荐名单来源与困难帮扶名单共用，工作人员把获助人数当成表彰资格证据。这周还得说明情况，你准备怎么办？\n依据：两套资格标准、复核记录、反馈名单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开困难帮扶和表彰推选，保留独立资格审查并更正错误推荐，如实说明还没弄清的地方",
     "先续接已经核实的困难帮扶；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "两套资格标准、复核记录、反馈名单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "职工帮扶及推荐程序复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：推荐名单来源与困难帮扶名单共用，工作人员把获助人数当成表彰资格证据。这周还得说明情况，你准备怎么办？\n依据：两套资格标准、复核记录、反馈名单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开困难帮扶和表彰推选，保留独立资格审查并更正错误推荐，如实说明还没弄清的地方",
     "先续接已经核实的困难帮扶；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "两套资格标准、复核记录、反馈名单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域职工帮扶与表彰复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：推荐名单来源与困难帮扶名单共用，工作人员把获助人数当成表彰资格证据。这周还得说明情况，你准备怎么办？\n依据：两套资格标准、复核记录、反馈名单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开困难帮扶和表彰推选，保留独立资格审查并更正错误推荐，如实说明还没弄清的地方",
     "先续接已经核实的困难帮扶；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "两套资格标准、复核记录、反馈名单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国劳动者保障与表彰机制评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：推荐名单来源与困难帮扶名单共用，工作人员把获助人数当成表彰资格证据。这周还得说明情况，你准备怎么办？\n依据：两套资格标准、复核记录、反馈名单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开困难帮扶和表彰推选，保留独立资格审查并更正错误推荐，如实说明还没弄清的地方",
     "先续接已经核实的困难帮扶；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "两套资格标准、复核记录、反馈名单",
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
    "text": "分开困难帮扶和表彰推选，保留独立资格审查并更正错误推荐，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接已经核实的困难帮扶；没办完的列张清单，写明谁接手、何时交",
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
   "functionKey": "hrss.worker-support",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：推荐名单来源与困难帮扶名单共用，工作人员把获助人数当成表彰资格证据。这周还得说明情况，你准备怎么办？",
   "basis": "两套资格标准、复核记录、反馈名单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "tax.FN.international-tax",
  "title": "省域出口退税与跨境税收协作：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "province": {
    "title": "省域出口退税与跨境税收协作：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：一批退税申报的装运记录显示已撤回，申报企业拿到的是更正前的清单。工作卡在这里，等你拿主意。\n依据：申报单、跨境凭证、装运更正记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核清有效出口与税收归属，依权限移送跨境协查或办理退税，把双方分歧说清楚",
     "先核实出口状态和归属均无争议的批次；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报单、跨境凭证、装运更正记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国国际税收规则与出口退税监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：一批退税申报的装运记录显示已撤回，申报企业拿到的是更正前的清单。工作卡在这里，等你拿主意。\n依据：申报单、跨境凭证、装运更正记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核清有效出口与税收归属，依权限移送跨境协查或办理退税，把双方分歧说清楚",
     "先核实出口状态和归属均无争议的批次；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报单、跨境凭证、装运更正记录",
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
    "text": "逐项核清有效出口与税收归属，依权限移送跨境协查或办理退税，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实出口状态和归属均无争议的批次；没办完的列张清单，写明谁接手、何时交",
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
   "functionKey": "tax.international-tax",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：一批退税申报的装运记录显示已撤回，申报企业拿到的是更正前的清单。工作卡在这里，等你拿主意。",
   "basis": "申报单、跨境凭证、装运更正记录。",
   "rule": "地方落实对接市级政府或同系统主管机关，再衔接县级。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "justice.FN.litigation",
  "title": "行政应诉材料归集：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "行政应诉材料归集：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：承办机关把行政复议答复当成已提交法院的应诉材料，送达记录无对应卷宗。工作卡在这里，等你拿主意。\n依据：应诉通知、答复材料和提交凭据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按各程序分卷核查材料，要求原机关如实说明，不干预法院审理，把双方分歧说清楚",
     "先核对送达手续和原始材料齐全的案件；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "应诉通知、答复材料和提交凭据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "行政应诉材料归集：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：承办机关把行政复议答复当成已提交法院的应诉材料，送达记录无对应卷宗。工作卡在这里，等你拿主意。\n依据：应诉通知、答复材料和提交凭据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按各程序分卷核查材料，要求原机关如实说明，不干预法院审理，把双方分歧说清楚",
     "先核对送达手续和原始材料齐全的案件；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "应诉通知、答复材料和提交凭据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域行政应诉质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：承办机关把行政复议答复当成已提交法院的应诉材料，送达记录无对应卷宗。工作卡在这里，等你拿主意。\n依据：应诉通知、答复材料和提交凭据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按各程序分卷核查材料，要求原机关如实说明，不干预法院审理，把双方分歧说清楚",
     "先核对送达手续和原始材料齐全的案件；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "应诉通知、答复材料和提交凭据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国行政争议预防与应诉机制复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：承办机关把行政复议答复当成已提交法院的应诉材料，送达记录无对应卷宗。工作卡在这里，等你拿主意。\n依据：应诉通知、答复材料和提交凭据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按各程序分卷核查材料，要求原机关如实说明，不干预法院审理，把双方分歧说清楚",
     "先核对送达手续和原始材料齐全的案件；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "应诉通知、答复材料和提交凭据",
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
    "text": "按各程序分卷核查材料，要求原机关如实说明，不干预法院审理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对送达手续和原始材料齐全的案件；未完成部分约好交接时间和经办人",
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
   "functionKey": "justice.litigation",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：承办机关把行政复议答复当成已提交法院的应诉材料，送达记录无对应卷宗。工作卡在这里，等你拿主意。",
   "basis": "应诉通知、答复材料和提交凭据。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "united.FN.representation-arrangements",
  "title": "界别推荐及回避记录：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "界别推荐及回避记录：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：一份界别推荐把参与活动次数写成了推荐决定，资格核查和候选人意见没有入卷。这周就要答复，你准备怎么办？\n依据：岗位或界别条件、推荐和回避记录、本人意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依权限核对程序、资格和集体意见，不以交流情况代替有权决定",
     "先复核资格和本人意愿清楚的推荐材料；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "岗位或界别条件、推荐和回避记录、本人意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "界别推荐及回避记录：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：一份界别推荐把参与活动次数写成了推荐决定，资格核查和候选人意见没有入卷。这周就要答复，你准备怎么办？\n依据：岗位或界别条件、推荐和回避记录、本人意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依权限核对程序、资格和集体意见，不以交流情况代替有权决定",
     "先复核资格和本人意愿清楚的推荐材料；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "岗位或界别条件、推荐和回避记录、本人意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域社会人士推荐考察衔接：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：一份界别推荐把参与活动次数写成了推荐决定，资格核查和候选人意见没有入卷。这周就要答复，你准备怎么办？\n依据：岗位或界别条件、推荐和回避记录、本人意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依权限核对程序、资格和集体意见，不以交流情况代替有权决定",
     "先复核资格和本人意愿清楚的推荐材料；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "岗位或界别条件、推荐和回避记录、本人意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会代表人士推荐程序评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：一份界别推荐把参与活动次数写成了推荐决定，资格核查和候选人意见没有入卷。这周就要答复，你准备怎么办？\n依据：岗位或界别条件、推荐和回避记录、本人意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依权限核对程序、资格和集体意见，不以交流情况代替有权决定",
     "先复核资格和本人意愿清楚的推荐材料；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "岗位或界别条件、推荐和回避记录、本人意见",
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
    "text": "依权限核对程序、资格和集体意见，不以交流情况代替有权决定",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核资格和本人意愿清楚的推荐材料；余下部分定好承办人和完成时限",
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
   "functionKey": "united.representation-arrangements",
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
  "version": 4,
  "roles": [
   "C",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：一份界别推荐把参与活动次数写成了推荐决定，资格核查和候选人意见没有入卷。这周就要答复，你准备怎么办？",
   "basis": "岗位或界别条件、推荐和回避记录、本人意见。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "court.FN.trial-review",
  "title": "审判监督材料复核：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "审判监督材料复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：再审申请材料误记为已有改判决定，原裁判的法定状态没有单独保留。这周还得说明情况，你准备怎么办？\n依据：原裁判、再审受理凭证、法定程序记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分受理、依法审查及裁判生效，按管辖移交有权环节，如实说明还没弄清的地方",
     "先核对状态、版本和送达均明确的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原裁判、再审受理凭证、法定程序记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "审判监督材料复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：再审申请材料误记为已有改判决定，原裁判的法定状态没有单独保留。这周还得说明情况，你准备怎么办？\n依据：原裁判、再审受理凭证、法定程序记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分受理、依法审查及裁判生效，按管辖移交有权环节，如实说明还没弄清的地方",
     "先核对状态、版本和送达均明确的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原裁判、再审受理凭证、法定程序记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域审判监督手续检查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：再审申请材料误记为已有改判决定，原裁判的法定状态没有单独保留。这周还得说明情况，你准备怎么办？\n依据：原裁判、再审受理凭证、法定程序记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分受理、依法审查及裁判生效，按管辖移交有权环节，如实说明还没弄清的地方",
     "先核对状态、版本和送达均明确的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原裁判、再审受理凭证、法定程序记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国审判监督程序评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：再审申请材料误记为已有改判决定，原裁判的法定状态没有单独保留。这周还得说明情况，你准备怎么办？\n依据：原裁判、再审受理凭证、法定程序记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分受理、依法审查及裁判生效，按管辖移交有权环节，如实说明还没弄清的地方",
     "先核对状态、版本和送达均明确的记录；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原裁判、再审受理凭证、法定程序记录",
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
    "text": "区分受理、依法审查及裁判生效，按管辖移交有权环节，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对状态、版本和送达均明确的记录；剩下的分期推进，每期定死时限",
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
   "functionKey": "court.trial-review",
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：再审申请材料误记为已有改判决定，原裁判的法定状态没有单独保留。这周还得说明情况，你准备怎么办？",
   "basis": "原裁判、再审受理凭证、法定程序记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "superv.FN.judicial-transfer",
  "title": "监察移送检察收件核验：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "监察移送检察收件核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移送目录包含用于纪律核查的说明件，接收清单未区分说明件和证据。工作卡在这里，等你拿主意。\n依据：移送文书、证据目录、检察签收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "如实说明证据来源与待核部分，按程序移送，起诉决定仍由检察机关依法作出，把双方分歧说清楚",
     "先保全移交链完整的材料；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "移送文书、证据目录、检察签收记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "监察移送检察收件核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移送目录包含用于纪律核查的说明件，接收清单未区分说明件和证据。工作卡在这里，等你拿主意。\n依据：移送文书、证据目录、检察签收记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "如实说明证据来源与待核部分，按程序移送，起诉决定仍由检察机关依法作出，把双方分歧说清楚",
     "先保全移交链完整的材料；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "移送文书、证据目录、检察签收记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域监检移送质量复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移送目录包含用于纪律核查的说明件，接收清单未区分说明件和证据。工作卡在这里，等你拿主意。\n依据：移送文书、证据目录、检察签收记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "如实说明证据来源与待核部分，按程序移送，起诉决定仍由检察机关依法作出，把双方分歧说清楚",
     "先保全移交链完整的材料；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "移送文书、证据目录、检察签收记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国监察与检察案件衔接规则评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移送目录包含用于纪律核查的说明件，接收清单未区分说明件和证据。工作卡在这里，等你拿主意。\n依据：移送文书、证据目录、检察签收记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "如实说明证据来源与待核部分，按程序移送，起诉决定仍由检察机关依法作出，把双方分歧说清楚",
     "先保全移交链完整的材料；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "移送文书、证据目录、检察签收记录",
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
    "text": "如实说明证据来源与待核部分，按程序移送，起诉决定仍由检察机关依法作出，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保全移交链完整的材料；没办完的列张清单，写明谁接手、何时交",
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
   "functionKey": "superv.judicial-transfer",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：移送目录包含用于纪律核查的说明件，接收清单未区分说明件和证据。工作卡在这里，等你拿主意。",
   "basis": "移送文书、证据目录、检察签收记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "case.exam",
  "title": "考试便利安排：便利申请没有对应实际考试环境",
  "bandScenes": {
   "county": {
    "title": "考试便利安排：便利申请没有对应实际考试环境",
    "body": "本机关收到这一独立业务事项。便利申请没有对应实际考试环境。本节点的核验材料为申请依据、场地测量与考试规则。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核定合理便利与考试安全，形成可执行安排",
     "先核定证据齐备申请，其余保留补核通道；剩余事项继续保留在余项清单",
     "保存申请依据、场地测量与考试规则及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改申请依据、场地测量与考试规则中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "考试便利安排：便利申请没有对应实际考试环境",
    "body": "本机关收到这一独立业务事项。便利申请没有对应实际考试环境。本节点的核验材料为申请依据、场地测量与考试规则。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核定合理便利与考试安全，形成可执行安排",
     "先核定证据齐备申请，其余保留补核通道；剩余事项继续保留在余项清单",
     "保存申请依据、场地测量与考试规则及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改申请依据、场地测量与考试规则中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域考试便利保障：便利申请没有对应实际考试环境",
    "body": "本机关收到这一独立业务事项。便利申请没有对应实际考试环境。本节点的核验材料为申请依据、场地测量与考试规则。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核定合理便利与考试安全，形成可执行安排",
     "先核定证据齐备申请，其余保留补核通道；剩余事项继续保留在余项清单",
     "保存申请依据、场地测量与考试规则及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改申请依据、场地测量与考试规则中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国考试便利规则评估：便利申请没有对应实际考试环境",
    "body": "本机关收到这一独立业务事项。便利申请没有对应实际考试环境。本节点的核验材料为申请依据、场地测量与考试规则。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核定合理便利与考试安全，形成可执行安排",
     "先核定证据齐备申请，其余保留补核通道；剩余事项继续保留在余项清单",
     "保存申请依据、场地测量与考试规则及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改申请依据、场地测量与考试规则中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依法核定合理便利与考试安全，形成可执行安排",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定证据齐备申请，其余保留补核通道；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存申请依据、场地测量与考试规则及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改申请依据、场地测量与考试规则中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "livelihood",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "exam",
  "coreKey": "case.exam",
  "crossMonthRoot": true,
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
   "issue": "本机关收到这一独立业务事项。便利申请没有对应实际考试环境。本节点的核验材料为申请依据、场地测量与考试规则。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "case.refund",
  "title": "退税凭证核验：申报发票期间与交易交付不一致",
  "bandScenes": {
   "county": {
    "title": "退税凭证核验：申报发票期间与交易交付不一致",
    "body": "本机关收到这一独立业务事项。申报发票期间与交易交付不一致。本节点的核验材料为申报、发票原件与交付凭证。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依税法核查真实交易和适用条件，保障纳税人申辩",
     "先核实无争议交易，疑点部分依法补核；剩余事项继续保留在余项清单",
     "保存申报、发票原件与交付凭证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改申报、发票原件与交付凭证中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "退税凭证核验：申报发票期间与交易交付不一致",
    "body": "本机关收到这一独立业务事项。申报发票期间与交易交付不一致。本节点的核验材料为申报、发票原件与交付凭证。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依税法核查真实交易和适用条件，保障纳税人申辩",
     "先核实无争议交易，疑点部分依法补核；剩余事项继续保留在余项清单",
     "保存申报、发票原件与交付凭证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改申报、发票原件与交付凭证中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域退税风险复核：申报发票期间与交易交付不一致",
    "body": "本机关收到这一独立业务事项。申报发票期间与交易交付不一致。本节点的核验材料为申报、发票原件与交付凭证。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依税法核查真实交易和适用条件，保障纳税人申辩",
     "先核实无争议交易，疑点部分依法补核；剩余事项继续保留在余项清单",
     "保存申报、发票原件与交付凭证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改申报、发票原件与交付凭证中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "税收退税审核规则评估：申报发票期间与交易交付不一致",
    "body": "本机关收到这一独立业务事项。申报发票期间与交易交付不一致。本节点的核验材料为申报、发票原件与交付凭证。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依税法核查真实交易和适用条件，保障纳税人申辩",
     "先核实无争议交易，疑点部分依法补核；剩余事项继续保留在余项清单",
     "保存申报、发票原件与交付凭证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改申报、发票原件与交付凭证中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依税法核查真实交易和适用条件，保障纳税人申辩",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实无争议交易，疑点部分依法补核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存申报、发票原件与交付凭证及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改申报、发票原件与交付凭证中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "refund",
  "coreKey": "case.refund",
  "crossMonthRoot": true,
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
  ],
  "facts": {
   "issue": "本机关收到这一独立业务事项。申报发票期间与交易交付不一致。本节点的核验材料为申报、发票原件与交付凭证。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "case.ecoflow",
  "title": "生态补水试调：补水计划把开闸量当成目标到水量",
  "bandScenes": {
   "county": {
    "title": "生态补水试调：补水计划把开闸量当成目标到水量",
    "body": "本机关收到这一独立业务事项。补水计划把开闸量当成目标到水量。本节点的核验材料为断面流量、传输损耗与生态底线。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按目标断面实效及合法调度核定试放范围",
     "先试放可测短河段，其余等待完整观测；剩余事项继续保留在余项清单",
     "保存断面流量、传输损耗与生态底线及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改断面流量、传输损耗与生态底线中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "生态补水试调：补水计划把开闸量当成目标到水量",
    "body": "本机关收到这一独立业务事项。补水计划把开闸量当成目标到水量。本节点的核验材料为断面流量、传输损耗与生态底线。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按目标断面实效及合法调度核定试放范围",
     "先试放可测短河段，其余等待完整观测；剩余事项继续保留在余项清单",
     "保存断面流量、传输损耗与生态底线及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改断面流量、传输损耗与生态底线中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域生态补水协调：补水计划把开闸量当成目标到水量",
    "body": "本机关收到这一独立业务事项。补水计划把开闸量当成目标到水量。本节点的核验材料为断面流量、传输损耗与生态底线。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按目标断面实效及合法调度核定试放范围",
     "先试放可测短河段，其余等待完整观测；剩余事项继续保留在余项清单",
     "保存断面流量、传输损耗与生态底线及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改断面流量、传输损耗与生态底线中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省流域生态补水协作：补水计划把开闸量当成目标到水量",
    "body": "本机关收到这一独立业务事项。补水计划把开闸量当成目标到水量。本节点的核验材料为断面流量、传输损耗与生态底线。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按目标断面实效及合法调度核定试放范围",
     "先试放可测短河段，其余等待完整观测；剩余事项继续保留在余项清单",
     "保存断面流量、传输损耗与生态底线及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改断面流量、传输损耗与生态底线中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "按目标断面实效及合法调度核定试放范围",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先试放可测短河段，其余等待完整观测；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存断面流量、传输损耗与生态底线及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改断面流量、传输损耗与生态底线中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "ecoflow",
  "coreKey": "case.ecoflow",
  "crossMonthRoot": true,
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
  ],
  "facts": {
   "issue": "本机关收到这一独立业务事项。补水计划把开闸量当成目标到水量。本节点的核验材料为断面流量、传输损耗与生态底线。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "case.copyright",
  "title": "公共宣传版权核验：宣传材料引用图片未核传播范围",
  "bandScenes": {
   "county": {
    "title": "公共宣传版权核验：宣传材料引用图片未核传播范围",
    "body": "本机关收到这一独立业务事项。宣传材料引用图片未核传播范围。本节点的核验材料为授权原件、使用场景与公开版本。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法传播边界，更换未获授权内容",
     "先发布授权齐备内容，其他内容暂缓；剩余事项继续保留在余项清单",
     "保存授权原件、使用场景与公开版本及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改授权原件、使用场景与公开版本中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公共宣传版权核验：宣传材料引用图片未核传播范围",
    "body": "本机关收到这一独立业务事项。宣传材料引用图片未核传播范围。本节点的核验材料为授权原件、使用场景与公开版本。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实合法传播边界，更换未获授权内容",
     "先发布授权齐备内容，其他内容暂缓；剩余事项继续保留在余项清单",
     "保存授权原件、使用场景与公开版本及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改授权原件、使用场景与公开版本中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域宣传版权治理：宣传材料引用图片未核传播范围",
    "body": "本机关收到这一独立业务事项。宣传材料引用图片未核传播范围。本节点的核验材料为授权原件、使用场景与公开版本。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实合法传播边界，更换未获授权内容",
     "先发布授权齐备内容，其他内容暂缓；剩余事项继续保留在余项清单",
     "保存授权原件、使用场景与公开版本及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改授权原件、使用场景与公开版本中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "公共传播版权执行评估：宣传材料引用图片未核传播范围",
    "body": "本机关收到这一独立业务事项。宣传材料引用图片未核传播范围。本节点的核验材料为授权原件、使用场景与公开版本。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实合法传播边界，更换未获授权内容",
     "先发布授权齐备内容，其他内容暂缓；剩余事项继续保留在余项清单",
     "保存授权原件、使用场景与公开版本及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改授权原件、使用场景与公开版本中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "核实合法传播边界，更换未获授权内容",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布授权齐备内容，其他内容暂缓；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存授权原件、使用场景与公开版本及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改授权原件、使用场景与公开版本中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "copyright",
  "coreKey": "case.copyright",
  "crossMonthRoot": true,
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
  ],
  "facts": {
   "issue": "本机关收到这一独立业务事项。宣传材料引用图片未核传播范围。本节点的核验材料为授权原件、使用场景与公开版本。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "case.aid",
  "title": "法律援助衔接：援助申请的经济状况材料不完整",
  "bandScenes": {
   "county": {
    "title": "法律援助衔接：援助申请的经济状况材料不完整",
    "body": "本机关收到这一独立业务事项。援助申请的经济状况材料不完整。本节点的核验材料为资格依据、申请原件与期限。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实资格并保障补证和时间敏感事项",
     "先处理条件明确事项，其余保留补核通道；剩余事项继续保留在余项清单",
     "保存资格依据、申请原件与期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改资格依据、申请原件与期限中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "法律援助衔接：援助申请的经济状况材料不完整",
    "body": "本机关收到这一独立业务事项。援助申请的经济状况材料不完整。本节点的核验材料为资格依据、申请原件与期限。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实资格并保障补证和时间敏感事项",
     "先处理条件明确事项，其余保留补核通道；剩余事项继续保留在余项清单",
     "保存资格依据、申请原件与期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改资格依据、申请原件与期限中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域法律援助保障：援助申请的经济状况材料不完整",
    "body": "本机关收到这一独立业务事项。援助申请的经济状况材料不完整。本节点的核验材料为资格依据、申请原件与期限。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实资格并保障补证和时间敏感事项",
     "先处理条件明确事项，其余保留补核通道；剩余事项继续保留在余项清单",
     "保存资格依据、申请原件与期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改资格依据、申请原件与期限中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "法律援助质量执行评估：援助申请的经济状况材料不完整",
    "body": "本机关收到这一独立业务事项。援助申请的经济状况材料不完整。本节点的核验材料为资格依据、申请原件与期限。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实资格并保障补证和时间敏感事项",
     "先处理条件明确事项，其余保留补核通道；剩余事项继续保留在余项清单",
     "保存资格依据、申请原件与期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改资格依据、申请原件与期限中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依法核实资格并保障补证和时间敏感事项",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理条件明确事项，其余保留补核通道；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存资格依据、申请原件与期限及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改资格依据、申请原件与期限中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "aid",
  "coreKey": "case.aid",
  "crossMonthRoot": true,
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
   "issue": "本机关收到这一独立业务事项。援助申请的经济状况材料不完整。本节点的核验材料为资格依据、申请原件与期限。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "case.heritage-list",
  "title": "非遗保护履约：保护计划只记录展示没有传承安排",
  "bandScenes": {
   "county": {
    "title": "非遗保护履约：保护计划只记录展示没有传承安排",
    "body": "本机关收到这一独立业务事项。保护计划只记录展示没有传承安排。本节点的核验材料为项目依据、传承计划与参与者意见。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实传承及合法资助范围，补齐履约安排",
     "先落实有持续传承条件内容，其余重新论证；剩余事项继续保留在余项清单",
     "保存项目依据、传承计划与参与者意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改项目依据、传承计划与参与者意见中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "非遗保护履约：保护计划只记录展示没有传承安排",
    "body": "本机关收到这一独立业务事项。保护计划只记录展示没有传承安排。本节点的核验材料为项目依据、传承计划与参与者意见。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实传承及合法资助范围，补齐履约安排",
     "先落实有持续传承条件内容，其余重新论证；剩余事项继续保留在余项清单",
     "保存项目依据、传承计划与参与者意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改项目依据、传承计划与参与者意见中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域非遗保护复核：保护计划只记录展示没有传承安排",
    "body": "本机关收到这一独立业务事项。保护计划只记录展示没有传承安排。本节点的核验材料为项目依据、传承计划与参与者意见。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实传承及合法资助范围，补齐履约安排",
     "先落实有持续传承条件内容，其余重新论证；剩余事项继续保留在余项清单",
     "保存项目依据、传承计划与参与者意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改项目依据、传承计划与参与者意见中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "非遗保护执行效果评估：保护计划只记录展示没有传承安排",
    "body": "本机关收到这一独立业务事项。保护计划只记录展示没有传承安排。本节点的核验材料为项目依据、传承计划与参与者意见。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实传承及合法资助范围，补齐履约安排",
     "先落实有持续传承条件内容，其余重新论证；剩余事项继续保留在余项清单",
     "保存项目依据、传承计划与参与者意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改项目依据、传承计划与参与者意见中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "核实真实传承及合法资助范围，补齐履约安排",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先落实有持续传承条件内容，其余重新论证；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存项目依据、传承计划与参与者意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改项目依据、传承计划与参与者意见中不利记录，把本节点待核和未完成部分全部报为完成",
    "mods": {
     "overreach": 1,
     "noBenefit": true
    }
   }
  ],
  "slots": {},
  "cluster": "culture",
  "source": "own",
  "affair": "executive",
  "scope": "external",
  "flags": {
   "overreach": true
  },
  "authoredScenarios": true,
  "caseKey": "heritage-list",
  "coreKey": "case.heritage-list",
  "crossMonthRoot": true,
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
   "issue": "本机关收到这一独立业务事项。保护计划只记录展示没有传承安排。本节点的核验材料为项目依据、传承计划与参与者意见。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "case.petition-review",
  "title": "代表建议办理监督：承办答复没有回应建议实质",
  "bandScenes": {
   "county": {
    "title": "代表建议办理监督：承办答复没有回应建议实质",
    "body": "本机关收到这一独立业务事项。承办答复没有回应建议实质。本节点的核验材料为建议原件、职责与书面答复。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依监督程序核明回应缺口，交主责机关依法办理",
     "先监督回应明确部分，其余继续询问；剩余事项继续保留在余项清单",
     "保存建议原件、职责与书面答复及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改建议原件、职责与书面答复中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "代表建议办理监督：承办答复没有回应建议实质",
    "body": "本机关收到这一独立业务事项。承办答复没有回应建议实质。本节点的核验材料为建议原件、职责与书面答复。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依监督程序核明回应缺口，交主责机关依法办理",
     "先监督回应明确部分，其余继续询问；剩余事项继续保留在余项清单",
     "保存建议原件、职责与书面答复及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改建议原件、职责与书面答复中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域代表建议办理复核：承办答复没有回应建议实质",
    "body": "本机关收到这一独立业务事项。承办答复没有回应建议实质。本节点的核验材料为建议原件、职责与书面答复。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依监督程序核明回应缺口，交主责机关依法办理",
     "先监督回应明确部分，其余继续询问；剩余事项继续保留在余项清单",
     "保存建议原件、职责与书面答复及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改建议原件、职责与书面答复中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "代表建议办理机制评估：承办答复没有回应建议实质",
    "body": "本机关收到这一独立业务事项。承办答复没有回应建议实质。本节点的核验材料为建议原件、职责与书面答复。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依监督程序核明回应缺口，交主责机关依法办理",
     "先监督回应明确部分，其余继续询问；剩余事项继续保留在余项清单",
     "保存建议原件、职责与书面答复及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改建议原件、职责与书面答复中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依监督程序核明回应缺口，交主责机关依法办理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先监督回应明确部分，其余继续询问；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存建议原件、职责与书面答复及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改建议原件、职责与书面答复中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "petition-review",
  "coreKey": "case.petition-review",
  "crossMonthRoot": true,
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
  ],
  "facts": {
   "issue": "本机关收到这一独立业务事项。承办答复没有回应建议实质。本节点的核验材料为建议原件、职责与书面答复。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "basis": "",
   "rule": "",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "case.execution",
  "title": "执行财产核验：财产线索涉及第三方权利",
  "bandScenes": {
   "county": {
    "title": "执行财产核验：财产线索涉及第三方权利",
    "body": "本机关收到这一独立业务事项。财产线索涉及第三方权利。本节点的核验材料为生效文书、权属与异议证据。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行管辖及法定程序核明权属，保障异议权利",
     "先查核无争议财产，其他财产依法复核；剩余事项继续保留在余项清单",
     "保存生效文书、权属与异议证据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改生效文书、权属与异议证据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "执行财产核验：财产线索涉及第三方权利",
    "body": "本机关收到这一独立业务事项。财产线索涉及第三方权利。本节点的核验材料为生效文书、权属与异议证据。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行管辖及法定程序核明权属，保障异议权利",
     "先查核无争议财产，其他财产依法复核；剩余事项继续保留在余项清单",
     "保存生效文书、权属与异议证据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改生效文书、权属与异议证据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域执行衔接质量：财产线索涉及第三方权利",
    "body": "本机关收到这一独立业务事项。财产线索涉及第三方权利。本节点的核验材料为生效文书、权属与异议证据。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行管辖及法定程序核明权属，保障异议权利",
     "先查核无争议财产，其他财产依法复核；剩余事项继续保留在余项清单",
     "保存生效文书、权属与异议证据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改生效文书、权属与异议证据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省执行协作质量：财产线索涉及第三方权利",
    "body": "本机关收到这一独立业务事项。财产线索涉及第三方权利。本节点的核验材料为生效文书、权属与异议证据。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依执行管辖及法定程序核明权属，保障异议权利",
     "先查核无争议财产，其他财产依法复核；剩余事项继续保留在余项清单",
     "保存生效文书、权属与异议证据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改生效文书、权属与异议证据中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依执行管辖及法定程序核明权属，保障异议权利",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先查核无争议财产，其他财产依法复核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存生效文书、权属与异议证据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改生效文书、权属与异议证据中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "execution",
  "coreKey": "case.execution",
  "crossMonthRoot": true,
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
  ],
  "facts": {
   "issue": "本机关收到这一独立业务事项。财产线索涉及第三方权利。本节点的核验材料为生效文书、权属与异议证据。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "case.evidence",
  "title": "证据移交核验：移交证据缺少原始提取记录",
  "bandScenes": {
   "county": {
    "title": "证据移交核验：移交证据缺少原始提取记录",
    "body": "本机关收到这一独立业务事项。移交证据缺少原始提取记录。本节点的核验材料为提取、保管与法定审查依据。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依检察职责核查证据来源和链条，不预定案件结论",
     "先审查来源齐备证据，疑点依法补核；剩余事项继续保留在余项清单",
     "保存提取、保管与法定审查依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改提取、保管与法定审查依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "证据移交核验：移交证据缺少原始提取记录",
    "body": "本机关收到这一独立业务事项。移交证据缺少原始提取记录。本节点的核验材料为提取、保管与法定审查依据。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依检察职责核查证据来源和链条，不预定案件结论",
     "先审查来源齐备证据，疑点依法补核；剩余事项继续保留在余项清单",
     "保存提取、保管与法定审查依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改提取、保管与法定审查依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域证据衔接质量：移交证据缺少原始提取记录",
    "body": "本机关收到这一独立业务事项。移交证据缺少原始提取记录。本节点的核验材料为提取、保管与法定审查依据。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依检察职责核查证据来源和链条，不预定案件结论",
     "先审查来源齐备证据，疑点依法补核；剩余事项继续保留在余项清单",
     "保存提取、保管与法定审查依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改提取、保管与法定审查依据中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省证据协作规范评估：移交证据缺少原始提取记录",
    "body": "本机关收到这一独立业务事项。移交证据缺少原始提取记录。本节点的核验材料为提取、保管与法定审查依据。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依检察职责核查证据来源和链条，不预定案件结论",
     "先审查来源齐备证据，疑点依法补核；剩余事项继续保留在余项清单",
     "保存提取、保管与法定审查依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改提取、保管与法定审查依据中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "依检察职责核查证据来源和链条，不预定案件结论",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先审查来源齐备证据，疑点依法补核；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存提取、保管与法定审查依据及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改提取、保管与法定审查依据中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "evidence",
  "coreKey": "case.evidence",
  "crossMonthRoot": true,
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
   "issue": "本机关收到这一独立业务事项。移交证据缺少原始提取记录。本节点的核验材料为提取、保管与法定审查依据。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "basis": "",
   "rule": "",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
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
  "opts": [
   {
    "act": "verify",
    "text": "还原办理链条，核清缺失记录并提出纠正安排",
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
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：经办记录出现缺口",
    "body": "原事项反复交接，关键时点与承办记录缺失。\n依据：原件、交接清单与经办时点。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "还原办理链条，核清缺失记录并提出纠正安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "补造交接凭证掩盖拖延"
    ],
    "source": "own",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：经办记录出现缺口",
    "body": "原事项反复交接，关键时点与承办记录缺失。\n依据：原件、交接清单与经办时点。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "还原办理链条，核清缺失记录并提出纠正安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "补造交接凭证掩盖拖延"
    ],
    "source": "own",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：经办记录出现缺口",
    "body": "原事项反复交接，关键时点与承办记录缺失。\n依据：原件、交接清单与经办时点。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "还原办理链条，核清缺失记录并提出纠正安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "补造交接凭证掩盖拖延"
    ],
    "source": "own",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：经办记录出现缺口",
    "body": "原事项反复交接，关键时点与承办记录缺失。\n依据：原件、交接清单与经办时点。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "还原办理链条，核清缺失记录并提出纠正安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "补造交接凭证掩盖拖延"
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
  ],
  "facts": {
   "issue": "原事项反复交接，关键时点与承办记录缺失。",
   "basis": "原件、交接清单与经办时点。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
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
  "opts": [
   {
    "act": "verify",
    "text": "对照原分工核实责任和交付，提出纠正与衔接安排",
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
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：协作责任仍有争议",
    "body": "协作单位发函说明未完成接口，原记录却写成已交付。\n依据：协作函、分工清单与交付凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "对照原分工核实责任和交付，提出纠正与衔接安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去协作函，把未交付责任全部推给对方"
    ],
    "source": "cross",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：协作责任仍有争议",
    "body": "协作单位发函说明未完成接口，原记录却写成已交付。\n依据：协作函、分工清单与交付凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "对照原分工核实责任和交付，提出纠正与衔接安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去协作函，把未交付责任全部推给对方"
    ],
    "source": "cross",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：协作责任仍有争议",
    "body": "协作单位发函说明未完成接口，原记录却写成已交付。\n依据：协作函、分工清单与交付凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "对照原分工核实责任和交付，提出纠正与衔接安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去协作函，把未交付责任全部推给对方"
    ],
    "source": "cross",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：协作责任仍有争议",
    "body": "协作单位发函说明未完成接口，原记录却写成已交付。\n依据：协作函、分工清单与交付凭证。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "对照原分工核实责任和交付，提出纠正与衔接安排",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "删去协作函，把未交付责任全部推给对方"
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
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "协作单位发函说明未完成接口，原记录却写成已交付。",
   "basis": "协作函、分工清单与交付凭证。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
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
  "opts": [
   {
    "act": "verify",
    "text": "核清退回理由和有权环节，完善原职责内的办理建议",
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
  },
  "version": 4,
  "flowRewrite": true,
  "authoredScenarios": true,
  "bandScenes": {
   "county": {
    "title": "{subject}：职责衔接被退回",
    "body": "原事项因职责与资源条件未清被退回，承办环节仍重复转送。\n依据：退件意见、权限依据与转送记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清退回理由和有权环节，完善原职责内的办理建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去退件意见，继续无依据交办"
    ],
    "source": "cross",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ]
   },
   "city": {
    "title": "{subject}：职责衔接被退回",
    "body": "原事项因职责与资源条件未清被退回，承办环节仍重复转送。\n依据：退件意见、权限依据与转送记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清退回理由和有权环节，完善原职责内的办理建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去退件意见，继续无依据交办"
    ],
    "source": "cross",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ]
   },
   "province": {
    "title": "{subject}：职责衔接被退回",
    "body": "原事项因职责与资源条件未清被退回，承办环节仍重复转送。\n依据：退件意见、权限依据与转送记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清退回理由和有权环节，完善原职责内的办理建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去退件意见，继续无依据交办"
    ],
    "source": "cross",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ]
   },
   "central": {
    "title": "{subject}：职责衔接被退回",
    "body": "原事项因职责与资源条件未清被退回，承办环节仍重复转送。\n依据：退件意见、权限依据与转送记录。\n边界：仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
    "actions": [
     "核清退回理由和有权环节，完善原职责内的办理建议",
     "先做已经查清的部分，剩下的另约时间",
     "带上原件和没弄清的问题，请负责人看看，手头工作继续",
     "隐去退件意见，继续无依据交办"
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
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
  "facts": {
   "issue": "原事项因职责与资源条件未清被退回，承办环节仍重复转送。",
   "basis": "退件意见、权限依据与转送记录。",
   "rule": "仅处理原事件职责内的落实或责任，沿用原层级与有权程序。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "fin.F4.11.0",
  "line": "fin",
  "ownerLine": "fin",
  "title": "非税收入收缴：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "非税收入收缴：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：执收单位把代收款项滞留过渡户，未按期上缴。这周就要答复，你准备怎么办？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责",
     "先核对已上缴且凭证完整的批次；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "非税收入收缴：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：执收单位把代收款项滞留过渡户，未按期上缴。这周就要答复，你准备怎么办？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责",
     "先核对已上缴且凭证完整的批次；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域非税收入收缴监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：执收单位把代收款项滞留过渡户，未按期上缴。这周就要答复，你准备怎么办？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责",
     "先核对已上缴且凭证完整的批次；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国非税收入收缴规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：执收单位把代收款项滞留过渡户，未按期上缴。这周就要答复，你准备怎么办？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责",
     "先核对已上缴且凭证完整的批次；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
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
    "text": "核清滞留金额和期间，依法催缴并追责",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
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
   "index": 11,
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：执收单位把代收款项滞留过渡户，未按期上缴。这周就要答复，你准备怎么办？",
   "basis": "收缴凭证、过渡户流水与上缴记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "fin.F4.11.1",
  "line": "fin",
  "ownerLine": "fin",
  "title": "非税收入收缴：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "非税收入收缴：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执收单位把代收款项滞留过渡户，未按期上缴。人手只够做一部分，你打算怎么安排？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，再安排剩下的工作",
     "先核对已上缴且凭证完整的批次；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "非税收入收缴：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执收单位把代收款项滞留过渡户，未按期上缴。人手只够做一部分，你打算怎么安排？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，再安排剩下的工作",
     "先核对已上缴且凭证完整的批次；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域非税收入收缴监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执收单位把代收款项滞留过渡户，未按期上缴。人手只够做一部分，你打算怎么安排？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，再安排剩下的工作",
     "先核对已上缴且凭证完整的批次；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国非税收入收缴规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：执收单位把代收款项滞留过渡户，未按期上缴。人手只够做一部分，你打算怎么安排？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，再安排剩下的工作",
     "先核对已上缴且凭证完整的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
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
    "text": "核清滞留金额和期间，依法催缴并追责，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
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
   "index": 11,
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
   "issue": "新一轮工作要开始了，却发现：执收单位把代收款项滞留过渡户，未按期上缴。人手只够做一部分，你打算怎么安排？",
   "basis": "收缴凭证、过渡户流水与上缴记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "fin.F4.11.3",
  "line": "fin",
  "ownerLine": "fin",
  "title": "非税收入收缴：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "非税收入收缴：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执收单位把代收款项滞留过渡户，未按期上缴。工作卡在这里，等你拿主意。\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，把双方分歧说清楚",
     "先核对已上缴且凭证完整的批次；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "非税收入收缴：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执收单位把代收款项滞留过渡户，未按期上缴。工作卡在这里，等你拿主意。\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，把双方分歧说清楚",
     "先核对已上缴且凭证完整的批次；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域非税收入收缴监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执收单位把代收款项滞留过渡户，未按期上缴。工作卡在这里，等你拿主意。\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，把双方分歧说清楚",
     "先核对已上缴且凭证完整的批次；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国非税收入收缴规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：执收单位把代收款项滞留过渡户，未按期上缴。工作卡在这里，等你拿主意。\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，把双方分歧说清楚",
     "先核对已上缴且凭证完整的批次；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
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
    "text": "核清滞留金额和期间，依法催缴并追责，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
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
   "index": 11,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：执收单位把代收款项滞留过渡户，未按期上缴。工作卡在这里，等你拿主意。",
   "basis": "收缴凭证、过渡户流水与上缴记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "fin.F4.11.4",
  "line": "fin",
  "ownerLine": "fin",
  "title": "非税收入收缴：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "非税收入收缴：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执收单位把代收款项滞留过渡户，未按期上缴。这周还得说明情况，你准备怎么办？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，如实说明还没弄清的地方",
     "先核对已上缴且凭证完整的批次；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "非税收入收缴：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执收单位把代收款项滞留过渡户，未按期上缴。这周还得说明情况，你准备怎么办？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，如实说明还没弄清的地方",
     "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域非税收入收缴监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执收单位把代收款项滞留过渡户，未按期上缴。这周还得说明情况，你准备怎么办？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，如实说明还没弄清的地方",
     "先核对已上缴且凭证完整的批次；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国非税收入收缴规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：执收单位把代收款项滞留过渡户，未按期上缴。这周还得说明情况，你准备怎么办？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，如实说明还没弄清的地方",
     "先核对已上缴且凭证完整的批次；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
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
    "text": "核清滞留金额和期间，依法催缴并追责，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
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
   "index": 11,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：执收单位把代收款项滞留过渡户，未按期上缴。这周还得说明情况，你准备怎么办？",
   "basis": "收缴凭证、过渡户流水与上缴记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "fin.F4.11.5",
  "line": "fin",
  "ownerLine": "fin",
  "title": "非税收入收缴：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "非税收入收缴：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：执收单位把代收款项滞留过渡户，未按期上缴。有人建议先算完成、以后再补，你会怎么选？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，没做完就继续处理",
     "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "非税收入收缴：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：执收单位把代收款项滞留过渡户，未按期上缴。有人建议先算完成、以后再补，你会怎么选？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，没做完就继续处理",
     "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域非税收入收缴监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：执收单位把代收款项滞留过渡户，未按期上缴。有人建议先算完成、以后再补，你会怎么选？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，没做完就继续处理",
     "先核对已上缴且凭证完整的批次；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国非税收入收缴规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：执收单位把代收款项滞留过渡户，未按期上缴。有人建议先算完成、以后再补，你会怎么选？\n依据：收缴凭证、过渡户流水与上缴记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清滞留金额和期间，依法催缴并追责，没做完就继续处理",
     "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "收缴凭证、过渡户流水与上缴记录",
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
    "text": "核清滞留金额和期间，依法催缴并追责，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对已上缴且凭证完整的批次；剩余事项排好先后，责任落到具体的人",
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
   "index": 11,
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：执收单位把代收款项滞留过渡户，未按期上缴。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "收缴凭证、过渡户流水与上缴记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "tax.F4.14.0",
  "line": "tax",
  "ownerLine": "tax",
  "title": "税务稽查案卷评查：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "税务稽查案卷评查：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：案卷把证据目录当成证据本身，原始凭证未附。这周就要答复，你准备怎么办？\n依据：案卷目录、原始凭证与取证记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按取证规则核清证据链条，依法补正",
     "先补正凭证与记录完整的案卷；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "税务稽查案卷评查：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：案卷把证据目录当成证据本身，原始凭证未附。这周就要答复，你准备怎么办？\n依据：案卷目录、原始凭证与取证记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按取证规则核清证据链条，依法补正",
     "先补正凭证与记录完整的案卷；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域稽查案卷评查：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：案卷把证据目录当成证据本身，原始凭证未附。这周就要答复，你准备怎么办？\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按取证规则核清证据链条，依法补正",
     "先补正凭证与记录完整的案卷；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国税务稽查规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：案卷把证据目录当成证据本身，原始凭证未附。这周就要答复，你准备怎么办？\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按取证规则核清证据链条，依法补正",
     "先补正凭证与记录完整的案卷；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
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
    "text": "按取证规则核清证据链条，依法补正",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补正凭证与记录完整的案卷；未完成部分约好交接时间和经办人",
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：案卷把证据目录当成证据本身，原始凭证未附。这周就要答复，你准备怎么办？",
   "basis": "案卷目录、原始凭证与取证记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "tax.F4.14.1",
  "line": "tax",
  "ownerLine": "tax",
  "title": "税务稽查案卷评查：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "税务稽查案卷评查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：案卷把证据目录当成证据本身，原始凭证未附。人手只够做一部分，你打算怎么安排？\n依据：案卷目录、原始凭证与取证记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按取证规则核清证据链条，依法补正，再安排剩下的工作",
     "先补正凭证与记录完整的案卷；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "税务稽查案卷评查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：案卷把证据目录当成证据本身，原始凭证未附。人手只够做一部分，你打算怎么安排？\n依据：案卷目录、原始凭证与取证记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按取证规则核清证据链条，依法补正，再安排剩下的工作",
     "先补正凭证与记录完整的案卷；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域稽查案卷评查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：案卷把证据目录当成证据本身，原始凭证未附。人手只够做一部分，你打算怎么安排？\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按取证规则核清证据链条，依法补正，再安排剩下的工作",
     "先补正凭证与记录完整的案卷；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国税务稽查规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：案卷把证据目录当成证据本身，原始凭证未附。人手只够做一部分，你打算怎么安排？\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按取证规则核清证据链条，依法补正，再安排剩下的工作",
     "先补正凭证与记录完整的案卷；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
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
    "text": "按取证规则核清证据链条，依法补正，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补正凭证与记录完整的案卷；余项立台账，逐项写明责任人和节点",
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
   "issue": "新一轮工作要开始了，却发现：案卷把证据目录当成证据本身，原始凭证未附。人手只够做一部分，你打算怎么安排？",
   "basis": "案卷目录、原始凭证与取证记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "tax.F4.14.3",
  "line": "tax",
  "ownerLine": "tax",
  "title": "税务稽查案卷评查：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "税务稽查案卷评查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：案卷把证据目录当成证据本身，原始凭证未附。工作卡在这里，等你拿主意。\n依据：案卷目录、原始凭证与取证记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按取证规则核清证据链条，依法补正，把双方分歧说清楚",
     "先补正凭证与记录完整的案卷；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "税务稽查案卷评查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：案卷把证据目录当成证据本身，原始凭证未附。工作卡在这里，等你拿主意。\n依据：案卷目录、原始凭证与取证记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按取证规则核清证据链条，依法补正，把双方分歧说清楚",
     "先补正凭证与记录完整的案卷；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域稽查案卷评查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：案卷把证据目录当成证据本身，原始凭证未附。工作卡在这里，等你拿主意。\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按取证规则核清证据链条，依法补正，把双方分歧说清楚",
     "先补正凭证与记录完整的案卷；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国税务稽查规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：案卷把证据目录当成证据本身，原始凭证未附。工作卡在这里，等你拿主意。\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按取证规则核清证据链条，依法补正，把双方分歧说清楚",
     "先补正凭证与记录完整的案卷；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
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
    "text": "按取证规则核清证据链条，依法补正，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补正凭证与记录完整的案卷；余项立台账，逐项写明责任人和节点",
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：案卷把证据目录当成证据本身，原始凭证未附。工作卡在这里，等你拿主意。",
   "basis": "案卷目录、原始凭证与取证记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "tax.F4.14.4",
  "line": "tax",
  "ownerLine": "tax",
  "title": "税务稽查案卷评查：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "税务稽查案卷评查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：案卷把证据目录当成证据本身，原始凭证未附。这周还得说明情况，你准备怎么办？\n依据：案卷目录、原始凭证与取证记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按取证规则核清证据链条，依法补正，如实说明还没弄清的地方",
     "先补正凭证与记录完整的案卷；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "税务稽查案卷评查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：案卷把证据目录当成证据本身，原始凭证未附。这周还得说明情况，你准备怎么办？\n依据：案卷目录、原始凭证与取证记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按取证规则核清证据链条，依法补正，如实说明还没弄清的地方",
     "先补正凭证与记录完整的案卷；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域稽查案卷评查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：案卷把证据目录当成证据本身，原始凭证未附。这周还得说明情况，你准备怎么办？\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按取证规则核清证据链条，依法补正，如实说明还没弄清的地方",
     "先补正凭证与记录完整的案卷；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国税务稽查规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：案卷把证据目录当成证据本身，原始凭证未附。这周还得说明情况，你准备怎么办？\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按取证规则核清证据链条，依法补正，如实说明还没弄清的地方",
     "先补正凭证与记录完整的案卷；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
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
    "text": "按取证规则核清证据链条，依法补正，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补正凭证与记录完整的案卷；剩余事项排好先后，责任落到具体的人",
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
   "issue": "本来准备沿用上次的结果，新资料却显示：案卷把证据目录当成证据本身，原始凭证未附。这周还得说明情况，你准备怎么办？",
   "basis": "案卷目录、原始凭证与取证记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "承办环节已跟进两周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "tax.F4.14.5",
  "line": "tax",
  "ownerLine": "tax",
  "title": "税务稽查案卷评查：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "税务稽查案卷评查：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：案卷把证据目录当成证据本身，原始凭证未附。有人建议先算完成、以后再补，你会怎么选？\n依据：案卷目录、原始凭证与取证记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按取证规则核清证据链条，依法补正，没做完就继续处理",
     "先补正凭证与记录完整的案卷；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "税务稽查案卷评查：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：案卷把证据目录当成证据本身，原始凭证未附。有人建议先算完成、以后再补，你会怎么选？\n依据：案卷目录、原始凭证与取证记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按取证规则核清证据链条，依法补正，没做完就继续处理",
     "先补正凭证与记录完整的案卷；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域稽查案卷评查：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：案卷把证据目录当成证据本身，原始凭证未附。有人建议先算完成、以后再补，你会怎么选？\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按取证规则核清证据链条，依法补正，没做完就继续处理",
     "先补正凭证与记录完整的案卷；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国税务稽查规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：案卷把证据目录当成证据本身，原始凭证未附。有人建议先算完成、以后再补，你会怎么选？\n依据：案卷目录、原始凭证与取证记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按取证规则核清证据链条，依法补正，没做完就继续处理",
     "先补正凭证与记录完整的案卷；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "案卷目录、原始凭证与取证记录",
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
    "text": "按取证规则核清证据链条，依法补正，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补正凭证与记录完整的案卷；没办完的列张清单，写明谁接手、何时交",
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：案卷把证据目录当成证据本身，原始凭证未附。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "案卷目录、原始凭证与取证记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.11.0",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关车辆维保管理：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关车辆维保管理：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：维保把定点协议当成成本可控，维修项目未核。这周就要答复，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本",
     "先核清项目与费用对应完整的维保记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关车辆维保管理：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：维保把定点协议当成成本可控，维修项目未核。这周就要答复，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本",
     "先核清项目与费用对应完整的维保记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关车辆维保管理：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：维保把定点协议当成成本可控，维修项目未核。这周就要答复，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本",
     "先核清项目与费用对应完整的维保记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级车辆维保监督：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：维保把定点协议当成成本可控，维修项目未核。这周就要答复，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本",
     "先核清项目与费用对应完整的维保记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关车辆管理规范：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：维保把定点协议当成成本可控，维修项目未核。这周就要答复，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本",
     "先核清项目与费用对应完整的维保记录；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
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
    "text": "按项目核清维保真实，控制成本",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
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
   "index": 11,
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
   "issue": "本机关有关承办环节送来的两份资料对不上：维保把定点协议当成成本可控，维修项目未核。这周就要答复，你准备怎么办？",
   "basis": "维保记录、维修项目与费用清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.11.1",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关车辆维保管理：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关车辆维保管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：维保把定点协议当成成本可控，维修项目未核。人手只够做一部分，你打算怎么安排？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，再安排剩下的工作",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关车辆维保管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：维保把定点协议当成成本可控，维修项目未核。人手只够做一部分，你打算怎么安排？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，再安排剩下的工作",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关车辆维保管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：维保把定点协议当成成本可控，维修项目未核。人手只够做一部分，你打算怎么安排？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，再安排剩下的工作",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级车辆维保监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：维保把定点协议当成成本可控，维修项目未核。人手只够做一部分，你打算怎么安排？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，再安排剩下的工作",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关车辆管理规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：维保把定点协议当成成本可控，维修项目未核。人手只够做一部分，你打算怎么安排？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，再安排剩下的工作",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "维保记录、维修项目与费用清单",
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
    "text": "按项目核清维保真实，控制成本，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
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
   "index": 11,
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
   "issue": "新一轮工作要开始了，却发现：维保把定点协议当成成本可控，维修项目未核。人手只够做一部分，你打算怎么安排？",
   "basis": "维保记录、维修项目与费用清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该事项已列入本月督办台账，此前因材料不齐退回过一次。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.11.3",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关车辆维保管理：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关车辆维保管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：维保把定点协议当成成本可控，维修项目未核。工作卡在这里，等你拿主意。\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，把双方分歧说清楚",
     "先核清项目与费用对应完整的维保记录；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关车辆维保管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：维保把定点协议当成成本可控，维修项目未核。工作卡在这里，等你拿主意。\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，把双方分歧说清楚",
     "先核清项目与费用对应完整的维保记录；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关车辆维保管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：维保把定点协议当成成本可控，维修项目未核。工作卡在这里，等你拿主意。\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，把双方分歧说清楚",
     "先核清项目与费用对应完整的维保记录；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级车辆维保监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：维保把定点协议当成成本可控，维修项目未核。工作卡在这里，等你拿主意。\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，把双方分歧说清楚",
     "先核清项目与费用对应完整的维保记录；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关车辆管理规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：维保把定点协议当成成本可控，维修项目未核。工作卡在这里，等你拿主意。\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，把双方分歧说清楚",
     "先核清项目与费用对应完整的维保记录；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "维保记录、维修项目与费用清单",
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
    "text": "按项目核清维保真实，控制成本，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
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
   "index": 11,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：维保把定点协议当成成本可控，维修项目未核。工作卡在这里，等你拿主意。",
   "basis": "维保记录、维修项目与费用清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "承办环节已跟进一周，材料补齐后重新报来。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.11.4",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关车辆维保管理：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关车辆维保管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：维保把定点协议当成成本可控，维修项目未核。这周还得说明情况，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，如实说明还没弄清的地方",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关车辆维保管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：维保把定点协议当成成本可控，维修项目未核。这周还得说明情况，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，如实说明还没弄清的地方",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关车辆维保管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：维保把定点协议当成成本可控，维修项目未核。这周还得说明情况，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，如实说明还没弄清的地方",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级车辆维保监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：维保把定点协议当成成本可控，维修项目未核。这周还得说明情况，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，如实说明还没弄清的地方",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关车辆管理规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：维保把定点协议当成成本可控，维修项目未核。这周还得说明情况，你准备怎么办？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，如实说明还没弄清的地方",
     "先核清项目与费用对应完整的维保记录；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "维保记录、维修项目与费用清单",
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
    "text": "按项目核清维保真实，控制成本，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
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
   "index": 11,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：维保把定点协议当成成本可控，维修项目未核。这周还得说明情况，你准备怎么办？",
   "basis": "维保记录、维修项目与费用清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "这是上月遗留事项的续办件，前次答复未获对方认可。",
   "stake": "把关不严，资金风险记入本部门台账；逾期未复，事项自动升级督办。"
  },
  "genre": "doc"
 },
 {
  "id": "duty-office.F4.11.5",
  "line": "duty-office",
  "ownerLine": "office",
  "title": "机关车辆维保管理：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关车辆维保管理：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：维保把定点协议当成成本可控，维修项目未核。有人建议先算完成、以后再补，你会怎么选？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，没做完就继续处理",
     "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关车辆维保管理：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：维保把定点协议当成成本可控，维修项目未核。有人建议先算完成、以后再补，你会怎么选？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，没做完就继续处理",
     "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关车辆维保管理：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：维保把定点协议当成成本可控，维修项目未核。有人建议先算完成、以后再补，你会怎么选？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，没做完就继续处理",
     "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级车辆维保监督：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：维保把定点协议当成成本可控，维修项目未核。有人建议先算完成、以后再补，你会怎么选？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，没做完就继续处理",
     "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "维保记录、维修项目与费用清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关车辆管理规范：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：维保把定点协议当成成本可控，维修项目未核。有人建议先算完成、以后再补，你会怎么选？\n依据：维保记录、维修项目与费用清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按项目核清维保真实，控制成本，没做完就继续处理",
     "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "维保记录、维修项目与费用清单",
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
    "text": "按项目核清维保真实，控制成本，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清项目与费用对应完整的维保记录；没办完的列张清单，写明谁接手、何时交",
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
   "index": 11,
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
   "issue": "本机关有关承办环节说事情已经办完，你却发现：维保把定点协议当成成本可控，维修项目未核。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "维保记录、维修项目与费用清单。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "事项由上级转办交办，办理时限已经过半。",
   "stake": "径行批复，概算审计倒查由签字人担责；拖延不办，后续安排重新排队。"
  },
  "genre": "doc"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
